<a name="readme-top"></a>

<div align="center">
  <img src="https://raw.githubusercontent.com/OpenHands/docs/main/openhands/static/img/logo.png" alt="Logo" width="200">
  <h1 align="center">OpenHands V1 CLI</h1>
  <h4>(由 <a href="https://github.com/OpenHands/software-agent-sdk">OpenHands Software Agent SDK</a> 强力驱动)</h4>
</div>


<div align="center">
  <a href="https://github.com/OpenHands/OpenHands-CLI/blob/main/LICENSE"><img src="https://img.shields.io/github/license/OpenHands/software-agent-sdk?style=for-the-badge&color=blue" alt="MIT License"></a>
  <a href="https://openhands.dev/joinslack"><img src="https://img.shields.io/badge/Slack-Join%20Us-red?logo=slack&logoColor=white&style=for-the-badge" alt="Join our Slack community"></a>
  <br>
  <a href="https://docs.openhands.dev/openhands/usage/cli/installation"><img src="https://img.shields.io/badge/Documentation-000?logo=googledocs&logoColor=FFE165&style=for-the-badge" alt="Check out the documentation"></a> 
  <br>
  <!-- Keep these links. Translations will automatically update with the README. -->
  <a href="https://www.readme-i18n.com/OpenHands/OpenHands-CLI?lang=de">Deutsch</a> |
  <a href="https://www.readme-i18n.com/OpenHands/OpenHands-CLI?lang=es">Español</a> |
  <a href="https://www.readme-i18n.com/OpenHands/OpenHands-CLI?lang=fr">français</a> |
  <a href="https://www.readme-i18n.com/OpenHands/OpenHands-CLI?lang=ja">日本語</a> |
  <a href="https://www.readme-i18n.com/OpenHands/OpenHands-CLI?lang=ko">한국어</a> |
  <a href="https://www.readme-i18n.com/OpenHands/OpenHands-CLI?lang=pt">Português</a> |
  <a href="https://www.readme-i18n.com/OpenHands/OpenHands-CLI?lang=ru">Русский</a> |
  <a href="https://www.readme-i18n.com/OpenHands/OpenHands-CLI?lang=zh">中文</a>
</div>
</br>
<hr>

在你的终端、常用 IDE、CI 流水线、本地浏览器或安全的 OpenHands Cloud 沙盒中运行 OpenHands 智能体。

## 项目状态

> ⚠️ **本项目已不再积极维护。**

我们推荐使用 [Agent Canvas](https://github.com/OpenHands/OpenHands) 获得完全开源、可定制且本地运行的 AI 编程智能体体验。请参阅 [Agent Canvas 安装文档](https://docs.openhands.dev/openhands/usage/agent-canvas/overview) 开始使用。


## 安装

### 使用 uv（推荐）

需要 Python 3.12+ 以及 [uv](https://docs.astral.sh/uv/) 0.11.6 或更高版本。

```bash
uv tool install openhands --python 3.12
```

### 可执行二进制文件

使用安装脚本安装独立二进制文件：

```bash
curl -fsSL https://install.openhands.dev/install.sh | sh
```


## 用法

### 快速开始
首次运行 CLI 时，它会引导你完成 LLM 设置配置：

```bash
openhands
```


### 配置

OpenHands CLI 将配置保存在 `~/.openhands/` 下（首次运行时创建）：

- `agent_settings.json`：持久化的智能体设置（包括 condenser 配置）
- `cli_config.json`：CLI/TUI 偏好设置（例如启用 critic）
- `mcp.json`：MCP 服务器配置

默认情况下，`LLM_API_KEY`、`LLM_MODEL` 和 `LLM_BASE_URL` 等环境变量会被忽略；传入 `--override-with-envs` 可应用它们（不会持久化）。

### 运行模式

| 模式 | 命令 | 适用场景 |
| --- | --- | --- |
| [终端 (TUI)](https://docs.openhands.dev/openhands/usage/cli/terminal) | `openhands` | 交互式开发 |
| [IDE 集成](https://docs.openhands.dev/openhands/usage/cli/ide/overview) | `openhands acp` | IDE（Toad、Zed、VSCode、JetBrains 等） |
| [Headless](https://docs.openhands.dev/openhands/usage/cli/headless) | `openhands --headless -t "task"` | CI、脚本与自动化 |
| [Web 界面](https://docs.openhands.dev/openhands/usage/cli/web-interface) | `openhands web` | 基于浏览器的 TUI |
| [GUI 服务器](https://docs.openhands.dev/openhands/usage/cli/gui-server) | `openhands serve` | [完整 Web GUI](https://github.com/OpenHands/OpenHands)|

## 功能特性

### [MCP 服务器](https://docs.openhands.dev/openhands/usage/cli/mcp-servers)

使用 [Model Context Protocol (MCP)](https://modelcontextprotocol.io/) 服务器扩展 OpenHands 能力：

```bash
# List configured servers
openhands mcp list

# Add a server
openhands mcp add tavily --transport stdio \
  npx -- -y mcp-remote "https://mcp.tavily.com/mcp/?tavilyApiKey=<your-api-key>"

# Enable/disable servers
openhands mcp enable <server-name>
openhands mcp disable <server-name>
```

### [确认模式](https://docs.openhands.dev/openhands/usage/cli/command-reference)

控制智能体如何处理操作：

```bash
# Default: ask for confirmation on each action
openhands

# Auto-approve all actions
openhands --always-approve  # or --yolo

# LLM-based security analyzer
openhands --llm-approve
```

### [云端对话](https://docs.openhands.dev/openhands/usage/cli/cloud)

在 OpenHands Cloud 上运行任务。首先登录 OpenHands Cloud 以获取你的设置：

```bash
# Login to OpenHands Cloud
openhands login

# Run a task on OpenHands Cloud
openhands cloud -t "Fix the login bug"
```


### [Headless 模式](https://docs.openhands.dev/openhands/usage/cli/headless)

在 CI/CD 流水线和自动化场景中以无交互界面方式运行 OpenHands：

```bash
openhands --headless -t "Write unit tests for auth.py"
openhands --headless -f instructions.md  # or use a file

# With JSON output for parsing
openhands --headless --json -t "Create a Flask app"
```

### 恢复对话

```bash
openhands --resume              # list recent conversations
openhands --resume <id>         # resume specific conversation
openhands --resume --last       # resume most recent
```

## 文档

完整文档请访问 https://docs.openhands.dev/openhands/usage/cli 。

## 许可证

MIT 许可证 - 详情请参阅 [LICENSE](LICENSE)。

<hr>

### 感谢我们的贡献者

<div align="center">
  <a href="https://github.com/OpenHands/OpenHands-CLI/graphs/contributors"><img src="https://assets.openhands.dev/readme/openhands-openhands-cli-contributors.svg" /></a>
</div>

<hr>

### 深受以下公司工程师的信赖

<div align="center">
  
  <br/><br/>
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://assets.openhands.dev/logos/external/white/tiktok.svg">
    <img src="https://assets.openhands.dev/logos/external/black/tiktok.svg" alt="TikTok" height="17" hspace="5">
  </picture>
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://assets.openhands.dev/logos/external/white/vmware.svg">
    <img src="https://assets.openhands.dev/logos/external/black/vmware.svg" alt="VMware" height="17" hspace="5">
  </picture>
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://assets.openhands.dev/logos/external/white/roche.svg">
    <img src="https://assets.openhands.dev/logos/external/black/roche.svg" alt="Roche" height="17" hspace="5">
  </picture>
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://assets.openhands.dev/logos/external/white/amazon.svg">
    <img src="https://assets.openhands.dev/logos/external/black/amazon.svg" alt="Amazon" height="17" hspace="5">
  </picture>
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://assets.openhands.dev/logos/external/white/c3-ai.svg">
    <img src="https://assets.openhands.dev/logos/external/black/c3-ai.svg" alt="C3 AI" height="17" hspace="5">
  </picture>
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://assets.openhands.dev/logos/external/white/netflix.svg">
    <img src="https://assets.openhands.dev/logos/external/black/netflix.svg" alt="Netflix" height="17" hspace="5">
  </picture>
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://assets.openhands.dev/logos/external/white/mastercard.svg">
    <img src="https://assets.openhands.dev/logos/external/black/mastercard.svg" alt="Mastercard" height="17" hspace="5">
  </picture>
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://assets.openhands.dev/logos/external/white/red-hat.svg">
    <img src="https://assets.openhands.dev/logos/external/black/red-hat.svg" alt="Red Hat" height="17" hspace="5">
  </picture>
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://assets.openhands.dev/logos/external/white/mongodb.svg">
    <img src="https://assets.openhands.dev/logos/external/black/mongodb.svg" alt="MongoDB" height="17" hspace="5">
  </picture>
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://assets.openhands.dev/logos/external/white/apple.svg">
    <img src="https://assets.openhands.dev/logos/external/black/apple.svg" alt="Apple" height="17" hspace="5">
  </picture>
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://assets.openhands.dev/logos/external/white/nvidia.svg">
    <img src="https://assets.openhands.dev/logos/external/black/nvidia.svg" alt="NVIDIA" height="17" hspace="5">
  </picture>
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://assets.openhands.dev/logos/external/white/google.svg">
    <img src="https://assets.openhands.dev/logos/external/black/google.svg" alt="Google" height="17" hspace="5">
  </picture>
</div>
