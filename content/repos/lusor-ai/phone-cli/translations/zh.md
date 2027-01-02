# phone-cli

让你的 AI Agent 控制任何手机。

![phone-cli：在终端中控制真实 iPhone 或 Android 手机](.github/assets/phone-cli-hero.jpg)

<p align="center">
  <a href="https://github.com/lusor-ai/phone-cli/actions/workflows/ci.yml"><img src="https://github.com/lusor-ai/phone-cli/actions/workflows/ci.yml/badge.svg" alt="CI"></a>
  <a href="https://www.npmjs.com/package/phone-cli"><img src="https://badgen.net/npm/v/phone-cli" alt="npm version"></a>
  <a href="LICENSE"><img src="https://badgen.net/badge/license/MIT/blue" alt="MIT License"></a>
  <a href="https://glama.ai/mcp/servers/lusor-ai/phone-cli"><img src="https://glama.ai/mcp/servers/lusor-ai/phone-cli/badges/score.svg" alt="Glama MCP score"></a>
</p>

<p align="center">
  <a href="https://x.com/lusor_ai"><img src="https://shieldcn.dev/badge/Follow_on_X-000000.svg?size=sm&logoColor=fff&logo=x" alt="Follow on X"></a>
  <a href="https://discord.gg/9tET4gQPV4"><img src="https://shieldcn.dev/badge/Join_the_Discord-5865F2.svg?size=sm&logoColor=fff&logo=discord" alt="Join the Discord"></a>
  <a href="https://lusor.ai"><img src="https://shieldcn.dev/badge/Visit_lusor.ai-111111.svg?size=sm&logoColor=fff" alt="Visit lusor.ai"></a>
</p>


<p align="center">
  <a href="#quick-start">快速开始</a> · <a href="#platform-support">平台支持</a> · <a href="#1-prompt-agent-setup">一键提示词配置</a> · <a href="#mcp-server-setup">MCP（一键安装）</a> · <a href="#commands">命令参考</a>
</p>

[Deutsch](https://zdoc.app/de/lusor-ai/phone-cli) | 
**English** | 
[Español](https://zdoc.app/es/lusor-ai/phone-cli) | 
[Français](https://zdoc.app/fr/lusor-ai/phone-cli) | 
[日本語](https://zdoc.app/ja/lusor-ai/phone-cli) | 
[한국어](README.ko.md) | 
[Português](https://zdoc.app/pt/lusor-ai/phone-cli) | 
[Русский](https://zdoc.app/ru/lusor-ai/phone-cli) | 
[简体中文](README.zh-CN.md)


`phone-cli` 为编程 Agent 提供统一的命令行工具和 MCP 服务器（stdio 与本机回环 Streamable HTTP），支持真实 iPhone、Android 手机、Android 模拟器、Apple 模拟器以及可选的云手机。本地模式直接在你的机器上运行，无需 Lusor 账号、无需模型 API 密钥，也不含任何遥测。

## 快速开始

```bash
npm install -g phone-cli
phone devices
phone doctor
phone snapshot
```

你也可以不进行全局安装，直接通过 `npx -y phone-cli devices` 运行。全局安装会同时提供 `phone` 可执行文件和 `phone-cli` 别名。


**快速重复调用。** 每次通过 `npx phone-cli` 执行命令都会带来约 3.5 秒的包解析开销，可能会错过自动隐藏的界面元素（例如 2 到 3 秒后消失的视频播放器控件）。建议使用 `npm install -g phone-cli` 全局安装（二进制启动约 12 ms），并运行 `phone daemon start` 配合 `--daemon`（或 `PHONE_CLI_DAEMON=1`）保持设备会话预热（快照耗时约 500 ms）。

npm 和 GitHub Release 提供了适用于 macOS（`arm64`、`x64`）、Linux（`x64`）和 Windows（`x64`）的预编译二进制文件。Linux（`arm64`）需要使用 Rust 从源码构建（`git clone https://github.com/lusor-ai/phone-cli && cd phone-cli/crates && cargo build --release -p phone-cli`）。

## v0.7.9 包含内容

发布在 [github.com/lusor-ai/phone-cli](https://github.com/lusor-ai/phone-cli) 上的 `phone-cli` `v0.7.9` 包含全部 28 个扁平化 CLI 命令、`--format <compact|markdown|json>`（别名 `md`）、全部 4 个内置技能文件以及全部 16 个 MCP 工具名称（支持 stdio 或本机回环 Streamable HTTP）：

- **专用 `phone no-thanks` 命令（`v0.7.1`）。** 通过 Android 设置应用信息页或 iOS SpringBoard 主屏幕长按，从所选的本地 iPhone 或 Android 设备卸载 Claude（`com.anthropic.claude`）（支持跨 25 种以上语言的多页查找以及严格的身份与安全拒绝机制）并验证卸载结果；传入 `--direct`（`--confirm`）可确认直接执行系统卸载。

- **持久化预热本地守护进程与常驻 Android Helper DEX（`v0.7.0`）。** `phone daemon start|stop|status` 通过仅限当前用户的 Unix 套接字（`$XDG_RUNTIME_DIR/phone-cli/daemon.sock` 或 `~/.phone-cli/daemon.sock`；Windows 上使用带 256 位 Bearer Token 的回环 TCP）保持设备会话预热，支持 `--idle-secs` 空闲自动关闭（默认 `300`，`0` 为禁用）以及操作系统级 `File::try_lock()` 保护。在本地命令中传入 `--daemon`（或 `PHONE_CLI_DAEMON=1`）和可选的 `--daemon-sock`（`PHONE_CLI_DAEMON_SOCK`）即可使用。在 Android 上，MIT 许可的常驻 Helper DEX（`classes.dex`，默认通过 `PHONE_CLI_ANDROID_DEX` 或本地缓存经私有管道 `--stdio` 加载）可加速 Wi-Fi ADB、USB ADB 和 Android 模拟器上的读取与操作，缺失时自动回退至标准 `adb`。
- **无服务、零守护进程的 USB 与 Wi-Fi 传输（`v0.7.0`）。** 纯 Rust 实现的 Direct ADB（`--direct-adb` / `PHONE_CLI_DIRECT_ADB=1`）直接通过 USB bulk（`nusb`）和无线 ADB TLS 1.3（`STLS`）与 AOSP ADB 协议通信，配合 `phone android pair <host:port> <code>`（或 `--code-env <ENV_VAR>` / `PHONE_CLI_PAIRING_CODE`）完成 TLS 1.3 + Ed25519 SPAKE2 无线调试配对，无需任何外部 `adb` 守护进程。内置 `usbmuxd`（`--embedded-usbmuxd` / `PHONE_CLI_EMBEDDED_USBMUXD=1`，在 Linux 上缺少 `/var/run/usbmuxd` 时自动启用）使用仅限当前用户的 `AF_UNIX` 套接字和 `~/.config/phone-cli/lockdown/`，免除 Linux 宿主机安装 `usbmuxd` 系统守护进程的要求。经认证的 iOS 27+ RemotePairing（`phone devices pair-remote <host[:port]>` 与 `--ios-host <host[:port]>` / `PHONE_CLI_IOS_HOST`）可通过直连 Wi-Fi 或 Tailscale TCP 连接，无需 `usbmuxd` 或 Bonjour，将 `0600` 权限凭据保存在 `~/.phone-cli/ios-remote-pairings/`，且绝不会在常规命令中自动配对。
- **基于 Streamable HTTP MCP 与单驱动设备租约的多 Agent 并发控制。** `phone mcp --http [127.0.0.1:8788]` 提供仅限回环地址的 Streamable HTTP MCP 服务（`POST`/`GET`/`DELETE /mcp`），支持按会话隔离的 `Mcp-Session-Id`、DNS 重绑定防护以及可选的 `--bearer-token-env <ENV_VAR>` 鉴权；`phone mcp add`（别名 `phone add-mcp`、`--print-config`）可零网络输出 Claude Code、Cursor、Codex 和 Pi 的客户端配置片段。顶层命令 `phone claim` / `phone release`（`v0.7.2`）与 `phone lease acquire|renew|release|status`（`v0.7.0`）共享同一份 `~/.phone-cli/leases.json` 存储（含单调递增隔离令牌，自动清理过期与已终止 PID 的租约），并在 CLI、守护进程和 MCP 中通过 `--lease <token>` 与 `--wait-secs <0..3600>` 强制校验。在非 TTY 管道、CI、JSON 和 MCP 运行中，交互式 stderr 提示保持静默。
- **按需开启的零密钥本地混合视觉与 Set-of-Mark 叠加层（`v0.7.0`）。** `phone setup vision`（别名 `phone vision <setup|status>`）会下载并按精确字节长度与 `SHA-256` 校验严格采用 `Apache-2.0` / `MIT` 协议的 ONNX OCR 和 UI 检测模型，保存至 `~/.cache/phone-cli/vision/`（`PHONE_CLI_VISION_DIR`）。`phone snapshot` 和 `phone read` 新增 `--read <tree|hybrid>`（将原生无障碍树与 macOS Apple Vision、通过 `ORT_DYLIB_PATH` / `PHONE_CLI_VISION_ONNX_BIN` 按需启用的本地 ONNX Runtime、本地 `tesseract` 以及内置纯 Rust 对比度 UI 框检测器融合）和 `--som` / `--som-out <path>`，用于生成纯 Rust 的 Set-of-Mark `e0..eN` PNG 叠加层（仅限本地；MCP 在 `som: true` 时返回内联 `image` 块）。
- **进程外 Linux `x86sim` Apple 模拟器驱动（`v0.7.0`）。** 在 `x86_64` Linux 上通过 `X86SIM_BIN` 或 `PATH` 中的 `x86sim`（或 `--x86sim-bin`、回环 `--x86sim-url` / `X86SIM_URL`、`--x86sim-sock` / `X86SIM_SOCK`）自动发现用户自行安装的 `x86sim` 模拟器，覆盖 iOS、iPadOS、tvOS、watchOS 和 visionOS。严格以进程外方式调用，不链接也不捆绑任何 GPL 代码。
- **Tier 3 原生 macOS 桌面控制（`v0.7.0`）。** 在 macOS 上传入 `--platform macos`（别名 `mac` 和 `desktop`，或 `-d macos`），可通过 Apple 的 `AXUIElement`、`CGEvent` 和 `/usr/sbin/screencapture` API 检查并操控本地桌面应用，复用相同的代际 `{ ref, seq }` 引用、`--som` 叠加层以及修饰键组合（如 `cmd+c`）。需要 macOS 辅助功能权限（截图或 `--som` 还需屏幕录制权限），仅限本地使用（与 `--cloud` 及移动端传输标志不兼容），绝不会劫持隐式手机自动选择，且通过 Streamable HTTP MCP 使用时必须开启 Bearer 鉴权（`phone mcp --http --bearer-token-env <VAR>`）。
- **跨 Apple 模拟器、Android TV、Fire TV、Wear OS 与 `vphone` 3.x 的多设备分类（`v0.7.0`）。** 保留 `xcrun simctl` 的 `deviceTypeIdentifier`，确保重命名后的 Apple 模拟器（iPhone、iPad、Apple TV、Apple Watch、Vision Pro）仍保持准确的 `formFactor` 和 `deviceOs` 分类，同时涵盖 Android TV、Fire TV、Wear OS、本地 `vphone-cli` 3.x 访客机以及 Linux `x86sim` 模拟器。
- **Live View 叠加层、多 Agent 技能、Mac WDA 与录制分析。** `phone live` 仅限浏览器的点击圆环、滑动轨迹、操作横幅和停止按钮；`phone skill install` 自动检测 8 个本地 Agent 根目录；`phone wda` macOS Xcode WDA 自动配置与进程内 `usbmuxd` 转发；`phone devices rename` 和 `phone devices wifi`；`phone snapshot --screenshot` 和 `phone read --screenshot`；支持 iOS 27+ WebKit Inspector `--cdp-compat` 的 `phone browser`（`phone cdp`）；以及 `phone map`、`phone walk`、`phone record` 和 `phone watch`。

## 平台支持

`phone-cli` 将原生 iOS 27+ 无障碍树与 HID 输入、通过 USB/Wi-Fi/模拟器实现的 Android `adb` 控制、代际 `{ ref, seq }` 快照引用、内置 Agent 技能与 MCP，以及可选的 `--cloud` 标志集于单个 CLI 中。

| 目标平台 | 连接方式与操作系统 | 屏幕读取与输入 | 浏览器调试 | 账号与费用 |
| --- | --- | --- | --- | --- |
| 真实 iPhone（iOS 27+） | USB、Wi-Fi 或 Tailscale，直接内置于单个 `phone` 二进制文件中（支持对已配对 USB iPhone 自动通过 CLI 启用 Wi-Fi、无需 `usbmuxd` 或 Bonjour 的经认证 RemotePairing：`phone devices pair-remote <host[:port]>` 与 `--ios-host <host[:port]>`，以及在 Linux 缺少 `/var/run/usbmuxd` 时或传入 `--embedded-usbmuxd` 启用内置 `usbmuxd`）。为 macOS（`arm64`、`x64`）、Linux（`x64`）和 Windows（`x64`）提供预编译二进制文件；Linux（`arm64`）需使用 Rust 从源码构建。无需 Xcode、WebDriverAgent、Apple 开发者签名或独立的 `phone-ios` 二进制文件。 | 直接读取 iOS 无障碍树并使用原生 HID 触摸与键盘输入（外加可选的本地 `--read hybrid` 和 `--som` 视觉叠加层），无需捕获 Mac iPhone 镜像窗口。 | Safari 与 WebView 的 WebKit Inspector，支持可选 `--cdp-compat` 桥接。 | 本地免费，无需账号、无需模型 API 密钥、无遥测。 |
| 真实 iPhone（低于 iOS 27）与 Xcode 模拟器 | 在安装了 Xcode 的 macOS 上，`phone wda start`（或 `phone wda start --simulator`）可为低于 iOS 27 的 iPhone 和已启动的 iOS/iPhone 模拟器自动构建、启动并在进程内转发 Lusor 的 `apps/ios-wda` 运行器（`usbmuxd`，零 `iproxy`）。`phone devices` 会保留 `simctl` `deviceTypeIdentifier`，以准确分类重命名后的 iPhone、iPad、Apple TV、Apple Watch 和 Vision Pro 模拟器。`--wda-url <url>` 可通过隔离隧道、USB `iproxy` 或模拟器连接到 Lusor 的 `apps/ios-wda` 运行器（暴露 `/state` 和 `/inputs/launch`，而非原版 Appium WebDriverAgent）。 | 读取 iOS 无障碍树，支持 `{ ref, seq }` 引用、点击、输入、滑动、滚动、合并的 `snapshot --screenshot` 以及可选的本地 `--read hybrid` / `--som`。 | 浏览器/CDP 调试请使用原生 iOS 27+ 或 Android。 | 本地免费，无需账号、无需模型 API 密钥、无遥测。 |
| 本地 `vphone-cli` 3.x 虚拟 Apple 设备 | 在开启完整 SIP 且零 Xcode 的 Apple Silicon Mac 上，`phone devices` 会自动从 `~/.vphone/machines/*/vphone.sock`（以及 Launchpad 套接字）发现正在运行的 `vphone-cli` 3.x 虚拟机，也可通过 `--vphone-sock <path>` 或回环地址 `--vphone-url http://127.0.0.1:<port>`（`VPHONE_API_TOKEN`）连接。 | 读取原生 iOS 无障碍树（`ui.tree`），支持代际 `{ ref, seq }` 引用、HID 触摸、Unicode 输入、硬件按键、FrontBoard URL 打开及 PNG 截图。 | 浏览器/CDP 调试请使用物理 iOS 27+ 或 Android。 | 本地免费，无需账号、无需模型 API 密钥、无遥测。 |
| Linux `x86sim` Apple 模拟器（可选外部工具） | 在 `x86_64` Linux 上，如果你单独安装了 `x86sim`，`phone devices` 会通过 `X86SIM_BIN` 或 `PATH` 中的 `x86sim`（或 `--x86sim-bin`、回环 `--x86sim-url`、`--x86sim-sock`）自动发现 iOS、iPadOS、tvOS、watchOS 和 visionOS 模拟器；未安装 `x86sim` 时自动跳过。严格以进程外方式调用，不链接也不捆绑任何 GPL 代码。 | 读取模拟器无障碍树，支持代际 `{ ref, seq }` 引用、点击、输入、滑动、滚动、电视遥控器与 Watch 表冠按键、应用/URL 打开以及 PNG 截图。 | 浏览器/CDP 调试请使用物理 iOS 27+ 或 Android。 | 本地免费，无需账号、无需模型 API 密钥、无遥测。 |
| 真实 Android 与模拟器（手机、平板、Android TV、Fire TV、Wear OS） | USB `adb`、无线调试或通过 Wi-Fi 的 `adb connect`、Android 模拟器，或无服务纯 Rust Direct ADB（通过 `nusb` USB 与无线 TLS 1.3 的 `--direct-adb`，配合 `phone android pair` SPAKE2，无需外部 `adb` 守护进程）。可选的常驻 MIT Helper DEX 可加速读取与操作。在 `phone devices` 和 `phone doctor` 期间自动检测 `formFactor` 和 `deviceOs`（`android`、`android-tv`、`fire-tv`、`wear-os`）。 | 读取 Android UI 无障碍树，支持 `{ ref, seq }` 引用（外加可选的本地 `--read hybrid` / `--som`）、面向方向键导航的 `[focused]` 状态标记、电视遥控器与 Wear OS 按键，以及 ASCII 和 Unicode 输入。 | Chrome 与 WebView CDP，包括 `phone browser call`。 | 本地免费，无需账号、无需模型 API 密钥、无遥测。 |
| 原生 macOS 桌面（`--platform macos`，Tier 3） | 在 macOS 上通过 `--platform macos`（别名 `mac`、`desktop`）或 `-d macos` 显式指定仅限本地的桌面目标（不可与 `--cloud` 或移动端传输标志混用；通过 Streamable HTTP MCP 使用时必须开启 Bearer 鉴权）。需要 macOS 辅助功能权限（截图或 `--som` 还需屏幕录制权限）。 | 通过 `AXUIElement` 读取 macOS 应用无障碍树并生成 `{ ref, seq }` 引用，通过 `CGEvent` 驱动点击、输入、滚动和修饰键组合，并通过 `/usr/sbin/screencapture` 捕获主显示器 PNG 截图与 `--som` 叠加层。 | 通过原生无障碍树检查桌面应用（移动端浏览器/CDP 调试请使用 iOS 27+ 或 Android）。 | 本地免费，无需账号、无需模型 API 密钥、无遥测。 |
| 可选 `--cloud` | 使用 `LUSOR_API_KEY` 对托管的 Lusor Cloud iPhone 和 Cloud Android 运行相同的扁平化控制命令。 | 相同的控制命令、`{ ref, seq }` 引用和 `phone mcp` 工具，适用于无人值守、Linux 可访问或并行运行真实 App Store 和 Play Store 应用的场景。 | `phone --cloud --device <id> browser ws`（或 `cdp ws`）返回 Cloud Android 的 CDP WebSocket URL（`tabs`、`eval`、`url` 和 `call` 仅限本地使用）。 | 仅在传入 `--cloud` 时需要可选的 Lusor Cloud 账号和额度。 |

原生 iOS 27+ 无障碍树与 HID 输入直接内置于单个 `phone` 二进制文件中，无需 Xcode、无需 WebDriverAgent，也无需独立的 `phone-ios` 二进制文件。`PHONE_IOS_DRIVER_BIN` 仍作为可选覆盖项保留，`--wda-url <url>` 支持较旧版本 iOS 运行器和 Xcode 模拟器，本地 `vphone-cli` 3.x 虚拟机则通过 `vphone.sock` 自动发现（或通过 `--vphone-sock` / 回环 `--vphone-url` 指定）。Carryseed 是一个独立的本地 Mac iOS 用户态沙盒，仅支持 OCR 屏幕且无法运行加密的 App Store 应用；而 `phone-cli` 始终作为横跨物理 iPhone、Xcode 模拟器、本地 `vphone-cli` 3.x 虚拟机、Android 和 `--cloud` 的单一 CLI 与 MCP 工具，提供原生无障碍树和代际引用。

## 一键提示词配置

### 复制配置提示词

将以下提示词粘贴到 Claude Code、Codex、Cursor、Gemini CLI、OpenClaw、Hermes 或 Pi 中（MIT 许可，无账号门槛，无需模型 API 密钥）：

```text
Install MIT phone-cli (`npm install -g phone-cli`, or run each command with `npx -y phone-cli`, zero account or LLM API key required), register the skill (`phone skill install`), run `phone doctor` and `phone devices`, and walk me through connecting my iPhone (iOS 27+ over USB, Wi-Fi, or Tailscale, or WDA/Simulator), Android (Wi-Fi, USB, or Emulator), or local vphone-cli 3.x device using https://github.com/lusor-ai/phone-cli/blob/main/skills/phone/onboarding.md and https://github.com/lusor-ai/phone-cli/blob/main/skills/phone/install.md. When multiple agents share a device, claim it first with `phone claim <device> --ttl 120 --holder <agent>` and release it afterward with `phone release <device> --token <token>`.
```

### 即插即用 `AGENTS.md` 片段

将以下简短片段添加到项目的 `AGENTS.md`（或 `CLAUDE.md`）中，让 Claude Code、Codex、Cursor 和 Pi 在跨会话中默认使用 `phone-cli`：

```markdown
## Mobile devices (phone-cli)

Use `phone` (`phone-cli`, MIT, zero account or model key) as the default tool for real iPhones (iOS 27+ USB, Wi-Fi, or Tailscale; older iOS and Xcode Simulators via `phone wda` or `--wda-url`), Android phones and emulators (Wi-Fi, USB, or Direct ADB), and local `vphone-cli` 3.x guests.

- Run `phone devices` to list ready targets (or `phone doctor` if none appear).
- When running parallel agents against a shared device, claim it first with `phone claim <device> --ttl 120 --holder <agent> --json`, pass `--lease <token>` on commands, and finish with `phone release <device> --token <token>`.
- Read screens with `phone snapshot -i` (or `phone read -i`), then act using generational refs (`phone tap eN --seq <n>`, `phone type "text" --ref eN --seq <n>`). Always take a fresh `phone snapshot -i` after a screen change or `stale_ref` error.
```

不带 `--agent` 或 `--dir`/`--target` 运行 `phone skill install` 时，会扫描你的主目录（`--scope user`，默认）或当前工作区（`--scope project`）中已存在的 Agent 根目录（`.claude`、`.codex`、`.cursor`、`.gemini`、`.openclaw`、`.hermes`、`.pi/agent` 或 `.pi` 以及 `.agents`），一条命令即可将完整的 4 文件技能包安装到所有检测到的 Agent 目录，并输出每个已安装的路径。如果这些目录均不存在，则会回退安装到 `.agents/skills/phone/SKILL.md`。你也可以使用 `--agent <name>` 指定单个 Agent，或使用 `--dir <dir>`（别名 `--target <dir>`）指定自定义文件夹。

```bash
phone skill show
phone skill install
phone skill install --agent claude --scope user
phone skill install --agent codex --scope user
phone skill install --agent cursor --scope project
phone skill install --agent gemini --scope user
phone skill install --agent openclaw --scope user
phone skill install --agent hermes --scope user
phone skill install --agent pi --scope user
phone skill install --dir ./custom-skills-dir
```

`phone skill install` 会将全部 4 个内置捆绑文件（`SKILL.md`、`onboarding.md`、`install.md` 和 `setup-prompt.md`）一起安装。


### MCP 服务器配置

`phone mcp` 会在本地启动 stdio JSON-RPC 2.0 MCP 服务器，传入 `--cloud` 时则连接 Lusor Cloud 手机。如需多 Agent 并发访问，可运行 `phone mcp --http [127.0.0.1:8788]`（可选 `--bearer-token-env <ENV_VAR>`）启动仅限回环地址的 Streamable HTTP MCP 服务器（`POST`/`GET`/`DELETE /mcp`），内置按会话隔离的 `Mcp-Session-Id` 以及 `Host`/`Origin`/`Sec-Fetch-Site` DNS 重绑定防护。两种传输方式均暴露 16 个 MCP 工具名称（`tools/list` 中列出的 15 个工具外加向后兼容的 `phone_cdp` 别名）：

- **核心控制与浏览器（13 个工具名称）。** `phone_devices`、`phone_doctor`、`phone_snapshot`、`phone_read`、`phone_tap`、`phone_type`、`phone_swipe`、`phone_scroll`、`phone_press`、`phone_open`、`phone_screenshot` 以及 `phone_browser`（保留 `phone_cdp` 作为别名）。`phone_snapshot` 和 `phone_read` 还支持 `read: "tree" | "hybrid"` 和 `som: true`（仅限本地）以附带 Set-of-Mark PNG 图片块；设备工具支持 `lease` 和 `waitSecs` 用于多 Agent 设备加锁，以及 `ios_host` 用于经 Wi-Fi 或 Tailscale 连接已配对的 iOS 27+ RemotePairing 设备。
- **只读内联应用地图（3 个工具）。** `phone_map_show`、`phone_map_route` 和 `phone_map_validate`。出于安全考虑，这三个 `phone_map_*` MCP 工具仅接受内联 `map` JSON 对象，拒绝宿主机文件 `path` 参数；如需读取磁盘文件，请使用本地 CLI `phone map`。

使用 `phone mcp add [all|claude|cursor|codex|pi] [--http [url]] [--bearer-token-env <ENV_VAR>]`（别名 `phone add-mcp`）可零网络输出任意客户端的配置片段，或一键 / 一行命令安装：

- **Cursor：** [在 Cursor 中安装](https://cursor.com/en/install-mcp?name=phone-cli&config=eyJjb21tYW5kIjoibnB4IiwiYXJncyI6WyIteSIsInBob25lLWNsaSIsIm1jcCJdfQ==)
- **VS Code：** [在 VS Code 中安装](https://insiders.vscode.dev/redirect/mcp/install?name=phone-cli&config=%7B%22type%22%3A%22stdio%22%2C%22command%22%3A%22npx%22%2C%22args%22%3A%5B%22-y%22%2C%22phone-cli%22%2C%22mcp%22%5D%7D)
- **Pi：** 运行 `pi install npm:pi-phone-cli`（零依赖原生 Pi 扩展，包含 21 个扁平化 `phone_*` 工具、`/phone` 命令和内置 `SKILL.md`）
- **Claude Code 插件市场：** 运行 `/plugin install phone-cli --marketplace lusor-ai/phone-cli`

```bash
# Print ready-to-paste MCP client snippets (stdio or Streamable HTTP)
phone mcp add
phone mcp add claude --http http://127.0.0.1:8788/mcp

# Run loopback Streamable HTTP MCP server for concurrent agents
phone mcp --http 127.0.0.1:8788 --bearer-token-env PHONE_MCP_TOKEN

# Pi (native extension + skill)
pi install npm:pi-phone-cli

# Claude Code (1-line MCP install)
claude mcp add phone-cli -- npx -y phone-cli mcp

# Codex (1-line MCP install)
codex mcp add phone-cli -- npx -y phone-cli mcp
```

或者直接在任意 MCP 客户端配置中添加该 stdio 服务器：

```json
{
  "mcpServers": {
    "phone": {
      "command": "npx",
      "args": ["-y", "phone-cli", "mcp"]
    }
  }
}
```

在服务器环境变量中配置 `LUSOR_API_KEY` 并传入 `["-y", "phone-cli", "mcp", "--cloud"]`，即可通过相同的 `phone_*` 工具暴露你的 Lusor Cloud 工作区手机。

## 安全首次运行与基本操作

大多数命令默认输出紧凑且节省 Token 的文本（`phone read` 默认输出 Markdown）。添加 `--json` 可获得严格 JSON 输出，或使用 `--format <compact|markdown|json>`（`markdown` 别名 `md`）选择输出格式。

先从只读检查开始，确认驱动状态并查看当前屏幕内容：

```bash
phone doctor
phone devices
phone snapshot
```

执行操作前，请先阅读 `phone snapshot` 打印的元素引用并选择要操作的控件。下方的 `e4` 和 `e2` 仅为快照中的示例引用；每次执行操作后，请务必先重新运行 `phone snapshot` 再引用新界面上的元素：

```bash
# 1. Open an app or URL and capture a snapshot (seq + e0..eN refs)
phone open com.apple.Preferences
phone snapshot

# 2. Tap a ref from your snapshot output with a --seq guard
phone tap e4 --seq 1

# 3. Take a fresh snapshot before targeting elements on the new screen
phone snapshot
phone type "Wi-Fi" --ref e2 --clear --submit

# 4. Scroll, swipe, and return to the home screen (back and recent are Android keys)
phone scroll down --amount 0.6
phone swipe up
phone press home

# 5. Save a screenshot or inspect browser tabs
phone screenshot ./screen.png
phone browser tabs
```

### 代际引用与 `StaleRefError`

`phone snapshot`（别名 `phone tree`，传入 `-i` 仅显示可交互元素）会为当前屏幕分配单调递增的 `seq` 序号以及 `e0..eN` 元素引用。会话状态会按设备自动保存在 `~/.phone-cli/sessions/` 下（可通过 `--session` 或 `--id` 覆盖）。

在 `phone tap` 或 `phone type --ref` 中传入 `--seq <n>`，当先前的操作或等待导致快照序号推进时，系统会拒绝过期引用并返回最新的屏幕快照，避免误操作过期元素。你也可以通过基于 0 索引的实时选择器（`--text`、`--desc` 或 `--res`，可选 `--index`）或坐标（`phone tap 540 1200`）直接定位元素。

## 命令参考

### 全局标志

| 标志 | 说明 |
| --- | --- |
| `--device <id-or-name>`、`-d <id-or-name>` | 按设备 ID、自定义别名（`phone devices rename`）或显示名称指定目标手机。省略时会自动选择唯一就绪的本地手机。 |
| `--platform <ios\|android\|macos>` | 将设备解析范围限定为 `ios`（也接受 `iphone`）、`android` 或 `macos`（别名 `mac`、`desktop`，用于仅限本地的原生 macOS 桌面控制）。 |
| `--direct-adb` | 使用内置无服务纯 Rust Direct ADB，通过 USB（`nusb`）和无线 ADB TLS 1.3（`STLS`）通信，无需外部 `adb` 守护进程（也可通过 `PHONE_CLI_DIRECT_ADB=1` 启用）。 |
| `--embedded-usbmuxd` | 在仅限当前用户的 Unix 套接字上使用内置 `usbmuxd` USB 复用器（也可通过 `PHONE_CLI_EMBEDDED_USBMUXD=1` 启用；Linux 上缺少 `/var/run/usbmuxd` 时自动启用，设为 `0` 可禁用）。 |
| `--ios-host <ip-or-host[:port]>` | 通过 Wi-Fi 或 Tailscale 上的经认证 RemotePairing 直接指定已配对的 iOS 27+ 设备，无需 `usbmuxd` 或 Bonjour（也可通过 `PHONE_CLI_IOS_HOST` 配置，默认端口 `49152`）。请先使用 `phone devices pair-remote` 配对。 |
| `--wda-url <url>` | 通过隔离隧道、USB `iproxy` 或 iOS 模拟器连接到 Lusor 的 `apps/ios-wda` 运行器 URL（暴露 `/state` 和 `/inputs/launch`，而非原版 Appium WebDriverAgent），以替代原生 iOS 27+ 驱动。 |
| `--vphone-sock <path>` | 直接连接到本地 `vphone-cli` 3.x Unix 套接字（`vphone.sock`；也可通过 `VPHONE_SOCK` 配置）。 |
| `--vphone-url <url>` | 连接到仅限回环地址的 `vphone-cli` 3.x HTTP RPC 端点（`http://127.0.0.1:<port>`，可选 `VPHONE_API_TOKEN`；也可通过 `VPHONE_API_URL` 配置）。非回环 URL 会被拒绝。 |
| `--x86sim-bin <path>` | 覆盖在 Linux 上严格以进程外方式调用的可选用户安装 `x86sim` 二进制文件路径（也可通过 `X86SIM_BIN` 配置；默认使用 `PATH` 中的 `x86sim`）。 |
| `--x86sim-url <url>` | 连接到仅限回环地址的 `x86sim` HTTP 控制端点（`http://127.0.0.1:<port>`，可选 `X86SIM_TOKEN`；也可通过 `X86SIM_URL` 配置）。非回环 URL 会被拒绝。 |
| `--x86sim-sock <path>` | 连接到本地 `x86sim` Unix 控制套接字（也可通过 `X86SIM_SOCK` 配置）。 |
| `--cloud` | 使用 `LUSOR_API_KEY` 针对 Lusor Cloud 手机执行命令。 |
| `--daemon` | 将符合条件的本地命令路由至持久化预热本地守护进程（也可通过 `PHONE_CLI_DAEMON=1` 启用）。 |
| `--daemon-sock <path>` | 覆盖守护进程 Unix 套接字路径（或 Windows TCP 描述符路径；也可通过 `PHONE_CLI_DAEMON_SOCK` 配置）。 |
| `--humanize` | 在 `tap`、`type`、`swipe`、`scroll` 和 `swipe-catch` 中启用拟人化触控轨迹（缓入缓出弧线滑动、限制在元素边界内的点击微抖动与按压停顿、自然打字节奏；也可通过 `PHONE_CLI_HUMANIZE=1` 启用，默认关闭）。 |
| `--session <name>`、`--id <name>` | 覆盖保存在 `~/.phone-cli/sessions/` 中的默认按设备会话名称。 |
| `--lease <token>` | 操作已加租约的设备时，传入由 `phone claim` 或 `phone lease acquire` 返回的有效设备租约令牌。 |
| `--wait-secs <0..3600>` | 等待已加租约的设备释放，最长等待 `N` 秒，而不是立即报错退出。 |
| `--format <compact\|markdown\|json>` | 选择输出格式（`compact`、`markdown`、`md` 或 `json`；`phone map show` 还支持 `mermaid`）。 |
| `--json` | 输出严格 JSON 而非紧凑文本。 |

### 命令列表

全部 28 个扁平化 CLI 命令：

| 命令 | 用法 | 说明 |
| --- | --- | --- |
| `devices` | `phone devices [rename <id-or-name> <alias> \| rename <id-or-name> --clear \| unname <id-or-name> \| wifi [id-or-name] \| pair-remote <host[:port]> [--pin <6-digits> \| --pin-env <ENV_VAR>] [--udid <id>] [--usb] \| unpair-remote <id-or-host>]` | 列出已连接的本地 Apple 设备（iPhone、iPad、保留 `simctl` `deviceTypeIdentifier` 的模拟器、`vphone-cli` 3.x 虚拟 iOS/iPadOS/tvOS/watchOS/visionOS 访客机、已保存的 iOS 27+ RemotePairing 端点以及进程外 Linux `x86sim` 模拟器）、Android 设备（手机、平板、Android TV、Fire TV、Wear OS）或配合 `--cloud` 列出工作区设备，并在紧凑文本、Markdown 和 JSON 输出中包含 `formFactor` 与 `deviceOs` 元数据；保存自定义别名（`~/.phone-cli/devices.json`）；启用 iPhone Wi-Fi lockdown 访问；或显式配对与取消配对 iOS 27+ RemotePairing Wi-Fi/Tailscale 主机（`~/.phone-cli/ios-remote-pairings/`）。 |
| `doctor` | `phone doctor [ios\|android\|macos\|cloud]` | 检查 `ios`、`android`、`macos` 或 `cloud` 的驱动健康状况、传输就绪状态（包括 Direct ADB、内置 `usbmuxd`、macOS 辅助功能与屏幕录制权限、本地视觉后端以及 macOS 上的 `phone wda start` 提示）及凭据配置。 |
| `wda` | `phone wda setup [--simulator] [--team <id>] [--bundle-prefix <id>] [--wda-source <dir>] [--rebuild] [--timeout-s <n>]` / `phone wda start [--port <n>] [--simulator] [--team <id>] [--bundle-prefix <id>] [--wda-source <dir>] [--rebuild] [--foreground] [--timeout-s <n>]` / `phone wda stop [--port <n>] [--timeout-s <n>]` / `phone wda status [--port <n>]` | 适用于 macOS Xcode 的 WebDriverAgent 自动配置与生命周期管理器，面向低于 iOS 27 的 iPhone（带进程内 `usbmuxd` 转发）及已启动的 iOS/iPhone 模拟器。仅限本地、仅限 CLI。 |
| `snapshot` | `phone snapshot [-i] [--read tree\|hybrid] [--som] [--som-out <path>] [--screenshot [path]] [--base64]`（别名 `phone tree`） | 读取当前活动的 UI 无障碍树，并标注 `seq` 以及 `e0..eN` 元素引用。传入 `-i` 仅返回可交互元素，传入 `--read hybrid` 融合零密钥本地视觉检测，传入 `--som`（或 `--som-out <path>`）生成 Set-of-Mark `e0..eN` PNG 叠加层（除非指定 `--read tree`，否则隐含 `--read hybrid`；仅限本地），传入 `--screenshot` 可在同一调用中捕获 PNG 截图。 |
| `read` | `phone read [-i] [--read tree\|hybrid] [--som] [--som-out <path>] [--screenshot [path]] [--base64]` | 默认将当前屏幕读取为简洁的 Markdown（可通过 `--format compact` 或 `--json` 覆盖），支持可选的 `--read hybrid`、`--som` 叠加层（仅限本地）以及 `--screenshot` 截图。 |
| `tap` | `phone tap <ref> [--seq <n>]` / `phone tap <x> <y>` / `phone tap --text\|--desc\|--res <val> [--index <n>]` | 点击快照引用（可选 `seq` 保护）、精确坐标或基于 0 索引的实时选择器。 |
| `type` | `phone type [<text>] [--ref <eN> [--seq <n>] \| --text\|--desc\|--res <val> [--index <n>]] [--clear] [--submit]` | 向当前聚焦输入框或目标元素输入 ASCII 或 Unicode 文本，支持可选 `seq` 保护、基于 0 索引的选择器 `--index`、清空及提交。省略 `<text>` 或传入 `""` 并配合 `--clear` 可清空输入框且不输入任何内容。 |
| `swipe` | `phone swipe <x1> <y1> <x2> <y2> [--ms <n>]` / `phone swipe <up\|down\|left\|right> [--ms <n>]` | 执行坐标滑动或方向滑动，支持可选的毫秒级时长（`--ms`，范围 `1` 到 `60000`，默认 `300`）和可选的 `--humanize`。 |
| `swipe-catch` | `phone swipe-catch <up\|down\|left\|right\|x1 y1 x2 y2> [--ms <1..5000>] [--catch-after-ms <0..300>] [--catch-hold-ms <100..300>] [--catch-back-px <0..5000>]` | 执行带制动的轻拂滑动并在结束时按停以在屏幕边界内干净刹住滚动惯性（仅限本地；Android 上使用设备端 Helper DEX `swipe_catch`，iOS 上使用原生抬指前停顿或 WDA catch，其他平台使用宿主机端回退；支持 `--humanize`）。 |
| `scroll` | `phone scroll <up\|down\|left\|right> [--amount <0.05..0.95>]` | 按屏幕比例沿指定方向滚动（推荐 `0.05` 到 `0.95`，可接受范围 `(0.0, 1.0]`，默认 `0.6`，支持可选 `--humanize`）。当存在缓存的快照时，如果默认起点或终点会错过最大的可见可滚动区域，手势将保持在该区域内。 |
| `press` | `phone press <key>` | 发送核心按键（`home`、`back`、`enter`、`backspace`、`tab`、`escape`、`up`、`down`、`left`、`right`、`recent`、`search`、`volume-up`、`volume-down`、`power`）、电视方向键或媒体遥控键（`dpad_up`、`dpad_down`、`dpad_left`、`dpad_right`、`dpad_center`/`select`/`ok`、`menu`、`play_pause`、`media_play`、`media_pause`、`media_next`、`media_prev`、`rewind`、`fast_forward`、`channel_up`、`channel_down`、`mute`、`captions`、`guide`、`info`）或 Wear OS / 手表按键（`stem_primary`/`crown`/`watch_button`、`stem_1`、`stem_2`、`stem_3`、`sleep`、`wakeup`）。 |
| `open` | `phone open <app-or-url>` | 通过 Bundle ID、包名、应用别名或 URL 启动应用。 |
| `no-thanks` | `phone no-thanks [--direct]` | 通过系统设置或主屏幕长按从已连接的 iPhone 或 Android 手机卸载 Claude（`com.anthropic.claude`）（传入 `--direct` 确认直接卸载）并验证移除结果。 |
| `screenshot` | `phone screenshot [path] [--base64]` | 将 PNG 截图保存到指定路径或默认文件路径，或使用 `--base64` 输出 Base64 编码的 PNG 数据。 |
| `browser`（`cdp`） | `phone browser <tabs\|ws\|url [new-url]\|eval <js>\|call <method> [params-json]> [--port <n>] [--tab <id-or-index>] [--protocol <webkit\|cdp>] [--cdp-compat]` | 查看浏览器标签页、打印或提供 WebSocket 端点、执行 JavaScript、读取或导航 URL，或在 Android Chrome/WebView 与 iOS 27+ WebKit Inspector 桥接上发送原始 JSON-RPC 调用。`--protocol <webkit\|cdp>` 和 `--cdp-compat` 仅适用于 `phone browser ws`（不可同时使用 `--protocol webkit` 与 `--cdp-compat`）。在 `--cloud` 模式下，仅支持配合 `--device <id>` 使用 `ws`（Cloud Android CDP WebSocket URL）。 |
| `map` | `phone map <show\|route\|validate\|sanitize\|record> ...` | 对规范的 `app-map.json` 文件执行渲染（`--format compact\|markdown\|json\|mermaid`）、路径规划（`--to`、`--app`、`--from-title`、`--max-depth`）、校验（`--strict`）、脱敏 PII 及原始坐标边（`--out`、`--in-place`、`--drop-points`）或录制（`--out`、`--steps`、`--interval-ms`、`--sanitize`，仅限本地）。 |
| `walk` | `phone walk [--app <app>] [--max-steps <n>] [--max-depth <n>] [--out <path>] [--checkpoint <path>] [--resume <path>] [--sanitize] [--dry-run]` | 通过广度优先搜索（BFS）探索本地应用，无需任何 LLM API 密钥，内置安全拒绝列表和原子检查点（`0600`）。仅限本地。 |
| `live` | `phone live [--port <0..65535>] [--interval-ms <100..10000>] [--read-only] [--open]` | 启动本地 `127.0.0.1` 浏览器 Live View，提供可交互元素叠加层、仅限浏览器的动态点击圆环、方向滑动轨迹和顶部操作横幅（同时覆盖浏览器和本地 CLI/MCP 操作，截图保持干净）、一键停止按钮、带 CSRF 保护的控制项以及可复制的 `phone` 命令。仅限本地。 |
| `record` | `phone record [--out <dir>] [--max-steps <1..500>] [--interval-ms <200..10000>] [--duration-s <1..600>] [--video] [--audio [--audio-device <name>]] [--sanitize] [--script]` | 将带时间戳的 UI 步骤（`0600` 权限的 `steps.json`）和 PNG 关键帧录制到私有 `0700` 目录中，可选生成 `recording.mp4`、`audio.wav`、PII 脱敏以及 `0700` 权限的 `replay.sh`。仅限本地（拒绝 `--cloud`）。若录制进程在中途被强行终止，请使用新的 `--out` 目录，或在确认无录制进程运行后再删除 `.phone-record.lock`。 |
| `watch` | `phone watch <recording-dir-or-video> [--ocr auto\|tesseract\|byok\|none] [--transcribe auto\|whisper\|none] [--byok-url <url>] [--byok-model <name>] [--max-frames <1..500>] [--fps <0.1..10.0>] [--loop-threshold <2..20>] [--out <path>] [--format compact\|markdown\|json]` | 使用纯 Rust 离线分析 `phone record` 目录或独立视频文件，检测场景变化以及卡顿或 2 至 4 周期循环，并支持可选的本地 `tesseract` OCR、本地 Whisper 音频转录（`PHONE_CLI_WHISPER_MODEL`）或按需开启的 BYOK 视觉 OCR（`https://` 或回环 `http://` 的 `--byok-url` 配合 `--byok-model` 以及 `PHONE_CLI_API_KEY` 或 `OPENAI_API_KEY`；否则零网络调用）。仅限本地、仅限 CLI（拒绝 `--cloud`）。 |
| `setup vision`（`vision`） | `phone setup vision [--model default\|ppocr-en\|ui-det\|all\|<id>] [--dir <path>] [--status] [--dry-run]` / `phone vision status [--dir <path>]` | 下载并按 `SHA-256` 校验按需启用的 `Apache-2.0` / `MIT` 本地 ONNX OCR 和 UI 检测模型至 `~/.cache/phone-cli/vision/`（`PHONE_CLI_VISION_DIR`），或检查本地视觉后端就绪状态（`apple-vision`、`onnx-runtime`、`tesseract`、`contrast-ui-box`）。 |
| `android pair` | `phone android pair <host:port> (<code> \| --code-env <ENV_VAR>)` | 使用纯 Rust 直接通过 TLS 1.3 + Ed25519 SPAKE2 配对 Android 无线调试，无需外部 `adb` 二进制文件（也可读取 `PHONE_CLI_PAIRING_CODE`）。 |
| `skill` | `phone skill [show\|install] [--agent claude\|codex\|cursor\|gemini\|openclaw\|hermes\|pi] [--scope user\|project] [--target\|--dir <dir>]` | 打印或安装全部 4 个内置的 `phone-cli` Agent 技能文件（`SKILL.md`、`onboarding.md`、`install.md`、`setup-prompt.md`）。省略 `--agent` 和 `--target`/`--dir` 时，会自动检测本地已安装的 Agent 目录（若均不存在则回退到 `.agents/skills/phone/SKILL.md`）并输出每个已安装的路径。 |
| `claim` | `phone claim [device] [--ttl-secs <1..86400> \| --ttl <1..86400>] [--holder <label>] [--pid <pid>] [--wait-secs <0..3600>] [--force]` | 为显式指定的设备或唯一就绪设备申请独占本地单驱动租约（由 `~/.phone-cli/leases.json` 支持）。若其他 Agent 持有该设备，除非传入 `--force`，否则返回 `device_leased` 错误并列出当前持有者、PID 和剩余 TTL。 |
| `release` | `phone release [device] [--token <token> \| --lease <token>] [--force]` | 通过 `--token` 或全局 `--lease` 释放有效的本地设备租约，或配合显式 `<device>` 与 `--force` 强制清除。 |
| `lease` | `phone lease <acquire\|renew\|release\|status> [device] [--ttl-secs <1..86400>] [--holder <label>] [--pid <pid>] [--token <token>] [--force]` | 获取、续期、释放或查看按设备划分的独占 TTL 租约（`~/.phone-cli/leases.json`），支持单调隔离令牌与已终止 PID 自动清理，用于多 Agent 协同。 |
| `daemon` | `phone daemon <start [--idle-secs <0..86400>] [--foreground] \| stop \| status>` | 启动、停止或查看基于仅限当前用户 Unix 套接字（Windows 上为带 Bearer Token 的回环 TCP）的持久化预热本地守护进程，用于加速重复 CLI 调用并保持 Android Helper DEX 通道预热。 |
| `mcp` | `phone mcp [--http [<addr> \| --bind <addr> \| --port <n>]] [--bearer-token-env <ENV_VAR>]` / `phone mcp add [all\|claude\|cursor\|codex\|pi] [--http [url]] [--bearer-token-env <ENV_VAR>]` | 在本地或配合 `--cloud` 启动 stdio 或回环 Streamable HTTP JSON-RPC 2.0 MCP 服务器（16 个工具名称：`tools/list` 中列出的 15 个工具外加 `phone_cdp` 别名；在 `--http` 下 `<addr>`、`--bind <addr>` 和 `--port <n>` 最多传入其一；通过 HTTP 控制 macOS 桌面必须提供 `--bearer-token-env`），或零网络输出客户端配置片段（`phone add-mcp` / `--print-config`）。 |

## 需要无人值守或并行手机？

本地模式无需账号也无需模型密钥，直接在你自己的 iPhone、Android 设备或模拟器上运行。当你需要无人值守运行、纯净环境重置或并行控制多台手机时，可在 [app.lusor.ai](https://app.lusor.ai) 创建 `LUSOR_API_KEY`，并传入 `--cloud` 针对 Lusor Cloud iPhone 和 Cloud Android 运行控制命令及 `phone mcp`。在 `--cloud` 模式下，浏览器调试支持对 Cloud Android 使用 `phone --cloud --device <id> browser ws`（或 `cdp ws`），而 `tabs`、`eval`、`url` 和 `call` 仅限本地使用；`map record`、`walk`、`live`、`record` 和 `watch` 也仅限本地使用（云手机请使用 Lusor 控制台中的托管 Cloud Live View）。源码位于 [github.com/lusor-ai/phone-cli](https://github.com/lusor-ai/phone-cli)，`phone-cli` 文档位于 [docs.phone-cli.dev](https://docs.phone-cli.dev)，Lusor Cloud 文档位于 [docs.lusor.ai](https://docs.lusor.ai)。

## 实用须知

- **预编译二进制文件与源码构建。** 预编译压缩包覆盖 macOS（`arm64`、`x64`）、Linux（`x64`）和 Windows（`x64`）。在 Linux（`arm64`）上，请使用 Rust 从源码构建（`git clone https://github.com/lusor-ai/phone-cli && cd phone-cli/crates && cargo build --release -p phone-cli`）。
- **iOS 27+ 与旧版 iOS 及模拟器。** 运行 iOS 27+ 的真实 iPhone 可通过 USB、Wi-Fi 或 Tailscale 直接工作，零 Xcode、零 WebDriverAgent。低于 iOS 27 的 iPhone（如 iOS 26）及已启动的 iOS/iPhone 模拟器可在安装了 Xcode 的 macOS 上使用 `phone wda`，或通过 `--wda-url <url>` 连接 Lusor 的 `apps/ios-wda` 运行器（暴露 `/state` 和 `/inputs/launch`，而非原版 Appium WebDriverAgent）。`phone devices` 还能在 macOS 上自动发现并分类已启动的 iPad、Apple TV、Apple Watch 和 Vision Pro 模拟器。
- **默认本地隐私保护。** 本地命令无需 Lusor 账号、无需模型 API 密钥，也不发送任何遥测数据。仅当你配合 `LUSOR_API_KEY` 传入 `--cloud` 时才会发起云端调用。

## 配套包

- `pi-phone-cli`（[npm](https://www.npmjs.com/package/pi-phone-cli)）。封装 `phone-cli` 的零依赖原生 Pi 扩展与技能（`pi install npm:pi-phone-cli`）。
- [`blood-phone`](https://github.com/lusor-ai/blood-phone)（[npm](https://www.npmjs.com/package/blood-phone)）。首个使用 Blood 语言构建的手机控制工具（1.45 MiB 精简单二进制文件、1.17 ms 冷启动、零外部依赖）。
- `device-cli`（[npm](https://www.npmjs.com/package/device-cli)、[crates.io](https://crates.io/crates/device-cli)）。基于 `phone-cli` 的多设备封装工具，覆盖手机、平板、电视、手表、模拟器以及本地 `vphone-cli` 3.x 虚拟机。
- `tvos-cli`（[npm](https://www.npmjs.com/package/tvos-cli)、[crates.io](https://crates.io/crates/tvos-cli)）。基于 `phone-cli`、内置 Apple 平台默认配置的封装工具，面向 tvOS 和电视遥控工作流。
- `watchos-cli`（[npm](https://www.npmjs.com/package/watchos-cli)、[crates.io](https://crates.io/crates/watchos-cli)）。基于 `phone-cli`、内置 Apple 平台默认配置的封装工具，面向 watchOS 工作流。
- `wear-cli`（[npm](https://www.npmjs.com/package/wear-cli)、[crates.io](https://crates.io/crates/wear-cli)）。基于 `phone-cli`、内置 Android 平台默认配置和 Wear OS 按键示例的封装工具。

## 参与贡献

`github.com/lusor-ai/phone-cli` 是 CLI、各平台驱动、文档以及脱敏应用地图（`app_maps/<app>/app-map.json`）的 Pull Request 仓库。如需提交可复现的问题，请附带脱敏后的命令输出提交至 [github.com/lusor-ai/phone-cli/issues](https://github.com/lusor-ai/phone-cli/issues)，并在发起 Pull Request 前阅读 [CONTRIBUTING.md](CONTRIBUTING.md)。应用地图的 Pull Request 需遵循 [app_maps/SCHEMA.md](app_maps/SCHEMA.md)，且必须通过 `phone map validate <path> --strict` 校验。

在应用技能目录切换完成前，移动应用技能请提交至 [github.com/lusor-ai/lusor](https://github.com/lusor-ai/lusor)，并遵循 [CONTRIBUTING.md#app-skills](https://github.com/lusor-ai/lusor/blob/main/CONTRIBUTING.md#app-skills)。新技能与招聘挑战请提交至 `skills-unverified/<app>/SKILL.md`，已验证的更新请提交至 `skills/<app>/`。

## 致谢

`phone-cli` 基于以下开源项目与标准构建：

- Jackson Coxson 开发的 [`idevice`](https://github.com/jkcoxson/idevice) 与 [`jktcp`](https://github.com/jkcoxson/jktcp)（MIT 许可证）。提供驱动零 Xcode iOS 27+ 控制的 CoreDevice 隧道、RSD、DDI/Cryptex1、HID 及 WebInspector 协议栈。
- [Appium WebDriverAgent](https://github.com/appium/WebDriverAgent)（BSD-3-Clause 许可证）。作为 Lusor 的 [`apps/ios-wda`](https://github.com/lusor-ai/lusor/tree/main/apps/ios-wda) 运行器的上游基础，供 `phone wda` 和 `--wda-url` 在旧版 iOS 及 iOS 模拟器上使用。
- [Appium WebDriverAgent](https://github.com/appium/WebDriverAgent)（BSD-3-Clause 许可证）。为旧版 iOS 和 iOS 模拟器提供可选的 `--wda-url` 回退方案。
- [Model Context Protocol（MCP）](https://modelcontextprotocol.io)。由 `phone mcp` 暴露的 stdio JSON-RPC 2.0 服务器标准。

**诞生初衷。** 编程 Agent 已经非常擅长操控终端和浏览器，但在面对真实手机时仍受困于 Xcode 签名、脆弱的 OCR 循环和一次性脚本。`phone-cli` 将真实 iPhone、Android 设备、模拟器与可选的云手机统一在一个高速二进制文件、一套无障碍树引用模型和一个 stdio MCP 服务器之后。

## 赞助商

`phone-cli` 由以下赞助商支持：

- [Lusor](https://lusor.ai)：面向移动 AI Agent 的托管云 iPhone 与云 Android、代理、实时回放与托管扩展能力。
- [BrowseApps](https://browseapps.sh)：经验证的移动应用技能与交互式应用地图开放目录。
- [Illusory](https://illusory.io)：面向数据驱动业务的裸金属移动与住宅代理。
- [ReqRouter](https://reqrouter.com)：代理领域的 OpenRouter，为开发者提供住宅与移动代理。

手头有闲置的 iPhone、Android 手机或手机机架？欢迎前往 [Lusor Earn](https://lusor.ai/earn) 申请托管真实设备供 AI Agent 使用。
