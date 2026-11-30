<p align="center">
    <picture>
        <source media="(prefers-color-scheme: dark)" srcset="assets/hero/wordmark-dark.svg">
        <img alt="DeepEval." src="assets/hero/wordmark-light.svg" width="520">
    </picture>
</p>

<p align="center">
    <h1 align="center">LLM 评估框架</h1>
</p>

<p align="center">
<a href="https://trendshift.io/repositories/5917" target="_blank"><img src="https://trendshift.io/api/badge/repositories/5917" alt="confident-ai%2Fdeepeval | Trendshift" style="width: 250px; height: 55px;" width="250" height="55"/></a>
</p>

<p align="center">
    <a href="https://discord.gg/3SEyvpgu2f">
        <img alt="discord-invite" src="https://dcbadge.limes.pink/api/server/3SEyvpgu2f?style=flat">
    </a>
    <a href="https://www.reddit.com/r/deepeval/">
        <img alt="reddit-community" src="https://img.shields.io/badge/Reddit-r%2Fdeepeval-FF4500?logo=reddit&logoColor=white">
    </a>
</p>

<h4 align="center">
    <p>
        <a href="https://deepeval.com/docs/getting-started?utm_source=GitHub">文档</a> |
        <a href="#-metrics-and-features">指标与功能</a> |
        <a href="#-quickstart">快速开始</a> |
        <a href="#-integrations">集成</a> |
        <a href="https://www.confident-ai.com?utm_source=deepeval&utm_medium=github&utm_content=header_nav&ref_page=github/readme">Confident AI</a>
    <p>
</h4>

<p align="center">
    <a href="https://github.com/confident-ai/deepeval/releases">
        <img alt="GitHub release" src="https://img.shields.io/github/release/confident-ai/deepeval.svg?color=violet">
    </a>
    <a href="https://colab.research.google.com/drive/1PPxYEBa6eu__LquGoFFJZkhYgWVYE6kh?usp=sharing">
        <img alt="在 Colab 中体验快速开始" src="https://colab.research.google.com/assets/colab-badge.svg">
    </a>
    <a href="https://github.com/confident-ai/deepeval/blob/master/LICENSE.md">
        <img alt="License" src="https://img.shields.io/github/license/confident-ai/deepeval.svg?color=yellow">
    </a>
    <a href="https://x.com/deepeval">
        <img alt="Twitter Follow" src="https://img.shields.io/twitter/follow/deepeval?style=social&logo=x">
    </a>
</p>

<p align="center">
    <!-- Keep these links. Translations will automatically update with the README. -->
    <a href="https://www.readme-i18n.com/confident-ai/deepeval?lang=de">Deutsch</a> | 
    <a href="https://www.readme-i18n.com/confident-ai/deepeval?lang=es">Español</a> | 
    <a href="https://www.readme-i18n.com/confident-ai/deepeval?lang=fr">français</a> | 
    <a href="https://www.readme-i18n.com/confident-ai/deepeval?lang=ja">日本語</a> | 
    <a href="https://www.readme-i18n.com/confident-ai/deepeval?lang=ko">한국어</a> | 
    <a href="https://www.readme-i18n.com/confident-ai/deepeval?lang=pt">Português</a> | 
    <a href="https://www.readme-i18n.com/confident-ai/deepeval?lang=ru">Русский</a> | 
    <a href="https://www.readme-i18n.com/confident-ai/deepeval?lang=zh">中文</a>
</p>

**DeepEval** 是一个简单易用的开源 LLM 评估框架，用于评估大语言模型系统。它类似于 Pytest，但专门针对 LLM 应用的单元测试而设计。DeepEval 融合了最新研究成果，通过 G-Eval、Task Completion、Answer Relevancy、Hallucination 等指标运行评估，这些指标使用 LLM-as-a-judge 以及其他**在本地机器上运行**的 NLP 模型。

无论你正在构建 AI Agent、语音 Agent、多轮聊天机器人、RAG 流水线，还是任何基于 LangChain 或 OpenAI 实现的应用，DeepEval 都能全面覆盖。借助它，你可以轻松评估：

- 作为黑盒的**端到端 LLM 应用**
- 涵盖每次决策和行动的**完整 AI Agent 轨迹**
- **AI Agent 的各个独立步骤**，例如 LLM 调用、工具使用、检索（retrieval）和子 Agent 交接

利用这些评估来确定最佳的模型、提示词和架构，从而提升 AI 质量、防止提示词漂移（prompt drifting），甚至充满信心地从 OpenAI 迁移到 Claude。

> Jev 现已在 DeepEval 中可用，支持现有指标以及最新的 [JevEval。](https://deepeval.com/docs/metrics-jev-eval)

> [!IMPORTANT]
> 如果你已上线生产环境，[Confident AI](https://www.confident-ai.com?utm_source=deepeval&utm_medium=github&utm_content=signup_callout&ref_page=github/readme) 会在任何人编写评估之前发现失败的 trace，将其聚类为失败模式，并转化为你的下一个评估用例。
>
> ![演示 GIF](assets/demo.gif)

<br />

# 🔥 指标与功能

- 📐 丰富多样、开箱即用的 LLM 评估指标（均附带解释），由你选择的**任意** LLM、统计方法或**在本地机器上运行**的 NLP 模型驱动，覆盖所有使用场景：

  - **自定义通用指标：**

    - [JevEval](https://deepeval.com/docs/metrics-jev-eval) — 由 Jev 评分的自定义指标，Jev 是一个 System One 模型，使用经过校准的概率而非生成文本来回答你的问题
    - [G-Eval](https://deepeval.com/docs/metrics-llm-evals) — 基于研究的 LLM-as-a-judge 指标，能够以接近人类的准确度按任意自定义标准进行评估
    - [DAG](https://deepeval.com/docs/metrics-dag) — DeepEval 基于图的确定性 LLM-as-a-judge 指标构建器

  - <details>
    <summary><b>AI Agent 指标</b></summary>

    - [Task Completion](https://deepeval.com/docs/metrics-task-completion) — 评估 AI Agent 是否完成了目标
    - [Tool Correctness](https://deepeval.com/docs/metrics-tool-correctness) — 检查是否使用正确的参数调用了正确的工具
    - [Goal Accuracy](https://deepeval.com/docs/metrics-goal-accuracy) — 衡量 Agent 实现预期目标的准确程度
    - [Step Efficiency](https://deepeval.com/docs/metrics-step-efficiency) — 评估 Agent 是否采取了不必要的步骤
    - [Plan Adherence](https://deepeval.com/docs/metrics-plan-adherence) — 检查 Agent 是否遵循了预期计划
    - [Plan Quality](https://deepeval.com/docs/metrics-plan-quality) — 评估 Agent 计划的质量
    - [Tool Use](https://deepeval.com/docs/metrics-tool-use) — 衡量工具使用的质量
    - [Argument Correctness](https://deepeval.com/docs/metrics-argument-correctness) — 验证工具调用参数

    </details>

  - <details>
    <summary><b>语音 Agent 指标</b></summary>

    - [Agent Responsiveness](https://deepeval.com/docs/metrics-agent-responsiveness) — 检查语音 Agent 在被呼叫时是否作出响应
    - [Turn-Taking Naturalness](https://deepeval.com/docs/metrics-turn-taking-naturalness) — 衡量通话过程中的响应延迟和插话打断情况
    - [Voice Naturalness](https://deepeval.com/docs/metrics-voice-naturalness) — 评估语音 Agent 的声音自然度
    - [Transcription Accuracy](https://deepeval.com/docs/metrics-transcription-accuracy) — 检查语音 Agent 的语音转文字是否准确听清了来电者的话
    - [Audio Glitch](https://deepeval.com/docs/metrics-audio-glitch) — 检测语音 Agent 语音中的音频伪影或杂音

    </details>

  - <details>
    <summary><b>多轮对话指标</b></summary>

    - [Knowledge Retention](https://deepeval.com/docs/metrics-knowledge-retention) — 评估聊天机器人在整个对话中是否记住了事实信息
    - [Conversation Completeness](https://deepeval.com/docs/metrics-conversation-completeness) — 衡量聊天机器人在整个对话中是否满足了用户需求
    - [Turn Relevancy](https://deepeval.com/docs/metrics-turn-relevancy) — 评估聊天机器人在整个对话中是否持续生成相关回复
    - [Turn Faithfulness](https://deepeval.com/docs/metrics-turn-faithfulness) — 检查跨轮次对话中聊天机器人的回复是否以检索上下文为事实依据
    - [Role Adherence](https://deepeval.com/docs/metrics-role-adherence) — 评估聊天机器人在整个对话中是否恪守其分配的角色

    </details>

  - <details>
    <summary><b>RAG 指标</b></summary>

    - [Answer Relevancy](https://deepeval.com/docs/metrics-answer-relevancy) — 衡量输出与输入的相关程度
    - [Faithfulness](https://deepeval.com/docs/metrics-faithfulness) — 评估 RAG 流水线的输出是否与检索上下文在事实上保持一致
    - [Contextual Recall](https://deepeval.com/docs/metrics-contextual-recall) — 衡量 RAG 流水线的检索上下文与预期输出的匹配程度
    - [Contextual Precision](https://deepeval.com/docs/metrics-contextual-precision) — 评估 RAG 流水线检索上下文中的相关节点是否排名更高
    - [Contextual Relevancy](https://deepeval.com/docs/metrics-contextual-relevancy) — 衡量 RAG 流水线检索上下文与输入的整体相关性
    - [RAGAS](https://deepeval.com/docs/metrics-ragas) — Answer Relevancy、Faithfulness、Contextual Precision 和 Contextual Recall 的平均值

    </details>

  - <details>
    <summary><b>MCP 指标</b></summary>

    - [MCP Task Completion](https://deepeval.com/docs/metrics-mcp-task-completion) — 评估基于 MCP 的 Agent 完成任务的效率
    - [MCP Use](https://deepeval.com/docs/metrics-mcp-use) — 衡量 Agent 使用可用 MCP 服务器的效率
    - [Multi-Turn MCP Use](https://deepeval.com/docs/metrics-multi-turn-mcp-use) — 评估跨对话轮次的 MCP 服务器使用情况

    </details>

  - <details>
    <summary><b>多模态指标</b></summary>

    - [Text to Image](https://deepeval.com/docs/multimodal-metrics-text-to-image) — 基于语义一致性和感知质量评估图像生成质量
    - [Image Editing](https://deepeval.com/docs/multimodal-metrics-image-editing) — 基于语义一致性和感知质量评估图像编辑质量
    - [Image Coherence](https://deepeval.com/docs/multimodal-metrics-image-coherence) — 衡量图像与配套文本的契合程度
    - [Image Helpfulness](https://deepeval.com/docs/multimodal-metrics-image-helpfulness) — 评估图像在多大程度上有助于用户理解文本
    - [Image Reference](https://deepeval.com/docs/multimodal-metrics-image-reference) — 评估配套文本对图像的引用或解释准确度

    </details>

  - <details>
    <summary><b>其他指标</b></summary>

    - [Hallucination](https://deepeval.com/docs/metrics-hallucination) — 检查 LLM 是否根据提供的上下文生成了事实准确的信息
    - [Summarization](https://deepeval.com/docs/metrics-summarization) — 评估摘要是否事实准确且包含必要细节
    - [Bias](https://deepeval.com/docs/metrics-bias) — 检测 LLM 输出中的性别、种族或政治偏见
    - [Toxicity](https://deepeval.com/docs/metrics-toxicity) — 评估 LLM 输出中的有害性（Toxicity）
    - [JSON Correctness](https://deepeval.com/docs/metrics-json-correctness) — 检查输出是否符合预期的 JSON Schema
    - [Prompt Alignment](https://deepeval.com/docs/metrics-prompt-alignment) — 衡量输出是否遵循提示词模板中的指令

    </details>

- 🎯 同时支持端到端和组件级 LLM 评估。
- 🧩 构建自动集成到 DeepEval 生态系统中的自定义指标。
- 🔮 生成单轮与多轮合成数据集，并针对你的语音 Agent 模拟实时语音通话。
- 🔗 无缝集成到**任意** CI/CD 环境中。
- 🧬 基于评估结果自动优化提示词。
- 🏆 只需[不到 10 行代码](https://deepeval.com/docs/benchmarks-introduction?utm_source=GitHub)，即可在 MMLU、HellaSwag、DROP、BIG-Bench Hard、TruthfulQA、HumanEval、GSM8K 等热门基准测试上轻松评测**任意** LLM。

<br />

# 🔌 集成

DeepEval 可接入任何 LLM 框架——OpenAI Agents、LangChain、CrewAI 等——以及 Vapi、ElevenLabs、LiveKit 和 Pipecat 等语音技术栈。上线后，相同的 trace 可直接发送至 **Confident AI**，对每一条生产环境 trace 运行评估。

## 框架

- [LangChain](https://www.deepeval.com/integrations/frameworks/langchain?utm_source=GitHub) — 使用回调处理器评估 LangChain 应用
- [LangGraph](https://www.deepeval.com/integrations/frameworks/langgraph?utm_source=GitHub) — 使用回调处理器评估 LangGraph Agent
- [Pydantic AI](https://www.deepeval.com/integrations/frameworks/pydanticai?utm_source=GitHub) — 使用类型安全校验评估 Pydantic AI Agent
- [CrewAI](https://www.deepeval.com/integrations/frameworks/crewai?utm_source=GitHub) — 评估 CrewAI 多 Agent 系统
- [Anthropic](https://www.deepeval.com/integrations/frameworks/anthropic?utm_source=GitHub) — 通过客户端包装器评估并追踪 Claude 应用
- [AWS AgentCore](https://www.deepeval.com/integrations/frameworks/agentcore?utm_source=GitHub) — 评估部署在 Amazon AgentCore 上的 Agent
- [Google ADK](https://www.deepeval.com/integrations/frameworks/google-adk?utm_source=GitHub) — 评估 Google ADK Agent 和多 Agent 工作流
- [AI SDK](https://www.deepeval.com/integrations/frameworks/ai-sdk?utm_source=GitHub) — 评估 AI SDK 生成结果与工具循环轨迹
- [Mastra](https://www.deepeval.com/integrations/frameworks/mastra?utm_source=GitHub) — 通过原生追踪评估 Mastra Agent 和工作流
- [OpenAI](https://www.deepeval.com/integrations/frameworks/openai?utm_source=GitHub) — 通过客户端包装器评估并追踪 OpenAI 应用
- [OpenAI Agents](https://www.deepeval.com/integrations/frameworks/openai-agents?utm_source=GitHub) — 在不到一分钟内端到端评估 OpenAI Agents
- [LlamaIndex](https://www.deepeval.com/integrations/frameworks/llamaindex?utm_source=GitHub) — 评估基于 LlamaIndex 构建的 AI Agent 和 RAG 应用

## 语音 Agent 连接器

- [Vapi](https://www.deepeval.com/integrations/voice-agent-connectors/vapi?utm_source=GitHub) — 通过 WebSocket 传输模拟向 Vapi 助手发起通话
- [ElevenLabs](https://www.deepeval.com/integrations/voice-agent-connectors/elevenlabs?utm_source=GitHub) — 模拟向 ElevenLabs 对话式 Agent 发起通话
- [LiveKit](https://www.deepeval.com/integrations/voice-agent-connectors/livekit?utm_source=GitHub) — 加入你的 Agent 的 LiveKit 房间并通过 WebRTC 交换音频
- [Pipecat](https://www.deepeval.com/integrations/voice-agent-connectors/pipecat?utm_source=GitHub) — 通过 WebSocket 传输连接到你的 Pipecat 流水线

## ☁️ 平台 + 生态

[Confident AI](https://www.confident-ai.com?utm_source=deepeval&utm_medium=github&utm_content=platform_section&ref_page=github/readme) 是面向生产环境应用的 AI 监控平台。DeepEval 在上线前测试你已知需要测试的内容；Confident AI 则帮你发现未曾预料的问题，且与模型和框架无关。

- 在任何人编写评估之前主动发现失败 trace，按失败模式聚类，并跨 trace 分析用户情绪和行为。
- 失败 trace 会自动路由给合适的标注人员并转化为黄金数据集（goldens），让生产环境问题成为你的下一条评估用例。
- 为企业团队提供一体化的 AI 质量体系：评估、监控、人工标注、语音原生可观测性，以及作为发布门禁的治理机制。
- 更喜欢留在编辑器中？通过 Confident AI 的 [MCP 服务器](https://github.com/confident-ai/confident-mcp-server)，直接在 Claude Code 或 Cursor 中检查失败 trace 并拉取由此构建的数据集。

<p align="center">
  <img src="assets/confident-mcp-architecture.png" alt="Confident AI MCP 架构" width="500">
</p>

<br />

# 🤖 Vibe-Coder 快速开始

想让你的编程 Agent 自动为你添加评估并修复失败项？安装 DeepEval 技能，将其指向你的 AI Agent、语音 Agent、多轮聊天机器人、RAG 流水线或其他任何 LLM 应用，让它生成数据集、编写评估套件、运行 `deepeval test run` 并针对未通过的指标持续迭代。

[从 5 分钟 vibe-coder 指南开始](https://deepeval.com/docs/vibe-coder-quickstart?utm_source=GitHub)。

<br />

# 🚀 开发者快速开始

假设你的 LLM 应用是一个客户支持 AI Agent，下面介绍 DeepEval 如何帮助你测试所构建的系统。

## 安装

DeepEval 支持 **Python>=3.10+**。

```
pip install -U deepeval
```

## 创建账号（强烈推荐）

使用 `deepeval` 平台可在云端生成可分享的测试报告。它是免费的，无需额外配置代码，我们强烈建议你试一试。

要登录，请运行：

```
deepeval login
```

按照 CLI 中的提示创建账号，复制你的 API Key 并粘贴到 CLI 中。所有测试用例都会自动记录（有关数据隐私的更多信息请见[此处](https://deepeval.com/docs/data-privacy?utm_source=GitHub)）。

## 编写你的第一个测试用例

创建一个测试文件：

```bash
touch test_ai_agent.py
```

打开 `test_ai_agent.py`，编写你的第一个测试用例，使用 DeepEval 运行**端到端**评估（将你的 LLM 应用视为黑盒）：

```python
import pytest
from deepeval import assert_test
from deepeval.metrics import GEval
from deepeval.test_case import LLMTestCase, SingleTurnParams

def test_case():
    correctness_metric = GEval(
        name="Correctness",
        criteria="Determine if the 'actual output' is correct based on the 'expected output'.",
        evaluation_params=[SingleTurnParams.ACTUAL_OUTPUT, SingleTurnParams.EXPECTED_OUTPUT],
        threshold=0.5
    )
    test_case = LLMTestCase(
        input="What if these shoes don't fit?",
        # Replace this with the actual output from your LLM application
        actual_output="You have 30 days to get a full refund at no extra cost.",
        expected_output="We offer a 30-day full refund at no extra costs.",
    )
    assert_test(test_case, [correctness_metric])
```

将你的 `OPENAI_API_KEY` 设置为环境变量（你也可以使用自己的自定义模型进行评估，详情请访问[文档的这一部分](https://deepeval.com/docs/metrics-introduction#using-a-custom-llm?utm_source=GitHub)）：

```
export OPENAI_API_KEY="..."
```

最后，在 CLI 中运行 `test_ai_agent.py`：

```
deepeval test run test_ai_agent.py
```

**恭喜！你的测试用例应该已经通过 ✅** 让我们来拆解一下刚才发生了什么。

- 变量 `input` 模拟用户输入，`actual_output` 则代表你的应用根据该输入应当生成的结果占位符。
- 变量 `expected_output` 表示给定 `input` 的理想答案，而 [`GEval`](https://deepeval.com/docs/metrics-llm-evals) 是 `deepeval` 提供的基于研究的指标，可让你以接近人类的准确度按任意自定义标准评估 LLM 输出。
- 在此示例中，指标的 `criteria` 是根据提供的 `expected_output` 判断 `actual_output` 的正确性。
- 所有指标得分范围为 0 到 1，最终由 `threshold=0.5` 决定你的测试是否通过。

阅读[我们的文档](https://deepeval.com/docs/getting-started?utm_source=GitHub)了解更多信息！

<br />

## 具备完整可追踪性的评估

无论你是手动插桩，还是通过 DeepEval 的框架集成之一，都可以使用 `evals_iterator()` 让同一数据集流经你的应用。由于追踪会捕获模型决策、工具调用和中间步骤的有序序列，你可以针对 AI Agent 走过的完整路径运行[基于轨迹的评估](https://deepeval.com/docs/evaluation-trajectory-based-llm-evals?utm_source=GitHub)。

以下是手动插桩的示例：

```python
from deepeval.tracing import observe, update_current_span
from deepeval.test_case import LLMTestCase
from deepeval.metrics import TaskCompletionMetric

@observe()
def inner_component(input: str):
    output = "result"
    update_current_span(test_case=LLMTestCase(input=input, actual_output=output))
    return output

@observe()
def app(input: str):
    return inner_component(input)

# This metric evaluates the complete trajectory captured for this run.
for golden in dataset.evals_iterator(metrics=[TaskCompletionMetric()]):
    app(golden.input)
```

<details>
<summary><b>OpenAI</b></summary>

```python
from deepeval.openai import OpenAI
from deepeval.tracing import trace
from deepeval.metrics import TaskCompletionMetric

client = OpenAI()

# This metric evaluates the complete trajectory captured for this run.
for golden in dataset.evals_iterator():
    with trace(metrics=[TaskCompletionMetric()]):
        client.chat.completions.create(
            model="gpt-4o",
            messages=[{"role": "user", "content": golden.input}],
        )
```

</details>

<details>
<summary><b>OpenAI Agents</b></summary>

```python
from agents import Runner
from deepeval.metrics import TaskCompletionMetric

# This metric evaluates the complete trajectory captured for this run.
for golden in dataset.evals_iterator(metrics=[TaskCompletionMetric()]):
    Runner.run_sync(agent, golden.input)
```

</details>

<details>
<summary><b>AI SDK (TypeScript)</b></summary>

```typescript
import { generateText } from "ai";
import { configureAiSdkTracing } from "deepeval/integrations/ai-sdk";
import { TaskCompletionMetric } from "deepeval/metrics";

const tracer = configureAiSdkTracing({ name: "my-agent" });

const ask = (input: string) =>
  generateText({
    model,
    prompt: input,
    experimental_telemetry: { isEnabled: true, tracer },
  });

// This metric evaluates the complete trajectory captured for this run.
for await (const golden of dataset.evalsIterator({
  metrics: [new TaskCompletionMetric()],
})) {
  await ask(golden.input);
}
```

</details>

<details>
<summary><b>Mastra (TypeScript)</b></summary>

```typescript
import { Mastra } from "@mastra/core/mastra";
import { Observability } from "@mastra/observability";
import { DeepEvalExporter } from "deepeval/integrations/mastra";
import { TaskCompletionMetric } from "deepeval/metrics";

const mastra = new Mastra({
  agents: { agent },
  observability: new Observability({
    configs: {
      deepeval: { exporters: [new DeepEvalExporter()] },
    },
  }),
});

// This metric evaluates the complete trajectory captured for this run.
for await (const golden of dataset.evalsIterator({
  metrics: [new TaskCompletionMetric()],
})) {
  await mastra.getAgent("agent").generate(golden.input);
}
```

</details>

<details>
<summary><b>Anthropic</b></summary>

```python
from deepeval.anthropic import Anthropic
from deepeval.tracing import trace
from deepeval.metrics import TaskCompletionMetric

client = Anthropic()

# This metric evaluates the complete trajectory captured for this run.
for golden in dataset.evals_iterator():
    with trace(metrics=[TaskCompletionMetric()]):
        client.messages.create(
            model="claude-sonnet-4-5",
            max_tokens=1024,
            messages=[{"role": "user", "content": golden.input}],
        )
```

</details>

<details>
<summary><b>LangChain</b></summary>

```python
from deepeval.integrations.langchain import CallbackHandler
from deepeval.metrics import TaskCompletionMetric

# This metric evaluates the complete trajectory captured for this run.
for golden in dataset.evals_iterator():
    llm.invoke(
        golden.input,
        config={"callbacks": [CallbackHandler(metrics=[TaskCompletionMetric()])]},
    )
```

</details>

<details>
<summary><b>LangGraph</b></summary>

```python
from deepeval.integrations.langchain import CallbackHandler
from deepeval.metrics import TaskCompletionMetric

# This metric evaluates the complete trajectory captured for this run.
for golden in dataset.evals_iterator():
    agent.invoke(
        {"messages": [{"role": "user", "content": golden.input}]},
        config={"callbacks": [CallbackHandler(metrics=[TaskCompletionMetric()])]},
    )
```

</details>

<details>
<summary><b>Pydantic AI</b></summary>

```python
from deepeval.metrics import TaskCompletionMetric

# This metric evaluates the complete trajectory captured for this run.
for golden in dataset.evals_iterator(metrics=[TaskCompletionMetric()]):
    agent.run_sync(golden.input)
```

</details>

<details>
<summary><b>CrewAI</b></summary>

```python
from deepeval.integrations.crewai import instrument_crewai
from deepeval.metrics import TaskCompletionMetric

instrument_crewai()

# This metric evaluates the complete trajectory captured for this run.
for golden in dataset.evals_iterator(metrics=[TaskCompletionMetric()]):
    crew.kickoff({"input": golden.input})
```

</details>

<details>
<summary><b>AWS AgentCore</b></summary>

```python
from deepeval.integrations.agentcore import instrument_agentcore
from deepeval.metrics import TaskCompletionMetric

instrument_agentcore()

# This metric evaluates the complete trajectory captured for this run.
for golden in dataset.evals_iterator(metrics=[TaskCompletionMetric()]):
    invoke({"prompt": golden.input})
```

</details>

<details>
<summary><b>LlamaIndex</b></summary>

```python
import asyncio
from deepeval.evaluate.configs import AsyncConfig
from deepeval.metrics import TaskCompletionMetric

# This metric evaluates the complete trajectory captured for this run.
for golden in dataset.evals_iterator(
    async_config=AsyncConfig(run_async=True),
    metrics=[TaskCompletionMetric()],
):
    task = asyncio.create_task(agent.run(golden.input))
    dataset.evaluate(task)
```

</details>

<details>
<summary><b>Google ADK</b></summary>

```python
import asyncio
from deepeval.evaluate.configs import AsyncConfig
from deepeval.integrations.google_adk import instrument_google_adk
from deepeval.metrics import TaskCompletionMetric

instrument_google_adk()

# This metric evaluates the complete trajectory captured for this run.
for golden in dataset.evals_iterator(
    async_config=AsyncConfig(run_async=True),
    metrics=[TaskCompletionMetric()],
):
    task = asyncio.create_task(run_agent(golden.input))
    dataset.evaluate(task)
```

</details>

<details>
<summary><b>Strands</b></summary>

```python
from deepeval.integrations.strands import instrument_strands
from deepeval.metrics import TaskCompletionMetric

instrument_strands()

# This metric evaluates the complete trajectory captured for this run.
for golden in dataset.evals_iterator(metrics=[TaskCompletionMetric()]):
    agent(golden.input)
```

</details>

在[此处](https://www.deepeval.com/docs/evaluation-component-level-llm-evals)了解更多关于组件级评估的信息。

<br />

## 不使用 Pytest 集成进行评估

或者，你也可以不使用 Pytest 进行评估，这种方式更适合 Notebook 环境。

```python
from deepeval import evaluate
from deepeval.metrics import AnswerRelevancyMetric
from deepeval.test_case import LLMTestCase

answer_relevancy_metric = AnswerRelevancyMetric(threshold=0.7)
test_case = LLMTestCase(
    input="What if these shoes don't fit?",
    # Replace this with the actual output from your LLM application
    actual_output="We offer a 30-day full refund at no extra costs.",
    retrieval_context=["All customers are eligible for a 30 day full refund at no extra costs."]
)
evaluate([test_case], [answer_relevancy_metric])
```

## 使用独立指标

DeepEval 具有极高的模块化程度，任何人都可以轻松使用其中的任意指标。接续上面的示例：

```python
from deepeval.metrics import AnswerRelevancyMetric
from deepeval.test_case import LLMTestCase

answer_relevancy_metric = AnswerRelevancyMetric(threshold=0.7)
test_case = LLMTestCase(
    input="What if these shoes don't fit?",
    # Replace this with the actual output from your LLM application
    actual_output="We offer a 30-day full refund at no extra costs.",
    retrieval_context=["All customers are eligible for a 30 day full refund at no extra costs."]
)

answer_relevancy_metric.measure(test_case)
print(answer_relevancy_metric.score)
# All metrics also offer an explanation
print(answer_relevancy_metric.reason)
```

请注意，某些指标是专为特定使用场景设计的，例如 AI Agent、语音 Agent、多轮聊天机器人、RAG 等。请务必查阅我们的文档，为你的场景选择最合适的指标。

## 关于环境变量的说明（.env / .env.local）

DeepEval 会在**导入时**自动从当前工作目录加载 `.env.local`，然后再加载 `.env`。
**优先级：** 进程环境变量 -> `.env.local` -> `.env`。
可通过设置 `DEEPEVAL_DISABLE_DOTENV=1` 禁用此行为。

```bash
cp .env.example .env.local
# then edit .env.local (ignored by git)
```

# 结合 Confident AI 使用 DeepEval

[Confident AI](https://www.confident-ai.com?utm_source=deepeval&utm_medium=github&utm_content=cli_login_section&ref_page=github/readme) 用于监控生产环境中的 AI 应用。评估会在每条生产 trace 上运行，失败的 trace 会被聚类为失败模式，每条 trace 都可以路由给相应的标注人员——工程师、QA、领域专家或 PM——并转化为你下一轮评估的黄金数据集（golden）。你的应用通过 DeepEval 已产生的 trace 无需修改任何代码即可流式传输至平台。

通过 CLI 登录以连接：

```bash
deepeval login
```

登录后，测试运行记录也会显示在平台上。

![演示 GIF](assets/demo.gif)

更喜欢留在 IDE 中？无需离开编辑器，即可通过 [Confident AI 的 MCP 服务器](https://github.com/confident-ai/confident-mcp-server)检查失败 trace 并拉取由此构建的数据集。

<p align="center">
  <img src="assets/confident-mcp-architecture.png" alt="Confident AI MCP 架构" width="500">
</p>

在 [Confident AI 文档](https://www.confident-ai.com/docs?utm_source=deepeval&utm_medium=github&utm_content=cloud_docs&ref_page=github/readme)中了解更多信息。

<br />

# 参与贡献

请阅读 [CONTRIBUTING.md](https://github.com/confident-ai/deepeval/blob/main/CONTRIBUTING.md)，了解我们的行为准则以及向我们提交 Pull Request 的流程。

<br />

# 路线图

功能规划：

- [x] 与 Confident AI 集成
- [x] 实现 G-Eval
- [x] 实现 RAG 指标
- [x] 实现对话指标
- [x] 评估数据集创建
- [x] Red-Teaming（红队测试）
- [ ] DAG 自定义指标
- [ ] Guardrails（护栏）

<br />

# 作者

由 Confident AI 创始人打造。如有任何咨询，请联系 jeffreyip@confident-ai.com。

<br />

# 许可证

DeepEval 基于 Apache 2.0 许可证发布 — 详情请见 [LICENSE.md](https://github.com/confident-ai/deepeval/blob/main/LICENSE.md) 文件。
