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

  <p><strong>Работает локально бесплатно — ключ API не требуется.</strong><br />
  Мы опираемся на бесплатные небольшие модели, использующие ваш CPU.</p>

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
  <img src="assets/cognee-demo.gif" alt="Демо Cognee" width="80%" />
</p>
</div>

📄 Прочитайте исследовательскую статью: [Optimizing the Interface Between Knowledge Graphs and LLMs for Complex Reasoning](https://arxiv.org/abs/2505.24478) — Markovic et al., 2025

## Когда использовать Cognee

- **Создайте корпоративный мозг (Company Brain).** Соберите документацию, разговоры, тикеты, код и работу агентов в общую память. Помогите вашей команде и агентам связать решение с обсуждением и реализацией за ним. [Изучить Company Brain](https://www.cognee.ai/company-brain).
- **Дайте агентам память между запусками.** Сохраняйте контекст проекта, прошлые решения, исправления и выученные правила. Дистиллируйте полезные уроки сессий в долговечные знания, которые другая сессия может извлечь. [Подключите вашего агента](#connect-your-agent).
- **Закрепите агентов в вашей предметной области.** Структурируйте память вокруг сущностей и отношений, необходимых вашему приложению, с помощью пользовательских моделей данных и онтологий. [Изучить онтологии](https://docs.cognee.ai/guides/ontology-support).

## Выберите точку старта

| Я хочу… | Начните здесь |
| --- | --- |
| Построить память без LLM | [Локальный быстрый старт на Python](#run-locally-without-an-llm) |
| Исследовать готовый граф без загрузки моделей | [Встроенное демо](#explore-the-bundled-demo) |
| Генерировать ответы с локальным или хостинговым LLM | [Необязательная настройка LLM](#optional-configure-the-llm) |
| Дать память существующему агенту | [Плагины и MCP](#connect-your-agent) |
| Запустить Cognee на моей инфраструктуре | [Варианты развёртывания](#deploy-cognee) |
| Использовать управляемый сервис | [Cognee Cloud](https://docs.cognee.ai/cognee-cloud/overview) |

## Быстрый старт

Требуется **Python 3.10–3.14**.

**1. Установите Cognee** с помощью **pip**, **uv** или предпочитаемого менеджера пакетов Python. Дополнение `gliner` добавляет локальную модель извлечения, используемую когда ключ LLM не настроен:

```bash
uv pip install "cognee[gliner]"
```

### Запуск локально без LLM

**2. Стройте и запрашивайте память.** Без настроенного ключа LLM Cognee извлекает граф с помощью локальной модели GLiNER и выполняет эмбеддинг локальной моделью эмбеддингов; обе загружаются при первом использовании.

Сохраните это как `quickstart.py` и запустите `python quickstart.py`, если предпочитаете классический способ, или попросите ваш LLM сделать это:

```python
import asyncio

import cognee


async def main():
    # Extract a knowledge graph and embed the text with local models.
    await cognee.remember(
        "Marie Curie was born in Warsaw and worked at the University of Paris.",
        dataset_name="local_quickstart",
    )

    # Retrieve the matching source text; no LLM generates an answer.
    results = await cognee.recall(
        "Where was Marie Curie born?",
        datasets=["local_quickstart"],
    )
    for result in results:
        print(result)


if __name__ == "__main__":
    asyncio.run(main())
```

Тот же рабочий процесс доступен через CLI:

```bash
cognee-cli remember "Marie Curie was born in Warsaw." -d local_quickstart
cognee-cli recall "Where was Marie Curie born?" -d local_quickstart
```

Приём текста, поиск и хранение сессий работают без LLM. Этапы улучшения, зависящие от LLM, автоматически пропускаются.

Сгенерированные ответы и обработка медиа, требующие модели зрения или транскрипции, нуждаются в дополнительной настройке LLM.

Встроенный экстрактор GLiNER — это демо конвейера малых моделей Cognee. Для готовой к производству версии с более высокой точностью и более широким покрытием меток [свяжитесь с нами](mailto:social@cognee.ai).

### Необязательно: Настройте LLM

**3. Добавьте LLM**, чтобы получать сгенерированные ответы вместо извлечённых отрывков:

```python
import os

os.environ["LLM_API_KEY"] = "YOUR_OPENAI_API_KEY"
```
Либо создайте файл `.env` с помощью нашего [шаблона](https://github.com/topoteretes/cognee/blob/main/.env.template).

После установки ключа Cognee использует OpenAI для языковых моделей и эмбеддингов, а обработка и сгенерированные ответы выполняют вызовы провайдера. См. [установку](https://docs.cognee.ai/getting-started/installation), [других провайдеров](https://docs.cognee.ai/setup-configuration/llm-providers) или [локальные модели Ollama](https://docs.cognee.ai/guides/local-ollama) для других конфигураций.



### Исследуйте встроенное демо

Чтобы изучить готовый граф без загрузки моделей извлечения или эмбеддингов:

```bash
cognee-cli demo
```

Эта команда работает с базовым пакетом `pip install cognee`. Она загружает встроенные примеры данных и выполняет поиск по ключевым словам без ключа API. Используйте локальный быстрый старт выше, чтобы построить граф из собственного текста.



## Как работает Cognee

Cognee строит связанную память из разных источников. Текст становится сущностями, отношениями и доступными для поиска чанками; код становится графом символов и зависимостей. Дистилляция сессий организует принятые уроки в постоянную память.

<p align="center">
  <img src="assets/remember.svg" alt="Текст, код и рекомендации сессий следуют своим путям приёма в постоянную память Cognee" width="100%">
</p>

Во время запроса поиск выбирает релевантный контекст графа, векторов или кода. Ваше приложение может изучить извлечённые доказательства и использовать их для ответа на вопрос или продолжения задачи агента.

<p align="center">
  <img src="assets/recall.svg" alt="Recall извлекает факт из документа, символ кода и выученное правило релиза для следующей задачи агента" width="100%">
</p>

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

Чтобы проверить локальную установку в UI:

```bash
cognee-cli -ui
```

Лаунчер UI требует Node.js/npm; для его MCP-сервиса нужен Docker. См. [локальную настройку UI](https://docs.cognee.ai/cognee-cli/overview).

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

Образ `cognee/cognee` поставляется со встроенным рантаймом GLiNER, поэтому приём текста и поиск работают в Docker без ключа LLM; локальные модели извлечения и эмбеддингов загружаются при первом использовании. Задайте `LLM_API_KEY` (как указано выше), когда нужны сгенерированные ответы.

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

Об исследовании, лежащем в основе интерфейса графа/LLM Cognee, см. [Optimizing the Interface Between Knowledge Graphs and LLMs for Complex Reasoning](https://arxiv.org/abs/2505.24478) (Markovic et al., 2025).

## Последние новости

[![Watch Demo](https://img.youtube.com/vi/8hmqS2Y5RVQ/maxresdefault.jpg)](https://www.youtube.com/watch?v=8hmqS2Y5RVQ&t=13s)

- **[v1.6.1 — Синхронизация с Google и визуализация](https://github.com/topoteretes/cognee/releases/tag/v1.6.1)** (24 сентября 2026 г.): коннекторы OAuth Google Drive и Gmail в комплекте SDK, `/visualize/json` потоково передаётся чанками для больших графов, а установщик GLiNER вынесен из цикла событий с установкой CPU torch при первом использовании.
- `external_metadata` документа штампуется в каждом чанке и отображается в гибридном поиске. **Breaking:** `dlt` теперь является основной зависимостью — убедитесь, что он установлен, если управляете зависимостями вручную.
- **[v1.6.0 — Рабочие процессы без ключей и надёжность конвейера](https://github.com/topoteretes/cognee/releases/tag/v1.6.0)** (18 сентября 2026 г.): стройте и ищите текстовую память с локальными моделями и без облачного ключа LLM; этапы улучшения, зависящие от LLM, пропускаются, когда LLM не настроен, а восстановление конвейера сохраняет завершённые документы после сбоев.


## Сообщество и поддержка

### Участие в разработке
Мы приветствуем вклад сообщества! Ваше мнение помогает сделать Cognee лучше для всех. См. [`CONTRIBUTING.md`](CONTRIBUTING.md), чтобы начать.

### Кодекс поведения

Мы стремимся развивать инклюзивное и уважительное сообщество. Прочитайте наш [Кодекс поведения](https://github.com/topoteretes/cognee/blob/main/CODE_OF_CONDUCT.md) с руководящими принципами.

## Исследования и цитирование

Недавно мы опубликовали исследовательскую статью об оптимизации графов знаний для рассуждений LLM:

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
