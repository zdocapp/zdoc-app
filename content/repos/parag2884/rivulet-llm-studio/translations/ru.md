<div align="center">

# Rivulet LLM Studio

**Контейнеризованная галерея LLM-агентов и панель управления, открывающая любой проект в один клик.**

Работает с Azure OpenAI, Claude, Gemini, GPT и локальными моделями.

**[Быстрый старт](#-run-one-now)** · **[Все шаблоны](#-browse-all-templates)**

</div>

<table>
  <tr>
    <td width="33.3%" align="center">
      <a href="agent_skills/project-graveyard/"><img src="docs/gallery/project-graveyard.png" alt="Project Graveyard: агент, который разбирает ваши заброшенные пет-проекты"></a>
      <sub><b>Project Graveyard</b></sub>
    </td>
    <td width="33.3%" align="center">
      <a href="voice_ai_agents/insurance_claim_live_agent_team/"><img src="docs/gallery/insurance-claim-live-team.png" alt="Insurance Claim Live Agent Team: урегулирование страховых заявок голосом в реальном времени"></a>
      <sub><b>Insurance Claim Live Agent Team</b></sub>
    </td>
    <td width="33.3%" align="center">
      <a href="advanced_ai_agents/single_agent_apps/ai_fraud_investigation_agent/"><img src="docs/gallery/ai-fraud-investigation.png" alt="AI Fraud Investigation Agent: перекрёстная проверка открытых реестров"></a>
      <sub><b>AI Fraud Investigation Agent</b></sub>
    </td>
  </tr>
  <tr>
    <td align="center">
      <a href="agent_skills/self-improving-agent-skills/"><img src="docs/gallery/self-improving-agent-skills.png" alt="Self-Improving Agent Skills: навыки, которые сами переписывают себя по результатам оценок"></a>
      <sub><b>Self-Improving Agent Skills</b></sub>
    </td>
    <td align="center">
      <a href="advanced_ai_agents/multi_agent_apps/ai_home_renovation_agent"><img src="docs/gallery/ai-home-renovation.png" alt="AI Home Renovation Agent: фото на входе, фотореалистичный редизайн на выходе"></a>
      <sub><b>AI Home Renovation Agent</b></sub>
    </td>
    <td align="center">
      <a href="always_on_agents/always_on_hn_briefing_agent/"><img src="docs/gallery/always-on-hn-briefing.png" alt="Always-on HN Briefing Agent: читает Hacker News, пока вы спите"></a>
      <sub><b>Always-on HN Briefing Agent</b></sub>
    </td>
  </tr>
</table>

## 🚀 Запустить прямо сейчас

Панель управления Studio (все проекты, Docker):

```bash
git clone https://github.com/parag2884/rivulet-llm-studio.git
cd rivulet-llm-studio
docker compose up --build
```

Откройте http://localhost:8080. Выберите проект и нажмите **Open app**. Rivulet Claims всегда доступен по адресу http://localhost:4177.

Или запустите отдельного Streamlit-агента без Docker:

```bash
cd starter_ai_agents/ai_travel_agent
pip install -r requirements.txt
streamlit run travel_agent.py
```

## 📂 Все шаблоны

### 🧩 Agent Skills

*Добавьте своему coding-агенту новые возможности. Установка одной командой, использование на естественном языке. Каждый навык содержит реальный код и проходит CI-проверку безопасности и качества. Работает с Claude Code, Codex, Cursor и другими coding-агентами. [Смотреть все навыки →](agent_skills/)*

*   [⚰️ Project Graveyard](agent_skills/project-graveyard/) - Находит все заброшенные вами пет-проекты, объясняет, почему каждый из них остановился, и помогает довести до конца тот, к которому стоит вернуться
*   [👁️ First Reader](agent_skills/first-reader/) - Моделирует реальных читателей, просматривающих ваш черновик, и сообщает, где они теряют интерес, где бросают чтение и что запоминают после, не переписывая ни слова
*   [🔭 Scope Creep Detector](agent_skills/scope-creep-detector/) - Проверяет, не вышел ли diff за пределы заявленной цели, и рекомендует, что оставить, разделить или обосновать
*   [🏺 Commit Archaeologist](agent_skills/commit-archaeologist/) - Восстанавливает, почему существует файл или фрагмент кода, на основе исходного коммита, последующих правок, совместных изменений и контекста
*   [🩺 Dependency Doctor](agent_skills/dependency-doctor/) - Проверяет манифест зависимостей на фиксацию пакетов стандартной библиотеки, устаревшие бэкпорты, незафиксированные версии, дублирующиеся ограничения и отозванные релизы
*   [🧠 Advisor Orchestrator Worker](agent_skills/advisor-orchestrator-worker/) - Мета-цикл с Claude Fable 5.1 в роли советника, GPT-6 Astra в роли оркестратора и Gemini 3.8 Flash в роли исполнителя
*   [♾️ Self-Improving Agent Skills](agent_skills/self-improving-agent-skills/) - Автоматически оптимизирует навыки агентов с помощью Gemini и ADK

### 🌱 Стартовые ИИ-агенты

*Однофайловые агенты, для запуска которых достаточно одного API-ключа — отличная точка входа.*

*   [🎙️ AI Blog to Podcast Agent](starter_ai_agents/ai_blog_to_podcast_agent/) - Превращает любой URL блога в озвученный выпуск подкаста
*   [❤️‍🩹 AI Breakup Recovery Agent](starter_ai_agents/ai_breakup_recovery_agent/) - Команда агентов, помогающая пережить расставание
*   [📊 AI Data Analysis Agent](starter_ai_agents/ai_data_analysis_agent/) - Задавайте вопросы по любому CSV- или Excel-файлу на естественном языке
*   [🩻 AI Medical Imaging Agent](starter_ai_agents/ai_medical_imaging_agent/) - Диагностический анализ рентгеновских снимков и сканов с помощью Gemini
*   [😂 AI Meme Generator Agent (Браузер)](starter_ai_agents/ai_meme_generator_agent_browseruse/) - Создаёт мемы, управляя настоящим браузером, а не API генерации изображений
*   [🎵 AI Music Generator Agent](starter_ai_agents/ai_music_generator_agent/) - Промпт на входе, MP3-трек на выходе
*   [🛫 AI Travel Agent (Локально и в облаке)](starter_ai_agents/ai_travel_agent/) - Персонализированные маршруты путешествий по дням
*   [💸 AI x402 Paying Agent](starter_ai_agents/ai_x402_paying_agent/) - Агент с кошельком, оплачивающий нужные данные за каждый вызов — без API-ключей
*   [✨ Gemini Multimodal Agent](starter_ai_agents/multimodal_ai_agent/) - Анализ видео и веб-поиск в одном агенте
*   [🔄 Mixture of Agents](starter_ai_agents/mixture_of_agents/) - Несколько LLM дают ответы, а одна модель объединяет их в лучший результат
*   [📊 xAI Finance Agent](starter_ai_agents/xai_finance_agent/) - Анализ акций в реальном времени на базе Grok
*   [🔍 OpenAI Research Agent](starter_ai_agents/openai_research_agent/) - Мультиагентное исследование тем с помощью OpenAI Agents SDK
*   [🕸️ Web Scraping AI Agent](starter_ai_agents/web_scraping_ai_agent/) - Опишите, что нужно извлечь, и агент выполнит скрапинг

### 🚀 Продвинутые ИИ-агенты

*Агенты производственного уровня с инструментами, памятью и многошаговым рассуждением.*

*   [🏚️ 🍌 AI Home Renovation Agent с Nano Banana Pro](advanced_ai_agents/multi_agent_apps/ai_home_renovation_agent) - Фото вашего помещения на входе, план ремонта и фотореалистичные рендеры на выходе
*   [🧠 DevPulse AI - Multi-Agent Signal Intelligence](advanced_ai_agents/multi_agent_apps/devpulse_ai/) - Собирает и оценивает технические сигналы в ежедневный аналитический дайджест
*   [🔍 AI Deep Research Agent](advanced_ai_agents/single_agent_apps/ai_deep_research_agent/) - Глубокий веб-поиск и исследование с OpenAI Agents SDK и Firecrawl
*   [📊 AI VC Due Diligence Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/ai_vc_due_diligence_agent_team) - Мультиагентный анализ инвестиций в стартапы на базе Gemini 3
*   [🔬 AI Research Planner & Executor (Google Interactions API)](advanced_ai_agents/single_agent_apps/research_agent_gemini_interaction_api) - Многоэтапное исследование с сохранением состояния диалога и автогенерацией инфографики
*   [🤝 AI Consultant Agent](advanced_ai_agents/single_agent_apps/ai_consultant_agent) - Анализ рынка и стратегические рекомендации на основе живого веб-поиска
*   [🏗️ AI System Architect Agent](advanced_ai_agents/single_agent_apps/ai_system_architect_r1/) - Архитектурный аудит с рассуждениями DeepSeek R1 и Claude
*   [💰 AI Financial Coach Agent](advanced_ai_agents/multi_agent_apps/ai_financial_coach_agent/) - Персонализированный анализ бюджета, долгов и сбережений
*   [🎬 AI Movie Production Agent](advanced_ai_agents/single_agent_apps/ai_movie_production_agent/) - Черновики сценария и идеи кастинга по однострочной концепции фильма
*   [📈 AI Investment Agent](advanced_ai_agents/single_agent_apps/ai_investment_agent/) - Сравнительные отчёты по акциям на основе данных Yahoo Finance
*   [📡 Earnings Call Analyst Agent](advanced_ai_agents/single_agent_apps/earnings_call_analyst_agent/) - Превращает записи отчётных звонков на YouTube в синхронизированное рабочее пространство аналитика
*   [🏋️‍♂️ AI Health & Fitness Agent](advanced_ai_agents/single_agent_apps/ai_health_fitness_agent/) - Индивидуальные планы питания и тренировок под ваши цели
*   [🚀 AI Product Launch Intelligence Agent](advanced_ai_agents/multi_agent_apps/product_launch_intelligence_agent) - Аналитика выхода на рынок по запускам конкурентов
*   [🔍 AI Fraud Investigation Agent](advanced_ai_agents/single_agent_apps/ai_fraud_investigation_agent/) - Перекрёстно проверяет открытые реестры, выявляя подозрительные организации
*   [🗞️ AI Journalist Agent](advanced_ai_agents/single_agent_apps/ai_journalist_agent/) - Исследует, пишет и редактирует статьи на любую тему
*   [🧠 AI Mental Wellbeing Agent](advanced_ai_agents/multi_agent_apps/ai_mental_wellbeing_agent/) - Скоординированная команда агентов для составления планов поддержки ментального здоровья
*   [📑 AI Meeting Agent](advanced_ai_agents/single_agent_apps/ai_meeting_agent/) - Контекст, отраслевые инсайты и стратегические сводки перед началом встречи
*   [🧬 AI Self-Evolving Agent](advanced_ai_agents/multi_agent_apps/ai_self_evolving_agent/) - Агенты, переписывающие собственные рабочие процессы с EvoAgentX
*   [👨🏻‍💼 AI Sales Intelligence Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/ai_sales_intelligence_agent_team) - Генерирует конкурентные карточки для продаж в реальном времени
*   [🎧 AI Social Media News and Podcast Agent](advanced_ai_agents/multi_agent_apps/ai_news_and_podcast_agents/) - Собирает ваши проверенные источники в сводки и сгенерированные подкасты
*   [🌐 Openwork - Open Browser Automation Agent](https://github.com/accomplish-ai/coworker) <sub>↗ внешний</sub> - Агент с открытым исходным кодом, управляющий настоящим браузером
*   [🛡️ Trust-Gated Multi-Agent Research Team](advanced_ai_agents/multi_agent_apps/trust_gated_agent_team/) - Каждый агент проверен, каждое действие записано в аудиторский журнал с хэш-цепочкой

### 🛰️ Постоянно работающие агенты

*Фоновые агенты, запускаемые по расписанию или событиям: они отслеживают изменения контекста, определяют, что требует внимания, и проактивно доставляют обновления, артефакты или действия.*

*   [📰 Always-on Hacker News Briefing Agent](always_on_agents/always_on_hn_briefing_agent/) - Агент по расписанию, отправляющий ранжированную ежедневную сводку в Slack или на почту
*   [📡 Release Radar Agent](always_on_agents/release_radar_agent/) - Отслеживает релизы зависимостей и уведомляет о критических изменениях, устареваниях, уязвимостях и мажорных версиях

### 🤝 Мультиагентные команды

*Несколько агентов работают вместе для решения сложных междисциплинарных задач.*

*   [🧲 AI Competitor Intelligence Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/ai_competitor_intelligence_agent_team/) - Структурированный разбор конкурентов на основе их собственных сайтов
*   [💲 AI Finance Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/ai_finance_agent_team/) - Команда финансовых аналитиков в 20 строках Python
*   [🎨 AI Game Design Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/ai_game_design_agent_team/) - Полноценные концепции игр от роя специалистов по геймдизайну
*   [🧭 AG2 Adaptive Research Team](advanced_ai_agents/multi_agent_apps/agent_teams/ag2_adaptive_research_team/) - Командная работа агентов с маршрутизацией и резервированием на базе AG2
*   [👨‍⚖️ AI Legal Agent Team (Облако и локально)](advanced_ai_agents/multi_agent_apps/agent_teams/ai_legal_agent_team/) - Исследование, анализ договоров и стратегия от полноценной юридической команды
*   [💼 AI Recruitment Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/ai_recruitment_agent_team/) - От скрининга резюме до планирования собеседований, от начала до конца
*   [🏠 AI Real Estate Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/ai_real_estate_agent_team) - Поиск недвижимости, анализ рынка и рекомендации
*   [👨‍💼 AI Services Agency (CrewAI)](advanced_ai_agents/multi_agent_apps/agent_teams/ai_services_agency/) - Цифровое агентство, оценивающее и планирующее ваш программный проект
*   [👨‍🏫 AI Teaching Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/ai_teaching_agent_team/) - Коллектив агентов-преподавателей, выстраивающий полный план обучения
*   [💻 Multimodal Coding Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/multimodal_coding_agent_team/) - Сфотографируйте задачу по программированию и получите решение из песочницы
*   [✨ Multimodal Design Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/multimodal_design_agent_team/) - Разбор дизайна от экспертной комиссии на базе Gemini
*   [🎨 🍌 Multimodal UI/UX Feedback Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/multimodal_uiux_feedback_agent_team/) - Обратная связь по лендингу и автоматически сгенерированная улучшенная версия
*   [🌏 AI Travel Planner Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/ai_travel_planner_agent_team/) - Полный маршрут путешествия, подготовленный командой агентов

### 🗣️ Голосовые ИИ-агенты

*Агенты с голосовым вводом и выводом на базе голосовых API реального времени.*

*   [🗣️ AI Audio Tour Agent](voice_ai_agents/ai_audio_tour_agent/) - Персональные аудиоэкскурсии с учётом вашего местоположения, интересов и темпа
*   [📞 Customer Support Voice Agent](voice_ai_agents/customer_support_voice_agent/) - Голосовые ответы на основе вашей собственной документации
*   [🛡️ Insurance Claim Live Agent Team](voice_ai_agents/insurance_claim_live_agent_team/) - Голосовой приём заявок, формирующий дело Rivulet, осматривающий повреждения через веб-камеру и создающий схему инцидента
*   [🔊 Voice RAG Agent (OpenAI SDK)](voice_ai_agents/voice_rag_openaisdk/) - Задавайте вопросы по PDF и слушайте ответы
*   [🎙️ OpenSource Voice Dictation Agent (клон Wispr Flow)](https://github.com/akshayaggarwal99/jarvis-ai-assistant) <sub>↗ внешний</sub> - Голосовая диктовка с открытым исходным кодом, вводящая текст там, где вы говорите

### 🖼️ Генеративный UI и агентные фронтенды

*Агенты, которые отображают интерактивные UI-компоненты, а не только текст: формы, карточки, графики, редактируемые планы.*

*   [🗂️ Generative UI Starter Project](generative_ui_agents/generative-ui-starter-project/) - Канбан-доска с управлением из чата, на которой вы работаете вместе с агентом
*   [🪙 AI Financial Coach Agent](generative_ui_agents/ai-financial-coach-agent/) - Планы бюджета, накоплений и погашения долгов в виде интерактивных карточек
*   [📊 AI Dashboard Canvas Agent](generative_ui_agents/ai-dashboard-canvas-agent/) - Опишите дашборд в чате, и графики соберутся на живом холсте
*   [🛠️ AI MCP App Builder](generative_ui_agents/ai-mcp-app-builder/) - Опишите MCP-приложение и получите работающий экземпляр в песочнице
*   [✈️ MCP Apps Generative UI Showcase](generative_ui_agents/mcp-apps-generative-ui-showcase/) - MCP-приложения с настоящим интерактивным интерфейсом, включая поиск авиабилетов
*   [🎛️ AI Shadcn Component Generator](generative_ui_agents/ai-shadcn-component-generator/) - Создавайте готовые к продакшену компоненты shadcn через чат
*   [🔍 AI Deep Research Agent](generative_ui_agents/ai-deep-research-agent/) - Исследование, где каждый вызов инструмента отображается как живая карточка рабочего пространства

### 🎮 Автономные игровые агенты

*Агенты, которые играют в игры от начала до конца: рассуждение, стратегия и действие.*

*   [🎮 AI 3D Pygame Agent](advanced_ai_agents/autonomous_game_playing_agent_apps/ai_3dpygame_r1/) - DeepSeek R1 пишет код на PyGame, а браузерные агенты запускают его в реальном времени
*   [♜ AI Chess Agent](advanced_ai_agents/autonomous_game_playing_agent_apps/ai_chess_agent/) - Агент за белых против агента за чёрных с проверкой корректности ходов
*   [🎲 AI Tic-Tac-Toe Agent](advanced_ai_agents/autonomous_game_playing_agent_apps/ai_tic_tac_toe_agent/) - Две разные LLM сражаются друг с другом ход за ходом

### ♾️ MCP ИИ-агенты

*Агенты, подключающиеся к внешним инструментам и данным через Model Context Protocol.*

*   [♾️ Browser MCP Agent](mcp_ai_agents/browser_mcp_agent/) - Управляйте настоящим браузером на естественном языке через MCP
*   [🐙 GitHub MCP Agent](mcp_ai_agents/github_mcp_agent/) - Изучайте и анализируйте любой репозиторий на естественном языке
*   [📑 Notion MCP Agent](mcp_ai_agents/notion_mcp_agent) - Общайтесь со своими страницами Notion из терминала
*   [🌍 AI Travel Planner MCP Agent](mcp_ai_agents/ai_travel_planner_mcp_agent_team) - Маршруты на основе живых данных Airbnb и Google Maps
*   [🔀 Multi-MCP Agent Router](mcp_ai_agents/multi_mcp_agent_router/) - Специализированные агенты, каждый со своим MCP-сервером
*   [🔌 OpenAI Remote MCP Tool Bridge](mcp_ai_agents/openai_remote_mcp_bridge/) - Подключает OpenAI function calling напрямую к удалённому MCP-серверу

### 📀 RAG (генерация с дополнением извлечением)

*Конвейеры поиска: от простых цепочек до агентных и многоисточниковых решений.*

*   [🔥 Agentic RAG с Embedding Gemma](rag_tutorials/agentic_rag_embedding_gemma) - Полностью локальный агентный RAG с EmbeddingGemma и Llama 3.2
*   [🧐 Agentic RAG с Reasoning](rag_tutorials/agentic_rag_with_reasoning/) - Наблюдайте пошаговые рассуждения агента во время извлечения данных
*   [📰 AI Blog Search (RAG)](rag_tutorials/ai_blog_search/) - Агентный поиск по статьям блогов на базе LangGraph
*   [🔍 Autonomous RAG](rag_tutorials/autonomous_rag/) - GPT-4o отвечает по вашим PDF и при необходимости обращается к веб-поиску
*   [🔄 Contextual AI RAG Agent](rag_tutorials/contextualai_rag_agent/) - Управляемый RAG: от хранилища данных к обоснованному чату за минуты
*   [🔄 Corrective RAG (CRAG)](rag_tutorials/corrective_rag/) - Извлечение, которое само оценивает качество и повторяет поиск перед ответом
*   [📎 Typed Agentic RAG с Pydantic AI](rag_tutorials/agentic_typed_rag_pydanticai/) - Проверенные ответы с точными ссылками или отказ при слабой доказательной базе
*   [🐋 Deepseek Local RAG Agent](rag_tutorials/deepseek_local_rag_agent/) - Локальное рассуждение DeepSeek по вашим собственным документам
*   [🤔 Gemini Agentic RAG](rag_tutorials/gemini_agentic_rag/) - Переформулирование запросов и резервный веб-поиск с Gemini Flash Thinking
*   [👀 Hybrid Search RAG (Облако)](rag_tutorials/hybrid_search_rag/) - Поиск по ключевым словам и векторам для Claude
*   [🔄 Llama 3.1 Local RAG](rag_tutorials/llama3.1_local_rag/) - Общайтесь с любой веб-страницей полностью офлайн
*   [🖥️ Local Hybrid Search RAG](rag_tutorials/local_hybrid_search_rag/) - Гибридный поиск, полностью работающий на вашем компьютере
*   [🧬 Multimodal Agentic RAG](rag_tutorials/multimodal_agentic_rag/) - Ответы со ссылками по тексту, PDF, изображениям, аудио и видео
*   [🦙 Local RAG Agent](rag_tutorials/local_rag_agent/) - Llama 3.2 и Qdrant, без API-ключей
*   [🧩 RAG-as-a-Service](rag_tutorials/rag-as-a-service/) - Продакшен-сервис RAG менее чем в 50 строках кода
*   [✨ RAG Agent с Cohere](rag_tutorials/rag_agent_cohere/) - Поиск Command R7B с резервным веб-поиском
*   [⛓️ Basic RAG Chain](rag_tutorials/rag_chain/) - Минимальный конвейер извлечения на примере фармацевтических исследований
*   [📠 RAG с Database Routing](rag_tutorials/rag_database_routing/) - Автоматически направляет каждый вопрос в нужную базу данных
*   [🖼️ Vision RAG](rag_tutorials/vision_rag/) - Задавайте вопросы по изображениям и страницам PDF с Embed-4
*   [🩺 RAG Failure Diagnostics Clinic](rag_tutorials/rag_failure_diagnostics_clinic/) - Системно выявляйте причины ошибок в вашем RAG-конвейере
*   [🕸️ Knowledge Graph RAG со ссылками](rag_tutorials/knowledge_graph_rag_citations/) - Многошаговые ответы с проверяемой атрибуцией источников

### 💾 LLM-приложения с памятью

*Агенты и чат-боты, запоминающие диалоги и состояние пользователя между сессиями.*

*   [💾 AI ArXiv Agent с памятью](advanced_llm_apps/llm_apps_with_memory_tutorials/ai_arxiv_agent_memory/) - Поиск статей, запоминающий ваши исследовательские интересы
*   [🛩️ AI Travel Agent с памятью](advanced_llm_apps/llm_apps_with_memory_tutorials/ai_travel_agent_memory/) - Ассистент для путешествий, запоминающий ваши предпочтения
*   [💬 Llama3 Stateful Chat](advanced_llm_apps/llm_apps_with_memory_tutorials/llama3_stateful_chat/) - Чат с сохранением сессий на базе Llama 3
*   [📝 LLM App с персонализированной памятью](advanced_llm_apps/llm_apps_with_memory_tutorials/llm_app_personalized_memory/) - Чат-бот, сохраняющий контекст между беседами
*   [🗄️ Local ChatGPT Clone с памятью](advanced_llm_apps/llm_apps_with_memory_tutorials/local_chatgpt_with_memory/) - Полностью локальный клон с персональной памятью для каждого пользователя
*   [🧠 Multi-LLM приложение с общей памятью](advanced_llm_apps/llm_apps_with_memory_tutorials/multi_llm_memory/) - Разные модели, единая общая память диалога

### 💬 Чат с X

*Превратите любой источник данных в чат-интерфейс.*

*   [💬 Чат с GitHub (GPT и Llama3)](advanced_llm_apps/chat_with_X_tutorials/chat_with_github/) - Ответы по любому репозиторию в 30 строках RAG
*   [📨 Чат с Gmail](advanced_llm_apps/chat_with_X_tutorials/chat_with_gmail/) - Задавайте вопросы своему почтовому ящику
*   [📄 Чат с PDF (GPT и Llama3)](advanced_llm_apps/chat_with_X_tutorials/chat_with_pdf/) - Классический пример в 30 строках Python
*   [📚 Чат с научными статьями (ArXiv) (GPT и Llama3)](advanced_llm_apps/chat_with_X_tutorials/chat_with_research_papers/) - Изучайте arXiv в формате диалога с GPT-4o
*   [📝 Чат с Substack](advanced_llm_apps/chat_with_X_tutorials/chat_with_substack/) - Общайтесь с архивом любой рассылки
*   [📽️ Чат с видео на YouTube](advanced_llm_apps/chat_with_X_tutorials/chat_with_youtube_videos/) - Задавайте вопросы по видео через их расшифровки

### 🎯 Инструменты оптимизации LLM

*Сокращайте расход токенов, размер контекста и затраты на API без потери качества.*

*   [🎯 Toonify Token Optimization](advanced_llm_apps/llm_optimization_tools/toonify_token_optimization/) - Снижайте расходы на LLM API на 30–60% с помощью формата TOON
*   [🧠 Headroom Context Optimization](advanced_llm_apps/llm_optimization_tools/headroom_context_optimization/) - Снижайте расходы на LLM API на 50–90%

### 🔧 Дообучение LLM

*Сквозные рецепты дообучения для моделей с открытым исходным кодом.*

*   [🦥 Gemma 3 Fine-tuning](advanced_llm_apps/llm_finetuning_tutorials/gemma3_finetuning/) - 4-битный LoRA с Unsloth, компактно и понятно
*   [🦙 Llama 3.2 Fine-tuning](advanced_llm_apps/llm_finetuning_tutorials/llama3.2_finetuning/) - Дообучение за 30 строк, бесплатно в Colab

### 🧑‍🏫 Интенсивные курсы по фреймворкам ИИ-агентов

*Углублённые руководства по ведущим фреймворкам для создания агентов.*

*   [Интенсивный курс по Google ADK](ai_agent_framework_crash_course/google_adk_crash_course/) - Стартовый агент, структурированный вывод, инструменты (встроенные, функциональные, сторонние, MCP), память, колбэки, плагины и мультиагентные паттерны. Не зависит от модели.
*   [Интенсивный курс по OpenAI Agents SDK](ai_agent_framework_crash_course/openai_sdk_crash_course/) - Стартовый агент, function calling, структурированный вывод, инструменты, память, оценка, передачи управления (handoffs), оркестрация роя и логика маршрутизации.

---

<div align="center">

⭐ **[Поставьте звезду репозиторию](https://github.com/parag2884/rivulet-llm-studio/stargazers)**, чтобы получать уведомления о выходе новых шаблонов.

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

<sub>Apache-2.0 · См. <a href="LICENSE">LICENSE</a> · Форкайте, запускайте, продавайте.</sub>

</div>
