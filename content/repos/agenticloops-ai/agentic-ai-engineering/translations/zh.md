<div align="center">

<!-- ![AI Agents Engineering](.docs/banner.png) -->

<!-- Keep these links. Translations will automatically update with the README. -->
[English](https://zdoc.app/en/agenticloops-ai/agentic-ai-engineering) |
[Deutsch](https://zdoc.app/de/agenticloops-ai/agentic-ai-engineering) |
[Español](https://zdoc.app/es/agenticloops-ai/agentic-ai-engineering) |
[français](https://zdoc.app/fr/agenticloops-ai/agentic-ai-engineering) |
[日本語](https://zdoc.app/ja/agenticloops-ai/agentic-ai-engineering) |
[한국어](https://zdoc.app/ko/agenticloops-ai/agentic-ai-engineering) |
[Português](https://zdoc.app/pt/agenticloops-ai/agentic-ai-engineering) |
[中文](https://zdoc.app/zh/agenticloops-ai/agentic-ai-engineering)

[![GitHub stars](https://img.shields.io/github/stars/agenticloops-ai/agentic-ai-engineering?style=for-the-badge&logo=github&color=e3b341&labelColor=191919)](https://github.com/agenticloops-ai/agentic-ai-engineering/stargazers)
[![Website](https://img.shields.io/badge/Website-agenticloops.ai-green?style=for-the-badge&logo=googlechrome&logoColor=white)](https://agenticloops.ai)
[![Substack](https://img.shields.io/badge/Substack-Blogs_&_Newsletter-orange?style=for-the-badge&logo=substack&logoColor=white)](https://agenticloopsai.substack.com)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Connect-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/company/agenticloops-ai)
[![Follow @agenticloops_ai](https://img.shields.io/badge/Follow%20%40agenticloops__ai-black?style=for-the-badge&logo=x&logoColor=white)](https://x.com/agenticloops_ai)

</div>

# Agentic AI Engineering
**构建 AI 智能体是工程，而不是魔法。别再只读关于智能体的文章了，动手造一个吧。**

<img align="right" width="400" src=".docs/agentic-loop.gif" alt="智能体循环：提示词与系统提示词、工具模式一同进入上下文，LLM 进行推理并执行工具，结果追加回上下文，循环往复直到能够给出回答" />

这个仓库面向希望理解 **Claude Code**、**Claude Cowork**、**Codex** 和 **GitHub Copilot** 等热门智能体背后原理，并想亲手打造一个的工程师。

- 🔁 **完整路径** — 从你的第一次 LLM 调用到生产级评测框架（Eval Harness）
- 🧱 **没有花哨框架** — 只有 LLM API、几个工具和一个循环
- 🌱 **无需 AI/ML 先修经验** — 只要有 Python 基础和**好奇心**就足够了

💡 **这个周末就动手做一个。** 你对智能体的理解会胜过读 100 篇博客文章。

如果觉得有帮助，点一颗 ⭐️ Star 能让我们知道方向对了。欢迎加入 [💬 讨论](https://github.com/agenticloops-ai/agentic-ai-engineering/discussions) 或提交 [🐛 Issue](https://github.com/agenticloops-ai/agentic-ai-engineering/issues) —— 你的反馈会直接塑造我们接下来的构建内容。

<br clear="both" />

## 🎯 为什么是这个仓库？

- 📦 **第一性原理，没有黑盒。** 在引入任何框架_之前_，你会从零构建智能体循环、工具执行器、记忆层和评测框架。先弄懂每层抽象究竟隐藏了什么，再决定是否让框架替你隐藏它。
- ⚡ **一条命令即可运行。** `uv run --directory <tutorial> python <script>.py`。不用折腾 conda，也不用四处找 Jupyter 内核。
- 🔬 **拆解生产级智能体。** [_Disassembling AI Agents_](https://agenticloopsai.substack.com) Substack 系列文章逆向拆解了 Claude Code、GitHub Copilot 和 OpenCode。你可以先读懂真实智能体如何运作，再在这里亲手重建这些模块。

## ❓ 为什么要学这些？
智能体工程能力就是新一代的数据结构面试。我们**从第一性原理出发**进行教学——在引入任何框架之前，由你亲手写出循环、工具调用、记忆和评测。没有魔法，没有黑盒，只有按发明顺序呈现的基础原语。

<table>
<tr>
<td width="22%" align="center" valign="middle">
<a href="https://ghuntley.com"><img src="https://avatars.githubusercontent.com/u/127353?v=4" width="72" alt="Geoffrey Huntley" /></a>
<br/>
<b>Geoffrey Huntley</b>
<br/>
<sub><a href="https://ghuntley.com/ralph/">Ralph Wiggum</a> 作者</sub>
</td>
<td width="78%" valign="middle">
<em>你们当中究竟有多少人能真正拉出白板给我写一个智能体？你能给我画出推理循环（inferencing loop）吗？</em>
<br/>
<b><em>如果你连这个都不知道，你的职业生涯就危险了。</em></b>
<br/>
<em>什么是工具调用（tool call）？如果你不知道，就必须去学清楚它以及所有这些基本功。我更倾向于录用知道什么是工具调用、推理循环如何运转并能上白板讲解的候选人——就像过去我们会要求“给我写个链表、把这个数据结构反转一下”一样。</em>
<br/>
<em><b>这已经成为基础常识</b>，因为现在来面试的候选人已经能答出这些内容了。</em>
<br/>
<a href="https://www.youtube.com/clip/UgkxNl2grro6BiM_x9bGSH_xMOSl32fxvthr">▶️ 2026 年软件工程师必须具备的基础技能与知识</a>
</td>
</tr>
</table>

**所有答案都在这个仓库里。** 什么是工具调用、推理循环如何运作、上下文里装了什么——你不仅能读到答案，还会从 [01 - 基础篇](01-foundations/README.md) 开始亲手把它们写出来。下一次面试，站在白板前画出循环的人就是你。

## ⚡ 60 秒快速开始

```bash
brew install uv   # or: pipx install uv
git clone https://github.com/agenticloops-ai/agentic-ai-engineering.git
cd agentic-ai-engineering
cp .env.example .env   # add your Anthropic and/or OpenAI keys

uv run --directory 01-foundations/01-simple-llm-call python 01_llm_call_anthropic.py
```

就是这么简单。每篇教程都是自包含且幂等的——你可以从任意章节切入。完整环境配置请参阅 [SETUP.md](SETUP.md)。或者直接 [在 Codespaces 中打开](https://codespaces.new/agenticloops-ai/agentic-ai-engineering)，完全跳过本地配置。

---

### 🎓 [01 - 基础篇](01-foundations/README.md) ![new](https://img.shields.io/badge/new-brightgreen)

迈出第一步——从单次 API 调用到完全自主的智能体循环。从零构建一切，彻底理解底层究竟发生了什么。

1. **[简单 LLM 调用](01-foundations/01-simple-llm-call/)** — 带 Token 统计的第一次 API 调用
2. **[提示词工程](01-foundations/02-prompt-engineering/)** — 引导模型行为
3. **[对话](01-foundations/03-chat/)** — 带消息历史的交互式对话
4. **[工具使用](01-foundations/04-tool-use/)** — 启用函数调用能力
5. **[智能体循环](01-foundations/05-agent-loop/)** — 自主调用工具的智能体
6. **[代码库导航器](01-foundations/06-codebase-navigator/)** ![🏆 capstone](https://img.shields.io/badge/🏆_capstone-blue) — 集成 RAG、工具与记忆的增强型 LLM

### 🧩 [02 - 高效智能体模式](02-effective-agents/README.md) ![new](https://img.shields.io/badge/new-brightgreen)

区分玩具 Demo 与真正智能体的架构模式。基于 Anthropic 的《[Building Effective Agents](https://www.anthropic.com/engineering/building-effective-agents)》——学习何时该串联、路由、并行或委派。

1. **[提示词链](02-effective-agents/01-prompt-chaining/)** — 顺序多步流水线
2. **[路由](02-effective-agents/02-routing/)** — 对输入分类并分发至专用处理器
3. **[并行化](02-effective-agents/03-parallelization/)** — 扇出/扇入、并行工具调用
4. **[编排器-工作者](02-effective-agents/04-orchestrator-workers/)** — 动态任务拆解
5. **[评估器-优化器](02-effective-agents/05-evaluator-optimizer/)** — 自我审视与迭代优化
6. **[人在回路](02-effective-agents/06-human-in-the-loop/)** — 审批关卡、人工升级与反馈
7. **[内容撰写智能体](02-effective-agents/07-content-writer/)** ![🏆 capstone](https://img.shields.io/badge/🏆_capstone-blue) — 综合运用所有智能体工作流模式的完整智能体

### 🧬 [03 - 进阶技术](03-advanced-techniques/README.md) ![new](https://img.shields.io/badge/new-brightgreen)

智能体走出原型阶段后会立刻遇到的工程实战问题。上下文、成本、记忆、多模态、安全性——通过教程逐一攻克。

1. **[结构化输出](03-advanced-techniques/01-structured-output/)** — JSON 模式、Schema 与受限生成
2. **[流式传输](03-advanced-techniques/02-streaming/)** — SSE、逐 Token 输出、流式工具调用
3. **[上下文工程](03-advanced-techniques/03-context-engineering/)** — 窗口策略、摘要压缩、工具上下文
4. **[成本优化](03-advanced-techniques/04-cost-optimization/)** — 提示词缓存、模型路由
5. **[记忆系统](03-advanced-techniques/05-memory/)** — 短期记忆、长期记忆与记忆检查
6. **[RAG 技术](03-advanced-techniques/06-rag-techniques/)** — 混合检索、智能体化检索
7. **[多模态](03-advanced-techniques/07-multimodal/)** — 视觉、图像生成与音频
8. **[安全护栏](03-advanced-techniques/08-guardrails/)** — 输入/输出过滤与安全模式

### 🧪 [04 - 测试与评测](04-testing-evaluation/README.md) ![new](https://img.shields.io/badge/new-brightgreen)

智能体具有非确定性——测试它们需要换一种思路。在上线前衡量质量、捕捉回归并建立信心。

1. **[智能体单元测试](04-testing-evaluation/01-unit-testing-agents/)** — Mock LLM 与确定性测试
2. **[评测（Evals）](04-testing-evaluation/02-evals/)** — 准确率、质量与回归基准
3. **[链路追踪与调试](04-testing-evaluation/03-tracing-debugging/)** — 开发阶段的可观测性
4. **[红队测试与安全](04-testing-evaluation/04-red-teaming-safety/)** — 对抗性测试与安全护栏
5. **[基准测试](04-testing-evaluation/05-benchmarking/)** — 模型、提示词与架构的横向对比
6. **[评测框架](04-testing-evaluation/06-eval-frameworks/)** — 集成 Promptfoo、Braintrust、Langfuse
7. **[评测框架实战](04-testing-evaluation/07-eval-harness/)** ![🏆 capstone](https://img.shields.io/badge/🏆_capstone-blue) — 融合全部技术的完整评测流水线

### 🔁 [05 - 循环工程](05-loop-engineering/README.md) ![coming soon](https://img.shields.io/badge/coming%20soon-orange)

接管裸智能体循环并加以驯服。技能（Skills）、钩子（Hooks）、沙盒隔离、MCP、子智能体与上下文压缩——每次聚焦一个控制面——把简陋的循环打造成真正可扩展的智能体。

1. **[技能（Skills）](05-loop-engineering/01-skills/)** — 文件系统 Agent Skills 与渐进式披露
2. **[钩子与生命周期](05-loop-engineering/02-hooks-lifecycle/)** — 拦截工具调用前后及停止事件
3. **[沙盒隔离](05-loop-engineering/03-sandboxing/)** — 带资源限制隔离智能体运行的代码
4. **[MCP 集成](05-loop-engineering/04-mcp/)** — 从 MCP 服务器发现工具并发布自己的工具
5. **[子智能体与委派](05-loop-engineering/05-subagents/)** — 在隔离上下文中生成子循环
6. **[上下文压缩](05-loop-engineering/06-context-compaction/)** — 在长运行循环中压缩历史记录
7. **[可扩展智能体](05-loop-engineering/07-extensible-agent/)** ![🏆 capstone](https://img.shields.io/badge/🏆_capstone-blue) — 组合 Hooks + 沙盒 + MCP + 子智能体 + 上下文压缩

### 🏗️ [06 - 主流框架](06-frameworks/README.md) ![coming soon](https://img.shields.io/badge/coming%20soon-orange)

一个智能体，十种实现。用每种框架构建同一套系统，亲手对比它们的权衡与取舍。

1. **[无框架](06-frameworks/01-no-framework/)** — 原生 SDK 基线
2. **[Pi](06-frameworks/02-pi/)** - 极简 Agent Harness
3. **[LangGraph](06-frameworks/03-langgraph/)** — 基于图的编排
4. **[Pydantic AI](06-frameworks/04-pydantic-ai/)** — 类型安全的智能体
5. **[Google ADK](06-frameworks/05-google-adk/)** — Google 的 Agent Development Kit
6. **[AWS Strands](06-frameworks/06-aws-strands/)** — AWS 智能体 SDK
7. **[CrewAI](06-frameworks/07-crewai/)** — 基于角色的多智能体协作
8. **[AutoGen](06-frameworks/08-autogen/)** — 多智能体对话
9. **[LlamaIndex](06-frameworks/09-llamaindex/)** — 以数据为中心的智能体
10. **[Semantic Kernel](06-frameworks/10-semantic-kernel/)** — Microsoft AI 编排框架

### 🏭 [07 - 生产实践](07-production/README.md) ![coming soon](https://img.shields.io/badge/coming%20soon-orange)

跨越“在我的笔记本上能跑”和“大规模稳定运行”之间的鸿沟。涵盖原则、部署、监控、成本控制与安全。

1. **[12-Factor Agents](07-production/01-twelve-factor-agents/)** — 生产级智能体的设计原则
2. **[部署策略](07-production/02-deployment-strategies/)** — 容器、Serverless 与扩缩容
3. **[监控与可观测性](07-production/03-monitoring-observability/)** — 生产环境中的指标、日志与链路追踪
4. **[成本优化](07-production/04-cost-optimization/)** — Token 预算、缓存与模型路由
5. **[安全与护栏](07-production/05-security-guardrails/)** — 鉴权、沙盒与注入防御
6. **[错误处理与韧性](07-production/06-error-handling-resilience/)** — 重试、降级与优雅退化


## 🗂️ 教程结构

教程按从基础到进阶递进的**模块**（`01-foundations`、`02-effective-agents`）组织。每个模块包含按顺序编号、承上启下的**教程**。在每个教程目录中，你会看到：

- **Python 脚本** ![Python](https://img.shields.io/badge/Python-3.11+-3776AB?logo=python&logoColor=white) - 演示核心概念的自包含、可直接运行的示例
- **README.md** - 详细讲解、代码走读与学习目标

你可以单独运行某个脚本，也可以从头到尾遵循完整的学习路径。每个模块末尾都有一个 ![🏆 capstone](https://img.shields.io/badge/🏆_capstone-blue) 综合项目，把本模块的所有概念整合成一个生产风格的智能体。

## 📚 配套阅读

教程教你动手构建。我们的 [Substack](https://agenticloopsai.substack.com) 先帮你建立心智模型——从智能体真实运作原理的基础入门开始，随后拆解你每天都在使用的真实生产级智能体。**读文章、开教程、重建模式。**

[**How Agents Work: The Patterns Behind the Magic**](https://agenticloopsai.substack.com/p/how-agents-work-the-patterns-behind) - 从第一性原理剖析核心智能体循环。四种模式层级（单次调用 → 单工具 → ReAct → 规划）、系统提示词作为行为设计的角色，以及作为外层循环的 Ralph Mode。如果打开仓库前你只读一篇文章，就读这篇。对应模块 → `01-foundations`。

## 💜 支持我们

如果你觉得这个项目有帮助，欢迎支持我们：

[![Sponsor](https://img.shields.io/badge/Sponsor-Support_Us-ea4aaa?logo=githubsponsors&logoColor=white)](https://github.com/sponsors/agenticloops-ai)
## 💬 常见问题（FAQ）

**找不到模块？** 请在对应课程目录中运行 `uv sync`。

**API 报错或鉴权失败？** 根据你运行的示例，你需要 [Anthropic](https://console.anthropic.com/)、[OpenAI](https://platform.openai.com/) 或两者的 API 密钥。详情请参阅 [SETUP.md](SETUP.md)。


## ⚖️ 许可证

本项目基于 MIT 许可证开源——详情请参阅 [LICENSE](LICENSE) 文件。
