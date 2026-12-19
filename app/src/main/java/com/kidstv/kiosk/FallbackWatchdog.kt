package com.kidstv.kiosk

import android.app.AppOpsManager
import android.app.NotificationChannel
import android.app.NotificationManager
import android.app.PendingIntent
import android.app.Service
import android.app.usage.UsageEvents
import android.app.usage.UsageStatsManager
import android.content.Context
import android.content.Intent
import android.os.Build
import android.os.PowerManager
import android.os.SystemClock
import android.provider.Settings
import android.util.Log
import androidx.core.app.NotificationCompat

/**
 * 降级看门狗：无障碍服务没被系统绑定时（部分固件不绑第三方无障碍，实测创维/酷开 022.008.x），
 * 用「用量统计」查当前前台；跑到别的应用就拉回儿童桌面。
 *
 * 这是能力探测式通道，不是品牌分支 —— 同时满足下面几条才会工作：
 *  - 无障碍服务确实没连上（[KioskWatchService.connected] == false，连上了就走原看门狗）；
 *  - 家长/装机脚本显式放行过 `GET_USAGE_STATS`（`adb shell appops set com.kidstv.kiosk GET_USAGE_STATS allow`）；
 *  - 儿童模式锁着、没在临时放行、亮屏、不在暂停/宽限期。
 * 没放行用量统计权限时直接跳过，不产生任何副作用。
 *
 * 拉回先走 startActivity；部分固件会拦截后台启动（日志 `start activity has denied!`），
 * 1.2 秒后校验还没回来，退一步发一条全屏 Intent 通知，由系统进程代为拉起。
 *
 * 性能注意（相对原提交的修正）：
 *  - 用量事件不是每次回看一整天全量遍历：只在第一次建立基线，之后每拍只增量查最近几秒；
 *  - `GET_USAGE_STATS` 授权状态 10 秒查一次，不每拍 binder；
 *  - 不活跃时把挂着的全屏通知收掉。
 */
class FallbackWatchdog(private val svc: Service) {

    companion object {
        private const val TAG = "KioskFw"
        private const val FG_CHECK_MS = 800L
        private const val PULL_COOLDOWN_MS = 2500L
        private const val VERIFY_DELAY_MS = 1200L
        private const val FSI_COOLDOWN_MS = 4000L
        private const val USAGE_ACCESS_RECHECK_MS = 10_000L

        /** 首次建立基线只查一次，窗口放宽到一天：应用开了半小时以上再进儿童模式也认得出前台 */
        private const val FULL_LOOKBACK_MS = 24 * 60 * 60 * 1000L
        private const val INCREMENTAL_OVERLAP_MS = 1000L
        private const val CHANNEL_ID_PULL = "kiosk_pull"
        private const val NOTIFY_ID_PULL = 1003

        /** 系统界面 / 输入法不算「跑到别的应用」；只放 AOSP 固定项（AGENTS.md） */
        private val SYSTEM_UI_PKGS = setOf("com.android.systemui", "android")
    }

    private var lastFgCheck = 0L
    private var lastPullAt = 0L
    private var lastFsiAt = 0L
    private var pendingVerify = false
    private var pendingVerifyAt = 0L
    private var fsiPosted = false
    private var lastPullFg = ""
    private var pullFails = 0

    private var lastUsageCheckAt = 0L
    private var usageAllowed = false

    // 用量事件增量游标
    private var lastQueryEnd = 0L
    private var lastEventTs = 0L
    private var lastKnownFg = ""

    fun onTick() {
        if (KioskWatchService.connected || !Config.kioskMode || !Config.locked || Config.passOnce ||
            !isScreenOnNow()
        ) {
            disarm()
            return
        }
        val now = SystemClock.elapsedRealtime()
        // 暂停（家长去系统设置）/ 刚启动目标应用的宽限期：都算暂时不活跃，别留着全屏通知
        if (now < Config.watchdogPauseUntil || now < Kiosk.targetGraceUntil) {
            disarm()
            return
        }
        if (!hasUsageAccess(now)) {
            disarm()
            return
        }

        // 上一轮拉人后回来看一眼：还没回来 → 说明 startActivity 被固件拦了，改用全屏通知
        if (pendingVerify && now >= pendingVerifyAt) {
            pendingVerify = false
            val fg = currentForegroundPkg()
            if (isViolation(fg)) {
                // 连续失败（开机广告、固件待机页都不让拉）时逐步退避，别一直刷
                pullFails = (pullFails + 1).coerceAtMost(5)
                if (now - lastFsiAt >= maxOf(FSI_COOLDOWN_MS, pullCooldownMs())) {
                    lastFsiAt = now
                    postFullScreenPull()
                }
            }
        }

        if (now - lastFgCheck < FG_CHECK_MS) return
        lastFgCheck = now
        val fg = currentForegroundPkg()
        if (fg.isEmpty()) return
        if (fg == svc.packageName) {
            pullFails = 0
            cancelFullScreenPull()
            return
        }
        if (fg in Config.targets) {
            pullFails = 0
            cancelFullScreenPull()
            return
        }
        if (fg in SYSTEM_UI_PKGS) return
        if (isCurrentIme(fg)) return
        if (fg != lastPullFg) {
            lastPullFg = fg
            pullFails = 0
        }
        if (now - lastPullAt < pullCooldownMs()) return
        lastPullAt = now
        Log.i(TAG, "fallback pull fg=$fg targets=${Config.targets}")
        pendingVerify = true
        pendingVerifyAt = now + VERIFY_DELAY_MS
        try {
            svc.startActivity(
                Intent(svc, MainActivity::class.java).addFlags(
                    Intent.FLAG_ACTIVITY_NEW_TASK or
                        Intent.FLAG_ACTIVITY_REORDER_TO_FRONT or
                        Intent.FLAG_ACTIVITY_SINGLE_TOP
                )
            )
        } catch (e: Exception) {
        }
    }

    /** 该被拉回的「别的应用」 */
    private fun isViolation(fg: String): Boolean {
        if (fg.isEmpty() || fg == svc.packageName) return false
        if (fg in Config.targets) return false
        if (fg in SYSTEM_UI_PKGS) return false
        if (isCurrentIme(fg)) return false
        return true
    }

    /** 不活跃时清掉挂着的东西，避免残留全屏通知 / 待校验状态 */
    private fun disarm() {
        pendingVerify = false
        cancelFullScreenPull()
    }

    private fun cancelFullScreenPull() {
        if (!fsiPosted) return
        fsiPosted = false
        try {
            (svc.getSystemService(Context.NOTIFICATION_SERVICE) as NotificationManager)
                .cancel(NOTIFY_ID_PULL)
        } catch (e: Exception) {
        }
    }

    /** 连续拉不回时的退避间隔：2.5s → 5s → 10s → 20s → 30s 封顶 */
    private fun pullCooldownMs(): Long {
        val cd = PULL_COOLDOWN_MS shl pullFails.coerceIn(0, 4)
        return if (cd > 30_000L) 30_000L else cd
    }

    @Suppress("DEPRECATION")
    private fun hasUsageAccess(now: Long): Boolean {
        if (lastUsageCheckAt != 0L && now - lastUsageCheckAt < USAGE_ACCESS_RECHECK_MS) {
            return usageAllowed
        }
        lastUsageCheckAt = now
        usageAllowed = try {
            val appOps = svc.getSystemService(Context.APP_OPS_SERVICE) as? AppOpsManager
            if (appOps == null) return false
            appOps.checkOpNoThrow(
                AppOpsManager.OPSTR_GET_USAGE_STATS,
                android.os.Process.myUid(),
                svc.packageName
            ) == AppOpsManager.MODE_ALLOWED
        } catch (e: Exception) {
            false
        }
        return usageAllowed
    }

    /**
     * 当前前台包名。
     *
     * 首次（或系统时间往回调）回看一天建立基线，之后每拍只查上次游标往后的一小段，
     * 记住最近一条 MOVE_TO_FOREGROUND；这段时间没有新事件就沿用上一条。
     */
    @Suppress("DEPRECATION")
    private fun currentForegroundPkg(): String {
        return try {
            val usm = svc.getSystemService(Context.USAGE_STATS_SERVICE) as? UsageStatsManager
                ?: return ""
            val end = System.currentTimeMillis()
            if (lastQueryEnd == 0L || end < lastQueryEnd) {
                lastEventTs = 0L
                lastKnownFg = ""
                lastQueryEnd = 0L
            }
            val start = if (lastQueryEnd == 0L) {
                end - FULL_LOOKBACK_MS
            } else {
                lastQueryEnd - INCREMENTAL_OVERLAP_MS
            }
            val events = usm.queryEvents(start, end)
            if (events != null) {
                val ev = UsageEvents.Event()
                while (events.hasNextEvent()) {
                    events.getNextEvent(ev)
                    if (ev.eventType == UsageEvents.Event.MOVE_TO_FOREGROUND && ev.timeStamp >= lastEventTs) {
                        val name = ev.packageName ?: continue
                        lastEventTs = ev.timeStamp
                        lastKnownFg = name
                    }
                }
            }
            lastQueryEnd = end
            lastKnownFg
        } catch (e: Exception) {
            ""
        }
    }

    private fun isCurrentIme(pkg: String): Boolean {
        return try {
            val ime = Settings.Secure.getString(
                svc.contentResolver,
                Settings.Secure.DEFAULT_INPUT_METHOD
            ).orEmpty()
            ime.startsWith("$pkg/")
        } catch (e: Exception) {
            false
        }
    }

    private fun isScreenOnNow(): Boolean {
        val power = svc.getSystemService(Context.POWER_SERVICE) as? PowerManager ?: return true
        return try {
            power.isInteractive
        } catch (e: Exception) {
            true
        }
    }

    /**
     * 全屏 Intent 通知：系统进程代为拉起儿童桌面。
     * 用于 startActivity 被固件拦截的情况（调用方身份是系统，不走后台启动禁令）。
     */
    private fun postFullScreenPull() {
        try {
            val nm = svc.getSystemService(Context.NOTIFICATION_SERVICE) as? NotificationManager ?: return
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
                if (nm.getNotificationChannel(CHANNEL_ID_PULL) == null) {
                    val ch = NotificationChannel(
                        CHANNEL_ID_PULL,
                        "回到儿童桌面",
                        NotificationManager.IMPORTANCE_HIGH
                    ).apply {
                        description = "离开儿童桌面时拉回来"
                        setSound(null, null)
                        enableVibration(false)
                    }
                    nm.createNotificationChannel(ch)
                }
            }
            val pi = PendingIntent.getActivity(
                svc,
                1,
                Intent(svc, MainActivity::class.java).addFlags(
                    Intent.FLAG_ACTIVITY_NEW_TASK or
                        Intent.FLAG_ACTIVITY_CLEAR_TOP or
                        Intent.FLAG_ACTIVITY_SINGLE_TOP
                ),
                PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE
            )
            val n = NotificationCompat.Builder(svc, CHANNEL_ID_PULL)
                .setSmallIcon(R.drawable.ic_stat_kiosk)
                .setContentTitle("儿童桌面")
                .setContentText("正在回到儿童桌面…")
                .setPriority(NotificationCompat.PRIORITY_HIGH)
                .setCategory(NotificationCompat.CATEGORY_CALL)
                .setFullScreenIntent(pi, true)
                .setAutoCancel(true)
                .setOnlyAlertOnce(true)
                .build()
            nm.notify(NOTIFY_ID_PULL, n)
            fsiPosted = true
            Log.i(TAG, "full-screen pull posted")
        } catch (e: Exception) {
            Log.i(TAG, "full-screen pull failed: $e")
        }
    }
}
