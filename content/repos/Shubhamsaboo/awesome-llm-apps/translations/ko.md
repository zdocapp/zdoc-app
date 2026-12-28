<a name="top"></a>
<h1 align="center">
  <a href="docs/gallery/adaptive/awesome-llm-apps-150k.svg"><img src="docs/gallery/adaptive/awesome-llm-apps-150k.svg" width="100%" alt="Awesome LLM Apps. AI 에이전트, 스킬 및 RAG 앱. GitHub 스타 15만 개."></a>
</h1>

<div align="center">

Gemini, OpenAI GPT, Claude 및 오픈소스 모델로 구축한 AI 에이전트, 스킬 및 RAG 앱 모음.

**100% 무료 오픈소스.** 클론하고, 배포하고, 자유롭게 상용화하세요.

[🚀 빠른 시작](#-quick-start) · [📂 모든 템플릿](#-browse-all-templates) · [📖 튜토리얼](https://www.theunwindai.com)

</div>

## 주요 프로젝트

<table>
  <tr>
    <td align="center" width="33%" valign="top">
      <a href="voice_ai_agents/excaliflow_live/"><img src="docs/gallery/adaptive/excaliflow.svg" alt="ExcaliFlow Live는 음성을 편집 가능한 다이어그램으로 변환합니다"></a><br>
      <a href="voice_ai_agents/excaliflow_live/"><sub><b>ExcaliFlow Live</b></sub></a>
    </td>
    <td align="center" width="33%" valign="top">
      <a href="voice_ai_agents/insurance_claim_live_agent_team/"><img src="docs/gallery/adaptive/insurance-claim-live-team.svg" alt="손해사정사가 검토할 보험 청구 내역을 수집합니다"></a><br>
      <a href="voice_ai_agents/insurance_claim_live_agent_team/"><sub><b>Insurance Claim Live Agent Team</b></sub></a>
    </td>
    <td align="center" width="33%" valign="top">
      <a href="plugins/open-capture/"><img src="docs/gallery/adaptive/open-capture.svg" alt="풀 리퀘스트를 위한 UI 변경 사항을 녹화합니다"></a><br>
      <a href="plugins/open-capture/"><sub><b>Open Capture</b></sub></a>
    </td>
  </tr>
  <tr>
    <td align="center" width="33%" valign="top">
      <a href="agent_skills/self-improving-agent-skills/"><img src="docs/gallery/adaptive/self-improving-agent-skills.svg" alt="스킬과 수정 버전을 비교합니다"></a><br>
      <a href="agent_skills/self-improving-agent-skills/"><sub><b>Self-Improving Agent Skills</b></sub></a>
    </td>
    <td align="center" width="33%" valign="top">
      <a href="advanced_ai_agents/multi_agent_apps/agent_teams/ai_pr_review_agent_team/"><img src="docs/gallery/adaptive/openbot-pr-review-team.svg" alt="풀 리퀘스트를 테스트하고 리뷰가 필요한 항목을 표시합니다"></a><br>
      <a href="advanced_ai_agents/multi_agent_apps/agent_teams/ai_pr_review_agent_team/"><sub><b>OpenBot Proactive AI Agent</b></sub></a>
    </td>
    <td align="center" width="33%" valign="top">
      <a href="always_on_agents/always_on_hn_briefing_agent/"><img src="docs/gallery/adaptive/always-on-hn-briefing.svg" alt="아침 다이제스트용 기사의 순위를 매깁니다"></a><br>
      <a href="always_on_agents/always_on_hn_briefing_agent/"><sub><b>Always-on HN Briefing Agent</b></sub></a>
    </td>
  </tr>
</table>

## 🚀 빠른 시작

코딩 에이전트에 Project Graveyard 스킬을 설치하세요:

```bash
npx skills add https://github.com/Shubhamsaboo/awesome-llm-apps/tree/main/agent_skills/project-graveyard
```

그런 다음 이렇게 물어보세요: *"왜 나는 항상 사이드 프로젝트를 끝내지 못할까?"*

또는 [ExcaliFlow Live](voice_ai_agents/excaliflow_live/)(Node.js 22+)를 실행해 보세요. `http://127.0.0.1:4188`을 열면 바로 그릴 수 있으며, 음성 기능을 쓰려면 `.env`에 `GEMINI_API_KEY`를 설정하세요(API 사용 시 비용이 발생할 수 있습니다).

```bash
git clone https://github.com/Shubhamsaboo/awesome-llm-apps.git
cd awesome-llm-apps/voice_ai_agents/excaliflow_live
npm install
npm start
```

> 📬 매주 새 템플릿이 추가됩니다. [Unwind AI에서 이메일로 받아보기](https://www.theunwindai.com).

## 📂 모든 템플릿 둘러보기

### 🧩 Agent Skills

*명령어 한 줄로 스킬을 설치하고 일상 언어로 요청하세요. [모든 스킬 보기 →](agent_skills/)*

*   [⚰️ Project Graveyard](agent_skills/project-graveyard/) - 방치된 사이드 프로젝트와 중단 이유, 되살릴 프로젝트를 찾아냄
*   [👁️ First Reader](agent_skills/first-reader/) - 독자가 초안을 읽는 과정을 시뮬레이션해 읽기를 멈추는 지점을 표시
*   [🔭 Scope Creep Detector](agent_skills/scope-creep-detector/) - diff에서 원래 의도를 벗어난 변경 사항을 탐지
*   [🏺 Commit Archaeologist](agent_skills/commit-archaeologist/) - git 히스토리를 바탕으로 특정 코드가 존재하는 이유를 재구성
*   [🩺 Dependency Doctor](agent_skills/dependency-doctor/) - 매니페스트에서 버전 미고정, 구식, 충돌 패키지를 점검
*   [🧠 Advisor Orchestrator Worker](agent_skills/advisor-orchestrator-worker/) - 더 강력한 모델을 어드바이저로 두고 병렬 워커를 실행
*   [🎙️ Thinking Out Loud](agent_skills/thinking-out-loud/) - 음성 메모를 브리프로 정리해 승인 후 에이전트가 실행하도록 함
*   [🧾 Notary](agent_skills/notary/) - 에이전트가 보고하는 모든 숫자에 검증 가능한 출처를 제시하도록 강제
*   [📨 Shift Brief](agent_skills/shift-brief/) - 팀원의 에이전트가 바로 이어받을 수 있도록 작업과 파일을 패키징
*   [♾️ Self-Improving Agent Skills](agent_skills/self-improving-agent-skills/) - Gemini와 Google ADK로 스킬을 테스트하고 자동 개선

### 🔌 코딩 에이전트 플러그인

*스킬, CLI, MCP 서버를 하나로 묶은 Antigravity, Claude Code, Codex, Cursor용 플러그인.*

*   [🎬 Open Capture](plugins/open-capture/) - UI 변경 사항을 녹화하고 풀 리퀘스트용 데모 영상으로 편집

### 🧰 독립 실행형 앱 및 도구

*별도 수정 없이 바로 사용할 수 있는 웹 앱, 브라우저 확장 프로그램 및 에이전트 플레이북.*

*   [🎨 ExcaliFlow Live](voice_ai_agents/excaliflow_live/) - Gemini Live를 사용해 말하는 동안 편집 가능한 다이어그램을 실시간 생성
*   [🪡 Needle](advanced_llm_apps/needle/) - TypeSafe Jev로 웹페이지를 의미 기반으로 검색하고 최적의 문장을 강조 표시
*   [🌀 Ripple](advanced_llm_apps/ripple/) - TypeSafe Jev로 Google 문서 편집 시 함께 수정해야 할 부분을 탐색
*   [📺 Take Back Your TV](advanced_llm_apps/take-back-your-tv/) - 스마트 TV의 광고 가득한 홈 화면을 내 사진으로 교체

### 🌱 입문용 AI 에이전트

*CSV 파일이나 여행 계획부터 시작해 실적 발표와 공공 기록 분석까지 단계적으로 확장해 보세요.*

*   [📊 AI Data Analysis Agent](starter_ai_agents/ai_data_analysis_agent/) - 모든 CSV 또는 Excel 파일에 대해 일상 언어로 질문하고 분석
*   [🛫 AI Travel Agent](starter_ai_agents/ai_travel_agent/) - OpenAI 또는 로컬 모델로 일자별 여행 일정을 계획
*   [💸 AI x402 Paying Agent](starter_ai_agents/ai_x402_paying_agent/) - 구독 없이 자체 지갑에서 호출당 데이터 비용을 직접 결제
*   [🔄 Mixture of Agents](starter_ai_agents/mixture_of_agents/) - 여러 LLM에 동일한 질문을 던지고 답변을 종합
*   [🔍 OpenAI Research Agent](starter_ai_agents/openai_research_agent/) - 여러 에이전트로 주제를 조사하고 출처가 포함된 보고서 작성
*   [🛡️ AI Agent Governance](advanced_ai_agents/single_agent_apps/ai_agent_governance/) - 각 에이전트 작업을 허용, 차단 또는 사람에게 승인 요청
*   [🏚️ AI Home Renovation Agent](advanced_ai_agents/multi_agent_apps/ai_home_renovation_agent/) - 방 사진을 리모델링 계획과 Nano Banana Pro 렌더링으로 변환
*   [🧠 DevPulse AI](advanced_ai_agents/multi_agent_apps/devpulse_ai/) - GitHub, arXiv, Hacker News 신호를 점수화해 하나의 다이제스트로 요약
*   [💼 AI VC Due Diligence Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/ai_vc_due_diligence_agent_team/) - 스타트업을 조사하고 투자 분석 보고서 작성
*   [🤝 AI Consultant Agent](advanced_ai_agents/single_agent_apps/ai_consultant_agent/) - 웹에서 시장을 조사하고 전략을 제안
*   [🏗️ AI System Architect Agent](advanced_ai_agents/single_agent_apps/ai_system_architect_r1/) - DeepSeek R1과 Claude로 소프트웨어 아키텍처를 검토
*   [💰 AI Financial Coach Agent](advanced_ai_agents/multi_agent_apps/ai_financial_coach_agent/) - 예산, 부채, 저축을 분석해 재무 계획을 수립
*   [🎬 AI Movie Production Agent](advanced_ai_agents/single_agent_apps/ai_movie_production_agent/) - 아이디어를 바탕으로 대본 개요와 캐스팅 안을 제안
*   [📈 AI Investment Agent](advanced_ai_agents/single_agent_apps/ai_investment_agent/) - Yahoo Finance 데이터와 기업 뉴스로 종목 비교
*   [📡 Earnings Call Analyst Agent](advanced_ai_agents/single_agent_apps/earnings_call_analyst_agent/) - YouTube 실적 발표 영상을 재생에 맞춰 실시간 분석
*   [🏋️‍♂️ AI Health & Fitness Agent](advanced_ai_agents/single_agent_apps/ai_health_fitness_agent/) - 목표에 맞춘 식단 및 운동 계획 수립
*   [🚀 AI Product Launch Intelligence Agent](advanced_ai_agents/multi_agent_apps/product_launch_intelligence_agent/) - 경쟁사의 제품 출시 방식을 분석
*   [🕵️ AI Fraud Investigation Agent](advanced_ai_agents/single_agent_apps/ai_fraud_investigation_agent/) - 공공 기록이 앞뒤가 맞지 않는 보육 시설을 탐지
*   [🗞️ AI Journalist Agent](advanced_ai_agents/single_agent_apps/ai_journalist_agent/) - 모든 주제에 대해 조사, 기사 작성 및 편집 수행
*   [💚 AI Mental Wellbeing Agent](advanced_ai_agents/multi_agent_apps/ai_mental_wellbeing_agent/) - 에이전트 팀과 함께 정신 건강 지원 계획 수립
*   [📑 AI Meeting Agent](advanced_ai_agents/single_agent_apps/ai_meeting_agent/) - 회의 배경 자료, 업계 인사이트 및 전략 준비
*   [🧬 AI Self-Evolving Agent](advanced_ai_agents/multi_agent_apps/ai_self_evolving_agent/) - EvoAgentX로 목표를 코드로 구현한 뒤 검증하고 수정
*   [👨🏻‍💼 AI Sales Intelligence Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/ai_sales_intelligence_agent_team/) - 실시간 경쟁사 조사를 바탕으로 영업 배틀카드 생성

### ⏰ 상시 실행 에이전트

*일정에 따라 백그라운드에서 실행되며 확인이 필요한 사항만 보고합니다.*

*   [📰 Always-on Hacker News Briefing Agent](always_on_agents/always_on_hn_briefing_agent/) - 순위가 매겨진 일일 브리핑을 Slack이나 이메일로 발송
*   [📡 Release Radar Agent](always_on_agents/release_radar_agent/) - 호환성 파괴 변경, 보안 패치, 주요 의존성 릴리스를 알림

### 🤝 멀티 에이전트 팀

*여러 에이전트가 각자의 역할을 맡아 하나의 작업을 분담합니다.*

*   [🟢 Antigravity SDK Agent Fleet](advanced_ai_agents/multi_agent_apps/agent_substrate_fleet/) - 100개의 에이전트가 20개의 워커를 공유하며 파일을 유지하는 방식 시연
*   [🧲 AI Competitor Intelligence Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/ai_competitor_intelligence_agent_team/) - 경쟁사 웹사이트를 상세 분석 보고서로 변환
*   [🎨 AI Game Design Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/ai_game_design_agent_team/) - 전문 디자인 팀과 함께 게임 콘셉트 개발
*   [👨‍⚖️ AI Legal Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/ai_legal_agent_team/) - 클라우드 또는 로컬에서 계약서 검토 및 법적 전략 수립
*   [💼 AI Recruitment Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/ai_recruitment_agent_team/) - 이력서 심사, 회신 초안 작성 및 면접 일정 조율
*   [🏠 AI Real Estate Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/ai_real_estate_agent_team/) - 매물 탐색, 시장 분석 및 추천 옵션 제시
*   [💻 Multimodal Coding Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/multimodal_coding_agent_team/) - 사진 속 코딩 문제를 풀고 코드를 실행
*   [🖌️ Multimodal UI/UX Feedback Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/multimodal_uiux_feedback_agent_team/) - 랜딩 페이지를 비평하고 개선된 버전 제작
*   [🌏 AI Travel Planner Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/ai_travel_planner_agent_team/) - 항공편, 호텔, 액티비티, 예산을 통합 계획
*   [⚖️ LLM Panel Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/llm_panel_agent_team/) - 세 모델이 diff를 개별 검토한 뒤 토론 진행
*   [🔍 AI PR Review Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/ai_pr_review_agent_team/) - 매주 OpenBot에서 저장소의 새 PR을 클론해 테스트

### 🔊 음성 AI 에이전트

*듣고 말하며, 경우에 따라 카메라를 통해 화면을 볼 수도 있는 에이전트.*

*   [🎧 AI Audio Tour Agent](voice_ai_agents/ai_audio_tour_agent/) - 위치와 관심사에 맞춘 음성 도보 투어 생성
*   [📞 Customer Support Voice Agent](voice_ai_agents/customer_support_voice_agent/) - 자체 문서를 바탕으로 고객 지원 질문에 음성으로 답변
*   [🛡️ Insurance Claim Live Agent Team](voice_ai_agents/insurance_claim_live_agent_team/) - 음성으로 청구를 접수하고 카메라로 손상을 점검

### 🪟 생성형 UI 및 에이전틱 프론트엔드

*작업하면서 대시보드, 그래프, 컴포넌트, MCP 앱 등의 인터페이스를 직접 구축하는 에이전트.*

*   [🛠️ AI MCP App Builder](generative_ui_agents/ai-mcp-app-builder/) - 설명만으로 MCP 앱을 생성하고 샌드박스에서 실행
*   [🧠 AI Knowledge Explorer](generative_ui_agents/ai-knowledge-explorer/) - 문서나 코드를 탐색 가능한 지식 그래프로 변환
*   [🎮 AI Negotiation Battle Simulator](advanced_ai_agents/multi_agent_apps/ai_negotiation_battle_simulator/) - 두 에이전트가 중고차 가격을 실시간으로 흥정하는 시뮬레이터
*   [🎛️ AI Shadcn Component Generator](generative_ui_agents/ai-shadcn-component-generator/) - 일상 언어 프롬프트로 shadcn/ui 컴포넌트 생성
*   [📊 AI Dashboard Canvas Agent](generative_ui_agents/ai-dashboard-canvas-agent/) - 대화하면서 대시보드에 실시간 차트와 지표 추가
*   [✈️ MCP Apps Generative UI Showcase](generative_ui_agents/mcp-apps-generative-ui-showcase/) - 채팅 내에서 모의 여행 예약과 칸반 보드 운영
*   [🔍 AI Deep Research Agent](generative_ui_agents/ai-deep-research-agent/) - 각 리서치 단계를 워크스페이스에 실시간 카드로 표시
*   [🪙 AI Financial Coach Agent](generative_ui_agents/ai-financial-coach-agent/) - 예산, 저축, 부채 계획을 대화형 카드로 표시
*   [🗂️ Generative UI Starter Project](generative_ui_agents/generative-ui-starter-project/) - 사용자와 에이전트가 함께 편집할 수 있는 칸반 보드 제공

### 🎮 자율 게임 플레이 에이전트

*두 에이전트, 하나의 보드, 그리고 모든 수를 검증하는 규칙.*

*   [♟️ AI Chess Agent](advanced_ai_agents/autonomous_game_playing_agent_apps/ai_chess_agent/) - 모든 수를 검증하며 두 에이전트가 체스 대결
*   [🎲 AI Tic-Tac-Toe Agent](advanced_ai_agents/autonomous_game_playing_agent_apps/ai_tic_tac_toe_agent/) - 서로 다른 두 LLM이 한 수씩 틱택토 대결

### 🔗 MCP AI 에이전트

*Model Context Protocol(MCP)을 통해 도구, API, 데이터에 연결하는 에이전트.*

*   [📦 Dependency Upgrade Advisor](mcp_ai_agents/dependency_upgrade_advisor/) - 패키지 업그레이드 전에 호환성 파괴 변경 사항을 탐지
*   [🔀 Multi-MCP Agent Router](mcp_ai_agents/multi_mcp_agent_router/) - 각 요청을 전용 MCP 도구를 갖춘 전문가 에이전트로 라우팅
*   [🔌 OpenAI Remote MCP Tool Bridge](mcp_ai_agents/openai_remote_mcp_bridge/) - OpenAI 함수 호출을 원격 MCP 서버와 연결
*   [🌐 Browser MCP Agent](mcp_ai_agents/browser_mcp_agent/) - 일상 언어 명령으로 실제 브라우저를 제어

### 📚 RAG(검색 증강 생성)

*기본 체인부터 출처를 검증하는 에이전트까지, 내 문서에서 답을 찾는 RAG 앱.*

*   [🧬 Multimodal Agentic RAG](rag_tutorials/multimodal_agentic_rag/) - 텍스트, PDF, 이미지, 오디오, 비디오를 출처와 함께 검색
*   [🎬 Multimodal Video Moment Finder](advanced_llm_apps/multimodal_video_moment_finder/) - 설명이나 스크린샷으로 영상 속 특정 장면을 검색
*   [🕸️ Knowledge Graph RAG with Citations](rag_tutorials/knowledge_graph_rag_citations/) - 문서 간 연결을 따라가며 출처를 인용
*   [📎 Typed Agentic RAG with Pydantic AI](rag_tutorials/agentic_typed_rag_pydanticai/) - 모든 인용을 검증하고 근거가 없으면 답변을 거부
*   [🧾 Financial Claim Verifier](rag_tutorials/financial_claim_verifier/) - 재무 공시에 대한 AI 답변 속 잘못된 수치를 포착
*   [🔄 Corrective RAG (CRAG)](rag_tutorials/corrective_rag/) - 검색된 문서를 평가하고 약한 결과를 보정
*   [🖼️ Vision RAG](rag_tutorials/vision_rag/) - 차트, 이미지, PDF 페이지에 대한 질문에 답변
*   [📠 RAG with Database Routing](rag_tutorials/rag_database_routing/) - 각 질문을 알맞은 데이터베이스로 라우팅
*   [🖥️ Local Hybrid Search RAG](rag_tutorials/local_hybrid_search_rag/) - 로컬에서 키워드 검색, 벡터 검색, 리랭킹을 결합
*   [🔥 Agentic RAG with Embedding Gemma](rag_tutorials/agentic_rag_embedding_gemma/) - Ollama로 임베딩과 생성을 로컬에서 실행
*   [🐋 Qwen 3 Local RAG Reasoning Agent](rag_tutorials/qwen_local_rag/) - Qwen, Gemma 또는 DeepSeek으로 문서와 대화
*   [🤔 Gemini Agentic RAG](rag_tutorials/gemini_agentic_rag/) - 문서 내용이 부족하면 쿼리를 재작성하고 웹을 검색
*   [⛓️ Basic RAG Chain](rag_tutorials/rag_chain/) - LangChain 파이프라인으로 연구 논문에 대해 질의응답

### 🎓 AI 에이전트 프레임워크 속성 강좌

*첫 번째 에이전트부터 멀티 에이전트 시스템까지 실습으로 배우는 Python 강의.*

*   [🔵 Google ADK Crash Course](ai_agent_framework_crash_course/google_adk_crash_course/) - 9개 모듈로 도구, 메모리, 콜백, 에이전트 팀을 학습
*   [🟢 OpenAI Agents SDK Crash Course](ai_agent_framework_crash_course/openai_sdk_crash_course/) - 11개 모듈로 가드레일, 핸드오프, 음성을 학습

---

<div align="center">

⭐ **[저장소에 스타를 눌러](https://github.com/Shubhamsaboo/awesome-llm-apps/stargazers)** 다른 사람들도 쉽게 찾을 수 있게 도와주세요.

<sub>
<!-- Keep these links. Translations will automatically update with the README. -->
<a href="https://www.readme-i18n.com/Shubhamsaboo/awesome-llm-apps?lang=de">Deutsch</a> ·
<a href="https://www.readme-i18n.com/Shubhamsaboo/awesome-llm-apps?lang=es">Español</a> ·
<a href="https://www.readme-i18n.com/Shubhamsaboo/awesome-llm-apps?lang=fr">français</a> ·
<a href="https://www.readme-i18n.com/Shubhamsaboo/awesome-llm-apps?lang=ja">日本語</a> ·
<a href="https://www.readme-i18n.com/Shubhamsaboo/awesome-llm-apps?lang=ko">한국어</a> ·
<a href="https://www.readme-i18n.com/Shubhamsaboo/awesome-llm-apps?lang=pt">Português</a> ·
<a href="https://www.readme-i18n.com/Shubhamsaboo/awesome-llm-apps?lang=ru">Русский</a> ·
<a href="https://www.readme-i18n.com/Shubhamsaboo/awesome-llm-apps?lang=zh">中文</a>
</sub>

<sub><a href="LICENSE">Apache-2.0 라이선스</a>로 배포됩니다.</sub>

</div>
