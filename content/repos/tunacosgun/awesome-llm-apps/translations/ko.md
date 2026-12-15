<p align="center">
  <a href="http://tunahancosgun.dev">
    <img src="docs/banner/unwind_black.png" width="900px" alt="Awesome LLM Apps">
  </a>
</p>

<p align="center">
  <!-- Keep these links. Translations will automatically update with the README. -->
  <a href="https://www.readme-i18n.com/tunacosgun/awesome-llm-apps?lang=de">Deutsch</a> | 
  <a href="https://www.readme-i18n.com/tunacosgun/awesome-llm-apps?lang=es">Español</a> | 
  <a href="https://www.readme-i18n.com/tunacosgun/awesome-llm-apps?lang=fr">français</a> | 
  <a href="https://www.readme-i18n.com/tunacosgun/awesome-llm-apps?lang=ja">日本語</a> | 
  <a href="https://www.readme-i18n.com/tunacosgun/awesome-llm-apps?lang=ko">한국어</a> | 
  <a href="https://www.readme-i18n.com/tunacosgun/awesome-llm-apps?lang=pt">Português</a> | 
  <a href="https://www.readme-i18n.com/tunacosgun/awesome-llm-apps?lang=ru">Русский</a> | 
  <a href="https://www.readme-i18n.com/tunacosgun/awesome-llm-apps?lang=zh">中文</a>
</p>

<hr/>

<div align="center">

# 🌟 Awesome LLM Apps

<p><strong>바로 실행할 수 있는 100+ AI Agent & RAG 앱 — 클론하고, 커스터마이징하고, 배포하세요.</strong><br/>
AI Agents · 멀티 에이전트 팀 · MCP Agents · RAG · 음성 Agent · Agent Skills · 파인튜닝</p>

<p>
<strong>무료 단계별 튜토리얼은 <a href="https://tunahancosgun.dev">Tunasoft Yazılım</a>에서 확인하세요</strong><br/>
<strong>Claude · Gemini · OpenAI · xAI · Qwen · Llama 지원</strong>
</p>

<p>
<a href="https://github.com/tunacosgun/awesome-llm-apps/stargazers"><img src="https://img.shields.io/github/stars/tunacosgun/awesome-llm-apps?style=for-the-badge&logo=github&color=FFD700" alt="Stars"></a>
<a href="https://github.com/tunacosgun/awesome-llm-apps/network/members"><img src="https://img.shields.io/github/forks/tunacosgun/awesome-llm-apps?style=for-the-badge&logo=github&color=4FC3F7" alt="Forks"></a>
<a href="https://github.com/tunacosgun/awesome-llm-apps/graphs/contributors"><img src="https://img.shields.io/github/contributors/tunacosgun/awesome-llm-apps?style=for-the-badge&color=22C55E" alt="Contributors"></a>
<a href="LICENSE"><img src="https://img.shields.io/github/license/tunacosgun/awesome-llm-apps?style=for-the-badge&color=8B5CF6" alt="License"></a>
<img src="https://img.shields.io/github/last-commit/tunacosgun/awesome-llm-apps?style=for-the-badge&color=F97316" alt="Last Commit">
</p>

<p>
<a href="#-quick-start"><kbd> &nbsp; 🚀 빠른 시작 &nbsp; </kbd></a>
<a href="#-featured-ai-projects"><kbd> &nbsp; 📂 템플릿 둘러보기 &nbsp; </kbd></a>
<a href="https://tunahancosgun.dev"><kbd> &nbsp; 📚 단계별 튜토리얼 &nbsp; </kbd></a>
</p>

<a href="https://trendshift.io/repositories/9876" target="_blank">
  <img src="https://trendshift.io/api/badge/repositories/9876" width="220" alt="Featured on Trendshift">
</a>

</div>

---

## 💡 프로젝트 배경

새로운 LLM 프로젝트를 시작할 때마다 동일한 RAG 파이프라인, 에이전트 루프, MCP 연동을 매번 처음부터 다시 만들 필요는 없습니다.

**Awesome LLM Apps는 바로 실행 가능한 템플릿 모음집입니다** — 포크하고 커스터마이징하여 프로덕션 LLM 앱으로 바로 출시할 수 있는 스타터 코드를 제공합니다. 모든 템플릿은 다른 곳에서 긁어온 것이 아닌 전체 소스 코드가 포함된 독립 실행형 구현입니다.

- 🛠️ **단순 큐레이션이 아닌 직접 제작** - 모든 템플릿은 오리지널 작업물이며 공개 전 엔드투엔드 테스트를 거칩니다.
- 🧪 **3줄 명령어로 실행** - 깨진 `requirements.txt`나 "알아서 채워 넣으세요" 식의 부실한 스캐폴딩이 없습니다.
- 🧠 **최신 AI 스택 전반을 포괄** - AI Agents, 멀티 에이전트 팀, MCP Agents, 음성 AI Agent, RAG, Agent Skills, 파인튜닝.
- 🌐 **프로바이더 독립적** - 설정 변경만으로 Claude, Gemini, GPT, Llama, Qwen, xAI 등을 손쉽게 전환할 수 있습니다.
- 📚 **단계별 튜토리얼** - 모든 주요 템플릿에 대해 [Tunasoft Yazılım](https://tunahancosgun.dev)에서 무료 가이드를 제공합니다.
- 💸 **Apache-2.0** - 포크, 배포, 상업적 판매 모두 자유롭습니다. 유료 장벽, 회원가입, 텔레메트리가 없습니다.

> ⭐ **시간을 절약하는 데 도움이 되었다면 [저장소에 스타를 눌러 주세요](https://github.com/tunacosgun/awesome-llm-apps/stargazers) — 다른 개발자들이 이 프로젝트를 발견하는 데 큰 도움이 됩니다.**

## 🚀 빠른 시작

**30초** 만에 첫 번째 에이전트를 실행해 보세요:

```bash
git clone https://github.com/tunacosgun/awesome-llm-apps.git
cd awesome-llm-apps/starter_ai_agents/ai_travel_agent
pip install -r requirements.txt
streamlit run travel_agent.py
```


## 🔥 이달의 추천 템플릿

| 템플릿 | 설명 | 스택 |
|---|---|---|
| [🧠 DevPulse AI](advanced_ai_agents/multi_agent_apps/devpulse_ai/) | 개발 팀을 위한 멀티 에이전트 시그널 인텔리전스 | Multi-agent |
| [🏠 홈 리노베이션 Agent](advanced_ai_agents/multi_agent_apps/ai_home_renovation_agent) | 사진 → Nano Banana Pro 기반 AI 리디자인 | Vision + Multi-agent |
| [♾️ 자가 개선 Agent Skills](awesome_agent_skills/self-improving-agent-skills/) | Gemini와 ADK를 사용해 Agent Skills를 자동 최적화 | Agent Skills + ADK |

> 📬 [Tunasoft Yazılım을 구독](https://tunahancosgun.dev)하고 새 템플릿과 튜토리얼 소식을 받아보세요.

## 📑 목차

<details open>
<summary><strong>13개 카테고리 · 클릭하여 펼치기</strong></summary>

- [🌱 스타터 AI Agent](#-starter-ai-agents)
- [🚀 어드밴스드 AI Agent](#-advanced-ai-agents)
- [🎮 자율 게임 플레이 Agent](#-autonomous-game-playing-agents)
- [🤝 멀티 에이전트 팀](#-multi-agent-teams)
- [🗣️ 음성 AI Agent](#️-voice-ai-agents)
- [♾️ MCP AI Agent](#-mcp-ai-agents)
- [📀 RAG 튜토리얼](#-rag-retrieval-augmented-generation)
- [🧩 Awesome Agent Skills](#-awesome-agent-skills)
- [💾 메모리를 갖춘 LLM 앱 튜토리얼](#-llm-apps-with-memory-tutorials)
- [💬 Chat with X 튜토리얼](#-chat-with-x-tutorials)
- [🎯 LLM 최적화 도구](#-llm-optimization-tools)
- [🔧 LLM 파인튜닝 튜토리얼](#-llm-fine-tuning-tutorials)
- [🧑‍🏫 AI Agent 프레임워크 집중 강좌](#-ai-agent-framework-crash-course)

</details>

## 📂 주요 AI 프로젝트

### 🌱 스타터 AI Agent
*API 키 하나만으로 실행되는 단일 파일 에이전트 — 시작하기에 가장 좋습니다.*

*   [🎙️ AI 블로그-투-팟캐스트 Agent](starter_ai_agents/ai_blog_to_podcast_agent/)
*   [❤️‍🩹 AI 이별 회복 Agent](starter_ai_agents/ai_breakup_recovery_agent/)
*   [📊 AI 데이터 분석 Agent](starter_ai_agents/ai_data_analysis_agent/)
*   [🩻 AI 의료 영상 Agent](starter_ai_agents/ai_medical_imaging_agent/)
*   [😂 AI 밈 생성 Agent (브라우저)](starter_ai_agents/ai_meme_generator_agent_browseruse/)
*   [🎵 AI 음악 생성 Agent](starter_ai_agents/ai_music_generator_agent/)
*   [🛫 AI 여행 플래너 Agent (로컬 & 클라우드)](starter_ai_agents/ai_travel_agent/)
*   [✨ Gemini 멀티모달 Agent](starter_ai_agents/gemini_multimodal_agent_demo/)
*   [🔄 Mixture of Agents](starter_ai_agents/mixture_of_agents/)
*   [📊 xAI 금융 Agent](starter_ai_agents/xai_finance_agent/)
*   [🔍 OpenAI 리서치 Agent](starter_ai_agents/openai_research_agent/)
*   [🕸️ 웹 스크래핑 AI Agent (로컬 & 클라우드 SDK)](starter_ai_agents/web_scraping_ai_agent/)

### 🚀 어드밴스드 AI Agent
*도구, 메모리, 다단계 추론을 갖춘 프로덕션 스타일 에이전트.*

*   [🏚️ 🍌 Nano Banana Pro 기반 AI 홈 리노베이션 Agent](advanced_ai_agents/multi_agent_apps/ai_home_renovation_agent)
*   [🧠 DevPulse AI - 멀티 에이전트 시그널 인텔리전스](advanced_ai_agents/multi_agent_apps/devpulse_ai/)
*   [🔍 AI 딥 리서치 Agent](advanced_ai_agents/single_agent_apps/ai_deep_research_agent/)
*   [📊 AI VC 실사(Due Diligence) Agent 팀](advanced_ai_agents/multi_agent_apps/agent_teams/ai_vc_due_diligence_agent_team)
*   [🔬 AI 리서치 플래너 & 실행기 (Google Interactions API)](advanced_ai_agents/single_agent_apps/research_agent_gemini_interaction_api)
*   [🤝 AI 컨설턴트 Agent](advanced_ai_agents/single_agent_apps/ai_consultant_agent)
*   [🏗️ AI 시스템 아키텍트 Agent](advanced_ai_agents/single_agent_apps/ai_system_architect_r1/)
*   [💰 AI 재무 코치 Agent](advanced_ai_agents/multi_agent_apps/ai_financial_coach_agent/)
*   [🎬 AI 영화 제작 Agent](advanced_ai_agents/single_agent_apps/ai_movie_production_agent/)
*   [📈 AI 투자 Agent](advanced_ai_agents/single_agent_apps/ai_investment_agent/)
*   [🏋️‍♂️ AI 건강 & 피트니스 Agent](advanced_ai_agents/single_agent_apps/ai_health_fitness_agent/)
*   [🚀 AI 제품 출시 인텔리전스 Agent](advanced_ai_agents/multi_agent_apps/product_launch_intelligence_agent)
*   [🔍 AI 사기 조사 Agent](advanced_ai_agents/single_agent_apps/ai_fraud_investigation_agent/)
*   [🗞️ AI 저널리스트 Agent](advanced_ai_agents/single_agent_apps/ai_journalist_agent/)
*   [🧠 AI 멘탈 웰빙 Agent](advanced_ai_agents/multi_agent_apps/ai_mental_wellbeing_agent/)
*   [📑 AI 회의 Agent](advanced_ai_agents/single_agent_apps/ai_meeting_agent/)
*   [🧬 AI 자가 진화 Agent](advanced_ai_agents/multi_agent_apps/ai_self_evolving_agent/)
*   [👨🏻‍💼 AI 세일즈 인텔리전스 Agent 팀](advanced_ai_agents/multi_agent_apps/agent_teams/ai_sales_intelligence_agent_team)
*   [🎧 AI 소셜 미디어 뉴스 및 팟캐스트 Agent](advanced_ai_agents/multi_agent_apps/ai_news_and_podcast_agents/)
*   [🌐 Openwork - 오픈 브라우저 자동화 Agent](https://github.com/accomplish-ai/openwork) <sub>↗ 외부</sub>
*   [🛡️ 신뢰 게이트 기반 멀티 에이전트 리서치 팀](advanced_ai_agents/multi_agent_apps/trust_gated_agent_team/)

### 🎮 자율 게임 플레이 Agent
*추론, 전략, 액션까지 게임을 처음부터 끝까지 스스로 플레이하는 에이전트.*

*   [🎮 AI 3D Pygame Agent](advanced_ai_agents/autonomous_game_playing_agent_apps/ai_3dpygame_r1/)
*   [♜ AI 체스 Agent](advanced_ai_agents/autonomous_game_playing_agent_apps/ai_chess_agent/)
*   [🎲 AI 틱택토 Agent](advanced_ai_agents/autonomous_game_playing_agent_apps/ai_tic_tac_toe_agent/)

### 🤝 멀티 에이전트 팀
*여러 에이전트가 협업하여 복잡한 크로스 도메인 작업을 수행합니다.*

*   [🧲 AI 경쟁사 인텔리전스 Agent 팀](advanced_ai_agents/multi_agent_apps/agent_teams/ai_competitor_intelligence_agent_team/)
*   [💲 AI 금융 Agent 팀](advanced_ai_agents/multi_agent_apps/agent_teams/ai_finance_agent_team/)
*   [🎨 AI 게임 디자인 Agent 팀](advanced_ai_agents/multi_agent_apps/agent_teams/ai_game_design_agent_team/)
*   [🧭 AG2 적응형 리서치 팀](advanced_ai_agents/multi_agent_apps/agent_teams/ag2_adaptive_research_team/)
*   [👨‍⚖️ AI 법률 Agent 팀 (클라우드 & 로컬)](advanced_ai_agents/multi_agent_apps/agent_teams/ai_legal_agent_team/)
*   [💼 AI 채용 Agent 팀](advanced_ai_agents/multi_agent_apps/agent_teams/ai_recruitment_agent_team/)
*   [🏠 AI 부동산 Agent 팀](advanced_ai_agents/multi_agent_apps/agent_teams/ai_real_estate_agent_team)
*   [👨‍💼 AI 서비스 에이전시 (CrewAI)](advanced_ai_agents/multi_agent_apps/agent_teams/ai_services_agency/)
*   [👨‍🏫 AI 교육 Agent 팀](advanced_ai_agents/multi_agent_apps/agent_teams/ai_teaching_agent_team/)
*   [💻 멀티모달 코딩 Agent 팀](advanced_ai_agents/multi_agent_apps/agent_teams/multimodal_coding_agent_team/)
*   [✨ 멀티모달 디자인 Agent 팀](advanced_ai_agents/multi_agent_apps/agent_teams/multimodal_design_agent_team/)
*   [🎨 🍌 Nano Banana 기반 멀티모달 UI/UX 피드백 Agent 팀](advanced_ai_agents/multi_agent_apps/agent_teams/multimodal_uiux_feedback_agent_team/)
*   [🌏 AI 여행 플래너 Agent 팀](/advanced_ai_agents/multi_agent_apps/agent_teams/ai_travel_planner_agent_team/)

### 🗣️ 음성 AI Agent
*실시간 음성 API를 사용하는 음성 입력·출력 에이전트.*

*   [🗣️ AI 오디오 투어 Agent](voice_ai_agents/ai_audio_tour_agent/)
*   [📞 고객 지원 음성 Agent](voice_ai_agents/customer_support_voice_agent/)
*   [🔊 음성 RAG Agent (OpenAI SDK)](voice_ai_agents/voice_rag_openaisdk/)
*   [🎙️ 오픈소스 음성 받아쓰기 Agent (Wispr Flow 클론)](https://github.com/akshayaggarwal99/jarvis-ai-assistant) <sub>↗ 외부</sub>

### ♾️ MCP AI Agent
*Model Context Protocol을 통해 외부 도구 및 데이터와 연결되는 에이전트.*

*   [♾️ Browser MCP Agent](mcp_ai_agents/browser_mcp_agent/)
*   [🐙 GitHub MCP Agent](mcp_ai_agents/github_mcp_agent/)
*   [📑 Notion MCP Agent](mcp_ai_agents/notion_mcp_agent)
*   [🌍 AI 여행 플래너 MCP Agent](mcp_ai_agents/ai_travel_planner_mcp_agent_team)
*   [🔀 멀티 MCP Agent 라우터](mcp_ai_agents/multi_mcp_agent_router/)

### 📀 RAG (검색 증강 생성)
*단순 체인부터 에이전틱·멀티소스 파이프라인까지 다양한 검색 파이프라인.*

*   [🔥 Embedding Gemma 기반 Agentic RAG](rag_tutorials/agentic_rag_embedding_gemma)
*   [🧐 추론 기반 Agentic RAG](rag_tutorials/agentic_rag_with_reasoning/)
*   [📰 AI 블로그 검색 (RAG)](rag_tutorials/ai_blog_search/)
*   [🔍 자율 RAG (Autonomous RAG)](rag_tutorials/autonomous_rag/)
*   [🔄 Contextual AI RAG Agent](rag_tutorials/contextualai_rag_agent/)
*   [🔄 교정형 RAG (CRAG)](rag_tutorials/corrective_rag/)
*   [🐋 Deepseek 로컬 RAG Agent](rag_tutorials/deepseek_local_rag_agent/)
*   [🤔 Gemini Agentic RAG](rag_tutorials/gemini_agentic_rag/)
*   [👀 하이브리드 검색 RAG (클라우드)](rag_tutorials/hybrid_search_rag/)
*   [🔄 Llama 3.1 로컬 RAG](rag_tutorials/llama3.1_local_rag/)
*   [🖥️ 로컬 하이브리드 검색 RAG](rag_tutorials/local_hybrid_search_rag/)
*   [🦙 로컬 RAG Agent](rag_tutorials/local_rag_agent/)
*   [🧩 RAG-as-a-Service](rag_tutorials/rag-as-a-service/)
*   [✨ Cohere 기반 RAG Agent](rag_tutorials/rag_agent_cohere/)
*   [⛓️ 기본 RAG 체인](rag_tutorials/rag_chain/)
*   [📠 데이터베이스 라우팅 기반 RAG](rag_tutorials/rag_database_routing/)
*   [🖼️ 비전 RAG (Vision RAG)](rag_tutorials/vision_rag/)
*   [🩺 RAG 장애 진단 클리닉](rag_tutorials/rag_failure_diagnostics_clinic/)
*   [🕸️ 인용 포함 지식 그래프 RAG](rag_tutorials/knowledge_graph_rag_citations/)

### 🧩 Awesome Agent Skills
*모든 AI Agent 또는 LLM 워크플로우에 바로 연결할 수 있는 즉시 사용 가능한 스킬 파일.*

*   [♾️ 자가 개선 Agent Skills](awesome_agent_skills/self-improving-agent-skills/) - Gemini와 ADK를 사용해 Agent Skills를 자동 최적화

<details>
<summary><strong>📋 19개 전체 스킬 보기</strong></summary>

| 스킬 | 설명 |
|---|---|
| [🎓 학술 연구원](awesome_agent_skills/academic-researcher/) | 문헌 리뷰, 논문 분석, 인용 관리 |
| [🔍 코드 리뷰어](awesome_agent_skills/code-reviewer/) | 모범 사례 점검을 포함한 자동 코드 리뷰 |
| [✍️ 콘텐츠 크리에이터](awesome_agent_skills/content-creator/) | 블로그 글, 소셜 미디어, 마케팅 카피 |
| [📊 데이터 분석가](awesome_agent_skills/data-analyst/) | 데이터 탐색, 통계 분석, 인사이트 도출 |
| [🐛 디버거](awesome_agent_skills/debugger/) | 체계적인 버그 추적 및 근본 원인 분석 |
| [🤔 의사결정 도우미](awesome_agent_skills/decision-helper/) | 구조화된 의사결정 프레임워크 및 트레이드오프 분석 |
| [🔬 딥 리서치](awesome_agent_skills/deep-research/) | 다중 출처 리서치 및 종합 정리 |
| [📝 에디터](awesome_agent_skills/editor/) | 교정, 문체 개선, 명확성 향상 |
| [📧 이메일 작성기](awesome_agent_skills/email-drafter/) | 비즈니스 이메일 작성 |
| [✅ 팩트 체커](awesome_agent_skills/fact-checker/) | 주장 검증 및 출처 확인 |
| [💻 풀스택 개발자](awesome_agent_skills/fullstack-developer/) | 엔드투엔드 웹 앱 개발 |
| [📋 회의록 정리](awesome_agent_skills/meeting-notes/) | 회의 요약, 액션 아이템, 후속 조치 |
| [📅 프로젝트 플래너](awesome_agent_skills/project-planner/) | 로드맵, 마일스톤, 리소스 계획 |
| [🐍 Python 전문가](awesome_agent_skills/python-expert/) | Pythonic 코드, 패키징, 성능 최적화 |
| [🏃 스프린트 플래너](awesome_agent_skills/sprint-planner/) | 애자일 스프린트 계획 및 백로그 정리 |
| [🧭 전략 어드바이저](awesome_agent_skills/strategy-advisor/) | 비즈니스 전략 및 경쟁 분석 |
| [📖 테크니컬 라이터](awesome_agent_skills/technical-writer/) | 기술 문서, API 문서, 가이드 작성 |
| [🎨 UX 디자이너](awesome_agent_skills/ux-designer/) | UI/UX 디자인 피드백 및 와이어프레임 |
| [📈 시각화 전문가](awesome_agent_skills/visualization-expert/) | 차트, 대시보드, 데이터 스토리텔링 |

</details>

### 💾 메모리를 갖춘 LLM 앱 튜토리얼
*세션 간 대화와 사용자 상태를 기억하는 에이전트 및 챗봇.*

*   [💾 메모리 기반 AI ArXiv Agent](advanced_llm_apps/llm_apps_with_memory_tutorials/ai_arxiv_agent_memory/)
*   [🛩️ 메모리 기반 AI 여행 Agent](advanced_llm_apps/llm_apps_with_memory_tutorials/ai_travel_agent_memory/)
*   [💬 Llama3 상태 유지 채팅](advanced_llm_apps/llm_apps_with_memory_tutorials/llama3_stateful_chat/)
*   [📝 개인화 메모리 기반 LLM 앱](advanced_llm_apps/llm_apps_with_memory_tutorials/llm_app_personalized_memory/)
*   [🗄️ 메모리 기반 로컬 ChatGPT 클론](advanced_llm_apps/llm_apps_with_memory_tutorials/local_chatgpt_with_memory/)
*   [🧠 공유 메모리를 사용하는 멀티 LLM 애플리케이션](advanced_llm_apps/llm_apps_with_memory_tutorials/multi_llm_memory/)

### 💬 Chat with X 튜토리얼
*모든 데이터 소스를 채팅 인터페이스로 전환합니다.*

*   [💬 GitHub와 채팅하기 (GPT & Llama3)](advanced_llm_apps/chat_with_X_tutorials/chat_with_github/)
*   [📨 Gmail과 채팅하기](advanced_llm_apps/chat_with_X_tutorials/chat_with_gmail/)
*   [📄 PDF와 채팅하기 (GPT & Llama3)](advanced_llm_apps/chat_with_X_tutorials/chat_with_pdf/)
*   [📚 연구 논문(ArXiv)과 채팅하기 (GPT & Llama3)](advanced_llm_apps/chat_with_X_tutorials/chat_with_research_papers/)
*   [📝 Substack과 채팅하기](advanced_llm_apps/chat_with_X_tutorials/chat_with_substack/)
*   [📽️ YouTube 동영상과 채팅하기](advanced_llm_apps/chat_with_X_tutorials/chat_with_youtube_videos/)

### 🎯 LLM 최적화 도구
*품질을 유지하면서 토큰 사용량, 컨텍스트 크기, API 비용을 줄입니다.*

*   [🎯 Toonify 토큰 최적화](advanced_llm_apps/llm_optimization_tools/toonify_token_optimization/) - TOON 포맷으로 LLM API 비용 30–60% 절감
*   [🧠 Headroom 컨텍스트 최적화](advanced_llm_apps/llm_optimization_tools/headroom_context_optimization/) - LLM API 비용 50–90% 절감

### 🔧 LLM 파인튜닝 튜토리얼
*오픈소스 모델을 위한 엔드투엔드 파인튜닝 레시피.*

* [Gemma 3 파인튜닝](advanced_llm_apps/llm_finetuning_tutorials/gemma3_finetuning/)
* [Llama 3.2 파인튜닝](advanced_llm_apps/llm_finetuning_tutorials/llama3.2_finetuning/)

### 🧑‍🏫 AI Agent 프레임워크 집중 강좌
*주요 에이전트 프레임워크에 대한 심화 튜토리얼.*

[Google ADK 집중 강좌](ai_agent_framework_crash_course/google_adk_crash_course/)
  - 스타터 에이전트; 모델 비종속 (OpenAI, Claude)
  - 구조화된 출력 (Pydantic)
  - 도구: 내장 도구, 함수 도구, 서드파티 도구, MCP 도구
  - 메모리, 콜백, 플러그인
  - 단순 멀티 에이전트; 멀티 에이전트 패턴

[OpenAI Agents SDK 집중 강좌](ai_agent_framework_crash_course/openai_sdk_crash_course/)
  - 스타터 에이전트; 함수 호출; 구조화된 출력
  - 도구: 내장 도구, 함수 도구, 서드파티 연동
  - 메모리, 콜백, 평가
  - 멀티 에이전트 패턴; 에이전트 핸드오프
  - Swarm 오케스트레이션; 라우팅 로직


## 🙏 제작 및 유지보수

<p><strong>Tunahan Coşgun</strong> 및 <strong>Duygu Durmuş</strong> 제작·유지보수 — Tunasoft Yazılım</p>

<a href="https://github.com/tunacosgun/awesome-llm-apps/graphs/contributors">
  <img src="https://contrib.rocks/image?repo=tunacosgun/awesome-llm-apps&max=40&columns=10&anon=0" alt="주요 기여자" />
</a>

## ⭐ Star 히스토리

[![Star History Chart](https://api.star-history.com/svg?repos=tunacosgun/awesome-llm-apps&type=Date)](https://star-history.com/#tunacosgun/awesome-llm-apps&Date)

> 🌟 **새 템플릿 출시 알림을 놓치지 마세요 — [저장소에 스타를 눌러 주세요](https://github.com/tunacosgun/awesome-llm-apps).**

## 📜 라이선스

Apache-2.0. [LICENSE](LICENSE)를 참고하세요. 포크, 배포, 판매 모두 자유입니다.


## 기여자

- Tunahan Coşgun — <info@tunahancosgun.dev>
- Duygu Durmuş — <duygudurmus12@gmail.com>
