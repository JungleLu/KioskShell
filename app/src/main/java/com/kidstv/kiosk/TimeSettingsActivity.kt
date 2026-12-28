package com.kidstv.kiosk

import android.os.Bundle
import android.view.KeyEvent
import android.view.View
import androidx.appcompat.app.AlertDialog
import androidx.appcompat.app.AppCompatActivity
import com.kidstv.kiosk.databinding.ActivityTimeSettingsBinding
import com.kidstv.kiosk.databinding.ItemTimeRowBinding

/**
 * 通用设置页。
 *
 * 用左右键改数值而不是「点一下跳一档」：电视上一堆选项滚起来会让人失去耐心，
 * 左右加减更接近遥控器的心智。改完立即写 Config，Timer 下一秒就按新参数判定。
 *
 * 版式（v1.44）：原来一列 9 行，540dp 高的电视放不下，最上面一行会被顶出屏幕。改成两列网格：
 * 上下键先走左列（总开关、三个时长、清零、桌面小猫、猫咪互动），走到头接到右列（验证方式、自动进、语音、动效、
 * 试听、恢复默认），再往下是「返回」。左右只调数值，不换列。
 */
class TimeSettingsActivity : AppCompatActivity() {

    private lateinit var b: ActivityTimeSettingsBinding

    private val singleOptions = intArrayOf(0, 10, 15, 20, 25, 30, 40, 45, 60)
    private val restOptions = intArrayOf(0, 1, 3, 5, 10, 15, 20, 30)
    private val dailyOptions = intArrayOf(0, 30, 45, 60, 90, 120, 150, 180)

    /** 上下键的行走顺序：左列自上而下 → 右列自上而下 → 返回 */
    private val order: List<View> by lazy {
        listOf(
            b.rowMaster.root, b.rowSingle.root, b.rowRest.root, b.rowDaily.root, b.rowReset.root,
            b.rowCat.root, b.rowCatInteract.root,
            b.rowGate.root, b.rowAuto.root, b.rowVoice.root, b.rowMotion.root, b.rowPreview.root,
            b.rowDefault.root, b.btnBack,
        )
    }

    override fun onCreate(savedInstanceState: Bundle?) {
        KioskTheme.apply(this)
        super.onCreate(savedInstanceState)
        b = ActivityTimeSettingsBinding.inflate(layoutInflater)
        setContentView(b.root)
        FocusFx.blobs(b.blobs)

        bindStepRow(b.rowMaster) { dir ->
            // 左 = 关，右 = 开。以前关掉之后没有任何开关能再打开（只有「恢复默认」会顺带打开，
            // 但那会把调好的时长一起冲掉）
            Config.limitEnabled = dir > 0
        }
        // OK = 在开 / 关之间切换
        b.rowMaster.root.setOnClickListener {
            Config.limitEnabled = !Config.limitEnabled
            render()
            FocusFx.bump(b.rowMaster.rowValue)
        }
        bindStepRow(b.rowSingle) { dir ->
            Config.singleMinutes = shift(singleOptions, Config.singleMinutes, dir)
        }
        bindStepRow(b.rowRest) { dir ->
            Config.restMinutes = shift(restOptions, Config.restMinutes, dir)
        }
        bindStepRow(b.rowDaily) { dir ->
            Config.dailyMinutes = shift(dailyOptions, Config.dailyMinutes, dir)
        }
        bindStepRow(b.rowGate) { dir ->
            Config.gateMode = shiftMode(Config.gateMode, dir).key
        }
        bindStepRow(b.rowAuto) {
            Config.autoLaunch = !Config.autoLaunch
        }
        bindStepRow(b.rowVoice) {
            Config.voiceEnabled = !Config.voiceEnabled
        }
        bindStepRow(b.rowMotion) {
            Config.motionEnabled = !Config.motionEnabled
        }
        bindStepRow(b.rowCat) {
            Config.catEnabled = !Config.catEnabled
        }
        bindStepRow(b.rowCatInteract) {
            Config.catInteractionEnabled = !Config.catInteractionEnabled
        }

        b.rowPreview.root.setOnClickListener { Voice.preview(this) }
        // 清零和恢复默认都是一点就生效的大动作：先问一句（以前没有二次确认）
        b.rowReset.root.setOnClickListener {
            confirm(R.string.reset_confirm_title, R.string.reset_confirm_msg) {
                Timer.resetToday()
                render()
            }
        }
        b.rowDefault.root.setOnClickListener {
            confirm(R.string.default_confirm_title, R.string.default_confirm_msg) {
                applyDefaults()
                render()
            }
        }
        b.btnBack.setOnClickListener { finish() }

        wireNavigation()
        render()
        b.rowSingle.root.requestFocus()
    }

    override fun onResume() {
        super.onResume()
        render()
    }

    override fun onDestroy() {
        Voice.release()
        super.onDestroy()
    }

    override fun onKeyDown(keyCode: Int, event: KeyEvent?): Boolean {
        if (keyCode == KeyEvent.KEYCODE_BACK) {
            finish()
            return true
        }
        return super.onKeyDown(keyCode, event)
    }

    // ---------------- 行绑定 ----------------

    /** 左右键改值，OK 键也当成「加一档」（总开关那行在 onCreate 里单独改成"切换"） */
    private fun bindStepRow(row: ItemTimeRowBinding, change: (Int) -> Unit) {
        row.root.setOnKeyListener(object : View.OnKeyListener {
            override fun onKey(v: View?, keyCode: Int, event: KeyEvent?): Boolean {
                if (event?.action != KeyEvent.ACTION_DOWN) return false
                when (keyCode) {
                    KeyEvent.KEYCODE_DPAD_LEFT -> {
                        changed(row, -1, change)
                        return true
                    }
                    KeyEvent.KEYCODE_DPAD_RIGHT -> {
                        changed(row, 1, change)
                        return true
                    }
                }
                return false
            }
        })
        row.root.setOnClickListener { changed(row, 1, change) }
    }

    private fun changed(row: ItemTimeRowBinding, dir: Int, change: (Int) -> Unit) {
        val before = row.rowValue.text
        change(dir)
        render()
        if (row.rowValue.text == before) {
            // 到头了：抖一下，告诉家长"这边没有了"
            FocusFx.shake(row.root)
        } else {
            FocusFx.bump(row.rowValue)
        }
    }

    /** 上下在列里走（到头接到另一列 / 返回），左右留给调数值：显式写死，不靠系统猜 */
    private fun wireNavigation() {
        val n = order.size
        for (i in 0 until n) {
            val v = order[i]
            v.nextFocusUpId = order[(i - 1 + n) % n].id
            v.nextFocusDownId = order[(i + 1) % n].id
            v.nextFocusLeftId = v.id
            v.nextFocusRightId = v.id
        }
    }

    private fun confirm(titleRes: Int, msgRes: Int, onYes: () -> Unit) {
        AlertDialog.Builder(this)
            .setTitle(titleRes)
            .setMessage(msgRes)
            .setPositiveButton(R.string.confirm_yes) { _, _ -> onYes() }
            .setNegativeButton(R.string.cancel, null)
            .show()
    }

    private fun applyDefaults() {
        Config.singleMinutes = 25
        Config.restMinutes = 5
        Config.dailyMinutes = 60
        Config.limitEnabled = true
        Config.gateMode = "pin"
        Config.voiceEnabled = true
        Config.motionEnabled = true
        Config.catEnabled = true
        Config.catInteractionEnabled = true
    }

    private fun render() {
        val on = getString(R.string.value_on)
        val off = getString(R.string.value_off)

        b.rowMaster.rowLabel.text = getString(R.string.row_master)
        b.rowMaster.rowValue.text = if (Config.limitEnabled) on else off
        b.rowMaster.rowHint.text = "◀ ▶"

        b.rowSingle.rowLabel.text = getString(R.string.row_single)
        b.rowSingle.rowValue.text = minutesText(Config.singleMinutes, 0)
        b.rowSingle.rowHint.text = "◀ ▶"

        b.rowRest.rowLabel.text = getString(R.string.row_rest)
        b.rowRest.rowValue.text = minutesText(Config.restMinutes, 1)
        b.rowRest.rowHint.text = "◀ ▶"

        b.rowDaily.rowLabel.text = getString(R.string.row_daily)
        b.rowDaily.rowValue.text = minutesText(Config.dailyMinutes, 0)
        b.rowDaily.rowHint.text = "◀ ▶"

        // 总开关关着时，时长那几行淡一点：值还能先调好，只是现在不管
        val limited = Config.limitEnabled
        for (row in listOf(b.rowSingle, b.rowRest, b.rowDaily, b.rowReset)) {
            row.root.alpha = if (limited) 1f else 0.5f
        }

        b.rowGate.rowLabel.text = getString(R.string.row_gate)
        b.rowGate.rowValue.text = Challenge.Mode.of(Config.gateMode).label
        b.rowGate.rowHint.text = "◀ ▶"

        b.rowAuto.rowLabel.text = getString(R.string.row_auto)
        b.rowAuto.rowValue.text =
            getString(if (Config.autoLaunch) R.string.value_on else R.string.value_off)
        // 多选时自动进入不生效：没有"该进哪个"的答案，所以直接把原因写在行尾
        b.rowAuto.rowHint.text =
            if (Config.targets.size > 1) getString(R.string.row_auto_multi) else "◀ ▶"

        b.rowVoice.rowLabel.text = getString(R.string.row_voice)
        b.rowVoice.rowValue.text =
            getString(if (Config.voiceEnabled) R.string.value_on else R.string.value_off)
        b.rowVoice.rowHint.text = "◀ ▶"

        b.rowMotion.rowLabel.text = getString(R.string.row_motion)
        b.rowMotion.rowValue.text =
            getString(if (Config.motionEnabled) R.string.value_on else R.string.value_off)
        b.rowMotion.rowHint.text = "◀ ▶"

        b.rowCat.rowLabel.text = getString(R.string.row_cat)
        b.rowCat.rowValue.text = if (Config.catEnabled) on else off
        b.rowCat.rowHint.text = "◀ ▶"

        // 「桌面小猫」关着时互动这一行淡一点：值能先改，只是猫不在时不起作用
        b.rowCatInteract.rowLabel.text = getString(R.string.row_cat_interact)
        b.rowCatInteract.rowValue.text = if (Config.catInteractionEnabled) on else off
        b.rowCatInteract.rowHint.text = "◀ ▶"
        b.rowCatInteract.root.alpha = if (Config.catEnabled) 1f else 0.5f

        b.rowPreview.rowLabel.text = getString(R.string.row_preview)
        b.rowPreview.rowValue.text = ""
        b.rowPreview.rowHint.text = getString(R.string.row_preview_hint)

        b.rowReset.rowLabel.text = getString(R.string.row_reset, Timer.dayUsedSeconds() / 60)
        b.rowReset.rowValue.text = ""
        b.rowReset.rowHint.text = getString(R.string.row_reset_hint)

        b.rowDefault.rowLabel.text = getString(R.string.row_default)
        b.rowDefault.rowValue.text = ""
        b.rowDefault.rowHint.text = getString(R.string.row_default_hint)
    }

    private fun minutesText(value: Int, zeroMeans: Int): String {
        if (value <= 0) {
            return getString(
                if (zeroMeans == 1) R.string.value_no_rest else R.string.value_unlimited
            )
        }
        return getString(R.string.minutes, value)
    }

    private fun shift(options: IntArray, current: Int, dir: Int): Int {
        val index = options.indexOfFirst { it == current }
        if (index < 0) return options.firstOrNull { it > current } ?: options.last()
        val next = (index + dir).coerceIn(0, options.size - 1)
        return options[next]
    }

    private fun shiftMode(current: String, dir: Int): Challenge.Mode {
        val modes = Challenge.Mode.values()
        val index = modes.indexOfFirst { it.key == current }
        val start = if (index < 0) 0 else index
        return modes[(start + dir + modes.size) % modes.size]
    }
}
