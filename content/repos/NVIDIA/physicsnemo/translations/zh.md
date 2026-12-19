<!-- markdownlint-disable MD002 MD013 MD033 MD041 -->
<h1 align="center">NVIDIA PhysicsNeMo</h1>

<p align="center">
  <strong>使用 PyTorch 构建、训练并扩展物理 AI 模型。</strong>
</p>

<div align="center">
  <a href="https://pypi.org/project/nvidia-physicsnemo/"><img alt="PyPI" src="https://img.shields.io/pypi/v/nvidia-physicsnemo?label=PyPI&style=flat-square"></a>
  <a href="https://pepy.tech/projects/nvidia-physicsnemo"><img alt="PyPI 下载量" src="https://api.pepy.tech/badge/nvidia-physicsnemo/month"></a>
  <a href="https://docs.nvidia.com/physicsnemo/latest/"><img alt="文档" src="https://img.shields.io/badge/docs-latest-76B900?style=flat-square"></a>
  <a href="https://github.com/NVIDIA/physicsnemo/actions/workflows/install-ci.yml"><img alt="安装 CI" src="https://img.shields.io/github/actions/workflow/status/NVIDIA/physicsnemo/install-ci.yml?branch=main&label=install%20CI&style=flat-square"></a>
  <a href="https://app.codecov.io/gh/NVIDIA/physicsnemo"><img alt="Codecov" src="https://img.shields.io/codecov/c/github/NVIDIA/physicsnemo/main?style=flat-square"></a>
  <a href="https://github.com/NVIDIA/physicsnemo/blob/main/LICENSE.txt"><img alt="许可证" src="https://img.shields.io/github/license/NVIDIA/physicsnemo?style=flat-square"></a>
</div>

<p align="center">
  <a href="https://docs.nvidia.com/physicsnemo/latest/">文档</a> ·
  <a href="https://github.com/NVIDIA/physicsnemo/blob/main/examples/README.md">示例</a> ·
  <a href="https://docs.nvidia.com/physicsnemo/latest/physicsnemo/api_models.html">模型</a> ·
  <a href="https://nvidia.github.io/physicsnemo/blog/">博客</a> ·
  <a href="https://github.com/NVIDIA/physicsnemo/discussions">讨论区</a> ·
  <a href="https://github.com/NVIDIA/physicsnemo/blob/main/CONTRIBUTING.md">参与贡献</a>
</p>
<!-- markdownlint-enable MD013 MD033 MD041 -->

NVIDIA PhysicsNeMo 是一个面向物理机器学习（physics ML）、科学机器学习（SciML）以及科学工程 AI（AI for science and engineering）的开源 PyTorch 框架。它提供可复用的库组件以及端到端训练方案（recipes）。

<!-- Keep repository links absolute because this README is also rendered on PyPI. -->

```bash
pip install "nvidia-physicsnemo[cu13]"
```

如需 CUDA 12、基础安装、可选特性或源码环境配置，请参阅[安装选项](#installation-options)。

## PhysicsNeMo 应用展示

<!-- markdownlint-disable MD013 MD033 -->
<table width="100%">
  <tr>
    <th width="50%" align="center">空气动力学</th>
    <th width="50%" align="center">气象预报</th>
  </tr>
  <tr>
    <td width="50%" align="center"><a href="https://github.com/NVIDIA/physicsnemo/tree/main/examples/cfd/external_aerodynamics/active_learning_aero"><img width="100%" alt="留出集 ShiftSUV 车型上的真实值与 GeoTransolver 预测的压力及壁面切应力场" src="https://raw.githubusercontent.com/NVIDIA/physicsnemo/main/docs/img/al_shiftsuv_field_predictions.png"></a></td>
    <td width="50%" align="center"><a href="https://github.com/NVIDIA/physicsnemo/tree/main/examples/weather/regional_weather_diffusion"><img width="100%" alt="StormCast 预测结果与高分辨率气象分析的对比" src="https://raw.githubusercontent.com/NVIDIA/physicsnemo/main/docs/img/stormcast_rollout.gif"></a></td>
  </tr>
  <tr>
    <td width="50%" align="center" valign="top"><a href="https://github.com/NVIDIA/physicsnemo/tree/main/examples/cfd/external_aerodynamics/unified_external_aero_recipe"><strong>统一外气动方案</strong></a>：训练并对比主流表面与体场模型</td>
    <td width="50%" align="center" valign="top"><a href="https://github.com/NVIDIA/physicsnemo/tree/main/examples/weather/regional_weather_diffusion"><strong>StormCast</strong></a>：生成式区域气象预报</td>
  </tr>
  <tr>
    <th width="50%" align="center">半导体封装</th>
    <th width="50%" align="center">结构力学</th>
  </tr>
  <tr>
    <td width="50%" align="center"><a href="https://github.com/NVIDIA/physicsnemo/tree/main/examples/cfd/underfill_dispensing"><img width="100%" alt="GeoTransolver 预测与推进中环氧树脂界面的 CFD 仿真对比" src="https://raw.githubusercontent.com/NVIDIA/physicsnemo/main/docs/img/underfill/G20.gif"></a></td>
    <td width="50%" align="center"><a href="https://github.com/NVIDIA/physicsnemo/tree/main/examples/structural_mechanics/crash"><img width="100%" alt="整车碰撞变形的有限元仿真与 PhysicsNeMo 预测对比" src="https://raw.githubusercontent.com/NVIDIA/physicsnemo/main/docs/img/crash/crash.gif"></a></td>
  </tr>
  <tr>
    <td width="50%" align="center" valign="top"><a href="https://github.com/NVIDIA/physicsnemo/tree/main/examples/cfd/underfill_dispensing"><strong>底部填充点胶</strong></a>：基于 GeoTransolver 的瞬态环氧树脂界面预测</td>
    <td width="50%" align="center" valign="top"><a href="https://github.com/NVIDIA/physicsnemo/tree/main/examples/structural_mechanics/crash"><strong>碰撞动力学</strong></a>：变形网格上的瞬态代理模型</td>
  </tr>
  <tr>
    <th width="50%" align="center">地球物理学</th>
    <th width="50%" align="center">医疗健康</th>
  </tr>
  <tr>
    <td width="50%" align="center"><a href="https://github.com/NVIDIA/physicsnemo/tree/main/examples/geophysics/diffusion_fwi"><img width="100%" alt="物理引导 Diffusion FWI 的真实值、集合样本与集合均值" src="https://raw.githubusercontent.com/NVIDIA/physicsnemo/main/docs/img/diffusion_fwi_pi_predictions.png"></a></td>
    <td width="50%" align="center"><a href="https://github.com/NVIDIA/physicsnemo/tree/main/examples/healthcare/bloodflow_1d_mgn"><img width="100%" alt="沿患者个体血管中心线的 MeshGraphNet 与参考压力和流速场" src="https://raw.githubusercontent.com/NVIDIA/physicsnemo/main/docs/img/bloodflow_1d_mgn_results.gif"></a></td>
  </tr>
  <tr>
    <td width="50%" align="center" valign="top"><a href="https://github.com/NVIDIA/physicsnemo/tree/main/examples/geophysics/diffusion_fwi"><strong>Diffusion FWI</strong></a>：引导式生成全波形反演</td>
    <td width="50%" align="center" valign="top"><a href="https://github.com/NVIDIA/physicsnemo/tree/main/examples/healthcare/bloodflow_1d_mgn"><strong>心血管血流</strong></a>：基于 MeshGraphNet 的降阶预测</td>
  </tr>
  <tr>
    <th width="50%" align="center">数据中心热设计</th>
    <th width="50%" align="center">增材制造</th>
  </tr>
  <tr>
    <td width="50%" align="center"><a href="https://github.com/NVIDIA/physicsnemo/tree/main/examples/cfd/datacenter"><img width="100%" alt="数据中心热通道内的动态温度场" src="https://raw.githubusercontent.com/NVIDIA/physicsnemo/main/docs/img/datacenter_design_cfd.gif"></a></td>
    <td width="50%" align="center"><a href="https://github.com/NVIDIA/physicsnemo/tree/main/examples/additive_manufacturing/sintering_physics"><img width="100%" alt="螺旋金属部件的预测烧结变形与位移幅值" src="https://raw.githubusercontent.com/NVIDIA/physicsnemo/main/docs/img/vfgn_doc/screw.gif"></a></td>
  </tr>
  <tr>
    <td width="50%" align="center" valign="top"><a href="https://github.com/NVIDIA/physicsnemo/tree/main/examples/cfd/datacenter"><strong>数据中心气流</strong></a>：基于 3D U-Net 代理模型的实时温度与气流预测</td>
    <td width="50%" align="center" valign="top"><a href="https://github.com/NVIDIA/physicsnemo/tree/main/examples/additive_manufacturing/sintering_physics"><strong>金属烧结</strong></a>：基于图网络的变形预测</td>
  </tr>
</table>
<!-- markdownlint-enable MD013 MD033 -->

以上所有可视化成果均来自 PhysicsNeMo 的训练方案或工作流。

## 为什么选择 PhysicsNeMo

- **PyTorch 原生且可组合。** 可以直接使用完整模型架构、单个网络层、数值算子或数据变换，而无需替换现有的 PyTorch 工作流。
- **专为科学数据表征构建。** 支持规则网格、非结构化网格、点云、图结构以及嵌套物理场，同时保持其固有结构。
- **扩展单个样本本身。** 结合 PyTorch DistributedDataParallel（DDP）或 Fully Sharded Data Parallel 2（FSDP2），利用 `ShardTensor` 域并行能力将单个高分辨率样本拆分到多张 GPU 上计算。

## 探索训练方案（Recipes）

从现有方案出发，按你的数据、几何结构、物理规律与部署约束进行适配。按物理领域浏览：

- ✈️ **工程设计与 CFD：** 使用[统一外气动方案](https://github.com/NVIDIA/physicsnemo/tree/main/examples/cfd/external_aerodynamics/unified_external_aero_recipe)训练并对比主流表面和体场模型，或加速[数据中心气流](https://github.com/NVIDIA/physicsnemo/tree/main/examples/cfd/datacenter)仿真。
- 🌦️ **气象、气候与水文：** 基于[气象方案](https://github.com/NVIDIA/physicsnemo/tree/main/examples/weather)构建全球预报，或进行[洪水预测](https://github.com/NVIDIA/physicsnemo/tree/main/examples/weather/flood_modeling)。
- 🏗️ **结构力学与制造：** 模拟[变形结构](https://github.com/NVIDIA/physicsnemo/tree/main/examples/structural_mechanics/deforming_plate)。
- 🌍 **地球物理与地下系统：** 构建[油藏代理模型](https://github.com/NVIDIA/physicsnemo/tree/main/examples/reservoir_simulation)。
- 🫀 **医疗健康：** 执行[脑部异常检测](https://github.com/NVIDIA/physicsnemo/tree/main/examples/healthcare/brain_anomaly_detection)。
- ✨ **生成式与反演物理：** 将[扩散工具包](https://docs.nvidia.com/physicsnemo/latest/physicsnemo/api_diffusion.html)与[拓扑生成方案](https://github.com/NVIDIA/physicsnemo/tree/main/examples/generative/topodiff)组合使用。
- 🔁 **仿真-数据闭环：** 通过[主动学习](https://github.com/NVIDIA/physicsnemo/tree/main/examples/active_learning)筛选新的仿真样本。

浏览[完整示例目录](https://github.com/NVIDIA/physicsnemo/blob/main/examples/README.md)以查看全部可用方案。

### 探索 PhysicsNeMo 生态

PhysicsNeMo 提供可复用的模型、训练组件与方案。如需面向特定领域的应用层或数据准备工具，可进一步了解：

| 需求 | 推荐项目 |
| --- | --- |
| **科学数据准备** | [PhysicsNeMo Curator](https://github.com/NVIDIA/physicsnemo-curator)：提供面向 AI 就绪科学与工程数据集的提取、转换与加载（ETL）流水线 |
| **工程推理与设计** | [PhysicsNeMo CFD](https://github.com/NVIDIA/physicsnemo-cfd)：提供推理、评估、基准测试与设计工作流 |
| **气象与气候** | [Earth2Studio](https://github.com/NVIDIA/earth2studio)：用于构建与部署 AI 气象和气候工作流 |
| **原子尺度仿真** | [NVIDIA ALCHEMI Toolkit](https://github.com/NVIDIA/nvalchemi-toolkit)：提供 GPU 优先的训练、推理与动力学工作流，并结合 [ALCHEMI Toolkit Ops](https://github.com/NVIDIA/nvalchemi-toolkit-ops) 的优化原语 |

## 选择模型家族

PhysicsNeMo 模型都是标准的 `torch.nn.Module` 对象。请根据你的数据表征形式与待解决任务选择合适的模型家族。模型名称链接至源代码，最后一列链接至示例与论文。

### 代理模型与动力学

| 模型家族 | 数据表征 | 典型用途与入门参考 |
| --- | --- | --- |
| [FNO](https://github.com/NVIDIA/physicsnemo/tree/main/physicsnemo/models/fno) / [DPOT](https://github.com/NVIDIA/physicsnemo/tree/main/physicsnemo/models/dpot) | 规则笛卡尔网格；DPOT 增加了时间/历史维度 | 神经 PDE 算子与自回归动力学：[基于 FNO 的达西流](https://github.com/NVIDIA/physicsnemo/tree/main/examples/cfd/darcy_fno)、[DPOT 论文](https://arxiv.org/abs/2403.03542) |
| [MeshGraphNet](https://github.com/NVIDIA/physicsnemo/tree/main/physicsnemo/models/meshgraphnet) / [VFGN](https://github.com/NVIDIA/physicsnemo/tree/main/physicsnemo/models/vfgn) | 非结构化网格上的节点-边图 | 网格动力学与降阶仿真：[车辆碰撞](https://github.com/NVIDIA/physicsnemo/tree/main/examples/structural_mechanics/crash)、[心血管血流](https://github.com/NVIDIA/physicsnemo/tree/main/examples/healthcare/bloodflow_1d_mgn)、[金属烧结](https://github.com/NVIDIA/physicsnemo/tree/main/examples/additive_manufacturing/sintering_physics) |
| [Transolver](https://github.com/NVIDIA/physicsnemo/tree/main/physicsnemo/models/transolver) / [FLARE](https://github.com/NVIDIA/physicsnemo/tree/main/physicsnemo/models/flare) | 点集以及结构化或非结构化离散网格 | 大规模离散化 PDE 代理模型：[达西流](https://github.com/NVIDIA/physicsnemo/tree/main/examples/cfd/darcy_transolver)、[外气动](https://github.com/NVIDIA/physicsnemo/tree/main/examples/cfd/external_aerodynamics/unified_external_aero_recipe) |
| [GeoTransolver](https://github.com/NVIDIA/physicsnemo/tree/main/physicsnemo/models/geotransolver) | 点云或结构化/非结构化网格，结合几何与全局上下文 | 几何感知 CAE：[外气动](https://github.com/NVIDIA/physicsnemo/tree/main/examples/cfd/external_aerodynamics/unified_external_aero_recipe)、[底部填充点胶](https://github.com/NVIDIA/physicsnemo/tree/main/examples/cfd/underfill_dispensing) |
| [DoMINO](https://github.com/NVIDIA/physicsnemo/tree/main/physicsnemo/models/domino) | 几何点、采样表面/体场与结构化 SDF 网格 | 汽车空气动力学表面与体场预测：[论文](https://arxiv.org/abs/2501.13350) |
| [FIGConvNet](https://github.com/NVIDIA/physicsnemo/tree/main/physicsnemo/models/figconvnet) | 用分解二维网格表示的大规模 3D 点云 | 3D CAE 场与标量预测：[外气动](https://github.com/NVIDIA/physicsnemo/tree/main/examples/cfd/external_aerodynamics/figconvnet)、[车辆碰撞](https://github.com/NVIDIA/physicsnemo/tree/main/examples/structural_mechanics/crash) |
| [GLOBE](https://github.com/NVIDIA/physicsnemo/tree/main/physicsnemo/models/globe) | 边界网格与任意查询点 | 边界驱动 PDE 与大几何 CAE：[外气动](https://github.com/NVIDIA/physicsnemo/tree/main/examples/cfd/external_aerodynamics/unified_external_aero_recipe)、[论文](https://arxiv.org/abs/2511.15856) |
| [AeroJEPA](https://github.com/NVIDIA/physicsnemo/tree/main/physicsnemo/experimental/models/aerojepa) *（实验性；API 可能变动）* | 3D 表面点云、工况条件与查询点 | 气动表征学习与物理场预测：[教程](https://github.com/NVIDIA/physicsnemo/tree/main/examples/cfd/external_aerodynamics/aerojepa)、[论文](https://arxiv.org/abs/2605.05586) |

### 气象与气候

| 模型家族 | 数据表征 | 典型用途与入门参考 |
| --- | --- | --- |
| [AFNO](https://github.com/NVIDIA/physicsnemo/tree/main/physicsnemo/models/afno) | 规则二维场 | 全球气象预报：[统一气象方案](https://github.com/NVIDIA/physicsnemo/tree/main/examples/weather/unified_recipe) |
| [GraphCast](https://github.com/NVIDIA/physicsnemo/tree/main/physicsnemo/models/graphcast) | 经纬度场与多尺度二十面体网格图 | 全球自回归预报：[方案](https://github.com/NVIDIA/physicsnemo/tree/main/examples/weather/graphcast)、[论文](https://arxiv.org/abs/2212.12794) |
| [Pangu-Weather](https://github.com/NVIDIA/physicsnemo/tree/main/physicsnemo/models/pangu) / [FengWu](https://github.com/NVIDIA/physicsnemo/tree/main/physicsnemo/models/fengwu) | 多层经纬度网格 | 全球中期气象预报：[Pangu-Weather 方案](https://github.com/NVIDIA/physicsnemo/tree/main/examples/weather/pangu_weather)、[FengWu 论文](https://arxiv.org/abs/2304.02948) |
| [DLWP](https://github.com/NVIDIA/physicsnemo/tree/main/physicsnemo/models/dlwp) / [DLWP-HEALPix](https://github.com/NVIDIA/physicsnemo/tree/main/physicsnemo/models/dlwp_healpix) | 立方球网格或 HEALPix 网格 | 全球与耦合气象预报：[DLWP](https://github.com/NVIDIA/physicsnemo/tree/main/examples/weather/dlwp)、[DLWP-HEALPix](https://github.com/NVIDIA/physicsnemo/tree/main/examples/weather/dlwp_healpix) |

### 生成式与反演模型

| 模型家族 | 数据表征 | 典型用途与入门参考 |
| --- | --- | --- |
| [Diffusion U-Nets](https://github.com/NVIDIA/physicsnemo/tree/main/physicsnemo/models/diffusion_unets) / [DiT](https://github.com/NVIDIA/physicsnemo/tree/main/physicsnemo/models/dit) | 二维场或分块 Token | 随机区域气象预报、降尺度与反演问题：[StormCast 与 StormScope](https://github.com/NVIDIA/physicsnemo/tree/main/examples/weather/regional_weather_diffusion)、[Diffusion FWI](https://github.com/NVIDIA/physicsnemo/tree/main/examples/geophysics/diffusion_fwi) |
| [TopoDiff](https://github.com/NVIDIA/physicsnemo/tree/main/physicsnemo/models/topodiff) | 以设计约束为条件的二维拓扑场 | 生成式拓扑优化：[方案](https://github.com/NVIDIA/physicsnemo/tree/main/examples/generative/topodiff)、[论文](https://arxiv.org/abs/2208.09591) |

完整 API 与配置详情请参阅[模型目录](https://docs.nvidia.com/physicsnemo/latest/physicsnemo/api_models.html)。

## PhysicsNeMo 架构组成

框架采用分层设计，使高层工作流可以复用底层科学基础模块，而不必让底层基础设施反向依赖上层应用。

<!-- markdownlint-disable MD013 -->
```mermaid
flowchart TB
  apps["Applications and workflows<br/><a href='https://github.com/NVIDIA/physicsnemo/tree/main/examples'>Examples</a> · <a href='https://github.com/NVIDIA/physicsnemo/tree/main/physicsnemo/active_learning'>Active learning</a> · <a href='https://github.com/NVIDIA/physicsnemo/tree/main/physicsnemo/diffusion'>Diffusion</a>"]
  blocks["Physics AI building blocks<br/><a href='https://github.com/NVIDIA/physicsnemo/tree/main/physicsnemo/models'>Models</a> · <a href='https://github.com/NVIDIA/physicsnemo/tree/main/physicsnemo/datapipes'>Datapipes</a> · <a href='https://github.com/NVIDIA/physicsnemo/tree/main/physicsnemo/metrics'>Metrics</a> · <a href='https://github.com/NVIDIA/physicsnemo/tree/main/physicsnemo/domain_parallel'>Domain parallel</a> · <a href='https://github.com/NVIDIA/physicsnemo/tree/main/physicsnemo/optim'>Optim</a>"]
  base["Reusable foundations<br/><a href='https://github.com/NVIDIA/physicsnemo/tree/main/physicsnemo/mesh'>Mesh</a> · <a href='https://github.com/NVIDIA/physicsnemo/tree/main/physicsnemo/nn'>NN</a> · <a href='https://github.com/NVIDIA/physicsnemo/tree/main/physicsnemo/utils'>Utils</a> · <a href='https://github.com/NVIDIA/physicsnemo/tree/main/physicsnemo/distributed'>Distributed</a> · <a href='https://github.com/NVIDIA/physicsnemo/tree/main/physicsnemo/core'>Core</a>"]
  apps -->|"build on"| blocks
  blocks -->|"reuse"| base
  classDef workflow fill:#F5FAEF,stroke:#76B900,stroke-width:2px,color:#111111
  classDef building fill:#EEF7E1,stroke:#76B900,stroke-width:2px,color:#111111
  classDef foundation fill:#E8F5D0,stroke:#76B900,stroke-width:2px,color:#111111
  class apps workflow
  class blocks building
  class base foundation
```
<!-- markdownlint-enable MD013 -->

图中箭头遵循[导入分层契约](https://github.com/NVIDIA/physicsnemo/blob/main/.importlinter)允许的依赖方向。该架构图为简化示意，点击下方链接可查看各公开接口模块。

- **应用与工作流：** 可运行的[示例](https://github.com/NVIDIA/physicsnemo/tree/main/examples)、支持断点续跑的[主动学习闭环](https://github.com/NVIDIA/physicsnemo/tree/main/physicsnemo/active_learning)，以及[扩散模型](https://github.com/NVIDIA/physicsnemo/tree/main/physicsnemo/diffusion)的调度器、采样器、引导机制与多扩散组件。
- **物理 AI 构建模块：** 经过优化的[模型](https://github.com/NVIDIA/physicsnemo/tree/main/physicsnemo/models)、用于读取器/变换/GPU 预处理及多数据集采样的 [Datapipes](https://github.com/NVIDIA/physicsnemo/tree/main/physicsnemo/datapipes)、[评估指标](https://github.com/NVIDIA/physicsnemo/tree/main/physicsnemo/metrics)、[`ShardTensor` 域并行](https://github.com/NVIDIA/physicsnemo/tree/main/physicsnemo/domain_parallel)以及[优化模块](https://github.com/NVIDIA/physicsnemo/tree/main/physicsnemo/optim)。
- **可复用基础层：** 具备 GPU 拓扑、空间查询、网格重划分与可微变形能力的 [`Mesh` 与 `DomainMesh`](https://github.com/NVIDIA/physicsnemo/blob/main/physicsnemo/mesh/README.md)；涵盖求导、插值、几何、采样与渲染的[神经网络层与数值泛函](https://github.com/NVIDIA/physicsnemo/tree/main/physicsnemo/nn)；用于检查点保存、日志与性能分析的[实用工具](https://github.com/NVIDIA/physicsnemo/tree/main/physicsnemo/utils)；包含分布式 FFT 的[分布式原语](https://github.com/NVIDIA/physicsnemo/tree/main/physicsnemo/distributed)；以及[模型生命周期核心](https://github.com/NVIDIA/physicsnemo/tree/main/physicsnemo/core)。

[实验性模块](https://github.com/NVIDIA/physicsnemo/tree/main/physicsnemo/experimental)用于孵化 [AeroJEPA](https://github.com/NVIDIA/physicsnemo/tree/main/physicsnemo/experimental/models/aerojepa) 等新模型，以及不确定性量化、护栏（guardrails）、基于 LoRA 的参数高效微调和其他研究实用工具。

> **API 稳定性：** `physicsnemo.experimental` 下的 API 处于孵化阶段，可能在版本间发生变化。稳定模块遵循项目的语义化版本控制策略。API 变更与移除说明请参阅[更新日志][api-changelog]。

[api-changelog]: https://github.com/NVIDIA/physicsnemo/blob/main/CHANGELOG.md

## 配合编程智能体使用 PhysicsNeMo

本仓库包含两项由 NVIDIA 编写、适用于 Codex、Claude Code 及其他兼容编程智能体的技能：

- [PhysicsNeMo Discover](https://github.com/NVIDIA/physicsnemo/blob/main/skills/physicsnemo-discover/SKILL.md)：为 SciML 任务查找模型、Datapipes、示例与文档（[评测基准](https://github.com/NVIDIA/physicsnemo/blob/main/skills/physicsnemo-discover/BENCHMARK.md)）。
- [PhysicsNeMo ShardTensor](https://github.com/NVIDIA/physicsnemo/blob/main/skills/physicsnemo-shard-tensor/SKILL.md)：协助添加域并行、集成 DDP 或 FSDP2、实现分片感知算子以及编写多 GPU 正确性测试（[评测基准](https://github.com/NVIDIA/physicsnemo/blob/main/skills/physicsnemo-shard-tensor/BENCHMARK.md)）。

## 安装选项

有关当前支持的 Python 版本、可选依赖分组以及精确依赖约束，请参阅 [`pyproject.toml`](https://github.com/NVIDIA/physicsnemo/blob/main/pyproject.toml)。本 README 顶部的命令默认选择 CUDA 13 后端；如需改用 CUDA 12 后端，请运行：

```bash
pip install "nvidia-physicsnemo[cu12]" \
  --extra-index-url https://download.pytorch.org/whl/cu129
```

由于 pip 不会读取 `pyproject.toml` 中的索引配置，因此需要显式指定 CUDA 12.9 的 PyTorch 索引源。CUDA 12 后端仅支持 Linux，并使用 PyTorch 2.13（提供 CUDA 12.9 wheel 的最新版本）。

如需使用 PyPI 默认 PyTorch 发行版且不安装 CUDA 专属 RAPIDS 包的基础安装方式：

```bash
pip install nvidia-physicsnemo
```

可选特性可与任意后端组合安装，例如：

```bash
pip install "nvidia-physicsnemo[cu13,gnns]"
```

如需通过 [uv](https://docs.astral.sh/uv/) 从源码检出目录开展开发：

```bash
git clone https://github.com/NVIDIA/physicsnemo.git
cd physicsnemo
uv sync --extra cu13
```

### 声明与免责条款

安装 PhysicsNeMo 会自动下载其依赖项；部分 Datapipes 与示例在你的指令下也会下载数据集或模型检查点。

> 声明与免责条款：本软件会自动获取、访问外部资料或与之交互。这些获取到的外部资料不随本软件一起分发，仅受其各自独立的条款、条件与许可证约束。你应自行负责查找、审阅并遵守所有适用的条款、条件与许可证，并针对你的具体使用场景核实所获取资料的安全性、完整性与适用性。本软件按“现状（AS IS）”提供，不附带任何形式的保证。作者不对任何获取到的外部资料作出任何陈述或保证，也不对因使用或无法使用本软件或任何获取到的外部资料而产生的任何损失、损害、责任或法律后果承担责任。使用本软件及所获取外部资料的风险由你自行承担。

## 学习资源

你可以通过 [Hugging Face 上的 PhysicsNeMo Notebooks](https://huggingface.co/collections/nvidia/physicsnemo)、[AI for Science 训练营](https://github.com/openhackathons-org/End-to-End-AI-for-Science)以及[NVIDIA 深度学习培训中心自定进度课程](https://learn.nvidia.com/courses/course-detail?course_id=course-v1:DLI+S-OV-04+V1)进行学习。预训练模型与数据集可通过 [NGC 目录](https://catalog.ngc.nvidia.com/search?orderBy=scoreDESC&page=&pageSize=&query=PhysicsNeMo)获取。

## 社区与贡献

欢迎向库代码、示例与文档提交贡献。

- 在 [GitHub Discussions](https://github.com/NVIDIA/physicsnemo/discussions) 提问与分享成果。
- 通过 [GitHub Issues](https://github.com/NVIDIA/physicsnemo/issues) 报告 Bug 或提出功能建议。
- 浏览带有 [help wanted](https://github.com/NVIDIA/physicsnemo/issues?q=is%3Aissue+is%3Aopen+label%3A%22help+wanted%22) 标签的 Issue。
- **在提交 Pull Request 之前，请先阅读[贡献指南](https://github.com/NVIDIA/physicsnemo/blob/main/CONTRIBUTING.md)，并在 Issue 或 Discussion 中与维护者沟通拟开展的工作。** 每个 Pull Request 都应对应一个开放的 Issue；对于较大幅度的改动，请在获得维护者反馈后再开始实现。
- 请遵守[行为准则](https://github.com/NVIDIA/physicsnemo/blob/main/CODE_OF_CONDUCT.md)，并通过[安全策略](https://github.com/NVIDIA/physicsnemo/blob/main/SECURITY.md)私下报告安全漏洞。

发布历史与升级说明请参阅[更新日志](https://github.com/NVIDIA/physicsnemo/blob/main/CHANGELOG.md)、[GitHub Releases](https://github.com/NVIDIA/physicsnemo/releases) 以及 [v2 迁移指南](https://github.com/NVIDIA/physicsnemo/blob/main/v2.0-MIGRATION-GUIDE.md)。

## 引用

如果 PhysicsNeMo 对你的研究有所帮助，请使用 [CITATION.cff](https://github.com/NVIDIA/physicsnemo/blob/main/CITATION.cff) 中的元数据引用本项目。使用 PhysicsNeMo 域并行能力的研究还请引用 [*ShardTensor: Domain Parallelism for Scientific Machine Learning*](https://arxiv.org/abs/2605.11111)。使用 PhysicsNeMo-Mesh（`physicsnemo.mesh`）的研究还请引用 [*PhysicsNeMo-Mesh: GPU-Native Meshes and Simulation Cases for Physics AI*](https://arxiv.org/abs/2610.39072)。

## 分享你的研究成果

发表了使用 PhysicsNeMo 的论文？欢迎将其添加到我们的[使用 PhysicsNeMo 的研究与论文](https://github.com/NVIDIA/physicsnemo/blob/main/docs/research.rst)页面以便社区发现。你可以提交一份[研究论文登记 Issue](https://github.com/NVIDIA/physicsnemo/issues/new?template=research_paper.yml)填写论文详情，或直接编辑 [`docs/research.rst`](https://github.com/NVIDIA/physicsnemo/blob/main/docs/research.rst) 并发起 Pull Request。

## 许可证

PhysicsNeMo 基于 [Apache License 2.0](https://github.com/NVIDIA/physicsnemo/blob/main/LICENSE.txt) 许可发布。本仓库中包含的第三方代码列于 [THIRD_PARTY_NOTICES.md](https://github.com/NVIDIA/physicsnemo/blob/main/THIRD_PARTY_NOTICES.md)。
