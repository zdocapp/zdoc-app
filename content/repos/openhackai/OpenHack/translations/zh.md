# OpenHack

<p align="center">
 <a href="https://www.star-history.com/openhackai/openhack">
  <picture><source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/badge?repo=openhackai/OpenHack&type=rank&theme=dark" /><source media="(prefers-color-scheme: light)" srcset="https://api.star-history.com/badge?repo=openhackai/OpenHack&type=rank" /><img alt="Star History Rank" src="https://api.star-history.com/badge?repo=openhackai/OpenHack&type=rank" /></picture> <picture><source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/badge?repo=openhackai/OpenHack&type=trending&theme=dark" /><source media="(prefers-color-scheme: light)" srcset="https://api.star-history.com/badge?repo=openhackai/OpenHack&type=trending" /><img alt="GitHub Trending Repository of the Day" src="https://api.star-history.com/badge?repo=openhackai/OpenHack&type=trending" /></picture>
 </a>
</p>

OpenHack 是一款本地 AI 安全扫描器。它可以审查源代码，并对你已获授权测试的运行中 Web 应用执行渗透测试。选择一个项目或目标，连接你的 AI 提供商，然后在浏览器仪表盘或终端中查看发现的问题。

![OpenHack v2 演示：展示引导配置、扫描与查看发现结果](docs/assets/openhack-v2-demo.gif)

OpenHack 主要做两件事：

- **源码扫描（Source scans）**：测绘你的代码库，分配聚焦的源码审查任务，对每个候选问题发起质疑，并评估证据。确认的问题会附带一个可供你自行运行的概念验证（PoC）。
- **渗透测试（Pentests）**：在 Docker 沙箱中从外部测试运行中的 Web 应用，由独立的智能体复现每个发现的问题，并编写与运行概念验证。详见[渗透测试](#pentests)和[基准测试](https://openhack.com/benchmarks)。

扫描历史、发现的问题、备注和配置都保存在你的本地工作区中。无需注册账号。每次审查时，所选的 AI 提供商会处理所需的源码片段或请求。

## 安装

在 macOS 或 Linux 上：

```sh
curl -fsSL https://install.openhack.com | sh
```

安装脚本目前会选择 **v2.1.1**。它会自动检测你的操作系统和处理器架构，下载对应的 GitHub 发布压缩包，校验其 SHA-256 校验和，并将 `openhack` 安装到 `~/.local/bin`。许可证声明保存在 `~/.local/bin/openhack-licenses`。它无需 sudo 权限，不会修改 shell 配置文件，也不会自动启动应用。如有需要，请将该目录添加到当前终端的 PATH 中：

```sh
export PATH="$HOME/.local/bin:$PATH"
openhack
```

如需指定版本或安装目录：

```sh
curl -fsSL https://install.openhack.com | sh -s -- --version 2.1.1 --install-dir "$HOME/.local/bin"
```

**发布状态：** [v2.1.1 现已提供](https://github.com/openhackai/OpenHack/releases/tag/v2.1.1) macOS 和 Linux 版本。两个 macOS 构建均已完成 Developer ID 签名和 Apple 公证。Windows 下载将推迟至发布者签名就绪。早期版本使用旧版框架（harness），本脚本不会安装它们。

如需手动安装，请使用 [GitHub Releases](https://github.com/openhackai/OpenHack/releases) 上的独立下载包。选择与你的操作系统和处理器匹配的压缩包：

| 操作系统 | 处理器 | 压缩包后缀 |
| --- | --- | --- |
| macOS | Apple Silicon | `darwin-arm64.tar.gz` |
| macOS | Intel | `darwin-x64.tar.gz` |
| Linux | ARM64 | `linux-arm64.tar.gz` |
| Linux | x64 | `linux-x64.tar.gz` |

独立可执行文件已包含 Bun 运行时、仪表盘静态资源和渗透测试引擎。无需单独安装 Bun、Node.js、Python 或其他软件包；渗透测试还需要 Docker（详见[渗透测试](#pentests)）。Linux 压缩包面向 glibc 系统，这些构建不支持 Alpine/musl。

解压压缩包，然后运行 `openhack`。你可以将可执行文件放到 `PATH` 中的任意目录，以便在任何终端中运行。压缩包还包含许可证和构建清单；每个下载文件都附带一个独立的 SHA-256 校验和文件。

执行扫描需要一个 AI 提供商。API 密钥模式无需额外的提供商软件。如需使用 Codex 或 Claude Code 订阅，请安装并登录该提供商的官方 CLI。

## 开始首次扫描

```sh
openhack
```

OpenHack 会在 **http://127.0.0.1:6969** 打开仪表盘。内联设置引导分为四个步骤：

1. **连接提供商。** 使用现有的 Codex 或 Claude Code 登录状态，保存 API 密钥（OpenAI、Anthropic、Morph、Silk Compute，或 OpenRouter、Together AI、Fireworks AI、Groq、DeepSeek、Mistral AI、xAI、Cerebras 或 AI/ML API 等托管服务），或者添加其他兼容 OpenAI 的端点。
2. **选择模型。** 从提供商列出的模型中选择，或手动输入模型 ID。
3. **选择项目。** 使用原生文件夹选择器浏览，或输入目录路径。在没有原生选择器的系统上，可使用内置的文件夹浏览器。你也可以跳过此步，稍后再扫描。
4. **开始扫描。** 检查设置并跟踪扫描进度。

设置完成后，**Run scan** 会打开一个页面，你可以在其中选择之前扫描过的项目或其他文件夹，以及本次扫描使用的提供商和模型。

仪表盘会在后台运行。关闭浏览器不会停止它；再次运行 `openhack` 即可重新打开。使用 `openhack --no-open` 可在不打开浏览器的情况下启动，或使用 `openhack --port 6970` 选择其他端口。

## 提供商

| 提供商 | 认证方式 | 计费方式 |
| --- | --- | --- |
| OpenAI API | OpenAI API key | 你的 API 账户 |
| Anthropic API | Anthropic API key | 你的 API 账户 |
| Morph | Morph API key | 你的 Morph 账户 |
| Silk Compute | Silk Compute API key | 你的 Silk Compute 账户 |
| 托管的 OpenAI 兼容服务 | OpenRouter、Together AI、Fireworks AI、Groq、DeepSeek、Mistral AI、xAI、Cerebras 或 AI/ML API 的 API 密钥 | 对应服务的账户 |
| 自定义端点 | 其他任何兼容 OpenAI 的 API（Chat Completions 或 Responses），支持 Bearer 密钥、其他请求头中的密钥或无密钥 | 由该端点计费 |
| Codex | 官方 Codex CLI 登录 | 取决于登录方式，计入 ChatGPT 套餐额度或 API 账单 |
| Claude Code | 官方 Claude Code CLI 登录 | 计入你的 Claude 套餐使用额度 |

你可以在 **Settings** 中连接提供商，或通过环境变量配置 API 访问：

```sh
export OPENAI_API_KEY='your-api-key'
openhack scan /path/to/project --openai

export ANTHROPIC_API_KEY='your-api-key'
openhack scan /path/to/project --anthropic

export MORPH_API_KEY='your-api-key'
openhack scan /path/to/project --provider morph

export SILK_API_KEY='your-api-key'
openhack scan /path/to/project --provider silkcompute
```

自定义端点可在 **Settings · Provider** 中设置：包括名称、基础 URL（通常以 `/v1` 结尾）、API 类型（大多数网关和模型服务器使用 Chat Completions，OpenAI 和 Azure OpenAI 使用 Responses）以及密钥传递方式。它适用于 OpenRouter 或 LiteLLM 等网关，以及你本地运行的 vLLM、Ollama 或 LM Studio 等模型服务器。当端点无法列出其模型时，请在 Settings 中输入模型 ID；若端点未配置模型，扫描和助手会拒绝使用并给出提示。扫描需要支持工具调用（tool calling）的模型。

源码扫描支持上述所有提供商。渗透测试需要 OpenAI、Morph、Silk Compute 或兼容 OpenAI 的端点（托管或自定义）；Codex 或 Claude Code 订阅目前还不能运行渗透测试。

对于现有订阅：

```sh
codex login
openhack scan /path/to/project --codex

claude auth login
openhack scan /path/to/project --claude-code
```

OpenHack 始终掌握扫描工作流和源码工具的控制权。订阅适配器会在隔离的临时目录中调用提供商 CLI，并禁用其原生执行工具。它们会复用 CLI 的认证状态，而不会复制其登录令牌。

请使用支持 OpenHack 隔离参数的最新版本提供商 CLI。模型访问权限和使用额度取决于你的提供商账户。由于每轮工具调用都会重新调用 CLI，订阅请求可能会较慢。

在 Settings 或终端中选择提供商和模型：

```sh
openhack providers
openhack config set provider codex
openhack config set model gpt-6-sol
openhack config set reasoning high
```

切换已保存的提供商时会选择其默认模型。为单次扫描指定的模型仅对该次扫描生效。恢复的扫描会保留其原有的提供商、模型和配置。

## 仪表盘

- **OpenHack Assistant：** 首页。你可以用自然语言询问项目和发现的问题，也可以让它启动扫描、恢复扫描、分诊问题或设置渗透测试。创建、编辑、删除或启动渗透测试时会显示一张需你先批准的 Run / Cancel 卡片；API 密钥永远不会经过聊天界面。
- **Dashboard：** 项目概览、未解决问题、严重程度统计和最近扫描。
- **Scans：** 所有项目、实时活动、智能体任务、覆盖率、发现的问题、预估费用，以及停止或恢复扫描的控制按钮。
- **Findings：** 在同一个收件箱中汇总代码和渗透测试发现：源码或请求/响应证据、验证结果、概念验证、修复建议、备注，以及手动标记 open/resolved/dismissed 状态。**Validated** 筛选器会隐藏所有未确认的问题，**Copy for agent** 可将问题交给编程智能体处理。
- **Pentests：** 针对运行中 Web 应用的渗透测试任务、实时进度、已发现路由与问题关联关系的图谱，以及每次运行的结果。详见[渗透测试](#pentests)。
- **Projects：** 你扫描过的每个文件夹，以及其对应的扫描记录和未解决问题。
- **OpenHack Pro：** 了解企业版产品的业务影响评估、分诊、自动修复和 Slack 集成功能。这些属于 Pro 版能力，未在本地扫描器中启用。
- **Settings：** 提供商凭据、模型、推理强度、工作线程数、单次扫描最大花费、工具轮次、系统指令、渗透测试默认设置、更新和本地配置。

扫描费用根据提供商公布的 token 价格估算；对于订阅以及没有公开价格的模型，费用会显示为未知。在价格已知的情况下，扫描达到花费上限（除非你修改，否则默认为 $50）时会自动停止。

包含有用结果但仍有未完成工作的扫描会标记为 **Partial**。其已发现的问题仍可查看，恢复扫描会重试未完成的任务。部分完成的扫描并不意味着代码库没有问题。

## 渗透测试

渗透测试会在 Docker 沙箱内像攻击者一样从外部测试运行中的 Web 应用，该沙箱唯一的出口是一个仅允许访问范围内主机的代理。它会测绘应用、进行测试、由独立方验证每个发现的问题，并为每个问题编写并运行概念验证。

渗透测试发送的每个请求都会携带请求头 `X-OpenHack-Engagement: <the pentest's ID>`，以便目标所有者识别测试流量并进行拦截。该 ID 即为仪表盘中渗透测试地址里的 ID。代理会在明文 HTTP 上设置该请求头；在 HTTPS 内部，由沙箱自身的工具（curl、Python、ffuf、sqlmap、浏览器）发送。在浏览器中，这会使跨域请求像使用任何自定义请求头一样先征求对方源的许可。

仅测试你已获授权测试的系统。每个任务都会记录授权方，当目标或范围发生变化时，仪表盘会要求你再次确认。

渗透测试需要：

- **Docker**，处于运行状态（Docker Desktop、OrbStack 或 Colima）。如果已安装但未启动，Pentests 页面会将其启动。如果未安装，页面会提供 [Docker 安装页面](https://docs.docker.com/get-started/get-docker/) 的链接；OpenHack 不会为你下载或安装 Docker。
- **模型**，来自 OpenAI、Morph、Silk Compute 或自定义 OpenAI 兼容端点。若默认提供商支持渗透测试，则优先使用它，否则使用已连接的第一个符合条件的提供商。

无需手动安装其他任何东西。渗透测试引擎运行在自己的容器中，因此不需要 Python。它的三个镜像（引擎、带浏览器和测试工具的智能体沙箱，以及出口代理）会在首次渗透测试前下载并在之后复用；尚未发布的构建则会改为在本地构建它们。

### 邮箱验证（可选 OpenHack 登录）

在托管邮箱搭建完成之前，此功能默认关闭；使用 `OPENHACK_ACCOUNT=1` 启动 OpenHack 可将其开启。

许多应用在新账户登录前会通过邮件发送验证码或链接。为了测试这些流程，渗透测试需要一个自己的收件箱。在 **Settings → OpenHack account** 中，选择 **Sign in with OpenHack** 并在浏览器中批准代码。此后每次运行都会分配几个位于 `inbox.openhack.com` 的仅接收邮箱地址。测试器会使用它们注册账户并读取收到的确认码和链接。

登录是可选的，OpenHack 的其他功能都不需要它。不登录时，渗透测试照常运行，只是会跳过需要邮箱的流程。登录后，发送给 OpenHack 的唯一数据是对邮箱地址的请求（需要几个，以及由目标主机名生成的标签）以及检查新邮件的请求。发送到这些地址的邮件由 OpenHack 接收，并在七天后删除。你的源代码、发现的问题、报告和模型密钥都会留在本地设备上。你可以在同一位置退出登录；登录信息保存在工作区的 `account.json` 中，仅对你本人可读。

每个渗透测试任务都会设置时间上限和花费上限；达到其中任一上限时运行就会停止。花费上限需要模型价格：Morph 和 Silk Compute 会公布其价格，OpenAI 的价格位于 `src/harnesses/pentest/engine/prices.json`。对于其他模型，仅适用时间上限，Pentests 页面也会明确说明。测试账户密码保留在任务文件中，永远不会由仪表盘 API 返回，并且一旦交给引擎容器就会立即从宿主机磁盘上移除。

## 终端命令

```sh
openhack scan                         # Scan the current directory
openhack scan /path/to/project
openhack scan . --workers 4 --steps 20
openhack scan . --context 'Multi-tenant API; verify tenant isolation.'
openhack scan . --json --fail-on high

openhack scans                       # Current project's history
openhack scans --all                 # All projects
openhack show SCAN_ID
openhack resume SCAN_ID --steps 30

openhack findings --severity high --state open
openhack status SCAN_ID:FINDING_ID resolved
openhack note SCAN_ID:FINDING_ID 'Reviewed the authorization boundary.'

openhack providers                   # Which providers are ready
openhack config                      # Show settings
openhack config set model gpt-6-sol
openhack docker status               # Whether Docker is ready for pentests

openhack update                      # Install the newest release
openhack update check

openhack dashboard status
openhack dashboard stop
openhack version
openhack help scan
```

渗透测试在仪表盘中启动和跟踪。

`scans` 和 `findings` 默认针对当前项目；传入目录路径或 `--all` 可扩大范围。仪表盘始终显示所有项目。使用 `openhack help` 或 `openhack COMMAND --help` 查看完整命令参考。

进度信息输出到 stderr；`--json` 将最终报告写入 stdout。扫描退出码含义如下：`0` 表示完成，`1` 表示失败/部分完成或输入无效，`2` 表示存在符合 `--fail-on` 条件的未解决且已验证漏洞，`130` 表示被取消。

在终端扫描中按 Ctrl+C 会保存检查点。仪表盘扫描请使用 Stop（停止）。恢复扫描需要相同的源码快照；修改源码后，请启动新的扫描。`openhack dashboard stop` 会在关闭仪表盘之前为该仪表盘拥有的扫描保存检查点。

## 数据与源码处理

OpenHack 监听回环地址，并将工作区存储在 `~/.openhack` 下：

```text
settings.json
credentials.json
account.json              # the optional OpenHack sign-in, when you use it
telemetry.json            # the random ID for the install and update event
updates.json              # when OpenHack last checked for a new release
chats/                    # conversations with the assistant
dashboard-<port>.json
dashboard-<port>.log
projects/<project-hash>/
  project.json
  scans/<scan-id>.json
  triage.json
pentests/<engagement-id>/
  engagement.json
  triage.json
  runs/<run-id>.json
  runs/<run-id>/          # the engine's report, events, transcript and proxy log
pentest/                  # the pentest engine, extracted by standalone executables
```

使用 `OPENHACK_HOME` 或 `--home DIRECTORY` 可选择其他工作区。报告包含源码证据、覆盖率、配置、用量、活动记录和检查点。分诊状态会在同一项目的历次扫描之间保留；旧报告仍可在扫描历史记录中查看。

保存的 API 密钥以本地明文形式存储在 `credentials.json` 中，并在支持的系统上设置仅限所有者访问的文件权限。它们不会通过仪表盘 API 返回，也不会包含在报告中。环境变量中的 API 密钥优先级高于保存的密钥。提供商登录令牌仍由提供商 CLI 管理。

源码收集会遵循 `.gitignore` 和 `.openhackignore`，跳过符号链接以及常见的凭据/依赖/构建路径，并记录排除项和不完整的覆盖情况。扫描前请将敏感路径添加到 `.openhackignore` 中。

项目代码仅被读取，不会被执行。必要的源码片段和路径会被发送到你选择的远程 AI 提供商；扫描并非离线推理。OpenAI API 请求使用 `store: false`。提供商的使用条款和数据保留政策仍然适用。发现结果属于 AI 源码审查，并不代表成功利用了运行时漏洞。每个已确认的漏洞都会根据源码编写概念验证（PoC），目标和凭据部分使用占位符。OpenHack 不会运行它：请仅在你拥有或获授权测试的实例上使用，或者运行[渗透测试](#pentests)以针对运行中的应用验证漏洞。本地扫描器不会自动修改代码或创建拉取请求。

## 更新

OpenHack 每天会检查几次 GitHub 上是否有新版本。如有新版本，仪表盘会显示带有 **Update**（更新）按钮的通知，Settings → Workspace 中也有同样的按钮。在终端中：

```sh
openhack update          # download, check and install the newest release
openhack update check    # only say whether there is one
```

更新会从 GitHub 下载适用于你系统的发布版本，校验其公布的 SHA-256 和 OpenHack 签名，确认新可执行文件可以运行，然后替换已安装的版本。正在运行的后台仪表盘会使用新版本重启。扫描数据会保留在你的工作区中。当有扫描或渗透测试正在运行时，更新会被拒绝。

检查操作仅向 GitHub 请求最新版本信息，不会发送关于你或你工作的任何内容。你可以在 Settings（设置）中关闭它，也可以通过 `openhack config set updateCheck off` 或设置 `OPENHACK_NO_UPDATE_CHECK=1` 来关闭；关闭后仍可手动更新。

2.0.0 版本没有更新器。请重新运行一次安装脚本以获取更新器：`curl -fsSL https://install.openhack.com | sh`。从源码运行的副本请通过 git 更新，Windows 下载包则需手动替换。

## 匿名安装与更新事件

OpenHack 在安装时发送一次事件，并在每次更新时发送一次事件。这是唯一的遥测数据。事件包含：

- OpenHack 版本号，以及更新时所替换的旧版本号
- 操作系统和处理器类型（例如 `darwin`、`arm64`）
- 为此次安装生成的随机 ID，存储在数据目录的 `telemetry.json` 中

它不包含有关你的项目、代码、目标、发现结果、提供商、模型或 OpenHack 使用方式的任何信息。该事件会发送到 OpenHack 自有服务器（`telemetry.openhack.com`），而非分析公司。服务器仅存储该事件及其到达时间，不会存储你的 IP 地址或位置信息。

你可以在 Settings → Workspace 中关闭它，或者运行 `openhack config set telemetry off`，也可以设置 `OPENHACK_TELEMETRY=0` 或 `DO_NOT_TRACK=1`。在 CI 环境中或从源码运行时不会发送任何数据。设置 `OPENHACK_TELEMETRY_DEBUG=1` 可在每次发送事件时将其打印出来。

## 开发

安装 `.bun-version` 中固定的 Bun 版本，然后执行：

```sh
git clone https://github.com/openhackai/OpenHack.git
cd OpenHack
bun install --frozen-lockfile
bun run dev
```

开发界面运行在 **http://localhost:5173** 并支持热重载，其 API 默认使用端口 6969。如果已安装的仪表盘已占用该端口：

```sh
OPENHACK_DEV_API_PORT=6970 bun run dev
```

除非你覆盖 `OPENHACK_HOME`，否则开发环境将使用同一工作区。要在现有扫描历史记录上重放完整的引导流程，请打开 `http://localhost:5173/?demo=onboarding#/`。完成设置后会启动一次真实扫描并打开完整的扫描列表。此重放功能仅用于开发，不包含在生产构建中。

验证流程不会调用付费模型 API：

```sh
bun run check          # Types, deterministic tests, production build
bun run test:package   # Extracted package and dashboard lifecycle
bun audit
```

渗透测试引擎有其自己的测试，使用模拟的模型和沙箱：

```sh
cd src/harnesses/pentest/engine
python3 -m venv .venv && .venv/bin/pip install -e ".[test]"
PYTHONPATH=src .venv/bin/python -m pytest
```

终端取消测试在 macOS/Linux 上使用 Python 3 标准库的 PTY 支持。这是开发测试依赖项，并非 OpenHack 的安装要求。

## 构建独立可执行文件

```sh
bun run build:standalone
bun run test:standalone
```

这会为当前构建机器生成 `dist/openhack`（或 `dist/openhack.exe`）。要构建所有受支持的目标平台或单个目标平台：

```sh
bun run build:all
bun run package:standalone --all

bun run build:standalone --target=bun-linux-x64
bun run package:standalone bun-linux-x64
```

跨平台可执行文件输出至 `dist/standalone/<platform>/`；带版本号的归档包和校验和输出至 `dist/releases/`。`bun run sign:release` 会使用 `OPENHACK_RELEASE_KEY_FILE` 指定的发布密钥对每个归档包进行签名；应用内更新器仅安装已签名的发布版本。CI 会在六个目标平台各自的操作系统和架构上构建并冒烟测试对应产物，包括在 `PATH` 中无运行时的情况下的仪表盘资源以及启动/复用/停止行为。

通用构建工作流上传的是未签名的 CI 产物。独立的 **Signed macOS builds** 工作流从 `main` 手动触发：它使用 Developer ID 进行签名，要求通过 Apple 公证（notarization），在原生架构上测试已签名的可执行文件，然后才会打包归档文件和最终校验和。它绝不会自动发布正式版本。Windows 发布者签名仍是独立的发布前置条件。仅交叉编译成功并不等同于原生运行时测试。

macOS 工作流使用以下 Actions secrets：`MACOS_CERTIFICATE_P12`（包含中间证书的 base64 PKCS#12 身份信息）、`MACOS_CERTIFICATE_PASSWORD`、`MACOS_SIGNING_IDENTITY`、`APPLE_NOTARY_KEY_P8`、`APPLE_NOTARY_KEY_ID` 和 `APPLE_NOTARY_ISSUER`。签名密钥会被导入到一个隔离的临时钥匙串中，并在任务结束后删除。本仓库不应包含任何凭据。该工作流拒绝在未合并的分支上运行。

如需本地签名，请设置 `OPENHACK_SIGNING_IDENTITY`、`OPENHACK_SIGNING_KEYCHAIN`、`OPENHACK_NOTARY_KEY_FILE`、`OPENHACK_NOTARY_KEY_ID` 和 `OPENHACK_NOTARY_ISSUER`，然后运行 `bash scripts/macos/sign-and-notarize.sh dist/standalone/darwin-arm64/openhack`（或 `darwin-x64` 可执行文件）。Apple 拒绝或超时会导致命令失败。裸可执行文件无法装订（staple）公证票据；Apple 会记录其签名哈希值。在打包之前，切勿修改或重新签名已通过公证的二进制文件。

## 许可证

Copyright (c) 2026 OpenHack。OpenHack 采用 **GNU Affero General Public License, version 3 only (AGPL-3.0-only)** 许可。完整条款（包括分发以及通过网络使用的修改版本的源码共享义务）请参阅 [LICENSE](LICENSE)。如许可证所述，OpenHack 不提供任何担保。

此许可证自许可证变更提交起生效。此前已发布的 **v2.0.0** 版本及更早的 MIT 许可修订版本保留其原有的 MIT 条款。

源码和构建说明可在[此仓库](https://github.com/openhackai/OpenHack)中获取。对于特定发布版本，请使用其对应的 Git 标签获取相应源码。

第三方组件保留其各自的许可证；请参阅 [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md)。独立分发包包含 Bun、字体及依赖项的许可证声明。
