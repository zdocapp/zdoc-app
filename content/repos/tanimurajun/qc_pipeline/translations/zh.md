# 尖峰排序（Spike Sorting）质量控制流程

[![MATLAB R2020b or later](https://img.shields.io/badge/MATLAB-R2020b%2B-orange)](#requirements)
[![License: MIT](https://img.shields.io/badge/license-MIT-green)](LICENSE)
[![DOI](https://zenodo.org/badge/github/1141264637.svg)](https://doi.org/10.5281/zenodo.25731398)

<!-- Keep these links. Translations will automatically update with the README. -->
[Deutsch](https://zdoc.app/de/tanimurajun/qc_pipeline) | 
[Español](https://zdoc.app/es/tanimurajun/qc_pipeline) | 
[Français](https://zdoc.app/fr/tanimurajun/qc_pipeline) | 
[日本語](https://zdoc.app/ja/tanimurajun/qc_pipeline) | 
[한국어](https://zdoc.app/ko/tanimurajun/qc_pipeline) | 
[Português](https://zdoc.app/pt/tanimurajun/qc_pipeline) | 
[Русский](https://zdoc.app/ru/tanimurajun/qc_pipeline) | 
[中文](https://zdoc.app/zh/tanimurajun/qc_pipeline)

本仓库提供用于计算单细胞尖峰排序（spike-sorted）记录质量控制（QC）指标的 MATLAB 脚本，适用于使用 Open Ephys 硬件和软件采集的数据。该流程旨在针对通过 Open Ephys 记录、KiloSort4 排序并在 Phy2 中手动校对的数据，评估以下三项 QC 指标：

- **分离度得分（Isolation score，ISO score）：** 评估波形与噪声信号的分离程度（基于 Joshua et al. 2007）
- **波形差异得分（Waveform difference score，wave_diff）：** 评估记录会话期间的波形稳定性（参见 Galvan et al. 2025）
- **不应期违背率（ISI violation rate，ISIv）：** 评估生理合理性（避免极短的神经元不应期）

有关各项指标的详细说明及可视化示例，请参阅 [INTRODUCTION.md](INTRODUCTION.md)。

## 版本

GitHub 首次发布版本生成于 2026 年 2 月 4 日。

### 版本历史

- v5.0.0 是 `qc_OE_v5.m` 的首个带标签发布版本。该版本添加了引用元数据，MATLAB 代码保持不变。

## 功能概述

本流程将执行以下步骤：

1. 加载原始记录信号数据及尖峰排序结果数据。
2. 为每个聚类（cluster）计算三项 QC 指标（ISO score、wave_diff、ISIv）。
3. 生成各聚类的汇总结果并保存输出，用于后续可视化与分析。

## 环境要求

- **MATLAB R2020b 或更高版本**
- **[npy-matlab](https://github.com/kwikteam/npy-matlab)：** 用于读取 Kilosort 输出的 `.npy` 文件
- **[open-ephys-matlab-tools](https://github.com/open-ephys/open-ephys-matlab-tools)：** 用于读取 Open Ephys 会话数据

## 输入

### 函数签名

```matlab
[I, T] = qc_OE_v5(data_dir, seg_len, seg_start_interval, gf)
```

### 输入参数

| 参数 | 说明 |
|-----------|-------------|
| `data_dir` | Open Ephys 数据目录名称（例如 `'2024-11-20_11-33-48'`） |
| `seg_len` | 分段分析时的分段时长（秒）。传入 `[]` 表示分析完整记录。 |
| `seg_start_interval` | 各分段起始时间的间隔（秒）。传入 `[]` 表示分析完整记录。 |
| `gf` | 绘图标志：`1` 表示生成分离度得分柱状图，`0` 表示跳过 |

### 使用示例

```matlab
% Analyze entire recording with graphical output
[I, T] = qc_OE_v5('2024-11-20_11-33-48', [], [], 1);

% Analyze in 60-second segments starting every 30 seconds, no graphics for ISO
[I, T] = qc_OE_v5('2024-11-20_11-33-48', 60, 30, 0);
```

### 交互式选择

运行过程中，脚本会提示您选择：
1. 记录节点编号（Recording node number）
2. 记录编号（Recording number）

### 所需文件

本流程要求如下目录结构：

```
data_dir/
└── Record Node {X}/
    └── experiment{Y}/
        └── recording{Z}/
            └── continuous/
                └── {Name_of}.{Acquisition_Board}/
                    ├── continuous.dat
                    ├── timestamps.npy
                    └── kilosort4/
                        ├── params.py
                        ├── spike_times.npy
                        ├── spike_templates.npy
                        ├── spike_clusters.npy
                        ├── templates.npy
                        ├── amplitudes.npy
                        ├── channel_positions.npy
                        ├── channel_map.npy
                        ├── cluster_info.tsv
                        └── ISI/
                            └── cluster{ID}.bis  (binary ISI files)
```

**说明：**
- 脚本使用通配符匹配（`*.*`）以兼容不同的 Open Ephys 采集板命名规范。
- 如果未找到 ISI 文件（.bis），脚本将根据尖峰时间数据自动生成。

## 输出

### 返回值

| 变量 | 说明 |
|----------|-------------|
| `I` | 包含每个聚类详细 QC 数据的结构体数组 |
| `T` | 包含汇总 QC 指标的数值矩阵（共 9 列） |

### T 矩阵列说明

| 列 | 标签 | 说明 |
|--------|-------|-------------|
| 1 | Cluster_ID | Kilosort 聚类 ID |
| 2 | Channel | 主通道编号（从 0 开始） |
| 3 | Unit_depth | 估计的神经元深度 |
| 4 | Firing_rate | 放电率（Hz） |
| 5 | Num_spikes | 尖峰总数 |
| 6 | Iso_score | 平均分离度得分 |
| 7 | Wave_z_score | 波形稳定性 Z 指数 |
| 8 | Wave_c_score | 波形稳定性 C 指数 |
| 9 | ISIv | ISI 违背率（ISI < 2 ms 的比例） |

### 输出文件

所有输出文件均保存在 `data_dir` 目录中：

| 文件 | 说明 |
|------|-------------|
| `qc_{data_dir}_rec{N}.xlsx` | 包含带列标题 T 矩阵的 Excel 文件 |
| `qc_{data_dir}_rec{N}.fig` | 包含分离度得分柱状图的 MATLAB 图形文件（当 `gf = 1` 时） |
| `qc_{data_dir}_rec{N}.mat` | 包含完整 I 结构体的 MAT 文件 |

## 算法参数

以下参数列于代码顶部的 “Constitutional variables” 部分，可能需要按需调整：

| 参数 | 默认值 | 说明 | 所属指标 |
|-----------|-------|-------------|-------------|
| `lambda` | 10 | ISO score 相似度计算的缩放因子 | ISO |
| `upsampling_frequency` | 100,000 Hz | 波形上采样的目标频率 | ISO |
| `noise_detection_threshold` | 2 | 噪声检测的百分位阈值 | ISO |
| `max_spikes_used` | 1,000 | 用于 ISO score 计算的最大尖峰/噪声事件数 | ISO |
| `quality_threshold` | 2 ms | 用于 ISIv 计算的不应期阈值 | ISIv |
| `isiv_threshold` | 0.02 | 用于单元筛选的 ISIv 阈值（0.02 = 2%） | ISIv |
| `yes_isiv_filter` | 1 | 是否应用 ISIv 阈值筛选（1 = 开启，0 = 关闭） | ISIv |
| `wave_diff_range_mode` | 'spikes' | 选择参考范围的指定方式。可选项：'spikes'、'time'、'proportion_spikes'、'proportion_time' | wave_diff |
| `wave_diff_wave_range` | [1, 100] | 参考波形范围（前 100 个尖峰） | wave_diff |
| `wave_diff_z_target` | 2.5 | wave_diff z 指数的 Z 分数阈值 | wave_diff |
| `wave_diff_c_target` | 0.975 | wave_diff c 指数的百分位阈值 | wave_diff |
| `wave_diff pre_t` | 1 ms | 波形提取的尖峰前窗口（硬编码） | wave_diff |
| `wave_diff post_t` | 2 ms | 波形提取的尖峰后窗口（硬编码） | wave_diff |

## 参考文献

#### ISO score
- Joshua M, Elias S, Levine O, Bhrgava R. (2007). Quantifying the isolation quality of extracellularly recorded action potentials. *Journal of Neuroscience Methods*, 163(2), 267–282.

#### 波形差异算法
- Galvan A, Hu X, Martel A-M, Heffernan KS, Devergnas A, Wichmann T. (2025) Temporal Variability in the Spiking Activity of Neurons in the External Globus Pallidus in Healthy and Parkinsonian Monkeys. *Journal of Neuroscience*, 46(13):e1283252026.

## 作者

- **Jun Tanimura** – 代码优化与维护
- **Peter Gombkoto** – 代码优化
- **Adriana Galvan** – 数据处理与测试
- **Thomas Wichmann** – 概念设计、三项核心 QC 指标算法实现及数据处理流程

由 Emory University 的 Galvan & Wichmann Lab 开发。

## 引用

Tanimura, J., Gombkoto, P., Galvan, A., & Wichmann, T. (2026). *Quality Control Pipeline for Spike Sorting* (v5.0.0) [Software]. Zenodo. [https://doi.org/10.5281/zenodo.25731399](https://doi.org/10.5281/zenodo.25731399)

引用详情请见 [CITATION.cff](CITATION.cff)。如使用或修改本代码，请致谢实验室及作者。

## 许可证

[MIT License](https://opensource.org/license/MIT)。详情请见 [LICENSE](LICENSE)。
