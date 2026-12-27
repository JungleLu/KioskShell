/*! KuroCat 2D cat engine — Copyright (c) 2026 KuroCat Contributors, MIT License.
 *  From https://github.com/qianyiai/KuroCat (v5.1.9), bundled unmodified except for two Vite-only
 *  asset idioms stubbed out (audio/image URLs). License text: kurocat-engine.LICENSE.txt */
var KuroCat = (() => {
  var __create = Object.create;
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __getProtoOf = Object.getPrototypeOf;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
  var __commonJS = (cb, mod) => function __require() {
    return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
  };
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
    // If the importer is in node compatibility mode or this is not an ESM
    // file that has been converted to a CommonJS file using a Babel-
    // compatible transform (i.e. "__esModule" has not been set), then set
    // "default" to the CommonJS "module.exports" for node compatibility.
    isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
    mod
  ));
  var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);
  var __publicField = (obj, key, value) => __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);

  // ../../../projects/DadaKitty-src/locales/zh-CN.json
  var require_zh_CN = __commonJS({
    "../../../projects/DadaKitty-src/locales/zh-CN.json"(exports, module) {
      module.exports = {
        _version: 1,
        meta: {
          name: "\u7B80\u4F53\u4E2D\u6587",
          code: "zh-CN"
        },
        menu: {
          header: "\u{1F408}\u200D\u2B1B DadaKitty \u5C0F\u9ED1\u732B",
          close_title: "\u5173\u95ED\u83DC\u5355 (Esc)",
          tab_appearance: "\u{1F431} \u5916\u89C2\u4E0E\u4E92\u52A8",
          tab_system: "\u2699\uFE0F \u952E\u76D8\xB7OBS\xB7\u7CFB\u7EDF",
          tab_looks: "\u5916\u89C2",
          tab_interact: "\u4E92\u52A8",
          tab_sys: "\u7CFB\u7EDF",
          section_breed: "\u89D2\u8272\u5916\u89C2",
          breed_mcp_title: "\u652F\u6301\u901A\u8FC7 MCP \u8BA9 AI \u5B9A\u5236\u4E13\u5C5E\u5916\u89C2",
          breed_collapse_title: "\u5C55\u5F00 / \u6298\u53E0\u89D2\u8272\u5217\u8868",
          section_style: "\u88C5\u626E\u4E0E\u753B\u9762",
          render_mode_short: "\u6E32\u67D3\u6A21\u5F0F",
          render_3d_short: "3D \u7ACB\u4F53",
          render_2d_short: "2D \u7ECF\u5178",
          collar_short: "\u9879\u5708\u94C3\u94DB",
          headphone_short: "\u7535\u7ADE\u8033\u673A",
          headphone_auto_short: "\u81EA\u52A8",
          headphone_on_short: "\u5E38\u6234",
          tablet_short: "\u6570\u4F4D\u677F",
          tablet_auto_short: "\u81EA\u52A8",
          tablet_mouse_short: "\u9F20\u6807",
          tablet_on_short: "\u5E38\u5F00",
          gamepad_short: "\u6E38\u620F\u624B\u67C4",
          gamepad_auto_short: "\u81EA\u52A8",
          gamepad_off_short: "\u5173\u95ED",
          gamepad_on_short: "\u5E38\u5F00",
          section_keyboard: "\u952E\u76D8\u4E0E\u5C3E\u5DF4",
          section_kb_only: "\u952E\u76D8\u8BBE\u7F6E",
          section_peripherals_tail: "\u5916\u8BBE\u4E0E\u5C3E\u5DF4",
          section_toggle_title: "\u5C55\u5F00 / \u6298\u53E0",
          kb_layout_short: "\u952E\u76D8\u914D\u5217",
          kb_orient_short: "\u671D\u5411\u89C6\u89D2",
          kb_65_short: "65%",
          kb_98_short: "98 \u952E",
          kb_108_short: "108 \u952E",
          section_companion: "\u966A\u4F34\u4E0E\u9632\u8BEF\u89E6",
          section_emotions: "\u8868\u60C5\u4E92\u52A8",
          emotions_obs_title: "\u684C\u9762\u732B\u4E0E OBS / \u76F4\u64AD\u7A97\u5B9E\u65F6\u540C\u6B65",
          emotion_happy: "\u5F00\u5FC3",
          emotion_angry: "\u751F\u6C14",
          emotion_boop: "\u6233\u9F3B",
          emotion_chin: "\u7231\u5FC3",
          emotion_dizzy: "\u6643\u6655",
          emotion_sleep: "\u778C\u7761",
          toggle_emotion_hotkeys: "\u8868\u60C5\u5FEB\u6377\u952E",
          obs_sync_hint: "\u684C\u9762\u64B8\u732B/\u6233\u732B\u4E0E\u8868\u60C5\u5FEB\u6377\u952E\u5747\u540C\u6B65\u81F3 OBS",
          toggle_lock_short: "\u9F20\u6807\u7A7F\u900F\u9501\u5B9A",
          section_general: "\u5E38\u89C4\u8BBE\u7F6E",
          fps_short: "\u5E27\u7387\u4E0A\u9650",
          lang_short: "\u754C\u9762\u8BED\u8A00",
          reset_pos_short: "\u91CD\u7F6E\u4F4D\u7F6E",
          desktop_shortcut_short: "\u684C\u9762\u56FE\u6807",
          admin_restart: "\u4EE5\u7BA1\u7406\u5458\u8EAB\u4EFD\u91CD\u542F\uFF08\u6355\u83B7\u6E38\u620F\u952E\u9F20\uFF09",
          admin_ready: "\u2713 \u5DF2\u7BA1\u7406\u5458\u8FD0\u884C\uFF08\u6E38\u620F\u952E\u9F20\u5C31\u7EEA\uFF09",
          admin_pill: "\u6355\u83B7\u6E38\u620F",
          admin_pill_ready: "\u6E38\u620F\u5C31\u7EEA",
          mac_input_diag: "\u8F93\u5165\u76D1\u63A7\u8BCA\u65AD\uFF08\u4FEE\u590D\u6309\u952E\u65E0\u54CD\u5E94\uFF09",
          wayland_input_hint: "Wayland \u5168\u5C40\u952E\u9F20\u6388\u6743\uFF08\u590D\u5236\u547D\u4EE4\u5E76\u6CE8\u9500\u91CD\u767B\uFF09",
          section_mcp: "AI \u4EFB\u52A1\u8054\u52A8 & MCP",
          section_obs: "OBS \u900F\u660E\u76F4\u64AD\u6E90",
          copy_obs_short: "\u590D\u5236\u900F\u660E\u6E90\u5730\u5740",
          breed_label: "\u89D2\u8272\u5916\u89C2\uFF08\u652F\u6301 MCP \u5B9A\u5236\uFF09",
          render_mode_label: "\u89C6\u89C9\u6A21\u5F0F\uFF08\u53EF\u9009 3D / 2D\uFF09",
          render_3d: "\u2728 3D \u7ACB\u4F53",
          render_3d_title: "Three.js \u771F 3D \u4F53\u79EF\u5149\u5F71\u624B\u529E",
          render_2d: "\u{1F3A8} 2D \u7ECF\u5178",
          render_2d_title: "\u7ECF\u5178 2D \u77E2\u91CF\u624B\u7ED8\uFF0C\u6781\u7B80\u7701\u7535",
          collar_label: "3D \u9879\u5708\u94C3\u94DB",
          collar_none: "\u65E0",
          collar_red: "\u7EA2",
          collar_blue: "\u84DD",
          collar_pink: "\u7C89",
          collar_green: "\u7EFF",
          headphone_label: "\u7535\u7ADE\u8033\u673A",
          headphone_off: "\u5173\u95ED",
          headphone_auto: "\u{1F3AE} \u6E38\u620F\u81EA\u52A8",
          headphone_on: "\u{1F3A7} \u5E38\u6234",
          eye_gaze_short: "\u773C\u795E\u8DDF\u968F",
          eye_gaze_screen: "\u81EA\u7136\u5C45\u4E2D",
          eye_gaze_window: "\u76F4\u89C6\u9F20\u6807",
          eye_gaze_screen_title: "\u4EE5\u5C4F\u5E55\u4E2D\u5FC3\u4E3A\u57FA\u51C6\u8DDF\u968F\u9F20\u6807\uFF0C\u653E\u89D2\u843D\u4E0D\u7FFB\u767D\u773C\uFF1B\u9F20\u6807\u9760\u8FD1\u5C0F\u732B\u65F6\u81EA\u52A8\u5BF9\u89C6",
          eye_gaze_window_title: "\u4EE5\u5C0F\u732B\u81EA\u8EAB\u4E3A\u8D77\u70B9\u76F4\u89C6\u9F20\u6807\u5B9E\u9645\u65B9\u4F4D\uFF08\u539F\u7248\u7CBE\u51C6\u8FFD\u8E2A\uFF0C\u9002\u5408\u653E\u5C4F\u5E55\u5C45\u4E2D\uFF09",
          toggle_privacy: "\u8F93\u5BC6\u7801\u81EA\u52A8\u95ED\u773C\u9632\u5077\u7AA5",
          toggle_bubbles: "\u60AC\u6D6E\u6309\u952E\u6C14\u6CE1",
          toggle_lock_windows: "\u9501\u5B9A\u9F20\u6807\u7A7F\u900F\uFF08Alt \u89E3\u9501\uFF09",
          toggle_lock_macos: "\u9501\u5B9A\u9F20\u6807\u7A7F\u900F\uFF08Option \u89E3\u9501\uFF09",
          hover_fade_short: "\u906E\u6321\u900F\u89C6",
          hover_fade_off: "\u5173\u95ED",
          hover_fade_off_title: "\u5173\u95ED\u9F20\u6807\u79FB\u4E0A\u53D8\u900F\u660E",
          hover_fade_ctrl_windows: "\u6309 Ctrl",
          hover_fade_ctrl_macos: "\u6309 \u2303",
          hover_fade_ctrl_title_windows: "\u6309\u4F4F Ctrl \u5E76\u5C06\u9F20\u6807\u79FB\u5230\u732B\u54AA\u4E0A\u81EA\u52A8\u53D8\u900F\u660E\u4E14\u4E34\u65F6\u7A7F\u900F\uFF1B\u5E73\u65F6\u5DE6\u53F3\u952E\u6B63\u5E38\u4E92\u52A8",
          hover_fade_ctrl_title_macos: "\u6309\u4F4F \u2303 Control \u5E76\u5C06\u9F20\u6807\u79FB\u5230\u732B\u54AA\u4E0A\u81EA\u52A8\u53D8\u900F\u660E\u4E14\u4E34\u65F6\u7A7F\u900F\uFF1B\u5E73\u65F6\u5DE6\u53F3\u952E\u6B63\u5E38\u4E92\u52A8",
          hover_fade_locked: "\u9501\u5B9A\u81EA\u52A8",
          hover_fade_locked_title_windows: "\u5F00\u542F\u9F20\u6807\u7A7F\u900F\u9501\u5B9A\u65F6\u79FB\u4E0A\u81EA\u52A8\u53D8\u900F\u660E\uFF08\u6309\u4F4F Alt \u6062\u590D\u5E76\u4EA4\u4E92\uFF09\uFF1B\u672A\u9501\u5B9A\u65F6\u4ECD\u652F\u6301\u6309\u4F4F Ctrl \u900F\u89C6",
          hover_fade_locked_title_macos: "\u5F00\u542F\u9F20\u6807\u7A7F\u900F\u9501\u5B9A\u65F6\u79FB\u4E0A\u81EA\u52A8\u53D8\u900F\u660E\uFF08\u6309\u4F4F Option \u6062\u590D\u5E76\u4EA4\u4E92\uFF09\uFF1B\u672A\u9501\u5B9A\u65F6\u4ECD\u652F\u6301\u6309\u4F4F \u2303 Control \u900F\u89C6",
          toggle_sound: "\u6478\u5934\u547C\u565C\u58F0",
          toggle_idle_purr: "\u5F85\u673A\u8E29\u5976\u547C\u565C\u58F0",
          toggle_typing_sound: "\u6253\u5B57\u952E\u9F20\u97F3\u6548",
          toggle_switch_animation: "\u89D2\u8272\u5207\u6362",
          volume_label: "\u58F0\u97F3\u97F3\u91CF",
          volume_reset_title: "\u70B9\u51FB\u590D\u4F4D 100%",
          mute_toggle: "\u9759\u97F3",
          mute_title: "\u9759\u97F3 / \u53D6\u6D88\u9759\u97F3",
          muted_short: "\u5DF2\u9759\u97F3",
          toggle_top: "\u59CB\u7EC8\u7F6E\u9876\u663E\u793A",
          toggle_yield_fullscreen: "\u5168\u5C4F\u770B\u89C6\u9891/\u6E38\u620F\u81EA\u52A8\u9000\u8BA9",
          toggle_autostart: "\u5F00\u673A\u81EA\u52A8\u542F\u52A8",
          toggle_autostart_admin: "\u4EE5\u7BA1\u7406\u5458\u8EAB\u4EFD\u81EA\u542F",
          toggle_autostart_admin_title: "\u4EC5\u8BBE\u7F6E\u65F6\u9700\u4E00\u6B21 UAC \u6388\u6743\uFF0C\u4E4B\u540E\u5F00\u673A\u514D\u5F39\u7A97\u9759\u9ED8\u63D0\u6743\uFF08\u9002\u5408\u957F\u671F\u6E38\u620F\uFF09",
          pause_hotkey_label: "\u6682\u505C/\u6062\u590D\u5FEB\u6377\u952E",
          pause_hotkey_title: "\u70B9\u51FB\u540E\u6309\u4E0B\u7EC4\u5408\u952E\u81EA\u5B9A\u4E49\uFF08\u5168\u5C40\u6682\u505C\u76D1\u542C\u5E76\u9690\u85CF\uFF0C\u518D\u6309\u6062\u590D\uFF1BEsc \u53D6\u6D88\uFF09",
          pause_hotkey_recording: "\u8BF7\u6309\u4E0B\u5FEB\u6377\u952E\u2026",
          pause_hotkey_unset: "\u672A\u8BBE\u7F6E",
          pause_hotkey_clear: "\u6E05\u9664\u5FEB\u6377\u952E",
          pause_hotkey_conflict: "\u26A0 \u8BE5\u5FEB\u6377\u952E\u5DF2\u88AB\u5176\u4ED6\u8F6F\u4EF6\u5360\u7528\uFF0C\u8BF7\u6362\u4E00\u4E2A\u7EC4\u5408",
          kb_label: "\u952E\u76D8\u914D\u5217\u4E0E\u65B9\u5411",
          kb_65: "65% \u7D27\u51D1",
          kb_98: "98 \u7D27\u51D1\u5C0F\u952E\u76D8",
          kb_108: "108 \u5168\u5C3A\u5BF8",
          kb_macbook: "MacBook",
          kb_finish: "MacBook \u914D\u8272",
          kb_black: "\u6DF1\u7A7A\u9ED1",
          kb_white: "\u94F6\u767D\u8272",
          pointer: "\u6307\u70B9\u8BBE\u5907",
          mouse: "\u9F20\u6807",
          trackpad: "\u89E6\u63A7\u677F",
          pad_unavailable: "\u89E6\u70B9\u6682\u4E0D\u53EF\u7528\uFF0C\u4ECD\u53EF\u663E\u793A\u70B9\u51FB\u53CD\u9988\u3002",
          kb_cat: "\u9762\u5411\u732B\u54AA",
          kb_viewer: "\u9762\u5411\u89C2\u4F17",
          tail_label: "\u5C3E\u5DF4\u62CD\u952E\u6A21\u5F0F",
          tail_smart: "\u667A\u80FD",
          tail_custom: "\u81EA\u5B9A\u4E49",
          tail_edge: "\u8FB9\u7F18",
          tail_off: "\u5173\u95ED",
          tail_badge_smart: "\u667A\u80FD\u7B2C\u4E09\u53EA\u624B",
          tail_badge_custom: "\u4EC5\u62CD\u81EA\u5B9A\u4E49\u952E",
          tail_badge_edge: "\u8FD1\u5C3E\u8FB9\u7F18\u533A",
          tail_badge_off: "\u4EC5\u6446\u52A8\u4E0D\u62CD\u952E",
          tail_pick_btn: "\u{1F43E} \u5728\u952E\u76D8\u4E0A\u70B9\u9009\u5C3E\u5DF4\u6309\u952E",
          tail_keys_count: "{count} \u952E",
          scale_label: "\u5C3A\u5BF8\u7F29\u653E",
          scale_reset_title: "\u70B9\u51FB\u590D\u4F4D 100%",
          opacity_label: "\u4E0D\u900F\u660E\u5EA6",
          opacity_reset_title: "\u70B9\u51FB\u590D\u4F4D 100%",
          perf_lang_label: "\u5E27\u7387\u4E0A\u9650\u4E0E\u754C\u9762\u8BED\u8A00",
          fps_auto: "\u81EA\u52A8",
          fps_60: "60 \u5E27",
          fps_eco: "30 \u5E27",
          fps_auto_title: "\u65E5\u5E38 60 FPS\uFF0C\u6E38\u620F\u6216 CAD/\u8BBE\u8BA1\u8F6F\u4EF6\u524D\u53F0\u81EA\u52A8\u7701\u7535 30 FPS",
          fps_60_title: "\u59CB\u7EC8\u4FDD\u6301 60 FPS\uFF0C\u4E0D\u56E0\u6E38\u620F\u6216 CAD/\u8BBE\u8BA1\u8F6F\u4EF6\u81EA\u52A8\u964D\u5E27",
          fps_eco_title: "\u59CB\u7EC8\u4FDD\u6301 30 FPS \u7701\u7535\u6A21\u5F0F",
          lang_auto: "\u8DDF\u968F\u7CFB\u7EDF",
          toggle_obs: "\u5F00\u542F OBS \u900F\u660E\u76F4\u64AD\u6E90",
          copy_obs: "\u590D\u5236 OBS \u900F\u660E\u6E90\u5730\u5740",
          obs_hint: "\u514D\u62A0\u50CF",
          obs_hide_pet: "\u4EC5 OBS \u663E\u793A\uFF08\u9690\u85CF\u684C\u9762\u732B\uFF09",
          obs_eye_anchor_label: "\u753B\u9762\u4F4D\u7F6E",
          obs_eye_anchor_title: "\u6309\u732B\u54AA\u5728 OBS / \u76F4\u64AD\u753B\u9762\u4E2D\u7684\u6446\u653E\u4F4D\u7F6E\u8C03\u6574\u89C6\u7EBF\u65B9\u5411\uFF08\u4E5F\u53EF\u5728 OBS \u5730\u5740\u9644\u52A0 ?anchor=bottom-left\uFF09",
          obs_eye_anchor_center: "\u5C45\u4E2D\u5BF9\u79F0",
          obs_eye_anchor_bottom_left: "\u5DE6\u4E0B\u89D2",
          obs_eye_anchor_bottom_right: "\u53F3\u4E0B\u89D2",
          obs_eye_anchor_top_left: "\u5DE6\u4E0A\u89D2",
          obs_eye_anchor_top_right: "\u53F3\u4E0A\u89D2",
          obs_eye_anchor_left: "\u5DE6\u4FA7\u5C45\u4E2D",
          obs_eye_anchor_right: "\u53F3\u4FA7\u5C45\u4E2D",
          section_live: "\u76F4\u64AD\u4F34\u4FA3\u6355\u83B7\u7A97",
          live_chroma_label: "\u5E55\u5E03\u989C\u8272",
          live_chroma_blue: "\u84DD\u5E55",
          live_chroma_green: "\u7EFF\u5E55",
          live_chroma_magenta: "\u54C1\u7EA2",
          live_hide_pet: "\u4EC5\u76F4\u64AD\u663E\u793A\uFF08\u9690\u85CF\u684C\u9762\u732B\uFF09",
          live_guide_hint: "\u7A97\u53E3\u6355\u83B7\u9009 DadaKitty Live \u2192 \u5F00\u7EFF\u5E55\u62A0\u56FE",
          toggle_mcp: "\u5F00\u542F MCP \u6269\u5C55",
          copy_mcp: "\u590D\u5236 MCP \u914D\u7F6E",
          mcp_hint: "AI \u634F\u732B",
          copy_hooks: "\u540C\u6B65 AI \u4EFB\u52A1\u72B6\u6001",
          hooks_hint: "\u5199\u4EE3\u7801\u63D0\u9192",
          mcp_guide_hint: "\u590D\u5236\u63D0\u793A\u8BCD\u53D1\u7ED9 AI\uFF0C\u684C\u9762\u5B9E\u65F6\u663E\u793A\u4EFB\u52A1\u72B6\u6001\u4E0E\u5B8C\u6210\u63D0\u9192",
          copied_hint: "\u5DF2\u590D\u5236 \u2713",
          created_hint: "\u5DF2\u521B\u5EFA \u2713",
          desktop_shortcut: "\u521B\u5EFA\u684C\u9762\u56FE\u6807",
          reset_pos: "\u91CD\u7F6E\u4F4D\u7F6E\u5230\u53F3\u4E0B\u89D2",
          check_update: "\u68C0\u67E5\u66F4\u65B0 v{ver}",
          update_ready: "\u5347\u7EA7 v{ver}",
          checking_short: "\u68C0\u6D4B\u4E2D...",
          quit: "\u9000\u51FA",
          section_treat: "\u6295\u5582\u732B\u6761",
          treat_feed_btn: "\u{1F41F} \u5582\u4E00\u6839\u732B\u6761",
          treat_feeding_btn: "\u270B \u6B63\u5728\u6295\u5582\u4E2D",
          treat_fed_count: "\u5DF2\u5582 {count} \u6839",
          treat_flavor_tuna: "\u91D1\u67AA\u9C7C",
          treat_flavor_chicken: "\u9C9C\u9E21\u8089",
          treat_flavor_salmon: "\u4E09\u6587\u9C7C",
          treat_flavor_bonito: "\u6D77\u76D0\u9CA3\u9C7C",
          nametag_short: "\u5C0F\u9C7C\u732B\u724C",
          nametag_placeholder: "\u8F93\u5165\u732B\u54AA\u540D\u5B57\u2026",
          nametag_clear_title: "\u6E05\u9664\u732B\u724C\u540D\u5B57",
          nametag_material_short: "\u9C7C\u724C\u8D28\u611F",
          pet_hidden_banner: "\u5C0F\u732B\u5DF2\u9690\u85CF",
          pet_paused_banner: "\u5DF2\u6682\u505C\u76D1\u542C\u5E76\u9690\u85CF",
          show_pet_btn: "\u663E\u793A\u5C0F\u732B",
          resume_pet_btn: "\u6062\u590D\u76D1\u542C",
          toggle_pet_visible: "\u663E\u793A\u684C\u9762\u5C0F\u732B",
          toggle_pause_guard: "\u6682\u505C\u76D1\u542C\u5E76\u9690\u85CF\uFF08\u9632\u53CD\u4F5C\u5F0A\uFF09",
          display_short: "\u663E\u793A\u5C4F\u5E55",
          display_free: "\u81EA\u7531\u6446\u653E",
          display_primary: "\u4E3B\u663E\u793A\u5668",
          display_nth: "\u663E\u793A\u5668 {n}",
          tagmat_silver: "\u62C9\u4E1D\u949B\u94F6",
          tagmat_gold: "\u9999\u69DF\u96FE\u91D1",
          tagmat_rose: "\u73AB\u7470\u91D1",
          tagmat_cobalt: "\u5B9D\u77F3\u84DD",
          tagmat_obsidian: "\u9ED1\u949B",
          tagmat_cream: "\u5976\u6CB9\u6EF4\u80F6",
          tagmat_crimson: "\u6731\u7802\u70E4\u6F06",
          crown_label: "\u9EC4\u91D1\u7687\u51A0",
          gold_rod_label: "\u2728 \u9EC4\u91D1\u9C7C\u7AFF",
          gold_rod_tip: "\u63A7\u7AFF\u6D6E\u6807\u6761\u66F4\u5927\uFF0C\u9493\u6240\u6709\u9C7C\u66F4\u8F7B\u677E",
          dafeiyu_fishing_note: "\u{1F433} \u5927\u80A5\u9C7C\u5DF2\u652F\u6301 2D \u9493\u9C7C\uFF08\u732B\u6761\u4EC5\u732B\u54AA\u53EF\u6295\u5582\uFF09",
          dafeiyu_fishing_note_crown: "\u{1F433} \u5927\u80A5\u9C7C\u5DF2\u652F\u6301 2D \u9493\u9C7C\u4E0E\u9EC4\u91D1\u7687\u51A0\uFF08\u732B\u6761\u4EC5\u732B\u54AA\u53EF\u6295\u5582\uFF09",
          section_fishing: "\u{1F3A3} \u6478\u9C7C\u9493\u9C7C",
          fishing_casts_unlimited: "\u221E \u65E0\u9650\u6D4B\u8BD5",
          fishing_casts_left: "\u5269\u4F59 {count} \u6B21",
          fishing_typing_toggle: "\u2328\uFE0F {keys}\u6309\u952E=1\u6B21\u9493\u9C7C",
          fishing_typing_progress: "\u6309\u952E\u8FDB\u5EA6 {progress} / {total} \u6B21",
          fishing_typing_privacy: "\u8F93\u5BC6\u7801\u4E0D\u8BA1\u6570",
          fishing_start_btn: "\u{1F3A3} \u5F00\u59CB\u9493\u9C7C",
          fishing_stop_btn: "\u23F9\uFE0F \u9000\u51FA\u9493\u9C7C",
          fishing_play_mode: "\u73A9\u6CD5\u6A21\u5F0F",
          fishing_play_companion: "\u{1F43E} \u4F34\u968F",
          fishing_play_manual: "\u{1F3A3} \u624B\u9493",
          fishing_reel_mode: "\u62C9\u7AFF\u65B9\u5F0F",
          fishing_reel_bar: "\u{1F3A3} \u6D6E\u6761\u63A7\u7AFF",
          fishing_reel_wheel: "\u{1F5B1}\uFE0F \u6EDA\u8F6E\u6CC4\u529B",
          fishing_dex_drumstick: "\u{1F357} \u9E21\u817F \xD7{count}",
          fishing_dex_salmon: "\u{1F363} \u4E09\u6587\u9C7C \xD7{count}",
          fishing_dex_lobster: "\u{1F99E} \u9F99\u867E \xD7{count}",
          fishing_dex_crown_rod: "\u{1F451} \u7687\u51A0 \xB7 \u2728\u91D1\u7AFF",
          fishing_dex_crown_owned: "\u{1F451} \u5DF2\u83B7\u5F97",
          fishing_dex_crown_rod_tip: "\u5DF2\u89E3\u9501\u9EC4\u91D1\u9C7C\u7AFF\uFF1A\u62C9\u6746\u6D6E\u6807\u6761\u66F4\u5927\uFF0C\u9493\u6240\u6709\u9C7C\u66F4\u8F7B\u677E\uFF01",
          section_treat_feed: "\u{1F356} \u6295\u5582\u732B\u6761",
          treat_flavor_lobster: "\u9C9C\u9F99\u867E",
          treat_feed_action: "\u{1F356} \u5582\u4E00\u6839\u732B\u6761",
          treat_feed_empty: "\u6682\u65E0\u732B\u6761 \xB7 \u53BB\u9493\u9C7C\u5427",
          section_audio: "\u58F0\u97F3\u4E0E\u97F3\u6548",
          section_companion_privacy: "\u966A\u4F34\u4E0E\u9690\u79C1",
          summary_privacy_on: "\u9632\u5077\u7AA5\u5F00",
          summary_privacy_off: "\u9632\u5077\u7AA5\u5173",
          section_display: "\u7A97\u53E3\u4E0E\u663E\u793A",
          section_startup: "\u81EA\u542F\u4E0E\u9632\u53CD\u4F5C\u5F0A",
          summary_startup_paused: "\u5DF2\u6682\u505C",
          summary_startup_admin: "\u7BA1\u7406\u5458\u81EA\u542F",
          summary_startup_auto: "\u5F00\u673A\u81EA\u542F",
          summary_startup_manual: "\u624B\u52A8\u542F\u52A8",
          update_retry: "\u26A0 \u91CD\u8BD5",
          author_label: "\u4F5C\u8005\uFF1A\u8001\u9646\u8BF4",
          switch_animation_toggle: "\u89D2\u8272\u5207\u6362",
          emotion_ears: "\u8033\u6735",
          emotion_paws: "\u722A\u5B50",
          emotion_belly: "\u809A\u5B50"
        },
        privacy: {
          keys_hidden: "\u{1F512} \u5BC6\u7801\u8F93\u5165\u4E2D \xB7 \u5DF2\u9690\u85CF\u6309\u952E",
          keys_hidden_dafeiyu: "\u{1F512} \u975E\u793C\u52FF\u89C6 \xB7 \u5DF2\u9690\u85CF\u6309\u952E"
        },
        breeds: {
          black: "\u7ECF\u5178\u5C0F\u9ED1\u732B",
          ragdoll: "\u6696\u5976\u8336\u5E03\u5076\u732B",
          "orange-tabby": "\u5927\u6A58\u732B",
          calico: "\u4E09\u82B1\u732B",
          tuxedo: "\u5976\u725B\u732B",
          siamese: "\u66B9\u7F57\u732B",
          dafeiyu: "\u{1F433} \u5927\u80A5\u9C7C"
        },
        toast: {
          checking: "\u{1F50D} \u6B63\u5728\u68C0\u67E5\u65B0\u7248\u672C...",
          available: "\u53D1\u73B0\u65B0\u7248\u672C v{ver}",
          up_to_date: "\u5DF2\u662F\u6700\u65B0\u7248\u672C v{ver}",
          btn_install: "\u7ACB\u5373\u66F4\u65B0",
          btn_open: "\u6253\u5F00\u53D1\u5E03\u9875",
          btn_unlock: "\u89E3\u9501",
          locked_windows: "\u7A7F\u900F\u5DF2\u9501\u5B9A \xB7 \u6309\u4F4F Alt \u6216\u70B9\u53F3\u4FA7\u89E3\u9501",
          locked_macos: "\u7A7F\u900F\u5DF2\u9501\u5B9A \xB7 \u6309\u4F4F Option \u6216\u70B9\u53F3\u4FA7\u89E3\u9501",
          unlocked: "\u5DF2\u89E3\u9664\u9F20\u6807\u7A7F\u900F\u9501\u5B9A\uFF0C\u53EF\u6B63\u5E38\u62D6\u52A8\u6216\u53F3\u952E\u8BBE\u7F6E",
          tail_picker_hint: "\u{1F43E} \u70B9\u51FB\u952E\u76D8\u52FE\u9009\u5C3E\u5DF4\u6309\u952E\uFF08\u5DF2\u9009 {count} \u952E\uFF09",
          tail_picker_clear: "\u6E05\u7A7A",
          tail_picker_done: "\u5B8C\u6210",
          btn_admin: "\u7BA1\u7406\u5458\u91CD\u542F",
          game_admin_hint: "\u6E38\u620F\u4EE5\u7BA1\u7406\u5458\u8FD0\u884C\uFF0C\u63D0\u6743\u540E\u53EF\u540C\u6B65\u952E\u9F20",
          wayland_input_hint: "Wayland \u5168\u5C40\u952E\u9F20\u9700\u52A0\u5165 input \u7EC4\u5E76\u91CD\u767B",
          wayland_copy_cmd: "\u590D\u5236\u547D\u4EE4",
          treat_hint_track: "\u79FB\u5230\u5634\u8FB9\u6309\u4F4F\u5DE6\u952E\u6324\u8089\u6CE5 \xB7 \u53F3\u952E/Esc \u6536\u8D77",
          treat_hint_licking: "\u62B1\u722A\u8214\u8214\u4E2D {pct}% \u{1F60B}",
          treat_hint_impatient: "\u{1F4A2} \u5FEB\u6324\u5440\uFF01\u6309\u4F4F\u5DE6\u952E",
          treat_hint_afterglow: "\u2728 \u5403\u5149\u5149\uFF01\u8D85\u6EE1\u8DB3 \u{1F49B}"
        },
        tray: {
          tooltip: "DadaKitty",
          tooltip_admin: "DadaKitty\uFF08\u7BA1\u7406\u5458 \xB7 \u6E38\u620F\u6A21\u5F0F\u5C31\u7EEA\uFF09",
          open_menu: "\u6253\u5F00\u63A7\u5236\u9762\u677F",
          toggle_show: "\u663E\u793A / \u9690\u85CF\u5C0F\u9ED1\u732B",
          pause_guard: "\u6682\u505C\u76D1\u542C\u5E76\u9690\u85CF\uFF08\u6E38\u620F\u53CD\u4F5C\u5F0A\u62A4\u822A\uFF09",
          admin_ready: "\u2713 \u5DF2\u7BA1\u7406\u5458\u8FD0\u884C\uFF08\u6E38\u620F\u952E\u9F20\u5C31\u7EEA\uFF09",
          admin_restart: "\u4EE5\u7BA1\u7406\u5458\u8EAB\u4EFD\u91CD\u542F\uFF08\u6355\u83B7\u6E38\u620F\u952E\u9F20\uFF09",
          click_through_windows: "\u9501\u5B9A\u9F20\u6807\u7A7F\u900F\uFF08\u6309\u4F4F Alt \u53EF\u4E34\u65F6\u64CD\u4F5C\uFF09",
          click_through_macos: "\u9501\u5B9A\u9F20\u6807\u7A7F\u900F\uFF08\u6309\u4F4F Option \u53EF\u4E34\u65F6\u64CD\u4F5C\uFF09",
          hover_fade_menu: "\u906E\u6321\u900F\u89C6\uFF08\u60AC\u505C\u53D8\u900F\u660E\uFF09",
          hover_fade_off: "\u5173\u95ED\uFF08\u9ED8\u8BA4\uFF09",
          hover_fade_ctrl_windows: "\u6309\u4F4F Ctrl + \u60AC\u505C\u53D8\u900F\u660E\uFF08\u4FDD\u7559\u5DE6\u53F3\u952E\u4E92\u52A8\uFF09",
          hover_fade_ctrl_macos: "\u6309\u4F4F \u2303 Control + \u60AC\u505C\u53D8\u900F\u660E\uFF08\u4FDD\u7559\u5DE6\u53F3\u952E\u4E92\u52A8\uFF09",
          hover_fade_locked: "\u7A7F\u900F\u9501\u5B9A\u65F6\u81EA\u52A8\u60AC\u505C\u53D8\u900F\u660E\uFF08\u672A\u9501\u652F\u6301 Ctrl\uFF09",
          privacy_guard: "\u8F93\u5165\u5BC6\u7801\u81EA\u52A8\u95ED\u773C\u9632\u5077\u7AA5",
          key_bubbles: "\u663E\u793A\u60AC\u6D6E\u6309\u952E\u6C14\u6CE1",
          sound_toggle: "\u6478\u5934\u547C\u565C\u58F0",
          idle_purr_toggle: "\u5F85\u673A\u8E29\u5976\u547C\u565C\u58F0",
          typing_sound_toggle: "\u6253\u5B57\u952E\u9F20\u97F3\u6548",
          switch_animation_toggle: "\u89D2\u8272\u5207\u6362",
          volume_menu: "\u97F3\u91CF\u4E0E\u9759\u97F3",
          sound_muted: "\u9759\u97F3\uFF08\u5173\u95ED\u5168\u90E8\u58F0\u97F3\uFF09",
          always_on_top: "\u59CB\u7EC8\u7F6E\u9876\u663E\u793A",
          yield_on_fullscreen: "\u5168\u5C4F\u65F6\u81EA\u52A8\u9000\u8BA9\uFF08\u770B\u89C6\u9891/\u6E38\u620F\u4E0D\u906E\u6321\uFF09",
          autostart: "\u5F00\u673A\u81EA\u52A8\u542F\u52A8",
          autostart_admin: "\u4EE5\u7BA1\u7406\u5458\u8EAB\u4EFD\u5F00\u673A\u81EA\u542F\uFF08\u514D UAC\uFF09",
          mcp_toggle: "\u5F00\u542F MCP \u6269\u5C55\u670D\u52A1",
          obs_menu: "OBS \u900F\u660E\u76F4\u64AD\u6E90",
          obs_toggle: "\u5F00\u542F OBS \u900F\u660E\u76F4\u64AD\u6E90 (127.0.0.1:{port})",
          obs_hide_pet: "\u4EC5 OBS \u663E\u793A\uFF08\u9690\u85CF\u684C\u9762\u732B\uFF09",
          obs_open_browser: "\u5728\u6D4F\u89C8\u5668\u4E2D\u9884\u89C8 OBS \u900F\u660E\u6E90",
          live_capture_toggle: "\u6253\u5F00\u76F4\u64AD\u4F34\u4FA3\u6355\u83B7\u7A97 (DadaKitty Live)",
          live_hide_pet: "\u4EC5\u76F4\u64AD\u7A97\u663E\u793A\uFF08\u9690\u85CF\u684C\u9762\u732B\uFF09",
          obs_eye_anchor_menu: "OBS / \u76F4\u64AD\u89C6\u7EBF\u4F4D\u7F6E",
          breed_menu: "\u89D2\u8272\u5916\u89C2",
          breed_custom_menu: "\u81EA\u5B9A\u4E49\u5916\u89C2 ({count})",
          breed_page: "\u66F4\u591A\u81EA\u5B9A\u4E49 ({from}\u2013{to})",
          appearance_menu: "\u5916\u89C2\u4E0E\u4E92\u52A8",
          scale_menu: "\u7F29\u653E\u5927\u5C0F",
          scale_25: "25%\uFF08\u8FF7\u4F60\uFF09",
          scale_50: "50%\uFF08\u5C0F\u5DE7\uFF09",
          scale_75: "75%\uFF08\u9002\u4E2D\uFF09",
          scale_100: "100%\uFF08\u9ED8\u8BA4\uFF09",
          scale_125: "125%\uFF08\u504F\u5927\uFF09",
          scale_150: "150%\uFF08\u5927\u53F7\uFF09",
          kb_menu: "\u952E\u76D8\u914D\u5217\u4E0E\u65B9\u5411",
          kb_65: "65% \u7D27\u51D1\u952E\u76D8",
          kb_98: "98 \u952E\u7D27\u51D1\u914D\u5217\uFF08\u542B\u5C0F\u952E\u76D8\uFF09",
          kb_108: "108 \u952E\u5168\u5C3A\u5BF8\uFF08\u542B\u5C0F\u952E\u76D8\uFF09",
          kb_macbook: "MacBook \u4E13\u5C5E\u952E\u76D8",
          kb_cat: "\u9762\u5411\u732B\u54AA\uFF08180\xB0 \u771F\u5B9E\u89C6\u89D2\uFF09",
          kb_viewer: "\u9762\u5411\u89C2\u4F17\uFF08\u6B63\u5411\u5B57\u6BCD\u6613\u8BFB\uFF09",
          tail_menu: "\u5C3E\u5DF4\u62CD\u952E\u6A21\u5F0F",
          tail_smart: "\u667A\u80FD\u7B2C\u4E09\u53EA\u624B\uFF08\u5FD9\u65F6\u51FA\u5C3E\uFF09",
          tail_custom: "\u81EA\u5B9A\u4E49\u5C3E\u5DF4\u6309\u952E",
          tail_edge: "\u8FD1\u5C3E\u8FB9\u7F18\u533A\uFF08\u4E0D\u62C6 WASD\uFF09",
          tail_off: "\u4EC5\u6446\u52A8\u4E0D\u62CD\u952E",
          tail_pick: "\u{1F43E} \u5728\u952E\u76D8\u4E0A\u70B9\u9009\u5C3E\u5DF4\u6309\u952E\u2026",
          lang_menu: "\u754C\u9762\u8BED\u8A00 / Language",
          lang_auto: "\u8DDF\u968F\u7CFB\u7EDF\u8BED\u8A00",
          fps_menu: "\u5E27\u7387\u6A21\u5F0F",
          fps_auto: "\u667A\u80FD 60 FPS\uFF08\u6E38\u620F/CAD \u81EA\u52A8\u7701\u7535 \xB7 \u9ED8\u8BA4\uFF09",
          fps_60: "\u59CB\u7EC8 60 FPS\uFF08\u4E0D\u81EA\u52A8\u964D\u5E27\uFF09",
          fps_30: "\u7701\u7535 30 FPS\uFF08\u8001\u7535\u8111\u63A8\u8350\uFF09",
          reset_pos: "\u91CD\u7F6E\u4F4D\u7F6E\u5230\u53F3\u4E0B\u89D2",
          desktop_shortcut: "\u521B\u5EFA\u684C\u9762\u5FEB\u6377\u65B9\u5F0F (DadaKitty)",
          mac_input_menu: "\u952E\u76D8\u76D1\u542C\u4E0E\u6743\u9650",
          mac_reset_perms: "\u91CD\u7F6E\u65E7\u6743\u9650\u5E76\u91CD\u65B0\u6388\u6743\uFF08\u5347\u7EA7\u540E\u65E0\u52A8\u753B\u70B9\u6B64\uFF09",
          mac_reconnect: "\u91CD\u65B0\u8FDE\u63A5\u952E\u76D8\u76D1\u542C\uFF08\u517C\u5BB9 Karabiner\uFF09",
          mac_diag: "\u67E5\u770B\u952E\u76D8\u76D1\u542C\u4E0E\u6743\u9650\u8BCA\u65AD",
          mac_open_listen: "\u6253\u5F00\u300C\u8F93\u5165\u76D1\u63A7\u300D\u9690\u79C1\u8BBE\u7F6E",
          mac_open_ax: "\u6253\u5F00\u300C\u8F85\u52A9\u529F\u80FD\u300D\u9690\u79C1\u8BBE\u7F6E",
          check_update: "\u68C0\u67E5\u66F4\u65B0 (v{ver})",
          interact_menu: "\u966A\u4F34\u4E0E\u4E92\u52A8",
          system_menu: "\u504F\u597D\u4E0E\u7CFB\u7EDF",
          quit: "\u9000\u51FA DadaKitty",
          feed_treat: "\u{1F41F} \u5582\u4E00\u6839\u732B\u6761"
        },
        fishing: {
          catch_drumstick_name: "\u9C9C\u5AE9\u5927\u9E21\u817F",
          catch_drumstick_short: "\u9999\u5AE9\u9E21\u817F",
          catch_drumstick_callout: "\u{1F357} \u9999\u55B7\u55B7\u7684\u5927\u9E21\u817F\u51FA\u9505\u5566\uFF01",
          catch_drumstick_desc: "\u91D1\u9EC4\u9165\u8106\u7684\u9999\u5AE9\u5927\u9E21\u817F\uFF0C\u9493\u5230\u5373\u81EA\u52A8\u5236\u6210\u9C9C\u9E21\u8089\u732B\u6761\uFF01",
          catch_salmon_name: "\u6D3B\u8E66\u5927\u4E09\u6587\u9C7C",
          catch_salmon_short: "\u6D3B\u4E09\u6587\u9C7C",
          catch_salmon_callout: "\u{1F363} \u54C7\uFF01\u6D3B\u8E66\u4E71\u8DF3\u7684\u80A5\u7F8E\u5927\u4E09\u6587\u9C7C\uFF01",
          catch_salmon_desc: "\u521A\u51FA\u6C34\u8FD8\u5728\u7529\u5C3E\u6323\u624E\u7684\u65B0\u9C9C\u4E09\u6587\u9C7C\uFF0C\u9493\u5230\u5373\u81EA\u52A8\u5236\u6210\u4E09\u6587\u9C7C\u732B\u6761\uFF01",
          catch_lobster_name: "\u9738\u738B\u6D3B\u9F99\u867E",
          catch_lobster_short: "\u9738\u738B\u9F99\u867E",
          catch_lobster_callout: "\u{1F99E} \u5939\u624B\u8B66\u544A!! \u9738\u738B\u6D3B\u9F99\u867E\uFF01",
          catch_lobster_desc: "\u7A00\u6709\u9C9C\u6D3B\u5927\u9F99\u867E\uFF0C\u6325\u821E\u53CC\u94B3\u6323\u624E\uFF0C\u9493\u5230\u5373\u81EA\u52A8\u5236\u6210\u8C6A\u534E\u9C9C\u9F99\u867E\u732B\u6761\uFF01",
          catch_crown_name: "\u5931\u843D\u7684\u9EC4\u91D1\u7687\u51A0",
          catch_crown_short: "\u9EC4\u91D1\u7687\u51A0",
          catch_crown_callout: "\u{1F451} \u5947\u8FF9\uFF01\uFF01\u9493\u5230\u9EC4\u91D1\u7687\u51A0\uFF01",
          catch_crown_desc: "\u6C89\u7761\u6C60\u5E95\u7684\u9EC4\u91D1\u5C0F\u7687\u51A0\uFF0C\u53EF\u81EA\u7531\u9009\u62E9\u7ED9\u5C0F\u732B\u4F69\u6234\u6216\u6458\u4E0B\uFF01",
          rarity_common: "\u5E38\u89C1",
          rarity_uncommon: "\u4F18\u826F",
          rarity_rare: "\u7A00\u6709",
          rarity_epic: "\u53F2\u8BD7",
          rarity_legendary: "\u4F20\u8BF4",
          loot_treat: "{flavor}\u732B\u6761 \xD71",
          loot_ticket: "\u5E78\u8FD0\u9493\u5238 (+1 \u6B21)",
          quality_silver: "\u2605 \u94F6\u661F",
          quality_gold: "\u2605 \u91D1\u661F",
          quality_iridium: "\u2605 \u94F1\u661F",
          quality_fresh: "\u2606 \u65B0\u9C9C",
          quality_legend: "\u{1F451} \u4F20\u8BF4",
          toast_earned_cast: "\u2328\uFE0F \u6309\u952E\u6EE1 {keys} \u6B21\uFF01+{count} \u6B21\u9493\u9C7C",
          toast_earned_cast_short: "\u2328\uFE0F +{count} \u6B21\u9493\u9C7C",
          toast_exchanged_treat: "\u2728 \u5151\u6362 {icon} {flavor} \xD71",
          toast_lucky_buff: "\u2728 \u5E78\u8FD0\u52A0\u6301\uFF01\u4E0B {count} \u7AFF\u7A00\u6709\u7206\u7387\u63D0\u5347",
          toast_crown_worn: "\u{1F451} \u5DF2\u6234\u4E0A\u9EC4\u91D1\u7687\u51A0\uFF01",
          toast_crown_removed: "\u{1F392} \u5DF2\u6458\u4E0B\u9EC4\u91D1\u7687\u51A0",
          toast_gold_rod_on: "\u2728 \u5DF2\u88C5\u5907\u9EC4\u91D1\u9C7C\u7AFF\uFF01",
          toast_gold_rod_off: "\u{1F3A3} \u5DF2\u5207\u56DE\u666E\u901A\u9C7C\u7AFF",
          toast_crown_bite: "\u{1F451} \u91D1\u5149\u95EA\u8000!! \u5FEB\u63A5\u7BA1!",
          toast_max_cast: "\u2605 MAX \u5B8C\u7F8E\u629B\u7AFF!",
          toast_reel_bar_start: "HIT! \u63A5\u7BA1\u62C9\u7AFF",
          toast_reel_wheel_start: "\u{1F5B1}\uFE0F \u7EFF\u706F\u731B\u6413\u6EDA\u8F6E!",
          toast_cat_auto: "\u55B5\uFF01\u6211\u81EA\u5DF1\u62C9\uFF01",
          toast_cat_auto_crown: "\u55B5\u545C!! \u91D1\u5149\u95EA\u95EA\uFF0C\u6211\u6765\u635E!!",
          toast_jig: "\u6643\u6643\u6D6E\u6F02 ({cur}/{max})",
          toast_jig_idle: "\u8F7B\u8F7B\u6643\u4E86\u6643\u6D6E\u6F02~",
          toast_wheel_jig: "\u6447\u8F6E\u9017\u9C7C ({cur}/{max})",
          toast_wheel_green: "\u{1F7E2} \u7EFF\u706F\uFF01\u5FEB\u6413\u6EDA\u8F6E!",
          toast_chest_locked: "\u{1F381} \u5B9D\u7BB1\u9501\u5B9A!",
          toast_use_wheel: "\u8BF7\u6413\u9F20\u6807\u6EDA\u8F6E\u6536\u7EBF~",
          toast_crown_first: "\u2728 +{casts}\u6B21\u9493\u9C7C \xB7 \u83B7\u5F97\u9EC4\u91D1\u9C7C\u7AFF\uFF01",
          toast_crown_repeat: "\u{1F451} +{casts}\u6B21\u9493\u9C7C\uFF01",
          notice_no_casts_typing: "\u2328\uFE0F \u6B21\u6570\u7528\u5B8C \xB7 \u7EE7\u7EED\u6253\u5B57\u8FD8\u5DEE {rem} \u952E +1 \u6B21",
          notice_no_casts_hint: "\u{1F3A3} \u6B21\u6570\u7528\u5B8C \xB7 \u5728\u83DC\u5355\u5F00\u542F\u300C{keys}\u6309\u952E=1\u6B21\u9493\u9C7C\u300D\u6512\u6B21\u6570",
          escape_missed_bite: "\u9519\u8FC7\u4E86\u54AC\u94A9\u65F6\u673A\uFF0C\u9C7C\u513F\u6E9C\u8D70\u5566\uFF01",
          escape_line_snap: "\u{1F4A5} \u5F20\u529B\u7206\u8868\u65AD\u7EBF\uFF01\u7EA2\u706F\u731B\u51B2\u65F6\u677E\u624B\u6CC4\u529B~",
          escape_too_slow: "\u{1F4A6} \u6536\u7EBF\u592A\u6162\uFF0C\u88AB\u9C7C\u6E9C\u8D70\u4E86",
          escape_fish_fled: "{fish} \u592A\u6ED1\u6E9C\uFF0C\u6323\u8131\u8DD1\u6389\u4E86\uFF01",
          escape_banner: "\u{1F4A6} \u8131\u94A9\u4E86 \xB7 \u9C7C\u513F\u6E9C\u8D70\u5566",
          hud_charge_max: "\u2605 MAX! \u677E\u624B\u629B\u7AFF",
          hud_charge_pct: "\u84C4\u529B {pct}%",
          hud_bite_wheel_crown: "\u{1F451} \u9EC4\u91D1\u7687\u51A0! \u6413\u6EDA\u8F6E\u63A5\u7BA1!",
          hud_bite_wheel: "\u{1F5B1}\uFE0F \u6413\u6EDA\u8F6E / \u70B9\u51FB\u63A5\u7BA1!",
          hud_bite_bar_crown: "\u{1F451} \u9EC4\u91D1\u7687\u51A0! \u70B9\u51FB\u63A5\u7BA1!",
          hud_bite_bar_companion: "\u70B9\u51FB / \u7A7A\u683C \u4ECB\u5165\u62C9\u7AFF!",
          hud_bite_bar_manual: "\u5FEB\u70B9 / \u6309\u7A7A\u683C \u63D0\u7AFF!",
          wheel_rush_crown: "\u{1F534} \u6697\u6D41\u62C9\u626F \xB7 \u505C\u6EDA!",
          wheel_rush: "\u{1F534} \u5267\u70C8\u6323\u624E \xB7 \u505C\u6EDA!",
          wheel_warn: "\u{1F7E1} \u9884\u8B66 \xB7 \u51C6\u5907\u505C\u6EDA",
          wheel_calm: "\u{1F7E2} \u7EFF\u706F \xB7 \u731B\u6413\u6EDA\u8F6E",
          wheel_tension: "\u5F20\u529B {pct}%",
          wheel_dist: "\u5269 {dist} m",
          wheel_reel_pct: "\u6536\u7EBF {pct}%",
          wheel_tip_release: "\u270B \u677E\u5F00\u6EDA\u8F6E\u6CC4\u529B",
          wheel_tip_scroll: "\u{1F5B1}\uFE0F \u731B\u6413\u6EDA\u8F6E\u6536\u7EBF",
          wheel_controls: "\u4E0A\u4E0B\u6EDA\u8F6E / \u65B9\u5411\u952E",
          bar_drag_title: "\u6309\u4F4F\u62D6\u52A8\u79FB\u52A8\u5C0F\u732B\u548C\u6C60\u5858",
          bar_casts_unlimited_title: "\u6D4B\u8BD5\u7248\u5DF2\u5F00\u653E\u65E0\u9650\u9493\u9C7C\u6B21\u6570",
          bar_casts_title: "\u5728\u83DC\u5355\u5F00\u542F\u300C\u6309\u952E\u6512\u6B21\u6570\u300D\u540E\uFF0C\u6BCF\u6309\u952E {keys} \u6B21\u81EA\u52A8 +1 \u6B21\u9493\u9C7C\uFF08\u5BC6\u7801\u6846\u81EA\u52A8\u6682\u505C\u8BA1\u6570\uFF09",
          bar_exit: "\u2715 \u9000\u51FA",
          bar_exit_title: "\u9000\u51FA\u9493\u9C7C\u6A21\u5F0F (Esc)",
          test_picker_title: "\u6D4B\u8BD5\u6A21\u5F0F\uFF1A\u6307\u5B9A\u6BCF\u6B21\u5FC5\u9493\u5230\u7684\u6E14\u83B7",
          test_random: "\u{1F3B2} \u968F\u673A",
          test_random_btn: "\u{1F3AF} \u968F\u673A",
          test_item_drumstick: "\u{1F357} \u9E21\u817F",
          test_item_salmon: "\u{1F363} \u4E09\u6587\u9C7C",
          test_item_lobster: "\u{1F99E} \u9F99\u867E",
          test_item_crown: "\u{1F451} \u7687\u51A0",
          test_bite_title: "\u6D4B\u8BD5\u5FEB\u6377\uFF1A\u6309\u5F53\u524D\u6240\u9009\u76EE\u6807\u7ACB\u523B\u54AC\u94A9",
          crown_choice_title: "\u{1F451} \u9EC4\u91D1\u7687\u51A0\uFF01",
          crown_choice_first: "\u{1F451} +{casts}\u6B21 & \u9EC4\u91D1\u9C7C\u7AFF\uFF01",
          crown_choice_repeat: "\u{1F451} \u9EC4\u91D1\u7687\u51A0\uFF01+{casts}\u6B21",
          crown_wear_now: "\u{1F451} \u7ACB\u523B\u6234\u4E0A",
          crown_keep_bag: "\u{1F392} \u5148\u4E0D\u6234"
        }
      };
    }
  });

  // ../../../projects/DadaKitty-src/locales/zh-TW.json
  var require_zh_TW = __commonJS({
    "../../../projects/DadaKitty-src/locales/zh-TW.json"(exports, module) {
      module.exports = {
        _version: 1,
        meta: {
          name: "\u7E41\u9AD4\u4E2D\u6587",
          code: "zh-TW"
        },
        menu: {
          header: "\u{1F408}\u200D\u2B1B DadaKitty \u5C0F\u9ED1\u8C93",
          close_title: "\u95DC\u9589\u9078\u55AE (Esc)",
          tab_appearance: "\u{1F431} \u5916\u89C0\u8207\u4E92\u52D5",
          tab_system: "\u2699\uFE0F \u9375\u76E4\xB7OBS\xB7\u7CFB\u7D71",
          tab_looks: "\u5916\u89C0",
          tab_interact: "\u4E92\u52D5",
          tab_sys: "\u7CFB\u7D71",
          section_breed: "\u89D2\u8272\u5916\u89C0",
          breed_mcp_title: "\u652F\u63F4\u900F\u904E MCP \u8B93 AI \u8A02\u88FD\u5C08\u5C6C\u5916\u89C0",
          breed_collapse_title: "\u5C55\u958B / \u6298\u758A\u89D2\u8272\u5217\u8868",
          section_style: "\u88DD\u626E\u8207\u756B\u9762",
          render_mode_short: "\u6E32\u67D3\u6A21\u5F0F",
          render_3d_short: "3D \u7ACB\u9AD4",
          render_2d_short: "2D \u7D93\u5178",
          collar_short: "\u9805\u5708\u9234\u943A",
          headphone_short: "\u96FB\u7AF6\u8033\u6A5F",
          headphone_auto_short: "\u81EA\u52D5",
          headphone_on_short: "\u5E38\u6234",
          tablet_short: "\u7E6A\u5716\u677F",
          tablet_auto_short: "\u81EA\u52D5",
          tablet_mouse_short: "\u6ED1\u9F20",
          tablet_on_short: "\u5E38\u958B",
          gamepad_short: "\u904A\u6232\u624B\u628A",
          gamepad_auto_short: "\u81EA\u52D5",
          gamepad_off_short: "\u95DC\u9589",
          gamepad_on_short: "\u5E38\u958B",
          section_keyboard: "\u9375\u76E4\u8207\u5C3E\u5DF4",
          section_kb_only: "\u9375\u76E4\u8A2D\u5B9A",
          section_peripherals_tail: "\u5916\u8A2D\u8207\u5C3E\u5DF4",
          section_toggle_title: "\u5C55\u958B / \u6298\u758A",
          kb_layout_short: "\u9375\u76E4\u914D\u5217",
          kb_orient_short: "\u671D\u5411\u8996\u89D2",
          kb_65_short: "65%",
          kb_98_short: "98 \u9375",
          kb_108_short: "108 \u9375",
          section_companion: "\u966A\u4F34\u8207\u9632\u8AA4\u89F8",
          section_emotions: "\u8868\u60C5\u4E92\u52D5",
          emotions_obs_title: "\u684C\u9762\u8C93\u8207 OBS / \u76F4\u64AD\u8996\u7A97\u5373\u6642\u540C\u6B65",
          emotion_happy: "\u958B\u5FC3",
          emotion_angry: "\u751F\u6C23",
          emotion_boop: "\u6233\u9F3B",
          emotion_chin: "\u611B\u5FC3",
          emotion_dizzy: "\u6643\u6688",
          emotion_sleep: "\u778C\u7761",
          toggle_emotion_hotkeys: "\u8868\u60C5\u5FEB\u6377\u9375",
          obs_sync_hint: "\u684C\u9762\u6478\u8C93/\u6233\u8C93\u8207\u8868\u60C5\u5FEB\u6377\u9375\u5747\u540C\u6B65\u81F3 OBS",
          toggle_lock_short: "\u6ED1\u9F20\u7A7F\u900F\u9396\u5B9A",
          section_general: "\u5E38\u898F\u8A2D\u5B9A",
          fps_short: "\u5E40\u7387\u4E0A\u9650",
          lang_short: "\u4ECB\u9762\u8A9E\u8A00",
          reset_pos_short: "\u91CD\u8A2D\u4F4D\u7F6E",
          desktop_shortcut_short: "\u684C\u9762\u5716\u793A",
          admin_restart: "\u4EE5\u7CFB\u7D71\u7BA1\u7406\u54E1\u91CD\u555F\uFF08\u64F7\u53D6\u904A\u6232\u9375\u9F20\uFF09",
          admin_ready: "\u2713 \u5DF2\u4EE5\u7CFB\u7D71\u7BA1\u7406\u54E1\u57F7\u884C\uFF08\u904A\u6232\u9375\u9F20\u5C31\u7DD2\uFF09",
          admin_pill: "\u6355\u7372\u904A\u6232",
          admin_pill_ready: "\u904A\u6232\u5C31\u7DD2",
          mac_input_diag: "\u8F38\u5165\u76E3\u63A7\u8A3A\u65B7\uFF08\u4FEE\u5FA9\u6309\u9375\u7121\u56DE\u61C9\uFF09",
          wayland_input_hint: "Wayland \u5168\u57DF\u9375\u9F20\u6388\u6B0A\uFF08\u8907\u88FD\u6307\u4EE4\u4E26\u91CD\u65B0\u767B\u5165\uFF09",
          section_mcp: "AI \u4EFB\u52D9\u806F\u52D5 & MCP",
          section_obs: "OBS \u900F\u660E\u76F4\u64AD\u6E90",
          copy_obs_short: "\u8907\u88FD\u900F\u660E\u6E90\u7DB2\u5740",
          breed_label: "\u89D2\u8272\u5916\u89C0\uFF08\u652F\u63F4 MCP \u8A02\u88FD\uFF09",
          render_mode_label: "\u8996\u89BA\u6A21\u5F0F\uFF08\u53EF\u9078 3D / 2D\uFF09",
          render_3d: "\u2728 3D \u7ACB\u9AD4",
          render_3d_title: "Three.js \u771F 3D \u7ACB\u9AD4\u5149\u5F71\u516C\u4ED4",
          render_2d: "\u{1F3A8} 2D \u7D93\u5178",
          render_2d_title: "\u7D93\u5178 2D \u5411\u91CF\u624B\u7E6A\uFF0C\u6975\u7C21\u7701\u96FB",
          collar_label: "3D \u9805\u5708\u9234\u943A",
          collar_none: "\u7121",
          collar_red: "\u7D05",
          collar_blue: "\u85CD",
          collar_pink: "\u7C89",
          collar_green: "\u7DA0",
          headphone_label: "\u96FB\u7AF6\u8033\u6A5F",
          headphone_off: "\u95DC\u9589",
          headphone_auto: "\u{1F3AE} \u904A\u6232\u81EA\u52D5",
          headphone_on: "\u{1F3A7} \u5E38\u6234",
          eye_gaze_short: "\u773C\u795E\u8DDF\u96A8",
          eye_gaze_screen: "\u81EA\u7136\u7F6E\u4E2D",
          eye_gaze_window: "\u76F4\u8996\u6ED1\u9F20",
          eye_gaze_screen_title: "\u4EE5\u87A2\u5E55\u4E2D\u5FC3\u70BA\u57FA\u6E96\u8DDF\u96A8\u6ED1\u9F20\uFF0C\u653E\u89D2\u843D\u4E0D\u7FFB\u767D\u773C\uFF1B\u6ED1\u9F20\u9760\u8FD1\u5C0F\u8C93\u6642\u81EA\u52D5\u5C0D\u8996",
          eye_gaze_window_title: "\u4EE5\u5C0F\u8C93\u81EA\u8EAB\u70BA\u8D77\u9EDE\u76F4\u8996\u6ED1\u9F20\u5BE6\u969B\u65B9\u4F4D\uFF08\u539F\u7248\u7CBE\u6E96\u8FFD\u8E64\uFF0C\u9069\u5408\u653E\u87A2\u5E55\u7F6E\u4E2D\uFF09",
          toggle_privacy: "\u8F38\u5165\u5BC6\u78BC\u81EA\u52D5\u9589\u773C\u9632\u5077\u7ABA",
          toggle_bubbles: "\u61F8\u6D6E\u6309\u9375\u6C23\u6CE1",
          toggle_lock_windows: "\u9396\u5B9A\u6ED1\u9F20\u7A7F\u900F\uFF08Alt \u89E3\u9396\uFF09",
          toggle_lock_macos: "\u9396\u5B9A\u6ED1\u9F20\u7A7F\u900F\uFF08Option \u89E3\u9396\uFF09",
          hover_fade_short: "\u906E\u64CB\u900F\u8996",
          hover_fade_off: "\u95DC\u9589",
          hover_fade_off_title: "\u95DC\u9589\u6ED1\u9F20\u79FB\u4E0A\u8B8A\u900F\u660E",
          hover_fade_ctrl_windows: "\u6309 Ctrl",
          hover_fade_ctrl_macos: "\u6309 \u2303",
          hover_fade_ctrl_title_windows: "\u6309\u4F4F Ctrl \u4E26\u5C07\u6ED1\u9F20\u79FB\u5230\u8C93\u54AA\u4E0A\u81EA\u52D5\u8B8A\u900F\u660E\u4E14\u66AB\u6642\u7A7F\u900F\uFF1B\u5E73\u6642\u5DE6\u53F3\u9375\u6B63\u5E38\u4E92\u52D5",
          hover_fade_ctrl_title_macos: "\u6309\u4F4F \u2303 Control \u4E26\u5C07\u6ED1\u9F20\u79FB\u5230\u8C93\u54AA\u4E0A\u81EA\u52D5\u8B8A\u900F\u660E\u4E14\u66AB\u6642\u7A7F\u900F\uFF1B\u5E73\u6642\u5DE6\u53F3\u9375\u6B63\u5E38\u4E92\u52D5",
          hover_fade_locked: "\u9396\u5B9A\u81EA\u52D5",
          hover_fade_locked_title_windows: "\u958B\u555F\u6ED1\u9F20\u7A7F\u900F\u9396\u5B9A\u6642\u79FB\u4E0A\u81EA\u52D5\u8B8A\u900F\u660E\uFF08\u6309\u4F4F Alt \u6062\u5FA9\u4E26\u4E92\u52D5\uFF09\uFF1B\u672A\u9396\u5B9A\u6642\u4ECD\u652F\u63F4\u6309\u4F4F Ctrl \u900F\u8996",
          hover_fade_locked_title_macos: "\u958B\u555F\u6ED1\u9F20\u7A7F\u900F\u9396\u5B9A\u6642\u79FB\u4E0A\u81EA\u52D5\u8B8A\u900F\u660E\uFF08\u6309\u4F4F Option \u6062\u5FA9\u4E26\u4E92\u52D5\uFF09\uFF1B\u672A\u9396\u5B9A\u6642\u4ECD\u652F\u63F4\u6309\u4F4F \u2303 Control \u900F\u8996",
          toggle_sound: "\u6478\u982D\u547C\u5695\u8072",
          toggle_idle_purr: "\u5F85\u6A5F\u8E29\u5976\u547C\u5695\u8072",
          toggle_typing_sound: "\u6253\u5B57\u9375\u9F20\u97F3\u6548",
          toggle_switch_animation: "\u89D2\u8272\u5207\u63DB",
          volume_label: "\u8072\u97F3\u97F3\u91CF",
          volume_reset_title: "\u9EDE\u64CA\u5FA9\u4F4D 100%",
          mute_toggle: "\u975C\u97F3",
          mute_title: "\u975C\u97F3 / \u53D6\u6D88\u975C\u97F3",
          muted_short: "\u5DF2\u975C\u97F3",
          toggle_top: "\u59CB\u7D42\u7F6E\u9802\u986F\u793A",
          toggle_yield_fullscreen: "\u5168\u87A2\u5E55\u5F71\u7247/\u904A\u6232\u81EA\u52D5\u9000\u8B93",
          toggle_autostart: "\u958B\u6A5F\u81EA\u52D5\u555F\u52D5",
          toggle_autostart_admin: "\u4EE5\u7CFB\u7D71\u7BA1\u7406\u54E1\u81EA\u555F",
          toggle_autostart_admin_title: "\u50C5\u8A2D\u5B9A\u6642\u9700\u4E00\u6B21 UAC \u6388\u6B0A\uFF0C\u4E4B\u5F8C\u958B\u6A5F\u514D\u5F48\u7A97\u975C\u9ED8\u63D0\u6B0A\uFF08\u9069\u5408\u9577\u671F\u904A\u6232\uFF09",
          pause_hotkey_label: "\u66AB\u505C/\u6062\u5FA9\u5FEB\u6377\u9375",
          pause_hotkey_title: "\u9EDE\u64CA\u5F8C\u6309\u4E0B\u7D44\u5408\u9375\u81EA\u8A02\uFF08\u5168\u57DF\u66AB\u505C\u76E3\u807D\u4E26\u96B1\u85CF\uFF0C\u518D\u6309\u6062\u5FA9\uFF1BEsc \u53D6\u6D88\uFF09",
          pause_hotkey_recording: "\u8ACB\u6309\u4E0B\u5FEB\u6377\u9375\u2026",
          pause_hotkey_unset: "\u672A\u8A2D\u5B9A",
          pause_hotkey_clear: "\u6E05\u9664\u5FEB\u6377\u9375",
          pause_hotkey_conflict: "\u26A0 \u8A72\u5FEB\u6377\u9375\u5DF2\u88AB\u5176\u4ED6\u8EDF\u9AD4\u4F54\u7528\uFF0C\u8ACB\u63DB\u4E00\u500B\u7D44\u5408",
          kb_label: "\u9375\u76E4\u914D\u5217\u8207\u65B9\u5411",
          kb_65: "65% \u7DCA\u6E4A",
          kb_98: "98 \u7DCA\u6E4A\u6578\u5B57\u5340",
          kb_108: "108 \u5168\u5C3A\u5BF8",
          kb_macbook: "MacBook",
          kb_finish: "MacBook \u914D\u8272",
          kb_black: "\u592A\u7A7A\u9ED1",
          kb_white: "\u9280\u767D\u8272",
          pointer: "\u6307\u6A19\u88DD\u7F6E",
          mouse: "\u6ED1\u9F20",
          trackpad: "\u89F8\u63A7\u5F0F\u8ECC\u8DE1\u677F",
          pad_unavailable: "\u66AB\u6642\u7121\u6CD5\u8B80\u53D6\u89F8\u9EDE\uFF0C\u4ECD\u53EF\u986F\u793A\u9EDE\u6309\u56DE\u994B\u3002",
          kb_cat: "\u9762\u5411\u8C93\u54AA",
          kb_viewer: "\u9762\u5411\u89C0\u773E",
          tail_label: "\u5C3E\u5DF4\u62CD\u9375\u6A21\u5F0F",
          tail_smart: "\u667A\u6167",
          tail_custom: "\u81EA\u8A02",
          tail_edge: "\u908A\u7DE3",
          tail_off: "\u95DC\u9589",
          tail_badge_smart: "\u667A\u6167\u7B2C\u4E09\u96BB\u624B",
          tail_badge_custom: "\u50C5\u62CD\u81EA\u8A02\u9375",
          tail_badge_edge: "\u8FD1\u5C3E\u908A\u7DE3\u5340",
          tail_badge_off: "\u50C5\u64FA\u52D5\u4E0D\u62CD\u9375",
          tail_pick_btn: "\u{1F43E} \u5728\u9375\u76E4\u4E0A\u9EDE\u9078\u5C3E\u5DF4\u6309\u9375",
          tail_keys_count: "{count} \u9375",
          scale_label: "\u5C3A\u5BF8\u7E2E\u653E",
          scale_reset_title: "\u9EDE\u64CA\u5FA9\u4F4D 100%",
          opacity_label: "\u4E0D\u900F\u660E\u5EA6",
          opacity_reset_title: "\u9EDE\u64CA\u5FA9\u4F4D 100%",
          perf_lang_label: "\u5E40\u7387\u4E0A\u9650\u8207\u4ECB\u9762\u8A9E\u8A00",
          fps_auto: "\u81EA\u52D5",
          fps_60: "60 \u5E40",
          fps_eco: "30 \u5E40",
          fps_auto_title: "\u65E5\u5E38 60 FPS\uFF0C\u904A\u6232\u6216 CAD/\u8A2D\u8A08\u8EDF\u9AD4\u524D\u666F\u81EA\u52D5\u7701\u96FB 30 FPS",
          fps_60_title: "\u59CB\u7D42\u4FDD\u6301 60 FPS\uFF0C\u4E0D\u56E0\u904A\u6232\u6216 CAD/\u8A2D\u8A08\u8EDF\u9AD4\u81EA\u52D5\u964D\u5E40",
          fps_eco_title: "\u59CB\u7D42\u4FDD\u6301 30 FPS \u7701\u96FB\u6A21\u5F0F",
          lang_auto: "\u8DDF\u96A8\u7CFB\u7D71",
          toggle_obs: "\u958B\u555F OBS \u900F\u660E\u76F4\u64AD\u6E90",
          copy_obs: "\u8907\u88FD OBS \u900F\u660E\u6E90\u7DB2\u5740",
          obs_hint: "\u514D\u53BB\u80CC",
          obs_hide_pet: "\u50C5 OBS \u986F\u793A\uFF08\u96B1\u85CF\u684C\u9762\u8C93\uFF09",
          obs_eye_anchor_label: "\u756B\u9762\u4F4D\u7F6E",
          obs_eye_anchor_title: "\u4F9D\u8C93\u54AA\u5728 OBS / \u76F4\u64AD\u756B\u9762\u4E2D\u7684\u64FA\u653E\u4F4D\u7F6E\u8ABF\u6574\u8996\u7DDA\u65B9\u5411\uFF08\u4EA6\u53EF\u5728 OBS \u7DB2\u5740\u9644\u52A0 ?anchor=bottom-left\uFF09",
          obs_eye_anchor_center: "\u7F6E\u4E2D\u5C0D\u7A31",
          obs_eye_anchor_bottom_left: "\u5DE6\u4E0B\u89D2",
          obs_eye_anchor_bottom_right: "\u53F3\u4E0B\u89D2",
          obs_eye_anchor_top_left: "\u5DE6\u4E0A\u89D2",
          obs_eye_anchor_top_right: "\u53F3\u4E0A\u89D2",
          obs_eye_anchor_left: "\u5DE6\u5074\u7F6E\u4E2D",
          obs_eye_anchor_right: "\u53F3\u5074\u7F6E\u4E2D",
          section_live: "\u76F4\u64AD\u4F34\u4FB6\u6355\u7372\u8996\u7A97",
          live_chroma_label: "\u5E55\u5E03\u984F\u8272",
          live_chroma_blue: "\u85CD\u5E55",
          live_chroma_green: "\u7DA0\u5E55",
          live_chroma_magenta: "\u6D0B\u7D05",
          live_hide_pet: "\u50C5\u76F4\u64AD\u986F\u793A\uFF08\u96B1\u85CF\u684C\u9762\u8C93\uFF09",
          live_guide_hint: "\u8996\u7A97\u6355\u7372\u9078 DadaKitty Live \u2192 \u958B\u7DA0\u5E55\u53BB\u80CC",
          toggle_mcp: "\u958B\u555F MCP \u64F4\u5145",
          copy_mcp: "\u8907\u88FD MCP \u8A2D\u5B9A",
          mcp_hint: "AI \u634F\u8C93",
          copy_hooks: "\u540C\u6B65 AI \u4EFB\u52D9\u72C0\u614B",
          hooks_hint: "\u5BEB\u7A0B\u5F0F\u63D0\u9192",
          mcp_guide_hint: "\u8907\u88FD\u63D0\u793A\u8A5E\u767C\u7D66 AI\uFF0C\u684C\u9762\u5373\u6642\u986F\u793A\u4EFB\u52D9\u72C0\u614B\u8207\u5B8C\u6210\u63D0\u9192",
          copied_hint: "\u5DF2\u8907\u88FD \u2713",
          created_hint: "\u5DF2\u5EFA\u7ACB \u2713",
          desktop_shortcut: "\u5EFA\u7ACB\u684C\u9762\u5716\u793A",
          reset_pos: "\u91CD\u8A2D\u4F4D\u7F6E\u5230\u53F3\u4E0B\u89D2",
          check_update: "\u6AA2\u67E5\u66F4\u65B0 v{ver}",
          update_ready: "\u5347\u7D1A v{ver}",
          checking_short: "\u5075\u6E2C\u4E2D...",
          quit: "\u7D50\u675F",
          section_treat: "\u9935\u98DF\u8C93\u689D",
          treat_feed_btn: "\u{1F41F} \u9935\u4E00\u6839\u8C93\u689D",
          treat_feeding_btn: "\u270B \u6B63\u5728\u9935\u98DF\u4E2D",
          treat_fed_count: "\u5DF2\u9935 {count} \u6839",
          treat_flavor_tuna: "\u9BAA\u9B5A",
          treat_flavor_chicken: "\u9BAE\u96DE\u8089",
          treat_flavor_salmon: "\u9BAD\u9B5A",
          treat_flavor_bonito: "\u6D77\u9E7D\u9C39\u9B5A",
          nametag_short: "\u5C0F\u9B5A\u8C93\u724C",
          nametag_placeholder: "\u8F38\u5165\u8C93\u54AA\u540D\u5B57\u2026",
          nametag_clear_title: "\u6E05\u9664\u8C93\u724C\u540D\u5B57",
          nametag_material_short: "\u9B5A\u724C\u8CEA\u611F",
          pet_hidden_banner: "\u5C0F\u8C93\u5DF2\u96B1\u85CF",
          pet_paused_banner: "\u5DF2\u66AB\u505C\u76E3\u807D\u4E26\u96B1\u85CF",
          show_pet_btn: "\u986F\u793A\u5C0F\u8C93",
          resume_pet_btn: "\u6062\u5FA9\u76E3\u807D",
          toggle_pet_visible: "\u986F\u793A\u684C\u9762\u5C0F\u8C93",
          toggle_pause_guard: "\u66AB\u505C\u76E3\u807D\u4E26\u96B1\u85CF\uFF08\u9632\u53CD\u4F5C\u5F0A\uFF09",
          display_short: "\u986F\u793A\u87A2\u5E55",
          display_free: "\u81EA\u7531\u64FA\u653E",
          display_primary: "\u4E3B\u986F\u793A\u5668",
          display_nth: "\u986F\u793A\u5668 {n}",
          tagmat_silver: "\u62C9\u7D72\u9226\u9280",
          tagmat_gold: "\u9999\u6AB3\u9727\u91D1",
          tagmat_rose: "\u73AB\u7470\u91D1",
          tagmat_cobalt: "\u5BF6\u77F3\u85CD",
          tagmat_obsidian: "\u9ED1\u9226",
          tagmat_cream: "\u5976\u6CB9\u6EF4\u81A0",
          tagmat_crimson: "\u6731\u7802\u70E4\u6F06",
          crown_label: "\u9EC3\u91D1\u7687\u51A0",
          gold_rod_label: "\u2728 \u9EC3\u91D1\u9B5A\u7AFF",
          gold_rod_tip: "\u63A7\u7AFF\u6D6E\u6A19\u689D\u66F4\u5927\uFF0C\u91E3\u6240\u6709\u9B5A\u66F4\u8F15\u9B06",
          dafeiyu_fishing_note: "\u{1F433} \u5927\u80A5\u9B5A\u5DF2\u652F\u63F4 2D \u91E3\u9B5A\uFF08\u8C93\u689D\u50C5\u8C93\u54AA\u53EF\u9935\u98DF\uFF09",
          dafeiyu_fishing_note_crown: "\u{1F433} \u5927\u80A5\u9B5A\u5DF2\u652F\u63F4 2D \u91E3\u9B5A\u8207\u9EC3\u91D1\u7687\u51A0\uFF08\u8C93\u689D\u50C5\u8C93\u54AA\u53EF\u9935\u98DF\uFF09",
          section_fishing: "\u{1F3A3} \u6478\u9B5A\u91E3\u9B5A",
          fishing_casts_unlimited: "\u221E \u7121\u9650\u6E2C\u8A66",
          fishing_casts_left: "\u5269\u9918 {count} \u6B21",
          fishing_typing_toggle: "\u2328\uFE0F {keys}\u6309\u9375=1\u6B21\u91E3\u9B5A",
          fishing_typing_progress: "\u6309\u9375\u9032\u5EA6 {progress} / {total} \u6B21",
          fishing_typing_privacy: "\u8F38\u5BC6\u78BC\u4E0D\u8A08\u6578",
          fishing_start_btn: "\u{1F3A3} \u958B\u59CB\u91E3\u9B5A",
          fishing_stop_btn: "\u23F9\uFE0F \u7D50\u675F\u91E3\u9B5A",
          fishing_play_mode: "\u73A9\u6CD5\u6A21\u5F0F",
          fishing_play_companion: "\u{1F43E} \u4F34\u96A8",
          fishing_play_manual: "\u{1F3A3} \u624B\u91E3",
          fishing_reel_mode: "\u62C9\u7AFF\u65B9\u5F0F",
          fishing_reel_bar: "\u{1F3A3} \u6D6E\u689D\u63A7\u7AFF",
          fishing_reel_wheel: "\u{1F5B1}\uFE0F \u6EFE\u8F2A\u6D29\u529B",
          fishing_dex_drumstick: "\u{1F357} \u96DE\u817F \xD7{count}",
          fishing_dex_salmon: "\u{1F363} \u9BAD\u9B5A \xD7{count}",
          fishing_dex_lobster: "\u{1F99E} \u9F8D\u8766 \xD7{count}",
          fishing_dex_crown_rod: "\u{1F451} \u7687\u51A0 \xB7 \u2728\u91D1\u7AFF",
          fishing_dex_crown_owned: "\u{1F451} \u5DF2\u7372\u5F97",
          fishing_dex_crown_rod_tip: "\u5DF2\u89E3\u9396\u9EC3\u91D1\u9B5A\u7AFF\uFF1A\u62C9\u7AFF\u6D6E\u6A19\u689D\u66F4\u5927\uFF0C\u91E3\u6240\u6709\u9B5A\u66F4\u8F15\u9B06\uFF01",
          section_treat_feed: "\u{1F356} \u9935\u98DF\u8C93\u689D",
          treat_flavor_lobster: "\u9BAE\u9F8D\u8766",
          treat_feed_action: "\u{1F356} \u9935\u4E00\u6839\u8C93\u689D",
          treat_feed_empty: "\u66AB\u7121\u8C93\u689D \xB7 \u53BB\u91E3\u9B5A\u5427",
          section_audio: "\u8072\u97F3\u8207\u97F3\u6548",
          section_companion_privacy: "\u966A\u4F34\u8207\u96B1\u79C1",
          summary_privacy_on: "\u9632\u5077\u7ABA\u958B",
          summary_privacy_off: "\u9632\u5077\u7ABA\u95DC",
          section_display: "\u8996\u7A97\u8207\u986F\u793A",
          section_startup: "\u81EA\u555F\u8207\u9632\u53CD\u4F5C\u5F0A",
          summary_startup_paused: "\u5DF2\u66AB\u505C",
          summary_startup_admin: "\u7BA1\u7406\u54E1\u81EA\u555F",
          summary_startup_auto: "\u958B\u6A5F\u81EA\u555F",
          summary_startup_manual: "\u624B\u52D5\u555F\u52D5",
          update_retry: "\u26A0 \u91CD\u8A66",
          author_label: "\u4F5C\u8005\uFF1A\u8001\u9646\u8BF4",
          switch_animation_toggle: "\u89D2\u8272\u5207\u63DB",
          emotion_ears: "\u8033\u6735",
          emotion_paws: "\u722A\u5B50",
          emotion_belly: "\u809A\u5B50"
        },
        privacy: {
          keys_hidden: "\u{1F512} \u5BC6\u78BC\u8F38\u5165\u4E2D \xB7 \u5DF2\u96B1\u85CF\u6309\u9375",
          keys_hidden_dafeiyu: "\u{1F512} \u975E\u79AE\u52FF\u8996 \xB7 \u5DF2\u96B1\u85CF\u6309\u9375"
        },
        breeds: {
          black: "\u7D93\u5178\u5C0F\u9ED1\u8C93",
          ragdoll: "\u6696\u5976\u8336\u5E03\u5076\u8C93",
          "orange-tabby": "\u5927\u6A58\u8C93",
          calico: "\u4E09\u82B1\u8C93",
          tuxedo: "\u4E73\u725B\u8C93",
          siamese: "\u66B9\u7F85\u8C93",
          dafeiyu: "\u{1F433} \u5927\u80A5\u9B5A"
        },
        toast: {
          checking: "\u{1F50D} \u6B63\u5728\u6AA2\u67E5\u65B0\u7248\u672C...",
          available: "\u767C\u73FE\u65B0\u7248\u672C v{ver}",
          up_to_date: "\u5DF2\u662F\u6700\u65B0\u7248\u672C v{ver}",
          btn_install: "\u7ACB\u5373\u66F4\u65B0",
          btn_open: "\u958B\u555F\u767C\u4F48\u9801",
          btn_unlock: "\u89E3\u9396",
          locked_windows: "\u7A7F\u900F\u5DF2\u9396\u5B9A \xB7 \u6309\u4F4F Alt \u6216\u9EDE\u53F3\u5074\u89E3\u9396",
          locked_macos: "\u7A7F\u900F\u5DF2\u9396\u5B9A \xB7 \u6309\u4F4F Option \u6216\u9EDE\u53F3\u5074\u89E3\u9396",
          unlocked: "\u5DF2\u89E3\u9664\u6ED1\u9F20\u7A7F\u900F\u9396\u5B9A\uFF0C\u53EF\u6B63\u5E38\u62D6\u66F3\u6216\u53F3\u9375\u8A2D\u5B9A",
          tail_picker_hint: "\u{1F43E} \u9EDE\u64CA\u9375\u76E4\u52FE\u9078\u5C3E\u5DF4\u6309\u9375\uFF08\u5DF2\u9078 {count} \u9375\uFF09",
          tail_picker_clear: "\u6E05\u7A7A",
          tail_picker_done: "\u5B8C\u6210",
          btn_admin: "\u7BA1\u7406\u54E1\u91CD\u555F",
          game_admin_hint: "\u904A\u6232\u4EE5\u7BA1\u7406\u54E1\u57F7\u884C\uFF0C\u63D0\u6B0A\u5F8C\u53EF\u540C\u6B65\u9375\u9F20",
          wayland_input_hint: "Wayland \u5168\u57DF\u9375\u9F20\u9700\u52A0\u5165 input \u7FA4\u7D44\u4E26\u91CD\u65B0\u767B\u5165",
          wayland_copy_cmd: "\u8907\u88FD\u6307\u4EE4",
          treat_hint_track: "\u79FB\u5230\u5634\u908A\u6309\u4F4F\u5DE6\u9375\u64E0\u8089\u6CE5 \xB7 \u53F3\u9375/Esc \u6536\u8D77",
          treat_hint_licking: "\u62B1\u722A\u8214\u8214\u4E2D {pct}% \u{1F60B}",
          treat_hint_impatient: "\u{1F4A2} \u5FEB\u64E0\u5440\uFF01\u6309\u4F4F\u5DE6\u9375",
          treat_hint_afterglow: "\u2728 \u5403\u5149\u5149\uFF01\u8D85\u6EFF\u8DB3 \u{1F49B}"
        },
        tray: {
          tooltip: "DadaKitty",
          tooltip_admin: "DadaKitty\uFF08\u7CFB\u7D71\u7BA1\u7406\u54E1 \xB7 \u904A\u6232\u6A21\u5F0F\u5C31\u7DD2\uFF09",
          open_menu: "\u958B\u555F\u63A7\u5236\u9762\u677F",
          toggle_show: "\u986F\u793A / \u96B1\u85CF\u5C0F\u9ED1\u8C93",
          pause_guard: "\u66AB\u505C\u76E3\u807D\u4E26\u96B1\u85CF\uFF08\u904A\u6232\u53CD\u4F5C\u5F0A\u8B77\u822A\uFF09",
          admin_ready: "\u2713 \u5DF2\u4EE5\u7CFB\u7D71\u7BA1\u7406\u54E1\u57F7\u884C\uFF08\u904A\u6232\u9375\u9F20\u5C31\u7DD2\uFF09",
          admin_restart: "\u4EE5\u7CFB\u7D71\u7BA1\u7406\u54E1\u91CD\u555F\uFF08\u64F7\u53D6\u904A\u6232\u9375\u9F20\uFF09",
          click_through_windows: "\u9396\u5B9A\u6ED1\u9F20\u7A7F\u900F\uFF08\u6309\u4F4F Alt \u53EF\u66AB\u6642\u64CD\u4F5C\uFF09",
          click_through_macos: "\u9396\u5B9A\u6ED1\u9F20\u7A7F\u900F\uFF08\u6309\u4F4F Option \u53EF\u66AB\u6642\u64CD\u4F5C\uFF09",
          hover_fade_menu: "\u906E\u64CB\u900F\u8996\uFF08\u61F8\u505C\u8B8A\u900F\u660E\uFF09",
          hover_fade_off: "\u95DC\u9589\uFF08\u9810\u8A2D\uFF09",
          hover_fade_ctrl_windows: "\u6309\u4F4F Ctrl + \u61F8\u505C\u8B8A\u900F\u660E\uFF08\u4FDD\u7559\u5DE6\u53F3\u9375\u4E92\u52D5\uFF09",
          hover_fade_ctrl_macos: "\u6309\u4F4F \u2303 Control + \u61F8\u505C\u8B8A\u900F\u660E\uFF08\u4FDD\u7559\u5DE6\u53F3\u9375\u4E92\u52D5\uFF09",
          hover_fade_locked: "\u7A7F\u900F\u9396\u5B9A\u6642\u81EA\u52D5\u61F8\u505C\u8B8A\u900F\u660E\uFF08\u672A\u9396\u652F\u63F4 Ctrl\uFF09",
          privacy_guard: "\u8F38\u5165\u5BC6\u78BC\u81EA\u52D5\u9589\u773C\u9632\u5077\u7ABA",
          key_bubbles: "\u986F\u793A\u61F8\u6D6E\u6309\u9375\u6C23\u6CE1",
          sound_toggle: "\u6478\u982D\u547C\u5695\u8072",
          idle_purr_toggle: "\u5F85\u6A5F\u8E29\u5976\u547C\u5695\u8072",
          typing_sound_toggle: "\u6253\u5B57\u9375\u9F20\u97F3\u6548",
          switch_animation_toggle: "\u89D2\u8272\u5207\u63DB",
          volume_menu: "\u97F3\u91CF\u8207\u975C\u97F3",
          sound_muted: "\u975C\u97F3\uFF08\u95DC\u9589\u5168\u90E8\u8072\u97F3\uFF09",
          always_on_top: "\u59CB\u7D42\u7F6E\u9802\u986F\u793A",
          yield_on_fullscreen: "\u5168\u87A2\u5E55\u6642\u81EA\u52D5\u9000\u8B93\uFF08\u5F71\u7247/\u904A\u6232\u4E0D\u906E\u64CB\uFF09",
          autostart: "\u958B\u6A5F\u81EA\u52D5\u555F\u52D5",
          autostart_admin: "\u4EE5\u7CFB\u7D71\u7BA1\u7406\u54E1\u958B\u6A5F\u81EA\u555F\uFF08\u514D UAC\uFF09",
          mcp_toggle: "\u958B\u555F MCP \u64F4\u5145\u670D\u52D9",
          obs_menu: "OBS \u900F\u660E\u76F4\u64AD\u6E90",
          obs_toggle: "\u958B\u555F OBS \u900F\u660E\u76F4\u64AD\u6E90 (127.0.0.1:{port})",
          obs_hide_pet: "\u50C5 OBS \u986F\u793A\uFF08\u96B1\u85CF\u684C\u9762\u8C93\uFF09",
          obs_open_browser: "\u5728\u700F\u89BD\u5668\u4E2D\u9810\u89BD OBS \u900F\u660E\u6E90",
          live_capture_toggle: "\u958B\u555F\u76F4\u64AD\u4F34\u4FB6\u6355\u7372\u8996\u7A97 (DadaKitty Live)",
          live_hide_pet: "\u50C5\u76F4\u64AD\u7A97\u986F\u793A\uFF08\u96B1\u85CF\u684C\u9762\u8C93\uFF09",
          obs_eye_anchor_menu: "OBS / \u76F4\u64AD\u8996\u7DDA\u4F4D\u7F6E",
          breed_menu: "\u89D2\u8272\u5916\u89C0",
          breed_custom_menu: "\u81EA\u8A02\u5916\u89C0 ({count})",
          breed_page: "\u66F4\u591A\u81EA\u8A02 ({from}\u2013{to})",
          appearance_menu: "\u5916\u89C0\u8207\u4E92\u52D5",
          scale_menu: "\u7E2E\u653E\u5927\u5C0F",
          scale_25: "25%\uFF08\u8FF7\u4F60\uFF09",
          scale_50: "50%\uFF08\u5C0F\u5DE7\uFF09",
          scale_75: "75%\uFF08\u9069\u4E2D\uFF09",
          scale_100: "100%\uFF08\u9810\u8A2D\uFF09",
          scale_125: "125%\uFF08\u504F\u5927\uFF09",
          scale_150: "150%\uFF08\u5927\u865F\uFF09",
          kb_menu: "\u9375\u76E4\u914D\u5217\u8207\u65B9\u5411",
          kb_65: "65% \u7DCA\u6E4A\u9375\u76E4",
          kb_98: "98 \u9375\u7DCA\u6E4A\u914D\u5217\uFF08\u542B\u6578\u5B57\u5340\uFF09",
          kb_108: "108 \u9375\u5168\u5C3A\u5BF8\uFF08\u542B\u6578\u5B57\u5340\uFF09",
          kb_macbook: "MacBook \u5C08\u5C6C\u9375\u76E4",
          kb_cat: "\u9762\u5411\u8C93\u54AA\uFF08180\xB0 \u771F\u5BE6\u8996\u89D2\uFF09",
          kb_viewer: "\u9762\u5411\u89C0\u773E\uFF08\u6B63\u5411\u5B57\u6BCD\u6613\u8B80\uFF09",
          tail_menu: "\u5C3E\u5DF4\u62CD\u9375\u6A21\u5F0F",
          tail_smart: "\u667A\u6167\u7B2C\u4E09\u96BB\u624B\uFF08\u5FD9\u6642\u51FA\u5C3E\uFF09",
          tail_custom: "\u81EA\u8A02\u5C3E\u5DF4\u6309\u9375",
          tail_edge: "\u8FD1\u5C3E\u908A\u7DE3\u5340\uFF08\u4E0D\u62C6 WASD\uFF09",
          tail_off: "\u50C5\u64FA\u52D5\u4E0D\u62CD\u9375",
          tail_pick: "\u{1F43E} \u5728\u9375\u76E4\u4E0A\u9EDE\u9078\u5C3E\u5DF4\u6309\u9375\u2026",
          lang_menu: "\u4ECB\u9762\u8A9E\u8A00 / Language",
          lang_auto: "\u8DDF\u96A8\u7CFB\u7D71\u8A9E\u8A00",
          fps_menu: "\u5E40\u7387\u6A21\u5F0F",
          fps_auto: "\u667A\u6167 60 FPS\uFF08\u904A\u6232/CAD \u81EA\u52D5\u7701\u96FB \xB7 \u9810\u8A2D\uFF09",
          fps_60: "\u59CB\u7D42 60 FPS\uFF08\u4E0D\u81EA\u52D5\u964D\u5E40\uFF09",
          fps_30: "\u7701\u96FB 30 FPS\uFF08\u820A\u96FB\u8166\u63A8\u85A6\uFF09",
          reset_pos: "\u91CD\u8A2D\u4F4D\u7F6E\u5230\u53F3\u4E0B\u89D2",
          desktop_shortcut: "\u5EFA\u7ACB\u684C\u9762\u6377\u5F91 (DadaKitty)",
          mac_input_menu: "\u9375\u76E4\u76E3\u807D\u8207\u6B0A\u9650",
          mac_reset_perms: "\u91CD\u8A2D\u820A\u6B0A\u9650\u4E26\u91CD\u65B0\u6388\u6B0A\uFF08\u5347\u7D1A\u5F8C\u7121\u52D5\u756B\u9EDE\u6B64\uFF09",
          mac_reconnect: "\u91CD\u65B0\u9023\u7DDA\u9375\u76E4\u76E3\u807D\uFF08\u76F8\u5BB9 Karabiner\uFF09",
          mac_diag: "\u6AA2\u8996\u9375\u76E4\u76E3\u807D\u8207\u6B0A\u9650\u8A3A\u65B7",
          mac_open_listen: "\u958B\u555F\u300C\u8F38\u5165\u76E3\u63A7\u300D\u96B1\u79C1\u8A2D\u5B9A",
          mac_open_ax: "\u958B\u555F\u300C\u8F14\u52A9\u4F7F\u7528\u300D\u96B1\u79C1\u8A2D\u5B9A",
          check_update: "\u6AA2\u67E5\u66F4\u65B0 (v{ver})",
          interact_menu: "\u966A\u4F34\u8207\u4E92\u52D5",
          system_menu: "\u504F\u597D\u8207\u7CFB\u7D71",
          quit: "\u7D50\u675F DadaKitty",
          feed_treat: "\u{1F41F} \u9935\u4E00\u6839\u8C93\u689D"
        },
        fishing: {
          catch_drumstick_name: "\u9BAE\u5AE9\u5927\u96DE\u817F",
          catch_drumstick_short: "\u9999\u5AE9\u96DE\u817F",
          catch_drumstick_callout: "\u{1F357} \u9999\u5674\u5674\u7684\u5927\u96DE\u817F\u51FA\u7210\u5566\uFF01",
          catch_drumstick_desc: "\u91D1\u9EC3\u9165\u8106\u7684\u9999\u5AE9\u5927\u96DE\u817F\uFF0C\u91E3\u5230\u5373\u81EA\u52D5\u88FD\u6210\u9BAE\u96DE\u8089\u8C93\u689D\uFF01",
          catch_salmon_name: "\u6D3B\u8E66\u5927\u9BAD\u9B5A",
          catch_salmon_short: "\u6D3B\u9BAD\u9B5A",
          catch_salmon_callout: "\u{1F363} \u54C7\uFF01\u6D3B\u8E66\u4E82\u8DF3\u7684\u80A5\u7F8E\u5927\u9BAD\u9B5A\uFF01",
          catch_salmon_desc: "\u525B\u51FA\u6C34\u9084\u5728\u7529\u5C3E\u6399\u624E\u7684\u65B0\u9BAE\u9BAD\u9B5A\uFF0C\u91E3\u5230\u5373\u81EA\u52D5\u88FD\u6210\u9BAD\u9B5A\u8C93\u689D\uFF01",
          catch_lobster_name: "\u9738\u738B\u6D3B\u9F8D\u8766",
          catch_lobster_short: "\u9738\u738B\u9F8D\u8766",
          catch_lobster_callout: "\u{1F99E} \u593E\u624B\u8B66\u544A!! \u9738\u738B\u6D3B\u9F8D\u8766\uFF01",
          catch_lobster_desc: "\u7A00\u6709\u9BAE\u6D3B\u5927\u9F8D\u8766\uFF0C\u63EE\u821E\u96D9\u9257\u6399\u624E\uFF0C\u91E3\u5230\u5373\u81EA\u52D5\u88FD\u6210\u8C6A\u83EF\u9BAE\u9F8D\u8766\u8C93\u689D\uFF01",
          catch_crown_name: "\u5931\u843D\u7684\u9EC3\u91D1\u7687\u51A0",
          catch_crown_short: "\u9EC3\u91D1\u7687\u51A0",
          catch_crown_callout: "\u{1F451} \u5947\u8E5F\uFF01\uFF01\u91E3\u5230\u9EC3\u91D1\u7687\u51A0\uFF01",
          catch_crown_desc: "\u6C89\u7761\u6C60\u5E95\u7684\u9EC3\u91D1\u5C0F\u7687\u51A0\uFF0C\u53EF\u81EA\u7531\u9078\u64C7\u7D66\u5C0F\u8C93\u914D\u6234\u6216\u6458\u4E0B\uFF01",
          rarity_common: "\u5E38\u898B",
          rarity_uncommon: "\u512A\u826F",
          rarity_rare: "\u7A00\u6709",
          rarity_epic: "\u53F2\u8A69",
          rarity_legendary: "\u50B3\u8AAA",
          loot_treat: "{flavor}\u8C93\u689D \xD71",
          loot_ticket: "\u5E78\u904B\u91E3\u5238 (+1 \u6B21)",
          quality_silver: "\u2605 \u9280\u661F",
          quality_gold: "\u2605 \u91D1\u661F",
          quality_iridium: "\u2605 \u92A5\u661F",
          quality_fresh: "\u2606 \u65B0\u9BAE",
          quality_legend: "\u{1F451} \u50B3\u8AAA",
          toast_earned_cast: "\u2328\uFE0F \u6309\u9375\u6EFF {keys} \u6B21\uFF01+{count} \u6B21\u91E3\u9B5A",
          toast_earned_cast_short: "\u2328\uFE0F +{count} \u6B21\u91E3\u9B5A",
          toast_exchanged_treat: "\u2728 \u514C\u63DB {icon} {flavor} \xD71",
          toast_lucky_buff: "\u2728 \u5E78\u904B\u52A0\u6301\uFF01\u4E0B {count} \u7AFF\u7A00\u6709\u7206\u7387\u63D0\u5347",
          toast_crown_worn: "\u{1F451} \u5DF2\u6234\u4E0A\u9EC3\u91D1\u7687\u51A0\uFF01",
          toast_crown_removed: "\u{1F392} \u5DF2\u6458\u4E0B\u9EC3\u91D1\u7687\u51A0",
          toast_gold_rod_on: "\u2728 \u5DF2\u88DD\u5099\u9EC3\u91D1\u9B5A\u7AFF\uFF01",
          toast_gold_rod_off: "\u{1F3A3} \u5DF2\u5207\u56DE\u666E\u901A\u9B5A\u7AFF",
          toast_crown_bite: "\u{1F451} \u91D1\u5149\u9583\u8000!! \u5FEB\u63A5\u7BA1!",
          toast_max_cast: "\u2605 MAX \u5B8C\u7F8E\u62CB\u7AFF!",
          toast_reel_bar_start: "HIT! \u63A5\u7BA1\u62C9\u7AFF",
          toast_reel_wheel_start: "\u{1F5B1}\uFE0F \u7DA0\u71C8\u731B\u6413\u6EFE\u8F2A!",
          toast_cat_auto: "\u55B5\uFF01\u6211\u81EA\u5DF1\u62C9\uFF01",
          toast_cat_auto_crown: "\u55B5\u55DA!! \u91D1\u5149\u9583\u9583\uFF0C\u6211\u4F86\u6488!!",
          toast_jig: "\u6643\u6643\u6D6E\u6F02 ({cur}/{max})",
          toast_jig_idle: "\u8F15\u8F15\u6643\u4E86\u6643\u6D6E\u6F02~",
          toast_wheel_jig: "\u6416\u8F2A\u9017\u9B5A ({cur}/{max})",
          toast_wheel_green: "\u{1F7E2} \u7DA0\u71C8\uFF01\u5FEB\u6413\u6EFE\u8F2A!",
          toast_chest_locked: "\u{1F381} \u5BF6\u7BB1\u9396\u5B9A!",
          toast_use_wheel: "\u8ACB\u6413\u6ED1\u9F20\u6EFE\u8F2A\u6536\u7DDA~",
          toast_crown_first: "\u2728 +{casts}\u6B21\u91E3\u9B5A \xB7 \u7372\u5F97\u9EC3\u91D1\u9B5A\u7AFF\uFF01",
          toast_crown_repeat: "\u{1F451} +{casts}\u6B21\u91E3\u9B5A\uFF01",
          notice_no_casts_typing: "\u2328\uFE0F \u6B21\u6578\u7528\u5B8C \xB7 \u7E7C\u7E8C\u6253\u5B57\u9084\u5DEE {rem} \u9375 +1 \u6B21",
          notice_no_casts_hint: "\u{1F3A3} \u6B21\u6578\u7528\u5B8C \xB7 \u5728\u9078\u55AE\u958B\u555F\u300C{keys}\u6309\u9375=1\u6B21\u91E3\u9B5A\u300D\u6522\u6B21\u6578",
          escape_missed_bite: "\u932F\u904E\u4E86\u54AC\u9264\u6642\u6A5F\uFF0C\u9B5A\u5152\u6E9C\u8D70\u5566\uFF01",
          escape_line_snap: "\u{1F4A5} \u5F35\u529B\u7206\u8868\u65B7\u7DDA\uFF01\u7D05\u71C8\u731B\u885D\u6642\u9B06\u624B\u6D29\u529B~",
          escape_too_slow: "\u{1F4A6} \u6536\u7DDA\u592A\u6162\uFF0C\u88AB\u9B5A\u6E9C\u8D70\u4E86",
          escape_fish_fled: "{fish} \u592A\u6ED1\u6E9C\uFF0C\u6399\u812B\u8DD1\u6389\u4E86\uFF01",
          escape_banner: "\u{1F4A6} \u812B\u9264\u4E86 \xB7 \u9B5A\u5152\u6E9C\u8D70\u5566",
          hud_charge_max: "\u2605 MAX! \u9B06\u624B\u62CB\u7AFF",
          hud_charge_pct: "\u84C4\u529B {pct}%",
          hud_bite_wheel_crown: "\u{1F451} \u9EC3\u91D1\u7687\u51A0! \u6413\u6EFE\u8F2A\u63A5\u7BA1!",
          hud_bite_wheel: "\u{1F5B1}\uFE0F \u6413\u6EFE\u8F2A / \u9EDE\u64CA\u63A5\u7BA1!",
          hud_bite_bar_crown: "\u{1F451} \u9EC3\u91D1\u7687\u51A0! \u9EDE\u64CA\u63A5\u7BA1!",
          hud_bite_bar_companion: "\u9EDE\u64CA / \u7A7A\u767D\u9375 \u4ECB\u5165\u62C9\u7AFF!",
          hud_bite_bar_manual: "\u5FEB\u9EDE / \u6309\u7A7A\u767D\u9375 \u63D0\u7AFF!",
          wheel_rush_crown: "\u{1F534} \u6697\u6D41\u62C9\u626F \xB7 \u505C\u6EFE!",
          wheel_rush: "\u{1F534} \u5287\u70C8\u6399\u624E \xB7 \u505C\u6EFE!",
          wheel_warn: "\u{1F7E1} \u9810\u8B66 \xB7 \u6E96\u5099\u505C\u6EFE",
          wheel_calm: "\u{1F7E2} \u7DA0\u71C8 \xB7 \u731B\u6413\u6EFE\u8F2A",
          wheel_tension: "\u5F35\u529B {pct}%",
          wheel_dist: "\u5269 {dist} m",
          wheel_reel_pct: "\u6536\u7DDA {pct}%",
          wheel_tip_release: "\u270B \u9B06\u958B\u6EFE\u8F2A\u6D29\u529B",
          wheel_tip_scroll: "\u{1F5B1}\uFE0F \u731B\u6413\u6EFE\u8F2A\u6536\u7DDA",
          wheel_controls: "\u4E0A\u4E0B\u6EFE\u8F2A / \u65B9\u5411\u9375",
          bar_drag_title: "\u6309\u4F4F\u62D6\u52D5\u79FB\u52D5\u5C0F\u8C93\u548C\u6C60\u5858",
          bar_casts_unlimited_title: "\u6E2C\u8A66\u7248\u5DF2\u958B\u653E\u7121\u9650\u91E3\u9B5A\u6B21\u6578",
          bar_casts_title: "\u5728\u9078\u55AE\u958B\u555F\u300C\u6309\u9375\u6522\u6B21\u6578\u300D\u5F8C\uFF0C\u6BCF\u6309\u9375 {keys} \u6B21\u81EA\u52D5 +1 \u6B21\u91E3\u9B5A\uFF08\u5BC6\u78BC\u6846\u81EA\u52D5\u66AB\u505C\u8A08\u6578\uFF09",
          bar_exit: "\u2715 \u9000\u51FA",
          bar_exit_title: "\u9000\u51FA\u91E3\u9B5A\u6A21\u5F0F (Esc)",
          test_picker_title: "\u6E2C\u8A66\u6A21\u5F0F\uFF1A\u6307\u5B9A\u6BCF\u6B21\u5FC5\u91E3\u5230\u7684\u6F01\u7372",
          test_random: "\u{1F3B2} \u96A8\u6A5F",
          test_random_btn: "\u{1F3AF} \u96A8\u6A5F",
          test_item_drumstick: "\u{1F357} \u96DE\u817F",
          test_item_salmon: "\u{1F363} \u9BAD\u9B5A",
          test_item_lobster: "\u{1F99E} \u9F8D\u8766",
          test_item_crown: "\u{1F451} \u7687\u51A0",
          test_bite_title: "\u6E2C\u8A66\u5FEB\u6377\uFF1A\u6309\u76EE\u524D\u6240\u9078\u76EE\u6A19\u7ACB\u523B\u54AC\u9264",
          crown_choice_title: "\u{1F451} \u9EC3\u91D1\u7687\u51A0\uFF01",
          crown_choice_first: "\u{1F451} +{casts}\u6B21 & \u9EC3\u91D1\u9B5A\u7AFF\uFF01",
          crown_choice_repeat: "\u{1F451} \u9EC3\u91D1\u7687\u51A0\uFF01+{casts}\u6B21",
          crown_wear_now: "\u{1F451} \u7ACB\u523B\u6234\u4E0A",
          crown_keep_bag: "\u{1F392} \u5148\u4E0D\u6234"
        }
      };
    }
  });

  // ../../../projects/DadaKitty-src/locales/ja-JP.json
  var require_ja_JP = __commonJS({
    "../../../projects/DadaKitty-src/locales/ja-JP.json"(exports, module) {
      module.exports = {
        _version: 1,
        meta: {
          name: "\u65E5\u672C\u8A9E",
          code: "ja-JP"
        },
        menu: {
          header: "\u{1F408}\u200D\u2B1B DadaKitty \u9ED2\u732B",
          close_title: "\u30E1\u30CB\u30E5\u30FC\u3092\u9589\u3058\u308B (Esc)",
          tab_appearance: "\u{1F431} \u898B\u305F\u76EE\u30FB\u53CD\u5FDC",
          tab_system: "\u2699\uFE0F \u30AD\u30FC\u30FBOBS\u30FB\u8A2D\u5B9A",
          tab_looks: "\u5916\u89B3",
          tab_interact: "\u64CD\u4F5C",
          tab_sys: "\u8A2D\u5B9A",
          section_breed: "\u30AD\u30E3\u30E9\u30AF\u30BF\u30FC",
          breed_mcp_title: "MCP \u9023\u643A\u3067 AI \u30AB\u30B9\u30BF\u30E0\u30B9\u30AD\u30F3\u306B\u5BFE\u5FDC",
          breed_collapse_title: "\u30AD\u30E3\u30E9\u30AF\u30BF\u30FC\u4E00\u89A7\u3092\u958B\u9589",
          section_style: "\u30B9\u30BF\u30A4\u30EB\u30FB\u63CF\u753B",
          render_mode_short: "\u63CF\u753B\u30E2\u30FC\u30C9",
          render_3d_short: "3D \u7ACB\u4F53",
          render_2d_short: "2D \u30AF\u30E9\u30B7\u30C3\u30AF",
          collar_short: "\u9996\u8F2A\u30D9\u30EB",
          headphone_short: "\u30D8\u30C3\u30C9\u30BB\u30C3\u30C8",
          headphone_auto_short: "\u81EA\u52D5",
          headphone_on_short: "\u5E38\u6642",
          tablet_short: "\u30DA\u30F3\u30BF\u30D6",
          tablet_auto_short: "\u81EA\u52D5",
          tablet_mouse_short: "\u30DE\u30A6\u30B9",
          tablet_on_short: "\u5E38\u6642",
          gamepad_short: "\u30B3\u30F3\u30C8\u30ED\u30FC\u30E9\u30FC",
          gamepad_auto_short: "\u81EA\u52D5",
          gamepad_off_short: "OFF",
          gamepad_on_short: "\u5E38\u6642",
          section_keyboard: "\u30AD\u30FC\u30DC\u30FC\u30C9\u30FB\u3057\u3063\u307D",
          section_kb_only: "\u30AD\u30FC\u30DC\u30FC\u30C9",
          section_peripherals_tail: "\u30C7\u30D0\u30A4\u30B9\u30FB\u3057\u3063\u307D",
          section_toggle_title: "\u958B\u9589\u3059\u308B",
          kb_layout_short: "\u914D\u5217",
          kb_orient_short: "\u8996\u70B9",
          kb_65_short: "65%",
          kb_98_short: "98",
          kb_108_short: "108",
          section_companion: "\u53CD\u5FDC\u30FB\u30AC\u30FC\u30C9",
          section_emotions: "\u8868\u60C5\u30A2\u30AF\u30B7\u30E7\u30F3",
          emotions_obs_title: "\u30C7\u30B9\u30AF\u30C8\u30C3\u30D7\u30FBOBS\u30FB\u914D\u4FE1\u7A93\u306B\u30EA\u30A2\u30EB\u30BF\u30A4\u30E0\u540C\u671F",
          emotion_happy: "\u3046\u308C\u3057\u3044",
          emotion_angry: "\u3077\u3093\u3077\u3093",
          emotion_boop: "\u304F\u3057\u3083\u307F",
          emotion_chin: "\u30CF\u30FC\u30C8",
          emotion_dizzy: "\u3081\u307E\u3044",
          emotion_sleep: "\u306D\u3080\u3044",
          toggle_emotion_hotkeys: "\u8868\u60C5\u30AD\u30FC",
          obs_sync_hint: "\u306A\u3067\u308B\u30FB\u3064\u3064\u304F\u30FB\u8868\u60C5\u30AD\u30FC\u3082 OBS \u306B\u540C\u671F\u3055\u308C\u307E\u3059",
          toggle_lock_short: "\u30AF\u30EA\u30C3\u30AF\u900F\u904E\u30ED\u30C3\u30AF",
          section_general: "\u4E00\u822C\u8A2D\u5B9A",
          fps_short: "FPS \u4E0A\u9650",
          lang_short: "\u8A00\u8A9E",
          reset_pos_short: "\u4F4D\u7F6E\u30EA\u30BB\u30C3\u30C8",
          desktop_shortcut_short: "\u30A2\u30A4\u30B3\u30F3\u4F5C\u6210",
          admin_restart: "\u7BA1\u7406\u8005\u3068\u3057\u3066\u518D\u8D77\u52D5\uFF08\u30B2\u30FC\u30E0\u5165\u529B\u7528\uFF09",
          admin_ready: "\u2713 \u7BA1\u7406\u8005\u6A29\u9650\u3067\u5B9F\u884C\u4E2D",
          admin_pill: "\u30B2\u30FC\u30E0\u6A29\u9650",
          admin_pill_ready: "\u6A29\u9650OK",
          mac_input_diag: "\u5165\u529B\u76E3\u8996\u8A3A\u65AD\uFF08\u30AD\u30FC\u7121\u53CD\u5FDC\u306E\u4FEE\u5FA9\uFF09",
          wayland_input_hint: "Wayland \u30B0\u30ED\u30FC\u30D0\u30EB\u5165\u529B\u8A2D\u5B9A\uFF08\u30B3\u30DE\u30F3\u30C9\u3092\u30B3\u30D4\u30FC\u3057\u3066\u518D\u30ED\u30B0\u30A4\u30F3\uFF09",
          section_mcp: "AI \u30BF\u30B9\u30AF\u9023\u643A & MCP",
          section_obs: "OBS \u900F\u904E\u30BD\u30FC\u30B9",
          copy_obs_short: "\u30BD\u30FC\u30B9 URL \u3092\u30B3\u30D4\u30FC",
          breed_label: "\u30B9\u30AD\u30F3\uFF08MCP \u30AB\u30B9\u30BF\u30E0\u5BFE\u5FDC\uFF09",
          render_mode_label: "\u63CF\u753B\u30E2\u30FC\u30C9\uFF083D / 2D\uFF09",
          render_3d: "\u2728 3D \u30D5\u30A3\u30AE\u30E5\u30A2",
          render_3d_title: "Three.js 3D \u7ACB\u4F53\u30D5\u30A3\u30AE\u30E5\u30A2",
          render_2d: "\u{1F3A8} 2D \u30AF\u30E9\u30B7\u30C3\u30AF",
          render_2d_title: "\u8EFD\u91CF\u306A 2D \u624B\u63CF\u304D\u30A4\u30E9\u30B9\u30C8",
          collar_label: "3D \u9996\u8F2A\u30D9\u30EB",
          collar_none: "\u306A\u3057",
          collar_red: "\u8D64",
          collar_blue: "\u9752",
          collar_pink: "\u6843",
          collar_green: "\u7DD1",
          headphone_label: "\u30B2\u30FC\u30DF\u30F3\u30B0\u30D8\u30C3\u30C9\u30BB\u30C3\u30C8",
          headphone_off: "OFF",
          headphone_auto: "\u{1F3AE} \u30B2\u30FC\u30E0\u81EA\u52D5",
          headphone_on: "\u{1F3A7} \u5E38\u6642",
          eye_gaze_short: "\u8996\u7DDA\u8FFD\u5F93",
          eye_gaze_screen: "\u753B\u9762\u57FA\u6E96",
          eye_gaze_window: "\u30AB\u30FC\u30BD\u30EB\u76F4\u8996",
          eye_gaze_screen_title: "\u753B\u9762\u4E2D\u592E\u3092\u57FA\u6E96\u306B\u30AB\u30FC\u30BD\u30EB\u3092\u8FFD\u5F93\u3057\u3001\u7AEF\u7F6E\u304D\u3067\u3082\u767D\u76EE\u3092\u9632\u6B62\u3002\u8FD1\u3065\u304F\u3068\u81EA\u7136\u306B\u76EE\u3092\u5408\u308F\u305B\u307E\u3059",
          eye_gaze_window_title: "\u732B\u306E\u4F4D\u7F6E\u304B\u3089\u5B9F\u969B\u306E\u30AB\u30FC\u30BD\u30EB\u65B9\u5411\u3092\u76F4\u63A5\u898B\u307E\u3059\uFF08\u5F93\u6765\u65B9\u5F0F\u30FB\u4E2D\u592E\u914D\u7F6E\u306B\u304A\u3059\u3059\u3081\uFF09",
          toggle_privacy: "\u30D1\u30B9\u30EF\u30FC\u30C9\u5165\u529B\u6642\u306B\u76EE\u96A0\u3057",
          toggle_bubbles: "\u30AD\u30FC\u5165\u529B\u30D0\u30D6\u30EB\u8868\u793A",
          toggle_lock_windows: "\u30AF\u30EA\u30C3\u30AF\u900F\u904E\u30ED\u30C3\u30AF\uFF08Alt \u3067\u89E3\u9664\uFF09",
          toggle_lock_macos: "\u30AF\u30EA\u30C3\u30AF\u900F\u904E\u30ED\u30C3\u30AF\uFF08Option \u3067\u89E3\u9664\uFF09",
          hover_fade_short: "\u30DB\u30D0\u30FC\u900F\u904E",
          hover_fade_off: "\u30AA\u30D5",
          hover_fade_off_title: "\u30DB\u30D0\u30FC\u900F\u904E\u3092\u7121\u52B9\u306B\u3059\u308B",
          hover_fade_ctrl_windows: "Ctrl",
          hover_fade_ctrl_macos: "\u2303",
          hover_fade_ctrl_title_windows: "Ctrl \u3092\u62BC\u3057\u306A\u304C\u3089\u732B\u306B\u30AB\u30FC\u30BD\u30EB\u3092\u5408\u308F\u305B\u308B\u3068\u534A\u900F\u660E\uFF06\u4E00\u6642\u900F\u904E\uFF08\u901A\u5E38\u6642\u306E\u5DE6\u53F3\u30AF\u30EA\u30C3\u30AF\u306F\u305D\u306E\u307E\u307E\uFF09",
          hover_fade_ctrl_title_macos: "\u2303 Control \u3092\u62BC\u3057\u306A\u304C\u3089\u732B\u306B\u30AB\u30FC\u30BD\u30EB\u3092\u5408\u308F\u305B\u308B\u3068\u534A\u900F\u660E\uFF06\u4E00\u6642\u900F\u904E\uFF08\u901A\u5E38\u6642\u306E\u5DE6\u53F3\u30AF\u30EA\u30C3\u30AF\u306F\u305D\u306E\u307E\u307E\uFF09",
          hover_fade_locked: "\u30ED\u30C3\u30AF\u6642",
          hover_fade_locked_title_windows: "\u30AF\u30EA\u30C3\u30AF\u900F\u904E\u30ED\u30C3\u30AF\u4E2D\u306F\u30DB\u30D0\u30FC\u3067\u81EA\u52D5\u534A\u900F\u660E\uFF08Alt \u9577\u62BC\u3057\u3067\u5143\u306B\u623B\u3057\u3066\u64CD\u4F5C\uFF09\u3002\u672A\u30ED\u30C3\u30AF\u6642\u306F Ctrl\uFF0B\u30DB\u30D0\u30FC\u5BFE\u5FDC",
          hover_fade_locked_title_macos: "\u30AF\u30EA\u30C3\u30AF\u900F\u904E\u30ED\u30C3\u30AF\u4E2D\u306F\u30DB\u30D0\u30FC\u3067\u81EA\u52D5\u534A\u900F\u660E\uFF08Option \u9577\u62BC\u3057\u3067\u5143\u306B\u623B\u3057\u3066\u64CD\u4F5C\uFF09\u3002\u672A\u30ED\u30C3\u30AF\u6642\u306F \u2303 Control\uFF0B\u30DB\u30D0\u30FC\u5BFE\u5FDC",
          toggle_sound: "\u306A\u3067\u306A\u3067\u30B4\u30ED\u30B4\u30ED\u97F3",
          toggle_idle_purr: "\u5F85\u6A5F\u3075\u307F\u3075\u307F\u30B4\u30ED\u30B4\u30ED\u97F3",
          toggle_typing_sound: "\u30BF\u30A4\u30D4\u30F3\u30B0\uFF06\u30AF\u30EA\u30C3\u30AF\u97F3",
          toggle_switch_animation: "\u30AD\u30E3\u30E9\u30AF\u30BF\u30FC\u5207\u308A\u66FF\u3048",
          volume_label: "\u97F3\u91CF",
          volume_reset_title: "\u30AF\u30EA\u30C3\u30AF\u3067 100% \u306B\u623B\u3059",
          mute_toggle: "\u30DF\u30E5\u30FC\u30C8",
          mute_title: "\u30DF\u30E5\u30FC\u30C8\u5207\u66FF",
          muted_short: "\u6D88\u97F3",
          toggle_top: "\u5E38\u306B\u6700\u524D\u9762\u306B\u8868\u793A",
          toggle_yield_fullscreen: "\u5168\u753B\u9762\u6642\u306B\u81EA\u52D5\u9000\u907F",
          toggle_autostart: "\u30ED\u30B0\u30A4\u30F3\u6642\u306B\u81EA\u52D5\u8D77\u52D5",
          toggle_autostart_admin: "\u7BA1\u7406\u8005\u6A29\u9650\u3067\u81EA\u52D5\u8D77\u52D5",
          toggle_autostart_admin_title: "\u8A2D\u5B9A\u6642\u306E\u307F UAC \u304C 1 \u56DE\u8868\u793A\u3055\u308C\u3001\u4EE5\u964D\u306F\u30ED\u30B0\u30A4\u30F3\u6642\u306B\u78BA\u8A8D\u306A\u3057\u3067\u7BA1\u7406\u8005\u8D77\u52D5\u3057\u307E\u3059",
          pause_hotkey_label: "\u4E00\u6642\u505C\u6B62\u30B7\u30E7\u30FC\u30C8\u30AB\u30C3\u30C8",
          pause_hotkey_title: "\u30AF\u30EA\u30C3\u30AF\u5F8C\u306B\u30AD\u30FC\u3092\u62BC\u3057\u3066\u8A2D\u5B9A\uFF08\u76E3\u8996\u3092\u4E00\u6642\u505C\u6B62\u3057\u3066\u975E\u8868\u793A\u30FB\u518D\u62BC\u3057\u3067\u518D\u958B\uFF0FEsc \u3067\u30AD\u30E3\u30F3\u30BB\u30EB\uFF09",
          pause_hotkey_recording: "\u30AD\u30FC\u3092\u5165\u529B\u2026",
          pause_hotkey_unset: "\u672A\u8A2D\u5B9A",
          pause_hotkey_clear: "\u30B7\u30E7\u30FC\u30C8\u30AB\u30C3\u30C8\u3092\u30AF\u30EA\u30A2",
          pause_hotkey_conflict: "\u26A0 \u4ED6\u306E\u30A2\u30D7\u30EA\u3067\u4F7F\u7528\u4E2D\u306E\u305F\u3081\u5225\u306E\u7D44\u307F\u5408\u308F\u305B\u3092\u304A\u8A66\u3057\u304F\u3060\u3055\u3044",
          kb_label: "\u30AD\u30FC\u30DC\u30FC\u30C9\u914D\u5217\u3068\u8996\u70B9",
          kb_65: "65% \u30B3\u30F3\u30D1\u30AF\u30C8",
          kb_98: "98 \u30B3\u30F3\u30D1\u30AF\u30C8",
          kb_108: "108 \u30D5\u30EB\u30B5\u30A4\u30BA",
          kb_macbook: "MacBook",
          kb_finish: "MacBook \u914D\u8272",
          kb_black: "\u30D6\u30E9\u30C3\u30AF",
          kb_white: "\u30DB\u30EF\u30A4\u30C8",
          pointer: "\u30DD\u30A4\u30F3\u30C6\u30A3\u30F3\u30B0",
          mouse: "\u30DE\u30A6\u30B9",
          trackpad: "\u30C8\u30E9\u30C3\u30AF\u30D1\u30C3\u30C9",
          pad_unavailable: "\u63A5\u89E6\u4F4D\u7F6E\u3092\u53D6\u5F97\u3067\u304D\u307E\u305B\u3093\u3002\u30AF\u30EA\u30C3\u30AF\u306F\u8868\u793A\u3055\u308C\u307E\u3059\u3002",
          kb_cat: "\u732B\u76EE\u7DDA",
          kb_viewer: "\u8996\u8074\u8005\u76EE\u7DDA",
          tail_label: "\u3057\u3063\u307D\u30BF\u30A4\u30D4\u30F3\u30B0",
          tail_smart: "\u30B9\u30DE\u30FC\u30C8",
          tail_custom: "\u30AB\u30B9\u30BF\u30E0",
          tail_edge: "\u53F3\u7AEF\u30AD\u30FC",
          tail_off: "OFF",
          tail_badge_smart: "\u30B9\u30DE\u30FC\u30C8\u88DC\u52A9",
          tail_badge_custom: "\u6307\u5B9A\u30AD\u30FC\u306E\u307F",
          tail_badge_edge: "\u53F3\u7AEF\u30A8\u30EA\u30A2",
          tail_badge_off: "\u63FA\u308C\u308B\u306E\u307F",
          tail_pick_btn: "\u{1F43E} \u3057\u3063\u307D\u30AD\u30FC\u3092\u9078\u629E",
          tail_keys_count: "{count} \u30AD\u30FC",
          scale_label: "\u30B5\u30A4\u30BA\u62E1\u5927\u7E2E\u5C0F",
          scale_reset_title: "\u30AF\u30EA\u30C3\u30AF\u3067 100% \u306B\u623B\u3059",
          opacity_label: "\u4E0D\u900F\u660E\u5EA6",
          opacity_reset_title: "\u30AF\u30EA\u30C3\u30AF\u3067 100% \u306B\u623B\u3059",
          perf_lang_label: "FPS \u4E0A\u9650\u3068\u8A00\u8A9E",
          fps_auto: "\u81EA\u52D5",
          fps_60: "60 FPS",
          fps_eco: "30 FPS",
          fps_auto_title: "\u901A\u5E38 60 FPS\u3001\u30B2\u30FC\u30E0\u3084 CAD/3D \u30A2\u30D7\u30EA\u524D\u9762\u6642\u306F\u81EA\u52D5\u3067 30 FPS \u7701\u96FB\u529B",
          fps_60_title: "\u5E38\u306B 60 FPS\uFF08\u30B2\u30FC\u30E0\u3084 CAD \u30A2\u30D7\u30EA\u3067\u306E\u81EA\u52D5\u7701\u96FB\u529B\u5236\u9650\u3092\u7121\u52B9\u5316\uFF09",
          fps_eco_title: "\u5E38\u306B 30 FPS \u7701\u96FB\u529B\u30E2\u30FC\u30C9",
          lang_auto: "\u30B7\u30B9\u30C6\u30E0\u81EA\u52D5",
          toggle_obs: "OBS \u900F\u904E\u30D6\u30E9\u30A6\u30B6\u30BD\u30FC\u30B9",
          copy_obs: "OBS \u30BD\u30FC\u30B9 URL \u3092\u30B3\u30D4\u30FC",
          obs_hint: "\u30AF\u30ED\u30DE\u4E0D\u8981",
          obs_hide_pet: "OBS \u306E\u307F\u8868\u793A\uFF08\u30C7\u30B9\u30AF\u30C8\u30C3\u30D7\u975E\u8868\u793A\uFF09",
          obs_eye_anchor_label: "\u8996\u7DDA\u4F4D\u7F6E",
          obs_eye_anchor_title: "OBS / \u914D\u4FE1\u753B\u9762\u3067\u306E\u732B\u306E\u914D\u7F6E\u306B\u5408\u308F\u305B\u3066\u8996\u7DDA\u57FA\u6E96\u3092\u8ABF\u6574\u3057\u307E\u3059\uFF08URL \u306B ?anchor=bottom-left \u6307\u5B9A\u3082\u53EF\uFF09",
          obs_eye_anchor_center: "\u4E2D\u592E\u57FA\u6E96",
          obs_eye_anchor_bottom_left: "\u5DE6\u4E0B",
          obs_eye_anchor_bottom_right: "\u53F3\u4E0B",
          obs_eye_anchor_top_left: "\u5DE6\u4E0A",
          obs_eye_anchor_top_right: "\u53F3\u4E0A",
          obs_eye_anchor_left: "\u5DE6\u7AEF",
          obs_eye_anchor_right: "\u53F3\u7AEF",
          section_live: "\u914D\u4FE1\u7528\u30AD\u30E3\u30D7\u30C1\u30E3\u7A93",
          live_chroma_label: "\u80CC\u666F\u8272",
          live_chroma_blue: "\u30D6\u30EB\u30FC",
          live_chroma_green: "\u30B0\u30EA\u30FC\u30F3",
          live_chroma_magenta: "\u30D4\u30F3\u30AF",
          live_hide_pet: "\u914D\u4FE1\u7A93\u306E\u307F\u8868\u793A\uFF08\u30C7\u30B9\u30AF\u30C8\u30C3\u30D7\u975E\u8868\u793A\uFF09",
          live_guide_hint: "\u30A6\u30A3\u30F3\u30C9\u30A6\u300CDadaKitty Live\u300D\u2192 \u30AF\u30ED\u30DE\u30AD\u30FC",
          toggle_mcp: "MCP \u30B5\u30FC\u30D0\u30FC\u3092\u6709\u52B9\u5316",
          copy_mcp: "MCP \u8A2D\u5B9A\u3092\u30B3\u30D4\u30FC",
          mcp_hint: "AI \u4F5C\u6210",
          copy_hooks: "AI \u72B6\u614B\u540C\u671F\u30D7\u30ED\u30F3\u30D7\u30C8",
          hooks_hint: "\u4F5C\u696D\u901A\u77E5",
          mcp_guide_hint: "\u30D7\u30ED\u30F3\u30D7\u30C8\u3092 AI \u306B\u9001\u308B\u3060\u3051\u3067\u4F5C\u696D\u72B6\u6CC1\u3068\u5B8C\u4E86\u3092\u732B\u304C\u30EA\u30A2\u30EB\u30BF\u30A4\u30E0\u8868\u793A",
          copied_hint: "\u30B3\u30D4\u30FC\u6E08 \u2713",
          created_hint: "\u4F5C\u6210\u6E08 \u2713",
          desktop_shortcut: "\u30C7\u30B9\u30AF\u30C8\u30C3\u30D7\u30A2\u30A4\u30B3\u30F3\u4F5C\u6210",
          reset_pos: "\u53F3\u4E0B\u306B\u4F4D\u7F6E\u3092\u30EA\u30BB\u30C3\u30C8",
          check_update: "\u66F4\u65B0\u3092\u78BA\u8A8D v{ver}",
          update_ready: "v{ver} \u306B\u66F4\u65B0",
          checking_short: "\u78BA\u8A8D\u4E2D...",
          quit: "\u7D42\u4E86",
          section_treat: "\u3061\u3085\u301C\u308B\u304A\u3084\u3064",
          treat_feed_btn: "\u{1F41F} \u732B\u304A\u3084\u3064\u3092\u3042\u3052\u308B",
          treat_feeding_btn: "\u270B \u304A\u3084\u3064\u4E2D",
          treat_fed_count: "{count} \u672C",
          treat_flavor_tuna: "\u307E\u3050\u308D",
          treat_flavor_chicken: "\u3055\u3055\u307F",
          treat_flavor_salmon: "\u30B5\u30FC\u30E2\u30F3",
          treat_flavor_bonito: "\u304B\u3064\u304A",
          nametag_short: "\u304A\u9B5A\u540D\u672D",
          nametag_placeholder: "\u732B\u306E\u540D\u524D\u3092\u5165\u529B\u2026",
          nametag_clear_title: "\u540D\u524D\u3092\u30AF\u30EA\u30A2",
          nametag_material_short: "\u540D\u672D\u306E\u8CEA\u611F",
          pet_hidden_banner: "\u732B\u3092\u975E\u8868\u793A\u4E2D",
          pet_paused_banner: "\u5165\u529B\u76E3\u8996\u3092\u4E00\u6642\u505C\u6B62\u4E2D",
          show_pet_btn: "\u8868\u793A\u3059\u308B",
          resume_pet_btn: "\u518D\u958B",
          toggle_pet_visible: "\u30C7\u30B9\u30AF\u30C8\u30C3\u30D7\u732B\u3092\u8868\u793A",
          toggle_pause_guard: "\u76E3\u8996\u3092\u4E00\u6642\u505C\u6B62\u3057\u3066\u975E\u8868\u793A",
          display_short: "\u30C7\u30A3\u30B9\u30D7\u30EC\u30A4",
          display_free: "\u81EA\u7531\u914D\u7F6E",
          display_primary: "\u30E1\u30A4\u30F3",
          display_nth: "\u30C7\u30A3\u30B9\u30D7\u30EC\u30A4 {n}",
          tagmat_silver: "\u30D6\u30E9\u30C3\u30B7\u30E5\u30C9\u30B7\u30EB\u30D0\u30FC",
          tagmat_gold: "\u30B7\u30E3\u30F3\u30D1\u30F3\u30B4\u30FC\u30EB\u30C9",
          tagmat_rose: "\u30ED\u30FC\u30BA\u30B4\u30FC\u30EB\u30C9",
          tagmat_cobalt: "\u30B3\u30D0\u30EB\u30C8\u30D6\u30EB\u30FC",
          tagmat_obsidian: "\u30AA\u30D6\u30B7\u30C7\u30A3\u30A2\u30F3",
          tagmat_cream: "\u30AF\u30EA\u30FC\u30E0\u30A8\u30CA\u30E1\u30EB",
          tagmat_crimson: "\u30AF\u30EA\u30E0\u30BE\u30F3\u30A8\u30CA\u30E1\u30EB",
          crown_label: "\u9EC4\u91D1\u306E\u738B\u51A0",
          gold_rod_label: "\u2728 \u9EC4\u91D1\u306E\u91E3\u7AFF",
          gold_rod_tip: "\u30AD\u30E3\u30C3\u30C1\u30D0\u30FC\u304C\u5E83\u304C\u308A\u3001\u3059\u3079\u3066\u306E\u9B5A\u304C\u91E3\u308A\u3084\u3059\u304F\u306A\u308A\u307E\u3059",
          dafeiyu_fishing_note: "\u{1F433} \u30AF\u30B8\u30E9\u5A18\u306F 2D \u91E3\u308A\u5BFE\u5FDC\uFF08\u304A\u3084\u3064\u306F\u732B\u5C02\u7528\uFF09",
          dafeiyu_fishing_note_crown: "\u{1F433} \u30AF\u30B8\u30E9\u5A18\u306F 2D \u91E3\u308A\u30FB\u9EC4\u91D1\u306E\u738B\u51A0\u5BFE\u5FDC\uFF08\u304A\u3084\u3064\u306F\u732B\u5C02\u7528\uFF09",
          section_fishing: "\u{1F3A3} \u307B\u306E\u307C\u306E\u91E3\u308A",
          fishing_casts_unlimited: "\u221E \u7121\u5236\u9650",
          fishing_casts_left: "\u6B8B\u308A {count} \u56DE",
          fishing_typing_toggle: "\u2328\uFE0F {keys}\u6253\u9375=\u91E3\u308A1\u56DE",
          fishing_typing_progress: "\u6253\u9375 {progress} / {total}",
          fishing_typing_privacy: "\u30D1\u30B9\u30EF\u30FC\u30C9\u9664\u5916",
          fishing_start_btn: "\u{1F3A3} \u91E3\u308A\u3092\u59CB\u3081\u308B",
          fishing_stop_btn: "\u23F9\uFE0F \u91E3\u308A\u3092\u7D42\u3048\u308B",
          fishing_play_mode: "\u30D7\u30EC\u30A4\u30E2\u30FC\u30C9",
          fishing_play_companion: "\u{1F43E} \u304A\u307E\u304B\u305B",
          fishing_play_manual: "\u{1F3A3} \u624B\u52D5",
          fishing_reel_mode: "\u5DFB\u304D\u65B9",
          fishing_reel_bar: "\u{1F3A3} \u30D0\u30FC\u64CD\u4F5C",
          fishing_reel_wheel: "\u{1F5B1}\uFE0F \u30DB\u30A4\u30FC\u30EB",
          fishing_dex_drumstick: "\u{1F357} \u30C1\u30AD\u30F3 \xD7{count}",
          fishing_dex_salmon: "\u{1F363} \u30B5\u30FC\u30E2\u30F3 \xD7{count}",
          fishing_dex_lobster: "\u{1F99E} \u30ED\u30D6\u30B9\u30BF\u30FC \xD7{count}",
          fishing_dex_crown_rod: "\u{1F451} \u738B\u51A0 \xB7 \u2728\u91D1\u7AFF",
          fishing_dex_crown_owned: "\u{1F451} \u6240\u6301\u6E08\u307F",
          fishing_dex_crown_rod_tip: "\u9EC4\u91D1\u306E\u91E3\u7AFF\u3092\u89E3\u653E\uFF1A\u30AD\u30E3\u30C3\u30C1\u30D0\u30FC\u304C\u5E83\u304C\u308A\u3001\u3059\u3079\u3066\u306E\u9B5A\u304C\u91E3\u308A\u3084\u3059\u304F\u306A\u308A\u307E\u3059\uFF01",
          section_treat_feed: "\u{1F356} \u732B\u304A\u3084\u3064",
          treat_flavor_lobster: "\u30ED\u30D6\u30B9\u30BF\u30FC",
          treat_feed_action: "\u{1F356} \u304A\u3084\u3064\u3092\u3042\u3052\u308B",
          treat_feed_empty: "\u304A\u3084\u3064\u306A\u3057 \xB7 \u91E3\u308A\u306B\u884C\u3053\u3046",
          section_audio: "\u30B5\u30A6\u30F3\u30C9\u30FB\u52B9\u679C\u97F3",
          section_companion_privacy: "\u53CD\u5FDC\u30FB\u30D7\u30E9\u30A4\u30D0\u30B7\u30FC",
          summary_privacy_on: "\u8997\u304D\u9632\u6B62ON",
          summary_privacy_off: "\u8997\u304D\u9632\u6B62OFF",
          section_display: "\u30A6\u30A3\u30F3\u30C9\u30A6\u30FB\u8868\u793A",
          section_startup: "\u81EA\u52D5\u8D77\u52D5\u30FB\u4FDD\u8B77",
          summary_startup_paused: "\u4E00\u6642\u505C\u6B62",
          summary_startup_admin: "\u7BA1\u7406\u8005\u81EA\u52D5",
          summary_startup_auto: "\u81EA\u52D5\u8D77\u52D5",
          summary_startup_manual: "\u624B\u52D5\u8D77\u52D5",
          update_retry: "\u26A0 \u518D\u8A66\u884C",
          author_label: "\u4F5C\u8005\uFF1A\u8001\u9646\u8BF4",
          switch_animation_toggle: "\u30AD\u30E3\u30E9\u30AF\u30BF\u30FC\u5207\u308A\u66FF\u3048",
          emotion_ears: "\u8033",
          emotion_paws: "\u8089\u7403",
          emotion_belly: "\u304A\u8179"
        },
        privacy: {
          keys_hidden: "\u{1F512} \u30D1\u30B9\u30EF\u30FC\u30C9\u5165\u529B\u4E2D \xB7 \u30AD\u30FC\u975E\u8868\u793A",
          keys_hidden_dafeiyu: "\u{1F512} \u898B\u3066\u3044\u307E\u305B\u3093 \xB7 \u30AD\u30FC\u975E\u8868\u793A"
        },
        breeds: {
          black: "\u9ED2\u732B",
          ragdoll: "\u30E9\u30B0\u30C9\u30FC\u30EB",
          "orange-tabby": "\u8336\u30C8\u30E9",
          calico: "\u4E09\u6BDB\u732B",
          tuxedo: "\u30CF\u30C1\u30EF\u30EC",
          siamese: "\u30B7\u30E3\u30E0\u732B",
          dafeiyu: "\u{1F433} \u30AF\u30B8\u30E9\u5A18"
        },
        toast: {
          checking: "\u{1F50D} \u30A2\u30C3\u30D7\u30C7\u30FC\u30C8\u3092\u78BA\u8A8D\u4E2D...",
          available: "\u65B0\u3057\u3044\u30D0\u30FC\u30B8\u30E7\u30F3 v{ver} \u304C\u3042\u308A\u307E\u3059",
          up_to_date: "\u6700\u65B0\u30D0\u30FC\u30B8\u30E7\u30F3\u3067\u3059 (v{ver})",
          btn_install: "\u4ECA\u3059\u3050\u66F4\u65B0",
          btn_open: "\u30EA\u30EA\u30FC\u30B9\u3092\u958B\u304F",
          btn_unlock: "\u89E3\u9664",
          locked_windows: "\u900F\u904E\u30ED\u30C3\u30AF\u4E2D \xB7 Alt \u9577\u62BC\u3057\u307E\u305F\u306F\u89E3\u9664\u30DC\u30BF\u30F3",
          locked_macos: "\u900F\u904E\u30ED\u30C3\u30AF\u4E2D \xB7 Option \u9577\u62BC\u3057\u307E\u305F\u306F\u89E3\u9664\u30DC\u30BF\u30F3",
          unlocked: "\u30AF\u30EA\u30C3\u30AF\u900F\u904E\u30ED\u30C3\u30AF\u3092\u89E3\u9664\u3057\u307E\u3057\u305F",
          tail_picker_hint: "\u{1F43E} \u30AD\u30FC\u3092\u30AF\u30EA\u30C3\u30AF\u3057\u3066\u3057\u3063\u307D\u62C5\u5F53\u3092\u9078\u629E\uFF08{count} \u4EF6\uFF09",
          tail_picker_clear: "\u30AF\u30EA\u30A2",
          tail_picker_done: "\u5B8C\u4E86",
          btn_admin: "\u7BA1\u7406\u8005\u3067\u518D\u8D77\u52D5",
          game_admin_hint: "\u7BA1\u7406\u8005\u5B9F\u884C\u4E2D\u306E\u30B2\u30FC\u30E0 \xB7 \u6607\u683C\u3067\u5165\u529B\u540C\u671F",
          wayland_input_hint: "Wayland \u306E\u5168\u4F53\u5165\u529B\u306B\u306F input \u30B0\u30EB\u30FC\u30D7\u8FFD\u52A0\u3068\u518D\u30ED\u30B0\u30A4\u30F3\u304C\u5FC5\u8981\u3067\u3059",
          wayland_copy_cmd: "\u30B3\u30D4\u30FC",
          treat_hint_track: "\u53E3\u5143\u3067\u5DE6\u9577\u62BC\u3057\u3067\u62BC\u3057\u51FA\u3059\u30FB\u53F3\u30AF\u30EA\u30C3\u30AF/Esc\u3067\u7D42\u4E86",
          treat_hint_licking: "\u307A\u308D\u307A\u308D\u4E2D {pct}% \u{1F60B}",
          treat_hint_impatient: "\u{1F4A2} \u306F\u3084\u304F\u51FA\u3057\u3066\uFF01\u5DE6\u9577\u62BC\u3057",
          treat_hint_afterglow: "\u2728 \u5B8C\u98DF\uFF01\u5927\u6E80\u8DB3 \u{1F49B}"
        },
        tray: {
          tooltip: "DadaKitty",
          tooltip_admin: "DadaKitty\uFF08\u7BA1\u7406\u8005 \xB7 \u30B2\u30FC\u30E0\u5165\u529B\u5BFE\u5FDC\uFF09",
          open_menu: "\u8A2D\u5B9A\u30D1\u30CD\u30EB\u3092\u958B\u304F",
          toggle_show: "DadaKitty \u3092\u8868\u793A / \u975E\u8868\u793A",
          pause_guard: "\u5165\u529B\u76E3\u8996\u3092\u4E00\u6642\u505C\u6B62\u3057\u3066\u96A0\u3059\uFF08\u30A2\u30F3\u30C1\u30C1\u30FC\u30C8\u5BFE\u7B56\uFF09",
          admin_ready: "\u2713 \u7BA1\u7406\u8005\u6A29\u9650\u3067\u5B9F\u884C\u4E2D",
          admin_restart: "\u7BA1\u7406\u8005\u3068\u3057\u3066\u518D\u8D77\u52D5\uFF08\u30B2\u30FC\u30E0\u5165\u529B\u7528\uFF09",
          click_through_windows: "\u30AF\u30EA\u30C3\u30AF\u900F\u904E\u30ED\u30C3\u30AF\uFF08Alt \u9577\u62BC\u3057\u3067\u64CD\u4F5C\uFF09",
          click_through_macos: "\u30AF\u30EA\u30C3\u30AF\u900F\u904E\u30ED\u30C3\u30AF\uFF08Option \u9577\u62BC\u3057\u3067\u64CD\u4F5C\uFF09",
          hover_fade_menu: "\u30DB\u30D0\u30FC\u900F\u904E\uFF08\u88CF\u5074\u3092\u898B\u308B\uFF09",
          hover_fade_off: "\u30AA\u30D5\uFF08\u30C7\u30D5\u30A9\u30EB\u30C8\uFF09",
          hover_fade_ctrl_windows: "Ctrl \u9577\u62BC\u3057\uFF0B\u30DB\u30D0\u30FC\u3067\u534A\u900F\u660E\uFF08\u901A\u5E38\u30AF\u30EA\u30C3\u30AF\u7DAD\u6301\uFF09",
          hover_fade_ctrl_macos: "\u2303 Control \u9577\u62BC\u3057\uFF0B\u30DB\u30D0\u30FC\u3067\u534A\u900F\u660E\uFF08\u901A\u5E38\u30AF\u30EA\u30C3\u30AF\u7DAD\u6301\uFF09",
          hover_fade_locked: "\u900F\u904E\u30ED\u30C3\u30AF\u6642\u306B\u81EA\u52D5\u534A\u900F\u660E\uFF08Ctrl \u4F75\u7528\u53EF\uFF09",
          privacy_guard: "\u30D1\u30B9\u30EF\u30FC\u30C9\u5165\u529B\u6642\u306B\u76EE\u96A0\u3057",
          key_bubbles: "\u30AD\u30FC\u5165\u529B\u30D0\u30D6\u30EB\u3092\u8868\u793A",
          sound_toggle: "\u306A\u3067\u306A\u3067\u30B4\u30ED\u30B4\u30ED\u97F3",
          idle_purr_toggle: "\u5F85\u6A5F\u3075\u307F\u3075\u307F\u30B4\u30ED\u30B4\u30ED\u97F3",
          typing_sound_toggle: "\u30BF\u30A4\u30D4\u30F3\u30B0\uFF06\u30AF\u30EA\u30C3\u30AF\u97F3",
          switch_animation_toggle: "\u30AD\u30E3\u30E9\u30AF\u30BF\u30FC\u5207\u308A\u66FF\u3048",
          volume_menu: "\u97F3\u91CF\u3068\u30DF\u30E5\u30FC\u30C8",
          sound_muted: "\u30DF\u30E5\u30FC\u30C8\uFF08\u3059\u3079\u3066\u6D88\u97F3\uFF09",
          always_on_top: "\u5E38\u306B\u6700\u524D\u9762\u306B\u8868\u793A",
          yield_on_fullscreen: "\u5168\u753B\u9762\u52D5\u753B\u30FB\u30B2\u30FC\u30E0\u6642\u306F\u81EA\u52D5\u3067\u80CC\u9762\u3078",
          autostart: "\u30ED\u30B0\u30A4\u30F3\u6642\u306B\u81EA\u52D5\u8D77\u52D5",
          autostart_admin: "\u7BA1\u7406\u8005\u6A29\u9650\u3067\u30ED\u30B0\u30A4\u30F3\u6642\u81EA\u52D5\u8D77\u52D5",
          mcp_toggle: "MCP \u30B5\u30FC\u30D0\u30FC\u3092\u6709\u52B9\u5316",
          obs_menu: "OBS \u900F\u904E\u30D6\u30E9\u30A6\u30B6\u30BD\u30FC\u30B9",
          obs_toggle: "OBS \u30BD\u30FC\u30B9\u3092\u6709\u52B9\u5316 (127.0.0.1:{port})",
          obs_hide_pet: "OBS \u306E\u307F\u8868\u793A\uFF08\u30C7\u30B9\u30AF\u30C8\u30C3\u30D7\u975E\u8868\u793A\uFF09",
          obs_open_browser: "\u30D6\u30E9\u30A6\u30B6\u3067 OBS \u30BD\u30FC\u30B9\u3092\u78BA\u8A8D",
          live_capture_toggle: "\u914D\u4FE1\u30AD\u30E3\u30D7\u30C1\u30E3\u7A93\u3092\u958B\u304F (DadaKitty Live)",
          live_hide_pet: "\u914D\u4FE1\u7A93\u306E\u307F\u8868\u793A\uFF08\u30C7\u30B9\u30AF\u30C8\u30C3\u30D7\u975E\u8868\u793A\uFF09",
          obs_eye_anchor_menu: "OBS / \u914D\u4FE1\u306E\u8996\u7DDA\u4F4D\u7F6E",
          breed_menu: "\u30B9\u30AD\u30F3",
          breed_custom_menu: "\u30AB\u30B9\u30BF\u30E0\u30B9\u30AD\u30F3 ({count})",
          breed_page: "\u30AB\u30B9\u30BF\u30E0 ({from}\u2013{to})",
          appearance_menu: "\u898B\u305F\u76EE\u3068\u64CD\u4F5C",
          scale_menu: "\u30B5\u30A4\u30BA",
          scale_25: "25%\uFF08\u30DF\u30CB\uFF09",
          scale_50: "50%\uFF08\u5C0F\u3055\u3081\uFF09",
          scale_75: "75%\uFF08\u30B3\u30F3\u30D1\u30AF\u30C8\uFF09",
          scale_100: "100%\uFF08\u6A19\u6E96\uFF09",
          scale_125: "125%\uFF08\u5927\u304D\u3081\uFF09",
          scale_150: "150%\uFF08\u7279\u5927\uFF09",
          kb_menu: "\u30AD\u30FC\u30DC\u30FC\u30C9\u914D\u5217\u3068\u8996\u70B9",
          kb_65: "65% \u30B3\u30F3\u30D1\u30AF\u30C8\u914D\u5217",
          kb_98: "98 \u30AD\u30FC \u30B3\u30F3\u30D1\u30AF\u30C8\uFF08\u30C6\u30F3\u30AD\u30FC\u4ED8\uFF09",
          kb_108: "108 \u30AD\u30FC \u30D5\u30EB\u30B5\u30A4\u30BA",
          kb_macbook: "MacBook \u30AD\u30FC\u30DC\u30FC\u30C9",
          kb_cat: "\u732B\u76EE\u7DDA\uFF08180\xB0 \u30EA\u30A2\u30EB\u8996\u70B9\uFF09",
          kb_viewer: "\u8996\u8074\u8005\u76EE\u7DDA\uFF08\u6587\u5B57\u304C\u8AAD\u307F\u3084\u3059\u3044\uFF09",
          tail_menu: "\u3057\u3063\u307D\u30BF\u30A4\u30D4\u30F3\u30B0",
          tail_smart: "\u30B9\u30DE\u30FC\u30C8\u88DC\u52A9\uFF08\u5FD9\u3057\u3044\u6642\u306B\u4F7F\u7528\uFF09",
          tail_custom: "\u30AB\u30B9\u30BF\u30E0\u30AD\u30FC\u6307\u5B9A",
          tail_edge: "\u53F3\u7AEF\u30AD\u30FC\u5C02\u7528",
          tail_off: "\u63FA\u308C\u308B\u306E\u307F\uFF08OFF\uFF09",
          tail_pick: "\u{1F43E} \u30AD\u30FC\u30DC\u30FC\u30C9\u3067\u3057\u3063\u307D\u30AD\u30FC\u3092\u9078\u629E\u2026",
          lang_menu: "\u8A00\u8A9E / Language",
          lang_auto: "\u30B7\u30B9\u30C6\u30E0\u8A00\u8A9E\u306B\u5408\u308F\u305B\u308B",
          fps_menu: "\u30D5\u30EC\u30FC\u30E0\u30EC\u30FC\u30C8\u4E0A\u9650",
          fps_auto: "\u81EA\u52D5 60 FPS\uFF08\u30B2\u30FC\u30E0/CAD \u7701\u96FB\u529B\u30FB\u6A19\u6E96\uFF09",
          fps_60: "\u5E38\u306B 60 FPS\uFF08\u81EA\u52D5\u5236\u9650\u306A\u3057\uFF09",
          fps_30: "\u7701\u96FB\u529B 30 FPS\uFF08\u4F4E\u8CA0\u8377\uFF09",
          reset_pos: "\u53F3\u4E0B\u306B\u4F4D\u7F6E\u3092\u30EA\u30BB\u30C3\u30C8",
          desktop_shortcut: "\u30C7\u30B9\u30AF\u30C8\u30C3\u30D7\u30B7\u30E7\u30FC\u30C8\u30AB\u30C3\u30C8\u4F5C\u6210 (DadaKitty)",
          mac_input_menu: "\u5165\u529B\u76E3\u8996\u3068\u6A29\u9650",
          mac_reset_perms: "\u53E4\u3044\u6A29\u9650\u3092\u30EA\u30BB\u30C3\u30C8\u3057\u3066\u518D\u8A31\u53EF\uFF08\u66F4\u65B0\u5F8C\u306B\u52D5\u304B\u306A\u3044\u6642\uFF09",
          mac_reconnect: "\u5165\u529B\u76E3\u8996\u3092\u518D\u63A5\u7D9A\uFF08Karabiner \u5BFE\u5FDC\uFF09",
          mac_diag: "\u5165\u529B\u76E3\u8996\u3068\u6A29\u9650\u306E\u8A3A\u65AD\u3092\u8868\u793A",
          mac_open_listen: "\u300C\u5165\u529B\u76E3\u8996\u300D\u8A2D\u5B9A\u3092\u958B\u304F",
          mac_open_ax: "\u300C\u30A2\u30AF\u30BB\u30B7\u30D3\u30EA\u30C6\u30A3\u300D\u8A2D\u5B9A\u3092\u958B\u304F",
          check_update: "\u30A2\u30C3\u30D7\u30C7\u30FC\u30C8\u3092\u78BA\u8A8D (v{ver})",
          interact_menu: "\u53CD\u5FDC\u30FB\u30AC\u30FC\u30C9",
          system_menu: "\u74B0\u5883\u8A2D\u5B9A",
          quit: "DadaKitty \u3092\u7D42\u4E86",
          feed_treat: "\u{1F41F} \u732B\u304A\u3084\u3064\u3092\u3042\u3052\u308B"
        },
        fishing: {
          catch_drumstick_name: "\u3053\u3093\u304C\u308A\u30C1\u30AD\u30F3",
          catch_drumstick_short: "\u30C1\u30AD\u30F3",
          catch_drumstick_callout: "\u{1F357} \u3053\u3093\u304C\u308A\u30B8\u30E5\u30FC\u30B7\u30FC\u306A\u30C1\u30AD\u30F3\u304C\u91E3\u308C\u305F\uFF01",
          catch_drumstick_desc: "\u30B5\u30AF\u30B5\u30AF\u9999\u3070\u3057\u3044\u30C1\u30AD\u30F3\u3002\u91E3\u308B\u3068\u81EA\u52D5\u3067\u3055\u3055\u307F\u304A\u3084\u3064\u306B\uFF01",
          catch_salmon_name: "\u3074\u3061\u3074\u3061\u30B5\u30FC\u30E2\u30F3",
          catch_salmon_short: "\u30B5\u30FC\u30E2\u30F3",
          catch_salmon_callout: "\u{1F363} \u304A\u3063\uFF01\u8102\u306E\u4E57\u3063\u305F\u3074\u3061\u3074\u3061\u30B5\u30FC\u30E2\u30F3\uFF01",
          catch_salmon_desc: "\u65B0\u9BAE\u306A\u5929\u7136\u30B5\u30FC\u30E2\u30F3\u3002\u91E3\u308B\u3068\u81EA\u52D5\u3067\u30B5\u30FC\u30E2\u30F3\u304A\u3084\u3064\u306B\uFF01",
          catch_lobster_name: "\u30AD\u30F3\u30B0\u30ED\u30D6\u30B9\u30BF\u30FC",
          catch_lobster_short: "\u30ED\u30D6\u30B9\u30BF\u30FC",
          catch_lobster_callout: "\u{1F99E} \u30CF\u30B5\u30DF\u6CE8\u610F!! \u30AD\u30F3\u30B0\u30ED\u30D6\u30B9\u30BF\u30FC\uFF01",
          catch_lobster_desc: "\u5E0C\u5C11\u306A\u6D3B\u30ED\u30D6\u30B9\u30BF\u30FC\u3002\u91E3\u308B\u3068\u81EA\u52D5\u3067\u8C6A\u83EF\u306A\u30ED\u30D6\u30B9\u30BF\u30FC\u304A\u3084\u3064\u306B\uFF01",
          catch_crown_name: "\u5931\u308F\u308C\u305F\u9EC4\u91D1\u306E\u738B\u51A0",
          catch_crown_short: "\u9EC4\u91D1\u306E\u738B\u51A0",
          catch_crown_callout: "\u{1F451} \u5947\u8DE1\uFF01\uFF01\u9EC4\u91D1\u306E\u738B\u51A0\u3092\u91E3\u308A\u4E0A\u3052\u305F\uFF01",
          catch_crown_desc: "\u6C60\u306E\u5E95\u306B\u7720\u3063\u3066\u3044\u305F\u5C0F\u3055\u306A\u9EC4\u91D1\u306E\u738B\u51A0\u3002\u3044\u3064\u3067\u3082\u7740\u8131\u3067\u304D\u307E\u3059\uFF01",
          rarity_common: "\u30B3\u30E2\u30F3",
          rarity_uncommon: "\u30A2\u30F3\u30B3\u30E2\u30F3",
          rarity_rare: "\u30EC\u30A2",
          rarity_epic: "\u30A8\u30D4\u30C3\u30AF",
          rarity_legendary: "\u30EC\u30B8\u30A7\u30F3\u30C9",
          loot_treat: "{flavor}\u304A\u3084\u3064 \xD71",
          loot_ticket: "\u30E9\u30C3\u30AD\u30FC\u91E3\u5238 (+1\u56DE)",
          quality_silver: "\u2605 \u9280\u661F",
          quality_gold: "\u2605 \u91D1\u661F",
          quality_iridium: "\u2605 \u30A4\u30EA\u30B8\u30A6\u30E0",
          quality_fresh: "\u2606 \u65B0\u9BAE",
          quality_legend: "\u{1F451} \u4F1D\u8AAC",
          toast_earned_cast: "\u2328\uFE0F {keys}\u6253\u9375\u9054\u6210\uFF01\u91E3\u308A +{count}\u56DE",
          toast_earned_cast_short: "\u2328\uFE0F \u91E3\u308A +{count}\u56DE",
          toast_exchanged_treat: "\u2728 {icon} {flavor} \xD71 \u3092\u4F5C\u6210",
          toast_lucky_buff: "\u2728 \u5E78\u904B\u30A2\u30C3\u30D7\uFF01\u6B21\u306E {count} \u6295\u306F\u30EC\u30A2\u7387\u4E0A\u6607",
          toast_crown_worn: "\u{1F451} \u9EC4\u91D1\u306E\u738B\u51A0\u3092\u304B\u3076\u3063\u305F\uFF01",
          toast_crown_removed: "\u{1F392} \u9EC4\u91D1\u306E\u738B\u51A0\u3092\u3057\u307E\u3063\u305F",
          toast_gold_rod_on: "\u2728 \u9EC4\u91D1\u306E\u91E3\u7AFF\u3092\u88C5\u5099\uFF01",
          toast_gold_rod_off: "\u{1F3A3} \u901A\u5E38\u306E\u91E3\u7AFF\u306B\u623B\u3057\u305F",
          toast_crown_bite: "\u{1F451} \u9EC4\u91D1\u306E\u8F1D\u304D!! \u5F15\u304D\u7D99\u3044\u3067!",
          toast_max_cast: "\u2605 MAX \u30D1\u30FC\u30D5\u30A7\u30AF\u30C8\u30AD\u30E3\u30B9\u30C8!",
          toast_reel_bar_start: "HIT! \u5DFB\u304D\u4E0A\u3052\u958B\u59CB",
          toast_reel_wheel_start: "\u{1F5B1}\uFE0F \u9752\u4FE1\u53F7\uFF01\u9AD8\u901F\u30B9\u30AF\u30ED\u30FC\u30EB!",
          toast_cat_auto: "\u306B\u3083\uFF01\u307C\u304F\u304C\u5F15\u304F\u3088\uFF01",
          toast_cat_auto_crown: "\u306B\u3083\u304A!! \u30AD\u30E9\u30AD\u30E9\u3057\u3066\u308B\u3001\u307C\u304F\u304C\u91E3\u308B!!",
          toast_jig: "\u30A6\u30AD\u3092\u63FA\u3089\u3057\u305F ({cur}/{max})",
          toast_jig_idle: "\u30A6\u30AD\u3092\u305D\u3063\u3068\u63FA\u3089\u3057\u305F\u301C",
          toast_wheel_jig: "\u8A98\u3044\u5DFB\u304D ({cur}/{max})",
          toast_wheel_green: "\u{1F7E2} \u9752\u4FE1\u53F7\uFF01\u4ECA\u3060\u5DFB\u3051!",
          toast_chest_locked: "\u{1F381} \u5B9D\u7BB1\u30ED\u30C3\u30AF!",
          toast_use_wheel: "\u30DE\u30A6\u30B9\u30DB\u30A4\u30FC\u30EB\u3067\u5DFB\u3044\u3066\u306D\u301C",
          toast_crown_first: "\u2728 +{casts}\u56DE \xB7 \u9EC4\u91D1\u306E\u91E3\u7AFF\u3092\u7372\u5F97\uFF01",
          toast_crown_repeat: "\u{1F451} \u91E3\u308A +{casts}\u56DE\uFF01",
          notice_no_casts_typing: "\u2328\uFE0F \u56DE\u6570\u5207\u308C \xB7 \u3042\u3068 {rem} \u6253\u9375\u3067 +1\u56DE",
          notice_no_casts_hint: "\u{1F3A3} \u56DE\u6570\u5207\u308C \xB7 \u30E1\u30CB\u30E5\u30FC\u3067\u300C{keys}\u6253\u9375=\u91E3\u308A1\u56DE\u300D\u3092ON\u306B",
          escape_missed_bite: "\u5408\u308F\u305B\u9045\u308C\u305F\u2026\u9003\u3052\u3089\u308C\u3061\u3083\u3063\u305F\uFF01",
          escape_line_snap: "\u{1F4A5} \u7CF8\u304C\u5207\u308C\u305F\uFF01\u8D64\u4FE1\u53F7\u3067\u306F\u624B\u3092\u96E2\u3057\u3066\u301C",
          escape_too_slow: "\u{1F4A6} \u5DFB\u304D\u4E0A\u3052\u304C\u9045\u308C\u3066\u9003\u3052\u3089\u308C\u305F",
          escape_fish_fled: "{fish}\u306B\u9003\u3052\u3089\u308C\u3061\u3083\u3063\u305F\uFF01",
          escape_banner: "\u{1F4A6} \u30D0\u30E9\u3057\u305F \xB7 \u9003\u3052\u3089\u308C\u3061\u3083\u3063\u305F",
          hud_charge_max: "\u2605 MAX! \u96E2\u3057\u3066\u30AD\u30E3\u30B9\u30C8",
          hud_charge_pct: "\u30D1\u30EF\u30FC {pct}%",
          hud_bite_wheel_crown: "\u{1F451} \u9EC4\u91D1\u306E\u738B\u51A0! \u30DB\u30A4\u30FC\u30EB\u3067\u5408\u308F\u305B\u308B!",
          hud_bite_wheel: "\u{1F5B1}\uFE0F \u30DB\u30A4\u30FC\u30EB / \u30AF\u30EA\u30C3\u30AF\u3067\u5408\u308F\u305B\u308B!",
          hud_bite_bar_crown: "\u{1F451} \u9EC4\u91D1\u306E\u738B\u51A0! \u30AF\u30EA\u30C3\u30AF\u3067\u5408\u308F\u305B\u308B!",
          hud_bite_bar_companion: "\u30AF\u30EA\u30C3\u30AF / Space \u3067\u5F15\u304D\u7D99\u3050!",
          hud_bite_bar_manual: "\u30AF\u30EA\u30C3\u30AF / Space \u3067\u5408\u308F\u305B\u308B!",
          wheel_rush_crown: "\u{1F534} \u6FC0\u6D41\u30FB\u5DFB\u304F\u306E\u30B9\u30C8\u30C3\u30D7!",
          wheel_rush: "\u{1F534} \u5927\u66B4\u308C\u30FB\u5DFB\u304F\u306E\u30B9\u30C8\u30C3\u30D7!",
          wheel_warn: "\u{1F7E1} \u6CE8\u610F\u30FB\u6B62\u3081\u308B\u6E96\u5099",
          wheel_calm: "\u{1F7E2} \u9752\u4FE1\u53F7\u30FB\u9AD8\u901F\u30B9\u30AF\u30ED\u30FC\u30EB",
          wheel_tension: "\u5F35\u529B {pct}%",
          wheel_dist: "\u6B8B\u308A {dist} m",
          wheel_reel_pct: "\u5DFB\u53D6\u308A {pct}%",
          wheel_tip_release: "\u270B \u96E2\u3057\u3066\u30C9\u30E9\u30B0\u3092\u7DE9\u3081\u308B",
          wheel_tip_scroll: "\u{1F5B1}\uFE0F \u30DB\u30A4\u30FC\u30EB\u3092\u56DE\u3057\u3066\u5DFB\u304F",
          wheel_controls: "\u4E0A\u4E0B\u30DB\u30A4\u30FC\u30EB / \u77E2\u5370\u30AD\u30FC",
          bar_drag_title: "\u30C9\u30E9\u30C3\u30B0\u3057\u3066\u732B\u3068\u6C60\u3092\u79FB\u52D5",
          bar_casts_unlimited_title: "\u30C6\u30B9\u30C8\u30E2\u30FC\u30C9\uFF1A\u91E3\u308A\u56DE\u6570\u7121\u5236\u9650",
          bar_casts_title: "\u30E1\u30CB\u30E5\u30FC\u3067\u6253\u9375\u30AB\u30A6\u30F3\u30C8\u3092ON\u306B\u3059\u308B\u3068 {keys} \u6253\u9375\u3054\u3068\u306B +1\u56DE\uFF08\u30D1\u30B9\u30EF\u30FC\u30C9\u5165\u529B\u4E2D\u306F\u81EA\u52D5\u505C\u6B62\uFF09",
          bar_exit: "\u2715 \u7D42\u4E86",
          bar_exit_title: "\u91E3\u308A\u30E2\u30FC\u30C9\u3092\u7D42\u4E86 (Esc)",
          test_picker_title: "\u30C6\u30B9\u30C8\uFF1A\u6B21\u306E\u91E3\u679C\u3092\u6307\u5B9A",
          test_random: "\u{1F3B2} \u30E9\u30F3\u30C0\u30E0",
          test_random_btn: "\u{1F3AF} \u30E9\u30F3\u30C0\u30E0",
          test_item_drumstick: "\u{1F357} \u30C1\u30AD\u30F3",
          test_item_salmon: "\u{1F363} \u30B5\u30FC\u30E2\u30F3",
          test_item_lobster: "\u{1F99E} \u30ED\u30D6\u30B9\u30BF\u30FC",
          test_item_crown: "\u{1F451} \u738B\u51A0",
          test_bite_title: "\u30C6\u30B9\u30C8\uFF1A\u4ECA\u3059\u3050\u30D2\u30C3\u30C8\u3055\u305B\u308B",
          crown_choice_title: "\u{1F451} \u9EC4\u91D1\u306E\u738B\u51A0\uFF01",
          crown_choice_first: "\u{1F451} +{casts}\u56DE & \u9EC4\u91D1\u306E\u91E3\u7AFF\uFF01",
          crown_choice_repeat: "\u{1F451} \u9EC4\u91D1\u306E\u738B\u51A0\uFF01+{casts}\u56DE",
          crown_wear_now: "\u{1F451} \u4ECA\u3059\u3050\u304B\u3076\u308B",
          crown_keep_bag: "\u{1F392} \u3042\u3068\u3067"
        }
      };
    }
  });

  // ../../../projects/DadaKitty-src/locales/ko-KR.json
  var require_ko_KR = __commonJS({
    "../../../projects/DadaKitty-src/locales/ko-KR.json"(exports, module) {
      module.exports = {
        _version: 1,
        meta: {
          name: "\uD55C\uAD6D\uC5B4",
          code: "ko-KR"
        },
        menu: {
          header: "\u{1F408}\u200D\u2B1B DadaKitty \uAC80\uC740 \uACE0\uC591\uC774",
          close_title: "\uBA54\uB274 \uB2EB\uAE30 (Esc)",
          tab_appearance: "\u{1F431} \uC678\uD615\xB7\uBC18\uC751",
          tab_system: "\u2699\uFE0F \uD0A4\uBCF4\uB4DC\xB7OBS\xB7\uC124\uC815",
          tab_looks: "\uC678\uD615",
          tab_interact: "\uC0C1\uD638\uC791\uC6A9",
          tab_sys: "\uC2DC\uC2A4\uD15C",
          section_breed: "\uCE90\uB9AD\uD130 \uC2A4\uD0A8",
          breed_mcp_title: "MCP\uB85C AI \uCEE4\uC2A4\uD140 \uC2A4\uD0A8 \uC81C\uC791 \uC9C0\uC6D0",
          breed_collapse_title: "\uCE90\uB9AD\uD130 \uBAA9\uB85D \uD3BC\uCE58\uAE30 / \uC811\uAE30",
          section_style: "\uC2A4\uD0C0\uC77C\xB7\uB80C\uB354",
          render_mode_short: "\uB80C\uB354 \uBAA8\uB4DC",
          render_3d_short: "3D",
          render_2d_short: "2D",
          collar_short: "\uBAA9\uAC78\uC774 \uBC29\uC6B8",
          headphone_short: "\uD5E4\uB4DC\uC14B",
          headphone_auto_short: "\uC790\uB3D9",
          headphone_on_short: "\uD56D\uC0C1",
          tablet_short: "\uD0C0\uBE14\uB81B",
          tablet_auto_short: "\uC790\uB3D9",
          tablet_mouse_short: "\uB9C8\uC6B0\uC2A4",
          tablet_on_short: "\uD56D\uC0C1",
          gamepad_short: "\uAC8C\uC784\uD328\uB4DC",
          gamepad_auto_short: "\uC790\uB3D9",
          gamepad_off_short: "\uB044\uAE30",
          gamepad_on_short: "\uD56D\uC0C1",
          section_keyboard: "\uD0A4\uBCF4\uB4DC\xB7\uAF2C\uB9AC",
          section_kb_only: "\uD0A4\uBCF4\uB4DC \uC124\uC815",
          section_peripherals_tail: "\uC8FC\uBCC0\uAE30\uAE30\xB7\uAF2C\uB9AC",
          section_toggle_title: "\uD3BC\uCE58\uAE30 / \uC811\uAE30",
          kb_layout_short: "\uBC30\uC5F4",
          kb_orient_short: "\uC2DC\uC810",
          kb_65_short: "65%",
          kb_98_short: "98",
          kb_108_short: "108",
          section_companion: "\uB3D9\uBC18 \uC124\uC815",
          section_emotions: "\uD45C\uC815 \uC561\uC158",
          emotions_obs_title: "\uBC14\uD0D5\uD654\uBA74\xB7OBS\xB7\uBC29\uC1A1 \uCC3D \uC2E4\uC2DC\uAC04 \uB3D9\uAE30\uD654",
          emotion_happy: "\uD589\uBCF5",
          emotion_angry: "\uD654\uB0A8",
          emotion_boop: "\uC7AC\uCC44\uAE30",
          emotion_chin: "\uD558\uD2B8",
          emotion_dizzy: "\uC5B4\uC9C0\uB7FC",
          emotion_sleep: "\uC878\uB9BC",
          toggle_emotion_hotkeys: "\uD45C\uC815 \uB2E8\uCD95\uD0A4",
          obs_sync_hint: "\uC4F0\uB2E4\uB4EC\uAE30\xB7\uCC0C\uB974\uAE30\xB7\uD45C\uC815 \uB2E8\uCD95\uD0A4\uAC00 OBS\uC640 \uB3D9\uAE30\uD654\uB429\uB2C8\uB2E4",
          toggle_lock_short: "\uD074\uB9AD \uD1B5\uACFC \uC7A0\uAE08",
          section_general: "\uC77C\uBC18 \uC124\uC815",
          fps_short: "FPS \uC81C\uD55C",
          lang_short: "\uC5B8\uC5B4",
          reset_pos_short: "\uC704\uCE58 \uCD08\uAE30\uD654",
          desktop_shortcut_short: "\uBC14\uD0D5\uD654\uBA74 \uC544\uC774\uCF58",
          admin_restart: "\uAD00\uB9AC\uC790 \uAD8C\uD55C\uC73C\uB85C \uB2E4\uC2DC \uC2DC\uC791 (\uAC8C\uC784 \uC785\uB825\uC6A9)",
          admin_ready: "\u2713 \uAD00\uB9AC\uC790 \uAD8C\uD55C\uC73C\uB85C \uC2E4\uD589 \uC911",
          admin_pill: "\uAC8C\uC784 \uAD8C\uD55C",
          admin_pill_ready: "\uAD8C\uD55COK",
          mac_input_diag: "\uC785\uB825 \uBAA8\uB2C8\uD130\uB9C1 \uC9C4\uB2E8 (\uD0A4 \uBB34\uBC18\uC751 \uBCF5\uAD6C)",
          wayland_input_hint: "Wayland \uC804\uC5ED \uC785\uB825 \uC124\uC815 (\uBA85\uB839 \uBCF5\uC0AC \uD6C4 \uC7AC\uB85C\uADF8\uC778)",
          section_mcp: "AI \uC791\uC5C5 \uC5F0\uB3D9 & MCP",
          section_obs: "OBS \uD22C\uBA85 \uC18C\uC2A4",
          copy_obs_short: "\uC18C\uC2A4 \uC8FC\uC18C \uBCF5\uC0AC",
          breed_label: "\uCE90\uB9AD\uD130 \uC2A4\uD0A8 (MCP \uCEE4\uC2A4\uD140 \uC9C0\uC6D0)",
          render_mode_label: "\uB80C\uB354 \uBAA8\uB4DC (3D / 2D)",
          render_3d: "\u2728 3D \uD53C\uADDC\uC5B4",
          render_3d_title: "Three.js 3D \uC785\uCCB4 \uD53C\uADDC\uC5B4",
          render_2d: "\u{1F3A8} 2D \uD074\uB798\uC2DD",
          render_2d_title: "\uAC00\uBCBC\uC6B4 2D \uD074\uB798\uC2DD \uB4DC\uB85C\uC789",
          collar_label: "3D \uBAA9\uAC78\uC774 \uBC29\uC6B8",
          collar_none: "\uC5C6\uC74C",
          collar_red: "\uBE68\uAC15",
          collar_blue: "\uD30C\uB791",
          collar_pink: "\uBD84\uD64D",
          collar_green: "\uCD08\uB85D",
          headphone_label: "\uAC8C\uC774\uBC0D \uD5E4\uB4DC\uC14B",
          headphone_off: "\uB044\uAE30",
          headphone_auto: "\u{1F3AE} \uAC8C\uC784 \uC790\uB3D9",
          headphone_on: "\u{1F3A7} \uD56D\uC0C1 \uCC29\uC6A9",
          eye_gaze_short: "\uC2DC\uC120 \uCD94\uC801",
          eye_gaze_screen: "\uD654\uBA74 \uC911\uC559",
          eye_gaze_window: "\uCEE4\uC11C \uC9C1\uC2DC",
          eye_gaze_screen_title: "\uD654\uBA74 \uC911\uC559\uC744 \uAE30\uC900\uC73C\uB85C \uB9C8\uC6B0\uC2A4\uB97C \uB530\uB77C\uAC00 \uAD6C\uC11D\uC5D0\uC11C\uB3C4 \uB208\uC774 \uCE58\uCF1C\uB728\uC774\uC9C0 \uC54A\uC73C\uBA70, \uAC00\uAE4C\uC774 \uC624\uBA74 \uC790\uC5F0\uC2A4\uB7FD\uAC8C \uB208\uC744 \uB9DE\uCDA5\uB2C8\uB2E4",
          eye_gaze_window_title: "\uACE0\uC591\uC774 \uC704\uCE58\uC5D0\uC11C \uC2E4\uC81C \uCEE4\uC11C \uBC29\uD5A5\uC744 \uC9C1\uC811 \uBC14\uB77C\uBD05\uB2C8\uB2E4(\uAE30\uC874 \uBC29\uC2DD, \uC911\uC559 \uBC30\uCE58\uC5D0 \uC801\uD569)",
          toggle_privacy: "\uBE44\uBC00\uBC88\uD638 \uC785\uB825 \uC2DC \uB208 \uAC00\uB9AC\uAE30",
          toggle_bubbles: "\uD0A4 \uC785\uB825 \uB9D0\uD48D\uC120 \uD45C\uC2DC",
          toggle_lock_windows: "\uD074\uB9AD \uD1B5\uACFC \uC7A0\uAE08 (Alt \uD574\uC81C)",
          toggle_lock_macos: "\uD074\uB9AD \uD1B5\uACFC \uC7A0\uAE08 (Option \uD574\uC81C)",
          hover_fade_short: "\uD638\uBC84 \uD22C\uBA85",
          hover_fade_off: "\uB044\uAE30",
          hover_fade_off_title: "\uD638\uBC84 \uD22C\uBA85\uD654 \uB044\uAE30",
          hover_fade_ctrl_windows: "Ctrl",
          hover_fade_ctrl_macos: "\u2303",
          hover_fade_ctrl_title_windows: "Ctrl\uC744 \uB204\uB978 \uCC44 \uACE0\uC591\uC774 \uC704\uB85C \uB9C8\uC6B0\uC2A4\uB97C \uC62C\uB9AC\uBA74 \uBC18\uD22C\uBA85 \uBC0F \uC784\uC2DC \uD074\uB9AD \uD1B5\uACFC (\uD3C9\uC18C \uC88C/\uC6B0\uD074\uB9AD \uC815\uC0C1 \uC720\uC9C0)",
          hover_fade_ctrl_title_macos: "\u2303 Control\uC744 \uB204\uB978 \uCC44 \uACE0\uC591\uC774 \uC704\uB85C \uB9C8\uC6B0\uC2A4\uB97C \uC62C\uB9AC\uBA74 \uBC18\uD22C\uBA85 \uBC0F \uC784\uC2DC \uD074\uB9AD \uD1B5\uACFC (\uD3C9\uC18C \uC88C/\uC6B0\uD074\uB9AD \uC815\uC0C1 \uC720\uC9C0)",
          hover_fade_locked: "\uC7A0\uAE08 \uC2DC",
          hover_fade_locked_title_windows: "\uD074\uB9AD \uD1B5\uACFC \uC7A0\uAE08 \uC0C1\uD0DC\uC5D0\uC11C \uB9C8\uC6B0\uC2A4\uB97C \uC62C\uB9AC\uBA74 \uC790\uB3D9 \uBC18\uD22C\uBA85 (Alt\uB85C \uBCF5\uC6D0/\uC870\uC791), \uC7A0\uAE08 \uD574\uC81C \uC2DC\uC5D0\uB3C4 Ctrl+\uD638\uBC84 \uC9C0\uC6D0",
          hover_fade_locked_title_macos: "\uD074\uB9AD \uD1B5\uACFC \uC7A0\uAE08 \uC0C1\uD0DC\uC5D0\uC11C \uB9C8\uC6B0\uC2A4\uB97C \uC62C\uB9AC\uBA74 \uC790\uB3D9 \uBC18\uD22C\uBA85 (Option\uC73C\uB85C \uBCF5\uC6D0/\uC870\uC791), \uC7A0\uAE08 \uD574\uC81C \uC2DC\uC5D0\uB3C4 \u2303 Control+\uD638\uBC84 \uC9C0\uC6D0",
          toggle_sound: "\uC4F0\uB2E4\uB4EC\uAE30 \uACE8\uACE8\uC1A1",
          toggle_idle_purr: "\uB300\uAE30 \uAFB9\uAFB9\uC774 \uACE8\uACE8\uC1A1",
          toggle_typing_sound: "\uD0C0\uC774\uD551\xB7\uD074\uB9AD \uD6A8\uACFC\uC74C",
          toggle_switch_animation: "\uCE90\uB9AD\uD130 \uC804\uD658",
          volume_label: "\uC74C\uB7C9",
          volume_reset_title: "\uD074\uB9AD\uD558\uC5EC 100%\uB85C \uCD08\uAE30\uD654",
          mute_toggle: "\uC74C\uC18C\uAC70",
          mute_title: "\uC74C\uC18C\uAC70 \uC804\uD658",
          muted_short: "\uC74C\uC18C\uAC70",
          toggle_top: "\uD56D\uC0C1 \uC704\uC5D0 \uD45C\uC2DC",
          toggle_yield_fullscreen: "\uC804\uCCB4 \uD654\uBA74 \uC2DC \uC790\uB3D9 \uC591\uBCF4",
          toggle_autostart: "\uC2DC\uC791 \uC2DC \uC790\uB3D9 \uC2E4\uD589",
          toggle_autostart_admin: "\uAD00\uB9AC\uC790 \uAD8C\uD55C\uC73C\uB85C \uC790\uB3D9 \uC2E4\uD589",
          toggle_autostart_admin_title: "\uC124\uC815 \uC2DC UAC 1\uD68C \uC2B9\uC778 \uD6C4, \uB2E4\uC74C \uB85C\uADF8\uC778\uBD80\uD130 \uD31D\uC5C5 \uC5C6\uC774 \uAD00\uB9AC\uC790 \uAD8C\uD55C\uC73C\uB85C \uC790\uB3D9 \uC2E4\uD589",
          pause_hotkey_label: "\uC77C\uC2DC\uC815\uC9C0 \uB2E8\uCD95\uD0A4",
          pause_hotkey_title: "\uD074\uB9AD \uD6C4 \uB2E8\uCD95\uD0A4 \uC870\uD569 \uC785\uB825 (\uC804\uC5ED \uAC10\uC9C0 \uC77C\uC2DC\uC815\uC9C0 \uBC0F \uC228\uAE30\uAE30, \uB2E4\uC2DC \uB20C\uB7EC \uBCF5\uAD6C / Esc \uCDE8\uC18C)",
          pause_hotkey_recording: "\uD0A4 \uC785\uB825 \uC911\u2026",
          pause_hotkey_unset: "\uBBF8\uC124\uC815",
          pause_hotkey_clear: "\uB2E8\uCD95\uD0A4 \uC9C0\uC6B0\uAE30",
          pause_hotkey_conflict: "\u26A0 \uB2E4\uB978 \uC571\uC5D0\uC11C \uC0AC\uC6A9 \uC911\uC778 \uB2E8\uCD95\uD0A4\uC785\uB2C8\uB2E4. \uB2E4\uB978 \uC870\uD569\uC744 \uC785\uB825\uD574 \uC8FC\uC138\uC694",
          kb_label: "\uD0A4\uBCF4\uB4DC \uBC30\uC5F4 \uBC0F \uC2DC\uC810",
          kb_65: "65% \uCF64\uD329\uD2B8",
          kb_98: "98 \uCF64\uD329\uD2B8",
          kb_108: "108 \uD480\uBC30\uC5F4",
          kb_macbook: "MacBook",
          kb_finish: "MacBook \uC0C9\uC0C1",
          kb_black: "\uBE14\uB799",
          kb_white: "\uD654\uC774\uD2B8",
          pointer: "\uD3EC\uC778\uD305 \uC7A5\uCE58",
          mouse: "\uB9C8\uC6B0\uC2A4",
          trackpad: "\uD2B8\uB799\uD328\uB4DC",
          pad_unavailable: "\uD130\uCE58 \uC704\uCE58\uB97C \uC77D\uC744 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4. \uD074\uB9AD\uC740 \uACC4\uC18D \uD45C\uC2DC\uB429\uB2C8\uB2E4.",
          kb_cat: "\uACE0\uC591\uC774 \uC2DC\uC810",
          kb_viewer: "\uC2DC\uCCAD\uC790 \uC2DC\uC810",
          tail_label: "\uAF2C\uB9AC \uD0C0\uAC74 \uBAA8\uB4DC",
          tail_smart: "\uC2A4\uB9C8\uD2B8",
          tail_custom: "\uCEE4\uC2A4\uD140",
          tail_edge: "\uAC00\uC7A5\uC790\uB9AC",
          tail_off: "\uB044\uAE30",
          tail_badge_smart: "\uC2A4\uB9C8\uD2B8 \uBCF4\uC870",
          tail_badge_custom: "\uC9C0\uC815 \uD0A4\uB9CC",
          tail_badge_edge: "\uC6B0\uCE21 \uC601\uC5ED",
          tail_badge_off: "\uD754\uB4E4\uAE30\uB9CC",
          tail_pick_btn: "\u{1F43E} \uD0A4\uBCF4\uB4DC\uC5D0\uC11C \uAF2C\uB9AC \uD0A4 \uC120\uD0DD",
          tail_keys_count: "{count} \uD0A4",
          scale_label: "\uD06C\uAE30 \uC870\uC808",
          scale_reset_title: "\uD074\uB9AD\uD558\uC5EC 100%\uB85C \uCD08\uAE30\uD654",
          opacity_label: "\uBD88\uD22C\uBA85\uB3C4",
          opacity_reset_title: "\uD074\uB9AD\uD558\uC5EC 100%\uB85C \uCD08\uAE30\uD654",
          perf_lang_label: "FPS \uC81C\uD55C \uBC0F \uC5B8\uC5B4",
          fps_auto: "\uC790\uB3D9",
          fps_60: "60 FPS",
          fps_eco: "30 FPS",
          fps_auto_title: "\uD3C9\uC18C 60 FPS, \uAC8C\uC784\uC774\uB098 CAD/\uB514\uC790\uC778 \uC571 \uC804\uBA74 \uC2DC \uC790\uB3D9 30 FPS \uC808\uC804",
          fps_60_title: "\uD56D\uC0C1 60 FPS \uC720\uC9C0 (\uAC8C\uC784/CAD \uC790\uB3D9 \uD504\uB808\uC784 \uC81C\uD55C \uC548 \uD568)",
          fps_eco_title: "\uD56D\uC0C1 30 FPS \uC808\uC804 \uBAA8\uB4DC",
          lang_auto: "\uC2DC\uC2A4\uD15C \uC790\uB3D9",
          toggle_obs: "OBS \uD22C\uBA85 \uBE0C\uB77C\uC6B0\uC800 \uC18C\uC2A4",
          copy_obs: "OBS \uC18C\uC2A4 \uC8FC\uC18C \uBCF5\uC0AC",
          obs_hint: "\uD06C\uB85C\uB9C8 \uBD88\uD544\uC694",
          obs_hide_pet: "OBS \uC804\uC6A9 \uD45C\uC2DC (\uBC14\uD0D5\uD654\uBA74 \uC228\uAE40)",
          obs_eye_anchor_label: "\uC2DC\uC120 \uC704\uCE58",
          obs_eye_anchor_title: "OBS / \uBC29\uC1A1 \uD654\uBA74\uC5D0\uC11C \uACE0\uC591\uC774\uAC00 \uB193\uC778 \uC704\uCE58\uC5D0 \uB9DE\uCDB0 \uC2DC\uC120 \uAE30\uC900\uC744 \uC870\uC815\uD569\uB2C8\uB2E4 (URL ?anchor=bottom-left \uC9C0\uC6D0)",
          obs_eye_anchor_center: "\uC911\uC559 \uB300\uCE6D",
          obs_eye_anchor_bottom_left: "\uC88C\uCE21 \uD558\uB2E8",
          obs_eye_anchor_bottom_right: "\uC6B0\uCE21 \uD558\uB2E8",
          obs_eye_anchor_top_left: "\uC88C\uCE21 \uC0C1\uB2E8",
          obs_eye_anchor_top_right: "\uC6B0\uCE21 \uC0C1\uB2E8",
          obs_eye_anchor_left: "\uC88C\uCE21 \uC911\uC559",
          obs_eye_anchor_right: "\uC6B0\uCE21 \uC911\uC559",
          section_live: "\uBC29\uC1A1 \uB3C4\uC6B0\uBBF8 \uCEA1\uCC98 \uCC3D",
          live_chroma_label: "\uBC30\uACBD \uC0C9",
          live_chroma_blue: "\uBE14\uB8E8",
          live_chroma_green: "\uADF8\uB9B0",
          live_chroma_magenta: "\uD551\uD06C",
          live_hide_pet: "\uBC29\uC1A1 \uCC3D \uC804\uC6A9 (\uBC14\uD0D5\uD654\uBA74 \uACE0\uC591\uC774 \uC228\uAE40)",
          live_guide_hint: '\uCC3D \uCEA1\uCC98 "DadaKitty Live" \u2192 \uD06C\uB85C\uB9C8\uD0A4',
          toggle_mcp: "MCP \uC11C\uBC84 \uCF1C\uAE30",
          copy_mcp: "MCP \uC124\uC815 \uBCF5\uC0AC",
          mcp_hint: "AI \uD3AB",
          copy_hooks: "AI \uC791\uC5C5 \uC0C1\uD0DC \uC5F0\uB3D9",
          hooks_hint: "\uCF54\uB529 \uC54C\uB9BC",
          mcp_guide_hint: "\uD504\uB86C\uD504\uD2B8\uB97C AI\uC5D0 \uBCF4\uB0B4\uBA74 \uACE0\uC591\uC774\uAC00 \uC791\uC5C5 \uC9C4\uD589\uACFC \uC644\uB8CC\uB97C \uC2E4\uC2DC\uAC04 \uD45C\uC2DC",
          copied_hint: "\uBCF5\uC0AC\uB428 \u2713",
          created_hint: "\uC0DD\uC131\uB428 \u2713",
          desktop_shortcut: "\uBC14\uD0D5\uD654\uBA74 \uBC14\uB85C\uAC00\uAE30 \uB9CC\uB4E4\uAE30",
          reset_pos: "\uC6B0\uCE21 \uD558\uB2E8\uC73C\uB85C \uC704\uCE58 \uCD08\uAE30\uD654",
          check_update: "\uC5C5\uB370\uC774\uD2B8 \uD655\uC778 v{ver}",
          update_ready: "v{ver} \uC5C5\uB370\uC774\uD2B8",
          checking_short: "\uD655\uC778 \uC911...",
          quit: "\uC885\uB8CC",
          section_treat: "\uCE04\uB974 \uAC04\uC2DD",
          treat_feed_btn: "\u{1F41F} \uCE04\uB974 \uC8FC\uAE30",
          treat_feeding_btn: "\u270B \uAC04\uC2DD \uC8FC\uB294 \uC911",
          treat_fed_count: "{count}\uAC1C",
          treat_flavor_tuna: "\uCC38\uCE58",
          treat_flavor_chicken: "\uB2ED\uAC00\uC2B4\uC0B4",
          treat_flavor_salmon: "\uC5F0\uC5B4",
          treat_flavor_bonito: "\uAC00\uB2E4\uB791\uC5B4",
          nametag_short: "\uC0DD\uC120 \uC774\uB984\uD45C",
          nametag_placeholder: "\uACE0\uC591\uC774 \uC774\uB984\u2026",
          nametag_clear_title: "\uC774\uB984 \uC9C0\uC6B0\uAE30",
          nametag_material_short: "\uC774\uB984\uD45C \uC7AC\uC9C8",
          pet_hidden_banner: "\uACE0\uC591\uC774\uAC00 \uC228\uACA8\uC9D0",
          pet_paused_banner: "\uAC10\uC9C0 \uC77C\uC2DC \uC815\uC9C0 \uBC0F \uC228\uAE40",
          show_pet_btn: "\uD45C\uC2DC",
          resume_pet_btn: "\uC7AC\uAC1C",
          toggle_pet_visible: "\uB370\uC2A4\uD06C\uD1B1 \uACE0\uC591\uC774 \uD45C\uC2DC",
          toggle_pause_guard: "\uAC10\uC9C0 \uC77C\uC2DC \uC815\uC9C0 \uBC0F \uC228\uAE40",
          display_short: "\uB514\uC2A4\uD50C\uB808\uC774",
          display_free: "\uC790\uC720 \uBC30\uCE58",
          display_primary: "\uC8FC \uBAA8\uB2C8\uD130",
          display_nth: "\uBAA8\uB2C8\uD130 {n}",
          tagmat_silver: "\uBE0C\uB7EC\uC2DC\uB4DC \uC2E4\uBC84",
          tagmat_gold: "\uC0F4\uD398\uC778 \uACE8\uB4DC",
          tagmat_rose: "\uB85C\uC988 \uACE8\uB4DC",
          tagmat_cobalt: "\uCF54\uBC1C\uD2B8 \uBE14\uB8E8",
          tagmat_obsidian: "\uC635\uC2DC\uB514\uC5B8",
          tagmat_cream: "\uD06C\uB9BC \uC5D0\uB098\uBA5C",
          tagmat_crimson: "\uD06C\uB9BC\uC2A8 \uC5D0\uB098\uBA5C",
          crown_label: "\uD669\uAE08 \uC655\uAD00",
          gold_rod_label: "\u2728 \uD669\uAE08 \uB09A\uC2EF\uB300",
          gold_rod_tip: "\uAC8C\uC774\uC9C0 \uBC14\uAC00 \uB113\uC5B4\uC838 \uBAA8\uB4E0 \uBB3C\uACE0\uAE30\uB97C \uB354 \uC27D\uAC8C \uB09A\uC744 \uC218 \uC788\uC2B5\uB2C8\uB2E4",
          dafeiyu_fishing_note: "\u{1F433} \uACE0\uB798\uC18C\uB140\uB294 2D \uB09A\uC2DC \uC9C0\uC6D0 (\uCE04\uB974\uB294 \uACE0\uC591\uC774 \uC804\uC6A9)",
          dafeiyu_fishing_note_crown: "\u{1F433} \uACE0\uB798\uC18C\uB140\uB294 2D \uB09A\uC2DC\xB7\uD669\uAE08 \uC655\uAD00 \uC9C0\uC6D0 (\uCE04\uB974\uB294 \uACE0\uC591\uC774 \uC804\uC6A9)",
          section_fishing: "\u{1F3A3} \uB09A\uC2DC\uD558\uAE30",
          fishing_casts_unlimited: "\u221E \uBB34\uC81C\uD55C",
          fishing_casts_left: "\uB0A8\uC740 {count}\uD68C",
          fishing_typing_toggle: "\u2328\uFE0F {keys}\uD0A4=\uB09A\uC2DC 1\uD68C",
          fishing_typing_progress: "\uC785\uB825 {progress} / {total}",
          fishing_typing_privacy: "\uBE44\uBC00\uBC88\uD638 \uC81C\uC678",
          fishing_start_btn: "\u{1F3A3} \uB09A\uC2DC \uC2DC\uC791",
          fishing_stop_btn: "\u23F9\uFE0F \uB09A\uC2DC \uC885\uB8CC",
          fishing_play_mode: "\uD50C\uB808\uC774 \uBAA8\uB4DC",
          fishing_play_companion: "\u{1F43E} \uC790\uB3D9",
          fishing_play_manual: "\u{1F3A3} \uC218\uB3D9",
          fishing_reel_mode: "\uB9B4 \uBC29\uC2DD",
          fishing_reel_bar: "\u{1F3A3} \uBC14 \uC870\uC791",
          fishing_reel_wheel: "\u{1F5B1}\uFE0F \uD720",
          fishing_dex_drumstick: "\u{1F357} \uB2ED\uB2E4\uB9AC \xD7{count}",
          fishing_dex_salmon: "\u{1F363} \uC5F0\uC5B4 \xD7{count}",
          fishing_dex_lobster: "\u{1F99E} \uB78D\uC2A4\uD130 \xD7{count}",
          fishing_dex_crown_rod: "\u{1F451} \uC655\uAD00 \xB7 \u2728\uD669\uAE08\uB300",
          fishing_dex_crown_owned: "\u{1F451} \uBCF4\uC720 \uC911",
          fishing_dex_crown_rod_tip: "\uD669\uAE08 \uB09A\uC2EF\uB300 \uD574\uAE08: \uAC8C\uC774\uC9C0 \uBC14\uAC00 \uB113\uC5B4\uC838 \uBAA8\uB4E0 \uBB3C\uACE0\uAE30\uB97C \uB354 \uC27D\uAC8C \uB09A\uC744 \uC218 \uC788\uC5B4\uC694!",
          section_treat_feed: "\u{1F356} \uCE04\uB974 \uC8FC\uAE30",
          treat_flavor_lobster: "\uB78D\uC2A4\uD130",
          treat_feed_action: "\u{1F356} \uCE04\uB974 \uC8FC\uAE30",
          treat_feed_empty: "\uCE04\uB974 \uC5C6\uC74C \xB7 \uB09A\uC2DC\uD558\uB7EC \uAC00\uAE30",
          section_audio: "\uC18C\uB9AC\xB7\uD6A8\uACFC\uC74C",
          section_companion_privacy: "\uB3D9\uBC18\xB7\uD504\uB77C\uC774\uBC84\uC2DC",
          summary_privacy_on: "\uC5FF\uBCF4\uAE30 \uBC29\uC9C0 ON",
          summary_privacy_off: "\uC5FF\uBCF4\uAE30 \uBC29\uC9C0 OFF",
          section_display: "\uCC3D\xB7\uB514\uC2A4\uD50C\uB808\uC774",
          section_startup: "\uC2DC\uC791\xB7\uC548\uD2F0\uCE58\uD2B8",
          summary_startup_paused: "\uC77C\uC2DC\uC815\uC9C0",
          summary_startup_admin: "\uAD00\uB9AC\uC790 \uC790\uB3D9",
          summary_startup_auto: "\uC790\uB3D9 \uC2DC\uC791",
          summary_startup_manual: "\uC218\uB3D9 \uC2DC\uC791",
          update_retry: "\u26A0 \uC7AC\uC2DC\uB3C4",
          author_label: "\uC81C\uC791\uC790: \u8001\u9646\u8BF4",
          switch_animation_toggle: "\uCE90\uB9AD\uD130 \uC804\uD658",
          emotion_ears: "\uADC0",
          emotion_paws: "\uC55E\uBC1C",
          emotion_belly: "\uBC30"
        },
        privacy: {
          keys_hidden: "\u{1F512} \uBE44\uBC00\uBC88\uD638 \uC785\uB825 \uC911 \xB7 \uD0A4 \uC228\uAE40",
          keys_hidden_dafeiyu: "\u{1F512} \uBCF4\uC9C0 \uC54A\uC544\uC694 \xB7 \uD0A4 \uC228\uAE40"
        },
        breeds: {
          black: "\uAC80\uC740 \uACE0\uC591\uC774",
          ragdoll: "\uB799\uB3CC",
          "orange-tabby": "\uCE58\uC988 \uD0DC\uBE44",
          calico: "\uC0BC\uC0C9\uC774",
          tuxedo: "\uD131\uC2DC\uB3C4",
          siamese: "\uC0F4 \uACE0\uC591\uC774",
          dafeiyu: "\u{1F433} \uACE0\uB798\uC18C\uB140"
        },
        toast: {
          checking: "\u{1F50D} \uC5C5\uB370\uC774\uD2B8 \uD655\uC778 \uC911...",
          available: "\uC0C8 \uBC84\uC804 v{ver} \uCD9C\uC2DC\uB428",
          up_to_date: "\uCD5C\uC2E0 \uBC84\uC804\uC785\uB2C8\uB2E4 (v{ver})",
          btn_install: "\uC9C0\uAE08 \uC5C5\uB370\uC774\uD2B8",
          btn_open: "\uB9B4\uB9AC\uC2A4 \uC5F4\uAE30",
          btn_unlock: "\uC7A0\uAE08 \uD574\uC81C",
          locked_windows: "\uD074\uB9AD \uD1B5\uACFC \uC7A0\uAE08\uB428 \xB7 Alt \uB204\uB974\uAE30 \uB610\uB294 \uC7A0\uAE08 \uD574\uC81C",
          locked_macos: "\uD074\uB9AD \uD1B5\uACFC \uC7A0\uAE08\uB428 \xB7 Option \uB204\uB974\uAE30 \uB610\uB294 \uC7A0\uAE08 \uD574\uC81C",
          unlocked: "\uD074\uB9AD \uD1B5\uACFC \uC7A0\uAE08\uC774 \uD574\uC81C\uB418\uC5C8\uC2B5\uB2C8\uB2E4",
          tail_picker_hint: "\u{1F43E} \uD0A4\uBCF4\uB4DC\uB97C \uD074\uB9AD\uD574 \uAF2C\uB9AC \uD0A4 \uC9C0\uC815 ({count}\uAC1C \uC120\uD0DD)",
          tail_picker_clear: "\uCD08\uAE30\uD654",
          tail_picker_done: "\uC644\uB8CC",
          btn_admin: "\uAD00\uB9AC\uC790 \uC7AC\uC2DC\uC791",
          game_admin_hint: "\uAD00\uB9AC\uC790 \uAD8C\uD55C \uAC8C\uC784 \xB7 \uC2B9\uACA9 \uD6C4 \uD0A4 \uB3D9\uAE30\uD654",
          wayland_input_hint: "Wayland \uC804\uC5ED \uC785\uB825\uC740 input \uADF8\uB8F9 \uCD94\uAC00 \uD6C4 \uC7AC\uB85C\uADF8\uC778\uC774 \uD544\uC694\uD569\uB2C8\uB2E4",
          wayland_copy_cmd: "\uBA85\uB839 \uBCF5\uC0AC",
          treat_hint_track: "\uC785 \uAC00\uAE4C\uC774\uC11C \uC88C\uD074\uB9AD \uC720\uC9C0 \xB7 \uC6B0\uD074\uB9AD/Esc \uC885\uB8CC",
          treat_hint_licking: "\uD560\uC9DD\uD560\uC9DD {pct}% \u{1F60B}",
          treat_hint_impatient: "\u{1F4A2} \uBE68\uB9AC \uC9DC\uC918\uC694! \uC88C\uD074\uB9AD \uC720\uC9C0",
          treat_hint_afterglow: "\u2728 \uB2E4 \uBA39\uC5C8\uC5B4\uC694! \uB300\uB9CC\uC871 \u{1F49B}"
        },
        tray: {
          tooltip: "DadaKitty",
          tooltip_admin: "DadaKitty (\uAD00\uB9AC\uC790 \xB7 \uAC8C\uC784 \uC785\uB825 \uC900\uBE44\uB428)",
          open_menu: "\uC124\uC815 \uD328\uB110 \uC5F4\uAE30",
          toggle_show: "DadaKitty \uD45C\uC2DC / \uC228\uAE30\uAE30",
          pause_guard: "\uC785\uB825 \uAC10\uC9C0 \uC77C\uC2DC\uC815\uC9C0 \uBC0F \uC228\uAE30\uAE30 (\uC548\uD2F0\uCE58\uD2B8 \uBCF4\uD638)",
          admin_ready: "\u2713 \uAD00\uB9AC\uC790 \uAD8C\uD55C\uC73C\uB85C \uC2E4\uD589 \uC911",
          admin_restart: "\uAD00\uB9AC\uC790 \uAD8C\uD55C\uC73C\uB85C \uB2E4\uC2DC \uC2DC\uC791 (\uAC8C\uC784 \uC785\uB825\uC6A9)",
          click_through_windows: "\uD074\uB9AD \uD1B5\uACFC \uC7A0\uAE08 (Alt \uB204\uB974\uACE0 \uC870\uC791)",
          click_through_macos: "\uD074\uB9AD \uD1B5\uACFC \uC7A0\uAE08 (Option \uB204\uB974\uACE0 \uC870\uC791)",
          hover_fade_menu: "\uD638\uBC84 \uD22C\uBA85\uD654 (\uAC00\uB9BC \uD574\uC18C)",
          hover_fade_off: "\uB044\uAE30 (\uAE30\uBCF8)",
          hover_fade_ctrl_windows: "Ctrl \uB204\uB974\uACE0 \uD638\uBC84 \uC2DC \uBC18\uD22C\uBA85 (\uC77C\uBC18 \uD074\uB9AD \uC720\uC9C0)",
          hover_fade_ctrl_macos: "\u2303 Control \uB204\uB974\uACE0 \uD638\uBC84 \uC2DC \uBC18\uD22C\uBA85 (\uC77C\uBC18 \uD074\uB9AD \uC720\uC9C0)",
          hover_fade_locked: "\uD074\uB9AD \uD1B5\uACFC \uC7A0\uAE08 \uC2DC \uC790\uB3D9 \uBC18\uD22C\uBA85 (+ Ctrl)",
          privacy_guard: "\uBE44\uBC00\uBC88\uD638 \uC785\uB825 \uC2DC \uB208 \uAC00\uB9AC\uAE30",
          key_bubbles: "\uD0A4 \uC785\uB825 \uB9D0\uD48D\uC120 \uD45C\uC2DC",
          sound_toggle: "\uC4F0\uB2E4\uB4EC\uAE30 \uACE8\uACE8\uC1A1",
          idle_purr_toggle: "\uB300\uAE30 \uAFB9\uAFB9\uC774 \uACE8\uACE8\uC1A1",
          typing_sound_toggle: "\uD0C0\uC774\uD551\xB7\uD074\uB9AD \uD6A8\uACFC\uC74C",
          switch_animation_toggle: "\uCE90\uB9AD\uD130 \uC804\uD658",
          volume_menu: "\uC74C\uB7C9 \uBC0F \uC74C\uC18C\uAC70",
          sound_muted: "\uC74C\uC18C\uAC70 (\uBAA8\uB4E0 \uC18C\uB9AC \uB044\uAE30)",
          always_on_top: "\uD56D\uC0C1 \uC704\uC5D0 \uD45C\uC2DC",
          yield_on_fullscreen: "\uC804\uCCB4 \uD654\uBA74 \uC601\uC0C1\xB7\uAC8C\uC784 \uC2DC \uC790\uB3D9\uC73C\uB85C \uB4A4\uB85C \uC228\uAE30",
          autostart: "\uC2DC\uC791 \uC2DC \uC790\uB3D9 \uC2E4\uD589",
          autostart_admin: "\uAD00\uB9AC\uC790 \uAD8C\uD55C\uC73C\uB85C \uC2DC\uC791 \uC2DC \uC790\uB3D9 \uC2E4\uD589",
          mcp_toggle: "MCP \uC11C\uBC84 \uCF1C\uAE30",
          obs_menu: "OBS \uD22C\uBA85 \uBC29\uC1A1 \uC18C\uC2A4",
          obs_toggle: "OBS \uC18C\uC2A4 \uCF1C\uAE30 (127.0.0.1:{port})",
          obs_hide_pet: "OBS \uC804\uC6A9 \uD45C\uC2DC (\uBC14\uD0D5\uD654\uBA74 \uC228\uAE40)",
          obs_open_browser: "\uBE0C\uB77C\uC6B0\uC800\uC5D0\uC11C OBS \uC18C\uC2A4 \uBBF8\uB9AC\uBCF4\uAE30",
          live_capture_toggle: "\uBC29\uC1A1 \uB3C4\uC6B0\uBBF8 \uCEA1\uCC98 \uCC3D \uC5F4\uAE30 (DadaKitty Live)",
          live_hide_pet: "\uBC29\uC1A1 \uCC3D \uC804\uC6A9 (\uBC14\uD0D5\uD654\uBA74 \uACE0\uC591\uC774 \uC228\uAE40)",
          obs_eye_anchor_menu: "OBS / \uBC29\uC1A1 \uC2DC\uC120 \uC704\uCE58",
          breed_menu: "\uCE90\uB9AD\uD130 \uC2A4\uD0A8",
          breed_custom_menu: "\uCEE4\uC2A4\uD140 \uC2A4\uD0A8 ({count})",
          breed_page: "\uCEE4\uC2A4\uD140 ({from}\u2013{to})",
          appearance_menu: "\uC678\uD615 \uBC0F \uC0C1\uD638\uC791\uC6A9",
          scale_menu: "\uD06C\uAE30",
          scale_25: "25% (\uCD08\uC18C\uD615)",
          scale_50: "50% (\uC18C\uD615)",
          scale_75: "75% (\uCF64\uD329\uD2B8)",
          scale_100: "100% (\uAE30\uBCF8)",
          scale_125: "125% (\uD06C\uAC8C)",
          scale_150: "150% (\uD2B9\uB300)",
          kb_menu: "\uD0A4\uBCF4\uB4DC \uBC30\uC5F4 \uBC0F \uC2DC\uC810",
          kb_65: "65% \uCF64\uD329\uD2B8 \uD0A4\uBCF4\uB4DC",
          kb_98: "98\uD0A4 \uCF64\uD329\uD2B8 \uBC30\uC5F4 (\uB118\uD328\uB4DC)",
          kb_108: "108\uD0A4 \uD480\uBC30\uC5F4 (\uB118\uD328\uB4DC)",
          kb_macbook: "MacBook \uD0A4\uBCF4\uB4DC",
          kb_cat: "\uACE0\uC591\uC774 \uC2DC\uC810 (180\xB0 \uC2E4\uC81C \uBC29\uD5A5)",
          kb_viewer: "\uC2DC\uCCAD\uC790 \uC2DC\uC810 (\uC77D\uAE30 \uC26C\uC6B4 \uC815\uBC29\uD5A5)",
          tail_menu: "\uAF2C\uB9AC \uD0C0\uAC74 \uBAA8\uB4DC",
          tail_smart: "\uC2A4\uB9C8\uD2B8 \uBCF4\uC870 (\uBC14\uC060 \uB54C \uC790\uB3D9)",
          tail_custom: "\uC0AC\uC6A9\uC790 \uC9C0\uC815 \uAF2C\uB9AC \uD0A4",
          tail_edge: "\uC6B0\uCE21 \uAC00\uC7A5\uC790\uB9AC \uD0A4",
          tail_off: "\uD754\uB4E4\uAE30\uB9CC (\uB044\uAE30)",
          tail_pick: "\u{1F43E} \uD0A4\uBCF4\uB4DC\uC5D0\uC11C \uAF2C\uB9AC \uD0A4 \uC120\uD0DD\u2026",
          lang_menu: "\uC5B8\uC5B4 / Language",
          lang_auto: "\uC2DC\uC2A4\uD15C \uC5B8\uC5B4 \uB530\uB974\uAE30",
          fps_menu: "\uD504\uB808\uC784 \uC81C\uD55C",
          fps_auto: "\uC790\uB3D9 60 FPS (\uAC8C\uC784/CAD \uC790\uB3D9 \uC808\uC804 \xB7 \uAE30\uBCF8)",
          fps_60: "\uD56D\uC0C1 60 FPS (\uC790\uB3D9 \uC81C\uD55C \uB054)",
          fps_30: "\uC808\uC804 30 FPS (\uC800\uC0AC\uC591 \uCD94\uCC9C)",
          reset_pos: "\uC6B0\uCE21 \uD558\uB2E8\uC73C\uB85C \uC704\uCE58 \uCD08\uAE30\uD654",
          desktop_shortcut: "\uBC14\uD0D5\uD654\uBA74 \uBC14\uB85C\uAC00\uAE30 \uB9CC\uB4E4\uAE30 (DadaKitty)",
          mac_input_menu: "\uC785\uB825 \uAC10\uC9C0 \uBC0F \uAD8C\uD55C",
          mac_reset_perms: "\uAE30\uC874 \uAD8C\uD55C \uCD08\uAE30\uD654 \uD6C4 \uC7AC\uC778\uC99D (\uC5C5\uB370\uC774\uD2B8 \uD6C4 \uBB34\uBC18\uC751 \uC2DC)",
          mac_reconnect: "\uC785\uB825 \uAC10\uC9C0 \uB2E4\uC2DC \uC5F0\uACB0 (Karabiner \uD638\uD658)",
          mac_diag: "\uC785\uB825 \uAC10\uC9C0 \uBC0F \uAD8C\uD55C \uC9C4\uB2E8 \uBCF4\uAE30",
          mac_open_listen: "\u300C\uC785\uB825 \uBAA8\uB2C8\uD130\uB9C1\u300D \uAC1C\uC778\uC815\uBCF4 \uC124\uC815 \uC5F4\uAE30",
          mac_open_ax: "\u300C\uC190\uC26C\uC6B4 \uC0AC\uC6A9\u300D \uAC1C\uC778\uC815\uBCF4 \uC124\uC815 \uC5F4\uAE30",
          check_update: "\uC5C5\uB370\uC774\uD2B8 \uD655\uC778 (v{ver})",
          interact_menu: "\uB3D9\uBC18 \uC124\uC815",
          system_menu: "\uD658\uACBD \uC124\uC815",
          quit: "DadaKitty \uC885\uB8CC",
          feed_treat: "\u{1F41F} \uCE04\uB974 \uAC04\uC2DD \uC8FC\uAE30"
        },
        fishing: {
          catch_drumstick_name: "\uBC14\uC0AD\uD55C \uB2ED\uB2E4\uB9AC",
          catch_drumstick_short: "\uB2ED\uB2E4\uB9AC",
          catch_drumstick_callout: "\u{1F357} \uB178\uB987\uB178\uB987 \uBC14\uC0AD\uD55C \uB2ED\uB2E4\uB9AC \uB09A\uC558\uB2E4!",
          catch_drumstick_desc: "\uACE0\uC18C\uD55C \uB2ED\uB2E4\uB9AC! \uB09A\uC73C\uBA74 \uC790\uB3D9\uC73C\uB85C \uB2ED\uAC00\uC2B4\uC0B4 \uCE04\uB974\uAC00 \uB3FC\uC694!",
          catch_salmon_name: "\uC2F1\uC2F1\uD55C \uC5F0\uC5B4",
          catch_salmon_short: "\uC5F0\uC5B4",
          catch_salmon_callout: "\u{1F363} \uC640! \uD314\uB531\uD314\uB531 \uC2E0\uC120\uD55C \uB300\uC655 \uC5F0\uC5B4!",
          catch_salmon_desc: "\uAC13 \uC7A1\uC740 \uC2F1\uC2F1\uD55C \uC5F0\uC5B4! \uB09A\uC73C\uBA74 \uC790\uB3D9\uC73C\uB85C \uC5F0\uC5B4 \uCE04\uB974\uAC00 \uB3FC\uC694!",
          catch_lobster_name: "\uD0B9 \uB78D\uC2A4\uD130",
          catch_lobster_short: "\uB78D\uC2A4\uD130",
          catch_lobster_callout: "\u{1F99E} \uC9D1\uAC8C \uC870\uC2EC!! \uD0B9 \uB78D\uC2A4\uD130!",
          catch_lobster_desc: "\uD76C\uADC0\uD55C \uB300\uC655 \uB78D\uC2A4\uD130! \uB09A\uC73C\uBA74 \uACE0\uAE09 \uB78D\uC2A4\uD130 \uCE04\uB974\uAC00 \uB3FC\uC694!",
          catch_crown_name: "\uC783\uC5B4\uBC84\uB9B0 \uD669\uAE08 \uC655\uAD00",
          catch_crown_short: "\uD669\uAE08 \uC655\uAD00",
          catch_crown_callout: "\u{1F451} \uAE30\uC801!! \uD669\uAE08 \uC655\uAD00\uC744 \uB09A\uC558\uB2E4!",
          catch_crown_desc: "\uC5F0\uBABB \uBC14\uB2E5\uC5D0 \uC7A0\uB4E0 \uD669\uAE08 \uC655\uAD00! \uC5B8\uC81C\uB4E0 \uC50C\uC6B0\uAC70\uB098 \uBC97\uAE38 \uC218 \uC788\uC5B4\uC694!",
          rarity_common: "\uC77C\uBC18",
          rarity_uncommon: "\uACE0\uAE09",
          rarity_rare: "\uD76C\uADC0",
          rarity_epic: "\uC5D0\uD53D",
          rarity_legendary: "\uC804\uC124",
          loot_treat: "{flavor} \uCE04\uB974 \xD71",
          loot_ticket: "\uD589\uC6B4 \uB09A\uC2DC\uAD8C (+1\uD68C)",
          quality_silver: "\u2605 \uC740\uBCC4",
          quality_gold: "\u2605 \uAE08\uBCC4",
          quality_iridium: "\u2605 \uC774\uB9AC\uB4D0",
          quality_fresh: "\u2606 \uC2E0\uC120",
          quality_legend: "\u{1F451} \uC804\uC124",
          toast_earned_cast: "\u2328\uFE0F {keys}\uD0A4 \uB2EC\uC131! \uB09A\uC2DC +{count}\uD68C",
          toast_earned_cast_short: "\u2328\uFE0F \uB09A\uC2DC +{count}\uD68C",
          toast_exchanged_treat: "\u2728 {icon} {flavor} \xD71 \uAD50\uD658",
          toast_lucky_buff: "\u2728 \uD589\uC6B4 \uBC84\uD504! \uB2E4\uC74C {count}\uD68C \uD76C\uADC0 \uD655\uB960 UP",
          toast_crown_worn: "\u{1F451} \uD669\uAE08 \uC655\uAD00\uC744 \uC37C\uC5B4\uC694!",
          toast_crown_removed: "\u{1F392} \uD669\uAE08 \uC655\uAD00\uC744 \uBC97\uC5C8\uC5B4\uC694",
          toast_gold_rod_on: "\u2728 \uD669\uAE08 \uB09A\uC2EF\uB300 \uC7A5\uCC29!",
          toast_gold_rod_off: "\u{1F3A3} \uAE30\uBCF8 \uB09A\uC2EF\uB300\uB85C \uBCC0\uACBD",
          toast_crown_bite: "\u{1F451} \uD669\uAE08\uBE5B \uBC18\uC9DD!! \uC5B4\uC11C \uC7A1\uC544\uC694!",
          toast_max_cast: "\u2605 MAX \uC644\uBCBD \uCE90\uC2A4\uD305!",
          toast_reel_bar_start: "HIT! \uB09A\uC2EF\uB300 \uC81C\uC5B4!",
          toast_reel_wheel_start: "\u{1F5B1}\uFE0F \uCD08\uB85D\uBD88! \uD720\uC744 \uBE60\uB974\uAC8C \uAD74\uB824\uC694!",
          toast_cat_auto: "\uC57C\uC639! \uB0B4\uAC00 \uB2F9\uAE38\uAC8C!",
          toast_cat_auto_crown: "\uC57C\uC639!! \uBC18\uC9DD\uBC18\uC9DD, \uB0B4\uAC00 \uAC74\uC9C8\uAC8C!!",
          toast_jig: "\uCC0C \uD754\uB4E4\uAE30 ({cur}/{max})",
          toast_jig_idle: "\uCC0C\uB97C \uC0B4\uC9DD \uD754\uB4E4\uC5C8\uC5B4\uC694~",
          toast_wheel_jig: "\uB9B4\uB85C \uC720\uC778 ({cur}/{max})",
          toast_wheel_green: "\u{1F7E2} \uCD08\uB85D\uBD88! \uD720 \uAC10\uC544\uC694!",
          toast_chest_locked: "\u{1F381} \uBCF4\uBB3C\uC0C1\uC790 \uD655\uBCF4!",
          toast_use_wheel: "\uB9C8\uC6B0\uC2A4 \uD720\uC744 \uAD74\uB824 \uAC10\uC544\uC8FC\uC138\uC694~",
          toast_crown_first: "\u2728 +{casts}\uD68C \xB7 \uD669\uAE08 \uB09A\uC2EF\uB300 \uD68D\uB4DD!",
          toast_crown_repeat: "\u{1F451} \uB09A\uC2DC +{casts}\uD68C!",
          notice_no_casts_typing: "\u2328\uFE0F \uD69F\uC218 \uC18C\uC9C4 \xB7 {rem}\uD0A4 \uB354 \uC785\uB825\uD558\uBA74 +1\uD68C",
          notice_no_casts_hint: "\u{1F3A3} \uD69F\uC218 \uC18C\uC9C4 \xB7 \uBA54\uB274\uC5D0\uC11C '{keys}\uD0A4=\uB09A\uC2DC 1\uD68C'\uB97C \uCF1C\uC138\uC694",
          escape_missed_bite: "\uC785\uC9C8\uC744 \uB193\uCCD0 \uBB3C\uACE0\uAE30\uAC00 \uB3C4\uB9DD\uAC14\uC5B4\uC694!",
          escape_line_snap: "\u{1F4A5} \uC7A5\uB825 \uCD08\uACFC\uB85C \uC904\uC774 \uB04A\uC5B4\uC84C\uC5B4\uC694! \uBE68\uAC04\uBD88\uC5D4 \uBA48\uCD94\uC138\uC694~",
          escape_too_slow: "\u{1F4A6} \uB108\uBB34 \uB290\uB824\uC11C \uB193\uCCE4\uC5B4\uC694",
          escape_fish_fled: "{fish}\uC774(\uAC00) \uBE60\uC838\uB098\uAC00 \uB3C4\uB9DD\uAC14\uC5B4\uC694!",
          escape_banner: "\u{1F4A6} \uBC14\uB298\uC774 \uBE60\uC838 \uB193\uCCE4\uC5B4\uC694",
          hud_charge_max: "\u2605 MAX! \uB5BC\uC11C \uB358\uC9C0\uAE30",
          hud_charge_pct: "\uD30C\uC6CC {pct}%",
          hud_bite_wheel_crown: "\u{1F451} \uD669\uAE08 \uC655\uAD00! \uD720\uB85C \uCC54\uC9C8!",
          hud_bite_wheel: "\u{1F5B1}\uFE0F \uD720 / \uD074\uB9AD\uC73C\uB85C \uCC54\uC9C8!",
          hud_bite_bar_crown: "\u{1F451} \uD669\uAE08 \uC655\uAD00! \uD074\uB9AD\uC73C\uB85C \uCC54\uC9C8!",
          hud_bite_bar_companion: "\uD074\uB9AD / Space\uB85C \uC9C1\uC811 \uB09A\uAE30!",
          hud_bite_bar_manual: "\uD074\uB9AD / Space\uB85C \uCC54\uC9C8!",
          wheel_rush_crown: "\u{1F534} \uAE09\uB958 \uC800\uD56D \xB7 \uBA48\uCDB0\uC694!",
          wheel_rush: "\u{1F534} \uAC70\uC13C \uBAB8\uBD80\uB9BC \xB7 \uBA48\uCDB0\uC694!",
          wheel_warn: "\u{1F7E1} \uC8FC\uC758 \xB7 \uBA48\uCD9C \uC900\uBE44",
          wheel_calm: "\u{1F7E2} \uCD08\uB85D\uBD88 \xB7 \uD720 \uAC10\uAE30",
          wheel_tension: "\uC7A5\uB825 {pct}%",
          wheel_dist: "\uB0A8\uC740 {dist} m",
          wheel_reel_pct: "\uAC10\uAE30 {pct}%",
          wheel_tip_release: "\u270B \uC190\uC744 \uB5BC \uC7A5\uB825 \uC644\uD654",
          wheel_tip_scroll: "\u{1F5B1}\uFE0F \uD720\uC744 \uBE60\uB974\uAC8C \uAC10\uAE30",
          wheel_controls: "\uC0C1\uD558 \uD720 / \uBC29\uD5A5\uD0A4",
          bar_drag_title: "\uB4DC\uB798\uADF8\uD558\uC5EC \uACE0\uC591\uC774\uC640 \uC5F0\uBABB \uC774\uB3D9",
          bar_casts_unlimited_title: "\uD14C\uC2A4\uD2B8 \uBAA8\uB4DC: \uBB34\uC81C\uD55C \uB09A\uC2DC",
          bar_casts_title: "\uBA54\uB274\uC5D0\uC11C \uD0A4 \uC785\uB825 \uCE74\uC6B4\uD2B8\uB97C \uCF1C\uBA74 {keys}\uD0A4\uB9C8\uB2E4 +1\uD68C (\uBE44\uBC00\uBC88\uD638 \uC785\uB825 \uC2DC \uC790\uB3D9 \uC77C\uC2DC\uC815\uC9C0)",
          bar_exit: "\u2715 \uC885\uB8CC",
          bar_exit_title: "\uB09A\uC2DC \uBAA8\uB4DC \uC885\uB8CC (Esc)",
          test_picker_title: "\uD14C\uC2A4\uD2B8: \uB2E4\uC74C \uC5B4\uD68D \uC9C0\uC815",
          test_random: "\u{1F3B2} \uB79C\uB364",
          test_random_btn: "\u{1F3AF} \uB79C\uB364",
          test_item_drumstick: "\u{1F357} \uB2ED\uB2E4\uB9AC",
          test_item_salmon: "\u{1F363} \uC5F0\uC5B4",
          test_item_lobster: "\u{1F99E} \uB78D\uC2A4\uD130",
          test_item_crown: "\u{1F451} \uC655\uAD00",
          test_bite_title: "\uD14C\uC2A4\uD2B8: \uC989\uC2DC \uC785\uC9C8",
          crown_choice_title: "\u{1F451} \uD669\uAE08 \uC655\uAD00!",
          crown_choice_first: "\u{1F451} +{casts}\uD68C & \uD669\uAE08 \uB09A\uC2EF\uB300!",
          crown_choice_repeat: "\u{1F451} \uD669\uAE08 \uC655\uAD00! +{casts}\uD68C",
          crown_wear_now: "\u{1F451} \uBC14\uB85C \uC4F0\uAE30",
          crown_keep_bag: "\u{1F392} \uB098\uC911\uC5D0"
        }
      };
    }
  });

  // ../../../projects/DadaKitty-src/locales/es-ES.json
  var require_es_ES = __commonJS({
    "../../../projects/DadaKitty-src/locales/es-ES.json"(exports, module) {
      module.exports = {
        _version: 1,
        meta: {
          name: "Espa\xF1ol",
          code: "es-ES"
        },
        menu: {
          header: "\u{1F408}\u200D\u2B1B DadaKitty",
          close_title: "Cerrar men\xFA (Esc)",
          tab_appearance: "\u{1F431} Mascota",
          tab_system: "\u2699\uFE0F Teclas \xB7 OBS \xB7 Sis",
          tab_looks: "Aspecto",
          tab_interact: "Interactuar",
          tab_sys: "Sistema",
          section_breed: "Personaje",
          breed_mcp_title: "Personalizable con IA mediante MCP",
          breed_collapse_title: "Expandir / contraer lista de personajes",
          section_style: "Estilo y motor",
          render_mode_short: "Motor",
          render_3d_short: "3D",
          render_2d_short: "2D",
          collar_short: "Collar",
          headphone_short: "Auriculares",
          headphone_auto_short: "Auto",
          headphone_on_short: "Siempre",
          tablet_short: "Tableta",
          tablet_auto_short: "Auto",
          tablet_mouse_short: "Rat\xF3n",
          tablet_on_short: "Siempre",
          gamepad_short: "Mando",
          gamepad_auto_short: "Auto",
          gamepad_off_short: "No",
          gamepad_on_short: "Siempre",
          section_keyboard: "Teclado y cola",
          section_kb_only: "Teclado",
          section_peripherals_tail: "Dispositivos y cola",
          section_toggle_title: "Expandir / contraer",
          kb_layout_short: "Dise\xF1o",
          kb_orient_short: "Vista",
          kb_65_short: "65%",
          kb_98_short: "98",
          kb_108_short: "108",
          section_companion: "Compa\xF1\xEDa",
          section_emotions: "Expresiones",
          emotions_obs_title: "Sincronizado en vivo con Escritorio, OBS y Ventana Live",
          emotion_happy: "Feliz",
          emotion_angry: "Enojado",
          emotion_boop: "Nariz",
          emotion_chin: "Mimos",
          emotion_dizzy: "Mareado",
          emotion_sleep: "Siesta",
          toggle_emotion_hotkeys: "Atajos",
          obs_sync_hint: "Caricias, toques y atajos de expresi\xF3n se sincronizan con OBS",
          toggle_lock_short: "Bloquear clics",
          section_general: "General",
          fps_short: "L\xEDmite FPS",
          lang_short: "Idioma",
          reset_pos_short: "Restablecer",
          desktop_shortcut_short: "Acceso directo",
          admin_restart: "Reiniciar como administrador (Juegos)",
          admin_ready: "\u2713 Ejecutando como administrador",
          admin_pill: "Admin",
          admin_pill_ready: "Admin \u2713",
          mac_input_diag: "Diagn\xF3stico de monitoreo de entrada",
          wayland_input_hint: "Entrada global Wayland (copiar comando y reiniciar sesi\xF3n)",
          section_mcp: "Estado IA y MCP",
          section_obs: "Fuente OBS",
          copy_obs_short: "Copiar URL de fuente",
          breed_label: "Apariencia (personalizable por MCP)",
          render_mode_label: "Motor visual (3D / 2D)",
          render_3d: "\u2728 Figura 3D",
          render_3d_title: "Figura volum\xE9trica 3D con Three.js",
          render_2d: "\u{1F3A8} Cl\xE1sico 2D",
          render_2d_title: "Dibujo 2D cl\xE1sico y ligero",
          collar_label: "Collar con cascabel 3D",
          collar_none: "No",
          collar_red: "Rojo",
          collar_blue: "Azul",
          collar_pink: "Rosa",
          collar_green: "Verde",
          headphone_label: "Auriculares gaming",
          headphone_off: "No",
          headphone_auto: "\u{1F3AE} Auto",
          headphone_on: "\u{1F3A7} Siempre",
          eye_gaze_short: "Mirada",
          eye_gaze_screen: "Centrada",
          eye_gaze_window: "Directa",
          eye_gaze_screen_title: "Sigue el cursor respecto al centro de la pantalla para evitar ojos en blanco en las esquinas; te mira de frente al acercarte",
          eye_gaze_window_title: "Mira directamente hacia la posici\xF3n real del cursor desde la mascota (modo cl\xE1sico, ideal en el centro)",
          toggle_privacy: "Ocultar ojos en contrase\xF1as",
          toggle_bubbles: "Burbujas flotantes de teclas",
          toggle_lock_windows: "Bloquear paso de clic (Mant\xE9n Alt)",
          toggle_lock_macos: "Bloquear paso de clic (Mant\xE9n Option)",
          hover_fade_short: "Transparencia",
          hover_fade_off: "No",
          hover_fade_off_title: "Desactivar transparencia al pasar el cursor",
          hover_fade_ctrl_windows: "Ctrl",
          hover_fade_ctrl_macos: "\u2303",
          hover_fade_ctrl_title_windows: "Mant\xE9n Ctrl al pasar sobre la mascota para hacerla transl\xFAcida y dejar pasar clics; los clics normales no cambian",
          hover_fade_ctrl_title_macos: "Mant\xE9n \u2303 Control al pasar sobre la mascota para hacerla transl\xFAcida y dejar pasar clics; los clics normales no cambian",
          hover_fade_locked: "Bloqueo",
          hover_fade_locked_title_windows: "Aten\xFAa autom\xE1ticamente al pasar el cursor con el bloqueo activo (mant\xE9n Alt para interactuar); tambi\xE9n admite Ctrl sin bloqueo",
          hover_fade_locked_title_macos: "Aten\xFAa autom\xE1ticamente al pasar el cursor con el bloqueo activo (mant\xE9n Option para interactuar); tambi\xE9n admite \u2303 Control sin bloqueo",
          toggle_sound: "Ronroneo al acariciar",
          toggle_idle_purr: "Ronroneo al amasar en reposo",
          toggle_typing_sound: "Sonidos de teclado y rat\xF3n",
          toggle_switch_animation: "Cambio de personaje",
          volume_label: "Volumen",
          volume_reset_title: "Clic para restablecer al 100%",
          mute_toggle: "Silenciar",
          mute_title: "Silenciar / activar sonido",
          muted_short: "Silencio",
          toggle_top: "Siempre visible",
          toggle_yield_fullscreen: "Ceder ante pantalla completa",
          toggle_autostart: "Iniciar con el sistema",
          toggle_autostart_admin: "Iniciar como administrador",
          toggle_autostart_admin_title: "Requiere un aviso UAC al activar; luego inicia con privilegios sin avisos",
          pause_hotkey_label: "Atajo de pausa",
          pause_hotkey_title: "Haz clic y pulsa un atajo (pausa y oculta globalmente; vuelve a pulsar para reanudar; Esc cancela)",
          pause_hotkey_recording: "Pulsa teclas\u2026",
          pause_hotkey_unset: "Sin definir",
          pause_hotkey_clear: "Borrar atajo",
          pause_hotkey_conflict: "\u26A0 Atajo ocupado por otra app; prueba otra combinaci\xF3n",
          kb_label: "Teclado y orientaci\xF3n",
          kb_65: "65% Compacto",
          kb_98: "98 Compacto",
          kb_108: "108 Completo",
          kb_macbook: "MacBook",
          kb_finish: "Acabado MacBook",
          kb_black: "Negro",
          kb_white: "Blanco",
          pointer: "Dispositivo se\xF1alador",
          mouse: "Rat\xF3n",
          trackpad: "Trackpad",
          pad_unavailable: "Posiciones t\xE1ctiles no disponibles. Los clics siguen activos.",
          kb_cat: "Gato",
          kb_viewer: "P\xFAblico",
          tail_label: "Teclas con la cola",
          tail_smart: "Inteligente",
          tail_custom: "Personal.",
          tail_edge: "Borde",
          tail_off: "No",
          tail_badge_smart: "3.\xAA pata",
          tail_badge_custom: "Teclas elegidas",
          tail_badge_edge: "Borde derecho",
          tail_badge_off: "Solo balanceo",
          tail_pick_btn: "\u{1F43E} Elegir teclas para la cola",
          tail_keys_count: "{count} teclas",
          scale_label: "Tama\xF1o",
          scale_reset_title: "Clic para restablecer al 100%",
          opacity_label: "Opacidad",
          opacity_reset_title: "Clic para restablecer al 100%",
          perf_lang_label: "L\xEDmite FPS e idioma",
          fps_auto: "Auto",
          fps_60: "60 FPS",
          fps_eco: "30 FPS",
          fps_auto_title: "60 FPS normal; baja autom\xE1ticamente a 30 FPS ahorro en juegos o CAD/3D",
          fps_60_title: "Siempre 60 FPS (sin reducci\xF3n autom\xE1tica en juegos o CAD)",
          fps_eco_title: "Siempre 30 FPS modo ahorro",
          lang_auto: "Autom\xE1tico",
          toggle_obs: "Fuente transparente OBS",
          copy_obs: "Copiar URL de fuente OBS",
          obs_hint: "Sin croma",
          obs_hide_pet: "Solo OBS (ocultar gato)",
          obs_eye_anchor_label: "Posici\xF3n",
          obs_eye_anchor_title: "Ajusta la referencia de la mirada seg\xFAn d\xF3nde coloques al gato en OBS / directo (tambi\xE9n ?anchor=bottom-left)",
          obs_eye_anchor_center: "Centro",
          obs_eye_anchor_bottom_left: "Abajo izq.",
          obs_eye_anchor_bottom_right: "Abajo der.",
          obs_eye_anchor_top_left: "Arriba izq.",
          obs_eye_anchor_top_right: "Arriba der.",
          obs_eye_anchor_left: "Izquierda",
          obs_eye_anchor_right: "Derecha",
          section_live: "Ventana de captura Live",
          live_chroma_label: "Color croma",
          live_chroma_blue: "Azul",
          live_chroma_green: "Verde",
          live_chroma_magenta: "Rosa",
          live_hide_pet: "Solo Live (ocultar gato)",
          live_guide_hint: 'Capturar ventana "DadaKitty Live" \u2192 Clave de color',
          toggle_mcp: "Activar servidor MCP",
          copy_mcp: "Copiar config. MCP",
          mcp_hint: "Mascotas IA",
          copy_hooks: "Sincronizar estado IA",
          hooks_hint: "Compa\xF1ero IA",
          mcp_guide_hint: "Env\xEDa el prompt a tu IA para ver el estado de tareas en tiempo real",
          copied_hint: "Copiado \u2713",
          created_hint: "Creado \u2713",
          desktop_shortcut: "Crear acceso directo en escritorio",
          reset_pos: "Restablecer abajo a la derecha",
          check_update: "Buscar actualizaci\xF3n v{ver}",
          update_ready: "Actualizar v{ver}",
          checking_short: "Comprobando...",
          quit: "Salir",
          section_treat: "Snack para gato",
          treat_feed_btn: "\u{1F41F} Dar snack cremoso",
          treat_feeding_btn: "\u270B Alimentando",
          treat_fed_count: "{count} dados",
          treat_flavor_tuna: "At\xFAn",
          treat_flavor_chicken: "Pollo",
          treat_flavor_salmon: "Salm\xF3n",
          treat_flavor_bonito: "Bonito",
          nametag_short: "Placa Pez",
          nametag_placeholder: "Nombre del gato\u2026",
          nametag_clear_title: "Borrar nombre",
          nametag_material_short: "Acabado",
          pet_hidden_banner: "Gato oculto",
          pet_paused_banner: "Escucha pausada y oculta",
          show_pet_btn: "Mostrar",
          resume_pet_btn: "Reanudar",
          toggle_pet_visible: "Mostrar gato en escritorio",
          toggle_pause_guard: "Pausar ganchos y ocultar",
          display_short: "Pantalla",
          display_free: "Posici\xF3n libre",
          display_primary: "Principal",
          display_nth: "Pantalla {n}",
          tagmat_silver: "Plata cepillada",
          tagmat_gold: "Oro champ\xE1n",
          tagmat_rose: "Oro rosa",
          tagmat_cobalt: "Azul cobalto",
          tagmat_obsidian: "Obsidiana",
          tagmat_cream: "Esmalte crema",
          tagmat_crimson: "Esmalte carmes\xED",
          crown_label: "Corona dorada",
          gold_rod_label: "\u2728 Ca\xF1a dorada",
          gold_rod_tip: "Barra de captura m\xE1s amplia para pescar m\xE1s f\xE1cil",
          dafeiyu_fishing_note: "\u{1F433} BigFish admite pesca 2D (snacks solo para gatos)",
          dafeiyu_fishing_note_crown: "\u{1F433} BigFish admite pesca 2D y Corona dorada (snacks solo para gatos)",
          section_fishing: "\u{1F3A3} Pesca",
          fishing_casts_unlimited: "\u221E Ilimitado",
          fishing_casts_left: "{count} lances",
          fishing_typing_toggle: "\u2328\uFE0F {keys} teclas = 1 lance",
          fishing_typing_progress: "Teclas {progress} / {total}",
          fishing_typing_privacy: "Sin contrase\xF1as",
          fishing_start_btn: "\u{1F3A3} Empezar a pescar",
          fishing_stop_btn: "\u23F9\uFE0F Dejar de pescar",
          fishing_play_mode: "Modo",
          fishing_play_companion: "\u{1F43E} Auto",
          fishing_play_manual: "\u{1F3A3} Manual",
          fishing_reel_mode: "Carrete",
          fishing_reel_bar: "\u{1F3A3} Barra",
          fishing_reel_wheel: "\u{1F5B1}\uFE0F Rueda",
          fishing_dex_drumstick: "\u{1F357} Pollo \xD7{count}",
          fishing_dex_salmon: "\u{1F363} Salm\xF3n \xD7{count}",
          fishing_dex_lobster: "\u{1F99E} Langosta \xD7{count}",
          fishing_dex_crown_rod: "\u{1F451} Corona \xB7 Ca\xF1a",
          fishing_dex_crown_owned: "\u{1F451} Obtenida",
          fishing_dex_crown_rod_tip: "Ca\xF1a dorada desbloqueada: barra m\xE1s amplia para pescar m\xE1s f\xE1cil.",
          section_treat_feed: "\u{1F356} Dar snacks",
          treat_flavor_lobster: "Langosta",
          treat_feed_action: "\u{1F356} Dar snack",
          treat_feed_empty: "Sin snacks \xB7 \xA1A pescar!",
          section_audio: "Sonido y efectos",
          section_companion_privacy: "Compa\xF1\xEDa y privacidad",
          summary_privacy_on: "Privacidad ON",
          summary_privacy_off: "Privacidad OFF",
          section_display: "Ventana y pantalla",
          section_startup: "Inicio y antitrampas",
          summary_startup_paused: "En pausa",
          summary_startup_admin: "Auto admin",
          summary_startup_auto: "Autoarranque",
          summary_startup_manual: "Manual",
          update_retry: "\u26A0 Reintentar",
          author_label: "Autor: \u8001\u9646\u8BF4",
          switch_animation_toggle: "Cambio de personaje",
          emotion_ears: "Orejas",
          emotion_paws: "Patas",
          emotion_belly: "Barriga"
        },
        privacy: {
          keys_hidden: "\u{1F512} Contrase\xF1a \xB7 teclas ocultas",
          keys_hidden_dafeiyu: "\u{1F512} No miro \xB7 teclas ocultas"
        },
        breeds: {
          black: "Gato Negro",
          ragdoll: "Ragdoll",
          "orange-tabby": "Gato Naranja",
          calico: "Calic\xF3",
          tuxedo: "Gato Esmoquin",
          siamese: "Siam\xE9s",
          dafeiyu: "\u{1F433} BigFish"
        },
        toast: {
          checking: "\u{1F50D} Buscando actualizaciones...",
          available: "Nueva versi\xF3n v{ver} disponible",
          up_to_date: "Actualizado (v{ver})",
          btn_install: "Actualizar ahora",
          btn_open: "Ver lanzamiento",
          btn_unlock: "Desbloquear",
          locked_windows: "Clic bloqueado \xB7 Mant\xE9n Alt o pulsa Desbloquear",
          locked_macos: "Clic bloqueado \xB7 Mant\xE9n Option o pulsa Desbloquear",
          unlocked: "Paso de clic desbloqueado",
          tail_picker_hint: "\u{1F43E} Pulsa teclas para la cola ({count} seleccionadas)",
          tail_picker_clear: "Limpiar",
          tail_picker_done: "Listo",
          btn_admin: "Ejecutar admin",
          game_admin_hint: "Juego en modo admin \xB7 eleva permisos para sincronizar",
          wayland_input_hint: "Wayland requiere a\xF1adir el usuario al grupo input y reiniciar sesi\xF3n",
          wayland_copy_cmd: "Copiar cmd",
          treat_hint_track: "Mant\xE9n clic en su boca para exprimir \xB7 Clic der./Esc salir",
          treat_hint_licking: "Lamiendo feliz {pct}% \u{1F60B}",
          treat_hint_impatient: "\u{1F4A2} \xA1Exprime ya! Mant\xE9n clic izquierdo",
          treat_hint_afterglow: "\u2728 \xA1Se lo acab\xF3 todo! Qu\xE9 feliz \u{1F49B}"
        },
        tray: {
          tooltip: "DadaKitty",
          tooltip_admin: "DadaKitty (Admin \xB7 Listo para juegos)",
          open_menu: "Abrir panel de ajustes",
          toggle_show: "Mostrar / ocultar DadaKitty",
          pause_guard: "Pausar detecci\xF3n y ocultar (Anti-Cheat)",
          admin_ready: "\u2713 Ejecutando como administrador",
          admin_restart: "Reiniciar como administrador (Juegos)",
          click_through_windows: "Bloquear clics (Mant\xE9n Alt para interactuar)",
          click_through_macos: "Bloquear clics (Mant\xE9n Option para interactuar)",
          hover_fade_menu: "Transparencia al pasar el cursor",
          hover_fade_off: "Desactivado (Predeterminado)",
          hover_fade_ctrl_windows: "Mantener Ctrl + cursor para atenuar",
          hover_fade_ctrl_macos: "Mantener \u2303 Control + cursor para atenuar",
          hover_fade_locked: "Autom\xE1tico al bloquear clics (+ Ctrl)",
          privacy_guard: "Ocultar ojos en contrase\xF1as",
          key_bubbles: "Burbujas flotantes de teclas",
          sound_toggle: "Ronroneo al acariciar",
          idle_purr_toggle: "Ronroneo al amasar en reposo",
          typing_sound_toggle: "Sonidos de teclado y rat\xF3n",
          switch_animation_toggle: "Cambio de personaje",
          volume_menu: "Volumen y silencio",
          sound_muted: "Silenciar todo",
          always_on_top: "Siempre visible",
          yield_on_fullscreen: "Ceder ante v\xEDdeos/juegos a pantalla completa",
          autostart: "Iniciar con el sistema",
          autostart_admin: "Iniciar como administrador (Sin UAC)",
          mcp_toggle: "Activar servidor MCP",
          obs_menu: "Fuente transparente OBS",
          obs_toggle: "Activar fuente OBS (127.0.0.1:{port})",
          obs_hide_pet: "Solo OBS (ocultar gato)",
          obs_open_browser: "Vista previa OBS en navegador",
          live_capture_toggle: "Abrir ventana de captura (DadaKitty Live)",
          live_hide_pet: "Solo ventana Live (ocultar gato)",
          obs_eye_anchor_menu: "Posici\xF3n de mirada OBS / Live",
          breed_menu: "Apariencia",
          breed_custom_menu: "Personalizados ({count})",
          breed_page: "M\xE1s personalizados ({from}\u2013{to})",
          appearance_menu: "Aspecto e interacci\xF3n",
          scale_menu: "Tama\xF1o",
          scale_25: "25% (Mini)",
          scale_50: "50% (Peque\xF1o)",
          scale_75: "75% (Compacto)",
          scale_100: "100% (Predeterminado)",
          scale_125: "125% (Grande)",
          scale_150: "150% (Muy grande)",
          kb_menu: "Teclado y vista",
          kb_65: "Teclado compacto 65%",
          kb_98: "Teclado compacto 98 teclas",
          kb_108: "Teclado completo 108 teclas",
          kb_macbook: "Teclado MacBook",
          kb_cat: "Hacia el gato (180\xB0 natural)",
          kb_viewer: "Hacia el p\xFAblico (legible)",
          tail_menu: "Teclas con la cola",
          tail_smart: "3.\xAA pata inteligente",
          tail_custom: "Teclas personalizadas",
          tail_edge: "Teclas del borde derecho",
          tail_off: "Solo balanceo (No)",
          tail_pick: "\u{1F43E} Elegir teclas para la cola\u2026",
          lang_menu: "Idioma",
          lang_auto: "Seguir idioma del sistema",
          fps_menu: "L\xEDmite de FPS",
          fps_auto: "Auto 60 FPS (Ahorro juegos/CAD \xB7 Predeterminado)",
          fps_60: "Siempre 60 FPS (Sin ahorro auto)",
          fps_30: "30 FPS ahorro (Menor CPU/GPU)",
          reset_pos: "Restablecer abajo a la derecha",
          desktop_shortcut: "Crear acceso directo (DadaKitty)",
          mac_input_menu: "Permisos y captura de entrada",
          mac_reset_perms: "Restablecer permisos y reautorizar",
          mac_reconnect: "Reconectar captura (Correcci\xF3n Karabiner)",
          mac_diag: "Diagn\xF3stico de entrada y permisos",
          mac_open_listen: "Abrir ajustes de Monitoreo de entrada",
          mac_open_ax: "Abrir ajustes de Accesibilidad",
          check_update: "Buscar actualizaciones (v{ver})",
          interact_menu: "Compa\xF1\xEDa",
          system_menu: "Preferencias",
          quit: "Salir de DadaKitty",
          feed_treat: "\u{1F41F} Dar snack para gato"
        },
        fishing: {
          catch_drumstick_name: "Muslo crujiente",
          catch_drumstick_short: "Muslo",
          catch_drumstick_callout: "\u{1F357} \xA1Muslo dorado y crujiente!",
          catch_drumstick_desc: "Muslo jugoso y crujiente: se convierte al instante en un snack de pollo.",
          catch_salmon_name: "Salm\xF3n fresco",
          catch_salmon_short: "Salm\xF3n",
          catch_salmon_callout: "\u{1F363} \xA1Guau! \xA1Un salm\xF3n bien jugoso!",
          catch_salmon_desc: "Salm\xF3n reci\xE9n pescado: se convierte al instante en un snack de salm\xF3n.",
          catch_lobster_name: "Langosta real",
          catch_lobster_short: "Langosta",
          catch_lobster_callout: "\u{1F99E} \xA1Cuidado con las pinzas! \xA1Langosta real!",
          catch_lobster_desc: "Langosta rara y brava: se convierte al instante en un snack de langosta.",
          catch_crown_name: "Corona dorada perdida",
          catch_crown_short: "Corona dorada",
          catch_crown_callout: "\u{1F451} \xA1Milagro! \xA1Pescamos la Corona dorada!",
          catch_crown_desc: "Una corona dorada del fondo: p\xF3ntela o gu\xE1rdala cuando quieras.",
          rarity_common: "Com\xFAn",
          rarity_uncommon: "Poco com\xFAn",
          rarity_rare: "Raro",
          rarity_epic: "\xC9pico",
          rarity_legendary: "Legendario",
          loot_treat: "Snack de {flavor} \xD71",
          loot_ticket: "Boleto de suerte (+1)",
          quality_silver: "\u2605 Plata",
          quality_gold: "\u2605 Oro",
          quality_iridium: "\u2605 Iridio",
          quality_fresh: "\u2606 Fresco",
          quality_legend: "\u{1F451} Leyenda",
          toast_earned_cast: "\u2328\uFE0F \xA1{keys} teclas! +{count} lance",
          toast_earned_cast_short: "\u2328\uFE0F +{count} lance",
          toast_exchanged_treat: "\u2728 Canjeado {icon} {flavor} \xD71",
          toast_lucky_buff: "\u2728 \xA1Suerte! M\xE1s raros por {count} lances",
          toast_crown_worn: "\u{1F451} \xA1Corona dorada puesta!",
          toast_crown_removed: "\u{1F392} Corona dorada guardada",
          toast_gold_rod_on: "\u2728 \xA1Ca\xF1a dorada equipada!",
          toast_gold_rod_off: "\u{1F3A3} Ca\xF1a normal equipada",
          toast_crown_bite: "\u{1F451} \xA1Brillo dorado! \xA1Toma el control!",
          toast_max_cast: "\u2605 \xA1MAX Lance perfecto!",
          toast_reel_bar_start: "\xA1PICADA! \xA1A recoger!",
          toast_reel_wheel_start: "\u{1F5B1}\uFE0F \xA1Luz verde! \xA1Gira r\xE1pido!",
          toast_cat_auto: "\xA1Miau! \xA1Yo me encargo!",
          toast_cat_auto_crown: "\xA1\xA1Miau!! \xA1Brilla oro, all\xE1 voy!!",
          toast_jig: "Flotador movido ({cur}/{max})",
          toast_jig_idle: "Sacudiste el flotador~",
          toast_wheel_jig: "Se\xF1uelo agitado ({cur}/{max})",
          toast_wheel_green: "\u{1F7E2} \xA1Verde! \xA1Gira r\xE1pido!",
          toast_chest_locked: "\u{1F381} \xA1Cofre asegurado!",
          toast_use_wheel: "Usa la rueda del rat\xF3n para recoger~",
          toast_crown_first: "\u2728 +{casts} lances \xB7 \xA1Ca\xF1a dorada!",
          toast_crown_repeat: "\u{1F451} \xA1+{casts} lances!",
          notice_no_casts_typing: "\u2328\uFE0F Sin lances \xB7 Faltan {rem} teclas para +1",
          notice_no_casts_hint: "\u{1F3A3} Sin lances \xB7 Activa '{keys} teclas = 1 lance' en el men\xFA",
          escape_missed_bite: "\xA1Se escap\xF3 la picada!",
          escape_line_snap: "\u{1F4A5} \xA1Se rompi\xF3 el hilo! Suelta en luz roja~",
          escape_too_slow: "\u{1F4A6} Muy lento, el pez escap\xF3",
          escape_fish_fled: "\xA1{fish} se solt\xF3 y escap\xF3!",
          escape_banner: "\u{1F4A6} Se solt\xF3 \xB7 El pez escap\xF3",
          hud_charge_max: "\u2605 \xA1MAX! Suelta para lanzar",
          hud_charge_pct: "Fuerza {pct}%",
          hud_bite_wheel_crown: "\u{1F451} \xA1Corona! \xA1Gira la rueda!",
          hud_bite_wheel: "\u{1F5B1}\uFE0F \xA1Rueda / Clic para picar!",
          hud_bite_bar_crown: "\u{1F451} \xA1Corona! \xA1Clic para picar!",
          hud_bite_bar_companion: "\xA1Clic / Espacio para tomar!",
          hud_bite_bar_manual: "\xA1Clic / Espacio para picar!",
          wheel_rush_crown: "\u{1F534} Corriente \xB7 \xA1Para!",
          wheel_rush: "\u{1F534} Forcejeo \xB7 \xA1Para!",
          wheel_warn: "\u{1F7E1} Aviso \xB7 Prep\xE1rate",
          wheel_calm: "\u{1F7E2} Verde \xB7 Gira r\xE1pido",
          wheel_tension: "Tensi\xF3n {pct}%",
          wheel_dist: "Faltan {dist} m",
          wheel_reel_pct: "Recogido {pct}%",
          wheel_tip_release: "\u270B Suelta para aflojar",
          wheel_tip_scroll: "\u{1F5B1}\uFE0F Gira r\xE1pido la rueda",
          wheel_controls: "Rueda / Flechas",
          bar_drag_title: "Mant\xE9n y arrastra para mover",
          bar_casts_unlimited_title: "Lances ilimitados (modo prueba)",
          bar_casts_title: "Activa el contador en el men\xFA: cada {keys} teclas dan +1 lance (pausa en contrase\xF1as)",
          bar_exit: "\u2715 Salir",
          bar_exit_title: "Salir de pesca (Esc)",
          test_picker_title: "Prueba: forzar pr\xF3xima captura",
          test_random: "\u{1F3B2} Azar",
          test_random_btn: "\u{1F3AF} Azar",
          test_item_drumstick: "\u{1F357} Pollo",
          test_item_salmon: "\u{1F363} Salm\xF3n",
          test_item_lobster: "\u{1F99E} Langosta",
          test_item_crown: "\u{1F451} Corona",
          test_bite_title: "Prueba: picada inmediata",
          crown_choice_title: "\u{1F451} \xA1Corona dorada!",
          crown_choice_first: "\u{1F451} +{casts} y Ca\xF1a dorada!",
          crown_choice_repeat: "\u{1F451} \xA1Corona dorada! +{casts}",
          crown_wear_now: "\u{1F451} Poner ahora",
          crown_keep_bag: "\u{1F392} Luego"
        }
      };
    }
  });

  // ../../../projects/DadaKitty-src/locales/pt-BR.json
  var require_pt_BR = __commonJS({
    "../../../projects/DadaKitty-src/locales/pt-BR.json"(exports, module) {
      module.exports = {
        _version: 1,
        meta: {
          name: "Portugu\xEAs",
          code: "pt-BR"
        },
        menu: {
          header: "\u{1F408}\u200D\u2B1B DadaKitty",
          close_title: "Fechar menu (Esc)",
          tab_appearance: "\u{1F431} Mascote",
          tab_system: "\u2699\uFE0F Teclas \xB7 OBS \xB7 Sis",
          tab_looks: "Visual",
          tab_interact: "Interagir",
          tab_sys: "Sistema",
          section_breed: "Personagem",
          breed_mcp_title: "Personaliz\xE1vel com IA via MCP",
          breed_collapse_title: "Expandir / recolher lista de personagens",
          section_style: "Estilo e motor",
          render_mode_short: "Motor",
          render_3d_short: "3D",
          render_2d_short: "2D",
          collar_short: "Coleira",
          headphone_short: "Headset",
          headphone_auto_short: "Auto",
          headphone_on_short: "Sempre",
          tablet_short: "Mesa dig.",
          tablet_auto_short: "Auto",
          tablet_mouse_short: "Mouse",
          tablet_on_short: "Sempre",
          gamepad_short: "Controle",
          gamepad_auto_short: "Auto",
          gamepad_off_short: "Off",
          gamepad_on_short: "Sempre",
          section_keyboard: "Teclado e cauda",
          section_kb_only: "Teclado",
          section_peripherals_tail: "Dispositivos e cauda",
          section_toggle_title: "Expandir / recolher",
          kb_layout_short: "Layout",
          kb_orient_short: "Vis\xE3o",
          kb_65_short: "65%",
          kb_98_short: "98",
          kb_108_short: "108",
          section_companion: "Companhia",
          section_emotions: "Express\xF5es",
          emotions_obs_title: "Sincronizado ao vivo com \xC1rea de trabalho, OBS e Live",
          emotion_happy: "Feliz",
          emotion_angry: "Bravo",
          emotion_boop: "Focinho",
          emotion_chin: "Carinho",
          emotion_dizzy: "Tonto",
          emotion_sleep: "Soneca",
          toggle_emotion_hotkeys: "Atalhos",
          obs_sync_hint: "Carinhos, toques e atalhos de express\xE3o sincronizam com OBS",
          toggle_lock_short: "Bloquear cliques",
          section_general: "Geral",
          fps_short: "Limite FPS",
          lang_short: "Idioma",
          reset_pos_short: "Redefinir",
          desktop_shortcut_short: "Atalho",
          admin_restart: "Reiniciar como administrador (Jogos)",
          admin_ready: "\u2713 Executando como administrador",
          admin_pill: "Admin",
          admin_pill_ready: "Admin \u2713",
          mac_input_diag: "Diagn\xF3stico de monitoramento de entrada",
          wayland_input_hint: "Entrada global Wayland (copiar comando e refazer login)",
          section_mcp: "Status IA e MCP",
          section_obs: "Fonte OBS",
          copy_obs_short: "Copiar URL da fonte",
          breed_label: "Visual (personaliz\xE1vel por MCP)",
          render_mode_label: "Motor visual (3D / 2D)",
          render_3d: "\u2728 Miniatura 3D",
          render_3d_title: "Miniatura 3D volum\xE9trica em Three.js",
          render_2d: "\u{1F3A8} Cl\xE1ssico 2D",
          render_2d_title: "Ilustra\xE7\xE3o 2D cl\xE1ssica e leve",
          collar_label: "Coleira com sino 3D",
          collar_none: "Off",
          collar_red: "Verm.",
          collar_blue: "Azul",
          collar_pink: "Rosa",
          collar_green: "Verde",
          headphone_label: "Headset gamer",
          headphone_off: "Off",
          headphone_auto: "\u{1F3AE} Auto",
          headphone_on: "\u{1F3A7} Sempre",
          eye_gaze_short: "Olhar",
          eye_gaze_screen: "Centrado",
          eye_gaze_window: "Direto",
          eye_gaze_screen_title: "Segue o cursor a partir do centro da tela para evitar revirar os olhos nos cantos; olha para voc\xEA ao se aproximar",
          eye_gaze_window_title: "Olha diretamente para a posi\xE7\xE3o real do cursor a partir do pet (modo cl\xE1ssico, ideal no centro)",
          toggle_privacy: "Cobrir olhos em senhas",
          toggle_bubbles: "Bolhas flutuantes de teclas",
          toggle_lock_windows: "Bloquear clique (Segure Alt)",
          toggle_lock_macos: "Bloquear clique (Segure Option)",
          hover_fade_short: "Transpar\xEAncia",
          hover_fade_off: "N\xE3o",
          hover_fade_off_title: "Desativar transpar\xEAncia ao passar o cursor",
          hover_fade_ctrl_windows: "Ctrl",
          hover_fade_ctrl_macos: "\u2303",
          hover_fade_ctrl_title_windows: "Segure Ctrl ao passar o cursor sobre o pet para deix\xE1-lo transl\xFAcido e atravess\xE1vel; cliques normais continuam iguais",
          hover_fade_ctrl_title_macos: "Segure \u2303 Control ao passar o cursor sobre o pet para deix\xE1-lo transl\xFAcido e atravess\xE1vel; cliques normais continuam iguais",
          hover_fade_locked: "Bloqueio",
          hover_fade_locked_title_windows: "Fica transl\xFAcido automaticamente ao passar o cursor com o bloqueio ativo (segure Alt para interagir); Ctrl tamb\xE9m funciona desbloqueado",
          hover_fade_locked_title_macos: "Fica transl\xFAcido automaticamente ao passar o cursor com o bloqueio ativo (segure Option para interagir); \u2303 Control tamb\xE9m funciona desbloqueado",
          toggle_sound: "Ronronar ao fazer carinho",
          toggle_idle_purr: "Ronronar ao amassar p\xE3ozinho",
          toggle_typing_sound: "Sons de teclado e mouse",
          toggle_switch_animation: "Troca de personagem",
          volume_label: "Volume",
          volume_reset_title: "Clique para voltar a 100%",
          mute_toggle: "Mudo",
          mute_title: "Silenciar / ativar som",
          muted_short: "Mudo",
          toggle_top: "Sempre no topo",
          toggle_yield_fullscreen: "Ceder em tela cheia",
          toggle_autostart: "Iniciar com o sistema",
          toggle_autostart_admin: "Iniciar como administrador",
          toggle_autostart_admin_title: "Pede UAC s\xF3 ao ativar; depois inicia elevado em sil\xEAncio no login",
          pause_hotkey_label: "Atalho de pausa",
          pause_hotkey_title: "Clique e pressione um atalho (pausa e oculta globalmente; pressione novamente para retomar; Esc cancela)",
          pause_hotkey_recording: "Pressione teclas\u2026",
          pause_hotkey_unset: "N\xE3o definido",
          pause_hotkey_clear: "Limpar atalho",
          pause_hotkey_conflict: "\u26A0 Atalho j\xE1 usado por outro app; tente outra combina\xE7\xE3o",
          kb_label: "Teclado e orienta\xE7\xE3o",
          kb_65: "65% Compacto",
          kb_98: "98 Compacto",
          kb_108: "108 Completo",
          kb_macbook: "MacBook",
          kb_finish: "Cor do MacBook",
          kb_black: "Preto",
          kb_white: "Branco",
          pointer: "Dispositivo apontador",
          mouse: "Mouse",
          trackpad: "Trackpad",
          pad_unavailable: "Posi\xE7\xE3o de toque indispon\xEDvel. Cliques continuam ativos.",
          kb_cat: "Gato",
          kb_viewer: "P\xFAblico",
          tail_label: "Teclas com a cauda",
          tail_smart: "Inteligente",
          tail_custom: "Custom",
          tail_edge: "Borda",
          tail_off: "Off",
          tail_badge_smart: "3\xAA patinha",
          tail_badge_custom: "Teclas escolhidas",
          tail_badge_edge: "Borda direita",
          tail_badge_off: "S\xF3 balan\xE7ar",
          tail_pick_btn: "\u{1F43E} Escolher teclas para a cauda",
          tail_keys_count: "{count} teclas",
          scale_label: "Escala",
          scale_reset_title: "Clique para voltar a 100%",
          opacity_label: "Opacidade",
          opacity_reset_title: "Clique para voltar a 100%",
          perf_lang_label: "Limite de FPS e idioma",
          fps_auto: "Auto",
          fps_60: "60 FPS",
          fps_eco: "30 FPS",
          fps_auto_title: "60 FPS normal; reduz automaticamente para 30 FPS em jogos ou apps CAD/3D",
          fps_60_title: "Sempre 60 FPS (desativa a redu\xE7\xE3o autom\xE1tica em jogos ou CAD)",
          fps_eco_title: "Sempre 30 FPS modo econ\xF4mico",
          lang_auto: "Autom\xE1tico",
          toggle_obs: "Fonte transparente OBS",
          copy_obs: "Copiar URL da fonte OBS",
          obs_hint: "Sem chroma",
          obs_hide_pet: "S\xF3 OBS (ocultar gato)",
          obs_eye_anchor_label: "Posi\xE7\xE3o",
          obs_eye_anchor_title: "Ajusta a refer\xEAncia do olhar conforme onde o gato fica no OBS / live (tamb\xE9m ?anchor=bottom-left)",
          obs_eye_anchor_center: "Centro",
          obs_eye_anchor_bottom_left: "Inf. esq.",
          obs_eye_anchor_bottom_right: "Inf. dir.",
          obs_eye_anchor_top_left: "Sup. esq.",
          obs_eye_anchor_top_right: "Sup. dir.",
          obs_eye_anchor_left: "Esquerda",
          obs_eye_anchor_right: "Direita",
          section_live: "Janela de captura Live",
          live_chroma_label: "Cor chroma",
          live_chroma_blue: "Azul",
          live_chroma_green: "Verde",
          live_chroma_magenta: "Rosa",
          live_hide_pet: "S\xF3 Live (ocultar gato)",
          live_guide_hint: 'Capturar janela "DadaKitty Live" \u2192 Chroma Key',
          toggle_mcp: "Ativar servidor MCP",
          copy_mcp: "Copiar config. MCP",
          mcp_hint: "Pets IA",
          copy_hooks: "Sincronizar status IA",
          hooks_hint: "Parceiro IA",
          mcp_guide_hint: "Envie o prompt para sua IA e veja o status das tarefas em tempo real",
          copied_hint: "Copiado \u2713",
          created_hint: "Criado \u2713",
          desktop_shortcut: "Criar atalho na \xE1rea de trabalho",
          reset_pos: "Redefinir no canto inferior direito",
          check_update: "Verificar atualiza\xE7\xE3o v{ver}",
          update_ready: "Atualizar v{ver}",
          checking_short: "Verificando...",
          quit: "Sair",
          section_treat: "Petisco de gato",
          treat_feed_btn: "\u{1F41F} Dar petisco cremoso",
          treat_feeding_btn: "\u270B Alimentando",
          treat_fed_count: "{count} dados",
          treat_flavor_tuna: "Atum",
          treat_flavor_chicken: "Frango",
          treat_flavor_salmon: "Salm\xE3o",
          treat_flavor_bonito: "Bonito",
          nametag_short: "Placa Peixe",
          nametag_placeholder: "Nome do gato\u2026",
          nametag_clear_title: "Limpar nome",
          nametag_material_short: "Acabamento",
          pet_hidden_banner: "Gato oculto",
          pet_paused_banner: "Captura pausada e oculta",
          show_pet_btn: "Mostrar",
          resume_pet_btn: "Retomar",
          toggle_pet_visible: "Mostrar gato na \xE1rea de trabalho",
          toggle_pause_guard: "Pausar captura e ocultar",
          display_short: "Monitor",
          display_free: "Posi\xE7\xE3o livre",
          display_primary: "Principal",
          display_nth: "Monitor {n}",
          tagmat_silver: "Prata escovada",
          tagmat_gold: "Ouro champanhe",
          tagmat_rose: "Ouro ros\xE9",
          tagmat_cobalt: "Azul cobalto",
          tagmat_obsidian: "Obsidiana",
          tagmat_cream: "Esmalte creme",
          tagmat_crimson: "Esmalte carmesim",
          crown_label: "Coroa dourada",
          gold_rod_label: "\u2728 Vara dourada",
          gold_rod_tip: "Barra de captura maior para pescar mais f\xE1cil",
          dafeiyu_fishing_note: "\u{1F433} BigFish suporta pesca 2D (petiscos s\xF3 para gatos)",
          dafeiyu_fishing_note_crown: "\u{1F433} BigFish suporta pesca 2D e Coroa dourada (petiscos s\xF3 para gatos)",
          section_fishing: "\u{1F3A3} Pescaria",
          fishing_casts_unlimited: "\u221E Ilimitado",
          fishing_casts_left: "{count} lances",
          fishing_typing_toggle: "\u2328\uFE0F {keys} teclas = 1 lance",
          fishing_typing_progress: "Teclas {progress} / {total}",
          fishing_typing_privacy: "Sem senhas",
          fishing_start_btn: "\u{1F3A3} Come\xE7ar a pescar",
          fishing_stop_btn: "\u23F9\uFE0F Parar de pescar",
          fishing_play_mode: "Modo",
          fishing_play_companion: "\u{1F43E} Auto",
          fishing_play_manual: "\u{1F3A3} Manual",
          fishing_reel_mode: "Carretilha",
          fishing_reel_bar: "\u{1F3A3} Barra",
          fishing_reel_wheel: "\u{1F5B1}\uFE0F Roda",
          fishing_dex_drumstick: "\u{1F357} Frango \xD7{count}",
          fishing_dex_salmon: "\u{1F363} Salm\xE3o \xD7{count}",
          fishing_dex_lobster: "\u{1F99E} Lagosta \xD7{count}",
          fishing_dex_crown_rod: "\u{1F451} Coroa \xB7 Vara",
          fishing_dex_crown_owned: "\u{1F451} Obtida",
          fishing_dex_crown_rod_tip: "Vara dourada desbloqueada: barra maior para pescar mais f\xE1cil!",
          section_treat_feed: "\u{1F356} Dar petiscos",
          treat_flavor_lobster: "Lagosta",
          treat_feed_action: "\u{1F356} Dar petisco",
          treat_feed_empty: "Sem petiscos \xB7 V\xE1 pescar",
          section_audio: "Som e efeitos",
          section_companion_privacy: "Companhia e privacidade",
          summary_privacy_on: "Privacidade ON",
          summary_privacy_off: "Privacidade OFF",
          section_display: "Janela e tela",
          section_startup: "In\xEDcio e anticheat",
          summary_startup_paused: "Pausado",
          summary_startup_admin: "Auto admin",
          summary_startup_auto: "Autoin\xEDcio",
          summary_startup_manual: "Manual",
          update_retry: "\u26A0 Tentar novamente",
          author_label: "Autor: \u8001\u9646\u8BF4",
          switch_animation_toggle: "Troca de personagem",
          emotion_ears: "Orelhas",
          emotion_paws: "Patas",
          emotion_belly: "Barriga"
        },
        privacy: {
          keys_hidden: "\u{1F512} Senha \xB7 teclas ocultas",
          keys_hidden_dafeiyu: "\u{1F512} N\xE3o vejo nada \xB7 teclas ocultas"
        },
        breeds: {
          black: "Gato Preto",
          ragdoll: "Ragdoll",
          "orange-tabby": "Laranja Tigrado",
          calico: "Tricolor",
          tuxedo: "Frajola",
          siamese: "Siam\xEAs",
          dafeiyu: "\u{1F433} BigFish"
        },
        toast: {
          checking: "\u{1F50D} Verificando atualiza\xE7\xF5es...",
          available: "Nova vers\xE3o v{ver} dispon\xEDvel",
          up_to_date: "Atualizado (v{ver})",
          btn_install: "Atualizar agora",
          btn_open: "Abrir lan\xE7amento",
          btn_unlock: "Desbloquear",
          locked_windows: "Cliques bloqueados \xB7 Segure Alt ou clique Desbloquear",
          locked_macos: "Cliques bloqueados \xB7 Segure Option ou clique Desbloquear",
          unlocked: "Passagem de clique desbloqueada",
          tail_picker_hint: "\u{1F43E} Clique nas teclas da cauda ({count} selecionadas)",
          tail_picker_clear: "Limpar",
          tail_picker_done: "Concluir",
          btn_admin: "Modo Admin",
          game_admin_hint: "Jogo em modo admin \xB7 eleve para sincronizar teclas",
          wayland_input_hint: "No Wayland, adicione o usu\xE1rio ao grupo input e fa\xE7a login novamente",
          wayland_copy_cmd: "Copiar cmd",
          treat_hint_track: "Segure o clique perto da boca \xB7 Bot\xE3o dir./Esc sair",
          treat_hint_licking: "Lambendo feliz {pct}% \u{1F60B}",
          treat_hint_impatient: "\u{1F4A2} Aperte logo! Segure o clique esquerdo",
          treat_hint_afterglow: "\u2728 Acabou tudinho! Super feliz \u{1F49B}"
        },
        tray: {
          tooltip: "DadaKitty",
          tooltip_admin: "DadaKitty (Admin \xB7 Pronto para jogos)",
          open_menu: "Abrir painel de ajustes",
          toggle_show: "Mostrar / ocultar DadaKitty",
          pause_guard: "Pausar hooks e ocultar (Anti-Cheat)",
          admin_ready: "\u2713 Executando como administrador",
          admin_restart: "Reiniciar como administrador (Jogos)",
          click_through_windows: "Bloquear cliques (Segure Alt para interagir)",
          click_through_macos: "Bloquear cliques (Segure Option para interagir)",
          hover_fade_menu: "Transpar\xEAncia ao passar o cursor",
          hover_fade_off: "Desativado (Padr\xE3o)",
          hover_fade_ctrl_windows: "Segurar Ctrl + cursor para atenuar",
          hover_fade_ctrl_macos: "Segurar \u2303 Control + cursor para atenuar",
          hover_fade_locked: "Autom\xE1tico no bloqueio de cliques (+ Ctrl)",
          privacy_guard: "Cobrir olhos em senhas",
          key_bubbles: "Bolhas flutuantes de teclas",
          sound_toggle: "Ronronar ao fazer carinho",
          idle_purr_toggle: "Ronronar ao amassar p\xE3ozinho",
          typing_sound_toggle: "Sons de teclado e mouse",
          switch_animation_toggle: "Troca de personagem",
          volume_menu: "Volume e mudo",
          sound_muted: "Silenciar tudo",
          always_on_top: "Sempre no topo",
          yield_on_fullscreen: "Ceder em v\xEDdeos/jogos em tela cheia",
          autostart: "Iniciar com o sistema",
          autostart_admin: "Iniciar como administrador (Sem UAC)",
          mcp_toggle: "Ativar servidor MCP",
          obs_menu: "Fonte transparente OBS",
          obs_toggle: "Ativar fonte OBS (127.0.0.1:{port})",
          obs_hide_pet: "S\xF3 OBS (ocultar gato)",
          obs_open_browser: "Visualizar fonte OBS no navegador",
          live_capture_toggle: "Abrir janela de captura (DadaKitty Live)",
          live_hide_pet: "S\xF3 janela Live (ocultar gato)",
          obs_eye_anchor_menu: "Posi\xE7\xE3o do olhar OBS / Live",
          breed_menu: "Visual",
          breed_custom_menu: "Personalizados ({count})",
          breed_page: "Mais personalizados ({from}\u2013{to})",
          appearance_menu: "Visual e intera\xE7\xE3o",
          scale_menu: "Escala",
          scale_25: "25% (Mini)",
          scale_50: "50% (Pequeno)",
          scale_75: "75% (Compacto)",
          scale_100: "100% (Padr\xE3o)",
          scale_125: "125% (Grande)",
          scale_150: "150% (Extra grande)",
          kb_menu: "Teclado e vis\xE3o",
          kb_65: "Teclado compacto 65%",
          kb_98: "Teclado compacto 98 teclas",
          kb_108: "Teclado completo 108 teclas",
          kb_macbook: "Teclado MacBook",
          kb_cat: "Voltado ao gato (180\xB0 natural)",
          kb_viewer: "Voltado ao p\xFAblico (leg\xEDvel)",
          tail_menu: "Teclas com a cauda",
          tail_smart: "3\xAA patinha inteligente",
          tail_custom: "Teclas personalizadas",
          tail_edge: "Teclas da borda direita",
          tail_off: "S\xF3 balan\xE7ar (Desligado)",
          tail_pick: "\u{1F43E} Escolher teclas para a cauda\u2026",
          lang_menu: "Idioma",
          lang_auto: "Seguir idioma do sistema",
          fps_menu: "Limite de FPS",
          fps_auto: "Auto 60 FPS (Eco jogos/CAD \xB7 Padr\xE3o)",
          fps_60: "Sempre 60 FPS (Sem eco autom\xE1tico)",
          fps_30: "30 FPS eco (Menos CPU/GPU)",
          reset_pos: "Redefinir no canto inferior direito",
          desktop_shortcut: "Criar atalho na \xE1rea de trabalho (DadaKitty)",
          mac_input_menu: "Permiss\xF5es e captura de entrada",
          mac_reset_perms: "Redefinir permiss\xF5es e reautorizar",
          mac_reconnect: "Reconectar captura (Corre\xE7\xE3o Karabiner)",
          mac_diag: "Diagn\xF3stico de entrada e permiss\xF5es",
          mac_open_listen: "Abrir Monitoramento de Entrada",
          mac_open_ax: "Abrir Acessibilidade",
          check_update: "Verificar atualiza\xE7\xF5es (v{ver})",
          interact_menu: "Companhia",
          system_menu: "Prefer\xEAncias",
          quit: "Sair do DadaKitty",
          feed_treat: "\u{1F41F} Dar petisco de gato"
        },
        fishing: {
          catch_drumstick_name: "Coxa crocante",
          catch_drumstick_short: "Coxa",
          catch_drumstick_callout: "\u{1F357} Coxa douradinha pescada!",
          catch_drumstick_desc: "Coxa crocante e suculenta \u2014 vira petisco de frango na hora!",
          catch_salmon_name: "Salm\xE3o fresco",
          catch_salmon_short: "Salm\xE3o",
          catch_salmon_callout: "\u{1F363} Uau! Um salm\xE3o fresquinho!",
          catch_salmon_desc: "Salm\xE3o rec\xE9m-pescado \u2014 vira petisco de salm\xE3o na hora!",
          catch_lobster_name: "Lagosta real",
          catch_lobster_short: "Lagosta",
          catch_lobster_callout: "\u{1F99E} Cuidado com a garra!! Lagosta real!",
          catch_lobster_desc: "Lagosta rara e valente \u2014 vira petisco de lagosta na hora!",
          catch_crown_name: "Coroa dourada perdida",
          catch_crown_short: "Coroa dourada",
          catch_crown_callout: "\u{1F451} Milagre!! Pescamos a Coroa dourada!",
          catch_crown_desc: "Uma coroa dourada do fundo \u2014 use ou guarde quando quiser!",
          rarity_common: "Comum",
          rarity_uncommon: "Incomum",
          rarity_rare: "Raro",
          rarity_epic: "\xC9pico",
          rarity_legendary: "Lend\xE1rio",
          loot_treat: "Petisco de {flavor} \xD71",
          loot_ticket: "Bilhete da sorte (+1)",
          quality_silver: "\u2605 Prata",
          quality_gold: "\u2605 Ouro",
          quality_iridium: "\u2605 Ir\xEDdio",
          quality_fresh: "\u2606 Fresco",
          quality_legend: "\u{1F451} Lenda",
          toast_earned_cast: "\u2328\uFE0F {keys} teclas! +{count} lance",
          toast_earned_cast_short: "\u2328\uFE0F +{count} lance",
          toast_exchanged_treat: "\u2728 Trocado {icon} {flavor} \xD71",
          toast_lucky_buff: "\u2728 Sorte ativa! Mais raros por {count} lances",
          toast_crown_worn: "\u{1F451} Coroa dourada equipada!",
          toast_crown_removed: "\u{1F392} Coroa dourada guardada",
          toast_gold_rod_on: "\u2728 Vara dourada equipada!",
          toast_gold_rod_off: "\u{1F3A3} Vara comum equipada",
          toast_crown_bite: "\u{1F451} Brilho dourado!! Assuma o controle!",
          toast_max_cast: "\u2605 MAX Lance perfeito!",
          toast_reel_bar_start: "FISGOU! Puxe a vara!",
          toast_reel_wheel_start: "\u{1F5B1}\uFE0F Sinal verde! Role r\xE1pido!",
          toast_cat_auto: "Miau! Eu puxo!",
          toast_cat_auto_crown: "Miau!! Brilho dourado, deixa comigo!!",
          toast_jig: "Boia agitada ({cur}/{max})",
          toast_jig_idle: "Mexeu a boia de leve~",
          toast_wheel_jig: "Isca puxada ({cur}/{max})",
          toast_wheel_green: "\u{1F7E2} Verde! Role r\xE1pido!",
          toast_chest_locked: "\u{1F381} Ba\xFA garantido!",
          toast_use_wheel: "Role a roda do mouse para recolher~",
          toast_crown_first: "\u2728 +{casts} lances \xB7 Vara dourada!",
          toast_crown_repeat: "\u{1F451} +{casts} lances!",
          notice_no_casts_typing: "\u2328\uFE0F Sem lances \xB7 Faltam {rem} teclas p/ +1",
          notice_no_casts_hint: "\u{1F3A3} Sem lances \xB7 Ative '{keys} teclas = 1 lance' no menu",
          escape_missed_bite: "Perdeu a fisgada \u2014 o peixe escapou!",
          escape_line_snap: "\u{1F4A5} A linha arrebentou! Solte no sinal vermelho~",
          escape_too_slow: "\u{1F4A6} Lento demais \u2014 o peixe escapou",
          escape_fish_fled: "{fish} escapuliu e fugiu!",
          escape_banner: "\u{1F4A6} Escapou do anzol \xB7 Fugiu!",
          hud_charge_max: "\u2605 MAX! Solte para lan\xE7ar",
          hud_charge_pct: "For\xE7a {pct}%",
          hud_bite_wheel_crown: "\u{1F451} Coroa! Role para fisgar!",
          hud_bite_wheel: "\u{1F5B1}\uFE0F Role / Clique para fisgar!",
          hud_bite_bar_crown: "\u{1F451} Coroa! Clique para fisgar!",
          hud_bite_bar_companion: "Clique / Espa\xE7o p/ assumir!",
          hud_bite_bar_manual: "Clique / Espa\xE7o p/ fisgar!",
          wheel_rush_crown: "\u{1F534} Correnteza \xB7 Pare!",
          wheel_rush: "\u{1F534} Debate forte \xB7 Pare!",
          wheel_warn: "\u{1F7E1} Alerta \xB7 Prepare-se",
          wheel_calm: "\u{1F7E2} Verde \xB7 Role r\xE1pido",
          wheel_tension: "Tens\xE3o {pct}%",
          wheel_dist: "Faltam {dist} m",
          wheel_reel_pct: "Linha {pct}%",
          wheel_tip_release: "\u270B Solte para aliviar",
          wheel_tip_scroll: "\u{1F5B1}\uFE0F Role r\xE1pido para puxar",
          wheel_controls: "Roda / Setas",
          bar_drag_title: "Segure e arraste para mover",
          bar_casts_unlimited_title: "Lances ilimitados (modo teste)",
          bar_casts_title: "Ative o contador no menu: cada {keys} teclas d\xE3o +1 lance (pausa em senhas)",
          bar_exit: "\u2715 Sair",
          bar_exit_title: "Sair da pesca (Esc)",
          test_picker_title: "Teste: escolher pr\xF3xima captura",
          test_random: "\u{1F3B2} Aleat\xF3rio",
          test_random_btn: "\u{1F3AF} Aleat\xF3rio",
          test_item_drumstick: "\u{1F357} Frango",
          test_item_salmon: "\u{1F363} Salm\xE3o",
          test_item_lobster: "\u{1F99E} Lagosta",
          test_item_crown: "\u{1F451} Coroa",
          test_bite_title: "Teste: fisgada imediata",
          crown_choice_title: "\u{1F451} Coroa dourada!",
          crown_choice_first: "\u{1F451} +{casts} e Vara dourada!",
          crown_choice_repeat: "\u{1F451} Coroa dourada! +{casts}",
          crown_wear_now: "\u{1F451} Usar agora",
          crown_keep_bag: "\u{1F392} Depois"
        }
      };
    }
  });

  // ../../../projects/DadaKitty-src/locales/ru-RU.json
  var require_ru_RU = __commonJS({
    "../../../projects/DadaKitty-src/locales/ru-RU.json"(exports, module) {
      module.exports = {
        _version: 1,
        meta: {
          name: "\u0420\u0443\u0441\u0441\u043A\u0438\u0439",
          code: "ru-RU"
        },
        menu: {
          header: "\u{1F408}\u200D\u2B1B DadaKitty",
          close_title: "\u0417\u0430\u043A\u0440\u044B\u0442\u044C \u043C\u0435\u043D\u044E (Esc)",
          tab_appearance: "\u{1F431} \u041F\u0438\u0442\u043E\u043C\u0435\u0446",
          tab_system: "\u2699\uFE0F \u041A\u043B\u0430\u0432\u0438\u0448\u0438 \xB7 OBS \xB7 \u0421\u0438\u0441",
          tab_looks: "\u0412\u0438\u0434",
          tab_interact: "\u0418\u043D\u0442\u0435\u0440\u0430\u043A\u0442\u0438\u0432",
          tab_sys: "\u0421\u0438\u0441\u0442\u0435\u043C\u0430",
          section_breed: "\u041F\u0435\u0440\u0441\u043E\u043D\u0430\u0436",
          breed_mcp_title: "\u041D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0430 \u0441\u043A\u0438\u043D\u043E\u0432 \u0447\u0435\u0440\u0435\u0437 \u0418\u0418 \u0438 MCP",
          breed_collapse_title: "\u0420\u0430\u0437\u0432\u0435\u0440\u043D\u0443\u0442\u044C / \u0441\u0432\u0435\u0440\u043D\u0443\u0442\u044C \u0441\u043F\u0438\u0441\u043E\u043A \u043F\u0435\u0440\u0441\u043E\u043D\u0430\u0436\u0435\u0439",
          section_style: "\u0421\u0442\u0438\u043B\u044C \u0438 \u0440\u0435\u043D\u0434\u0435\u0440",
          render_mode_short: "\u0420\u0435\u043D\u0434\u0435\u0440",
          render_3d_short: "3D",
          render_2d_short: "2D",
          collar_short: "\u041E\u0448\u0435\u0439\u043D\u0438\u043A",
          headphone_short: "\u041D\u0430\u0443\u0448\u043D\u0438\u043A\u0438",
          headphone_auto_short: "\u0410\u0432\u0442\u043E",
          headphone_on_short: "\u0412\u0441\u0435\u0433\u0434\u0430",
          tablet_short: "\u041F\u043B\u0430\u043D\u0448\u0435\u0442",
          tablet_auto_short: "\u0410\u0432\u0442\u043E",
          tablet_mouse_short: "\u041C\u044B\u0448\u044C",
          tablet_on_short: "\u0412\u0441\u0435\u0433\u0434\u0430",
          gamepad_short: "\u0413\u0435\u0439\u043C\u043F\u0430\u0434",
          gamepad_auto_short: "\u0410\u0432\u0442\u043E",
          gamepad_off_short: "\u0412\u044B\u043A\u043B",
          gamepad_on_short: "\u0412\u0441\u0435\u0433\u0434\u0430",
          section_keyboard: "\u041A\u043B\u0430\u0432\u0438\u0430\u0442\u0443\u0440\u0430 \u0438 \u0445\u0432\u043E\u0441\u0442",
          section_kb_only: "\u041A\u043B\u0430\u0432\u0438\u0430\u0442\u0443\u0440\u0430",
          section_peripherals_tail: "\u0423\u0441\u0442\u0440\u043E\u0439\u0441\u0442\u0432\u0430 \u0438 \u0445\u0432\u043E\u0441\u0442",
          section_toggle_title: "\u0420\u0430\u0437\u0432\u0435\u0440\u043D\u0443\u0442\u044C / \u0441\u0432\u0435\u0440\u043D\u0443\u0442\u044C",
          kb_layout_short: "\u0424\u043E\u0440\u043C\u0430\u0442",
          kb_orient_short: "\u0420\u0430\u043A\u0443\u0440\u0441",
          kb_65_short: "65%",
          kb_98_short: "98",
          kb_108_short: "108",
          section_companion: "\u041A\u043E\u043C\u043F\u0430\u043D\u044C\u043E\u043D",
          section_emotions: "\u042D\u043C\u043E\u0446\u0438\u0438",
          emotions_obs_title: "\u0421\u0438\u043D\u0445\u0440\u043E\u043D\u0438\u0437\u0438\u0440\u0443\u0435\u0442\u0441\u044F \u0441 \u0440\u0430\u0431\u043E\u0447\u0438\u043C \u0441\u0442\u043E\u043B\u043E\u043C, OBS \u0438 \u043E\u043A\u043D\u043E\u043C Live",
          emotion_happy: "\u0420\u0430\u0434\u043E\u0441\u0442\u044C",
          emotion_angry: "\u0417\u043B\u043E\u0441\u0442\u044C",
          emotion_boop: "\u041D\u043E\u0441\u0438\u043A",
          emotion_chin: "\u041B\u0430\u0441\u043A\u0430",
          emotion_dizzy: "\u041A\u0440\u0443\u0436.",
          emotion_sleep: "\u0421\u043E\u043D",
          toggle_emotion_hotkeys: "\u0413\u043E\u0440\u044F\u0447\u0438\u0435 \u043A\u043B\u0430\u0432\u0438\u0448\u0438",
          obs_sync_hint: "\u041F\u043E\u0433\u043B\u0430\u0436\u0438\u0432\u0430\u043D\u0438\u044F \u0438 \u0433\u043E\u0440\u044F\u0447\u0438\u0435 \u043A\u043B\u0430\u0432\u0438\u0448\u0438 \u044D\u043C\u043E\u0446\u0438\u0439 \u0441\u0438\u043D\u0445\u0440\u043E\u043D\u0438\u0437\u0438\u0440\u0443\u044E\u0442\u0441\u044F \u0441 OBS",
          toggle_lock_short: "\u041F\u0440\u043E\u043F\u0443\u0441\u043A \u043A\u043B\u0438\u043A\u043E\u0432",
          section_general: "\u041E\u0441\u043D\u043E\u0432\u043D\u044B\u0435",
          fps_short: "\u041B\u0438\u043C\u0438\u0442 FPS",
          lang_short: "\u042F\u0437\u044B\u043A",
          reset_pos_short: "\u0421\u0431\u0440\u043E\u0441 \u043F\u043E\u0437.",
          desktop_shortcut_short: "\u042F\u0440\u043B\u044B\u043A",
          admin_restart: "\u041F\u0435\u0440\u0435\u0437\u0430\u043F\u0443\u0441\u043A \u043E\u0442 \u0438\u043C\u0435\u043D\u0438 \u0430\u0434\u043C\u0438\u043D\u0430 (\u0418\u0433\u0440\u044B)",
          admin_ready: "\u2713 \u0417\u0430\u043F\u0443\u0449\u0435\u043D\u043E \u043E\u0442 \u0438\u043C\u0435\u043D\u0438 \u0430\u0434\u043C\u0438\u043D\u0438\u0441\u0442\u0440\u0430\u0442\u043E\u0440\u0430",
          admin_pill: "\u0410\u0434\u043C\u0438\u043D",
          admin_pill_ready: "\u0410\u0434\u043C\u0438\u043D \u2713",
          mac_input_diag: "\u0414\u0438\u0430\u0433\u043D\u043E\u0441\u0442\u0438\u043A\u0430 \u043C\u043E\u043D\u0438\u0442\u043E\u0440\u0438\u043D\u0433\u0430 \u0432\u0432\u043E\u0434\u0430",
          wayland_input_hint: "\u0413\u043B\u043E\u0431\u0430\u043B\u044C\u043D\u044B\u0439 \u0432\u0432\u043E\u0434 Wayland (\u0441\u043A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u0442\u044C \u043A\u043E\u043C\u0430\u043D\u0434\u0443 \u0438 \u043F\u0435\u0440\u0435\u043B\u043E\u0433\u0438\u043D\u0438\u0442\u044C\u0441\u044F)",
          section_mcp: "\u0421\u0442\u0430\u0442\u0443\u0441 \u0418\u0418 \u0438 MCP",
          section_obs: "\u0418\u0441\u0442\u043E\u0447\u043D\u0438\u043A OBS",
          copy_obs_short: "\u041A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u0442\u044C URL \u0438\u0441\u0442\u043E\u0447\u043D\u0438\u043A\u0430",
          breed_label: "\u0412\u043D\u0435\u0448\u043D\u043E\u0441\u0442\u044C (\u043F\u043E\u0434\u0434\u0435\u0440\u0436\u043A\u0430 MCP)",
          render_mode_label: "\u0420\u0435\u0436\u0438\u043C \u0433\u0440\u0430\u0444\u0438\u043A\u0438 (3D / 2D)",
          render_3d: "\u2728 3D-\u0444\u0438\u0433\u0443\u0440\u043A\u0430",
          render_3d_title: "\u041E\u0431\u044A\u0451\u043C\u043D\u0430\u044F 3D-\u0444\u0438\u0433\u0443\u0440\u043A\u0430 \u043D\u0430 Three.js",
          render_2d: "\u{1F3A8} \u041A\u043B\u0430\u0441\u0441\u0438\u043A\u0430 2D",
          render_2d_title: "\u041B\u0451\u0433\u043A\u0438\u0439 \u043A\u043B\u0430\u0441\u0441\u0438\u0447\u0435\u0441\u043A\u0438\u0439 2D-\u0440\u0435\u0436\u0438\u043C",
          collar_label: "3D-\u043E\u0448\u0435\u0439\u043D\u0438\u043A \u0441 \u0431\u0443\u0431\u0435\u043D\u0446\u043E\u043C",
          collar_none: "\u041D\u0435\u0442",
          collar_red: "\u041A\u0440\u0430\u0441\u043D.",
          collar_blue: "\u0421\u0438\u043D\u0438\u0439",
          collar_pink: "\u0420\u043E\u0437\u043E\u0432.",
          collar_green: "\u0417\u0435\u043B\u0451\u043D.",
          headphone_label: "\u0418\u0433\u0440\u043E\u0432\u044B\u0435 \u043D\u0430\u0443\u0448\u043D\u0438\u043A\u0438",
          headphone_off: "\u0412\u044B\u043A\u043B",
          headphone_auto: "\u{1F3AE} \u0410\u0432\u0442\u043E",
          headphone_on: "\u{1F3A7} \u0412\u0441\u0435\u0433\u0434\u0430",
          eye_gaze_short: "\u0412\u0437\u0433\u043B\u044F\u0434",
          eye_gaze_screen: "\u041F\u043E \u0446\u0435\u043D\u0442\u0440\u0443",
          eye_gaze_window: "\u041D\u0430 \u043A\u0443\u0440\u0441\u043E\u0440",
          eye_gaze_screen_title: "\u0421\u043B\u0435\u0434\u0438\u0442 \u0437\u0430 \u043A\u0443\u0440\u0441\u043E\u0440\u043E\u043C \u043E\u0442 \u0446\u0435\u043D\u0442\u0440\u0430 \u044D\u043A\u0440\u0430\u043D\u0430, \u0447\u0442\u043E\u0431\u044B \u0433\u043B\u0430\u0437\u0430 \u043D\u0435 \u0437\u0430\u043A\u0430\u0442\u044B\u0432\u0430\u043B\u0438\u0441\u044C \u0432 \u0443\u0433\u043B\u0443; \u043F\u0440\u0438 \u043F\u0440\u0438\u0431\u043B\u0438\u0436\u0435\u043D\u0438\u0438 \u0441\u043C\u043E\u0442\u0440\u0438\u0442 \u043F\u0440\u044F\u043C\u043E \u043D\u0430 \u0432\u0430\u0441",
          eye_gaze_window_title: "\u0421\u043C\u043E\u0442\u0440\u0438\u0442 \u043F\u0440\u044F\u043C\u043E \u0432 \u0440\u0435\u0430\u043B\u044C\u043D\u0443\u044E \u0442\u043E\u0447\u043A\u0443 \u043A\u0443\u0440\u0441\u043E\u0440\u0430 \u043E\u0442 \u043A\u043E\u0442\u0430 (\u043A\u043B\u0430\u0441\u0441\u0438\u0447\u0435\u0441\u043A\u0438\u0439 \u0440\u0435\u0436\u0438\u043C, \u043B\u0443\u0447\u0448\u0435 \u043F\u043E \u0446\u0435\u043D\u0442\u0440\u0443 \u044D\u043A\u0440\u0430\u043D\u0430)",
          toggle_privacy: "\u0417\u0430\u043A\u0440\u044B\u0432\u0430\u0442\u044C \u0433\u043B\u0430\u0437\u0430 \u043F\u0440\u0438 \u0432\u0432\u043E\u0434\u0435 \u043F\u0430\u0440\u043E\u043B\u044F",
          toggle_bubbles: "\u0412\u0441\u043F\u043B\u044B\u0432\u0430\u044E\u0449\u0438\u0435 \u043A\u043B\u0430\u0432\u0438\u0448\u0438",
          toggle_lock_windows: "\u0421\u043A\u0432\u043E\u0437\u043D\u043E\u0439 \u043A\u043B\u0438\u043A (\u0443\u0434\u0435\u0440\u0436\u0438\u0432\u0430\u0439\u0442\u0435 Alt)",
          toggle_lock_macos: "\u0421\u043A\u0432\u043E\u0437\u043D\u043E\u0439 \u043A\u043B\u0438\u043A (\u0443\u0434\u0435\u0440\u0436\u0438\u0432\u0430\u0439\u0442\u0435 Option)",
          hover_fade_short: "\u041F\u0440\u043E\u0437\u0440\u0430\u0447\u043D\u043E\u0441\u0442\u044C",
          hover_fade_off: "\u0412\u044B\u043A\u043B",
          hover_fade_off_title: "\u041E\u0442\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u043F\u0440\u043E\u0437\u0440\u0430\u0447\u043D\u043E\u0441\u0442\u044C \u043F\u0440\u0438 \u043D\u0430\u0432\u0435\u0434\u0435\u043D\u0438\u0438",
          hover_fade_ctrl_windows: "Ctrl",
          hover_fade_ctrl_macos: "\u2303",
          hover_fade_ctrl_title_windows: "\u0423\u0434\u0435\u0440\u0436\u0438\u0432\u0430\u0439\u0442\u0435 Ctrl \u043F\u0440\u0438 \u043D\u0430\u0432\u0435\u0434\u0435\u043D\u0438\u0438 \u043D\u0430 \u043F\u0438\u0442\u043E\u043C\u0446\u0430, \u0447\u0442\u043E\u0431\u044B \u0441\u0434\u0435\u043B\u0430\u0442\u044C \u0435\u0433\u043E \u043F\u043E\u043B\u0443\u043F\u0440\u043E\u0437\u0440\u0430\u0447\u043D\u044B\u043C \u0438 \u043F\u0440\u043E\u043F\u0443\u0441\u043A\u0430\u0442\u044C \u043A\u043B\u0438\u043A\u0438; \u043E\u0431\u044B\u0447\u043D\u044B\u0435 \u043A\u043B\u0438\u043A\u0438 \u0440\u0430\u0431\u043E\u0442\u0430\u044E\u0442 \u043A\u0430\u043A \u043E\u0431\u044B\u0447\u043D\u043E",
          hover_fade_ctrl_title_macos: "\u0423\u0434\u0435\u0440\u0436\u0438\u0432\u0430\u0439\u0442\u0435 \u2303 Control \u043F\u0440\u0438 \u043D\u0430\u0432\u0435\u0434\u0435\u043D\u0438\u0438 \u043D\u0430 \u043F\u0438\u0442\u043E\u043C\u0446\u0430, \u0447\u0442\u043E\u0431\u044B \u0441\u0434\u0435\u043B\u0430\u0442\u044C \u0435\u0433\u043E \u043F\u043E\u043B\u0443\u043F\u0440\u043E\u0437\u0440\u0430\u0447\u043D\u044B\u043C \u0438 \u043F\u0440\u043E\u043F\u0443\u0441\u043A\u0430\u0442\u044C \u043A\u043B\u0438\u043A\u0438; \u043E\u0431\u044B\u0447\u043D\u044B\u0435 \u043A\u043B\u0438\u043A\u0438 \u0440\u0430\u0431\u043E\u0442\u0430\u044E\u0442 \u043A\u0430\u043A \u043E\u0431\u044B\u0447\u043D\u043E",
          hover_fade_locked: "\u0411\u043B\u043E\u043A.",
          hover_fade_locked_title_windows: "\u0410\u0432\u0442\u043E\u043F\u0440\u043E\u0437\u0440\u0430\u0447\u043D\u043E\u0441\u0442\u044C \u043F\u0440\u0438 \u043D\u0430\u0432\u0435\u0434\u0435\u043D\u0438\u0438 \u0432 \u0440\u0435\u0436\u0438\u043C\u0435 \u0441\u043A\u0432\u043E\u0437\u043D\u044B\u0445 \u043A\u043B\u0438\u043A\u043E\u0432 (\u0443\u0434\u0435\u0440\u0436\u0438\u0432\u0430\u0439\u0442\u0435 Alt \u0434\u043B\u044F \u0432\u0437\u0430\u0438\u043C\u043E\u0434\u0435\u0439\u0441\u0442\u0432\u0438\u044F); Ctrl \u0440\u0430\u0431\u043E\u0442\u0430\u0435\u0442 \u0438 \u0431\u0435\u0437 \u0431\u043B\u043E\u043A\u0438\u0440\u043E\u0432\u043A\u0438",
          hover_fade_locked_title_macos: "\u0410\u0432\u0442\u043E\u043F\u0440\u043E\u0437\u0440\u0430\u0447\u043D\u043E\u0441\u0442\u044C \u043F\u0440\u0438 \u043D\u0430\u0432\u0435\u0434\u0435\u043D\u0438\u0438 \u0432 \u0440\u0435\u0436\u0438\u043C\u0435 \u0441\u043A\u0432\u043E\u0437\u043D\u044B\u0445 \u043A\u043B\u0438\u043A\u043E\u0432 (\u0443\u0434\u0435\u0440\u0436\u0438\u0432\u0430\u0439\u0442\u0435 Option \u0434\u043B\u044F \u0432\u0437\u0430\u0438\u043C\u043E\u0434\u0435\u0439\u0441\u0442\u0432\u0438\u044F); \u2303 Control \u0440\u0430\u0431\u043E\u0442\u0430\u0435\u0442 \u0438 \u0431\u0435\u0437 \u0431\u043B\u043E\u043A\u0438\u0440\u043E\u0432\u043A\u0438",
          toggle_sound: "\u041C\u0443\u0440\u043B\u044B\u043A\u0430\u043D\u044C\u0435 \u043F\u0440\u0438 \u043F\u043E\u0433\u043B\u0430\u0436\u0438\u0432\u0430\u043D\u0438\u0438",
          toggle_idle_purr: "\u041C\u0443\u0440\u043B\u044B\u043A\u0430\u043D\u044C\u0435 \u043F\u0440\u0438 \u0440\u0430\u0437\u043C\u0438\u043D\u0430\u043D\u0438\u0438 \u043B\u0430\u043F\u043A\u0430\u043C\u0438",
          toggle_typing_sound: "\u0417\u0432\u0443\u043A\u0438 \u043A\u043B\u0430\u0432\u0438\u0430\u0442\u0443\u0440\u044B \u0438 \u043C\u044B\u0448\u0438",
          toggle_switch_animation: "\u0421\u043C\u0435\u043D\u0430 \u043F\u0435\u0440\u0441\u043E\u043D\u0430\u0436\u0430",
          volume_label: "\u0413\u0440\u043E\u043C\u043A\u043E\u0441\u0442\u044C",
          volume_reset_title: "\u041D\u0430\u0436\u043C\u0438\u0442\u0435 \u0434\u043B\u044F \u0441\u0431\u0440\u043E\u0441\u0430 \u043D\u0430 100%",
          mute_toggle: "\u0411\u0435\u0437 \u0437\u0432\u0443\u043A\u0430",
          mute_title: "\u0412\u043A\u043B. / \u0432\u044B\u043A\u043B. \u0437\u0432\u0443\u043A",
          muted_short: "\u0411\u0435\u0437 \u0437\u0432.",
          toggle_top: "\u041F\u043E\u0432\u0435\u0440\u0445 \u0432\u0441\u0435\u0445 \u043E\u043A\u043E\u043D",
          toggle_yield_fullscreen: "\u0423\u0441\u0442\u0443\u043F\u0430\u0442\u044C \u043F\u043E\u043B\u043D\u043E\u044D\u043A\u0440\u0430\u043D\u043D\u044B\u043C \u043E\u043A\u043D\u0430\u043C",
          toggle_autostart: "\u0410\u0432\u0442\u043E\u0437\u0430\u043F\u0443\u0441\u043A \u0441 \u0441\u0438\u0441\u0442\u0435\u043C\u043E\u0439",
          toggle_autostart_admin: "\u0410\u0432\u0442\u043E\u0437\u0430\u043F\u0443\u0441\u043A \u043E\u0442 \u0438\u043C\u0435\u043D\u0438 \u0430\u0434\u043C\u0438\u043D\u0430",
          toggle_autostart_admin_title: "\u0417\u0430\u043F\u0440\u043E\u0441\u0438\u0442 UAC \u043E\u0434\u0438\u043D \u0440\u0430\u0437 \u043F\u0440\u0438 \u0432\u043A\u043B\u044E\u0447\u0435\u043D\u0438\u0438, \u0437\u0430\u0442\u0435\u043C \u0437\u0430\u043F\u0443\u0441\u043A\u0430\u0435\u0442\u0441\u044F \u0441 \u043F\u0440\u0430\u0432\u0430\u043C\u0438 \u0430\u0434\u043C\u0438\u043D\u0430 \u0431\u0435\u0437 \u043E\u043A\u043E\u043D",
          pause_hotkey_label: "\u041A\u043B\u0430\u0432\u0438\u0448\u0430 \u043F\u0430\u0443\u0437\u044B",
          pause_hotkey_title: "\u041D\u0430\u0436\u043C\u0438\u0442\u0435 \u0438 \u0437\u0430\u0434\u0430\u0439\u0442\u0435 \u0441\u043E\u0447\u0435\u0442\u0430\u043D\u0438\u0435 (\u0433\u043B\u043E\u0431\u0430\u043B\u044C\u043D\u043E \u0441\u0442\u0430\u0432\u0438\u0442 \u043D\u0430 \u043F\u0430\u0443\u0437\u0443 \u0438 \u0441\u043A\u0440\u044B\u0432\u0430\u0435\u0442; \u043F\u043E\u0432\u0442\u043E\u0440\u043D\u043E\u0435 \u043D\u0430\u0436\u0430\u0442\u0438\u0435 \u0432\u043E\u0437\u0432\u0440\u0430\u0449\u0430\u0435\u0442; Esc \u2014 \u043E\u0442\u043C\u0435\u043D\u0430)",
          pause_hotkey_recording: "\u041D\u0430\u0436\u043C\u0438\u0442\u0435 \u043A\u043B\u0430\u0432\u0438\u0448\u0438\u2026",
          pause_hotkey_unset: "\u041D\u0435 \u0437\u0430\u0434\u0430\u043D\u043E",
          pause_hotkey_clear: "\u041E\u0447\u0438\u0441\u0442\u0438\u0442\u044C \u0441\u043E\u0447\u0435\u0442\u0430\u043D\u0438\u0435",
          pause_hotkey_conflict: "\u26A0 \u0421\u043E\u0447\u0435\u0442\u0430\u043D\u0438\u0435 \u0437\u0430\u043D\u044F\u0442\u043E \u0434\u0440\u0443\u0433\u043E\u0439 \u043F\u0440\u043E\u0433\u0440\u0430\u043C\u043C\u043E\u0439, \u0432\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u0434\u0440\u0443\u0433\u043E\u0435",
          kb_label: "\u041A\u043B\u0430\u0432\u0438\u0430\u0442\u0443\u0440\u0430 \u0438 \u0440\u0430\u043A\u0443\u0440\u0441",
          kb_65: "65% \u041A\u043E\u043C\u043F\u0430\u043A\u0442",
          kb_98: "98 \u041A\u043E\u043C\u043F\u0430\u043A\u0442",
          kb_108: "108 \u041F\u043E\u043B\u043D\u0430\u044F",
          kb_macbook: "MacBook",
          kb_finish: "\u0426\u0432\u0435\u0442 MacBook",
          kb_black: "\u0427\u0451\u0440\u043D\u044B\u0439",
          kb_white: "\u0411\u0435\u043B\u044B\u0439",
          pointer: "\u0423\u0441\u0442\u0440\u043E\u0439\u0441\u0442\u0432\u043E \u0432\u0432\u043E\u0434\u0430",
          mouse: "\u041C\u044B\u0448\u044C",
          trackpad: "\u0422\u0440\u0435\u043A\u043F\u0430\u0434",
          pad_unavailable: "\u041A\u0430\u0441\u0430\u043D\u0438\u044F \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u043D\u044B. \u041A\u043B\u0438\u043A\u0438 \u043F\u0440\u043E\u0434\u043E\u043B\u0436\u0430\u044E\u0442 \u0440\u0430\u0431\u043E\u0442\u0430\u0442\u044C.",
          kb_cat: "\u041A \u043A\u043E\u0442\u0443",
          kb_viewer: "\u041A \u0437\u0440\u0438\u0442\u0435\u043B\u044E",
          tail_label: "\u041D\u0430\u0436\u0430\u0442\u0438\u0435 \u0445\u0432\u043E\u0441\u0442\u043E\u043C",
          tail_smart: "\u0423\u043C\u043D\u044B\u0439",
          tail_custom: "\u0421\u0432\u043E\u0438",
          tail_edge: "\u041A\u0440\u0430\u0439",
          tail_off: "\u0412\u044B\u043A\u043B",
          tail_badge_smart: "3-\u044F \u043B\u0430\u043F\u043A\u0430",
          tail_badge_custom: "\u0412\u044B\u0431\u0440\u0430\u043D\u043D\u044B\u0435",
          tail_badge_edge: "\u041F\u0440\u0430\u0432\u044B\u0439 \u043A\u0440\u0430\u0439",
          tail_badge_off: "\u0422\u043E\u043B\u044C\u043A\u043E \u0432\u0437\u043C\u0430\u0445",
          tail_pick_btn: "\u{1F43E} \u0412\u044B\u0431\u0440\u0430\u0442\u044C \u043A\u043B\u0430\u0432\u0438\u0448\u0438 \u0434\u043B\u044F \u0445\u0432\u043E\u0441\u0442\u0430",
          tail_keys_count: "{count} \u043A\u043B\u0430\u0432.",
          scale_label: "\u041C\u0430\u0441\u0448\u0442\u0430\u0431",
          scale_reset_title: "\u041D\u0430\u0436\u043C\u0438\u0442\u0435 \u0434\u043B\u044F \u0441\u0431\u0440\u043E\u0441\u0430 \u043D\u0430 100%",
          opacity_label: "\u041F\u0440\u043E\u0437\u0440\u0430\u0447\u043D\u043E\u0441\u0442\u044C",
          opacity_reset_title: "\u041D\u0430\u0436\u043C\u0438\u0442\u0435 \u0434\u043B\u044F \u0441\u0431\u0440\u043E\u0441\u0430 \u043D\u0430 100%",
          perf_lang_label: "\u041B\u0438\u043C\u0438\u0442 FPS \u0438 \u044F\u0437\u044B\u043A",
          fps_auto: "\u0410\u0432\u0442\u043E",
          fps_60: "60 FPS",
          fps_eco: "30 FPS",
          fps_auto_title: "60 FPS \u043E\u0431\u044B\u0447\u043D\u043E; \u0430\u0432\u0442\u043E-\u044D\u043A\u043E 30 FPS \u0432 \u0438\u0433\u0440\u0430\u0445 \u0438 CAD/3D-\u043F\u0440\u0438\u043B\u043E\u0436\u0435\u043D\u0438\u044F\u0445",
          fps_60_title: "\u0412\u0441\u0435\u0433\u0434\u0430 60 FPS (\u0431\u0435\u0437 \u0430\u0432\u0442\u043E-\u0441\u043D\u0438\u0436\u0435\u043D\u0438\u044F \u0432 \u0438\u0433\u0440\u0430\u0445 \u0438 CAD)",
          fps_eco_title: "\u0412\u0441\u0435\u0433\u0434\u0430 30 FPS (\u044D\u043A\u043E\u043D\u043E\u043C\u0438\u044F CPU/GPU)",
          lang_auto: "\u0410\u0432\u0442\u043E",
          toggle_obs: "\u041F\u0440\u043E\u0437\u0440\u0430\u0447\u043D\u044B\u0439 \u0438\u0441\u0442\u043E\u0447\u043D\u0438\u043A OBS",
          copy_obs: "\u041A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u0442\u044C URL \u0434\u043B\u044F OBS",
          obs_hint: "\u0411\u0435\u0437 \u0445\u0440\u043E\u043C\u0430\u043A\u0435\u044F",
          obs_hide_pet: "\u0422\u043E\u043B\u044C\u043A\u043E OBS (\u0441\u043A\u0440\u044B\u0442\u044C \u043D\u0430 \u044D\u043A\u0440\u0430\u043D\u0435)",
          obs_eye_anchor_label: "\u041F\u043E\u0437\u0438\u0446\u0438\u044F",
          obs_eye_anchor_title: "\u041D\u0430\u0441\u0442\u0440\u043E\u0439\u0442\u0435 \u043E\u043F\u043E\u0440\u043D\u0443\u044E \u0442\u043E\u0447\u043A\u0443 \u0432\u0437\u0433\u043B\u044F\u0434\u0430 \u043F\u043E\u0434 \u0440\u0430\u0441\u043F\u043E\u043B\u043E\u0436\u0435\u043D\u0438\u0435 \u043A\u043E\u0442\u0430 \u0432 \u0441\u0446\u0435\u043D\u0435 OBS / Live (\u0438\u043B\u0438 ?anchor=bottom-left)",
          obs_eye_anchor_center: "\u041F\u043E \u0446\u0435\u043D\u0442\u0440\u0443",
          obs_eye_anchor_bottom_left: "\u0421\u043B\u0435\u0432\u0430 \u0432\u043D\u0438\u0437\u0443",
          obs_eye_anchor_bottom_right: "\u0421\u043F\u0440\u0430\u0432\u0430 \u0432\u043D\u0438\u0437\u0443",
          obs_eye_anchor_top_left: "\u0421\u043B\u0435\u0432\u0430 \u0432\u0432\u0435\u0440\u0445\u0443",
          obs_eye_anchor_top_right: "\u0421\u043F\u0440\u0430\u0432\u0430 \u0432\u0432\u0435\u0440\u0445\u0443",
          obs_eye_anchor_left: "\u0421\u043B\u0435\u0432\u0430",
          obs_eye_anchor_right: "\u0421\u043F\u0440\u0430\u0432\u0430",
          section_live: "\u041E\u043A\u043D\u043E \u0437\u0430\u0445\u0432\u0430\u0442\u0430 Live",
          live_chroma_label: "\u0425\u0440\u043E\u043C\u0430\u043A\u0435\u0439",
          live_chroma_blue: "\u0421\u0438\u043D\u0438\u0439",
          live_chroma_green: "\u0417\u0435\u043B\u0451\u043D\u044B\u0439",
          live_chroma_magenta: "\u0420\u043E\u0437\u043E\u0432\u044B\u0439",
          live_hide_pet: "\u0422\u043E\u043B\u044C\u043A\u043E Live (\u0441\u043A\u0440\u044B\u0442\u044C \u043A\u043E\u0442\u0430)",
          live_guide_hint: '\u0417\u0430\u0445\u0432\u0430\u0442 \u043E\u043A\u043D\u0430 "DadaKitty Live" \u2192 \u0425\u0440\u043E\u043C\u0430\u043A\u0435\u0439',
          toggle_mcp: "\u0412\u043A\u043B\u044E\u0447\u0438\u0442\u044C MCP-\u0441\u0435\u0440\u0432\u0435\u0440",
          copy_mcp: "\u041A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u0442\u044C \u043A\u043E\u043D\u0444\u0438\u0433 MCP",
          mcp_hint: "\u0418\u0418-\u043F\u0438\u0442\u043E\u043C\u0446\u044B",
          copy_hooks: "\u0421\u0438\u043D\u0445\u0440. \u0441\u0442\u0430\u0442\u0443\u0441 \u0418\u0418",
          hooks_hint: "\u0418\u0418-\u043A\u043E\u043C\u043F\u0430\u043D\u044C\u043E\u043D",
          mcp_guide_hint: "\u041E\u0442\u043F\u0440\u0430\u0432\u044C\u0442\u0435 \u043F\u0440\u043E\u043C\u043F\u0442 \u0418\u0418 \u2014 \u043A\u043E\u0442 \u043F\u043E\u043A\u0430\u0436\u0435\u0442 \u0441\u0442\u0430\u0442\u0443\u0441 \u0437\u0430\u0434\u0430\u0447 \u0438 \u0443\u0432\u0435\u0434\u043E\u043C\u043B\u0435\u043D\u0438\u044F",
          copied_hint: "\u0421\u043A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u043D\u043E \u2713",
          created_hint: "\u0421\u043E\u0437\u0434\u0430\u043D\u043E \u2713",
          desktop_shortcut: "\u0421\u043E\u0437\u0434\u0430\u0442\u044C \u044F\u0440\u043B\u044B\u043A \u043D\u0430 \u0440\u0430\u0431\u043E\u0447\u0435\u043C \u0441\u0442\u043E\u043B\u0435",
          reset_pos: "\u0412\u0435\u0440\u043D\u0443\u0442\u044C \u0432 \u043F\u0440\u0430\u0432\u044B\u0439 \u043D\u0438\u0436\u043D\u0438\u0439 \u0443\u0433\u043E\u043B",
          check_update: "\u041F\u0440\u043E\u0432\u0435\u0440\u0438\u0442\u044C \u043E\u0431\u043D\u043E\u0432\u043B\u0435\u043D\u0438\u044F v{ver}",
          update_ready: "\u041E\u0431\u043D\u043E\u0432\u0438\u0442\u044C v{ver}",
          checking_short: "\u041F\u0440\u043E\u0432\u0435\u0440\u043A\u0430...",
          quit: "\u0412\u044B\u0445\u043E\u0434",
          section_treat: "\u041B\u0430\u043A\u043E\u043C\u0441\u0442\u0432\u043E",
          treat_feed_btn: "\u{1F41F} \u041F\u043E\u043A\u043E\u0440\u043C\u0438\u0442\u044C \u043B\u0430\u043A\u043E\u043C\u0441\u0442\u0432\u043E\u043C",
          treat_feeding_btn: "\u270B \u041A\u043E\u0440\u043C\u0438\u043C \u0441\u0435\u0439\u0447\u0430\u0441",
          treat_fed_count: "\u0421\u044A\u0435\u0434\u0435\u043D\u043E: {count}",
          treat_flavor_tuna: "\u0422\u0443\u043D\u0435\u0446",
          treat_flavor_chicken: "\u041A\u0443\u0440\u0438\u0446\u0430",
          treat_flavor_salmon: "\u041B\u043E\u0441\u043E\u0441\u044C",
          treat_flavor_bonito: "\u0411\u043E\u043D\u0438\u0442\u043E",
          nametag_short: "\u0416\u0435\u0442\u043E\u043D",
          nametag_placeholder: "\u0418\u043C\u044F \u043A\u043E\u0442\u0438\u043A\u0430\u2026",
          nametag_clear_title: "\u041E\u0447\u0438\u0441\u0442\u0438\u0442\u044C \u0438\u043C\u044F",
          nametag_material_short: "\u041E\u0442\u0434\u0435\u043B\u043A\u0430",
          pet_hidden_banner: "\u041A\u043E\u0442 \u0441\u043A\u0440\u044B\u0442",
          pet_paused_banner: "\u041F\u0430\u0443\u0437\u0430 \u0438 \u0441\u043A\u0440\u044B\u0442",
          show_pet_btn: "\u041F\u043E\u043A\u0430\u0437\u0430\u0442\u044C",
          resume_pet_btn: "\u0412\u043E\u0437\u043E\u0431\u043D\u043E\u0432\u0438\u0442\u044C",
          toggle_pet_visible: "\u041F\u043E\u043A\u0430\u0437\u044B\u0432\u0430\u0442\u044C \u043A\u043E\u0442\u0430 \u043D\u0430 \u044D\u043A\u0440\u0430\u043D\u0435",
          toggle_pause_guard: "\u041F\u0430\u0443\u0437\u0430 \u043F\u0435\u0440\u0435\u0445\u0432\u0430\u0442\u0430 \u0438 \u0441\u043A\u0440\u044B\u0442\u044C",
          display_short: "\u041C\u043E\u043D\u0438\u0442\u043E\u0440",
          display_free: "\u0421\u0432\u043E\u0431\u043E\u0434\u043D\u043E",
          display_primary: "\u041E\u0441\u043D\u043E\u0432\u043D\u043E\u0439",
          display_nth: "\u041C\u043E\u043D\u0438\u0442\u043E\u0440 {n}",
          tagmat_silver: "\u041C\u0430\u0442\u043E\u0432\u043E\u0435 \u0441\u0435\u0440\u0435\u0431\u0440\u043E",
          tagmat_gold: "\u0417\u043E\u043B\u043E\u0442\u043E \u0448\u0430\u043C\u043F\u0430\u043D\u044C",
          tagmat_rose: "\u0420\u043E\u0437\u043E\u0432\u043E\u0435 \u0437\u043E\u043B\u043E\u0442\u043E",
          tagmat_cobalt: "\u041A\u043E\u0431\u0430\u043B\u044C\u0442\u043E\u0432\u044B\u0439 \u0441\u0438\u043D\u0438\u0439",
          tagmat_obsidian: "\u041E\u0431\u0441\u0438\u0434\u0438\u0430\u043D",
          tagmat_cream: "\u041A\u0440\u0435\u043C\u043E\u0432\u0430\u044F \u044D\u043C\u0430\u043B\u044C",
          tagmat_crimson: "\u0410\u043B\u0430\u044F \u044D\u043C\u0430\u043B\u044C",
          crown_label: "\u0417\u043E\u043B\u043E\u0442\u0430\u044F \u043A\u043E\u0440\u043E\u043D\u0430",
          gold_rod_label: "\u2728 \u0417\u043E\u043B\u043E\u0442\u0430\u044F \u0443\u0434\u043E\u0447\u043A\u0430",
          gold_rod_tip: "\u0423\u0432\u0435\u043B\u0438\u0447\u0435\u043D\u043D\u0430\u044F \u0448\u043A\u0430\u043B\u0430 \u043B\u043E\u0432\u043B\u0438 \u0434\u043B\u044F \u043B\u0451\u0433\u043A\u043E\u0439 \u0440\u044B\u0431\u0430\u043B\u043A\u0438",
          dafeiyu_fishing_note: "\u{1F433} BigFish \u043F\u043E\u0434\u0434\u0435\u0440\u0436\u0438\u0432\u0430\u0435\u0442 2D-\u0440\u044B\u0431\u0430\u043B\u043A\u0443 (\u043B\u0430\u043A\u043E\u043C\u0441\u0442\u0432\u0430 \u0442\u043E\u043B\u044C\u043A\u043E \u0434\u043B\u044F \u043A\u043E\u0442\u043E\u0432)",
          dafeiyu_fishing_note_crown: "\u{1F433} BigFish \u043F\u043E\u0434\u0434\u0435\u0440\u0436\u0438\u0432\u0430\u0435\u0442 2D-\u0440\u044B\u0431\u0430\u043B\u043A\u0443 \u0438 \u0417\u043E\u043B\u043E\u0442\u0443\u044E \u043A\u043E\u0440\u043E\u043D\u0443 (\u043B\u0430\u043A\u043E\u043C\u0441\u0442\u0432\u0430 \u0442\u043E\u043B\u044C\u043A\u043E \u0434\u043B\u044F \u043A\u043E\u0442\u043E\u0432)",
          section_fishing: "\u{1F3A3} \u0420\u044B\u0431\u0430\u043B\u043A\u0430",
          fishing_casts_unlimited: "\u221E \u0411\u0435\u0437\u043B\u0438\u043C\u0438\u0442",
          fishing_casts_left: "\u041E\u0441\u0442. {count}",
          fishing_typing_toggle: "\u2328\uFE0F {keys} \u043A\u043B. = 1 \u0437\u0430\u0431\u0440\u043E\u0441",
          fishing_typing_progress: "\u041A\u043B\u0430\u0432\u0438\u0448\u0438 {progress} / {total}",
          fishing_typing_privacy: "\u0411\u0435\u0437 \u043F\u0430\u0440\u043E\u043B\u0435\u0439",
          fishing_start_btn: "\u{1F3A3} \u041D\u0430\u0447\u0430\u0442\u044C \u0440\u044B\u0431\u0430\u043B\u043A\u0443",
          fishing_stop_btn: "\u23F9\uFE0F \u0412\u044B\u0439\u0442\u0438 \u0441 \u0440\u044B\u0431\u0430\u043B\u043A\u0438",
          fishing_play_mode: "\u0420\u0435\u0436\u0438\u043C",
          fishing_play_companion: "\u{1F43E} \u0410\u0432\u0442\u043E",
          fishing_play_manual: "\u{1F3A3} \u0412\u0440\u0443\u0447\u043D\u0443\u044E",
          fishing_reel_mode: "\u041A\u0430\u0442\u0443\u0448\u043A\u0430",
          fishing_reel_bar: "\u{1F3A3} \u0428\u043A\u0430\u043B\u0430",
          fishing_reel_wheel: "\u{1F5B1}\uFE0F \u041A\u043E\u043B\u0435\u0441\u043E",
          fishing_dex_drumstick: "\u{1F357} \u041D\u043E\u0436\u043A\u0430 \xD7{count}",
          fishing_dex_salmon: "\u{1F363} \u041B\u043E\u0441\u043E\u0441\u044C \xD7{count}",
          fishing_dex_lobster: "\u{1F99E} \u041B\u043E\u0431\u0441\u0442\u0435\u0440 \xD7{count}",
          fishing_dex_crown_rod: "\u{1F451} \u041A\u043E\u0440\u043E\u043D\u0430 \xB7 \u0423\u0434\u043E\u0447\u043A\u0430",
          fishing_dex_crown_owned: "\u{1F451} \u041F\u043E\u043B\u0443\u0447\u0435\u043D\u043E",
          fishing_dex_crown_rod_tip: "\u0417\u043E\u043B\u043E\u0442\u0430\u044F \u0443\u0434\u043E\u0447\u043A\u0430 \u043E\u0442\u043A\u0440\u044B\u0442\u0430: \u0443\u0432\u0435\u043B\u0438\u0447\u0435\u043D\u043D\u0430\u044F \u0448\u043A\u0430\u043B\u0430 \u0434\u043B\u044F \u043B\u0451\u0433\u043A\u043E\u0439 \u0440\u044B\u0431\u0430\u043B\u043A\u0438!",
          section_treat_feed: "\u{1F356} \u0423\u0433\u043E\u0441\u0442\u0438\u0442\u044C",
          treat_flavor_lobster: "\u041B\u043E\u0431\u0441\u0442\u0435\u0440",
          treat_feed_action: "\u{1F356} \u041F\u043E\u043A\u043E\u0440\u043C\u0438\u0442\u044C",
          treat_feed_empty: "\u041D\u0435\u0442 \u043B\u0430\u043A\u043E\u043C\u0441\u0442\u0432 \xB7 \u041D\u0430 \u0440\u044B\u0431\u0430\u043B\u043A\u0443",
          section_audio: "\u0417\u0432\u0443\u043A \u0438 \u044D\u0444\u0444\u0435\u043A\u0442\u044B",
          section_companion_privacy: "\u041A\u043E\u043C\u043F\u0430\u043D\u044C\u043E\u043D \u0438 \u0437\u0430\u0449\u0438\u0442\u0430",
          summary_privacy_on: "\u0417\u0430\u0449\u0438\u0442\u0430 \u0432\u043A\u043B.",
          summary_privacy_off: "\u0417\u0430\u0449\u0438\u0442\u0430 \u0432\u044B\u043A\u043B.",
          section_display: "\u041E\u043A\u043D\u043E \u0438 \u044D\u043A\u0440\u0430\u043D",
          section_startup: "\u0417\u0430\u043F\u0443\u0441\u043A \u0438 \u0430\u043D\u0442\u0438\u0447\u0438\u0442",
          summary_startup_paused: "\u041D\u0430 \u043F\u0430\u0443\u0437\u0435",
          summary_startup_admin: "\u0410\u0432\u0442\u043E (\u0410\u0434\u043C\u0438\u043D)",
          summary_startup_auto: "\u0410\u0432\u0442\u043E\u0437\u0430\u043F\u0443\u0441\u043A",
          summary_startup_manual: "\u0412\u0440\u0443\u0447\u043D\u0443\u044E",
          update_retry: "\u26A0 \u041F\u043E\u0432\u0442\u043E\u0440\u0438\u0442\u044C",
          author_label: "\u0410\u0432\u0442\u043E\u0440: \u8001\u9646\u8BF4",
          switch_animation_toggle: "\u0421\u043C\u0435\u043D\u0430 \u043F\u0435\u0440\u0441\u043E\u043D\u0430\u0436\u0430",
          emotion_ears: "\u0423\u0448\u0438",
          emotion_paws: "\u041B\u0430\u043F\u044B",
          emotion_belly: "\u0416\u0438\u0432\u043E\u0442"
        },
        privacy: {
          keys_hidden: "\u{1F512} \u0412\u0432\u043E\u0434 \u043F\u0430\u0440\u043E\u043B\u044F \xB7 \u043A\u043B\u0430\u0432\u0438\u0448\u0438 \u0441\u043A\u0440\u044B\u0442\u044B",
          keys_hidden_dafeiyu: "\u{1F512} \u041D\u0438\u0447\u0435\u0433\u043E \u043D\u0435 \u0432\u0438\u0436\u0443 \xB7 \u043A\u043B\u0430\u0432\u0438\u0448\u0438 \u0441\u043A\u0440\u044B\u0442\u044B"
        },
        breeds: {
          black: "\u0427\u0451\u0440\u043D\u044B\u0439 \u043A\u043E\u0442",
          ragdoll: "\u0420\u044D\u0433\u0434\u043E\u043B\u043B",
          "orange-tabby": "\u0420\u044B\u0436\u0438\u0439 \u043A\u043E\u0442",
          calico: "\u0422\u0440\u0451\u0445\u0446\u0432\u0435\u0442\u043D\u0430\u044F",
          tuxedo: "\u041A\u043E\u0442-\u0441\u043C\u043E\u043A\u0438\u043D\u0433",
          siamese: "\u0421\u0438\u0430\u043C\u0441\u043A\u0438\u0439",
          dafeiyu: "\u{1F433} BigFish"
        },
        toast: {
          checking: "\u{1F50D} \u041F\u0440\u043E\u0432\u0435\u0440\u043A\u0430 \u043E\u0431\u043D\u043E\u0432\u043B\u0435\u043D\u0438\u0439...",
          available: "\u0414\u043E\u0441\u0442\u0443\u043F\u043D\u0430 \u043D\u043E\u0432\u0430\u044F \u0432\u0435\u0440\u0441\u0438\u044F v{ver}",
          up_to_date: "\u0423 \u0432\u0430\u0441 \u043F\u043E\u0441\u043B\u0435\u0434\u043D\u044F\u044F \u0432\u0435\u0440\u0441\u0438\u044F (v{ver})",
          btn_install: "\u041E\u0431\u043D\u043E\u0432\u0438\u0442\u044C",
          btn_open: "\u041E\u0442\u043A\u0440\u044B\u0442\u044C \u0440\u0435\u043B\u0438\u0437",
          btn_unlock: "\u0420\u0430\u0437\u0431\u043B\u043E\u043A.",
          locked_windows: "\u0421\u043A\u0432\u043E\u0437\u043D\u043E\u0439 \u043A\u043B\u0438\u043A \xB7 \u0443\u0434\u0435\u0440\u0436\u0438\u0432\u0430\u0439\u0442\u0435 Alt \u0438\u043B\u0438 \u043D\u0430\u0436\u043C\u0438\u0442\u0435 \u0420\u0430\u0437\u0431\u043B\u043E\u043A.",
          locked_macos: "\u0421\u043A\u0432\u043E\u0437\u043D\u043E\u0439 \u043A\u043B\u0438\u043A \xB7 \u0443\u0434\u0435\u0440\u0436\u0438\u0432\u0430\u0439\u0442\u0435 Option \u0438\u043B\u0438 \u043D\u0430\u0436\u043C\u0438\u0442\u0435 \u0420\u0430\u0437\u0431\u043B\u043E\u043A.",
          unlocked: "\u0421\u043A\u0432\u043E\u0437\u043D\u043E\u0439 \u043A\u043B\u0438\u043A \u043E\u0442\u043A\u043B\u044E\u0447\u0451\u043D",
          tail_picker_hint: "\u{1F43E} \u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u043A\u043B\u0430\u0432\u0438\u0448\u0438 \u0434\u043B\u044F \u0445\u0432\u043E\u0441\u0442\u0430 (\u0432\u044B\u0431\u0440\u0430\u043D\u043E: {count})",
          tail_picker_clear: "\u041E\u0447\u0438\u0441\u0442\u0438\u0442\u044C",
          tail_picker_done: "\u0413\u043E\u0442\u043E\u0432\u043E",
          btn_admin: "\u041E\u0442 \u0430\u0434\u043C\u0438\u043D\u0430",
          game_admin_hint: "\u0418\u0433\u0440\u0430 \u0437\u0430\u043F\u0443\u0449\u0435\u043D\u0430 \u043E\u0442 \u0430\u0434\u043C\u0438\u043D\u0430 \xB7 \u043F\u043E\u0432\u044B\u0441\u044C\u0442\u0435 \u043F\u0440\u0430\u0432\u0430 \u0434\u043B\u044F \u0441\u0438\u043D\u0445\u0440\u043E\u043D\u0438\u0437\u0430\u0446\u0438\u0438",
          wayland_input_hint: "\u0412 Wayland \u0434\u043B\u044F \u0433\u043B\u043E\u0431\u0430\u043B\u044C\u043D\u043E\u0433\u043E \u0432\u0432\u043E\u0434\u0430 \u043D\u0443\u0436\u043D\u0430 \u0433\u0440\u0443\u043F\u043F\u0430 input \u0438 \u043F\u043E\u0432\u0442\u043E\u0440\u043D\u044B\u0439 \u0432\u0445\u043E\u0434",
          wayland_copy_cmd: "\u041A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u0442\u044C",
          treat_hint_track: "\u0417\u0430\u0436\u043C\u0438\u0442\u0435 \u041B\u041A\u041C \u0443 \u043C\u043E\u0440\u0434\u043E\u0447\u043A\u0438 \xB7 \u041F\u041A\u041C/Esc \u2014 \u0443\u0431\u0440\u0430\u0442\u044C",
          treat_hint_licking: "\u0421 \u0443\u0434\u043E\u0432\u043E\u043B\u044C\u0441\u0442\u0432\u0438\u0435\u043C \u0441\u043B\u0438\u0437\u044B\u0432\u0430\u0435\u0442 {pct}% \u{1F60B}",
          treat_hint_impatient: "\u{1F4A2} \u0412\u044B\u0434\u0430\u0432\u043B\u0438\u0432\u0430\u0439! \u0417\u0430\u0436\u043C\u0438 \u041B\u041A\u041C",
          treat_hint_afterglow: "\u2728 \u0412\u0441\u0451 \u0441\u044A\u0435\u0434\u0435\u043D\u043E! \u041F\u043E\u043B\u043D\u044B\u0439 \u0432\u043E\u0441\u0442\u043E\u0440\u0433 \u{1F49B}"
        },
        tray: {
          tooltip: "DadaKitty",
          tooltip_admin: "DadaKitty (\u0410\u0434\u043C\u0438\u043D \xB7 \u0418\u0433\u0440\u043E\u0432\u043E\u0439 \u0440\u0435\u0436\u0438\u043C \u0433\u043E\u0442\u043E\u0432)",
          open_menu: "\u041E\u0442\u043A\u0440\u044B\u0442\u044C \u043F\u0430\u043D\u0435\u043B\u044C \u043D\u0430\u0441\u0442\u0440\u043E\u0435\u043A",
          toggle_show: "\u041F\u043E\u043A\u0430\u0437\u0430\u0442\u044C / \u0441\u043A\u0440\u044B\u0442\u044C DadaKitty",
          pause_guard: "\u041F\u0430\u0443\u0437\u0430 \u0438 \u0441\u043A\u0440\u044B\u0442\u0438\u0435 (\u0414\u043B\u044F \u0430\u043D\u0442\u0438\u0447\u0438\u0442\u0430)",
          admin_ready: "\u2713 \u0417\u0430\u043F\u0443\u0449\u0435\u043D\u043E \u043E\u0442 \u0438\u043C\u0435\u043D\u0438 \u0430\u0434\u043C\u0438\u043D\u0438\u0441\u0442\u0440\u0430\u0442\u043E\u0440\u0430",
          admin_restart: "\u041F\u0435\u0440\u0435\u0437\u0430\u043F\u0443\u0441\u043A \u043E\u0442 \u0438\u043C\u0435\u043D\u0438 \u0430\u0434\u043C\u0438\u043D\u0430 (\u0418\u0433\u0440\u044B)",
          click_through_windows: "\u0421\u043A\u0432\u043E\u0437\u043D\u043E\u0439 \u043A\u043B\u0438\u043A (\u0443\u0434\u0435\u0440\u0436\u0438\u0432\u0430\u0439\u0442\u0435 Alt \u0434\u043B\u044F \u0432\u0437\u0430\u0438\u043C\u043E\u0434\u0435\u0439\u0441\u0442\u0432\u0438\u044F)",
          click_through_macos: "\u0421\u043A\u0432\u043E\u0437\u043D\u043E\u0439 \u043A\u043B\u0438\u043A (\u0443\u0434\u0435\u0440\u0436\u0438\u0432\u0430\u0439\u0442\u0435 Option \u0434\u043B\u044F \u0432\u0437\u0430\u0438\u043C\u043E\u0434\u0435\u0439\u0441\u0442\u0432\u0438\u044F)",
          hover_fade_menu: "\u041F\u0440\u043E\u0437\u0440\u0430\u0447\u043D\u043E\u0441\u0442\u044C \u043F\u0440\u0438 \u043D\u0430\u0432\u0435\u0434\u0435\u043D\u0438\u0438",
          hover_fade_off: "\u0412\u044B\u043A\u043B (\u041F\u043E \u0443\u043C\u043E\u043B\u0447\u0430\u043D\u0438\u044E)",
          hover_fade_ctrl_windows: "\u0423\u0434\u0435\u0440\u0436\u0438\u0432\u0430\u0442\u044C Ctrl + \u043D\u0430\u0432\u0435\u0434\u0435\u043D\u0438\u0435",
          hover_fade_ctrl_macos: "\u0423\u0434\u0435\u0440\u0436\u0438\u0432\u0430\u0442\u044C \u2303 Control + \u043D\u0430\u0432\u0435\u0434\u0435\u043D\u0438\u0435",
          hover_fade_locked: "\u0410\u0432\u0442\u043E \u043F\u0440\u0438 \u0431\u043B\u043E\u043A\u0438\u0440\u043E\u0432\u043A\u0435 \u043A\u043B\u0438\u043A\u043E\u0432 (+ Ctrl)",
          privacy_guard: "\u0417\u0430\u043A\u0440\u044B\u0432\u0430\u0442\u044C \u0433\u043B\u0430\u0437\u0430 \u043F\u0440\u0438 \u0432\u0432\u043E\u0434\u0435 \u043F\u0430\u0440\u043E\u043B\u044F",
          key_bubbles: "\u0412\u0441\u043F\u043B\u044B\u0432\u0430\u044E\u0449\u0438\u0435 \u043A\u043B\u0430\u0432\u0438\u0448\u0438",
          sound_toggle: "\u041C\u0443\u0440\u043B\u044B\u043A\u0430\u043D\u044C\u0435 \u043F\u0440\u0438 \u043F\u043E\u0433\u043B\u0430\u0436\u0438\u0432\u0430\u043D\u0438\u0438",
          idle_purr_toggle: "\u041C\u0443\u0440\u043B\u044B\u043A\u0430\u043D\u044C\u0435 \u043F\u0440\u0438 \u0440\u0430\u0437\u043C\u0438\u043D\u0430\u043D\u0438\u0438 \u043B\u0430\u043F\u043A\u0430\u043C\u0438",
          typing_sound_toggle: "\u0417\u0432\u0443\u043A\u0438 \u043A\u043B\u0430\u0432\u0438\u0430\u0442\u0443\u0440\u044B \u0438 \u043C\u044B\u0448\u0438",
          switch_animation_toggle: "\u0421\u043C\u0435\u043D\u0430 \u043F\u0435\u0440\u0441\u043E\u043D\u0430\u0436\u0430",
          volume_menu: "\u0413\u0440\u043E\u043C\u043A\u043E\u0441\u0442\u044C \u0438 \u0431\u0435\u0437 \u0437\u0432\u0443\u043A\u0430",
          sound_muted: "\u041E\u0442\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u0432\u0441\u0435 \u0437\u0432\u0443\u043A\u0438",
          always_on_top: "\u041F\u043E\u0432\u0435\u0440\u0445 \u0432\u0441\u0435\u0445 \u043E\u043A\u043E\u043D",
          yield_on_fullscreen: "\u0410\u0432\u0442\u043E\u043C\u0430\u0442\u0438\u0447\u0435\u0441\u043A\u0438 \u0443\u0441\u0442\u0443\u043F\u0430\u0442\u044C \u043F\u043E\u043B\u043D\u043E\u044D\u043A\u0440\u0430\u043D\u043D\u044B\u043C \u0438\u0433\u0440\u0430\u043C/\u0432\u0438\u0434\u0435\u043E",
          autostart: "\u0410\u0432\u0442\u043E\u0437\u0430\u043F\u0443\u0441\u043A \u0441 \u0441\u0438\u0441\u0442\u0435\u043C\u043E\u0439",
          autostart_admin: "\u0410\u0432\u0442\u043E\u0437\u0430\u043F\u0443\u0441\u043A \u043E\u0442 \u0438\u043C\u0435\u043D\u0438 \u0430\u0434\u043C\u0438\u043D\u0430 (\u0411\u0435\u0437 UAC)",
          mcp_toggle: "\u0412\u043A\u043B\u044E\u0447\u0438\u0442\u044C MCP-\u0441\u0435\u0440\u0432\u0435\u0440",
          obs_menu: "\u041F\u0440\u043E\u0437\u0440\u0430\u0447\u043D\u044B\u0439 \u0438\u0441\u0442\u043E\u0447\u043D\u0438\u043A OBS",
          obs_toggle: "\u0412\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u0438\u0441\u0442\u043E\u0447\u043D\u0438\u043A OBS (127.0.0.1:{port})",
          obs_hide_pet: "\u0422\u043E\u043B\u044C\u043A\u043E OBS (\u0441\u043A\u0440\u044B\u0442\u044C \u043D\u0430 \u0440\u0430\u0431\u043E\u0447\u0435\u043C \u0441\u0442\u043E\u043B\u0435)",
          obs_open_browser: "\u041F\u0440\u0435\u0434\u043F\u0440\u043E\u0441\u043C\u043E\u0442\u0440 OBS \u0432 \u0431\u0440\u0430\u0443\u0437\u0435\u0440\u0435",
          live_capture_toggle: "\u041E\u0442\u043A\u0440\u044B\u0442\u044C \u043E\u043A\u043D\u043E \u0437\u0430\u0445\u0432\u0430\u0442\u0430 (DadaKitty Live)",
          live_hide_pet: "\u0422\u043E\u043B\u044C\u043A\u043E \u043E\u043A\u043D\u043E Live (\u0441\u043A\u0440\u044B\u0442\u044C \u043A\u043E\u0442\u0430)",
          obs_eye_anchor_menu: "\u041F\u043E\u0437\u0438\u0446\u0438\u044F \u0432\u0437\u0433\u043B\u044F\u0434\u0430 OBS / Live",
          breed_menu: "\u0412\u043D\u0435\u0448\u043D\u043E\u0441\u0442\u044C",
          breed_custom_menu: "\u0421\u0432\u043E\u0438 \u0441\u043A\u0438\u043D\u044B ({count})",
          breed_page: "\u0415\u0449\u0451 \u0441\u043A\u0438\u043D\u044B ({from}\u2013{to})",
          appearance_menu: "\u0412\u0438\u0434 \u0438 \u0432\u0437\u0430\u0438\u043C\u043E\u0434\u0435\u0439\u0441\u0442\u0432\u0438\u0435",
          scale_menu: "\u041C\u0430\u0441\u0448\u0442\u0430\u0431",
          scale_25: "25% (\u041A\u0440\u043E\u0448\u0435\u0447\u043D\u044B\u0439)",
          scale_50: "50% (\u041C\u0430\u043B\u0435\u043D\u044C\u043A\u0438\u0439)",
          scale_75: "75% (\u041A\u043E\u043C\u043F\u0430\u043A\u0442\u043D\u044B\u0439)",
          scale_100: "100% (\u041F\u043E \u0443\u043C\u043E\u043B\u0447\u0430\u043D\u0438\u044E)",
          scale_125: "125% (\u041A\u0440\u0443\u043F\u043D\u044B\u0439)",
          scale_150: "150% (\u041E\u0447\u0435\u043D\u044C \u043A\u0440\u0443\u043F\u043D\u044B\u0439)",
          kb_menu: "\u041A\u043B\u0430\u0432\u0438\u0430\u0442\u0443\u0440\u0430 \u0438 \u0440\u0430\u043A\u0443\u0440\u0441",
          kb_65: "\u041A\u043E\u043C\u043F\u0430\u043A\u0442\u043D\u0430\u044F \u043A\u043B\u0430\u0432\u0438\u0430\u0442\u0443\u0440\u0430 65%",
          kb_98: "\u041A\u043E\u043C\u043F\u0430\u043A\u0442\u043D\u0430\u044F 98 \u043A\u043B\u0430\u0432\u0438\u0448 (\u0441 Numpad)",
          kb_108: "\u041F\u043E\u043B\u043D\u043E\u0440\u0430\u0437\u043C\u0435\u0440\u043D\u0430\u044F 108 \u043A\u043B\u0430\u0432\u0438\u0448",
          kb_macbook: "\u041A\u043B\u0430\u0432\u0438\u0430\u0442\u0443\u0440\u0430 MacBook",
          kb_cat: "\u041B\u0438\u0446\u043E\u043C \u043A \u043A\u043E\u0442\u0443 (180\xB0 \u0435\u0441\u0442\u0435\u0441\u0442\u0432\u0435\u043D\u043D\u043E)",
          kb_viewer: "\u041B\u0438\u0446\u043E\u043C \u043A \u0437\u0440\u0438\u0442\u0435\u043B\u044E (\u0447\u0438\u0442\u0430\u0435\u043C\u044B\u0435 \u043A\u043B\u0430\u0432\u0438\u0448\u0438)",
          tail_menu: "\u041D\u0430\u0436\u0430\u0442\u0438\u0435 \u0445\u0432\u043E\u0441\u0442\u043E\u043C",
          tail_smart: "\u0423\u043C\u043D\u0430\u044F 3-\u044F \u043B\u0430\u043F\u043A\u0430",
          tail_custom: "\u0412\u044B\u0431\u0440\u0430\u043D\u043D\u044B\u0435 \u043A\u043B\u0430\u0432\u0438\u0448\u0438",
          tail_edge: "\u041A\u043B\u0430\u0432\u0438\u0448\u0438 \u0443 \u043F\u0440\u0430\u0432\u043E\u0433\u043E \u043A\u0440\u0430\u044F",
          tail_off: "\u0422\u043E\u043B\u044C\u043A\u043E \u0432\u0437\u043C\u0430\u0445 (\u0412\u044B\u043A\u043B)",
          tail_pick: "\u{1F43E} \u0412\u044B\u0431\u0440\u0430\u0442\u044C \u043A\u043B\u0430\u0432\u0438\u0448\u0438 \u0434\u043B\u044F \u0445\u0432\u043E\u0441\u0442\u0430\u2026",
          lang_menu: "\u042F\u0437\u044B\u043A",
          lang_auto: "\u041A\u0430\u043A \u0432 \u0441\u0438\u0441\u0442\u0435\u043C\u0435",
          fps_menu: "\u041E\u0433\u0440\u0430\u043D\u0438\u0447\u0435\u043D\u0438\u0435 FPS",
          fps_auto: "\u0410\u0432\u0442\u043E 60 FPS (\u042D\u043A\u043E \u0434\u043B\u044F \u0438\u0433\u0440/CAD \xB7 \u041F\u043E \u0443\u043C\u043E\u043B\u0447\u0430\u043D\u0438\u044E)",
          fps_60: "\u0412\u0441\u0435\u0433\u0434\u0430 60 FPS (\u0411\u0435\u0437 \u0430\u0432\u0442\u043E-\u044D\u043A\u043E)",
          fps_30: "\u042D\u043A\u043E 30 FPS (\u041C\u0435\u043D\u044C\u0448\u0435 CPU/GPU)",
          reset_pos: "\u0412\u0435\u0440\u043D\u0443\u0442\u044C \u0432 \u043F\u0440\u0430\u0432\u044B\u0439 \u043D\u0438\u0436\u043D\u0438\u0439 \u0443\u0433\u043E\u043B",
          desktop_shortcut: "\u0421\u043E\u0437\u0434\u0430\u0442\u044C \u044F\u0440\u043B\u044B\u043A \u043D\u0430 \u0440\u0430\u0431\u043E\u0447\u0435\u043C \u0441\u0442\u043E\u043B\u0435 (DadaKitty)",
          mac_input_menu: "\u041F\u0435\u0440\u0435\u0445\u0432\u0430\u0442 \u0432\u0432\u043E\u0434\u0430 \u0438 \u0440\u0430\u0437\u0440\u0435\u0448\u0435\u043D\u0438\u044F",
          mac_reset_perms: "\u0421\u0431\u0440\u043E\u0441\u0438\u0442\u044C \u0440\u0430\u0437\u0440\u0435\u0448\u0435\u043D\u0438\u044F \u0438 \u043F\u0435\u0440\u0435\u0430\u0432\u0442\u043E\u0440\u0438\u0437\u043E\u0432\u0430\u0442\u044C",
          mac_reconnect: "\u041F\u0435\u0440\u0435\u043F\u043E\u0434\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u0432\u0432\u043E\u0434 (\u0424\u0438\u043A\u0441 Karabiner)",
          mac_diag: "\u0414\u0438\u0430\u0433\u043D\u043E\u0441\u0442\u0438\u043A\u0430 \u0432\u0432\u043E\u0434\u0430 \u0438 \u0440\u0430\u0437\u0440\u0435\u0448\u0435\u043D\u0438\u0439",
          mac_open_listen: "\u041E\u0442\u043A\u0440\u044B\u0442\u044C \xAB\u041C\u043E\u043D\u0438\u0442\u043E\u0440\u0438\u043D\u0433 \u0432\u0432\u043E\u0434\u0430\xBB",
          mac_open_ax: "\u041E\u0442\u043A\u0440\u044B\u0442\u044C \xAB\u0423\u043D\u0438\u0432\u0435\u0440\u0441\u0430\u043B\u044C\u043D\u044B\u0439 \u0434\u043E\u0441\u0442\u0443\u043F\xBB",
          check_update: "\u041F\u0440\u043E\u0432\u0435\u0440\u0438\u0442\u044C \u043E\u0431\u043D\u043E\u0432\u043B\u0435\u043D\u0438\u044F (v{ver})",
          interact_menu: "\u041A\u043E\u043C\u043F\u0430\u043D\u044C\u043E\u043D",
          system_menu: "\u041D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0438",
          quit: "\u0412\u044B\u0439\u0442\u0438 \u0438\u0437 DadaKitty",
          feed_treat: "\u{1F41F} \u041F\u043E\u043A\u043E\u0440\u043C\u0438\u0442\u044C \u043B\u0430\u043A\u043E\u043C\u0441\u0442\u0432\u043E\u043C"
        },
        fishing: {
          catch_drumstick_name: "\u0425\u0440\u0443\u0441\u0442\u044F\u0449\u0430\u044F \u043D\u043E\u0436\u043A\u0430",
          catch_drumstick_short: "\u041D\u043E\u0436\u043A\u0430",
          catch_drumstick_callout: "\u{1F357} \u041F\u043E\u0439\u043C\u0430\u043D\u0430 \u0440\u0443\u043C\u044F\u043D\u0430\u044F \u043A\u0443\u0440\u0438\u043D\u0430\u044F \u043D\u043E\u0436\u043A\u0430!",
          catch_drumstick_desc: "\u0410\u043F\u043F\u0435\u0442\u0438\u0442\u043D\u0430\u044F \u043D\u043E\u0436\u043A\u0430 \u2014 \u0441\u0440\u0430\u0437\u0443 \u043F\u0440\u0435\u0432\u0440\u0430\u0449\u0430\u0435\u0442\u0441\u044F \u0432 \u043A\u0443\u0440\u0438\u043D\u043E\u0435 \u043B\u0430\u043A\u043E\u043C\u0441\u0442\u0432\u043E!",
          catch_salmon_name: "\u0421\u0432\u0435\u0436\u0438\u0439 \u043B\u043E\u0441\u043E\u0441\u044C",
          catch_salmon_short: "\u041B\u043E\u0441\u043E\u0441\u044C",
          catch_salmon_callout: "\u{1F363} \u041E\u0433\u043E! \u0428\u0443\u0441\u0442\u0440\u044B\u0439 \u0436\u0438\u0440\u043D\u044B\u0439 \u043B\u043E\u0441\u043E\u0441\u044C!",
          catch_salmon_desc: "\u0421\u0432\u0435\u0436\u0438\u0439 \u0434\u0438\u043A\u0438\u0439 \u043B\u043E\u0441\u043E\u0441\u044C \u2014 \u0441\u0440\u0430\u0437\u0443 \u043F\u0440\u0435\u0432\u0440\u0430\u0449\u0430\u0435\u0442\u0441\u044F \u0432 \u043B\u0430\u043A\u043E\u043C\u0441\u0442\u0432\u043E \u0441 \u043B\u043E\u0441\u043E\u0441\u0435\u043C!",
          catch_lobster_name: "\u041A\u043E\u0440\u043E\u043B\u0435\u0432\u0441\u043A\u0438\u0439 \u043B\u043E\u0431\u0441\u0442\u0435\u0440",
          catch_lobster_short: "\u041B\u043E\u0431\u0441\u0442\u0435\u0440",
          catch_lobster_callout: "\u{1F99E} \u0411\u0435\u0440\u0435\u0433\u0438 \u043F\u0430\u043B\u044C\u0446\u044B!! \u041A\u043E\u0440\u043E\u043B\u0435\u0432\u0441\u043A\u0438\u0439 \u043B\u043E\u0431\u0441\u0442\u0435\u0440!",
          catch_lobster_desc: "\u0420\u0435\u0434\u043A\u0438\u0439 \u043A\u0440\u0443\u043F\u043D\u044B\u0439 \u043B\u043E\u0431\u0441\u0442\u0435\u0440 \u2014 \u0441\u0440\u0430\u0437\u0443 \u043F\u0440\u0435\u0432\u0440\u0430\u0449\u0430\u0435\u0442\u0441\u044F \u0432 \u0434\u0435\u043B\u0438\u043A\u0430\u0442\u0435\u0441!",
          catch_crown_name: "\u0417\u0430\u0431\u044B\u0442\u0430\u044F \u0437\u043E\u043B\u043E\u0442\u0430\u044F \u043A\u043E\u0440\u043E\u043D\u0430",
          catch_crown_short: "\u0417\u043E\u043B\u043E\u0442\u0430\u044F \u043A\u043E\u0440\u043E\u043D\u0430",
          catch_crown_callout: "\u{1F451} \u0427\u0443\u0434\u043E!! \u041F\u043E\u0439\u043C\u0430\u043D\u0430 \u0417\u043E\u043B\u043E\u0442\u0430\u044F \u043A\u043E\u0440\u043E\u043D\u0430!",
          catch_crown_desc: "\u0417\u043E\u043B\u043E\u0442\u0430\u044F \u043A\u043E\u0440\u043E\u043D\u0430 \u0441\u043E \u0434\u043D\u0430 \u043F\u0440\u0443\u0434\u0430 \u2014 \u043C\u043E\u0436\u043D\u043E \u043D\u0430\u0434\u0435\u0442\u044C \u0438\u043B\u0438 \u0443\u0431\u0440\u0430\u0442\u044C \u0432 \u043B\u044E\u0431\u043E\u0439 \u043C\u043E\u043C\u0435\u043D\u0442!",
          rarity_common: "\u041E\u0431\u044B\u0447\u043D\u044B\u0439",
          rarity_uncommon: "\u041D\u0435\u043E\u0431\u044B\u0447\u043D\u044B\u0439",
          rarity_rare: "\u0420\u0435\u0434\u043A\u0438\u0439",
          rarity_epic: "\u042D\u043F\u0438\u0447\u0435\u0441\u043A\u0438\u0439",
          rarity_legendary: "\u041B\u0435\u0433\u0435\u043D\u0434\u0430\u0440\u043D\u044B\u0439",
          loot_treat: "\u041B\u0430\u043A\u043E\u043C\u0441\u0442\u0432\u043E ({flavor}) \xD71",
          loot_ticket: "\u0421\u0447\u0430\u0441\u0442\u043B\u0438\u0432\u044B\u0439 \u0431\u0438\u043B\u0435\u0442 (+1)",
          quality_silver: "\u2605 \u0421\u0435\u0440\u0435\u0431\u0440\u043E",
          quality_gold: "\u2605 \u0417\u043E\u043B\u043E\u0442\u043E",
          quality_iridium: "\u2605 \u0418\u0440\u0438\u0434\u0438\u0439",
          quality_fresh: "\u2606 \u0421\u0432\u0435\u0436\u0438\u0439",
          quality_legend: "\u{1F451} \u041B\u0435\u0433\u0435\u043D\u0434\u0430",
          toast_earned_cast: "\u2328\uFE0F {keys} \u043A\u043B.! +{count} \u0437\u0430\u0431\u0440\u043E\u0441",
          toast_earned_cast_short: "\u2328\uFE0F +{count} \u0437\u0430\u0431\u0440\u043E\u0441",
          toast_exchanged_treat: "\u2728 \u0421\u043E\u0437\u0434\u0430\u043D\u043E {icon} {flavor} \xD71",
          toast_lucky_buff: "\u2728 \u0423\u0434\u0430\u0447\u0430! \u0428\u0430\u043D\u0441 \u0440\u0435\u0434\u043A\u043E\u0433\u043E \u0443\u043B\u043E\u0432\u0430 \u043D\u0430 {count} \u0437\u0430\u0431\u0440\u043E\u0441\u0430",
          toast_crown_worn: "\u{1F451} \u0417\u043E\u043B\u043E\u0442\u0430\u044F \u043A\u043E\u0440\u043E\u043D\u0430 \u043D\u0430\u0434\u0435\u0442\u0430!",
          toast_crown_removed: "\u{1F392} \u0417\u043E\u043B\u043E\u0442\u0430\u044F \u043A\u043E\u0440\u043E\u043D\u0430 \u0441\u043D\u044F\u0442\u0430",
          toast_gold_rod_on: "\u2728 \u0417\u043E\u043B\u043E\u0442\u0430\u044F \u0443\u0434\u043E\u0447\u043A\u0430 \u0432\u044B\u0431\u0440\u0430\u043D\u0430!",
          toast_gold_rod_off: "\u{1F3A3} \u041E\u0431\u044B\u0447\u043D\u0430\u044F \u0443\u0434\u043E\u0447\u043A\u0430 \u0432\u044B\u0431\u0440\u0430\u043D\u0430",
          toast_crown_bite: "\u{1F451} \u0417\u043E\u043B\u043E\u0442\u043E\u0435 \u0441\u0438\u044F\u043D\u0438\u0435!! \u041F\u0435\u0440\u0435\u0445\u0432\u0430\u0442\u0438!",
          toast_max_cast: "\u2605 MAX \u0418\u0434\u0435\u0430\u043B\u044C\u043D\u044B\u0439 \u0437\u0430\u0431\u0440\u043E\u0441!",
          toast_reel_bar_start: "\u041A\u041B\u042E\u0401\u0422! \u0422\u044F\u043D\u0438!",
          toast_reel_wheel_start: "\u{1F5B1}\uFE0F \u0417\u0435\u043B\u0451\u043D\u044B\u0439! \u041A\u0440\u0443\u0442\u0438 \u043A\u043E\u043B\u0435\u0441\u043E!",
          toast_cat_auto: "\u041C\u044F\u0443! \u042F \u0441\u0430\u043C \u0432\u044B\u0442\u0430\u0449\u0443!",
          toast_cat_auto_crown: "\u041C\u044F\u0443!! \u0417\u043E\u043B\u043E\u0442\u043E\u0439 \u0431\u043B\u0435\u0441\u043A, \u044F \u043F\u043E\u0439\u043C\u0430\u044E!!",
          toast_jig: "\u041F\u043E\u043F\u043B\u0430\u0432\u043E\u043A \u043A\u0430\u0447\u043D\u0443\u043B\u0441\u044F ({cur}/{max})",
          toast_jig_idle: "\u0421\u043B\u0435\u0433\u043A\u0430 \u043A\u0430\u0447\u043D\u0443\u043B\u0438 \u043F\u043E\u043F\u043B\u0430\u0432\u043E\u043A~",
          toast_wheel_jig: "\u041F\u0440\u0438\u043C\u0430\u043D\u043A\u0430 \u0434\u0451\u0440\u043D\u0443\u043B\u0430\u0441\u044C ({cur}/{max})",
          toast_wheel_green: "\u{1F7E2} \u0417\u0435\u043B\u0451\u043D\u044B\u0439! \u041A\u0440\u0443\u0442\u0438 \u0431\u044B\u0441\u0442\u0440\u0435\u0435!",
          toast_chest_locked: "\u{1F381} \u0421\u0443\u043D\u0434\u0443\u043A \u043F\u043E\u0439\u043C\u0430\u043D!",
          toast_use_wheel: "\u041A\u0440\u0443\u0442\u0438 \u043A\u043E\u043B\u0435\u0441\u043E \u043C\u044B\u0448\u0438 \u0434\u043B\u044F \u043F\u043E\u0434\u043C\u043E\u0442\u043A\u0438~",
          toast_crown_first: "\u2728 +{casts} \u0437\u0430\u0431\u0440\u043E\u0441\u043E\u0432 \xB7 \u0417\u043E\u043B\u043E\u0442\u0430\u044F \u0443\u0434\u043E\u0447\u043A\u0430!",
          toast_crown_repeat: "\u{1F451} +{casts} \u0437\u0430\u0431\u0440\u043E\u0441\u043E\u0432!",
          notice_no_casts_typing: "\u2328\uFE0F \u041D\u0435\u0442 \u0437\u0430\u0431\u0440\u043E\u0441\u043E\u0432 \xB7 \u0415\u0449\u0451 {rem} \u043A\u043B. \u0434\u043E +1",
          notice_no_casts_hint: "\u{1F3A3} \u041D\u0435\u0442 \u0437\u0430\u0431\u0440\u043E\u0441\u043E\u0432 \xB7 \u0412\u043A\u043B\u044E\u0447\u0438 \xAB{keys} \u043A\u043B. = 1 \u0437\u0430\u0431\u0440\u043E\u0441\xBB \u0432 \u043C\u0435\u043D\u044E",
          escape_missed_bite: "\u0423\u043F\u0443\u0449\u0435\u043D\u0430 \u043F\u043E\u043A\u043B\u0451\u0432\u043A\u0430 \u2014 \u0440\u044B\u0431\u0430 \u0443\u043F\u043B\u044B\u043B\u0430!",
          escape_line_snap: "\u{1F4A5} \u041B\u0435\u0441\u043A\u0430 \u043B\u043E\u043F\u043D\u0443\u043B\u0430! \u041E\u0442\u043F\u0443\u0441\u043A\u0430\u0439 \u043D\u0430 \u043A\u0440\u0430\u0441\u043D\u043E\u043C~",
          escape_too_slow: "\u{1F4A6} \u0421\u043B\u0438\u0448\u043A\u043E\u043C \u043C\u0435\u0434\u043B\u0435\u043D\u043D\u043E \u2014 \u0440\u044B\u0431\u0430 \u0443\u0448\u043B\u0430",
          escape_fish_fled: "{fish} \u0441\u043E\u0440\u0432\u0430\u043B\u0430\u0441\u044C \u0438 \u0443\u043F\u043B\u044B\u043B\u0430!",
          escape_banner: "\u{1F4A6} \u0421\u043E\u0440\u0432\u0430\u043B\u043E\u0441\u044C \xB7 \u0420\u044B\u0431\u0430 \u0443\u043F\u043B\u044B\u043B\u0430",
          hud_charge_max: "\u2605 MAX! \u041E\u0442\u043F\u0443\u0441\u0442\u0438 \u0434\u043B\u044F \u0437\u0430\u0431\u0440\u043E\u0441\u0430",
          hud_charge_pct: "\u0421\u0438\u043B\u0430 {pct}%",
          hud_bite_wheel_crown: "\u{1F451} \u041A\u043E\u0440\u043E\u043D\u0430! \u041A\u0440\u0443\u0442\u0438 \u043A\u043E\u043B\u0435\u0441\u043E!",
          hud_bite_wheel: "\u{1F5B1}\uFE0F \u041A\u043E\u043B\u0435\u0441\u043E / \u041A\u043B\u0438\u043A \u2014 \u043F\u043E\u0434\u0441\u0435\u043A\u0430\u0439!",
          hud_bite_bar_crown: "\u{1F451} \u041A\u043E\u0440\u043E\u043D\u0430! \u041A\u043B\u0438\u043A \u2014 \u043F\u043E\u0434\u0441\u0435\u043A\u0430\u0439!",
          hud_bite_bar_companion: "\u041A\u043B\u0438\u043A / \u041F\u0440\u043E\u0431\u0435\u043B \u2014 \u043F\u0435\u0440\u0435\u0445\u0432\u0430\u0442\u0438\u0442\u044C!",
          hud_bite_bar_manual: "\u041A\u043B\u0438\u043A / \u041F\u0440\u043E\u0431\u0435\u043B \u2014 \u043F\u043E\u0434\u0441\u0435\u043A\u0430\u0439!",
          wheel_rush_crown: "\u{1F534} \u0422\u0435\u0447\u0435\u043D\u0438\u0435 \xB7 \u0421\u0442\u043E\u043F!",
          wheel_rush: "\u{1F534} \u0420\u044B\u0432\u043E\u043A \xB7 \u0421\u0442\u043E\u043F!",
          wheel_warn: "\u{1F7E1} \u0412\u043D\u0438\u043C\u0430\u043D\u0438\u0435 \xB7 \u041F\u0440\u0438\u0433\u043E\u0442\u043E\u0432\u044C\u0441\u044F",
          wheel_calm: "\u{1F7E2} \u0417\u0435\u043B\u0451\u043D\u044B\u0439 \xB7 \u041A\u0440\u0443\u0442\u0438 \u043A\u043E\u043B\u0435\u0441\u043E",
          wheel_tension: "\u041D\u0430\u0442\u044F\u0436. {pct}%",
          wheel_dist: "\u041E\u0441\u0442. {dist} \u043C",
          wheel_reel_pct: "\u041F\u043E\u0434\u043C\u043E\u0442\u043A\u0430 {pct}%",
          wheel_tip_release: "\u270B \u041E\u0442\u043F\u0443\u0441\u0442\u0438 \u043A\u043E\u043B\u0435\u0441\u043E",
          wheel_tip_scroll: "\u{1F5B1}\uFE0F \u041A\u0440\u0443\u0442\u0438 \u043A\u043E\u043B\u0435\u0441\u043E \u0431\u044B\u0441\u0442\u0440\u0435\u0435",
          wheel_controls: "\u041A\u043E\u043B\u0435\u0441\u043E / \u0421\u0442\u0440\u0435\u043B\u043A\u0438",
          bar_drag_title: "\u0423\u0434\u0435\u0440\u0436\u0438\u0432\u0430\u0439\u0442\u0435, \u0447\u0442\u043E\u0431\u044B \u043F\u0435\u0440\u0435\u0442\u0430\u0449\u0438\u0442\u044C \u043A\u043E\u0442\u0430 \u0438 \u043F\u0440\u0443\u0434",
          bar_casts_unlimited_title: "\u0411\u0435\u0437\u043B\u0438\u043C\u0438\u0442\u043D\u044B\u0435 \u0437\u0430\u0431\u0440\u043E\u0441\u044B (\u0442\u0435\u0441\u0442)",
          bar_casts_title: "\u0412\u043A\u043B\u044E\u0447\u0438\u0442\u0435 \u0441\u0447\u0451\u0442\u0447\u0438\u043A \u0432 \u043C\u0435\u043D\u044E: \u043A\u0430\u0436\u0434\u044B\u0435 {keys} \u043A\u043B\u0430\u0432\u0438\u0448 \u0434\u0430\u044E\u0442 +1 \u0437\u0430\u0431\u0440\u043E\u0441 (\u043F\u0430\u0443\u0437\u0430 \u0432 \u043F\u0430\u0440\u043E\u043B\u044F\u0445)",
          bar_exit: "\u2715 \u0412\u044B\u0445\u043E\u0434",
          bar_exit_title: "\u0412\u044B\u0439\u0442\u0438 \u0438\u0437 \u0440\u044B\u0431\u0430\u043B\u043A\u0438 (Esc)",
          test_picker_title: "\u0422\u0435\u0441\u0442: \u0437\u0430\u0434\u0430\u0442\u044C \u0441\u043B\u0435\u0434\u0443\u044E\u0449\u0438\u0439 \u0443\u043B\u043E\u0432",
          test_random: "\u{1F3B2} \u0421\u043B\u0443\u0447\u0430\u0439\u043D\u043E",
          test_random_btn: "\u{1F3AF} \u0421\u043B\u0443\u0447\u0430\u0439\u043D\u043E",
          test_item_drumstick: "\u{1F357} \u041D\u043E\u0436\u043A\u0430",
          test_item_salmon: "\u{1F363} \u041B\u043E\u0441\u043E\u0441\u044C",
          test_item_lobster: "\u{1F99E} \u041B\u043E\u0431\u0441\u0442\u0435\u0440",
          test_item_crown: "\u{1F451} \u041A\u043E\u0440\u043E\u043D\u0430",
          test_bite_title: "\u0422\u0435\u0441\u0442: \u043C\u0433\u043D\u043E\u0432\u0435\u043D\u043D\u0430\u044F \u043F\u043E\u043A\u043B\u0451\u0432\u043A\u0430",
          crown_choice_title: "\u{1F451} \u0417\u043E\u043B\u043E\u0442\u0430\u044F \u043A\u043E\u0440\u043E\u043D\u0430!",
          crown_choice_first: "\u{1F451} +{casts} \u0438 \u0417\u043E\u043B\u043E\u0442\u0430\u044F \u0443\u0434\u043E\u0447\u043A\u0430!",
          crown_choice_repeat: "\u{1F451} \u0417\u043E\u043B\u043E\u0442\u0430\u044F \u043A\u043E\u0440\u043E\u043D\u0430! +{casts}",
          crown_wear_now: "\u{1F451} \u041D\u0430\u0434\u0435\u0442\u044C",
          crown_keep_bag: "\u{1F392} \u041F\u043E\u0437\u0436\u0435"
        }
      };
    }
  });

  // ../../../projects/DadaKitty-src/locales/de-DE.json
  var require_de_DE = __commonJS({
    "../../../projects/DadaKitty-src/locales/de-DE.json"(exports, module) {
      module.exports = {
        _version: 1,
        meta: {
          name: "Deutsch",
          code: "de-DE"
        },
        menu: {
          header: "\u{1F408}\u200D\u2B1B DadaKitty",
          close_title: "Men\xFC schlie\xDFen (Esc)",
          tab_appearance: "\u{1F431} Katze & Stil",
          tab_system: "\u2699\uFE0F Tasten \xB7 OBS \xB7 Sys",
          tab_looks: "Aussehen",
          tab_interact: "Interaktion",
          tab_sys: "System",
          section_breed: "Charakter",
          breed_mcp_title: "Mit KI \xFCber MCP anpassbar",
          breed_collapse_title: "Charakterliste ein-/ausklappen",
          section_style: "Stil & Engine",
          render_mode_short: "Engine",
          render_3d_short: "3D",
          render_2d_short: "2D",
          collar_short: "Halsband",
          headphone_short: "Headset",
          headphone_auto_short: "Auto",
          headphone_on_short: "Immer",
          tablet_short: "Tablet",
          tablet_auto_short: "Auto",
          tablet_mouse_short: "Maus",
          tablet_on_short: "Immer",
          gamepad_short: "Gamepad",
          gamepad_auto_short: "Auto",
          gamepad_off_short: "Aus",
          gamepad_on_short: "Immer",
          section_keyboard: "Tastatur & Schwanz",
          section_kb_only: "Tastatur",
          section_peripherals_tail: "Ger\xE4te & Schwanz",
          section_toggle_title: "Ein-/ausklappen",
          kb_layout_short: "Layout",
          kb_orient_short: "Ansicht",
          kb_65_short: "65%",
          kb_98_short: "98",
          kb_108_short: "108",
          section_companion: "Begleiter",
          section_emotions: "Ausdr\xFCcke",
          emotions_obs_title: "Live synchronisiert mit Desktop, OBS & Live-Fenster",
          emotion_happy: "Froh",
          emotion_angry: "W\xFCtend",
          emotion_boop: "Stups",
          emotion_chin: "Kraulen",
          emotion_dizzy: "Schwind.",
          emotion_sleep: "Schlaf",
          toggle_emotion_hotkeys: "Hotkeys",
          obs_sync_hint: "Streicheln, Stupsen & Ausdrucks-Hotkeys werden mit OBS synchronisiert",
          toggle_lock_short: "Durchklick-Sperre",
          section_general: "Allgemein",
          fps_short: "FPS-Limit",
          lang_short: "Sprache",
          reset_pos_short: "Position",
          desktop_shortcut_short: "Verkn\xFCpf.",
          admin_restart: "Als Administrator neu starten (Spiele)",
          admin_ready: "\u2713 L\xE4uft als Administrator",
          admin_pill: "Admin",
          admin_pill_ready: "Admin \u2713",
          mac_input_diag: "Eingabe\xFCberwachung-Diagnose",
          wayland_input_hint: "Wayland Globale Eingabe (Befehl kopieren & neu anmelden)",
          section_mcp: "KI-Status & MCP",
          section_obs: "OBS-Quelle",
          copy_obs_short: "Quell-URL kopieren",
          breed_label: "Aussehen (MCP-anpassbar)",
          render_mode_label: "Grafik-Engine (3D / 2D)",
          render_3d: "\u2728 3D-Figur",
          render_3d_title: "Volumetrische Three.js 3D-Figur",
          render_2d: "\u{1F3A8} 2D-Klassik",
          render_2d_title: "Klassisches leichtes 2D-Canvas",
          collar_label: "3D-Halsband mit Gl\xF6ckchen",
          collar_none: "Aus",
          collar_red: "Rot",
          collar_blue: "Blau",
          collar_pink: "Rosa",
          collar_green: "Gr\xFCn",
          headphone_label: "Gaming-Headset",
          headphone_off: "Aus",
          headphone_auto: "\u{1F3AE} Auto",
          headphone_on: "\u{1F3A7} Immer",
          eye_gaze_short: "Blickrichtung",
          eye_gaze_screen: "Zentriert",
          eye_gaze_window: "Direkt",
          eye_gaze_screen_title: "Folgt dem Cursor relativ zur Bildschirmmitte ohne Augenrollen in Ecken; blickt bei Ann\xE4herung direkt her",
          eye_gaze_window_title: "Blickt vom Haustier direkt auf die echte Cursor-Position (klassisch, ideal mittig platziert)",
          toggle_privacy: "Augen bei Passw\xF6rtern schlie\xDFen",
          toggle_bubbles: "Schwebende Tastenblasen",
          toggle_lock_windows: "Durchklick-Sperre (Alt halten)",
          toggle_lock_macos: "Durchklick-Sperre (Option halten)",
          hover_fade_short: "Hover-Fade",
          hover_fade_off: "Aus",
          hover_fade_off_title: "Hover-Transparenz deaktivieren",
          hover_fade_ctrl_windows: "Strg",
          hover_fade_ctrl_macos: "\u2303",
          hover_fade_ctrl_title_windows: "Strg beim \xDCberfahren gedr\xFCckt halten f\xFCr Transparenz & tempor\xE4res Durchklicken; normale Klicks bleiben unver\xE4ndert",
          hover_fade_ctrl_title_macos: "\u2303 Control beim \xDCberfahren gedr\xFCckt halten f\xFCr Transparenz & tempor\xE4res Durchklicken; normale Klicks bleiben unver\xE4ndert",
          hover_fade_locked: "Gesperrt",
          hover_fade_locked_title_windows: "Automatisch transparent bei aktiver Klick-Sperre (Alt gedr\xFCckt halten zum Interagieren); Strg+Hover funktioniert auch entsperrt",
          hover_fade_locked_title_macos: "Automatisch transparent bei aktiver Klick-Sperre (Option gedr\xFCckt halten zum Interagieren); \u2303 Control+Hover funktioniert auch entsperrt",
          toggle_sound: "Schnurren beim Streicheln",
          toggle_idle_purr: "Schnurren beim Milchtritt",
          toggle_typing_sound: "Tipp- & Klickger\xE4usche",
          toggle_switch_animation: "Charakterwechsel",
          volume_label: "Lautst\xE4rke",
          volume_reset_title: "Klicken zum Zur\xFCcksetzen auf 100%",
          mute_toggle: "Stumm",
          mute_title: "Stumm ein / aus",
          muted_short: "Stumm",
          toggle_top: "Immer im Vordergrund",
          toggle_yield_fullscreen: "Bei Vollbild zur\xFCcktreten",
          toggle_autostart: "Mit System starten",
          toggle_autostart_admin: "Als Administrator starten",
          toggle_autostart_admin_title: "Einmalige UAC-Best\xE4tigung beim Aktivieren, danach stiller Admin-Autostart",
          pause_hotkey_label: "Pause-Hotkey",
          pause_hotkey_title: "Klicken & Tastenk\xFCrzel dr\xFCcken (pausiert & versteckt global; erneut zum Fortsetzen; Esc bricht ab)",
          pause_hotkey_recording: "Tasten dr\xFCcken\u2026",
          pause_hotkey_unset: "Nicht belegt",
          pause_hotkey_clear: "K\xFCrzel l\xF6schen",
          pause_hotkey_conflict: "\u26A0 K\xFCrzel bereits von anderer App belegt; bitte anderes w\xE4hlen",
          kb_label: "Tastaturlayout & Ansicht",
          kb_65: "65% Kompakt",
          kb_98: "98 Kompakt",
          kb_108: "108 Voll",
          kb_macbook: "MacBook",
          kb_finish: "MacBook-Farbe",
          kb_black: "Schwarz",
          kb_white: "Wei\xDF",
          pointer: "Zeigeger\xE4t",
          mouse: "Maus",
          trackpad: "Trackpad",
          pad_unavailable: "Touch-Position nicht verf\xFCgbar. Klicks bleiben aktiv.",
          kb_cat: "Katze",
          kb_viewer: "Zuschauer",
          tail_label: "Schwanz-Tasten",
          tail_smart: "Smart",
          tail_custom: "Eigene",
          tail_edge: "Rand",
          tail_off: "Aus",
          tail_badge_smart: "3. Pfote",
          tail_badge_custom: "Eigene Tasten",
          tail_badge_edge: "Rechter Rand",
          tail_badge_off: "Nur Wedeln",
          tail_pick_btn: "\u{1F43E} Tasten f\xFCr den Schwanz w\xE4hlen",
          tail_keys_count: "{count} Tasten",
          scale_label: "Gr\xF6\xDFe",
          scale_reset_title: "Klicken zum Zur\xFCcksetzen auf 100%",
          opacity_label: "Deckkraft",
          opacity_reset_title: "Klicken zum Zur\xFCcksetzen auf 100%",
          perf_lang_label: "FPS-Limit & Sprache",
          fps_auto: "Auto",
          fps_60: "60 FPS",
          fps_eco: "30 FPS",
          fps_auto_title: "Normal 60 FPS; automatisch 30 FPS Eco bei Spielen oder CAD/3D-Apps",
          fps_60_title: "Immer 60 FPS (keine automatische Drosselung bei Spielen oder CAD)",
          fps_eco_title: "Immer 30 FPS Energiesparmodus",
          lang_auto: "Automatisch",
          toggle_obs: "Transparente OBS-Quelle",
          copy_obs: "OBS-Quell-URL kopieren",
          obs_hint: "Ohne Chroma",
          obs_hide_pet: "Nur OBS (Desktop-Katze ausblenden)",
          obs_eye_anchor_label: "Blickanker",
          obs_eye_anchor_title: "Blickrichtung an die Position der Katze in der OBS-/Live-Szene anpassen (oder per ?anchor=bottom-left)",
          obs_eye_anchor_center: "Zentriert",
          obs_eye_anchor_bottom_left: "Unten links",
          obs_eye_anchor_bottom_right: "Unten rechts",
          obs_eye_anchor_top_left: "Oben links",
          obs_eye_anchor_top_right: "Oben rechts",
          obs_eye_anchor_left: "Links",
          obs_eye_anchor_right: "Rechts",
          section_live: "Live-Aufnahmefenster",
          live_chroma_label: "Chroma-Farbe",
          live_chroma_blue: "Blau",
          live_chroma_green: "Gr\xFCn",
          live_chroma_magenta: "Pink",
          live_hide_pet: "Nur Live (Desktop-Katze ausblenden)",
          live_guide_hint: 'Fensteraufnahme "DadaKitty Live" \u2192 Chroma Key',
          toggle_mcp: "MCP-Server aktivieren",
          copy_mcp: "MCP-Konfig kopieren",
          mcp_hint: "KI-Haustiere",
          copy_hooks: "KI-Status verkn\xFCpfen",
          hooks_hint: "KI-Begleiter",
          mcp_guide_hint: "Prompt an KI senden \u2013 deine Katze zeigt live Aufgabenstatus & Fertig-Hinweise",
          copied_hint: "Kopiert \u2713",
          created_hint: "Erstellt \u2713",
          desktop_shortcut: "Desktop-Verkn\xFCpfung erstellen",
          reset_pos: "Nach unten rechts zur\xFCcksetzen",
          check_update: "Update pr\xFCfen v{ver}",
          update_ready: "Update v{ver}",
          checking_short: "Pr\xFCfe...",
          quit: "Beenden",
          section_treat: "Katzen-Snack",
          treat_feed_btn: "\u{1F41F} Schleck-Snack f\xFCttern",
          treat_feeding_btn: "\u270B F\xFCttert gerade",
          treat_fed_count: "{count} gef\xFCttert",
          treat_flavor_tuna: "Thunfisch",
          treat_flavor_chicken: "Huhn",
          treat_flavor_salmon: "Lachs",
          treat_flavor_bonito: "Bonito",
          nametag_short: "Fisch-Marke",
          nametag_placeholder: "Katzenname\u2026",
          nametag_clear_title: "Namen l\xF6schen",
          nametag_material_short: "Material",
          pet_hidden_banner: "Katze ausgeblendet",
          pet_paused_banner: "Pausiert & verborgen",
          show_pet_btn: "Einblenden",
          resume_pet_btn: "Fortsetzen",
          toggle_pet_visible: "Desktop-Katze anzeigen",
          toggle_pause_guard: "Hooks pausieren & ausblenden",
          display_short: "Bildschirm",
          display_free: "Freie Position",
          display_primary: "Hauptbildschirm",
          display_nth: "Bildschirm {n}",
          tagmat_silver: "Geb\xFCrstetes Silber",
          tagmat_gold: "Champagnergold",
          tagmat_rose: "Ros\xE9gold",
          tagmat_cobalt: "Kobaltblau",
          tagmat_obsidian: "Obsidian",
          tagmat_cream: "Creme-Emaille",
          tagmat_crimson: "Karmin-Emaille",
          crown_label: "Goldkrone",
          gold_rod_label: "\u2728 Goldrute",
          gold_rod_tip: "Breiterer Fangbalken f\xFCr leichteres Angeln",
          dafeiyu_fishing_note: "\u{1F433} BigFish unterst\xFCtzt 2D-Angeln (Snacks nur f\xFCr Katzen)",
          dafeiyu_fishing_note_crown: "\u{1F433} BigFish unterst\xFCtzt 2D-Angeln & Goldkrone (Snacks nur f\xFCr Katzen)",
          section_fishing: "\u{1F3A3} Angeln",
          fishing_casts_unlimited: "\u221E Unbegrenzt",
          fishing_casts_left: "{count} W\xFCrfe",
          fishing_typing_toggle: "\u2328\uFE0F {keys} Tasten = 1 Wurf",
          fishing_typing_progress: "Tasten {progress} / {total}",
          fishing_typing_privacy: "Ohne Passw\xF6rter",
          fishing_start_btn: "\u{1F3A3} Angeln starten",
          fishing_stop_btn: "\u23F9\uFE0F Angeln beenden",
          fishing_play_mode: "Modus",
          fishing_play_companion: "\u{1F43E} Auto",
          fishing_play_manual: "\u{1F3A3} Manuell",
          fishing_reel_mode: "Einholen",
          fishing_reel_bar: "\u{1F3A3} Balken",
          fishing_reel_wheel: "\u{1F5B1}\uFE0F Mausrad",
          fishing_dex_drumstick: "\u{1F357} Keule \xD7{count}",
          fishing_dex_salmon: "\u{1F363} Lachs \xD7{count}",
          fishing_dex_lobster: "\u{1F99E} Hummer \xD7{count}",
          fishing_dex_crown_rod: "\u{1F451} Krone \xB7 Goldrute",
          fishing_dex_crown_owned: "\u{1F451} Erhalten",
          fishing_dex_crown_rod_tip: "Goldrute freigeschaltet: breiterer Fangbalken f\xFCr leichteres Angeln!",
          section_treat_feed: "\u{1F356} Snacks geben",
          treat_flavor_lobster: "Hummer",
          treat_feed_action: "\u{1F356} Snack geben",
          treat_feed_empty: "Keine Snacks \xB7 Ab zum Angeln",
          section_audio: "Ton & Effekte",
          section_companion_privacy: "Begleiter & Schutz",
          summary_privacy_on: "Schutz an",
          summary_privacy_off: "Schutz aus",
          section_display: "Fenster & Anzeige",
          section_startup: "Start & Anti-Cheat",
          summary_startup_paused: "Pausiert",
          summary_startup_admin: "Admin-Start",
          summary_startup_auto: "Autostart",
          summary_startup_manual: "Manuell",
          update_retry: "\u26A0 Erneut",
          author_label: "Autor: \u8001\u9646\u8BF4",
          switch_animation_toggle: "Charakterwechsel",
          emotion_ears: "Ohren",
          emotion_paws: "Pfoten",
          emotion_belly: "Bauch"
        },
        privacy: {
          keys_hidden: "\u{1F512} Passwort \xB7 Tasten verborgen",
          keys_hidden_dafeiyu: "\u{1F512} Nichts gesehen \xB7 Tasten verborgen"
        },
        breeds: {
          black: "Schwarze Katze",
          ragdoll: "Ragdoll",
          "orange-tabby": "Roter Tiger",
          calico: "Gl\xFCckskatze",
          tuxedo: "Tuxedo-Katze",
          siamese: "Siamkatze",
          dafeiyu: "\u{1F433} BigFish"
        },
        toast: {
          checking: "\u{1F50D} Suche nach Updates...",
          available: "Neue Version v{ver} verf\xFCgbar",
          up_to_date: "Auf dem neuesten Stand (v{ver})",
          btn_install: "Jetzt aktualisieren",
          btn_open: "Release \xF6ffnen",
          btn_unlock: "Entsperren",
          locked_windows: "Durchklick gesperrt \xB7 Alt halten oder Entsperren klicken",
          locked_macos: "Durchklick gesperrt \xB7 Option halten oder Entsperren klicken",
          unlocked: "Durchklick-Sperre aufgehoben",
          tail_picker_hint: "\u{1F43E} Tasten f\xFCr den Schwanz anklicken ({count} gew\xE4hlt)",
          tail_picker_clear: "Leeren",
          tail_picker_done: "Fertig",
          btn_admin: "Als Admin",
          game_admin_hint: "Spiel l\xE4uft als Admin \xB7 Rechte erh\xF6hen f\xFCr Tastensync",
          wayland_input_hint: "Wayland ben\xF6tigt Gruppe input + Neuanmeldung f\xFCr globale Eingabe",
          wayland_copy_cmd: "Kopieren",
          treat_hint_track: "Am Maul gedr\xFCckt halten zum Ausdr\xFCcken \xB7 Rechtsklick/Esc stopp",
          treat_hint_licking: "Schleckt gen\xFCsslich {pct}% \u{1F60B}",
          treat_hint_impatient: "\u{1F4A2} Dr\xFCck weiter! Linke Maustaste halten",
          treat_hint_afterglow: "\u2728 Alles aufgegessen! So gl\xFCcklich \u{1F49B}"
        },
        tray: {
          tooltip: "DadaKitty",
          tooltip_admin: "DadaKitty (Admin \xB7 Spieleingabe bereit)",
          open_menu: "Einstellungsfenster \xF6ffnen",
          toggle_show: "DadaKitty ein-/ausblenden",
          pause_guard: "Hooks pausieren & ausblenden (Anti-Cheat)",
          admin_ready: "\u2713 L\xE4uft als Administrator",
          admin_restart: "Als Administrator neu starten (Spiele)",
          click_through_windows: "Durchklick sperren (Alt halten zum Bedienen)",
          click_through_macos: "Durchklick sperren (Option halten zum Bedienen)",
          hover_fade_menu: "Hover-Transparenz",
          hover_fade_off: "Aus (Standard)",
          hover_fade_ctrl_windows: "Strg halten + Hover zum Ausblenden",
          hover_fade_ctrl_macos: "\u2303 Control halten + Hover zum Ausblenden",
          hover_fade_locked: "Automatisch bei Klick-Sperre (+ Strg)",
          privacy_guard: "Augen bei Passw\xF6rtern schlie\xDFen",
          key_bubbles: "Schwebende Tastenblasen",
          sound_toggle: "Schnurren beim Streicheln",
          idle_purr_toggle: "Schnurren beim Milchtritt",
          typing_sound_toggle: "Tipp- & Klickger\xE4usche",
          switch_animation_toggle: "Charakterwechsel",
          volume_menu: "Lautst\xE4rke & Stumm",
          sound_muted: "Alle T\xF6ne stummschalten",
          always_on_top: "Immer im Vordergrund",
          yield_on_fullscreen: "Bei Vollbild-Videos/Spielen automatisch zur\xFCcktreten",
          autostart: "Mit System starten",
          autostart_admin: "Als Administrator starten (Ohne UAC)",
          mcp_toggle: "MCP-Server aktivieren",
          obs_menu: "Transparente OBS-Quelle",
          obs_toggle: "OBS-Quelle aktivieren (127.0.0.1:{port})",
          obs_hide_pet: "Nur OBS (Desktop-Katze ausblenden)",
          obs_open_browser: "OBS-Quelle im Browser testen",
          live_capture_toggle: "Live-Aufnahmefenster \xF6ffnen (DadaKitty Live)",
          live_hide_pet: "Nur Live-Fenster (Desktop-Katze ausblenden)",
          obs_eye_anchor_menu: "OBS / Live Blickanker",
          breed_menu: "Aussehen",
          breed_custom_menu: "Eigene Skins ({count})",
          breed_page: "Weitere Skins ({from}\u2013{to})",
          appearance_menu: "Aussehen & Interaktion",
          scale_menu: "Gr\xF6\xDFe",
          scale_25: "25% (Winzig)",
          scale_50: "50% (Klein)",
          scale_75: "75% (Kompakt)",
          scale_100: "100% (Standard)",
          scale_125: "125% (Gro\xDF)",
          scale_150: "150% (Sehr gro\xDF)",
          kb_menu: "Tastatur & Ansicht",
          kb_65: "65%-Kompakttastatur",
          kb_98: "98-Tasten-Kompakt (mit Numpad)",
          kb_108: "108-Tasten-Vollgr\xF6\xDFe (mit Numpad)",
          kb_macbook: "MacBook-Tastatur",
          kb_cat: "Zur Katze gerichtet (180\xB0 nat\xFCrlich)",
          kb_viewer: "Zum Zuschauer gerichtet (lesbar)",
          tail_menu: "Schwanz-Tasten",
          tail_smart: "Smarte 3. Pfote",
          tail_custom: "Eigene Tasten",
          tail_edge: "Rechte Randtasten",
          tail_off: "Nur Wedeln (Aus)",
          tail_pick: "\u{1F43E} Tasten f\xFCr den Schwanz w\xE4hlen\u2026",
          lang_menu: "Sprache",
          lang_auto: "Systemsprache folgen",
          fps_menu: "FPS-Limit",
          fps_auto: "Auto 60 FPS (Spiel/CAD-Eco \xB7 Standard)",
          fps_60: "Immer 60 FPS (Ohne Auto-Eco)",
          fps_30: "Eco 30 FPS (Weniger CPU/GPU)",
          reset_pos: "Nach unten rechts zur\xFCcksetzen",
          desktop_shortcut: "Desktop-Verkn\xFCpfung erstellen (DadaKitty)",
          mac_input_menu: "Eingabehooks & Berechtigungen",
          mac_reset_perms: "Berechtigungen zur\xFCcksetzen & neu freigeben",
          mac_reconnect: "Eingabehooks neu verbinden (Karabiner-Fix)",
          mac_diag: "Eingabe- & Berechtigungsdiagnose",
          mac_open_listen: "Eingabe\xFCberwachung \xF6ffnen",
          mac_open_ax: "Bedienungshilfen \xF6ffnen",
          check_update: "Nach Updates suchen (v{ver})",
          interact_menu: "Begleiter",
          system_menu: "Einstellungen",
          quit: "DadaKitty beenden",
          feed_treat: "\u{1F41F} Katzen-Snack f\xFCttern"
        },
        fishing: {
          catch_drumstick_name: "Knusprige Keule",
          catch_drumstick_short: "Keule",
          catch_drumstick_callout: "\u{1F357} Knusprige H\xE4hnchenkeule gelandet!",
          catch_drumstick_desc: "Goldbraune Keule \u2014 wird sofort zu einem Huhn-Snack!",
          catch_salmon_name: "Frischer Lachs",
          catch_salmon_short: "Lachs",
          catch_salmon_callout: "\u{1F363} Wow! Ein praller, frischer Lachs!",
          catch_salmon_desc: "Frisch gefangener Wildlachs \u2014 wird sofort zu einem Lachs-Snack!",
          catch_lobster_name: "K\xF6nigshummer",
          catch_lobster_short: "Hummer",
          catch_lobster_callout: "\u{1F99E} Zwick-Alarm!! Ein K\xF6nigshummer!",
          catch_lobster_desc: "Seltener Hummer \u2014 wird sofort zu einem edlen Hummer-Snack!",
          catch_crown_name: "Versunkene Goldkrone",
          catch_crown_short: "Goldkrone",
          catch_crown_callout: "\u{1F451} Wunder!! Die Goldkrone geangelt!",
          catch_crown_desc: "Eine versunkene Goldkrone \u2014 jederzeit aufsetzen oder abnehmen!",
          rarity_common: "Gew\xF6hnlich",
          rarity_uncommon: "Ungew\xF6hnlich",
          rarity_rare: "Selten",
          rarity_epic: "Episch",
          rarity_legendary: "Legend\xE4r",
          loot_treat: "{flavor}-Snack \xD71",
          loot_ticket: "Gl\xFCcks-Wurfschein (+1)",
          quality_silver: "\u2605 Silber",
          quality_gold: "\u2605 Gold",
          quality_iridium: "\u2605 Iridium",
          quality_fresh: "\u2606 Frisch",
          quality_legend: "\u{1F451} Legende",
          toast_earned_cast: "\u2328\uFE0F {keys} Tasten! +{count} Wurf",
          toast_earned_cast_short: "\u2328\uFE0F +{count} Wurf",
          toast_exchanged_treat: "\u2728 {icon} {flavor} \xD71 erhalten",
          toast_lucky_buff: "\u2728 Gl\xFCcksboost! H\xF6here Chance f\xFCr {count} W\xFCrfe",
          toast_crown_worn: "\u{1F451} Goldkrone aufgesetzt!",
          toast_crown_removed: "\u{1F392} Goldkrone abgenommen",
          toast_gold_rod_on: "\u2728 Goldrute ausger\xFCstet!",
          toast_gold_rod_off: "\u{1F3A3} Standardrute gew\xE4hlt",
          toast_crown_bite: "\u{1F451} Goldener Glanz!! \xDCbernimm!",
          toast_max_cast: "\u2605 MAX Perfekter Wurf!",
          toast_reel_bar_start: "BISS! Einholen!",
          toast_reel_wheel_start: "\u{1F5B1}\uFE0F Gr\xFCn! Schnell scrollen!",
          toast_cat_auto: "Miau! Ich schaff das!",
          toast_cat_auto_crown: "Miau!! Gl\xE4nzt golden, ich hol es!!",
          toast_jig: "Pose gezupft ({cur}/{max})",
          toast_jig_idle: "Pose sanft gezupft~",
          toast_wheel_jig: "K\xF6der gezupft ({cur}/{max})",
          toast_wheel_green: "\u{1F7E2} Gr\xFCn! Schnell scrollen!",
          toast_chest_locked: "\u{1F381} Truhe gesichert!",
          toast_use_wheel: "Zum Einholen Mausrad drehen~",
          toast_crown_first: "\u2728 +{casts} W\xFCrfe \xB7 Goldrute frei!",
          toast_crown_repeat: "\u{1F451} +{casts} W\xFCrfe!",
          notice_no_casts_typing: "\u2328\uFE0F Keine W\xFCrfe \xB7 Noch {rem} Tasten f\xFCr +1",
          notice_no_casts_hint: "\u{1F3A3} Keine W\xFCrfe \xB7 Aktiviere '{keys} Tasten = 1 Wurf' im Men\xFC",
          escape_missed_bite: "Biss verpasst \u2014 entkommen!",
          escape_line_snap: "\u{1F4A5} Schnur gerissen! Bei Rot loslassen~",
          escape_too_slow: "\u{1F4A6} Zu langsam \u2014 Fisch entkommen",
          escape_fish_fled: "{fish} hat sich losgerissen!",
          escape_banner: "\u{1F4A6} Abgehakt \xB7 Entkommen!",
          hud_charge_max: "\u2605 MAX! Zum Werfen loslassen",
          hud_charge_pct: "Kraft {pct}%",
          hud_bite_wheel_crown: "\u{1F451} Goldkrone! Zum Haken scrollen!",
          hud_bite_wheel: "\u{1F5B1}\uFE0F Scrollen / Klicken zum Haken!",
          hud_bite_bar_crown: "\u{1F451} Goldkrone! Klicken zum Haken!",
          hud_bite_bar_companion: "Klick / Leertaste: \xDCbernehmen!",
          hud_bite_bar_manual: "Klick / Leertaste: Anhieb!",
          wheel_rush_crown: "\u{1F534} Str\xF6mung \xB7 Stopp!",
          wheel_rush: "\u{1F534} Kampf \xB7 Stopp!",
          wheel_warn: "\u{1F7E1} Warnung \xB7 Bereitmachen",
          wheel_calm: "\u{1F7E2} Gr\xFCn \xB7 Schnell scrollen",
          wheel_tension: "Zug {pct}%",
          wheel_dist: "Noch {dist} m",
          wheel_reel_pct: "Einholen {pct}%",
          wheel_tip_release: "\u270B Loslassen zum Entlasten",
          wheel_tip_scroll: "\u{1F5B1}\uFE0F Schnell einholen",
          wheel_controls: "Mausrad / Pfeiltasten",
          bar_drag_title: "Halten & ziehen zum Verschieben",
          bar_casts_unlimited_title: "Unbegrenzte W\xFCrfe (Testmodus)",
          bar_casts_title: "Im Men\xFC Tastenz\xE4hler aktivieren: alle {keys} Tasten +1 Wurf (pausiert bei Passw\xF6rtern)",
          bar_exit: "\u2715 Beenden",
          bar_exit_title: "Angelmodus beenden (Esc)",
          test_picker_title: "Test: n\xE4chsten Fang festlegen",
          test_random: "\u{1F3B2} Zufall",
          test_random_btn: "\u{1F3AF} Zufall",
          test_item_drumstick: "\u{1F357} Keule",
          test_item_salmon: "\u{1F363} Lachs",
          test_item_lobster: "\u{1F99E} Hummer",
          test_item_crown: "\u{1F451} Krone",
          test_bite_title: "Test: Sofort-Biss",
          crown_choice_title: "\u{1F451} Goldkrone!",
          crown_choice_first: "\u{1F451} +{casts} & Goldrute!",
          crown_choice_repeat: "\u{1F451} Goldkrone! +{casts}",
          crown_wear_now: "\u{1F451} Aufsetzen",
          crown_keep_bag: "\u{1F392} Sp\xE4ter"
        }
      };
    }
  });

  // .catbuild/entry.ts
  var entry_exports = {};
  __export(entry_exports, {
    BUILTIN_WEB_CATS: () => BUILTIN_WEB_CATS,
    KuroCatEngine: () => KuroCatEngine,
    LOGICAL_H: () => LOGICAL_H,
    LOGICAL_W: () => LOGICAL_W,
    applyPetInteraction: () => applyPetInteraction,
    catAudio: () => catAudio
  });

  // ../../../projects/DadaKitty-src/src/macbookLayout.ts
  var VK_MAC_FN = 319;
  var letters = (row2) => [...row2].map((letter) => [letter.toLowerCase(), letter, letter.charCodeAt(0)]);
  var modifierBubbles = {
    command: "\u2318",
    option: "\u2325",
    control: "\u2303",
    "caps lock": "\u21EA"
  };
  function row(index, caps) {
    let start = 0;
    return caps.map(([id, label, vk, uWidth = 1]) => {
      var _a;
      const key = {
        id,
        label,
        bubble: (_a = modifierBubbles[label]) != null ? _a : label || "Space",
        row: index,
        uStart: start,
        uWidth,
        vkCodes: Array.isArray(vk) ? vk : [vk]
      };
      start += uWidth;
      return key;
    });
  }
  var functionKeys = Array.from({ length: 12 }, (_, index) => {
    const media = [177, 179, 176, 173, 174, 175];
    const codes = [112 + index];
    codes.push(index < 6 ? 320 + index : media[index - 6]);
    return [`f${index + 1}`, `F${index + 1}`, codes, 13.5 / 13];
  });
  var MACBOOK_LAYOUT = {
    id: "macbook",
    totalUnits: 15,
    totalRows: 6,
    keys: [
      ...row(0, [["esc", "esc", 27, 1.5], ...functionKeys, ["touchid", "Touch ID", [], 13.5 / 13]]),
      ...row(1, [
        ["grave", "`", 192],
        ...letters("1234567890"),
        ["minus", "-", 189],
        ["equal", "=", 187],
        ["bs", "\u232B", 8, 2]
      ]),
      ...row(2, [
        ["tab", "tab", 9, 1.5],
        ...letters("QWERTYUIOP"),
        ["lb", "[", 219],
        ["rb", "]", 221],
        ["bslash", "\\", 220, 1.5]
      ]),
      ...row(3, [
        ["caps", "caps lock", 20, 1.75],
        ...letters("ASDFGHJKL"),
        ["semi", ";", 186],
        ["quote", "'", 222],
        ["enter", "\u21A9\uFE0E", [13, 269], 2.25]
      ]),
      ...row(4, [
        ["lshift", "\u21E7", [160, 16], 2.25],
        ...letters("ZXCVBNM"),
        ["comma", ",", 188],
        ["dot", ".", 190],
        ["slash", "/", 191],
        ["rshift", "\u21E7", 161, 2.75]
      ]),
      ...row(5, [
        ["fn", "fn", VK_MAC_FN],
        ["lctrl", "control", [162, 17, 163]],
        ["loption", "option", [164, 18]],
        ["lcommand", "command", 91, 1.25],
        ["space", "", 32, 5.5],
        ["rcommand", "command", 92, 1.25],
        ["roption", "option", 165],
        ["left", "\u2190", 37]
      ]),
      { id: "up", label: "\u2191", bubble: "\u2191", row: 5, rowSpan: 0.5, uStart: 13, uWidth: 1, vkCodes: [38] },
      { id: "down", label: "\u2193", bubble: "\u2193", row: 5, rowY: 5.5, rowSpan: 0.5, uStart: 13, uWidth: 1, vkCodes: [40] },
      { id: "right", label: "\u2192", bubble: "\u2192", row: 5, uStart: 14, uWidth: 1, vkCodes: [39] }
    ]
  };

  // ../../../projects/DadaKitty-src/src/keyboardLayout.ts
  function isKeyboardLayoutId(raw) {
    return raw === "65" || raw === "98" || raw === "108" || raw === "macbook";
  }
  function normalizeKeyboardLayout(raw) {
    return isKeyboardLayoutId(raw) ? raw : "65";
  }
  var VK_NUMPAD_ENTER = 269;
  var IS_MAC = typeof navigator !== "undefined" && /Mac/i.test(navigator.platform || navigator.userAgent);
  var SPACE_ROW_65_WIN = [
    { id: "lctrl", label: "Ctrl", bubble: "Ctrl", row: 4, uStart: 0, uWidth: 1.25, accent: "mod", vkCodes: [162, 17] },
    { id: "lwin", label: "Win", bubble: "Win", row: 4, uStart: 1.25, uWidth: 1.25, accent: "mod", vkCodes: [91, 92] },
    { id: "lalt", label: "Alt", bubble: "Alt", row: 4, uStart: 2.5, uWidth: 1.25, accent: "mod", vkCodes: [164, 18] },
    { id: "space", label: "\u2423", bubble: "\u2423", row: 4, uStart: 3.75, uWidth: 6.25, vkCodes: [32] },
    { id: "ralt", label: "Alt", bubble: "Alt", row: 4, uStart: 10, uWidth: 1, accent: "mod", vkCodes: [165, 163] }
  ];
  var SPACE_ROW_65_MAC = [
    { id: "lctrl", label: "\u2303", bubble: "\u2303", row: 4, uStart: 0, uWidth: 1.25, accent: "mod", vkCodes: [162, 17, 163] },
    { id: "lalt", label: "\u2325", bubble: "\u2325", row: 4, uStart: 1.25, uWidth: 1.25, accent: "mod", vkCodes: [164, 18] },
    { id: "lwin", label: "\u2318", bubble: "\u2318", row: 4, uStart: 2.5, uWidth: 1.25, accent: "mod", vkCodes: [91] },
    { id: "space", label: "\u2423", bubble: "\u2423", row: 4, uStart: 3.75, uWidth: 5.25, vkCodes: [32] },
    { id: "rwin", label: "\u2318", bubble: "\u2318", row: 4, uStart: 9, uWidth: 1, accent: "mod", vkCodes: [92] },
    { id: "ralt", label: "\u2325", bubble: "\u2325", row: 4, uStart: 10, uWidth: 1, accent: "mod", vkCodes: [165] }
  ];
  var KEYBOARD_KEYS_65 = [
    // Row 0: Esc + 1..0 + - + = + Backspace (15U total)
    { id: "esc", label: "ESC", bubble: "Esc", row: 0, uStart: 0, uWidth: 1, accent: "mod", vkCodes: [27, 192] },
    { id: "1", label: "1", bubble: "1", row: 0, uStart: 1, uWidth: 1, vkCodes: [49, 97, 112] },
    { id: "2", label: "2", bubble: "2", row: 0, uStart: 2, uWidth: 1, vkCodes: [50, 98, 113] },
    { id: "3", label: "3", bubble: "3", row: 0, uStart: 3, uWidth: 1, vkCodes: [51, 99, 114] },
    { id: "4", label: "4", bubble: "4", row: 0, uStart: 4, uWidth: 1, vkCodes: [52, 100, 115] },
    { id: "5", label: "5", bubble: "5", row: 0, uStart: 5, uWidth: 1, vkCodes: [53, 101, 116] },
    { id: "6", label: "6", bubble: "6", row: 0, uStart: 6, uWidth: 1, vkCodes: [54, 102, 117] },
    { id: "7", label: "7", bubble: "7", row: 0, uStart: 7, uWidth: 1, vkCodes: [55, 103, 118] },
    { id: "8", label: "8", bubble: "8", row: 0, uStart: 8, uWidth: 1, vkCodes: [56, 104, 119] },
    { id: "9", label: "9", bubble: "9", row: 0, uStart: 9, uWidth: 1, vkCodes: [57, 105, 120] },
    { id: "0", label: "0", bubble: "0", row: 0, uStart: 10, uWidth: 1, vkCodes: [48, 96, 121] },
    { id: "minus", label: "-", bubble: "-", row: 0, uStart: 11, uWidth: 1, vkCodes: [189, 109, 122] },
    { id: "equal", label: "=", bubble: "=", row: 0, uStart: 12, uWidth: 1, vkCodes: [187, 107, 123] },
    { id: "bs", label: "\u232B", bubble: "\u232B", row: 0, uStart: 13, uWidth: 2, accent: "mod", vkCodes: [8, 46] },
    // Row 1: Tab + Q..P + [ ] \ (15U total; W orange gamer accent)
    { id: "tab", label: "\u21B9", bubble: "Tab", row: 1, uStart: 0, uWidth: 1.5, accent: "mod", vkCodes: [9] },
    { id: "q", label: "Q", bubble: "Q", row: 1, uStart: 1.5, uWidth: 1, vkCodes: [81] },
    { id: "w", label: "W", bubble: "W", row: 1, uStart: 2.5, uWidth: 1, accent: "orange", vkCodes: [87] },
    { id: "e", label: "E", bubble: "E", row: 1, uStart: 3.5, uWidth: 1, vkCodes: [69] },
    { id: "r", label: "R", bubble: "R", row: 1, uStart: 4.5, uWidth: 1, vkCodes: [82] },
    { id: "t", label: "T", bubble: "T", row: 1, uStart: 5.5, uWidth: 1, vkCodes: [84] },
    { id: "y", label: "Y", bubble: "Y", row: 1, uStart: 6.5, uWidth: 1, vkCodes: [89] },
    { id: "u", label: "U", bubble: "U", row: 1, uStart: 7.5, uWidth: 1, vkCodes: [85] },
    { id: "i", label: "I", bubble: "I", row: 1, uStart: 8.5, uWidth: 1, vkCodes: [73] },
    { id: "o", label: "O", bubble: "O", row: 1, uStart: 9.5, uWidth: 1, vkCodes: [79] },
    { id: "p", label: "P", bubble: "P", row: 1, uStart: 10.5, uWidth: 1, vkCodes: [80] },
    { id: "lb", label: "[", bubble: "[", row: 1, uStart: 11.5, uWidth: 1, vkCodes: [219] },
    { id: "rb", label: "]", bubble: "]", row: 1, uStart: 12.5, uWidth: 1, vkCodes: [221] },
    { id: "bslash", label: "\\", bubble: "\\", row: 1, uStart: 13.5, uWidth: 1.5, accent: "mod", vkCodes: [220, 45, 36] },
    // Row 2: Caps + A..L + ; ' + Enter (15U total; A/S/D orange accents)
    { id: "caps", label: "\u21EA", bubble: "Caps", row: 2, uStart: 0, uWidth: 1.75, accent: "mod", vkCodes: [20] },
    { id: "a", label: "A", bubble: "A", row: 2, uStart: 1.75, uWidth: 1, accent: "orange", vkCodes: [65] },
    { id: "s", label: "S", bubble: "S", row: 2, uStart: 2.75, uWidth: 1, accent: "orange", vkCodes: [83] },
    { id: "d", label: "D", bubble: "D", row: 2, uStart: 3.75, uWidth: 1, accent: "orange", vkCodes: [68] },
    { id: "f", label: "F", bubble: "F", row: 2, uStart: 4.75, uWidth: 1, vkCodes: [70] },
    { id: "g", label: "G", bubble: "G", row: 2, uStart: 5.75, uWidth: 1, vkCodes: [71] },
    { id: "h", label: "H", bubble: "H", row: 2, uStart: 6.75, uWidth: 1, vkCodes: [72] },
    { id: "j", label: "J", bubble: "J", row: 2, uStart: 7.75, uWidth: 1, vkCodes: [74] },
    { id: "k", label: "K", bubble: "K", row: 2, uStart: 8.75, uWidth: 1, vkCodes: [75] },
    { id: "l", label: "L", bubble: "L", row: 2, uStart: 9.75, uWidth: 1, vkCodes: [76] },
    { id: "semi", label: ";", bubble: ";", row: 2, uStart: 10.75, uWidth: 1, vkCodes: [186] },
    { id: "quote", label: "'", bubble: "'", row: 2, uStart: 11.75, uWidth: 1, vkCodes: [222] },
    { id: "enter", label: "\u21B5", bubble: "\u21B5", row: 2, uStart: 12.75, uWidth: 2.25, accent: "orange", vkCodes: [13, VK_NUMPAD_ENTER] },
    // Row 3: LShift + Z..M + , . / + RShift (15U total)
    { id: "lshift", label: "\u21E7", bubble: "\u21E7", row: 3, uStart: 0, uWidth: 2.25, accent: "mod", vkCodes: [160, 16] },
    { id: "z", label: "Z", bubble: "Z", row: 3, uStart: 2.25, uWidth: 1, vkCodes: [90] },
    { id: "x", label: "X", bubble: "X", row: 3, uStart: 3.25, uWidth: 1, vkCodes: [88] },
    { id: "c", label: "C", bubble: "C", row: 3, uStart: 4.25, uWidth: 1, vkCodes: [67] },
    { id: "v", label: "V", bubble: "V", row: 3, uStart: 5.25, uWidth: 1, vkCodes: [86] },
    { id: "b", label: "B", bubble: "B", row: 3, uStart: 6.25, uWidth: 1, vkCodes: [66] },
    { id: "n", label: "N", bubble: "N", row: 3, uStart: 7.25, uWidth: 1, vkCodes: [78] },
    { id: "m", label: "M", bubble: "M", row: 3, uStart: 8.25, uWidth: 1, vkCodes: [77] },
    { id: "comma", label: ",", bubble: ",", row: 3, uStart: 9.25, uWidth: 1, vkCodes: [188] },
    { id: "dot", label: ".", bubble: ".", row: 3, uStart: 10.25, uWidth: 1, vkCodes: [190, 110] },
    { id: "slash", label: "/", bubble: "/", row: 3, uStart: 11.25, uWidth: 1, vkCodes: [191, 111] },
    { id: "rshift", label: "\u21E7", bubble: "\u21E7", row: 3, uStart: 12.25, uWidth: 2.75, accent: "mod", vkCodes: [161] },
    // Row 4: space-row modifiers (per platform) + Left Down Up Right (rotates 180° to top row closest to cat!) (15U total)
    ...IS_MAC ? SPACE_ROW_65_MAC : SPACE_ROW_65_WIN,
    { id: "left", label: "\u2190", bubble: "\u2190", row: 4, uStart: 11, uWidth: 1, accent: "mod", vkCodes: [37, 35] },
    { id: "down", label: "\u2193", bubble: "\u2193", row: 4, uStart: 12, uWidth: 1, accent: "mod", vkCodes: [40, 34] },
    { id: "up", label: "\u2191", bubble: "\u2191", row: 4, uStart: 13, uWidth: 1, accent: "mod", vkCodes: [38, 33] },
    { id: "right", label: "\u2192", bubble: "\u2192", row: 4, uStart: 14, uWidth: 1, accent: "mod", vkCodes: [39] }
  ];
  var NAV_X = 15.35;
  var NUM_X = 18.7;
  var SPACE_ROW_108_WIN = [
    { id: "lctrl", label: "Ctrl", bubble: "Ctrl", row: 5, rowY: 5.25, uStart: 0, uWidth: 1.25, accent: "mod", vkCodes: [162, 17] },
    { id: "lwin", label: "Win", bubble: "Win", row: 5, rowY: 5.25, uStart: 1.25, uWidth: 1.25, accent: "mod", vkCodes: [91] },
    { id: "lalt", label: "Alt", bubble: "Alt", row: 5, rowY: 5.25, uStart: 2.5, uWidth: 1.25, accent: "mod", vkCodes: [164, 18] },
    { id: "space", label: "\u2423", bubble: "\u2423", row: 5, rowY: 5.25, uStart: 3.75, uWidth: 6.25, vkCodes: [32] },
    { id: "ralt", label: "Alt", bubble: "Alt", row: 5, rowY: 5.25, uStart: 10, uWidth: 1.25, accent: "mod", vkCodes: [165] },
    { id: "rwin", label: "Win", bubble: "Win", row: 5, rowY: 5.25, uStart: 11.25, uWidth: 1.25, accent: "mod", vkCodes: [92] },
    { id: "menu", label: "\u25A4", bubble: "Menu", row: 5, rowY: 5.25, uStart: 12.5, uWidth: 1.25, accent: "mod", vkCodes: [93] },
    { id: "rctrl", label: "Ctrl", bubble: "Ctrl", row: 5, rowY: 5.25, uStart: 13.75, uWidth: 1.25, accent: "mod", vkCodes: [163] }
  ];
  var SPACE_ROW_108_MAC = [
    { id: "lctrl", label: "\u2303", bubble: "\u2303", row: 5, rowY: 5.25, uStart: 0, uWidth: 1.25, accent: "mod", vkCodes: [162, 17] },
    { id: "lalt", label: "\u2325", bubble: "\u2325", row: 5, rowY: 5.25, uStart: 1.25, uWidth: 1.25, accent: "mod", vkCodes: [164, 18] },
    { id: "lwin", label: "\u2318", bubble: "\u2318", row: 5, rowY: 5.25, uStart: 2.5, uWidth: 1.25, accent: "mod", vkCodes: [91] },
    { id: "space", label: "\u2423", bubble: "\u2423", row: 5, rowY: 5.25, uStart: 3.75, uWidth: 6.25, vkCodes: [32] },
    { id: "rwin", label: "\u2318", bubble: "\u2318", row: 5, rowY: 5.25, uStart: 10, uWidth: 1.25, accent: "mod", vkCodes: [92] },
    { id: "ralt", label: "\u2325", bubble: "\u2325", row: 5, rowY: 5.25, uStart: 11.25, uWidth: 1.25, accent: "mod", vkCodes: [165] },
    { id: "menu", label: "\u25A4", bubble: "Menu", row: 5, rowY: 5.25, uStart: 12.5, uWidth: 1.25, accent: "mod", vkCodes: [93] },
    { id: "rctrl", label: "\u2303", bubble: "\u2303", row: 5, rowY: 5.25, uStart: 13.75, uWidth: 1.25, accent: "mod", vkCodes: [163] }
  ];
  var KEYBOARD_KEYS_108 = [
    // Row 0 (rowY=0): Esc + F1..F12 + Prt/Scr/Pau + 4 signature 108-key media/utility keys above Numpad (20 keys)
    { id: "esc", label: "Esc", bubble: "Esc", row: 0, rowY: 0, uStart: 0, uWidth: 1, accent: "mod", vkCodes: [27] },
    { id: "f1", label: "F1", bubble: "F1", row: 0, rowY: 0, uStart: 2, uWidth: 1, vkCodes: [112] },
    { id: "f2", label: "F2", bubble: "F2", row: 0, rowY: 0, uStart: 3, uWidth: 1, vkCodes: [113] },
    { id: "f3", label: "F3", bubble: "F3", row: 0, rowY: 0, uStart: 4, uWidth: 1, vkCodes: [114] },
    { id: "f4", label: "F4", bubble: "F4", row: 0, rowY: 0, uStart: 5, uWidth: 1, vkCodes: [115] },
    { id: "f5", label: "F5", bubble: "F5", row: 0, rowY: 0, uStart: 6.5, uWidth: 1, accent: "mod", vkCodes: [116] },
    { id: "f6", label: "F6", bubble: "F6", row: 0, rowY: 0, uStart: 7.5, uWidth: 1, accent: "mod", vkCodes: [117] },
    { id: "f7", label: "F7", bubble: "F7", row: 0, rowY: 0, uStart: 8.5, uWidth: 1, accent: "mod", vkCodes: [118] },
    { id: "f8", label: "F8", bubble: "F8", row: 0, rowY: 0, uStart: 9.5, uWidth: 1, accent: "mod", vkCodes: [119] },
    { id: "f9", label: "F9", bubble: "F9", row: 0, rowY: 0, uStart: 11, uWidth: 1, vkCodes: [120] },
    { id: "f10", label: "F10", bubble: "F10", row: 0, rowY: 0, uStart: 12, uWidth: 1, vkCodes: [121] },
    { id: "f11", label: "F11", bubble: "F11", row: 0, rowY: 0, uStart: 13, uWidth: 1, vkCodes: [122] },
    { id: "f12", label: "F12", bubble: "F12", row: 0, rowY: 0, uStart: 14, uWidth: 1, vkCodes: [123] },
    { id: "prt", label: "Prt", bubble: "PrtSc", row: 0, rowY: 0, uStart: NAV_X, uWidth: 1, accent: "mod", vkCodes: [44] },
    { id: "scr", label: "Scr", bubble: "ScrLk", row: 0, rowY: 0, uStart: NAV_X + 1, uWidth: 1, accent: "mod", vkCodes: [145] },
    { id: "pau", label: "Pau", bubble: "Pause", row: 0, rowY: 0, uStart: NAV_X + 2, uWidth: 1, accent: "mod", vkCodes: [19] },
    { id: "m_mute", label: "M1", bubble: "Mute", row: 0, rowY: 0, uStart: NUM_X, uWidth: 1, accent: "mod", vkCodes: [173] },
    { id: "m_vdown", label: "M2", bubble: "Vol-", row: 0, rowY: 0, uStart: NUM_X + 1, uWidth: 1, accent: "mod", vkCodes: [174] },
    { id: "m_vup", label: "M3", bubble: "Vol+", row: 0, rowY: 0, uStart: NUM_X + 2, uWidth: 1, accent: "mod", vkCodes: [175] },
    { id: "m_calc", label: "M4", bubble: "Calc", row: 0, rowY: 0, uStart: NUM_X + 3, uWidth: 1, accent: "mod", vkCodes: [183, 179] },
    // Row 1 (rowY=1.25): ` 1..0 - = Backspace | Ins Hom PgU | Num / * - (21 keys)
    { id: "grave", label: "`", bubble: "`", row: 1, rowY: 1.25, uStart: 0, uWidth: 1, vkCodes: [192] },
    { id: "1", label: "1", bubble: "1", row: 1, rowY: 1.25, uStart: 1, uWidth: 1, vkCodes: [49] },
    { id: "2", label: "2", bubble: "2", row: 1, rowY: 1.25, uStart: 2, uWidth: 1, vkCodes: [50] },
    { id: "3", label: "3", bubble: "3", row: 1, rowY: 1.25, uStart: 3, uWidth: 1, vkCodes: [51] },
    { id: "4", label: "4", bubble: "4", row: 1, rowY: 1.25, uStart: 4, uWidth: 1, vkCodes: [52] },
    { id: "5", label: "5", bubble: "5", row: 1, rowY: 1.25, uStart: 5, uWidth: 1, vkCodes: [53] },
    { id: "6", label: "6", bubble: "6", row: 1, rowY: 1.25, uStart: 6, uWidth: 1, vkCodes: [54] },
    { id: "7", label: "7", bubble: "7", row: 1, rowY: 1.25, uStart: 7, uWidth: 1, vkCodes: [55] },
    { id: "8", label: "8", bubble: "8", row: 1, rowY: 1.25, uStart: 8, uWidth: 1, vkCodes: [56] },
    { id: "9", label: "9", bubble: "9", row: 1, rowY: 1.25, uStart: 9, uWidth: 1, vkCodes: [57] },
    { id: "0", label: "0", bubble: "0", row: 1, rowY: 1.25, uStart: 10, uWidth: 1, vkCodes: [48] },
    { id: "minus", label: "-", bubble: "-", row: 1, rowY: 1.25, uStart: 11, uWidth: 1, vkCodes: [189] },
    { id: "equal", label: "=", bubble: "=", row: 1, rowY: 1.25, uStart: 12, uWidth: 1, vkCodes: [187] },
    { id: "bs", label: "\u232B", bubble: "\u232B", row: 1, rowY: 1.25, uStart: 13, uWidth: 2, accent: "mod", vkCodes: [8] },
    { id: "ins", label: "Ins", bubble: "Ins", row: 1, rowY: 1.25, uStart: NAV_X, uWidth: 1, accent: "mod", vkCodes: [45] },
    { id: "home", label: "Hm", bubble: "Home", row: 1, rowY: 1.25, uStart: NAV_X + 1, uWidth: 1, accent: "mod", vkCodes: [36] },
    { id: "pgup", label: "PU", bubble: "PgUp", row: 1, rowY: 1.25, uStart: NAV_X + 2, uWidth: 1, accent: "mod", vkCodes: [33] },
    { id: "numlk", label: "Num", bubble: "Num", row: 1, rowY: 1.25, uStart: NUM_X, uWidth: 1, accent: "mod", vkCodes: [144] },
    { id: "np_div", label: "/", bubble: "Num/", row: 1, rowY: 1.25, uStart: NUM_X + 1, uWidth: 1, accent: "mod", vkCodes: [111] },
    { id: "np_mul", label: "*", bubble: "Num*", row: 1, rowY: 1.25, uStart: NUM_X + 2, uWidth: 1, accent: "mod", vkCodes: [106] },
    { id: "np_sub", label: "-", bubble: "Num-", row: 1, rowY: 1.25, uStart: NUM_X + 3, uWidth: 1, accent: "mod", vkCodes: [109] },
    // Row 2 (rowY=2.25): Tab Q..P [ ] \ | Del End PgD | 7 8 9 +(2U tall) (21 keys)
    { id: "tab", label: "\u21B9", bubble: "Tab", row: 2, rowY: 2.25, uStart: 0, uWidth: 1.5, accent: "mod", vkCodes: [9] },
    { id: "q", label: "Q", bubble: "Q", row: 2, rowY: 2.25, uStart: 1.5, uWidth: 1, vkCodes: [81] },
    { id: "w", label: "W", bubble: "W", row: 2, rowY: 2.25, uStart: 2.5, uWidth: 1, accent: "orange", vkCodes: [87] },
    { id: "e", label: "E", bubble: "E", row: 2, rowY: 2.25, uStart: 3.5, uWidth: 1, vkCodes: [69] },
    { id: "r", label: "R", bubble: "R", row: 2, rowY: 2.25, uStart: 4.5, uWidth: 1, vkCodes: [82] },
    { id: "t", label: "T", bubble: "T", row: 2, rowY: 2.25, uStart: 5.5, uWidth: 1, vkCodes: [84] },
    { id: "y", label: "Y", bubble: "Y", row: 2, rowY: 2.25, uStart: 6.5, uWidth: 1, vkCodes: [89] },
    { id: "u", label: "U", bubble: "U", row: 2, rowY: 2.25, uStart: 7.5, uWidth: 1, vkCodes: [85] },
    { id: "i", label: "I", bubble: "I", row: 2, rowY: 2.25, uStart: 8.5, uWidth: 1, vkCodes: [73] },
    { id: "o", label: "O", bubble: "O", row: 2, rowY: 2.25, uStart: 9.5, uWidth: 1, vkCodes: [79] },
    { id: "p", label: "P", bubble: "P", row: 2, rowY: 2.25, uStart: 10.5, uWidth: 1, vkCodes: [80] },
    { id: "lb", label: "[", bubble: "[", row: 2, rowY: 2.25, uStart: 11.5, uWidth: 1, vkCodes: [219] },
    { id: "rb", label: "]", bubble: "]", row: 2, rowY: 2.25, uStart: 12.5, uWidth: 1, vkCodes: [221] },
    { id: "bslash", label: "\\", bubble: "\\", row: 2, rowY: 2.25, uStart: 13.5, uWidth: 1.5, accent: "mod", vkCodes: [220] },
    { id: "del", label: "Del", bubble: "Del", row: 2, rowY: 2.25, uStart: NAV_X, uWidth: 1, accent: "mod", vkCodes: [46] },
    { id: "end", label: "End", bubble: "End", row: 2, rowY: 2.25, uStart: NAV_X + 1, uWidth: 1, accent: "mod", vkCodes: [35] },
    { id: "pgdn", label: "PD", bubble: "PgDn", row: 2, rowY: 2.25, uStart: NAV_X + 2, uWidth: 1, accent: "mod", vkCodes: [34] },
    { id: "np_7", label: "7", bubble: "Num7", row: 2, rowY: 2.25, uStart: NUM_X, uWidth: 1, vkCodes: [103] },
    { id: "np_8", label: "8", bubble: "Num8", row: 2, rowY: 2.25, uStart: NUM_X + 1, uWidth: 1, vkCodes: [104] },
    { id: "np_9", label: "9", bubble: "Num9", row: 2, rowY: 2.25, uStart: NUM_X + 2, uWidth: 1, vkCodes: [105] },
    { id: "np_add", label: "+", bubble: "Num+", row: 2, rowY: 2.25, rowSpan: 2, uStart: NUM_X + 3, uWidth: 1, accent: "mod", vkCodes: [107] },
    // Row 3 (rowY=3.25): Caps A..L ; ' Enter | (nav gap) | 4 5 6 (16 keys)
    { id: "caps", label: "\u21EA", bubble: "Caps", row: 3, rowY: 3.25, uStart: 0, uWidth: 1.75, accent: "mod", vkCodes: [20] },
    { id: "a", label: "A", bubble: "A", row: 3, rowY: 3.25, uStart: 1.75, uWidth: 1, accent: "orange", vkCodes: [65] },
    { id: "s", label: "S", bubble: "S", row: 3, rowY: 3.25, uStart: 2.75, uWidth: 1, accent: "orange", vkCodes: [83] },
    { id: "d", label: "D", bubble: "D", row: 3, rowY: 3.25, uStart: 3.75, uWidth: 1, accent: "orange", vkCodes: [68] },
    { id: "f", label: "F", bubble: "F", row: 3, rowY: 3.25, uStart: 4.75, uWidth: 1, vkCodes: [70] },
    { id: "g", label: "G", bubble: "G", row: 3, rowY: 3.25, uStart: 5.75, uWidth: 1, vkCodes: [71] },
    { id: "h", label: "H", bubble: "H", row: 3, rowY: 3.25, uStart: 6.75, uWidth: 1, vkCodes: [72] },
    { id: "j", label: "J", bubble: "J", row: 3, rowY: 3.25, uStart: 7.75, uWidth: 1, vkCodes: [74] },
    { id: "k", label: "K", bubble: "K", row: 3, rowY: 3.25, uStart: 8.75, uWidth: 1, vkCodes: [75] },
    { id: "l", label: "L", bubble: "L", row: 3, rowY: 3.25, uStart: 9.75, uWidth: 1, vkCodes: [76] },
    { id: "semi", label: ";", bubble: ";", row: 3, rowY: 3.25, uStart: 10.75, uWidth: 1, vkCodes: [186] },
    { id: "quote", label: "'", bubble: "'", row: 3, rowY: 3.25, uStart: 11.75, uWidth: 1, vkCodes: [222] },
    { id: "enter", label: "\u21B5", bubble: "\u21B5", row: 3, rowY: 3.25, uStart: 12.75, uWidth: 2.25, accent: "orange", vkCodes: [13] },
    { id: "np_4", label: "4", bubble: "Num4", row: 3, rowY: 3.25, uStart: NUM_X, uWidth: 1, vkCodes: [100] },
    { id: "np_5", label: "5", bubble: "Num5", row: 3, rowY: 3.25, uStart: NUM_X + 1, uWidth: 1, vkCodes: [101] },
    { id: "np_6", label: "6", bubble: "Num6", row: 3, rowY: 3.25, uStart: NUM_X + 2, uWidth: 1, vkCodes: [102] },
    // Row 4 (rowY=4.25): LShift Z..M , . / RShift(orange) | Up | 1 2 3 NumEnter(2U tall, orange!) (17 keys)
    { id: "lshift", label: "\u21E7", bubble: "\u21E7", row: 4, rowY: 4.25, uStart: 0, uWidth: 2.25, accent: "mod", vkCodes: [160, 16] },
    { id: "z", label: "Z", bubble: "Z", row: 4, rowY: 4.25, uStart: 2.25, uWidth: 1, vkCodes: [90] },
    { id: "x", label: "X", bubble: "X", row: 4, rowY: 4.25, uStart: 3.25, uWidth: 1, vkCodes: [88] },
    { id: "c", label: "C", bubble: "C", row: 4, rowY: 4.25, uStart: 4.25, uWidth: 1, vkCodes: [67] },
    { id: "v", label: "V", bubble: "V", row: 4, rowY: 4.25, uStart: 5.25, uWidth: 1, vkCodes: [86] },
    { id: "b", label: "B", bubble: "B", row: 4, rowY: 4.25, uStart: 6.25, uWidth: 1, vkCodes: [66] },
    { id: "n", label: "N", bubble: "N", row: 4, rowY: 4.25, uStart: 7.25, uWidth: 1, vkCodes: [78] },
    { id: "m", label: "M", bubble: "M", row: 4, rowY: 4.25, uStart: 8.25, uWidth: 1, vkCodes: [77] },
    { id: "comma", label: ",", bubble: ",", row: 4, rowY: 4.25, uStart: 9.25, uWidth: 1, vkCodes: [188] },
    { id: "dot", label: ".", bubble: ".", row: 4, rowY: 4.25, uStart: 10.25, uWidth: 1, vkCodes: [190] },
    { id: "slash", label: "/", bubble: "/", row: 4, rowY: 4.25, uStart: 11.25, uWidth: 1, vkCodes: [191] },
    { id: "rshift", label: "\u21E7", bubble: "\u21E7", row: 4, rowY: 4.25, uStart: 12.25, uWidth: 2.75, accent: "mod", vkCodes: [161] },
    { id: "up", label: "\u2191", bubble: "\u2191", row: 4, rowY: 4.25, uStart: NAV_X + 1, uWidth: 1, accent: "mod", vkCodes: [38] },
    { id: "np_1", label: "1", bubble: "Num1", row: 4, rowY: 4.25, uStart: NUM_X, uWidth: 1, vkCodes: [97] },
    { id: "np_2", label: "2", bubble: "Num2", row: 4, rowY: 4.25, uStart: NUM_X + 1, uWidth: 1, vkCodes: [98] },
    { id: "np_3", label: "3", bubble: "Num3", row: 4, rowY: 4.25, uStart: NUM_X + 2, uWidth: 1, vkCodes: [99] },
    { id: "np_ent", label: "\u21B5", bubble: "Num\u21B5", row: 4, rowY: 4.25, rowSpan: 2, uStart: NUM_X + 3, uWidth: 1, accent: "mod", vkCodes: [VK_NUMPAD_ENTER] },
    // Row 5 (rowY=5.25): space-row modifiers (per platform) | Left Down Right | 0(2U) . (13 keys)
    ...IS_MAC ? SPACE_ROW_108_MAC : SPACE_ROW_108_WIN,
    { id: "left", label: "\u2190", bubble: "\u2190", row: 5, rowY: 5.25, uStart: NAV_X, uWidth: 1, accent: "mod", vkCodes: [37] },
    { id: "down", label: "\u2193", bubble: "\u2193", row: 5, rowY: 5.25, uStart: NAV_X + 1, uWidth: 1, accent: "mod", vkCodes: [40] },
    { id: "right", label: "\u2192", bubble: "\u2192", row: 5, rowY: 5.25, uStart: NAV_X + 2, uWidth: 1, accent: "mod", vkCodes: [39] },
    { id: "np_0", label: "0", bubble: "Num0", row: 5, rowY: 5.25, uStart: NUM_X, uWidth: 2, vkCodes: [96] },
    { id: "np_dot", label: ".", bubble: "Num.", row: 5, rowY: 5.25, uStart: NUM_X + 2, uWidth: 1, vkCodes: [110] }
  ];
  var NUM98_X = 15.5;
  var SPACE_ROW_98_WIN = [
    { id: "lctrl", label: "Ctrl", bubble: "Ctrl", row: 5, rowY: 5.25, uStart: 0, uWidth: 1.25, accent: "mod", vkCodes: [162, 17] },
    { id: "lwin", label: "Win", bubble: "Win", row: 5, rowY: 5.25, uStart: 1.25, uWidth: 1.25, accent: "mod", vkCodes: [91] },
    { id: "lalt", label: "Alt", bubble: "Alt", row: 5, rowY: 5.25, uStart: 2.5, uWidth: 1.25, accent: "mod", vkCodes: [164, 18] },
    { id: "space", label: "\u2423", bubble: "\u2423", row: 5, rowY: 5.25, uStart: 3.75, uWidth: 6.25, vkCodes: [32] },
    { id: "ralt", label: "Alt", bubble: "Alt", row: 5, rowY: 5.25, uStart: 10, uWidth: 1, accent: "mod", vkCodes: [165] },
    { id: "fn", label: "Fn", bubble: "Fn", row: 5, rowY: 5.25, uStart: 11, uWidth: 1, accent: "mod", vkCodes: [92, 93] },
    { id: "rctrl", label: "Ctrl", bubble: "Ctrl", row: 5, rowY: 5.25, uStart: 12, uWidth: 1, accent: "mod", vkCodes: [163] }
  ];
  var SPACE_ROW_98_MAC = [
    { id: "lctrl", label: "\u2303", bubble: "\u2303", row: 5, rowY: 5.25, uStart: 0, uWidth: 1.25, accent: "mod", vkCodes: [162, 17] },
    { id: "lalt", label: "\u2325", bubble: "\u2325", row: 5, rowY: 5.25, uStart: 1.25, uWidth: 1.25, accent: "mod", vkCodes: [164, 18] },
    { id: "lwin", label: "\u2318", bubble: "\u2318", row: 5, rowY: 5.25, uStart: 2.5, uWidth: 1.25, accent: "mod", vkCodes: [91] },
    { id: "space", label: "\u2423", bubble: "\u2423", row: 5, rowY: 5.25, uStart: 3.75, uWidth: 6.25, vkCodes: [32] },
    { id: "rwin", label: "\u2318", bubble: "\u2318", row: 5, rowY: 5.25, uStart: 10, uWidth: 1, accent: "mod", vkCodes: [92, 93] },
    { id: "ralt", label: "\u2325", bubble: "\u2325", row: 5, rowY: 5.25, uStart: 11, uWidth: 1, accent: "mod", vkCodes: [165] },
    { id: "rctrl", label: "\u2303", bubble: "\u2303", row: 5, rowY: 5.25, uStart: 12, uWidth: 1, accent: "mod", vkCodes: [163] }
  ];
  var KEYBOARD_KEYS_98 = [
    // Row 0 (rowY=0): Esc + F1..F12 + Ins Del PgUp PgDn above Numpad (17 keys)
    { id: "esc", label: "Esc", bubble: "Esc", row: 0, rowY: 0, uStart: 0, uWidth: 1, accent: "mod", vkCodes: [27] },
    { id: "f1", label: "F1", bubble: "F1", row: 0, rowY: 0, uStart: 2, uWidth: 1, vkCodes: [112] },
    { id: "f2", label: "F2", bubble: "F2", row: 0, rowY: 0, uStart: 3, uWidth: 1, vkCodes: [113] },
    { id: "f3", label: "F3", bubble: "F3", row: 0, rowY: 0, uStart: 4, uWidth: 1, vkCodes: [114] },
    { id: "f4", label: "F4", bubble: "F4", row: 0, rowY: 0, uStart: 5, uWidth: 1, vkCodes: [115] },
    { id: "f5", label: "F5", bubble: "F5", row: 0, rowY: 0, uStart: 6.5, uWidth: 1, accent: "mod", vkCodes: [116] },
    { id: "f6", label: "F6", bubble: "F6", row: 0, rowY: 0, uStart: 7.5, uWidth: 1, accent: "mod", vkCodes: [117] },
    { id: "f7", label: "F7", bubble: "F7", row: 0, rowY: 0, uStart: 8.5, uWidth: 1, accent: "mod", vkCodes: [118] },
    { id: "f8", label: "F8", bubble: "F8", row: 0, rowY: 0, uStart: 9.5, uWidth: 1, accent: "mod", vkCodes: [119] },
    { id: "f9", label: "F9", bubble: "F9", row: 0, rowY: 0, uStart: 11, uWidth: 1, vkCodes: [120] },
    { id: "f10", label: "F10", bubble: "F10", row: 0, rowY: 0, uStart: 12, uWidth: 1, vkCodes: [121] },
    { id: "f11", label: "F11", bubble: "F11", row: 0, rowY: 0, uStart: 13, uWidth: 1, vkCodes: [122] },
    { id: "f12", label: "F12", bubble: "F12", row: 0, rowY: 0, uStart: 14, uWidth: 1, vkCodes: [123] },
    { id: "ins", label: "Ins", bubble: "Ins", row: 0, rowY: 0, uStart: NUM98_X, uWidth: 1, accent: "mod", vkCodes: [45] },
    { id: "del", label: "Del", bubble: "Del", row: 0, rowY: 0, uStart: NUM98_X + 1, uWidth: 1, accent: "mod", vkCodes: [46] },
    { id: "pgup", label: "PU", bubble: "PgUp", row: 0, rowY: 0, uStart: NUM98_X + 2, uWidth: 1, accent: "mod", vkCodes: [33] },
    { id: "pgdn", label: "PD", bubble: "PgDn", row: 0, rowY: 0, uStart: NUM98_X + 3, uWidth: 1, accent: "mod", vkCodes: [34] },
    // Row 1 (rowY=1.25): ` 1..0 - = Backspace | Num / * - (18 keys)
    { id: "grave", label: "`", bubble: "`", row: 1, rowY: 1.25, uStart: 0, uWidth: 1, vkCodes: [192] },
    { id: "1", label: "1", bubble: "1", row: 1, rowY: 1.25, uStart: 1, uWidth: 1, vkCodes: [49] },
    { id: "2", label: "2", bubble: "2", row: 1, rowY: 1.25, uStart: 2, uWidth: 1, vkCodes: [50] },
    { id: "3", label: "3", bubble: "3", row: 1, rowY: 1.25, uStart: 3, uWidth: 1, vkCodes: [51] },
    { id: "4", label: "4", bubble: "4", row: 1, rowY: 1.25, uStart: 4, uWidth: 1, vkCodes: [52] },
    { id: "5", label: "5", bubble: "5", row: 1, rowY: 1.25, uStart: 5, uWidth: 1, vkCodes: [53] },
    { id: "6", label: "6", bubble: "6", row: 1, rowY: 1.25, uStart: 6, uWidth: 1, vkCodes: [54] },
    { id: "7", label: "7", bubble: "7", row: 1, rowY: 1.25, uStart: 7, uWidth: 1, vkCodes: [55] },
    { id: "8", label: "8", bubble: "8", row: 1, rowY: 1.25, uStart: 8, uWidth: 1, vkCodes: [56] },
    { id: "9", label: "9", bubble: "9", row: 1, rowY: 1.25, uStart: 9, uWidth: 1, vkCodes: [57] },
    { id: "0", label: "0", bubble: "0", row: 1, rowY: 1.25, uStart: 10, uWidth: 1, vkCodes: [48] },
    { id: "minus", label: "-", bubble: "-", row: 1, rowY: 1.25, uStart: 11, uWidth: 1, vkCodes: [189] },
    { id: "equal", label: "=", bubble: "=", row: 1, rowY: 1.25, uStart: 12, uWidth: 1, vkCodes: [187] },
    { id: "bs", label: "\u232B", bubble: "\u232B", row: 1, rowY: 1.25, uStart: 13, uWidth: 2, accent: "mod", vkCodes: [8] },
    { id: "numlk", label: "Num", bubble: "Num", row: 1, rowY: 1.25, uStart: NUM98_X, uWidth: 1, accent: "mod", vkCodes: [144] },
    { id: "np_div", label: "/", bubble: "Num/", row: 1, rowY: 1.25, uStart: NUM98_X + 1, uWidth: 1, accent: "mod", vkCodes: [111] },
    { id: "np_mul", label: "*", bubble: "Num*", row: 1, rowY: 1.25, uStart: NUM98_X + 2, uWidth: 1, accent: "mod", vkCodes: [106] },
    { id: "np_sub", label: "-", bubble: "Num-", row: 1, rowY: 1.25, uStart: NUM98_X + 3, uWidth: 1, accent: "mod", vkCodes: [109] },
    // Row 2 (rowY=2.25): Tab Q..P [ ] \ | 7 8 9 +(2U tall) (18 keys)
    { id: "tab", label: "\u21B9", bubble: "Tab", row: 2, rowY: 2.25, uStart: 0, uWidth: 1.5, accent: "mod", vkCodes: [9] },
    { id: "q", label: "Q", bubble: "Q", row: 2, rowY: 2.25, uStart: 1.5, uWidth: 1, vkCodes: [81] },
    { id: "w", label: "W", bubble: "W", row: 2, rowY: 2.25, uStart: 2.5, uWidth: 1, accent: "orange", vkCodes: [87] },
    { id: "e", label: "E", bubble: "E", row: 2, rowY: 2.25, uStart: 3.5, uWidth: 1, vkCodes: [69] },
    { id: "r", label: "R", bubble: "R", row: 2, rowY: 2.25, uStart: 4.5, uWidth: 1, vkCodes: [82] },
    { id: "t", label: "T", bubble: "T", row: 2, rowY: 2.25, uStart: 5.5, uWidth: 1, vkCodes: [84] },
    { id: "y", label: "Y", bubble: "Y", row: 2, rowY: 2.25, uStart: 6.5, uWidth: 1, vkCodes: [89] },
    { id: "u", label: "U", bubble: "U", row: 2, rowY: 2.25, uStart: 7.5, uWidth: 1, vkCodes: [85] },
    { id: "i", label: "I", bubble: "I", row: 2, rowY: 2.25, uStart: 8.5, uWidth: 1, vkCodes: [73] },
    { id: "o", label: "O", bubble: "O", row: 2, rowY: 2.25, uStart: 9.5, uWidth: 1, vkCodes: [79] },
    { id: "p", label: "P", bubble: "P", row: 2, rowY: 2.25, uStart: 10.5, uWidth: 1, vkCodes: [80] },
    { id: "lb", label: "[", bubble: "[", row: 2, rowY: 2.25, uStart: 11.5, uWidth: 1, vkCodes: [219] },
    { id: "rb", label: "]", bubble: "]", row: 2, rowY: 2.25, uStart: 12.5, uWidth: 1, vkCodes: [221] },
    { id: "bslash", label: "\\", bubble: "\\", row: 2, rowY: 2.25, uStart: 13.5, uWidth: 1.5, accent: "mod", vkCodes: [220] },
    { id: "np_7", label: "7", bubble: "Num7", row: 2, rowY: 2.25, uStart: NUM98_X, uWidth: 1, vkCodes: [103, 36] },
    { id: "np_8", label: "8", bubble: "Num8", row: 2, rowY: 2.25, uStart: NUM98_X + 1, uWidth: 1, vkCodes: [104] },
    { id: "np_9", label: "9", bubble: "Num9", row: 2, rowY: 2.25, uStart: NUM98_X + 2, uWidth: 1, vkCodes: [105] },
    { id: "np_add", label: "+", bubble: "Num+", row: 2, rowY: 2.25, rowSpan: 2, uStart: NUM98_X + 3, uWidth: 1, accent: "mod", vkCodes: [107] },
    // Row 3 (rowY=3.25): Caps A..L ; ' Enter | 4 5 6 (16 keys)
    { id: "caps", label: "\u21EA", bubble: "Caps", row: 3, rowY: 3.25, uStart: 0, uWidth: 1.75, accent: "mod", vkCodes: [20] },
    { id: "a", label: "A", bubble: "A", row: 3, rowY: 3.25, uStart: 1.75, uWidth: 1, accent: "orange", vkCodes: [65] },
    { id: "s", label: "S", bubble: "S", row: 3, rowY: 3.25, uStart: 2.75, uWidth: 1, accent: "orange", vkCodes: [83] },
    { id: "d", label: "D", bubble: "D", row: 3, rowY: 3.25, uStart: 3.75, uWidth: 1, accent: "orange", vkCodes: [68] },
    { id: "f", label: "F", bubble: "F", row: 3, rowY: 3.25, uStart: 4.75, uWidth: 1, vkCodes: [70] },
    { id: "g", label: "G", bubble: "G", row: 3, rowY: 3.25, uStart: 5.75, uWidth: 1, vkCodes: [71] },
    { id: "h", label: "H", bubble: "H", row: 3, rowY: 3.25, uStart: 6.75, uWidth: 1, vkCodes: [72] },
    { id: "j", label: "J", bubble: "J", row: 3, rowY: 3.25, uStart: 7.75, uWidth: 1, vkCodes: [74] },
    { id: "k", label: "K", bubble: "K", row: 3, rowY: 3.25, uStart: 8.75, uWidth: 1, vkCodes: [75] },
    { id: "l", label: "L", bubble: "L", row: 3, rowY: 3.25, uStart: 9.75, uWidth: 1, vkCodes: [76] },
    { id: "semi", label: ";", bubble: ";", row: 3, rowY: 3.25, uStart: 10.75, uWidth: 1, vkCodes: [186] },
    { id: "quote", label: "'", bubble: "'", row: 3, rowY: 3.25, uStart: 11.75, uWidth: 1, vkCodes: [222] },
    { id: "enter", label: "\u21B5", bubble: "\u21B5", row: 3, rowY: 3.25, uStart: 12.75, uWidth: 2.25, accent: "orange", vkCodes: [13] },
    { id: "np_4", label: "4", bubble: "Num4", row: 3, rowY: 3.25, uStart: NUM98_X, uWidth: 1, vkCodes: [100] },
    { id: "np_5", label: "5", bubble: "Num5", row: 3, rowY: 3.25, uStart: NUM98_X + 1, uWidth: 1, vkCodes: [101] },
    { id: "np_6", label: "6", bubble: "Num6", row: 3, rowY: 3.25, uStart: NUM98_X + 2, uWidth: 1, vkCodes: [102] },
    // Row 4 (rowY=4.25): LShift Z..M , . / RShift(1.75U orange) | Up | 1 2 3 NumEnter(2U tall, orange) (17 keys)
    { id: "lshift", label: "\u21E7", bubble: "\u21E7", row: 4, rowY: 4.25, uStart: 0, uWidth: 2.25, accent: "mod", vkCodes: [160, 16] },
    { id: "z", label: "Z", bubble: "Z", row: 4, rowY: 4.25, uStart: 2.25, uWidth: 1, vkCodes: [90] },
    { id: "x", label: "X", bubble: "X", row: 4, rowY: 4.25, uStart: 3.25, uWidth: 1, vkCodes: [88] },
    { id: "c", label: "C", bubble: "C", row: 4, rowY: 4.25, uStart: 4.25, uWidth: 1, vkCodes: [67] },
    { id: "v", label: "V", bubble: "V", row: 4, rowY: 4.25, uStart: 5.25, uWidth: 1, vkCodes: [86] },
    { id: "b", label: "B", bubble: "B", row: 4, rowY: 4.25, uStart: 6.25, uWidth: 1, vkCodes: [66] },
    { id: "n", label: "N", bubble: "N", row: 4, rowY: 4.25, uStart: 7.25, uWidth: 1, vkCodes: [78] },
    { id: "m", label: "M", bubble: "M", row: 4, rowY: 4.25, uStart: 8.25, uWidth: 1, vkCodes: [77] },
    { id: "comma", label: ",", bubble: ",", row: 4, rowY: 4.25, uStart: 9.25, uWidth: 1, vkCodes: [188] },
    { id: "dot", label: ".", bubble: ".", row: 4, rowY: 4.25, uStart: 10.25, uWidth: 1, vkCodes: [190] },
    { id: "slash", label: "/", bubble: "/", row: 4, rowY: 4.25, uStart: 11.25, uWidth: 1, vkCodes: [191] },
    { id: "rshift", label: "\u21E7", bubble: "\u21E7", row: 4, rowY: 4.25, uStart: 12.25, uWidth: 1.75, accent: "mod", vkCodes: [161] },
    { id: "up", label: "\u2191", bubble: "\u2191", row: 4, rowY: 4.25, uStart: 14.25, uWidth: 1, accent: "mod", vkCodes: [38] },
    { id: "np_1", label: "1", bubble: "Num1", row: 4, rowY: 4.25, uStart: NUM98_X, uWidth: 1, vkCodes: [97, 35] },
    { id: "np_2", label: "2", bubble: "Num2", row: 4, rowY: 4.25, uStart: NUM98_X + 1, uWidth: 1, vkCodes: [98] },
    { id: "np_3", label: "3", bubble: "Num3", row: 4, rowY: 4.25, uStart: NUM98_X + 2, uWidth: 1, vkCodes: [99] },
    { id: "np_ent", label: "\u21B5", bubble: "Num\u21B5", row: 4, rowY: 4.25, rowSpan: 2, uStart: NUM98_X + 3, uWidth: 1, accent: "mod", vkCodes: [VK_NUMPAD_ENTER] },
    // Row 5 (rowY=5.25): space-row modifiers (per platform) | Left Down Right | 0(1U) . (12 keys)
    ...IS_MAC ? SPACE_ROW_98_MAC : SPACE_ROW_98_WIN,
    { id: "left", label: "\u2190", bubble: "\u2190", row: 5, rowY: 5.25, uStart: 13.25, uWidth: 1, accent: "mod", vkCodes: [37] },
    { id: "down", label: "\u2193", bubble: "\u2193", row: 5, rowY: 5.25, uStart: 14.25, uWidth: 1, accent: "mod", vkCodes: [40] },
    { id: "right", label: "\u2192", bubble: "\u2192", row: 5, rowY: 5.25, uStart: 15.25, uWidth: 1, accent: "mod", vkCodes: [39] },
    { id: "np_0", label: "0", bubble: "Num0", row: 5, rowY: 5.25, uStart: NUM98_X + 1, uWidth: 1, vkCodes: [96] },
    { id: "np_dot", label: ".", bubble: "Num.", row: 5, rowY: 5.25, uStart: NUM98_X + 2, uWidth: 1, vkCodes: [110] }
  ];
  var KEYBOARD_LAYOUTS = {
    "65": {
      id: "65",
      totalUnits: 15,
      totalRows: 5,
      keys: KEYBOARD_KEYS_65
    },
    "98": {
      id: "98",
      totalUnits: 19.5,
      totalRows: 6.25,
      keys: KEYBOARD_KEYS_98
    },
    "108": {
      id: "108",
      totalUnits: 22.7,
      totalRows: 6.25,
      keys: KEYBOARD_KEYS_108
    },
    macbook: MACBOOK_LAYOUT
  };
  var vkLookups = {
    "65": /* @__PURE__ */ new Map(),
    "98": /* @__PURE__ */ new Map(),
    "108": /* @__PURE__ */ new Map(),
    macbook: /* @__PURE__ */ new Map()
  };
  for (const layoutId of ["65", "98", "108", "macbook"]) {
    for (const key of KEYBOARD_LAYOUTS[layoutId].keys) {
      for (const vk of key.vkCodes) {
        vkLookups[layoutId].set(vk, key);
      }
    }
  }
  function getKeyboardLayout(layoutId) {
    var _a;
    return (_a = KEYBOARD_LAYOUTS[layoutId]) != null ? _a : KEYBOARD_LAYOUTS["65"];
  }
  function resolveKeyByVk(vk, layoutId = "65") {
    var _a;
    const direct = vkLookups[layoutId].get(vk);
    if (direct) return direct;
    if (layoutId === "65" && vk >= 112 && vk <= 135) {
      const idx = Math.min(12, Math.max(1, vk - 111));
      return (_a = KEYBOARD_KEYS_65[idx]) != null ? _a : KEYBOARD_KEYS_65[0];
    }
    return null;
  }
  function compactAliasBubble(vk) {
    if (vk >= 112 && vk <= 123) {
      return `F${vk - 111}`;
    }
    if (vk === 192) return "`";
    if (vk === 46) return "Del";
    if (vk === 36) return "Home";
    if (vk === 35) return "End";
    if (vk === 33) return "PgUp";
    if (vk === 34) return "PgDn";
  }
  function formatBubbleForVk(vk, spec, layoutId) {
    const aliasBubble = compactAliasBubble(vk);
    if (layoutId === "65") {
      if (vk === 45) return "Ins";
      if (vk === 107) return "+";
      if (vk === 163 && (spec == null ? void 0 : spec.id) === "ralt") return "Ctrl";
      if (aliasBubble) return aliasBubble;
    }
    return (spec == null ? void 0 : spec.bubble) || aliasBubble || (vk === VK_NUMPAD_ENTER ? "Num\u21B5" : "");
  }

  // ../../../projects/DadaKitty-src/src/macbookFinish.ts
  var macbookFinishes = {
    black: {
      top: "#27282c",
      side: "#141519",
      ink: "#f1f1f3",
      plate: "#35363b",
      shell: "#a5a8b0",
      base: "#737781",
      bezel: "#b2b5bd"
    },
    white: {
      top: "#f7f7f5",
      side: "#c2c5c8",
      ink: "#2b3036",
      plate: "#9a9ea4",
      shell: "#d5d8da",
      base: "#a7adb1",
      bezel: "#e0e2e3"
    }
  };

  // ../../../projects/DadaKitty-src/src/macbookLegend.ts
  var sun = "M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2M17 12a5 5 0 1 1-10 0 5 5 0 0 1 10 0Z";
  var speaker = "M3 9h4l5-4v14l-5-4H3Z";
  var icons = {
    f1: sun,
    f2: sun,
    f3: "M2 4h12v8H2ZM16 5h6v6h-6ZM8 14h13v7H8Z",
    f4: "M16 10a6 6 0 1 1-12 0 6 6 0 1 1 12 0Zm-1 5 6 6",
    f5: "M9 6a3 3 0 0 1 6 0v6a3 3 0 0 1-6 0ZM6 11v1a6 6 0 0 0 12 0v-1m-6 7v4m-4 0h8",
    f6: "M20 16A9 9 0 0 1 8 4a9 9 0 1 0 12 12Z",
    f7: "M11 6 3 12l8 6Zm10 0-8 6 8 6Z",
    f8: "M4 5v14l9-7ZM16 5v14m4-14v14",
    f9: "M3 6v12l8-6Zm10 0v12l8-6Z",
    f10: speaker + "M16 9l6 6m0-6-6 6",
    f11: speaker + "M16 9q3 3 0 6",
    f12: speaker + "M15 9q3 3 0 6m3-9q6 6 0 12",
    fn: "M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM2 12h20M12 2q-10 10 0 20 10-10 0-20Z"
  };
  var paths = /* @__PURE__ */ new Map();
  var symbols = { control: "\u2303", option: "\u2325", command: "\u2318" };
  var shifted = {
    grave: "~",
    "1": "!",
    "2": "@",
    "3": "#",
    "4": "$",
    "5": "%",
    "6": "^",
    "7": "&",
    "8": "*",
    "9": "(",
    "0": ")",
    minus: "_",
    equal: "+",
    lb: "{",
    rb: "}",
    bslash: "|",
    semi: ":",
    quote: '"',
    comma: "<",
    dot: ">",
    slash: "?"
  };
  function paintMacBookLegend(ctx, key, width, height, rotated, ink = "#f1f1f3") {
    var _a;
    ctx.save();
    if (rotated) ctx.rotate(Math.PI);
    ctx.strokeStyle = ctx.fillStyle = ink;
    ctx.lineCap = ctx.lineJoin = "round";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    const unit = Math.min(width / key.uWidth, height / ((_a = key.rowSpan) != null ? _a : 1));
    const text = (value, size, y) => {
      ctx.font = `500 ${size}px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif`;
      ctx.fillText(value, 0, y, width * 0.89);
    };
    if (key.id === "touchid") {
      ctx.lineWidth = unit * 0.055;
      ctx.strokeStyle = "#696a70";
      ctx.beginPath();
      ctx.arc(0, 0, unit * 0.32, 0, Math.PI * 2);
      ctx.stroke();
    } else if (icons[key.id]) {
      const size = unit * (key.id === "f1" ? 0.37 : 0.48);
      let path = paths.get(key.id);
      if (!path) {
        path = new Path2D(icons[key.id]);
        paths.set(key.id, path);
      }
      ctx.save();
      ctx.translate(-size / 2, -height * 0.16 - size / 2);
      ctx.scale(size / 24, size / 24);
      ctx.lineWidth = 1.9;
      ctx.stroke(path);
      ctx.restore();
      text(key.label, unit * 0.24, height * 0.29);
    } else if (symbols[key.label] || shifted[key.id]) {
      text(symbols[key.label] || shifted[key.id], unit * 0.39, -height * 0.19);
      text(key.label, unit * (key.label.length > 1 ? 0.23 : 0.34), height * 0.26);
    } else if (key.label) {
      const size = key.rowSpan === 0.5 ? height * 0.78 : unit * (key.label.length > 1 ? 0.32 : 0.54);
      text(key.label, size, 0);
    }
    ctx.restore();
  }

  // ../../../projects/DadaKitty-src/src/trackpad.ts
  var PAD_DEPTH_RATIO = 114.9 / 160;
  function padCenterDepth(keyboardDepth, padDepth) {
    return (padDepth - keyboardDepth) / 2;
  }
  var PAD_USABLE = 0.9;
  var PRESS_MS = 220;
  var MARK_MS = 800;
  var NATIVE_CONTACT_GRACE_MS = 450;
  var HOLD_LAST_TOUCH_MS = 900;
  var POINTER_FALLBACK_TTL_MS = 4e3;
  var WHEEL_GLIDE_TTL_MS = 1400;
  function clamp(v, lo, hi) {
    return v < lo ? lo : v > hi ? hi : v;
  }
  function contactCentroid(points) {
    if (points.length === 0) return void 0;
    if (points.length === 1) return points[0];
    let sx = 0;
    let sy = 0;
    for (let i = 0; i < points.length; i++) {
      sx += points[i].x;
      sy += points[i].y;
    }
    return {
      id: points[0].id,
      x: sx / points.length,
      y: sy / points.length
    };
  }
  function drawClickMark(ctx, radius) {
    ctx.beginPath();
    ctx.arc(0, 0, radius * 0.77, 0, Math.PI * 2);
    ctx.lineWidth = radius * 0.39;
    ctx.strokeStyle = "#fff";
    ctx.stroke();
    ctx.lineWidth = radius * 0.22;
    ctx.strokeStyle = "#1555bd";
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(0, 0, radius * 0.24, 0, Math.PI * 2);
    ctx.fillStyle = "#103878";
    ctx.fill();
    ctx.lineWidth = radius * 0.12;
    ctx.strokeStyle = "#fff";
    ctx.stroke();
  }
  var Trackpad = class {
    constructor() {
      __publicField(this, "enabled", false);
      __publicField(this, "points", []);
      __publicField(this, "clickPoint");
      __publicField(this, "clickedAt", -Infinity);
      __publicField(this, "lastNativePoint");
      __publicField(this, "lastNativeAt", -Infinity);
      __publicField(this, "fallbackPoint");
      __publicField(this, "fallbackAt", -Infinity);
      __publicField(this, "wheelOffsetY", 0);
      __publicField(this, "lastWheelAt", -Infinity);
    }
    setEnabled(enabled) {
      if (this.enabled === enabled) return;
      this.enabled = enabled;
      this.points = [];
      this.clickedAt = -Infinity;
      this.clickPoint = void 0;
      this.lastNativePoint = void 0;
      this.lastNativeAt = -Infinity;
      this.fallbackPoint = void 0;
      this.fallbackAt = -Infinity;
      this.wheelOffsetY = 0;
      this.lastWheelAt = -Infinity;
    }
    setContacts(points, now = performance.now()) {
      this.points = points;
      const centroid = contactCentroid(points);
      if (centroid) {
        this.lastNativePoint = centroid;
        this.lastNativeAt = now;
        this.wheelOffsetY = 0;
      }
    }
    onPointerMove(nx, ny, now = performance.now()) {
      if (!this.enabled) return;
      this.fallbackPoint = {
        id: -1,
        x: clamp(nx, 0.06, 0.94),
        y: clamp(ny, 0.06, 0.94)
      };
      this.fallbackAt = now;
      this.wheelOffsetY = 0;
    }
    onScroll(delta, now = performance.now()) {
      if (!this.enabled || !Number.isFinite(delta) || delta === 0) return;
      if (this.points.length > 0 || now - this.lastNativeAt < NATIVE_CONTACT_GRACE_MS) {
        return;
      }
      const prevElapsed = Math.max(0, now - this.lastWheelAt);
      const decayed = prevElapsed < WHEEL_GLIDE_TTL_MS ? this.wheelOffsetY * Math.exp(-prevElapsed / 260) : 0;
      const step = Math.tanh(delta / 24) * 0.14;
      this.wheelOffsetY = clamp(decayed + step, -0.36, 0.36);
      this.lastWheelAt = now;
      if (!this.fallbackPoint) {
        this.fallbackPoint = { id: -1, x: 0.5, y: 0.5 };
      }
    }
    press(point, now = performance.now()) {
      var _a;
      this.clickPoint = (_a = point != null ? point : contactCentroid(this.points)) != null ? _a : this.getTarget(now);
      this.clickedAt = now;
    }
    get pressed() {
      return performance.now() - this.clickedAt < PRESS_MS;
    }
    clickMark(now = performance.now()) {
      const progress = (now - this.clickedAt) / MARK_MS;
      if (!this.enabled || !this.clickPoint || progress < 0 || progress >= 1) return;
      return {
        point: this.clickPoint,
        scale: 1 + 0.32 * progress,
        opacity: Math.min(1, (1 - progress) * 3)
      };
    }
    getTarget(now = performance.now()) {
      const live = contactCentroid(this.points);
      if (live) return live;
      if (now - this.clickedAt < PRESS_MS && this.clickPoint && this.clickedAt >= this.lastNativeAt) {
        return this.clickPoint;
      }
      const nativeAge = now - this.lastNativeAt;
      if (this.lastNativePoint && nativeAge < NATIVE_CONTACT_GRACE_MS) {
        return this.lastNativePoint;
      }
      const wheelAge = now - this.lastWheelAt;
      const hasRecentWheel = wheelAge < WHEEL_GLIDE_TTL_MS;
      const hasRecentPointer = now - this.fallbackAt < POINTER_FALLBACK_TTL_MS;
      if (this.fallbackPoint && (hasRecentPointer || hasRecentWheel)) {
        const wy = hasRecentWheel ? this.wheelOffsetY * Math.exp(-Math.max(0, wheelAge) / 260) : 0;
        return {
          id: -1,
          x: clamp(this.fallbackPoint.x, 0.06, 0.94),
          y: clamp(this.fallbackPoint.y + wy, 0.08, 0.92)
        };
      }
      if (this.lastNativePoint && nativeAge < HOLD_LAST_TOUCH_MS) {
        return this.lastNativePoint;
      }
      return void 0;
    }
    get target() {
      return this.getTarget();
    }
  };
  function padPosition(point, catFacing, width, depth) {
    var _a, _b;
    const direction = catFacing ? -1 : 1;
    return {
      x: (((_a = point == null ? void 0 : point.x) != null ? _a : 0.5) - 0.5) * width * direction,
      y: (((_b = point == null ? void 0 : point.y) != null ? _b : 0.5) - 0.5) * depth * direction
    };
  }

  // asset-stub:./assets/audio/purr.mp3?url
  var purr_default = "data:,";

  // asset-stub:./assets/audio/tail_poke_yowl.mp3?url
  var tail_poke_yowl_default = "data:,";

  // asset-stub:./assets/audio/handover_yowl.mp3?url
  var handover_yowl_default = "data:,";

  // ../../../projects/DadaKitty-src/src/handoverLite/yowl.json
  var yowl_default = {
    cueSeconds: 0.76,
    sourceRate: 22050,
    leftCenter: 28082,
    rightCenter: 57802,
    crossfadeSamples: 224
  };

  // ../../../projects/DadaKitty-src/src/audio.ts
  var KEY_DOWN_SLOTS = ["k0", "k1", "k2", "k3", "k4", "k5", "k6", "k7"];
  var KEY_UP_SLOTS = ["up0", "up1", "up2", "up3"];
  var ALL_TYPING_SLOTS = [
    "k0",
    "k1",
    "k2",
    "k3",
    "k4",
    "k5",
    "k6",
    "k7",
    "up0",
    "up1",
    "up2",
    "up3",
    "space0",
    "space1",
    "space_up",
    "enter",
    "enter_up",
    "backspace",
    "mouse_down0",
    "mouse_up0",
    "mouse_down1"
  ];
  var TYPING_SOUND_URLS = {};
  function getTypingSoundUrl(slot) {
    return TYPING_SOUND_URLS[`./assets/audio/typing/${slot}.mp3`];
  }
  var CatAudio = class _CatAudio {
    constructor() {
      __publicField(this, "ctx", null);
      __publicField(this, "enabled", true);
      __publicField(this, "idlePurrEnabled", false);
      __publicField(this, "typingSoundEnabled", false);
      __publicField(this, "masterVolume", 1);
      __publicField(this, "muted", false);
      __publicField(this, "graphReady", false);
      __publicField(this, "outputGain", null);
      __publicField(this, "purrGain", null);
      __publicField(this, "purrFilter", null);
      __publicField(this, "purrSource", null);
      __publicField(this, "purrBuffer", null);
      __publicField(this, "purrFallbackBuffer", null);
      __publicField(this, "purrDecodePromise", null);
      __publicField(this, "purrDecodeFailedCtx", null);
      __publicField(this, "tailYowlBuffer", null);
      __publicField(this, "tailYowlDecodePromise", null);
      __publicField(this, "tailYowlDecodeFailedCtx", null);
      __publicField(this, "tailYowlDecodeRetryAfterMs", 0);
      __publicField(this, "tailYowlSource", null);
      __publicField(this, "tailYowlGain", null);
      __publicField(this, "yowlBuffer", null);
      __publicField(this, "shortYowlBuffer", null);
      __publicField(this, "yowlDecodePromise", null);
      __publicField(this, "yowlDecodeFailedCtx", null);
      __publicField(this, "yowlSource", null);
      __publicField(this, "yowlGain", null);
      __publicField(this, "yowlRequest", 0);
      __publicField(this, "purrStopTimer", null);
      __publicField(this, "currentIntensity", 0);
      __publicField(this, "currentPurrTone", "normal");
      __publicField(this, "deviceWatcherAttached", false);
      __publicField(this, "visibilityWatcherAttached", false);
      __publicField(this, "pendingRebuildOnActivity", false);
      __publicField(this, "lastHealthRealMs", 0);
      __publicField(this, "lastHealthCtxTime", 0);
      __publicField(this, "suspendedSinceMs", 0);
      __publicField(this, "lastForcedRebuildMs", 0);
      __publicField(this, "rebuildTimer", null);
      __publicField(this, "idleCloseTimer", null);
      __publicField(this, "rareBufferSweepTimer", null);
      __publicField(this, "typingBuffers", null);
      __publicField(this, "typingDecodePromise", null);
      __publicField(this, "typingDecodeFailedCtx", null);
      __publicField(this, "typingDecodeRetryAfterMs", 0);
      __publicField(this, "keyDownIndex", 0);
      __publicField(this, "keyUpIndex", 0);
      __publicField(this, "spaceIndex", 0);
    }
    getEffectiveVolume() {
      return this.muted ? 0 : this.masterVolume;
    }
    isEffectivelyMuted() {
      return this.muted || this.masterVolume <= 1e-3;
    }
    syncOutputGain() {
      const out = this.outputGain;
      const ctx = this.ctx;
      if (!out || !ctx || ctx.state === "closed") return;
      const target = this.getEffectiveVolume();
      try {
        const now = ctx.currentTime;
        if (Number.isFinite(now)) {
          out.gain.setTargetAtTime(target, now, 0.015);
        } else {
          out.gain.value = target;
        }
      } catch (e) {
        try {
          out.gain.value = target;
        } catch (e2) {
        }
      }
    }
    getMasterOutput(ctx) {
      if (!this.outputGain) {
        const g = ctx.createGain();
        g.gain.value = this.getEffectiveVolume();
        g.connect(ctx.destination);
        this.outputGain = g;
      }
      return this.outputGain;
    }
    setMasterVolume(volume) {
      const normalized = typeof volume === "number" && Number.isFinite(volume) ? Math.max(0, Math.min(1, volume >= 10 && volume <= 100 ? volume / 100 : volume)) : 1;
      this.masterVolume = normalized;
      this.syncOutputGain();
      if (this.isEffectivelyMuted()) {
        this.setPurrIntensity(0);
        this.stopTailPokeYowl();
        this.stopHandoverYowl();
        this.teardownIfAllSilent();
      }
    }
    setMuted(muted) {
      const next = Boolean(muted);
      this.muted = next;
      this.syncOutputGain();
      if (this.isEffectivelyMuted()) {
        this.setPurrIntensity(0);
        this.stopTailPokeYowl();
        this.stopHandoverYowl();
        this.teardownIfAllSilent();
      }
    }
    setEnabled(enabled) {
      this.enabled = enabled;
      if (!enabled) {
        if (this.currentPurrTone !== "knead") {
          this.setPurrIntensity(0);
        }
        this.stopTailPokeYowl();
        this.stopHandoverYowl();
        this.teardownIfAllSilent();
      }
    }
    setIdlePurrEnabled(enabled) {
      this.idlePurrEnabled = Boolean(enabled);
      if (!this.idlePurrEnabled && this.currentPurrTone === "knead" && this.currentIntensity > 0.01) {
        this.setPurrIntensity(0, "knead");
      }
      this.teardownIfAllSilent();
    }
    setTypingSoundEnabled(enabled) {
      const next = Boolean(enabled);
      if (this.typingSoundEnabled === next) return;
      this.typingSoundEnabled = next;
      if (!next) {
        this.typingBuffers = null;
        this.typingDecodePromise = null;
        this.typingDecodeFailedCtx = null;
        this.teardownIfAllSilent();
      }
    }
    /**
     * Output device changes (headphones plugged in / Bluetooth headset connecting / monitor sleep
     * dropping HDMI/DP audio) can leave the WebView2 WASAPI stream silent even while `ctx.state`
     * still reports `running` (with a frozen `currentTime`) or stuck `suspended`. Rebuilding on
     * fresh activity or wake brings audio back reliably without restarting KuroCat (#119).
     */
    attachDeviceWatcher() {
      if (!this.deviceWatcherAttached) {
        try {
          const media = typeof navigator !== "undefined" ? navigator.mediaDevices : void 0;
          if (media && typeof media.addEventListener === "function") {
            media.addEventListener("devicechange", () => this.scheduleRebuild());
            this.deviceWatcherAttached = true;
          }
        } catch (e) {
        }
      }
      if (!this.visibilityWatcherAttached && typeof document !== "undefined") {
        this.visibilityWatcherAttached = true;
        const onWake = () => {
          if (document.hidden) return;
          this.typingDecodeFailedCtx = null;
          this.typingDecodeRetryAfterMs = 0;
          if (this.pendingRebuildOnActivity) {
            this.scheduleRebuild();
          } else if (this.ctx) {
            this.checkContextHealth(this.ctx);
          }
        };
        document.addEventListener("visibilitychange", onWake);
        if (typeof window !== "undefined") {
          window.addEventListener("focus", onWake);
        }
      }
    }
    /** Called when the OS resumes from display sleep or system suspend to recover audio cleanly. */
    onSystemResume() {
      if (this.isEffectivelyMuted() || !this.enabled && !this.idlePurrEnabled && !this.typingSoundEnabled) return;
      this.typingDecodeFailedCtx = null;
      this.typingDecodeRetryAfterMs = 0;
      this.purrDecodeFailedCtx = null;
      this.tailYowlDecodeFailedCtx = null;
      this.yowlDecodeFailedCtx = null;
      if (this.ctx) {
        this.scheduleRebuild();
      }
    }
    scheduleRebuild() {
      if (typeof window === "undefined") return;
      if (typeof document !== "undefined" && document.hidden) {
        this.pendingRebuildOnActivity = true;
        return;
      }
      this.pendingRebuildOnActivity = false;
      if (this.rebuildTimer !== null) return;
      this.rebuildTimer = window.setTimeout(() => {
        this.rebuildTimer = null;
        if (typeof document !== "undefined" && document.hidden) {
          this.pendingRebuildOnActivity = true;
          return;
        }
        this.rebuild();
      }, 280);
    }
    checkContextHealth(ctx) {
      if (typeof document !== "undefined" && document.hidden) return false;
      const realNow = typeof performance !== "undefined" ? performance.now() : Date.now();
      if (this.pendingRebuildOnActivity) {
        this.pendingRebuildOnActivity = false;
        this.lastForcedRebuildMs = realNow;
        this.rebuild();
        return true;
      }
      const state = ctx.state;
      if (state === "closed" || state === "interrupted") {
        if (realNow - this.lastForcedRebuildMs >= 1500) {
          this.lastForcedRebuildMs = realNow;
          this.rebuild();
          return true;
        }
        return false;
      }
      if (state === "suspended") {
        if (this.suspendedSinceMs === 0) {
          this.suspendedSinceMs = realNow;
        } else if (realNow - this.suspendedSinceMs >= 650 && realNow - this.lastForcedRebuildMs >= 2e3) {
          this.suspendedSinceMs = 0;
          this.lastForcedRebuildMs = realNow;
          this.rebuild();
          return true;
        }
        return false;
      }
      this.suspendedSinceMs = 0;
      const ctxTime = ctx.currentTime;
      if (!Number.isFinite(ctxTime)) {
        if (realNow - this.lastForcedRebuildMs >= 1500) {
          this.lastForcedRebuildMs = realNow;
          this.rebuild();
          return true;
        }
        return false;
      }
      if (this.lastHealthRealMs === 0) {
        this.lastHealthRealMs = realNow;
        this.lastHealthCtxTime = ctxTime;
        return false;
      }
      const realDelta = realNow - this.lastHealthRealMs;
      const ctxDelta = ctxTime - this.lastHealthCtxTime;
      if (realDelta >= 700) {
        if (ctxDelta < 5e-3 && realNow - this.lastForcedRebuildMs >= 2e3) {
          this.lastForcedRebuildMs = realNow;
          this.rebuild();
          return true;
        }
        this.lastHealthRealMs = realNow;
        this.lastHealthCtxTime = ctxTime;
      }
      return false;
    }
    safeResume(ctx) {
      if (ctx.state !== "suspended") return;
      try {
        const res = ctx.resume();
        if (res && typeof res.catch === "function") {
          void res.catch(() => {
          });
        }
      } catch (e) {
      }
    }
    clearIdleCloseTimer() {
      if (this.idleCloseTimer !== null && typeof window !== "undefined") {
        window.clearTimeout(this.idleCloseTimer);
      }
      this.idleCloseTimer = null;
    }
    touchAudioActivity() {
      if (typeof window === "undefined") return;
      this.clearIdleCloseTimer();
      const delayMs = this.typingSoundEnabled ? 9e4 : 3e4;
      this.idleCloseTimer = window.setTimeout(() => {
        this.idleCloseTimer = null;
        if (!this.ctx) return;
        if (this.currentIntensity > 0.01 || this.purrSource || this.tailYowlSource || this.yowlSource) {
          this.touchAudioActivity();
          return;
        }
        this.teardownGraph();
      }, delayMs);
    }
    clearPurrStopTimer() {
      if (this.purrStopTimer !== null && typeof window !== "undefined") {
        window.clearTimeout(this.purrStopTimer);
      }
      this.purrStopTimer = null;
    }
    clearRareBufferSweepTimer() {
      if (this.rareBufferSweepTimer !== null && typeof window !== "undefined") {
        window.clearTimeout(this.rareBufferSweepTimer);
      }
      this.rareBufferSweepTimer = null;
    }
    /**
     * Release infrequent large decoded float32 PCM buffers (purr / tail yowl / handover yowl)
     * after 45s of non-use even while continuous typing sounds keep the AudioContext alive.
     */
    scheduleRareBufferSweep() {
      if (typeof window === "undefined") return;
      this.clearRareBufferSweepTimer();
      this.rareBufferSweepTimer = window.setTimeout(() => {
        this.rareBufferSweepTimer = null;
        if (!this.purrSource && this.currentIntensity <= 0.01) {
          this.purrBuffer = null;
          this.purrFallbackBuffer = null;
          this.purrDecodePromise = null;
        }
        if (!this.tailYowlSource) {
          this.tailYowlBuffer = null;
          this.tailYowlDecodePromise = null;
        }
        if (!this.yowlSource) {
          this.yowlBuffer = null;
          this.shortYowlBuffer = null;
          this.yowlDecodePromise = null;
        }
      }, 45e3);
    }
    teardownIfAllSilent() {
      if (this.ctx && (this.isEffectivelyMuted() || !this.enabled && !this.idlePurrEnabled && !this.typingSoundEnabled)) {
        this.teardownGraph();
      }
    }
    stopPurrSource() {
      this.clearPurrStopTimer();
      const src = this.purrSource;
      this.purrSource = null;
      if (!src) return;
      try {
        src.stop();
      } catch (e) {
      }
      try {
        src.disconnect();
      } catch (e) {
      }
      this.scheduleRareBufferSweep();
    }
    teardownGraph() {
      const ctx = this.ctx;
      this.clearIdleCloseTimer();
      this.clearRareBufferSweepTimer();
      this.stopPurrSource();
      if (this.purrFilter) {
        try {
          this.purrFilter.disconnect();
        } catch (e) {
        }
      }
      if (this.purrGain) {
        try {
          this.purrGain.disconnect();
        } catch (e) {
        }
      }
      if (this.outputGain) {
        try {
          this.outputGain.disconnect();
        } catch (e) {
        }
      }
      this.purrGain = null;
      this.outputGain = null;
      this.purrFilter = null;
      this.purrBuffer = null;
      this.purrFallbackBuffer = null;
      this.purrDecodePromise = null;
      this.purrDecodeFailedCtx = null;
      this.stopTailPokeYowl();
      this.tailYowlBuffer = null;
      this.tailYowlDecodePromise = null;
      this.tailYowlDecodeFailedCtx = null;
      this.stopHandoverYowl();
      this.yowlBuffer = null;
      this.shortYowlBuffer = null;
      this.yowlDecodePromise = null;
      this.yowlDecodeFailedCtx = null;
      this.graphReady = false;
      this.typingBuffers = null;
      this.typingDecodePromise = null;
      this.typingDecodeFailedCtx = null;
      this.typingDecodeRetryAfterMs = 0;
      this.lastHealthRealMs = 0;
      this.lastHealthCtxTime = 0;
      this.suspendedSinceMs = 0;
      this.ctx = null;
      if (ctx) {
        try {
          ctx.onstatechange = null;
          const p = ctx.close();
          if (p && typeof p.catch === "function") {
            void p.catch(() => {
            });
          }
        } catch (e) {
        }
      }
    }
    rebuild() {
      if (!this.ctx) return;
      const tone = this.currentPurrTone;
      const toneAllowed = tone === "knead" ? this.idlePurrEnabled : this.enabled;
      const keepIntensity = toneAllowed && !this.isEffectivelyMuted() ? this.currentIntensity : 0;
      this.teardownGraph();
      if (keepIntensity > 0.01 && this.ensurePurrGraph() && this.ctx && this.purrGain) {
        try {
          this.startPurrLoopIfNeeded(this.ctx, true);
          this.applyPurrParams(this.ctx, keepIntensity, tone, 0.05);
        } catch (e) {
        }
      }
      if (this.typingSoundEnabled && !this.isEffectivelyMuted()) {
        this.prewarmTypingBuffers();
      }
    }
    ensureAudioContext() {
      if (this.isEffectivelyMuted() || !this.enabled && !this.idlePurrEnabled && !this.typingSoundEnabled || typeof window === "undefined") {
        return null;
      }
      if (this.ctx) {
        this.checkContextHealth(this.ctx);
      }
      if (this.ctx && this.ctx.state === "closed") {
        this.teardownGraph();
      }
      if (!this.ctx) {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return null;
        try {
          this.ctx = new AC();
        } catch (e) {
          this.ctx = null;
          return null;
        }
        const watched = this.ctx;
        watched.onstatechange = () => {
          if (this.ctx !== watched) return;
          const state = watched.state;
          if (state === "closed" || state === "interrupted") this.scheduleRebuild();
        };
        this.attachDeviceWatcher();
      }
      const ctx = this.ctx;
      if (ctx.state === "closed") return null;
      if (!Number.isFinite(ctx.sampleRate) || ctx.sampleRate <= 0) {
        this.teardownGraph();
        return null;
      }
      this.safeResume(ctx);
      this.touchAudioActivity();
      return ctx;
    }
    /**
     * Trims cross-platform MP3 encoder priming/padding on decoded PCM and applies an
     * equal-power cosine/sine crossfade so `AudioBufferSourceNode.loop = true` is 100% seamless
     * across Windows WebView2, macOS WKWebView, and Linux WebKitGTK.
     */
    static buildSeamlessPurrBuffer(ctx, decoded) {
      const sr = decoded.sampleRate;
      const raw = decoded.getChannelData(0);
      const trim = Math.min(Math.floor(sr * 0.12), Math.floor(raw.length * 0.08));
      const usableLen = Math.max(1024, raw.length - trim * 2);
      const xfade = Math.min(Math.floor(sr * 0.55), Math.floor(usableLen * 0.22));
      const loopLen = Math.max(512, usableLen - xfade);
      const outBuf = ctx.createBuffer(1, loopLen, sr);
      const out = outBuf.getChannelData(0);
      for (let i = 0; i < loopLen; i++) {
        out[i] = raw[trim + i];
      }
      for (let i = 0; i < xfade; i++) {
        const angle = i / xfade * Math.PI * 0.5;
        const head = out[i];
        const tail = raw[trim + loopLen + i];
        out[i] = head * Math.sin(angle) + tail * Math.cos(angle);
      }
      return outBuf;
    }
    /**
     * Lightweight dual-phase glottal-pulse fallback buffer (~3.7 s seamless loop) used only for the
     * first ~15 ms while the real CC0 cat purr MP3 decodes asynchronously, or on restricted backends.
     */
    static buildGlottalFallbackBuffer(ctx) {
      const sr = ctx.sampleRate;
      const cycleDur = 1.85;
      const totalDur = cycleDur * 2;
      const len = Math.max(2048, Math.floor(sr * totalDur));
      const tmp = new Float32Array(len);
      let phase = 0;
      let lp1 = 0;
      let lp2 = 0;
      let lp3 = 0;
      let hp = 0;
      let prevIn = 0;
      let jitter = 0;
      for (let i = 0; i < len; i++) {
        const t2 = i / sr;
        const cycPos = t2 % cycleDur / cycleDur;
        let env = 0.05;
        let isExhale = false;
        if (cycPos < 0.46) {
          env = Math.pow(Math.sin(cycPos / 0.46 * Math.PI), 0.65) * 0.86;
        } else if (cycPos >= 0.52 && cycPos < 0.95) {
          isExhale = true;
          env = Math.pow(Math.sin((cycPos - 0.52) / 0.43 * Math.PI), 0.58);
        }
        jitter = jitter * 0.9992 + (Math.random() * 2 - 1) * 0.045;
        phase += ((isExhale ? 27.6 : 25.2) + jitter * 1.4) / sr;
        if (phase >= 1) phase -= 1;
        let glottal = 0;
        if (phase < 0.38) {
          glottal = 0.5 * (1 - Math.cos(Math.PI * (phase / 0.38)));
        } else if (phase < 0.54) {
          glottal = Math.cos(0.5 * Math.PI * ((phase - 0.38) / 0.16));
        }
        const click = phase > 0.48 && phase < 0.62 ? Math.sin((phase - 0.48) / 0.14 * Math.PI) * 0.3 : 0;
        const air = (Math.random() * 2 - 1) * (0.07 + 0.14 * glottal) * (isExhale ? 1.15 : 0.85);
        const raw = ((glottal - 0.28) * 1.15 + click + air) * env;
        lp1 += (raw - lp1) * 0.065;
        lp2 += (lp1 - lp2) * 0.11;
        lp3 += (raw - lp3) * 0.24;
        const shaped = lp2 * 1.55 + (lp3 - lp2) * 0.48;
        hp = 0.996 * (hp + shaped - prevIn);
        prevIn = shaped;
        tmp[i] = hp;
      }
      const xf = Math.min(Math.floor(sr * 0.35), Math.floor(len * 0.2));
      const loopLen = len - xf;
      const outBuf = ctx.createBuffer(1, loopLen, sr);
      const out = outBuf.getChannelData(0);
      let sumSq = 0;
      for (let i = 0; i < loopLen; i++) {
        let s = tmp[i];
        if (i < xf) {
          const a = i / xf * Math.PI * 0.5;
          s = s * Math.sin(a) + tmp[loopLen + i] * Math.cos(a);
        }
        out[i] = s;
        sumSq += s * s;
      }
      const rms = Math.sqrt(sumSq / loopLen + 1e-12);
      const gain = 0.14 / rms;
      for (let i = 0; i < loopLen; i++) {
        out[i] = Math.max(-0.92, Math.min(0.92, out[i] * gain));
      }
      return outBuf;
    }
    prewarmPurrBuffer(ctx) {
      if (this.purrBuffer || this.purrDecodePromise || this.purrDecodeFailedCtx === ctx) return;
      const targetCtx = ctx;
      const task = (async () => {
        try {
          const ab = await _CatAudio.fetchAudioArrayBuffer(purr_default);
          const decoded = await _CatAudio.decodeAudioBuffer(targetCtx, ab);
          if (this.ctx !== targetCtx) return;
          this.purrBuffer = _CatAudio.buildSeamlessPurrBuffer(targetCtx, decoded);
          const toneAllowed = this.currentPurrTone === "knead" ? this.idlePurrEnabled : this.enabled;
          if (toneAllowed && !this.isEffectivelyMuted() && this.currentIntensity > 0.01 && this.graphReady && this.purrFilter) {
            this.stopPurrSource();
            this.startPurrLoopIfNeeded(targetCtx, true);
            this.applyPurrParams(targetCtx, this.currentIntensity, this.currentPurrTone, 0.08);
          }
        } catch (e) {
          if (this.ctx === targetCtx) {
            this.purrDecodeFailedCtx = targetCtx;
          }
        }
      })().catch(() => {
      }).finally(() => {
        if (this.purrDecodePromise === task) {
          this.purrDecodePromise = null;
        }
      });
      this.purrDecodePromise = task;
    }
    startPurrLoopIfNeeded(ctx, randomOffset) {
      var _a, _b;
      this.clearPurrStopTimer();
      if (this.purrSource || !this.purrFilter) return;
      const buf = (_b = this.purrBuffer) != null ? _b : (_a = this.purrFallbackBuffer) != null ? _a : this.purrFallbackBuffer = _CatAudio.buildGlottalFallbackBuffer(ctx);
      const src = ctx.createBufferSource();
      src.buffer = buf;
      src.loop = true;
      const rate = this.currentPurrTone === "chin" ? 0.94 : this.currentPurrTone === "knead" ? 0.98 : 1;
      src.playbackRate.value = rate;
      src.connect(this.purrFilter);
      const offset = randomOffset && buf.duration > 0.25 ? Math.random() * (buf.duration - 0.15) : 0;
      src.start(0, offset);
      this.purrSource = src;
    }
    applyPurrParams(ctx, intensity, tone, timeConst) {
      if (!this.purrGain) return;
      const now = ctx.currentTime;
      if (!Number.isFinite(now)) return;
      const gainScale = tone === "chin" ? 0.54 : tone === "knead" ? 0.28 : 0.44;
      const targetGain = intensity > 0.01 ? intensity * gainScale : 1e-4;
      this.purrGain.gain.setTargetAtTime(targetGain, now, timeConst);
      if (this.purrFilter) {
        const lpFreq = tone === "chin" ? 2600 : tone === "knead" ? 1900 : 3400;
        this.purrFilter.frequency.setTargetAtTime(lpFreq, now, 0.12);
      }
      if (this.purrSource) {
        const rate = tone === "chin" ? 0.94 : tone === "knead" ? 0.98 : 1;
        this.purrSource.playbackRate.setTargetAtTime(rate, now, 0.12);
      }
    }
    ensurePurrGraph() {
      if (!this.enabled && !this.idlePurrEnabled || this.isEffectivelyMuted() || typeof window === "undefined") return false;
      const ctx = this.ensureAudioContext();
      if (!ctx) return false;
      if (this.graphReady) return ctx.state !== "closed";
      try {
        const purrFilter = ctx.createBiquadFilter();
        purrFilter.type = "lowpass";
        purrFilter.frequency.value = 3400;
        purrFilter.Q.value = 0.7;
        const purrGain = ctx.createGain();
        purrGain.gain.value = 1e-4;
        purrFilter.connect(purrGain);
        purrGain.connect(this.getMasterOutput(ctx));
        this.purrFilter = purrFilter;
        this.purrGain = purrGain;
        this.graphReady = true;
        this.prewarmPurrBuffer(ctx);
        return true;
      } catch (e) {
        this.teardownGraph();
        return false;
      }
    }
    getReadyContext() {
      if (!this.enabled || this.isEffectivelyMuted()) return null;
      if (!this.ensurePurrGraph() || !this.ctx) return null;
      const ctx = this.ctx;
      if (ctx.state === "closed") return null;
      if (!Number.isFinite(ctx.currentTime) || !Number.isFinite(ctx.sampleRate) || ctx.sampleRate <= 0) {
        return null;
      }
      this.safeResume(ctx);
      this.touchAudioActivity();
      return ctx;
    }
    getTypingContext() {
      if (!this.typingSoundEnabled || this.isEffectivelyMuted()) return null;
      const ctx = this.ensureAudioContext();
      if (!ctx) return null;
      if (!Number.isFinite(ctx.currentTime)) return null;
      return ctx;
    }
    static async fetchAudioArrayBuffer(url) {
      const resp = await fetch(url);
      if (!resp.ok) {
        throw new Error(`Audio fetch failed (${resp.status})`);
      }
      return resp.arrayBuffer();
    }
    static trimLeadingSilence(ctx, decoded, maxSkipSec = 0.06) {
      const sr = decoded.sampleRate;
      const raw = decoded.getChannelData(0);
      const maxSkip = Math.min(raw.length - 64, Math.floor(sr * maxSkipSec));
      let start = 0;
      while (start < maxSkip && Math.abs(raw[start]) < 8e-3) {
        start++;
      }
      start = Math.max(0, start - 2);
      if (start <= 4 || raw.length - start < 64) {
        return decoded;
      }
      const len = raw.length - start;
      const out = ctx.createBuffer(1, len, sr);
      out.getChannelData(0).set(raw.subarray(start));
      return out;
    }
    static decodeAudioBuffer(ctx, ab) {
      return new Promise((resolve, reject) => {
        try {
          const maybePromise = ctx.decodeAudioData(
            ab,
            (decoded) => resolve(decoded),
            (err) => reject(err != null ? err : new Error("decodeAudioData failed"))
          );
          if (maybePromise && typeof maybePromise.then === "function") {
            maybePromise.then(resolve, reject);
          }
        } catch (err) {
          reject(err);
        }
      });
    }
    prewarmTypingBuffers() {
      if (!this.typingSoundEnabled) return;
      const ctx = this.ensureAudioContext();
      if (!ctx) return;
      const nowMs = typeof performance !== "undefined" ? performance.now() : Date.now();
      if (this.typingBuffers || this.typingDecodePromise || this.typingDecodeFailedCtx === ctx && nowMs < this.typingDecodeRetryAfterMs) {
        return;
      }
      const targetCtx = ctx;
      const decodeTask = (async () => {
        const decodedMap = /* @__PURE__ */ new Map();
        await Promise.all(
          ALL_TYPING_SLOTS.map(async (slot) => {
            if (this.ctx !== targetCtx || !this.typingSoundEnabled) return;
            try {
              const url = getTypingSoundUrl(slot);
              if (!url) return;
              const ab = await _CatAudio.fetchAudioArrayBuffer(url);
              const decoded = await _CatAudio.decodeAudioBuffer(targetCtx, ab);
              if (this.ctx === targetCtx && this.typingSoundEnabled) {
                decodedMap.set(slot, _CatAudio.trimLeadingSilence(targetCtx, decoded));
              }
            } catch (e) {
            }
          })
        );
        if (this.ctx === targetCtx && this.typingSoundEnabled) {
          if (decodedMap.size > 0) {
            this.typingBuffers = decodedMap;
            this.typingDecodeFailedCtx = null;
            this.typingDecodeRetryAfterMs = 0;
          } else if (typeof document === "undefined" || !document.hidden) {
            this.typingDecodeFailedCtx = targetCtx;
            this.typingDecodeRetryAfterMs = (typeof performance !== "undefined" ? performance.now() : Date.now()) + 5e3;
          }
        }
      })().catch(() => {
      }).finally(() => {
        if (this.typingDecodePromise === decodeTask) {
          this.typingDecodePromise = null;
        }
      });
      this.typingDecodePromise = decodeTask;
    }
    randRange(min, max) {
      return min + Math.random() * (max - min);
    }
    playTypingSlot(slot, gain, playbackRate, pan) {
      if (!this.typingSoundEnabled) return;
      try {
        const ctx = this.getTypingContext();
        if (!ctx) return;
        if (!this.typingBuffers) {
          this.prewarmTypingBuffers();
          return;
        }
        const buf = this.typingBuffers.get(slot);
        if (!buf) return;
        const src = ctx.createBufferSource();
        src.buffer = buf;
        src.playbackRate.value = playbackRate;
        const gainNode = ctx.createGain();
        gainNode.gain.value = gain;
        let panNode = null;
        const clampedPan = Number.isFinite(pan) ? Math.max(-0.38, Math.min(0.38, pan)) : 0;
        if (Math.abs(clampedPan) > 1e-3 && typeof ctx.createStereoPanner === "function") {
          try {
            panNode = ctx.createStereoPanner();
            panNode.pan.value = clampedPan;
          } catch (e) {
            panNode = null;
          }
        }
        const out = this.getMasterOutput(ctx);
        src.connect(gainNode);
        if (panNode) {
          gainNode.connect(panNode);
          panNode.connect(out);
        } else {
          gainNode.connect(out);
        }
        src.onended = () => {
          try {
            src.disconnect();
            gainNode.disconnect();
            panNode == null ? void 0 : panNode.disconnect();
          } catch (e) {
          }
        };
        src.start();
      } catch (e) {
      }
    }
    playKeyDown(vk, pan = 0) {
      if (!this.typingSoundEnabled || this.isEffectivelyMuted()) return;
      try {
        let slot;
        if (vk === 32) {
          slot = this.spaceIndex++ % 2 === 0 ? "space0" : "space1";
        } else if (vk === 13 || vk === 269) {
          slot = "enter";
        } else if (vk === 8) {
          slot = "backspace";
        } else {
          slot = KEY_DOWN_SLOTS[this.keyDownIndex++ % KEY_DOWN_SLOTS.length];
        }
        const gain = 0.58 * this.randRange(0.93, 1.05);
        const rate = this.randRange(0.985, 1.015);
        this.playTypingSlot(slot, gain, rate, pan);
      } catch (e) {
      }
    }
    playKeyUp(vk, pan = 0) {
      if (!this.typingSoundEnabled || this.isEffectivelyMuted()) return;
      try {
        let slot;
        if (vk === 32) {
          slot = "space_up";
        } else if (vk === 13 || vk === 269) {
          slot = "enter_up";
        } else {
          slot = KEY_UP_SLOTS[this.keyUpIndex++ % KEY_UP_SLOTS.length];
        }
        const gain = 0.52 * this.randRange(0.93, 1.05);
        const rate = this.randRange(0.985, 1.015);
        this.playTypingSlot(slot, gain, rate, pan);
      } catch (e) {
      }
    }
    playMouseDown(button) {
      if (!this.typingSoundEnabled || this.isEffectivelyMuted()) return;
      try {
        const isAlt = button === "right" || button === "middle";
        const slot = isAlt ? "mouse_down1" : "mouse_down0";
        const rate = isAlt ? this.randRange(0.96, 0.99) : this.randRange(0.985, 1.015);
        const gain = 0.44 * this.randRange(0.94, 1.04);
        this.playTypingSlot(slot, gain, rate, 0.24);
      } catch (e) {
      }
    }
    playMouseUp(_button) {
      if (!this.typingSoundEnabled || this.isEffectivelyMuted()) return;
      try {
        const rate = this.randRange(0.985, 1.015);
        const gain = 0.48 * this.randRange(0.94, 1.04);
        this.playTypingSlot("mouse_up0", gain, rate, 0.24);
      } catch (e) {
      }
    }
    /**
     * Smoothly drives real domestic cat purring (0 = silent, 1 = full cozy purr).
     * `tone`: 'normal' (head pet), 'chin' (deeper warm chest purr), 'knead' (gentle soft purr).
     */
    setPurrIntensity(intensity, tone = "normal") {
      const toneAllowed = tone === "knead" ? this.idlePurrEnabled : this.enabled;
      const target = toneAllowed && !this.isEffectivelyMuted() ? Math.max(0, Math.min(1, intensity)) : 0;
      if (target <= 0.01 && !this.graphReady) return;
      if (Math.abs(target - this.currentIntensity) < 5e-3 && tone === this.currentPurrTone) return;
      const wasSilent = this.currentIntensity <= 0.01;
      this.currentIntensity = target;
      this.currentPurrTone = tone;
      if (target > 0.01 && !this.ensurePurrGraph()) return;
      if (!this.ctx || !this.purrGain || this.ctx.state === "closed") return;
      if (target > 0.01) {
        this.safeResume(this.ctx);
        this.prewarmPurrBuffer(this.ctx);
      }
      try {
        if (target > 0.01) {
          this.startPurrLoopIfNeeded(this.ctx, wasSilent);
          this.applyPurrParams(this.ctx, target, tone, 0.14);
        } else {
          this.applyPurrParams(this.ctx, 0, tone, 0.22);
          this.clearPurrStopTimer();
          if (typeof window !== "undefined" && this.purrSource) {
            this.purrStopTimer = window.setTimeout(() => {
              this.purrStopTimer = null;
              if (this.currentIntensity <= 0.01) {
                this.stopPurrSource();
              }
            }, 950);
          }
        }
      } catch (e) {
      }
    }
    /**
     * Cute soft nose-boop squeak + tiny kitten sneeze puff!
     */
    playBoopSneeze() {
      const ctx = this.getReadyContext();
      if (!ctx) return;
      try {
        const t0 = ctx.currentTime + 8e-3;
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(520, t0);
        osc.frequency.exponentialRampToValueAtTime(780, t0 + 0.045);
        osc.frequency.exponentialRampToValueAtTime(420, t0 + 0.11);
        g.gain.setValueAtTime(1e-4, t0);
        g.gain.linearRampToValueAtTime(0.075, t0 + 0.014);
        g.gain.exponentialRampToValueAtTime(1e-4, t0 + 0.12);
        const out = this.getMasterOutput(ctx);
        osc.connect(g);
        g.connect(out);
        osc.start(t0);
        osc.stop(t0 + 0.14);
        osc.onended = () => {
          try {
            osc.disconnect();
            g.disconnect();
          } catch (e) {
          }
        };
        const sneezeT = t0 + 0.3;
        const bufLen = Math.max(1, Math.floor(ctx.sampleRate * 0.14));
        const buf = ctx.createBuffer(1, bufLen, ctx.sampleRate);
        const data = buf.getChannelData(0);
        for (let i = 0; i < bufLen; i++) {
          data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufLen * 0.45));
        }
        const src = ctx.createBufferSource();
        src.buffer = buf;
        const bp = ctx.createBiquadFilter();
        bp.type = "bandpass";
        bp.frequency.setValueAtTime(2400, sneezeT);
        bp.frequency.exponentialRampToValueAtTime(1100, sneezeT + 0.11);
        bp.Q.value = 1.4;
        const ng = ctx.createGain();
        ng.gain.setValueAtTime(1e-4, sneezeT);
        ng.gain.linearRampToValueAtTime(0.085, sneezeT + 0.015);
        ng.gain.exponentialRampToValueAtTime(1e-4, sneezeT + 0.12);
        src.connect(bp);
        bp.connect(ng);
        ng.connect(out);
        src.start(sneezeT);
        src.stop(sneezeT + 0.14);
        src.onended = () => {
          try {
            src.disconnect();
            bp.disconnect();
            ng.disconnect();
          } catch (e) {
          }
        };
      } catch (e) {
      }
    }
    prewarmTailPokeYowlBuffer(ctx) {
      const nowMs = typeof performance !== "undefined" ? performance.now() : Date.now();
      if (this.tailYowlBuffer || this.tailYowlDecodePromise || this.tailYowlDecodeFailedCtx === ctx && nowMs < this.tailYowlDecodeRetryAfterMs) {
        return;
      }
      const targetCtx = ctx;
      const task = (async () => {
        try {
          const ab = await _CatAudio.fetchAudioArrayBuffer(tail_poke_yowl_default);
          const decoded = await _CatAudio.decodeAudioBuffer(targetCtx, ab);
          if (this.ctx !== targetCtx) return;
          this.tailYowlBuffer = _CatAudio.trimLeadingSilence(targetCtx, decoded, 0.12);
          this.tailYowlDecodeFailedCtx = null;
          this.tailYowlDecodeRetryAfterMs = 0;
        } catch (e) {
          if (this.ctx === targetCtx) {
            this.tailYowlDecodeFailedCtx = targetCtx;
            this.tailYowlDecodeRetryAfterMs = (typeof performance !== "undefined" ? performance.now() : Date.now()) + 5e3;
          }
        }
      })().catch(() => {
      }).finally(() => {
        if (this.tailYowlDecodePromise === task) {
          this.tailYowlDecodePromise = null;
        }
      });
      this.tailYowlDecodePromise = task;
    }
    stopTailPokeYowl() {
      const src = this.tailYowlSource;
      const gain = this.tailYowlGain;
      this.tailYowlSource = null;
      this.tailYowlGain = null;
      if (src) {
        try {
          src.onended = null;
          src.stop();
          src.disconnect();
        } catch (e) {
        }
      }
      if (gain) {
        try {
          gain.disconnect();
        } catch (e) {
        }
      }
    }
    playDecodedTailYowlBuffer(ctx, buf, onStart) {
      const startNow = () => {
        if (this.ctx !== ctx || !this.enabled || this.isEffectivelyMuted()) return;
        this.stopTailPokeYowl();
        const t0 = ctx.currentTime + 8e-3;
        const src = ctx.createBufferSource();
        src.buffer = buf;
        const gain = ctx.createGain();
        gain.gain.setValueAtTime(1e-4, t0);
        gain.gain.linearRampToValueAtTime(0.48, t0 + 0.015);
        gain.gain.setValueAtTime(0.48, t0 + Math.max(0.04, buf.duration - 0.08));
        gain.gain.linearRampToValueAtTime(1e-4, t0 + buf.duration);
        src.connect(gain);
        gain.connect(this.getMasterOutput(ctx));
        this.tailYowlSource = src;
        this.tailYowlGain = gain;
        src.onended = () => {
          if (this.tailYowlSource === src) {
            this.tailYowlSource = null;
            this.tailYowlGain = null;
          }
          this.scheduleRareBufferSweep();
          try {
            src.disconnect();
            gain.disconnect();
          } catch (e) {
          }
        };
        src.start(t0);
        onStart == null ? void 0 : onStart();
      };
      if (ctx.state === "suspended") {
        try {
          const res = ctx.resume();
          if (res && typeof res.then === "function") {
            void res.then(startNow).catch(() => {
            });
            return;
          }
        } catch (e) {
        }
      }
      startNow();
    }
    /**
     * Grumpy "老吴~" cat yowl when tail is poked (escalated = true), falling back to a quick
     * synthesized flick chirp if audio decoding is unavailable or non-escalated.
     */
    playTailFlick(escalated = false, onYowlStart) {
      const ctx = this.getReadyContext();
      if (!ctx) return;
      try {
        if (escalated) {
          if (this.tailYowlBuffer) {
            this.playDecodedTailYowlBuffer(ctx, this.tailYowlBuffer, onYowlStart);
            return;
          }
          const nowMs = typeof performance !== "undefined" ? performance.now() : Date.now();
          if (this.tailYowlDecodeFailedCtx !== ctx || nowMs >= this.tailYowlDecodeRetryAfterMs) {
            this.prewarmTailPokeYowlBuffer(ctx);
            const pending = this.tailYowlDecodePromise;
            if (pending) {
              void pending.then(() => {
                if (this.enabled && !this.isEffectivelyMuted() && this.ctx === ctx && this.tailYowlBuffer) {
                  this.playDecodedTailYowlBuffer(ctx, this.tailYowlBuffer, onYowlStart);
                }
              });
              return;
            }
          }
        } else {
          this.prewarmTailPokeYowlBuffer(ctx);
        }
        const t0 = ctx.currentTime + 6e-3;
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = escalated ? "triangle" : "sine";
        osc.frequency.setValueAtTime(escalated ? 340 : 460, t0);
        osc.frequency.exponentialRampToValueAtTime(escalated ? 210 : 690, t0 + 0.085);
        g.gain.setValueAtTime(1e-4, t0);
        g.gain.linearRampToValueAtTime(escalated ? 0.09 : 0.06, t0 + 0.012);
        g.gain.exponentialRampToValueAtTime(1e-4, t0 + 0.105);
        osc.connect(g);
        g.connect(this.getMasterOutput(ctx));
        osc.start(t0);
        osc.stop(t0 + 0.12);
        osc.onended = () => {
          try {
            osc.disconnect();
            g.disconnect();
          } catch (e) {
          }
        };
      } catch (e) {
      }
    }
    /**
     * Soft mochi "boing" thump on scruff landing!
     */
    playSoftLand() {
      const ctx = this.getReadyContext();
      if (!ctx) return;
      try {
        const t0 = ctx.currentTime + 5e-3;
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(165, t0);
        osc.frequency.exponentialRampToValueAtTime(88, t0 + 0.095);
        g.gain.setValueAtTime(1e-4, t0);
        g.gain.linearRampToValueAtTime(0.08, t0 + 0.012);
        g.gain.exponentialRampToValueAtTime(1e-4, t0 + 0.11);
        osc.connect(g);
        g.connect(this.getMasterOutput(ctx));
        osc.start(t0);
        osc.stop(t0 + 0.125);
        osc.onended = () => {
          try {
            osc.disconnect();
            g.disconnect();
          } catch (e) {
          }
        };
      } catch (e) {
      }
    }
    /**
     * Cute playful wobbling vibrato chime when the cat gets shaken dizzy!
     */
    playDizzy() {
      const ctx = this.getReadyContext();
      if (!ctx) return;
      try {
        const t0 = ctx.currentTime + 8e-3;
        const dur = 0.48;
        const osc = ctx.createOscillator();
        const lfo = ctx.createOscillator();
        const lfoGain = ctx.createGain();
        const g = ctx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(610, t0);
        osc.frequency.exponentialRampToValueAtTime(410, t0 + 0.16);
        osc.frequency.exponentialRampToValueAtTime(490, t0 + 0.28);
        osc.frequency.exponentialRampToValueAtTime(320, t0 + dur);
        lfo.type = "sine";
        lfo.frequency.setValueAtTime(12.5, t0);
        lfoGain.gain.setValueAtTime(34, t0);
        lfoGain.gain.exponentialRampToValueAtTime(14, t0 + dur);
        g.gain.setValueAtTime(1e-4, t0);
        g.gain.linearRampToValueAtTime(0.052, t0 + 0.035);
        g.gain.setValueAtTime(0.044, t0 + 0.26);
        g.gain.exponentialRampToValueAtTime(1e-4, t0 + dur);
        lfo.connect(lfoGain);
        lfoGain.connect(osc.frequency);
        osc.connect(g);
        g.connect(this.getMasterOutput(ctx));
        osc.start(t0);
        lfo.start(t0);
        osc.stop(t0 + dur + 0.02);
        lfo.stop(t0 + dur + 0.02);
        osc.onended = () => {
          try {
            lfo.disconnect();
            lfoGain.disconnect();
            osc.disconnect();
            g.disconnect();
          } catch (e) {
          }
        };
      } catch (e) {
      }
    }
    /**
     * Soft, cozy synthesized notification chime for AI Companion events (done / waiting / error).
     * Respects the global sound toggle and leaves zero persistent audio nodes behind.
     */
    playAgentNotice(kind) {
      const ctx = this.getReadyContext();
      if (!ctx) return;
      const notes = kind === "done" ? [
        { freq: 587.33, delay: 0, dur: 0.16, gain: 0.085 },
        { freq: 880, delay: 0.095, dur: 0.24, gain: 0.095 }
      ] : kind === "waiting" ? [{ freq: 659.25, delay: 0, dur: 0.22, gain: 0.075 }] : [
        { freq: 311.13, delay: 0, dur: 0.14, gain: 0.075 },
        { freq: 246.94, delay: 0.11, dur: 0.2, gain: 0.075 }
      ];
      try {
        const out = this.getMasterOutput(ctx);
        const t0 = ctx.currentTime + 0.01;
        for (const n of notes) {
          const osc = ctx.createOscillator();
          const g = ctx.createGain();
          osc.type = kind === "error" ? "triangle" : "sine";
          osc.frequency.setValueAtTime(n.freq, t0 + n.delay);
          g.gain.setValueAtTime(1e-4, t0 + n.delay);
          g.gain.linearRampToValueAtTime(n.gain, t0 + n.delay + 0.018);
          g.gain.exponentialRampToValueAtTime(1e-4, t0 + n.delay + n.dur);
          osc.connect(g);
          g.connect(out);
          osc.start(t0 + n.delay);
          osc.stop(t0 + n.delay + n.dur + 0.02);
          osc.onended = () => {
            try {
              osc.disconnect();
              g.disconnect();
            } catch (e) {
            }
          };
        }
      } catch (e) {
      }
    }
    /**
     * Soft wet kitty licking pulse for the "喂猫条" (Churu treat) interaction.
     * Layered gentle band-passed brush + warm slurp blip, routed through master volume.
     */
    playTreatLick() {
      const ctx = this.getReadyContext();
      if (!ctx) return;
      try {
        const out = this.getMasterOutput(ctx);
        const t0 = ctx.currentTime + 6e-3;
        const dur = 0.072;
        const bufLen = Math.max(256, Math.floor(ctx.sampleRate * dur));
        const noiseBuf = ctx.createBuffer(1, bufLen, ctx.sampleRate);
        const data = noiseBuf.getChannelData(0);
        for (let i = 0; i < bufLen; i++) {
          const u = i / bufLen;
          const env = Math.sin(u * Math.PI);
          data[i] = (Math.random() * 2 - 1) * env;
        }
        const noise = ctx.createBufferSource();
        noise.buffer = noiseBuf;
        const bp = ctx.createBiquadFilter();
        bp.type = "bandpass";
        const jitter = 0.9 + Math.random() * 0.22;
        bp.frequency.setValueAtTime(1650 * jitter, t0);
        bp.frequency.exponentialRampToValueAtTime(980 * jitter, t0 + dur);
        bp.Q.setValueAtTime(2.6, t0);
        const ng = ctx.createGain();
        ng.gain.setValueAtTime(1e-4, t0);
        ng.gain.linearRampToValueAtTime(0.062, t0 + 0.018);
        ng.gain.exponentialRampToValueAtTime(1e-4, t0 + dur);
        noise.connect(bp);
        bp.connect(ng);
        ng.connect(out);
        noise.start(t0);
        noise.stop(t0 + dur + 0.01);
        noise.onended = () => {
          try {
            noise.disconnect();
            bp.disconnect();
            ng.disconnect();
          } catch (e) {
          }
        };
        const osc = ctx.createOscillator();
        const og = ctx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(340 * jitter, t0 + 0.01);
        osc.frequency.exponentialRampToValueAtTime(640 * jitter, t0 + 0.055);
        og.gain.setValueAtTime(1e-4, t0 + 0.01);
        og.gain.linearRampToValueAtTime(0.044, t0 + 0.024);
        og.gain.exponentialRampToValueAtTime(1e-4, t0 + 0.068);
        osc.connect(og);
        og.connect(out);
        osc.start(t0 + 0.01);
        osc.stop(t0 + 0.075);
        osc.onended = () => {
          try {
            osc.disconnect();
            og.disconnect();
          } catch (e) {
          }
        };
      } catch (e) {
      }
    }
    /**
     * Playful tiny impatient chirp + soft paw-bap when teased near the mouth without squeezing.
     */
    playTreatSwat() {
      const ctx = this.getReadyContext();
      if (!ctx) return;
      try {
        const out = this.getMasterOutput(ctx);
        const t0 = ctx.currentTime + 8e-3;
        const osc = ctx.createOscillator();
        const lp = ctx.createBiquadFilter();
        const g = ctx.createGain();
        osc.type = "triangle";
        osc.frequency.setValueAtTime(520, t0);
        osc.frequency.exponentialRampToValueAtTime(790, t0 + 0.065);
        osc.frequency.exponentialRampToValueAtTime(460, t0 + 0.14);
        lp.type = "lowpass";
        lp.frequency.setValueAtTime(1900, t0);
        g.gain.setValueAtTime(1e-4, t0);
        g.gain.linearRampToValueAtTime(0.068, t0 + 0.022);
        g.gain.exponentialRampToValueAtTime(1e-4, t0 + 0.155);
        osc.connect(lp);
        lp.connect(g);
        g.connect(out);
        osc.start(t0);
        osc.stop(t0 + 0.17);
        osc.onended = () => {
          try {
            osc.disconnect();
            lp.disconnect();
            g.disconnect();
          } catch (e) {
          }
        };
      } catch (e) {
      }
    }
    /**
     * Satisfied happy trill-meow + warm sparkle triad upon finishing a full Churu cat treat!
     */
    playTreatFinish() {
      const ctx = this.getReadyContext();
      if (!ctx) return;
      try {
        const out = this.getMasterOutput(ctx);
        const t0 = ctx.currentTime + 0.01;
        const voice = ctx.createOscillator();
        const lfo = ctx.createOscillator();
        const lfoGain = ctx.createGain();
        const lp = ctx.createBiquadFilter();
        const vg = ctx.createGain();
        voice.type = "triangle";
        voice.frequency.setValueAtTime(520, t0);
        voice.frequency.exponentialRampToValueAtTime(780, t0 + 0.14);
        voice.frequency.exponentialRampToValueAtTime(660, t0 + 0.3);
        lfo.type = "sine";
        lfo.frequency.setValueAtTime(28, t0);
        lfoGain.gain.setValueAtTime(22, t0);
        lfo.connect(lfoGain);
        lfoGain.connect(voice.frequency);
        lp.type = "lowpass";
        lp.frequency.setValueAtTime(2100, t0);
        vg.gain.setValueAtTime(1e-4, t0);
        vg.gain.linearRampToValueAtTime(0.072, t0 + 0.035);
        vg.gain.exponentialRampToValueAtTime(1e-4, t0 + 0.32);
        voice.connect(lp);
        lp.connect(vg);
        vg.connect(out);
        voice.start(t0);
        lfo.start(t0);
        voice.stop(t0 + 0.34);
        lfo.stop(t0 + 0.34);
        voice.onended = () => {
          try {
            voice.disconnect();
            lfo.disconnect();
            lfoGain.disconnect();
            lp.disconnect();
            vg.disconnect();
          } catch (e) {
          }
        };
        const sparkleNotes = [
          { freq: 523.25, delay: 0.12, dur: 0.18, gain: 0.055 },
          { freq: 659.25, delay: 0.19, dur: 0.2, gain: 0.062 },
          { freq: 783.99, delay: 0.26, dur: 0.28, gain: 0.068 }
        ];
        for (const n of sparkleNotes) {
          const osc = ctx.createOscillator();
          const g = ctx.createGain();
          osc.type = "sine";
          osc.frequency.setValueAtTime(n.freq, t0 + n.delay);
          g.gain.setValueAtTime(1e-4, t0 + n.delay);
          g.gain.linearRampToValueAtTime(n.gain, t0 + n.delay + 0.016);
          g.gain.exponentialRampToValueAtTime(1e-4, t0 + n.delay + n.dur);
          osc.connect(g);
          g.connect(out);
          osc.start(t0 + n.delay);
          osc.stop(t0 + n.delay + n.dur + 0.02);
          osc.onended = () => {
            try {
              osc.disconnect();
              g.disconnect();
            } catch (e) {
            }
          };
        }
      } catch (e) {
      }
    }
    scheduleHandoverCall(ctx, species, startAt, pitchScale, volume, pan) {
      const masterOut = this.getMasterOutput(ctx);
      const outNode = typeof ctx.createStereoPanner === "function" ? (() => {
        const p = ctx.createStereoPanner();
        p.pan.setValueAtTime(Math.max(-0.55, Math.min(0.55, pan)), startAt);
        p.connect(masterOut);
        return p;
      })() : masterOut;
      const releaseOut = () => {
        if (outNode !== masterOut) {
          try {
            outNode.disconnect();
          } catch (e) {
          }
        }
      };
      if (species === "other") {
        const osc = ctx.createOscillator();
        const lfo = ctx.createOscillator();
        const lfoG = ctx.createGain();
        const g = ctx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(490 * pitchScale, startAt);
        osc.frequency.exponentialRampToValueAtTime(860 * pitchScale, startAt + 0.12);
        osc.frequency.exponentialRampToValueAtTime(560 * pitchScale, startAt + 0.28);
        lfo.frequency.setValueAtTime(19, startAt);
        lfoG.gain.setValueAtTime(28, startAt);
        lfo.connect(lfoG);
        lfoG.connect(osc.frequency);
        g.gain.setValueAtTime(1e-4, startAt);
        g.gain.linearRampToValueAtTime(volume * 0.9, startAt + 0.024);
        g.gain.exponentialRampToValueAtTime(1e-4, startAt + 0.3);
        osc.connect(g);
        g.connect(outNode);
        osc.start(startAt);
        lfo.start(startAt);
        osc.stop(startAt + 0.32);
        lfo.stop(startAt + 0.32);
        osc.onended = () => {
          try {
            osc.disconnect();
            lfo.disconnect();
            lfoG.disconnect();
            g.disconnect();
          } catch (e) {
          }
          releaseOut();
        };
        return;
      }
      const playSyllable = (s0, dur, f0Start, f0Peak, f0End, f1Open, f1Round, f2Open, f2Round, vol, isLongGrowl = false) => {
        const osc = ctx.createOscillator();
        const sub = ctx.createOscillator();
        const lfo = ctx.createOscillator();
        const lfoGain = ctx.createGain();
        const f1 = ctx.createBiquadFilter();
        const f2 = ctx.createBiquadFilter();
        const f1Gain = ctx.createGain();
        const f2Gain = ctx.createGain();
        const lp = ctx.createBiquadFilter();
        const g = ctx.createGain();
        osc.type = "sawtooth";
        sub.type = "triangle";
        const p0 = f0Start * pitchScale;
        const p1 = f0Peak * pitchScale;
        const p2 = f0End * pitchScale;
        osc.frequency.setValueAtTime(p0, s0);
        osc.frequency.exponentialRampToValueAtTime(p1, s0 + dur * (isLongGrowl ? 0.18 : 0.38));
        osc.frequency.exponentialRampToValueAtTime(p2, s0 + dur);
        sub.frequency.setValueAtTime(p0 * 0.5, s0);
        sub.frequency.exponentialRampToValueAtTime(p1 * 0.5, s0 + dur * (isLongGrowl ? 0.18 : 0.38));
        sub.frequency.exponentialRampToValueAtTime(p2 * 0.5, s0 + dur);
        lfo.type = "sine";
        lfo.frequency.setValueAtTime(isLongGrowl ? 22 : 27, s0);
        lfoGain.gain.setValueAtTime((isLongGrowl ? 14 : 18) * pitchScale, s0);
        lfo.connect(lfoGain);
        lfoGain.connect(osc.frequency);
        f1.type = "bandpass";
        f1.Q.value = isLongGrowl ? 4.2 : 3.6;
        f1.frequency.setValueAtTime(f1Open * pitchScale, s0);
        f1.frequency.exponentialRampToValueAtTime(f1Round * pitchScale, s0 + dur * (isLongGrowl ? 0.55 : 0.78));
        f2.type = "bandpass";
        f2.Q.value = isLongGrowl ? 4.8 : 4.2;
        f2.frequency.setValueAtTime(f2Open * pitchScale, s0);
        f2.frequency.exponentialRampToValueAtTime(f2Round * pitchScale, s0 + dur * (isLongGrowl ? 0.55 : 0.78));
        f1Gain.gain.value = 1.05;
        f2Gain.gain.value = 0.62;
        lp.type = "lowpass";
        lp.frequency.setValueAtTime(2200, s0);
        lp.Q.value = 0.8;
        const subGain = ctx.createGain();
        subGain.gain.value = 0.24;
        g.gain.setValueAtTime(1e-4, s0);
        g.gain.linearRampToValueAtTime(vol, s0 + Math.min(0.035, dur * 0.22));
        g.gain.setValueAtTime(vol * 0.9, s0 + dur * 0.72);
        g.gain.exponentialRampToValueAtTime(1e-4, s0 + dur);
        osc.connect(f1);
        osc.connect(f2);
        sub.connect(subGain);
        subGain.connect(f1);
        f1.connect(f1Gain);
        f2.connect(f2Gain);
        f1Gain.connect(lp);
        f2Gain.connect(lp);
        lp.connect(g);
        g.connect(outNode);
        osc.start(s0);
        sub.start(s0);
        lfo.start(s0);
        osc.stop(s0 + dur + 0.03);
        sub.stop(s0 + dur + 0.03);
        lfo.stop(s0 + dur + 0.03);
        osc.onended = () => {
          try {
            osc.disconnect();
            sub.disconnect();
            subGain.disconnect();
            lfo.disconnect();
            lfoGain.disconnect();
            f1.disconnect();
            f2.disconnect();
            f1Gain.disconnect();
            f2Gain.disconnect();
            lp.disconnect();
            g.disconnect();
          } catch (e) {
          }
          if (isLongGrowl) releaseOut();
        };
      };
      const warbleBeats = [
        [0, 0.22, 275, 345, 250],
        [0.23, 0.22, 285, 365, 255],
        [0.46, 0.23, 295, 375, 260],
        [0.7, 0.24, 305, 385, 265]
      ];
      for (const [off, d, f0, fp, fe] of warbleBeats) {
        playSyllable(startAt + off, d, f0, fp, fe, 820, 370, 1480, 740, volume, false);
      }
      playSyllable(startAt + 0.98, 0.82, 330, 355, 215, 560, 340, 1120, 680, volume * 1.12, true);
    }
    prewarmHandoverYowl() {
      const ctx = this.getReadyContext();
      if (!ctx) return;
      this.prewarmHandoverYowlBuffer(ctx);
    }
    prewarmHandoverYowlBuffer(ctx) {
      if (this.yowlBuffer || this.yowlDecodePromise || this.yowlDecodeFailedCtx === ctx) return;
      const targetCtx = ctx;
      const task = (async () => {
        try {
          const ab = await _CatAudio.fetchAudioArrayBuffer(handover_yowl_default);
          const decoded = await _CatAudio.decodeAudioBuffer(targetCtx, ab);
          if (this.ctx !== targetCtx) return;
          this.yowlBuffer = decoded;
        } catch (e) {
          if (this.ctx === targetCtx) {
            this.yowlDecodeFailedCtx = targetCtx;
          }
        }
      })().catch(() => {
      }).finally(() => {
        if (this.yowlDecodePromise === task) {
          this.yowlDecodePromise = null;
        }
      });
      this.yowlDecodePromise = task;
    }
    stopHandoverYowl() {
      this.yowlRequest++;
      const src = this.yowlSource;
      const gain = this.yowlGain;
      this.yowlSource = null;
      this.yowlGain = null;
      if (src) {
        try {
          src.onended = null;
          src.stop();
          src.disconnect();
        } catch (e) {
        }
      }
      if (gain) {
        try {
          gain.disconnect();
        } catch (e) {
        }
      }
    }
    // The short take uses the same recording. Join the two quiet troughs around
    // the repeated middle calls using source-sample positions at any device rate.
    shortYowl(ctx, full) {
      if (this.shortYowlBuffer) return this.shortYowlBuffer;
      const { sourceRate, leftCenter, rightCenter, crossfadeSamples } = yowl_default;
      const ratio = full.sampleRate / sourceRate;
      const left = Math.round((leftCenter - crossfadeSamples / 2) * ratio);
      const right = Math.round((rightCenter - crossfadeSamples / 2) * ratio);
      const fade = Math.round(crossfadeSamples * ratio);
      const result = ctx.createBuffer(full.numberOfChannels, full.length - (right - left), full.sampleRate);
      for (let channel = 0; channel < full.numberOfChannels; channel++) {
        const input = full.getChannelData(channel);
        const output = result.getChannelData(channel);
        output.set(input.subarray(0, left));
        for (let i = 0; i < fade; i++) {
          const blend = (1 - Math.cos(Math.PI * i / (fade - 1))) / 2;
          output[left + i] = input[left + i] * (1 - blend) + input[right + i] * blend;
        }
        output.set(input.subarray(right + fade), left + fade);
      }
      this.shortYowlBuffer = result;
      return result;
    }
    playDecodedYowlBuffer(ctx, recording, shortTake) {
      const buf = shortTake ? this.shortYowl(ctx, recording) : recording;
      const offset = 0.03;
      const t0 = ctx.currentTime;
      const src = ctx.createBufferSource();
      src.buffer = buf;
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(1e-4, t0);
      gain.gain.linearRampToValueAtTime(0.46, t0 + 6e-3);
      gain.gain.setValueAtTime(0.46, t0 + Math.max(0.05, buf.duration - offset - 0.14));
      gain.gain.linearRampToValueAtTime(1e-4, t0 + buf.duration - offset);
      src.connect(gain);
      gain.connect(this.getMasterOutput(ctx));
      this.yowlSource = src;
      this.yowlGain = gain;
      src.onended = () => {
        if (this.yowlSource === src) {
          this.yowlSource = null;
          this.yowlGain = null;
        }
        this.scheduleRareBufferSweep();
        try {
          src.disconnect();
          gain.disconnect();
        } catch (e) {
        }
      };
      src.start(t0, offset);
    }
    /**
     * Start the recorded warble on the first tail contact.
     */
    playHandoverSquabble(newSpecies = "cat", oldSpecies = "cat", recording = "full") {
      const ctx = this.getReadyContext();
      if (!ctx) return;
      this.stopHandoverYowl();
      const request = this.yowlRequest;
      try {
        if (newSpecies === "cat" || oldSpecies === "cat") {
          if (this.yowlBuffer) {
            this.playDecodedYowlBuffer(ctx, this.yowlBuffer, recording === "short");
            return;
          }
          if (this.yowlDecodeFailedCtx !== ctx) {
            this.prewarmHandoverYowlBuffer(ctx);
            const pending = this.yowlDecodePromise;
            if (pending) {
              void pending.then(() => {
                if (this.yowlRequest === request && this.enabled && !this.isEffectivelyMuted() && this.ctx === ctx && this.yowlBuffer) {
                  this.playDecodedYowlBuffer(ctx, this.yowlBuffer, recording === "short");
                }
              });
              return;
            }
          }
        }
        const t0 = ctx.currentTime + 0.015;
        this.scheduleHandoverCall(ctx, oldSpecies, t0, 0.94, 0.088, -0.24);
        this.scheduleHandoverCall(ctx, newSpecies, t0 + 0.11, 1.07, 0.092, 0.24);
      } catch (e) {
      }
    }
  };
  var TAIL_YOWL_DURATION_SEC = 0.96;
  var TAIL_YOWL_OPEN_ENV = [
    0.82,
    1,
    0.92,
    0.78,
    0.44,
    0.48,
    0.52,
    0.62,
    0.64,
    0.74,
    0.88,
    0.84,
    0.88,
    0.94,
    0.9,
    0.78,
    0.66,
    0.58,
    0.52,
    0.44,
    0.34,
    0.1,
    0.02,
    0,
    0
  ];
  var TAIL_YOWL_WIDTH_ENV = [
    1.1,
    1.16,
    1.12,
    1.04,
    0.86,
    0.8,
    0.76,
    0.72,
    0.68,
    0.66,
    0.64,
    0.64,
    0.63,
    0.64,
    0.64,
    0.65,
    0.66,
    0.68,
    0.7,
    0.74,
    0.78,
    0.84,
    0.92,
    1,
    1
  ];
  function sampleTailYowlMouth(elapsedSec) {
    if (elapsedSec < 0 || elapsedSec >= TAIL_YOWL_DURATION_SEC) {
      return { open: 0, width: 1 };
    }
    const idxF = elapsedSec / 0.04;
    const i0 = Math.min(TAIL_YOWL_OPEN_ENV.length - 1, Math.floor(idxF));
    const i1 = Math.min(TAIL_YOWL_OPEN_ENV.length - 1, i0 + 1);
    const frac = idxF - i0;
    return {
      open: TAIL_YOWL_OPEN_ENV[i0] + (TAIL_YOWL_OPEN_ENV[i1] - TAIL_YOWL_OPEN_ENV[i0]) * frac,
      width: TAIL_YOWL_WIDTH_ENV[i0] + (TAIL_YOWL_WIDTH_ENV[i1] - TAIL_YOWL_WIDTH_ENV[i0]) * frac
    };
  }
  var catAudio = new CatAudio();

  // ../../../projects/DadaKitty-src/locales/en-US.json
  var en_US_default = {
    _version: 1,
    meta: {
      name: "English",
      code: "en-US"
    },
    menu: {
      header: "\u{1F408}\u200D\u2B1B DadaKitty",
      close_title: "Close menu (Esc)",
      tab_appearance: "\u{1F431} Pet & Looks",
      tab_system: "\u2699\uFE0F Keys \xB7 OBS \xB7 Sys",
      tab_looks: "Looks",
      tab_interact: "Interact",
      tab_sys: "System",
      section_breed: "Character",
      breed_mcp_title: "Customizable with AI via MCP",
      breed_collapse_title: "Expand / collapse character list",
      section_style: "Style & Engine",
      render_mode_short: "Render",
      render_3d_short: "3D",
      render_2d_short: "2D",
      collar_short: "Collar Bell",
      headphone_short: "Headset",
      headphone_auto_short: "Auto",
      headphone_on_short: "Always",
      tablet_short: "Tablet",
      tablet_auto_short: "Auto",
      tablet_mouse_short: "Mouse",
      tablet_on_short: "Always",
      gamepad_short: "Gamepad",
      gamepad_auto_short: "Auto",
      gamepad_off_short: "Off",
      gamepad_on_short: "Always",
      section_keyboard: "Keyboard & Tail",
      section_kb_only: "Keyboard",
      section_peripherals_tail: "Devices & Tail",
      section_toggle_title: "Expand / collapse",
      kb_layout_short: "Layout",
      kb_orient_short: "View",
      kb_65_short: "65%",
      kb_98_short: "98",
      kb_108_short: "108",
      section_companion: "Companion",
      section_emotions: "Expressions",
      emotions_obs_title: "Synced live to Desktop, OBS & Live Window",
      emotion_happy: "Happy",
      emotion_angry: "Angry",
      emotion_boop: "Boop",
      emotion_chin: "Hearts",
      emotion_dizzy: "Dizzy",
      emotion_sleep: "Sleep",
      toggle_emotion_hotkeys: "Hotkeys",
      obs_sync_hint: "Petting, pokes & expression hotkeys sync to OBS",
      toggle_lock_short: "Click-Through Lock",
      section_general: "General",
      fps_short: "FPS Limit",
      lang_short: "Language",
      reset_pos_short: "Reset Pos",
      desktop_shortcut_short: "Shortcut",
      admin_restart: "Restart as Administrator (For Games)",
      admin_ready: "\u2713 Running as Administrator",
      admin_pill: "Game Fix",
      admin_pill_ready: "Admin \u2713",
      mac_input_diag: "Input Monitoring Diagnostics",
      wayland_input_hint: "Wayland Global Input Setup (copy cmd & re-login)",
      section_mcp: "AI Status & MCP",
      section_obs: "OBS Source",
      copy_obs_short: "Copy Source URL",
      breed_label: "Pet Skin (MCP customizable)",
      render_mode_label: "Visual Engine (3D / 2D)",
      render_3d: "\u2728 3D Figurine",
      render_3d_title: "Three.js 3D volumetric figurine",
      render_2d: "\u{1F3A8} 2D Classic",
      render_2d_title: "Classic hand-drawn 2D canvas",
      collar_label: "3D Collar Bell",
      collar_none: "Off",
      collar_red: "Red",
      collar_blue: "Blue",
      collar_pink: "Pink",
      collar_green: "Green",
      headphone_label: "Gaming Headset",
      headphone_off: "Off",
      headphone_auto: "\u{1F3AE} Auto",
      headphone_on: "\u{1F3A7} Always",
      eye_gaze_short: "Eye Gaze",
      eye_gaze_screen: "Centered",
      eye_gaze_window: "Direct",
      eye_gaze_screen_title: "Follow cursor relative to screen center to prevent corner eye-rolling; blends to direct eye contact near the pet",
      eye_gaze_window_title: "Look directly toward the physical cursor position from the pet (classic tracking, best when centered)",
      toggle_privacy: "Password Privacy Guard",
      toggle_bubbles: "Floating Key Bubbles",
      toggle_lock_windows: "Click-Through Lock (Hold Alt)",
      toggle_lock_macos: "Click-Through Lock (Hold Option)",
      hover_fade_short: "Hover Fade",
      hover_fade_off: "Off",
      hover_fade_off_title: "Disable hover-peek transparency",
      hover_fade_ctrl_windows: "Ctrl",
      hover_fade_ctrl_macos: "\u2303 Ctrl",
      hover_fade_ctrl_title_windows: "Hold Ctrl while hovering over the pet to fade translucent and pass clicks through; normal left/right clicks stay unchanged",
      hover_fade_ctrl_title_macos: "Hold \u2303 Control while hovering over the pet to fade translucent and pass clicks through; normal left/right clicks stay unchanged",
      hover_fade_locked: "On Lock",
      hover_fade_locked_title_windows: "Auto-fade on hover while Click-Through Lock is enabled (hold Alt to restore & interact); Ctrl+hover also works when unlocked",
      hover_fade_locked_title_macos: "Auto-fade on hover while Click-Through Lock is enabled (hold Option to restore & interact); \u2303 Control+hover also works when unlocked",
      toggle_sound: "Head-Pet Purr Sound",
      toggle_idle_purr: "Idle Kneading Purr",
      toggle_typing_sound: "Typing & Click Sounds",
      toggle_switch_animation: "Character Switch",
      volume_label: "Volume",
      volume_reset_title: "Click to reset to 100%",
      mute_toggle: "Mute",
      mute_title: "Mute / Unmute",
      muted_short: "Muted",
      toggle_top: "Always on Top",
      toggle_yield_fullscreen: "Yield to Fullscreen Apps",
      toggle_autostart: "Launch at Startup",
      toggle_autostart_admin: "Start as Administrator",
      toggle_autostart_admin_title: "Requires one UAC prompt to enable, then launches elevated silently at logon (ideal for games)",
      pause_hotkey_label: "Pause Hotkey",
      pause_hotkey_title: "Click then press a key combo to customize (pauses hooks & hides pet globally; press again to resume; Esc to cancel)",
      pause_hotkey_recording: "Press keys\u2026",
      pause_hotkey_unset: "Not set",
      pause_hotkey_clear: "Clear shortcut",
      pause_hotkey_conflict: "\u26A0 Shortcut already in use by another app; try another combo",
      kb_label: "Keyboard Layout & View",
      kb_65: "65% Compact",
      kb_98: "98 Compact",
      kb_108: "108 Full",
      kb_macbook: "MacBook",
      kb_finish: "MacBook Finish",
      kb_black: "Black",
      kb_white: "White",
      pointer: "Pointing Device",
      mouse: "Mouse",
      trackpad: "Trackpad",
      pad_unavailable: "Touch positions unavailable. Click feedback is still active.",
      kb_cat: "Cat",
      kb_viewer: "Viewer",
      tail_label: "Tail Key Patting",
      tail_smart: "Smart",
      tail_custom: "Custom",
      tail_edge: "Edge",
      tail_off: "Off",
      tail_badge_smart: "Smart 3rd Paw",
      tail_badge_custom: "Custom Keys",
      tail_badge_edge: "Right Edge",
      tail_badge_off: "Sway Only",
      tail_pick_btn: "\u{1F43E} Pick Tail Keys on Keyboard",
      tail_keys_count: "{count} keys",
      scale_label: "Pet Scale",
      scale_reset_title: "Click to reset to 100%",
      opacity_label: "Opacity",
      opacity_reset_title: "Click to reset to 100%",
      perf_lang_label: "FPS Cap & Language",
      fps_auto: "Auto",
      fps_60: "60 FPS",
      fps_eco: "30 FPS",
      fps_auto_title: "60 FPS normally; automatically drops to 30 FPS eco over games or CAD/3D apps",
      fps_60_title: "Always 60 FPS (disables automatic 30 FPS throttling over games or CAD apps)",
      fps_eco_title: "Always 30 FPS power-saving mode",
      lang_auto: "Auto",
      toggle_obs: "OBS Transparent Source",
      copy_obs: "Copy OBS Source URL",
      obs_hint: "No Chroma",
      obs_hide_pet: "OBS Only (Hide Desktop Pet)",
      obs_eye_anchor_label: "Eye Anchor",
      obs_eye_anchor_title: "Adjust eye-tracking reference to match where the cat sits in OBS / Live scene (or override via ?anchor=bottom-left)",
      obs_eye_anchor_center: "Center",
      obs_eye_anchor_bottom_left: "Bottom-Left",
      obs_eye_anchor_bottom_right: "Bottom-Right",
      obs_eye_anchor_top_left: "Top-Left",
      obs_eye_anchor_top_right: "Top-Right",
      obs_eye_anchor_left: "Left Edge",
      obs_eye_anchor_right: "Right Edge",
      section_live: "Live Capture Window",
      live_chroma_label: "Key Color",
      live_chroma_blue: "Blue",
      live_chroma_green: "Green",
      live_chroma_magenta: "Pink",
      live_hide_pet: "Live Only (Hide Desktop Cat)",
      live_guide_hint: 'Window Capture "DadaKitty Live" \u2192 Chroma Key',
      toggle_mcp: "Enable MCP Server",
      copy_mcp: "Copy MCP Config",
      mcp_hint: "AI Pets",
      copy_hooks: "Sync AI Status",
      hooks_hint: "AI Companion",
      mcp_guide_hint: "Paste prompt into AI to show live task status & alerts on your cat",
      copied_hint: "Copied \u2713",
      created_hint: "Created \u2713",
      desktop_shortcut: "Create Desktop Shortcut",
      reset_pos: "Reset to Bottom-Right",
      check_update: "Check Update v{ver}",
      update_ready: "Update v{ver}",
      checking_short: "Checking...",
      quit: "Quit",
      section_treat: "Cat Treat",
      treat_feed_btn: "\u{1F41F} Feed Cat Treat",
      treat_feeding_btn: "\u270B Feeding Now",
      treat_fed_count: "{count} fed",
      treat_flavor_tuna: "Tuna",
      treat_flavor_chicken: "Chicken",
      treat_flavor_salmon: "Salmon",
      treat_flavor_bonito: "Bonito",
      nametag_short: "Fish Tag",
      nametag_placeholder: "Name your cat\u2026",
      nametag_clear_title: "Clear tag name",
      nametag_material_short: "Tag Finish",
      pet_hidden_banner: "Pet is hidden",
      pet_paused_banner: "Hooks paused & hidden",
      show_pet_btn: "Show Pet",
      resume_pet_btn: "Resume",
      toggle_pet_visible: "Show Desktop Pet",
      toggle_pause_guard: "Pause Hooks & Hide (Anti-Cheat)",
      display_short: "Display",
      display_free: "Free Placement",
      display_primary: "Primary",
      display_nth: "Display {n}",
      tagmat_silver: "Brushed Silver",
      tagmat_gold: "Champagne Gold",
      tagmat_rose: "Rose Gold",
      tagmat_cobalt: "Cobalt Blue",
      tagmat_obsidian: "Obsidian",
      tagmat_cream: "Cream Enamel",
      tagmat_crimson: "Crimson Enamel",
      crown_label: "Gold Crown",
      gold_rod_label: "\u2728 Gold Rod",
      gold_rod_tip: "Wider catch bar for easier fishing",
      dafeiyu_fishing_note: "\u{1F433} BigFish supports 2D Fishing (treats are cats-only)",
      dafeiyu_fishing_note_crown: "\u{1F433} BigFish supports 2D Fishing & Gold Crown (treats are cats-only)",
      section_fishing: "\u{1F3A3} Fishing",
      fishing_casts_unlimited: "\u221E Unlimited",
      fishing_casts_left: "{count} casts",
      fishing_typing_toggle: "\u2328\uFE0F {keys} Keys = 1 Cast",
      fishing_typing_progress: "Keys {progress} / {total}",
      fishing_typing_privacy: "No passwords",
      fishing_start_btn: "\u{1F3A3} Start Fishing",
      fishing_stop_btn: "\u23F9\uFE0F Stop Fishing",
      fishing_play_mode: "Play Mode",
      fishing_play_companion: "\u{1F43E} Auto",
      fishing_play_manual: "\u{1F3A3} Manual",
      fishing_reel_mode: "Reel Mode",
      fishing_reel_bar: "\u{1F3A3} Bar",
      fishing_reel_wheel: "\u{1F5B1}\uFE0F Wheel",
      fishing_dex_drumstick: "\u{1F357} Leg \xD7{count}",
      fishing_dex_salmon: "\u{1F363} Salmon \xD7{count}",
      fishing_dex_lobster: "\u{1F99E} Lobster \xD7{count}",
      fishing_dex_crown_rod: "\u{1F451} Crown \xB7 Gold Rod",
      fishing_dex_crown_owned: "\u{1F451} Owned",
      fishing_dex_crown_rod_tip: "Golden Rod unlocked: wider catch bar for easier fishing!",
      section_treat_feed: "\u{1F356} Feed Treats",
      treat_flavor_lobster: "Lobster",
      treat_feed_action: "\u{1F356} Feed Treat",
      treat_feed_empty: "No treats \xB7 Go fish",
      section_audio: "Sound & SFX",
      section_companion_privacy: "Companion & Privacy",
      summary_privacy_on: "Privacy On",
      summary_privacy_off: "Privacy Off",
      section_display: "Window & Display",
      section_startup: "Startup & Anti-Cheat",
      summary_startup_paused: "Paused",
      summary_startup_admin: "Admin Auto",
      summary_startup_auto: "Autostart",
      summary_startup_manual: "Manual",
      update_retry: "\u26A0 Retry",
      author_label: "Author: \u8001\u9646\u8BF4",
      switch_animation_toggle: "Character Switch",
      emotion_ears: "Ears",
      emotion_paws: "Paws",
      emotion_belly: "Belly"
    },
    privacy: {
      keys_hidden: "\u{1F512} Password entry \xB7 keys hidden",
      keys_hidden_dafeiyu: "\u{1F512} See no evil \xB7 keys hidden"
    },
    breeds: {
      black: "Black Cat",
      ragdoll: "Ragdoll",
      "orange-tabby": "Orange Tabby",
      calico: "Calico",
      tuxedo: "Tuxedo",
      siamese: "Siamese",
      dafeiyu: "\u{1F433} BigFish"
    },
    toast: {
      checking: "\u{1F50D} Checking for updates...",
      available: "New version v{ver} available",
      up_to_date: "Up to date (v{ver})",
      btn_install: "Update Now",
      btn_open: "Open Release",
      btn_unlock: "Unlock",
      locked_windows: "Click-through locked \xB7 Hold Alt or click Unlock",
      locked_macos: "Click-through locked \xB7 Hold Option or click Unlock",
      unlocked: "Click-through unlocked",
      tail_picker_hint: "\u{1F43E} Click keys to assign tail pat ({count} selected)",
      tail_picker_clear: "Clear",
      tail_picker_done: "Done",
      btn_admin: "Run as Admin",
      game_admin_hint: "Game runs as Admin \xB7 elevate to sync keys",
      wayland_input_hint: "Wayland global input needs input group + re-login",
      wayland_copy_cmd: "Copy Cmd",
      treat_hint_track: "Hold click at mouth to squeeze \xB7 Right-click/Esc to stop",
      treat_hint_licking: "Licking happily {pct}% \u{1F60B}",
      treat_hint_impatient: "\u{1F4A2} Squeeze it! Hold left click",
      treat_hint_afterglow: "\u2728 All gone! So happy \u{1F49B}"
    },
    tray: {
      tooltip: "DadaKitty",
      tooltip_admin: "DadaKitty (Admin \xB7 Game Input Ready)",
      open_menu: "Open Settings Panel",
      toggle_show: "Show / Hide DadaKitty",
      pause_guard: "Pause Hooks & Hide (Anti-Cheat Safe)",
      admin_ready: "\u2713 Running as Administrator",
      admin_restart: "Restart as Administrator (For Games)",
      click_through_windows: "Lock Click-Through (Hold Alt to Interact)",
      click_through_macos: "Lock Click-Through (Hold Option to Interact)",
      hover_fade_menu: "Hover-Peek Transparency",
      hover_fade_off: "Off (Default)",
      hover_fade_ctrl_windows: "Hold Ctrl + Hover to Fade (Normal Clicks Intact)",
      hover_fade_ctrl_macos: "Hold \u2303 Control + Hover to Fade (Normal Clicks Intact)",
      hover_fade_locked: "Auto-Fade When Click-Through Locked (+ Ctrl)",
      privacy_guard: "Password Privacy Guard",
      key_bubbles: "Floating Key Bubbles",
      sound_toggle: "Head-Pet Purr Sound",
      idle_purr_toggle: "Idle Kneading Purr",
      typing_sound_toggle: "Typing & Click Sounds",
      switch_animation_toggle: "Character Switch",
      volume_menu: "Volume & Mute",
      sound_muted: "Mute All Sounds",
      always_on_top: "Always on Top",
      yield_on_fullscreen: "Auto-Yield Behind Fullscreen Video/Games",
      autostart: "Launch at Startup",
      autostart_admin: "Launch as Administrator (No UAC)",
      mcp_toggle: "Enable MCP Server",
      obs_menu: "OBS Transparent Source",
      obs_toggle: "Enable OBS Source (127.0.0.1:{port})",
      obs_hide_pet: "OBS Only (Hide Desktop Pet)",
      obs_open_browser: "Preview OBS Source in Browser",
      live_capture_toggle: "Open Live Capture Window (DadaKitty Live)",
      live_hide_pet: "Live Window Only (Hide Desktop Cat)",
      obs_eye_anchor_menu: "OBS / Live Eye Anchor",
      breed_menu: "Pet Skin",
      breed_custom_menu: "Custom Skins ({count})",
      breed_page: "More Custom ({from}\u2013{to})",
      appearance_menu: "Looks & Interaction",
      scale_menu: "Pet Scale",
      scale_25: "25% (Tiny)",
      scale_50: "50% (Small)",
      scale_75: "75% (Compact)",
      scale_100: "100% (Default)",
      scale_125: "125% (Large)",
      scale_150: "150% (Extra Large)",
      kb_menu: "Keyboard Layout & View",
      kb_65: "65% Compact Keyboard",
      kb_98: "98-Key Compact (1800, Numpad)",
      kb_108: "108-Key Full Size (Numpad)",
      kb_macbook: "MacBook Keyboard",
      kb_cat: "Cat-Facing (180\xB0 Natural)",
      kb_viewer: "Viewer-Facing (Readable Keys)",
      tail_menu: "Tail Key Patting",
      tail_smart: "Smart 3rd Paw",
      tail_custom: "Custom Tail Keys",
      tail_edge: "Right Edge Keys",
      tail_off: "Sway Only (Off)",
      tail_pick: "\u{1F43E} Pick Tail Keys on Keyboard\u2026",
      lang_menu: "Language",
      lang_auto: "Follow System Language",
      fps_menu: "Frame Rate Limit",
      fps_auto: "Auto 60 FPS (Game/CAD Eco \xB7 Default)",
      fps_60: "Always 60 FPS (No Auto-Eco)",
      fps_30: "Eco 30 FPS (Lower CPU/GPU)",
      reset_pos: "Reset to Bottom-Right",
      desktop_shortcut: "Create Desktop Shortcut (DadaKitty)",
      mac_input_menu: "Input Hooks & Permissions",
      mac_reset_perms: "Reset Permissions & Re-authorize (After Upgrade)",
      mac_reconnect: "Reconnect Input Hooks (Karabiner Fix)",
      mac_diag: "Input & Permission Diagnostics",
      mac_open_listen: "Open Input Monitoring Settings",
      mac_open_ax: "Open Accessibility Settings",
      check_update: "Check for Updates (v{ver})",
      interact_menu: "Companion",
      system_menu: "Preferences",
      quit: "Quit DadaKitty",
      feed_treat: "\u{1F41F} Feed Cat Treat"
    },
    fishing: {
      catch_drumstick_name: "Crispy Drumstick",
      catch_drumstick_short: "Drumstick",
      catch_drumstick_callout: "\u{1F357} Sizzling crispy drumstick landed!",
      catch_drumstick_desc: "Golden crispy drumstick \u2014 auto-crafted into a Chicken Treat!",
      catch_salmon_name: "Fresh Salmon",
      catch_salmon_short: "Salmon",
      catch_salmon_callout: "\u{1F363} Whoa! A plump, lively Salmon!",
      catch_salmon_desc: "Freshly caught wild salmon \u2014 auto-crafted into a Salmon Treat!",
      catch_lobster_name: "King Lobster",
      catch_lobster_short: "Lobster",
      catch_lobster_callout: "\u{1F99E} Pinch alert!! A King Lobster!",
      catch_lobster_desc: "Rare feisty lobster \u2014 auto-crafted into a deluxe Lobster Treat!",
      catch_crown_name: "Lost Gold Crown",
      catch_crown_short: "Gold Crown",
      catch_crown_callout: "\u{1F451} Miracle!! Caught the Gold Crown!",
      catch_crown_desc: "A sunken golden crown \u2014 wear it or store it anytime!",
      rarity_common: "Common",
      rarity_uncommon: "Uncommon",
      rarity_rare: "Rare",
      rarity_epic: "Epic",
      rarity_legendary: "Legendary",
      loot_treat: "{flavor} Treat \xD71",
      loot_ticket: "Lucky Cast Ticket (+1)",
      quality_silver: "\u2605 Silver",
      quality_gold: "\u2605 Gold",
      quality_iridium: "\u2605 Iridium",
      quality_fresh: "\u2606 Fresh",
      quality_legend: "\u{1F451} Legend",
      toast_earned_cast: "\u2328\uFE0F {keys} keys! +{count} cast",
      toast_earned_cast_short: "\u2328\uFE0F +{count} cast",
      toast_exchanged_treat: "\u2728 Crafted {icon} {flavor} \xD71",
      toast_lucky_buff: "\u2728 Lucky Boost! Higher rare odds for {count} casts",
      toast_crown_worn: "\u{1F451} Gold Crown equipped!",
      toast_crown_removed: "\u{1F392} Gold Crown removed",
      toast_gold_rod_on: "\u2728 Gold Rod equipped!",
      toast_gold_rod_off: "\u{1F3A3} Switched to standard rod",
      toast_crown_bite: "\u{1F451} Golden shimmer!! Take over!",
      toast_max_cast: "\u2605 MAX Perfect Cast!",
      toast_reel_bar_start: "HIT! Reel it in!",
      toast_reel_wheel_start: "\u{1F5B1}\uFE0F Green light! Scroll fast!",
      toast_cat_auto: "Meow! I've got this!",
      toast_cat_auto_crown: "Meow!! Shiny gold, I'll grab it!!",
      toast_jig: "Jigged bobber ({cur}/{max})",
      toast_jig_idle: "Gently jigged bobber~",
      toast_wheel_jig: "Twitched lure ({cur}/{max})",
      toast_wheel_green: "\u{1F7E2} Green! Scroll fast!",
      toast_chest_locked: "\u{1F381} Treasure locked!",
      toast_use_wheel: "Scroll mouse wheel to reel~",
      toast_crown_first: "\u2728 +{casts} casts \xB7 Gold Rod unlocked!",
      toast_crown_repeat: "\u{1F451} +{casts} casts!",
      notice_no_casts_typing: "\u2328\uFE0F Out of casts \xB7 {rem} more keys for +1",
      notice_no_casts_hint: "\u{1F3A3} Out of casts \xB7 Enable '{keys} Keys = 1 Cast' in menu",
      escape_missed_bite: "Missed the bite \u2014 it got away!",
      escape_line_snap: "\u{1F4A5} Line snapped! Release during red rush~",
      escape_too_slow: "\u{1F4A6} Too slow \u2014 the fish got away",
      escape_fish_fled: "{fish} slipped free and got away!",
      escape_banner: "\u{1F4A6} Hook slipped \xB7 It got away",
      hud_charge_max: "\u2605 MAX! Release to cast",
      hud_charge_pct: "Power {pct}%",
      hud_bite_wheel_crown: "\u{1F451} Gold Crown! Scroll to hook!",
      hud_bite_wheel: "\u{1F5B1}\uFE0F Scroll / Click to hook!",
      hud_bite_bar_crown: "\u{1F451} Gold Crown! Click to hook!",
      hud_bite_bar_companion: "Click / Space to take over!",
      hud_bite_bar_manual: "Click / Space to hook!",
      wheel_rush_crown: "\u{1F534} Undertow \xB7 Stop!",
      wheel_rush: "\u{1F534} Thrashing \xB7 Stop!",
      wheel_warn: "\u{1F7E1} Warning \xB7 Get ready",
      wheel_calm: "\u{1F7E2} Green \xB7 Scroll fast",
      wheel_tension: "Tension {pct}%",
      wheel_dist: "{dist} m left",
      wheel_reel_pct: "Reel {pct}%",
      wheel_tip_release: "\u270B Release to ease drag",
      wheel_tip_scroll: "\u{1F5B1}\uFE0F Scroll fast to reel",
      wheel_controls: "Scroll / Arrow keys",
      bar_drag_title: "Hold & drag to move cat and pond",
      bar_casts_unlimited_title: "Unlimited casts enabled (test mode)",
      bar_casts_title: "Enable typing counter in menu: every {keys} keys grants +1 cast (paused in password fields)",
      bar_exit: "\u2715 Exit",
      bar_exit_title: "Exit Fishing Mode (Esc)",
      test_picker_title: "Test mode: force next catch",
      test_random: "\u{1F3B2} Random",
      test_random_btn: "\u{1F3AF} Random",
      test_item_drumstick: "\u{1F357} Leg",
      test_item_salmon: "\u{1F363} Salmon",
      test_item_lobster: "\u{1F99E} Lobster",
      test_item_crown: "\u{1F451} Crown",
      test_bite_title: "Test: trigger instant bite",
      crown_choice_title: "\u{1F451} Gold Crown!",
      crown_choice_first: "\u{1F451} +{casts} & Gold Rod!",
      crown_choice_repeat: "\u{1F451} Gold Crown! +{casts}",
      crown_wear_now: "\u{1F451} Wear Now",
      crown_keep_bag: "\u{1F392} Later"
    }
  };

  // ../../../projects/DadaKitty-src/src/i18n.ts
  var LOCALE_LOADERS = {
    "zh-CN": () => Promise.resolve().then(() => __toESM(require_zh_CN(), 1)),
    "zh-TW": () => Promise.resolve().then(() => __toESM(require_zh_TW(), 1)),
    "ja-JP": () => Promise.resolve().then(() => __toESM(require_ja_JP(), 1)),
    "ko-KR": () => Promise.resolve().then(() => __toESM(require_ko_KR(), 1)),
    "es-ES": () => Promise.resolve().then(() => __toESM(require_es_ES(), 1)),
    "pt-BR": () => Promise.resolve().then(() => __toESM(require_pt_BR(), 1)),
    "ru-RU": () => Promise.resolve().then(() => __toESM(require_ru_RU(), 1)),
    "de-DE": () => Promise.resolve().then(() => __toESM(require_de_DE(), 1))
  };
  var FLAT_CATALOGS = {
    "en-US": {}
  };
  var inflightLoads = /* @__PURE__ */ new Map();
  var localeLoadedListeners = /* @__PURE__ */ new Set();
  var localeChangeListeners = /* @__PURE__ */ new Set();
  function notifyLocaleChange(locale) {
    for (const cb of localeChangeListeners) {
      try {
        cb(locale);
      } catch (e) {
      }
    }
  }
  function flatten(prefix, obj, out) {
    for (const [k, v] of Object.entries(obj)) {
      if (k === "_version") continue;
      const next = prefix ? `${prefix}.${k}` : k;
      if (typeof v === "string") {
        out[next] = v;
      } else if (v && typeof v === "object" && !Array.isArray(v)) {
        flatten(next, v, out);
      }
    }
  }
  flatten("", en_US_default, FLAT_CATALOGS["en-US"]);
  function pruneInactiveCatalogs(keep) {
    for (const key of Object.keys(FLAT_CATALOGS)) {
      if (key !== "en-US" && key !== keep) {
        delete FLAT_CATALOGS[key];
      }
    }
  }
  function ensureLocaleLoaded(locale) {
    if (FLAT_CATALOGS[locale]) {
      pruneInactiveCatalogs(locale);
      return Promise.resolve();
    }
    const existing = inflightLoads.get(locale);
    if (existing) return existing;
    const loader = LOCALE_LOADERS[locale];
    if (!loader) return Promise.resolve();
    const promise = loader().then((mod) => {
      var _a;
      const flat = {};
      flatten("", (_a = mod.default) != null ? _a : mod, flat);
      FLAT_CATALOGS[locale] = flat;
      pruneInactiveCatalogs(activeLocale);
      if (activeLocale === locale) {
        for (const cb of localeLoadedListeners) {
          try {
            cb(locale);
          } catch (e) {
          }
        }
        notifyLocaleChange(locale);
      }
    }).catch(() => {
    }).finally(() => {
      inflightLoads.delete(locale);
    });
    inflightLoads.set(locale, promise);
    return promise;
  }
  function isSimplifiedChinese(normalized) {
    const parts = normalized.split("-");
    return !parts.some((p) => p === "hant" || p === "tw" || p === "hk" || p === "mo");
  }
  function resolveLocaleTag(raw) {
    const clean = (raw || "").trim().split(".")[0].split("@")[0];
    if (!clean) return "en-US";
    const normalized = clean.replace(/_/g, "-").toLowerCase();
    const primary = normalized.split("-")[0];
    if (primary === "zh") {
      return isSimplifiedChinese(normalized) ? "zh-CN" : "zh-TW";
    }
    if (primary === "ja") return "ja-JP";
    if (primary === "ko") return "ko-KR";
    if (primary === "es") return "es-ES";
    if (primary === "pt") return "pt-BR";
    if (primary === "ru") return "ru-RU";
    if (primary === "de") return "de-DE";
    if (primary === "en") return "en-US";
    return "en-US";
  }
  function detectBrowserLocale() {
    var _a;
    const navLang = typeof navigator !== "undefined" && (((_a = navigator.languages) == null ? void 0 : _a[0]) || navigator.language) || "zh-CN";
    return resolveLocaleTag(navLang);
  }
  var activeLocale = detectBrowserLocale();
  void ensureLocaleLoaded(activeLocale);
  function t(key, vars) {
    var _a, _b, _c, _d;
    const raw = (_d = (_c = (_a = FLAT_CATALOGS[activeLocale]) == null ? void 0 : _a[key]) != null ? _c : (_b = FLAT_CATALOGS["en-US"]) == null ? void 0 : _b[key]) != null ? _d : key;
    if (!vars) return raw;
    let out = raw;
    for (const [k, v] of Object.entries(vars)) {
      out = out.replace(new RegExp(`\\{${k}\\}`, "g"), String(v));
    }
    return out;
  }

  // ../../../projects/DadaKitty-src/src/catSkins.ts
  function clampNum(v, lo, hi) {
    return Math.max(lo, Math.min(hi, v));
  }
  function resolveCatContour(raw) {
    const fsRaw = ((raw == null ? void 0 : raw.faceShape) || "round").toLowerCase();
    const faceShape = fsRaw === "square" || fsRaw === "wide" || fsRaw === "fox" || fsRaw === "oval" ? fsRaw : "round";
    const esRaw = ((raw == null ? void 0 : raw.earShape) || "cat").toLowerCase();
    const earShape = esRaw === "round" || esRaw === "tall" || esRaw === "small" || esRaw === "wide" || esRaw === "folded" || esRaw === "floppy" ? esRaw : "cat";
    const psRaw = ((raw == null ? void 0 : raw.pupilShape) || "oval").toLowerCase();
    const pupilShape = psRaw === "round" || psRaw === "slit" || psRaw === "dot" || psRaw === "star" ? psRaw : "oval";
    const nsRaw = ((raw == null ? void 0 : raw.noseShape) || "cat").toLowerCase();
    const noseShape = nsRaw === "round" || nsRaw === "wide" || nsRaw === "small" || nsRaw === "none" ? nsRaw : "cat";
    const msRaw = ((raw == null ? void 0 : raw.mouthShape) || "w").toLowerCase();
    const mouthShape = msRaw === "smile" || msRaw === "flat" || msRaw === "open" || msRaw === "blep" || msRaw === "none" ? msRaw : "w";
    const ebRaw = ((raw == null ? void 0 : raw.eyebrowStyle) || "none").toLowerCase();
    const eyebrowStyle = ebRaw === "soft" || ebRaw === "thick" || ebRaw === "angry" || ebRaw === "worried" ? ebRaw : "none";
    const numOr = (val, lo, hi, fallback) => typeof val === "number" && Number.isFinite(val) ? clampNum(val, lo, hi) : fallback;
    const defaultHeadWidth = faceShape === "square" ? 1.14 : faceShape === "wide" ? 1.12 : faceShape === "fox" ? 0.98 : faceShape === "oval" ? 0.93 : 1;
    const defaultJawSquareness = faceShape === "square" ? 0.88 : faceShape === "wide" ? 0.36 : 0;
    return {
      faceShape,
      headWidth: numOr(raw == null ? void 0 : raw.headWidth, 0.78, 1.32, defaultHeadWidth),
      jawSquareness: numOr(raw == null ? void 0 : raw.jawSquareness, 0, 1, defaultJawSquareness),
      earShape,
      earScale: numOr(raw == null ? void 0 : raw.earScale, 0.55, 1.55, 1),
      earSpacing: numOr(raw == null ? void 0 : raw.earSpacing, 0.7, 1.35, 1),
      earTilt: numOr(raw == null ? void 0 : raw.earTilt, -0.45, 0.65, 0),
      eyeSquint: numOr(raw == null ? void 0 : raw.eyeSquint, 0, 0.75, 0),
      eyeScale: numOr(raw == null ? void 0 : raw.eyeScale, 0.55, 1.45, 1),
      eyeAspect: numOr(raw == null ? void 0 : raw.eyeAspect, 0.6, 1.4, 1),
      eyeSpacing: numOr(raw == null ? void 0 : raw.eyeSpacing, 0.72, 1.35, 1),
      eyeOffsetY: numOr(raw == null ? void 0 : raw.eyeOffsetY, -1, 1, 0),
      eyeTilt: numOr(raw == null ? void 0 : raw.eyeTilt, -0.5, 0.5, 0),
      pupilShape,
      pupilScale: numOr(raw == null ? void 0 : raw.pupilScale, 0.4, 1.45, 1),
      noseShape,
      noseScale: numOr(raw == null ? void 0 : raw.noseScale, 0.5, 1.8, 1),
      noseOffsetY: numOr(raw == null ? void 0 : raw.noseOffsetY, -1, 1, 0),
      mouthShape,
      mouthScale: numOr(raw == null ? void 0 : raw.mouthScale, 0.55, 1.7, 1),
      mouthOffsetY: numOr(raw == null ? void 0 : raw.mouthOffsetY, -1, 1, 0),
      whiskerLength: numOr(raw == null ? void 0 : raw.whiskerLength, 0, 1.6, 1),
      eyebrowStyle,
      blushAlways: Boolean(raw == null ? void 0 : raw.blushAlways),
      blushScale: numOr(raw == null ? void 0 : raw.blushScale, 0.5, 1.6, 1),
      bodyChubbiness: numOr(raw == null ? void 0 : raw.bodyChubbiness, 0.8, 1.25, 1)
    };
  }
  function parseHexLuminance(hex) {
    const m = hex.trim().match(/^#([0-9a-f]{3}|[0-9a-f]{6})$/i);
    if (!m) return 0.5;
    let h = m[1];
    if (h.length === 3) h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2];
    const r = parseInt(h.slice(0, 2), 16) / 255;
    const g = parseInt(h.slice(2, 4), 16) / 255;
    const b = parseInt(h.slice(4, 6), 16) / 255;
    return 0.299 * r + 0.587 * g + 0.114 * b;
  }
  function isLightColor(hex) {
    return parseHexLuminance(hex) > 0.48;
  }
  function resolveCustomSkin(raw) {
    var _a;
    const fur = raw.furColor || "#f2a452";
    const darkBase = !isLightColor(fur);
    const pattern = raw.pattern || "solid";
    const defaultOutline = darkBase ? null : "#524840";
    const outlineColor = raw.outlineColor !== void 0 ? raw.outlineColor || null : defaultOutline;
    const pawColor = raw.pawColor || (pattern === "tuxedo" ? "#faf9f5" : fur);
    const armColor = raw.armColor || fur;
    const pawIsLight = isLightColor(pawColor);
    return {
      id: raw.id,
      name: raw.name || raw.id,
      isDarkBase: darkBase,
      furColor: fur,
      furSecondaryColor: raw.furSecondaryColor || fur,
      outlineColor,
      legLineColor: raw.legLineColor || (darkBase ? "rgba(214, 218, 224, 0.62)" : "rgba(82, 72, 64, 0.62)"),
      pattern,
      maskColor: raw.maskColor || (pattern === "siamese" ? "#4a382c" : pattern === "bicolor" ? "#9e8e7f" : null),
      foreheadBridgeColor: raw.foreheadBridgeColor || null,
      flankColor: raw.flankColor || null,
      bellyBibColor: raw.bellyBibColor || (pattern === "tuxedo" ? "#faf9f5" : null),
      stripeColor: raw.stripeColor || (pattern === "tabby" ? "#9e5318" : null),
      calicoPatchColor: raw.calicoPatchColor || (pattern === "calico" ? "#3a3533" : null),
      earOuterColor: raw.earOuterColor || raw.maskColor || fur,
      earTipColor: raw.earTipColor || null,
      earInnerColor: raw.earInnerColor || (darkBase ? null : "#efc4c8"),
      earTuftColor: raw.earTuftColor || null,
      tailColor: raw.tailColor || raw.earOuterColor || raw.maskColor || fur,
      tailTipColor: raw.tailTipColor || raw.earTipColor || raw.tailColor || fur,
      tailFluffy: Boolean(raw.tailFluffy),
      tailStripes: Boolean(raw.tailStripes || pattern === "tabby"),
      eyeColorTop: raw.eyeColorTop || "#5a94d6",
      eyeColorBottom: raw.eyeColorBottom || raw.eyeColorTop || "#a3d2f2",
      rightEyeColorTop: raw.rightEyeColorTop || raw.eyeColorTop || "#5a94d6",
      rightEyeColorBottom: raw.rightEyeColorBottom || raw.rightEyeColorTop || raw.eyeColorBottom || raw.eyeColorTop || "#a3d2f2",
      pupilColor: raw.pupilColor || "#10141e",
      eyeCatchlight: (_a = raw.eyeCatchlight) != null ? _a : !darkBase,
      eyeRimColor: raw.eyeRimColor || (darkBase ? null : "rgba(42, 46, 58, 0.78)"),
      squintColor: raw.squintColor || (darkBase ? raw.eyeColorTop || "#d4f044" : "#2c2928"),
      squintGlowColor: raw.squintGlowColor || null,
      noseColor: raw.noseColor !== void 0 ? raw.noseColor || null : darkBase ? null : "#ee8e9e",
      mouthColor: raw.mouthColor || (darkBase ? null : "rgba(72, 68, 76, 0.78)"),
      blushColor: raw.blushColor || (darkBase ? null : "#f492a6"),
      whiskerColor: raw.whiskerColor || (darkBase ? "rgba(210, 214, 220, 0.56)" : "rgba(84, 76, 70, 0.56)"),
      eyebrowColor: raw.eyebrowColor || (darkBase ? "#e8e2d4" : outlineColor || "#4a3d35"),
      armColor,
      pawColor,
      pawOutlineColor: raw.pawOutlineColor !== void 0 ? raw.pawOutlineColor || null : pawIsLight ? outlineColor || "#524840" : null,
      armCreaseColor: raw.armCreaseColor !== void 0 ? raw.armCreaseColor || null : !pawIsLight ? "rgba(216, 218, 222, 0.62)" : null,
      accentColor: raw.accentColor || "#d2f244",
      accentSideColor: raw.accentSideColor || "#8cb014",
      contour: resolveCatContour(raw),
      spots: Array.isArray(raw.spots) ? raw.spots : []
    };
  }

  // asset-stub:./assets/dafeiyu/notail_idle.webp
  var notail_idle_default = "data:,";

  // asset-stub:./assets/dafeiyu/notail_blink.webp
  var notail_blink_default = "data:,";

  // asset-stub:./assets/dafeiyu/notail_shy.webp
  var notail_shy_default = "data:,";

  // asset-stub:./assets/dafeiyu/notail_happy2.webp
  var notail_happy2_default = "data:,";

  // ../../../projects/DadaKitty-src/src/dafeiyuRenderer.ts
  function resolveBigFishLayoutMetrics(layout) {
    var _a;
    const id = (_a = layout.keyboardLayout) != null ? _a : layout.is108 ? "108" : "65";
    if (id === "108") {
      return {
        charX: 268,
        baseCharY: 366,
        drawW: 268,
        mouseShiftTyping: -88,
        mouseShiftIdle: -125,
        typingShiftAmp: 22,
        maxMouseReach: 96
      };
    }
    if (id === "98") {
      return {
        charX: 232,
        baseCharY: 365,
        drawW: 265,
        mouseShiftTyping: -64,
        mouseShiftIdle: -84,
        typingShiftAmp: 18,
        maxMouseReach: 92
      };
    }
    return {
      charX: 192,
      baseCharY: 364,
      drawW: 262,
      mouseShiftTyping: -38,
      mouseShiftIdle: -38,
      typingShiftAmp: 13,
      maxMouseReach: 88
    };
  }
  var DaFeiYuRenderer = class {
    constructor() {
      __publicField(this, "sprites", null);
      __publicField(this, "hairBangsCanvas", null);
      __publicField(this, "hairBangsAttempted", false);
      __publicField(this, "lastKeyAt", -1e4);
      __publicField(this, "lastKeyGazeAt", -1e4);
      __publicField(this, "lastKeyPtX", 214);
      __publicField(this, "lastKeyPtY", 353);
      __publicField(this, "lastMouseClickAt", -1e4);
      __publicField(this, "keyTimes", []);
      __publicField(this, "typingHeat", 0);
      __publicField(this, "blushLevel", 0);
      __publicField(this, "moodTier", 0);
      __publicField(this, "moodChangedAt", -1e4);
      __publicField(this, "nextBlinkAt", performance.now() + 3600 + Math.random() * 2600);
      __publicField(this, "blinkUntil", 0);
      // Live2D eye gaze offset in native 224x278 sprite pixel coordinates
      __publicField(this, "eyeGazeX", 0);
      __publicField(this, "eyeGazeY", 0);
      __publicField(this, "bodyShiftX", 0);
      __publicField(this, "bodyShiftVel", 0);
      __publicField(this, "bodyShiftTarget", 0);
      __publicField(this, "bodyTilt", 0);
      __publicField(this, "bodyTiltVel", 0);
      __publicField(this, "bodyTiltTarget", 0);
      __publicField(this, "bodyDiveY", 0);
      __publicField(this, "bodyBob", 0);
      __publicField(this, "leftHand", {
        x: 155,
        y: 312,
        tx: 155,
        ty: 312,
        lastAt: -1e4,
        squash: 0,
        heldVks: /* @__PURE__ */ new Set()
      });
      __publicField(this, "rightHand", {
        x: 235,
        y: 312,
        tx: 235,
        ty: 312,
        lastAt: -1e4,
        squash: 0,
        heldVks: /* @__PURE__ */ new Set()
      });
      __publicField(this, "tail", {
        relX: 84,
        relY: -36,
        activeWag: 0,
        wagPhaseX: 0,
        wagPhaseY: 0,
        slapAt: -1e4,
        releaseAt: -1e4,
        slapTargetX: 340,
        slapTargetY: 355,
        heldVks: /* @__PURE__ */ new Set(),
        squash: 0,
        phase: 0
      });
      __publicField(this, "ripples", []);
      __publicField(this, "particles", []);
    }
    ensureSprites() {
      if (!this.sprites) {
        const mk = (src) => {
          const img = new Image();
          img.decoding = "async";
          img.src = src;
          return img;
        };
        this.sprites = {
          idle: mk(notail_idle_default),
          blink: mk(notail_blink_default),
          shy: mk(notail_shy_default),
          happy: mk(notail_happy2_default)
        };
      }
      return this.sprites;
    }
    releaseSprites() {
      if (this.sprites) {
        for (const img of Object.values(this.sprites)) {
          img.src = "";
        }
        this.sprites = null;
      }
      if (this.hairBangsCanvas) {
        this.hairBangsCanvas.width = 0;
        this.hairBangsCanvas.height = 0;
        this.hairBangsCanvas = null;
      }
      this.hairBangsAttempted = false;
    }
    onPrivacyModeChanged(active) {
      if (active) {
        this.leftHand.heldVks.clear();
        this.rightHand.heldVks.clear();
        this.tail.heldVks.clear();
        this.ripples.length = 0;
      }
    }
    onPrivacyTyping() {
      this.bodyBob = Math.min(0.65, this.bodyBob + 0.42);
    }
    resetLeftHandForMouse() {
      this.leftHand.lastAt = -1e4;
    }
    onMouseAction(now = performance.now()) {
      this.lastMouseClickAt = now;
    }
    getHandBusyState(now) {
      const leftHeld = this.leftHand.heldVks.size;
      const rightHeld = this.rightHand.heldVks.size;
      const rightBusy = rightHeld > 0 || now - this.rightHand.lastAt < 135;
      return { leftHeld, rightHeld, rightBusy };
    }
    triggerTailPreview(pt, layout) {
      if (layout.privacyMode) return;
      const now = performance.now();
      this.lastKeyGazeAt = now;
      this.lastKeyPtX = pt.x;
      this.lastKeyPtY = pt.y;
      this.tail.slapAt = now;
      this.tail.releaseAt = now + 220;
      this.tail.slapTargetX = pt.x;
      this.tail.slapTargetY = pt.y;
      this.tail.squash = 1;
      this.bodyBob = Math.min(1, this.bodyBob + 0.55);
      const normX = Math.max(-1, Math.min(1, (pt.x - layout.kbCenterX) / (layout.kbWidth * 0.46)));
      this.bodyTiltTarget = normX * 0.065;
      this.bodyShiftTarget = normX * 8;
      this.ripples.push({ x: pt.x, y: pt.y, r: 6, life: 1 });
      this.ripples.push({ x: pt.x, y: pt.y, r: 2, life: 0.85 });
      this.spawnParticles(pt.x, pt.y - 8, 3, true);
    }
    onKeyDown(vk, pt, layout, repeat, useTail) {
      if (layout.privacyMode || repeat) return;
      const now = performance.now();
      this.lastKeyAt = now;
      this.lastKeyGazeAt = now;
      this.lastKeyPtX = pt.x;
      this.lastKeyPtY = pt.y;
      this.keyTimes.push(now);
      this.bodyBob = Math.min(1.1, this.bodyBob + 0.72);
      const metrics = resolveBigFishLayoutMetrics(layout);
      const charX = metrics.charX;
      const normX = Math.max(-1, Math.min(1, (pt.x - layout.kbCenterX) / (layout.kbWidth * 0.46)));
      const mouseBusy = layout.mouseLeft || layout.mouseRight || now - layout.mouseActiveAt < 900;
      const isLeftSide = pt.x < layout.kbCenterX - 2;
      if (useTail) {
        this.tail.slapAt = now;
        this.tail.releaseAt = -1e4;
        this.tail.heldVks.add(vk);
        this.tail.slapTargetX = pt.x;
        this.tail.slapTargetY = pt.y;
        this.tail.squash = 1;
        if (!mouseBusy) {
          this.bodyTiltTarget = normX >= 0 ? -0.075 : 0.055;
          this.bodyShiftTarget = normX >= 0 ? -7 : 8;
        }
        this.ripples.push({ x: pt.x, y: pt.y, r: 6, life: 1 });
        this.ripples.push({ x: pt.x, y: pt.y, r: 2, life: 0.85 });
        this.spawnParticles(pt.x, pt.y - 8, 3, true);
      } else if (mouseBusy) {
        const shiftBase = metrics.mouseShiftTyping;
        const curCharX = charX + shiftBase;
        const comfortX = Math.max(curCharX - 10, Math.min(curCharX + 92, pt.x));
        const comfortY = Math.min(layout.kbCenterY + 6, pt.y);
        this.rightHand.tx = comfortX;
        this.rightHand.ty = comfortY;
        this.rightHand.lastAt = now;
        this.rightHand.squash = 1;
        this.rightHand.heldVks.add(vk);
      } else {
        this.bodyTiltTarget = normX * 0.095;
        this.bodyShiftTarget = normX * metrics.typingShiftAmp;
        const comfortX = charX + this.bodyShiftTarget + Math.max(-76, Math.min(76, (pt.x - charX) * 0.78));
        const comfortY = Math.min(layout.kbCenterY + 10, pt.y);
        if (isLeftSide) {
          this.leftHand.tx = comfortX;
          this.leftHand.ty = comfortY;
          this.leftHand.lastAt = now;
          this.leftHand.squash = 1;
          this.leftHand.heldVks.add(vk);
        } else {
          this.rightHand.tx = comfortX;
          this.rightHand.ty = comfortY;
          this.rightHand.lastAt = now;
          this.rightHand.squash = 1;
          this.rightHand.heldVks.add(vk);
        }
      }
    }
    onKeyUp(vk) {
      const now = performance.now();
      this.leftHand.heldVks.delete(vk);
      this.rightHand.heldVks.delete(vk);
      if (this.tail.heldVks.has(vk)) {
        this.tail.heldVks.delete(vk);
        if (this.tail.heldVks.size === 0) {
          this.tail.releaseAt = now;
        }
      }
    }
    spawnParticles(x, y, count, onlyDrop) {
      for (let i = 0; i < count; i++) {
        this.particles.push({
          x: x + (Math.random() - 0.5) * (onlyDrop ? 28 : 48),
          y: y + (Math.random() - 0.5) * 16,
          vx: (Math.random() - 0.5) * (onlyDrop ? 2.2 : 0.8),
          vy: -1.1 - Math.random() * 1.2,
          life: 1,
          kind: onlyDrop ? "drop" : Math.random() > 0.45 ? "heart" : "drop"
        });
      }
    }
    update(dt, now, layout) {
      var _a;
      this.bodyBob *= Math.exp(-12 * dt);
      const isHappy = !layout.privacyMode && layout.petEnergy > 0.25;
      const isTyping = !layout.privacyMode && (now - this.lastKeyAt < 550 || this.tail.heldVks.size > 0 || this.leftHand.heldVks.size > 0 || this.rightHand.heldVks.size > 0);
      const mouseMode = !layout.privacyMode && !isHappy && (layout.mouseLeft || layout.mouseRight || now - layout.mouseActiveAt < 900);
      while (this.keyTimes.length && now - this.keyTimes[0] > 2800) {
        this.keyTimes.shift();
      }
      const typingCPS = this.keyTimes.length / 2.8;
      const heatTarget = layout.privacyMode ? 0 : Math.min(1, Math.max(0, (typingCPS - 2.4) / 5.4));
      if (heatTarget > this.typingHeat) {
        this.typingHeat += (heatTarget - this.typingHeat) * (1 - Math.exp(-2.2 * dt));
      } else {
        this.typingHeat += (heatTarget - this.typingHeat) * (1 - Math.exp(-0.65 * dt));
      }
      const dwell = now - this.moodChangedAt;
      if (this.moodTier === 0) {
        if (this.typingHeat >= 0.4 && dwell >= 1400) {
          this.moodTier = 1;
          this.moodChangedAt = now;
        }
      } else if (this.moodTier === 1) {
        if (this.typingHeat >= 0.78 && dwell >= 1800) {
          this.moodTier = 2;
          this.moodChangedAt = now;
        } else if (this.typingHeat < 0.22 && dwell >= 2200) {
          this.moodTier = 0;
          this.moodChangedAt = now;
        }
      } else if (this.moodTier === 2) {
        if (this.typingHeat < 0.55 && dwell >= 2200) {
          this.moodTier = 1;
          this.moodChangedAt = now;
        }
      }
      const targetBlush = Math.max(
        this.typingHeat * 0.92,
        isHappy ? 0.45 : 0,
        layout.privacyMode ? 0.46 : 0,
        this.moodTier === 1 ? 0.55 : this.moodTier === 2 ? 0.85 : 0
      );
      this.blushLevel += (targetBlush - this.blushLevel) * (1 - Math.exp(-3.2 * dt));
      if (now >= this.nextBlinkAt) {
        this.blinkUntil = now + 135;
        this.nextBlinkAt = now + 4500 + Math.random() * 2700;
      }
      const metrics = resolveBigFishLayoutMetrics(layout);
      const charX = metrics.charX;
      if (isHappy && Math.random() < 0.06) {
        this.spawnParticles(charX + this.bodyShiftX, 120, 1, false);
      } else if (!layout.privacyMode && this.moodTier === 2 && Math.random() < 0.025) {
        this.spawnParticles(charX + this.bodyShiftX, 124, 1, false);
      }
      const peekAmt = Math.max(0, Math.min(1, (_a = layout.peekAmount) != null ? _a : 0));
      const isPeeking = peekAmt > 0.08;
      if (isPeeking) {
        this.bodyShiftTarget = 0;
        this.bodyTiltTarget = Math.sin(now * 26e-4) * 0.025;
        this.bodyDiveY *= Math.exp(-10 * dt);
      } else if (layout.privacyMode) {
        this.bodyShiftTarget = 0;
        const shySway = Math.sin(now * 42e-4) * 0.032 + (now - layout.privacyTypingAt < 240 ? Math.sin(now * 0.04) * 0.024 : 0);
        this.bodyTiltTarget = shySway;
        this.bodyDiveY *= Math.exp(-9 * dt);
      } else if (mouseMode) {
        const baseShift = metrics.mouseShiftIdle;
        this.bodyShiftTarget = baseShift + (layout.mouseNX - 0.5) * 12;
        this.bodyTiltTarget = -0.1;
        this.bodyDiveY += (8 - this.bodyDiveY) * (1 - Math.exp(-10 * dt));
      } else if (!isTyping) {
        this.bodyShiftTarget = 0;
        this.bodyTiltTarget = 0;
        this.bodyDiveY *= Math.exp(-9 * dt);
      } else {
        this.bodyDiveY *= Math.exp(-9 * dt);
      }
      const shiftAcc = (this.bodyShiftTarget - this.bodyShiftX) * 160 - this.bodyShiftVel * 18;
      this.bodyShiftVel += shiftAcc * dt;
      this.bodyShiftX += this.bodyShiftVel * dt;
      const tiltAcc = (this.bodyTiltTarget - this.bodyTilt) * 180 - this.bodyTiltVel * 17;
      this.bodyTiltVel += tiltAcc * dt;
      this.bodyTilt += this.bodyTiltVel * dt;
      const lastClickTs = Math.max(this.lastMouseClickAt, layout.mouseClickAt || -1e4);
      const activeMouseClick = !layout.privacyMode && !isHappy && !isPeeking && (layout.mouseLeft || layout.mouseRight || now - lastClickTs < 950);
      const activeKeyGaze = !layout.privacyMode && !isHappy && !isPeeking && (now - this.lastKeyGazeAt < 950 || this.leftHand.heldVks.size > 0 || this.rightHand.heldVks.size > 0 || this.tail.heldVks.size > 0);
      let gazeTarget = !layout.privacyMode && !isHappy ? layout.cursor : null;
      if (activeKeyGaze && (!activeMouseClick || this.lastKeyGazeAt > lastClickTs)) {
        gazeTarget = { x: this.lastKeyPtX, y: this.lastKeyPtY };
      } else if (!gazeTarget && !isPeeking && (activeMouseClick || mouseMode)) {
        gazeTarget = { x: layout.mouseBtnX, y: layout.mouseBtnY };
      }
      let gazeTx = 0;
      let gazeTy = 0;
      if (gazeTarget) {
        const g = this.computeGeom(now, layout);
        const eyeWorld = g.spritePointToWorld(0.49, 0.495);
        const wdx = gazeTarget.x - eyeWorld.x;
        const wdy = gazeTarget.y - eyeWorld.y;
        const c = Math.cos(-this.bodyTilt);
        const s = Math.sin(-this.bodyTilt);
        const localDx = wdx * c - wdy * s;
        const localDy = wdx * s + wdy * c;
        gazeTx = Math.max(-4.6, Math.min(4.6, localDx / 21));
        gazeTy = Math.max(-4.3, Math.min(4.3, localDy / 29));
      }
      const gazeRate = gazeTarget ? 24 : 8.5;
      const gazeLerp = 1 - Math.exp(-gazeRate * dt);
      this.eyeGazeX += (gazeTx - this.eyeGazeX) * gazeLerp;
      this.eyeGazeY += (gazeTy - this.eyeGazeY) * gazeLerp;
      const gTail = this.computeGeom(now, layout);
      const tailRoot = gTail.spritePointToWorld(0.56, 0.785);
      const wagSpeed = isHappy ? 0.015 : this.typingHeat > 0.45 ? 0.014 : isTyping ? 82e-4 : 42e-4;
      const wagRate = wagSpeed * 1e3;
      this.tail.wagPhaseX = (this.tail.wagPhaseX + dt * wagRate) % (Math.PI * 2);
      this.tail.wagPhaseY = (this.tail.wagPhaseY + dt * wagRate * 1.15) % (Math.PI * 2);
      const idleWag = Math.sin(this.tail.wagPhaseX) * (isHappy ? 0.34 : 0.16 + this.typingHeat * 0.16);
      const maxIdleOffX = Math.max(54, Math.min(86, layout.logicalW - 26 - tailRoot.x));
      const idleOffX = maxIdleOffX + Math.sin(this.tail.wagPhaseX) * 9;
      const idleOffY = -36 + Math.cos(this.tail.wagPhaseY) * 7;
      const tailAge = Math.max(0, now - this.tail.slapAt);
      const holdingSlap = !layout.privacyMode && (this.tail.heldVks.size > 0 || this.tail.slapAt > 0 && tailAge < 260);
      let targetPhase = 0;
      if (holdingSlap) {
        targetPhase = Math.min(1, tailAge / 65);
      } else if (!layout.privacyMode && this.tail.slapAt > 0) {
        const holdEnd = Math.max(this.tail.slapAt + 260, this.tail.releaseAt);
        const retElapsed = Math.max(0, now - holdEnd);
        targetPhase = Math.max(0, 1 - retElapsed / 220);
      }
      this.tail.phase += (targetPhase - this.tail.phase) * (1 - Math.exp(-34 * dt));
      if (this.tail.phase < 2e-3 && targetPhase === 0) this.tail.phase = 0;
      const slapOffX = this.tail.slapTargetX - tailRoot.x;
      const slapOffY = this.tail.slapTargetY - tailRoot.y;
      const targetRelX = idleOffX + (slapOffX - idleOffX) * this.tail.phase;
      const targetRelY = idleOffY + (slapOffY - idleOffY) * this.tail.phase;
      const tLerp = 1 - Math.exp(-36 * dt);
      this.tail.relX += (targetRelX - this.tail.relX) * tLerp;
      this.tail.relY += (targetRelY - this.tail.relY) * tLerp;
      this.tail.squash *= Math.exp(-11 * dt);
      this.tail.activeWag = idleWag * (1 - this.tail.phase) + -0.08 * this.tail.phase;
      for (let i = this.ripples.length - 1; i >= 0; i--) {
        const rp = this.ripples[i];
        rp.r += 58 * dt;
        rp.life -= 2.2 * dt;
        if (rp.life <= 0) this.ripples.splice(i, 1);
      }
      for (let i = this.particles.length - 1; i >= 0; i--) {
        const p = this.particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.life -= 0.022 * (dt * 60);
        if (p.life <= 0) this.particles.splice(i, 1);
      }
    }
    computeGeom(now, layout) {
      const metrics = resolveBigFishLayoutMetrics(layout);
      const charX = metrics.charX;
      const baseCharY = metrics.baseCharY;
      const breath = Math.sin(now * 34e-4) * 2.2 + this.bodyBob * 3.8 + this.bodyDiveY;
      const charCenterX = charX + this.bodyShiftX;
      const charBaseY = baseCharY + breath;
      const drawW = metrics.drawW;
      const drawH = drawW * (278 / 224);
      const pivotOff = 48;
      const pivotY = charBaseY - pivotOff;
      const spritePointToWorld = (normX, normY) => {
        const lx = (normX - 0.5) * drawW;
        const ly = normY * drawH - drawH + pivotOff;
        const c = Math.cos(this.bodyTilt);
        const s = Math.sin(this.bodyTilt);
        return {
          x: charCenterX + lx * c - ly * s,
          y: pivotY + lx * s + ly * c
        };
      };
      return {
        charCenterX,
        charBaseY,
        drawW,
        drawH,
        pivotOff,
        pivotY,
        spritePointToWorld
      };
    }
    ensureHairBangsCanvas(img) {
      var _a;
      if (this.hairBangsAttempted) return this.hairBangsCanvas;
      if (!img.complete || img.naturalWidth <= 0) return null;
      this.hairBangsAttempted = true;
      try {
        const cropX = 60;
        const cropY = 105;
        const cropW = 102;
        const cropH = 42;
        const srcCanvas = document.createElement("canvas");
        srcCanvas.width = 224;
        srcCanvas.height = 278;
        const sctx = srcCanvas.getContext("2d", { willReadFrequently: true });
        if (!sctx) return null;
        sctx.drawImage(img, 0, 0, 224, 278);
        const idata = sctx.getImageData(cropX, cropY, cropW, cropH);
        const d = idata.data;
        for (let ly = 0; ly < cropH; ly++) {
          const y = cropY + ly;
          for (let lx = 0; lx < cropW; lx++) {
            const x = cropX + lx;
            const idx = (ly * cropW + lx) * 4;
            const r = d[idx];
            const g = d[idx + 1];
            const b = d[idx + 2];
            const a = d[idx + 3];
            const inCenterBangs = x >= 96 && x <= 122 && y <= 137 || x >= 100 && x <= 118 && y <= 141;
            const inOuterHair = (x <= 69 || x >= 149) && y <= 145;
            const isHairPixel = a > 90 && (r < 175 && b >= r - 6 || r < 125 && g < 120 && b < 165);
            if (!((inCenterBangs || inOuterHair) && isHairPixel)) {
              d[idx + 3] = 0;
            }
          }
        }
        const out = document.createElement("canvas");
        out.width = cropW;
        out.height = cropH;
        const octx = (_a = out.getContext("2d", { willReadFrequently: true })) != null ? _a : out.getContext("2d");
        if (!octx) return null;
        octx.putImageData(idata, 0, 0);
        this.hairBangsCanvas = out;
        return out;
      } catch (e) {
        return null;
      }
    }
    traceClosedSpline(ctx, pts) {
      const n = pts.length;
      if (n < 3) return;
      ctx.beginPath();
      ctx.moveTo(pts[0][0], pts[0][1]);
      for (let i = 0; i < n; i++) {
        const p0 = pts[(i - 1 + n) % n];
        const p1 = pts[i];
        const p2 = pts[(i + 1) % n];
        const p3 = pts[(i + 2) % n];
        const cp1x = p1[0] + (p2[0] - p0[0]) / 6;
        const cp1y = p1[1] + (p2[1] - p0[1]) / 6;
        const cp2x = p2[0] - (p3[0] - p1[0]) / 6;
        const cp2y = p2[1] - (p3[1] - p1[1]) / 6;
        ctx.bezierCurveTo(cp1x, cp1y, cp2x, cp2y, p2[0], p2[1]);
      }
      ctx.closePath();
    }
    /**
     * Draws Live2D-style moving sapphire eyes in native 224x278 sprite space when looking toward mouse/keyboard.
     * Smoothly crossfades to 100% original untouched sprite pixels when looking straight ahead at rest.
     */
    renderLiveEyes(ctx, gazeX, gazeY, idleImg) {
      const gazeMag = Math.hypot(gazeX, gazeY);
      const alpha = Math.min(1, gazeMag / 0.55);
      if (alpha <= 0.02) return;
      const eyes = [
        {
          side: -1,
          ix: 84.5,
          iy: 137.4,
          irx: 9.7,
          iry: 10.2,
          pts: [
            [69.8, 132.8],
            [76, 128],
            [85, 127.4],
            [93.5, 129.4],
            [97.2, 134.5],
            [95.5, 143.5],
            [89, 147.2],
            [80, 147.2],
            [72.5, 143.8],
            [69.8, 138]
          ]
        },
        {
          side: 1,
          ix: 133.5,
          iy: 137.2,
          irx: 9.8,
          iry: 10.2,
          pts: [
            [120.8, 134.5],
            [124.5, 129.2],
            [133.5, 127.2],
            [142.5, 128],
            [148.2, 132.8],
            [148.2, 138],
            [145.5, 143.8],
            [138, 147.2],
            [129, 147.2],
            [122.5, 143.5]
          ]
        }
      ];
      ctx.save();
      ctx.globalAlpha = alpha;
      for (const e of eyes) {
        ctx.save();
        this.traceClosedSpline(ctx, e.pts);
        ctx.clip();
        const scleraGrad = ctx.createLinearGradient(0, 127, 0, 146);
        scleraGrad.addColorStop(0, "#c0b4c8");
        scleraGrad.addColorStop(0.28, "#e8dce2");
        scleraGrad.addColorStop(0.58, "#f6ecf0");
        scleraGrad.addColorStop(1, "#faf3f5");
        ctx.fillStyle = scleraGrad;
        ctx.fillRect(e.ix - 18, 125, 36, 25);
        const icx = e.ix + gazeX;
        const icy = e.iy + gazeY;
        const irx = e.irx;
        const iry = e.iry;
        ctx.fillStyle = "#1a2446";
        ctx.beginPath();
        ctx.ellipse(icx, icy, irx, iry, 0, 0, Math.PI * 2);
        ctx.fill();
        const irisGrad = ctx.createLinearGradient(icx, icy - iry * 0.92, icx, icy + iry * 0.92);
        irisGrad.addColorStop(0, "#162654");
        irisGrad.addColorStop(0.36, "#28407c");
        irisGrad.addColorStop(0.66, "#5898ca");
        irisGrad.addColorStop(0.88, "#b6e4f6");
        irisGrad.addColorStop(1, "#90b8cc");
        ctx.fillStyle = irisGrad;
        ctx.beginPath();
        ctx.ellipse(icx, icy, irx * 0.91, iry * 0.91, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "rgba(164, 226, 248, 0.62)";
        ctx.beginPath();
        ctx.ellipse(icx, icy + iry * 0.44, irx * 0.62, iry * 0.3, 0, 0, Math.PI * 2);
        ctx.fill();
        const pcx = icx + gazeX * 0.22;
        const pcy = icy + gazeY * 0.22 - 0.4;
        const prx = irx * 0.42;
        const pry = iry * 0.46;
        ctx.fillStyle = "rgba(10, 30, 74, 0.92)";
        ctx.beginPath();
        ctx.ellipse(pcx, pcy, prx, pry, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "rgba(4, 18, 52, 0.96)";
        ctx.beginPath();
        ctx.ellipse(pcx, pcy, prx * 0.52, pry * 0.52, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "rgba(18, 28, 64, 0.40)";
        ctx.beginPath();
        ctx.ellipse(icx, icy - iry * 0.72, irx * 0.95, iry * 0.48, 0, 0, Math.PI * 2);
        ctx.fill();
        const hlX = icx + (e.side === -1 ? 0.6 : -0.3);
        const hlY = icy - iry * 0.5;
        ctx.fillStyle = "rgba(244, 250, 255, 0.97)";
        ctx.beginPath();
        ctx.arc(hlX, hlY, 2.1, 0, Math.PI * 2);
        ctx.fill();
        const hl2X = icx + (e.side === -1 ? -3.4 : 3.4);
        const hl2Y = icy + iry * 0.3;
        ctx.fillStyle = "rgba(235, 250, 255, 0.78)";
        ctx.beginPath();
        ctx.arc(hl2X, hl2Y, 0.85, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
      const bangs = this.ensureHairBangsCanvas(idleImg);
      if (bangs) {
        ctx.drawImage(bangs, 60, 105);
      }
      ctx.restore();
    }
    /** Layer 1 (drawn BEFORE keyboard & mouse): waist-anchored whale tail + BigFish sprite + Live2D eyes + soft blush. */
    renderBody(ctx, now, layout, peekAmount = 0) {
      const g = this.computeGeom(now, layout);
      const isHappy = !layout.privacyMode && layout.petEnergy > 0.25;
      const isBlinking = now < this.blinkUntil;
      const peekP = Math.max(0, Math.min(1, peekAmount));
      if (peekP <= 0.35) {
        const tailRoot = g.spritePointToWorld(0.56, 0.785);
        const tipX = tailRoot.x + this.tail.relX;
        const tipY = tailRoot.y + this.tail.relY;
        ctx.save();
        if (peekP > 0.05) {
          ctx.globalAlpha *= Math.max(0, 1 - (peekP - 0.05) / 0.3);
        }
        this.drawWhaleTail(
          ctx,
          tailRoot.x,
          tailRoot.y,
          tipX,
          tipY,
          this.tail.phase,
          this.tail.activeWag,
          layout.logicalW,
          "back"
        );
        ctx.restore();
      }
      let exprKey = "idle";
      if (layout.privacyMode) exprKey = "blink";
      else if (isHappy || this.moodTier === 2) exprKey = "happy";
      else if (this.moodTier === 1) exprKey = "shy";
      else if (isBlinking) exprKey = "blink";
      const sprites = this.ensureSprites();
      const img = sprites[exprKey] || sprites.idle;
      if (img && img.complete && img.naturalWidth > 0) {
        ctx.save();
        if (peekP < 0.05) {
          ctx.beginPath();
          ctx.rect(0, 0, layout.logicalW, layout.kbCenterY - layout.kbHeight * 0.36);
          ctx.clip();
        }
        ctx.translate(g.charCenterX, g.pivotY);
        ctx.rotate(this.bodyTilt);
        ctx.scale(1 + this.bodyBob * 0.022, 1 - this.bodyBob * 0.018);
        ctx.drawImage(img, -g.drawW * 0.5, -g.drawH + g.pivotOff, g.drawW, g.drawH);
        if (exprKey === "idle") {
          ctx.save();
          ctx.translate(-g.drawW * 0.5, -g.drawH + g.pivotOff);
          ctx.scale(g.drawW / 224, g.drawH / 278);
          this.renderLiveEyes(ctx, this.eyeGazeX, this.eyeGazeY, sprites.idle);
          ctx.restore();
        }
        if (this.blushLevel > 0.08) {
          const cheeks = [
            { x: (0.372 - 0.5) * g.drawW, y: 0.562 * g.drawH - g.drawH + g.pivotOff },
            { x: (0.616 - 0.5) * g.drawW, y: 0.562 * g.drawH - g.drawH + g.pivotOff }
          ];
          for (const ch of cheeks) {
            const rX = 11.5 + this.blushLevel * 4.5;
            const rY = 6.2 + this.blushLevel * 2.2;
            const grad = ctx.createRadialGradient(ch.x, ch.y, 1, ch.x, ch.y, rX);
            grad.addColorStop(0, `rgba(255, 110, 148, ${(this.blushLevel * 0.46).toFixed(3)})`);
            grad.addColorStop(0.55, `rgba(255, 138, 170, ${(this.blushLevel * 0.22).toFixed(3)})`);
            grad.addColorStop(1, "rgba(255, 140, 170, 0)");
            ctx.fillStyle = grad;
            ctx.beginPath();
            ctx.ellipse(ch.x, ch.y, rX, rY, 0, 0, Math.PI * 2);
            ctx.fill();
            if (this.blushLevel > 0.52) {
              const lineA = Math.min(1, (this.blushLevel - 0.52) / 0.4) * 0.36;
              ctx.strokeStyle = `rgba(235, 88, 132, ${lineA.toFixed(3)})`;
              ctx.lineWidth = 1.05;
              ctx.lineCap = "round";
              ctx.beginPath();
              for (const ox of [-3.4, 0, 3.4]) {
                ctx.moveTo(ch.x + ox - 0.9, ch.y + 1.8);
                ctx.lineTo(ch.x + ox + 1, ch.y - 1.5);
              }
              ctx.stroke();
            }
          }
        }
        ctx.restore();
      }
    }
    /** Layer 2 (drawn AFTER keyboard & mouse): water ripples, animated whale tail, plump round hands, particles. */
    renderForeground(ctx, dt, now, layout) {
      const g = this.computeGeom(now, layout);
      const shL = g.spritePointToWorld(0.39, 0.653);
      const shR = g.spritePointToWorld(0.61, 0.653);
      const tailRoot = g.spritePointToWorld(0.56, 0.785);
      const isHappy = !layout.privacyMode && layout.petEnergy > 0.25;
      const mouseMode = !layout.privacyMode && !isHappy && (layout.mouseLeft || layout.mouseRight || now - layout.mouseActiveAt < 900);
      for (const rp of this.ripples) {
        ctx.save();
        ctx.globalAlpha = rp.life * 0.82;
        ctx.strokeStyle = "#67d8ff";
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.ellipse(rp.x, rp.y, rp.r, rp.r * 0.55, 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }
      if (this.tail.phase > 0.12) {
        const tipX = tailRoot.x + this.tail.relX;
        const tipY = tailRoot.y + this.tail.relY;
        this.drawWhaleTail(
          ctx,
          tailRoot.x,
          tailRoot.y,
          tipX,
          tipY,
          this.tail.phase,
          this.tail.activeWag,
          layout.logicalW,
          "front"
        );
      }
      const leftTyping = !layout.privacyMode && !mouseMode && (now - this.leftHand.lastAt < 380 || this.leftHand.heldVks.size > 0);
      const rightTyping = !layout.privacyMode && (now - this.rightHand.lastAt < 380 || this.rightHand.heldVks.size > 0);
      let lTargetX;
      let lTargetY;
      let rTargetX;
      let rTargetY;
      if (layout.privacyMode) {
        const eyeL = g.spritePointToWorld(0.39, 0.476);
        const eyeR = g.spritePointToWorld(0.598, 0.476);
        const shyBob = Math.sin(now * 8e-3) * 1.4;
        lTargetX = eyeL.x;
        lTargetY = eyeL.y + shyBob;
        rTargetX = eyeR.x;
        rTargetY = eyeR.y - shyBob;
      } else if (isHappy) {
        const cheer = Math.sin(now * 0.016) * 5;
        lTargetX = shL.x - 14;
        lTargetY = shL.y + 4 + cheer;
        rTargetX = shR.x + 14;
        rTargetY = shR.y + 4 - cheer;
      } else {
        if (mouseMode) {
          const pressOff = layout.mouseLeft || layout.mouseRight ? 2.5 : 0;
          lTargetX = layout.mouseBtnX;
          lTargetY = layout.mouseBtnY + pressOff;
        } else if (leftTyping) {
          lTargetX = this.leftHand.tx;
          lTargetY = this.leftHand.ty;
        } else {
          lTargetX = shL.x - 15;
          lTargetY = shL.y + 34;
        }
        if (rightTyping) {
          rTargetX = this.rightHand.tx;
          rTargetY = this.rightHand.ty;
        } else {
          rTargetX = shR.x + 15;
          rTargetY = shR.y + 34;
        }
      }
      const hLerp = 1 - Math.exp(-26 * dt);
      this.leftHand.x += (lTargetX - this.leftHand.x) * hLerp;
      this.leftHand.y += (lTargetY - this.leftHand.y) * hLerp;
      this.rightHand.x += (rTargetX - this.rightHand.x) * hLerp;
      this.rightHand.y += (rTargetY - this.rightHand.y) * hLerp;
      this.leftHand.squash *= Math.exp(-14 * dt);
      this.rightHand.squash *= Math.exp(-14 * dt);
      const maxMouseReach = resolveBigFishLayoutMetrics(layout).maxMouseReach;
      this.drawChubbyArm(
        ctx,
        shL.x,
        shL.y,
        this.leftHand.x,
        this.leftHand.y,
        "left",
        this.leftHand.squash,
        mouseMode ? maxMouseReach : 72
      );
      this.drawChubbyArm(
        ctx,
        shR.x,
        shR.y,
        this.rightHand.x,
        this.rightHand.y,
        "right",
        this.rightHand.squash,
        mouseMode ? 86 : 72
      );
      for (const p of this.particles) {
        ctx.save();
        ctx.globalAlpha = Math.max(0, p.life);
        ctx.font = "14px sans-serif";
        ctx.fillText(p.kind === "heart" ? "\u{1F499}" : "\u{1F4A7}", p.x, p.y);
        ctx.restore();
      }
    }
    drawWhaleTail(ctx, rootX, rootY, tipX, tipY, slapPhase, wagAngle, logicalW, layer) {
      const idleCtrlX = rootX + 52;
      const idleCtrlY = rootY - 6;
      const crossLeft = Math.max(0, Math.min(1, (rootX + 24 - tipX) / 145));
      const nearSlapCtrlX = Math.min(logicalW - 18, Math.max(rootX + 94, tipX + 42));
      const nearSlapCtrlY = Math.min(rootY - 42, (rootY + tipY) * 0.5 - 64);
      const farSlapCtrlX = Math.min(logicalW - 16, rootX + 104);
      const farSlapCtrlY = Math.max(rootY + 28, tipY - 14);
      const slapCtrlX = nearSlapCtrlX + (farSlapCtrlX - nearSlapCtrlX) * crossLeft;
      const slapCtrlY = nearSlapCtrlY + (farSlapCtrlY - nearSlapCtrlY) * crossLeft;
      const ctrlX = idleCtrlX + (slapCtrlX - idleCtrlX) * slapPhase;
      const ctrlY = idleCtrlY + (slapCtrlY - idleCtrlY) * slapPhase;
      const steps = 14;
      const pts = [];
      for (let i = 0; i <= steps; i++) {
        const t2 = i / steps * 0.9;
        const omt = 1 - t2;
        const x = omt * omt * rootX + 2 * omt * t2 * ctrlX + t2 * t2 * tipX;
        const y = omt * omt * rootY + 2 * omt * t2 * ctrlY + t2 * t2 * tipY;
        const tx = 2 * omt * (ctrlX - rootX) + 2 * t2 * (tipX - ctrlX);
        const ty = 2 * omt * (ctrlY - rootY) + 2 * t2 * (tipY - ctrlY);
        const len = Math.max(1e-3, Math.hypot(tx, ty));
        const nx = -ty / len;
        const ny = tx / len;
        const r = t2 < 0.14 ? 7.2 + t2 / 0.14 * 2.8 : 10 * (1 - (t2 - 0.14) / 0.86 * 0.56);
        pts.push({ x, y, nx, ny, r });
      }
      const startIdx = layer === "front" ? Math.floor(steps * 0.42) : 0;
      const drawFluke = layer === "front" ? true : slapPhase <= 0.12;
      const tipAng = Math.atan2(tipY - ctrlY, tipX - ctrlX) + wagAngle;
      ctx.save();
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      if (layer === "front" && slapPhase > 0.25) {
        ctx.save();
        ctx.fillStyle = "rgba(20, 40, 88, 0.22)";
        ctx.beginPath();
        ctx.ellipse(tipX, tipY + 6, 22, 13, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
      const stemGrad = ctx.createLinearGradient(rootX, rootY, tipX, tipY);
      stemGrad.addColorStop(0, "rgba(24, 34, 68, 0.92)");
      stemGrad.addColorStop(0.18, "#1d3269");
      stemGrad.addColorStop(0.55, "#2957a4");
      stemGrad.addColorStop(1, "#52b2eb");
      ctx.beginPath();
      ctx.moveTo(
        pts[startIdx].x + pts[startIdx].nx * pts[startIdx].r,
        pts[startIdx].y + pts[startIdx].ny * pts[startIdx].r
      );
      for (let i = startIdx + 1; i < pts.length; i++) {
        ctx.lineTo(pts[i].x + pts[i].nx * pts[i].r, pts[i].y + pts[i].ny * pts[i].r);
      }
      for (let i = pts.length - 1; i >= startIdx; i--) {
        ctx.lineTo(pts[i].x - pts[i].nx * pts[i].r, pts[i].y - pts[i].ny * pts[i].r);
      }
      ctx.closePath();
      ctx.fillStyle = stemGrad;
      ctx.fill();
      const edgeStart = Math.max(1, startIdx);
      ctx.strokeStyle = "#16203d";
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      for (let i = edgeStart; i < pts.length; i++) {
        const px = pts[i].x + pts[i].nx * pts[i].r;
        const py = pts[i].y + pts[i].ny * pts[i].r;
        if (i === edgeStart) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();
      ctx.beginPath();
      for (let i = edgeStart; i < pts.length; i++) {
        const px = pts[i].x - pts[i].nx * pts[i].r;
        const py = pts[i].y - pts[i].ny * pts[i].r;
        if (i === edgeStart) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();
      const hlStart = Math.max(2, startIdx);
      ctx.strokeStyle = "rgba(170, 232, 255, 0.48)";
      ctx.lineWidth = 3;
      ctx.beginPath();
      for (let i = hlStart; i < pts.length; i++) {
        const hx = pts[i].x + pts[i].nx * (pts[i].r * 0.35);
        const hy = pts[i].y + pts[i].ny * (pts[i].r * 0.35);
        if (i === hlStart) ctx.moveTo(hx, hy);
        else ctx.lineTo(hx, hy);
      }
      ctx.stroke();
      if (!drawFluke) {
        ctx.restore();
        return;
      }
      ctx.save();
      ctx.translate(tipX, tipY);
      ctx.rotate(tipAng);
      const sq = this.tail.squash;
      const scaleMult = 1.05 + slapPhase * 0.1;
      ctx.scale(scaleMult * (1 + sq * 0.16), scaleMult * (1 - sq * 0.1));
      const flukeGrad = ctx.createRadialGradient(-6, 0, 2, 4, 0, 28);
      flukeGrad.addColorStop(0, "#96ecff");
      flukeGrad.addColorStop(0.38, "#4ba8e6");
      flukeGrad.addColorStop(0.78, "#26539e");
      flukeGrad.addColorStop(1, "#182f68");
      ctx.fillStyle = flukeGrad;
      ctx.strokeStyle = "#151f3b";
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(-13, -4);
      ctx.bezierCurveTo(-8, -19, 8, -30, 19, -23);
      ctx.bezierCurveTo(22, -14, 14, -4, 3, 0);
      ctx.bezierCurveTo(14, 4, 22, 14, 19, 23);
      ctx.bezierCurveTo(8, 30, -8, 19, -13, 4);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.strokeStyle = "rgba(215, 248, 255, 0.65)";
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(-8, -2);
      ctx.quadraticCurveTo(2, -11, 13, -17);
      ctx.moveTo(-8, 2);
      ctx.quadraticCurveTo(2, 11, 13, 17);
      ctx.moveTo(-6, -1);
      ctx.quadraticCurveTo(1, -6, 8, -9);
      ctx.moveTo(-6, 1);
      ctx.quadraticCurveTo(1, 6, 8, 9);
      ctx.stroke();
      ctx.fillStyle = "rgba(230, 252, 255, 0.55)";
      ctx.beginPath();
      ctx.ellipse(-4, -7, 4.2, 2.2, -0.45, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
      ctx.restore();
    }
    drawChubbyArm(ctx, sx, sy, targetX, targetY, side, squash, maxLen) {
      const dx = targetX - sx;
      const dy = targetY - sy;
      const rawLen = Math.max(1, Math.hypot(dx, dy));
      const len = Math.min(rawLen, maxLen);
      const ux = dx / rawLen;
      const uy = dy / rawLen;
      const px = sx + ux * len;
      const py = sy + uy * len;
      const nx = -uy;
      const ny = ux;
      const ang = Math.atan2(dy, dx);
      const sgn = side === "left" ? -1 : 1;
      const wristDist = Math.max(14, len - 9);
      const wx = sx + ux * wristDist;
      const wy = sy + uy * wristDist;
      const rSh = 9.2;
      const rCuff = 12;
      const midX = (sx + wx) * 0.5 + nx * (sgn * 2.5);
      const midY = (sy + wy) * 0.5 + ny * (sgn * 2.5);
      ctx.save();
      const grad = ctx.createLinearGradient(sx, sy, wx, wy);
      grad.addColorStop(0, "#1f223b");
      grad.addColorStop(0.65, "#272b4b");
      grad.addColorStop(1, "#31365e");
      ctx.beginPath();
      ctx.moveTo(sx + nx * rSh, sy + ny * rSh);
      ctx.quadraticCurveTo(midX + nx * 11, midY + ny * 11, wx + nx * rCuff, wy + ny * rCuff);
      ctx.lineTo(wx - nx * rCuff, wy - ny * rCuff);
      ctx.quadraticCurveTo(midX - nx * 11, midY - ny * 11, sx - nx * rSh, sy - ny * rSh);
      ctx.closePath();
      ctx.fillStyle = grad;
      ctx.fill();
      ctx.beginPath();
      ctx.arc(sx, sy, rSh, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "#181a2e";
      ctx.lineWidth = 2.4;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(sx + nx * rSh, sy + ny * rSh);
      ctx.quadraticCurveTo(midX + nx * 11, midY + ny * 11, wx + nx * rCuff, wy + ny * rCuff);
      ctx.moveTo(sx - nx * rSh, sy - ny * rSh);
      ctx.quadraticCurveTo(midX - nx * 11, midY - ny * 11, wx - nx * rCuff, wy - ny * rCuff);
      ctx.stroke();
      const trimDist = Math.max(8, wristDist - 5.5);
      ctx.save();
      ctx.translate(sx + ux * trimDist, sy + uy * trimDist);
      ctx.rotate(ang + Math.PI / 2);
      ctx.strokeStyle = "rgba(205, 212, 232, 0.85)";
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(-rCuff + 2, 0);
      ctx.lineTo(rCuff - 2, 0);
      ctx.stroke();
      ctx.fillStyle = "#e7c67b";
      ctx.beginPath();
      ctx.arc(0, 0, 1.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
      ctx.save();
      ctx.translate(wx, wy);
      ctx.rotate(ang + Math.PI / 2);
      ctx.fillStyle = "#f8f9fe";
      ctx.strokeStyle = "#252844";
      ctx.lineWidth = 1.8;
      for (let i = -2; i <= 2; i++) {
        ctx.beginPath();
        ctx.arc(i * 4.4, 0, 4.7, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }
      ctx.beginPath();
      ctx.ellipse(0, -0.5, 10.2, 3.6, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
      ctx.save();
      ctx.translate(px, py);
      ctx.rotate(ang);
      ctx.fillStyle = "#fde7df";
      ctx.strokeStyle = "#3d2c35";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.ellipse(0, 0, 8.4 * (1 + squash * 0.14), 8.2 * (1 - squash * 0.1), 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = "rgba(255,255,255,0.72)";
      ctx.beginPath();
      ctx.arc(-2.2, -2.2, 2.3, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
      ctx.restore();
    }
    /**
     * Draws two adorable 大肥鱼 chibi sailor hands wrapping flush around the vertical left/right
     * screen edge cleanly above & below her peeking head (midY ± 72) so they never overlap her face.
     */
    renderEdgePeekHands(ctx, edgeX, midY, isLeft, peekP, now) {
      const alpha = Math.max(0, Math.min(1, (peekP - 0.22) / 0.38));
      if (alpha <= 1e-3) return;
      const dir = isLeft ? 1 : -1;
      const slide = (1 - Math.min(1, peekP)) * 24;
      ctx.save();
      ctx.globalAlpha *= alpha;
      for (const side of [-1, 1]) {
        const bob = Math.sin(now * 32e-4 + (side < 0 ? 0 : Math.PI)) * 1.4;
        const py = midY + side * 72 + bob;
        const anchorX = edgeX - dir * slide;
        ctx.save();
        ctx.translate(anchorX, py);
        ctx.scale(dir, 1);
        ctx.fillStyle = "rgba(24, 26, 46, 0.14)";
        ctx.beginPath();
        ctx.ellipse(12.8, 2.2, 10.6, 8.2, 0, 0, Math.PI * 2);
        ctx.fill();
        const sleeveGrad = ctx.createLinearGradient(-18, 0, 5.2, 0);
        sleeveGrad.addColorStop(0, "#1f223b");
        sleeveGrad.addColorStop(0.55, "#272b4b");
        sleeveGrad.addColorStop(1, "#31365e");
        ctx.fillStyle = sleeveGrad;
        ctx.beginPath();
        ctx.moveTo(-18, -9.4);
        ctx.quadraticCurveTo(-4, -10.2, 5.2, -11.4);
        ctx.lineTo(5.2, 11.4);
        ctx.quadraticCurveTo(-4, 10.2, -18, 9.4);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = "#181a2e";
        ctx.lineWidth = 2.2;
        ctx.lineCap = "round";
        ctx.lineJoin = "round";
        ctx.beginPath();
        ctx.moveTo(-18, -9.4);
        ctx.quadraticCurveTo(-4, -10.2, 5.2, -11.4);
        ctx.moveTo(-18, 9.4);
        ctx.quadraticCurveTo(-4, 10.2, 5.2, 11.4);
        ctx.stroke();
        ctx.strokeStyle = "rgba(205, 212, 232, 0.85)";
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(2, -9.4);
        ctx.lineTo(2, 9.4);
        ctx.stroke();
        ctx.fillStyle = "#e7c67b";
        ctx.beginPath();
        ctx.arc(2, 0, 1.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#f8f9fe";
        ctx.strokeStyle = "#252844";
        ctx.lineWidth = 1.8;
        for (let i = -2; i <= 2; i++) {
          ctx.beginPath();
          ctx.arc(6.6, i * 4.2, 4.3, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
        }
        ctx.beginPath();
        ctx.ellipse(6.1, 0, 3.2, 9.4, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#fde7df";
        ctx.strokeStyle = "#3d2c35";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.ellipse(14, 0, 8.2, 7.8, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = "rgba(235, 168, 158, 0.24)";
        ctx.beginPath();
        ctx.ellipse(14.8, 3, 5.2, 2.4, 0.12, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "rgba(255, 255, 255, 0.78)";
        ctx.beginPath();
        ctx.arc(12, -2.3, 2.2, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
      ctx.restore();
    }
    /** Returns the world-space crown anchor on her maid headdress during normal desk mode (for 1% Golden Crown). */
    getDesktopCrownAnchor(now, layout) {
      const g = this.computeGeom(now, layout);
      const pt = g.spritePointToWorld(0.5, 0.165);
      return { x: pt.x, y: pt.y, tilt: this.bodyTilt };
    }
    /** Steps DaFeiYu's blink, Live2D bobber gaze, gentle blush, and whale tail sway during 2D Fishing mode. */
    stepFishing(dt, now, pose) {
      var _a, _b, _c, _d, _e, _f;
      const safeDt = Math.max(1e-3, Math.min(0.05, dt));
      if (now >= this.nextBlinkAt) {
        this.blinkUntil = now + 110 + Math.random() * 65;
        this.nextBlinkAt = now + 3200 + Math.random() * 2800;
      }
      this.bodyShiftX *= Math.exp(-12 * safeDt);
      this.bodyShiftVel = 0;
      this.bodyDiveY *= Math.exp(-12 * safeDt);
      this.bodyBob *= Math.exp(-10 * safeDt);
      this.tail.phase *= Math.exp(-14 * safeDt);
      this.tail.squash *= Math.exp(-12 * safeDt);
      const targetTilt = ((_a = pose == null ? void 0 : pose.headTilt) != null ? _a : 0) * 0.65;
      this.bodyTilt += (targetTilt - this.bodyTilt) * (1 - Math.exp(-12 * safeDt));
      const gazeTx = Math.max(-4.2, Math.min(4.2, ((_b = pose == null ? void 0 : pose.eyeLookX) != null ? _b : 0.25) * 4.5));
      const gazeTy = Math.max(-3, Math.min(4.2, ((_c = pose == null ? void 0 : pose.eyeLookY) != null ? _c : 0.5) * 4.4));
      const gLerp = 1 - Math.exp(-14 * safeDt);
      this.eyeGazeX += (gazeTx - this.eyeGazeX) * gLerp;
      this.eyeGazeY += (gazeTy - this.eyeGazeY) * gLerp;
      const blushGoal = (pose == null ? void 0 : pose.happy) ? 0.72 : ((_d = pose == null ? void 0 : pose.curious) != null ? _d : 0) > 0.4 || ((_e = pose == null ? void 0 : pose.cross) != null ? _e : 0) > 0.35 ? 0.46 : 0.12;
      this.blushLevel += (blushGoal - this.blushLevel) * (1 - Math.exp(-8 * safeDt));
      const wagRate = 3.6 + ((_f = pose == null ? void 0 : pose.tailBoost) != null ? _f : 0) * 1.45 + ((pose == null ? void 0 : pose.happy) ? 4.8 : 0);
      this.tail.wagPhaseX = (this.tail.wagPhaseX + safeDt * wagRate) % (Math.PI * 200);
      this.tail.wagPhaseY = (this.tail.wagPhaseY + safeDt * wagRate * 1.12) % (Math.PI * 200);
      this.tail.activeWag = Math.sin(this.tail.wagPhaseX) * ((pose == null ? void 0 : pose.happy) ? 0.32 : 0.18);
    }
    /** Computes DaFeiYu's standing-on-pier geometry for 2D Fishing mode. */
    computeFishingMetrics(now, layout, pose, centerX, pierFootY) {
      var _a;
      const breath = Math.sin(now * 34e-4) * 1.6;
      const hopY = (_a = pose == null ? void 0 : pose.hopY) != null ? _a : 0;
      const charCenterX = centerX;
      const charBaseY = pierFootY + breath + hopY;
      const drawW = 206;
      const drawH = drawW * (278 / 224);
      const pivotOff = 38;
      const pivotY = charBaseY - pivotOff;
      const tilt = this.bodyTilt;
      const spritePointToWorld = (normX, normY) => {
        const lx = (normX - 0.5) * drawW;
        const ly = normY * drawH - drawH + pivotOff;
        const c = Math.cos(tilt);
        const s = Math.sin(tilt);
        return {
          x: charCenterX + lx * c - ly * s,
          y: pivotY + lx * s + ly * c
        };
      };
      const headPt = spritePointToWorld(0.5, 0.48);
      const crownPt = spritePointToWorld(0.5, 0.175);
      const leftShoulder = spritePointToWorld(0.39, 0.653);
      const rightShoulder = spritePointToWorld(0.61, 0.653);
      return {
        charCenterX,
        charBaseY,
        headX: headPt.x,
        headY: headPt.y,
        crownX: crownPt.x,
        crownY: crownPt.y,
        headTilt: tilt,
        leftShoulder,
        rightShoulder,
        drawW,
        drawH,
        pivotY,
        pivotOff,
        spritePointToWorld
      };
    }
    /** Renders DaFeiYu's whale tail + full maid body standing on the wooden pier during 2D Fishing mode. */
    renderFishingBody(ctx, now, layout, pose, centerX, pierFootY) {
      var _a;
      const g = this.computeFishingMetrics(now, layout, pose, centerX, pierFootY);
      const tailRoot = g.spritePointToWorld(0.57, 0.82);
      const tailTipX = Math.min(layout.logicalW - 22, tailRoot.x + 74 + Math.sin(this.tail.wagPhaseX) * 8);
      const tailTipY = tailRoot.y + 10 + Math.cos(this.tail.wagPhaseY) * 6;
      this.drawWhaleTail(
        ctx,
        tailRoot.x,
        tailRoot.y,
        tailTipX,
        tailTipY,
        0,
        this.tail.activeWag,
        layout.logicalW,
        "back"
      );
      const isBlinking = now < this.blinkUntil;
      let exprKey = "idle";
      if (layout.privacyMode) exprKey = "blink";
      else if (pose == null ? void 0 : pose.happy) exprKey = "happy";
      else if (((_a = pose == null ? void 0 : pose.cross) != null ? _a : 0) > 0.7) exprKey = "shy";
      else if (isBlinking && !((pose == null ? void 0 : pose.curious) && pose.curious > 0.5)) exprKey = "blink";
      const sprites = this.ensureSprites();
      const img = sprites[exprKey] || sprites.idle;
      if (img && img.complete && img.naturalWidth > 0) {
        ctx.save();
        ctx.fillStyle = "rgba(20, 12, 6, 0.28)";
        ctx.beginPath();
        ctx.ellipse(g.charCenterX, pierFootY + 2, 48, 9.5, 0, 0, Math.PI * 2);
        ctx.fill();
        const cushGrad = ctx.createLinearGradient(g.charCenterX - 42, pierFootY - 8, g.charCenterX + 42, pierFootY + 6);
        cushGrad.addColorStop(0, "#bae6fd");
        cushGrad.addColorStop(0.5, "#e0f2fe");
        cushGrad.addColorStop(1, "#7dd3fc");
        ctx.fillStyle = cushGrad;
        ctx.strokeStyle = "#1e3a5f";
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.ellipse(g.charCenterX, pierFootY - 2, 44, 8.5, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = "rgba(28, 16, 40, 0.22)";
        ctx.beginPath();
        ctx.ellipse(g.charCenterX, pierFootY - 3, 28, 5.2, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.translate(g.charCenterX, g.pivotY);
        ctx.rotate(g.headTilt);
        ctx.drawImage(img, -g.drawW * 0.5, -g.drawH + g.pivotOff, g.drawW, g.drawH);
        if (exprKey === "idle") {
          ctx.save();
          ctx.translate(-g.drawW * 0.5, -g.drawH + g.pivotOff);
          ctx.scale(g.drawW / 224, g.drawH / 278);
          this.renderLiveEyes(ctx, this.eyeGazeX, this.eyeGazeY, sprites.idle);
          ctx.restore();
        }
        if (this.blushLevel > 0.08) {
          const cheeks = [
            { x: (0.372 - 0.5) * g.drawW, y: 0.562 * g.drawH - g.drawH + g.pivotOff },
            { x: (0.616 - 0.5) * g.drawW, y: 0.562 * g.drawH - g.drawH + g.pivotOff }
          ];
          for (const ch of cheeks) {
            const rX = 9.5 + this.blushLevel * 3.8;
            const rY = 5.2 + this.blushLevel * 1.8;
            const grad = ctx.createRadialGradient(ch.x, ch.y, 1, ch.x, ch.y, rX);
            grad.addColorStop(0, `rgba(255, 110, 148, ${(this.blushLevel * 0.44).toFixed(3)})`);
            grad.addColorStop(1, "rgba(255, 140, 170, 0)");
            ctx.fillStyle = grad;
            ctx.beginPath();
            ctx.ellipse(ch.x, ch.y, rX, rY, 0, 0, Math.PI * 2);
            ctx.fill();
          }
        }
        ctx.restore();
      }
      if (layout.privacyMode) {
        const eyeL = g.spritePointToWorld(0.39, 0.476);
        const eyeR = g.spritePointToWorld(0.598, 0.476);
        const shyBob = Math.sin(now * 8e-3) * 1.4;
        this.drawFishingArm(ctx, "left", g.leftShoulder.x, g.leftShoulder.y, eyeL.x, eyeL.y + shyBob, 0);
        this.drawFishingArm(ctx, "right", g.rightShoulder.x, g.rightShoulder.y, eyeR.x, eyeR.y - shyBob, 0);
      }
      return g;
    }
    /** Draws DaFeiYu's authentic navy sailor-maid sleeve + lace cuff + round chibi hand for 2D Fishing. */
    drawFishingArm(ctx, side, sx, sy, px, py, squash = 0) {
      ctx.save();
      ctx.strokeStyle = "rgba(186, 224, 255, 0.34)";
      ctx.lineWidth = 22;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(sx, sy);
      ctx.lineTo(px, py);
      ctx.stroke();
      ctx.restore();
      this.drawChubbyArm(ctx, sx, sy, px, py, side, squash, 88);
    }
  };

  // ../../../projects/DadaKitty-src/src/gamepadTypes.ts
  var GAMEPAD_BTN = {
    A: 1 << 0,
    B: 1 << 1,
    X: 1 << 2,
    Y: 1 << 3,
    LB: 1 << 4,
    RB: 1 << 5,
    UP: 1 << 6,
    DOWN: 1 << 7,
    LEFT: 1 << 8,
    RIGHT: 1 << 9,
    START: 1 << 10,
    BACK: 1 << 11
  };

  // ../../../projects/DadaKitty-src/src/treatTypes.ts
  var TREAT_FLAVORS = {
    tuna: {
      id: "tuna",
      name: "\u91D1\u67AA\u9C7C\u732B\u6761",
      shortName: "\u91D1\u67AA\u9C7C",
      labelEn: "MAGURO",
      icon: "\u{1F41F}",
      pouchBase: "#f5efe4",
      tubePrimary: "#bf4c54",
      tubeDark: "#872f37",
      tubeLight: "#e39ca0",
      stripeColor: "#d4b072",
      pureeColor: "#dbb592",
      pureeSpeck: "#be916c",
      pureeHighlight: "#f4dfc9"
    },
    chicken: {
      id: "chicken",
      name: "\u9C9C\u9E21\u8089\u732B\u6761",
      shortName: "\u9C9C\u9E21\u8089",
      labelEn: "SASAMI",
      icon: "\u{1F357}",
      pouchBase: "#f7f2e7",
      tubePrimary: "#cc853b",
      tubeDark: "#91571e",
      tubeLight: "#e9c08e",
      stripeColor: "#d8b97c",
      pureeColor: "#e6cca6",
      pureeSpeck: "#c8aa7f",
      pureeHighlight: "#faf0db"
    },
    salmon: {
      id: "salmon",
      name: "\u4E09\u6587\u9C7C\u732B\u6761",
      shortName: "\u4E09\u6587\u9C7C",
      labelEn: "SALMON",
      icon: "\u{1F363}",
      pouchBase: "#f6efe9",
      tubePrimary: "#cf776e",
      tubeDark: "#974a42",
      tubeLight: "#ebbcb6",
      stripeColor: "#dbb884",
      pureeColor: "#e4b79a",
      pureeSpeck: "#c79374",
      pureeHighlight: "#f9e4d4"
    },
    bonito: {
      id: "bonito",
      name: "\u6D77\u76D0\u9CA3\u9C7C\u732B\u6761",
      shortName: "\u6D77\u76D0\u9CA3\u9C7C",
      labelEn: "KATSUO",
      icon: "\u{1F30A}",
      pouchBase: "#f1f2ee",
      tubePrimary: "#4d7c9e",
      tubeDark: "#2f5370",
      tubeLight: "#97bad4",
      stripeColor: "#c9b385",
      pureeColor: "#d8bc9a",
      pureeSpeck: "#b89874",
      pureeHighlight: "#f2e4d1"
    },
    lobster: {
      id: "lobster",
      name: "\u9C9C\u9F99\u867E\u732B\u6761",
      shortName: "\u9C9C\u9F99\u867E",
      labelEn: "LOBSTER",
      icon: "\u{1F99E}",
      pouchBase: "#fff5ec",
      tubePrimary: "#d93829",
      tubeDark: "#8f1d14",
      tubeLight: "#f68d76",
      stripeColor: "#f2c14e",
      pureeColor: "#f2b895",
      pureeSpeck: "#d9855b",
      pureeHighlight: "#ffe8d6"
    }
  };
  var TREAT_FLAVOR_LIST = [
    TREAT_FLAVORS.chicken,
    TREAT_FLAVORS.salmon,
    TREAT_FLAVORS.lobster,
    TREAT_FLAVORS.tuna,
    TREAT_FLAVORS.bonito
  ];

  // ../../../projects/DadaKitty-src/src/tailKeyTypes.ts
  var DEFAULT_TAIL_KEY_IDS = ["enter", "space", "bs", "esc"];

  // ../../../projects/DadaKitty-src/src/catNameTag.ts
  var DEFAULT_CAT_NAME_TAG = {
    enabled: false,
    name: "Kuro",
    material: "silver",
    strap: "red",
    withBell: true,
    size: "standard",
    fontStyle: "rounded",
    showPawIcon: false
  };
  var NAME_TAG_MATERIALS = {
    gold: {
      id: "gold",
      label: "\u9999\u69DF\u96FE\u91D1",
      baseTop: "#fae8b2",
      baseMid: "#e4c574",
      baseBottom: "#c6a24b",
      rimColor: "#b38e36",
      rimHighlight: "#fff6d6",
      borderColor: "rgba(104, 72, 18, 0.40)",
      textColor: "#120a02",
      textOutlineColor: "rgba(255, 248, 224, 0.68)",
      pawColor: "rgba(54, 32, 6, 0.74)",
      ringColor: "#dfb14a",
      isDarkFace: false,
      specStrength: 0.36,
      rimStrength: 0.28,
      specPower: 34,
      grainKind: "brushed"
    },
    silver: {
      id: "silver",
      label: "\u62C9\u4E1D\u949B\u94A2\u94F6",
      baseTop: "#f8fbff",
      baseMid: "#dce4ef",
      baseBottom: "#bcc6d6",
      rimColor: "#919db0",
      rimHighlight: "#ffffff",
      borderColor: "rgba(38, 48, 64, 0.42)",
      textColor: "#090d14",
      textOutlineColor: "rgba(255, 255, 255, 0.84)",
      pawColor: "rgba(24, 34, 50, 0.72)",
      ringColor: "#cfd8e4",
      isDarkFace: false,
      specStrength: 0.36,
      rimStrength: 0.28,
      specPower: 36,
      grainKind: "brushed"
    },
    rose: {
      id: "rose",
      label: "\u96FE\u9762\u73AB\u7470\u91D1",
      baseTop: "#f4d8d2",
      baseMid: "#ddb2a9",
      baseBottom: "#bd8d83",
      rimColor: "#a8776d",
      rimHighlight: "#fff0ec",
      borderColor: "rgba(98, 52, 44, 0.38)",
      textColor: "#180907",
      textOutlineColor: "rgba(255, 242, 238, 0.68)",
      pawColor: "rgba(66, 30, 24, 0.74)",
      ringColor: "#d9a499",
      isDarkFace: false,
      specStrength: 0.36,
      rimStrength: 0.28,
      specPower: 36,
      grainKind: "brushed"
    },
    cobalt: {
      id: "cobalt",
      label: "\u7535\u9540\u5B9D\u77F3\u84DD",
      baseTop: "#3e6ee8",
      baseMid: "#2349ba",
      baseBottom: "#15318a",
      rimColor: "#2950bd",
      rimHighlight: "#9ec0ff",
      borderColor: "rgba(220, 234, 255, 0.48)",
      textColor: "#ffffff",
      textOutlineColor: "rgba(8, 20, 64, 0.85)",
      pawColor: "rgba(232, 242, 255, 0.88)",
      ringColor: "#cfd8e4",
      isDarkFace: true,
      specStrength: 0.4,
      rimStrength: 0.3,
      specPower: 42,
      grainKind: "brushed"
    },
    obsidian: {
      id: "obsidian",
      label: "\u6218\u672F\u9ED1\u949B",
      baseTop: "#2c313b",
      baseMid: "#1b1f27",
      baseBottom: "#101319",
      rimColor: "#565f70",
      rimHighlight: "#c6d0e0",
      borderColor: "rgba(218, 226, 240, 0.56)",
      textColor: "#f5f8ff",
      textOutlineColor: "rgba(0, 0, 0, 0.90)",
      pawColor: "rgba(226, 234, 248, 0.84)",
      ringColor: "#8d98ab",
      isDarkFace: true,
      specStrength: 0.34,
      rimStrength: 0.26,
      specPower: 42,
      grainKind: "brushed"
    },
    cream: {
      id: "cream",
      label: "\u5976\u6CB9\u6EF4\u80F6",
      baseTop: "#ffffff",
      baseMid: "#fcf7ec",
      baseBottom: "#f2e8d4",
      rimColor: "#d8af54",
      rimHighlight: "#fff6d8",
      borderColor: "rgba(196, 152, 62, 0.68)",
      textColor: "#120e0b",
      textOutlineColor: "rgba(255, 255, 255, 0.88)",
      pawColor: "rgba(180, 114, 46, 0.85)",
      ringColor: "#dfb44c",
      isDarkFace: false,
      specStrength: 0.36,
      rimStrength: 0.24,
      specPower: 52,
      grainKind: "enamel"
    },
    crimson: {
      id: "crimson",
      label: "\u6731\u7802\u70E4\u6F06",
      baseTop: "#d63e32",
      baseMid: "#b5251c",
      baseBottom: "#881611",
      rimColor: "#e5bc5c",
      rimHighlight: "#ffeeb8",
      borderColor: "rgba(252, 222, 146, 0.76)",
      textColor: "#fff8e2",
      textOutlineColor: "rgba(64, 8, 6, 0.85)",
      pawColor: "rgba(255, 234, 172, 0.88)",
      ringColor: "#e2b858",
      isDarkFace: true,
      specStrength: 0.38,
      rimStrength: 0.26,
      specPower: 54,
      grainKind: "enamel"
    }
  };
  var NAME_TAG_STRAPS = {
    red: { id: "red", label: "\u6731\u7802\u7EA2", color: "#c9382e", edgeColor: "#8d1f18" },
    blue: { id: "blue", label: "\u96FE\u973E\u84DD", color: "#477cc0", edgeColor: "#2b548a" },
    caramel: { id: "caramel", label: "\u7126\u7CD6\u5C0F\u76AE", color: "#b56a35", edgeColor: "#7a421b" },
    pink: { id: "pink", label: "\u6A31\u82B1\u7C89", color: "#e47c99", edgeColor: "#b5506d" },
    green: { id: "green", label: "\u677E\u53F6\u7EFF", color: "#458f5f", edgeColor: "#2a613d" },
    black: { id: "black", label: "\u66DC\u77F3\u9ED1", color: "#242730", edgeColor: "#0f1116" },
    steelchain: {
      id: "steelchain",
      label: "\u94F6\u8272\u94A2\u73E0\u94FE",
      color: "#cfd8e4",
      edgeColor: "#7c8799",
      isChain: true,
      chainColor: "#cfd8e4",
      chainHighlight: "#ffffff"
    },
    chain: {
      id: "chain",
      label: "\u7EC6\u91D1\u73E0\u94FE",
      color: "#e2b855",
      edgeColor: "#a87f24",
      isChain: true,
      chainColor: "#e4bd5c",
      chainHighlight: "#fff6d4"
    }
  };
  var NAME_TAG_SIZE_SCALE = {
    compact: 0.86,
    standard: 1,
    large: 1.18
  };
  function sanitizeTagName(raw) {
    const trimmed = (raw || "").trim().replace(/\s+/g, " ");
    return Array.from(trimmed).slice(0, 8).join("");
  }
  function getTagFontFamily(style) {
    switch (style) {
      case "pixel":
        return '"Consolas", "JetBrains Mono", "Courier New", "Microsoft YaHei UI", monospace';
      case "serif":
        return '"Noto Serif SC", "Songti SC", "SimSun", Georgia, serif';
      case "hand":
        return '"YouYuan", "PingFang SC", "KaiTi", "Microsoft YaHei UI", sans-serif';
      case "rounded":
      default:
        return '"PingFang SC", "Microsoft YaHei UI", "Hiragino Sans GB", "Segoe UI", system-ui, sans-serif';
    }
  }
  function drawMiniPawVector(g, cx, cy, r, color) {
    g.save();
    g.fillStyle = color;
    g.beginPath();
    g.ellipse(cx, cy + r * 0.28, r * 0.62, r * 0.46, 0, 0, Math.PI * 2);
    g.fill();
    const toes = [
      [-0.64, -0.22, 0.24, 0.3, -0.35],
      [-0.22, -0.52, 0.24, 0.32, -0.1],
      [0.22, -0.52, 0.24, 0.32, 0.1],
      [0.64, -0.22, 0.24, 0.3, 0.35]
    ];
    for (const [tx, ty, rx, ry, rot] of toes) {
      g.beginPath();
      g.ellipse(cx + tx * r, cy + ty * r, rx * r, ry * r, rot, 0, Math.PI * 2);
      g.fill();
    }
    g.restore();
  }
  function drawEngravedTextFitted(g, text, cx, cy, maxWidth, maxFontPx, minFontPx, fontStyle, pal, weight = 700) {
    const family = getTagFontFamily(fontStyle);
    const display = text || "Kuro";
    const isSmallCanvas = maxFontPx < 32;
    const effectiveWeight = isSmallCanvas ? Math.min(weight, 700) : Math.min(weight, 800);
    const fitStep = isSmallCanvas ? 0.5 : 2;
    let fontPx = maxFontPx;
    g.textAlign = "center";
    g.textBaseline = "middle";
    while (fontPx > minFontPx) {
      g.font = `${effectiveWeight} ${fontPx}px ${family}`;
      if (g.measureText(display).width <= maxWidth) break;
      fontPx = Math.max(minFontPx, fontPx - fitStep);
    }
    g.font = `${effectiveWeight} ${fontPx}px ${family}`;
    g.lineJoin = "round";
    g.lineCap = "round";
    if (isSmallCanvas) {
      g.strokeStyle = pal.textOutlineColor;
      g.lineWidth = Math.max(0.55, Math.min(1.15, fontPx * 0.085));
      g.strokeText(display, cx, cy + fontPx * 0.03, maxWidth);
      g.fillStyle = pal.textColor;
      g.fillText(display, cx, cy, maxWidth);
      return fontPx;
    }
    g.strokeStyle = pal.textOutlineColor;
    g.lineWidth = fontPx * 0.068;
    g.strokeText(display, cx, cy + fontPx * 0.018, maxWidth);
    const extraBoldRatio = fontStyle === "serif" || fontStyle === "hand" ? 0.032 : 0.012;
    if (extraBoldRatio > 0) {
      g.strokeStyle = pal.textColor;
      g.lineWidth = fontPx * extraBoldRatio;
      g.strokeText(display, cx, cy, maxWidth);
    }
    g.fillStyle = pal.textColor;
    g.fillText(display, cx, cy, maxWidth);
    return fontPx;
  }

  // ../../../projects/DadaKitty-src/src/catNameTag2d.ts
  function traceFishPath2D(ctx, w, h) {
    const sx = w / 0.54;
    const sy = -h / 0.304;
    ctx.beginPath();
    ctx.moveTo(-0.268 * sx, 0);
    ctx.bezierCurveTo(-0.265 * sx, 0.112 * sy, -0.155 * sx, 0.15 * sy, -0.045 * sx, 0.15 * sy);
    ctx.bezierCurveTo(0.055 * sx, 0.15 * sy, 0.12 * sx, 0.088 * sy, 0.15 * sx, 0.038 * sy);
    ctx.bezierCurveTo(0.185 * sx, 0.082 * sy, 0.232 * sx, 0.125 * sy, 0.265 * sx, 0.118 * sy);
    ctx.bezierCurveTo(0.275 * sx, 0.095 * sy, 0.245 * sx, 0.036 * sy, 0.214 * sx, 0);
    ctx.bezierCurveTo(0.245 * sx, -0.036 * sy, 0.275 * sx, -0.095 * sy, 0.265 * sx, -0.118 * sy);
    ctx.bezierCurveTo(0.232 * sx, -0.125 * sy, 0.185 * sx, -0.082 * sy, 0.15 * sx, -0.038 * sy);
    ctx.bezierCurveTo(0.12 * sx, -0.088 * sy, 0.055 * sx, -0.15 * sy, -0.045 * sx, -0.15 * sy);
    ctx.bezierCurveTo(-0.155 * sx, -0.15 * sy, -0.265 * sx, -0.112 * sy, -0.268 * sx, 0);
    ctx.closePath();
  }
  var CatNameTag2D = class {
    constructor() {
      __publicField(this, "config", { ...DEFAULT_CAT_NAME_TAG });
      __publicField(this, "swingAngle", 0);
      __publicField(this, "swingVel", 0);
      __publicField(this, "bellAngle", 0);
      __publicField(this, "bellVel", 0);
      __publicField(this, "prevNeckX", 0);
      __publicField(this, "hasPrevNeck", false);
      __publicField(this, "glint", -1.2);
      __publicField(this, "glintActive", false);
      __publicField(this, "lastCollarRect", null);
    }
    getConfig() {
      return this.config;
    }
    setConfig(next) {
      const prevName = this.config.name;
      const prevEnabled = this.config.enabled;
      this.config = { ...this.config, ...next };
      if (this.config.enabled && (this.config.name !== prevName || !prevEnabled)) {
        this.triggerGlint();
        this.kick(0.6);
      }
    }
    isCollarActive() {
      var _a;
      return (_a = this.config.collarEnabled) != null ? _a : this.config.enabled;
    }
    triggerGlint() {
      this.glint = -0.6;
      this.glintActive = true;
    }
    kick(strength = 1) {
      const dir = Math.random() < 0.5 ? -1 : 1;
      this.swingVel += dir * 2.7 * strength;
      this.bellVel -= dir * 3.5 * strength;
    }
    onTypingImpulse(side) {
      if (!this.config.enabled) return;
      this.swingVel += side * 0.68;
      this.bellVel += side * 1.05;
    }
    hitTestLogical(lx, ly) {
      const r = this.lastCollarRect;
      return this.config.enabled && r !== null && lx >= r.x && lx <= r.x + r.w && ly >= r.y && ly <= r.y + r.h;
    }
    step(dtRaw, neckX, scruffSwing, scruffAmt) {
      const dt = Math.max(1e-3, Math.min(0.05, dtRaw));
      if (this.glintActive) {
        this.glint += dt * 2.2;
        if (this.glint > 1.8) {
          this.glintActive = false;
          this.glint = -1.2;
        }
      }
      const dx = this.hasPrevNeck ? (neckX - this.prevNeckX) / dt : 0;
      this.prevNeckX = neckX;
      this.hasPrevNeck = true;
      const target = Math.max(-0.42, Math.min(0.42, -dx * 22e-4 + scruffSwing * scruffAmt * 0.34));
      const w = 2 * Math.PI * 2.4;
      const damp = 0.36;
      this.swingVel += (w * w * (target - this.swingAngle) - 2 * damp * w * this.swingVel) * dt;
      this.swingAngle += this.swingVel * dt;
      const wb = 2 * Math.PI * 2.9;
      this.bellVel += (wb * wb * (target * 1.15 - this.bellAngle) - 2 * 0.32 * wb * this.bellVel) * dt;
      this.bellAngle += this.bellVel * dt;
    }
    drawCollarTag(ctx, neckX, neckY, neckHalfW, headTilt) {
      this.lastCollarRect = null;
      if (!this.isCollarActive()) return;
      const pal = NAME_TAG_MATERIALS[this.config.material];
      const strap = NAME_TAG_STRAPS[this.config.strap];
      const scale = NAME_TAG_SIZE_SCALE[this.config.size];
      const name = sanitizeTagName(this.config.name) || "Kuro";
      ctx.save();
      ctx.translate(neckX, neckY);
      ctx.rotate(headTilt * 0.32);
      const rx = neckHalfW * 0.96;
      const dip = 10;
      if (strap.isChain) {
        const beads = 19;
        for (let i = 0; i <= beads; i++) {
          const u = i / beads;
          const bx = (u * 2 - 1) * rx;
          const by = (1 - (u * 2 - 1) * (u * 2 - 1)) * dip;
          ctx.fillStyle = strap.chainColor || pal.ringColor;
          ctx.beginPath();
          ctx.arc(bx, by, 2.2, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = strap.chainHighlight || "#ffffff";
          ctx.beginPath();
          ctx.arc(bx - 0.6, by - 0.6, 0.8, 0, Math.PI * 2);
          ctx.fill();
        }
      } else {
        ctx.beginPath();
        ctx.moveTo(-rx, 1.4);
        ctx.quadraticCurveTo(0, dip + 6, rx, 1.4);
        ctx.strokeStyle = "rgba(0,0,0,0.26)";
        ctx.lineWidth = 6.4;
        ctx.lineCap = "round";
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(-rx, 0);
        ctx.quadraticCurveTo(0, dip + 4.8, rx, 0);
        ctx.strokeStyle = strap.edgeColor;
        ctx.lineWidth = 5.4;
        ctx.lineCap = "round";
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(-rx, -0.4);
        ctx.quadraticCurveTo(0, dip + 4.1, rx, -0.4);
        ctx.strokeStyle = strap.color;
        ctx.lineWidth = 3.8;
        ctx.lineCap = "round";
        ctx.stroke();
      }
      if (this.config.withBell) {
        ctx.save();
        ctx.translate(15.2 * scale, dip + 2.8);
        ctx.rotate(this.bellAngle - headTilt * 0.32);
        ctx.fillStyle = "#e8b842";
        ctx.strokeStyle = "#735012";
        ctx.lineWidth = 0.95;
        ctx.beginPath();
        ctx.arc(0, 4.9, 3.8 * scale, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = "#332208";
        ctx.fillRect(-2.1 * scale, 5.7, 4.2 * scale, 1.05);
        ctx.fillStyle = "#fff8dc";
        ctx.beginPath();
        ctx.arc(-1.2 * scale, 3.5, 1.05 * scale, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
      if (!this.config.enabled) {
        ctx.restore();
        return;
      }
      const w = 48 * scale;
      const h = 26.5 * scale;
      ctx.save();
      ctx.translate(0, dip + 3.2);
      ctx.rotate(this.swingAngle - headTilt * 0.32);
      ctx.strokeStyle = strap.chainColor || pal.ringColor;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.arc(0, 2.5, 2.7, 0, Math.PI * 2);
      ctx.stroke();
      const tagCy = h * 0.5 + 4.1;
      ctx.translate(0, tagCy);
      ctx.save();
      ctx.translate(0, 1.8);
      traceFishPath2D(ctx, w, h);
      ctx.fillStyle = "rgba(0, 0, 0, 0.28)";
      ctx.fill();
      ctx.restore();
      traceFishPath2D(ctx, w, h);
      const grad = ctx.createLinearGradient(-w * 0.35, -h * 0.5, w * 0.35, h * 0.5);
      grad.addColorStop(0, pal.baseTop);
      grad.addColorStop(0.55, pal.baseMid);
      grad.addColorStop(1, pal.baseBottom);
      ctx.fillStyle = grad;
      ctx.fill();
      ctx.lineWidth = 1.5;
      ctx.strokeStyle = pal.rimColor;
      ctx.stroke();
      ctx.save();
      traceFishPath2D(ctx, w, h);
      ctx.clip();
      ctx.fillStyle = pal.textColor;
      ctx.beginPath();
      ctx.arc(-w * 0.385, -h * 0.04, 1.2 * scale, 0, Math.PI * 2);
      ctx.fill();
      if (this.config.showPawIcon) {
        drawMiniPawVector(ctx, -w * 0.05, -h * 0.26, 2.2 * scale, pal.pawColor);
      }
      drawEngravedTextFitted(
        ctx,
        name,
        -w * 0.05,
        this.config.showPawIcon ? h * 0.09 : 0.45,
        w * 0.58,
        11.8 * scale,
        7.2 * scale,
        this.config.fontStyle,
        pal,
        700
      );
      if (this.glintActive) {
        const gx = (this.glint - 0.5) * w * 1.4;
        const shimmer = ctx.createLinearGradient(gx - 14, -h * 0.5, gx + 14, h * 0.5);
        shimmer.addColorStop(0, "rgba(255,250,225,0)");
        shimmer.addColorStop(0.5, "rgba(255,250,225,0.62)");
        shimmer.addColorStop(1, "rgba(255,250,225,0)");
        ctx.fillStyle = shimmer;
        ctx.fillRect(-w * 0.6, -h * 0.6, w * 1.2, h * 1.2);
      }
      ctx.restore();
      ctx.restore();
      ctx.restore();
      this.lastCollarRect = {
        x: neckX - w * 0.6,
        y: neckY + dip + 4,
        w: w * 1.2,
        h: h + 14
      };
    }
  };

  // ../../../projects/DadaKitty-src/src/obsEyeAnchor.ts
  function computeAnchoredScreenGaze(nx, ny, anchor) {
    const safeNx = Number.isFinite(nx) ? nx : 0.5;
    const safeNy = Number.isFinite(ny) ? ny : 0.5;
    const ax = Math.max(0, Math.min(1, Number.isFinite(anchor.x) ? anchor.x : 0.5));
    const ay = Math.max(0, Math.min(1, Number.isFinite(anchor.y) ? anchor.y : 0.5));
    const dx = Math.max(-1.25, Math.min(1.25, (safeNx - ax) * 2));
    const dyDown = Math.max(-1.15, Math.min(1.15, (safeNy - ay) * 2));
    const gx = Math.tanh(dx * 1.15);
    const gyDown = Math.tanh(dyDown * (dyDown < 0 ? 0.78 : 1.05));
    return { gx, gyDown, gyUp: gyDown === 0 ? 0 : -gyDown };
  }

  // ../../../projects/DadaKitty-src/src/cat2dMath.ts
  function computeDesktop2DViewportTransform(params) {
    const cw = params.canvasWidth;
    const ch = params.canvasHeight;
    const cssW = Math.max(1, params.stageCssWidth);
    const dpr = cw / cssW;
    const fitScale = Math.min(cw / params.logicalWidth, ch / params.logicalHeight);
    const uniformScale = Math.min(fitScale, params.renderScale * dpr);
    const drawW = params.logicalWidth * uniformScale;
    const drawH = params.logicalHeight * uniformScale;
    return {
      offsetX: cw - drawW,
      offsetY: ch - drawH,
      uniformScale
    };
  }
  function computeBodySpotTransform(params) {
    const { spotX, spotY, spotRy, catHeight, purrShift, bellySwell, sampleSpine } = params;
    const safeHeight = Math.max(1, catHeight);
    const rawT = 0.7 + spotY * 65 / safeHeight;
    const spotT = Math.max(0.38, Math.min(1, rawT));
    const overflowY = (rawT - spotT) * safeHeight;
    const sp = sampleSpine(spotT);
    const swellWeight = Math.max(0, Math.min(1, (spotT - 0.38) / (0.47 - 0.38)));
    const scaleX = 1 + (bellySwell - 1) * swellWeight;
    const spanDt = Math.max(0.04, Math.min(0.12, Math.max(2, spotRy) / safeHeight));
    const tUp = Math.max(0.32, spotT - spanDt);
    const tDn = Math.min(1, spotT + spanDt);
    const spUp = sampleSpine(tUp);
    const spDn = sampleSpine(tDn);
    const restSpanY = Math.max(1, (tDn - tUp) * safeHeight);
    const liveSpanY = Math.max(1, spDn.y - spUp.y);
    const shearX = (spDn.x - spUp.x) / restSpanY;
    const scaleY = Math.max(0.55, Math.min(1.35, liveSpanY / restSpanY));
    return {
      cx: sp.x + purrShift + spotX * 65 * scaleX,
      cy: sp.y + overflowY * scaleY,
      scaleX,
      shearX,
      scaleY
    };
  }

  // ../../../projects/DadaKitty-src/src/fishing2dCrown.ts
  function drawGoldenCrown2D(c, x, y, tilt, phase, scale = 1) {
    c.save();
    c.translate(x, y);
    c.rotate(tilt);
    c.scale(scale, scale);
    const shimmer = 0.25 + 0.12 * Math.sin(phase * 2.4);
    const aura = c.createRadialGradient(0, -14, 4, 0, -14, 34);
    aura.addColorStop(0, `rgba(255, 224, 96, ${shimmer.toFixed(3)})`);
    aura.addColorStop(1, "rgba(255, 210, 60, 0)");
    c.fillStyle = aura;
    c.beginPath();
    c.arc(0, -14, 34, 0, Math.PI * 2);
    c.fill();
    c.fillStyle = "#991b1b";
    c.beginPath();
    c.ellipse(0, -2, 22, 6.2, 0, 0, Math.PI * 2);
    c.fill();
    const goldGrad = c.createLinearGradient(-24, -26, 24, 2);
    goldGrad.addColorStop(0, "#fde047");
    goldGrad.addColorStop(0.5, "#facc15");
    goldGrad.addColorStop(1, "#ca8a04");
    c.fillStyle = goldGrad;
    c.strokeStyle = "#713f12";
    c.lineWidth = 2;
    c.lineJoin = "round";
    c.beginPath();
    c.moveTo(-24, 2);
    c.lineTo(-27, -18);
    c.lineTo(-14, -10);
    c.lineTo(-11, -24);
    c.lineTo(-4, -13);
    c.lineTo(0, -29);
    c.lineTo(4, -13);
    c.lineTo(11, -24);
    c.lineTo(14, -10);
    c.lineTo(27, -18);
    c.lineTo(24, 2);
    c.quadraticCurveTo(0, 8, -24, 2);
    c.closePath();
    c.fill();
    c.stroke();
    c.fillStyle = "#fef08a";
    c.beginPath();
    c.moveTo(-19.4, -4.5);
    c.arcTo(22, -4.5, 22, 0.7, 2.6);
    c.arcTo(22, 0.7, -22, 0.7, 2.6);
    c.arcTo(-22, 0.7, -22, -4.5, 2.6);
    c.arcTo(-22, -4.5, 22, -4.5, 2.6);
    c.closePath();
    c.fill();
    c.strokeStyle = "#854d0e";
    c.lineWidth = 1.2;
    c.stroke();
    const tips = [
      [-27, -19],
      [-11, -25.5],
      [0, -30.5],
      [11, -25.5],
      [27, -19]
    ];
    for (const [tx, ty] of tips) {
      c.fillStyle = "#fef9c3";
      c.strokeStyle = "#854d0e";
      c.lineWidth = 1.2;
      c.beginPath();
      c.arc(tx, ty, 3, 0, Math.PI * 2);
      c.fill();
      c.stroke();
    }
    const jewels = [
      { jx: 0, jy: -2, col: "#ef4444", r: 3.6 },
      { jx: -12.5, jy: -1.6, col: "#38bdf8", r: 2.8 },
      { jx: 12.5, jy: -1.6, col: "#34d399", r: 2.8 }
    ];
    for (const j of jewels) {
      c.fillStyle = j.col;
      c.strokeStyle = "#713f12";
      c.lineWidth = 1.1;
      c.beginPath();
      c.arc(j.jx, j.jy, j.r, 0, Math.PI * 2);
      c.fill();
      c.stroke();
      c.fillStyle = "rgba(255, 255, 255, 0.72)";
      c.beginPath();
      c.arc(j.jx - j.r * 0.3, j.jy - j.r * 0.3, j.r * 0.32, 0, Math.PI * 2);
      c.fill();
    }
    const glint = 0.55 + 0.45 * Math.sin(phase * 3.8);
    c.save();
    c.translate(10, -24);
    c.globalAlpha = glint;
    c.fillStyle = "#ffffff";
    c.beginPath();
    for (let i = 0; i < 8; i++) {
      const a = i * Math.PI / 4;
      const rad = i % 2 === 0 ? 5.2 : 1.5;
      if (i === 0) c.moveTo(Math.cos(a) * rad, Math.sin(a) * rad);
      else c.lineTo(Math.cos(a) * rad, Math.sin(a) * rad);
    }
    c.closePath();
    c.fill();
    c.restore();
    c.restore();
  }

  // ../../../projects/DadaKitty-src/src/catEngine.ts
  var LOGICAL_W = 420;
  var LOGICAL_H = 440;
  var EDGE_PROTECTED_WASD_IDS = /* @__PURE__ */ new Set(["q", "w", "e", "a", "s", "d", "z", "x", "c", "space"]);
  var Spring = class {
    constructor(initial = 0, hz = 2.4, damping = 0.72) {
      __publicField(this, "x");
      __publicField(this, "v", 0);
      __publicField(this, "hz");
      __publicField(this, "damping");
      this.x = initial;
      this.hz = hz;
      this.damping = damping;
    }
    step(target, dt) {
      const w = 2 * Math.PI * this.hz;
      const n = Math.max(1, Math.ceil(dt * 240));
      const h = dt / n;
      for (let i = 0; i < n; i++) {
        this.v += (w * w * (target - this.x) - 2 * this.damping * w * this.v) * h;
        this.x += this.v * h;
      }
      return this.x;
    }
    kick(dv) {
      this.v += dv;
    }
    set(val) {
      this.x = val;
      this.v = 0;
    }
  };
  function parseHexRgb(color) {
    const c = color.trim();
    const hex = c.match(/^#([0-9a-f]{3}|[0-9a-f]{6})$/i);
    if (hex) {
      let h = hex[1];
      if (h.length === 3) h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2];
      return [
        parseInt(h.slice(0, 2), 16),
        parseInt(h.slice(2, 4), 16),
        parseInt(h.slice(4, 6), 16)
      ];
    }
    const rgb = c.match(/^rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)/i);
    if (rgb) {
      return [parseFloat(rgb[1]), parseFloat(rgb[2]), parseFloat(rgb[3])];
    }
    return null;
  }
  function blendHex(colorA, colorB, t2) {
    const a = parseHexRgb(colorA);
    const b = parseHexRgb(colorB);
    if (!a || !b) return colorA;
    const u = Math.max(0, Math.min(1, t2));
    const r = Math.round(a[0] + (b[0] - a[0]) * u);
    const g = Math.round(a[1] + (b[1] - a[1]) * u);
    const bl = Math.round(a[2] + (b[2] - a[2]) * u);
    return `rgb(${r}, ${g}, ${bl})`;
  }
  function colorWithAlpha(color, alpha) {
    const a = Math.max(0, Math.min(1, alpha));
    const c = color.trim();
    const hex = c.match(/^#([0-9a-f]{3}|[0-9a-f]{6})$/i);
    if (hex) {
      let h = hex[1];
      if (h.length === 3) h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2];
      const r = parseInt(h.slice(0, 2), 16);
      const g = parseInt(h.slice(2, 4), 16);
      const b = parseInt(h.slice(4, 6), 16);
      return `rgba(${r}, ${g}, ${b}, ${a.toFixed(3)})`;
    }
    const rgb = c.match(/^rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)(?:\s*,\s*([\d.]+))?\s*\)$/i);
    if (rgb) {
      const baseA = rgb[4] !== void 0 ? parseFloat(rgb[4]) : 1;
      return `rgba(${rgb[1]}, ${rgb[2]}, ${rgb[3]}, ${(baseA * a).toFixed(3)})`;
    }
    return c;
  }
  var BODY_SLICES = [
    { t: 0.12, hw: 49 },
    // forehead / ear base
    { t: 0.21, hw: 56 },
    // eye line
    { t: 0.3, hw: 60 },
    // chubby cheeks widest
    { t: 0.38, hw: 52 },
    // gentle neck indent
    { t: 0.47, hw: 54 },
    // upper chest
    { t: 0.57, hw: 62 },
    // mid chest
    { t: 0.68, hw: 70 },
    // plump belly
    { t: 0.79, hw: 73 },
    // widest soft thighs!
    { t: 0.9, hw: 69 },
    // lower thigh curve
    { t: 0.97, hw: 58 },
    // tapers softly inward at base!
    { t: 1, hw: 46 }
    // cozy bottom rest
  ];
  var ACTION_RENDER_AFTER_MS = 2200;
  var AMBIENT_RENDER_AFTER_MS = 1800;
  var AMBIENT_FRAME_MS = 44;
  var IDLE_FRAME_MS = 66;
  var DEEP_SLEEP_FRAME_MS = 100;
  var DEEP_SLEEP_ECO_FRAME_MS = 250;
  var DEEP_SLEEP_HIBERNATE_FRAME_MS = 500;
  var DEEP_SLEEP_ECO_AFTER_MS = 3e4;
  var DEEP_SLEEP_HIBERNATE_AFTER_MS = 3e5;
  var DEEP_SLEEP_ZERO_FPS_AFTER_MS = 6e5;
  var KEYBOARD_HIT_HALF_WIDTH_RATIO = 0.54;
  var KEYBOARD_HIT_HALF_HEIGHT_RATIO = 0.56;
  var TAIL_PAT_WINDUP_GAP_MS = 260;
  var TAIL_CROSS_BLEND_RATE = 9;
  var KuroCatEngine = class {
    constructor(canvas, options) {
      __publicField(this, "canvas");
      __publicField(this, "ctx");
      __publicField(this, "isMacDesktop", false);
      __publicField(this, "running", false);
      __publicField(this, "hibernated", false);
      __publicField(this, "displaySleeping", false);
      __publicField(this, "rafId", null);
      __publicField(this, "idleFrameTimer", null);
      __publicField(this, "pacingTier", "action");
      __publicField(this, "directRafPrevMs", 0);
      __publicField(this, "lastRenderMs", 0);
      __publicField(this, "lastRenderPerfMs", 0);
      __publicField(this, "vsyncMs", 16.67);
      __publicField(this, "vsyncSamples", 0);
      __publicField(this, "highRefreshHits", 0);
      __publicField(this, "gameActive", false);
      __publicField(this, "kbCacheCanvas", null);
      __publicField(this, "kbCacheKey", "");
      __publicField(this, "lastActionAt", 0);
      __publicField(this, "lastAmbientAt", 0);
      __publicField(this, "deepSleepSinceMs", 0);
      __publicField(this, "lastTime", 0);
      __publicField(this, "elapsed", 0);
      __publicField(this, "showKeyBubbles", true);
      __publicField(this, "privacyMode", false);
      __publicField(this, "onAfterRender", null);
      __publicField(this, "catBreed", "black");
      __publicField(this, "customSkin", null);
      __publicField(this, "crownVisible", false);
      __publicField(this, "whiteKeyboard", false);
      __publicField(this, "pad", new Trackpad());
      __publicField(this, "padWidth", 80);
      __publicField(this, "keyboardLayout", "65");
      __publicField(this, "keyboardOrientation", "cat");
      __publicField(this, "tailKeyMode", "smart");
      __publicField(this, "tailKeyIdSet", new Set(DEFAULT_TAIL_KEY_IDS));
      __publicField(this, "tailPickerActive", false);
      __publicField(this, "tailPickerSelection", null);
      __publicField(this, "tailPickerHoverId", null);
      __publicField(this, "renderScale", 1);
      __publicField(this, "chromaKeyBg", null);
      __publicField(this, "embedded", false);
      __publicField(this, "allowDeepSleepFreeze", true);
      __publicField(this, "dafeiyu", new DaFeiYuRenderer());
      __publicField(this, "nameTag2d", new CatNameTag2D());
      __publicField(this, "catTail", {
        heldVks: /* @__PURE__ */ new Set(),
        targetX: 320,
        targetY: 345,
        tipX: 320,
        tipY: 250,
        reach: 0,
        hover: 0,
        tapAt: -1e4,
        patAt: -1e4,
        releaseAt: -1e4,
        impactSquash: 0,
        active: false
      });
      __publicField(this, "tailCrossLeft", 0);
      __publicField(this, "privacyClose", 0);
      __publicField(this, "privacyTypingAt", -1e4);
      __publicField(this, "lastMouseNX", 0.5);
      __publicField(this, "hasGlobalScreenCursor", false);
      __publicField(this, "eyeGazeMode", "screen");
      __publicField(this, "screenGazeAnchor", null);
      __publicField(this, "lastDt", 1 / 60);
      __publicField(this, "onTreatUpdate", null);
      __publicField(this, "treatActive", false);
      __publicField(this, "treatFlavor", "tuna");
      __publicField(this, "treatPhase", "idle");
      __publicField(this, "treatAmount", 1);
      __publicField(this, "treatFedCount", 0);
      __publicField(this, "treatAutoDemo", false);
      __publicField(this, "treatAutoStartMs", 0);
      __publicField(this, "treatSqueezing", false);
      __publicField(this, "treatHasPointer", false);
      __publicField(this, "treatPointerClientX", 0);
      __publicField(this, "treatPointerClientY", 0);
      __publicField(this, "treatTipX", 310);
      __publicField(this, "treatTipY", 148);
      __publicField(this, "treatGoalX", 310);
      __publicField(this, "treatGoalY", 148);
      __publicField(this, "treatNearTime", 0);
      __publicField(this, "treatSwatUntil", -1e4);
      __publicField(this, "treatSwatSide", 1);
      __publicField(this, "treatAfterglowUntil", -1e4);
      __publicField(this, "treatLickAmt", 0);
      __publicField(this, "treatBlissAmt", 0);
      __publicField(this, "treatImpatientAmt", 0);
      __publicField(this, "treatPopScale", 0);
      __publicField(this, "treatLickPhase", 0);
      __publicField(this, "treatPawBouncePhase", 0);
      __publicField(this, "treatSniffPhase", 0);
      __publicField(this, "treatLastLickCycle", 0);
      __publicField(this, "treatNextHeartAt", 0);
      __publicField(this, "treatLastEmitMs", 0);
      // Dynamic logical proportions (65% compact = 420x440; 108-key full-size = 540x456)
      __publicField(this, "logicalW", 420);
      __publicField(this, "logicalH", 440);
      __publicField(this, "catCenterX", 196);
      __publicField(this, "catTopY", 82);
      __publicField(this, "catBaseY", 308);
      __publicField(this, "catHeight", 226);
      // Mechanical keyboard deck below the sitting cat
      __publicField(this, "kbCenterX", 214);
      __publicField(this, "kbCenterY", 353);
      __publicField(this, "kbWidth", 266);
      __publicField(this, "kbHeight", 74);
      __publicField(this, "kbTiltRad", 3.4 * Math.PI / 180);
      // True-scale white oval mouse / optional drawing tablet to the left of keyboard + optional 2D Pro Gamepad
      __publicField(this, "mouseVisible", true);
      __publicField(this, "tabletActive", false);
      __publicField(this, "gamepadActive", false);
      __publicField(this, "fishing2dHook", null);
      __publicField(this, "fishing2dPose", null);
      __publicField(this, "gpTarget", { lx: 0, ly: 0, rx: 0, ry: 0, lt: 0, rt: 0, buttons: 0 });
      __publicField(this, "gpSmLx", 0);
      __publicField(this, "gpSmLy", 0);
      __publicField(this, "gpSmRx", 0);
      __publicField(this, "gpSmRy", 0);
      __publicField(this, "gpSmLt", 0);
      __publicField(this, "gpSmRt", 0);
      __publicField(this, "gpBtnAnim", new Float32Array(12));
      __publicField(this, "gpLastButtons", 0);
      __publicField(this, "gpLastLtActive", false);
      __publicField(this, "gpLastRtActive", false);
      __publicField(this, "gpLastInputAt", -1e4);
      __publicField(this, "gpInputLive", false);
      __publicField(this, "gpBounce", 0);
      __publicField(this, "gpTapL", 0);
      __publicField(this, "gpTapR", 0);
      __publicField(this, "gpTailWasActive", false);
      __publicField(this, "gpTailLastTargetKey", "");
      __publicField(this, "gpClock", 0);
      __publicField(this, "tabletPenX", 0);
      __publicField(this, "tabletPenY", 0);
      __publicField(this, "tabletTargetPenX", 0);
      __publicField(this, "tabletTargetPenY", 0);
      __publicField(this, "tabletStrokes", []);
      __publicField(this, "tabletWasDrawing", false);
      __publicField(this, "mouseBaseX", 54);
      __publicField(this, "mouseBaseY", 334);
      __publicField(this, "mouseOffsetX", 0);
      __publicField(this, "mouseOffsetY", 0);
      __publicField(this, "mouseTargetOffsetX", 0);
      __publicField(this, "mouseTargetOffsetY", 0);
      __publicField(this, "mouseLeftDown", false);
      __publicField(this, "mouseRightDown", false);
      __publicField(this, "mouseMiddleDown", false);
      __publicField(this, "mouseDownAt", {
        left: 0,
        right: 0,
        middle: 0
      });
      __publicField(this, "mouseLeftPress", 0);
      __publicField(this, "mouseRightPress", 0);
      __publicField(this, "mouseMiddlePress", 0);
      __publicField(this, "lastMouseClickAt", -1e4);
      __publicField(this, "mouseScrollFlash", 0);
      __publicField(this, "lastMouseMoveAt", -1e4);
      __publicField(this, "lastMouseNY", 0.5);
      __publicField(this, "lastCursorEyeAt", -1e4);
      __publicField(this, "mouseBadges", []);
      // Cursor & 100% live eye tracking + 2.5D head turn
      __publicField(this, "cursorRelX", 0.5);
      __publicField(this, "cursorRelY", 0.5);
      __publicField(this, "hasPointerPosition", false);
      __publicField(this, "cursorOverCat", false);
      __publicField(this, "eyeLookX", 0);
      __publicField(this, "eyeLookY", 0);
      __publicField(this, "faceTurnX", 0);
      // Staggered 240Hz spring hierarchy: eyes fastest (9.5Hz near-critically damped -> liquid silky!) -> ears (5.2Hz) -> head (2.6Hz) -> spine (1.9Hz)
      __publicField(this, "eyeXSpring", new Spring(0, 9.5, 0.96));
      __publicField(this, "eyeYSpring", new Spring(0, 9.5, 0.96));
      __publicField(this, "earPerkSpring", new Spring(0, 5.2, 0.36));
      __publicField(this, "headTiltSpring", new Spring(0, 2.6, 0.62));
      __publicField(this, "faceTurnSpring", new Spring(0, 2.9, 0.74));
      __publicField(this, "spineLeanSpring", new Spring(0, 1.9, 0.72));
      __publicField(this, "hunchSpring", new Spring(0, 2, 0.68));
      __publicField(this, "squashSpring", new Spring(0, 2.6, 0.54));
      __publicField(this, "curiousSpring", new Spring(0, 3.8, 0.72));
      __publicField(this, "crossSpring", new Spring(0, 1.9, 0.86));
      __publicField(this, "deskHopSpring", new Spring(0, 9.2, 0.34));
      __publicField(this, "headsetSpring", new Spring(0, 5.4, 0.7));
      __publicField(this, "scruffSpring", new Spring(0, 5, 0.72));
      __publicField(this, "scruffSwingSpring", new Spring(0, 2.9, 0.24));
      __publicField(this, "tailRecoilSpring", new Spring(0, 7.6, 0.42));
      __publicField(this, "peekSpring", new Spring(0, 4.4, 0.72));
      __publicField(this, "peekHoverSpring", new Spring(0, 5.8, 0.74));
      __publicField(this, "headphonesOn", false);
      // Alive cat emotional state machine: curious (laser-pointer eyes), sleepy loaf (Zzz), idle fidgets, cross (airplane ears + tail desk-thump!)
      __publicField(this, "lastInputAt", performance.now());
      __publicField(this, "asleep", false);
      __publicField(this, "sleepAmount", 0);
      __publicField(this, "breathPhase", 0);
      __publicField(this, "tailDriftPhase", 0);
      __publicField(this, "wakeAt", -1e4);
      __publicField(this, "nextZAt", 0);
      __publicField(this, "pointerSamples", []);
      __publicField(this, "lastPointerSampleX", null);
      __publicField(this, "lastPointerSampleY", null);
      __publicField(this, "lastPointerSampleAt", -1e4);
      __publicField(this, "curiousUntil", -1e4);
      __publicField(this, "curiousAmount", 0);
      __publicField(this, "annoy", 0);
      __publicField(this, "lastPokeAt", -1e4);
      __publicField(this, "isCross", false);
      __publicField(this, "crossSince", -1e4);
      __publicField(this, "crossAmount", 0);
      __publicField(this, "crossHuffDir", -1);
      __publicField(this, "thumpPhase", 0);
      __publicField(this, "thumpLift", 0);
      __publicField(this, "thumpLash", 0);
      __publicField(this, "lastSlamAt", -1e4);
      __publicField(this, "deskHopY", 0);
      __publicField(this, "idleAct", null);
      __publicField(this, "nextIdleActAt", performance.now() + 4500);
      __publicField(this, "fxParticles", []);
      // New rich idle vignettes (doze nod-off, yawn, stretch, groom face-wash, biscuit knead)
      __publicField(this, "dozeLidClose", 0);
      __publicField(this, "dozeNod", 0);
      __publicField(this, "dozeJoltFired", false);
      __publicField(this, "yawnAmount", 0);
      __publicField(this, "stretchAmount", 0);
      __publicField(this, "groomAmount", 0);
      __publicField(this, "groomLickAmount", 0);
      __publicField(this, "groomEarPressLeft", 0);
      __publicField(this, "groomEarPressRight", 0);
      __publicField(this, "groomSparkleSpawned", false);
      __publicField(this, "kneadAmount", 0);
      __publicField(this, "kneadPhase", 0);
      __publicField(this, "hadHeartyPet", false);
      __publicField(this, "petEndedAt", -1e4);
      __publicField(this, "yawnDoneThisIdle", false);
      __publicField(this, "dozeDoneThisIdle", false);
      // New interactive states: scruffed drag + body-zone boop / chin scratch / tail poke
      __publicField(this, "isDragging", false);
      __publicField(this, "scruffDemoUntil", -1e4);
      __publicField(this, "scruffAmount", 0);
      __publicField(this, "scruffSwing", 0);
      __publicField(this, "scruffDragVelX", 0);
      __publicField(this, "dizzyUntil", -1e4);
      __publicField(this, "dizzyAmount", 0);
      __publicField(this, "dizzyPhase", 0);
      __publicField(this, "dizzyWobblePhase", 0);
      __publicField(this, "dizzyStarPhase", 0);
      __publicField(this, "lastDizzySfxAt", -1e4);
      __publicField(this, "scruffShakeXDir", 0);
      __publicField(this, "scruffShakeXOpp", 0);
      __publicField(this, "scruffShakeXTimes", []);
      __publicField(this, "scruffShakeYDir", 0);
      __publicField(this, "scruffShakeYOpp", 0);
      __publicField(this, "scruffShakeYTimes", []);
      __publicField(this, "scruffShakeLastAt", -1e4);
      __publicField(this, "boopStartAt", -1e4);
      __publicField(this, "boopUntil", -1e4);
      __publicField(this, "boopAmount", 0);
      __publicField(this, "boopCrossEye", 0);
      __publicField(this, "boopSneezeFired", false);
      __publicField(this, "boopShake", 0);
      __publicField(this, "chinScratchEnergy", 0);
      __publicField(this, "chinAmount", 0);
      __publicField(this, "nextHeartAt", 0);
      __publicField(this, "tailRecoil", 0);
      __publicField(this, "tailGlanceUntil", -1e4);
      __publicField(this, "tailGlanceAmount", 0);
      __publicField(this, "tailPokeTimes", []);
      __publicField(this, "tailLastPokePts", []);
      __publicField(this, "tailLastPokeAt", -1e4);
      __publicField(this, "tailYowlStartAt", -1e4);
      __publicField(this, "tailYowlAmount", 0);
      __publicField(this, "tailYowlWidth", 1);
      __publicField(this, "liveTailCurvePts", []);
      // Screen-edge peek mode (cat hides keyboard & torso off-edge, peeking ONLY its head & gripping paws!)
      __publicField(this, "peekEdge", "none");
      __publicField(this, "peekPreviewEdge", "none");
      __publicField(this, "peekVisualEdge", "left");
      __publicField(this, "peekAmount", 0);
      __publicField(this, "peekHover", 0);
      __publicField(this, "peekTransform", { tx: 0, ty: 0, rot: 0, pivotX: 196, pivotY: 136 });
      // Spine-shear deformation state (exact measured flexible cat spine + playful typing body/head sway!)
      __publicField(this, "spineLean", 0);
      // -1 (mouse lean: head shifts -46px left while hips stay anchored!) .. +1
      __publicField(this, "headTilt", 0);
      __publicField(this, "typingHunch", 0);
      // 0..1 lowers head & rounds posture slightly when typing
      __publicField(this, "typingSway", 0);
      // -1..+1 lively left-right torso & head sway while typing!
      __publicField(this, "typingSwayVel", 0);
      __publicField(this, "typingGroovePhase", 0);
      __publicField(this, "lastKeyBias", 0);
      __publicField(this, "strikeRock", 0);
      __publicField(this, "strikeRockVel", 0);
      __publicField(this, "bodyBob", 0);
      __publicField(this, "kbBounce", 0);
      // Blinking, petting, ear micro-twitch, typing rhythm
      __publicField(this, "nextBlinkAt", 2.8);
      __publicField(this, "blinkProgress", 0);
      __publicField(this, "isBlinking", false);
      __publicField(this, "lastPetCursorX", null);
      __publicField(this, "lastPetCursorY", null);
      __publicField(this, "petAnchorX", null);
      __publicField(this, "petAnchorY", null);
      __publicField(this, "petStrokeDirX", 0);
      __publicField(this, "petStrokeDirY", 0);
      __publicField(this, "petStrokeTravel", 0);
      __publicField(this, "petReverseTravel", 0);
      __publicField(this, "petStrokeCount", 0);
      __publicField(this, "lastPetMoveAt", -1e4);
      __publicField(this, "petEnergy", 0);
      __publicField(this, "squintAmount", 0);
      __publicField(this, "earTwitchLeft", 0);
      __publicField(this, "earTwitchRight", 0);
      __publicField(this, "recentKeyTimes", []);
      __publicField(this, "typingEnergy", 0);
      __publicField(this, "lastAnyKeyAt", -1e4);
      // Paws & continuous held-key tracking (Fixes #3)
      __publicField(this, "leftPaw");
      __publicField(this, "rightPaw");
      __publicField(this, "lastSpacePaw", "left");
      __publicField(this, "heldKeys", /* @__PURE__ */ new Map());
      __publicField(this, "catTailHeldAt", /* @__PURE__ */ new Map());
      // Keys & bubbles
      __publicField(this, "keyAnims", /* @__PURE__ */ new Map());
      __publicField(this, "bubbles", []);
      __publicField(this, "nextBubbleId", 1);
      __publicField(this, "fpsCap", 0);
      __publicField(this, "sleepTrimSent", false);
      __publicField(this, "onDeepSleep", null);
      __publicField(this, "onInteractionSync", null);
      __publicField(this, "renderFrame", (now) => {
        var _a, _b, _c;
        if (!this.running || this.displaySleeping) {
          this.rafId = null;
          return;
        }
        const frameId = this.rafId;
        const workStart = performance.now();
        if (this.directRafPrevMs > 0) {
          const gap = now - this.directRafPrevMs;
          if (gap >= 3.2 && gap <= 25) {
            if (gap < 13.5) {
              this.highRefreshHits = Math.min(4, this.highRefreshHits + 1);
              if (this.highRefreshHits >= 2) {
                this.vsyncMs = Math.min(this.vsyncMs, gap);
              }
            } else {
              this.highRefreshHits = Math.max(0, this.highRefreshHits - 1);
              if (this.highRefreshHits === 0) {
                this.vsyncMs = this.vsyncSamples === 0 ? gap : this.vsyncMs * 0.75 + gap * 0.25;
              }
            }
            if (this.vsyncSamples < 8) {
              this.vsyncSamples += 1;
            }
          }
        }
        const gameEcoActive = this.gameActive && this.fpsCap !== 60;
        const eco30 = gameEcoActive || this.fpsCap === 30;
        const preTier = this.computePacingTier(now);
        if (preTier === "sleep") {
          if (this.deepSleepSinceMs === 0) this.deepSleepSinceMs = now;
        } else {
          this.deepSleepSinceMs = 0;
        }
        const sleepTargetMs = preTier === "sleep" ? this.getTargetIntervalMs("sleep", eco30, now) : DEEP_SLEEP_FRAME_MS;
        const minIntervalMs = preTier === "action" ? eco30 ? Math.max(20, 33.33 - this.vsyncMs * 0.45) : this.vsyncMs < 13.5 ? Math.max(10, 16.67 - this.vsyncMs * 0.45) : 0 : preTier === "ambient" ? 36 : preTier === "idle" ? 56 : Math.round(sleepTargetMs * 0.85);
        if (this.lastRenderMs > 0 && minIntervalMs > 0) {
          const sinceLast = now - this.lastRenderMs;
          if (sinceLast >= 0 && sinceLast < minIntervalMs) {
            if (preTier === "action" && !gameEcoActive) {
              this.pacingTier = "action";
              this.directRafPrevMs = now;
              this.rafId = requestAnimationFrame(this.renderFrame);
            } else {
              const preTargetMs = preTier === "action" && gameEcoActive ? 42 : this.getTargetIntervalMs(preTier, eco30, now);
              const remainingMs = preTargetMs - sinceLast;
              this.directRafPrevMs = 0;
              this.scheduleNextFrame(
                preTier,
                Math.max(4, Math.round(remainingMs - this.vsyncMs * 0.35))
              );
            }
            return;
          }
        }
        const maxDt = preTier === "sleep" ? 0.55 : 0.05;
        const dt = Math.min(maxDt, Math.max(1e-3, (now - this.lastTime) / 1e3));
        this.lastTime = now;
        this.lastRenderMs = now;
        this.lastRenderPerfMs = workStart;
        this.update(dt, now);
        this.render();
        (_a = this.onAfterRender) == null ? void 0 : _a.call(this);
        if (this.rafId !== frameId) return;
        if (this.sleepAmount > 0.96) {
          if (!this.sleepTrimSent) {
            this.sleepTrimSent = true;
            (_b = this.onDeepSleep) == null ? void 0 : _b.call(this);
          }
        } else if (this.sleepAmount < 0.2) {
          this.sleepTrimSent = false;
        }
        const tier = this.computePacingTier(now);
        if (tier === "sleep") {
          if (this.deepSleepSinceMs === 0) this.deepSleepSinceMs = now;
          const sleepDur = Math.max(0, now - this.deepSleepSinceMs);
          if (this.allowDeepSleepFreeze && sleepDur >= DEEP_SLEEP_ZERO_FPS_AFTER_MS && this.sleepAmount > 0.98 && this.fxParticles.length === 0 && this.bubbles.length === 0 && this.mouseBadges.length === 0) {
            this.rafId = null;
            this.idleFrameTimer = null;
            this.directRafPrevMs = 0;
            this.pacingTier = "sleep";
            this.hibernated = true;
            (_c = this.onDeepSleep) == null ? void 0 : _c.call(this);
            return;
          }
        } else {
          this.deepSleepSinceMs = 0;
        }
        if (tier === "action" && !gameEcoActive) {
          this.pacingTier = "action";
          this.directRafPrevMs = now;
          this.rafId = requestAnimationFrame(this.renderFrame);
          return;
        }
        this.directRafPrevMs = 0;
        const workMs = performance.now() - workStart;
        const targetMs = tier === "action" && gameEcoActive ? 42 : this.getTargetIntervalMs(tier, eco30, now);
        const sleepMs = Math.max(
          tier === "action" && gameEcoActive ? 8 : 4,
          Math.round(targetMs - workMs - this.vsyncMs * 0.35)
        );
        this.scheduleNextFrame(tier, sleepMs);
      });
      var _a;
      this.canvas = canvas;
      this.embedded = Boolean(options == null ? void 0 : options.embedded);
      this.allowDeepSleepFreeze = (options == null ? void 0 : options.allowDeepSleepFreeze) !== void 0 ? Boolean(options.allowDeepSleepFreeze) : !this.embedded;
      this.isMacDesktop = !this.embedded && typeof navigator !== "undefined" && /Mac/i.test(navigator.platform || navigator.userAgent);
      const ctx = this.isMacDesktop ? (_a = canvas.getContext("2d", { alpha: true, willReadFrequently: true })) != null ? _a : canvas.getContext("2d") : canvas.getContext("2d");
      if (!ctx) throw new Error("Could not initialize 2D canvas context");
      this.ctx = ctx;
      for (const layout of Object.values(KEYBOARD_LAYOUTS)) {
        for (const k of layout.keys) {
          if (!this.keyAnims.has(k.id)) {
            this.keyAnims.set(k.id, { pressed: false, pressAmount: 0, lastHitAt: -1e4 });
          }
        }
      }
      this.leftPaw = {
        side: "left",
        shoulderNormY: 0.65,
        shoulderHalfX: -43,
        pos: { x: this.catCenterX - 18, y: this.catBaseY },
        vel: { x: 0, y: 0 },
        target: { x: this.catCenterX - 18, y: this.catBaseY },
        mode: "idle",
        idleWeight: 1,
        curlWeight: 0,
        pokeTime: 1,
        impactSquash: 0,
        lastActiveAt: -1e4,
        smears: []
      };
      this.rightPaw = {
        side: "right",
        shoulderNormY: 0.65,
        shoulderHalfX: 43,
        pos: { x: this.catCenterX + 18, y: this.catBaseY },
        vel: { x: 0, y: 0 },
        target: { x: this.catCenterX + 18, y: this.catBaseY },
        mode: "idle",
        idleWeight: 1,
        curlWeight: 0,
        pokeTime: 1,
        impactSquash: 0,
        lastActiveAt: -1e4,
        smears: []
      };
      this.resize();
      window.addEventListener("resize", () => this.resize());
    }
    get padDepth() {
      const layout = getKeyboardLayout(this.keyboardLayout);
      const unitWidth = this.kbWidth / layout.totalUnits;
      const unitDepth = this.kbHeight / layout.totalRows;
      return this.padWidth * PAD_DEPTH_RATIO * unitDepth / unitWidth;
    }
    deskWidthScale(y) {
      return 0.995 + 0.08 * y / this.kbHeight;
    }
    get padCenterX() {
      return -(this.kbWidth + this.padWidth) / 2 - 7;
    }
    get padCenterY() {
      return padCenterDepth(this.kbHeight, this.padDepth);
    }
    get padShear() {
      return this.padCenterX * 0.08 / this.kbHeight;
    }
    get padTravel() {
      return this.pad.pressed || this.mouseLeftDown || this.mouseRightDown ? 0.8 : 0;
    }
    setTrackpad(enabled) {
      if (this.pad.enabled === enabled) return;
      this.pad.setEnabled(enabled);
      this.syncLayoutPositions();
      this.wakeAction();
    }
    onTrackpad(points) {
      if (!this.pad.enabled) return;
      const now = performance.now();
      this.pad.setContacts(points, now);
      if (points.length) {
        this.wakeCat(now, "abrupt", false);
        this.lastMouseMoveAt = now;
        this.leftPaw.mode = "mouse";
        this.leftPaw.lastActiveAt = now;
      }
      this.wakeAction();
    }
    padOffset(point = this.pad.target) {
      const p = padPosition(
        point,
        this.keyboardOrientation === "cat",
        this.padWidth * PAD_USABLE,
        this.padDepth * PAD_USABLE
      );
      return {
        x: p.x * this.deskWidthScale(this.padCenterY + p.y) + this.padShear * p.y,
        y: p.y + this.padTravel
      };
    }
    padWorldPoint(point = this.pad.target) {
      const p = this.padOffset(point);
      const c = Math.cos(this.kbTiltRad);
      const s = Math.sin(this.kbTiltRad);
      return {
        x: this.mouseBaseX + p.x * c - p.y * s,
        y: this.mouseBaseY + this.deskHopY + p.x * s + p.y * c
      };
    }
    syncPrivacyLabel() {
      if (this.privacyMode || this.privacyClose > 0.01) {
        this.wakeAction();
      }
    }
    setPrivacyMode(active) {
      this.wakeAction();
      this.privacyMode = active;
      this.dafeiyu.onPrivacyModeChanged(active);
      if (active) {
        this.dizzyUntil = -1e4;
        this.dizzyAmount = 0;
        this.tailYowlStartAt = -1e4;
        this.tailYowlAmount = 0;
        this.tailYowlWidth = 1;
        this.resetScruffShakeDetector();
        this.heldKeys.clear();
        this.catTail.heldVks.clear();
        this.catTailHeldAt.clear();
        this.catTail.active = false;
        this.bubbles.length = 0;
        for (const anim of this.keyAnims.values()) {
          anim.pressed = false;
          anim.pressAmount = 0;
        }
      }
    }
    onPrivacyTyping() {
      this.privacyTypingAt = performance.now();
      this.wakeAction(this.privacyTypingAt);
      const peekCalm = 1 - Math.max(0, Math.min(1, this.peekAmount));
      if (this.catBreed === "dafeiyu") {
        if (peekCalm > 0.2) this.dafeiyu.onPrivacyTyping();
      } else if (peekCalm > 0.2) {
        this.squashSpring.kick(0.65 * peekCalm);
      }
    }
    setRenderScale(scale) {
      this.renderScale = Math.max(0.2, Math.min(1.5, scale));
      this.wakeAction();
    }
    setChromaKeyBg(hex) {
      const next = typeof hex === "string" && hex.trim() ? hex.trim() : null;
      if (this.chromaKeyBg === next) return;
      this.chromaKeyBg = next;
      this.kbCacheKey = "";
      this.wakeAction();
    }
    // ---- Interactive "喂猫条" (Churu Cat Treat) Public API & 2D Engine ----
    startTreatMode(flavor) {
      if (this.catBreed === "dafeiyu") return;
      if (flavor) {
        this.treatFlavor = flavor;
      }
      const now = performance.now();
      this.wakeAction(now);
      this.lastInputAt = now;
      this.asleep = false;
      this.isCross = false;
      this.annoy = 0;
      this.idleAct = null;
      this.petEnergy = 0;
      this.chinScratchEnergy = 0;
      this.boopUntil = -1e4;
      this.petStrokeCount = 0;
      this.petStrokeTravel = 0;
      this.treatActive = true;
      this.treatAmount = 1;
      this.treatPhase = "tracking";
      this.treatNearTime = 0;
      this.treatSwatUntil = -1e4;
      this.treatAfterglowUntil = -1e4;
      this.treatLastLickCycle = Math.floor(this.treatLickPhase / (Math.PI * 2));
      this.treatNextHeartAt = now + 260;
      const mouth = this.getTreatMouth2D();
      this.treatGoalX = mouth.x + 88;
      this.treatGoalY = mouth.y - 12;
      if (this.treatPopScale < 0.05) {
        this.treatTipX = this.treatGoalX;
        this.treatTipY = this.treatGoalY;
      }
      this.emitTreatStatus(true);
    }
    stopTreatMode() {
      const wasActive = this.treatActive || this.treatPhase !== "idle" || this.treatAutoDemo;
      this.treatActive = false;
      this.treatAutoDemo = false;
      this.treatSqueezing = false;
      this.treatHasPointer = false;
      this.treatPhase = "idle";
      this.treatNearTime = 0;
      this.treatSwatUntil = -1e4;
      this.treatAfterglowUntil = -1e4;
      if (wasActive) {
        this.wakeAction();
        this.emitTreatStatus(true);
      }
    }
    setTreatFlavor(flavor) {
      this.treatFlavor = flavor;
      this.wakeAction();
      this.emitTreatStatus(true);
    }
    setTreatPointer(clientX, clientY, squeezing) {
      this.treatPointerClientX = clientX;
      this.treatPointerClientY = clientY;
      this.treatHasPointer = true;
      this.treatSqueezing = Boolean(squeezing);
      if (this.treatActive) {
        this.lastInputAt = performance.now();
        this.wakeAction();
      }
    }
    setTreatAutoDemo(enabled) {
      const next = Boolean(enabled);
      this.treatAutoDemo = next;
      this.treatAutoStartMs = performance.now();
      if (next && (!this.treatActive || this.treatPhase === "idle" || this.treatPhase === "afterglow")) {
        this.startTreatMode(this.treatFlavor);
      }
      this.wakeAction();
      this.emitTreatStatus(true);
    }
    getTreatStatus() {
      return {
        active: this.treatActive,
        phase: this.treatPhase,
        amount: Math.max(0, Math.min(1, this.treatAmount)),
        flavor: this.treatFlavor,
        fedCount: this.treatFedCount,
        autoDemo: this.treatAutoDemo
      };
    }
    emitTreatStatus(force = false) {
      if (!this.onTreatUpdate) return;
      const nowMs = performance.now();
      if (!force && nowMs - this.treatLastEmitMs < 65) return;
      this.treatLastEmitMs = nowMs;
      this.onTreatUpdate(this.getTreatStatus());
    }
    getTreatMouth2D() {
      if (this.catBreed === "dafeiyu") {
        return { x: this.catCenterX, y: this.catTopY + this.catHeight * 0.44 };
      }
      const headPt = this.spinePoint(0.24, Math.sin(this.breathPhase));
      return {
        x: headPt.x + this.faceTurnX * 0.72,
        y: headPt.y + 19
      };
    }
    updateTreatState2D(dt, now) {
      const rate = (k) => 1 - Math.exp(-k * dt);
      if (!this.treatActive) {
        this.treatPopScale += (0 - this.treatPopScale) * rate(14);
        if (this.treatPopScale < 5e-3) this.treatPopScale = 0;
        this.treatLickAmt += (0 - this.treatLickAmt) * rate(14);
        this.treatBlissAmt += (0 - this.treatBlissAmt) * rate(9);
        this.treatImpatientAmt += (0 - this.treatImpatientAmt) * rate(12);
        return;
      }
      if (this.privacyMode || this.peekEdge !== "none") {
        this.stopTreatMode();
        return;
      }
      this.lastInputAt = now;
      const mouth = this.getTreatMouth2D();
      let squeezingNow = this.treatSqueezing;
      if (this.treatAutoDemo) {
        const autoSec = (now - this.treatAutoStartMs) / 1e3;
        if (this.treatPhase === "afterglow") {
          squeezingNow = false;
        } else if (autoSec < 0.85) {
          const u = autoSec / 0.85;
          this.treatGoalX = mouth.x + 92 + Math.sin(u * Math.PI * 2) * 18;
          this.treatGoalY = mouth.y - 12 + Math.cos(u * Math.PI * 2) * 14;
          squeezingNow = false;
        } else if (autoSec < 1.25) {
          const u = Math.max(0, Math.min(1, (autoSec - 0.85) / 0.4));
          const su = u * u * (3 - 2 * u);
          this.treatGoalX = mouth.x + 92 * (1 - su) + 4 * su;
          this.treatGoalY = mouth.y + 2 * (1 - su) + 4 * su;
          squeezingNow = false;
        } else {
          this.treatGoalX = mouth.x + 3 + Math.sin(this.treatLickPhase * 0.25) * 3;
          this.treatGoalY = mouth.y + 4;
          squeezingNow = true;
        }
      } else if (this.treatHasPointer) {
        const rect = this.canvas.getBoundingClientRect();
        if (rect.width > 4 && rect.height > 4) {
          const { offsetX, offsetY, uniformScale } = this.getViewportTransform();
          if (uniformScale > 1e-3) {
            const pxCanvas = (this.treatPointerClientX - rect.left) / rect.width * this.canvas.width;
            const pyCanvas = (this.treatPointerClientY - rect.top) / rect.height * this.canvas.height;
            const lx = (pxCanvas - offsetX) / uniformScale;
            const ly = (pyCanvas - offsetY) / uniformScale;
            this.treatGoalX = Math.max(24, Math.min(this.logicalW - 24, lx));
            this.treatGoalY = Math.max(24, Math.min(this.logicalH - 54, ly));
          }
        }
      }
      const prevPhase = this.treatPhase;
      const dist = Math.hypot(this.treatGoalX - mouth.x, this.treatGoalY - mouth.y);
      const nearMouth = dist < 82;
      if (this.treatPhase === "afterglow") {
        if (now >= this.treatAfterglowUntil) {
          if (this.treatAutoDemo) {
            this.treatAmount = 1;
            this.treatPhase = "tracking";
            this.treatAutoStartMs = now;
            this.treatNearTime = 0;
          } else {
            this.stopTreatMode();
            return;
          }
        }
      } else if (nearMouth && squeezingNow && this.treatAmount > 1e-3) {
        this.treatPhase = "licking";
        this.treatNearTime = 0;
        this.treatSwatUntil = -1e4;
        this.treatGoalX = this.treatGoalX * 0.42 + (mouth.x + 4) * 0.58;
        this.treatGoalY = this.treatGoalY * 0.42 + (mouth.y + 6) * 0.58;
        this.treatAmount = Math.max(0, this.treatAmount - dt * 0.235);
        this.treatLickPhase = (this.treatLickPhase + dt * 15.8) % (Math.PI * 200);
        const lickCycle = Math.floor(this.treatLickPhase / (Math.PI * 2));
        if (lickCycle !== this.treatLastLickCycle) {
          this.treatLastLickCycle = lickCycle;
          catAudio.playTreatLick();
          this.squashSpring.kick(0.35);
        }
        if (now >= this.treatNextHeartAt) {
          this.treatNextHeartAt = now + 360 + Math.random() * 200;
          const side = Math.random() < 0.5 ? -1 : 1;
          this.fxParticles.push({
            kind: "heart",
            x: mouth.x + side * (36 + Math.random() * 14),
            y: mouth.y - 16 + Math.random() * 10,
            vx: side * 10,
            vy: -36 - Math.random() * 12,
            size: 13 + Math.random() * 3,
            createdAt: now,
            lifetime: 1350
          });
        }
        if (this.treatAmount <= 1e-3) {
          this.treatAmount = 0;
          this.treatPhase = "afterglow";
          this.treatAfterglowUntil = now + 2550;
          this.treatFedCount += 1;
          catAudio.playTreatFinish();
          this.squashSpring.kick(-0.85);
          for (const side of [-1, 0, 1]) {
            this.fxParticles.push({
              kind: side === 0 ? "sparkle" : "heart",
              x: mouth.x + side * 38,
              y: mouth.y - 24 - (side === 0 ? 14 : 0),
              vx: side * 24,
              vy: -44,
              size: side === 0 ? 13 : 14,
              createdAt: now,
              lifetime: 1450
            });
          }
          this.emitTreatStatus(true);
        }
      } else if (nearMouth) {
        this.treatNearTime += dt;
        if (this.treatNearTime > 3 && now > this.treatSwatUntil + 1400) {
          this.treatSwatUntil = now + 950;
          this.treatSwatSide = this.treatGoalX < mouth.x ? -1 : 1;
          this.treatNearTime = 1.2;
          catAudio.playTreatSwat();
          this.squashSpring.kick(0.55);
          this.fxParticles.push({
            kind: "sparkle",
            x: this.treatTipX,
            y: this.treatTipY - 12,
            vx: this.treatSwatSide * 18,
            vy: -22,
            size: 11,
            createdAt: now,
            lifetime: 550
          });
        }
        this.treatPhase = now < this.treatSwatUntil ? "impatient" : "approach";
      } else {
        this.treatNearTime = Math.max(0, this.treatNearTime - dt * 1.4);
        this.treatPhase = now < this.treatSwatUntil ? "impatient" : "tracking";
      }
      if (this.treatPhase === "afterglow") {
        this.treatLickPhase = (this.treatLickPhase + dt * 7.8) % (Math.PI * 200);
      } else if (this.treatPhase !== "licking") {
        this.treatPawBouncePhase = (this.treatPawBouncePhase + dt * (this.treatPhase === "approach" ? 9.5 : 6.4)) % (Math.PI * 2);
        this.treatSniffPhase = (this.treatSniffPhase + dt * 13) % (Math.PI * 2);
      }
      const isLicking = this.treatPhase === "licking";
      const isAfterglow = this.treatPhase === "afterglow";
      const isImpatient = this.treatPhase === "impatient";
      this.treatLickAmt += ((isLicking ? 1 : 0) - this.treatLickAmt) * rate(isLicking ? 18 : 12);
      this.treatBlissAmt += ((isLicking || isAfterglow ? 1 : 0) - this.treatBlissAmt) * rate(12);
      this.treatImpatientAmt += ((isImpatient ? 1 : 0) - this.treatImpatientAmt) * rate(16);
      const wantPop = isAfterglow ? 0 : 1;
      this.treatPopScale += (wantPop - this.treatPopScale) * rate(wantPop ? 18 : 14);
      const follow = rate(isLicking ? 24 : 20);
      this.treatTipX += (this.treatGoalX - this.treatTipX) * follow;
      this.treatTipY += (this.treatGoalY - this.treatTipY) * follow;
      if (isImpatient) {
        const swatWave = Math.sin(Math.max(0, Math.min(1, (this.treatSwatUntil - now) / 950)) * Math.PI);
        this.treatTipX += this.treatSwatSide * swatWave * 4.5;
      }
      if (prevPhase !== this.treatPhase || isLicking) {
        this.emitTreatStatus(prevPhase !== this.treatPhase);
      }
    }
    drawTreatStick2D(ctx) {
      if (this.treatPopScale <= 0.01) return;
      const spec = TREAT_FLAVORS[this.treatFlavor];
      const mouth = this.getTreatMouth2D();
      const onLeft = this.treatTipX < mouth.x - 20;
      const angle = onLeft ? Math.PI - 0.56 : 0.56;
      const rem = Math.max(0.08, Math.min(1, this.treatAmount));
      const bodyLen = 28 + rem * 68;
      const isLicking = this.treatPhase === "licking";
      const lickBite = isLicking ? 0.5 + 0.5 * Math.sin(this.treatLickPhase) : 0;
      ctx.save();
      ctx.translate(this.treatTipX, this.treatTipY);
      ctx.scale(this.treatPopScale, this.treatPopScale);
      ctx.rotate(angle);
      if (this.treatAmount > 0.01) {
        const ps = isLicking ? 1.02 + 0.2 * (1 - lickBite) : this.treatSqueezing ? 1.14 : 0.86;
        ctx.save();
        ctx.scale(ps, ps);
        ctx.fillStyle = spec.pureeColor;
        ctx.strokeStyle = "#8d6d4f";
        ctx.lineWidth = 1.25;
        ctx.beginPath();
        ctx.ellipse(-1.5, 0.4, 7.8, 5.4, -0.06, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = spec.pureeSpeck;
        ctx.globalAlpha = 0.42;
        ctx.beginPath();
        ctx.arc(-3.5, 1.6, 1.1, 0, Math.PI * 2);
        ctx.arc(0.8, -1.2, 0.9, 0, Math.PI * 2);
        ctx.arc(-0.8, 2.2, 0.8, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 0.85;
        ctx.fillStyle = spec.pureeHighlight;
        ctx.beginPath();
        ctx.ellipse(-3.6, -1.8, 2.8, 1.4, -0.25, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
      const foilGrad = ctx.createLinearGradient(4, -9, 4, 9);
      foilGrad.addColorStop(0, "#eef2f6");
      foilGrad.addColorStop(0.5, "#cfd6df");
      foilGrad.addColorStop(1, "#adb6c2");
      ctx.fillStyle = foilGrad;
      ctx.strokeStyle = "#5b6472";
      ctx.lineWidth = 1.35;
      ctx.beginPath();
      ctx.moveTo(4, -4.8);
      ctx.lineTo(13, -9.2);
      ctx.lineTo(13, 9.2);
      ctx.lineTo(4, 4.8);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      const tracePouch = () => {
        ctx.beginPath();
        ctx.moveTo(13, -10.2);
        ctx.lineTo(13 + bodyLen, -12);
        ctx.lineTo(13 + bodyLen, 12);
        ctx.lineTo(13, 10.2);
        ctx.closePath();
      };
      ctx.save();
      tracePouch();
      ctx.clip();
      ctx.fillStyle = spec.pouchBase;
      ctx.fillRect(12, -14, bodyLen + 4, 28);
      ctx.fillStyle = spec.tubePrimary;
      ctx.fillRect(12, -13, 8, 26);
      const splitX = 13 + bodyLen * 0.46;
      const flavorGrad = ctx.createLinearGradient(splitX, -12, splitX, 12);
      flavorGrad.addColorStop(0, spec.tubeLight);
      flavorGrad.addColorStop(0.36, spec.tubePrimary);
      flavorGrad.addColorStop(1, spec.tubeDark);
      ctx.fillStyle = flavorGrad;
      ctx.fillRect(splitX, -14, bodyLen, 28);
      ctx.fillStyle = spec.stripeColor;
      ctx.fillRect(splitX - 2.2, -14, 2.6, 28);
      ctx.fillRect(19.5, -14, 1.8, 28);
      if (bodyLen > 42) {
        const pillCx = (21 + splitX - 2) * 0.5;
        ctx.fillStyle = spec.tubePrimary;
        this.roundRect(ctx, pillCx - 11, -5.2, 22, 10.4, 5);
        ctx.fill();
        ctx.fillStyle = "#fffaf2";
        ctx.font = '700 6.4px "PingFang SC", "Microsoft YaHei", sans-serif';
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(spec.shortName.slice(0, 2), pillCx, 0.3);
      }
      ctx.fillStyle = "rgba(255, 255, 255, 0.34)";
      ctx.fillRect(13, -7.8, bodyLen, 3);
      ctx.fillStyle = "rgba(0, 0, 0, 0.10)";
      ctx.fillRect(13, 6.2, bodyLen, 5.8);
      ctx.restore();
      tracePouch();
      ctx.strokeStyle = "#3d3938";
      ctx.lineWidth = 1.45;
      ctx.stroke();
      const rollW = 7.5 + (1 - rem) * 5.2;
      const crimpGrad = ctx.createLinearGradient(12 + bodyLen, -13, 12 + bodyLen, 13);
      crimpGrad.addColorStop(0, "#e8ecf2");
      crimpGrad.addColorStop(0.5, "#cbd2dc");
      crimpGrad.addColorStop(1, "#9fa8b6");
      ctx.fillStyle = crimpGrad;
      ctx.strokeStyle = "#4f5765";
      ctx.lineWidth = 1.35;
      this.roundRect(ctx, 12.5 + bodyLen, -13.2, rollW, 26.4, 3.2);
      ctx.fill();
      ctx.stroke();
      ctx.strokeStyle = "rgba(72, 80, 94, 0.35)";
      ctx.lineWidth = 0.9;
      for (let gy = -9; gy <= 9; gy += 3.6) {
        ctx.beginPath();
        ctx.moveTo(14 + bodyLen, gy);
        ctx.lineTo(11 + bodyLen + rollW, gy);
        ctx.stroke();
      }
      ctx.restore();
    }
    getLogicalSize() {
      return { w: this.logicalW, h: this.logicalH };
    }
    setTailKeyConfig(mode, keyIds) {
      const valid = mode === "custom" || mode === "edge" || mode === "off" ? mode : "smart";
      this.tailKeyMode = valid;
      this.tailKeyIdSet = new Set(
        (Array.isArray(keyIds) ? keyIds : []).map((id) => String(id).trim().toLowerCase()).filter(Boolean)
      );
      if (this.tailKeyMode === "off") {
        this.catTail.active = false;
        this.catTail.heldVks.clear();
        this.catTailHeldAt.clear();
      }
      this.wakeAction();
    }
    setTailPickerActive(active, selection) {
      this.tailPickerActive = Boolean(active);
      this.tailPickerSelection = this.tailPickerActive ? selection != null ? selection : null : null;
      if (!this.tailPickerActive) {
        this.tailPickerHoverId = null;
      }
      this.wakeAction();
    }
    setTailPickerHover(specId) {
      if (this.tailPickerHoverId !== specId) {
        this.tailPickerHoverId = specId;
        this.wakeAction();
      }
    }
    getTailTargetPoint(spec) {
      var _a;
      if (spec.id === "space") {
        const isCatFacing = this.keyboardOrientation === "cat";
        const spaceU = isCatFacing ? spec.uStart + spec.uWidth * 0.24 : spec.uStart + spec.uWidth * 0.76;
        const rY = (_a = spec.rowY) != null ? _a : spec.row;
        return this.clampToKeyboardSurface(this.projectKeyboardPoint(spaceU, rY + 0.5));
      }
      return this.clampToKeyboardSurface(this.getKeyWorldCenter(spec));
    }
    previewTailTap(specId) {
      const layout = getKeyboardLayout(this.keyboardLayout);
      const spec = layout.keys.find((k) => k.id === specId);
      if (!spec) return;
      const now = performance.now();
      this.wakeCat(now);
      const anim = this.keyAnims.get(spec.id);
      if (anim) {
        anim.pressAmount = 1;
        anim.lastHitAt = now;
      }
      const targetPt = this.getTailTargetPoint(spec);
      if (this.catBreed === "dafeiyu") {
        this.dafeiyu.triggerTailPreview(targetPt, this.buildDaFeiYuLayout());
        return;
      }
      if (!this.catTail.active && this.catTail.reach < 0.08) {
        const hipRight = this.spinePoint(0.84, 0);
        this.catTail.tipX = hipRight.x + 126;
        this.catTail.tipY = hipRight.y - 37;
      }
      this.catTail.active = true;
      this.catTail.targetX = targetPt.x;
      this.catTail.targetY = targetPt.y;
      this.catTail.tapAt = now;
      this.catTail.patAt = now;
      this.catTail.releaseAt = now + 220;
      this.catTail.impactSquash = 1;
      this.kbBounce = Math.min(1, this.kbBounce + 0.35);
      this.squashSpring.kick(0.9);
    }
    getViewportTransform() {
      const cw = this.canvas.width;
      const ch = this.canvas.height;
      if (this.embedded) {
        const baseFit = Math.min(cw * 0.86 / this.logicalW, ch * 0.86 / this.logicalH);
        const effectiveMul = this.renderScale <= 1 ? this.renderScale : 1 + (this.renderScale - 1) * 0.3;
        const uniformScale = baseFit * effectiveMul;
        const drawW = this.logicalW * uniformScale;
        const drawH = this.logicalH * uniformScale;
        return {
          offsetX: (cw - drawW) * 0.5,
          offsetY: (ch - drawH) * 0.52,
          uniformScale
        };
      }
      const parent = this.canvas.parentElement;
      const stageCssW = Math.max(
        1,
        (parent == null ? void 0 : parent.clientWidth) || this.canvas.clientWidth || window.innerWidth
      );
      return computeDesktop2DViewportTransform({
        canvasWidth: cw,
        canvasHeight: ch,
        stageCssWidth: stageCssW,
        logicalWidth: this.logicalW,
        logicalHeight: this.logicalH,
        renderScale: this.renderScale
      });
    }
    getKeyboardClientBounds() {
      const rect = this.canvas.getBoundingClientRect();
      const { offsetX, offsetY, uniformScale } = this.getViewportTransform();
      const scaleX = rect.width / this.canvas.width;
      const scaleY = rect.height / this.canvas.height;
      const sin = Math.abs(Math.sin(this.kbTiltRad));
      const cos = Math.abs(Math.cos(this.kbTiltRad));
      const halfWidth = this.kbWidth * KEYBOARD_HIT_HALF_WIDTH_RATIO;
      const halfHeight = this.kbHeight * KEYBOARD_HIT_HALF_HEIGHT_RATIO;
      const boundX = (halfWidth * cos + halfHeight * sin) * uniformScale;
      const boundY = (halfWidth * sin + halfHeight * cos) * uniformScale;
      const centerX = offsetX + this.kbCenterX * uniformScale;
      const centerY = offsetY + this.kbCenterY * uniformScale;
      return new DOMRect(
        rect.left + (centerX - boundX) * scaleX,
        rect.top + (centerY - boundY) * scaleY,
        2 * boundX * scaleX,
        2 * boundY * scaleY
      );
    }
    hitTestKeyAtClientPoint(clientX, clientY) {
      var _a, _b;
      if (!this.tailPickerActive && (this.privacyMode || this.gamepadActive || this.peekAmount > 0.35 || this.isDragging)) {
        return null;
      }
      const rect = this.canvas.getBoundingClientRect();
      if (rect.width < 2 || rect.height < 2) return null;
      const scaleX = this.canvas.width / rect.width;
      const scaleY = this.canvas.height / rect.height;
      const canvasX = (clientX - rect.left) * scaleX;
      const canvasY = (clientY - rect.top) * scaleY;
      const { offsetX, offsetY, uniformScale } = this.getViewportTransform();
      if (uniformScale <= 1e-3) return null;
      const lx = (canvasX - offsetX) / uniformScale;
      const ly = (canvasY - offsetY) / uniformScale;
      const dx = lx - this.kbCenterX;
      const dy = ly - (this.kbCenterY + this.kbBounce * 1.1 + this.deskHopY);
      const cos = Math.cos(-this.kbTiltRad);
      const sin = Math.sin(-this.kbTiltRad);
      const kx = dx * cos - dy * sin;
      const ky = dx * sin + dy * cos;
      const padX = 7;
      const padY = 6;
      const innerW = this.kbWidth - padX * 2;
      const innerH = this.kbHeight - padY * 2;
      if (Math.abs(kx) > this.kbWidth * KEYBOARD_HIT_HALF_WIDTH_RATIO || Math.abs(ky) > this.kbHeight * KEYBOARD_HIT_HALF_HEIGHT_RATIO) {
        return null;
      }
      const layout = getKeyboardLayout(this.keyboardLayout);
      const isCatFacing = this.keyboardOrientation === "cat";
      const isCompactWide = this.keyboardLayout === "108" || this.keyboardLayout === "98";
      const rowH = innerH / layout.totalRows;
      const unitW = innerW / layout.totalUnits;
      const gap = isCompactWide ? 0.85 : 0.9;
      const hitPad = 0.75;
      for (const key of layout.keys) {
        const rY = (_a = key.rowY) != null ? _a : key.row;
        const rSpan = (_b = key.rowSpan) != null ? _b : 1;
        const screenRowTop = isCatFacing ? layout.totalRows - (rY + rSpan) : rY;
        const screenUStart = isCatFacing ? layout.totalUnits - (key.uStart + key.uWidth) : key.uStart;
        const rowCenterFrac = (screenRowTop + rSpan * 0.5) / layout.totalRows;
        const depthScale = 0.94 + rowCenterFrac * 0.09;
        const rawX = -innerW / 2 + screenUStart * unitW + gap * 0.5;
        const rawW = key.uWidth * unitW - gap;
        const x = rawX * depthScale;
        const w = rawW * depthScale;
        const y = -innerH / 2 + screenRowTop * rowH + gap * 0.5;
        const h = rSpan * rowH - gap - 0.8;
        if (kx >= x - hitPad && kx <= x + w + hitPad && ky >= y - hitPad && ky <= y + h + hitPad) {
          return key;
        }
      }
      return null;
    }
    clientToLogical(clientX, clientY) {
      const rect = this.canvas.getBoundingClientRect();
      if (rect.width < 2 || rect.height < 2) return null;
      const scaleX = this.canvas.width / rect.width;
      const scaleY = this.canvas.height / rect.height;
      const canvasX = (clientX - rect.left) * scaleX;
      const canvasY = (clientY - rect.top) * scaleY;
      const { offsetX, offsetY, uniformScale } = this.getViewportTransform();
      if (uniformScale <= 1e-3) return null;
      const rawX = (canvasX - offsetX) / uniformScale;
      const rawY = (canvasY - offsetY) / uniformScale;
      if (this.peekAmount > 0.01) {
        const { tx, ty, rot, pivotX, pivotY } = this.peekTransform;
        const dx = rawX - (pivotX + tx);
        const dy = rawY - (pivotY + ty);
        const cos = Math.cos(-rot);
        const sin = Math.sin(-rot);
        return {
          x: pivotX + dx * cos - dy * sin,
          y: pivotY + dx * sin + dy * cos
        };
      }
      return { x: rawX, y: rawY };
    }
    setPeekEdge(edge) {
      const next = edge === "left" || edge === "right" ? edge : "none";
      const hadPreview = this.peekPreviewEdge !== "none";
      this.peekPreviewEdge = "none";
      if (next !== this.peekEdge) {
        this.peekEdge = next;
        if (next !== "none") {
          this.peekVisualEdge = next;
          this.isCross = false;
          this.annoy = 0;
          this.idleAct = null;
          this.asleep = false;
          this.peekSpring.kick(1.4);
        } else {
          this.squashSpring.kick(2.6);
          catAudio.playSoftLand();
        }
        this.wakeAction();
      } else if (hadPreview) {
        this.wakeAction();
      }
    }
    /** Live drag preview: cat preemptively tucks desk & peeks its head while still dragged at a screen edge (Option 2, no neon bar!). */
    setPeekPreview(edge) {
      const next = edge === "left" || edge === "right" ? edge : "none";
      if (next !== this.peekPreviewEdge) {
        this.peekPreviewEdge = next;
        if (next !== "none") {
          this.peekVisualEdge = next;
          this.earPerkSpring.kick(1.6);
        }
        this.wakeAction();
      }
    }
    getPeekEdge() {
      return this.peekEdge;
    }
    getDafeiyuPivotX() {
      return this.keyboardLayout === "108" ? 268 : this.keyboardLayout === "98" ? 232 : 192;
    }
    computePeekTransform2D() {
      const p = Math.max(0, Math.min(1, this.peekAmount));
      const isDafeiyu = this.catBreed === "dafeiyu";
      const headY = this.catTopY + 0.24 * this.catHeight;
      const pivotX = isDafeiyu ? this.getDafeiyuPivotX() : this.catCenterX;
      const pivotY = isDafeiyu ? 176 : headY;
      if (p <= 1e-3) {
        return { tx: 0, ty: 0, rot: 0, pivotX, pivotY };
      }
      const { offsetX, offsetY, uniformScale } = this.getViewportTransform();
      const s = Math.max(1e-3, uniformScale);
      const leftEdge = -offsetX / s;
      const rightEdge = (this.canvas.width - offsetX) / s;
      const topEdge = -offsetY / s;
      const bottomEdge = (this.canvas.height - offsetY) / s;
      const midY = (topEdge + bottomEdge) * 0.5;
      const extraPop = this.peekHover * 14;
      const edgeInset = isDafeiyu ? 64 : 44;
      const tiltRad = isDafeiyu ? 1.18 : 1.28;
      let goalTx = 0;
      let goalTy = 0;
      let goalRot = 0;
      if (this.peekVisualEdge === "left") {
        goalTx = leftEdge + edgeInset + extraPop - pivotX;
        goalTy = midY - pivotY;
        goalRot = tiltRad;
      } else {
        goalTx = rightEdge - edgeInset - extraPop - pivotX;
        goalTy = midY - pivotY;
        goalRot = -tiltRad;
      }
      return {
        tx: goalTx * p,
        ty: goalTy * p,
        rot: goalRot * p,
        pivotX,
        pivotY
      };
    }
    /** Transform a cat-local logical point into visible viewport CSS pixels (accounts for peek edge transform). */
    logicalToCssPoint(lx, ly) {
      const rect = this.canvas.getBoundingClientRect();
      if (rect.width < 2 || rect.height < 2) return null;
      let vx = lx;
      let vy = ly;
      if (this.peekAmount > 0.01) {
        const { tx, ty, rot, pivotX, pivotY } = this.peekTransform;
        const dx = lx - pivotX;
        const dy = ly - pivotY;
        const cos = Math.cos(rot);
        const sin = Math.sin(rot);
        vx = pivotX + tx + dx * cos - dy * sin;
        vy = pivotY + ty + dx * sin + dy * cos;
      }
      const { offsetX, offsetY, uniformScale } = this.getViewportTransform();
      const cx = offsetX + vx * uniformScale;
      const cy = offsetY + vy * uniformScale;
      return {
        x: cx / Math.max(1, this.canvas.width) * rect.width,
        y: cy / Math.max(1, this.canvas.height) * rect.height
      };
    }
    getCatHitZonesLogical() {
      if (this.catBreed === "dafeiyu") {
        const pivotX = this.getDafeiyuPivotX();
        return {
          nose: { x: pivotX, y: 204, rx: 18, ry: 15 },
          chin: { x: pivotX, y: 232, rx: 32, ry: 18 },
          head: { x: pivotX, y: 176, rx: 94, ry: 104 },
          body: { x: pivotX, y: 288, rx: 74, ry: 60 },
          ears: [],
          paws: [],
          belly: { x: pivotX, y: 300, rx: 1, ry: 1 },
          tailPts: []
        };
      }
      const breath = Math.sin(this.breathPhase) * (1 + this.sleepAmount * 0.65);
      const headPt = this.spinePoint(0.24, breath);
      const wShift = this.faceTurnX * 0.72;
      const cos = Math.cos(this.headTilt);
      const sin = Math.sin(this.headTilt);
      const rotHead = (lx, ly) => ({
        x: headPt.x + lx * cos - ly * sin,
        y: headPt.y + lx * sin + ly * cos
      });
      const noseC = rotHead(wShift, 11);
      const chinC = rotHead(wShift * 0.75, 41);
      const headC = rotHead(0, -14);
      const torsoC = this.spinePoint(0.72, breath);
      return {
        nose: { x: noseC.x, y: noseC.y, rx: 34, ry: 28 },
        chin: { x: chinC.x, y: chinC.y, rx: 35, ry: 19 },
        head: { x: headC.x, y: headC.y, rx: 58, ry: 38 },
        body: { x: torsoC.x, y: torsoC.y, rx: 68, ry: 56 },
        ears: [
          rotHead(-44, -38),
          rotHead(44, -38)
        ].map((p) => ({ x: p.x, y: p.y, rx: 20, ry: 17 })),
        paws: [
          { x: torsoC.x - 34, y: torsoC.y + 40 },
          { x: torsoC.x + 34, y: torsoC.y + 40 }
        ].map((p) => ({ x: p.x, y: p.y, rx: 20, ry: 15 })),
        belly: { x: torsoC.x, y: torsoC.y + 22, rx: 34, ry: 28 },
        tailPts: this.liveTailCurvePts
      };
    }
    hitTestCatZoneLogical(lx, ly) {
      if (this.catBreed === "dafeiyu") {
        if (this.peekAmount > 0.35) {
          const pivotX = this.getDafeiyuPivotX();
          const pivotY = 176;
          const dx = (lx - pivotX) / 94;
          const dy = (ly - pivotY) / 104;
          if (dx * dx + dy * dy <= 1) {
            return "head";
          }
        }
        return null;
      }
      const z = this.getCatHitZonesLogical();
      const inEllipse = (c) => {
        const dx = (lx - c.x) / c.rx;
        const dy = (ly - c.y) / c.ry;
        return dx * dx + dy * dy <= 1;
      };
      if (inEllipse(z.nose)) return "nose";
      if (this.peekAmount < 0.55 && z.tailPts.length > 0) {
        const hitPts = (pts, rad) => {
          for (let i = 0; i < pts.length; i++) {
            const pt = pts[i];
            if (Math.hypot(lx - pt.x, ly - pt.y) <= rad) return true;
            if (i > 0) {
              const prev = pts[i - 1];
              const dx = pt.x - prev.x;
              const dy = pt.y - prev.y;
              const lenSq = dx * dx + dy * dy;
              const proj = lenSq > 1e-4 ? Math.max(0, Math.min(1, ((lx - prev.x) * dx + (ly - prev.y) * dy) / lenSq)) : 0;
              if (Math.hypot(lx - (prev.x + dx * proj), ly - (prev.y + dy * proj)) <= rad) return true;
            }
          }
          return false;
        };
        if (hitPts(z.tailPts, 36) || this.tailLastPokePts.length > 0 && performance.now() - this.tailLastPokeAt < 3e3 && hitPts(this.tailLastPokePts, 42)) {
          return "tail";
        }
      }
      if (z.ears.some(inEllipse)) return "ears";
      if (inEllipse(z.chin)) return "chin";
      if (inEllipse(z.head)) return "head";
      if (z.paws.some(inEllipse)) return "paws";
      if (inEllipse(z.belly)) return "belly";
      if (inEllipse(z.body)) return "body";
      return null;
    }
    hitTestCatZoneAtClientPoint(clientX, clientY) {
      const pt = this.clientToLogical(clientX, clientY);
      if (!pt) return null;
      return this.hitTestCatZoneLogical(pt.x, pt.y);
    }
    setNameTag(config) {
      this.nameTag2d.setConfig(config);
      this.wakeAction();
    }
    getNameTagConfig() {
      return this.nameTag2d.getConfig();
    }
    hitTestNameTagAtClientPoint(clientX, clientY) {
      const pt = this.clientToLogical(clientX, clientY);
      if (!pt) return false;
      return this.nameTag2d.hitTestLogical(pt.x, pt.y);
    }
    callCatByName() {
      if (this.privacyMode) return;
      const now = performance.now();
      this.wakeCat(now, "gentle");
      this.squashSpring.kick(2);
      this.earTwitchLeft = 1;
      this.earTwitchRight = 0.85;
      this.curiousUntil = now + 2800;
      this.nameTag2d.triggerGlint();
      this.nameTag2d.kick(1.15);
      const head = this.spinePoint(0.2, 0);
      for (const s of [-1, 1]) {
        this.fxParticles.push({
          kind: "heart",
          x: head.x + s * 42,
          y: head.y - 34,
          vx: s * 14,
          vy: -42,
          size: 13,
          createdAt: now,
          lifetime: 1050
        });
        this.fxParticles.push({
          kind: "sparkle",
          x: head.x - s * 54,
          y: head.y - 16,
          vx: -s * 8,
          vy: -24,
          size: 11,
          createdAt: now,
          lifetime: 780
        });
      }
      this.wakeAction();
    }
    onCatTapAtClientPoint(clientX, clientY) {
      if (this.treatActive) return null;
      const zone = this.hitTestCatZoneAtClientPoint(clientX, clientY);
      if (!zone || this.privacyMode) return zone;
      this.applyRemoteTap(zone);
      return zone;
    }
    applyRemoteTap(zone) {
      if (!zone || this.privacyMode || this.treatActive) return;
      if (zone === "tail") {
        this.triggerTailPokeDemo();
      } else if (zone === "nose" || zone === "head" || zone === "chin") {
        if (this.catBreed === "dafeiyu") {
          this.wakeCat(performance.now(), "gentle");
          this.petEnergy = Math.max(this.petEnergy, 0.72);
          this.squashSpring.kick(1.2);
          this.wakeAction();
        } else {
          this.triggerBoopDemo();
        }
      } else if (zone === "ears") {
        this.triggerEarRubDemo();
      } else if (zone === "paws") {
        this.triggerPawTapDemo();
      } else if (zone === "belly") {
        this.triggerBellyRubDemo();
      } else if (zone === "body") {
        this.wakeCat(performance.now(), "gentle");
        this.squashSpring.kick(1.8);
        if (Math.random() < 0.5) this.earTwitchLeft = 1;
        else this.earTwitchRight = 1;
        this.wakeAction();
      }
    }
    applyRemotePet(zone, _petX = 0) {
      if (this.privacyMode || this.treatActive) return;
      const now = performance.now();
      if (zone === "chin" && this.catBreed !== "dafeiyu") {
        this.chinScratchEnergy = Math.min(1.4, Math.max(this.chinScratchEnergy + 0.42, 0.92));
        this.nextHeartAt = Math.min(this.nextHeartAt, now + 140);
      } else {
        this.petEnergy = Math.min(1, Math.max(this.petEnergy + 0.34, 0.72));
        if (this.petEnergy > 0.55) {
          this.hadHeartyPet = true;
        }
      }
      this.wakeCat(now, "gentle");
      this.wakeAt = -1e4;
      this.isCross = false;
      this.annoy = 0;
      this.wakeAction(now);
    }
    setDragging(dragging, velX = 0) {
      const now = performance.now();
      const wasActive = this.isDragging || now < this.scruffDemoUntil;
      this.isDragging = Boolean(dragging);
      if (dragging) {
        this.scruffDemoUntil = -1e4;
        this.wakeCat(now, "gentle");
        this.wakeAt = -1e4;
        this.isCross = false;
        this.annoy = 0;
        this.idleAct = null;
        this.curiousUntil = -1e4;
        this.tailYowlStartAt = -1e4;
        this.tailYowlAmount = 0;
        this.tailYowlWidth = 1;
        this.scruffDragVelX = Math.max(-2.8, Math.min(2.8, velX));
        if (!wasActive) {
          this.resetScruffShakeDetector();
          this.scruffSpring.kick(2.6);
          this.scruffSwingSpring.kick((Math.random() < 0.5 ? -1 : 1) * 1.9);
        }
        this.wakeAction(now);
      } else {
        this.scruffDemoUntil = -1e4;
        this.scruffDragVelX = 0;
        this.resetScruffShakeDetector();
        if (wasActive && this.scruffAmount > 0.22) {
          this.onScruffLand(now);
        }
        this.wakeAction(now);
      }
    }
    updateDragVelocity(velX, velY = 0) {
      if (!this.isDragging) return;
      const clampedX = Math.max(-2.8, Math.min(2.8, velX));
      const clampedY = Math.max(-2.8, Math.min(2.8, velY));
      this.scruffDragVelX = this.scruffDragVelX * 0.4 + clampedX * 0.6;
      this.scruffSwingSpring.kick(-clampedX * 2.1);
      if (this.catBreed !== "dafeiyu" && !this.privacyMode) {
        this.recordScruffShake(clampedX, clampedY, performance.now());
      }
      this.wakeAction();
    }
    resetScruffShakeDetector() {
      this.scruffShakeXDir = 0;
      this.scruffShakeXOpp = 0;
      this.scruffShakeXTimes = [];
      this.scruffShakeYDir = 0;
      this.scruffShakeYOpp = 0;
      this.scruffShakeYTimes = [];
      this.scruffShakeLastAt = -1e4;
    }
    recordScruffShake(velX, velY, now) {
      var _a;
      if (now - this.scruffShakeLastAt > 700) {
        this.scruffShakeXDir = 0;
        this.scruffShakeXOpp = 0;
        this.scruffShakeYDir = 0;
        this.scruffShakeYOpp = 0;
      }
      this.scruffShakeLastAt = now;
      const checkAxis = (vel, dir, opp, times) => {
        const mag = Math.abs(vel);
        if (mag < 0.08) return { dir, opp, times, triggered: false };
        const sign = vel > 0 ? 1 : -1;
        if (dir === 0) {
          const nextOpp2 = opp + mag;
          if (nextOpp2 >= 0.8) return { dir: sign, opp: 0, times, triggered: false };
          return { dir: 0, opp: nextOpp2, times, triggered: false };
        }
        if (sign === dir) {
          return { dir, opp: Math.max(0, opp - mag * 0.5), times, triggered: false };
        }
        const nextOpp = opp + mag;
        if (nextOpp >= 1.15) {
          const lastTs = times.length > 0 ? times[times.length - 1] : -1e4;
          const recent = times.filter((ts) => now - ts <= 2400);
          if (now - lastTs >= 90) {
            recent.push(now);
          }
          const triggered = recent.length >= 3;
          return {
            dir: sign,
            opp: 0,
            times: triggered ? recent.slice(-2) : recent,
            triggered
          };
        }
        return { dir, opp: nextOpp, times, triggered: false };
      };
      const rx = checkAxis(velX, this.scruffShakeXDir, this.scruffShakeXOpp, this.scruffShakeXTimes);
      this.scruffShakeXDir = rx.dir;
      this.scruffShakeXOpp = rx.opp;
      this.scruffShakeXTimes = rx.times;
      const ry = checkAxis(velY, this.scruffShakeYDir, this.scruffShakeYOpp, this.scruffShakeYTimes);
      this.scruffShakeYDir = ry.dir;
      this.scruffShakeYOpp = ry.opp;
      this.scruffShakeYTimes = ry.times;
      if (rx.triggered || ry.triggered) {
        this.triggerDizzyDemo(3800);
        (_a = this.onInteractionSync) == null ? void 0 : _a.call(this, { kind: "emotion", emotion: "dizzy", source: "desktop" });
      }
    }
    onScruffLand(now) {
      this.wakeAction(now);
      if (now < this.dizzyUntil) {
        this.dizzyUntil = Math.max(this.dizzyUntil, now + 2800);
      }
      this.squashSpring.kick(4.6);
      this.deskHopSpring.kick(-16);
      catAudio.playSoftLand();
      const basePt = this.spinePoint(1, 0);
      for (const s of [-1, 1]) {
        this.fxParticles.push({
          kind: "dust",
          x: basePt.x + s * 44,
          y: basePt.y - 2,
          vx: s * 42,
          vy: -16 - Math.random() * 10,
          size: 6.2,
          createdAt: now,
          lifetime: 440
        });
      }
    }
    getStateSummary() {
      var _a, _b, _c, _d, _e, _f, _g;
      const now = performance.now();
      const previewActive = this.peekPreviewEdge !== "none";
      const scruffActive = !previewActive && (this.isDragging || now < this.scruffDemoUntil || this.scruffAmount > 0.35);
      let mood = "\u5E73\u9759\u5F85\u673A \u{1F43E}";
      if (this.privacyMode) mood = "\u9690\u79C1\u9632\u5077\u7AA5 \u{1F648}";
      else if (previewActive) {
        mood = this.peekVisualEdge === "left" ? "\u677E\u624B\u8D34\u5DE6\u8FB9\u5077\u770B \u{1F440}" : "\u677E\u624B\u8D34\u53F3\u8FB9\u5077\u770B \u{1F440}";
      } else if (this.dizzyAmount > 0.15) mood = "\u88AB\u6643\u6655\u5566 \u{1F635}\u200D\u{1F4AB}";
      else if (scruffActive) mood = "\u88AB\u62CE\u8D77\u540E\u9888\u76AE \u{1FAF3}";
      else if (this.peekAmount > 0.45) {
        mood = this.peekVisualEdge === "left" ? "\u5DE6\u4FA7\u8D34\u8FB9\u5077\u770B \u{1F440}" : "\u53F3\u4FA7\u8D34\u8FB9\u5077\u770B \u{1F440}";
      } else if (this.boopAmount > 0.15) mood = "\u6233\u9F3B\u5934\u6597\u9E21\u773C \u{1F927}";
      else if (this.isCross) mood = "\u751F\u6C14\u98DE\u673A\u8033 \u{1F4A2}";
      else if (this.tailGlanceAmount > 0.25) mood = "\u88AB\u6233\u5C3E\u5DF4\u8B66\u60D5 \u26A1";
      else if (this.chinAmount > 0.25) mood = "\u6320\u4E0B\u5DF4\u8D85\u4EAB\u53D7 \u{1F49B}";
      else if (this.sleepAmount > 0.5) mood = "\u6253\u778C\u7761 Zzz";
      else if (((_a = this.idleAct) == null ? void 0 : _a.kind) === "doze") mood = "\u70B9\u5934\u9493\u9C7C\u72AF\u56F0 \u{1F635}\u200D\u{1F4AB}";
      else if (((_b = this.idleAct) == null ? void 0 : _b.kind) === "yawn") mood = "\u6253\u54C8\u6B20 \u{1F971}";
      else if (((_c = this.idleAct) == null ? void 0 : _c.kind) === "stretch") mood = "\u4F38\u5927\u61D2\u8170 \u{1F431}";
      else if (((_d = this.idleAct) == null ? void 0 : _d.kind) === "groom") mood = "\u8214\u722A\u6D17\u8138 \u{1F43E}";
      else if (((_e = this.idleAct) == null ? void 0 : _e.kind) === "knead") mood = "\u952E\u76D8\u8E29\u5976 \u{1F35E}";
      else if (now < this.curiousUntil) mood = "\u597D\u5947\u5927\u5706\u77B3 \u2728";
      else if (this.squintAmount > 0.35) mood = "\u6478\u5934\u547C\u565C\u4E2D \u{1F49B}";
      return { mood, activeIdle: (_g = (_f = this.idleAct) == null ? void 0 : _f.kind) != null ? _g : null, peekEdge: this.peekEdge };
    }
    shouldUseTailForKey(spec, targetPoint, activelyMousing, prevAnyKeyAt, now) {
      if (this.tailKeyMode === "off") return false;
      if (this.tailKeyMode === "custom") {
        return this.tailKeyIdSet.has(spec.id);
      }
      if (this.tailKeyMode === "edge") {
        if (EDGE_PROTECTED_WASD_IDS.has(spec.id)) return false;
        const edgeThresholdX = this.keyboardLayout === "108" ? this.kbCenterX + this.kbWidth * 0.22 : this.keyboardLayout === "98" ? this.kbCenterX + this.kbWidth * 0.26 : this.kbCenterX + this.kbWidth * 0.34;
        return targetPoint.x >= edgeThresholdX;
      }
      let leftHeld = 0;
      let rightHeld = 0;
      let rightBusy = false;
      if (this.catBreed === "dafeiyu") {
        const busy = this.dafeiyu.getHandBusyState(now);
        leftHeld = busy.leftHeld;
        rightHeld = busy.rightHeld;
        rightBusy = busy.rightBusy;
      } else {
        for (const h of this.heldKeys.values()) {
          if (h.side === "left") leftHeld += 1;
          else rightHeld += 1;
        }
        rightBusy = rightHeld > 0 || this.rightPaw.mode === "poke" && now - this.rightPaw.lastActiveAt < 135;
      }
      const thirdHandBusy = activelyMousing && rightBusy || leftHeld > 0 && rightHeld > 0 || leftHeld + rightHeld >= 2;
      if (thirdHandBusy) return true;
      if ((spec.id === "enter" || spec.id === "np_ent") && (this.typingEnergy > 0.24 || now - prevAnyKeyAt < 450 && this.recentKeyTimes.length >= 2)) {
        return true;
      }
      return false;
    }
    syncLayoutPositions() {
      const isBigFish = this.catBreed === "dafeiyu";
      if (this.keyboardLayout === "108") {
        this.logicalW = 540;
        this.logicalH = 456;
        this.catCenterX = 278;
        this.catTopY = 66;
        this.catBaseY = 292;
        this.kbCenterX = 290;
        this.kbCenterY = 356;
        this.kbWidth = 398;
        this.kbHeight = 96;
        this.kbTiltRad = 2.4 * Math.PI / 180;
        this.mouseBaseX = isBigFish ? 54 : 46;
        this.mouseBaseY = isBigFish ? 332 : 342;
      } else if (this.keyboardLayout === "98") {
        this.logicalW = 480;
        this.logicalH = 450;
        this.catCenterX = 238;
        this.catTopY = 74;
        this.catBaseY = 300;
        this.kbCenterX = isBigFish ? 264 : 254;
        this.kbCenterY = 355;
        this.kbWidth = 342;
        this.kbHeight = 96;
        this.kbTiltRad = 2.8 * Math.PI / 180;
        this.mouseBaseX = isBigFish ? 62 : 50;
        this.mouseBaseY = isBigFish ? 328 : 338;
      } else {
        this.logicalW = 420;
        this.logicalH = 440;
        this.catCenterX = 196;
        this.catTopY = 82;
        this.catBaseY = 308;
        this.kbCenterX = isBigFish ? 234 : 214;
        this.kbCenterY = 353;
        this.kbWidth = 266;
        this.kbHeight = this.keyboardLayout === "macbook" ? 88 : 74;
        this.kbTiltRad = 3.4 * Math.PI / 180;
        this.mouseBaseX = isBigFish ? 72 : 54;
        this.mouseBaseY = isBigFish ? 322 : 334;
      }
      if (!this.mouseVisible && !this.tabletActive) {
        this.kbCenterX = this.logicalW * 0.5;
        this.catCenterX = isBigFish ? this.logicalW * 0.5 : this.logicalW * 0.5 - 6;
      } else if (this.pad.enabled && !this.tabletActive) {
        this.kbCenterX += 24;
        const x = this.padCenterX * this.deskWidthScale(this.padCenterY);
        const y = this.padCenterY;
        const c = Math.cos(this.kbTiltRad);
        const s = Math.sin(this.kbTiltRad);
        this.mouseBaseX = this.kbCenterX + c * x - s * y;
        this.mouseBaseY = this.kbCenterY + s * x + c * y;
      }
      this.peekTransform = this.computePeekTransform2D();
    }
    resolveAppearance(breedId, skin) {
      if (breedId === "dafeiyu") {
        return { breed: "dafeiyu", customSkin: null, species: "other" };
      }
      if ((breedId === "black" || breedId === "ragdoll") && (!skin || skin.builtin)) {
        return { breed: breedId, customSkin: null, species: "cat" };
      }
      if (skin) {
        const resolved = resolveCustomSkin(skin);
        return { breed: "black", customSkin: resolved, species: "cat" };
      }
      return { breed: "black", customSkin: null, species: "cat" };
    }
    setCatAppearance(breedId, skin) {
      if (breedId !== "dafeiyu" && this.catBreed === "dafeiyu") {
        this.dafeiyu.releaseSprites();
      }
      const resolved = this.resolveAppearance(breedId, skin);
      this.catBreed = resolved.breed;
      this.customSkin = resolved.customSkin;
      if (resolved.breed === "dafeiyu") {
        catAudio.setPurrIntensity(0);
        if (this.treatActive) {
          this.stopTreatMode();
        }
      }
      this.syncLayoutPositions();
      this.wakeAction();
    }
    setHeadphones(active) {
      const next = Boolean(active);
      if (next !== this.headphonesOn) {
        this.headphonesOn = next;
        if (next) {
          this.headsetSpring.v += 2.2;
        }
        this.wakeAction();
      }
    }
    setTabletActive(active) {
      const next = Boolean(active);
      if (next !== this.tabletActive) {
        this.tabletActive = next;
        if (!next) {
          this.tabletStrokes.length = 0;
          this.tabletWasDrawing = false;
        }
        this.wakeAction();
      }
    }
    setMouseVisible(visible) {
      const next = Boolean(visible);
      if (this.mouseVisible === next) return;
      this.mouseVisible = next;
      if (!next) {
        this.mouseLeftDown = false;
        this.mouseRightDown = false;
        this.mouseMiddleDown = false;
        this.mouseLeftPress = 0;
        this.mouseRightPress = 0;
        this.mouseMiddlePress = 0;
        this.mouseScrollFlash = 0;
        this.lastMouseMoveAt = -1e4;
        this.lastMouseClickAt = -1e4;
        this.mouseBadges.length = 0;
        if (this.leftPaw.mode === "mouse") {
          this.leftPaw.mode = "idle";
        }
      }
      this.syncLayoutPositions();
      this.wakeAction();
    }
    setGamepadActive(active) {
      const next = Boolean(active);
      if (next !== this.gamepadActive) {
        this.gamepadActive = next;
        if (!next) {
          this.gpTarget = { lx: 0, ly: 0, rx: 0, ry: 0, lt: 0, rt: 0, buttons: 0 };
          this.gpInputLive = false;
          this.gpLastButtons = 0;
          this.gpLastLtActive = false;
          this.gpLastRtActive = false;
          this.gpBounce = 0;
          this.gpTapL = 0;
          this.gpTapR = 0;
          this.gpTailWasActive = false;
          if (this.catTail.heldVks.size === 0) {
            this.catTail.active = false;
          }
        } else {
          this.squashSpring.kick(1.2);
        }
        this.wakeAction();
      }
    }
    onGamepadState(state) {
      if (this.fishing2dHook) return;
      const lx = Math.max(-1, Math.min(1, Number(state.lx) || 0));
      const ly = Math.max(-1, Math.min(1, Number(state.ly) || 0));
      const rx = Math.max(-1, Math.min(1, Number(state.rx) || 0));
      const ry = Math.max(-1, Math.min(1, Number(state.ry) || 0));
      const lt = Math.max(0, Math.min(1, Number(state.lt) || 0));
      const rt = Math.max(0, Math.min(1, Number(state.rt) || 0));
      const buttons = (Number(state.buttons) || 0) & 65535;
      this.gpTarget = { active: state.active, lx, ly, rx, ry, lt, rt, buttons };
      const hasInput = buttons !== 0 || Math.abs(lx) >= 0.04 || Math.abs(ly) >= 0.04 || Math.abs(rx) >= 0.04 || Math.abs(ry) >= 0.04 || lt >= 0.04 || rt >= 0.04;
      this.gpInputLive = hasInput;
      const newlyPressed = buttons & ~this.gpLastButtons;
      const ltNow = lt > 0.18;
      const rtNow = rt > 0.18;
      const ltNew = ltNow && !this.gpLastLtActive;
      const rtNew = rtNow && !this.gpLastRtActive;
      this.gpLastButtons = buttons;
      this.gpLastLtActive = ltNow;
      this.gpLastRtActive = rtNow;
      if ((newlyPressed & (GAMEPAD_BTN.A | GAMEPAD_BTN.B | GAMEPAD_BTN.X | GAMEPAD_BTN.Y | GAMEPAD_BTN.RB)) !== 0 || rtNew) {
        this.gpTapL = 1;
        this.gpBounce = Math.min(1, this.gpBounce + 0.55);
        this.leftPaw.impactSquash = Math.max(this.leftPaw.impactSquash, 0.72);
      }
      if ((newlyPressed & (GAMEPAD_BTN.UP | GAMEPAD_BTN.DOWN | GAMEPAD_BTN.LEFT | GAMEPAD_BTN.RIGHT | GAMEPAD_BTN.LB)) !== 0 || ltNew) {
        this.gpTapR = 1;
        this.gpBounce = Math.min(1, this.gpBounce + 0.55);
        this.rightPaw.impactSquash = Math.max(this.rightPaw.impactSquash, 0.72);
      }
      if (hasInput) {
        const now = performance.now();
        this.gpLastInputAt = now;
        this.wakeCat(now, "gentle");
        if (newlyPressed !== 0 || ltNew || rtNew) {
          this.squashSpring.kick(0.75);
        }
        this.wakeAction(now);
      }
    }
    setKeyboardConfig(layout, orientation, white = false) {
      this.whiteKeyboard = white && layout === "macbook";
      const nextLayout = normalizeKeyboardLayout(layout);
      const nextOrientation = orientation === "viewer" ? "viewer" : "cat";
      const layoutChanged = this.keyboardLayout !== nextLayout;
      this.keyboardLayout = nextLayout;
      this.keyboardOrientation = nextOrientation;
      this.syncLayoutPositions();
      if (layoutChanged) {
        for (const anim of this.keyAnims.values()) {
          anim.pressed = false;
          anim.pressAmount = 0;
        }
        this.heldKeys.clear();
        this.catTail.heldVks.clear();
        this.catTailHeldAt.clear();
        this.leftPaw.pos = { x: this.catCenterX - 18, y: this.catBaseY };
        this.leftPaw.target = { x: this.catCenterX - 18, y: this.catBaseY };
        this.rightPaw.pos = { x: this.catCenterX + 18, y: this.catBaseY };
        this.rightPaw.target = { x: this.catCenterX + 18, y: this.catBaseY };
      }
      this.wakeAction();
    }
    buildDaFeiYuLayout() {
      const mx = this.mouseBaseX + this.mouseOffsetX;
      const my = this.mouseBaseY + this.mouseOffsetY;
      const localBtnX = this.mouseLeftDown ? -6.5 : this.mouseRightDown ? 6.5 : 0;
      const localBtnY = -10.5;
      const ang = this.kbTiltRad + Math.PI;
      const c = Math.cos(ang);
      const s = Math.sin(ang);
      const padPoint = this.padWorldPoint();
      let cursorPt = null;
      if (this.hasPointerPosition) {
        const rawX = this.cursorRelX * this.logicalW;
        const rawY = this.cursorRelY * this.logicalH;
        if (this.peekAmount > 0.01) {
          const { tx, ty, rot, pivotX, pivotY } = this.peekTransform;
          const dx = rawX - (pivotX + tx);
          const dy = rawY - (pivotY + ty);
          const cos = Math.cos(-rot);
          const sin = Math.sin(-rot);
          cursorPt = {
            x: pivotX + dx * cos - dy * sin,
            y: pivotY + dx * sin + dy * cos
          };
        } else {
          cursorPt = { x: rawX, y: rawY };
        }
      }
      return {
        logicalW: this.logicalW,
        kbCenterX: this.kbCenterX,
        kbCenterY: this.kbCenterY,
        kbWidth: this.kbWidth,
        kbHeight: this.kbHeight,
        kbTiltRad: this.kbTiltRad,
        mouseBtnX: this.pad.enabled && !this.tabletActive ? padPoint.x : mx + localBtnX * c - localBtnY * s,
        mouseBtnY: this.pad.enabled && !this.tabletActive ? padPoint.y : my + localBtnX * s + localBtnY * c,
        cursor: cursorPt,
        mouseNX: this.lastMouseNX,
        mouseLeft: this.mouseVisible ? this.mouseLeftDown : false,
        mouseRight: this.mouseVisible ? this.mouseRightDown : false,
        mouseActiveAt: this.mouseVisible ? this.lastMouseMoveAt : -1e4,
        mouseClickAt: this.mouseVisible ? this.lastMouseClickAt : -1e4,
        petEnergy: this.petEnergy,
        privacyMode: this.privacyMode,
        privacyTypingAt: this.privacyTypingAt,
        is108: this.keyboardLayout === "108",
        keyboardLayout: this.keyboardLayout,
        peekAmount: Math.max(0, Math.min(1, this.peekAmount))
      };
    }
    setFpsCap(cap) {
      this.fpsCap = cap === 30 ? 30 : cap === 60 ? 60 : 0;
    }
    setEyeGazeMode(mode) {
      this.eyeGazeMode = mode === "window" ? "window" : "screen";
    }
    setScreenGazeAnchor(anchor) {
      var _a, _b;
      const next = anchor ? {
        x: Math.max(0, Math.min(1, Number.isFinite(anchor.x) ? anchor.x : 0.5)),
        y: Math.max(0, Math.min(1, Number.isFinite(anchor.y) ? anchor.y : 0.5))
      } : null;
      if (((_a = this.screenGazeAnchor) == null ? void 0 : _a.x) === (next == null ? void 0 : next.x) && ((_b = this.screenGazeAnchor) == null ? void 0 : _b.y) === (next == null ? void 0 : next.y)) {
        return;
      }
      this.screenGazeAnchor = next;
      const now = performance.now();
      this.lastCursorEyeAt = now;
      if (!this.asleep || this.sleepAmount <= 0.92) {
        this.wakeAmbient(now);
      }
    }
    resize() {
      const maxDpr = this.isMacDesktop ? 1.5 : 2;
      const dpr = Math.min(maxDpr, Math.max(window.devicePixelRatio || 1, 1));
      const parent = this.canvas.parentElement;
      const cssW = Math.max(
        1,
        this.embedded ? this.canvas.clientWidth || 420 : (parent == null ? void 0 : parent.clientWidth) || this.canvas.clientWidth || window.innerWidth
      );
      const cssH = Math.max(
        1,
        this.embedded ? this.canvas.clientHeight || 440 : (parent == null ? void 0 : parent.clientHeight) || this.canvas.clientHeight || window.innerHeight
      );
      const nextW = Math.round(cssW * dpr);
      const nextH = Math.round(cssH * dpr);
      if (this.canvas.width !== nextW || this.canvas.height !== nextH) {
        this.canvas.width = nextW;
        this.canvas.height = nextH;
      }
      this.wakeAction();
    }
    start() {
      this.running = true;
      this.hibernated = false;
      if (this.displaySleeping) return;
      if (this.rafId !== null || this.idleFrameTimer !== null) return;
      const now = performance.now();
      this.lastTime = now;
      this.lastActionAt = now;
      this.lastAmbientAt = now;
      this.deepSleepSinceMs = 0;
      this.lastRenderMs = 0;
      this.lastRenderPerfMs = 0;
      this.directRafPrevMs = 0;
      this.pacingTier = "action";
      this.rafId = requestAnimationFrame(this.renderFrame);
    }
    stop() {
      this.running = false;
      this.hibernated = false;
      if (this.rafId !== null) cancelAnimationFrame(this.rafId);
      if (this.idleFrameTimer !== null) window.clearTimeout(this.idleFrameTimer);
      this.rafId = null;
      this.idleFrameTimer = null;
      this.pacingTier = "action";
      this.deepSleepSinceMs = 0;
      this.directRafPrevMs = 0;
      this.lastRenderMs = 0;
      this.lastRenderPerfMs = 0;
    }
    setDisplaySleeping(sleeping) {
      const next = Boolean(sleeping);
      if (this.displaySleeping === next) return;
      this.displaySleeping = next;
      if (next) {
        if (this.rafId !== null) cancelAnimationFrame(this.rafId);
        if (this.idleFrameTimer !== null) window.clearTimeout(this.idleFrameTimer);
        this.rafId = null;
        this.idleFrameTimer = null;
        this.directRafPrevMs = 0;
      } else if (this.running && this.rafId === null && this.idleFrameTimer === null) {
        this.hibernated = false;
        this.lastTime = performance.now();
        this.lastRenderMs = 0;
        this.lastRenderPerfMs = 0;
        this.directRafPrevMs = 0;
        this.rafId = requestAnimationFrame(this.renderFrame);
      }
    }
    releaseCachedResources() {
      this.dafeiyu.releaseSprites();
      if (this.kbCacheCanvas) {
        this.kbCacheCanvas.width = 0;
        this.kbCacheCanvas.height = 0;
        this.kbCacheCanvas = null;
        this.kbCacheKey = "";
      }
      this.canvas.width = 0;
      this.canvas.height = 0;
    }
    setGameActive(active) {
      const next = Boolean(active);
      if (this.gameActive === next) return;
      this.gameActive = next;
      if (!next && this.idleFrameTimer !== null && this.pacingTier === "action") {
        window.clearTimeout(this.idleFrameTimer);
        this.idleFrameTimer = null;
        this.rafId = requestAnimationFrame(this.renderFrame);
      }
    }
    setCrownVisible(visible) {
      const next = Boolean(visible);
      if (next !== this.crownVisible) {
        this.crownVisible = next;
        this.wakeAction();
      }
    }
    setFishing2DHook(hook) {
      this.fishing2dHook = hook;
      this.fishing2dPose = null;
      if (hook) {
        this.petEnergy = 0;
        this.squintAmount = 0;
        this.chinScratchEnergy = 0;
        this.chinAmount = 0;
        this.treatBlissAmt = 0;
        this.isCross = false;
        this.crossAmount = 0;
        this.curiousAmount = 0;
        this.idleAct = null;
        this.asleep = false;
        this.sleepAmount = 0;
        this.heldKeys.clear();
        this.recentKeyTimes.length = 0;
        this.lastAnyKeyAt = -1e4;
        this.lastMouseMoveAt = -1e4;
        this.mouseLeftDown = false;
        this.mouseRightDown = false;
        this.mouseMiddleDown = false;
        this.bubbles = [];
        this.mouseBadges = [];
        this.typingEnergy = 0;
        this.typingHunch = 0;
        this.typingSway = 0;
        this.typingSwayVel = 0;
        this.strikeRock = 0;
        this.strikeRockVel = 0;
        this.bodyBob = 0;
        this.kbBounce = 0;
        this.spineLean = 0;
        this.leftPaw.mode = "idle";
        this.rightPaw.mode = "idle";
        this.resetPetStrokes();
        this.catTail.active = false;
        this.catTail.reach = 0;
        this.catTail.patAt = -1e4;
        this.catTail.tapAt = -1e4;
        this.catTail.heldVks.clear();
        this.catTailHeldAt.clear();
        this.lastActionAt = performance.now();
      }
      this.wakeAction();
    }
    getLogicalViewportTransform() {
      const t2 = this.getViewportTransform();
      const dpr = this.canvas.clientWidth > 0 ? this.canvas.width / this.canvas.clientWidth : 1;
      return { ...t2, dpr };
    }
    computePacingTier(now) {
      const wakeElapsed = now - this.wakeAt;
      const peekTransitioning = this.peekPreviewEdge !== "none" ? Math.abs(this.peekAmount - 0.9) > 0.02 || Math.abs(this.peekSpring.v) > 0.02 : this.peekAmount > 0.01 && this.peekAmount < 0.99 || Math.abs(this.peekSpring.v) > 0.02;
      const pawAnimating = this.leftPaw.idleWeight > 0.01 && this.leftPaw.idleWeight < 0.99 || this.rightPaw.idleWeight > 0.01 && this.rightPaw.idleWeight < 0.99 || this.leftPaw.curlWeight > 0.01 && this.leftPaw.curlWeight < 0.99 || this.rightPaw.curlWeight > 0.01 && this.rightPaw.curlWeight < 0.99 || this.leftPaw.smears.length > 0 || this.rightPaw.smears.length > 0 || Math.hypot(this.leftPaw.pos.x - this.leftPaw.target.x, this.leftPaw.pos.y - this.leftPaw.target.y) > 1.5 || Math.hypot(this.rightPaw.pos.x - this.rightPaw.target.x, this.rightPaw.pos.y - this.rightPaw.target.y) > 1.5;
      const hasActiveAction = now - this.lastActionAt < ACTION_RENDER_AFTER_MS || pawAnimating || this.heldKeys.size > 0 || this.catTail.heldVks.size > 0 || this.catTail.reach > 0.02 || this.mouseLeftDown || this.mouseRightDown || this.mouseMiddleDown || this.tabletStrokes.length > 0 || this.gamepadActive && (this.gpInputLive || now - this.gpLastInputAt < 1200) || this.bubbles.length > 0 || this.mouseBadges.length > 0 || this.petEnergy > 0.12 || this.isCross || this.crossAmount > 0.03 || now < this.curiousUntil || this.curiousAmount > 0.02 || this.isDragging || now < this.scruffDemoUntil || this.scruffAmount > 0.02 || this.dizzyAmount > 0.02 || this.boopAmount > 0.02 || this.chinAmount > 0.02 || this.tailRecoil > 0.02 || this.tailGlanceAmount > 0.02 || this.tailYowlAmount > 0.02 || this.treatActive || Boolean(this.fishing2dHook) || this.treatPopScale > 0.01 || this.treatBlissAmt > 0.01 || peekTransitioning || this.sleepAmount > 0.02 && this.sleepAmount < 0.98 || this.privacyClose > 0.01 && this.privacyClose < 0.99 || this.privacyMode && now - this.privacyTypingAt < 450 || wakeElapsed >= 0 && wakeElapsed < 650 || Math.abs(this.deskHopY) > 0.15 || Math.abs(this.headsetSpring.v) > 0.02 || Math.abs(this.headsetSpring.x - (this.headphonesOn ? 1 : 0)) > 0.01 || this.fxParticles.some((fx) => fx.kind !== "z");
      if (hasActiveAction) return "action";
      if (this.sleepAmount > 0.95) return "sleep";
      const hasAmbientMotion = now - this.lastAmbientAt < AMBIENT_RENDER_AFTER_MS || this.idleAct !== null || this.yawnAmount > 0.02 || this.stretchAmount > 0.02 || this.groomAmount > 0.02 || this.kneadAmount > 0.02 || Math.abs(this.dozeNod) > 0.02 || this.peekHover > 0.01 && this.peekHover < 0.99 || Math.abs(this.peekHoverSpring.v) > 0.02 || this.catBreed === "dafeiyu" && this.peekAmount > 0.01 && this.peekAmount < 0.99 || this.isBlinking || Math.abs(this.eyeXSpring.v) > 0.02 || Math.abs(this.eyeYSpring.v) > 0.02 || Math.abs(this.faceTurnSpring.v) > 0.05;
      if (hasAmbientMotion) return "ambient";
      return "idle";
    }
    getTargetIntervalMs(tier, eco30, now = performance.now()) {
      switch (tier) {
        case "action":
          return eco30 ? 33.33 : 16.67;
        case "ambient":
          return AMBIENT_FRAME_MS;
        case "idle":
          return IDLE_FRAME_MS;
        case "sleep": {
          const sleepDur = this.deepSleepSinceMs > 0 ? Math.max(0, now - this.deepSleepSinceMs) : 0;
          if (sleepDur >= DEEP_SLEEP_HIBERNATE_AFTER_MS) return DEEP_SLEEP_HIBERNATE_FRAME_MS;
          if (sleepDur >= DEEP_SLEEP_ECO_AFTER_MS) return DEEP_SLEEP_ECO_FRAME_MS;
          return DEEP_SLEEP_FRAME_MS;
        }
      }
    }
    scheduleNextFrame(tier, sleepMs) {
      this.rafId = null;
      this.pacingTier = tier;
      if (!this.running || this.displaySleeping) return;
      if (this.idleFrameTimer !== null) {
        window.clearTimeout(this.idleFrameTimer);
      }
      this.idleFrameTimer = window.setTimeout(() => {
        this.idleFrameTimer = null;
        if (!this.running || this.displaySleeping) return;
        this.rafId = requestAnimationFrame(this.renderFrame);
      }, sleepMs);
    }
    wakeAction(now = performance.now()) {
      this.lastActionAt = Math.max(this.lastActionAt, now);
      this.lastAmbientAt = Math.max(this.lastAmbientAt, now);
      this.deepSleepSinceMs = 0;
      if (this.hibernated) {
        this.hibernated = false;
        if (this.running && !this.displaySleeping && this.rafId === null && this.idleFrameTimer === null) {
          this.lastTime = now;
          this.lastRenderMs = 0;
          this.lastRenderPerfMs = 0;
          this.directRafPrevMs = 0;
          this.pacingTier = "action";
          this.rafId = requestAnimationFrame(this.renderFrame);
        }
        return;
      }
      if (this.idleFrameTimer === null || this.pacingTier === "action") return;
      window.clearTimeout(this.idleFrameTimer);
      this.idleFrameTimer = null;
      this.pacingTier = "action";
      if (this.running && !this.displaySleeping) {
        this.rafId = requestAnimationFrame(this.renderFrame);
      }
    }
    wakeAmbient(now = performance.now()) {
      this.lastAmbientAt = Math.max(this.lastAmbientAt, now);
      this.deepSleepSinceMs = 0;
      if (this.hibernated) {
        this.hibernated = false;
        if (this.running && !this.displaySleeping && this.rafId === null && this.idleFrameTimer === null) {
          this.lastTime = now;
          this.lastRenderMs = 0;
          this.lastRenderPerfMs = 0;
          this.directRafPrevMs = 0;
          this.pacingTier = "ambient";
          this.rafId = requestAnimationFrame(this.renderFrame);
        }
        return;
      }
      if (this.idleFrameTimer === null || this.pacingTier === "action" || this.pacingTier === "ambient") {
        return;
      }
      if (now - this.lastRenderPerfMs < AMBIENT_FRAME_MS - 6) return;
      window.clearTimeout(this.idleFrameTimer);
      this.idleFrameTimer = null;
      this.pacingTier = "ambient";
      if (this.running && !this.displaySleeping) {
        this.rafId = requestAnimationFrame(this.renderFrame);
      }
    }
    pokeAnnoy(amount, now) {
      if (this.catBreed === "dafeiyu" || this.privacyMode) return;
      this.annoy = Math.max(0, Math.min(1, this.annoy + amount));
      this.lastPokeAt = now;
    }
    wakeCat(now = performance.now(), mode = "gentle", highActivity = true) {
      const wasAsleep = this.asleep;
      const recentlyWoken = wasAsleep || this.sleepAmount >= 0.45 || now - this.wakeAt < 1200;
      if (highActivity || recentlyWoken) {
        this.wakeAction(now);
      } else {
        this.wakeAmbient(now);
      }
      if (wasAsleep) {
        this.wakeAt = now;
      }
      this.asleep = false;
      this.lastInputAt = now;
      this.idleAct = null;
      this.scruffDemoUntil = -1e4;
      this.yawnDoneThisIdle = false;
      this.dozeDoneThisIdle = false;
      this.nextIdleActAt = now + 4200 + Math.random() * 4200;
      if (mode === "abrupt" && recentlyWoken && this.catBreed !== "dafeiyu" && !this.privacyMode && this.petEnergy < 0.15 && !this.isCross) {
        this.isCross = true;
        this.crossSince = now;
        this.crossHuffDir = this.cursorRelX >= 0.5 ? -1 : 1;
        this.thumpPhase = 0;
        this.curiousUntil = -1e4;
        this.annoy = Math.max(this.annoy, 0.44);
        this.lastPokeAt = now - 1200;
        this.wakeAt = -1e4;
      }
    }
    recordPointerSpeed(nx, ny, now) {
      if (this.catBreed === "dafeiyu" || this.privacyMode) return;
      const gapMs = now - this.lastPointerSampleAt;
      if (this.lastPointerSampleX !== null && this.lastPointerSampleY !== null && gapMs > 0 && gapMs <= 140) {
        const dist = Math.hypot(nx - this.lastPointerSampleX, ny - this.lastPointerSampleY);
        if (dist > 15e-4 && dist < 0.45) {
          this.pointerSamples.push({ t: now, dist });
        }
      }
      this.lastPointerSampleX = nx;
      this.lastPointerSampleY = ny;
      this.lastPointerSampleAt = now;
    }
    /** Dedicated pointer-speed feed (e.g., full-window CSS-pixel/1440 space on web preview) for laser-pointer Curious mode. */
    onPointerSpeedSample(sx, sy) {
      const now = performance.now();
      this.recordPointerSpeed(sx, sy, now);
    }
    /** Interactive demo trigger: immediately shows laser-pointer curious big round pupils & perked ears! */
    triggerCuriousDemo(durationMs = 3500) {
      const now = performance.now();
      this.wakeCat(now, "gentle");
      this.wakeAt = -1e4;
      this.isCross = false;
      this.annoy = 0;
      this.curiousUntil = now + durationMs;
      this.curiousSpring.kick(2.4);
      this.earPerkSpring.kick(2.2);
    }
    /** Interactive demo trigger: immediately shows airplane ears + 3-beat grumpy tail desk-thump! */
    triggerCrossDemo() {
      const now = performance.now();
      if (this.catBreed === "dafeiyu") {
        this.wakeCat(now, "gentle");
        this.petEnergy = 0;
        this.squashSpring.kick(-1.5);
        this.dafeiyu.onPrivacyTyping();
        this.wakeAction(now);
        return;
      }
      this.wakeCat(now, "gentle");
      this.wakeAt = -1e4;
      this.curiousUntil = -1e4;
      this.idleAct = null;
      this.boopUntil = -1e4;
      this.boopAmount = 0;
      this.boopCrossEye = 0;
      this.dizzyUntil = -1e4;
      this.dizzyAmount = 0;
      this.petEnergy = 0;
      this.squintAmount = 0;
      this.chinScratchEnergy = 0;
      this.chinAmount = 0;
      this.resetPetStrokes();
      this.annoy = 1;
      this.lastPokeAt = now;
      this.isCross = true;
      this.crossSince = now;
      this.crossHuffDir = this.cursorRelX >= 0.5 ? -1 : 1;
      this.thumpPhase = 0;
      this.crossSpring.kick(2.6);
      this.earPerkSpring.kick(-1.8);
      this.wakeAction(now);
    }
    /** Interactive demo trigger: immediately curls into sleepy loaf with floating Zzz! */
    triggerSleepDemo() {
      const now = performance.now();
      this.wakeAction(now);
      this.isCross = false;
      this.annoy = 0;
      this.curiousUntil = -1e4;
      this.idleAct = null;
      this.asleep = true;
      this.lastInputAt = now - 9e4;
      this.nextZAt = now + 400;
    }
    /** AI Companion trigger: cozy happy squint + soft blush celebration (without requiring cursor hover). */
    triggerHappyDemo(durationMs = 2600) {
      const now = performance.now();
      this.wakeCat(now, "gentle");
      this.wakeAt = -1e4;
      this.isCross = false;
      this.annoy = 0;
      this.curiousUntil = -1e4;
      this.petEnergy = Math.max(this.petEnergy, Math.min(3.5, 0.8 + durationMs / 1e3));
    }
    /** AI Companion trigger: gently wakes up the cat from sleep and clears transient expressions. */
    triggerWakeDemo() {
      const now = performance.now();
      this.wakeCat(now, "gentle");
      this.wakeAt = -1e4;
      this.isCross = false;
      this.annoy = 0;
      this.curiousUntil = -1e4;
      this.idleAct = null;
      this.boopUntil = -1e4;
      this.boopAmount = 0;
      this.boopCrossEye = 0;
      this.dizzyUntil = -1e4;
      this.dizzyAmount = 0;
      this.petEnergy = 0;
      this.squintAmount = 0;
      this.chinScratchEnergy = 0;
      this.chinAmount = 0;
      this.tailYowlStartAt = -1e4;
      this.tailYowlAmount = 0;
      this.tailYowlWidth = 1;
      this.wakeAction(now);
    }
    /** AI Companion trigger: playful single tail pat on Enter/Space. */
    triggerTailPatDemo() {
      const vk = 13;
      this.onKeyDown(vk, false);
      window.setTimeout(() => this.onKeyUp(vk), 170);
    }
    startIdleVignette(kind, dur, side = Math.random() < 0.5 ? -1 : 1) {
      const now = performance.now();
      this.wakeCat(now, "gentle");
      this.wakeAt = -1e4;
      this.isCross = false;
      this.annoy = 0;
      this.curiousUntil = -1e4;
      this.boopUntil = -1e4;
      this.chinScratchEnergy = 0;
      this.dozeJoltFired = false;
      this.groomSparkleSpawned = false;
      this.kneadPhase = 0;
      this.idleAct = { kind, t0: now, dur, side };
      this.nextIdleActAt = now + dur + 3600 + Math.random() * 4e3;
      this.wakeAction(now);
    }
    /** Interactive demo trigger: pre-sleep nodding off ("点头钓鱼") with sudden wake-up jolt! */
    triggerDozeDemo() {
      this.startIdleVignette("doze", 3500);
    }
    /** Interactive demo trigger: big cozy feline yawn ("打哈欠") with round pink mouth & tongue! */
    triggerYawnDemo() {
      this.startIdleVignette("yawn", 2500);
    }
    /** Interactive demo trigger: big satisfying keyboard stretch ("伸懒腰")! */
    triggerStretchDemo() {
      this.startIdleVignette("stretch", 2700);
    }
    /** Interactive demo trigger: lick paw + wipe face & press ear ("舔爪洗脸")! */
    triggerGroomDemo() {
      this.startIdleVignette("groom", 3400);
    }
    /** Interactive demo trigger: rhythmic alternating paw kneading ("键盘踩奶")! */
    triggerKneadDemo() {
      this.startIdleVignette("knead", 4e3);
    }
    /** Custom interaction: ear rub -> curious perk + face wash + sparkles. */
    triggerEarRubDemo() {
      if (this.privacyMode || this.catBreed === "dafeiyu") return;
      this.triggerCuriousDemo(2200);
      this.earTwitchLeft = 1;
      this.earTwitchRight = 1;
      window.setTimeout(() => this.triggerGroomDemo(), 260);
      const head = this.spinePoint(0.2, 0);
      const now = performance.now();
      for (const s of [-1, 1]) {
        this.fxParticles.push({
          kind: "sparkle",
          x: head.x + s * 48,
          y: head.y - 38,
          vx: s * 12,
          vy: -30,
          size: 10,
          createdAt: now,
          lifetime: 760
        });
      }
      this.wakeAction(now);
    }
    /** Custom interaction: paw tap -> knead biscuits + soft landing sound. */
    triggerPawTapDemo() {
      if (this.privacyMode || this.catBreed === "dafeiyu") return;
      this.triggerKneadDemo();
      catAudio.playSoftLand();
    }
    /** Custom interaction: belly rub -> happy squint + hearts + gentle squish. */
    triggerBellyRubDemo() {
      if (this.privacyMode || this.catBreed === "dafeiyu") return;
      this.triggerHappyDemo(2400);
      this.squashSpring.kick(1.1);
      const torso = this.spinePoint(0.72, 0);
      const now = performance.now();
      this.fxParticles.push({
        kind: "heart",
        x: torso.x,
        y: torso.y + 8,
        vx: 0,
        vy: -36,
        size: 14,
        createdAt: now,
        lifetime: 1100
      });
      this.wakeAction(now);
    }
    /** Interactive demo trigger: lifted by the scruff with dangling swinging paws + bouncy landing! */
    triggerScruffDemo(durationMs = 2600) {
      const now = performance.now();
      this.wakeCat(now, "gentle");
      this.wakeAt = -1e4;
      this.isCross = false;
      this.annoy = 0;
      this.idleAct = null;
      this.curiousUntil = -1e4;
      this.scruffDemoUntil = now + durationMs;
      this.scruffSpring.kick(2.8);
      this.scruffSwingSpring.kick(4.2);
      this.wakeAction(now);
    }
    /** Interactive dizzy trigger: spinning spiral eyes + orbiting golden stars + wobbly head! */
    triggerDizzyDemo(durationMs = 3800) {
      if (this.catBreed === "dafeiyu" || this.privacyMode) return;
      const now = performance.now();
      this.wakeCat(now, "gentle");
      this.wakeAt = -1e4;
      this.isCross = false;
      this.annoy = 0;
      this.idleAct = null;
      this.curiousUntil = -1e4;
      this.boopUntil = -1e4;
      this.boopAmount = 0;
      this.boopCrossEye = 0;
      this.petEnergy = 0;
      this.squintAmount = 0;
      this.chinScratchEnergy = 0;
      this.chinAmount = 0;
      this.yawnAmount = 0;
      this.tailYowlStartAt = -1e4;
      this.tailYowlAmount = 0;
      this.tailYowlWidth = 1;
      this.stretchAmount = 0;
      this.groomAmount = 0;
      this.kneadAmount = 0;
      this.resetPetStrokes();
      this.dizzyUntil = Math.max(this.dizzyUntil, now + durationMs);
      this.headTiltSpring.kick((Math.random() < 0.5 ? -1 : 1) * 1.45);
      this.earTwitchLeft = 1;
      this.earTwitchRight = 1;
      if (now - this.lastDizzySfxAt > 2400) {
        this.lastDizzySfxAt = now;
        catAudio.playDizzy();
      }
      this.wakeAction(now);
    }
    /** Interactive demo trigger: nose boop -> adorable cross-eyed stare + tiny kitten sneeze! */
    triggerBoopDemo() {
      if (this.privacyMode) return;
      if (this.catBreed === "dafeiyu") {
        this.triggerHappyDemo(1200);
        this.squashSpring.kick(-1.3);
        return;
      }
      const now = performance.now();
      this.wakeCat(now, "gentle");
      this.wakeAt = -1e4;
      this.isCross = false;
      this.annoy = 0;
      this.idleAct = null;
      this.curiousUntil = -1e4;
      this.petEnergy = 0;
      this.squintAmount = 0;
      this.chinScratchEnergy = 0;
      this.chinAmount = 0;
      this.dizzyUntil = -1e4;
      this.dizzyAmount = 0;
      this.yawnAmount = 0;
      this.tailYowlStartAt = -1e4;
      this.tailYowlAmount = 0;
      this.tailYowlWidth = 1;
      this.stretchAmount = 0;
      this.groomAmount = 0;
      this.kneadAmount = 0;
      this.resetPetStrokes();
      this.boopStartAt = now;
      this.boopUntil = now + 1650;
      this.boopSneezeFired = false;
      this.squashSpring.kick(-1.5);
      this.headTiltSpring.kick((Math.random() < 0.5 ? -1 : 1) * 1.15);
      this.earTwitchLeft = 1;
      this.earTwitchRight = 1;
      catAudio.playBoopSneeze();
      this.wakeAction(now);
    }
    /** Interactive demo trigger: blissful chin scratch with lifted chin, hearts & warm deeper purr! */
    triggerChinScratchDemo(durationMs = 2800) {
      if (this.privacyMode) return;
      if (this.catBreed === "dafeiyu") {
        this.triggerHappyDemo(durationMs);
        return;
      }
      const now = performance.now();
      this.wakeCat(now, "gentle");
      this.wakeAt = -1e4;
      this.isCross = false;
      this.annoy = 0;
      this.idleAct = null;
      this.curiousUntil = -1e4;
      this.chinScratchEnergy = Math.max(this.chinScratchEnergy, Math.min(3.5, 0.9 + durationMs / 1100));
      this.nextHeartAt = Math.min(this.nextHeartAt, now + 80);
      this.wakeAction(now);
    }
    /** Interactive demo trigger: poke tail -> instant recoil tuck + suspicious side-eye (3x within 6s = grumpy!) */
    triggerTailPokeDemo() {
      var _a;
      if (this.catBreed === "dafeiyu" || this.privacyMode) return;
      const now = performance.now();
      this.wakeCat(now, "gentle");
      this.wakeAt = -1e4;
      this.idleAct = null;
      this.curiousUntil = -1e4;
      this.tailPokeTimes = this.tailPokeTimes.filter((t2) => now - t2 < 6e3);
      if (this.tailPokeTimes.length === 0 || this.tailRecoilSpring.x < 0.25) {
        this.tailLastPokePts = this.liveTailCurvePts.map((p) => ({ x: p.x, y: p.y }));
      }
      this.tailLastPokeAt = now;
      this.tailPokeTimes.push(now);
      this.tailRecoilSpring.kick(5.2);
      this.tailGlanceUntil = now + 1550;
      this.earTwitchRight = 1;
      this.squashSpring.kick(-0.9);
      const tip = (_a = this.liveTailCurvePts[this.liveTailCurvePts.length - 1]) != null ? _a : {
        x: this.catCenterX + 110,
        y: this.catBaseY - 40
      };
      this.fxParticles.push({
        kind: "sparkle",
        x: tip.x,
        y: tip.y - 8,
        vx: 14,
        vy: -26,
        size: 10,
        createdAt: now,
        lifetime: 420
      });
      if (this.tailPokeTimes.length >= 3) {
        this.tailPokeTimes = [];
        this.tailYowlStartAt = now;
        catAudio.playTailFlick(true, () => {
          const ts = performance.now();
          this.tailYowlStartAt = ts;
          this.wakeAction(ts);
        });
        this.triggerCrossDemo();
      } else {
        catAudio.playTailFlick(false);
      }
      this.wakeAction(now);
    }
    // ---- Flexible spine coordinate system (exact match to measured 0.3s -> 2.2s shear!) ----
    spinePoint(t2, breath) {
      const u = Math.max(0, Math.min(1, 1 - t2));
      const shearCurve = u * u * (3 - 2 * u);
      const leanAmp = this.keyboardLayout === "108" ? 76 : this.keyboardLayout === "98" ? 62 : 46;
      const scruffSwingX = this.scruffAmount * this.scruffSwing * 30 * Math.pow(Math.max(0, t2 - 0.14), 1.3);
      const peekCalm = 1 - Math.max(0, Math.min(1, this.peekAmount));
      const leanX = (this.spineLean * leanAmp + this.typingSway * 25 + this.strikeRock * 10) * shearCurve * peekCalm + scruffSwingX;
      const swayDipY = Math.abs(this.typingSway) * 4 * shearCurve;
      const sleepSinkY = this.sleepAmount * 16.5 * shearCurve;
      const squashDipY = this.squashSpring.x * 6.5 * shearCurve;
      const dozeDropY = this.dozeNod * 15.5 * shearCurve;
      const yawnLiftY = -(this.yawnAmount * 6.5 + this.tailYowlAmount * 3.8) * shearCurve;
      const chinLiftY = -this.chinAmount * 7.5 * shearCurve;
      const stretchCurveY = this.stretchAmount * (-9.5 * shearCurve + 8.5 * Math.sin(t2 * Math.PI));
      const scruffLiftY = Math.min(1, this.scruffAmount) * (-14 + (t2 - 0.18) * 16);
      const hunchY = (this.typingHunch * 13 + this.bodyBob * 3.2 + breath) * shearCurve + swayDipY + sleepSinkY + squashDipY + dozeDropY + yawnLiftY + chinLiftY + stretchCurveY + scruffLiftY;
      const leanDropY = Math.abs(this.spineLean) * 6 * shearCurve;
      return {
        x: this.catCenterX + leanX,
        y: this.catTopY + t2 * this.catHeight + hunchY + leanDropY
      };
    }
    getLiveShoulder(paw, breath) {
      const sp = this.spinePoint(paw.shoulderNormY, breath);
      return {
        x: sp.x + paw.shoulderHalfX,
        y: sp.y
      };
    }
    getLiveCurledPawPos(paw, breath) {
      const sp = this.spinePoint(0.84, breath);
      const bob = Math.sin(this.elapsed * 12 + (paw.side === "left" ? 0 : Math.PI)) * (1.5 + this.typingEnergy * 2);
      const xOff = paw.side === "left" ? -24 : 24;
      return {
        x: sp.x + xOff,
        y: sp.y + bob
      };
    }
    // ---- Input event handlers ----
    onKeyDown(vk, repeat, fromDirectClick = false) {
      var _a;
      if (this.fishing2dHook) return;
      if (this.privacyMode) {
        if (!repeat) this.onPrivacyTyping();
        return;
      }
      const now = performance.now();
      const spec = resolveKeyByVk(vk, this.keyboardLayout);
      if (!spec) return;
      if (fromDirectClick && !repeat) {
        this.lastMouseMoveAt = -1e4;
        this.mouseLeftDown = false;
      }
      this.wakeCat(now, repeat ? "gentle" : "abrupt");
      const anim = this.keyAnims.get(spec.id);
      if (anim) {
        anim.pressed = true;
        anim.pressAmount = 1;
        anim.lastHitAt = now;
      }
      if (repeat) {
        this.lastAnyKeyAt = now;
        const held = this.heldKeys.get(vk);
        if (held) held.at = now;
        if (this.catTail.heldVks.has(vk)) {
          this.catTailHeldAt.set(vk, now);
        }
        return;
      }
      const prevAnyKeyAt = this.lastAnyKeyAt;
      this.lastAnyKeyAt = now;
      this.recentKeyTimes.push(now);
      if (this.recentKeyTimes.length > 26) this.recentKeyTimes.shift();
      let burstCount = 0;
      for (let i = this.recentKeyTimes.length - 1; i >= 0; i--) {
        if (now - this.recentKeyTimes[i] <= 180) burstCount++;
        else break;
      }
      if (burstCount >= 4) {
        this.pokeAnnoy(0.32, now);
      }
      this.bodyBob = Math.min(1.15, this.bodyBob + 0.65);
      this.kbBounce = Math.min(1, this.kbBounce + 0.45);
      this.squashSpring.kick(1.85);
      const activelyMousing = this.mouseLeftDown || this.mouseRightDown || now - this.lastMouseMoveAt < 320;
      const rawKeyPt = this.getKeyWorldCenter(spec);
      this.nameTag2d.onTypingImpulse(rawKeyPt.x < this.kbCenterX ? -1 : 1);
      const useTail = this.shouldUseTailForKey(spec, rawKeyPt, activelyMousing, prevAnyKeyAt, now);
      if (this.catBreed === "dafeiyu") {
        const dafeiyuLayout = this.buildDaFeiYuLayout();
        const dafeiyuMouseBusy = dafeiyuLayout.mouseLeft || dafeiyuLayout.mouseRight || now - dafeiyuLayout.mouseActiveAt < 900;
        const dafeiyuUseTail = useTail || this.shouldUseTailForKey(spec, rawKeyPt, dafeiyuMouseBusy, prevAnyKeyAt, now);
        const pt = dafeiyuUseTail ? this.getTailTargetPoint(spec) : rawKeyPt;
        this.dafeiyu.onKeyDown(vk, pt, dafeiyuLayout, repeat, dafeiyuUseTail);
        if (this.showKeyBubbles) {
          const label = formatBubbleForVk(vk, spec, this.keyboardLayout);
          if (label) {
            this.spawnBubble(label, spec.id === "space", pt.x, now);
          }
        }
        return;
      }
      if (Math.random() < 0.16) {
        if (Math.random() < 0.5) this.earTwitchLeft = 1;
        else this.earTwitchRight = 1;
      }
      const layout = getKeyboardLayout(this.keyboardLayout);
      const isCatFacing = this.keyboardOrientation === "cat";
      const keyColCenter = spec.uStart + spec.uWidth * 0.5;
      const screenKeyCol = isCatFacing ? layout.totalUnits - keyColCenter : keyColCenter;
      const midCol = layout.totalUnits * 0.5;
      const keyBias = Math.max(-1, Math.min(1, (screenKeyCol - midCol) / (layout.totalUnits * 0.34)));
      this.lastKeyBias = keyBias;
      this.typingGroovePhase += 1.22;
      let targetPoint = rawKeyPt;
      let chosen;
      if (useTail) {
        const clampedTailPt = this.getTailTargetPoint(spec);
        if (!this.catTail.active && this.catTail.reach < 0.08) {
          const hipRight = this.spinePoint(0.84, 0);
          this.catTail.tipX = hipRight.x + 126;
          this.catTail.tipY = hipRight.y - 37;
        }
        this.catTail.active = true;
        this.catTail.heldVks.add(vk);
        this.catTailHeldAt.set(vk, now);
        this.catTail.targetX = clampedTailPt.x;
        this.catTail.targetY = clampedTailPt.y;
        const sinceLastPat = now - this.catTail.patAt;
        this.catTail.patAt = now;
        if (sinceLastPat >= TAIL_PAT_WINDUP_GAP_MS) this.catTail.tapAt = now;
        this.catTail.impactSquash = 1;
        const tailSideSign = clampedTailPt.x >= this.catCenterX ? 1 : -1;
        this.strikeRockVel += tailSideSign * (0.95 + this.typingEnergy * 0.65);
        this.squashSpring.kick(0.95);
        this.headTiltSpring.kick(tailSideSign * 0.32);
        if (!activelyMousing) {
          this.typingSwayVel += (keyBias * 1.15 + Math.cos(this.typingGroovePhase) * 0.75) * (0.85 + this.typingEnergy * 0.35);
        }
        if (this.showKeyBubbles) {
          const label = formatBubbleForVk(vk, spec, this.keyboardLayout);
          if (label) {
            this.spawnBubble(label, spec.id === "space", clampedTailPt.x, now);
          }
        }
        return;
      }
      const splitCol = this.keyboardLayout === "108" ? isCatFacing ? 12.2 : 8.4 : this.keyboardLayout === "98" ? isCatFacing ? 10.6 : 8 : 7.5;
      if (spec.id === "space") {
        if (activelyMousing) {
          chosen = this.rightPaw;
        } else {
          this.lastSpacePaw = this.lastSpacePaw === "left" ? "right" : "left";
          chosen = this.lastSpacePaw === "left" ? this.leftPaw : this.rightPaw;
        }
        const spaceU = isCatFacing ? chosen.side === "left" ? spec.uStart + spec.uWidth * 0.68 : spec.uStart + spec.uWidth * 0.32 : chosen.side === "left" ? spec.uStart + spec.uWidth * 0.32 : spec.uStart + spec.uWidth * 0.68;
        const rY = (_a = spec.rowY) != null ? _a : spec.row;
        targetPoint = this.projectKeyboardPoint(spaceU, rY + 0.5);
      } else if (activelyMousing) {
        chosen = this.rightPaw;
      } else if (screenKeyCol < splitCol) {
        chosen = this.leftPaw;
      } else {
        chosen = this.rightPaw;
      }
      const sideSign = chosen.side === "left" ? -1 : 1;
      this.strikeRockVel += sideSign * (1.75 + this.typingEnergy * 1.25);
      this.headTiltSpring.kick(sideSign * 0.42);
      if (!activelyMousing) {
        this.typingSwayVel += (keyBias * 2.1 + Math.cos(this.typingGroovePhase) * 1.65) * (0.9 + this.typingEnergy * 0.45);
      }
      const prevShoulder = this.getLiveShoulder(chosen, 0);
      if (chosen.mode === "poke" && Math.hypot(targetPoint.x - chosen.pos.x, targetPoint.y - chosen.pos.y) > 22) {
        chosen.smears.push({
          sx: prevShoulder.x,
          sy: prevShoulder.y,
          px: chosen.pos.x,
          py: chosen.pos.y,
          alpha: 0.28
        });
        if (chosen.smears.length > 3) chosen.smears.shift();
      }
      if (chosen.mode === "curled" || chosen.mode === "idle") {
        const startPt = this.getLiveCurledPawPos(chosen, 0);
        chosen.pos = { x: startPt.x, y: startPt.y };
        chosen.vel = { x: 0, y: 0 };
      }
      const clampedTarget = this.clampToKeyboardSurface(targetPoint);
      chosen.mode = "poke";
      chosen.target = clampedTarget;
      chosen.pokeTime = 0;
      chosen.impactSquash = 0.85;
      chosen.lastActiveAt = now;
      this.heldKeys.set(vk, {
        side: chosen.side,
        specId: spec.id,
        x: clampedTarget.x,
        y: clampedTarget.y,
        at: now
      });
      const other = chosen.side === "left" ? this.rightPaw : this.leftPaw;
      if (other.mode === "idle" && !activelyMousing) {
        other.mode = "curled";
        other.lastActiveAt = now;
      }
      if (this.showKeyBubbles) {
        const label = formatBubbleForVk(vk, spec, this.keyboardLayout);
        if (label) {
          this.spawnBubble(label, spec.id === "space", targetPoint.x, now);
        }
      }
    }
    onKeyUp(vk) {
      if (this.fishing2dHook) return;
      this.dafeiyu.onKeyUp(vk);
      this.heldKeys.delete(vk);
      if (this.catTail.heldVks.has(vk)) {
        this.catTail.heldVks.delete(vk);
        this.catTailHeldAt.delete(vk);
        if (this.catTail.heldVks.size === 0) {
          this.catTail.releaseAt = performance.now();
        }
      }
      if (this.privacyMode) return;
      const spec = resolveKeyByVk(vk, this.keyboardLayout);
      if (!spec) return;
      this.wakeAction();
      let stillHeldSameSpec = false;
      for (const h of this.heldKeys.values()) {
        if (h.specId === spec.id) {
          stillHeldSameSpec = true;
          break;
        }
      }
      if (!stillHeldSameSpec) {
        const anim = this.keyAnims.get(spec.id);
        if (anim) anim.pressed = false;
      }
    }
    onGlobalMouseMove(nx, ny) {
      if (this.fishing2dHook) return;
      const now = performance.now();
      const moveDelta = Math.hypot(nx - this.lastMouseNX, ny - this.lastMouseNY);
      if (!this.embedded) {
        this.hasGlobalScreenCursor = true;
      }
      const jitterThreshold = this.asleep || this.sleepAmount > 0.35 ? 6e-3 : 28e-4;
      if (moveDelta < jitterThreshold) {
        return;
      }
      this.lastMouseNX = nx;
      this.lastMouseNY = ny;
      this.lastCursorEyeAt = now;
      if (!this.mouseVisible && !this.tabletActive) {
        if (!(this.asleep && this.sleepAmount > 0.92)) {
          this.wakeAmbient(now);
        }
        return;
      }
      const typingNow = now - this.lastAnyKeyAt < 500 || this.heldKeys.size > 0;
      if (typingNow && moveDelta < 0.015) {
        return;
      }
      this.wakeCat(now, "abrupt", false);
      if (!this.embedded) {
        this.recordPointerSpeed(nx, ny, now);
      }
      if (this.pad.enabled && !this.tabletActive) {
        this.pad.onPointerMove(nx, ny, now);
      }
      this.mouseTargetOffsetX = (nx - 0.5) * (this.catBreed === "dafeiyu" ? 14 : 20);
      this.mouseTargetOffsetY = (ny - 0.5) * (this.catBreed === "dafeiyu" ? 11 : 18);
      this.tabletTargetPenX = (Math.max(0, Math.min(1, nx)) - 0.5) * 2;
      this.tabletTargetPenY = (Math.max(0, Math.min(1, ny)) - 0.5) * 2;
      this.lastMouseMoveAt = now;
      this.leftPaw.mode = "mouse";
      this.leftPaw.lastActiveAt = now;
    }
    getMouseButtonColors() {
      const primary = this.customSkin ? this.customSkin.accentColor : this.catBreed === "dafeiyu" ? "#5cc8ff" : this.catBreed === "ragdoll" ? "#7ac7ff" : "#d4f044";
      const scroll = this.customSkin ? this.customSkin.accentSideColor : this.catBreed === "dafeiyu" ? "#2563eb" : this.catBreed === "ragdoll" ? "#4690d8" : "#92ba12";
      const isWarmAccent = /^#(f[a-f0-9][89a-c]|ff[789a-c]|e[89a-f][789a])/i.test(primary);
      const rightColor = isWarmAccent ? "#58c7ff" : "#ff7b3b";
      return { left: primary, right: rightColor, middle: scroll };
    }
    spawnMouseBadge(button, now) {
      if (this.pad.enabled && !this.tabletActive) return;
      if (!this.showKeyBubbles) return;
      const colors = this.getMouseButtonColors();
      const label = button === "left" ? "LMB" : button === "right" ? "RMB" : "MMB";
      const color = button === "left" ? colors.left : button === "right" ? colors.right : colors.middle;
      const mx = this.mouseBaseX + this.mouseOffsetX;
      const my = this.mouseBaseY + this.mouseOffsetY;
      const sideShift = button === "left" ? 10 : button === "right" ? -10 : 0;
      if (this.mouseBadges.length >= 2) {
        this.mouseBadges.shift();
      }
      this.mouseBadges.push({
        id: this.nextBubbleId++,
        label,
        color,
        x: Math.max(24, mx + sideShift),
        y: my - 30,
        createdAt: now,
        lifetime: 560
      });
    }
    onMouseDown(button, point) {
      if (this.fishing2dHook) return;
      if (!this.mouseVisible && !this.tabletActive) return;
      if (this.pad.enabled && !this.tabletActive) this.pad.press(point);
      const now = performance.now();
      this.wakeCat(now, "abrupt");
      this.squashSpring.kick(1.2);
      if (button === "left") {
        this.mouseLeftDown = true;
        this.mouseDownAt.left = now;
        this.mouseLeftPress = 1;
        this.spawnMouseBadge("left", now);
      } else if (button === "right") {
        this.mouseRightDown = true;
        this.mouseDownAt.right = now;
        this.mouseRightPress = 1;
        this.spawnMouseBadge("right", now);
      } else if (button === "middle") {
        this.mouseMiddleDown = true;
        this.mouseDownAt.middle = now;
        this.mouseMiddlePress = 1;
        this.spawnMouseBadge("middle", now);
      }
      this.lastMouseMoveAt = now;
      this.lastMouseClickAt = now;
      this.dafeiyu.resetLeftHandForMouse();
      this.dafeiyu.onMouseAction(now);
      this.leftPaw.mode = "mouse";
      this.leftPaw.impactSquash = 0.72;
      this.leftPaw.lastActiveAt = now;
    }
    onMouseUp(button) {
      if (this.fishing2dHook) return;
      if (!this.mouseVisible && !this.tabletActive) return;
      this.wakeAction();
      if (button === "left") {
        this.mouseLeftDown = false;
        this.mouseDownAt.left = 0;
      } else if (button === "right") {
        this.mouseRightDown = false;
        this.mouseDownAt.right = 0;
      } else if (button === "middle") {
        this.mouseMiddleDown = false;
        this.mouseDownAt.middle = 0;
      }
    }
    onMouseWheel(delta = 0) {
      if (this.fishing2dHook) return;
      if (!this.mouseVisible && !this.tabletActive) return;
      const now = performance.now();
      if (this.pad.enabled && !this.tabletActive && delta !== 0) {
        this.pad.onScroll(delta, now);
      }
      this.wakeCat(now, "abrupt");
      this.mouseScrollFlash = 1;
      this.lastMouseMoveAt = now;
      this.lastMouseClickAt = now;
      this.dafeiyu.resetLeftHandForMouse();
      this.dafeiyu.onMouseAction(now);
      this.leftPaw.mode = "mouse";
      this.leftPaw.lastActiveAt = now;
    }
    resetPetStrokes() {
      this.lastPetCursorX = null;
      this.lastPetCursorY = null;
      this.petAnchorX = null;
      this.petAnchorY = null;
      this.petStrokeDirX = 0;
      this.petStrokeDirY = 0;
      this.petStrokeTravel = 0;
      this.petReverseTravel = 0;
      this.petStrokeCount = 0;
    }
    isCursorNearDafeiyuPeekHead(relX, relY) {
      if (this.catBreed !== "dafeiyu" || this.peekAmount <= 0.35) return false;
      const { tx, ty, rot, pivotX, pivotY } = this.peekTransform;
      if (this.embedded) {
        const lx2 = relX * this.logicalW;
        const ly2 = relY * this.logicalH;
        if (this.hitTestCatZoneLogical(lx2, ly2) !== "head") return false;
        const { offsetX, offsetY, uniformScale } = this.getViewportTransform();
        const s = Math.max(1e-3, uniformScale);
        const leftEdge = -offsetX / s;
        const rightEdge = (this.canvas.width - offsetX) / s;
        const topEdge = -offsetY / s;
        const bottomEdge = (this.canvas.height - offsetY) / s;
        const dx2 = lx2 - pivotX;
        const dy2 = ly2 - pivotY;
        const cos2 = Math.cos(rot);
        const sin2 = Math.sin(rot);
        const vx = pivotX + tx + dx2 * cos2 - dy2 * sin2;
        const vy = pivotY + ty + dx2 * sin2 + dy2 * cos2;
        return vx >= leftEdge && vx <= rightEdge && vy >= topEdge && vy <= bottomEdge;
      }
      if (relX < 0 || relX > 1 || relY < 0 || relY > 1) return false;
      const rawX = relX * this.logicalW;
      const rawY = relY * this.logicalH;
      const dx = rawX - (pivotX + tx);
      const dy = rawY - (pivotY + ty);
      const cos = Math.cos(-rot);
      const sin = Math.sin(-rot);
      const lx = pivotX + dx * cos - dy * sin;
      const ly = pivotY + dx * sin + dy * cos;
      return this.hitTestCatZoneLogical(lx, ly) === "head";
    }
    onWindowCursor(relX, relY, overCat, input = "pointer") {
      var _a, _b;
      if (this.fishing2dHook) return;
      const now = performance.now();
      const cursorDelta = Math.hypot(relX - this.cursorRelX, relY - this.cursorRelY);
      const hasPointerPosition = input === "pointer";
      const effectiveOverCat = overCat || hasPointerPosition && this.isCursorNearDafeiyuPeekHead(relX, relY);
      if (relX !== this.cursorRelX || relY !== this.cursorRelY || effectiveOverCat !== this.cursorOverCat || hasPointerPosition !== this.hasPointerPosition) {
        if (!(this.asleep && this.sleepAmount > 0.92 && !effectiveOverCat)) {
          this.wakeAmbient(now);
        }
        if (cursorDelta > 15e-4) {
          this.lastCursorEyeAt = now;
        }
      }
      this.hasPointerPosition = hasPointerPosition;
      this.cursorRelX = relX;
      this.cursorRelY = relY;
      this.cursorOverCat = effectiveOverCat;
      if (effectiveOverCat && !this.treatActive && !this.mouseLeftDown && !this.mouseRightDown && now >= this.boopUntil) {
        const now2 = performance.now();
        const px = relX * this.logicalW;
        const py = relY * this.logicalH;
        if (this.lastPetCursorX !== null && this.lastPetCursorY !== null) {
          const dx = px - this.lastPetCursorX;
          const dy = py - this.lastPetCursorY;
          const dist = Math.hypot(dx, dy);
          if (dist > 1.5 && dist < 80) {
            this.lastPetMoveAt = now2;
            const MIN_STROKE_PX = 14;
            const REQUIRED_STROKES = 2;
            if (this.petAnchorX === null || this.petAnchorY === null) {
              this.petAnchorX = this.lastPetCursorX;
              this.petAnchorY = this.lastPetCursorY;
            }
            if (this.petStrokeDirX === 0 && this.petStrokeDirY === 0) {
              const vx = px - this.petAnchorX;
              const vy = py - this.petAnchorY;
              const segLen = Math.hypot(vx, vy);
              if (segLen >= MIN_STROKE_PX) {
                this.petStrokeDirX = vx / segLen;
                this.petStrokeDirY = vy / segLen;
                this.petStrokeTravel = segLen;
                this.petReverseTravel = 0;
              }
            } else {
              const ux = dx / dist;
              const uy = dy / dist;
              const dot = ux * this.petStrokeDirX + uy * this.petStrokeDirY;
              if (dot >= 0.35) {
                this.petStrokeTravel += dist;
                this.petReverseTravel = Math.max(0, this.petReverseTravel - dist * 0.5);
              } else {
                this.petReverseTravel += dist;
                if (this.petStrokeTravel >= MIN_STROKE_PX && this.petReverseTravel >= MIN_STROKE_PX) {
                  this.petStrokeCount += 1;
                  this.petStrokeDirX = ux;
                  this.petStrokeDirY = uy;
                  this.petStrokeTravel = this.petReverseTravel;
                  this.petReverseTravel = 0;
                  this.petAnchorX = this.lastPetCursorX;
                  this.petAnchorY = this.lastPetCursorY;
                }
              }
            }
            if (this.petStrokeCount >= REQUIRED_STROKES) {
              const zone = this.hitTestCatZoneLogical(px, py);
              if (zone === "chin") {
                this.chinScratchEnergy = Math.min(1.4, this.chinScratchEnergy + dist * 0.018);
                this.nextHeartAt = Math.min(this.nextHeartAt, now2 + 180);
                (_a = this.onInteractionSync) == null ? void 0 : _a.call(this, { kind: "pet", zone: "chin" });
              } else {
                this.petEnergy = Math.min(1, this.petEnergy + dist * 0.015);
                if (this.petEnergy > 0.55) {
                  this.hadHeartyPet = true;
                }
                (_b = this.onInteractionSync) == null ? void 0 : _b.call(this, { kind: "pet", zone: "head" });
              }
              this.wakeCat(now2, "gentle");
              this.wakeAt = -1e4;
              this.isCross = false;
              this.annoy = 0;
            }
          }
        } else {
          this.petAnchorX = px;
          this.petAnchorY = py;
        }
        this.lastPetCursorX = px;
        this.lastPetCursorY = py;
      } else {
        this.resetPetStrokes();
      }
    }
    // ---- Keyboard projection ----
    projectKeyboardPoint(uCol, rowPos) {
      const layout = getKeyboardLayout(this.keyboardLayout);
      const isCatFacing = this.keyboardOrientation === "cat";
      const screenU = isCatFacing ? layout.totalUnits - uCol : uCol;
      const screenRow = isCatFacing ? layout.totalRows - rowPos : rowPos;
      const padX = 7;
      const padY = 6;
      const innerW = this.kbWidth - padX * 2;
      const innerH = this.kbHeight - padY * 2;
      const localX = -innerW / 2 + screenU / layout.totalUnits * innerW;
      const localY = -innerH / 2 + screenRow / layout.totalRows * innerH;
      const depthFactor = 0.94 + screenRow / layout.totalRows * 0.09;
      const px = localX * depthFactor;
      const py = localY;
      const cos = Math.cos(this.kbTiltRad);
      const sin = Math.sin(this.kbTiltRad);
      return {
        x: this.kbCenterX + px * cos - py * sin,
        y: this.kbCenterY + px * sin + py * cos
      };
    }
    getKeyWorldCenter(spec) {
      var _a, _b;
      const layout = getKeyboardLayout(this.keyboardLayout);
      const isCatFacing = this.keyboardOrientation === "cat";
      const uClamped = Math.max(0.65, Math.min(layout.totalUnits - 0.65, spec.uStart + spec.uWidth * 0.5));
      const rY = (_a = spec.rowY) != null ? _a : spec.row;
      const rSpan = (_b = spec.rowSpan) != null ? _b : 1;
      let rowPos = rY + rSpan * 0.5;
      if (isCatFacing && rY <= 0.1) {
        rowPos = rY + 0.68;
      } else if (!isCatFacing && rY + rSpan >= layout.totalRows - 0.1) {
        rowPos = rY + rSpan - (rSpan < 1 ? rSpan / 2 : 0.68);
      }
      return this.projectKeyboardPoint(uClamped, rowPos);
    }
    clampToKeyboardSurface(pt) {
      const dx = pt.x - this.kbCenterX;
      const dy = pt.y - this.kbCenterY;
      const cos = Math.cos(-this.kbTiltRad);
      const sin = Math.sin(-this.kbTiltRad);
      const lx = dx * cos - dy * sin;
      const ly = dx * sin + dy * cos;
      const maxX = this.kbWidth * 0.5 - 15;
      const minY = -this.kbHeight * 0.5 + 8;
      const maxY = this.kbHeight * 0.5 - 14;
      const cx = Math.max(-maxX, Math.min(maxX, lx));
      const cy = Math.max(minY, Math.min(maxY, ly));
      const rcos = Math.cos(this.kbTiltRad);
      const rsin = Math.sin(this.kbTiltRad);
      return {
        x: this.kbCenterX + cx * rcos - cy * rsin,
        y: this.kbCenterY + cx * rsin + cy * rcos
      };
    }
    spawnBubble(label, isSpace, keyX, now) {
      if (this.bubbles.length >= 6) {
        this.bubbles.shift();
      }
      const minX = this.keyboardLayout === "108" ? 145 : this.keyboardLayout === "98" ? 136 : 125;
      const maxX = this.logicalW - 105;
      const baseX = Math.max(minX, Math.min(maxX, keyX * 0.45 + this.kbCenterX * 0.55));
      const staggerY = 258 + (this.nextBubbleId % 3 - 1) * 10 + (Math.random() - 0.5) * 6;
      this.bubbles.push({
        id: this.nextBubbleId++,
        label,
        isSpace,
        x: baseX,
        targetX: baseX,
        y: 292,
        targetY: staggerY,
        rot: (Math.random() - 0.5) * 4.5 * Math.PI / 180,
        createdAt: now,
        lifetime: 940
      });
      this.layoutBubbles();
    }
    layoutBubbles() {
      const count = this.bubbles.length;
      if (count === 0) return;
      const widths = this.bubbles.map((b) => b.isSpace ? 40 : Math.max(25, b.label.length * 7.5 + 14));
      const gap = 3.5;
      const totalW = widths.reduce((a, b) => a + b, 0) + gap * (count - 1);
      const anchor = this.kbCenterX + 12;
      const leftBound = this.keyboardLayout === "108" ? 140 : this.keyboardLayout === "98" ? 133 : 126;
      const rightBound = this.logicalW - 82;
      let cursor = Math.max(leftBound, Math.min(rightBound - totalW, anchor - totalW * 0.5));
      for (let i = 0; i < count; i++) {
        const w = widths[i];
        this.bubbles[i].targetX = cursor + w * 0.5;
        cursor += w + gap;
      }
    }
    // ---- Simulation update ----
    update(dt, now) {
      var _a, _b, _c, _d, _e, _f;
      this.elapsed += dt;
      const MOUSE_STUCK_FALLBACK_MS = 1e4;
      const lastMouseActivity = Math.max(this.lastMouseMoveAt, this.lastMouseClickAt);
      if (this.mouseLeftDown && now - Math.max(lastMouseActivity, this.mouseDownAt.left) > MOUSE_STUCK_FALLBACK_MS) {
        this.mouseLeftDown = false;
        this.mouseDownAt.left = 0;
      }
      if (this.mouseRightDown && now - Math.max(lastMouseActivity, this.mouseDownAt.right) > MOUSE_STUCK_FALLBACK_MS) {
        this.mouseRightDown = false;
        this.mouseDownAt.right = 0;
      }
      if (this.mouseMiddleDown && now - Math.max(lastMouseActivity, this.mouseDownAt.middle) > MOUSE_STUCK_FALLBACK_MS) {
        this.mouseMiddleDown = false;
        this.mouseDownAt.middle = 0;
      }
      const KEY_HOLD_STALE_MS = 15e3;
      for (const [vk, held] of this.heldKeys) {
        if (now - held.at > KEY_HOLD_STALE_MS) {
          this.heldKeys.delete(vk);
          const anim = this.keyAnims.get(held.specId);
          if (anim) anim.pressed = false;
        }
      }
      for (const [vk, heldAt] of this.catTailHeldAt) {
        if (now - heldAt > KEY_HOLD_STALE_MS) {
          this.catTailHeldAt.delete(vk);
          this.catTail.heldVks.delete(vk);
          if (this.catTail.heldVks.size === 0) {
            this.catTail.releaseAt = now;
          }
        }
      }
      if (this.petStrokeCount > 0 && now - this.lastPetMoveAt > 2200) {
        this.resetPetStrokes();
      }
      const mLerp = 1 - Math.exp(-28 * dt);
      this.mouseOffsetX += (this.mouseTargetOffsetX - this.mouseOffsetX) * mLerp;
      this.mouseOffsetY += (this.mouseTargetOffsetY - this.mouseOffsetY) * mLerp;
      if (!this.mouseLeftDown && this.mouseLeftPress > 0) {
        this.mouseLeftPress = Math.max(0, this.mouseLeftPress - dt * 5.8);
      }
      if (!this.mouseRightDown && this.mouseRightPress > 0) {
        this.mouseRightPress = Math.max(0, this.mouseRightPress - dt * 5.8);
      }
      if (!this.mouseMiddleDown && this.mouseMiddlePress > 0) {
        this.mouseMiddlePress = Math.max(0, this.mouseMiddlePress - dt * 5.8);
      }
      this.mouseScrollFlash = Math.max(0, this.mouseScrollFlash - dt * 4.5);
      this.mouseBadges = this.mouseBadges.filter((b) => now - b.createdAt < b.lifetime);
      while (this.recentKeyTimes.length > 0 && now - this.recentKeyTimes[0] > 950) {
        this.recentKeyTimes.shift();
      }
      const fishing2dLocked = Boolean(this.fishing2dHook && !this.privacyMode && !this.treatActive);
      if (fishing2dLocked) {
        this.recentKeyTimes.length = 0;
        this.heldKeys.clear();
        this.catTail.active = false;
        this.catTail.reach = 0;
        this.catTail.heldVks.clear();
        this.catTailHeldAt.clear();
        this.bubbles.length = 0;
        this.mouseBadges.length = 0;
        this.leftPaw.mode = "idle";
        this.rightPaw.mode = "idle";
      }
      const targetTypingEnergy = fishing2dLocked ? 0 : Math.min(1, this.recentKeyTimes.length / 7);
      this.typingEnergy += (targetTypingEnergy - this.typingEnergy) * (1 - Math.exp(-9 * dt));
      const isTypingRecently = !fishing2dLocked && (now - this.lastAnyKeyAt < 650 || this.heldKeys.size > 0 || this.catTail.heldVks.size > 0);
      const isCatMode = this.catBreed !== "dafeiyu";
      const previewWanted = this.peekPreviewEdge !== "none";
      const scruffWanted = isCatMode && !this.privacyMode && !previewWanted && (this.isDragging || now < this.scruffDemoUntil);
      const peekWanted = previewWanted || this.peekEdge !== "none" && !scruffWanted;
      const peekGoal = previewWanted ? 0.9 : peekWanted ? 1 : 0;
      this.peekAmount = Math.max(0, Math.min(1.06, this.peekSpring.step(peekGoal, dt)));
      const peekClamped = Math.min(1, this.peekAmount);
      const peekHoverWanted = peekWanted && !this.privacyMode && this.cursorOverCat || previewWanted ? 1 : 0;
      this.peekHover = Math.max(0, Math.min(1, this.peekHoverSpring.step(peekHoverWanted, dt)));
      this.peekTransform = this.computePeekTransform2D();
      const wasScruffDemo = !this.isDragging && this.scruffDemoUntil > 0 && now >= this.scruffDemoUntil;
      if (wasScruffDemo) {
        this.scruffDemoUntil = -1e4;
        if (this.scruffAmount > 0.25) {
          this.onScruffLand(now);
        }
      }
      this.scruffAmount = Math.max(0, Math.min(1.12, this.scruffSpring.step(scruffWanted ? 1 : 0, dt)));
      const scruffClamped = Math.min(1, this.scruffAmount);
      const scruffTargetSwing = scruffWanted ? Math.max(-2, Math.min(2, -this.scruffDragVelX * 1.05 + Math.sin(this.elapsed * 3.9) * (now < this.scruffDemoUntil ? 1.05 : 0.44))) : 0;
      this.scruffSwing = Math.max(-2.2, Math.min(2.2, this.scruffSwingSpring.step(scruffTargetSwing, dt)));
      this.scruffDragVelX *= Math.exp(-5.5 * dt);
      const dizzyActive = isCatMode && !this.privacyMode && now < this.dizzyUntil;
      this.dizzyAmount += ((dizzyActive ? 1 : 0) - this.dizzyAmount) * (1 - Math.exp(-(dizzyActive ? 14 : 5.5) * dt));
      if (this.dizzyAmount < 4e-3 && !dizzyActive) this.dizzyAmount = 0;
      if (this.dizzyAmount > 4e-3) {
        this.dizzyPhase = (this.dizzyPhase + dt * (7.2 + this.dizzyAmount * 3.6 + Math.abs(this.scruffSwing) * 2.1)) % (Math.PI * 2);
        this.dizzyWobblePhase = (this.dizzyWobblePhase + dt * 4.4) % (Math.PI * 2);
        this.dizzyStarPhase = (this.dizzyStarPhase + dt * 3.4) % (Math.PI * 2);
      }
      const boopActive = isCatMode && !this.privacyMode && !scruffWanted && now < this.boopUntil;
      const boopElapsed = boopActive ? (now - this.boopStartAt) / 1e3 : -1;
      const targetBoop = boopActive ? 1 : 0;
      this.boopAmount += (targetBoop - this.boopAmount) * (1 - Math.exp(-(boopActive ? 18 : 8) * dt));
      if (this.boopAmount < 4e-3 && !boopActive) this.boopAmount = 0;
      this.boopCrossEye = boopActive && boopElapsed >= 0 && boopElapsed < 1.62 ? Math.sin(Math.min(1, boopElapsed / 0.08) * (Math.PI * 0.5)) * (1 - Math.max(0, (boopElapsed - 1.18) / 0.44)) : 0;
      if (boopActive && boopElapsed >= 0.42 && !this.boopSneezeFired) {
        this.boopSneezeFired = true;
        this.squashSpring.kick(2.6);
        const headPt = this.spinePoint(0.24, 0);
        for (const s of [-1, 0, 1]) {
          this.fxParticles.push({
            kind: "sneeze",
            x: headPt.x + this.faceTurnX * 0.7 + s * 7,
            y: headPt.y + 14,
            vx: s * 46 + (Math.random() - 0.5) * 14,
            vy: 12 + Math.random() * 14,
            size: 7.5 - Math.abs(s) * 1.4,
            createdAt: now,
            lifetime: 380
          });
        }
      }
      this.boopShake = boopActive && boopElapsed >= 0.42 && boopElapsed < 0.84 ? Math.sin((boopElapsed - 0.42) * 44) * 0.2 * (1 - (boopElapsed - 0.42) / 0.42) : 0;
      this.chinScratchEnergy = Math.max(
        0,
        this.chinScratchEnergy - dt * (this.cursorOverCat ? 0.2 : 0.95)
      );
      const chinActive = isCatMode && !this.privacyMode && !this.isCross && !scruffWanted && this.chinScratchEnergy > 0.22;
      this.chinAmount += ((chinActive ? 1 : 0) - this.chinAmount) * (1 - Math.exp(-10 * dt));
      if (this.chinAmount < 4e-3 && !chinActive) this.chinAmount = 0;
      if (chinActive && this.chinAmount > 0.42 && now >= this.nextHeartAt) {
        this.nextHeartAt = now + 440 + Math.random() * 240;
        const headPt = this.spinePoint(0.24, 0);
        const side = Math.random() < 0.5 ? -1 : 1;
        this.fxParticles.push({
          kind: "heart",
          x: headPt.x + side * (36 + Math.random() * 14),
          y: headPt.y + 4 + Math.random() * 10,
          vx: side * 8,
          vy: -32 - Math.random() * 12,
          size: 12 + Math.random() * 3,
          createdAt: now,
          lifetime: 1450
        });
      }
      this.tailRecoil = Math.max(0, Math.min(1.2, this.tailRecoilSpring.step(0, dt)));
      const tailGlanceNow = isCatMode && !this.privacyMode && !this.isCross && !scruffWanted && now < this.tailGlanceUntil;
      this.tailGlanceAmount += ((tailGlanceNow ? 1 : 0) - this.tailGlanceAmount) * (1 - Math.exp(-12 * dt));
      if (this.tailGlanceAmount < 4e-3 && !tailGlanceNow) this.tailGlanceAmount = 0;
      const tailYowlSample = isCatMode && !this.privacyMode && !scruffWanted && !boopActive && !dizzyActive ? sampleTailYowlMouth((now - this.tailYowlStartAt) / 1e3) : { open: 0, width: 1 };
      this.tailYowlAmount += (tailYowlSample.open - this.tailYowlAmount) * (1 - Math.exp(-38 * dt));
      if (this.tailYowlAmount < 4e-3 && tailYowlSample.open <= 0) this.tailYowlAmount = 0;
      this.tailYowlWidth += (tailYowlSample.width - this.tailYowlWidth) * (1 - Math.exp(-28 * dt));
      this.updateTreatState2D(dt, now);
      const sleepAfterMs = this.embedded ? 2e4 : 28e3;
      const idleMs = now - this.lastInputAt;
      const blockingSleep = scruffWanted || dizzyActive || peekWanted || boopActive || chinActive || this.treatActive || this.petEnergy >= 0.15 || this.pad.enabled && this.pad.points.length > 0 || this.idleAct !== null && ["doze", "yawn", "stretch", "groom", "knead"].includes(this.idleAct.kind);
      if (isCatMode && !this.privacyMode && !this.asleep && !blockingSleep && idleMs > sleepAfterMs) {
        this.asleep = true;
        this.isCross = false;
        this.idleAct = null;
        this.nextZAt = now + 900;
      }
      const wantSleep = isCatMode && this.asleep && !this.privacyMode && !scruffWanted ? 1 : 0;
      this.sleepAmount += (wantSleep - this.sleepAmount) * (1 - Math.exp(-(wantSleep ? 1.5 : 6.5) * dt));
      if (this.sleepAmount < 2e-3 && !wantSleep) this.sleepAmount = 0;
      const breathFreq = 2.1 - this.sleepAmount * 0.95;
      this.breathPhase = (this.breathPhase + dt * breathFreq) % (Math.PI * 2);
      const tailDriftFreq = 0.9 + this.typingEnergy * 1.4 + (this.treatActive ? 2.1 : 0);
      this.tailDriftPhase = (this.tailDriftPhase + dt * tailDriftFreq) % (Math.PI * 2);
      while (this.pointerSamples.length > 0 && now - this.pointerSamples[0].t > 220) {
        this.pointerSamples.shift();
      }
      const pointerSpeed = this.pointerSamples.reduce((acc, s) => acc + s.dist, 0) / 0.22;
      const canTriggerCurious = isCatMode && !this.asleep && !this.privacyMode && !this.isCross && !scruffWanted && !boopActive && !chinActive && now - this.lastAnyKeyAt > 900;
      if (canTriggerCurious && this.pointerSamples.length >= 4 && pointerSpeed > 0.92) {
        this.curiousUntil = Math.max(this.curiousUntil, now + 2200);
      }
      const curiousNow = isCatMode && !this.asleep && !this.privacyMode && !this.isCross && !scruffWanted && !boopActive && (now < this.curiousUntil || this.treatActive && (this.treatPhase === "tracking" || this.treatPhase === "approach"));
      this.curiousAmount = Math.max(0, Math.min(1.2, this.curiousSpring.step(curiousNow ? 1 : 0, dt)));
      const curiousClamped = Math.min(1, this.curiousAmount);
      if (isCatMode && !this.privacyMode && !this.asleep && !scruffWanted) {
        const cps = this.recentKeyTimes.length / 0.95;
        if (cps > 8.5) {
          this.pokeAnnoy((cps - 8.5) * 0.055 * dt, now);
        } else if (this.isCross && now - this.lastAnyKeyAt < 900 && this.recentKeyTimes.length >= 4) {
          this.lastPokeAt = now;
        }
        if (now - this.lastPokeAt > 2200) {
          this.annoy = Math.max(0, this.annoy - 0.15 * dt);
        }
        if (!this.isCross && this.annoy >= 0.62) {
          this.isCross = true;
          this.crossSince = now;
          this.crossHuffDir = this.cursorRelX >= 0.5 ? -1 : 1;
          this.thumpPhase = 0;
          this.curiousUntil = -1e4;
          this.idleAct = null;
        } else if (this.isCross && this.annoy < 0.26 && now - this.crossSince > 3200) {
          this.isCross = false;
        }
      } else {
        this.isCross = false;
        this.annoy = Math.max(0, this.annoy - 0.35 * dt);
      }
      const crossTarget = this.isCross ? 1 : 0;
      this.crossAmount = Math.max(0, Math.min(1, this.crossSpring.step(crossTarget, dt)));
      if (this.hadHeartyPet && this.petEnergy < 0.14 && this.petEndedAt < now - 8e3) {
        this.petEndedAt = now;
      }
      if (this.idleAct && now > this.idleAct.t0 + this.idleAct.dur) {
        this.idleAct = null;
      }
      if (isCatMode && !this.idleAct && !this.asleep && !this.privacyMode && !scruffWanted && !peekWanted && !boopActive && !chinActive && !this.treatActive && this.petEnergy < 0.15 && !this.isCross && !curiousNow) {
        const hour = (/* @__PURE__ */ new Date()).getHours();
        const isLateNight = hour >= 23 || hour < 5;
        const dozeStartMs = this.embedded ? 13500 : isLateNight ? 16e3 : 20500;
        const yawnStartMs = this.embedded ? 1e4 : isLateNight ? 11500 : 14500;
        if (this.hadHeartyPet && now - this.petEndedAt > 1200 && now - this.petEndedAt < 6e3) {
          this.hadHeartyPet = false;
          this.idleAct = { kind: "knead", t0: now, dur: 3800, side: 1 };
          this.kneadPhase = 0;
          this.nextIdleActAt = now + 5600;
          this.wakeAmbient(now);
        } else if (!this.dozeDoneThisIdle && idleMs > dozeStartMs && idleMs < sleepAfterMs - 1500) {
          this.dozeDoneThisIdle = true;
          this.dozeJoltFired = false;
          this.idleAct = { kind: "doze", t0: now, dur: 3500, side: Math.random() < 0.5 ? -1 : 1 };
          this.nextIdleActAt = now + 4800;
          this.wakeAmbient(now);
        } else if (!this.yawnDoneThisIdle && idleMs > yawnStartMs && idleMs < dozeStartMs) {
          this.yawnDoneThisIdle = true;
          this.idleAct = { kind: "yawn", t0: now, dur: 2500, side: Math.random() < 0.5 ? -1 : 1 };
          this.nextIdleActAt = now + 4200;
          this.wakeAmbient(now);
        } else if (now >= this.nextIdleActAt && idleMs > 2600) {
          const pool = idleMs > 7500 ? ["tilt", "ear", "slowBlink", "look", "tail", "groom", "groom", "stretch", "knead", "yawn"] : ["tilt", "tilt", "ear", "slowBlink", "look", "tail"];
          const kind = pool[Math.floor(Math.random() * pool.length)];
          const durMap = {
            tilt: 1900,
            ear: 460,
            slowBlink: 1450,
            look: 2100,
            tail: 1100,
            doze: 3500,
            yawn: 2500,
            stretch: 2700,
            groom: 3400,
            knead: 3800
          };
          this.dozeJoltFired = false;
          this.groomSparkleSpawned = false;
          this.kneadPhase = 0;
          this.idleAct = {
            kind,
            t0: now,
            dur: durMap[kind],
            side: Math.random() < 0.5 ? -1 : 1
          };
          this.nextIdleActAt = now + durMap[kind] + 3200 + Math.random() * 4400;
          this.wakeAmbient(now);
        }
      }
      const act = this.idleAct;
      const actU = act ? Math.max(0, Math.min(1, (now - act.t0) / act.dur)) : 0;
      const smoothstep = (a, b, x) => {
        const t2 = Math.max(0, Math.min(1, (x - a) / (b - a)));
        return t2 * t2 * (3 - 2 * t2);
      };
      const actEnv = act ? smoothstep(0, 0.25, actU) * (1 - smoothstep(0.7, 1, actU)) : 0;
      let targetDozeLid = 0;
      let targetDozeNod = 0;
      let targetYawn = 0;
      let targetStretch = 0;
      let targetGroom = 0;
      let targetGroomLick = 0;
      let targetEarPressL = 0;
      let targetEarPressR = 0;
      let targetKnead = 0;
      let groomHeadBob = 0;
      let groomHeadTilt = 0;
      let dozeTilt = 0;
      if (act && act.kind === "doze") {
        if (actU < 0.54) {
          const p = actU / 0.54;
          const dipWave = p < 0.42 ? Math.sin(p / 0.42 * Math.PI) * 0.45 : smoothstep(0.38, 1, p);
          targetDozeLid = Math.min(0.86, 0.25 + dipWave * 0.65);
          targetDozeNod = dipWave;
          dozeTilt = act.side * 0.14 * dipWave;
        } else {
          if (!this.dozeJoltFired) {
            this.dozeJoltFired = true;
            this.squashSpring.kick(-2.2);
            this.headTiltSpring.kick(-act.side * 1.6);
            this.earPerkSpring.kick(2.6);
            this.earTwitchLeft = 1;
            this.earTwitchRight = 1;
          }
          const post = (actU - 0.54) / 0.46;
          targetDozeLid = post > 0.72 ? Math.sin((post - 0.72) / 0.28 * Math.PI) * 0.75 : 0;
          targetDozeNod = -0.18 * (1 - smoothstep(0, 0.35, post));
          dozeTilt = -act.side * 0.12 * Math.sin(Math.min(1, post / 0.55) * Math.PI);
        }
      } else if (act && act.kind === "yawn") {
        targetYawn = smoothstep(0.06, 0.34, actU) * (1 - smoothstep(0.68, 0.94, actU));
        if (actU > 0.82 && actU < 0.96) {
          dozeTilt = Math.sin((actU - 0.82) * 58) * 0.08 * (1 - (actU - 0.82) / 0.14);
        }
      } else if (act && act.kind === "stretch") {
        targetStretch = smoothstep(0.06, 0.28, actU) * (1 - smoothstep(0.74, 0.96, actU));
      } else if (act && act.kind === "groom") {
        targetGroom = smoothstep(0, 0.14, actU) * (1 - smoothstep(0.86, 1, actU));
        if (actU >= 0.12 && actU < 0.44) {
          const lp = (actU - 0.12) / 0.32 * 2;
          const beat = Math.sin(lp % 1 * Math.PI);
          targetGroomLick = beat;
          groomHeadBob = beat * 0.45;
          groomHeadTilt = act.side * 0.13;
        } else if (actU >= 0.44 && actU < 0.84) {
          const wp = (actU - 0.44) / 0.4 * 2;
          const frac = wp % 1;
          const earContact = Math.sin(smoothstep(0.18, 0.78, frac) * Math.PI);
          if (act.side < 0) targetEarPressL = earContact;
          else targetEarPressR = earContact;
          groomHeadTilt = act.side * (-0.1 + Math.sin(frac * Math.PI) * 0.18);
        } else if (actU >= 0.84 && !this.groomSparkleSpawned) {
          this.groomSparkleSpawned = true;
          const headPt = this.spinePoint(0.24, 0);
          for (const k of [0, 1]) {
            this.fxParticles.push({
              kind: "sparkle",
              x: headPt.x + act.side * (34 + k * 14),
              y: headPt.y - 10 + k * 16,
              vx: act.side * (10 + k * 6),
              vy: -18 - k * 8,
              size: 10 - k * 2,
              createdAt: now,
              lifetime: 640
            });
          }
        }
      } else if (act && act.kind === "knead") {
        targetKnead = smoothstep(0, 0.14, actU) * (1 - smoothstep(0.84, 1, actU));
        this.kneadPhase += dt * 4.4;
      }
      const vigLerp = 1 - Math.exp(-12 * dt);
      this.dozeLidClose += (targetDozeLid - this.dozeLidClose) * vigLerp;
      this.dozeNod += (targetDozeNod - this.dozeNod) * (1 - Math.exp(-9 * dt));
      this.yawnAmount += (targetYawn - this.yawnAmount) * vigLerp;
      this.stretchAmount += (targetStretch - this.stretchAmount) * (1 - Math.exp(-8 * dt));
      this.groomAmount += (targetGroom - this.groomAmount) * vigLerp;
      this.groomLickAmount += (targetGroomLick - this.groomLickAmount) * (1 - Math.exp(-18 * dt));
      this.groomEarPressLeft += (targetEarPressL - this.groomEarPressLeft) * (1 - Math.exp(-16 * dt));
      this.groomEarPressRight += (targetEarPressR - this.groomEarPressRight) * (1 - Math.exp(-16 * dt));
      this.kneadAmount += (targetKnead - this.kneadAmount) * (1 - Math.exp(-9 * dt));
      const peekCalm = 1 - peekClamped;
      const targetHunch = scruffClamped > 0.1 || peekWanted ? 0 : isTypingRecently ? 0.45 + this.typingEnergy * 0.55 : curiousClamped * 0.28 + groomHeadBob * 0.52 + this.kneadAmount * 0.24;
      this.typingHunch = Math.max(0, Math.min(1.2, this.hunchSpring.step(targetHunch * peekCalm, dt)));
      this.squashSpring.step(
        (this.sleepAmount * 0.35 - curiousClamped * 0.25 - this.yawnAmount * 0.3 - this.stretchAmount * 0.38 - scruffClamped * 0.28) * peekCalm,
        dt
      );
      const eulerSteps = dt > 0.05 ? Math.min(16, Math.ceil(dt / 0.04)) : 1;
      const eulerDt = dt / eulerSteps;
      for (let s = 0; s < eulerSteps; s++) {
        const rockAcc = -this.strikeRock * 140 - this.strikeRockVel * 14;
        this.strikeRockVel += rockAcc * eulerDt;
        this.strikeRock = Math.max(-1, Math.min(1, this.strikeRock + this.strikeRockVel * eulerDt));
      }
      this.bodyBob = Math.max(0, this.bodyBob - dt * 11.5);
      this.kbBounce = Math.max(0, this.kbBounce - dt * 15);
      const pureTypingActive = !peekWanted && isTypingRecently && this.leftPaw.mode !== "mouse";
      if (pureTypingActive) {
        this.typingGroovePhase += dt * (4.8 + this.typingEnergy * 5.2);
      }
      const grooveWave = Math.sin(this.typingGroovePhase) * (0.58 + this.typingEnergy * 0.44);
      const kneadSway = this.kneadAmount > 0.05 ? Math.sin(this.kneadPhase) * 0.22 * this.kneadAmount : 0;
      const targetTypingSway = peekWanted ? 0 : pureTypingActive ? Math.max(-1.1, Math.min(1.1, grooveWave * 0.72 + this.lastKeyBias * 0.55)) : this.leftPaw.mode === "mouse" && isTypingRecently ? Math.sin(this.typingGroovePhase) * 0.16 : kneadSway;
      for (let s = 0; s < eulerSteps; s++) {
        const swayAcc = (targetTypingSway * peekCalm - this.typingSway) * 118 - this.typingSwayVel * 12.5;
        this.typingSwayVel += swayAcc * eulerDt;
        this.typingSway = Math.max(-1.2, Math.min(1.2, this.typingSway + this.typingSwayVel * eulerDt));
      }
      let targetLean = 0;
      if (!peekWanted && this.leftPaw.mode === "mouse") {
        const mouseSweepBias = this.mouseOffsetX / 18 * 0.22;
        targetLean = this.rightPaw.mode === "poke" ? -0.52 + mouseSweepBias : -0.96 + mouseSweepBias;
      } else if (!peekWanted && this.catTail.reach > 0.05) {
        const tailDir = Math.max(-1, Math.min(1, (this.catTail.tipX - this.catCenterX) / (this.kbWidth * 0.5)));
        targetLean = tailDir * 0.14 * this.catTail.reach;
      }
      this.spineLean = this.spineLeanSpring.step(targetLean * peekCalm, dt);
      const eyeRefRelX = this.catCenterX / this.logicalW;
      const eyeRefRelY = (this.catTopY + 0.24 * this.catHeight) / this.logicalH;
      const localDx = this.cursorRelX - eyeRefRelX;
      const localDy = this.cursorRelY - eyeRefRelY;
      const localGx = Math.tanh(localDx * 2.15);
      const localGy = Math.tanh(localDy * 2.05);
      let gx = localGx;
      let gy = localGy;
      if (this.eyeGazeMode === "screen" && this.hasGlobalScreenCursor && !this.embedded) {
        if (this.screenGazeAnchor) {
          const anchored = computeAnchoredScreenGaze(
            this.lastMouseNX,
            this.lastMouseNY,
            this.screenGazeAnchor
          );
          gx = anchored.gx;
          gy = anchored.gyDown;
        } else {
          const screenDx = Math.max(-1, Math.min(1, (this.lastMouseNX - 0.5) * 2));
          const screenDy = Math.max(-1, Math.min(1, (this.lastMouseNY - 0.5) * 2));
          const screenGx = Math.tanh(screenDx * 1.15);
          const screenGy = Math.tanh(screenDy * (screenDy < 0 ? 0.85 : 1.05));
          const localDist = Math.hypot(localDx, localDy);
          const localBlend = this.cursorOverCat ? 1 : 1 - smoothstep(0.38, 0.82, localDist);
          gx = screenGx * (1 - localBlend) + localGx * localBlend;
          gy = screenGy * (1 - localBlend) + localGy * localBlend;
        }
      }
      const wakeElapsed = (now - this.wakeAt) / 1e3;
      const wakeShake = wakeElapsed >= 0 && wakeElapsed < 0.55 ? Math.sin(wakeElapsed * 36) * 0.18 * (1 - wakeElapsed / 0.55) : 0;
      const fidgetTilt = act && act.kind === "tilt" ? act.side * 0.19 * actEnv : 0;
      const curiousCock = curiousClamped * 0.16 * gx;
      const sleepTilt = this.sleepAmount * 0.08;
      const chinSway = this.chinAmount > 0.05 ? Math.sin(this.elapsed * 3.4) * 0.1 * this.chinAmount : 0;
      const scruffTilt = -scruffClamped * this.scruffSwing * 0.16;
      const dizzyPost = this.dizzyAmount * (1 - scruffClamped * 0.55);
      const dizzySway = dizzyPost > 0.01 ? Math.sin(this.dizzyWobblePhase) * 0.21 * dizzyPost : 0;
      const dizzyRemMs = this.dizzyUntil - now;
      const dizzyRecoveryShake = !scruffWanted && this.dizzyAmount > 0.12 && dizzyRemMs > 0 && dizzyRemMs < 420 ? Math.sin((1 - dizzyRemMs / 420) * Math.PI * 6) * 0.24 * (dizzyRemMs / 420) : 0;
      const treatTilt = this.treatActive && this.treatPhase === "licking" ? Math.sin(this.treatLickPhase * 0.5) * 0.1 : this.treatActive && this.treatPhase === "afterglow" ? Math.sin(this.treatLickPhase * 0.45) * 0.12 : this.treatActive ? Math.tanh((this.treatTipX - this.catCenterX) / 110) * 0.14 : 0;
      const desiredHeadTilt = this.typingSway * 0.18 + this.typingHunch * (this.strikeRock * 0.065 - 0.02) + this.spineLean * 0.085 + fidgetTilt + curiousCock + sleepTilt + dozeTilt + groomHeadTilt + chinSway + scruffTilt + dizzySway + treatTilt;
      this.headTilt = this.headTiltSpring.step(desiredHeadTilt, dt) + wakeShake + this.boopShake + dizzyRecoveryShake;
      this.petEnergy = Math.max(0, this.petEnergy - dt * (this.cursorOverCat ? 0.22 : 1.15));
      this.lastDt = dt;
      const wantSquint = (this.petEnergy > 0.3 || this.chinAmount > 0.25 || this.kneadAmount > 0.3) && !this.isCross && !scruffWanted && !boopActive && !dizzyActive ? 1 : 0;
      this.squintAmount += (wantSquint - this.squintAmount) * (1 - Math.exp(-12 * dt));
      const wantPrivacy = this.privacyMode ? 1 : 0;
      this.privacyClose += (wantPrivacy - this.privacyClose) * (1 - Math.exp(-14 * dt));
      if (this.catBreed !== "dafeiyu" && !this.privacyMode && !scruffWanted && !dizzyActive) {
        if (this.treatPhase === "licking") {
          catAudio.setPurrIntensity(0.76, "normal");
        } else if (this.chinAmount > 0.25) {
          catAudio.setPurrIntensity(this.chinAmount, "chin");
        } else if (this.petEnergy > 0.3 && this.squintAmount > 0.25) {
          catAudio.setPurrIntensity(this.squintAmount, "normal");
        } else if (this.kneadAmount > 0.25) {
          catAudio.setPurrIntensity(this.kneadAmount * 0.72, "knead");
        } else {
          catAudio.setPurrIntensity(0);
        }
      } else {
        catAudio.setPurrIntensity(0);
      }
      const earTarget = isCatMode ? 0.12 * this.typingEnergy * (1 - this.crossAmount) + 0.16 * curiousClamped + 0.14 * peekClamped * (0.4 + 0.6 * this.peekHover) * (1 - this.privacyClose) + (this.treatActive && (this.treatPhase === "tracking" || this.treatPhase === "approach") ? 0.16 : 0) - 0.2 * this.treatBlissAmt - 0.34 * this.treatImpatientAmt - 0.18 * this.squintAmount - 0.58 * this.crossAmount - 0.22 * scruffClamped - 0.28 * this.dizzyAmount - 0.26 * this.yawnAmount - 0.22 * this.stretchAmount - 0.12 * this.sleepAmount : 0;
      this.earPerkSpring.step(earTarget, dt);
      if (this.catBreed === "dafeiyu") {
        if (this.fishing2dHook && !this.treatActive) {
          this.lastActionAt = now;
          this.asleep = false;
          this.sleepAmount = 0;
          const pose = (_c = (_b = (_a = this.fishing2dHook).step) == null ? void 0 : _b.call(_a, dt)) != null ? _c : null;
          this.fishing2dPose = this.privacyMode ? null : pose;
          this.dafeiyu.stepFishing(dt, now, this.fishing2dPose);
        } else {
          this.fishing2dPose = null;
          this.dafeiyu.update(dt, now, this.buildDaFeiYuLayout());
        }
      } else {
        if (this.gamepadActive && !this.privacyMode && !this.asleep && this.peekAmount < 0.22) {
          const limbs = this.computeGamepad2DLimbs();
          if (limbs.tail) {
            if (!this.catTail.active && this.catTail.reach < 0.08) {
              const hipRight = this.spinePoint(0.84, 0);
              this.catTail.tipX = hipRight.x + 126;
              this.catTail.tipY = hipRight.y - 37;
            }
            const switched = !this.gpTailWasActive || limbs.tailKey !== this.gpTailLastTargetKey;
            this.catTail.active = true;
            this.catTail.targetX = limbs.tail.x;
            this.catTail.targetY = limbs.tail.y;
            this.catTail.patAt = now;
            this.catTail.releaseAt = now + 80;
            if (switched) {
              this.catTail.tapAt = now;
              this.catTail.impactSquash = 1;
            }
            this.gpTailWasActive = true;
            this.gpTailLastTargetKey = limbs.tailKey;
          } else if (this.gpTailWasActive) {
            this.gpTailWasActive = false;
            this.gpTailLastTargetKey = "";
            if (this.catTail.heldVks.size === 0) {
              this.catTail.releaseAt = now;
            }
          }
        } else if (this.gpTailWasActive) {
          this.gpTailWasActive = false;
          this.gpTailLastTargetKey = "";
        }
        if (this.privacyMode || this.asleep || fishing2dLocked) {
          this.catTail.active = false;
          this.catTail.reach = fishing2dLocked ? 0 : this.catTail.reach;
          this.catTail.heldVks.clear();
        }
        const tailAge = Math.max(0, now - this.catTail.tapAt);
        const sinceLastPat = now - this.catTail.patAt;
        const tailPressing = this.catTail.active && (this.catTail.heldVks.size > 0 || this.gpTailWasActive || sinceLastPat < 155);
        const sinceTailRelease = this.catTail.heldVks.size > 0 || this.gpTailWasActive ? 0 : Math.max(0, now - Math.max(this.catTail.patAt + (this.gamepadActive ? 60 : 155), this.catTail.releaseAt));
        const releaseHoldMs = this.gamepadActive ? 130 : 460;
        if (this.catTail.active && !tailPressing && sinceTailRelease > releaseHoldMs) {
          this.catTail.active = false;
        }
        const targetReach = this.catTail.active ? 1 : 0;
        const reachRate = this.catTail.active ? 28 : 9.5;
        this.catTail.reach += (targetReach - this.catTail.reach) * (1 - Math.exp(-reachRate * dt));
        if (this.catTail.reach < 2e-3 && !this.catTail.active) this.catTail.reach = 0;
        let targetHover = 0;
        if (this.catTail.active) {
          if (tailAge < 75) {
            targetHover = Math.sin(tailAge / 75 * Math.PI) * 24;
          } else if (tailPressing) {
            targetHover = 0;
          } else {
            targetHover = 13 + Math.sin(now * 0.012) * 2.2;
          }
        }
        const hoverRate = tailAge < 75 ? 45 : tailPressing ? 52 : 16;
        this.catTail.hover += (targetHover - this.catTail.hover) * (1 - Math.exp(-hoverRate * dt));
        const tipFollow = 1 - Math.exp(-34 * dt);
        this.catTail.tipX += (this.catTail.targetX - this.catTail.tipX) * tipFollow;
        this.catTail.tipY += (this.catTail.targetY - this.catTail.tipY) * tipFollow;
        this.catTail.impactSquash = Math.max(0, this.catTail.impactSquash - dt * 6.5);
        const tailStartX = this.spinePoint(0.84, 0).x + 56;
        const tipRel = tailStartX - 10 - this.catTail.tipX;
        const targetCrossLeft = Math.max(0, Math.min(1, tipRel / (this.kbWidth * 0.65)));
        this.tailCrossLeft += (targetCrossLeft - this.tailCrossLeft) * (1 - Math.exp(-TAIL_CROSS_BLEND_RATE * dt));
        let targetThumpLift = 0;
        let targetThumpLash = 0;
        if (this.crossAmount > 0.08 && this.catTail.reach < 0.25) {
          const prevPhase = this.thumpPhase;
          this.thumpPhase += dt * 2.55;
          const beat = Math.floor(this.thumpPhase);
          const u = this.thumpPhase - beat;
          const restingBeat = beat % 4 === 3;
          if (!restingBeat) {
            targetThumpLift = u < 0.58 ? smoothstep(0, 0.58, u) : u < 0.72 ? 1 - ((u - 0.58) / 0.14) ** 2 : 0;
          }
          targetThumpLash = Math.sin(this.thumpPhase * Math.PI * 0.5);
          const slamAt = beat + 0.72;
          if (!restingBeat && this.isCross && prevPhase < slamAt && this.thumpPhase >= slamAt) {
            this.onTailDeskSlam(now);
          }
        }
        this.thumpLift += (targetThumpLift - this.thumpLift) * (1 - Math.exp(-38 * dt));
        this.thumpLash += (targetThumpLash - this.thumpLash) * (1 - Math.exp(-18 * dt));
      }
      this.deskHopY = this.deskHopSpring.step(0, dt);
      this.headsetSpring.step(this.headphonesOn ? 1 : 0, dt);
      if (this.tabletActive && isCatMode) {
        const penFollow = 1 - Math.exp(-18 * dt);
        this.tabletPenX += (this.tabletTargetPenX - this.tabletPenX) * penFollow;
        this.tabletPenY += (this.tabletTargetPenY - this.tabletPenY) * penFollow;
        const drawingNow = this.mouseLeftDown && this.leftPaw.mode === "mouse" && !this.privacyMode;
        if (drawingNow) {
          const u = Math.max(0.05, Math.min(0.95, 0.5 + this.tabletPenX * 0.39));
          const v = Math.max(0.05, Math.min(0.95, 0.5 + this.tabletPenY * 0.37));
          const prev = this.tabletStrokes.length > 0 ? this.tabletStrokes[this.tabletStrokes.length - 1] : null;
          if (!prev || !this.tabletWasDrawing || Math.hypot(u - prev.u, v - prev.v) >= 0.014) {
            this.tabletStrokes.push({ u, v, at: now, breakLine: !this.tabletWasDrawing });
            if (this.tabletStrokes.length > 72) {
              this.tabletStrokes.shift();
            }
          }
        }
        this.tabletWasDrawing = drawingNow;
        while (this.tabletStrokes.length > 0 && now - this.tabletStrokes[0].at > 1380) {
          this.tabletStrokes.shift();
        }
      }
      if (this.gamepadActive && isCatMode) {
        this.gpClock += dt;
        const stickFollow = 1 - Math.exp(-30 * dt);
        this.gpSmLx += (this.gpTarget.lx - this.gpSmLx) * stickFollow;
        this.gpSmLy += (this.gpTarget.ly - this.gpSmLy) * stickFollow;
        this.gpSmRx += (this.gpTarget.rx - this.gpSmRx) * stickFollow;
        this.gpSmRy += (this.gpTarget.ry - this.gpSmRy) * stickFollow;
        this.gpSmLt += (this.gpTarget.lt - this.gpSmLt) * stickFollow;
        this.gpSmRt += (this.gpTarget.rt - this.gpSmRt) * stickFollow;
        const btnDown = 1 - Math.exp(-48 * dt);
        const btnUp = 1 - Math.exp(-20 * dt);
        let anyBtn = 0;
        for (let i = 0; i < 12; i++) {
          const down = (this.gpTarget.buttons & 1 << i) !== 0 ? 1 : 0;
          const cur = this.gpBtnAnim[i];
          const next = cur + (down - cur) * (down ? btnDown : btnUp);
          this.gpBtnAnim[i] = !down && next < 2e-3 ? 0 : next;
          if (this.gpBtnAnim[i] > anyBtn) anyBtn = this.gpBtnAnim[i];
        }
        this.gpBounce = Math.max(0, this.gpBounce - dt * 5.4);
        this.gpTapL = Math.max(0, this.gpTapL - dt * 9);
        this.gpTapR = Math.max(0, this.gpTapR - dt * 9);
      }
      const sleepDurMs = this.deepSleepSinceMs > 0 ? Math.max(0, now - this.deepSleepSinceMs) : 0;
      const approachingZeroFps = !this.embedded && sleepDurMs >= DEEP_SLEEP_ZERO_FPS_AFTER_MS - 3e3;
      if (isCatMode && this.sleepAmount > 0.68 && !approachingZeroFps && now >= this.nextZAt) {
        this.nextZAt = now + 1350;
        const headPt = this.spinePoint(0.18, 0);
        this.fxParticles.push({
          kind: "z",
          x: headPt.x + 42,
          y: headPt.y - 18,
          vx: 9,
          vy: -24,
          size: 13,
          createdAt: now,
          lifetime: 2400
        });
      }
      for (let i = this.fxParticles.length - 1; i >= 0; i--) {
        const fx = this.fxParticles[i];
        if (now - fx.createdAt >= fx.lifetime) {
          this.fxParticles.splice(i, 1);
          continue;
        }
        fx.x += fx.vx * dt;
        fx.y += fx.vy * dt;
        if (fx.kind === "dust") {
          fx.vx *= Math.exp(-2.2 * dt);
          fx.vy *= Math.exp(-1.5 * dt);
        }
      }
      this.earTwitchLeft = Math.max(0, this.earTwitchLeft - dt * 8);
      this.earTwitchRight = Math.max(0, this.earTwitchRight - dt * 8);
      if (curiousNow && this.elapsed >= this.nextBlinkAt - 0.2) {
        this.nextBlinkAt = this.elapsed + 0.6;
      }
      if (!this.isBlinking && this.elapsed >= this.nextBlinkAt) {
        this.isBlinking = true;
        this.blinkProgress = 0;
      }
      if (this.isBlinking) {
        this.blinkProgress += dt * 12;
        if (this.blinkProgress >= 2) {
          this.isBlinking = false;
          this.blinkProgress = 0;
          this.nextBlinkAt = this.elapsed + 2.8 + Math.random() * 3.6;
        }
      }
      const cursorRecentlyMoved = now - this.lastCursorEyeAt < 2400 || now - this.lastMouseMoveAt < 2400;
      const pureTypingGlance = cursorRecentlyMoved || curiousNow ? 0 : this.typingHunch;
      let targetGazeX = gx * (1 - pureTypingGlance * 0.45) + pureTypingGlance * Math.max(-1, Math.min(1, this.typingSway * 0.55 + this.lastKeyBias * 0.32));
      let targetGazeY = gy * (1 - pureTypingGlance * 0.45) + pureTypingGlance * 0.72;
      if (act && act.kind === "look") {
        targetGazeX = targetGazeX * (1 - actEnv) + act.side * 0.85 * actEnv;
        targetGazeY = targetGazeY * (1 - actEnv) - 0.22 * actEnv;
      }
      if (act && act.kind === "doze" && actU >= 0.54) {
        const post = (actU - 0.54) / 0.46;
        const glance = Math.sin(Math.min(1, post / 0.65) * Math.PI * 2) * 0.72;
        targetGazeX = glance;
        targetGazeY = -0.14;
      }
      if (this.tailGlanceAmount > 0.05) {
        targetGazeX = targetGazeX * (1 - this.tailGlanceAmount * 0.85) + 0.92 * this.tailGlanceAmount * 0.85;
        targetGazeY = targetGazeY * (1 - this.tailGlanceAmount * 0.6) + 0.35 * this.tailGlanceAmount * 0.6;
      }
      if (this.crossAmount > 0.05) {
        const huffX = this.crossHuffDir * 0.72 * this.crossAmount;
        targetGazeX = targetGazeX * (1 - this.crossAmount * 0.62) + huffX * 0.62;
      }
      if (this.treatActive && this.treatPhase !== "idle") {
        const mouth = this.getTreatMouth2D();
        targetGazeX = Math.tanh((this.treatTipX - mouth.x) / 76);
        targetGazeY = Math.tanh((this.treatTipY - (mouth.y - 18)) / 74);
      }
      this.eyeLookX = Math.max(-1.05, Math.min(1.05, this.eyeXSpring.step(targetGazeX, dt)));
      this.eyeLookY = Math.max(-1.05, Math.min(1.05, this.eyeYSpring.step(targetGazeY, dt)));
      const huffFace = this.crossAmount * this.crossHuffDir * 7.5;
      const lookFace = act && act.kind === "look" ? act.side * 5.5 * actEnv : 0;
      const tailGlanceFace = this.tailGlanceAmount * 7;
      const treatFace = this.treatActive && this.treatPhase !== "idle" ? this.treatPhase === "afterglow" ? Math.sin(this.treatLickPhase * 0.5) * 4.5 : Math.tanh((this.treatTipX - this.catCenterX) / 88) * 10.5 : 0;
      const targetFaceTurn = this.privacyMode ? 0 : this.treatActive && this.treatPhase !== "idle" ? treatFace : gx * (5.2 + curiousClamped * 3.8) * (1 - this.crossAmount * 0.75) * (1 - this.tailGlanceAmount * 0.7) + huffFace + lookFace + tailGlanceFace + this.spineLean * 8 + this.typingSway * 8.5 + pureTypingGlance * 1.5;
      this.faceTurnX = this.faceTurnSpring.step(targetFaceTurn, dt);
      for (const anim of this.keyAnims.values()) {
        if (!anim.pressed && anim.pressAmount > 0) {
          anim.pressAmount = Math.max(0, anim.pressAmount - dt * 5);
        }
      }
      this.updatePaw(this.leftPaw, dt, now);
      this.updatePaw(this.rightPaw, dt, now);
      if (this.catBreed === "dafeiyu") {
      } else if (this.fishing2dHook && !this.treatActive) {
        const pose = (_f = (_e = (_d = this.fishing2dHook).step) == null ? void 0 : _e.call(_d, dt)) != null ? _f : null;
        if (this.privacyMode) {
          this.fishing2dPose = null;
        } else {
          this.lastActionAt = now;
          this.asleep = false;
          this.sleepAmount = 0;
          this.fishing2dPose = pose;
          if (pose) {
            if (typeof pose.headTilt === "number") {
              this.headTilt = pose.headTilt;
            }
            if (typeof pose.eyeLookX === "number") {
              this.eyeLookX = pose.eyeLookX;
            }
            if (typeof pose.eyeLookY === "number") {
              this.eyeLookY = pose.eyeLookY;
            }
            if (typeof pose.faceTurnX === "number") {
              this.faceTurnX = pose.faceTurnX;
            }
            const blissGoal = pose.happy ? 1 : 0;
            this.treatBlissAmt += (blissGoal - this.treatBlissAmt) * (1 - Math.exp(-14 * dt));
            if (typeof pose.curious === "number") {
              this.curiousAmount += (pose.curious - this.curiousAmount) * (1 - Math.exp(-12 * dt));
            }
            if (typeof pose.cross === "number") {
              this.crossAmount += (pose.cross - this.crossAmount) * (1 - Math.exp(-12 * dt));
            }
            if (typeof pose.tailBoost === "number" && pose.tailBoost > 0) {
              this.tailDriftPhase = (this.tailDriftPhase + dt * pose.tailBoost) % (Math.PI * 200);
            }
          }
        }
      } else {
        this.fishing2dPose = null;
      }
      const beforeLen = this.bubbles.length;
      this.bubbles = this.bubbles.filter((b) => now - b.createdAt < b.lifetime);
      if (this.bubbles.length !== beforeLen) {
        this.layoutBubbles();
      }
      for (const b of this.bubbles) {
        const age = (now - b.createdAt) / b.lifetime;
        b.x += (b.targetX - b.x) * (1 - Math.exp(-18 * dt));
        const desiredY = b.targetY - age * 10;
        b.y += (desiredY - b.y) * (1 - Math.exp(-16 * dt));
      }
    }
    latestHeldKeyFor(side) {
      let best = null;
      for (const entry of this.heldKeys.values()) {
        if (entry.side === side && (!best || entry.at >= best.at)) {
          best = entry;
        }
      }
      return best;
    }
    updatePaw(paw, dt, now) {
      const liveMouseX = this.mouseBaseX + this.mouseOffsetX;
      const liveMouseY = this.mouseBaseY + this.mouseOffsetY;
      const heldKey = this.latestHeldKeyFor(paw.side);
      const sideSign = paw.side === "left" ? -1 : 1;
      const act = this.idleAct;
      const actU = act ? Math.max(0, Math.min(1, (now - act.t0) / act.dur)) : 0;
      if (this.privacyClose > 0.05 && this.catBreed !== "dafeiyu" && this.peekAmount < 0.25) {
        paw.mode = "privacy";
        const breathNow = Math.sin(this.breathPhase);
        const headPt = this.spinePoint(0.24, breathNow);
        const wShift = this.faceTurnX * 0.72;
        const cos = Math.cos(this.headTilt);
        const sin = Math.sin(this.headTilt);
        const spacing = this.customSkin ? this.customSkin.contour.eyeSpacing : 1;
        const eyeOffY = this.customSkin ? this.customSkin.contour.eyeOffsetY * 11 : 0;
        const shyPulse = Math.max(0, 1 - (now - this.privacyTypingAt) / 260);
        const shyBob = Math.sin(shyPulse * Math.PI) * 3.2;
        const lx = wShift + sideSign * (22.5 * spacing - shyBob * 0.35);
        const ly = -1 + eyeOffY + 1.5 - shyBob;
        paw.target = {
          x: headPt.x + lx * cos - ly * sin,
          y: headPt.y + lx * sin + ly * cos
        };
      } else if (this.scruffAmount > 0.14 && !this.privacyMode) {
        paw.mode = "scruff";
        const chestSp = this.spinePoint(0.72, 0);
        const clampedSwing = Math.max(-1.6, Math.min(1.6, this.scruffSwing));
        const dangleSway = clampedSwing * 7.5 + Math.sin(this.elapsed * 5.2 + sideSign * 0.7) * 2.5;
        paw.target = {
          x: chestSp.x + sideSign * 22 + dangleSway,
          y: chestSp.y + 8 + Math.abs(clampedSwing) * 2
        };
      } else if (this.treatActive && this.catBreed !== "dafeiyu" && this.peekAmount < 0.22 && (this.treatPhase === "licking" || this.treatPhase === "impatient" || this.treatPhase === "approach" || this.treatPhase === "tracking")) {
        paw.mode = "treat";
        const mouth = this.getTreatMouth2D();
        if (this.treatPhase === "licking") {
          const onLeft = this.treatTipX < mouth.x - 20;
          const angle = onLeft ? Math.PI - 0.56 : 0.56;
          const gripX = this.treatTipX + Math.cos(angle) * 28;
          const gripY = this.treatTipY + Math.sin(angle) * 28;
          const pulse = Math.sin(this.treatLickPhase + (paw.side === "left" ? 0 : Math.PI)) * 2.4;
          paw.target = {
            x: gripX + sideSign * 19,
            y: gripY + 4 + pulse
          };
        } else if (this.treatPhase === "impatient" && (this.treatSwatSide < 0 && paw.side === "left" || this.treatSwatSide > 0 && paw.side === "right")) {
          const swatU = Math.max(0, Math.min(1, 1 - (this.treatSwatUntil - now) / 950));
          const swing = Math.sin(swatU * Math.PI * 2) * (1 - swatU * 0.35);
          paw.target = {
            x: this.catCenterX + sideSign * 30 + (this.treatTipX - (this.catCenterX + sideSign * 30)) * Math.max(0, swing),
            y: this.catBaseY - 12 + (this.treatTipY - (this.catBaseY - 12)) * Math.abs(swing)
          };
        } else {
          const phase = this.treatPawBouncePhase + (paw.side === "left" ? 0 : Math.PI);
          const hop = Math.max(0, Math.sin(phase));
          const rimY = this.kbCenterY - this.kbHeight * 0.38;
          paw.target = {
            x: this.catCenterX + sideSign * 28,
            y: rimY - 6 - hop * (this.treatPhase === "approach" ? 16 : 9)
          };
        }
      } else if (this.peekAmount > 0.22) {
        paw.mode = "peek";
        const baseSp = this.spinePoint(1, 0);
        paw.target = { x: baseSp.x + sideSign * 19, y: baseSp.y };
        paw.idleWeight = 1;
      } else if (act && act.kind === "groom" && (act.side < 0 && paw.side === "left" || act.side > 0 && paw.side === "right") && this.groomAmount > 0.08 && !heldKey) {
        paw.mode = "groom";
        const headPt = this.spinePoint(0.24, 0);
        const mouthX = headPt.x + this.faceTurnX * 0.55 + sideSign * 14;
        const mouthY = headPt.y + 20;
        if (actU < 0.44) {
          const lickBeat = actU > 0.12 ? Math.sin((actU - 0.12) / 0.32 * 2 % 1 * Math.PI) : 0;
          paw.target = {
            x: mouthX,
            y: mouthY - lickBeat * 5.5
          };
        } else {
          const wp = Math.min(1.999, (actU - 0.44) / 0.4 * 2);
          const frac = wp % 1;
          if (frac < 0.35) {
            const u = frac / 0.35;
            paw.target = {
              x: mouthX + sideSign * 26 * u,
              y: mouthY - 52 * u
            };
          } else {
            const u = (frac - 0.35) / 0.65;
            paw.target = {
              x: headPt.x + sideSign * (42 - u * 16),
              y: headPt.y - 34 + u * 50
            };
          }
        }
      } else if (this.gamepadActive && this.catBreed !== "dafeiyu" && !this.privacyMode && !this.asleep) {
        paw.mode = "gamepad";
        const limbs = this.computeGamepad2DLimbs();
        paw.target = paw.side === "left" ? limbs.left : limbs.right;
      } else if (this.stretchAmount > 0.1 && !heldKey && paw.mode !== "mouse") {
        paw.mode = "stretch";
        const kbTopY = this.kbCenterY - this.kbHeight * 0.28;
        const reach = this.stretchAmount;
        paw.target = {
          x: this.catCenterX + sideSign * (24 + reach * 34),
          y: this.catBaseY + reach * (kbTopY - this.catBaseY + 12)
        };
      } else if (this.kneadAmount > 0.1 && !heldKey && paw.mode !== "mouse") {
        paw.mode = "knead";
        const phase = this.kneadPhase + (paw.side === "left" ? 0 : Math.PI);
        const lift = Math.max(0, Math.sin(phase));
        const press = Math.max(0, -Math.sin(phase));
        const rimY = this.kbCenterY - this.kbHeight * 0.36;
        paw.target = {
          x: this.catCenterX + sideSign * 28,
          y: rimY - lift * 13 + press * 3.5
        };
        if (press > 0.72) {
          paw.impactSquash = Math.max(paw.impactSquash, press * 0.55);
        }
      } else if (paw.mode === "privacy" || paw.mode === "scruff" || paw.mode === "peek" || paw.mode === "groom" || paw.mode === "gamepad" || paw.mode === "stretch" || paw.mode === "knead" || paw.mode === "treat") {
        paw.mode = heldKey ? "poke" : "idle";
      }
      if (paw.mode === "mouse") {
        if (this.tabletActive && this.catBreed !== "dafeiyu") {
          const tm = this.getTablet2DMetrics();
          paw.target = {
            x: tm.nibX + 8.5,
            y: tm.nibY - 12.5 + this.mouseLeftPress * 3.2
          };
        } else {
          const lrBias = this.mouseLeftPress - this.mouseRightPress;
          const anyClickPress = Math.max(this.mouseLeftPress, this.mouseRightPress, this.mouseMiddlePress);
          paw.target = this.pad.enabled ? this.padWorldPoint() : {
            x: liveMouseX + 1.2 + lrBias * 6.4,
            y: liveMouseY - 11.5 + anyClickPress * 3.6
          };
        }
        const stillHolding = this.mouseLeftDown || this.mouseRightDown || this.mouseMiddleDown || this.pad.enabled && this.pad.points.length > 0 || now - this.lastMouseMoveAt < 2200;
        if (!stillHolding) {
          paw.mode = heldKey ? "poke" : "idle";
        }
      } else if (paw.mode !== "privacy" && paw.mode !== "scruff" && paw.mode !== "peek" && paw.mode !== "groom" && paw.mode !== "gamepad" && paw.mode !== "stretch" && paw.mode !== "knead" && paw.mode !== "treat") {
        if (heldKey) {
          paw.mode = "poke";
          paw.target = { x: heldKey.x, y: heldKey.y };
          paw.pokeTime = Math.min(paw.pokeTime + dt, 0.1);
          paw.lastActiveAt = now;
        } else if (paw.mode === "poke") {
          paw.pokeTime += dt;
          if (paw.pokeTime > 0.13) {
            if (paw.side === "left" && (this.mouseLeftDown || this.mouseRightDown || now - this.lastMouseMoveAt < 450)) {
              paw.mode = "mouse";
            } else if (now - this.lastAnyKeyAt < 650 || this.heldKeys.size > 0) {
              paw.mode = "curled";
            } else {
              paw.mode = "idle";
            }
          }
        } else if (paw.mode === "curled") {
          if (now - this.lastAnyKeyAt > 680 && this.heldKeys.size === 0) {
            paw.mode = "idle";
          }
        }
        if (paw.mode === "curled") {
          paw.target = this.getLiveCurledPawPos(paw, 0);
        } else if (paw.mode === "idle") {
          const baseSp = this.spinePoint(1, 0);
          paw.target = { x: baseSp.x + (paw.side === "left" ? -19 : 19), y: baseSp.y };
        }
      }
      const followRate = paw.mode === "poke" ? 42 : paw.mode === "gamepad" ? 38 : paw.mode === "mouse" ? 32 : paw.mode === "curled" ? 30 : paw.mode === "privacy" ? 28 : paw.mode === "groom" || paw.mode === "knead" || paw.mode === "scruff" ? 24 : 26;
      const follow = 1 - Math.exp(-followRate * dt);
      paw.pos.x += (paw.target.x - paw.pos.x) * follow;
      paw.pos.y += (paw.target.y - paw.pos.y) * follow;
      paw.vel.x = 0;
      paw.vel.y = 0;
      const distToTarget = Math.hypot(paw.target.x - paw.pos.x, paw.target.y - paw.pos.y);
      const wantIdle = paw.mode === "idle" && (paw.idleWeight > 0.25 || distToTarget < 14) ? 1 : 0;
      const wantCurl = paw.mode === "curled" && (paw.curlWeight > 0.25 || distToTarget < 18) ? 1 : 0;
      const settleRate = 1 - Math.exp(-32 * dt);
      if (paw.mode !== "idle") {
        paw.idleWeight = 0;
      } else {
        paw.idleWeight += (wantIdle - paw.idleWeight) * settleRate;
      }
      if (paw.mode !== "curled") {
        paw.curlWeight = 0;
      } else {
        paw.curlWeight += (wantCurl - paw.curlWeight) * settleRate;
      }
      if (paw.idleWeight > 0.992) paw.idleWeight = 1;
      else if (paw.idleWeight < 8e-3) paw.idleWeight = 0;
      if (paw.curlWeight > 0.992) paw.curlWeight = 1;
      else if (paw.curlWeight < 8e-3) paw.curlWeight = 0;
      if (paw.mode === "poke") {
        const clamped = this.clampToKeyboardSurface(paw.pos);
        if (clamped.y < paw.pos.y || Math.abs(clamped.x - paw.pos.x) > 0.01) {
          paw.pos.x = clamped.x;
          paw.pos.y = Math.min(paw.pos.y, clamped.y);
        }
      }
      paw.impactSquash = Math.max(0, paw.impactSquash - dt * 7.5);
      const smearDecay = paw.mode === "idle" || paw.mode === "curled" ? 14 : 3.8;
      for (const s of paw.smears) {
        s.alpha -= dt * smearDecay;
      }
      paw.smears = paw.smears.filter((s) => s.alpha > 0.02);
    }
    // ---- High-fidelity true-scale rendering ----
    render() {
      var _a, _b, _c, _d, _e, _f, _g, _h;
      const ctx = this.ctx;
      const cw = this.canvas.width;
      const ch = this.canvas.height;
      if (this.chromaKeyBg) {
        ctx.fillStyle = this.chromaKeyBg;
        ctx.fillRect(0, 0, cw, ch);
      } else {
        ctx.clearRect(0, 0, cw, ch);
      }
      ctx.save();
      const { offsetX, offsetY, uniformScale } = this.getViewportTransform();
      ctx.translate(offsetX, offsetY);
      ctx.scale(uniformScale, uniformScale);
      const breath = Math.sin(this.breathPhase) * (1 + this.sleepAmount * 0.65);
      const purrShift = this.squintAmount > 0.4 ? Math.sin(this.elapsed * 22) * 0.45 * this.squintAmount : 0;
      if (this.catBreed === "dafeiyu") {
        const now = performance.now();
        const layout = this.buildDaFeiYuLayout();
        const peekP2 = Math.max(0, Math.min(1, this.peekAmount));
        const dafeiyuFishingScene = Boolean(this.fishing2dHook && !this.treatActive);
        if (dafeiyuFishingScene && this.fishing2dHook) {
          const pierFootY = this.catBaseY + ((_a = this.fishing2dHook.catOffsetY) != null ? _a : -42);
          const m = this.dafeiyu.computeFishingMetrics(
            now,
            layout,
            this.fishing2dPose,
            this.catCenterX,
            pierFootY
          );
          const dfRc = {
            ctx,
            logicalW: this.logicalW,
            logicalH: this.logicalH,
            isDaFeiYu: true,
            catCenterX: this.catCenterX,
            catBaseY: pierFootY,
            catShiftY: 0,
            headX: m.headX,
            headY: m.headY,
            crownX: m.crownX,
            crownY: m.crownY,
            headTilt: m.headTilt,
            faceTurnX: 0,
            leftShoulder: m.leftShoulder,
            rightShoulder: m.rightShoulder,
            breath,
            dt: this.lastDt,
            drawArm: (side, sx, sy, px, py, squash = 0) => {
              this.dafeiyu.drawFishingArm(ctx, side, sx, sy, px, py, squash);
            }
          };
          this.fishing2dHook.drawBackground(dfRc);
          this.dafeiyu.renderFishingBody(
            ctx,
            now,
            layout,
            this.fishing2dPose,
            this.catCenterX,
            pierFootY
          );
          if (!this.privacyMode) {
            (_c = (_b = this.fishing2dHook).drawHeadOverlay) == null ? void 0 : _c.call(_b, dfRc);
            this.fishing2dHook.drawForeground(dfRc);
          }
          ctx.restore();
          return;
        }
        ctx.save();
        if (peekP2 > 4e-3) {
          const { tx, ty, rot, pivotX, pivotY } = this.peekTransform;
          ctx.translate(pivotX + tx, pivotY + ty);
          ctx.rotate(rot);
          ctx.translate(-pivotX, -pivotY);
        }
        this.dafeiyu.renderBody(ctx, now, layout, peekP2);
        if (this.crownVisible && !this.privacyMode && !this.treatActive && peekP2 < 0.35) {
          const anchor = this.dafeiyu.getDesktopCrownAnchor(now, layout);
          drawGoldenCrown2D(ctx, anchor.x, anchor.y - 8, anchor.tilt, this.elapsed * 2.2, 0.92);
        }
        ctx.restore();
        if (peekP2 < 0.78) {
          ctx.save();
          if (peekP2 > 0.01) {
            ctx.globalAlpha = Math.max(0, 1 - peekP2 * 1.35);
            ctx.translate(0, peekP2 * 54);
          }
          if (this.mouseVisible) {
            this.drawMiniMouse(ctx);
          }
          this.drawKeyboard(ctx);
          if (this.mouseVisible) {
            this.drawPadClick(ctx);
          }
          ctx.restore();
        }
        if (peekP2 < 0.35) {
          ctx.save();
          if (peekP2 > 4e-3) {
            const { tx, ty, rot, pivotX, pivotY } = this.peekTransform;
            ctx.translate(pivotX + tx, pivotY + ty);
            ctx.rotate(rot);
            ctx.translate(-pivotX, -pivotY);
          }
          if (peekP2 > 0.01) {
            ctx.globalAlpha = Math.max(0, 1 - peekP2 * 3);
          }
          this.dafeiyu.renderForeground(ctx, this.lastDt, now, layout);
          if (this.treatPopScale > 0.01) {
            this.drawTreatStick2D(ctx);
          }
          ctx.restore();
        }
        if (peekP2 > 0.22) {
          const s = Math.max(1e-3, uniformScale);
          const leftEdge = -offsetX / s;
          const rightEdge = (cw - offsetX) / s;
          const topEdge = -offsetY / s;
          const bottomEdge = (ch - offsetY) / s;
          const midY = (topEdge + bottomEdge) * 0.5;
          const isLeft = this.peekVisualEdge === "left";
          const edgeX = isLeft ? leftEdge : rightEdge;
          this.dafeiyu.renderEdgePeekHands(ctx, edgeX, midY, isLeft, peekP2, now);
        }
        if (this.showKeyBubbles && !this.privacyMode && peekP2 < 0.4) {
          this.drawKeyBubbles(ctx);
          this.drawMouseBadges(ctx);
        }
        ctx.restore();
        return;
      }
      const peekP = Math.max(0, Math.min(1, this.peekAmount));
      const fishing2dScene = Boolean(this.fishing2dHook && !this.treatActive);
      const fishing2dActive = Boolean(fishing2dScene && !this.privacyMode);
      let fishingRc = null;
      if (fishing2dScene && this.fishing2dHook) {
        const catShiftY = ((_d = this.fishing2dHook.catOffsetY) != null ? _d : 0) + ((_f = (_e = this.fishing2dPose) == null ? void 0 : _e.hopY) != null ? _f : 0);
        const headCenter = this.spinePoint(0.24, breath);
        const crownRelY = this.spinePoint(0.11, breath).y - headCenter.y;
        const hcx = headCenter.x + purrShift;
        const hcy = headCenter.y;
        const crownPt = {
          x: hcx - crownRelY * Math.sin(this.headTilt),
          y: hcy + crownRelY * Math.cos(this.headTilt)
        };
        const lSh = this.getLiveShoulder(this.leftPaw, breath);
        const rSh = this.getLiveShoulder(this.rightPaw, breath);
        fishingRc = {
          ctx,
          logicalW: this.logicalW,
          logicalH: this.logicalH,
          isDaFeiYu: false,
          catCenterX: this.catCenterX,
          catBaseY: this.catBaseY,
          catShiftY,
          headX: hcx,
          headY: hcy,
          crownX: crownPt.x,
          crownY: crownPt.y,
          headTilt: this.headTilt,
          faceTurnX: this.faceTurnX,
          leftShoulder: lSh,
          rightShoulder: rSh,
          breath,
          dt: this.lastDt,
          drawArm: (side, sx, sy, px, py, squash = 0) => {
            this.drawPlumpCatArm(ctx, side, sx, sy, px, py, squash, true);
          }
        };
        this.fishing2dHook.drawBackground(fishingRc);
      } else if (peekP < 0.78) {
        if (this.gamepadActive) {
          this.drawGamepad2D(ctx, peekP);
        } else {
          ctx.save();
          if (peekP > 0.01) {
            ctx.globalAlpha = Math.max(0, 1 - peekP * 1.35);
            ctx.translate(0, peekP * 54);
          }
          if (this.tabletActive) {
            this.drawDrawingTablet(ctx);
          } else if (this.mouseVisible) {
            this.drawMiniMouse(ctx);
          }
          this.drawKeyboard(ctx);
          if (!this.tabletActive && this.mouseVisible) this.drawPadClick(ctx);
          ctx.restore();
        }
      }
      ctx.save();
      if (fishingRc && fishingRc.catShiftY !== 0) {
        ctx.translate(0, fishingRc.catShiftY);
      }
      if (peekP > 4e-3 && !fishingRc) {
        const { tx, ty, rot, pivotX, pivotY } = this.peekTransform;
        ctx.translate(pivotX + tx, pivotY + ty);
        ctx.rotate(rot);
        ctx.translate(-pivotX, -pivotY);
      }
      if (peekP < 0.55) {
        ctx.save();
        if (peekP > 0.02 && !fishingRc) ctx.globalAlpha = Math.max(0, 1 - peekP * 1.9);
        this.drawTail(ctx);
        ctx.restore();
      }
      this.drawCatBody(ctx, breath, purrShift);
      const drawCollarNameTag = () => {
        var _a2, _b2;
        if (!this.nameTag2d.isCollarActive()) return;
        const neckPt = this.spinePoint(0.38, breath);
        this.nameTag2d.step(this.lastDt, neckPt.x + purrShift, this.scruffSwing, this.scruffAmount);
        const chub = (_b2 = (_a2 = this.customSkin) == null ? void 0 : _a2.contour.bodyChubbiness) != null ? _b2 : 1;
        this.nameTag2d.drawCollarTag(ctx, neckPt.x + purrShift, neckPt.y, 52 * chub, this.headTilt);
      };
      const pawsCoverCollar = fishing2dActive || this.privacyMode && peekP < 0.25 || this.leftPaw.mode === "privacy" || this.rightPaw.mode === "privacy" || this.leftPaw.mode === "groom" || this.rightPaw.mode === "groom" || this.treatPopScale > 0.01;
      if (pawsCoverCollar) {
        drawCollarNameTag();
      }
      if (fishing2dActive && fishingRc && this.fishing2dHook) {
        (_h = (_g = this.fishing2dHook).drawHeadOverlay) == null ? void 0 : _h.call(_g, fishingRc);
        this.fishing2dHook.drawForeground(fishingRc);
      } else {
        if (!fishingRc && !this.gamepadActive && this.tabletActive && peekP < 0.78) {
          this.drawTabletStylus(ctx, peekP);
        }
        if (!fishingRc && this.treatPopScale > 0.01 && peekP < 0.35) {
          this.drawTreatStick2D(ctx);
        }
        this.drawPaw(ctx, this.leftPaw, breath);
        this.drawPaw(ctx, this.rightPaw, breath);
      }
      if (!pawsCoverCollar) {
        drawCollarNameTag();
      }
      if (!fishingRc) {
        if (this.crownVisible && !this.privacyMode && !this.treatActive && peekP < 0.35) {
          const headCenter = this.spinePoint(0.24, breath);
          const crownRelY = this.spinePoint(0.11, breath).y - headCenter.y;
          const hcx = headCenter.x + purrShift;
          const hcy = headCenter.y;
          const cx = hcx - crownRelY * Math.sin(this.headTilt);
          const cy = hcy + crownRelY * Math.cos(this.headTilt);
          drawGoldenCrown2D(ctx, cx, cy - 10, this.headTilt, this.elapsed * 2.2, 0.95);
        }
        this.drawCatAliveFx(ctx, performance.now(), breath);
      }
      ctx.restore();
      if (peekP > 0.22 && !fishingRc) {
        this.drawScreenEdgePeekPaws(ctx, peekP);
      }
      if (this.showKeyBubbles && !this.privacyMode && !this.gamepadActive && !fishingRc && peekP < 0.4) {
        this.drawKeyBubbles(ctx);
        this.drawMouseBadges(ctx);
      }
      ctx.restore();
    }
    onTailDeskSlam(now) {
      this.lastSlamAt = now;
      const hipRight = this.spinePoint(0.84, 0);
      const slamX = Math.min(this.logicalW - 22, hipRight.x + 132);
      const slamY = hipRight.y + 30;
      this.fxParticles.push({
        kind: "bang",
        x: slamX,
        y: slamY - 4,
        vx: 0,
        vy: -8,
        size: 16,
        createdAt: now,
        lifetime: 240
      });
      for (const s of [-1, 0, 1]) {
        this.fxParticles.push({
          kind: "dust",
          x: slamX + s * 6,
          y: slamY,
          vx: s * 36 + (Math.random() - 0.5) * 14,
          vy: -24 - Math.random() * 18,
          size: 6.5 + Math.random() * 2.5,
          createdAt: now,
          lifetime: 460
        });
      }
      this.deskHopSpring.kick(-38);
      this.squashSpring.kick(2.4);
    }
    drawCatAliveFx(ctx, now, breath) {
      if (this.crossAmount > 0.12 && !this.privacyMode) {
        const headPt = this.spinePoint(0.18, breath);
        const slamPulse = 1 + 0.24 * Math.max(0, 1 - (now - this.lastSlamAt) / 250);
        const sc = this.crossAmount * slamPulse;
        ctx.save();
        ctx.translate(headPt.x - 57 + this.faceTurnX * 0.4, headPt.y - 34);
        ctx.rotate(-0.14);
        ctx.scale(sc, sc);
        ctx.globalAlpha = Math.min(1, this.crossAmount * 1.1);
        ctx.lineCap = "round";
        const drawVein = (color, width) => {
          ctx.strokeStyle = color;
          ctx.lineWidth = width;
          const r = 5.2;
          const off = 6;
          ctx.beginPath();
          ctx.arc(-off, -off, r, 0.05 * Math.PI, 0.45 * Math.PI);
          ctx.stroke();
          ctx.beginPath();
          ctx.arc(off, -off, r, 0.55 * Math.PI, 0.95 * Math.PI);
          ctx.stroke();
          ctx.beginPath();
          ctx.arc(off, off, r, 1.05 * Math.PI, 1.45 * Math.PI);
          ctx.stroke();
          ctx.beginPath();
          ctx.arc(-off, off, r, 1.55 * Math.PI, 1.95 * Math.PI);
          ctx.stroke();
        };
        drawVein("#fbfaf3", 5.2);
        drawVein("#e2483d", 2.6);
        ctx.restore();
      }
      if (this.dizzyAmount > 0.08 && !this.privacyMode && this.catBreed !== "dafeiyu") {
        const headPt = this.spinePoint(0.14, breath);
        const cx = headPt.x + this.faceTurnX * 0.35;
        const cy = headPt.y - 30;
        const fade = Math.min(1, this.dizzyAmount * 1.15);
        ctx.save();
        ctx.globalAlpha = fade * 0.42;
        ctx.strokeStyle = "#ffe566";
        ctx.lineWidth = 1.4;
        ctx.setLineDash([4, 5]);
        ctx.beginPath();
        ctx.ellipse(cx, cy, 42, 11.5, this.headTilt * 0.45, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);
        for (let i = 0; i < 3; i++) {
          const ang = this.dizzyStarPhase + i * Math.PI * 2 / 3;
          const depth = 0.5 + 0.5 * Math.sin(ang);
          const sx = cx + Math.cos(ang) * 42;
          const sy = cy + Math.sin(ang) * 11.5;
          const rOuter = (6.4 + depth * 2.6) * (0.65 + 0.35 * fade);
          const rInner = rOuter * 0.44;
          ctx.save();
          ctx.translate(sx, sy);
          ctx.rotate(this.dizzyStarPhase * 1.3 + i);
          ctx.globalAlpha = fade * (0.58 + 0.42 * depth);
          ctx.beginPath();
          for (let k = 0; k < 10; k++) {
            const a = k / 10 * Math.PI * 2 - Math.PI / 2;
            const rad = k % 2 === 0 ? rOuter : rInner;
            const px = Math.cos(a) * rad;
            const py = Math.sin(a) * rad;
            if (k === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
          }
          ctx.closePath();
          ctx.fillStyle = "#ffe14d";
          ctx.strokeStyle = "#251d14";
          ctx.lineWidth = 1.6;
          ctx.lineJoin = "round";
          ctx.fill();
          ctx.stroke();
          ctx.restore();
        }
        ctx.restore();
      }
      for (const fx of this.fxParticles) {
        const age = now - fx.createdAt;
        const u = Math.max(0, Math.min(1, age / fx.lifetime));
        ctx.save();
        if (fx.kind === "bang") {
          const s = fx.size * (0.55 + 0.65 * Math.min(1, u / 0.35));
          const alpha = u < 0.45 ? 1 : Math.max(0, 1 - (u - 0.45) / 0.55);
          ctx.globalAlpha = alpha;
          ctx.translate(fx.x, fx.y);
          ctx.beginPath();
          for (let i = 0; i < 16; i++) {
            const a = i / 16 * Math.PI * 2;
            const rad = i % 2 === 0 ? s : s * 0.46;
            if (i === 0) ctx.moveTo(Math.cos(a) * rad, Math.sin(a) * rad);
            else ctx.lineTo(Math.cos(a) * rad, Math.sin(a) * rad);
          }
          ctx.closePath();
          ctx.fillStyle = "#fbfaf3";
          ctx.strokeStyle = "#1d1d1b";
          ctx.lineWidth = 2;
          ctx.fill();
          ctx.stroke();
        } else if (fx.kind === "dust") {
          const r = fx.size * (0.65 + 0.85 * u);
          ctx.globalAlpha = 0.85 * (1 - u);
          ctx.fillStyle = "#f4f1e6";
          ctx.strokeStyle = "#b9b4a4";
          ctx.lineWidth = 1.4;
          ctx.beginPath();
          ctx.arc(fx.x, fx.y, r, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
        } else if (fx.kind === "z") {
          const swayX = Math.sin(age * 28e-4) * 6.5;
          const sc = 0.72 + u * 0.55;
          const alpha = Math.min(1, u / 0.16) * Math.max(0, Math.min(1, (1 - u) / 0.25));
          ctx.globalAlpha = alpha;
          ctx.translate(fx.x + swayX, fx.y);
          ctx.scale(sc, sc);
          ctx.font = '800 18px "Comic Sans MS", "Segoe UI", system-ui, sans-serif';
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          ctx.lineJoin = "round";
          ctx.lineWidth = 4.2;
          ctx.strokeStyle = "#1d1d1b";
          ctx.strokeText("Z", 0, 0);
          ctx.fillStyle = "#fbfaf3";
          ctx.fillText("Z", 0, 0);
        } else if (fx.kind === "heart") {
          const swayX = Math.sin(age * 55e-4) * 5;
          const pop = Math.min(1, u / 0.18);
          const sc = (0.65 + 0.45 * pop) * (1 - u * 0.15);
          const alpha = pop * Math.max(0, Math.min(1, (1 - u) / 0.3));
          ctx.globalAlpha = alpha;
          ctx.translate(fx.x + swayX, fx.y);
          ctx.scale(sc, sc);
          const r = fx.size * 0.55;
          ctx.beginPath();
          ctx.moveTo(0, r * 0.9);
          ctx.bezierCurveTo(-r * 1.45, -r * 0.1, -r * 1.1, -r * 1.35, 0, -r * 0.45);
          ctx.bezierCurveTo(r * 1.1, -r * 1.35, r * 1.45, -r * 0.1, 0, r * 0.9);
          ctx.closePath();
          ctx.fillStyle = "#ffcb52";
          ctx.strokeStyle = "#241f1c";
          ctx.lineWidth = 1.9;
          ctx.lineJoin = "round";
          ctx.fill();
          ctx.stroke();
        } else if (fx.kind === "sparkle") {
          const pop = Math.sin(u * Math.PI);
          const s = fx.size * (0.4 + 0.75 * pop);
          ctx.globalAlpha = Math.max(0, pop);
          ctx.translate(fx.x, fx.y);
          ctx.rotate(u * 0.75);
          ctx.beginPath();
          for (let i = 0; i < 8; i++) {
            const a = i / 8 * Math.PI * 2;
            const rad = i % 2 === 0 ? s : s * 0.28;
            if (i === 0) ctx.moveTo(Math.cos(a) * rad, Math.sin(a) * rad);
            else ctx.lineTo(Math.cos(a) * rad, Math.sin(a) * rad);
          }
          ctx.closePath();
          ctx.fillStyle = "#fff5b8";
          ctx.strokeStyle = "#332e22";
          ctx.lineWidth = 1.35;
          ctx.fill();
          ctx.stroke();
        } else if (fx.kind === "sneeze") {
          const sc = 0.55 + u * 0.8;
          ctx.globalAlpha = Math.max(0, (1 - u) * 0.92);
          ctx.translate(fx.x, fx.y);
          ctx.scale(sc, sc);
          ctx.strokeStyle = "#fbfaf3";
          ctx.lineWidth = 3.2;
          ctx.lineCap = "round";
          ctx.beginPath();
          ctx.arc(0, 0, fx.size * 0.55, 0, Math.PI * 2);
          ctx.stroke();
          ctx.fillStyle = "#e7f5ff";
          ctx.fill();
        }
        ctx.restore();
      }
    }
    drawTail(ctx) {
      const now = performance.now();
      const act = this.idleAct;
      const actU = act ? Math.max(0, Math.min(1, (now - act.t0) / act.dur)) : 0;
      const tailFlick = act && act.kind === "tail" ? Math.sin(actU * Math.PI * 2) * 7.5 : 0;
      const curiousTwitch = this.curiousAmount > 0.05 ? Math.sin(this.elapsed * 14.5) * 4.2 * Math.min(1, this.curiousAmount) : 0;
      const swayAmp = (1.4 + this.typingEnergy * 2.2) * (1 - this.sleepAmount * 0.85);
      const gentleDrift = Math.sin(this.tailDriftPhase) * swayAmp;
      const hipRight = this.spinePoint(0.84, 0);
      const startX = hipRight.x + 56;
      const startY = hipRight.y - 2 + this.sleepAmount * 14;
      let restCp1X = startX + 34;
      let restCp1Y = startY + 4 + gentleDrift * 0.25;
      let restCp2X = startX + 38;
      let restCp2Y = startY - 34 + gentleDrift * 0.45;
      let restEndX = startX + 70 + gentleDrift * 0.35 + tailFlick * 0.4;
      let restEndY = startY - 35 + gentleDrift + tailFlick + curiousTwitch;
      if (this.sleepAmount > 0.01) {
        const sl = this.sleepAmount;
        const slCp1X = startX + 42;
        const slCp1Y = startY + 14;
        const slCp2X = startX + 54;
        const slCp2Y = startY + 28;
        const slEndX = startX + 26;
        const slEndY = startY + 26;
        restCp1X += (slCp1X - restCp1X) * sl;
        restCp1Y += (slCp1Y - restCp1Y) * sl;
        restCp2X += (slCp2X - restCp2X) * sl;
        restCp2Y += (slCp2Y - restCp2Y) * sl;
        restEndX += (slEndX - restEndX) * sl;
        restEndY += (slEndY - restEndY) * sl;
      }
      if (this.stretchAmount > 0.01) {
        const st = this.stretchAmount;
        const quiver = Math.sin(this.elapsed * 20) * 3.2 * st;
        restCp1X += (startX + 24 - restCp1X) * st;
        restCp1Y += (startY - 26 - restCp1Y) * st;
        restCp2X += (startX + 44 - restCp2X) * st;
        restCp2Y += (startY - 76 - restCp2Y) * st;
        restEndX += (startX + 26 + quiver - restEndX) * st;
        restEndY += (startY - 82 - restEndY) * st;
      }
      if (this.scruffAmount > 0.01) {
        const sc = Math.min(1, this.scruffAmount);
        const sw = this.scruffSwing * 36;
        restCp1X += (startX + 22 + sw * 0.4 - restCp1X) * sc;
        restCp1Y += (startY + 20 - restCp1Y) * sc;
        restCp2X += (startX + 28 + sw * 0.8 - restCp2X) * sc;
        restCp2Y += (startY + 42 - restCp2Y) * sc;
        restEndX += (startX + 18 + sw - restEndX) * sc;
        restEndY += (startY + 52 - restEndY) * sc;
      }
      if (this.tailRecoil > 0.01) {
        const tr = Math.min(1, this.tailRecoil);
        restCp1X += (startX + 14 - restCp1X) * tr;
        restCp1Y += (startY + 12 - restCp1Y) * tr;
        restCp2X += (startX + 18 - restCp2X) * tr;
        restCp2Y += (startY + 22 - restCp2Y) * tr;
        restEndX += (startX - 4 - restEndX) * tr;
        restEndY += (startY + 18 - restEndY) * tr;
      }
      const r = Math.max(0, Math.min(1, this.catTail.reach));
      const smoothR = r * r * (3 - 2 * r);
      const thumpBlend = this.crossAmount * (1 - smoothR);
      if (thumpBlend > 0.01) {
        const lift = this.thumpLift;
        const lash = this.thumpLash;
        const maxEdge = this.logicalW - 18;
        const thCp1X = Math.min(maxEdge, startX + 36);
        const thCp1Y = startY + 14 - lift * 16;
        const thCp2X = Math.min(maxEdge, startX + 64 - lift * 10);
        const thCp2Y = startY + 24 - lift * 52;
        const thEndX = Math.min(maxEdge, startX + 78 - lift * 16 + lash * 6);
        const thEndY = startY + 30 - lift * 76;
        restCp1X += (thCp1X - restCp1X) * thumpBlend;
        restCp1Y += (thCp1Y - restCp1Y) * thumpBlend;
        restCp2X += (thCp2X - restCp2X) * thumpBlend;
        restCp2Y += (thCp2Y - restCp2Y) * thumpBlend;
        restEndX += (thEndX - restEndX) * thumpBlend;
        restEndY += (thEndY - restEndY) * thumpBlend;
      }
      const patEndX = this.catTail.tipX;
      const patEndY = this.catTail.tipY - this.catTail.hover - 2;
      const maxEdgeX = this.logicalW - 14;
      const crossLeft = this.tailCrossLeft;
      const isGpFrontTrigger = this.gamepadActive && patEndY > this.kbCenterY + 18;
      const isGpFaceDpad = this.gamepadActive && !isGpFrontTrigger;
      const nearCp1X = Math.min(maxEdgeX, Math.max(startX + (isGpFaceDpad ? 56 : 44), patEndX + 32));
      const nearCp1Y = isGpFaceDpad ? startY + 26 : startY - 12 - this.catTail.hover * 0.35;
      const nearCp2X = Math.min(maxEdgeX, Math.max(startX + (isGpFaceDpad ? 62 : 54), patEndX + 44));
      const nearCp2Y = isGpFaceDpad ? patEndY + 26 : Math.min(startY + 24, (startY + patEndY) * 0.5 - 30 - this.catTail.hover * 0.55);
      const farCp1X = Math.min(maxEdgeX, startX + 56);
      const farCp1Y = startY + 36 - this.catTail.hover * 0.25;
      const farCp2X = (startX + patEndX) * 0.5 + 24;
      const farCp2Y = isGpFrontTrigger ? Math.max(patEndY + 16, this.kbCenterY + 42) : Math.max(this.kbCenterY - this.kbHeight * 0.34, patEndY - 22 - this.catTail.hover * 0.45);
      const patCp1X = nearCp1X + (farCp1X - nearCp1X) * crossLeft;
      const patCp1Y = nearCp1Y + (farCp1Y - nearCp1Y) * crossLeft;
      const patCp2X = nearCp2X + (farCp2X - nearCp2X) * crossLeft;
      const patCp2Y = nearCp2Y + (farCp2Y - nearCp2Y) * crossLeft;
      const cp1X = restCp1X + (patCp1X - restCp1X) * smoothR;
      const cp1Y = restCp1Y + (patCp1Y - restCp1Y) * smoothR;
      const cp2X = restCp2X + (patCp2X - restCp2X) * smoothR;
      const cp2Y = restCp2Y + (patCp2Y - restCp2Y) * smoothR;
      const endX = restEndX + (patEndX - restEndX) * smoothR;
      const endY = restEndY + (patEndY - restEndY) * smoothR;
      const tipAngle = Math.atan2(endY - cp2Y, endX - cp2X);
      const tipSquash = this.catTail.impactSquash * smoothR;
      this.liveTailCurvePts = [];
      for (const u of [0.22, 0.36, 0.5, 0.64, 0.78, 0.9, 1]) {
        const m = 1 - u;
        this.liveTailCurvePts.push({
          x: m * m * m * startX + 3 * m * m * u * cp1X + 3 * m * u * u * cp2X + u * u * u * endX,
          y: m * m * m * startY + 3 * m * m * u * cp1Y + 3 * m * u * u * cp2Y + u * u * u * endY
        });
      }
      ctx.save();
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      if (smoothR > 0.35) {
        const prox = Math.max(0, 1 - this.catTail.hover / 28);
        const shadowA = smoothR * prox * 0.34;
        if (shadowA > 0.02) {
          ctx.fillStyle = `rgba(18, 22, 32, ${shadowA.toFixed(3)})`;
          ctx.beginPath();
          ctx.ellipse(
            this.catTail.tipX,
            this.catTail.tipY + 3.5,
            12.5 + tipSquash * 3.5,
            6.2 + tipSquash * 1.4,
            0,
            0,
            Math.PI * 2
          );
          ctx.fill();
        }
      }
      if (this.customSkin) {
        const s = this.customSkin;
        const tailW = s.tailFluffy ? 20 : 16;
        if (s.outlineColor) {
          if (!this.chromaKeyBg) {
            ctx.shadowColor = "rgba(30, 32, 40, 0.22)";
            ctx.shadowBlur = 0;
            ctx.shadowOffsetY = 1.5;
          }
          ctx.strokeStyle = s.outlineColor;
          ctx.lineWidth = tailW + 3.4;
          ctx.beginPath();
          ctx.moveTo(startX, startY);
          ctx.bezierCurveTo(cp1X, cp1Y, cp2X, cp2Y, endX, endY);
          ctx.stroke();
          ctx.shadowBlur = 0;
          ctx.shadowOffsetY = 0;
        } else if (!this.chromaKeyBg) {
          ctx.shadowColor = "rgba(18, 17, 18, 0.42)";
          ctx.shadowBlur = 0;
        }
        const tailGrad = ctx.createLinearGradient(startX, startY, endX, endY);
        tailGrad.addColorStop(0, s.tailColor);
        tailGrad.addColorStop(1, s.tailTipColor);
        ctx.strokeStyle = tailGrad;
        ctx.lineWidth = tailW;
        ctx.beginPath();
        ctx.moveTo(startX, startY);
        ctx.bezierCurveTo(cp1X, cp1Y, cp2X, cp2Y, endX, endY);
        ctx.stroke();
        if (s.tailFluffy) {
          ctx.fillStyle = s.tailTipColor;
          ctx.beginPath();
          ctx.ellipse(
            endX + Math.cos(tipAngle) * 1.2,
            endY + Math.sin(tipAngle) * 1.2,
            11.8 * (1 + tipSquash * 0.14),
            10.2 * (1 - tipSquash * 0.1),
            tipAngle,
            0,
            Math.PI * 2
          );
          ctx.fill();
        } else if (tipSquash > 0.05) {
          ctx.fillStyle = s.tailTipColor;
          ctx.beginPath();
          ctx.ellipse(
            endX,
            endY,
            tailW * 0.54 * (1 + tipSquash * 0.16),
            tailW * 0.5 * (1 - tipSquash * 0.12),
            tipAngle,
            0,
            Math.PI * 2
          );
          ctx.fill();
        }
        if (s.tailStripes && (s.stripeColor || s.tailTipColor)) {
          const ringColor = s.stripeColor || s.tailTipColor;
          ctx.strokeStyle = ringColor;
          ctx.lineWidth = 3.2;
          ctx.shadowBlur = 0;
          for (const t2 of [0.24, 0.44, 0.64, 0.82]) {
            const mt = 1 - t2;
            const bx = mt * mt * mt * startX + 3 * mt * mt * t2 * cp1X + 3 * mt * t2 * t2 * cp2X + t2 * t2 * t2 * endX;
            const by = mt * mt * mt * startY + 3 * mt * mt * t2 * cp1Y + 3 * mt * t2 * t2 * cp2Y + t2 * t2 * t2 * endY;
            const tx = 3 * mt * mt * (cp1X - startX) + 6 * mt * t2 * (cp2X - cp1X) + 3 * t2 * t2 * (endX - cp2X);
            const ty = 3 * mt * mt * (cp1Y - startY) + 6 * mt * t2 * (cp2Y - cp1Y) + 3 * t2 * t2 * (endY - cp2Y);
            const tLen = Math.max(1, Math.hypot(tx, ty));
            const nx = -ty / tLen * (tailW * 0.42);
            const ny = tx / tLen * (tailW * 0.42);
            ctx.beginPath();
            ctx.moveTo(bx - nx, by - ny);
            ctx.lineTo(bx + nx, by + ny);
            ctx.stroke();
          }
        }
        ctx.restore();
        return;
      }
      if (this.catBreed === "ragdoll") {
        if (!this.chromaKeyBg) {
          ctx.shadowColor = "rgba(48, 38, 30, 0.22)";
          ctx.shadowBlur = 0;
          ctx.shadowOffsetY = 1.5;
        }
        ctx.strokeStyle = "#4e4239";
        ctx.lineWidth = 23.5;
        ctx.beginPath();
        ctx.moveTo(startX, startY);
        ctx.bezierCurveTo(cp1X, cp1Y, cp2X, cp2Y, endX, endY);
        ctx.stroke();
        ctx.shadowBlur = 0;
        ctx.shadowOffsetY = 0;
        const tailGrad = ctx.createLinearGradient(startX, startY, endX, endY);
        tailGrad.addColorStop(0, "#8d7e6f");
        tailGrad.addColorStop(0.5, "#726356");
        tailGrad.addColorStop(1, "#584b40");
        ctx.strokeStyle = tailGrad;
        ctx.lineWidth = 20.2;
        ctx.beginPath();
        ctx.moveTo(startX, startY);
        ctx.bezierCurveTo(cp1X, cp1Y, cp2X, cp2Y, endX, endY);
        ctx.stroke();
        ctx.fillStyle = "#584b40";
        ctx.beginPath();
        ctx.ellipse(
          endX + Math.cos(tipAngle) * 1.2,
          endY + Math.sin(tipAngle) * 1.2,
          12.2 * (1 + tipSquash * 0.14),
          10.6 * (1 - tipSquash * 0.1),
          tipAngle,
          0,
          Math.PI * 2
        );
        ctx.fill();
        ctx.strokeStyle = "rgba(246, 240, 232, 0.26)";
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.moveTo(startX + 4, startY - 4);
        ctx.bezierCurveTo(cp1X - 2, cp1Y - 4, cp2X - 3, cp2Y - 4, endX - 3, endY - 4);
        ctx.stroke();
      } else {
        ctx.strokeStyle = "#141314";
        ctx.lineWidth = 16;
        ctx.beginPath();
        ctx.moveTo(startX, startY);
        ctx.bezierCurveTo(cp1X, cp1Y, cp2X, cp2Y, endX, endY);
        ctx.stroke();
        if (tipSquash > 0.05) {
          ctx.fillStyle = "#141314";
          ctx.beginPath();
          ctx.ellipse(
            endX,
            endY,
            8.8 * (1 + tipSquash * 0.16),
            8 * (1 - tipSquash * 0.12),
            tipAngle,
            0,
            Math.PI * 2
          );
          ctx.fill();
        }
      }
      ctx.restore();
    }
    drawCatBody(ctx, breath, purrShift) {
      if (this.customSkin) {
        this.drawCustomCatBody(ctx, this.customSkin, breath, purrShift);
        return;
      }
      const isRagdoll = this.catBreed === "ragdoll";
      const catBlack = "#141314";
      const inkOutline = "#5d5148";
      const leftPts = [];
      const rightPts = [];
      const scruffSlim = Math.min(1, this.scruffAmount) * 0.14;
      const bellySwell = 1 + this.sleepAmount * 0.085 - scruffSlim;
      const headCenter = this.spinePoint(0.24, breath);
      const hcx = headCenter.x + purrShift;
      const hcy = headCenter.y;
      for (const slice of BODY_SLICES) {
        const sp = this.spinePoint(slice.t, breath);
        const widen = slice.t > 0.45 ? bellySwell : 1;
        const hw = slice.hw * widen;
        if (slice.t <= 0.38) {
          const tiltW = slice.t <= 0.3 ? 1 : (0.42 - slice.t) / 0.12;
          const ang = this.headTilt * tiltW;
          const cosA = Math.cos(ang);
          const sinA = Math.sin(ang);
          const relY = sp.y - hcy;
          const lx0 = sp.x + purrShift - hw - hcx;
          const rx0 = sp.x + purrShift + hw - hcx;
          leftPts.push({
            x: hcx + lx0 * cosA - relY * sinA,
            y: hcy + lx0 * sinA + relY * cosA
          });
          rightPts.push({
            x: hcx + rx0 * cosA - relY * sinA,
            y: hcy + rx0 * sinA + relY * cosA
          });
        } else {
          leftPts.push({ x: sp.x + purrShift - hw, y: sp.y });
          rightPts.push({ x: sp.x + purrShift + hw, y: sp.y });
        }
      }
      const crownRelY = this.spinePoint(0.11, breath).y - hcy;
      const crownPt = {
        x: hcx - crownRelY * Math.sin(this.headTilt),
        y: hcy + crownRelY * Math.cos(this.headTilt)
      };
      const basePt = this.spinePoint(1, breath);
      ctx.save();
      if (isRagdoll && !this.chromaKeyBg) {
        ctx.shadowColor = "rgba(26, 30, 40, 0.24)";
        ctx.shadowBlur = 0;
        ctx.shadowOffsetY = 2;
      }
      ctx.fillStyle = isRagdoll ? "#f7f5f0" : catBlack;
      ctx.strokeStyle = inkOutline;
      ctx.lineWidth = 1.9;
      const scruffFootDrop = Math.min(1, this.scruffAmount) * 12;
      const scruffFootSway = Math.min(1, this.scruffAmount) * this.scruffSwing * 14;
      const scruffFootRot = Math.min(1, this.scruffAmount) * this.scruffSwing * 0.24;
      const scruffFootScaleX = 1 - Math.min(1, this.scruffAmount) * 0.14;
      const scruffFootScaleY = 1 + Math.min(1, this.scruffAmount) * 0.24;
      for (const [fx, fy, rx, ry] of [
        [basePt.x - 42 + scruffFootSway, basePt.y - 3 + scruffFootDrop, 14.5 * scruffFootScaleX, 11.5 * scruffFootScaleY],
        [basePt.x + 32 + scruffFootSway, basePt.y - 1 + scruffFootDrop, 15 * scruffFootScaleX, 11.5 * scruffFootScaleY]
      ]) {
        ctx.beginPath();
        ctx.ellipse(fx, fy, rx, ry, scruffFootRot, 0, Math.PI * 2);
        ctx.fill();
        if (isRagdoll) {
          ctx.save();
          ctx.shadowBlur = 0;
          ctx.shadowOffsetY = 0;
          ctx.stroke();
          ctx.restore();
        }
      }
      const traceBodyPath = () => {
        ctx.beginPath();
        const crownCos = Math.cos(this.headTilt);
        const crownSin = Math.sin(this.headTilt);
        ctx.moveTo(leftPts[0].x + 14 * crownCos + 6 * crownSin, leftPts[0].y + 14 * crownSin - 6 * crownCos);
        ctx.quadraticCurveTo(crownPt.x, crownPt.y - 2, rightPts[0].x - 14 * crownCos + 6 * crownSin, rightPts[0].y - 14 * crownSin - 6 * crownCos);
        ctx.lineTo(rightPts[0].x, rightPts[0].y);
        for (let i = 0; i < rightPts.length - 1; i++) {
          const p0 = rightPts[i];
          const p1 = rightPts[i + 1];
          const mx = (p0.x + p1.x) * 0.5;
          const my = (p0.y + p1.y) * 0.5;
          ctx.quadraticCurveTo(p0.x, p0.y, mx, my);
        }
        const lastR = rightPts[rightPts.length - 1];
        ctx.lineTo(lastR.x, lastR.y);
        const lastL = leftPts[leftPts.length - 1];
        ctx.quadraticCurveTo(basePt.x + purrShift, basePt.y + 6, lastL.x, lastL.y);
        for (let i = leftPts.length - 1; i > 0; i--) {
          const p0 = leftPts[i];
          const p1 = leftPts[i - 1];
          const mx = (p0.x + p1.x) * 0.5;
          const my = (p0.y + p1.y) * 0.5;
          ctx.quadraticCurveTo(p0.x, p0.y, mx, my);
        }
        ctx.lineTo(leftPts[0].x, leftPts[0].y);
        ctx.closePath();
      };
      traceBodyPath();
      if (isRagdoll) {
        const furGrad = ctx.createRadialGradient(hcx, hcy + 68, 18, basePt.x, basePt.y - 60, 148);
        furGrad.addColorStop(0, "#fbf9f3");
        furGrad.addColorStop(0.68, "#f4f0e6");
        furGrad.addColorStop(1, "#e8e2d6");
        ctx.fillStyle = furGrad;
        ctx.fill();
        ctx.save();
        ctx.shadowBlur = 0;
        ctx.shadowOffsetY = 0;
        ctx.clip();
        const ragUpper = this.spinePoint(0.5, breath);
        const ragLower = this.spinePoint(0.92, breath);
        const ragTorsoTilt = Math.atan2(ragUpper.x - ragLower.x, Math.max(1, ragLower.y - ragUpper.y));
        const midTorso = this.spinePoint(0.72, breath);
        for (const sgn of [-1, 1]) {
          const flankGrad = ctx.createRadialGradient(
            midTorso.x + purrShift + sgn * 70,
            midTorso.y + 8,
            14,
            midTorso.x + purrShift + sgn * 50,
            midTorso.y + 10,
            72
          );
          flankGrad.addColorStop(0, "rgba(130, 115, 100, 0.78)");
          flankGrad.addColorStop(0.5, "rgba(156, 141, 126, 0.45)");
          flankGrad.addColorStop(0.82, "rgba(178, 165, 150, 0.14)");
          flankGrad.addColorStop(1, "rgba(190, 178, 164, 0.0)");
          ctx.fillStyle = flankGrad;
          ctx.beginPath();
          ctx.ellipse(midTorso.x + purrShift + sgn * 60, midTorso.y + 8, 52, 84, sgn * -0.14 + ragTorsoTilt, 0, Math.PI * 2);
          ctx.fill();
        }
        const neckSp = this.spinePoint(0.47, breath);
        ctx.strokeStyle = "rgba(182, 170, 156, 0.36)";
        ctx.lineWidth = 1.8;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.arc(neckSp.x + purrShift, neckSp.y - 2, 34, 0.22 * Math.PI, 0.78 * Math.PI);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(neckSp.x + purrShift - 16, neckSp.y + 18, 14, 0.18 * Math.PI, 0.72 * Math.PI);
        ctx.arc(neckSp.x + purrShift + 16, neckSp.y + 18, 14, 0.28 * Math.PI, 0.82 * Math.PI);
        ctx.stroke();
        ctx.save();
        ctx.translate(hcx, hcy);
        ctx.rotate(this.headTilt);
        const maskShift = this.faceTurnX * 0.72;
        const capGrad = ctx.createLinearGradient(0, -40, 0, 22);
        capGrad.addColorStop(0, "#8d7d6e");
        capGrad.addColorStop(0.42, "#9e8e7f");
        capGrad.addColorStop(0.84, "#b3a495");
        capGrad.addColorStop(1, "rgba(186, 173, 158, 0.14)");
        ctx.fillStyle = capGrad;
        ctx.shadowColor = "rgba(138, 122, 108, 0.45)";
        ctx.shadowBlur = 0;
        ctx.beginPath();
        ctx.moveTo(-74, -44);
        ctx.lineTo(74, -44);
        ctx.lineTo(70, 20);
        ctx.quadraticCurveTo(maskShift + 42, 18, maskShift + 26, 9);
        ctx.quadraticCurveTo(maskShift + 17, 0, maskShift + 13.5, -13);
        ctx.quadraticCurveTo(maskShift + 7, -21.5, maskShift, -22.5);
        ctx.quadraticCurveTo(maskShift - 7, -21.5, maskShift - 13.5, -13);
        ctx.quadraticCurveTo(maskShift - 17, 0, maskShift - 26, 9);
        ctx.quadraticCurveTo(maskShift - 42, 18, -70, 20);
        ctx.closePath();
        ctx.fill();
        ctx.shadowBlur = 0;
        ctx.fillStyle = "rgba(208, 194, 176, 0.58)";
        ctx.beginPath();
        ctx.ellipse(maskShift, -32, 18, 9, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "rgba(116, 100, 86, 0.40)";
        ctx.beginPath();
        ctx.ellipse(-44 + maskShift * 0.4, -10, 21, 22, -0.18, 0, Math.PI * 2);
        ctx.ellipse(44 + maskShift * 0.4, -10, 21, 22, 0.18, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
        ctx.restore();
        ctx.save();
        ctx.shadowBlur = 0;
        ctx.shadowOffsetY = 0;
        traceBodyPath();
        ctx.strokeStyle = inkOutline;
        ctx.lineWidth = 1.8;
        ctx.lineJoin = "round";
        ctx.stroke();
        ctx.restore();
      } else {
        ctx.fillStyle = catBlack;
        ctx.fill();
      }
      ctx.save();
      ctx.translate(hcx, hcy);
      ctx.rotate(this.headTilt);
      const nowEar = performance.now();
      const earAct = this.idleAct;
      const earActU = earAct && earAct.kind === "ear" ? Math.max(0, Math.min(1, (nowEar - earAct.t0) / earAct.dur)) : 0;
      const lFlick = earAct && earAct.kind === "ear" && earAct.side === -1 ? Math.sin(earActU * Math.PI * 3) * 0.24 * (1 - earActU) : 0;
      const rFlick = earAct && earAct.kind === "ear" && earAct.side === 1 ? Math.sin(earActU * Math.PI * 3) * 0.24 * (1 - earActU) : 0;
      const lTwitch = Math.sin(this.earTwitchLeft * Math.PI) * 0.12 + lFlick + this.groomEarPressLeft * 0.44;
      const rTwitch = Math.sin(this.earTwitchRight * Math.PI) * 0.12 + rFlick + this.groomEarPressRight * 0.44;
      const earPerk = this.earPerkSpring.x;
      const airplaneDrop = Math.max(0, -earPerk) * 11;
      const airplaneSpread = Math.max(0, -earPerk) * 6;
      const drawOneEar = (sideSign, twitch) => {
        ctx.save();
        ctx.translate(sideSign * (33 + airplaneSpread) + this.faceTurnX * 0.18, -28 + airplaneDrop);
        ctx.rotate(sideSign * (0.08 - earPerk + twitch));
        const earPath = () => {
          ctx.beginPath();
          ctx.moveTo(sideSign * 19, 20);
          ctx.bezierCurveTo(sideSign * 19, -8, sideSign * 12, -23, sideSign * 3, -21);
          ctx.bezierCurveTo(sideSign * -8, -18, sideSign * -16, -6, sideSign * -21, 8);
          ctx.closePath();
        };
        if (isRagdoll) {
          const earGrad = ctx.createLinearGradient(0, -23, 0, 18);
          earGrad.addColorStop(0, "#463b33");
          earGrad.addColorStop(0.42, "#625449");
          earGrad.addColorStop(0.82, "#8b7c6e");
          earGrad.addColorStop(1, "#9c8d7e");
          ctx.fillStyle = earGrad;
          earPath();
          ctx.fill();
          ctx.save();
          ctx.shadowBlur = 0;
          ctx.shadowOffsetY = 0;
          ctx.strokeStyle = "#473c34";
          ctx.lineWidth = 1.9;
          ctx.lineCap = "round";
          ctx.beginPath();
          ctx.moveTo(sideSign * 19, 17);
          ctx.bezierCurveTo(sideSign * 19, -8, sideSign * 12, -23, sideSign * 3, -21);
          ctx.bezierCurveTo(sideSign * -8, -18, sideSign * -16, -6, sideSign * -19, 5);
          ctx.stroke();
          ctx.fillStyle = "#dec4be";
          ctx.beginPath();
          ctx.moveTo(sideSign * 11, 10);
          ctx.bezierCurveTo(sideSign * 11, -3, sideSign * 7, -13, sideSign * 2, -11);
          ctx.bezierCurveTo(sideSign * -4, -9, sideSign * -9, -1, sideSign * -10, 8);
          ctx.closePath();
          ctx.fill();
          ctx.strokeStyle = "rgba(252, 249, 242, 0.90)";
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.moveTo(sideSign * -7, 6);
          ctx.quadraticCurveTo(sideSign * -1, 3, sideSign * 5, 6);
          ctx.moveTo(sideSign * -4, 10);
          ctx.quadraticCurveTo(sideSign * 2, 7.5, sideSign * 8, 10);
          ctx.stroke();
          ctx.restore();
        } else {
          ctx.fillStyle = catBlack;
          earPath();
          ctx.fill();
        }
        ctx.restore();
      };
      this.drawHeadphonesBack(ctx);
      drawOneEar(-1, lTwitch);
      drawOneEar(1, rTwitch);
      ctx.shadowBlur = 0;
      ctx.shadowOffsetY = 0;
      const wShift = this.faceTurnX * 0.72;
      const blushBoost = Math.max(this.squintAmount, this.chinAmount * 1.15, this.kneadAmount * 0.85, this.treatBlissAmt * 1.25);
      if (isRagdoll) {
        if (blushBoost > 0.12) {
          ctx.fillStyle = `rgba(244, 146, 166, ${(0.44 * Math.min(1.25, blushBoost)).toFixed(3)})`;
          ctx.beginPath();
          ctx.ellipse(wShift - 30, 13, 8.5, 4.6, -0.08, 0, Math.PI * 2);
          ctx.ellipse(wShift + 30, 13, 8.5, 4.6, 0.08, 0, Math.PI * 2);
          ctx.fill();
        }
        const mouthOpen = Math.max(this.yawnAmount, this.tailYowlAmount);
        const treatSniffY = this.treatPhase === "approach" ? Math.sin(this.treatSniffPhase) * 1.1 : this.treatPhase === "licking" ? Math.sin(this.treatLickPhase) * 0.8 : 0;
        const noseWiggleY = -1.4 * this.boopCrossEye - 1.3 * Math.max(this.yawnAmount, this.tailYowlAmount * 0.85) + treatSniffY;
        ctx.fillStyle = "#ee8e9e";
        ctx.beginPath();
        ctx.moveTo(wShift - 4.1, 9.6 + noseWiggleY);
        ctx.quadraticCurveTo(wShift, 8.5 + noseWiggleY, wShift + 4.1, 9.6 + noseWiggleY);
        ctx.quadraticCurveTo(wShift + 3.2, 13.8 + noseWiggleY, wShift, 14.3 + noseWiggleY);
        ctx.quadraticCurveTo(wShift - 3.2, 13.8 + noseWiggleY, wShift - 4.1, 9.6 + noseWiggleY);
        ctx.closePath();
        ctx.fill();
        if (mouthOpen < 0.12) {
          ctx.save();
          ctx.globalAlpha = 1 - mouthOpen / 0.12;
          ctx.strokeStyle = "rgba(72, 77, 92, 0.80)";
          ctx.lineWidth = 1.35;
          ctx.lineCap = "round";
          ctx.beginPath();
          ctx.moveTo(wShift - 5.8, 16.6);
          ctx.quadraticCurveTo(wShift - 2.9, 19.6, wShift, 16.4);
          ctx.quadraticCurveTo(wShift + 2.9, 19.6, wShift + 5.8, 16.6);
          ctx.stroke();
          ctx.restore();
        }
      } else if (this.chinAmount > 0.2 || this.privacyClose > 0.22 || this.treatBlissAmt > 0.16) {
        const blushAmt = Math.max(this.chinAmount, this.privacyClose * 0.95, this.treatBlissAmt * 1.25);
        const blushY = this.privacyClose > 0.22 ? 17.5 : 14;
        ctx.fillStyle = `rgba(255, 168, 186, ${(0.34 * blushAmt).toFixed(3)})`;
        ctx.beginPath();
        ctx.ellipse(wShift - 30, blushY, 7.8, 4.2, -0.08, 0, Math.PI * 2);
        ctx.ellipse(wShift + 30, blushY, 7.8, 4.2, 0.08, 0, Math.PI * 2);
        ctx.fill();
      }
      this.drawYawnOrLickMouth(ctx, wShift, isRagdoll ? "#473c34" : "#582937");
      ctx.strokeStyle = isRagdoll ? "rgba(98, 86, 76, 0.52)" : "rgba(205, 208, 214, 0.54)";
      ctx.lineWidth = isRagdoll ? 1.15 : 1.05;
      ctx.lineCap = "round";
      const leftLen = Math.max(8, 12 - this.faceTurnX * 0.55);
      const rightLen = Math.max(8, 12 + this.faceTurnX * 0.55);
      for (let i = 0; i < 3; i++) {
        const wy = 16 + i * 5;
        const slant = 2 + i * 1.1;
        ctx.beginPath();
        ctx.moveTo(-34 + wShift, wy);
        ctx.lineTo(-34 + wShift - leftLen, wy + slant);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(34 + wShift, wy);
        ctx.lineTo(34 + wShift + rightLen, wy + slant);
        ctx.stroke();
      }
      this.drawEyes(ctx, wShift, -1);
      this.drawHeadphonesFront(ctx);
      ctx.restore();
      ctx.restore();
    }
    getHeadphoneLedColors() {
      const rgbMix = 0.5 + 0.5 * Math.sin(this.elapsed * 2.3 + this.typingEnergy * 2);
      const pulse = 0.88 + 0.12 * Math.sin(this.elapsed * 5.2) + this.typingEnergy * 0.14;
      const t2 = rgbMix * 0.58;
      const r = Math.min(255, Math.round((212 * (1 - t2) + 61 * t2) * pulse));
      const g = Math.min(255, Math.round((245 * (1 - t2) + 242 * t2) * pulse));
      const b = Math.min(255, Math.round((61 * (1 - t2) + 232 * t2) * pulse));
      return {
        ring: `rgb(${r}, ${g}, ${b})`,
        glow: `rgba(${r}, ${g}, ${b}, 0.58)`,
        mic: `rgba(82, 247, 212, ${(0.82 + 0.18 * Math.sin(this.elapsed * 3.8)).toFixed(2)})`
      };
    }
    /** Pass 1 (behind ears): sleek arched padded gaming headband + titanium sliders! */
    drawHeadphonesBack(ctx) {
      const hs = Math.max(0, Math.min(1.18, this.headsetSpring.x));
      if (hs <= 0.015) return;
      const settled = Math.min(1, hs);
      const dropY = -(1 - settled) * 38;
      const sc = 0.86 + 0.14 * settled + Math.max(0, hs - 1) * 0.12;
      ctx.save();
      ctx.globalAlpha = Math.min(1, settled * 1.45);
      ctx.translate(0, dropY);
      ctx.scale(sc, sc);
      ctx.shadowBlur = 0;
      ctx.shadowOffsetY = 0;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      const traceArch = (inset = 0) => {
        ctx.beginPath();
        ctx.moveTo(-64 + inset * 0.7, 4);
        ctx.bezierCurveTo(-66 + inset * 0.7, -34 + inset, -34, -56 + inset, 0, -56 + inset);
        ctx.bezierCurveTo(34, -56 + inset, 66 - inset * 0.7, -34 + inset, 64 - inset * 0.7, 4);
      };
      traceArch(0);
      ctx.strokeStyle = "#6f7e99";
      ctx.lineWidth = 12.2;
      ctx.stroke();
      traceArch(0);
      ctx.strokeStyle = "#242a36";
      ctx.lineWidth = 10;
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(-26, -54.2);
      ctx.quadraticCurveTo(0, -58.5, 26, -54.2);
      ctx.strokeStyle = "rgba(216, 228, 248, 0.36)";
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(-28, -48.5);
      ctx.quadraticCurveTo(0, -52.5, 28, -48.5);
      ctx.strokeStyle = "#3b4454";
      ctx.lineWidth = 5.4;
      ctx.stroke();
      for (const s of [-1, 1]) {
        ctx.beginPath();
        ctx.moveTo(s * 62.5, -14);
        ctx.lineTo(s * 64, 2);
        ctx.strokeStyle = "#a2afc4";
        ctx.lineWidth = 6.2;
        ctx.stroke();
      }
      ctx.restore();
    }
    /** Pass 2 (in front of cheeks): plush over-ear cups, glowing LED rings & curved boom mic! */
    drawHeadphonesFront(ctx) {
      const hs = Math.max(0, Math.min(1.18, this.headsetSpring.x));
      if (hs <= 0.015) return;
      const settled = Math.min(1, hs);
      const dropY = -(1 - settled) * 38;
      const sc = 0.86 + 0.14 * settled + Math.max(0, hs - 1) * 0.12;
      const led = this.getHeadphoneLedColors();
      const turnShift = this.faceTurnX * 0.25;
      ctx.save();
      ctx.globalAlpha = Math.min(1, settled * 1.45);
      ctx.translate(0, dropY);
      ctx.scale(sc, sc);
      ctx.shadowBlur = 0;
      ctx.shadowOffsetY = 0;
      for (const s of [-1, 1]) {
        ctx.save();
        ctx.translate(s * 60 + turnShift * 0.5, 5);
        ctx.rotate(s * 0.09);
        ctx.fillStyle = "#384050";
        ctx.strokeStyle = "#1b1f29";
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.ellipse(-s * 3.5, 0, 10.5, 19.5, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        const cupGrad = ctx.createLinearGradient(-10, -18, 10, 18);
        cupGrad.addColorStop(0, "#363e4f");
        cupGrad.addColorStop(0.55, "#242934");
        cupGrad.addColorStop(1, "#191d26");
        ctx.fillStyle = cupGrad;
        ctx.strokeStyle = "#8fa0bd";
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.ellipse(s * 4.2, 0, 10.2, 18.2, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.save();
        ctx.shadowColor = led.glow;
        ctx.shadowBlur = 0;
        ctx.strokeStyle = led.ring;
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.ellipse(s * 6, 0, 5.4, 11.4, 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = led.ring;
        ctx.beginPath();
        ctx.ellipse(s * 6.4, 0, 1.9, 2.8, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
        ctx.restore();
      }
      const mx0 = -60 + turnShift * 0.5;
      const mxTip = -22 + this.faceTurnX * 0.55;
      ctx.save();
      ctx.lineCap = "round";
      ctx.strokeStyle = "#5c6980";
      ctx.lineWidth = 4.6;
      ctx.beginPath();
      ctx.moveTo(mx0, 14);
      ctx.quadraticCurveTo(mx0 + 6, 29, mxTip, 23);
      ctx.stroke();
      ctx.strokeStyle = "#1f242f";
      ctx.lineWidth = 2.8;
      ctx.beginPath();
      ctx.moveTo(mx0, 14);
      ctx.quadraticCurveTo(mx0 + 6, 29, mxTip, 23);
      ctx.stroke();
      ctx.fillStyle = "#a2afc4";
      ctx.beginPath();
      ctx.arc(mx0, 14, 3, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#333b4a";
      ctx.strokeStyle = "#73829c";
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.ellipse(mxTip + 2.5, 22.4, 5.6, 3.8, -0.22, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = led.mic;
      ctx.shadowColor = led.mic;
      ctx.shadowBlur = 0;
      ctx.beginPath();
      ctx.arc(mxTip + 6.2, 21.5, 1.7, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
      ctx.restore();
    }
    /** Expressive kitten yawn or angry "老吴~" feline "ω"-lipped yowl mouth (both with soft pink tongue & proper cat muzzle!). */
    drawYawnOrLickMouth(ctx, cx, rimColor) {
      const mouthOpen = Math.max(this.yawnAmount, this.tailYowlAmount);
      if (mouthOpen > 0.04) {
        const y = Math.min(1, mouthOpen);
        const isYowl = this.tailYowlAmount > this.yawnAmount;
        ctx.save();
        if (isYowl) {
          const topY2 = 16.8;
          const w2 = (4.4 + y * 5) * this.tailYowlWidth;
          const h2 = 2 + y * 10.6;
          ctx.beginPath();
          ctx.moveTo(cx, topY2 + 1.3);
          ctx.quadraticCurveTo(cx + w2 * 0.52, topY2 - 0.9, cx + w2, topY2 + 1.8);
          ctx.bezierCurveTo(cx + w2 * 1.06, topY2 + h2 * 0.56, cx + w2 * 0.68, topY2 + h2, cx, topY2 + h2);
          ctx.bezierCurveTo(cx - w2 * 0.68, topY2 + h2, cx - w2 * 1.06, topY2 + h2 * 0.56, cx - w2, topY2 + 1.8);
          ctx.quadraticCurveTo(cx - w2 * 0.52, topY2 - 0.9, cx, topY2 + 1.3);
          ctx.closePath();
          ctx.fillStyle = "#632234";
          ctx.fill();
          ctx.save();
          ctx.clip();
          ctx.fillStyle = "#ff8fa8";
          ctx.beginPath();
          ctx.ellipse(cx, topY2 + h2 * 0.86, w2 * 0.72, h2 * 0.42, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.strokeStyle = "rgba(165, 52, 82, 0.34)";
          ctx.lineWidth = 0.85;
          ctx.beginPath();
          ctx.moveTo(cx, topY2 + h2 * 0.58);
          ctx.lineTo(cx, topY2 + h2 * 0.95);
          ctx.stroke();
          ctx.restore();
          ctx.strokeStyle = rimColor;
          ctx.lineWidth = 1.25;
          ctx.lineJoin = "round";
          ctx.stroke();
          ctx.restore();
          return;
        }
        const topY = 17.2;
        const w = 4.2 + y * 5.2;
        const h = 2 + y * 11.4;
        ctx.beginPath();
        ctx.moveTo(cx, topY + 1.4);
        ctx.quadraticCurveTo(cx + w * 0.52, topY - 1.1, cx + w, topY + 2);
        ctx.bezierCurveTo(cx + w * 1.12, topY + h * 0.58, cx + w * 0.72, topY + h, cx, topY + h);
        ctx.bezierCurveTo(cx - w * 0.72, topY + h, cx - w * 1.12, topY + h * 0.58, cx - w, topY + 2);
        ctx.quadraticCurveTo(cx - w * 0.52, topY - 1.1, cx, topY + 1.4);
        ctx.closePath();
        ctx.fillStyle = "#6d2c3e";
        ctx.fill();
        ctx.save();
        ctx.clip();
        ctx.fillStyle = "#ff9bb3";
        ctx.beginPath();
        ctx.ellipse(cx, topY + h * 0.88, w * 0.78, h * 0.44, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = "rgba(180, 62, 92, 0.35)";
        ctx.lineWidth = 0.9;
        ctx.beginPath();
        ctx.moveTo(cx, topY + h * 0.58);
        ctx.lineTo(cx, topY + h * 0.96);
        ctx.stroke();
        ctx.restore();
        ctx.strokeStyle = rimColor;
        ctx.lineWidth = 1.3;
        ctx.lineJoin = "round";
        ctx.stroke();
        ctx.restore();
        return;
      }
      const treatTongueLick = this.treatPhase === "licking" ? 0.5 + 0.5 * Math.sin(this.treatLickPhase) : 0;
      const treatLipSweep = this.treatPhase === "afterglow" ? Math.max(0, Math.sin(this.treatLickPhase)) * 0.72 : 0;
      const treatTongueAmt = Math.max(treatTongueLick * this.treatLickAmt, treatLipSweep);
      if (this.groomLickAmount > 0.08 || treatTongueAmt > 0.08) {
        const useTreat = treatTongueAmt >= this.groomLickAmount;
        const l = Math.min(1, useTreat ? treatTongueAmt : this.groomLickAmount);
        const sweepX = useTreat && this.treatPhase === "afterglow" ? Math.sin(this.treatLickPhase * 0.5) * 4.2 : 0;
        ctx.save();
        ctx.fillStyle = "#ff9bb3";
        ctx.strokeStyle = "#6c2a3a";
        ctx.lineWidth = 1.05;
        ctx.beginPath();
        ctx.ellipse(
          cx + sweepX,
          (useTreat ? 19.8 : 19.4) + l * (useTreat ? 4.2 : 2.6),
          (useTreat ? 4.4 : 3.6) * l + 1.1,
          (useTreat ? 5.2 : 4.2) * l + 1,
          sweepX * 0.04,
          0,
          Math.PI * 2
        );
        ctx.fill();
        ctx.stroke();
        ctx.restore();
      }
    }
    /** Draws a crisp spinning Archimedean spiral inside the clipped 2D eye ellipse (蚊香眼 🌀). */
    drawDizzySpiralEye(ctx, rx, openRy, side, strokeColor, dizzyAmt) {
      const turns = 2.25;
      const maxTheta = turns * Math.PI * 2;
      const steps = 44;
      const maxR = 0.86;
      ctx.save();
      ctx.globalAlpha = Math.max(0, Math.min(1, dizzyAmt));
      ctx.strokeStyle = strokeColor;
      ctx.lineWidth = Math.max(1.85, Math.min(rx, openRy) * 0.165);
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.beginPath();
      for (let i = 0; i <= steps; i++) {
        const u = i / steps;
        const theta = u * maxTheta;
        const angle = side * theta - side * this.dizzyPhase;
        const rad = u * maxR;
        const x = Math.cos(angle) * rad * rx;
        const y = Math.sin(angle) * rad * openRy;
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
      const gx = Math.cos(this.dizzyPhase * 0.45 * side) * rx * 0.34;
      const gy = Math.sin(this.dizzyPhase * 0.45 * side) * openRy * 0.34;
      ctx.fillStyle = "rgba(255, 255, 255, 0.56)";
      ctx.beginPath();
      ctx.arc(gx, gy, Math.max(1.5, Math.min(rx, openRy) * 0.14), 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
    drawEyes(ctx, cx, eyeY) {
      const isRagdoll = this.catBreed === "ragdoll";
      const nowEye = performance.now();
      const slowBlinkVal = this.idleAct && this.idleAct.kind === "slowBlink" ? 0.92 * Math.sin(Math.max(0, Math.min(1, (nowEye - this.idleAct.t0) / this.idleAct.dur)) * Math.PI) : 0;
      const blinkVal = Math.max(this.isBlinking ? 1 - Math.abs(this.blinkProgress - 1) : 0, slowBlinkVal);
      const yawnClose = Math.min(1, this.yawnAmount * 1.45);
      const stretchClose = Math.min(1, this.stretchAmount * 1.25);
      const groomClose = Math.min(0.85, this.groomAmount * 0.95);
      const closedness = Math.max(
        blinkVal,
        this.squintAmount * 0.85,
        this.privacyClose,
        this.sleepAmount,
        this.dozeLidClose,
        yawnClose,
        stretchClose,
        groomClose
      );
      const curious = Math.min(1, this.curiousAmount);
      const scruff = Math.min(1, this.scruffAmount);
      const cross = this.crossAmount;
      const eyeXs = [cx - 23, cx + 23];
      const rx = (14.8 + this.typingHunch * 1) * (1 + curious * 0.06 + scruff * 0.09);
      const ry = (13.4 - this.typingHunch * 0.5) * (1 + curious * 0.09 + scruff * 0.13);
      for (let idx = 0; idx < 2; idx++) {
        const ex = eyeXs[idx];
        ctx.save();
        ctx.translate(ex, eyeY);
        if (this.privacyClose > 0.45 || this.sleepAmount > 0.52) {
          ctx.strokeStyle = isRagdoll ? "#212533" : "#d4f044";
          ctx.lineWidth = 2.9;
          ctx.lineCap = "round";
          ctx.beginPath();
          ctx.moveTo(-13.5, -0.5);
          ctx.quadraticCurveTo(0, 5.2, 13.5, -0.5);
          ctx.stroke();
          ctx.restore();
          continue;
        }
        const forceOpen = this.boopCrossEye > 0.05 || this.dizzyAmount > 0.05;
        if (!forceOpen && (yawnClose > 0.48 || stretchClose > 0.52)) {
          ctx.strokeStyle = isRagdoll ? "#212533" : "#d4f044";
          ctx.lineWidth = 3;
          ctx.lineCap = "round";
          ctx.beginPath();
          ctx.moveTo(-12.5, 2);
          ctx.quadraticCurveTo(0, -5.2, 12.5, 2);
          ctx.stroke();
          ctx.restore();
          continue;
        }
        if (!forceOpen && (this.treatBlissAmt > 0.36 || this.chinAmount > 0.36 && blinkVal < 0.3)) {
          ctx.strokeStyle = isRagdoll ? "#212533" : "#d4f044";
          ctx.lineWidth = 2.9;
          ctx.lineCap = "round";
          ctx.beginPath();
          ctx.moveTo(-13, 2.6);
          ctx.quadraticCurveTo(0, -4.4, 13, 2.6);
          ctx.stroke();
          ctx.restore();
          continue;
        }
        if (!forceOpen && (this.squintAmount > 0.38 || groomClose > 0.48) && blinkVal < 0.3) {
          if (isRagdoll) {
            ctx.strokeStyle = "rgba(174, 224, 255, 0.72)";
            ctx.lineWidth = 4.4;
            ctx.lineCap = "round";
            ctx.beginPath();
            ctx.moveTo(-12.5, 0.2);
            ctx.quadraticCurveTo(0, 2.2, 12.5, 1.8);
            ctx.stroke();
            ctx.strokeStyle = "#212533";
            ctx.lineWidth = 2.7;
            ctx.beginPath();
            ctx.moveTo(-13.5, -0.5);
            ctx.quadraticCurveTo(0, 1.4, 13.5, 1.2);
            ctx.stroke();
          } else {
            ctx.strokeStyle = "#d4f044";
            ctx.lineWidth = 2.9;
            ctx.lineCap = "round";
            ctx.beginPath();
            ctx.moveTo(-13.5, -0.5);
            ctx.quadraticCurveTo(0, 1.4, 13.5, 1.2);
            ctx.stroke();
          }
          ctx.restore();
          continue;
        }
        const closednessEff = this.dizzyAmount > 0.05 ? 0 : closedness;
        const openRy = Math.max(1.2, ry * (1 - closednessEff));
        const curiousTilt = (idx === 0 ? -0.1 : 0.1) * (0.25 + this.typingHunch * 0.75) * (1 - scruff * 0.8);
        ctx.rotate(curiousTilt);
        const suspLid = Math.max(this.tailGlanceAmount * 0.45, this.treatImpatientAmt * 0.62);
        const hasGrumpyLid = this.dizzyAmount < 0.2 && (cross > 0.04 || suspLid > 0.04);
        const lidEff = Math.max(cross, suspLid);
        const innerDrop = -openRy + openRy * 0.9 * lidEff;
        const outerDrop = -openRy + openRy * 0.56 * lidEff;
        const leftDrop = idx === 0 ? outerDrop : innerDrop;
        const rightDrop = idx === 0 ? innerDrop : outerDrop;
        ctx.save();
        if (hasGrumpyLid) {
          ctx.beginPath();
          ctx.moveTo(-rx - 4, leftDrop);
          ctx.lineTo(rx + 4, rightDrop);
          ctx.lineTo(rx + 4, openRy + 4);
          ctx.lineTo(-rx - 4, openRy + 4);
          ctx.closePath();
          ctx.clip();
        }
        if (isRagdoll) {
          const irisGrad = ctx.createLinearGradient(0, -openRy, 0, openRy);
          irisGrad.addColorStop(0, "#2c5594");
          irisGrad.addColorStop(0.5, "#5a94d6");
          irisGrad.addColorStop(1, "#a3d2f2");
          ctx.fillStyle = irisGrad;
        } else {
          ctx.fillStyle = "#d4f044";
        }
        ctx.beginPath();
        ctx.ellipse(0, 0, rx, openRy, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.save();
        ctx.clip();
        if (openRy > 3.2) {
          const normalAlpha = 1 - this.dizzyAmount;
          if (normalAlpha > 0.02) {
            ctx.save();
            if (normalAlpha < 0.99) ctx.globalAlpha *= normalAlpha;
            const boopShrink = 1 - this.boopCrossEye * 0.26;
            const pupilRx = Math.min(
              rx - 2.4,
              (6.2 + curious * 4.2 + scruff * 3.4 + this.typingEnergy * 0.8) * (1 - cross * 0.34) * boopShrink
            );
            const pupilRy = Math.min(
              openRy - 1.4,
              (8.8 + curious * 1.9 + scruff * 2.2) * (1 - cross * 0.08) * boopShrink
            );
            const maxTravelX = Math.max(2.6, rx - pupilRx - 1);
            const maxTravelY = Math.max(2.2, openRy - pupilRy - 0.6);
            const crossEyeDir = idx === 0 ? 1 : -1;
            const gazeXEff = this.eyeLookX * (1 - this.boopCrossEye) + crossEyeDir * 1 * this.boopCrossEye;
            const gazeYEff = this.eyeLookY * (1 - this.boopCrossEye) + 0.48 * this.boopCrossEye;
            const px = Math.max(-maxTravelX, Math.min(maxTravelX, gazeXEff * maxTravelX));
            const py = Math.max(-maxTravelY, Math.min(maxTravelY, gazeYEff * maxTravelY));
            ctx.fillStyle = isRagdoll ? "#101624" : "#0e0e10";
            ctx.beginPath();
            ctx.ellipse(px, py, pupilRx, pupilRy, 0, 0, Math.PI * 2);
            ctx.fill();
            const sparkleBoost = Math.max(curious, scruff * 0.75, this.boopCrossEye * 0.65);
            if (isRagdoll || sparkleBoost > 0.25) {
              const ca = isRagdoll ? 0.94 : Math.min(0.92, sparkleBoost * 0.95);
              ctx.fillStyle = `rgba(255, 255, 255, ${ca.toFixed(2)})`;
              ctx.beginPath();
              ctx.arc(px - 3.6 - sparkleBoost * 0.8, py - 4 - sparkleBoost * 0.5, 2.5 + sparkleBoost * 0.7, 0, Math.PI * 2);
              ctx.fill();
              ctx.fillStyle = `rgba(255, 255, 255, ${(ca * 0.76).toFixed(2)})`;
              ctx.beginPath();
              ctx.arc(px + 3.2, py + 3.2, 1.2 + sparkleBoost * 0.4, 0, Math.PI * 2);
              ctx.fill();
            }
            ctx.restore();
          }
          if (this.dizzyAmount > 0.02) {
            this.drawDizzySpiralEye(ctx, rx, openRy, idx === 0 ? -1 : 1, isRagdoll ? "#101624" : "#0e0e10", this.dizzyAmount);
          }
        }
        ctx.restore();
        if (isRagdoll && openRy > 2.2) {
          ctx.strokeStyle = "rgba(34, 39, 54, 0.85)";
          ctx.lineWidth = 1.25;
          ctx.beginPath();
          ctx.ellipse(0, 0, rx, openRy, 0, 0, Math.PI * 2);
          ctx.stroke();
        }
        ctx.restore();
        if (hasGrumpyLid && isRagdoll && openRy > 2.2) {
          ctx.save();
          ctx.beginPath();
          ctx.ellipse(0, 0, rx + 0.9, openRy + 0.9, 0, 0, Math.PI * 2);
          ctx.clip();
          ctx.strokeStyle = "rgba(34, 39, 54, 0.88)";
          ctx.lineWidth = 1.9;
          ctx.lineCap = "round";
          ctx.beginPath();
          ctx.moveTo(-rx - 2, leftDrop);
          ctx.lineTo(rx + 2, rightDrop);
          ctx.stroke();
          ctx.restore();
        }
        ctx.restore();
      }
    }
    getTablet2DMetrics() {
      const cx = this.keyboardLayout === "108" ? 48 : this.keyboardLayout === "98" ? 46 : 48;
      const cy = this.mouseBaseY + this.deskHopY * 1.35 + 4;
      const w = 68;
      const h = 50;
      const tilt = -0.055;
      const padLeft = -16;
      const padTop = -19;
      const padW = 46;
      const padH = 38;
      const localNibX = padLeft + padW * 0.5 + this.tabletPenX * (padW * 0.39);
      const localNibY = padTop + padH * 0.5 + this.tabletPenY * (padH * 0.37);
      const c = Math.cos(tilt);
      const s = Math.sin(tilt);
      return {
        cx,
        cy,
        w,
        h,
        tilt,
        padLeft,
        padTop,
        padW,
        padH,
        nibX: cx + localNibX * c - localNibY * s,
        nibY: cy + localNibX * s + localNibY * c
      };
    }
    drawDrawingTablet(ctx) {
      const tm = this.getTablet2DMetrics();
      const colors = this.getMouseButtonColors();
      const now = performance.now();
      const lPress = this.mouseLeftPress;
      const rPress = this.mouseRightPress;
      ctx.save();
      ctx.translate(tm.cx, tm.cy);
      ctx.rotate(tm.tilt);
      ctx.fillStyle = "rgba(0, 0, 0, 0.28)";
      this.roundRect(ctx, -tm.w * 0.5 + 1.5, -tm.h * 0.5 + 3.2, tm.w, tm.h, 7);
      ctx.fill();
      const bodyGrad = ctx.createLinearGradient(0, -tm.h * 0.5, 0, tm.h * 0.5);
      bodyGrad.addColorStop(0, "#2c303b");
      bodyGrad.addColorStop(1, "#1e212a");
      ctx.fillStyle = bodyGrad;
      this.roundRect(ctx, -tm.w * 0.5, -tm.h * 0.5, tm.w, tm.h, 6.5);
      ctx.fill();
      const ledOn = Math.max(lPress, rPress * 0.6) > 0.1;
      ctx.fillStyle = ledOn ? colors.left : "#535b6e";
      this.roundRect(ctx, -tm.w * 0.5 + 4.5, -tm.h * 0.5 + 5, 8.5, 2.6, 1.3);
      ctx.fill();
      for (let i = 0; i < 4; i++) {
        const ky = -13.5 + i * 8.6;
        ctx.fillStyle = "#484f60";
        this.roundRect(ctx, -tm.w * 0.5 + 4.5, ky, 8.5, 6.2, 1.8);
        ctx.fill();
        ctx.strokeStyle = "rgba(18, 20, 26, 0.72)";
        ctx.lineWidth = 0.85;
        ctx.stroke();
      }
      ctx.fillStyle = "#363c4b";
      this.roundRect(ctx, tm.padLeft, tm.padTop, tm.padW, tm.padH, 3.6);
      ctx.fill();
      ctx.save();
      this.roundRect(ctx, tm.padLeft, tm.padTop, tm.padW, tm.padH, 3.6);
      ctx.clip();
      ctx.strokeStyle = "rgba(218, 226, 245, 0.36)";
      ctx.lineWidth = 1.1;
      ctx.lineCap = "round";
      const inset = 3.2;
      const tick = 4.2;
      const x0 = tm.padLeft + inset;
      const y0 = tm.padTop + inset;
      const x1 = tm.padLeft + tm.padW - inset;
      const y1 = tm.padTop + tm.padH - inset;
      for (const [cx, cy, sx, sy] of [
        [x0, y0, 1, 1],
        [x1, y0, -1, 1],
        [x0, y1, 1, -1],
        [x1, y1, -1, -1]
      ]) {
        ctx.beginPath();
        ctx.moveTo(cx + sx * tick, cy);
        ctx.lineTo(cx, cy);
        ctx.lineTo(cx, cy + sy * tick);
        ctx.stroke();
      }
      if (this.tabletStrokes.length > 1) {
        ctx.lineCap = "round";
        ctx.lineJoin = "round";
        for (let i = 1; i < this.tabletStrokes.length; i++) {
          const p0 = this.tabletStrokes[i - 1];
          const p1 = this.tabletStrokes[i];
          if (p1.breakLine) continue;
          const alpha = Math.max(0, 1 - (now - p1.at) / 1350);
          if (alpha <= 0.01) continue;
          const sx0 = tm.padLeft + p0.u * tm.padW;
          const sy0 = tm.padTop + p0.v * tm.padH;
          const sx1 = tm.padLeft + p1.u * tm.padW;
          const sy1 = tm.padTop + p1.v * tm.padH;
          ctx.globalAlpha = alpha * 0.38;
          ctx.strokeStyle = colors.left;
          ctx.lineWidth = 3.8;
          ctx.beginPath();
          ctx.moveTo(sx0, sy0);
          ctx.lineTo(sx1, sy1);
          ctx.stroke();
          ctx.globalAlpha = alpha * 0.96;
          ctx.strokeStyle = colors.left;
          ctx.lineWidth = 1.85;
          ctx.beginPath();
          ctx.moveTo(sx0, sy0);
          ctx.lineTo(sx1, sy1);
          ctx.stroke();
        }
        ctx.globalAlpha = 1;
      }
      ctx.restore();
      ctx.strokeStyle = "#15171d";
      ctx.lineWidth = 1.55;
      this.roundRect(ctx, -tm.w * 0.5, -tm.h * 0.5, tm.w, tm.h, 6.5);
      ctx.stroke();
      ctx.restore();
    }
    getGamepad2DAnchor() {
      const baseScale = 1.12;
      const sq = this.gpBounce * 0.048;
      return {
        cx: this.catCenterX,
        cy: this.kbCenterY - 8 + this.deskHopY * 0.45 + sq * 4.5,
        scaleX: baseScale * (1 + sq * 0.32),
        scaleY: baseScale * (1 - sq * 0.65)
      };
    }
    /**
     * Plan A 2D 3-limb coordination solver (1:1 parity with 3D `gamepadLimbTargets`):
     * - Screen-RIGHT paw (`right`, cat's LEFT hand): Left Stick cap / D-Pad arms / LB·LT
     * - Screen-LEFT paw (`left`, cat's RIGHT hand): exact ABXY button(s) / Right Stick cap / RB·RT
     * - Signature 2D Cat Tail (`tail`, 3rd hand!): whips onto LT/LB, RT/RB, D-Pad (when Left Stick busy),
     *   Right Stick (when ABXY busy), or START/BACK!
     */
    computeGamepad2DLimbs() {
      const a = this.getGamepad2DAnchor();
      const toScreen = (px, py) => ({
        x: a.cx - px * a.scaleX,
        y: a.cy - py * a.scaleY
      });
      const btns = this.gpTarget.buttons;
      const lsActive = Math.hypot(this.gpSmLx, this.gpSmLy) > 0.05;
      const rsActive = Math.hypot(this.gpSmRx, this.gpSmRy) > 0.05;
      const dpadBits = btns & (GAMEPAD_BTN.UP | GAMEPAD_BTN.DOWN | GAMEPAD_BTN.LEFT | GAMEPAD_BTN.RIGHT);
      const dpadActive = dpadBits !== 0;
      const abxyBits = btns & (GAMEPAD_BTN.A | GAMEPAD_BTN.B | GAMEPAD_BTN.X | GAMEPAD_BTN.Y);
      const abxyActive = abxyBits !== 0;
      const lbActive = (btns & GAMEPAD_BTN.LB) !== 0;
      const rbActive = (btns & GAMEPAD_BTN.RB) !== 0;
      const ltActive = this.gpSmLt > 0.08;
      const rtActive = this.gpSmRt > 0.08;
      const menuBits = btns & (GAMEPAD_BTN.START | GAMEPAD_BTN.BACK);
      const dpadPt = () => {
        let dx = 0;
        let dy = 0;
        let n = 0;
        if (btns & GAMEPAD_BTN.UP) {
          dy -= 7.2;
          n++;
        }
        if (btns & GAMEPAD_BTN.DOWN) {
          dy += 7.2;
          n++;
        }
        if (btns & GAMEPAD_BTN.LEFT) {
          dx -= 7.2;
          n++;
        }
        if (btns & GAMEPAD_BTN.RIGHT) {
          dx += 7.2;
          n++;
        }
        if (n > 0) {
          dx /= n;
          dy /= n;
        }
        return toScreen(-19 + dx, 13 + dy);
      };
      const abxyPt = () => {
        let dx = 0;
        let dy = 0;
        let n = 0;
        if (btns & GAMEPAD_BTN.A) {
          dy += 10.5;
          n++;
        }
        if (btns & GAMEPAD_BTN.B) {
          dx += 10.5;
          n++;
        }
        if (btns & GAMEPAD_BTN.X) {
          dx -= 10.5;
          n++;
        }
        if (btns & GAMEPAD_BTN.Y) {
          dy -= 10.5;
          n++;
        }
        if (n > 0) {
          dx /= n;
          dy /= n;
        }
        return toScreen(37 + dx, -5 + dy);
      };
      const lsPt = () => toScreen(-37 + this.gpSmLx * 6.8, -5 - this.gpSmLy * 6.8);
      const rsPt = () => toScreen(19 + this.gpSmRx * 6.8, 13 - this.gpSmRy * 6.8);
      let right;
      let rightBusyOnFace = false;
      if (lsActive) {
        right = lsPt();
        rightBusyOnFace = true;
      } else if (dpadActive) {
        const p = dpadPt();
        right = { x: p.x, y: p.y - Math.sin(this.gpTapR * Math.PI) * 7.5 };
        rightBusyOnFace = true;
      } else if (lbActive || ltActive) {
        const aimLt = ltActive && !lbActive;
        const p = toScreen(-38, aimLt ? -40.5 : -34.5);
        right = { x: p.x, y: p.y - Math.sin(this.gpTapR * Math.PI) * 5.5 };
      } else {
        right = toScreen(-44, 14);
      }
      let left;
      let leftBusyOnFace = false;
      if (abxyActive) {
        const p = abxyPt();
        left = { x: p.x, y: p.y - Math.sin(this.gpTapL * Math.PI) * 8.5 };
        leftBusyOnFace = true;
      } else if (rsActive) {
        left = rsPt();
        leftBusyOnFace = true;
      } else if (rbActive || rtActive) {
        const aimRt = rtActive && !rbActive;
        const p = toScreen(38, aimRt ? -40.5 : -34.5);
        left = { x: p.x, y: p.y - Math.sin(this.gpTapL * Math.PI) * 5.5 };
      } else {
        left = toScreen(44, 14);
      }
      let tail = null;
      let tailKey = "";
      if ((ltActive || lbActive) && (rightBusyOnFace || leftBusyOnFace)) {
        tail = toScreen(-38, ltActive ? -40.5 : -34.5);
        tailKey = ltActive ? "LT" : "LB";
      } else if ((rtActive || rbActive) && leftBusyOnFace) {
        tail = toScreen(38, rtActive ? -40.5 : -34.5);
        tailKey = rtActive ? "RT" : "RB";
      } else if (dpadActive && lsActive) {
        tail = dpadPt();
        tailKey = `DPAD_${dpadBits}`;
      } else if (rsActive && abxyActive) {
        tail = rsPt();
        tailKey = "RS";
      } else if (menuBits !== 0) {
        const isStart = (menuBits & GAMEPAD_BTN.START) !== 0;
        tail = toScreen(isStart ? 14 : -14, -11);
        tailKey = isStart ? "START" : "BACK";
      }
      return { left, right, tail, tailKey };
    }
    traceGamepad2DPath(ctx, sx, sy) {
      ctx.beginPath();
      ctx.moveTo(0, -34 * sy);
      ctx.bezierCurveTo(18 * sx, -34 * sy, 31 * sx, -38 * sy, 46 * sx, -35 * sy);
      ctx.bezierCurveTo(60 * sx, -31 * sy, 68 * sx, -16 * sy, 71 * sx, 5 * sy);
      ctx.bezierCurveTo(75 * sx, 25 * sy, 73 * sx, 46 * sy, 59 * sx, 50 * sy);
      ctx.bezierCurveTo(47 * sx, 54 * sy, 39 * sx, 44 * sy, 33 * sx, 29 * sy);
      ctx.bezierCurveTo(27 * sx, 19 * sy, 16 * sx, 18 * sy, 0, 18 * sy);
      ctx.bezierCurveTo(-16 * sx, 18 * sy, -27 * sx, 19 * sy, -33 * sx, 29 * sy);
      ctx.bezierCurveTo(-39 * sx, 44 * sy, -47 * sx, 54 * sy, -59 * sx, 50 * sy);
      ctx.bezierCurveTo(-73 * sx, 46 * sy, -75 * sx, 25 * sy, -71 * sx, 5 * sy);
      ctx.bezierCurveTo(-68 * sx, -16 * sy, -60 * sx, -31 * sy, -46 * sx, -35 * sy);
      ctx.bezierCurveTo(-31 * sx, -38 * sy, -18 * sx, -34 * sy, 0, -34 * sy);
      ctx.closePath();
    }
    drawGamepad2D(ctx, peekP) {
      const anchor = this.getGamepad2DAnchor();
      const colors = this.getMouseButtonColors();
      const accent = colors.left;
      const triggerCol = colors.right;
      ctx.save();
      if (peekP > 0.01) {
        ctx.globalAlpha = Math.max(0, 1 - peekP * 1.35);
        ctx.translate(0, peekP * 54);
      }
      if (!this.chromaKeyBg) {
        ctx.fillStyle = "rgba(0, 0, 0, 0.24)";
        ctx.beginPath();
        ctx.ellipse(anchor.cx, anchor.cy + 44 * anchor.scaleY, 82 * anchor.scaleX, 13 * anchor.scaleY, 0, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.translate(anchor.cx, anchor.cy);
      ctx.scale(anchor.scaleX, anchor.scaleY);
      ctx.rotate(Math.PI);
      const bumperActiveCol = "#22d3ee";
      const triggerActiveCol = "#ff6b2b";
      const drawTrigger = (side, amt) => {
        const active = amt > 0.08;
        ctx.save();
        ctx.translate(side * 38, -41.5 + amt * 4);
        ctx.rotate(side * 0.14);
        ctx.fillStyle = active ? triggerActiveCol : "#202634";
        this.roundRect(ctx, -11.5, -6, 23, 12, 5.2);
        ctx.fill();
        ctx.strokeStyle = active ? "#ffedd5" : "#13161e";
        ctx.lineWidth = 1.4;
        ctx.stroke();
        ctx.restore();
      };
      drawTrigger(-1, this.gpSmLt);
      drawTrigger(1, this.gpSmRt);
      const drawBumper = (side, amt) => {
        const active = amt > 0.08;
        ctx.save();
        ctx.translate(side * 38, -35.2 + amt * 3);
        ctx.rotate(side * 0.14);
        ctx.fillStyle = active ? bumperActiveCol : "#343c4e";
        this.roundRect(ctx, -16.5, -5.2, 33, 10.4, 4.8);
        ctx.fill();
        ctx.strokeStyle = active ? "#e0f2fe" : "#141720";
        ctx.lineWidth = 1.4;
        ctx.stroke();
        ctx.restore();
      };
      drawBumper(-1, this.gpBtnAnim[4]);
      drawBumper(1, this.gpBtnAnim[5]);
      ctx.fillStyle = "#141822";
      this.roundRect(ctx, -6, -37.2, 12, 3.6, 1.5);
      ctx.fill();
      void triggerCol;
      ctx.save();
      ctx.translate(0, -4.5);
      this.traceGamepad2DPath(ctx, 1, 1);
      ctx.fillStyle = "#232834";
      ctx.fill();
      ctx.strokeStyle = "#13161e";
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.restore();
      this.traceGamepad2DPath(ctx, 0.965, 0.955);
      const faceGrad = ctx.createLinearGradient(0, 48, 0, -36);
      faceGrad.addColorStop(0, "#faf9f4");
      faceGrad.addColorStop(0.55, "#f2f0e8");
      faceGrad.addColorStop(1, "#dedbd0");
      ctx.fillStyle = faceGrad;
      ctx.fill();
      ctx.strokeStyle = "#181c26";
      ctx.lineWidth = 1.85;
      ctx.stroke();
      for (const s of [-1, 1]) {
        ctx.save();
        ctx.translate(s * 57, 23);
        ctx.rotate(s * -0.22);
        ctx.fillStyle = "#2d3240";
        this.roundRect(ctx, -6.5, -15, 13, 30, 6);
        ctx.fill();
        ctx.restore();
      }
      const anyBtn = Math.max(...this.gpBtnAnim);
      ctx.fillStyle = "#252a36";
      ctx.beginPath();
      ctx.arc(0, -11, 6.2, 0, Math.PI * 2);
      ctx.fill();
      const ledGlow = 0.72 + 0.16 * Math.sin(this.gpClock * 3.4) + anyBtn * 0.25;
      ctx.save();
      ctx.globalAlpha = Math.min(1, ledGlow);
      ctx.fillStyle = accent;
      ctx.beginPath();
      ctx.arc(0, -11, 4.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
      const drawMiniBtn = (x, amt) => {
        ctx.fillStyle = amt > 0.08 ? accent : "#343a4b";
        this.roundRect(ctx, x - 4.5, -13 + amt * 1.2, 9, 4.2, 2);
        ctx.fill();
      };
      drawMiniBtn(-14, this.gpBtnAnim[11]);
      drawMiniBtn(14, this.gpBtnAnim[10]);
      const drawStick = (cx, cy, sx, sy) => {
        const mag = Math.min(1, Math.hypot(sx, sy));
        ctx.fillStyle = "#1c202a";
        ctx.beginPath();
        ctx.arc(cx, cy, 13.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = "#9aa4b8";
        ctx.lineWidth = 1.4;
        ctx.stroke();
        const kx = cx + sx * 6.8;
        const ky = cy - sy * 6.8;
        ctx.fillStyle = "rgba(0,0,0,0.34)";
        ctx.beginPath();
        ctx.arc(kx + 1, ky + 2, 10.2, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#2c3240";
        ctx.beginPath();
        ctx.arc(kx, ky, 10, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = mag > 0.12 ? accent : "#5a647a";
        ctx.lineWidth = mag > 0.12 ? 2.1 : 1.5;
        ctx.stroke();
        ctx.fillStyle = "#202531";
        ctx.beginPath();
        ctx.arc(kx, ky, 6.2, 0, Math.PI * 2);
        ctx.fill();
      };
      drawStick(-37, -5, this.gpSmLx, this.gpSmLy);
      drawStick(19, 13, this.gpSmRx, this.gpSmRy);
      const dpx = -19;
      const dpy = 13;
      ctx.fillStyle = "#d8d5cb";
      ctx.beginPath();
      ctx.arc(dpx, dpy, 12.8, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#262b38";
      this.roundRect(ctx, dpx - 4.2, dpy - 11.2, 8.4, 22.4, 2.4);
      ctx.fill();
      this.roundRect(ctx, dpx - 11.2, dpy - 4.2, 22.4, 8.4, 2.4);
      ctx.fill();
      const drawDpadGlow = (x, y, w, h, amt) => {
        if (amt <= 0.05) return;
        ctx.save();
        ctx.globalAlpha = Math.min(1, amt * 0.95);
        ctx.fillStyle = accent;
        this.roundRect(ctx, x, y, w, h, 2);
        ctx.fill();
        ctx.restore();
      };
      drawDpadGlow(dpx - 3.6, dpy - 10.6, 7.2, 7.2, this.gpBtnAnim[6]);
      drawDpadGlow(dpx - 3.6, dpy + 3.4, 7.2, 7.2, this.gpBtnAnim[7]);
      drawDpadGlow(dpx - 10.6, dpy - 3.6, 7.2, 7.2, this.gpBtnAnim[8]);
      drawDpadGlow(dpx + 3.4, dpy - 3.6, 7.2, 7.2, this.gpBtnAnim[9]);
      const abx = 37;
      const aby = -5;
      const abxy = [
        { idx: 0, ch: "A", dx: 0, dy: 10.5, bg: "#22c55e", fg: "#ffffff" },
        { idx: 1, ch: "B", dx: 10.5, dy: 0, bg: "#ef4444", fg: "#ffffff" },
        { idx: 2, ch: "X", dx: -10.5, dy: 0, bg: "#3b82f6", fg: "#ffffff" },
        { idx: 3, ch: "Y", dx: 0, dy: -10.5, bg: "#facc15", fg: "#1e222d" }
      ];
      for (const b of abxy) {
        const amt = this.gpBtnAnim[b.idx];
        const bx = abx + b.dx;
        const by = aby + b.dy + amt * 1.4;
        if (amt > 0.08) {
          ctx.save();
          ctx.globalAlpha = amt * 0.55;
          ctx.fillStyle = b.bg;
          ctx.beginPath();
          ctx.arc(bx, by, 7.8, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
        ctx.fillStyle = "#242936";
        ctx.beginPath();
        ctx.arc(bx, by + 0.8, 5.4, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = b.bg;
        ctx.beginPath();
        ctx.arc(bx, by, 4.9, 0, Math.PI * 2);
        ctx.fill();
        ctx.font = '900 6.8px "Segoe UI", system-ui, sans-serif';
        ctx.fillStyle = b.fg;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(b.ch, bx, by + 0.4);
      }
      const drawShoulderCallout = (x, y, label, isTrigger, amt) => {
        if (amt <= 0.08) return;
        const pop = Math.min(1, (amt - 0.08) / 0.25);
        ctx.save();
        ctx.translate(x, y - pop * 3.5);
        ctx.rotate(Math.PI);
        const sc = 0.85 + 0.18 * pop;
        ctx.scale(sc, sc);
        ctx.globalAlpha = pop;
        const pw = isTrigger ? 26 : 24;
        const ph = isTrigger ? 14 : 12.5;
        ctx.fillStyle = isTrigger ? "#7c2d12" : "#0c4a6e";
        this.roundRect(ctx, -pw / 2 - 1.4, -ph / 2 - 1.4, pw + 2.8, ph + 2.8, 6.2);
        ctx.fill();
        ctx.fillStyle = isTrigger ? "#ff6b2b" : "#22d3ee";
        this.roundRect(ctx, -pw / 2, -ph / 2, pw, ph, 5.2);
        ctx.fill();
        ctx.strokeStyle = isTrigger ? "#ffedd5" : "#e0f2fe";
        ctx.lineWidth = 1;
        ctx.stroke();
        ctx.font = '900 7.8px "Segoe UI", system-ui, sans-serif';
        ctx.fillStyle = isTrigger ? "#ffffff" : "#082f49";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(label, 0, isTrigger ? -1.4 : 0.4);
        if (isTrigger) {
          const bw = pw - 6;
          ctx.fillStyle = "rgba(67, 20, 7, 0.72)";
          this.roundRect(ctx, -bw / 2, 3.2, bw, 2.2, 1.1);
          ctx.fill();
          ctx.fillStyle = "#fef08a";
          this.roundRect(ctx, -bw / 2, 3.2, Math.max(2.2, bw * Math.min(1, amt)), 2.2, 1.1);
          ctx.fill();
        }
        ctx.restore();
      };
      const leftBoth = this.gpBtnAnim[4] > 0.08 && this.gpSmLt > 0.08;
      const rightBoth = this.gpBtnAnim[5] > 0.08 && this.gpSmRt > 0.08;
      drawShoulderCallout(-38, leftBoth ? -45 : -53, "LB", false, this.gpBtnAnim[4]);
      drawShoulderCallout(-38, leftBoth ? -60.5 : -55, "LT", true, this.gpSmLt);
      drawShoulderCallout(38, rightBoth ? -45 : -53, "RB", false, this.gpBtnAnim[5]);
      drawShoulderCallout(38, rightBoth ? -60.5 : -55, "RT", true, this.gpSmRt);
      ctx.restore();
    }
    drawTabletStylus(ctx, peekP) {
      const tm = this.getTablet2DMetrics();
      const colors = this.getMouseButtonColors();
      const holding = this.leftPaw.mode === "mouse";
      const press = this.mouseLeftPress;
      const hoverLift = holding ? (1 - press) * 3 : 0;
      ctx.save();
      if (peekP > 0.01) {
        ctx.globalAlpha = Math.max(0, 1 - peekP * 1.35);
        ctx.translate(0, peekP * 54);
      }
      if (holding) {
        ctx.translate(tm.nibX, tm.nibY - hoverLift);
        ctx.rotate(-0.44 - press * 0.08);
      } else {
        ctx.translate(tm.cx + 4, tm.cy + 8);
        ctx.rotate(-1.26);
      }
      ctx.fillStyle = `rgba(0, 0, 0, ${(0.18 + press * 0.16).toFixed(2)})`;
      ctx.beginPath();
      ctx.ellipse(2, 1.5 + hoverLift * 0.5, 4.2, 1.8, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#f2f4f8";
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(-1.3, -3.5);
      ctx.lineTo(1.3, -3.5);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = "#171920";
      ctx.beginPath();
      ctx.moveTo(-1.3, -3.5);
      ctx.lineTo(-3.1, -10.5);
      ctx.lineTo(3.1, -10.5);
      ctx.lineTo(1.3, -3.5);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = colors.left;
      ctx.fillRect(-3.2, -12.8, 6.4, 2.4);
      ctx.fillStyle = "#565e73";
      this.roundRect(ctx, -3.3, -41.5, 6.6, 29, 3.1);
      ctx.fill();
      ctx.fillStyle = "rgba(216, 226, 245, 0.34)";
      this.roundRect(ctx, -2, -39.5, 1.5, 25, 0.75);
      ctx.fill();
      ctx.fillStyle = "#252a36";
      ctx.fillRect(-3.3, -23, 6.6, 10.2);
      ctx.fillStyle = "#9aa4bc";
      this.roundRect(ctx, 1.4, -21.5, 1.7, 5.4, 0.85);
      ctx.fill();
      ctx.strokeStyle = "#13151b";
      ctx.lineWidth = 1.15;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(-3.3, -10.5);
      ctx.lineTo(-3.3, -38.5);
      ctx.arc(0, -38.5, 3.3, Math.PI, 0);
      ctx.lineTo(3.3, -10.5);
      ctx.closePath();
      ctx.stroke();
      ctx.restore();
    }
    drawPadClick(ctx) {
      const mark = this.pad.clickMark();
      if (!mark || this.privacyMode) return;
      const p = this.padWorldPoint(mark.point);
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(this.kbTiltRad);
      const flatten2 = this.padDepth / (this.padWidth * PAD_DEPTH_RATIO);
      ctx.transform(1, 0, this.padShear * flatten2, flatten2, 0, 0);
      ctx.globalAlpha *= mark.opacity;
      drawClickMark(ctx, 6.8 * mark.scale);
      ctx.restore();
    }
    drawMiniMouse(ctx) {
      if (this.pad.enabled) {
        const down = this.pad.pressed || this.mouseLeftDown || this.mouseRightDown;
        ctx.save();
        ctx.translate(this.mouseBaseX, this.mouseBaseY + this.deskHopY);
        ctx.rotate(this.kbTiltRad);
        const w = this.padWidth;
        const d = this.padDepth;
        const glassY = -d / 2 + 0.4 + this.padTravel;
        ctx.save();
        ctx.transform(1, 0, this.padShear, 1, 0, 0);
        const outline = (inset, drop, radius) => {
          const half = w / 2 - inset;
          const y0 = -d / 2 + inset;
          const y1 = d / 2 - inset;
          this.trapezoidPath(
            ctx,
            half * this.deskWidthScale(this.padCenterY + y0),
            half * this.deskWidthScale(this.padCenterY + y1),
            y0 + drop,
            y1 + drop,
            radius
          );
        };
        ctx.fillStyle = "rgba(37,43,51,.18)";
        outline(0, 2.8, 6.3);
        ctx.fill();
        const metal = ctx.createLinearGradient(-w / 2, 0, w / 2, d / 2);
        metal.addColorStop(0, "#c6cbd0");
        metal.addColorStop(0.55, "#b2b7bc");
        metal.addColorStop(1, "#939aa1");
        ctx.fillStyle = metal;
        outline(0, 0, 6.3);
        ctx.fill();
        const glass = ctx.createLinearGradient(0, glassY, w * 0.22, d / 2);
        glass.addColorStop(0, "#fdfdfc");
        glass.addColorStop(1, down ? "#dfe3e5" : "#e9ecee");
        ctx.fillStyle = glass;
        outline(0.8, this.padTravel - 0.4, 5.7);
        ctx.fill();
        ctx.restore();
        ctx.fillStyle = "#167486";
        for (const touch of this.pad.points) {
          const p = this.padOffset(touch);
          ctx.beginPath();
          ctx.ellipse(p.x, p.y, 2.85, 2.85 * d / (w * PAD_DEPTH_RATIO), 0, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
        return;
      }
      const mx = this.mouseBaseX + this.mouseOffsetX;
      const my = this.mouseBaseY + this.mouseOffsetY + this.deskHopY * 1.35;
      const rx = 18.5;
      const ry = 23;
      const lPress = this.mouseLeftPress;
      const rPress = this.mouseRightPress;
      const mPress = Math.max(this.mouseMiddlePress, this.mouseScrollFlash);
      const colors = this.getMouseButtonColors();
      ctx.save();
      ctx.translate(mx, my);
      ctx.rotate(-0.06);
      ctx.save();
      if (!this.chromaKeyBg) {
        ctx.shadowColor = "rgba(0, 0, 0, 0.28)";
        ctx.shadowBlur = 0;
        ctx.shadowOffsetY = 3.5;
      }
      ctx.fillStyle = "#c8cac4";
      ctx.beginPath();
      ctx.ellipse(0, 1.8, rx, ry, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
      const palmGrad = ctx.createLinearGradient(0, -ry, 0, 2);
      palmGrad.addColorStop(0, "#ecece7");
      palmGrad.addColorStop(1, "#f4f4f0");
      ctx.fillStyle = palmGrad;
      ctx.beginPath();
      ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.save();
      ctx.beginPath();
      ctx.ellipse(0, 0, rx - 0.5, ry - 0.5, 0, 0, Math.PI * 2);
      ctx.clip();
      const traceSeam = () => {
        ctx.moveTo(-rx - 2, -0.8);
        ctx.quadraticCurveTo(0, 1.8, rx + 2, -0.8);
      };
      ctx.beginPath();
      ctx.moveTo(0, 0.5);
      ctx.quadraticCurveTo(rx * 0.52, 0.4, rx + 2, -0.8);
      ctx.lineTo(rx + 2, ry + 2);
      ctx.lineTo(0, ry + 2);
      ctx.closePath();
      ctx.fillStyle = lPress > 0.08 ? colors.left : "#fafaf7";
      ctx.fill();
      if (lPress > 0.08) {
        ctx.fillStyle = `rgba(18, 22, 28, ${(0.18 * lPress).toFixed(3)})`;
        ctx.fillRect(0, -1, rx + 2, 3.8);
        ctx.fillRect(0, -1, 2.2, ry + 2);
      }
      ctx.beginPath();
      ctx.moveTo(-rx - 2, -0.8);
      ctx.quadraticCurveTo(-rx * 0.52, 0.4, 0, 0.5);
      ctx.lineTo(0, ry + 2);
      ctx.lineTo(-rx - 2, ry + 2);
      ctx.closePath();
      ctx.fillStyle = rPress > 0.08 ? colors.right : "#fafaf7";
      ctx.fill();
      if (rPress > 0.08) {
        ctx.fillStyle = `rgba(18, 22, 28, ${(0.18 * rPress).toFixed(3)})`;
        ctx.fillRect(-rx - 2, -1, rx + 2, 3.8);
        ctx.fillRect(-2.2, -1, 2.2, ry + 2);
      }
      ctx.strokeStyle = "rgba(42, 45, 52, 0.56)";
      ctx.lineWidth = 1.25;
      ctx.beginPath();
      traceSeam();
      ctx.stroke();
      ctx.strokeStyle = "rgba(42, 45, 52, 0.66)";
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      ctx.moveTo(0, 0.6);
      ctx.lineTo(0, ry + 1);
      ctx.stroke();
      ctx.fillStyle = "#2d2f36";
      this.roundRect(ctx, -2.5, 4.2, 5, 9.4, 2.5);
      ctx.fill();
      ctx.fillStyle = mPress > 0.12 ? colors.middle : "#6b6f78";
      this.roundRect(ctx, -1.7, 5 + this.mouseMiddlePress * 0.8, 3.4, 7.6, 1.7);
      ctx.fill();
      ctx.strokeStyle = "rgba(255, 255, 255, 0.45)";
      ctx.lineWidth = 0.8;
      ctx.beginPath();
      ctx.moveTo(-1, 8.8 + this.mouseMiddlePress * 0.8);
      ctx.lineTo(1, 8.8 + this.mouseMiddlePress * 0.8);
      ctx.stroke();
      ctx.font = '800 7.6px "Segoe UI", system-ui, sans-serif';
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillStyle = lPress > 0.12 ? "#14161a" : "rgba(72, 76, 86, 0.56)";
      ctx.fillText("L", 7.4, 14 + lPress * 0.9);
      ctx.fillStyle = rPress > 0.12 ? "#ffffff" : "rgba(72, 76, 86, 0.56)";
      ctx.fillText("R", -7.4, 14 + rPress * 0.9);
      ctx.restore();
      ctx.strokeStyle = "#2b2d34";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }
    drawKeyboard(ctx) {
      var _a, _b;
      const layout = getKeyboardLayout(this.keyboardLayout);
      const isCatFacing = this.keyboardOrientation === "cat";
      const mac = layout.id === "macbook";
      const finish = macbookFinishes[this.whiteKeyboard ? "white" : "black"];
      const isDenseLayout = this.keyboardLayout === "108" || this.keyboardLayout === "98";
      const padX = 7;
      const padY = 6;
      const innerW = this.kbWidth - padX * 2;
      const innerH = this.kbHeight - padY * 2;
      ctx.save();
      ctx.translate(this.kbCenterX, this.kbCenterY + this.kbBounce * 1.1 + this.deskHopY);
      ctx.rotate(this.kbTiltRad);
      const topHalfW = this.kbWidth * this.deskWidthScale(-this.kbHeight / 2) / 2;
      const botHalfW = this.kbWidth * this.deskWidthScale(this.kbHeight / 2) / 2;
      const halfH = this.kbHeight / 2;
      const rowH = innerH / layout.totalRows;
      const unitW = innerW / layout.totalUnits;
      const gap = isDenseLayout ? 0.85 : 0.9;
      const drawSingleKey = (targetCtx, key, press, isTailSelected, isTailHovered, pickerAccentTop2, pickerAccentSide2) => {
        var _a2, _b2;
        const rY = (_a2 = key.rowY) != null ? _a2 : key.row;
        const rSpan = (_b2 = key.rowSpan) != null ? _b2 : 1;
        const screenRowTop = isCatFacing ? layout.totalRows - (rY + rSpan) : rY;
        const screenUStart = isCatFacing ? layout.totalUnits - (key.uStart + key.uWidth) : key.uStart;
        const rowCenterFrac = (screenRowTop + rSpan * 0.5) / layout.totalRows;
        const depthScale = 0.94 + rowCenterFrac * 0.09;
        const rawX = -innerW / 2 + screenUStart * unitW + gap * 0.5;
        const rawW = key.uWidth * unitW - gap;
        const x = rawX * depthScale;
        const w = rawW * depthScale;
        const y = -innerH / 2 + screenRowTop * rowH + gap * 0.5 + press * 2;
        const h = rSpan * rowH - gap - 0.8;
        let topColor = mac ? finish.top : "#f8f8f5";
        let sideColor = mac ? finish.side : "#d0d2cc";
        if (press > 0.14) {
          topColor = this.customSkin ? this.customSkin.accentColor : this.catBreed === "dafeiyu" ? "#5cc8ff" : this.catBreed === "ragdoll" ? "#7ac7ff" : "#d2f244";
          sideColor = this.customSkin ? this.customSkin.accentSideColor : this.catBreed === "dafeiyu" ? "#2563eb" : this.catBreed === "ragdoll" ? "#4690d8" : "#8cb014";
        } else if (isTailSelected) {
          topColor = pickerAccentTop2;
          sideColor = pickerAccentSide2;
        } else if (key.accent === "orange") {
          topColor = "#f4a524";
          sideColor = "#c27a10";
        } else if (key.accent === "mod") {
          topColor = "#efefeb";
          sideColor = "#c7c9c3";
        }
        if (press > 0.01) {
          targetCtx.fillStyle = mac ? finish.plate : "#d4d6d1";
          targetCtx.fillRect(x - 0.4, -innerH / 2 + screenRowTop * rowH + gap * 0.5 - 0.4, w + 0.8, h + 3.8);
        }
        targetCtx.fillStyle = sideColor;
        this.roundRect(targetCtx, x, y + 1.4, w, h, 1.8);
        targetCtx.fill();
        targetCtx.fillStyle = topColor;
        this.roundRect(targetCtx, x, y, w, h - 0.9, 1.8);
        targetCtx.fill();
        if (isTailHovered) {
          targetCtx.save();
          targetCtx.strokeStyle = isTailSelected ? "#111214" : pickerAccentTop2;
          targetCtx.lineWidth = 1.65;
          this.roundRect(targetCtx, x - 0.3, y - 0.3, w + 0.6, h - 0.3, 2);
          targetCtx.stroke();
          targetCtx.restore();
        } else if (isTailSelected) {
          targetCtx.save();
          targetCtx.strokeStyle = "rgba(17, 18, 20, 0.55)";
          targetCtx.lineWidth = 0.85;
          this.roundRect(targetCtx, x + 0.25, y + 0.25, w - 0.5, h - 1.4, 1.6);
          targetCtx.stroke();
          targetCtx.restore();
        }
        if (mac) {
          targetCtx.save();
          targetCtx.translate(x + w / 2, y + (h - 0.9) / 2);
          paintMacBookLegend(
            targetCtx,
            key,
            w,
            h - 0.9,
            isCatFacing,
            press > 0.14 || isTailSelected ? "#111214" : finish.ink
          );
          targetCtx.restore();
          return;
        }
        const legend = key.id === "space" ? isTailSelected ? "\u2423" : "" : key.id === "esc" ? "Esc" : key.label;
        if (legend) {
          const isWideWord = legend.length >= 3;
          const fontSize = isDenseLayout ? isWideWord ? 5 : legend.length === 2 ? 5.8 : 7.2 : isWideWord ? 5.6 : legend.length === 2 ? 6.4 : 7.8;
          targetCtx.save();
          targetCtx.translate(x + w * 0.5, y + (h - 0.9) * 0.5);
          if (isCatFacing) {
            targetCtx.rotate(Math.PI);
          }
          targetCtx.font = `700 ${fontSize}px "Segoe UI", system-ui, sans-serif`;
          targetCtx.fillStyle = press > 0.14 || isTailSelected ? "#111214" : key.accent === "orange" ? "#ffffff" : "#2c2f36";
          targetCtx.textAlign = "center";
          targetCtx.textBaseline = "middle";
          targetCtx.fillText(legend, 0, 0);
          targetCtx.restore();
        }
      };
      const pickerAccentTop = this.catBreed === "dafeiyu" ? "#5cc8ff" : this.catBreed === "ragdoll" ? "#7ac7ff" : "#c8f538";
      const pickerAccentSide = this.catBreed === "dafeiyu" ? "#2563eb" : this.catBreed === "ragdoll" ? "#4690d8" : "#8cb014";
      if (!this.tailPickerActive) {
        const { uniformScale } = this.getViewportTransform();
        const maxCacheScale = this.isMacDesktop ? 1.5 : 2;
        const cacheScale = Math.min(maxCacheScale, Math.max(1.5, Math.ceil(uniformScale * 2) / 2));
        const padMargin = 20;
        const cacheLogW = Math.ceil(botHalfW * 2 + padMargin * 2);
        const cacheLogH = Math.ceil(this.kbHeight + padMargin * 2);
        const nextKey = `${this.keyboardLayout}|${this.whiteKeyboard}|${this.keyboardOrientation}|${this.kbWidth}|${this.kbHeight}|${cacheScale}|${this.chromaKeyBg ? 1 : 0}`;
        if (!this.kbCacheCanvas || this.kbCacheKey !== nextKey) {
          if (!this.kbCacheCanvas) this.kbCacheCanvas = document.createElement("canvas");
          this.kbCacheCanvas.width = Math.round(cacheLogW * cacheScale);
          this.kbCacheCanvas.height = Math.round(cacheLogH * cacheScale);
          const cg = this.isMacDesktop ? (_a = this.kbCacheCanvas.getContext("2d", { alpha: true, willReadFrequently: true })) != null ? _a : this.kbCacheCanvas.getContext("2d") : this.kbCacheCanvas.getContext("2d");
          if (cg) {
            cg.clearRect(0, 0, this.kbCacheCanvas.width, this.kbCacheCanvas.height);
            cg.save();
            cg.scale(cacheScale, cacheScale);
            cg.translate(cacheLogW * 0.5, cacheLogH * 0.5);
            cg.save();
            if (!this.chromaKeyBg) {
              cg.shadowColor = "rgba(0, 0, 0, 0.34)";
              cg.shadowBlur = 11;
              cg.shadowOffsetY = 5;
            }
            cg.fillStyle = "#191a1e";
            this.trapezoidPath(cg, topHalfW, botHalfW, -halfH + 3.5, halfH + 5.5, 6.5);
            cg.fill();
            cg.restore();
            cg.fillStyle = mac ? finish.shell : "#24262c";
            cg.strokeStyle = "#363840";
            cg.lineWidth = 1.1;
            this.trapezoidPath(cg, topHalfW, botHalfW, -halfH, halfH, 6.5);
            cg.fill();
            cg.stroke();
            cg.fillStyle = mac ? finish.plate : "#d4d6d1";
            this.trapezoidPath(cg, topHalfW - 5, botHalfW - 5, -halfH + 4, halfH - 4, 3.5);
            cg.fill();
            for (const key of layout.keys) {
              drawSingleKey(cg, key, 0, false, false, pickerAccentTop, pickerAccentSide);
            }
            cg.restore();
            this.kbCacheKey = nextKey;
          }
        }
        if (this.kbCacheCanvas) {
          ctx.drawImage(this.kbCacheCanvas, -cacheLogW * 0.5, -cacheLogH * 0.5, cacheLogW, cacheLogH);
          for (const key of layout.keys) {
            const anim = this.keyAnims.get(key.id);
            const press = anim ? anim.pressAmount : 0;
            if (press > 0.01) {
              drawSingleKey(ctx, key, press, false, false, pickerAccentTop, pickerAccentSide);
            }
          }
        }
      } else {
        ctx.save();
        if (!this.chromaKeyBg) {
          ctx.shadowColor = "rgba(0, 0, 0, 0.34)";
          ctx.shadowBlur = 0;
          ctx.shadowOffsetY = 5;
        }
        ctx.fillStyle = "#191a1e";
        this.trapezoidPath(ctx, topHalfW, botHalfW, -halfH + 3.5, halfH + 5.5, 6.5);
        ctx.fill();
        ctx.restore();
        ctx.fillStyle = mac ? finish.shell : "#24262c";
        ctx.strokeStyle = pickerAccentTop;
        ctx.lineWidth = 2;
        this.trapezoidPath(ctx, topHalfW, botHalfW, -halfH, halfH, 6.5);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = mac ? finish.plate : "#d4d6d1";
        this.trapezoidPath(ctx, topHalfW - 5, botHalfW - 5, -halfH + 4, halfH - 4, 3.5);
        ctx.fill();
        const selectedTailKeys = (_b = this.tailPickerSelection) != null ? _b : this.tailKeyIdSet;
        for (const key of layout.keys) {
          const anim = this.keyAnims.get(key.id);
          const press = anim ? anim.pressAmount : 0;
          const isTailSelected = selectedTailKeys.has(key.id);
          const isTailHovered = this.tailPickerHoverId === key.id;
          drawSingleKey(ctx, key, press, isTailSelected, isTailHovered, pickerAccentTop, pickerAccentSide);
        }
      }
      if (this.privacyClose > 0.08) {
        ctx.save();
        ctx.globalAlpha = this.privacyClose;
        ctx.fillStyle = "rgba(15, 20, 32, 0.74)";
        this.trapezoidPath(ctx, topHalfW - 2, botHalfW - 2, -halfH + 1.5, halfH - 1.5, 5.5);
        ctx.fill();
        ctx.strokeStyle = "rgba(244, 114, 182, 0.45)";
        ctx.lineWidth = 1.4;
        ctx.stroke();
        ctx.font = '700 11.5px "Segoe UI", "PingFang SC", "Microsoft YaHei", "Yu Gothic UI", "Malgun Gothic", "Noto Sans", sans-serif';
        ctx.fillStyle = "#fbcfe8";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        const dots = performance.now() - this.privacyTypingAt < 350 ? " \u2022 \u2022 \u2022" : "";
        const label = t(
          this.catBreed === "dafeiyu" ? "privacy.keys_hidden_dafeiyu" : "privacy.keys_hidden"
        );
        ctx.fillText(label + dots, 0, 0, Math.max(80, topHalfW * 1.88));
        ctx.restore();
      }
      ctx.restore();
    }
    /**
     * True-scale plush velvety cat arm & chubby rounded paw ball (1:1 match to reference photo & 8.3s / 13.2s / 31.0s!)
     */
    drawPlumpCatArm(ctx, side, sx, sy, px, py, squash, withCrease, isSmear = false) {
      const dx = px - sx;
      const dy = py - sy;
      const len = Math.max(1, Math.hypot(dx, dy));
      const ux = dx / len;
      const uy = dy / len;
      const nx = -uy;
      const ny = ux;
      const wristDist = Math.max(6, len - 8);
      const wx = sx + ux * wristDist;
      const wy = sy + uy * wristDist;
      const rShoulder = 15;
      const rWrist = 10.6;
      const pawRx = 14.8 * (1 + squash * 0.14);
      const pawRy = 12 * (1 - squash * 0.12);
      if (this.customSkin) {
        this.drawCustomPlumpArm(ctx, this.customSkin, side, sx, sy, px, py, squash, withCrease, isSmear);
        return;
      }
      const isRagdoll = this.catBreed === "ragdoll";
      ctx.save();
      const bowSide = side === "left" ? -1 : 1;
      const bowAmp = Math.min(7.5, len * 0.052);
      const midX = (sx + wx) * 0.5 + bowSide * bowAmp * Math.abs(uy);
      const midY = (sy + wy) * 0.5 + bowAmp * 0.45 * Math.abs(ux);
      if (isRagdoll) {
        const armGrad = ctx.createLinearGradient(sx, sy, px, py);
        if (isSmear) {
          armGrad.addColorStop(0, "rgba(249, 246, 239, 0.0)");
          armGrad.addColorStop(0.45, "rgba(249, 246, 239, 0.0)");
          armGrad.addColorStop(0.75, "rgba(249, 246, 239, 0.58)");
          armGrad.addColorStop(1, "rgba(252, 250, 244, 0.85)");
        } else {
          armGrad.addColorStop(0, "rgba(226, 219, 208, 0.0)");
          armGrad.addColorStop(0.11, "rgba(232, 226, 216, 1.0)");
          armGrad.addColorStop(0.32, "#f5f1e8");
          armGrad.addColorStop(0.62, "#f9f6ef");
          armGrad.addColorStop(1, "#fcfaf4");
        }
        ctx.fillStyle = armGrad;
        const traceArmPath = () => {
          ctx.beginPath();
          ctx.moveTo(sx + nx * rShoulder, sy + ny * rShoulder);
          ctx.quadraticCurveTo(
            midX + nx * (rShoulder * 0.86),
            midY + ny * (rShoulder * 0.86),
            wx + nx * rWrist,
            wy + ny * rWrist
          );
          ctx.lineTo(wx - nx * rWrist, wy - ny * rWrist);
          ctx.quadraticCurveTo(
            midX - nx * (rShoulder * 0.86),
            midY - ny * (rShoulder * 0.86),
            sx - nx * rShoulder,
            sy - ny * rShoulder
          );
          ctx.closePath();
        };
        traceArmPath();
        ctx.fill();
        if (!isSmear && side === "right" && len > 26) {
          ctx.save();
          traceArmPath();
          ctx.clip();
          const spotX = sx + ux * (len * 0.64) + nx * 2;
          const spotY = sy + uy * (len * 0.64) + ny * 2;
          const armAngle = Math.atan2(dy, dx);
          ctx.fillStyle = "rgba(134, 118, 102, 0.84)";
          ctx.shadowColor = "rgba(134, 118, 102, 0.45)";
          ctx.shadowBlur = 0;
          ctx.beginPath();
          ctx.ellipse(spotX, spotY, Math.min(13.5, len * 0.16), 8.2, armAngle, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
        ctx.save();
        if (!isSmear && !this.chromaKeyBg) {
          ctx.shadowColor = "rgba(46, 38, 30, 0.22)";
          ctx.shadowBlur = 0;
          ctx.shadowOffsetY = 1.5;
        }
        ctx.fillStyle = "#fcfaf4";
        ctx.beginPath();
        ctx.ellipse(px, py, pawRx, pawRy, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
        if (!isSmear) {
          ctx.lineWidth = 1.65;
          ctx.lineCap = "round";
          const startFrac = withCrease ? 0.22 : 0.18;
          for (const sgn of [-1, 1]) {
            const p0x = sx + nx * sgn * rShoulder;
            const p0y = sy + ny * sgn * rShoulder;
            const p1x = midX + nx * sgn * (rShoulder * 0.86);
            const p1y = midY + ny * sgn * (rShoulder * 0.86);
            const p2x = wx + nx * sgn * rWrist;
            const p2y = wy + ny * sgn * rWrist;
            const q0x = p0x + (p1x - p0x) * startFrac;
            const q0y = p0y + (p1y - p0y) * startFrac;
            const q1x = p1x + (p2x - p1x) * startFrac;
            const q1y = p1y + (p2y - p1y) * startFrac;
            const esx = q0x + (q1x - q0x) * startFrac;
            const esy = q0y + (q1y - q0y) * startFrac;
            const edgeGrad = ctx.createLinearGradient(esx, esy, p2x, p2y);
            edgeGrad.addColorStop(0, "rgba(93, 81, 72, 0.0)");
            edgeGrad.addColorStop(0.28, "rgba(93, 81, 72, 0.74)");
            edgeGrad.addColorStop(1, "rgba(93, 81, 72, 0.90)");
            ctx.strokeStyle = edgeGrad;
            ctx.beginPath();
            ctx.moveTo(esx, esy);
            ctx.quadraticCurveTo(q1x, q1y, p2x, p2y);
            ctx.stroke();
          }
          const pawAng = Math.atan2(dy, dx);
          ctx.strokeStyle = "rgba(93, 81, 72, 0.92)";
          ctx.beginPath();
          ctx.ellipse(px, py, pawRx, pawRy, 0, pawAng - Math.PI * 0.62, pawAng + Math.PI * 0.62);
          ctx.stroke();
        }
        ctx.restore();
        return;
      }
      if (isSmear) {
        const smearGrad = ctx.createLinearGradient(sx, sy, px, py);
        smearGrad.addColorStop(0, "rgba(20, 19, 20, 0.0)");
        smearGrad.addColorStop(0.4, "rgba(20, 19, 20, 0.0)");
        smearGrad.addColorStop(0.72, "rgba(20, 19, 20, 0.65)");
        smearGrad.addColorStop(1, "rgba(20, 19, 20, 1.0)");
        ctx.fillStyle = smearGrad;
      } else {
        ctx.fillStyle = "#141314";
      }
      ctx.beginPath();
      ctx.moveTo(sx + nx * rShoulder, sy + ny * rShoulder);
      ctx.quadraticCurveTo(
        midX + nx * (rShoulder * 0.86),
        midY + ny * (rShoulder * 0.86),
        wx + nx * rWrist,
        wy + ny * rWrist
      );
      ctx.lineTo(wx - nx * rWrist, wy - ny * rWrist);
      ctx.quadraticCurveTo(
        midX - nx * (rShoulder * 0.86),
        midY - ny * (rShoulder * 0.86),
        sx - nx * rShoulder,
        sy - ny * rShoulder
      );
      ctx.closePath();
      ctx.fill();
      if (!isSmear) {
        ctx.beginPath();
        ctx.arc(sx, sy, rShoulder, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.fillStyle = "#141314";
      ctx.beginPath();
      ctx.ellipse(px, py, pawRx, pawRy, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.shadowBlur = 0;
      if (!isSmear && withCrease && len > 28) {
        const startFrac = 0.18;
        const endFrac = 0.72;
        for (const sgn of [-1, 1]) {
          const csx = sx + ux * (len * startFrac) + nx * sgn * (rShoulder * 0.86);
          const csy = sy + uy * (len * startFrac) + ny * sgn * (rShoulder * 0.86);
          const cex = sx + ux * (len * endFrac) + nx * sgn * (rWrist * 1.02);
          const cey = sy + uy * (len * endFrac) + ny * sgn * (rWrist * 1.02);
          const creaseGrad = ctx.createLinearGradient(csx, csy, cex, cey);
          creaseGrad.addColorStop(0, "rgba(216, 218, 222, 0.0)");
          creaseGrad.addColorStop(0.22, "rgba(216, 218, 222, 0.65)");
          creaseGrad.addColorStop(0.84, "rgba(216, 218, 222, 0.56)");
          creaseGrad.addColorStop(1, "rgba(216, 218, 222, 0.0)");
          ctx.strokeStyle = creaseGrad;
          ctx.lineWidth = 1.3;
          ctx.lineCap = "round";
          ctx.beginPath();
          ctx.moveTo(csx, csy);
          ctx.lineTo(cex, cey);
          ctx.stroke();
        }
      }
      ctx.restore();
    }
    /**
     * Real 2-segment articulated bent kitten arm (shoulder -> elbow -> curled plump paw on chest!)
     * Matches original video 8.3s (left paw), 10.6s (both paws), 23.2s, 26.2s!
     */
    drawBentCurledArm(ctx, paw, breath, alpha) {
      const sh = this.getLiveShoulder(paw, breath);
      const cp = this.getLiveCurledPawPos(paw, breath);
      const sign = paw.side === "left" ? -1 : 1;
      const elbowX = sh.x + sign * 8;
      const elbowY = cp.y + 8;
      if (this.customSkin) {
        this.drawCustomBentArm(ctx, this.customSkin, paw, breath, alpha);
        return;
      }
      const isRagdoll = this.catBreed === "ragdoll";
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.strokeStyle = isRagdoll ? "#f6f2ea" : "#141314";
      ctx.lineWidth = 20;
      ctx.beginPath();
      ctx.moveTo(sh.x, sh.y);
      ctx.quadraticCurveTo(elbowX, elbowY, cp.x, cp.y);
      ctx.stroke();
      if (isRagdoll && paw.side === "right") {
        ctx.save();
        ctx.fillStyle = "rgba(134, 118, 102, 0.78)";
        ctx.beginPath();
        ctx.ellipse((elbowX + cp.x) * 0.5 + 2, (elbowY + cp.y) * 0.5 + 1, 7.5, 5.2, -0.35, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
      ctx.fillStyle = isRagdoll ? "#fcfaf4" : "#141314";
      ctx.beginPath();
      ctx.ellipse(cp.x, cp.y, 12.5, 11, sign * 0.2, 0, Math.PI * 2);
      ctx.fill();
      const grad = ctx.createLinearGradient(elbowX, elbowY - 12, cp.x, cp.y + 12);
      if (isRagdoll) {
        grad.addColorStop(0, "rgba(93, 81, 72, 0.0)");
        grad.addColorStop(0.28, "rgba(93, 81, 72, 0.68)");
        grad.addColorStop(0.86, "rgba(93, 81, 72, 0.78)");
        grad.addColorStop(1, "rgba(93, 81, 72, 0.35)");
      } else {
        grad.addColorStop(0, "rgba(214, 216, 220, 0.0)");
        grad.addColorStop(0.3, "rgba(214, 216, 220, 0.65)");
        grad.addColorStop(0.85, "rgba(220, 222, 226, 0.72)");
        grad.addColorStop(1, "rgba(220, 222, 226, 0.25)");
      }
      ctx.strokeStyle = grad;
      ctx.lineWidth = isRagdoll ? 1.65 : 1.4;
      ctx.beginPath();
      ctx.moveTo(elbowX + sign * 8, elbowY - 16);
      ctx.quadraticCurveTo(elbowX + sign * 4, elbowY + 12, cp.x + sign * 2, cp.y + 10);
      ctx.quadraticCurveTo(cp.x - sign * 11, cp.y + 8, cp.x - sign * 12, cp.y - 4);
      ctx.stroke();
      ctx.restore();
    }
    drawPaw(ctx, paw, breath) {
      if (paw.idleWeight > 0.05) {
        ctx.save();
        ctx.globalAlpha = paw.idleWeight;
        if (paw.side === "right" && this.leftPaw.mode === "mouse") {
          const sh = this.getLiveShoulder(paw, breath);
          const baseSp = this.spinePoint(1, breath);
          this.drawPlumpCatArm(ctx, "right", sh.x, sh.y + 4, baseSp.x + 30, baseSp.y - 2, 0, true);
        } else {
          const topSp = this.spinePoint(0.66, breath);
          const midSp = this.spinePoint(0.84, breath);
          const botSp = this.spinePoint(1, breath);
          const sign = paw.side === "left" ? -1 : 1;
          const outerTopX = topSp.x + sign * 41;
          const outerBotX = botSp.x + sign * 35;
          const innerTopX = topSp.x + sign * 6.5;
          const innerBotX = botSp.x + sign * 9.5;
          if (this.customSkin) {
            this.drawCustomIdleLegDetails(ctx, this.customSkin, paw, topSp, midSp, botSp, sign, outerTopX, outerBotX, innerTopX, innerBotX);
          } else {
            const isRagdoll = this.catBreed === "ragdoll";
            if (isRagdoll && paw.side === "right") {
              ctx.save();
              ctx.fillStyle = "rgba(134, 118, 102, 0.80)";
              ctx.shadowColor = "rgba(134, 118, 102, 0.40)";
              ctx.shadowBlur = 0;
              ctx.beginPath();
              ctx.ellipse(midSp.x + 21, midSp.y + 12, 9.5, 13.5, 0.22, 0, Math.PI * 2);
              ctx.fill();
              ctx.restore();
            }
            const lineGrad = ctx.createLinearGradient(topSp.x, topSp.y, botSp.x, botSp.y);
            if (isRagdoll) {
              lineGrad.addColorStop(0, "rgba(93, 81, 72, 0.0)");
              lineGrad.addColorStop(0.18, "rgba(93, 81, 72, 0.62)");
              lineGrad.addColorStop(0.92, "rgba(93, 81, 72, 0.68)");
              lineGrad.addColorStop(1, "rgba(93, 81, 72, 0.28)");
            } else {
              lineGrad.addColorStop(0, "rgba(210, 212, 216, 0.0)");
              lineGrad.addColorStop(0.18, "rgba(210, 212, 216, 0.64)");
              lineGrad.addColorStop(0.92, "rgba(210, 212, 216, 0.62)");
              lineGrad.addColorStop(1, "rgba(210, 212, 216, 0.25)");
            }
            ctx.strokeStyle = lineGrad;
            ctx.lineWidth = isRagdoll ? 1.55 : 1.4;
            ctx.lineCap = "round";
            ctx.beginPath();
            ctx.moveTo(outerTopX, topSp.y);
            ctx.quadraticCurveTo(midSp.x + sign * 41, midSp.y, outerBotX, botSp.y - 1);
            ctx.stroke();
            ctx.beginPath();
            ctx.moveTo(innerTopX, topSp.y + 10);
            ctx.lineTo(innerBotX, botSp.y - 1);
            ctx.stroke();
          }
        }
        ctx.restore();
      }
      if (paw.curlWeight > 0.05) {
        this.drawBentCurledArm(ctx, paw, breath, paw.curlWeight);
      }
      const activeArmWeight = Math.max(0, 1 - paw.idleWeight - paw.curlWeight);
      if (activeArmWeight > 0.05) {
        const sh = this.getLiveShoulder(paw, breath);
        const px = paw.pos.x;
        const mouseClickDrop = paw.mode === "mouse" ? Math.max(this.mouseLeftPress, this.mouseRightPress, this.mouseMiddlePress) * 1.8 : 0;
        const py = paw.pos.y + mouseClickDrop;
        ctx.save();
        ctx.globalAlpha = Math.min(1, activeArmWeight * 1.2);
        if (paw.mode !== "idle" && paw.mode !== "curled") {
          for (const sm of paw.smears) {
            ctx.save();
            const smearMult = this.customSkin || this.catBreed === "ragdoll" ? 0.58 : 1;
            ctx.globalAlpha = Math.max(0, sm.alpha * activeArmWeight * smearMult);
            this.drawPlumpCatArm(ctx, paw.side, sm.sx, sm.sy, sm.px, sm.py, 0, false, true);
            ctx.restore();
          }
        }
        if (paw.mode !== "peek") {
          this.drawPlumpCatArm(
            ctx,
            paw.side,
            sh.x,
            sh.y,
            px,
            py,
            paw.mode === "privacy" ? 0.24 : paw.impactSquash,
            paw.mode !== "mouse",
            false
          );
          if (paw.mode === "privacy") {
            this.drawPrivacyPawCap(ctx, paw, px, py);
          }
        }
        ctx.restore();
      }
    }
    /** Crisp plush paw dome + cute curved toe-clefts when covering eyes in Privacy Mode (high contrast on both Black & Light coats!). */
    drawPrivacyPawCap(ctx, paw, px, py) {
      var _a;
      const sign = paw.side === "left" ? -1 : 1;
      const isRagdoll = this.catBreed === "ragdoll";
      const fill = this.customSkin ? this.customSkin.pawColor : isRagdoll ? "#fcfaf4" : "#141314";
      const isDarkPaw = !isRagdoll && (!this.customSkin || fill.startsWith("#") && fill.length === 7 && parseInt(fill.slice(1, 3), 16) * 0.299 + parseInt(fill.slice(3, 5), 16) * 0.587 + parseInt(fill.slice(5, 7), 16) * 0.114 < 115);
      const contourCol = isDarkPaw ? ((_a = this.customSkin) == null ? void 0 : _a.armCreaseColor) || "rgba(218, 222, 232, 0.58)" : this.customSkin ? this.customSkin.pawOutlineColor || this.customSkin.outlineColor || "rgba(80, 68, 60, 0.72)" : "rgba(93, 81, 72, 0.78)";
      ctx.save();
      ctx.translate(px, py);
      ctx.rotate(-sign * 0.18);
      const rx = 18.2;
      const ry = 15.2;
      ctx.fillStyle = isDarkPaw && !this.customSkin ? "#1c1c21" : fill;
      ctx.beginPath();
      ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = contourCol;
      ctx.lineWidth = isDarkPaw ? 1.65 : 1.65;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.ellipse(0, 0, rx, ry, 0, -Math.PI * 1.02, Math.PI * 0.02);
      ctx.stroke();
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(-5.2, -ry + 1.2);
      ctx.lineTo(-4.2, -ry + 6.4);
      ctx.moveTo(5.2, -ry + 1.2);
      ctx.lineTo(4.2, -ry + 6.4);
      ctx.stroke();
      ctx.restore();
    }
    /** Renders two chubby 2D paws wrapped flush around the vertical screen border above & below the peeking cat head! */
    drawScreenEdgePeekPaws(ctx, peekP) {
      var _a, _b;
      const { offsetX, offsetY, uniformScale } = this.getViewportTransform();
      const s = Math.max(1e-3, uniformScale);
      const leftEdge = -offsetX / s;
      const rightEdge = (this.canvas.width - offsetX) / s;
      const topEdge = -offsetY / s;
      const bottomEdge = (this.canvas.height - offsetY) / s;
      const midY = (topEdge + bottomEdge) * 0.5;
      const isLeft = this.peekVisualEdge === "left";
      const dir = isLeft ? 1 : -1;
      const edgeX = isLeft ? leftEdge : rightEdge;
      const alpha = Math.max(0, Math.min(1, (peekP - 0.22) / 0.38));
      const slide = (1 - Math.min(1, peekP)) * 22;
      const isRagdoll = this.catBreed === "ragdoll";
      const fill = this.customSkin ? this.customSkin.pawColor : isRagdoll ? "#f9f6ef" : "#08080a";
      const isDarkPaw = !isRagdoll && (!this.customSkin || fill.startsWith("#") && fill.length === 7 && parseInt(fill.slice(1, 3), 16) * 0.299 + parseInt(fill.slice(3, 5), 16) * 0.587 + parseInt(fill.slice(5, 7), 16) * 0.114 < 115);
      const stroke = isDarkPaw ? ((_a = this.customSkin) == null ? void 0 : _a.armCreaseColor) || "rgba(215, 218, 226, 0.36)" : this.customSkin ? this.customSkin.pawOutlineColor || this.customSkin.outlineColor || "rgba(72, 62, 56, 0.55)" : "rgba(93, 81, 72, 0.65)";
      const toeInk = isDarkPaw ? ((_b = this.customSkin) == null ? void 0 : _b.armCreaseColor) || "rgba(220, 224, 232, 0.38)" : this.customSkin ? this.customSkin.pawOutlineColor || this.customSkin.outlineColor || "rgba(92, 80, 70, 0.50)" : "rgba(110, 96, 86, 0.50)";
      ctx.save();
      ctx.globalAlpha = alpha;
      for (const side of [-1, 1]) {
        const bob = Math.sin(this.elapsed * 2.4 + (side < 0 ? 0 : Math.PI)) * 1.1;
        const py = midY + (side < 0 ? -53 : 63) + bob;
        const anchorX = edgeX - dir * slide;
        ctx.save();
        ctx.translate(anchorX, py);
        ctx.scale(dir, 1);
        ctx.fillStyle = fill;
        ctx.strokeStyle = stroke;
        ctx.lineWidth = 1.65;
        ctx.beginPath();
        ctx.moveTo(-18, -11.5);
        ctx.lineTo(5.5, -11.5);
        ctx.bezierCurveTo(14.5, -11.5, 17.5, -5.5, 17.5, 0);
        ctx.bezierCurveTo(17.5, 5.5, 14.5, 11.5, 5.5, 11.5);
        ctx.lineTo(-18, 11.5);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.strokeStyle = toeInk;
        ctx.lineWidth = 1.3;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(15.6, -4.2);
        ctx.lineTo(10.6, -3.5);
        ctx.moveTo(15.6, 4.2);
        ctx.lineTo(10.6, 3.5);
        ctx.stroke();
        ctx.restore();
      }
      ctx.restore();
    }
    drawKeyBubbles(ctx) {
      const now = performance.now();
      for (const b of this.bubbles) {
        const age = now - b.createdAt;
        const t2 = Math.min(1, age / b.lifetime);
        let scale = 1;
        if (t2 < 0.11) {
          const p = t2 / 0.11;
          scale = 0.62 + Math.sin(p * Math.PI * 0.65) * 0.44;
        } else if (t2 > 0.76) {
          scale = 1 - (t2 - 0.76) / 0.24 * 0.1;
        }
        const alpha = t2 < 0.72 ? 1 : Math.max(0, 1 - (t2 - 0.72) / 0.28);
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.translate(b.x, b.y);
        ctx.rotate(b.rot);
        ctx.scale(scale, scale);
        ctx.font = '700 12px "Segoe UI", system-ui, sans-serif';
        const textW = ctx.measureText(b.label).width;
        const boxW = b.isSpace ? 40 : Math.max(24, textW + 13);
        const boxH = 24;
        const bx = -boxW / 2;
        const by = -boxH / 2;
        if (!this.chromaKeyBg) {
          ctx.shadowColor = "rgba(0, 0, 0, 0.22)";
          ctx.shadowBlur = 0;
          ctx.shadowOffsetY = 2;
        }
        ctx.fillStyle = "#c8cac6";
        this.roundRect(ctx, bx, by + 2.2, boxW, boxH, 5.5);
        ctx.fill();
        ctx.shadowBlur = 0;
        ctx.fillStyle = "#ffffff";
        ctx.strokeStyle = "rgba(38, 40, 46, 0.42)";
        ctx.lineWidth = 1.05;
        this.roundRect(ctx, bx, by, boxW, boxH - 1.3, 5.5);
        ctx.fill();
        ctx.stroke();
        if (b.isSpace) {
          ctx.strokeStyle = "#222429";
          ctx.lineWidth = 1.55;
          ctx.lineCap = "round";
          ctx.lineJoin = "round";
          ctx.beginPath();
          ctx.moveTo(-9, -1);
          ctx.lineTo(-9, 2);
          ctx.lineTo(9, 2);
          ctx.lineTo(9, -1);
          ctx.stroke();
        } else {
          ctx.fillStyle = "#1e2025";
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          ctx.fillText(b.label, 0, -0.5);
        }
        ctx.restore();
      }
    }
    drawMouseBadges(ctx) {
      const now = performance.now();
      for (let i = 0; i < this.mouseBadges.length; i++) {
        const b = this.mouseBadges[i];
        const t2 = Math.min(1, (now - b.createdAt) / b.lifetime);
        let scale = 1;
        if (t2 < 0.14) {
          scale = 0.65 + Math.sin(t2 / 0.14 * Math.PI * 0.65) * 0.42;
        } else if (t2 > 0.72) {
          scale = 1 - (t2 - 0.72) / 0.28 * 0.12;
        }
        const alpha = t2 < 0.68 ? 1 : Math.max(0, 1 - (t2 - 0.68) / 0.32);
        const liftY = t2 * 14 + (this.mouseBadges.length - 1 - i) * 18;
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.translate(b.x, b.y - liftY);
        ctx.scale(scale, scale);
        const boxW = 34;
        const boxH = 19;
        const bx = -boxW / 2;
        const by = -boxH / 2;
        if (!this.chromaKeyBg) {
          ctx.shadowColor = "rgba(0, 0, 0, 0.24)";
          ctx.shadowBlur = 0;
          ctx.shadowOffsetY = 1.5;
        }
        ctx.fillStyle = "#22242a";
        this.roundRect(ctx, bx, by + 1.6, boxW, boxH, 5);
        ctx.fill();
        ctx.shadowBlur = 0;
        ctx.fillStyle = b.color;
        ctx.strokeStyle = "rgba(20, 22, 28, 0.45)";
        ctx.lineWidth = 1;
        this.roundRect(ctx, bx, by, boxW, boxH - 1, 5);
        ctx.fill();
        ctx.stroke();
        ctx.font = '800 9.5px "Segoe UI", system-ui, sans-serif';
        ctx.fillStyle = b.label === "RMB" && b.color === "#ff7b3b" ? "#ffffff" : "#14161a";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(b.label, 0, -0.3);
        ctx.restore();
      }
    }
    drawCustomCatBody(ctx, s, breath, purrShift) {
      var _a, _b;
      const leftPts = [];
      const rightPts = [];
      const scruffSlim = Math.min(1, this.scruffAmount) * 0.14;
      const bellySwell = 1 + this.sleepAmount * 0.085 - scruffSlim;
      const headCenter = this.spinePoint(0.24, breath);
      const hcx = headCenter.x + purrShift;
      const hcy = headCenter.y;
      const contour = s.contour;
      const hwScale = contour.headWidth;
      const jawSq = contour.jawSquareness;
      const chubby = contour.bodyChubbiness;
      const isFox = contour.faceShape === "fox";
      const isOval = contour.faceShape === "oval";
      for (const slice of BODY_SLICES) {
        const sp = this.spinePoint(slice.t, breath);
        let mult = 1;
        if (slice.t <= 0.14) {
          mult = hwScale * (1 + jawSq * 0.08) * (isOval ? 0.94 : 1);
        } else if (slice.t <= 0.24) {
          mult = hwScale * (1 + jawSq * 0.1) * (isOval ? 0.96 : 1);
        } else if (slice.t <= 0.33) {
          mult = hwScale * (1 + jawSq * 0.11) * (isFox ? 0.88 : 1);
        } else if (slice.t <= 0.4) {
          mult = (hwScale * 0.48 + chubby * 0.52) * (1 + jawSq * 0.08) * (isFox ? 0.9 : 1);
        } else {
          mult = chubby * (slice.t > 0.45 ? bellySwell : 1);
        }
        const hw = slice.hw * mult;
        if (slice.t <= 0.38) {
          const tiltW = slice.t <= 0.3 ? 1 : (0.42 - slice.t) / 0.12;
          const ang = this.headTilt * tiltW;
          const cosA = Math.cos(ang);
          const sinA = Math.sin(ang);
          const relY = sp.y - hcy;
          const lx0 = sp.x + purrShift - hw - hcx;
          const rx0 = sp.x + purrShift + hw - hcx;
          leftPts.push({ x: hcx + lx0 * cosA - relY * sinA, y: hcy + lx0 * sinA + relY * cosA });
          rightPts.push({ x: hcx + rx0 * cosA - relY * sinA, y: hcy + rx0 * sinA + relY * cosA });
        } else {
          leftPts.push({ x: sp.x + purrShift - hw, y: sp.y });
          rightPts.push({ x: sp.x + purrShift + hw, y: sp.y });
        }
      }
      const crownRelY = this.spinePoint(0.11, breath).y - hcy - jawSq * 1.5 - (isOval ? 6 : 0);
      const crownPt = {
        x: hcx - crownRelY * Math.sin(this.headTilt),
        y: hcy + crownRelY * Math.cos(this.headTilt)
      };
      const basePt = this.spinePoint(1, breath);
      ctx.save();
      if (!this.chromaKeyBg) {
        ctx.shadowColor = s.isDarkBase ? "rgba(18, 17, 18, 0.42)" : "rgba(30, 32, 42, 0.22)";
        ctx.shadowBlur = 0;
        if (!s.isDarkBase) ctx.shadowOffsetY = 2;
      }
      ctx.fillStyle = s.pawColor;
      ctx.strokeStyle = s.pawOutlineColor || s.outlineColor || "transparent";
      ctx.lineWidth = 1.85;
      const scruffFootDrop = Math.min(1, this.scruffAmount) * 12;
      const scruffFootSway = Math.min(1, this.scruffAmount) * this.scruffSwing * 14;
      const scruffFootRot = Math.min(1, this.scruffAmount) * this.scruffSwing * 0.24;
      const scruffFootScaleX = 1 - Math.min(1, this.scruffAmount) * 0.14;
      const scruffFootScaleY = 1 + Math.min(1, this.scruffAmount) * 0.24;
      for (const [fx, fy, rx, ry] of [
        [basePt.x - 42 + scruffFootSway, basePt.y - 3 + scruffFootDrop, 14.5 * scruffFootScaleX, 11.5 * scruffFootScaleY],
        [basePt.x + 32 + scruffFootSway, basePt.y - 1 + scruffFootDrop, 15 * scruffFootScaleX, 11.5 * scruffFootScaleY]
      ]) {
        ctx.beginPath();
        ctx.ellipse(fx, fy, rx, ry, scruffFootRot, 0, Math.PI * 2);
        ctx.fill();
        if (s.pawOutlineColor || s.outlineColor) {
          ctx.save();
          ctx.shadowBlur = 0;
          ctx.shadowOffsetY = 0;
          ctx.stroke();
          ctx.restore();
        }
      }
      const traceBodyPath = () => {
        ctx.beginPath();
        const crownCos = Math.cos(this.headTilt);
        const crownSin = Math.sin(this.headTilt);
        const shoulderInset = 14 * (1 - jawSq * 0.35);
        const shoulderLift = 6 * (1 - jawSq * 0.3) + (isOval ? 3 : 0);
        const crownArch = -2 + jawSq * 1.4 - (isOval ? 4 : 0);
        ctx.moveTo(
          leftPts[0].x + shoulderInset * crownCos + shoulderLift * crownSin,
          leftPts[0].y + shoulderInset * crownSin - shoulderLift * crownCos
        );
        ctx.quadraticCurveTo(
          crownPt.x,
          crownPt.y + crownArch,
          rightPts[0].x - shoulderInset * crownCos + shoulderLift * crownSin,
          rightPts[0].y - shoulderInset * crownSin - shoulderLift * crownCos
        );
        ctx.lineTo(rightPts[0].x, rightPts[0].y);
        for (let i = 0; i < rightPts.length - 1; i++) {
          const p0 = rightPts[i];
          const p1 = rightPts[i + 1];
          if (jawSq > 0.35 && i <= 2) {
            const k = 0.5 + jawSq * 0.36;
            ctx.quadraticCurveTo(p0.x, p0.y, p0.x + (p1.x - p0.x) * k, p0.y + (p1.y - p0.y) * k);
          } else {
            ctx.quadraticCurveTo(p0.x, p0.y, (p0.x + p1.x) * 0.5, (p0.y + p1.y) * 0.5);
          }
        }
        ctx.lineTo(rightPts[rightPts.length - 1].x, rightPts[rightPts.length - 1].y);
        ctx.quadraticCurveTo(basePt.x + purrShift, basePt.y + 6, leftPts[leftPts.length - 1].x, leftPts[leftPts.length - 1].y);
        for (let i = leftPts.length - 1; i > 0; i--) {
          const p0 = leftPts[i];
          const p1 = leftPts[i - 1];
          if (jawSq > 0.35 && i <= 3) {
            const k = 0.5 + jawSq * 0.36;
            ctx.quadraticCurveTo(p0.x, p0.y, p0.x + (p1.x - p0.x) * k, p0.y + (p1.y - p0.y) * k);
          } else {
            ctx.quadraticCurveTo(p0.x, p0.y, (p0.x + p1.x) * 0.5, (p0.y + p1.y) * 0.5);
          }
        }
        ctx.lineTo(leftPts[0].x, leftPts[0].y);
        ctx.closePath();
      };
      traceBodyPath();
      const furGrad = ctx.createRadialGradient(hcx, hcy + 65, 18, basePt.x, basePt.y - 60, 150);
      furGrad.addColorStop(0, s.furColor);
      furGrad.addColorStop(1, s.furSecondaryColor);
      ctx.fillStyle = furGrad;
      ctx.fill();
      ctx.save();
      ctx.shadowBlur = 0;
      ctx.shadowOffsetY = 0;
      ctx.clip();
      const upperTorso = this.spinePoint(0.5, breath);
      const lowerTorso = this.spinePoint(0.92, breath);
      const torsoTilt = Math.atan2(upperTorso.x - lowerTorso.x, Math.max(1, lowerTorso.y - upperTorso.y));
      const midTorso = this.spinePoint(0.7, breath);
      const bibSp = this.spinePoint(0.74, breath);
      if (s.flankColor) {
        for (const sgn of [-1, 1]) {
          ctx.save();
          ctx.globalAlpha = 0.62;
          ctx.fillStyle = s.flankColor;
          ctx.shadowColor = s.flankColor;
          ctx.shadowBlur = 0;
          ctx.beginPath();
          ctx.ellipse(midTorso.x + purrShift + sgn * 62, midTorso.y + 6, 48, 82, sgn * -0.14 + torsoTilt, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
      }
      if (s.bellyBibColor) {
        ctx.fillStyle = s.bellyBibColor;
        ctx.beginPath();
        ctx.ellipse(bibSp.x + purrShift, bibSp.y, 36, 62, torsoTilt, 0, Math.PI * 2);
        ctx.fill();
      }
      if (s.pattern === "tabby" && s.stripeColor) {
        ctx.save();
        ctx.translate(midTorso.x + purrShift, midTorso.y);
        ctx.rotate(torsoTilt);
        ctx.strokeStyle = s.stripeColor;
        ctx.lineCap = "round";
        ctx.lineWidth = 4.6;
        ctx.globalAlpha = 0.65;
        for (const sgn of [-1, 1]) {
          for (let i = 0; i < 4; i++) {
            const ty = -26 + i * 20;
            ctx.beginPath();
            ctx.moveTo(sgn * 74, ty);
            ctx.quadraticCurveTo(sgn * 56, ty + 3, sgn * 42, ty + 7);
            ctx.stroke();
          }
        }
        ctx.restore();
      }
      if (s.pattern === "calico") {
        const orangePatch = s.maskColor || "#ea9446";
        const darkPatch = s.calicoPatchColor || "#3c3634";
        ctx.save();
        ctx.shadowBlur = 0;
        ctx.shadowColor = orangePatch;
        ctx.fillStyle = orangePatch;
        ctx.beginPath();
        ctx.ellipse(midTorso.x + purrShift - 54, midTorso.y + 10, 38, 52, -0.2 + torsoTilt, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowColor = darkPatch;
        ctx.fillStyle = darkPatch;
        ctx.beginPath();
        ctx.ellipse(midTorso.x + purrShift + 56, midTorso.y - 4, 36, 56, 0.18 + torsoTilt, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
      for (const spot of s.spots) {
        if (spot.part !== "body") continue;
        const rx = Math.max(2, spot.rx);
        const ry = Math.max(2, spot.ry);
        const xf = computeBodySpotTransform({
          spotX: spot.x,
          spotY: spot.y,
          spotRy: ry,
          catHeight: this.catHeight,
          purrShift,
          bellySwell,
          sampleSpine: (t2) => this.spinePoint(t2, breath)
        });
        ctx.save();
        ctx.translate(xf.cx, xf.cy);
        ctx.transform(xf.scaleX, 0, xf.shearX, xf.scaleY, 0, 0);
        ctx.globalAlpha = (_a = spot.opacity) != null ? _a : 0.85;
        ctx.fillStyle = spot.color;
        ctx.beginPath();
        ctx.ellipse(0, 0, rx, ry, spot.rotation || 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
      ctx.save();
      ctx.translate(hcx, hcy);
      ctx.rotate(this.headTilt);
      const maskShift = this.faceTurnX * 0.72;
      if (s.pattern === "bicolor" && s.maskColor) {
        ctx.save();
        ctx.fillStyle = s.maskColor;
        ctx.shadowColor = s.maskColor;
        ctx.shadowBlur = 0;
        ctx.beginPath();
        ctx.moveTo(-74, -44);
        ctx.lineTo(74, -44);
        ctx.lineTo(70, 20);
        ctx.quadraticCurveTo(maskShift + 42, 18, maskShift + 26, 9);
        ctx.quadraticCurveTo(maskShift + 17, 0, maskShift + 13.5, -13);
        ctx.quadraticCurveTo(maskShift + 7, -21.5, maskShift, -22.5);
        ctx.quadraticCurveTo(maskShift - 7, -21.5, maskShift - 13.5, -13);
        ctx.quadraticCurveTo(maskShift - 17, 0, maskShift - 26, 9);
        ctx.quadraticCurveTo(maskShift - 42, 18, -70, 20);
        ctx.closePath();
        ctx.fill();
        if (s.foreheadBridgeColor) {
          ctx.fillStyle = s.foreheadBridgeColor;
          ctx.shadowBlur = 0;
          ctx.beginPath();
          ctx.ellipse(maskShift, -32, 18, 9, 0, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      } else if (s.pattern === "tuxedo" && s.bellyBibColor) {
        ctx.fillStyle = s.bellyBibColor;
        ctx.beginPath();
        ctx.ellipse(maskShift, 22, 26, 15, 0, 0, Math.PI * 2);
        ctx.fill();
      } else if (s.pattern === "siamese" && s.maskColor) {
        ctx.save();
        ctx.fillStyle = s.maskColor;
        ctx.shadowColor = s.maskColor;
        ctx.shadowBlur = 0;
        ctx.beginPath();
        ctx.ellipse(maskShift, 3, 42, 27, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      } else if (s.pattern === "calico") {
        const orangePatch = s.maskColor || "#ea9446";
        const darkPatch = s.calicoPatchColor || "#3c3634";
        ctx.save();
        ctx.shadowBlur = 0;
        ctx.fillStyle = orangePatch;
        ctx.shadowColor = orangePatch;
        ctx.beginPath();
        ctx.ellipse(-34 + maskShift * 0.4, -18, 34, 28, -0.25, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = darkPatch;
        ctx.shadowColor = darkPatch;
        ctx.beginPath();
        ctx.ellipse(36 + maskShift * 0.4, -16, 32, 26, 0.25, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      } else if (s.pattern === "tabby" && s.stripeColor) {
        ctx.strokeStyle = s.stripeColor;
        ctx.lineWidth = 3.2;
        ctx.lineCap = "round";
        ctx.lineJoin = "round";
        ctx.globalAlpha = 0.78;
        ctx.beginPath();
        ctx.moveTo(maskShift - 11, -30);
        ctx.lineTo(maskShift - 8, -19);
        ctx.moveTo(maskShift, -32);
        ctx.lineTo(maskShift, -18);
        ctx.moveTo(maskShift + 11, -30);
        ctx.lineTo(maskShift + 8, -19);
        ctx.stroke();
        ctx.lineWidth = 2.8;
        for (const sgn of [-1, 1]) {
          ctx.beginPath();
          ctx.moveTo(sgn * 58, 6);
          ctx.lineTo(sgn * 42, 9);
          ctx.moveTo(sgn * 56, 14);
          ctx.lineTo(sgn * 41, 16);
          ctx.stroke();
        }
        ctx.globalAlpha = 1;
      }
      for (const spot of s.spots) {
        if (spot.part !== "head") continue;
        ctx.save();
        ctx.globalAlpha = (_b = spot.opacity) != null ? _b : 0.85;
        ctx.fillStyle = spot.color;
        ctx.beginPath();
        ctx.ellipse(
          maskShift + spot.x * 52,
          spot.y * 36,
          Math.max(2, spot.rx),
          Math.max(2, spot.ry),
          spot.rotation || 0,
          0,
          Math.PI * 2
        );
        ctx.fill();
        ctx.restore();
      }
      ctx.restore();
      ctx.restore();
      if (s.outlineColor) {
        ctx.save();
        ctx.shadowBlur = 0;
        ctx.shadowOffsetY = 0;
        traceBodyPath();
        ctx.strokeStyle = s.outlineColor;
        ctx.lineWidth = 1.8;
        ctx.lineJoin = "round";
        ctx.stroke();
        ctx.restore();
      }
      ctx.save();
      ctx.translate(hcx, hcy);
      ctx.rotate(this.headTilt);
      const nowEar = performance.now();
      const earAct = this.idleAct;
      const earActU = earAct && earAct.kind === "ear" ? Math.max(0, Math.min(1, (nowEar - earAct.t0) / earAct.dur)) : 0;
      const lFlick = earAct && earAct.kind === "ear" && earAct.side === -1 ? Math.sin(earActU * Math.PI * 3) * 0.24 * (1 - earActU) : 0;
      const rFlick = earAct && earAct.kind === "ear" && earAct.side === 1 ? Math.sin(earActU * Math.PI * 3) * 0.24 * (1 - earActU) : 0;
      const lTwitch = Math.sin(this.earTwitchLeft * Math.PI) * 0.12 + lFlick + this.groomEarPressLeft * 0.44;
      const rTwitch = Math.sin(this.earTwitchRight * Math.PI) * 0.12 + rFlick + this.groomEarPressRight * 0.44;
      const earPerk = this.earPerkSpring.x;
      const airplaneDrop = Math.max(0, -earPerk) * 11;
      const airplaneSpread = Math.max(0, -earPerk) * 6;
      const earShape = contour.earShape;
      const earScale = contour.earScale;
      const earMountX = (33 * (0.45 + 0.55 * hwScale) + jawSq * 5 + (earShape === "floppy" ? 6.5 : earShape === "folded" ? 3.5 : 0)) * contour.earSpacing;
      const earMountY = -28 - jawSq * 2.5 - (isOval ? 3.5 : 0) + (earShape === "floppy" ? 11.5 : earShape === "folded" ? 5.5 : 0);
      const drawCustomEar = (sideSign, twitch) => {
        ctx.save();
        ctx.translate(sideSign * (earMountX + airplaneSpread) + this.faceTurnX * 0.18, earMountY + airplaneDrop);
        const baseEarRot = earShape === "wide" ? 0.28 : earShape === "folded" ? 0.34 : earShape === "floppy" ? 0.14 : 0.08;
        ctx.rotate(sideSign * (baseEarRot + contour.earTilt - earPerk + twitch));
        ctx.scale(earScale, earScale);
        const earPath = (strokeOnly = false) => {
          ctx.beginPath();
          if (earShape === "round") {
            const r = 17.5;
            ctx.arc(sideSign * 1, -2, r, Math.PI * 0.92, Math.PI * 2.08);
            if (!strokeOnly) ctx.closePath();
          } else if (earShape === "tall") {
            ctx.moveTo(sideSign * 16, 18);
            ctx.bezierCurveTo(sideSign * 18, -12, sideSign * 11, -38, sideSign * 2, -37);
            ctx.bezierCurveTo(sideSign * -8, -34, sideSign * -15, -14, sideSign * -17, 10);
            if (!strokeOnly) ctx.closePath();
          } else if (earShape === "small") {
            ctx.moveTo(sideSign * 14, 12);
            ctx.bezierCurveTo(sideSign * 14, -4, sideSign * 9, -15, sideSign * 2, -14);
            ctx.bezierCurveTo(sideSign * -6, -13, sideSign * -12, -3, sideSign * -14, 8);
            if (!strokeOnly) ctx.closePath();
          } else if (earShape === "wide") {
            ctx.moveTo(sideSign * 24, 20);
            ctx.bezierCurveTo(sideSign * 28, -8, sideSign * 20, -28, sideSign * 7, -27);
            ctx.bezierCurveTo(sideSign * -8, -23, sideSign * -18, -8, sideSign * -22, 10);
            if (!strokeOnly) ctx.closePath();
          } else if (earShape === "folded") {
            ctx.moveTo(sideSign * -15, 7);
            ctx.bezierCurveTo(sideSign * -12, -8, sideSign * 2, -15, sideSign * 14, -6);
            ctx.bezierCurveTo(sideSign * 23, 1, sideSign * 24, 15, sideSign * 13, 19);
            ctx.bezierCurveTo(sideSign * 4, 21, sideSign * -7, 15, sideSign * -15, 7);
            if (!strokeOnly) ctx.closePath();
          } else if (earShape === "floppy") {
            ctx.moveTo(sideSign * -10, -4);
            ctx.bezierCurveTo(sideSign * 2, -12, sideSign * 16, -6, sideSign * 20, 10);
            ctx.bezierCurveTo(sideSign * 25, 29, sideSign * 18, 46, sideSign * 7, 45);
            ctx.bezierCurveTo(sideSign * -5, 44, sideSign * -12, 26, sideSign * -11, 8);
            if (!strokeOnly) ctx.closePath();
          } else {
            ctx.moveTo(sideSign * 19, strokeOnly ? 17 : 20);
            ctx.bezierCurveTo(sideSign * 19, -8, sideSign * 12, -23, sideSign * 3, -21);
            ctx.bezierCurveTo(sideSign * -8, -18, sideSign * -16, -6, sideSign * (strokeOnly ? -19 : -21), strokeOnly ? 5 : 8);
            if (!strokeOnly) ctx.closePath();
          }
        };
        const baseEarCol = s.pattern === "calico" && sideSign === -1 ? s.maskColor || s.earOuterColor : s.earOuterColor;
        const earGrad = ctx.createLinearGradient(
          0,
          earShape === "tall" ? -37 : earShape === "floppy" ? -10 : -23,
          0,
          earShape === "floppy" ? 46 : 18
        );
        earGrad.addColorStop(0, s.earTipColor || baseEarCol);
        earGrad.addColorStop(1, baseEarCol);
        ctx.fillStyle = earGrad;
        earPath(false);
        ctx.fill();
        ctx.shadowBlur = 0;
        ctx.shadowOffsetY = 0;
        if (s.outlineColor) {
          ctx.strokeStyle = s.outlineColor;
          ctx.lineWidth = 1.85 / Math.max(0.7, earScale);
          ctx.lineCap = "round";
          earPath(true);
          ctx.stroke();
        }
        if (earShape === "folded") {
          ctx.strokeStyle = s.outlineColor || "rgba(0, 0, 0, 0.24)";
          ctx.lineWidth = 1.4 / Math.max(0.7, earScale);
          ctx.lineCap = "round";
          ctx.beginPath();
          ctx.moveTo(sideSign * -8, 1);
          ctx.quadraticCurveTo(sideSign * 4, -3, sideSign * 14, 5);
          ctx.stroke();
        } else if (s.earInnerColor) {
          ctx.fillStyle = s.earInnerColor;
          ctx.beginPath();
          if (earShape === "round") {
            ctx.arc(sideSign * 1, -1, 10.2, Math.PI * 0.95, Math.PI * 2.05);
          } else if (earShape === "tall") {
            ctx.moveTo(sideSign * 9, 9);
            ctx.bezierCurveTo(sideSign * 10, -8, sideSign * 6, -24, sideSign * 1.5, -23);
            ctx.bezierCurveTo(sideSign * -4, -20, sideSign * -8, -6, sideSign * -9, 7);
          } else if (earShape === "small") {
            ctx.moveTo(sideSign * 8, 6);
            ctx.bezierCurveTo(sideSign * 8, -2, sideSign * 5, -9, sideSign * 1, -8);
            ctx.bezierCurveTo(sideSign * -3, -7, sideSign * -7, -1, sideSign * -7, 5);
          } else if (earShape === "floppy") {
            ctx.ellipse(sideSign * 4, 22, 6.2, 13.5, sideSign * -0.1, 0, Math.PI * 2);
          } else {
            ctx.moveTo(sideSign * 11, 10);
            ctx.bezierCurveTo(sideSign * 11, -3, sideSign * 7, -13, sideSign * 2, -11);
            ctx.bezierCurveTo(sideSign * -4, -9, sideSign * -9, -1, sideSign * -10, 8);
          }
          ctx.closePath();
          ctx.fill();
        }
        if (s.earTuftColor && earShape !== "folded" && earShape !== "floppy") {
          ctx.strokeStyle = s.earTuftColor;
          ctx.lineWidth = 1.5;
          ctx.lineCap = "round";
          ctx.beginPath();
          ctx.moveTo(sideSign * -6, 6);
          ctx.quadraticCurveTo(sideSign * -1, 3, sideSign * 5, 6);
          ctx.moveTo(sideSign * -3, 10);
          ctx.quadraticCurveTo(sideSign * 2, 7.5, sideSign * 7, 10);
          ctx.stroke();
        }
        ctx.restore();
      };
      this.drawHeadphonesBack(ctx);
      drawCustomEar(-1, lTwitch);
      drawCustomEar(1, rTwitch);
      ctx.shadowBlur = 0;
      ctx.shadowOffsetY = 0;
      const wShift = this.faceTurnX * 0.72;
      const blushFloor = contour.blushAlways ? 0.62 : 0;
      const customBlushAmt = Math.max(
        blushFloor,
        this.squintAmount,
        this.chinAmount * 1.15,
        this.kneadAmount * 0.85,
        this.treatBlissAmt * 1.25
      );
      const blushX = 30 * (0.55 + 0.45 * contour.eyeSpacing);
      const blushY = 13 + contour.eyeOffsetY * 6;
      const bScale = contour.blushScale;
      if (s.blushColor && customBlushAmt > 0.12) {
        ctx.save();
        ctx.globalAlpha = 0.42 * Math.min(1.25, customBlushAmt);
        ctx.fillStyle = s.blushColor;
        ctx.beginPath();
        ctx.ellipse(wShift - blushX, blushY, 8.5 * bScale, 4.6 * bScale, -0.08, 0, Math.PI * 2);
        ctx.ellipse(wShift + blushX, blushY, 8.5 * bScale, 4.6 * bScale, 0.08, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      } else if (this.chinAmount > 0.2 || this.treatBlissAmt > 0.16 || contour.blushAlways) {
        ctx.save();
        ctx.globalAlpha = Math.max(contour.blushAlways ? 0.28 : 0, 0.24 * this.chinAmount, 0.34 * this.treatBlissAmt);
        ctx.fillStyle = "#ffa8ba";
        ctx.beginPath();
        ctx.ellipse(wShift - blushX, blushY + 1, 7.5 * bScale, 4 * bScale, -0.08, 0, Math.PI * 2);
        ctx.ellipse(wShift + blushX, blushY + 1, 7.5 * bScale, 4 * bScale, 0.08, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
      const customMouthOpen = Math.max(this.yawnAmount, this.tailYowlAmount);
      const customNoseWiggleY = -1.4 * this.boopCrossEye - 1.3 * Math.max(this.yawnAmount, this.tailYowlAmount * 0.85);
      const noseBaseY = 11.4 + contour.noseOffsetY * 7 + customNoseWiggleY;
      const nScale = contour.noseScale;
      if (s.noseColor && contour.noseShape !== "none") {
        ctx.save();
        ctx.translate(wShift, noseBaseY);
        ctx.scale(nScale, nScale);
        ctx.fillStyle = s.noseColor;
        ctx.beginPath();
        if (contour.noseShape === "round") {
          ctx.ellipse(0, 0, 4.3, 3.3, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = "rgba(255,255,255,0.32)";
          ctx.beginPath();
          ctx.ellipse(-1.2, -1, 1.3, 0.8, -0.2, 0, Math.PI * 2);
          ctx.fill();
        } else if (contour.noseShape === "wide") {
          ctx.moveTo(-6.2, -1.8);
          ctx.quadraticCurveTo(0, -3.2, 6.2, -1.8);
          ctx.quadraticCurveTo(5.2, 2.8, 0, 3.4);
          ctx.quadraticCurveTo(-5.2, 2.8, -6.2, -1.8);
          ctx.closePath();
          ctx.fill();
        } else if (contour.noseShape === "small") {
          ctx.ellipse(0, 0, 2.6, 2, 0, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.moveTo(-4.1, -1.8);
          ctx.quadraticCurveTo(0, -2.9, 4.1, -1.8);
          ctx.quadraticCurveTo(3.2, 2.4, 0, 2.9);
          ctx.quadraticCurveTo(-3.2, 2.4, -4.1, -1.8);
          ctx.closePath();
          ctx.fill();
        }
        ctx.restore();
      }
      const mouthBaseY = 16.6 + contour.mouthOffsetY * 7;
      const mScale = contour.mouthScale;
      if (s.mouthColor && contour.mouthShape !== "none" && customMouthOpen < 0.12) {
        ctx.save();
        ctx.globalAlpha = 1 - customMouthOpen / 0.12;
        ctx.translate(wShift, mouthBaseY);
        ctx.scale(mScale, mScale);
        ctx.strokeStyle = s.mouthColor;
        ctx.lineWidth = 1.35 / Math.max(0.75, Math.sqrt(mScale));
        ctx.lineCap = "round";
        if (contour.mouthShape === "smile") {
          ctx.beginPath();
          ctx.moveTo(-6.2, -0.5);
          ctx.quadraticCurveTo(0, 4.6, 6.2, -0.5);
          ctx.stroke();
        } else if (contour.mouthShape === "flat") {
          ctx.beginPath();
          ctx.moveTo(-5.8, 0.6);
          ctx.quadraticCurveTo(0, 0.2, 5.8, 0.6);
          ctx.stroke();
        } else if (contour.mouthShape === "open") {
          ctx.fillStyle = "#c85b6f";
          ctx.beginPath();
          ctx.ellipse(0, 1.5, 3.2, 3.8, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
        } else {
          if (contour.mouthShape === "blep") {
            ctx.fillStyle = "#f489a0";
            ctx.beginPath();
            ctx.moveTo(-2.7, 0.6);
            ctx.bezierCurveTo(-3, 5.6, 3, 5.6, 2.7, 0.6);
            ctx.closePath();
            ctx.fill();
            ctx.strokeStyle = "#d4667e";
            ctx.lineWidth = 0.9;
            ctx.stroke();
            ctx.strokeStyle = s.mouthColor;
            ctx.lineWidth = 1.35 / Math.max(0.75, Math.sqrt(mScale));
          }
          ctx.beginPath();
          ctx.moveTo(-5.8, 0);
          ctx.quadraticCurveTo(-2.9, 3, 0, -0.2);
          ctx.quadraticCurveTo(2.9, 3, 5.8, 0);
          ctx.stroke();
        }
        ctx.restore();
      }
      this.drawYawnOrLickMouth(ctx, wShift, s.mouthColor || s.outlineColor || "#3a232b");
      if (contour.whiskerLength > 0.01) {
        const whiskerAnchorX = 34 * (0.55 + 0.45 * hwScale);
        ctx.strokeStyle = s.whiskerColor;
        ctx.lineWidth = 1.1;
        ctx.lineCap = "round";
        const leftLen = Math.max(8, 12 - this.faceTurnX * 0.55) * contour.whiskerLength;
        const rightLen = Math.max(8, 12 + this.faceTurnX * 0.55) * contour.whiskerLength;
        for (let i = 0; i < 3; i++) {
          const wy = 16 + i * 5;
          const slant = (2 + i * 1.1) * Math.min(1.25, contour.whiskerLength);
          ctx.beginPath();
          ctx.moveTo(-whiskerAnchorX + wShift, wy);
          ctx.lineTo(-whiskerAnchorX + wShift - leftLen, wy + slant);
          ctx.stroke();
          ctx.beginPath();
          ctx.moveTo(whiskerAnchorX + wShift, wy);
          ctx.lineTo(whiskerAnchorX + wShift + rightLen, wy + slant);
          ctx.stroke();
        }
      }
      this.drawCustomEyes(ctx, s, wShift, -1 + contour.eyeOffsetY * 11);
      this.drawHeadphonesFront(ctx);
      ctx.restore();
      ctx.restore();
    }
    drawCustomEyes(ctx, s, cx, eyeY) {
      const nowEye = performance.now();
      const slowBlinkVal = this.idleAct && this.idleAct.kind === "slowBlink" ? 0.92 * Math.sin(Math.max(0, Math.min(1, (nowEye - this.idleAct.t0) / this.idleAct.dur)) * Math.PI) : 0;
      const blinkVal = Math.max(this.isBlinking ? 1 - Math.abs(this.blinkProgress - 1) : 0, slowBlinkVal);
      const yawnClose = Math.min(1, this.yawnAmount * 1.45);
      const stretchClose = Math.min(1, this.stretchAmount * 1.25);
      const groomClose = Math.min(0.85, this.groomAmount * 0.95);
      const closedness = Math.max(
        blinkVal,
        this.squintAmount * 0.85,
        this.privacyClose,
        this.sleepAmount,
        this.dozeLidClose,
        yawnClose,
        stretchClose,
        groomClose
      );
      const curious = Math.min(1, this.curiousAmount);
      const scruff = Math.min(1, this.scruffAmount);
      const cross = this.crossAmount;
      const contour = s.contour;
      const eScale = contour.eyeScale;
      const eAspect = contour.eyeAspect;
      const eyeXs = [cx - 23 * contour.eyeSpacing, cx + 23 * contour.eyeSpacing];
      const rx = (14.8 * eScale + this.typingHunch * 1) * (1 + curious * 0.06 + scruff * 0.09);
      const ry = (13.4 * eScale * eAspect - this.typingHunch * 0.5) * (1 + curious * 0.09 + scruff * 0.13);
      for (let idx = 0; idx < 2; idx++) {
        const side = idx === 0 ? -1 : 1;
        ctx.save();
        ctx.translate(eyeXs[idx], eyeY);
        if (this.privacyClose > 0.45 || this.sleepAmount > 0.52) {
          ctx.strokeStyle = s.squintColor;
          ctx.lineWidth = 2.9;
          ctx.lineCap = "round";
          ctx.beginPath();
          ctx.moveTo(-13.5 * eScale, -0.5);
          ctx.quadraticCurveTo(0, 5.2 * eScale, 13.5 * eScale, -0.5);
          ctx.stroke();
          ctx.restore();
          continue;
        }
        const forceOpen = this.boopCrossEye > 0.05 || this.dizzyAmount > 0.05;
        if (!forceOpen && (yawnClose > 0.48 || stretchClose > 0.52 || this.treatBlissAmt > 0.36 || this.chinAmount > 0.36 && blinkVal < 0.3)) {
          ctx.strokeStyle = s.squintColor;
          ctx.lineWidth = 2.9;
          ctx.lineCap = "round";
          ctx.beginPath();
          ctx.moveTo(-12.5 * eScale, 2.2);
          ctx.quadraticCurveTo(0, -4.8 * eScale, 12.5 * eScale, 2.2);
          ctx.stroke();
          ctx.restore();
          continue;
        }
        if (!forceOpen && (this.squintAmount > 0.38 || groomClose > 0.48) && blinkVal < 0.3) {
          if (s.squintGlowColor) {
            ctx.strokeStyle = s.squintGlowColor;
            ctx.lineWidth = 4.4;
            ctx.lineCap = "round";
            ctx.beginPath();
            ctx.moveTo(-12.5 * eScale, 0.2);
            ctx.quadraticCurveTo(0, 2.2 * eScale, 12.5 * eScale, 1.8);
            ctx.stroke();
          }
          ctx.strokeStyle = s.squintColor;
          ctx.lineWidth = 2.8;
          ctx.lineCap = "round";
          ctx.beginPath();
          ctx.moveTo(-13.5 * eScale, -0.5);
          ctx.quadraticCurveTo(0, 1.4 * eScale, 13.5 * eScale, 1.2);
          ctx.stroke();
          ctx.restore();
          continue;
        }
        const closednessEff = this.dizzyAmount > 0.05 ? 0 : closedness;
        const openRy = Math.max(1.2, ry * (1 - closednessEff));
        const curiousTilt = (idx === 0 ? -0.1 : 0.1) * (0.25 + this.typingHunch * 0.75) * (1 - scruff * 0.8);
        ctx.rotate(curiousTilt - side * contour.eyeTilt);
        const restSquint = this.dizzyAmount > 0.2 ? 0 : contour.eyeSquint;
        const lidEff = this.dizzyAmount > 0.2 ? 0 : Math.max(cross, this.tailGlanceAmount * 0.45, this.treatImpatientAmt * 0.62);
        const hasLid = lidEff > 0.04 || restSquint > 0.02;
        const restDrop = -openRy + openRy * 1.12 * restSquint;
        const innerDrop = Math.max(restDrop, -openRy + openRy * 0.9 * lidEff);
        const outerDrop = Math.max(restDrop, -openRy + openRy * 0.56 * lidEff);
        const leftDrop = idx === 0 ? outerDrop : innerDrop;
        const rightDrop = idx === 0 ? innerDrop : outerDrop;
        ctx.save();
        if (hasLid) {
          ctx.beginPath();
          ctx.moveTo(-rx - 4, leftDrop);
          ctx.lineTo(rx + 4, rightDrop);
          ctx.lineTo(rx + 4, openRy + 4);
          ctx.lineTo(-rx - 4, openRy + 4);
          ctx.closePath();
          ctx.clip();
        }
        const eyeTopCol = idx === 1 ? s.rightEyeColorTop : s.eyeColorTop;
        const eyeBotCol = idx === 1 ? s.rightEyeColorBottom : s.eyeColorBottom;
        const irisGrad = ctx.createLinearGradient(0, -openRy, 0, openRy);
        irisGrad.addColorStop(0, eyeTopCol);
        irisGrad.addColorStop(1, eyeBotCol);
        ctx.fillStyle = irisGrad;
        ctx.beginPath();
        ctx.ellipse(0, 0, rx, openRy, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.save();
        ctx.clip();
        if (openRy > 3.2) {
          const normalAlpha = 1 - this.dizzyAmount;
          if (normalAlpha > 0.02) {
            ctx.save();
            if (normalAlpha < 0.99) ctx.globalAlpha *= normalAlpha;
            const boopShrink = 1 - this.boopCrossEye * 0.26;
            const pMul = contour.pupilScale * eScale;
            const pShape = contour.pupilShape;
            let pupilRx;
            let pupilRy;
            if (pShape === "round") {
              const rP = (7.4 + curious * 3.4 + scruff * 2.8 + this.typingEnergy * 0.6) * pMul * (1 - cross * 0.24) * boopShrink;
              pupilRx = Math.min(rx - 2.2, rP);
              pupilRy = Math.min(openRy - 1.4, rP);
            } else if (pShape === "slit") {
              pupilRx = Math.min(
                rx - 2.4,
                (2.8 + curious * 4.6 + scruff * 3.8 + this.typingEnergy * 0.4) * pMul * (1 - cross * 0.35) * boopShrink
              );
              pupilRy = Math.min(
                openRy - 1,
                (9.8 + curious * 1.4 + scruff * 1.6) * pMul * eAspect * boopShrink
              );
            } else if (pShape === "dot") {
              const rDot = (4 + curious * 1.8 + scruff * 1.6) * pMul * boopShrink;
              pupilRx = Math.min(rx - 2.4, rDot);
              pupilRy = Math.min(openRy - 1.4, rDot);
            } else {
              pupilRx = Math.min(
                rx - 2.4,
                (6.2 + curious * 4.2 + scruff * 3.4 + this.typingEnergy * 0.8) * pMul * (1 - cross * 0.34) * boopShrink
              );
              pupilRy = Math.min(
                openRy - 1.4,
                (8.8 + curious * 1.9 + scruff * 2.2) * pMul * eAspect * (1 - cross * 0.08) * boopShrink
              );
            }
            const maxTravelX = Math.max(2, rx - pupilRx - 1);
            const maxTravelY = Math.max(1.8, openRy - pupilRy - 0.6);
            const crossEyeDir = idx === 0 ? 1 : -1;
            const gazeXEff = this.eyeLookX * (1 - this.boopCrossEye) + crossEyeDir * 1 * this.boopCrossEye;
            const gazeYEff = this.eyeLookY * (1 - this.boopCrossEye) + 0.48 * this.boopCrossEye;
            const px = Math.max(-maxTravelX, Math.min(maxTravelX, gazeXEff * maxTravelX));
            const py = Math.max(-maxTravelY, Math.min(maxTravelY, gazeYEff * maxTravelY));
            ctx.fillStyle = s.pupilColor;
            ctx.beginPath();
            if (pShape === "slit") {
              ctx.moveTo(px, py - pupilRy);
              ctx.quadraticCurveTo(px + pupilRx * 1.35, py, px, py + pupilRy);
              ctx.quadraticCurveTo(px - pupilRx * 1.35, py, px, py - pupilRy);
              ctx.closePath();
            } else {
              ctx.ellipse(px, py, pupilRx, pupilRy, 0, 0, Math.PI * 2);
            }
            ctx.fill();
            if (pShape === "star") {
              const sr = Math.max(2.6, Math.min(pupilRx, pupilRy) * 0.82);
              ctx.fillStyle = "rgba(255, 255, 255, 0.92)";
              ctx.beginPath();
              for (let k = 0; k < 8; k++) {
                const ang = k / 8 * Math.PI * 2 - Math.PI / 2;
                const rad = k % 2 === 0 ? sr : sr * 0.32;
                const sx = px + Math.cos(ang) * rad;
                const sy = py + Math.sin(ang) * rad;
                if (k === 0) ctx.moveTo(sx, sy);
                else ctx.lineTo(sx, sy);
              }
              ctx.closePath();
              ctx.fill();
            }
            const sparkleBoost = Math.max(curious, scruff * 0.75, this.boopCrossEye * 0.65);
            if (s.eyeCatchlight || sparkleBoost > 0.25) {
              const ca = s.eyeCatchlight ? 0.94 : Math.min(0.92, sparkleBoost * 0.95);
              ctx.fillStyle = `rgba(255, 255, 255, ${ca.toFixed(2)})`;
              ctx.beginPath();
              ctx.arc(
                px - (3.6 + sparkleBoost * 0.8) * eScale,
                py - (4 + sparkleBoost * 0.5) * eScale,
                (2.5 + sparkleBoost * 0.7) * Math.max(0.7, eScale),
                0,
                Math.PI * 2
              );
              ctx.fill();
              ctx.fillStyle = `rgba(255, 255, 255, ${(ca * 0.76).toFixed(2)})`;
              ctx.beginPath();
              ctx.arc(px + 3.2 * eScale, py + 3.2 * eScale, (1.2 + sparkleBoost * 0.4) * Math.max(0.7, eScale), 0, Math.PI * 2);
              ctx.fill();
            }
            ctx.restore();
          }
          if (this.dizzyAmount > 0.02) {
            this.drawDizzySpiralEye(ctx, rx, openRy, side, s.pupilColor, this.dizzyAmount);
          }
        }
        ctx.restore();
        if (s.eyeRimColor && openRy > 2.2) {
          ctx.strokeStyle = s.eyeRimColor;
          ctx.lineWidth = 1.25;
          ctx.beginPath();
          ctx.ellipse(0, 0, rx, openRy, 0, 0, Math.PI * 2);
          ctx.stroke();
        }
        ctx.restore();
        if (hasLid && openRy > 2.2) {
          ctx.save();
          ctx.beginPath();
          ctx.ellipse(0, 0, rx + 0.9, openRy + 0.9, 0, 0, Math.PI * 2);
          ctx.clip();
          ctx.strokeStyle = s.eyeRimColor || s.outlineColor || "#262426";
          ctx.lineWidth = 1.9;
          ctx.lineCap = "round";
          ctx.beginPath();
          ctx.moveTo(-rx - 2, leftDrop);
          ctx.lineTo(rx + 2, rightDrop);
          ctx.stroke();
          ctx.restore();
        }
        ctx.restore();
        if (contour.eyebrowStyle !== "none") {
          ctx.save();
          const browY = eyeY - ry - 5.5;
          ctx.translate(eyeXs[idx], browY);
          ctx.fillStyle = s.eyebrowColor;
          ctx.strokeStyle = s.eyebrowColor;
          ctx.lineCap = "round";
          if (contour.eyebrowStyle === "thick") {
            ctx.beginPath();
            ctx.ellipse(side * -1.5, 0, 5.4 * eScale, 3.3 * eScale, side * -0.18, 0, Math.PI * 2);
            ctx.fill();
          } else if (contour.eyebrowStyle === "angry") {
            ctx.lineWidth = 2.6;
            ctx.beginPath();
            ctx.moveTo(side * -9.5 * eScale, 2.8);
            ctx.lineTo(side * 9.5 * eScale, -3);
            ctx.stroke();
          } else if (contour.eyebrowStyle === "worried") {
            ctx.lineWidth = 2.3;
            ctx.beginPath();
            ctx.moveTo(side * -9 * eScale, -2.6);
            ctx.quadraticCurveTo(0, -1, side * 9.5 * eScale, 2.8);
            ctx.stroke();
          } else {
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(side * -9.5 * eScale, 1.2);
            ctx.quadraticCurveTo(0, -3.4, side * 9.5 * eScale, 1.4);
            ctx.stroke();
          }
          ctx.restore();
        }
      }
    }
    drawCustomPlumpArm(ctx, s, side, sx, sy, px, py, squash, withCrease, isSmear = false) {
      var _a;
      if (s.isDarkBase && s.bellyBibColor) {
        sx += side === "left" ? -5 : 5;
      }
      const dx = px - sx;
      const dy = py - sy;
      const len = Math.max(1, Math.hypot(dx, dy));
      const ux = dx / len;
      const uy = dy / len;
      const nx = -uy;
      const ny = ux;
      const wristDist = Math.max(6, len - 8);
      const wx = sx + ux * wristDist;
      const wy = sy + uy * wristDist;
      const rShoulder = s.isDarkBase && s.bellyBibColor ? 13.8 : 15.2;
      const rWrist = 10.8;
      const pawRx = 14.8 * (1 + squash * 0.14);
      const pawRy = 12 * (1 - squash * 0.12);
      const bowSide = side === "left" ? -1 : 1;
      const bowAmp = Math.min(7.5, len * 0.052);
      const midX = (sx + wx) * 0.5 + bowSide * bowAmp * Math.abs(uy);
      const midY = (sy + wy) * 0.5 + bowAmp * 0.45 * Math.abs(ux);
      ctx.save();
      const traceArmPath = () => {
        ctx.beginPath();
        ctx.moveTo(sx + nx * rShoulder, sy + ny * rShoulder);
        ctx.quadraticCurveTo(
          midX + nx * (rShoulder * 0.86),
          midY + ny * (rShoulder * 0.86),
          wx + nx * rWrist,
          wy + ny * rWrist
        );
        ctx.lineTo(wx - nx * rWrist, wy - ny * rWrist);
        ctx.quadraticCurveTo(
          midX - nx * (rShoulder * 0.86),
          midY - ny * (rShoulder * 0.86),
          sx - nx * rShoulder,
          sy - ny * rShoulder
        );
        ctx.closePath();
      };
      const calicoPatchTone = s.pattern === "calico" ? side === "left" ? s.maskColor || "#ea9446" : s.calicoPatchColor || "#3c3634" : null;
      const flankTone = calicoPatchTone ? calicoPatchTone : s.flankColor ? blendHex(s.furSecondaryColor, s.flankColor, 0.45) : s.furColor;
      const contrastingArm = s.armColor.toLowerCase() !== s.furColor.toLowerCase();
      const armGrad = ctx.createLinearGradient(sx, sy, px, py);
      if (isSmear) {
        armGrad.addColorStop(0, colorWithAlpha(s.armColor, 0));
        armGrad.addColorStop(0.45, colorWithAlpha(s.armColor, 0));
        armGrad.addColorStop(0.75, colorWithAlpha(s.armColor, 0.56));
        armGrad.addColorStop(1, colorWithAlpha(s.pawColor, 0.84));
      } else if (calicoPatchTone) {
        armGrad.addColorStop(0, colorWithAlpha(calicoPatchTone, 0));
        armGrad.addColorStop(0.09, colorWithAlpha(calicoPatchTone, 1));
        armGrad.addColorStop(0.28, colorWithAlpha(calicoPatchTone, 1));
        armGrad.addColorStop(0.46, colorWithAlpha(s.armColor, 1));
        armGrad.addColorStop(1, colorWithAlpha(s.armColor, 1));
      } else if (contrastingArm) {
        const midMocha = blendHex(flankTone, s.armColor, 0.55);
        armGrad.addColorStop(0, colorWithAlpha(flankTone, 0));
        armGrad.addColorStop(0.11, colorWithAlpha(flankTone, 1));
        armGrad.addColorStop(0.24, colorWithAlpha(flankTone, 1));
        armGrad.addColorStop(0.56, colorWithAlpha(midMocha, 1));
        armGrad.addColorStop(0.84, colorWithAlpha(s.armColor, 1));
        armGrad.addColorStop(1, colorWithAlpha(s.pawColor, 1));
      } else if (s.isDarkBase) {
        armGrad.addColorStop(0, colorWithAlpha(s.armColor, 0));
        armGrad.addColorStop(0.04, colorWithAlpha(s.armColor, 1));
        armGrad.addColorStop(1, colorWithAlpha(s.armColor, 1));
      } else {
        armGrad.addColorStop(0, colorWithAlpha(s.armColor, 0));
        armGrad.addColorStop(0.1, colorWithAlpha(s.armColor, 1));
        armGrad.addColorStop(1, colorWithAlpha(s.armColor, 1));
      }
      ctx.fillStyle = armGrad;
      traceArmPath();
      ctx.fill();
      const armPart = side === "left" ? "leftArm" : "rightArm";
      const armSpots = isSmear ? [] : s.spots.filter((sp) => sp.part === armPart);
      if (armSpots.length > 0 && len > 24) {
        const armAng = Math.atan2(dy, dx);
        ctx.save();
        traceArmPath();
        ctx.clip();
        for (const sp of armSpots) {
          const frac = Math.max(0.1, Math.min(0.9, sp.x));
          ctx.fillStyle = colorWithAlpha(sp.color, (_a = sp.opacity) != null ? _a : 0.85);
          ctx.beginPath();
          ctx.ellipse(
            sx + ux * (len * frac) + nx * sp.y,
            sy + uy * (len * frac) + ny * sp.y,
            Math.max(2, sp.rx),
            Math.max(2, sp.ry),
            armAng + (sp.rotation || 0),
            0,
            Math.PI * 2
          );
          ctx.fill();
        }
        ctx.restore();
      }
      ctx.save();
      if (!isSmear && !s.isDarkBase && !this.chromaKeyBg) {
        ctx.shadowColor = "rgba(36, 32, 30, 0.22)";
        ctx.shadowBlur = 0;
        ctx.shadowOffsetY = 1.5;
      }
      ctx.fillStyle = s.pawColor;
      ctx.beginPath();
      ctx.ellipse(px, py, pawRx, pawRy, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
      const edgeColor = s.pawOutlineColor || s.outlineColor;
      if (!isSmear && edgeColor) {
        ctx.lineWidth = 1.65;
        ctx.lineCap = "round";
        const startFrac = withCrease ? 0.22 : 0.16;
        for (const sgn of [-1, 1]) {
          const p0x = sx + nx * sgn * rShoulder;
          const p0y = sy + ny * sgn * rShoulder;
          const p1x = midX + nx * sgn * (rShoulder * 0.86);
          const p1y = midY + ny * sgn * (rShoulder * 0.86);
          const p2x = wx + nx * sgn * rWrist;
          const p2y = wy + ny * sgn * rWrist;
          const q0x = p0x + (p1x - p0x) * startFrac;
          const q0y = p0y + (p1y - p0y) * startFrac;
          const q1x = p1x + (p2x - p1x) * startFrac;
          const q1y = p1y + (p2y - p1y) * startFrac;
          const esx = q0x + (q1x - q0x) * startFrac;
          const esy = q0y + (q1y - q0y) * startFrac;
          const edgeGrad = ctx.createLinearGradient(esx, esy, p2x, p2y);
          edgeGrad.addColorStop(0, colorWithAlpha(edgeColor, 0));
          edgeGrad.addColorStop(0.28, colorWithAlpha(edgeColor, 0.74));
          edgeGrad.addColorStop(1, colorWithAlpha(edgeColor, 0.9));
          ctx.strokeStyle = edgeGrad;
          ctx.beginPath();
          ctx.moveTo(esx, esy);
          ctx.quadraticCurveTo(q1x, q1y, p2x, p2y);
          ctx.stroke();
        }
        const pawAng = Math.atan2(dy, dx);
        ctx.strokeStyle = colorWithAlpha(edgeColor, 0.92);
        ctx.beginPath();
        ctx.ellipse(px, py, pawRx, pawRy, 0, pawAng - Math.PI * 0.62, pawAng + Math.PI * 0.62);
        ctx.stroke();
      } else if (!isSmear && s.armCreaseColor && withCrease && len > 28) {
        for (const sgn of [-1, 1]) {
          const csx = sx + ux * (len * 0.2) + nx * sgn * (rShoulder * 0.86);
          const csy = sy + uy * (len * 0.2) + ny * sgn * (rShoulder * 0.86);
          const cex = sx + ux * (len * 0.78) + nx * sgn * (rWrist * 1.02);
          const cey = sy + uy * (len * 0.78) + ny * sgn * (rWrist * 1.02);
          const creaseGrad = ctx.createLinearGradient(csx, csy, cex, cey);
          creaseGrad.addColorStop(0, colorWithAlpha(s.armCreaseColor, 0));
          creaseGrad.addColorStop(0.26, colorWithAlpha(s.armCreaseColor, 0.85));
          creaseGrad.addColorStop(0.84, colorWithAlpha(s.armCreaseColor, 0.72));
          creaseGrad.addColorStop(1, colorWithAlpha(s.armCreaseColor, 0));
          ctx.strokeStyle = creaseGrad;
          ctx.lineWidth = 1.3;
          ctx.lineCap = "round";
          ctx.beginPath();
          ctx.moveTo(csx, csy);
          ctx.lineTo(cex, cey);
          ctx.stroke();
        }
      }
      ctx.restore();
    }
    drawCustomBentArm(ctx, s, paw, breath, alpha) {
      var _a;
      const sh = this.getLiveShoulder(paw, breath);
      const cp = this.getLiveCurledPawPos(paw, breath);
      const sign = paw.side === "left" ? -1 : 1;
      const elbowX = sh.x + sign * 8;
      const elbowY = cp.y + 8;
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      const calicoPatchTone = s.pattern === "calico" ? paw.side === "left" ? s.maskColor || "#ea9446" : s.calicoPatchColor || "#3c3634" : null;
      const flankTone = calicoPatchTone ? calicoPatchTone : s.flankColor ? blendHex(s.furSecondaryColor, s.flankColor, 0.45) : s.furColor;
      const contrastingArm = s.armColor.toLowerCase() !== s.furColor.toLowerCase();
      const bentGrad = ctx.createLinearGradient(sh.x, sh.y, cp.x, cp.y);
      if (calicoPatchTone) {
        bentGrad.addColorStop(0, colorWithAlpha(calicoPatchTone, 0));
        bentGrad.addColorStop(0.16, colorWithAlpha(calicoPatchTone, 1));
        bentGrad.addColorStop(0.45, colorWithAlpha(s.armColor, 1));
        bentGrad.addColorStop(1, colorWithAlpha(s.armColor, 1));
      } else if (contrastingArm) {
        const midMocha = blendHex(flankTone, s.armColor, 0.55);
        bentGrad.addColorStop(0, colorWithAlpha(flankTone, 0));
        bentGrad.addColorStop(0.18, colorWithAlpha(flankTone, 1));
        bentGrad.addColorStop(0.56, colorWithAlpha(midMocha, 1));
        bentGrad.addColorStop(0.86, colorWithAlpha(s.armColor, 1));
        bentGrad.addColorStop(1, colorWithAlpha(s.pawColor, 1));
      } else {
        bentGrad.addColorStop(0, colorWithAlpha(s.armColor, 0));
        bentGrad.addColorStop(0.16, colorWithAlpha(s.armColor, 1));
        bentGrad.addColorStop(1, colorWithAlpha(s.armColor, 1));
      }
      ctx.strokeStyle = bentGrad;
      ctx.lineWidth = 21;
      ctx.beginPath();
      ctx.moveTo(sh.x, sh.y);
      ctx.quadraticCurveTo(elbowX, elbowY, cp.x, cp.y);
      ctx.stroke();
      const armPart = paw.side === "left" ? "leftArm" : "rightArm";
      for (const sp of s.spots) {
        if (sp.part !== armPart) continue;
        ctx.save();
        ctx.fillStyle = colorWithAlpha(sp.color, (_a = sp.opacity) != null ? _a : 0.82);
        ctx.beginPath();
        ctx.ellipse((elbowX + cp.x) * 0.5, (elbowY + cp.y) * 0.5, Math.min(8, sp.rx), Math.min(6, sp.ry), -0.3 * sign, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
      ctx.fillStyle = s.pawColor;
      ctx.beginPath();
      ctx.ellipse(cp.x, cp.y, 12.8, 11.2, sign * 0.2, 0, Math.PI * 2);
      ctx.fill();
      const outlineCol = s.pawOutlineColor || s.legLineColor;
      const outlineGrad = ctx.createLinearGradient(elbowX, elbowY - 12, cp.x, cp.y + 12);
      outlineGrad.addColorStop(0, colorWithAlpha(outlineCol, 0));
      outlineGrad.addColorStop(0.28, colorWithAlpha(outlineCol, 0.68));
      outlineGrad.addColorStop(0.86, colorWithAlpha(outlineCol, 0.78));
      outlineGrad.addColorStop(1, colorWithAlpha(outlineCol, 0.35));
      ctx.strokeStyle = outlineGrad;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(elbowX + sign * 8, elbowY - 16);
      ctx.quadraticCurveTo(elbowX + sign * 4, elbowY + 12, cp.x + sign * 2, cp.y + 10);
      ctx.quadraticCurveTo(cp.x - sign * 11, cp.y + 8, cp.x - sign * 12, cp.y - 4);
      ctx.stroke();
      ctx.restore();
    }
    drawCustomIdleLegDetails(ctx, s, paw, topSp, midSp, botSp, sign, outerTopX, outerBotX, innerTopX, innerBotX) {
      var _a;
      const armPart = paw.side === "left" ? "leftArm" : "rightArm";
      for (const sp of s.spots) {
        if (sp.part !== armPart) continue;
        ctx.save();
        ctx.globalAlpha = (_a = sp.opacity) != null ? _a : 0.82;
        ctx.fillStyle = sp.color;
        ctx.beginPath();
        ctx.ellipse(midSp.x + sign * 21, midSp.y + (sp.x - 0.5) * 28, Math.max(3, sp.rx * 0.8), Math.max(3, sp.ry * 1.1), 0.2 * sign, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
      if (s.pawColor !== s.furColor) {
        ctx.save();
        ctx.fillStyle = s.pawColor;
        ctx.beginPath();
        ctx.ellipse(botSp.x + sign * 22, botSp.y - 4, 13.5, 9.5, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
      ctx.strokeStyle = s.legLineColor;
      ctx.lineWidth = 1.5;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(outerTopX, topSp.y);
      ctx.quadraticCurveTo(midSp.x + sign * 41, midSp.y, outerBotX, botSp.y - 1);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(innerTopX, topSp.y + 10);
      ctx.lineTo(innerBotX, botSp.y - 1);
      ctx.stroke();
    }
    roundRect(ctx, x, y, w, h, r) {
      const rad = Math.min(r, w / 2, h / 2);
      ctx.beginPath();
      ctx.moveTo(x + rad, y);
      ctx.arcTo(x + w, y, x + w, y + h, rad);
      ctx.arcTo(x + w, y + h, x, y + h, rad);
      ctx.arcTo(x, y + h, x, y, rad);
      ctx.arcTo(x, y, x + w, y, rad);
      ctx.closePath();
    }
    trapezoidPath(ctx, topHalfW, botHalfW, topY, botY, r) {
      ctx.beginPath();
      ctx.moveTo(-topHalfW + r, topY);
      ctx.lineTo(topHalfW - r, topY);
      ctx.quadraticCurveTo(topHalfW, topY, topHalfW + 1, topY + r);
      ctx.lineTo(botHalfW, botY - r);
      ctx.quadraticCurveTo(botHalfW, botY, botHalfW - r, botY);
      ctx.lineTo(-botHalfW + r, botY);
      ctx.quadraticCurveTo(-botHalfW, botY, -botHalfW, botY - r);
      ctx.lineTo(-topHalfW - 1, topY + r);
      ctx.quadraticCurveTo(-topHalfW, topY, -topHalfW + r, topY);
      ctx.closePath();
    }
  };

  // ../../../projects/DadaKitty-src/src/builtinCats.ts
  var BUILTIN_WEB_CATS = [
    {
      id: "black",
      name: "\u5C0F\u9ED1\u732B",
      emoji: "\u{1F408}\u200D\u2B1B",
      builtin: true,
      furColor: "#141314",
      legLineColor: "rgba(210, 212, 216, 0.64)",
      pattern: "solid",
      earOuterColor: "#141314",
      tailColor: "#141314",
      tailFluffy: false,
      tailStripes: false,
      eyeColorTop: "#d4f044",
      eyeColorBottom: "#d4f044",
      pupilColor: "#0e0e10",
      eyeCatchlight: false,
      squintColor: "#d4f044",
      whiskerColor: "rgba(205, 208, 214, 0.54)",
      armColor: "#141314",
      pawColor: "#141314",
      armCreaseColor: "rgba(216, 218, 222, 0.64)",
      accentColor: "#d2f244",
      accentSideColor: "#8cb014",
      spots: []
    },
    {
      id: "ragdoll",
      name: "\u5E03\u5076\u732B",
      emoji: "\u{1F431}",
      builtin: true,
      furColor: "#fbf9f3",
      furSecondaryColor: "#e8e2d6",
      outlineColor: "#5d5148",
      legLineColor: "rgba(93, 81, 72, 0.65)",
      pattern: "bicolor",
      maskColor: "#9e8e7f",
      foreheadBridgeColor: "#d0c2b0",
      flankColor: "#8a7b6c",
      bellyBibColor: "#fbf9f3",
      earOuterColor: "#8b7c6e",
      earTipColor: "#463b33",
      earInnerColor: "#dec4be",
      earTuftColor: "#fcf9f2",
      tailColor: "#726356",
      tailTipColor: "#584b40",
      tailFluffy: true,
      tailStripes: false,
      eyeColorTop: "#2c5594",
      eyeColorBottom: "#a3d2f2",
      pupilColor: "#101624",
      eyeCatchlight: true,
      eyeRimColor: "rgba(34, 39, 54, 0.85)",
      squintColor: "#212533",
      squintGlowColor: "rgba(174, 224, 255, 0.72)",
      noseColor: "#ee8e9e",
      mouthColor: "rgba(72, 77, 92, 0.80)",
      blushColor: "#f492a6",
      whiskerColor: "rgba(98, 86, 76, 0.52)",
      armColor: "#f9f6ef",
      pawColor: "#fcfaf4",
      pawOutlineColor: "#5d5148",
      accentColor: "#7ac7ff",
      accentSideColor: "#4690d8",
      spots: []
    },
    {
      id: "orange-tabby",
      name: "\u5927\u6A58\u732B",
      emoji: "\u{1F34A}",
      builtin: true,
      furColor: "#f2a452",
      furSecondaryColor: "#e38c38",
      outlineColor: "#6b4322",
      legLineColor: "rgba(107, 67, 34, 0.60)",
      pattern: "tabby",
      bellyBibColor: "#fdf6e8",
      stripeColor: "#b85d19",
      earOuterColor: "#e38c38",
      earInnerColor: "#f3b9b5",
      tailColor: "#eb9640",
      tailTipColor: "#b85d19",
      tailFluffy: false,
      tailStripes: true,
      eyeColorTop: "#b86b14",
      eyeColorBottom: "#ffd369",
      pupilColor: "#141210",
      eyeCatchlight: true,
      eyeRimColor: "rgba(82, 52, 24, 0.78)",
      squintColor: "#523318",
      noseColor: "#ee8d98",
      mouthColor: "rgba(92, 62, 36, 0.80)",
      blushColor: "#f596a2",
      whiskerColor: "rgba(107, 67, 34, 0.56)",
      armColor: "#f2a452",
      pawColor: "#fdf6e8",
      pawOutlineColor: "#6b4322",
      accentColor: "#ffb347",
      accentSideColor: "#cc7a16",
      spots: []
    },
    {
      id: "calico",
      name: "\u4E09\u82B1\u732B",
      emoji: "\u{1F338}",
      builtin: true,
      furColor: "#fcfaf5",
      furSecondaryColor: "#f1ece2",
      outlineColor: "#4f4640",
      legLineColor: "rgba(79, 70, 64, 0.60)",
      pattern: "calico",
      maskColor: "#ea9446",
      calicoPatchColor: "#3c3634",
      earOuterColor: "#3c3634",
      earInnerColor: "#f2bfc4",
      tailColor: "#3c3634",
      tailTipColor: "#ea9446",
      tailFluffy: false,
      tailStripes: false,
      eyeColorTop: "#5a8f3d",
      eyeColorBottom: "#c9e87c",
      pupilColor: "#101412",
      eyeCatchlight: true,
      eyeRimColor: "rgba(46, 44, 42, 0.80)",
      squintColor: "#383230",
      noseColor: "#ef95a2",
      mouthColor: "rgba(76, 68, 66, 0.80)",
      blushColor: "#f498a8",
      whiskerColor: "rgba(86, 76, 70, 0.56)",
      armColor: "#fcfaf5",
      pawColor: "#fcfaf5",
      pawOutlineColor: "#4f4640",
      accentColor: "#ffa6c1",
      accentSideColor: "#cc6c8b",
      spots: []
    },
    {
      id: "tuxedo",
      name: "\u5976\u725B\u732B",
      emoji: "\u{1F404}",
      builtin: true,
      furColor: "#1d1f24",
      furSecondaryColor: "#15171b",
      outlineColor: "#141519",
      legLineColor: "rgba(120, 126, 138, 0.58)",
      pattern: "tuxedo",
      bellyBibColor: "#faf9f5",
      earOuterColor: "#1d1f24",
      earInnerColor: "#dfb6bc",
      tailColor: "#1d1f24",
      tailTipColor: "#faf9f5",
      tailFluffy: false,
      tailStripes: false,
      eyeColorTop: "#6db840",
      eyeColorBottom: "#d8f568",
      pupilColor: "#0e1012",
      eyeCatchlight: true,
      squintColor: "#c8f052",
      noseColor: "#ee9aa6",
      mouthColor: "rgba(56, 60, 68, 0.78)",
      blushColor: "#f492a6",
      whiskerColor: "rgba(214, 218, 224, 0.62)",
      armColor: "#1d1f24",
      pawColor: "#faf9f5",
      pawOutlineColor: "#2c2f38",
      armCreaseColor: "rgba(216, 218, 222, 0.56)",
      accentColor: "#7ee8a6",
      accentSideColor: "#3aa666",
      spots: []
    },
    {
      id: "siamese",
      name: "\u66B9\u7F57\u732B",
      emoji: "\u{1F90E}",
      builtin: true,
      furColor: "#f3eadb",
      furSecondaryColor: "#e2d4be",
      outlineColor: "#4c3b30",
      legLineColor: "rgba(76, 59, 48, 0.58)",
      pattern: "siamese",
      maskColor: "#4a382c",
      flankColor: "#cbb9a0",
      earOuterColor: "#3e2e24",
      earTipColor: "#2c2018",
      earInnerColor: "#bfa494",
      tailColor: "#4a382c",
      tailTipColor: "#2c2018",
      tailFluffy: false,
      tailStripes: false,
      eyeColorTop: "#245ab8",
      eyeColorBottom: "#8ad4ff",
      pupilColor: "#0e1320",
      eyeCatchlight: true,
      eyeRimColor: "rgba(28, 22, 18, 0.80)",
      squintColor: "#8ad4ff",
      noseColor: "#3c2b22",
      mouthColor: "rgba(56, 42, 34, 0.78)",
      blushColor: "#e89aa6",
      whiskerColor: "rgba(98, 82, 70, 0.58)",
      armColor: "#5a4638",
      pawColor: "#3c2c22",
      pawOutlineColor: "#2c2018",
      armCreaseColor: "rgba(220, 208, 194, 0.45)",
      accentColor: "#72c4ff",
      accentSideColor: "#3a84c8",
      spots: []
    },
    {
      id: "dafeiyu",
      name: "\u5927\u80A5\u9C7C",
      emoji: "\u{1F433}",
      builtin: true,
      furColor: "#2957a4",
      furSecondaryColor: "#1d3269",
      outlineColor: "#16203d",
      pattern: "solid",
      tailColor: "#2957a4",
      tailTipColor: "#5cc8ff",
      eyeColorTop: "#2563eb",
      eyeColorBottom: "#5cc8ff",
      pupilColor: "#101b36",
      eyeCatchlight: true,
      squintColor: "#1e293b",
      blushColor: "#ff6e94",
      armColor: "#232745",
      pawColor: "#fde7df",
      pawOutlineColor: "#3d2c35",
      accentColor: "#5cc8ff",
      accentSideColor: "#2563eb",
      spots: []
    }
  ];

  // ../../../projects/DadaKitty-src/src/petInteraction.ts
  function applyPetInteraction(target, is3d, ev) {
    var _a, _b, _c, _d, _e, _f, _g, _h, _i;
    if (!target || !ev || typeof ev !== "object") return;
    switch (ev.kind) {
      case "emotion": {
        const durMs = (_a = ev.durationMs) != null ? _a : 2800;
        const dur = is3d ? durMs / 1e3 : durMs;
        switch (String(ev.emotion || "").toLowerCase()) {
          case "happy":
          case "pet":
            target.triggerHappyDemo(dur);
            break;
          case "angry":
          case "cross":
            target.triggerCrossDemo();
            break;
          case "boop":
          case "sneeze":
            target.triggerBoopDemo();
            break;
          case "chin":
          case "heart":
          case "hearts":
            target.triggerChinScratchDemo(dur);
            break;
          case "dizzy":
            target.triggerDizzyDemo(is3d ? 3.8 : 3800);
            break;
          case "sleep":
          case "nap":
            target.triggerSleepDemo();
            break;
          case "curious":
            target.triggerCuriousDemo(is3d ? 3.4 : 3400);
            break;
          case "ears":
            (_b = target.triggerEarRubDemo) == null ? void 0 : _b.call(target);
            break;
          case "paws":
            (_c = target.triggerPawTapDemo) == null ? void 0 : _c.call(target);
            break;
          case "belly":
            (_d = target.triggerBellyRubDemo) == null ? void 0 : _d.call(target);
            break;
          case "wake":
          case "reset":
            target.triggerWakeDemo();
            break;
        }
        break;
      }
      case "pet":
        target.applyRemotePet(ev.zone === "chin" ? "chin" : "head", (_e = ev.petX) != null ? _e : 0);
        break;
      case "tap":
        if (ev.zone === "nose" || ev.zone === "tail" || ev.zone === "head" || ev.zone === "chin" || ev.zone === "body" || ev.zone === "ears" || ev.zone === "paws" || ev.zone === "belly") {
          target.applyRemoteTap(ev.zone);
        }
        break;
      case "drag":
        if (typeof ev.vx === "number" || typeof ev.vy === "number") {
          target.setDragging(true, (_f = ev.vx) != null ? _f : 0);
          target.updateDragVelocity((_g = ev.vx) != null ? _g : 0, (_h = ev.vy) != null ? _h : 0);
        } else {
          target.setDragging(Boolean(ev.active));
        }
        break;
      case "callName":
        (_i = target.callCatByName) == null ? void 0 : _i.call(target);
        break;
    }
  }
  return __toCommonJS(entry_exports);
})();
