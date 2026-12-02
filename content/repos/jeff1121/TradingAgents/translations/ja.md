<p align="center">
  <img src="assets/TauricResearch.png" style="width: 60%; height: auto;">
</p>

<div align="center" style="line-height: 1;">
  <a href="https://arxiv.org/abs/2412.20138" target="_blank"><img alt="arXiv" src="https://img.shields.io/badge/arXiv-2412.20138-B31B1B?logo=arxiv"/></a>
  <a href="https://discord.com/invite/hk9PGKShPK" target="_blank"><img alt="Discord" src="https://img.shields.io/badge/Discord-TradingResearch-7289da?logo=discord&logoColor=white&color=7289da"/></a>
  <a href="./assets/wechat.png" target="_blank"><img alt="WeChat" src="https://img.shields.io/badge/WeChat-TauricResearch-brightgreen?logo=wechat&logoColor=white"/></a>
  <a href="https://x.com/TauricResearch" target="_blank"><img alt="X Follow" src="https://img.shields.io/badge/X-TauricResearch-white?logo=x&logoColor=white"/></a>
  <a href="https://github.com/jeff1121/TradingAgents/releases/tag/v0.2.2" target="_blank"><img alt="Version" src="https://img.shields.io/badge/version-v0.2.2-blue?logo=github"/></a>
  <br>
  <a href="https://github.com/jeff1121/" target="_blank"><img alt="Community" src="https://img.shields.io/badge/Join_GitHub_Community-TauricResearch-14C290?logo=discourse"/></a>
</div>

<div align="center">
  <!-- 保留這些連結。翻譯會隨 README 自動更新。 -->
  <a href="https://www.readme-i18n.com/jeff1121/TradingAgents?lang=de">Deutsch</a> | 
  <a href="https://www.readme-i18n.com/jeff1121/TradingAgents?lang=es">Español</a> | 
  <a href="https://www.readme-i18n.com/jeff1121/TradingAgents?lang=fr">français</a> | 
  <a href="https://www.readme-i18n.com/jeff1121/TradingAgents?lang=ja">日本語</a> | 
  <a href="https://www.readme-i18n.com/jeff1121/TradingAgents?lang=ko">한국어</a> | 
  <a href="https://www.readme-i18n.com/jeff1121/TradingAgents?lang=pt">Português</a> | 
  <a href="https://www.readme-i18n.com/jeff1121/TradingAgents?lang=ru">Русский</a> | 
  <a href="https://www.readme-i18n.com/jeff1121/TradingAgents?lang=zh">中文</a>
</div>

---

# TradingAgents：マルチエージェント LLM 金融取引フレームワーク

## 最新ニュース
- [2026-03] **TradingAgents v0.2.2** をリリース。GPT-5.4/Gemini 3.1/Claude 4.6 モデルへの対応、5段階評価スケール、OpenAI Responses API、Anthropic effort control、およびクロスプラットフォームの安定性向上を追加しました。
- [2026-02] **TradingAgents v0.2.0** をリリース。複数の LLM プロバイダー（GPT-5.x、Gemini 3.x、Claude 4.x、Grok 4.x）への対応とシステムアーキテクチャの改善を行いました。
- [2026-01] **Trading-R1** の[技術レポート](https://arxiv.org/abs/2509.11420)を公開しました。[Terminal](https://github.com/jeff1121/Trading-R1) もまもなく公開予定です。

<div align="center">
<a href="https://www.star-history.com/#jeff1121/TradingAgents&Date">
 <picture>
   <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/svg?repos=jeff1121/TradingAgents&type=Date&theme=dark" />
   <source media="(prefers-color-scheme: light)" srcset="https://api.star-history.com/svg?repos=jeff1121/TradingAgents&type=Date" />
   <img alt="TradingAgents Star History" src="https://api.star-history.com/svg?repos=jeff1121/TradingAgents&type=Date" style="width: 80%; height: auto;" />
 </picture>
</a>
</div>

> 🎉 **TradingAgents** を正式リリースしました！このプロジェクトについて多くのお問い合わせをいただいており、コミュニティの熱いご支援に心より感謝申し上げます。
>
> そのため、本フレームワークを完全にオープンソース化することを決定しました。皆さまとともにインパクトのあるプロジェクトを築いていけることを楽しみにしています！

<div align="center">

🚀 [TradingAgents](#tradingagents-框架) | ⚡ [インストールと CLI](#安裝與-cli) | 🎬 [デモ](https://www.youtube.com/watch?v=90gr5lwjIho) | 📦 [パッケージの使い方](#tradingagents-套件) | 🤝 [貢献](#貢獻) | 📄 [引用](#引用)

</div>

## TradingAgents フレームワーク

TradingAgents は、実際のトレーディング会社の運用モデルを再現するマルチエージェント取引フレームワークです。ファンダメンタルズアナリスト、市場センチメント専門家、テクニカルアナリストからトレーダー、リスク管理チームに至るまで、専門化された LLM 駆動エージェントを配置することで、プラットフォームが協調して市場状況を評価し、取引判断を支援します。さらに、これらのエージェントは動的な議論を行い、最適な戦略を導き出します。

<p align="center">
  <img src="assets/schema.png" style="width: 100%; height: auto;">
</p>

> TradingAgents フレームワークは研究目的でのみ設計されています。取引パフォーマンスは、選択したバックボーン言語モデル、温度パラメーター、取引期間、データ品質、その他の不確実性など、さまざまな要因によって変動する可能性があります。[本フレームワークは、いかなる財務、投資、または取引上の助言を構成するものではありません。](https://tauric.ai/disclaimer/)

本フレームワークは複雑な取引タスクを専門の役割に分解し、堅牢かつスケーラブルな方法で市場分析と意思決定を行えるようにします。

### アナリストチーム
- ファンダメンタルズアナリスト：企業の財務状況や業績指標を評価し、本質的価値と潜在的リスクを特定します。
- センチメントアナリスト：感情スコアリングアルゴリズムを用いて SNS や世論のセンチメントを分析し、短期的な市場の雰囲気を把握します。
- ニュースアナリスト：世界のニュースやマクロ経済指標を監視し、出来事が市場状況に与える影響を解釈します。
- テクニカルアナリスト：MACD や RSI などのテクニカル指標を活用し、取引パターンを検出して価格動向を予測します。

<p align="center">
  <img src="assets/analyst.png" width="100%" style="display: inline-block; margin: 0 2%;">
</p>

### リサーチャーチーム
- 強気派（ブル）と弱気派（ベア）のリサーチャーで構成され、アナリストチームが提供した見解を批判的に評価します。構造化されたディベートを通じて、潜在的リターンと固有のリスクのバランスを取ります。

<p align="center">
  <img src="assets/researcher.png" width="70%" style="display: inline-block; margin: 0 2%;">
</p>

### トレーダーエージェント
- アナリストとリサーチャーのレポートを統合し、根拠のある取引判断を下します。包括的な市場インサイトに基づき、取引のタイミングと規模を決定します。

<p align="center">
  <img src="assets/trader.png" width="70%" style="display: inline-block; margin: 0 2%;">
</p>

### リスク管理＆ポートフォリオマネージャー
- 市場のボラティリティ、流動性、その他のリスク要因を評価することで、ポートフォリオリスクを継続的に監視します。リスク管理チームは取引戦略を評価・調整し、最終決定のためにポートフォリオマネージャーへ評価レポートを提出します。
- ポートフォリオマネージャーは取引提案を承認または却下します。承認されると、注文はシミュレーション取引所へ送信され執行されます。

<p align="center">
  <img src="assets/risk.png" width="70%" style="display: inline-block; margin: 0 2%;">
</p>

## インストールと CLI

### インストール

TradingAgents リポジトリをクローンします：
```bash
git clone https://github.com/jeff1121/TradingAgents.git
cd TradingAgents
```

お好みの環境管理ツールで仮想環境を作成し、パッケージをインストールします：

**推奨：uv を使用（最速）**
```bash
pip install uv                 # 若尚未安裝 uv
uv sync                        # 自動建立 .venv 並從 uv.lock 還原所有依賴
```

**または conda を使用**
```bash
conda create -n tradingagents python=3.13
conda activate tradingagents
pip install .
```

### 必要な API

TradingAgents は複数の LLM プロバイダーに対応しています。選択したプロバイダーの API キーを設定してください：

```bash
export OPENAI_API_KEY=...          # OpenAI (GPT)
export GOOGLE_API_KEY=...          # Google (Gemini)
export ANTHROPIC_API_KEY=...       # Anthropic (Claude)
export XAI_API_KEY=...             # xAI (Grok)
export OPENROUTER_API_KEY=...      # OpenRouter
export ALPHA_VANTAGE_API_KEY=...   # Alpha Vantage
```

ローカルモデルを使用する場合は、設定で `llm_provider` を `"ollama"` に設定して Ollama を利用してください。

あるいは、`.env.example` を `.env` にコピーしてキーを記入します：
```bash
cp .env.example .env
```

### CLI の使い方

対話型 CLI を起動します：
```bash
tradingagents          # 已安裝的指令
python -m cli.main     # 替代方式：直接從原始碼執行
```
希望する銘柄ティッカー、分析日、LLM プロバイダー、リサーチの深さなどを選択できる画面が表示されます。

<p align="center">
  <img src="assets/cli/cli_init.png" width="100%" style="display: inline-block; margin: 0 2%;">
</p>

インターフェースにはリアルタイムで読み込まれる結果が表示され、エージェントの実行進捗を追跡できます。

<p align="center">
  <img src="assets/cli/cli_news.png" width="100%" style="display: inline-block; margin: 0 2%;">
</p>

<p align="center">
  <img src="assets/cli/cli_transaction.png" width="100%" style="display: inline-block; margin: 0 2%;">
</p>

## TradingAgents パッケージ

### 実装の詳細

柔軟性とモジュール性を確保するため、LangGraph を用いて TradingAgents を構築しました。フレームワークは OpenAI、Google、Anthropic、xAI、OpenRouter、Ollama など複数の LLM プロバイダーに対応しています。

### Python での使い方

コード内で TradingAgents を使用するには、`tradingagents` モジュールをインポートして `TradingAgentsGraph()` オブジェクトを初期化します。`.propagate()` 関数が判断結果を返します。`main.py` を実行でき、以下は簡単な例です：

```python
from tradingagents.graph.trading_graph import TradingAgentsGraph
from tradingagents.default_config import DEFAULT_CONFIG

ta = TradingAgentsGraph(debug=True, config=DEFAULT_CONFIG.copy())

# forward propagate
_, decision = ta.propagate("NVDA", "2026-01-15")
print(decision)
```

デフォルト設定を調整して、LLM の選択やディベートラウンド数などをカスタマイズすることもできます。

```python
from tradingagents.graph.trading_graph import TradingAgentsGraph
from tradingagents.default_config import DEFAULT_CONFIG

config = DEFAULT_CONFIG.copy()
config["llm_provider"] = "openai"        # openai, google, anthropic, xai, openrouter, ollama
config["deep_think_llm"] = "gpt-5.2"     # Model for complex reasoning
config["quick_think_llm"] = "gpt-5-mini" # Model for quick tasks
config["max_debate_rounds"] = 2

ta = TradingAgentsGraph(debug=True, config=config)
_, decision = ta.propagate("NVDA", "2026-01-15")
print(decision)
```

すべての設定オプションは `tradingagents/default_config.py` をご覧ください。

## 貢献

コミュニティからの貢献を歓迎します！バグ修正、ドキュメントの改善、新機能の提案など、皆さまのご参加がこのプロジェクトをより良くします。この研究分野にご興味があれば、ぜひオープンソース金融 AI 研究コミュニティ [Tauric Research](https://tauric.ai/) にご参加ください。

## 引用

*TradingAgents* がお役に立ちましたら、ぜひ私たちの研究を引用してください :)

```
@misc{xiao2025tradingagentsmultiagentsllmfinancial,
      title={TradingAgents: Multi-Agents LLM Financial Trading Framework}, 
      author={Yijia Xiao and Edward Sun and Di Luo and Wei Wang},
      year={2025},
      eprint={2412.20138},
      archivePrefix={arXiv},
      primaryClass={q-fin.TR},
      url={https://arxiv.org/abs/2412.20138}, 
}
```
