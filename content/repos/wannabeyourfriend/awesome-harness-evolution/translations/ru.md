<div align="center">
  <img src="assets/banner.jpg" alt="Awesome Harness Evolution" width="100%">
  <h1>Awesome Harness Evolution</h1>
  <p>Список чтения об агентном харнессе и исследованиях, которые его автоматизируют.</p>
  <p>
    <a href="https://awesome.re"><img src="https://awesome.re/badge.svg" alt="Awesome"></a>
    <a href="LICENSE"><img src="https://img.shields.io/badge/License-CC0-lightgrey.svg" alt="License: CC0"></a>
    <a href="https://github.com/wannabeyourfriend/awesome-harness-evolution/stargazers"><img src="https://img.shields.io/github/stars/wannabeyourfriend/awesome-harness-evolution?style=social" alt="GitHub Stars"></a>
    <a href="https://github.com/wannabeyourfriend/awesome-harness-evolution/network/members"><img src="https://img.shields.io/github/forks/wannabeyourfriend/awesome-harness-evolution?style=social" alt="GitHub Forks"></a>
    <a href="https://github.com/wannabeyourfriend/awesome-harness-evolution/commits/main"><img src="https://img.shields.io/github/last-commit/wannabeyourfriend/awesome-harness-evolution" alt="Last Commit"></a>
  </p>
  <p>
    <a href="https://zdoc.app/de/wannabeyourfriend/awesome-harness-evolution">Deutsch</a> |
    <a href="https://zdoc.app/en/wannabeyourfriend/awesome-harness-evolution">English</a> |
    <a href="https://zdoc.app/es/wannabeyourfriend/awesome-harness-evolution">Español</a> |
    <a href="https://zdoc.app/fr/wannabeyourfriend/awesome-harness-evolution">Français</a> |
    <a href="https://zdoc.app/ja/wannabeyourfriend/awesome-harness-evolution">日本語</a> |
    <a href="https://zdoc.app/ko/wannabeyourfriend/awesome-harness-evolution">한국어</a> |
    <a href="https://zdoc.app/pt/wannabeyourfriend/awesome-harness-evolution">Português</a> |
    <a href="https://zdoc.app/ru/wannabeyourfriend/awesome-harness-evolution">Русский</a> |
    <a href="https://zdoc.app/zh/wannabeyourfriend/awesome-harness-evolution">中文</a>
  </p>
</div>

**Агентный харнесс** — это среда исполнения (скаффолд) вокруг языковой модели: сборка промптов, интерфейсы инструментов, управление контекстом, цикл управления, оркестрация субагентов, память и разбор вывода. При фиксированной модели он часто является более сильным рычагом влияния на сквозную производительность агента; в разделе [Харнесс как переменная](#the-harness-as-a-variable) собраны бенчмарки, которые фиксируют модель и варьируют харнесс. До 2025 года он проектировался почти исключительно вручную.

---

## Хронология исследований

<p align="center">
  <a href="assets/research-timeline.svg"><img src="assets/research-timeline.png" alt="Избранные исследования по эволюции харнесса с 2022 по сентябрь 2026 года, сгруппированные по периоду первой подачи и направлению исследований" width="100%"></a>
</p>

<p align="center"><em>Хронология исследований эволюции харнесса: основы, обучение и оценка сверху; методы эволюции харнесса снизу.</em></p>

<details>
<summary>Логотипы организаций и примечания к источникам</summary>

[Источники аффилиаций статей](assets/timeline-affiliations.json) · [Источники логотипов](assets/institutions.json). Логотипы остаются собственностью их соответствующих владельцев.

</details>

---

## Содержание

- [🗺️ Хронология исследований](#research-timeline)
- [🏛️ Основы](#foundations)
  - [♾️ Самореферентная линия](#self-referential-lineage)
- [🧬 Эволюция харнесса](#harness-evolution)
  - [🔍 Предварительный поиск и оптимизация (Ahead-of-Time)](#ahead-of-time-search--optimization)
  - [🔄 Эволюция во время тестирования и онлайн-эволюция](#test-time--online-evolution)
  - [🌀 Мета-харнесс и рекурсивная эволюция](#meta-harness--recursive-evolution)
  - [🛠️ Восстановление, диагностика и атрибуция](#repair-diagnosis--attribution)
- [🔗 Коэволюция модели и харнесса](#modelharness-co-evolution)
- [🎓 Обучение моделей для инженерии харнесса](#training-models-for-harness-engineering)
  - [✏️ Политики редактирования харнесса](#harness-editing-policies)
  - [🛠️ Нативная для харнесса RL-инфраструктура](#harness-native-rl-infrastructure)
  - [⚖️ Совместная оптимизация харнесса и весов](#joint-harnessweight-optimization)
  - [🧭 Обучаемая оркестрация и топология](#learned-orchestration--topology)
  - [🏗️ Автоматизированное проектирование агентов и переписывание скаффолдов](#automated-agent-design--scaffold-rewriting)
- [🧩 Примитивы харнесса](#harness-primitives)
  - [🔄 Цикл агента и управление](#agent-loop--control)
  - [📦 Доставка и компактификация контекста](#context-delivery--compaction)
  - [🧠 Память и состояние](#memory--state)
  - [🔧 Интерфейсы инструментов](#tool-interfaces)
  - [🔌 Навыки (Skills)](#skills)
  - [⚙️ Оркестрация и субагенты](#orchestration--sub-agents)
- [📐 Архитектура и эмпирические исследования](#architecture--empirical-studies)
- [📊 Бенчмарки и оценка](#benchmarks--evaluation)
  - [🔬 Харнесс как переменная](#the-harness-as-a-variable)
  - [🛠️ Способность к инженерии харнесса](#harness-engineering-capability)
  - [🧪 Бенчмарки агентных задач](#agentic-task-benchmarks)
- [⚖️ Доказательства и критика](#evidence--critique)
- [🌍 Среды и эволюция сред](#environments--environment-evolution)
- [🏭 Реальные харнессы и инфраструктура](#real-world-harnesses--infrastructure)
- [🔭 Обзоры](#surveys)
- [✍️ Позиционные статьи и технические блоги](#position-papers--technical-blogs)
  - [📜 Основополагающие тексты](#founding-texts)
  - [🔧 Эволюция харнесса на практике](#harness-evolution-in-practice)
  - [🧱 Инженерия контекста и инструментов](#context-and-tool-engineering)
  - [📄 Позиционные статьи](#position-papers)
- [📚 Связанные списки Awesome](#related-awesome-lists)
- [🤝 Участие в проекте](#contributing)
- [📄 Лицензия](#license)

---
## Основы

Определяющие работы и истоки направления: что *такое* харнесс и программы, которые первыми начали улучшать собственный скаффолд.

1. What makes a harness a harness: necessary and sufficient conditions for an agent harness. [[Paper]](https://arxiv.org/abs/2606.10106) `arXiv 2026-06`
1. Harness Engineering: Anatomy, Architecture, and Evolution of Coding Agents — A Source-Code Study of Eleven Systems. [[Paper]](https://arxiv.org/abs/2609.00006) `arXiv 2026-09`
1. ReAct: Synergizing Reasoning and Acting in Language Models. [[Paper]](https://arxiv.org/abs/2210.03629) `arXiv 2022-10`
1. Self-Taught Optimizer (STOP): Recursively Self-Improving Code Generation. [[Paper]](https://arxiv.org/abs/2310.02304) `arXiv 2023-10`
1. Darwin Gödel Machine: Open-Ended Evolution of Self-Improving Agents. [[Paper]](https://arxiv.org/abs/2505.22954) `arXiv 2025-05`
1. Externalization in LLM Agents: A Unified Review of Memory, Skills, Protocols and Harness Engineering. [[Paper]](https://arxiv.org/abs/2604.08224) `arXiv 2026-04`
1. Code as Agent Harness. [[Paper]](https://arxiv.org/abs/2605.18747) `arXiv 2026-05`
1. Natural-Language Agent Harnesses. [[Paper]](https://arxiv.org/abs/2603.25723) `arXiv 2026-03`
1. Agents Learn Their Runtime: Interpreter Persistence as Training-Time Semantics. [[Paper]](https://arxiv.org/abs/2603.01209) `arXiv 2026-03`


<details>
<summary>Заметки к чтению — авторы, механизмы и доказательства</summary>

- **What makes a harness a harness: necessary and sufficient conditions for an agent harness** — Macedo, 2026-06. Отмечает, что термин «харнесс» стал многозначным (иногда это поставляемый продукт, иногда — оценочный скаффолд), и предлагает четыре необходимых и достаточных элемента, проверенных на Claude Code, Codex CLI, Aider, Cline, OpenHands и SWE-agent. Самый прямой тест включения из доступных.
- **Harness Engineering: Anatomy, Architecture, and Evolution of Coding Agents — A Source-Code Study of Eleven Systems** — Barbaste et al., 2026-09. Проводит обратную разработку одиннадцати промышленных агентов программирования в общую анатомию харнесса (цикл, инструменты, управление контекстом, средства безопасности, оркестрация, поверхности расширения). Лучшая доступная эмпирическая опора для понимания того, что на самом деле представляет собой *редактируемая поверхность*, с которой должен работать любой метод эволюции.
- **ReAct: Synergizing Reasoning and Acting in Language Models** — Yao et al., 2022-10. Цикл Thought/Action/Observation, который реализует почти каждый харнесс. Историческое место: этот цикл является тем фиксированным субстратом, который теперь редактирует эволюция харнесса.
- **Self-Taught Optimizer (STOP): Recursively Self-Improving Code Generation** — Zelikman et al., 2023-10. Программа-скаффолд, улучшающая собственный скаффолд. Самый ранний прямой предшественник всего направления.
- **Darwin Gödel Machine: Open-Ended Evolution of Self-Improving Agents** — Zhang et al., 2025-05. Открытая самомодификация на основе архива при замороженной модели и саморедактируемом харнессе. Самый цитируемый предок эволюции харнесса и самое чёткое утверждение о том, что самомодифицируемый артефакт — это скаффолд, а не веса.
- **Externalization in LLM Agents: A Unified Review of Memory, Skills, Protocols and Harness Engineering** — Zhou et al., 2026-04. Рассматривает прогресс агентов как движение «от весов к контексту и к харнессу», располагая инженерию харнесса рядом с памятью, навыками и протоколами в качестве осей экстернализации.
- **Code as Agent Harness** — Ning et al., 2026-05. Позиционирует код как операционный субстрат для рассуждений, действий и верификации агента, а не просто как выходной результат, организованный по схеме интерфейс → механизмы → масштабирование поверх общих кодовых артефактов. Самый ясный аргумент в пользу того, *почему* исполняемые харнессы способны эволюционировать так, как не могут чисто промптовые скаффолды.
- **Natural-Language Agent Harnesses** — Pan et al., 2026-03. Экстернализирует логику управления в виде переносимых артефактов на естественном языке, выполняемых общей средой исполнения, чтобы дизайн харнесса можно было инспектировать, версионировать и переносить вместо сокрытия в узкоспециализированном коде контроллера.
- **Agents Learn Their Runtime: Interpreter Persistence as Training-Time Semantics** — May et al., 2026-03. Контролируемый эксперимент, изолирующий персистентность состояния интерпретатора: несоответствие персистентности при развёртывании семантике времени обучения модели приводит либо к ~80% ошибок отсутствующих переменных, либо к ~3,5× накладным расходам по токенам. Доказательство того, что некоторые решения в харнессе являются выученной семантикой, которую нужно уважать, а не свободными параметрами.

</details>

### Самореферентная линия

1. Language Agents as Optimizable Graphs. [[Paper]](https://arxiv.org/abs/2402.16823) `arXiv 2024-02`
1. Gödel Agent: A Self-Referential Agent Framework for Recursive Self-Improvement. [[Paper]](https://arxiv.org/abs/2410.04444) `arXiv 2024-10`
1. SGM: A Statistical Gödel Machine for Risk-Controlled Recursive Self-Modification. [[Paper]](https://arxiv.org/abs/2510.10232) `arXiv 2025-10`
1. The Red Queen Gödel Machine: Co-Evolving Agents and Their Evaluators. [[Paper]](https://arxiv.org/abs/2606.26294) `arXiv 2026-06`
1. Mendel Gödel Machine: Recursive Self-Improving Coding Agents via Comparative Evolution. [[Paper]](https://arxiv.org/abs/2608.07645) `arXiv 2026-08`


<details>
<summary>Заметки к чтению — авторы, механизмы и доказательства</summary>

- **Language Agents as Optimizable Graphs** — Zhuge et al., 2024-02. GPTSwarm моделирует агентов как вычислительные графы и оптимизирует промпты узлов *и* связность графа — отправная точка для рассмотрения топологии как объекта поиска.
- **Gödel Agent: A Self-Referential Agent Framework for Recursive Self-Improvement** — Yin et al., 2024-10. Агенты изменяют собственную логику, направляемые лишь высокоуровневым промптингом, без заранее заданной процедуры оптимизации.
- **SGM: A Statistical Gödel Machine for Risk-Controlled Recursive Self-Modification** — Wu et al., 2025-10. Заменяет доказательства машины Гёделя доверительными тестами и глобальным бюджетом ошибок, допуская самоправки только при сертифицированном превосходстве. Формальный ответ на вопрос «когда самоправку безопасно сохранять».
- **The Red Queen Gödel Machine: Co-Evolving Agents and Their Evaluators** — Iacob et al., 2026-06. Атакует допущение о фиксированном верификаторе, от которого зависит каждый другой цикл самоулучшения, коэволюционируя оценщика вместе с агентом. Содержит прямые доказательства того, что фиксированный рецензент склонен к чрезмерному принятию.
- **Mendel Gödel Machine: Recursive Self-Improving Coding Agents via Comparative Evolution** — Liu et al., 2026-08. Добавляет многозадачную мутацию и межродословную гибридизацию к клональной самомодификации с доказательствами сходимости при аддитивном ландшафте приспособленности.

</details>

---

## Эволюция харнесса

### Предварительный поиск и оптимизация (Ahead-of-Time)

Харнесс находится до развёртывания — с помощью поиска или внешнего цикла оптимизации.

1. JIT-Agent: Scaling Harness Intelligence via Just-in-Time Harness Evolution. [[Paper]](https://arxiv.org/abs/2608.25593) `arXiv 2026-08`
1. Meta-Harness: End-to-End Optimization of Model Harnesses. [[Paper]](https://arxiv.org/abs/2603.28052) `arXiv 2026-03`
1. AutoHarness: improving LLM agents by automatically synthesizing a code harness. [[Paper]](https://arxiv.org/abs/2603.03329) `arXiv 2026-03`
1. Agentic Harness Engineering: Observability-Driven Automatic Evolution of Coding-Agent Harnesses. [[Paper]](https://arxiv.org/abs/2604.25850) `arXiv 2026-04`
1. HARBOR: Automated Harness Optimization. [[Paper]](https://arxiv.org/abs/2604.20938) `arXiv 2026-04`
1. HarnessCompass: Guiding Automatic Harness Evolution toward Generalizable and Effective Agent Harnesses. [[Paper]](https://arxiv.org/abs/2608.01918) `arXiv 2026-08`
1. StarHarness: Evolving Harnesses with Stratified Search for Enterprise Environments. [[Paper]](https://arxiv.org/abs/2608.24804) `arXiv 2026-08`
1. DarwinX: Evolving Agent Harnesses Through Natural Selection. [[Paper]](https://arxiv.org/abs/2608.07545) `arXiv 2026-08`
1. HarnessBank: Semantic Gene-Bank Search with Gated Verification for Agent-Harness Self-Evolution. [[Paper]](https://arxiv.org/abs/2607.13683) `arXiv 2026-07`
1. AutoSaddler: Automatic Harness Optimization with Durable Updates from Agent Execution Traces. [[Paper]](https://arxiv.org/abs/2608.23041) `arXiv 2026-08`
1. Ecdysis: Efficient and Effective Training of Runtime Harnesses for LLM Agents. [[Paper]](https://arxiv.org/abs/2609.11677) `arXiv 2026-09`
1. HarnessX: A Composable, Adaptive, and Evolvable Agent Harness Foundry. [[Paper]](https://arxiv.org/abs/2606.14249) `arXiv 2026-06`
1. Better Harnesses, Smaller Models: Building 90% Cheaper Agents via Automated Harness Adaptation. [[Paper]](https://arxiv.org/abs/2607.08938) `arXiv 2026-07`
1. Scaling Laws for Agent Harnesses via Effective Feedback Compute. [[Paper]](https://arxiv.org/abs/2605.29682) `arXiv 2026-05`
1. Verify Smarter, Evolve Further: Efficient Harness Evolution through Behavior-Aware Verification. [[Paper]](https://arxiv.org/abs/2608.27311) `arXiv 2026-08`
1. AutoRef: Harness Optimization for Agentic Multi-Reference Image Generation. [[Paper]](https://arxiv.org/abs/2609.35530) `arXiv 2026-09`


<details>
<summary>Заметки к чтению — авторы, механизмы и доказательства</summary>

- **JIT-Agent: Scaling Harness Intelligence via Just-in-Time Harness Evolution** — Zhang et al., 2026-08. Обучает модель харнесса синтезировать адаптивные к задаче харнессы на лету для произвольных готовых агентных LLM, формализуя харнесс как машинно-генерируемый артефакт в рамках фиксированного четырёхмодульного протокола. Сообщает о приросте на DeepSearchQA, PinchBench и OdysseyBench и харнессах, конкурирующих со зрелыми средами исполнения.
- **Meta-Harness: End-to-End Optimization of Model Harnesses** — Lee et al., 2026-03. Оптимизатор внешнего цикла над кодом, решающим, что сохранять, извлекать и предъявлять модели, мотивированный наблюдением, что существующие текстовые оптимизаторы сжимают обратную связь слишком агрессивно для этой задачи.
- **AutoHarness: improving LLM agents by automatically synthesizing a code harness** — Lou et al., 2026-03. Синтезирует код ограничений времени выполнения из схем инструментов и спецификаций задач, опираясь на конкретные данные об отказах (78% поражений Gemini-2.5-Flash в шахматном соревновании Kaggle GameArena произошли из-за недопустимых ходов). Переносит обеспечение ограничений со статической валидации схем на синтезированные кодовые ограничители.
- **Agentic Harness Engineering: Observability-Driven Automatic Evolution of Coding-Agent Harnesses** — Lin et al., 2026-04. Замкнутый цикл эволюции харнесса агентов программирования, называющий три препятствия, усложняющих автоматизацию: неоднородное пространство действий по редактируемым компонентам, траектории, слишком объёмные для атрибуции вины, и правки, эффект которых трудно изолировать. Ответом предлагается наблюдаемость (observability).
- **HARBOR: Automated Harness Optimization** — Sengupta & Wang, 2026-04. Утверждает, что проектирование харнесса (компактификация контекста, кэширование инструментов, семантическая память, повторное использование траекторий, спекулятивное предсказание инструментов) — первоклассная задача машинного обучения, поскольку харнесс доминирует в долгогоризонтных агентах по числу строк кода и операционной сложности.
- **HarnessCompass: Guiding Automatic Harness Evolution toward Generalizable and Effective Agent Harnesses** — Zhang et al., 2026-08. Выявляет два режима отказа в существующей автоматической эволюции харнесса (переобучение на задачи эволюции и опора исключительно на сигналы, извлечённые из траекторий) и добавляет направляющие механизмы для борьбы с ними.
- **StarHarness: Evolving Harnesses with Stratified Search for Enterprise Environments** — Esakkiraja et al., 2026-08. Стратифицирует поиск по базовым режимам отказов и строго разделяет наборы задач, видимые предложителю, невидимые предложителю и отложенные (held-out), при фиксированных весах модели. Самое строгое разделение train/held-out в этом направлении.
- **DarwinX: Evolving Agent Harnesses Through Natural Selection** — Zhang et al., 2026-08. Популяционный, а не однолинейный поиск харнесса с контрактом preserve-and-extend и архивом рекомбинации. Явно мотивирован разрывом между прокси-оценками внутри цикла и производительностью на отложенной выборке.
- **HarnessBank: Semantic Gene-Bank Search with Gated Verification for Agent-Harness Self-Evolution** — Luo et al., 2026-07. Рассматривает эволюцию харнесса как поиск плюс верификацию: многоразовый банк правок харнесса со шлюзовой верификацией вместо генерации свежих предложений в каждом раунде.
- **AutoSaddler: Automatic Harness Optimization with Durable Updates from Agent Execution Traces** — Park et al., 2026-08. Формулирует улучшение харнесса как офлайн-обучение на мини-батчах отказов (диагностика трасс, структурированные кодовые патчи, отбор со шлюзом валидации), чтобы обновления были долговечными, а не реактивными.
- **Ecdysis: Efficient and Effective Training of Runtime Harnesses for LLM Agents** — Yue et al., 2026-09. Использует батчевую агрегацию межэкземплярных отказов для отделения дефектов самой модели от дефектов уровня харнесса — проблемы атрибуции, с которой сталкивается каждый тренер харнесса.
- **HarnessX: A Composable, Adaptive, and Evolvable Agent Harness Foundry** — Chen et al., 2026-06. Скорее «литейный цех» (foundry), чем отдельный метод: композиция плюс адаптация плюс эволюция, нацеленные на ситуацию, когда каждая новая модель или задача всё ещё требует индивидуального скаффолда, а трассы выполнения редко дистиллируются обратно в улучшения.
- **Better Harnesses, Smaller Models: Building 90% Cheaper Agents via Automated Harness Adaptation** — Yang et al., 2026-07. Сопоставляет режимы отказов стратегиям адаптации харнесса и нацеливается на стоимость, а не на пиковую точность. Самое сильное доказательство со стороны затрат, что выбор харнесса может частично заменить масштаб модели.
- **Scaling Laws for Agent Harnesses via Effective Feedback Compute** — Zhang et al., 2026-05. Утверждает, что сырые затраты времени тестирования не способны отличить полезную обратную связь от избыточного взаимодействия, и предлагает эффективные вычисления обратной связи в качестве измеримой величины.
- **Verify Smarter, Evolve Further: Efficient Harness Evolution through Behavior-Aware Verification** — Xu et al., 2026-08. Нацелена на главное вычислительное узкое место области: стоимость верификации кандидатных правок харнесса.
- **AutoRef: Harness Optimization for Agentic Multi-Reference Image Generation** — Oshima et al., 2026-09. Вместо переобучения генераторов изображений AutoRef автоматически оптимизирует агентный харнесс вокруг них. Улучшая промптинг, разнообразное черчение, диагностику отказов, ревизию и отбор, существенно повышает качество мультиреференсной генерации при замороженных моделях.
</details>

### Эволюция во время тестирования и онлайн-эволюция

1. TTHE: Test-Time Harness Evolution. [[Paper]](https://arxiv.org/abs/2607.08124) `arXiv 2026-07`
1. Adaptive Auto-Harness: Sustained Self-Improvement for Agentic System Deployment on Open-Ended Task Streams. [[Paper]](https://arxiv.org/abs/2606.01770) `arXiv 2026-06`
1. Self-Harness: Harnesses That Improve Themselves. [[Paper]](https://arxiv.org/abs/2606.09498) `arXiv 2026-06`
1. Evolving Agents in the Dark: Retrospective Harness Optimization via Self-Preference. [[Paper]](https://arxiv.org/abs/2606.05922) `arXiv 2026-06`
1. EvolveNet: Collaborative Harness Evolution for Agent Self-Improvement. [[Paper]](https://arxiv.org/abs/2608.04968) `arXiv 2026-08`
1. Hierarchical Self-Improvement: A Framework for Task-Specific Evolvable Agent Harnesses. [[Paper]](https://arxiv.org/abs/2608.08466) `arXiv 2026-08`
1. Continual Harness: Online Adaptation for Self-Improving Foundation Agents. [[Paper]](https://arxiv.org/abs/2605.09998) `arXiv 2026-05`
1. Adapting the Interface, Not the Model: Runtime Harness Adaptation for Deterministic LLM Agents. [[Paper]](https://arxiv.org/abs/2605.22166) `arXiv 2026-05`
1. Learning to Control LLM Agent Harnesses with Offline Reinforcement Learning. [[Paper]](https://arxiv.org/abs/2607.05458) `arXiv 2026-07`
1. PILOT in the Loop: Live Self-Improvement for Long-Horizon Agents. [[Paper]](https://arxiv.org/abs/2608.26530) `arXiv 2026-08`
1. Recursive Experiential-Working Memory Evolution for Long-Horizon Agent Harnesses. [[Paper]](https://arxiv.org/abs/2608.24876) `arXiv 2026-08`
1. Harness Continual Learning: Continual Adaptation Beyond Model Parameters. [[Paper]](https://arxiv.org/abs/2608.19013) `arXiv 2026-08`
1. Living-Harness Is an Interactive-Agent Evolver. [[Paper]](https://arxiv.org/abs/2607.26598) `arXiv 2026-07`
1. EvoUndo: Recoverability-Constrained Self-Evolution for LLM Agent Harnesses. [[Paper]](https://arxiv.org/abs/2608.28363) `arXiv 2026-08`
1. DemoEvolve: Overcoming Sparse Feedback in Agentic Harness Evolution with Demonstrations. [[Paper]](https://arxiv.org/abs/2605.24539) `arXiv 2026-05`
1. DREvo: Distilling Recalibrated Historical Experience for Harness Self-Evolution. [[Paper]](https://arxiv.org/abs/2607.26722) `arXiv 2026-07`
1. HarnessEvolve: Learning from Reference Trajectories for Reliable Agent Self-Evolution. [[Paper]](https://arxiv.org/abs/2609.00829) `arXiv 2026-09`
1. RobustSGPO: Search-Space Control for Agent Harness Evolution. [[Paper]](https://arxiv.org/abs/2609.09646) `arXiv 2026-09`
1. From General Agents to RCA Experts: A Self-Evolving Harness for Root Cause Analysis. [[Paper]](https://arxiv.org/abs/2608.25661) `arXiv 2026-08`


<details>
<summary>Заметки к чтению — авторы, механизмы и доказательства</summary>

- **TTHE: Test-Time Harness Evolution** — Nie et al., 2026-07. Утверждает, что оптимизация харнесса до развёртывания с последующей заморозкой ограничивает адаптацию, и эволюционирует исполняемый харнесс во время тестирования. Одно из самых чётких изложений разделения на AOT и test-time.
- **Adaptive Auto-Harness: Sustained Self-Improvement for Agentic System Deployment on Open-Ended Task Streams** — Liu et al., 2026-06. Отмечает, что системы авто-харнесса вроде A-Evolve, GEPA и Meta-Harness оцениваются на фиксированных офлайн-бенчмарках, тогда как реальные развёртывания представляют собой открытые потоки задач с растущей историей и неоднородными требованиями.
- **Self-Harness: Harnesses That Improve Themselves** — Zhang et al., 2026-06. Запускает итеративный цикл поиск слабых мест → предложение харнесса → валидация предложения без инженера-человека и без более сильного супервизорного агента, исходя из того, что эффективный дизайн харнесса специфичен для модели и потому не масштабируется вручную.
- **Evolving Agents in the Dark: Retrospective Harness Optimization via Self-Preference** — Pan et al., 2026-06. Убирает эталонный валидационный набор, который предполагает почти каждый метод оптимизации харнесса, используя вместо него самопредпочтение по ретроспективным траекториям. Актуально везде, где нет размеченных данных для целевой задачи.
- **EvolveNet: Collaborative Harness Evolution for Agent Self-Improvement** — Nie et al., 2026-08. Оспаривает предположение, что весь опыт выполнения должен направляться в единый оптимизатор, вместо этого совместно эволюционируя сеть харнессов.
- **Hierarchical Self-Improvement: A Framework for Task-Specific Evolvable Agent Harnesses** — Zhou, 2026-08. Выдаёт каждому семейству задач собственный харнесс, горячо заменяемый через фиксированный шов инъекции и переписываемый по обратной связи среды при полностью замороженной модели.
- **Continual Harness: Online Adaptation for Self-Improving Foundation Agents** — Karten et al., 2026-05. Бесперезагрузочная онлайн-адаптация харнесса *внутри одного эпизода* для воплощённых агентов в условиях долгогоризонтной частичной наблюдаемости. Самая ясная статья про «адаптироваться во время прогона, а не между прогонами».
- **Adapting the Interface, Not the Model: Runtime Harness Adaptation for Deterministic LLM Agents** — Xu et al., 2026-05. Позиционирует адаптацию интерфейса времени выполнения как более дешёвое дополнение к обучению агентов, центрированному на модели.
- **Learning to Control LLM Agent Harnesses with Offline Reinforcement Learning** — Yi & Song, 2026-07. Формализует работу харнесса как конечно-горизонтный Harness MDP с лёгким контроллером, выбирающим структурные действия исполнения при замороженной LLM. Самая явная постановка работы харнесса в терминах теории управления.
- **PILOT in the Loop: Live Self-Improvement for Long-Horizon Agents** — Xiao et al., 2026-08. Улучшается на основе опыта во время исполнения, а не только после завершения эпизода.
- **Recursive Experiential-Working Memory Evolution for Long-Horizon Agent Harnesses** — Yu et al., 2026-08. Нацелена конкретно на компонент памяти и управления контекстом из-за растущих историй, которые затуманивают состояние задачи и сбивают вызов навыков.
- **Harness Continual Learning: Continual Adaptation Beyond Model Parameters** — Kang et al., 2026-08. Переосмысливает непрерывное обучение как происходящее в харнессе, а не в весах. Полезный концептуальный якорь для всего списка.
- **Living-Harness Is an Interactive-Agent Evolver** — Du et al., 2026-07. Решает проблему того, что отказы после эпизодов повторяются, поскольку опыт не возвращается в харнесс, делая эволюцию непрерывной, а не раундовой.
- **EvoUndo: Recoverability-Constrained Self-Evolution for LLM Agent Harnesses** — Sah et al., 2026-08. Добавляет ограничения обратимости, чтобы вредные правки харнесса можно было откатить — взгляд на тот же цикл с точки зрения безопасности.
- **DemoEvolve: Overcoming Sparse Feedback in Agentic Harness Evolution with Demonstrations** — Che et al., 2026-05. Изучает эволюцию харнесса как эффективную по выборкам быструю адаптацию и добавляет демонстрации для работы со скудной скалярной обратной связью.
- **DREvo: Distilling Recalibrated Historical Experience for Harness Self-Evolution** — Guo et al., 2026-07. Сжимает и перекалибрует исторический опыт вместо сырого воспроизведения — контраргумент к подходу по умолчанию «хранить каждую трассу в файловой системе».
- **HarnessEvolve: Learning from Reference Trajectories for Reliable Agent Self-Evolution** — Jiang et al., 2026-09. Опирает правки харнесса на эталонные траектории, борясь с ненадёжными и необоснованными правками, которыми страдают циклы самоэволюции.
- **RobustSGPO: Search-Space Control for Agent Harness Evolution** — Zhao et al., 2026-09. Ограничивает *пространство поиска* вместо политики предложений, делая область редактирования и выбор операций менее неограниченными, чем при оптимизации семантическим градиентом.
- **From General Agents to RCA Experts: A Self-Evolving Harness for Root Cause Analysis** — Huang et al., 2026-08. Производственная вертикаль: самоэволюционирующий харнесс для анализа первопричин (RCA), где общий агент специализируется за счёт эволюции харнесса, а не весов.

</details>

### Мета-харнесс и рекурсивная эволюция

Сам цикл эволюции становится объектом оптимизации.

1. The Last Harness You'll Ever Build. [[Paper]](https://arxiv.org/abs/2604.21003) `arXiv 2026-04`
1. SKIMIX: Multi-Agent Harness-Time Scaling with Skill Mixture for Dynamic Harness Engineering. [[Paper]](https://arxiv.org/abs/2607.27994) `arXiv 2026-07`
1. Harness Handbook: Making Evolving Agent Harnesses Readable,Navigable, and Editable. [[Paper]](https://arxiv.org/abs/2607.13285) `arXiv 2026-07`
1. AutoDesign: Meta-Harness Optimization for Long-Horizon Agentic Design. [[Paper]](https://arxiv.org/abs/2608.13560) `arXiv 2026-08`
1. MOSS: Self-Evolution through Source-Level Rewriting in Autonomous Agent Systems. [[Paper]](https://arxiv.org/abs/2605.22794) `arXiv 2026-05`


<details>
<summary>Заметки к чтению — авторы, механизмы и доказательства</summary>

- **The Last Harness You'll Ever Build** — Seong et al., 2026-04. Вкладывает внутренний цикл эволюции харнесса во внешний цикл мета-эволюции. Самое ясное изложение рекурсивной постановки и статья, которая наиболее прямо провоцирует критику «а это действительно накапливается?».
- **SKIMIX: Multi-Agent Harness-Time Scaling with Skill Mixture for Dynamic Harness Engineering** — Luo, 2026-07. Рассматривает инженерию харнесса как задачу масштабирования во время тестирования со смесью навыков среди нескольких редактирующих агентов.
- **Harness Handbook: Making Evolving Agent Harnesses Readable,Navigable, and Editable** — Wang et al., 2026-07. Рассматривает *читаемость* харнесса как узкое место для автоматического редактирования, дополняя подход на основе наблюдаемости.
- **AutoDesign: Meta-Harness Optimization for Long-Horizon Agentic Design** — Luo et al., 2026-08. Расширяет оптимизацию мета-харнесса за пределы программирования и QA на долгогоризонтные мультимодальные задачи проектирования.
- **MOSS: Self-Evolution through Source-Level Rewriting in Autonomous Agent Systems** — Cai et al., 2026-05. Переписывает всю агентную систему на уровне исходного кода на том основании, что развёрнутые агентные системы иначе остаются статичными и повторяющиеся сбои сохраняются, пока человек не выпустит обновление.

</details>

### Восстановление, диагностика и атрибуция

Эволюционировавшие харнессы ломаются. Прежде чем починить один из них, нужно понять, что именно сломалось.

1. From Failed Trajectories to Reliable LLM Agents: Diagnosing and Repairing Harness Flaws. [[Paper]](https://arxiv.org/abs/2606.06324) `arXiv 2026-06`
1. Harness-R1: Learning to Edit Executable Runtime Harnesses from Agent Failure Trajectories. [[Paper]](https://arxiv.org/abs/2608.02276) `arXiv 2026-08`
1. Model or Harness? An Interaction-Centric Taxonomy for Localizing Agent Failures. [[Paper]](https://arxiv.org/abs/2607.28802) `arXiv 2026-07`
1. Don't Blame the Large Language Model: How Agent Harness Evolution Shapes Coding Agent Quality. [[Paper]](https://arxiv.org/abs/2607.03691) `arXiv 2026-07`


<details>
<summary>Заметки к чтению — авторы, механизмы и доказательства</summary>

- **From Failed Trajectories to Reliable LLM Agents: Diagnosing and Repairing Harness Flaws** — Chen et al., 2026-06. Строит представление трассы с учётом харнесса, связывающее шаги выполнения с породившими их артефактами, а затем применяет локализованные операторы исправления с проверкой на регрессии. Утверждает, что существующие методы модифицируют харнесс без предварительной диагностики того, какой компонент неисправен.
- **Harness-R1: Learning to Edit Executable Runtime Harnesses from Agent Failure Trajectories** — Shao et al., 2026-08. Обусловленное отказами редактирование харнесса с учётом жизненного цикла: модель учится редактировать исполняемый харнесс по порождённым ею отказам. Самый явный пример *обучения*, а не промптинга инженера харнесса.
- **Model or Harness? An Interaction-Centric Taxonomy for Localizing Agent Failures** — Raj et al., 2026-07. Таксономия атрибуции для определения того, относится ли отказ к модели или к харнессу — диагностический слой, от которого зависит весь цикл эволюции.
- **Don't Blame the Large Language Model: How Agent Harness Evolution Shapes Coding Agent Quality** — Sghaier et al., 2026-07. Эмпирическое исследование, количественно оценивающее, какая доля дисперсии качества агентов программирования обусловлена харнессом, а не моделью. Читайте вместе с разделом критики.

</details>

---

## Коэволюция модели и харнесса

Работы, отказывающиеся фиксировать модель. Харнесс становится объектом времени обучения, потому что определяет, на каких трассах учится модель.

1. Recursive Harness Self-Improvement. [[Paper]](https://arxiv.org/abs/2607.15524) `arXiv 2026-07`
1. WHALE: A Simple Recipe for Joint Harness-Weight Optimization. [[Paper]](https://arxiv.org/abs/2609.00196) `arXiv 2026-09`
1. HarnessForge: Joint Harness and Policy Evolution for Adaptive Agent Systems. [[Paper]](https://arxiv.org/abs/2606.01779) `arXiv 2026-06`
1. HELIX: Model-Harness Co-evolution for Recursive Self-Improvement. [[Paper]](https://arxiv.org/abs/2608.13951) `arXiv 2026-08`
1. Co-Evolving Harnesses and Models: On-Policy Correction Helps Weaker Models Catch Up Where Imitation Fails. [[Paper]](https://arxiv.org/abs/2609.09134) `arXiv 2026-09`
1. SafeEvolve: Harness-Policy Co-Evolution from Agent Experience for Safety Alignment. [[Paper]](https://arxiv.org/abs/2609.02786) `arXiv 2026-09`
1. Harnesses for Inference-Time Alignment over Execution Trajectories. [[Paper]](https://arxiv.org/abs/2605.21516) `arXiv 2026-05`
1. Ornith-1.0: Self-Scaffolding LLMs for Agentic Coding. [[Blog]](https://ornith.ai/ornith_1_0.html) `Blog 2026-06`
1. Ornith-1.5: From Self-Scaffolding to Self-Improvement. [[Blog]](https://ornith.ai/ornith_1_5.html) `Blog 2026-08`


<details>
<summary>Заметки к чтению — авторы, механизмы и доказательства</summary>

- **Recursive Harness Self-Improvement** — Lee et al., 2026-07. Вводит обучение с харнессом в контуре (harness-in-the-loop): харнессы — это генерирующие данные компоненты, чьи трассы формируют будущие базовые модели, поэтому их следует оптимизировать как по качеству трасс, так и по немедленной производительности.
- **WHALE: A Simple Recipe for Joint Harness-Weight Optimization** — Kim et al., 2026-09. Совместно оптимизирует харнесс и веса модели, утверждая, что изолированная оптимизация любого из них упускает часть производительности. Имеет общих авторов с Meta-Harness и позиционируется как следующее направление.
- **HarnessForge: Joint Harness and Policy Evolution for Adaptive Agent Systems** — Chen et al., 2026-06. Совместно эволюционирует харнесс и политику, сообщая о превосходстве над базовыми линиями «только харнесс» и «только политика» и утверждая, что сама совместимость харнесса и политики имеет решающее значение.
- **HELIX: Model-Harness Co-evolution for Recursive Self-Improvement** — Fan & Huang, 2026-08. Коэволюция, явно оформленная как рекурсивное самоулучшение.
- **Co-Evolving Harnesses and Models: On-Policy Correction Helps Weaker Models Catch Up Where Imitation Fails** — Yu et al., 2026-09. Обнаруживает, что on-policy коррекция при коэволюции харнесса непропорционально сильно помогает более слабым моделям — результат в духе закона масштабирования для оси харнесса.
- **SafeEvolve: Harness-Policy Co-Evolution from Agent Experience for Safety Alignment** — Mao et al., 2026-09. Коэволюция с целью выравнивания по безопасности (safety alignment), отмечающая, что коэволюция выявляет новые риски как в модели, так и в харнессе.
- **Harnesses for Inference-Time Alignment over Execution Trajectories** — Wang et al., 2026-05. Связывает дизайн харнесса с выравниванием во время инференса по траекториям выполнения, рассматривая харнесс как механизм, удерживающий долгогоризонтное поведение выровненным.
- **Ornith-1.0: Self-Scaffolding LLMs for Agentic Coding** — Ornith Team, 2026-06. Модели с открытыми весами для агентного программирования (9B/31B dense, 35B/397B MoE), рассматривающие скаффолд как обучаемый объект, коэволюционирующий с политикой: каждый шаг RL предлагает уточнённый скаффолд с условием на задачу и ранее использованный для неё скаффолд, генерирует решение под этим скаффолдом и распространяет награду роллаута обратно на обе стадии. Обучено с помощью токенного GRPO со взвешиванием устаревания поверх асинхронных конвейерных роллаутов, причём взлом наград на уровне скаффолда сдерживается тремя слоями: неизменяемой внешней границей доверия над средой, поверхностью инструментов и изоляцией тестов; детерминированным монитором, обнуляющим нарушения границ и исключающим их из преимущества; и замороженным LLM-судьёй в роли вето поверх верификатора. Заявлено поставщиком при релизе: 397B набирает 77,5 на Terminal-Bench 2.1 и 82,4 на SWE-bench Verified.
- **Ornith-1.5: From Self-Scaffolding to Self-Improvement** — Ornith Team, 2026-08. Расширяет Ornith-1.0 за счёт генерации также и обучающих задач: каждый цикл предлагает задачу за текущим рубежом, строит специфический для задачи скаффолд и прогоняет роллауты решений, причём все три стадии оптимизируются с помощью GRPO под раздельными наградами. Награда за задачу перемножает валидность (жёсткий шлюз — невалидная задача получает ноль), пограничную сложность (гауссиан по доле успеха роллаута с целью 0,2) и новизну относительно буфера прежних задач; награда за харнесс перемножает соответствие задаче, точность награды и устойчивость ко взлому. Заявлено поставщиком: 397B набирает 86,1 на Terminal-Bench 2.1 и 56,0 на DeepSWE против 8,0 на DeepSWE у модели 1.0 того же размера.

</details>

---
## Обучение моделей для инженерии харнесса

### Политики редактирования харнесса

Пространство действий модели *и есть* модификация харнесса.

1. **Harness-R1** — Shao et al., 2026-08. Полностью приведена в разделе [Восстановление, диагностика и атрибуция](#repair-diagnosis--attribution); самый ясный случай модели, обученной редактировать исполняемые харнессы по собственным отказам.
1. EvoHarness-RL: Learning Self-Evolving Runtime Harness for Long-Horizon LLM Agents. [[Paper]](https://arxiv.org/abs/2608.05446) `arXiv 2026-08`
1. Harness-Aware Self-Evolving: Co-Evolving Model Weights, Harness, and Task Solutions. [[Paper]](https://arxiv.org/abs/2607.03935) `arXiv 2026-07`
1. ToolSelf: Unifying Task Execution and Self-Reconfiguration via Tool-Driven Emergent Adaptation. [[Paper]](https://arxiv.org/abs/2602.07883) `arXiv 2026-02`
1. SkillMaster: Toward Autonomous Skill Mastery in LLM Agents. [[Paper]](https://arxiv.org/abs/2605.08693) `arXiv 2026-05`
1. PATS: Policy-Aware Training Scaffolding for Agentic Reinforcement Learning. [[Paper]](https://arxiv.org/abs/2607.21419) `arXiv 2026-07`
1. ExecCritic: Learn to Test, Test to Improve for Coding Agents. [[Paper]](https://arxiv.org/abs/2609.09133) `arXiv 2026-09`


<details>
<summary>Заметки к чтению — авторы, механизмы и доказательства</summary>

- **EvoHarness-RL: Learning Self-Evolving Runtime Harness for Long-Horizon LLM Agents** — Ning et al., 2026-08. Две стадии: обучение с учителем на харнессах (supervised harness fine-tuning) обучает пространству действий харнесса, затем GRPO с учётом затрат учится *когда* читать, обновлять и консолидировать состояние агента. Примечательно, что работа документирует «отжиг харнесса» (harness annealing), при котором повторяющиеся паттерны харнесса впитываются обратно в веса — конкретный механизм для аргумента о коэволюции.
- **Harness-Aware Self-Evolving: Co-Evolving Model Weights, Harness, and Task Solutions** — Luo et al., 2026-07. Агентный RL, где одна модель либо решает задачу, либо редактирует компоненты харнесса в едином многошаговом пространстве действий. Самая прямая попытка сделать редактирование харнесса действием RL, а не отдельным конвейером.
- **ToolSelf: Unifying Task Execution and Self-Reconfiguration via Tool-Driven Emergent Adaptation** — Zhou et al., 2026-02. Абстрагирует изменения конфигурации времени выполнения (подцели, наборы инструментов, режимы управления контекстом) как инструмент в собственном пространстве действий политики, обучаясь с помощью SFT с отбором по отклонению, а затем RL на уровне траекторий.
- **SkillMaster: Toward Autonomous Skill Mastery in LLM Agents** — Yang et al., 2026-05. Обучает агентов создавать, уточнять и выбирать собственные навыки с раздельными оценками преимущества для решений по выполнению задач и решений по *редактированию* навыков.
- **PATS: Policy-Aware Training Scaffolding for Agentic Reinforcement Learning** — Shi et al., 2026-07. *Обучающий* скаффолд адаптируется онлайн по статистике успехов политики, намеренно оставаясь вне дифференцируемой целевой функции. Редкий случай эволюции скаффолда во время обучения, а не во время развёртывания.
- **ExecCritic: Learn to Test, Test to Improve for Coding Agents** — Tao et al., 2026-09. Обучает две роли скаффолда раздельно (агента тестирования, пишущего нативные для репозитория тесты, и агента исправления, редактирующего код) с отказоустойчивым (fail-closed) харнессом, замораживающим тесты, чтобы агент не мог ослабить собственную верификацию.

</details>

### Нативная для харнесса RL-инфраструктура

Обучение *внутри* того самого харнесса, с которым агент будет реально развёрнут, а не в специально созданной среде, не имеющей с ним ничего общего.

1. Agent Lightning v1.0: Towards Harnessed Agentic RL. [[Paper]](https://arxiv.org/abs/2608.17528) `arXiv 2026-08`
1. OpenForgeRL: Train Harness-native Agents in Any Environment. [[Paper]](https://arxiv.org/abs/2607.21557) `arXiv 2026-07`
1. LEGO-RL: Harness-Native Reinforcement Learning for Coding Agents. [[Paper]](https://arxiv.org/abs/2608.17393) `arXiv 2026-08`
1. ClawGym II: Exploring Black-Box RL on Agent Harness. [[Paper]](https://arxiv.org/abs/2608.16798) `arXiv 2026-08`


<details>
<summary>Заметки к чтению — авторы, механизмы и доказательства</summary>

- **Agent Lightning v1.0: Towards Harnessed Agentic RL** — He et al., 2026-08. Называет и формализует «harnessed agentic RL»: харнесс времени развёртывания владеет циклом взаимодействия, а до тренера доходят только пары запрос–ответ LLM.
- **OpenForgeRL: Train Harness-native Agents in Any Environment** — Yu et al., 2026-07. Сочетает любой харнесс с любой средой для RL и сообщает, что выбор харнесса сильно влияет на *обучаемость*: некоторые харнессы оказываются гораздо труднее для обучения, чем другие.
- **LEGO-RL: Harness-Native Reinforcement Learning for Coding Agents** — Du et al., 2026-08. Внутрипроцессное проксирование LLM плюс оркестрация песочницы для обучения непосредственно внутри нативных харнессов программирования.
- **ClawGym II: Exploring Black-Box RL on Agent Harness** — Song et al., 2026-08. Black-box RL поверх немодифицируемых харнессов с реконструкцией траекторий по префиксному дереву в обход того факта, что промышленные харнессы закрыты.

</details>

### Совместная оптимизация харнесса и весов

Отказ от фиксации любой из сторон.

1. **WHALE: A Simple Recipe for Joint Harness-Weight Optimization** — Kim et al., 2026-09. Полностью приведена в разделе [Коэволюция модели и харнесса](#modelharness-co-evolution).
1. SIA: Self Improving AI with Harness & Weight Updates. [[Paper]](https://arxiv.org/abs/2605.27276) `arXiv 2026-05`
1. MetaRSI / RSI2: A Meta-Recursive Self-Improving System for Recursive Self-Improving Systems Themselves. [[Paper]](https://arxiv.org/abs/2609.06396) `arXiv 2026-09`
1. In-the-Flow Agentic System Optimization for Effective Planning and Tool Use. [[Paper]](https://arxiv.org/abs/2510.05592) `arXiv 2025-10`


<details>
<summary>Заметки к чтению — авторы, механизмы и доказательства</summary>

- **SIA: Self Improving AI with Harness & Weight Updates** — Hebbar et al., 2026-05. Явно соединяет два изолированных направления: агент обратной связи переписывает скаффолд *и* выбирает, какой метод RL обновляет веса, причём объединённый цикл превосходит подход «только скаффолд». Предупреждает о связанном коэволюционном эффекте Гудхарта.
- **MetaRSI / RSI2: A Meta-Recursive Self-Improving System for Recursive Self-Improving Systems Themselves** — Tan et al., 2026-09. Планирует три типизированных оператора в одном цикле (данные, харнесс и модель) без внешнего учителя, где целевая модель выполняет каждую роль.
- **In-the-Flow Agentic System Optimization for Effective Planning and Tool Use** — Li et al., 2025-10. Обучает только планировщик в четырёхмодульной системе, транслируя единый исход уровня траектории на каждый шаг. Примечательный отрицательный результат: офлайн-SFT рухнул там, где in-the-flow RL дал улучшение.

</details>

### Обучаемая оркестрация и топология

Оркестратор оптимизируется как самостоятельный компонент.

1. AgentConductor: Topology Evolution for Multi-Agent Competition-Level Code Generation. [[Paper]](https://arxiv.org/abs/2602.17100) `arXiv 2026-02`
1. EASy: Towards Efficient LLM-Based Agentic System. [[Paper]](https://arxiv.org/abs/2608.04588) `arXiv 2026-08`
1. Youtu-Agent: Scaling Agent Productivity with Automated Generation and Hybrid Policy Optimization. [[Paper]](https://arxiv.org/abs/2512.24615) `arXiv 2025-12`
1. Sakana Fugu Technical Report. [[Paper]](https://arxiv.org/abs/2606.21228) `arXiv 2026-06`
1. Kernel-Smith: A Unified Recipe for Evolutionary Kernel Optimization. [[Paper]](https://arxiv.org/abs/2603.28342) `arXiv 2026-03`
1. EVOM: Agentic Meta-Evolution of Actor-Critic Architectures for Reinforcement Learning. [[Paper]](https://arxiv.org/abs/2606.26327) `arXiv 2026-06`


<details>
<summary>Заметки к чтению — авторы, механизмы и доказательства</summary>

- **AgentConductor: Topology Evolution for Multi-Agent Competition-Level Code Generation** — Wang et al., 2026-02. Оптимизированный с помощью RL оркестратор выдаёт адаптированные к задаче слоистые DAG-топологии вместо запуска фиксированного скаффолда.
- **EASy: Towards Efficient LLM-Based Agentic System** — Liu et al., 2026-08. Обученный с помощью RL оркестратор, совместно оптимизирующий успех *и* стоимость, осведомлённый о профиле возможностей и стоимости каждого исполнителя.
- **Youtu-Agent: Scaling Agent Productivity with Automated Generation and Hybrid Policy Optimization** — Shi et al., 2025-12. Режим мета-агента автоматически создаёт код инструментов, промпты и конфигурации; гибридный цикл сочетает непараметрический опыт с RL-модулем.
- **Sakana Fugu Technical Report** — Tang et al., 2026-06. Модели-оркестраторы, динамически проектирующие агентные скаффолды поверх команды LLM от разных провайдеров.
- **Kernel-Smith: A Unified Recipe for Evolutionary Kernel Optimization** — Du et al., 2026-03. Сочетает эволюционного агента с постобучением, преобразующим длинные траектории эволюции в пошаговое обучение с учителем: обучение на *процессе поиска*, а не просто его запуск. Переносимый рецепт для эволюции харнесса.
- **EVOM: Agentic Meta-Evolution of Actor-Critic Architectures for Reinforcement Learning** — Zhang et al., 2026-06. Двухуровневая схема: внутренний цикл обучает веса с низкой точностью, тогда как внешний агент проектирования на базе LLM мутирует исполняемые программы архитектур.

</details>

### Автоматизированное проектирование агентов и переписывание скаффолдов

Родословная, из которой выросла эволюция харнесса.

1. TodoEvolve: Learning to Architect Agent Planning Systems. [[Paper]](https://arxiv.org/abs/2602.07839) `arXiv 2026-02`
1. Live-SWE-agent: Can Software Engineering Agents Self-Evolve on the Fly? [[Paper]](https://arxiv.org/abs/2511.13646) `arXiv 2025-11`
1. EvoX: Meta-Evolution for Automated Discovery. [[Paper]](https://arxiv.org/abs/2602.23413) `arXiv 2026-02`
1. MetaSkill-Evolve: Recursive Self-Improvement of LLM Agents via Two-Timescale Meta-Skill Evolution. [[Paper]](https://arxiv.org/abs/2607.05297) `arXiv 2026-07`
1. SkillSmith: Co-Evolving Skills and Tools for Self-Improving Agent Systems. [[Paper]](https://arxiv.org/abs/2606.01314) `arXiv 2026-06`
1. Automated Design of Agentic Systems. [[Paper]](https://arxiv.org/abs/2408.08435) `arXiv 2024-08`
1. AFlow: Automating Agentic Workflow Generation. [[Paper]](https://arxiv.org/abs/2410.10762) `arXiv 2024-10`
1. AgentSquare: Automatic LLM Agent Search in Modular Design Space. [[Paper]](https://arxiv.org/abs/2410.06153) `arXiv 2024-10`
1. EvoAgent: Towards Automatic Multi-Agent Generation via Evolutionary Algorithms. [[Paper]](https://arxiv.org/abs/2406.14228) `arXiv 2024-06`
1. Multi-agent Architecture Search via Agentic Supernet. [[Paper]](https://arxiv.org/abs/2502.04180) `arXiv 2025-02`
1. AgentBreeder: Mitigating the AI Safety Risks of Multi-Agent Scaffolds via Self-Improvement. [[Paper]](https://arxiv.org/abs/2502.00757) `arXiv 2025-02`
1. AgentSwift: Efficient LLM Agent Design via Value-guided Hierarchical Search. [[Paper]](https://arxiv.org/abs/2506.06017) `arXiv 2025-06`
1. EvoAgentX: An Automated Framework for Evolving Agentic Workflows. [[Paper]](https://arxiv.org/abs/2507.03616) `arXiv 2025-07`
1. TextGrad: Automatic "Differentiation" via Text. [[Paper]](https://arxiv.org/abs/2406.07496) `arXiv 2024-06`
1. DSPy: Compiling Declarative Language Model Calls into Self-Improving Pipelines. [[Paper]](https://arxiv.org/abs/2310.03714) `arXiv 2023-10`


<details>
<summary>Заметки к чтению — авторы, механизмы и доказательства</summary>

- **TodoEvolve: Learning to Architect Agent Planning Systems** — Liu et al., 2026-02. Парадигма мета-планирования, синтезирующая и пересматривающая структуры планирования вместо опоры на фиксированные ручные схемы.
- **Live-SWE-agent: Can Software Engineering Agents Self-Evolve on the Fly?** — Xia et al., 2025-11. Стартует с минимального чисто bash-скаффолда и переписывает собственную реализацию скаффолда во время выполнения.
- **EvoX: Meta-Evolution for Automated Discovery** — Liu et al., 2026-02. Оптимизирует собственный процесс эволюции, совместно эволюционируя кандидатные решения *и* порождающие их стратегии поиска.
- **MetaSkill-Evolve: Recursive Self-Improvement of LLM Agents via Two-Timescale Meta-Skill Evolution** — Wang et al., 2026-07. Каждая ветвь несёт навык задачи плюс мета-навык; навыки задач эволюционируют быстро, а мета-навыки медленно поверх единого замороженного бэкбона.
- **SkillSmith: Co-Evolving Skills and Tools for Self-Improving Agent Systems** — Wei et al., 2026-06. Разрывает допущение о фиксированном слое инструментов, совместно модифицируя навыки *и* инструменты в рамках экологической модели полезности.
- **Automated Design of Agentic Systems** — Hu et al., 2024-08. Отправная точка: мета-агент, который программирует новые агентные системы в коде и итерирует. Эволюция харнесса — это та же идея, специализированная для скаффолда времени выполнения.
- **AFlow: Automating Agentic Workflow Generation** — Zhang et al., 2024-10. Ищет в пространстве рабочих процессов с помощью поиска по дереву Монте-Карло над агентными рабочими процессами, представленными в виде кода.
- **AgentSquare: Automatic LLM Agent Search in Modular Design Space** — Shang et al., 2024-10. Задаёт модульное пространство проектирования агентов и ведёт в нём поиск, явно выходя за пределы разовых агентов ручной разработки.
- **EvoAgent: Towards Automatic Multi-Agent Generation via Evolutionary Algorithms** — Yuan et al., 2024-06. Расширяет одиночного агента до мультиагентной системы посредством эволюционного поиска по популяции агентов.
- **Multi-agent Architecture Search via Agentic Supernet** — Zhang et al., 2025-02. Заменяет универсальные мультиагентные конвейеры распределением по архитектурам, семплируемым под каждый запрос.
- **AgentBreeder: Mitigating the AI Safety Risks of Multi-Agent Scaffolds via Self-Improvement** — Rosser & Foerster, 2025-02. Эволюция качества и разнообразия над мультиагентными скаффолдами с безопасностью в качестве явной цели, а не второстепенной поправки.
- **AgentSwift: Efficient LLM Agent Design via Value-guided Hierarchical Search** — Li et al., 2025-06. Иерархический отбор с направляющей оценкой ценности для снижения стоимости оценки при поиске архитектуры агентов.
- **EvoAgentX: An Automated Framework for Evolving Agentic Workflows** — Wang et al., 2025-07. Сквозной фреймворк для эволюции мультиагентных рабочих процессов.
- **TextGrad: Automatic "Differentiation" via Text** — Yuksekgonul et al., 2024-06. Обратное распространение градиентов на естественном языке через составные системы — механизм, который большинство оптимизаторов харнесса используют для превращения обратной связи выполнения в правки.
- **DSPy: Compiling Declarative Language Model Calls into Self-Improving Pipelines** — Khattab et al., 2023-10. Переосмысливает конвейеры языковых моделей как программы, компилируемые из декларативных модулей. Самая ранняя широко принятая форма принципа «скаффолд — это артефакт».

</details>

---

## Примитивы харнесса

Компоненты, которые редактируют методы эволюции.

### Цикл агента и управление

1. SWE-agent: Agent-Computer Interfaces Enable Automated Software Engineering. [[Paper]](https://arxiv.org/abs/2405.15793) `arXiv 2024-05`
1. Dive into Claude Code: The Design Space of Today's and Future AI Agent Systems. [[Paper]](https://arxiv.org/abs/2604.14228) `arXiv 2026-04`
1. Building Effective AI Coding Agents for the Terminal: Scaffolding, Harness, Context Engineering, and Lessons Learned. [[Paper]](https://arxiv.org/abs/2603.05344) `arXiv 2026-03`
1. AI Harness Engineering: A Runtime Substrate for Foundation-Model Software Agents. [[Paper]](https://arxiv.org/abs/2605.13357) `arXiv 2026-05`
1. Harness Engineering as Categorical Architecture. [[Paper]](https://arxiv.org/abs/2605.12239) `arXiv 2026-05`
1. It's Not the Size: Harness Design Determines Operational Stability in Small Language Models. [[Paper]](https://arxiv.org/abs/2605.12129) `arXiv 2026-05`
1. Recursive Language Models. [[Paper]](https://arxiv.org/abs/2512.24601) `arXiv 2025-12`


<details>
<summary>Заметки к чтению — авторы, механизмы и доказательства</summary>

- **SWE-agent: Agent-Computer Interfaces Enable Automated Software Engineering** — Yang et al., 2024-05. Каноническая демонстрация того, что интерфейс агент–компьютер, а не сырая способность модели, определяет производительность в программной инженерии.
- **Dive into Claude Code: The Design Space of Today's and Future AI Agent Systems** — Liu et al., 2026-04. Проводит обратную разработку архитектуры промышленного агента и сравнивает её с независимыми open-source системами, документируя проектные решения, обычно невидимые снаружи.
- **Building Effective AI Coding Agents for the Terminal: Scaffolding, Harness, Context Engineering, and Lessons Learned** — Bui, 2026-03. Рассказ практика о дизайне харнесса для терминала: скаффолдинг с жадным построением, составная мультимодельная маршрутизация и отфильтрованные по схеме субагенты планирования, обеспечивающие ограничения через схему инструмента, а не во время выполнения.
- **AI Harness Engineering: A Runtime Substrate for Foundation-Model Software Agents** — Zhong et al., 2026-05. Утверждает, что главное объяснение ненадёжности агентов — отсутствие субстрата времени выполнения, и задаёт его спецификацию.
- **Harness Engineering as Categorical Architecture** — Banu, 2026-05. Формальное рассмотрение харнесса как промптов, инструментов, памяти и логики оркестрации — редкость в направлении, которое преимущественно эмпирично.
- **It's Not the Size: Harness Design Determines Operational Stability in Small Language Models** — Cho, 2026-05. Эксперименты о том, как уровень инженерии харнесса влияет на операционную стабильность моделей размером 2–3B. Полезный противовес объяснениям через масштабирование способностей.
- **Recursive Language Models** — Zhang et al., 2025-12. Позволяет модели обрабатывать произвольно длинные промпты за счёт их рекурсивной декомпозиции и делегирования, делая саму политику декомпозиции харнессом.

</details>

### Доставка и компактификация контекста

1. ReSum: Unlocking Long-Horizon Search Intelligence via Context Summarization. [[Paper]](https://arxiv.org/abs/2509.13313) `arXiv 2025-09`
1. AgentFold: Long-Horizon Web Agents with Proactive Context Management. [[Paper]](https://arxiv.org/abs/2510.24699) `arXiv 2025-10`
1. Memory as Action: Autonomous Context Curation for Long-Horizon Agentic Tasks. [[Paper]](https://arxiv.org/abs/2510.12635) `arXiv 2025-10`
1. HiAgent: Hierarchical Working Memory Management for Solving Long-Horizon Agent Tasks with Large Language Model. [[Paper]](https://arxiv.org/abs/2408.09559) `arXiv 2024-08`
1. Lost in Compaction: Evaluating Side-Constraint Loss under Context Compaction. [[Paper]](https://arxiv.org/abs/2608.11242) `arXiv 2026-08`
1. Governance Decay: How Context Compaction Silently Erases Safety Constraints in Long-Horizon LLM Agents. [[Paper]](https://arxiv.org/abs/2606.22528) `arXiv 2026-06`
1. Context as an Environment: Programmatic Context Management for Long-Horizon Agents. [[Paper]](https://arxiv.org/abs/2608.21690) `arXiv 2026-08`
1. CompactionRL: Reinforcement Learning with Context Compaction for Long-Horizon Agents. [[Paper]](https://arxiv.org/abs/2607.05378) `arXiv 2026-07`


<details>
<summary>Заметки к чтению — авторы, механизмы и доказательства</summary>

- **ReSum: Unlocking Long-Horizon Search Intelligence via Context Summarization** — Wu et al., 2025-09. Называет центральный конфликт веб-агентов (неограниченное исследование при ограниченном контексте) и решает его периодическим суммированием в перезапущенный контекст.
- **AgentFold: Long-Horizon Web Agents with Proactive Context Management** — Ye et al., 2025-10. Делает управление контекстом явным действием агента вместо журнала ReAct только на добавление, чтобы агент сам решал, что свернуть.
- **Memory as Action: Autonomous Context Curation for Long-Horizon Agentic Tasks** — Zhang et al., 2025-10. Тот же сдвиг от навязанной харнессом политики к управляемому моделью действию, мотивированный размыванием внимания по мере роста рабочей памяти.
- **HiAgent: Hierarchical Working Memory Management for Solving Long-Horizon Agent Tasks with Large Language Model** — Hu et al., 2024-08. Заменяет промптинг полной историей на рабочую память, ограниченную подцелями — ранняя и широко цитируемая формулировка проблемы компактификации.
- **Lost in Compaction: Evaluating Side-Constraint Loss under Context Compaction** — Wang et al., 2026-08. Выявляет класс пользовательских инструкций, которые компактификация незаметно отбрасывает: упомянутые вскользь ограничения, которые больше никогда не всплывают. Самое чёткое утверждение о том, что компактификация теряет информацию способами, которые агент не может обнаружить.
- **Governance Decay: How Context Compaction Silently Erases Safety Constraints in Long-Horizon LLM Agents** — Chen, 2026-06. Тот же режим отказа со стороны безопасности: компактификация стирает ограничения управления без какого-либо наблюдаемого сигнала. Каждому, кто эволюционирует харнесс с компактификацией, стоит прочесть обе работы.
- **Context as an Environment: Programmatic Context Management for Long-Horizon Agents** — Lin et al., 2026-08. Утверждает, что сжатие следует заменить предоставлением агенту окна контекста как программируемой среды вместо сжатого представления с потерями.
- **CompactionRL: Reinforcement Learning with Context Compaction for Long-Horizon Agents** — Li et al., 2026-07. Обучает *при* компактификации, вместо того чтобы считать её фиксированным шагом предобработки, чтобы политика научилась работать с той потерей информации, с которой реально столкнётся.

</details>

### Память и состояние

1. Mem0: Building Production-Ready AI Agents with Scalable Long-Term Memory. [[Paper]](https://arxiv.org/abs/2504.19413) `arXiv 2025-04`
1. MemEvolve: Meta-Evolution of Agent Memory Systems. [[Paper]](https://arxiv.org/abs/2512.18746) `arXiv 2025-12`
1. MemoHarness: Agent Harnesses That Learn from Experience. [[Paper]](https://arxiv.org/abs/2607.14159) `arXiv 2026-07`
1. EverMemOS: A Self-Organizing Memory Operating System for Structured Long-Horizon Reasoning. [[Paper]](https://arxiv.org/abs/2601.02163) `arXiv 2026-01`
1. MemoBrain: Executive Memory as an Agentic Brain for Reasoning. [[Paper]](https://arxiv.org/abs/2601.08079) `arXiv 2026-01`
1. General Agentic Memory Via Deep Research. [[Paper]](https://arxiv.org/abs/2511.18423) `arXiv 2025-11`
1. Memory in the Age of AI Agents. [[Paper]](https://arxiv.org/abs/2512.13564) `arXiv 2025-12`


<details>
<summary>Заметки к чтению — авторы, механизмы и доказательства</summary>

- **Mem0: Building Production-Ready AI Agents with Scalable Long-Term Memory** — Chhikara et al., 2025-04. Ориентированный на промышленную эксплуатацию слой долговременной памяти и система, чаще всего используемая как базовая линия памяти в работах по харнессам.
- **MemEvolve: Meta-Evolution of Agent Memory Systems** — Zhang et al., 2025-12. Эволюционирует саму систему памяти вместо её ручного проектирования — аналог эволюции харнесса для памяти и шаблон для выстраивания того же аргумента для другого компонента.
- **MemoHarness: Agent Harnesses That Learn from Experience** — Huang et al., 2026-07. Рассматривает харнесс как слой, обучающийся на опыте, охватывающий контекст, инструменты, оркестрацию, память и обработку вывода.
- **EverMemOS: A Self-Organizing Memory Operating System for Structured Long-Horizon Reasoning** — Hu et al., 2026-01. Рассматривает память как операционную систему с самоорганизующейся структурой, нацеленную на связность на протяжении длительного взаимодействия, а не внутри одного контекстного окна.
- **MemoBrain: Executive Memory as an Agentic Brain for Reasoning** — Qian et al., 2026-01. Отделяет исполнительную память от рабочего контекста, решая проблему накопления трасс рассуждений и временных артефактов инструментов, перегружающих ограниченную рабочую память.
- **General Agentic Memory Via Deep Research** — Yan et al., 2025-11. Утверждает, что статическая заранее построенная память страдает от сильной потери информации, и делает само построение памяти агентным исследовательским процессом.
- **Memory in the Age of AI Agents** — Hu et al., 2025-12. Обзор памяти агентов и стандартная ссылка для разделения на эпизодическую, семантическую и процедурную память.

</details>

### Интерфейсы инструментов

1. Harness Engineering in LLM Tool Use via Agent-Native Reusable Tool Primitives. [[Paper]](https://arxiv.org/abs/2609.01736) `arXiv 2026-09`
1. ToolLLM: Facilitating Large Language Models to Master 16000+ Real-world APIs. [[Paper]](https://arxiv.org/abs/2307.16789) `arXiv 2023-07`
1. ToolRL: Reward is All Tool Learning Needs. [[Paper]](https://arxiv.org/abs/2504.13958) `arXiv 2025-04`
1. Acting Less is Reasoning More! Teaching Model to Act Efficiently. [[Paper]](https://arxiv.org/abs/2504.14870) `arXiv 2025-04`
1. DeepAgent: A General Reasoning Agent with Scalable Toolsets. [[Paper]](https://arxiv.org/abs/2510.21618) `arXiv 2025-10`
1. Agent Skills for Large Language Models: Architecture, Acquisition, Security, and the Path Forward. [[Paper]](https://arxiv.org/abs/2602.12430) `arXiv 2026-02`


<details>
<summary>Заметки к чтению — авторы, механизмы и доказательства</summary>

- **Harness Engineering in LLM Tool Use via Agent-Native Reusable Tool Primitives** — Jin et al., 2026-09. Рассматривает половину харнесса, отвечающую за интерфейсы инструментов, как самостоятельную поверхность проектирования, а не побочный продукт цикла.
- **ToolLLM: Facilitating Large Language Models to Master 16000+ Real-world APIs** — Qin et al., 2023-07. Масштабировала обучение использованию инструментов на крупную коллекцию реальных API, из-за чего «тысячи инструментов» стали проектным ограничением для харнессов выбора инструментов.
- **ToolRL: Reward is All Tool Learning Needs** — Qian et al., 2025-04. Показывает, что обучение с подкреплением обобщается на незнакомые и сложные сценарии использования инструментов там, где обучение с учителем (SFT) не справляется.
- **Acting Less is Reasoning More! Teaching Model to Act Efficiently** — Wang et al., 2025-04. Нацелена на экономию вызовов инструментов в рассуждениях с интеграцией инструментов — прямой рычаг воздействия на стоимость харнесса. *(В исходной библиографии указана как «OTC: Optimal Tool Calls»; запись arXiv носит приведённое выше название.)*
- **DeepAgent: A General Reasoning Agent with Scalable Toolsets** — Li et al., 2025-10. Масштабирует набор инструментов, сохраняя управляемость их выбора — повторяющееся узкое место, как только харнессы открывают доступ ко множеству инструментов.
- **Agent Skills for Large Language Models: Architecture, Acquisition, Security, and the Path Forward** — Xu & Yan, 2026-02. Рассматривает навыки как развёртываемый класс артефактов с собственной архитектурой и моделью угроз, а не как фрагменты промптов.

</details>

### Навыки (Skills)

1. SkillWeaver: Web Agents can Self-Improve by Discovering and Honing Skills. [[Paper]](https://arxiv.org/abs/2504.07079) `arXiv 2025-04`
1. SoK: Agentic Skills — Beyond Tool Use in LLM Agents. [[Paper]](https://arxiv.org/abs/2602.20867) `arXiv 2026-02`
1. Organizing, Orchestrating, and Benchmarking Agent Skills at Ecosystem Scale. [[Paper]](https://arxiv.org/abs/2603.02176) `arXiv 2026-03`
1. Practice Makes Unsafe: Skill Misevolution in Self-Improving LLM Agents. [[Paper]](https://arxiv.org/abs/2608.12851) `arXiv 2026-08`


<details>
<summary>Заметки к чтению — авторы, механизмы и доказательства</summary>

- **SkillWeaver: Web Agents can Self-Improve by Discovering and Honing Skills** — Zheng et al., 2025-04. Самоулучшение за счёт обнаруженных многоразовых навыков: механизм, который более поздние работы по эволюции харнесса поднимают до явного действия редактирования.
- **SoK: Agentic Skills — Beyond Tool Use in LLM Agents** — Jiang et al., 2026-02. Систематизация направления навыков; лучшая точка входа для понимания навыков как компонента харнесса.
- **Organizing, Orchestrating, and Benchmarking Agent Skills at Ecosystem Scale** — Li et al., 2026-03. Рассматривает то, что происходит после разрастания числа навыков: как организовать, маршрутизировать и оценивать целую экосистему, а не горстку навыков.
- **Practice Makes Unsafe: Skill Misevolution in Self-Improving LLM Agents** — Mao et al., 2026-08. Документирует деградацию безопасности, возникающую в циклах самоулучшения, когда небезопасный успех становится многоразовой политикой после исчезновения вызвавшего его входа. Режим отказа, который должен прочесть первым любой, кто выпускает эволюцию навыков в продакшен.

</details>

### Оркестрация и субагенты

1. AOrchestra: Automating Sub-Agent Creation for Agentic Orchestration. [[Paper]](https://arxiv.org/abs/2602.03786) `arXiv 2026-02`
1. ROMA: Recursive Open Meta-Agent Framework for Long-Horizon Multi-Agent Systems. [[Paper]](https://arxiv.org/abs/2602.01848) `arXiv 2026-02`
1. Agentic Aggregation for Parallel Scaling of Long-Horizon Agentic Tasks. [[Paper]](https://arxiv.org/abs/2604.11753) `arXiv 2026-04`
1. Flash-Searcher: Fast and Effective Web Agents via DAG-Based Parallel Execution. [[Paper]](https://arxiv.org/abs/2509.25301) `arXiv 2025-09`
1. HiRA: A Hierarchical Reasoning Framework for Decoupled Planning and Execution in Deep Search. [[Paper]](https://arxiv.org/abs/2507.02652) `arXiv 2025-07`
1. Plan-and-Act: Improving Planning of Agents for Long-Horizon Tasks. [[Paper]](https://arxiv.org/abs/2503.09572) `arXiv 2025-03`


<details>
<summary>Заметки к чтению — авторы, механизмы и доказательства</summary>

- **AOrchestra: Automating Sub-Agent Creation for Agentic Orchestration** — Ruan et al., 2026-02. Автоматизирует создание субагентов вместо заранее зафиксированного состава делегирования.
- **ROMA: Recursive Open Meta-Agent Framework for Long-Horizon Multi-Agent Systems** — Alzu'bi et al., 2026-02. Объясняет хрупкость последовательной оркестрации на большой глубине дизайном фреймворка и заменяет её рекурсивной декомпозицией.
- **Agentic Aggregation for Parallel Scaling of Long-Horizon Agentic Tasks** — Lee et al., 2026-04. Изучает способы агрегации параллельных роллаутов, где сама политика агрегации является частью харнесса.
- **Flash-Searcher: Fast and Effective Web Agents via DAG-Based Parallel Execution** — Qin et al., 2025-09. Заменяет последовательный вызов инструментов параллельным выполнением по расписанию DAG — структурное изменение цикла, а не промптинга.
- **HiRA: A Hierarchical Reasoning Framework for Decoupled Planning and Execution in Deep Search** — Jin et al., 2025-07. Разделяет планирование и исполнение с помощью внешнего хранилища памяти между стадиями.
- **Plan-and-Act: Improving Planning of Agents for Long-Horizon Tasks** — Erdogan et al., 2025-03. Разбивает харнесс на планировщик и исполнитель, которые можно специализировать независимо: разные размеры моделей, доступ к инструментам и бюджеты рассуждений на каждом уровне.

</details>

---

## Архитектура и эмпирические исследования

Что на самом деле содержат харнессы и что различается между ними.

1. Architectural Design Decisions in AI Agent Harnesses. [[Paper]](https://arxiv.org/abs/2604.18071) `arXiv 2026-04`
1. OAgents: An Empirical Study of Building Effective Agents. [[Paper]](https://arxiv.org/abs/2506.15741) `arXiv 2025-06`
1. Toward Efficient Agents: Memory, Tool learning, and Planning. [[Paper]](https://arxiv.org/abs/2601.14192) `arXiv 2026-01`


<details>
<summary>Заметки к чтению — авторы, механизмы и доказательства</summary>

- **Architectural Design Decisions in AI Agent Harnesses** — Wei, 2026-04. Исследование на основе исходного кода 70 публичных агентных систем по пяти повторяющимся измерениям (архитектура субагентов, управление контекстом, системы инструментов, механизмы безопасности, оркестрация), синтезирующее пять архитектурных паттернов. Лучший доступный эталонный класс для сравнения дизайнов харнесса.
- **OAgents: An Empirical Study of Building Effective Agents** — Zhu et al., 2025-06. Утверждает, что современным исследованиям агентов не хватает стандартизации и строгости, и заново собирает ключевые компоненты в условиях контролируемого сравнения. Читайте вместе с любой абляцией харнесса, которая выглядит слишком хорошо.
- **Toward Efficient Agents: Memory, Tool learning, and Planning** — Yang et al., 2026-01. Обозревает три компонента через призму эффективности — ось, которую эволюция харнесса чаще всего улучшает, не затрагивая точность.

</details>

---
## Бенчмарки и оценка

### Харнесс как переменная

Бенчмарки, которые фиксируют модель и варьируют харнесс.

1. Harness-Bench: Measuring Harness Effects across Models in Realistic Agent Workflows. [[Paper]](https://arxiv.org/abs/2605.27922) `arXiv 2026-05`
1. Holistic Agent Leaderboard: The Missing Infrastructure for AI Agent Evaluation. [[Paper]](https://arxiv.org/abs/2510.11977) `arXiv 2025-10`
1. The Scaffold Effect in Coding Agents: Harness Choice as a Hidden Variable in Coding-Agent Evaluation. [[Paper]](https://arxiv.org/abs/2607.22585) `arXiv 2026-07`
1. Same Model, Different Harness: Different Coding-Agent Results. [[Paper]](https://arxiv.org/abs/2608.26218) `arXiv 2026-08`
1. The Double Measurement Confound in Agent Benchmarks: De-Scaffolding, Ground-Truth Scoring, and Reliability Beyond the Mean. [[Paper]](https://arxiv.org/abs/2609.09218) `arXiv 2026-09`
1. Agent psychometrics: Task-level performance prediction in agentic coding benchmarks. [[Paper]](https://arxiv.org/abs/2604.00594) `arXiv 2026-04`
1. SWE-Effi: Re-Evaluating Software AI Agent System Effectiveness Under Resource Constraints. [[Paper]](https://arxiv.org/abs/2509.09853) `arXiv 2025-09`
1. Failure as a Process: An Anatomy of CLI Coding Agent Trajectories. [[Paper]](https://arxiv.org/abs/2607.09510) `arXiv 2026-07`
1. DCAS: Decoupling CLI Agent Scaffolding to Internalize Planning across Scaffolds. [[Paper]](https://arxiv.org/abs/2608.06113) `arXiv 2026-08`
1. Beyond Prompts: Measuring and Optimizing LLM Tool-Agent Harnesses. [[Paper]](https://arxiv.org/abs/2609.05736) `arXiv 2026-09`


<details>
<summary>Заметки к чтению — авторы, механизмы и доказательства</summary>

- **Harness-Bench: Measuring Harness Effects across Models in Realistic Agent Workflows** — Yao et al., 2026-05. Диагностический бенчмарк из 106 изолированных в песочнице задач с оракульной проверкой, запускаемый на репрезентативных конфигурациях харнессов × нескольких бэкендах моделей при общих средах и бюджетах с сохранением нативного поведения выполнения каждого харнесса. На 5 194 траекториях выявляет существенный разброс по завершаемости, качеству процесса, эффективности и поведению при отказах между парами модель–харнесс и утверждает, что способность агента следует указывать на уровне конфигурации, а не приписывать одной базовой модели. Также вводит понятие *сбоев согласования исполнения* (execution-alignment failures), когда правдоподобные рассуждения отрываются от обратной связи инструментов или проверяемых контрактов вывода.
- **Holistic Agent Leaderboard: The Missing Infrastructure for AI Agent Evaluation** — Kapoor et al., 2025-10. Стандартизированный оценочный харнесс, оркестрирующий параллельные запуски на сотнях ВМ, валидированный на 21 730 роллаутах по 9 моделям × 9 бенчмаркам стоимостью около \$40 000, с публикацией 2,5 млрд токенов логов. Его трёхмерный анализ охватывает модели, скаффолды и бенчмарки совместно — эталонная реализация контролируемого по скаффолду сравнения. Примечательный отрицательный вывод: более высокие затраты на рассуждения снизили точность в большинстве прогонов.
- **The Scaffold Effect in Coding Agents: Harness Choice as a Hidden Variable in Coding-Agent Evaluation** — Vats & Golev, 2026-07. Две модели × три открытых харнесса на подмножестве Terminal-Bench Pro, обнаруживающие большой разброс в токенах на решённую задачу и воспроизводимые отпечатки отказов, являющиеся свойствами скаффолда, а не модели.
- **Same Model, Different Harness: Different Coding-Agent Results** — Lewis, 2026-08. Однопеременная абляция харнесса: экспериментальная группа механически укорачивает более старые результаты инструментов по мере заполнения контекста и реагирует на застопорившуюся работу. При тесном окне (169 задач SWE-bench Verified, контекст 20 480 токенов) средняя доля fail-to-pass на задачу возрастает с 28% до 49%, а полных решений — с 43 до 72, причём замороженная модификация переносится на три другие модели без донастройки. В сравнениях с широким окном ветви оказываются близки — чистый пример реального, но условного эффекта. Делает вывод, что модель и харнесс должны рассматриваться вместе как тестируемый решатель.
- **The Double Measurement Confound in Agent Benchmarks: De-Scaffolding, Ground-Truth Scoring, and Reliability Beyond the Mean** — Zhang et al., 2026-09. Утверждает, что усреднённые по скаффолдам средние оценки дважды смешены (confounded), и предлагает дескаффолдную оценку с отчётностью по надёжности за пределами среднего.
- **Agent psychometrics: Task-level performance prediction in agentic coding benchmarks** — Ge et al., 2026-04. Расширение теории отклика заданий, раскладывающее способность агента на аддитивные компоненты модели и скаффолда, что позволяет предсказывать результаты для невиданных пар модель–скаффолд.
- **SWE-Effi: Re-Evaluating Software AI Agent System Effectiveness Under Resource Constraints** — Fan et al., 2025-09. Сравнение с нормировкой на стоимость и вызовы API, показывающее, что скаффолды, настроенные под сильные модели, впустую расходуют ресурсы на слабых.
- **Failure as a Process: An Anatomy of CLI Coding Agent Trajectories** — Zhao et al., 2026-07. Зависимая от скаффолда таксономия отказов по 1 794 аннотированным траекториям от 7 моделей × 3 скаффолдов на Terminal-Bench.
- **DCAS: Decoupling CLI Agent Scaffolding to Internalize Planning across Scaffolds** — Thangarajah et al., 2026-08. Перехватывает API-трафик для сопряжения любого CLI-скаффолда с любым бэкендом и напрямую измеряет переобучение на скаффолд.
- **Beyond Prompts: Measuring and Optimizing LLM Tool-Agent Harnesses** — Zhao et al., 2026-09. Измерение и оптимизация настраиваемых параметров уровня харнесса для инструментальных агентов при фиксированной модели.

</details>

### Способность к инженерии харнесса

Бенчмарки, измеряющие *модель* в роли инженера харнесса: способна ли она вообще создать и развить харнесс, и насколько хорошо? Они превращают инженерию харнесса в оцениваемую способность, а не в ремесленное искусство.

1. HarnessDev: Can LLMs Create and Evolve Their Own Agent Harness? [[Paper]](https://arxiv.org/abs/2609.01437) `arXiv 2026-09`
1. HarnessOpt-Bench: Evaluating LLMs at Harness Optimization. [[Paper]](https://arxiv.org/abs/2608.06301) `arXiv 2026-08`
1. Evo-Bench: Can Language Models Improve Agent Harness? [[Paper]](https://arxiv.org/abs/2608.09096) `arXiv 2026-08`
1. EVOHARNESSBENCH: Can Your Agents Keep Pace with an Evolving Harness? [[Paper]](https://arxiv.org/abs/2609.04280) `arXiv 2026-09`
1. LoopArena: Benchmarking Models as Runtime Controllers for Loop Engineering. [[Paper]](https://arxiv.org/abs/2608.28281) `arXiv 2026-08`
1. LoopsBench: From Harness Engineering to Loop Engineering in Coding Agent Evaluation. [[Paper]](https://arxiv.org/abs/2608.00267) `arXiv 2026-08`
1. SEAGym: An Evaluation Environment for Self-Evolving LLM Agents. [[Paper]](https://arxiv.org/abs/2606.17546) `arXiv 2026-06`


<details>
<summary>Заметки к чтению — авторы, механизмы и доказательства</summary>

- **HarnessDev: Can LLMs Create and Evolve Their Own Agent Harness?** — Wu et al., 2026-09. Смещает единицу оценки с выходов задач на *исполняемую инфраструктуру* в два этапа: Creation (создание), где агент строит полную систему выполнения из минимального начального шаблона и нескольких примеров, и Evolution (эволюция), где он итеративно дорабатывает собственный харнесс по обратной связи от последующего выполнения. Оценивается по способности (успеху на отложенных задачах) и эффективности (затратам токенов на выполнение) на шести LLM-создателях, четырёх доменах и пяти прикладных бенчмарках общим объёмом 2 207 экземпляров. Сгенерированные харнессы заметно уступают зрелым эталонам, созданным людьми, в программировании, поиске и исследованиях, но сравниваются с ними или превосходят их в письме и ML-экспериментах; приросты от эволюции нестабильны, лишь частично переносятся на отложенные задачи и сильно зависят от модели, исполняющей харнесс.
- **HarnessOpt-Bench: Evaluating LLMs at Harness Optimization** — Ursekar et al., 2026-08. Модель-оптимизатор получает исходный харнесс, градуированную обратную связь и фиксированный бюджет целевых оценок, затем редактирует и номинирует финального кандидата — первый общий протокол для задачи оптимизации харнесса в условиях дорогой и стохастической оценки.
- **Evo-Bench: Can Language Models Improve Agent Harness?** — Huang et al., 2026-08. Первый бенчмарк *внутренней* способности к эволюции харнесса, использующий направляемое харнессом конструирование задач для изоляции выигрышей харнесса от силы базовой модели и предотвращения переобучения под конкретные задачи в доменах Search, Office и General.
- **EVOHARNESSBENCH: Can Your Agents Keep Pace with an Evolving Harness?** — Ke et al., 2026-09. Помещает нестационарность в *харнесс*, а не в поток задач — инверсия стандартных бенчмарков непрерывного обучения для агентов. Построен на 17 многоэтапных потоках харнесса (802 задачи, 520 инструментов, 42 навыка, 62 агента), расширяющихся по инструментам, навыкам и агентам, с раздельными режимами развёртывания и самоэволюционирующей адаптации. Выявляет три устойчивых пробела: одно лишь расширение харнесса ухудшает ранее решённые задачи (*индуцированное харнессом забывание*), приросты от адаптации непоследовательны между этапами и осями способностей, а удержание и адаптация тянут в противоположные стороны.
- **LoopArena: Benchmarking Models as Runtime Controllers for Loop Engineering** — Wang et al., 2026-08. Рассматривает модель как контроллер времени выполнения цикла агента и оценивает её в этой роли.
- **LoopsBench: From Harness Engineering to Loop Engineering in Coding Agent Evaluation** — Li et al., 2026-08. Предлагает «инженерию цикла» (loop engineering) как единицу оценки выше инженерии харнесса для агентов программирования при длительной разработке.
- **SEAGym: An Evaluation Environment for Self-Evolving LLM Agents** — Zheng et al., 2026-06. Протокол оценки, разделяющий валидацию, перенос внутри распределения и вне распределения — разделение, которого не хватает большинству работ по эволюции харнесса.

</details>

### Бенчмарки агентных задач

Субстрат, на котором отчитываются статьи по харнессам.

1. Terminal-Bench: Benchmarking Agents on Hard, Realistic Tasks in Command Line Interfaces. [[Paper]](https://arxiv.org/abs/2601.11868) `arXiv 2026-01`
1. xbench: Tracking Agents Productivity Scaling with Profession-Aligned Real-World Evaluations. [[Paper]](https://arxiv.org/abs/2506.13651) `arXiv 2025-06`
1. AgentIF-OneDay: A Task-level Instruction-Following Benchmark for General AI Agents in Daily Scenarios. [[Paper]](https://arxiv.org/abs/2601.20613) `arXiv 2026-01`
1. DeepSearchQA: Bridging the Comprehensiveness Gap for Deep Research Agents. [[Paper]](https://arxiv.org/abs/2601.20975) `arXiv 2026-01`
1. BrowseComp-Plus: A More Fair and Transparent Evaluation Benchmark of Deep-Research Agent. [[Paper]](https://arxiv.org/abs/2508.06600) `arXiv 2025-08`
1. OdysseyBench: Evaluating LLM Agents on Long-Horizon Complex Office Application Workflows. [[Paper]](https://arxiv.org/abs/2508.09124) `arXiv 2025-08`
1. OfficeBench: Benchmarking Language Agents across Multiple Applications for Office Automation. [[Paper]](https://arxiv.org/abs/2407.19056) `arXiv 2024-07`
1. DeepPlanning: Benchmarking Long-Horizon Agentic Planning with Verifiable Constraints. [[Paper]](https://arxiv.org/abs/2601.18137) `arXiv 2026-01`
1. WebWalker: Benchmarking LLMs in Web Traversal. [[Paper]](https://arxiv.org/abs/2501.07572) `arXiv 2025-01`
1. PaperSearchQA: Learning to Search and Reason over Scientific Papers with RLVR. [[Paper]](https://arxiv.org/abs/2601.18207) `arXiv 2026-01`
1. TaskCraft: Automated Generation of Agentic Tasks. [[Paper]](https://arxiv.org/abs/2506.10055) `arXiv 2025-06`


<details>
<summary>Заметки к чтению — авторы, механизмы и доказательства</summary>

- **Terminal-Bench: Benchmarking Agents on Hard, Realistic Tasks in Command Line Interfaces** — Merrill et al., 2026-01. Терминальные задачи; самая частая точка сравнения для работ по харнессам при фиксированном бэкбоне.
- **xbench: Tracking Agents Productivity Scaling with Profession-Aligned Real-World Evaluations** — Chen et al., 2025-06. Профессионально-ориентированная оценка, созданная для отслеживания продуктивности, а не насыщения бенчмарков.
- **AgentIF-OneDay: A Task-level Instruction-Following Benchmark for General AI Agents in Daily Scenarios** — Chen et al., 2026-01. Следование инструкциям на уровне задач для более долгогоризонтных повседневных сценариев.
- **DeepSearchQA: Bridging the Comprehensiveness Gap for Deep Research Agents** — Gupta et al., 2026-01. 900 промптов по 17 областям для многошагового поиска информации, нацеленный на полноту охвата, а не на поиск единственного ответа.
- **BrowseComp-Plus: A More Fair and Transparent Evaluation Benchmark of Deep-Research Agent** — Chen et al., 2025-08. Устраняет проблемы прозрачности и справедливости в оценке веб-браузинга за счёт контроля корпуса поиска.
- **OdysseyBench: Evaluating LLM Agents on Long-Horizon Complex Office Application Workflows** — Wang et al., 2025-08. Долгогоризонтные офисные рабочие процессы, охватывающие несколько приложений.
- **OfficeBench: Benchmarking Language Agents across Multiple Applications for Office Automation** — Wang et al., 2024-07. Более ранний мультиприложенческий офисный бенчмарк, который расширяет OdysseyBench.
- **DeepPlanning: Benchmarking Long-Horizon Agentic Planning with Verifiable Constraints** — Zhang et al., 2026-01. Тестирует глобальную оптимизацию с ограничениями (время и бюджет), а не пошаговую правильность — именно там проявляется качество харнесса.
- **WebWalker: Benchmarking LLMs in Web Traversal** — Wu et al., 2025-01. Глубина обхода вместо широты поиска, изолирующая то, до чего не дотягивается поверхностный RAG.
- **PaperSearchQA: Learning to Search and Reason over Scientific Papers with RLVR** — Burgess et al., 2026-01. Поиск по научной литературе с RL с проверяемыми наградами, контролирующим процесс поиска, а не только финальный ответ.
- **TaskCraft: Automated Generation of Agentic Tasks** — Shi et al., 2025-06. Автоматическая генерация задач для агентной оценки, восполняющая нехватку многошаговых данных использования инструментов.

</details>

---

## Доказательства и критика

Статьи, проверяющие, работает ли эволюция харнесса.

1. Rethinking the Evaluation of Harness Evolution for Agents. [[Paper]](https://arxiv.org/abs/2607.12227) `arXiv 2026-07`
1. Harness Updating Is Not Harness Benefit: Disentangling Evolution Capabilities in Self-Evolving LLM Agents. [[Paper]](https://arxiv.org/abs/2605.30621) `arXiv 2026-05`
1. Where Does Harness-Optimization Value Live? Localized Gains and the Budget-Splitting Trap in Self-Evolving LLM Agents. [[Paper]](https://arxiv.org/abs/2609.02889) `arXiv 2026-09`
1. Do Agent Optimizers Compound? A Continual-Learning Evaluation on Terminal-Bench 2.0. [[Paper]](https://arxiv.org/abs/2607.14004) `arXiv 2026-07`
1. Safe Harness Self-Evolution: A Theoretical Analysis of Feasibility and Limits. [[Paper]](https://arxiv.org/abs/2609.08175) `arXiv 2026-09`
1. Practice Makes Unsafe: Skill Misevolution in Self-Improving LLM Agents — Mao et al., 2026-08. Полностью приведена в разделе [Навыки (Skills)](#skills); режим отказа со стороны безопасности для любого цикла самоулучшения.


<details>
<summary>Заметки к чтению — авторы, механизмы и доказательства</summary>

- **Rethinking the Evaluation of Harness Evolution for Agents** — Wang et al., 2026-07. **Главный скептический противовес.** Выдвигает два аргумента: эволюция харнесса сама по себе является итеративным поиском, поэтому её необходимо сравнивать с простыми базовыми линиями поиска на уровне задачи при равных бюджетах обратной связи и инференса; а поскольку поиск и итоговая оценка используют один и тот же бенчмарк, заявленные приросты рискуют переобучиться под этот набор задач. При сравнении с базовыми линиями масштабирования во время тестирования и поиска на Terminal-Bench 2.1 с GPT-5.4 и Claude Opus 4.6 выясняется, что эволюция харнесса не превосходит их стабильно, демонстрируя ограниченное обобщение на отложенные задачи. Самая важная статья в этом разделе.
- **Harness Updating Is Not Harness Benefit: Disentangling Evolution Capabilities in Self-Evolving LLM Agents** — Lin et al., 2026-05. Разделяет способность к *обновлению* харнесса и способность извлекать *пользу* от харнесса, показывает их эмпирическую независимость и обнаруживает, что многие автоматические обновления незаметно ухудшают производительность без шлюза полезности. Напрямую ограничивает выводы AHE и Adaptive-Auto-Harness.
- **Where Does Harness-Optimization Value Live? Localized Gains and the Budget-Splitting Trap in Self-Evolving LLM Agents** — Nguyen et al., 2026-09. Утверждает, что выигрыши локализованы и что дробление бюджета оценки между этапами — ловушка; критика стандартного цикла с позиций распределения бюджета.
- **Do Agent Optimizers Compound? A Continual-Learning Evaluation on Terminal-Bench 2.0** — Wang et al., 2026-07. Большинство заявленных приростов однократны: агент оптимизируется под фиксированный бенчмарк. Проверяет, действительно ли последовательные раунды накапливают эффект, ставя под сомнение предпосылку рекурсивной эволюции.
- **Safe Harness Self-Evolution: A Theoretical Analysis of Feasibility and Limits** — Cai et al., 2026-09. Формальное исследование того, когда самоэволюция харнесса осуществима и где она доказуемо ломается.

</details>

---

## Среды и эволюция сред

Среда коэволюционирует вместе с харнессом, иначе харнессу не на чем улучшаться.

1. EnvHarness: Awakening Static Worlds for Agent Learning. [[Paper]](https://arxiv.org/abs/2608.19880) `arXiv 2026-08`
1. Environment Evolution for Terminal Agents. [[Paper]](https://arxiv.org/abs/2609.04128) `arXiv 2026-09`
1. EnvScaler: Scaling Tool-Interactive Environments for LLM Agent via Programmatic Synthesis. [[Paper]](https://arxiv.org/abs/2601.05808) `arXiv 2026-01`
1. ClawGym: A Scalable Framework for Building Effective Claw Agents. [[Paper]](https://arxiv.org/abs/2604.26904) `arXiv 2026-04`
1. Harness VLA: Steering Frozen VLAs into Reliable Manipulation Primitives via Memory-Guided Agents. [[Paper]](https://arxiv.org/abs/2607.08448) `arXiv 2026-07`
1. Harness Engineering for Physical AI: Robot Middleware Is the Harness Layer. [[Paper]](https://arxiv.org/abs/2606.09416) `arXiv 2026-06`


<details>
<summary>Заметки к чтению — авторы, механизмы и доказательства</summary>

- **EnvHarness: Awakening Static Worlds for Agent Learning** — Huang et al., 2026-08. Статичные созданные вручную среды слепы к слабостям агента и быстро перерастаются; вместо этого делает среды адаптивными.
- **Environment Evolution for Terminal Agents** — Fan et al., 2026-09. Коэволюционирует среду вместе с агентом на том основании, что синтезированные с нуля среды перестают быть полезными по мере роста передовых моделей.
- **EnvScaler: Scaling Tool-Interactive Environments for LLM Agent via Programmatic Synthesis** — Song et al., 2026-01. Программный синтез интерактивных инструментальных песочниц — сторона среды той же проблемы нехватки данных.
- **ClawGym: A Scalable Framework for Building Effective Claw Agents** — Bai et al., 2026-04. Фреймворк для многошаговых рабочих процессов над локальными файлами, инструментами и постоянным состоянием рабочего пространства с проверяемым синтезом обучающих данных и диагностической оценкой.
- **Harness VLA: Steering Frozen VLAs into Reliable Manipulation Primitives via Memory-Guided Agents** — Zhang et al., 2026-07. Переносит идею харнесса в робототехнику: управляемый памятью агентный слой вокруг замороженных моделей vision-language-action, нацеленный на возмущения при развёртывании, к которым VLA не обучалась.
- **Harness Engineering for Physical AI: Robot Middleware Is the Harness Layer** — Lee et al., 2026-06. Утверждает, что связующее ПО робота (middleware) *и есть* слой харнесса для воплощённых систем. Полезный контрпример к определению харнесса через цикл инструментов.

</details>

---

## Реальные харнессы и инфраструктура

1. The OpenHands Software Agent SDK: A Composable and Extensible Foundation for Production Agents. [[Paper]](https://arxiv.org/abs/2511.03690) `arXiv 2025-11`
1. Polar: Agentic RL on Any Harness at Scale. [[Paper]](https://arxiv.org/abs/2605.24220) `arXiv 2026-05`
1. Harness Engineering for Agentic AI Coding Tools: An Exploratory Study. [[Paper]](https://arxiv.org/abs/2602.14690) `arXiv 2026-02`
1. Scanning the Harness: An Empirical Study of Supply-Chain Defects in AI Coding-Agent Configurations. [[Paper]](https://arxiv.org/abs/2609.07360) `arXiv 2026-09`
1. The Balkanization of Execution-Security Research for AI Coding Agents: Isolation, Access Control, and Time-of-Check-to-Time-of-Use Vulnerabilities. [[Paper]](https://arxiv.org/abs/2607.05743) `arXiv 2026-07`
1. From Agent Loops to Structured Graphs:A Scheduler-Theoretic Framework for LLM Agent Execution. [[Paper]](https://arxiv.org/abs/2604.11378) `arXiv 2026-04`


<details>
<summary>Заметки к чтению — авторы, механизмы и доказательства</summary>

- **The OpenHands Software Agent SDK: A Composable and Extensible Foundation for Production Agents** — Wang et al., 2025-11. Открытый базовый харнесс де-факто (песочное выполнение, управление жизненным циклом, маршрутизация мульти-LLM) и скаффолд, который чаще всего подменяют при оценке с контролем харнесса.
- **Polar: Agentic RL on Any Harness at Scale** — Xu et al., 2026-05. Обучение с подкреплением непосредственно на произвольных реальных харнессах; мост между развёрнутыми системами харнесса и постобучением.
- **Harness Engineering for Agentic AI Coding Tools: An Exploratory Study** — Galster et al., 2026-02. Документирует восемь механизмов конфигурации (контекстные файлы, навыки, субагенты, команды, правила, настройки, хуки, MCP) в Claude Code, Copilot, Cursor CLI, Gemini CLI и Codex CLI на 2 853 репозиториях. Лучшая доступная карта *редактируемой поверхности, которую реально используют практики*.
- **Scanning the Harness: An Empirical Study of Supply-Chain Defects in AI Coding-Agent Configurations** — Kapner et al., 2026-09. Статический анализ, который обнаруживает и типизирует компоненты харнесса в восьми структурах агентов программирования и находит в них дефекты. Двойник предыдущей записи со стороны безопасности.
- **The Balkanization of Execution-Security Research for AI Coding Agents: Isolation, Access Control, and Time-of-Check-to-Time-of-Use Vulnerabilities** — Rashidi, 2026-07. Систематизация 39 работ по изоляции, контролю доступа и уязвимостям TOCTOU (time-of-check-to-time-of-use) в промышленных агентах программирования.
- **From Agent Loops to Structured Graphs:A Scheduler-Theoretic Framework for LLM Agent Execution** — Wei, 2026-04. Формализует сам цикл управления, отображая паттерны выполнения на единую модель планировщика, чтобы сделать явным компромисс между управляемостью и выразительностью.

</details>

---

## Обзоры

1. From Question Answering to Task Completion: A Survey on Agent System and Harness Design. [[Paper]](https://arxiv.org/abs/2606.20683) `arXiv 2026-06`
1. Self-Improvements in Modern Agentic Systems: A Survey. [[Paper]](https://arxiv.org/abs/2607.13104) `arXiv 2026-07`
1. Terminal Agents: A Survey of AI Agents in Command-Line Environments. [[Paper]](https://arxiv.org/abs/2608.20485) `arXiv 2026-08`
1. **Memory in the Age of AI Agents** — Hu et al., 2025-12. Обзор памяти агентов. Полностью приведена в разделе [Память и состояние](#memory--state).
1. Large Language Model Agent: A Survey on Methodology, Applications and Challenges. [[Paper]](https://arxiv.org/abs/2503.21460) `arXiv 2025-03`
1. Large Language Models for Planning: A Comprehensive and Systematic Survey. [[Paper]](https://arxiv.org/abs/2505.19683) `arXiv 2025-05`
1. Survey of LLM Agent Communication with MCP: A Software Design Pattern Centric Review. [[Paper]](https://arxiv.org/abs/2506.05364) `arXiv 2025-06`


<details>
<summary>Заметки к чтению — авторы, механизмы и доказательства</summary>

- **From Question Answering to Task Completion: A Survey on Agent System and Harness Design** — Guo et al., 2026-06. Прослеживает четыре парадигмы (инженерия промптов → рабочие процессы и инженерия контекста → инженерия харнесса → агентно-нативное обучение с коэволюцией) и декомпозирует среду исполнения на шесть обязанностей: наблюдение, контекст, управление, действие, состояние, верификация.
- **Self-Improvements in Modern Agentic Systems: A Survey** — Ren et al., 2026-07. Представляет агента как базовую модель + скаффолд (промпты, память, инструменты, логика управления) и формализует самоулучшение как самоиндуцированный оператор обновления над параметрами или скаффолдом. Самая чистая существующая таксономия для этого списка и естественное к нему дополнение.
- **Terminal Agents: A Survey of AI Agents in Command-Line Environments** — Bin et al., 2026-08. Обзор среды CLI-харнесса и её бенчмарков — обстановки, в которой происходит большинство сравнений харнессов.
- **Large Language Model Agent: A Survey on Methodology, Applications and Challenges** — Luo et al., 2025-03. Широкий методологический обзор; полезная эталонная ссылка по архитектуре агентов в целом.
- **Large Language Models for Planning: A Comprehensive and Systematic Survey** — Cao et al., 2025-05. Специализированный обзор по планированию, охватывающий компонент, который чаще всего редактируют оптимизаторы харнесса.
- **Survey of LLM Agent Communication with MCP: A Software Design Pattern Centric Review** — Sarkar & Sarkar, 2025-06. Читает взаимодействие агент–инструмент сквозь призму классических паттернов проектирования ПО — именно тот регистр, который нужен для инфраструктуры харнесса.

</details>

---
## Позиционные статьи и технические блоги

### Основополагающие тексты

1. My AI Adoption Journey. [[Blog]](https://mitchellh.com/writing/my-ai-adoption-journey) `Blog 2026-02`
1. Harness engineering: leveraging Codex in an agent-first world. [[Blog]](https://openai.com/index/harness-engineering/) `Blog 2026-02`
1. Harness Engineering — first thoughts. [[Blog]](https://martinfowler.com/articles/exploring-gen-ai/harness-engineering-memo.html) `Blog 2026-02`
1. Harness engineering for coding agent users. [[Blog]](https://martinfowler.com/articles/harness-engineering.html) `Blog 2026-04`
1. Agent Harness Engineering. [[Blog]](https://addyosmani.com/blog/agent-harness-engineering/) `Blog 2026-04`
1. Harness Engineering for Self-Improvement. [[Blog]](https://lilianweng.github.io/posts/2026-07-04-harness/) `Blog 2026-07`


<details>
<summary>Заметки к чтению — авторы, механизмы и доказательства</summary>

- **My AI Adoption Journey** — Mitchell Hashimoto, 2026-02. Введение термина. Шаг 5, «Engineer the Harness», определяет практику так: каждый раз, когда агент совершает ошибку, спроектируйте решение, чтобы он больше никогда её не совершал — в виде неявного промпта или программного инструмента. Основополагающий текст эволюции харнесса как *практики*, опередивший исследовательское направление на месяцы.
- **Harness engineering: leveraging Codex in an agent-first world** — Ryan Lopopolo, OpenAI, 2026-02. Пост, запустивший дискуссию 2026 года: команда, создающая крупную кодовую базу с нулём кода, написанного вручную, и практики харнесса, которые сделали это возможным: репозиторий как система записи, `AGENTS.md` длиной ~100 строк как индекс вместо руководства, механически обеспечиваемая архитектура через пользовательские линтеры и структурные тесты, читаемая агентом наблюдаемость и фоновые агенты для борьбы с дрейфом документации.
- **Harness Engineering — first thoughts** — Birgitta Böckeler, 2026-02. Ранний сторонний разбор поста OpenAI, опубликованный через несколько дней после него. Отмечает, что слово «harness» встречается в том тексте лишь однажды, сортирует практику на инженерию контекста, архитектурные ограничения и агентов очистки и критикует за пропуск функциональной верификации.
- **Harness engineering for coding agent users** — Birgitta Böckeler, Thoughtworks, 2026-04. Рассматривает харнесс как кибернетический регулятор кодовой базы: *направляющие* (упреждающее управление, feedforward) против *датчиков* (обратная связь, feedback), каждый *вычислительный* или *инференциальный*, разделённые по поддерживаемости, архитектурной пригодности и поведению. Вводит «harnessability» как критерий выбора технологий и «шаблоны харнесса» (harness templates) как преемников шаблонов сервисов.
- **Agent Harness Engineering** — Addy Osmani, 2026-04. Лучшая синтезированная формулировка позиции: «Agent = Model + Harness. If you're not the model, you're the harness.» Вводит **храповик (ratchet)** (каждая строка в хорошем `AGENTS.md` должна восходить к конкретной вещи, которая пошла не так) и утверждает, что харнессы *перемещаются*, а не сжимаются по мере улучшения моделей. Цитирует показатели бенчмарков из вторых рук, поэтому относитесь к цифрам как к указателям, а не к доказательствам.
- **Harness Engineering for Self-Improvement** — Lilian Weng, 2026-07. Связывает инженерию харнесса с традицией рекурсивного самоулучшения (Good 1965, Yudkowsky 2008) и утверждает, что харнесс — это слой, на котором самоулучшение сейчас реализуемо. Организует пространство в паттерны проектирования (автоматизация рабочих процессов, файловая система как постоянная память, субагенты и фоновые задачи), вопрос о слое харнесса против базового интеллекта и четыре маршрута оптимизации (инженерия контекста, проектирование рабочих процессов, самоулучшающийся харнесс и эволюционный поиск), завершая совместной оптимизацией с весами модели. Приложение с бенчмарками само по себе является полезным индексом.

</details>

### Эволюция харнесса на практике

1. Improving Deep Agents with harness engineering. [[Blog]](https://www.langchain.com/blog/improving-deep-agents-with-harness-engineering) `Blog 2026-02`
1. Harness design for long-running application development. [[Blog]](https://www.anthropic.com/engineering/harness-design-long-running-apps) `Blog 2026-03`
1. The Anatomy of an Agent Harness. [[Blog]](https://www.langchain.com/blog/the-anatomy-of-an-agent-harness) `Blog 2026-03`
1. We removed 80% of our agent's tools. [[Blog]](https://vercel.com/blog/we-removed-80-percent-of-our-agents-tools) `Blog 2025-12`
1. Context Engineering for AI Agents: Lessons from Building Manus. [[Blog]](https://manus.im/blog/Context-Engineering-for-AI-Agents-Lessons-from-Building-Manus) `Blog 2025-07`
1. Ralph Wiggum as a "software engineer". [[Blog]](https://ghuntley.com/ralph/) `Blog 2025-07`
1. Vibe engineering. [[Blog]](https://simonwillison.net/2025/Oct/7/vibe-engineering/) `Blog 2025-10`
1. How StrongDM's AI team build serious software without even looking at the code. [[Blog]](https://simonwillison.net/2026/Feb/7/software-factory/) `Blog 2026-02`
1. Multi-Agents: What's Actually Working. [[Blog]](https://cognition.com/blog/multi-agents-working) `Blog 2026-04`


<details>
<summary>Заметки к чтению — авторы, механизмы и доказательства</summary>

- **Improving Deep Agents with harness engineering** — Vivek Trivedy, LangChain, 2026-02. Самый сильный опубликованный результат только за счёт харнесса: при фиксированной модели `gpt-5.2-codex` и изменении только промптов, инструментов и middleware показатель на Terminal Bench 2.0 вырос 52,8% → 63,6% → 66,5%. Названные вмешательства включают предзавершающий чек-лист, принуждающий к проверке перед выходом, middleware обнаружения циклов, инъекцию контекста и «сэндвич рассуждений», концентрирующий усилия на планировании и верификации. Также описывает навык trace-analyzer, извлекающий трассы выполнения и предлагающий правки харнесса — самоулучшение харнесса в продакшене.
- **Harness design for long-running application development** — Prithvi Rajasekaran, Anthropic, 2026-03. Харнесс планировщик/генератор/оценщик со спринт-контрактами и управляемой браузером оценкой на уровне пользователя. Сообщает о конструкторе ретро-игр, где только версия с харнессом дала играбельный результат, и о детализированном прогоне браузерной DAW за \$124,70. Его центральный аргумент — тот, на котором построен этот список: компоненты харнесса кодируют предположения об ограничениях моделей, которые устаревают, поэтому пространство интересных харнессов перемещается, а не сжимается по мере улучшения моделей.
- **The Anatomy of an Agent Harness** — Vivek Trivedy, LangChain, 2026-03. Таксономическая статья: выводит каждый компонент харнесса из конкретного ограничения модели: файловая система, bash как универсальный инструмент, песочницы, меры против загнивания контекста (context rot), цикл Ральфа, субагенты. Источник формулировки «if you're not the model, you're the harness» и наблюдения о том, что модели проходят постобучение в связке с конкретными харнессами.
- **We removed 80% of our agent's tools** — Andrew Qu, Vercel, 2025-12. Заменил специализированные инструменты text-to-SQL на bash плюс доступ к файловой системе поверх семантического слоя, оставив два инструмента. Каноническая точка данных для тезиса «упрощение харнесса побеждает усложнение харнесса». Широко цитируемые цифры разнятся во вторичных пересказах; относитесь к ним как к ориентирам.
- **Context Engineering for AI Agents: Lessons from Building Manus** — Yichao Ji, Manus, 2025-07. Рассказ от первого лица о промышленном харнессе, перестраивавшемся многократно — процесс, который автор называет «Stochastic Graduate Descent». Утверждает, что доля попаданий в KV-кэш — важнейшая производственная метрика, и выступает за маскирование инструментов вместо их удаления, файловую систему как контекст и сохранение неудачных действий в контексте.
- **Ralph Wiggum as a "software engineer"** — Geoffrey Huntley, 2025-07. Источник «цикла Ральфа»: запускать агента в свежем окне контекста на каждой итерации и выносить всё состояние в файлы и git. Рассматривает детерминизм как следствие работы компиляторов, тестов и линтеров, действующих как противодавление. Самый цитируемый примитив в последующих работах по харнессам.
- **Vibe engineering** — Simon Willison, 2025-10. Предшествует ярлыку «харнесс» и выдвигает тот же аргумент со стороны практиков: практики, которые вознаграждают LLM (test-first, планирование, документация, контроль версий, CI, культура ревью), — это именно то, что институционализирует харнесс.
- **How StrongDM's AI team build serious software without even looking at the code** — Simon Willison, 2026-02. Документирует харнесс, где код никогда не читается и не рецензируется людьми: валидация смещается от «зелёных тестов» к вероятностным сценариям с клонированным цифровым двойником API в качестве тестового субстрата. Примечателен долларовой метрикой харнесса и собственным скептицизмом Уиллисона относительно экономики такого подхода.
- **Multi-Agents: What's Actually Working** — Cognition, 2026-04. Противовес мультиагентному направлению: утверждает, что надёжность определяется инженерией контекста, а не числом агентов, на основе двух принципов: делиться полными трассами и рассматривать действия как несущие неявные решения. Сообщает о ревью-агенте с чистым контекстом, превзошедшем исходного кодера на ревью, что объясняется загниванием контекста.

</details>

### Инженерия контекста и инструментов

1. Building Effective AI Agents. [[Blog]](https://www.anthropic.com/engineering/building-effective-agents) `Blog 2024-12`
1. Effective context engineering for AI agents. [[Blog]](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents) `Blog 2025-09`
1. Writing effective tools for AI agents—using AI agents. [[Blog]](https://www.anthropic.com/engineering/writing-tools-for-agents) `Blog 2025-09`
1. Code execution with MCP: building more efficient AI agents. [[Blog]](https://www.anthropic.com/engineering/code-execution-with-mcp) `Blog 2025-11`
1. How we built our multi-agent research system. [[Blog]](https://www.anthropic.com/engineering/multi-agent-research-system) `Blog 2025-06`


<details>
<summary>Заметки к чтению — авторы, механизмы и доказательства</summary>

- **Building Effective AI Agents** — Erik Schluntz & Barry Zhang, Anthropic, 2024-12. Основополагающее предостережение: самые успешные внедрения использовали простые компонуемые паттерны вместо фреймворков, а сложность следует добавлять только тогда, когда она доказанно помогает.
- **Effective context engineering for AI agents** — Anthropic, 2025-09. Источник терминов «context rot» и «attention budget», а также трёх долгогоризонтных техник (компактификация, структурированное ведение заметок и субагентные архитектуры), которые более поздние работы по харнессам рассматривают как компоненты.
- **Writing effective tools for AI agents—using AI agents** — Anthropic, 2025-09. Рассматривает интерфейс инструментов как поверхность харнесса с наибольшим рычагом и замыкает цикл, используя агентов для оптимизации собственных описаний инструментов на отложенных наборах — ранний цикл эволюции харнесса.
- **Code execution with MCP: building more efficient AI agents** — Anthropic, 2025-11. Представляет MCP-серверы как файлы на диске, которые агент вызывает из кода, вместо определений инструментов, потребляющих контекст. Сообщает о падении расхода токенов примерно со 150 000 до 2 000 в рабочем процессе с крупными промежуточными результатами.
- **How we built our multi-agent research system** — Anthropic, 2025-06. Оркестратор-исполнитель с изолированными контекстами субагентов; сообщает, что одно лишь использование токенов объясняет большую часть дисперсии производительности, а агент тестирования инструментов переписал описания MCP и сократил время выполнения последующей задачи — ещё один ранний результат оптимизации харнесса.

</details>

### Позиционные статьи

1. Harness Engineering for Language Agents: The Harness Layer as Control, Agency, and Runtime. [[Paper]](https://www.preprints.org/manuscript/202603.1756/v1) `Preprint 2026-03`
1. Evidence-Gated Prompt Optimization: Letting Agent Systems Improve Themselves Without Trusting Them. [[Paper]](https://zenodo.org/records/21537407) `Preprint 2026-07`


<details>
<summary>Заметки к чтению — авторы, механизмы и доказательства</summary>

- **Harness Engineering for Language Agents: The Harness Layer as Control, Agency, and Runtime** — He et al., 2026-03. *(Издатель блокирует автоматическую проверку; метаданные приведены по странице препринта.)* Самое формализованное не-arXiv исследование: определяет харнесс как тройку из управления (control), агентности (agency) и среды исполнения (runtime) и утверждает, что его следует описывать как первоклассный объект, а не скрытый остаток реализации. Предлагает **HarnessCard** — отчётный артефакт для отделения эффектов харнесса от эффектов модели, не-arXiv аналог проблемы измерения из раздела [Харнесс как переменная](#the-harness-as-a-variable).
- **Evidence-Gated Prompt Optimization: Letting Agent Systems Improve Themselves Without Trusting Them** — Aram Faghfouri, 2026-07. Предлагает принудительные ограничения для самоулучшающихся систем (LLM-судьи должны принадлежать другому семейству моделей, отложенные шлюзы приёмки, обязательная отчётность о рисках) и сообщает о **разрыве Гудхарта**, при котором самооценивающий оптимизатор сертифицирует прирост на отложенной выборке, который независимый оракул оценивает как нулевой. Напрямую связано с опасениями по поводу оценки в разделе [Доказательства и критика](#evidence--critique).

</details>

---
## Связанные списки Awesome

- [awesome-harness-engineering](https://github.com/ai-boost/awesome-harness-engineering) — Ориентирован на практиков: основополагающие эссе, примитивы проектирования, эталонные реализации, безопасность и шаблоны для создания харнессов. Структура этого списка следует за ним. ![Stars](https://img.shields.io/github/stars/ai-boost/awesome-harness-engineering?style=flat-square&label=★&color=yellow)
- [awesome-agent-harness](https://github.com/RUCAIBox/awesome-agent-harness) — Сопроводительный список к обзору RUCAIBox, отображающий дизайн харнесса по рабочим процессам, памяти, библиотекам навыков и оркестрации, с более чем 500 ссылками. ![Stars](https://img.shields.io/github/stars/RUCAIBox/awesome-agent-harness?style=flat-square&label=★&color=yellow)
- [Awesome Code as Agent Harness Papers](https://github.com/YennNing/Awesome-Code-as-Agent-Harness-Papers) — Сопроводительный список к обзору *Code as Agent Harness*, организованный по интерфейсу, механизмам и масштабированию. ![Stars](https://img.shields.io/github/stars/YennNing/Awesome-Code-as-Agent-Harness-Papers?style=flat-square&label=★&color=yellow)
- [awesome-rsi](https://github.com/lobehub/awesome-rsi) — Карта рекурсивного самоулучшения с отдельным разделом об эволюции харнессов и скаффолдов наряду с моделями, воплощёнными системами и безопасностью. ![Stars](https://img.shields.io/github/stars/lobehub/awesome-rsi?style=flat-square&label=★&color=yellow)
- [awesome-agent-evolution](https://github.com/Shiyao-Huang/awesome-agent-evolution) — Карта доказательств самоэволюции агентов, представленной как цикл изменений над промптами, памятью, рабочими процессами, кодом или весами. ![Stars](https://img.shields.io/github/stars/Shiyao-Huang/awesome-agent-evolution?style=flat-square&label=★&color=yellow)
- [Awesome-Self-Improving-Agents](https://github.com/FrontisAI/Awesome-Self-Improving-Agents) — Агенты в эпоху опыта, с разделом о мета-агентах и оркестрации эволюции. ![Stars](https://img.shields.io/github/stars/FrontisAI/Awesome-Self-Improving-Agents?style=flat-square&label=★&color=yellow)
- [Awesome-Agent-Engineering](https://github.com/ggjy/Awesome-Agent-Engineering) — Сопроводительная коллекция к обзору по проектированию агентных систем и харнессов. ![Stars](https://img.shields.io/github/stars/ggjy/Awesome-Agent-Engineering?style=flat-square&label=★&color=yellow)

---

## Участие в проекте

См. [CONTRIBUTING.md](CONTRIBUTING.md).

---

## Лицензия

[CC0](LICENSE)
