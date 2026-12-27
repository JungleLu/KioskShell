package com.kidstv.kiosk

import android.animation.ValueAnimator
import android.content.Context
import android.graphics.Canvas
import android.graphics.Paint
import android.graphics.RectF
import android.util.AttributeSet
import android.view.View

/**
 * 休息页的进度环（v1.44）：一圈底轨 + 一段随时间缩短的强调色弧。
 * 环越短 = 还要等越久，孩子不认数字也看得懂。最后一段（≤20% 或最后 1 分钟）换成提醒色。
 * 数字不画在这里，由布局里叠在上面的 TextView 负责。
 */
class RingProgressView @JvmOverloads constructor(
    context: Context,
    attrs: AttributeSet? = null
) : View(context, attrs) {

    private val paint = Paint(Paint.ANTI_ALIAS_FLAG).apply {
        style = Paint.Style.STROKE
        strokeCap = Paint.Cap.ROUND
    }
    private val rect = RectF()

    private val colorAccent = KioskTheme.color(context, R.attr.kioskAccent, R.color.cream_accent)
    private val colorWarn = KioskTheme.color(context, R.attr.kioskWarn, R.color.cream_warn)
    private val colorTrack = KioskTheme.color(context, R.attr.kioskTrack, R.color.cream_track)

    /** 目标比例（0..1，还剩多少） */
    private var target = 0f
    /** 当前画出来的比例 */
    private var shown = 0f
    private var warn = false
    private var anim: ValueAnimator? = null

    init {
        // 透明背景 + 无内容裁切，弧线的圆头才能画到控件边上
        setWillNotDraw(false)
    }

    fun setProgress(fraction: Float) {
        target = fraction.coerceIn(0f, 1f)
        anim?.cancel()
        if (!Config.motionEnabled || shown <= 0f) {
            shown = target
            invalidate()
            return
        }
        anim = ValueAnimator.ofFloat(shown, target).apply {
            duration = 250L
            addUpdateListener {
                shown = it.animatedValue as Float
                invalidate()
            }
            start()
        }
    }

    fun setWarn(on: Boolean) {
        if (warn == on) return
        warn = on
        invalidate()
    }

    /** 直接画成目标值，不要动画（刚打开页面时） */
    fun jump() {
        anim?.cancel()
        shown = target
        invalidate()
    }

    override fun onDraw(canvas: Canvas) {
        super.onDraw(canvas)
        val stroke = 11f * resources.displayMetrics.density
        val half = stroke / 2f
        rect.set(half, half, width - half, height - half)
        paint.strokeWidth = stroke
        paint.color = colorTrack
        canvas.drawArc(rect, 0f, 360f, false, paint)
        if (shown <= 0f) return
        paint.color = if (warn) colorWarn else colorAccent
        canvas.drawArc(rect, -90f, 360f * shown, false, paint)
    }
}
