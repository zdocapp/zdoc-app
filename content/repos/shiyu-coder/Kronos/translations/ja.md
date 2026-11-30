<div align="center">
  <h2><b>Kronos：金融市場の言語のための基盤モデル</b></h2>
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

> Kronos は、世界 **45 以上の取引所**のデータで学習された、
> 金融ローソク足（K-line）向けとして**初のオープンソース基盤モデル**です。


</div>

## 📰 ニュース
*   🚩 **[2025.11.10]** Kronos が AAAI 2026 に採択されました。
*   🚩 **[2025.08.17]** ファインチューニング用スクリプトを公開しました！独自のタスクへ Kronos を適応させる際にご活用ください。
*   🚩 **[2025.08.02]** 論文が [arXiv](https://arxiv.org/abs/2508.02739) で公開されました！

<p align="center">

## 📜 はじめに

**Kronos** は、金融市場の「言語」である K-line シーケンスに特化して事前学習された、デコーダオンリー型基盤モデルファミリーです。汎用 TSFM とは異なり、金融データ特有のノイズの多い性質を扱うよう設計されており、新しい 2 段階フレームワークを採用しています：
1. 専用のトークナイザーが、連続的な多次元 K-line データ（OHLCV）を**階層的な離散トークン**へ量子化します。
2. 続いて大規模な自己回帰 Transformer をこれらのトークン上で事前学習することで、多様なクオンツタスクに対応する統一モデルを実現します。

<p align="center">
    <img src="figures/overview.png" alt="" align="center" width="700px" />
</p>

## ✨ ライブデモ
Kronos の予測結果を可視化するライブデモを用意しています。Web ページでは **BTC/USDT** 取引ペアの今後 24 時間の予測を確認できます。

**👉 [こちらからライブデモにアクセス](https://shiyu-coder.github.io/Kronos-demo/)**

## 📦 Model Zoo
さまざまな計算環境や用途に合わせて、規模の異なる事前学習済みモデルファミリーを公開しています。すべてのモデルは Hugging Face Hub から直接利用できます。

| モデル       | トークナイザー                                                                   | コンテキスト長 | パラメータ数 | オープンソース                                                            |
|--------------|---------------------------------------------------------------------------------| -------------- | ------------ |---------------------------------------------------------------------------|
| Kronos-mini  | [Kronos-Tokenizer-2k](https://huggingface.co/NeoQuasar/Kronos-Tokenizer-2k)     | 2048           | 4.1M         | ✅ [NeoQuasar/Kronos-mini](https://huggingface.co/NeoQuasar/Kronos-mini)  |
| Kronos-small | [Kronos-Tokenizer-base](https://huggingface.co/NeoQuasar/Kronos-Tokenizer-base) | 512            | 24.7M        | ✅ [NeoQuasar/Kronos-small](https://huggingface.co/NeoQuasar/Kronos-small) |
| Kronos-base  | [Kronos-Tokenizer-base](https://huggingface.co/NeoQuasar/Kronos-Tokenizer-base) | 512            | 102.3M       | ✅ [NeoQuasar/Kronos-base](https://huggingface.co/NeoQuasar/Kronos-base)   |
| Kronos-large | [Kronos-Tokenizer-base](https://huggingface.co/NeoQuasar/Kronos-Tokenizer-base) | 512            | 499.2M       | ❌                                                                         |


## 🚀 クイックスタート

### インストール

1. Python 3.10+ をインストールし、依存パッケージを導入します：

```shell
pip install -r requirements.txt
```

### 📈 予測を実行する

`KronosPredictor` クラスを使えば、Kronos による予測は簡単に行えます。データの前処理、正規化、予測、逆正規化までを一貫して処理するため、わずか数行のコードで生データから予測結果を得られます。

**重要事項**：`Kronos-small` および `Kronos-base` の `max_context` は **512** です。これがモデルが処理できる最大シーケンス長となります。最適な性能を得るため、入力データ長（`lookback`）はこの上限を超えないようにすることを推奨します。より長いコンテキストは `KronosPredictor` が自動的に切り詰めます。

最初の予測を行うためのステップバイステップガイドは以下のとおりです。

#### 1. トークナイザーとモデルを読み込む

まず、Hugging Face Hub から事前学習済みの Kronos モデルと対応するトークナイザーを読み込みます。

```python
from model import Kronos, KronosTokenizer, KronosPredictor

# Load from Hugging Face Hub
tokenizer = KronosTokenizer.from_pretrained("NeoQuasar/Kronos-Tokenizer-base")
model = Kronos.from_pretrained("NeoQuasar/Kronos-small")
```

#### 2. Predictor を初期化する

モデル、トークナイザー、使用デバイスを渡して `KronosPredictor` のインスタンスを作成します。

```python
# Initialize the predictor
predictor = KronosPredictor(model, tokenizer, max_context=512)
```

#### 3. 入力データを準備する

`predict` メソッドは主に 3 つの入力を受け取ります：
-   `df`：過去の K-line データを含む pandas DataFrame。`['open', 'high', 'low', 'close']` 列が必須で、`volume` と `amount` は任意です。
-   `x_timestamp`：`df` の過去データに対応するタイムスタンプの pandas Series。
-   `y_timestamp`：予測したい将来期間に対応するタイムスタンプの pandas Series。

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

#### 4. 予測を生成する

`predict` メソッドを呼び出して予測を生成します。`T`、`top_p`、`sample_count` などのパラメータにより、確率的予測のためのサンプリングを制御できます。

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

`predict` メソッドは、指定した `y_timestamp` をインデックスとして `open`、`high`、`low`、`close`、`volume`、`amount` の予測値を含む pandas DataFrame を返します。

複数の時系列を効率よく処理するために、Kronos は複数データセットを同時に並列予測できる `predict_batch` メソッドを提供しています。複数銘柄や複数期間をまとめて予測したい場合に特に便利です。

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
- すべての系列で過去の長さ（lookback ウィンドウ）が同一であること
- すべての系列で予測長（`pred_len`）が同一であること
- 各 DataFrame に必須列 `['open', 'high', 'low', 'close']` が含まれていること
- `volume` と `amount` 列は任意で、欠損している場合は 0 で補完されます

`predict_batch` メソッドは GPU の並列性を活かして高速に処理を行い、各系列の正規化・逆正規化を自動で独立実行します。

#### 5. サンプルと可視化

データ読み込み、予測、プロットまでを一貫して実行できるサンプルスクリプトは [`examples/prediction_example.py`](examples/prediction_example.py) をご覧ください。

このスクリプトを実行すると、以下のように実測値とモデル予測を比較するグラフが生成されます：

<p align="center">
    <img src="figures/prediction_example.png" alt="予測サンプル" align="center" width="600px" />
</p>

さらに、Volume と Amount データを使わずに予測するスクリプトも [`examples/prediction_wo_vol_example.py`](examples/prediction_wo_vol_example.py) に用意しています。


## 🔧 独自データでのファインチューニング（中国 A 株市場の例）

独自データセットで Kronos をファインチューニングするための完全なパイプラインを提供しています。例として、[Qlib](https://github.com/microsoft/qlib) を用いて中国 A 株市場のデータを準備し、シンプルなバックテストを行う手順を紹介します。

> **免責事項：** 本パイプラインはファインチューニング手順を示すためのデモンストレーションです。簡略化されたサンプルであり、本番運用向けのクオンツ取引システムではありません。安定したアルファを得る堅牢なクオンツ戦略には、ポートフォリオ最適化やリスクファクター中立化など、より高度な手法が必要です。

ファインチューニングは以下の 4 ステップで構成されます：

1.  **設定**：パスとハイパーパラメータを設定します。
2.  **データ準備**：Qlib を使ってデータを処理・分割します。
3.  **モデルのファインチューニング**：トークナイザーと予測モデルをファインチューニングします。
4.  **バックテスト**：ファインチューニング済みモデルの性能を評価します。

### 前提条件

1.  まず `requirements.txt` の依存関係がすべてインストールされていることを確認します。
2.  このパイプラインは `qlib` に依存します。以下でインストールしてください：
    ```shell
      pip install pyqlib
    ```
3.  Qlib データの準備が必要です。[Qlib 公式ガイド](https://github.com/microsoft/qlib)に従ってローカルにデータをダウンロード・セットアップしてください。サンプルスクリプトは日足データを前提としています。

### ステップ 1：実験設定を構成する

データ・学習・モデルパスに関するすべての設定は `finetune/config.py` に集約されています。スクリプト実行前に、環境に合わせて**以下のパスを変更**してください：

*   `qlib_data_path`：ローカルの Qlib データディレクトリへのパス。
*   `dataset_path`：処理済みの学習／検証／テスト用 pickle ファイルを保存するディレクトリ。
*   `save_path`：モデルのチェックポイントを保存するベースディレクトリ。
*   `backtest_result_path`：バックテスト結果を保存するディレクトリ。
*   `pretrained_tokenizer_path` と `pretrained_predictor_path`：出発点となる事前学習済みモデルのパス（ローカルパスまたは Hugging Face モデル名）。

タスクに応じて `instrument`、`train_time_range`、`epochs`、`batch_size` などのパラメータも調整できます。[Comet.ml](https://www.comet.com/) を使用しない場合は `use_comet = False` に設定してください。

### ステップ 2：データセットを準備する

データ前処理スクリプトを実行します。Qlib ディレクトリから生の市場データを読み込み、前処理して学習・検証・テストセットへ分割し、pickle ファイルとして保存します。

```shell
python finetune/qlib_data_preprocess.py
```

実行後、設定の `dataset_path` で指定したディレクトリに `train_data.pkl`、`val_data.pkl`、`test_data.pkl` が生成されます。

### ステップ 3：ファインチューニングを実行する

ファインチューニングは、トークナイザーの調整と予測モデルの調整の 2 段階に分かれています。どちらの学習スクリプトも `torchrun` を用いたマルチ GPU 学習に対応しています。

#### 3.1 トークナイザーのファインチューニング

このステップでは、独自ドメインのデータ分布に合わせてトークナイザーを調整します。

```shell
# Replace NUM_GPUS with the number of GPUs you want to use (e.g., 2)
torchrun --standalone --nproc_per_node=NUM_GPUS finetune/train_tokenizer.py
```

最良のトークナイザーチェックポイントは、`config.py` で設定したパス（`save_path` と `tokenizer_save_folder_name` から決定）に保存されます。

#### 3.2 予測モデルのファインチューニング

このステップでは、予測タスク向けにメインの Kronos モデルをファインチューニングします。

```shell
# Replace NUM_GPUS with the number of GPUs you want to use (e.g., 2)
torchrun --standalone --nproc_per_node=NUM_GPUS finetune/train_predictor.py
```

最良の予測モデルチェックポイントは、`config.py` で設定したパスに保存されます。

### ステップ 4：バックテストで評価する

最後にバックテストスクリプトを実行し、ファインチューニング済みモデルを評価します。モデルを読み込んでテストセットで推論を行い、予測シグナル（予測価格変動など）を生成してシンプルな top-K 戦略のバックテストを実行します。

```shell
# Specify the GPU for inference
python finetune/qlib_test.py --device cuda:0
```

スクリプトはコンソールに詳細なパフォーマンス分析を出力し、以下のように戦略とベンチマークの累積リターン曲線を比較するグラフを生成します：

<p align="center">
    <img src="figures/backtest_result_example.png" alt="バックテスト例" align="center" width="700px" />
</p>

### 💡 デモから本番運用へ：重要な考慮事項

*   **生シグナル vs 純粋なアルファ**：このデモでモデルが出力するシグナルは生の予測値です。実運用のクオンツワークフローでは、通常これらのシグナルをポートフォリオ最適化モデルへ入力し、一般的なリスクファクター（市場ベータやサイズ・バリューなどのスタイルファクター）へのエクスポージャーを中立化する制約を課すことで、**「純粋なアルファ」**を抽出し戦略の堅牢性を高めます。
*   **データ処理**：提供されている `QlibDataset` はサンプル実装です。異なるデータソースや形式を扱う場合は、データ読み込みおよび前処理ロジックを適宜改修してください。
*   **戦略とバックテストの複雑性**：ここで用いている単純な top-K 戦略は基礎的な出発点に過ぎません。本番レベルの戦略では、ポートフォリオ構築、動的なポジションサイジング、リスク管理（損切り／利確ルールなど）に関するより高度なロジックが組み込まれます。また、高精度なバックテストでは、取引コスト、スリッページ、マーケットインパクトを綿密にモデル化し、実運用に近いパフォーマンス見積もりを行う必要があります。

> **📝 AI 生成コメントについて**：`finetune/` ディレクトリ内のコードコメントの多くは、解説目的で AI アシスタント（Gemini 2.5 Pro）によって生成されています。理解の助けになるよう作成されていますが、不正確な記述を含む可能性があります。ロジックの正確な仕様はコード本体を参照してください。

## 📖 引用

研究で Kronos をご利用の際は、ぜひ[論文](https://arxiv.org/abs/2508.02739)を引用してください：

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

## 📜 ライセンス
本プロジェクトは [MIT ライセンス](./LICENSE) のもとで公開されています。
