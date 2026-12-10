<div align="center">

# Rivulet LLM Studio

**Docker로 패키징된 LLM 에이전트 갤러리와, 클릭 한 번으로 모든 프로젝트를 열 수 있는 대시보드.**

Azure OpenAI, Claude, Gemini, GPT 및 로컬 모델과 함께 작동합니다.

**[빠른 시작](#-run-one-now)** · **[모든 템플릿 둘러보기](#-browse-all-templates)**

</div>

<table>
  <tr>
    <td width="33.3%" align="center">
      <a href="agent_skills/project-graveyard/"><img src="docs/gallery/project-graveyard.png" alt="Project Graveyard: 중단된 사이드 프로젝트를 분석해 주는 에이전트"></a>
      <sub><b>Project Graveyard</b></sub>
    </td>
    <td width="33.3%" align="center">
      <a href="voice_ai_agents/insurance_claim_live_agent_team/"><img src="docs/gallery/insurance-claim-live-team.png" alt="Insurance Claim Live Agent Team: 실시간 음성으로 보험 청구를 처리하는 팀"></a>
      <sub><b>Insurance Claim Live Agent Team</b></sub>
    </td>
    <td width="33.3%" align="center">
      <a href="advanced_ai_agents/single_agent_apps/ai_fraud_investigation_agent/"><img src="docs/gallery/ai-fraud-investigation.png" alt="AI Fraud Investigation Agent: 공개 기록을 교차 검증하는 사기 조사 에이전트"></a>
      <sub><b>AI Fraud Investigation Agent</b></sub>
    </td>
  </tr>
  <tr>
    <td align="center">
      <a href="agent_skills/self-improving-agent-skills/"><img src="docs/gallery/self-improving-agent-skills.png" alt="Self-Improving Agent Skills: 평가 결과를 바탕으로 스스로를 개선하는 스킬"></a>
      <sub><b>Self-Improving Agent Skills</b></sub>
    </td>
    <td align="center">
      <a href="advanced_ai_agents/multi_agent_apps/ai_home_renovation_agent"><img src="docs/gallery/ai-home-renovation.png" alt="AI Home Renovation Agent: 사진을 넣으면 실사 수준의 리모델링 시안을 출력"></a>
      <sub><b>AI Home Renovation Agent</b></sub>
    </td>
    <td align="center">
      <a href="always_on_agents/always_on_hn_briefing_agent/"><img src="docs/gallery/always-on-hn-briefing.png" alt="Always-on HN Briefing Agent: 잠든 사이에 Hacker News를 읽어주는 에이전트"></a>
      <sub><b>Always-on HN Briefing Agent</b></sub>
    </td>
  </tr>
</table>

## 🚀 지금 바로 실행하기

Studio 대시보드(전체 프로젝트, Docker):

```bash
git clone https://github.com/parag2884/rivulet-llm-studio.git
cd rivulet-llm-studio
docker compose up --build
```

http://localhost:8080 을 엽니다. 프로젝트를 선택하고 **Open app**을 클릭하세요. Rivulet Claims는 http://localhost:4177 에서 항상 실행 중입니다.

또는 Docker 없이 단일 Streamlit 에이전트를 실행할 수 있습니다:

```bash
cd starter_ai_agents/ai_travel_agent
pip install -r requirements.txt
streamlit run travel_agent.py
```

## 📂 모든 템플릿 둘러보기

### 🧩 Agent Skills

*코딩 에이전트에 새로운 능력을 부여하세요. 명령 한 줄로 설치하고 자연어로 사용할 수 있습니다. 모든 스킬은 실제 코드를 포함하며 보안 및 평가 CI 게이트를 통과했습니다. Claude Code, Codex, Cursor 등 다양한 코딩 에이전트에서 동작합니다. [모든 스킬 보기 →](agent_skills/)*

*   [⚰️ Project Graveyard](agent_skills/project-graveyard/) - 중단한 모든 사이드 프로젝트를 찾아내고 각 프로젝트가 멈춘 이유를 분석한 뒤, 다시 이어갈 가치가 있는 프로젝트를 완성하도록 돕습니다
*   [👁️ First Reader](agent_skills/first-reader/) - 실제 독자가 초안을 읽는 과정을 시뮬레이션하여 단 한 단어도 고치지 않고 흥미가 떨어지는 지점, 이탈 지점, 읽은 뒤 기억에 남는 내용을 보고합니다
*   [🔭 Scope Creep Detector](agent_skills/scope-creep-detector/) - diff가 당초 의도한 범위를 벗어났는지 확인하고 유지할 항목, 분리할 항목, 설명이 필요한 항목을 제안합니다
*   [🏺 Commit Archaeologist](agent_skills/commit-archaeologist/) - 최초 도입 커밋, 이후 수정 내역, 함께 변경된 파일 및 의도 단서를 바탕으로 특정 파일이나 코드 영역이 존재하는 이유를 재구성합니다
*   [🩺 Dependency Doctor](agent_skills/dependency-doctor/) - 의존성 매니페스트를 점검하여 표준 라이브러리 고정, 불필요한 백포트, 버전 미고정 항목, 중복 제약 조건, 철회된 릴리스를 찾아냅니다
*   [🧠 Advisor Orchestrator Worker](agent_skills/advisor-orchestrator-worker/) - Claude Fable 5.1을 어드바이저, GPT-6 Astra를 오케스트레이터, Gemini 3.8 Flash를 워커로 사용하는 메타 루프
*   [♾️ Self-Improving Agent Skills](agent_skills/self-improving-agent-skills/) - Gemini와 ADK를 활용해 에이전트 스킬을 자동으로 최적화합니다

### 🌱 스타터 AI 에이전트

*API 키 하나만으로 실행할 수 있는 단일 파일 에이전트 — 시작하기에 가장 좋은 모음입니다.*

*   [🎙️ AI Blog to Podcast Agent](starter_ai_agents/ai_blog_to_podcast_agent/) - 모든 블로그 URL을 내레이션이 포함된 팟캐스트 에피소드로 변환합니다
*   [❤️‍🩹 AI Breakup Recovery Agent](starter_ai_agents/ai_breakup_recovery_agent/) - 이별 후의 힘든 시간을 대화로 함께 이겨내도록 돕는 에이전트 팀
*   [📊 AI Data Analysis Agent](starter_ai_agents/ai_data_analysis_agent/) - CSV나 Excel 파일에 대해 자연어로 질문할 수 있습니다
*   [🩻 AI Medical Imaging Agent](starter_ai_agents/ai_medical_imaging_agent/) - Gemini를 활용한 X-ray 및 의료 스캔 영상 진단 분석
*   [😂 AI Meme Generator Agent (브라우저)](starter_ai_agents/ai_meme_generator_agent_browseruse/) - 이미지 API가 아닌 실제 브라우저를 제어해 밈을 제작합니다
*   [🎵 AI Music Generator Agent](starter_ai_agents/ai_music_generator_agent/) - 프롬프트를 입력하면 MP3 트랙을 생성합니다
*   [🛫 AI Travel Agent (로컬 & 클라우드)](starter_ai_agents/ai_travel_agent/) - 맞춤형 일자별 여행 일정표 생성
*   [💸 AI x402 Paying Agent](starter_ai_agents/ai_x402_paying_agent/) - API 키 없이 지갑을 통해 필요한 데이터 호출당 비용을 지불하는 에이전트
*   [✨ Gemini Multimodal Agent](starter_ai_agents/multimodal_ai_agent/) - 영상 분석과 웹 검색을 하나의 에이전트에 결합
*   [🔄 Mixture of Agents](starter_ai_agents/mixture_of_agents/) - 여러 LLM이 응답하고 하나의 모델이 최선의 답변으로 통합합니다
*   [📊 xAI Finance Agent](starter_ai_agents/xai_finance_agent/) - Grok 기반 실시간 주식 분석
*   [🔍 OpenAI Research Agent](starter_ai_agents/openai_research_agent/) - OpenAI Agents SDK로 구현한 멀티 에이전트 주제 리서치
*   [🕸️ Web Scraping AI Agent](starter_ai_agents/web_scraping_ai_agent/) - 추출할 내용을 설명하면 에이전트가 직접 스크래핑합니다

### 🚀 고급 AI 에이전트

*도구, 메모리, 다단계 추론을 갖춘 프로덕션 지향 에이전트.*

*   [🏚️ 🍌 AI Home Renovation Agent with Nano Banana Pro](advanced_ai_agents/multi_agent_apps/ai_home_renovation_agent) - 공간 사진을 입력하면 리모델링 계획과 실사 렌더링 이미지를 출력합니다
*   [🧠 DevPulse AI - Multi-Agent Signal Intelligence](advanced_ai_agents/multi_agent_apps/devpulse_ai/) - 기술 시그널을 수집하고 점수를 매겨 일일 인텔리전스 다이제스트를 생성합니다
*   [🔍 AI Deep Research Agent](advanced_ai_agents/single_agent_apps/ai_deep_research_agent/) - OpenAI Agents SDK와 Firecrawl을 활용한 심층 웹 리서치
*   [📊 AI VC Due Diligence Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/ai_vc_due_diligence_agent_team) - Gemini 3 기반 멀티 에이전트 스타트업 투자 실사 분석
*   [🔬 AI Research Planner & Executor (Google Interactions API)](advanced_ai_agents/single_agent_apps/research_agent_gemini_interaction_api) - 상태 유지 대화와 자동 인포그래픽 생성을 지원하는 다단계 리서치
*   [🤝 AI Consultant Agent](advanced_ai_agents/single_agent_apps/ai_consultant_agent) - 실시간 웹 리서치를 바탕으로 한 시장 분석 및 전략 제안
*   [🏗️ AI System Architect Agent](advanced_ai_agents/single_agent_apps/ai_system_architect_r1/) - DeepSeek R1 추론과 Claude를 결합한 아키텍처 리뷰
*   [💰 AI Financial Coach Agent](advanced_ai_agents/multi_agent_apps/ai_financial_coach_agent/) - 맞춤형 예산, 부채, 저축 분석
*   [🎬 AI Movie Production Agent](advanced_ai_agents/single_agent_apps/ai_movie_production_agent/) - 한 줄짜리 영화 아이디어로 대본 초안과 캐스팅 제안 생성
*   [📈 AI Investment Agent](advanced_ai_agents/single_agent_apps/ai_investment_agent/) - Yahoo Finance 데이터를 기반으로 한 종목 비교 리포트
*   [📡 Earnings Call Analyst Agent](advanced_ai_agents/single_agent_apps/earnings_call_analyst_agent/) - YouTube 실적 발표 영상을 재생 동기화된 애널리스트 워크스페이스로 변환합니다
*   [🏋️‍♂️ AI Health & Fitness Agent](advanced_ai_agents/single_agent_apps/ai_health_fitness_agent/) - 목표에 맞춘 식단 및 운동 계획 수립
*   [🚀 AI Product Launch Intelligence Agent](advanced_ai_agents/multi_agent_apps/product_launch_intelligence_agent) - 경쟁사 제품 출시 관련 GTM(시장 진입) 인텔리전스
*   [🔍 AI Fraud Investigation Agent](advanced_ai_agents/single_agent_apps/ai_fraud_investigation_agent/) - 공개 기록을 교차 대조해 이상 징후가 있는 기관을 식별합니다
*   [🗞️ AI Journalist Agent](advanced_ai_agents/single_agent_apps/ai_journalist_agent/) - 어떤 주제든 조사, 작성, 편집하여 기사를 완성합니다
*   [🧠 AI Mental Wellbeing Agent](advanced_ai_agents/multi_agent_apps/ai_mental_wellbeing_agent/) - 정신 건강 지원 계획을 수립하는 협업 에이전트 팀
*   [📑 AI Meeting Agent](advanced_ai_agents/single_agent_apps/ai_meeting_agent/) - 회의 전 배경 정보, 업계 인사이트, 전략 브리프를 준비합니다
*   [🧬 AI Self-Evolving Agent](advanced_ai_agents/multi_agent_apps/ai_self_evolving_agent/) - EvoAgentX로 자신의 워크플로를 스스로 재작성하는 에이전트
*   [👨🏻‍💼 AI Sales Intelligence Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/ai_sales_intelligence_agent_team) - 실시간 경쟁 세일즈 배틀 카드를 생성합니다
*   [🎧 AI Social Media News and Podcast Agent](advanced_ai_agents/multi_agent_apps/ai_news_and_podcast_agents/) - 신뢰하는 소스를 큐레이션해 브리핑과 생성형 팟캐스트로 제공합니다
*   [🌐 Openwork - Open Browser Automation Agent](https://github.com/accomplish-ai/coworker) <sub>↗ 외부</sub> - 실제 브라우저를 조작하는 오픈소스 에이전트
*   [🛡️ Trust-Gated Multi-Agent Research Team](advanced_ai_agents/multi_agent_apps/trust_gated_agent_team/) - 모든 에이전트를 검증하고 모든 작업을 해시 체인 감사 추적에 기록합니다

### 🛰️ 상시 실행 에이전트

*일정이나 이벤트에 따라 백그라운드에서 실행되며, 변화하는 컨텍스트를 모니터링하고 주의가 필요한 사항을 판단해 업데이트, 산출물 또는 액션을 선제적으로 전달합니다.*

*   [📰 Always-on Hacker News Briefing Agent](always_on_agents/always_on_hn_briefing_agent/) - 매일 순위가 매겨진 브리핑을 Slack이나 이메일로 전송하는 예약형 스카우트
*   [📡 Release Radar Agent](always_on_agents/release_radar_agent/) - 의존성 릴리스를 모니터링하고 호환성 파괴 변경, 지원 중단, 보안 및 메이저 버전 업데이트를 알려줍니다

### 🤝 멀티 에이전트 팀

*여러 에이전트가 협업하여 복잡하고 도메인 간에 걸친 작업을 해결합니다.*

*   [🧲 AI Competitor Intelligence Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/ai_competitor_intelligence_agent_team/) - 경쟁사 웹사이트를 기반으로 구조화된 경쟁 분석 리포트를 작성합니다
*   [💲 AI Finance Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/ai_finance_agent_team/) - Python 20줄로 만드는 금융 애널리스트 팀
*   [🎨 AI Game Design Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/ai_game_design_agent_team/) - 디자인 전문가 에이전트 군단이 만드는 완성형 게임 콘셉트
*   [🧭 AG2 Adaptive Research Team](advanced_ai_agents/multi_agent_apps/agent_teams/ag2_adaptive_research_team/) - AG2 기반 라우팅 및 폴백을 갖춘 에이전트 팀워크
*   [👨‍⚖️ AI Legal Agent Team (클라우드 & 로컬)](advanced_ai_agents/multi_agent_apps/agent_teams/ai_legal_agent_team/) - 법률 전문가 팀이 수행하는 리서치, 계약 분석 및 전략 수립
*   [💼 AI Recruitment Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/ai_recruitment_agent_team/) - 이력서 스크리닝부터 면접 일정 조율까지 엔드투엔드 자동화
*   [🏠 AI Real Estate Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/ai_real_estate_agent_team) - 매물 검색, 시장 분석 및 추천
*   [👨‍💼 AI Services Agency (CrewAI)](advanced_ai_agents/multi_agent_apps/agent_teams/ai_services_agency/) - 소프트웨어 프로젝트의 범위를 정의하고 계획을 세우는 디지털 에이전시
*   [👨‍🏫 AI Teaching Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/ai_teaching_agent_team/) - 완벽한 학습 경로를 설계해 주는 에이전트 교수진
*   [💻 Multimodal Coding Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/multimodal_coding_agent_team/) - 코딩 문제를 사진으로 찍으면 샌드박스 검증된 풀이를 제공합니다
*   [✨ Multimodal Design Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/multimodal_design_agent_team/) - Gemini 기반 전문가 패널의 디자인 비평
*   [🎨 🍌 Multimodal UI/UX Feedback Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/multimodal_uiux_feedback_agent_team/) - 랜딩 페이지 피드백과 자동 생성된 개선 버전 제공
*   [🌏 AI Travel Planner Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/ai_travel_planner_agent_team/) - 팀이 함께 완성하는 종합 여행 일정표

### 🗣️ 음성 AI 에이전트

*실시간 음성 API를 사용하는 음성 입력·출력 에이전트.*

*   [🗣️ AI Audio Tour Agent](voice_ai_agents/ai_audio_tour_agent/) - 위치, 관심사, 속도에 맞춘 셀프 가이드 오디오 투어
*   [📞 Customer Support Voice Agent](voice_ai_agents/customer_support_voice_agent/) - 자체 문서를 근거로 응답하는 음성 고객 지원
*   [🛡️ Insurance Claim Live Agent Team](voice_ai_agents/insurance_claim_live_agent_team/) - 음성으로 청구를 접수해 Rivulet 청구 파일을 작성하고 웹캠으로 손상을 확인하며 사고 상황을 스케치합니다
*   [🔊 Voice RAG Agent (OpenAI SDK)](voice_ai_agents/voice_rag_openaisdk/) - PDF에 질문하고 음성으로 답변을 듣습니다
*   [🎙️ OpenSource Voice Dictation Agent (Wispr Flow 클론)](https://github.com/akshayaggarwal99/jarvis-ai-assistant) <sub>↗ 외부</sub> - 말하는 위치에 바로 텍스트를 입력해 주는 오픈소스 음성 받아쓰기

### 🖼️ 생성형 UI 및 에이전틱 프런트엔드

*텍스트만이 아니라 폼, 카드, 차트, 편집 가능한 계획 등 인터랙티브 UI 컴포넌트를 렌더링하는 에이전트.*

*   [🗂️ Generative UI Starter Project](generative_ui_agents/generative-ui-starter-project/) - 사용자와 에이전트가 함께 작업하는 채팅 기반 칸반 보드
*   [🪙 AI Financial Coach Agent](generative_ui_agents/ai-financial-coach-agent/) - 예산, 저축, 부채 계획을 인터랙티브 카드로 시각화
*   [📊 AI Dashboard Canvas Agent](generative_ui_agents/ai-dashboard-canvas-agent/) - 채팅으로 대시보드를 설명하면 라이브 캔버스에 차트가 조립됩니다
*   [🛠️ AI MCP App Builder](generative_ui_agents/ai-mcp-app-builder/) - MCP 앱을 설명하면 즉시 실행 가능한 샌드박스 인스턴스를 반환합니다
*   [✈️ MCP Apps Generative UI Showcase](generative_ui_agents/mcp-apps-generative-ui-showcase/) - 항공편 검색을 포함해 실제 인터랙티브 UI를 렌더링하는 MCP 앱
*   [🎛️ AI Shadcn Component Generator](generative_ui_agents/ai-shadcn-component-generator/) - 채팅을 통해 프로덕션 수준의 shadcn 컴포넌트를 생성합니다
*   [🔍 AI Deep Research Agent](generative_ui_agents/ai-deep-research-agent/) - 모든 도구 호출이 라이브 워크스페이스 카드로 렌더링되는 리서치

### 🎮 자율 게임 플레이 에이전트

*추론, 전략, 실행까지 게임을 처음부터 끝까지 스스로 플레이하는 에이전트.*

*   [🎮 AI 3D Pygame Agent](advanced_ai_agents/autonomous_game_playing_agent_apps/ai_3dpygame_r1/) - DeepSeek R1이 PyGame 코드를 작성하고 브라우저 에이전트가 실시간으로 실행합니다
*   [♜ AI Chess Agent](advanced_ai_agents/autonomous_game_playing_agent_apps/ai_chess_agent/) - 유효성 검증이 포함된 백 에이전트 대 흑 에이전트 대결
*   [🎲 AI Tic-Tac-Toe Agent](advanced_ai_agents/autonomous_game_playing_agent_apps/ai_tic_tac_toe_agent/) - 서로 다른 두 LLM이 한 수씩 맞붙습니다

### ♾️ MCP AI 에이전트

*Model Context Protocol을 통해 외부 도구 및 데이터와 연결되는 에이전트.*

*   [♾️ Browser MCP Agent](mcp_ai_agents/browser_mcp_agent/) - MCP를 통해 자연어로 실제 브라우저를 제어합니다
*   [🐙 GitHub MCP Agent](mcp_ai_agents/github_mcp_agent/) - 자연어로 모든 저장소를 탐색하고 분석합니다
*   [📑 Notion MCP Agent](mcp_ai_agents/notion_mcp_agent) - 터미널에서 Notion 페이지와 대화합니다
*   [🌍 AI Travel Planner MCP Agent](mcp_ai_agents/ai_travel_planner_mcp_agent_team) - 실시간 Airbnb 및 Google Maps 데이터를 활용한 여행 일정 생성
*   [🔀 Multi-MCP Agent Router](mcp_ai_agents/multi_mcp_agent_router/) - 각자 전용 MCP 서버에 연결된 전문 에이전트 라우터
*   [🔌 OpenAI Remote MCP Tool Bridge](mcp_ai_agents/openai_remote_mcp_bridge/) - OpenAI Function Calling을 원격 MCP 서버에 직접 연결합니다

### 📀 RAG (검색 증강 생성)

*단순 체인부터 에이전틱·멀티소스까지 다양한 검색 파이프라인.*

*   [🔥 Agentic RAG with Embedding Gemma](rag_tutorials/agentic_rag_embedding_gemma) - EmbeddingGemma와 Llama 3.2 기반 완전 로컬 에이전틱 RAG
*   [🧐 Agentic RAG with Reasoning](rag_tutorials/agentic_rag_with_reasoning/) - 검색 과정에서 에이전트의 단계별 추론 과정을 확인합니다
*   [📰 AI Blog Search (RAG)](rag_tutorials/ai_blog_search/) - LangGraph로 구축한 블로그 콘텐츠 대상 에이전틱 검색
*   [🔍 Autonomous RAG](rag_tutorials/autonomous_rag/) - GPT-4o가 PDF에서 답변하고 필요 시 웹 검색으로 폴백합니다
*   [🔄 Contextual AI RAG Agent](rag_tutorials/contextualai_rag_agent/) - 매니지드 RAG: 데이터스토어에서 근거 기반 채팅까지 몇 분 만에 구축
*   [🔄 Corrective RAG (CRAG)](rag_tutorials/corrective_rag/) - 답변 전 검색 결과를 스스로 평가하고 재시도하는 RAG
*   [📎 Typed Agentic RAG with Pydantic AI](rag_tutorials/agentic_typed_rag_pydanticai/) - 정확한 인용이 포함된 검증 답변, 근거가 부족할 경우 응답 거부
*   [🐋 Deepseek Local RAG Agent](rag_tutorials/deepseek_local_rag_agent/) - 보유 문서를 대상으로 한 로컬 DeepSeek 추론
*   [🤔 Gemini Agentic RAG](rag_tutorials/gemini_agentic_rag/) - Gemini Flash Thinking 기반 쿼리 재작성 및 웹 폴백
*   [👀 Hybrid Search RAG (클라우드)](rag_tutorials/hybrid_search_rag/) - 키워드 및 벡터 검색 결과를 Claude에 제공
*   [🔄 Llama 3.1 Local RAG](rag_tutorials/llama3.1_local_rag/) - 모든 웹페이지와 완전 오프라인으로 대화합니다
*   [🖥️ Local Hybrid Search RAG](rag_tutorials/local_hybrid_search_rag/) - 모든 구성 요소를 로컬 머신에서 실행하는 하이브리드 검색
*   [🧬 Multimodal Agentic RAG](rag_tutorials/multimodal_agentic_rag/) - 텍스트, PDF, 이미지, 오디오, 비디오에 대해 출처와 함께 답변합니다
*   [🦙 Local RAG Agent](rag_tutorials/local_rag_agent/) - API 키 없이 동작하는 Llama 3.2 및 Qdrant 구성
*   [🧩 RAG-as-a-Service](rag_tutorials/rag-as-a-service/) - 50줄 미만으로 구현하는 프로덕션 RAG 서비스
*   [✨ RAG Agent with Cohere](rag_tutorials/rag_agent_cohere/) - 웹 검색 폴백을 지원하는 Command R7B 검색
*   [⛓️ Basic RAG Chain](rag_tutorials/rag_chain/) - 제약 연구에 적용한 최소 구성 검색 파이프라인
*   [📠 RAG with Database Routing](rag_tutorials/rag_database_routing/) - 각 질문을 알맞은 데이터베이스로 자동 라우팅합니다
*   [🖼️ Vision RAG](rag_tutorials/vision_rag/) - Embed-4로 이미지와 PDF 페이지에 대해 질문합니다
*   [🩺 RAG Failure Diagnostics Clinic](rag_tutorials/rag_failure_diagnostics_clinic/) - RAG 파이프라인이 오답을 내는 원인을 체계적으로 진단합니다
*   [🕸️ Knowledge Graph RAG with Citations](rag_tutorials/knowledge_graph_rag_citations/) - 검증 가능한 출처 표기가 포함된 멀티홉 답변

### 💾 메모리 기반 LLM 앱

*세션을 넘어 대화 내용과 사용자 상태를 기억하는 에이전트와 챗봇.*

*   [💾 AI ArXiv Agent with Memory](advanced_llm_apps/llm_apps_with_memory_tutorials/ai_arxiv_agent_memory/) - 사용자의 연구 관심사를 기억하는 논문 검색
*   [🛩️ AI Travel Agent with Memory](advanced_llm_apps/llm_apps_with_memory_tutorials/ai_travel_agent_memory/) - 선호도를 기억하는 여행 어시스턴트
*   [💬 Llama3 Stateful Chat](advanced_llm_apps/llm_apps_with_memory_tutorials/llama3_stateful_chat/) - Llama 3 기반 세션 지속형 채팅
*   [📝 LLM App with Personalized Memory](advanced_llm_apps/llm_apps_with_memory_tutorials/llm_app_personalized_memory/) - 대화가 바뀌어도 문맥을 유지하는 챗봇
*   [🗄️ Local ChatGPT Clone with Memory](advanced_llm_apps/llm_apps_with_memory_tutorials/local_chatgpt_with_memory/) - 사용자별 개인 메모리를 갖춘 완전 로컬 클론
*   [🧠 Multi-LLM Application with Shared Memory](advanced_llm_apps/llm_apps_with_memory_tutorials/multi_llm_memory/) - 서로 다른 모델이 하나의 대화 메모리를 공유합니다

### 💬 Chat with X

*모든 데이터 소스를 채팅 인터페이스로 전환하세요.*

*   [💬 Chat with GitHub (GPT & Llama3)](advanced_llm_apps/chat_with_X_tutorials/chat_with_github/) - 30줄의 RAG로 모든 저장소에 질문하기
*   [📨 Chat with Gmail](advanced_llm_apps/chat_with_X_tutorials/chat_with_gmail/) - 받은편지함에 직접 질문하기
*   [📄 Chat with PDF (GPT & Llama3)](advanced_llm_apps/chat_with_X_tutorials/chat_with_pdf/) - Python 30줄로 만드는 클래식 PDF 채팅
*   [📚 Chat with Research Papers (ArXiv) (GPT & Llama3)](advanced_llm_apps/chat_with_X_tutorials/chat_with_research_papers/) - GPT-4o와 대화하며 arXiv 탐색하기
*   [📝 Chat with Substack](advanced_llm_apps/chat_with_X_tutorials/chat_with_substack/) - 모든 뉴스레터 아카이브와 대화하기
*   [📽️ Chat with YouTube Videos](advanced_llm_apps/chat_with_X_tutorials/chat_with_youtube_videos/) - 자막을 기반으로 동영상에 질문하기

### 🎯 LLM 최적화 도구

*품질 저하 없이 토큰 사용량, 컨텍스트 크기, API 비용을 줄입니다.*

*   [🎯 Toonify Token Optimization](advanced_llm_apps/llm_optimization_tools/toonify_token_optimization/) - TOON 형식을 사용해 LLM API 비용을 30~60% 절감합니다
*   [🧠 Headroom Context Optimization](advanced_llm_apps/llm_optimization_tools/headroom_context_optimization/) - LLM API 비용을 50~90% 절감합니다

### 🔧 LLM 파인튜닝

*오픈소스 모델을 위한 엔드투엔드 파인튜닝 레시피.*

*   [🦥 Gemma 3 Fine-tuning](advanced_llm_apps/llm_finetuning_tutorials/gemma3_finetuning/) - Unsloth 기반 4비트 LoRA, 간결하고 읽기 쉬운 구성
*   [🦙 Llama 3.2 Fine-tuning](advanced_llm_apps/llm_finetuning_tutorials/llama3.2_finetuning/) - Colab에서 무료로 30줄 만에 파인튜닝

### 🧑‍🏫 AI 에이전트 프레임워크 속성 강좌

*주요 에이전트 프레임워크에 대한 심화 튜토리얼.*

*   [Google ADK 속성 강좌](ai_agent_framework_crash_course/google_adk_crash_course/) - 스타터 에이전트, 구조화 출력, 도구(내장·함수·서드파티·MCP), 메모리, 콜백, 플러그인, 멀티 에이전트 패턴. 모델에 구애받지 않습니다.
*   [OpenAI Agents SDK 속성 강좌](ai_agent_framework_crash_course/openai_sdk_crash_course/) - 스타터 에이전트, 함수 호출, 구조화 출력, 도구, 메모리, 평가, 핸드오프, 스웜 오케스트레이션 및 라우팅 로직.

---

<div align="center">

⭐ **[저장소에 스타를 눌러](https://github.com/parag2884/rivulet-llm-studio/stargazers)** 새 템플릿이 추가될 때 알림을 받아보세요.

<sub>
<!-- Keep these links. Translations will automatically update with the README. -->
<a href="https://www.readme-i18n.com/parag2884/rivulet-llm-studio?lang=de">Deutsch</a> ·
<a href="https://www.readme-i18n.com/parag2884/rivulet-llm-studio?lang=es">Español</a> ·
<a href="https://www.readme-i18n.com/parag2884/rivulet-llm-studio?lang=fr">français</a> ·
<a href="https://www.readme-i18n.com/parag2884/rivulet-llm-studio?lang=ja">日本語</a> ·
<a href="https://www.readme-i18n.com/parag2884/rivulet-llm-studio?lang=ko">한국어</a> ·
<a href="https://www.readme-i18n.com/parag2884/rivulet-llm-studio?lang=pt">Português</a> ·
<a href="https://www.readme-i18n.com/parag2884/rivulet-llm-studio?lang=ru">Русский</a> ·
<a href="https://www.readme-i18n.com/parag2884/rivulet-llm-studio?lang=zh">中文</a>
</sub>

<sub>Apache-2.0 · <a href="LICENSE">LICENSE</a> 참고 · 포크하고, 배포하고, 판매하세요.</sub>

</div>
