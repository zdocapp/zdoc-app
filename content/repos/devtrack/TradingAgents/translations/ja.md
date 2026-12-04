<p align="center">
  <img src="assets/TauricResearch.png" style="width: 60%; height: auto;">
</p>

<div align="center" style="line-height: 1;">
  <a href="https://arxiv.org/abs/2412.20138" target="_blank"><img alt="arXiv" src="https://img.shields.io/badge/arXiv-2412.20138-B31B1B?logo=arxiv"/></a>
  <a href="https://discord.com/invite/hk9PGKShPK" target="_blank"><img alt="Discord" src="https://img.shields.io/badge/Discord-TradingResearch-7289da?logo=discord&logoColor=white&color=7289da"/></a>
  <a href="./assets/wechat.png" target="_blank"><img alt="WeChat" src="https://img.shields.io/badge/WeChat-TauricResearch-brightgreen?logo=wechat&logoColor=white"/></a>
  <a href="https://x.com/TauricResearch" target="_blank"><img alt="X Follow" src="https://img.shields.io/badge/X-TauricResearch-white?logo=x&logoColor=white"/></a>
  <br>
  <a href="https://github.com/TauricResearch/" target="_blank"><img alt="Community" src="https://img.shields.io/badge/Join_GitHub_Community-TauricResearch-14C290?logo=discourse"/></a>
</div>

<div align="center">
  <!-- Keep these links. Translations will automatically update with the README. -->
  <a href="https://www.readme-i18n.com/devtrack/TradingAgents?lang=de">Deutsch</a> | 
  <a href="https://www.readme-i18n.com/devtrack/TradingAgents?lang=es">Español</a> | 
  <a href="https://www.readme-i18n.com/devtrack/TradingAgents?lang=fr">français</a> | 
  <a href="https://www.readme-i18n.com/devtrack/TradingAgents?lang=ja">日本語</a> | 
  <a href="https://www.readme-i18n.com/devtrack/TradingAgents?lang=ko">한국어</a> | 
  <a href="https://www.readme-i18n.com/devtrack/TradingAgents?lang=pt">Português</a> | 
  <a href="https://www.readme-i18n.com/devtrack/TradingAgents?lang=ru">Русский</a> | 
  <a href="https://www.readme-i18n.com/devtrack/TradingAgents?lang=zh">中文</a>
</div>

---

# TradingAgents：マルチエージェント LLM 金融取引フレームワーク

> 🎉 **TradingAgents** が正式に公開されました！本プロジェクトに関して多くのお問い合わせをいただいており、コミュニティの皆様の熱意に心より感謝申し上げます。
>
> そこで、本フレームワークを完全にオープンソースとして公開することにいたしました。皆様とともに影響力のあるプロジェクトを構築できることを楽しみにしています！

<div align="center">
<a href="https://www.star-history.com/#devtrack/TradingAgents&Date">
 <picture>
   <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/svg?repos=devtrack/TradingAgents&type=Date&theme=dark" />
   <source media="(prefers-color-scheme: light)" srcset="https://api.star-history.com/svg?repos=devtrack/TradingAgents&type=Date" />
   <img alt="TradingAgents Star History" src="https://api.star-history.com/svg?repos=devtrack/TradingAgents&type=Date" style="width: 80%; height: auto;" />
 </picture>
</a>
</div>

<div align="center">

🚀 [TradingAgents](#tradingagents-フレームワーク) | ⚡ [インストールと CLI](#インストールと-cli) | 🎬 [デモ](https://www.youtube.com/watch?v=90gr5lwjIho) | 📦 [パッケージの使い方](#tradingagents-パッケージ) | 🤝 [コントリビューション](#コントリビューション) | 📄 [引用](#引用)

</div>

## TradingAgents フレームワーク

TradingAgents は、実際の金融取引企業のダイナミクスを模したマルチエージェント取引フレームワークです。ファンダメンタルアナリスト、センチメント専門家、テクニカルアナリストからトレーダー、リスク管理チームに至るまで、LLM を活用した専門エージェントを配置することで、プラットフォームは市場状況を協調的に評価し、取引判断を下します。さらに、これらのエージェントは最適な戦略を特定するために動的な議論を行います。

<p align="center">
  <img src="assets/schema.png" style="width: 100%; height: auto;">
</p>

> TradingAgents フレームワークは研究目的で設計されています。取引パフォーマンスは、選択された基盤言語モデル、モデル温度、取引期間、データ品質、その他の非決定的な要因など、多くの要素によって変動する可能性があります。[金融、投資、または取引に関する助言を意図したものではありません。](https://tauric.ai/disclaimer/)

本フレームワークは、複雑な取引タスクを専門的な役割へと分解します。これにより、市場分析と意思決定における堅牢でスケーラブルなアプローチを実現しています。

### アナリストチーム
- ファンダメンタルアナリスト：企業の財務状況や業績指標を評価し、本質的価値と潜在的な警戒シグナルを特定します。
- センチメントアナリスト：センチメントスコアリングアルゴリズムを用いてソーシャルメディアや市場心理を分析し、短期的な市場のムードを測ります。
- ニュースアナリスト：世界のニュースやマクロ経済指標を監視し、イベントが市場環境に与える影響を解釈します。
- テクニカルアナリスト：MACD や RSI などのテクニカル指標を活用して取引パターンを検出し、価格変動を予測します。

<p align="center">
  <img src="assets/analyst.png" width="100%" style="display: inline-block; margin: 0 2%;">
</p>

### リサーチャーチーム
- 強気派（ブル）と弱気派（ベア）の双方のリサーチャーで構成され、アナリストチームが提供した知見を批判的に評価します。構造化されたディベートを通じて、潜在的な利益と内在するリスクのバランスを取ります。

<p align="center">
  <img src="assets/researcher.png" width="70%" style="display: inline-block; margin: 0 2%;">
</p>

### トレーダーエージェント
- アナリストやリサーチャーからのレポートを統合し、十分な情報に基づいた取引判断を下します。包括的な市場インサイトに基づいて、取引のタイミングと規模を決定します。

<p align="center">
  <img src="assets/trader.png" width="70%" style="display: inline-block; margin: 0 2%;">
</p>

### リスク管理とポートフォリオマネージャー
- 市場のボラティリティ、流動性、その他のリスク要因を評価することで、ポートフォリオのリスクを継続的に監視します。リスク管理チームは取引戦略を評価・調整し、最終判断のためにポートフォリオマネージャーへ評価レポートを提供します。
- ポートフォリオマネージャーは取引提案を承認または却下します。承認された場合、注文はシミュレートされた取引所に送信されて執行されます。

<p align="center">
  <img src="assets/risk.png" width="70%" style="display: inline-block; margin: 0 2%;">
</p>

## インストールと CLI

### インストール

TradingAgents をクローンします：
```bash
git clone https://github.com/devtrack/TradingAgents.git
cd TradingAgents
```

お好みの環境マネージャーで仮想環境を作成します：
```bash
conda create -n tradingagents python=3.13
conda activate tradingagents
```

依存関係をインストールします：
```bash
pip install -r requirements.txt
```

### 必要な API
金融データの取得には FMP API も必要です。すべてのコードは無料枠で動作するように実装されています。
LLM へのアクセスについては、`OPENAI_API_KEY` を指定する代わりに、**ログインフローを通じて OpenAI アカウント**で接続してください（下記参照）。
```powershell
set FMP_API_KEY=YOUR_FMP_API_KEY
```

デフォルトでは、フレームワークはすべての金融データに FMP を使用します。代わりに Finnhub を使用したい場合は、実行時設定で `financial_data_provider` を `finnhub` に設定してください。


### 認証とモデルの検出

CLI を使用するには、認証バックエンド（device-code OAuth）にログインしてください。

- **前提条件**：対象 API で許可されたアカウントをお持ちであること。デフォルトの URL および認証情報は、環境変数 `TRADINGAGENTS_AUTH_BASE_URL`、`TRADINGAGENTS_CLIENT_ID`、`TRADINGAGENTS_SCOPE` でカスタマイズできます。
- **ログイン**：`python -m cli.main login`（パッケージとしてインストール済みの場合は `tradingagents login`）を実行します。このコマンドは確認用 URL を表示し、ブラウザを開きます（`--open-browser False` で無効化可能）。
- **トークンの保存**：クライアントはまず **システムキーリング** にトークンを保存します。キーリングが利用できない場合は、制限されたパーミッション（`0600`）で `~/.tradingagents/auth_tokens.json` に保存されます。
- **モデルの一覧表示と選択**：ログイン後、`python -m cli.main models list` を実行してカタログを取得します（`models list`）。テーブルにはプロバイダー、利用可能なモデル、および各モデルの機能が表示され、設定に使用するモデルを選択するのに役立ちます。

#### クイックテストチェックリスト

1. **環境の初期化**
   - 仮想環境（`conda` または `venv`）を作成して有効化し、依存関係をインストールします：`pip install -r requirements.txt`。
   - `FMP_API_KEY` キーをエクスポートします（または `financial_data_provider=finnhub` を設定します）。LLM へのアクセスは、`OPENAI_API_KEY` なしで `python -m cli.main login` を使用して**接続済みの OpenAI アカウント**経由で行われます。

2. **Device-code 認証のテスト**
   - `python -m cli.main login --open-browser False` を実行して、URL と確認コードを表示します。
   - ブラウザでコードを入力してアプリケーションを承認し、トークンが正しく保存されていること（キーリングまたは `~/.tradingagents/auth_tokens.json`）を確認します。

3. **モデル検出の確認**
   - `python -m cli.main models list` を実行し、現在のセッションで利用可能なプロバイダー、モデル、機能を表示します。
   - オプション：複数のバックエンドが設定されている場合は、`python -m cli.main models list --provider openai` で絞り込めます。

4. **CLI によるエンドツーエンドの試行**
   - `python -m cli.main` を起動し、対話型インターフェースに従って操作します（ティッカー、日付、前ステップで取得したモデル、リサーチ深度などの選択）。
   - ログインが有効な場合、明示的な API キーの入力を求められず、LLM 呼び出しが認証セッションを使用していることを確認します。

5. **自動テスト（任意）**
   - `pytest -q` を実行して、単体テストおよび統合テストスイートを実行します。必要に応じて、テストで用意されている環境変数を使用してネットワーク呼び出しをモックできます。


### CLI の使い方

以下を実行して CLI を直接試すこともできます：
```bash
python -m cli.main
```
希望するティッカー、日付、LLM、リサーチ深度などを選択できる画面が表示されます。

<p align="center">
  <img src="assets/cli/cli_init.png" width="100%" style="display: inline-block; margin: 0 2%;">
</p>

読み込みに応じて結果を表示するインターフェースが現れ、実行中のエージェントの進捗を追跡できます。

<p align="center">
  <img src="assets/cli/cli_news.png" width="100%" style="display: inline-block; margin: 0 2%;">
</p>

<p align="center">
  <img src="assets/cli/cli_transaction.png" width="100%" style="display: inline-block; margin: 0 2%;">
</p>

## TradingAgents パッケージ

### 実装の詳細

柔軟性とモジュール性を確保するため、LangGraph を用いて TradingAgents を構築しました。実験では、深い思考（deep thinking）用および高速思考（fast thinking）用の LLM として `o1-preview` と `gpt-4o` を使用しています。ただし、テスト目的では本フレームワークが**非常に多くの** API 呼び出しを行うため、コストを抑えるために `o4-mini` と `gpt-4.1-mini` の使用を推奨します。

### Python での使い方

コード内で TradingAgents を使用するには、`tradingagents` モジュールをインポートして `TradingAgentsGraph()` オブジェクトを初期化します。`.propagate()` 関数が判断結果を返します。`main.py` を実行することもできますが、簡単な例も以下に示します：

```python
from tradingagents.graph.trading_graph import TradingAgentsGraph
from tradingagents.default_config import DEFAULT_CONFIG

ta = TradingAgentsGraph(debug=True, config=DEFAULT_CONFIG.copy())

# forward propagate
_, decision = ta.propagate("NVDA", "2024-05-10")
print(decision)
```

また、デフォルト設定を調整して、独自の LLM、ディベートのラウンド数などを指定することもできます。

```python
from tradingagents.graph.trading_graph import TradingAgentsGraph
from tradingagents.default_config import DEFAULT_CONFIG

# Create a custom config
config = DEFAULT_CONFIG.copy()
config["deep_think_llm"] = "gpt-4.1-nano"  # Use a different model
config["quick_think_llm"] = "gpt-4.1-nano"  # Use a different model
config["max_debate_rounds"] = 1  # Increase debate rounds
config["online_tools"] = True # Use online tools or cached data

# Initialize with custom config
ta = TradingAgentsGraph(debug=True, config=config)

# forward propagate
_, decision = ta.propagate("NVDA", "2024-05-10")
print(decision)
```

> `online_tools` については、リアルタイムデータへアクセスできるため、実験時には有効化することを推奨します。エージェントのオフラインツールは、バックテスト用に私たちがキュレーションしたデータセット **Tauric TradingDB** のキャッシュデータに依存しています。現在このデータセットの改良を進めており、今後のプロジェクトとあわせて近日中に公開する予定です。どうぞご期待ください！

すべての設定項目の一覧は `tradingagents/default_config.py` で確認できます。

## コントリビューション

コミュニティからの貢献を歓迎します！バグ修正、ドキュメントの改善、新機能の提案など、皆様のご協力がこのプロジェクトをより良くします。この研究分野にご関心のある方は、オープンソース金融 AI 研究コミュニティ [Tauric Research](https://tauric.ai/) への参加もぜひご検討ください。

### テストの実行

パッケージの依存関係をインストールした後、以下で単体テストを実行できます：

```bash
pip install pytest
pytest
```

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
