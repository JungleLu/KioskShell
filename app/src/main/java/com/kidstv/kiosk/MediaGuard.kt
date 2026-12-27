package com.kidstv.kiosk

import android.content.Context
import android.media.AudioAttributes
import android.media.AudioFocusRequest
import android.media.AudioManager
import android.os.Build
import android.util.Log

/**
 * 锁屏期间管住底下播放器的声音（v1.43）。
 *
 * 锁屏页是「半透明」活动（themes.xml 的 Theme.Kiosk.Lock）：系统不会 stop 下面的播放器，
 * 解锁后画面才不会黑。代价是播放器只收到 onPause，不一定会停。分三层：
 *  1. 播放器自己在 onPause 里停 —— 多数播放器是这样；
 *  2. 这里申请 AUDIOFOCUS_GAIN_TRANSIENT —— 理会音频焦点的播放器会暂停，
 *     解锁归还焦点时自动续播。也有播放器不理焦点、只在 onPause 里停
 *     （实测 Ghosten 的 Media 3 内核就是这样），这一层对它们是空操作，所以第 1 层才是主力。
 *     注意和 [Voice] 的 MAY_DUCK 不同：那边只想压低对方音量、不想打断；
 *     这边要的就是休息期间真的停，而且要能自动续播；
 *  3. 两层都不理会的播放器（几秒后声音还在响），由 LockActivity 兜底：把儿童桌面拉到前面，
 *     让它被系统 stop —— 退回 v1.42 及以前的行为。
 *
 * **不动系统音量**：那既越权，家长也可能就是故意调低的（见 docs/guide.md 已知问题）。
 */
object MediaGuard {

    private const val TAG = "KioskLock"

    /** 借"失去焦点"让播放器停，自己不用响应焦点变化 */
    private val listener = AudioManager.OnAudioFocusChangeListener { }

    private val attrs: AudioAttributes = AudioAttributes.Builder()
        .setUsage(AudioAttributes.USAGE_MEDIA)
        .setContentType(AudioAttributes.CONTENT_TYPE_MOVIE)
        .build()

    private var request: AudioFocusRequest? = null
    private var held = false

    /**
     * 锁屏页在前台期间占住音频焦点。重复调用无副作用。
     * 进程被杀时系统自动收回，不需要落盘。
     */
    fun hold(ctx: Context) {
        if (held) return
        val am = am(ctx) ?: return
        try {
            val result = if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
                val req = AudioFocusRequest
                    .Builder(AudioManager.AUDIOFOCUS_GAIN_TRANSIENT)
                    .setAudioAttributes(attrs)
                    .setWillPauseWhenDucked(true)
                    .setOnAudioFocusChangeListener(listener)
                    .build()
                request = req
                am.requestAudioFocus(req)
            } else {
                @Suppress("DEPRECATION")
                am.requestAudioFocus(
                    listener,
                    AudioManager.STREAM_MUSIC,
                    AudioManager.AUDIOFOCUS_GAIN_TRANSIENT
                )
            }
            // DELIVERY 延后（AUDIOFOCUS_REQUEST_DELAYED）也算拿到，别重复申请
            held = result != AudioManager.AUDIOFOCUS_REQUEST_FAILED
            Log.i(TAG, "audio focus hold result=$result")
        } catch (e: Exception) {
            Log.i(TAG, "audio focus hold failed: $e")
        }
    }

    /** 归还音频焦点。之前因它暂停的播放器会收到 GAIN，自己续播 */
    fun release() {
        if (!held) return
        held = false
        val am = am(App.instance) ?: return
        try {
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
                request?.let { am.abandonAudioFocusRequest(it) }
            } else {
                @Suppress("DEPRECATION")
                am.abandonAudioFocus(listener)
            }
        } catch (e: Exception) {
            Log.i(TAG, "audio focus release failed: $e")
        }
        request = null
    }

    /** 底下还有没有人在出声（只看媒体流，不区分是哪个应用） */
    fun audible(ctx: Context): Boolean {
        val am = am(ctx) ?: return false
        return try {
            am.isMusicActive
        } catch (e: Exception) {
            false
        }
    }

    private fun am(ctx: Context): AudioManager? =
        ctx.applicationContext.getSystemService(Context.AUDIO_SERVICE) as? AudioManager
}
