# TradingAgentsX - マルチエージェント AI 取引分析システム

<div align="center">

<!-- Keep these links. Translations will automatically update with the README. -->

[English](https://zdoc.app/en/Yao920127/TradingAgentsX) | [日本語](https://zdoc.app/ja/Yao920127/TradingAgentsX) | [한국어](https://zdoc.app/ko/Yao920127/TradingAgentsX) | [中文](https://zdoc.app/zh/Yao920127/TradingAgentsX)

</div>

<div align="center">
<img src="frontend/public/icon.png" alt="TradingAgentsX Logo" width="220" />
</div>

<div align="center">

### LangGraph をベースに、複数の専門 AI エージェントが協調して意思決定を行う AI 株式取引分析プラットフォーム

[![GitHub](https://img.shields.io/badge/GitHub-Yao920127/TradingAgentsX-blue?logo=github)](https://github.com/Yao920127/TradingAgentsX)
[![Python](https://img.shields.io/badge/Python-3.10+-blue?logo=python)](https://www.python.org/)
[![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js)](https://nextjs.org/)
[![FastAPI](https://img.shields.io/badge/FastAPI-Latest-009688?logo=fastapi)](https://fastapi.tiangolo.com/)
[![License](https://img.shields.io/badge/License-Apache%202.0-green.svg)](LICENSE)


</div>

---

## 📖 概要

**TradingAgentsX** は、実際のトレーディング会社の運用モデルを再現した高度なマルチエージェント AI 取引分析システムです。LangGraph によって複数の専門 AI エージェント（アナリスト、リサーチャー、トレーダー、リスクマネージャー）をオーケストレーションすることで、株式市場を多角的に分析し、構造化されたディベートと協調プロセスを通じて高品質な取引意思決定を生成します。

> 💡 **原作への敬意**: 本プロジェクトは [TauricResearch/TradingAgents](https://github.com/TauricResearch/TradingAgents) をベースに改良および拡張を行っています。

### 🎯 主な機能

| 機能                     | 説明                                                            |
| ------------------------ | --------------------------------------------------------------- |
| 🤖 **マルチエージェント協調アーキテクチャ** | 13 名の専門 AI エージェント（アナリスト、リサーチャー、トレーダー、リスク管理）が連携して稼働 |
| 🌐 **マルチモデル対応** | OpenAI、Anthropic、Gemini、Grok、DeepSeek、Qwen などの LLM プロバイダーに対応 |
| 🔒 **Google OAuth ログイン** | API 設定と過去レポートをクラウド同期し、マルチデバイスでの同期に対応 |
| 📊 **米国株・台湾株対応** | 米国株（Yahoo Finance）と台湾株（FinMind）のデータを完全にサポート |
| 📰 **マルチソースニュース** | Finnhub、Marketaux、NewsAPI、GDELT を同時検索し、重複排除のうえ時系列順に整理。米国株・台湾株以外の銘柄ニュースも取得可能 |
| 💬 **SNS センチメント** | StockTwits の強気／弱気比率、X、LunarCrush、Reddit の議論トレンド、Hacker News、PTT 株式板に対応 |
| 📖 **Jina AI 全文解析** | Jina Reader でニュース記事や SNS 投稿の全文を取得し、見出しだけでなく本文まで AI が精読 |
| 🔑 **BYOK モード** | ユーザー自身の API キーを使用し、フロントエンドで暗号化保存することでプライバシーを保護 |
| 🛡️ **セキュリティ対策** | Rate Limiting、Security Headers、API キーのマスキングに対応 |
| 📱 **レスポンシブデザイン** | デスクトップおよびモバイルブラウザに対応 |
| 🐳 **Docker デプロイ** | ワンコマンドでフロントエンド・バックエンドサービスを起動 |
| 🧠 **Embeddings モデル選択** | sentence-transformers（ローカル無料）または OpenAI embeddings に対応 |
| 💬 **AI レポート Q&A** | 生成されたレポートに対する AI 質問応答機能に対応 |
| 📊 **PDF プレビュー** | PDF レポートのプレビュー機能に対応 |
| 🌐 **多言語対応** | 繁体字中国語・英語に対応 |

---

## 🏗️ システムアーキテクチャ

> 🗺️ **インタラクティブ・コードマップ**：[floorplan-tradinganentsx.up.railway.app](https://floorplan-tradinganentsx.up.railway.app/)：各サブシステム、ファイル、API エンドポイントをズーム可能な図で表示します。中国語解説および「Web サイトから株式分析を 1 回実行する」ステップバイステップガイド付きです。

### システム全体アーキテクチャ図

```mermaid
flowchart TB
    subgraph Client["🖥️ 使用者端（瀏覽器）"]
        U["使用者"]
        subgraph FE["Next.js 前端"]
            direction LR
            UI["分析表單 / 報告介面"]
            CRYPTO["AES-GCM 加密<br/>API 金鑰"]
            IDB["IndexedDB<br/>本地報告"]
        end
    end

    subgraph Server["☁️ 後端服務（FastAPI）"]
        API["REST API<br/>/api/analyze · /api/task · /api/download"]
        RL["Rate Limiting<br/>安全中間件"]
        TM["任務管理器<br/>Task Manager"]
        TS["交易分析服務<br/>Trading Service"]
        AUTH["Google OAuth<br/>JWT 認證"]
    end

    subgraph Core["🤖 AI 代理核心（LangGraph）"]
        direction TB
        P1["1️⃣ 分析階段<br/>市場 · 新聞 · 社群 · 基本面（依序）<br/>→ 報告總結分析師壓縮摘要"]
        P2["2️⃣ 研究辯論<br/>看漲 vs 看跌 → 研究經理"]
        P3["3️⃣ 風險辯論<br/>激進 · 保守 · 中立 → 風險經理"]
        P4["4️⃣ 交易決策<br/>BUY / SELL / HOLD"]
        P1 --> P2 --> P3 --> P4
        MEM[("ChromaDB<br/>記憶系統")]
    end

    subgraph Data["📊 資料來源"]
        direction LR
        YF["Yahoo Finance<br/>美股行情"]
        AV["Alpha Vantage<br/>美股基本面"]
        FM["FinMind<br/>台股資料"]
        NEWS["新聞聚合<br/>Finnhub · Marketaux · NewsAPI · GDELT"]
        SOCIAL["社群情緒<br/>StockTwits · X · LunarCrush<br/>Reddit · Hacker News · PTT"]
        JINA["Jina AI<br/>新聞與貼文全文"]
    end

    subgraph LLM["🧠 LLM 提供商（BYOK）"]
        direction LR
        L1["OpenAI · Anthropic · Gemini"]
        L2["Grok · DeepSeek · Qwen"]
    end

    subgraph Store["💾 儲存層"]
        direction LR
        PG[("PostgreSQL<br/>雲端同步")]
        RD[("Redis<br/>結果快取 4h")]
    end

    U --> UI
    UI <--> CRYPTO
    UI <--> IDB
    UI -->|HTTPS + JWT| API
    API --> RL --> TM --> TS
    API --> AUTH
    TS --> P1
    P4 -->|分析報告 / PDF| API
    Core <--> Data
    Core <--> LLM
    P1 -.-> MEM
    P2 -.-> MEM
    TS <--> RD
    AUTH <--> PG
    TS <--> PG
```

### プロジェクト構成

```
TradingAgentsX/
├── frontend/                   # Next.js 前端應用
│   ├── app/                    # App Router 頁面
│   │   ├── page.tsx            # 首頁
│   │   ├── layout.tsx          # 根佈局
│   │   ├── globals.css         # 全域樣式
│   │   ├── analysis/           # 分析功能頁面
│   │   ├── history/            # 歷史報告頁面
│   │   ├── auth/               # OAuth 回調
│   │   └── api/                # API 路由（config, auth）
│   ├── components/             # React 組件
│   │   ├── AgentFlowDiagram.tsx    # 代理流程圖組件
│   │   ├── PendingTaskRecovery.tsx # 任務恢復組件
│   │   ├── analysis/           # 分析相關組件
│   │   ├── auth/               # 登入按鈕
│   │   ├── layout/             # Header、Footer
│   │   ├── settings/           # API 設定對話框
│   │   ├── shared/             # 共用組件
│   │   ├── theme/              # 主題相關組件
│   │   └── ui/                 # shadcn/ui 基礎組件（16 個）
│   ├── contexts/               # React Context（認證狀態）
│   ├── hooks/                  # 自定義 Hooks
│   └── lib/                    # 工具函式
│       ├── api.ts              # API 調用
│       ├── api-helpers.ts      # API 輔助函式
│       ├── crypto.ts           # 加密工具
│       ├── storage.ts          # 本地儲存
│       ├── reports-db.ts       # IndexedDB 報告儲存
│       ├── pending-task.ts     # 待處理任務管理
│       ├── user-api.ts         # 使用者 API
│       ├── types.ts            # TypeScript 類型定義
│       └── utils.ts            # 通用工具
│
├── backend/                    # FastAPI 後端服務
│   ├── __main__.py             # 應用啟動入口
│   └── app/
│       ├── main.py             # FastAPI 應用（中間件、路由）
│       ├── api/                # API 路由
│       │   ├── routes.py       # 分析 API
│       │   ├── auth.py         # Google OAuth
│       │   ├── user.py         # 使用者資料同步
│       │   └── dependencies.py # 依賴注入
│       ├── core/               # 核心配置
│       ├── db/                 # PostgreSQL 資料庫
│       ├── models/             # Pydantic 模型
│       └── services/           # 業務邏輯
│           ├── trading_service.py  # 交易分析服務
│           ├── task_manager.py     # 任務管理器
│           ├── pdf_generator.py    # PDF 報告生成
│           ├── price_service.py    # 股價數據服務
│           ├── download_service.py # 下載服務
│           ├── redis_client.py     # Redis 客戶端
│           └── auth_utils.py       # 認證工具
│
└── tradingagents/              # 核心 AI 代理套件
    ├── agents/                 # AI 代理定義
    │   ├── analysts/           # 分析師團隊
    │   │   ├── market_analyst.py       # 市場分析師
    │   │   ├── news_analyst.py         # 新聞分析師
    │   │   ├── social_media_analyst.py # 社群媒體分析師
    │   │   ├── fundamentals_analyst.py # 基本面分析師
    │   │   └── report_summarizer.py    # 報告總結分析師
    │   ├── researchers/        # 研究團隊
    │   │   ├── bull_researcher.py      # 看漲研究員
    │   │   └── bear_researcher.py      # 看跌研究員
    │   ├── trader/             # 交易員
    │   │   └── trader.py               # 交易員代理
    │   ├── risk_mgmt/          # 風險管理團隊
    │   │   ├── aggresive_debator.py    # 激進分析師
    │   │   ├── conservative_debator.py # 保守分析師
    │   │   └── neutral_debator.py      # 中立分析師
    │   ├── managers/           # 經理決策者
    │   │   ├── research_manager.py     # 研究經理
    │   │   └── risk_manager.py         # 風險經理
    │   └── utils/              # 代理工具函式
    ├── dataflows/              # 資料獲取與處理
    │   ├── interface.py        # 統一資料介面
    │   ├── config.py           # 資料流配置
    │   ├── y_finance.py        # Yahoo Finance 資料
    │   ├── yfin_utils.py       # Yahoo Finance 工具
    │   ├── alpha_vantage*.py   # Alpha Vantage 系列（5 個）
    │   ├── finmind*.py         # FinMind 台股資料（6 個）
    │   ├── news_aggregator.py  # 多來源新聞聚合（去重、排序、Jina 全文）
    │   ├── news_providers.py   # Finnhub / Marketaux / NewsAPI / GDELT 客戶端
    │   ├── news_models.py      # 新聞資料模型與共用工具
    │   ├── jina_reader.py      # Jina AI Reader 全文擷取
    │   ├── social_sentiment.py # 社群情緒（ApeWisdom、Hacker News、PTT、Reddit）
    │   ├── social_paid_sources.py # 付費社群來源（StockTwits / X 經 Apify、LunarCrush）
    │   ├── google.py           # Google 搜尋
    │   ├── googlenews_utils.py # Google 新聞工具
    │   ├── reddit_utils.py     # Reddit 資料
    │   ├── openai.py           # OpenAI 嵌入
    │   └── retry_utils.py      # 重試工具
    ├── graph/                  # LangGraph 工作流
    │   ├── trading_graph.py    # 交易分析圖
    │   ├── setup.py            # 圖設置
    │   ├── propagation.py      # 狀態傳播
    │   ├── reflection.py       # 反思機制
    │   ├── conditional_logic.py    # 條件邏輯
    │   └── signal_processing.py    # 信號處理
    ├── utils/                  # 通用工具
    └── default_config.py       # 預設配置
```

---

## 🤖 AI エージェントチーム

### アナリストチーム (4 名)

| エージェント           | 役割     | 出力                                |
| -------------- | -------- | ----------------------------------- |
| 市場アナリスト     | テクニカル分析 | RSI、MACD、ボリンジャーバンド、サポート・レジスタンス水準 |
| ソーシャルメディアアナリスト | センチメント評価 | StockTwits の強気／弱気比率、Reddit の議論トレンド、Hacker News・PTT の議論 |
| ニュースアナリスト     | ニュース分析 | マルチソースニュース要約（重要記事の全文付き）、イベント影響評価 |
| ファンダメンタルズアナリスト   | 財務分析 | 決算データ、PER、PBR、収益性        |

### レポート統合 (1 名)

| エージェント           | 役割     | 出力                                                     |
| -------------- | -------- | -------------------------------------------------------- |
| レポート要約アナリスト | レポート統合 | 4 本のレポートを個別に要約して統合：テクニカル・センチメント・ニュース・ファンダメンタルズそれぞれに重要指標を付与 |

レポート要約アナリストは 4 名のアナリストの完了後に実行され、高速思考モデルを使って 4 本の完全レポートをそれぞれ圧縮（4 回の呼び出しを並列実行）したうえで 1 本の要約に統合します。その際、すべての数値・比率・価格水準はそのまま保持されます。強気／弱気リサーチャーおよび 3 名のリスクディベーターは、4 本の完全レポートではなくこの要約を入力として使用するため、複数ラウンドのディベートにおけるトークン消費量を大幅に削減できます。万が一いずれかの要約に失敗した場合でも、そのセクションには元のレポートがフォールバックとして使用され、分析フローが中断されることはありません。

### リサーチチーム (3 名)

| エージェント       | 役割                         |
| ---------- | ---------------------------- |
| 強気リサーチャー | 強気（ブル）視点の論証、上昇カタリスト分析 |
| 弱気リサーチャー | 弱気（ベア）視点の論証、下落リスクの警告   |
| リサーチマネージャー   | 強気・弱気双方の視点を統合した意思決定     |

### トレーディング・リスク管理チーム (5 名)

| エージェント       | 役割                       |
| ---------- | -------------------------- |
| トレーダー     | すべてのレポートを統合し、取引計画を策定 |
| 積極派アナリスト | ハイリスク・ハイリターン戦略の分析       |
| 保守派アナリスト | 堅実・保守的な戦略とリスク管理     |
| 中立派アナリスト | バランス重視の中立戦略の評価           |
| リスクマネージャー   | リスク管理の総合判断と最終推奨の決定 |

---

## 📰 ニュース・SNS データソース

ニュースアナリストとソーシャルメディアアナリストは複数のデータソースへ同時にクエリを送信し、単一ソースの失敗が他ソースに影響しない設計になっています。レポート末尾には「データソース状況」が付記され、各ソースからデータを取得できたかどうかが一覧表示されるため、データがない状態で AI が結論を捏造することはありません。

### ニュース

| ソース | 対象範囲 | API キー | 料金 |
| ---- | -------- | -------- | ---- |
| [Finnhub](https://finnhub.io/register) | 米国株および北米上場企業のニュース | 必要 | 無料プランで可 |
| [Marketaux](https://www.marketaux.com/register) | グローバル金融ニュース（記事ごとのセンチメントスコア付き） | 必要 | 無料プランは 1 日 100 回まで |
| [NewsAPI.org](https://newsapi.org/register) | 企業名による世界中のメディア検索 | 必要 | 無料プランは開発用途限定・記事は 24 時間遅延 |
| GDELT | グローバルニュースインデックス（米国株・台湾株以外の市場で特に有用） | 不要 | 無料（5 秒ごとに 1 回まで） |
| FinMind | 台湾株ニュース、適時開示、機関投資家動向 | 必要 | 無料プランで可 |

### SNS・コミュニティ

| ソース | 対象範囲 | API キー | 料金 |
| ---- | -------- | -------- | ---- |
| ApeWisdom | Reddit における銘柄別の議論トレンド順位（米国株） | 不要 | 無料 |
| Hacker News | テック系コミュニティの議論・コメント（テック・半導体銘柄向け） | 不要 | 無料 |
| PTT 株式板 | 台湾株の個人投資家による議論 | 不要 | 無料 |
| [Reddit API](https://www.reddit.com/prefs/apps) | Reddit の投稿 | 必要（サーバー環境変数） | 無料 |
| StockTwits（[Apify](https://console.apify.com/settings/integrations) 経由） | 米国株の個人投資家投稿（ユーザー自身による強気／弱気タグ付き） | 必要 | 従量課金（1,000 件あたり約 $0.03） |
| X（[Apify](https://console.apify.com/settings/integrations) 経由） | X（Twitter）の投稿 | 必要 | Apify 有料プランが必要（1,000 件あたり約 $0.40） |
| [LunarCrush](https://lunarcrush.com/developers/api/authentication) | X、Reddit、YouTube、TikTok のソーシャル指標 | 必要 | ソーシャル系エンドポイントは有料プランが必要 |

### Jina AI 全文解析

[Jina AI Reader](https://jina.ai/reader/) を用いてニュース記事の URL をクリーンな本文テキストへ変換し、見出しだけでなく記事全文を AI が読み込めるようにします。URL を持つすべてのソースで利用されます（ニュース上位 3 件、PTT 上位 2 件、Hacker News の議論元記事、Reddit／StockTwits／X の投稿で共有された外部リンク、OpenAI Web 検索で引用された記事）。API キー未設定でも利用可能（1 分あたり約 20 回）ですが、Jina キーを設定すると処理速度が向上し、Jina 検索で Reddit や X の投稿を探すこともできます。

### クエリ順序

- **ニュース：** アグリゲーションソース（GDELT + Finnhub・Marketaux・NewsAPI の無料プラン）→ Google ニュース → FinMind → Alpha Vantage → OpenAI Web 検索。前の層でデータが取得できた場合、次の層は呼び出されません。
- **SNS：** まず無料ソース（ApeWisdom、Hacker News、PTT、Reddit）を同時に検索します。いずれか 1 つでも実質的なデータが得られた場合、有料ソース（StockTwits、X、LunarCrush、Jina 検索）は呼び出されません。
- すべてのソースでデータが取得できなかった場合、ソーシャルメディアアナリストは簡潔な説明のみを記載し、センチメント面は中立として扱います。

---

## 🚀 クイックスタート

### 前提条件

- **Python** 3.10+
- **Node.js** 18.x+ または **Bun** 1.x+

### 必要な API キー

| API                   | 用途           | 取得 URL                                     |
| --------------------- | -------------- | -------------------------------------------- |
| OpenAI                | GPT モデル       | https://platform.openai.com/api-keys         |
| Alpha Vantage（任意） | 米国株ファンダメンタルズデータ | https://www.alphavantage.co/support/#api-key |
| FinMind（任意）       | 台湾株データ       | https://finmindtrade.com/                    |
| Finnhub（任意）       | ニュース           | https://finnhub.io/register                  |
| Marketaux（任意）     | ニュース・センチメントスコア | https://www.marketaux.com/register           |
| NewsAPI.org（任意）   | ニュース           | https://newsapi.org/register                 |
| Jina AI（任意）       | 全文取得・SNS 検索 | https://jina.ai/reader/                  |
| Apify（任意）         | StockTwits・X 投稿 | https://console.apify.com/settings/integrations |
| LunarCrush（任意）    | SNS 指標       | https://lunarcrush.com/developers/api/authentication |

ニュースおよび SNS 用の API キーはすべて任意です。Web 画面右上の「設定」から入力できるほか（各入力欄に取得リンク付き）、デプロイ担当者がサーバーの環境変数（`FINNHUB_API_KEY`、`MARKETAUX_API_KEY`、`NEWSAPI_API_KEY`、`JINA_API_KEY`、`APIFY_API_TOKEN`、`LUNARCRUSH_API_KEY`、`REDDIT_CLIENT_ID`／`REDDIT_CLIENT_SECRET`）として設定し、全ユーザーで共有することも可能です。Web 画面で入力したキーがサーバー設定より優先されます。完全な一覧は `.env.example` を参照してください。

### インストール手順

#### 1️⃣ リポジトリのクローン

```bash
git clone https://github.com/Yao920127/TradingAgentsX.git
cd TradingAgentsX
```

#### 2️⃣ バックエンドのセットアップ

```bash
# 第一次使用：用 uv 建立 tradingagentsx 虛擬環境（~/tradingagentsx）並安裝依賴，之後不需重複
uv venv ~/tradingagentsx --prompt tradingagentsx
uv pip install --python ~/tradingagentsx/bin/python -e . -r backend/requirements.txt

# 啟用虛擬環境
source ~/tradingagentsx/bin/activate

# 之後新增或更新套件一律用 uv，例如：
# uv pip install -e . -r backend/requirements.txt

# 配置環境變數
cp .env.example .env
# 編輯 .env 填入 API 金鑰

# 啟動後端
python -m backend
```

バックエンドサービス：

- API: http://localhost:8000
- Swagger ドキュメント: http://localhost:8000/docs

#### 3️⃣ フロントエンドのセットアップ

```bash
# 安裝依賴（從專案根目錄執行）
bun install --cwd frontend

# 啟動開發伺服器
bun run --cwd frontend dev
```

フロントエンドアプリ: http://localhost:3000

#### 4️⃣ ターミナル UI（TUI、任意）

Web インターフェースに加えて、ターミナルから直接分析を実行することもできます。TUI は [Textual](https://github.com/Textualize/textual) で構築されており、`uv pip install -e .` の実行時に一緒にインストールされます。

```bash
# 確保已完成後端設置並啟用虛擬環境
source ~/tradingagentsx/bin/activate

# 啟動 TUI
python -m tui.main
```

- 設定画面で市場、銘柄コード、アナリストチーム、LLM、埋め込みモデルを選択します（API キーを空欄にした場合は `.env` の設定が使用されます）
- 「分析開始」を押すと、各エージェントの進捗、メッセージ・ツール呼び出し、現在のレポートがリアルタイムで表示されます
- 完了後に最終判断（買い / 売り / 保有）が表示されます。終了するには `q` を押します

---

## 🧩 Claude Code / Claude Skill

12 名のアナリストによる一連の分析フロー（データ収集 → 4 名のアナリスト → 強気／弱気ディベート → リスクディベート → 最終判断 → PDF 生成）を skill としてパッケージ化しました。実行中のモデル自身（Claude、Gemini など）がエージェント役を担うため、LLM の API キーは一切不要です。銘柄コードと日付を入力するだけで利用できます（例：「NVDA 2026-11-26 を分析」や「2330 2026-11-26 を分析」）。

### Claude Code（プラグイン）

Claude Code のチャット入力欄に、**1 行ずつ貼り付けて実行**してください：

1. マーケットプレイスを追加：

```
/plugin marketplace add Yao920127/TradingAgentsX
```

2. プラグインをインストール：

```
/plugin install tradingagentsx@tradingagentsx
```

**または通常のターミナルで実行：**

```bash
claude plugin marketplace add Yao920127/TradingAgentsX
```

```bash
claude plugin install tradingagentsx@tradingagentsx
```

**最新版へアップデートする場合（事前の削除は不要）**、Claude Code の入力欄に 1 行ずつ貼り付けます：

```
/plugin marketplace update tradingagentsx
```

```
/plugin update tradingagentsx@tradingagentsx
```

または通常のターミナルで実行：

```bash
claude plugin marketplace update tradingagentsx
```

```bash
claude plugin update tradingagentsx@tradingagentsx
```

アップデート後は **Claude Code を再起動** すると最新版が読み込まれます。`/plugin` でバージョンを確認するか、ターミナルでこの skill のみを確認してください：

```bash
claude plugin list | grep -A3 "tradingagentsx@tradingagentsx"
```

（`claude plugin list` はプラグイン名を引数として受け付けず、後ろに名前を付けても全件表示されるため `grep` で絞り込む必要があります。）それでも旧版のまま変わらない場合は、アンインストール後に再インストールしてください：

```bash
claude plugin uninstall tradingagentsx@tradingagentsx
```

```bash
claude plugin install tradingagentsx@tradingagentsx
```

### npx でインストール（skills CLI：Claude Code、Codex、Cursor、OpenCode など）

Node.js 22.20 以上が必要です。コマンドを実行すると、本リポジトリの `plugins/` からビルド済みのパッケージ（プロンプト、vendor、繁体字中国語フォント込み）が取得されます。

**インストール**（デフォルトでは現在のプロジェクトにインストールされ、実行後に対象エージェントを選択できます）：

```bash
npx skills add Yao920127/TradingAgentsX --skill tradingagentsx-analyze
```

グローバルインストール（すべてのプロジェクトで利用可能）にする場合は `-g` を付けます：

```bash
npx skills add Yao920127/TradingAgentsX --skill tradingagentsx-analyze -g
```

実行するとインストール先のエージェント（Claude Code、Codex、Cursor、OpenCode など）を対話形式で尋ねられるため、事前指定は不要です。

**一覧表示と更新確認**：

```bash
npx skills list
```

```bash
npx skills check
```

**アップデート**（名前を指定。`-p` はプロジェクトのみ、`-g` はグローバルのみ、`-y` は確認スキップ）：

```bash
npx skills update tradingagentsx-analyze
```

**削除**（`-g` はグローバル削除、`-a` はエージェント限定、`-y` は確認スキップ）：

```bash
npx skills remove tradingagentsx-analyze
```

```bash
npx skills remove tradingagentsx-analyze -g
```

> インストール先：Claude Code は `.claude/skills/`（グローバルは `~/.claude/skills/`）、その他のエージェントは主に `.agents/skills/` です。スクリプトモードの依存パッケージは、対象ディレクトリ内の `requirements.txt` に対して `pip install -r` を実行してください。

**スクリプトモードの依存関係と API キー（任意）**

```bash
pip install -r ~/.claude/plugins/.../skills/tradingagentsx-analyze/requirements.txt
```

台湾株には環境変数 `FINMIND_API_TOKEN` が必要です。米国株ニュースには `FINNHUB_API_KEY` / `MARKETAUX_API_KEY` / `NEWSAPI_API_KEY` を設定できます。未設定の場合、該当カテゴリのデータは「データ欠損」と記載され、Claude が独自に検索して補完します。

### Claude アプリ

**Claude アプリ（zip をダウンロードしてアップロード）**：[tradingagentsx-analyze.zip をダウンロード](https://github.com/Yao920127/TradingAgentsX/releases/latest/download/tradingagentsx-analyze.zip)（約 12 MB、繁体字中国語フォント同梱）し、「設定 → 機能 → Skills」からアップロードしてください。全バージョンは [Releases](https://github.com/Yao920127/TradingAgentsX/releases) で確認できます。Claude アプリのコンテナは外部データソースへ直接接続できないため、Claude 自身の Web ツールを使ってデータを収集します。

### 質問方法

自然言語でそのまま入力できます。銘柄コードと日付が必須で、その他にはデフォルト値が用意されています：

```
分析 NVDA 2026-11-26
分析 2330 2026-11-26，研究深度 1
分析 5274 2026-11-26（上櫃），研究深度 3
analyze NVDA on 2026-11-26, depth 2, in English
分析 NVDA 2026-11-26，只要技術面和新聞
```

| パラメータ | 説明 | デフォルト |
| ---- | ---- | ---- |
| 銘柄コード | 米国株は `NVDA` など、台湾株は `2330` などの数字のみ | 必須 |
| 日付 | `YYYY-MM-DD`。指定日以前のデータのみを使用 | 当日 |
| 市場 | 米国株 / 台湾株上場（`twse`）/ 台湾株店頭（`tpex`）。台湾株の数字コードはデフォルトで上場扱いとなるため、店頭銘柄は明記してください | 自動判定 |
| 言語 | 繁体字中国語で質問すれば繁体字中国語レポート、英語で質問すれば英語レポートを出力 | 質問言語に準拠 |
| 調査深度 | 1〜5（下表参照） | 3 |
| アナリスト | テクニカル・SNS・ニュース・ファンダメンタルズから複数選択可（最低 1 名）。Web 版の「アナリストチーム」選択と同様で、未選択の項目はデータ収集・執筆を行わず結論にも含まれません。株価チャートは常に添付されます | 全 4 名 |

### 利用可能なデータ

| データ | Claude Code（スクリプトモード） | Claude アプリ（Web ツールモード） |
| ---- | ---- | ---- |
| 米国株株価 | Yahoo Finance | Claude が内蔵ブラウザで Yahoo Finance を参照 |
| 台湾株株価 | FinMind（`FINMIND_API_TOKEN` が必要） | FinMind 公開 JSON |
| テクニカル指標 | ローカル計算：50/200 日移動平均、10 日 EMA、MACD、RSI、ボリンジャーバンド、ATR、VWMA、MFI | 同左 |
| ファンダメンタルズ | 米国株：Alpha Vantage または yfinance、台湾株：FinMind | 決算発表資料、SEC 提出書類、FinMind |
| ニュース | 米国株：Finnhub／Marketaux／NewsAPI（各自キー設定）、台湾株：FinMind | Claude Web 検索 |
| SNS | 無料ソース：ApeWisdom、Hacker News、PTT | Claude Web 検索 |

いずれかのデータ種別が取得できなかった場合、レポートには「データ欠損」と明記されます。まず Claude が独自に検索して出典付きで補完を試み、補完できない場合はその旨を明示して結論の確信度を引き下げ、根拠のない捏造は行いません。株価データは完全な日足データが必須であり、転記後に件数と数値の検証を通過してから次工程へ進みます。

### 調査深度

深度によって強気／弱気ディベートおよびリスクディベートの発言回数が決まります。深度が高いほど網羅性は高まりますが、所要時間と消費トークン量も増加します。ディベートは常に実施され、スキップされることはありません。

| 深度 | 強気／弱気ディベート | リスクディベート | 独立した執筆回数 | おすすめ用途 |
| ---- | -------- | -------- | ------------ | ---- |
| 1 | 2 回発言 | 3 回発言 | 約 19 回 | 素早く概要を確認したいとき（Claude Code 実測で約 8 分） |
| 2 | 4 回 | 6 回 | 約 24 回 | 日常利用 |
| 3（デフォルト） | 6 回 | 9 回 | 約 29 回 | 本格的なディベート |
| 4 | 8 回 | 12 回 | 約 34 回 | 重要な意思決定の前 |
| 5 | 10 回 | 15 回 | 約 39 回 | 最も網羅的だが所要時間も最長 |

> 本ツールの出力は調査・参考用であり、投資助言ではありません。

**実行画面**

Claude Code（ターミナル）で SKHY を分析し、完了後に最終判断・データ欠損・PDF パスを表示した様子：

![Claude Code 実行画面](web_screenshot/skill.png)

Claude アプリで NVDA を分析し、右側ペインで生成された PDF レポートを直接プレビューしている様子：

![Claude アプリ実行画面](web_screenshot/skill2.png)

### メンテナー向け

zip を手動ビルドする場合（`dist/tradingagentsx-analyze.zip` に出力）：

```bash
python scripts/build_skill.py
```

プロンプト、`pdf_generator.py`、dataflows、または `skill-src/` を変更した後は、プラグインを再ビルドして `plugins/tradingagentsx/` をコミットしてください（テストで同期状態が検証されます）：

```bash
python scripts/build_skill.py --plugin
```

## 🐳 Docker デプロイ

```bash
# 配置環境變數
cp .env.example .env

# 啟動服務
docker compose up -d --build

# 查看日誌
docker compose logs -f

# 停止服務
docker compose down -v
```

サービスポート：

- バックエンド: http://localhost:8000
- フロントエンド: http://localhost:3000

---

## 🔒 セキュリティ機能

### ローカル開発 vs 本番環境

| 機能         | ローカル開発 (localhost) | 本番環境 (Railway など) |
| ------------ | -------------------- | --------------------- |
| Google ログイン  | 任意（未設定でも可）     | 有効化を推奨              |
| データ自動消去 | ❌ 消去されない          | ✅ 未ログイン時は離脱時に消去 |
| PostgreSQL   | 任意                 | 必須                  |
| API 設定の保存 | 永続保存             | ログイン後にクラウド同期        |
| 過去レポートの保存 | 永続保存             | ログイン後にクラウド同期        |

### フロントエンドのセキュリティ

- **API キーの暗号化保存** - localStorage 内の機密データを AES-GCM で暗号化
- **自動消去（本番環境のみ）** - 未ログインユーザーがページを離れた際にローカルデータを自動消去
- **Safari タッチ操作の最適化** - iOS Safari におけるタッチイベントの不具合を修正

### バックエンドのセキュリティ

- **Rate Limiting** - 1 分あたり 30 リクエストまでの制限
- **Security Headers** - X-Content-Type-Options、X-Frame-Options などを付与
- **機密データのマスキング** - ログ出力時に API キーを自動マスク
- **CORS 設定** - クロスオリジンリクエストの送信元を制限

### クラウド同期

- **Google OAuth 2.0** - 安全なサードパーティ認証ログイン
- **JWT トークン** - ステートレス認証
- **クラウドバックアップ** - API 設定と過去レポートをサーバーへ同期

---

## 📱 使い方ガイド

### 1. API キーの設定

右上の「設定」ボタンをクリックし、お使いの API キーを入力します。各入力欄の下に取得用 URL が記載されています。ニュースや SNS データ用のキーはすべて任意で、未入力のままでも無料ソースを利用できます。

### 2. 分析パラメータの選択

- **市場タイプ**: 米国株 / 台湾株上場 / 台湾株店頭
- **銘柄コード**: NVDA、2330 など
- **アナリストチーム**: 使用するアナリストを選択
- **調査深度**: 浅い（高速）/ 中程度 / 深い（詳細）
- **LLM モデル**: 高速思考モデル + 深層思考モデル

### 3. 分析の実行

「分析を実行」をクリックし、1〜5 分ほど待ちます（調査深度によって異なります）。

### 4. 結果の確認

- **取引判断サマリー** - BUY / SELL / HOLD の推奨
- **株価チャート** - 折れ線グラフ / ローソク足の切り替え
- **12 名のエージェントレポート** - タブをクリックして詳細分析を閲覧

### 5. 保存とダウンロード

- **レポートを保存** - ローカルまたはクラウドに保存
- **PDF レポートをダウンロード** - 完全な PDF 分析レポートをエクスポート

### 📄 サンプルレポート

完全な PDF 分析レポートのサンプルはこちらから確認できます：

📥 **[AVGO Broadcom 分析レポート (2026-11-25)](report/zh_tw/AVGO_Report_2026-11-25.pdf)**

---

## 🔌 API ドキュメント

### ヘルスチェック

```bash
GET /api/health
```

### 分析の実行

```bash
POST /api/analyze
Content-Type: application/json

{
  "ticker": "NVDA",
  "market_type": "us",
  "analysis_date": "2024-01-15",
  "research_depth": 2,
  "analysts": ["market", "social", "news", "fundamentals"],
  "quick_think_llm": "gpt-5-mini",
  "deep_think_llm": "claude-sonnet-4-5",
  "quick_think_api_key": "sk-...",
  "deep_think_api_key": "sk-ant-...",
  "embedding_api_key": "sk-...",
  "alpha_vantage_api_key": "..."
}
```

### タスクステータスの照会

```bash
GET /api/task/{task_id}
```

完全なドキュメント: http://localhost:8000/docs

---

## 🛠️ 技術スタック

### バックエンド

| 技術                 | 用途                   |
| -------------------- | ---------------------- |
| FastAPI              | 非同期 Web フレームワーク |
| LangGraph            | マルチエージェントワークフロー制御 |
| LangChain            | LLM アプリケーション開発 |
| ChromaDB             | ベクトルデータベース（メモリシステム） |
| PostgreSQL           | ユーザーデータ保存         |
| SQLAlchemy + asyncpg | 非同期データベース ORM         |
| Pydantic             | データバリデーション               |

### フロントエンド

| 技術         | 用途           |
| ------------ | -------------- |
| Next.js 16   | React フルスタックフレームワーク |
| TypeScript   | 静的型付け       |
| Tailwind CSS | CSS フレームワーク       |
| shadcn/ui    | UI コンポーネントライブラリ |
| Dexie.js     | IndexedDB ラッパー |
| Recharts     | データ可視化     |

---

## 📸 アプリケーションスクリーンショット

### ホーム画面

![ホーム画面](web_screenshot/1.png)

---

### API 設定画面

![API 設定画面](web_screenshot/2.png)

---

### タスク設定画面

![タスク設定画面](web_screenshot/3.png)

---
### 分析履歴

![分析履歴](web_screenshot/4.png)

---

### 12 名のアナリストレポート

![12 名のアナリストレポート](web_screenshot/5.png)
![12 名のアナリストレポート](web_screenshot/5_1.png)
![12 名のアナリストレポート](web_screenshot/5_2.png)

---

### PDF レポートのプレビューとダウンロード

![PDF レポートのプレビューとダウンロード](web_screenshot/6.png)

---

### レポート AI Q&A

![レポート AI Q&A](web_screenshot/7.png)

---

## 🙏 謝辞

- [TauricResearch/TradingAgents](https://github.com/TauricResearch/TradingAgents) - オリジナルプロジェクト
- [LangChain](https://github.com/langchain-ai/langchain) - LLM アプリケーションフレームワーク
- [LangGraph](https://github.com/langchain-ai/langgraph) - マルチエージェントオーケストレーション
- [FastAPI](https://github.com/tiangolo/fastapi) - Web フレームワーク
- [Next.js](https://github.com/vercel/next.js) - React フレームワーク
- [shadcn/ui](https://github.com/shadcn/ui) - UI コンポーネントライブラリ

---

## 📄 ライセンス

本プロジェクトは Apache 2.0 ライセンスのもとで公開されています。詳細は [LICENSE](LICENSE) ファイルをご覧ください。
