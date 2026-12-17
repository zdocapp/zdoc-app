# Gemini API Skills

面向 Gemini API、SDK 及模型交互的 Skills 技能库。

## 关于

大语言模型（LLM）在特定时间点完成训练，其知识是固定的。而软件开发节奏极快、变化频繁，每天都有新库发布，最佳实践也在不断演进。

这造成了语言模型自身无法解决的知识鸿沟。例如，模型在训练时并不了解自身，也未必知晓最佳实践中的细微变化（例如 [思维流转（thought circulation）](https://aistudio.google.com/docs/thought-signatures.md)）或 SDK 变更。

[Skills](https://agentskills.io/) 是一种为你的 Agent 补充相关上下文的轻量级技术。本仓库包含与基于 Gemini API 构建应用相关的 Skills。

### 性能表现

我们的评估表明，引入该技能后，Agent 遵循最佳实践生成正确 API 代码的能力在 Gemini 3 Flash 上提升至 87%，在 Gemini 3.1 Pro 上提升至 96%。更多详情请参阅我们的博客文章：[Closing the knowledge gap with agent skills](https://developers.googleblog.com/closing-the-knowledge-gap-with-agent-skills/)。

## 本仓库包含的 Skills

> [!IMPORTANT]
> `vertex-ai-api-dev` 技能已迁移至 [skills/cloud/gemini-api](https://github.com/google/skills/tree/main/skills/cloud/gemini-api)。

| Skill | 说明 |
| :--- | :--- |
| [`gemini-api-dev`](skills/gemini-api-dev) | 用于使用 [Gemini API](https://aistudio.google.com/docs/interactions-overview)（Interactions API 和 Decisions API）构建应用的技能。涵盖文本生成、多轮对话、流式输出、函数调用、结构化输出、校准决策（`gemini-decision-2`）、图像生成与编辑（`gemini-nano-banana-3` / Nano Banana 3）、音乐生成与编辑（`lyria-4`）、音频转录（`gemini-transcribe-1`）、语音生成（TTS）、Voice Design、Voice Replication、托管 Agent、Deep Research、已弃用模型防护机制，以及 Python 和 TypeScript SDK。 |
| [`gemini-api-cli`](skills/gemini-api-cli) | 用于通过 [`gemini-api`](https://github.com/google-gemini/gemini-api-cli) 在 Shell 中调用 Gemini API 的技能。涵盖文本与媒体生成（`image`、`tts`、`music`、`video`）、文件与 YouTube 分析、转录、Deep Research、Antigravity 沙箱，以及 `--jq` / `--body` 脚本编写。 |
| [`gemini-embeddings-rag`](skills/gemini-embeddings-rag) | 用于基于 Gemini Embeddings 和 File Search 构建 RAG 的技能。涵盖 `gemini-embedding-2`、`gemini-embedding-001`、检索设计、向量存储、File Search 存储、元数据过滤以及引用标注。 |
| [`gemini-live-api-dev`](skills/gemini-live-api-dev) | 用于基于 **Gemini Live 1**（`gemini-live-1`）、**Gemini Live Duplex 1**（`gemini-live-duplex-1`）和 **Live Interactions API**（基于 `v1beta` 的 WebRTC 和 WebSocket），以及 `BidiGenerateContent`（`gemini-live-1`、用于免费层级/历史预置的 `gemini-4-live`、`gemini-4-live-translate` 和 `gemini-transcribe-live-1`）构建实时双向音视频流式应用的技能。涵盖交互作用域的临时认证令牌、默认音色 `Fola`、语音活动检测（VAD）、后台推理、异步工具、断线重连、实时翻译和实时转录。 |
| [`gemini-omni-flash-api`](skills/gemini-omni-flash-api) | 专注于 Gemini Omni 1.2 Flash（`gemini-omni-1.2-flash`）的生成式 AI 视频专用技能，使用 Interactions API 实现视频编辑、图像与视频参考生成、首尾帧过渡以及视频续写（每轮 3s–10s，总计最长 30s）。 |
| [`genie-4-live-world`](skills/genie-4-live-world) | 用于通过 Live Interactions API（基于 WebRTC 和 WebSocket 的 `interactions.connect`）结合 Genie 4（`models/genie-4`）构建实时交互式 3D/视频世界生成与仿真应用的技能，涵盖临时认证令牌、`world_setup`、键盘 `user_action` 控制以及会话中途提示词引导。 |

## 安装

你可以在常用的 AI 编程助手和包管理器中安装这些 Skills：

### 使用 [Vercel skills CLI](https://skills.sh)

```sh
# Interactively browse and install skills.
npx skills add google-gemini/gemini-skills --list

# Install a specific skill (e.g., gemini-api-dev).
npx skills add google-gemini/gemini-skills --skill gemini-api-dev
```

### 使用 [Context7 skills CLI](https://context7.com)

```sh
# Interactively browse and install skills.
npx ctx7 skills install /google-gemini/gemini-skills

# Install a specific skill (e.g., gemini-api-dev).
npx ctx7 skills install /google-gemini/gemini-skills gemini-api-dev
```

### Antigravity

Gemini Skills 已内置于 Antigravity 中，你可以在 ⚙️ → Customizations → Build with Google Plugins 下找到它们。

或者通过 AGY CLI 安装：

```sh
# Install it directly
agy plugin install https://github.com/google-gemini/gemini-skills
```

### Claude Code

```sh
# Register the marketplace
/plugin marketplace add google-gemini/gemini-skills

# Install the plugin
/plugin install gemini-skills@gemini-skills
```

### Cursor

直接从 Cursor 插件目录安装，或通过编辑器命令安装：

```text
/add-plugin google-gemini/gemini-skills
```

### OpenAI Codex

```sh
# Add the marketplace source
codex plugin marketplace add https://github.com/google-gemini/gemini-skills

# Install the plugin
codex plugin add gemini-skills@gemini-skills
```

## 更多信息

你可以在[官方文档](https://aistudio.google.com/docs/coding-agents.md)中查看关于为编程助手配置 Gemini API MCP 与 Skills 的更多信息。

## 免责声明

本项目并非 Google 官方支持的产品，也不适用于 [Google 开源软件漏洞奖励计划（Google Open Source Software Vulnerability Rewards Program）](https://bughunters.google.com/open-source-security)。
