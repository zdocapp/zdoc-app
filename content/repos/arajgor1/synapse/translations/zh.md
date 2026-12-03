<div align="center">

<img src="synapse-logo.svg" alt="Synapse" width="520"/>

**审计 · 可观测性 · 冲突 · 意图 · 推理 —— 面向跨厂商的多智能体团队。**
一个 Synapse 会话，十种不同的框架 SDK，一份统一的信封（envelope）日志。

[![License: Apache 2.0](https://img.shields.io/badge/License-Apache_2.0-blue.svg)](LICENSE)
[![Python 3.11+](https://img.shields.io/badge/python-3.11+-blue.svg)](https://www.python.org/)
[![PyPI](https://img.shields.io/pypi/v/synapse-protocol-py.svg?label=PyPI)](https://pypi.org/project/synapse-protocol-py/)
[![npm](https://img.shields.io/npm/v/synapse-protocol.svg?label=npm)](https://www.npmjs.com/package/synapse-protocol)
[![Downloads](https://static.pepy.tech/badge/synapse-protocol-py)](https://pepy.tech/project/synapse-protocol-py)
[![Spec: v1.0](https://img.shields.io/badge/spec-v1.0-green.svg)](spec/protocol-v1.0/)
[![Tests](https://img.shields.io/badge/tests-374%20passing-brightgreen.svg)](sdk-python/tests/)
[![Adapters](https://img.shields.io/badge/adapters-10%20Python%20%2B%201%20Node-brightgreen.svg)](sdk-python/synapse/frameworks/)
[![Cooperative build](https://img.shields.io/badge/cross--vendor%20build-10%2F10%20%E2%9C%93-brightgreen.svg)](bench/results/v32_app_bundle/)
[![App runs](https://img.shields.io/badge/Flask%20app-GET%20%2Ftodos%20%E2%86%92%20200-brightgreen.svg)](bench/results/v32_app_bundle/main.py)
[![Discord](https://img.shields.io/badge/Discord-Join%20Community-5865F2?logo=discord&logoColor=white)](https://github.com/arajgor1/synapse/discussions)
[![X](https://img.shields.io/badge/X-Follow-black?logo=x&logoColor=white)](https://github.com/arajgor1/synapse)

### ⭐ Star · 🍴 Fork · 💬 [Discussions](https://github.com/arajgor1/synapse/discussions) · 📖 [Benchmark](bench/PUBLIC_BENCHMARK.md) · 🧪 [v32 bundle](bench/results/v32_app_bundle/)

> **审计它们做了什么。实时观测它们。捕获它们的冲突。持久化每一条意图。记录它们的推理过程。横跨任意厂商 SDK。** Synapse 位于 AutoGen、CrewAI、LangGraph、smolagents、Agno、LlamaIndex、Pydantic AI、OpenAI Agents SDK、Google ADK 和 Hermes 之上 —— 无论您的智能体运行在哪个框架上，都会输出一份统一的信封日志。

🌍 [🇺🇸 English](README.md) · [🇩🇪 DE](https://readme-i18n.com/arajgor1/synapse?lang=de) · [🇫🇷 FR](https://readme-i18n.com/arajgor1/synapse?lang=fr) · [🇪🇸 ES](https://readme-i18n.com/arajgor1/synapse?lang=es) · [🇨🇳 ZH](https://readme-i18n.com/arajgor1/synapse?lang=zh) · [🇯🇵 JA](https://readme-i18n.com/arajgor1/synapse?lang=ja) · [🇰🇷 KO](https://readme-i18n.com/arajgor1/synapse?lang=ko) · [🇮🇳 HI](https://readme-i18n.com/arajgor1/synapse?lang=hi) · [🇸🇦 AR](https://readme-i18n.com/arajgor1/synapse?lang=ar) · [🇷🇺 RU](https://readme-i18n.com/arajgor1/synapse?lang=ru) · [🇧🇷 PT](https://readme-i18n.com/arajgor1/synapse?lang=pt) · [🇮🇹 IT](https://readme-i18n.com/arajgor1/synapse?lang=it)

</div>

---

## 痛点问题

如今的 AI 智能体团队往往横跨多个厂商 SDK，但目前还没有一层能够跨越它们的审计层。

- ❌ **厂商专属的链路追踪** —— LangSmith 只记录 LangChain；Phoenix 记录 OpenInference；Helicone 记录 OpenAI。没有任何一个工具能在单次会话中覆盖十种 SDK。
- ❌ **缺乏统一的 `who did what`** —— 当 AutoGen 智能体和 CrewAI 智能体协同处理同一任务时，没有工具能在同一份日志中同时呈现两者的行为。
- ❌ **静默冲突** —— 两个智能体向同一作用域写入；后写入者覆盖前者；直到生产环境崩溃才有人察觉。
- ❌ **缺乏合规审计产物** —— 当监管机构询问“智能体团队做了什么？”时，您无法提供单一的事实来源（single source of truth）。
- ❌ **缺乏推理过程捕获** —— 即使模型输出了思考块（Anthropic 扩展思考、o 系列推理），大多数流水线也会直接丢弃它们。

## 解决方案

Synapse 是一个轻量级的协调 + 审计协议，您可以直接将其添加在现有框架 SDK **之上**。

- ✅ **跨厂商的统一信封日志** —— 来自每个适配器的 INTENTION、THOUGHT、RESOLUTION、CONFLICT、PIVOT、BELIEF 和 COST_REPORT 信封都会汇聚到同一套 Postgres + Redis 中。
- ✅ **经验证的 10 家厂商 SDK 协同工作** —— 请参阅 [v32 协同构建产物包](bench/results/v32_app_bundle/)，其中 10 个框架智能体协作构建了一个可实际运行的 Flask 应用。
- ✅ **原生捕获 LLM 推理过程** —— 支持 Anthropic 扩展思考 + o 系列推理 + 面向纯文本模型的 PSEUDO_THOUGHT 回退方案，以及面向自托管模型的 HuggingFace logits/attention/hidden-states。
- ✅ **冲突检测 + 自动合并** —— L2 路由器会在冲突破坏输出前将其拦截。`MergePolicy.auto_merge` 会调用您的 LLM 进行调和。
- ✅ **同样支持审计现有链路追踪** —— `synapse audit ./traces.json` 可读取 OpenInference / LangSmith / Bedrock / Vertex / Azure / JSONL。

> 与您正在使用的可观测性工具并肩工作，而非取而代之。它们是调用级链路追踪层；我们是跨厂商信封层（审计 · 可观测性 · 冲突 · 意图 · 推理）。两者相辅相成。

---

## 最新进展（v0.2.8）

**来自十种不同框架 SDK 的十个智能体在同一个 Synapse 会话中协作，
共同构建了一个 Flask Todo 应用 —— 并且该应用能够实际运行。**

生成的 [`bench/results/v32_app_bundle/main.py`](bench/results/v32_app_bundle/main.py)
可正常响应 `GET /todos → 200`。[`envelopes.jsonl`](bench/results/v32_app_bundle/envelopes.jsonl)
记录了来自 `autogen_default`、`backend_engineer`（crewai）、`tools`（langgraph）、`agent`（pydantic_ai）等的 INTENTION 信封 —— 一份跨厂商的统一审计日志。端到端时间线请参阅
[`bench/PUBLIC_BENCHMARK.md`](bench/PUBLIC_BENCHMARK.md#phase-10--v028-zero-backlog-convergence-v21v28-2026-05-12)。

| | 结果 |
|---|---|
| 协同工作的厂商 SDK | **10** —— AutoGen、CrewAI、LangGraph、smolagents、Agno、LlamaIndex、Pydantic AI、OpenAI Agents SDK、Google ADK、Hermes |
| 生成的文件 | **10/10**（8 个直接生成 + 2 个通过回退生成） |
| 持久化的 Synapse INTENTION | **8** 条存入 Postgres，均带有厂商标签 |
| 应用可运行（Flask test_client） | ✅ `GET /todos → 200` |
| 收敛基准测试（v26 ↔ v27） | **10/10 V1_PASS 确定性通过，逐字节可复现** |

约 10 秒即可在本地复现：

```bash
git clone https://github.com/arajgor1/synapse && cd synapse
pip install flask
cd bench/results/v32_app_bundle
python -c "import main; print(main.app.test_client().get('/todos').status_code)"
# → 200
```

---

## 60 秒上手体验 —— 无需基础设施，无需环境变量

```bash
pip install synapse-protocol-py

# Terminal 1: live coordination dashboard, browser auto-opens
synapse watch --session demo

# Terminal 2: run any agent code in the same project tree
SYNAPSE_SESSION_ID=demo python your_agent_script.py
```

就是这么简单。**无需 Redis，无需 Postgres，无需环境变量。** 零基础设施模式（内存总线 + 位于 `~/.synapse/state.db` 的自动 SQLite + 自动拉起的进程内 L2 路由器）让新用户只需两条终端命令就能看到真实的协调价值。

仪表板会实时刷新：每次 `synapse.intend()` 调用都会显示出来；进程内路由器捕获的每次跨智能体冲突都会附带完整的归因和作用域信息呈现在界面上。

如需多进程协调，设置 `SYNAPSE_REDIS_URL` 和 `SYNAPSE_POSTGRES_DSN` 即可切换至实时模式，代码完全不变。

### 或者：审计现有的追踪导出文件

```bash
pip install synapse-protocol-py
synapse audit ./traces.json
```

支持 OpenInference / OTel · LangSmith · AWS Bedrock Agents · GCP Vertex Agent Builder · Azure AI Agent Service · 纯 JSONL —— 自动识别。

手头没有追踪文件？试试[在线托管审计工具](launch/hosted-audit/)（在浏览器中拖放追踪 JSON 即可，零安装）。

### 在您自己的代码中捕获真实冲突（60 秒演示）

```bash
git clone https://github.com/arajgor1/synapse
cd synapse/examples/crewai-marketing
python crew_no_synapse.py    # control: silently loses one writer's text
python crew.py               # with synapse: BOTH writers' work survives
```

`crew.py` 在共享的 `drafts/` 目录下运行三个智能体（Researcher → Writer → Editor）。没有 Synapse 时，Editor 会静默覆盖 Writer 的内容。启用 Synapse 后，进程内路由器会捕获该文件冲突，第二个写入者的 `IntentionHandle.has_conflicts` 为 True，演示随后会通过 `MergePolicy.work_on_different_scope` 切换为按智能体区分的变体。

---

## 先前研究与 Synapse 的差异

**Synapse 是 Vivek Acharya 近期形式化提出的 *semantic-consensus（语义共识）* 类别的开源生产级实现**（["Semantic Consensus: Process-Aware Conflict Detection and Resolution for Enterprise Multi-Agent LLM Systems"](https://arxiv.org/abs/2604.16339)，arXiv 2604.16339，2026 年 3 月）。

我们沿用了相同的冲突分类体系和与 SCF 对齐的指标：
- **Resource Contention**（资源争用）↔ `scope_overlap`
- **Causal Violation**（因果违例）↔ `stale_base_overwrite`
- **Contradictory Intent**（意图矛盾）↔ BELIEF 分歧路径
- 以及每次审计中的 SCF 解决层级提示（策略 / 能力 / 时序）和 SAS 漂移评分。

我们在三个方面有所不同：
1. **基于现有追踪导出文件进行审计**，无需部署中间件、无需修改智能体运行时补丁，也无需手工编写流程模型。SCF 需要内联阻塞；Synapse 则在智能体已有输出的基础上进行事后分析。
2. **面向 IDE/CLI 智能体的文件系统监听路径**（Claude Code、Cursor、Codex CLI、Aider），适用于不暴露实时协调钩子的工具。
3. **基于真实已发布 SDK 的真实世界实证。** 全部 11 个框架适配器（10 个 Python + 1 个 Node）均在 Modal 沙箱中通过真实 LLM 驱动的分发和端到端持久化的 INTENTION 进行了验证 —— autogen、crewai、langgraph、smolagents、agno、llama_index、pydantic_ai、openai_agents、google_adk、hermes（Python）+ openclaw（TypeScript）。[`bench/results/v32_app_bundle/`](bench/results/v32_app_bundle/) 中的跨厂商协同构建证明展示了全部 10 个 Python 适配器在单个 Synapse 会话中协作生成可运行的 Flask 应用，且跨运行逐字节可复现（v26 ↔ v27）。完整历史请参阅 [`bench/PUBLIC_BENCHMARK.md`](bench/PUBLIC_BENCHMARK.md)。相比之下，SCF 的评估使用的是模拟智能体。

### 框架覆盖（10 个 Python + 1 个 Node）

| 框架 | Synapse v0.2.8 | Hook 挂载点 |
|---|---|---|
| **AutoGen** (Microsoft) | ✅ 已发布 | `FunctionTool.run` |
| **CrewAI** | ✅ 已发布 | `Task.execute` |
| **LangGraph** (LangChain) | ✅ 已发布 | `register_configure_hook` + `Runnable.ainvoke` 补丁 |
| **smolagents** (HuggingFace) | ✅ 已发布 | `Tool.__call__` |
| **Agno** | ✅ 已发布 | `FunctionCall.execute` |
| **LlamaIndex** | ✅ 已发布 | `BaseWorkflowAgent._call_tool` + `AgentWorkflow._call_tool` |
| **Pydantic AI** | ✅ 已发布 | `AbstractToolset.call_tool` |
| **OpenAI Agents SDK** | ✅ 已发布 | `function_tool`（配合 `tool_choice="required"`） |
| **Google ADK** | ✅ 已发布 | `BaseTool.run_async` |
| **Hermes Agent** | ✅ 已发布 | `wrap_tool_call_for_synapse` |
| **OpenClaw** (TypeScript) | ✅ 已发布 | Node SDK 钩子 |

全部 10 个 Python 适配器均达到 **10/10 V1_PASS 确定性通过**，且跨运行逐字节可复现（已验证 v26 ↔ v27）。各适配器的意图计数完全匹配：`autogen=2 crewai=2 langgraph=2 hermes=0 smolagents=3 agno=2 llama_index=5 pydantic_ai=5 openai_agents=1 google_adk=1` —— 共计 23 条，在 Anthropic 路线上捕获了 9 个 THOUGHT 信封。完整基准测试历史：
[`bench/PUBLIC_BENCHMARK.md`](bench/PUBLIC_BENCHMARK.md)。

我们还在 **AgenticFlict** 数据集（Allamanis et al., arXiv 2604.03551 —— 142,652 个真实 AI 编程智能体 PR，其中 29,609 个存在冲突）上进行了基准测试。在 5,408 对配对 PR 上，Synapse 在结构化作用域重叠子任务上取得了 **F1 = 0.865、recall = 1.000、precision = 0.763**。按智能体分列：Claude Code F1 = 1.000、Cursor 0.970、Copilot 0.940、Devin 0.944、OpenAI Codex 0.786。完整结果：[`bench/results/agenticflict_benchmark.json`](bench/results/agenticflict_benchmark.json)。

---

## 实证对比（多编排器场景）

两位工程师各自在同一仓库上运行自己的 AI 智能体时，会静默覆盖彼此的修改，并在不知不觉中对 Schema 产生分歧。**其他替代方案都无法捕获这一问题，Synapse 可以。**

保持智能体行为恒定（2026 年 5 月 8 日真实 LangGraph 多编排器运行），仅改变协调策略：

| 策略 | 静默文件丢失 | 显式冲突 | 捕获的信念（Belief）分歧 |
|---|---|---|---|
| 无协调 | **8 个文件中丢失 4 个** | 0 | 3 个中捕获 0 个 |
| Git 分支 + 朴素合并 | 0 | 4（显式） | **3 个中捕获 0 个** |
| PR + 循环运行 pytest 的 CI | 3 | 1 | **3 个中捕获 1 个**（仅限 Schema 形态） |
| 共享 coordination.md | 2 | 0 | 3 个中捕获 0 个 |
| **Synapse `MergePolicy.auto_merge`** | **0** | **4 个自动合并** | **3 个中捕获 3 个** |

源数据 + 评分基准：[`bench/results/v02_pitch_phase1/`](bench/results/v02_pitch_phase1/RESULTS_REAL.md)。针对每项声明的真实环境可信度核查：[`bench/PUBLIC_BENCHMARK.md`](bench/PUBLIC_BENCHMARK.md)。

---

## Synapse 的适用场景

当 AI 智能体共享状态 —— 同一个代码库、同一个数据库、同一位客户 —— 它们就会发生碰撞。两个智能体带着不同想法重写同一个文件；三个智能体各自独立决定三种不同的营收公式。后写入者胜出，其他贡献静默消失，直到生产环境崩溃才有人察觉。

Synapse 是开源协议与程序库，用于在碰撞破坏您的输出之前**检测、审计并解决这些碰撞**。

它与您正在使用的可观测性工具并肩工作，而非取而代之。LangSmith / Arize Phoenix / Langfuse 所记录的碰撞，由 Synapse 来拦截并解决。

## Synapse 不是什么

- 不是另一个 LLM 调用可观测性工具。链路追踪和评估请使用 [LangSmith](https://www.langchain.com/langsmith) / [Phoenix](https://phoenix.arize.com) / [Langfuse](https://langfuse.com)。我们位于其上层。
- 不是知识图谱 / GraphRAG / 本体框架。此类需求请使用 [Semantica](https://github.com/Hawksight-AI/semantica) / [LangChain-LlamaIndex](https://www.llamaindex.ai/) —— Synapse 协调的是查询这些图谱的*智能体*，而非图谱本身，两者处于互补层级。
- 不是跨厂商智能体互操作标准。该领域由 [A2A](https://github.com/a2aproject/A2A) 负责。
- 不是工具访问标准。该领域由 [MCP](https://modelcontextprotocol.io) 负责。
- 不是新的智能体框架。我们封装您已经在使用的框架（[LangGraph](https://github.com/langchain-ai/langgraph)、[CrewAI](https://github.com/crewAIInc/crewAI)、[AutoGen](https://github.com/microsoft/autogen)、[Vercel AI SDK](https://sdk.vercel.ai) 以及另外 7 个）。

## 三层架构，一款产品

```
┌────────────────────────────────────────────────────────────┐
│  AUDIT (the wedge)                                         │
│    synapse audit ./traces.json                             │
│  → free, no install, reads OpenInference / LangSmith / JSONL │
│  → output: HTML report listing every silent collision      │
│    in your existing logs                                   │
└─────────────────────────┬──────────────────────────────────┘
                          ▼ once you see the problem
┌────────────────────────────────────────────────────────────┐
│  STANDARD + LIBRARY (the protocol)                         │
│    synapse-protocol v1.0 — open spec + Python + TS SDKs    │
│  → 11 framework adapters: LangGraph, CrewAI, AutoGen,      │
│    OpenAI Agents SDK, Pydantic AI, smolagents, Vercel AI   │
│    SDK, LangGraph.js, Hermes, Paperclip, OpenClaw          │
│  → BYO-LLM, self-hosted, Apache 2.0                        │
└─────────────────────────┬──────────────────────────────────┘
                          ▼ wire it in, get
┌────────────────────────────────────────────────────────────┐
│  SAFETY (the value-add)                                    │
│  → MergePolicy.auto_merge — LLM-mediated reconciliation    │
│  → critical_scopes — hard-block on production paths        │
│  → BELIEF divergence — catches semantic conflicts          │
│    that file-overlap detection misses                      │
└────────────────────────────────────────────────────────────┘
```

## 60 秒 Hello World

### 1. 审计现有日志（无需基础设施）

```bash
pip install synapse-protocol-py
synapse audit ./your-langsmith-export.json
```

```
Found 23 silent conflicts across 8 sessions.
Estimated waste: ~15.4k tokens / ~$0.31.
Full report: ./synapse-audit-2026-05-08.html
```

审计 CLI 可读取 OpenInference OTel JSON、LangSmith 导出 JSON 或通用 JSONL。**无需 Redis，无需 Postgres，无需实时集成。** 只需将其指向您已有的追踪数据即可。

### 2. 接入您的实时技术栈（3 行代码）

一旦发现问题，安装实时运行时并在现有智能体代码中加入 3 行代码：

```bash
pip install 'synapse-protocol-py[live]'   # adds Redis + Postgres clients
synapse up                              # starts local stack via Docker Compose
```

```python
import synapse
from anthropic import AsyncAnthropic

synapse.set_llm(synapse.from_anthropic(AsyncAnthropic()))   # bring your own LLM
synapse.install(framework="langgraph")                      # one of: langgraph, crewai,
                                                            # autogen, openai_agents,
                                                            # pydantic_ai, smolagents,
                                                            # vercel-ai, hermes, ...
# ... your normal agent code, now with safety semantics ...
```

### 3. 为关键场景开启自动合并

```python
synapse.install(
    framework="langgraph",
    merge_policy=synapse.MergePolicy.auto_merge,   # LLM-mediated merge on collision
    critical_scopes=["billing.*", "prod.deploy.*"],  # hard-block on these scopes
    emit_beliefs_from_tool_results=True,             # catch semantic conflicts
)
```

这就是全部接口。**自带 LLM（Bring your own LLM）**，原生支持自托管，绝不会自动扣费。

## Synapse 适用于哪些场景（以及不适用于哪些场景）

五项核心能力，一套框架无关的底层基础设施。以下是基于 v0.2.8 基准测试的客观边界：

### Synapse 提供的能力

| 能力 | 为您带来的价值 | 仓库中的实证 |
|---|---|---|
| 🔎 **审计** | 读取现有的 OTel / OpenInference / LangSmith / Bedrock / Vertex / Azure / JSONL 追踪数据并揭示静默冲突。零基础设施。 | `synapse audit ./traces.json` —— 见 [bench/results/agenticflict_benchmark.json](bench/results/agenticflict_benchmark.json)（在 5,408 对 PR 上 F1 = 0.865） |
| 📡 **可观测性** | 跨所有厂商 SDK 的统一信封日志。实时仪表板 + REST + WebSocket + MCP。 | [`/builds/v32`](ui/src/app/builds/v32/) 页面从静态信封日志渲染出 10 家厂商协同构建的过程 |
| ⚠️ **冲突检测** | L1（规则）+ L2（路由）+ L3（语义）在作用域重叠、陈旧基线覆盖和 BELIEF 分歧破坏输出前将其拦截。 | 10 个框架适配器全部达到确定性 10/10 V1_PASS（v26 ↔ v27 逐字节可复现 —— 23 条意图，9 条 THOUGHT） |
| 🎯 **意图捕获** | 每个智能体的 INTENTION 信封连同作用域、动作和预期结果一并持久化 —— 并带有厂商标签。 | [v32 cooperative-build envelopes.jsonl](bench/results/v32_app_bundle/envelopes.jsonl) —— 单次会话中来自 4 个不同厂商 SDK 的 8 条 INTENTION |
| 🧠 **NLA / 推理捕获** | Anthropic 扩展思考 + o 系列推理 + 面向普通模型的 PSEUDO_THOUGHT 回退方案 + 面向自托管模型的 HuggingFace logits/attention/hidden-states。 | `synapse.wrap_anthropic_for_thoughts` + `wrap_openai_for_thoughts` + `wrap_hf_model_for_nla` |

### 在您技术栈中的定位

| 模式 | Synapse 的价值 |
|---|---|
| **跨厂商智能体团队**（单次会话中使用 10 种不同 SDK） | ✅ **核心招牌场景。** [v32 产物包](bench/results/v32_app_bundle/) 即为存在性证明。 |
| **多团队 / 多编排器** 共享同一代码库 | ✅ **真实的安全保障。** SDLC 基准测试：启用 `auto_merge` 后连贯性从 0.33 提升至 0.93。 |
| **子智能体派生**（Hermes 风格、群体模式） | ✅ **真实的安全保障 + 审计。** 子智能体彼此互不知晓；Synapse 为父智能体和每个子智能体提供同一份日志。 |
| **审计现有追踪数据** 以排查历史冲突 | ✅ **真实的审计能力。** 零误报，无需基础设施即可运行。 |
| **层级式编排器 + 工作智能体**（LangGraph supervisor、CrewAI 层级结构） | ✅ **可观测性 + 意图 + NLA。** 称职的编排器能处理大部分冲突消解；Synapse 负责在工作智能体所使用的任意多个厂商 SDK 之间补充统一的信封日志、意图持久化与推理捕获。 |
| **单智能体** | ❌ **不要安装。** Synapse 在单智能体流程中会正确地保持无操作。当 ≥2 个智能体共享状态时再使用它。 |

完整基准测试历史 —— 包括每一次未能奏效的迭代及最终解决问题的修复方案 —— 均记录在 [`bench/PUBLIC_BENCHMARK.md`](bench/PUBLIC_BENCHMARK.md)。

## 安装方式

| 安装命令 | 包含内容 | 重量级依赖 |
|---|---|---|
| `pip install synapse-protocol-py` | `synapse audit` CLI + 只读审计流水线 | 无（仅 pydantic + jsonschema） |
| `pip install 'synapse-protocol-py[live]'` | 以上内容 + Bus + StateGraph + 框架适配器 + 仪表板 | Redis 客户端、asyncpg、python-ulid |
| `pip install 'synapse-protocol-py[live,hosted]'` | 以上内容 + Anthropic / OpenAI / Gemini 桥接器 | + 各提供商 SDK |
| `pip install 'synapse-protocol-py[all]'` | 全部功能 | 以上全部依赖 |

```bash
# JavaScript / TypeScript ecosystem
npm install synapse-protocol
```

## 支持的框架（横跨 Python + TypeScript 共 11 个适配器）

| 框架 | Python | TypeScript |
|---|---|---|
| AutoGen (Microsoft) | ✅ | — |
| CrewAI | ✅ | — |
| LangGraph (LangChain) | ✅ | ✅ (LangGraph.js) |
| smolagents (HuggingFace) | ✅ | — |
| Agno | ✅ | — |
| LlamaIndex | ✅ | — |
| Pydantic AI | ✅ | — |
| OpenAI Agents SDK | ✅ | — |
| Google ADK | ✅ | — |
| Hermes Agent | ✅ | — |
| OpenClaw | — | ✅ |

没有看到您使用的框架？`synapse.intend()`（Python）和 `synapse.intendWith()`（TypeScript）是通用的上下文管理器 API，可在*任何*代码库中工作。

## 项目状态

**v0.2.9 —— 当前已发布在 PyPI + npm 的版本。**

v0.2.8 版本交付了跨厂商协同构建证明（参见
[v32 产物包](bench/results/v32_app_bundle/)）。v0.2.9 是首个补丁版本：
将 `python-ulid` 从 `[live]` 可选依赖移入基础依赖，
使零基础设施模式（内存总线 + 自动 SQLite）在仅执行
`pip install synapse-protocol-py` 而不安装 `[live]` 扩展时即可开箱正常工作。

- 协议规范：[`spec/protocol-v1.0/`](spec/protocol-v1.0/)（已冻结为 v1.0）
- Python SDK：374 项测试全部通过
- 11 个框架适配器完成端到端验证（10 个 Python + 1 个 Node）
- 跨厂商协同构建证明：[`bench/results/v32_app_bundle/`](bench/results/v32_app_bundle/) —— 10 个厂商智能体 → 1 个可运行的 Flask 应用
- 公开基准测试历史：[`bench/PUBLIC_BENCHMARK.md`](bench/PUBLIC_BENCHMARK.md)
- 架构决策记录位于 [`spec/adr/`](spec/adr/)
- 路线图：[`docs/roadmap/`](docs/roadmap/)

## 测试

```
Python:     374 tests passing
v0.2.6 → v0.2.8 regressions: 0
```

使用 `cd sdk-python && python -m pytest -q` 运行。

## 实时基准测试（真实 LLM 调用，真实 Modal 沙箱）

| # | 演示 | 核心亮点 |
|---|---|---|
| 1 | **跨厂商协同应用构建（v32）** | **10 个厂商 SDK → 1 个 Flask 应用，`GET /todos → 200`** |
| 2 | **跨 10 个适配器的收敛基准测试（v26 ↔ v27）** | **10/10 V1_PASS 确定性通过，逐字节可复现** |
| 3 | Instagram 克隆后端（4 名工程师） | 捕获 3 次陈旧基线覆盖 |
| 4 | 数据分析流水线（3 个智能体，互不重叠的文件） | 捕获 2 次 BELIEF 分歧（作用域重叠无法发现的语义冲突） |
| 5 | 自动合并演示（3 名工程师 + 同一文件） | 保留 3/3 个字段（对比基线 2/3） |
| 6 | 跨框架测试（LangGraph + CrewAI 在同一会话中） | 3 次冲突，其中 2 次为跨框架冲突 |
| 7 | **SDLC 基准测试 —— 多租户 SaaS 计费平台（6 个智能体，4 个阶段）** | **连贯性 0.33 → 0.93**（提升 2.8 倍） |
| 8 | AgenticFlict 基准测试（5,408 个真实 AI 编程智能体 PR） | 结构化作用域重叠 **F1 = 0.865，recall = 1.000** |

完整数据与捕获产物：[`bench/PUBLIC_BENCHMARK.md`](bench/PUBLIC_BENCHMARK.md)、[`bench/benchmarks.md`](bench/benchmarks.md) 及 [`bench/results/`](bench/results/)。

## 原生自托管设计

未经您显式配置 `set_llm()`，Synapse 绝不会发起任何付费 LLM 调用。不存在 Synapse SaaS。使用 `synapse up` 在您自己的基础设施上运行即可。

## 许可证

Apache 2.0 —— 详见 [`LICENSE`](LICENSE)。

## 参与贡献

欢迎提交 Issue 和 PR。请参阅 [`CONTRIBUTING.md`](CONTRIBUTING.md) 和 [`CODE_OF_CONDUCT.md`](CODE_OF_CONDUCT.md)。协议规范变更需通过 [`spec/adr/`](spec/adr/) 推进 —— 在提出破坏性变更前请先提交 ADR。

安全问题请参阅 [`SECURITY.md`](SECURITY.md)。获取帮助请参阅 [`SUPPORT.md`](SUPPORT.md)。

---

由 Aadit Rajgor 构建 · v0.2.9 · 2026
