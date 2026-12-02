<h1 align="center">
  <img src="images/agent_s.png" alt="标志" style="vertical-align:middle" width="60"> Agent S:
  <small>开放的计算机操作</small>
</h1>

<p align="center">
  <b>一款开源的计算机操作智能体，具备完全私密的本地设备模式。</b><br>
  选择「在此 Mac 上使用沙盒」（Sandbox on This Mac）并搭配本地 Ollama 模型，即可在你的 Mac 上运行智能体与模型推理。
</p>

<p align="center">
  <a href="https://github.com/simular-ai/Agent-S/releases/download/v0.3.13/Agent-S-macOS-0.3.13-arm64.dmg">
    <img src="https://img.shields.io/badge/Download%20for%20macOS-0969da?style=for-the-badge&amp;logo=apple&amp;logoColor=white" alt="下载 macOS 版 Agent S">
  </a>
  &nbsp;
  <a href="https://github.com/simular-ai/Agent-S/releases/download/v0.3.13/AgentS-Windows-x64-Setup-v0.3.13.exe">
    <img src="https://img.shields.io/badge/Download%20for%20Windows-0969da?style=for-the-badge" alt="下载 Windows 版 Agent S">
  </a>
  <br>
  Apple Silicon · macOS 14 或更高版本 &nbsp;·&nbsp; Windows 10/11 x64 —— 安装程序 <code>.exe</code>，或<a href="https://github.com/simular-ai/Agent-S/releases/download/v0.3.13/AgentS-Windows-x64-Portable-v0.3.13.zip">便携版 <code>.zip</code></a>
</p>

<p align="center">
  🏆 <a href="https://www.sai.work/">Sai</a> <a href="https://www.simular.ai/articles/sai-tops-osworld-2-0">登顶 OSWorld 2.0</a>，以更低成本（73%）击败 GPT 与 Opus &nbsp;·&nbsp;
  🏆 <a href="./gui_agents/s3/README.md">Agent S3</a> 是<a href="https://www.simular.ai/articles/agent-s3">首个在 OSWorld 上超越人类表现</a>的智能体（72.60%）
</p>

<p align="center">&nbsp;
<a href="https://trendshift.io/repositories/13151" target="_blank"><img src="https://trendshift.io/api/badge/repositories/13151" alt="simular-ai%2FAgent-S | Trendshift" style="width: 250px; height: 55px;" width="250" height="55"/></a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/OS-Windows-blue?logo=windows&logoColor=white" alt="Windows">
  <img src="https://img.shields.io/badge/OS-macOS-black?logo=apple&logoColor=white" alt="macOS">
  <img src="https://img.shields.io/badge/OS-Linux-yellow?logo=linux&logoColor=black" alt="Linux">
  <a href="https://discord.gg/E2XfsK9fPV">
    <img src="https://dcbadge.limes.pink/api/server/https://discord.gg/E2XfsK9fPV?style=flat" alt="Discord">
  </a>
  &nbsp;&nbsp;
  <a href="https://pepy.tech/projects/gui-agents">
    <img src="https://static.pepy.tech/badge/gui-agents" alt="PyPI 下载量">
  </a>
</p>

<div align="center">
  <!-- Keep these links. Translations will automatically update with the README. -->
  <a href="https://www.readme-i18n.com/simular-ai/Agent-S?lang=de">Deutsch</a> | 
  <a href="https://www.readme-i18n.com/simular-ai/Agent-S?lang=es">Español</a> | 
  <a href="https://www.readme-i18n.com/simular-ai/Agent-S?lang=fr">français</a> | 
  <a href="https://www.readme-i18n.com/simular-ai/Agent-S?lang=ja">日本語</a> | 
  <a href="https://www.readme-i18n.com/simular-ai/Agent-S?lang=ko">한국어</a> | 
  <a href="https://www.readme-i18n.com/simular-ai/Agent-S?lang=pt">Português</a> | 
  <a href="https://www.readme-i18n.com/simular-ai/Agent-S?lang=ru">Русский</a> | 
  <a href="https://www.readme-i18n.com/simular-ai/Agent-S?lang=zh">中文</a>
</div>

**Agent S** 是来自 [Simular](https://www.simular.ai) 的开源计算机操作智能体框架。用平实的英语向它下达任务即可。它会观察屏幕，在常见的桌面与 Web 应用中通过点击、输入和滚动来完成任务。支持 macOS、Windows 和 Linux。

## 🥳 更新动态
- [x] **2026/11/27** — 发布 **[macOS 版 Agent S v0.3.8](https://github.com/simular-ai/Agent-S/releases/tag/v0.3.8)**，新增聊天附件、上下文交接草稿以及重新设计的悬浮聊天窗口。
- [x] **2026/11/27** — 发布 **[macOS 版 Agent S v0.3.7](https://github.com/simular-ai/Agent-S/releases/tag/v0.3.7)**，新增智能体交接、内联共享审批、密码（Passwords）菜单，并修复安全问题。
- [x] **2026/11/26** — 发布 **[macOS 版 Agent S v0.3.6](https://github.com/simular-ai/Agent-S/releases/tag/v0.3.6)**，新增模型定价、OpenRouter 消费统计、可展开提示词，并修复沙盒关闭问题。
- [x] **2026/11/26** — 发布 **[macOS 版 Agent S v0.3.5](https://github.com/simular-ai/Agent-S/releases/tag/v0.3.5)**，新增沙盒 VPN 支持。
- [x] **2026/11/25** — 发布 **[macOS 版 Agent S v0.3.4](https://github.com/simular-ai/Agent-S/releases/tag/v0.3.4)**，新增侧边栏排序、应用内更新检查，以及内置的 DeepSeek Harness。
- [x] **2026/11/24** — 发布 **[Agent S v0.3.3](https://github.com/simular-ai/Agent-S/releases/tag/v0.3.3)**，提供经过公证的桌面安装包，并通过本地沙盒与本地 Ollama 模型实现完全私密的设备端计算机操作。
- [x] **2026/10/20**: 发布 **[Agent S4](./agent_s4/README.md)** 及其论文 ["Evolving Agent Interfaces"](https://arxiv.org/abs/2610.28601)：这是一个自主的计算机操作科学家，能够从任务经验中演进其智能体开展工作所借助的接口。借助 Qwen3.8-27B，Agent S4 在 OSWorld V2 上以 **21.3%** 创下开源新的最佳水平，是使用固定接口的同一模型的 3.8 倍，并以极低的成本超越 GPT-5.5（13.0%）与 Claude Opus 4.8（20.6%）。*（OSWorld V2 采用严格的二元通过/失败评分，没有部分得分，因此 21.3% 反映的是基准测试的难度，而非可靠性低——详情见 [Agent S4 README](./agent_s4/README.md)。）*
- [x] **2026/10/01**: **[Simular API](https://platform.simular.ai/)** 已正式上线。一分钟即可构建你的常驻计算机智能体。Simular Platform 是一套自主计算机 API，用于构建契合你需求的常驻智能体。世界级智能体基础设施，节省 90% token。[获取 API 密钥 →](https://platform.simular.ai/)

<details>
<summary>更早的更新</summary>

- [x] **2026/08/28**: [Sai 登顶 OSWorld 2.0，以更低成本（73%）击败 GPT 与 Opus](https://www.simular.ai/articles/sai-tops-osworld-2-0) —— 我们的生产级计算机操作智能体如今在最难的桌面基准测试上处于领先水平！
- [x] **2026/07/30**: [Agent S3 论文 "Scaling Agents for Computer Use"](https://arxiv.org/abs/2510.02250) 被 TMLR 2026 接收！
- [x] **2025/12/15**: Agent S3 以令人瞩目的 **72.60%** 得分，**首个**在 OSWorld 上超越人类水平！
- [x] **2025/10/02**: 发布 Agent S3 及其[技术论文](https://arxiv.org/abs/2510.02250)，在 OSWorld 上创下 **69.9%** 的新 SOTA（接近 72% 的人类表现），并在 WindowsAgentArena 与 AndroidWorld 上展现出强大的泛化能力！它同时更简单、更快速、更灵活。
- [x] **2025/08/01**: Agent S2.5 发布（gui-agents v0.2.5）：更简单、更好、更快！在 [OSWorld-Verified](https://os-world.github.io) 上创下新 SOTA！
- [x] **2025/07/07**: [Agent S2 论文](https://arxiv.org/abs/2504.00906) 被 COLM 2025 接收！蒙特利尔见！
- [x] **2025/04/27**: Agent S 论文在 ICLR 2025 Agentic AI for Science Workshop 上荣获最佳论文奖 🏆！
- [x] **2025/04/01**: 发布 [Agent S2 论文](https://arxiv.org/abs/2504.00906)，在 OSWorld、WindowsAgentArena 与 AndroidWorld 上取得新的 SOTA 结果！
- [x] **2025/03/12**: 发布 Agent S2 以及 [gui-agents](https://github.com/simular-ai/Agent-S) v0.2.0，这是计算机操作智能体（CUA）新的最佳水平，表现超越 OpenAI 的 CUA/Operator 与 Anthropic 的 Claude 3.7 Sonnet Computer-Use！
- [x] **2025/01/22**: [Agent S 论文](https://arxiv.org/abs/2410.08164) 被 ICLR 2025 接收！
- [x] **2025/01/21**: 发布 [gui-agents](https://github.com/simular-ai/Agent-S) 库 v0.1.2，支持 Linux 与 Windows！
- [x] **2024/12/05**: 发布 [gui-agents](https://github.com/simular-ai/Agent-S) 库 v0.1.0，让你轻松将 Agent-S 用于 Mac、OSWorld 与 WindowsAgentArena！
- [x] **2024/10/10**: 发布 [Agent S 论文](https://arxiv.org/abs/2410.08164) 与代码库！

</details>

## 🚀 快速开始

- **[Agent S 桌面应用](./app/README.md)** 可在你自己的机器或云计算机上运行计算机操作智能体。从 [GitHub Releases](https://github.com/simular-ai/Agent-S/releases/latest) 安装已签名的桌面应用——适用于 Apple Silicon（macOS 14 或更高版本）的 [macOS `.dmg`](https://github.com/simular-ai/Agent-S/releases/download/v0.3.13/Agent-S-macOS-0.3.13-arm64.dmg) 或 [Windows x64 安装程序 `.exe`](https://github.com/simular-ai/Agent-S/releases/download/v0.3.13/AgentS-Windows-x64-Setup-v0.3.13.exe)——或[从源码构建 Mac 应用](./app/macos/README.md)。
  - **在此 Mac 上使用沙盒（Sandbox on This Mac）** 在 Linux 虚拟机中运行工具。可选择 Ollama 配合本地模型进行设备端推理，或选择 OpenRouter 进行托管推理。
  - **此 Mac（This Mac）** 可在你的应用、终端和文件中工作，并对操作进行审批。可选择 Claude Code 或 DeepSeek 配合本地 Ollama 模型进行设备端推理。
  - **云计算机（Cloud Computer）** 可在 Sai 计算机或 Simular Box 上运行。
- **无需配置：** 通过 [Simular API](https://platform.simular.ai/) 在云计算机上运行我们的生产级智能体 [Sai](https://www.sai.work/)。参见 [API 文档](https://platform.simular.ai/documentation) 与[工作流模板库](https://www.simular.ai/workflow-templates)。
- **在你自己的计算机上：** 按照 [Agent S3 README](./gui_agents/s3/README.md) 操作。

## 📚 Agent S 版本

| 版本 | 简介 | 文档 | 论文 |
|---|---|---|---|
| **Agent S4** | 从自身任务经验中演进计算机操作智能体所使用的工具接口。OSWorld V2 开源最强水平（使用 Qwen3.8-27B 达 21.3%）。 | [README](./agent_s4/README.md) | [arXiv 2026](https://arxiv.org/abs/2610.28601) |
| **Agent S3** | 当前 `gui-agents` 中的智能体。首个在 OSWorld 上超越人类表现（72.60%）。 | [README](./gui_agents/s3/README.md) | [TMLR 2026](https://arxiv.org/abs/2510.02250) |
| **Agent S2.5** | 更简单、更快速的 Agent S2。 | [README](./gui_agents/s2_5/README.md) | — |
| **Agent S2** | 组合式的通用-专家框架。 | [README](./gui_agents/s2/README.md) | [COLM 2025](https://arxiv.org/abs/2504.00906) |
| **Agent S** | 首个版本：通过智能体-计算机接口像人类一样使用计算机。 | [README](./gui_agents/s1/README.md) | [ICLR 2025](https://arxiv.org/abs/2410.08164) |

## 💬 引用

如果你觉得本代码库有用，请引用：

```
@misc{Agent-S4,
      title={Evolving Agent Interfaces}, 
      author={Saaket Agashe and Yuzhe Yang and Gonzalo Gonzalez-Pumariega and Bhuvan Chandra Koduru and Chih-Lun Lee and Jiachen Yang and Ang Li and Xin Eric Wang},
      year={2026},
      eprint={2610.28601},
      archivePrefix={arXiv},
      primaryClass={cs.AI},
      url={https://arxiv.org/abs/2610.28601}, 
}

@misc{Agent-S3,
      title={The Unreasonable Effectiveness of Scaling Agents for Computer Use}, 
      author={Gonzalo Gonzalez-Pumariega and Vincent Tu and Chih-Lun Lee and Jiachen Yang and Ang Li and Xin Eric Wang},
      year={2025},
      eprint={2510.02250},
      archivePrefix={arXiv},
      primaryClass={cs.AI},
      url={https://arxiv.org/abs/2510.02250}, 
}

@misc{Agent-S2,
      title={Agent S2: A Compositional Generalist-Specialist Framework for Computer Use Agents}, 
      author={Saaket Agashe and Kyle Wong and Vincent Tu and Jiachen Yang and Ang Li and Xin Eric Wang},
      year={2025},
      eprint={2504.00906},
      archivePrefix={arXiv},
      primaryClass={cs.AI},
      url={https://arxiv.org/abs/2504.00906}, 
}

@inproceedings{Agent-S,
    title={{Agent S: An Open Agentic Framework that Uses Computers Like a Human}},
    author={Saaket Agashe and Jiuzhou Han and Shuyu Gan and Jiachen Yang and Ang Li and Xin Eric Wang},
    booktitle={International Conference on Learning Representations (ICLR)},
    year={2025},
    url={https://arxiv.org/abs/2410.08164}
}
```

## Star 历史

[![Star History Chart](https://api.star-history.com/svg?repos=simular-ai/Agent-S&type=Date)](https://star-history.com/#simular-ai/Agent-S&Date)
