/**
 * dsh-skin-wanzhou （挽昼皮肤） client half.
 *
 * 《绝区零》挽昼主题皮肤，组件走绝区零街头风设计语言：近黑/纸白实心面板、
 * 斜切角、零模糊硬投影、黄黑警示带、半调网点，强调色只做一个职责
 * （新建按钮 / 选中会话 / 警示带 / 挂牌）。三层做法：①覆盖官方 --dsw-*
 * 主题变量（颜色/小圆角/硬阴影/字体）；②结构选择器 CSS（data 属性 +
 * 类名子串双写兜底）重塑侧边栏/输入框/气泡形状，DSH 升级改结构时
 * 静默失效；③DOM 注入印刷网点粒子与挂牌立绘卡，并以低 priority 影子
 * 品牌/首页标题插槽（关皮肤即 dispose 还原官方）。
 * 背景是一层 fixed 全屏图层（pointer-events:none），图片 cover 直铺 /
 * 视频 object-fit:cover 全窗、零图片处理——壁纸只选构图天然适配的官方图
 * （脸在右侧、侧边栏下只有背景），压暗/模糊可调。
 *
 * 互动挂件（闪光三重奏）：右边缘黑绳挂坠，拉动跳出 wink 看板，
 * 余额窗口占满菜单区——本轮花费按 turn-tail tokenUsage 牌价估算，
 * 剩余余额经 host 代理查 DeepSeek（key 存 host config，不进浏览器）。
 * 设置页注册到 settings.section 槽位（设置 → 挽昼皮肤），
 * 全部即时生效、存 localStorage 单键。关掉总开关 = 完全还原原生。
 * URL 加 ?noskin=1 可临时停用（排查/截图对照用）。
 * Fail-open + 幂等：重复 apply 不重复注入，异常不影响 DSH 本身。
 */

window.__ModuleLoader__.load({
  id: "dsh-skin-wanzhou",
  factory: (require) => {
    var module = { exports: {} };
    var exports = module.exports;
    Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
    var React = require("react");
    var h = React.createElement;

    var VERSION = "0.8.2";
    var PLUGIN_ID = "dsh-skin-wanzhou";
    var SETTINGS_KEY = "dsh-skin-wanzhou:settings";
    var ASSET_BASE = "/dsh-skin-wanzhou/assets/";
    var ATTR = "data-dsh-wanzhou";
    var STYLE_ID = "dsh-skin-wanzhou-style";
    var BG_ID = "dsh-skin-wanzhou-bg";
    var PARTICLES_ID = "dsh-skin-wanzhou-particles";
    var PORTRAIT_ID = "dsh-skin-wanzhou-portrait";
    var COMP_ATTR = "data-wz-components";
    var TAPE_ID = "dsh-skin-wanzhou-tape";
    var PENDANT_ID = "dsh-skin-wanzhou-pendant";

    // 只收构图天然适配窗口的图：脸在右侧，cover 直铺时侧边栏下只有背景，
    // 不做任何图片处理。wp11 为官方 X 号的 21:9 超宽图；fan01 为同人图，
    // 作者署名见 NOTICE.md（原图签名保留未动）。
    var WALLPAPERS = [
      { id: "wp05", name: "窗边抱光" },
      { id: "wp08", name: "晨光回眸" },
      { id: "wp06", name: "夜店泡泡糖" },
      { id: "wp02", name: "车窗探头" },
      { id: "wp11", name: "沙发游戏局·超宽" },
      { id: "fan01", name: "电竞房双人", fan: "非凌动" },
      // 动态壁纸（视频循环，署名见 NOTICE.md）：dyn01 为用户平板同图
      { id: "dyn01", name: "晴空特写·动态", video: ".mp4", credit: "动态 © revvy 等" },
      { id: "dyn02", name: "破晓之时·动态", video: ".mp4", credit: "原图 翩翩 · 动态 璃落天" },
      { id: "dyn03", name: "三人主视觉·动态", video: ".mp4", credit: "官方图 · 动态 revvy" },
      { id: "dyn04", name: "意象影画·动态", video: ".mp4", credit: "官方图 · 动态 arelepp02" },
      { id: "dyn05", name: "剪影预言·动态", video: ".mp4", credit: "动态 © TruFas_" },
      { id: "dyn06", name: "剪影巨剑·动态", video: ".mp4", credit: "动态 © Nano" },
      { id: "dyn07", name: "蕾米埃尔×挽昼·动态", video: ".mp4", credit: "作者未确认" },
      { id: "dyn08", name: "世界定格帧·竖屏动态", video: ".mp4", credit: "官方 © 邦布帮" },
      { id: "dyn09", name: "Triple Threat·EP截段", video: ".mp4", credit: "官方 EP © HoYoverse" },
      { id: "dyn10", name: "三人超分·动态", video: ".mp4", credit: "超分 © HQM ACG Music" },
    ];
    var CUSTOM_ID_RE = /^custom-[a-z0-9][a-z0-9-]*$/;

    // 强调色在街头风里只做一个职责：警示带 / 新建按钮 / 选中会话 / 挂牌。
    // main 为警示色本体，ink 为压在警示色上的文字色，deep 为浅色主题可读版。
    var ACCENTS = {
      gold: { name: "黎明金", main: "#ffd60a", soft: "#ffe14d", deep: "#8a6d00", ink: "#0b0b0d" },
      blue: { name: "异瞳蓝", main: "#35c4ff", soft: "#7fdcff", deep: "#0b6ea8", ink: "#04121c" },
      red: { name: "挽昼红", main: "#ff3b30", soft: "#ff7a70", deep: "#c81e14", ink: "#ffffff" },
    };

    var DEFAULTS = {
      enabled: true,
      bg: "wp05",
      dim: 0.42, // 背景压暗 0..0.85
      blur: 0, // 背景模糊 px 0..24
      panel: 0.8, // 面板不透明度 0.35..1
      accent: "gold",
      components: true, // 组件美化（结构选择器 CSS + 品牌/标题插槽）
      particles: true, // 印刷网点粒子
      portrait: true, // 右下角挂牌立绘卡
      pendant: true, // 闪光三重奏互动挂件（拉挂坠看余额）
    };

    function clampNum(v, lo, hi, fallback) {
      v = Number(v);
      if (!isFinite(v)) return fallback;
      return Math.min(hi, Math.max(lo, v));
    }

    function sanitize(raw) {
      var s = Object.assign({}, DEFAULTS, raw && typeof raw === "object" ? raw : {});
      s.enabled = s.enabled !== false;
      s.components = s.components !== false;
      s.particles = s.particles !== false;
      s.portrait = s.portrait !== false;
      s.pendant = s.pendant !== false;
      if (!WALLPAPERS.some(function (w) { return w.id === s.bg; }) &&
          !(typeof s.bg === "string" && CUSTOM_ID_RE.test(s.bg))) s.bg = DEFAULTS.bg;
      if (!ACCENTS[s.accent]) s.accent = DEFAULTS.accent;
      s.dim = clampNum(s.dim, 0, 0.85, DEFAULTS.dim);
      s.blur = clampNum(s.blur, 0, 24, DEFAULTS.blur);
      s.panel = clampNum(s.panel, 0.35, 1, DEFAULTS.panel);
      return s;
    }

    // ---------- 设置存储（单键 JSON + 订阅） ----------
    var listeners = [];
    var settings = loadSettings();

    function loadSettings() {
      try {
        return sanitize(JSON.parse(localStorage.getItem(SETTINGS_KEY) || "null"));
      } catch (e) {
        return sanitize(null);
      }
    }

    function saveSettings(next) {
      settings = sanitize(next);
      try {
        localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
      } catch (e) { /* 存储不可用时仅本次生效 */ }
      applySkin();
      listeners.slice().forEach(function (fn) {
        try { fn(settings); } catch (e) { /* 忽略单个监听者错误 */ }
      });
    }

    function noSkinParam() {
      try {
        return /[?&]noskin=1(?:&|$)/.test(window.location.search || "");
      } catch (e) {
        return false;
      }
    }

    // ---------- 皮肤 CSS：只覆盖官方 --dsw-* 变量 ----------
    // 浅色挂 html body[data-dsh-wanzhou]，深色再叠 [data-ds-dark-theme]，
    // 特异性压过官方定义且与注入顺序无关。面板色用 rgb(... / var(--wz-panel))
    // 让「面板不透明度」滑杆驱动面板实心程度（实心板有下限）。
    var CSS = [
      // 背景图层（自有节点，不碰官方 DOM 结构）：单层 cover 直铺全窗，
      // 零图片处理。壁纸构图天然适配（脸在右侧），侧边栏下只有背景。
      "#" + BG_ID + "{position:fixed;inset:0;z-index:-1;pointer-events:none;",
      "background-size:cover;background-position:center;background-repeat:no-repeat;",
      "transition:filter .25s ease,transform .25s ease}",
      "#" + BG_ID + " video{position:absolute;inset:0;width:100%;height:100%;",
      "object-fit:cover;object-position:center;display:block}",
      "html body[" + ATTR + "]{background:#e9e4d6}",
      "html body[" + ATTR + "][data-ds-dark-theme]{background:#0b0b0d}",

      // ===== 浅色：纸白印刷板 + 黑字 + 警示色 =====
      "html body[" + ATTR + "]{",
      "--wz-ink:17 17 20;--wz-cream:244 241 232;--wz-cream2:235 231 220;",
      "--wz-board:#f4f1e8;--wz-board2:#fffdf4;--wz-board-ink:#111114;--wz-board-line:#0b0b0d;",
      "--wz-line-rgb:var(--wz-accent-deep-rgb,138 109 0);--wz-bubble-bg:#111114;--wz-bubble-ink:#f4f1e8;--wz-halftone:rgb(11 11 13 / .16);--wz-headline-ink:#111114;",
      "--dsw-alias-bg-base:rgb(var(--wz-cream) / calc(var(--wz-panel) * .3));",
      "--dsw-alias-bg-layer-1:rgb(var(--wz-cream) / var(--wz-panel));",
      "--dsw-alias-bg-layer-2:rgb(var(--wz-cream2) / calc(var(--wz-panel) * .92));",
      "--dsw-alias-bg-layer-3:rgb(255 253 247 / calc(var(--wz-panel) * .96));",
      "--dsw-alias-bg-module-platform:rgb(var(--wz-cream2) / calc(var(--wz-panel) * .8));",
      "--dsw-alias-bg-overlay:rgb(255 253 247 / .97);",
      "--dsw-alias-bg-skeleton:rgb(var(--wz-ink) / .08);",
      "--dsw-alias-bg-mask-1:rgb(var(--wz-ink) / .28);",
      "--dsw-alias-bg-mask-2:rgb(var(--wz-ink) / .4);",
      "--dsw-alias-bg-mask-3:rgb(var(--wz-ink) / .55);",
      "--dsw-alias-label-primary:#111114;",
      "--dsw-alias-label-secondary:#3c3c40;",
      "--dsw-alias-label-tertiary:#6b6b70;",
      "--dsw-alias-label-caption:#83838a;",
      "--dsw-alias-label-dimmed:#a6a6ad;",
      "--dsw-alias-label-primary-bluish:#111114;",
      "--dsw-alias-label-primary-dimmed:#44444a;",
      "--dsw-alias-label-primary-inverted:var(--wz-accent-ink,#0b0b0d);",
      "--dsw-alias-label-primary-foreground:var(--wz-accent-ink,#0b0b0d);",
      "--dsw-alias-brand-primary:var(--wz-accent-deep);",
      "--dsw-alias-brand-text:var(--wz-accent-deep);",
      "--dsw-alias-brand-primary-invert:var(--wz-accent-ink,#0b0b0d);",
      "--dsw-alias-brand-primary-new-colorprimary-new-color:var(--wz-accent-deep);",
      "--dsw-alias-state-business-primary:var(--wz-accent-deep);",
      "--dsw-alias-state-business-tertiary:rgb(var(--wz-accent-rgb) / .16);",
      "--dsw-focus-ring-color:var(--wz-accent);",
      "--dsw-alias-border-l1:rgb(var(--wz-ink) / .1);",
      "--dsw-alias-border-l2:rgb(var(--wz-ink) / .16);",
      "--dsw-alias-border-l3:rgb(var(--wz-ink) / .24);",
      "--dsw-alias-border-l4:rgb(var(--wz-ink) / .34);",
      "--dsw-alias-border-inverted:rgb(var(--wz-cream) / .5);",
      "--dsw-alias-border-inverted2:rgb(var(--wz-cream) / .3);",
      "--dsw-elevation-stroke-color:rgb(var(--wz-ink) / .14);",
      "--dsw-alias-interactive-bg-hover:rgb(var(--wz-accent-rgb) / .14);",
      "--dsw-alias-interactive-bg-hover-solid:rgb(var(--wz-cream2) / .95);",
      "--dsw-alias-interactive-bg-hover-accent:rgb(var(--wz-accent-rgb) / .2);",
      "--dsw-alias-interactive-bg-active:rgb(var(--wz-accent-rgb) / .26);",
      "--dsw-alias-button-primary-fill:var(--wz-accent);",
      "--dsw-alias-button-primary-hover:var(--wz-accent-soft);",
      "--dsw-alias-button-primary-dimmed:rgb(var(--wz-accent-rgb) / .35);",
      "--dsw-alias-button-elevated-fill:rgb(255 253 247 / .92);",
      "--dsw-alias-button-floating-fill:rgb(255 253 247 / .9);",
      "--dsw-alias-button-floating-hover:rgb(255 253 247 / 1);",
      "--dsw-alias-button-ghost-active-fill:rgb(var(--wz-accent-rgb) / .16);",
      "--dsw-alias-button-ghost-active-hover:rgb(var(--wz-accent-rgb) / .22);",
      "--dsw-alias-button-ghost-active-border:rgb(var(--wz-accent-rgb) / .45);",
      "--dsw-alias-button-contrast-fill:#111114;",
      "--dsw-alias-button-info-fill:rgb(var(--wz-accent-rgb) / .16);",
      "--dsw-alias-button-info-hover:rgb(var(--wz-accent-rgb) / .24);",
      "--dsw-alias-button-tool-bar-fill:rgb(var(--wz-cream) / calc(var(--wz-panel) * .85));",
      "--dsw-alias-button-tool-bar-fill-invisible:transparent;",
      "--dsw-alias-button-tool-bar-hover:rgb(var(--wz-accent-rgb) / .16);",
      "--dsw-specific-bubble:rgb(17 17 20 / .97);",
      "--dsw-specific-bubble-highlight:rgb(var(--wz-accent-rgb) / .2);",
      "--dsw-specific-input-major:rgb(255 253 244 / calc(.6 + var(--wz-panel) * .4));",
      "--dsw-specific-login-input:rgb(255 253 247 / .95);",
      "--dsw-specific-menu:rgb(244 241 232 / .98);",
      "--dsw-specific-selector:rgb(var(--wz-cream2) / .95);",
      "--dsw-specific-tip:rgb(var(--wz-cream2) / .95);",
      "--dsw-specific-sidebar-fill:rgb(var(--wz-cream) / calc(.55 + var(--wz-panel) * .45));",
      "--dsw-specific-sidebar-nav-item-hover:rgb(var(--wz-accent-rgb) / .14);",
      "--dsw-specific-sidebar-nav-item-active:rgb(var(--wz-accent-rgb) / .9);",
      "--dsw-specific-sidebar-nav-item-active-accent:var(--wz-accent-ink,#0b0b0d);",
      "--dsw-alias-markdown-code-block:rgb(var(--wz-ink) / .06);",
      "--dsw-alias-markdown-code-block-banner:rgb(var(--wz-ink) / .09);",
      "--dsw-alias-markdown-inline-code:rgb(var(--wz-accent-rgb) / .16);",
      "--dsw-alias-markdown-tag:rgb(var(--wz-accent-rgb) / .18);",
      "--dsw-alias-markdown-citation:rgb(var(--wz-ink) / .08);",
      "--dsw-alias-markdown-placeholder:rgb(var(--wz-ink) / .1);",
      "--dsw-alias-markdown-code-segment-selected:rgb(var(--wz-accent-rgb) / .26);",
      "--dsw-alias-markdown-code-segment-unselected:rgb(var(--wz-ink) / .06);",
      "--dsw-alias-scrollbar-bg-l1:rgb(var(--wz-accent-rgb) / .3);",
      "--dsw-alias-scrollbar-bg-l2:rgb(var(--wz-accent-rgb) / .38);",
      "--dsw-alias-scrollbar-hover-l1:rgb(var(--wz-accent-rgb) / .55);",
      "--dsw-alias-scrollbar-hover-l2:rgb(var(--wz-accent-rgb) / .65);",
      "--dsw-alias-toast-bg:#111114;",
      "--dsw-alias-tooltip-bg:#111114;",
      "--dsw-radius-xs:2px;--dsw-radius-sm:4px;--dsw-radius-md:6px;--dsw-radius-lg:8px;--dsw-radius-xl:10px;--dsw-radius-panel:8px;",
      "--dsw-shadow-lv1:3px 3px 0 0 rgb(11 11 13 / .9);",
      "--dsw-shadow-lv1-blur:4px 4px 0 0 rgb(11 11 13 / .5);",
      "--dsw-shadow-lv2:5px 5px 0 0 rgb(11 11 13 / .85);",
      "--dsw-shadow-lv3:7px 7px 0 0 rgb(11 11 13 / .9);",
      "--dsw-elevation-panel:var(--dsw-elevation-stroke),5px 5px 0 0 rgb(11 11 13 / .85);",
      "--dsw-elevation-prominent:var(--dsw-elevation-stroke),7px 7px 0 0 rgb(11 11 13 / .9);",
      "--dsw-elevation-soft:3px 3px 0 0 rgb(11 11 13 / .55);",
      "--dsw-font-family:-apple-system,BlinkMacSystemFont,'Segoe UI','PingFang SC','Hiragino Sans GB','Microsoft YaHei','Noto Sans SC','Helvetica Neue',Helvetica,Arial,sans-serif;",
      "--dsw-font-family-brand:'Montserrat','Arial Black',-apple-system,'PingFang SC','Microsoft YaHei',sans-serif;",
      "}",

      // ===== 深色：近黑实心板 + 纸白字 + 警示色 =====
      "html body[" + ATTR + "][data-ds-dark-theme]{",
      "--wz-navy:11 11 13;--wz-navy2:16 16 19;--wz-navy3:24 24 28;",
      "--wz-board:#101013;--wz-board2:#151519;--wz-board-ink:#f4f1e8;--wz-board-line:rgb(255 255 255 / .85);",
      "--wz-line-rgb:var(--wz-accent-rgb,255 214 10);--wz-bubble-bg:#f4f1e8;--wz-bubble-ink:#111114;--wz-halftone:rgb(255 255 255 / .13);--wz-headline-ink:#ffffff;",
      "--dsw-alias-bg-base:rgb(var(--wz-navy) / calc(var(--wz-panel) * .32));",
      "--dsw-alias-bg-layer-1:rgb(var(--wz-navy2) / var(--wz-panel));",
      "--dsw-alias-bg-layer-2:rgb(var(--wz-navy3) / calc(var(--wz-panel) * .92));",
      "--dsw-alias-bg-layer-3:rgb(32 32 38 / calc(var(--wz-panel) * .96));",
      "--dsw-alias-bg-module-platform:rgb(var(--wz-navy2) / calc(var(--wz-panel) * .82));",
      "--dsw-alias-bg-overlay:rgb(16 16 19 / .97);",
      "--dsw-alias-bg-skeleton:rgb(244 241 232 / .1);",
      "--dsw-alias-bg-mask-1:rgb(0 0 0 / .45);",
      "--dsw-alias-bg-mask-2:rgb(0 0 0 / .58);",
      "--dsw-alias-bg-mask-3:rgb(0 0 0 / .72);",
      "--dsw-alias-label-primary:#f4f1e8;",
      "--dsw-alias-label-secondary:#cfccc2;",
      "--dsw-alias-label-tertiary:#9d9a90;",
      "--dsw-alias-label-caption:#83807a;",
      "--dsw-alias-label-dimmed:#5c5a55;",
      "--dsw-alias-label-primary-bluish:#f4f1e8;",
      "--dsw-alias-label-primary-dimmed:#b8b4a8;",
      "--dsw-alias-label-primary-inverted:var(--wz-accent-ink,#0b0b0d);",
      "--dsw-alias-label-primary-foreground:var(--wz-accent-ink,#0b0b0d);",
      "--dsw-alias-brand-primary:var(--wz-accent);",
      "--dsw-alias-brand-text:var(--wz-accent-soft);",
      "--dsw-alias-brand-primary-invert:var(--wz-accent-ink,#0b0b0d);",
      "--dsw-alias-brand-primary-new-colorprimary-new-color:var(--wz-accent);",
      "--dsw-alias-state-business-primary:var(--wz-accent);",
      "--dsw-alias-state-business-tertiary:rgb(var(--wz-accent-rgb) / .2);",
      "--dsw-focus-ring-color:var(--wz-accent);",
      "--dsw-alias-border-l1:rgb(244 241 232 / .12);",
      "--dsw-alias-border-l2:rgb(244 241 232 / .18);",
      "--dsw-alias-border-l3:rgb(244 241 232 / .27);",
      "--dsw-alias-border-l4:rgb(244 241 232 / .38);",
      "--dsw-alias-border-inverted:rgb(10 18 38 / .5);",
      "--dsw-alias-border-inverted2:rgb(10 18 38 / .3);",
      "--dsw-alias-border-l2-darkmode-thin:rgb(244 241 232 / .14);",
      "--dsw-elevation-stroke-color:rgb(244 241 232 / .16);",
      "--dsw-alias-interactive-bg-hover:rgb(var(--wz-accent-rgb) / .16);",
      "--dsw-alias-interactive-bg-hover-solid:rgb(var(--wz-navy3) / .95);",
      "--dsw-alias-interactive-bg-hover-accent:rgb(var(--wz-accent-rgb) / .22);",
      "--dsw-alias-interactive-bg-active:rgb(var(--wz-accent-rgb) / .3);",
      "--dsw-alias-button-primary-fill:var(--wz-accent);",
      "--dsw-alias-button-primary-hover:var(--wz-accent-soft);",
      "--dsw-alias-button-primary-dimmed:rgb(var(--wz-accent-rgb) / .4);",
      "--dsw-alias-button-elevated-fill:rgb(32 32 38 / .92);",
      "--dsw-alias-button-floating-fill:rgb(24 24 28 / .9);",
      "--dsw-alias-button-floating-hover:rgb(32 32 38 / 1);",
      "--dsw-alias-button-ghost-active-fill:rgb(var(--wz-accent-rgb) / .18);",
      "--dsw-alias-button-ghost-active-hover:rgb(var(--wz-accent-rgb) / .26);",
      "--dsw-alias-button-ghost-active-border:rgb(var(--wz-accent-rgb) / .5);",
      "--dsw-alias-button-contrast-fill:#f4f1e8;",
      "--dsw-alias-button-info-fill:rgb(var(--wz-accent-rgb) / .18);",
      "--dsw-alias-button-info-hover:rgb(var(--wz-accent-rgb) / .26);",
      "--dsw-alias-button-tool-bar-fill:rgb(var(--wz-navy2) / calc(var(--wz-panel) * .85));",
      "--dsw-alias-button-tool-bar-fill-invisible:transparent;",
      "--dsw-alias-button-tool-bar-hover:rgb(var(--wz-accent-rgb) / .18);",
      "--dsw-specific-bubble:rgb(244 241 232 / .97);",
      "--dsw-specific-bubble-highlight:rgb(var(--wz-accent-rgb) / .24);",
      "--dsw-specific-input-major:rgb(16 16 19 / calc(.6 + var(--wz-panel) * .4));",
      "--dsw-specific-login-input:rgb(16 16 19 / .97);",
      "--dsw-specific-menu:rgb(20 20 24 / .98);",
      "--dsw-specific-selector:rgb(24 24 28 / .95);",
      "--dsw-specific-tip:rgb(24 24 28 / .95);",
      "--dsw-specific-sidebar-fill:rgb(var(--wz-navy) / calc(.55 + var(--wz-panel) * .45));",
      "--dsw-specific-sidebar-nav-item-hover:rgb(var(--wz-accent-rgb) / .15);",
      "--dsw-specific-sidebar-nav-item-active:rgb(var(--wz-accent-rgb) / .9);",
      "--dsw-specific-sidebar-nav-item-active-accent:var(--wz-accent-ink,#0b0b0d);",
      "--dsw-alias-markdown-code-block:rgb(0 0 0 / .45);",
      "--dsw-alias-markdown-code-block-banner:rgb(0 0 0 / .55);",
      "--dsw-alias-markdown-inline-code:rgb(var(--wz-accent-rgb) / .2);",
      "--dsw-alias-markdown-tag:rgb(var(--wz-accent-rgb) / .22);",
      "--dsw-alias-markdown-citation:rgb(244 241 232 / .12);",
      "--dsw-alias-markdown-placeholder:rgb(244 241 232 / .14);",
      "--dsw-alias-markdown-code-segment-selected:rgb(var(--wz-accent-rgb) / .32);",
      "--dsw-alias-markdown-code-segment-unselected:rgb(244 241 232 / .1);",
      "--dsw-alias-scrollbar-bg-l1:rgb(var(--wz-accent-rgb) / .32);",
      "--dsw-alias-scrollbar-bg-l2:rgb(var(--wz-accent-rgb) / .4);",
      "--dsw-alias-scrollbar-hover-l1:rgb(var(--wz-accent-rgb) / .58);",
      "--dsw-alias-scrollbar-hover-l2:rgb(var(--wz-accent-rgb) / .68);",
      "--dsw-alias-toast-bg:#111114;",
      "--dsw-alias-tooltip-bg:#111114;",
      "--dsw-radius-xs:2px;--dsw-radius-sm:4px;--dsw-radius-md:6px;--dsw-radius-lg:8px;--dsw-radius-xl:10px;--dsw-radius-panel:8px;",
      "--dsw-shadow-lv1:3px 3px 0 0 rgb(0 0 0 / .9);",
      "--dsw-shadow-lv1-blur:4px 4px 0 0 rgb(0 0 0 / .6);",
      "--dsw-shadow-lv2:5px 5px 0 0 rgb(0 0 0 / .85);",
      "--dsw-shadow-lv3:7px 7px 0 0 rgb(0 0 0 / .9);",
      "--dsw-elevation-panel:var(--dsw-elevation-stroke),5px 5px 0 0 rgb(0 0 0 / .85);",
      "--dsw-elevation-prominent:var(--dsw-elevation-stroke),7px 7px 0 0 rgb(0 0 0 / .9);",
      "--dsw-elevation-soft:3px 3px 0 0 rgb(0 0 0 / .6);",
      "--dsw-font-family:-apple-system,BlinkMacSystemFont,'Segoe UI','PingFang SC','Hiragino Sans GB','Microsoft YaHei','Noto Sans SC','Helvetica Neue',Helvetica,Arial,sans-serif;",
      "--dsw-font-family-brand:'Montserrat','Arial Black',-apple-system,'PingFang SC','Microsoft YaHei',sans-serif;",
      "}",

      // 选区跟随强调色
      "html body[" + ATTR + "] ::selection{background:rgb(var(--wz-accent-rgb) / .35)}",

      // ===== 第二层：绝区零街头风组件（data 属性 + 类名子串双写兜底）=====
      // 只在「组件美化」开启时生效（body[data-wz-components=on]）。
      // 设计规则：实心板、斜切角、零模糊硬投影、警示色只做主按钮/选中态/
      // 警示带/挂牌。DSH 升级改结构时静默失效变回 token 层效果，不影响功能。
      // 侧边栏：实心板 + 斜切角 + 硬投影 + 顶部警示带 + 半调网点，
      // 警示带穿插整个侧边栏：真·黑黄斜条纹宽带交叉贯穿全高（SVG 矢量
      // 带面，见下方警示带模块），垫在内容之下；可在设置里自己绘制。
      "html body[" + ATTR + "][" + COMP_ATTR + "=on] [data-pane='sidebar'],",
      "html body[" + ATTR + "][" + COMP_ATTR + "=on] [class*='_sidebarCol']{",
      // 贴边无缝：不留 margin（留边会露出壁纸形成蓝缝），不用 clip-path/
      // filter（两者都会成为 fixed 后代的包含块，把 Windows 标题栏里
      // position:fixed 的收起侧边栏按钮困进侧栏、移位到品牌区）。
      "margin:0;border-radius:0;border:none;border-right:2px solid #0b0b0d;position:relative;z-index:5;",
      "background:",
      // 顶部横带与带面同一印刷规格：分界线与带边 45°、沿带边每色 30px
      // （渐变轴上每色 30·cos45°≈21.2px）。
      "repeating-linear-gradient(45deg,#ffd60a 0 21.2px,#0b0b0d 21.2px 42.4px) top left/100% 8px no-repeat,",
      "radial-gradient(var(--wz-halftone) 1px,transparent 1.4px) 0 14px/9px 9px repeat-x,",
      "linear-gradient(180deg,var(--wz-board2),var(--wz-board) 55%);",
      "box-shadow:7px 0 0 rgb(0 0 0 / .35)}",
      // 警示带层：SVG 矢量带面（条纹在带子本地坐标生成）压在侧栏内层
      // 填充之上、内容之下，穿插全高；边缘是平滑直线，缩放无锯齿。
      "#" + TAPE_ID + "{position:absolute;inset:0;z-index:0;pointer-events:none;overflow:hidden}",
      "#" + TAPE_ID + " svg{display:block;width:100%;height:100%}",
      // 输入框：实心板 + 斜切 + 粗边，聚焦时边框与硬影换警示色
      "html body[" + ATTR + "][" + COMP_ATTR + "=on] [data-composer-card]{",
      "outline:none;border-radius:0;border:2px solid var(--wz-board-line);",
      "background:linear-gradient(180deg,var(--wz-board2),var(--wz-board));",
      "clip-path:polygon(0 0,calc(100% - 16px) 0,100% 16px,100% 100%,16px 100%,0 calc(100% - 16px));",
      "box-shadow:6px 6px 0 rgb(0 0 0 / .6);transition:border-color .15s ease,box-shadow .15s ease}",
      "html body[" + ATTR + "][" + COMP_ATTR + "=on] [data-composer-card]:focus-within{",
      "border-color:var(--wz-accent);box-shadow:6px 6px 0 var(--wz-accent)}",
      // 用户气泡：贴纸板（深色白板黑字 / 浅色黑板白字）+ 斜切角 + 硬影
      "html body[" + ATTR + "][" + COMP_ATTR + "=on] [class*='_bubble']{",
      "border-radius:0;border:2px solid #0b0b0d;",
      "background:var(--wz-bubble-bg);color:var(--wz-bubble-ink);",
      "clip-path:polygon(0 0,calc(100% - 12px) 0,100% 12px,100% 100%,0 100%);",
      "box-shadow:5px 5px 0 rgb(0 0 0 / .55)}",
      // 新建会话按钮：警示色块 + 粗体大写 + 硬影，按下错位
      "html body[" + ATTR + "][" + COMP_ATTR + "=on] button[class*='_newSession']{",
      "border-radius:0;border:2px solid #0b0b0d;",
      "background:linear-gradient(180deg,var(--wz-accent-soft),var(--wz-accent));",
      "color:var(--wz-accent-ink,#0b0b0d);font-weight:900;letter-spacing:.08em;text-transform:uppercase;",
      "clip-path:polygon(0 0,calc(100% - 12px) 0,100% 12px,100% 100%,12px 100%,0 calc(100% - 12px));",
      "box-shadow:4px 4px 0 #000;filter:none;transition:filter .12s ease,transform .12s ease,box-shadow .12s ease}",
      "html body[" + ATTR + "][" + COMP_ATTR + "=on] button[class*='_newSession']:hover{filter:brightness(1.05)}",
      "html body[" + ATTR + "][" + COMP_ATTR + "=on] button[class*='_newSession']:active{transform:translate(3px,3px);box-shadow:1px 1px 0 #000}",
      // 选中会话：警示色块
      "html body[" + ATTR + "][" + COMP_ATTR + "=on] [role='treeitem'][aria-selected='true'],",
      "html body[" + ATTR + "][" + COMP_ATTR + "=on] [data-row-key][aria-selected='true']{",
      "border-radius:0;background:var(--wz-accent);color:var(--wz-accent-ink,#0b0b0d);font-weight:800;",
      "clip-path:polygon(0 0,calc(100% - 10px) 0,100% 10px,100% 100%,0 100%);box-shadow:none}",
      "html body[" + ATTR + "][" + COMP_ATTR + "=on] [class*='_panelRow']{border-radius:0}",
      // 滚动条：警示色方条
      "html body[" + ATTR + "][" + COMP_ATTR + "=on] *{scrollbar-width:thin;scrollbar-color:var(--wz-accent) transparent}",
      "html body[" + ATTR + "][" + COMP_ATTR + "=on] ::-webkit-scrollbar{width:9px;height:9px}",
      "html body[" + ATTR + "][" + COMP_ATTR + "=on] ::-webkit-scrollbar-track{background:transparent}",
      "html body[" + ATTR + "][" + COMP_ATTR + "=on] ::-webkit-scrollbar-thumb{border-radius:0;",
      "background:var(--wz-accent);border:2px solid #0b0b0d;background-clip:padding-box}",
      // 品牌 / 首页标题（插槽组件自带 class，样式在这里统一管）
      "html body[" + ATTR + "][" + COMP_ATTR + "=on] .wz-brand-name{",
      "font-size:17px;font-weight:900;letter-spacing:.06em;color:var(--wz-board-ink)}",
      "html body[" + ATTR + "][" + COMP_ATTR + "=on] .wz-brand-tag{",
      "font-size:8.5px;font-weight:900;letter-spacing:.16em;padding:2px 5px;",
      "background:var(--wz-accent);color:var(--wz-accent-ink,#0b0b0d);",
      "transform:rotate(-2deg);box-shadow:3px 3px 0 #000;display:inline-block}",
      "html body[" + ATTR + "][" + COMP_ATTR + "=on] .wz-hero-headline{",
      "color:var(--wz-headline-ink);font-weight:900;letter-spacing:.02em;",
      "text-shadow:3px 3px 0 #000,5px 5px 0 rgb(var(--wz-accent-rgb) / .85)}",
      // 窄屏：边距收小，避免挤压内容
      "@media (max-width:767px){",
      "html body[" + ATTR + "][" + COMP_ATTR + "=on] [data-pane='sidebar'],",
      "html body[" + ATTR + "][" + COMP_ATTR + "=on] [class*='_sidebarCol']{margin:0}}",

      // ===== 第三层自有节点：印刷网点粒子 + 挂牌立绘卡 =====
      "#" + PARTICLES_ID + "{position:fixed;inset:0;z-index:0;pointer-events:none;",
      "opacity:.5;filter:saturate(1.6) contrast(1.1)}",
      "#" + PORTRAIT_ID + "{position:fixed;right:18px;bottom:132px;z-index:30;touch-action:none;",
      "width:126px;height:168px;border-radius:0;overflow:hidden;cursor:grab;user-select:none;-webkit-user-select:none}",
      "#" + PORTRAIT_ID + ":active{cursor:grabbing}",
      "#" + PORTRAIT_ID + " .wz-portrait-handle{position:absolute;right:0;bottom:0;width:30px;height:30px;z-index:3;",
      "cursor:nwse-resize;touch-action:none;",
      "background:linear-gradient(135deg,transparent 46%,#0b0b0d 46% 58%,transparent 58% 68%,#0b0b0d 68% 80%,transparent 80%)}",
      "#" + PORTRAIT_ID + ".wz-collapsed .wz-portrait-handle{display:none}",
      "#" + PORTRAIT_ID + "{",
      "border:3px solid #f4f1e8;background:#0b0b0d;",
      "clip-path:polygon(0 0,calc(100% - 18px) 0,100% 18px,100% 100%,0 100%);",
      "box-shadow:7px 7px 0 rgb(0 0 0 / .6);",
      "animation:wz-portrait-swing 5.2s ease-in-out infinite;transform-origin:50% 0}",
      "#" + PORTRAIT_ID + " img{width:100%;height:100%;object-fit:cover;object-position:76% 18%;display:block}",
      "#" + PORTRAIT_ID + "::before{content:'';position:absolute;top:7px;left:50%;z-index:2;",
      "width:11px;height:11px;margin-left:-5.5px;border-radius:50%;",
      "background:var(--wz-accent,#ffd60a);border:2px solid #0b0b0d;pointer-events:none}",
      "#" + PORTRAIT_ID + "::after{content:'SUNBRINGER // 挽昼';position:absolute;left:0;right:0;bottom:0;",
      "padding:6px 10px;font-size:11px;font-weight:900;letter-spacing:.14em;",
      "background:var(--wz-accent,#ffd60a);color:var(--wz-accent-ink,#0b0b0d);pointer-events:none}",
      // 收起态：圆角方形眼睛小挂签贴在右下，不再用「挽」字方块
      "#" + PORTRAIT_ID + " .wz-portrait-eye{display:none}",
      "#" + PORTRAIT_ID + "{transition:width .25s ease,height .25s ease,border-radius .25s ease,opacity .2s ease}",
      // !important：展开态的内联 width/height（用户拖出的尺寸）不能压过收起态 48px
      "#" + PORTRAIT_ID + ".wz-collapsed{width:48px!important;height:48px!important;animation:none;transform:none;",
      "border:none;border-radius:22%;clip-path:none;background:transparent;opacity:.94;",
      "box-shadow:4px 4px 0 rgb(0 0 0 / .45)}",
      "#" + PORTRAIT_ID + ".wz-collapsed:hover{opacity:1;transform:scale(1.06)}",
      "#" + PORTRAIT_ID + ".wz-collapsed img.wz-portrait-main{display:none}",
      "#" + PORTRAIT_ID + ".wz-collapsed img.wz-portrait-eye{display:block;width:100%;height:100%;object-fit:cover}",
      "#" + PORTRAIT_ID + ".wz-collapsed::before{display:none}",
      "#" + PORTRAIT_ID + ".wz-collapsed::after{display:none}",
      "@keyframes wz-portrait-swing{0%,100%{transform:rotate(1.5deg)}50%{transform:rotate(.4deg)}}",
      "@media (max-width:900px){#" + PORTRAIT_ID + "{display:none}}",
      "@media (prefers-reduced-motion:reduce){#" + PORTRAIT_ID + "{animation:none;transform:rotate(1.5deg)}}",
      // ===== 第三层自有节点：闪光三重奏互动挂件 =====
      "#" + PENDANT_ID + "{position:fixed;inset:0;z-index:55;pointer-events:none;",
      "font-family:'PingFang SC','Microsoft YaHei','Noto Sans SC',sans-serif}",
      "#" + PENDANT_ID + " .wz-pendant-cord{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:56}",
      "#" + PENDANT_ID + " .wz-pendant-widget{position:absolute;left:0;top:0;width:286px;z-index:55;",
      "will-change:transform;transform-origin:0 0;pointer-events:auto;touch-action:none;",
      "filter:drop-shadow(-14px 18px 24px rgba(0,0,0,.55))}",
      "#" + PENDANT_ID + " .wz-pendant-widget.wz-popped{cursor:move}",
      "#" + PENDANT_ID + " .wz-pendant-art{display:block;width:100%;pointer-events:none}",
      "#" + PENDANT_ID + " .wz-pendant-wink{position:absolute;inset:0;opacity:0}",
      "#" + PENDANT_ID + " .wz-pendant-cost{position:absolute;left:19%;top:44.6%;width:74.6%;height:48.9%;",
      "background:linear-gradient(160deg,#101511,#070a08 70%);border:2px solid #2c3530;color:#f2f2ea;",
      "padding:20px 18px 16px;display:flex;flex-direction:column;justify-content:space-between;pointer-events:none}",
      "#" + PENDANT_ID + " .wz-pendant-cost:before{content:'';position:absolute;left:-2px;right:-2px;top:-2px;height:9px;",
      "background:repeating-linear-gradient(45deg,#ffd60a 0 12px,#111 12px 24px)}",
      "#" + PENDANT_ID + " .wz-cost-head{font-size:11px;letter-spacing:.5em;color:#8fa396;display:flex;justify-content:space-between}",
      "#" + PENDANT_ID + " .wz-cost-head b{color:#ffd60a;letter-spacing:.2em}",
      "#" + PENDANT_ID + " .wz-cost-lab{font-size:13px;letter-spacing:.4em;color:#b9c4bb;margin-bottom:2px}",
      "#" + PENDANT_ID + " .wz-cost-val{font-size:37px;line-height:1.05;font-weight:800;font-variant-numeric:tabular-nums}",
      "#" + PENDANT_ID + " .wz-cost-val small{font-size:20px;color:#ffd60a;margin-right:2px}",
      "#" + PENDANT_ID + " .wz-cost-big{font-size:44px}",
      "#" + PENDANT_ID + " .wz-cost-sub{font-size:11px;color:#8fa396;margin-top:3px;line-height:1.45}",
      "#" + PENDANT_ID + " .wz-cost-bar{flex:none;height:7px;background:#222a26;position:relative}",
      "#" + PENDANT_ID + " .wz-cost-bar i{position:absolute;inset:0;width:0;",
      "background:repeating-linear-gradient(45deg,#ffd60a 0 9px,#c9a400 9px 18px);transition:width .4s ease}",
      "#" + PENDANT_ID + " .wz-pendant-charm{position:absolute;z-index:57;cursor:grab;touch-action:none;pointer-events:auto;",
      "filter:drop-shadow(-6px 10px 12px rgba(0,0,0,.5));will-change:transform,left,top}",
      "#" + PENDANT_ID + " .wz-pendant-charm:active{cursor:grabbing}",
      "#" + PENDANT_ID + " .wz-pendant-handle{position:absolute;width:34px;height:34px;z-index:58;cursor:nwse-resize;",
      "touch-action:none;display:none;pointer-events:auto;",
      "background:linear-gradient(135deg,transparent 46%,#ffd60a 46% 58%,transparent 58% 68%,#ffd60a 68% 80%,transparent 80%);",
      "filter:drop-shadow(0 1px 3px rgba(0,0,0,.8))}",
    ].join("");

    function hexToRgbTriplet(hex) {
      var n = parseInt(hex.slice(1), 16);
      return ((n >> 16) & 255) + " " + ((n >> 8) & 255) + " " + (n & 255);
    }

    function ensureStyle() {
      var tag = document.getElementById(STYLE_ID);
      if (!tag) {
        tag = document.createElement("style");
        tag.id = STYLE_ID;
        tag.textContent = CSS;
      }
      if (tag.parentNode !== document.head || document.head.lastElementChild !== tag) {
        document.head.appendChild(tag); // 保持在 head 末尾，级联稳定胜出
      }
      return tag;
    }

    function ensureBg() {
      var bg = document.getElementById(BG_ID);
      if (!bg) {
        bg = document.createElement("div");
        bg.id = BG_ID;
        bg.setAttribute("aria-hidden", "true");
      }
      // 清掉旧版多层背景的残留子节点（保留自有 video 元素）
      Array.prototype.slice.call(bg.childNodes).forEach(function (n) {
        if (n !== bgVideoEl) n.remove();
      });
      if (bg.parentNode !== document.body) document.body.prepend(bg);
      return bg;
    }


    // ---------- 动态壁纸（视频背景） ----------
    // 单个 <video> 元素复用：muted/loop/playsinline，object-fit:cover 直铺；
    // 页面隐藏或关皮肤时暂停，prefers-reduced-motion 时只显示 poster 不自动播放。
    var bgVideoEl = null;
    var bgVideoSrc = "";
    var VIDEO_MAX_BYTES = 50 * 1024 * 1024;

    function reducedMotion() {
      try {
        return !!(window.matchMedia &&
          window.matchMedia("(prefers-reduced-motion: reduce)").matches);
      } catch (e) { return false; }
    }

    function ensureBgVideo(bg) {
      if (!bgVideoEl) {
        bgVideoEl = document.createElement("video");
        bgVideoEl.muted = true;
        bgVideoEl.loop = true;
        bgVideoEl.playsInline = true;
        bgVideoEl.setAttribute("muted", "");
        bgVideoEl.setAttribute("playsinline", "");
        bgVideoEl.setAttribute("aria-hidden", "true");
        bgVideoEl.preload = "auto";
      }
      if (bgVideoEl.parentNode !== bg) bg.appendChild(bgVideoEl);
      return bgVideoEl;
    }

    function stopBgVideo() {
      if (!bgVideoEl) return;
      try { bgVideoEl.pause(); } catch (e) { /* ignore */ }
      if (bgVideoSrc) {
        bgVideoEl.removeAttribute("src");
        bgVideoEl.removeAttribute("poster");
        try { bgVideoEl.load(); } catch (e) { /* ignore */ }
        bgVideoSrc = "";
      }
      if (bgVideoEl.parentNode) bgVideoEl.remove();
    }

    function playBgVideo() {
      if (!bgVideoEl || !bgVideoSrc || reducedMotion()) return;
      if (typeof document !== "undefined" && document.hidden) return;
      var p = bgVideoEl.play();
      if (p && typeof p.catch === "function") p.catch(function () { /* 自动播放被拦则静帧 */ });
    }

    function onVisibilityChange() {
      if (!document.hidden) startPendantLoop();
      if (document.hidden) {
        stopParticles(false);
        if (bgVideoEl && bgVideoSrc) {
          try { bgVideoEl.pause(); } catch (e) { /* ignore */ }
        }
      } else if (settings.enabled && !noSkinParam()) {
        playBgVideo();
        if (settings.particles) ensureParticles();
      }
    }

    function isVideoUrl(url) {
      return /\.(mp4|webm|mov|m4v)(?:[?#]|$)/i.test(url) || /^data:video\//i.test(url);
    }

    // ---------- 自定义壁纸（仅存本机浏览器，不随插件分发） ----------
    // IndexedDB 优先，失败回落 localStorage。记录 {id,name,kind,media,src,thumb}，
    // 上传图已在入库存前缩到长边 ≤2560 的 JPEG dataURL；上传视频以 Blob 存
    // IndexedDB（media:"video"，src 运行时由 object URL 生成），上限 50MB。
    var CUSTOMS_LS_KEY = "dsh-skin-wanzhou:customs";
    var customs = [];
    var customsLoaded = false;
    var customsListeners = [];

    function notifyCustoms() {
      customsListeners.slice().forEach(function (fn) {
        try { fn(customs); } catch (e) { /* ignore */ }
      });
    }

    function idbOpen() {
      return new Promise(function (resolve, reject) {
        if (typeof indexedDB === "undefined") { reject(new Error("no idb")); return; }
        var req = indexedDB.open("dsh-skin-wanzhou", 1);
        req.onupgradeneeded = function () {
          req.result.createObjectStore("customs", { keyPath: "id" });
        };
        req.onsuccess = function () { resolve(req.result); };
        req.onerror = function () { reject(req.error); };
      });
    }

    function idbTx(mode, fn) {
      return idbOpen().then(function (db) {
        return new Promise(function (resolve, reject) {
          var tx = db.transaction("customs", mode);
          var store = tx.objectStore("customs");
          var out;
          try { out = fn(store); } catch (e) { reject(e); return; }
          tx.oncomplete = function () { db.close(); resolve(out && out.result); };
          tx.onerror = function () { db.close(); reject(tx.error); };
        });
      });
    }

    function lsLoadCustoms() {
      try {
        var arr = JSON.parse(localStorage.getItem(CUSTOMS_LS_KEY) || "[]");
        return Array.isArray(arr) ? arr.filter(function (c) {
          return c && CUSTOM_ID_RE.test(c.id || "") && typeof c.src === "string";
        }) : []; // localStorage 存不了 Blob，视频自定义只走 IndexedDB
      } catch (e) { return []; }
    }

    function lsSaveCustoms() {
      localStorage.setItem(CUSTOMS_LS_KEY, JSON.stringify(customs));
    }

    function loadCustoms() {
      return idbTx("readonly", function (store) { return store.getAll(); })
        .then(function (rows) {
          customs = (rows || []).filter(function (c) {
            return c && CUSTOM_ID_RE.test(c.id || "") &&
              (typeof c.src === "string" || c.blob);
          });
        })
        .catch(function () { customs = lsLoadCustoms(); })
        .then(function () {
          customs.sort(function (a, b) { return (a.created || 0) - (b.created || 0); });
          customsLoaded = true;
          // 选中的自定义图已不存在（被删/换浏览器）→ 回落默认官方图
          if (CUSTOM_ID_RE.test(settings.bg) &&
              !customs.some(function (c) { return c.id === settings.bg; })) {
            saveSettings(Object.assign({}, settings, { bg: DEFAULTS.bg }));
          } else {
            applySkin();
          }
          notifyCustoms();
        });
    }

    function persistCustom(rec) {
      return idbTx("readwrite", function (store) { store.put(rec); })
        .catch(function () { lsSaveCustoms(); });
    }

    var customObjectUrls = {};

    function customSrc(c) {
      if (!c) return null;
      if (typeof c.src === "string") return c.src;
      if (c.blob) {
        if (!customObjectUrls[c.id]) {
          customObjectUrls[c.id] = URL.createObjectURL(c.blob);
        }
        return customObjectUrls[c.id];
      }
      return null;
    }

    function removeCustom(id) {
      if (customObjectUrls[id]) {
        URL.revokeObjectURL(customObjectUrls[id]);
        delete customObjectUrls[id];
      }
      customs = customs.filter(function (c) { return c.id !== id; });
      notifyCustoms();
      if (settings.bg === id) {
        saveSettings(Object.assign({}, settings, { bg: DEFAULTS.bg }));
      }
      return idbTx("readwrite", function (store) { store.delete(id); })
        .catch(function () { try { lsSaveCustoms(); } catch (e) { /* ignore */ } });
    }

    function newCustomId() {
      return "custom-" + Date.now().toString(36) + "-" +
        Math.floor(Math.random() * 1e6).toString(36);
    }

    function downscaleToDataUrl(img, maxEdge, quality) {
      var scale = Math.min(1, maxEdge / Math.max(img.naturalWidth, img.naturalHeight));
      var w = Math.max(1, Math.round(img.naturalWidth * scale));
      var hgt = Math.max(1, Math.round(img.naturalHeight * scale));
      var canvas = document.createElement("canvas");
      canvas.width = w; canvas.height = hgt;
      canvas.getContext("2d").drawImage(img, 0, 0, w, hgt);
      return canvas.toDataURL("image/jpeg", quality);
    }

    function loadImageEl(src) {
      return new Promise(function (resolve, reject) {
        var img = new Image();
        img.onload = function () { resolve(img); };
        img.onerror = function () { reject(new Error("图片加载失败")); };
        img.src = src;
      });
    }

    // 从视频截一帧做缩略图；失败返回 null（界面用「动态」占位）
    function captureVideoThumb(url) {
      return new Promise(function (resolve) {
        var v = document.createElement("video");
        var done = false;
        function finish(val) {
          if (done) return;
          done = true;
          try { v.removeAttribute("src"); v.load(); } catch (e) { /* ignore */ }
          resolve(val);
        }
        v.muted = true; v.playsInline = true; v.preload = "auto";
        v.onloadeddata = function () {
          try { v.currentTime = Math.min(0.6, (v.duration || 1) / 3); }
          catch (e) { finish(null); }
        };
        v.onseeked = function () {
          try {
            var scale = Math.min(1, 480 / Math.max(v.videoWidth, v.videoHeight));
            var canvas = document.createElement("canvas");
            canvas.width = Math.max(1, Math.round(v.videoWidth * scale));
            canvas.height = Math.max(1, Math.round(v.videoHeight * scale));
            canvas.getContext("2d").drawImage(v, 0, 0, canvas.width, canvas.height);
            finish(canvas.toDataURL("image/jpeg", 0.8));
          } catch (e) { finish(null); }
        };
        v.onerror = function () { finish(null); };
        setTimeout(function () { finish(null); }, 6000);
        v.src = url;
      });
    }

    function probeVideo(url) {
      return new Promise(function (resolve, reject) {
        var v = document.createElement("video");
        v.muted = true; v.playsInline = true; v.preload = "metadata";
        v.onloadedmetadata = function () {
          try { v.removeAttribute("src"); v.load(); } catch (e) { /* ignore */ }
          resolve(true);
        };
        v.onerror = function () { reject(new Error("视频加载失败")); };
        setTimeout(function () { reject(new Error("视频加载超时")); }, 12000);
        v.src = url;
      });
    }

    function addCustomVideoFile(file) {
      if (file.size > VIDEO_MAX_BYTES) {
        return Promise.reject(new Error("视频太大了，上限 50MB，先压缩一下"));
      }
      var url = URL.createObjectURL(file);
      return probeVideo(url).then(function () {
        return captureVideoThumb(url);
      }).then(function (thumb) {
        var rec = {
          id: newCustomId(),
          name: (file.name || "动态壁纸").replace(/\.[^.]+$/, "").slice(0, 24) || "动态壁纸",
          kind: "upload",
          media: "video",
          blob: file,
          thumb: thumb,
          created: Date.now(),
        };
        URL.revokeObjectURL(url);
        customs.push(rec);
        notifyCustoms();
        return persistCustom(rec).then(function () { return rec; });
      }).catch(function (e) {
        URL.revokeObjectURL(url);
        if (e && /50MB/.test(e.message || "")) throw e;
        throw new Error("这个视频浏览器播不了，换 mp4 / webm 试试");
      });
    }

    function addCustomFromFile(file) {
      if (file && (/^video\//.test(file.type || "") ||
          /\.(mp4|webm|mov|m4v)$/i.test(file.name || ""))) {
        return addCustomVideoFile(file);
      }
      if (!file || !/^image\//.test(file.type || "")) {
        return Promise.reject(new Error("请选择图片或视频文件"));
      }
      var url = URL.createObjectURL(file);
      return loadImageEl(url).then(function (img) {
        var rec = {
          id: newCustomId(),
          name: (file.name || "自定义壁纸").replace(/\.[^.]+$/, "").slice(0, 24) || "自定义壁纸",
          kind: "upload",
          media: "image",
          src: downscaleToDataUrl(img, 2560, 0.85),
          thumb: downscaleToDataUrl(img, 480, 0.8),
          created: Date.now(),
        };
        URL.revokeObjectURL(url);
        customs.push(rec);
        notifyCustoms();
        return persistCustom(rec).then(function () { return rec; });
      }).catch(function (e) {
        URL.revokeObjectURL(url);
        throw new Error("这张图片读不出来，换一张试试");
      });
    }

    function addCustomFromUrl(rawUrl) {
      var url = String(rawUrl || "").trim();
      if (!/^(https?:\/\/|data:(image|video)\/)/i.test(url)) {
        return Promise.reject(new Error("请输入 http(s) 图片 / 视频链接"));
      }
      if (isVideoUrl(url)) {
        return probeVideo(url).then(function () {
          return captureVideoThumb(url);
        }).then(function (thumb) {
          var rec = {
            id: newCustomId(),
            name: "链接动态壁纸",
            kind: "url",
            media: "video",
            src: url,
            thumb: thumb,
            created: Date.now(),
          };
          customs.push(rec);
          notifyCustoms();
          return persistCustom(rec).then(function () { return rec; });
        }).catch(function () {
          throw new Error("链接视频加载失败，检查地址或防盗链（需直链 mp4/webm）");
        });
      }
      return loadImageEl(url).then(function () {
        var rec = {
          id: newCustomId(),
          name: "链接壁纸",
          kind: "url",
          media: "image",
          src: url,
          thumb: url,
          created: Date.now(),
        };
        customs.push(rec);
        notifyCustoms();
        return persistCustom(rec).then(function () { return rec; });
      }).catch(function () {
        throw new Error("链接图片加载失败，检查地址或防盗链");
      });
    }

    // ---------- 立绘卡照片（用户自选，仅存本机 IndexedDB） ----------
    // 与自定义壁纸共用 IDB 库，单独一条 id="portrait-photo" 记录，
    // 不进壁纸列表（loadCustoms 的 id 过滤会排除它）。上传图缩到
    // 长边 ≤1200 JPEG dataURL；链接图存直链。收起态眼睛挂签不变。
    var PORTRAIT_PHOTO_LS_KEY = "dsh-skin-wanzhou:portrait-photo";
    var portraitPhotoSrc = null; // null = 默认 wp05 裁切
    var portraitPhotoListeners = [];

    function notifyPortraitPhoto() {
      portraitPhotoListeners.slice().forEach(function (fn) {
        try { fn(portraitPhotoSrc); } catch (e) { /* ignore */ }
      });
    }

    function applyPortraitPhoto() {
      if (typeof portraitEl === "undefined" || !portraitEl) return;
      var img = portraitEl.querySelector("img.wz-portrait-main");
      if (!img) return;
      img.src = portraitPhotoSrc || (ASSET_BASE + "wp05.jpg");
      img.style.objectPosition = portraitPhotoSrc ? "50% 50%" : "";
    }

    function loadPortraitPhoto() {
      return idbTx("readonly", function (store) { return store.get("portrait-photo"); })
        .then(function (rec) {
          portraitPhotoSrc = rec && typeof rec.src === "string" ? rec.src : null;
        })
        .catch(function () {
          try { portraitPhotoSrc = localStorage.getItem(PORTRAIT_PHOTO_LS_KEY) || null; }
          catch (e) { portraitPhotoSrc = null; }
        })
        .then(function () { applyPortraitPhoto(); notifyPortraitPhoto(); });
    }

    function setPortraitPhoto(src) {
      portraitPhotoSrc = src;
      applyPortraitPhoto();
      notifyPortraitPhoto();
      return idbTx("readwrite", function (store) {
        store.put({ id: "portrait-photo", src: src, created: Date.now() });
      }).catch(function () {
        try { localStorage.setItem(PORTRAIT_PHOTO_LS_KEY, src); } catch (e) { /* ignore */ }
      });
    }

    function resetPortraitPhoto() {
      portraitPhotoSrc = null;
      applyPortraitPhoto();
      notifyPortraitPhoto();
      try { localStorage.removeItem(PORTRAIT_PHOTO_LS_KEY); } catch (e) { /* ignore */ }
      return idbTx("readwrite", function (store) { store.delete("portrait-photo"); })
        .catch(function () { /* ignore */ });
    }

    function setPortraitPhotoFromFile(file) {
      if (!file || !/^image\//.test(file.type || "")) {
        return Promise.reject(new Error("请选择图片文件"));
      }
      var url = URL.createObjectURL(file);
      return loadImageEl(url).then(function (img) {
        var src = downscaleToDataUrl(img, 1200, 0.88);
        URL.revokeObjectURL(url);
        return setPortraitPhoto(src);
      }).catch(function (e) {
        URL.revokeObjectURL(url);
        if (e && /请选择/.test(e.message || "")) throw e;
        throw new Error("这张图片读不出来，换一张试试");
      });
    }

    function setPortraitPhotoFromUrl(rawUrl) {
      var url = String(rawUrl || "").trim();
      if (!/^(https?:\/\/|data:image\/)/i.test(url) || isVideoUrl(url)) {
        return Promise.reject(new Error("请输入 http(s) 图片直链"));
      }
      return loadImageEl(url).then(function () {
        return setPortraitPhoto(url);
      }).catch(function () {
        throw new Error("链接图片加载失败，检查地址或防盗链");
      });
    }

    // 当前背景描述：{media:"image"|"video", src, poster}；null = 还在加载
    function bgDescriptor() {
      if (CUSTOM_ID_RE.test(settings.bg)) {
        var found = customs.filter(function (c) { return c.id === settings.bg; })[0];
        if (found) {
          return {
            media: found.media === "video" ? "video" : "image",
            src: customSrc(found),
            poster: found.thumb || null,
          };
        }
        if (!customsLoaded) return null; // 还在加载，先不闪默认图
        return { media: "image", src: ASSET_BASE + DEFAULTS.bg + ".jpg", poster: null };
      }
      var w = WALLPAPERS.filter(function (x) { return x.id === settings.bg; })[0];
      if (w && w.video) {
        return {
          media: "video",
          src: ASSET_BASE + w.id + w.video,
          poster: ASSET_BASE + "thumbs/" + w.id + ".jpg",
        };
      }
      return { media: "image", src: ASSET_BASE + settings.bg + ".jpg", poster: null };
    }

    /** 按当前设置应用/撤下皮肤。幂等，关掉时完全还原原生外观。 */
    function applySkin() {
      try {
        if (typeof document === "undefined" || !document.body) return;
        var on = settings.enabled && !noSkinParam();
        var body = document.body;
        if (!on) {
          body.removeAttribute(ATTR);
          body.removeAttribute(COMP_ATTR);
          stopBgVideo();
          stopParticles(true);
          removePortrait();
          removeTape();
          removePendant();
          syncSlots();
          var bgOff = document.getElementById(BG_ID);
          if (bgOff) bgOff.remove();
          return;
        }
        body.setAttribute(COMP_ATTR, settings.components ? "on" : "off");
        ensureStyle();
        var accent = ACCENTS[settings.accent];
        body.style.setProperty("--wz-panel", String(settings.panel));
        body.style.setProperty("--wz-accent", accent.main);
        body.style.setProperty("--wz-accent-soft", accent.soft);
        body.style.setProperty("--wz-accent-deep", accent.deep);
        body.style.setProperty("--wz-accent-rgb", hexToRgbTriplet(accent.main));
        body.style.setProperty("--wz-accent-deep-rgb", hexToRgbTriplet(accent.deep));
        body.style.setProperty("--wz-accent-ink", accent.ink);
        body.setAttribute(ATTR, "on");
        var bg = ensureBg();
        var desc = bgDescriptor();
        if (desc && desc.media === "video" && desc.src) {
          bg.style.backgroundImage = desc.poster
            ? 'url("' + desc.poster + '")' : ""; // poster 垫底，视频就绪前不黑屏
          var v = ensureBgVideo(bg);
          if (bgVideoSrc !== desc.src) {
            bgVideoSrc = desc.src;
            if (desc.poster) v.poster = desc.poster;
            v.src = desc.src;
            try { v.load(); } catch (e) { /* ignore */ }
          }
          playBgVideo();
        } else {
          stopBgVideo();
          if (desc && desc.src) bg.style.backgroundImage = 'url("' + desc.src + '")';
        }
        // 压暗用 brightness、模糊滑杆作用于背景层；模糊时略放大防边缘露白。
        // 浅色主题自动减轻压暗，避免壁纸发灰。
        var dimEff = body.hasAttribute("data-ds-dark-theme")
          ? settings.dim : settings.dim * 0.4;
        bg.style.filter =
          "brightness(" + (1 - dimEff).toFixed(3) + ") blur(" +
          settings.blur + "px) saturate(1.05)";
        bg.style.transform = settings.blur > 0 ? "scale(1.06)" : "";
        // 第三层：粒子 / 立绘 / 品牌与标题插槽
        if (settings.particles) ensureParticles(); else stopParticles(true);
        if (settings.portrait) ensurePortrait(); else removePortrait();
        if (settings.components) ensureTape(); else removeTape();
        if (settings.pendant) ensurePendant(); else removePendant();
        syncSlots();
        startObserver();
      } catch (e) {
        /* fail-open：皮肤出问题也不能拖垮界面 */
      }
    }

    function teardown() {
      try {
        stopBgVideo();
        stopParticles(true);
        removePortrait();
        removeTape();
        removePendant();
        if (domObserver) { domObserver.disconnect(); domObserver = null; }
        slotDisposers.forEach(function (fn) { try { fn(); } catch (e) { /* ignore */ } });
        slotDisposers = [];
        slotsRegistered = false;
        document.removeEventListener("visibilitychange", onVisibilityChange);
        if (document.body) {
          document.body.removeAttribute(ATTR);
          document.body.removeAttribute(COMP_ATTR);
        }
        var bg = document.getElementById(BG_ID);
        if (bg) bg.remove();
        var tag = document.getElementById(STYLE_ID);
        if (tag) tag.remove();
      } catch (e) { /* ignore */ }
    }


    // ---------- 第三层：印刷网点粒子 ----------
    // canvas 固定层 pointer-events:none；小方点像印刷网点，粒子数封顶、DPR 封顶 1.5、
    // 页面隐藏暂停、prefers-reduced-motion 只画一帧静帧。
    var particleCanvas = null;
    var particleCtx = null;
    var particleRaf = 0;
    var particleParts = [];
    var particleLast = 0;

    function particleColors() {
      var a = ACCENTS[settings.accent] || ACCENTS.gold;
      return [a.main, a.soft, "#f4f1e8", "#35c4ff"];
    }

    function seedParticles(w, hgt) {
      var count = Math.max(18, Math.min(52, Math.round((w * hgt) / 30000)));
      var colors = particleColors();
      particleParts = [];
      for (var i = 0; i < count; i++) {
        particleParts.push({
          x: Math.random() * w,
          y: Math.random() * hgt,
          r: 0.9 + Math.random() * 2.3,
          vy: -(4 + Math.random() * 11), // 缓慢上升 px/s
          sway: 6 + Math.random() * 16,
          phase: Math.random() * Math.PI * 2,
          tw: 0.5 + Math.random() * 1.4,
          color: colors[i % colors.length],
        });
      }
    }

    function drawParticles(now, dt) {
      if (!particleCtx || !particleCanvas) return;
      var w = particleCanvas.width;
      var hgt = particleCanvas.height;
      particleCtx.clearRect(0, 0, w, hgt);
      var t = now / 1000;
      for (var i = 0; i < particleParts.length; i++) {
        var pt = particleParts[i];
        if (dt > 0) {
          pt.y += pt.vy * dt;
          pt.phase += dt * 0.7;
          if (pt.y < -6) { pt.y = hgt + 6; pt.x = Math.random() * w; }
        }
        var x = pt.x + Math.sin(pt.phase) * pt.sway * 0.35;
        var alpha = 0.18 + 0.42 * (0.5 + 0.5 * Math.sin(t * pt.tw + pt.phase * 3));
        particleCtx.globalAlpha = alpha;
        particleCtx.fillStyle = pt.color;
        particleCtx.save();
        particleCtx.translate(x, pt.y);
        particleCtx.rotate(pt.phase);
        particleCtx.fillRect(-pt.r, -pt.r, pt.r * 2, pt.r * 2);
        particleCtx.restore();
      }
      particleCtx.globalAlpha = 1;
    }

    function particleLoop(now) {
      particleRaf = 0;
      if (!particleCanvas || document.hidden) return;
      var dt = particleLast ? Math.min(0.05, (now - particleLast) / 1000) : 0.016;
      particleLast = now;
      drawParticles(now, dt);
      particleRaf = requestAnimationFrame(particleLoop);
    }

    function sizeParticles() {
      if (!particleCanvas) return;
      var dpr = Math.min(1.5, window.devicePixelRatio || 1);
      var w = Math.round(window.innerWidth * dpr);
      var hgt = Math.round(window.innerHeight * dpr);
      if (particleCanvas.width !== w || particleCanvas.height !== hgt) {
        particleCanvas.width = w;
        particleCanvas.height = hgt;
        seedParticles(w, hgt);
      }
    }

    function ensureParticles() {
      if (!particleCanvas) {
        particleCanvas = document.createElement("canvas");
        particleCanvas.id = PARTICLES_ID;
        particleCanvas.setAttribute("aria-hidden", "true");
        particleCtx = particleCanvas.getContext("2d");
        window.addEventListener("resize", sizeParticles);
      }
      if (particleCanvas.parentNode !== document.body) document.body.appendChild(particleCanvas);
      sizeParticles();
      if (reducedMotion()) {
        drawParticles(1200, 0); // 静帧一幅，不动画
        return;
      }
      if (!particleRaf && !document.hidden) {
        particleLast = 0;
        particleRaf = requestAnimationFrame(particleLoop);
      }
    }

    function stopParticles(remove) {
      if (particleRaf) cancelAnimationFrame(particleRaf);
      particleRaf = 0;
      if (remove && particleCanvas) {
        window.removeEventListener("resize", sizeParticles);
        particleCanvas.remove();
        particleCanvas = null;
        particleCtx = null;
        particleParts = [];
      }
    }

    // ---------- 第三层：右下角立绘卡 ----------
    // 官方壁纸 wp05 裁切（已在 NOTICE 署名），挂牌造型：纸白粗边 + 警示色底签 + 挂孔，轻摆；
    // 点击收起为方签、再点展开；窄屏（≤900px）CSS 直接隐藏，不挡输入框。
    var portraitEl = null;
    var portraitCollapsed = false;
    var PORTRAIT_KEY = "dsh-skin-wanzhou:portrait";
    var portraitBox = null; // {x,y,w} 左上角+宽（高按 4:3），null=默认右下
    try { portraitBox = JSON.parse(localStorage.getItem(PORTRAIT_KEY) || "null"); } catch (e) { portraitBox = null; }

    function applyPortraitBox() {
      if (!portraitEl || portraitCollapsed) return;
      if (portraitBox && portraitBox.w) {
        var w = Math.max(72, Math.min(320, portraitBox.w));
        var x = Math.max(0, Math.min(innerWidth - 48, portraitBox.x));
        var y = Math.max(0, Math.min(innerHeight - 48, portraitBox.y));
        portraitEl.style.left = x + "px"; portraitEl.style.top = y + "px";
        portraitEl.style.right = "auto"; portraitEl.style.bottom = "auto";
        portraitEl.style.width = w + "px"; portraitEl.style.height = Math.round(w * 4 / 3) + "px";
      } else {
        portraitEl.style.left = ""; portraitEl.style.top = "";
        portraitEl.style.right = ""; portraitEl.style.bottom = "";
        portraitEl.style.width = ""; portraitEl.style.height = "";
      }
    }
    // 收起态：固定 48px 小挂签，与展开尺寸无关；位置锚在展开卡左上角
    // （portraitBox 保留展开尺寸/位置，展开时原样恢复）。拖动小挂签
    // 更新 portraitBox.x/y，展开锚点随之走。
    function applyCollapsedBox() {
      if (!portraitEl || !portraitCollapsed) return;
      portraitEl.style.width = "48px"; portraitEl.style.height = "48px";
      if (portraitBox && portraitBox.w) {
        var x = Math.max(0, Math.min(innerWidth - 48, portraitBox.x));
        var y = Math.max(0, Math.min(innerHeight - 48, portraitBox.y));
        portraitEl.style.left = x + "px"; portraitEl.style.top = y + "px";
        portraitEl.style.right = "auto"; portraitEl.style.bottom = "auto";
      } else {
        portraitEl.style.left = ""; portraitEl.style.top = "";
        portraitEl.style.right = ""; portraitEl.style.bottom = "";
      }
    }
    function savePortraitBox() {
      try {
        if (portraitBox) localStorage.setItem(PORTRAIT_KEY, JSON.stringify(portraitBox));
        else localStorage.removeItem(PORTRAIT_KEY);
      } catch (e) { /* ignore */ }
    }
    function resetPortraitBox() {
      portraitBox = null; savePortraitBox();
      if (portraitCollapsed) applyCollapsedBox(); else applyPortraitBox();
    }

    function ensurePortrait() {
      if (!portraitEl) {
        portraitEl = document.createElement("div");
        portraitEl.id = PORTRAIT_ID;
        portraitEl.setAttribute("role", "button");
        portraitEl.setAttribute("aria-label", "挽昼立绘，点击收起/展开");
        portraitEl.title = "挽昼 · 点击收起";
        var img = document.createElement("img");
        img.className = "wz-portrait-main";
        img.src = portraitPhotoSrc || (ASSET_BASE + "wp05.jpg");
        if (portraitPhotoSrc) img.style.objectPosition = "50% 50%";
        img.alt = "挽昼";
        img.draggable = false;
        portraitEl.appendChild(img);
        // 收起态眼睛挂签：圆角方形插件图标（官方双眼原图裁切）
        var eye = document.createElement("img");
        eye.className = "wz-portrait-eye";
        eye.src = ASSET_BASE + "icon.png";
        eye.alt = "挽昼异色瞳，点击展开立绘";
        eye.draggable = false;
        portraitEl.appendChild(eye);
        var handle = document.createElement("div");
        handle.className = "wz-portrait-handle";
        handle.title = "拖动改大小";
        portraitEl.appendChild(handle);
        // 拖动移位 + 手柄缩放 + 双指捏合；移动<5px 视为点击收起/展开
        var ptrs = new Map(), drag = null, pinch = null, moved = false;
        function curBox() {
          var r = portraitEl.getBoundingClientRect();
          return { x: r.left, y: r.top, w: r.width };
        }
        portraitEl.addEventListener("pointerdown", function (e) {
          portraitEl.setPointerCapture(e.pointerId);
          ptrs.set(e.pointerId, { x: e.clientX, y: e.clientY });
          moved = false;
          if (ptrs.size === 2 && !portraitCollapsed) {
            var p = [...ptrs.values()];
            pinch = { d: Math.hypot(p[0].x - p[1].x, p[0].y - p[1].y), box: curBox() };
            drag = null;
          } else if (ptrs.size === 1) {
            drag = { sx: e.clientX, sy: e.clientY, box: curBox(),
              resize: e.target === handle && !portraitCollapsed };
          }
          e.preventDefault();
        });
        portraitEl.addEventListener("pointermove", function (e) {
          if (!ptrs.has(e.pointerId)) return;
          ptrs.set(e.pointerId, { x: e.clientX, y: e.clientY });
          if (pinch && ptrs.size === 2) {
            var p = [...ptrs.values()];
            var d = Math.hypot(p[0].x - p[1].x, p[0].y - p[1].y);
            var w = Math.max(72, Math.min(320, pinch.box.w * d / Math.max(1, pinch.d)));
            portraitBox = { x: pinch.box.x, y: pinch.box.y, w: Math.round(w) };
            moved = true; applyPortraitBox(); return;
          }
          if (!drag) return;
          var dx = e.clientX - drag.sx, dy = e.clientY - drag.sy;
          if (Math.abs(dx) + Math.abs(dy) < 5) return;
          moved = true;
          if (drag.resize) {
            portraitBox = { x: drag.box.x, y: drag.box.y,
              w: Math.round(Math.max(72, Math.min(320, drag.box.w + dx))) };
          } else {
            portraitBox = { x: Math.round(drag.box.x + dx), y: Math.round(drag.box.y + dy),
              w: portraitCollapsed ? ((portraitBox && portraitBox.w) || 126) : Math.round(drag.box.w) };
            if (portraitCollapsed) { // 收起态只移位（48px 不变），展开锚点随挂签
              portraitBox.x = Math.max(0, Math.min(innerWidth - 48, portraitBox.x));
              portraitBox.y = Math.max(0, Math.min(innerHeight - 48, portraitBox.y));
              applyCollapsedBox();
              return;
            }
          }
          applyPortraitBox();
        });
        function endPtr(e) {
          ptrs.delete(e.pointerId);
          if (ptrs.size < 2) pinch = null;
          if (ptrs.size === 0) {
            if (moved) { savePortraitBox(); }
            else {
              portraitCollapsed = !portraitCollapsed;
              portraitEl.classList.toggle("wz-collapsed", portraitCollapsed);
              portraitEl.title = portraitCollapsed ? "挽昼 · 点击展开" : "挽昼 · 点击收起";
              if (portraitCollapsed) applyCollapsedBox(); else applyPortraitBox();
            }
            drag = null; moved = false;
          }
        }
        portraitEl.addEventListener("pointerup", endPtr);
        portraitEl.addEventListener("pointercancel", endPtr);
        // 窗口缩放：贴右/下边的立绘跟边缘走，缩小再放大回到原位
        var lastW = innerWidth, lastH = innerHeight;
        window.addEventListener("resize", function () {
          if (portraitBox) {
            if (portraitBox.x + portraitBox.w > lastW - 120)
              portraitBox.x += innerWidth - lastW;
            if (portraitBox.y + portraitBox.w * 4 / 3 > lastH - 120)
              portraitBox.y += innerHeight - lastH;
          }
          lastW = innerWidth; lastH = innerHeight;
          if (portraitCollapsed) applyCollapsedBox(); else applyPortraitBox();
        });
      }
      portraitEl.classList.toggle("wz-collapsed", portraitCollapsed);
      if (portraitCollapsed) applyCollapsedBox(); else applyPortraitBox();
      if (portraitEl.parentNode !== document.body) document.body.appendChild(portraitEl);
    }

    function removePortrait() {
      if (portraitEl) { portraitEl.remove(); portraitEl = null; }
    }


    // ---------- 警示带：真·黑黄条纹宽带 + DIY 绘制 ----------
    // 条纹是印在带子上的：分界线与带边直线的夹角恒定 45°、沿带长每色
    // 30px，在带子本地坐标（u=沿带弧长，v=横向）里生成条纹多边形再
    // 裁进带面，带子转到任何方向条纹都跟着转——不能用屏幕固定的
    // pattern，否则不同朝向的带子夹角各不相同、看着别扭。随意笔刷先
    // 曲线平滑（Chaikin），条纹沿路径弧长跟随弯曲。带面是 SVG 矢量
    // 多边形，边缘始终是平滑直线，任意缩放无锯齿。笔画模型
    // {mode:"free"|"line", width, points} 坐标为侧边栏预设（280×640）
    // 单位，存 localStorage，实时同步到真实侧边栏（SVG slice 裁切，
    // 折叠态自动裁中心）。黑黄固定，不随强调色。
    var TAPE_KEY = "dsh-skin-wanzhou:tape";
    var TAPE_W = 280;
    var TAPE_H = 640;
    var TAPE_STRIPE_ANGLE = 45; // 条纹分界线与带边的固定夹角（度）
    var TAPE_STRIPE_SEG = 30; // 沿带长每种颜色的长度（预设单位）
    var TAPE_STRIPE_COT = 1 / Math.tan(TAPE_STRIPE_ANGLE * Math.PI / 180);
    var DEFAULT_TAPE = [
      { mode: "line", width: 34, points: [[-40, 78], [320, 192]] },
      { mode: "line", width: 30, points: [[320, 138], [-40, 306]] },
      { mode: "line", width: 26, points: [[232, -40], [148, 680]] },
      { mode: "line", width: 32, points: [[-40, 528], [320, 428]] },
      { mode: "line", width: 24, points: [[36, 680], [306, 348]] },
    ];
    var tapeStrokes = loadTape();
    var tapeListeners = [];
    var tapeEl = null;
    var tapeMarkupCache = "";

    function sanitizeTape(raw) {
      if (!Array.isArray(raw)) return null;
      var out = [];
      raw.slice(0, 80).forEach(function (st) {
        if (!st || !Array.isArray(st.points) || st.points.length < 2) return;
        var pts = st.points.slice(0, 500).map(function (p) {
          if (!Array.isArray(p)) return null;
          var x = Number(p[0]), y = Number(p[1]);
          if (!isFinite(x) || !isFinite(y)) return null;
          return [Math.min(460, Math.max(-180, x)), Math.min(820, Math.max(-180, y))];
        }).filter(Boolean);
        if (pts.length < 2) return;
        out.push({
          mode: st.mode === "line" ? "line" : "free",
          width: clampNum(st.width, 8, 72, 30),
          points: pts,
        });
      });
      return out;
    }

    function loadTape() {
      try {
        var parsed = sanitizeTape(JSON.parse(localStorage.getItem(TAPE_KEY) || "null"));
        if (parsed) return parsed;
      } catch (e) { /* 回落默认预设 */ }
      return JSON.parse(JSON.stringify(DEFAULT_TAPE));
    }

    function setTapeStrokes(next) {
      var clean = sanitizeTape(next);
      tapeStrokes = clean || JSON.parse(JSON.stringify(DEFAULT_TAPE));
      try { localStorage.setItem(TAPE_KEY, JSON.stringify(tapeStrokes)); } catch (e) { /* ignore */ }
      tapeMarkupCache = "";
      ensureTape();
      tapeListeners.slice().forEach(function (fn) {
        try { fn(tapeStrokes); } catch (e) { /* ignore */ }
      });
    }

    // 随意笔刷曲线平滑：Chaikin 切角两轮，边缘顺滑不阶梯
    function tapeSmoothPoints(points, mode) {
      var pts = points;
      if (mode === "line" || pts.length < 3) return pts;
      for (var iter = 0; iter < 2; iter++) {
        var next = [pts[0]];
        for (var i = 0; i < pts.length - 1; i++) {
          var a = pts[i], b = pts[i + 1];
          next.push([a[0] * 0.75 + b[0] * 0.25, a[1] * 0.75 + b[1] * 0.25]);
          next.push([a[0] * 0.25 + b[0] * 0.75, a[1] * 0.25 + b[1] * 0.75]);
        }
        next.push(pts[pts.length - 1]);
        pts = next;
      }
      return pts;
    }

    // 笔画 → 带子坐标系：中心线弧长参数化 + 每点切向。
    // 本地坐标 (u, v)：u 沿带长（弧长），v 横向（-half..half）。
    function tapeFrame(stroke) {
      var pts = tapeSmoothPoints(stroke.points, stroke.mode);
      var tangents = [], cum = [0];
      for (var i = 0; i < pts.length; i++) {
        var prev = pts[Math.max(0, i - 1)];
        var next = pts[Math.min(pts.length - 1, i + 1)];
        var dx = next[0] - prev[0], dy = next[1] - prev[1];
        var len = Math.hypot(dx, dy);
        if (len < 1e-6) {
          tangents.push(tangents.length ? tangents[tangents.length - 1] : [1, 0]);
        } else {
          tangents.push([dx / len, dy / len]);
        }
        if (i > 0) {
          cum.push(cum[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
        }
      }
      return {
        pts: pts, tangents: tangents, cum: cum,
        total: cum[cum.length - 1], half: stroke.width / 2,
      };
    }

    // 弧长 s 处的中心点 + 切向；超出两端沿端部方向直延（条纹裁切用）
    function tapeFrameAt(frame, s) {
      var pts = frame.pts, tan = frame.tangents, cum = frame.cum;
      if (s <= 0) {
        return { x: pts[0][0] + tan[0][0] * s, y: pts[0][1] + tan[0][1] * s, tx: tan[0][0], ty: tan[0][1] };
      }
      if (s >= frame.total) {
        var last = pts.length - 1, d = s - frame.total;
        return {
          x: pts[last][0] + tan[last][0] * d, y: pts[last][1] + tan[last][1] * d,
          tx: tan[last][0], ty: tan[last][1],
        };
      }
      var lo = 0, hi = cum.length - 1;
      while (lo < hi - 1) {
        var mid = (lo + hi) >> 1;
        if (cum[mid] <= s) lo = mid; else hi = mid;
      }
      var segLen = cum[lo + 1] - cum[lo] || 1;
      var f = (s - cum[lo]) / segLen;
      var tx = tan[lo][0] + (tan[lo + 1][0] - tan[lo][0]) * f;
      var ty = tan[lo][1] + (tan[lo + 1][1] - tan[lo][1]) * f;
      var tl = Math.hypot(tx, ty) || 1;
      return {
        x: pts[lo][0] + (pts[lo + 1][0] - pts[lo][0]) * f,
        y: pts[lo][1] + (pts[lo + 1][1] - pts[lo][1]) * f,
        tx: tx / tl, ty: ty / tl,
      };
    }

    // 本地坐标 (u, v) → 预设坐标
    function tapeLocalPoint(frame, u, v) {
      var at = tapeFrameAt(frame, u);
      return [at.x - at.ty * v, at.y + at.tx * v];
    }

    function tapeFmt(p) { return p[0].toFixed(1) + "," + p[1].toFixed(1); }

    // 带面多边形（左右偏移法线，端头平切如剪下的胶带）
    function tapeBandPoints(frame) {
      var left = [], right = [];
      for (var i = 0; i < frame.pts.length; i++) {
        var t = frame.tangents[i];
        left.push(tapeFmt([frame.pts[i][0] - t[1] * frame.half, frame.pts[i][1] + t[0] * frame.half]));
        right.push(tapeFmt([frame.pts[i][0] + t[1] * frame.half, frame.pts[i][1] - t[0] * frame.half]));
      }
      return left.concat(right.reverse()).join(" ");
    }

    // 一条警示带：黄底带面 + 本地坐标生成的黑条纹（裁进带面）+ 描边。
    // 条纹分界线在本地坐标里是 u - v·cot(45°) = k·30 的直线族，与带边
    // （v=±half 的直线）夹角恒为 45°，沿带边每色恰好 30，与带子朝向
    // 无关；随意笔刷弯曲时分界线随弧长坐标一起弯，如印在带子上。
    function tapeStrokeMarkup(stroke, clipId) {
      var frame = tapeFrame(stroke);
      if (frame.total < 2) return "";
      var band = tapeBandPoints(frame);
      var steps = stroke.mode === "line" ? 1 : 6;
      function boundary(k) {
        var out = [];
        for (var j = 0; j <= steps; j++) {
          var v = -frame.half + stroke.width * j / steps;
          out.push(tapeFmt(tapeLocalPoint(frame, k * TAPE_STRIPE_SEG + v * TAPE_STRIPE_COT, v)));
        }
        return out;
      }
      var black = "";
      var kMin = Math.floor(-frame.half * TAPE_STRIPE_COT / TAPE_STRIPE_SEG);
      var kMax = Math.ceil((frame.total + frame.half * TAPE_STRIPE_COT) / TAPE_STRIPE_SEG);
      for (var k = kMin; k <= kMax; k++) {
        if (k % 2 === 0) continue; // 偶数段是黄底，只画黑段
        black += '<polygon data-wz-tape-stripe="black" points="' +
          boundary(k).concat(boundary(k + 1).reverse()).join(" ") + '" fill="#0b0b0d"/>';
      }
      return '<g style="filter:drop-shadow(0 3px 2px rgba(0,0,0,.45))">' +
        '<defs><clipPath id="' + clipId + '"><polygon points="' + band + '"/></clipPath></defs>' +
        '<polygon data-wz-tape-band="1" points="' + band + '" fill="#ffd60a"/>' +
        '<g clip-path="url(#' + clipId + ')">' + black + "</g>" +
        '<polygon points="' + band + '" fill="none" stroke="rgba(0,0,0,.55)" ' +
        'stroke-width="1.6" stroke-linejoin="round"/></g>';
    }

    function tapePolygonsMarkup(strokes, idPrefix) {
      return strokes.map(function (st, i) {
        return tapeStrokeMarkup(st, idPrefix + "-clip-" + i);
      }).join("");
    }

    function tapeSvgMarkup(strokes, suffix) {
      return '<svg viewBox="0 0 ' + TAPE_W + " " + TAPE_H + '" ' +
        'preserveAspectRatio="xMidYMid slice" aria-hidden="true" ' +
        'shape-rendering="geometricPrecision">' +
        tapePolygonsMarkup(strokes, "wz-tape-" + suffix) + "</svg>";
    }

    function findSidebar() {
      return document.querySelector("[data-pane='sidebar']") ||
        document.querySelector("[class*='_sidebarCol']");
    }

    function ensureTape() {
      try {
        if (typeof document === "undefined" || !document.body) return;
        if (!settings.enabled || !settings.components || noSkinParam()) { removeTape(); return; }
        var sidebar = findSidebar();
        if (!sidebar) return;
        if (!tapeEl) {
          tapeEl = document.createElement("div");
          tapeEl.id = TAPE_ID;
          tapeEl.setAttribute("aria-hidden", "true");
        }
        var markup = tapeSvgMarkup(tapeStrokes, "side");
        if (markup !== tapeMarkupCache) {
          tapeEl.innerHTML = markup;
          tapeMarkupCache = markup;
        }
        if (tapeEl.parentNode !== sidebar) sidebar.prepend(tapeEl);
      } catch (e) { /* fail-open */ }
    }

    function removeTape() {
      if (tapeEl) { tapeEl.remove(); tapeEl = null; tapeMarkupCache = ""; }
    }

    function tapeDistToStroke(p, stroke) {
      var pts = stroke.points;
      var best = Infinity;
      for (var i = 0; i < pts.length - 1; i++) {
        var a = pts[i], b = pts[i + 1];
        var dx = b[0] - a[0], dy = b[1] - a[1];
        var len2 = dx * dx + dy * dy || 1;
        var t = Math.min(1, Math.max(0, ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / len2));
        best = Math.min(best, Math.hypot(p[0] - (a[0] + dx * t), p[1] - (a[1] + dy * t)));
      }
      return best;
    }

    // 设置页 DIY 编辑器：侧边栏预设（280×640）上用警示带笔刷绘制，
    // 随意 / 直线两种形式 + 橡皮（删笔画），实时同步真实侧边栏。
    function TapeEditor() {
      var strokesPair = React.useState(tapeStrokes);
      var strokes = strokesPair[0];
      var setStrokes = strokesPair[1];
      var modePair = React.useState("free");
      var mode = modePair[0];
      var setMode = modePair[1];
      var widthPair = React.useState(30);
      var brushWidth = widthPair[0];
      var setBrushWidth = widthPair[1];
      var previewPair = React.useState(null);
      var preview = previewPair[0];
      var setPreview = previewPair[1];
      var historyRef = React.useRef([]);
      var drawingRef = React.useRef(null);
      var boardRef = React.useRef(null);

      React.useEffect(function () {
        setStrokes(tapeStrokes);
        var fn = function (next) { setStrokes(next.slice()); };
        tapeListeners.push(fn);
        return function () {
          tapeListeners = tapeListeners.filter(function (f) { return f !== fn; });
        };
      }, []);

      function pushHistory() {
        historyRef.current.push(JSON.stringify(tapeStrokes));
        if (historyRef.current.length > 40) historyRef.current.shift();
      }

      function posOf(e) {
        var rect = boardRef.current.getBoundingClientRect();
        return [
          (e.clientX - rect.left) / rect.width * TAPE_W,
          (e.clientY - rect.top) / rect.height * TAPE_H,
        ];
      }

      function eraseAt(p) {
        for (var i = tapeStrokes.length - 1; i >= 0; i--) {
          if (tapeDistToStroke(p, tapeStrokes[i]) <= tapeStrokes[i].width / 2 + 6) {
            pushHistory();
            setTapeStrokes(tapeStrokes.filter(function (_, j) { return j !== i; }));
            return;
          }
        }
      }

      function onPointerDown(e) {
        e.preventDefault();
        try { boardRef.current.setPointerCapture(e.pointerId); } catch (err) { /* ignore */ }
        var p = posOf(e);
        if (mode === "erase") { drawingRef.current = { erase: true }; eraseAt(p); return; }
        drawingRef.current = { points: [p] };
        setPreview({ mode: mode, width: brushWidth, points: [p, p] });
      }

      function onPointerMove(e) {
        if (!drawingRef.current) return;
        e.preventDefault();
        var p = posOf(e);
        if (drawingRef.current.erase) { eraseAt(p); return; }
        var pts = drawingRef.current.points;
        if (mode === "line") {
          var start = pts[0];
          var end = p;
          if (e.shiftKey) { // Shift 吸附 15° 角
            var ang = Math.atan2(p[1] - start[1], p[0] - start[0]);
            var snap = Math.round(ang / (Math.PI / 12)) * (Math.PI / 12);
            var dist = Math.hypot(p[0] - start[0], p[1] - start[1]);
            end = [start[0] + Math.cos(snap) * dist, start[1] + Math.sin(snap) * dist];
          }
          drawingRef.current.points = [start, end];
          setPreview({ mode: "line", width: brushWidth, points: [start, end] });
        } else {
          var last = pts[pts.length - 1];
          if (Math.hypot(p[0] - last[0], p[1] - last[1]) >= 3) {
            pts.push(p);
            setPreview({ mode: "free", width: brushWidth, points: pts.slice() });
          }
        }
      }

      function onPointerUp(e) {
        if (!drawingRef.current) return;
        var drawing = drawingRef.current;
        drawingRef.current = null;
        setPreview(null);
        if (drawing.erase) return;
        var pts = drawing.points;
        var total = 0;
        for (var i = 0; i < pts.length - 1; i++) {
          total += Math.hypot(pts[i + 1][0] - pts[i][0], pts[i + 1][1] - pts[i][1]);
        }
        if (pts.length < 2 || total < 8) return; // 太短不算一笔
        pushHistory();
        setTapeStrokes(tapeStrokes.concat([{ mode: mode, width: brushWidth, points: pts }]));
      }

      // 预设底图：侧栏面板 + 占位行（压在警示带之上，模拟真实层级）
      function boardMarkup() {
        var rows = "";
        for (var i = 0; i < 7; i++) {
          var y = 168 + i * 46;
          rows += '<rect x="14" y="' + y + '" width="252" height="34" rx="3" fill="rgba(244,241,232,' +
            (i === 1 ? "0.92" : "0.10") + ')"/>' +
            '<rect x="26" y="' + (y + 12) + '" width="' + (150 - i * 11) + '" height="9" rx="2" fill="' +
            (i === 1 ? "rgba(11,11,13,.75)" : "rgba(244,241,232,.38)") + '"/>';
        }
        var all = preview ? strokes.concat([preview]) : strokes;
        return '<svg viewBox="0 0 ' + TAPE_W + " " + TAPE_H + '" preserveAspectRatio="none" ' +
          'shape-rendering="geometricPrecision" style="display:block;width:100%;height:100%">' +
          '<rect width="' + TAPE_W + '" height="' + TAPE_H + '" fill="#101013"/>' +
          tapePolygonsMarkup(all, "wz-tape-edit") +
          '<rect x="14" y="18" width="40" height="40" rx="9" fill="rgba(244,241,232,.16)"/>' +
          '<rect x="66" y="26" width="86" height="13" rx="2" fill="rgba(244,241,232,.75)"/>' +
          '<rect x="66" y="46" width="58" height="9" rx="2" fill="rgba(244,241,232,.35)"/>' +
          '<rect x="14" y="84" width="252" height="42" fill="#ffd60a"/>' +
          '<rect x="86" y="99" width="108" height="12" rx="2" fill="rgba(11,11,13,.8)"/>' +
          rows +
          '<rect x="14" y="584" width="252" height="40" rx="3" fill="rgba(244,241,232,.10)"/>' +
          '<rect x="26" y="599" width="120" height="10" rx="2" fill="rgba(244,241,232,.38)"/>' +
          "</svg>";
      }

      var toolBtn = function (key, label) {
        var active = mode === key;
        return h("button", {
          key: key,
          onClick: function () { setMode(key); },
          "aria-pressed": active,
          style: {
            padding: "6px 14px", borderRadius: 2, cursor: "pointer",
            fontSize: 12.5, fontFamily: "inherit", fontWeight: active ? 800 : 400,
            color: active ? "#0b0b0d" : "var(--dsw-alias-label-primary,#111114)",
            background: active ? "#ffd60a" : "var(--dsw-specific-menu,#fff)",
            border: "2px solid #0b0b0d",
            boxShadow: active ? "3px 3px 0 #000" : "none",
          },
        }, label);
      };
      var actBtn = function (label, onClick) {
        return h("button", {
          key: label,
          onClick: onClick,
          style: {
            padding: "6px 12px", borderRadius: 2, cursor: "pointer",
            fontSize: 12.5, fontFamily: "inherit",
            color: "var(--dsw-alias-label-primary,#111114)",
            background: "var(--dsw-specific-menu,#fff)",
            border: "1px solid var(--dsw-alias-border-l2,rgba(0,0,0,.15))",
          },
        }, label);
      };

      return h("div", {
        style: {
          padding: "12px 0",
          borderBottom: "1px solid var(--dsw-alias-border-l1,rgba(0,0,0,.08))",
        },
      },
        h("div", { style: labelStyle }, "警示带 DIY"),
        h("div", { style: descStyle },
          "在侧边栏预设上用黑黄条纹警示带笔刷自己画，实时同步到左侧边栏（需开启组件美化）。随意 = 自由拖画，直线 = 拖出一条直带（按住 Shift 吸附角度），橡皮点掉整条带。"),
        h("div", {
          style: { display: "flex", gap: 16, marginTop: 12, flexWrap: "wrap", alignItems: "flex-start" },
        },
          h("div", {
            ref: boardRef,
            role: "application",
            "aria-label": "警示带绘制区，侧边栏预设",
            onPointerDown: onPointerDown,
            onPointerMove: onPointerMove,
            onPointerUp: onPointerUp,
            onPointerCancel: onPointerUp,
            dangerouslySetInnerHTML: { __html: boardMarkup() },
            style: {
              width: "min(280px,100%)", aspectRatio: "280 / 640", flex: "none",
              border: "2px solid #0b0b0d", boxShadow: "6px 6px 0 rgb(0 0 0 / .55)",
              clipPath: "polygon(0 0,calc(100% - 20px) 0,100% 20px,100% 100%,20px 100%,0 calc(100% - 20px))",
              cursor: mode === "erase" ? "pointer" : "crosshair",
              touchAction: "none", userSelect: "none", WebkitUserSelect: "none",
              background: "#101013",
            },
          }),
          h("div", { style: { flex: "1 1 220px", minWidth: 200, display: "flex", flexDirection: "column", gap: 12 } },
            h("div", { style: { display: "flex", gap: 8, flexWrap: "wrap" } },
              toolBtn("free", "随意"), toolBtn("line", "直线"), toolBtn("erase", "橡皮")),
            h("label", { style: { display: "flex", alignItems: "center", gap: 8, fontSize: 12.5 } },
              "带宽",
              h("input", {
                type: "range", min: 14, max: 56, step: 1, value: brushWidth,
                "aria-label": "警示带宽度",
                onChange: function (e) { setBrushWidth(Number(e.target.value)); },
                style: { flex: 1, accentColor: "#ffd60a" },
              }),
              h("span", { style: { minWidth: 34, textAlign: "right" } }, brushWidth + "px")),
            h("div", { style: { display: "flex", gap: 8, flexWrap: "wrap" } },
              actBtn("撤销", function () {
                var prev = historyRef.current.pop();
                if (prev) setTapeStrokes(JSON.parse(prev));
              }),
              actBtn("清空", function () {
                if (!tapeStrokes.length) return;
                pushHistory();
                setTapeStrokes([]);
              }),
              actBtn("恢复默认预设", function () {
                pushHistory();
                setTapeStrokes(DEFAULT_TAPE);
              })),
            h("div", { style: descStyle },
              "当前 " + strokes.length + " 条警示带，保存在本机浏览器。画的时候手指/鼠标都行，画布不会跟着页面滚动。"))));
    }

    // ---------- 第三层：品牌 / 首页标题插槽 ----------
    // single 槽最低 priority 胜出：以 -100 影子官方品牌（priority 0），
    // 关皮肤/关组件美化时 dispose，官方品牌自动回来。注册失败静默跳过。
    var slotsApi = null;
    var slotDisposers = [];
    var slotsRegistered = false;
    var slotErrors = [];

    function BrandMark(props) {
      var size = Math.round(((props && props.size) || 24) * 1.4);
      // 品牌标志 = 插件图标：官方壁纸 wp06 双眼原图裁切（右眼金黄、左眼蓝青，
      // 原像素未改动，仅裁切缩放；版权见 NOTICE），圆角方形（22% 圆角）。
      return h("img", {
        src: ASSET_BASE + "icon.png",
        alt: "挽昼异色瞳",
        draggable: false,
        style: {
          width: size, height: size, flex: "none", display: "block",
          objectFit: "cover", borderRadius: "22%",
          filter: "drop-shadow(2px 2px 0 rgb(0 0 0 / .55))",
        },
      });
    }

    function BrandName() {
      return h("span", {
        style: { display: "inline-flex", alignItems: "center", gap: 7, whiteSpace: "nowrap" },
      },
        h("span", { className: "wz-brand-name" }, "挽昼"),
        h("span", { className: "wz-brand-tag" }, "SUNBRINGER"));
    }

    function HeroHeadline(props) {
      return h("span", { className: "wz-hero-headline" },
        "若黎明不至，我们便踏碎长夜");
    }

    function syncSlots() {
      var want = settings.enabled && settings.components && !noSkinParam();
      if (!slotsApi) return;
      if (want && !slotsRegistered) {
        slotsRegistered = true;
        slotErrors = [];
        var defs = [
          ["sidebar.brand.mark", { name: "sidebar.brand.mark", priority: -100 }, BrandMark],
          ["sidebar.brand.name", { name: "sidebar.brand.name", priority: -100 }, BrandName],
          ["conversation.hero.headline",
            { name: "conversation.hero.headline", id: PLUGIN_ID, priority: -100 }, HeroHeadline],
        ];
        defs.forEach(function (def) {
          try {
            var dispose = slotsApi.inject(def[0], function () {
              return slotsApi.register(def[1], def[2]);
            });
            if (typeof dispose === "function") slotDisposers.push(dispose);
          } catch (e) {
            slotErrors.push(def[0] + ": " + (e && e.message ? e.message : String(e)));
          }
        });
      } else if (!want && slotsRegistered) {
        slotsRegistered = false;
        slotDisposers.forEach(function (fn) { try { fn(); } catch (e) { /* ignore */ } });
        slotDisposers = [];
      }
    }

    // ---------- DOM 保活：React 重渲染刷掉自有节点时补回 ----------
    var domObserver = null;
    var observerTimer = 0;

    function startObserver() {
      if (domObserver || typeof MutationObserver === "undefined") return;
      domObserver = new MutationObserver(function (records) {
        var themeChanged = records.some(function (r) { return r.type === "attributes"; });
        if (observerTimer) return;
        observerTimer = setTimeout(function () {
          observerTimer = 0;
          try {
            if (!settings.enabled || noSkinParam() || !document.body) return;
            if (themeChanged || !document.getElementById(BG_ID) ||
                (settings.particles && !document.getElementById(PARTICLES_ID)) ||
                (settings.portrait && !document.getElementById(PORTRAIT_ID)) ||
                (settings.components && !document.getElementById(TAPE_ID)) ||
                (settings.pendant && !document.getElementById(PENDANT_ID))) {
              applySkin();
            }
          } catch (e) { /* ignore */ }
        }, 350);
      });
      domObserver.observe(document.body, {
        childList: true, subtree: true, attributes: true, attributeFilter: ["data-ds-dark-theme"],
      });
    }

    // ---------- 第三层：闪光三重奏互动挂件 ----------
    // 官方 3.4 累充导览套件「闪光三重奏」：静止时只有星形挂坠黑绳垂在
    // 右边缘摆动；拉动挂坠看板跟随探出、三只挽昼看着你；松手弹簧跳出
    // 并 wink，余额窗口占满整个菜单区（本轮对话花费估算 + DeepSeek
    // 剩余余额）。拖看板移位、右下角手柄/双指捏合改大小（50%–150%），
    // 位置大小存 localStorage。素材为用户提供的高清处理图（NOTICE 署名）。
    var PENDANT_KEY = "dsh-skin-wanzhou:pendant";
    var API_PREFIX = "/api/dsh-skin-wanzhou";
    var PENDANT_BW = 286, PENDANT_BH = 357;
    var pendantRoot = null, pendantEls = null, pendantRaf = 0;
    var pendantState = null; // {mode,p,cx,cy,rot,wink,drag,anim,pos,scale,ptrs,pinch}
    var balanceInfo = null; // host /balance payload
    var balanceFetching = false;
    var usageInfo = { lastCost: null, sessionCost: null, lastTokens: 0, model: "" };
    var usageDigest = "";
    var balanceTimer = 0;

    // DeepSeek 官方牌价（元/百万 token，高峰=工作日 09-12/14-18 北京时间，
    // 低谷半价；节假日未建模），与 dsh-whale-danmaku 同一口径，金额为估算。
    var PRICING = {
      flash: { peak: { hit: 0.04, miss: 2, out: 8 }, off: { hit: 0.02, miss: 1, out: 4 } },
      pro: { peak: { hit: 0.3, miss: 9, out: 27 }, off: { hit: 0.15, miss: 4.5, out: 13.5 } },
    };
    function isPeakTime(date) {
      var d = date && typeof date.getTime === "function" ? date : new Date();
      var bj = new Date(d.getTime() + (8 * 60 + d.getTimezoneOffset()) * 60000);
      var day = bj.getDay();
      if (day === 0 || day === 6) return false;
      var hh = bj.getHours();
      return (hh >= 9 && hh < 12) || (hh >= 14 && hh < 18);
    }
    function costForUsage(usage, model, date) {
      if (!usage) return 0;
      var rate = PRICING[/pro/i.test(String(model || "")) ? "pro" : "flash"]
        [isPeakTime(date) ? "peak" : "off"];
      return ((Number(usage.uncachedInputTokens) || 0) * rate.miss +
        (Number(usage.cacheReadTokens) || 0) * rate.hit +
        (Number(usage.outputTokens) || 0) * rate.out) / 1e6;
    }
    function fmtYuan(n) {
      var v = Number(n) || 0;
      return v !== 0 && Math.abs(v) < 0.01 ? v.toFixed(4) : v.toFixed(2);
    }

    function pendantClamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
    function pendantEffScale() {
      if (!pendantState) return 1;
      // 窄屏封顶：看板不宽于屏宽 84%，挂坠仍可抓
      var cap = Math.max(0.42, (window.innerWidth * 0.84) / PENDANT_BW);
      return Math.min(pendantState.scale, cap);
    }
    function pendantDefPos() {
      return [window.innerWidth - 14 - PENDANT_BW, 28];
    }
    function loadPendantState() {
      var pos = pendantDefPos(), scale = 1;
      try {
        var s = JSON.parse(localStorage.getItem(PENDANT_KEY) || "null");
        if (s && isFinite(s.s)) scale = pendantClamp(s.s, 0.5, 1.5);
        // 位置按右边缘相对距离存（rx）：窗口缩小再放大能回到原来贴边处
        if (s && isFinite(s.rx) && isFinite(s.y))
          pos = [window.innerWidth - s.rx - PENDANT_BW * scale, s.y];
        else if (s && isFinite(s.x) && isFinite(s.y)) pos = [s.x, s.y];
      } catch (e) { /* 默认位置 */ }
      return { mode: "rest", p: 0, cx: 0, cy: 0, rot: 0, wink: 0,
        drag: null, anim: null, pos: pos, scale: scale,
        lastW: window.innerWidth, lastH: window.innerHeight,
        ptrs: new Map(), pinch: null, winkTimer: 0 };
    }
    function savePendantState() {
      if (!pendantState) return;
      try {
        localStorage.setItem(PENDANT_KEY, JSON.stringify({
          x: Math.round(pendantState.pos[0]),
          rx: Math.round(window.innerWidth - pendantState.pos[0] -
            PENDANT_BW * pendantEffScale()),
          y: Math.round(pendantState.pos[1]),
          s: +pendantState.scale.toFixed(3),
        }));
      } catch (e) { /* ignore */ }
    }
    function clampPendantPos() {
      var st = pendantState, s = pendantEffScale();
      // 看板完整入屏（窄屏 effScale 已封顶宽度），拖不出屏外
      var maxX = Math.max(0, window.innerWidth - PENDANT_BW * s - 8);
      var maxY = Math.max(-40, window.innerHeight - PENDANT_BH * s - 8);
      st.pos[0] = pendantClamp(st.pos[0], -PENDANT_BW * s + 70, maxX);
      st.pos[1] = pendantClamp(st.pos[1], -40, maxY);
    }
    function pendantRestC() {
      var s = pendantEffScale();
      return [window.innerWidth - 54 * s, pendantState.pos[1] + 272 * s];
    }
    function pendantPopC() {
      var s = pendantEffScale();
      return [pendantState.pos[0] + 2 * s, pendantState.pos[1] + 275 * s];
    }

    function renderPendant() {
      if (!pendantEls || !pendantState) return;
      var st = pendantState, els = pendantEls, s = pendantEffScale();
      var slide = (1 - st.p) * ((window.innerWidth - st.pos[0]) + 30);
      els.widget.style.transform =
        "translate(" + (st.pos[0] + slide) + "px," + st.pos[1] + "px) scale(" + s + ")";
      els.widget.classList.toggle("wz-popped", st.p > 0.95);
      els.wink.style.opacity = st.wink;
      els.charm.style.width = (74 * s) + "px";
      els.charm.style.left = (st.cx - 37 * s) + "px";
      els.charm.style.top = (st.cy - 40 * s) + "px";
      els.charm.style.transform = "rotate(" + st.rot + "deg)";
      els.handle.style.display = st.p > 0.95 ? "block" : "none";
      els.handle.style.left = (st.pos[0] + PENDANT_BW * s - 30) + "px";
      els.handle.style.top = (st.pos[1] + PENDANT_BH * s - 30) + "px";
      var ax = st.pos[0] + 18 * s + slide, ay = st.pos[1] + 148 * s;
      var a = st.rot * Math.PI / 180, ox = 9 * s, oy = -34 * s;
      var rx = st.cx + ox * Math.cos(a) - oy * Math.sin(a);
      var ry = st.cy + ox * Math.sin(a) + oy * Math.cos(a);
      var dx = rx - ax, dy = ry - ay, dist = Math.hypot(dx, dy) || 1, L = 172 * s;
      var slack = Math.sqrt(Math.max(L * L - dist * dist, 0));
      var sag = Math.min(slack * 0.34, 34 * s);
      var px = -dy / dist, py = dx / dist;
      if (px > 0) { px = -px; py = -py; }
      var mx = (ax + rx) / 2 + px * sag * 0.9;
      var my = (ay + ry) / 2 + Math.abs(py) * sag * 0.35 + sag * 0.75;
      var d = "M " + ax.toFixed(1) + " " + ay.toFixed(1) +
        " Q " + mx.toFixed(1) + " " + my.toFixed(1) +
        " " + rx.toFixed(1) + " " + ry.toFixed(1);
      els.cords.forEach(function (el) { el.setAttribute("d", d); });
      els.anchorRing.setAttribute("cx", ax); els.anchorRing.setAttribute("cy", ay);
      els.anchorKnot.setAttribute("cx", ax); els.anchorKnot.setAttribute("cy", ay);
      els.charmKnot.setAttribute("cx", rx); els.charmKnot.setAttribute("cy", ry);
    }

    function pendantFrame(now) {
      pendantRaf = 0;
      if (!pendantRoot || document.hidden) return;
      var st = pendantState, t = now / 1000;
      if (st.mode === "rest") {
        var rc = pendantRestC();
        st.cx = rc[0] + Math.sin(t * 1.7) * 7;
        st.cy = rc[1] + Math.cos(t * 1.7) * 3;
        st.rot = Math.sin(t * 1.7) * 5;
      }
      if (st.mode === "popped" && !st.drag && !st.pinch) {
        var pc = pendantPopC();
        var sway = Math.sin(t * 1.9) * 3.5 * pendantEffScale();
        st.cx = pc[0] + sway; st.cy = pc[1]; st.rot = sway * 1.4;
      }
      if (st.anim) {
        var u = pendantClamp((now - st.anim.s) / st.anim.d, 0, 1);
        st.anim.f(u);
        if (u >= 1) { var done = st.anim.done; st.anim = null; if (done) done(); }
      }
      renderPendant();
      pendantRaf = requestAnimationFrame(pendantFrame);
    }
    function startPendantLoop() {
      if (!pendantRaf && pendantRoot && !document.hidden)
        pendantRaf = requestAnimationFrame(pendantFrame);
    }

    function pendantEaseOut(t) { return 1 - Math.pow(1 - t, 3); }
    function pendantSpring(t) {
      var c = 1.9;
      return 1 + (c + 1) * Math.pow(t - 1, 3) + c * Math.pow(t - 1, 2);
    }
    function pendantPopOut() {
      var st = pendantState;
      st.mode = "anim";
      var p0 = st.p, cx0 = st.cx, cy0 = st.cy;
      st.anim = { s: performance.now(), d: 620, f: function (u) {
        st.p = p0 + (1 - p0) * pendantSpring(u);
        var e = pendantEaseOut(u), pc = pendantPopC();
        st.cx = cx0 + (pc[0] - cx0) * e;
        st.cy = cy0 + (pc[1] - cy0) * e;
        st.rot = Math.exp(-u * 3) * Math.sin(u * 14) * 10;
        if (u > 0.28) st.wink = 1;
      }, done: function () {
        st.mode = "popped"; st.p = 1;
        var pc = pendantPopC(); st.cx = pc[0]; st.cy = pc[1];
        clearTimeout(st.winkTimer);
        st.winkTimer = setTimeout(function () {
          if (st.mode === "popped") st.wink = 0;
        }, 620);
      } };
      refreshBalance();
    }
    function pendantRetract() {
      var st = pendantState;
      st.mode = "anim"; st.wink = 0;
      var p0 = st.p, cx0 = st.cx, cy0 = st.cy;
      st.anim = { s: performance.now(), d: 650, f: function (u) {
        var e = pendantEaseOut(u);
        st.p = p0 * (1 - e);
        var rc = pendantRestC();
        st.cx = cx0 + (rc[0] - cx0) * e;
        st.cy = cy0 + (rc[1] - cy0) * e;
        st.rot = 8 * Math.sin(e * 6);
      }, done: function () { st.mode = "rest"; st.p = 0; } };
    }
    function pendantBackRest() {
      var st = pendantState;
      st.mode = "anim";
      var p0 = st.p, cx0 = st.cx, cy0 = st.cy;
      st.anim = { s: performance.now(), d: 550, f: function (u) {
        var e = pendantEaseOut(u);
        st.p = p0 * (1 - e);
        var rc = pendantRestC();
        st.cx = cx0 + (rc[0] - cx0) * e;
        st.cy = cy0 + (rc[1] - cy0) * e;
        st.rot *= 0.9;
      }, done: function () { st.mode = "rest"; st.p = 0; } };
    }

    function renderCost() {
      if (!pendantEls) return;
      var els = pendantEls;
      if (usageInfo.lastCost === null) {
        els.costRound.innerHTML = "<small>¥</small>—";
        els.costRoundSub.textContent = "暂无本轮用量";
      } else {
        els.costRound.innerHTML = "<small>¥</small>" + fmtYuan(usageInfo.lastCost);
        els.costRoundSub.textContent = "本会话累计 ¥" + fmtYuan(usageInfo.sessionCost || 0) +
          (usageInfo.model ? " · " + usageInfo.model : "");
      }
      var info = balanceInfo;
      if (!info) {
        els.costBalance.innerHTML = "<small>¥</small>—";
        els.costBalanceSub.textContent = "余额读取中…";
        els.costBar.style.width = "0%";
      } else if (info.code === "no_key") {
        els.costBalance.innerHTML = "<small>¥</small>—";
        els.costBalanceSub.textContent = "设置 → 挽昼皮肤 填入 API Key 显示余额";
        els.costBar.style.width = "0%";
      } else if (!info.ok || !info.balance) {
        els.costBalance.innerHTML = "<small>¥</small>—";
        els.costBalanceSub.textContent = info.code === "bad_key"
          ? "API Key 无效，去设置里检查" : "余额获取失败，稍后再拉开看看";
        els.costBar.style.width = "0%";
      } else {
        var total = Number(info.balance.total) || 0;
        els.costBalance.innerHTML = "<small>¥</small>" + fmtYuan(total);
        els.costBalanceSub.textContent = total <= 0
          ? "钱包空空，去充值吧"
          : total < 5 ? "余额不足 5 元，注意充值" : "DeepSeek 账户余额";
        els.costBar.style.width = pendantClamp(total / 20 * 100, 2, 100) + "%";
      }
    }

    function refreshBalance() {
      if (balanceFetching || typeof fetch !== "function") return;
      balanceFetching = true;
      fetch(API_PREFIX + "/balance", { credentials: "same-origin" })
        .then(function (r) { return r.json(); })
        .then(function (data) { balanceInfo = data; renderCost(); })
        .catch(function () {
          balanceInfo = { ok: false, code: "fetch_failed" };
          renderCost();
        })
        .then(function () { balanceFetching = false; });
    }
    function scheduleBalanceRefresh() {
      clearTimeout(balanceTimer);
      balanceTimer = setTimeout(refreshBalance, 2500);
    }

    // 本轮花费：读 uiSession 会话快照的 turn-tail tokenUsage（与鲸鱼插件
    // 同一契约），按 DeepSeek 牌价估算。形状对不上就保持「暂无」。
    function extractTails(conversation) {
      var tails = [];
      try {
        var chat = conversation && conversation.views &&
          typeof conversation.views.get === "function"
          ? conversation.views.get("chat") : null;
        if (!chat || !chat.nodes || typeof chat.nodes.values !== "function") return tails;
        chat.nodes.values().forEach(function (node) {
          if (node && node.kind === "turn-tail" && node.data && node.data.tokenUsage) {
            var usage = node.data.tokenUsage;
            var route = usage.routes && usage.routes[0] ? usage.routes[0] : null;
            tails.push({
              turn: node.data.turn,
              totalTokens: Number(usage.totalTokens) || 0,
              uncachedInputTokens: Number(usage.uncachedInputTokens) || 0,
              cacheReadTokens: Number(usage.cacheReadTokens) || 0,
              outputTokens: Number(usage.outputTokens) || 0,
              model: route ? route.model : "",
            });
          }
        });
      } catch (e) { /* 形状不符：无用量 */ }
      return tails;
    }
    function connectUsage(uiSession) {
      if (!uiSession || !uiSession.current ||
          typeof uiSession.current.subscribe !== "function") return function () {};
      var offs = [], currentOff = null;
      function push() {
        try {
          var current = typeof uiSession.current.getSnapshot === "function"
            ? uiSession.current.getSnapshot() : null;
          var hooks = current && current.hooks ? current.hooks : {};
          var conversation = hooks.conversation &&
            typeof hooks.conversation.getSnapshot === "function"
            ? hooks.conversation.getSnapshot() : null;
          var tails = extractTails(conversation);
          var digest = tails.map(function (t) {
            return t.turn + ":" + t.totalTokens;
          }).join(",");
          if (digest === usageDigest) return;
          var hadUsage = usageInfo.lastCost !== null;
          usageDigest = digest;
          if (!tails.length) {
            usageInfo = { lastCost: null, sessionCost: null, lastTokens: 0, model: "" };
          } else {
            var now = new Date();
            var last = tails[tails.length - 1];
            usageInfo = {
              lastCost: costForUsage(last, last.model, now),
              sessionCost: tails.reduce(function (sum, t) {
                return sum + costForUsage(t, t.model, now);
              }, 0),
              lastTokens: last.totalTokens,
              model: last.model || "",
            };
            if (hadUsage) scheduleBalanceRefresh(); // 新一轮结束，余额稍后刷新
          }
          renderCost();
        } catch (e) { /* ignore */ }
      }
      function unbind() {
        while (offs.length) {
          var off = offs.pop();
          try { off(); } catch (e) { /* ignore */ }
        }
      }
      function bind() {
        unbind();
        var current = typeof uiSession.current.getSnapshot === "function"
          ? uiSession.current.getSnapshot() : null;
        var hooks = current && current.hooks ? current.hooks : {};
        ["session", "conversation"].forEach(function (name) {
          var source = hooks[name];
          if (source && typeof source.subscribe === "function")
            offs.push(source.subscribe(push));
        });
        push();
      }
      currentOff = uiSession.current.subscribe(bind);
      bind();
      return function () {
        unbind();
        if (typeof currentOff === "function") currentOff();
      };
    }

    function ensurePendant() {
      if (pendantRoot) {
        if (pendantRoot.parentNode !== document.body)
          document.body.appendChild(pendantRoot);
        startPendantLoop();
        return;
      }
      pendantState = loadPendantState();
      clampPendantPos();
      var rc = pendantRestC();
      pendantState.cx = rc[0]; pendantState.cy = rc[1];

      var root = document.createElement("div");
      root.id = PENDANT_ID;
      root.innerHTML =
        '<svg class="wz-pendant-cord" aria-hidden="true">' +
        '<path class="wz-cord-shadow" fill="none" stroke="rgba(205,215,225,.38)" stroke-width="6.4" stroke-linecap="round"/>' +
        '<path class="wz-cord-main" fill="none" stroke="#060607" stroke-width="4.2" stroke-linecap="round"/>' +
        '<path class="wz-cord-hi" fill="none" stroke="rgba(200,210,220,.5)" stroke-width="1.2" stroke-linecap="round" transform="translate(-1,-1)"/>' +
        '<circle class="wz-anchor-ring" r="5.5" fill="#101216" stroke="#aeb8c2" stroke-width="2"/>' +
        '<circle class="wz-anchor-knot" r="2.6" fill="#050506" stroke="rgba(200,210,220,.8)" stroke-width=".8"/>' +
        '<circle class="wz-charm-knot" r="3" fill="#050506" stroke="rgba(200,210,220,.85)" stroke-width=".9"/>' +
        "</svg>" +
        '<div class="wz-pendant-widget">' +
        '<img class="wz-pendant-art wz-pendant-look" alt="闪光三重奏挂件" draggable="false">' +
        '<img class="wz-pendant-art wz-pendant-wink" alt="" draggable="false">' +
        '<div class="wz-pendant-cost">' +
        '<div class="wz-cost-head"><span>BALANCE</span><b>余额</b></div>' +
        '<div><div class="wz-cost-lab">本轮对话 · 估算</div>' +
        '<div class="wz-cost-val wz-cost-round"><small>¥</small>—</div>' +
        '<div class="wz-cost-sub wz-cost-round-sub">暂无本轮用量</div></div>' +
        '<div class="wz-cost-bar"><i></i></div>' +
        '<div><div class="wz-cost-lab">还剩余额</div>' +
        '<div class="wz-cost-val wz-cost-big wz-cost-balance"><small>¥</small>—</div>' +
        '<div class="wz-cost-sub wz-cost-balance-sub">余额读取中…</div></div>' +
        "</div></div>" +
        '<div class="wz-pendant-handle" title="拖动改大小"></div>' +
        '<img class="wz-pendant-charm" alt="挽昼挂坠，拉动展开余额挂件" draggable="false">';
      var q = function (sel) { return root.querySelector(sel); };
      pendantEls = {
        widget: q(".wz-pendant-widget"),
        look: q(".wz-pendant-look"),
        wink: q(".wz-pendant-wink"),
        charm: q(".wz-pendant-charm"),
        handle: q(".wz-pendant-handle"),
        cords: [q(".wz-cord-shadow"), q(".wz-cord-main"), q(".wz-cord-hi")],
        anchorRing: q(".wz-anchor-ring"),
        anchorKnot: q(".wz-anchor-knot"),
        charmKnot: q(".wz-charm-knot"),
        costRound: q(".wz-cost-round"),
        costRoundSub: q(".wz-cost-round-sub"),
        costBalance: q(".wz-cost-balance"),
        costBalanceSub: q(".wz-cost-balance-sub"),
        costBar: q(".wz-cost-bar i"),
      };
      pendantEls.look.src = ASSET_BASE + "pendant-look.webp";
      pendantEls.wink.src = ASSET_BASE + "pendant-wink.webp";
      pendantEls.charm.src = ASSET_BASE + "pendant-charm.webp";
      pendantRoot = root;
      document.body.appendChild(root);

      var st = pendantState, els = pendantEls;
      function cap(el, id) { try { el.setPointerCapture(id); } catch (e) { /* ignore */ } }
      // 挂坠：拉动展开 / 点按收起
      els.charm.addEventListener("pointerdown", function (e) {
        cap(els.charm, e.pointerId);
        if (st.mode === "popped") {
          // 跳出后拖挂坠 = 拖整个挂件；点按（不拖）收起
          st.drag = { kind: "charmMove", x: e.clientX, y: e.clientY,
            pos: st.pos.slice(), moved: false };
          return;
        }
        if (st.mode !== "rest") return;
        st.mode = "drag"; st.anim = null; st.wink = 0;
        st.drag = { kind: "pull", x: e.clientX, y: e.clientY, cx: st.cx, cy: st.cy };
      });
      els.charm.addEventListener("pointermove", function (e) {
        if (!st.drag) return;
        if (st.drag.kind === "charmMove") {
          var dx = e.clientX - st.drag.x, dy = e.clientY - st.drag.y;
          if (Math.hypot(dx, dy) > 5) st.drag.moved = true;
          if (st.drag.moved) {
            st.wink = 1; // 只要拖动挂坠，表情就变
            st.pos = [st.drag.pos[0] + dx, st.drag.pos[1] + dy];
            clampPendantPos();
            var pc = pendantPopC(); st.cx = pc[0]; st.cy = pc[1];
          }
          return;
        }
        if (st.drag.kind !== "pull") return;
        if (Math.hypot(e.clientX - st.drag.x, e.clientY - st.drag.y) > 3)
          st.wink = 1; // 只要拖动挂坠，表情就变
        st.cx = st.drag.cx + (e.clientX - st.drag.x);
        st.cy = st.drag.cy + (e.clientY - st.drag.y);
        var restX = pendantRestC()[0];
        st.p = pendantClamp((restX - st.cx) / (220 * pendantEffScale()), 0, 1) * 0.92;
        st.rot = pendantClamp((st.drag.x - e.clientX) / 14, -18, 18);
      });
      function charmUp() {
        if (!st.drag) return;
        var d = st.drag; st.drag = null;
        if (d.kind === "charmMove") {
          if (!d.moved) { pendantRetract(); return; }
          savePendantState();
          clearTimeout(st.winkTimer);
          st.winkTimer = setTimeout(function () {
            if (st.mode === "popped") st.wink = 0;
          }, 620);
          return;
        }
        if (d.kind !== "pull") return;
        if (st.p > 0.42) pendantPopOut();
        else { st.wink = 0; pendantBackRest(); }
      }
      els.charm.addEventListener("pointerup", charmUp);
      els.charm.addEventListener("pointercancel", charmUp);
      // 看板：拖动移位 + 双指捏合缩放
      els.widget.addEventListener("pointerdown", function (e) {
        if (st.mode !== "popped") return;
        cap(els.widget, e.pointerId);
        st.ptrs.set(e.pointerId, [e.clientX, e.clientY]);
        if (st.ptrs.size === 2) {
          var pts = Array.from(st.ptrs.values());
          st.pinch = {
            d: Math.hypot(pts[0][0] - pts[1][0], pts[0][1] - pts[1][1]),
            s: st.scale,
            mx: (pts[0][0] + pts[1][0]) / 2, my: (pts[0][1] + pts[1][1]) / 2,
            pos: st.pos.slice(),
          };
          st.drag = null;
        } else {
          st.drag = { kind: "move", x: e.clientX, y: e.clientY, pos: st.pos.slice() };
        }
      });
      els.widget.addEventListener("pointermove", function (e) {
        if (!st.ptrs.has(e.pointerId)) return;
        st.ptrs.set(e.pointerId, [e.clientX, e.clientY]);
        if (st.pinch && st.ptrs.size === 2) {
          var pts = Array.from(st.ptrs.values());
          var d = Math.hypot(pts[0][0] - pts[1][0], pts[0][1] - pts[1][1]);
          st.scale = pendantClamp(st.pinch.s * d / Math.max(st.pinch.d, 1), 0.5, 1.5);
          st.pos = [
            st.pinch.pos[0] + (pts[0][0] + pts[1][0]) / 2 - st.pinch.mx,
            st.pinch.pos[1] + (pts[0][1] + pts[1][1]) / 2 - st.pinch.my,
          ];
          clampPendantPos();
          return;
        }
        if (st.drag && st.drag.kind === "move") {
          st.pos = [
            st.drag.pos[0] + e.clientX - st.drag.x,
            st.drag.pos[1] + e.clientY - st.drag.y,
          ];
          clampPendantPos();
        }
      });
      function widgetUp(e) {
        st.ptrs.delete(e.pointerId);
        if (st.ptrs.size < 2 && st.pinch) { st.pinch = null; savePendantState(); }
        if (st.drag && st.drag.kind === "move") { st.drag = null; savePendantState(); }
      }
      els.widget.addEventListener("pointerup", widgetUp);
      els.widget.addEventListener("pointercancel", widgetUp);
      // 右下角手柄：拖动改大小（以看板左上为锚）
      els.handle.addEventListener("pointerdown", function (e) {
        cap(els.handle, e.pointerId);
        e.stopPropagation();
        st.drag = { kind: "resize", x: e.clientX, y: e.clientY, s: st.scale,
          d0: Math.hypot(e.clientX - st.pos[0], e.clientY - st.pos[1]) };
      });
      els.handle.addEventListener("pointermove", function (e) {
        if (!st.drag || st.drag.kind !== "resize") return;
        var d = Math.hypot(e.clientX - st.pos[0], e.clientY - st.pos[1]);
        st.scale = pendantClamp(st.drag.s * d / Math.max(st.drag.d0, 1), 0.5, 1.5);
        clampPendantPos();
      });
      els.handle.addEventListener("pointerup", function () {
        if (st.drag && st.drag.kind === "resize") { st.drag = null; savePendantState(); }
      });

      window.addEventListener("resize", onPendantResize);
      renderCost();
      renderPendant();
      startPendantLoop();
      refreshBalance();
    }

    function onPendantResize() {
      if (!pendantState) return;
      // 右边缘锚定：窗口变宽/变窄时看板跟着右边缘走，缩小再放大
      // 回到原来贴边位置，而不是停在被 clamp 的内侧位置。
      var st = pendantState;
      if (st.lastW) st.pos[0] += window.innerWidth - st.lastW;
      if (st.lastH && st.pos[1] + PENDANT_BH * pendantEffScale() > st.lastH - 120)
        st.pos[1] += window.innerHeight - st.lastH;
      st.lastW = window.innerWidth; st.lastH = window.innerHeight;
      clampPendantPos();
      if (pendantState.mode === "rest") {
        var rc = pendantRestC();
        pendantState.cx = rc[0]; pendantState.cy = rc[1];
      }
      renderPendant();
    }

    function removePendant() {
      window.removeEventListener("resize", onPendantResize);
      if (pendantRaf) cancelAnimationFrame(pendantRaf);
      pendantRaf = 0;
      clearTimeout(balanceTimer);
      if (pendantState) clearTimeout(pendantState.winkTimer);
      if (pendantRoot) pendantRoot.remove();
      pendantRoot = null;
      pendantEls = null;
      pendantState = null;
    }

    function setPendantScale(scale) {
      if (!pendantState) pendantState = loadPendantState();
      pendantState.scale = pendantClamp(scale, 0.5, 1.5);
      clampPendantPos();
      savePendantState();
      if (pendantRoot) renderPendant();
    }
    function resetPendant() {
      try { localStorage.removeItem(PENDANT_KEY); } catch (e) { /* ignore */ }
      if (pendantState) {
        pendantState.pos = pendantDefPos();
        pendantState.scale = 1;
        clampPendantPos();
        if (pendantRoot) renderPendant();
      }
    }

    // ---------- 设置页 ----------
    function useSettings() {
      var pair = React.useState(settings);
      var current = pair[0];
      var setCurrent = pair[1];
      React.useEffect(function () {
        setCurrent(settings);
        listeners.push(setCurrent);
        return function () {
          listeners = listeners.filter(function (fn) { return fn !== setCurrent; });
        };
      }, []);
      return current;
    }

    function useCustoms() {
      var pair = React.useState(customs);
      var current = pair[0];
      var setCurrent = pair[1];
      React.useEffect(function () {
        setCurrent(customs.slice());
        var fn = function () { setCurrent(customs.slice()); };
        customsListeners.push(fn);
        return function () {
          customsListeners = customsListeners.filter(function (f) { return f !== fn; });
        };
      }, []);
      return current;
    }

    var labelStyle = { fontSize: 13, fontWeight: 600, color: "var(--dsw-alias-label-primary,#111114)" };
    var descStyle = { fontSize: 12, color: "var(--dsw-alias-label-secondary,#6b6b70)", marginTop: 2, lineHeight: 1.5 };

    function Row(props) {
      return h("div", {
        style: {
          display: "flex", alignItems: "center", justifyContent: "space-between",
          gap: 16, padding: "12px 0", borderBottom: "1px solid var(--dsw-alias-border-l1,rgba(0,0,0,.08))",
        },
      },
        h("div", { style: { minWidth: 0 } },
          h("div", { style: labelStyle }, props.title),
          props.desc ? h("div", { style: descStyle }, props.desc) : null),
        h("div", { style: { flex: "none", display: "flex", alignItems: "center", gap: 8 } }, props.children));
    }

    function Switch(props) {
      var on = !!props.checked;
      return h("button", {
        role: "switch",
        "aria-checked": on,
        "aria-label": props.label || "开关",
        onClick: function () { props.onChange(!on); },
        style: {
          position: "relative", width: 40, height: 23, borderRadius: 4, border: "2px solid #0b0b0d",
          cursor: "pointer", flex: "none", transition: "background .16s ease",
          background: on
            ? "var(--wz-accent,#ffd60a)"
            : "var(--dsw-alias-interactive-bg-active,rgba(0,0,0,.18))",
        },
      }, h("span", {
        style: {
          position: "absolute", top: 1, left: on ? 19 : 1, width: 15, height: 15,
          borderRadius: 2, background: "#fff", transition: "left .16s ease",
          boxShadow: "0 1px 3px rgba(0,0,0,.3)",
        },
      }));
    }

    function Slider(props) {
      return h("span", { style: { display: "inline-flex", alignItems: "center", gap: 8 } },
        h("input", {
          type: "range", min: props.min, max: props.max, step: props.step,
          value: props.value, "aria-label": props.label,
          onChange: function (e) { props.onChange(Number(e.target.value)); },
          style: { width: 130, accentColor: "var(--wz-accent,#ffd60a)" },
        }),
        h("span", {
          style: { fontSize: 12, minWidth: 38, textAlign: "right",
            color: "var(--dsw-alias-label-secondary,#6b6b70)" },
        }, props.format(props.value)));
    }


    function PendantKeyRow() {
      var infoPair = React.useState(null);
      var info = infoPair[0], setInfo = infoPair[1];
      var keyPair = React.useState("");
      var keyText = keyPair[0], setKeyText = keyPair[1];
      var msgPair = React.useState("");
      var msg = msgPair[0], setMsg = msgPair[1];
      var sizePair = React.useState(function () {
        return Math.round((pendantState ? pendantState.scale : loadPendantState().scale) * 100);
      });
      var sizePct = sizePair[0], setSizePct = sizePair[1];
      React.useEffect(function () {
        var alive = true;
        fetch(API_PREFIX + "/config", { credentials: "same-origin" })
          .then(function (r) { return r.json(); })
          .then(function (d) { if (alive) setInfo(d); })
          .catch(function () { if (alive) setInfo({ ok: false }); });
        return function () { alive = false; };
      }, []);
      function saveKey() {
        setMsg("");
        fetch(API_PREFIX + "/config", {
          method: "POST", credentials: "same-origin",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({ apiKey: keyText.trim() }),
        }).then(function (r) { return r.json(); })
          .then(function (d) {
            setInfo(d); setKeyText("");
            setMsg(d && d.hasKey ? "已保存，拉开挂件看余额" : "已清除");
            balanceInfo = null; refreshBalance();
          })
          .catch(function () { setMsg("保存失败，稍后再试"); });
      }
      var inputStyle = {
        flex: "1 1 200px", minWidth: 0, padding: "6px 10px", borderRadius: 2,
        fontSize: 12.5, fontFamily: "inherit",
        color: "var(--dsw-alias-label-primary,#111114)",
        background: "var(--dsw-specific-menu,#fff)",
        border: "1px solid var(--dsw-alias-border-l2,rgba(0,0,0,.15))",
      };
      var btn = {
        flex: "none", padding: "6px 14px", borderRadius: 2, cursor: "pointer",
        fontSize: 12.5, fontFamily: "inherit",
        color: "var(--dsw-alias-label-primary,#111114)",
        background: "var(--dsw-specific-menu,#fff)",
        border: "1px solid var(--dsw-alias-border-l2,rgba(0,0,0,.15))",
      };
      return h("div", {
        style: { padding: "12px 0", borderBottom: "1px solid var(--dsw-alias-border-l1,rgba(0,0,0,.08))" },
      },
        h("div", { style: labelStyle }, "挂件余额 · DeepSeek API Key"),
        h("div", { style: descStyle },
          "填入后挂件显示 DeepSeek 剩余余额。Key 只存在本机 DSH 配置文件里（不进浏览器、不随插件分发），" +
          "仅用于查询余额。" + (info && info.hasKey
            ? "当前已保存（尾号 " + info.keyTail + "）。"
            : info ? "当前未填，挂件余额处会提示填入。" : "")),
        h("div", { style: { display: "flex", gap: 8, marginTop: 10, flexWrap: "wrap", alignItems: "center" } },
          h("input", {
            type: "password", value: keyText, placeholder: "sk-…（留空保存 = 清除）",
            "aria-label": "DeepSeek API Key", autoComplete: "off",
            onChange: function (e) { setKeyText(e.target.value); },
            onKeyDown: function (e) { if (e.key === "Enter") saveKey(); },
            style: inputStyle,
          }),
          h("button", { style: btn, onClick: saveKey }, "保存 Key")),
        msg ? h("div", { style: { fontSize: 12, marginTop: 8,
          color: "var(--dsw-alias-label-secondary,#6b6b70)" } }, msg) : null,
        h("div", { style: { display: "flex", gap: 10, marginTop: 12, alignItems: "center", flexWrap: "wrap" } },
          h("span", { style: { fontSize: 12.5 } }, "挂件大小"),
          h(Slider, {
            label: "挂件大小", min: 50, max: 150, step: 1, value: sizePct,
            format: function (v) { return v + "%"; },
            onChange: function (v) { setSizePct(v); setPendantScale(v / 100); },
          }),
          h("button", { style: btn, onClick: function () {
            resetPendant(); setSizePct(100);
          } }, "重置位置/大小")));
    }

    function SettingsSection() {
      var s = useSettings();
      var myCustoms = useCustoms();
      var errPair = React.useState("");
      var errMsg = errPair[0];
      var setErrMsg = errPair[1];
      var urlPair = React.useState("");
      var urlText = urlPair[0];
      var setUrlText = urlPair[1];
      var photoPair = React.useState(portraitPhotoSrc);
      var photoSrc = photoPair[0];
      var setPhotoSrc = photoPair[1];
      var photoErrPair = React.useState("");
      var photoErr = photoErrPair[0];
      var setPhotoErr = photoErrPair[1];
      var photoUrlPair = React.useState("");
      var photoUrlText = photoUrlPair[0];
      var setPhotoUrlText = photoUrlPair[1];
      React.useEffect(function () {
        setPhotoSrc(portraitPhotoSrc);
        portraitPhotoListeners.push(setPhotoSrc);
        return function () {
          portraitPhotoListeners = portraitPhotoListeners.filter(function (f) { return f !== setPhotoSrc; });
        };
      }, []);
      function patch(part) { saveSettings(Object.assign({}, settings, part)); }

      function thumbCell(key, imgSrc, name, caption, selected, onPick, onDelete, dynamic) {
        return h("div", { key: key, style: { position: "relative" } },
          h("button", {
            onClick: onPick,
            "aria-pressed": selected,
            title: name,
            style: {
              display: "block", width: "100%", padding: 0, border: "none",
              background: "transparent", cursor: "pointer",
              textAlign: "left", fontFamily: "inherit",
            },
          },
            imgSrc ? h("img", {
              src: imgSrc, alt: name, loading: "lazy",
              style: {
                display: "block", width: "100%", aspectRatio: "16 / 9", objectFit: "cover",
                borderRadius: 2, boxSizing: "border-box",
                outline: selected
                  ? "3px solid var(--wz-accent,#ffd60a)"
                  : "1px solid var(--dsw-alias-border-l2,rgba(0,0,0,.15))",
                outlineOffset: selected ? 1 : 0,
              },
            }) : h("span", {
              style: {
                display: "flex", width: "100%", aspectRatio: "16 / 9",
                alignItems: "center", justifyContent: "center", borderRadius: 2,
                boxSizing: "border-box", fontSize: 13, fontWeight: 600,
                color: "#f5d488", background: "linear-gradient(135deg,#111114,#2b6fd4)",
                outline: selected
                  ? "3px solid var(--wz-accent,#ffd60a)"
                  : "1px solid var(--dsw-alias-border-l2,rgba(0,0,0,.15))",
                outlineOffset: selected ? 1 : 0,
              },
            }, "动态壁纸"),
            dynamic ? h("span", {
              style: {
                position: "absolute", top: 5, left: 5, padding: "1px 7px",
                borderRadius: 0, fontSize: 11, fontWeight: 900,
                background: "var(--wz-accent,#ffd60a)", color: "var(--wz-accent-ink,#0b0b0d)",
                pointerEvents: "none",
              },
            }, "动态") : null,
            h("span", {
              style: {
                display: "block", marginTop: 5, fontSize: 12,
                fontWeight: selected ? 700 : 400,
                color: "var(--dsw-alias-label-primary,#111114)",
                whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis",
              },
            }, (selected ? "● " : "") + name),
            caption ? h("span", {
              style: {
                display: "block", fontSize: 11,
                color: "var(--dsw-alias-label-secondary,#6b6b70)",
              },
            }, caption) : null),
          onDelete ? h("button", {
            "aria-label": "删除自定义壁纸 " + name,
            title: "删除",
            onClick: function (e) { e.stopPropagation(); onDelete(); },
            style: {
              position: "absolute", top: 5, right: 5, width: 22, height: 22,
              borderRadius: 0, border: "2px solid #f4f1e8", cursor: "pointer",
              background: "#0b0b0d", color: "#fff",
              fontSize: 13, lineHeight: "22px", padding: 0, fontFamily: "inherit",
            },
          }, "×") : null);
      }

      var grid = h("div", {
        style: {
          display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(128px,1fr))",
          gap: 10, padding: "12px 0",
        },
      },
        WALLPAPERS.map(function (w) {
          return thumbCell(
            w.id, ASSET_BASE + "thumbs/" + w.id + ".jpg", w.name,
            w.fan ? "同人 © " + w.fan : (w.credit || null),
            s.bg === w.id,
            function () { patch({ bg: w.id, enabled: true }); }, null,
            !!w.video);
        }).concat(myCustoms.map(function (c) {
          return thumbCell(
            c.id, c.thumb || (c.media === "video" ? null : c.src),
            c.name || "自定义壁纸", "自定义",
            s.bg === c.id,
            function () { patch({ bg: c.id, enabled: true }); },
            function () { removeCustom(c.id); },
            c.media === "video");
        })));

      function onFilesChosen(e) {
        var files = Array.prototype.slice.call(e.target.files || []);
        e.target.value = "";
        if (!files.length) return;
        setErrMsg("");
        var chain = Promise.resolve();
        files.forEach(function (f) {
          chain = chain.then(function () { return addCustomFromFile(f); })
            .then(function (rec) { patch({ bg: rec.id, enabled: true }); });
        });
        chain.catch(function (err) {
          setErrMsg(err && err.message ? err.message : "添加失败，换一张试试");
        });
      }

      function onAddUrl() {
        setErrMsg("");
        addCustomFromUrl(urlText).then(function (rec) {
          setUrlText("");
          patch({ bg: rec.id, enabled: true });
        }).catch(function (err) {
          setErrMsg(err && err.message ? err.message : "添加失败");
        });
      }

      function onPhotoFile(e) {
        var file = (e.target.files || [])[0];
        e.target.value = "";
        if (!file) return;
        setPhotoErr("");
        setPortraitPhotoFromFile(file).catch(function (err) {
          setPhotoErr(err && err.message ? err.message : "换图失败，换一张试试");
        });
      }

      function onPhotoUrl() {
        setPhotoErr("");
        setPortraitPhotoFromUrl(photoUrlText).then(function () {
          setPhotoUrlText("");
        }).catch(function (err) {
          setPhotoErr(err && err.message ? err.message : "换图失败");
        });
      }

      var btnStyle = {
        flex: "none", padding: "6px 14px", borderRadius: 2, cursor: "pointer",
        fontSize: 12.5, fontFamily: "inherit",
        color: "var(--dsw-alias-label-primary,#111114)",
        background: "var(--dsw-specific-menu,#fff)",
        border: "1px solid var(--dsw-alias-border-l2,rgba(0,0,0,.15))",
      };

      var customSection = h("div", {
        style: {
          padding: "12px 0",
          borderBottom: "1px solid var(--dsw-alias-border-l1,rgba(0,0,0,.08))",
        },
      },
        h("div", { style: labelStyle }, "自定义壁纸"),
        h("div", { style: descStyle },
          "上传自己设备的图片 / 视频（动态壁纸，mp4/webm，上限 50MB），或粘贴直链。自定义壁纸仅保存在本机浏览器，不随插件分发。"),
        h("div", {
          style: { display: "flex", gap: 8, marginTop: 10, flexWrap: "wrap", alignItems: "center" },
        },
          h("label", { style: Object.assign({}, btnStyle, { display: "inline-block" }) },
            "上传图片 / 视频",
            h("input", {
              type: "file", accept: "image/*,video/mp4,video/webm,video/quicktime,.mp4,.webm,.mov,.m4v", multiple: true,
              "aria-label": "上传自定义壁纸",
              onChange: onFilesChosen,
              style: { display: "none" },
            })),
          h("input", {
            type: "url", value: urlText, placeholder: "粘贴图片 / 视频直链 https://…",
            "aria-label": "自定义壁纸链接",
            onChange: function (e) { setUrlText(e.target.value); },
            onKeyDown: function (e) { if (e.key === "Enter") onAddUrl(); },
            style: {
              flex: "1 1 180px", minWidth: 0, padding: "6px 10px", borderRadius: 2,
              fontSize: 12.5, fontFamily: "inherit",
              color: "var(--dsw-alias-label-primary,#111114)",
              background: "var(--dsw-specific-menu,#fff)",
              border: "1px solid var(--dsw-alias-border-l2,rgba(0,0,0,.15))",
            },
          }),
          h("button", { style: btnStyle, onClick: onAddUrl }, "添加链接")),
        errMsg ? h("div", {
          style: { fontSize: 12, color: "#e5484d", marginTop: 8 },
          role: "alert",
        }, errMsg) : null);

      var portraitPhotoSection = h("div", {
        style: {
          padding: "12px 0",
          borderBottom: "1px solid var(--dsw-alias-border-l1,rgba(0,0,0,.08))",
        },
      },
        h("div", { style: labelStyle }, "立绘照片"),
        h("div", { style: descStyle },
          "换掉挂牌立绘卡里的照片（收起的眼睛挂签不变）。上传图片或粘贴图片直链，照片仅保存在本机浏览器，不随插件分发。"),
        h("div", {
          style: { display: "flex", gap: 12, marginTop: 10, flexWrap: "wrap", alignItems: "flex-start" },
        },
          h("img", {
            src: photoSrc || (ASSET_BASE + "wp05.jpg"),
            alt: "立绘照片预览",
            style: {
              width: 72, height: 96, objectFit: "cover",
              objectPosition: photoSrc ? "50% 50%" : "76% 18%",
              border: "3px solid #f4f1e8", boxShadow: "4px 4px 0 rgb(0 0 0 / .45)",
              flex: "none", background: "#0b0b0d",
            },
          }),
          h("div", { style: { flex: "1 1 240px", minWidth: 0 } },
            h("div", { style: { display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center" } },
              h("label", { style: Object.assign({}, btnStyle, { display: "inline-block" }) },
                "上传立绘照片",
                h("input", {
                  type: "file", accept: "image/*",
                  "aria-label": "上传立绘照片",
                  onChange: onPhotoFile,
                  style: { display: "none" },
                })),
              h("button", {
                style: btnStyle,
                onClick: function () { setPhotoErr(""); resetPortraitPhoto(); },
              }, "恢复默认立绘")),
            h("div", { style: { display: "flex", gap: 8, marginTop: 8, flexWrap: "wrap", alignItems: "center" } },
              h("input", {
                type: "url", value: photoUrlText, placeholder: "粘贴图片直链 https://…",
                "aria-label": "立绘照片链接",
                onChange: function (e) { setPhotoUrlText(e.target.value); },
                onKeyDown: function (e) { if (e.key === "Enter") onPhotoUrl(); },
                style: {
                  flex: "1 1 180px", minWidth: 0, padding: "6px 10px", borderRadius: 2,
                  fontSize: 12.5, fontFamily: "inherit",
                  color: "var(--dsw-alias-label-primary,#111114)",
                  background: "var(--dsw-specific-menu,#fff)",
                  border: "1px solid var(--dsw-alias-border-l2,rgba(0,0,0,.15))",
                },
              }),
              h("button", { style: btnStyle, onClick: onPhotoUrl }, "使用链接")),
            photoErr ? h("div", {
              style: { fontSize: 12, color: "#e5484d", marginTop: 8 },
              role: "alert",
            }, photoErr) : null,
            h("div", { style: descStyle },
              photoSrc ? "当前：自定义照片" : "当前：默认挽昼（窗边抱光裁切）"))));

      return h("div", { style: { padding: "4px 0 16px", maxWidth: 720 } },
        h("div", { style: { display: "flex", alignItems: "center", gap: 12, padding: "6px 0 10px" } },
          h("img", {
            src: ASSET_BASE + "icon.png", alt: "挽昼皮肤图标",
            style: { width: 48, height: 48, borderRadius: "22%", objectFit: "cover", flex: "none" },
          }),
          h("div", null,
            h("div", { style: { fontSize: 16, fontWeight: 700, color: "var(--dsw-alias-label-primary,#111114)" } },
              "挽昼皮肤"),
            h("div", { style: descStyle },
              "《绝区零》挽昼官方壁纸 × 绝区零街头风组件 · v" + VERSION))),
        h(Row, { title: "启用皮肤", desc: "关掉后完全还原 DSH 原生外观，设置页保留" },
          h(Switch, {
            checked: s.enabled, label: "启用皮肤",
            onChange: function (v) { patch({ enabled: v }); },
          })),
        h(Row, { title: "组件美化", desc: "绝区零街头风：实心板侧边栏 + 警示带、斜切角、硬投影、贴纸气泡、挽昼品牌与首页标题" },
          h(Switch, {
            checked: s.components, label: "组件美化",
            onChange: function (v) { patch({ components: v }); },
          })),
        h(Row, { title: "印刷网点粒子", desc: "警示色与纸白小方点缓缓上升，切后台自动暂停" },
          h(Switch, {
            checked: s.particles, label: "印刷网点粒子",
            onChange: function (v) { patch({ particles: v }); },
          })),
        h(Row, { title: "挂牌立绘卡", desc: "挽昼挂牌可拖动移位、拖右下角或双指捏合改大小，点击收起/展开，窄屏自动隐藏" },
          h("span", { style: { display: "inline-flex", gap: 8, alignItems: "center" } },
            h("button", { style: {
              padding: "6px 12px", borderRadius: 6, cursor: "pointer", fontSize: 12.5,
              border: "1px solid var(--dsw-alias-border,#444)", background: "transparent",
              color: "inherit",
            }, onClick: function () { resetPortraitBox(); } }, "重置位置/大小"),
            h(Switch, {
              checked: s.portrait, label: "挂牌立绘卡",
              onChange: function (v) { patch({ portrait: v }); },
            }))),
        portraitPhotoSection,
        h(Row, { title: "互动挂件", desc: "闪光三重奏：拉右边缘挂坠跳出 wink 看板，看本轮花费与剩余余额；拖看板移位、拖右下角改大小" },
          h(Switch, {
            checked: s.pendant, label: "互动挂件",
            onChange: function (v) { patch({ pendant: v }); },
          })),
        h(PendantKeyRow),
        h(TapeEditor),
        h("div", { style: { paddingTop: 12 } },
          h("div", { style: labelStyle }, "背景壁纸"),
          h("div", { style: descStyle },
            "5 张官方壁纸 + 1 张同人图 + 10 张动态壁纸，点选即换（动态带角标，署名见小字）"),
          grid),
        customSection,
        h(Row, { title: "背景压暗", desc: "壁纸越暗，文字越清楚" },
          h(Slider, {
            label: "背景压暗", min: 0, max: 0.85, step: 0.01, value: s.dim,
            format: function (v) { return Math.round(v * 100) + "%"; },
            onChange: function (v) { patch({ dim: v }); },
          })),
        h(Row, { title: "背景模糊", desc: "毛玻璃感，0 为原图直出" },
          h(Slider, {
            label: "背景模糊", min: 0, max: 24, step: 1, value: s.blur,
            format: function (v) { return v + "px"; },
            onChange: function (v) { patch({ blur: v }); },
          })),
        h(Row, { title: "面板不透明度", desc: "越低壁纸透得越多，侧边栏等实心板始终以实心为主" },
          h(Slider, {
            label: "面板不透明度", min: 0.35, max: 1, step: 0.01, value: s.panel,
            format: function (v) { return Math.round(v * 100) + "%"; },
            onChange: function (v) { patch({ panel: v }); },
          })),
        h(Row, { title: "强调色", desc: "警示带、新建按钮、选中会话、挂牌的颜色，只做这一个职责" },
          h("span", { style: { display: "inline-flex", gap: 6 } },
            Object.keys(ACCENTS).map(function (key) {
              var a = ACCENTS[key];
              var selected = s.accent === key;
              return h("button", {
                key: key,
                onClick: function () { patch({ accent: key }); },
                "aria-pressed": selected,
                style: {
                  display: "inline-flex", alignItems: "center", gap: 6,
                  padding: "5px 10px", borderRadius: 2, cursor: "pointer",
                  fontSize: 12, fontFamily: "inherit",
                  color: "var(--dsw-alias-label-primary,#111114)",
                  background: selected
                    ? "var(--dsw-alias-interactive-bg-active,rgba(0,0,0,.12))"
                    : "transparent",
                  border: "1px solid " + (selected ? a.main : "var(--dsw-alias-border-l2,rgba(0,0,0,.15))"),
                  fontWeight: selected ? 700 : 400,
                },
              },
                h("span", {
                  style: { width: 12, height: 12, borderRadius: 0, background: a.main, flex: "none" },
                }),
                a.name);
            }))),
        h("div", {
          style: {
            display: "flex", alignItems: "center", justifyContent: "space-between",
            gap: 16, paddingTop: 16,
          },
        },
          h("div", { style: descStyle },
            "官方壁纸 © HoYoverse / 米哈游；同人图 © 原作者（见 NOTICE）。粉丝自制非商业插件，URL 加 ?noskin=1 可临时停用。"),
          h("button", {
            onClick: function () { setTapeStrokes(DEFAULT_TAPE); resetPendant(); resetPortraitPhoto(); saveSettings(Object.assign({}, DEFAULTS)); },
            style: {
              flex: "none", padding: "6px 14px", borderRadius: 2, cursor: "pointer",
              fontSize: 12.5, fontFamily: "inherit",
              color: "var(--dsw-alias-label-primary,#111114)",
              background: "var(--dsw-specific-menu,#fff)",
              border: "1px solid var(--dsw-alias-border-l2,rgba(0,0,0,.15))",
            },
          }, "恢复默认")));
    }

    // ---------- 挂载 ----------
    var applied = false;

    function apply(ctx) {
      try {
        if (applied) { applySkin(); return; }
        applied = true;
        applySkin();
        loadCustoms();
        loadPortraitPhoto();
        document.addEventListener("visibilitychange", onVisibilityChange);
        // 首屏官方样式可能后注入，补两次顺序（幂等、低成本）
        setTimeout(applySkin, 300);
        setTimeout(applySkin, 1500);
        if (ctx && typeof ctx.effect === "function") {
          try { ctx.effect(function () { return teardown; }); } catch (e) { /* ignore */ }
        }
        var uiSession = null;
        try {
          uiSession = ctx && typeof ctx.get === "function" ? ctx.get("uiSession") : null;
        } catch (e) { uiSession = null; }
        if (uiSession) {
          var offUsage = connectUsage(uiSession);
          if (ctx && typeof ctx.effect === "function") {
            try { ctx.effect(function () { return offUsage; }); } catch (e) { /* ignore */ }
          }
        }
        var slots = ctx && typeof ctx.get === "function" ? ctx.get("slots") : ctx && ctx.slots;
        if (slots) slotsApi = slots;
        syncSlots();
        if (slots && typeof slots.inject === "function" && typeof slots.register === "function") {
          slots.inject("settings.section", function () {
            return slots.register(
              {
                name: "settings.section",
                id: PLUGIN_ID,
                order: 960,
                label: function () { return "挽昼皮肤"; },
              },
              function () { return h(SettingsSection); },
            );
          });
        }
      } catch (e) {
        /* fail-open */
      }
    }

    // 供 devtools / 验收脚本读取
    try {
      window.__dshSkinWanzhou = {
        version: VERSION,
        settings: function () { return Object.assign({}, settings); },
        set: function (part) { saveSettings(Object.assign({}, settings, part || {})); },
        tape: function () { return JSON.parse(JSON.stringify(tapeStrokes)); },
        setTape: function (strokes) { setTapeStrokes(strokes); },
        tapeGeometry: function () {
          return { stripeAngleDeg: TAPE_STRIPE_ANGLE, stripeSeg: TAPE_STRIPE_SEG };
        },
        pendant: function () {
          return {
            present: !!document.getElementById(PENDANT_ID),
            mode: pendantState ? pendantState.mode : null,
            p: pendantState ? pendantState.p : null,
            pos: pendantState ? pendantState.pos.slice() : null,
            scale: pendantState ? pendantState.scale : null,
            balance: balanceInfo,
            usage: Object.assign({}, usageInfo),
          };
        },
        pendantPop: function () { if (pendantState) pendantPopOut(); },
        pendantRetract: function () { if (pendantState) pendantRetract(); },
        customs: function () {
          return customs.map(function (c) {
            return { id: c.id, name: c.name, kind: c.kind, media: c.media || "image" };
          });
        },
        status: function () {
          return {
            attr: document.body && document.body.getAttribute(ATTR),
            bg: !!document.getElementById(BG_ID),
            video: bgVideoEl ? {
              src: bgVideoSrc ? "set" : "",
              paused: bgVideoEl.paused,
              currentTime: bgVideoEl.currentTime,
              readyState: bgVideoEl.readyState,
            } : null,
            style: !!document.getElementById(STYLE_ID),
            components: document.body && document.body.getAttribute(COMP_ATTR),
            particles: !!document.getElementById(PARTICLES_ID),
            particleCount: particleParts.length,
            portrait: !!document.getElementById(PORTRAIT_ID),
            tape: !!document.getElementById(TAPE_ID),
            tapeStrokes: tapeStrokes.length,
            pendant: !!document.getElementById(PENDANT_ID),
            pendantMode: pendantState ? pendantState.mode : null,
            slotsRegistered: slotsRegistered,
            slotErrors: slotErrors.slice(),
            settings: Object.assign({}, settings),
          };
        },
      };
    } catch (e) { /* ignore */ }

    exports.apply = apply;
    exports.name = PLUGIN_ID;
    exports.inject = ["slots", "uiSession", "uiSession.sessionStatus"];
    exports.VERSION = VERSION;
    return module.exports;
  },
});
