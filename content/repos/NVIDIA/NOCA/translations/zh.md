<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/readme/noca-dark.svg">
    <img src="docs/readme/noca-light.svg" width="820" alt="NVIDIA-Labs Open Computer Agent (NOCA)">
  </picture>
</p>

<h3 align="center">从单个终端跨多台桌面运行 AI 智能体。</h3>

<p align="center">
  <a href="https://github.com/NVIDIA"><img src="docs/readme/nvidia.svg" alt="NVIDIA"></a>
  <a href="https://arxiv.org/abs/2612.29645"><img src="docs/readme/arxiv.svg" alt="arXiv 2612.29645"></a>
  <a href="https://arxiv.org/pdf/2612.29645"><img src="docs/readme/paper.svg" alt="NOCA 论文（PDF）"></a>
  <a href="https://research.nvidia.com/ai-security/five-controls-help-keep-computer-use-agents-within-scope"><img src="docs/readme/blog.svg" alt="NVIDIA 博客"></a>
  <a href="LICENSE"><img src="docs/readme/license.svg" alt="许可证：Apache 2.0"></a>
</p>

<p align="center">
  <strong>
  <a href="https://nvidia-noca.docs.buildwithfern.com/noca/docs/overview">文档</a> &nbsp;·&nbsp;
  <a href="https://nvidia-noca.docs.buildwithfern.com/noca/docs/quickstart">快速开始</a> &nbsp;·&nbsp;
  <a href="docs/cli/README.md">CLI 参考</a> &nbsp;·&nbsp;
  <a href="examples/demos/README.md">示例</a> &nbsp;·&nbsp;
  <a href="https://arxiv.org/abs/2612.29645">论文</a> &nbsp;·&nbsp;
  <a href="https://research.nvidia.com/ai-security/five-controls-help-keep-computer-use-agents-within-scope">博客</a> &nbsp;·&nbsp;
  <a href="SECURITY.md">安全</a>
  </strong>
</p>

**NOCA** 是一款实验性工具包，面向研究 AI 智能体如何在桌面应用、浏览器和终端中安全操作计算机的科研人员。你可以用它在隔离的目标机器上运行任务，切换用于规划与执行的模型，并检查工具审批记录、已录制的操作以及执行结果。

NOCA 提供智能体及用于配置、运行和检查实验的工具。[NVIDIA OpenShell](https://github.com/NVIDIA/OpenShell) 提供智能体运行所在的沙箱环境，并具备针对文件系统和网络访问的运行时控制。目标机器与智能体沙箱相互隔离，其控制器通过目标用户的会话执行操作。

https://github.com/user-attachments/assets/e2138b01-bcf1-4cb4-9120-080ea8edf0b7

<p align="center">
  <sub>一个从单个终端通过脚本并行运行八台虚拟机、八个沙箱和八项任务的实验示例。</sub>
</p>

请先阅读[快速开始](hosted_docs/docs/quickstart/index.mdx)来配置 NOCA、运行你的第一个任务，并查看其回答与操作记录。之后可以从[可复现示例](examples/demos/README.md)中选择任务。

## 研究重点

- **安全控制：** 研究沙箱策略、凭据隔离与工具审批如何约束智能体的访问权限和操作行为。
- **规划与执行：** 探究智能体如何将自然语言目标转化为跨图形界面应用、浏览器和 Shell 的具体操作。
- **模型配置：** 对比用于规划、执行和评估的不同模型组合。
- **任务分析：** 检查已录制的操作、中间状态与最终结果，以分析智能体的行为表现和失败案例。

本仓库中的代码、配置指南与示例运行均可用于实验与评估。

## 基准测试结果

以下结果来自 NOCA 使用下表所列模型的实际运行记录。对于 OSWorld，第一个百分比表示完全成功的任务占比，括号中的百分比包含部分得分。

| 基准测试 | 模型 | 任务数 | 指标 | 结果 |
| --- | --- | ---: | --- | ---: |
| OSWorld 1.0 | Claude Opus 5.5 | 360 | 完全成功（含部分得分） | **88.1% (90.8%)** |
| OSWorld 2.1 | Claude Opus 5.5 | 108 | 完全成功（含部分得分） | **44.4% (83.0%)** |
| WebArena-Verified | Claude Opus 5.5 | 678 / 812 | 通过率 | **76.4%** |
| MyPCBench | Claude Opus 4.8 | 184 | 满分任务数占比 | **63.6%** |
| MyPCBench | GPT-5.6-sol | 184 | 满分任务数占比 | **60.3%** |
| WeaveBench | Claude Opus 4.7 | 114 | 通过率（得分 ≥ 0.80） | **42.1%** |

## 仓库内容

| 组件 | 功能说明 | 从这里开始 |
| --- | --- | --- |
| **CLI** (Go) | 创建并管理虚拟机与智能体沙箱、路由模型请求，以及启动和监控任务。 | [CLI 文档](docs/cli/README.md) |
| **Agent** (Python) | 实验性的规划、工具执行与结果评估模块，支持计算机、浏览器和终端工具，运行于 [OpenShell](https://github.com/NVIDIA/OpenShell) 沙箱内。 | [`agent/`](agent/) 与 [Agent 文档](agent/docs/README.md) |
| **VM 服务** | 运行在目标机器上的 HTTPS 服务，使智能体能够控制屏幕、浏览器和终端。以 GitHub Release 归档形式发布，并由 CLI 自动安装。 | [VM 使用说明](docs/cli/README.md#vm-usage) |
| **文档站点** | 包含配置指南、架构说明与 CLI 参考，基于 `hosted_docs/` 使用 Fern 构建。 | [`hosted_docs/`](hosted_docs/README.md) |

## 工作原理

![NOCA 架构：操作者驱动 CLI，CLI 创建运行智能体的 OpenShell 沙箱，智能体通过 HTTPS 工具服务控制目标虚拟机](docs/architecture.svg)

1. 你或自动化脚本运行 CLI 命令。CLI 会准备一台目标虚拟机（使用 Multipass，或通过 SSH 连接你自己的机器）并在其上启动计算机、浏览器和终端服务。
2. CLI 基于智能体镜像创建 OpenShell 沙箱，并将其关联至目标虚拟机。
3. 沙箱内的智能体通过 HTTPS 调用虚拟机服务，并向你配置的模型端点询问下一步操作。CLI 的路由器会将提供商凭据隔离在沙箱之外。
4. 任务状态与执行事件会被保存以供检查。你可以通过 CLI 读取日志、响应输入请求、审核工具审批并控制任务执行。

详情请参阅[架构概览](docs/architecture.md)与[智能体架构](agent/docs/architecture.md)。

## 运行实验

按照[快速开始](hosted_docs/docs/quickstart/index.mdx)配置 NOCA，运行一个桌面观察任务，并检查结果与事件日志。

随后可从[可复现示例](examples/demos/README.md)中挑选任务。示例索引页说明了每个示例的功能，并链接至其任务提示词、输入文件、环境配置、模型设置与预期结果。

例如，照片调色任务会将一组原图/修图参考对的风格迁移到另一张图片上。

## 智能体

该智能体是位于 [`agent/`](agent/) 中的 Python 包，基于 [Pydantic AI](https://ai.pydantic.dev) 构建。它以容器镜像 `ghcr.io/nvidia/noca` 的形式发布，CLI 在创建沙箱时会自动拉取并校验该镜像。

- **智能体角色：** 规划器（planner）提出步骤，执行器（executors）通过计算机、浏览器或终端工具执行操作，评估器（assessor）根据任务要求评估结果。
- **审批与反馈：** 可配置的工具审批与输入请求机制，让研究人员能够在运行过程中检查操作并提供反馈。
- **模型配置：** 规划与执行角色可使用不同的 OpenAI 兼容端点，评估器则沿用规划器的模型配置。本仓库不内置任何模型权重。
- **工具访问：** 支持接入 [MCP 服务器](agent/docs/guides/mcp.md)提供的工具，也可在 [Lite 模式](agent/docs/guides/lite.md)下不经模型直接发送控制器请求。

如需单独运行智能体，请参考 [Agent README](agent/README.md)。

## 示例实验

### 检查已录制的运行记录

同一照片调色任务在 OSWorld 2.1 上的一次真实运行记录已发布于 [NOCA traces 数据集](https://huggingface.co/datasets/ssam12345/OSWorld-NOCA-Traces)。在 `weekly-2.1-full-20261119T234636Z-c15bb5c` 批次中，任务 `061` 使用了智能体版本 `c15bb5c`。这是一次历史基准测试的录制记录，并非来自快速开始指南或当前发行版的运行输出。该数据集目前受限访问。

在第 7 步预测中，[轨迹文件](https://huggingface.co/datasets/ssam12345/OSWorld-NOCA-Traces/blob/main/osworld-v2/weekly-2.1-full-20261119T234636Z-c15bb5c/runs-a1/061-a1/20261120T090812549453Z/tasks/061/runs/20261120T090812801659Z/tasks/061/traj.jsonl)记录了一次保存修图后照片并校验文件的终端操作。该操作返回码为 `0`，部分输出如下：

```text
-rw-r--r-- 1 user user 8640099 Nov 20 17:14 IMG_7318_edited.jpg
JPEG (6048, 8064) RGB 596
```

同一次运行的[汇总文件](https://huggingface.co/datasets/ssam12345/OSWorld-NOCA-Traces/blob/main/osworld-v2/weekly-2.1-full-20261119T234636Z-c15bb5c/runs-a1/061-a1/20261120T090812549453Z/tasks/061/runs/20261120T090812801659Z/tasks/061/summary.json)中的部分字段如下：

```json
{
  "score": 1.0,
  "predictions": 25,
  "agent_status": "succeeded",
  "terminal_commands": 7,
  "used_requests": 27
}
```

汇总文件报告了任务完成情况与基准得分。本次运行同时使用了终端操作与桌面交互。对于你自己的运行记录，可以检查[任务事件](agent/docs/guides/budgets-and-audit.md#audit-traces)、执行结果与保存的产物。

每段录屏展示一次独立的 NOCA 运行过程，加速至约三分钟并在屏幕上标注了关键步骤。实际效果取决于所配置的模型、任务与目标环境。

### 查找照片拍摄地点

仅凭一张街景照片，智能体读取路标信息，在 Google 街景中匹配场景并返回地理坐标。

https://github.com/user-attachments/assets/2f68761d-dc42-4a77-93a1-262c21661948

### 为两人预订火车行程

在订票网站上规划多段铁路行程，同时遵守旅客对日期、换乘次数和费用的约束条件。

https://github.com/user-attachments/assets/d3928f07-ad0a-4bce-8e09-d0762ca12348

### 根据视频重建 3D 零件

观看一段 CAD 操作参考视频，随后在 SolveSpace 中复现该零件并保存。

https://github.com/user-attachments/assets/f2dd43c8-aed5-406a-ad79-3860633a15aa

### 在 Overleaf 中处理合著者批注

在共享的 LaTeX 项目中，在其他作者同时编辑的情况下逐条处理审阅批注。

https://github.com/user-attachments/assets/ab6fc91f-66b4-477d-a40b-54a517683398

### 修复心率监测仪电路板

在 KiCad 中补上缺失的模拟前端芯片，将其接入原理图并在 PCB 板上完成布线。

https://github.com/user-attachments/assets/038f621f-9bc9-4807-9cf4-c246461f04a9

## 文档

| 主题 | 文档位置 |
| --- | --- |
| CLI 命令、配置、沙箱与虚拟机 | [CLI 文档](docs/cli/README.md) |
| 智能体安装、配置与架构 | [Agent 文档](agent/docs/README.md) |
| CLI 架构与任务协议 | [架构说明](docs/architecture.md)、[CLI 协议](docs/cli-protocol-spec.md) |
| 沙箱中的 MCP 服务器 | [MCP 支持](docs/mcp-support.md) |
| 已签名的智能体镜像 | [已签名智能体](docs/signed-agent.md) |
| 凭据存储、SSH 与文件传输 | [凭据存储](docs/credential-storage.md)、[SSH 传输](docs/ssh-transport.md)、[VM 传输](docs/vm-transfer.md) |
| 开发容器与本地 CI | [开发容器](docs/dev-container.md)、[本地 GitHub Actions](docs/local-github-actions.md) |

## 引用

如果你在研究中使用了 NOCA，请引用[我们的论文](https://arxiv.org/abs/2612.29645)。

```bibtex
@article{li2026noca,
  title = {{NVIDIA-Labs Open Computer Agent (NOCA)}: Secure, Scalable Computer Use},
  author = {Li, Xuelin and Pillai, Abhishek and Nayak, Samir Kumar and Chen, Yuan and
            Shrimali, Samyak and Somayajula, Sanjana and Fu, Michael and Murphy, Kris and Sessions, Nicola},
  journal = {arXiv preprint arXiv:2612.29645},
  year = {2026},
  url = {https://arxiv.org/abs/2612.29645}
}
```

## 社区

- **缺陷反馈与功能建议：** [GitHub Issues](https://github.com/NVIDIA/NOCA/issues)。可获得支持的范围请参阅 [SUPPORT.md](SUPPORT.md)。
- **安全漏洞：** 请遵循 [SECURITY.md](SECURITY.md) 的指引，切勿提交公开 Issue。
- **贡献、行为准则与治理：** [CONTRIBUTING.md](CONTRIBUTING.md)、[CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md)、[GOVERNANCE.md](GOVERNANCE.md) 与 [MAINTAINERS.md](MAINTAINERS.md)。

## 许可证

Copyright (c) 2026 NVIDIA CORPORATION & AFFILIATES. All rights reserved.

由 NVIDIA 编写的项目代码采用 Apache License 2.0 许可，详见 [LICENSE](LICENSE)。第三方组件保留其各自的许可条款。

| 来源或集合 | 组件 | 许可条款 | 许可证与声明文件 |
| --- | --- | --- | --- |
| [`agent/`](agent/) | NOCA Python 智能体源码 | NVIDIA 编写的代码采用 Apache-2.0；依赖项保留各自条款 | [`agent/LICENSE`](agent/LICENSE)、[`agent/NOTICE`](agent/NOTICE) 与[智能体依赖范围](THIRD_PARTY_NOTICES.md#agent-source) |
| [`3p_agents/codex/`](3p_agents/codex/README.md) | 本地 Codex 框架与镜像构建 | 框架与 OpenAI Codex CLI 采用 Apache-2.0；内嵌组件保留各自条款 | [Codex 第三方声明](3p_agents/codex/THIRD_PARTY_NOTICES.md)及保留的上游 LICENSE 与 NOTICE |
| [`internal/vmdashboard/assets/vendor/novnc/`](internal/vmdashboard/assets/vendor/novnc/) | noVNC 1.6.0 及内嵌 DES 代码 | MPL-2.0、BSD-2-Clause 与 BSD-3-Clause | [`LICENSE.txt`](internal/vmdashboard/assets/vendor/novnc/LICENSE.txt)、[`LICENSE.MPL-2.0`](internal/vmdashboard/assets/vendor/novnc/docs/LICENSE.MPL-2.0)、[`LICENSE.BSD-2-Clause`](internal/vmdashboard/assets/vendor/novnc/docs/LICENSE.BSD-2-Clause)、[`LICENSE.BSD-3-Clause`](internal/vmdashboard/assets/vendor/novnc/docs/LICENSE.BSD-3-Clause)，以及位于 [`third_party/licenses/vendor/noVNC/`](third_party/licenses/vendor/noVNC/) 的保留副本 |
| [`internal/vmdashboard/assets/vendor/novnc/lib/vendor/pako/`](internal/vmdashboard/assets/vendor/novnc/lib/vendor/pako/) | pako | MIT | [`internal/vmdashboard/assets/vendor/novnc/lib/vendor/pako/LICENSE`](internal/vmdashboard/assets/vendor/novnc/lib/vendor/pako/LICENSE) 与保留副本 [`third_party/licenses/vendor/noVNC/LICENSE.pako-MIT`](third_party/licenses/vendor/noVNC/LICENSE.pako-MIT) |
| 生成的 noVNC 产物包 | Babel helpers | MIT | [`internal/vmdashboard/assets/vendor/novnc/licenses/babel/LICENSE`](internal/vmdashboard/assets/vendor/novnc/licenses/babel/LICENSE) 与保留副本 [`third_party/licenses/vendor/babel/LICENSE`](third_party/licenses/vendor/babel/LICENSE) |
| 生成的 noVNC 产物包 | regenerator-runtime | MIT | [`internal/vmdashboard/assets/vendor/novnc/licenses/regenerator-runtime/LICENSE`](internal/vmdashboard/assets/vendor/novnc/licenses/regenerator-runtime/LICENSE) 与保留副本 [`third_party/licenses/vendor/regenerator-runtime/LICENSE`](third_party/licenses/vendor/regenerator-runtime/LICENSE) |
| [`third_party/licenses/go-stdlib/go1.26.12/`](third_party/licenses/go-stdlib/go1.26.12/) | Go 1.26.12 运行时与标准库 | BSD-3-Clause 及附加宽松声明 | [`LICENSE`](third_party/licenses/go-stdlib/go1.26.12/LICENSE)、[`PATENTS`](third_party/licenses/go-stdlib/go1.26.12/PATENTS) 与 [`THIRD_PARTY_NOTICES`](third_party/licenses/go-stdlib/go1.26.12/THIRD_PARTY_NOTICES) |
| [`third_party/licenses/go/`](third_party/licenses/go/) | [`THIRD_PARTY_DEPENDENCIES.csv`](THIRD_PARTY_DEPENDENCIES.csv) 中列出的版本化 Go 模块 | 按组件区分：MIT、BSD-2-Clause、BSD-3-Clause 或 Apache-2.0 | 各版本化模块目录中保留的 `LICENSE`、`LICENSE.txt`、`NOTICE`、`PATENTS` 及许可证声明 `README.md` 文件 |
| [`third_party/licenses/npm/`](third_party/licenses/npm/) | `eval`、`format`、`khroma`、`require-like`、minimatch 及其 matcher 与 brace-expansion 依赖 | 按组件区分：MIT 与 BlueOak-1.0.0 | 各版本化包目录中保留的上游许可证文件或 README 声明 |
| [共享软件包许可证](third_party/licenses/README.md) | 控制器与智能体镜像所使用的 Python、Rust、原生及 Ubuntu 软件包声明 | 按组件条款，包含 GPL/LGPL、运行时例外与 Microsoft 运行时条款 | [汇总表](third_party/licenses/SUMMARY.csv)、按包/版本归类的保留声明与源码来源记录 |
| [产物清单](third_party/inventories/README.md) | 经审查的控制器归档与 Ubuntu 24.04 智能体镜像新增内容 | 每项产物均记录了组件与平台范围 | 归档/镜像标识、原始来源与成员路径、源码交付记录及待审事项 |

关于署名与分发范围请参阅 [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md)，保留许可证索引请参阅 [third_party/licenses/README.md](third_party/licenses/README.md)，完整文档依赖清单请参阅 [THIRD_PARTY_NPM_DEPENDENCIES.csv](THIRD_PARTY_NPM_DEPENDENCIES.csv)。公开发布筹备进度记录于 [OPEN_SOURCE_CHECKLIST.md](OPEN_SOURCE_CHECKLIST.md)。

## 外部材料

声明与免责条款：本软件会自动获取、访问外部材料或与之交互。这些获取的外部材料并非随本软件一同分发，仅受其各自独立的条款、条件和许可证约束。您需自行负责查找、审阅并遵守所有适用的条款、条件和许可证，并自行核验任何所获取外部材料的安全性、完整性以及对您具体使用场景的适用性。本软件按“现状”（"AS IS"）提供，不附带任何形式的保证。作者对任何所获取的外部材料不作任何陈述或保证，亦不对因您使用或无法使用本软件或任何所获取的外部材料而产生的任何损失、损害、责任或法律后果承担任何责任。使用本软件及所获取的外部材料需由您自行承担风险。

NVIDIA 自动获取的内容包括 [OpenShell 发布版本](https://github.com/NVIDIA/OpenShell/releases)、[NOCA 智能体镜像](https://github.com/NVIDIA/NOCA/pkgs/container/noca)以及 [NOCA 服务发布归档](https://github.com/NVIDIA/NOCA/releases)。智能体镜像构建使用了来自 NVIDIA 镜像仓库的 `nvcr.io/nvidia/base/ubuntu:24.04`。所配置的模型提供商、MCP 服务器及远程服务各自保留其原有条款。有关镜像基础层、源码交付与署名位置，请参阅[智能体容器发布证据](agent/docs/container-publishing.md)。
