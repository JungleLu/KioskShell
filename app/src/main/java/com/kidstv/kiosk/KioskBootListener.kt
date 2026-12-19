package com.kidstv.kiosk

import android.service.notification.NotificationListenerService
import android.util.Log

/**
 * 开机唤醒通道（能力探测式补位）。
 *
 * 部分固件用自己的进程白名单拦第三方开机广播（实测创维/酷开 Android 8：
 * `W/BroadcastQueue: Unable to launch app ... process is bad`，日志里有 `inProcWhiteList`），
 * `BootReceiver` 根本收不到广播，进程也不会被拉起。
 * 系统在开机后会绑定已启用的通知监听服务，这条路径不受广播限制
 * （同类做法见 Aerial TV 在乐视固件上的 RevivalListener）。
 *
 * 这里**不读任何通知内容**，只在 onListenerConnected 里做和 BootReceiver 一样的事：
 * 拉起计时服务 + 补写固件主屏属性（能力探测不通过则什么也不做）。
 * 需要在电脑上放行一次（已有其它监听器时用冒号在当前值后面追加，不要覆盖别人的）：
 *   adb shell settings put secure enabled_notification_listeners com.kidstv.kiosk/com.kidstv.kiosk.KioskBootListener
 *
 * 注意：实测创维 7S715_G32P 的系统不绑第三方通知监听，这条通道在该机无效，
 * 只留给会绑监听的固件；系统不绑时它不产生任何开销。
 */
class KioskBootListener : NotificationListenerService() {

    override fun onListenerConnected() {
        super.onListenerConnected()
        Log.i("KioskFw", "listener connected")
        try {
            if (!Config.locked) return
            GuardService.start(this)
            if (Config.kioskMode) FirmwareHome.applyIfNeeded(this)
        } catch (e: Exception) {
        }
    }
}
