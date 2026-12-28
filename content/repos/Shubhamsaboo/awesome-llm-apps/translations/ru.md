<a name="top"></a>
<h1 align="center">
  <a href="docs/gallery/adaptive/awesome-llm-apps-150k.svg"><img src="docs/gallery/adaptive/awesome-llm-apps-150k.svg" width="100%" alt="Awesome LLM Apps. ИИ-агенты, навыки и RAG-приложения. 150K звёзд на GitHub."></a>
</h1>

<div align="center">

ИИ-агенты, навыки и RAG-приложения, созданные на базе Gemini, OpenAI GPT, Claude и моделей с открытым исходным кодом.

**100% бесплатно и с открытым исходным кодом.** Клонируйте,&nbsp;запускайте,&nbsp;продавайте.

[🚀 Быстрый старт](#-quick-start) · [📂 Все шаблоны](#-browse-all-templates) · [📖 Руководства](https://www.theunwindai.com)

</div>

## Избранные проекты

<table>
  <tr>
    <td align="center" width="33%" valign="top">
      <a href="voice_ai_agents/excaliflow_live/"><img src="docs/gallery/adaptive/excaliflow.svg" alt="ExcaliFlow Live превращает ваш голос в редактируемую диаграмму"></a><br>
      <a href="voice_ai_agents/excaliflow_live/"><sub><b>ExcaliFlow Live</b></sub></a>
    </td>
    <td align="center" width="33%" valign="top">
      <a href="voice_ai_agents/insurance_claim_live_agent_team/"><img src="docs/gallery/adaptive/insurance-claim-live-team.svg" alt="Собирает страховую заявку для проверки экспертом"></a><br>
      <a href="voice_ai_agents/insurance_claim_live_agent_team/"><sub><b>Insurance Claim Live Agent Team</b></sub></a>
    </td>
    <td align="center" width="33%" valign="top">
      <a href="plugins/open-capture/"><img src="docs/gallery/adaptive/open-capture.svg" alt="Записывает изменения интерфейса для pull request"></a><br>
      <a href="plugins/open-capture/"><sub><b>Open Capture</b></sub></a>
    </td>
  </tr>
  <tr>
    <td align="center" width="33%" valign="top">
      <a href="agent_skills/self-improving-agent-skills/"><img src="docs/gallery/adaptive/self-improving-agent-skills.svg" alt="Сравнивает навык с обновлённой версией"></a><br>
      <a href="agent_skills/self-improving-agent-skills/"><sub><b>Self-Improving Agent Skills</b></sub></a>
    </td>
    <td align="center" width="33%" valign="top">
      <a href="advanced_ai_agents/multi_agent_apps/agent_teams/ai_pr_review_agent_team/"><img src="docs/gallery/adaptive/openbot-pr-review-team.svg" alt="Тестирует pull request'ы и отмечает те, что требуют ревью"></a><br>
      <a href="advanced_ai_agents/multi_agent_apps/agent_teams/ai_pr_review_agent_team/"><sub><b>OpenBot Proactive AI Agent</b></sub></a>
    </td>
    <td align="center" width="33%" valign="top">
      <a href="always_on_agents/always_on_hn_briefing_agent/"><img src="docs/gallery/adaptive/always-on-hn-briefing.svg" alt="Ранжирует материалы для утреннего дайджеста"></a><br>
      <a href="always_on_agents/always_on_hn_briefing_agent/"><sub><b>Always-on HN Briefing Agent</b></sub></a>
    </td>
  </tr>
</table>

## 🚀 Быстрый старт

Установите навык Project Graveyard в ваш агент программирования:

```bash
npx skills add https://github.com/Shubhamsaboo/awesome-llm-apps/tree/main/agent_skills/project-graveyard
```

Затем спросите его: *«почему я никогда не доделываю свои пет-проекты?»*

Или запустите [ExcaliFlow Live](voice_ai_agents/excaliflow_live/) (Node.js 22+). Откройте `http://127.0.0.1:4188`, чтобы сразу рисовать, или укажите `GEMINI_API_KEY` в `.env` для голосового режима (использование API может быть платным).

```bash
git clone https://github.com/Shubhamsaboo/awesome-llm-apps.git
cd awesome-llm-apps/voice_ai_agents/excaliflow_live
npm install
npm start
```

> 📬 Новые шаблоны каждую неделю. [Получайте их на почту от Unwind AI](https://www.theunwindai.com).

## 📂 Все шаблоны

### 🧩 Навыки агентов (Agent Skills)

*Установите навык одной командой и вызывайте его обычным языком. [Все навыки →](agent_skills/)*

*   [⚰️ Project Graveyard](agent_skills/project-graveyard/) - Находит заброшенные пет-проекты, причины их остановки и подсказывает, какой возродить
*   [👁️ First Reader](agent_skills/first-reader/) - Имитирует читателей вашего черновика и отмечает, где они перестают читать
*   [🔭 Scope Creep Detector](agent_skills/scope-creep-detector/) - Выявляет в diff изменения, выходящие за рамки заявленной цели
*   [🏺 Commit Archaeologist](agent_skills/commit-archaeologist/) - Восстанавливает по истории git, зачем существует фрагмент кода
*   [🩺 Dependency Doctor](agent_skills/dependency-doctor/) - Проверяет манифест на незафиксированные, устаревшие и конфликтующие пакеты
*   [🧠 Advisor Orchestrator Worker](agent_skills/advisor-orchestrator-worker/) - Запускает параллельных воркеров с более сильной моделью в роли советника
*   [🎙️ Thinking Out Loud](agent_skills/thinking-out-loud/) - Превращает голосовой поток мыслей в краткий план, который вы утверждаете перед действиями агента
*   [🧾 Notary](agent_skills/notary/) - Заставляет агента приводить проверяемый источник для каждой названной цифры
*   [📨 Shift Brief](agent_skills/shift-brief/) - Упаковывает задачу и файлы так, чтобы агент коллеги мог сразу приступить к работе самостоятельно
*   [♾️ Self-Improving Agent Skills](agent_skills/self-improving-agent-skills/) - Тестирует и переписывает ваши навыки с помощью Gemini и Google ADK

### 🔌 Плагины для агентов программирования

*Плагины для Antigravity, Claude Code, Codex и Cursor, объединяющие навыки, CLI и MCP-серверы.*

*   [🎬 Open Capture](plugins/open-capture/) - Записывает изменения интерфейса и монтирует из них демо-видео для pull request

### 🧰 Автономные приложения и инструменты

*Веб-приложения, расширения для браузера и плейбуки агентов, готовые к использованию.*

*   [🎨 ExcaliFlow Live](voice_ai_agents/excaliflow_live/) - Рисует редактируемую диаграмму, пока вы говорите, с помощью Gemini Live
*   [🪡 Needle](advanced_llm_apps/needle/) - Ищет веб-страницы по смыслу и подсвечивает лучшее совпадение на базе TypeSafe Jev
*   [🌀 Ripple](advanced_llm_apps/ripple/) - Находит, что ещё нужно изменить при редактировании Google Документа, на базе TypeSafe Jev
*   [📺 Take Back Your TV](advanced_llm_apps/take-back-your-tv/) - Заменяет заваленный рекламой главный экран смарт-ТВ вашими фотографиями

### 🌱 Стартовые ИИ-агенты

*Начните с CSV-файла или плана поездки, а затем переходите к отчётным звонкам и публичным реестрам.*

*   [📊 AI Data Analysis Agent](starter_ai_agents/ai_data_analysis_agent/) - Отвечает на вопросы обычным языком по любому файлу CSV или Excel
*   [🛫 AI Travel Agent](starter_ai_agents/ai_travel_agent/) - Планирует поездки по дням с OpenAI или локальной моделью
*   [💸 AI x402 Paying Agent](starter_ai_agents/ai_x402_paying_agent/) - Платит за данные по факту каждого вызова из собственного кошелька, без подписок
*   [🔄 Mixture of Agents](starter_ai_agents/mixture_of_agents/) - Задаёт один и тот же вопрос нескольким LLM и объединяет их ответы
*   [🔍 OpenAI Research Agent](starter_ai_agents/openai_research_agent/) - Исследует тему силами нескольких агентов и пишет отчёт со ссылками на источники
*   [🛡️ AI Agent Governance](advanced_ai_agents/single_agent_apps/ai_agent_governance/) - Разрешает, блокирует или запрашивает одобрение человека для каждого действия агента
*   [🏚️ AI Home Renovation Agent](advanced_ai_agents/multi_agent_apps/ai_home_renovation_agent/) - Превращает фотографии комнат в план ремонта и рендеры Nano Banana Pro
*   [🧠 DevPulse AI](advanced_ai_agents/multi_agent_apps/devpulse_ai/) - Оценивает сигналы из GitHub, arXiv и Hacker News в единый дайджест
*   [💼 AI VC Due Diligence Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/ai_vc_due_diligence_agent_team/) - Изучает стартап и готовит инвестиционный анализ
*   [🤝 AI Consultant Agent](advanced_ai_agents/single_agent_apps/ai_consultant_agent/) - Исследует рынок в интернете и предлагает стратегию
*   [🏗️ AI System Architect Agent](advanced_ai_agents/single_agent_apps/ai_system_architect_r1/) - Проводит ревью архитектуры ПО с помощью DeepSeek R1 и Claude
*   [💰 AI Financial Coach Agent](advanced_ai_agents/multi_agent_apps/ai_financial_coach_agent/) - Анализирует бюджет, долги и сбережения и составляет финансовый план
*   [🎬 AI Movie Production Agent](advanced_ai_agents/single_agent_apps/ai_movie_production_agent/) - Составляет набросок сценария и предлагает актёрский состав по вашей идее
*   [📈 AI Investment Agent](advanced_ai_agents/single_agent_apps/ai_investment_agent/) - Сравнивает акции на основе данных Yahoo Finance и новостей компаний
*   [📡 Earnings Call Analyst Agent](advanced_ai_agents/single_agent_apps/earnings_call_analyst_agent/) - Анализирует отчётный звонок на YouTube синхронно с воспроизведением
*   [🏋️‍♂️ AI Health & Fitness Agent](advanced_ai_agents/single_agent_apps/ai_health_fitness_agent/) - Составляет планы питания и тренировок под ваши цели
*   [🚀 AI Product Launch Intelligence Agent](advanced_ai_agents/multi_agent_apps/product_launch_intelligence_agent/) - Изучает, как конкуренты запускают свои продукты
*   [🕵️ AI Fraud Investigation Agent](advanced_ai_agents/single_agent_apps/ai_fraud_investigation_agent/) - Выявляет детские учреждения с нестыковками в публичных реестрах
*   [🗞️ AI Journalist Agent](advanced_ai_agents/single_agent_apps/ai_journalist_agent/) - Исследует, пишет и редактирует статьи на любую тему
*   [💚 AI Mental Wellbeing Agent](advanced_ai_agents/multi_agent_apps/ai_mental_wellbeing_agent/) - Составляет план поддержки ментального здоровья с помощью команды агентов
*   [📑 AI Meeting Agent](advanced_ai_agents/single_agent_apps/ai_meeting_agent/) - Готовит справку, отраслевую аналитику и стратегию для встречи
*   [🧬 AI Self-Evolving Agent](advanced_ai_agents/multi_agent_apps/ai_self_evolving_agent/) - Преобразует цель в код с помощью EvoAgentX, затем проверяет и исправляет его
*   [👨🏻‍💼 AI Sales Intelligence Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/ai_sales_intelligence_agent_team/) - Формирует battle cards на основе актуального анализа конкурентов

### ⏰ Постоянно работающие агенты

*Фоновые агенты, которые работают по расписанию и сообщают о том, что требует вашего внимания.*

*   [📰 Always-on Hacker News Briefing Agent](always_on_agents/always_on_hn_briefing_agent/) - Отправляет ранжированную ежедневную сводку в Slack или на почту
*   [📡 Release Radar Agent](always_on_agents/release_radar_agent/) - Предупреждает о критических изменениях, обновлениях безопасности и мажорных релизах зависимостей

### 🤝 Мультиагентные команды

*Несколько агентов делят одну задачу, выполняя каждый свою роль.*

*   [🟢 Antigravity SDK Agent Fleet](advanced_ai_agents/multi_agent_apps/agent_substrate_fleet/) - Показывает, как 100 агентов делят 20 воркеров и сохраняют свои файлы
*   [🧲 AI Competitor Intelligence Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/ai_competitor_intelligence_agent_team/) - Превращает сайты конкурентов в подробные отчёты
*   [🎨 AI Game Design Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/ai_game_design_agent_team/) - Разрабатывает концепцию игры силами команды дизайнеров
*   [👨‍⚖️ AI Legal Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/ai_legal_agent_team/) - Проверяет договоры и разрабатывает правовую стратегию в облаке или локально
*   [💼 AI Recruitment Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/ai_recruitment_agent_team/) - Отбирает резюме, готовит ответы и назначает собеседования
*   [🏠 AI Real Estate Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/ai_real_estate_agent_team/) - Ищет недвижимость, анализирует рынок и предлагает варианты
*   [💻 Multimodal Coding Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/multimodal_coding_agent_team/) - Решает задачу по программированию с фотографии и запускает код
*   [🖌️ Multimodal UI/UX Feedback Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/multimodal_uiux_feedback_agent_team/) - Разбирает лендинг и создаёт улучшенную версию
*   [🌏 AI Travel Planner Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/ai_travel_planner_agent_team/) - Планирует перелёты, отели, активности и бюджет поездки
*   [⚖️ LLM Panel Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/llm_panel_agent_team/) - Три модели независимо проверяют diff, а затем обсуждают его в дебатах
*   [🔍 AI PR Review Agent Team](advanced_ai_agents/multi_agent_apps/agent_teams/ai_pr_review_agent_team/) - Каждую неделю клонирует и тестирует новые PR вашего репозитория в OpenBot

### 🔊 Голосовые ИИ-агенты

*Агенты, которые слушают, говорят, а в некоторых случаях видят через вашу камеру.*

*   [🎧 AI Audio Tour Agent](voice_ai_agents/ai_audio_tour_agent/) - Создаёт голосовые пешие экскурсии с учётом вашего местоположения и интересов
*   [📞 Customer Support Voice Agent](voice_ai_agents/customer_support_voice_agent/) - Вслух отвечает на вопросы поддержки по вашей собственной документации
*   [🛡️ Insurance Claim Live Agent Team](voice_ai_agents/insurance_claim_live_agent_team/) - Принимает заявки голосом и осматривает повреждения через камеру

### 🪟 Генеративный UI и агентные фронтенды

*Агенты, создающие интерфейс в процессе работы: дашборды, графы, компоненты и MCP-приложения.*

*   [🛠️ AI MCP App Builder](generative_ui_agents/ai-mcp-app-builder/) - Создаёт MCP-приложение по описанию и запускает его в песочнице
*   [🧠 AI Knowledge Explorer](generative_ui_agents/ai-knowledge-explorer/) - Превращает документы или код в интерактивный граф знаний
*   [🎮 AI Negotiation Battle Simulator](advanced_ai_agents/multi_agent_apps/ai_negotiation_battle_simulator/) - Показывает в прямом эфире, как два агента торгуются за подержанный автомобиль
*   [🎛️ AI Shadcn Component Generator](generative_ui_agents/ai-shadcn-component-generator/) - Генерирует компоненты shadcn/ui по запросу на обычном языке
*   [📊 AI Dashboard Canvas Agent](generative_ui_agents/ai-dashboard-canvas-agent/) - Добавляет живые графики и метрики на дашборд прямо в ходе чата
*   [✈️ MCP Apps Generative UI Showcase](generative_ui_agents/mcp-apps-generative-ui-showcase/) - Бронирует учебные поездки и ведёт канбан-доску прямо в чате
*   [🔍 AI Deep Research Agent](generative_ui_agents/ai-deep-research-agent/) - Отображает каждый шаг исследования в виде живой карточки в рабочем пространстве
*   [🪙 AI Financial Coach Agent](generative_ui_agents/ai-financial-coach-agent/) - Показывает планы бюджета, накоплений и долгов в виде интерактивных карточек
*   [🗂️ Generative UI Starter Project](generative_ui_agents/generative-ui-starter-project/) - Предоставляет канбан-доску для совместного редактирования с агентом

### 🎮 Автономные игровые агенты

*Два агента, одна доска и правила, проверяющие каждый ход.*

*   [♟️ AI Chess Agent](advanced_ai_agents/autonomous_game_playing_agent_apps/ai_chess_agent/) - Сталкивает двух агентов в шахматах с проверкой каждого хода
*   [🎲 AI Tic-Tac-Toe Agent](advanced_ai_agents/autonomous_game_playing_agent_apps/ai_tic_tac_toe_agent/) - Сталкивает две разные LLM ход за ходом в крестики-нолики

### 🔗 MCP ИИ-агенты

*Агенты, подключающиеся к инструментам, API и данным через Model Context Protocol (MCP).*

*   [📦 Dependency Upgrade Advisor](mcp_ai_agents/dependency_upgrade_advisor/) - Находит критические изменения до обновления пакета
*   [🔀 Multi-MCP Agent Router](mcp_ai_agents/multi_mcp_agent_router/) - Маршрутизирует каждый запрос специалисту со своими MCP-инструментами
*   [🔌 OpenAI Remote MCP Tool Bridge](mcp_ai_agents/openai_remote_mcp_bridge/) - Соединяет вызовы функций OpenAI с удалёнными MCP-серверами
*   [🌐 Browser MCP Agent](mcp_ai_agents/browser_mcp_agent/) - Управляет реальным браузером с помощью команд на обычном языке

### 📚 RAG (генерация с дополнением извлечением)

*Ответы на вопросы по вашим документам — от базовой цепочки до агентов, проверяющих свои источники.*

*   [🧬 Multimodal Agentic RAG](rag_tutorials/multimodal_agentic_rag/) - Ищет по тексту, PDF, изображениям, аудио и видео с цитированием
*   [🎬 Multimodal Video Moment Finder](advanced_llm_apps/multimodal_video_moment_finder/) - Находит нужный момент в видео по описанию или скриншоту
*   [🕸️ Knowledge Graph RAG with Citations](rag_tutorials/knowledge_graph_rag_citations/) - Прослеживает связи между документами и ссылается на источники
*   [📎 Typed Agentic RAG with Pydantic AI](rag_tutorials/agentic_typed_rag_pydanticai/) - Проверяет каждую ссылку или отказывается отвечать
*   [🧾 Financial Claim Verifier](rag_tutorials/financial_claim_verifier/) - Ловит ошибочные цифры в ответах ИИ по финансовой отчётности
*   [🔄 Corrective RAG (CRAG)](rag_tutorials/corrective_rag/) - Оценивает найденные документы и исправляет слабые результаты
*   [🖼️ Vision RAG](rag_tutorials/vision_rag/) - Отвечает на вопросы по графикам, изображениям и страницам PDF
*   [📠 RAG with Database Routing](rag_tutorials/rag_database_routing/) - Направляет каждый вопрос в подходящую базу данных
*   [🖥️ Local Hybrid Search RAG](rag_tutorials/local_hybrid_search_rag/) - Локально объединяет поиск по ключевым словам, векторный поиск и переранжирование
*   [🔥 Agentic RAG with Embedding Gemma](rag_tutorials/agentic_rag_embedding_gemma/) - Запускает эмбеддинги и генерацию локально через Ollama
*   [🐋 Qwen 3 Local RAG Reasoning Agent](rag_tutorials/qwen_local_rag/) - Общается с документами с помощью Qwen, Gemma или DeepSeek
*   [🤔 Gemini Agentic RAG](rag_tutorials/gemini_agentic_rag/) - Переписывает запросы и ищет в сети, когда документов недостаточно
*   [⛓️ Basic RAG Chain](rag_tutorials/rag_chain/) - Отвечает на вопросы по научным статьям через конвейер LangChain

### 🎓 Интенсивы по фреймворкам ИИ-агентов

*Практические уроки на Python — от первого агента до мультиагентных систем.*

*   [🔵 Google ADK Crash Course](ai_agent_framework_crash_course/google_adk_crash_course/) - Охватывает инструменты, память, колбэки и команды агентов в 9 модулях
*   [🟢 OpenAI Agents SDK Crash Course](ai_agent_framework_crash_course/openai_sdk_crash_course/) - Охватывает защитные механизмы, передачу управления и голос в 11 модулях

---

<div align="center">

⭐ **[Поставьте звезду репозиторию](https://github.com/Shubhamsaboo/awesome-llm-apps/stargazers)**, чтобы помочь другим найти его.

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

<sub>Распространяется по <a href="LICENSE">лицензии Apache-2.0</a>.</sub>

</div>
