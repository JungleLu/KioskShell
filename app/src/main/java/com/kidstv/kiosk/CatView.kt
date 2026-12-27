package com.kidstv.kiosk

import android.annotation.SuppressLint
import android.content.Context
import android.graphics.Color
import android.os.SystemClock
import android.util.AttributeSet
import android.util.Log
import android.view.Gravity
import android.view.View
import android.view.ViewGroup
import android.webkit.ConsoleMessage
import android.webkit.JavascriptInterface
import android.webkit.WebChromeClient
import android.webkit.WebSettings
import android.webkit.WebView
import android.webkit.WebViewClient
import android.widget.FrameLayout
import android.widget.TextView
import android.widget.Toast

/**
 * 桌面上的小猫（v1.44）。猫不是这个应用画的：KuroCat（MIT，github.com/qianyiai/KuroCat）
 * 的 2D 引擎原样打包在 assets/cat/ 里，跑在一块透明的 WebView 上，形象、呼吸、眨眼、
 * 耳朵尾巴的小动作和每种表情都是它自己的。这里只做"电视 + 遥控器"的适配：
 *
 * - 眼神跟焦点：[lookAt] 把焦点元素在屏幕上的位置喂给引擎（桌面版是跟鼠标）
 * - 页面状态映射：[sleep] / [stretch] / [happy] / [curious] / [cross] / [setPrivacy]
 * - 按 OK 摸猫：[setOnClickListener] 里做了 6 秒 4 次会生气的规则
 *
 * 降级：引擎没在 [READY_TIMEOUT_MS] 内画出来、WebView 创建失败或脚本报错，整个控件隐藏，
 * 桌面照常可用，只是没有猫。不写任何品牌 / 机型判断。
 * 日志标记 `KioskCat`：`adb logcat -s KioskCat`。
 */
class CatView @JvmOverloads constructor(
    context: Context,
    attrs: AttributeSet? = null
) : FrameLayout(context, attrs) {

    companion object {
        private const val TAG = "KioskCat"
        private const val PAGE = "file:///android_asset/cat/index.html"

        /** 引擎这么久还没画出第一帧就放弃（老电视上 WebView 第一次冷启动可能很慢，留足余量） */
        private const val READY_TIMEOUT_MS = 12000L

        // 取景框：引擎的逻辑画布是 420×440，猫只占其中一块。必须和 index.html 里的 CATBOX 一致
        private const val BOX_X = 110f
        private const val BOX_Y = 44f
        private const val BOX_W = 264f
        private const val BOX_H = 324f
        private const val FACE_X = 196f
        private const val FACE_Y = 120f

        private const val PET_LIMIT = 4
        private const val PET_WINDOW_MS = 6000L
    }

    private val web: WebView?
    private var ready = false
    private val pending = ArrayList<String>()
    private val petTimes = ArrayList<Long>()

    /** 猫脸在屏幕上的位置（0..1），引擎按它算眼神方向 */
    private var anchorX = 0.85f
    private var anchorY = 0.6f

    private val hint: TextView

    val isReady: Boolean get() = ready

    init {
        clipChildren = false
        clipToPadding = false
        isFocusable = true
        isClickable = true
        contentDescription = context.getString(R.string.pet_hint)

        hint = TextView(context).apply {
            text = context.getString(R.string.pet_hint)
            textSize = 13f
            setTextColor(KioskTheme.color(context, R.attr.kioskText, R.color.cream_text))
            background = themed(R.attr.kioskPill)
            setPadding(dp(11f), 0, dp(11f), 0)
            gravity = Gravity.CENTER
            elevation = dp(8f).toFloat()
            alpha = 0f
            visibility = GONE
        }
        addView(
            hint, LayoutParams(ViewGroup.LayoutParams.WRAP_CONTENT, dp(27f), Gravity.TOP or Gravity.CENTER_HORIZONTAL).apply {
                topMargin = -dp(48f)
            }
        )

        val w: WebView? = try {
            WebView(context)
        } catch (e: Throwable) {
            // 个别固件没有可用的 WebView 实现
            Log.i(TAG, "WebView unavailable: $e")
            null
        }
        web = w
        if (w == null) {
            hide("no WebView")
        } else {
            setupWebView(w)
            addView(w, LayoutParams(LayoutParams.MATCH_PARENT, LayoutParams.MATCH_PARENT))
            w.loadUrl(PAGE)
            postDelayed({
                if (!ready) hide("engine not ready in ${READY_TIMEOUT_MS}ms")
            }, READY_TIMEOUT_MS)
        }

        setOnFocusChangeListener { _, has ->
            hint.visibility = VISIBLE
            hint.animate().alpha(if (has) 1f else 0f).setDuration(if (Config.motionEnabled) 150L else 0L).start()
        }
        setOnClickListener { pet() }
    }

    @SuppressLint("SetJavaScriptEnabled")
    private fun setupWebView(w: WebView) {
        // 这块 WebView 只跑本地资产里的引擎：不导航、不开窗、不定位、不抢焦点
        w.settings.apply {
            javaScriptEnabled = true
            allowFileAccess = false            // android_asset 不受这一项限制
            allowContentAccess = false
            cacheMode = WebSettings.LOAD_DEFAULT
            setGeolocationEnabled(false)
            javaScriptCanOpenWindowsAutomatically = false
            setSupportMultipleWindows(false)
            mediaPlaybackRequiresUserGesture = true
        }
        w.setBackgroundColor(Color.TRANSPARENT)
        w.isFocusable = false
        w.isFocusableInTouchMode = false
        w.isClickable = false
        w.isLongClickable = false
        w.webViewClient = object : WebViewClient() {
            override fun shouldOverrideUrlLoading(view: WebView, request: android.webkit.WebResourceRequest): Boolean = true
        }
        w.webChromeClient = object : WebChromeClient() {
            override fun onConsoleMessage(msg: ConsoleMessage): Boolean {
                Log.i(TAG, "console: ${msg.message()}")
                return true
            }
        }
        w.addJavascriptInterface(Bridge(), "KioskCat")
    }

    /** 引擎那边的回调。JS 接口跑在后台线程，一律 post 回主线程 */
    private inner class Bridge {
        @JavascriptInterface
        fun ready() {
            post { onReady() }
        }

        @JavascriptInterface
        fun fail(reason: String) {
            post { hide("engine failed: $reason") }
        }

        @JavascriptInterface
        fun log(msg: String) {
            Log.i(TAG, msg)
        }
    }

    private fun onReady() {
        if (ready || web == null) return
        ready = true
        Log.i(TAG, "engine ready")
        updateAnchor()
        for (code in pending) web.evaluateJavascript(code, null)
        pending.clear()
    }

    private fun hide(reason: String) {
        Log.i(TAG, "cat hidden: $reason")
        ready = false
        isFocusable = false
        visibility = GONE
    }

    private fun js(code: String) {
        val w = web ?: return
        if (!ready) {
            pending.add(code)
            return
        }
        w.evaluateJavascript(code, null)
    }

    // ---------------- 对外接口（都幂等，随便重复调） ----------------

    /** 离开这个页面时停掉渲染（onPause），回来再开（onResume） */
    fun setRunning(on: Boolean) = js("cat.motion(${on})")

    /** 家长在输密码 / 算题：捂住眼睛不看 */
    fun setPrivacy(on: Boolean) = js("cat.privacy(${on})")

    fun sleep() = js("cat.sleep()")
    fun wake() = js("cat.wake()")

    /** 回到桌面：先醒透再伸个懒腰 */
    fun stretch() = js("cat.stretch()")

    /** 要去看动画片了：开心 */
    fun happy() = js("cat.happy()")

    /** 焦点落到应用卡片上：好奇 */
    fun curious() = js("cat.curious()")

    fun cross() = js("cat.cross()")

    /** 遥控器每按一下都告诉它一声 —— 引擎按"多久没人动"安排打哈欠、打盹、睡着 */
    fun key() = js("cat.key()")

    /** 眼神看向某个控件在屏幕上的位置；传自己 = 看镜头 */
    fun lookAt(target: View?) {
        if (web == null) return
        val dm = resources.displayMetrics
        if (dm.widthPixels <= 0 || dm.heightPixels <= 0) return
        updateAnchor()
        val nx: Float
        val ny: Float
        if (target === null) {
            nx = 0.5f; ny = 0.5f
        } else if (target === this) {
            nx = anchorX; ny = anchorY
        } else {
            val loc = IntArray(2)
            target.getLocationInWindow(loc)
            nx = (loc[0] + target.width / 2f) / dm.widthPixels
            ny = (loc[1] + target.height / 2f) / dm.heightPixels
        }
        js("cat.look(${nx.coerceIn(0f, 1f)},${ny.coerceIn(0f, 1f)})")
    }

    /** 销毁前调（Activity.onDestroy）：WebView 得先从视图树摘下来再 destroy */
    fun release() {
        val w = web ?: return
        removeView(w)
        w.destroy()
    }

    override fun onSizeChanged(w: Int, h: Int, oldw: Int, oldh: Int) {
        super.onSizeChanged(w, h, oldw, oldh)
        if (w != oldw || h != oldh) {
            updateAnchor()
            js("cat.resize()")
        }
    }

    private fun updateAnchor() {
        if (width <= 0 || height <= 0) return
        val dm = resources.displayMetrics
        if (dm.widthPixels <= 0 || dm.heightPixels <= 0) return
        val loc = IntArray(2)
        getLocationInWindow(loc)
        anchorX = (loc[0] + (FACE_X - BOX_X) / BOX_W * width) / dm.widthPixels
        anchorY = (loc[1] + (FACE_Y - BOX_Y) / BOX_H * height) / dm.heightPixels
        js("cat.anchor($anchorX,$anchorY)")
    }

    /** 按 OK：单数摸头、双数挠下巴；6 秒内 4 次会生气 */
    private fun pet() {
        val now = SystemClock.elapsedRealtime()
        while (petTimes.isNotEmpty() && now - petTimes.first() > PET_WINDOW_MS) petTimes.removeAt(0)
        petTimes.add(now)
        if (petTimes.size >= PET_LIMIT) {
            petTimes.clear()
            cross()
            Toast.makeText(context, R.string.pet_grumpy_toast, Toast.LENGTH_SHORT).show()
            return
        }
        val chin = petTimes.size % 2 == 0
        js("cat.pet('${if (chin) "chin" else "head"}')")
        Toast.makeText(
            context,
            if (chin) R.string.pet_chin_toast else R.string.pet_toast,
            Toast.LENGTH_SHORT
        ).show()
    }

    // ---------------- 小工具 ----------------

    private fun themed(attr: Int) = KioskTheme.drawable(context, attr)

    private fun dp(v: Float): Int = (v * resources.displayMetrics.density + 0.5f).toInt()
}
