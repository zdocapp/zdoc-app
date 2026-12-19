Dexto 2.0 CLI：管理你的 Dexto 云端智能体、对话、沙盒与 Sites，并在终端中运行 AI 智能体。

支持 Node.js 20 及以上版本，推荐使用 22。请使用 npm 一次性安装：

```sh
npm install -g dexto
```

如果 npm 因 EACCES 失败，请勿使用 sudo；请使用 [安装脚本](https://www.dexto.ai/docs/cli/#install-script)
（安装到 `~/.dexto`，无需管理员权限）。

`dexto login --device` 会在 stderr 输出一个链接与授权码，随后等待确认。请以能在等待期间读取其输出的方式运行，并将两者转发给用户本人。切勿代其批准登录。检查首个账号结果：

```sh
dexto whoami --json
```

成功时会携带你的账号身份并返回退出码 0。未登录状态下的账号命令会以退出码 3 和 `needs_sign_in` 退出；在无头机器上请运行 `dexto login --device` 后重试。安装与 `dexto --version` 无需登录。账号与工作区请求需要登录；模型运行还需要已配置的模型或额度。此检查不会启动任何模型运行。

认证优先级：每个命令依次使用 `--api-key`、`DEXTO_API_KEY`，然后是配置档案中保存的 `dexto login` 登录态或 API 密钥，因此为某次运行设置的密钥（包括 `.env` 文件中的密钥）会优先于登录态，并计入其所属组织的账单。取消设置 `DEXTO_API_KEY` 即可使用登录态；`dexto whoami` 会显示当前使用的认证方式。

使用 Google 或 GitHub 注册的新用户，每个已验证邮箱可获得一次性 $5 使用额度。

<a href="https://dexto.ai">
  <div align="center">
    <picture>
      <source media="(prefers-color-scheme: light)" srcset=".github/assets/dexto_logo_light.svg">
      <source media="(prefers-color-scheme: dark)" srcset=".github/assets/dexto_logo_dark.svg">
      <img alt="Dexto" src=".github/assets/dexto_logo_dark.svg" width="55%" style="max-width: 1000px; padding: 48px 8px;">
    </picture>
  </div>
</a>

<p align="center">
  <img src="https://img.shields.io/badge/Status-Beta-yellow">
  <img src="https://img.shields.io/badge/License-Elastic%202.0-blue.svg">
  <a href="https://discord.gg/GFzWFAAZcm"><img src="https://img.shields.io/badge/Discord-Join%20Chat-7289da?logo=discord&logoColor=white"></a>
  <a href="https://deepwiki.com/truffle-ai/dexto"><img src="https://deepwiki.com/badge.svg"></a>
</p>

<!-- Keep these links. Translations will automatically update with the README. -->
<p align="center">
<a href="https://zdoc.app/de/truffle-ai/dexto">Deutsch</a> |
<a href="https://zdoc.app/en/truffle-ai/dexto">English</a> |
<a href="https://zdoc.app/es/truffle-ai/dexto">Español</a> |
<a href="https://zdoc.app/fr/truffle-ai/dexto">français</a> |
<a href="https://zdoc.app/ja/truffle-ai/dexto">日本語</a> |
<a href="https://zdoc.app/ko/truffle-ai/dexto">한국어</a> |
<a href="https://zdoc.app/pt/truffle-ai/dexto">Português</a> |
<a href="https://zdoc.app/ru/truffle-ai/dexto">Русский</a> |
<a href="https://zdoc.app/zh/truffle-ai/dexto">中文</a>
</p>

<p align="center"><b>面向 AI 应用的开放式 Agent Harness——内置强大的编程智能体。</b></p>

<div align="center">
  <img src=".github/assets/dexto_title.gif" alt="Dexto Demo" width="600" />
</div>

---

## 什么是 Dexto？

Dexto 是一个 **Agent Harness**——即把 LLM 转化为可靠、有状态智能体的编排层，使其能够执行操作、记住上下文并从错误中恢复。

可以把它看作 AI 智能体的操作系统：

| 组件 | 类比 | 角色 |
|-----------|---------|------|
| **LLM** | CPU | 原始算力 |
| **上下文窗口** | RAM | 工作内存 |
| **Dexto** | 操作系统 | 编排、状态、工具、恢复 |
| **你的智能体** | 应用程序 | 特定领域逻辑与客户端 |

### 为什么选择 Dexto？

- **配置驱动**：使用 YAML 定义智能体，无需改动代码即可更换模型与工具。
- **开箱即用**：会话管理、工具编排、记忆、多模态支持与可观测性一应俱全。
- **随处运行**：支持本地、云端或混合部署，可通过 CLI、Discord、Telegram 运行或嵌入你的应用。

### 你可以构建什么

- **编程智能体** – 自主编写、调试与重构代码
- **自主智能体** – 规划、执行并根据用户目标动态调整
- **数字伙伴** – 能够记住上下文并预判需求的助手
- **MCP 客户端与服务器** – 通过 Model Context Protocol 连接工具、文件与 API
- **多智能体系统** – 相互协作、委派任务并共同解决复杂问题的智能体

---

## 编程智能体

Dexto 内置了一个**生产级编程智能体**，可通过 CLI 立即使用。

```bash
# Launch the coding agent (default)
dexto

# Or explicitly
dexto --agent coding-agent
```

**核心能力：**
- 从零构建全新应用
- 在整个代码库中读取、编写与重构代码
- 执行 Shell 命令并运行测试
- 生成用于探索与规划的专用子智能体
- 借助持久化记忆跨会话记住上下文
- 兼容 50+ 种主流 LLM（支持在对话中途切换模型）

**开箱即用的交互界面：**
- **CLI** – 原生终端体验，支持 `/commands`、流式输出与会话管理

编程智能体只是你能构建的应用之一。只需编写一份 YAML 配置，即可打造你自己的智能体——相同架构，适配你的业务领域。

---

## 快速开始

### 安装

```bash
npm install -g dexto

# Alternative: native installer (no sudo)
# macOS / Linux / WSL
curl -fsSL https://dexto.ai/install | sh

# Windows PowerShell
irm https://dexto.ai/install.ps1 | iex

# Or build from source
git clone https://github.com/truffle-ai/dexto.git
cd dexto && pnpm install && pnpm install-cli
```

升级、卸载及迁移故障排查请参阅文档：
- 安装指南： https://cli.dexto.ai/docs/getting-started/installation
- CLI 命令参考： https://cli.dexto.ai/docs/guides/cli/overview

### 运行

```bash
# Start Dexto (first run: `dexto login`, or set a provider key such as ANTHROPIC_API_KEY)
dexto
```

**更多选项：**

```bash
dexto -p "create a landing page for a coffee shop" # One-shot task
dexto --auto-approve "refactor this codebase"      # Skip confirmations
dexto -m claude-sonnet-4-5-20250929                # Switch models
dexto --help                                       # Explore all options
```

**在交互式 CLI 中**输入 `/` 即可探索命令——切换模型、管理会话、配置工具等。

### 管理设置

在交互式 CLI 中使用 `/model` 切换模型，或通过 `-m <model>` 参数指定。

日志保存在 `~/.dexto/logs/`。如需详细输出，请设置 `DEXTO_LOG_LEVEL=debug`。

---

## 核心特性

### 50+ LLM，即时切换

在对话中途即可切换模型——无需修改代码，无需重启。

| 提供商 | 模型 |
|----------|--------|
| **OpenAI** | gpt-5.2, gpt-5.2-pro, gpt-5.2-codex, o4-mini |
| **Anthropic** | Claude Sonnet, Opus, Haiku（支持扩展思考） |
| **Google** | Gemini 3 Pro, 2.5 Pro/Flash |
| **Groq** | Llama 4, Qwen, DeepSeek |
| **xAI** | Grok 4, Grok 3 |
| **本地** | Ollama、基于 node-llama-cpp 的 GGUF（Llama、Qwen、Mistral 等） |
| **+ 网关** | OpenRouter、AWS Bedrock、Vertex AI、LiteLLM |

**本地运行保障隐私**：本地模型将数据保留在你的设备上，并自动检测 GPU（Metal、CUDA、Vulkan）。

### MCP 集成（30+ 工具）

连接 Model Context Protocol 服务器——Puppeteer、Linear、ElevenLabs、Firecrawl、Sora 等。

```yaml
# agents/my-agent.yml
mcpServers:
  filesystem:
    type: stdio
    command: npx
    args: ['-y', '@modelcontextprotocol/server-filesystem', '.']
  browser:
    type: stdio
    command: npx
    args: ['-y', '@anthropics/mcp-server-puppeteer']
```

在 CLI 中通过 `/mcp` 命令即可浏览并添加服务器。

### Human-in-the-Loop 控制

精细控制你的智能体可以执行的操作：

```yaml
permissions:
  mode: asks-you         # Asks you: approve file edits, shell commands and other changes
  # mode: full-access    # Full access: run tools without asking
  toolPolicies:
    alwaysAllow:
      - mcp--filesystem--read_file
      - mcp--filesystem--list_directory
```

智能体会按会话记住你批准过的工具。

### 持久化会话与记忆

对话在重启后依然保留。你可以创建塑造智能体行为的记忆。

```bash
# Continue last conversation
dexto -c

# Resume specific session
dexto -r session-abc123

# Read a chat's messages
dexto chat history session-abc123 --local
```

### 多智能体系统

智能体可以生成专用子智能体来处理复杂子任务。编程智能体正是利用它来委派代码探索工作：

```yaml
# In your agent config
tools:
  - type: agent-spawner
    allowedAgents: ["explore-agent"]
    maxConcurrentAgents: 5
    defaultTimeout: 300000  # 5 minutes
```

**内置子智能体：**
- **explore-agent** – 快速、只读的代码库探索

[智能体注册表](#agent-registry) 中的任意智能体（包括你自行创建并注册的自定义智能体）都可以作为子智能体启动。

子智能体以临时方式运行，完成后自动清理，并将工具审批转发给父智能体——因此用户只会看到统一的审批流程。

---

## 运行模式

| 模式 | 命令 | 使用场景 |
|------|---------|----------|
| **CLI** | `dexto` | 终端交互式对话 |
| **Headless** | `dexto run "task"` | 单次任务；管道输出时返回 JSON |

平台集成：[Discord](examples/discord-bot/)、[Telegram](examples/telegram-bot/)

---

## Dexto Agents SDK

以编程方式构建 AI 智能体。CLI 能做的一切，你的代码同样可以完成。

```bash
npm install @dexto/core
```

```typescript
import { DextoAgent } from '@dexto/core';

const agent = new DextoAgent({
  llm: { provider: 'openai', model: 'gpt-5.2', apiKey: process.env.OPENAI_API_KEY }
});
await agent.start();

const session = await agent.createSession();
const response = await agent.generate('What is TypeScript?', session.id);
console.log(response.content);

// Streaming
for await (const event of await agent.stream('Write a story', session.id)) {
  if (event.name === 'llm:chunk') process.stdout.write(event.content);
}

// Multimodal
await agent.generate([
  { type: 'text', text: 'Describe this image' },
  { type: 'image', image: base64Data, mimeType: 'image/png' }
], session.id);

// Switch models mid-conversation
await agent.switchLLM({ model: 'claude-sonnet-4-5-20250929' });
```

**以编程方式启动服务器：**

通过编程方式启动 Dexto 服务器，暴露 REST 与 SSE 流式 API，用于与智能体后端交互并对其进行管理。

```typescript
import { DextoAgent } from '@dexto/core';
import { loadAgentConfig, startHonoApiServer } from 'dexto';

const config = await loadAgentConfig('./agents/my-agent.yml');
const agent = new DextoAgent(config);
const { server } = await startHonoApiServer(agent, 3001);
// POST /api/message, GET /api/sessions, etc.
```

这将启动一个包含完整 REST 与 SSE API 的 HTTP 服务器，便于与 Web 前端、Webhook 及其他服务集成。可用端点请参阅 [REST API 文档](https://cli.dexto.ai/api/rest/)。

<details>
<summary><strong>SDK 高级用法</strong></summary>

### 会话管理

使用持久化存储创建并管理多个对话会话。

```typescript
const agent = new DextoAgent(config);
await agent.start();

// Create and manage sessions
const session = await agent.createSession('user-123');
await agent.generate('Hello, how can you help me?', session.id);

// List and manage sessions
const sessions = await agent.listSessions();
const history = await agent.getSessionHistory('user-123');
await agent.deleteSession('user-123');

// Search across conversations
const results = await agent.searchMessages('bug fix', { limit: 10 });
```

### LLM 管理

动态切换模型与提供商。

```typescript
// Get current configuration
const currentLLM = agent.getCurrentLLMConfig();

// Switch models (provider inferred automatically)
await agent.switchLLM({ model: 'gpt-5.2' });
await agent.switchLLM({ model: 'claude-sonnet-4-5-20250929' });

// Switch model for a specific session
await agent.switchLLM({ model: 'gpt-5.2' }, 'session-123');

// Get supported providers and models
const providers = agent.getSupportedProviders();
const models = agent.getSupportedModels();
```

### MCP 管理器

如需高级 MCP 服务器管理，可直接使用 MCPManager。

```typescript
import { MCPManager } from '@dexto/core';

const manager = new MCPManager();

// Connect to MCP servers
await manager.connectServer('filesystem', {
  type: 'stdio',
  command: 'npx',
  args: ['-y', '@modelcontextprotocol/server-filesystem', '.']
});

// Access tools, prompts, and resources
const tools = await manager.getAllTools();
const prompts = await manager.getAllPrompts();
const resources = await manager.getAllResources();

// Execute tools
const result = await manager.executeTool('readFile', { path: './README.md' });

await manager.disconnectAll();
```

### 存储与持久化

为生产环境配置存储后端。

```yaml
# agents/production-agent.yml
storage:
  cache:
    type: redis
    url: $REDIS_URL
  database:
    type: postgres
    connectionString: $POSTGRES_CONNECTION_STRING

sessions:
  maxSessions: 1000
  sessionTTL: 86400000  # 24 hours
```

**支持的后端：**
- **缓存**：Redis、内存
- **数据库**：PostgreSQL、SQLite、内存

详情请参阅 [存储配置指南](https://cli.dexto.ai/docs/guides/configuring-dexto/storage)。

</details>

---

## 智能体注册表

面向常见使用场景的预置智能体：

```bash
dexto --agent coding-agent
dexto --agent ./my-agent.yml
```

**可用智能体：** 编程、播客、图像编辑器、视频（Sora）、数据库、GitHub、分诊（多智能体）等。

查看完整的 [智能体注册表](https://cli.dexto.ai/docs/guides/agent-registry)。

---

## 智能体配置

Dexto 将每份配置视为一个独立智能体，你可以根据需要定义并保存 LLM、服务器、存储选项等组合，实现轻松迁移。使用受版本控制的 YAML 定义智能体。修改文件、重新加载并继续对话——状态、记忆与工具会自动更新。

```yaml
# agents/production-agent.yml
llm:
  provider: anthropic
  model: claude-sonnet-4-5-20250929
  apiKey: $ANTHROPIC_API_KEY

mcpServers:
  filesystem:
    type: stdio
    command: npx
    args: ['-y', '@modelcontextprotocol/server-filesystem', '.']

systemPrompt: |
  You are a helpful assistant with filesystem access.

storage:
  cache:
    type: redis
    url: $REDIS_URL
  database:
    type: postgres
    connectionString: $POSTGRES_CONNECTION_STRING

permissions:
  mode: asks-you
```

### LLM 提供商

即时切换提供商——无需修改代码。

#### 内置提供商

| 提供商 | 模型 | 配置 |
|----------|--------|-------|
| **OpenAI** | `gpt-5.2`, `gpt-5.2-pro`, `gpt-5.2-codex`, `o4-mini` | API 密钥 |
| **Anthropic** | `claude-sonnet-4-5-20250929`, `claude-opus-4-5-20250929`, 扩展思考 | API 密钥 |
| **Google** | `gemini-3-pro`, `gemini-2.5-pro`, `gemini-2.5-flash` | API 密钥 |
| **Groq** | `llama-4-scout`, `qwen-qwq`, `deepseek-r1-distill` | API 密钥 |
| **xAI** | `grok-4`, `grok-3`, `grok-3-fast` | API 密钥 |
| **Cohere** | `command-r-plus`, `command-r` | API 密钥 |

#### 本地模型（隐私优先）

| 提供商 | 模型 | 配置 |
|----------|--------|-------|
| **Ollama** | Llama、Qwen、Mistral、DeepSeek 等 | 本地安装 |
| **node-llama-cpp** | 任意 GGUF 模型 | 内置（自动检测 GPU：Metal、CUDA、Vulkan） |

#### 云平台

| 提供商 | 模型 | 配置 |
|----------|--------|-------|
| **AWS Bedrock** | Claude、Llama、Mistral | AWS 凭据 |
| **Google Vertex AI** | Gemini、Claude | GCP 凭据 |

#### 网关提供商

| 提供商 | 访问能力 | 配置 |
|----------|--------|-------|
| **OpenRouter** | 来自多个提供商的 100+ 模型 | API 密钥 |
| **LiteLLM** | 面向任意提供商的统一 API | 自托管或 API 密钥 |
| **Glama** | 多提供商网关 | API 密钥 |

```bash
# Switch models via CLI
dexto -m claude-sonnet-4-5-20250929
dexto -m gemini-2.5-pro
dexto -m llama-4-scout
```

在交互式 CLI 内直接切换（`/model`），无需更改配置。

请参阅 [配置指南](https://cli.dexto.ai/docs/category/agent-configuration-guide)。

---

## 演示与示例

| 图像编辑器 | MCP 商店 | 便携智能体 |
|:---:|:---:|:---:|
| <img src=".github/assets/image_editor_demo.gif" alt="Image Editor" width="280"/> | <img src=".github/assets/mcp_store_demo.gif" alt="MCP Store" width="280"/> | <img src=".github/assets/portable_agent_demo.gif" alt="Portable Agents" width="280"/> |
| 使用 OpenCV 进行人脸检测与标注 | 浏览并添加 MCP | 通过 MCP 在 Cursor、Claude Code 中使用智能体|

<details>
<summary><strong>更多示例</strong></summary>

### 编程智能体
通过自然语言构建应用：
```bash
dexto --agent coding-agent
# "Create a snake game and open it in the browser"
```
<img src=".github/assets/coding_agent_demo.gif" alt="Coding Agent Demo" width="600"/>

### 播客智能体
生成多说话人音频内容：
```bash
dexto --agent podcast-agent
```
<img src="https://github.com/user-attachments/assets/cfd59751-3daa-4ccd-97b2-1b2862c96af1" alt="Podcast Agent Demo" width="600"/>

### 记忆系统
塑造智能体行为的持久化上下文：
<img src=".github/assets/memory_demo.gif" alt="Memory Demo" width="600">

### 动态表单
智能体生成用于结构化输入的表单：
<img src=".github/assets/user_form_demo.gif" alt="User Form Demo" width="600">

### 浏览器自动化
<a href="https://youtu.be/C-Z0aVbl4Ik">
  <img src="https://github.com/user-attachments/assets/3f5be5e2-7a55-4093-a071-8c52f1a83ba3" alt="Amazon Shopping Demo" width="600"/>
</a>

### MCP Playground
部署前测试工具：
<img src=".github/assets/playground_demo.gif" alt="Playground Demo" width="600">

</details>

---

<details>
<summary><strong>CLI 参考</strong></summary>

```text
Usage: dexto [options] [command]

  dexto                    Start the interactive CLI
  dexto -p "query"         Start the CLI and run the prompt
  dexto run "query"        Run one headless task
  dexto -c                 Continue last conversation
  dexto -r <id>            Resume specific session

Options:
  -a, --agent <path>       Agent config file or ID
  -m, --model <model>      LLM model to use
  --auto-approve           Skip tool confirmations
  --no-elicitation         Disable elicitation prompts

Commands:
  login | logout | whoami  Sign in to Dexto
  chat list|get|start      Your cloud chats (chat list --local: this machine's)
  cloud, workspace, ...    Dexto Cloud and your workspace
```

完整参考：`dexto --help`

</details>

---

## 文档

- **[快速开始](https://cli.dexto.ai/docs/getting-started/intro/)** – 几分钟即可上手运行
- **[配置指南](https://cli.dexto.ai/docs/category/guides/)** – 智能体、LLM、工具
- **[SDK 参考](https://cli.dexto.ai/api/sdk/dexto-agent)** – 编程调用
- **[REST API](https://cli.dexto.ai/api/rest/)** – HTTP 端点

---

## 遥测

我们收集匿名使用数据（不包含个人或敏感信息）以帮助改进 Dexto，包括：

- 使用的命令
- 命令执行耗时
- 错误发生情况
- 系统信息（操作系统、Node 版本）
- 使用的 LLM 模型

如需退出：

设置环境变量 `DEXTO_ANALYTICS_DISABLED=1`

---

## 参与贡献

请参阅 [CONTRIBUTING.md](./CONTRIBUTING.md)。

---

## 社区

由 [Truffle AI](https://www.trytruffle.ai) 构建。欢迎加入 [Discord](https://discord.gg/GFzWFAAZcm) 获取支持。

如果你觉得 Dexto 有用，欢迎在 GitHub 上给我们点一颗 ⭐ —— 这对我们很有帮助！

[![Twitter Follow](https://img.shields.io/twitter/follow/Dexto?style=social)](https://x.com/intent/user?screen_name=dexto_ai)
[![Twitter Follow](https://img.shields.io/twitter/follow/Rahul?style=social)](https://x.com/intent/user?screen_name=Road_Kill11)
[![Twitter Follow](https://img.shields.io/twitter/follow/Shaunak?style=social)](https://x.com/intent/user?screen_name=shaun5k_)

---

## 贡献者

[![Contributors](https://contrib.rocks/image?repo=truffle-ai/dexto)](https://github.com/truffle-ai/dexto/graphs/contributors)

---

## 许可证

Elastic License 2.0。请参阅 [LICENSE](LICENSE)。
