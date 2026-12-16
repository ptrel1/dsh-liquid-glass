# dsh-liquid-glass · DSH 液态玻璃（维护版 fork）

DeepSeek Harness（DSH）Web 皮肤：在官方**浅色 / 深色 / 跟随系统**之上叠加壁纸，以及可选的液态玻璃岛。

对照官方基线：DeepSeek Harness **0.3.0**（本 fork 最初基线 `47f943859bef60e4160492346772ded9b24f765a`；0.3.0 适配见下方「四、DSH 0.3.0 适配」）。

> ## ⚠️ 这是 fork，不是原版
>
> 上游 [xingyingyuzhui/dsh-liquid-glass](https://github.com/xingyingyuzhui/dsh-liquid-glass)
> 自 2026-08-15（`573a81d`）后**已停更**。本仓库在其基础上修复缺陷并新增能力，
> **代码已大幅偏离**，不保证与上游行为一致。
>
> **安装请用本仓库，不要用上游。** 改动清单见下方「本 fork 的改动」。

## 预览

| 冰原 | 深水 |
| --- | --- |
| ![冰原壁纸下的新会话](docs/preview/ice-hero.jpg) | ![深水壁纸下的对话](docs/preview/deepwater-chat.jpg) |

| 设置 | 自定义壁纸 |
| --- | --- |
| ![设置里选择壁纸](docs/preview/settings.jpg) | ![导入的自定义壁纸](docs/preview/custom-wallpaper.jpg) |

## 功能

- **壁纸预设**：冰原（浅色）、深水（深色），也可导入自己的图
- **壁纸透明度**：只改壁纸本身，不糊整张图
- **玻璃模糊**：只糊每个玻璃岛背后那一层（侧栏、标题、正文、输入区）
- **壁纸模糊（亚克力）**：给壁纸本身加磨砂，做出亚克力底材质感。与「玻璃模糊」独立，可只糊壁纸不糊玻璃岛
- **液态玻璃开关**：关材质后官方表面回来，壁纸可以继续留着
- **不抢官方几何**：会话滚动仍由 `data-conversation-scroll` 管，输入区 sticky 不改

## 安装

前置：已安装 DSH（`dsh web` 可运行）。

```sh
dsh plugin --profile web add github:ptrel1/dsh-liquid-glass
```

装完**重启 DSH**（`dsh web`），然后打开 **设置 → 通用 → Liquid Glass**。

## 使用

| 控件 | 作用 |
| --- | --- |
| Wallpaper | 预设 / 导入。滑杆只改壁纸透明度。 |
| Glass blur | 每个玻璃岛背后的 backdrop blur。壁纸保持清晰。 |
| Wallpaper blur | 壁纸图片自身的模糊（亚克力磨砂）。0 = 清晰，建议 8~16；超过 16 细节全糊。 |
| Liquid Glass | 开/关材质。关了恢复官方表面，壁纸可单独留着。 |

⚠️ **两个模糊互不影响**：`Glass blur` 作用于玻璃岛背后（backdrop-filter），`Wallpaper blur` 作用于壁纸图片本身（filter）。旧的壁纸模糊存储键不再读取，也不会自动映射到新的 `dsh-liquid-glass.wallpaper.blur`。

## 配置持久化与多设备同步

**配置存在服务端，不是浏览器本地。** 所有客户端共享同一份。

```
$DSH_HOME/liquid-glass/config.json
```

| 存储位置 | 内容 | 原因 |
| --- | --- | --- |
| **服务端**（上述文件） | 开关、皮肤、壁纸预设、玻璃模糊、壁纸透明度 | 统一风格，多端一致 |
| **浏览器本地** | 自定义壁纸图片 | 图片体积大，且只对当前设备有意义 |

对应接口：`GET/PUT /api/dsh-liquid-glass/config`

**升级注意**：从旧版本升级时会**自动迁移** —— 首次加载若服务端配置为空，
会把浏览器里已有的设置上报一次，无需重新配置。

### 自定义壁纸也跨设备同步

导入的图片会上传服务端，其他设备**自动下载一次**，之后走浏览器缓存。

```
$DSH_HOME/liquid-glass/wallpapers/
  ├── index.json           清单（{id: {hash, ext}}）
  └── <内容哈希>.jpg        原图
```

**不会重复下载**：图片按内容哈希命名，URL 带指纹，响应头设
`cache-control: public, max-age=31536000, immutable`。
内容变 ⇒ 哈希变 ⇒ URL 变 ⇒ 自动失效重取。

> 本地仍保留一份副本：服务端不可达时壁纸照常显示。


## 本 fork 的改动（相对上游 573a81d）

共 13 个提交。分三类：

### 一、修复上游缺陷

| 问题 | 根因 | 修法 |
|---|---|---|
| 过程步骤文字被「挖空」、滚动卡顿 | `clip-path: inset()` 用**视口坐标差值**当元素自身裁剪量，实测达 17820px | 移除内容列动态 clip-path（滚动容器已有 `overflow:auto`）|
| 过程步骤文字不可见 | `--lg-text-primary` 硬编码，与宿主实际主题不一致，对比度仅 1.12 | 改为 `var(--dsw-alias-label-primary, 原值)` |
| 移动端滑动「不跟手」 | 8 处 `backdrop-filter: url(#lg-...)` 是 SVG 引用滤镜，移动 GPU 逐帧重算 | `@media (max-width: 800px)` 降级为原生 `blur()` |
| 左右背景色调分界 | 正文区有**三层**元素共用 `--dsw-alias-bg-base`，侧栏只有一层，差异被 wash 指数放大 | wash 回退固定值，可读性改由玻璃岛自身不透明度承担 |

### 二、新增能力

| 能力 | 说明 |
|---|---|
| **配置服务端持久化** | 原配置只存 `localStorage`，每个客户端各配一遍。现存 `$DSH_HOME/liquid-glass/config.json`，多端共享 |
| **跨设备实时同步** | 每 2s 探一次 revision，变了才拉全量。设备 A 改设置，设备 B 自动跟随 |
| **自定义壁纸同步** | 图片存服务端，按内容 sha256 命名 + `immutable` 缓存，不重复下载 |
| **明暗按实际显示效果判断** | 自定义图原本没有 tone，永远回退宿主主题。现按「图亮度 × 不透明度 + 底层亮度 ×(1-不透明度)」实时推算 |

### 三、代码结构

`storage.js` 由 445 行拆为 3 个模块：

```
src/client/
  ├── luminance.js    纯函数：亮度测量 + tone 推算（无副作用）
  ├── storage.js      本地读写 + 服务端 config 同步
  └── sync-queue.js   写入队列 + revision 轮询（带 stop）
```

### 四、DSH 0.3.0 适配（v0.14.0 ~ v0.14.5，20261215）

DSH 0.3.0 改了会话区/头部的 DOM 命名，并新增右侧栏（dockkit）。旧选择器失配后，
正文岛、标题岛会退回官方直角底，右侧栏则完全没有玻璃材质 —— 观感就是"很多尖角"。
本版按 0.3.0 DOM 对齐：

| 面 | 0.2.x（旧） | 0.3.0（新） |
|---|---|---|
| 会话根（正文/hero 岛）| `[data-slot='conversation'] > [data-phase]` | `[data-slot='main.conversation'] > [data-phase]` |
| 头部（标题岛）| `[data-slot='conversation.session.header'] > header` | `[data-slot='conversation.header'] > header` |
| Trajectory 覆盖层 | `[data-conversation-composer-overlay]` | `[data-composer-overlay]` |
| 右侧栏（新增）| 无 | `[data-sidebar-right-panel]::before` 玻璃岛：28px shell 圆角 + 8px gutter + blur；内层 `[data-dockkit-*]` 透明 |

- 选择器与运行时查询同步更新：`css/conversation-pane.js`、`css/conversation-title.js`、
  `css/conversation-scroll.js`、`css/cards.js`、`css/a11y.js`、`metrics.js`、`optics-measure.js`
- 新增 `src/client/css/rightbar-island.js`（三栏共用同一套圆角/材质语言）
- 测试 fixtures 升级为 0.3.0 DOM（`test/fixtures/dsh-0.3.0*.html`），契约测试同步改选择器
- v0.14.1 顶部几何修正：0.3.0 header 高 76px 且 tabs/激活下划线贴底，标题岛 `--lg-title-foot` 从 8px 改 0px 包住 tabs 栏；滚动容器 `clip-path` 顶部 inset 从 `--lg-pane-gutter`(8px) 改 `--lg-island-gap`(3px)，与正文岛顶（79px）重合，消除顶行被横切悬空
- v0.14.2 描边修正：标题岛/右栏 `::before` 去掉与 `border-radius` 同半径的 `clip-path`，避免圆角处 1px 描边被裁掉一半（视觉上四边断续）
- v0.14.3 右栏高度修正：不覆写官方 `.P3OORG_panel` 的 `position:absolute`（此前写成 `relative` 导致面板退回内容高度 642px，玻璃岛只画到中段）
- v0.14.4 右栏关闭态修正：玻璃岛 `::before` 只挂在 `[data-sidebar-right-open]` 上（关闭时官方面板仍留在 DOM 里，否则会盖住会话发糊）
- v0.14.5 隐藏右栏官方分隔线：dockkit 第 0 列 tabHost 的 0.5px `border-left` 设为透明（玻璃岛已有自己的描边）
- ⚠️ 本版 CSS 按 0.3.0 写入，不再匹配 0.2.x 的 `conversation` 槽名（在 0.2.x 上会退回官方表面）

## 与上游的关系

- 已向上游提交 issue #6 与 PR #7（仅含第一个修复），**作者未处理**
- 上游自 2026-08-15 停更，后续修复不会回流
- 本 fork 完整包含上游全部提交（`git rev-list 573a81d --not HEAD` 为空）

## 工作原理

| 面 | 文件 | 说明 |
| --- | --- | --- |
| Host | `host.js` | 托管冰原 / 深水 JPEG。哈希 URL 一年 `immutable`，legacy URL `no-cache`。 |
| Client | `client.js` | `__ModuleLoader__` bundle：设置行 + 壁纸层 + 玻璃岛 CSS。源码在 `src/client/`，`client.js` 由 `npm run build` 生成。 |

CSS 只挂在 `body[data-dsh-liquid-glass]` 下。模糊只发生在各岛 `::before`，不糊壁纸、body 或官方滚动容器。

## 卸载

```sh
dsh plugin --profile web remove dsh-liquid-glass
```

然后重启 `dsh web`。

## 开发

```sh
# 改 src/client/ 后重新生成 client.js
npm run build
npm test          # 只读检查，生成物过期会失败

# 本地验证
dsh plugin --profile web add file:/absolute/path/to/dsh-liquid-glass
# 或
dsh plugin --profile web add link:/absolute/path/to/dsh-liquid-glass
```

不要手改 `client.js` 和 `src/client/generated-optics-fallbacks.js`。

## License

MIT
