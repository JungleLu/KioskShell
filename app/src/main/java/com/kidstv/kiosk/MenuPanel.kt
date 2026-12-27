package com.kidstv.kiosk

import android.app.Activity
import android.content.res.ColorStateList
import android.graphics.Typeface
import android.view.Gravity
import android.view.View
import android.view.ViewGroup
import android.view.WindowManager
import android.widget.GridLayout
import android.widget.ImageView
import android.widget.LinearLayout
import android.widget.ScrollView
import android.widget.TextView
import androidx.appcompat.app.AlertDialog

/**
 * 家长菜单（v1.44）：自绘面板，取代系统原生的列表弹窗 —— 原生列表和首页的画风完全不搭。
 *
 * 顶部一行标题 + 状态小胶囊（锁定状态、时长、主题、今天已看），下面三列磁贴，一屏放下不滚动；
 * 方向键在网格里走（安卓自己的焦点查找在网格里就够用，没写 nextFocus），最后一行下面是「关闭」。
 * 点中任何一项面板就关，和原来的列表弹窗一致（回来补菜单的逻辑仍在 MainActivity）。
 */
object MenuPanel {

    class Item(val label: String, val icon: Int, val action: () -> Unit)

    fun show(activity: Activity, title: String, chips: List<String>, items: List<Item>) {
        val ctx = activity
        val density = ctx.resources.displayMetrics.density
        fun dp(v: Int) = (v * density).toInt()
        fun color(attr: Int, fallback: Int) = KioskTheme.color(ctx, attr, fallback)
        val match = ViewGroup.LayoutParams.MATCH_PARENT
        val wrap = ViewGroup.LayoutParams.WRAP_CONTENT

        val root = LinearLayout(ctx).apply {
            orientation = LinearLayout.VERTICAL
            setPadding(dp(20), dp(14), dp(20), dp(8))
        }

        // ---- 标题 + 状态胶囊 ----
        val header = LinearLayout(ctx).apply {
            orientation = LinearLayout.HORIZONTAL
            gravity = Gravity.CENTER_VERTICAL
        }
        header.addView(
            TextView(ctx).apply {
                text = title
                textSize = 22f
                typeface = Typeface.DEFAULT_BOLD
                setTextColor(color(R.attr.kioskTitle, R.color.cream_deep))
            }
        )
        header.addView(View(ctx), LinearLayout.LayoutParams(0, 0, 1f))
        val chipBox = LinearLayout(ctx).apply { orientation = LinearLayout.HORIZONTAL }
        chips.forEachIndexed { i, text ->
            chipBox.addView(
                TextView(ctx).apply {
                    this.text = text
                    textSize = 14f
                    maxLines = 1
                    // 第一个胶囊是锁定状态，加粗强调
                    typeface = if (i == 0) Typeface.DEFAULT_BOLD else Typeface.DEFAULT
                    setTextColor(
                        if (i == 0) color(R.attr.kioskTitle, R.color.cream_deep)
                        else color(R.attr.kioskText, R.color.cream_text)
                    )
                    background = KioskTheme.drawable(ctx, R.attr.kioskChip)
                    setPadding(dp(11), dp(4), dp(11), dp(4))
                },
                LinearLayout.LayoutParams(wrap, wrap).apply { marginStart = if (i == 0) 0 else dp(6) }
            )
        }
        header.addView(chipBox)
        root.addView(header, LinearLayout.LayoutParams(match, wrap))

        // ---- 磁贴网格：三列等宽，一行 62dp ----
        val grid = GridLayout(ctx).apply {
            columnCount = 3
            alignmentMode = GridLayout.ALIGN_BOUNDS
            clipChildren = false
            clipToPadding = false
        }
        val tiles = ArrayList<View>()
        items.forEachIndexed { i, item ->
            val lp = GridLayout.LayoutParams(
                GridLayout.spec(i / 3, 1f),
                GridLayout.spec(i % 3, 1f)
            ).apply {
                width = 0
                height = dp(62)
                setMargins(dp(4), dp(4), dp(4), dp(4))
            }
            val t = tile(ctx, item, ::dp, ::color)
            // 同一组（整个网格）里有磁贴拿到焦点时，其它磁贴淡一点
            FocusFx.attach(t, group = grid, stateAnim = R.animator.pill_state)
            tiles.add(t)
            grid.addView(t, lp)
        }
        root.addView(grid, LinearLayout.LayoutParams(match, wrap).apply { topMargin = dp(6) })

        val dialog = AlertDialog.Builder(ctx)
            .setView(ScrollView(ctx).apply {
                addView(root)
                isVerticalScrollBarEnabled = false
            })
            .setNegativeButton(R.string.menu_close, null)
            .create()
        // 点中任何一项面板就关，和原来的列表弹窗一致
        tiles.forEachIndexed { i, t ->
            t.setOnClickListener {
                dialog.dismiss()
                items[i].action()
            }
        }
        dialog.setOnShowListener {
            val screenW = ctx.resources.displayMetrics.widthPixels
            dialog.window?.setLayout(
                minOf(screenW - dp(40), dp(900)),
                WindowManager.LayoutParams.WRAP_CONTENT
            )
            if (grid.childCount > 0) grid.getChildAt(0).requestFocus()
        }
        dialog.show()
    }

    private fun tile(
        ctx: Activity,
        item: Item,
        dp: (Int) -> Int,
        color: (Int, Int) -> Int
    ): View {
        val accent = color(R.attr.kioskAccent, R.color.cream_accent)
        val tile = LinearLayout(ctx).apply {
            orientation = LinearLayout.HORIZONTAL
            gravity = Gravity.CENTER_VERTICAL
            background = KioskTheme.drawable(ctx, R.attr.kioskRow)
            isFocusable = true
            isClickable = true
            elevation = dp(2).toFloat()
            setPadding(dp(12), 0, dp(12), 0)
            contentDescription = item.label
        }
        tile.addView(
            ImageView(ctx).apply {
                setImageResource(item.icon)
                imageTintList = ColorStateList.valueOf(accent)
            },
            LinearLayout.LayoutParams(dp(20), dp(20))
        )
        tile.addView(
            TextView(ctx).apply {
                text = item.label
                textSize = 15f
                maxLines = 1
                ellipsize = android.text.TextUtils.TruncateAt.END
                setTextColor(color(R.attr.kioskText, R.color.cream_text))
            },
            LinearLayout.LayoutParams(0, ViewGroup.LayoutParams.WRAP_CONTENT, 1f).apply {
                marginStart = dp(8)
            }
        )
        return tile
    }
}
