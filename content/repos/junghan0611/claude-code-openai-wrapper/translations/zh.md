# Claude Code OpenAI API Wrapper

兼容 OpenAI API 的 Claude Code 封装器，让你可以使用任意 OpenAI 客户端库调用 Claude Code。**现已由官方 Claude Agent SDK v0.1.36 驱动**，提供更强的认证能力与功能特性。

---

## ko 分支：Doom Emacs + gptel 集成

<!-- Keep these links. Translations will automatically update with the README. -->
[Deutsch](https://zdoc.app/de/junghan0611/claude-code-openai-wrapper) | 
[English](https://zdoc.app/en/junghan0611/claude-code-openai-wrapper) | 
[Español](https://zdoc.app/es/junghan0611/claude-code-openai-wrapper) | 
[français](https://zdoc.app/fr/junghan0611/claude-code-openai-wrapper) | 
[日本語](https://zdoc.app/ja/junghan0611/claude-code-openai-wrapper) | 
[한국어](https://zdoc.app/ko/junghan0611/claude-code-openai-wrapper) | 
[Português](https://zdoc.app/pt/junghan0611/claude-code-openai-wrapper) | 
[Русский](https://zdoc.app/ru/junghan0611/claude-code-openai-wrapper) | 
[中文](https://zdoc.app/zh/junghan0611/claude-code-openai-wrapper)

> **本节专属于 `ko` 分支 Fork。上游功能请参见下文。**

此 Fork 专为希望通过兼容 OpenAI 的 API 使用 Claude Code 包月订阅的 **Doom Emacs + gptel** 用户而优化。

### 快速开始（gptel 用户）

```bash
# Clone ko branch
git clone -b ko https://github.com/junghan0611/claude-code-openai-wrapper
cd claude-code-openai-wrapper

# Start with Nix (recommended)
nix develop
./run.sh

# Or with Poetry
poetry install && ./run.sh
```

### gptel 配置（Emacs）

```elisp
(setq gptel-claude-code-backend
      (gptel-make-openai "Claude-Code"
        :host "localhost:8000"
        :endpoint "/v1/chat/completions"
        :protocol "http"
        :stream t
        :key "not-needed"
        :models '((claude-sonnet-4-6
                   :description "Fast + intelligent, best value"
                   :capabilities (tool-use))
                  (claude-opus-4-6
                   :description "Most intelligent model"
                   :capabilities (tool-use))
                  (claude-sonnet-4-5-20250929
                   :description "Sonnet 4.5 legacy"
                   :capabilities (tool-use)))))

;; Enable Claude Code tools (Read, Write, Bash, WebSearch, etc.)
(advice-add 'gptel--request-data :around #'gptel--claude-code-add-enable-tools)
```

### 性能优化（ko 分支专属）

两个环境变量可带来 **约 57% 的响应加速**（10 秒 → 4.3 秒）：

| 变量 | 默认值 | 效果 |
|----------|---------|--------|
| `CLAUDE_INDEPENDENT_MODE` | `true` | 禁用 MCP/插件（-31%） |
| `CLAUDE_MINIMAL_TOOLS` | `true` | 仅使用 8 个核心工具（-39%） |

**保留的核心工具：** Bash, Glob, Grep, Read, Edit, Write, WebFetch, WebSearch

### ko 分支特性

- **NixOS 支持**（通过 `flake.nix`）
- **性能优化**（Independent Mode、Minimal Tools）
- **简洁的启动横幅**，显示当前模式
- **bd (beads) 问题追踪**，用于开发协作

### 相关文件

- gptel 配置：`~/sync/emacs/doomemacs-config/lisp/ai-gptel.el`
- Docker 运行脚本：`~/sync/emacs/doomemacs-config/docker/claude-wrapper/run.sh`
- 架构说明：`docs/ARCHITECTURE_ANALYSIS.md`
- 变更日志：`CHANGELOG.md`

---

## 版本

**当前版本：** 2.2.0
- **交互式着陆页：** 根 URL 提供支持实时端点测试的 API 浏览器
- **Anthropic Messages API：** 在 OpenAI 格式之外提供原生 `/v1/messages` 端点
- **显式认证选择：** 新增 `CLAUDE_AUTH_METHOD` 环境变量用于控制认证方式
- **工具执行修复：** `enable_tools: true` 现已可正确启用 Claude Code 工具

**从 v1.x 升级？**
1. 拉取最新代码：`git pull origin main`
2. 更新依赖：`poetry install`
3. 重启服务器 —— 完成！

**迁移资源：**
- [MIGRATION_STATUS.md](./MIGRATION_STATUS.md) - 详细的 v2.0.0 迁移状态
- [UPGRADE_PLAN.md](./UPGRADE_PLAN.md) - 全面的迁移策略与技术细节

## 状态

🎉 **生产就绪** - 所有核心功能均已正常运行并通过测试：
- ✅ 基于**官方 Claude Agent SDK v0.1.36** 的 Chat Completions 端点
- ✅ 原生兼容的 **Anthropic Messages API**（`/v1/messages`）
- ✅ 流式与非流式响应
- ✅ 完全兼容 OpenAI SDK
- ✅ 带 API 浏览器的**交互式着陆页**
- ✅ **多提供商认证**（API Key、Bedrock、Vertex AI、CLI 认证）
- ✅ 通过 SDK 选项支持**系统提示词（System Prompt）**
- ✅ 支持带校验的模型选择
- ✅ **默认极速** - 默认禁用工具以兼容 OpenAI（快 5–10 倍）
- ✅ 显式启用时支持可选工具调用（Read、Write、Bash 等）
- ✅ 来自 SDK 的**实时费用与 Token 追踪**
- ✅ **会话连续性**，跨请求保留对话历史
- ✅ 用于完整控制会话的**会话管理端点**
- ✅ 健康检查、认证状态及模型端点
- ✅ 支持自动重载的**开发模式**

## 功能特性

### 🔥 **核心 API 兼容性**
- 兼容 OpenAI 的 `/v1/chat/completions` 端点
- 兼容 Anthropic 的 `/v1/messages` 端点
- 同时支持流式与非流式响应
- 兼容 OpenAI Python SDK 及所有 OpenAI 客户端库
- 自动模型校验与选择

### 🛠 **Claude Agent SDK 集成**
- **官方 Claude Agent SDK** 集成（v0.1.18）🆕
- **实时费用追踪** - 来自 SDK 元数据的真实费用
- **精确 Token 统计** - 来自 SDK 的输入/输出 Token 数
- **会话管理** - 规范的会话 ID 与上下文连续性
- **增强的错误处理**，提供详细的认证诊断信息
- **现代 SDK 特性** - 最新能力与持续改进

### 🔐 **多提供商认证**
- **自动检测**认证方式
- **Claude CLI 认证** - 兼容现有的 `claude auth` 配置
- **直接 API Key** - `ANTHROPIC_API_KEY` 环境变量
- **AWS Bedrock** - 使用 AWS 凭证的企业级认证
- **Google Vertex AI** - GCP 认证支持

### ⚡ **高级特性**
- 通过 SDK 选项支持**系统提示词**
- **可选工具使用** - 按需启用 Claude Code 工具（Read、Write、Bash 等）
- **默认快速模式** - 默认禁用工具以兼容 OpenAI API
- 支持自动重载的开发模式（`uvicorn --reload`）
- **交互式 API Key 保护** - 可选安全防护，支持自动生成 Token
- **完善的日志记录**与调试能力

### 🌐 **交互式着陆页**
- 根 URL（`http://localhost:8000/` ）的 **API 浏览器**
- **实时端点测试** - 可展开的折叠面板实时获取数据
- **浅色/深色主题切换** - 偏好设置保存在 localStorage 中
- **一键复制** - 快速开始命令一键复制到剪贴板
- **版本徽章**与 GitHub 链接

## 快速开始

2 分钟内即可启动使用：

```bash
# 1. Clone and setup the wrapper
git clone https://github.com/RichardAtCT/claude-code-openai-wrapper
cd claude-code-openai-wrapper
poetry install  # Installs SDK with bundled Claude Code CLI

# 2. Authenticate (choose one method)
export ANTHROPIC_API_KEY=your-api-key  # Recommended
# OR use CLI auth: claude auth login

# 3. Start the server
poetry run uvicorn src.main:app --reload --port 8000

# 4. Test it works
poetry run python test_endpoints.py
```

🎉 **大功告成！** 你的 OpenAI 兼容 Claude Code API 已运行在 `http://localhost:8000`

## 环境要求

1. **Python 3.10+**：服务端运行所需（支持 Python 3.10、3.11、3.12、3.13）

2. **Poetry**：用于依赖管理
   ```bash
   # Install Poetry (if not already installed)
   curl -sSL https://install.python-poetry.org | python3 -
   ```

3. **认证**：选择一种方式：
   - **选项 A**：设置环境变量（推荐）
     ```bash
     export ANTHROPIC_API_KEY=your-api-key
     ```
   - **选项 B**：通过 CLI 认证
     ```bash
     claude auth login
     ```
   - **选项 C**：使用 AWS Bedrock 或 Google Vertex AI（参见配置部分）

> **注意：** Claude Code CLI 已随 SDK（v0.1.36+）内置捆绑，无需单独安装 Node.js 或 npm！

## 安装

1. 克隆仓库：
   ```bash
   git clone https://github.com/RichardAtCT/claude-code-openai-wrapper
   cd claude-code-openai-wrapper
   ```

2. 使用 Poetry 安装依赖：
   ```bash
   poetry install
   ```

   这将创建一个虚拟环境并安装所有依赖。

3. 配置环境：
   ```bash
   cp .env.example .env
   # Edit .env with your preferences
   ```

## 配置

编辑 `.env` 文件：

```env
# Claude CLI path (usually just "claude")
CLAUDE_CLI_PATH=claude

# Explicit authentication method (optional)
# Options: cli, api_key, bedrock, vertex
# If not set, auto-detects based on available credentials
# CLAUDE_AUTH_METHOD=cli

# Optional API key for client authentication
# If not set, server will prompt for interactive API key protection on startup
# API_KEY=your-optional-api-key

# Server port
PORT=8000

# Timeout in milliseconds
MAX_TIMEOUT=600000

# CORS origins
CORS_ORIGINS=["*"]

# Working directory for Claude Code (optional)
# If not set, uses an isolated temporary directory for security
# CLAUDE_CWD=/path/to/your/workspace
```

### 📁 **工作目录配置**

默认情况下，Claude Code 在**隔离的临时目录**中运行，以防止其访问封装器自身的源码。这确保了 Claude Code 只能访问你指定的工作区，从而提升安全性。

**配置选项：**

1. **默认（推荐）**：自动创建临时隔离工作区
   ```bash
   # No configuration needed - secure by default
   poetry run python main.py
   ```

2. **自定义目录**：指定特定工作区目录
   ```bash
   export CLAUDE_CWD=/path/to/your/project
   poetry run python main.py
   ```

3. **通过 .env 文件**：添加到你的 `.env` 文件中
   ```env
   CLAUDE_CWD=/home/user/my-workspace
   ```

**重要提示：**
- 服务器停止时会自动清理临时目录
- 这可以防止 Claude Code 意外修改封装器自身的代码
- 跨平台兼容（Windows、macOS、Linux）

### 🔐 **API 安全配置**

服务器支持**交互式 API Key 保护**，以实现安全的远程访问：

1. **未设置 API Key**：服务器启动时会询问 "Enable API key protection? (y/N)"
   - 选择 **No**（默认）：服务器无认证运行
   - 选择 **Yes**：服务器生成并显示一个安全的 API Key

2. **已设置环境变量 API Key**：直接使用配置的 `API_KEY`，不再提示

```bash
# Example: Interactive protection enabled
poetry run python main.py

# Output:
# ============================================================
# 🔐 API Endpoint Security Configuration
# ============================================================
# Would you like to protect your API endpoint with an API key?
# This adds a security layer when accessing your server remotely.
# 
# Enable API key protection? (y/N): y
# 
# 🔑 API Key Generated!
# ============================================================
# API Key: Xf8k2mN9-vLp3qR5_zA7bW1cE4dY6sT0uI
# ============================================================
# 📋 IMPORTANT: Save this key - you'll need it for API calls!
#    Example usage:
#    curl -H "Authorization: Bearer Xf8k2mN9-vLp3qR5_zA7bW1cE4dY6sT0uI" \
#         http://localhost:8000/v1/models
# ============================================================
```

**非常适合：**
- 🏠 **本地开发** - 无需认证
- 🌐 **远程访问** - 使用生成的 Token 保障安全
- 🔒 **VPN/Tailscale** - 为远程端点增加安全层

### 🛡️ **速率限制（Rate Limiting）**

内置速率限制可防止滥用并确保公平使用：

- **Chat Completions**（`/v1/chat/completions`）：每分钟 10 次请求
- **调试请求**（`/v1/debug/request`）：每分钟 2 次请求
- **认证状态**（`/v1/auth/status`）：每分钟 10 次请求
- **健康检查**（`/health`）：每分钟 30 次请求

速率限制使用固定窗口算法按 IP 地址生效。超出限制时，API 返回 HTTP 429 及结构化错误响应：

```json
{
  "error": {
    "message": "Rate limit exceeded. Try again in 60 seconds.",
    "type": "rate_limit_exceeded",
    "code": "too_many_requests",
    "retry_after": 60
  }
}
```

通过环境变量配置速率限制：

```bash
RATE_LIMIT_ENABLED=true
RATE_LIMIT_CHAT_PER_MINUTE=10
RATE_LIMIT_DEBUG_PER_MINUTE=2
RATE_LIMIT_AUTH_PER_MINUTE=10
RATE_LIMIT_HEALTH_PER_MINUTE=30
```

## 运行服务器

1. 确认 Claude Code 已安装且工作正常：
   ```bash
   claude --version
   claude --print --model claude-haiku-4-5-20251001 "Hello"  # Test with fastest model
   ```

2. 启动服务器：

   **开发模式（推荐 - 代码变更时自动重载）：**
   ```bash
   poetry run uvicorn src.main:app --reload --port 8000
   ```

   **生产模式：**
   ```bash
   poetry run python main.py
   ```

   **生产模式端口选项：**
   - 默认：使用 8000 端口（或 `.env` 中的 `PORT`）
   - 若端口已被占用，自动查找下一个可用端口
   - 指定自定义端口：`poetry run python main.py 9000`
   - 在环境变量中设置：`PORT=9000 poetry run python main.py`

## Docker

在 Docker 容器中构建并运行封装器。

### 构建

```bash
docker build -t claude-wrapper:latest .
```

### 运行

**生产环境：**
```bash
docker run -d -p 8000:8000 \
  -v ~/.claude:/root/.claude \
  --name claude-wrapper \
  claude-wrapper:latest
```

**指定自定义工作区：**
```bash
docker run -d -p 8000:8000 \
  -v ~/.claude:/root/.claude \
  -v /path/to/project:/workspace \
  -e CLAUDE_CWD=/workspace \
  claude-wrapper:latest
```

**开发环境（热重载）：**
```bash
docker run -d -p 8000:8000 \
  -v ~/.claude:/root/.claude \
  -v $(pwd):/app \
  claude-wrapper:latest \
  poetry run uvicorn src.main:app --host 0.0.0.0 --port 8000 --reload
```

### Docker Compose

```yaml
version: '3.8'
services:
  claude-wrapper:
    build: .
    ports:
      - "8000:8000"
    volumes:
      - ~/.claude:/root/.claude
    environment:
      - PORT=8000
      - MAX_TIMEOUT=600
    restart: unless-stopped
```

启动：`docker-compose up -d` | 停止：`docker-compose down`

### 环境变量

| 变量 | 说明 | 默认值 |
|----------|-------------|---------|
| `PORT` | 服务器端口 | `8000` |
| `MAX_TIMEOUT` | 请求超时时间（秒） | `300` |
| `CLAUDE_CWD` | 工作目录 | temp dir |
| `CLAUDE_AUTH_METHOD` | 认证方式：`cli`、`api_key`、`bedrock`、`vertex` | auto-detect |
| `ANTHROPIC_API_KEY` | 直接 API Key | - |
| `API_KEYS` | 逗号分隔的客户端 API Key | - |

### 管理

```bash
docker logs -f claude-wrapper        # View logs
docker stop claude-wrapper           # Stop
docker start claude-wrapper          # Start
docker rm claude-wrapper             # Remove
```

### 测试

```bash
curl http://localhost:8000/health
curl http://localhost:8000/v1/models
```

## 使用示例

### 使用 curl

```bash
# Basic chat completion (no auth)
curl -X POST http://localhost:8000/v1/chat/completions \
  -H "Content-Type: application/json" \
  -d '{
    "model": "claude-sonnet-4-5-20250929",
    "messages": [
      {"role": "user", "content": "What is 2 + 2?"}
    ]
  }'

# With API key protection (when enabled)
curl -X POST http://localhost:8000/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer your-generated-api-key" \
  -d '{
    "model": "claude-sonnet-4-5-20250929",
    "messages": [
      {"role": "user", "content": "Write a Python hello world script"}
    ],
    "stream": true
  }'
```

### 使用 OpenAI Python SDK

```python
from openai import OpenAI

# Configure client (automatically detects auth requirements)
client = OpenAI(
    base_url="http://localhost:8000/v1",
    api_key="your-api-key-if-required"  # Only needed if protection enabled
)

# Alternative: Let examples auto-detect authentication
# The wrapper's example files automatically check server auth status

# Basic chat completion
response = client.chat.completions.create(
    model="claude-sonnet-4-5-20250929",
    messages=[
        {"role": "system", "content": "You are a helpful assistant."},
        {"role": "user", "content": "What files are in the current directory?"}
    ]
)

print(response.choices[0].message.content)
# Output: Fast response without tool usage (default behaviour)

# Enable tools when you need them (e.g., to read files)
response = client.chat.completions.create(
    model="claude-sonnet-4-5-20250929",
    messages=[
        {"role": "user", "content": "What files are in the current directory?"}
    ],
    extra_body={"enable_tools": True}  # Enable tools for file access
)
print(response.choices[0].message.content)
# Output: Claude will actually read your directory and list the files!

# Check real costs and tokens
print(f"Cost: ${response.usage.total_tokens * 0.000003:.6f}")  # Real cost tracking
print(f"Tokens: {response.usage.total_tokens} ({response.usage.prompt_tokens} + {response.usage.completion_tokens})")

# Streaming
stream = client.chat.completions.create(
    model="claude-sonnet-4-5-20250929",
    messages=[
        {"role": "user", "content": "Explain quantum computing"}
    ],
    stream=True
)

for chunk in stream:
    if chunk.choices[0].delta.content:
        print(chunk.choices[0].delta.content, end="")
```

## 支持的模型

支持截至 2026 年 2 月的所有 Claude 模型：

### Claude 4.6（最新 - 2026 年 2 月）
- **`claude-sonnet-4-6`** ⭐ 最佳性价比 - 快速且聪明，支持 Agentic 搜索，每百万 Token $3/$15
- **`claude-opus-4-6`** 🎯 最强智能 - 200K/1M 上下文，128K 输出，自适应思考

### Claude 4.5 系列（2025 年秋季）
- **`claude-sonnet-4-5-20250929`** - 强大的编程模型，速度快
- **`claude-haiku-4-5-20251001`** ⚡ 速度最快 - 接近前沿的智能与最低成本

### 历史模型
- `claude-opus-4-5-20251101` - Opus 4.5（2025 年 11 月）
- `claude-opus-4-1-20250805` - Opus 4.1
- `claude-opus-4-20250514` / `claude-sonnet-4-20250514` - 初代 4.0 系列

**注意：** `model` 参数会通过 SDK 的模型选择功能传递给 Claude Code。

## 会话连续性 🆕

封装器现已支持**会话连续性**，让你可以在多次请求之间保持对话上下文。这是一项超越标准 OpenAI API 的强大功能。

### 工作原理

- **无状态模式**（默认）：每次请求相互独立，与标准 OpenAI API 完全一致
- **会话模式**：传入 `session_id` 以在多次请求间保留对话历史

### 在 OpenAI SDK 中使用会话

```python
import openai

client = openai.OpenAI(
    base_url="http://localhost:8000/v1",
    api_key="not-needed"
)

# Start a conversation with session continuity
response1 = client.chat.completions.create(
    model="claude-sonnet-4-5-20250929",
    messages=[
        {"role": "user", "content": "Hello! My name is Alice and I'm learning Python."}
    ],
    extra_body={"session_id": "my-learning-session"}
)

# Continue the conversation - Claude remembers the context
response2 = client.chat.completions.create(
    model="claude-sonnet-4-5-20250929",
    messages=[
        {"role": "user", "content": "What's my name and what am I learning?"}
    ],
    extra_body={"session_id": "my-learning-session"}  # Same session ID
)
# Claude will remember: "Your name is Alice and you're learning Python."
```

### 在 curl 中使用会话

```bash
# First message (add -H "Authorization: Bearer your-key" if auth enabled)
curl -X POST http://localhost:8000/v1/chat/completions \
  -H "Content-Type: application/json" \
  -d '{
    "model": "claude-sonnet-4-5-20250929",
    "messages": [{"role": "user", "content": "My favourite color is blue."}],
    "session_id": "my-session"
  }'

# Follow-up message - context is maintained
curl -X POST http://localhost:8000/v1/chat/completions \
  -H "Content-Type: application/json" \
  -d '{
    "model": "claude-sonnet-4-5-20250929",
    "messages": [{"role": "user", "content": "What's my favourite color?"}],
    "session_id": "my-session"
  }'
```

### 会话管理

封装器提供了管理活跃会话的端点：

- `GET /v1/sessions` - 列出所有活跃会话
- `GET /v1/sessions/{session_id}` - 获取会话详情
- `DELETE /v1/sessions/{session_id}` - 删除会话
- `GET /v1/sessions/stats` - 获取会话统计信息

```bash
# List active sessions
curl http://localhost:8000/v1/sessions

# Get session details
curl http://localhost:8000/v1/sessions/my-session

# Delete a session
curl -X DELETE http://localhost:8000/v1/sessions/my-session
```

### 会话特性

- **自动过期**：会话在 1 小时无活动后自动过期
- **流式支持**：流式和非流式请求均支持会话连续性
- **内存持久化**：会话期间完整保留对话历史
- **高效存储**：仅在内存中保留活跃会话

### 示例

完整 Python 示例请参见 `examples/session_continuity.py`，curl 示例请参见 `examples/session_curl_example.sh`。

## API 端点

### 核心端点
- `GET /` - 带 API 浏览器的交互式着陆页
- `POST /v1/chat/completions` - OpenAI 兼容的 Chat Completions（支持 `session_id`）
- `POST /v1/messages` - Anthropic 兼容的消息端点
- `GET /v1/models` - 列出可用模型
- `GET /v1/auth/status` - 检查认证状态和配置
- `GET /version` - 获取 API 版本
- `GET /health` - 健康检查端点

### 会话管理端点 🆕
- `GET /v1/sessions` - 列出所有活跃会话
- `GET /v1/sessions/{session_id}` - 获取详细的会话信息
- `DELETE /v1/sessions/{session_id}` - 删除指定会话
- `GET /v1/sessions/stats` - 获取会话管理器统计信息

## 限制与路线图

### 🚫 **当前限制**
- **消息中的图片**会被转换为文本占位符
- **不支持 Function Calling**（工具会根据提示词自动触发）
- **尚未映射的 OpenAI 参数**：`temperature`、`top_p`、`max_tokens`、`logit_bias`、`presence_penalty`、`frequency_penalty`
- **不支持多条回复**（`n > 1`）

### 🛣 **计划增强** 
- [ ] **工具配置** - 允许/禁止工具的端点  
- [ ] **OpenAI 参数映射** - 支持 `temperature`、`top_p`、`max_tokens`
- [ ] **流式体验增强** - 优化分块（chunk）处理
- [ ] **MCP 集成** - 支持 Model Context Protocol 服务器

### ✅ **近期改进（v2.2.0）**
- **交互式着陆页**：支持实时端点测试的 API 浏览器
- **Anthropic Messages API**：原生 `/v1/messages` 端点
- **显式认证选择**：`CLAUDE_AUTH_METHOD` 环境变量
- **工具执行修复**：`enable_tools: true` 现已可正常工作

### ✅ **v2.0.0 - v2.1.0 特性**
- 内置 CLI 的 Claude Agent SDK v0.1.36
- 多提供商认证（CLI、API Key、Bedrock、Vertex AI）
- 会话连续性与管理
- 实时费用与 Token 追踪
- 系统提示词支持

## 故障排查

1. **找不到 Claude CLI**：
   ```bash
   # Check Claude is in PATH
   which claude
   # Update CLAUDE_CLI_PATH in .env if needed
   ```

2. **认证错误**：
   ```bash
   # Test authentication with fastest model
   claude --print --model claude-haiku-4-5-20251001 "Hello"
   # If this fails, re-authenticate if needed
   ```

3. **超时错误**：
   - 增大 `.env` 中的 `MAX_TIMEOUT`
   - 注意：处理复杂请求时，Claude Code 可能需要较长时间

## 测试

### 🧪 **快速测试套件**
使用简单脚本测试所有端点：
```bash
# Make sure server is running first
poetry run python test_endpoints.py
```

### 📝 **基础测试套件**
运行全面测试套件：
```bash
# Make sure server is running first  
poetry run python test_basic.py

# With API key protection enabled, set TEST_API_KEY:
TEST_API_KEY=your-generated-key poetry run python test_basic.py
```

测试套件会自动检测是否启用了 API Key 保护，并提供传递所需认证信息的指引。

### 🔍 **认证测试**
检查认证状态：
```bash
curl http://localhost:8000/v1/auth/status | python -m json.tool
```

### ⚙️ **开发工具**
```bash
# Install development dependencies
poetry install --with dev

# Format code
poetry run black .

# Run full tests (when implemented)
poetry run pytest tests/
```

### ✅ **预期结果**
所有测试应显示：
- **4/4 端点测试通过**
- **4/4 基础测试通过** 
- **检测到认证方式**（claude_cli、anthropic、bedrock 或 vertex）
- **真实费用追踪**（例如每次测试调用 $0.001-0.005）
- **来自 SDK 元数据的精确 Token 计数**

## 条款合规性

本封装器旨在遵守 [Anthropic 服务条款](https://www.anthropic.com/legal)。

### 用户要求

> **重要提示：** 你必须拥有自己有效的 Claude 订阅或 API 访问权限才能使用本封装器。

- **Claude Pro 或 Max 订阅** - 用于 CLI 认证（`claude auth login`）
- **Anthropic API Key** - 可在 [platform.claude.com](https://platform.claude.com) 获取
- **AWS Bedrock 或 Google Vertex AI** - 用于企业云认证

本封装器不提供 Claude 访问权限，它仅为你已拥有访问权限的 Claude 服务提供 OpenAI 兼容接口。

### 本封装器的工作原理

- **使用官方 Claude Agent SDK** - 与 Anthropic 向开发者提供的 SDK 相同
- **每位用户独立认证** - 不共享或池化凭证
- **仅作格式转换** - 将 OpenAI 格式的请求转换为 Claude SDK 调用
- **不转售** - 用户通过自己的订阅或 API Key 访问 Claude

### 个人使用 vs. 商业使用

| 使用场景 | 推荐认证方式 | 说明 |
|----------|---------------------------|-------|
| 个人项目 | CLI 认证（Pro/Max）或 API Key | 适度规模下可接受 |
| 商业/企业用途 | API Key、Bedrock 或 Vertex AI | 请使用 [platform.claude.com](https://platform.claude.com) |
| 大规模应用 | Bedrock 或 Vertex AI | 推荐使用企业级认证 |

**关于消费者套餐的说明：** Claude Pro 和 Max 订阅主要面向个人交互式使用。在适度规模的个人项目中通过封装器或自动化方式使用是可以接受的；对于商业用途或大规模扩展的应用，[platform.claude.com](https://platform.claude.com) 上的 Anthropic 商业 API 服务更为合适。

### 认证方式

| 方式 | 条款 | 合规性 |
|--------|-------|------------|
| `ANTHROPIC_API_KEY` | Commercial Terms | 明确允许程序化访问 |
| AWS Bedrock | Commercial Terms | 明确允许程序化访问 |
| Google Vertex AI | Commercial Terms | 明确允许程序化访问 |
| CLI Auth (Pro/Max) | Consumer Terms | 使用带官方认证方式的官方 SDK |

### 关于 CLI 认证的说明

在本封装器中使用 CLI 认证（`claude auth login`）在功能上等同于直接使用 Claude Code —— 两者都使用你个人订阅下的 Claude Agent SDK。Anthropic 提供了支持 CLI 认证的 SDK，本封装器只是提供了一种替代的接口格式。

### 本封装器不会做的事情

- 不会在用户之间共享或池化凭证
- 不会包含或暴露任何 API Key 或凭证
- 不会转售 API 访问权限
- 不会训练竞争性 AI 模型
- 不会抓取或收割数据
- 不会绕过认证或速率限制

### 用户责任

使用本封装器即表示你同意：
- 遵守 [Anthropic 服务条款](https://www.anthropic.com/legal/consumer-terms)
- 遵守 [Anthropic 使用政策](https://www.anthropic.com/legal/aup)
- 使用你本人有效的 Claude 订阅或 API 访问权限
- 不与他人共享你的凭证
- 在商业应用中使用商业 API 访问权限

### 免责声明

这是一个独立的开源项目，与 Anthropic 没有任何关联，也未获得其背书。用户有责任确保自己的使用方式符合 Anthropic 的条款。Anthropic 保留随时修改其服务条款的权利。

如有疑问，请使用 `ANTHROPIC_API_KEY` 认证，该方式在 Commercial Terms 下明确允许程序化访问。

如需查阅 Anthropic 官方条款，请访问：
- [使用政策（Usage Policy）](https://www.anthropic.com/legal/aup)
- [消费者条款（Consumer Terms）](https://www.anthropic.com/legal/consumer-terms)
- [商业条款（Commercial Terms）](https://www.anthropic.com/legal/commercial-terms)

## 许可证

MIT 许可证

## 贡献

欢迎贡献！请提交 Issue 或发起 Pull Request。
