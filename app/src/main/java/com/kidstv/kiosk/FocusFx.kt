package com.kidstv.kiosk

import android.animation.AnimatorInflater
import android.animation.ObjectAnimator
import android.animation.ValueAnimator
import android.graphics.Canvas
import android.graphics.Paint
import android.graphics.PixelFormat
import android.graphics.RadialGradient
import android.graphics.RectF
import android.graphics.Shader
import android.graphics.drawable.Drawable
import android.view.Gravity
import android.view.View
import android.view.ViewGroup
import android.widget.FrameLayout

/**
 * 界面动效的统一入口（v1.44）。全部是 ≤320ms 的属性动画，老电视也跑得动；
 * [Config.motionEnabled] 关掉时一律不动（那是一层保险，不影响任何判断）。
 *
 * - [attach]：焦点放大 + 抬起（阴影变大）、按下缩小。靠 StateListAnimator 实现，
 *   遥控器 OK 和触摸走的是同一套状态变化，不用分别监听。
 *   传入 group 时，同一组里有东西拿到焦点，其它成员淡到 85%（首页卡片行用）。
 * - [shake] / [bump]：答错、调到头、数值变化的小反馈。
 * - [pulse]：休息页最后 10 秒数字的轻微脉动。
 * - [blobs]：背景的三个大而柔的光斑，很慢很淡地呼吸。
 */
object FocusFx {

    private const val DIM = 0.85f
    private const val DUR = 150L

    fun attach(view: View, group: ViewGroup? = null, stateAnim: Int = R.animator.card_state) {
        applyMotion(view, stateAnim)
        // 放大后的自己要能画出父容器的边界，容器得先允许
        (view as? ViewGroup)?.let {
            it.clipChildren = false
            it.clipToPadding = false
        }
        if (group != null) {
            view.onFocusChangeListener = View.OnFocusChangeListener { v, has ->
                if (!Config.motionEnabled) return@OnFocusChangeListener
                if (has) {
                    for (i in 0 until group.childCount) {
                        val other = group.getChildAt(i)
                        if (other !== v) other.animate().alpha(DIM).setDuration(DUR).start()
                    }
                } else {
                    // 焦点可能只是移到了同组的另一张卡上，等这一轮焦点变化落定再看
                    v.post {
                        if (!group.hasFocus()) undim(group)
                    }
                }
            }
        }
    }

    /** 按「界面动效」开关挂 / 摘状态动画。设置页改完开关回到桌面时会重新调一次 */
    fun applyMotion(view: View, stateAnim: Int = R.animator.card_state) {
        view.stateListAnimator =
            if (Config.motionEnabled) AnimatorInflater.loadStateListAnimator(view.context, stateAnim)
            else null
    }

    fun undim(group: ViewGroup) {
        for (i in 0 until group.childCount) group.getChildAt(i).animate().alpha(1f).setDuration(DUR).start()
    }

    /** 横向抖一下：答错、调到头 */
    fun shake(view: View) {
        if (!Config.motionEnabled) return
        val amp = 4f * view.resources.displayMetrics.density
        ObjectAnimator.ofFloat(
            view, View.TRANSLATION_X, 0f, -amp, amp, -amp * 0.6f, amp * 0.6f, 0f
        ).setDuration(320L).start()
    }

    /** 轻微放大再回来：数值变了、数字落格 */
    fun bump(view: View) {
        if (!Config.motionEnabled) return
        view.animate().scaleX(1.12f).scaleY(1.12f).setDuration(110L)
            .withEndAction {
                view.animate().scaleX(1f).scaleY(1f).setDuration(140L).start()
            }.start()
    }

    private var pulseAnim: ObjectAnimator? = null

    /** 持续的轻微脉动（休息页最后 10 秒）；on = false 时停 */
    fun pulse(view: View, on: Boolean) {
        pulseAnim?.cancel()
        pulseAnim = null
        view.animate().scaleX(1f).scaleY(1f).setDuration(DUR).start()
        if (!on || !Config.motionEnabled) return
        pulseAnim = ObjectAnimator.ofFloat(view, View.SCALE_X, 1f, 1.07f).apply {
            duration = 500L
            repeatMode = ValueAnimator.REVERSE
            repeatCount = ValueAnimator.INFINITE
            addUpdateListener { view.scaleY = it.animatedValue as Float }
            start()
        }
    }

    /**
     * 背景光斑：三个大圆，颜色走主题（kioskBlob1/2/3），从实到透明渐变。
     * 动效开着时各自用二十几秒的周期慢慢漂移、呼吸；关着就是三块静止的淡色。
     * 位置按 960×540dp 设计，超出屏幕的部分靠各层容器的 clipChildren=false 画出去。
     */
    fun blobs(host: ViewGroup) {
        if (host.childCount > 0) return
        val ctx = host.context
        val colors = intArrayOf(
            KioskTheme.color(ctx, R.attr.kioskBlob1, R.color.cream_blob1),
            KioskTheme.color(ctx, R.attr.kioskBlob2, R.color.cream_blob2),
            KioskTheme.color(ctx, R.attr.kioskBlob3, R.color.cream_blob3),
        )
        val specs = arrayOf(
            // dp：左边距、上边距、直径、周期毫秒、错开毫秒；负的边距 = 挪到屏幕外
            floatArrayOf(-85f, -115f, 380f, 24000f, 0f),
            floatArrayOf(-70f, 55f, 320f, 29000f, 9000f),
            floatArrayOf(260f, -140f, 280f, 26000f, 15000f),
        )
        val density = ctx.resources.displayMetrics.density
        specs.forEachIndexed { i, s ->
            val v = View(ctx)
            v.background = BlobDrawable(colors[i])
            v.alpha = 0.62f
            val size = (s[2] * density).toInt()
            val lp = FrameLayout.LayoutParams(size, size)
            when (i) {
                0 -> {
                    lp.gravity = Gravity.TOP or Gravity.START
                    lp.marginStart = (s[0] * density).toInt()
                    lp.topMargin = (s[1] * density).toInt()
                }
                1 -> {
                    lp.gravity = Gravity.TOP or Gravity.END
                    lp.marginEnd = (s[0] * density).toInt()
                    lp.topMargin = (s[1] * density).toInt()
                }
                else -> {
                    lp.gravity = Gravity.BOTTOM or Gravity.START
                    lp.marginStart = (s[0] * density).toInt()
                    lp.bottomMargin = (s[1] * density).toInt()
                }
            }
            host.addView(v, lp)
            if (Config.motionEnabled) {
                val drift = 35f * density
                val rise = 22f * density
                ValueAnimator.ofFloat(0f, 1f).apply {
                    duration = s[3].toLong()
                    repeatMode = ValueAnimator.REVERSE
                    repeatCount = ValueAnimator.INFINITE
                    addUpdateListener {
                        val t = it.animatedValue as Float
                        v.translationX = drift * t
                        v.translationY = rise * t
                        v.alpha = 0.62f - 0.08f * t
                    }
                    start()
                    currentPlayTime = s[4].toLong()
                }
            }
        }
    }

    /** 一个从 [fill] 渐变到同色透明的圆。透明端用同一个色相，渐变途中不会发灰发白 */
    private class BlobDrawable(private val fill: Int) : Drawable() {
        private val paint = Paint(Paint.ANTI_ALIAS_FLAG)
        private val oval = RectF()
        private var key = ""

        override fun draw(canvas: Canvas) {
            val b = bounds
            val k = "${b.width()}x${b.height()}"
            if (k != key) {
                key = k
                oval.set(b)
                paint.shader = RadialGradient(
                    b.exactCenterX(), b.exactCenterY(), b.width() / 2f,
                    intArrayOf(fill, fill and 0x00FFFFFF), floatArrayOf(0f, 1f),
                    Shader.TileMode.CLAMP
                )
            }
            canvas.drawOval(oval, paint)
        }

        override fun setAlpha(alpha: Int) {
            paint.alpha = alpha
        }

        override fun setColorFilter(colorFilter: android.graphics.ColorFilter?) {
            paint.colorFilter = colorFilter
        }

        @Deprecated("Deprecated in Java")
        override fun getOpacity(): Int = PixelFormat.TRANSLUCENT
    }
}
