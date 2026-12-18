# TradingAgentsX - Multi-Agent Intelligent Trading Analysis System

<div align="center">

<!-- Keep these links. Translations will automatically update with the README. -->

[English](https://zdoc.app/en/Yao920127/TradingAgentsX) | [日本語](https://zdoc.app/ja/Yao920127/TradingAgentsX) | [한국어](https://zdoc.app/ko/Yao920127/TradingAgentsX) | [中文](https://zdoc.app/zh/Yao920127/TradingAgentsX)

</div>

<div align="center">
<img src="frontend/public/icon.png" alt="TradingAgentsX Logo" width="220" />
</div>

<div align="center">

### A LangGraph-based AI stock trading analysis platform combining multiple specialized AI agents for collaborative decision-making

[![GitHub](https://img.shields.io/badge/GitHub-Yao920127/TradingAgentsX-blue?logo=github)](https://github.com/Yao920127/TradingAgentsX)
[![Python](https://img.shields.io/badge/Python-3.10+-blue?logo=python)](https://www.python.org/)
[![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js)](https://nextjs.org/)
[![FastAPI](https://img.shields.io/badge/FastAPI-Latest-009688?logo=fastapi)](https://fastapi.tiangolo.com/)
[![License](https://img.shields.io/badge/License-Apache%202.0-green.svg)](LICENSE)


</div>

---

## 📖 Introduction

**TradingAgentsX** is an advanced multi-agent AI trading analysis system that simulates the operations of a real-world trading firm. By orchestrating multiple specialized AI agents (analysts, researchers, traders, and risk managers) via LangGraph, the system analyzes the stock market from diverse perspectives and generates high-quality trading decisions through structured debates and collaborative workflows.

> 💡 **Tribute to the Original**: This project is improved and extended based on [TauricResearch/TradingAgents](https://github.com/TauricResearch/TradingAgents).

### 🎯 Core Features

| Feature                  | Description                                                     |
| ------------------------ | --------------------------------------------------------------- |
| 🤖 **Multi-Agent Architecture** | 13 specialized AI agents (analysts, researchers, trader, risk management) working collaboratively |
| 🌐 **Multi-Model Support** | Supports LLM providers including OpenAI, Anthropic, Gemini, Grok, DeepSeek, Qwen, and more |
| 🔒 **Google OAuth Login** | Cloud sync for API settings and historical reports across multiple devices |
| 📊 **US & Taiwan Stock Support** | Full data support for US stocks (Yahoo Finance) and Taiwan stocks (FinMind) |
| 📰 **Multi-Source News** | Queries Finnhub, Marketaux, NewsAPI, and GDELT simultaneously, deduplicating and sorting chronologically—finding news even for stocks outside the US and Taiwan markets |
| 💬 **Social Sentiment** | StockTwits bullish/bearish ratio, X, LunarCrush, Reddit discussion volume, Hacker News, and PTT Stock board |
| 📖 **Jina AI Full-Text Parsing** | Uses Jina Reader to extract the full text of news articles and social posts so the AI reads the body rather than just headlines |
| 🔑 **BYOK Mode** | Bring Your Own Key—API keys are encrypted and stored on the frontend to protect privacy |
| 🛡️ **Security Protection** | Rate limiting, security headers, and API key masking |
| 📱 **Responsive Design** | Supports both desktop and mobile browsers |
| 🐳 **Docker Deployment** | One-click startup for frontend and backend services |
| 🧠 **Embeddings Model Selection** | Supports sentence-transformers (free, local) or OpenAI embeddings |
| 💬 **AI Report Q&A** | Supports interactive AI Q&A on generated reports |
| 📊 **PDF Preview** | Supports in-app PDF report preview |
| 🌐 **Multi-Language Support** | Supports Traditional Chinese and English |

---

## 🏗️ System Architecture

> 🗺️ **Interactive Code Map**: [floorplan-tradinganentsx.up.railway.app](https://floorplan-tradinganentsx.up.railway.app/) — A zoomable diagram illustrating every subsystem, file, and API endpoint, complete with Chinese annotations and a step-by-step walkthrough of "Running a stock analysis from the website."

### Overall System Architecture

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

### Project Structure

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

## 🤖 AI Agent Team

### Analyst Team (4 Agents)

| Agent                | Role                 | Output                                                          |
| -------------------- | -------------------- | --------------------------------------------------------------- |
| Market Analyst       | Technical Analysis   | RSI, MACD, Bollinger Bands, support & resistance levels         |
| Social Media Analyst | Sentiment Evaluation | StockTwits bullish/bearish ratio, Reddit discussion volume, Hacker News & PTT discussions |
| News Analyst         | News Analysis        | Multi-source news summary (with full text of key articles), event impact assessment |
| Fundamentals Analyst | Financial Analysis   | Financial statements, P/E, P/B, profitability                   |

### Report Consolidation (1 Agent)

| Agent             | Role                 | Output                                                           |
| ----------------- | -------------------- | ---------------------------------------------------------------- |
| Report Summarizer | Report Consolidation | Summarizes each of the four reports separately and merges them: technicals, sentiment, news, and fundamentals with key figures |

The Report Summarizer runs after all four analysts finish, using the quick-think model to compress each of the four full reports in parallel (four concurrent calls) and merge them into a single digest while preserving all numbers, ratios, and price levels verbatim. Both the Bull/Bear Researchers and the three Risk Debaters take this digest as input instead of the four full reports, significantly reducing token usage across multi-round debates. If any individual summary fails, that section falls back to the original report so the analysis pipeline continues uninterrupted.

### Research Team (3 Agents)

| Agent            | Role                                                   |
| ---------------- | ------------------------------------------------------ |
| Bull Researcher  | Bullish thesis arguments and upside catalyst analysis  |
| Bear Researcher  | Bearish thesis arguments and downside risk warnings    |
| Research Manager | Synthesizes bullish and bearish views into a decision  |

### Trading & Risk Team (5 Agents)

| Agent                | Role                                                       |
| -------------------- | ---------------------------------------------------------- |
| Trader               | Integrates all reports to formulate a trading plan         |
| Aggressive Analyst   | High-risk, high-reward strategy analysis                   |
| Conservative Analyst | Steady, conservative strategy and risk control             |
| Neutral Analyst      | Balanced, neutral strategy evaluation                      |
| Risk Manager         | Comprehensive risk management decision and final recommendation |

---

## 📰 News & Social Data Sources

The News Analyst and Social Media Analyst query multiple sources concurrently; a failure in one source does not affect the others. Each report appends a "Data Source Status" section showing whether each source returned data, preventing the AI from fabricating conclusions when data is missing.

### News

| Source | Coverage | API Key Required | Cost |
| ------ | -------- | ---------------- | ---- |
| [Finnhub](https://finnhub.io/register) | US and North American listed company news | Yes | Free tier available |
| [Marketaux](https://www.marketaux.com/register) | Global financial news with per-article sentiment scores | Yes | Free tier: 100 requests/day |
| [NewsAPI.org](https://newsapi.org/register) | Global media search by company name | Yes | Free tier is development-only with a 24-hour article delay |
| GDELT | Global news index, especially useful for markets outside the US and Taiwan | No | Free (rate-limited to 1 request per 5 seconds) |
| FinMind | Taiwan stock news, announcements, and institutional investor activity | Yes | Free tier available |

### Social

| Source | Coverage | API Key Required | Cost |
| ------ | -------- | ---------------- | ---- |
| ApeWisdom | Reddit stock discussion volume rankings (US stocks) | No | Free |
| Hacker News | Tech community discussions and comments, ideal for tech and semiconductor stocks | No | Free |
| PTT Stock Board | Taiwan retail investor discussions | No | Free |
| [Reddit API](https://www.reddit.com/prefs/apps) | Reddit posts | Yes (server env vars) | Free |
| StockTwits (via [Apify](https://console.apify.com/settings/integrations)) | US retail investor posts with self-labeled bullish/bearish tags | Yes | Pay-per-use, approx. $0.03 USD per 1,000 posts |
| X (via [Apify](https://console.apify.com/settings/integrations)) | X (Twitter) posts | Yes | Requires paid Apify plan, approx. $0.40 USD per 1,000 posts |
| [LunarCrush](https://lunarcrush.com/developers/api/authentication) | Social metrics across X, Reddit, YouTube, and TikTok | Yes | Paid plan required for social endpoints |

### Jina AI Full-Text Parsing

[Jina AI Reader](https://jina.ai/reader/) converts news URLs into clean article text so the AI reads the full content rather than just headlines. It is used across every source that provides URLs: the top 3 news articles, the top 2 PTT posts, original articles linked in Hacker News discussions, external links shared in Reddit/StockTwits/X posts, and articles cited by OpenAI web search. It works without an API key (approx. 20 requests/minute); providing a Jina API key unlocks faster speeds and enables Jina Search to find posts on Reddit and X.

### Query Order

- **News:** Aggregated sources (GDELT + free tiers of Finnhub, Marketaux, and NewsAPI) → Google News → FinMind → Alpha Vantage → OpenAI Web Search. If an earlier tier returns data, subsequent tiers are skipped.
- **Social:** Free sources (ApeWisdom, Hacker News, PTT, Reddit) are queried concurrently first; if any of them returns substantive data, paid sources (StockTwits, X, LunarCrush, Jina Search) are not called.
- If no source returns data, the Social Media Analyst writes only a brief note and treats sentiment as neutral.

---

## 🚀 Quick Start

### Prerequisites

- **Python** 3.10+
- **Node.js** 18.x+ or **Bun** 1.x+

### Required API Keys

| API                        | Purpose                        | Registration URL                                    |
| -------------------------- | ------------------------------ | --------------------------------------------------- |
| OpenAI                     | GPT models                     | https://platform.openai.com/api-keys                |
| Alpha Vantage (Optional)   | US stock fundamentals          | https://www.alphavantage.co/support/#api-key        |
| FinMind (Optional)         | Taiwan stock data              | https://finmindtrade.com/                           |
| Finnhub (Optional)         | News                           | https://finnhub.io/register                         |
| Marketaux (Optional)       | News & sentiment scores        | https://www.marketaux.com/register                  |
| NewsAPI.org (Optional)     | News                           | https://newsapi.org/register                        |
| Jina AI (Optional)         | Full-text extraction, social search | https://jina.ai/reader/                        |
| Apify (Optional)           | StockTwits & X posts           | https://console.apify.com/settings/integrations     |
| LunarCrush (Optional)      | Social metrics                 | https://lunarcrush.com/developers/api/authentication |

All news and social API keys are optional. Users can enter them in the **Settings** dialog at the top right of the web UI (each field includes a registration link), or deployers can configure them as server environment variables (`FINNHUB_API_KEY`, `MARKETAUX_API_KEY`, `NEWSAPI_API_KEY`, `JINA_API_KEY`, `APIFY_API_TOKEN`, `LUNARCRUSH_API_KEY`, `REDDIT_CLIENT_ID`/`REDDIT_CLIENT_SECRET`) to share across all users. Keys entered in the web UI take precedence over server settings. See `.env.example` for the complete list.

### Installation Steps

#### 1️⃣ Clone the Repository

```bash
git clone https://github.com/Yao920127/TradingAgentsX.git
cd TradingAgentsX
```

#### 2️⃣ Backend Setup

```bash
# First time only: create the tradingagentsx virtual environment (~/tradingagentsx) with uv and install dependencies; no need to repeat afterward
uv venv ~/tradingagentsx --prompt tradingagentsx
uv pip install --python ~/tradingagentsx/bin/python -e . -r backend/requirements.txt

# Activate the virtual environment
source ~/tradingagentsx/bin/activate

# 之後新增或更新套件一律用 uv，例如：
# uv pip install -e . -r backend/requirements.txt

# 配置環境變數
cp .env.example .env
# 編輯 .env 填入 API 金鑰

# 啟動後端
python -m backend
```

Backend services:

- API: http://localhost:8000
- Swagger Docs: http://localhost:8000/docs

#### 3️⃣ Frontend Setup

```bash
# 安裝依賴（從專案根目錄執行）
bun install --cwd frontend

# 啟動開發伺服器
bun run --cwd frontend dev
```

Frontend app: http://localhost:3000

#### 4️⃣ Terminal UI (TUI, Optional)

In addition to the web interface, you can run analyses directly in your terminal. The TUI is built with [Textual](https://github.com/Textualize/textual) and is installed automatically with `uv pip install -e .`.

```bash
# 確保已完成後端設置並啟用虛擬環境
source ~/tradingagentsx/bin/activate

# 啟動 TUI
python -m tui.main
```

- On the configuration screen, choose the market, ticker symbol, analyst team, LLM, and embedding model; leave API keys blank to use values from `.env`
- After clicking **Start Analysis**, view real-time progress for each agent, messages, tool calls, and the current report
- Once finished, the final decision (BUY / SELL / HOLD) is displayed; press `q` to quit

---

## 🧩 Claude Code / Claude Skill

The full 12-agent workflow (data collection → four analysts → bull/bear debate → risk debate → final decision → PDF) is packaged as a skill executed directly by the host model itself (Claude, Gemini, etc.)—no LLM API keys required. Simply provide a ticker symbol and date, e.g., "analyze NVDA 2026-11-26" or "analyze 2330 2026-11-26."

### Claude Code (Plugin)

In the Claude Code prompt box, **paste one line at a time**:

1. Add the marketplace:

```
/plugin marketplace add Yao920127/TradingAgentsX
```

2. Install the plugin:

```
/plugin install tradingagentsx@tradingagentsx
```

**Or run in a regular terminal:**

```bash
claude plugin marketplace add Yao920127/TradingAgentsX
```

```bash
claude plugin install tradingagentsx@tradingagentsx
```

**To update to a new version (no need to uninstall first)**, paste one line at a time in the Claude Code prompt box:

```
/plugin marketplace update tradingagentsx
```

```
/plugin update tradingagentsx@tradingagentsx
```

Or in a regular terminal:

```bash
claude plugin marketplace update tradingagentsx
```

```bash
claude plugin update tradingagentsx@tradingagentsx
```

**Restart Claude Code** after updating to load the new version. You can verify the version with `/plugin`, or inspect only this skill in the terminal:

```bash
claude plugin list | grep -A3 "tradingagentsx@tradingagentsx"
```

(`claude plugin list` does not accept a plugin name as an argument—passing one still lists all plugins—so use `grep` to filter.) If it remains on an older version, uninstall and reinstall instead:

```bash
claude plugin uninstall tradingagentsx@tradingagentsx
```

```bash
claude plugin install tradingagentsx@tradingagentsx
```

### Install via npx (skills CLI; Claude Code, Codex, Cursor, OpenCode, etc.)

Requires Node.js 22.20 or later. The command fetches the pre-built release from this repository's `plugins/` directory (including prompts, vendored packages, and Traditional Chinese fonts).

**Install** (installs to the current project by default; select which agents to install to when prompted):

```bash
npx skills add Yao920127/TradingAgentsX --skill tradingagentsx-analyze
```

For a global installation (available across all projects), add `-g`:

```bash
npx skills add Yao920127/TradingAgentsX --skill tradingagentsx-analyze -g
```

After running the command, an interactive prompt will ask which agents (Claude Code, Codex, Cursor, OpenCode, etc.) to install to—no need to specify them in advance.

**List & check for updates**:

```bash
npx skills list
```

```bash
npx skills check
```

**Update** (specify the skill name; `-p` updates project-only, `-g` updates global-only, `-y` skips confirmation):

```bash
npx skills update tradingagentsx-analyze
```

**Remove** (`-g` removes global, `-a` restricts to specific agent, `-y` skips confirmation):

```bash
npx skills remove tradingagentsx-analyze
```

```bash
npx skills remove tradingagentsx-analyze -g
```

> Install location: `.claude/skills/` for Claude Code (`~/.claude/skills/` globally), and typically `.agents/skills/` for other agents. For script-mode dependencies, run `pip install -r` on the `requirements.txt` inside that directory.

**Script-Mode Dependencies & Keys (Optional)**

```bash
pip install -r ~/.claude/plugins/.../skills/tradingagentsx-analyze/requirements.txt
```

Taiwan stocks require the `FINMIND_API_TOKEN` environment variable; US stock news can optionally use `FINNHUB_API_KEY` / `MARKETAUX_API_KEY` / `NEWSAPI_API_KEY`. When omitted, that category is marked as a "Data Gap" and Claude will search to fill it in automatically.

### Claude App

**Claude app (download zip and upload)**: [Download tradingagentsx-analyze.zip](https://github.com/Yao920127/TradingAgentsX/releases/latest/download/tradingagentsx-analyze.zip) (approx. 12 MB, includes Traditional Chinese fonts), then upload it under Settings → Features → Skills. See [Releases](https://github.com/Yao920127/TradingAgentsX/releases) for all versions. Because the Claude app container cannot directly reach external data sources, Claude gathers data using its built-in web tools instead.

### How to Prompt

Use natural language directly. Only the ticker and date are required; everything else has defaults:

```
分析 NVDA 2026-11-26
分析 2330 2026-11-26，研究深度 1
分析 5274 2026-11-26（上櫃），研究深度 3
analyze NVDA on 2026-11-26, depth 2, in English
分析 NVDA 2026-11-26，只要技術面和新聞
```

| Parameter | Description | Default |
| --------- | ----------- | ------- |
| Ticker | US stocks like `NVDA`; Taiwan stocks as numeric codes like `2330` | Required |
| Date | `YYYY-MM-DD`; uses only data on or before this date | Today |
| Market | US / Taiwan Listed (`twse`) / Taiwan OTC (`tpex`); numeric Taiwan tickers default to listed—specify OTC if applicable | Auto-detected |
| Language | Asking in Traditional Chinese produces a Traditional Chinese report; asking in English produces an English report | Matches prompt language |
| Research Depth | 1–5, see table below | 3 |
| Analysts | Multi-select from Technical, Social, News, and Fundamentals (at least 1), matching the "Analyst Team" checkboxes in the web app; unselected ones are skipped during data collection, writing, and conclusions. Price charts are always included | All 4 |

### Available Data Sources

| Data | Claude Code (Script Mode) | Claude App (Web Tool Mode) |
| ---- | ------------------------- | -------------------------- |
| US Stock Prices | Yahoo Finance | Claude reads Yahoo Finance via built-in browser |
| Taiwan Stock Prices | FinMind (requires `FINMIND_API_TOKEN`) | FinMind public JSON |
| Technical Indicators | Computed locally: 50/200-day SMA, 10-day EMA, MACD, RSI, Bollinger Bands, ATR, VWMA, MFI | Same |
| Fundamentals | US: Alpha Vantage or yfinance; Taiwan: FinMind | Earnings releases, SEC filings, FinMind |
| News | US: Finnhub / Marketaux / NewsAPI (BYOK); Taiwan: FinMind | Claude web search |
| Social | Free sources: ApeWisdom, Hacker News, PTT | Claude web search |

Whenever a data category is unavailable, the report flags it as a "Data Gap." Claude first searches to supplement it and cites the sources; if still unavailable, it explicitly notes the gap and tempers its conclusion rather than fabricating facts. Price data must be complete daily OHLCV bars and passes row-count and value validation before proceeding.

### Research Depth

Depth controls the number of turns in the bull/bear debate and risk debate. Greater depth yields a more thorough analysis, but takes longer and consumes more tokens. Debates always run and are never skipped.

| Depth | Bull/Bear Debate | Risk Debate | Independent Writes | Best For |
| ----- | ---------------- | ----------- | ------------------ | -------- |
| 1 | 2 turns | 3 turns | ~19 | Quick glance (~8 min measured in Claude Code) |
| 2 | 4 turns | 6 turns | ~24 | Everyday use |
| 3 (Default) | 6 turns | 9 turns | ~29 | Full debate |
| 4 | 8 turns | 12 turns | ~34 | Before major decisions |
| 5 | 10 turns | 15 turns | ~39 | Most comprehensive, longest runtime |

> Output is for research reference only and does not constitute investment advice.

**Screenshots**

Claude Code (terminal) analyzing SKHY, reporting the final decision, data gaps, and PDF path upon completion:

![Claude Code execution screenshot](web_screenshot/skill.png)

Claude app analyzing NVDA, previewing the generated PDF report directly on the right:

![Claude app execution screenshot](web_screenshot/skill2.png)

### Maintainers

Build the zip manually (outputs `dist/tradingagentsx-analyze.zip`):

```bash
python scripts/build_skill.py
```

After modifying prompts, `pdf_generator.py`, dataflows, or `skill-src/`, rebuild the plugin and commit `plugins/tradingagentsx/` (tests verify that they stay in sync):

```bash
python scripts/build_skill.py --plugin
```

## 🐳 Docker Deployment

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

Service ports:

- Backend: http://localhost:8000
- Frontend: http://localhost:3000

---

## 🔒 Security Features

### Local Development vs. Production

| Feature              | Local Development (localhost) | Production (Railway, etc.)         |
| -------------------- | ----------------------------- | ---------------------------------- |
| Google Login         | Optional                      | Recommended                        |
| Auto Data Clear      | ❌ Does not clear             | ✅ Cleared on page exit when logged out |
| PostgreSQL           | Optional                      | Required                           |
| API Settings Storage | Persisted permanently         | Cloud-synced after login           |
| Report History       | Persisted permanently         | Cloud-synced after login           |

### Frontend Security

- **Encrypted API Key Storage** - Encrypts sensitive data in localStorage using AES-GCM
- **Auto Clear (Production Only)** - Automatically clears local data when unauthenticated users leave the page
- **Safari Touch Optimization** - Fixes touch event issues on iOS Safari

### Backend Security

- **Rate Limiting** - Limited to 30 requests per minute
- **Security Headers** - X-Content-Type-Options, X-Frame-Options, etc.
- **Sensitive Data Masking** - Automatically masks API keys in logs
- **CORS Configuration** - Restricts cross-origin request sources

### Cloud Sync

- **Google OAuth 2.0** - Secure third-party sign-in
- **JWT Token** - Stateless authentication
- **Cloud Backup** - Syncs API settings and historical reports to the server

---

## 📱 User Guide

### 1. Configure API Keys

Click the **Settings** button in the top-right corner and enter your API keys. Each field includes a registration link below it; news and social data keys are optional, and free sources work out of the box without them.

### 2. Select Analysis Parameters

- **Market Type**: US Stocks / Taiwan Listed (TWSE) / Taiwan OTC (TPEx)
- **Ticker Symbol**: e.g., NVDA, 2330
- **Analyst Team**: Select the analysts you want to include
- **Research Depth**: Shallow (fast) / Medium / Deep (detailed)
- **LLM Models**: Quick-think model + Deep-think model

### 3. Run Analysis

Click **Run Analysis** and wait 1–5 minutes (depending on research depth).

### 4. View Results

- **Trading Decision Summary** - BUY / SELL / HOLD recommendation
- **Stock Price Chart** - Toggle between line chart and candlestick chart
- **12 Agent Reports** - Click tabs to inspect each detailed analysis

### 5. Save & Download

- **Save Report** - Save locally or to the cloud
- **Download PDF Report** - Export the complete PDF analysis report

### 📄 Sample Report

View a complete sample PDF analysis report:

📥 **[AVGO Broadcom Inc. Analysis Report (2026-11-25)](report/zh_tw/AVGO_Report_2026-11-25.pdf)**

---

## 🔌 API Documentation

### Health Check

```bash
GET /api/health
```

### Run Analysis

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

### Query Task Status

```bash
GET /api/task/{task_id}
```

Full documentation: http://localhost:8000/docs

---

## 🛠️ Tech Stack

### Backend

| Technology           | Purpose                         |
| -------------------- | ------------------------------- |
| FastAPI              | Async web framework             |
| LangGraph            | Multi-agent workflow orchestration |
| LangChain            | LLM application development     |
| ChromaDB             | Vector database (memory system) |
| PostgreSQL           | User data storage               |
| SQLAlchemy + asyncpg | Async database ORM              |
| Pydantic             | Data validation                 |

### Frontend

| Technology   | Purpose                   |
| ------------ | ------------------------- |
| Next.js 16   | Full-stack React framework |
| TypeScript   | Static typing             |
| Tailwind CSS | Styling framework         |
| shadcn/ui    | UI component library      |
| Dexie.js     | IndexedDB wrapper         |
| Recharts     | Data visualization        |

---

## 📸 Screenshots

### Home Page

![Home Page](web_screenshot/1.png)

---

### API Configuration Page

![API Configuration Page](web_screenshot/2.png)

---

### Task Configuration Page

![Task Configuration Page](web_screenshot/3.png)

---
### Analysis History

![Analysis History](web_screenshot/4.png)

---

### 12 Analyst Reports

![12 Analyst Reports](web_screenshot/5.png)
![12 Analyst Reports](web_screenshot/5_1.png)
![12 Analyst Reports](web_screenshot/5_2.png)

---

### PDF Report Preview & Download

![PDF Report Preview & Download](web_screenshot/6.png)

---

### Report AI Q&A

![Report AI Q&A](web_screenshot/7.png)

---

## 🙏 Acknowledgments

- [TauricResearch/TradingAgents](https://github.com/TauricResearch/TradingAgents) - Original project
- [LangChain](https://github.com/langchain-ai/langchain) - LLM application framework
- [LangGraph](https://github.com/langchain-ai/langgraph) - Multi-agent orchestration
- [FastAPI](https://github.com/tiangolo/fastapi) - Web framework
- [Next.js](https://github.com/vercel/next.js) - React framework
- [shadcn/ui](https://github.com/shadcn/ui) - UI component library

---

## 📄 License

This project is licensed under the Apache 2.0 License - see the [LICENSE](LICENSE) file for details.
