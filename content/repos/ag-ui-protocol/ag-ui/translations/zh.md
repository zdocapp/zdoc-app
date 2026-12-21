<div align="center">

<a href="https://docs.ag-ui.com"><img alt="AG-UI" src=".github/readme/wordmark.svg" width="320"></a>

### 连接任意智能体与任意应用的开放协议。

<a href="https://www.npmjs.com/package/@ag-ui/core"><img src="https://img.shields.io/npm/v/%40ag-ui%2Fcore?logo=npm&logoColor=white&label=npm&color=6963ff" alt="npm 版本"></a>
<a href="https://www.npmjs.com/package/@ag-ui/core"><img src="https://img.shields.io/npm/dw/%40ag-ui%2Fcore?logo=npm&logoColor=white&label=downloads&color=6963ff" alt="npm 每周下载量"></a>
<a href="https://pypi.org/project/ag-ui-protocol/"><img src="https://img.shields.io/pypi/v/ag-ui-protocol?logo=pypi&logoColor=white&label=pypi&color=6963ff" alt="PyPI 版本"></a>
<a href="https://discord.gg/Jd3FzfdJa8"><img src="https://img.shields.io/discord/1379082175625953370?logo=discord&logoColor=white&label=discord&color=6963ff" alt="Discord"></a>
<a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-6963ff" alt="许可证：MIT"></a>

**[文档](https://docs.ag-ui.com)** · **[示例](https://dojo.ag-ui.com)** · **[规范](https://docs.ag-ui.com/spec/1.0)** · **[Discord](https://discord.gg/Jd3FzfdJa8)**

<a href="https://docs.ag-ui.com/talk-to-us"><img alt="在生产环境中运行 AG-UI？联系团队" src=".github/readme/talk-to-the-team.svg" width="400"></a>

<a href="https://trendshift.io/repositories/27961?utm_source=repository-badge&utm_medium=badge&utm_campaign=badge-repository-27961"><img src="https://trendshift.io/api/badge/repositories/27961" alt="ag-ui-protocol%2Fag-ui | Trendshift" width="250" height="55"></a>

</div>

<br>

**AG-UI 是一个开放、轻量级、基于事件的协议，用于标准化 AI 智能体与面向用户应用之间的连接方式。**

智能体并不适合传统的请求/响应模型。它们会流式输出 token、在响应过程中调用工具、更新共享状态、暂停等待人工介入以及派生子智能体，而每个框架的实现方式各不相同。AG-UI 用单一的双向事件流取代了这些定制化的对接逻辑：智能体发出带类型的事件，无论智能体由哪个框架构建，任何客户端都可以渲染这些事件。同一个智能体可以驱动 Web 应用、移动应用、终端或 Slack。

<a href="https://docs.ag-ui.com"><img alt="AG-UI 连接任意智能体与任意应用：Web 应用、移动端、Slack 和 Teams 以及终端客户端通过 AG-UI 与使用 LangChain、CrewAI、Mastra、Google ADK、Microsoft Agent Framework、Pydantic AI 或任意框架构建的智能体进行双向连接，支持流式对话、生成式 UI、共享状态、人机协作、前端工具和子智能体；AG-UI 与用于工具的 MCP 和用于智能体的 A2A 协同工作。" src=".github/readme/overview.svg" width="880"></a>

> [!IMPORTANT]
> **AG-UI 1.0 正式发布。** 该协议现在拥有基于 JSON Schema 的稳定、冻结的[规范](https://docs.ag-ui.com/spec/1.0)，TypeScript、Python 和 .NET SDK 均由此生成。1.0 实现双向向后兼容：0.x 智能体可与 1.0 客户端协作，反之亦然。[变更内容 →](https://docs.ag-ui.com/spec/1.0/changelog) · [迁移指南 →](https://docs.ag-ui.com/migrating-to-1-0)

## 快速开始

**创建新应用。** CLI 会生成前端脚手架（基于 Next.js 的 [CopilotKit](https://github.com/CopilotKit/CopilotKit)，或终端客户端），并连接到你选择的智能体框架：

```bash
npx create-ag-ui-app@latest
```

然后按照终端打印的后续步骤操作。生成的模板会调用 OpenAI，因此在运行 `npm run dev` 之前请先设置你的密钥：

```bash
export OPENAI_API_KEY="sk-..."
```

<details>
<summary><b>或者直接使用协议：30 行代码实现智能体服务端与客户端</b></summary>
<br>

AG-UI 智能体就是任意一个接收 `RunAgentInput` 并以流式方式返回事件的 HTTP 端点。此示例无需任何 API 密钥。

**1. 智能体服务端（Python）。** 需要 Python 3.9+。

```bash
pip install ag-ui-protocol fastapi uvicorn
```

```python
# server.py
import uuid

from fastapi import FastAPI, Request
from fastapi.responses import StreamingResponse
from ag_ui.core import (
    PROTOCOL_VERSION,
    RunAgentInput,
    RunStartedEvent,
    RunFinishedEvent,
    TextMessageStartEvent,
    TextMessageContentEvent,
    TextMessageEndEvent,
)
from ag_ui.encoder import EventEncoder

app = FastAPI()

@app.post("/")
async def run_agent(input_data: RunAgentInput, request: Request):
    encoder = EventEncoder(accept=request.headers.get("accept"))

    async def events():
        yield encoder.encode(RunStartedEvent(
            thread_id=input_data.thread_id,
            run_id=input_data.run_id,
            protocol_version=PROTOCOL_VERSION,
        ))
        message_id = str(uuid.uuid4())
        yield encoder.encode(TextMessageStartEvent(message_id=message_id, role="assistant"))
        for chunk in ["Hello ", "from ", "AG-UI!"]:
            yield encoder.encode(TextMessageContentEvent(message_id=message_id, delta=chunk))
        yield encoder.encode(TextMessageEndEvent(message_id=message_id))
        yield encoder.encode(RunFinishedEvent(thread_id=input_data.thread_id, run_id=input_data.run_id))

    return StreamingResponse(events(), media_type=encoder.get_content_type())
```

```bash
uvicorn server:app --port 8000
```

**2. 客户端（TypeScript）。** 在第二个终端中打开一个新目录。需要 Node.js 20+。

```bash
npm init -y && npm pkg set type=module
npm install @ag-ui/client tsx
```

```ts
// client.ts
import { HttpAgent } from "@ag-ui/client";

const agent = new HttpAgent({ url: "http://localhost:8000/" });

agent.addMessage({ id: crypto.randomUUID(), role: "user", content: "Hi there!" });

await agent.runAgent({}, {
  onRunStartedEvent: ({ event }) => console.log(`run started (AG-UI ${event.protocolVersion})`),
  onTextMessageContentEvent: ({ event }) => { process.stdout.write(event.delta); },
  onRunFinishedEvent: () => console.log("\nrun finished"),
});
```

```bash
npx tsx client.ts
```

你应该会看到 `Hello from AG-UI!` 流式输出。将服务端替换为任何[受支持的框架](#integrations)，客户端代码无需任何修改。

</details>

## AG-UI 的定位

![展示 AG-UI 定位的示意图：用户在你的应用中操作，应用通过 AG-UI（智能体到用户）连接到智能体，同时智能体通过 MCP 访问工具和数据、通过 A2A 与其他智能体协作；单个智能体通常会同时使用这三种协议。](.github/readme/protocol-stack.svg)

AG-UI 是三个开放且互补的智能体协议之一。**MCP** 为智能体提供工具和上下文，**A2A** 让智能体能够与其他智能体协作，而 **AG-UI** 将智能体带到用户面前。单个智能体通常会同时使用这三种协议，并且 AG-UI 可以作为使用 MCP 或 A2A 的智能体的前端接入层。[了解更多 →](https://docs.ag-ui.com/agentic-protocols)

> [!NOTE]
> **AG-UI 还是 A2UI？** 两者可以协同工作。[A2UI](https://github.com/google/A2UI)、MCP Apps 和 Open-JSON-UI 是*生成式 UI 规范*：它们描述智能体想要展示什么 UI。AG-UI 是*运行时协议*，负责在智能体和应用之间传输这些载荷以及其他所有内容。[了解更多 →](https://docs.ag-ui.com/concepts/generative-ui-specs)

## 集成

AG-UI 已被 Google、Microsoft、Amazon 和 Oracle 采用，并内置于大多数智能体框架中。下方每个框架在 [Dojo](https://dojo.ag-ui.com) 中都有在线演示。

<table>
  <tr>
    <td align="center" valign="top" width="25%"><img src=".github/readme/logos/langchain.svg" width="40" height="40" alt="LangChain 徽标"><br><b>LangChain</b><br><sub><a href="https://docs.copilotkit.ai/langgraph/">文档</a> · <a href="https://dojo.ag-ui.com/langgraph-fastapi/feature/agentic_chat">演示</a></sub></td>
    <td align="center" valign="top" width="25%"><img src=".github/readme/logos/crewai.svg" width="40" height="40" alt="CrewAI 徽标"><br><b>CrewAI</b><br><sub><a href="https://docs.copilotkit.ai/crewai-flows">文档</a> · <a href="https://dojo.ag-ui.com/crewai/feature/agentic_chat">演示</a></sub></td>
    <td align="center" valign="top" width="25%"><img src=".github/readme/logos/microsoft-agent-framework.svg" width="40" height="40" alt="Microsoft Agent Framework 徽标"><br><b>Microsoft Agent Framework</b><br><sub><a href="https://docs.copilotkit.ai/microsoft-agent-framework">文档</a> · <a href="https://dojo.ag-ui.com/microsoft-agent-framework-python/feature/agentic_chat">演示</a></sub></td>
    <td align="center" valign="top" width="25%"><img src=".github/readme/logos/google-adk.svg" width="40" height="40" alt="Google ADK 徽标"><br><b>Google ADK</b><br><sub><a href="https://docs.copilotkit.ai/adk">文档</a> · <a href="https://dojo.ag-ui.com/adk-middleware/feature/agentic_chat">演示</a></sub></td>
  </tr>
  <tr>
    <td align="center" valign="top" width="25%"><img src=".github/readme/logos/aws-strands.svg" width="40" height="40" alt="AWS Strands Agents 徽标"><br><b>AWS Strands Agents</b><br><sub><a href="https://docs.copilotkit.ai/aws-strands">文档</a> · <a href="https://dojo.ag-ui.com/aws-strands/feature/agentic_chat">演示</a></sub></td>
    <td align="center" valign="top" width="25%"><img src=".github/readme/logos/mastra.svg" width="40" height="40" alt="Mastra 徽标"><br><b>Mastra</b><br><sub><a href="https://docs.copilotkit.ai/mastra/">文档</a> · <a href="https://dojo.ag-ui.com/mastra/feature/agentic_chat">演示</a></sub></td>
    <td align="center" valign="top" width="25%"><img src=".github/readme/logos/pydantic-ai.svg" width="40" height="40" alt="Pydantic AI 徽标"><br><b>Pydantic AI</b><br><sub><a href="https://docs.copilotkit.ai/pydantic-ai/">文档</a> · <a href="https://dojo.ag-ui.com/pydantic-ai/feature/agentic_chat">演示</a></sub></td>
    <td align="center" valign="top" width="25%"><img src=".github/readme/logos/llamaindex.svg" width="40" height="40" alt="LlamaIndex 徽标"><br><b>LlamaIndex</b><br><sub><a href="https://docs.copilotkit.ai/llamaindex/">文档</a> · <a href="https://dojo.ag-ui.com/llama-index/feature/agentic_chat">演示</a></sub></td>
  </tr>
  <tr>
    <td align="center" valign="top" width="25%"><img src=".github/readme/logos/agno.svg" width="40" height="40" alt="Agno 徽标"><br><b>Agno</b><br><sub><a href="https://docs.copilotkit.ai/agno/">文档</a> · <a href="https://dojo.ag-ui.com/agno/feature/agentic_chat">演示</a></sub></td>
    <td align="center" valign="top" width="25%"><img src=".github/readme/logos/ag2.svg" width="40" height="40" alt="AG2 徽标"><br><b>AG2</b><br><sub><a href="https://docs.copilotkit.ai/ag2/">文档</a> · <a href="https://dojo.ag-ui.com/ag2/feature/agentic_chat">演示</a></sub></td>
    <td align="center" valign="top" width="25%"><img src=".github/readme/logos/claude-agent-sdk.svg" width="40" height="40" alt="Claude Agent SDK 徽标"><br><b>Claude Agent SDK</b><br><sub><a href="integrations/claude-agent-sdk">文档</a> · <a href="https://dojo.ag-ui.com/claude-agent-sdk-python/feature/agentic_chat">演示</a></sub></td>
    <td align="center" valign="top" width="25%"><br><b><a href="https://docs.ag-ui.com/integrations">另外 11 个</a></b><br><sub>Antigravity、OpenAI Agents、watsonx、Spring AI 等详见<a href="#full-list-of-integrations">完整列表</a></sub></td>
  </tr>
</table>

**协议：** [A2A](https://docs.copilotkit.ai/a2a-protocol) · [MCP](middlewares/mcp-middleware) · [MCP Apps](https://docs.copilotkit.ai/generative-ui-specs/mcp-apps) · [A2UI](middlewares/a2ui-middleware)\
**客户端：** [CopilotKit](https://github.com/CopilotKit/CopilotKit)（React、Angular、Vue、React Native） · [Slack & Teams](https://github.com/CopilotKit/channels-sdk) · [Terminal](https://docs.ag-ui.com/quickstart/clients) · [OpenBot](https://open.bot/builders?utm_source=ag-ui-readme&utm_medium=referral&utm_campaign=openbot&utm_content=readme-clients)

没有看到你的框架？[构建集成 →](https://docs.ag-ui.com/quickstart/introduction)

### 完整集成列表

<details>
<summary><b>显示所有集成</b></summary>
<br>

- **合作伙伴：** [LangChain](https://docs.copilotkit.ai/langgraph/) · [CrewAI](https://docs.copilotkit.ai/crewai-flows)
- **原生内置：** [Microsoft Agent Framework](https://docs.copilotkit.ai/microsoft-agent-framework) · [Google ADK](https://docs.copilotkit.ai/adk)（[JS](https://docs.ag-ui.com/integrations/google-adk-js)） · [Google Antigravity](https://docs.copilotkit.ai/google-antigravity) · [AWS Strands Agents](https://docs.copilotkit.ai/aws-strands) · [Mastra](https://docs.copilotkit.ai/mastra/) · [Pydantic AI](https://docs.copilotkit.ai/pydantic-ai/) · [Agno](https://docs.copilotkit.ai/agno/) · [LlamaIndex](https://docs.copilotkit.ai/llamaindex/) · [AG2](https://docs.copilotkit.ai/ag2/)
- **更多框架：** [Claude Agent SDK](integrations/claude-agent-sdk) · [Claude Managed Agents](integrations/claude-managed-agents) · [IBM watsonx Orchestrate](integrations/watsonx) · [Langroid](integrations/langroid) · [Spring AI](integrations/community/spring-ai) · [Cloudflare Agents](integrations/community/cloudflare-agents) · [Omnara](https://docs.ag-ui.com/integrations/omnara) · [Genkit (Go)](integrations/community/genkit/go) · [OpenAI Agents](integrations/openai-agents)
- **规范：** [Oracle Agent Spec](https://go.copilotkit.ai/copilotkit-oracle-docs)
- **部署：** [Amazon Bedrock AgentCore](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/runtime-agui.html)

所有集成的源码位于 [`integrations/`](integrations) 和 [`middlewares/`](middlewares)，演示项目位于 [`apps/dojo`](apps/dojo)。

</details>

## SDK

| 语言 | 安装 | 参考 |
| --- | --- | --- |
| **TypeScript** | `npm install @ag-ui/client` | [文档](https://docs.ag-ui.com/sdk/js/core/overview) · [源码](sdks/typescript) |
| **Python** | `pip install ag-ui-protocol` | [文档](https://docs.ag-ui.com/sdk/python/core/overview) · [源码](sdks/python) |
| **.NET** | `dotnet add package AGUI.Client` | [文档](https://docs.ag-ui.com/sdk/dotnet/client/overview) · [源码](sdks/dotnet) |

**社区 SDK：** [Kotlin](sdks/community/kotlin) · [Go](sdks/community/go) · [Java](sdks/community/java) · [Dart](sdks/community/dart) · [Rust](sdks/community/rust) · [Ruby](sdks/community/ruby) · [C++](sdks/community/c++) · [Swift](sdks/community/swift)

## 功能特性：你可以构建什么

每个构建模块都对应规范中的事件，并且在 [AG-UI Dojo](https://dojo.ag-ui.com) 中都有在线演示。

| 构建模块 | 功能说明 | 体验 |
| --- | --- | --- |
| **流式对话** | 跨多轮会话的逐 token 消息传输，支持取消和恢复 | [演示](https://dojo.ag-ui.com/langgraph-fastapi/feature/agentic_chat) |
| **生成式 UI** | 智能体渲染带类型的组件，或通过 [A2UI](https://github.com/google/A2UI) 和 MCP Apps 渲染声明式 UI | [演示](https://dojo.ag-ui.com/langgraph-fastapi/feature/tool_based_generative_ui) |
| **共享状态** | 智能体与应用均可读写的类型化存储，通过快照和 JSON Patch 增量同步 | [演示](https://dojo.ag-ui.com/langgraph-fastapi/feature/shared_state) |
| **前端工具** | 智能体调用在应用中运行的工具并获取返回结果 | [演示](https://dojo.ag-ui.com/langgraph-fastapi/feature/human_in_the_loop) |
| **人机协作** | 运行以 `interrupt` 结果结束；用户批准、编辑或拒绝后，下一次运行继续恢复 | [演示](https://dojo.ag-ui.com/mastra/feature/interrupt) |
| **推理过程** | 实时展示智能体的推理过程，包括加密推理数据的往返传输 | [演示](https://dojo.ag-ui.com/langgraph-fastapi/feature/agentic_chat_reasoning) |
| **子智能体** | 嵌套委派，每个事件都归属于产生它的子智能体运行 | [演示](https://dojo.ag-ui.com/langgraph-fastapi/feature/deepagents_subagents) |
| **多模态** | 在用户输入和工具结果中支持图像、音频、视频和文档 | [演示](https://dojo.ag-ui.com/langgraph-fastapi/feature/agentic_chat_multimodal) |

工具输出流式传输、后端工具渲染、活动进度、token 用量和自定义事件详见[文档](https://docs.ag-ui.com/concepts/events)。以下是 Dojo 的快速导览：

https://github.com/user-attachments/assets/c298eea8-3f39-4a94-b968-7712429b0c49

## 工作原理

![AG-UI 工作原理示意图：你的应用（CopilotKit、React、移动端、终端、Slack 或任意客户端）向智能体（LangChain、CrewAI、Mastra、Google ADK、Pydantic AI 或任意框架）发送包含消息、工具、状态和上下文的单个 RunAgentInput，智能体通过任意传输方式（如 SSE、WebSockets 或 HTTP 二进制 Protobuf）流式返回带类型的 AG-UI 事件，涵盖生命周期、文本消息、工具调用、状态、推理、活动、子智能体以及自定义和原始数据。](.github/readme/how-it-works.svg)

你的应用通过向智能体发送单个 `RunAgentInput`（包含对话记录、前端提供的工具、共享状态和上下文）来启动一次运行。智能体以来自八大类事件族的带类型事件流作为响应：运行生命周期、文本消息、工具调用、状态、推理、活动、子智能体以及自定义事件（[完整列表](#event-reference)）。只有运行生命周期事件是必需的，因此最简智能体只需发出少量事件即可工作，并可在此基础上逐步扩展。

AG-UI 与传输层无关。规范定义了 [HTTP + SSE](https://docs.ag-ui.com/spec/1.0/basic/transports/http-sse) 和二进制 [HTTP + Protobuf](https://docs.ag-ui.com/spec/1.0/basic/transports/http-protobuf) 绑定，中间件也可以适配来自任意来源的事件。阅读[架构概览](https://docs.ag-ui.com/concepts/architecture)以了解全貌。

## 事件参考

AG-UI 1.0 定义了八大类事件族中的 31 种事件类型。有关每个字段的详情，请参阅[规范](https://docs.ag-ui.com/spec/1.0/events)。

| 事件族 | 事件 |
| --- | --- |
| [运行与步骤](https://docs.ag-ui.com/spec/1.0/events/lifecycle) | `RUN_STARTED` `RUN_FINISHED` `RUN_ERROR` `STEP_STARTED` `STEP_FINISHED` |
| [文本消息](https://docs.ag-ui.com/spec/1.0/events/text-messages) | `TEXT_MESSAGE_START` `TEXT_MESSAGE_CONTENT` `TEXT_MESSAGE_END` `TEXT_MESSAGE_CHUNK` |
| [工具调用](https://docs.ag-ui.com/spec/1.0/events/tool-calls) | `TOOL_CALL_START` `TOOL_CALL_ARGS` `TOOL_CALL_END` `TOOL_CALL_RESULT` `TOOL_CALL_CHUNK` |
| [状态](https://docs.ag-ui.com/spec/1.0/events/state) | `STATE_SNAPSHOT` `STATE_DELTA` (JSON Patch) `MESSAGES_SNAPSHOT` |
| [推理](https://docs.ag-ui.com/spec/1.0/events/reasoning) | `REASONING_START` `REASONING_MESSAGE_*` `REASONING_ENCRYPTED_VALUE` `REASONING_END` |
| [活动](https://docs.ag-ui.com/spec/1.0/events/activity) | `ACTIVITY_SNAPSHOT` `ACTIVITY_DELTA` |
| [子智能体](https://docs.ag-ui.com/spec/1.0/events/subagents) | `SUBAGENT_STARTED` `SUBAGENT_FINISHED` `SUBAGENT_ERROR` |
| [透传](https://docs.ag-ui.com/spec/1.0/events/passthrough) | `RAW` `CUSTOM` |

## 社区

- **问题与想法：** [Discord](https://discord.gg/Jd3FzfdJa8) 和 [GitHub Discussions](https://github.com/ag-ui-protocol/ag-ui/discussions)
- **Bug 反馈：** [GitHub Issues](https://github.com/ag-ui-protocol/ag-ui/issues)
- **未来规划：** [路线图](https://github.com/orgs/ag-ui-protocol/projects/1)和[草案规范](https://docs.ag-ui.com/spec/draft)

## 贡献

欢迎各种形式的贡献：新集成、SDK、文档和修复。请先阅读 [CONTRIBUTING.md](CONTRIBUTING.md)，并使用 [server starter](integrations/server-starter) 和 [middleware starter](middlewares/middleware-starter) 作为新集成的模板。安全问题请按照 [SECURITY.md](SECURITY.md) 中的说明报告。

AG-UI 由 [CopilotKit](https://copilotkit.ai) 创建，并与社区一起开放开发。

## 许可证

AG-UI 基于 [MIT License](LICENSE) 开源。
