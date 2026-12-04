<p align="center">
  <img src="assets/cookie-may.jpeg" style="width: 60%; height: auto;">
</p>

<div align="center" style="line-height: 1;">
  <a href="https://arxiv.org/abs/2412.20138" target="_blank"><img alt="arXiv" src="https://img.shields.io/badge/arXiv-2412.20138-B31B1B?logo=arxiv"/></a>
  <a href="https://discord.com/invite/hk9PGKShPK" target="_blank"><img alt="Discord" src="https://img.shields.io/badge/Discord-TradingResearch-7289da?logo=discord&logoColor=white&color=7289da"/></a>
  <a href="https://github.com/cookie-may/Bullseye" target="_blank"><img alt="GitHub" src="https://img.shields.io/badge/GitHub-cookie--may/Bullseye-181717?logo=github"/></a>
  <a href="https://github.com/cookie-may/Bullseye/blob/main/LICENSE" target="_blank"><img alt="License" src="https://img.shields.io/github/license/cookie-may/Bullseye"/></a>
  <img alt="Python" src="https://img.shields.io/badge/Python-3.8+-3776AB?logo=python&logoColor=white"/>
</div>

<div align="center">
  <!-- Keep these links. Translations will automatically update with the README. -->
  <a href="https://www.readme-i18n.com/cookie-may/Bullseye?lang=de">Deutsch</a> | 
  <a href="https://www.readme-i18n.com/cookie-may/Bullseye?lang=es">Español</a> | 
  <a href="https://www.readme-i18n.com/cookie-may/Bullseye?lang=fr">français</a> | 
  <a href="https://www.readme-i18n.com/cookie-may/Bullseye?lang=ja">日本語</a> | 
  <a href="https://www.readme-i18n.com/cookie-may/Bullseye?lang=ko">한국어</a> | 
  <a href="https://www.readme-i18n.com/cookie-may/Bullseye?lang=pt">Português</a> | 
  <a href="https://www.readme-i18n.com/cookie-may/Bullseye?lang=ru">Русский</a> | 
  <a href="https://www.readme-i18n.com/cookie-may/Bullseye?lang=zh">中文</a>
</div>

---

# Bullseye: マルチエージェント LLM 金融トレーディングフレームワーク


X : https://x.com/bullseyelabsx

CA: 4U4h8GtSWt9thRHbUQ863RbgpQ2fzFqdUqi5GAPkpump

## ニュース
- [2026-03] **Bullseye v0.2.3** リリース：多言語対応、GPT-5.4 ファミリーモデル、統合モデルカタログ、バックテストの日付忠実性、プロキシ対応を追加。
- [2026-03] **Bullseye v0.2.2** リリース：GPT-5.4 / Gemini 3.1 / Claude 4.6 モデル対応、5段階評価スケール、OpenAI Responses API、Anthropic Effort Control、クロスプラットフォーム安定性を追加。
- [2026-02] **Bullseye v0.2.0** リリース：マルチプロバイダー LLM 対応（GPT-5.x, Gemini 3.x, Claude 4.x, Grok 4.x）およびシステムアーキテクチャを改善。
- [2026-01] **Trading-R1** ターミナルが間もなく公開予定です。


> 🎉 **Bullseye** が正式リリースされました！本研究について多くのお問い合わせをいただいており、コミュニティの皆様の熱意に心より感謝申し上げます。
>
> そこで、このフレームワークを完全にオープンソース化することにしました。皆様とともにインパクトのあるプロジェクトを築けることを楽しみにしています！

<div align="center">

🚀 [Bullseye](#bullseye-framework) | ⚡ [インストール & CLI](#installation-and-cli) | 📦 [パッケージの使い方](#bullseye-package) | 🤝 [貢献](#contributing) | 📄 [引用](#citation)

</div>

## Bullseye フレームワーク

Bullseye は、現実のトレーディング会社のダイナミクスを再現するマルチエージェント・トレーディングフレームワークです。ファンダメンタルズアナリスト、センチメント専門家、テクニカルアナリストからトレーダー、リスク管理チームに至るまで、専門化された LLM 駆動エージェントを配置することで、プラットフォームは協調して市場環境を評価し、取引判断を導きます。さらに、これらのエージェントは最適な戦略を特定するために動的な議論を行います。

<p align="center">
  <img src="assets/schema.png" style="width: 100%; height: auto;">
</p>

## 主な特徴

- **マルチエージェントアーキテクチャ**：専門化された LLM エージェント（ファンダメンタルズ、センチメント、ニュース、テクニカルアナリスト）が実際のトレーディング会社のように協調動作
- **強気派 vs. 弱気派のディベート**：強気派と弱気派のリサーチャーが、取引決定を下す前に構造化された対立的議論を実施
- **マルチプロバイダー LLM 対応**：OpenAI、Anthropic、Google Gemini、xAI Grok、DeepSeek、Qwen、GLM、OpenRouter、ローカルの Ollama モデルを設定1行で切り替え可能
- **デュアルスピード LLM ルーティング**：複雑な推論には高性能な `deep_think_llm`、高速な処理には軽量な `quick_think_llm` を割り当て、品質とコストを両立
- **柔軟なデータベンダー**：コードを変更せずにデータカテゴリ別（ファンダメンタルズ、ニュース、テクニカル）で `yfinance` と Alpha Vantage を切り替え可能
- **バックテストエンジン**：Backtrader 連携により、正確な日付整合性を保ちながら過去の市場データで判断を再現
- **インタラクティブ CLI & TUI**：リッチなターミナル UI でティッカー、日付、LLM プロバイダー、リサーチ深度を対話的に選択可能
- **リスク管理レイヤー**：ポートフォリオマネージャーが最終的な取引承認を出す前に、専任のリスクチームがボラティリティと流動性を評価
- **Docker & Ollama 対応**：完全にコンテナ化して実行でき、完全ローカル・オフライン動作向けの専用 Ollama プロファイルを用意
- **エンタープライズプロバイダー対応**：`.env.enterprise` 設定により Azure OpenAI および AWS Bedrock に対応
- **研究グレード & 引用可能**：査読付き arXiv 論文（2412.20138）に基づく完全オープンソースコード

> Bullseye フレームワークは研究目的で設計されています。取引パフォーマンスは、選択したバックボーン言語モデル、モデルの temperature、取引期間、データ品質、その他の非決定論的要因など、多くの要素によって変動します。[金融・投資・取引の助言を目的としたものではありません。](https://cookie-may.ai/disclaimer/)

本フレームワークは複雑なトレーディングタスクを専門化された役割に分解します。これにより、市場分析と意思決定に対する堅牢でスケーラブルなアプローチを実現します。

### アナリストチーム
- ファンダメンタルズアナリスト：企業の財務状況と業績指標を評価し、本質的価値や潜在的な警告サインを特定します。
- センチメントアナリスト：センチメントスコアリングアルゴリズムを用いてソーシャルメディアや世論を分析し、短期的な市場心理を測ります。
- ニュースアナリスト：世界のニュースやマクロ経済指標を監視し、イベントが市場環境に与える影響を解釈します。
- テクニカルアナリスト：テクニカル指標（MACD や RSI など）を活用して取引パターンを検出し、価格動向を予測します。

<p align="center">
  <img src="assets/analyst.png" width="100%" style="display: inline-block; margin: 0 2%;">
</p>

### リサーチャーチーム
- 強気派と弱気派の双方のリサーチャーで構成され、アナリストチームが提供した知見を批判的に評価します。構造化されたディベートを通じて、期待リターンと内在するリスクのバランスを取ります。

<p align="center">
  <img src="assets/researcher.png" width="70%" style="display: inline-block; margin: 0 2%;">
</p>

### トレーダーエージェント
- アナリストとリサーチャーからのレポートを統合し、根拠のある取引判断を下します。包括的な市場インサイトに基づいて取引のタイミングと規模を決定します。

<p align="center">
  <img src="assets/trader.png" width="70%" style="display: inline-block; margin: 0 2%;">
</p>

### リスク管理とポートフォリオマネージャー
- 市場のボラティリティ、流動性、その他のリスク要因を評価することでポートフォリオリスクを継続的に監視します。リスク管理チームは取引戦略を評価・調整し、最終判断のためにポートフォリオマネージャーへ評価レポートを提出します。
- ポートフォリオマネージャーは取引提案を承認または却下します。承認された場合、注文はシミュレートされた取引所へ送信され執行されます。

<p align="center">
  <img src="assets/risk.png" width="70%" style="display: inline-block; margin: 0 2%;">
</p>

## インストールと CLI

### インストール

Bullseye をクローンします：
```bash
git clone https://github.com/cookie-may/bullseye-lab
cd bullseye-lab
```

お好みの環境マネージャーで仮想環境を作成します：
```bash
conda create -n bullseye python=3.13
conda activate bullseye
```

パッケージと依存関係をインストールします：
```bash
pip install .
```

### Docker

または Docker で実行することもできます：
```bash
cp .env.example .env  # add your API keys
docker compose run --rm bullseye
```

Ollama を使用したローカルモデルの場合：
```bash
docker compose --profile ollama run --rm bullseye-ollama
```

### 必要な API

Bullseye は複数の LLM プロバイダーに対応しています。利用するプロバイダーの API キーを設定してください：

```bash
export OPENAI_API_KEY=...          # OpenAI (GPT)
export GOOGLE_API_KEY=...          # Google (Gemini)
export ANTHROPIC_API_KEY=...       # Anthropic (Claude)
export XAI_API_KEY=...             # xAI (Grok)
export DEEPSEEK_API_KEY=...        # DeepSeek
export DASHSCOPE_API_KEY=...       # Qwen (Alibaba DashScope)
export ZHIPU_API_KEY=...           # GLM (Zhipu)
export OPENROUTER_API_KEY=...      # OpenRouter
export ALPHA_VANTAGE_API_KEY=...   # Alpha Vantage
```

エンタープライズプロバイダー（Azure OpenAI、AWS Bedrock など）の場合は、`.env.enterprise.example` を `.env.enterprise` にコピーして認証情報を入力してください。

ローカルモデルの場合は、設定で `llm_provider: "ollama"` として Ollama を設定してください。

あるいは、`.env.example` を `.env` にコピーしてキーを入力してください：
```bash
cp .env.example .env
```

### CLI の使い方

インタラクティブ CLI を起動します：
```bash
bullseye          # installed command
python -m cli.main     # alternative: run directly from source
```
希望するティッカー、分析日、LLM プロバイダー、リサーチ深度などを選択できる画面が表示されます。

<p align="center">
  <img src="assets/cli/cli_init.png" width="100%" style="display: inline-block; margin: 0 2%;">
</p>

結果が読み込まれるにつれて順次表示されるインターフェースが現れ、エージェントの実行中の進行状況を追跡できます。

<p align="center">
  <img src="assets/cli/cli_news.png" width="100%" style="display: inline-block; margin: 0 2%;">
</p>

<p align="center">
  <img src="assets/cli/cli_transaction.png" width="100%" style="display: inline-block; margin: 0 2%;">
</p>

## Bullseye パッケージ

### 実装の詳細

柔軟性とモジュール性を確保するため、Bullseye は LangGraph を用いて構築されています。OpenAI、Google、Anthropic、xAI、OpenRouter、Ollama など複数の LLM プロバイダーに対応しています。

### Python での使い方

コード内で Bullseye を使用するには、`bullseye` モジュールをインポートして `BullseyeGraph()` オブジェクトを初期化します。`.propagate()` 関数が決定を返します。`main.py` を実行することもできますが、簡単な例は以下の通りです：

```python
from bullseye.graph.trading_graph import BullseyeGraph
from bullseye.default_config import DEFAULT_CONFIG

ta = BullseyeGraph(debug=True, config=DEFAULT_CONFIG.copy())

# forward propagate
_, decision = ta.propagate("NVDA", "2026-01-15")
print(decision)
```

また、デフォルト設定を調整して、使用する LLM やディベートラウンド数などを独自に設定することもできます：

```python
from bullseye.graph.trading_graph import BullseyeGraph
from bullseye.default_config import DEFAULT_CONFIG

config = DEFAULT_CONFIG.copy()
config["llm_provider"] = "openai"        # openai, google, anthropic, xai, openrouter, ollama
config["deep_think_llm"] = "gpt-5.4"     # Model for complex reasoning
config["quick_think_llm"] = "gpt-5.4-mini" # Model for quick tasks
config["max_debate_rounds"] = 2

ta = BullseyeGraph(debug=True, config=config)
_, decision = ta.propagate("NVDA", "2026-01-15")
print(decision)
```

すべての設定オプションは `bullseye/default_config.py` を参照してください。

## 貢献

コミュニティからの貢献を歓迎します！バグ修正、ドキュメントの改善、新機能の提案など、皆様のご協力がプロジェクトをより良くします。この研究分野にご興味があれば、オープンソースの金融 AI 研究コミュニティ [cookie-may](https://cookie-may.ai/) への参加もぜひご検討ください。

## 引用

*Bullseye* がお役に立ちましたら、ぜひ本研究をご引用ください :)

```
@misc{xiao2025bullseyemultiagentsllmfinancial,
      title={Bullseye: Multi-Agents LLM Financial Trading Framework}, 
      author={Yijia Xiao and Edward Sun and Di Luo and Wei Wang},
      year={2025},
      eprint={2412.20138},
      archivePrefix={arXiv},
      primaryClass={q-fin.TR},
      url={https://arxiv.org/abs/2412.20138}, 
}
```
