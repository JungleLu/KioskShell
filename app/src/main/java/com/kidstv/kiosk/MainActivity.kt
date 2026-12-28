package com.kidstv.kiosk

import android.content.Intent
import android.os.Build
import android.os.Bundle
import android.os.Handler
import android.os.Looper
import android.os.SystemClock
import android.provider.Settings
import android.view.KeyEvent
import android.widget.Toast
import androidx.appcompat.app.AlertDialog
import androidx.appcompat.app.AppCompatActivity
import com.kidstv.kiosk.databinding.ActivityMainBinding

class MainActivity : AppCompatActivity() {

    private lateinit var binding: ActivityMainBinding

    /** 首页右下角的小猫（v1.44）。WebView 里的引擎起不来时它自己会隐藏，桌面照常 */
    private lateinit var cat: CatView

    /** 正在打开应用：防连按，并用底部那条「正在打开 xx…」给回应（冷启动要 1~3 秒） */
    private var launching = false
    private var launchLabel = ""

    /** 刚从桌面进了目标应用：回到桌面时让猫伸个懒腰 */
    private var awayToApp = false

    /** 当前排着的应用卡片：焦点落到上面让猫好奇，也用来记住上次选中的那张 */
    private val appCards = ArrayList<android.view.View>()
    private var lastCardTag: String? = null

    private val handler = Handler(Looper.getMainLooper())
    private var unlockKeyHeld = false
    private var pinDialogShowing = false

    /** 300ms 后才出现：快的应用看不到提示，不闪 */
    private val launchPillShow = Runnable {
        binding.launchPill.text = getString(R.string.launching, launchLabel.ifEmpty { "应用" })
        binding.launchPill.visibility = android.view.View.VISIBLE
    }
    private val launchPillHide = Runnable {
        handler.removeCallbacks(launchPillShow)
        binding.launchPill.visibility = android.view.View.GONE
    }

    /** 家长动过菜单/门禁，这一轮就别再自动跳应用了 */
    private var suppressAuto = false

    /** 刚从按键诊断页回来。回来那一下要把自动跳转再掐一次（onStop 会把 suppressAuto 复位） */
    private var diagOpen = false

    /**
     * 刚从菜单里跳去二级页面（通用设置 / 按键诊断），回来要把菜单补回来。
     *
     * 踩过的坑：家长菜单是 `AlertDialog.setItems()` 弹的，**点中任何一项对话框就自动关了**。
     * 二级页面按返回只是 `finish()`，回到桌面时菜单早已不在，家长只能重新点左下角「家长」
     * 再答一遍两位数题 —— 明明什么都没改，却像被踢出了菜单（v1.41 修）。
     */
    private var reopenMenuOnResume = false

    /**
     * 自动进入目标应用前的宽限时间。
     * 关键不在长短，而在「按任意键就取消自动跳」——家长动一下遥控器就有足够时间长按菜单。
     */
    private val autoLaunchDelay = 4000L

    /**
     * 刚把外部设置页拉起来的时刻（uptime，0 = 没有待校验的跳转）。
     *
     * 为什么要校验：有的固件会先把设置页显示出来、半秒后自己关掉（实测海信
     * `com.hisense.systemsettings.MainActivity` 曾这样），`startActivity` 一声不响地成功，
     * 家长看到的却是"点了没反应"。
     *
     * 判定方式不是"我们多快回来"—— 设置应用冷启动要几百毫秒，中途我们的界面会短暂
     * 回到前台，用时间差判会误报（实测 575ms 就误判过一次）。改成**过 2.5 秒看自己还
     * 有没有窗口焦点**：对方真站住了，我们就是失焦状态；还站在自己界面上，才是没打开。
     */
    private var pendingLandingAt = 0L

    private val landingCheck = Runnable {
        val at = pendingLandingAt
        pendingLandingAt = 0
        if (at == 0L) return@Runnable
        if (!hasWindowFocus()) return@Runnable
        android.util.Log.i(
            "KioskSettings",
            "landing: 跳出去 ${SystemClock.elapsedRealtime() - at}ms 后仍在自己界面，判定没打开"
        )
        showManualSettingsGuide()
    }

    /** 起一次"设置页到底开没开"的校验。只在确实发起了跳转后调用 */
    private fun armLandingCheck() {
        pendingLandingAt = SystemClock.elapsedRealtime()
        handler.removeCallbacks(landingCheck)
        handler.postDelayed(landingCheck, LANDING_CHECK_MS)
    }

    companion object {
        /** 家长进系统设置 / 无障碍设置时，看门狗暂停多久 */
        private const val WATCH_PAUSE_MS = 10 * 60 * 1000L

        /** 跳出去之后等这么久再确认对方有没有站住（要留够设置应用冷启动的时间） */
        private const val LANDING_CHECK_MS = 2500L
    }

    private val autoLaunchRunnable = Runnable {
        if (pinDialogShowing || suppressAuto) return@Runnable
        // 只在开机窗口内自动进一次；按 HOME 回来时这里已经不成立，桌面就停住不动
        if (!Config.autoLaunchDue()) return@Runnable
        if (Timer.restRemainingSeconds() > 0 || Config.dayBlocked) return@Runnable
        if (!anyTargetInstalled()) return@Runnable
        launchTarget()
    }

    private val unlockRunnable = Runnable {
        unlockKeyHeld = false
        if (!pinDialogShowing) showPinDialog()
    }

    override fun onCreate(savedInstanceState: Bundle?) {
        // 主题必须在 super.onCreate 之前设，否则窗口背景用的是清单里的默认皮肤
        KioskTheme.apply(this)
        super.onCreate(savedInstanceState)

        binding = ActivityMainBinding.inflate(layoutInflater)
        setContentView(binding.root)

        // 首页右下角的主题切换：点一下循环换肤。纯外观，不碰锁定状态
        binding.themeBtn.setOnClickListener { toggleTheme() }
        refreshThemeBtn()
        // 左下角「家长」：看得见的主入口。长按菜单键那条路在部分固件上根本走不通
        binding.parentBtn.setOnClickListener { showPinDialog() }
        FocusFx.attach(binding.parentBtn, stateAnim = R.animator.pill_state)
        FocusFx.attach(binding.themeBtn, stateAnim = R.animator.pill_state)
        FocusFx.blobs(binding.blobs)

        // 右下角的小猫：可聚焦，按 OK 摸它。160×196dp 是取景框的宽高比
        cat = CatView(this)
        binding.catSlot.addView(
            cat,
            android.widget.FrameLayout.LayoutParams(
                dp(160), dp(196), android.view.Gravity.BOTTOM or android.view.Gravity.CENTER_HORIZONTAL
            )
        )
        FocusFx.attach(cat, stateAnim = R.animator.pill_state)
        applyCatSettings()
        // 焦点走到哪，猫看到哪；落到应用卡片上会好奇
        binding.root.viewTreeObserver.addOnGlobalFocusChangeListener { _, next -> onFocusMoved(next) }

        refreshTarget()

        if (Config.firstRun) {
            Toast.makeText(this, "默认密码 123456，进家长菜单可改", Toast.LENGTH_LONG).show()
            Config.firstRun = false
        }

        // 计时服务常驻：桌面在前台时不计数，进了别的应用才计
        GuardService.start(this)
    }

    override fun onResume() {
        super.onResume()

        // 长按菜单键中途被打断（锁屏页盖上来）后 unlockKeyHeld 会一直卡在 true，手势就失效了：回到桌面复位
        unlockKeyHeld = false
        handler.removeCallbacks(unlockRunnable)
        launching = false
        launchPillHide.run()
        // 设置页里可能改过「桌面小猫」「猫咪互动」开关
        applyCatSettings()
        cat.setRunning(true)
        // 设置页里可能改过「界面动效」开关
        FocusFx.applyMotion(binding.parentBtn, R.animator.pill_state)
        FocusFx.applyMotion(binding.themeBtn, R.animator.pill_state)
        FocusFx.applyMotion(cat, R.animator.pill_state)

        // 从诊断页回来：onStop 已经把 suppressAuto 复位了，这里补一刀，
        // 免得家长还没看完结论就被自动送进播放器
        if (diagOpen) {
            diagOpen = false
            suppressAuto = true
            handler.removeCallbacks(autoLaunchRunnable)
        }

        // 重新打开儿童桌面 = 结束「本次放行」。家长从聚好看点图标回来，就自动恢复锁定，
        // 不用再进菜单点一次。（打开放行按钮时是往 HOME 走，不会回到这里，所以不会误清）
        if (Config.passOnce) {
            Config.passOnce = false
            Toast.makeText(this, "已结束放行，恢复锁定", Toast.LENGTH_SHORT).show()
        }

        Timer.setWatching(false)
        refreshTarget()
        refreshTimeInfo()
        keepFocus()

        // 固件按属性直启桌面的机型（实测创维酷开）：回到儿童桌面就把属性补回自己。
        // 能力探测是进程内缓存的，普通机型这里只是一次布尔判断。
        if (Config.kioskMode && Config.locked && !Config.passOnce) {
            try {
                FirmwareHome.applyIfNeeded(this)
            } catch (e: Exception) {
            }
        }

        // 悬浮窗权限被系统无声收回过（海信固件实测 4~6 分钟一次）。
        // v1.27 起它不是必需品：到点锁屏和开机拉起都改走无障碍通道，
        // 所以这里不再弹窗打断家长，只在家长菜单里给一行状态。
        if (Config.overlayLost) Config.overlayLost = false
        refreshThemeBtn()

        // Device Owner 下每次回桌面都重申一遍：HOME 归属 + 白名单（有些固件会自己改回去）
        if (Kiosk.isDeviceOwner(this)) {
            Kiosk.applyPolicy(this)
            if (Config.lockTask && !Kiosk.isLockTaskActive(this)) {
                Kiosk.enter(this)
            }
        }

        // 孩子按 HOME 躲开休息锁屏，回到桌面也要挡回去
        when {
            Timer.restRemainingSeconds() > 0 -> LockActivity.open(this, LockActivity.MODE_REST)
            Config.dayBlocked -> LockActivity.open(this, LockActivity.MODE_DAY)
            else -> scheduleAutoLaunch()
        }

        // 从二级页面退回来：把家长菜单补回原位（不用重新点「家长」、不用再答题）。
        // 休息锁屏 / 额度用完时不该盖一层菜单上去，所以只在桌面可用的状态下补。
        if (reopenMenuOnResume) {
            reopenMenuOnResume = false
            if (Timer.restRemainingSeconds() <= 0 && !Config.dayBlocked) {
                handler.post { showParentMenu() }
            }
        }

        // 从目标应用回到桌面：焦点先落回卡片（猫会好奇），落定后让它伸个懒腰
        if (awayToApp) {
            awayToApp = false
            handler.post { if (cat.isReady) cat.stretch() }
        }
    }

    override fun onPause() {
        handler.removeCallbacks(autoLaunchRunnable)
        launchPillHide.run()
        cat.setRunning(false)
        Timer.setWatching(true)
        super.onPause()
    }

    override fun onStop() {
        // 离开桌面（去目标应用 / 去系统设置）就重新武装。
        // 是否真的会跳，由 Config.autoLaunchDue() 决定：开机窗口外、或本轮已经进过，就不会跳。
        suppressAuto = false
        super.onStop()
    }

    /**
     * 开机后自动进入目标应用（默认关）。
     *
     * 只在这一轮开机的头几分钟、且还没自动进过的时候生效（见 [Config.autoLaunchDue]）。
     * 以前是"只要桌面回到前台就排队跳"，结果孩子按 HOME 回桌面，
     * 4 秒后又被送进播放器 —— HOME 键等于失效。现在回桌面就停在桌面。
     *
     * 为什么要留几秒：家长进家长菜单要长按 2 秒，桌面一到就跳走就没机会按。
     * 孩子按 OK 会立刻进（点应用卡片），不用等。
     */
    private fun scheduleAutoLaunch() {
        handler.removeCallbacks(autoLaunchRunnable)
        if (!Config.autoLaunchDue() || suppressAuto) return
        if (!anyTargetInstalled()) return
        handler.postDelayed(autoLaunchRunnable, autoLaunchDelay)
    }

    // ---------- 按键拦截 ----------

    private fun isUnlockKey(keyCode: Int): Boolean {
        return keyCode == KeyEvent.KEYCODE_MENU || keyCode == KeyEvent.KEYCODE_SETTINGS
    }

    override fun onKeyDown(keyCode: Int, event: KeyEvent?): Boolean {
        // 遥控器每按一下都告诉小猫一声（它按"多久没人动"安排打哈欠、打盹、睡着）
        if (::cat.isInitialized) cat.key()
        // 家长按一下遥控器（方向键/菜单键等）就取消这次自动跳转，慢慢长按即可。
        // 但 HOME / 返回 / 音量 / OK 不算：这些是孩子正常操作，不该被当成家长介入。
        if (!isNonCancelKey(keyCode)) {
            cancelAutoLaunch()
        }
        if (isUnlockKey(keyCode)) {
            if (!unlockKeyHeld) {
                unlockKeyHeld = true
                handler.postDelayed(unlockRunnable, Config.UNLOCK_LONG_PRESS_MS)
            }
            return true
        }
        return super.onKeyDown(keyCode, event)
    }

    private fun isNonCancelKey(keyCode: Int): Boolean = when (keyCode) {
        KeyEvent.KEYCODE_DPAD_CENTER,
        KeyEvent.KEYCODE_ENTER,
        KeyEvent.KEYCODE_HOME,
        KeyEvent.KEYCODE_BACK,
        KeyEvent.KEYCODE_VOLUME_UP,
        KeyEvent.KEYCODE_VOLUME_DOWN,
        KeyEvent.KEYCODE_VOLUME_MUTE -> true
        else -> false
    }

    /** 取消自动跳转（本次停留在桌面，直到离开桌面再回来） */
    private fun cancelAutoLaunch() {
        handler.removeCallbacks(autoLaunchRunnable)
        suppressAuto = true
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
        // 返回键失效，孩子退不出去
    }

    override fun onDestroy() {
        handler.removeCallbacks(unlockRunnable)
        handler.removeCallbacks(autoLaunchRunnable)
        handler.removeCallbacks(launchPillShow)
        if (::cat.isInitialized) cat.release()
        super.onDestroy()
    }

    // ---------- 界面 ----------

    /**
     * 渲染目标应用卡片行。
     *
     * 多选之后的桌面：勾了几个就排几张卡，点哪张进哪个应用。
     * 三态：还没选 / 选的应用全卸载了 / 正常（正常态只显示还装着的那些）。
     */
    private fun refreshTarget() {
        val pm = packageManager
        val row = binding.appsRow
        row.removeAllViews()
        appCards.clear()

        // 还装着的目标应用（按家长勾选的顺序）
        val installed = Config.targets.filter { pkg ->
            try {
                pm.getApplicationInfo(pkg, 0)
                true
            } catch (e: Exception) {
                false
            }
        }

        if (Config.targets.isEmpty()) {
            row.addView(buildGuideCard(getString(R.string.no_target_title)))
            binding.hintText.text = getString(R.string.no_target_hint)
            return
        }

        if (installed.isEmpty()) {
            val gone = Config.targets.first()
            row.addView(buildGuideCard("${appLabelOrPkg(gone)} 已卸载"))
            binding.hintText.text = getString(R.string.target_missing_hint)
            return
        }

        // 按数量分档：1 个大卡 / 2 个中卡 / 3 个及以上小卡。
        // iconSize = 托盘里的图标，pad = 图标到托盘边的留白（托盘边长 = 图标 + 两边留白）
        val (cardW, cardH, iconSize, nameSize, pad) = when (installed.size) {
            1 -> Quint(300, 320, 125, 24f, 22)
            2 -> Quint(200, 240, 88, 18f, 16)
            else -> Quint(150, 185, 66, 14f, 12)
        }

        installed.forEachIndexed { i, pkg ->
            val info = pm.getApplicationInfo(pkg, 0)
            val card = buildAppCard(
                pkg = pkg,
                label = pm.getApplicationLabel(info).toString(),
                icon = pm.getApplicationIcon(info),
                iconSize = iconSize,
                nameSize = nameSize,
                pad = pad
            )
            // cardW/cardH 是按 dp 设计的，这里必须转 px——电视密度 320（2 倍），
            // 不转的话卡片只有一半大，名字会被图标挤出卡片（v1.22 实测的坑）
            val lp = android.widget.LinearLayout.LayoutParams(dp(cardW), dp(cardH))
            if (i > 0) lp.marginStart = dp(14)
            row.addView(card, lp)
        }

        // 记住上次选中的卡片：从应用 / 设置页回来，焦点还在那张卡上（以前每次都跳回第一张）
        val remembered = appCards.firstOrNull { it.tag == lastCardTag }
        (remembered ?: row.getChildAt(0))?.requestFocus()

        binding.hintText.text = statusText()

        // 目标被卸载后又装回来时白名单不会自动恢复，这里补一把
        if (Kiosk.isDeviceOwner(this)) Kiosk.applyPolicy(this)
    }

    private data class Quint(
        val cardW: Int, val cardH: Int, val iconSize: Int,
        val nameSize: Float, val pad: Int
    )

    /** 「还没选 / 已卸载」时的占位卡片：半透明，点了只提示，不打开选择列表 */
    private fun buildGuideCard(title: String): android.view.View {
        val card = android.widget.FrameLayout(this)
        card.background = themedDrawable(R.attr.kioskCard)
        card.isFocusable = true
        card.isClickable = true
        card.clipChildren = false
        card.clipToPadding = false
        card.elevation = dp(3).toFloat()
        card.alpha = 0.6f
        card.contentDescription = title
        FocusFx.attach(card, binding.appsRow)
        card.setOnClickListener {
            Toast.makeText(this, R.string.no_target_toast, Toast.LENGTH_LONG).show()
        }

        val box = android.widget.LinearLayout(this).apply {
            orientation = android.widget.LinearLayout.VERTICAL
            gravity = android.view.Gravity.CENTER
            layoutParams = android.widget.FrameLayout.LayoutParams(
                android.widget.FrameLayout.LayoutParams.MATCH_PARENT,
                android.widget.FrameLayout.LayoutParams.MATCH_PARENT
            )
            setPadding(dp(26), dp(26), dp(26), dp(26))
        }

        val icon = android.widget.ImageView(this).apply {
            setImageResource(R.drawable.ic_launcher)
            layoutParams = android.widget.LinearLayout.LayoutParams(dp(150), dp(150))
            scaleType = android.widget.ImageView.ScaleType.FIT_CENTER
        }
        val name = android.widget.TextView(this).apply {
            text = title
            textSize = 24f
            setTypeface(null, android.graphics.Typeface.BOLD)
            setTextColor(KioskTheme.color(context, R.attr.kioskText, R.color.cream_text))
            gravity = android.view.Gravity.CENTER
            maxLines = 2
            ellipsize = android.text.TextUtils.TruncateAt.END
            layoutParams = android.widget.LinearLayout.LayoutParams(
                android.widget.LinearLayout.LayoutParams.MATCH_PARENT,
                android.widget.LinearLayout.LayoutParams.WRAP_CONTENT
            ).apply { topMargin = dp(18) }
        }
        box.addView(icon)
        box.addView(name)
        card.addView(box)
        return card
    }

    /**
     * 一张应用卡片：图标托盘 + 名字。
     * 焦点框由 kioskCard 的 selector 负责；放大 / 抬起 / 同屏变暗由 FocusFx 负责；
     * 投影靠 elevation（背景的圆角决定阴影形状）。
     */
    private fun buildAppCard(
        pkg: String,
        label: String,
        icon: android.graphics.drawable.Drawable?,
        iconSize: Int,
        nameSize: Float,
        pad: Int
    ): android.view.View {
        val card = android.widget.FrameLayout(this)
        card.background = themedDrawable(R.attr.kioskCard)
        card.isFocusable = true
        card.isClickable = true
        card.clipChildren = false
        card.clipToPadding = false
        card.elevation = dp(3).toFloat()
        card.contentDescription = label
        card.tag = pkg
        card.setOnClickListener { onAppCardClick(pkg) }
        appCards.add(card)

        // 卡片内边距：图标越大留白越多
        val cardPad = when (iconSize) {
            125 -> 20
            88 -> 14
            else -> 10
        }
        val box = android.widget.LinearLayout(this).apply {
            orientation = android.widget.LinearLayout.VERTICAL
            gravity = android.view.Gravity.CENTER
            layoutParams = android.widget.FrameLayout.LayoutParams(
                android.widget.FrameLayout.LayoutParams.MATCH_PARENT,
                android.widget.FrameLayout.LayoutParams.MATCH_PARENT
            )
            setPadding(dp(cardPad), dp(cardPad), dp(cardPad), dp(cardPad))
        }

        val tray = buildTray(icon, iconSize, pad)
        val nameView = android.widget.TextView(this).apply {
            text = label
            textSize = nameSize
            setTypeface(null, android.graphics.Typeface.BOLD)
            setTextColor(KioskTheme.color(context, R.attr.kioskText, R.color.cream_text))
            gravity = android.view.Gravity.CENTER
            maxLines = 2
            ellipsize = android.text.TextUtils.TruncateAt.END
            layoutParams = android.widget.LinearLayout.LayoutParams(
                android.widget.LinearLayout.LayoutParams.MATCH_PARENT,
                android.widget.LinearLayout.LayoutParams.WRAP_CONTENT
            ).apply { topMargin = dp(12) }
        }
        box.addView(tray)
        box.addView(nameView)
        card.addView(box)
        FocusFx.attach(card, binding.appsRow)
        return card
    }

    /**
     * 图标托盘（v1.44）：圆角白底方框，把各家五花八门的图标（方的、渐变的、带留白的）
     * 框成同一个样子。托盘边长 = 图标 + 两边留白，圆角 30%；图标裁在托盘的圆角里。
     */
    private fun buildTray(
        icon: android.graphics.drawable.Drawable?,
        iconSize: Int,
        pad: Int
    ): android.view.View {
        val size = iconSize + pad * 2
        val tray = android.widget.FrameLayout(this).apply {
            layoutParams = android.widget.LinearLayout.LayoutParams(dp(size), dp(size))
            elevation = dp(3).toFloat()
            clipToOutline = true
            background = android.graphics.drawable.GradientDrawable().apply {
                cornerRadius = dp(size) * 0.3f
                setColor(KioskTheme.color(context, R.attr.kioskTrayFill, R.color.cream_tray))
                setStroke(dp(2), KioskTheme.color(context, R.attr.kioskTrayLine, R.color.cream_tray_line))
            }
        }
        tray.addView(
            android.widget.ImageView(this).apply {
                setImageDrawable(icon)
                scaleType = android.widget.ImageView.ScaleType.FIT_CENTER
            },
            android.widget.FrameLayout.LayoutParams(
                android.widget.FrameLayout.LayoutParams.MATCH_PARENT,
                android.widget.FrameLayout.LayoutParams.MATCH_PARENT
            ).apply { setMargins(dp(pad), dp(pad), dp(pad), dp(pad)) }
        )
        return tray
    }

    /** 按「桌面小猫」「猫咪互动」调整小猫和它身后的暖光 */
    private fun applyCatSettings() {
        if (!::cat.isInitialized) return
        cat.applySettings()
        // 猫关掉时连身后那汪暖光一起藏掉，右下角不留一块空光斑
        binding.catSlot.visibility =
            if (Config.catEnabled) android.view.View.VISIBLE else android.view.View.GONE
    }

    /** 猫被关掉 / 不能互动时，焦点如果原来停在猫上会丢：补回到上次选中的卡片，没有卡片就给「家长」 */
    private fun keepFocus() {
        if (currentFocus != null) return
        val remembered = appCards.firstOrNull { it.tag == lastCardTag }
        (remembered ?: appCards.firstOrNull() ?: binding.parentBtn).requestFocus()
    }

    /** 焦点变化 → 小猫：落到应用卡片上好奇地看一眼；不管落到哪，眼神都跟过去 */
    private fun onFocusMoved(next: android.view.View?) {
        if (next == null || !::cat.isInitialized) return
        if (appCards.contains(next)) {
            lastCardTag = next.tag as? String
            cat.curious()
        }
        cat.lookAt(next)
    }

    /** 按主题 attr 取 drawable（卡片背景），不写死某套皮肤 */
    private fun themedDrawable(attr: Int): android.graphics.drawable.Drawable? {
        val ta = theme.obtainStyledAttributes(intArrayOf(attr))
        return try {
            ta.getDrawable(0)
        } finally {
            ta.recycle()
        }
    }

    /** 卸载后拿不到 label，只能从包名里取最后一段凑一个能认的名字 */
    private fun appLabelOrPkg(pkg: String): String {
        return pkg.substringAfterLast('.').ifEmpty { pkg }
    }

    /** 勾选的应用里有没有还装着的（自动进入、门禁文案都用这个） */
    private fun anyTargetInstalled(): Boolean {
        return Config.targets.any { pkg ->
            try {
                packageManager.getApplicationInfo(pkg, 0)
                true
            } catch (e: Exception) {
                false
            }
        }
    }

    private fun statusText(): String {
        // 别提「长按菜单键 2 秒」这一个动作：部分固件（小米实测）根本不把菜单键发给应用，
        // 屏幕上教一个按不出来的手势，等于把人劝退。左下角「家长」按钮才是主入口。
        val base = when {
            Config.kioskMode && Config.passOnce ->
                "放行中 · 关机/息屏后恢复锁定"
            Config.kioskMode && !watchServiceOn() ->
                // 以前这里教家长去「设置→无障碍」翻三层。现在家长菜单里有直达项了，
                // 屏幕上就只说"点哪"，让人照着做一步就能修好
                "看门狗没开 · 点左下角「家长」修复"
            Config.kioskMode -> "已锁定 · 点左下角「家长」退出"
            Kiosk.isDeviceOwner(this) && !Config.policyOk ->
                "强锁没设置成功 · 点左下角「家长」看看"
            Kiosk.isDeviceOwner(this) -> "强锁中 · 点左下角「家长」退出"
            else -> "未锁定 · 点左下角「家长」设置"
        }
        return if (Config.autoLaunchDue() && anyTargetInstalled()) {
            "$base · 按任意键取消自动进入"
        } else {
            base
        }
    }

    /**
     * 顶部状态条（v1.44）：额度 = 进度条 + 「还剩多少」，不显示倒计时秒数，免得孩子盯着数字看。
     * 家长要看的"每次最多看几分钟"在家长菜单顶部的状态胶囊里。
     */
    private fun refreshTimeInfo() {
        val rest = Timer.restRemainingSeconds()
        when {
            !Config.limitEnabled -> {
                binding.timeText.text = getString(R.string.limit_off_short)
                showQuota(false, 0)
            }
            Config.dayBlocked -> {
                binding.timeText.text = getString(R.string.day_over_short)
                showQuota(false, 100)
            }
            rest > 0 -> {
                binding.timeText.text = getString(R.string.resting_short, rest / 60, rest % 60)
                showQuota(false, 0)
            }
            Config.dailyMinutes > 0 -> {
                val used = Timer.dayUsedSeconds()
                val remain = (Config.dailyMinutes - used / 60).coerceAtLeast(0)
                binding.timeText.text = getString(R.string.quota_left, remain, Config.dailyMinutes)
                showQuota(true, used * 100 / (Config.dailyMinutes * 60))
            }
            else -> {
                val single = Config.singleMinutes
                binding.timeText.text =
                    if (single > 0) getString(R.string.quota_unlimited) + " · " + getString(R.string.quota_single, single)
                    else getString(R.string.quota_unlimited)
                showQuota(false, 0)
            }
        }
    }

    /** 进度条只在"每天有总额"时有意义；已看的部分填进去，越看越满 */
    private fun showQuota(bar: Boolean, percent: Int) {
        binding.quotaGroup.visibility = if (bar) android.view.View.VISIBLE else android.view.View.GONE
        if (bar) binding.quotaBar.progress = percent.coerceIn(0, 100)
    }

    /** 点了卡片 / 该进应用了：占住防连按，300ms 后给「正在打开」的回应，让猫开心 */
    private fun beginLaunch(pkg: String): Boolean {
        if (launching) return false
        launching = true
        awayToApp = true
        launchLabel = try {
            packageManager.getApplicationLabel(packageManager.getApplicationInfo(pkg, 0)).toString()
        } catch (e: Exception) {
            ""
        }
        binding.launchPill.visibility = android.view.View.GONE
        handler.removeCallbacks(launchPillShow)
        handler.postDelayed(launchPillShow, 300)
        // 万一对方没站住（固件吃掉了这次启动），提示不能一直挂着
        handler.postDelayed(launchPillHide, 4000)
        if (cat.isReady) cat.happy()
        return true
    }

    /** 没打开成：立刻收掉提示、放开连按 */
    private fun abortLaunch() {
        launching = false
        awayToApp = false
        launchPillHide.run()
    }

    private fun launchTarget() {
        if (Config.locked && Config.limitEnabled) {
            if (Config.dayBlocked) {
                LockActivity.open(this, LockActivity.MODE_DAY)
                return
            }
            if (Timer.restRemainingSeconds() > 0) {
                LockActivity.open(this, LockActivity.MODE_REST)
                return
            }
        }
        if (!beginLaunch(Config.primaryTarget)) return
        if (!Kiosk.launchTarget(this)) {
            abortLaunch()
            Toast.makeText(this, R.string.not_installed, Toast.LENGTH_LONG).show()
        } else {
            // 这一轮开机已经自动进过（或孩子自己点进过），之后回桌面就不再自动跳
            Config.markAutoLaunched()
        }
    }

    /**
     * 点桌面上的应用卡片（多选之后有若干张，点哪张进哪个）。
     *
     * 目标应用没选或已卸载时只给一句提示，**不打开选择列表** ——
     * 卡片是孩子最常按的按钮，从这里能改目标应用等于把门禁送出去了。
     * 所有控制类操作只留「左下角家长按钮 / 长按菜单键 2 秒」这一个门禁。
     */
    private fun onAppCardClick(pkg: String) {
        if (Config.locked && Config.limitEnabled) {
            if (Config.dayBlocked) {
                LockActivity.open(this, LockActivity.MODE_DAY)
                return
            }
            if (Timer.restRemainingSeconds() > 0) {
                LockActivity.open(this, LockActivity.MODE_REST)
                return
            }
        }

        val installed = try {
            packageManager.getApplicationInfo(pkg, 0)
            true
        } catch (e: Exception) {
            false
        }
        if (!installed) {
            Toast.makeText(this, R.string.target_missing_toast, Toast.LENGTH_LONG).show()
            return
        }

        if (!beginLaunch(pkg)) return
        if (!Kiosk.launchTarget(this, pkg)) {
            abortLaunch()
            Toast.makeText(this, R.string.not_installed, Toast.LENGTH_LONG).show()
        }
    }

    // ---------- 密码与家长菜单 ----------

    private fun showPinDialog() {
        pinDialogShowing = true
        suppressAuto = true
        handler.removeCallbacks(autoLaunchRunnable)
        // 家长在输密码 / 算题：小猫捂眼不看
        if (::cat.isInitialized) cat.setPrivacy(true)
        PinDialog.show(
            activity = this,
            title = "家长验证",
            onDismiss = {
                pinDialogShowing = false
                if (::cat.isInitialized) cat.setPrivacy(false)
            }
        ) {
            pinDialogShowing = false
            showParentMenu()
        }
    }

    private fun showParentMenu() {
        suppressAuto = true
        handler.removeCallbacks(autoLaunchRunnable)
        val mode = when {
            Config.kioskMode && Config.passOnce -> "已锁定 · 放行中（关机恢复）"
            Config.kioskMode && watchServiceOn() -> "已锁定"
            Config.kioskMode -> "未生效 · 缺无障碍权限"
            Kiosk.isDeviceOwner(this) -> "强锁中"
            Kiosk.isHomeLocked(this) -> "弱锁中"
            else -> "未锁定"
        }

        // v1.44：自绘的三列磁贴面板（MenuPanel），按使用频率排 —— 最常动的三项在前
        // （以前「打开应用」打头，「选择应用」排第九）
        val items = ArrayList<MenuPanel.Item>()
        fun add(label: String, icon: Int) {
            items.add(MenuPanel.Item(label, icon) { handleMenu(label) })
        }
        add("通用设置", R.drawable.ic_clock)
        add("选择应用", R.drawable.ic_apps)
        add("修改密码", R.drawable.ic_lock)
        // 只选了一个应用时，这里给家长一个"直接进去"的快捷方式；
        // 选了多个就没有"那一个"，桌面上的卡片随便点，不必在这儿猜
        if (Config.targets.size == 1) add("打开应用", R.drawable.ic_play)
        // 三个状态：没锁 → 开启；锁着 → 本次放行 / 彻底退出
        // （「结束放行」不用单独做按钮：重新打开儿童桌面就会自动结束）
        if (!Config.kioskMode) {
            add("开启儿童桌面", R.drawable.ic_shield)
        } else {
            // 不显示系统桌面的真实名字：家长不需要知道它叫聚好看还是小米电视桌面，
            // 固定文案在所有电视上一致，也更短（曾用运行时探测名，v1.24 改掉）
            add("临时回原桌面", R.drawable.ic_pass)
            add("退出儿童桌面", R.drawable.ic_exit)
        }
        // 无障碍权限掉了之后，菜单里必须留一条能自己走回去的路。
        //
        // 以前是空白：唯一会跳无障碍设置的是 enterKiosk()，而它只挂在「开启儿童桌面」
        // 上，那一项在已锁定状态下根本不显示 —— 于是一旦权限被系统解绑，入口就从菜单里
        // 彻底消失，家长只能凭记忆去系统设置里翻三层（v1.37 装机踩到）。
        // 权限被解绑不是意外：每次覆盖安装 APK，Android 都会重新绑定无障碍服务。
        if (Config.kioskMode && !watchServiceOn()) add("打开无障碍权限", R.drawable.ic_access)
        if (!Settings.canDrawOverlays(this)) add("悬浮窗权限（可选）", R.drawable.ic_layers)
        add("系统设置", R.drawable.ic_settings)
        add("开机自启检查", R.drawable.ic_boot)
        add("按键诊断", R.drawable.ic_diag)
        add("切换主题", R.drawable.ic_theme)
        if (Kiosk.isDeviceOwner(this)) {
            add(if (Config.lockTask) "彻底锁死：开" else "彻底锁死：关", R.drawable.ic_shield)
            add("撤销 Device Owner", R.drawable.ic_shield_off)
        } else {
            add("强锁设置方法", R.drawable.ic_key)
        }

        // 顶部的状态胶囊：时长 / 应用 / 主题 / 今天已看（锁定状态是面板标题）
        val chips = ArrayList<String>()
        chips.add(
            if (Config.limitEnabled) {
                val d = if (Config.dailyMinutes <= 0) "每天不限" else "每天 ${Config.dailyMinutes} 分钟"
                val s = if (Config.singleMinutes <= 0) "单次不限" else "每 ${Config.singleMinutes} 分钟一休"
                "$d · $s"
            } else {
                "时长管控：关"
            }
        )
        chips.add(
            when {
                Config.targets.isEmpty() -> "还没选应用"
                !anyTargetInstalled() -> "应用已卸载"
                Config.targets.size > 2 -> "已选 ${Config.targets.size} 个应用"
                else -> Config.targets.joinToString("、") { appLabelOrPkg(it) }
            }
        )
        chips.add(KioskTheme.displayName())
        chips.add(getString(R.string.menu_used_today, Timer.dayUsedSeconds() / 60))
        if (!Settings.canDrawOverlays(this) && !Kiosk.isDeviceOwner(this)) {
            chips.add("悬浮窗：未授权（可选）")
        }

        MenuPanel.show(this, mode, chips, items)
    }

    /** 弹窗顶部的标题 + 状态摘要（setMessage 会和 setItems 打架，只能这么做） */
    private fun menuHeader(title: String, summary: String): android.view.View {
        val box = android.widget.LinearLayout(this)
        box.orientation = android.widget.LinearLayout.VERTICAL
        box.setPadding(dp(22), dp(14), dp(22), dp(4))

        box.addView(android.widget.TextView(this).apply {
            text = title
            textSize = 20f
            setTypeface(null, android.graphics.Typeface.BOLD)
            setTextColor(KioskTheme.color(context, R.attr.kioskTitle, R.color.cream_deep))
        })

        box.addView(android.widget.TextView(this).apply {
            text = summary
            textSize = 13f
            setTextColor(KioskTheme.color(context, R.attr.kioskText, R.color.cream_text))
            setLineSpacing(dp(2).toFloat(), 1f)
        })
        return box
    }

    private fun dp(value: Int): Int =
        (value * resources.displayMetrics.density).toInt()

    // 用 when{} 而不是 when(item)：菜单项里有运行时才拼出来的标签（系统桌面名各品牌不同），
    // 只能按前缀匹配。注意 Kotlin 的 when(有主语) 分支只支持 ==/in/is，不能塞 startsWith。
    private fun handleMenu(item: String) {
        when {
            item == "打开应用" -> launchTarget()
            item == "通用设置" -> openTimeSettings()
            item.startsWith("悬浮窗权限") -> requestOverlayPermission()
            item == "开机自启检查" -> showBootSelfCheck()
            item == "开启儿童桌面" -> enterKiosk()
            item.startsWith("临时回") -> passToStockLauncher()
            item == "结束放行（立即恢复锁定）" -> {
                Config.passOnce = false
                // 临时放行时把固件主屏属性还原过，恢复锁定要立刻写回来，不用等下一拍巡检
                if (Config.kioskMode && Config.locked) {
                    try {
                        FirmwareHome.applyIfNeeded(this)
                    } catch (e: Exception) {
                    }
                }
                Toast.makeText(this, "已恢复锁定", Toast.LENGTH_SHORT).show()
                refreshTarget()
                refreshTimeInfo()
            }
            item == "退出儿童桌面" -> exitKiosk()
            item == "按键诊断" -> openKeyDiag()
            item == "打开无障碍权限" -> openAccessibilitySettings()
            item == "系统设置" -> {
                // 家长要进系统设置，先把看门狗停 10 分钟，否则一秒就被弹回来
                Config.watchdogPauseUntil = SystemClock.elapsedRealtime() + WATCH_PAUSE_MS
                // 不再只发一个 ACTION_SETTINGS：小米等固件根本不声明这个 action，
                // 旧版直接抛异常，家长只看到一句"打不开系统设置"（v1.40 修）
                val landing = SettingsLauncher.openSettings(this)
                if (landing == SettingsLauncher.Landing.NOTHING) {
                    showManualSettingsGuide()
                } else {
                    // 有的固件会"打开一下又关掉"，由 onResume 里的落地校验兜住
                    armLandingCheck()
                }
            }
            item == "修改密码" -> changePin()
            item == "切换主题" -> showThemePicker()
            item == "选择应用" -> changeTarget()
            item == "彻底锁死：开" -> {
                Config.lockTask = false
                Kiosk.exitLockTask(this)
                Toast.makeText(this, "已关闭彻底锁死", Toast.LENGTH_SHORT).show()
            }
            item == "彻底锁死：关" -> {
                Config.lockTask = true
                Kiosk.enter(this)
                Toast.makeText(this, "已彻底锁死", Toast.LENGTH_SHORT).show()
            }
            item == "撤销 Device Owner" -> confirmClearOwner()
            item == "强锁设置方法" -> showStrongLockGuide()
        }
    }

    /**
     * 开启儿童桌面（看门狗模式）。
     *
     * 不碰系统桌面，只做两件事：把自己设为桌面 + 打开看门狗。
     * 系统桌面被海信固件钉死，永远抢不过来，所以 HOME 会先闪一下聚好看，看门狗再把人拉回来。
     */
    private fun enterKiosk() {
        Config.locked = true
        Config.kioskMode = true
        Config.passOnce = false
        Kiosk.setHomeLocked(this, true)
        try {
            FirmwareHome.applyIfNeeded(this)
        } catch (e: Exception) {
        }

        if (watchServiceOn()) {
            Toast.makeText(this, "已开启", Toast.LENGTH_SHORT).show()
            return
        }
        AlertDialog.Builder(this)
            .setTitle("还差一步")
            .setMessage(
                "看门狗需要无障碍权限。\n" +
                    "接下来跳到系统设置，打开「儿童桌面」即可。\n" +
                    "（10 分钟内不会把你弹回来）"
            )
            .setPositiveButton("去打开") { _, _ -> openAccessibilitySettings() }
            .setNegativeButton("稍后", null)
            .show()
    }

    /**
     * 跳到系统无障碍设置，打开「儿童桌面」。
     *
     * 必须先把看门狗暂停：在设置页停留超过一秒就会被拉回桌面，家长根本没机会点到开关。
     *
     * 这里的状态其实是矛盾的——权限已经掉了，看门狗本来就没在跑。仍然设一次暂停，
     * 是因为家长点完开关、服务刚被系统绑上，看门狗会立刻活过来，正好把他从设置页弹走。
     *
     * v1.40 起不再假定系统一定接 `ACTION_ACCESSIBILITY_SETTINGS`：小米电视就不接，
     * 旧版在这里只弹一句"打不开无障碍设置"，等于把家长堵死。改为逐级降级，
     * 最差也会给出能照做的手动路径（[showManualSettingsGuide]）。
     */
    private fun openAccessibilitySettings() {
        Config.watchdogPauseUntil = SystemClock.elapsedRealtime() + WATCH_PAUSE_MS
        when (SettingsLauncher.openAccessibility(this)) {
            SettingsLauncher.Landing.ACCESSIBILITY ->
                // 直接落在开关那一屏，不用教
                armLandingCheck()
            SettingsLauncher.Landing.SETTINGS_ROOT,
            SettingsLauncher.Landing.OTHER_PAGE -> {
                Toast.makeText(
                    this,
                    "已打开设置，请找「无障碍」→「儿童桌面」并打开",
                    Toast.LENGTH_LONG
                ).show()
                armLandingCheck()
            }
            SettingsLauncher.Landing.NOTHING -> showManualSettingsGuide()
        }
    }

    /**
     * 最后一条路：这台电视不认任何"帮家长跳过去"的方式。
     *
     * 只弹一句"打不开"是最差的做法——家长既不知道错在哪，也不知道下一步该按什么。
     * 这里给的是能照着做的三步，顺手把"回原桌面"做成按钮：
     * 电视设置只存在于原桌面的入口里，那就得先回去。
     */
    private fun showManualSettingsGuide() {
        AlertDialog.Builder(this)
            .setTitle("这台电视不让应用直接打开设置")
            .setMessage(
                "有些固件把设置入口藏起来了（小米电视就是这样）。\n" +
                    "手动走一遍，只需一次：\n\n" +
                    "1. 点下面的「回原桌面」\n" +
                    "2. 在原桌面里打开「设置」/「系统设置」\n" +
                    "3. 找到「无障碍」→「儿童桌面」→ 打开\n" +
                    "   （有的电视把无障碍放在「更多设置」或「通用设置」里）\n\n" +
                    "10 分钟内不会被弹回来；按 HOME 回儿童桌面后锁定自动恢复。"
            )
            .setPositiveButton("回原桌面") { _, _ -> passToStockLauncher() }
            .setNegativeButton("知道了", null)
            .show()
    }

    /** 退出儿童桌面：关看门狗 + 撤掉自己的桌面身份，电视原样回来 */
    private fun exitKiosk() {
        Config.kioskMode = false
        Config.passOnce = false
        Config.locked = false
        Kiosk.exitLockTask(this)
        Kiosk.setHomeLocked(this, false)
        try {
            FirmwareHome.restore(this)
        } catch (e: Exception) {
        }
        Toast.makeText(this, "已退出，按 HOME 回原桌面", Toast.LENGTH_LONG).show()

        // 显式指定系统桌面包名：这时本应用可能刚被撤掉默认桌面身份，
        // 但系统缓存还没刷新，隐式 HOME 仍有几率打回自己
        Kiosk.launchStockLauncher(this)
    }

    /**
     * 本次放行：回系统桌面自己用，但锁定状态一律不动。
     *
     * 和「退出儿童桌面」的区别：这个只放行这一轮，重启电视、或者重新打开一次儿童桌面，
     * 就自动锁回去，不用再手动点「开启儿童桌面」。
     */
    private fun passToStockLauncher() {
        Config.passOnce = true
        // 固件按属性直启桌面的机型：放行期间不还原属性，按 HOME 还是会被固件送回儿童桌面，
        // 而且一回来 passOnce 就被清掉，放行等于失效。
        try {
            FirmwareHome.restore(this)
        } catch (e: Exception) {
        }
        Toast.makeText(
            this,
            "已回原桌面；重启、关机或息屏超 3 分钟后恢复锁定",
            Toast.LENGTH_LONG
        ).show()
        // 关键：这里本应用仍是默认桌面，隐式 HOME 会解析回自己（"点了没反应"）。
        // 必须显式指定系统桌面包名，各品牌运行时探测。
        Kiosk.launchStockLauncher(this)
    }

    /**
     * 无障碍服务有没有被打开。
     * 锁桌面、到点弹休息页、开机自启，三件事现在都靠它。
     */
    private fun watchServiceOn(): Boolean = Kiosk.isWatchServiceEnabled(this)

    // ---------- 通用设置 ----------

    private fun openTimeSettings() {
        suppressAuto = true
        handler.removeCallbacks(autoLaunchRunnable)
        try {
            startActivity(Intent(this, TimeSettingsActivity::class.java))
            // 菜单在点这一项的瞬间就被对话框关掉了，回来时补上（见字段注释）
            reopenMenuOnResume = true
        } catch (e: Exception) {
            Toast.makeText(this, "打不开设置页", Toast.LENGTH_SHORT).show()
        }
    }

    /**
     * 按键诊断：家长怀疑"按了没反应"时，把电视到底收到什么键摆出来。
     *
     * 为什么回来还要再掐一次自动跳转：离开桌面会走 onStop，那里把 suppressAuto 复位了，
     * 回来后如果还在开机窗口内，4 秒后就会被自动送进播放器，家长根本没时间看结论。
     */
    private fun openKeyDiag() {
        diagOpen = true
        suppressAuto = true
        handler.removeCallbacks(autoLaunchRunnable)
        try {
            startActivity(Intent(this, KeyDiagActivity::class.java))
            // 同上：回来把家长菜单补回来，不让家长重新答题
            reopenMenuOnResume = true
        } catch (e: Exception) {
            diagOpen = false
            Toast.makeText(this, "打不开诊断页", Toast.LENGTH_SHORT).show()
        }
    }

    private fun requestOverlayPermission() {
        if (Settings.canDrawOverlays(this)) {
            Toast.makeText(this, "已经授权了", Toast.LENGTH_SHORT).show()
            return
        }
        val ip = localIp()
        val cmd = if (ip != null)
            "adb connect $ip:5555\nadb shell cmd appops set $packageName SYSTEM_ALERT_WINDOW allow"
        else
            "adb shell cmd appops set $packageName SYSTEM_ALERT_WINDOW allow"
        AlertDialog.Builder(this)
            .setTitle("悬浮窗权限（可选）")
            .setMessage(
                "这个权限已经不再是必需品。\n" +
                    "到点弹休息页、开机拉起界面，都改走无障碍通道了，不靠它。\n\n" +
                    "给了的好处：锁屏页能盖得更快、更靠前。\n\n" +
                    "部分固件的毛病（实测海信/VIDAA）：在电视设置页点「允许」，\n" +
                    "几分钟后系统会自己关掉（不留任何日志）。\n" +
                    "要稳就用电脑 ADB 授权一次：\n\n" +
                    cmd
            )
            .setPositiveButton("知道了", null)
            .setNeutralButton("去设置页（临时）") { _, _ -> openOverlaySettings() }
            .show()
    }

    /** 取本机局域网 IP，拼 ADB 命令用。只读网卡信息，不需要额外权限。 */
    private fun localIp(): String? {
        return try {
            var fallback: String? = null
            for (ni in java.util.Collections.list(java.net.NetworkInterface.getNetworkInterfaces())) {
                if (!ni.isUp || ni.isLoopback) continue
                for (addr in java.util.Collections.list(ni.inetAddresses)) {
                    if (addr is java.net.Inet4Address && !addr.isLoopbackAddress) {
                        val ip = addr.hostAddress ?: continue
                        if (ip.startsWith("192.168.") || ip.startsWith("10.")) return ip
                        if (fallback == null) fallback = ip
                    }
                }
            }
            fallback
        } catch (e: Exception) {
            null
        }
    }

    private fun openOverlaySettings() {
        Config.watchdogPauseUntil = SystemClock.elapsedRealtime() + WATCH_PAUSE_MS
        // 同一个毛病：悬浮窗页也不是所有固件都认，走统一降级链（v1.40）
        if (SettingsLauncher.openOverlay(this, packageName) == SettingsLauncher.Landing.NOTHING) {
            showManualSettingsGuide()
        } else {
            armLandingCheck()
        }
    }

    private fun changePin() {
        PinDialog.inputNumber(this, "修改密码", "输入新的 4-8 位数字", 8) { value ->
            if (value.length in 4..8) {
                Config.pin = value
                Toast.makeText(this, "密码已保存", Toast.LENGTH_SHORT).show()
            } else {
                Toast.makeText(this, "请输入 4-8 位数字", Toast.LENGTH_SHORT).show()
            }
        }
    }

    /**
     * 切换主题（皮肤）。选完落盘 + recreate，全局立即生效：
     * 桌面、休息页、通用设置、所有弹窗都跟着换。
     */
    private fun showThemePicker() {
        val values = arrayOf(KioskTheme.CREAM, KioskTheme.SPACE)
        val names = arrayOf(
            "奶油儿童（暖粉色，默认）",
            "深空影院（深色，晚上不刺眼）"
        )
        val checked = values.indexOf(Config.theme).coerceAtLeast(0)

        AlertDialog.Builder(this)
            .setTitle("切换主题")
            .setSingleChoiceItems(names, checked) { dialog, which ->
                if (values[which] != Config.theme) {
                    Config.theme = values[which]
                    Toast.makeText(this, "已切换：${names[which].substringBefore("（")}", Toast.LENGTH_SHORT).show()
                    recreate()
                }
                dialog.dismiss()
            }
            .setNegativeButton("取消", null)
            .show()
    }

    /** 首页右下角按钮上的文字：告诉家长当前是哪套皮肤 */
    private fun refreshThemeBtn() {
        binding.themeLabel.text = "主题 · ${KioskTheme.displayName()}"
    }

    /** 点首页的主题按钮：两套之间循环，落盘后 recreate 全局生效 */
    private fun toggleTheme() {
        Config.theme =
            if (Config.theme == KioskTheme.SPACE) KioskTheme.CREAM else KioskTheme.SPACE
        Toast.makeText(this, "已切换：${KioskTheme.displayName()}", Toast.LENGTH_SHORT).show()
        recreate()
    }

    /**
     * 从已安装应用里挑，**可多选**。不让家长用遥控器敲包名。
     *
     * 已卸载的应用不出现在列表里（勾了也白勾），但会在标题摘要里提示数量。
     */
    private fun changeTarget() {
        val pm = packageManager
        val result = mutableListOf<android.content.pm.ResolveInfo>()

        val leanback = Intent(Intent.ACTION_MAIN).addCategory(Intent.CATEGORY_LEANBACK_LAUNCHER)
        result.addAll(pm.queryIntentActivities(leanback, 0))

        val launcher = Intent(Intent.ACTION_MAIN).addCategory(Intent.CATEGORY_LAUNCHER)
        result.addAll(pm.queryIntentActivities(launcher, 0))

        val apps = result
            .filter { it.activityInfo.packageName != packageName }
            .distinctBy { it.activityInfo.packageName }
            .sortedBy { it.loadLabel(pm).toString() }

        if (apps.isEmpty()) {
            Toast.makeText(this, "没读到已安装的应用列表", Toast.LENGTH_LONG).show()
            return
        }

        val labels = apps.map { "${it.loadLabel(pm)}" }.toTypedArray()
        val pkgs = apps.map { it.activityInfo.packageName }

        // 已勾选的先打钩；勾了但被卸载的也打钩，留着家长取消
        val checked = pkgs.map { it in Config.targets }.toBooleanArray()

        val selected = Config.targets.toMutableSet()
        val goneCount = selected.count { pkg ->
            try {
                pm.getApplicationInfo(pkg, 0)
                false
            } catch (e: Exception) {
                true
            }
        }
        val currentText = when {
            selected.isEmpty() -> "当前：还没选"
            goneCount > 0 -> "当前：${selected.size} 个（$goneCount 个已卸载）"
            else -> "当前：${selected.size} 个"
        }

        AlertDialog.Builder(this)
            .setCustomTitle(menuHeader("锁定哪些应用", currentText))
            .setMultiChoiceItems(labels, checked) { _, which, isChecked ->
                if (isChecked) selected.add(pkgs[which]) else selected.remove(pkgs[which])
            }
            .setPositiveButton("确定") { _, _ ->
                Config.setTargets(selected)
                Kiosk.applyPolicy(this)
                refreshTarget()
                Toast.makeText(
                    this,
                    if (selected.isEmpty()) "已设为不锁定任何应用" else "已锁定 ${selected.size} 个应用",
                    Toast.LENGTH_SHORT
                ).show()
            }
            .setNeutralButton("全不选") { _, _ ->
                Config.setTargets(emptySet())
                Kiosk.applyPolicy(this)
                refreshTarget()
                Toast.makeText(this, "已设为不锁定任何应用", Toast.LENGTH_SHORT).show()
            }
            .setNegativeButton("取消", null)
            .show()
    }

    private fun confirmClearOwner() {
        AlertDialog.Builder(this)
            .setTitle("撤销 Device Owner")
            .setMessage("撤销后强锁立即失效，可以正常卸载本应用。\n\n如果撤销失败，只能用 ADB 或恢复出厂。确定？")
            .setPositiveButton("确定撤销") { _, _ ->
                val ok = Kiosk.clearOwner(this)
                val msg = if (ok) "已撤销" else "撤销失败，请用 ADB 或恢复出厂"
                Toast.makeText(this, msg, Toast.LENGTH_LONG).show()
            }
            .setNegativeButton("取消", null)
            .show()
    }

    /**
     * 「开机自启检查」—— 四条前提逐条打勾，缺哪条一眼看出来。
     * 开机自启失败从来不是"应用没做"，而是这四条里有一条没满足。
     */
    private fun showBootSelfCheck() {
        val watch = watchServiceOn()
        val overlay = Settings.canDrawOverlays(this)
        val homeLocked = Kiosk.isHomeLocked(this)
        val launcherName = Kiosk.stockLauncherName(this)

        val lines = buildString {
            append("① 锁定：")
            append(if (Config.locked) "开 ✅\n" else "关 ❌ 退出过，开机不会自启\n")
            append("② 无障碍（负责开机拉起）：")
            append(if (watch) "已开 ✅\n" else "没开 ❌ 系统设置 → 无障碍 → 打开「儿童桌面」\n")
            append("③ 开机广播：已听 ✅\n")
            append("④ 默认桌面：")
            append(if (homeLocked) "儿童桌面 ✅（最稳，系统自己启动它）\n" else "「$launcherName」（不用改，看门狗会拉回来）\n")
            append("⑤ 悬浮窗：")
            append(if (overlay) "已给（可选）\n" else "没给（可选，不影响开机）\n")
        }

        val tail =
            "\n开机自启只看 ① 和 ②。无障碍服务是被系统绑定的，\n" +
                "不受「后台不能启动界面」的限制，也不怕悬浮窗被收回。\n" +
                "只要这两条满足，重启后几秒内就会进儿童桌面\n" +
                "（原桌面可能闪一下，属正常）。\n\n" +
                "还不行，按顺序查：\n" +
                "1. 电视的「自启动管理 / 省电优化 / 电视管家」里把儿童桌面设为允许；\n" +
                "2. 装完后至少手动打开过一次（否则收不到开机广播）；\n" +
                "3. 刚更新过 APK：系统会关掉无障碍，需要重新打开一次。"

        AlertDialog.Builder(this)
            .setTitle("开机自启检查")
            .setMessage(lines + tail)
            .setPositiveButton("知道了", null)
            .show()
    }

    /**
     * 「怎么让它真的锁住」。
     *
     * 全品牌通用：桌面包名运行时探测，Device Owner 支持情况也运行时探测，
     * 不预设任何一台电视的答案。
     */
    private fun showStrongLockGuide() {
        val launcher = Kiosk.stockLauncherPackage(this)
        val launcherName = Kiosk.stockLauncherName(this)
        val brand = Build.MANUFACTURER.trim().ifEmpty { "这台" }
        val ownerSupported = packageManager.hasSystemFeature("android.software.device_admin")

        val guide = if (ownerSupported) {
            // 带 Device Admin 特性的电视（索尼、多数盒子）：dpm 是更彻底的路
            "这台电视（$brand）支持 Device Owner，可以上强锁。\n\n" +
                "电脑上执行（电视不能登录任何账号）：\n" +
                "  adb shell dpm set-device-owner com.kidstv.kiosk/.KioskAdmin\n\n" +
                "成功后 HOME 键、返回键、最近任务全部失效，\n" +
                "只能点左下角「家长」+ 密码进家长菜单。"
        } else if (launcher.isEmpty()) {
            "这台电视（$brand）不支持 Device Owner。\n\n" +
                "保持看门狗就行：设置 → 无障碍 → 打开「儿童桌面」，\n" +
                "按 HOME 会被拉回来，随时能从家长菜单退出。\n\n" +
                "想更狠（要 ADB，崩了按 HOME 没反应）：\n" +
                "  查桌面包名：adb shell cmd package resolve-activity " +
                "-a android.intent.action.MAIN -c android.intent.category.HOME\n" +
                "  停用：adb shell pm disable-user --user 0 <桌面包名>\n" +
                "  恢复：adb shell pm enable <桌面包名>"
        } else {
            "这台电视（$brand）不支持 Device Owner。\n\n" +
                "保持看门狗就行：设置 → 无障碍 → 打开「儿童桌面」，\n" +
                "按 HOME 会被拉回来，随时能从家长菜单退出。\n\n" +
                "想更狠（要 ADB，崩了按 HOME 没反应）：\n" +
                "  停用：adb shell pm disable-user --user 0 $launcher\n" +
                "  恢复：adb shell pm enable $launcher\n" +
                "  （$launcherName）"
        }

        AlertDialog.Builder(this)
            .setTitle("怎么锁得更死")
            .setMessage(guide)
            .setPositiveButton("知道了", null)
            .show()
    }
}
