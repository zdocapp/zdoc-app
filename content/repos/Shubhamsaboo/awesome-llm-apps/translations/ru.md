<div align="center">

# Awesome LLM Apps

**Более 100 ИИ-агентов, Agent Skills и RAG-приложений с открытым исходным кодом. Созданы вручную, протестированы сквозным образом, лицензия Apache-2.0.**

Клонируйте, запускайте, продавайте — 100% бесплатно и с открытым исходным кодом

Работает с Claude, Gemini, GPT, DeepSeek, Llama, Qwen и другими моделями с открытым исходным кодом.

**[Пошаговые руководства на Unwind AI](https://www.theunwindai.com)** · **[Быстрый старт](#-run-one-now)** · **[Смотреть все шаблоны](#-browse-all-templates)**


<a href="https://trendshift.io/repositories/9876" target="_blank">
  <img src="https://trendshift.io/api/badge/repositories/9876" width="220" alt="Репозиторий № 1 дня на Trendshift">
</a>

<br>

</div>

<table>
  <tr>
    <td width="33.3%" align="center">
      <a href="agent_skills/project-graveyard/"><img src="docs/gallery/project-graveyard.png" alt="Project Graveyard: агент, который разбирает ваши заброшенные пет-проекты"></a>
      <sub><b>Project Graveyard</b></sub>
    </td>
    <td width="33.3%" align="center">
      <a href="voice_ai_agents/insurance_claim_live_agent_team/"><img src="docs/gallery/insurance-claim-live-team.png" alt="Insurance Claim Live Agent Team: голосовое урегулирование страховых случаев в реальном времени"></a>
      <sub><b>Insurance Claim Live Agent Team</b></sub>
    </td>
    <td width="33.3%" align="center">
      <a href="advanced_ai_agents/single_agent_apps/ai_fraud_investigation_agent/"><img src="docs/gallery/ai-fraud-investigation.png" alt="AI Fraud Investigation Agent: перекрестная проверка открытых реестров"></a>
      <sub><b>AI Fraud Investigation Agent</b></sub>
    </td>
  </tr>
  <tr>
    <td align="center">
      <a href="agent_skills/self-improving-agent-skills/"><img src="docs/gallery/self-improving-agent-skills.png" alt="Self-Improving Agent Skills: навыки, которые переписывают сами себя по результатам оценок"></a>
      <sub><b>Self-Improving Agent Skills</b></sub>
    </td>
    <td align="center">
      <a href="advanced_ai_agents/multi_agent_apps/agent_teams/ai_pr_review_agent_team/"><img src="docs/gallery/openbot-pr-review-team.png" alt="OpenBot Proactive AI Agent: самостоятельно тестирует каждый новый pull request"></a>
      <sub><b>OpenBot Proactive AI Agent</b></sub>
    </td>
    <td align="center">
      <a href="always_on_agents/always_on_hn_briefing_agent/"><img src="docs/gallery/always-on-hn-briefing.png" alt="Always-on HN Briefing Agent: читает Hacker News, пока вы спите"></a>
      <sub><b>Always-on HN Briefing Agent</b></sub>
    </td>
  </tr>
</table>

## 🚀 Запустите прямо сейчас

Добавьте новый навык своему ИИ-агенту для разработки за 10 секунд:

```bash
npx skills add https://github.com/Shubhamsaboo/awesome-llm-apps/tree/main/agent_skills/project-graveyard
```

А затем спросите его: *«почему я никогда не довожу до конца свои пет-проекты?»*

Или клонируйте и запустите любого агента за 30 секунд:

```bash
git clone https://github.com/Shubhamsaboo/awesome-llm-apps.git
cd awesome-llm-apps/starter_ai_agents/ai_travel_agent
pip install -r requirements.txt
streamlit run travel_agent.py
```

> 📬 Новые шаблоны выходят каждую неделю. [Получайте их на почту через Unwind AI](https://www.theunwindai.com).

## 📂 Смотреть все шаблоны

### 🧩 Agent Skills

*Дайте своему агенту для разработки новые возможности. Одна команда для установки, обычный язык для использования. Каждый навык содержит реальный код и проходит CI-проверку безопасности и качества. Работает с Claude Code, Codex, Cursor и другими агентами для разработки. [Смотреть все навыки →](agent_skills/)*

*   [⚰️ Project Graveyard](agent_skills/project-graveyard/) — Находит все заброшенные вами пет-проекты, объясняет, почему каждый из них остановился, и помогает довести до конца тот, к которому стоит вернуться
*   [👁️ First Reader](agent_skills/first-reader/) — Моделирует реальных читателей, проходящих ваш черновик, и сообщает, где они теряют интерес, где прекращают чтение и что запоминают после, не переписывая ни единого слова
*   [🔭 Scope Creep Detector](agent_skills/scope-creep-detector/) — Проверяет, не вышел ли diff за рамки заявленной цели, и советует, что оставить, разделить или обосновать
*   [🏺 Commit Archaeologist](agent_skills/commit-archaeologist/) — Восстанавливает историю появления файла или фрагмента кода по исходному коммиту, последующим правкам, связанным изменениям и признакам замысла
*   [🩺 Dependency Doctor](agent_skills/dependency-doctor/) — Проверяет манифест зависимостей на фиксацию модулей стандартной библиотеки, устаревшие бэкпорты, незафиксированные версии, дублирующиеся ограничения и отозванные релизы
*   [🧠 Advisor Orchestrator Worker](agent_skills/advisor-orchestrator-worker/) — Мета-цикл с Claude Fable 5.1 в роли советника, GPT-6 Astra в роли оркестратора и Gemini 3.8 Flash в роли исполнителя
*   [🎙️ Thinking Out Loud](agent_skills/thinking-out-loud/) — Превращает поток голосовых мыслей в структурированную сводку, отделяя догадки модели и отмечая ваши изменения позиции
*   [🧾 Notary](agent_skills/notary/) — Заставляет агента показывать проверяемую квитанцию по каждому сообщаемому числу, чтобы устаревшая или выдуманная цифра не попала в вашу сводку
*   [📨 Shift Brief](agent_skills/shift-brief/) — Передаёт подзадачу коллеге по лаборатории в виде пакета, с которым его агент может начать работу самостоятельно; перед отправкой проверяются отсутствующие файлы и утечки секретов
*   [♾️ Self-Improving Agent Skills](agent_skills/self-improving-agent-skills/) — Автоматически оптимизирует Agent Skills с помощью Gemini и ADK
*   [🔤 Arabic Text Doctor](agent_skills/arabic-text-doctor/) — Проверяет арабский текст на скрытые проблемы кодировки, пунктуации и цифр (формы представления PDF, похожие персидские буквы, татвиль, управляющие символы bidi) и применяет только безопасные механические исправления

### 🔌 Плагины для агентов программирования

*Полнофункциональные плагины, объединяющие MCP-серверы, Agent Skills и CLI для Antigravity, Claude Code, Codex и Cursor.*

*   [🎬 Open Capture](plugins/open-capture/) - Позволяет вашему агенту программирования записывать изменения UI, монтировать их в чёткие демо-видео или сравнения «До/После» со скрытием конфиденциальных данных и сразу готовить их для PR

### 🛠️ Автономные приложения и инструменты

*Автономные веб-приложения, творческие инструменты, расширения браузера и плейбуки агентов для повседневных задач.*

*   [✏️ ExcaliFlow — Рукописные диаграммы с живой анимацией потоков и MCP App](advanced_llm_apps/excaliflow/) — Создавайте схемы системных архитектур и рабочих процессов ИИ-агентов в автономной студии или в интерактивном MCP App для совместимых с MCP Apps клиентов
*   [🪡 Needle — Новый способ поиска](advanced_llm_apps/needle/) — Ищите по веб-страницам по смыслу и выделяйте наиболее точное исходное предложение с помощью расширения Chrome на базе TypeSafe Jev
*   [🌀 Ripple — Измените одно, найдите всё остальное, что нужно обновить](advanced_llm_apps/ripple/) — Находит связанные несоответствия и предлагает исправления прямо во время редактирования Google Docs с помощью TypeSafe Jev и Gemini
*   [📺 Take Back Your TV](advanced_llm_apps/take-back-your-tv/) — Передайте агенту разработки один файл, и он заменит перегруженный рекламой главный экран вашего Smart TV на ваши фотографии

### 🌱 Базовые ИИ-агенты

*Однофайловые агенты, которым нужен только API-ключ — отличный способ начать.*

*   [🎙️ AI Blog to Podcast Agent](starter_ai_agents/ai_blog_to_podcast_agent/) — Превращает любой URL блога в озвученный выпуск подкаста
*   [❤️‍🩹 AI Breakup Recovery Agent](starter_ai_agents/ai_breakup_recovery_agent/) — Команда агентов, помогающая справиться с переживаниями после расставания
*   [📊 AI Data Analysis Agent](starter_ai_agents/ai_data_analysis_agent/) — Задавайте вопросы к любым файлам CSV или Excel на естественном языке
*   [🩻 AI Medical Imaging Agent](starter_ai_agents/ai_medical_imaging_agent/) — Диагностический анализ рентгеновских снимков и сканов с помощью Gemini
*   [😂 AI Meme Generator Agent (Browser)](starter_ai_agents/ai_meme_generator_agent_browseruse/) — Создает мемы, управляя реальным браузером, а не API изображений
*   [🎵 AI Music Generator Agent](starter_ai_agents/ai_music_generator_agent/) — Промпт на входе, MP3-трек на выходе
*   [🛫 AI Travel Agent (Local & Cloud)](starter_ai_agents/ai_travel_agent/) — Персонализированные маршруты путешествий по дням
*   [💸 AI x402 Paying Agent](starter_ai_agents/ai_x402_paying_agent/) — Агент с кошельком, оплачивающий нужные данные за каждый вызов без API-ключей
*   [✨ Gemini Multimodal Agent](starter_ai_agents/multimodal_ai_agent/) — Анализ видео и веб-поиск в одном агенте
*   [🔄 Mixture of Agents](starter_ai_agents/mixture_of_agents/) — Несколько LLM дают ответы, а один агент объединяет лучший результат
*   [📊 xAI Finance Agent](starter_ai_agents/xai_finance_agent/) — Анализ акций в реальном времени на базе Grok
*   [🔍 OpenAI Research Agent](starter_ai_agents/openai_research_agent/) — Мультиагентное исследование тем с помощью OpenAI Agents SDK
*   [🕸️ Web Scraping AI Agent](starter_ai_agents/web_scraping_ai_agent/) — Опишите, что нужно извлечь, и агент выполнит парсинг

### 🚀 Продвинутые ИИ-агенты

*Агенты производственного уровня с инструментами, памятью и многошаговым рассуждением.*

*   [🏚️ 🍌 AI Home Renovation Agent with Nano Banana Pro](advanced_ai_agents/multi_agent_apps/ai_home_renovation_agent) — Фотографии помещения на входе, план ремонта и фотореалистичные рендеры на выходе
*   [🧠 DevPulse AI — Мультиагентная разведка технических сигналов](advanced_ai_agents/multi_agent_apps/devpulse_ai/) — Агрегирует и оценивает технические сигналы в ежедневный аналитический дайджест
*   [🔍 AI Deep Research Agent](advanced_ai_agents/single_agent_apps/ai_deep_research_agent/) — Глубокое веб-исследование с OpenAI Agents SDK и Firecrawl
*   [📊 AI VC Due Diligence Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/ai_vc_due_diligence_agent_team) — Мультиагентный анализ стартапов для венчурных инвестиций на Gemini 3
*   [🔬 AI Research Planner & Executor (Google Interactions API)](advanced_ai_agents/single_agent_apps/research_agent_gemini_interaction_api) — Многоэтапное исследование с сохранением состояния диалога и автогенерацией инфографики
*   [🤝 AI Consultant Agent](advanced_ai_agents/single_agent_apps/ai_consultant_agent) — Анализ рынка и стратегические рекомендации на основе актуального веб-поиска
*   [🏗️ AI System Architect Agent](advanced_ai_agents/single_agent_apps/ai_system_architect_r1/) — Архитектурные ревью с рассуждениями DeepSeek R1 и Claude
*   [💰 AI Financial Coach Agent](advanced_ai_agents/multi_agent_apps/ai_financial_coach_agent/) — Персонализированный анализ бюджета, долгов и сбережений
*   [🎬 AI Movie Production Agent](advanced_ai_agents/single_agent_apps/ai_movie_production_agent/) — Черновики сценария и идеи кастинга по концепции фильма в одну строку
*   [📈 AI Investment Agent](advanced_ai_agents/single_agent_apps/ai_investment_agent/) — Сравнительные отчеты по акциям на основе данных Yahoo Finance
*   [📡 Earnings Call Analyst Agent](advanced_ai_agents/single_agent_apps/earnings_call_analyst_agent/) — Превращает записи отчетов о прибыли на YouTube в синхронизированное с воспроизведением рабочее пространство аналитика
*   [🏋️‍♂️ AI Health & Fitness Agent](advanced_ai_agents/single_agent_apps/ai_health_fitness_agent/) — Индивидуальные планы питания и тренировок под ваши цели
*   [🚀 AI Product Launch Intelligence Agent](advanced_ai_agents/multi_agent_apps/product_launch_intelligence_agent) — Go-to-market аналитика по запускам продуктов конкурентов
*   [🔍 AI Fraud Investigation Agent](advanced_ai_agents/single_agent_apps/ai_fraud_investigation_agent/) — Сопоставляет открытые реестры, чтобы выявлять подозрительные объекты
*   [🗞️ AI Journalist Agent](advanced_ai_agents/single_agent_apps/ai_journalist_agent/) — Исследует, пишет и редактирует статьи на любую тему
*   [🧠 AI Mental Wellbeing Agent](advanced_ai_agents/multi_agent_apps/ai_mental_wellbeing_agent/) — Слаженная команда агентов для составления планов поддержки ментального здоровья
*   [📑 AI Meeting Agent](advanced_ai_agents/single_agent_apps/ai_meeting_agent/) — Контекст, отраслевые инсайты и стратегические сводки перед встречей
*   [🧬 AI Self-Evolving Agent](advanced_ai_agents/multi_agent_apps/ai_self_evolving_agent/) — Агенты, переписывающие собственные рабочие процессы с помощью EvoAgentX
*   [👨🏻‍💼 AI Sales Intelligence Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/ai_sales_intelligence_agent_team) — Генерирует конкурентные карточки для отдела продаж в реальном времени
*   [🎧 AI Social Media News and Podcast Agent](advanced_ai_agents/multi_agent_apps/ai_news_and_podcast_agents/) — Собирает материалы из проверенных источников в сводки и сгенерированные подкасты
*   [🌐 Openwork — Открытый агент автоматизации браузера](https://github.com/accomplish-ai/coworker) <sub>↗ внешний</sub> — Агент с открытым исходным кодом, управляющий реальным браузером
*   [🛡️ Trust-Gated Multi-Agent Research Team](advanced_ai_agents/multi_agent_apps/trust_gated_agent_team/) — Каждый агент проверен, каждое действие записано в цепочку аудита с хешированием

### 🛰️ Постоянно работающие агенты (Always-on)

*Фоновые агенты, которые запускаются по расписанию или событиям, отслеживают изменения контекста, определяют важное и проактивно доставляют обновления, артефакты или действия.*

*   [📰 Always-on Hacker News Briefing Agent](always_on_agents/always_on_hn_briefing_agent/) — Агент по расписанию, отправляющий ранжированную ежедневную сводку в Slack или на почту
*   [📡 Release Radar Agent](always_on_agents/release_radar_agent/) — Отслеживает релизы зависимостей и сообщает о критических изменениях, устареваниях, обновлениях безопасности и мажорных версиях

### 🤝 Мультиагентные команды

*Несколько агентов работают вместе над сложными междисциплинарными задачами.*

*   [🧲 AI Competitor Intelligence Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/ai_competitor_intelligence_agent_team/) — Структурированный разбор конкурентов на основе их собственных сайтов
*   [💲 AI Finance Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/ai_finance_agent_team/) — Команда финансовых аналитиков в 20 строках на Python
*   [🎨 AI Game Design Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/ai_game_design_agent_team/) — Полноценные концепции игр от группы специалистов по геймдизайну
*   [🧭 AG2 Adaptive Research Team](advanced_ai_agents/multi_agent_apps/agent_teams/ag2_adaptive_research_team/) — Командная работа агентов с маршрутизацией и резервными сценариями на базе AG2
*   [👨‍⚖️ AI Legal Agent Team (Cloud & Local)](advanced_ai_agents/multi_agent_apps/agent_teams/ai_legal_agent_team/) — Исследование, анализ договоров и стратегия от полноценной юридической команды
*   [💼 AI Recruitment Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/ai_recruitment_agent_team/) — От скрининга резюме до планирования собеседований — полный цикл
*   [🏠 AI Real Estate Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/ai_real_estate_agent_team) — Поиск недвижимости, анализ рынка и рекомендации
*   [👨‍💼 AI Services Agency (CrewAI)](advanced_ai_agents/multi_agent_apps/agent_teams/ai_services_agency/) — Цифровое агентство, которое определяет объем и план вашего программного проекта
*   [👨‍🏫 AI Teaching Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/ai_teaching_agent_team/) — Преподавательский состав агентов, выстраивающий полный план обучения
*   [💻 Multimodal Coding Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/multimodal_coding_agent_team/) — Сделайте фото задачи по программированию и получите решение, проверенное в песочнице
*   [✨ Multimodal Design Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/multimodal_design_agent_team/) — Критика дизайна от экспертной комиссии на базе Gemini
*   [🎨 🍌 Multimodal UI/UX Feedback Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/multimodal_uiux_feedback_agent_team/) — Разбор лендинга и автоматически сгенерированная улучшенная версия
*   [🌏 AI Travel Planner Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/ai_travel_planner_agent_team/) — Полный маршрут путешествия, подготовленный командой агентов
*   [⚖️ LLM Panel Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/llm_panel_agent_team/) — Три провайдера вслепую проверяют один и тот же diff, а затем анонимно обсуждают его
*   [🔍 AI PR Review Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/ai_pr_review_agent_team/) — Команда Google ADK на Gemini, которая каждую неделю клонирует ваш репозиторий и тестирует новые PR в OpenBot

### 🗣️ Голосовые ИИ-агенты

*Агенты с голосовым вводом и выводом на базе голосовых API реального времени.*

*   [🗣️ AI Audio Tour Agent](voice_ai_agents/ai_audio_tour_agent/) — Самостоятельные аудиоэкскурсии с учетом вашего местоположения, интересов и темпа
*   [📞 Customer Support Voice Agent](voice_ai_agents/customer_support_voice_agent/) — Голосовые ответы на основе вашей собственной документации
*   [🛡️ Insurance Claim Live Agent Team](voice_ai_agents/insurance_claim_live_agent_team/) — Голосовой прием страховых заявлений на Gemini 3.8 Live: ведет полевой журнал, осматривает повреждения через веб-камеру и делает схему инцидента
*   [🔊 Voice RAG Agent (OpenAI SDK)](voice_ai_agents/voice_rag_openaisdk/) — Задавайте вопросы по PDF и слушайте ответы
*   [🎙️ Открытый агент голосовой диктовки (клон Wispr Flow)](https://github.com/akshayaggarwal99/jarvis-ai-assistant) <sub>↗ внешний</sub> — Открытый инструмент диктовки, который печатает там, где вы говорите

### 🖼️ Генеративный UI и агентные фронтенды

*Агенты, отображающие интерактивные элементы интерфейса вместо одного текста: формы, карточки, графики, редактируемые планы.*

*   [🗂️ Generative UI Starter Project](generative_ui_agents/generative-ui-starter-project/) — Канбан-доска с управлением из чата, над которой вы работаете вместе с агентом
*   [🪙 AI Financial Coach Agent](generative_ui_agents/ai-financial-coach-agent/) — Планы бюджета, сбережений и погашения долгов в виде интерактивных карточек
*   [📊 AI Dashboard Canvas Agent](generative_ui_agents/ai-dashboard-canvas-agent/) — Опишите дашборд в чате, и графики соберутся на живом холсте
*   [🛠️ AI MCP App Builder](generative_ui_agents/ai-mcp-app-builder/) — Опишите MCP-приложение и получите запущенный экземпляр в песочнице
*   [✈️ MCP Apps Generative UI Showcase](generative_ui_agents/mcp-apps-generative-ui-showcase/) — MCP-приложения с настоящим интерактивным UI, включая поиск авиабилетов
*   [🎛️ AI Shadcn Component Generator](generative_ui_agents/ai-shadcn-component-generator/) — Создавайте готовые к продакшену компоненты shadcn через чат
*   [🔍 AI Deep Research Agent](generative_ui_agents/ai-deep-research-agent/) — Исследование, где каждый вызов инструмента отображается как живая карточка

### 🎮 Автономные игровые агенты

*Агенты, которые проходят игры полностью: рассуждение, стратегия и действие.*

*   [🎮 AI 3D Pygame Agent](advanced_ai_agents/autonomous_game_playing_agent_apps/ai_3dpygame_r1/) — DeepSeek R1 пишет код на PyGame, а браузерные агенты запускают его в реальном времени
*   [♜ AI Chess Agent](advanced_ai_agents/autonomous_game_playing_agent_apps/ai_chess_agent/) — Агент Белых против Агента Черных с проверкой ходов
*   [🎲 AI Tic-Tac-Toe Agent](advanced_ai_agents/autonomous_game_playing_agent_apps/ai_tic_tac_toe_agent/) — Две разные LLM соревнуются ход за ходом

### ♾️ MCP ИИ-агенты

*Агенты, подключающиеся к внешним инструментам и данным через Model Context Protocol.*

*   [♾️ Browser MCP Agent](mcp_ai_agents/browser_mcp_agent/) — Управляйте реальным браузером на естественном языке через MCP
*   [🐙 GitHub MCP Agent](mcp_ai_agents/github_mcp_agent/) — Исследуйте и анализируйте любой репозиторий обычным языком
*   [📑 Notion MCP Agent](mcp_ai_agents/notion_mcp_agent) — Общайтесь со своими страницами Notion из терминала
*   [🌍 AI Travel Planner MCP Agent](mcp_ai_agents/ai_travel_planner_mcp_agent_team) — Маршруты на основе актуальных данных Airbnb и Google Maps
*   [🔀 Multi-MCP Agent Router](mcp_ai_agents/multi_mcp_agent_router/) — Специализированные агенты, каждый из которых подключен к своему MCP-серверу
*   [🔌 OpenAI Remote MCP Tool Bridge](mcp_ai_agents/openai_remote_mcp_bridge/) — Подключайте OpenAI function calling напрямую к удаленному MCP-серверу
*   [📦 Dependency Upgrade Advisor](mcp_ai_agents/dependency_upgrade_advisor/) — Узнавайте, что сломает обновление, по документации библиотек и репозиториям GitHub через MCP
*   [✏️ ExcaliFlow MCP App](advanced_llm_apps/excaliflow/) — Интерактивные рукописные анимированные архитектурные диаграммы прямо внутри любого клиента, совместимого с MCP Apps (Claude, ChatGPT, Antigravity, VS Code и др.)

### 📀 RAG (Retrieval Augmented Generation)

*Конвейеры поиска и генерации — от простых цепочек до агентных и многоисточниковых решений.*

*   [🔥 Agentic RAG with Embedding Gemma](rag_tutorials/agentic_rag_embedding_gemma) — Полностью локальный агентный RAG с EmbeddingGemma и Llama 3.2
*   [🧐 Agentic RAG with Reasoning](rag_tutorials/agentic_rag_with_reasoning/) — Наблюдайте за пошаговыми рассуждениями агента во время поиска
*   [📰 AI Blog Search (RAG)](rag_tutorials/ai_blog_search/) — Агентный поиск по материалам блогов на базе LangGraph
*   [🔍 Autonomous RAG](rag_tutorials/autonomous_rag/) — GPT-4o отвечает по вашим PDF и при необходимости переключается на веб-поиск
*   [🔄 Contextual AI RAG Agent](rag_tutorials/contextualai_rag_agent/) — Управляемый RAG: от хранилища данных к обоснованному чату за считанные минуты
*   [🔄 Corrective RAG (CRAG)](rag_tutorials/corrective_rag/) — Поиск, который сам оценивает результаты и повторяет запрос перед ответом
*   [📎 Typed Agentic RAG with Pydantic AI](rag_tutorials/agentic_typed_rag_pydanticai/) — Проверенные ответы с точными ссылками или отказ при слабой доказательной базе
*   [🐋 Deepseek Local RAG Agent](rag_tutorials/deepseek_local_rag_agent/) — Локальные рассуждения DeepSeek по вашим собственным документам
*   [🤔 Gemini Agentic RAG](rag_tutorials/gemini_agentic_rag/) — Переформулировка запросов и веб-поиск с Gemini Flash Thinking
*   [👀 Hybrid Search RAG (Cloud)](rag_tutorials/hybrid_search_rag/) — Поиск по ключевым словам и векторный поиск для Claude
*   [🔄 Llama 3.1 Local RAG](rag_tutorials/llama3.1_local_rag/) — Общайтесь с любой веб-страницей полностью офлайн
*   [🖥️ Local Hybrid Search RAG](rag_tutorials/local_hybrid_search_rag/) — Гибридный поиск, полностью работающий на вашем компьютере
*   [🧬 Multimodal Agentic RAG](rag_tutorials/multimodal_agentic_rag/) — Текст, PDF, изображения, аудио и видео с ответами и ссылками на источники
*   [🦙 Local RAG Agent](rag_tutorials/local_rag_agent/) — Llama 3.2 и Qdrant без каких-либо API-ключей
*   [🧩 RAG-as-a-Service](rag_tutorials/rag-as-a-service/) — Продакшен-сервис RAG менее чем в 50 строках кода
*   [✨ RAG Agent with Cohere](rag_tutorials/rag_agent_cohere/) — Поиск Command R7B с резервным веб-поиском
*   [⛓️ Basic RAG Chain](rag_tutorials/rag_chain/) — Минимальный конвейер поиска, примененный к фармацевтическим исследованиям
*   [📠 RAG with Database Routing](rag_tutorials/rag_database_routing/) — Автоматически направляет каждый вопрос в нужную базу данных
*   [🖼️ Vision RAG](rag_tutorials/vision_rag/) — Задавайте вопросы по изображениям и страницам PDF с Embed-4
*   [🧾 Financial Claim Verifier](rag_tutorials/financial_claim_verifier/) — Выявляйте ссылки с неверным годом и необоснованные входные данные, пересчитывая ответы LLM по ячейкам PDF
*   [🩺 RAG Failure Diagnostics Clinic](rag_tutorials/rag_failure_diagnostics_clinic/) — Системная диагностика причин ошибок вашего RAG-конвейера
*   [🕸️ Knowledge Graph RAG with Citations](rag_tutorials/knowledge_graph_rag_citations/) — Многошаговые ответы с проверяемыми ссылками на источники

### 💾 LLM-приложения с памятью

*Агенты и чат-боты, запоминающие диалоги и состояние пользователя между сессиями.*

*   [💾 AI ArXiv Agent with Memory](advanced_llm_apps/llm_apps_with_memory_tutorials/ai_arxiv_agent_memory/) — Поиск научных статей, запоминающий ваши исследовательские интересы
*   [🛩️ AI Travel Agent with Memory](advanced_llm_apps/llm_apps_with_memory_tutorials/ai_travel_agent_memory/) — Помощник для путешествий, который помнит ваши предпочтения
*   [💬 Llama3 Stateful Chat](advanced_llm_apps/llm_apps_with_memory_tutorials/llama3_stateful_chat/) — Чат с сохранением состояния между сессиями на Llama 3
*   [📝 LLM App with Personalized Memory](advanced_llm_apps/llm_apps_with_memory_tutorials/llm_app_personalized_memory/) — Чат-бот, сохраняющий контекст между беседами
*   [🗄️ Local ChatGPT Clone with Memory](advanced_llm_apps/llm_apps_with_memory_tutorials/local_chatgpt_with_memory/) — Полностью локальный клон с персональной памятью для каждого пользователя
*   [🧠 Multi-LLM Application with Shared Memory](advanced_llm_apps/llm_apps_with_memory_tutorials/multi_llm_memory/) — Разные модели с одной общей памятью диалога

### 💬 Чат с X

*Превратите любой источник данных в чат-интерфейс.*

*   [💬 Chat with GitHub (GPT & Llama3)](advanced_llm_apps/chat_with_X_tutorials/chat_with_github/) — Ответы по любому репозиторию в 30 строках RAG
*   [📨 Chat with Gmail](advanced_llm_apps/chat_with_X_tutorials/chat_with_gmail/) — Задавайте вопросы своему почтовому ящику
*   [📄 Chat with PDF (GPT & Llama3)](advanced_llm_apps/chat_with_X_tutorials/chat_with_pdf/) — Классическое решение в 30 строках Python
*   [📚 Chat with Research Papers (ArXiv) (GPT & Llama3)](advanced_llm_apps/chat_with_X_tutorials/chat_with_research_papers/) — Изучайте arXiv в формате диалога с GPT-4o
*   [📝 Chat with Substack](advanced_llm_apps/chat_with_X_tutorials/chat_with_substack/) — Общайтесь с архивом любой рассылки
*   [📽️ Chat with YouTube Videos](advanced_llm_apps/chat_with_X_tutorials/chat_with_youtube_videos/) — Задавайте вопросы по видео через их расшифровки

### 🎯 Инструменты оптимизации LLM

*Сокращайте расход токенов, размер контекста и затраты на API без потери качества.*

*   [🎯 Toonify Token Optimization](advanced_llm_apps/llm_optimization_tools/toonify_token_optimization/) — Снижение затрат на LLM API на 30–60% с помощью формата TOON
*   [🧠 Headroom Context Optimization](advanced_llm_apps/llm_optimization_tools/headroom_context_optimization/) — Снижение затрат на LLM API на 50–90%

### 🔧 Дообучение (Fine-tuning) LLM

*Сквозные рецепты дообучения моделей с открытым исходным кодом.*

*   [🦥 Gemma 3 Fine-tuning](advanced_llm_apps/llm_finetuning_tutorials/gemma3_finetuning/) — 4-битная LoRA с Unsloth, компактно и понятно
*   [🦙 Llama 3.2 Fine-tuning](advanced_llm_apps/llm_finetuning_tutorials/llama3.2_finetuning/) — Дообучение за 30 строк, бесплатно в Colab

### 🧑‍🏫 Интенсивы по фреймворкам ИИ-агентов

*Углубленные руководства по ключевым агентным фреймворкам.*

*   [Google ADK Crash Course](ai_agent_framework_crash_course/google_adk_crash_course/) — Базовый агент, структурированные выводы, инструменты (встроенные, функции, сторонние, MCP), память, коллбэки, плагины и мультиагентные паттерны. Не зависит от модели.
*   [OpenAI Agents SDK Crash Course](ai_agent_framework_crash_course/openai_sdk_crash_course/) — Базовый агент, function calling, структурированные выводы, инструменты, память, оценка, передача управления (handoffs), роевая оркестрация и логика маршрутизации.

---

<div align="center">

⭐ **[Поставьте звезду репозиторию](https://github.com/Shubhamsaboo/awesome-llm-apps/stargazers)**, чтобы получать уведомления о выходе новых шаблонов.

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

<sub>Apache-2.0 · См. <a href="LICENSE">LICENSE</a> · Форкайте, запускайте, продавайте.</sub>

</div>
