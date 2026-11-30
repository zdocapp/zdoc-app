<div align="center">

<!-- ![AI Agents Engineering](.docs/banner.png) -->

<!-- Keep these links. Translations will automatically update with the README. -->
[English](https://zdoc.app/en/agenticloops-ai/agentic-ai-engineering) |
[Deutsch](https://zdoc.app/de/agenticloops-ai/agentic-ai-engineering) |
[Español](https://zdoc.app/es/agenticloops-ai/agentic-ai-engineering) |
[français](https://zdoc.app/fr/agenticloops-ai/agentic-ai-engineering) |
[日本語](https://zdoc.app/ja/agenticloops-ai/agentic-ai-engineering) |
[한국어](https://zdoc.app/ko/agenticloops-ai/agentic-ai-engineering) |
[Português](https://zdoc.app/pt/agenticloops-ai/agentic-ai-engineering) |
[中文](https://zdoc.app/zh/agenticloops-ai/agentic-ai-engineering)

[![GitHub stars](https://img.shields.io/github/stars/agenticloops-ai/agentic-ai-engineering?style=for-the-badge&logo=github&color=e3b341&labelColor=191919)](https://github.com/agenticloops-ai/agentic-ai-engineering/stargazers)
[![Website](https://img.shields.io/badge/Website-agenticloops.ai-green?style=for-the-badge&logo=googlechrome&logoColor=white)](https://agenticloops.ai)
[![Substack](https://img.shields.io/badge/Substack-Blogs_&_Newsletter-orange?style=for-the-badge&logo=substack&logoColor=white)](https://agenticloopsai.substack.com)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Connect-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/company/agenticloops-ai)
[![Follow @agenticloops_ai](https://img.shields.io/badge/Follow%20%40agenticloops__ai-black?style=for-the-badge&logo=x&logoColor=white)](https://x.com/agenticloops_ai)

</div>

# Agentic AI Engineering
**Создание ИИ-агентов — это инженерия, а не магия. Хватит читать об агентах. Начните их создавать.**

<img align="right" width="400" src=".docs/agentic-loop.gif" alt="Агентный цикл: промпт объединяется с системным промптом и схемами инструментов в контексте, LLM рассуждает, выполняет инструменты, результаты добавляются обратно в контекст, и цикл повторяется, пока модель не сможет ответить" />

Это репозиторий для инженеров, которые хотят понять, как устроены популярные агенты вроде **Claude Code**, **Claude Cowork**, **Codex** и **GitHub Copilot** — и как создать такого агента самостоятельно.

- 🔁 **Весь путь** — от вашего первого вызова LLM до продакшен-оснастки для оценки (eval harness)
- 🧱 **Никаких громоздких фреймворков** — только LLM API, несколько инструментов и цикл
- 🌱 **Предварительный опыт в ИИ/МО не требуется** — достаточно базового Python и **любознательности**

💡 **Создайте одного в эти выходные.** Вы поймёте агентов лучше, чем после чтения 100 статей в блогах.

Если проект окажется полезным, ⭐️ звезда поможет нам понять, что мы на правильном пути. Присоединяйтесь к [💬 обсуждению](https://github.com/agenticloops-ai/agentic-ai-engineering/discussions) или сообщите об [🐛 ошибке](https://github.com/agenticloops-ai/agentic-ai-engineering/issues) — ваша обратная связь напрямую определяет, что мы создадим дальше.

<br clear="both" />

## 🎯 Зачем этот репозиторий?

- 📦 **Первые принципы, никаких чёрных ящиков.** Вы сами с нуля создаёте цикл агента, исполнитель инструментов, слой памяти и оснастку для оценки — _до того_, как мы введём хотя бы один фреймворк. Узнайте, что скрывает каждая абстракция, прежде чем позволить ей скрывать это от вас.
- ⚡ **Запуск одной командой.** `uv run --directory <tutorial> python <script>.py`. Никакой возни с conda. Никакого поиска ядер Jupyter.
- 🔬 **Мы разбираем продакшен-агентов.** Серия на Substack [_Disassembling AI Agents_](https://agenticloopsai.substack.com) проводит обратную разработку Claude Code, GitHub Copilot и OpenCode. Вы читаете, как работают реальные агенты, а затем воссоздаёте их части здесь.

## ❓ Зачем вам это изучать?
Владение агентной архитектурой — это новое собеседование по структурам данных. Мы обучаем этому **с первых принципов**: вы сами строите цикл, вызовы инструментов, память и оценки до того, как мы вообще коснёмся фреймворков. Никакой магии. Никаких чёрных ящиков. Только примитивы в том порядке, в котором они были изобретены.

<table>
<tr>
<td width="22%" align="center" valign="middle">
<a href="https://ghuntley.com"><img src="https://avatars.githubusercontent.com/u/127353?v=4" width="72" alt="Geoffrey Huntley" /></a>
<br/>
<b>Geoffrey Huntley</b>
<br/>
<sub>создатель <a href="https://ghuntley.com/ralph/">Ralph Wiggum</a></sub>
</td>
<td width="78%" valign="middle">
<em>Сколько из вас действительно могут подойти к доске и построить агента? Можете ли вы показать мне цикл инференса?</em>
<br/>
<b><em>Если вы этого не знаете, ваша карьера под угрозой.</em></b>
<br/>
<em>Что такое вызов инструмента (tool call)? Если вы не знаете, что это такое, вам нужно изучить это и все эти базовые основы. Я отдаю предпочтение кандидатам, которые знают, что такое tool call, как работает цикл инференса, и могут нарисовать это на доске — точно так же, как раньше мы говорили: покажи мне связный список, разверни мне эту структуру данных.</em>
<br/>
<em><b>Теперь это базовые знания</b>, потому что к нам приходят кандидаты, которые умеют на это отвечать.</em>
<br/>
<a href="https://www.youtube.com/clip/UgkxNl2grro6BiM_x9bGSH_xMOSl32fxvthr">▶️ Фундаментальные навыки и знания, необходимые разработчику ПО в 2026 году</a>
</td>
</tr>
</table>

**Все ответы находятся в этом репозитории.** Что такое вызов инструмента, как работает цикл инференса, что хранится в контексте — вы не просто прочитаете ответы, а соберёте их своими руками, начиная с [01 - Основы](01-foundations/README.md). На следующем собеседовании именно вы будете рисовать цикл у доски.

## ⚡ Быстрый старт за 60 секунд

```bash
brew install uv   # or: pipx install uv
git clone https://github.com/agenticloops-ai/agentic-ai-engineering.git
cd agentic-ai-engineering
cp .env.example .env   # add your Anthropic and/or OpenAI keys

uv run --directory 01-foundations/01-simple-llm-call python 01_llm_call_anthropic.py
```

Вот и всё. Каждое руководство самодостаточно и идемпотентно — вы можете начать с любого места. Подробности настройки см. в [SETUP.md](SETUP.md). Или [откройте в Codespaces](https://codespaces.new/agenticloops-ai/agentic-ai-engineering) и полностью пропустите локальную настройку.

---

### 🎓 [01 - Основы](01-foundations/README.md) ![new](https://img.shields.io/badge/new-brightgreen)

Ваши первые шаги — от одного вызова API до полностью автономного цикла агента. Создайте всё с нуля, чтобы понять, что на самом деле происходит под капотом.

1. **[Простой вызов LLM](01-foundations/01-simple-llm-call/)** — Первый вызов API с отслеживанием токенов
2. **[Промпт-инжиниринг](01-foundations/02-prompt-engineering/)** — Управление поведением модели
3. **[Чат](01-foundations/03-chat/)** — Интерактивный чат с историей сообщений
4. **[Использование инструментов](01-foundations/04-tool-use/)** — Включение вызова функций
5. **[Цикл агента](01-foundations/05-agent-loop/)** — Автономные агенты, использующие инструменты
6. **[Навигатор по кодовой базе](01-foundations/06-codebase-navigator/)** ![🏆 capstone](https://img.shields.io/badge/🏆_capstone-blue) — Расширенная LLM с RAG, инструментами и памятью

### 🧩 [02 - Паттерны эффективных агентов](02-effective-agents/README.md) ![new](https://img.shields.io/badge/new-brightgreen)

Архитектурные паттерны, которые отличают игрушечные демо от настоящих агентов. На основе статьи Anthropic «[Building Effective Agents](https://www.anthropic.com/engineering/building-effective-agents)» — узнайте, когда использовать цепочки, маршрутизацию, распараллеливание или делегирование.

1. **[Цепочки промптов](02-effective-agents/01-prompt-chaining/)** — Последовательные многошаговые конвейеры
2. **[Маршрутизация](02-effective-agents/02-routing/)** — Классификация ввода и передача специализированным обработчикам
3. **[Распараллеливание](02-effective-agents/03-parallelization/)** — Fan-out/fan-in, параллельные вызовы инструментов
4. **[Оркестратор-исполнители](02-effective-agents/04-orchestrator-workers/)** — Динамическая декомпозиция задач
5. **[Оценщик-оптимизатор](02-effective-agents/05-evaluator-optimizer/)** — Самокритика и итеративное улучшение
6. **[Человек в контуре](02-effective-agents/06-human-in-the-loop/)** — Шлюзы одобрения, эскалация, обратная связь
7. **[Автор контента](02-effective-agents/07-content-writer/)** ![🏆 capstone](https://img.shields.io/badge/🏆_capstone-blue) — Полноценный агент, объединяющий все паттерны агентных рабочих процессов

### 🧬 [03 - Продвинутые техники](03-advanced-techniques/README.md) ![new](https://img.shields.io/badge/new-brightgreen)

Практические инженерные задачи, с которыми вы столкнётесь, как только агенты выйдут из стадии прототипа. Контекст, стоимость, память, мультимодальность, безопасность — решаются шаг за шагом.

1. **[Структурированный вывод](03-advanced-techniques/01-structured-output/)** — Режим JSON, схемы, ограниченная генерация
2. **[Потоковая передача](03-advanced-techniques/02-streaming/)** — SSE, потоковый вывод по токенам, потоковые вызовы инструментов
3. **[Контекст-инжиниринг](03-advanced-techniques/03-context-engineering/)** — Стратегии окна, суммаризация, контекст инструментов
4. **[Оптимизация стоимости](03-advanced-techniques/04-cost-optimization/)** — Кэширование промптов, маршрутизация моделей
5. **[Память](03-advanced-techniques/05-memory/)** — Краткосрочная, долгосрочная, инспекция памяти
6. **[Техники RAG](03-advanced-techniques/06-rag-techniques/)** — Гибридный поиск, агентный поиск
7. **[Мультимодальность](03-advanced-techniques/07-multimodal/)** — Зрение, генерация изображений, аудио
8. **[Защитные барьеры (Guardrails)](03-advanced-techniques/08-guardrails/)** — Фильтрация ввода/вывода, паттерны безопасности

### 🧪 [04 - Тестирование и оценка](04-testing-evaluation/README.md) ![new](https://img.shields.io/badge/new-brightgreen)

Агенты недетерминированы — их тестирование требует иного подхода. Измеряйте качество, выявляйте регрессии и обретайте уверенность перед выпуском.

1. **[Модульное тестирование агентов](04-testing-evaluation/01-unit-testing-agents/)** — Мокирование LLM, детерминированные тесты
2. **[Оценки (Evals)](04-testing-evaluation/02-evals/)** — Точность, качество, регрессионные бенчмарки
3. **[Трассировка и отладка](04-testing-evaluation/03-tracing-debugging/)** — Наблюдаемость во время разработки
4. **[Red Teaming и безопасность](04-testing-evaluation/04-red-teaming-safety/)** — Состязательное тестирование, защитные барьеры
5. **[Бенчмаркинг](04-testing-evaluation/05-benchmarking/)** — Прямое сравнение моделей, промптов и архитектур
6. **[Фреймворки оценки](04-testing-evaluation/06-eval-frameworks/)** — Интеграция Promptfoo, Braintrust, Langfuse
7. **[Eval Harness](04-testing-evaluation/07-eval-harness/)** ![🏆 capstone](https://img.shields.io/badge/🏆_capstone-blue) — Полный конвейер оценки, объединяющий все техники

### 🔁 [05 - Инженерия цикла](05-loop-engineering/README.md) ![coming soon](https://img.shields.io/badge/coming%20soon-orange)

Возьмите базовый цикл агента и укротите его. Навыки, хуки, песочница, MCP, субагенты и сжатие контекста — по одной поверхности управления за раз — превращают наивный цикл в настоящего расширяемого агента.

1. **[Навыки (Skills)](05-loop-engineering/01-skills/)** — Agent Skills в файловой системе, постепенное раскрытие
2. **[Хуки и жизненный цикл](05-loop-engineering/02-hooks-lifecycle/)** — Перехват событий до/после вызова инструментов и остановки
3. **[Песочница (Sandboxing)](05-loop-engineering/03-sandboxing/)** — Изоляция запускаемого агентом кода с ограничениями ресурсов
4. **[Интеграция MCP](05-loop-engineering/04-mcp/)** — Поиск инструментов на серверах MCP, публикация собственных
5. **[Субагенты и делегирование](05-loop-engineering/05-subagents/)** — Запуск дочерних циклов с изолированным контекстом
6. **[Сжатие контекста](05-loop-engineering/06-context-compaction/)** — Сжатие истории в длительных циклах
7. **[Расширяемый агент](05-loop-engineering/07-extensible-agent/)** ![🏆 capstone](https://img.shields.io/badge/🏆_capstone-blue) — Комбинация хуков + песочницы + MCP + субагентов + сжатия

### 🏗️ [06 - Фреймворки](06-frameworks/README.md) ![coming soon](https://img.shields.io/badge/coming%20soon-orange)

Один агент, десять реализаций. Постройте одну и ту же систему на каждом фреймворке и сравните компромиссы своими руками.

1. **[Без фреймворка](06-frameworks/01-no-framework/)** — Базовая линия на чистом SDK
2. **[Pi](06-frameworks/02-pi/)** - Минимальная оснастка агента
3. **[LangGraph](06-frameworks/03-langgraph/)** — Оркестрация на основе графов
4. **[Pydantic AI](06-frameworks/04-pydantic-ai/)** — Типобезопасные агенты
5. **[Google ADK](06-frameworks/05-google-adk/)** — Agent Development Kit от Google
6. **[AWS Strands](06-frameworks/06-aws-strands/)** — SDK агентов от AWS
7. **[CrewAI](06-frameworks/07-crewai/)** — Ролевое мультиагентное взаимодействие
8. **[AutoGen](06-frameworks/08-autogen/)** — Мультиагентные диалоги
9. **[LlamaIndex](06-frameworks/09-llamaindex/)** — Агенты, ориентированные на данные
10. **[Semantic Kernel](06-frameworks/10-semantic-kernel/)** — ИИ-оркестрация от Microsoft

### 🏭 [07 - Продакшен](07-production/README.md) ![coming soon](https://img.shields.io/badge/coming%20soon-orange)

Разрыв между «работает на моём ноутбуке» и «надёжно работает в масштабе». Принципы, развёртывание, мониторинг, контроль затрат и безопасность.

1. **[12-Factor Agents](07-production/01-twelve-factor-agents/)** — Принципы для агентов продакшен-уровня
2. **[Стратегии развёртывания](07-production/02-deployment-strategies/)** — Контейнеры, serverless, масштабирование
3. **[Мониторинг и наблюдаемость](07-production/03-monitoring-observability/)** — Метрики, логирование, трассировка в продакшене
4. **[Оптимизация стоимости](07-production/04-cost-optimization/)** — Бюджеты токенов, кэширование, маршрутизация моделей
5. **[Безопасность и защитные барьеры](07-production/05-security-guardrails/)** — Аутентификация, песочница, защита от инъекций
6. **[Обработка ошибок и отказоустойчивость](07-production/06-error-handling-resilience/)** — Повторные попытки, резервные варианты, плавная деградация


## 🗂️ Структура руководств

Руководства организованы в **модули** (`01-foundations`, `02-effective-agents`), которые развиваются от основ к продвинутым концепциям. Каждый модуль содержит пронумерованные **руководства**, опирающиеся на предыдущие уроки. Внутри папки каждого руководства вы найдёте:

- **Скрипты Python** ![Python](https://img.shields.io/badge/Python-3.11+-3776AB?logo=python&logoColor=white) - Самодостаточные, запускаемые примеры, демонстрирующие ключевые концепции
- **README.md** - Подробные объяснения, разборы кода и учебные цели

Вы можете изучать отдельные скрипты независимо или пройти весь путь обучения от начала до конца. Каждый модуль завершается проектом ![🏆 capstone](https://img.shields.io/badge/🏆_capstone-blue), объединяющим все концепции модуля в единого агента продакшен-уровня.

## 📚 Сопутствующее чтение

Руководства учат вас создавать. Наш [Substack](https://agenticloopsai.substack.com) сначала даёт ментальную модель — фундаментальное введение в то, как на самом деле работают агенты, за которым следует разбор реальных продакшен-агентов, которыми вы пользуетесь каждый день. **Прочитайте статью. Откройте руководство. Воссоздайте паттерн.**

[**How Agents Work: The Patterns Behind the Magic**](https://agenticloopsai.substack.com/p/how-agents-work-the-patterns-behind) - базовый агентный цикл с первых принципов. Четыре уровня паттернов (one-shot → один инструмент → ReAct → планирование), роль системного промпта как проектирования поведения и Ralph Mode как внешний цикл. Если перед открытием репозитория вы прочитаете только одну статью, прочитайте эту. Сочетается с → `01-foundations`.

## 💜 Поддержите нас

Если этот проект оказался вам полезен, рассмотрите возможность поддержать нас:

[![Sponsor](https://img.shields.io/badge/Sponsor-Support_Us-ea4aaa?logo=githubsponsors&logoColor=white)](https://github.com/sponsors/agenticloops-ai)
## 💬 FAQ

**Модуль не найден?** Выполните `uv sync` в каталоге урока.

**Ошибки API или сбои аутентификации?** Вам понадобятся API-ключи от [Anthropic](https://console.anthropic.com/), [OpenAI](https://platform.openai.com/) или обоих, в зависимости от запускаемых примеров. Подробности см. в [SETUP.md](SETUP.md).


## ⚖️ Лицензия

Этот проект распространяется под лицензией MIT — подробности см. в файле [LICENSE](LICENSE).
