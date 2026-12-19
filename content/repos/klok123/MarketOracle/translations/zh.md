<div align="center">
  <h2><b>MarketOracle：面向金融市场语言的基础模型（增强版）</b></h2>
  <p><b>发布者：@klok123</b> | 包含 Docker 与 PyPI 配置增强</p>
</div>


<div align="center">

</a> 
<a href="https://huggingface.co/KlokTech"> 
<img src="https://img.shields.io/badge/🤗-Hugging_Face-yellow" alt="Hugging Face"> 
</a> 
<a href="https://klok123.github.io/MarketOracle-demo/"> <img src="https://img.shields.io/badge/🚀-Live_Demo-brightgreen" alt="Live Demo"> </a>
<a href="https://github.com/klok123/MarketOracle/graphs/commit-activity"> 
<img src="https://img.shields.io/github/last-commit/klok123/MarketOracle?color=blue" alt="Last Commit"> 
</a> 
<a href="https://github.com/klok123/MarketOracle/stargazers"> 
<img src="https://img.shields.io/github/stars/klok123/MarketOracle?color=lightblue" alt="GitHub Stars"> 
</a> 
<a href="https://github.com/klok123/MarketOracle/network/members"> 
<img src="https://img.shields.io/github/forks/klok123/MarketOracle?color=yellow" alt="GitHub Forks"> 
</a> 
<a href="./LICENSE"> 
<img src="https://img.shields.io/github/license/klok123/MarketOracle?color=green" alt="License"> 
</a>

</div>

<div align="center">
  <!-- Keep these links. Translations will automatically update with the README. -->
  <a href="https://zdoc.app/de/klok123/MarketOracle">Deutsch</a> | 
  <a href="https://zdoc.app/es/klok123/MarketOracle">Español</a> | 
  <a href="https://zdoc.app/fr/klok123/MarketOracle">Français</a> | 
  <a href="https://zdoc.app/ja/klok123/MarketOracle">日本語</a> | 
  <a href="https://zdoc.app/ko/klok123/MarketOracle">한국어</a> | 
  <a href="https://zdoc.app/pt/klok123/MarketOracle">Português</a> | 
  <a href="https://zdoc.app/ru/klok123/MarketOracle">Русский</a> | 
  <a href="https://zdoc.app/zh/klok123/MarketOracle">中文</a>
</div>

<p align="center">

<img src="./figures/logo.png" width="100">

</p>

> MarketOracle 是**首个开源的金融 K 线基础模型**，基于全球超过 **45 家交易所**的数据训练而成。


</div>

## 📰 动态
*   🚩 **[2025.11.10]** MarketOracle 论文已被 AAAI 2026 接收。
*   🚩 **[2025.08.17]** 我们已发布微调脚本！欢迎查看并将 MarketOracle 适配到你的自有任务。
*   🚩 **[2025.08.02]** 我们的论文现已上线 [arXiv](https://arxiv.org/abs/2508.02739)！

<p align="center">

## 📜 简介

**MarketOracle** 是一系列专为金融市场“语言”——K 线序列——预训练的仅解码器（decoder-only）基础模型。与通用时间序列基础模型（TSFM）不同，MarketOracle 专为应对金融数据独特的高噪声特征而设计，采用了创新的两阶段框架：
1. 专用分词器（tokenizer）首先将连续的多维 K 线数据（OHLCV）量化为**分层离散 Token**。
2. 随后在这些 Token 上预训练大规模自回归 Transformer，使其成为可胜任多种量化任务的统一模型。

<p align="center">
    <img src="figures/overview.png" alt="" align="center" width="700px" />
</p>

## ✨ 在线演示
我们搭建了一个在线演示页面用于可视化 MarketOracle 的预测效果，展示 **BTC/USDT** 交易对未来 24 小时的走势预测。

**👉 [点击访问在线演示](https://klok123.github.io/MarketOracle-demo/)**

## 📦 模型库
我们发布了一系列不同规模的预训练模型，以满足多样化的算力与应用需求。所有模型均可在 Hugging Face Hub 上直接获取。

| 模型 | 分词器 | 上下文长度 | 参数量 | 开源状态 |
|--------------|---------------------------------------------------------------------------------| -------------- | ------ |---------------------------------------------------------------------------|
| MarketOracle-mini  | [MarketOracle-Tokenizer-2k](https://huggingface.co/KlokTech/MarketOracle-Tokenizer-2k)     | 2048           | 4.1M   | ✅ [KlokTech/MarketOracle-mini](https://huggingface.co/KlokTech/MarketOracle-mini)  |
| MarketOracle-small | [MarketOracle-Tokenizer-base](https://huggingface.co/KlokTech/MarketOracle-Tokenizer-base) | 512            | 24.7M  | ✅ [KlokTech/MarketOracle-small](https://huggingface.co/KlokTech/MarketOracle-small) |
| MarketOracle-base  | [MarketOracle-Tokenizer-base](https://huggingface.co/KlokTech/MarketOracle-Tokenizer-base) | 512            | 102.3M | ✅ [KlokTech/MarketOracle-base](https://huggingface.co/KlokTech/MarketOracle-base)   |
| MarketOracle-large | [MarketOracle-Tokenizer-base](https://huggingface.co/KlokTech/MarketOracle-Tokenizer-base) | 512            | 499.2M | ❌                                                                         |


## 🚀 快速开始

### 安装

1. 安装 Python 3.10+，然后安装依赖：

```shell
pip install -r requirements.txt
```

### 📈 生成预测

使用 `MarketOraclePredictor` 类即可轻松通过 MarketOracle 生成预测。它内置了数据预处理、归一化、推理预测和反归一化流程，只需几行代码就能从原始数据得到预测结果。

**重要提示**：`MarketOracle-small` 和 `MarketOracle-base` 的 `max_context` 为 **512**，这是模型可处理的最大序列长度。为获得最佳效果，建议输入数据长度（即 `lookback`）不超过此上限；对于更长的上下文，`MarketOraclePredictor` 会自动截断。

以下是完成首次预测的分步指南。

#### 1. 加载分词器与模型

首先从 Hugging Face Hub 加载预训练的 MarketOracle 模型及其对应的分词器。

```python
from model import MarketOracle, MarketOracleTokenizer, MarketOraclePredictor

# Load from Hugging Face Hub
tokenizer = MarketOracleTokenizer.from_pretrained("KlokTech/MarketOracle-Tokenizer-base")
model = MarketOracle.from_pretrained("KlokTech/MarketOracle-small")
```

#### 2. 实例化预测器

传入模型、分词器与目标设备，创建 `MarketOraclePredictor` 实例。

```python
# Initialize the predictor
predictor = MarketOraclePredictor(model, tokenizer, max_context=512)
```

#### 3. 准备输入数据

`predict` 方法需要三个主要输入：
-   `df`：包含历史 K 线数据的 pandas DataFrame，必须包含 `['open', 'high', 'low', 'close']` 列，`volume` 与 `amount` 为可选列。
-   `x_timestamp`：与 `df` 中历史数据对应的 pandas Series 时间戳。
-   `y_timestamp`：需要预测的未来时间段对应的 pandas Series 时间戳。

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

#### 4. 生成预测结果

调用 `predict` 方法生成预测。你可以通过 `T`、`top_p` 和 `sample_count` 等参数控制概率预测的采样过程。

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

`predict` 方法返回一个 pandas DataFrame，包含以你提供的 `y_timestamp` 为索引的 `open`、`high`、`low`、`close`、`volume` 和 `amount` 预测值。

为了高效处理多条时间序列，MarketOracle 提供了 `predict_batch` 方法，可同时在多个数据集上并行预测。这在需要一次性预测多个标的或时间段时尤为实用。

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
- 每个 DataFrame 必须包含必需列：`['open', 'high', 'low', 'close']`
- `volume` 和 `amount` 列为可选，缺失时将自动以 0 填充

`predict_batch` 方法利用 GPU 并行计算实现高效推理，并自动为每条序列独立完成归一化与反归一化。

#### 5. 示例与可视化

包含数据加载、预测与绘图的完整可运行脚本请参阅 [`examples/prediction_example.py`](examples/prediction_example.py)。

运行该脚本将生成一张真实值与模型预测值对比图，如下所示：

<p align="center">
    <img src="figures/prediction_example.png" alt="预测示例" align="center" width="600px" />
</p>

此外，我们还提供了不使用 Volume 与 Amount 数据进行预测的脚本，详见 [`examples/prediction_wo_vol_example.py`](examples/prediction_wo_vol_example.py)。


## 🔧 基于自有数据微调（A 股市场示例）

我们提供了在自有数据集上微调 MarketOracle 的完整流程。作为示例，我们演示了如何使用 [Qlib](https://github.com/microsoft/qlib) 准备中国 A 股市场数据并运行简单回测。

> **免责声明：** 该流程仅用于演示微调过程，是一个简化示例，并非可直接用于生产环境的量化交易系统。稳健的量化策略需要更完善的技术手段（如组合优化与风险因子中性化），才能获得稳定的 Alpha。

微调流程分为四个主要步骤：

1.  **配置**：设置路径与超参数。
2.  **数据准备**：使用 Qlib 处理并划分数据。
3.  **模型微调**：分别微调 Tokenizer 与 Predictor 模型。
4.  **回测评估**：评估微调后模型的表现。

### 前置条件

1.  首先确保已安装 `requirements.txt` 中的所有依赖。
2.  本流程依赖 `qlib`，请先安装：

    ```shell
      pip install pyqlib
    ```
3.  你需要准备 Qlib 数据。请按照 [Qlib 官方指南](https://github.com/microsoft/qlib)在本地下载并配置数据。示例脚本默认使用日频数据。

### 第 1 步：配置实验参数

所有数据、训练与模型路径设置均集中在 `finetune/config.py` 中。运行脚本前，请根据你的环境**修改以下路径**：

*   `qlib_data_path`：本地 Qlib 数据目录路径。
*   `dataset_path`：保存预处理后的训练/验证/测试 pickle 文件的目录。
*   `save_path`：保存模型检查点的基础目录。
*   `backtest_result_path`：保存回测结果的目录。
*   `pretrained_tokenizer_path` 与 `pretrained_predictor_path`：作为起点的预训练模型路径（可为本地路径或 Hugging Face 模型名）。

你还可以按需调整 `instrument`、`train_time_range`、`epochs` 和 `batch_size` 等参数。如果未使用 [Comet.ml](https://www.comet.com/)，请设置 `use_comet = False`。

### 第 2 步：准备数据集

运行数据预处理脚本。该脚本会从 Qlib 目录加载原始行情数据，进行处理并划分为训练集、验证集与测试集，随后保存为 pickle 文件。

```shell
python finetune/qlib_data_preprocess.py
```

运行完成后，你将在配置文件 `dataset_path` 指定的目录中看到 `train_data.pkl`、`val_data.pkl` 和 `test_data.pkl`。

### 第 3 步：运行微调

微调分为两个阶段：先微调分词器，再微调预测器。两个训练脚本均设计为使用 `torchrun` 进行多 GPU 训练。

#### 3.1 微调分词器

该步骤用于使分词器适配你所在特定领域的数据分布。

```shell
# Replace NUM_GPUS with the number of GPUs you want to use (e.g., 2)
torchrun --standalone --nproc_per_node=NUM_GPUS finetune/train_tokenizer.py
```

最优分词器检查点将保存到 `config.py` 中配置的路径（由 `save_path` 与 `tokenizer_save_folder_name` 拼接得到）。

#### 3.2 微调预测器

该步骤用于针对预测任务微调 MarketOracle 主模型。

```shell
# Replace NUM_GPUS with the number of GPUs you want to use (e.g., 2)
torchrun --standalone --nproc_per_node=NUM_GPUS finetune/train_predictor.py
```

最优预测器检查点将保存到 `config.py` 中配置的路径。

### 第 4 步：回测评估

最后运行回测脚本以评估微调后的模型。脚本会加载模型，在测试集上执行推理、生成预测信号（如预测涨跌幅），并运行简单的 Top-K 策略回测。

```shell
# Specify the GPU for inference
python finetune/qlib_test.py --device cuda:0
```

脚本会在控制台输出详细的绩效分析，并生成策略相对基准的累计收益曲线图，如下所示：

<p align="center">
    <img src="figures/backtest_result_example.png" alt="回测示例" align="center" width="700px" />
</p>

### 💡 从演示走向生产：重要注意事项

*   **原始信号与纯 Alpha**：本演示中模型生成的信号属于原始预测值。在真实量化工作流中，这些信号通常会输入组合优化模型，通过施加约束对常见风险因子（如市场 Beta 以及市值、价值等风格因子）进行中性化，从而提取**“纯 Alpha”**并提升策略稳健性。
*   **数据处理**：提供的 `QlibDataset` 仅作为示例。针对不同的数据源或格式，你需要自行调整数据加载与预处理逻辑。
*   **策略与回测复杂度**：此处采用的简单 Top-K 策略只是基础起点。生产级策略通常包含更复杂的组合构建、动态仓位管理与风险控制逻辑（如止损/止盈规则）。此外，高保真回测还应精细建模交易成本、滑点与市场冲击，以更准确地评估真实表现。

> **📝 AI 生成注释说明**：请注意，`finetune/` 目录中的许多代码注释是由 AI 助手（Gemini 2.5 Pro）为方便理解而生成的。尽管力求有帮助，但仍可能存在不准确之处，建议以代码本身作为最终的权威逻辑来源。

## 📖 引用

如果你在研究中使用了 MarketOracle，欢迎引用我们的[论文](https://arxiv.org/abs/2508.02739)：

```
@misc{shi2025marketoracle,
      title={MarketOracle: A Foundation Model for the Language of Financial Markets}, 
      author={klok123 and klok123 and klok123 and klok123 and klok123 and klok123 and klok123},
      year={2025},
      eprint={2508.02739},
      archivePrefix={arXiv},
      primaryClass={q-fin.ST},
      url={https://arxiv.org/abs/2508.02739}, 
}
```

## 📜 许可证
本项目基于 [MIT 许可证](./LICENSE) 开源。
