<br>
<div align="center">
  <!-- Keep these links. Translations will automatically update with the README. -->
  <a href="https://www.readme-i18n.com/rwong2026/fixedincomeagent?lang=de">Deutsch</a> | 
  <a href="https://www.readme-i18n.com/rwong2026/fixedincomeagent?lang=es">Español</a> | 
  <a href="https://www.readme-i18n.com/rwong2026/fixedincomeagent?lang=fr">français</a> | 
  <a href="https://www.readme-i18n.com/rwong2026/fixedincomeagent?lang=ja">日本語</a> | 
  <a href="https://www.readme-i18n.com/rwong2026/fixedincomeagent?lang=ko">한국어</a> | 
  <a href="https://www.readme-i18n.com/rwong2026/fixedincomeagent?lang=pt">Português</a> | 
  <a href="https://www.readme-i18n.com/rwong2026/fixedincomeagent?lang=ru">Русский</a> | 
  <a href="https://www.readme-i18n.com/rwong2026/fixedincomeagent?lang=zh">中文</a>
</div>

---

# FixedIncomeAgent：マルチエージェント LLM フレームワーク

> `TradingAgents` から `rwong2026/TradingAgents` を経由してフォークし、`fixedincomeagent` に改名しました。

## ニュース
- [2026-08] **FixedIncomeAgent v0.0.1** は TradingAgents のフォークで、代わりに債券市場と証券分析向けに調整されています。現在は FRED などの市場データを取得し、特定の米国債テナー（2 年、5 年、10 年など）でどんなトレードを行うべきかを判断できます。テナーに対してハト派／タカ派の見方を示すだけでなく、カーブトレードの提案も可能です。以下の README と画像の大部分は TradingAgents から転載したもので、当面はプレースホルダーとして使用しています。

<div align="center">

🚀 [FixedIncomeAgent](#fixedincomeagent-framework) | ⚡ [インストールと CLI](#installation-and-cli) | 🎬 [デモ](https://www.youtube.com/watch?v=90gr5lwjIho) | 📦 [パッケージの使い方](#fixedincomeagent-package) | 🤝 [コントリビュート](#contributing) | 📄 [引用](#citation)

</div>


## FixedIncomeAgent フレームワーク

FixedIncomeAgent は Tauric Research の TradingAgent をベースにしています。TradingAgent は実際のトレーディングファームの力学を再現するマルチエージェント・トレーディングフレームワークです。ファンダメンタルアナリスト、センチメントの専門家、テクニカルアナリストからトレーダー、リスク管理チームまで、専門特化した LLM エージェントを配置することで、プラットフォームは市場環境を協調的に評価し、取引判断に役立てます。さらに、これらのエージェントは動的な議論を行い、最適な戦略を特定します。

<p align="center">
  <img src="assets/schema.png" style="width: 100%; height: auto;">
</p>

> 本フレームワークは研究目的で設計されています。金融・投資・取引のアドバイスを意図したものではありません。

フレームワークは複雑なトレーディングタスクを専門的な役割に分解します。

### データアナリストチーム -
- マクロ政策アナリスト：11 個のデータツールで trade_date 時点の証拠を収集します。ツールには FRED シリーズ（cpi、core_pce、unemployment、fed_funds_rate）、ALFRED のポイントインタイム・ビンテージ（改定値の先読みなし）、クリーブランド連銀のインフレ・ナウキャスト、住居家賃、中古車指数、サプライチェーン圧力、ISM 支払価格、インフレ・ブレークイーブン（5Y/10Y/5Y5Y）が含まれます。
- カーブテクニカルアナリスト：満期ごとの米国債利回り（短期金利と長期金利）の形状と変動を研究し、カーブがスティープ化しているかフラット化しているか、現在の水準が歴史と比べてどれほど極端か、どの満期が変動を主導しているかを報告します。
- FRB 発言アナリスト：FRB 当局者の講演や証言での発言を読み、各発言者をタカ派／ハト派としてスコアリングし（議長の発言により高い重みを付与）、債券先物でのトレーダーのポジションを確認したうえで、FRB が据え置き・利下げ・利上げのどれに傾いているかを結論づけます。
- マクロカレンダーアナリスト：今後数週間で金利を動かしうるイベント——インフレ・雇用統計、FRB 会合、国債入札——を整理し、市場予想が直近の実績値からどれだけ乖離しているかに基づいて、最もリスクの高い日付をフラグします。
- 債券：高利回り派 vs 低利回り派リサーチャー（Direction Research Manager が裁定）+ スティープナー vs フラットナーリサーチャー（Shape Research Manager が裁定）。- ファンダメンタルアナリスト：企業の財務と業績指標を評価し、本源的価値と潜在的な危険信号を特定します。

以下のアナリストは現在株式パスにあり、後日債券向けに適応させる予定です：
- センチメントアナリスト：ニュース見出し、StockTwits、Reddit の書き込みを単一のセンチメント指標に集約し、短期の市場ムードを測ります。
- ニュースアナリスト：世界のニュースとマクロ経済指標を監視し、イベントが市場環境に与える影響を解釈します。
- テクニカルアナリスト：テクニカル指標（MACD や RSI など）を用いて取引パターンを検出し、価格変動を予測します。

<p align="center">
  <img src="assets/analyst.png" width="100%" style="display: inline-block; margin: 0 2%;">
</p>

### リサーチャーチーム
- 強気派と弱気派のリサーチャーで構成され、アナリストチームの洞察を批判的に評価します。構造化された討論を通じて、潜在的なリターンと内在するリスクのバランスを取ります。
- 債券ベア：利回りが上昇すると主張します。4 本のアナリストレポートすべてと討論履歴、低利回り派の直前の主張を読み、そのうえで 5 本の論線——底堅い成長／堅調な雇用／旺盛な需要、根強い住居・サービス・賃金インフレ、タカ派の FRB シグナル、タームプレミアムを再構築する大量の国債供給——に沿って対話的に討論し、さらに低利回り派の論拠の弱点を突く直接反論を行います。
- 債券ブル：景気減速、インフレ鈍化、FRB のハト派転換、避難先需要による利回り低下を主張し、高利回り派に反論します。
- 方向ジャッジ——双方の利回り論を内容の質で比較衡量し、満期ごとに上昇／下落／中立の評決を下します。その後の形状討論はこの評決に従わなければなりません。
- スティープ化推進派——FRB の緩和観測、長期ゾーンの供給圧力、カーブのポジショニングを根拠に、短期金利が長期より速く下がる（または長期がより速く上がる）と主張します。
- フラット化推進派——タカ派の FRB 据え置きと質への逃避需要を根拠に、短期金利が高止まりまたは上昇する一方、長期金利は景気減速懸念で下がると主張します。
- 形状ジャッジ——スティープナー対フラットナーの争いをスプレッドごとのスティープ化／フラット化／不変の評決に変換し、すでに裁定済みの方向判断との整合性を検証します。
   <img src="assets/researcher.png" width="70%" style="display: inline-block; margin: 0 2%;">
</p>

### トレーダーエージェント
- アナリストとリサーチャーのレポートを統合して根拠のある取引判断を行い、取引のタイミングと規模を決定します。

<p align="center">
  <img src="assets/trader.png" width="70%" style="display: inline-block; margin: 0 2%;">
</p>

### リスク管理とポートフォリオマネージャー
- 市場ボラティリティ、流動性、その他のリスク要因を評価し、ポートフォリオのリスクを継続的に評価します。リスク管理チームは取引戦略を評価・調整し、最終判断のために評価レポートをポートフォリオマネージャーに提出します。
- ポートフォリオマネージャーは取引提案を承認／却下します。承認された場合、注文はシミュレーション取引所に送信され、執行されます。

<p align="center">
  <img src="assets/risk.png" width="70%" style="display: inline-block; margin: 0 2%;">
</p>

## インストールと CLI

### インストール

FixedIncomeAgent をクローンします：
```bash
git clone https://github.com/rwong2026/fixedincomeagent.git
cd fixedincomeagent
```

お好みの環境マネージャーで仮想環境を作成します：
```bash
conda create -n fixedincomeagent python=3.12
conda activate fixedincomeagent
```

パッケージと依存関係をインストールします：
```bash
pip install .
```

### Docker

Docker で実行することもできます：
```bash
cp .env.example .env  # add your API keys
docker compose run --rm fixedincomeagent
```

Ollama でローカルモデルを使う場合：
```bash
docker compose --profile ollama run --rm fixedincomeagent-ollama
```

### 必要な API

FixedIncomeAgent は複数の LLM プロバイダーに対応しています。選択したプロバイダーの API キーを設定してください：

```bash
export OPENAI_API_KEY=...          # OpenAI (GPT)
export GOOGLE_API_KEY=...          # Google (Gemini)
export ANTHROPIC_API_KEY=...       # Anthropic (Claude)
export XAI_API_KEY=...             # xAI (Grok)
export DEEPSEEK_API_KEY=...        # DeepSeek
export DASHSCOPE_API_KEY=...       # Qwen — International (dashscope-intl.aliyuncs.com)
export DASHSCOPE_CN_API_KEY=...    # Qwen — China (dashscope.aliyuncs.com)
export ZHIPU_API_KEY=...           # GLM via Z.AI (international)
export ZHIPU_CN_API_KEY=...        # GLM via BigModel (China, open.bigmodel.cn)
export MINIMAX_API_KEY=...         # MiniMax — Global (api.minimax.io)
export MINIMAX_CN_API_KEY=...      # MiniMax — China (api.minimaxi.com)
export OPENROUTER_API_KEY=...      # OpenRouter
export ALPHA_VANTAGE_API_KEY=...   # Alpha Vantage
```

Azure OpenAI を使う場合は、`.env.enterprise.example` を `.env.enterprise` にコピーし、認証情報を記入してください。

AWS Bedrock を使う場合は、`pip install ".[bedrock]"` で追加依存をインストールし、`llm_provider: "bedrock"` を設定し、AWS の認証情報（環境変数、`~/.aws/credentials`、または IAM ロール）と `AWS_DEFAULT_REGION` を構成して、Bedrock のモデル ID（例：`us.anthropic.claude-opus-4-8-v1:0`）を使用してください。

ローカルモデルを使う場合は、`llm_provider: "ollama"` で Ollama を構成します。デフォルトのエンドポイントは `http://localhost:11434/v1` です。リモートの `ollama-serve` を指すには `OLLAMA_BASE_URL` を設定してください。モデルは `ollama pull <name>` で取得し、デフォルトの一覧にないモデルは CLI で「Custom model ID」を選択してください。

その他の OpenAI 互換サーバー（vLLM、LM Studio、llama.cpp、独自の中継など）を使う場合は、`llm_provider: "openai_compatible"` を設定し、`backend_url`（または `FIXEDINCOMEAGENT_LLM_BACKEND_URL`）でエンドポイントを指定します。例：vLLM なら `http://localhost:8000/v1`、LM Studio なら `http://localhost:1234/v1`。モデルはサーバーが提供するものになります。ローカルサーバーにキーは不要です。エンドポイントがキーを要求する場合は `OPENAI_COMPATIBLE_API_KEY` を設定してください。

または、`.env.example` を `.env` にコピーしてキーを記入することもできます：
```bash
cp .env.example .env
```

### CLI の使い方

対話型 CLI を起動します：
```bash
fixedincomeagent          # installed command
python -m cli.main     # alternative: run directly from source
```
画面が表示され、対象ティッカー、分析日、LLM プロバイダー、調査の深さなどを選択できます。

### 市場とティッカー

FixedIncomeAgent は Yahoo Finance がカバーするあらゆる市場で動作し、取引所サフィックス付きのティッカーを使用します。企業の識別とアルファのベンチマークは市場ごとに自動解決されます。

- 債券： 
- 米国：`AAPL`、`SPY`
- 香港：`0700.HK` · 東京：`7203.T` · ロンドン：`AZN.L`
- インド：`RELIANCE.NS`、`.BO` · カナダ：`.TO` · オーストラリア：`.AX`
- 中国 A 株：上海 `.SS`、深セン `.SZ`（例：貴州茅台は `600519.SS`）
- 暗号資産：`BTC-USD`、`ETH-USD`

<p align="center">
  <img src="assets/cli/cli_init.png" width="100%" style="display: inline-block; margin: 0 2%;">
</p>

読み込みが進むにつれて結果を表示するインターフェースが現れ、エージェントの実行状況を追跡できます。

<p align="center">
  <img src="assets/cli/cli_news.png" width="100%" style="display: inline-block; margin: 0 2%;">
</p>

<p align="center">
  <img src="assets/cli/cli_transaction.png" width="100%" style="display: inline-block; margin: 0 2%;">
</p>

## FixedIncomeAgent パッケージ

### 実装の詳細

Tauric Research のチームは、柔軟性とモジュール性を確保するために LangGraph で TradingAgent を構築しました。フレームワークは複数の LLM プロバイダーに対応しています：OpenAI、Google、Anthropic、xAI、DeepSeek、Qwen（Alibaba DashScope、国際・中国エンドポイント）、GLM（Zhipu）、MiniMax（グローバル + 中国）、OpenRouter、ローカルモデル用の Ollama、そして企業向けの Azure OpenAI。

### Python での使い方

コード内で FixedIncomeAgent を使うには、`fixedincomeagent` モジュールをインポートし、`TradingAgentsGraph()` オブジェクトを初期化します。`.propagate()` 関数は意思決定を返します。`main.py` を実行することもできます。簡単な例を示します：

```python
from fixedincomeagent.graph.trading_graph import TradingAgentsGraph
from fixedincomeagent.default_config import DEFAULT_CONFIG

ta = TradingAgentsGraph(debug=True, config=DEFAULT_CONFIG.copy())

# forward propagate
_, decision = ta.propagate("NVDA", "2026-01-15")
print(decision)
```

デフォルト設定を調整して、使用する LLM や討論ラウンド数などを独自に設定することもできます。

```python
from fixedincomeagent.graph.trading_graph import TradingAgentsGraph
from fixedincomeagent.default_config import DEFAULT_CONFIG

config = DEFAULT_CONFIG.copy()
config["llm_provider"] = "openai"        # e.g. openai, google, anthropic, deepseek, groq, ollama; openai_compatible covers any OpenAI-compatible endpoint (vLLM, LM Studio, llama.cpp, ...)
config["deep_think_llm"] = "gpt-5.6"      # Model for complex reasoning
config["quick_think_llm"] = "gpt-5.6-luna" # Model for quick tasks
config["max_debate_rounds"] = 2

ta = TradingAgentsGraph(debug=True, config=config)
_, decision = ta.propagate("NVDA", "2026-01-15")
print(decision)
```

すべての設定オプションは `fixedincomeagent/default_config.py` を参照してください。

## 永続化と復旧

FixedIncomeAgent は実行をまたいで 2 種類の状態を永続化します。

### 意思決定ログ

意思決定ログは常に有効です。完了した実行はその決定を `~/.fixedincomeagent/memory/trading_memory.md` に追記します。同じティッカーの次回実行時、FixedIncomeAgent は実現リターンを取得し、1 段落の振り返りを生成して、直近の同一ティッカーの決定と最近のティッカー横断の教訓をポートフォリオマネージャーのプロンプトに注入します。これにより、各分析は過去の成功と失敗を引き継ぎます。

パスは `FIXEDINCOMEAGENT_MEMORY_LOG_PATH` で上書きできます。

### チェックポイント再開

チェックポイント再開は `--checkpoint` でオプトインします。有効にすると、LangGraph が各ノードの後に状態を保存するため、クラッシュや中断があった実行は最初からやり直すのではなく、最後に成功したステップから再開します。再開実行ではログに `Resuming from step N for <TICKER> on <date>` が、新規実行では `Starting fresh` が表示されます。チェックポイントは正常完了時に自動でクリアされます。

ティッカーごとの SQLite データベースは `~/.fixedincomeagent/cache/checkpoints/<TICKER>.db` に置かれます（ベースディレクトリは `FIXEDINCOMEAGENT_CACHE_DIR` で上書き可能）。実行前に `--clear-checkpoints` ですべてをリセットできます。

```bash
fixedincomeagent analyze --checkpoint           # enable for this run
fixedincomeagent analyze --clear-checkpoints    # reset before running
```

```python
config = DEFAULT_CONFIG.copy()
config["checkpoint_enabled"] = True
ta = TradingAgentsGraph(config=config)
_, decision = ta.propagate("NVDA", "2026-01-15")
```

## 再現性

FixedIncomeAgent は LLM 駆動のため、同じティッカー・同じ日付でも 2 回の実行結果が異なることがあります。これは言語モデル上に構築された研究ツールでは想定内の挙動であり、不具合ではありません。ばらつきにはいくつかの明確に異なる原因があり、切り分けて考えると理解しやすくなります。

言語モデルのサンプリングは非決定的です。温度を固定しても、プロバイダーは呼び出し間でバイト単位で同一の出力を保証しません。推論モデル（デフォルトの GPT-5.x ファミリーや思考モードのモデル）は、内部の推論自体がサンプリングされるため、最もばらつきます。

ライブデータは変化します。ニュース、StockTwits、Reddit は時間とともに異なる内容を返すため、同じ過去の取引日を分析していても、今日の実行と先週の実行では入力が異なります。分析日を固定すれば価格と指標のウィンドウは固定できますが、ソーシャルとニュースのソースは依然として「今」を反映します。

ばらつきを減らすには、サンプリング温度を下げることができます。設定の `temperature`（または `.env` の `FIXEDINCOMEAGENT_TEMPERATURE`）を設定してください。値を低くすると、温度を尊重するモデルほど再現しやすくなります。現在厳選されているモデルは推論優先で温度をほぼ無視するため、より厳密な再現性には非推論モデルを使用してください。Custom model ID オプションで明示的に設定できます。

```python
config = DEFAULT_CONFIG.copy()
config["llm_provider"] = "openai"
config["temperature"] = 0.0
# Reasoning models ignore temperature. For tighter reproducibility, set a
# non-reasoning deep/quick model explicitly (e.g. via the Custom model ID option).
```

変わらなくなった部分：分析対象企業の識別は、どのエージェントが動くよりも前にティッカーから決定的に解決されます。また、マーケットアナリストの正確な価格・指標の主張は、検証済みのデータスナップショットに基づいています。以前報告されていた実行間の「別の会社」や捏造された価格水準の問題は、この 2 つの仕組みによって対処されています。

バックテストの結果が公開されている数値と一致することは保証されません。リターンはモデル、温度、日付範囲、データ品質、そして上記のサンプリングに依存します。本フレームワークは、固定された再現可能なリターンを持つ戦略ではなく、マルチエージェント分析を研究するための研究用スキャフォールドとして扱ってください。

## コントリビュート

コントリビュートを歓迎します：バグ修正、ドキュメント、機能のアイデアなど。過去の貢献はリリースごとに [`CHANGELOG.md`](CHANGELOG.md) でクレジットされます。

## 引用

*FixedIncomeAgent* が少しでも役に立ったら、私たちの仕事を引用してください :)

```
@misc{xiao2025fixedincomeagentmultiagentsllmfinancial,
      title={FixedIncomeAgent: Multi-Agents LLM Framework}, 
      author={Yijia Xiao and Edward Sun and Di Luo and Wei Wang},
      year={2025},
      eprint={2412.20138},
      archivePrefix={arXiv},
      primaryClass={q-fin.TR},
      url={https://arxiv.org/abs/2412.20138}, 
}
```