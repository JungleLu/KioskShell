package com.kidstv.kiosk

import android.content.Context
import android.content.Intent
import android.os.Bundle
import android.os.Handler
import android.os.Looper
import android.util.Log
import android.view.KeyEvent
import android.view.WindowManager
import android.widget.Toast
import androidx.appcompat.app.AlertDialog
import androidx.appcompat.app.AppCompatActivity
import com.kidstv.kiosk.databinding.ActivityLockBinding

/**
 * 到点后盖在最上面的锁屏页。两种形态：
 *  - MODE_REST：休息倒计时，到点自动解开
 *  - MODE_DAY：今天的额度用完了，只能等明天或家长手动加时
 *
 * 返回键无效。遥控器「菜单键 / 设置键」长按 2 秒 + 密码才能动。
 *
 * 这一页是「半透明」活动（themes.xml 的 Theme.Kiosk.Lock），内容其实画满不透明：
 * 系统因此不会 stop 下面的播放器，解锁后画面 Surface 还在，不会黑屏只剩声音（v1.43）。
 * 前提是播放器自己扛得住 onPause / onResume —— 实测也有扛不住的
 * （Ghosten 的 MPV 内核解锁后定格），那种只能换播放器设置，这里不认包名。
 * 声音由 [MediaGuard] 和 [audioProbe] 负责。
 */
class LockActivity : AppCompatActivity() {

    companion object {
        private const val TAG = "KioskLock"

        /**
         * 锁屏页出现后等多久再检查"底下的播放器停了没有"。
         * 要让到点语音先念完：那句提示走的是媒体流，会把 `isMusicActive` 算成有人在响。
         */
        private const val AUDIO_PROBE_DELAY_MS = 5000L

        /** 语音还没念完时隔多久再看一次 */
        private const val AUDIO_PROBE_RETRY_MS = 1500L

        const val MODE_REST = "rest"
        const val MODE_DAY = "day"
        const val EXTRA_MODE = "mode"

        fun open(ctx: Context, mode: String) {
            val intent = Intent(ctx, LockActivity::class.java)
                .addFlags(Intent.FLAG_ACTIVITY_NEW_TASK or Intent.FLAG_ACTIVITY_CLEAR_TOP)
                .putExtra(EXTRA_MODE, mode)
            try {
                ctx.startActivity(intent)
            } catch (e: Exception) {
            }
        }
    }

    private lateinit var binding: ActivityLockBinding
    private var mode = MODE_REST

    private val handler = Handler(Looper.getMainLooper())
    private var unlockKeyHeld = false
    private var pinShowing = false

    /** 声音检查已排上，避免 onNewIntent 之后的 onResume 重复排 */
    private var probeScheduled = false

    /** 已经检查过（或已经兜底过），这一页不再重复兜底 */
    private var probed = false
    private var escalated = false

    /** 刚等自己的语音念完：再让尾音散一会儿，免得把自己算成"底下还在响" */
    private var waitedForVoice = false

    private val unlockRunnable = Runnable {
        unlockKeyHeld = false
        if (!pinShowing) askPin()
    }

    /**
     * 兜底：几秒后底下还有声音，说明这个播放器既不在 onPause 里停、也不理音频焦点。
     * 只看一次；自己的语音没念完就等它念完。
     */
    private val audioProbe = object : Runnable {
        override fun run() {
            if (isFinishing || escalated) return
            if (Voice.busy()) {
                waitedForVoice = true
                handler.postDelayed(this, AUDIO_PROBE_RETRY_MS)
                return
            }
            if (waitedForVoice) {
                waitedForVoice = false
                handler.postDelayed(this, AUDIO_PROBE_RETRY_MS)
                return
            }
            if (probed) return
            probed = true
            if (MediaGuard.audible(this@LockActivity)) escalate()
        }
    }

    private val ticker = object : Runnable {
        override fun run() {
            refresh()
            handler.postDelayed(this, 1000L)
        }
    }

    override fun onCreate(savedInstanceState: Bundle?) {
        KioskTheme.applyLock(this)
        super.onCreate(savedInstanceState)
        binding = ActivityLockBinding.inflate(layoutInflater)
        setContentView(binding.root)

        window.addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON)

        // 左下角「家长」：和首页同一个入口。没有它，收不到菜单键的电视在这页就只能干等到点
        binding.parentBtn.setOnClickListener { if (!pinShowing) askPin() }

        mode = intent.getStringExtra(EXTRA_MODE) ?: MODE_REST
        refresh()
        // 先占住音频焦点，再说语音：理会焦点的播放器收到 LOSS_TRANSIENT 会暂停，
        // 解锁归还焦点时自动续播。放在 speak() 前面，免得播放器先收到语音那条
        // MAY_DUCK（只压低音量、不停），之后就不再收到更强的 LOSS_TRANSIENT 了
        MediaGuard.hold(this)
        speak()
        handler.postDelayed(ticker, 1000L)
    }

    override fun onNewIntent(intent: Intent?) {
        super.onNewIntent(intent)
        intent?.getStringExtra(EXTRA_MODE)?.let { mode = it }
        refresh()
        speak()
    }

    /**
     * 到点说一句。Voice 内部按锚点去重：
     * GuardService 每 8 秒就会把这一页重新拉起来一次，不去重就会一直重复念。
     */
    private fun speak() {
        if (mode == MODE_REST) {
            Voice.playRestOnce(this)
        } else {
            Voice.playDayOnce(this)
        }
    }

    override fun onResume() {
        super.onResume()
        refresh()
        // 声音检查只排一次：每 8 秒 reassertLock 会再走一次 onResume
        if (!probeScheduled) {
            probeScheduled = true
            handler.postDelayed(audioProbe, AUDIO_PROBE_DELAY_MS)
        }
    }

    override fun onDestroy() {
        handler.removeCallbacks(ticker)
        handler.removeCallbacks(unlockRunnable)
        handler.removeCallbacks(audioProbe)
        // 归还焦点在 Voice.release() 之前：底下因它暂停的播放器收到 GAIN 就会续播
        MediaGuard.release()
        Voice.release()
        super.onDestroy()
    }

    /**
     * 底下的播放器既不理 onPause 也不理音频焦点，还在响。
     * 把它老老实实 stop 掉：拉儿童桌面到前面（桌面 onResume 会顺手把这一页重新盖上来）。
     *
     * 代价：解锁后停在桌面；对这种播放器来说，黑屏的老毛病还在 ——
     * 但休息期间是真的停了，和 v1.42 及以前一致。先还焦点再拉桌面，
     * 否则它被 stop 以后才收到 GAIN，会在后台自己续播出声。
     */
    private fun escalate() {
        if (escalated) return
        escalated = true
        Log.i(TAG, "audio still audible under lock, fall back to home cover")
        MediaGuard.release()
        try {
            startActivity(
                Intent(this, MainActivity::class.java).addFlags(
                    Intent.FLAG_ACTIVITY_NEW_TASK or
                        Intent.FLAG_ACTIVITY_REORDER_TO_FRONT or
                        Intent.FLAG_ACTIVITY_SINGLE_TOP
                )
            )
        } catch (e: Exception) {
            Log.i(TAG, "fallback to home failed: $e")
        }
    }

    // ---------------- 界面 ----------------

    private fun refresh() {
        if (mode == MODE_REST) {
            val left = Timer.restRemainingSeconds()
            if (left <= 0) {
                Timer.onRestDone()
                finish()
                return
            }
            binding.titleText.text = "休息一下"
            binding.bigText.text = formatClock(left)
            binding.subText.text = "看看远处，让眼睛休息一下\n到点自动继续"
            binding.hintText.text = "长按菜单键或点左下角「家长」，可提前结束"
        } else {
            val used = Timer.dayUsedSeconds() / 60
            val limit = Config.dailyMinutes
            binding.titleText.text = "今天的时间用完了"
            binding.bigText.text = "明天再来"
            binding.subText.text = "今天已经看了 $used 分钟" +
                if (limit > 0) " · 每天 $limit 分钟" else ""
            binding.hintText.text = "长按菜单键或点左下角「家长」，家长可加时"
        }
    }

    private fun formatClock(seconds: Int): String {
        val m = seconds / 60
        val s = seconds % 60
        return String.format("%02d:%02d", m, s)
    }

    // ---------------- 按键 ----------------

    private fun isUnlockKey(keyCode: Int): Boolean {
        return keyCode == KeyEvent.KEYCODE_MENU || keyCode == KeyEvent.KEYCODE_SETTINGS
    }

    override fun onKeyDown(keyCode: Int, event: KeyEvent?): Boolean {
        if (isUnlockKey(keyCode)) {
            if (!unlockKeyHeld) {
                unlockKeyHeld = true
                handler.postDelayed(unlockRunnable, Config.UNLOCK_LONG_PRESS_MS)
            }
            return true
        }
        if (keyCode == KeyEvent.KEYCODE_BACK) return true
        return super.onKeyDown(keyCode, event)
    }

    override fun onKeyUp(keyCode: Int, event: KeyEvent?): Boolean {
        if (isUnlockKey(keyCode)) {
            unlockKeyHeld = false
            handler.removeCallbacks(unlockRunnable)
            return true
        }
        return super.onKeyUp(keyCode, event)
    }

    override fun onBackPressed() {
        // 返回键失效
    }

    // ---------------- 家长操作 ----------------

    private fun askPin() {
        pinShowing = true
        PinDialog.show(
            activity = this,
            title = "家长验证",
            onDismiss = { pinShowing = false }
        ) {
            pinShowing = false
            showParentOptions()
        }
    }

    private fun showParentOptions() {
        if (mode == MODE_REST) {
            val items = arrayOf(
                "结束这次休息，继续看",
                "关闭时长管控（今天不再打断）"
            )
            AlertDialog.Builder(this)
                .setTitle("家长操作")
                .setItems(items) { _, which ->
                    when (which) {
                        0 -> {
                            Timer.endRestEarly()
                            finish()
                        }
                        1 -> {
                            Config.limitEnabled = false
                            Timer.endRestEarly()
                            Toast.makeText(this, "时长管控已关，长按菜单键可重开", Toast.LENGTH_LONG).show()
                            finish()
                        }
                    }
                }
                .setNegativeButton("关闭", null)
                .show()
        } else {
            val items = arrayOf(
                "今天再给 30 分钟",
                "今天再给 60 分钟",
                "今天到此为止"
            )
            AlertDialog.Builder(this)
                .setTitle("家长操作")
                .setItems(items) { _, which ->
                    when (which) {
                        0 -> {
                            Timer.grantMinutes(30)
                            finish()
                        }
                        1 -> {
                            Timer.grantMinutes(60)
                            finish()
                        }
                        else -> finish()
                    }
                }
                .setNegativeButton("关闭", null)
                .show()
        }
    }
}
