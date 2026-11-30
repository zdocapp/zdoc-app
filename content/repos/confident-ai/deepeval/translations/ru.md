<p align="center">
    <picture>
        <source media="(prefers-color-scheme: dark)" srcset="assets/hero/wordmark-dark.svg">
        <img alt="DeepEval." src="assets/hero/wordmark-light.svg" width="520">
    </picture>
</p>

<p align="center">
    <h1 align="center">Фреймворк оценки LLM</h1>
</p>

<p align="center">
<a href="https://trendshift.io/repositories/5917" target="_blank"><img src="https://trendshift.io/api/badge/repositories/5917" alt="confident-ai%2Fdeepeval | Trendshift" style="width: 250px; height: 55px;" width="250" height="55"/></a>
</p>

<p align="center">
    <a href="https://discord.gg/3SEyvpgu2f">
        <img alt="discord-invite" src="https://dcbadge.limes.pink/api/server/3SEyvpgu2f?style=flat">
    </a>
    <a href="https://www.reddit.com/r/deepeval/">
        <img alt="reddit-community" src="https://img.shields.io/badge/Reddit-r%2Fdeepeval-FF4500?logo=reddit&logoColor=white">
    </a>
</p>

<h4 align="center">
    <p>
        <a href="https://deepeval.com/docs/getting-started?utm_source=GitHub">Документация</a> |
        <a href="#-metrics-and-features">Метрики и возможности</a> |
        <a href="#-quickstart">Быстрый старт</a> |
        <a href="#-integrations">Интеграции</a> |
        <a href="https://www.confident-ai.com?utm_source=deepeval&utm_medium=github&utm_content=header_nav&ref_page=github/readme">Confident AI</a>
    <p>
</h4>

<p align="center">
    <a href="https://github.com/confident-ai/deepeval/releases">
        <img alt="GitHub release" src="https://img.shields.io/github/release/confident-ai/deepeval.svg?color=violet">
    </a>
    <a href="https://colab.research.google.com/drive/1PPxYEBa6eu__LquGoFFJZkhYgWVYE6kh?usp=sharing">
        <img alt="Попробовать быстрый старт в Colab" src="https://colab.research.google.com/assets/colab-badge.svg">
    </a>
    <a href="https://github.com/confident-ai/deepeval/blob/master/LICENSE.md">
        <img alt="License" src="https://img.shields.io/github/license/confident-ai/deepeval.svg?color=yellow">
    </a>
    <a href="https://x.com/deepeval">
        <img alt="Twitter Follow" src="https://img.shields.io/twitter/follow/deepeval?style=social&logo=x">
    </a>
</p>

<p align="center">
    <!-- Keep these links. Translations will automatically update with the README. -->
    <a href="https://www.readme-i18n.com/confident-ai/deepeval?lang=de">Deutsch</a> | 
    <a href="https://www.readme-i18n.com/confident-ai/deepeval?lang=es">Español</a> | 
    <a href="https://www.readme-i18n.com/confident-ai/deepeval?lang=fr">français</a> | 
    <a href="https://www.readme-i18n.com/confident-ai/deepeval?lang=ja">日本語</a> | 
    <a href="https://www.readme-i18n.com/confident-ai/deepeval?lang=ko">한국어</a> | 
    <a href="https://www.readme-i18n.com/confident-ai/deepeval?lang=pt">Português</a> | 
    <a href="https://www.readme-i18n.com/confident-ai/deepeval?lang=ru">Русский</a> | 
    <a href="https://www.readme-i18n.com/confident-ai/deepeval?lang=zh">中文</a>
</p>

**DeepEval** — это простой в использовании фреймворк с открытым исходным кодом для оценки систем на базе больших языковых моделей (LLM). Он похож на Pytest, но создан специально для модульного тестирования LLM-приложений. DeepEval включает новейшие исследования для проведения оценок с помощью таких метрик, как G-Eval, task completion, answer relevancy, hallucination и др., используя подход LLM-as-a-judge и другие NLP-модели, работающие **локально на вашей машине**.

Независимо от того, создаёте ли вы ИИ-агентов, голосовых агентов, многоходовых чат-ботов, RAG-пайплайны или любые другие решения на базе LangChain или OpenAI — DeepEval подойдёт для ваших задач. С его помощью можно легко оценивать:

- **LLM-приложения целиком (end-to-end)** как чёрные ящики
- **Полные траектории ИИ-агентов** на каждом шаге принятия решений и действий
- **Отдельные шаги ИИ-агентов**, такие как вызовы LLM, использование инструментов, поиск (retrieval) и передача управления субагентам

Используйте эти оценки для подбора оптимальных моделей, промптов и архитектуры, повышения качества ИИ, предотвращения дрейфа промптов (prompt drifting) или уверенного перехода с OpenAI на Claude.

> Jev теперь доступен в DeepEval — как в существующих метриках, так и в новейшем [JevEval.](https://deepeval.com/docs/metrics-jev-eval)

> [!IMPORTANT]
> Если вы уже в продакшене, [Confident AI](https://www.confident-ai.com?utm_source=deepeval&utm_medium=github&utm_content=signup_callout&ref_page=github/readme) выявляет сбойные трассы ещё до того, как кто-то написал для них оценку, группирует их по режимам сбоев и превращает в вашу следующую оценку.
>
> ![Демонстрационная GIF](assets/demo.gif)

<br />

# 🔥 Метрики и возможности

- 📐 Широкий набор готовых к использованию метрик оценки LLM (все с пояснениями), работающих на базе **ЛЮБОЙ** выбранной вами LLM, статистических методов или NLP-моделей, запускаемых **локально на вашей машине**, для любых сценариев использования:

  - **Пользовательские универсальные метрики:**

    - [JevEval](https://deepeval.com/docs/metrics-jev-eval) — пользовательская метрика, оцениваемая моделью Jev (моделью System One, отвечающей на ваши вопросы калиброванными вероятностями вместо сгенерированного текста)
    - [G-Eval](https://deepeval.com/docs/metrics-llm-evals) — основанная на исследованиях метрика LLM-as-a-judge для оценки по любым пользовательским критериям с точностью, близкой к человеческой
    - [DAG](https://deepeval.com/docs/metrics-dag) — графовый детерминированный конструктор метрик LLM-as-a-judge в DeepEval

  - <details>
    <summary><b>Метрики ИИ-агентов</b></summary>

    - [Task Completion](https://deepeval.com/docs/metrics-task-completion) — оценивает, выполнил ли ИИ-агент поставленную цель
    - [Tool Correctness](https://deepeval.com/docs/metrics-tool-correctness) — проверяет, были ли вызваны правильные инструменты с правильными аргументами
    - [Goal Accuracy](https://deepeval.com/docs/metrics-goal-accuracy) — измеряет, насколько точно агент достиг намеченной цели
    - [Step Efficiency](https://deepeval.com/docs/metrics-step-efficiency) — оценивает, совершал ли агент лишние шаги
    - [Plan Adherence](https://deepeval.com/docs/metrics-plan-adherence) — проверяет, следовал ли агент ожидаемому плану
    - [Plan Quality](https://deepeval.com/docs/metrics-plan-quality) — оценивает качество плана агента
    - [Tool Use](https://deepeval.com/docs/metrics-tool-use) — измеряет качество использования инструментов
    - [Argument Correctness](https://deepeval.com/docs/metrics-argument-correctness) — проверяет корректность аргументов вызовов инструментов

    </details>

  - <details>
    <summary><b>Метрики голосовых агентов</b></summary>

    - [Agent Responsiveness](https://deepeval.com/docs/metrics-agent-responsiveness) — проверяет, ответил ли голосовой агент на обращение
    - [Turn-Taking Naturalness](https://deepeval.com/docs/metrics-turn-taking-naturalness) — измеряет задержку ответа и перебивания на протяжении звонка
    - [Voice Naturalness](https://deepeval.com/docs/metrics-voice-naturalness) — оценивает, насколько естественно звучит голосовой агент
    - [Transcription Accuracy](https://deepeval.com/docs/metrics-transcription-accuracy) — проверяет, правильно ли система распознавания речи агента услышала звонящего
    - [Audio Glitch](https://deepeval.com/docs/metrics-audio-glitch) — обнаруживает аудиоартефакты в речи голосового агента

    </details>

  - <details>
    <summary><b>Многоходовые метрики</b></summary>

    - [Knowledge Retention](https://deepeval.com/docs/metrics-knowledge-retention) — оценивает, сохраняет ли чат-бот фактическую информацию на протяжении всего диалога
    - [Conversation Completeness](https://deepeval.com/docs/metrics-conversation-completeness) — измеряет, удовлетворяет ли чат-бот потребности пользователя на протяжении всего диалога
    - [Turn Relevancy](https://deepeval.com/docs/metrics-turn-relevancy) — оценивает, генерирует ли чат-бот стабильно релевантные ответы на протяжении диалога
    - [Turn Faithfulness](https://deepeval.com/docs/metrics-turn-faithfulness) — проверяет, опираются ли ответы чат-бота на факты из контекста поиска на всех ходах диалога
    - [Role Adherence](https://deepeval.com/docs/metrics-role-adherence) — оценивает, придерживается ли чат-бот назначенной роли на протяжении всего диалога

    </details>

  - <details>
    <summary><b>RAG-метрики</b></summary>

    - [Answer Relevancy](https://deepeval.com/docs/metrics-answer-relevancy) — измеряет, насколько ответ релевантен входному запросу
    - [Faithfulness](https://deepeval.com/docs/metrics-faithfulness) — оценивает, соответствует ли вывод RAG-пайплайна фактам из контекста поиска
    - [Contextual Recall](https://deepeval.com/docs/metrics-contextual-recall) — измеряет, насколько хорошо контекст поиска RAG-пайплайна согласуется с ожидаемым выводом
    - [Contextual Precision](https://deepeval.com/docs/metrics-contextual-precision) — оценивает, ранжируются ли релевантные узлы в контексте поиска RAG-пайплайна выше остальных
    - [Contextual Relevancy](https://deepeval.com/docs/metrics-contextual-relevancy) — измеряет общую релевантность контекста поиска RAG-пайплайна входному запросу
    - [RAGAS](https://deepeval.com/docs/metrics-ragas) — среднее значение answer relevancy, faithfulness, contextual precision и contextual recall

    </details>

  - <details>
    <summary><b>MCP-метрики</b></summary>

    - [MCP Task Completion](https://deepeval.com/docs/metrics-mcp-task-completion) — оценивает, насколько эффективно агент на базе MCP выполняет задачу
    - [MCP Use](https://deepeval.com/docs/metrics-mcp-use) — измеряет, насколько эффективно агент использует доступные MCP-серверы
    - [Multi-Turn MCP Use](https://deepeval.com/docs/metrics-multi-turn-mcp-use) — оценивает использование MCP-серверов на протяжении ходов диалога

    </details>

  - <details>
    <summary><b>Мультимодальные метрики</b></summary>

    - [Text to Image](https://deepeval.com/docs/multimodal-metrics-text-to-image) — оценивает качество генерации изображений на основе семантической согласованности и перцептивного качества
    - [Image Editing](https://deepeval.com/docs/multimodal-metrics-image-editing) — оценивает качество редактирования изображений на основе семантической согласованности и перцептивного качества
    - [Image Coherence](https://deepeval.com/docs/multimodal-metrics-image-coherence) — измеряет, насколько хорошо изображения соответствуют сопутствующему тексту
    - [Image Helpfulness](https://deepeval.com/docs/multimodal-metrics-image-helpfulness) — оценивает, насколько эффективно изображения помогают пользователю понять текст
    - [Image Reference](https://deepeval.com/docs/multimodal-metrics-image-reference) — оценивает, насколько точно сопутствующий текст ссылается на изображения или объясняет их

    </details>

  - <details>
    <summary><b>Прочие метрики</b></summary>

    - [Hallucination](https://deepeval.com/docs/metrics-hallucination) — проверяет, генерирует ли LLM фактически верную информацию относительно предоставленного контекста
    - [Summarization](https://deepeval.com/docs/metrics-summarization) — оценивает, являются ли резюме фактически точными и содержат ли необходимые детали
    - [Bias](https://deepeval.com/docs/metrics-bias) — выявляет гендерную, расовую или политическую предвзятость в выводах LLM
    - [Toxicity](https://deepeval.com/docs/metrics-toxicity) — оценивает токсичность в выводах LLM
    - [JSON Correctness](https://deepeval.com/docs/metrics-json-correctness) — проверяет, соответствует ли вывод ожидаемой JSON-схеме
    - [Prompt Alignment](https://deepeval.com/docs/metrics-prompt-alignment) — измеряет, соответствует ли вывод инструкциям в шаблоне промпта

    </details>

- 🎯 Поддерживает оценку LLM как целиком (end-to-end), так и на уровне отдельных компонентов.
- 🧩 Создавайте собственные пользовательские метрики, которые автоматически интегрируются в экосистему DeepEval.
- 🔮 Генерируйте одно- и многоходовые синтетические наборы данных и симулируйте живые голосовые звонки к вашему голосовому агенту.
- 🔗 Бесшовно интегрируется с **ЛЮБОЙ** CI/CD-средой.
- 🧬 Автоматически оптимизируйте промпты на основе результатов оценки.
- 🏆 Легко тестируйте **ЛЮБУЮ** LLM на популярных бенчмарках менее чем в [10 строках кода](https://deepeval.com/docs/benchmarks-introduction?utm_source=GitHub), включая MMLU, HellaSwag, DROP, BIG-Bench Hard, TruthfulQA, HumanEval, GSM8K.

<br />

# 🔌 Интеграции

DeepEval подключается к любому LLM-фреймворку — OpenAI Agents, LangChain, CrewAI и др. — и к голосовым стекам, таким как Vapi, ElevenLabs, LiveKit и Pipecat. Эти же трассы можно отправлять в **Confident AI** после запуска в продакшене, где оценки выполняются на каждой рабочей трассе.

## Фреймворки

- [LangChain](https://www.deepeval.com/integrations/frameworks/langchain?utm_source=GitHub) — оценка приложений LangChain с помощью callback-обработчика
- [LangGraph](https://www.deepeval.com/integrations/frameworks/langgraph?utm_source=GitHub) — оценка агентов LangGraph с помощью callback-обработчика
- [Pydantic AI](https://www.deepeval.com/integrations/frameworks/pydanticai?utm_source=GitHub) — оценка агентов Pydantic AI с типобезопасной валидацией
- [CrewAI](https://www.deepeval.com/integrations/frameworks/crewai?utm_source=GitHub) — оценка мультиагентных систем CrewAI
- [Anthropic](https://www.deepeval.com/integrations/frameworks/anthropic?utm_source=GitHub) — оценка и трассировка приложений Claude через обёртку клиента
- [AWS AgentCore](https://www.deepeval.com/integrations/frameworks/agentcore?utm_source=GitHub) — оценка агентов, развёрнутых на Amazon AgentCore
- [Google ADK](https://www.deepeval.com/integrations/frameworks/google-adk?utm_source=GitHub) — оценка агентов Google ADK и мультиагентных рабочих процессов
- [AI SDK](https://www.deepeval.com/integrations/frameworks/ai-sdk?utm_source=GitHub) — оценка генераций AI SDK и траекторий циклов вызова инструментов
- [Mastra](https://www.deepeval.com/integrations/frameworks/mastra?utm_source=GitHub) — оценка агентов и рабочих процессов Mastra со встроенной трассировкой
- [OpenAI](https://www.deepeval.com/integrations/frameworks/openai?utm_source=GitHub) — оценка и трассировка приложений OpenAI через обёртку клиента
- [OpenAI Agents](https://www.deepeval.com/integrations/frameworks/openai-agents?utm_source=GitHub) — сквозная оценка OpenAI Agents менее чем за минуту
- [LlamaIndex](https://www.deepeval.com/integrations/frameworks/llamaindex?utm_source=GitHub) — оценка ИИ-агентов и RAG-приложений на базе LlamaIndex

## Коннекторы голосовых агентов

- [Vapi](https://www.deepeval.com/integrations/voice-agent-connectors/vapi?utm_source=GitHub) — симуляция звонков к ассистенту Vapi через WebSocket-транспорт
- [ElevenLabs](https://www.deepeval.com/integrations/voice-agent-connectors/elevenlabs?utm_source=GitHub) — симуляция звонков к разговорному агенту ElevenLabs
- [LiveKit](https://www.deepeval.com/integrations/voice-agent-connectors/livekit?utm_source=GitHub) — подключение к комнате LiveKit вашего агента и обмен аудио по WebRTC
- [Pipecat](https://www.deepeval.com/integrations/voice-agent-connectors/pipecat?utm_source=GitHub) — подключение к пайплайну Pipecat через WebSocket-транспорт

## ☁️ Платформа + Экосистема

[Confident AI](https://www.confident-ai.com?utm_source=deepeval&utm_medium=github&utm_content=platform_section&ref_page=github/readme) — это мониторинг ИИ для приложений в продакшене. DeepEval проверяет то, что вы знаете, что нужно проверить до релиза; Confident AI находит то, о чём вы не подумали, не завися от модели или фреймворка.

- Сбойные трассы выявляются до того, как кто-то написал для них оценку, группируются по режимам сбоев с учётом тональности и поведения пользователей по трассам.
- Сбойные трассы направляются нужным разметчикам и превращаются в эталоны (goldens), благодаря чему инциденты в продакшене становятся вашей следующей оценкой.
- Для корпоративных команд — единая система качества ИИ: оценки, мониторинг, разметка человеком, нативная наблюдаемость голоса и управление релизами через гейты.
- Предпочитаете оставаться в редакторе? Анализируйте сбойные трассы и загружайте собранные из них наборы данных в Claude Code или Cursor через [MCP-сервер](https://github.com/confident-ai/confident-mcp-server) от Confident AI.

<p align="center">
  <img src="assets/confident-mcp-architecture.png" alt="Архитектура MCP Confident AI" width="500">
</p>

<br />

# 🤖 Быстрый старт для Vibe-Coder

Хотите, чтобы ваш coding-агент добавил оценки и исправил сбои за вас? Установите навык DeepEval, укажите его на вашего ИИ-агента, голосового агента, многоходового чат-бота, RAG-пайплайн или любое другое LLM-приложение и попросите сгенерировать набор данных, написать набор тестов, запустить `deepeval test run` и итерировать по проваленным метрикам.

[Начните с 5-минутного руководства для vibe-coder](https://deepeval.com/docs/vibe-coder-quickstart?utm_source=GitHub).

<br />

# 🚀 Быстрый старт для разработчиков

Предположим, ваше LLM-приложение — это ИИ-агент поддержки клиентов; вот как DeepEval поможет протестировать то, что вы создали.

## Установка

DeepEval работает с **Python>=3.10+**.

```
pip install -U deepeval
```

## Создайте аккаунт (настоятельно рекомендуется)

Использование платформы `deepeval` позволит вам генерировать общедоступные отчёты о тестировании в облаке. Это бесплатно, не требует дополнительного кода для настройки, и мы настоятельно рекомендуем попробовать.

Для входа выполните:

```
deepeval login
```

Следуйте инструкциям в CLI для создания аккаунта, скопируйте свой API-ключ и вставьте его в CLI. Все тестовые случаи будут автоматически сохраняться в журнал (подробнее о конфиденциальности данных — [здесь](https://deepeval.com/docs/data-privacy?utm_source=GitHub)).

## Напишите свой первый тест-кейс

Создайте файл теста:

```bash
touch test_ai_agent.py
```

Откройте `test_ai_agent.py` и напишите свой первый тест-кейс для проведения **сквозной (end-to-end)** оценки с помощью DeepEval, который рассматривает ваше LLM-приложение как чёрный ящик:

```python
import pytest
from deepeval import assert_test
from deepeval.metrics import GEval
from deepeval.test_case import LLMTestCase, SingleTurnParams

def test_case():
    correctness_metric = GEval(
        name="Correctness",
        criteria="Determine if the 'actual output' is correct based on the 'expected output'.",
        evaluation_params=[SingleTurnParams.ACTUAL_OUTPUT, SingleTurnParams.EXPECTED_OUTPUT],
        threshold=0.5
    )
    test_case = LLMTestCase(
        input="What if these shoes don't fit?",
        # Replace this with the actual output from your LLM application
        actual_output="You have 30 days to get a full refund at no extra cost.",
        expected_output="We offer a 30-day full refund at no extra costs.",
    )
    assert_test(test_case, [correctness_metric])
```

Задайте ваш `OPENAI_API_KEY` как переменную окружения (вы также можете проводить оценку с использованием собственной пользовательской модели, подробнее в [этом разделе нашей документации](https://deepeval.com/docs/metrics-introduction#using-a-custom-llm?utm_source=GitHub)):

```
export OPENAI_API_KEY="..."
```

И наконец, запустите `test_ai_agent.py` в CLI:

```
deepeval test run test_ai_agent.py
```

**Поздравляем! Ваш тест-кейс должен был пройти ✅** Давайте разберём, что произошло.

- Переменная `input` имитирует ввод пользователя, а `actual_output` — это заполнитель для того, что ваше приложение должно выдать на основе этого ввода.
- Переменная `expected_output` представляет идеальный ответ для заданного `input`, а [`GEval`](https://deepeval.com/docs/metrics-llm-evals) — это основанная на исследованиях метрика от `deepeval`, позволяющая оценивать выводы LLM по любым пользовательским критериям с точностью, близкой к человеческой.
- В этом примере критерий `criteria` метрики — корректность `actual_output` относительно предоставленного `expected_output`.
- Все оценки метрик находятся в диапазоне от 0 до 1, где `threshold=0.5` в конечном итоге определяет, пройден ли тест.

Подробности читайте в [нашей документации](https://deepeval.com/docs/getting-started?utm_source=GitHub)!

<br />

## Оценки с полной трассируемостью

Используйте `evals_iterator()`, чтобы прогнать один и тот же набор данных через ваше приложение — независимо от того, инструментируете ли вы его вручную или через одну из интеграций фреймворков DeepEval. Поскольку трассировка фиксирует упорядоченную последовательность решений модели, вызовов инструментов и промежуточных шагов, вы можете запускать [оценки на основе траектории](https://deepeval.com/docs/evaluation-trajectory-based-llm-evals?utm_source=GitHub) по всему пути, который проходит ваш ИИ-агент.

Вот пример ручной инструментации:

```python
from deepeval.tracing import observe, update_current_span
from deepeval.test_case import LLMTestCase
from deepeval.metrics import TaskCompletionMetric

@observe()
def inner_component(input: str):
    output = "result"
    update_current_span(test_case=LLMTestCase(input=input, actual_output=output))
    return output

@observe()
def app(input: str):
    return inner_component(input)

# This metric evaluates the complete trajectory captured for this run.
for golden in dataset.evals_iterator(metrics=[TaskCompletionMetric()]):
    app(golden.input)
```

<details>
<summary><b>OpenAI</b></summary>

```python
from deepeval.openai import OpenAI
from deepeval.tracing import trace
from deepeval.metrics import TaskCompletionMetric

client = OpenAI()

# This metric evaluates the complete trajectory captured for this run.
for golden in dataset.evals_iterator():
    with trace(metrics=[TaskCompletionMetric()]):
        client.chat.completions.create(
            model="gpt-4o",
            messages=[{"role": "user", "content": golden.input}],
        )
```

</details>

<details>
<summary><b>OpenAI Agents</b></summary>

```python
from agents import Runner
from deepeval.metrics import TaskCompletionMetric

# This metric evaluates the complete trajectory captured for this run.
for golden in dataset.evals_iterator(metrics=[TaskCompletionMetric()]):
    Runner.run_sync(agent, golden.input)
```

</details>

<details>
<summary><b>AI SDK (TypeScript)</b></summary>

```typescript
import { generateText } from "ai";
import { configureAiSdkTracing } from "deepeval/integrations/ai-sdk";
import { TaskCompletionMetric } from "deepeval/metrics";

const tracer = configureAiSdkTracing({ name: "my-agent" });

const ask = (input: string) =>
  generateText({
    model,
    prompt: input,
    experimental_telemetry: { isEnabled: true, tracer },
  });

// This metric evaluates the complete trajectory captured for this run.
for await (const golden of dataset.evalsIterator({
  metrics: [new TaskCompletionMetric()],
})) {
  await ask(golden.input);
}
```

</details>

<details>
<summary><b>Mastra (TypeScript)</b></summary>

```typescript
import { Mastra } from "@mastra/core/mastra";
import { Observability } from "@mastra/observability";
import { DeepEvalExporter } from "deepeval/integrations/mastra";
import { TaskCompletionMetric } from "deepeval/metrics";

const mastra = new Mastra({
  agents: { agent },
  observability: new Observability({
    configs: {
      deepeval: { exporters: [new DeepEvalExporter()] },
    },
  }),
});

// This metric evaluates the complete trajectory captured for this run.
for await (const golden of dataset.evalsIterator({
  metrics: [new TaskCompletionMetric()],
})) {
  await mastra.getAgent("agent").generate(golden.input);
}
```

</details>

<details>
<summary><b>Anthropic</b></summary>

```python
from deepeval.anthropic import Anthropic
from deepeval.tracing import trace
from deepeval.metrics import TaskCompletionMetric

client = Anthropic()

# This metric evaluates the complete trajectory captured for this run.
for golden in dataset.evals_iterator():
    with trace(metrics=[TaskCompletionMetric()]):
        client.messages.create(
            model="claude-sonnet-4-5",
            max_tokens=1024,
            messages=[{"role": "user", "content": golden.input}],
        )
```

</details>

<details>
<summary><b>LangChain</b></summary>

```python
from deepeval.integrations.langchain import CallbackHandler
from deepeval.metrics import TaskCompletionMetric

# This metric evaluates the complete trajectory captured for this run.
for golden in dataset.evals_iterator():
    llm.invoke(
        golden.input,
        config={"callbacks": [CallbackHandler(metrics=[TaskCompletionMetric()])]},
    )
```

</details>

<details>
<summary><b>LangGraph</b></summary>

```python
from deepeval.integrations.langchain import CallbackHandler
from deepeval.metrics import TaskCompletionMetric

# This metric evaluates the complete trajectory captured for this run.
for golden in dataset.evals_iterator():
    agent.invoke(
        {"messages": [{"role": "user", "content": golden.input}]},
        config={"callbacks": [CallbackHandler(metrics=[TaskCompletionMetric()])]},
    )
```

</details>

<details>
<summary><b>Pydantic AI</b></summary>

```python
from deepeval.metrics import TaskCompletionMetric

# This metric evaluates the complete trajectory captured for this run.
for golden in dataset.evals_iterator(metrics=[TaskCompletionMetric()]):
    agent.run_sync(golden.input)
```

</details>

<details>
<summary><b>CrewAI</b></summary>

```python
from deepeval.integrations.crewai import instrument_crewai
from deepeval.metrics import TaskCompletionMetric

instrument_crewai()

# This metric evaluates the complete trajectory captured for this run.
for golden in dataset.evals_iterator(metrics=[TaskCompletionMetric()]):
    crew.kickoff({"input": golden.input})
```

</details>

<details>
<summary><b>AWS AgentCore</b></summary>

```python
from deepeval.integrations.agentcore import instrument_agentcore
from deepeval.metrics import TaskCompletionMetric

instrument_agentcore()

# This metric evaluates the complete trajectory captured for this run.
for golden in dataset.evals_iterator(metrics=[TaskCompletionMetric()]):
    invoke({"prompt": golden.input})
```

</details>

<details>
<summary><b>LlamaIndex</b></summary>

```python
import asyncio
from deepeval.evaluate.configs import AsyncConfig
from deepeval.metrics import TaskCompletionMetric

# This metric evaluates the complete trajectory captured for this run.
for golden in dataset.evals_iterator(
    async_config=AsyncConfig(run_async=True),
    metrics=[TaskCompletionMetric()],
):
    task = asyncio.create_task(agent.run(golden.input))
    dataset.evaluate(task)
```

</details>

<details>
<summary><b>Google ADK</b></summary>

```python
import asyncio
from deepeval.evaluate.configs import AsyncConfig
from deepeval.integrations.google_adk import instrument_google_adk
from deepeval.metrics import TaskCompletionMetric

instrument_google_adk()

# This metric evaluates the complete trajectory captured for this run.
for golden in dataset.evals_iterator(
    async_config=AsyncConfig(run_async=True),
    metrics=[TaskCompletionMetric()],
):
    task = asyncio.create_task(run_agent(golden.input))
    dataset.evaluate(task)
```

</details>

<details>
<summary><b>Strands</b></summary>

```python
from deepeval.integrations.strands import instrument_strands
from deepeval.metrics import TaskCompletionMetric

instrument_strands()

# This metric evaluates the complete trajectory captured for this run.
for golden in dataset.evals_iterator(metrics=[TaskCompletionMetric()]):
    agent(golden.input)
```

</details>

Узнайте больше об оценках на уровне компонентов [здесь.](https://www.deepeval.com/docs/evaluation-component-level-llm-evals)

<br />

## Оценка без интеграции с Pytest

В качестве альтернативы можно проводить оценку без Pytest, что лучше подходит для среды блокнотов (notebook).

```python
from deepeval import evaluate
from deepeval.metrics import AnswerRelevancyMetric
from deepeval.test_case import LLMTestCase

answer_relevancy_metric = AnswerRelevancyMetric(threshold=0.7)
test_case = LLMTestCase(
    input="What if these shoes don't fit?",
    # Replace this with the actual output from your LLM application
    actual_output="We offer a 30-day full refund at no extra costs.",
    retrieval_context=["All customers are eligible for a 30 day full refund at no extra costs."]
)
evaluate([test_case], [answer_relevancy_metric])
```

## Использование автономных метрик

DeepEval отличается высокой модулярностью, что позволяет любому легко использовать любую из наших метрик. Продолжая предыдущий пример:

```python
from deepeval.metrics import AnswerRelevancyMetric
from deepeval.test_case import LLMTestCase

answer_relevancy_metric = AnswerRelevancyMetric(threshold=0.7)
test_case = LLMTestCase(
    input="What if these shoes don't fit?",
    # Replace this with the actual output from your LLM application
    actual_output="We offer a 30-day full refund at no extra costs.",
    retrieval_context=["All customers are eligible for a 30 day full refund at no extra costs."]
)

answer_relevancy_metric.measure(test_case)
print(answer_relevancy_metric.score)
# All metrics also offer an explanation
print(answer_relevancy_metric.reason)
```

Обратите внимание, что некоторые метрики созданы для конкретных сценариев использования, таких как ИИ-агенты, голосовые агенты, многоходовые чат-боты, RAG и др. Обязательно сверьтесь с нашей документацией, чтобы выбрать подходящую метрику.

## Примечание о переменных окружения (.env / .env.local)

DeepEval автоматически загружает `.env.local`, а затем `.env` из текущего рабочего каталога **в момент импорта**.
**Приоритет:** переменные окружения процесса -> `.env.local` -> `.env`.
Отключить можно с помощью `DEEPEVAL_DISABLE_DOTENV=1`.

```bash
cp .env.example .env.local
# then edit .env.local (ignored by git)
```

# DeepEval с Confident AI

[Confident AI](https://www.confident-ai.com?utm_source=deepeval&utm_medium=github&utm_content=cli_login_section&ref_page=github/readme) отслеживает ИИ-приложения в продакшене. Оценки выполняются на каждой рабочей трассе, сбойные трассы группируются по режимам сбоев, и каждую из них можно направить нужным разметчикам — инженерам, QA, профильным экспертам или PM — и превратить в эталон (golden) для вашей следующей оценки. Трассы, которые ваше приложение уже создаёт с помощью DeepEval, передаются туда в потоковом режиме без изменений в коде.

Войдите через CLI для подключения:

```bash
deepeval login
```

После входа запуски тестов также будут отображаться на платформе.

![Демонстрационная GIF](assets/demo.gif)

Предпочитаете оставаться в IDE? Изучайте сбойные трассы и получайте собранные на их основе наборы данных через [MCP-сервер Confident AI](https://github.com/confident-ai/confident-mcp-server), не покидая редактор.

<p align="center">
  <img src="assets/confident-mcp-architecture.png" alt="Архитектура MCP Confident AI" width="500">
</p>

Узнайте больше в [документации Confident AI](https://www.confident-ai.com/docs?utm_source=deepeval&utm_medium=github&utm_content=cloud_docs&ref_page=github/readme).

<br />

# Участие в разработке

Ознакомьтесь с [CONTRIBUTING.md](https://github.com/confident-ai/deepeval/blob/main/CONTRIBUTING.md), чтобы узнать о нашем кодексе поведения и порядке отправки pull request.

<br />

# Дорожная карта

Возможности:

- [x] Интеграция с Confident AI
- [x] Реализация G-Eval
- [x] Реализация RAG-метрик
- [x] Реализация диалоговых метрик
- [x] Создание наборов данных для оценки
- [x] Red-Teaming
- [ ] Пользовательские DAG-метрики
- [ ] Guardrails

<br />

# Авторы

Создано основателями Confident AI. По всем вопросам обращайтесь на jeffreyip@confident-ai.com.

<br />

# Лицензия

DeepEval распространяется под лицензией Apache 2.0 — подробности смотрите в файле [LICENSE.md](https://github.com/confident-ai/deepeval/blob/main/LICENSE.md).
