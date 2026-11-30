<div align="center">
  <h2><b>Kronos：面向金融市场语言的基础模型</b></h2>
</div>


<div align="center">

</a> 
<a href="https://huggingface.co/NeoQuasar"> 
<img src="https://img.shields.io/badge/🤗-Hugging_Face-yellow" alt="Hugging Face"> 
</a> 
<a href="https://shiyu-coder.github.io/Kronos-demo/"> <img src="https://img.shields.io/badge/🚀-Live_Demo-brightgreen" alt="Live Demo"> </a>
<a href="https://github.com/shiyu-coder/Kronos/graphs/commit-activity"> 
<img src="https://img.shields.io/github/last-commit/shiyu-coder/Kronos?color=blue" alt="Last Commit"> 
</a> 
<a href="https://github.com/shiyu-coder/Kronos/stargazers"> 
<img src="https://img.shields.io/github/stars/shiyu-coder/Kronos?color=lightblue" alt="GitHub Stars"> 
</a> 
<a href="https://github.com/shiyu-coder/Kronos/network/members"> 
<img src="https://img.shields.io/github/forks/shiyu-coder/Kronos?color=yellow" alt="GitHub Forks"> 
</a> 
<a href="./LICENSE"> 
<img src="https://img.shields.io/github/license/shiyu-coder/Kronos?color=green" alt="License"> 
</a>

</div>

<div align="center">
  <!-- Keep these links. Translations will automatically update with the README. -->
  <a href="https://zdoc.app/de/shiyu-coder/Kronos">Deutsch</a> | 
  <a href="https://zdoc.app/es/shiyu-coder/Kronos">Español</a> | 
  <a href="https://zdoc.app/fr/shiyu-coder/Kronos">Français</a> | 
  <a href="https://zdoc.app/ja/shiyu-coder/Kronos">日本語</a> | 
  <a href="https://zdoc.app/ko/shiyu-coder/Kronos">한국어</a> | 
  <a href="https://zdoc.app/pt/shiyu-coder/Kronos">Português</a> | 
  <a href="https://zdoc.app/ru/shiyu-coder/Kronos">Русский</a> | 
  <a href="https://zdoc.app/zh/shiyu-coder/Kronos">中文</a>
</div>

<p align="center">

<img src="./figures/logo.png" width="100">

</p>

> Kronos 是**首个开源的金融 K 线基础模型**，
> 基于全球超过 **45 家交易所**的数据训练而成。


</div>

## 📰 最新动态
*   🚩 **[2025.11.10]** Kronos 已被 AAAI 2026 录用。
*   🚩 **[2025.08.17]** 我们发布了微调脚本！欢迎使用它们将 Kronos 适配到你的自有任务中。
*   🚩 **[2025.08.02]** 我们的论文现已上线 [arXiv](https://arxiv.org/abs/2508.02739)！

<p align="center">

## 📜 项目简介

**Kronos** 是一个专为金融市场“语言”——K 线序列——预训练的 Decoder-only 基础模型家族。与通用时间序列基础模型（TSFM）不同，Kronos 专门针对金融数据独特的高噪声特征进行设计，采用创新的两阶段框架：
1. 专用分词器（Tokenizer）先将连续的多维 K 线数据（OHLCV）量化为**分层离散 Token**。
2. 随后在这些 Token 上预训练大规模自回归 Transformer，使其成为面向多样化量化任务的统一模型。

<p align="center">
    <img src="figures/overview.png" alt="" align="center" width="700px" />
</p>

## ✨ 在线演示
我们搭建了在线演示页面以直观展示 Kronos 的预测效果，页面呈现了 **BTC/USDT** 交易对未来 24 小时的走势预测。

**👉 [点击访问在线演示](https://shiyu-coder.github.io/Kronos-demo/)**

## 📦 模型库（Model Zoo）
我们发布了一系列不同容量的预训练模型，以满足不同算力与应用需求。所有开源模型均可直接从 Hugging Face Hub 获取。

| 模型         | Tokenizer                                                                       | 上下文长度 | 参数量 | 开源状态                                                                  |
|--------------|---------------------------------------------------------------------------------| ---------- | ------ |---------------------------------------------------------------------------|
| Kronos-mini  | [Kronos-Tokenizer-2k](https://huggingface.co/NeoQuasar/Kronos-Tokenizer-2k)     | 2048       | 4.1M   | ✅ [NeoQuasar/Kronos-mini](https://huggingface.co/NeoQuasar/Kronos-mini)  |
| Kronos-small | [Kronos-Tokenizer-base](https://huggingface.co/NeoQuasar/Kronos-Tokenizer-base) | 512        | 24.7M  | ✅ [NeoQuasar/Kronos-small](https://huggingface.co/NeoQuasar/Kronos-small) |
| Kronos-base  | [Kronos-Tokenizer-base](https://huggingface.co/NeoQuasar/Kronos-Tokenizer-base) | 512        | 102.3M | ✅ [NeoQuasar/Kronos-base](https://huggingface.co/NeoQuasar/Kronos-base)   |
| Kronos-large | [Kronos-Tokenizer-base](https://huggingface.co/NeoQuasar/Kronos-Tokenizer-base) | 512        | 499.2M | ❌                                                                         |


## 🚀 快速开始

### 安装

1. 安装 Python 3.10+，然后安装依赖：

```shell
pip install -r requirements.txt
```

### 📈 执行预测

借助 `KronosPredictor` 类，使用 Kronos 进行预测非常简便。它内置了数据预处理、归一化、预测与反归一化流程，只需几行代码即可从原始数据得到预测结果。

**重要提示**：`Kronos-small` 和 `Kronos-base` 的 `max_context` 为 **512**，这是模型能够处理的最大序列长度。为获得最佳效果，建议输入数据长度（即 `lookback`）不超过该限制；更长的上下文会由 `KronosPredictor` 自动截断。

以下是完成首次预测的分步指南。

#### 1. 加载 Tokenizer 与模型

首先从 Hugging Face Hub 加载预训练的 Kronos 模型及其对应的 Tokenizer。

```python
from model import Kronos, KronosTokenizer, KronosPredictor

# Load from Hugging Face Hub
tokenizer = KronosTokenizer.from_pretrained("NeoQuasar/Kronos-Tokenizer-base")
model = Kronos.from_pretrained("NeoQuasar/Kronos-small")
```

#### 2. 实例化预测器

创建 `KronosPredictor` 实例，传入模型、Tokenizer 及目标设备。

```python
# Initialize the predictor
predictor = KronosPredictor(model, tokenizer, max_context=512)
```

#### 3. 准备输入数据

`predict` 方法需要三个主要输入：
-   `df`：包含历史 K 线数据的 pandas DataFrame，必须包含 `['open', 'high', 'low', 'close']` 列，`volume` 和 `amount` 为可选列。
-   `x_timestamp`：与 `df` 中历史数据对应的 pandas Series 时间戳。
-   `y_timestamp`：希望预测的未来时段对应的 pandas Series 时间戳。

```python
import pandas as pd

# Load your data
df = pd.read_csv("./data/XSHG_5min_600977.csv")
df['timestamps'] = pd.to_datetime(df['timestamps'])

# Define context window and prediction length
lookback = 400
pred_len = 120

# Prepare inputs for the predictor
x_df = df.loc[:lookback-1, ['open', 'high', 'low', 'close', 'volume', 'amount']]
x_timestamp = df.loc[:lookback-1, 'timestamps']
y_timestamp = df.loc[lookback:lookback+pred_len-1, 'timestamps']
```

#### 4. 生成预测

调用 `predict` 方法生成预测结果。你可以通过 `T`、`top_p` 和 `sample_count` 等参数控制概率预测的采样过程。

```python
# Generate predictions
pred_df = predictor.predict(
    df=x_df,
    x_timestamp=x_timestamp,
    y_timestamp=y_timestamp,
    pred_len=pred_len,
    T=1.0,          # Temperature for sampling
    top_p=0.9,      # Nucleus sampling probability
    sample_count=1  # Number of forecast paths to generate and average
)

print("Forecasted Data Head:")
print(pred_df.head())
```

`predict` 方法会返回一个以传入的 `y_timestamp` 为索引的 pandas DataFrame，包含 `open`、`high`、`low`、`close`、`volume` 和 `amount` 的预测值。

为了高效处理多条时间序列，Kronos 提供了 `predict_batch` 方法，支持对多个数据集同时进行并行预测，尤其适用于需要一次性预测多个标的或多个时间段的场景。

```python
# Prepare multiple datasets for batch prediction
df_list = [df1, df2, df3]  # List of DataFrames
x_timestamp_list = [x_ts1, x_ts2, x_ts3]  # List of historical timestamps
y_timestamp_list = [y_ts1, y_ts2, y_ts3]  # List of future timestamps

# Generate batch predictions
pred_df_list = predictor.predict_batch(
    df_list=df_list,
    x_timestamp_list=x_timestamp_list,
    y_timestamp_list=y_timestamp_list,
    pred_len=pred_len,
    T=1.0,
    top_p=0.9,
    sample_count=1,
    verbose=True
)

# pred_df_list contains prediction results in the same order as input
for i, pred_df in enumerate(pred_df_list):
    print(f"Predictions for series {i}:")
    print(pred_df.head())
```

**批量预测的重要要求：**
- 所有序列必须具有相同的历史长度（lookback 窗口）
- 所有序列必须具有相同的预测长度（`pred_len`）
- 每个 DataFrame 必须包含必填列：`['open', 'high', 'low', 'close']`
- `volume` 和 `amount` 列为可选项，缺失时将自动以 0 填充

`predict_batch` 方法利用 GPU 并行能力高效执行，并自动为每条序列独立完成归一化与反归一化。

#### 5. 示例与可视化

包含数据加载、预测与绘图的完整可运行脚本请参见 [`examples/prediction_example.py`](examples/prediction_example.py)。

运行该脚本将生成一张对比真实走势与模型预测结果的图表，如下所示：

<p align="center">
    <img src="figures/prediction_example.png" alt="预测示例" align="center" width="600px" />
</p>

此外，我们还提供了无需 Volume 和 Amount 数据的预测脚本，位于 [`examples/prediction_wo_vol_example.py`](examples/prediction_wo_vol_example.py)。


## 🔧 使用自有数据微调（中国 A 股市场示例）

我们提供了完整的流水线用于在自有数据集上微调 Kronos。下面以使用 [Qlib](https://github.com/microsoft/qlib) 准备中国 A 股市场数据并开展简单回测为例进行说明。

> **免责声明：** 本流水线仅用于演示微调流程，属于简化示例，并非可直接用于实盘生产的量化交易系统。稳健的量化策略需要更完善的技术手段（如组合优化与风险因子中性化）才能获得稳定的 Alpha。

微调流程分为四个主要步骤：

1.  **配置**：设置路径与超参数。
2.  **数据准备**：使用 Qlib 处理并划分数据。
3.  **模型微调**：分别微调 Tokenizer 与 Predictor 模型。
4.  **回测评估**：评估微调后模型的表现。

### 前置条件

1.  首先确保已安装 `requirements.txt` 中的全部依赖。
2.  该流水线依赖 `qlib`，请先安装：
    ```shell
      pip install pyqlib
    ```
3.  需要准备 Qlib 数据。请按照 [Qlib 官方指南](https://github.com/microsoft/qlib) 在本地下载并配置数据。示例脚本默认使用日频数据。

### 第 1 步：配置实验参数

所有数据、训练和模型路径均集中配置在 `finetune/config.py` 中。运行脚本前，请根据你的环境**修改以下路径**：

*   `qlib_data_path`：本地 Qlib 数据目录路径。
*   `dataset_path`：保存处理后的训练/验证/测试 pickle 文件的目录。
*   `save_path`：保存模型检查点（Checkpoint）的根目录。
*   `backtest_result_path`：保存回测结果的目录。
*   `pretrained_tokenizer_path` 与 `pretrained_predictor_path`：起始预训练模型路径（可为本地路径或 Hugging Face 模型名称）。

你也可以按需调整 `instrument`、`train_time_range`、`epochs`、`batch_size` 等参数。如果不使用 [Comet.ml](https://www.comet.com/)，请设置 `use_comet = False`。

### 第 2 步：准备数据集

运行数据预处理脚本。该脚本会从 Qlib 目录加载原始行情数据，完成处理并划分为训练集、验证集和测试集，保存为 pickle 文件。

```shell
python finetune/qlib_data_preprocess.py
```

运行完成后，你可以在配置项 `dataset_path` 指定的目录中找到 `train_data.pkl`、`val_data.pkl` 和 `test_data.pkl`。

### 第 3 步：执行微调

微调分为两个阶段：先微调 Tokenizer，再微调 Predictor。两个训练脚本均基于 `torchrun` 设计，支持多卡并行训练。

#### 3.1 微调 Tokenizer

此步骤使 Tokenizer 适配你特定领域的数据分布。

```shell
# Replace NUM_GPUS with the number of GPUs you want to use (e.g., 2)
torchrun --standalone --nproc_per_node=NUM_GPUS finetune/train_tokenizer.py
```

最优的 Tokenizer 检查点将保存至 `config.py` 中配置的路径（由 `save_path` 与 `tokenizer_save_folder_name` 组合而成）。

#### 3.2 微调 Predictor

此步骤针对预测任务微调 Kronos 主模型。

```shell
# Replace NUM_GPUS with the number of GPUs you want to use (e.g., 2)
torchrun --standalone --nproc_per_node=NUM_GPUS finetune/train_predictor.py
```

最优的 Predictor 检查点将保存至 `config.py` 中配置的路径。

### 第 4 步：通过回测评估

最后运行回测脚本评估微调后的模型。该脚本会加载模型并在测试集上执行推理，生成预测信号（例如预期价格变动），并运行简单的 top-K 策略回测。

```shell
# Specify the GPU for inference
python finetune/qlib_test.py --device cuda:0
```

脚本会在控制台输出详细的性能分析，并生成策略与基准累计收益曲线对比图，如下所示：

<p align="center">
    <img src="figures/backtest_result_example.png" alt="回测示例" align="center" width="700px" />
</p>

### 💡 从演示走向生产：重要注意事项

*   **原始信号 vs 纯 Alpha**：本演示中模型输出的是原始预测信号。在真实的量化工作流中，这些信号通常会输入组合优化模型，通过约束条件中性化对常见风险因子（如市场 Beta 以及市值、价值等风格因子）的暴露，从而提取**“纯 Alpha”**并提升策略稳健性。
*   **数据处理**：项目提供的 `QlibDataset` 仅为示例；面对不同数据源或格式时，需要自行调整数据加载与预处理逻辑。
*   **策略与回测复杂度**：此处使用的简单 top-K 策略只是基础起点。生产级策略通常需要更复杂的组合构建、动态仓位管理与风控逻辑（如止损/止盈规则）。此外，高保真回测还需精细建模交易成本、滑点与市场冲击，以更准确地评估真实收益表现。

> **📝 关于 AI 生成的注释**：请注意，`finetune/` 目录中的许多代码注释由 AI 助手（Gemini 2.5 Pro）生成以辅助理解。虽然初衷是提供帮助，但其中可能存在不准确之处，建议始终以代码本身作为逻辑的最终依据。

## 📖 引用

如果你在研究中使用了 Kronos，欢迎引用我们的[论文](https://arxiv.org/abs/2508.02739)：

```
@misc{shi2025kronos,
      title={Kronos: A Foundation Model for the Language of Financial Markets}, 
      author={Yu Shi and Zongliang Fu and Shuo Chen and Bohan Zhao and Wei Xu and Changshui Zhang and Jian Li},
      year={2025},
      eprint={2508.02739},
      archivePrefix={arXiv},
      primaryClass={q-fin.ST},
      url={https://arxiv.org/abs/2508.02739}, 
}
```

## 📜 许可证
本项目基于 [MIT 许可证](./LICENSE) 开源。
