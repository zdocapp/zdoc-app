<div align="center">

# Awesome LLM Apps

**100개 이상의 오픈소스 AI 에이전트, Agent Skills 및 RAG 앱. 직접 제작하고 엔드투엔드 테스트를 완료했으며 Apache-2.0 라이선스로 제공됩니다.**

복제하고, 배포하고, 판매하세요 — 100% 무료 오픈소스

Claude, Gemini, GPT, DeepSeek, Llama, Qwen 및 기타 오픈소스 모델과 함께 동작합니다.

**[Unwind AI 단계별 튜토리얼](https://www.theunwindai.com)** · **[빠른 시작](#-run-one-now)** · **[모든 템플릿 둘러보기](#-browse-all-templates)**


<a href="https://trendshift.io/repositories/9876" target="_blank">
  <img src="https://trendshift.io/api/badge/repositories/9876" width="220" alt="Trendshift 오늘의 1위 리포지토리로 선정">
</a>

<br>

</div>

<table>
  <tr>
    <td width="33.3%" align="center">
      <a href="agent_skills/project-graveyard/"><img src="docs/gallery/project-graveyard.png" alt="Project Graveyard: 중단된 사이드 프로젝트를 분석하는 에이전트"></a>
      <sub><b>Project Graveyard</b></sub>
    </td>
    <td width="33.3%" align="center">
      <a href="voice_ai_agents/insurance_claim_live_agent_team/"><img src="docs/gallery/insurance-claim-live-team.png" alt="Insurance Claim Live Agent Team: 음성 보험 청구를 실시간으로 처리"></a>
      <sub><b>Insurance Claim Live Agent Team</b></sub>
    </td>
    <td width="33.3%" align="center">
      <a href="advanced_ai_agents/single_agent_apps/ai_fraud_investigation_agent/"><img src="docs/gallery/ai-fraud-investigation.png" alt="AI Fraud Investigation Agent: 공개 기록을 교차 검증"></a>
      <sub><b>AI Fraud Investigation Agent</b></sub>
    </td>
  </tr>
  <tr>
    <td align="center">
      <a href="agent_skills/self-improving-agent-skills/"><img src="docs/gallery/self-improving-agent-skills.png" alt="Self-Improving Agent Skills: 평가 결과에 따라 스스로 코드를 개선하는 스킬"></a>
      <sub><b>Self-Improving Agent Skills</b></sub>
    </td>
    <td align="center">
      <a href="advanced_ai_agents/multi_agent_apps/agent_teams/ai_pr_review_agent_team/"><img src="docs/gallery/openbot-pr-review-team.png" alt="OpenBot Proactive AI Agent: 모든 새 풀 리퀘스트를 스스로 테스트"></a>
      <sub><b>OpenBot Proactive AI Agent</b></sub>
    </td>
    <td align="center">
      <a href="always_on_agents/always_on_hn_briefing_agent/"><img src="docs/gallery/always-on-hn-briefing.png" alt="Always-on HN Briefing Agent: 잠든 사이에 Hacker News를 읽어주는 에이전트"></a>
      <sub><b>Always-on HN Briefing Agent</b></sub>
    </td>
  </tr>
</table>

## 🚀 지금 바로 실행하기

코딩 에이전트에 10초 만에 새 스킬을 추가하세요:

```bash
npx skills add https://github.com/Shubhamsaboo/awesome-llm-apps/tree/main/agent_skills/project-graveyard
```

그런 다음 이렇게 물어보세요: *"왜 나는 사이드 프로젝트를 끝까지 마무리하지 못할까?"*

또는 30초 만에 원하는 에이전트를 클론하여 실행할 수 있습니다:

```bash
git clone https://github.com/Shubhamsaboo/awesome-llm-apps.git
cd awesome-llm-apps/starter_ai_agents/ai_travel_agent
pip install -r requirements.txt
streamlit run travel_agent.py
```

> 📬 매주 새로운 템플릿이 공개됩니다. [Unwind AI에서 이메일로 받아보세요](https://www.theunwindai.com).

## 📂 모든 템플릿 둘러보기

### 🧩 Agent Skills

*코딩 에이전트에 새로운 기능을 부여하세요. 명령어 하나로 설치하고 자연어로 사용할 수 있습니다. 모든 스킬은 실제 코드를 포함하며 보안 및 평가 CI 게이트를 통과합니다. Claude Code, Codex, Cursor 및 기타 코딩 에이전트에서 동작합니다. [모든 스킬 보기 →](agent_skills/)*

*   [⚰️ Project Graveyard](agent_skills/project-graveyard/) - 방치한 사이드 프로젝트를 모두 찾아 각각이 중단된 이유를 알려주고, 다시 이어갈 만한 프로젝트를 마무리하도록 돕습니다
*   [👁️ First Reader](agent_skills/first-reader/) - 단 한 단어도 고치지 않고 실제 독자가 초안을 읽는 과정을 시뮬레이션해 흥미를 잃는 지점, 읽기를 멈추는 지점, 읽은 뒤 기억하는 내용을 보고합니다
*   [🔭 Scope Creep Detector](agent_skills/scope-creep-detector/) - diff가 원래 의도한 범위를 벗어났는지 점검하고 유지, 분할 또는 근거 보강이 필요한 항목을 제안합니다
*   [🏺 Commit Archaeologist](agent_skills/commit-archaeologist/) - 최초 도입 커밋, 이후 수정 내역, 동시 변경 파일, 의도 단서를 바탕으로 파일이나 코드 영역의 존재 이유를 복원합니다
*   [🩺 Dependency Doctor](agent_skills/dependency-doctor/) - 의존성 매니페스트에서 표준 라이브러리 고정, 구식 백포트, 버전 미고정 항목, 중복 제약 조건, 철회된 릴리스를 점검합니다
*   [🧠 Advisor Orchestrator Worker](agent_skills/advisor-orchestrator-worker/) - Claude Fable 5.1을 어드바이저, GPT-6 Astra를 오케스트레이터, Gemini 3.8 Flash를 워커로 구성한 메타 루프
*   [🎙️ Thinking Out Loud](agent_skills/thinking-out-loud/) - 음성으로 늘어놓은 생각을 읽기 쉬운 브리프로 정리하고, 모델의 추측은 분리하며 본인의 입장 변경을 표시합니다
*   [🧾 Notary](agent_skills/notary/) - 에이전트가 보고하는 모든 숫자에 대해 확인 가능한 영수증을 표시하도록 하여, 오래되거나 날조된 수치가 요약에 포함되지 않게 합니다
*   [📨 Shift Brief](agent_skills/shift-brief/) - 하위 작업을 동료의 에이전트가 혼자서 시작할 수 있는 번들로 넘기며, 보내기 전에 누락된 파일과 유출된 비밀 정보를 검사합니다
*   [♾️ Self-Improving Agent Skills](agent_skills/self-improving-agent-skills/) - Gemini와 ADK를 사용해 Agent Skills를 자동으로 최적화합니다
*   [🔤 Arabic Text Doctor](agent_skills/arabic-text-doctor/) - 아랍어 텍스트에 숨은 인코딩, 문장 부호, 숫자 문제(PDF 표시 형식, 페르시아어 유사 문자, 타트윌, 양방향 제어 문자)를 점검하고 안전한 기계적 수정만 적용합니다

### 🔌 코딩 에이전트 플러그인

*Antigravity, Claude Code, Codex, Cursor를 위해 MCP 서버, Agent Skills, CLI를 하나로 묶은 풀 기능 플러그인.*

*   [🎬 Open Capture](plugins/open-capture/) - 코딩 에이전트가 UI 변경 사항을 녹화하고 개인정보 가림 처리가 포함된 깔끔한 데모 영상이나 Before/After 비교 영상으로 편집해 PR에 바로 활용할 수 있도록 지원

### 🛠️ 독립형 앱 및 도구

*일상 워크플로를 위한 독립형 웹 앱, 크리에이티브 도구, 브라우저 확장 프로그램 및 에이전트 플레이북.*

*   [✏️ ExcaliFlow - 실시간 애니메이션 플로를 지원하는 손그림 다이어그램 & MCP App](advanced_llm_apps/excaliflow/) - 시스템 아키텍처와 AI 에이전트 워크플로를 독립 스튜디오 또는 MCP Apps 호환 클라이언트용 대화형 MCP App으로 스케치
*   [🪡 Needle - 새로운 검색 방식](advanced_llm_apps/needle/) - TypeSafe Jev 기반 Chrome 확장 프로그램으로 웹페이지를 의미 기반으로 검색하고 가장 근거가 강한 원문 문장을 강조 표시
*   [🌀 Ripple - 하나를 바꾸면 함께 바꿔야 할 곳을 탐색](advanced_llm_apps/ripple/) - TypeSafe Jev와 Gemini를 사용해 Google 문서를 편집하는 동안 연관된 불일치 항목과 수정 제안을 탐색
*   [📺 Take Back Your TV](advanced_llm_apps/take-back-your-tv/) - 코딩 에이전트에 파일 하나만 전달하면 광고로 가득한 스마트 TV 홈 화면을 내 사진으로 교체

### 🌱 스타터 AI 에이전트

*API 키 하나만으로 실행되는 단일 파일 에이전트 — 시작하기에 가장 좋은 모음입니다.*

*   [🎙️ AI Blog to Podcast Agent](starter_ai_agents/ai_blog_to_podcast_agent/) - 어떤 블로그 URL이든 내레이션이 포함된 팟캐스트 에피소드로 변환
*   [❤️‍🩹 AI Breakup Recovery Agent](starter_ai_agents/ai_breakup_recovery_agent/) - 이별 후 감정을 추스를 수 있도록 대화를 이끌어 주는 에이전트 팀
*   [📊 AI Data Analysis Agent](starter_ai_agents/ai_data_analysis_agent/) - CSV 또는 Excel 파일에 자연어로 질문
*   [🩻 AI Medical Imaging Agent](starter_ai_agents/ai_medical_imaging_agent/) - Gemini를 활용한 X-ray 및 스캔 영상 진단 분석
*   [😂 AI Meme Generator Agent (Browser)](starter_ai_agents/ai_meme_generator_agent_browseruse/) - 이미지 API가 아니라 실제 브라우저를 조작해 밈을 제작
*   [🎵 AI Music Generator Agent](starter_ai_agents/ai_music_generator_agent/) - 프롬프트 입력만으로 MP3 트랙 생성
*   [🛫 AI Travel Agent (Local & Cloud)](starter_ai_agents/ai_travel_agent/) - 맞춤형 일자별 여행 일정 생성
*   [💸 AI x402 Paying Agent](starter_ai_agents/ai_x402_paying_agent/) - API 키 없이 지갑으로 필요한 데이터를 호출당 결제하는 에이전트
*   [✨ Gemini Multimodal Agent](starter_ai_agents/multimodal_ai_agent/) - 영상 분석과 웹 검색을 하나로 결합한 에이전트
*   [🔄 Mixture of Agents](starter_ai_agents/mixture_of_agents/) - 여러 LLM이 응답하고 하나의 에이전트가 최상의 답변을 통합
*   [📊 xAI Finance Agent](starter_ai_agents/xai_finance_agent/) - Grok 기반 실시간 주식 분석
*   [🔍 OpenAI Research Agent](starter_ai_agents/openai_research_agent/) - OpenAI Agents SDK 기반 멀티 에이전트 주제 리서치
*   [🕸️ Web Scraping AI Agent](starter_ai_agents/web_scraping_ai_agent/) - 추출할 내용을 설명하면 에이전트가 직접 스크래핑

### 🚀 고급 AI 에이전트

*도구, 메모리, 다단계 추론을 갖춘 프로덕션 스타일 에이전트.*

*   [🏚️ 🍌 AI Home Renovation Agent with Nano Banana Pro](advanced_ai_agents/multi_agent_apps/ai_home_renovation_agent) - 공간 사진을 입력하면 리모델링 계획과 실사급 렌더링을 생성
*   [🧠 DevPulse AI - 멀티 에이전트 시그널 인텔리전스](advanced_ai_agents/multi_agent_apps/devpulse_ai/) - 기술 시그널을 수집·평가해 일일 인텔리전스 다이제스트로 정리
*   [🔍 AI Deep Research Agent](advanced_ai_agents/single_agent_apps/ai_deep_research_agent/) - OpenAI Agents SDK와 Firecrawl을 활용한 심층 웹 리서치
*   [📊 AI VC Due Diligence Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/ai_vc_due_diligence_agent_team) - Gemini 3 기반 멀티 에이전트 스타트업 투자 실사
*   [🔬 AI Research Planner & Executor (Google Interactions API)](advanced_ai_agents/single_agent_apps/research_agent_gemini_interaction_api) - 상태 유지 대화와 자동 생성 인포그래픽을 갖춘 다단계 리서치
*   [🤝 AI Consultant Agent](advanced_ai_agents/single_agent_apps/ai_consultant_agent) - 실시간 웹 조사 기반 시장 분석 및 전략 제언
*   [🏗️ AI System Architect Agent](advanced_ai_agents/single_agent_apps/ai_system_architect_r1/) - DeepSeek R1 추론과 Claude를 결합한 아키텍처 리뷰
*   [💰 AI Financial Coach Agent](advanced_ai_agents/multi_agent_apps/ai_financial_coach_agent/) - 개인 맞춤형 예산, 부채, 저축 분석
*   [🎬 AI Movie Production Agent](advanced_ai_agents/single_agent_apps/ai_movie_production_agent/) - 한 줄짜리 영화 콘셉트에서 대본 초안과 캐스팅 아이디어 생성
*   [📈 AI Investment Agent](advanced_ai_agents/single_agent_apps/ai_investment_agent/) - Yahoo Finance 데이터 기반 종목 비교 리포트
*   [📡 Earnings Call Analyst Agent](advanced_ai_agents/single_agent_apps/earnings_call_analyst_agent/) - YouTube 실적 발표 영상을 재생 동기화 애널리스트 워크스페이스로 변환
*   [🏋️‍♂️ AI Health & Fitness Agent](advanced_ai_agents/single_agent_apps/ai_health_fitness_agent/) - 목표에 맞춘 식단 및 운동 계획 수립
*   [🚀 AI Product Launch Intelligence Agent](advanced_ai_agents/multi_agent_apps/product_launch_intelligence_agent) - 경쟁사 제품 출시에 대한 Go-to-Market 인텔리전스
*   [🔍 AI Fraud Investigation Agent](advanced_ai_agents/single_agent_apps/ai_fraud_investigation_agent/) - 공개 기록을 교차 검증해 이상 징후가 있는 시설을 식별
*   [🗞️ AI Journalist Agent](advanced_ai_agents/single_agent_apps/ai_journalist_agent/) - 모든 주제에 대해 취재, 작성, 편집을 수행하는 기사 작성 에이전트
*   [🧠 AI Mental Wellbeing Agent](advanced_ai_agents/multi_agent_apps/ai_mental_wellbeing_agent/) - 정신 건강 지원 계획을 수립하는 협업 에이전트 팀
*   [📑 AI Meeting Agent](advanced_ai_agents/single_agent_apps/ai_meeting_agent/) - 회의 전 배경 정보, 업계 인사이트, 전략 브리프 준비
*   [🧬 AI Self-Evolving Agent](advanced_ai_agents/multi_agent_apps/ai_self_evolving_agent/) - EvoAgentX로 자신의 워크플로를 스스로 재작성하는 에이전트
*   [👨🏻‍💼 AI Sales Intelligence Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/ai_sales_intelligence_agent_team) - 실시간 경쟁 영업 배틀 카드 생성
*   [🎧 AI Social Media News and Podcast Agent](advanced_ai_agents/multi_agent_apps/ai_news_and_podcast_agents/) - 신뢰할 수 있는 소스를 큐레이션해 브리프와 팟캐스트를 생성
*   [🌐 Openwork - 오픈 브라우저 자동화 에이전트](https://github.com/accomplish-ai/coworker) <sub>↗ 외부</sub> - 실제 브라우저를 조작하는 오픈소스 에이전트
*   [🛡️ Trust-Gated Multi-Agent Research Team](advanced_ai_agents/multi_agent_apps/trust_gated_agent_team/) - 모든 에이전트를 검증하고 모든 작업을 해시 체인 감사 로그에 기록

### 🛰️ 상시 실행 에이전트 (Always-on)

*일정이나 이벤트에 따라 백그라운드에서 실행되며, 변화하는 컨텍스트를 모니터링해 주의가 필요한 사항을 판단하고 업데이트, 산출물 또는 액션을 선제적으로 전달합니다.*

*   [📰 Always-on Hacker News Briefing Agent](always_on_agents/always_on_hn_briefing_agent/) - 예약 실행되어 중요도 순 일일 브리프를 Slack 또는 이메일로 전달하는 스카우트
*   [📡 Release Radar Agent](always_on_agents/release_radar_agent/) - 의존성 릴리스를 모니터링하고 호환성 중단, 지원 종료, 보안 및 메이저 버전 변경 사항을 브리핑

### 🤝 멀티 에이전트 팀

*여러 에이전트가 협력하여 복잡하고 도메인 간 연계가 필요한 작업을 해결합니다.*

*   [🧲 AI Competitor Intelligence Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/ai_competitor_intelligence_agent_team/) - 경쟁사 웹사이트를 바탕으로 구조화된 경쟁 분석 작성
*   [💲 AI Finance Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/ai_finance_agent_team/) - 20줄의 Python으로 구성하는 금융 애널리스트 팀
*   [🎨 AI Game Design Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/ai_game_design_agent_team/) - 디자인 전문가 에이전트 군집이 만드는 완성형 게임 콘셉트
*   [🧭 AG2 Adaptive Research Team](advanced_ai_agents/multi_agent_apps/agent_teams/ag2_adaptive_research_team/) - AG2 기반으로 구축된 라우팅 및 폴백 지원 에이전트 협업
*   [👨‍⚖️ AI Legal Agent Team (Cloud & Local)](advanced_ai_agents/multi_agent_apps/agent_teams/ai_legal_agent_team/) - 리서치, 계약 분석, 전략 수립을 수행하는 법무 에이전트 팀
*   [💼 AI Recruitment Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/ai_recruitment_agent_team/) - 이력서 스크리닝부터 면접 일정 조율까지 엔드투엔드 처리
*   [🏠 AI Real Estate Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/ai_real_estate_agent_team) - 매물 검색, 시장 분석 및 추천
*   [👨‍💼 AI Services Agency (CrewAI)](advanced_ai_agents/multi_agent_apps/agent_teams/ai_services_agency/) - 소프트웨어 프로젝트 범위를 정의하고 계획하는 디지털 에이전시
*   [👨‍🏫 AI Teaching Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/ai_teaching_agent_team/) - 전체 학습 경로를 설계하는 교수진 에이전트 팀
*   [💻 Multimodal Coding Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/multimodal_coding_agent_team/) - 코딩 문제를 사진으로 찍으면 샌드박스에서 검증된 풀이 제공
*   [✨ Multimodal Design Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/multimodal_design_agent_team/) - Gemini 기반 전문가 패널의 디자인 비평
*   [🎨 🍌 Multimodal UI/UX Feedback Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/multimodal_uiux_feedback_agent_team/) - 랜딩 페이지 피드백 및 개선 버전 자동 생성
*   [🌏 AI Travel Planner Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/ai_travel_planner_agent_team/) - 팀이 함께 설계하는 완성형 여행 일정
*   [⚖️ LLM Panel Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/llm_panel_agent_team/) - 세 곳의 모델 벤더가 동일한 diff를 블라인드 리뷰한 뒤 익명으로 토론
*   [🔍 AI PR Review Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/ai_pr_review_agent_team/) - Gemini 기반 Google ADK 팀이 OpenBot에서 매주 리포지토리의 새 PR을 클론하고 테스트

### 🗣️ 음성 AI 에이전트

*실시간 음성 API를 사용하는 음성 입력·음성 출력 에이전트.*

*   [🗣️ AI Audio Tour Agent](voice_ai_agents/ai_audio_tour_agent/) - 위치, 관심사, 속도에 맞춘 셀프 가이드 오디오 투어
*   [📞 Customer Support Voice Agent](voice_ai_agents/customer_support_voice_agent/) - 자체 문서에 근거한 음성 고객 지원 응답
*   [🛡️ Insurance Claim Live Agent Team](voice_ai_agents/insurance_claim_live_agent_team/) - Gemini 3.8 Live 기반 음성 청구 접수. 현장 노트를 작성하고 웹캠으로 손상을 확인하며 사고 상황을 스케치
*   [🔊 Voice RAG Agent (OpenAI SDK)](voice_ai_agents/voice_rag_openaisdk/) - PDF에 질문하고 음성으로 답변 듣기
*   [🎙️ 오픈소스 음성 받아쓰기 에이전트 (Wispr Flow 클론)](https://github.com/akshayaggarwal99/jarvis-ai-assistant) <sub>↗ 외부</sub> - 말하는 위치에 바로 텍스트를 입력하는 오픈소스 받아쓰기 도구

### 🖼️ 생성형 UI 및 에이전트 프론트엔드

*텍스트만이 아니라 폼, 카드, 차트, 편집 가능한 계획 등 대화형 UI 컴포넌트를 렌더링하는 에이전트.*

*   [🗂️ Generative UI Starter Project](generative_ui_agents/generative-ui-starter-project/) - 에이전트와 함께 작업하는 채팅 기반 칸반 보드
*   [🪙 AI Financial Coach Agent](generative_ui_agents/ai-financial-coach-agent/) - 예산, 저축, 부채 계획을 대화형 카드로 렌더링
*   [📊 AI Dashboard Canvas Agent](generative_ui_agents/ai-dashboard-canvas-agent/) - 채팅으로 대시보드를 설명하면 라이브 캔버스에 차트를 자동 조립
*   [🛠️ AI MCP App Builder](generative_ui_agents/ai-mcp-app-builder/) - MCP 앱을 설명하면 실행 중인 샌드박스 인스턴스를 반환
*   [✈️ MCP Apps Generative UI Showcase](generative_ui_agents/mcp-apps-generative-ui-showcase/) - 항공편 검색을 포함해 실제 대화형 UI를 렌더링하는 MCP 앱 모음
*   [🎛️ AI Shadcn Component Generator](generative_ui_agents/ai-shadcn-component-generator/) - 채팅으로 프로덕션 수준의 shadcn 컴포넌트 생성
*   [🔍 AI Deep Research Agent](generative_ui_agents/ai-deep-research-agent/) - 모든 도구 호출이 라이브 워크스페이스 카드로 표시되는 리서치

### 🎮 자율 게임 플레이 에이전트

*추론, 전략, 실행까지 게임을 처음부터 끝까지 플레이하는 에이전트.*

*   [🎮 AI 3D Pygame Agent](advanced_ai_agents/autonomous_game_playing_agent_apps/ai_3dpygame_r1/) - DeepSeek R1이 PyGame 코드를 작성하고 브라우저 에이전트가 실시간 실행
*   [♜ AI Chess Agent](advanced_ai_agents/autonomous_game_playing_agent_apps/ai_chess_agent/) - 검증된 수로 대결하는 백 에이전트 대 흑 에이전트
*   [🎲 AI Tic-Tac-Toe Agent](advanced_ai_agents/autonomous_game_playing_agent_apps/ai_tic_tac_toe_agent/) - 서로 다른 두 LLM이 한 수씩 대결

### ♾️ MCP AI 에이전트

*Model Context Protocol을 통해 외부 도구 및 데이터와 연결되는 에이전트.*

*   [♾️ Browser MCP Agent](mcp_ai_agents/browser_mcp_agent/) - MCP를 통해 자연어로 실제 브라우저 제어
*   [🐙 GitHub MCP Agent](mcp_ai_agents/github_mcp_agent/) - 모든 리포지토리를 자연어로 탐색하고 분석
*   [📑 Notion MCP Agent](mcp_ai_agents/notion_mcp_agent) - 터미널에서 Notion 페이지와 대화
*   [🌍 AI Travel Planner MCP Agent](mcp_ai_agents/ai_travel_planner_mcp_agent_team) - 실시간 Airbnb 및 Google Maps 데이터를 바탕으로 한 여행 일정 생성
*   [🔀 Multi-MCP Agent Router](mcp_ai_agents/multi_mcp_agent_router/) - 각자 전용 MCP 서버에 연결된 전문 에이전트 구성
*   [🔌 OpenAI Remote MCP Tool Bridge](mcp_ai_agents/openai_remote_mcp_bridge/) - OpenAI Function Calling을 원격 MCP 서버에 직접 연결
*   [📦 Dependency Upgrade Advisor](mcp_ai_agents/dependency_upgrade_advisor/) - MCP를 통해 라이브러리 문서와 GitHub 리포지토리를 확인해 업그레이드 시 깨지는 부분을 파악
*   [✏️ ExcaliFlow MCP App](advanced_llm_apps/excaliflow/) - MCP Apps 호환 클라이언트(Claude, ChatGPT, Antigravity, VS Code 등) 내부에서 바로 렌더링되는 손그림 애니메이션 아키텍처 다이어그램

### 📀 RAG (Retrieval Augmented Generation)

*단순 체인부터 에이전트형 및 멀티 소스까지 아우르는 검색 파이프라인.*

*   [🔥 Agentic RAG with Embedding Gemma](rag_tutorials/agentic_rag_embedding_gemma) - EmbeddingGemma와 Llama 3.2 기반 완전 로컬 에이전트형 RAG
*   [🧐 Agentic RAG with Reasoning](rag_tutorials/agentic_rag_with_reasoning/) - 검색 과정에서 에이전트의 단계별 추론 과정을 확인
*   [📰 AI Blog Search (RAG)](rag_tutorials/ai_blog_search/) - LangGraph 기반 블로그 콘텐츠 에이전트 검색
*   [🔍 Autonomous RAG](rag_tutorials/autonomous_rag/) - GPT-4o가 PDF에서 답변하고 필요 시 웹 검색으로 폴백
*   [🔄 Contextual AI RAG Agent](rag_tutorials/contextualai_rag_agent/) - 관리형 RAG: 데이터스토어에서 근거 기반 채팅까지 몇 분 만에 구축
*   [🔄 Corrective RAG (CRAG)](rag_tutorials/corrective_rag/) - 검색 결과를 스스로 평가하고 답변 전에 재시도하는 RAG
*   [📎 Typed Agentic RAG with Pydantic AI](rag_tutorials/agentic_typed_rag_pydanticai/) - 정확한 인용이 포함된 검증 답변 제공, 근거가 부족하면 거부
*   [🐋 Deepseek Local RAG Agent](rag_tutorials/deepseek_local_rag_agent/) - 보유 문서에 대한 로컬 DeepSeek 추론
*   [🤔 Gemini Agentic RAG](rag_tutorials/gemini_agentic_rag/) - Gemini Flash Thinking 기반 쿼리 재작성 및 웹 폴백
*   [👀 Hybrid Search RAG (Cloud)](rag_tutorials/hybrid_search_rag/) - 키워드 검색과 벡터 검색을 결합해 Claude에 제공
*   [🔄 Llama 3.1 Local RAG](rag_tutorials/llama3.1_local_rag/) - 완전 오프라인으로 모든 웹페이지와 대화
*   [🖥️ Local Hybrid Search RAG](rag_tutorials/local_hybrid_search_rag/) - 모든 구성 요소가 로컬 머신에서 실행되는 하이브리드 검색
*   [🧬 Multimodal Agentic RAG](rag_tutorials/multimodal_agentic_rag/) - 텍스트, PDF, 이미지, 오디오, 비디오에 대해 출처와 함께 답변
*   [🦙 Local RAG Agent](rag_tutorials/local_rag_agent/) - API 키 없이 사용하는 Llama 3.2 및 Qdrant 기반 RAG
*   [🧩 RAG-as-a-Service](rag_tutorials/rag-as-a-service/) - 50줄 미만으로 구현하는 프로덕션 RAG 서비스
*   [✨ RAG Agent with Cohere](rag_tutorials/rag_agent_cohere/) - 웹 검색 폴백을 갖춘 Command R7B 검색
*   [⛓️ Basic RAG Chain](rag_tutorials/rag_chain/) - 제약 연구에 적용한 최소 검색 파이프라인
*   [📠 RAG with Database Routing](rag_tutorials/rag_database_routing/) - 각 질문을 적절한 데이터베이스로 자동 라우팅
*   [🖼️ Vision RAG](rag_tutorials/vision_rag/) - Embed-4로 이미지와 PDF 페이지에 질문
*   [🧾 Financial Claim Verifier](rag_tutorials/financial_claim_verifier/) - PDF 셀에서 LLM 답변을 다시 계산해 연도가 잘못된 인용과 근거 없는 입력을 검출
*   [🩺 RAG Failure Diagnostics Clinic](rag_tutorials/rag_failure_diagnostics_clinic/) - RAG 파이프라인이 오답을 내는 원인을 체계적으로 진단
*   [🕸️ Knowledge Graph RAG with Citations](rag_tutorials/knowledge_graph_rag_citations/) - 검증 가능한 출처 표기를 포함한 멀티홉 답변

### 💾 메모리가 있는 LLM 앱

*세션을 넘어 대화 내용과 사용자 상태를 기억하는 에이전트와 챗봇.*

*   [💾 AI ArXiv Agent with Memory](advanced_llm_apps/llm_apps_with_memory_tutorials/ai_arxiv_agent_memory/) - 연구 관심 분야를 기억하는 논문 검색 에이전트
*   [🛩️ AI Travel Agent with Memory](advanced_llm_apps/llm_apps_with_memory_tutorials/ai_travel_agent_memory/) - 선호도를 기억하는 여행 어시스턴트
*   [💬 Llama3 Stateful Chat](advanced_llm_apps/llm_apps_with_memory_tutorials/llama3_stateful_chat/) - Llama 3 기반 세션 지속 채팅
*   [📝 LLM App with Personalized Memory](advanced_llm_apps/llm_apps_with_memory_tutorials/llm_app_personalized_memory/) - 대화를 거듭해도 문맥을 유지하는 챗봇
*   [🗄️ Local ChatGPT Clone with Memory](advanced_llm_apps/llm_apps_with_memory_tutorials/local_chatgpt_with_memory/) - 사용자별 개인 메모리를 갖춘 완전 로컬 클론
*   [🧠 Multi-LLM Application with Shared Memory](advanced_llm_apps/llm_apps_with_memory_tutorials/multi_llm_memory/) - 서로 다른 모델이 하나의 대화 메모리를 공유

### 💬 Chat with X

*모든 데이터 소스를 채팅 인터페이스로 전환합니다.*

*   [💬 Chat with GitHub (GPT & Llama3)](advanced_llm_apps/chat_with_X_tutorials/chat_with_github/) - 30줄의 RAG로 어떤 리포지토리든 질의응답
*   [📨 Chat with Gmail](advanced_llm_apps/chat_with_X_tutorials/chat_with_gmail/) - 받은편지함에 질문하기
*   [📄 Chat with PDF (GPT & Llama3)](advanced_llm_apps/chat_with_X_tutorials/chat_with_pdf/) - 30줄의 Python으로 만든 클래식 PDF 챗봇
*   [📚 Chat with Research Papers (ArXiv) (GPT & Llama3)](advanced_llm_apps/chat_with_X_tutorials/chat_with_research_papers/) - GPT-4o와 대화하며 arXiv 논문 탐색
*   [📝 Chat with Substack](advanced_llm_apps/chat_with_X_tutorials/chat_with_substack/) - 모든 뉴스레터 아카이브와 대화
*   [📽️ Chat with YouTube Videos](advanced_llm_apps/chat_with_X_tutorials/chat_with_youtube_videos/) - 자막을 활용해 영상 내용에 질문

### 🎯 LLM 최적화 도구

*품질을 유지하면서 토큰 사용량, 컨텍스트 크기, API 비용을 줄입니다.*

*   [🎯 Toonify Token Optimization](advanced_llm_apps/llm_optimization_tools/toonify_token_optimization/) - TOON 형식을 사용해 LLM API 비용을 30~60% 절감
*   [🧠 Headroom Context Optimization](advanced_llm_apps/llm_optimization_tools/headroom_context_optimization/) - LLM API 비용을 50~90% 절감

### 🔧 LLM 파인튜닝

*오픈소스 모델을 위한 엔드투엔드 파인튜닝 레시피.*

*   [🦥 Gemma 3 Fine-tuning](advanced_llm_apps/llm_finetuning_tutorials/gemma3_finetuning/) - Unsloth 기반 4-bit LoRA, 간결하고 읽기 쉬운 구성
*   [🦙 Llama 3.2 Fine-tuning](advanced_llm_apps/llm_finetuning_tutorials/llama3.2_finetuning/) - Colab에서 무료로 30줄 만에 파인튜닝

### 🧑‍🏫 AI 에이전트 프레임워크 속성 과정

*주요 에이전트 프레임워크 심화 튜토리얼.*

*   [Google ADK Crash Course](ai_agent_framework_crash_course/google_adk_crash_course/) - 스타터 에이전트, 구조화 출력, 도구(내장, 함수, 서드파티, MCP), 메모리, 콜백, 플러그인 및 멀티 에이전트 패턴. 모델 비종속적.
*   [OpenAI Agents SDK Crash Course](ai_agent_framework_crash_course/openai_sdk_crash_course/) - 스타터 에이전트, Function Calling, 구조화 출력, 도구, 메모리, 평가, 핸드오프, 스웜 오케스트레이션 및 라우팅 로직.

---

<div align="center">

⭐ **[리포지토리에 스타 남기기](https://github.com/Shubhamsaboo/awesome-llm-apps/stargazers)** — 새 템플릿이 올라올 때 알림을 받으세요.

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

<sub>Apache-2.0 · <a href="LICENSE">LICENSE</a> 참고 · 포크하고, 배포하고, 판매하세요.</sub>

</div>
