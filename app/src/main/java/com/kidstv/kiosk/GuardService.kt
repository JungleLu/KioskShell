package com.kidstv.kiosk

import android.app.NotificationChannel
import android.app.NotificationManager
import android.app.PendingIntent
import android.app.Service
import android.content.BroadcastReceiver
import android.content.Context
import android.content.Intent
import android.content.IntentFilter
import android.content.pm.ServiceInfo
import android.os.Build
import android.os.Handler
import android.os.IBinder
import android.os.Looper
import android.os.PowerManager
import android.os.SystemClock
import android.provider.Settings
import androidx.core.app.NotificationCompat

/**
 * 后台计时。每秒跳一次，到点把锁屏页盖到最上面。
 *
 * 之所以用前台服务：Android 8 以后普通后台服务会被系统掐掉，
 * 而计时一旦断掉，时长限制就等于没有。
 */
class GuardService : Service() {

    companion object {
        private const val CHANNEL_ID = "guard"
        private const val NOTIFY_ID = 1001
        private const val RETRY_LOCK_MS = 8000L
        private const val NOTIFY_EVERY_TICKS = 5
        private const val OVERLAY_CHECK_MS = 30_000L

        /** 悬浮窗丢失的提示最多一小时一次，别一秒一条地烦人 */
        private const val OVERLAY_NOTICE_MS = 60 * 60 * 1000L

        /**
         * 本服务是否还活着。看门狗（无障碍服务）靠它判断要不要接管计时——
         * 两个服务同时 tick 会把观看时长算成两倍。
         */
        @Volatile
        var alive = false
            private set

        fun start(ctx: Context) {
            val intent = Intent(ctx, GuardService::class.java)
            try {
                if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
                    ctx.startForegroundService(intent)
                } else {
                    ctx.startService(intent)
                }
            } catch (e: Exception) {
                // 系统不允许就算了，桌面上的拦截仍然有效
            }
        }

        fun stop(ctx: Context) {
            try {
                ctx.stopService(Intent(ctx, GuardService::class.java))
            } catch (e: Exception) {
            }
        }
    }

    private val handler = Handler(Looper.getMainLooper())
    private var lastLockAt = 0L
    private var ticks = 0
    private var receiver: BroadcastReceiver? = null
    private var lastOverlayCheck = 0L
    private var lastHomeApplyAt = 0L
    private val fallbackWatchdog by lazy { FallbackWatchdog(this) }

    private val ticker = object : Runnable {
        override fun run() {
            try {
                onTick()
            } catch (e: Exception) {
            }
            handler.postDelayed(this, 1000L)
        }
    }

    override fun onCreate() {
        super.onCreate()
        alive = true
        Timer.screenOn = isScreenOn()
        registerScreenReceiver()
    }

    override fun onStartCommand(intent: Intent?, flags: Int, startId: Int): Int {
        startAsForeground()
        handler.removeCallbacks(ticker)
        handler.post(ticker)
        return START_STICKY
    }

    override fun onBind(intent: Intent?): IBinder? = null

    override fun onDestroy() {
        alive = false
        handler.removeCallbacks(ticker)
        try {
            receiver?.let { unregisterReceiver(it) }
        } catch (e: Exception) {
        }
        receiver = null
        Timer.flush()
        super.onDestroy()
    }

    // ---------------- 计时 ----------------

    private fun onTick() {
        val result = Timer.tick()
        when (result) {
            Timer.TickResult.REST -> showLock(LockActivity.MODE_REST)
            Timer.TickResult.DAY_OVER -> showLock(LockActivity.MODE_DAY)
            Timer.TickResult.NONE -> reassertLock()
        }

        checkOverlayPermission()
        keepFirmwareHome()
        fallbackWatchdog.onTick()

        ticks++
        if (ticks % NOTIFY_EVERY_TICKS == 0) updateNotification()
    }

    /**
     * 固件主屏属性巡检：固件开机/唤醒会把属性改回原桌面，
     * 儿童模式开着（且不在临时放行）就每 5 秒补写一次。
     *
     * 能力探测不通过时 [FirmwareHome.applyIfNeeded] 首行就用进程内缓存的 false 返回，
     * 不 fork 子进程，其他品牌没有额外开销。
     */
    private fun keepFirmwareHome() {
        if (!Config.kioskMode || !Config.locked || Config.passOnce) return
        val now = SystemClock.elapsedRealtime()
        if (now - lastHomeApplyAt < 5000L) return
        lastHomeApplyAt = now
        try {
            FirmwareHome.applyIfNeeded(this)
        } catch (e: Exception) {
        }
    }

    /**
     * 悬浮窗权限巡检。
     *
     * 海信 VIDAA 会无声收回这个权限（实测 4~6 分钟一次，无日志）。
     * **v1.27 起它已经不是必需品**：到点锁屏和开机拉起改走无障碍通道。
     * 所以这里只负责记一笔状态给家长菜单看，不再弹 Toast 打扰人
     * （以前权限一掉就弹一次，一晚上能弹十几次）。
     */
    private fun checkOverlayPermission() {
        if (!Config.kioskMode || !Config.limitEnabled) return
        val now = SystemClock.elapsedRealtime()
        if (now - lastOverlayCheck < OVERLAY_CHECK_MS) return
        lastOverlayCheck = now
        val has = try {
            Settings.canDrawOverlays(this)
        } catch (e: Exception) {
            true // 查不动时当作有，别误报
        }
        if (!has && !Config.overlayLost) {
            Config.overlayLost = true
        } else if (has && Config.overlayLost) {
            Config.overlayLost = false
        }
    }

    /** 孩子按 HOME 逃掉锁屏、又从最近任务钻回视频时，把锁屏重新盖上去 */
    private fun reassertLock() {
        // 临时放行期间别再盖锁屏（家长在用自己的电视）
        if (Config.passOnce) return
        if (!Timer.screenOn) return                  // 待机时不弹
        if (!Timer.watching) return
        val now = System.currentTimeMillis()
        if (now - lastLockAt < RETRY_LOCK_MS) return
        if (Timer.restRemainingSeconds() > 0) {
            showLock(LockActivity.MODE_REST)
        } else if (Config.dayBlocked) {
            showLock(LockActivity.MODE_DAY)
        }
    }

    private fun showLock(mode: String) {
        lastLockAt = System.currentTimeMillis()
        val intent = Intent(this, LockActivity::class.java)
            .addFlags(
                Intent.FLAG_ACTIVITY_NEW_TASK or
                    Intent.FLAG_ACTIVITY_CLEAR_TOP or
                    Intent.FLAG_ACTIVITY_SINGLE_TOP
            )
            .putExtra(LockActivity.EXTRA_MODE, mode)
        try {
            startActivity(intent)
        } catch (e: Exception) {
            // 没给「悬浮窗权限」又没上强锁时，Android 10+ 可能拦住。
            // 这时孩子一按 HOME 回到桌面，桌面上也会挡住，不至于完全失效。
        }
    }

    // ---------------- 通知 ----------------

    private fun startAsForeground() {
        val notification = buildNotification()
        try {
            if (Build.VERSION.SDK_INT >= 34) {
                startForeground(
                    NOTIFY_ID,
                    notification,
                    ServiceInfo.FOREGROUND_SERVICE_TYPE_SPECIAL_USE
                )
            } else {
                startForeground(NOTIFY_ID, notification)
            }
        } catch (e: Exception) {
            try {
                startForeground(NOTIFY_ID, notification)
            } catch (ignored: Exception) {
            }
        }
    }

    private fun updateNotification() {
        try {
            val manager = getSystemService(Context.NOTIFICATION_SERVICE) as NotificationManager
            manager.notify(NOTIFY_ID, buildNotification())
        } catch (e: Exception) {
        }
    }

    private fun buildNotification(): android.app.Notification {
        ensureChannel()

        val text = when {
            !Config.limitEnabled -> "时长管控已关闭"
            Config.passOnce -> "已临时放行 · 暂停计时"
            Config.dayBlocked -> "今天的时间已用完"
            Timer.restRemainingSeconds() > 0 -> "休息中，还剩 ${formatMinutes(Timer.restRemainingSeconds())}"
            else -> {
                val single = Timer.sessionRemainingSeconds()
                val day = Timer.dayRemainingSeconds()
                val a = if (single < 0) "单次不限" else "本次还剩 ${formatMinutes(single)}"
                val b = if (day < 0) "每日不限" else "今天还剩 ${formatMinutes(day)}"
                "$a · $b"
            }
        }

        val pending = PendingIntent.getActivity(
            this,
            0,
            Intent(this, MainActivity::class.java)
                .addFlags(Intent.FLAG_ACTIVITY_NEW_TASK or Intent.FLAG_ACTIVITY_SINGLE_TOP),
            PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE
        )

        return NotificationCompat.Builder(this, CHANNEL_ID)
            .setSmallIcon(R.drawable.ic_stat_kiosk)
            .setContentTitle("儿童桌面")
            .setContentText(text)
            .setOngoing(true)
            .setShowWhen(false)
            .setPriority(NotificationCompat.PRIORITY_LOW)
            .setContentIntent(pending)
            .build()
    }

    private fun ensureChannel() {
        if (Build.VERSION.SDK_INT < Build.VERSION_CODES.O) return
        val manager = getSystemService(Context.NOTIFICATION_SERVICE) as NotificationManager
        if (manager.getNotificationChannel(CHANNEL_ID) != null) return
        val channel = NotificationChannel(
            CHANNEL_ID,
            "观看时长",
            NotificationManager.IMPORTANCE_LOW
        )
        channel.setShowBadge(false)
        manager.createNotificationChannel(channel)
    }

    // ---------------- 屏幕开关 ----------------

    private fun isScreenOn(): Boolean {
        val power = getSystemService(Context.POWER_SERVICE) as? PowerManager ?: return true
        return try {
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.KITKAT_WATCH) {
                power.isInteractive
            } else {
                @Suppress("DEPRECATION")
                power.isScreenOn
            }
        } catch (e: Exception) {
            true
        }
    }

    /** 电视待机/息屏时不该算作观看时间 */
    private fun registerScreenReceiver() {
        val filter = IntentFilter().apply {
            addAction(Intent.ACTION_SCREEN_ON)
            addAction(Intent.ACTION_SCREEN_OFF)
            addAction(Intent.ACTION_USER_PRESENT)
        }
        val r = object : BroadcastReceiver() {
            override fun onReceive(context: Context?, intent: Intent?) {
                when (intent?.action) {
                    Intent.ACTION_SCREEN_OFF -> {
                        Timer.screenOn = false
                        // 和无障碍服务里同一套判断：睡了 3 分钟以上，这次放行就结束。
                        // 两个服务都记一次是故意的 —— 谁活着谁兜底，幂等。
                        Config.noteScreenOff()
                    }
                    Intent.ACTION_SCREEN_ON, Intent.ACTION_USER_PRESENT -> {
                        Timer.screenOn = true
                        if (Config.noteScreenOn()) {
                            // 放行作废了，通知栏文案跟着变
                            updateNotification()
                        }
                    }
                }
            }
        }
        receiver = r
        try {
            registerReceiver(r, filter)
        } catch (e: Exception) {
        }
    }

    private fun formatMinutes(seconds: Int): String {
        if (seconds <= 0) return "0 分钟"
        if (seconds < 60) return "$seconds 秒"
        val m = seconds / 60
        val s = seconds % 60
        return if (s == 0) "$m 分钟" else "$m 分 $s 秒"
    }
}
