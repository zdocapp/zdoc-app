<div align="center">
  <a href="https://github.com/topoteretes/cognee">
    <img src="assets/cognee-logo.svg" alt="Логотип Cognee" width="260">
  </a>

  <br />

  <p>Cognee — бесплатная платформа ИИ-памяти с открытым исходным кодом для агентов</p>

  <p align="center">
  <a href="https://www.youtube.com/watch?v=8hmqS2Y5RVQ&t=13s">Демо</a>
  .
  <a href="https://docs.cognee.ai/">Документация</a>
  .
  <a href="https://cognee.ai">Узнать больше</a>
  ·
  <a href="https://discord.gg/NQPKmU5CCg">Присоединиться к Discord</a>
  ·
  <a href="https://www.reddit.com/r/AIMemory/">Присоединиться к r/AIMemory</a>
  .
  <a href="https://github.com/topoteretes/cognee-community">Плагины и дополнения сообщества</a>
  </p>

  <p>
  <a href="https://GitHub.com/topoteretes/cognee/network/"><img src="https://img.shields.io/github/forks/topoteretes/cognee.svg?style=social&amp;label=Fork&amp;maxAge=2592000" alt="Форки GitHub"></a>
  <a href="https://github.com/topoteretes/cognee"><img src="https://img.shields.io/github/stars/topoteretes/cognee.svg?style=social&amp;label=Star&amp;maxAge=2592000" alt="Звёзды GitHub"></a>
  <a href="https://GitHub.com/topoteretes/cognee/commit/"><img src="https://badgen.net/github/commits/topoteretes/cognee" alt="Коммиты GitHub"></a>
  <a href="https://github.com/topoteretes/cognee/tags/"><img src="https://badgen.net/github/tag/topoteretes/cognee" alt="Тег GitHub"></a>
  <a href="https://pepy.tech/project/cognee"><img src="https://static.pepy.tech/badge/cognee" alt="Загрузки"></a>
  <a href="https://github.com/topoteretes/cognee/blob/main/LICENSE"><img src="https://img.shields.io/github/license/topoteretes/cognee?colorA=00C586&amp;colorB=000000" alt="Лицензия"></a>
  <a href="https://github.com/topoteretes/cognee/graphs/contributors"><img src="https://img.shields.io/github/contributors/topoteretes/cognee?colorA=00C586&amp;colorB=000000" alt="Участники"></a>
  <a href="https://github.com/sponsors/topoteretes"><img src="https://img.shields.io/badge/Sponsor-❤️-ff69b4.svg" alt="Спонсор"></a>
  </p>

<p>
  <a href="https://trendshift.io/repositories/13955" target="_blank" style="display:inline-block;">
    <img src="https://trendshift.io/api/badge/repositories/13955" alt="topoteretes%2Fcognee | Trendshift" width="250" height="55" />
  </a>
</p>

  <p>Cognee — бесплатная платформа ИИ-памяти с открытым исходным кодом, которая даёт ИИ-агентам постоянную долговременную память между сессиями. Превращайте документы, код и разговоры в самостоятельно размещаемый граф знаний, который ваши агенты могут искать и повторно использовать.</p>

  <p><strong>Для полного набора возможностей нужен ключ API LLM.</strong><br />
  Нет ключа? Cognee также бесплатно работает на вашем CPU с небольшими локальными моделями.</p>

  <p align="center">
  🌐 Этот README также доступен на:<br />
  <!-- Keep these links. Translations will automatically update with the README. -->
  <a href="https://www.readme-i18n.com/topoteretes/cognee?lang=de">Deutsch</a> |
  <a href="https://www.readme-i18n.com/topoteretes/cognee?lang=es">Español</a> |
  <a href="https://www.readme-i18n.com/topoteretes/cognee?lang=fr">Français</a> |
  <a href="https://www.readme-i18n.com/topoteretes/cognee?lang=ja">日本語</a> |
  <a href="README_ko.md">한국어</a> |
  <a href="https://www.readme-i18n.com/topoteretes/cognee?lang=pt">Português</a> |
  <a href="https://www.readme-i18n.com/topoteretes/cognee?lang=ru">Русский</a> |
  <a href="https://www.readme-i18n.com/topoteretes/cognee?lang=zh">中文</a>
  </p>

<p align="center">
  <img src="assets/cognee-memory-demo.gif" alt="Сессия Claude Code, где плагин Cognee выявляет конфликтующее изменение коллеги и правило очереди из онтологии, после чего редактор онтологий применяет предложенное плагином изменение" width="100%" />
</p>
</div>

**Исследования в основе Cognee**

- [Graph-free Retrieval with Graph-Modified Embeddings](https://arxiv.org/abs/2610.18410), Santi et al., 2026
- [Optimizing the Interface Between Knowledge Graphs and LLMs for Complex Reasoning](https://arxiv.org/abs/2505.24478), Markovic et al., 2025

## Когда использовать Cognee

- **Создайте корпоративный мозг (Company Brain).** Соберите документацию, разговоры, тикеты, код и работу агентов в общую память. Помогите вашей команде и агентам связать решение с обсуждением и реализацией за ним. [Изучить Company Brain](https://www.cognee.ai/company-brain).
- **Дайте агентам память между запусками.** Сохраняйте контекст проекта, прошлые решения, исправления и выученные правила. Дистиллируйте полезные уроки сессий в долговечные знания, которые другая сессия может извлечь. [Подключите вашего агента](#connect-your-agent).
- **Закрепите агентов в вашей предметной области.** Структурируйте память вокруг сущностей и отношений, необходимых вашему приложению, с помощью пользовательских моделей данных и онтологий. [Изучить онтологии](https://docs.cognee.ai/guides/ontology-support).

## Быстрый старт

Попробуйте Cognee в несколько строк кода. Требуется **Python 3.10–3.14**.

### Шаг 1: установите Cognee

Используйте **pip**, **uv** или предпочитаемый менеджер пакетов Python:

```bash
uv pip install cognee
```

### Шаг 2: добавьте ключ API LLM

Создайте файл `.env` в каталоге запуска и добавьте ключ. По умолчанию используется OpenAI:

```bash
LLM_API_KEY="your_openai_api_key"
```

Cognee читает `.env` при импорте — из рабочего каталога или любого родительского. Можно также экспортировать `LLM_API_KEY` в оболочке.

Подходит любой провайдер: Anthropic, Gemini, Azure OpenAI, AWS Bedrock, Ollama, OpenRouter и другие OpenAI-совместимые эндпоинты. См. [провайдеры LLM](https://docs.cognee.ai/setup-configuration/llm-providers) и полный [`.env.template`](https://github.com/topoteretes/cognee/blob/main/.env.template).

### Шаг 3: запустите конвейер

API Cognee даёт четыре операции — `remember`, `recall`, `forget` и `improve`:

```python
import asyncio

import cognee


async def main():
    # Store permanently in the knowledge graph (runs add + cognify + improve)
    await cognee.remember("Cognee turns documents into AI memory.")

    # Store in session memory (fast cache, syncs to graph in background)
    await cognee.remember("User prefers detailed explanations.", session_id="chat_1")

    # Query with auto-routing (picks best search strategy automatically)
    results = await cognee.recall("What does Cognee do?")
    for result in results:
        print(result)

    # Query session memory first, fall through to graph if needed
    results = await cognee.recall("What does the user prefer?", session_id="chat_1")
    for result in results:
        print(result)

    # Delete when done
    await cognee.forget(dataset="main_dataset")


if __name__ == "__main__":
    asyncio.run(main())
```

Тот же сценарий доступен из CLI:

```bash
cognee-cli remember "Cognee turns documents into AI memory."
cognee-cli recall "What does Cognee do?"
cognee-cli forget --all
```

Чтобы открыть локальный интерфейс, выполните `cognee-cli -ui`. Запуск UI требует Node.js/npm, а для его MCP-сервиса нужен Docker. См. [настройку локального UI](https://docs.cognee.ai/cognee-cli/overview).

### Бесплатная альтернатива: работа без ключа API

Нет ключа LLM? Cognee всё равно строит и ищет память, используя небольшие модели на вашем CPU. Установите extra `gliner`:

```bash
uv pip install "cognee[gliner]"
```

Затем пропустите шаг 2 и выполните код шага 3 без изменений. Без `LLM_API_KEY` те же вызовы `remember` и `recall` извлекают граф локальной моделью GLiNER и строят эмбеддинги локальной моделью; обе скачиваются при первом использовании. Единственное видимое отличие: `recall` возвращает подходящие фрагменты вместо сгенерированного ответа.

Без ключа вы получаете: приём текста, извлечение графа, поиск подходящих фрагментов и хранение сессий; этапы улучшения, зависящие от LLM, пропускаются автоматически. Ключ нужен для: сгенерированных ответов и медиа, требующих модели зрения или транскрипции. Добавьте `LLM_API_KEY` в любой момент, чтобы перейти на полный конвейер.

Встроенный экстрактор GLiNER — демонстрация конвейера малых моделей Cognee. Для готовой к продакшену версии с более высокой точностью и широким покрытием меток [свяжитесь с нами](mailto:social@cognee.ai).

### Изучите встроенную демо-версию

Чтобы увидеть готовый граф, не скачивая моделей и не задавая ключ:

```bash
cognee-cli demo
```

Это работает с базовым пакетом `pip install cognee`. Команда загружает встроенные примеры данных и выполняет поиск по ключевым словам. Используйте быстрый старт выше, чтобы построить граф из своего текста.

## Как работает Cognee

<p align="center">
  <img src="assets/how-cognee-works.gif" alt="Источники данных попадают в постоянную память, агенты извлекают из неё информацию, а память каждой сессии по её завершении перегоняется обратно в постоянную память" width="100%">
</p>

Агент сохраняет в Cognee то, что узнал; Cognee обрабатывает это, перегоняет и возвращает то, что нужно агенту дальше.

1. **Хранение.** `remember` принимает документы, разговоры, код и записи баз данных, а также всё, что агент подмечает в работе. С `session_id` запись сначала попадает в быструю память сессии.
2. **Обработка.** Приём превращает текст в сущности, связи и доступные для поиска фрагменты, а код — в граф символов и зависимостей, в одну постоянную память на набор данных.
3. **Перегонка.** По завершении сессии `improve` читает, что в ней произошло — вопросы, ответы и исправления — и записывает выводы в постоянную память, чтобы следующая сессия начиналась с того, что узнала предыдущая.
4. **Понимание.** `recall` выбирает стратегию поиска под вопрос, извлекает нужный контекст графа, векторов или кода и возвращает его либо сгенерированный ответ агенту.

Плагины для Claude Code и Codex выполняют этот цикл за вас: каждый ход попадает в память сессии, из него извлекаются выводы, и они возвращаются в начале следующей сессии и в подходящих промптах.

| Операция | Что она делает | Узнать больше |
| --- | --- | --- |
| `remember` | Сохраняет контент или код в постоянную память, либо в сессию при указании ID сессии. | [Сохранить память](https://docs.cognee.ai/core-concepts/main-operations/remember) |
| `recall` | Извлекает контекст и ответы с автоматической маршрутизацией или выбранной стратегией поиска. | [Запросить память](https://docs.cognee.ai/core-concepts/main-operations/recall) |
| `improve` | Обогащает память, применяет обратную связь и переносит знания сессии в граф. | [Улучшить память](https://docs.cognee.ai/core-concepts/main-operations/improve) |
| `forget` | Удаляет конкретный элемент или набор данных. | [Удалить память](https://docs.cognee.ai/core-concepts/main-operations/forget) |

Изучите [архитектуру](https://docs.cognee.ai/core-concepts/architecture) и [жизненный цикл сессий](https://docs.cognee.ai/core-concepts/sessions-and-caching).

## Подключите вашего агента

Установите плагин Claude Code:

```bash
claude plugin marketplace add topoteretes/cognee-integrations
claude plugin install cognee-memory@cognee
```

Или установите плагин Codex. Сначала включите хуки через CLI:

```bash
codex features enable hooks
```

или в `~/.codex/config.toml`:

```toml
[features]
hooks = true
```

Затем добавьте marketplace и плагин:

```bash
codex plugin marketplace add topoteretes/cognee-integrations --ref main
codex plugin add cognee@cognee
```

Следуйте руководству по настройке [Claude Code](https://github.com/topoteretes/cognee-integrations/tree/main/integrations/claude-code) или [Codex](https://github.com/topoteretes/cognee-integrations/tree/main/integrations/codex), чтобы настроить локальную или удалённую память.

| Интерфейс | Начните здесь |
| --- | --- |
| Плагин памяти Claude Code | [Установить и настроить плагин](https://github.com/topoteretes/cognee-integrations/tree/main/integrations/claude-code) |
| Плагин памяти Codex | [Установить и настроить плагин](https://github.com/topoteretes/cognee-integrations/tree/main/integrations/codex) |
| Плагин памяти OpenClaw | [Установить `@cognee/cognee-openclaw`](https://www.npmjs.com/package/@cognee/cognee-openclaw) |
| Cursor, Cline и другие MCP-клиенты | [Руководство по MCP Cognee](https://docs.cognee.ai/cognee-mcp/mcp-overview) и [README сервера](cognee-mcp/README.md) |
| Приложения на Python | [Справочник API Python](https://docs.cognee.ai/python-api) |
| Приложения на TypeScript | [SDK TypeScript](https://docs.cognee.ai/typescript/getting-started) |
| Приложения на Rust | [Cognee-RS](https://github.com/topoteretes/cognee-rs) |
| Приложения, использующие HTTP | [Справочник REST API](https://docs.cognee.ai/api-reference/introduction) |

Просмотрите [репозиторий интеграций](https://github.com/topoteretes/cognee-integrations) для фреймворков агентов, плагинов и коннекторов источников. В каждом руководстве описаны настройка и поведение захвата памяти.

## Изучите примеры

- Постройте небольшой Company Brain из текста, кода и уроков сессий: [examples/cookbooks/company_brain/docs_code_conversations/company_brain_demo.py](examples/cookbooks/company_brain/docs_code_conversations/company_brain_demo.py).
- Постройте Company Brain из вашей базы данных, экспорта тикетов и документации (или образцовой компании), затем просмотрите его в UI и запрашивайте через Claude Code или Codex: [examples/cookbooks/company_brain/company_qa/](examples/cookbooks/company_brain/company_qa/).
- [Импортируйте память](https://docs.cognee.ai/examples/migrate-memory-systems) из Mem0, Letta, Zep или Graphiti с помощью формата обмена COGX.
- Запускайте с [локальными моделями Ollama](https://docs.cognee.ai/guides/local-ollama), включая локальную модель эмбеддингов.
- [Визуализируйте ваш граф знаний](https://docs.cognee.ai/guides/graph-visualization) и изучите его связи.
- Просмотрите запускаемые примеры: [examples/README.md](examples/README.md) для приёма, сессий, обратной связи и пользовательских конвейеров.
- Запустите готовый API с Docker Compose: [docs/minimal-docker-compose.md](docs/minimal-docker-compose.md) или используйте [шаблоны развёртывания](distributed/deploy/README.md).
- [Изучите адаптеры и дополнения сообщества](https://github.com/topoteretes/cognee-community).

<a id="run-with-docker"></a>

## Разверните Cognee

Для локальной демо API с готовым образом следуйте [минимальному руководству по Docker Compose](docs/minimal-docker-compose.md). Оно включает конфигурацию постоянного тома и объясняет настройки однопользовательской демо. Или запустите образ напрямую:

```bash
docker run --rm -it -p 8000:8000 \
  -e LLM_API_KEY="sk-..." \
  -e ENABLE_BACKEND_ACCESS_CONTROL=false \
  -v cognee_storage:/cognee-storage \
  cognee/cognee:main
```

`ENABLE_BACKEND_ACCESS_CONTROL=false` — это однопользовательская/локальная позиция; без неё API по умолчанию работает в многотенантном режиме, и каждый вызов `/api/v1` требует аутентифицированного пользователя. Чтобы сохранить аутентификацию включённой, задайте `DEFAULT_USER_PASSWORD`, чтобы учётная запись по умолчанию могла войти (см. [руководство по compose](docs/minimal-docker-compose.md)). Обратите внимание, что `--rm` удаляет локальные данные контейнера при выходе; именованный том `-v cognee_storage:/cognee-storage` сохраняет вашу память между запусками.

Чтобы запустить API, UI и MCP-сервер из исходного чекаута, клонируйте этот репозиторий, войдите в его каталог, скопируйте [`.env.template`](.env.template) в `.env` и настройте провайдеров. Затем выполните:

```bash
docker compose --profile ui --profile mcp up
```

Порты по умолчанию: API **8000**, UI **3000**, MCP **8001**. Для развёртывания за пределами локальной демо настройте аутентификацию, постоянное хранилище и совместимые бэкенды с помощью [руководства по правам](https://docs.cognee.ai/setup-configuration/permissions) и [шаблонов развёртывания](distributed/deploy/README.md). [Cognee Cloud](https://docs.cognee.ai/cognee-cloud/overview) предоставляет управляемый вариант.

Образ `cognee/cognee` включает среду выполнения GLiNER, поэтому [бесплатная локальная альтернатива](#free-alternative-run-without-an-api-key) работает и в Docker: не задавайте `LLM_API_KEY`, и локальные модели извлечения и эмбеддингов скачаются при первом использовании.

## Запустите весь слой памяти на Postgres

Графовая память традиционно означает эксплуатацию стека — графовой базы данных для отношений, векторной базы для эмбеддингов, Redis для сессий и реляционной базы для метаданных — всё развёрнуто, защищено и оплачено до того, как агент что-либо запомнит. Начиная с cognee 1.0, вы можете запустить весь слой памяти на одном экземпляре Postgres.

> **⚠️ Предупреждение:** Использование Postgres в качестве хранилища графов в настоящее время выпущено как демо-функция. Готовая к производству версия доступна как лицензированный продукт. Используйте демо, чтобы поддерживать реляционные метаданные, PGVector и состояние графа вместе в одном сервисе Postgres.

<a id="benchmarks"></a>

## Бенчмарки и исследования

[Оценка BEAM](cognee/eval_framework/beam/REPORT.md) измеряет разговорную память с использованием синтетических длинноконтекстных диалогов и LLM-судьи. В отчётных запусках используются компоненты памяти Cognee со специфичными для бенчмарка форматированием данных, промптами и конфигурацией поиска.

| Контекст BEAM | Сообщённый балл (0–1) | Охват |
| --- | --- | --- |
| 100K токенов | **0.79** | Фиксированный гибридный поиск; четыре раунда оценки по 20 вопросам из одного отложенного разговора. |
| 10M токенов | **0.67** | Исследовательский результат; маршрутизация по типу вопроса выбрана и оценена на том же наборе вопросов, усреднено по пяти раундам. |

Две настройки используют разные разговоры, модели приёма и процедуры выбора поиска. Прочитайте [методологию, модели, ограничения и инструкции по воспроизведению](cognee/eval_framework/beam/REPORT.md), прежде чем сравнивать эти баллы с другими системами. Отчёт также документирует оставшийся разрыв воспроизведения для распределённого приёма 10M.

Об исследованиях, лежащих в основе поиска Cognee, см. [Graph-free Retrieval with Graph-Modified Embeddings](https://arxiv.org/abs/2610.18410) (Santi и др., 2026): структура графа встраивается в эмбеддинги офлайн, поэтому векторный поиск находит свидетельства, связанные через промежуточные сущности, не обращаясь к графу во время запроса; а об интерфейсе граф/LLM — [Optimizing the Interface Between Knowledge Graphs and LLMs for Complex Reasoning](https://arxiv.org/abs/2505.24478) (Markovic и др., 2025).

## Последние новости

[![Watch Demo](https://img.youtube.com/vi/8hmqS2Y5RVQ/maxresdefault.jpg)](https://www.youtube.com/watch?v=8hmqS2Y5RVQ&t=13s)

- **[v1.6.12 — Бэкенды хранения и надёжность интеграций](https://github.com/topoteretes/cognee/releases/tag/v1.6.12)** (4 декабря 2026): бэкенд Azure Blob Storage, более безопасные миграции графа в Postgres, надёжные коннекторы Slack и Asana. **Несовместимое изменение:** базы данных на объектном хранилище ограничены LanceDB и серверными БД.
- **[v1.6.11 — Улучшения поиска и коннекторов](https://github.com/topoteretes/cognee/releases/tag/v1.6.11)** (26 ноября 2026): коннектор Granola, поиск BROAD вынесен из цикла событий, локальные эмбеддинги по умолчанию `pplx-embed-v1-0.6b`, устойчивая обработка кодировок текста, шардирование конвейера между рабочими процессами.
- **[v1.6.10 — Надёжность и наблюдаемость](https://github.com/topoteretes/cognee/releases/tag/v1.6.10)** (18 ноября 2026): ограниченные пулы соединений Postgres на набор данных, захват вложенных вызовов LLM с метаданными вызывающего, более строгая проверка чанков.
- **[v1.6.0 — Работа без ключа](https://github.com/topoteretes/cognee/releases/tag/v1.6.0)** (18 сентября 2026): построение и поиск текстовой памяти на локальных моделях без облачного ключа LLM; этапы улучшения, зависящие от LLM, пропускаются, если LLM не настроен.

## Сообщество и поддержка

### Участие в разработке
Мы приветствуем вклад сообщества! Ваше мнение помогает сделать Cognee лучше для всех. См. [`CONTRIBUTING.md`](CONTRIBUTING.md), чтобы начать.

### Кодекс поведения

Мы стремимся развивать инклюзивное и уважительное сообщество. Прочитайте наш [Кодекс поведения](https://github.com/topoteretes/cognee/blob/main/CODE_OF_CONDUCT.md) с руководящими принципами.

## Исследования и цитирование

Исследования в основе Cognee описаны в двух статьях. Первая встраивает структуру графа в эмбеддинги, чтобы обычный векторный поиск находил свидетельства, связанные через промежуточные сущности:

```bibtex
@misc{santi2026graphfreeretrieval,
      title={Graph-free Retrieval with Graph-Modified Embeddings},
      author={Federica Santi and Vasilije Markovic and Daniel Scott and Lazar Obradovic},
      year={2026},
      eprint={2610.18410},
      archivePrefix={arXiv},
      primaryClass={cs.IR},
      url={https://arxiv.org/abs/2610.18410},
}
```

Вторая посвящена оптимизации графов знаний для рассуждений LLM:

```bibtex
@misc{markovic2025optimizinginterfaceknowledgegraphs,
      title={Optimizing the Interface Between Knowledge Graphs and LLMs for Complex Reasoning},
      author={Vasilije Markovic and Lazar Obradovic and Laszlo Hajdu and Jovan Pavlovic},
      year={2025},
      eprint={2505.24478},
      archivePrefix={arXiv},
      primaryClass={cs.AI},
      url={https://arxiv.org/abs/2505.24478},
}
```
