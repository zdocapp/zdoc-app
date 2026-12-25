<div align="center">

<img src="crates/app/assets/icon/teams-fast-256.png" alt="Rusty Teams 徽标" width="112">

# Rusty Teams

**使用 Rust 编写的原生 Microsoft Teams 客户端。支持 Windows、Linux 和 macOS，登录即用。**

[![Rust](https://img.shields.io/badge/Rust-2024-dea584?logo=rust&logoColor=white)](https://www.rust-lang.org/)
[![GPUI](https://img.shields.io/badge/UI-GPUI-c4642d)](https://www.gpui.rs/)
[![Platform](https://img.shields.io/badge/platform-Windows%20%7C%20Linux%20%7C%20macOS-3b3b3b)](#platforms)
[![License: MIT](https://img.shields.io/badge/license-MIT-2ea043)](LICENSE)
[![Discord](https://img.shields.io/badge/chat-Discord-5865f2?logo=discord&logoColor=white)](https://discord.gg/SPQQp3DCH)

[安装](#install) · [功能特性](#features) · [工作原理](#how-it-works) · [路线图](ROADMAP.md) · [Discord](https://discord.gg/SPQQp3DCH)

<a href="https://youtu.be/TbThfI_MqEI"><img src="site/assets/img/promo-youtube.jpg" alt="YouTube 上的 Rusty Teams 产品导览" width="800"></a>

</div>

> [!NOTE]
> 非官方项目，与 Microsoft 无任何关联。本客户端使用与 Teams 网页版相同的 Web API，该 API 可能随时发生变化。

## 安装

```sh
# Linux and macOS (recommended)
curl -fsSL https://rusty-teams.app/install.sh | sh

# macOS with Homebrew
brew tap danieldaeschle/rusty-teams https://github.com/danieldaeschle/rusty-teams
brew install --cask danieldaeschle/rusty-teams/rusty-teams

# Nightly build of main
curl -fsSL https://rusty-teams.app/install.sh | sh -s -- --nightly
```

在 Windows 上，请运行 [Releases](https://github.com/danieldaeschle/rusty-teams/releases) 中的安装程序。然后使用你的工作账号登录：无需注册，因此同样适用于企业租户。

> [!NOTE]
> macOS 应用尚未完成公证（[#876](https://github.com/danieldaeschle/rusty-teams/issues/876)），因此 macOS 会拦截首次启动。请在系统设置 > 隐私与安全性中点击“仍要打开（Open Anyway）”予以放行。

每夜构建版会自动更新至更新的每夜构建版，并在正式版发布后升级至下一正式版本。通过 Homebrew 安装的版本使用 `brew upgrade` 更新。

## 功能特性

<details>
<summary><b>聊天与频道</b></summary>

- 置顶排序、聊天文件夹、隐藏团队、静音会话及会议聊天分组
- 还原 Teams 原生频道帖子体验：每帖一张卡片、最新回复、内联回复、带主题的帖子
- 频道标签页、“共享”标签页、按频道独立配置通知
- 已读回执、正在输入提示、在线状态、个人状态及状态消息
- 汇总消息、@提及与表情回应的活动动态流
- 离线全文搜索、`Ctrl+K` 快速切换器

</details>

<details>
<summary><b>消息与编辑器</b></summary>

- 发送、编辑、删除、表情回应、引用回复、转发、收藏、置顶、@提及
- 图片、文件、链接预览、GIF 动图、贴纸、自适应卡片（Adaptive Cards）
- 支持 Markdown 快捷语法的富文本、表情选择器、`:thumbsup:` 风格短代码
- 定时发送（`Ctrl+Shift+Enter`），草稿在重启后依然保留
- 支持 Teams 快捷键，按 `Ctrl+.` 查看全部快捷键列表

</details>

<details>
<summary><b>通话与会议</b> <i>（仍不稳定）</i></summary>

可能出现音视频中断、加入失败或崩溃。重要通话请同时备好 Teams 网页版或官方客户端。

- 一对一及群组通话、来电弹窗提醒、活动动态中的未接来电记录
- 直接从会议聊天加入会议：等候室、参会者名单、发言指示器
- 视频通话、屏幕共享、背景虚化、实时字幕
- 组织者控制项：准入、静音、置顶、设为焦点、移除参会者
- 浏览其他聊天时可切换为迷你悬浮窗
</details>

<details>
<summary><b>日历</b></summary>

- Outlook 日历，支持按需与 Google Calendar 账号合并展示

</details>

<details>
<summary><b>Agent（MCP）</b></summary>

- 内置本地 MCP 服务器，默认关闭（可在 Settings > MCP 中开启）
- 可选择允许 Agent 读取哪些聊天和频道，包括其中的图片和附件文件。授予写入权限后，它们还可以发送消息、编辑或删除你的消息，以及添加或移除你的表情回应。
- 默认情况下每项操作均需经你审核。你也可以[在单个聊天中临时跳过审核](docs/agent-actions.md#message-permissions)。
- 一键配置接入 Claude Code、Codex CLI、Copilot CLI、VS Code 和 Cursor
- 可直接从消息工具栏将消息转交给编程 Agent CLI 处理

</details>

<details>
<summary><b>应用体验</b></summary>

- Windows 支持自动更新，Linux 支持按需开启更新
- 访客组织支持：在主租户与访客租户之间无缝切换，并显示未读计数
- 单实例运行、系统托盘图标

</details>

每次通话结束后，系统会将一份去标识化的通话报告保存至应用数据目录 `call-reports`（保留最近 30 条）。可在 Settings > Devices 中关闭此功能。

## 支持平台

| | Windows | Linux | macOS |
|---|---|---|---|
| 支持范围 | x64 和 ARM64 | Wayland 下的 x86_64 和 ARM64 | 仅限 Apple Silicon 的 macOS 14+（不提供 Intel 构建版） |
| 下载包格式 | `.exe` | `.tar.gz`、AppImage、deb、rpm、Arch 软件包、Flatpak | `.app` |
| 登录方式 | 内嵌 WebView2 | 使用你的浏览器（无头模式） | 使用你的浏览器（无头模式） |
| 系统托盘 | 支持 | StatusNotifierItem | 菜单栏图标 |
| 更新机制 | 后台静默下载，空闲时重启更新 | 安装在 `~/.local` 下时弹窗询问；Flatpak 不检查更新 | 跳转至 Release 发布页 |

<details>
<summary><b>Linux 与 macOS 登录说明</b></summary>

- 若默认浏览器基于 Chromium 或 Firefox，则直接使用默认浏览器；否则依次选用已安装的浏览器：Chrome、Chromium、Edge、Brave、Brave Origin、Helium、Vivaldi、Firefox、Zen、LibreWolf、Floorp。
- 可在 Settings > General > Teams session browser 中指定其他浏览器。
- 浏览器以独立配置档在无头模式下运行，仅在 Teams 要求登录时才弹出窗口。
- `--endpoint` 可连接至你自行启动的 Chrome 实例。
- 在 macOS 上，如果启动 Rusty Teams 后点击 Dock 中的 Chrome 没有打开窗口，请退出这两个应用，然后运行 `open --env TEAMS_CHROME_FIRST=1 -a "Rusty Teams"`。本次启动时，若 Chrome 处于关闭状态，Rusty Teams 会在自身的无头 Chrome 之前先以隐藏方式启动 Google Chrome，这样可恢复个人标签页；两个配置档保持相互独立。
- 在 macOS 上，若 Firefox、Zen、LibreWolf 或 Floorp 当前未运行，Rusty Teams 会先在后台启动对应应用，以确保点击 Dock 图标时仍能打开你自己的浏览器窗口。这可能会恢复个人标签页，但两个配置档保持相互独立。

</details>

<details>
<summary><b>Linux 平台细节</b></summary>

- **X11：** 仅作尽力兼容的回退方案，并非受支持的 Linux 会话。在着手仅针对 X11 的修复前，请先查阅 [X11 贡献政策](CONTRIBUTING.md#linux-x11)。
- **安装：** 首次启动时，应用会询问是否安装到 `~/.local/share/rusty-teams/teams` 并创建桌面菜单项。你可在 Settings > General 中执行安装、替换或移除。通过 deb、rpm、Flatpak、Nix 或 AppImage 安装的版本自带菜单项，因此应用内不再提供安装选项；此前安装的副本仍可移除。
- **系统托盘：** 支持任意 StatusNotifierItem 宿主（Flatpak 版本同样支持）：KDE Plasma 原生支持，GNOME 需配合 AppIndicator 扩展，Hyprland 可使用 Quickshell 状态栏。
- **窗口标识：** `rusty-teams`，可用于配置窗口管理器规则。
- **Wayland 屏幕共享：** 通过桌面 ScreenCast portal 实现（支持 KDE、GNOME、Hyprland）。
- **运行时依赖：** 通话功能需要依赖 glib。

</details>

<details>
<summary><b>Google Calendar 集成</b></summary>

1. 打开 Settings > Calendar accounts > Connect Google。
2. 在浏览器中完成登录。如果 Google 提示应用未验证，请选择“高级（Advanced）”后继续。
3. 选择主日历以及可选的额外日历用于写入新会议。

正式发布版本已内置 OAuth 客户端。如需使用你自己的客户端，可在同一页面粘贴 Client ID 与 Secret。不含内置客户端的本地构建版本会读取环境变量 `TEAMS_GOOGLE_CLIENT_ID` 和 `TEAMS_GOOGLE_CLIENT_SECRET`。

</details>

## 工作原理

Rusty Teams 通过隐藏的 Teams 网页完成登录，并借用该页面的令牌发起 API 请求。

它绝不接触你的密码：Microsoft 会话保留在登录浏览器配置档中，Google Calendar 刷新令牌则存储在操作系统密钥环（keyring）内。应用启动时先从本地缓存加载，随后通过 Teams 实时 WebSocket 保持同步。

```text
┌─ Rusty Teams (Rust) ─────────────────────────────────────────────┐
│                                                                  │
│  app        window: sidebar, conversation, composer, calls       │
│  app-state  session that the window reads and writes             │
│  core       sync engine and the draft model                      │
│  store      SQLite cache and search                              │
│  calling    signaling and libwebrtc                              │
│  graph      Microsoft Graph                                      │
│  chatsvc    realtime, pins, folders, receipts                    │
│  session    requests inside the Teams page                       │
│  mcp        local MCP server                                     │
│                                                                  │
└─────────────────────────────────┬────────────────────────────────┘
                                  │
                                  │  DevTools protocol (CDP)
                                  ▼
┌─ Hidden browser page on teams.cloud.microsoft, own profile ──────┐
│                                                                  │
│  Windows        embedded WebView2 (crate webview)                │
│  Linux, macOS   your browser, headless, over a pipe (browser)    │
│                                                                  │
└─────────────────────────────────┬────────────────────────────────┘
                                  │
                                  │  HTTPS, sent from Rust with the page's MSAL tokens
                                  ▼
┌───────┐  ┌────────────────────┐  ┌──────────┐  ┌────────────────┐
│ Graph │  │ Chat service (ic3) │  │ Presence │  │ Trouter socket │
└───────┘  └────────────────────┘  └──────────┘  └────────────────┘
```

<details>
<summary><b>登录与令牌机制</b></summary>

1. 隐藏的浏览器页面使用独立配置档加载 Teams 网页版。在 Windows 上使用 WebView2，因此通常可直接配合 Windows 账号实现单点登录（SSO）。在 Linux 上通过会话总线上的身份代理（Intune broker 或 Himmelblau）提供 SSO，从而满足基于设备的条件访问策略。
2. 若 Teams 要求输入凭据，登录窗口会自动显示；登录完成后页面将驻留后台。
3. 内置脚本（`crates/session/assets/fetch.js`）从页面的 MSAL 缓存中提取匹配令牌并在需要时自动刷新。
4. Rust 端直接发起请求，且仅在内存中保存访问令牌，绝不写入日志。Microsoft 会话持久化在登录浏览器配置档中：MSAL 缓存保存在磁盘上，cache-key Cookie 保留 90 天（`crates/session/src/msal_key.rs`）。设置 `TEAMS_PAGE_FETCH=1` 可改为全部通过页面转发请求。
5. Trouter 实时连接同样由 Rust 端直接建立，因此在通话期间浏览器页面可保持后台静默驻留。

Google Calendar 刷新令牌按账号 ID 存储在操作系统密钥环中，访问令牌仅保留在内存里。仅当密钥环写入成功后，原有的明文 Google 令牌才会从日历元数据中移除。如果密钥环不可用，原有令牌会继续保留在私有数据库中，并在重启后重试迁移。非活跃组织的旧版明文令牌会保留至该组织的日历账号被加载时再行迁移。连接新 Google 账号要求系统密钥环可用。

</details>

<details>
<summary><b>数据流转</b></summary>

| 阶段 | 执行流程 |
|---|---|
| 启动 | UI 立即从 SQLite 缓存渲染界面 |
| 同步 | `core` 通过 Graph 增量查询拉取聊天与频道，并从聊天服务获取置顶与文件夹配置 |
| 实时 | `chatsvc` 保持 Trouter 连接常开；事件仅通知“有变更”，随后按需拉取最新内容 |
| 写入 | 发送、编辑与表情回应通过 Graph 或聊天服务发出，随后更新本地缓存 |
| 搜索 | 基于本地缓存消息构建 FTS5 全文索引 |

SQLite 缓存仅支持向前迁移。较新的构建版本可能会提升其 schema 版本（例如 schema 44 新增了分区图标），此后较旧的构建版本会以 schema 过新错误拒绝打开该数据库。若要回退到较旧的构建版本，请继续使用较新版本访问该数据文件夹，或恢复在较新版本启动之前备份的 `cache.sqlite3` 副本（如存在，请一并恢复其 `-wal` 和 `-shm` 文件）；删除数据库也会导致退出登录状态并丢失仅存于本地的缓存状态。

</details>

<details>
<summary><b>Crate 模块划分</b></summary>

| Crate | 职责 |
|---|---|
| `app` | 二进制程序 `teams`：主窗口、登录、已加载组织、退出逻辑 |
| `app-agents-state` | Agent 运行、MCP 服务器状态、建议草稿、活动中心 |
| `app-state` | 窗口读写的会话状态：聊天列表、消息行、通话操作 |
| `app-call-model` | 通话窗口状态：画面平铺、参会者列表、主舞台、字幕 |
| `app-conversation` | 当前打开的聊天或频道：消息、帖子、表情回应、建议草稿 |
| `app-composer` | 消息编辑器、工具栏、附件 |
| `app-call` | 通话与会议窗口、入会前预览、通话页面 |
| `app-calendar` | 日历视图、日程弹窗、会议提议 |
| `app-calendar-state` | 日历网格、偏好设置、账号、日程变更 |
| `app-sidebar` | 侧边栏导航条、聊天与频道列表、动态面板、状态菜单 |
| `app-notify` | 通知中心、轻提示与来电卡片 |
| `app-settings` | 设置弹窗 |
| `app-agents` | Agent 面板、启动弹窗与相关设置 |
| `app-people` | 个人资料卡、账号切换器、发起新聊天、聊天与频道菜单 |
| `app-viewers` | 图片、视频与文本查看器，支持 Mermaid 图表 |
| `app-cards` | 自适应卡片（Adaptive Cards）与任务弹窗 |
| `app-widgets` | 读取应用状态的共享视图：头像、标题栏、快捷键 |
| `app-ui-kit` | 主题、表情、消息文本、布局、通用组件 |
| `app-desktop` | 系统托盘、角标、轻提示、音效、单实例运行 |
| `app-demo` | 演示模式的示例内容 |
| `app-base` | 语言、格式化工具、诊断、下载、更新器 |
| `agents` | 本地编程 Agent CLI 集成：配置档、动作、提示词执行 |
| `core` | 同步引擎、草稿模型、联系人排序、卡片模型 |
| `store` | SQLite 缓存、数据库迁移、全文搜索、图片文件缓存 |
| `calling` | 原生通话：Teams 信令、SDP 转换、libwebrtc 音视频 |
| `mcp` | 本地 MCP 服务器 |
| `graph` | 支持批处理与分页的强类型 Microsoft Graph 客户端 |
| `chatsvc` | Teams 聊天服务：Trouter 实时通道、置顶、文件夹、已读回执 |
| `session` | `Transport` trait、CDP 会话、页面内请求转发 |
| `webview` | 隐藏 WebView2 宿主（仅限 Windows） |
| `browser` | 用于 CDP 传输的 Chrome 生命周期管理与看门狗 |
| `cli` | `teams-probe`，只读端到端连通性检测工具 |

</details>

## 从源码构建

```bash
cargo run --release -p app
```

运行 `cargo run -p app -- --demo` 可在无账号情况下使用演示数据启动。

<details>
<summary><b>构建依赖与脚本</b></summary>

Linux 需要 clang 21+（如果发行版自带版本较旧，可从 [apt.llvm.org](https://apt.llvm.org) 获取）、mold 以及以下依赖库：

```bash
sudo apt install clang mold sccache pkg-config libclang-dev libglib2.0-dev libfontconfig-dev \
  libasound2-dev libpulse-dev libva-dev libxkbcommon-dev libxkbcommon-x11-dev libx11-dev \
  libxcb1-dev libxext-dev libxfixes-dev libxdamage-dev libxrandr-dev libxcomposite-dev \
  libwayland-dev libpipewire-0.3-dev
```

构建 macOS `.app` 需要 Xcode Command Line Tools 和 [rustup](https://rustup.rs/)。构建脚本会通过 `rustup` 为所选 Mac 架构添加对应的 Rust 目标。

| 任务 | 命令 |
|---|---|
| 运行测试 | `cargo test` |
| 在 WSL 或 Linux 下构建 Windows `.exe` | `scripts/build-windows.sh crates/app teams` |
| 构建 Apple Silicon macOS `.app` | `scripts/build-macos.sh crates/app teams` |
| 构建 Intel Mac macOS `.app`（不受支持的源码构建） | `MACOS_TARGET=x86_64-apple-darwin scripts/build-macos.sh crates/app teams` |
| 在 `dist/release` 生成 Linux 安装包（deb 和 rpm 需安装 [nfpm](https://nfpm.goreleaser.com)） | `packaging/linux/package.sh` |
| 连接处于调试端口的 Chrome | `cargo run -p app -- --endpoint http://127.0.0.1:9222` |
| 以调试端口启动登录 Chrome，供 `scripts/*.mjs` 使用（此后本机上的任何程序都可操控该会话） | `TEAMS_DEBUG_PORT=1 cargo run -p app` |

</details>

## 贡献者

想参与贡献？请从 [CONTRIBUTING.md](CONTRIBUTING.md) 开始。[AGENTS.md](AGENTS.md) 列出了各功能模块对应的源码文件。

### 维护者

<a href="https://github.com/danieldaeschle">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="site/assets/img/maintainers-danieldaeschle-dark.svg">
    <img src="site/assets/img/maintainers-danieldaeschle-light.svg" width="200" alt="Daniel Däschle，创建者兼维护者">
  </picture>
</a><a href="https://github.com/d0dg3r">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="site/assets/img/maintainers-d0dg3r-dark.svg">
    <img src="site/assets/img/maintainers-d0dg3r-light.svg" width="200" alt="Joe Mild，维护者">
  </picture>
</a>

### 所有贡献者

<a href="https://github.com/danieldaeschle/rusty-teams/graphs/contributors">
  <img src="https://contrib.rocks/image?repo=danieldaeschle/rusty-teams" alt="Rusty Teams 贡献者">
</a>

## 许可证

[MIT](LICENSE)

## Star 趋势图

<a href="https://www.star-history.com/?repos=danieldaeschle%2Frusty-teams&type=date&legend=bottom-right">
 <picture>
   <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/chart?repos=danieldaeschle/rusty-teams&type=date&theme=dark&legend=bottom-right" />
   <source media="(prefers-color-scheme: light)" srcset="https://api.star-history.com/chart?repos=danieldaeschle/rusty-teams&type=date&legend=bottom-right" />
   <img alt="Star History Chart" src="https://api.star-history.com/chart?repos=danieldaeschle/rusty-teams&type=date&legend=bottom-right" />
 </picture>
</a>
