package com.kidstv.kiosk

import android.content.Context
import android.util.Log
import java.util.concurrent.TimeUnit

/**
 * 「固件主屏属性」桥：给不按 Android HOME 解析选桌面、而是读系统属性按组件直启的固件用。
 *
 * 实测现场（创维/酷开 sky848_9s60 机芯，Android 8.0，固件 022.008.x，2026-12-19）：
 *  - 遥控器 HOME 键和开机都由固件读 `persist.service.homepage.pkg` / `.cls` 按组件启动，
 *    完全不看 `resolveActivity(ACTION_MAIN + CATEGORY_HOME)`；默认桌面设成本应用也没用；
 *  - 每次开机固件会把这两个属性写回 general_config.xml 的 DEFAULT_HOMEPAGE；
 *  - 但运行期应用身份（SELinux 宽松时）能直接 `setprop` 成功，改完 HOME 键就回到本应用，
 *    待机唤醒也不会丢，只有重启才会被固件改回去。
 *
 * 所以这里**不假设任何品牌**，只做能力探测：
 *  1. 属性本来就不存在 / 为空 → 这台固件不用这套机制，直接跳过（结果在进程内缓存，不再反复 fork）；
 *  2. 尝试写入并读回校验，写不进去（正式版 SELinux 拦住）→ 静默放弃，不影响原有逻辑；
 *  3. 写之前把原值存进 SharedPreferences，家长退出儿童桌面 / 临时放行时还原回去。
 *
 * 注意：属性名只作为「探测键」，不参与任何按品牌/型号的分支判断；写入的只有本应用自己的组件。
 */
object FirmwareHome {
    private const val TAG = "KioskFw"

    /** 探测键：固件按组件直启桌面时读的两个属性（现场记录，仅能力探测，非品牌判断） */
    private const val PROP_PKG = "persist.service.homepage.pkg"
    private const val PROP_CLS = "persist.service.homepage.cls"

    private const val KEY_ORIG_PKG = "fw_home_orig_pkg"
    private const val KEY_ORIG_CLS = "fw_home_orig_cls"
    private const val KEY_SAVED_FOR = "fw_home_saved_for"

    /** 能力探测结果（进程内缓存）：null = 还没探过 */
    @Volatile
    private var supported: Boolean? = null

    private fun getProp(key: String): String {
        return try {
            val p = ProcessBuilder("/system/bin/getprop", key)
                .redirectErrorStream(true)
                .start()
            p.waitFor(2, TimeUnit.SECONDS)
            val out = p.inputStream.bufferedReader().use { it.readText() }.trim()
            p.destroy()
            out
        } catch (e: Exception) {
            ""
        }
    }

    private fun setProp(key: String, value: String) {
        try {
            val p = ProcessBuilder("/system/bin/setprop", key, value)
                .redirectErrorStream(true)
                .start()
            p.waitFor(2, TimeUnit.SECONDS)
            p.destroy()
        } catch (e: Exception) {
        }
    }

    /**
     * 这台固件用不用「按属性直启桌面」这套机制：属性存在且非空才算。
     *
     * 结果按进程缓存：普通 Android TV / 其他品牌首次探测为空后，后续所有调用点
     * （onResume、GuardService 每 5 秒巡检、BootReceiver）都不再 fork 子进程。
     */
    fun isSupported(): Boolean {
        supported?.let { return it }
        val ok = getProp(PROP_PKG).isNotEmpty()
        supported = ok
        Log.i(TAG, "firmware home probe -> $ok")
        return ok
    }

    /**
     * 把固件主屏属性指向本应用（幂等）。返回 true = 当前属性确实指向本应用。
     *
     * 只在能力探测通过时动手；写入后读回校验，失败自动回滚。
     *
     * 半写保护：如果上次写到一半进程被杀（cls 已是本应用、pkg 还是原桌面），
     * 不能把这个半成品当成「原值」存进 prefs —— 否则退出时还原出一个不存在的组件，
     * HOME 键直接失效。判据是「cls 是不是本应用的 MainActivity」，不是品牌。
     */
    fun applyIfNeeded(ctx: Context): Boolean {
        if (!isSupported()) return false
        val pkg = ctx.packageName
        val cls = MainActivity::class.java.name
        val curPkg = getProp(PROP_PKG)
        if (curPkg.isEmpty()) return false
        val curCls = getProp(PROP_CLS)
        if (curPkg == pkg && curCls == cls) return true

        val sp = App.prefs
        val savedFor = sp.getString(KEY_SAVED_FOR, "").orEmpty()
        val savedPkg = sp.getString(KEY_ORIG_PKG, "").orEmpty()
        val savedCls = sp.getString(KEY_ORIG_CLS, "").orEmpty()

        // 残留状态（任一字段已经是本应用）：pkg 是本应用但 cls 不对，
        // 或 pkg 还是原桌面但 cls 已是本应用的 MainActivity（cls 先写、进程半路被杀）。
        val ownLeftover = curPkg == pkg || curCls == cls
        val hasSaved = savedFor == pkg && savedPkg.isNotEmpty()

        // 只有「确认是第三方原值」时才记录原值；残留恢复时沿用之前存好的原值
        if (!ownLeftover) {
            sp.edit()
                .putString(KEY_ORIG_PKG, curPkg)
                .putString(KEY_ORIG_CLS, curCls)
                .putString(KEY_SAVED_FOR, pkg)
                .commit()
        }

        // 先写 cls 再写 pkg（顺序与原提交实机验证一致）；任何一步读回不一致就回滚
        setProp(PROP_CLS, cls)
        setProp(PROP_PKG, pkg)
        val ok = getProp(PROP_PKG) == pkg && getProp(PROP_CLS) == cls
        if (ok) {
            Log.i(TAG, "home redirect applied: $pkg/$cls (was $curPkg/$curCls)")
            return true
        }

        // 回滚：有可信原值就回原值；残留且没存过原值时不瞎写，只留日志
        if (ownLeftover && !hasSaved) {
            Log.i(TAG, "home redirect failed and no saved original to roll back to")
        } else {
            val backPkg = if (ownLeftover) savedPkg else curPkg
            val backCls = if (ownLeftover) savedCls else curCls
            if (backCls.isNotEmpty()) setProp(PROP_CLS, backCls)
            if (backPkg.isNotEmpty()) setProp(PROP_PKG, backPkg)
        }
        Log.i(TAG, "home redirect unsupported, rolled back (want $pkg/$cls, read ${getProp(PROP_PKG)}/${getProp(PROP_CLS)})")
        return false
    }

    /** 退出儿童桌面 / 临时放行时，把固件主屏属性还原成进来之前的值 */
    fun restore(ctx: Context) {
        if (!isSupported()) return
        val sp = App.prefs
        if (sp.getString(KEY_SAVED_FOR, "").orEmpty() != ctx.packageName) return
        val origPkg = sp.getString(KEY_ORIG_PKG, "").orEmpty()
        val origCls = sp.getString(KEY_ORIG_CLS, "").orEmpty()
        val curPkg = getProp(PROP_PKG)
        val curCls = getProp(PROP_CLS)
        if (origPkg.isEmpty()) return
        // 正常情况 pkg 指向本应用；如果是「cls 已写成我们的、pkg 还没写」的残留，也要把 cls 改回去
        val ours = curPkg == ctx.packageName ||
            (curPkg.isNotEmpty() && curCls == MainActivity::class.java.name)
        if (!ours) return
        if (origCls.isNotEmpty()) setProp(PROP_CLS, origCls)
        setProp(PROP_PKG, origPkg)
        val ok = getProp(PROP_PKG) == origPkg &&
            (origCls.isEmpty() || getProp(PROP_CLS) == origCls)
        Log.i(TAG, "home redirect restored: $origPkg/$origCls ok=$ok")
        // 只有确认还原成功才清掉存档；失败了留着下次再试
        if (ok) {
            sp.edit()
                .remove(KEY_ORIG_PKG)
                .remove(KEY_ORIG_CLS)
                .remove(KEY_SAVED_FOR)
                .commit()
        }
    }
}
