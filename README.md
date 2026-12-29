<p align="center">
  <img src="icon.png" width="112" height="112" alt="挽昼异色瞳图标">
</p>

<h1 align="center">挽昼皮肤 · dsh-skin-wanzhou</h1>

<p align="center">
  <b>若黎明不至，我们便踏碎长夜。</b><br>
  给 DeepSeek Harness（DSH）换上《绝区零》「挽昼」主题：官方与同人壁纸直铺、动态壁纸、<br>
  绝区零街头风组件、可 DIY 的黑黄警示带、挂牌立绘，还有拉一下就会 wink 的互动挂件。
</p>

<p align="center">
  <img src="https://img.shields.io/badge/version-v0.8.3-ffd60a" alt="version v0.8.3">
  <img src="https://img.shields.io/badge/license-MIT-blue" alt="MIT License">
  <img src="https://img.shields.io/badge/DSH-%3E%3D0.3.0--rc.1%20%3C0.5.0-black" alt="DSH >=0.3.0-rc.1 <0.5.0">
  <img src="https://img.shields.io/badge/profile-web%20%2F%20desktop-35c4ff" alt="web / desktop profile">
  <img src="https://img.shields.io/badge/theme-dark%20%2B%20light-ff3b30" alt="dark + light">
</p>

<p align="center"><i>A Zenless Zone Zero Sunbringer skin for DeepSeek Harness — wallpapers (static / dynamic / custom), street-style components, drawable hazard tape, a hang-tag portrait, and an interactive pendant widget showing round cost + DeepSeek balance.</i></p>

![挽昼皮肤深色首页](docs/showcase-home.jpg)

## ✨ 功能一览

| | 功能 | 说明 |
|---|---|---|
| 🖼️ | **静态壁纸** | 5 张官方壁纸（窗边抱光默认 / 晨光回眸 / 夜店泡泡糖 / 车窗探头 / 沙发游戏局·超宽）+ 1 张署名同人图，构图天然适配窗口、脸在右侧不被侧边栏挡 |
| 🎬 | **动态壁纸** | 10 张视频循环壁纸（晴空特写 / 破晓之时 / 三人主视觉 / 意象影画 / 剪影预言 / 剪影巨剑 / 蕾米埃尔×挽昼 / 世界定格帧竖屏 / Triple Threat EP 截段 / 三人超分），静音自动播放、切后台暂停、减弱动态效果时只显静帧 |
| 📤 | **自定义壁纸** | 上传图片 / 视频（mp4/webm ≤50MB）或粘贴直链，多张可选可删，仅存本机浏览器 |
| 🧱 | **街头风组件** | 实心近黑/纸白面板、斜切角、零模糊硬投影、半调网点、贴纸气泡、粗边输入框、警示色新建按钮与选中会话、方滚动条；深浅双主题跟随 DSH 外观 |
| 🚧 | **警示带 DIY** | 黑黄条纹警示带穿插整个侧边栏；设置页里用笔刷自己画（随意 / 直线两种，橡皮、带宽、撤销、清空、恢复默认），实时同步真实侧边栏 |
| 🏷️ | **挂牌立绘卡** | 纸白粗边 + 警示色底签「SUNBRINGER // 挽昼」；可拖动、拖角/双指缩放、点击收起为 48px 眼睛小挂签；照片可自选上传/直链 |
| 🔔 | **互动挂件 · 闪光三重奏** | 星形挂坠黑绳垂在右边缘摆动；拉动挂坠看板探出、三只挽昼看着你，松手弹簧跳出并 wink，菜单区显示**本轮对话花费估算 + 还剩余额**；可拖动、缩放、记住位置 |
| ✨ | **印刷网点粒子** | 警示色与纸白小方点缓缓上升（可关） |
| 🎛️ | **完整设置页** | 总开关、组件/粒子/立绘/挂件开关、壁纸点选、压暗/模糊/面板不透明度、强调色（黎明金 / 异瞳蓝 / 挽昼红）、恢复默认，全部即时生效并记住 |

> **直铺、零图片处理**：壁纸 `cover` 直接铺满整个窗口，不镜像、不羽化、不模糊填充，没有接缝；选的都是脸在右侧的构图，侧边栏压住的只有背景。16:9 图在 16:10 窗口左右各裁约 5% 边缘背景，16:9 窗口零裁切。

## 📸 效果展示

| 互动挂件（拉挂坠跳出 + 余额窗口） | 设置页（壁纸 / 滑杆 / 开关） |
|---|---|
| ![互动挂件](docs/showcase-pendant.jpg) | ![设置页](docs/showcase-settings.jpg) |

| 警示带 DIY（自己画侧边栏警示带） | 动态壁纸（晴空特写） |
|---|---|
| ![警示带 DIY](docs/showcase-hazard-diy.jpg) | ![动态壁纸](docs/showcase-dynamic.jpg) |

| 浅色主题（纸白印刷板） | 官方壁纸 · 夜店泡泡糖 |
|---|---|
| ![浅色主题](docs/showcase-light.jpg) | ![夜店泡泡糖](docs/showcase-wallpaper.jpg) |

## 🚀 安装

```sh
# Web 版
dsh plugin --profile web add github:zyfgg-666/dsh-skin-wanzhou

# 桌面版（把 web 换成 desktop）
dsh plugin --profile desktop add github:zyfgg-666/dsh-skin-wanzhou
```

装完**重启 DSH**，到「设置 → 挽昼皮肤」换壁纸、调效果。

- 仓库约 39MB（主要是 10 条动态壁纸视频），首次安装下载需要等一会儿。
- GitHub 直连不通时，可下载 [Release](https://github.com/zyfgg-666/dsh-skin-wanzhou/releases) 的 zip，解压后本地安装：`dsh plugin --profile desktop add <解压路径>`。
- 卸载：`dsh plugin --profile web remove dsh-skin-wanzhou`（桌面版换 `desktop`）。
- 临时停用排查：URL 加 `?noskin=1`；关设置页总开关则完全还原官方外观（含品牌与标题）。

## 🎛️ 使用说明

全部在「设置 → 挽昼皮肤」，即时生效、自动记住：

| 设置 | 作用 |
|---|---|
| 总开关 | 关闭完全还原原生外观 |
| 壁纸网格 | 点选静态 / 动态（带「动态」徽标）/ 自定义壁纸；下方可上传图片视频或粘贴直链，自定义图右上角 × 删除 |
| 背景压暗 / 背景模糊 / 面板不透明度 | 三个滑杆调壁纸与面板的融合程度（浅色主题自动减轻压暗） |
| 强调色 | 黎明金（柠檬黄）/ 异瞳蓝 / 挽昼红：新建按钮、选中会话、挂牌底签、滚动条一起换色；警示带固定黑黄不跟随 |
| 组件美化 / 印刷网点粒子 / 挂牌立绘卡 / 互动挂件 | 四个独立开关 |
| 警示带 DIY | 侧边栏预设画布上画警示带：随意笔刷（自动平滑）/ 直线笔刷（Shift 吸附 15°）/ 橡皮删整带 / 带宽 14–56px / 撤销 / 清空 / 恢复默认，实时同步真实侧边栏 |
| 立绘照片 | 上传图片或粘贴直链换挂牌照片，可恢复默认；立绘卡本身可拖动、拖右下角缩放、点击收起/展开，设置页可重置位置大小 |
| 挂件余额 API Key | 填 DeepSeek API Key 后挂件显示还剩余额；Key 只存本机 `~/.dsh/dsh-skin-wanzhou/config.json`（权限 0600），界面只显示尾号，只发送给 DeepSeek 余额接口 |
| 挂件大小 / 重置位置 | 50%–150% 缩放；挂件也可直接拖看板移位、拖手柄或双指捏合缩放，点挂坠收起 |

**挂件花费怎么算**：读会话 turn-tail 的 `tokenUsage`，按 DeepSeek 牌价估算（Flash/Pro × 高峰/闲时 × 缓存命中/未命中/输出），面板标注「本轮对话 · 估算」并显示本会话累计；是牌价估算不是账单，节假日闲时未建模，模型档位按路由名是否含 pro 判断。

## 🔧 实现过程 / 原理

纯 JavaScript、无构建步骤，`lib/` 即发布代码。标准 DSH bundle 插件结构：

```
dsh-skin-wanzhou/
├── package.json        # dsh.bundle.patch + dsh.client（platform: web）+ icon
├── cordis.patch.yml    # 把插件插入插件树（没有它装了也不会加载）
├── icon.png            # 256×256 圆角方形异色瞳图标（官方壁纸双眼原图裁切）
├── lib/
│   ├── index.js        # host 半边：资产路由 + 余额代理
│   └── client.js       # 浏览器半边：三层注入 + 设置页 + 挂件/立绘/粒子
├── assets/             # 壁纸 / 动态壁纸 / 挂件图 / 缩略图
└── docs/               # README 效果图
```

### 三层注入（client）

1. **Token 层**：覆盖官方 `--dsw-*` 主题变量（颜色、小圆角、零模糊硬阴影、字体、组件专属色），深色值写在 `body[data-ds-dark-theme]` 下保证特异性压过官方深色 token；全屏 fixed 背景图层 `background-size: cover` 直铺，动态壁纸用单个复用 `<video>`（muted/loop/playsinline，隐藏暂停，`prefers-reduced-motion` 只显静帧）。
2. **结构选择器 CSS**：用 data 属性 + 类名子串双写选择器（如 `[data-pane='sidebar']`、`[data-composer-card]`、`[class*='_bubble']`）按街头风重塑组件形状——侧边栏实心板斜切角、贴纸气泡、警示色块等。DSH 升级改结构时静默失效、不影响功能。
3. **官方插槽 + DOM 注入**：`sidebar.brand.mark/name`（异色瞳标志 + 倾斜 SUNBRINGER 挂签）、`conversation.hero.headline`（「若黎明不至，我们便踏碎长夜」印刷错位硬影）以低 priority 影子官方，关闭即 dispose 还原；canvas 网点粒子、挂牌立绘、互动挂件为 DOM 节点 + MutationObserver 保活，拖拽与点击用移动阈值区分，不挡正常操作。

### 警示带：真·施工带，不是贴图

警示带是 SVG 矢量带面：黄色带面 + 黑色条纹多边形按**带子自身坐标**生成（沿弧长 u、横向 v，分界线 `u − v·cot45° = k·30`），再裁剪进带形。于是条纹分界线与带边夹角恒定 **45°**、沿带长每色等宽 30 单位，带子转到任何方向条纹都跟着转、边缘平滑无锯齿。DIY 笔画（随意笔刷经 Chaikin 平滑成带形、直线笔刷为矩形带）与默认预设共用同一渲染器，编辑器与真实侧边栏完全一致；笔画存 localStorage。

### 互动挂件

看板/挂坠为官方「闪光三重奏」形象图层（看着你 / wink 两态对齐叠放），黑绳用 SVG 路径逐帧连接看板挂点与挂坠环：静止时看板藏在右边缘外、绳子斜垂；拉动时绳绷直、看板跟随、表情变化；松手弹簧动画跳出并 wink；跳出后拖看板或拖挂坠都能移位（移动 <5px 视为点击收起），拖手柄/双指捏合缩放 50%–150%。位置以**右边缘相对锚点**存储，窗口缩小再放大自动回边缘。余额经 host 代理查询，本轮花费由会话 token 用量估算（见上）。

### host 半边

- `webServer` 前缀路由 `/dsh-skin-wanzhou/assets/*` 发壁纸/动态壁纸/挂件文件：目录穿越防护、MIME、长缓存，视频支持 Range 206 分段加载；失败不影响 DSH 启动（fail-open）。
- connection 路由 `/api/dsh-skin-wanzhou/config|balance`：保存/清除 API Key（只回尾号）、代理 DeepSeek `/user/balance`。

### 数据存储与隐私

| 数据 | 存哪 |
|---|---|
| 设置（壁纸选择、滑杆、开关、警示带笔画、挂件/立绘位置大小） | 本机浏览器 localStorage 单键 `dsh-skin-wanzhou:settings` |
| 自定义壁纸 / 立绘照片 | 本机浏览器 IndexedDB，不随插件分发、不上传 |
| DeepSeek API Key | 本机 `~/.dsh/dsh-skin-wanzhou/config.json`（0600），只发给 DeepSeek 余额接口 |

### 兼容与降级

- DSH `>=0.3.0-rc.1 <0.5.0`，web / desktop profile 均可。
- 窄屏（≤900px）立绘卡自动隐藏、挂件宽度钳制在屏内；触摸拖拽/捏合可用。
- 关总开关或 `?noskin=1` 完全还原官方外观；结构选择器失效只丢样式不丢功能。

## ❓ FAQ

**装了找不到皮肤？** 先确认装进了你正在用的 profile（web 和 desktop 是两份配置，装错边看不到），装完要重启 DSH，再去「设置 → 挽昼皮肤」。

**插件市场里搜不到？** 索引投稿合并后市场自动收录；在此之前用上面的 GitHub / 本地 zip 安装命令。

**壁纸会挡住脸吗？** 内置图都选了脸在右侧的构图，侧边栏只压背景；自定义图请选主体偏右的构图。

**余额不显示？** 在设置页填 DeepSeek API Key；不填时挂件只显示本轮花费估算与提示文案。余额 < ¥5 会提醒充值。

**花费数字准吗？** 是按 token 用量 × 官方牌价的估算，标注了「估算」，与实际账单可能有出入（节假日闲时、活动价未建模）。

## 🧪 开发 / 测试

```sh
npm run check   # node --check 两个入口
npm test        # 单元测试（结构 / 资产 / 图标限额 / 警示带条纹规格等）
```

在 DSH 0.4.0-rc.1 本地实测：静态/动态/自定义壁纸切换、深浅主题、组件与粒子、警示带 DIY（画/删/撤销/持久化/45° 条纹）、挂件拉动 wink/拖动/缩放/回边缘、立绘拖动缩放收起/自选照片、390px 窄屏无溢出。

## 🎨 素材与署名

代码 MIT（作者 zyf-666）。本插件为粉丝自制，与 HoYoverse / 米哈游无隶属关系；素材仅供个人非商业使用，作者要求即移除。逐条署名与来源链接见 [NOTICE.md](NOTICE.md)，要点：

- 官方壁纸、世界定格帧、Triple Threat EP 截段、互动挂件「闪光三重奏」形象 © HoYoverse / 米哈游；图标为官方壁纸双眼原图裁切（右眼金黄、左眼蓝青，未重绘）
- 同人图「电竞房双人」© 非凌动（[原作](https://www.bilibili.com/opus/1282032245961392133)）
- 动态壁纸为同人/官方循环：晴空特写动态 revvy、破晓之时原图翩翩/动态璃落天、三人主视觉官方图/动态 revvy、意象影画官方图/动态 arelepp02、剪影预言 © TruFas_、剪影巨剑 © Nano、蕾米埃尔×挽昼作者未确认、三人超分 © HQM ACG Music

## License

[MIT](LICENSE) © zyf-666（代码部分；素材版权归各自作者，见 NOTICE.md）
