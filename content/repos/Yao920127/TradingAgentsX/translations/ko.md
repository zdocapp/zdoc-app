# TradingAgentsX - 멀티 에이전트 지능형 트레이딩 분석 시스템

<div align="center">

<!-- Keep these links. Translations will automatically update with the README. -->

[English](https://zdoc.app/en/Yao920127/TradingAgentsX) | [日本語](https://zdoc.app/ja/Yao920127/TradingAgentsX) | [한국어](https://zdoc.app/ko/Yao920127/TradingAgentsX) | [中文](https://zdoc.app/zh/Yao920127/TradingAgentsX)

</div>

<div align="center">
<img src="frontend/public/icon.png" alt="TradingAgentsX 로고" width="220" />
</div>

<div align="center">

### LangGraph 기반의 AI 주식 트레이딩 분석 플랫폼으로, 여러 전문 AI 에이전트가 협업하여 의사결정을 수행합니다

[![GitHub](https://img.shields.io/badge/GitHub-Yao920127/TradingAgentsX-blue?logo=github)](https://github.com/Yao920127/TradingAgentsX)
[![Python](https://img.shields.io/badge/Python-3.10+-blue?logo=python)](https://www.python.org/)
[![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js)](https://nextjs.org/)
[![FastAPI](https://img.shields.io/badge/FastAPI-Latest-009688?logo=fastapi)](https://fastapi.tiangolo.com/)
[![License](https://img.shields.io/badge/License-Apache%202.0-green.svg)](LICENSE)


</div>

---

## 📖 소개

**TradingAgentsX**는 실제 트레이딩 회사의 운영 방식을 시뮬레이션하는 고도화된 멀티 에이전트 AI 트레이딩 분석 시스템입니다. LangGraph를 통해 여러 전문화된 AI 에이전트(애널리스트, 리서처, 트레이더, 리스크 관리자)를 오케스트레이션함으로써 주식 시장을 다각도로 분석하고, 구조화된 토론과 협업 프로세스를 거쳐 고품질의 트레이딩 의사결정을 도출합니다.

> 💡 **원작에 대한 헌사**: 본 프로젝트는 [TauricResearch/TradingAgents](https://github.com/TauricResearch/TradingAgents)를 기반으로 개선 및 확장되었습니다.

### 🎯 핵심 기능

| 기능                     | 설명                                                            |
| ------------------------ | --------------------------------------------------------------- |
| 🤖 **멀티 에이전트 협업 아키텍처** | 13명의 전문화된 AI 에이전트(애널리스트, 리서처, 트레이더, 리스크 관리)가 협업 |
| 🌐 **멀티 모델 지원**        | OpenAI, Anthropic, Gemini, Grok, DeepSeek, Qwen 등 다양한 LLM 제공자 지원 |
| 🔒 **Google OAuth 로그인** | API 설정 및 분석 이력 리포트를 클라우드에 동기화하여 멀티 디바이스 지원 |
| 📊 **미국·대만 주식 지원**    | 미국 주식(Yahoo Finance) 및 대만 주식(FinMind) 데이터 완벽 지원 |
| 📰 **멀티 소스 뉴스**        | Finnhub, Marketaux, NewsAPI, GDELT를 동시 조회하고 중복 제거 후 시간순 정렬하여 미국·대만 외 종목 뉴스도 검색 가능 |
| 💬 **소셜 심리 분석**          | StockTwits 강세/약세 비율, X, LunarCrush, Reddit 토론 열기, Hacker News, PTT 주식 게시판 |
| 📖 **Jina AI 전문 파싱**  | Jina Reader로 뉴스 및 소셜 게시물의 전문을 추출하여 AI가 제목뿐만 아니라 본문 전체를 읽도록 지원 |
| 🔑 **BYOK 모드**         | 사용자가 직접 API 키를 입력하며 프론트엔드에서 암호화 저장하여 프라이버시 보호 |
| 🛡️ **보안 보호**          | Rate Limiting, Security Headers, API Key 마스킹 |
| 📱 **반응형 디자인**        | 데스크톱 및 모바일 브라우저 지원 |
| 🐳 **Docker 배포**       | 원클릭으로 프론트엔드 및 백엔드 서비스 실행 |
| 🧠 **Embeddings 모델 선택** | sentence-transformers(로컬 무료) 또는 OpenAI embeddings 지원 |
| 💬 **AI 리포트 Q&A**        | AI 기반 질의응답 기능 지원 |
| 📊 **PDF 미리보기**           | PDF 미리보기 기능 지원 |
| 🌐 **다국어 지원**        | 번체 중국어, 영어 지원 |

---

## 🏗️ 시스템 아키텍처

> 🗺️ **인터랙티브 코드 맵**: [floorplan-tradinganentsx.up.railway.app](https://floorplan-tradinganentsx.up.railway.app/) — 확대/축소 가능한 다이어그램으로 각 서브시스템, 파일, API 엔드포인트를 시각화하며, 중국어 설명과 함께 "웹사이트에서 주식 분석을 한 번 실행하기" 단계별 가이드를 제공합니다.

### 전체 시스템 아키텍처 다이어그램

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

### 프로젝트 구조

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

## 🤖 AI 에이전트 팀

### 애널리스트 팀 (4명)

| 에이전트           | 역할     | 출력                                |
| -------------- | -------- | ----------------------------------- |
| 마켓 애널리스트     | 기술적 분석 | RSI, MACD, 볼린저 밴드, 지지/저항선 |
| 소셜 미디어 애널리스트 | 심리 평가 | StockTwits 강세/약세 비율, Reddit 토론 열기, Hacker News 및 PTT 토론 |
| 뉴스 애널리스트     | 뉴스 분석 | 멀티 소스 뉴스 요약(주요 기사 전문 포함), 이벤트 영향 평가 |
| 펀더멘털 애널리스트   | 재무 분석 | 재무제표 데이터, P/E, P/B, 수익성 지표 |

### 리포트 통합 (1명)

| 에이전트           | 역할     | 출력                                                     |
| -------------- | -------- | -------------------------------------------------------- |
| 리포트 요약 애널리스트 | 리포트 통합 | 4개 리포트를 각각 요약 후 병합: 기술적·심리·뉴스·펀더멘털별 핵심 수치 포함 |

리포트 요약 애널리스트는 4명의 애널리스트 작업이 완료된 후 실행되며, 빠른 사고 모델(Quick-think LLM)을 사용해 4개의 전체 리포트를 각각 압축(4회 병렬 호출)한 뒤 하나의 요약본으로 병합합니다. 이 과정에서 모든 숫자, 비율, 가격대는 원문 그대로 보존합니다. 강세/약세 리서처와 3명의 리스크 토론자는 4개의 전체 리포트 대신 이 요약본을 입력으로 사용하여 다중 라운드 토론의 토큰 사용량을 대폭 줄입니다. 일부 요약이 실패하더라도 해당 섹션은 원본 리포트를 대신 사용하므로 분석 흐름이 중단되지 않습니다.

### 리서치 팀 (3명)

| 에이전트       | 역할                         |
| ---------- | ---------------------------- |
| 강세 리서처 | 매수 관점 논증, 상승 촉매제 분석 |
| 약세 리서처 | 매도 관점 논증, 하락 리스크 경고 |
| 리서치 매니저   | 강세 및 약세 관점을 종합한 의사결정 |

### 트레이딩 및 리스크 팀 (5명)

| 에이전트       | 역할                       |
| ---------- | -------------------------- |
| 트레이더     | 모든 리포트를 통합하여 트레이딩 계획 수립 |
| 공격적 애널리스트 | 고위험 고수익 전략 분석       |
| 보수적 애널리스트 | 안정적·보수적 전략 및 리스크 통제 |
| 중립적 애널리스트 | 중립적·균형 잡힌 전략 평가           |
| 리스크 매니저   | 리스크 관리 종합 의사결정 및 최종 권고 |

---

## 📰 뉴스 및 소셜 데이터 소스

뉴스 애널리스트와 소셜 미디어 애널리스트는 여러 소스를 동시에 조회하며, 단일 소스가 실패해도 다른 소스에 영향을 미치지 않습니다. 리포트 말미에는 각 소스별 데이터 수집 여부를 명시하는 '데이터 소스 상태'가 포함되며, 데이터가 없는 상태에서 AI가 결론을 지어내지 않습니다.

### 뉴스

| 소스 | 범위 | 키 필요 여부 | 비용 |
| ---- | -------- | -------- | ---- |
| [Finnhub](https://finnhub.io/register) | 미국 및 북미 상장 기업 뉴스 | 필요 | 무료 플랜으로 충분 |
| [Marketaux](https://www.marketaux.com/register) | 글로벌 금융 뉴스, 기사별 감성 점수 포함 | 필요 | 무료 플랜 일 100회 |
| [NewsAPI.org](https://newsapi.org/register) | 기업명 기반 글로벌 미디어 검색 | 필요 | 무료 플랜은 개발 용도 한정, 기사 24시간 지연 |
| GDELT | 글로벌 뉴스 인덱스, 미국·대만 외 시장에 특히 유용 | 불필요 | 무료(5초당 1회 제한) |
| FinMind | 대만 주식 뉴스, 공시, 기관 동향 | 필요 | 무료 플랜으로 충분 |

### 소셜

| 소스 | 범위 | 키 필요 여부 | 비용 |
| ---- | -------- | -------- | ---- |
| ApeWisdom | Reddit 종목별 토론 열기 순위(미국 주식) | 불필요 | 무료 |
| Hacker News | 테크 커뮤니티 토론 및 댓글, 기술·반도체 종목에 적합 | 불필요 | 무료 |
| PTT 주식 게시판 | 대만 주식 개인 투자자 토론 | 불필요 | 무료 |
| [Reddit API](https://www.reddit.com/prefs/apps) | Reddit 게시물 | 필요(서버 환경 변수) | 무료 |
| StockTwits([Apify](https://console.apify.com/settings/integrations) 경유) | 미국 주식 개인 투자자 게시물, 사용자 지정 강세/약세 태그 포함 | 필요 | 사용량 기반 과금, 1,000건당 약 $0.03 USD |
| X([Apify](https://console.apify.com/settings/integrations) 경유) | X(Twitter) 게시물 | 필요 | Apify 유료 플랜 필요, 1,000건당 약 $0.40 USD |
| [LunarCrush](https://lunarcrush.com/developers/api/authentication) | X, Reddit, YouTube, TikTok 소셜 지표 | 필요 | 소셜 엔드포인트는 유료 플랜 필요 |

### Jina AI 전문 파싱

[Jina AI Reader](https://jina.ai/reader/)는 뉴스 URL을 깔끔한 본문 텍스트로 변환하여 AI가 제목만이 아니라 기사 전문을 읽을 수 있게 해줍니다. URL이 포함된 모든 소스에서 활용됩니다(상위 뉴스 3건, PTT 상위 게시물 2건, Hacker News 토론의 원문 기사, Reddit/StockTwits/X 게시물에 공유된 외부 링크, OpenAI 웹 검색 인용 기사). API 키 없이도 사용할 수 있으며(분당 약 20회), Jina 키를 입력하면 속도가 빨라지고 Jina 검색으로 Reddit 및 X 게시물도 찾을 수 있습니다.

### 조회 순서

- **뉴스:** 집계 소스(GDELT + Finnhub, Marketaux, NewsAPI 무료 플랜) → Google 뉴스 → FinMind → Alpha Vantage → OpenAI 웹 검색. 앞 단계에서 데이터를 확보하면 다음 단계는 호출하지 않습니다.
- **소셜:** 무료 소스(ApeWisdom, Hacker News, PTT, Reddit)를 먼저 동시 조회하며, 이 중 하나라도 실질적인 데이터가 있으면 유료 소스(StockTwits, X, LunarCrush, Jina 검색)는 호출하지 않습니다.
- 모든 소스에서 데이터를 얻지 못한 경우, 소셜 애널리스트는 짧은 안내 문단만 작성하고 심리 지표는 중립으로 처리합니다.

---

## 🚀 빠른 시작

### 사전 요구 사항

- **Python** 3.10+
- **Node.js** 18.x+ 또는 **Bun** 1.x+

### 필요한 API 키

| API                   | 용도           | 발급 URL                                     |
| --------------------- | -------------- | -------------------------------------------- |
| OpenAI                | GPT 모델       | https://platform.openai.com/api-keys         |
| Alpha Vantage(선택) | 미국 주식 펀더멘털 데이터 | https://www.alphavantage.co/support/#api-key |
| FinMind(선택)       | 대만 주식 데이터       | https://finmindtrade.com/                    |
| Finnhub(선택)       | 뉴스           | https://finnhub.io/register                  |
| Marketaux(선택)     | 뉴스 및 감성 점수 | https://www.marketaux.com/register           |
| NewsAPI.org(선택)   | 뉴스           | https://newsapi.org/register                 |
| Jina AI(선택)       | 전문 추출, 소셜 검색 | https://jina.ai/reader/                  |
| Apify(선택)         | StockTwits, X 게시물 | https://console.apify.com/settings/integrations |
| LunarCrush(선택)    | 소셜 지표       | https://lunarcrush.com/developers/api/authentication |

뉴스 및 소셜 API 키는 모두 선택 사항이며, 웹 페이지 우측 상단의 '설정'에서 입력하거나(설정 페이지 각 항목에 발급 링크 포함) 배포자가 서버 환경 변수(`FINNHUB_API_KEY`, `MARKETAUX_API_KEY`, `NEWSAPI_API_KEY`, `JINA_API_KEY`, `APIFY_API_TOKEN`, `LUNARCRUSH_API_KEY`, `REDDIT_CLIENT_ID`/`REDDIT_CLIENT_SECRET`)로 지정해 모든 사용자가 공유할 수 있습니다. 웹에서 입력한 키가 서버 설정보다 우선 적용됩니다. 전체 목록은 `.env.example`을 참고하세요.

### 설치 단계

#### 1️⃣ 저장소 복제

```bash
git clone https://github.com/Yao920127/TradingAgentsX.git
cd TradingAgentsX
```

#### 2️⃣ 백엔드 설정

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

백엔드 서비스:

- API: http://localhost:8000
- Swagger 문서: http://localhost:8000/docs

#### 3️⃣ 프론트엔드 설정

```bash
# 安裝依賴（從專案根目錄執行）
bun install --cwd frontend

# 啟動開發伺服器
bun run --cwd frontend dev
```

프론트엔드 앱: http://localhost:3000

#### 4️⃣ 터미널 인터페이스 (TUI, 선택 사항)

웹 인터페이스 외에도 터미널에서 직접 분석을 실행할 수 있습니다. TUI는 [Textual](https://github.com/Textualize/textual)로 구축되었으며 `uv pip install -e .` 실행 시 함께 설치됩니다.

```bash
# 確保已完成後端設置並啟用虛擬環境
source ~/tradingagentsx/bin/activate

# 啟動 TUI
python -m tui.main
```

- 설정 화면에서 시장, 종목 코드, 애널리스트 팀, LLM 및 임베딩 모델을 선택합니다. API 키를 비워 두면 `.env`의 설정을 사용합니다.
- '분석 시작'을 누르면 각 에이전트의 진행 상황, 메시지, 도구 호출 및 현재 리포트가 실시간으로 표시됩니다.
- 완료 후 최종 의사결정(매수 / 매도 / 보유)이 표시되며, `q`를 눌러 종료할 수 있습니다.

---

## 🧩 Claude Code / Claude Skill

12명의 애널리스트 전체 워크플로(데이터 수집 → 애널리스트 4명 → 강세/약세 토론 → 리스크 토론 → 최종 의사결정 → PDF)를 Skill로 패키징했습니다. 실행 중인 모델 자체(Claude, Gemini 등)가 에이전트 역할을 수행하므로 별도의 LLM API 키가 필요하지 않습니다. 종목 코드와 날짜만 입력하면 됩니다(예: "NVDA 2026-11-26 분석해 줘" 또는 "2330 2026-11-26 분석").

### Claude Code (plugin)

Claude Code 대화창에 **한 줄씩 붙여넣어 실행**하세요:

1. marketplace 추가:

```
/plugin marketplace add Yao920127/TradingAgentsX
```

2. plugin 설치:

```
/plugin install tradingagentsx@tradingagentsx
```

**또는 일반 터미널에서 실행:**

```bash
claude plugin marketplace add Yao920127/TradingAgentsX
```

```bash
claude plugin install tradingagentsx@tradingagentsx
```

**새 버전으로 업데이트(기존 삭제 불필요)** 시 Claude Code 대화창에 한 줄씩 입력:

```
/plugin marketplace update tradingagentsx
```

```
/plugin update tradingagentsx@tradingagentsx
```

또는 일반 터미널에서 실행:

```bash
claude plugin marketplace update tradingagentsx
```

```bash
claude plugin update tradingagentsx@tradingagentsx
```

업데이트 후 새 버전을 불러오려면 **Claude Code를 재시작**해야 합니다. `/plugin`으로 버전을 확인하거나 터미널에서 이 skill만 조회할 수 있습니다:

```bash
claude plugin list | grep -A3 "tradingagentsx@tradingagentsx"
```

(`claude plugin list`는 plugin 이름을 인자로 받지 않으므로 뒤에 이름을 붙여도 전체 목록이 출력됩니다. 따라서 `grep`으로 필터링해야 합니다.) 여전히 구버전에 머물러 있다면 제거 후 재설치하세요:

```bash
claude plugin uninstall tradingagentsx@tradingagentsx
```

```bash
claude plugin install tradingagentsx@tradingagentsx
```

### npx로 설치 (skills CLI; Claude Code, Codex, Cursor, OpenCode 등)

Node.js 22.20 이상이 필요합니다. 명령어는 본 저장소의 `plugins/`에서 사전 빌드된 버전(프롬프트, vendor 및 번체 중국어 폰트 포함)을 가져옵니다.

**설치**(기본값은 현재 프로젝트에 설치되며, 실행 후 설치할 에이전트를 선택합니다):

```bash
npx skills add Yao920127/TradingAgentsX --skill tradingagentsx-analyze
```

전역 설치(모든 프로젝트에서 사용 가능)하려면 `-g`를 추가하세요:

```bash
npx skills add Yao920127/TradingAgentsX --skill tradingagentsx-analyze -g
```

실행 후 어떤 에이전트(Claude Code, Codex, Cursor, OpenCode 등)에 설치할지 대화형으로 묻기 때문에 사전에 지정할 필요가 없습니다.

**목록 조회 및 업데이트 확인**:

```bash
npx skills list
```

```bash
npx skills check
```

**업데이트**(이름 지정; `-p`는 프로젝트만, `-g`는 전역만 업데이트, `-y`는 확인 생략):

```bash
npx skills update tradingagentsx-analyze
```

**삭제**(`-g`는 전역 삭제, `-a`는 특정 에이전트 한정, `-y`는 확인 생략):

```bash
npx skills remove tradingagentsx-analyze
```

```bash
npx skills remove tradingagentsx-analyze -g
```

> 설치 경로: Claude Code는 `.claude/skills/`(전역 `~/.claude/skills/`), 기타 에이전트는 대부분 `.agents/skills/`입니다. 스크립트 모드의 의존성 패키지는 해당 디렉터리 내 `requirements.txt`에 대해 `pip install -r`을 실행해 설치하세요.

**스크립트 모드 의존성 및 키 (선택 사항)**

```bash
pip install -r ~/.claude/plugins/.../skills/tradingagentsx-analyze/requirements.txt
```

대만 주식은 `FINMIND_API_TOKEN` 환경 변수가 필요하며, 미국 주식 뉴스는 `FINNHUB_API_KEY` / `MARKETAUX_API_KEY` / `NEWSAPI_API_KEY`를 설정할 수 있습니다. 키가 누락된 경우 해당 항목은 '데이터 공백'으로 표시되며 Claude가 자체 검색으로 보완합니다.

### Claude app

**Claude app(zip 다운로드 후 업로드)**: [tradingagentsx-analyze.zip 다운로드](https://github.com/Yao920127/TradingAgentsX/releases/latest/download/tradingagentsx-analyze.zip)(약 12 MB, 번체 중국어 폰트 포함) 후 설정 → 기능 → Skills에서 업로드하세요. 전체 버전은 [Releases](https://github.com/Yao920127/TradingAgentsX/releases)에서 확인할 수 있습니다. Claude app 컨테이너는 외부 데이터 소스에 직접 연결할 수 없으므로 Claude가 내장 웹 도구를 사용해 데이터를 수집합니다.

### 질문 방법

자연어로 바로 요청할 수 있으며, 종목 코드와 날짜는 필수이고 나머지는 기본값이 적용됩니다:

```
分析 NVDA 2026-11-26
分析 2330 2026-11-26，研究深度 1
分析 5274 2026-11-26（上櫃），研究深度 3
analyze NVDA on 2026-11-26, depth 2, in English
分析 NVDA 2026-11-26，只要技術面和新聞
```

| 파라미터 | 설명 | 기본값 |
| ---- | ---- | ---- |
| 종목 코드 | 미국 주식은 `NVDA` 등, 대만 주식은 숫자 코드(예: `2330`) | 필수 |
| 날짜 | `YYYY-MM-DD`, 해당 날짜 이전의 데이터만 사용 | 오늘 |
| 시장 | 미국 주식 / 대만 상장(`twse`) / 대만 장외(`tpex`). 대만 숫자 코드는 기본 상장(`twse`)이며 장외(`tpex`)인 경우 명시 필요 | 자동 판별 |
| 언어 | 번체 중국어로 질문하면 번체 중국어 리포트, 영어로 질문하면 영어 리포트 생성 | 질문 언어에 따름 |
| 리서치 깊이 | 1–5, 아래 표 참조 | 3 |
| 애널리스트 | 기술적 분석, 소셜, 뉴스, 펀더멘털 중 복수 선택 가능(최소 1명), 웹 버전의 '애널리스트 팀' 체크박스와 동일. 선택하지 않은 항목은 데이터 수집 및 작성을 생략하며 결론에도 포함되지 않음. 주가 추이 차트는 항상 포함됨 | 전체 4명 |

### 사용 가능한 데이터

| 데이터 | Claude Code (스크립트 모드) | Claude app (웹 도구 모드) |
| ---- | ---- | ---- |
| 미국 주가 | Yahoo Finance | Claude 내장 브라우저로 Yahoo Finance 조회 |
| 대만 주가 | FinMind(`FINMIND_API_TOKEN` 필요) | FinMind 공개 JSON |
| 기술적 지표 | 로컬 계산: 50/200일 이동평균선, 10일 EMA, MACD, RSI, 볼린저 밴드, ATR, VWMA, MFI | 좌동 |
| 펀더멘털 | 미국: Alpha Vantage 또는 yfinance / 대만: FinMind | 실적 보도자료, SEC 공시 문서, FinMind |
| 뉴스 | 미국: Finnhub/Marketaux/NewsAPI(자체 키) / 대만: FinMind | Claude 웹 검색 |
| 소셜 | 무료 소스: ApeWisdom, Hacker News, PTT | Claude 웹 검색 |

특정 유형의 데이터를 가져오지 못한 경우 리포트에 '데이터 공백'으로 표시되며, Claude가 먼저 자체 검색으로 보완하고 출처를 표기합니다. 보완이 불가능하면 이를 명확히 밝히고 결론의 확신도를 낮추며 임의로 지어내지 않습니다. 가격 데이터는 완전한 일봉 데이터가 필수이며, 변환 후 건수 및 수치 검증을 통과해야 다음 단계로 진행합니다.

### 리서치 깊이

깊이는 강세/약세 토론과 리스크 토론의 발언 횟수를 결정합니다. 깊이가 깊을수록 분석이 상세해지지만 소요 시간과 토큰 사용량도 늘어납니다. 토론 단계는 반드시 수행되며 생략되지 않습니다.

| 깊이 | 강세/약세 토론 | 리스크 토론 | 독립 작성 횟수 | 권장 용도 |
| ---- | -------- | -------- | ------------ | ---- |
| 1 | 2회 발언 | 3회 발언 | 약 19회 | 빠른 확인(Claude Code 실측 약 8분) |
| 2 | 4회 | 6회 | 약 24회 | 일상적인 사용 |
| 3(기본값) | 6회 | 9회 | 약 29회 | 완전한 토론 |
| 4 | 8회 | 12회 | 약 34회 | 중요한 의사결정 전 |
| 5 | 10회 | 15회 | 약 39회 | 가장 상세함, 소요 시간 최장 |

> 출력 결과는 리서치 참고용이며 투자 자문이 아닙니다.

**실행 화면**

Claude Code(터미널)에서 SKHY를 분석하고 완료 후 최종 의사결정, 데이터 공백, PDF 경로를 보고하는 화면:

![Claude Code 실행 화면](web_screenshot/skill.png)

Claude app에서 NVDA를 분석하고 우측 패널에서 생성된 PDF 리포트를 바로 미리보기하는 화면:

![Claude app 실행 화면](web_screenshot/skill2.png)

### 메인테이너

직접 zip 패키지 생성(`dist/tradingagentsx-analyze.zip` 출력):

```bash
python scripts/build_skill.py
```

프롬프트, `pdf_generator.py`, dataflows 또는 `skill-src/`를 수정한 후에는 plugin을 다시 빌드하고 `plugins/tradingagentsx/`를 커밋하세요(테스트에서 동기화 여부를 검증합니다):

```bash
python scripts/build_skill.py --plugin
```

## 🐳 Docker 배포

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

서비스 포트:

- 백엔드: http://localhost:8000
- 프론트엔드: http://localhost:3000

---

## 🔒 보안 기능

### 로컬 개발 vs 프로덕션 환경

| 기능         | 로컬 개발 (localhost) | 프로덕션 환경 (Railway 등) |
| ------------ | -------------------- | --------------------- |
| Google 로그인  | 선택 사항(미설정 가능) | 활성화 권장           |
| 데이터 자동 삭제 | ❌ 삭제되지 않음      | ✅ 비로그인 상태에서 이탈 시 삭제 |
| PostgreSQL   | 선택 사항            | 필수                  |
| API 설정 저장 | 영구 보관            | 로그인 후 클라우드 동기화 |
| 이력 리포트 저장 | 영구 보관            | 로그인 후 클라우드 동기화 |

### 프론트엔드 보안

- **API Key 암호화 저장** - AES-GCM으로 localStorage의 민감한 데이터 암호화
- **자동 삭제(프로덕션 전용)** - 비로그인 사용자가 페이지를 떠날 때 로컬 데이터 자동 삭제
- **Safari 터치 최적화** - iOS Safari의 터치 이벤트 문제 수정

### 백엔드 보안

- **Rate Limiting** - 분당 30회 요청 제한
- **Security Headers** - X-Content-Type-Options, X-Frame-Options 등 적용
- **민감 데이터 마스킹** - 로그에서 API Key 자동 마스킹
- **CORS 설정** - 크로스 오리진 요청 출처 제한

### 클라우드 동기화

- **Google OAuth 2.0** - 안전한 서드파티 로그인
- **JWT Token** - 무상태(Stateless) 인증
- **클라우드 백업** - API 설정 및 이력 리포트를 서버에 동기화

---

## 📱 사용 가이드

### 1. API 키 구성

우측 상단의 '설정' 버튼을 클릭하여 API 키를 입력합니다. 각 입력란 아래에 발급 URL이 안내되어 있으며, 뉴스 및 소셜 데이터 키는 모두 선택 사항이므로 입력하지 않아도 무료 소스를 이용할 수 있습니다.

### 2. 분석 파라미터 선택

- **시장 유형**: 미국 주식 / 대만 상장 / 대만 장외(TPEx)
- **종목 코드**: 예: NVDA, 2330
- **애널리스트 팀**: 필요한 애널리스트 선택
- **리서치 깊이**: 얕음(빠름) / 보통 / 깊음(상세)
- **LLM 모델**: 빠른 사고 모델 + 깊은 사고 모델

### 3. 분석 실행

'분석 실행'을 클릭하고 1~5분 정도 기다립니다(리서치 깊이에 따라 다름).

### 4. 결과 확인

- **트레이딩 의사결정 요약** - BUY / SELL / HOLD 권고
- **주가 추이 차트** - 선 차트 / 캔들스틱 차트 전환
- **12명 에이전트 리포트** - 탭을 클릭하여 상세 분석 확인

### 5. 저장 및 다운로드

- **리포트 저장** - 로컬 / 클라우드에 저장
- **PDF 리포트 다운로드** - 전체 PDF 분석 리포트 내보내기

### 📄 샘플 리포트

전체 PDF 분석 리포트 샘플을 확인해 보세요:

📥 **[AVGO 브로드컴 분석 리포트 (2026-11-25)](report/zh_tw/AVGO_Report_2026-11-25.pdf)**

---

## 🔌 API 문서

### 헬스 체크

```bash
GET /api/health
```

### 분석 실행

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

### 작업 상태 조회

```bash
GET /api/task/{task_id}
```

전체 문서: http://localhost:8000/docs

---

## 🛠️ 기술 스택

### 백엔드

| 기술                 | 용도                   |
| -------------------- | ---------------------- |
| FastAPI              | 비동기 웹 프레임워크   |
| LangGraph            | 멀티 에이전트 워크플로 오케스트레이션 |
| LangChain            | LLM 애플리케이션 개발  |
| ChromaDB             | 벡터 데이터베이스(메모리 시스템) |
| PostgreSQL           | 사용자 데이터 저장     |
| SQLAlchemy + asyncpg | 비동기 데이터베이스 ORM |
| Pydantic             | 데이터 검증            |

### 프론트엔드

| 기술         | 용도           |
| ------------ | -------------- |
| Next.js 16   | React 풀스택 프레임워크 |
| TypeScript   | 정적 타입      |
| Tailwind CSS | 스타일 프레임워크 |
| shadcn/ui    | UI 컴포넌트 라이브러리 |
| Dexie.js     | IndexedDB 래퍼 |
| Recharts     | 데이터 시각화  |

---

## 📸 애플리케이션 스크린샷

### 홈 화면

![홈 화면](web_screenshot/1.png)

---

### API 설정 페이지

![API 설정 페이지](web_screenshot/2.png)

---

### 작업 설정 페이지

![작업 설정 페이지](web_screenshot/3.png)

---
### 분석 이력

![분석 이력](web_screenshot/4.png)

---

### 12명 애널리스트 리포트

![12명 애널리스트 리포트](web_screenshot/5.png)
![12명 애널리스트 리포트](web_screenshot/5_1.png)
![12명 애널리스트 리포트](web_screenshot/5_2.png)

---

### PDF 리포트 미리보기 및 다운로드

![PDF 리포트 미리보기 및 다운로드](web_screenshot/6.png)

---

### 리포트 AI Q&A

![리포트 AI Q&A](web_screenshot/7.png)

---

## 🙏 감사의 말

- [TauricResearch/TradingAgents](https://github.com/TauricResearch/TradingAgents) - 원본 프로젝트
- [LangChain](https://github.com/langchain-ai/langchain) - LLM 애플리케이션 프레임워크
- [LangGraph](https://github.com/langchain-ai/langgraph) - 멀티 에이전트 오케스트레이션
- [FastAPI](https://github.com/tiangolo/fastapi) - Web 프레임워크
- [Next.js](https://github.com/vercel/next.js) - React 프레임워크
- [shadcn/ui](https://github.com/shadcn/ui) - UI 컴포넌트 라이브러리

---

## 📄 라이선스

본 프로젝트는 Apache 2.0 라이선스를 따릅니다. 자세한 내용은 [LICENSE](LICENSE) 파일을 참고하세요.
