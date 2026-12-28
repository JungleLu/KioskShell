package com.kidstv.kiosk

import android.animation.ObjectAnimator
import android.animation.ValueAnimator
import android.content.Context
import android.content.Intent
import android.os.Bundle
import android.os.Handler
import android.os.Looper
import android.util.Log
import android.view.Gravity
import android.view.KeyEvent
import android.view.View
import android.view.WindowManager
import android.widget.FrameLayout
import android.widget.Toast
import androidx.appcompat.app.AlertDialog
import androidx.appcompat.app.AppCompatActivity
import com.kidstv.kiosk.databinding.ActivityLockBinding

/**
 * 到点后盖在最上面的锁屏页。两种形态：
 *  - MODE_REST：休息倒计时，到点自动解开
 *  - MODE_DAY：今天的额度用完了，只能等明天或家长手动加时
 *
 * 返回键无效。点左下角「家长」+ 密码才能动（长按菜单键那条路在部分固件上走不通）。
 *
 * 这一页是「半透明」活动（themes.xml 的 Theme.Kiosk.Lock），内容其实画满不透明：
 * 系统因此不会 stop 下面的播放器，解锁后画面 Surface 还在，不会黑屏只剩声音（v1.43）。
 * 前提是播放器自己扛得住 onPause / onResume —— 实测也有扛不住的
 * （Ghosten 的 MPV 内核解锁后定格），那种只能换播放器设置，这里不认包名。
 * 声音由 [MediaGuard] 和 [audioProbe] 负责。
 *
 * 版式（v1.44）：休息 = 小猫睡觉 + 进度环套着大数字；额度用完 = 夜空卡片（月亮、星星、睡着的小猫）。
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

        /** 休息最后这么多秒：小猫醒来伸懒腰、数字轻轻脉动 */
        private const val ALMOST_DONE_SEC = 10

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

    /** 这一页自己的小猫（和首页那只长得一样，但各是各的 WebView） */
    private lateinit var cat: CatView

    private var mode = MODE_REST

    /** 这一轮休息的总秒数：进度环按"还剩 / 总共"画 */
    private var restTotal = 0

    /** 休息最后几秒的小动作只做一次 */
    private var wokeUp = false
    private var pulsing = false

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
        FocusFx.attach(binding.parentBtn, stateAnim = R.animator.pill_state)
        FocusFx.blobs(binding.blobs)

        cat = CatView(this)
        FocusFx.attach(cat, stateAnim = R.animator.pill_state)
        applyCatSettings()
        mode = intent.getStringExtra(EXTRA_MODE) ?: MODE_REST
        applyMode()

        // 先占住音频焦点，再说语音：理会焦点的播放器收到 LOSS_TRANSIENT 会暂停，
        // 解锁归还焦点时自动续播。放在 speak() 前面，免得播放器先收到语音那条
        // MAY_DUCK（只压低音量、不停），之后就不再收到更强的 LOSS_TRANSIENT 了
        MediaGuard.hold(this)
        speak()
        handler.postDelayed(ticker, 1000L)
    }

    override fun onNewIntent(intent: Intent?) {
        super.onNewIntent(intent)
        // 看门狗每 8 秒把这一页重新拉起来一次，模式一般不变；变了（休息 → 额度用完）才重排版面
        val newMode = intent?.getStringExtra(EXTRA_MODE)
        if (newMode != null && newMode != mode) {
            mode = newMode
            applyMode()
        }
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
        // 长按菜单键中途被打断（门禁弹窗盖上来）后手势会卡住：复位
        unlockKeyHeld = false
        handler.removeCallbacks(unlockRunnable)
        applyCatSettings()
        if (::cat.isInitialized) cat.setRunning(true)
        refresh()
        keepFocus()
        // 声音检查只排一次：每 8 秒 reassertLock 会再走一次 onResume
        if (!probeScheduled) {
            probeScheduled = true
            handler.postDelayed(audioProbe, AUDIO_PROBE_DELAY_MS)
        }
    }

    override fun onPause() {
        if (::cat.isInitialized) cat.setRunning(false)
        super.onPause()
    }

    override fun onDestroy() {
        handler.removeCallbacks(ticker)
        handler.removeCallbacks(unlockRunnable)
        handler.removeCallbacks(audioProbe)
        if (::cat.isInitialized) cat.release()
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

    /** 按「桌面小猫」「猫咪互动」调整小猫和它身后的暖光（两个位置的盒子都管） */
    private fun applyCatSettings() {
        if (!::cat.isInitialized) return
        cat.applySettings()
        val vis = if (Config.catEnabled) View.VISIBLE else View.GONE
        binding.catSlotRest.visibility = vis
        binding.catSlotNight.visibility = vis
    }

    /** 猫被关掉 / 不能互动时，焦点如果原来停在猫上会丢：补回到左下角「家长」 */
    private fun keepFocus() {
        if (currentFocus == null) binding.parentBtn.requestFocus()
    }

    /** 按模式挑一块版面，并把小猫搬到对应的位置上（猫只有一个） */
    private fun applyMode() {
        val rest = mode == MODE_REST
        binding.restPanel.visibility = if (rest) View.VISIBLE else View.GONE
        binding.dayPanel.visibility = if (rest) View.GONE else View.VISIBLE
        (cat.parent as? android.view.ViewGroup)?.removeView(cat)
        if (rest) {
            binding.catSlotRest.addView(
                cat,
                FrameLayout.LayoutParams(dp(180), dp(221), Gravity.BOTTOM or Gravity.CENTER_HORIZONTAL)
            )
        } else {
            binding.catSlotNight.addView(
                cat,
                FrameLayout.LayoutParams(dp(160), dp(196), Gravity.BOTTOM or Gravity.START).apply {
                    marginStart = dp(20)
                    bottomMargin = dp(4)
                }
            )
        }
        restTotal = 0
        wokeUp = false
        setPulse(false)
        // 两种形态下它都在睡
        cat.sleep()
        twinkle()
    }

    private fun refresh() {
        if (mode == MODE_REST) {
            val left = Timer.restRemainingSeconds()
            if (left <= 0) {
                Timer.onRestDone()
                finish()
                return
            }
            if (restTotal <= 0) restTotal = if (Config.restMinutes > 0) Config.restMinutes * 60 else left
            // 家长中途把休息改长了、或刚打开页面时剩余比记录的大：以大的为准
            if (left > restTotal) restTotal = left

            binding.titleText.text = "休息一下"
            binding.ringNum.text = formatClock(left)
            binding.subText.text = "看看远处，让眼睛休息一下\n到点自动继续"
            binding.hintText.text = getString(R.string.lock_hint_rest)

            val fraction = left.toFloat() / restTotal
            binding.ring.setProgress(fraction)
            val warn = left <= 60 || fraction <= 0.2f
            binding.ring.setWarn(warn)
            binding.ringNum.setTextColor(
                KioskTheme.color(
                    this,
                    if (warn) R.attr.kioskWarn else R.attr.kioskAccent,
                    R.color.cream_accent
                )
            )
            // 最后 10 秒：小猫醒来伸个懒腰、数字轻轻脉动 —— "快到了"
            if (left <= ALMOST_DONE_SEC) {
                if (!wokeUp) {
                    wokeUp = true
                    cat.wake()
                    cat.stretch()
                }
                setPulse(true)
            }
        } else {
            // 过了零点额度自己恢复了（Config.dayBlocked 按 block_date 判定，跨天即清）：该解锁了。
            // 以前这里从不 finish，电视开着过零点就一直锁到家长来
            if (!Config.dayBlocked) {
                finish()
                return
            }
            val used = Timer.dayUsedSeconds() / 60
            val limit = Config.dailyMinutes
            binding.daySub.text = "今天已经看了 $used 分钟" +
                if (limit > 0) " · 每天 $limit 分钟" else ""
            binding.hintText.text = getString(R.string.lock_hint_day)
        }
    }

    private fun setPulse(on: Boolean) {
        if (pulsing == on) return
        pulsing = on
        FocusFx.pulse(binding.ringNum, on)
    }

    /** 夜空卡片里的星星一闪一闪，各错开一点（动效关着就是静止的） */
    private fun twinkle() {
        if (!Config.motionEnabled) return
        val stars = listOf(binding.star1, binding.star2, binding.star3, binding.star4, binding.star5, binding.star6)
        stars.forEachIndexed { i, star ->
            ObjectAnimator.ofFloat(star, View.ALPHA, 1f, 0.3f).apply {
                duration = 1100L + i * 150L
                repeatMode = ValueAnimator.REVERSE
                repeatCount = ValueAnimator.INFINITE
                startDelay = i * 220L
                start()
            }
        }
    }

    private fun formatClock(seconds: Int): String {
        val m = seconds / 60
        val s = seconds % 60
        return String.format("%02d:%02d", m, s)
    }

    private fun dp(value: Int): Int = (value * resources.displayMetrics.density).toInt()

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
        // 家长在输密码 / 算题：小猫捂眼不看
        if (::cat.isInitialized) cat.setPrivacy(true)
        PinDialog.show(
            activity = this,
            title = "家长验证",
            onDismiss = {
                pinShowing = false
                if (::cat.isInitialized) cat.setPrivacy(false)
            }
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
                            // 以前这里教"长按菜单键可重开"：关掉之后菜单里并没有重开的开关（v1.44 补上了总开关）
                            Toast.makeText(this, R.string.limit_off_toast, Toast.LENGTH_LONG).show()
                            finish()
                        }
                    }
                }
                .setNegativeButton(R.string.menu_close, null)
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
                        // 「今天到此为止」= 不加时，锁屏页当然要留着。
                        // 以前这里是 finish()，孩子能看到 6~8 秒桌面又被锁回去（看门狗会再盖上来）
                        else -> {
                        }
                    }
                }
                .setNegativeButton(R.string.menu_close, null)
                .show()
        }
    }
}
