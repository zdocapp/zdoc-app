# 🚀 SpoonOS Core Developer Framework(SCDF)

<div align="center">
  <img src="logo/spoon.gif" alt="SpoonAI Logo" width="200"/>
  <p><strong>SpoonOS 核心开发者框架 —— 面向感知经济的智能体操作系统（Agentic OS）。新一代 AI 智能体框架 | 强大的交互式 CLI | 针对 Web3 基础设施优化的支持</strong></p>
</div>

<div align="center">
<a href="https://deepwiki.com/XSpoonAi/spoon-core"><img src="https://deepwiki.com/badge.svg" alt="Ask DeepWiki"></a>
<a href="https://zread.ai/XSpoonAi/spoon-core"><img src="https://img.shields.io/badge/Ask_Zread-_.svg?style=flat&color=00b0aa&labelColor=000000&logo=data%3Aimage%2Fsvg%2Bxml%3Bbase64%2CPHN2ZyB3aWR0aD0iMTYiIGhlaWdodD0iMTYiIHZpZXdCb3g9IjAgMCAxNiAxNiIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHBhdGggZD0iTTQuOTYxNTYgMS42MDAxSDIuMjQxNTZDMS44ODgxIDEuNjAwMSAxLjYwMTU2IDEuODg2NjQgMS42MDE1NiAyLjI0MDFWNC45NjAxQzEuNjAxNTYgNS4zMTM1NiAxLjg4ODEgNS42MDAxIDIuMjQxNTYgNS42MDAxSDQuOTYxNTZDNS4zMTUwMiA1LjYwMDEgNS42MDE1NiA1LjMxMzU2IDUuNjAxNTYgNC45NjAxVjIuMjQwMUM1LjYwMTU2IDEuODg2NjQgNS4zMTUwMiAxLjYwMDEgNC45NjE1NiAxLjYwMDFaIiBmaWxsPSIjZmZmIi8%2BCjxwYXRoIGQ9Ik00Ljk2MTU2IDEwLjM5OTlIMi4yNDE1NkMxLjg4ODEgMTAuMzk5OSAxLjYwMTU2IDEwLjY4NjQgMS42MDE1NiAxMS4wMzk5VjEzLjc1OTlDMS42MDE1NiAxNC4xMTM0IDEuODg4MSAxNC4zOTk5IDIuMjQxNTYgMTQuMzk5OUg0Ljk2MTU2QzUuMzE1MDIgMTQuMzk5OSA1LjYwMTU2IDE0LjExMzQgNS42MDE1NiAxMy43NTk5VjExLjAzOTlDNS42MDE1NiAxMC42ODY0IDUuMzE1MDIgMTAuMzk5OSA0Ljk2MTU2IDEwLjM5OTlaIiBmaWxsPSIjZmZmIi8%2BCjxwYXRoIGQ9Ik0xMy43NTg0IDEuNjAwMUgxMS4wMzg0QzEwLjY4NSAxLjYwMDEgMTAuMzk4NCAxLjg4NjY0IDEwLjM5ODQgMi4yNDAxVjQuOTYwMUMxMC4zOTg0IDUuMzEzNTYgMTAuNjg1IDUuNjAwMSAxMS4wMzg0IDUuNjAwMUgxMy43NTg0QzE0LjExMTkgNS42MDAxIDE0LjM5ODQgNS4zMTM1NiAxNC4zOTg0IDQuOTYwMVYyLjI0MDFDMTQuMzk4NCAxLjg4NjY0IDE0LjExMTkgMS42MDAxIDEzLjc1ODQgMS42MDAxWiIgZmlsbD0iI2ZmZiIvPgo8cGF0aCBkPSJNNCAxMkwxMiA0TDQgMTJaIiBmaWxsPSIjZmZmIi8%2BCjxwYXRoIGQ9Ik00IDEyTDEyIDQiIHN0cm9rZT0iI2ZmZiIgc3Ryb2tlLXdpZHRoPSIxLjUiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIvPgo8L3N2Zz4K&logoColor=ffffff" alt="Ask Zread"></a>
</div>

<div align="center">
<!-- Keep these links. Translations will automatically update with the README. -->
<a href="https://zdoc.app/de/XSpoonAi/spoon-core">Deutsch</a> |
<a href="https://zdoc.app/en/XSpoonAi/spoon-core">English</a> |
<a href="https://zdoc.app/es/XSpoonAi/spoon-core">Español</a> |
<a href="https://zdoc.app/fr/XSpoonAi/spoon-core">français</a> |
<a href="https://zdoc.app/ja/XSpoonAi/spoon-core">日本語</a> |
<a href="https://zdoc.app/ko/XSpoonAi/spoon-core">한국어</a> |
<a href="https://zdoc.app/pt/XSpoonAi/spoon-core">Português</a> |
<a href="https://zdoc.app/ru/XSpoonAi/spoon-core">Русский</a> |
<a href="https://zdoc.app/zh/XSpoonAi/spoon-core">中文</a>
</div>

## 📘 如何使用本 README

本 README 是你上手 **SpoonOS Core Developer Framework (SCDF)** 的指南，带你了解从核心能力到实际运行自己智能体的全部流程。

浏览指南：

- [✨ 特性](#features)：从这里开始了解 SpoonOS 的能力，概览其智能体化、可组合与可互操作的架构。

- [🔧 安装](#installation)：截至 **2025 年 6 月**，SpoonOS 目前**仅支持 Python**。本节说明所需的 Python 版本及虚拟环境搭建方式。

- [🔐 环境变量与 API 密钥配置](#environment-variables-and-api-key-Configuration)：了解如何为各类 LLM（如 OpenAI、Claude、deepseek）配置 API 密钥，以及链、RPC 端点、数据库和区块链浏览器等 Web3 基础设施的配置方法。

- [🚀 快速开始](#quick-start)：环境就绪后，即可开始调用内置丰富工具的 **MCP 服务器**（也支持其他服务器）。

- [🛠️ CLI 工具](#cli-tools)：介绍如何使用 CLI 轻松运行由 LLM 驱动的任务。

- [🧩 智能体框架](#agent-framework)：学习如何创建自己的智能体、注册自定义工具，并以最少配置扩展 SpoonOS。

- [📊 增强图系统](#enhanced-graph-system)：探索面向复杂 AI 智能体工作流的强大图编排系统。

- [🔌 API 集成](#api-integration)：接入外部 API 以增强智能体工作流。

- [🤝 参与贡献](#contributing)：想要参与其中？请在此查看贡献指南。

- [📄 许可证](#license)：标准许可证信息。

读完本 README 后，你不仅能理解 SCDF 是什么，还能准备好构建并运行自己的 AI 智能体，并对 SCDF 可赋能的业务场景产生更多灵感。**祝开发愉快！**

## 特性

SpoonOS 是一个不断演进的智能体操作系统。其 SCDF 专为满足 Web3 开发者日益增长的需求而打造，为构建具备感知能力、可组合、可互操作的 AI 智能体提供完整工具包。

- **🧠 ReAct 智能体** - 结合推理与行动的先进智能体架构
- **🔧 自定义工具生态** - 模块化工具系统，轻松扩展智能体能力
- **💬 多模型支持** - 兼容主流大语言模型，包括 OpenAI、Anthropic、DeepSeek 以及更多面向 Web3 微调的 LLM
- **🏗️ 统一 LLM 架构** - 可扩展的提供商系统，支持自动回退、负载均衡与全面监控
- **📊 增强图系统** - 具备状态管理、多智能体协同和人机协同（human-in-the-loop）模式的工作流编排
- **⚡ 提示词缓存** - 针对 Anthropic 模型的智能缓存，降低 Token 成本并缩短响应时间
- **🌐 Web3 原生互操作性** - 通过基于 DID 与 ZKML 的互操作协议，使 AI 智能体能够跨生态通信与协同。
- **🔌 MCP (Model Context Protocol)** – 动态的、协议驱动的工具调用系统。智能体可在运行时通过 `stdio`、`http` 或 `websocket` 传输发现并执行工具，无需硬编码或重启。
- **📡 可扩展数据访问** – 结合 MCP，智能体可无缝访问结构化与非结构化数据，包括数据库、Web3 RPC、外部 API 等。
- **💻 交互式 CLI** - 功能丰富的命令行界面
- **🔄 状态管理** - 完整的会话历史与状态持久化
- **🔗 可组合智能体逻辑** - 构建能够模块化感知、推理、规划与执行的智能体，赋能 DeFi、创作者经济等场景
- **🚀 简单易用** - 精心设计的 API，助力快速开发与集成
- **🪙 x402 支付通道** - 原生 x402 协调器客户端、智能体工具、CLI 辅助工具及用于付费智能体调用的 FastAPI 网关

## ⚙️ 快速安装

### 前置条件

- Python 3.12+
- pip 包管理器（或使用更快的替代方案 uv）

```bash
# Clone the repo
$ git clone https://github.com/XSpoonAi/spoon-core.git
$ cd spoon-core

# Create a virtual environment
$ python -m venv spoon-env
$ source spoon-env/bin/activate  # For macOS/Linux

# Install dependencies
$ pip install -r requirements.txt
```

更喜欢用 `uv` 获得更快、可复现的安装体验？

```bash
# Install dependencies with uv (recommended)
$ uv pip install -r requirements.txt
# Editable install for local development
$ uv pip install -e .
```

## 🔐 配置说明

> **说明（2025 年 11 月）：** 当你在 Python 中直接导入 `spoon_ai` 时，配置会从环境变量（包括 `.env`）读取。交互式 CLI / `spoon-cli` 工具则会读取 `config.json` 并将其中的值导出到环境变量中。

SpoonOS 采用统一的配置系统，支持多种配置方式。请选择最适合你工作流的方式：

### 方式 1：环境变量（.env 文件）- 推荐

在根目录创建 `.env` 文件：

```bash
cp .env.example .env
```

填入你的 API 密钥：

```bash
# LLM Provider Keys
OPENAI_API_KEY=sk-your-openai-key
ANTHROPIC_API_KEY=sk-your-claude-key
DEEPSEEK_API_KEY=your-deepseek-key
GEMINI_API_KEY=your-gemini-api-key

# Web3 Configuration
PRIVATE_KEY=your-wallet-private-key
RPC_URL=https://mainnet.rpc
CHAIN_ID=12345

# Turnkey SDK Configuration
TURNKEY_BASE_URL=https://api.turnkey.com
TURNKEY_API_PUBLIC_KEY=your-turnkey-public-key
TURNKEY_API_PRIVATE_KEY=your-turnkey-private-key-hex
TURNKEY_ORG_ID=your-turnkey-organization-id

# Tool-specific Keys
TAVILY_API_KEY=your-tavily-api-key
OKX_API_KEY=your-okx-api-key
OKX_SECRET_KEY=your-okx-secret-key
OKX_API_PASSPHRASE=your-okx-passphrase
```

然后在你的 Python 入口文件中加载：

```python
from dotenv import load_dotenv
load_dotenv(override=True)
```

### 可选 OpenViking 智能体记忆

OpenViking 可作为中间件挂载，用于在智能体运行前召回长期上下文，并在运行后提交消息及受限的工具活动记录。它不会替代 SpoonOS 图状态、检查点、中断、鉴权或 Mem0。

```bash
pip install -e '.[openviking]'

# Local server
export OPENVIKING_URL=http://localhost:1933

# Remote server (add the key supplied by the server operator)
export OPENVIKING_URL=https://memory.example.com
export OPENVIKING_API_KEY=your-api-key
```

```python
from spoon_ai.agents import SpoonReactAI
from spoon_ai.middleware import OpenVikingMemoryMiddleware

memory = OpenVikingMemoryMiddleware(
    session_id="stable-conversation-id",
    user="alice",
    actor_peer_id="research-agent",
    provider_timeout_seconds=5.0,
)

agent = SpoonReactAI(..., middleware=[memory])
```

在应用关闭时调用 `memory.close()` 以刷新队列中的提交并释放资源。通过 `client=` 传入的客户端仍归调用方所有，中间件不会关闭它。

完整的可运行示例请参阅 `examples/openviking_memory_middleware_demo.py`。除非显式添加该中间件，否则 OpenViking 处于禁用状态，且服务故障不会阻塞智能体运行。

## 🪙 x402 支付

SpoonOS 现已原生集成 x402，使智能体能够为外部服务付费并暴露自己的付费端点。

### 1. 配置凭据

将以下配置添加到 `.env`（或在 Shell 中导出）：

```bash
X402_AGENT_PRIVATE_KEY=0xyour-agent-wallet-private-key
X402_RECEIVER_ADDRESS=0xwallet-that-receives-fees
X402_FACILITATOR_URL=https://x402.org/facilitator
X402_DEFAULT_ASSET=0xa063B8d5ada3bE64A24Df594F96aB75F0fb78160  # USDC on Base Sepolia
X402_DEFAULT_NETWORK=base-sepolia
X402_DEFAULT_AMOUNT_USDC=0.10
```

你还可以在 `config.json` 新增的 `x402` 配置节中覆盖更多参数（品牌信息、会话令牌、单资源元数据等）。

### 2. 使用智能体工具

配置好 x402 后，`SpoonReactAI` 会自动注册两个工具：

- `x402_create_payment` – 为任意资源生成已签名的 `X-PAYMENT` 请求头。
- `x402_paywalled_request` – 协商 402 质询、签署支付并自动重试 HTTP 调用。

### 3. 命令行辅助工具

使用内置 CLI 查看支付要求、签署请求头或验证入站请求：

```bash
uv run python -m spoon_ai.payments.cli requirements
uv run python -m spoon_ai.payments.cli sign --amount-usdc 0.05 --resource https://api.example.com/data
uv run python -m spoon_ai.payments.cli verify <base64-header>
```

### 4. 托管付费智能体

运行 FastAPI 网关以使用 x402 保护智能体调用：

```bash
uv run python -m spoon_ai.payments.app
```

该服务会暴露：
- `GET /x402/requirements` – 查询支持的支付要求。
- `POST /x402/invoke/{agent_name}` – 按次付费调用端点，验证并结算请求头后将提示词转发给你的智能体。成功响应会包含带有结算凭证的 `X-PAYMENT-RESPONSE` 响应头。

完整端到端演练请参阅 `examples/x402_agent_demo.py`。

### 方式 2：CLI 配置

启动 CLI 并进行交互式配置：

```bash
python main.py

# Configure API keys
> config api_key openai sk-your-openai-key
> config api_key anthropic sk-your-claude-key

# View current configuration
> config
```

### 方式 3：CLI `config.json`（可选）

对于 CLI 工作流（包括 `python main.py` 和 `spoon-cli`），你可以创建或编辑 `config.json` 文件，CLI 层会读取该文件并将其导出为环境变量。核心 Python 代码仍然只使用环境变量。

```json
{
  "api_keys": {
    "openai": "sk-your-openai-key",
    "anthropic": "sk-your-claude-key"
  },
  "default_agent": "trading_agent",
  "agents": {
    "trading_agent": {
      "class": "SpoonReactMCP",
      "tools": [
        {
          "name": "tavily-search",
          "type": "mcp",
          "enabled": true,
          "mcp_server": {
            "command": "npx",
            "args": ["--yes", "tavily-mcp"],
            "env": {"TAVILY_API_KEY": "your-tavily-key"}
          }
        },
        {
          "name": "crypto_powerdata_cex",
          "type": "builtin",
          "enabled": true,
          "env": {
            "OKX_API_KEY": "your-okx-key",
            "OKX_SECRET_KEY": "your-okx-secret",
            "OKX_API_PASSPHRASE": "your-okx-passphrase",
            "OKX_PROJECT_ID": "your-okx-project-id"
          }
        }
      ]
    }
  }
}
```

📖 **[完整配置指南](doc/configuration.md)**

### 配置优先级

SpoonOS 采用分层配置模型：

- **Core SDK（Python 导入 `spoon_ai`）**：仅读取环境变量（包括 `.env`）。
- **CLI 层（main.py / spoon-cli）**：读取 `config.json`，并在调用 SDK 前将值具象化为环境变量。

### 工具配置

SpoonOS 支持两种主要工具类型：

- **MCP 工具**：通过 Model Context Protocol 接入的外部工具（如网页搜索、GitHub）
- **内置工具**：SpoonOS 原生工具（如加密行情数据、区块链分析）

同时使用两种工具的智能体示例：

```json
{
  "agents": {
    "my_agent": {
      "class": "SpoonReactMCP",
      "tools": [
        {
          "name": "tavily-search",
          "type": "mcp",
          "mcp_server": {
            "command": "npx",
            "args": ["--yes", "tavily-mcp"],
            "env": {"TAVILY_API_KEY": "your-key"}
          }
        },
        {
          "name": "crypto_powerdata_cex",
          "type": "builtin",
          "enabled": true,
          "env": {
            "OKX_API_KEY": "your_okx_api_key",
            "OKX_SECRET_KEY": "your_okx_secret_key",
            "OKX_API_PASSPHRASE": "your_okx_api_passphrase",
            "OKX_PROJECT_ID": "your_okx_project_id"
          }
      ]
    }
  }
}
```

## 🏗️ 统一 LLM 架构

SpoonOS 拥有统一的 LLM 基础设施，提供多提供商无缝集成、自动回退机制与全面监控。

### 核心优势

- **提供商无关**：无需修改代码即可在 OpenAI、Anthropic、Gemini 及自定义提供商之间切换
- **自动回退**：内置回退链确保高可用性
- **负载均衡**：在多个提供商实例间分发请求
- **全面监控**：请求日志、性能指标与错误追踪
- **易于扩展**：只需极少代码即可接入新提供商

### 基础用法

```python
import asyncio
from spoon_ai.llm import LLMManager, ConfigurationManager


async def main():
    # Initialize the LLM manager
    config_manager = ConfigurationManager()
    llm_manager = LLMManager(config_manager)

    # Simple chat request (uses default provider)
    response = await llm_manager.chat(
        [{"role": "user", "content": "Hello, world!"}]
    )
    print(response.content)

    # Use specific provider
    response = await llm_manager.chat(
        messages=[{"role": "user", "content": "Hello!"}],
        provider="anthropic",
    )

    # Chat with tools
    tools = [{"name": "get_weather", "description": "Get weather info"}]
    response = await llm_manager.chat_with_tools(
        messages=[{"role": "user", "content": "What's the weather?"}],
        tools=tools,
        provider="openai",
    )
    print(response.content)


if __name__ == "__main__":
    asyncio.run(main())
```

### Turnkey SDK 用法

用于区块链密钥管理与安全交易签名：

```python
from spoon_ai.turnkey import Turnkey

# Initialize Turnkey client (requires TURNKEY_* env vars)
client = Turnkey()

# Sign an EVM transaction
result = client.sign_evm_transaction(
    sign_with="0x_your_wallet_address",
    unsigned_tx="0x_unsigned_transaction_hex"
)

# Sign a message
result = client.sign_message(
    sign_with="0x_your_wallet_address",
    message="Hello Turnkey!"
)
```

完整使用示例请参阅 `examples/turnkey/`。

### 提供商配置

在 CLI 工作流中，你可以在 CLI 的 `config.json` 中配置提供商（CLI 会在调用 SDK 前将这些值导出到环境变量）。纯 SDK 用法请直接设置对应的环境变量，而不是依赖 `config.json`：

```json
{
  "llm_providers": {
    "openai": {
      "api_key": "sk-your-openai-key",
      "model": "gpt-4.1",
      "max_tokens": 4096,
      "temperature": 0.3
    },
    "anthropic": {
      "api_key": "sk-ant-your-key",
      "model": "claude-sonnet-4-20250514",
      "max_tokens": 4096,
      "temperature": 0.3
    },
    "gemini": {
      "api_key": "your-gemini-key",
      "model": "gemini-2.5-pro",
      "max_tokens": 4096
    }
  },
  "llm_settings": {
    "default_provider": "openai",
    "fallback_chain": ["openai", "anthropic", "gemini"],
    "enable_monitoring": true,
    "enable_caching": true
  }
}
```

### 回退与负载均衡

```python
# Set up fallback chain
llm_manager.set_fallback_chain(["openai", "anthropic", "gemini"])

# The manager will automatically try providers in order if one fails
response = await llm_manager.chat([
    {"role": "user", "content": "Hello!"}
])
# If OpenAI fails, it will try Anthropic, then Gemini
```

### 自定义提供商集成

```python
from spoon_ai.llm import LLMProviderInterface, register_provider

@register_provider("custom", capabilities=["chat", "completion"])
class CustomProvider(LLMProviderInterface):
    async def initialize(self, config):
        self.api_key = config["api_key"]
        # Initialize your provider

    async def chat(self, messages, **kwargs):
        # Implement chat functionality
        return LLMResponse(
            content="Custom response",
            provider="custom",
            model="custom-model",
            finish_reason="stop"
        )

    # Implement other required methods...
```

### 监控与调试

```python
from spoon_ai.llm import get_debug_logger, get_metrics_collector

# Get monitoring instances
debug_logger = get_debug_logger()
metrics = get_metrics_collector()

# View provider statistics
stats = metrics.get_provider_stats("openai")
print(f"Success rate: {stats['success_rate']:.1f}%")
print(f"Average response time: {stats['avg_response_time']:.2f}s")

# Get recent logs
logs = debug_logger.get_recent_logs(limit=10)
for log in logs:
    print(f"{log.timestamp}: {log.provider} - {log.method}")
```

## 使用 OpenRouter（多 LLM 网关）

```python
from spoon_ai.chat import ChatBot
from spoon_ai.agents import SpoonReactAI

# Using OpenAI's GPT-4
openai_agent = SpoonReactAI(
    llm=ChatBot(model_name="gpt-4.1", llm_provider="openai")
)

# Using Anthropic's Claude
claude_agent = SpoonReactAI(
    llm=ChatBot(model_name="claude-sonnet-4-20250514", llm_provider="anthropic")
)

# Using OpenRouter (OpenAI-compatible API)
# Uses OPENAI_API_KEY environment variable with your OpenRouter API key
openrouter_agent = SpoonReactAI(
    llm=ChatBot(
        model_name="anthropic/claude-sonnet-4",     # Model name from OpenRouter
        llm_provider="openai",                      # MUST be "openai"
        base_url="https://openrouter.ai/api/v1"     # OpenRouter API endpoint
)
)
```

## 📊 图系统

SpoonOS 包含强大的基于图的工作流编排系统，专为构建具有状态管理、多智能体协同和人机协同模式的复杂 AI 智能体工作流而设计。

### 核心特性

- **StateGraph 架构** – 使用节点、边和条件路由构建工作流
- **多智能体协同** – 监督者（Supervisor）模式与智能体路由能力
- **人机协同（Human-in-the-Loop）** – 面向人工审批工作流的中断/恢复机制
- **流式执行** – 支持 values、updates 和 debug 模式的实时监控
- **LLM 集成** – 与 SpoonOS LLM Manager 无缝集成
- **状态持久化** – 支持检查点与工作流恢复能力

### 快速示例

```python
from spoon_ai.graph import StateGraph
from typing import TypedDict

class WorkflowState(TypedDict):
    counter: int
    completed: bool

def increment(state: WorkflowState):
    return {"counter": state["counter"] + 1}

def complete(state: WorkflowState):
    return {"completed": True}

# Build and execute workflow
graph = StateGraph(WorkflowState)
graph.add_node("increment", increment)
graph.add_node("complete", complete)
graph.add_edge("increment", "complete")
graph.set_entry_point("increment")

compiled = graph.compile()
result = await compiled.invoke({"counter": 0, "completed": False})
# Result: {"counter": 1, "completed": True}
```

🎯 **[RAG 图智能体演示](examples/rag_graph_agent_demo.py)**

🎯 **[意图图演示](examples/intent_graph_demo.py)**

## 🧩 构建你自己的智能体

### 1. 定义你自己的工具

```python
from spoon_ai.tools.base import BaseTool

class MyCustomTool(BaseTool):
    name: str = "my_tool"
    description: str = "Description of what this tool does"
    parameters: dict = {
        "type": "object",
        "properties": {
            "param1": {"type": "string", "description": "Parameter description"}
        },
        "required": ["param1"]
    }

    async def execute(self, param1: str) -> str:
        # Tool implementation
        return f"Result: {param1}"

```

### 2. 定义你自己的智能体

```python
from spoon_ai.agents import ToolCallAgent
from spoon_ai.tools import ToolManager

class MyAgent(ToolCallAgent):
    name: str = "my_agent"
    description: str = "Agent description"
    system_prompt: str = "You are a helpful assistant..."
    max_steps: int = 5

    available_tools: ToolManager = Field(
        default_factory=lambda: ToolManager([MyCustomTool()])
    )
```

#### 3. 运行智能体并通过提示词交互

```python
import asyncio

async def main():
    agent = MyCustomAgent(llm=ChatBot())
    result = await agent.run("Say hello to Scarlett")
    print("Result:", result)

if __name__ == "__main__":
    asyncio.run(main())
```

注册你自己的工具、重写 `run()`，或通过 MCP 集成进行扩展。请参阅 `docs/agent.md` 或 `docs/mcp_mode_usage.md`。

📖 [完整指南](/doc/agent.md)

📁 [示例智能体](/examples/agent/my_agent_demo)

## 🔌 进阶：通过 MCP 使用 Web3 工具

SpoonOS 支持基于 MCP（Model Context Protocol）的运行时可插拔智能体——无需额外代码，智能体即可连接到实时工具服务器（通过 SSE/WebSocket/HTTP）并调用 `get_contract_events` 或 `get_wallet_activity` 等工具。

构建 MCP 驱动智能体的两种方式：

内置智能体模式：构建并运行你自己的 MCP 服务器（例如 `mcp_thirdweb_collection.py`），并使用 `MCPClientMixin` 智能体连接。

社区智能体模式：使用 `mcp-proxy` 连接到托管在 GitHub 上的开源智能体。

📁 [完整指南](/doc/mcp_mode_usage.md)

📁 [MCP 示例](/examples/mcp/)

## ⚡ 提示词缓存

SpoonOS 支持面向 Anthropic 模型的提示词缓存，以降低成本并提升性能。可全局开启/关闭：

```python
from spoon_ai.chat import ChatBot

# Enable prompt caching (default: True)
chatbot = ChatBot(
    llm_provider="anthropic",
    enable_prompt_cache=True
)
```

## 🗂️ 项目结构

```text
spoon-core/
├── 📄 README.md                    # This file
├── 🔧 main.py                      # CLI entry point
├── ⚙️ config.json                  # Runtime configuration
├── 🔐 .env.example                 # Environment template
├── 📦 requirements.txt             # Python dependencies
│
├── 📁 spoon_ai/                    # Core framework
│   ├── 🤖 agents/                  # Agent implementations
│   ├── 🛠️ tools/                   # Built-in tools
│   ├── 🧠 llm/                     # LLM providers & management
│   ├── 📊 graph.py                 # Graph workflow system
│   └── 💬 chat.py                  # Chat interface
│
├── 📁 examples/                    # Usage examples
│   ├── 🤖 agent/                   # Custom agent demos
│   ├── 🔌 mcp/                     # MCP tool examples
│   └── 📊 graph_demo.py            # Graph system demo
│
├── 📁 doc/                         # Documentation
│   ├── 📖 configuration.md         # Setup & config guide
│   ├── 🤖 agent.md                 # Agent development
│   ├── 📊 graph_agent.md           # Graph workflows
│   ├── 🔌 mcp_mode_usage.md        # MCP integration
│   └── 💻 cli.md                   # CLI reference
│
└── 📁 tests/                       # Test suite
    ├── 🧪 test_agents.py
    ├── 🧪 test_tools.py
    └── 🧪 test_graph.py
```

### 核心文件

- **`main.py`** - 从这里开始！CLI 入口文件
- **`config.json`** - 主配置文件（自动生成）
- **`doc/configuration.md`** - 完整配置指南
- **`examples/`** - 开箱即用的示例

## Star 历史

[![Star History Chart](https://api.star-history.com/svg?repos=XSpoonAi/spoon-core&type=Date)](https://www.star-history.com/#XSpoonAi/spoon-core&Date)
