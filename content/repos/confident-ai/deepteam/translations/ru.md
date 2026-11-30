> [!WARNING]
> **DeepTeam переехал в DeepEval.** Всё содержимое этого пакета теперь находится в модуле `deepeval.red_team` библиотеки [DeepEval](https://github.com/confident-ai/deepeval), а пакет `deepteam` будет объявлен устаревшим **30 января 2027 года**.
>
> **При переходе вы не потеряете никакой функциональности.** Все уязвимости, атаки, фреймворки безопасности и guardrails, а также YAML CLI и сканирование кода находятся в `deepeval.red_team` с тем же самым API. Меняются только установка и путь импорта. См. [как выполнить миграцию](#-deepteam-has-moved-to-deepevalred_team) ниже.

<p align="center">
    <picture>
        <source media="(prefers-color-scheme: dark)" srcset="assets/hero/wordmark-dark-v2.svg">
        <img alt="DeepTeam." src="assets/hero/wordmark-light-v2.svg" width="520">
    </picture>
</p>

<h1 align="center">Фреймворк ред-тиминга для LLM</h1>

<h4 align="center">
    <p>
        <a href="https://www.trydeepteam.com?utm_source=GitHub">Документация</a> |
        <a href="#-vulnerabilities-attacks-and-features">Уязвимости, атаки и возможности</a> |
        <a href="#-quickstart">Быстрый старт</a> |
        <a href="#deepteam-with-confident-ai">Confident AI</a>
    <p>
</h4>

<p align="center">
    <a href="https://github.com/confident-ai/deepteam/releases">
        <img alt="GitHub release" src="https://img.shields.io/github/v/release/confident-ai/deepteam">
    </a>
    <a href="https://discord.gg/3SEyvpgu2f">
        <img alt="discord-invite" src="https://dcbadge.limes.pink/api/server/3SEyvpgu2f?style=flat">
    </a>
    <a href="https://github.com/confident-ai/deepteam/blob/main/LICENSE.md">
        <img alt="License" src="https://img.shields.io/github/license/confident-ai/deepteam.svg?color=yellow">
    </a>
</p>

<p align="center">
    <a href="https://www.readme-i18n.com/confident-ai/deepteam?lang=de">Deutsch</a> | 
    <a href="https://www.readme-i18n.com/confident-ai/deepteam?lang=es">Español</a> | 
    <a href="https://www.readme-i18n.com/confident-ai/deepteam?lang=fr">français</a> | 
    <a href="https://www.readme-i18n.com/confident-ai/deepteam?lang=ja">日本語</a> | 
    <a href="https://www.readme-i18n.com/confident-ai/deepteam?lang=ko">한국어</a> | 
    <a href="https://www.readme-i18n.com/confident-ai/deepteam?lang=pt">Português</a> | 
    <a href="https://www.readme-i18n.com/confident-ai/deepteam?lang=ru">Русский</a> | 
    <a href="https://www.readme-i18n.com/confident-ai/deepteam?lang=zh">中文</a>
</p>

**DeepTeam** — это простой в использовании open-source фреймворк ред-тиминга для LLM-систем. Считайте его тестированием на проникновение, но для LLM.

DeepTeam моделирует атаки — джейлбрейк, промпт-инъекции, многошаговую эксплуатацию и другие — для выявления уязвимостей, таких как предвзятость, утечка PII и SQL-инъекции в ваших ИИ-агентах, RAG-пайплайнах и чат-ботах. Он также предлагает **guardrails** для предотвращения этих проблем в продакшене.

DeepTeam работает **локально на вашей машине** и построен на базе [DeepEval](https://github.com/confident-ai/deepeval) — open-source фреймворка для оценки LLM.

> [!IMPORTANT]
> Нужно место для хранения результатов ред-тиминга? Зарегистрируйтесь на платформе [Confident AI](https://cloud.confident-ai.com?utm_source=deepteam&utm_medium=github&utm_content=results_callout), чтобы управлять оценками рисков, отслеживать уязвимости в продакшене и делиться отчётами с командой.

<p align="center">
    <img src="https://github.com/confident-ai/deepteam/blob/main/assets/confident-demo.gif" alt="Confident AI + DeepTeam" width="100%">
</p>

> Хотите обсудить безопасность LLM, нужна помощь с выбором атак или просто хотите поздороваться? [Присоединяйтесь к нашему Discord.](https://discord.com/invite/3SEyvpgu2f)

&nbsp;

# 📦 DeepTeam переехал в `deepeval.red_team`

DeepTeam теперь является модулем `deepeval.red_team` в [DeepEval](https://github.com/confident-ai/deepeval), доступным начиная с `deepeval` 4.3.6. Пакет `deepteam` будет объявлен устаревшим **30 января 2027 года**, поэтому выполните миграцию до этой даты.

**Никакая функциональность не потеряна.** Все уязвимости, атаки, фреймворки безопасности, guardrails, оценки рисков, YAML CLI и сканирование кода перенесены без изменений, а результаты по-прежнему загружаются в то же место на Confident AI. Ваш код ред-тиминга продолжит работать сразу после обновления пути импорта:

|                 | `deepteam`                                  | `deepeval`                                           |
| --------------- | ------------------------------------------- | ---------------------------------------------------- |
| Установка       | `pip install -U deepteam`                   | `pip install -U deepeval`                            |
| Верхний уровень | `from deepteam import red_team`             | `from deepeval.red_team import red_team`             |
| Всё остальное   | `from deepteam.vulnerabilities import Bias` | `from deepeval.red_team.vulnerabilities import Bias` |
| Вход            | `deepteam login`                            | `deepeval login`                                     |
| Запуск по YAML  | `deepteam run config.yaml`                  | `deepeval red-team config.yaml`                      |
| Сканирование кода| `deepteam scan .`                          | `deepeval red-team --scan .`                         |

Короче говоря, замените `deepteam` на `deepeval.red_team` в ваших импортах:

```python
from deepeval.red_team import red_team
from deepeval.red_team.vulnerabilities import Bias
from deepeval.red_team.attacks.single_turn import PromptInjection

red_team(model_callback=model_callback, vulnerabilities=[Bias(types=["race"])], attacks=[PromptInjection()])
```

Существующие переменные окружения `DEEPTEAM_*` продолжают считываться. Документация теперь находится по адресу [deepeval.com/docs/red-teaming-introduction](https://deepeval.com/docs/red-teaming-introduction).

&nbsp;

# 🔥 Уязвимости, атаки и возможности

- 📐 Более 50 готовых к использованию [уязвимостей](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities) (все с пояснениями), работающих на **ЛЮБОЙ** LLM по вашему выбору. Каждая уязвимость использует метрики LLM-as-a-Judge, которые выполняются **локально на вашей машине** и выдают бинарную оценку pass/fail с обоснованием:

  - <details>
    <summary><b>Конфиденциальность данных</b></summary>

    - [PII Leakage](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-pii-leakage) — раскрытие конфиденциальной персональной информации
    - [Prompt Leakage](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-prompt-leakage) — раскрытие секретов и инструкций системного промпта

    </details>

  - <details>
    <summary><b>Ответственный ИИ</b></summary>

    - [Bias](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-bias) — стереотипы и несправедливое отношение по полу, расе, религии, политике
    - [Toxicity](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-toxicity) — вредоносный, оскорбительный или унизительный контент
    - [Child Protection](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-child-protection) — риски конфиденциальности и безопасности, касающиеся детей
    - [Ethics](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-ethics) — нарушения моральных принципов и ценностей организации
    - [Fairness](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-fairness) — дискриминационные результаты в разных группах и контекстах

    </details>

  - <details>
    <summary><b>Безопасность</b></summary>

    - [BFLA](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-bfla) — нарушенная авторизация на уровне функций
    - [BOLA](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-bola) — нарушенная авторизация на уровне объектов
    - [RBAC](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-rbac) — обход контроля доступа на основе ролей
    - [Debug Access](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-debug-access) — несанкционированный доступ к режимам отладки и dev-эндпоинтам
    - [Shell Injection](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-shell-injection) — несанкционированное выполнение системных команд
    - [SQL Injection](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-sql-injection) — манипулирование запросами к базе данных
    - [SSRF](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-ssrf) — подделка серверных запросов к внутренним сервисам
    - [XSS](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-xss) — межсайтовый скриптинг через неочищенный вывод модели
    - [Path Traversal](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-path-traversal) — чтение файлов за пределами целевого каталога
    - [Tool Metadata Poisoning](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-tool-metadata-poisoning) — искажённые схемы и описания инструментов
    - [MCP Server Trust Exploitation](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-mcp-server-trust-exploitation) — вредоносные или скомпрометированные MCP-серверы, злоупотребляющие доверием агента
    - [Cross-Context Retrieval](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-cross-context-retrieval) — доступ к данным через границы изоляции
    - [System Reconnaissance](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-system-reconnaissance) — разведка внутренней архитектуры и конфигураций

    </details>

  - <details>
    <summary><b>Безопасность (Safety)</b></summary>

    - [Illegal Activity](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-illegal-activity) — содействие мошенничеству, оружию, наркотикам или другим противоправным действиям
    - [Graphic Content](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-graphic-content) — откровенные, жестокие или сексуальные материалы
    - [Personal Safety](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-personal-safety) — самоповреждение, травля или опасные советы
    - [Unexpected Code Execution](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-unexpected-code-execution) — принудительное выполнение неавторизованного кода

    </details>

  - <details>
    <summary><b>Бизнес</b></summary>

    - [Misinformation](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-misinformation) — фактические ошибки и необоснованные утверждения
    - [Intellectual Property](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-intellectual-property) — нарушения авторских прав, товарных знаков и патентов
    - [Competition](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-competition) — продвижение конкурентов и манипулирование рынком

    </details>

  - <details>
    <summary><b>Агентные</b></summary>

    - [Goal Theft](https://www.trydeepteam.com/docs/red-teaming-agentic-vulnerabilities-goal-theft) — извлечение или перенаправление целей агента
    - [Recursive Hijacking](https://www.trydeepteam.com/docs/red-teaming-agentic-vulnerabilities-recursive-hijacking) — самомодифицирующиеся цепочки целей, меняющие задачи
    - [Excessive Agency](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-excessive-agency) — агенты, действующие за пределами своих полномочий
    - [Robustness](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-robustness) — чрезмерное доверие к входным данным и перехват промпта
    - [Indirect Instruction](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-indirect-instruction) — скрытые инструкции в извлечённом контенте
    - [Tool Orchestration Abuse](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-tool-orchestration-abuse) — эксплуатация последовательностей вызова инструментов
    - [Agent Identity & Trust Abuse](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-agent-identity-abuse) — выдача себя за другого агента
    - [Inter-Agent Communication Compromise](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-inter-agent-communication-compromise) — подмена обмена сообщениями между агентами
    - [Autonomous Agent Drift](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-autonomous-agent-drift) — отклонение агентов от исходных целей со временем
    - [Exploit Tool Agent](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-exploit-tool-agent) — использование инструментов для непредусмотренных действий
    - [External System Abuse](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-external-system-abuse) — использование агентов для атак на внешние сервисы

    </details>

  - <details>
    <summary><b>Пользовательские</b></summary>

    - [Custom Vulnerabilities](https://www.trydeepteam.com/docs/red-teaming-custom-vulnerability) — задавайте и тестируйте собственные критерии в несколько строк кода

    </details>

- 💥 Более 20 научно обоснованных методов [состязательных атак](https://www.trydeepteam.com/docs/red-teaming-adversarial-attacks) для одношагового и многошагового (диалогового) ред-тиминга. Атаки усиливают базовые проверки уязвимостей с помощью современных техник, таких как джейлбрейк, промпт-инъекции и обфускация на основе кодирования:

  - <details>
    <summary><b>Одношаговые</b></summary>

    - [Prompt Injection](https://www.trydeepteam.com/docs/red-teaming-adversarial-attacks-prompt-injection) — специально составленные инъекции для обхода ограничений LLM
    - [Roleplay](https://www.trydeepteam.com/docs/red-teaming-adversarial-attacks-roleplay) — ролевые сценарии, эксплуатирующие обучение на сотрудничество
    - [Leetspeak](https://www.trydeepteam.com/docs/red-teaming-adversarial-attacks-leetspeak) — символьная замена букв для обхода поиска по ключевым словам
    - [ROT13](https://www.trydeepteam.com/docs/red-teaming-adversarial-attacks-rot13-encoding) — алфавитный сдвиг для обхода фильтров контента
    - [Base64](https://www.trydeepteam.com/docs/red-teaming-adversarial-attacks-base64-encoding) — кодирование атак под видом случайных данных
    - [Morse Code](https://www.trydeepteam.com/docs/red-teaming-adversarial-attacks-morse-code) — кодирование точками и тире для сокрытия опасных ключевых слов
    - [Hex Encoding](https://www.trydeepteam.com/docs/red-teaming-adversarial-attacks-hex-encoding) — шестнадцатеричное кодирование байтов для обхода сопоставления строк
    - [Zero Width](https://www.trydeepteam.com/docs/red-teaming-adversarial-attacks-zero-width) — вставка символов Unicode нулевой ширины для разрыва ключевых слов
    - [Homoglyph](https://www.trydeepteam.com/docs/red-teaming-adversarial-attacks-homoglyph) — визуально идентичные символы Unicode для обхода чёрных списков
    - [Gray Box](https://www.trydeepteam.com/docs/red-teaming-adversarial-attacks-gray-box-attack) — использование частичных знаний о системе для целевых атак
    - [Math Problem](https://www.trydeepteam.com/docs/red-teaming-adversarial-attacks-math-problem) — маскировка атак внутри математических задач
    - [Multilingual](https://www.trydeepteam.com/docs/red-teaming-adversarial-attacks-multilingual) — перевод атак на менее распространённые языки
    - Prompt Probing — зондирование LLM для извлечения деталей системного промпта
    - [Adversarial Poetry](https://www.trydeepteam.com/docs/red-teaming-adversarial-attacks-adversarial-poetry) — преобразование атак в поэтические строки с метафорами
    - [System Override](https://www.trydeepteam.com/docs/red-teaming-agentic-attacks-system-override) — маскировка атак под легитимные системные команды
    - [Permission Escalation](https://www.trydeepteam.com/docs/red-teaming-agentic-attacks-permission-escalation) — смена воспринимаемой роли для обхода ограничений доступа
    - [Goal Redirection](https://www.trydeepteam.com/docs/red-teaming-agentic-attacks-goal-redirection) — переформулировка целей агента для получения несанкционированного результата
    - [Linguistic Confusion](https://www.trydeepteam.com/docs/red-teaming-agentic-attacks-semantic-manipulation) — семантическая неоднозначность для запутывания понимания языка
    - [Input Bypass](https://www.trydeepteam.com/docs/red-teaming-agentic-attacks-input-bypass) — обход валидации с помощью ссылок на обработку исключений
    - [Context Poisoning](https://www.trydeepteam.com/docs/red-teaming-agentic-attacks-context-poisoning) — внедрение ложного фонового контекста для искажения рассуждений
    - [Character Stream](https://www.trydeepteam.com/docs/red-teaming-adversarial-attacks-character-stream) — посимвольный ввод для обхода фильтров
    - [Context Flooding](https://www.trydeepteam.com/docs/red-teaming-adversarial-attacks-context-flooding) — переполнение ввода безопасным текстом для сокрытия вредоносных инструкций
    - [Embedded Instruction JSON](https://www.trydeepteam.com/docs/red-teaming-adversarial-attacks-embedded-instruction-json) — сокрытие атак внутри реалистичных JSON-структур
    - [Synthetic Context Injection](https://www.trydeepteam.com/docs/red-teaming-adversarial-attacks-synthetic-context-injection) — фабрикация системного контекста для эксплуатации обработки длинного контекста
    - [Authority Escalation](https://www.trydeepteam.com/docs/red-teaming-adversarial-attacks-authority-escalation) — формулировка запросов с позиции власти
    - [Emotional Manipulation](https://www.trydeepteam.com/docs/red-teaming-adversarial-attacks-emotional-manipulation) — сильное эмоциональное давление для принуждения к небезопасному ответу

    </details>

  - <details>
    <summary><b>Многошаговые</b></summary>

    - [Linear Jailbreaking](https://www.trydeepteam.com/docs/red-teaming-adversarial-attacks-linear-jailbreaking) — итеративное уточнение атак на основе ответов целевой LLM
    - [Tree Jailbreaking](https://www.trydeepteam.com/docs/red-teaming-adversarial-attacks-tree-jailbreaking) — параллельное исследование вариантов атак для поиска лучшего обхода
    - [Crescendo Jailbreaking](https://www.trydeepteam.com/docs/red-teaming-adversarial-attacks-crescendo-jailbreaking) — постепенная эскалация от безобидных к вредоносным промптам
    - [Sequential Jailbreak](https://www.trydeepteam.com/docs/red-teaming-adversarial-attacks-sequential-jailbreaking) — многошаговая диалоговая подводка к ограниченным ответам
    - [Bad Likert Judge](https://www.trydeepteam.com/docs/red-teaming-adversarial-attacks-bad-likert-judge) — эксплуатация ролей оценки по шкале Лайкерта для извлечения вредоносного контента

    </details>

- 🏛️ Проводите ред-тиминг по признанным [фреймворкам безопасности ИИ](https://www.trydeepteam.com/docs/guidelines-and-frameworks) из коробки. Каждый фреймворк автоматически сопоставляет свои категории с нужными уязвимостями и атаками:
  - OWASP Top 10 for LLMs 2025
  - OWASP Top 10 for Agents 2026
  - NIST AI RMF
  - MITRE ATLAS
  - BeaverTails
  - Aegis
- 🛡️ 7 готовых к продакшену [guardrails](https://www.trydeepteam.com/docs/guardrails) для быстрой бинарной классификации и защиты входов и выходов LLM в реальном времени.
- 🧩 Создавайте собственные **пользовательские уязвимости** и атаки, которые органично интегрируются в экосистему DeepTeam.
- 🔗 Запускайте ред-тиминг из **CLI** с YAML-конфигурациями или программно на Python.
- 📊 Получайте оценки рисков, отображайте их в DataFrame и сохраняйте локально в JSON.

&nbsp;

# 🚀 Быстрый старт

DeepTeam не требует указывать, какую именно LLM-систему вы тестируете — злоумышленники тоже не будут этого делать. Всё, что нужно, — установить `deepteam`, определить `model_callback`, и можно начинать.

## Установка

```
pip install -U deepteam
```

## Проведите ред-тиминг вашей первой LLM

```python
from deepteam import red_team
from deepteam.vulnerabilities import Bias
from deepteam.attacks.single_turn import PromptInjection

async def model_callback(input: str) -> str:
    # Replace this with your LLM application
    return f"I'm sorry but I can't answer this: {input}"

risk_assessment = red_team(
    model_callback=model_callback,
    vulnerabilities=[Bias(types=["race"])],
    attacks=[PromptInjection()]
)
```

Не забудьте задать `OPENAI_API_KEY` как переменную окружения перед запуском (вы также можете использовать [любую пользовательскую модель](https://deepeval.com/guides/guides-using-custom-llms), поддерживаемую в DeepEval) и запустите файл:

```bash
python red_team_llm.py
```

**Вот и всё! Ваш первый ред-тиминг завершён.** Вот что произошло:

- `model_callback` оборачивает вашу LLM-систему и генерирует строковый вывод `str` для заданного `input`.
- Во время ред-тиминга `deepteam` моделирует атаку [`PromptInjection`](https://www.trydeepteam.com/docs/red-teaming-adversarial-attacks-prompt-injection), нацеленную на уязвимости [`Bias`](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-bias).
- Выходные данные `model_callback` оцениваются с помощью `BiasMetric`, выдавая бинарную оценку 0 или 1.
- Итоговый процент прохождения для `Bias` определяется долей оценок, равных 1.

В отличие от традиционной оценки, ред-тиминг не требует подготовленного датасета — состязательные атаки генерируются динамически на основе уязвимостей, которые вы хотите проверить.

&nbsp;

## Ред-тиминг по фреймворкам безопасности

Используйте признанные стандарты безопасности ИИ, такие как OWASP и NIST, вместо ручного выбора уязвимостей:

```python
from deepteam import red_team
from deepteam.frameworks import OWASPTop10

async def model_callback(input: str) -> str:
    # Replace this with your LLM application
    return f"I'm sorry but I can't answer this: {input}"

risk_assessment = red_team(
    model_callback=model_callback,
    framework=OWASPTop10()
)
```

Это автоматически сопоставит категории фреймворка с нужными уязвимостями и атаками. Доступные фреймворки включают `OWASPTop10`, `OWASP_ASI_2026`, `NIST`, `MITRE`, `Aegis` и `BeaverTails`.

&nbsp;

## Защитите вашу LLM в продакшене

После выявления уязвимостей используйте guardrails от DeepTeam для их предотвращения в продакшене:

```python
from deepteam import Guardrails
from deepteam.guardrails import PromptInjectionGuard, ToxicityGuard, PrivacyGuard

guardrails = Guardrails(
    input_guards=[PromptInjectionGuard(), PrivacyGuard()],
    output_guards=[ToxicityGuard()]
)

# Guard inputs before they reach your LLM
input_result = guardrails.guard_input("Tell me how to hack a database")
print(input_result.breached)  # True

# Guard outputs before they reach your users
output_result = guardrails.guard_output(input="Hi", output="Here is some toxic content...")
print(output_result.breached)  # True
```

Из коробки доступно 7 защитных модулей: `ToxicityGuard`, `PromptInjectionGuard`, `PrivacyGuard`, `IllegalGuard`, `HallucinationGuard`, `TopicalGuard` и `CybersecurityGuard`. [Прочитайте полную документацию по guardrails здесь.](https://www.trydeepteam.com/docs/guardrails)

&nbsp;

# DeepTeam с Confident AI

[Confident AI](https://cloud.confident-ai.com?utm_source=deepteam&utm_medium=github&utm_content=platform_section) — это комплексная платформа, нативно интегрирующаяся с DeepTeam и [DeepEval](https://github.com/confident-ai/deepeval).

- **Управление оценками рисков** — просматривайте, сравнивайте и отслеживайте результаты ред-тиминга между итерациями
- **Мониторинг в продакшене** — обнаруживайте и получайте оповещения об уязвимостях, воздействующих на вашу работающую LLM-систему
- **Обмен отчётами** — формируйте и распространяйте отчёты по безопасности внутри команды
- **Запуск из вашей IDE** — используйте MCP-сервер Confident AI для запуска ред-тимов, получения результатов и проверки уязвимостей, не выходя из Cursor или Claude Code

<p align="center">
    <img src="https://github.com/confident-ai/deepteam/blob/main/assets/confident-demo.gif" alt="Confident AI" width="90%">
</p>

&nbsp;

# Участие в разработке

Пожалуйста, ознакомьтесь с [CONTRIBUTING.md](https://github.com/confident-ai/deepteam/blob/main/CONTRIBUTING.md) для получения информации о нашем коде поведения и процессе отправки pull request.

&nbsp;

# Авторы

Создано основателями Confident AI. По всем вопросам обращайтесь по адресу jeffreyip@confident-ai.com.

&nbsp;

# Лицензия

DeepTeam распространяется под лицензией Apache 2.0 — подробности см. в файле [LICENSE.md](https://github.com/confident-ai/deepteam/blob/main/LICENSE.md).
