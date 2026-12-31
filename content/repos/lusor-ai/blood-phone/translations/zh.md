# blood-phone

<p align="center">
  <a href="https://github.com/lusor-ai/blood-phone/actions/workflows/ci.yml"><img src="https://github.com/lusor-ai/blood-phone/actions/workflows/ci.yml/badge.svg" alt="CI"></a>
  <a href="https://www.npmjs.com/package/blood-phone"><img src="https://badgen.net/npm/v/blood-phone" alt="npm 版本"></a>
  <a href="LICENSE"><img src="https://badgen.net/badge/license/MIT/blue" alt="许可证：MIT"></a>
  <a href="https://blood-lang.org"><img src="https://badgen.net/badge/written%20in/Blood/B91C1C" alt="使用 Blood 编写"></a>
</p>

<p align="center">
  <a href="https://x.com/lusor_ai"><img src="https://shieldcn.dev/badge/Follow_on_X-000000.svg?size=sm&logoColor=fff&logo=x" alt="在 X 上关注"></a>
  <a href="https://discord.gg/9tET4gQPV4"><img src="https://shieldcn.dev/badge/Join_the_Discord-5865F2.svg?size=sm&logoColor=fff&logo=discord" alt="加入 Discord"></a>
  <a href="https://lusor.ai"><img src="https://shieldcn.dev/badge/Visit_lusor.ai-111111.svg?size=sm&logoColor=fff" alt="访问 lusor.ai"></a>
</p>

<p align="center">
  <a href="#quick-start">快速开始</a> ·
  <a href="#compared-with-appium-410">Appium 对比</a> ·
  <a href="#cli-commands">命令</a> ·
  <a href="#mcp-server">MCP（一键安装）</a> ·
  <a href="#benchmarks">基准测试</a>
</p>

<!-- Keep these links. Translations will automatically update with the README. -->
[Deutsch](https://zdoc.app/de/lusor-ai/blood-phone) | 
[English](https://zdoc.app/en/lusor-ai/blood-phone) | 
[Español](https://zdoc.app/es/lusor-ai/blood-phone) | 
[Français](https://zdoc.app/fr/lusor-ai/blood-phone) | 
[日本語](https://zdoc.app/ja/lusor-ai/blood-phone) | 
[한국어](README.ko.md) | 
[Português](https://zdoc.app/pt/lusor-ai/blood-phone) | 
[Русский](https://zdoc.app/ru/lusor-ai/blood-phone) | 
[中文](https://zdoc.app/zh/lusor-ai/blood-phone)

![blood-phone：从终端控制 iPhone 和 Android 手机](.github/assets/blood-phone-hero.jpg)

首个使用 Blood 构建的手机控制工具。仅需一个 1.53 MiB 的纯 Blood 二进制文件，即可通过终端或 MCP 控制 Android 和 iPhone 设备，在 iOS 27+ 上无需安装 Xcode。

`blood-phone` 零第三方 Blood 包、零 `std.Unsafe`、零 C FFI、零 Blood TLS 或加密实现。使用 Blood `0.0.22` 编译为单个原生可执行文件，冷启动中位数为 1.17 ms，支持带代际标识的 `{ ref, seq }` 快照引用、Markdown 屏幕输出以及内置的 stdio JSON-RPC 2.0 MCP 服务器。

- **二进制体积：** 剥离符号后为 1.53 MiB（`1,605,008` 字节，Linux x86_64）
- **冷启动时间：** 中位数 1.17 ms（`--version`，25 次运行）
- **依赖项：** 0 个外部 Blood 包、0 处 `std.Unsafe`、0 处 C FFI、0 处 Blood TLS
- **协议：** 固定参数列表的本地 Android `adb`（手机、平板、Android TV、Fire TV、Wear OS）、无需 Xcode 的 iOS 27+ 配套 `phone` 辅助程序（USB、Wi-Fi、Tailscale）、原生 `vphone` 3.x（`3.6.0`）/ `vphone-blood` Unix 域套接字（`~/.vphone/machines/*/vphone.sock`、`--vphone-sock`、`VPHONE_SOCK`）、回环 HTTP iPhone WebDriverAgent（`--wda-url`）以及 stdio JSON-RPC 2.0 MCP（12 个工具）

### 与 Appium 4.1.0 对比

| 指标 | Appium 4.1.0（`xcuitest` + `uiautomator2`） | `blood-phone` 0.4.0 | 差异 |
| --- | ---: | ---: | ---: |
| 安装占用空间 | 142 MiB（15,419 个文件） | 1.53 MiB（1 个二进制文件） | 小 93 倍 |
| `--version` 冷启动（25 次中位数） | 621 ms | 1.17 ms | 快 500 倍以上 |
| 外部包 | 205 个包 | 0 个包 | 零依赖 |

在 Linux x86_64（AMD EPYC 7F72，Node 22.23.4）上通过 `npm i --omit=dev --ignore-scripts appium appium-xcuitest-driver appium-uiautomator2-driver` 测得。Appium 是一个支持多种驱动程序的完整 WebDriver 服务器；`blood-phone` 在 Android 上使用 `adb`，在无需 Xcode 的 iOS 27+ 上使用配套 `phone` 辅助程序，在 iOS 27 之前的系统或模拟器上使用回环 WebDriverAgent。启动数据衡量的是 `--version` 进程冷启动时间，而非点击延迟。

> Blood `0.0.22` 仍是 pre-alpha 阶段的语言与编译器。如需浏览器 CDP、本地 Live View、录制、应用地图或可选的云手机，请使用 Rust 版 [phone-cli](https://github.com/lusor-ai/phone-cli) 二进制文件或 [lusor.ai](https://lusor.ai)。

## 快速开始

使用 `curl` 安装预构建二进制文件（当 `PATH` 中尚无 `phone` 时，也会获取经 SHA-256 校验的配套 `phone` 辅助程序到 `~/.blood-phone/bin/phone`；设置 `BLOOD_PHONE_NO_IOS_HELPER=1` 可跳过）：

```sh
curl -fsSL https://raw.githubusercontent.com/lusor-ai/blood-phone/main/install.sh | sh
```

或者通过 `npx` 运行（首次运行设备命令时会下载并通过 SHA-256 校验平台二进制文件及配套的 iOS 27+ 辅助程序）：

```sh
npx -y blood-phone devices
npx -y blood-phone doctor
npx -y blood-phone read -i
```

或者安装 MIT 许可的 Pi 扩展与技能（`pi-blood-phone`，提供 11 个 `blood_phone_*` 工具及 `/blood-phone` 命令）：

```sh
pi install npm:pi-blood-phone
```

验证环境并读取手机屏幕：

```bash
blood-phone doctor
blood-phone devices
blood-phone snapshot -i
blood-phone read -i
```

## 从源码构建

需要 Blood `0.0.22` 工具链（`PATH` 中需包含 `blood`）。

```bash
blood --all-errors check
blood lint
blood test
blood build --release -o ./blood-phone
```

## CLI 命令

![用于控制 Android 和 iPhone 的 blood-phone 终端输出](.github/assets/blood-phone-demo.png)

所有命令默认输出紧凑文本，`read` 命令默认输出 Markdown。可在参数列表的任意位置传入 `--format compact`、`--format markdown`（别名 `md`）或 `--format json`（或 `--json`）。

```bash
# Inspect attached phones and local drivers
blood-phone --version
blood-phone devices --json
blood-phone doctor

# Read the screen with generational seq and e0..eN refs
blood-phone snapshot -i
blood-phone snapshot --format md
blood-phone read -i

# Tap or long-tap by snapshot ref, coordinates, or 0-based live selector
blood-phone tap e4 --seq 1
blood-phone tap 540 659
blood-phone tap --text "Network & internet" --index 0
blood-phone long-tap e4 --seq 1 --ms 800

# Target a local vphone 3.x or vphone-blood Unix socket directly
blood-phone --vphone-sock ~/.vphone/machines/ios27/vphone.sock devices
blood-phone --vphone-sock ~/.vphone/machines/ios27/vphone.sock apps --filter running
blood-phone --vphone-sock ~/.vphone/machines/ios27/vphone.sock apps --bundle-id com.apple.Preferences
blood-phone --vphone-sock ~/.vphone/machines/ios27/vphone.sock snapshot -i

# Type text into the focused field or a targeted element
blood-phone type "wifi"
blood-phone type "wifi" --ref e2 --seq 2 --clear --submit

# Swipe, scroll, press keys, open apps or URLs, and capture PNG screenshots
blood-phone swipe up --ms 250
blood-phone swipe 540 1600 540 600 --ms 300
blood-phone scroll down --amount 0.4
blood-phone press back
blood-phone press home
blood-phone open com.android.settings
blood-phone open https://example.com
blood-phone screenshot ./screen.png
blood-phone screenshot --base64 --json

# Start the built-in pure-Blood stdio MCP server
blood-phone mcp

# Deterministic offline XML formatting
blood-phone format --file bench/fixtures/medium_feed.xml --format default
blood-phone format --file bench/fixtures/medium_feed.xml --format compact
blood-phone format --file bench/fixtures/medium_feed.xml --format markdown --seq 1
```

### Markdown 输出

`blood-phone read` 和 `blood-phone snapshot --format markdown` 会输出整洁的 Markdown，并在多轮交互中保留带编号的 `eN` 引用：

```markdown
# com.android.settings

> seq: 1 | screen: 1080x2400

- [e0] text "Settings"
- **[e1]** button "Network & internet"
```

可交互控件使用加粗的引用标签（`**[e1]**`）。非交互节点使用普通引用标签（`[e0]`）。

### 全局参数

| 参数 | 说明 |
| --- | --- |
| `-d`, `--device <id-or-name>` | 当连接了多台设备时，指定 Android 序列号、iOS 27+ UDID 或设备名称、`vphone:<vm>` id，或回环 WDA URL。 |
| `--vphone-sock <path>` | 指定本地 `vphone` 3.x 或 `vphone-blood` Unix 域套接字（`vphone.sock`；也可通过 `VPHONE_SOCK` 指定）。 |
| `--wda-url <url>` | 指定 iPhone WebDriverAgent 的回环 `http://` URL（`127.0.0.1`、`localhost` 或 `[::1]`）。 |
| `--session`, `--id <name>` | 用于跨轮次快照持久化的会话标识符（默认按设备自动生成）。 |
| `--format <fmt>` | 输出格式：`compact`、`markdown`（别名 `md`）或 `json`。 |
| `--json` | 对所有命令和错误都在 stdout 上输出严格的 JSON。 |
| `-V`, `--version` | 打印版本号。 |
| `-h`, `--help` | 打印根命令或子命令的用法说明。 |

### 命令参考

| 命令 | 摘要 |
| --- | --- |
| `devices` | 列出本地 Android（`adb`）、无需 Xcode 的 iOS 27+（原生辅助程序）、本地 `vphone.sock` 以及回环 iPhone（WDA）设备，并附带 `formFactor` 与 `deviceOs` 元数据（`ios`、`ipados`、`tvos`、`watchos`、`visionos`、`android`、`android-tv`、`fire-tv`、`wear-os`）。 |
| `doctor` | 检查 Blood 运行时、Android `adb`、无需 Xcode 的 iOS 27+ 辅助程序、本地 `vphone.sock` 以及回环 iPhone WDA 的就绪状态。 |
| `snapshot`（`tree`） | 读取带有单调递增 `seq` 和 `e0..eN` 引用的 UI 树。传入 `-i` 仅显示可交互元素（可恢复 Android 中被包裹的子节点、行以及边界相同的兄弟覆盖层标签，且不改变边界、不产生重复引用）。 |
| `read` | 将 UI 树读取为带 `seq` 和 `e0..eN` 引用的 Markdown。传入 `-i` 仅显示可交互元素。 |
| `tap` | 通过快照引用（`e0 --seq 1`）、坐标（`x y`）或从 0 开始的实时选择器（`--text`、`--desc`、`--res`、`--index`）进行点击。传入 `--long [--ms <50..10000>]` 可长按。 |
| `long-tap` | 通过快照引用、坐标或从 0 开始的实时选择器进行长按（`--ms 50..10000`，默认 `600`）。 |
| `type` | 在当前焦点输入框或目标元素（`--ref`、`--seq`、`--clear`、`--submit`）中输入 ASCII 或 Unicode 文本。在 Android 上会预先拒绝水平制表符（`\t`），使用带节流的 12 字符 `input text` 分块，并对 16 字符及以上的 ASCII 行优先使用感知 SDK 的剪贴板粘贴，失败时自动回退到分块输入。 |
| `swipe` | 按基本方向（`up`、`down`、`left`、`right`）或坐标（`x1 y1 x2 y2`）配合 `--ms` 进行滑动。 |
| `scroll` | 按指定方向滚动内容，`--amount` 取值范围为 `[0.05, 0.95]`。 |
| `press` | 按下手机、TV 或 Watch 遥控按键（`home`、`back`、`enter`、`backspace`、`tab`、`space`、`escape`、`up`、`down`、`left`、`right`、`dpad-center`、`menu`、`recent`、`search`、`volume-up`、`volume-down`、`mute`、`power`、`play-pause`、`media-play`、`media-pause`、`media-next`、`media-prev`、`rewind`、`fast-forward`、`channel-up`、`channel-down`、`captions`、`guide`、`info`、`stem-primary`、`stem-1`、`stem-2`、`stem-3`、`sleep`、`wakeup`）。 |
| `open` | 打开应用别名、Android 包名或 iOS bundle ID，或经过校验的 URL。 |
| `apps` | 列出 `vphone` 会话中的客户机应用（`--filter all\|user\|system\|running`，`--bundle-id <id>` 在 `3.6.0` 上使用服务端查找，在 `3.5.x` 上回退到本地过滤）。 |
| `screenshot` | 将 PNG 截图保存到磁盘，或输出 RFC 4648 base64（`--base64`）。 |
| `mcp` | 运行按换行符分隔的 stdio JSON-RPC 2.0 MCP 服务器。 |
| `format` | 离线解析并格式化 Android `uiautomator dump` XML 文件。 |

## MCP 服务器

`blood-phone mcp` 运行一个纯 Blood 实现的 stdio JSON-RPC 2.0 MCP 服务器（`protocolVersion` `2025-03-26`）。它通过 `std.io.StdinLineReader` 读取按换行符分隔的请求，通过 `std.io.StdoutWriter` 为每个请求写入一行响应，并在每条消息后刷新缓冲区，不会向 stdout 输出调试日志。

将其添加到 Claude Code、Cursor、Codex 或任意 stdio MCP 宿主：

```json
{
  "mcpServers": {
    "blood-phone": {
      "command": "npx",
      "args": ["-y", "blood-phone", "mcp"]
    }
  }
}
```

如果已通过 `install.sh` 安装了原生二进制文件，可将 `"command"` 设为 `"blood-phone"`、`"args"` 设为 `["mcp"]`，以彻底省去 Node 的启动开销。

### 暴露的 MCP 工具

| 工具 | 参数 | 说明 |
| --- | --- | --- |
| `phone_devices` | `vphoneSock?`, `wdaUrl?` | 列出本地 Android、无需 Xcode 的 iOS 27+、`vphone.sock` 以及回环 iPhone 设备，并附带 `formFactor` 与 `deviceOs`。 |
| `phone_doctor` | `vphoneSock?`, `wdaUrl?` | 检查本地驱动程序的就绪状态。 |
| `phone_snapshot` | `interactive?`, `format?`（`compact`、`markdown`、`json`）, `device?`, `vphoneSock?`, `wdaUrl?`, `session?` | 捕获带代际标识的 UI 快照。 |
| `phone_read` | `interactive?`, `device?`, `vphoneSock?`, `wdaUrl?`, `session?` | 将屏幕内容捕获为整洁的 Markdown。 |
| `phone_tap` | `ref?`, `seq?`, `x?`, `y?`, `text?`, `desc?`, `res?`, `index?`, `long?`, `ms?`, `durationMs?`, `device?`, `vphoneSock?`, `wdaUrl?`, `session?` | 通过引用、坐标或从 0 开始的实时选择器进行点击（当 `long: true` 或设置了 `ms` 时执行长按）。 |
| `phone_long_tap` | `ref?`, `seq?`, `x?`, `y?`, `text?`, `desc?`, `res?`, `index?`, `ms?`, `durationMs?`, `device?`, `vphoneSock?`, `wdaUrl?`, `session?` | 通过引用、坐标或从 0 开始的实时选择器进行长按（`50..10000` ms，默认 `600`）。 |
| `phone_type` | `text`, `ref?`, `seq?`, `targetText?`, `desc?`, `res?`, `index?`, `clear?`, `submit?`, `device?`, `vphoneSock?`, `wdaUrl?`, `session?` | 在当前焦点输入框或目标元素中输入文本。 |
| `phone_swipe` | `direction?`, `x1?`, `y1?`, `x2?`, `y2?`, `ms?`, `device?`, `vphoneSock?`, `wdaUrl?`, `session?` | 按方向或坐标滑动。 |
| `phone_scroll` | `direction`, `amount?`, `device?`, `vphoneSock?`, `wdaUrl?`, `session?` | 滚动当前屏幕。 |
| `phone_press` | `key`, `device?`, `vphoneSock?`, `wdaUrl?`, `session?` | 按下手机、TV 或 Watch 遥控按键。 |
| `phone_open` | `target`, `device?`, `vphoneSock?`, `wdaUrl?`, `session?` | 打开应用别名、包名或 bundle ID，或 URL。 |
| `phone_screenshot` | `device?`, `vphoneSock?`, `wdaUrl?`, `session?` | 捕获 PNG 截图并以内联 MCP `image` 块形式返回（不向宿主机写入文件）。 |

遇到 `stale_ref` 时，`tools/call` 会返回 `isError: true`，同时在 `content` 中提供可读的最新屏幕文本、在 `structuredContent` 中提供完整的最新快照对象（`expectedSeq`、`currentSeq`、`screen`），让调用方在一轮内即可选取新引用并重试。

## Pi 包

直接从 npm 安装 MIT 许可的 Pi 扩展及内置技能（`pi-blood-phone`）：

```sh
pi install npm:pi-blood-phone
```

`pi-blood-phone` 封装了 `blood-phone` 二进制文件，提供 11 个扁平的 `blood_phone_*` 工具（`blood_phone_devices`、`blood_phone_doctor`、`blood_phone_snapshot`、`blood_phone_read`、`blood_phone_tap`、`blood_phone_type`、`blood_phone_swipe`、`blood_phone_scroll`、`blood_phone_press`、`blood_phone_open` 以及返回内联 PNG 的 `blood_phone_screenshot`）、`/blood-phone [devices|doctor|snapshot|read]` 命令，且与 `pi-phone-cli` 或 `@lusor/pi-phone-use` 不存在任何工具名冲突。

## 架构与安全边界

- **Android（`src/adb_socket.blood`、`src/adb.blood`、`src/uiautomator.blood`）。** 通过 `std.sys.Net` 和 `std.sys.Poll` 原生连接本地 ADB 守护进程的 TCP 端口（`127.0.0.1:5037`，并遵循 `ADB_SERVER_SOCKET` 与 `ANDROID_ADB_SERVER_PORT`），支持 `host:devices-l`、`host:transport:<serial>`、`shell:<cmd>` 和 `exec:<cmd>`（在内存中直接获取原始 PNG 截图，不产生临时文件）。当守护进程不可达时，会自动回退到通过 `std.sys.Process` 以固定 argv 调用 `adb`。支持通过 Wi-Fi（`adb connect` 与无线调试）、USB `adb` 以及 Android 模拟器连接手机。文本输入经过加固：预先拒绝水平制表符、带节流的 12 字符 ASCII 分块、16 字符及以上时感知 SDK 的剪贴板粘贴（API 33+ 使用 `Ctrl+V`，旧版本使用 `KEYCODE_PASTE`）并在失败时分块回退、检测 Binder `Failure calling service` 以避免剪贴板写入失败后粘贴陈旧内容、提供可操作的 `uiautomator dump` 空闲状态提示，以及在 `snapshot -i` 中恢复被包裹的子节点、按钮/行和边界相同的兄弟覆盖层标签。会校验 RFC 3986 URL 协议，并对传给 `adb shell am start` 的 URL 参数进行 POSIX 单引号转义。
- **纯 Blood 的 Apple 线协议基础（`src/plist.blood`、`src/usbmuxd.blood`、`src/apple_wire.blood`）。** 实现 XML plist 1.0 与二进制 plist（`bplist00`）编解码器、原生 `usbmuxd` 客户端（macOS 与 Linux 上通过 `std.sys.Unix` 使用 `AF_UNIX` `/var/run/usbmuxd`，Windows 上通过 `std.sys.Net` 使用 TCP `127.0.0.1:27015`）、`lockdownd` 的 4 字节大端 plist 帧格式与未认证探测、`CDTunnel` 与 IPv6 帧格式、HTTP/2、RemoteXPC、RSD 以及 DTX/DVT-AX 帧格式。原生 `usbmuxd` 发现已接入 `blood-phone devices` 和 `blood-phone doctor`。Blood `0.0.22` 的 mTLS、CoreDevice 隧道与 DVT-AX 就绪矩阵见 [WIRE_PROTOCOLS.md](WIRE_PROTOCOLS.md)。
- **iPhone iOS 27+ 零 Xcode 模式（`src/ios_native.blood`）。** 与原生 `usbmuxd` 发现共存，并通过 `std.sys.Process` 以固定 argv、30 秒超时且零 Shell 插值的方式调用来自 [phone-cli](https://github.com/lusor-ai/phone-cli) 的配套 `phone` 二进制文件（默认固定为 `0.7.3`），实现实时的 mTLS/CoreDevice iOS 27+ 控制。查找顺序依次为 `BLOOD_PHONE_IOS_HELPER`（若指向不存在或不可执行的路径则明确报错）、`~/.blood-phone/bin/phone`、`PATH` 中的 `phone` 以及 `PATH` 中的 `phone-cli`。无需 Xcode 和 WebDriverAgent 即可通过 USB、Wi-Fi 和 Tailscale 工作，同时保留 `blood-phone` 自有的 `~/.blood-phone/sessions/` 引用存储、`stale_ref` 处理、Markdown 输出和 12 工具 stdio MCP 服务器。设置 `BLOOD_PHONE_NO_IOS_HELPER=1` 可在 `install.sh` 和 `npx blood-phone` 中禁用辅助程序自动下载。
- **本地 `vphone` Unix 域套接字（`src/vphone.blood`）。** 发现 `~/.vphone/machines/*/vphone.sock`（以及显式的 `--vphone-sock <path>` 或 `VPHONE_SOCK`，并通过 `lstat` 与 POSIX 套接字模式检查拒绝符号链接和非套接字文件），零外部二进制、零 `std.Unsafe`、零 C FFI。同时支持 `vphone` 3.x（已验证至 `3.6.0`，包括带 `3.5.x` 回退的定向 `apps.list` `bundle_id` 查找）的换行分隔 RPC（`{"t":"ping"}`、`{"t":"rpc",...}`）以及 `vphone-blood`（`3.6.0` ABI）的 JSON-RPC 2.0，通过有界的 `AF_UNIX` 流（`std.sys.Unix` 与 `std.sys.Poll`）与虚拟 iOS、iPadOS、tvOS、watchOS 和 visionOS 客户机通信，跨轮次会话连续性绑定到套接字路径。
- **iPhone iOS 27 之前版本及模拟器（`src/wda.blood`）。** 使用 `std.sys.Net` 和 `std.sys.Poll` 通过回环 TCP（`http://127.0.0.1:8100`、`http://localhost:8100` 或 `http://[::1]:8100`）进行明文 HTTP/1.1 通信。支持经由隔离本地隧道（`--wda-url`）、USB `iproxy` 或 iOS 模拟器连接 WebDriverAgent。拒绝 `https://`、内嵌凭据、查询字符串和非回环主机。
- **类型化效应（`src/interact.blood`、`src/mcp.blood`）。** 将设备 I/O 建模为 Blood `service DeviceTransport` 效应，将 MCP 分发建模为 `service McpExecutor`，使所有交互、`stale_ref` 连续性和 JSON-RPC 分发测试都能在零宿主机 I/O 的类型化模拟层上运行。
- **受限会话状态（`src/session.blood`）。** 将跨轮次快照原子化持久化到 `~/.blood-phone/sessions/`（或 `BLOOD_PHONE_SESSION_DIR` / `PHONE_CLI_SESSION_DIR`），具备 `0700` 目录权限校验、`0600` 文件权限、非阻塞独占建议锁、通过 `lstat` 拒绝符号链接以及设备不匹配时的 fail-closed 检查。
- **Blood 安全不变量。** 零 `std.Unsafe`、零 C FFI、零第三方包，且零 Blood TLS 或加密代码。

## 基准测试

在 Linux x86_64（AMD EPYC 7F72、Blood `0.0.22`、`rustc 1.94.1`、`bun 1.4.4`、`node v22.23.4`）上测得。完整方法论、SHA-256 字节一致性校验与注意事项见 [BENCHMARKS.md](BENCHMARKS.md)。

| 指标 | TypeScript（Bun / Node） | Rust（`phone` / `lusor-format`） | Blood（`blood-phone`） |
| --- | ---: | ---: | ---: |
| 剥离符号后的发布版二进制体积 | 102.34 MiB（Bun 运行时） | 6.60 MiB `phone` / 0.53 MiB bench | 1.45 MiB |
| `--version` 冷启动（25 次中位数 / p95） | 13.24 / 15.02 ms（Bun），45.48 / 53.42 ms（Node 包装器） | 1.76 / 2.68 ms（`phone`），1.32 / 2.09 ms（bench） | 1.17 / 1.68 ms |
| 单次 CLI 格式化（`medium_feed.xml`，中位数 / p95） | 30.61 / 35.55 ms | 1.48 / 2.20 ms | 1.92 / 2.58 ms |
| 进程内 `large_catalog.xml` default（中位数 / p95） | 5,957.5 / 8,583.8 us | 763.5 / 947.9 us | 1,547.9 / 2,091.1 us |
| 进程内 `large_catalog.xml` compact（中位数 / p95） | 3,494.2 / 4,820.5 us | 496.2 / 561.0 us | 990.3 / 1,350.7 us |
| 3 份 XML 测试样本与 269 个黄金用例的输出字节一致性 | 基线 | 完全一致 | 完全一致 |

## 需要浏览器 CDP、Live View 或托管云手机？

`blood-phone` 覆盖确定性的本地 Android（`adb`）、零 Xcode 的 iOS 27+（通过配套 `phone` 辅助程序）以及回环 iPhone（WebDriverAgent）控制，零 Blood TLS 且零第三方 Blood 包。

- **浏览器 CDP、Live View、录制与应用地图：** 请使用 [phone-cli](https://github.com/lusor-ai/phone-cli)（`npx phone-cli`）。其 Rust 二进制文件增加了 Safari 和 Chrome CDP、本地浏览器 Live View、录制与监听流水线、应用地图以及 `phone wda` Xcode 配置。
- **无人值守或并行云手机：** 请使用 [Lusor](https://lusor.ai) 获取托管的云端 iPhone 和 Android 设备，支持 Live View、回放、代理以及 `phone-cli` 中的 `--cloud` 模式。

## 许可证

MIT。详见 [LICENSE](LICENSE) 和 [NOTICE](NOTICE)。
