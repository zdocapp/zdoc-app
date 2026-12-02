<div align="center">
  <img src="assets/banner.jpg" alt="Awesome Harness Evolution" width="100%">
  <h1>Awesome Harness Evolution</h1>
  <p>关于智能体（Agent）Harness 及其自动化演进研究的阅读清单。</p>
  <p>
    <a href="https://awesome.re"><img src="https://awesome.re/badge.svg" alt="Awesome"></a>
    <a href="LICENSE"><img src="https://img.shields.io/badge/License-CC0-lightgrey.svg" alt="License: CC0"></a>
    <a href="https://github.com/wannabeyourfriend/awesome-harness-evolution/stargazers"><img src="https://img.shields.io/github/stars/wannabeyourfriend/awesome-harness-evolution?style=social" alt="GitHub Stars"></a>
    <a href="https://github.com/wannabeyourfriend/awesome-harness-evolution/network/members"><img src="https://img.shields.io/github/forks/wannabeyourfriend/awesome-harness-evolution?style=social" alt="GitHub Forks"></a>
    <a href="https://github.com/wannabeyourfriend/awesome-harness-evolution/commits/main"><img src="https://img.shields.io/github/last-commit/wannabeyourfriend/awesome-harness-evolution" alt="Last Commit"></a>
  </p>
  <p>
    <a href="https://zdoc.app/de/wannabeyourfriend/awesome-harness-evolution">Deutsch</a> |
    <a href="https://zdoc.app/en/wannabeyourfriend/awesome-harness-evolution">English</a> |
    <a href="https://zdoc.app/es/wannabeyourfriend/awesome-harness-evolution">Español</a> |
    <a href="https://zdoc.app/fr/wannabeyourfriend/awesome-harness-evolution">Français</a> |
    <a href="https://zdoc.app/ja/wannabeyourfriend/awesome-harness-evolution">日本語</a> |
    <a href="https://zdoc.app/ko/wannabeyourfriend/awesome-harness-evolution">한국어</a> |
    <a href="https://zdoc.app/pt/wannabeyourfriend/awesome-harness-evolution">Português</a> |
    <a href="https://zdoc.app/ru/wannabeyourfriend/awesome-harness-evolution">Русский</a> |
    <a href="https://zdoc.app/zh/wannabeyourfriend/awesome-harness-evolution">中文</a>
  </p>
</div>

**智能体 Harness（Agent Harness）** 是围绕语言模型构建的运行时脚手架：包括提示词组装、工具接口、上下文管理、控制循环、子智能体编排、记忆以及输出解析。在模型固定不变的情况下，它往往是对端到端智能体性能影响更大的杠杆；[作为变量的 Harness](#the-harness-as-a-variable) 汇总了那些固定模型并改变 Harness 的基准测试。直到 2025 年，它几乎完全依赖人工工程构建。

---

## 研究时间线

<p align="center">
  <a href="assets/research-timeline.svg"><img src="assets/research-timeline.png" alt="2022 年至 2026 年 9 月期间精选的 Harness 演进研究，按首次提交时间与研究方向分组" width="100%"></a>
</p>

<p align="center"><em>Harness 演进研究时间线：上方为基础、训练与评估；下方为 Harness 演进方法。</em></p>

<details>
<summary>机构徽标与来源说明</summary>

[论文所属机构来源](assets/timeline-affiliations.json) · [徽标来源](assets/institutions.json)。徽标版权归各自所有者所有。

</details>

---

## 目录

- [🗺️ 研究时间线](#research-timeline)
- [🏛️ 基础理论](#foundations)
  - [♾️ 自指演进脉络](#self-referential-lineage)
- [🧬 Harness 演进](#harness-evolution)
  - [🔍 预先搜索与优化](#ahead-of-time-search--optimization)
  - [🔄 测试时与在线演进](#test-time--online-evolution)
  - [🌀 元 Harness 与递归演进](#meta-harness--recursive-evolution)
  - [🛠️ 修复、诊断与归因](#repair-diagnosis--attribution)
- [🔗 模型–Harness 协同演进](#modelharness-co-evolution)
- [🎓 面向 Harness 工程的模型训练](#training-models-for-harness-engineering)
  - [✏️ Harness 编辑策略](#harness-editing-policies)
  - [🛠️ 原生 Harness 强化学习基础设施](#harness-native-rl-infrastructure)
  - [⚖️ Harness–权重联合优化](#joint-harnessweight-optimization)
  - [🧭 学习型编排与拓扑](#learned-orchestration--topology)
  - [🏗️ 自动化智能体设计与脚手架重写](#automated-agent-design--scaffold-rewriting)
- [🧩 Harness 原语](#harness-primitives)
  - [🔄 智能体循环与控制](#agent-loop--control)
  - [📦 上下文传递与压缩](#context-delivery--compaction)
  - [🧠 记忆与状态](#memory--state)
  - [🔧 工具接口](#tool-interfaces)
  - [🔌 技能（Skills）](#skills)
  - [⚙️ 编排与子智能体](#orchestration--sub-agents)
- [📐 架构与实证研究](#architecture--empirical-studies)
- [📊 基准与评估](#benchmarks--evaluation)
  - [🔬 作为变量的 Harness](#the-harness-as-a-variable)
  - [🛠️ Harness 工程能力](#harness-engineering-capability)
  - [🧪 智能体任务基准](#agentic-task-benchmarks)
- [⚖️ 证据与批判](#evidence--critique)
- [🌍 环境与环境演进](#environments--environment-evolution)
- [🏭 现实世界中的 Harness 与基础设施](#real-world-harnesses--infrastructure)
- [🔭 综述](#surveys)
- [✍️ 立场论文与技术博客](#position-papers--technical-blogs)
  - [📜 奠基文本](#founding-texts)
  - [🔧 实践中的 Harness 演进](#harness-evolution-in-practice)
  - [🧱 上下文与工具工程](#context-and-tool-engineering)
  - [📄 立场论文](#position-papers)
- [📚 相关 Awesome 清单](#related-awesome-lists)
- [🤝 贡献](#contributing)
- [📄 许可证](#license)

---

## 基础理论

定义性与脉络性工作：什么是 Harness，以及最早实现自我改进脚手架的程序。

1. 什么使 Harness 成为 Harness：智能体 Harness 的充分必要条件（What makes a harness a harness: necessary and sufficient conditions for an agent harness）。[[论文]](https://arxiv.org/abs/2606.10106) `arXiv 2026-06`
1. Harness 工程：编程智能体的剖析、架构与演进——对十一个系统的源码研究（Harness Engineering: Anatomy, Architecture, and Evolution of Coding Agents — A Source-Code Study of Eleven Systems）。[[论文]](https://arxiv.org/abs/2609.00006) `arXiv 2026-09`
1. ReAct：在语言模型中协同推理与行动（ReAct: Synergizing Reasoning and Acting in Language Models）。[[论文]](https://arxiv.org/abs/2210.03629) `arXiv 2022-10`
1. 自教式优化器（STOP）：递归自我改进的代码生成（Self-Taught Optimizer (STOP): Recursively Self-Improving Code Generation）。[[论文]](https://arxiv.org/abs/2310.02304) `arXiv 2023-10`
1. 达尔文哥德尔机：自我改进智能体的开放式演进（Darwin Gödel Machine: Open-Ended Evolution of Self-Improving Agents）。[[论文]](https://arxiv.org/abs/2505.22954) `arXiv 2025-05`
1. LLM 智能体中的外部化：记忆、技能、协议与 Harness 工程的统一综述（Externalization in LLM Agents: A Unified Review of Memory, Skills, Protocols and Harness Engineering）。[[论文]](https://arxiv.org/abs/2604.08224) `arXiv 2026-04`
1. 代码即智能体 Harness（Code as Agent Harness）。[[论文]](https://arxiv.org/abs/2605.18747) `arXiv 2026-05`
1. 自然语言智能体 Harness（Natural-Language Agent Harnesses）。[[论文]](https://arxiv.org/abs/2603.25723) `arXiv 2026-03`
1. 智能体学习其运行时：作为训练时语义的解释器持久性（Agents Learn Their Runtime: Interpreter Persistence as Training-Time Semantics）。[[论文]](https://arxiv.org/abs/2603.01209) `arXiv 2026-03`


<details>
<summary>阅读笔记——作者、机制与证据</summary>

- **What makes a harness a harness: necessary and sufficient conditions for an agent harness** — Macedo, 2026-06。指出“harness”一词已变得多义（有时指交付的产品，有时指评估脚手架），并提出了四个充分必要条件，对照 Claude Code、Codex CLI、Aider、Cline、OpenHands 和 SWE-agent 进行了检验。是目前最直接的界定标准。
- **Harness Engineering: Anatomy, Architecture, and Evolution of Coding Agents — A Source-Code Study of Eleven Systems** — Barbaste 等，2026-09。将十一个生产级编程智能体逆向工程为一套通用的 Harness 解剖结构（循环、工具、上下文管理、安全控制、编排、扩展接口）。对于确定*可编辑表面*究竟包含什么（即任何演进方法必须作用的对象）提供了目前最好的实证基础。
- **ReAct: Synergizing Reasoning and Acting in Language Models** — Yao 等，2022-10。几乎所有 Harness 都实现的 Thought/Action/Observation 循环。历史定位：该循环正是 Harness 演进如今所编辑的固定基底。
- **Self-Taught Optimizer (STOP): Recursively Self-Improving Code Generation** — Zelikman 等，2023-10。一个能够改进自身脚手架的脚手架程序，是整个研究脉络最早的直接先驱。
- **Darwin Gödel Machine: Open-Ended Evolution of Self-Improving Agents** — Zhang 等，2025-05。基于存档的开放式自我修改，其中模型保持冻结，Harness 自我编辑。它是 Harness 演进中被引用最多的源头，也是“被自我修改的制品是脚手架而非权重”的最清晰陈述。
- **Externalization in LLM Agents: A Unified Review of Memory, Skills, Protocols and Harness Engineering** — Zhou 等，2026-04。将智能体进展框定为“从权重到上下文再到 Harness”的迁移，并将 Harness 工程与记忆、技能和协议并列为外部化维度。
- **Code as Agent Harness** — Ning 等，2026-05。将代码定位为智能体推理、行动与验证的操作基底，而不仅仅是输出，按“接口 → 机制 → 跨共享代码制品的扩展”组织。清晰论证了*为何*可执行 Harness 具有纯提示词脚手架所不具备的可演进性。
- **Natural-Language Agent Harnesses** — Pan 等，2026-03。将控制逻辑外部化为由共享运行时执行的可移植自然语言制品，使 Harness 设计能够被检查、版本化和迁移，而不是埋藏在定制控制器代码中。
- **Agents Learn Their Runtime: Interpreter Persistence as Training-Time Semantics** — May 等，2026-03。隔离解释器状态持久性的对照实验：部署时的持久性与模型训练时语义不匹配会导致约 80% 的缺失变量错误或约 3.5× 的 token 开销。证明某些 Harness 选择是需要遵守的已学语义，而非自由参数。

</details>

### 自指演进脉络

1. 作为可优化图的语言智能体（Language Agents as Optimizable Graphs）。[[论文]](https://arxiv.org/abs/2402.16823) `arXiv 2024-02`
1. 哥德尔智能体：用于递归自我改进的自指智能体框架（Gödel Agent: A Self-Referential Agent Framework for Recursive Self-Improvement）。[[论文]](https://arxiv.org/abs/2410.04444) `arXiv 2024-10`
1. SGM：用于风险可控递归自我修改的统计哥德尔机（SGM: A Statistical Gödel Machine for Risk-Controlled Recursive Self-Modification）。[[论文]](https://arxiv.org/abs/2510.10232) `arXiv 2025-10`
1. 红皇后哥德尔机：智能体及其评估器的协同演进（The Red Queen Gödel Machine: Co-Evolving Agents and Their Evaluators）。[[论文]](https://arxiv.org/abs/2606.26294) `arXiv 2026-06`
1. 孟德尔哥德尔机：通过比较演进实现递归自我改进的编程智能体（Mendel Gödel Machine: Recursive Self-Improving Coding Agents via Comparative Evolution）。[[论文]](https://arxiv.org/abs/2608.07645) `arXiv 2026-08`


<details>
<summary>阅读笔记——作者、机制与证据</summary>

- **Language Agents as Optimizable Graphs** — Zhuge 等，2024-02。GPTSwarm 将智能体建模为计算图，并同时优化节点提示词*与*图连接结构，是将拓扑视为可搜索对象的起点。
- **Gödel Agent: A Self-Referential Agent Framework for Recursive Self-Improvement** — Yin 等，2024-10。智能体仅在高层提示词引导下修改自身逻辑，无需预定义的优化例程。
- **SGM: A Statistical Gödel Machine for Risk-Controlled Recursive Self-Modification** — Wu 等，2025-10。用置信度检验和全局错误预算替代哥德尔机的形式化证明，仅在优越性得到认证时才接纳自我编辑。是对“何时可以安全保留自我编辑”的形式化回答。
- **The Red Queen Gödel Machine: Co-Evolving Agents and Their Evaluators** — Iacob 等，2026-06。通过让评估器与智能体协同演进，挑战所有其他自我改进循环所依赖的“固定验证器”假设。包含固定评审器会过度接受的直接证据。
- **Mendel Gödel Machine: Recursive Self-Improving Coding Agents via Comparative Evolution** — Liu 等，2026-08。在克隆式自我修改中加入多任务变异与跨谱系杂交，并给出加性适应度地形下的收敛性证明。

</details>

---

## Harness 演进

### 预先搜索与优化

在部署前通过搜索或外层优化循环找到最优 Harness。

1. JIT-Agent：通过即时 Harness 演进扩展 Harness 智能（JIT-Agent: Scaling Harness Intelligence via Just-in-Time Harness Evolution）。[[论文]](https://arxiv.org/abs/2608.25593) `arXiv 2026-08`
1. Meta-Harness：模型 Harness 的端到端优化（Meta-Harness: End-to-End Optimization of Model Harnesses）。[[论文]](https://arxiv.org/abs/2603.28052) `arXiv 2026-03`
1. AutoHarness：通过自动合成代码 Harness 改进 LLM 智能体（AutoHarness: improving LLM agents by automatically synthesizing a code harness）。[[论文]](https://arxiv.org/abs/2603.03329) `arXiv 2026-03`
1. 智能体 Harness 工程：可观测性驱动的编程智能体 Harness 自动演进（Agentic Harness Engineering: Observability-Driven Automatic Evolution of Coding-Agent Harnesses）。[[论文]](https://arxiv.org/abs/2604.25850) `arXiv 2026-04`
1. HARBOR：自动化 Harness 优化（HARBOR: Automated Harness Optimization）。[[论文]](https://arxiv.org/abs/2604.20938) `arXiv 2026-04`
1. HarnessCompass：引导自动 Harness 演进走向通用且高效的智能体 Harness（HarnessCompass: Guiding Automatic Harness Evolution toward Generalizable and Effective Agent Harnesses）。[[论文]](https://arxiv.org/abs/2608.01918) `arXiv 2026-08`
1. StarHarness：面向企业环境使用分层搜索演进 Harness（StarHarness: Evolving Harnesses with Stratified Search for Enterprise Environments）。[[论文]](https://arxiv.org/abs/2608.24804) `arXiv 2026-08`
1. DarwinX：通过自然选择演进智能体 Harness（DarwinX: Evolving Agent Harnesses Through Natural Selection）。[[论文]](https://arxiv.org/abs/2608.07545) `arXiv 2026-08`
1. HarnessBank：面向智能体 Harness 自我演进的带门控验证语义基因库搜索（HarnessBank: Semantic Gene-Bank Search with Gated Verification for Agent-Harness Self-Evolution）。[[论文]](https://arxiv.org/abs/2607.13683) `arXiv 2026-07`
1. AutoSaddler：基于智能体执行轨迹的持久更新实现自动 Harness 优化（AutoSaddler: Automatic Harness Optimization with Durable Updates from Agent Execution Traces）。[[论文]](https://arxiv.org/abs/2608.23041) `arXiv 2026-08`
1. Ecdysis：高效且有效的 LLM 智能体运行时 Harness 训练（Ecdysis: Efficient and Effective Training of Runtime Harnesses for LLM Agents）。[[论文]](https://arxiv.org/abs/2609.11677) `arXiv 2026-09`
1. HarnessX：可组合、自适应且可演进的智能体 Harness 铸造厂（HarnessX: A Composable, Adaptive, and Evolvable Agent Harness Foundry）。[[论文]](https://arxiv.org/abs/2606.14249) `arXiv 2026-06`
1. 更好的 Harness，更小的模型：通过自动 Harness 适配构建成本降低 90% 的智能体（Better Harnesses, Smaller Models: Building 90% Cheaper Agents via Automated Harness Adaptation）。[[论文]](https://arxiv.org/abs/2607.08938) `arXiv 2026-07`
1. 基于有效反馈算力的智能体 Harness 缩放定律（Scaling Laws for Agent Harnesses via Effective Feedback Compute）。[[论文]](https://arxiv.org/abs/2605.29682) `arXiv 2026-05`
1. 更聪明地验证，更深入地演进：通过行为感知验证实现高效 Harness 演进（Verify Smarter, Evolve Further: Efficient Harness Evolution through Behavior-Aware Verification）。[[论文]](https://arxiv.org/abs/2608.27311) `arXiv 2026-08`
1. AutoRef：面向智能体多参考图像生成的 Harness 优化（AutoRef: Harness Optimization for Agentic Multi-Reference Image Generation）。[[论文]](https://arxiv.org/abs/2609.35530) `arXiv 2026-09`


<details>
<summary>阅读笔记——作者、机制与证据</summary>

- **JIT-Agent: Scaling Harness Intelligence via Just-in-Time Harness Evolution** — Zhang 等，2026-08。训练一个 Harness 模型，在固定四模块协议下将 Harness 形式化为可由机器生成的制品，为任意现成的智能体 LLM 即时合成任务自适应 Harness。报告了在 DeepSearchQA、PinchBench 和 OdysseyBench 上的收益，且生成的 Harness 可与成熟运行时相媲美。
- **Meta-Harness: End-to-End Optimization of Model Harnesses** — Lee 等，2026-03。针对决定向模型存储、检索和呈现什么内容的代码进行外层循环优化，动机是现有文本优化器在此场景下对反馈的压缩过于激进。
- **AutoHarness: improving LLM agents by automatically synthesizing a code harness** — Lou 等，2026-03。根据工具模式和任务规范合成运行时约束代码，动机源于具体的失败数据（Gemini-2.5-Flash 在 Kaggle GameArena 国际象棋比赛中 78% 的败局来自非法走法）。将约束执行从静态模式验证推进到合成代码守卫。
- **Agentic Harness Engineering: Observability-Driven Automatic Evolution of Coding-Agent Harnesses** — Lin 等，2026-04。用于演进编程智能体 Harness 的闭环，指出了使自动化变得困难的三个障碍：跨可编辑组件的异构动作空间、体积过大而难以归因的轨迹，以及效果难以隔离的编辑。可观测性是其提出的解决方案。
- **HARBOR: Automated Harness Optimization** — Sengupta & Wang，2026-04。认为 Harness 设计（上下文压缩、工具缓存、语义记忆、轨迹复用、推测性工具预测）是一流的机器学习问题，因为在长程智能体中 Harness 在代码行数和运维复杂度上占据主导地位。
- **HarnessCompass: Guiding Automatic Harness Evolution toward Generalizable and Effective Agent Harnesses** — Zhang 等，2026-08。识别了现有自动 Harness 演进中的两种失败模式（对演进任务过拟合，以及完全依赖轨迹衍生信号），并加入引导机制加以对抗。
- **StarHarness: Evolving Harnesses with Stratified Search for Enterprise Environments** — Esakkiraja 等，2026-08。按基线失败模式对搜索进行分层，并在模型权重固定的情况下严格分离提议者可见、提议者不可见和留出测试任务集。这是该脉络中最严格的训练/留出隔离。
- **DarwinX: Evolving Agent Harnesses Through Natural Selection** — Zhang 等，2026-08。基于种群而非单谱系的 Harness 搜索，配有保留并扩展契约和重组存档。其明确动机是解决循环内代理分数与留出性能之间的差距。
- **HarnessBank: Semantic Gene-Bank Search with Gated Verification for Agent-Harness Self-Evolution** — Luo 等，2026-07。将 Harness 演进视为检索加验证：建立一个带门控验证的可复用 Harness 编辑库，而非每轮从头提议。
- **AutoSaddler: Automatic Harness Optimization with Durable Updates from Agent Execution Traces** — Park 等，2026-08。将 Harness 改进框定为基于失败小批量的离线学习（轨迹诊断、结构化代码补丁、验证门控选择），使更新持久而非被动反应。
- **Ecdysis: Efficient and Effective Training of Runtime Harnesses for LLM Agents** — Yue 等，2026-09。使用跨实例失败的批量聚合来区分模型特定缺陷与 Harness 层面缺陷，这正是每个 Harness 训练器面临的归因难题。
- **HarnessX: A Composable, Adaptive, and Evolvable Agent Harness Foundry** — Chen 等，2026-06。与其说是一种方法，不如说是一个铸造厂：将组合、适配与演进结合起来，旨在解决每个新模型或新任务仍需定制脚手架且执行轨迹很少被提炼回改进中的困境。
- **Better Harnesses, Smaller Models: Building 90% Cheaper Agents via Automated Harness Adaptation** — Yang 等，2026-07。将失败模式映射到 Harness 适配策略，目标是成本而非峰值准确率。这是“Harness 选择可在一定程度上替代模型规模”的最强成本侧证据。
- **Scaling Laws for Agent Harnesses via Effective Feedback Compute** — Zhang 等，2026-05。认为原始测试时支出无法区分有效反馈与冗余交互，并提出将有效反馈算力作为可测量的指标。
- **Verify Smarter, Evolve Further: Efficient Harness Evolution through Behavior-Aware Verification** — Xu 等，2026-08。直击该领域的主要算力瓶颈：验证候选 Harness 编辑的成本。
- **AutoRef: Harness Optimization for Agentic Multi-Reference Image Generation** — Oshima 等，2026-09。AutoRef 不重新训练图像生成器，而是自动优化围绕它们的智能体 Harness。通过改进提示词、多样化草稿生成、失败诊断、修订与选择，在冻结模型下大幅提升了多参考图像生成效果。

</details>

### 测试时与在线演进

1. TTHE：测试时 Harness 演进（TTHE: Test-Time Harness Evolution）。[[论文]](https://arxiv.org/abs/2607.08124) `arXiv 2026-07`
1. 自适应 Auto-Harness：智能体系统在开放式任务流上部署的持续自我改进（Adaptive Auto-Harness: Sustained Self-Improvement for Agentic System Deployment on Open-Ended Task Streams）。[[论文]](https://arxiv.org/abs/2606.01770) `arXiv 2026-06`
1. Self-Harness：自我改进的 Harness（Self-Harness: Harnesses That Improve Themselves）。[[论文]](https://arxiv.org/abs/2606.09498) `arXiv 2026-06`
1. 在黑暗中演进智能体：通过自我偏好的回顾性 Harness 优化（Evolving Agents in the Dark: Retrospective Harness Optimization via Self-Preference）。[[论文]](https://arxiv.org/abs/2606.05922) `arXiv 2026-06`
1. EvolveNet：面向智能体自我改进的协同 Harness 演进（EvolveNet: Collaborative Harness Evolution for Agent Self-Improvement）。[[论文]](https://arxiv.org/abs/2608.04968) `arXiv 2026-08`
1. 分层自我改进：面向特定任务可演进智能体 Harness 的框架（Hierarchical Self-Improvement: A Framework for Task-Specific Evolvable Agent Harnesses）。[[论文]](https://arxiv.org/abs/2608.08466) `arXiv 2026-08`
1. 持续 Harness：自我改进基础智能体的在线适配（Continual Harness: Online Adaptation for Self-Improving Foundation Agents）。[[论文]](https://arxiv.org/abs/2605.09998) `arXiv 2026-05`
1. 适配接口而非模型：确定性 LLM 智能体的运行时 Harness 适配（Adapting the Interface, Not the Model: Runtime Harness Adaptation for Deterministic LLM Agents）。[[论文]](https://arxiv.org/abs/2605.22166) `arXiv 2026-05`
1. 使用离线强化学习学习控制 LLM 智能体 Harness（Learning to Control LLM Agent Harnesses with Offline Reinforcement Learning）。[[论文]](https://arxiv.org/abs/2607.05458) `arXiv 2026-07`
1. PILOT in the Loop：长程智能体的实时自我改进（PILOT in the Loop: Live Self-Improvement for Long-Horizon Agents）。[[论文]](https://arxiv.org/abs/2608.26530) `arXiv 2026-08`
1. 面向长程智能体 Harness 的递归经验-工作记忆演进（Recursive Experiential-Working Memory Evolution for Long-Horizon Agent Harnesses）。[[论文]](https://arxiv.org/abs/2608.24876) `arXiv 2026-08`
1. Harness 持续学习：超越模型参数的持续适配（Harness Continual Learning: Continual Adaptation Beyond Model Parameters）。[[论文]](https://arxiv.org/abs/2608.19013) `arXiv 2026-08`
1. Living-Harness 是交互式智能体演进器（Living-Harness Is an Interactive-Agent Evolver）。[[论文]](https://arxiv.org/abs/2607.26598) `arXiv 2026-07`
1. EvoUndo：LLM 智能体 Harness 的可恢复性约束自我演进（EvoUndo: Recoverability-Constrained Self-Evolution for LLM Agent Harnesses）。[[论文]](https://arxiv.org/abs/2608.28363) `arXiv 2026-08`
1. DemoEvolve：通过演示克服智能体 Harness 演进中的稀疏反馈（DemoEvolve: Overcoming Sparse Feedback in Agentic Harness Evolution with Demonstrations）。[[论文]](https://arxiv.org/abs/2605.24539) `arXiv 2026-05`
1. DREvo：为 Harness 自我演进提炼重校准的历史经验（DREvo: Distilling Recalibrated Historical Experience for Harness Self-Evolution）。[[论文]](https://arxiv.org/abs/2607.26722) `arXiv 2026-07`
1. HarnessEvolve：从参考轨迹中学习以实现可靠的智能体自我演进（HarnessEvolve: Learning from Reference Trajectories for Reliable Agent Self-Evolution）。[[论文]](https://arxiv.org/abs/2609.00829) `arXiv 2026-09`
1. RobustSGPO：智能体 Harness 演进的搜索空间控制（RobustSGPO: Search-Space Control for Agent Harness Evolution）。[[论文]](https://arxiv.org/abs/2609.09646) `arXiv 2026-09`
1. 从通用智能体到根因分析专家：用于根因分析的自演进 Harness（From General Agents to RCA Experts: A Self-Evolving Harness for Root Cause Analysis）。[[论文]](https://arxiv.org/abs/2608.25661) `arXiv 2026-08`


<details>
<summary>阅读笔记——作者、机制与证据</summary>

- **TTHE: Test-Time Harness Evolution** — Nie 等，2026-07。认为在部署前优化 Harness 并将其冻结会限制适应能力，转而在测试时演进可执行 Harness。这是对“预先（AOT）vs 测试时”划分最清晰的陈述之一。
- **Adaptive Auto-Harness: Sustained Self-Improvement for Agentic System Deployment on Open-Ended Task Streams** — Liu 等，2026-06。指出 A-Evolve、GEPA 和 Meta-Harness 等自动 Harness 系统是在固定离线基准上评估的，而真实部署面临的是历史不断增长、需求异构的开放式任务流。
- **Self-Harness: Harnesses That Improve Themselves** — Zhang 等，2026-06。运行一个迭代式的“挖掘弱点 → 提议 Harness → 验证提议”循环，无需人类工程师或更强的监督智能体，其动机是有效的 Harness 设计具有模型特异性，因此无法靠人工规模化。
- **Evolving Agents in the Dark: Retrospective Harness Optimization via Self-Preference** — Pan 等，2026-06。移除了几乎所有 Harness 优化方法所假设的真值验证集，改用对回顾性轨迹的自我偏好。适用于目标任务不存在标注数据的场景。
- **EvolveNet: Collaborative Harness Evolution for Agent Self-Improvement** — Nie 等，2026-08。挑战所有执行经验都应路由至单一优化器的假设，转而协同演进一个 Harness 网络。
- **Hierarchical Self-Improvement: A Framework for Task-Specific Evolvable Agent Harnesses** — Zhou，2026-08。为每个任务族配备专属 Harness，通过固定注入接缝热插拔，并根据环境反馈重写，整个过程中模型保持冻结。
- **Continual Harness: Online Adaptation for Self-Improving Foundation Agents** — Karten 等，2026-05。面向长程部分可观测环境的具身智能体，在*单个回合内*进行无重置的在线 Harness 适配。是最明确的“在运行期间而非运行之间适配”的论文。
- **Adapting the Interface, Not the Model: Runtime Harness Adaptation for Deterministic LLM Agents** — Xu 等，2026-05。将运行时接口适配定位为以模型为中心的智能体训练的更廉价补充。
- **Learning to Control LLM Agent Harnesses with Offline Reinforcement Learning** — Yi & Song，2026-07。将 Harness 操作形式化为有限视野的 Harness MDP，在 LLM 保持冻结的情况下由轻量级控制器选择结构化执行动作。是对 Harness 操作最明确的控制论刻画。
- **PILOT in the Loop: Live Self-Improvement for Long-Horizon Agents** — Xiao 等，2026-08。在执行过程中直接从经验中改进，而不仅仅在回合结束后进行。
- **Recursive Experiential-Working Memory Evolution for Long-Horizon Agent Harnesses** — Yu 等，2026-08。专门针对记忆与上下文管理组件，动机是不断增长的历史会掩盖任务状态并导致技能调用错位。
- **Harness Continual Learning: Continual Adaptation Beyond Model Parameters** — Kang 等，2026-08。将持续学习重新框定为发生在 Harness 中而非权重中，是整个清单的一个有用概念锚点。
- **Living-Harness Is an Interactive-Agent Evolver** — Du 等，2026-07。针对回合后失败因经验未回流至 Harness 而反复出现的问题，将演进改为持续进行而非按轮次进行。
- **EvoUndo: Recoverability-Constrained Self-Evolution for LLM Agent Harnesses** — Sah 等，2026-08。加入可恢复性约束，使有害的 Harness 编辑可撤销，是同一循环的安全视角。
- **DemoEvolve: Overcoming Sparse Feedback in Agentic Harness Evolution with Demonstrations** — Che 等，2026-05。将 Harness 演进研究为样本高效的快速适配，并注入演示以应对稀疏标量反馈。
- **DREvo: Distilling Recalibrated Historical Experience for Harness Self-Evolution** — Guo 等，2026-07。压缩并重校准历史经验，而非原始重放，与“将所有轨迹保留在文件系统中”的默认做法形成对照。
- **HarnessEvolve: Learning from Reference Trajectories for Reliable Agent Self-Evolution** — Jiang 等，2026-09。将 Harness 编辑锚定在参考轨迹上，针对困扰自我演进循环的不可靠、无依据编辑问题。
- **RobustSGPO: Search-Space Control for Agent Harness Evolution** — Zhao 等，2026-09。约束*搜索空间*而非提议策略，使编辑范围与操作选择不像语义梯度优化那样无约束。
- **From General Agents to RCA Experts: A Self-Evolving Harness for Root Cause Analysis** — Huang 等，2026-08。一个生产领域垂直案例：用于根因分析的自演进 Harness，通过演进 Harness 而非权重使通用智能体专业化。

</details>

### 元 Harness 与递归演进

演进循环本身成为优化的对象。

1. 你将构建的最后一个 Harness（The Last Harness You'll Ever Build）。[[论文]](https://arxiv.org/abs/2604.21003) `arXiv 2026-04`
1. SKIMIX：面向动态 Harness 工程的带技能混合的多智能体 Harness 时缩放（SKIMIX: Multi-Agent Harness-Time Scaling with Skill Mixture for Dynamic Harness Engineering）。[[论文]](https://arxiv.org/abs/2607.27994) `arXiv 2026-07`
1. Harness 手册：让演进中的智能体 Harness 可读、可导航且可编辑（Harness Handbook: Making Evolving Agent Harnesses Readable,Navigable, and Editable）。[[论文]](https://arxiv.org/abs/2607.13285) `arXiv 2026-07`
1. AutoDesign：面向长程智能体设计的元 Harness 优化（AutoDesign: Meta-Harness Optimization for Long-Horizon Agentic Design）。[[论文]](https://arxiv.org/abs/2608.13560) `arXiv 2026-08`
1. MOSS：自主智能体系统中通过源码级重写实现自我演进（MOSS: Self-Evolution through Source-Level Rewriting in Autonomous Agent Systems）。[[论文]](https://arxiv.org/abs/2605.22794) `arXiv 2026-05`


<details>
<summary>阅读笔记——作者、机制与证据</summary>

- **The Last Harness You'll Ever Build** — Seong 等，2026-04。将内层 Harness 演进循环嵌套在外层元演进循环中。这是递归框架最清晰的陈述，也是最直接引发“这真的会复利叠加吗？”批判的论文。
- **SKIMIX: Multi-Agent Harness-Time Scaling with Skill Mixture for Dynamic Harness Engineering** — Luo，2026-07。将 Harness 工程框定为在多个编辑智能体上采用技能混合的测试时缩放问题。
- **Harness Handbook: Making Evolving Agent Harnesses Readable,Navigable, and Editable** — Wang 等，2026-07。将 Harness 的*可读性*视为自动编辑的瓶颈，与可观测性路径形成互补。
- **AutoDesign: Meta-Harness Optimization for Long-Horizon Agentic Design** — Luo 等，2026-08。将元 Harness 优化从编程和问答扩展到长程多模态设计任务。
- **MOSS: Self-Evolution through Source-Level Rewriting in Autonomous Agent Systems** — Cai 等，2026-05。在源码级别重写整个智能体系统，理由是已部署的智能体系统否则是静态的，重复出现的失败在人工发布更新前会持续存在。

</details>

### 修复、诊断与归因

演进后的 Harness 会损坏。在修复之前，必须先知道哪里坏了。

1. 从失败轨迹到可靠的 LLM 智能体：诊断与修复 Harness 缺陷（From Failed Trajectories to Reliable LLM Agents: Diagnosing and Repairing Harness Flaws）。[[论文]](https://arxiv.org/abs/2606.06324) `arXiv 2026-06`
1. Harness-R1：从智能体失败轨迹中学习编辑可执行运行时 Harness（Harness-R1: Learning to Edit Executable Runtime Harnesses from Agent Failure Trajectories）。[[论文]](https://arxiv.org/abs/2608.02276) `arXiv 2026-08`
1. 模型还是 Harness？面向智能体失败定位的交互中心分类法（Model or Harness? An Interaction-Centric Taxonomy for Localizing Agent Failures）。[[论文]](https://arxiv.org/abs/2607.28802) `arXiv 2026-07`
1. 别怪大语言模型：智能体 Harness 演进如何塑造编程智能体质量（Don't Blame the Large Language Model: How Agent Harness Evolution Shapes Coding Agent Quality）。[[论文]](https://arxiv.org/abs/2607.03691) `arXiv 2026-07`


<details>
<summary>阅读笔记——作者、机制与证据</summary>

- **From Failed Trajectories to Reliable LLM Agents: Diagnosing and Repairing Harness Flaws** — Chen 等，2026-06。构建 Harness 感知的轨迹表示，将运行时步骤关联到塑造它们的制品，然后应用带回归感知验证的作用域修复算子。指出既有方法在未先诊断哪个组件出错的情况下就修改 Harness。
- **Harness-R1: Learning to Edit Executable Runtime Harnesses from Agent Failure Trajectories** — Shao 等，2026-08。以失败为条件、生命周期感知的 Harness 编辑：模型从其产生的失败中学习编辑可执行 Harness。这是*训练*而非仅仅提示 Harness 工程师的最清晰实例。
- **Model or Harness? An Interaction-Centric Taxonomy for Localizing Agent Failures** — Raj 等，2026-07。用于判定失败归属于模型还是 Harness 的归因分类法，即整个演进循环所依赖的诊断层。
- **Don't Blame the Large Language Model: How Agent Harness Evolution Shapes Coding Agent Quality** — Sghaier 等，2026-07。实证研究，量化编程智能体质量方差中有多少是由 Harness 驱动而非模型驱动的。建议与批判章节对照阅读。

</details>

---

## 模型–Harness 协同演进

拒绝固定模型的工作。Harness 成为训练时对象，因为它决定了模型从哪些轨迹中学习。

1. 递归 Harness 自我改进（Recursive Harness Self-Improvement）。[[论文]](https://arxiv.org/abs/2607.15524) `arXiv 2026-07`
1. WHALE：Harness–权重联合优化的简洁配方（WHALE: A Simple Recipe for Joint Harness-Weight Optimization）。[[论文]](https://arxiv.org/abs/2609.00196) `arXiv 2026-09`
1. HarnessForge：面向自适应智能体系统的 Harness 与策略联合演进（HarnessForge: Joint Harness and Policy Evolution for Adaptive Agent Systems）。[[论文]](https://arxiv.org/abs/2606.01779) `arXiv 2026-06`
1. HELIX：面向递归自我改进的模型–Harness 协同演进（HELIX: Model-Harness Co-evolution for Recursive Self-Improvement）。[[论文]](https://arxiv.org/abs/2608.13951) `arXiv 2026-08`
1. 协同演进 Harness 与模型：同策略纠偏帮助较弱模型在模仿学习失效处迎头赶上（Co-Evolving Harnesses and Models: On-Policy Correction Helps Weaker Models Catch Up Where Imitation Fails）。[[论文]](https://arxiv.org/abs/2609.09134) `arXiv 2026-09`
1. SafeEvolve：面向安全对齐的基于智能体经验的 Harness–策略协同演进（SafeEvolve: Harness-Policy Co-Evolution from Agent Experience for Safety Alignment）。[[论文]](https://arxiv.org/abs/2609.02786) `arXiv 2026-09`
1. 面向执行轨迹推理时对齐的 Harness（Harnesses for Inference-Time Alignment over Execution Trajectories）。[[论文]](https://arxiv.org/abs/2605.21516) `arXiv 2026-05`
1. Ornith-1.0：面向智能体编程的自脚手架大语言模型（Ornith-1.0: Self-Scaffolding LLMs for Agentic Coding）。[[博客]](https://ornith.ai/ornith_1_0.html) `Blog 2026-06`
1. Ornith-1.5：从自脚手架到自我改进（Ornith-1.5: From Self-Scaffolding to Self-Improvement）。[[博客]](https://ornith.ai/ornith_1_5.html) `Blog 2026-08`


<details>
<summary>阅读笔记——作者、机制与证据</summary>

- **Recursive Harness Self-Improvement** — Lee 等，2026-07。提出 Harness 在环学习（harness-in-the-loop learning）：Harness 是生成数据的组件，其轨迹塑造未来的基础模型，因此应同时针对轨迹质量与即时性能进行优化。
- **WHALE: A Simple Recipe for Joint Harness-Weight Optimization** — Kim 等，2026-09。联合优化 Harness 与模型权重，认为孤立优化任何一方都会错失性能空间。与 Meta-Harness 共享作者，将其定位为后续研究方向。
- **HarnessForge: Joint Harness and Policy Evolution for Adaptive Agent Systems** — Chen 等，2026-06。联合演进 Harness 与策略，报告优于仅 Harness 与仅策略基线的收益，并论证 Harness–策略兼容性本身至关重要。
- **HELIX: Model-Harness Co-evolution for Recursive Self-Improvement** — Fan & Huang，2026-08。将协同演进明确框定为递归自我改进。
- **Co-Evolving Harnesses and Models: On-Policy Correction Helps Weaker Models Catch Up Where Imitation Fails** — Yu 等，2026-09。发现 Harness 协同演进中的同策略纠偏对较弱模型帮助尤为显著，这是 Harness 维度上具有缩放定律色彩的结果。
- **SafeEvolve: Harness-Policy Co-Evolution from Agent Experience for Safety Alignment** — Mao 等，2026-09。带有安全对齐目标的协同演进，指出协同演进会在模型与 Harness 双方暴露出新风险。
- **Harnesses for Inference-Time Alignment over Execution Trajectories** — Wang 等，2026-05。将 Harness 设计与执行轨迹上的推理时对齐联系起来，把 Harness 视为维持长程行为对齐的机制。
- **Ornith-1.0: Self-Scaffolding LLMs for Agentic Coding** — Ornith Team，2026-06。开源权重智能体编程模型（9B/31B 稠密，35B/397B MoE），将脚手架视为与策略协同演进的可学习对象：每个 RL 步骤以任务和此前使用的脚手架为条件提出改进后的脚手架，在该脚手架下生成解答，并将 rollout 奖励反向传播至两个阶段。在异步流水线 rollout 上使用带陈旧度加权的 token 级 GRPO 训练，并通过三层防线抑制脚手架层面的奖励作弊（reward hacking）：覆盖环境、工具表面与测试隔离的不可变外层信任边界；将越界行为清零并从优势估计中剔除的确定性监控器；以及置于验证器之上的冻结 LLM 裁判否决机制。发布时厂商报告数据：397B 在 Terminal-Bench 2.1 上达 77.5，在 SWE-bench Verified 上达 82.4。
- **Ornith-1.5: From Self-Scaffolding to Self-Improvement** — Ornith Team，2026-08。通过同时生成训练任务扩展了 Ornith-1.0：每个周期提出一个超越当前前沿的任务，构建任务专属脚手架并执行 rollout，三个阶段均由 GRPO 在各自奖励下优化。任务奖励为有效性（硬门控——无效任务得零分）、前沿难度（针对 rollout 成功率的高斯函数，目标为 0.2）以及相对于历史任务缓冲区的新颖度之乘积；Harness 奖励为任务对齐度、奖励保真度与防作弊鲁棒性之乘积。厂商报告数据：397B 在 Terminal-Bench 2.1 上达 86.1，在 DeepSWE 上达 56.0，而同规模 1.0 模型在 DeepSWE 上为 8.0。

</details>

---
## 面向 Harness 工程的模型训练

### Harness 编辑策略

模型的动作空间*就是* Harness 修改。

1. **Harness-R1** — Shao 等，2026-08。完整收录于[修复、诊断与归因](#repair-diagnosis--attribution)；是从自身失败中训练模型编辑可执行 Harness 的最清晰案例。
1. EvoHarness-RL：面向长程 LLM 智能体的自演进运行时 Harness 学习（EvoHarness-RL: Learning Self-Evolving Runtime Harness for Long-Horizon LLM Agents）。[[论文]](https://arxiv.org/abs/2608.05446) `arXiv 2026-08`
1. Harness 感知自我演进：协同演进模型权重、Harness 与任务解答（Harness-Aware Self-Evolving: Co-Evolving Model Weights, Harness, and Task Solutions）。[[论文]](https://arxiv.org/abs/2607.03935) `arXiv 2026-07`
1. ToolSelf：通过工具驱动的涌现适配统一任务执行与自我重构（ToolSelf: Unifying Task Execution and Self-Reconfiguration via Tool-Driven Emergent Adaptation）。[[论文]](https://arxiv.org/abs/2602.07883) `arXiv 2026-02`
1. SkillMaster：迈向 LLM 智能体中的自主技能掌握（SkillMaster: Toward Autonomous Skill Mastery in LLM Agents）。[[论文]](https://arxiv.org/abs/2605.08693) `arXiv 2026-05`
1. PATS：面向智能体强化学习的策略感知训练脚手架（PATS: Policy-Aware Training Scaffolding for Agentic Reinforcement Learning）。[[论文]](https://arxiv.org/abs/2607.21419) `arXiv 2026-07`
1. ExecCritic：为编程智能体学会测试、通过测试改进（ExecCritic: Learn to Test, Test to Improve for Coding Agents）。[[论文]](https://arxiv.org/abs/2609.09133) `arXiv 2026-09`


<details>
<summary>阅读笔记——作者、机制与证据</summary>

- **EvoHarness-RL: Learning Self-Evolving Runtime Harness for Long-Horizon LLM Agents** — Ning 等，2026-08。分为两个阶段：监督式 Harness 微调教授 Harness 动作空间，随后成本感知的 GRPO 学习*何时*读取、更新和整合智能体状态。值得注意的是，该工作记录了“Harness 退火（harness annealing）”现象，即反复出现的 Harness 模式会被吸收回模型权重中，为协同演进论点提供了具体机制。
- **Harness-Aware Self-Evolving: Co-Evolving Model Weights, Harness, and Task Solutions** — Luo 等，2026-07。智能体强化学习，由单个模型在同一个多轮动作空间中既求解任务又编辑 Harness 组件。是将 Harness 编辑作为强化学习动作而非独立流水线的最直接尝试。
- **ToolSelf: Unifying Task Execution and Self-Reconfiguration via Tool-Driven Emergent Adaptation** — Zhou 等，2026-02。将运行时配置变更（子目标、工具箱、上下文管理模式）抽象为策略自身动作空间中的工具，通过拒绝采样 SFT 再接轨迹级 RL 进行训练。
- **SkillMaster: Toward Autonomous Skill Mastery in LLM Agents** — Yang 等，2026-05。训练智能体创建、精炼和选择自身技能，并对任务求解与技能*编辑*决策分别计算优势估计。
- **PATS: Policy-Aware Training Scaffolding for Agentic Reinforcement Learning** — Shi 等，2026-07。*训练*脚手架根据策略成功统计信息进行在线适配，刻意保留在可微目标之外。是脚手架在训练期间而非部署期间演进的罕见案例。
- **ExecCritic: Learn to Test, Test to Improve for Coding Agents** — Tao 等，2026-09。分别训练两个脚手架角色（编写仓库原生测试的 Test 智能体和修改代码的 Repair 智能体），并采用故障封闭（fail-closed）的 Harness 冻结测试，防止智能体削弱自身的验证标准。

</details>

### 原生 Harness 强化学习基础设施

直接*在*智能体实际部署时所用的 Harness 内部进行训练，而非使用与部署毫无共同点的定制环境。

1. Agent Lightning v1.0：迈向受控 Harness 的智能体强化学习（Agent Lightning v1.0: Towards Harnessed Agentic RL）。[[论文]](https://arxiv.org/abs/2608.17528) `arXiv 2026-08`
1. OpenForgeRL：在任意环境中训练原生 Harness 智能体（OpenForgeRL: Train Harness-native Agents in Any Environment）。[[论文]](https://arxiv.org/abs/2607.21557) `arXiv 2026-07`
1. LEGO-RL：面向编程智能体的原生 Harness 强化学习（LEGO-RL: Harness-Native Reinforcement Learning for Coding Agents）。[[论文]](https://arxiv.org/abs/2608.17393) `arXiv 2026-08`
1. ClawGym II：探索智能体 Harness 上的黑盒强化学习（ClawGym II: Exploring Black-Box RL on Agent Harness）。[[论文]](https://arxiv.org/abs/2608.16798) `arXiv 2026-08`


<details>
<summary>阅读笔记——作者、机制与证据</summary>

- **Agent Lightning v1.0: Towards Harnessed Agentic RL** — He 等，2026-08。命名并形式化了“受控 Harness 智能体强化学习（harnessed agentic RL）”：部署时 Harness 拥有交互循环，只有 LLM 的请求–响应对到达训练器。
- **OpenForgeRL: Train Harness-native Agents in Any Environment** — Yu 等，2026-07。将任意 Harness 与任意环境配对进行强化学习，并报告 Harness 的选择会强烈影响*可学习性*：某些 Harness 在训练上远比其他 Harness 困难。
- **LEGO-RL: Harness-Native Reinforcement Learning for Coding Agents** — Du 等，2026-08。通过进程内 LLM 代理加上沙盒编排，直接在原生编程 Harness 内部进行训练。
- **ClawGym II: Exploring Black-Box RL on Agent Harness** — Song 等，2026-08。针对不可修改的 Harness 进行结合前缀树轨迹重建的黑盒强化学习，绕开生产级 Harness 闭源的现实限制。

</details>

### Harness–权重联合优化

拒绝将任一侧固定不变。

1. **WHALE: A Simple Recipe for Joint Harness-Weight Optimization** — Kim 等，2026-09。完整收录于[模型–Harness 协同演进](#modelharness-co-evolution)。
1. SIA：通过 Harness 与权重更新实现自我改进的 AI（SIA: Self Improving AI with Harness & Weight Updates）。[[论文]](https://arxiv.org/abs/2605.27276) `arXiv 2026-05`
1. MetaRSI / RSI2：面向递归自我改进系统本身的元递归自我改进系统（MetaRSI / RSI2: A Meta-Recursive Self-Improving System for Recursive Self-Improving Systems Themselves）。[[论文]](https://arxiv.org/abs/2609.06396) `arXiv 2026-09`
1. 面向高效规划与工具使用的流内智能体系统优化（In-the-Flow Agentic System Optimization for Effective Planning and Tool Use）。[[论文]](https://arxiv.org/abs/2510.05592) `arXiv 2025-10`


<details>
<summary>阅读笔记——作者、机制与证据</summary>

- **SIA: Self Improving AI with Harness & Weight Updates** — Hebbar 等，2026-05。显式打通两个孤岛：一个反馈智能体既重写脚手架，*又*选择用于更新权重的强化学习方法，联合循环击败了仅改脚手架的方案。同时警示了耦合协同演进中的古德哈特定律（Goodharting）风险。
- **MetaRSI / RSI2: A Meta-Recursive Self-Improving System for Recursive Self-Improving Systems Themselves** — Tan 等，2026-09。在单一循环中调度三种类型化算子（数据、Harness 与模型），无外部教师模型，由目标模型担任全部角色。
- **In-the-Flow Agentic System Optimization for Effective Planning and Tool Use** — Li 等，2025-10。仅训练四模块系统中的规划器，将单个轨迹级结果广播到每一轮。值得注意的负面结果：离线 SFT 发生坍塌，而流内（in-the-flow）RL 取得了提升。

</details>

### 学习型编排与拓扑

编排器本身作为独立组件被优化。

1. AgentConductor：面向竞赛级代码生成的多智能体拓扑演进（AgentConductor: Topology Evolution for Multi-Agent Competition-Level Code Generation）。[[论文]](https://arxiv.org/abs/2602.17100) `arXiv 2026-02`
1. EASy：迈向高效的基于 LLM 的智能体系统（EASy: Towards Efficient LLM-Based Agentic System）。[[论文]](https://arxiv.org/abs/2608.04588) `arXiv 2026-08`
1. Youtu-Agent：通过自动生成与混合策略优化扩展智能体生产力（Youtu-Agent: Scaling Agent Productivity with Automated Generation and Hybrid Policy Optimization）。[[论文]](https://arxiv.org/abs/2512.24615) `arXiv 2025-12`
1. Sakana Fugu 技术报告（Sakana Fugu Technical Report）。[[论文]](https://arxiv.org/abs/2606.21228) `arXiv 2026-06`
1. Kernel-Smith：演化式内核优化的统一配方（Kernel-Smith: A Unified Recipe for Evolutionary Kernel Optimization）。[[论文]](https://arxiv.org/abs/2603.28342) `arXiv 2026-03`
1. EVOM：面向强化学习的 Actor-Critic 架构智能体元演进（EVOM: Agentic Meta-Evolution of Actor-Critic Architectures for Reinforcement Learning）。[[论文]](https://arxiv.org/abs/2606.26327) `arXiv 2026-06`


<details>
<summary>阅读笔记——作者、机制与证据</summary>

- **AgentConductor: Topology Evolution for Multi-Agent Competition-Level Code Generation** — Wang 等，2026-02。经强化学习优化的编排器动态输出任务自适应的分层 DAG 拓扑，而非运行固定脚手架。
- **EASy: Towards Efficient LLM-Based Agentic System** — Liu 等，2026-08。经强化学习训练的编排器，在感知每个执行器能力与成本画像的前提下联合优化成功率*与*成本。
- **Youtu-Agent: Scaling Agent Productivity with Automated Generation and Hybrid Policy Optimization** — Shi 等，2025-12。元智能体模式自动生成工具代码、提示词和配置；混合循环将非参数经验与强化学习模块结合。
- **Sakana Fugu Technical Report** — Tang 等，2026-06。编排器模型在来自不同提供商的 LLM 团队之上动态设计智能体脚手架。
- **Kernel-Smith: A Unified Recipe for Evolutionary Kernel Optimization** — Du 等，2026-03。将演化智能体与后训练配对，把长演化轨迹转化为以步骤为中心的监督信号：在*搜索过程*本身上训练，而不仅仅是运行搜索。这是可迁移至 Harness 演进的配方。
- **EVOM: Agentic Meta-Evolution of Actor-Critic Architectures for Reinforcement Learning** — Zhang 等，2026-06。双层结构：内层循环以低保真度训练权重，外层 LLM 设计智能体变异可执行架构程序。

</details>

### 自动化智能体设计与脚手架重写

Harness 演进所脱胎而出的研究脉络。

1. TodoEvolve：学习架构智能体规划系统（TodoEvolve: Learning to Architect Agent Planning Systems）。[[论文]](https://arxiv.org/abs/2602.07839) `arXiv 2026-02`
1. Live-SWE-agent：软件工程智能体能否实时自我演进？（Live-SWE-agent: Can Software Engineering Agents Self-Evolve on the Fly?）。[[论文]](https://arxiv.org/abs/2511.13646) `arXiv 2025-11`
1. EvoX：面向自动化发现的元演进（EvoX: Meta-Evolution for Automated Discovery）。[[论文]](https://arxiv.org/abs/2602.23413) `arXiv 2026-02`
1. MetaSkill-Evolve：通过双时间尺度元技能演进实现 LLM 智能体的递归自我改进（MetaSkill-Evolve: Recursive Self-Improvement of LLM Agents via Two-Timescale Meta-Skill Evolution）。[[论文]](https://arxiv.org/abs/2607.05297) `arXiv 2026-07`
1. SkillSmith：面向自我改进智能体系统的技能与工具协同演进（SkillSmith: Co-Evolving Skills and Tools for Self-Improving Agent Systems）。[[论文]](https://arxiv.org/abs/2606.01314) `arXiv 2026-06`
1. 智能体系统的自动化设计（Automated Design of Agentic Systems）。[[论文]](https://arxiv.org/abs/2408.08435) `arXiv 2024-08`
1. AFlow：自动化智能体工作流生成（AFlow: Automating Agentic Workflow Generation）。[[论文]](https://arxiv.org/abs/2410.10762) `arXiv 2024-10`
1. AgentSquare：模块化设计空间中的自动 LLM 智能体搜索（AgentSquare: Automatic LLM Agent Search in Modular Design Space）。[[论文]](https://arxiv.org/abs/2410.06153) `arXiv 2024-10`
1. EvoAgent：通过演化算法迈向自动多智能体生成（EvoAgent: Towards Automatic Multi-Agent Generation via Evolutionary Algorithms）。[[论文]](https://arxiv.org/abs/2406.14228) `arXiv 2024-06`
1. 通过智能体超网进行多智能体架构搜索（Multi-agent Architecture Search via Agentic Supernet）。[[论文]](https://arxiv.org/abs/2502.04180) `arXiv 2025-02`
1. AgentBreeder：通过自我改进缓解多智能体脚手架的 AI 安全风险（AgentBreeder: Mitigating the AI Safety Risks of Multi-Agent Scaffolds via Self-Improvement）。[[论文]](https://arxiv.org/abs/2502.00757) `arXiv 2025-02`
1. AgentSwift：通过价值引导的分层搜索实现高效 LLM 智能体设计（AgentSwift: Efficient LLM Agent Design via Value-guided Hierarchical Search）。[[论文]](https://arxiv.org/abs/2506.06017) `arXiv 2025-06`
1. EvoAgentX：用于演进智能体工作流的自动化框架（EvoAgentX: An Automated Framework for Evolving Agentic Workflows）。[[论文]](https://arxiv.org/abs/2507.03616) `arXiv 2025-07`
1. TextGrad：通过文本实现自动“微分”（TextGrad: Automatic "Differentiation" via Text）。[[论文]](https://arxiv.org/abs/2406.07496) `arXiv 2024-06`
1. DSPy：将声明式语言模型调用编译为自我改进的流水线（DSPy: Compiling Declarative Language Model Calls into Self-Improving Pipelines）。[[论文]](https://arxiv.org/abs/2310.03714) `arXiv 2023-10`


<details>
<summary>阅读笔记——作者、机制与证据</summary>

- **TodoEvolve: Learning to Architect Agent Planning Systems** — Liu 等，2026-02。一种元规划范式，能够合成并修订规划结构，而非依赖手工设计的固定结构。
- **Live-SWE-agent: Can Software Engineering Agents Self-Evolve on the Fly?** — Xia 等，2025-11。从极简的纯 bash 脚手架起步，在运行时重写自身的脚手架实现。
- **EvoX: Meta-Evolution for Automated Discovery** — Liu 等，2026-02。优化自身的演进过程，联合演进候选解*与*生成它们的搜索策略。
- **MetaSkill-Evolve: Recursive Self-Improvement of LLM Agents via Two-Timescale Meta-Skill Evolution** — Wang 等，2026-07。每个分支携带一个任务技能和一个元技能；在同一个冻结骨干模型上，任务技能快速演进，元技能慢速演进。
- **SkillSmith: Co-Evolving Skills and Tools for Self-Improving Agent Systems** — Wei 等，2026-06。打破固定工具层假设，在生态效用模型下联合修改技能*与*工具。
- **Automated Design of Agentic Systems** — Hu 等，2024-08。源头工作：一个用代码编程新智能体系统并迭代的元智能体。Harness 演进正是这一思想在运行时脚手架上的特化。
- **AFlow: Automating Agentic Workflow Generation** — Zhang 等，2024-10。在以代码表示的智能体工作流空间上使用蒙特卡洛树搜索。
- **AgentSquare: Automatic LLM Agent Search in Modular Design Space** — Shang 等，2024-10。定义模块化智能体设计空间并展开搜索，明确跨越手工设计一次性智能体的阶段。
- **EvoAgent: Towards Automatic Multi-Agent Generation via Evolutionary Algorithms** — Yuan 等，2024-06。通过在智能体种群上进行演化搜索，将单智能体扩展为多智能体系统。
- **Multi-agent Architecture Search via Agentic Supernet** — Zhang 等，2025-02。用按查询采样的架构分布取代一刀切的多智能体流水线。
- **AgentBreeder: Mitigating the AI Safety Risks of Multi-Agent Scaffolds via Self-Improvement** — Rosser & Foerster，2025-02。在多智能体脚手架上进行质量-多样性演进，将安全性作为显式目标而非事后补救。
- **AgentSwift: Efficient LLM Agent Design via Value-guided Hierarchical Search** — Li 等，2025-06。采用价值引导的分层选择以降低智能体架构搜索的评估成本。
- **EvoAgentX: An Automated Framework for Evolving Agentic Workflows** — Wang 等，2025-07。用于演进多智能体工作流的端到端框架。
- **TextGrad: Automatic "Differentiation" via Text** — Yuksekgonul 等，2024-06。在复合系统中反向传播自然语言梯度，这是大多数 Harness 优化器将执行反馈转化为编辑所用的机制。
- **DSPy: Compiling Declarative Language Model Calls into Self-Improving Pipelines** — Khattab 等，2023-10。将语言模型流水线重塑为从声明式模块编译而来的程序。是“脚手架即制品”理念最早被广泛采纳的形式。

</details>

---

## Harness 原语

演进方法所编辑的组件。

### 智能体循环与控制

1. SWE-agent：智能体–计算机接口赋能自动化软件工程（SWE-agent: Agent-Computer Interfaces Enable Automated Software Engineering）。[[论文]](https://arxiv.org/abs/2405.15793) `arXiv 2024-05`
1. 深入 Claude Code：当下与未来 AI 智能体系统的设计空间（Dive into Claude Code: The Design Space of Today's and Future AI Agent Systems）。[[论文]](https://arxiv.org/abs/2604.14228) `arXiv 2026-04`
1. 构建高效的终端 AI 编程智能体：脚手架、Harness、上下文工程与经验教训（Building Effective AI Coding Agents for the Terminal: Scaffolding, Harness, Context Engineering, and Lessons Learned）。[[论文]](https://arxiv.org/abs/2603.05344) `arXiv 2026-03`
1. AI Harness 工程：基础模型软件智能体的运行时基底（AI Harness Engineering: A Runtime Substrate for Foundation-Model Software Agents）。[[论文]](https://arxiv.org/abs/2605.13357) `arXiv 2026-05`
1. 作为范畴架构的 Harness 工程（Harness Engineering as Categorical Architecture）。[[论文]](https://arxiv.org/abs/2605.12239) `arXiv 2026-05`
1. 关键不在大小：Harness 设计决定小语言模型的运行稳定性（It's Not the Size: Harness Design Determines Operational Stability in Small Language Models）。[[论文]](https://arxiv.org/abs/2605.12129) `arXiv 2026-05`
1. 递归语言模型（Recursive Language Models）。[[论文]](https://arxiv.org/abs/2512.24601) `arXiv 2025-12`


<details>
<summary>阅读笔记——作者、机制与证据</summary>

- **SWE-agent: Agent-Computer Interfaces Enable Automated Software Engineering** — Yang 等，2024-05。经典证明：决定软件工程性能的是智能体–计算机接口，而非单纯的模型原始能力。
- **Dive into Claude Code: The Design Space of Today's and Future AI Agent Systems** — Liu 等，2026-04。对生产级智能体架构进行逆向工程，并与独立开源系统对比，记录了从外部通常不可见的设计决策。
- **Building Effective AI Coding Agents for the Terminal: Scaffolding, Harness, Context Engineering, and Lessons Learned** — Bui，2026-03。终端原生 Harness 设计的实践者总结：急切构建（eager-construction）脚手架、复合多模型路由，以及通过工具模式而非运行时来强制约束的模式过滤规划子智能体。
- **AI Harness Engineering: A Runtime Substrate for Foundation-Model Software Agents** — Zhong 等，2026-05。认为智能体不可靠的主导原因在于缺失运行时基底，并给出了具体规范。
- **Harness Engineering as Categorical Architecture** — Banu，2026-05。将 Harness 形式化为提示词、工具、记忆与编排逻辑的范畴架构，在这条偏重实证的研究脉络中颇为罕见。
- **It's Not the Size: Harness Design Determines Operational Stability in Small Language Models** — Cho，2026-05。针对 Harness 工程水平如何影响 2–3B 参数模型运行稳定性的实验。是对唯能力缩放解释的有益制衡。
- **Recursive Language Models** — Zhang 等，2025-12。允许模型通过对任意长提示词进行递归分解与委派来处理它们，使分解策略本身成为 Harness。

</details>

### 上下文传递与压缩

1. ReSum：通过上下文摘要解锁长程搜索智能（ReSum: Unlocking Long-Horizon Search Intelligence via Context Summarization）。[[论文]](https://arxiv.org/abs/2509.13313) `arXiv 2025-09`
1. AgentFold：具有主动上下文管理的长程网页智能体（AgentFold: Long-Horizon Web Agents with Proactive Context Management）。[[论文]](https://arxiv.org/abs/2510.24699) `arXiv 2025-10`
1. 记忆即行动：长程智能体任务的自主上下文策展（Memory as Action: Autonomous Context Curation for Long-Horizon Agentic Tasks）。[[论文]](https://arxiv.org/abs/2510.12635) `arXiv 2025-10`
1. HiAgent：用于大语言模型求解长程智能体任务的分层工作记忆管理（HiAgent: Hierarchical Working Memory Management for Solving Long-Horizon Agent Tasks with Large Language Model）。[[论文]](https://arxiv.org/abs/2408.09559) `arXiv 2024-08`
1. 在压缩中迷失：评估上下文压缩下的附带约束丢失（Lost in Compaction: Evaluating Side-Constraint Loss under Context Compaction）。[[论文]](https://arxiv.org/abs/2608.11242) `arXiv 2026-08`
1. 治理衰减：上下文压缩如何在长程 LLM 智能体中静默抹除安全约束（Governance Decay: How Context Compaction Silently Erases Safety Constraints in Long-Horizon LLM Agents）。[[论文]](https://arxiv.org/abs/2606.22528) `arXiv 2026-06`
1. 作为环境的上下文：长程智能体的程序化上下文管理（Context as an Environment: Programmatic Context Management for Long-Horizon Agents）。[[论文]](https://arxiv.org/abs/2608.21690) `arXiv 2026-08`
1. CompactionRL：面向长程智能体的带上下文压缩的强化学习（CompactionRL: Reinforcement Learning with Context Compaction for Long-Horizon Agents）。[[论文]](https://arxiv.org/abs/2607.05378) `arXiv 2026-07`


<details>
<summary>阅读笔记——作者、机制与证据</summary>

- **ReSum: Unlocking Long-Horizon Search Intelligence via Context Summarization** — Wu 等，2025-09。点明了网页智能体的核心冲突（有界上下文下的无界探索），并以定期摘要重启上下文来应对。
- **AgentFold: Long-Horizon Web Agents with Proactive Context Management** — Ye 等，2025-10。使上下文管理成为智能体的显式动作而非只增不减的 ReAct 日志，由智能体决定折叠哪些内容。
- **Memory as Action: Autonomous Context Curation for Long-Horizon Agentic Tasks** — Zhang 等，2025-10。同样从 Harness 强制策略转向模型可控动作，动机是工作记忆增长导致的注意力稀释。
- **HiAgent: Hierarchical Working Memory Management for Solving Long-Horizon Agent Tasks with Large Language Model** — Hu 等，2024-08。用按子目标划分的工作记忆取代全历史提示，是压缩问题早期且被广泛引用的表述。
- **Lost in Compaction: Evaluating Side-Constraint Loss under Context Compaction** — Wang 等，2026-08。识别出压缩会静默丢弃的一类用户指令：顺带提及却再未重现的约束。最清晰地说明了压缩会以智能体无法察觉的方式造成信息损失。
- **Governance Decay: How Context Compaction Silently Erases Safety Constraints in Long-Horizon LLM Agents** — Chen，2026-06。从安全侧揭示同一失效模式：压缩在没有任何可观测信号的情况下抹除治理约束。任何演进带压缩功能的 Harness 者都应同时阅读这两篇。
- **Context as an Environment: Programmatic Context Management for Long-Horizon Agents** — Lin 等，2026-08。主张应将上下文窗口作为可编程环境交给智能体，以取代有损摘要视图式的压缩。
- **CompactionRL: Reinforcement Learning with Context Compaction for Long-Horizon Agents** — Li 等，2026-07。*在*压缩机制下进行训练，而非将其视为固定预处理步骤，使策略学会在实际面临的信息损失下运作。

</details>

### 记忆与状态

1. Mem0：构建具有可扩展长期记忆的生产级 AI 智能体（Mem0: Building Production-Ready AI Agents with Scalable Long-Term Memory）。[[论文]](https://arxiv.org/abs/2504.19413) `arXiv 2025-04`
1. MemEvolve：智能体记忆系统的元演进（MemEvolve: Meta-Evolution of Agent Memory Systems）。[[论文]](https://arxiv.org/abs/2512.18746) `arXiv 2025-12`
1. MemoHarness：从经验中学习的智能体 Harness（MemoHarness: Agent Harnesses That Learn from Experience）。[[论文]](https://arxiv.org/abs/2607.14159) `arXiv 2026-07`
1. EverMemOS：用于结构化长程推理的自组织记忆操作系统（EverMemOS: A Self-Organizing Memory Operating System for Structured Long-Horizon Reasoning）。[[论文]](https://arxiv.org/abs/2601.02163) `arXiv 2026-01`
1. MemoBrain：作为推理智能体大脑的执行记忆（MemoBrain: Executive Memory as an Agentic Brain for Reasoning）。[[论文]](https://arxiv.org/abs/2601.08079) `arXiv 2026-01`
1. 通过深度研究实现通用智能体记忆（General Agentic Memory Via Deep Research）。[[论文]](https://arxiv.org/abs/2511.18423) `arXiv 2025-11`
1. AI 智能体时代的记忆（Memory in the Age of AI Agents）。[[论文]](https://arxiv.org/abs/2512.13564) `arXiv 2025-12`


<details>
<summary>阅读笔记——作者、机制与证据</summary>

- **Mem0: Building Production-Ready AI Agents with Scalable Long-Term Memory** — Chhikara 等，2025-04。面向生产的长期记忆层，也是 Harness 研究中最常被用作记忆基线的系统。
- **MemEvolve: Meta-Evolution of Agent Memory Systems** — Zhang 等，2025-12。演进记忆系统本身而非手工设计，是 Harness 演进在记忆上的对应物，也为针对其他组件构建同类论证提供了模板。
- **MemoHarness: Agent Harnesses That Learn from Experience** — Huang 等，2026-07。将 Harness 视为从经验中学习的层，涵盖上下文、工具、编排、记忆与输出处理。
- **EverMemOS: A Self-Organizing Memory Operating System for Structured Long-Horizon Reasoning** — Hu 等，2026-01。将记忆视为具有自组织结构的操作系统，针对跨长交互而非单一上下文窗口内的一致性。
- **MemoBrain: Executive Memory as an Agentic Brain for Reasoning** — Qian 等，2026-01。将执行记忆与工作上下文分离，解决推理轨迹和瞬态工具产物积累对有限工作记忆造成的压力。
- **General Agentic Memory Via Deep Research** — Yan 等，2025-11。指出静态预构建记忆存在严重的信息损失，并将记忆构建本身变成一个智能体研究过程。
- **Memory in the Age of AI Agents** — Hu 等，2025-12。智能体记忆综述，是情景/语义/程序性记忆框架的标准引用文献。

</details>

### 工具接口

1. 通过智能体原生可复用工具原语进行 LLM 工具使用中的 Harness 工程（Harness Engineering in LLM Tool Use via Agent-Native Reusable Tool Primitives）。[[论文]](https://arxiv.org/abs/2609.01736) `arXiv 2026-09`
1. ToolLLM：助力大语言模型掌握 16000+ 真实世界 API（ToolLLM: Facilitating Large Language Models to Master 16000+ Real-world APIs）。[[论文]](https://arxiv.org/abs/2307.16789) `arXiv 2023-07`
1. ToolRL：奖励即工具学习所需的一切（ToolRL: Reward is All Tool Learning Needs）。[[论文]](https://arxiv.org/abs/2504.13958) `arXiv 2025-04`
1. 少行动即多推理！教导模型高效行动（Acting Less is Reasoning More! Teaching Model to Act Efficiently）。[[论文]](https://arxiv.org/abs/2504.14870) `arXiv 2025-04`
1. DeepAgent：具有可扩展工具集的通用推理智能体（DeepAgent: A General Reasoning Agent with Scalable Toolsets）。[[论文]](https://arxiv.org/abs/2510.21618) `arXiv 2025-10`
1. 大语言模型的智能体技能：架构、获取、安全与未来路径（Agent Skills for Large Language Models: Architecture, Acquisition, Security, and the Path Forward）。[[论文]](https://arxiv.org/abs/2602.12430) `arXiv 2026-02`


<details>
<summary>阅读笔记——作者、机制与证据</summary>

- **Harness Engineering in LLM Tool Use via Agent-Native Reusable Tool Primitives** — Jin 等，2026-09。将 Harness 的工具接口一侧视为独立的设计表面，而非循环的副产品。
- **ToolLLM: Facilitating Large Language Models to Master 16000+ Real-world APIs** — Qin 等，2023-07。将工具使用训练扩展到大型真实 API 集合，这正是“数千个工具”成为工具选择 Harness 设计约束的原因。
- **ToolRL: Reward is All Tool Learning Needs** — Qian 等，2025-04。表明强化学习能够泛化到监督微调无法应对的陌生复杂工具使用场景。
- **Acting Less is Reasoning More! Teaching Model to Act Efficiently** — Wang 等，2025-04。针对工具集成推理中的工具调用经济性，这是影响 Harness 成本的直接杠杆。*（种子文献列表中记为“OTC: Optimal Tool Calls”；arXiv 记录标题如上。）*
- **DeepAgent: A General Reasoning Agent with Scalable Toolsets** — Li 等，2025-10。在扩展工具集的同时保持选择的可行性，这是 Harness 暴露大量工具后反复出现的瓶颈。
- **Agent Skills for Large Language Models: Architecture, Acquisition, Security, and the Path Forward** — Xu & Yan，2026-02。将技能视为具有自身架构与威胁模型的可部署制品类别，而非提示词片段。

</details>

### 技能（Skills）

1. SkillWeaver：网页智能体可通过发现和打磨技能实现自我改进（SkillWeaver: Web Agents can Self-Improve by Discovering and Honing Skills）。[[论文]](https://arxiv.org/abs/2504.07079) `arXiv 2025-04`
1. SoK：智能体技能——超越 LLM 智能体中的工具使用（SoK: Agentic Skills — Beyond Tool Use in LLM Agents）。[[论文]](https://arxiv.org/abs/2602.20867) `arXiv 2026-02`
1. 在生态系统规模上组织、编排与基准测试智能体技能（Organizing, Orchestrating, and Benchmarking Agent Skills at Ecosystem Scale）。[[论文]](https://arxiv.org/abs/2603.02176) `arXiv 2026-03`
1. 熟能生险：自我改进 LLM 智能体中的技能误演进（Practice Makes Unsafe: Skill Misevolution in Self-Improving LLM Agents）。[[论文]](https://arxiv.org/abs/2608.12851) `arXiv 2026-08`


<details>
<summary>阅读笔记——作者、机制与证据</summary>

- **SkillWeaver: Web Agents can Self-Improve by Discovering and Honing Skills** — Zheng 等，2025-04。通过发现可复用技能实现自我改进：后来的 Harness 演进工作将这一机制提升为显式编辑动作。
- **SoK: Agentic Skills — Beyond Tool Use in LLM Agents** — Jiang 等，2026-02。技能研究脉络的系统化梳理（SoK）；是将技能作为 Harness 组件切入的最佳起点。
- **Organizing, Orchestrating, and Benchmarking Agent Skills at Ecosystem Scale** — Li 等，2026-03。解决技能激增之后的问题：如何组织、路由和基准测试一个技能生态系统，而非区区几个技能。
- **Practice Makes Unsafe: Skill Misevolution in Self-Improving LLM Agents** — Mao 等，2026-08。记录了自我改进循环引发的安全性退化：一旦触发输入消失，不安全的成功经验就会成为可复用策略。这是任何上线技能演进功能者首先应读的失效模式。

</details>

### 编排与子智能体

1. AOrchestra：自动化子智能体创建以实现智能体编排（AOrchestra: Automating Sub-Agent Creation for Agentic Orchestration）。[[论文]](https://arxiv.org/abs/2602.03786) `arXiv 2026-02`
1. ROMA：面向长程多智能体系统的递归开放元智能体框架（ROMA: Recursive Open Meta-Agent Framework for Long-Horizon Multi-Agent Systems）。[[论文]](https://arxiv.org/abs/2602.01848) `arXiv 2026-02`
1. 面向长程智能体任务并行扩展的智能体聚合（Agentic Aggregation for Parallel Scaling of Long-Horizon Agentic Tasks）。[[论文]](https://arxiv.org/abs/2604.11753) `arXiv 2026-04`
1. Flash-Searcher：通过基于 DAG 的并行执行实现快速有效的网页智能体（Flash-Searcher: Fast and Effective Web Agents via DAG-Based Parallel Execution）。[[论文]](https://arxiv.org/abs/2509.25301) `arXiv 2025-09`
1. HiRA：深度搜索中规划与执行解耦的分层推理框架（HiRA: A Hierarchical Reasoning Framework for Decoupled Planning and Execution in Deep Search）。[[论文]](https://arxiv.org/abs/2507.02652) `arXiv 2025-07`
1. Plan-and-Act：改进智能体在长程任务中的规划（Plan-and-Act: Improving Planning of Agents for Long-Horizon Tasks）。[[论文]](https://arxiv.org/abs/2503.09572) `arXiv 2025-03`


<details>
<summary>阅读笔记——作者、机制与证据</summary>

- **AOrchestra: Automating Sub-Agent Creation for Agentic Orchestration** — Ruan 等，2026-02。自动化创建子智能体，而非预先固定委派名单。
- **ROMA: Recursive Open Meta-Agent Framework for Long-Horizon Multi-Agent Systems** — Alzu'bi 等，2026-02。将顺序编排在深度增加时的脆弱性归因于框架设计，并用递归分解取而代之。
- **Agentic Aggregation for Parallel Scaling of Long-Horizon Agentic Tasks** — Lee 等，2026-04。研究如何聚合并行 rollout，其中聚合策略本身就是 Harness 的一部分。
- **Flash-Searcher: Fast and Effective Web Agents via DAG-Based Parallel Execution** — Qin 等，2025-09。用基于 DAG 调度的并行执行替代顺序工具调用，这是对循环的结构性改变，而非提示词修改。
- **HiRA: A Hierarchical Reasoning Framework for Decoupled Planning and Execution in Deep Search** — Jin 等，2025-07。通过各阶段之间的外部记忆存储将规划与执行解耦。
- **Plan-and-Act: Improving Planning of Agents for Long-Horizon Tasks** — Erdogan 等，2025-03。将 Harness 拆分为可独立特化的规划器与执行器：每层可拥有不同的模型规模、工具访问权限和推理预算。

</details>

---

## 架构与实证研究

Harness 实际包含什么，以及它们之间的差异。

1. AI 智能体 Harness 中的架构设计决策（Architectural Design Decisions in AI Agent Harnesses）。[[论文]](https://arxiv.org/abs/2604.18071) `arXiv 2026-04`
1. OAgents：构建高效智能体的实证研究（OAgents: An Empirical Study of Building Effective Agents）。[[论文]](https://arxiv.org/abs/2506.15741) `arXiv 2025-06`
1. 迈向高效智能体：记忆、工具学习与规划（Toward Efficient Agents: Memory, Tool learning, and Planning）。[[论文]](https://arxiv.org/abs/2601.14192) `arXiv 2026-01`


<details>
<summary>阅读笔记——作者、机制与证据</summary>

- **Architectural Design Decisions in AI Agent Harnesses** — Wei，2026-04。基于源码对 70 个公开智能体系统跨五个常见维度（子智能体架构、上下文管理、工具系统、安全机制、编排）的研究，综合出五种架构模式。是比较 Harness 设计的最佳参考基准。
- **OAgents: An Empirical Study of Building Effective Agents** — Zhu 等，2025-06。指出当前智能体研究缺乏标准化与严谨性，并在受控比较下重建了核心组件。适合与任何看起来好得过头的 Harness 消融实验对照阅读。
- **Toward Efficient Agents: Memory, Tool learning, and Planning** — Yang 等，2026-01。从效率视角综述这三个组件——这正是 Harness 演进最常在不改变准确率的情况下改善的维度。

</details>

---
## 基准与评估

### 作为变量的 Harness

固定模型、改变 Harness 的基准测试。

1. Harness-Bench：在真实智能体工作流中跨模型度量 Harness 效应（Harness-Bench: Measuring Harness Effects across Models in Realistic Agent Workflows）。[[论文]](https://arxiv.org/abs/2605.27922) `arXiv 2026-05`
1. 全面智能体排行榜：AI 智能体评估缺失的基础设施（Holistic Agent Leaderboard: The Missing Infrastructure for AI Agent Evaluation）。[[论文]](https://arxiv.org/abs/2510.11977) `arXiv 2025-10`
1. 编程智能体中的脚手架效应：Harness 选择作为编程智能体评估中的隐藏变量（The Scaffold Effect in Coding Agents: Harness Choice as a Hidden Variable in Coding-Agent Evaluation）。[[论文]](https://arxiv.org/abs/2607.22585) `arXiv 2026-07`
1. 相同模型，不同 Harness：不同的编程智能体结果（Same Model, Different Harness: Different Coding-Agent Results）。[[论文]](https://arxiv.org/abs/2608.26218) `arXiv 2026-08`
1. 智能体基准中的双重度量混淆：去脚手架化、真值评分与超越均值的可靠性（The Double Measurement Confound in Agent Benchmarks: De-Scaffolding, Ground-Truth Scoring, and Reliability Beyond the Mean）。[[论文]](https://arxiv.org/abs/2609.09218) `arXiv 2026-09`
1. 智能体心理测量学：智能体编程基准中的任务级性能预测（Agent psychometrics: Task-level performance prediction in agentic coding benchmarks）。[[论文]](https://arxiv.org/abs/2604.00594) `arXiv 2026-04`
1. SWE-Effi：在资源约束下重新评估软件 AI 智能体系统的有效性（SWE-Effi: Re-Evaluating Software AI Agent System Effectiveness Under Resource Constraints）。[[论文]](https://arxiv.org/abs/2509.09853) `arXiv 2025-09`
1. 作为过程的失败：CLI 编程智能体轨迹剖析（Failure as a Process: An Anatomy of CLI Coding Agent Trajectories）。[[论文]](https://arxiv.org/abs/2607.09510) `arXiv 2026-07`
1. DCAS：解耦 CLI 智能体脚手架以跨脚手架内化规划（DCAS: Decoupling CLI Agent Scaffolding to Internalize Planning across Scaffolds）。[[论文]](https://arxiv.org/abs/2608.06113) `arXiv 2026-08`
1. 超越提示词：度量与优化 LLM 工具智能体 Harness（Beyond Prompts: Measuring and Optimizing LLM Tool-Agent Harnesses）。[[论文]](https://arxiv.org/abs/2609.05736) `arXiv 2026-09`


<details>
<summary>阅读笔记——作者、机制与证据</summary>

- **Harness-Bench: Measuring Harness Effects across Models in Realistic Agent Workflows** — Yao 等，2026-05。一个由 106 个沙盒化、可由预言机检查的任务组成的诊断基准，在共享环境与预算下跨代表性 Harness 配置 × 多个模型后端运行，并保留每个 Harness 的原生执行行为。在 5,194 条轨迹中，它发现不同模型–Harness 配对在完成度、过程质量、效率与失败行为上存在显著差异，并主张应在配置层面而非仅归因于基础模型来报告智能体能力。同时命名了*执行对齐失败（execution-alignment failures）*，即看似合理的推理与工具反馈或可验证的输出契约脱节。
- **Holistic Agent Leaderboard: The Missing Infrastructure for AI Agent Evaluation** — Kapoor 等，2025-10。一个在数百台虚拟机上编排并行运行的标准化评估 Harness，以约 40,000 美元在 9 个模型 × 9 个基准上完成了 21,730 次 rollout 验证，并发布了 25 亿 token 的日志。其三维分析联合跨越模型、脚手架与基准，是脚手架受控比较的参考实现。值得注意的负面发现：更高的推理投入在大多数运行中反而降低了准确率。
- **The Scaffold Effect in Coding Agents: Harness Choice as a Hidden Variable in Coding-Agent Evaluation** — Vats & Golev，2026-07。在 Terminal-Bench Pro 子集上测试 2 个模型 × 3 个开源 Harness，发现每个已解决任务的 token 消耗存在巨大差异，且存在属于脚手架属性而非模型属性的可复现失败指纹。
- **Same Model, Different Harness: Different Coding-Agent Results** — Lewis，2026-08。单变量 Harness 消融实验：实验组在上下文填满时机械地缩短较旧的工具结果并响应停滞工作。在紧凑窗口（169 个 SWE-bench Verified 任务，20,480 token 上下文）下，每个任务的平均 fail-to-pass 比例从 28% 升至 49%，完整解答数从 43 升至 72，且冻结后的处理方案无需重新调优即可迁移至另外三个模型。在宽窗口对比中两组结果接近——这是一个真实但有条件的效应的清晰例证。结论认为模型与 Harness 应作为一个整体被测试求解器来看待。
- **The Double Measurement Confound in Agent Benchmarks: De-Scaffolding, Ground-Truth Scoring, and Reliability Beyond the Mean** — Zhang 等，2026-09。指出按脚手架平均的均值分数存在双重混淆，并提出了去脚手架评分及超越均值的可靠性报告。
- **Agent psychometrics: Task-level performance prediction in agentic coding benchmarks** — Ge 等，2026-04。项目反应理论（IRT）扩展，将智能体能力分解为可加的模型组件与脚手架组件，从而能够对未见过的模型–脚手架配对进行预测。
- **SWE-Effi: Re-Evaluating Software AI Agent System Effectiveness Under Resource Constraints** — Fan 等，2025-09。按成本与 API 调用次数归一化的比较，表明针对强模型调优的脚手架在弱模型上会浪费资源。
- **Failure as a Process: An Anatomy of CLI Coding Agent Trajectories** — Zhao 等，2026-07。基于 Terminal-Bench 上 7 个模型 × 3 个脚手架的 1,794 条标注轨迹构建的脚手架依赖型失败分类法。
- **DCAS: Decoupling CLI Agent Scaffolding to Internalize Planning across Scaffolds** — Thangarajah 等，2026-08。拦截 API 流量以将任意 CLI 脚手架与任意后端配对，并直接量化脚手架过拟合。
- **Beyond Prompts: Measuring and Optimizing LLM Tool-Agent Harnesses** — Zhao 等，2026-09。在固定模型下对工具智能体的 Harness 级旋钮进行度量与优化。

</details>

### Harness 工程能力

衡量*模型*作为 Harness 工程师的基准：它究竟能否创建和演进 Harness，以及表现如何？这些基准使 Harness 工程成为可评分的能力，而非手艺活。

1. HarnessDev：LLM 能否创建并演进自己的智能体 Harness？（HarnessDev: Can LLMs Create and Evolve Their Own Agent Harness?）。[[论文]](https://arxiv.org/abs/2609.01437) `arXiv 2026-09`
1. HarnessOpt-Bench：评估 LLM 在 Harness 优化方面的能力（HarnessOpt-Bench: Evaluating LLMs at Harness Optimization）。[[论文]](https://arxiv.org/abs/2608.06301) `arXiv 2026-08`
1. Evo-Bench：语言模型能否改进智能体 Harness？（Evo-Bench: Can Language Models Improve Agent Harness?）。[[论文]](https://arxiv.org/abs/2608.09096) `arXiv 2026-08`
1. EVOHARNESSBENCH：你的智能体能否跟上演进中的 Harness？（EVOHARNESSBENCH: Can Your Agents Keep Pace with an Evolving Harness?）。[[论文]](https://arxiv.org/abs/2609.04280) `arXiv 2026-09`
1. LoopArena：将模型作为循环工程的运行时控制器进行基准测试（LoopArena: Benchmarking Models as Runtime Controllers for Loop Engineering）。[[论文]](https://arxiv.org/abs/2608.28281) `arXiv 2026-08`
1. LoopsBench：编程智能体评估中从 Harness 工程到循环工程（LoopsBench: From Harness Engineering to Loop Engineering in Coding Agent Evaluation）。[[论文]](https://arxiv.org/abs/2608.00267) `arXiv 2026-08`
1. SEAGym：面向自我演进 LLM 智能体的评估环境（SEAGym: An Evaluation Environment for Self-Evolving LLM Agents）。[[论文]](https://arxiv.org/abs/2606.17546) `arXiv 2026-06`


<details>
<summary>阅读笔记——作者、机制与证据</summary>

- **HarnessDev: Can LLMs Create and Evolve Their Own Agent Harness?** — Wu 等，2026-09。将评估单位从任务输出转向*可运行基础设施*，分为两个阶段：创建（Creation），智能体从极简种子和少量案例构建完整的执行系统；演进（Evolution），利用下游执行反馈迭代修订自己的 Harness。跨越 6 个创建者 LLM、4 个领域和共计 2,207 个实例的 5 个下游基准，按能力（留出任务成功率）与效率（执行 token 成本）评分。在代码和搜索研究任务上，生成的 Harness 仍大幅落后于成熟的人工工程参考实现，而在写作和机器学习实验上持平或超越；演进收益不稳定，仅部分迁移到留出任务，且高度依赖执行该 Harness 的模型。
- **HarnessOpt-Bench: Evaluating LLMs at Harness Optimization** — Ursekar 等，2026-08。优化器模型接收种子 Harness、分级反馈和固定的目标评估预算，随后编辑并提名最终候选方案——这是在昂贵且随机的评估下针对 Harness 优化任务的首个通用协议。
- **Evo-Bench: Can Language Models Improve Agent Harness?** — Huang 等，2026-08。首个针对*内在* Harness 演进能力的基准，利用 Harness 引导的任务构造将 Harness 收益与基础模型强度隔离开来，并防止在搜索、办公和通用领域出现特定任务过拟合。
- **EVOHARNESSBENCH: Can Your Agents Keep Pace with an Evolving Harness?** — Ke 等，2026-09。将非平稳性置于 *Harness* 而非任务流中，与标准的智能体持续学习基准正好相反。基于跨越工具、技能和智能体扩展的 17 个多阶段 Harness 流（802 个任务、520 个工具、42 个技能、62 个智能体）构建，包含独立的部署与自我演进适配设置。报告了三个持续存在的差距：仅 Harness 扩展就会退化先前已解决的任务（*Harness 诱导遗忘*）；适配收益在不同阶段和能力轴上不一致；记忆保留与适配之间存在拉扯。
- **LoopArena: Benchmarking Models as Runtime Controllers for Loop Engineering** — Wang 等，2026-08。将模型视为智能体循环的运行时控制器并在该角色上对其进行基准测试。
- **LoopsBench: From Harness Engineering to Loop Engineering in Coding Agent Evaluation** — Li 等，2026-08。针对持续开发中的编程智能体，提出将“循环工程（loop engineering）”作为 Harness 工程之上的评估单元。
- **SEAGym: An Evaluation Environment for Self-Evolving LLM Agents** — Zheng 等，2026-06。一种将验证、分布内与分布外迁移分离的评估协议——这正是大多数 Harness 演进论文所缺失的分离。

</details>

### 智能体任务基准

Harness 论文所汇报结果的基底基准。

1. Terminal-Bench：在命令行界面中对智能体进行高难度真实任务基准测试（Terminal-Bench: Benchmarking Agents on Hard, Realistic Tasks in Command Line Interfaces）。[[论文]](https://arxiv.org/abs/2601.11868) `arXiv 2026-01`
1. xbench：以职业对齐的真实世界评估追踪智能体生产力缩放（xbench: Tracking Agents Productivity Scaling with Profession-Aligned Real-World Evaluations）。[[论文]](https://arxiv.org/abs/2506.13651) `arXiv 2025-06`
1. AgentIF-OneDay：面向日常场景通用 AI 智能体的任务级指令遵循基准（AgentIF-OneDay: A Task-level Instruction-Following Benchmark for General AI Agents in Daily Scenarios）。[[论文]](https://arxiv.org/abs/2601.20613) `arXiv 2026-01`
1. DeepSearchQA：弥合深度研究智能体的全面性差距（DeepSearchQA: Bridging the Comprehensiveness Gap for Deep Research Agents）。[[论文]](https://arxiv.org/abs/2601.20975) `arXiv 2026-01`
1. BrowseComp-Plus：更公平、更透明的深度研究智能体评估基准（BrowseComp-Plus: A More Fair and Transparent Evaluation Benchmark of Deep-Research Agent）。[[论文]](https://arxiv.org/abs/2508.06600) `arXiv 2025-08`
1. OdysseyBench：评估 LLM 智能体在长程复杂办公应用工作流上的表现（OdysseyBench: Evaluating LLM Agents on Long-Horizon Complex Office Application Workflows）。[[论文]](https://arxiv.org/abs/2508.09124) `arXiv 2025-08`
1. OfficeBench：跨多应用办公自动化的语言智能体基准测试（OfficeBench: Benchmarking Language Agents across Multiple Applications for Office Automation）。[[论文]](https://arxiv.org/abs/2407.19056) `arXiv 2024-07`
1. DeepPlanning：带可验证约束的长程智能体规划基准测试（DeepPlanning: Benchmarking Long-Horizon Agentic Planning with Verifiable Constraints）。[[论文]](https://arxiv.org/abs/2601.18137) `arXiv 2026-01`
1. WebWalker：网页遍历中的 LLM 基准测试（WebWalker: Benchmarking LLMs in Web Traversal）。[[论文]](https://arxiv.org/abs/2501.07572) `arXiv 2025-01`
1. PaperSearchQA：使用 RLVR 学习在科学论文上进行搜索与推理（PaperSearchQA: Learning to Search and Reason over Scientific Papers with RLVR）。[[论文]](https://arxiv.org/abs/2601.18207) `arXiv 2026-01`
1. TaskCraft：智能体任务的自动化生成（TaskCraft: Automated Generation of Agentic Tasks）。[[论文]](https://arxiv.org/abs/2506.10055) `arXiv 2025-06`


<details>
<summary>阅读笔记——作者、机制与证据</summary>

- **Terminal-Bench: Benchmarking Agents on Hard, Realistic Tasks in Command Line Interfaces** — Merrill 等，2026-01。终端任务；在固定骨干模型下进行 Harness 研究时最常见的比较基准。
- **xbench: Tracking Agents Productivity Scaling with Profession-Aligned Real-World Evaluations** — Chen 等，2025-06。旨在追踪生产力而非受限于基准饱和的职业对齐评估。
- **AgentIF-OneDay: A Task-level Instruction-Following Benchmark for General AI Agents in Daily Scenarios** — Chen 等，2026-01。面向更长程日常场景的任务级指令遵循。
- **DeepSearchQA: Bridging the Comprehensiveness Gap for Deep Research Agents** — Gupta 等，2026-01。涵盖 17 个领域的 900 条提示词，用于多步信息搜寻，瞄准全面性而非单一答案检索。
- **BrowseComp-Plus: A More Fair and Transparent Evaluation Benchmark of Deep-Research Agent** — Chen 等，2025-08。通过控制检索语料库解决网页浏览评估中的透明度与公平性问题。
- **OdysseyBench: Evaluating LLM Agents on Long-Horizon Complex Office Application Workflows** — Wang 等，2025-08。跨越多个应用的长程办公工作流。
- **OfficeBench: Benchmarking Language Agents across Multiple Applications for Office Automation** — Wang 等，2024-07。OdysseyBench 所扩展的早期多应用办公基准。
- **DeepPlanning: Benchmarking Long-Horizon Agentic Planning with Verifiable Constraints** — Zhang 等，2026-01。测试全局受限优化（时间与预算）而非步骤级正确性，这正是 Harness 质量显现之处。
- **WebWalker: Benchmarking LLMs in Web Traversal** — Wu 等，2025-01。关注遍历深度而非检索广度，隔离出浅层 RAG 无法触及的部分。
- **PaperSearchQA: Learning to Search and Reason over Scientific Papers with RLVR** — Burgess 等，2026-01。科学文献搜索，使用可验证奖励强化学习（RLVR）监督搜索过程而非仅监督最终答案。
- **TaskCraft: Automated Generation of Agentic Tasks** — Shi 等，2025-06。智能体评估的自动化任务生成，解决多步工具使用数据稀缺的问题。

</details>

---

## 证据与批判

检验 Harness 演进是否真正有效的论文。

1. 重新思考智能体 Harness 演进的评估（Rethinking the Evaluation of Harness Evolution for Agents）。[[论文]](https://arxiv.org/abs/2607.12227) `arXiv 2026-07`
1. Harness 更新不等于 Harness 收益：解耦自我演进 LLM 智能体中的演进能力（Harness Updating Is Not Harness Benefit: Disentangling Evolution Capabilities in Self-Evolving LLM Agents）。[[论文]](https://arxiv.org/abs/2605.30621) `arXiv 2026-05`
1. Harness 优化的价值在何处？自我演进 LLM 智能体中的局部收益与预算分割陷阱（Where Does Harness-Optimization Value Live? Localized Gains and the Budget-Splitting Trap in Self-Evolving LLM Agents）。[[论文]](https://arxiv.org/abs/2609.02889) `arXiv 2026-09`
1. 智能体优化器会复利叠加吗？Terminal-Bench 2.0 上的持续学习评估（Do Agent Optimizers Compound? A Continual-Learning Evaluation on Terminal-Bench 2.0）。[[论文]](https://arxiv.org/abs/2607.14004) `arXiv 2026-07`
1. 安全 Harness 自我演进：可行性与局限性的理论分析（Safe Harness Self-Evolution: A Theoretical Analysis of Feasibility and Limits）。[[论文]](https://arxiv.org/abs/2609.08175) `arXiv 2026-09`
1. **Practice Makes Unsafe: Skill Misevolution in Self-Improving LLM Agents** — Mao 等，2026-08。完整收录于[技能（Skills）](#skills)；任何自我改进循环的安全侧失效模式。


<details>
<summary>阅读笔记——作者、机制与证据</summary>

- **Rethinking the Evaluation of Harness Evolution for Agents** — Wang 等，2026-07。**主要的质疑制衡论文。** 提出两个核心论点：Harness 演进本身就是一种迭代搜索，因此必须在匹配的反馈与推理预算下与简单的任务级搜索基线对比；且由于搜索与最终评估共享同一基准，所报告的收益存在对该任务集过拟合的风险。在 Terminal-Bench 2.1 上使用 GPT-5.4 和 Claude Opus 4.6 与测试时缩放及发现基线对比后，发现 Harness 演进并未稳定超越它们，且对留出任务的泛化有限。这是本节中最重要的一篇论文。
- **Harness Updating Is Not Harness Benefit: Disentangling Evolution Capabilities in Self-Evolving LLM Agents** — Lin 等，2026-05。将 Harness *更新*能力与 Harness *收益*能力分离开来，证明二者在实证上解耦，并发现若无收益门控，许多自动更新会静默降低性能。直接对 AHE 和 Adaptive-Auto-Harness 的结果提出了限定。
- **Where Does Harness-Optimization Value Live? Localized Gains and the Budget-Splitting Trap in Self-Evolving LLM Agents** — Nguyen 等，2026-09。认为收益具有局部性，跨阶段分割评估预算是一个陷阱，是对标准循环的预算分配批判。
- **Do Agent Optimizers Compound? A Continual-Learning Evaluation on Terminal-Bench 2.0** — Wang 等，2026-07。大多数报告的收益都是一次性的：针对固定基准优化的智能体。本文检验连续多轮是否真正产生复利叠加，挑战了递归演进的前提。
- **Safe Harness Self-Evolution: A Theoretical Analysis of Feasibility and Limits** — Cai 等，2026-09。对 Harness 自我演进何时可行以及在何处可证明地崩溃进行了形式化理论探讨。

</details>

---

## 环境与环境演进

环境与 Harness 协同演进，否则 Harness 便失去了改进的参照对象。

1. EnvHarness：唤醒智能体学习的静态世界（EnvHarness: Awakening Static Worlds for Agent Learning）。[[论文]](https://arxiv.org/abs/2608.19880) `arXiv 2026-08`
1. 面向终端智能体的环境演进（Environment Evolution for Terminal Agents）。[[论文]](https://arxiv.org/abs/2609.04128) `arXiv 2026-09`
1. EnvScaler：通过程序化合成扩展 LLM 智能体的工具交互环境（EnvScaler: Scaling Tool-Interactive Environments for LLM Agent via Programmatic Synthesis）。[[论文]](https://arxiv.org/abs/2601.05808) `arXiv 2026-01`
1. ClawGym：构建高效 Claw 智能体的可扩展框架（ClawGym: A Scalable Framework for Building Effective Claw Agents）。[[论文]](https://arxiv.org/abs/2604.26904) `arXiv 2026-04`
1. Harness VLA：通过记忆引导智能体将冻结的 VLA 引导为可靠的操作原语（Harness VLA: Steering Frozen VLAs into Reliable Manipulation Primitives via Memory-Guided Agents）。[[论文]](https://arxiv.org/abs/2607.08448) `arXiv 2026-07`
1. 面向物理 AI 的 Harness 工程：机器人中间件即 Harness 层（Harness Engineering for Physical AI: Robot Middleware Is the Harness Layer）。[[论文]](https://arxiv.org/abs/2606.09416) `arXiv 2026-06`


<details>
<summary>阅读笔记——作者、机制与证据</summary>

- **EnvHarness: Awakening Static Worlds for Agent Learning** — Huang 等，2026-08。静态手工构建的环境对智能体的弱点视而不见且很快就会被“学完”；本文转而使环境具备自适应性。
- **Environment Evolution for Terminal Agents** — Fan 等，2026-09。将环境与智能体协同演进，理由是从头合成的环境随着前沿模型能力提升会失去效用。
- **EnvScaler: Scaling Tool-Interactive Environments for LLM Agent via Programmatic Synthesis** — Song 等，2026-01。工具交互沙盒的程序化合成，从环境侧解决同一数据稀缺问题。
- **ClawGym: A Scalable Framework for Building Effective Claw Agents** — Bai 等，2026-04。面向本地文件、工具和持久工作区状态上多步工作流的框架，具备可验证的训练数据合成与诊断性评估。
- **Harness VLA: Steering Frozen VLAs into Reliable Manipulation Primitives via Memory-Guided Agents** — Zhang 等，2026-07。将 Harness 理念引入机器人领域：围绕冻结的视觉-语言-动作（VLA）模型构建记忆引导的智能体层，应对 VLA 未曾训练过的部署扰动。
- **Harness Engineering for Physical AI: Robot Middleware Is the Harness Layer** — Lee 等，2026-06。提出机器人中间件*就是*具身系统的 Harness 层，是对工具循环式 Harness 定义的一个有益反例。

</details>

---

## 现实世界中的 Harness 与基础设施

1. OpenHands 软件智能体 SDK：面向生产级智能体的可组合可扩展基础（The OpenHands Software Agent SDK: A Composable and Extensible Foundation for Production Agents）。[[论文]](https://arxiv.org/abs/2511.03690) `arXiv 2025-11`
1. Polar：在任意 Harness 上大规模进行智能体强化学习（Polar: Agentic RL on Any Harness at Scale）。[[论文]](https://arxiv.org/abs/2605.24220) `arXiv 2026-05`
1. 智能体 AI 编程工具的 Harness 工程：一项探索性研究（Harness Engineering for Agentic AI Coding Tools: An Exploratory Study）。[[论文]](https://arxiv.org/abs/2602.14690) `arXiv 2026-02`
1. 扫描 Harness：AI 编程智能体配置中供应链缺陷的实证研究（Scanning the Harness: An Empirical Study of Supply-Chain Defects in AI Coding-Agent Configurations）。[[论文]](https://arxiv.org/abs/2609.07360) `arXiv 2026-09`
1. AI 编程智能体执行安全研究的碎片化：隔离、访问控制与检查时-使用时（TOCTOU）漏洞（The Balkanization of Execution-Security Research for AI Coding Agents: Isolation, Access Control, and Time-of-Check-to-Time-of-Use Vulnerabilities）。[[论文]](https://arxiv.org/abs/2607.05743) `arXiv 2026-07`
1. 从智能体循环到结构化图：LLM 智能体执行的调度器理论框架（From Agent Loops to Structured Graphs:A Scheduler-Theoretic Framework for LLM Agent Execution）。[[论文]](https://arxiv.org/abs/2604.11378) `arXiv 2026-04`


<details>
<summary>阅读笔记——作者、机制与证据</summary>

- **The OpenHands Software Agent SDK: A Composable and Extensible Foundation for Production Agents** — Wang 等，2025-11。事实上的开源基线 Harness（沙盒执行、生命周期控制、多 LLM 路由），也是 Harness 受控评估中最常被替换的脚手架。
- **Polar: Agentic RL on Any Harness at Scale** — Xu 等，2026-05。直接在任意真实 Harness 上进行强化学习训练；是已部署 Harness 系统与后训练之间的桥梁。
- **Harness Engineering for Agentic AI Coding Tools: An Exploratory Study** — Galster 等，2026-02。基于 2,853 个仓库，记录了 Claude Code、Copilot、Cursor CLI、Gemini CLI 和 Codex CLI 中的八种配置机制（上下文文件、技能、子智能体、命令、规则、设置、钩子、MCP）。是目前关于*实践者实际使用的可编辑表面*的最佳图谱。
- **Scanning the Harness: An Empirical Study of Supply-Chain Defects in AI Coding-Agent Configurations** — Kapner 等，2026-09。跨八种编程智能体布局发现并分类 Harness 组件的静态分析，并在其中发现了缺陷。是上一篇文献在安全领域的对应研究。
- **The Balkanization of Execution-Security Research for AI Coding Agents: Isolation, Access Control, and Time-of-Check-to-Time-of-Use Vulnerabilities** — Rashidi，2026-07。对生产级编程智能体中隔离、访问控制和 TOCTOU 漏洞的 39 篇论文进行的系统化梳理。
- **From Agent Loops to Structured Graphs:A Scheduler-Theoretic Framework for LLM Agent Execution** — Wei，2026-04。形式化控制循环本身，将执行模式映射到统一的调度器模型上，使可控性与表达力之间的权衡变得清晰。

</details>

---

## 综述

1. 从问答到任务完成：智能体系统与 Harness 设计综述（From Question Answering to Task Completion: A Survey on Agent System and Harness Design）。[[论文]](https://arxiv.org/abs/2606.20683) `arXiv 2026-06`
1. 现代智能体系统中的自我改进：综述（Self-Improvements in Modern Agentic Systems: A Survey）。[[论文]](https://arxiv.org/abs/2607.13104) `arXiv 2026-07`
1. 终端智能体：命令行环境中 AI 智能体综述（Terminal Agents: A Survey of AI Agents in Command-Line Environments）。[[论文]](https://arxiv.org/abs/2608.20485) `arXiv 2026-08`
1. **Memory in the Age of AI Agents** — Hu 等，2025-12。智能体记忆综述。完整收录于[记忆与状态](#memory--state)。
1. 大语言模型智能体：方法论、应用与挑战综述（Large Language Model Agent: A Survey on Methodology, Applications and Challenges）。[[论文]](https://arxiv.org/abs/2503.21460) `arXiv 2025-03`
1. 用于规划的大语言模型：全面且系统的综述（Large Language Models for Planning: A Comprehensive and Systematic Survey）。[[论文]](https://arxiv.org/abs/2505.19683) `arXiv 2025-05`
1. 基于 MCP 的 LLM 智能体通信综述：以软件设计模式为中心的回顾（Survey of LLM Agent Communication with MCP: A Software Design Pattern Centric Review）。[[论文]](https://arxiv.org/abs/2506.05364) `arXiv 2025-06`


<details>
<summary>阅读笔记——作者、机制与证据</summary>

- **From Question Answering to Task Completion: A Survey on Agent System and Harness Design** — Guo 等，2026-06。追溯了四个范式（提示词工程 → 工作流与上下文工程 → Harness 工程 → 协同演进的智能体原生训练），并将运行时分解为六项职责：观测、上下文、控制、行动、状态、验证。
- **Self-Improvements in Modern Agentic Systems: A Survey** — Ren 等，2026-07。将智能体框定为基础模型 + 脚手架（提示词、记忆、工具、控制逻辑），并将自我改进形式化为作用于参数或脚手架的自诱导更新算子。这是本清单现有最清晰的分类体系，也是天然的姊妹篇。
- **Terminal Agents: A Survey of AI Agents in Command-Line Environments** — Bin 等，2026-08。关于 CLI Harness 场景及其基准的综述，大多数 Harness 对比都发生在该环境中。
- **Large Language Model Agent: A Survey on Methodology, Applications and Challenges** — Luo 等，2025-03。涵盖面广的方法论综述，是智能体架构总体上的重要标准参考文献。
- **Large Language Models for Planning: A Comprehensive and Systematic Survey** — Cao 等，2025-05。专注于规划的综述，覆盖了最常被 Harness 优化器编辑的组件。
- **Survey of LLM Agent Communication with MCP: A Software Design Pattern Centric Review** — Sarkar & Sarkar，2025-06。通过经典软件设计模式解读智能体–工具通信，这正是讨论 Harness 基础设施的恰当视角。

</details>

---
## 立场论文与技术博客

### 奠基文本

1. 我的 AI 采纳之旅（My AI Adoption Journey）。[[博客]](https://mitchellh.com/writing/my-ai-adoption-journey) `Blog 2026-02`
1. Harness 工程：在智能体优先的世界中利用 Codex（Harness engineering: leveraging Codex in an agent-first world）。[[博客]](https://openai.com/index/harness-engineering/) `Blog 2026-02`
1. Harness 工程——初步思考（Harness Engineering — first thoughts）。[[博客]](https://martinfowler.com/articles/exploring-gen-ai/harness-engineering-memo.html) `Blog 2026-02`
1. 面向编程智能体用户的 Harness 工程（Harness engineering for coding agent users）。[[博客]](https://martinfowler.com/articles/harness-engineering.html) `Blog 2026-04`
1. 智能体 Harness 工程（Agent Harness Engineering）。[[博客]](https://addyosmani.com/blog/agent-harness-engineering/) `Blog 2026-04`
1. 面向自我改进的 Harness 工程（Harness Engineering for Self-Improvement）。[[博客]](https://lilianweng.github.io/posts/2026-07-04-harness/) `Blog 2026-07`


<details>
<summary>阅读笔记——作者、机制与证据</summary>

- **My AI Adoption Journey** — Mitchell Hashimoto，2026-02。术语的出处。第 5 步“构建 Harness（Engineer the Harness）”将这一实践定义为：每当智能体犯错时，就设计一个方案使其不再犯同样的错，形式可以是隐式提示词或程序化工具。这是作为*工程实践*的 Harness 演进奠基文本，比研究脉络早了数月。
- **Harness engineering: leveraging Codex in an agent-first world** — Ryan Lopopolo，OpenAI，2026-02。引爆 2026 年讨论的博文：一个团队在零人工编写代码的情况下构建大型代码库，以及支撑其运转的 Harness 实践：仓库作为唯一真源、约 100 行的 `AGENTS.md` 作为索引而非手册、通过自定义 lint 与结构测试机械化强制架构、智能体可读的可观测性，以及处理文档漂移的后台智能体。
- **Harness Engineering — first thoughts** — Birgitta Böckeler，2026-02。OpenAI 博文发布数日后的早期第三方解读。指出“harness”一词在该文中仅出现一次，将其实践归类为上下文工程、架构约束与清理智能体，并批评其忽略了功能验证。
- **Harness engineering for coding agent users** — Birgitta Böckeler，Thoughtworks，2026-04。将 Harness 框定为代码库的控制论调节器：*引导器（guides）*（前馈）与*传感器（sensors）*（反馈），各自又分为*计算型*或*推理型*，并跨越可维护性、架构适应度与行为三个维度。引入了“可 Harness 性（harnessability）”作为技术选型标准，以及“Harness 模板”作为服务模板的继任者。
- **Agent Harness Engineering** — Addy Osmani，2026-04。对该立场最精炼的综合陈述：“Agent = Model + Harness。如果你不是模型，你就是 Harness。”引入了**棘轮效应（ratchet）**（好的 `AGENTS.md` 中的每一行都应能追溯到某个具体出过错的地方），并指出随着模型改进，Harness 是*迁移*而非萎缩。文中二手引用了基准数据，因此请将其数字视为线索而非实证。
- **Harness Engineering for Self-Improvement** — Lilian Weng，2026-07。将 Harness 工程与递归自我改进传统（Good 1965, Yudkowsky 2008）联系起来，认为 Harness 是目前自我改进切实可行的层面。将整个领域组织为设计模式（工作流自动化、文件系统作为持久记忆、子智能体与后台任务）、Harness 层与核心智能之争，以及四条优化路径（上下文工程、工作流设计、自改进 Harness 与演化搜索），最后落脚于与模型权重的联合优化。其基准附录本身也是一份极佳的索引。

</details>

### 实践中的 Harness 演进

1. 用 Harness 工程改进 Deep Agents（Improving Deep Agents with harness engineering）。[[博客]](https://www.langchain.com/blog/improving-deep-agents-with-harness-engineering) `Blog 2026-02`
1. 面向长时运行应用开发的 Harness 设计（Harness design for long-running application development）。[[博客]](https://www.anthropic.com/engineering/harness-design-long-running-apps) `Blog 2026-03`
1. 智能体 Harness 的解剖（The Anatomy of an Agent Harness）。[[博客]](https://www.langchain.com/blog/the-anatomy-of-an-agent-harness) `Blog 2026-03`
1. 我们移除了智能体 80% 的工具（We removed 80% of our agent's tools）。[[博客]](https://vercel.com/blog/we-removed-80-percent-of-our-agents-tools) `Blog 2025-12`
1. AI 智能体的上下文工程：构建 Manus 的经验教训（Context Engineering for AI Agents: Lessons from Building Manus）。[[博客]](https://manus.im/blog/Context-Engineering-for-AI-Agents-Lessons-from-Building-Manus) `Blog 2025-07`
1. 作为“软件工程师”的 Ralph Wiggum（Ralph Wiggum as a "software engineer"）。[[博客]](https://ghuntley.com/ralph/) `Blog 2025-07`
1. 氛围工程（Vibe engineering）。[[博客]](https://simonwillison.net/2025/Oct/7/vibe-engineering/) `Blog 2025-10`
1. StrongDM 的 AI 团队如何甚至不看代码就构建出严肃的软件（How StrongDM's AI team build serious software without even looking at the code）。[[博客]](https://simonwillison.net/2026/Feb/7/software-factory/) `Blog 2026-02`
1. 多智能体：什么真正有效（Multi-Agents: What's Actually Working）。[[博客]](https://cognition.com/blog/multi-agents-working) `Blog 2026-04`


<details>
<summary>阅读笔记——作者、机制与证据</summary>

- **Improving Deep Agents with harness engineering** — Vivek Trivedy，LangChain，2026-02。已发表的最强纯 Harness 结果：将模型固定为 gpt-5.2-codex，仅改动提示词、工具和中间件，Terminal Bench 2.0 从 52.8% → 63.6% → 66.5%。具名干预措施包括：在退出前强制验证的完成前检查清单、循环检测中间件、上下文注入，以及将算力集中于规划与验证的“推理三明治（reasoning sandwich）”。此外还描述了一个挖掘执行轨迹并提出 Harness 编辑的轨迹分析技能——即生产环境中的 Harness 自我改进。
- **Harness design for long-running application development** — Prithvi Rajasekaran，Anthropic，2026-03。一个带有冲刺契约和浏览器驱动用户级评估的规划器/生成器/评估器 Harness。报告了一个复古游戏制作器案例（仅带 Harness 版本产出了可玩结果）以及一个浏览器 DAW 上分项计费 124.70 美元的运行实例。其核心论点正是本清单所依托的观点：Harness 组件编码了关于模型局限性的假设，而这些假设会过期，因此随着模型进步，有价值的 Harness 空间是迁移而非萎缩。
- **The Anatomy of an Agent Harness** — Vivek Trivedy，LangChain，2026-03。分类学文章：从特定的模型局限性推导出每个 Harness 组件：文件系统、作为通用工具的 bash、沙盒、上下文腐烂缓解措施、Ralph 循环、子智能体。是“如果你不是模型，你就是 Harness”这一表述以及“模型在后训练时就已与特定 Harness 耦合”这一观察的出处。
- **We removed 80% of our agent's tools** — Andrew Qu，Vercel，2025-12。用 bash 加上对语义层的文件系统访问取代了定制的 text-to-SQL 工具，仅保留两个工具。是“Harness 简化胜过 Harness 堆砌”的经典数据点。二次转述中广泛引用的数字各有差异，请将其视为方向性参考。
- **Context Engineering for AI Agents: Lessons from Building Manus** — Yichao Ji，Manus，2025-07。关于生产级 Harness 反复重建的一手记录，作者称之为“随机研究生下降（Stochastic Graduate Descent）”。认为 KV-cache 命中率是最重要的生产指标，并主张遮蔽（masking）工具而非移除工具、以文件系统作为上下文，以及在上下文中保留失败的动作。
- **Ralph Wiggum as a "software engineer"** — Geoffrey Huntley，2025-07。“Ralph 循环”的出处：每次迭代都在全新的上下文窗口中运行智能体，并将所有状态推入文件和 git。提出确定性来自作为背压（backpressure）的编译器、测试与 linter。是后续 Harness 研究中引用最多的原语。
- **Vibe engineering** — Simon Willison，2025-10。早于“harness”标签，从实践者角度提出了相同论点：LLM 所奖赏的实践（测试先行、规划、文档、版本控制、CI、评审文化）正是 Harness 所制度化的东西。
- **How StrongDM's AI team build serious software without even looking at the code** — Simon Willison，2026-02。记录了一个人类从不阅读或审查代码的 Harness：验证从“测试变绿”转向概率性场景，并以克隆 API 的数字孪生作为测试基底。以其美元计价的 Harness 指标以及 Willison 本人对其经济性的质疑而闻名。
- **Multi-Agents: What's Actually Working** — Cognition，2026-04。多智能体路线的制衡声音：认为驱动可靠性的是上下文工程而非智能体数量，基于两条原则：共享完整轨迹，以及将动作视为承载隐式决策。报告了一个干净上下文的评审智能体在评审上胜过原编码者，归因于上下文腐烂。

</details>

### 上下文与工具工程

1. 构建高效的 AI 智能体（Building Effective AI Agents）。[[博客]](https://www.anthropic.com/engineering/building-effective-agents) `Blog 2024-12`
1. 面向 AI 智能体的高效上下文工程（Effective context engineering for AI agents）。[[博客]](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents) `Blog 2025-09`
1. 为 AI 智能体编写高效工具——使用 AI 智能体（Writing effective tools for AI agents—using AI agents）。[[博客]](https://www.anthropic.com/engineering/writing-tools-for-agents) `Blog 2025-09`
1. 使用 MCP 执行代码：构建更高效的 AI 智能体（Code execution with MCP: building more efficient AI agents）。[[博客]](https://www.anthropic.com/engineering/code-execution-with-mcp) `Blog 2025-11`
1. 我们如何构建多智能体研究系统（How we built our multi-agent research system）。[[博客]](https://www.anthropic.com/engineering/multi-agent-research-system) `Blog 2025-06`


<details>
<summary>阅读笔记——作者、机制与证据</summary>

- **Building Effective AI Agents** — Erik Schluntz & Barry Zhang，Anthropic，2024-12。奠基性的审慎提醒：最成功的部署使用的是简单的可组合模式而非框架，只有在明确有帮助时才应增加复杂度。
- **Effective context engineering for AI agents** — Anthropic，2025-09。“上下文腐烂（context rot）”和“注意力预算（attention budget）”这两个词汇的来源，以及后来 Harness 工作将其作为组件对待的三种长程技术（压缩、结构化笔记与子智能体架构）。
- **Writing effective tools for AI agents—using AI agents** — Anthropic，2025-09。将工具接口视为 Harness 杠杆率最高的表面，并通过让智能体对照留出集优化自身工具描述来闭合循环——一个早期的 Harness 演进循环。
- **Code execution with MCP: building more efficient AI agents** — Anthropic，2025-11。将 MCP 服务器呈现为磁盘上由智能体从代码中调用的文件，而非消耗上下文的工具定义。报告在具有大量中间结果的工作流上，token 消耗从约 150,000 降至 2,000。
- **How we built our multi-agent research system** — Anthropic，2025-06。带有隔离的子智能体上下文的编排器-工作者架构；报告仅 token 用量就解释了大部分性能方差，以及一个重写 MCP 描述并缩短后续任务完成时间的工具测试智能体——另一个早期的 Harness 优化结果。

</details>

### 立场论文

1. 语言智能体的 Harness 工程：作为控制、能动性与运行时的 Harness 层（Harness Engineering for Language Agents: The Harness Layer as Control, Agency, and Runtime）。[[论文]](https://www.preprints.org/manuscript/202603.1756/v1) `Preprint 2026-03`
1. 证据门控提示词优化：让智能体系统在不信任自身的前提下自我改进（Evidence-Gated Prompt Optimization: Letting Agent Systems Improve Themselves Without Trusting Them）。[[论文]](https://zenodo.org/records/21537407) `Preprint 2026-07`


<details>
<summary>阅读笔记——作者、机制与证据</summary>

- **Harness Engineering for Language Agents: The Harness Layer as Control, Agency, and Runtime** — He 等，2026-03。*（出版方屏蔽自动验证；元数据据预印本落地页。）* 最形式化的非 arXiv 论述：将 Harness 定义为控制、能动性与运行时的三元组，主张应将其作为一等对象而非隐藏的实现残留予以报告。提出了 **HarnessCard**，一种用于将 Harness 效应与模型效应分离的报告制品，是[作为变量的 Harness](#the-harness-as-a-variable) 中度量问题的非 arXiv 对应物。
- **Evidence-Gated Prompt Optimization: Letting Agent Systems Improve Themselves Without Trusting Them** — Aram Faghfouri，2026-07。提出了针对自我改进系统的强制约束（LLM 裁判必须来自不同模型家族、留出验收门控、强制风险报告），并报告了一种**古德哈特差距（Goodhart gap）**：自评优化器认证了留出集上的收益，而独立预言机测得为零。与[证据与批判](#evidence--critique)中的评估关切直接相关。

</details>

---
## 相关 Awesome 清单

- [awesome-harness-engineering](https://github.com/ai-boost/awesome-harness-engineering) — 面向实践者：基础文章、设计原语、参考实现、安全性与构建 Harness 的模板。本清单的布局沿用了该项目。 ![Stars](https://img.shields.io/github/stars/ai-boost/awesome-harness-engineering?style=flat-square&label=★&color=yellow)
- [awesome-agent-harness](https://github.com/RUCAIBox/awesome-agent-harness) — RUCAIBox 的综述配套清单，跨越工作流、记忆、技能库与编排绘制 Harness 设计图谱，包含 500+ 篇参考文献。 ![Stars](https://img.shields.io/github/stars/RUCAIBox/awesome-agent-harness?style=flat-square&label=★&color=yellow)
- [Awesome Code as Agent Harness Papers](https://github.com/YennNing/Awesome-Code-as-Agent-Harness-Papers) — *Code as Agent Harness* 综述的配套清单，按接口、机制与扩展组织。 ![Stars](https://img.shields.io/github/stars/YennNing/Awesome-Code-as-Agent-Harness-Papers?style=flat-square&label=★&color=yellow)
- [awesome-rsi](https://github.com/lobehub/awesome-rsi) — 递归自我改进图谱，设有专门的 Harness 与脚手架演进章节，并涵盖模型、具身系统与安全性。 ![Stars](https://img.shields.io/github/stars/lobehub/awesome-rsi?style=flat-square&label=★&color=yellow)
- [awesome-agent-evolution](https://github.com/Shiyao-Huang/awesome-agent-evolution) — 智能体自我演进的证据图谱，将其框定为作用于提示词、记忆、工作流、代码或权重的变更循环。 ![Stars](https://img.shields.io/github/stars/Shiyao-Huang/awesome-agent-evolution?style=flat-square&label=★&color=yellow)
- [Awesome-Self-Improving-Agents](https://github.com/FrontisAI/Awesome-Self-Improving-Agents) — 经验时代的智能体，设有元智能体与演进编排章节。 ![Stars](https://img.shields.io/github/stars/FrontisAI/Awesome-Self-Improving-Agents?style=flat-square&label=★&color=yellow)
- [Awesome-Agent-Engineering](https://github.com/ggjy/Awesome-Agent-Engineering) — 智能体系统与 Harness 设计综述的配套合集。 ![Stars](https://img.shields.io/github/stars/ggjy/Awesome-Agent-Engineering?style=flat-square&label=★&color=yellow)

---

## 贡献

请参阅 [CONTRIBUTING.md](CONTRIBUTING.md)。

---

## 许可证

[CC0](LICENSE)
