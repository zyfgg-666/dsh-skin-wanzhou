import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { resolveAssetPath, mimeFor, parseBalance, ASSET_PREFIX, BALANCE_ROUTE, CONFIG_ROUTE, name, inject } from "../lib/index.js";

const ROOT = "/srv/plugin/assets";

test("合法壁纸路径解析到 assets 内", () => {
  assert.equal(resolveAssetPath(ASSET_PREFIX + "/wp05.jpg", ROOT), ROOT + "/wp05.jpg");
  assert.equal(
    resolveAssetPath(ASSET_PREFIX + "/thumbs/wp11.jpg", ROOT),
    ROOT + "/thumbs/wp11.jpg",
  );
});

test("目录穿越一律拒绝", () => {
  assert.equal(resolveAssetPath(ASSET_PREFIX + "/../package.json", ROOT), null);
  assert.equal(resolveAssetPath(ASSET_PREFIX + "/thumbs/../../lib/index.js", ROOT), null);
  assert.equal(resolveAssetPath(ASSET_PREFIX + "/%2e%2e/package.json", ROOT), null);
  assert.equal(resolveAssetPath(ASSET_PREFIX + "/..%2fsecret.jpg", ROOT), null);
});

test("非本插件前缀 / 绝对路径 / 空名拒绝", () => {
  assert.equal(resolveAssetPath("/other/wp03.jpg", ROOT), null);
  assert.equal(resolveAssetPath(ASSET_PREFIX, ROOT), null);
  assert.equal(resolveAssetPath(ASSET_PREFIX + "/", ROOT), null);
  assert.equal(resolveAssetPath(ASSET_PREFIX + "//etc/passwd.jpg", ROOT), null);
  assert.equal(resolveAssetPath(null, ROOT), null);
  assert.equal(resolveAssetPath(ASSET_PREFIX + "/wp05.jpg", null), null);
});

test("只发图片，未知扩展名拒绝", () => {
  assert.equal(resolveAssetPath(ASSET_PREFIX + "/notes.txt", ROOT), null);
  assert.equal(resolveAssetPath(ASSET_PREFIX + "/script.js", ROOT), null);
  assert.equal(mimeFor("wp05.jpg"), "image/jpeg");
  assert.equal(mimeFor("WP05.JPG"), "image/jpeg");
  assert.equal(mimeFor("a.png"), "image/png");
  assert.equal(mimeFor("a.txt"), null);
  assert.equal(mimeFor(null), null);
});

test("host 导出形状正确", () => {
  assert.equal(name, "dsh-skin-wanzhou");
  assert.deepEqual(inject, ["webServer", "connection"]);
});

test("package.json 声明 bundle + client，cordis 清单一致", () => {
  const pkg = JSON.parse(readFileSync(new URL("../package.json", import.meta.url), "utf8"));
  assert.equal(pkg.name, "dsh-skin-wanzhou");
  assert.equal(pkg.dsh.bundle.patch, "./cordis.patch.yml");
  assert.equal(pkg.dsh.client.platform, "web");
  assert.equal(pkg.exports["./client"].default, "./lib/client.js");
  const patch = readFileSync(new URL("../cordis.patch.yml", import.meta.url), "utf8");
  assert.match(patch, /id: dsh-skin-wanzhou/);
});

test("client 三层：token + 结构选择器双写兜底 + 插槽/DOM 注入", () => {
  const client = readFileSync(new URL("../lib/client.js", import.meta.url), "utf8");
  assert.match(client, /--dsw-alias-bg-base/);
  assert.match(client, /data-ds-dark-theme/);
  assert.match(client, /settings\.section/);
  // 第一层 token 全量：圆角/阴影/elevation/字体/组件专属
  for (const tok of ["--dsw-radius-xs", "--dsw-radius-xl", "--dsw-shadow-lv3",
    "--dsw-elevation-panel", "--dsw-elevation-prominent", "--dsw-font-family:",
    "--dsw-specific-sidebar-fill", "--dsw-specific-bubble", "--dsw-specific-input-major"])
    assert.ok(client.includes(tok), tok);
  // 第二层：data 属性与类名子串双写（不写死哈希全名）
  assert.match(client, /\[data-pane='sidebar'\]/);
  assert.match(client, /\[class\*='_sidebarCol'\]/);
  assert.match(client, /\[data-composer-card\]:focus-within/);
  assert.match(client, /\[class\*='_bubble'\]/);
  assert.match(client, /aria-selected='true'/);
  assert.match(client, /::-webkit-scrollbar-thumb/);
  assert.doesNotMatch(client, /\.[A-Za-z0-9]{5,}_sidebarCol/);
  // 第三层：粒子/立绘/插槽/保活，开关默认开
  assert.match(client, /components: true/);
  assert.match(client, /particles: true/);
  assert.match(client, /portrait: true/);
  assert.match(client, /sidebar\.brand\.mark/);
  assert.match(client, /conversation\.hero\.headline/);
  assert.match(client, /若黎明不至，我们便踏碎长夜/);
  assert.match(client, /MutationObserver/);
  assert.match(client, /组件美化/);
  // 街头风：斜切角/硬投影/警示带/半调网点/挂牌，旧玻璃设计无残留
  assert.match(client, /clip-path:polygon/);
  assert.match(client, /repeating-linear-gradient\(45deg,#ffd60a 0 21\.2px,#0b0b0d 21\.2px 42\.4px\)/);
  assert.match(client, /radial-gradient\(var\(--wz-halftone\)/);
  // 侧栏贴边无缝：无 margin/clip/filter（filter/clip 会困住 Windows 标题栏 fixed 收起按钮）
  assert.match(client, /margin:0;border-radius:0;border:none;border-right:2px/);
  assert.doesNotMatch(client, /margin:12px -12px/);
  // 立绘可拖动/手柄缩放/捏合/持久/重置
  assert.match(client, /wz-portrait-handle/);
  assert.match(client, /dsh-skin-wanzhou:portrait/);
  assert.match(client, /resetPortraitBox/);
  assert.match(client, /SUNBRINGER \/\/ 挽昼/);
  assert.match(client, /#ffd60a/);
  assert.match(client, /wz-hero-headline/);
  // 圆角方形眼睛图标：品牌/设置页/收起挂签共用，package.json icon 指向根目录副本
  assert.match(client, /icon\.png/);
  assert.match(client, /borderRadius: "22%"/);
  assert.ok(existsSync(new URL("../assets/icon.png", import.meta.url)), "assets/icon.png");
  assert.ok(existsSync(new URL("../icon.png", import.meta.url)), "icon.png");
  assert.equal(JSON.parse(readFileSync(new URL("../package.json", import.meta.url), "utf8")).icon, "./icon.png");
  // DSH 元信息校验：icon 必须 ≤256KiB（根目录与 assets 副本都算）
  for (const p of ["../icon.png", "../assets/icon.png"]) {
    const size = readFileSync(new URL(p, import.meta.url)).length;
    assert.ok(size < 256 * 1024, `${p} ${size}B exceeds 256KiB`);
  }
  // 收起态是眼睛挂签，不再是「挽」字方块
  assert.match(client, /wz-portrait-eye/);
  assert.doesNotMatch(client, /content:'挽'/);
  // 收起态固定 48px：!important 压过展开内联尺寸 + applyCollapsedBox 同步内联
  assert.match(client, /\.wz-collapsed\{width:48px!important;height:48px!important/);
  assert.match(client, /applyCollapsedBox/);
  // 立绘照片可自选：上传/链接/恢复默认，仅存本机 IndexedDB
  assert.match(client, /setPortraitPhotoFromFile/);
  assert.match(client, /setPortraitPhotoFromUrl/);
  assert.match(client, /resetPortraitPhoto/);
  assert.match(client, /portrait-photo/);
  assert.match(client, /立绘照片/);
  // 警示带：真黑黄条纹宽带，SVG 矢量带面（平滑边缘无锯齿）+ DIY 笔刷。
  // 条纹印在带子上：本地坐标生成，分界线与带边夹角恒定 45°、沿带长
  // 每色 30，禁止屏幕固定 pattern（不同朝向夹角会不一致）。
  assert.doesNotMatch(client, /<pattern|patternTransform|url\(#wz-tape-pattern/);
  assert.match(client, /TAPE_STRIPE_ANGLE = 45/);
  assert.match(client, /TAPE_STRIPE_SEG = 30/);
  assert.match(client, /k \* TAPE_STRIPE_SEG \+ v \* TAPE_STRIPE_COT/);
  assert.match(client, /tapeFrameAt/);
  assert.match(client, /tapeLocalPoint/);
  assert.match(client, /clipPath/);
  assert.match(client, /data-wz-tape-stripe="black"/);
  assert.match(client, /fill="#ffd60a"/);
  assert.match(client, /fill="#0b0b0d"/);
  assert.match(client, /shape-rendering="geometricPrecision"/);
  assert.match(client, /tapeBandPoints/);
  assert.match(client, /tapeSmoothPoints/);
  assert.match(client, /警示带 DIY/);
  assert.match(client, /随意/);
  assert.match(client, /直线/);
  assert.match(client, /橡皮/);
  assert.match(client, /dsh-skin-wanzhou:tape/);
  assert.match(client, /touchAction: "none"/);
  assert.doesNotMatch(client, /linear-gradient\(82deg/);
  assert.doesNotMatch(client, /backdrop-filter|悬浮玻璃|辉光|黎明光尘|wz-portrait-float/);
  assert.match(client, /印刷网点粒子/);
  assert.match(client, /挂牌立绘卡/);
});

test("壁纸集 = 5 张适配官方图 + 1 张署名同人图 + 10 张动态，默认窗边抱光，素材齐全", () => {
  const client = readFileSync(new URL("../lib/client.js", import.meta.url), "utf8");
  const ids = [...client.matchAll(/\{ id: "((?:wp|fan|dyn)\d+)", name:/g)].map((m) => m[1]);
  assert.deepEqual(ids, ["wp05", "wp08", "wp06", "wp02", "wp11", "fan01", "dyn01", "dyn02", "dyn03", "dyn04", "dyn05", "dyn06", "dyn07", "dyn08", "dyn09", "dyn10"]);
  assert.match(client, /\{ id: "fan01", name: "电竞房双人", fan: "非凌动" \}/);
  assert.match(client, /同人 © /);
  assert.match(client, /bg: "wp05"/);
  for (const id of ids) {
    const ext = id.startsWith("dyn") ? ".mp4" : ".jpg";
    assert.ok(existsSync(new URL("../assets/" + id + ext, import.meta.url)), id);
    assert.ok(existsSync(new URL("../assets/thumbs/" + id + ".jpg", import.meta.url)), id + " thumb");
  }
  assert.match(client, /video: "\.mp4"/);
  const notice = readFileSync(new URL("../NOTICE.md", import.meta.url), "utf8");
  for (const name of ["revvy", "翩翩", "璃落天", "arelepp02", "TruFas_", "Nano", "作者未确认", "邦布帮", "HQM ACG Music"]) assert.match(notice, new RegExp(name));
  // 直铺：单层 cover，无镜像/羽化/填充残留
  assert.match(client, /background-size:cover/);
  assert.doesNotMatch(client, /flip|wz-bg-|wz-side|mask-image|scaleX/);
});

test("同人图署名在 NOTICE 与 README，版本三处一致", () => {
  const notice = readFileSync(new URL("../NOTICE.md", import.meta.url), "utf8");
  const readme = readFileSync(new URL("../README.md", import.meta.url), "utf8");
  for (const doc of [notice, readme]) {
    assert.match(doc, /非凌动/);
    assert.match(doc, /bilibili\.com\/opus\/1282032245961392133/);
  }
  assert.match(notice, /立即移除|request removal/);
  const pkg = JSON.parse(readFileSync(new URL("../package.json", import.meta.url), "utf8"));
  const client = readFileSync(new URL("../lib/client.js", import.meta.url), "utf8");
  const host = readFileSync(new URL("../lib/index.js", import.meta.url), "utf8");
  assert.equal(pkg.version, "0.8.3");
  assert.match(client, /VERSION = "0\.8\.3"/);
  assert.match(host, /VERSION = "0\.8\.3"/);
});

test("自定义壁纸：本地存储、上传/链接、删除回落", () => {
  const client = readFileSync(new URL("../lib/client.js", import.meta.url), "utf8");
  assert.match(client, /indexedDB\.open\("dsh-skin-wanzhou"/);
  assert.match(client, /dsh-skin-wanzhou:customs/);
  assert.match(client, /CUSTOM_ID_RE/);
  assert.match(client, /accept: "image\/\*,video\/mp4/);
  assert.match(client, /addCustomFromFile/);
  assert.match(client, /addCustomFromUrl/);
  assert.match(client, /removeCustom/);
  assert.match(client, /自定义壁纸仅保存在本机浏览器，不随插件分发/);
  // 选中自定义被删/不存在时回落默认
  assert.match(client, /bg: DEFAULTS\.bg/);
});

test("动态壁纸：video 背景、暂停/减动效、自定义视频上限", () => {
  const client = readFileSync(new URL("../lib/client.js", import.meta.url), "utf8");
  assert.match(client, /createElement\("video"\)/);
  assert.match(client, /object-fit:cover/);
  assert.match(client, /playsInline = true/);
  assert.match(client, /prefers-reduced-motion/);
  assert.match(client, /visibilitychange/);
  assert.match(client, /VIDEO_MAX_BYTES = 50 \* 1024 \* 1024/);
  assert.match(client, /addCustomVideoFile/);
  assert.match(client, /captureVideoThumb/);
  assert.match(client, /"动态"/);
  assert.equal(mimeFor("dyn01.mp4"), "video/mp4");
  assert.equal(mimeFor("dyn01.webm"), "video/webm");
  assert.equal(resolveAssetPath(ASSET_PREFIX + "/dyn01.mp4", ROOT), ROOT + "/dyn01.mp4");
});

test("互动挂件：素材、行为、余额代理、本轮花费", () => {
  const client = readFileSync(new URL("../lib/client.js", import.meta.url), "utf8");
  const host = readFileSync(new URL("../lib/index.js", import.meta.url), "utf8");
  for (const f of ["pendant-look.webp", "pendant-wink.webp", "pendant-charm.webp"])
    assert.ok(existsSync(new URL("../assets/" + f, import.meta.url)), f);
  assert.equal(mimeFor("pendant-look.webp"), "image/webp");
  assert.match(client, /pendant: true/);
  assert.match(client, /互动挂件/);
  assert.match(client, /dsh-skin-wanzhou:pendant/);
  assert.match(client, /pendantPopOut/);
  assert.match(client, /pendantRetract/);
  assert.match(client, /wz-pendant-cord/);
  assert.match(client, /本轮对话 · 估算/);
  assert.match(client, /还剩余额/);
  assert.match(client, /填入 API Key 显示余额/);
  assert.match(client, /turn-tail/);
  assert.match(client, /tokenUsage/);
  assert.match(client, /costForUsage/);
  assert.match(client, /uiSession/);
  // 余额代理：host 路由 + key 只存 host config、只回尾号
  assert.equal(BALANCE_ROUTE, "/api/dsh-skin-wanzhou/balance");
  assert.equal(CONFIG_ROUTE, "/api/dsh-skin-wanzhou/config");
  assert.match(host, /user\/balance/);
  assert.match(host, /keyTail/);
  assert.match(host, /0o600/);
  assert.doesNotMatch(host, /console\.log/);
  const bal = parseBalance({ is_available: true, balance_infos: [
    { currency: "CNY", total_balance: "3.24", granted_balance: "0.00", topped_up_balance: "3.24" }] });
  assert.deepEqual(bal, { isAvailable: true, currency: "CNY", total: 3.24, granted: 0, toppedUp: 3.24 });
  assert.equal(parseBalance(null), null);
  assert.equal(parseBalance({ balance_infos: [] }), null);
  const notice = readFileSync(new URL("../NOTICE.md", import.meta.url), "utf8");
  assert.match(notice, /闪光三重奏/);
  assert.match(notice, /pendant-look\.webp/);
});
