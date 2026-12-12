# 纸上诗词（纸上山河）

> **统编版小学 1~6 年级 111 首古诗词 · 3D 纸雕立体书**  
> 纯 Three.js 分层纸片 + 视差景深 + 逐幕动画 + 词级多音字定音朗读，支持网页按需加载、离线单文件分享与 Android 平板离线 App。

---

## 项目亮点

- **小学 1~6 年级 111 首全覆盖**：严格对齐部编版（统编版）人教社小学语文一至六年级上下册全 12 册古诗词。
- **真正分层 3D 纸雕舞台**：每首诗按诗句分幕推进（含跨昼夜/跨空间多场景切换），带自由拖动视差、讲解模式与右侧竖排诗句立牌。
- **多音字词级定音朗读**：内置 `build/pron.json` 古诗多音字词级替换总表与 `build/check_polyphone.py` 机械安检门，全站统一标准女声朗读，避免古诗按现代白话误读；讲解播完后自动同步切幕完整通读全诗。
- **一源两出 + 平板离线 App**：
  - `dist/web/`：按需加载纯静态网页版（入口仅 `3.4 KB`，0 外网依赖，可直接挂接静态托管 / 微信公众号）；
  - `dist/share/`：按年级分册自包含离线单文件 HTML（13~48 MB/册，断网双击即看）；
  - `android/`：零第三方依赖纯原生 Android WebView 离线壳子，内置本地回环静态服务，支持平板横屏全屏离线秒开全部 111 首。

---

## 直接下载体验（无需配置环境）

前往本仓库 **[Releases (v1.0.1)](../../releases/tag/v1.0.1)** 页面即可直接下载以下 **13 个离线成品**：

- **Android 平板离线全集版（内置全部 111 首）**：
  - `zhishangshici-all-v1.0.1.apk`
- **分年级离线 HTML 单文件（12 册齐全，电脑/手机/平板浏览器断网直接打开）**：
  - 一年级：`zhishangshici-grade1a.html`（一年级上）、`zhishangshici-grade1b.html`（一年级下）
  - 二年级：`zhishangshici-grade2a.html`（二年级上）、`zhishangshici-grade2b.html`（二年级下）
  - 三年级：`zhishangshici-grade3a.html`（三年级上）、`zhishangshici-grade3b.html`（三年级下）
  - 四年级：`zhishangshici-grade4a.html`（四年级上）、`zhishangshici-grade4b.html`（四年级下）
  - 五年级：`zhishangshici-grade5a.html`（五年级上）、`zhishangshici-grade5b.html`（五年级下）
  - 六年级：`zhishangshici-grade6a.html`（六年级上）、`zhishangshici-grade6b.html`（六年级下）

---

## 目录结构

```text
.
├── catalog.json              # 111 首全集目录索引
├── core/                     # Three.js 引擎、样式、诗卡渲染与交互壳子
├── poems/
│   └── <poem_id>/            # 每首诗完全独立
│       ├── manifest.json     # 诗目元数据、资源与语音映射
│       ├── poem.js           # 分层舞台、机位与分幕动画
│       ├── assets/           # 分层纸雕贴图（WebP）
│       └── voice/            # 预生成普通话朗读音频（MP3）
├── build/
│   ├── pron.json             # 古诗多音字词级定音总表
│   ├── check_polyphone.py    # 多音字事前安检脚本
│   ├── generate_tts.py       # 统一语音生成入口（edge-tts）
│   ├── check_cam_path.js     # 机位单调性机械检查
│   ├── build_web.js          # 打包按需加载网页版 → dist/web/
│   └── build_single.js       # 打包离线单文件 HTML → dist/share/
└── android/                  # Android 平板离线 WebView 外壳与打包脚本
```

---

## 本地运行与构建

> **提示**：仓库不含构建产物（`dist/` 已在 `.gitignore` 中忽略）。**想直接用请前往 [Releases](../../releases) 下载成品；想修改内容或二次开发才需要 clone 并用 Node.js 构建。**

### 1. 构建并本地预览全集网页版（需要 Node.js）

```bash
# 构建按需加载网页版到 dist/web/
node build/build_web.js

# 启动本地静态服务器（Python 3）
python -m http.server 8080 -d dist/web
# 浏览器打开 http://127.0.0.1:8080/
```

### 2. 打包按年级离线单文件 HTML

```bash
# 按年级打包
node build/build_single.js --grade=一年级上

# 检查全库机位与多音字
node build/check_cam_path.js
PYTHONUTF8=1 python build/check_polyphone.py
```

### 3. 构建 Android 平板离线 APK

需要本机已配置 `JAVA_HOME`（JDK 17/21）与 `ANDROID_HOME`（含 `build-tools` 与 `platforms/android-35`），先运行 `node build/build_web.js`，再执行：

```powershell
powershell -ExecutionPolicy Bypass -File android/build_apk.ps1
```

产物输出至 `dist/纸上山河-全集.apk`。

---

## 开源协议（双协议）

- **源代码**：采用 **MIT License** 开源，详见 [LICENSE](./LICENSE)。
- **美术插画与语音素材（`poems/*/assets/`、`poems/*/voice/`）**：采用 **CC BY-NC-SA 4.0（署名-非商业性使用-相同方式共享）**，详见 [LICENSE-ASSETS.md](./LICENSE-ASSETS.md)，欢迎个人学习、亲子阅读与公益教学使用，**未经授权禁止任何商业售卖或营利机构转售**。
