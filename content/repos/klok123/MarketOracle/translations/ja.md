<div align="center">
  <h2><b>MarketOracle：金融市場の言語のための基盤モデル（拡張版）</b></h2>
  <p><b>公開者：@klok123</b> | Docker・PyPI セットアップ拡張機能を搭載</p>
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

> MarketOracle は、金融ローソク足（K ライン）向けの**初のオープンソース基盤モデル**であり、
> **世界 45 以上の取引所**のデータで学習されています。


</div>

## 📰 ニュース
*   🚩 **[2025.11.10]** MarketOracle が AAAI 2026 に採択されました。
*   🚩 **[2025.08.17]** ファインチューニング用スクリプトを公開しました！ぜひ独自のタスクへの適応にご活用ください。
*   🚩 **[2025.08.02]** 論文が [arXiv](https://arxiv.org/abs/2508.02739) で公開されました！

<p align="center">

## 📜 概要

**MarketOracle** は、金融市場の「言語」である K ライン（ローソク足）系列専用に事前学習されたデコーダー専用基盤モデル群です。汎用の時系列基盤モデル（TSFM）とは異なり、MarketOracle は金融データ特有の強いノイズ特性を扱えるよう設計されており、革新的な 2 段階フレームワークを採用しています：
1. 専用のトークナイザーが、連続的かつ多次元の K ラインデータ（OHLCV）を**階層的な離散トークン**へ量子化します。
2. 次に、大規模な自己回帰型 Transformer をこれらのトークン上で事前学習することで、多様なクオンツタスクに対応する統一モデルとして機能させます。

<p align="center">
    <img src="figures/overview.png" alt="" align="center" width="700px" />
</p>

## ✨ ライブデモ
MarketOracle の予測結果を可視化するライブデモを用意しました。Web ページでは、取引ペア **BTC/USDT** の今後 24 時間の予測を確認できます。

**👉 [ライブデモはこちらから](https://klok123.github.io/MarketOracle-demo/)**

## 📦 モデル一覧
計算資源や用途に合わせて選べるよう、容量の異なる事前学習済みモデル群を公開しています。すべてのモデルは Hugging Face Hub から直接利用できます。

| モデル | トークナイザー | コンテキスト長 | パラメータ数 | オープンソース |
|--------------|---------------------------------------------------------------------------------| -------------- | ------ |---------------------------------------------------------------------------|
| MarketOracle-mini  | [MarketOracle-Tokenizer-2k](https://huggingface.co/KlokTech/MarketOracle-Tokenizer-2k)     | 2048           | 4.1M   | ✅ [KlokTech/MarketOracle-mini](https://huggingface.co/KlokTech/MarketOracle-mini)  |
| MarketOracle-small | [MarketOracle-Tokenizer-base](https://huggingface.co/KlokTech/MarketOracle-Tokenizer-base) | 512            | 24.7M  | ✅ [KlokTech/MarketOracle-small](https://huggingface.co/KlokTech/MarketOracle-small) |
| MarketOracle-base  | [MarketOracle-Tokenizer-base](https://huggingface.co/KlokTech/MarketOracle-Tokenizer-base) | 512            | 102.3M | ✅ [KlokTech/MarketOracle-base](https://huggingface.co/KlokTech/MarketOracle-base)   |
| MarketOracle-large | [MarketOracle-Tokenizer-base](https://huggingface.co/KlokTech/MarketOracle-Tokenizer-base) | 512            | 499.2M | ❌                                                                         |


## 🚀 クイックスタート

### インストール

1. Python 3.10+ をインストールし、続いて依存パッケージをインストールします：

```shell
pip install -r requirements.txt
```

### 📈 予測の実行

`MarketOraclePredictor` クラスを使えば、MarketOracle による予測を簡単に実行できます。データ前処理、正規化、予測、逆正規化を自動で処理するため、わずか数行のコードで生データから予測結果を得られます。

**重要な注意点**：`MarketOracle-small` と `MarketOracle-base` の `max_context` は **512** です。これがモデルが処理できる最大系列長となります。最適な性能を得るため、入力データ長（すなわち `lookback`）はこの上限を超えないようにすることを推奨します。これを超えるコンテキストは `MarketOraclePredictor` が自動的に切り詰めます。

最初の予測を実行するためのステップバイステップガイドは以下の通りです。

#### 1. トークナイザーとモデルの読み込み

まず、事前学習済みの MarketOracle モデルと対応するトークナイザーを Hugging Face Hub から読み込みます。

```python
from model import MarketOracle, MarketOracleTokenizer, MarketOraclePredictor

# Load from Hugging Face Hub
tokenizer = MarketOracleTokenizer.from_pretrained("KlokTech/MarketOracle-Tokenizer-base")
model = MarketOracle.from_pretrained("KlokTech/MarketOracle-small")
```

#### 2. Predictor のインスタンス化

モデル、トークナイザー、使用するデバイスを渡して `MarketOraclePredictor` のインスタンスを作成します。

```python
# Initialize the predictor
predictor = MarketOraclePredictor(model, tokenizer, max_context=512)
```

#### 3. 入力データの準備

`predict` メソッドには主に 3 つの入力が必要です：
-   `df`：過去の K ラインデータを含む pandas DataFrame。`['open', 'high', 'low', 'close']` 列が必須で、`volume` と `amount` は任意です。
-   `x_timestamp`：`df` 内の過去データに対応するタイムスタンプの pandas Series。
-   `y_timestamp`：予測対象となる将来期間のタイムスタンプの pandas Series。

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

#### 4. 予測の生成

`predict` メソッドを呼び出して予測を生成します。`T`、`top_p`、`sample_count` などのパラメータで確率的予測のサンプリングを制御できます。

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

`predict` メソッドは、指定した `y_timestamp` でインデックス付けされた `open`、`high`、`low`、`close`、`volume`、`amount` の予測値を含む pandas DataFrame を返します。

複数の時系列を効率的に処理するため、MarketOracle には複数データセットを同時に並列予測できる `predict_batch` メソッドも用意されています。複数の銘柄や期間をまとめて予測したい場合に特に便利です。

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

**バッチ予測の重要な要件：**
- すべての系列で過去データ長（ルックバックウィンドウ）が同一であること
- すべての系列で予測長（`pred_len`）が同一であること
- 各 DataFrame に必須列 `['open', 'high', 'low', 'close']` が含まれていること
- `volume` 列と `amount` 列は任意であり、欠損している場合は 0 で補完されます

`predict_batch` メソッドは GPU 並列処理を活用して高速に実行し、各系列ごとに独立して正規化と逆正規化を自動処理します。

#### 5. サンプルと可視化

データ読み込み、予測、グラフ描画までを含む実行可能な完全スクリプトは [`examples/prediction_example.py`](examples/prediction_example.py) を参照してください。

このスクリプトを実行すると、下図のように実測値とモデル予測値を比較するグラフが生成されます：

<p align="center">
    <img src="figures/prediction_example.png" alt="予測例" align="center" width="600px" />
</p>

また、Volume と Amount データを使わずに予測するスクリプトも [`examples/prediction_wo_vol_example.py`](examples/prediction_wo_vol_example.py) に用意しています。


## 🔧 独自データでのファインチューニング（中国 A 株市場の例）

独自データセットで MarketOracle をファインチューニングするための完全なパイプラインを提供しています。例として、[Qlib](https://github.com/microsoft/qlib) を使って中国 A 株市場のデータを準備し、簡易バックテストを行う手順を示します。

> **免責事項：** 本パイプラインはファインチューニング手順を示すデモンストレーション用途の簡易例であり、本番運用向けのクオンツ取引システムではありません。堅牢なクオンツ戦略で安定したアルファを得るには、ポートフォリオ最適化やリスクファクター中立化など、より高度な手法が必要です。

ファインチューニングは大きく 4 つのステップに分かれています：

1.  **設定**：パスとハイパーパラメータを設定します。
2.  **データ準備**：Qlib を使ってデータを処理・分割します。
3.  **モデルのファインチューニング**：Tokenizer と Predictor モデルをファインチューニングします。
4.  **バックテスト**：ファインチューニング済みモデルの性能を評価します。

### 前提条件

1.  まず `requirements.txt` の依存パッケージがすべてインストールされていることを確認します。
2.  このパイプラインは `qlib` に依存するため、インストールしてください：
    ```shell
      pip install pyqlib
    ```
3.  Qlib データの準備が必要です。[公式 Qlib ガイド](https://github.com/microsoft/qlib)に従ってローカルにデータをダウンロード・セットアップしてください。サンプルスクリプトは日足データを前提としています。

### ステップ 1：実験の設定

データ・学習・モデルパスに関する設定はすべて `finetune/config.py` に集約されています。スクリプトを実行する前に、環境に合わせて**以下のパスを編集してください**：

*   `qlib_data_path`：ローカルの Qlib データディレクトリへのパス。
*   `dataset_path`：処理済みの学習・検証・テスト用 pickle ファイルを保存するディレクトリ。
*   `save_path`：モデルチェックポイントの保存先ベースディレクトリ。
*   `backtest_result_path`：バックテスト結果の保存先ディレクトリ。
*   `pretrained_tokenizer_path` と `pretrained_predictor_path`：初期モデルとなる事前学習済みモデルへのパス（ローカルパスまたは Hugging Face モデル名）。

必要に応じて `instrument`、`train_time_range`、`epochs`、`batch_size` などのパラメータも調整できます。[Comet.ml](https://www.comet.com/) を使用しない場合は `use_comet = False` に設定してください。

### ステップ 2：データセットの準備

データ前処理スクリプトを実行します。Qlib ディレクトリから生の市場データを読み込み、前処理して学習・検証・テストセットに分割し、pickle ファイルとして保存します。

```shell
python finetune/qlib_data_preprocess.py
```

実行後、設定ファイルの `dataset_path` で指定したディレクトリに `train_data.pkl`、`val_data.pkl`、`test_data.pkl` が生成されます。

### ステップ 3：ファインチューニングの実行

ファインチューニングは、トークナイザーの調整と予測モデルの調整の 2 段階で行います。いずれの学習スクリプトも `torchrun` を用いたマルチ GPU 学習に対応しています。

#### 3.1 トークナイザーのファインチューニング

このステップでは、対象ドメインのデータ分布に合わせてトークナイザーを調整します。

```shell
# Replace NUM_GPUS with the number of GPUs you want to use (e.g., 2)
torchrun --standalone --nproc_per_node=NUM_GPUS finetune/train_tokenizer.py
```

最良のトークナイザーチェックポイントは `config.py` で設定したパス（`save_path` と `tokenizer_save_folder_name` から構成）に保存されます。

#### 3.2 Predictor のファインチューニング

このステップでは、予測タスク向けに MarketOracle 本体モデルをファインチューニングします。

```shell
# Replace NUM_GPUS with the number of GPUs you want to use (e.g., 2)
torchrun --standalone --nproc_per_node=NUM_GPUS finetune/train_predictor.py
```

最良の Predictor チェックポイントは `config.py` で設定したパスに保存されます。

### ステップ 4：バックテストによる評価

最後にバックテストスクリプトを実行し、ファインチューニング済みモデルを評価します。モデルを読み込み、テストセットで推論して予測シグナル（例：予測価格変化率）を生成し、簡易的な Top-K 戦略のバックテストを実行します。

```shell
# Specify the GPU for inference
python finetune/qlib_test.py --device cuda:0
```

コンソールに詳細なパフォーマンス分析が出力されるとともに、下図のように戦略とベンチマークの累積リターン曲線を比較するグラフが生成されます：

<p align="center">
    <img src="figures/backtest_result_example.png" alt="バックテスト例" align="center" width="700px" />
</p>

### 💡 デモから本番運用へ：重要な考慮事項

*   **生シグナルと純粋なアルファ**：このデモでモデルが生成するシグナルは生の予測値です。実際のクオンツ運用では通常、これらのシグナルをポートフォリオ最適化モデルに入力し、市場ベータやサイズ・バリューなどのスタイルファクターといった一般的なリスクファクターへのエクスポージャーを中立化する制約を課すことで、**「純粋なアルファ」**を抽出し戦略の堅牢性を高めます。
*   **データ処理**：提供されている `QlibDataset` は一例です。異なるデータソースや形式を扱う場合は、読み込み・前処理ロジックを適宜調整する必要があります。
*   **戦略とバックテストの複雑性**：ここで用いた単純な Top-K 戦略は基本的な出発点にすぎません。本番レベルの戦略では、より高度なポートフォリオ構築、動的なポジションサイジング、リスク管理（損切り・利確ルールなど）が組み込まれます。さらに、高精度なバックテストでは取引コスト、スリッページ、マーケットインパクトを緻密にモデル化し、実際のパフォーマンスをより正確に推定する必要があります。

> **📝 AI 生成コメントについて**：`finetune/` ディレクトリ内のコードコメントの多くは、解説目的で AI アシスタント（Gemini 2.5 Pro）により生成されたものです。理解の助けになるよう意図されていますが、不正確な記述が含まれる可能性があります。ロジックの確定的な情報源としてはコード本体を参照することを推奨します。

## 📖 引用

研究で MarketOracle をご使用の際は、ぜひ私たちの[論文](https://arxiv.org/abs/2508.02739)を引用してください：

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

## 📜 ライセンス
本プロジェクトは [MIT ライセンス](./LICENSE) の下で公開されています。
