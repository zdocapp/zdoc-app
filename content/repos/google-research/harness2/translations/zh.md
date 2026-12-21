<h3 align="center">
  <img src="assets/Harness2-wordmark.png" alt="Harness²" width="360"><br>
  面向开放世界的递归智能体编排框架
</h3>

<p align="center">
  <a href="https://arxiv.org/pdf/2610.14224"><img src="https://img.shields.io/badge/Paper-arXiv-EA4335?logo=arxiv&logoColor=white" alt="Paper"></a>
  <a href="https://harness2.github.io"><img src="https://img.shields.io/badge/Website-harness2.github.io-4285F4?logo=googlechrome&logoColor=white" alt="Website"></a>
  <a href="docs/BENCHMARKS.md"><img src="https://img.shields.io/badge/Docs-Benchmark%20guides-FBBC04" alt="Benchmark guides"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/License-Apache%202.0-34A853" alt="License"></a>
</p>

<p align="center">
  <a href="docs/BENCHMARKS.md#jobbench">
    <img src="assets/harness2-setup.gif" alt="安装、配置并运行 JobBench：uv pip install -e '.[render]'、harness2-setup jb，然后运行 harness2 --bench jb --k 1 --mode parallel。点击查看前置条件与命令。" width="640">
  </a>
</p>

**Harness**（运行框架/编排层）是指围绕模型构建、使其能够作为智能体（Agent）行动的整个系统：包括提示词、工具、记忆、技能、编排逻辑等。**Harnessing** 则是优化该系统的过程。

Harness² 是一个即插即用的框架，用于在开放世界中实现**递归智能体编排（recursive agent harnessing）**，使智能体能够应对在 Harness 设计阶段未曾见过的任务。它在保持模型权重不变的前提下，连接了两个层级的递归：

* **任务级递归（Task-level recursion）**：通过对比式的 **Propose–Probe–Compose（提议–探测–组合）** 步骤优化当前任务的执行 Harness：提出修改建议，在同一任务上探测其效果，并在无需真实标签（ground-truth）反馈的情况下，基于不同执行结果之间的行为对比来组合出优化后的 Harness。
* **编排级递归（Harnessing-level recursion）**：利用每个任务中采纳的 Harness 以及有证据支撑的经验教训，持续更新一个持久化的*改进 Harness（improvement harness）*，以指导后续任务的优化。

<p align="center">
  <a href="assets/harness2_pipeline.png">
    <img src="assets/harness2_pipeline.png" alt="Harness² 流程示意图。任务级递归：智能体执行器运行初始 Harness，Harness 编辑器提出通用（invariant）与领域（domain）修改建议，候选探测任务执行这些修改，Harness 组合器将它们整合为最终 Harness。编排级递归：经验反思器对该步骤进行反思，并更新用于下一个任务的改进 Harness。" width="100%">
  </a>
</p>

在三个专业基准测试和四种模型–Harness 配置下，仅执行一次 Harness² 步骤即可让 GLM-5 和 Gemini 3.5 Flash 超越其基础 Harness：在 WorkBuddy-Bench 上最高提升 11.5 分，在 JobBench 上最高提升 4.5 分，在 LAB 的部分通过率（partial pass rate）上最高提升 11.8 个百分点。增加任务级递归预算还能带来进一步提升。

当前发布版本支持**并行与顺序递归**、**OpenCode 与 Codex 执行器**，以及 **JobBench、LAB 和 WorkBuddy-Bench**。

## 视频概览

https://github.com/user-attachments/assets/76b10548-b14b-4c8f-9aa5-a93662df4d56

## 目录

- [视频概览](#video-overview)
- [Harness 组件](#harness-components)
- [安装](#install)
- [运行基准测试](#run-a-benchmark)
- [实验](#experiments)
- [网络访问](#web-access)
- [结果与断点续跑](#results-and-resume)
- [引用](#citation)
- [参与贡献](#contributing)
- [许可证](#license)
- [免责声明](#disclaimer)

## Harness 组件

Harness² 在模型周围暴露了八个可编辑组件：**系统提示词（system prompt）、护栏（guardrails）、记忆（memory）、工具指引（tool guidance）、子智能体（subagents）、技能（skills）、脚本（scripts）和插件（plugins）**。它们分别控制上下文构建、工具接口、任务委派以及工具调用循环内的行为。

<p align="center">
  <a href="assets/components.png">
    <img src="assets/components.png" alt="按运行时角色分组的八个 Harness 组件：系统提示词、护栏、记忆和技能负责构建上下文；工具指引和脚本定义工具接口；子智能体编排委派任务；插件控制中间件。" width="100%">
  </a>
</p>

## 安装

请使用 **Linux、Python 3.12 和 [uv](https://docs.astral.sh/uv/getting-started/installation/)**。在仓库根目录下运行：

```bash
uv venv --python 3.12 .venv
source .venv/bin/activate
uv pip install -e '.[render]'
harness2-demo --output runs/demo --k 2
```

本地演示会使用确定性编辑器和真实的 Python 执行来运行两种递归模式，无需任何模型凭证。

如需运行基于模型的基准测试，请安装 **Node.js 20+、Google Cloud CLI** 以及相应的[基准测试依赖](docs/SETUP.md#requirements)。LAB 需要 Pandoc 和 Poppler；WorkBuddy-Bench 需要 Docker。然后配置模型：

```bash
cp .env.example .env
# Edit .env with your Vertex AI project and model IDs.
gcloud auth application-default login
```

有关模型设置、其他认证方式以及 [Codex 执行器](docs/SETUP.md#codex-executor)的说明，请参阅[安装配置指南](docs/SETUP.md)。

## 运行基准测试

以下示例将安装 LAB 并运行一个任务，然后评估并报告其结果。基于模型的运行会产生 API 费用，建议先从小规模任务子集开始。

```bash
harness2-setup lab
harness2-check --bench lab
harness2 --bench lab --k 1 --mode parallel \
  --only-domains antitrust-competition --max-tasks 1
harness2-judge --bench lab --k 1 --mode parallel
harness2-report --bench lab --k 1 --mode parallel
```

顺序递归使用相同的命令，只需将参数改为 `--mode sequential`。`--k` 为任务级递归预算；详见[实验](#experiments)。评估（judge）和报告（report）阶段必须使用与优化运行相同的基准测试、执行器、子集、`--k`、`--mode` 和随机种子。在 `harness2` 命令中添加 `--dry-run` 可在不调用模型的情况下预览所选任务。

| 基准测试 | 任务类型 | 安装命令 | 指南 |
|---|---|---|---|
| JobBench | 专业工作 | `harness2-setup jb` | [JobBench](docs/BENCHMARKS.md#jobbench) |
| LAB | 法律工作 | `harness2-setup lab` | [LAB](docs/BENCHMARKS.md#lab) |
| WorkBuddy-Bench | 办公、Web 与代码 | `harness2-setup wb` | [WorkBuddy](docs/BENCHMARKS.md#workbuddy-bench) |

每条命令仅选择一个基准测试。对于 WorkBuddy，在 setup 之后的每条命令中还需要指定 `--subset office`、`--subset web` 或 `--subset code`。[基准测试指南](docs/BENCHMARKS.md)介绍了各自的数据、领域和评分方式。

## 实验

任务级递归可通过两种方式扩展：**并行递归（parallel recursion）**探索多个候选 Harness，并基于它们的执行证据组合优化结果；**顺序递归（sequential recursion）**则将优化后的 Harness 和累积的证据传递到后续连续的 Propose–Probe–Compose 步骤中。

<p align="center">
  <a href="assets/harness2_recursion_modes.png">
    <img src="assets/harness2_recursion_modes.png" alt="扩展任务级递归的两种方式。并行模式：探测 k 个通用候选 Harness 和 k 个领域特定候选 Harness，然后基于共享证据生成 k 个组合结果。顺序模式：将优化后的 Harness 和累积证据传递过连续的 k 个 Propose–Probe–Compose 步骤。" width="100%">
  </a>
</p>
<p align="center"><em>并行递归探索得更广；顺序递归优化得更深。</em></p>

| 选项 | 行为 |
|---|---|
| `--k 1` | 执行一次 Propose–Probe–Compose 步骤 |
| `--k K --mode parallel` | 探测 `K` 个通用候选和 `K` 个领域特定候选，然后生成 `K` 个组合结果 |
| `--k K --mode sequential` | 通过连续的 `K` 个步骤迭代优化 Harness |
| `--substrate cx` | 使用 Codex 替代默认的 OpenCode 执行器 |

在每个任务结束后，编排级递归会保留被采纳的 Harness 以及有证据支撑的经验教训，以指导未来的优化。有关任务选择、并发控制、可复现性以及基线对比的详细信息，请参阅[实验指南](docs/EXPERIMENTS.md)。

## 网络访问

执行器的网络访问不受限制，且 Codex 运行时禁用了沙箱。公开的基准测试评分标准可能在线可访问。在正式评估前，请配置[网络限制](docs/EXPERIMENTS.md#web-access)，以防止智能体访问基准测试答案和评分准则。

## 结果与断点续跑

结果保存在 `runs/` 目录下，并在适用时按基准测试和子集组织。其中包含任务摘要、交付成果、采纳的 Harness、反思笔记以及评估结果。

重新执行相同命令即可从断点继续。更改模型或任务选择时，请指定新的 `HARNESS2_RUNS_DIR`。详情请参阅[结果与断点续跑](docs/EXPERIMENTS.md#results-and-resume)；每条命令也支持 `--help` 查看帮助。

## 引用

```bibtex
@article{xu2026harness2,
  title   = {Harness$^2$: Recursive Agent Harnessing for an Open World},
  author  = {Xu, Ruiyao and Chen, Yanfei and CuiZhu, Zhongying and Dalvi Mishra, Bhavana and Ming, Yifei and Yu, Han and Han, Rujun and Lee, Chen-Yu and Pfister, Tomas},
  journal = {arXiv preprint arXiv:2610.14224},
  year    = {2026},
  url     = {https://arxiv.org/abs/2610.14224}
}
```

## 参与贡献

请参阅 [CONTRIBUTING.md](CONTRIBUTING.md)。

## 许可证

Harness² 采用 [Apache 2.0](LICENSE) 许可证授权。位于 [`third_party/`](third_party/README.md) 下的第三方代码、基准测试和数据集保留其各自的上游许可证；详见[第三方声明](dependencies/README.md)。

## 免责声明

本项目并非 Google 官方支持的产品，也不适用于 [Google 开源软件漏洞奖励计划](https://bughunters.google.com/open-source-security)。
