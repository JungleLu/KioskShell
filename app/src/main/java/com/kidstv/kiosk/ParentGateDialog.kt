package com.kidstv.kiosk

import android.app.Activity
import android.content.Context
import android.content.Intent
import android.os.Handler
import android.os.Looper
import android.os.SystemClock
import android.view.KeyEvent
import android.view.LayoutInflater
import android.view.WindowManager
import androidx.appcompat.app.AlertDialog
import com.kidstv.kiosk.databinding.DialogParentGateBinding

/**
 * 家长门禁弹窗：自绘数字键盘 + 每次随机出题 + 答错换题 + 3 次错锁 60 秒。
 *
 * 为什么不用 EditText：电视上 EditText 一获得焦点就走 InputMethodManager，
 * Leanback 输入法是整屏覆盖，会把弹窗盖掉；部分海信/创维固件干脆没有 IME，
 * 表现为"按 OK 没反应"。所以键盘必须自己画。
 */
object ParentGateDialog {

    private const val MAX_FAILS = 3
    private const val COOL_MS = 60_000L

    fun show(
        activity: Activity,
        title: String = "家长验证",
        onDismiss: () -> Unit = {},
        onOk: () -> Unit
    ) {
        val b = DialogParentGateBinding.inflate(LayoutInflater.from(activity))
        val mode = Challenge.currentMode()
        var question = Challenge.current(mode)
        var input = StringBuilder()
        var cooling = false

        val handler = Handler(Looper.getMainLooper())
        val dialog = AlertDialog.Builder(activity)
            .setView(b.root)
            .create()

        b.gateTitle.text = title
        b.gatePrompt.text = question.prompt

        // 答案格（v1.44）：纯数字密码 = 一个宽格子里画圆点（不泄露密码是几位）；
        // 算术题 = 答案几位就几个格子，数字落进对应的格子。答错换题后位数可能变，格子要重排
        val pinMode = mode == Challenge.Mode.PIN
        val slots = ArrayList<android.widget.TextView>()
        fun buildSlots() {
            b.gateSlots.removeAllViews()
            slots.clear()
            val count = if (pinMode) 1 else question.answer.length.coerceIn(1, 4)
            repeat(count) {
                val s = makeSlot(activity, pinMode)
                slots.add(s)
                b.gateSlots.addView(s)
            }
        }
        buildSlots()

        fun renderInput(changedIndex: Int = -1) {
            for (i in slots.indices) {
                val s = slots[i]
                if (pinMode) {
                    s.text = "•".repeat(input.length)
                    s.isActivated = input.isNotEmpty()
                } else {
                    val ch = if (i < input.length) input[i].toString() else ""
                    if (s.text?.toString() != ch) {
                        s.text = ch
                        s.isActivated = ch.isNotEmpty()
                        // 刚落进去的那个数字弹一下
                        if (i == changedIndex) FocusFx.bump(s)
                    }
                }
            }
        }

        fun setKeysEnabled(enabled: Boolean) {
            val keys = listOf(
                b.k1, b.k2, b.k3, b.k4, b.k5, b.k6,
                b.k7, b.k8, b.k9, b.kDel, b.k0, b.kOk
            )
            for (k in keys) {
                k.isEnabled = enabled
                k.alpha = if (enabled) 1f else 0.35f
            }
            if (!enabled) {
                b.gateCancel.requestFocus()
            }
        }

        // 冷却倒计时（进程被杀也要认账，值存在 SharedPreferences 里）
        var coolTicker: Runnable? = null
        fun startCooldown(remainMs: Long) {
            cooling = true
            setKeysEnabled(false)
            var left = remainMs
            coolTicker = object : Runnable {
                override fun run() {
                    if (left <= 0) {
                        cooling = false
                        Config.gateCoolUntil = 0
                        b.gateError.text = ""
                        setKeysEnabled(true)
                        b.k5.requestFocus()
                        return
                    }
                    b.gateError.text = "错太多次，${left / 1000} 秒后再试"
                    left -= 1000
                    handler.postDelayed(this, 1000L)
                }
            }
            handler.post(coolTicker!!)
        }

        // 纯数字档要能输满 8 位（默认密码就是 6 位）；数学题答案几位就只能输几位
        val maxLen = if (pinMode) 8 else question.answer.length.coerceIn(1, 4)

        fun append(ch: Char) {
            if (cooling) return
            if (input.length >= maxLen) return
            input.append(ch)
            b.gateError.text = ""
            renderInput(input.length - 1)
        }

        fun backspace() {
            if (cooling || input.isEmpty()) return
            input.deleteCharAt(input.length - 1)
            b.gateError.text = ""
            renderInput()
        }

        fun submit() {
            if (cooling) return
            if (input.isEmpty()) {
                // 空输入按确定：给提示 + 抖一下，不能毫无反应
                b.gateError.text = activity.getString(R.string.gate_empty)
                FocusFx.shake(b.gateSlots)
                return
            }
            if (input.toString() == question.answer) {
                Config.gateFails = 0
                Config.gateCoolUntil = 0
                Config.clearChallenge()
                handler.removeCallbacksAndMessages(null)
                dialog.dismiss()
                onOk()
                return
            }

            // 答错：抖一下、换一道新题，累计 3 次锁 60 秒（以前第 3 次突然就锁，家长不知道还剩几次）
            FocusFx.shake(b.gateSlots)
            val fails = Config.gateFails + 1
            if (fails >= MAX_FAILS) {
                Config.gateFails = 0
                Config.gateCoolUntil = SystemClock.elapsedRealtime() + COOL_MS
                question = Challenge.refresh(mode)
                b.gatePrompt.text = question.prompt
                input = StringBuilder()
                buildSlots()
                renderInput()
                startCooldown(COOL_MS)
            } else {
                Config.gateFails = fails
                b.gateError.text =
                    (if (mode == Challenge.Mode.PIN) "密码不对" else "答案不对，再算一次") +
                        " · " + activity.getString(R.string.gate_left_tries, MAX_FAILS - fails)
                question = Challenge.refresh(mode)
                b.gatePrompt.text = question.prompt
                input = StringBuilder()
                buildSlots()
                renderInput()
            }
        }

        b.k0.setOnClickListener { append('0') }
        b.k1.setOnClickListener { append('1') }
        b.k2.setOnClickListener { append('2') }
        b.k3.setOnClickListener { append('3') }
        b.k4.setOnClickListener { append('4') }
        b.k5.setOnClickListener { append('5') }
        b.k6.setOnClickListener { append('6') }
        b.k7.setOnClickListener { append('7') }
        b.k8.setOnClickListener { append('8') }
        b.k9.setOnClickListener { append('9') }
        b.kDel.setOnClickListener { backspace() }
        b.kOk.setOnClickListener { submit() }
        b.gateCancel.setOnClickListener { dialog.dismiss() }
        // 诊断入口必须放在密码框里，不能只放家长菜单 —— 有人连菜单都进不去，
        // 那才最需要这一页。它只读、不碰任何设置，所以不需要密码，也不关这个框
        b.gateDiag.setOnClickListener {
            try {
                activity.startActivity(Intent(activity, KeyDiagActivity::class.java))
            } catch (e: Exception) {
            }
        }

        dialog.setOnDismissListener {
            handler.removeCallbacksAndMessages(null)
            onDismiss()
        }
        dialog.setCanceledOnTouchOutside(false)

        // 硬件数字键兜底。绝不拦 DPAD_CENTER / ENTER —— 会和按键自身的点击叠加成两次
        dialog.setOnKeyListener { _, keyCode, event ->
            if (event.action != KeyEvent.ACTION_DOWN) return@setOnKeyListener false
            when (keyCode) {
                KeyEvent.KEYCODE_0, KeyEvent.KEYCODE_NUMPAD_0 -> { append('0'); true }
                KeyEvent.KEYCODE_1, KeyEvent.KEYCODE_NUMPAD_1 -> { append('1'); true }
                KeyEvent.KEYCODE_2, KeyEvent.KEYCODE_NUMPAD_2 -> { append('2'); true }
                KeyEvent.KEYCODE_3, KeyEvent.KEYCODE_NUMPAD_3 -> { append('3'); true }
                KeyEvent.KEYCODE_4, KeyEvent.KEYCODE_NUMPAD_4 -> { append('4'); true }
                KeyEvent.KEYCODE_5, KeyEvent.KEYCODE_NUMPAD_5 -> { append('5'); true }
                KeyEvent.KEYCODE_6, KeyEvent.KEYCODE_NUMPAD_6 -> { append('6'); true }
                KeyEvent.KEYCODE_7, KeyEvent.KEYCODE_NUMPAD_7 -> { append('7'); true }
                KeyEvent.KEYCODE_8, KeyEvent.KEYCODE_NUMPAD_8 -> { append('8'); true }
                KeyEvent.KEYCODE_9, KeyEvent.KEYCODE_NUMPAD_9 -> { append('9'); true }
                KeyEvent.KEYCODE_DEL -> { backspace(); true }
                else -> false
            }
        }

        dialog.setOnShowListener {
            dialog.window?.setSoftInputMode(WindowManager.LayoutParams.SOFT_INPUT_STATE_ALWAYS_HIDDEN)
            sizeToScreen(dialog, activity)
            b.root.post { b.k5.requestFocus() }
            val remain = cooldownRemaining()
            if (remain > 0) startCooldown(remain)
        }

        dialog.show()
    }

    /**
     * 单纯输入一串数字（改家长密码用）。
     * 同样走自绘键盘 —— 电视上没有系统键盘可用，EditText 在这里等于死路。
     */
    fun inputNumber(
        activity: Activity,
        title: String,
        prompt: String,
        maxLen: Int = 8,
        onOk: (String) -> Unit
    ) {
        val b = DialogParentGateBinding.inflate(LayoutInflater.from(activity))
        var input = StringBuilder()
        val dialog = AlertDialog.Builder(activity).setView(b.root).create()

        b.gateTitle.text = title
        b.gatePrompt.text = prompt
        b.gatePrompt.textSize = 24f
        b.gateError.text = ""

        // 一个宽格子，圆点跟着输入走
        val slot = makeSlot(activity, wide = true)
        b.gateSlots.addView(slot)

        fun render() {
            slot.text = "•".repeat(input.length)
            slot.isActivated = input.isNotEmpty()
        }

        fun append(ch: Char) {
            if (input.length >= maxLen) return
            b.gateError.text = ""
            input.append(ch)
            render()
            FocusFx.bump(slot)
        }

        fun backspace() {
            if (input.isEmpty()) return
            input.deleteCharAt(input.length - 1)
            render()
        }

        b.k0.setOnClickListener { append('0') }
        b.k1.setOnClickListener { append('1') }
        b.k2.setOnClickListener { append('2') }
        b.k3.setOnClickListener { append('3') }
        b.k4.setOnClickListener { append('4') }
        b.k5.setOnClickListener { append('5') }
        b.k6.setOnClickListener { append('6') }
        b.k7.setOnClickListener { append('7') }
        b.k8.setOnClickListener { append('8') }
        b.k9.setOnClickListener { append('9') }
        b.kDel.setOnClickListener { backspace() }
        b.kOk.setOnClickListener {
            if (input.isEmpty()) {
                b.gateError.text = activity.getString(R.string.gate_empty)
                FocusFx.shake(b.gateSlots)
                return@setOnClickListener
            }
            dialog.dismiss()
            onOk(input.toString())
        }
        b.gateCancel.setOnClickListener { dialog.dismiss() }
        // 这一页只是输入数字，诊断入口不给（看密码框里那个就够）
        b.gateDiag.visibility = android.view.View.GONE

        dialog.setCanceledOnTouchOutside(false)
        dialog.setOnKeyListener { _, keyCode, event ->
            if (event.action != KeyEvent.ACTION_DOWN) return@setOnKeyListener false
            when (keyCode) {
                KeyEvent.KEYCODE_0, KeyEvent.KEYCODE_NUMPAD_0 -> { append('0'); true }
                KeyEvent.KEYCODE_1, KeyEvent.KEYCODE_NUMPAD_1 -> { append('1'); true }
                KeyEvent.KEYCODE_2, KeyEvent.KEYCODE_NUMPAD_2 -> { append('2'); true }
                KeyEvent.KEYCODE_3, KeyEvent.KEYCODE_NUMPAD_3 -> { append('3'); true }
                KeyEvent.KEYCODE_4, KeyEvent.KEYCODE_NUMPAD_4 -> { append('4'); true }
                KeyEvent.KEYCODE_5, KeyEvent.KEYCODE_NUMPAD_5 -> { append('5'); true }
                KeyEvent.KEYCODE_6, KeyEvent.KEYCODE_NUMPAD_6 -> { append('6'); true }
                KeyEvent.KEYCODE_7, KeyEvent.KEYCODE_NUMPAD_7 -> { append('7'); true }
                KeyEvent.KEYCODE_8, KeyEvent.KEYCODE_NUMPAD_8 -> { append('8'); true }
                KeyEvent.KEYCODE_9, KeyEvent.KEYCODE_NUMPAD_9 -> { append('9'); true }
                KeyEvent.KEYCODE_DEL -> { backspace(); true }
                else -> false
            }
        }
        dialog.setOnShowListener {
            dialog.window?.setSoftInputMode(WindowManager.LayoutParams.SOFT_INPUT_STATE_ALWAYS_HIDDEN)
            sizeToScreen(dialog, activity)
            b.root.post { b.k5.requestFocus() }
        }
        dialog.show()
    }

    /**
     * 一个答案格（v1.44）：算术题是 46×54dp 的方格，纯数字密码是一个宽格。
     * 输入落格后代码里 setActivated(true)，背景换成强调色描边（见 bg_slot.xml）。
     */
    private fun makeSlot(ctx: Context, wide: Boolean): android.widget.TextView {
        fun dp(v: Int) = (v * ctx.resources.displayMetrics.density).toInt()
        return android.widget.TextView(ctx).apply {
            background = KioskTheme.drawable(ctx, R.attr.kioskSlot)
            gravity = android.view.Gravity.CENTER
            textSize = if (wide) 22f else 28f
            setTypeface(null, android.graphics.Typeface.BOLD)
            setTextColor(KioskTheme.color(ctx, R.attr.kioskAccent, R.color.cream_accent))
            if (wide) {
                minWidth = dp(150)
                setPadding(dp(20), 0, dp(20), 0)
                letterSpacing = 0.2f
            }
            layoutParams = android.widget.LinearLayout.LayoutParams(
                if (wide) android.view.ViewGroup.LayoutParams.WRAP_CONTENT else dp(46),
                dp(54)
            ).apply {
                marginStart = dp(5)
                marginEnd = dp(5)
            }
        }
    }

    /**
     * 按屏幕像素算窗口尺寸。
     *
     * 1920×1080 + 密度 320 的电视只有 540dp 可用高度，主题里写百分比（windowMinWidth*）
     * 会和内容自身的 wrap_content 打架，出现过"只显示一行键盘、其余被挤出屏幕"。
     * 所以宽度取屏幕的一半，高度交给内容自己决定，超了由布局里的 ScrollView 兜。
     */
    private fun sizeToScreen(dialog: AlertDialog, activity: Activity) {
        val dm = activity.resources.displayMetrics
        val width = (dm.widthPixels * 0.50f).toInt().coerceAtLeast(480)
        dialog.window?.setLayout(width, WindowManager.LayoutParams.WRAP_CONTENT)
    }

    /**
     * 剩下的冷却时间。用 elapsedRealtime 计时，改系统日期绕不过去；
     * 电视重启后 elapsed 归零，剩余时间会被算得偏大，所以夹到 60 秒封顶。
     */
    private fun cooldownRemaining(): Long {
        val until = Config.gateCoolUntil
        if (until <= 0L) return 0L
        val left = until - SystemClock.elapsedRealtime()
        return left.coerceIn(0L, COOL_MS)
    }
}
