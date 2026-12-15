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

<p><strong>Более 100 готовых к запуску приложений с AI-агентами и RAG — клонируйте, настраивайте, запускайте в продакшен.</strong><br/>
AI Agents · Мультиагентные команды · MCP Agents · RAG · Голосовые агенты · Agent Skills · Дообучение (Fine-tuning)</p>

<p>
<strong>Бесплатные пошаговые руководства на <a href="https://tunahancosgun.dev">Tunasoft Yazılım</a></strong><br/>
<strong>Работает с Claude · Gemini · OpenAI · xAI · Qwen · Llama</strong>
</p>

<p>
<a href="https://github.com/tunacosgun/awesome-llm-apps/stargazers"><img src="https://img.shields.io/github/stars/tunacosgun/awesome-llm-apps?style=for-the-badge&logo=github&color=FFD700" alt="Stars"></a>
<a href="https://github.com/tunacosgun/awesome-llm-apps/network/members"><img src="https://img.shields.io/github/forks/tunacosgun/awesome-llm-apps?style=for-the-badge&logo=github&color=4FC3F7" alt="Forks"></a>
<a href="https://github.com/tunacosgun/awesome-llm-apps/graphs/contributors"><img src="https://img.shields.io/github/contributors/tunacosgun/awesome-llm-apps?style=for-the-badge&color=22C55E" alt="Contributors"></a>
<a href="LICENSE"><img src="https://img.shields.io/github/license/tunacosgun/awesome-llm-apps?style=for-the-badge&color=8B5CF6" alt="License"></a>
<img src="https://img.shields.io/github/last-commit/tunacosgun/awesome-llm-apps?style=for-the-badge&color=F97316" alt="Last Commit">
</p>

<p>
<a href="#-quick-start"><kbd> &nbsp; 🚀 Быстрый старт &nbsp; </kbd></a>
<a href="#-featured-ai-projects"><kbd> &nbsp; 📂 Обзор шаблонов &nbsp; </kbd></a>
<a href="https://tunahancosgun.dev"><kbd> &nbsp; 📚 Пошаговые руководства &nbsp; </kbd></a>
</p>

<a href="https://trendshift.io/repositories/9876" target="_blank">
  <img src="https://trendshift.io/api/badge/repositories/9876" width="220" alt="Featured on Trendshift">
</a>

</div>

---

## 💡 Зачем этот проект

Вам не нужно каждый раз с нуля переписывать один и тот же RAG-пайплайн, цикл агента или интеграцию с MCP при старте нового LLM-проекта.

**Awesome LLM Apps — это сборник готовых к запуску шаблонов**: стартовый код, который можно форкнуть, адаптировать и выпустить как полноценное LLM-приложение для продакшена. Каждый шаблон здесь автономен и содержит полный исходный код, а не просто собранные из разных мест ссылки.

- 🛠️ **Сделано вручную, а не просто собрано** — каждый шаблон является оригинальной разработкой и протестирован от начала до конца перед публикацией.
- 🧪 **Запуск в 3 команды** — никаких сломанных `requirements.txt` и недоделанных заготовок формата «дальше разберитесь сами».
- 🧠 **Охватывает современный AI-стек** — AI Agents, мультиагентные команды, MCP Agents, голосовые AI-агенты, RAG, Agent Skills и fine-tuning.
- 🌐 **Независимость от провайдера** — переключайтесь между Claude, Gemini, GPT, Llama, Qwen, xAI и другими моделями, изменив одну настройку.
- 📚 **Пошаговые руководства** — для каждого избранного шаблона есть бесплатный разбор на [Tunasoft Yazılım](https://tunahancosgun.dev).
- 💸 **Apache-2.0** — форкайте, запускайте, продавайте. Без платного доступа, регистрации и телеметрии.

> ⭐ **Если проект сэкономил вам время, [поставьте звезду репозиторию](https://github.com/tunacosgun/awesome-llm-apps/stargazers) — так его увидят другие разработчики.**

## 🚀 Быстрый старт

Запустите своего первого агента за **30 секунд**:

```bash
git clone https://github.com/tunacosgun/awesome-llm-apps.git
cd awesome-llm-apps/starter_ai_agents/ai_travel_agent
pip install -r requirements.txt
streamlit run travel_agent.py
```


## 🔥 Избранное в этом месяце

| Шаблон | Что делает | Стек |
|---|---|---|
| [🧠 DevPulse AI](advanced_ai_agents/multi_agent_apps/devpulse_ai/) | Мультиагентная аналитика сигналов для команд разработки | Multi-agent |
| [🏠 Агент для ремонта дома](advanced_ai_agents/multi_agent_apps/ai_home_renovation_agent) | Фото → ИИ-редизайн с помощью Nano Banana Pro | Vision + Multi-agent |
| [♾️ Самоулучшающиеся Agent Skills](awesome_agent_skills/self-improving-agent-skills/) | Автоматическая оптимизация навыков агентов с помощью Gemini и ADK | Agent Skills + ADK |

> 📬 [Подпишитесь на Tunasoft Yazılım](https://tunahancosgun.dev), чтобы получать новые шаблоны и руководства на почту.

## 📑 Содержание

<details open>
<summary><strong>13 категорий · Нажмите, чтобы раскрыть</strong></summary>

- [🌱 Базовые AI-агенты](#-starter-ai-agents)
- [🚀 Продвинутые AI-агенты](#-advanced-ai-agents)
- [🎮 Автономные игровые агенты](#-autonomous-game-playing-agents)
- [🤝 Мультиагентные команды](#-multi-agent-teams)
- [🗣️ Голосовые AI-агенты](#️-voice-ai-agents)
- [♾️ MCP AI-агенты](#-mcp-ai-agents)
- [📀 Руководства по RAG](#-rag-retrieval-augmented-generation)
- [🧩 Awesome Agent Skills](#-awesome-agent-skills)
- [💾 Руководства по LLM-приложениям с памятью](#-llm-apps-with-memory-tutorials)
- [💬 Руководства Chat with X](#-chat-with-x-tutorials)
- [🎯 Инструменты оптимизации LLM](#-llm-optimization-tools)
- [🔧 Руководства по fine-tuning LLM](#-llm-fine-tuning-tutorials)
- [🧑‍🏫 Интенсивы по фреймворкам AI-агентов](#-ai-agent-framework-crash-course)

</details>

## 📂 Избранные AI-проекты

### 🌱 Базовые AI-агенты
*Однофайловые агенты, которым нужен только API-ключ — отличный вариант для старта.*

*   [🎙️ AI-агент «Блог в подкаст»](starter_ai_agents/ai_blog_to_podcast_agent/)
*   [❤️‍🩹 AI-агент для восстановления после расставания](starter_ai_agents/ai_breakup_recovery_agent/)
*   [📊 AI-агент для анализа данных](starter_ai_agents/ai_data_analysis_agent/)
*   [🩻 AI-агент для анализа медицинских изображений](starter_ai_agents/ai_medical_imaging_agent/)
*   [😂 AI-агент генератор мемов (Браузер)](starter_ai_agents/ai_meme_generator_agent_browseruse/)
*   [🎵 AI-агент для генерации музыки](starter_ai_agents/ai_music_generator_agent/)
*   [🛫 AI-агент для путешествий (Локально и в облаке)](starter_ai_agents/ai_travel_agent/)
*   [✨ Мультимодальный агент на Gemini](starter_ai_agents/gemini_multimodal_agent_demo/)
*   [🔄 Mixture of Agents](starter_ai_agents/mixture_of_agents/)
*   [📊 Финансовый агент на xAI](starter_ai_agents/xai_finance_agent/)
*   [🔍 Исследовательский агент OpenAI](starter_ai_agents/openai_research_agent/)
*   [🕸️ AI-агент для веб-скрапинга (Локальный и облачный SDK)](starter_ai_agents/web_scraping_ai_agent/)

### 🚀 Продвинутые AI-агенты
*Продакшен-агенты с инструментами, памятью и многошаговым рассуждением.*

*   [🏚️ 🍌 AI-агент для ремонта дома с Nano Banana Pro](advanced_ai_agents/multi_agent_apps/ai_home_renovation_agent)
*   [🧠 DevPulse AI — мультиагентная аналитика сигналов](advanced_ai_agents/multi_agent_apps/devpulse_ai/)
*   [🔍 AI-агент для глубоких исследований](advanced_ai_agents/single_agent_apps/ai_deep_research_agent/)
*   [📊 Команда AI-агентов для VC due diligence](advanced_ai_agents/multi_agent_apps/agent_teams/ai_vc_due_diligence_agent_team)
*   [🔬 AI-планировщик и исполнитель исследований (Google Interactions API)](advanced_ai_agents/single_agent_apps/research_agent_gemini_interaction_api)
*   [🤝 AI-агент консультант](advanced_ai_agents/single_agent_apps/ai_consultant_agent)
*   [🏗️ AI-агент системный архитектор](advanced_ai_agents/single_agent_apps/ai_system_architect_r1/)
*   [💰 AI-агент финансовый коуч](advanced_ai_agents/multi_agent_apps/ai_financial_coach_agent/)
*   [🎬 AI-агент для кинопроизводства](advanced_ai_agents/single_agent_apps/ai_movie_production_agent/)
*   [📈 Инвестиционный AI-агент](advanced_ai_agents/single_agent_apps/ai_investment_agent/)
*   [🏋️‍♂️ AI-агент здоровья и фитнеса](advanced_ai_agents/single_agent_apps/ai_health_fitness_agent/)
*   [🚀 AI-агент аналитики запуска продуктов](advanced_ai_agents/multi_agent_apps/product_launch_intelligence_agent)
*   [🔍 AI-агент расследования мошенничества](advanced_ai_agents/single_agent_apps/ai_fraud_investigation_agent/)
*   [🗞️ AI-агент журналист](advanced_ai_agents/single_agent_apps/ai_journalist_agent/)
*   [🧠 AI-агент ментального благополучия](advanced_ai_agents/multi_agent_apps/ai_mental_wellbeing_agent/)
*   [📑 AI-агент для встреч](advanced_ai_agents/single_agent_apps/ai_meeting_agent/)
*   [🧬 Саморазвивающийся AI-агент](advanced_ai_agents/multi_agent_apps/ai_self_evolving_agent/)
*   [👨🏻‍💼 Команда AI-агентов аналитики продаж](advanced_ai_agents/multi_agent_apps/agent_teams/ai_sales_intelligence_agent_team)
*   [🎧 AI-агент новостей соцсетей и подкастов](advanced_ai_agents/multi_agent_apps/ai_news_and_podcast_agents/)
*   [🌐 Openwork — открытый агент автоматизации браузера](https://github.com/accomplish-ai/openwork) <sub>↗ внешний</sub>
*   [🛡️ Мультиагентная исследовательская команда с контролем доверия](advanced_ai_agents/multi_agent_apps/trust_gated_agent_team/)

### 🎮 Автономные игровые агенты
*Агенты, которые проходят игры от начала до конца — рассуждение, стратегия и действия.*

*   [🎮 3D-агент Pygame на базе ИИ](advanced_ai_agents/autonomous_game_playing_agent_apps/ai_3dpygame_r1/)
*   [♜ Шахматный AI-агент](advanced_ai_agents/autonomous_game_playing_agent_apps/ai_chess_agent/)
*   [🎲 AI-агент для крестиков-ноликов](advanced_ai_agents/autonomous_game_playing_agent_apps/ai_tic_tac_toe_agent/)

### 🤝 Мультиагентные команды
*Несколько агентов работают сообща для решения сложных междисциплинарных задач.*

*   [🧲 Команда AI-агентов конкурентной разведки](advanced_ai_agents/multi_agent_apps/agent_teams/ai_competitor_intelligence_agent_team/)
*   [💲 Финансовая команда AI-агентов](advanced_ai_agents/multi_agent_apps/agent_teams/ai_finance_agent_team/)
*   [🎨 Команда AI-агентов геймдизайна](advanced_ai_agents/multi_agent_apps/agent_teams/ai_game_design_agent_team/)
*   [🧭 Адаптивная исследовательская команда AG2](advanced_ai_agents/multi_agent_apps/agent_teams/ag2_adaptive_research_team/)
*   [👨‍⚖️ Юридическая команда AI-агентов (Облако и локально)](advanced_ai_agents/multi_agent_apps/agent_teams/ai_legal_agent_team/)
*   [💼 Команда AI-агентов для рекрутинга](advanced_ai_agents/multi_agent_apps/agent_teams/ai_recruitment_agent_team/)
*   [🏠 Команда AI-агентов по недвижимости](advanced_ai_agents/multi_agent_apps/agent_teams/ai_real_estate_agent_team)
*   [👨‍💼 Агентство AI-услуг (CrewAI)](advanced_ai_agents/multi_agent_apps/agent_teams/ai_services_agency/)
*   [👨‍🏫 Команда AI-агентов для обучения](advanced_ai_agents/multi_agent_apps/agent_teams/ai_teaching_agent_team/)
*   [💻 Мультимодальная команда агентов для программирования](advanced_ai_agents/multi_agent_apps/agent_teams/multimodal_coding_agent_team/)
*   [✨ Мультимодальная команда дизайн-агентов](advanced_ai_agents/multi_agent_apps/agent_teams/multimodal_design_agent_team/)
*   [🎨 🍌 Мультимодальная команда агентов UI/UX-отзывов с Nano Banana](advanced_ai_agents/multi_agent_apps/agent_teams/multimodal_uiux_feedback_agent_team/)
*   [🌏 Команда AI-агентов для планирования путешествий](/advanced_ai_agents/multi_agent_apps/agent_teams/ai_travel_planner_agent_team/)

### 🗣️ Голосовые AI-агенты
*Агенты с голосовым вводом и выводом на базе голосовых API реального времени.*

*   [🗣️ AI-агент аудиогид](voice_ai_agents/ai_audio_tour_agent/)
*   [📞 Голосовой агент поддержки клиентов](voice_ai_agents/customer_support_voice_agent/)
*   [🔊 Голосовой RAG-агент (OpenAI SDK)](voice_ai_agents/voice_rag_openaisdk/)
*   [🎙️ Открытый агент голосового диктования (клон Wispr Flow)](https://github.com/akshayaggarwal99/jarvis-ai-assistant) <sub>↗ внешний</sub>

### ♾️ MCP AI-агенты
*Агенты, подключающиеся к внешним инструментам и данным через Model Context Protocol.*

*   [♾️ Браузерный MCP-агент](mcp_ai_agents/browser_mcp_agent/)
*   [🐙 GitHub MCP-агент](mcp_ai_agents/github_mcp_agent/)
*   [📑 Notion MCP-агент](mcp_ai_agents/notion_mcp_agent)
*   [🌍 MCP-агент планировщика путешествий с ИИ](mcp_ai_agents/ai_travel_planner_mcp_agent_team)
*   [🔀 Мульти-MCP маршрутизатор агентов](mcp_ai_agents/multi_mcp_agent_router/)

### 📀 RAG (Генерация, дополненная извлечением)
*Пайплайны извлечения — от простых цепочек до агентных и многоисточниковых схем.*

*   [🔥 Agentic RAG с Embedding Gemma](rag_tutorials/agentic_rag_embedding_gemma)
*   [🧐 Agentic RAG с рассуждением](rag_tutorials/agentic_rag_with_reasoning/)
*   [📰 Поиск по AI-блогам (RAG)](rag_tutorials/ai_blog_search/)
*   [🔍 Автономный RAG](rag_tutorials/autonomous_rag/)
*   [🔄 RAG-агент Contextual AI](rag_tutorials/contextualai_rag_agent/)
*   [🔄 Corrective RAG (CRAG)](rag_tutorials/corrective_rag/)
*   [🐋 Локальный RAG-агент на Deepseek](rag_tutorials/deepseek_local_rag_agent/)
*   [🤔 Agentic RAG на Gemini](rag_tutorials/gemini_agentic_rag/)
*   [👀 RAG с гибридным поиском (Облако)](rag_tutorials/hybrid_search_rag/)
*   [🔄 Локальный RAG на Llama 3.1](rag_tutorials/llama3.1_local_rag/)
*   [🖥️ Локальный RAG с гибридным поиском](rag_tutorials/local_hybrid_search_rag/)
*   [🦙 Локальный RAG-агент](rag_tutorials/local_rag_agent/)
*   [🧩 RAG-as-a-Service](rag_tutorials/rag-as-a-service/)
*   [✨ RAG-агент с Cohere](rag_tutorials/rag_agent_cohere/)
*   [⛓️ Базовая цепочка RAG](rag_tutorials/rag_chain/)
*   [📠 RAG с маршрутизацией по базам данных](rag_tutorials/rag_database_routing/)
*   [🖼️ Vision RAG](rag_tutorials/vision_rag/)
*   [🩺 Клиника диагностики сбоев RAG](rag_tutorials/rag_failure_diagnostics_clinic/)
*   [🕸️ RAG на графе знаний с цитированием](rag_tutorials/knowledge_graph_rag_citations/)

### 🧩 Awesome Agent Skills
*Готовые файлы навыков агентов, которые можно подключить к любому AI-агенту или LLM-процессу.*

*   [♾️ Самоулучшающиеся Agent Skills](awesome_agent_skills/self-improving-agent-skills/) - Автоматическая оптимизация навыков агентов с помощью Gemini и ADK

<details>
<summary><strong>📋 Посмотреть все 19 навыков</strong></summary>

| Навык | Описание |
|---|---|
| [🎓 Академический исследователь](awesome_agent_skills/academic-researcher/) | Обзоры литературы, анализ статей, управление цитированием |
| [🔍 Код-ревьюер](awesome_agent_skills/code-reviewer/) | Автоматическое ревью кода с проверкой лучших практик |
| [✍️ Создатель контента](awesome_agent_skills/content-creator/) | Посты для блогов, соцсети, маркетинговые тексты |
| [📊 Аналитик данных](awesome_agent_skills/data-analyst/) | Разведочный анализ данных, статистика, инсайты |
| [🐛 Отладчик](awesome_agent_skills/debugger/) | Систематический поиск ошибок и анализ первопричин |
| [🤔 Помощник в принятии решений](awesome_agent_skills/decision-helper/) | Структурированные фреймворки решений и анализ компромиссов |
| [🔬 Глубокое исследование](awesome_agent_skills/deep-research/) | Многоисточниковое исследование с синтезом |
| [📝 Редактор](awesome_agent_skills/editor/) | Вычитка, стиль и повышение ясности текста |
| [📧 Составитель писем](awesome_agent_skills/email-drafter/) | Написание деловых писем |
| [✅ Фактчекер](awesome_agent_skills/fact-checker/) | Проверка утверждений и валидация источников |
| [💻 Fullstack-разработчик](awesome_agent_skills/fullstack-developer/) | Разработка веб-приложений полного цикла |
| [📋 Заметки со встреч](awesome_agent_skills/meeting-notes/) | Итоги встреч, задачи и дальнейшие шаги |
| [📅 Планировщик проектов](awesome_agent_skills/project-planner/) | Дорожные карты, вехи, планирование ресурсов |
| [🐍 Эксперт по Python](awesome_agent_skills/python-expert/) | Идиоматичный код на Python, упаковка, производительность |
| [🏃 Планировщик спринтов](awesome_agent_skills/sprint-planner/) | Гибкое планирование спринтов и работа с бэклогом |
| [🧭 Стратегический советник](awesome_agent_skills/strategy-advisor/) | Бизнес-стратегия и конкурентный анализ |
| [📖 Технический писатель](awesome_agent_skills/technical-writer/) | Документация, документация к API, руководства |
| [🎨 UX-дизайнер](awesome_agent_skills/ux-designer/) | Обратная связь по UI/UX-дизайну и вайрфреймы |
| [📈 Эксперт по визуализации](awesome_agent_skills/visualization-expert/) | Графики, дашборды, визуальное повествование на данных |

</details>

### 💾 Руководства по LLM-приложениям с памятью
*Агенты и чат-боты, запоминающие диалоги и состояние пользователя между сессиями.*

*   [💾 AI-агент ArXiv с памятью](advanced_llm_apps/llm_apps_with_memory_tutorials/ai_arxiv_agent_memory/)
*   [🛩️ AI-агент для путешествий с памятью](advanced_llm_apps/llm_apps_with_memory_tutorials/ai_travel_agent_memory/)
*   [💬 Чат с сохранением состояния на Llama3](advanced_llm_apps/llm_apps_with_memory_tutorials/llama3_stateful_chat/)
*   [📝 LLM-приложение с персонализированной памятью](advanced_llm_apps/llm_apps_with_memory_tutorials/llm_app_personalized_memory/)
*   [🗄️ Локальный клон ChatGPT с памятью](advanced_llm_apps/llm_apps_with_memory_tutorials/local_chatgpt_with_memory/)
*   [🧠 Мульти-LLM приложение с общей памятью](advanced_llm_apps/llm_apps_with_memory_tutorials/multi_llm_memory/)

### 💬 Руководства Chat with X
*Превратите любой источник данных в чат-интерфейс.*

*   [💬 Чат с GitHub (GPT и Llama3)](advanced_llm_apps/chat_with_X_tutorials/chat_with_github/)
*   [📨 Чат с Gmail](advanced_llm_apps/chat_with_X_tutorials/chat_with_gmail/)
*   [📄 Чат с PDF (GPT и Llama3)](advanced_llm_apps/chat_with_X_tutorials/chat_with_pdf/)
*   [📚 Чат с научными статьями (ArXiv) (GPT и Llama3)](advanced_llm_apps/chat_with_X_tutorials/chat_with_research_papers/)
*   [📝 Чат с Substack](advanced_llm_apps/chat_with_X_tutorials/chat_with_substack/)
*   [📽️ Чат с видео на YouTube](advanced_llm_apps/chat_with_X_tutorials/chat_with_youtube_videos/)

### 🎯 Инструменты оптимизации LLM
*Сокращайте расход токенов, размер контекста и затраты на API без потери качества.*

*   [🎯 Оптимизация токенов Toonify](advanced_llm_apps/llm_optimization_tools/toonify_token_optimization/) - Снизьте расходы на LLM API на 30–60% с помощью формата TOON
*   [🧠 Оптимизация контекста Headroom](advanced_llm_apps/llm_optimization_tools/headroom_context_optimization/) - Снизьте расходы на LLM API на 50–90%

### 🔧 Руководства по fine-tuning LLM
*Сквозные рецепты дообучения моделей с открытым исходным кодом.*

* [Дообучение Gemma 3](advanced_llm_apps/llm_finetuning_tutorials/gemma3_finetuning/)
* [Дообучение Llama 3.2](advanced_llm_apps/llm_finetuning_tutorials/llama3.2_finetuning/)

### 🧑‍🏫 Интенсивы по фреймворкам AI-агентов
*Углублённые руководства по основным агентным фреймворкам.*

[Интенсив по Google ADK](ai_agent_framework_crash_course/google_adk_crash_course/)
  - Стартовый агент; независимость от модели (OpenAI, Claude)
  - Структурированный вывод (Pydantic)
  - Инструменты: встроенные, функции, сторонние, инструменты MCP
  - Память; колбэки; плагины
  - Простые мультиагенты; мультиагентные паттерны

[Интенсив по OpenAI Agents SDK](ai_agent_framework_crash_course/openai_sdk_crash_course/)
  - Стартовый агент; вызов функций; структурированный вывод
  - Инструменты: встроенные, функции, сторонние интеграции
  - Память; колбэки; оценка (evaluation)
  - Мультиагентные паттерны; передача управления между агентами (handoffs)
  - Оркестрация Swarm; логика маршрутизации


## 🙏 Создано командой

<p>Создано и поддерживается <strong>Tunahan Coşgun</strong> и <strong>Duygu Durmuş</strong> — Tunasoft Yazılım</p>

<a href="https://github.com/tunacosgun/awesome-llm-apps/graphs/contributors">
  <img src="https://contrib.rocks/image?repo=tunacosgun/awesome-llm-apps&max=40&columns=10&anon=0" alt="Ключевые участники" />
</a>

## ⭐ История звёзд

[![Star History Chart](https://api.star-history.com/svg?repos=tunacosgun/awesome-llm-apps&type=Date)](https://star-history.com/#tunacosgun/awesome-llm-apps&Date)

> 🌟 **Не пропускайте новые релизы — [поставьте звезду репозиторию](https://github.com/tunacosgun/awesome-llm-apps), чтобы получать уведомления о выходе новых шаблонов.**

## 📜 Лицензия

Apache-2.0. См. [LICENSE](LICENSE). Форкайте, запускайте, продавайте.


## Участники

- Tunahan Coşgun — <info@tunahancosgun.dev>
- Duygu Durmuş — <duygudurmus12@gmail.com>
