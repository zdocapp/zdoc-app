<div align="center">
  <img src="https://raw.githubusercontent.com/kalil0321/reverse-api-engineer/main/assets/reverse-api-banner.png" alt="Reverse API Engineer Banner">
  <br><br>
  <a href="https://pypi.org/project/reverse-api-engineer/"><img src="https://img.shields.io/pypi/v/reverse-api-engineer?style=flat&color=e50d75&labelColor=1f1f1f" alt="PyPI"></a>
  <a href="https://www.python.org/downloads/"><img src="https://img.shields.io/badge/python-3.11+-e50d75?style=flat&labelColor=1f1f1f" alt="Python"></a>
  <a href="https://opensource.org/licenses/MIT"><img src="https://img.shields.io/badge/license-MIT-e50d75?style=flat&labelColor=1f1f1f" alt="License"></a>
  <br>

[![Greptile: The War on Bugs](https://www.greptile.com/badge.svg)](https://www.greptile.com/?utm_source=oss_badge&utm_medium=readme&utm_campaign=greptile_for_open_source)

</div>

# Reverse API Engineer

> **将网站转化为 API。** 只需亲自浏览（或交由智能体自动浏览），即可获得针对网站实际调用端点的整洁、类型化的客户端。

<p align="center">
  <img src="https://raw.githubusercontent.com/kalil0321/reverse-api-engineer/main/assets/rae-agent-steam.gif" alt="智能体模式将 Steam 榜单页面转化为 API 客户端">
  <br>
  <em>智能体模式（Agent mode）</em>
</p>

---

## 工作原理

1. 提供一个目标网站和需求目标（例如“抓取所有 Apple 职位”）。
2. 浏览器访问该网站（由你手动操作，或由 AI 智能体驱动）。
3. 将网络流量捕获为 HAR 文件。
4. 你配置的模型会读取捕获的流量，并生成可直接运行的 API 客户端，支持 Python、JavaScript、TypeScript、Go、Java、C#、PHP、Ruby、C 或 PowerShell。

无需再手动打开 DevTools、复制 cURL 命令并逐一拼凑客户端代码。

## RAE Desktop 预览

观看 RAE Desktop 如何将一次 Airbnb 搜索转化为可返回 18 个纽约市房源（含价格与评分）的 Python 客户端。

[![RAE Desktop 录制 Airbnb 搜索并运行生成的 Python 客户端](assets/rae-desktop-demo.gif)](https://reverseapi.dev/demo/desktop-dark.mp4)

[观看全分辨率演示视频（46 秒，4.8 MB）](https://reverseapi.dev/demo/desktop-dark.mp4)

## 安装

```bash
uv tool install reverse-api-engineer   # or: pip install reverse-api-engineer
```

安全版 `cryptography` 依赖已不再支持 Intel macOS 或 32 位 Windows。请使用 Linux（包括 Intel 硬件）、Apple Silicon macOS 或 64 位 Windows。在已淘汰平台上安装可能会尝试不受支持的源码构建（需要 Rust 与 OpenSSL 开发工具），该安装路径不受支持。请勿降级 `cryptography` 以恢复旧版 wheel。详见[上游平台变更说明](https://cryptography.io/en/latest/changelog/#v49-0-0)。

智能体模式（默认）通过 Node.js 浏览器工具链进行抓包：包括浏览器 MCP 服务器（Playwright 或 Chrome DevTools，rae 会按锁定版本在 `~/.reverse-api/node` 下安装一次）或 Vercel `agent-browser` CLI，无需额外安装 Python 包。**手动模式（Manual mode）** 会打开你已安装的 Google Chrome。若机器上没有 Chrome，可选的 `[manual]` 扩展依赖会提供 Playwright 的浏览器：

```bash
uv tool install "reverse-api-engineer[manual]"   # or: pip install "reverse-api-engineer[manual]"
playwright install chromium
```

### 在编程智能体中使用

安装该 Skill 后，Claude Code、Codex、Cursor、OpenCode 等智能体即可了解如何调用此 CLI：

```bash
npx skills add kalil0321/reverse-api-engineer
```

然后直接向智能体提出需求，例如“帮我为这个招聘页面的职位搜索功能生成一个类型化的客户端”。该 Skill 位于 [`skills/reverse-api-engineer`](skills/reverse-api-engineer/SKILL.md)。

## 快速开始

```bash
reverse-api-engineer
> fetch all apple jobs from their careers page

# 浏览器打开。进行浏览、交互，完成后关闭即可。
# → ./scripts/apple_jobs_api/  (api_client.py, README.md, example_usage.py)
```

使用 **Shift+Tab** 切换模式：

| 模式 | 功能说明 |
|------|----------|
| `manual` | 由你操作浏览器；AI 根据捕获的流量生成客户端。 |
| `agent` | 由 AI 智能体自主驱动抓包（Playwright 或 Chrome MCP，或 Vercel agent-browser CLI）。 |
| `engineer` | 基于先前的抓包记录重新生成代码（`engineer <run_id>`）。在会话中默认作用于输入框上方显示的最近一次含 HAR 的运行；使用 `/engineer` 可选择其他运行。该模式依赖 HAR 文件，因此仅适用于 `auto`、`agent-browser` 和手动模式，不适用于 chrome-mcp 运行。 |

手动模式会记录其窗口中的每个标签页和弹出窗口，浏览器在首次使用时选择（配置中的 `manual_browser`，或 `/settings`）：
- **rae**：使用独立配置文件的单独 Chrome，位于 `~/.reverse-api/chrome`。你登录过的站点在下次抓包时仍保持登录状态。
- **mine**：打开你自己 Chrome 的新窗口，已处于登录状态。rae 会附着到该窗口的标签页及其打开的弹出窗口，而不会附着到你的其他窗口。请在 `chrome://inspect/#remote-debugging` 中开启一次远程调试，并在 Chrome 询问时点击允许。通过链接在该窗口中打开的标签页可能在 rae 跟随之前就已加载：rae 会提示这一点，重新加载该标签页即可完整记录。

录制内容包含你在该窗口中访问站点的 Cookie 和令牌。

智能体模式提供方：
- **chrome-mcp**（新配置的默认项；已有 `config.json` 将保留原提供方）：直接驱动你本机的 Chrome，从而保留现有登录会话与 Cookie。需要 Node.js 20.19+；有头模式（headed）还需要打开 Chrome 146+ 并在 `chrome://inspect/#remote-debugging` 中启用自动连接，且运行启动时需有人在电脑前同意 Chrome 的连接提示。对于有头模式，rae 会在启动前检查 Chrome 远程调试端口是否可达（不检查 Chrome 或 Node 版本），若不可达则停止并给出配置步骤；`agent --dry-run` 也会显示相同检查。无头模式（headless）会跳过该检查。`--headless` 会启动一个不带个人会话的独立无头 Chrome。如需连接另一台机器或容器中的 Chrome，请将 `chrome_browser_url`（或 `RAE_CHROME_BROWSER_URL`，或在 `/settings` 中）设为其 DevTools 地址（如 `http://172.17.0.1:9222`），rae 将直接附着到该地址而非自动连接。该模式不保存 HAR 文件，因此无法用 `engineer <run_id>` 重新生成，请改为重新运行 `agent`。
- **auto**：Playwright MCP，自动录制 HAR，无需额外配置 Chrome。
- **agent-browser**：[Vercel agent-browser](https://github.com/vercel-labs/agent-browser) **CLI**（并非 Reverse API Engineer 浏览器 MCP 服务器）。会话启动时，RAE 会优先使用 `PATH` 中已有的 `agent-browser`；否则运行 **`npm install -g <pin>`**（与配置 / `RAE_AGENT_BROWSER_PACKAGE` 保持相同锁定版本），输出黄色提示并用 **`--help`** 验证，仅当 npm 无法安装时才回退到 **`npx -y <pin>`**。提示词中会嵌入解析后的 Shell 前缀以及 **`skills get core --full`**、**`skills list`**、HAR 阶段和来自 `agent_browser_notes` 的云端说明。可通过 `agent_browser_npx_package`（可选）及环境变量 `RAE_AGENT_BROWSER_*` 调整。首次拉取 Chromium 请运行：**`agent-browser install`**（精简版 Linux 请加上 `--with-deps`）。

可选的健康检查：

```bash
agent-browser doctor --offline --quick || true
agent-browser skills list >/dev/null
```

## 配置说明

配置保存在 `~/.reverse-api/config.json`，可在 CLI 中通过 `/settings` 编辑：

```json
{
  "agent_provider": "chrome-mcp",
  "agent_browser_npx_package": "agent-browser@0.45.1",
  "agent_browser_notes": "",
  "antigravity_model": "gemini-4-hydrogen",
  "antigravity_thinking_level": null,
  "claude_code_model": "claude-sonnet-5-6",
  "claude_setting_sources": [],
  "manual_browser": null,
  "ollama_auto_start": true,
  "ollama_base_url": "http://127.0.0.1:11434",
  "opencode_auto_start": true,
  "opencode_base_url": "http://127.0.0.1:4096",
  "opencode_model": "big-pickle",
  "agy_model": null,
  "hermes_max_turns": null,
  "hermes_model": null,
  "hermes_provider": null,
  "opencode_npx_package": "@opencode/cli@2.6.6",
  "opencode_provider": "opencode",
  "opencode_silence_limit": null,
  "copilot_model": "gpt-5",
  "copilot_silence_limit": null,
  "codex_model": null,
  "codex_effort": null,
  "codex_home": null,
  "cursor_model": "composer-2.5",
  "output_dir": null,
  "output_language": "python",
  "real_time_sync": true,
  "generate_cli": false,
  "generate_mcp": false,
  "sandbox": false,
  "sdk": "claude"
}
```

- **模型（Models）**：支持 Sonnet 5.6（默认）、Sonnet 5.5、Opus 5.6（能力最强）、Opus 5.5、Opus 4.6 与 Haiku 5.5（速度最快）。配置文件和 `--model` 仍接受 Sonnet 4.6 与 Haiku 4.5。OpenCode 模型列表请参阅 [models.dev](https://models.dev)。
- **SDK**：可选 `claude`（默认）、`opencode`、`codex`（OpenAI Codex）、`cursor`、`copilot`（GitHub Copilot）、`hermes`、`agy`（Antigravity CLI，使用你的 agy 登录态）或 `antigravity`（Antigravity SDK，需配置 Gemini API 密钥）。
- **Copilot**：只要 Copilot 持续发送事件，会话就会保持运行。`copilot_silence_limit`（单位：秒，或环境变量 `RAE_COPILOT_SILENCE_LIMIT`）用于设置无事件超时停止时长；为 `null` 时默认为 600 秒。
- **Hermes**：通过 [`hermes` CLI](https://hermes-agent.nousresearch.com/docs)（而非 SDK）对已保存的抓包记录进行逆向工程。需要通过官方安装脚本安装的 Hermes Agent v2026.9.21 或更高版本（PyPI 上的版本较旧）：macOS、Linux 与 WSL2 上运行 `curl -fsSL https://hermes-agent.nousresearch.com/install.sh | bash`，Windows PowerShell 中运行 `iex (irm https://hermes-agent.nousresearch.com/install.ps1)`。在 rae 中无需配置 API 密钥：模型、提供方和认证均使用你自己的 Hermes 配置。`hermes_model` 与 `hermes_provider` 可覆盖该配置使用的模型，保持 `null` 则沿用 Hermes 当前选择；`hermes_max_turns` 可覆盖 Hermes 配置中的最大轮次限制。运行时会启用 `--ignore-rules`，因此工作区内的 `AGENTS.md` 或 `CLAUDE.md` 不会干扰执行。费用根据 CLI 上报的 token 数估算，若模型无已知定价则显示为 0。该后端仅支持 `engineer` 模式：当 `sdk` 为 `hermes` 时，`agent` 命令会在打开浏览器前停止；请先使用 `claude`、`opencode`、`copilot` 或 `cursor` 抓包，再将 `sdk` 切回 `hermes` 对该次运行进行工程化生成。`agent --dry-run` 会给出同样提示。
- **agy（Antigravity CLI）**：使用你自己的 agy 登录态（`agy login`）通过 Google 的 `agy` CLI 运行：rae 无需 API 密钥，用量计入你的 Antigravity 订阅方案，因此费用显示为 0。`agy_model` 可指定你账号可用的其他模型（通过 `agy models` 查看），`null` 则使用默认模型。与其他后端一致，运行期间会自动批准 agy 的工具调用。该后端同样支持 `agent` 运行：agy 仅从其自身配置读取 MCP 服务器，因此运行时会以 `rae-browser-<pid>-<run id>` 之名将 rae 的浏览器服务器添加到该配置中，并在结束后将其移除（连同 agy 为其保留的工具列表）；若某次运行崩溃遗留了服务器，下一次运行会将其清理。运行期间，你的其他 agy 会话也会看到该服务器。
- **使用 Gemini API 密钥的 Antigravity**：即 Antigravity SDK，同时支持 `engineer` 与 `agent` 模式。安装命令为 `uv tool install "reverse-api-engineer[antigravity]"`（或 `pip install "reverse-api-engineer[antigravity]"`），配置 `GEMINI_API_KEY` 并将 `"sdk"` 设为 `"antigravity"`（或在 `/settings` 中选择）。默认模型为 `gemini-4-hydrogen`，可通过 `antigravity_model` 或 `--model` 覆盖，并可选配置 `antigravity_thinking_level`（`"minimal"`、`"low"`、`"medium"`、`"high"` 或 `"xhigh"`）。
- **Claude 配置隔离**：Claude 会话不会加载你的 Claude Code 配置文件、`CLAUDE.md`、hooks、插件、权限规则或 MCP 服务器，避免个人配置影响智能体行为。组织级托管策略仍然生效，且 Claude Code 仍会读取自身状态（如 `~/.claude.json` 与自动记忆）。如果你的认证信息由 `~/.claude/settings.json` 提供（如 `apiKeyHelper`，或 `env` 下的 Bedrock、Vertex、代理环境变量），请将 `claude_setting_sources` 设为需要加载的层级，例如 `["user"]` 或 `["user", "project", "local"]`。列出的每一层级都会完整加载，包括其 hooks、插件、权限规则与 MCP 服务器。
- **Claude 自动压缩（auto-compaction）**：即使你在 `~/.claude.json` 中关闭了该功能，隔离会话默认仍会启用自动压缩。RAE 不会修改该文件，且当你通过 `claude_setting_sources` 显式加载配置时会跳过此覆盖。如需单次禁用自动压缩，可在环境中设置 `DISABLE_AUTO_COMPACT=1`。
- **OpenCode 配置**：使用 `sdk: "opencode"` 时，RAE 需要 OpenCode 2（已基于 2.6.6 测试）。它会复用已有服务，或通过 `npx` 下载并启动锁定版本 `@opencode/cli@2.6.6`，无需全局安装 OpenCode。若检测到 OpenCode 1 服务，将会拒绝并给出处理建议。全新配置默认使用免费的 `opencode/big-pickle` 模型。`/settings` 会先显示加载列表，随后提供可搜索的 **opencode 提供方 / 模型** 列表（来自服务端已连接且支持工具调用的目录，并标注免费 OpenCode 选项）。创建会话前，RAE 会再次校验已保存的组合，若配置无效则推荐当前可用的免费模型。较旧的 OpenCode 2 版本会被复用并给出版本警告。自动启动需要 Node.js 20+。对于自行启动的服务端，请将 `OPENCODE_PASSWORD` 设为对应密码（用户名为 `opencode`）。可通过 `OPENCODE_BASE_URL`、`RAE_OPENCODE_PACKAGE` 或 `RAE_OPENCODE_AUTO_START=0` 覆盖启动行为。`opencode_silence_limit`（秒，或 `RAE_OPENCODE_SILENCE_LIMIT`）设置 OpenCode 无输出超时停止时长，`null` 默认为 600 秒。
- **Codex 配置**：通过 `uv tool install "reverse-api-engineer[codex]"` 安装（自带 Codex 运行时），并使用 `codex login` 或 Codex 应用登录一次。RAE 会在独立主目录 `~/.reverse-api/codex` 中运行 Codex，其 `auth.json` 链接到你的 Codex 登录态，因此你的 Codex `config.toml`、MCP 服务器、hooks、skills、`AGENTS.md` 以及连接到 ChatGPT 账号的应用都不会干扰智能体，且 RAE 的运行记录不会进入你的 Codex 历史。设置 `codex_home`（如 `"~/.codex"`）即可直接以原生 Codex 主目录及其全部配置运行；当登录态保存在系统密钥链中，或 Windows 缺乏创建符号链接权限时，也需通过此项共享登录态。`codex_model: null` 使用账号默认模型（`/settings` 会列出可用模型）；`codex_effort: null` 使用模型默认推理力度（`/effort` 会列出可用档位）。与其他后端一样，智能体运行时不启用 Codex 的沙盒或审批提示。
- **通过 OpenCode 使用 Ollama**：在 `/settings` 中选择提供方 `ollama`；RAE 会在需要时自动启动已安装的 Ollama 守护进程，仅列出已安装且支持工具调用、上下文不小于 64k 的模型，并内联注入 OpenCode 的提供方配置。不会静默下载任何模型。可通过 `RAE_OLLAMA_BASE_URL` 或 `RAE_OLLAMA_AUTO_START=0` 覆盖。
- **输出语言**：支持 `python`、`javascript`、`typescript`、`go`、`java`、`csharp`、`php`、`ruby`、`c` 或 `powershell`。C 语言需要 POSIX 工具链（`cc`、libcurl 头文件），即 macOS/Linux 或 Windows 下的 WSL/MSYS2。PowerShell 需要 `pwsh` 7+（PowerShell Core，不支持 Windows PowerShell 5.1），其运行器会直接执行与 `api_client.psm1` 同目录生成的 `Example.ps1`，不支持命令行参数覆盖——请直接编辑示例脚本或导入模块并传入自定义参数调用导出函数。
- **CLI 与 MCP 服务器**：启用 `generate_cli` 和 `generate_mcp`（或在 `/settings` 中开启）后，Python、JavaScript 或 TypeScript 运行还会基于生成的客户端及其 `.env` 额外生成 `cli.<ext>`（每个接口对应一个子命令，输出 JSON）和 `mcp_server.<ext>`（基于官方 MCP SDK，通过 stdio 为每个接口暴露一个工具），并对二者进行测试。除非你设置 `<PREFIX>_MCP_ALLOW_WRITES=1`，否则 MCP 服务器默认只读；生成的 README 中会给出注册方式（`claude mcp add ...`）。可通过 `rae run <run_id> --file cli.py -- <subcommand>` 运行 CLI。这些设置仅对新运行生效，恢复的会话将保留其启动时的任务配置。

### 隔离运行（Isolated runs）

针对包含账号或个人隐私数据的网站，在设置中开启 `"isolated": true`（或设置 `RAE_ISOLATED=1` / 传入 `--isolated`）可使 `engineer` 仅在本机离线处理：

```json
{
  "isolated": true,
  "isolated_model": "qwen3-coder:30b",
  "allowed_origins": ["https://app.example.com", "https://api.example.com"]
}
```

隔离模式下的 `engineer RUN_ID` 会执行以下操作：
- 自行读取该次运行的 HAR 文件并将其精简为纯结构信息：HTTP 方法、路由、请求头、Cookie 与字段名以及值类型。凭据、Cookie、Token 和个人敏感值在进入后续环节前会被全部替换；在抓包中任意位置出现过的凭据也会从所有名称中剔除。
- 通过单次请求将精简后的结构发送给本地 Ollama 上的 `isolated_model`。无智能体循环、无工具调用、也不会回退到任何云端托管模型。系统会拒绝 Ollama 云端模型，也会拒绝指向其他主机的 `ollama_base_url`。
- 仅在通过密钥扫描后，才将客户端代码、`README.md`、`.env.example` 及依赖文件写入该次运行 scripts 目录下的 `isolated` 文件夹。每次运行会整体替换该文件夹，不影响此前非隔离模式生成的客户端。不执行任何代码，不复制到 `./scripts`，也不修改运行历史。
- 仅保留发往 `allowed_origins` 的请求，并列出被排除的其他站点，便于你按需放行客户端所需的域名。若未配置白名单，则会保留抓包中的所有站点（同时替换敏感值）。

隔离模式还会影响 rae 的其他行为：
- `engineer --isolated RUN_ID --dry-run` 可在不启动任何任务的情况下校验运行记录、隔离策略与本地模型。
- 隔离模式下目前会直接拒绝智能体抓包、手动抓包、恢复会话、交互式会话以及 `rae run`，且在任何操作开始前即终止。
- 若配置文件无法读取，所有运行都会被拒绝，因为 rae 无法判断是否要求启用隔离模式。

结构精简会保留看起来像结构标识的名称，因此 URL 路径中的小写用户名或用作 JSON 键名的人名仍可能传给模型。模型完全在本地运行，且在执行生成的客户端前你可以先自行审阅。

## CLI 命令

直接运行 `reverse-api-engineer` 会打开全屏交互式会话；在终端中运行 `agent` 和 `engineer` 同样会进入该界面，而传入 `--json` 或 `--no-interactive` 则保持纯文本输出。输入 `/` 查看内置命令：
- `/model`、`/effort`、`/mode`：切换模型、推理力度与模式（亦可使用 Shift+Tab、ctrl+e）。
- `/engineer [run_id]`：指定 engineer 模式处理的运行记录，默认为最近一次包含 HAR 的运行。
- `/settings`：在会话内即时修改 SDK、智能体提供方、模型、输出语言与同步配置。
- `/history`：查看历史运行及其详情，便于恢复会话或重新生成代码。
- `/resume [run_id]`：原样展示过往运行的对话记录，并在中断处继续（可切换至任意 SDK）。适用于本版本起保存了 SDK 会话的 agent 与 engineer 运行。
- `/output`（ctrl+o）：展开查看当前会话的全部输出；`/open`：打开最新生成的客户端。
- `/help`（或 `/commands`）：查看 rae 的功能简介、模式、命令与快捷键。
- `/new`、`/clear`、`/exit`（或 `/quit`）。

可用于脚本编排的子命令（支持管道传输给 `jq`）：

```bash
reverse-api-engineer agent --prompt "capture the public jobs api" \
  --url https://example.com/jobs --json | jq

reverse-api-engineer list --json
reverse-api-engineer show <run_id> --json
reverse-api-engineer run <run_id> --file api_client.py \
  --no-interactive --auto-install -- --org acme
```

一次处理多个站点，每个站点使用独立进程和独立浏览器：

```bash
reverse-api-engineer batch sites.txt -p "list every open job of {url}: title, town, link" \
  --parallel 4 --max-cost 0.50 --max-total-cost 10 > results.ndjson
```

`sites.txt` 每行一个 URL，或一个 JSON 对象，包含 `url`、可选的独立 `prompt`，以及你希望在其结果中作为 `input` 返回的其他内容。每个完成的运行输出一行 NDJSON：包含下表中的字段，以及 `outcome`（`ok`、`partial`、`unverified`（没有任何信息表明列表完整）、`empty`、`not_found`、`blocked`、`budget`、`error`）、`reason`、`cost_usd`、`duration_s`、`model`、`rae_version` 和 `output_dir`。最后一行是汇总信息。`--resume results.ndjson` 会跳过此前批次中已成功的站点。

`--effort high` 设置该命令中模型的思考力度，适用于 `agent`、`engineer` 和 `batch`；模型不支持的档位会被拒绝。

`--sandbox` 会限制智能体，适用于 `agent`、`engineer` 和 `batch`；配置中的 `"sandbox": true` 会对每次运行生效。其命令和文件编辑只能写入本次运行的文件夹（以及系统临时文件夹），除所需工具外不读取你主目录中的其他内容，看不到你的 API 密钥，只能访问公开站点，以及当 `--url` 是你网络中的主机名时访问该主机。无法被限制的运行会在启动前被拒绝。
- 支持 `claude` 和 `opencode` SDK；在 macOS 上开箱即用，在 Linux 或 WSL 上需安装 `bubblewrap` 和 `socat`（`opencode` 还需要 `ripgrep`）。Windows 上不可用。
- 客户端可以是 Python、JavaScript（Node 24 或更高版本）、PHP、Ruby 或 C：智能体无法在沙盒中测试其他语言。
- Claude 使用 `ANTHROPIC_API_KEY` 或你的 Claude Code 登录态登录：不会加载 `claude_setting_sources`，因为这些设置可能让命令逃逸。
- OpenCode 会为本次运行启动独立服务器，使用你的 OpenCode 登录态且不加载其他设置，并需要 Node.js 22.12 或更高版本。其命令由 Anthropic 的 [Sandbox Runtime](https://github.com/anthropic-experimental/sandbox-runtime) 限制，rae 会在首次使用时将其安装到 `~/.reverse-api/node` 下。
- 浏览器在沙盒外运行，并使用空配置文件：rae 会阻止智能体通过浏览器打开本地文件和私有地址，但页面自身的脚本仅由浏览器限制。有头模式的 `chrome-mcp`（驱动你自己的 Chrome）和 `agent-browser` 会被拒绝。
- 生成的客户端仅在智能体测试时受到限制，你自己运行它时不受限制，包括 `reverse-api-engineer run`。

`--max-cost` 会在运行花费达到指定美元金额后停止（`claude` 和 `opencode` SDK；由于正在进行的调用，运行可能略微超出）。结果会保留其费用，以及目前已写出的客户端（如有）。

传入 `--no-interactive`（和/或 `--json`）可跳过交互提示。使用 `--json` 时，stdout 仅输出单个 JSON 文档，日志全部输出至 stderr。

### `agent --json` 输出 Schema

| 字段             | 类型                | 说明                                                                   |
|------------------|---------------------|------------------------------------------------------------------------|
| `schema_version` | `int`               | 当前为 `1`。                                                           |
| `status`         | `"ok"` \| `"error"` | 顶层执行结果。                                                         |
| `run_id`         | `string` \| `null`  | 可用于 `show` / `engineer` / `run`。                                   |
| `prompt`         | `string`            |                                                                        |
| `url`            | `string` \| `null`  |                                                                        |
| `mode`           | `string` \| `null`  | `"auto"`、`"chrome-mcp"` 或 `"agent-browser"`。                        |
| `har_path`       | `string` \| `null`  | 捕获的 HAR 文件路径。                                                  |
| `script_path`    | `string` \| `null`  | 生成的客户端路径；只要 `status` 为 `"ok"` 即存在。                     |
| `report`         | `object` \| `null`  | 智能体发现的内容：见下文。未写出时为 `null`；参见 `warnings`。 |
| `browser`        | `object` \| `null`  | `{status, calls, error}`，`status` 为 `"ok"`、`"failed"`（没有任何调用成功）或 `"unused"`。使用 `agent-browser` 时为 `null`。 |
| `warnings`       | `array`             | 每项为 `{code, message}`：`browser_failed`、`report_missing`、`report_unreadable`、`secret_in_report`、`html_in_values`、`no_items`、`incomplete_items`、`completeness_unverified`、`sample_missing`、`wrong_values`、`mostly_empty_fields`。运行可能为 `"ok"` 但带有警告。 |
| `usage`          | `object`            | `{input_tokens, output_tokens, cache_read_tokens, cache_write_tokens, total_cost_usd}`，各字段仅在 SDK 上报时出现，并在 `raw` 下保留 SDK 原始用量信息。 |
| `error`          | `string` \| `null`  | 当 `status == "error"` 时的错误信息。                                  |

`report` 始终具有相同的键；不适用（不返回列表的任务没有 `items`）或智能体无法回答的键为 `null` 或空：

| 字段 | 内容 |
|---|---|
| `outcome`, `reason` | `ok`、`partial`、`empty`、`not_found`（站点没有所请求的内容）或 `blocked`，以及原因 |
| `endpoints` | 客户端发起的每个调用的 `{method, url, body, purpose}`，作为可用的示例 |
| `platform` | `{vendor, tenant, url}`：站点背后的产品及其在该产品上的站点 ID |
| `auth`, `access` | 客户端所需内容；`access.needs` 为 `http`、`browser_tls`、`session` 或 `browser` |
| `pagination` | `{type, param, page_size}` |
| `items` | `{count, repeated, limited, site_total, total_source, complete, check}`：客户端返回的内容与站点实际内容的对比；当检查有意只获取部分内容时 `limited` 为真。当站点的总数或 `check`（`{method, source, count}`：最后一页之后的页面、站点自身的结束标记、单页最后一项之后的文本，或第二个来源）表明完整时 `complete` 为 `true`，客户端无法返回所有项时为 `false`，无法确定时为 `null` |
| `item`, `detail` | 项的 `{id_field, url_template}`，以及其完整内容的 `{source, request}` |
| `fields`, `sample` | 每个字段有多少项有值（`filled`），其中有多少项的值与字段名不符（`wrong`）；以及返回的前 3 项 |
| `other_sources` | 包含相同数据的其他位置的 `{type, url}`：sitemap、JSON-LD、RSS |
| `robots` | `{status, crawl_delay, disallowed, blocked_agents, terms_url}`；`status` 为 `read`、`none`、`unreadable`，未请求时为 `null` |
| `notes` | 限制与注意事项 |

### 退出码

| 退出码 | 含义 |
|--------|------|
| `0` | 执行成功。 |
| `1` | 运行时错误。 |
| `2` | 在 `--no-interactive` / `--json` 模式下缺少必填参数。 |

对于 `run` 子命令：执行成功时返回底层脚本的退出码；未找到脚本时返回 `1`；若 `--no-interactive` 下本应弹出交互提示则返回非零值。

### 调试智能体失败

将环境变量 `RAE_DEBUG` 设为 `1`，即可在智能体抓包发生意外失败时将 Python traceback 打印到 stderr。普通错误信息默认保持简洁，且 `--json` / `--json-stream` 的 stdout 仍保持机器可读。

## 输出目录

- `~/.reverse-api/runs/scripts/{run_id}/`：永久存储目录
- `./scripts/{descriptive_name}/`：带有可读名称的本地副本，除非指定了 `--json`、`--json-stream` 或 `--output-dir`

## 注意事项

- 生成的代码会通过 Claude Code 在本地运行，请在执行前仔细审阅。
- 采用激进反爬检测的网站可能会拦截抓包或需要人工交互。

## 开发指南

```bash
git clone https://github.com/kalil0321/reverse-api-engineer.git
cd reverse-api-engineer
uv sync
uv run reverse-api-engineer
```

构建命令：`./scripts/clean_build.sh`。需要 Python 3.11+ 以及智能体模式所需的 API 密钥。手动模式需要 Google Chrome，或安装 `[manual]` 扩展依赖并执行 `playwright install chromium`。

## 许可证

MIT。详见 [LICENSE](LICENSE)。
