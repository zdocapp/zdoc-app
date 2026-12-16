<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset=".github/images/logo_dark.png" />
    <source media="(prefers-color-scheme: light)" srcset=".github/images/logo_light.png" />
    <img alt="PraisonAI Logo" src=".github/images/logo_light.png" width="250" />
  </picture>
</p>

<!-- mcp-name: io.github.MervinPraison/praisonai -->

<p align="center">
<a href="https://github.com/MervinPraison/PraisonAI"><img src="https://static.pepy.tech/badge/PraisonAI" alt="Total Downloads" /></a>
<a href="https://github.com/MervinPraison/PraisonAI"><img src="https://img.shields.io/github/v/release/MervinPraison/PraisonAI" alt="Latest Stable Version" /></a>
<a href="https://github.com/MervinPraison/PraisonAI"><img src="https://img.shields.io/badge/License-MIT-yellow.svg" alt="License" /></a>
</p>

# PraisonAI

**可在你自己的电脑上运行的 AI Agent，甚至支持完全离线运行。**

[200 万+ 下载](https://pepy.tech/projects/praisonai) · [9.3K Stars](https://github.com/MervinPraison/PraisonAI) · [过去一年 600+ 次发布](https://github.com/MervinPraison/PraisonAI/releases) · [80+ 位贡献者](https://github.com/MervinPraison/PraisonAI/graphs/contributors) · MIT

## AI 团队群聊

四个 Agent 组成一个团队协作，各自以自己的名称轮流发言，并支持消费上限（按成员、按会话统计）。现在即可在浏览器中体验（无需机器人令牌，只需提供模型 API 密钥，例如 `OPENAI_API_KEY`）：

```bash
pip install "praisonai[dashboard]"
praisonai-bot claw --config examples/yaml/team-chat.yaml
```

随后即可在 Telegram 群组中运行同一支团队，每个 Agent 作为独立机器人发言，并支持本地时间 07:00 定时运行：`praisonai-bot gateway start --config examples/yaml/team-chat.yaml`。配置步骤位于 [`team-chat.yaml`](examples/yaml/team-chat.yaml) 顶部。

<table>
<tr>
<td width="33%" valign="top">
<a href="src/praisonai-agents"><b>Agents</b></a><br />
<sub>Python Agent 框架：团队协作、工作流、记忆与工具。</sub><br />
<code>pip install praisonaiagents</code><br />
<a href="#quick-start">创建第一个 Agent</a>
</td>
<td width="33%" valign="top">
<a href="src/praisonai-bot"><b>Bot</b></a><br />
<sub>让你的 Agent 7×24 小时在线服务于 Telegram、Discord、Slack 和 WhatsApp。如需 Discord 和 Slack 支持，请附加 <code>[bot]</code>。</sub><br />
<code>pip install praisonai-bot</code><br />
<code>praisonai-bot onboard</code>
</td>
<td width="33%" valign="top">
<a href="src/praisonai-code"><b>Code</b></a><br />
<sub>驻留在终端中的编程 Agent，可直接阅读并编辑你的代码。</sub><br />
<code>pip install praisonai-code</code><br />
<code>praisonai-code code</code>
</td>
</tr>
<tr>
<td valign="top">
<a href="src/praisonai-mcp"><b>MCP</b></a><br />
<sub>在 Cursor、Claude Desktop 等 MCP 客户端中使用你的 Agent 与工具。</sub><br />
<code>pip install praisonai-mcp</code><br />
<code>praisonai-mcp connect cursor</code>
</td>
<td valign="top">
<a href="src/praisonai-train"><b>Train</b></a><br />
<sub>在你自己的 GPU 上微调开源模型，并基于历史运行记录训练 Agent。</sub><br />
<code>pip install "praisonai-train[cuda]"</code><br />
<code>praisonai-train --help</code>
</td>
<td valign="top">
<b>完整套件</b><br />
<sub>一次安装即可获得 CLI、Bot、Dashboard 与全部集成。</sub><br />
<code>pip install "praisonai[dashboard]"</code><br />
<code>praisonai setup</code>
</td>
</tr>
</table>

<p align="center">
  <img src=".github/images/readme/offline-ollama.gif" alt="终端演示：offline.py 使用 ollama/llama3.2 创建 Agent，API 密钥显示为 none，Agent 在 3 秒内回答了天空为什么是蓝色的" width="800" />
  <br />
  <sub>使用 <code>pip install praisonai</code> 的真实运行效果：通过 Ollama 调用本地 Llama 3.2 模型，无需设置任何 API 密钥。</sub>
</p>

## 整体架构

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset=".github/images/readme/architecture-dark.svg" />
    <img src=".github/images/readme/architecture-light.svg" alt="左侧的聊天应用与工具连接到中间的 PraisonAI：Agents 核心搭配 Bot、Code、MCP 与 Train。右侧对接云端模型或完全离线运行的自有模型。底部为面向受监管团队的 Private AI：观察、测试、移交、回退、记录。" width="880" />
  </picture>
</p>

## 快速开始

有两种运行方式：

- **免费，在你自己的电脑上运行：** 无需 API 密钥。通过 Ollama 使用本地模型，参见 [完全离线运行](#run-fully-offline)。
- **低成本云模型：** 默认模型 `gpt-6-luna` 的价格为每百万输入 Token $0.10、每百万输出 Token $0.50。一次典型的短调用（约 500 Token 输入、300 Token 输出）成本约 $0.0002，因此 1,000 次调用约 20 美分。当前费率请查看 [OpenAI 定价](https://developers.openai.com/api/docs/pricing)。

使用云模型时，请为任意受支持的提供商配置密钥（以下以 OpenAI 为例）：

```bash
pip install praisonai
export OPENAI_API_KEY="your-api-key"
```

```python
from praisonai import Agent

agent = Agent(instructions="You are a helpful assistant.")
print(agent.start("In two sentences, why do some companies keep their data on their own computers?"))
```

只想使用轻量核心库？运行 `pip install praisonaiagents` 并将导入改为 `from praisonaiagents import Agent`，其余代码完全相同。

## 完全离线运行

借助 [Ollama](https://ollama.com) 在你自己的电脑上运行同一个 Agent，无需 API 密钥，所有提示词与回复均保留在本机。

在联网状态下安装包并拉取模型，之后即可在完全断网的环境中运行 Agent。`pip install praisonai` 已自带本地模型支持；若仅安装核心库，请使用 `pip install "praisonaiagents[llm]"`。

```bash
# Start Ollama first (the app, or "ollama serve" in another terminal)
ollama pull llama3.2
export DO_NOT_TRACK=true   # keeps telemetry off (PraisonAI sends none unless you turn it on)
```

```python
from praisonai import Agent

agent = Agent(instructions="You are a helpful assistant.", model="ollama/llama3.2")
print(agent.start("Why is the sky blue?"))
```

如果 Ollama 运行在局域网内的另一台机器上，可传入 `base_url`（或设置 `OLLAMA_API_BASE`）：

```python
agent = Agent(instructions="...", model="ollama/llama3.2", base_url="http://192.168.1.10:11434")
```

vLLM 与 LM Studio 用法相同：使用 `hosted_vllm/`（vLLM）或 `lm_studio/` 并指定服务器的 `base_url`。更多详情见 [Ollama 指南](https://praison.ai/docs/models/ollama) 与 [模型文档](https://praison.ai/docs/models)。

## 你可以构建什么

<table>
<tr>
<td width="33%" valign="top">
<a href="https://praison.ai/docs/cli/bot"><picture><source media="(prefers-color-scheme: dark)" srcset=".github/images/ui/bot-desktop-dark.webp" /><img src=".github/images/ui/bot-desktop-light.webp" alt="PraisonAI Bot 显示 Telegram 与 Slack 已连接" /></picture></a><br />
<b>机器人（Bots）</b><br /><sub>接入 Telegram、Discord、Slack 与 WhatsApp，支持记忆能力。<a href="https://praison.ai/docs/features/bot-gateway">网关</a></sub>
</td>
<td width="33%" valign="top">
<a href="https://praison.ai/docs/concepts/claw"><picture><source media="(prefers-color-scheme: dark)" srcset=".github/images/ui/claw-desktop-dark.webp" /><img src=".github/images/ui/claw-desktop-light.webp" alt="PraisonAI Dashboard，左侧为对话窗口，右侧为画布" /></picture></a><br />
<b>控制台（Dashboard）</b><br /><sub>在一个应用中集成对话、Agent、记忆、知识库与消息渠道。</sub>
</td>
<td width="33%" valign="top">
<a href="https://praison.ai/docs/cli/mcp"><img src=".github/images/readme/mcp-connect.gif" alt="终端演示：praisonai-mcp connect cursor 写入 Cursor MCP 配置并报告来自 praisonai 的 85 个工具已就绪" /></a><br />
<b>在 Cursor 中使用你的 Agent</b><br /><sub><code>praisonai-mcp connect cursor</code>：一条命令接入 85 个工具（真实运行录制）。</sub>
</td>
</tr>
<tr>
<td valign="top"><b><a href="https://praison.ai/docs/concepts/agentflow">多 Agent 团队</a></b><br /><sub>支持交接（Handoffs）、路由、并行、循环与重复评估。</sub></td>
<td valign="top"><b><a href="https://praison.ai/docs/concepts/memory">记忆与 RAG</a></b><br /><sub>内置记忆、知识库与会话管理，开箱零额外依赖。</sub></td>
<td valign="top"><b><a href="https://praison.ai/docs/tools/tools">工具与 MCP</a></b><br /><sub>自定义 <code>@tool</code> 或接入任意 MCP 服务器。</sub></td>
</tr>
<tr>
<td valign="top"><b><a href="https://praison.ai/docs/cli/code">编程 Agent</a></b><br /><sub>在终端中直接运行 <code>praisonai code</code>、<code>run</code> 与 <code>chat</code>。</sub></td>
<td valign="top"><b><a href="https://praison.ai/docs/features/browser-agent">浏览器自动化</a></b><br /><sub>让 Agent 替你操作各类网站。</sub></td>
<td valign="top"><b><a href="https://praison.ai/docs/features/sandbox">沙箱执行</a></b><br /><sub>在 Docker、E2B、Modal 等隔离环境中运行工具。</sub></td>
</tr>
<tr>
<td valign="top"><b><a href="https://praison.ai/docs/train">模型微调</a></b><br /><sub>基于你自己的历史工作记录训练开源模型。</sub></td>
<td valign="top"><b><a href="#using-yaml-no-code">零代码 YAML</a></b><br /><sub>单个文件即可定义 Agent 与工作流。</sub></td>
<td valign="top"><b><a href="https://praison.ai/docs/deploy">部署上线</a></b><br /><sub>将 Agent 发布为 API 或部署至云端。</sub></td>
</tr>
</table>

> **开源产品** — 直接构建于 PraisonAI 之上，零重复代码：
> **[PraisonAI Ship](products/openship/)** *（OpenShip）* — 基于任意 LLM 或本地 Ollama 实现开源 PR 交付、自我审查、PR Steward 与声明式 `.praisonai/approvals.yml`（仅创建草稿 PR，绝不自动合并）。浏览全部 [`products/`](products/)。

## 五层 Agent 技术栈

大多数框架只提供其中一两层，其余部分留给你自己拼装。PraisonAI 完整覆盖**全部五层** —— 并额外提供决定 Agent *实际运行位置*的外层托管能力。

每一层包裹其内层。当 Agent 行为异常时，层级结构能帮你迅速定位问题所在。

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset=".github/images/readme/stack-dark.svg" />
    <img src=".github/images/readme/stack-light.svg" alt="五层嵌套结构：Prompt 位于 Context 之内，依次被 Harness、Loop、Graph 包裹，整体位于 Managed Agents 之中" width="880" />
  </picture>
</p>

| 层级 | 回答的核心问题 | PraisonAI 实现 |
|:--|:--|:--|
| **1 · Prompt** | 我把要求说清楚了吗？ | `instructions=`、`role`/`goal`/`backstory`、`output=`、`templates=` |
| **2 · Context** | 上下文窗口里放对了信息吗？ | `memory=`、`knowledge=`、`context=`、交接 `ContextPolicy` |
| **3 · Harness** | 它能执行动作并受控核验吗？ | `tools=`、`MCP()`、`guardrails=`、`approval=`、`hooks=`、`sandbox=` |
| **4 · Loop** | 什么时候应该停下来？ | `execution=ExecutionConfig(...)`、`reflection=`、`autonomy=`、死循环检测 |
| **5 · Graph** | 谁在何时运行、谁来检查谁？ | `AgentFlow`、`route()`、`parallel()`、`loop()`、`repeat()` |
| **⬡ Managed** | *它实际运行在哪里？* | `tools_run_on="docker"` —— 为工具分配共享沙箱，或 `run_on="anthropic"` 托管整个 Agent |

<details>
<summary><strong>查看各层及 Managed Agents 的代码示例</strong></summary>

### 第 1 层 · Prompt —— *我把要求说清楚了吗？*

角色、指令、示例与输出格式。

```python
from praisonai import Agent

agent = Agent(
    role="Senior Data Analyst",
    goal="Turn raw numbers into decisions",
    output="verbose",              # markdown-formatted output
)
agent.start("Summarise Q3 revenue trends")
```

### 第 2 层 · Context —— *上下文窗口里放对了信息吗？*

写入、筛选、压缩、隔离 —— 四大上下文操作，各对应一个参数。

```python
from praisonai import Agent

agent = Agent(
    instructions="You are a support engineer.",
    memory={"user_id": "u-42"},    # write    — persists across runs (needs a user_id)
    knowledge=["docs/"],           # select   — retrieves only what's relevant
    context="summarize",           # compress — auto-compacts before the limit
)
```

> **隔离（Isolate）**通过 `handoffs=[specialist]` 实现 —— 子 Agent 仅继承最近几条消息以及双方工具的交集，而不会接收整段对话记录。[📖 Handoffs](https://praison.ai/docs/concepts/handoffs)

### 第 3 层 · Harness —— *它能执行动作并受控核验吗？*

*Agent = 模型 + Harness。* 涵盖工具调度，以及行动前的引导约束与行动后的观测反馈。

```python
from praisonai import Agent, MCP, tool

@tool
def deploy(env: str) -> str:
    """Deploy the current build to an environment."""
    return f"Deployed to {env}"

agent = Agent(
    name="ReleaseEngineer",
    instructions="You are a release engineer.",
    tools=[deploy, MCP("npx -y @modelcontextprotocol/server-filesystem /tmp")],
    approval=True,                 # guide — human gate before risky tools run
)
agent.start("Deploy to staging, then list the files you can read")
```

### 第 4 层 · Loop —— *什么时候应该停下来？*

硬性迭代上限、预算封顶、无进展检测与完成条件检查 —— 每一道刹车机制都清晰显式。

```python
from praisonai import Agent, ExecutionConfig

agent = Agent(
    instructions="Fix the failing tests.",
    execution=ExecutionConfig(max_iter=30, max_budget=0.50, on_budget_exceeded="stop"),
    autonomy=True,                 # required to drive the loop with run_autonomous()
)
result = agent.run_autonomous("Refactor the auth module", max_iterations=5)

print(result.completion_reason)
# goal | no_tool_calls | max_iterations | timeout | doom_loop | needs_help | error
# (with on_budget_exceeded="stop", hitting the cap raises BudgetExceededError,
#  surfaced here as completion_reason="error")
```

> **死循环检测默认开启。** 重复执行相同的工具调用或陷入 A→B→A→B 震荡都会被拦截，而输出持续变化的轮询操作则不会被误判。[📖 Doom Loop Detection](https://praison.ai/docs/features/doom-loop-detection)

### 第 5 层 · Graph —— *谁在何时运行、谁来检查谁？*

将拓扑结构作为可版本控制的产物：提示词链、条件路由、并行执行与编排者-执行者模式。

```python
from praisonai import AgentFlow
from praisonai import route, parallel, repeat

flow = AgentFlow(steps=[
    classifier,
    route({"bug": [bug_agent], "feature": [feature_agent], "default": [triage]}),
    parallel([reviewer, tester]),                      # fan out, join automatically
    repeat(editor, until=lambda ctx: "approved" in ctx.previous_result.lower(),
           max_iterations=3),                          # evaluator–optimizer
])
flow.run("Ticket #123: login fails on Safari")
```

> 同样的图结构完全可以用 YAML 描述，无需编写任何 Python 代码。[📖 AgentFlow](https://praison.ai/docs/concepts/agentflow)

### ⬡ 栈外层：Managed Agents —— *它实际运行在哪里？*

Harness 正在趋同，而 Agent **运行在何处**将成为下一个效率倍增器。与其消耗笔记本电脑的 CPU，不如直接为 Agent 分配一个按需启停的云端沙箱 —— 仓库、工具与测试全在其中运行。

```bash
pip install praisonai
```

最简单的接入方式是 `tools_run_on=` —— 整个团队或工作流共享**同一个**沙箱，第 1 步写入的文件在第 2 步直接可见，而推理仍保留在你的本机：

```python
from praisonai import Agent, AgentFlow

writer = Agent(name="Writer", instructions="You write files.")
reader = Agent(name="Reader", instructions="You read files.")

flow = AgentFlow(tools_run_on="docker", steps=[writer, reader])  # or e2b | modal | daytona | flyio
flow.run("Write 'hello' to /workspace/note.txt, then read it back")
```

同样支持纯 YAML，无需写 Python：

```yaml
name: remote-demo
tools_run_on: docker      # every step shares one sandbox
agents:
  writer: {role: Writer, goal: Write files}
  reader: {role: Reader, goal: Read files}
steps:
  - agent: writer
    action: "Write 'hello' to /workspace/note.txt"
  - agent: reader
    action: "Read /workspace/note.txt"
```

对于单个 Agent，两个参数即可清晰区分两种托管粒度：

```python
from praisonai import Agent

# A. Only the TOOLS move. Thinking stays on your machine.
agent = Agent(name="builder", instructions="You build things.",
              tools_run_on="docker")   # docker | e2b | modal | daytona | flyio
                                       # tenki | sandlock | ssh | novita | subprocess

# B. The WHOLE agent moves — model calls, loop and tools
agent = Agent(name="teacher", instructions="You teach.", run_on="anthropic")  # hosted
agent = Agent(name="builder", instructions="You build.", run_on="docker")     # self-hosted
agent.start("Write a Python script that prints the first 10 primes, then run it")
```

你可以随时询问任意对象它的运行位置：

```python
>>> Agent(name="builder", instructions="x", tools_run_on="docker")
Agent(name='builder', thinks_on='this machine', tools_run_on='a Docker container')

>>> agent.where_does_it_run()
Thinking (the AI model calls) happens on this machine.
Tools run on a Docker container.
Your own tools (check_db) still run on this machine -- only shell, file and
code tools move. They read and write this machine's files.
```

如果指定了一个不支持该能力的运行位置，框架会直接报错提示而不是静默降级：

```python
>>> Agent(name="x", instructions="i", run_on="e2b")
TypeError: Agent(run_on='e2b') is not valid: run_on= places the whole agent
-- model calls, loop and tools -- on a managed runtime, and 'e2b' runs
commands but cannot host an agent loop.
  To run only the tools there:  Agent(tools_run_on='e2b')
```

若只需将单段代码放到其他环境执行，直接在调用时指定即可：

```python
agent.execute_code_sync("print(6 * 7)", run_in="sandlock")   # kernel-enforced
```

查看运行中的沙箱并清理残留实例：

```bash
praisonai managed ps          # list running sandboxes
praisonai managed stop --all  # reclaim them
```

沙箱空闲时会自动关闭（`auto_shutdown`、`idle_timeout_s`），并复用初始化后的快照，让后续运行跳过镜像拉取与依赖安装。提交一份 `.praisonai/environment.yaml`，运行环境即可随仓库一起流转。

> 📖 [20 个可运行示例](examples/python/managed-agents/) · 使用 `praisonai managed sessions list <agent-id>` 或 `praisonai managed sessions resume <session-id> "<prompt>"` 管理会话

<sub>技术栈分层理念改编自 [The Five-Layer Agent Stack](https://mer.vin/2026/07/five-layer-agent-stack-match-bug-to-right-layer/) 与 [Agent Harnesses vs Orbs](https://mer.vin/2026/08/agent-harnesses-vs-orbs-why-remote-sandboxes-beat-local-agent-loops/)。</sub>

</details>

## 核心特性工作原理

**多 Agent 编排模式。** 一个 `AgentFlow`，七种步骤调度方式。[文档](https://praison.ai/docs/concepts/agentflow)

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset=".github/images/readme/multi-agent-patterns-dark.svg" />
    <img src=".github/images/readme/multi-agent-patterns-light.svg" alt="AgentFlow 按顺序执行步骤，并可通过七种模式改变流转：route 选择分支、parallel 并行执行、loop 逐项遍历、repeat 循环直至满足条件、when 或 If 条件分支、include 复用其他流程、handoffs 将任务交接给其他 Agent。" width="880" />
  </picture>
</p>

**Agent 团队。** 一个 `AgentTeam`，三种运行方式：顺序执行、由管理者 Agent 协调，或按工作流流转。[文档](https://praison.ai/docs/concepts/process)

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset=".github/images/readme/agent-team-dark.svg" />
    <img src=".github/images/readme/agent-team-light.svg" alt="AgentTeam 支持三种执行方式。顺序模式：Research、Write 与 Review 按列表依次运行。层级模式：管理者 Agent 指挥各 Agent 执行或停止并回收状态。工作流模式：起始任务经决策路由至发布或修订，修订后回流起点。" width="880" />
  </picture>
</p>

**PraisonAI Ship（OpenShip）。** 基于任意 LLM 或本地 Ollama，从特性分支一路生成经过自审且 CI 全绿的草稿 PR，同时将最终合并权保留在你手中。[快速开始](products/openship/) · [文档](https://praison.ai/docs/features/openship)

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset=".github/images/readme/praisonai-ship-dark.svg" />
    <img src=".github/images/readme/praisonai-ship-light.svg" alt="PraisonAI Ship（OpenShip）四步流程：01 Ship PR（含密钥防护与 AI 生成 PR 说明），02 Self-Review（基于过滤锁文件后的 diff 输出结构化审查意见），03 PR Steward（自动修复 CI、冲突与评审讨论，最多重试 3 次），04 Approvals and Merge（基于 .praisonai/approvals.yml，始终由人工合并，若需修改则回流至 PR Steward）。" width="880" />
  </picture>
</p>

**单轮 Agent 执行循环。** 从你的提示词到最终回答之间发生了什么，以及由什么机制兜底终止。[文档](https://praison.ai/docs/features/doom-loop-detection)

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset=".github/images/readme/agent-turn-dark.svg" />
    <img src=".github/images/readme/agent-turn-light.svg" alt="单轮 Agent 循环：构建提示词、调用模型、审批高风险工具、在本地或沙箱执行工具、通过护栏与循环守卫检查，随后输出结果或继续下一轮，直至达到 max_steps。" width="880" />
  </picture>
</p>

**Bot 网关。** 接入十个消息渠道，后端统一驱动单个 Agent、团队或工作流。[文档](https://praison.ai/docs/features/bot-gateway)

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset=".github/images/readme/bot-gateway-dark.svg" />
    <img src=".github/images/readme/bot-gateway-light.svg" alt="左侧十个渠道（Telegram、Discord、Slack、WhatsApp、Signal、Email、AgentMail、Linear、Webhook、Local）接入 praisonai-bot 网关。入站消息支持配对、限流与按会话隔离；出站回复支持流式输出、语音与带重试的发件箱。内置审批、媒体与群组房间支持，后端运行 Agent、AgentTeam 或 AgentFlow。" width="880" />
  </picture>
</p>

**双向 MCP。** 你的 Agent 可以调用 MCP 服务器，你的编辑器也可以调用你的 Agent。[文档](https://praison.ai/docs/mcp/transports)

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset=".github/images/readme/mcp-both-ways-dark.svg" />
    <img src=".github/images/readme/mcp-both-ways-light.svg" alt="双向 MCP。左侧：Agent 通过 stdio、SSE、Streamable HTTP 或 WebSocket 调用任意 MCP 服务器，支持 OAuth 登录与信任校验。右侧：praisonai-mcp 向 Cursor、Claude Desktop、Claude Code、VS Code、Codex 等 22 款客户端提供 85 个工具。" width="880" />
  </picture>
</p>

## 移交机制说明（抢先体验）

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset=".github/images/readme/handover-dark.svg" />
    <img src=".github/images/readme/handover-light.svg" alt="观察、测试、移交、回退、记录：任务仅在通过测试后才移交给自有 AI，若质量下降则自动回退" width="880" />
  </picture>
</p>

1. **观察（Watch）：** 记录每项任务当前的实际完成方式。
2. **测试（Test）：** 让你的自有 AI 参加由未见过的真实历史任务组成的考核。
3. **移交（Hand over）：** 只有通过考核的任务才会移交给你的自有 AI。
4. **回退（Roll back）：** 一旦质量下降，任务自动回退。
5. **记录（Record）：** 每次移交均留下可供监管机构核查的完整记录。

<p align="center">
  <img src=".github/images/readme/handover-film.gif" alt="手绘风格机器测试三项示例任务：理赔分诊通过率 99%、发票核验通过率 98%，均移交给自有 AI；出院小结得分 71%，保留由人工处理。" width="800" />
  <br />
  <sub>使用示例任务制作的示意图，并非真实客户数据。</sub>
</p>

**什么是“你自己的 AI”？** 运行在你自有服务器上的开源模型，例如 Llama、Qwen 或 Gemma。你可以直接使用，也可以借助 [PraisonAI Train](https://praison.ai/docs/train) 在自有 GPU 服务器上基于历史业务数据微调。何时训练完全由团队决定，绝不会自动触发训练。无论哪种方式，任务都只有在通过考核后才会移交。

**为什么是现在？** 银行、保险公司和医院等强监管机构希望引入 AI，却无法将客户数据发送给外部模型。大型银行有能力自建私有 AI，但大多数中型银行和保险机构难以负担一支专门团队。此外，自 2027 年 1 月 6 日起 OpenAI 将不再受理新的自助微调任务（[官方公告](https://developers.openai.com/api/docs/deprecations)），因此需要定制模型的团队必须拥有自主可控的模型。

该移交机制构建于本框架现已上线的各项核心能力之上：链路追踪、评测、微调、模型路由与本地模型。目前处于抢先体验阶段，正在招募首批设计合作伙伴。核心框架将继续保持免费与 MIT 开源。设计合作、投资与媒体联系：enterprise@praison.ai 或访问 [praison.ai/enterprise](https://praison.ai/enterprise/)。

## JavaScript 与 TypeScript

```bash
npm install praisonai
```

TypeScript 与 JavaScript SDK 的专属文档见 [praison.ai/docs/js](https://praison.ai/docs/js)。

```javascript
const { Agent } = require('praisonai');
const agent = new Agent({ instructions: 'You are a helpful AI assistant' });
agent.start('Write a movie script about a robot in Mars');
```

## 安装

### 桌面应用

<div align="center">
  <a href="https://github.com/MervinPraison/PraisonAI/releases/latest">
    <img src="https://img.shields.io/badge/Download_for_macOS-000000?style=for-the-badge&logo=apple&logoColor=white" alt="下载 macOS 版" />
  </a>
  &nbsp;&nbsp;
  <a href="https://github.com/MervinPraison/PraisonAI/releases/latest">
    <img src="https://img.shields.io/badge/Download_for_Windows-0078D6?style=for-the-badge&logo=windows&logoColor=white" alt="下载 Windows 版" />
  </a>
  &nbsp;&nbsp;
  <a href="https://github.com/MervinPraison/PraisonAI/releases/latest">
    <img src="https://img.shields.io/badge/Download_for_Linux-FCC624?style=for-the-badge&logo=linux&logoColor=black" alt="下载 Linux 版" />
  </a>
</div>

### 其他安装方式

一键安装脚本：

```bash
curl -fsSL https://praison.ai/install.sh | bash
```

完整版 `praisonai` 包包含 CLI 与各类集成；附加 `[dashboard]` 可同时安装 Bot 与 Dashboard（`pip install "praisonai[dashboard]"`）：

```
 ██████╗ ██████╗  █████╗ ██╗███████╗ ██████╗ ███╗   ██╗     █████╗ ██╗
 ██╔══██╗██╔══██╗██╔══██╗██║██╔════╝██╔═══██╗████╗  ██║    ██╔══██╗██║
 ██████╔╝██████╔╝███████║██║███████╗██║   ██║██╔██╗ ██║    ███████║██║
 ██╔═══╝ ██╔══██╗██╔══██║██║╚════██║██║   ██║██║╚██╗██║    ██╔══██║██║
 ██║     ██║  ██║██║  ██║██║███████║╚██████╔╝██║ ╚████║    ██║  ██║██║
 ╚═╝     ╚═╝  ╚═╝╚═╝  ╚═╝╚═╝╚══════╝ ╚═════╝ ╚═╝  ╚═══╝    ╚═╝  ╚═╝╚═╝

 pip install praisonai
```

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset=".github/images/ui/claw-desktop-dark.webp" />
    <img src=".github/images/ui/claw-desktop-light.webp" alt="采用 Chat + Canvas 布局的 PraisonAI Claw 控制台：左侧为对话区并展示对比表格与 Agent 编写的 Python 脚本，右侧画布上方显示表格、下方显示脚本" width="800" />
  </picture>
</p>

<div align="center">

<a href="https://trendshift.io/repositories/9130" target="_blank"><img src="https://trendshift.io/api/badge/repositories/9130" alt="MervinPraison%2FPraisonAI | Trendshift" style="width: 250px; height: 55px;" width="250" height="55"/></a>

</div>

## 文档、社区与许可证

- **文档：** [praison.ai/docs](https://praison.ai/docs)
- **问答与缺陷反馈：** [Discussions](https://github.com/MervinPraison/PraisonAI/discussions) · [Issues](https://github.com/MervinPraison/PraisonAI/issues)
- **参与贡献：** [贡献指南](https://github.com/MervinPraison/PraisonAI/blob/main/CONTRIBUTING.md)
- **视频与动态：** [YouTube](https://youtube.com/@MervinPraison) · [X](https://x.com/MervinPraison) · [LinkedIn](https://linkedin.com/in/mervinpraison)
- **获 Elon Musk 转发推荐：** [他引用我们 Grok 3 客服教程的帖子](https://x.com/elonmusk/status/1893870468249141688)
- **桌面应用：** macOS、Windows 与 Linux 安装包均在[最新版本发布页](https://github.com/MervinPraison/PraisonAI/releases/latest)提供
- **许可证：** [MIT](https://github.com/MervinPraison/PraisonAI/blob/main/LICENSE)

---

## PraisonAI 生态体系

可以从轻量核心 SDK 起步，需要时再扩展至可视化编排器与控制台。

*   **核心 SDK（`praisonaiagents`）**：面向纯 Python 开发。`pip install praisonaiagents`
*   💻 **PraisonAI CLI（`praisonai`）**：面向终端开发者。`pip install praisonai`
*   🦅 **PraisonAI Dashboard**：集成对话、Agent、记忆与知识库，并将 Agent 接入 Telegram、Slack 或 Discord。`pip install "praisonai[dashboard]"`
*   🔗 **Flow 可视化构建器**：通过拖拽方式搭建工作流。`pip install "praisonai[flow]"`
*   🤖 **PraisonAI UI**：带画布的对话界面，用于展示 Agent 生成的表格与代码。`pip install "praisonai[ui]"`

### JavaScript SDK

```bash
npm install praisonai
```

## 支持的模型提供商与功能

支持 100+ 款大语言模型（OpenAI、Anthropic、Gemini 以及各类本地模型）。

<p align="center">
<img src="https://img.shields.io/badge/OpenAI-412991?style=flat&logo=openai&logoColor=white" alt="OpenAI" />
<img src="https://img.shields.io/badge/Anthropic-191919?style=flat&logo=anthropic&logoColor=white" alt="Anthropic" />
<img src="https://img.shields.io/badge/Google_Gemini-4285F4?style=flat&logo=google&logoColor=white" alt="Google Gemini" />
<img src="https://img.shields.io/badge/DeepSeek-566AB2?style=flat" alt="DeepSeek" />
<img src="https://img.shields.io/badge/Azure-0078D4?style=flat&logo=microsoftazure&logoColor=white" alt="Azure" />
<img src="https://img.shields.io/badge/Ollama-000000?style=flat" alt="Ollama" />
<img src="https://img.shields.io/badge/Groq-F05237?style=flat" alt="Groq" />
<img src="https://img.shields.io/badge/Mistral-FF7000?style=flat" alt="Mistral" />
<img src="https://img.shields.io/badge/Cerebras-F05A28?style=flat" alt="Cerebras" />
<img src="https://img.shields.io/badge/Cohere-39594D?style=flat" alt="Cohere" />
<img src="https://img.shields.io/badge/OpenRouter-6467F2?style=flat" alt="OpenRouter" />
<img src="https://img.shields.io/badge/Perplexity-20808D?style=flat" alt="Perplexity" />
<img src="https://img.shields.io/badge/Fireworks-FF6B35?style=flat" alt="Fireworks" />
<img src="https://img.shields.io/badge/AWS_Bedrock-FF9900?style=flat&logo=amazonaws&logoColor=white" alt="AWS Bedrock" />
<img src="https://img.shields.io/badge/xAI_Grok-000000?style=flat" alt="xAI Grok" />
<img src="https://img.shields.io/badge/Vertex_AI-4285F4?style=flat&logo=googlecloud&logoColor=white" alt="Vertex AI" />
<img src="https://img.shields.io/badge/HuggingFace-FFD21E?style=flat&logo=huggingface&logoColor=black" alt="HuggingFace" />
<img src="https://img.shields.io/badge/Together_AI-000000?style=flat" alt="Together AI" />
<img src="https://img.shields.io/badge/Databricks-FF3621?style=flat&logo=databricks&logoColor=white" alt="Databricks" />
<img src="https://img.shields.io/badge/Replicate-262626?style=flat" alt="Replicate" />
<img src="https://img.shields.io/badge/Cloudflare-F38020?style=flat&logo=cloudflare&logoColor=white" alt="Cloudflare" />
</p>

<details>
<summary><strong>查看全部 24 家模型提供商及示例</strong></summary>

| 提供商 | 示例 |
|--------|:----:|
| OpenAI | [示例](examples/python/providers/openai/openai_gpt4_example.py) |
| Anthropic | [示例](examples/python/providers/anthropic/anthropic_claude_example.py) |
| Google Gemini | [示例](examples/python/providers/google/google_gemini_example.py) |
| Ollama | [示例](examples/python/providers/ollama/ollama-agents.py) |
| Groq | [示例](examples/python/providers/groq/kimi_with_groq_example.py) |
| DeepSeek | [示例](examples/python/providers/deepseek/deepseek_example.py) |
| xAI Grok | [示例](examples/python/providers/xai/xai_grok_example.py) |
| Mistral | [示例](examples/python/providers/mistral/mistral_example.py) |
| Cohere | [示例](examples/python/providers/cohere/cohere_example.py) |
| Perplexity | [示例](examples/python/providers/perplexity/perplexity_example.py) |
| Fireworks | [示例](examples/python/providers/fireworks/fireworks_example.py) |
| Together AI | [示例](examples/python/providers/together/together_ai_example.py) |
| OpenRouter | [示例](examples/python/providers/openrouter/openrouter_example.py) |
| HuggingFace | [示例](examples/python/providers/huggingface/huggingface_example.py) |
| Azure OpenAI | [示例](examples/python/providers/azure/azure_openai_example.py) |
| AWS Bedrock | [示例](examples/python/providers/aws/aws_bedrock_example.py) |
| Google Vertex | [示例](examples/python/providers/vertex/vertex_example.py) |
| Databricks | [示例](examples/python/providers/databricks/databricks_example.py) |
| Cloudflare | [示例](examples/python/providers/cloudflare/cloudflare_example.py) |
| AI21 | [示例](examples/python/providers/ai21/ai21_example.py) |
| Replicate | [示例](examples/python/providers/replicate/replicate_example.py) |
| SageMaker | [示例](examples/python/providers/sagemaker/sagemaker_example.py) |
| Moonshot | [示例](examples/python/providers/moonshot/moonshot_example.py) |
| vLLM | [示例](examples/python/providers/vllm/vllm_example.py) |

</details>

---

## 为什么选择 PraisonAI？

| | 特性 | 使用方式 |
|--|------|---------|
| 🔌 | **MCP 协议** —— stdio、HTTP、WebSocket、SSE | `tools=MCP("npx ...")` |
| 🧠 | **规划模式（Planning Mode）** —— 规划 → 执行 → 推理 | `planning=True` |
| 🔍 | **深度研究（Deep Research）** —— 多步骤自主研究 | [文档](https://praison.ai/docs/agents/deep-research) |
| 🤖 | **外部 Agent** —— 编排 Claude Code、Gemini CLI、Codex | [文档](https://praison.ai/docs/code/external-agents) |
| 🔄 | **Agent 交接（Handoffs）** —— 无缝转移对话上下文 | `handoffs=[other_agent]` |
| 🛡️ | **安全护栏（Guardrails）** —— 输入/输出校验 | [文档](https://praison.ai/docs/concepts/guardrails) |
|  | **网页搜索与抓取** —— 原生浏览能力 | `web=True` |
| 🪞 | **自我反思（Self Reflection）** —— Agent 审视自身输出 | [文档](https://praison.ai/docs/concepts/reflection) |
| 🔀 | **工作流模式** —— route、parallel、loop、repeat | [文档](https://praison.ai/docs/concepts/agentflow) |
| 🧠 | **零依赖记忆** —— 开箱即用 | `memory=True` |

<details>
<summary><strong>查看全部 25 项特性</strong></summary>

| | 特性 | 使用方式 |
|--|------|---------|
| 💡 | **提示词缓存（Prompt Caching）** —— 降低延迟与成本 | `caching=True` |
| 💾 | **会话与自动保存** —— 重启后持久化保留状态 | `auto_save="my-project"` |
| 💭 | **思考预算（Thinking Budgets）** —— 控制推理深度 | `agent.thinking_budget = 1024` |
| 📚 | **RAG 与质量评分 RAG** —— 自动评估检索质量 | [文档](https://praison.ai/docs/concepts/rag) |
| 📊 | **模型路由（Model Router）** —— 自动路由至性价比最高的可用模型 | [文档](https://praison.ai/docs/features/model-router) |
| 🧊 | **影子 Git 检查点** —— 失败时自动回滚 | [文档](https://praison.ai/docs/features/checkpoints) |
| 📡 | **A2A 协议** —— Agent 间互操作 | [文档](https://praison.ai/docs/features/a2a) |
| 📏 | **上下文压缩（Context Compaction）** —— 避免触及 Token 上限 | [文档](https://praison.ai/docs/features/context-compaction) |
| 📡 | **可观测遥测** —— OpenTelemetry traces、spans 与指标 | [文档](https://praison.ai/docs/features/telemetry) |
| 📜 | **策略引擎（Policy Engine）** —— 声明式控制 Agent 行为 | [文档](https://praison.ai/docs/features/policy-engine) |
| 🔄 | **后台任务** —— 异步派发无需阻塞等待 | [文档](https://praison.ai/docs/features/background-tasks) |
| 🔁 | **死循环检测** —— 卡死 Agent 自动恢复 | [文档](https://praison.ai/docs/features/doom-loop-detection) |
| 🕸️ | **图记忆（Graph Memory）** —— Neo4j 风格的关系追踪 | [文档](https://praison.ai/docs/features/graph-memory) |
| 🏖️ | **沙箱执行** —— 隔离环境运行代码 | [文档](https://praison.ai/docs/features/sandbox) |
| 🖥️ | **Bot 网关** —— 跨渠道多 Agent 路由 | [文档](https://praison.ai/docs/features/bot-gateway) |

</details>

---

## 使用 Python 代码

<details>
<summary><strong>展开 Python 示例：单 Agent、多 Agent、MCP、工具、数据库、Claw、Langflow 与 UI</strong></summary>

> 不确定结果是缺陷还是模型随机性？可查阅 [SDK 行为矩阵](https://github.com/MervinPraison/PraisonAI/blob/main/src/praisonai-agents/docs/sdk-behavior-matrix.md)，了解 `stream`、记忆预取、结构化输出、团队与 AG-UI 的预期行为。

### 1. 单 Agent

```python
from praisonai import Agent
agent = Agent(instructions="You are a helpful AI assistant")
agent.start("Write a movie script about a robot in Mars")
```

### 2. 多 Agent

```python
from praisonai import Agent, Agents

research_agent = Agent(instructions="Research about AI")
summarise_agent = Agent(instructions="Summarise research agent's findings")
agents = Agents(agents=[research_agent, summarise_agent])
agents.start()
```

### 3. MCP（Model Context Protocol）

```python
from praisonai import Agent, MCP

# stdio - Local NPX/Python servers
agent = Agent(tools=MCP("npx @modelcontextprotocol/server-memory"))

# Streamable HTTP - Production servers
agent = Agent(tools=MCP("https://api.example.com/mcp"))

# WebSocket - Real-time bidirectional
agent = Agent(tools=MCP("wss://api.example.com/mcp", auth_token="token"))

# With environment variables
agent = Agent(
    tools=MCP(
        command="npx",
        args=["-y", "@modelcontextprotocol/server-brave-search"],
        env={"BRAVE_API_KEY": "your-key"}
    )
)
```

> 📖 [完整 MCP 文档](https://praison.ai/docs/mcp/transports) —— stdio、HTTP、WebSocket、SSE 传输协议

### 4. 自定义工具

```python
from praisonai import Agent, tool

@tool
def search(query: str) -> str:
    """Search the web for information."""
    return f"Results for: {query}"

@tool
def calculate(expression: str) -> float:
    """Safely evaluate a numeric arithmetic expression."""
    import ast
    import operator
    
    # Define allowed operations
    _OPS = {
        ast.Add: operator.add,
        ast.Sub: operator.sub,
        ast.Mult: operator.mul,
        ast.Div: operator.truediv,
        ast.Pow: operator.pow,
        ast.USub: operator.neg,
        ast.UAdd: operator.pos,
    }
    
    def _safe_eval(node):
        if isinstance(node, ast.Constant) and isinstance(node.value, (int, float)):
            return node.value
        elif isinstance(node, ast.BinOp) and type(node.op) in _OPS:
            return _OPS[type(node.op)](_safe_eval(node.left), _safe_eval(node.right))
        elif isinstance(node, ast.UnaryOp) and type(node.op) in _OPS:
            return _OPS[type(node.op)](_safe_eval(node.operand))
        else:
            raise ValueError("Unsupported expression")
    
    try:
        return _safe_eval(ast.parse(expression, mode="eval").body)
    except (ValueError, SyntaxError, TypeError, ZeroDivisionError, OverflowError):
        raise ValueError("Invalid arithmetic expression")

agent = Agent(
    instructions="You are a helpful assistant",
    tools=[search, calculate]
)
agent.start("Search for AI news and calculate 15*4")
```

> ⚠️ **安全提示：** 切勿在处理 LLM 生成或用户输入内容的工具函数中使用 `eval()`、`exec()` 或 `subprocess`。务必校验并清理输入，以防代码注入攻击。
> 📖 [完整工具文档](https://praison.ai/docs/tools/tools) —— BaseTool、工具包与 100+ 内置工具

### 5. 持久化（数据库）

```python
from praisonai import Agent, db

agent = Agent(
    name="Assistant",
    memory={
        "db": db(database_url="postgresql://localhost/mydb"),
        "session_id": "my-session",
    },
)
agent.chat("Hello!")  # Auto-persists messages, runs, traces
```

> 📖 [完整持久化文档](https://praison.ai/docs/databases/overview) —— 支持 PostgreSQL、MySQL、SQLite、MongoDB、Redis 等 20+ 种数据库

### 6. PraisonAI Dashboard

一条命令即可将你的 AI Agent 接入 **Telegram、Discord、Slack、WhatsApp** 等平台。

```bash
pip install "praisonai[dashboard]"   # or: "praisonai[claw]" (the same extra)
praisonai dashboard                 # or: praisonai claw (the same app)
```

#### 必需环境变量

将 `.env.example` 复制为 `.env` 并配置以下变量：

| 变量名 | 是否必需 | 说明 |
|--------|----------|------|
| `OPENAI_API_KEY` | 使用 OpenAI 模型时 | Ollama 等本地模型无需配置此密钥 |
| `TAVILY_API_KEY` | 是（Dashboard） | 内置网页搜索工具所需的 Tavily 密钥，可在 https://app.tavily.com 免费获取 |

打开 **http://localhost:8082** —— 控制台默认以 **Chat + Canvas** 布局打开：左侧为对话窗口，右侧画布实时展示 Agent 编写的表格、代码与文件（支持排序、复制、下载与版本对比）。其他页面（Agents、Memory、Knowledge、Channels、Guardrails、Cron 等）均可通过侧边栏或命令面板（⌘K）访问，消息渠道也可直接在界面中添加。

> 📖 [完整 Dashboard 文档](https://praison.ai/docs/concepts/claw) —— 平台令牌、CLI 选项、Docker 与 YAML Agent 模式

### 7. Langflow 集成（可视化流程构建器）

在 Langflow 中通过**拖拽**组件可视化构建多 Agent 工作流。

```bash
pip install "praisonai[flow]"
praisonai flow
```

打开 **http://localhost:7861** —— 使用 **Agent** 与 **Agent Team** 组件搭建顺序或并行工作流，将 Chat Input → Agent Team → Chat Output 连线即可快速运行多 Agent 流水线。

> 📖 [完整 Flow 文档](https://praison.ai/docs/concepts/agentflow) —— 可视化 Agent 构建、组件参考与部署

### 8. PraisonAI UI（Chat + Canvas）

与 AI Agent 对话，它们生成的表格与代码会在一旁的画布中打开。

```bash
pip install "praisonai[ui]"
praisonai ui            # chat           → http://localhost:8081
praisonai ui agents     # YAML agents
praisonai ui bot        # bot interface
praisonai ui realtime   # realtime voice
```

<p align="center">
  <img src=".github/images/ui/ui-welcome-desktop-light.webp" alt="praisonai ui 打开新对话界面：顶部为 PraisonAI Chat 标题，下方为欢迎语、四个起始提示词与消息输入框" width="400" />
  <img src=".github/images/ui/ui-desktop-dark.webp" alt="深色模式下的 praisonai ui：左侧为对话，右侧画布展示对比表格与基准测试脚本" width="400" />
</p>

- **欢迎语：** 所有布局的新对话首页均会展示欢迎语，可通过 `UIPreset(welcome=...)` 或自定义 `@aiui.welcome` 处理器设置。
- **布局：** 默认为 Chat + Canvas。可通过 `AIUI_LAYOUT=chat`（无画布）、`workbench`、`command`、`guided` 或 `mission` 指定单次运行布局，或通过命令面板（⌘K）切换。
- **外观：** 浅色与深色模式跟随顶部栏开关；通过 ⌘K → **Switch look: Pro** 可将 Paper 风格切换为简洁风格。
- **停止：** 点击 Stop 按钮可取消 Agent 回复；连续 10 分钟无输出的回复也会自动取消（由 `AIUI_REPLY_IDLE_TIMEOUT` 控制，单位秒，`0` 表示关闭）。
- **上传：** 请求体上限为 25 MiB（由 `AIUI_MAX_BODY_MB` 控制，`0` 表示关闭）。
- **数据存储：** 对话历史由 PraisonAI 保存于 `~/.praisonai/sessions`（可通过 `PRAISONAI_HOME` 修改路径）；UI 自身配置保存于 `~/.praisonaiui`（可通过 `AIUI_DATA_DIR` 修改）。若需两者均存放在挂载卷中，请同时设置这两个变量。
- 旧版本遗留的 `~/.praisonai/claw/app.py` 会保留 aiui 的旧版默认布局（仅 Chat 无画布）且无欢迎语；删除该文件即可使用新默认应用，或在其中的 `configure_host(...)` 调用里添加 `layout="chat-canvas"`。

</details>

---

## 使用 YAML（零代码）

<details>
<summary><strong>展开 YAML 示例</strong></summary>

### 示例 1：两个 Agent 协同工作

创建 `agents.yaml`：

```yaml
framework: praisonai
topic: "Write a blog post about AI"

agents:
  researcher:
    role: Research Analyst
    goal: Research AI trends and gather information
    instructions: "Find accurate information about AI trends"
    
  writer:
    role: Content Writer
    goal: Write engaging blog posts
    instructions: "Write clear, engaging content based on research"
```

运行方式：
```bash
praisonai agents.yaml
```

> 多个 Agent 会自动按顺序协作执行

### 示例 2：带自定义工具的 Agent

在同一目录下创建两个文件：

**agents.yaml：**
```yaml
framework: praisonai
topic: "Calculate the sum of 25 and 15"

agents:
  calculator_agent:
    role: Calculator
    goal: Perform calculations
    instructions: "Use the add_numbers tool to help with calculations"
    tools:
      - add_numbers
```

**tools.py：**
```python
def add_numbers(a: float, b: float) -> float:
    """
    Add two numbers together.
    
    Args:
        a: First number
        b: Second number
    
    Returns:
        The sum of a and b
    """
    return a + b
```

运行方式：
```bash
praisonai agents.yaml
```

> 💡 **提示：**
> - 在 `tools` 列表中填写函数名（如 `add_numbers`），而非文件名
> - `tools.py` 中的工具会被自动发现
> - 函数的文档字符串（docstring）会帮助 AI 理解其用法

</details>

---

## CLI 快速参考

| 类别 | 命令 |
|------|------|
| **执行** | `praisonai`、`--auto`、`--interactive`、`--chat` |
| **研究** | `research`、`--query-rewrite`、`--deep-research` |
| **规划** | `--planning`、`--planning-tools`、`--planning-reasoning` |
| **工作流** | `workflow run`、`workflow list`、`workflow create`、`workflow validate` |
| **记忆** | `memory show`、`memory add`、`memory search`、`memory clear` |
| **知识库** | `knowledge add`、`knowledge query`、`knowledge list` |
| **会话** | `session list`、`session resume`、`session delete` |
| **工具** | `tools list`、`tools info`、`tools search` |
| **MCP** | `mcp list`、`mcp add` |
| **开发** | `commit`、`docs`、`checkpoint`、`hooks` |
| **定时调度** | `schedule start`、`schedule list`、`schedule stop` |

> 📖 [完整 CLI 参考](https://praison.ai/docs/cli/cli-reference)

---

## 核心功能

<details>
<summary><strong>按类别查看全部功能</strong></summary>

<details open>
<summary><strong>🤖 核心 Agent</strong></summary>

| 功能 | 示例 | 文档 |
|------|:----:|:----:|
| 单 Agent | [示例](examples/python/agents/single-agent.py) | [📖](https://praison.ai/docs/agents/single) |
| 多 Agent | [示例](examples/python/general/mini_agents_example.py) | [📖](https://praison.ai/docs/concepts/agents) |
| 自动 Agent（Auto Agents） | [示例](examples/python/general/auto_agents_example.py) | [📖](https://praison.ai/docs/features/autoagents) |
| 自我反思 AI Agent | [示例](examples/python/concepts/self-reflection-details.py) | [📖](https://praison.ai/docs/concepts/reflection) |
| 推理 AI Agent | [示例](examples/python/concepts/reasoning-extraction.py) | [📖](https://praison.ai/docs/features/reasoning) |
| 多模态 AI Agent | [示例](examples/python/general/multimodal.py) | [📖](https://praison.ai/docs/features/multimodal) |

</details>

<details>
<summary><strong>🔄 工作流</strong></summary>

| 功能 | 示例 | 文档 |
|------|:----:|:----:|
| 简单工作流 | [示例](examples/python/workflows/simple_workflow.py) | [📖](https://praison.ai/docs/concepts/agentflow) |
| 含 Agent 工作流 | [示例](examples/python/workflows/workflow_with_agents.py) | [📖](https://praison.ai/docs/concepts/agentflow) |
| 智能路由（`route()`） | [示例](examples/python/workflows/workflow_routing.py) | [📖](https://praison.ai/docs/features/routing) |
| 并行执行（`parallel()`） | [示例](examples/python/workflows/workflow_parallel.py) | [📖](https://praison.ai/docs/features/parallelisation) |
| 列表/CSV 循环（`loop()`） | [示例](examples/python/workflows/workflow_loop_csv.py) | [📖](https://praison.ai/docs/features/repetitive) |
| 评估-优化器（`repeat()`） | [示例](examples/python/workflows/workflow_repeat.py) | [📖](https://praison.ai/docs/concepts/evaluation) |
| 条件步骤 | [示例](examples/python/workflows/workflow_conditional.py) | [📖](https://praison.ai/docs/concepts/agentflow) |
| 工作流分支 | [示例](examples/python/workflows/workflow_branching.py) | [📖](https://praison.ai/docs/concepts/agentflow) |
| 工作流提前终止 | [示例](examples/python/workflows/workflow_early_stop.py) | [📖](https://praison.ai/docs/concepts/agentflow) |
| 工作流检查点 | [示例](examples/python/workflows/workflow_checkpoints.py) | [📖](https://praison.ai/docs/concepts/agentflow) |

</details>

<details>
<summary><strong>💻 编程与开发</strong></summary>

| 功能 | 示例 | 文档 |
|------|:----:|:----:|
| 代码解释器 Agent | [示例](examples/python/agents/code-agent.py) | [📖](https://praison.ai/docs/features/codeagent) |
| AI 代码编辑工具 | [示例](examples/python/code/code_editing_example.py) | [📖](https://praison.ai/docs/code/editing) |
| 外部 Agent（全部） | [示例](examples/python/code/external_agents_example.py) | [📖](https://praison.ai/docs/code/external-agents) |
| Claude Code CLI | [示例](examples/python/code/claude_code_example.py) | [📖](https://praison.ai/docs/code/claude-code) |
| Gemini CLI | [示例](examples/python/code/gemini_cli_example.py) | [📖](https://praison.ai/docs/code/gemini-cli) |
| Codex CLI | [示例](examples/python/code/codex_cli_example.py) | [📖](https://praison.ai/docs/code/codex-cli) |
| Cursor CLI | [示例](examples/python/code/cursor_cli_example.py) | [📖](https://praison.ai/docs/code/cursor-cli) |

</details>

<details>
<summary><strong>🧠 记忆与知识库</strong></summary>

| 功能 | 示例 | 文档 |
|------|:----:|:----:|
| 记忆（短期与长期） | [示例](examples/python/general/memory_example.py) | [📖](https://praison.ai/docs/concepts/memory) |
| 基于文件的记忆 | [示例](examples/python/general/memory_example.py) | [📖](https://praison.ai/docs/concepts/memory) |
| Claude Memory Tool | — | [📖](https://praison.ai/docs/features/claude-memory-tool) |
| 添加自定义知识 | [示例](examples/python/concepts/knowledge-agents.py) | [📖](https://praison.ai/docs/concepts/knowledge) |
| RAG Agent | [示例](examples/python/concepts/rag-agents.py) | [📖](https://praison.ai/docs/concepts/rag) |
| PDF 对话 Agent | [示例](examples/python/concepts/chat-with-pdf.py) | [📖](https://praison.ai/docs/features/chat-with-pdf) |
| 数据读取器（PDF、DOCX 等） | [CLI](https://praison.ai/docs/cli/knowledge) | [📖](https://praison.ai/docs/features/chunking-strategies) |
| 向量存储选择 | [CLI](https://praison.ai/docs/cli/knowledge) | [📖](https://praison.ai/docs/features/knowledge-backends) |
| 检索策略 | [CLI](https://praison.ai/docs/cli/knowledge) | [📖](https://praison.ai/docs/features/retrieval-strategies) |
| 重排器（Rerankers） | [CLI](https://praison.ai/docs/cli/knowledge) | [📖](https://praison.ai/docs/features/smart-retrieval) |
| 索引类型（向量/关键词/混合） | [CLI](https://praison.ai/docs/cli/knowledge) | [📖](https://praison.ai/docs/features/incremental-indexing) |
| 查询引擎（子问题拆解等） | [CLI](https://praison.ai/docs/cli/knowledge) | [📖](https://praison.ai/docs/features/retrieval) |

</details>

<details>
<summary><strong>🔬 研究与情报</strong></summary>

| 功能 | 示例 | 文档 |
|------|:----:|:----:|
| 深度研究 Agent | [示例](examples/python/agents/research-agent.py) | [📖](https://praison.ai/docs/agents/deep-research) |
| 查询改写 Agent | — | [📖](https://praison.ai/docs/agents/query-rewriter) |
| 原生网页搜索 | [示例](examples/python/agents/websearch-agent.py) | [📖](https://praison.ai/docs/agents/websearch) |
| 内置搜索工具 | [示例](examples/python/agents/websearch-agent.py) | [📖](https://praison.ai/docs/tools/tavily) |
| 统一网页搜索 | [示例](examples/python/web_search_example.py) | [📖](https://praison.ai/docs/tools/web-search) |
| 网页抓取（Anthropic） | — | [📖](https://praison.ai/docs/features/model-capabilities) |

</details>

<details>
<summary><strong>📋 规划与执行</strong></summary>

| 功能 | 示例 | 文档 |
|------|:----:|:----:|
| 规划模式 | [示例](examples/python/agents/planning-agent.py) | [📖](https://praison.ai/docs/concepts/planning) |
| 规划工具 | [示例](examples/python/agents/planning-agent.py) | [📖](https://praison.ai/docs/concepts/planning) |
| 规划推理 | [示例](examples/python/agents/planning-agent.py) | [📖](https://praison.ai/docs/concepts/planning) |
| 提示词链（Prompt Chaining） | [示例](examples/python/general/prompt_chaining.py) | [📖](https://praison.ai/docs/features/promptchaining) |
| 评估优化器 | [示例](examples/python/general/evaluator-optimiser.py) | [📖](https://praison.ai/docs/concepts/evaluation) |
| 编排者-执行者 | [示例](examples/python/general/orchestrator-workers.py) | [📖](https://praison.ai/docs/concepts/orchestration) |

</details>

<details>
<summary><strong>👥 专项 Agent</strong></summary>

| 功能 | 示例 | 文档 |
|------|:----:|:----:|
| 数据分析 Agent | [示例](examples/python/agents/data-analyst-agent.py) | [📖](https://praison.ai/docs/agents/data-analyst) |
| 金融 Agent | [示例](examples/python/agents/finance-agent.py) | [📖](https://praison.ai/docs/agents/finance) |
| 购物 Agent | [示例](examples/python/agents/shopping-agent.py) | [📖](https://praison.ai/docs/agents/shopping) |
| 推荐 Agent | [示例](examples/python/agents/recommendation-agent.py) | [📖](https://praison.ai/docs/agents/recommendation) |
| Wikipedia Agent | [示例](examples/python/agents/wikipedia-agent.py) | [📖](https://praison.ai/docs/agents/wikipedia) |
| 编程 Agent | [示例](examples/python/agents/programming-agent.py) | [📖](https://praison.ai/docs/agents/programming) |
| 数学 Agent | [示例](examples/python/agents/math-agent.py) | [📖](https://praison.ai/docs/features/mathagent) |
| Markdown Agent | [示例](examples/python/agents/markdown-agent.py) | [📖](https://praison.ai/docs/agents/markdown) |
| 提示词扩展 Agent | — | [📖](https://praison.ai/docs/agents/prompt-expander) |

</details>

<details>
<summary><strong>🎨 媒体与多模态</strong></summary>

| 功能 | 示例 | 文档 |
|------|:----:|:----:|
| 图像生成 Agent | [示例](examples/python/image/image-agent.py) | [📖](https://praison.ai/docs/features/image-generation) |
| 图像转文本 Agent | [示例](examples/python/agents/image-to-text-agent.py) | [📖](https://praison.ai/docs/agents/image-to-text) |
| 视频 Agent | [示例](examples/python/agents/video-agent.py) | [📖](https://praison.ai/docs/agents/video) |
| 摄像头集成 | [示例](examples/python/camera/) | [📖](https://praison.ai/docs/features/camera-integration) |

</details>

<details>
<summary><strong>🔌 协议与集成</strong></summary>

| 功能 | 示例 | 文档 |
|------|:----:|:----:|
| MCP 传输方式 | [示例](examples/python/mcp/mcp-transports-overview.py) | [📖](https://praison.ai/docs/mcp/transports) |
| WebSocket MCP | [示例](examples/python/mcp/websocket-mcp.py) | [📖](https://praison.ai/docs/mcp/sse-transport) |
| MCP 安全 | [示例](examples/python/mcp/mcp-security.py) | [📖](https://praison.ai/docs/mcp/transports) |
| MCP 断点续传 | [示例](examples/python/mcp/mcp-resumability.py) | [📖](https://praison.ai/docs/mcp/sse-transport) |
| MCP 配置管理 | [文档](https://praison.ai/docs/cli/mcp) | [📖](https://praison.ai/docs/cli/mcp) |
| LangChain 集成 Agent | [示例](examples/python/general/langchain_example.py) | [📖](https://praison.ai/docs/features/langchain) |

</details>

<details>
<summary><strong>🛡️ 安全与控制</strong></summary>

| 功能 | 示例 | 文档 |
|------|:----:|:----:|
| 安全护栏（Guardrails） | [示例](examples/python/guardrails/comprehensive-guardrails-example.py) | [📖](https://praison.ai/docs/concepts/guardrails) |
| 人工审批 | [示例](examples/python/general/human_approval_example.py) | [📖](https://praison.ai/docs/concepts/approval) |
| 规则与指令 | [文档](https://praison.ai/docs/features/rules) | [📖](https://praison.ai/docs/features/rules) |

</details>

<details>
<summary><strong>⚙️ 高级特性</strong></summary>

| 功能 | 示例 | 文档 |
|------|:----:|:----:|
| 异步与并行处理 | [示例](examples/python/general/async_example.py) | [📖](https://praison.ai/docs/features/async) |
| 并行化 | [示例](examples/python/general/parallelisation.py) | [📖](https://praison.ai/docs/features/parallelisation) |
| 重复执行 Agent | [示例](examples/python/concepts/repetitive-agents.py) | [📖](https://praison.ai/docs/features/repetitive) |
| Agent 交接（Handoffs） | [示例](examples/python/handoff/handoff_basic.py) | [📖](https://praison.ai/docs/concepts/handoffs) |
| 有状态 Agent | [示例](examples/python/stateful/workflow-state-example.py) | [📖](https://praison.ai/docs/features/stateful-agents) |
| 自主工作流 | [示例](examples/python/general/autonomous-agent.py) | [📖](https://praison.ai/docs/concepts/autonomy) |
| 结构化输出 Agent | [示例](examples/python/general/structured_agents_example.py) | [📖](https://praison.ai/docs/features/structured) |
| 模型路由 | [示例](examples/python/agents/router-agent-cost-optimization.py) | [📖](https://praison.ai/docs/features/model-router) |
| 提示词缓存 | [示例](https://github.com/MervinPraison/PraisonAI/blob/main/examples/caching/00_agent_caching_basic.py) | [📖](https://praison.ai/docs/features/model-capabilities) |
| 快速上下文（Fast Context） | [示例](examples/context/00_agent_fast_context_basic.py) | [📖](https://praison.ai/docs/features/fast-context) |

</details>

<details>
<summary><strong>🛠️ 工具与配置</strong></summary>

| 功能 | 示例 | 文档 |
|------|:----:|:----:|
| 100+ 自定义工具 | [示例](examples/python/general/tools_example.py) | [📖](https://praison.ai/docs/tools/tools) |
| YAML 配置 | [示例](examples/cookbooks/yaml/secondary_market_research_agents.yaml) | [📖](https://praison.ai/docs/developers/agents-playbook) |
| 100+ LLM 支持 | [示例](examples/python/providers/openai/openai_gpt4_example.py) | [📖](https://praison.ai/docs/models) |
| 回调 Agent | [示例](examples/python/general/advanced-callback-systems.py) | [📖](https://praison.ai/docs/concepts/hooks) |
| Hooks | [示例](https://github.com/MervinPraison/PraisonAI/blob/main/examples/hooks/basic_hooks.py) | [📖](https://praison.ai/docs/concepts/hooks) |
| 中间件系统 | [示例](examples/middleware/basic_middleware.py) | [📖](https://praison.ai/docs/features/middleware) |
| 可配置模型 | [示例](examples/middleware/configurable_model.py) | [📖](https://praison.ai/docs/features/configurable-model) |
| 速率限制器 | [示例](examples/middleware/rate_limiter.py) | [📖](https://praison.ai/docs/features/rate-limiter) |
| 注入工具状态 | [示例](examples/middleware/injected_state.py) | [📖](https://praison.ai/docs/features/injected-state) |
| 影子 Git 检查点 | [示例](https://github.com/MervinPraison/PraisonAI/blob/main/examples/checkpoints/basic_checkpoints.py) | [📖](https://praison.ai/docs/features/checkpoints) |
| 后台任务 | [示例](examples/background/basic_background.py) | [📖](https://praison.ai/docs/features/background-tasks) |
| 策略引擎 | [示例](examples/policy/basic_policy.py) | [📖](https://praison.ai/docs/features/policy-engine) |
| 思考预算 | [示例](examples/thinking/basic_thinking.py) | [📖](https://praison.ai/docs/features/thinking-budgets) |
| 输出风格 | [示例](https://github.com/MervinPraison/PraisonAI/blob/main/examples/output_ux/basic_output_example.py) | [📖](https://praison.ai/docs/features/output-styles) |
| 上下文压缩 | [示例](examples/compaction/basic_compaction.py) | [📖](https://praison.ai/docs/features/context-compaction) |

</details>

<details>
<summary><strong>📊 监控与管理</strong></summary>

| 功能 | 示例 | 文档 |
|------|:----:|:----:|
| 会话管理 | [示例](examples/python/sessions/comprehensive-session-management.py) | [📖](https://praison.ai/docs/concepts/session-management) |
| 自动保存会话 | [文档](https://praison.ai/docs/cli/session) | [📖](https://praison.ai/docs/cli/session) |
| 上下文历史 | [文档](https://praison.ai/docs/cli/session) | [📖](https://praison.ai/docs/cli/session) |
| 可观测遥测 | [示例](examples/python/telemetry/production-telemetry-example.py) | [📖](https://praison.ai/docs/features/telemetry) |
| Langfuse 链路追踪 | [文档](https://praison.ai/docs/observability/langfuse) | [📖](https://praison.ai/docs/observability/langfuse) |
| 项目文档（`.praison/docs/`） | [文档](https://praison.ai/docs/cli/docs) | [📖](https://praison.ai/docs/cli/docs) |
| AI 提交信息 | [文档](https://praison.ai/docs/cli/commit) | [📖](https://praison.ai/docs/cli/commit) |
| 提示词中的 @引用 | [文档](https://praison.ai/docs/cli/mentions) | [📖](https://praison.ai/docs/cli/mentions) |

</details>

<details>
<summary><strong>🖥️ CLI 功能</strong></summary>

| 功能 | 示例 | 文档 |
|------|:----:|:----:|
| 斜杠命令 | [示例](examples/python/cli/slash_commands_example.py) | [📖](https://praison.ai/docs/cli/slash-commands) |
| 自主模式 | [示例](examples/python/cli/autonomy_modes_example.py) | [📖](https://praison.ai/docs/cli/autonomy-modes) |
| 成本追踪 | [示例](examples/python/cli/cost_tracking_example.py) | [📖](https://praison.ai/docs/cli/cost-tracking) |
| 仓库结构图 | [示例](examples/python/cli/repo_map_example.py) | [📖](https://praison.ai/docs/cli/repo-map) |
| 交互式 TUI | [示例](examples/python/cli/interactive_tui_example.py) | [📖](https://praison.ai/docs/cli/interactive-tui) |
| Git 集成 | [示例](examples/python/cli/git_integration_example.py) | [📖](https://praison.ai/docs/cli/git-integration) |
| 沙箱执行 | [示例](examples/python/cli/sandbox_execution_example.py) | [📖](https://praison.ai/docs/cli/sandbox-execution) |
| CLI 对比 | [示例](examples/compare/cli_compare_basic.py) | [📖](https://praison.ai/docs/cli/compare) |
| 性能分析/基准测试 | [文档](https://praison.ai/docs/cli/profile) | [📖](https://praison.ai/docs/cli/profile) |
| 自动模式 | [文档](https://praison.ai/docs/cli/auto) | [📖](https://praison.ai/docs/cli/auto) |
| 初始化（Init） | [文档](https://praison.ai/docs/cli/init) | [📖](https://praison.ai/docs/cli/init) |
| 文件输入 | [文档](https://praison.ai/docs/cli/file-input) | [📖](https://praison.ai/docs/cli/file-input) |
| 终态 Agent | [文档](https://praison.ai/docs/cli/final-agent) | [📖](https://praison.ai/docs/cli/final-agent) |
| 最大 Token 数 | [文档](https://praison.ai/docs/cli/max-tokens) | [📖](https://praison.ai/docs/cli/max-tokens) |

</details>

<details>
<summary><strong>🧪 评测</strong></summary>

| 功能 | 示例 | 文档 |
|------|:----:|:----:|
| 准确率评测 | [示例](examples/eval/accuracy_example.py) | [📖](https://praison.ai/docs/cli/eval) |
| 性能评测 | [示例](examples/eval/performance_example.py) | [📖](https://praison.ai/docs/cli/eval) |
| 可靠性评测 | [示例](examples/eval/reliability_example.py) | [📖](https://praison.ai/docs/cli/eval) |
| 准则评测 | [示例](examples/eval/criteria_example.py) | [📖](https://praison.ai/docs/cli/eval) |

</details>

<details>
<summary><strong>🎯 Agent 技能</strong></summary>

| 功能 | 示例 | 文档 |
|------|:----:|:----:|
| 技能管理 | [示例](examples/skills/basic_skill_usage.py) | [📖](https://praison.ai/docs/concepts/skills) |
| 自定义技能 | [示例](examples/skills/custom_skill_example.py) | [📖](https://praison.ai/docs/concepts/skills) |

</details>

<details>
<summary><strong>⏰ 7×24 定时调度</strong></summary>

| 功能 | 示例 | 文档 |
|------|:----:|:----:|
| Agent 调度器 | [示例](examples/python/scheduled_agents/news_checker_live.py) | [📖](https://praison.ai/docs/cli/scheduler) |

</details>

</details>

---

## 性能

PraisonAI 将框架开销控制在微秒级：在 2026-10-15 的测试中，创建一个 `Agent`（含 1 个工具、不调用 LLM）平均仅需 **46 μs**，在多 Agent 场景下相较模型延迟几乎可以忽略不计。

| 性能指标 | PraisonAI | 测试环境 |
|----------|-----------|----------|
| 平均 Agent 实例化耗时（1 个工具，1000 次迭代） | **46 μs** | 2026-10-15 · praisonaiagents 1.7.12 |

测试方法、对比数据与复现方式：[benchmarks/BENCHMARK_RESULTS.md](https://github.com/MervinPraison/PraisonAI/blob/main/src/praisonai-agents/benchmarks/BENCHMARK_RESULTS.md) · [文档](https://praison.ai/docs/developers/benchmarks)

---

---

## Langfuse 链路追踪

```bash
pip install "praisonai[langfuse]"
praisonai langfuse
```

<p align="center">
  <img src=".github/images/langfuse.png" alt="PraisonAI Langfuse 链路追踪" width="800" />
</p>

---

## 视频教程

通过我们系统的视频系列学习 PraisonAI：

<details>
<summary><strong>查看全部 22 个视频教程</strong></summary>

| 主题 | 视频 |
|------|------|
| 具备自我反思能力的 AI Agent | [![Self Reflection](https://img.youtube.com/vi/vLXobEN2Vc8/0.jpg)](https://www.youtube.com/watch?v=vLXobEN2Vc8) |
| 推理数据生成 Agent | [![Reasoning Data](https://img.youtube.com/vi/fUT332Y2zA8/0.jpg)](https://www.youtube.com/watch?v=fUT332Y2zA8) |
| 具备推理能力的 AI Agent | [![Reasoning](https://img.youtube.com/vi/KNDVWGN3TpM/0.jpg)](https://www.youtube.com/watch?v=KNDVWGN3TpM) |
| 多模态 AI Agent | [![Multimodal](https://img.youtube.com/vi/hjAWmUT1qqY/0.jpg)](https://www.youtube.com/watch?v=hjAWmUT1qqY) |
| AI Agent 工作流 | [![Workflow](https://img.youtube.com/vi/yWTH44QPl2A/0.jpg)](https://www.youtube.com/watch?v=yWTH44QPl2A) |
| 异步 AI Agent | [![Async](https://img.youtube.com/vi/VhVQfgo00LE/0.jpg)](https://www.youtube.com/watch?v=VhVQfgo00LE) |
| 轻量 Mini AI Agent | [![Mini](https://img.youtube.com/vi/OkvYp5aAGSg/0.jpg)](https://www.youtube.com/watch?v=OkvYp5aAGSg) |
| 具备记忆能力的 AI Agent | [![Memory](https://img.youtube.com/vi/1hVfVxvPnnQ/0.jpg)](https://www.youtube.com/watch?v=1hVfVxvPnnQ) |
| 重复执行 Agent | [![Repetitive](https://img.youtube.com/vi/dAYGxsjDOPg/0.jpg)](https://www.youtube.com/watch?v=dAYGxsjDOPg) |
| 入门介绍 | [![Introduction](https://img.youtube.com/vi/Fn1lQjC0GO0/0.jpg)](https://www.youtube.com/watch?v=Fn1lQjC0GO0) |
| 工具概览 | [![Tools Overview](https://img.youtube.com/vi/XaQRgRpV7jo/0.jpg)](https://www.youtube.com/watch?v=XaQRgRpV7jo) |
| 自定义工具 | [![Custom Tools](https://img.youtube.com/vi/JSU2Rndh06c/0.jpg)](https://www.youtube.com/watch?v=JSU2Rndh06c) |
| Firecrawl 集成 | [![Firecrawl](https://img.youtube.com/vi/UoqUDcLcOYo/0.jpg)](https://www.youtube.com/watch?v=UoqUDcLcOYo) |
| 用户界面 | [![UI](https://img.youtube.com/vi/tg-ZjNl3OCg/0.jpg)](https://www.youtube.com/watch?v=tg-ZjNl3OCg) |
| Crawl4AI 集成 | [![Crawl4AI](https://img.youtube.com/vi/KAvuVUh0XU8/0.jpg)](https://www.youtube.com/watch?v=KAvuVUh0XU8) |
| 对话界面 | [![Chat](https://img.youtube.com/vi/sw3uDqn2h1Y/0.jpg)](https://www.youtube.com/watch?v=sw3uDqn2h1Y) |
| 编程界面 | [![Code](https://img.youtube.com/vi/_5jQayO-MQY/0.jpg)](https://www.youtube.com/watch?v=_5jQayO-MQY) |
| Mem0 集成 | [![Mem0](https://img.youtube.com/vi/KIGSgRxf1cY/0.jpg)](https://www.youtube.com/watch?v=KIGSgRxf1cY) |
| 模型训练 | [![Training](https://img.youtube.com/vi/aLawE8kwCrI/0.jpg)](https://www.youtube.com/watch?v=aLawE8kwCrI) |
| 实时语音界面 | [![Realtime](https://img.youtube.com/vi/frRHfevTCSw/0.jpg)](https://www.youtube.com/watch?v=frRHfevTCSw) |
| 通话界面 | [![Call](https://img.youtube.com/vi/m1cwrUG2iAk/0.jpg)](https://www.youtube.com/watch?v=m1cwrUG2iAk) |
| 推理过程提取 Agent | [![Reasoning Extract](https://img.youtube.com/vi/2PPamsADjJA/0.jpg)](https://www.youtube.com/watch?v=2PPamsADjJA) |

</details>

---

## 参与贡献

欢迎贡献代码！Fork 本仓库、创建分支并提交 PR → [贡献指南](https://github.com/MervinPraison/PraisonAI/blob/main/CONTRIBUTING.md)。

---

## 常见问题与故障排查

<details>
<summary><strong>展开常见问题与故障排查</strong></summary>

<details>
<summary><strong>ModuleNotFoundError: No module named 'praisonai'</strong></summary>

安装完整包：
```bash
pip install praisonai
```

如果只使用核心库，请安装 `pip install praisonaiagents` 并改从 `praisonaiagents` 导入。

</details>

<details>
<summary><strong>未找到 API 密钥 / 认证错误</strong></summary>

请确认已正确设置 API 密钥：
```bash
export OPENAI_API_KEY=your_key_here
```

其他模型提供商的配置方式见[模型文档](https://praison.ai/docs/models)。

</details>

<details>
<summary><strong>如何使用本地模型（Ollama）？</strong></summary>

```bash
# Start Ollama and pull a model
ollama serve
ollama pull llama3.2
```

```python
from praisonai import Agent

agent = Agent(instructions="You are a helpful assistant", llm="ollama/llama3.2")
agent.start("Why is the sky blue?")
```

`ollama/` 前缀用于启用 Ollama 专属适配逻辑 —— 包括小型本地模型所需的工具调用修复、工具结果格式化与流式传输规则。也可以通过环境变量设置：

```bash
export OPENAI_MODEL_NAME=ollama/llama3.2
```

仅设置 `OPENAI_BASE_URL` 是不够的：如果未指定模型名，默认会将 OpenAI 的 `gpt-6-luna` 发给 Ollama，从而返回 `404 model 'gpt-6-luna' not found`。请务必明确指定模型名。

如需指向非默认主机，可传入 `base_url=` 或设置 `OLLAMA_HOST`：

```python
agent = Agent(instructions="...", llm="ollama/llama3.2", base_url="http://192.168.1.10:11434")
```

其他本地运行时同理 —— 使用 `lm_studio/`、`vllm/` 与 `hosted_vllm/` 并传入对应服务的 `base_url`。

更多详情参阅[模型文档](https://praison.ai/docs/models)。

</details>

<details>
<summary><strong>如何将对话持久化到数据库？</strong></summary>

使用 `db` 参数：
```python
from praisonai import Agent, db

agent = Agent(
    name="Assistant",
    memory={
        "db": db(database_url="postgresql://localhost/mydb"),
        "session_id": "my-session",
    },
)
```

支持的数据库列表见[持久化文档](https://praison.ai/docs/databases/overview)。

</details>

<details>
<summary><strong>如何启用 Agent 记忆？</strong></summary>

```python
from praisonai import Agent

agent = Agent(
    name="Assistant",
    # Enables file-based memory (no extra deps!)
    memory={"user_id": "user123"},
)
```

更多配置项见[记忆文档](https://praison.ai/docs/concepts/memory)。

</details>

<details>
<summary><strong>如何同时运行多个 Agent？</strong></summary>

```python
from praisonai import Agent, Agents

agent1 = Agent(instructions="Research topics")
agent2 = Agent(instructions="Summarize findings")
agents = Agents(agents=[agent1, agent2])
agents.start()
```

更多示例见 [Agents 文档](https://praison.ai/docs/concepts/agents)。

</details>

<details>
<summary><strong>如何使用 MCP 工具？</strong></summary>

```python
from praisonai import Agent, MCP

agent = Agent(
    tools=MCP("npx @modelcontextprotocol/server-memory")
)
```

所有传输协议选项见 [MCP 文档](https://praison.ai/docs/mcp/transports)。

</details>

</details>

### 获取帮助

- 📚 [完整文档](https://praison.ai/docs)
- 🐛 [提交问题](https://github.com/MervinPraison/PraisonAI/issues)
- 💬 [社区讨论](https://github.com/MervinPraison/PraisonAI/discussions)

---

<div align="center">
  <p><strong>Made with ❤️ by the PraisonAI Team</strong></p>
  <p>
    <a href="https://praison.ai/docs">📚 文档</a> •
    <a href="https://github.com/MervinPraison/PraisonAI">GitHub</a> •
    <a href="https://youtube.com/@MervinPraison">▶️ YouTube</a> •
    <a href="https://x.com/MervinPraison">𝕏 X</a> •
    <a href="https://linkedin.com/in/mervinpraison">💼 LinkedIn</a>
  </p>
</div>

---

## 最新动态

| 更新项 | 说明 |
|:--|:--|
| **六大产品，同一框架** | Bot、Code、MCP 与 Train 现已支持独立安装：`pip install praisonai-bot`、`praisonai-code`、`praisonai-mcp`、`praisonai-train`。`pip install praisonai` 仍会安装全部组件。 |
| **[`praisonai connect`](https://praison.ai/docs/cli/mcp)** | 一条命令将你的 Agent 与 85 个工具接入 Cursor、VS Code、Claude Desktop、Claude Code、Codex、Zed 等 22 款 MCP 客户端。 |
| **[Replay](https://praison.ai/docs/features/replay)** | 录制任意 Agent 运行过程，支持逐步回放、从指定节点重跑，或导出为 HTML、Mermaid 或 OpenTelemetry。 |
| **[Dashboard](https://praison.ai/docs/concepts/claw)** | 提供 Chat + Canvas、输入框语音麦克风，以及面向 MCP 客户端的 Connect 连接页。`pip install "praisonai[dashboard]"` |
| **[v4.8.0](https://github.com/MervinPraison/PraisonAI/releases/tag/v4.8.0)** | 安全加固版本。过去 12 个月累计发布 608 个版本。 |

## Star 历史

[![Star History Chart](https://api.star-history.com/svg?repos=MervinPraison/PraisonAI&type=Date)](https://star-history.com/#MervinPraison/PraisonAI&Date)
