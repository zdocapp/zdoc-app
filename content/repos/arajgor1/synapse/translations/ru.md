<div align="center">

<img src="synapse-logo.svg" alt="Synapse" width="520"/>

**Аудит · Наблюдаемость · Конфликты · Намерения · Рассуждения — для агентных команд, объединяющих разных вендоров.**
Одна сессия Synapse, десять разных SDK фреймворков, один унифицированный журнал конвертов.

[![License: Apache 2.0](https://img.shields.io/badge/License-Apache_2.0-blue.svg)](LICENSE)
[![Python 3.11+](https://img.shields.io/badge/python-3.11+-blue.svg)](https://www.python.org/)
[![PyPI](https://img.shields.io/pypi/v/synapse-protocol-py.svg?label=PyPI)](https://pypi.org/project/synapse-protocol-py/)
[![npm](https://img.shields.io/npm/v/synapse-protocol.svg?label=npm)](https://www.npmjs.com/package/synapse-protocol)
[![Downloads](https://static.pepy.tech/badge/synapse-protocol-py)](https://pepy.tech/project/synapse-protocol-py)
[![Spec: v1.0](https://img.shields.io/badge/spec-v1.0-green.svg)](spec/protocol-v1.0/)
[![Tests](https://img.shields.io/badge/tests-374%20passing-brightgreen.svg)](sdk-python/tests/)
[![Adapters](https://img.shields.io/badge/adapters-10%20Python%20%2B%201%20Node-brightgreen.svg)](sdk-python/synapse/frameworks/)
[![Cooperative build](https://img.shields.io/badge/cross--vendor%20build-10%2F10%20%E2%9C%93-brightgreen.svg)](bench/results/v32_app_bundle/)
[![App runs](https://img.shields.io/badge/Flask%20app-GET%20%2Ftodos%20%E2%86%92%20200-brightgreen.svg)](bench/results/v32_app_bundle/main.py)
[![Discord](https://img.shields.io/badge/Discord-Join%20Community-5865F2?logo=discord&logoColor=white)](https://github.com/arajgor1/synapse/discussions)
[![X](https://img.shields.io/badge/X-Follow-black?logo=x&logoColor=white)](https://github.com/arajgor1/synapse)

### ⭐ Star · 🍴 Fork · 💬 [Discussions](https://github.com/arajgor1/synapse/discussions) · 📖 [Benchmark](bench/PUBLIC_BENCHMARK.md) · 🧪 [v32 bundle](bench/results/v32_app_bundle/)

> **Проводите аудит их действий. Наблюдайте за ними в реальном времени. Перехватывайте конфликты. Сохраняйте каждое намерение. Фиксируйте их рассуждения. Поверх любого SDK вендора.** Synapse располагается поверх AutoGen, CrewAI, LangGraph, smolagents, Agno, LlamaIndex, Pydantic AI, OpenAI Agents SDK, Google ADK и Hermes — и формирует единый унифицированный журнал конвертов независимо от того, на каком фреймворке работали ваши агенты.

🌍 [🇺🇸 English](README.md) · [🇩🇪 DE](https://readme-i18n.com/arajgor1/synapse?lang=de) · [🇫🇷 FR](https://readme-i18n.com/arajgor1/synapse?lang=fr) · [🇪🇸 ES](https://readme-i18n.com/arajgor1/synapse?lang=es) · [🇨🇳 ZH](https://readme-i18n.com/arajgor1/synapse?lang=zh) · [🇯🇵 JA](https://readme-i18n.com/arajgor1/synapse?lang=ja) · [🇰🇷 KO](https://readme-i18n.com/arajgor1/synapse?lang=ko) · [🇮🇳 HI](https://readme-i18n.com/arajgor1/synapse?lang=hi) · [🇸🇦 AR](https://readme-i18n.com/arajgor1/synapse?lang=ar) · [🇷🇺 RU](https://readme-i18n.com/arajgor1/synapse?lang=ru) · [🇧🇷 PT](https://readme-i18n.com/arajgor1/synapse?lang=pt) · [🇮🇹 IT](https://readme-i18n.com/arajgor1/synapse?lang=it)

</div>

---

## Проблема

Современные агентные ИИ-команды охватывают сразу несколько SDK разных вендоров. Уровня аудита, который объединял бы их все, не существует.

- ❌ **Трассировки, привязанные к вендорам** — LangSmith логирует LangChain; Phoenix логирует OpenInference; Helicone логирует OpenAI. Ни один из них не охватывает десять SDK в одной сессии.
- ❌ **Нет единого `who did what`** — когда агент AutoGen и агент CrewAI совместно работают над одной задачей, ни один инструмент не покажет обоих в одном журнале.
- ❌ **Тихие коллизии** — два агента пишут в одну и ту же область; побеждает последний записавший; никто не замечает этого, пока продакшен не сломается.
- ❌ **Нет артефакта для комплаенса** — когда регулятор спрашивает «что делала агентная команда?», вы не можете предоставить единый источник истины.
- ❌ **Нет захвата рассуждений** — даже когда модели выдают блоки размышлений (Anthropic extended thinking, рассуждения o-серии), большинство пайплайнов их отбрасывают.

## Решение

Synapse — это лёгкий протокол координации и аудита, который вы добавляете **поверх** ваших существующих SDK фреймворков.

- ✅ **Единый журнал конвертов между вендорами** — конверты INTENTION, THOUGHT, RESOLUTION, CONFLICT, PIVOT, BELIEF и COST_REPORT от каждого адаптера попадают в одну связку Postgres + Redis.
- ✅ **Подтверждённая совместная работа 10 SDK вендоров** — см. [пакет совместной сборки v32](bench/results/v32_app_bundle/), где 10 агентов на разных фреймворках совместно собрали Flask-приложение, которое действительно работает.
- ✅ **Нативный захват рассуждений LLM** — Anthropic extended thinking + рассуждения o-серии + резервный режим PSEUDO_THOUGHT для обычных текстовых моделей. Logits/attention/hidden-states HuggingFace для self-hosted развёртывания.
- ✅ **Обнаружение конфликтов + автослияние** — L2-маршрутизатор перехватывает коллизии до того, как они повредят результат. `MergePolicy.auto_merge` использует вашу LLM для согласования.
- ✅ **Аудит существующих трассировок** — `synapse audit ./traces.json` читает OpenInference / LangSmith / Bedrock / Vertex / Azure / JSONL.

> Работает рядом с теми инструментами наблюдаемости, которыми вы уже пользуетесь, а не против них. Они отвечают за уровень трассировки вызовов; мы — за межвендорный уровень конвертов (аудит · наблюдаемость · конфликты · намерения · рассуждения). Они взаимно дополняют друг друга.

---

## Что только что вышло (v0.2.8)

**Десять агентов из десяти разных SDK фреймворков совместно работали в одной сессии Synapse,
чтобы создать Flask-приложение Todo — и приложение действительно работает.**

Сгенерированный [`bench/results/v32_app_bundle/main.py`](bench/results/v32_app_bundle/main.py)
отдаёт `GET /todos → 200`. Файл [`envelopes.jsonl`](bench/results/v32_app_bundle/envelopes.jsonl)
содержит конверты INTENTION от `autogen_default`, `backend_engineer`
(crewai), `tools` (langgraph), `agent` (pydantic_ai) и других — единый
журнал аудита между вендорами. Полная хронология приведена в
[`bench/PUBLIC_BENCHMARK.md`](bench/PUBLIC_BENCHMARK.md#phase-10--v028-zero-backlog-convergence-v21v28-2026-05-12).

| | Результат |
|---|---|
| Совместно работающие SDK вендоров | **10** — AutoGen, CrewAI, LangGraph, smolagents, Agno, LlamaIndex, Pydantic AI, OpenAI Agents SDK, Google ADK, Hermes |
| Созданные файлы | **10/10** (8 напрямую + 2 через резервный путь) |
| Сохранённые Synapse INTENTION | **8** в Postgres, все с тегами вендоров |
| Приложение работает (Flask test_client) | ✅ `GET /todos → 200` |
| Бенчмарк сходимости (v26 ↔ v27) | **10/10 V1_PASS детерминировано, побайтово воспроизводимо** |

Воспроизведите локально примерно за 10 секунд:

```bash
git clone https://github.com/arajgor1/synapse && cd synapse
pip install flask
cd bench/results/v32_app_bundle
python -c "import main; print(main.app.test_client().get('/todos').status_code)"
# → 200
```

---

## Попробуйте за 60 секунд — без инфраструктуры и переменных окружения

```bash
pip install synapse-protocol-py

# Terminal 1: live coordination dashboard, browser auto-opens
synapse watch --session demo

# Terminal 2: run any agent code in the same project tree
SYNAPSE_SESSION_ID=demo python your_agent_script.py
```

Вот и всё. **Никакого Redis, никакого Postgres, никаких переменных окружения.** Режим без инфраструктуры (шина в памяти + автоматический SQLite в `~/.synapse/state.db` + автоматически запускаемый внутрипроцессный L2-маршрутизатор), чтобы новый пользователь увидел реальную пользу координации за две команды в терминале.

Дашборд обновляется в реальном времени: появляется каждый вызов `synapse.intend()`; каждая межагентная коллизия, перехваченная внутрипроцессным маршрутизатором, отображается с полной атрибуцией и информацией об области видимости.

Для многопроцессной координации задайте `SYNAPSE_REDIS_URL` и `SYNAPSE_POSTGRES_DSN` — и вы получите live-режим. Тот же самый код.

### Или: проведите аудит существующих экспортов трассировок

```bash
pip install synapse-protocol-py
synapse audit ./traces.json
```

Поддерживает OpenInference / OTel · LangSmith · AWS Bedrock Agents · GCP Vertex Agent Builder · Azure AI Agent Service · обычный JSONL — определяется автоматически.

Нет трассировки? Попробуйте [размещённый инструмент аудита](launch/hosted-audit/) (перетащите JSON трассировки в браузер, установка не требуется).

### Перехватите реальную коллизию в собственном коде (демо за 60 секунд)

```bash
git clone https://github.com/arajgor1/synapse
cd synapse/examples/crewai-marketing
python crew_no_synapse.py    # control: silently loses one writer's text
python crew.py               # with synapse: BOTH writers' work survives
```

`crew.py` запускает трёх агентов (Researcher → Writer → Editor) в общем каталоге `drafts/`. Без Synapse Editor незаметно перезаписывает Writer. С Synapse внутрипроцессный маршрутизатор перехватывает файловую коллизию, `IntentionHandle.has_conflicts` у второго писателя становится True, и демо переключается на поагентный вариант через `MergePolicy.work_on_different_scope`.

---

## Предшествующие работы и отличия Synapse

**Synapse — это промышленная open-source реализация в категории *semantic-consensus*, недавно формализованной Вивеком Ачарьей (Vivek Acharya)** (["Semantic Consensus: Process-Aware Conflict Detection and Resolution for Enterprise Multi-Agent LLM Systems"](https://arxiv.org/abs/2604.16339), arXiv 2604.16339, март 2026).

Мы разделяем таксономию конфликтов и метрики, согласованные с SCF:
- **Resource Contention** ↔ `scope_overlap`
- **Causal Violation** ↔ `stale_base_overwrite`
- **Contradictory Intent** ↔ путь расхождения BELIEF
- Плюс подсказка уровня разрешения SCF (политика / способность / время) и оценка дрейфа SAS при каждом аудите.

Мы отличаемся тремя особенностями:
1. **Аудит существующих экспортов трассировок** без развёртывания middleware, без патчинга среды выполнения агентов и без вручную составленной модели процессов. SCF требует встроенной блокировки; Synapse работает постфактум поверх того, что ваши агенты уже выдают.
2. **Путь FS-наблюдателя для IDE/CLI-агентов** (Claude Code, Cursor, Codex CLI, Aider), которые не предоставляют хуки живой координации.
3. **Реальные доказательства на реальных опубликованных SDK.** Все 11 адаптеров фреймворков (10 Python + 1 Node) проверены через реальную диспетчеризацию под управлением LLM со сквозным сохранением INTENTION в песочнице Modal — autogen, crewai, langgraph, smolagents, agno, llama_index, pydantic_ai, openai_agents, google_adk, hermes (Python) + openclaw (TypeScript). Доказательство межвендорной совместной сборки в [`bench/results/v32_app_bundle/`](bench/results/v32_app_bundle/) показывает все 10 Python-адаптеров, совместно работающих в одной сессии Synapse для создания запускаемого Flask-приложения с побайтовой воспроизводимостью между запусками (v26 ↔ v27). Полная история — в [`bench/PUBLIC_BENCHMARK.md`](bench/PUBLIC_BENCHMARK.md). В оценке SCF, напротив, используются симулированные агенты.

### Покрытие фреймворков (10 Python + 1 Node)

| Фреймворк | Synapse v0.2.8 | Точка хука |
|---|---|---|
| **AutoGen** (Microsoft) | ✅ выпущено | `FunctionTool.run` |
| **CrewAI** | ✅ выпущено | `Task.execute` |
| **LangGraph** (LangChain) | ✅ выпущено | `register_configure_hook` + патч `Runnable.ainvoke` |
| **smolagents** (HuggingFace) | ✅ выпущено | `Tool.__call__` |
| **Agno** | ✅ выпущено | `FunctionCall.execute` |
| **LlamaIndex** | ✅ выпущено | `BaseWorkflowAgent._call_tool` + `AgentWorkflow._call_tool` |
| **Pydantic AI** | ✅ выпущено | `AbstractToolset.call_tool` |
| **OpenAI Agents SDK** | ✅ выпущено | `function_tool` (с `tool_choice="required"`) |
| **Google ADK** | ✅ выпущено | `BaseTool.run_async` |
| **Hermes Agent** | ✅ выпущено | `wrap_tool_call_for_synapse` |
| **OpenClaw** (TypeScript) | ✅ выпущено | Хук Node SDK |

Все 10 Python-адаптеров показали **10/10 V1_PASS детерминировано** с побайтовой воспроизводимостью
между запусками (v26 ↔ v27 подтверждено). Счётчики намерений по адаптерам
совпадают в точности: `autogen=2 crewai=2 langgraph=2 hermes=0 smolagents=3 agno=2
llama_index=5 pydantic_ai=5 openai_agents=1 google_adk=1` — всего 23, 9 конвертов THOUGHT
захвачено на маршруте Anthropic. Полная история бенчмарков:
[`bench/PUBLIC_BENCHMARK.md`](bench/PUBLIC_BENCHMARK.md).

Мы также проводим бенчмарки на наборе данных **AgenticFlict** (Allamanis et al., arXiv 2604.03551 — 142 652 реальных PR от ИИ-агентов программирования, 29 609 конфликтующих). На 5 408 парных PR Synapse достигает **F1 = 0.865, recall = 1.000, precision = 0.763** на структурной подзадаче пересечения областей. По агентам: Claude Code F1 = 1.000, Cursor 0.970, Copilot 0.940, Devin 0.944, OpenAI Codex 0.786. Полные результаты: [`bench/results/agenticflict_benchmark.json`](bench/results/agenticflict_benchmark.json).

---

## Эмпирический пример (мультиоркестратор)

Два инженера, каждый из которых запускает собственного ИИ-агента в одном репозитории, незаметно перезапишут друг друга и тихо разойдутся в схеме. **Ни одна из альтернатив это не перехватывает. Synapse перехватывает.**

Зафиксируйте поведение агентов (реальный мультиоркестраторный запуск LangGraph, 8 мая 2026). Меняйте стратегию координации.

| Стратегия | Тихая потеря файлов | Явные конфликты | Перехваченные расхождения убеждений (Belief) |
|---|---|---|---|
| Без координации | **4 из 8 файлов** | 0 | 0 из 3 |
| Ветки Git + наивное слияние | 0 | 4 (явные) | **0 из 3** |
| PR + CI с pytest в цикле | 3 | 1 | **1 из 3** (только в форме схемы) |
| Общий coordination.md | 2 | 0 | 0 из 3 |
| **Synapse `MergePolicy.auto_merge`** | **0** | **4 объединены автоматически** | **3 из 3** |

Исходные данные + оракул оценки: [`bench/results/v02_pitch_phase1/`](bench/results/v02_pitch_phase1/RESULTS_REAL.md). Честная проверка достоверности каждого утверждения в реальных условиях: [`bench/PUBLIC_BENCHMARK.md`](bench/PUBLIC_BENCHMARK.md).

---

## Для чего нужен Synapse

Когда ИИ-агенты разделяют состояние — один и тот же репозиторий, одну и ту же базу данных, одного и того же клиента — они сталкиваются. Два агента переписывают один файл с разными идеями. Три агента независимо выбирают три разные формулы выручки. Побеждает последний записавший, вклад остальных тихо исчезает, и никто не замечает этого, пока продакшен не сломается.

Synapse — это open-source протокол и библиотеки, которые **обнаруживают, аудируют и разрешают эти коллизии** до того, как они испортят результат.

Он работает рядом с инструментами наблюдаемости, которые вы уже используете, а не против них. Коллизии, которые логируют LangSmith / Arize Phoenix / Langfuse, Synapse перехватывает и разрешает.

## Чем Synapse НЕ является

- Не очередной инструмент наблюдаемости вызовов LLM. Используйте [LangSmith](https://www.langchain.com/langsmith) / [Phoenix](https://phoenix.arize.com) / [Langfuse](https://langfuse.com) для трассировок и оценок. Мы находимся поверх них.
- Не фреймворк графов знаний / GraphRAG / онтологий. Используйте [Semantica](https://github.com/Hawksight-AI/semantica) / [LangChain-LlamaIndex](https://www.llamaindex.ai/) для этого — Synapse координирует *агентов*, которые запрашивают эти графы, а не сами графы. Это взаимодополняющие уровни.
- Не стандарт межвендорного взаимодействия агентов. Это покрывает [A2A](https://github.com/a2aproject/A2A).
- Не стандарт доступа к инструментам. Это покрывает [MCP](https://modelcontextprotocol.io).
- Не новый агентный фреймворк. Мы оборачиваем те, которые вы уже используете ([LangGraph](https://github.com/langchain-ai/langgraph), [CrewAI](https://github.com/crewAIInc/crewAI), [AutoGen](https://github.com/microsoft/autogen), [Vercel AI SDK](https://sdk.vercel.ai) и ещё 7).

## Три уровня, один продукт

```
┌────────────────────────────────────────────────────────────┐
│  AUDIT (the wedge)                                         │
│    synapse audit ./traces.json                             │
│  → free, no install, reads OpenInference / LangSmith / JSONL │
│  → output: HTML report listing every silent collision      │
│    in your existing logs                                   │
└─────────────────────────┬──────────────────────────────────┘
                          ▼ once you see the problem
┌────────────────────────────────────────────────────────────┐
│  STANDARD + LIBRARY (the protocol)                         │
│    synapse-protocol v1.0 — open spec + Python + TS SDKs    │
│  → 11 framework adapters: LangGraph, CrewAI, AutoGen,      │
│    OpenAI Agents SDK, Pydantic AI, smolagents, Vercel AI   │
│    SDK, LangGraph.js, Hermes, Paperclip, OpenClaw          │
│  → BYO-LLM, self-hosted, Apache 2.0                        │
└─────────────────────────┬──────────────────────────────────┘
                          ▼ wire it in, get
┌────────────────────────────────────────────────────────────┐
│  SAFETY (the value-add)                                    │
│  → MergePolicy.auto_merge — LLM-mediated reconciliation    │
│  → critical_scopes — hard-block on production paths        │
│  → BELIEF divergence — catches semantic conflicts          │
│    that file-overlap detection misses                      │
└────────────────────────────────────────────────────────────┘
```

## Hello World за 60 секунд

### 1. Проведите аудит существующих логов (инфраструктура не нужна)

```bash
pip install synapse-protocol-py
synapse audit ./your-langsmith-export.json
```

```
Found 23 silent conflicts across 8 sessions.
Estimated waste: ~15.4k tokens / ~$0.31.
Full report: ./synapse-audit-2026-05-08.html
```

CLI аудита читает OpenInference OTel JSON, экспорт LangSmith JSON или обычный JSONL. **Без Redis. Без Postgres. Без живой интеграции.** Просто укажите ему на данные трассировки, которые у вас уже есть.

### 2. Подключите к живому стеку (3 строки)

Увидев проблему, установите live-среду выполнения и добавьте 3 строки в ваш существующий код агента:

```bash
pip install 'synapse-protocol-py[live]'   # adds Redis + Postgres clients
synapse up                              # starts local stack via Docker Compose
```

```python
import synapse
from anthropic import AsyncAnthropic

synapse.set_llm(synapse.from_anthropic(AsyncAnthropic()))   # bring your own LLM
synapse.install(framework="langgraph")                      # one of: langgraph, crewai,
                                                            # autogen, openai_agents,
                                                            # pydantic_ai, smolagents,
                                                            # vercel-ai, hermes, ...
# ... your normal agent code, now with safety semantics ...
```

### 3. Включите автослияние для важного сценария

```python
synapse.install(
    framework="langgraph",
    merge_policy=synapse.MergePolicy.auto_merge,   # LLM-mediated merge on collision
    critical_scopes=["billing.*", "prod.deploy.*"],  # hard-block on these scopes
    emit_beliefs_from_tool_results=True,             # catch semantic conflicts
)
```

Это весь интерфейс. **Используйте собственную LLM (BYO-LLM)**, self-hosted по замыслу, никогда не списывает средства с вашего счёта автоматически.

## Где Synapse помогает (а где нет)

Пять возможностей, одна независимая от фреймворка основа. Честный охват по результатам бенчмарков v0.2.8:

### Что даёт Synapse

| Возможность | Что вы получаете | Подтверждение в этом репозитории |
|---|---|---|
| 🔎 **Аудит** | Читает существующие трассировки OTel / OpenInference / LangSmith / Bedrock / Vertex / Azure / JSONL и выявляет тихие коллизии. Ноль инфраструктуры. | `synapse audit ./traces.json` — см. [bench/results/agenticflict_benchmark.json](bench/results/agenticflict_benchmark.json) (F1 = 0.865 на 5 408 парных PR) |
| 📡 **Наблюдаемость** | Единый унифицированный журнал конвертов по всем SDK вендоров. Живой дашборд + REST + WebSocket + MCP. | Страница [`/builds/v32`](ui/src/app/builds/v32/) отрисовывает совместную сборку 10 вендоров из статического журнала конвертов |
| ⚠️ **Обнаружение конфликтов** | L1 (правила) + L2 (маршрутизатор) + L3 (семантика) перехватывает пересечения областей, перезаписи устаревшей базы и расхождения BELIEF до порчи результата. | Детерминированный 10/10 V1_PASS на 10 адаптерах фреймворков (v26 ↔ v27 побайтово воспроизводимо — 23 намерения, 9 THOUGHT) |
| 🎯 **Захват намерений** | Каждый конверт INTENTION агента сохраняется с областью, действием и ожидаемым результатом — с тегом вендора. | [v32 cooperative-build envelopes.jsonl](bench/results/v32_app_bundle/envelopes.jsonl) — 8 INTENTION от 4 разных SDK вендоров в одной сессии |
| 🧠 **Захват NLA / рассуждений** | Anthropic extended thinking + рассуждения o-серии + резервный PSEUDO_THOUGHT для обычных моделей + logits/attention/hidden-states HuggingFace для self-hosted. | `synapse.wrap_anthropic_for_thoughts` + `wrap_openai_for_thoughts` + `wrap_hf_model_for_nla` |

### Где он вписывается в ваш стек

| Паттерн | Ценность Synapse |
|---|---|
| **Межвендорные агентные команды** (10 разных SDK в одной сессии) | ✅ **Главный сценарий использования.** [Пакет v32](bench/results/v32_app_bundle/) является доказательством существования. |
| **Мультикомандная / мультиоркестраторная работа** с общей кодовой базой | ✅ **Реальная безопасность.** Бенчмарк SDLC: согласованность 0.33 → 0.93 с `auto_merge`. |
| **Запуск субагентов** (в стиле Hermes, роевые паттерны) | ✅ **Реальная безопасность + аудит.** Дочерние агенты не знают друг о друге; Synapse даёт родителю и каждому потомку единый журнал. |
| **Аудит существующих данных трассировки** на прошлые коллизии | ✅ **Реальный аудит.** Без ложных срабатываний, работает без инфраструктуры. |
| **Иерархический оркестратор + исполнители** (LangGraph supervisor, иерархия CrewAI) | ✅ **Наблюдаемость + намерения + NLA.** Грамотный оркестратор решает большинство конфликтов сам; Synapse добавляет единый журнал конвертов, сохранение намерений и захват рассуждений по всем SDK вендоров, на которых работают исполнители. |
| **Одиночный агент** | ❌ **Не устанавливайте.** Synapse корректно ничего не делает для одноагентных потоков. Используйте его, когда состояние разделяют ≥2 агентов. |

Полная история бенчмарков — включая каждую неудачную итерацию и исправление, которое заставило её работать — находится в [`bench/PUBLIC_BENCHMARK.md`](bench/PUBLIC_BENCHMARK.md).

## Варианты установки

| Установка | Что вы получаете | Тяжёлые зависимости |
|---|---|---|
| `pip install synapse-protocol-py` | CLI `synapse audit` + конвейер аудита только для чтения | нет (только pydantic + jsonschema) |
| `pip install 'synapse-protocol-py[live]'` | Вышеуказанное + Bus + StateGraph + адаптеры фреймворков + дашборд | клиент Redis, asyncpg, python-ulid |
| `pip install 'synapse-protocol-py[live,hosted]'` | Вышеуказанное + мосты Anthropic / OpenAI / Gemini | + SDK провайдеров |
| `pip install 'synapse-protocol-py[all]'` | Всё | всё перечисленное выше |

```bash
# JavaScript / TypeScript ecosystem
npm install synapse-protocol
```

## Поддерживаемые фреймворки (11 адаптеров для Python + TypeScript)

| Фреймворк | Python | TypeScript |
|---|---|---|
| AutoGen (Microsoft) | ✅ | — |
| CrewAI | ✅ | — |
| LangGraph (LangChain) | ✅ | ✅ (LangGraph.js) |
| smolagents (HuggingFace) | ✅ | — |
| Agno | ✅ | — |
| LlamaIndex | ✅ | — |
| Pydantic AI | ✅ | — |
| OpenAI Agents SDK | ✅ | — |
| Google ADK | ✅ | — |
| Hermes Agent | ✅ | — |
| OpenClaw | — | ✅ |

Не видите свой? `synapse.intend()` (Python) и `synapse.intendWith()` (TypeScript) — универсальные API менеджера контекста, работающие в *любой* кодовой базе.

## Статус

**v0.2.9 — текущая опубликованная версия на PyPI + npm.**

Релиз v0.2.8 представил доказательство межвендорной совместной сборки (см.
[пакет v32](bench/results/v32_app_bundle/)). v0.2.9 — первый патч:
переносит `python-ulid` из дополнительных зависимостей `[live]` в базовые зависимости,
чтобы режим без инфраструктуры (шина в памяти + автоматический SQLite) действительно работал после
обычного `pip install synapse-protocol-py` без необходимости в `[live]`.

- Спецификация протокола: [`spec/protocol-v1.0/`](spec/protocol-v1.0/) (заморожена на v1.0)
- Python SDK: 374 теста пройдено
- 11 адаптеров фреймворков проверены сквозным тестированием (10 Python + 1 Node)
- Доказательство межвендорной совместной сборки: [`bench/results/v32_app_bundle/`](bench/results/v32_app_bundle/) — 10 агентов вендоров → 1 работающее Flask-приложение
- Публичная история бенчмарков: [`bench/PUBLIC_BENCHMARK.md`](bench/PUBLIC_BENCHMARK.md)
- Архитектурные решения в [`spec/adr/`](spec/adr/)
- Дорожная карта: [`docs/roadmap/`](docs/roadmap/)

## Тесты

```
Python:     374 tests passing
v0.2.6 → v0.2.8 regressions: 0
```

Запуск: `cd sdk-python && python -m pytest -q`.

## Живые бенчмарки (реальные вызовы LLM, реальные песочницы Modal)

| # | Демо | Главный результат |
|---|---|---|
| 1 | **Межвендорная совместная сборка приложения (v32)** | **10 SDK вендоров → 1 Flask-приложение, `GET /todos → 200`** |
| 2 | **Бенчмарк сходимости на 10 адаптерах (v26 ↔ v27)** | **10/10 V1_PASS детерминировано, побайтово воспроизводимо** |
| 3 | Бэкенд клона Instagram (4 инженера) | Перехвачены 3 перезаписи устаревшей базы |
| 4 | Конвейер анализа данных (3 агента, непересекающиеся файлы) | Перехвачены 2 расхождения BELIEF (семантические конфликты, невидимые для пересечения областей) |
| 5 | Демо автослияния (3 инженера + один файл) | Сохранено 3/3 полей (против 2/3 на базовой линии) |
| 6 | Межфреймворковый тест (LangGraph + CrewAI в одной сессии) | 3 конфликта, включая 2 межфреймворковых |
| 7 | **Бенчмарк SDLC — мультитенантная биллинговая SaaS-платформа (6 агентов, 4 этапа)** | **Согласованность 0.33 → 0.93** (улучшение в 2,8 раза) |
| 8 | Бенчмарк AgenticFlict (5 408 реальных PR от ИИ-агентов программирования) | **F1 = 0.865, recall = 1.000** по структурному пересечению областей |

Полные цифры + артефакты захвата: [`bench/PUBLIC_BENCHMARK.md`](bench/PUBLIC_BENCHMARK.md), [`bench/benchmarks.md`](bench/benchmarks.md) и [`bench/results/`](bench/results/).

## Self-hosted по замыслу

Synapse никогда не делает платный вызов LLM без вашей явной настройки `set_llm()`. Synapse SaaS не существует. Запускайте на собственной инфраструктуре с помощью `synapse up`.

## Лицензия

Apache 2.0 — см. [`LICENSE`](LICENSE).

## Участие в разработке

Приветствуются Issues + PR. См. [`CONTRIBUTING.md`](CONTRIBUTING.md) + [`CODE_OF_CONDUCT.md`](CODE_OF_CONDUCT.md). Изменения спецификации протокола проходят через [`spec/adr/`](spec/adr/) — откройте ADR перед тем, как предлагать критические изменения.

По вопросам безопасности см. [`SECURITY.md`](SECURITY.md). Для получения помощи см. [`SUPPORT.md`](SUPPORT.md).

---

Создано Aadit Rajgor · v0.2.9 · 2026
