<!-- Keep these links. Translations will automatically update with the README. -->
[中文](https://zdoc.app/zh/lzQ78/ai-search-skill) |
[Deutsch](https://zdoc.app/de/lzQ78/ai-search-skill) |
[English](https://zdoc.app/en/lzQ78/ai-search-skill) |
[Español](https://zdoc.app/es/lzQ78/ai-search-skill) |
[français](https://zdoc.app/fr/lzQ78/ai-search-skill) |
[日本語](https://zdoc.app/ja/lzQ78/ai-search-skill) |
[한국어](https://zdoc.app/ko/lzQ78/ai-search-skill) |
[Português](https://zdoc.app/pt/lzQ78/ai-search-skill) |
[Русский](https://zdoc.app/ru/lzQ78/ai-search-skill)

# AI Search Skill

AI Search Skill — это локальный CLI-инструмент оркестрации поиска по нескольким провайдерам для ИИ-агентов.

Он не пытается стать ещё одним чат-бот-движком ответов. Его задача — собирать доказательства: выполнять поиск через нескольких провайдеров, по возможности загружать оригинальные страницы, дедуплицировать URL, оценивать источники, отмечать простые конфликты и возвращать стабильный JSON-пакет, который агент может использовать для составления аргументированного ответа со ссылками на источники.

Проект является самодостаточным. Корень репозитория содержит `SKILL.md`, поэтому после настройки сам репозиторий служит каталогом навыка (skill).

Установка каталога навыка отделена от установки Python-пакета. Каталог навыка содержит дерево исходного кода, но Python не импортирует автоматически каталоги навыков Codex. Команды для агента должны запускаться из корня навыка с помощью `python aisearch.py ...`; `python -m aisearch ...` предназначен для сред, где пакет установлен через `python -m pip install -e .`.

## Зачем это нужно

ИИ-агентам часто требуется актуальная внешняя информация, но обычного веб-поиска недостаточно. Поисковые сниппеты могут быть устаревшими, дублирующимися, ангажированными поставщиком или сгенерированными моделью. Этот проект разделяет извлечение данных и синтез.

Основная идея проста:

1. Спланировать запрос.
2. Выполнить поиск через лучших доступных провайдеров.
3. По возможности загрузить оригинальные источники.
4. Оценить доказательства по релевантности, свежести, авторитетности и сигналу провайдера.
5. Вернуть JSON, а не связный текст.

Ответственность за итоговый ответ остаётся на агенте. `aisearch` предоставляет уровень доказательств под ним.

## Возможности

- Поиск по нескольким провайдерам через Tavily, Brave, Exa, Jina и Perplexity.
- Загрузка оригинальных страниц через Firecrawl, Jina, Tavily, Exa и опционально MinerU.
- Определение намерения запроса для фактических, статусных, сравнительных, обучающих, исследовательских, новостных, ресурсных, технических, академических запросов и URL-вводов.
- Профильные бюджеты поиска: `quick`, `balanced` и `deep`.
- Канонизация и дедупликация URL.
- Оценка источников с учётом ключевых слов, свежести, авторитетности, приоритета доменов, сигнала провайдера и бонуса за загрузку полной страницы.
- Обнаружение конфликтов при простых расхождениях годов между источниками.
- Извлечение ссылок на ветки GitHub issue/PR.
- Стабильный JSON-вывод для последующих агентов.

Perplexity рассматривается как `ai_synthesis`. Он может давать зацепки, но сам по себе недостаточен для утверждений с высокой степенью уверенности.

## Провайдеры

| Провайдер | Поиск | Загрузка | Примечания |
|---|---:|---:|---|
| Tavily | Да | Да | Общий веб-поиск и запросы, чувствительные к свежести. |
| Brave | Да | Нет | Широкий веб-поиск. |
| Exa | Да | Да | Технический, семантический, академический поиск и поиск ресурсов. |
| Firecrawl | Нет | Да | Резервный вариант для скрапинга страниц. |
| Jina | Да | Да | Для поиска требуется `JINA_API_KEY`; загрузка может работать без ключа. |
| Perplexity | Да | Нет | Только ИИ-синтез; рассматривается как зацепка. |
| MinerU | Нет | Да | Опциональный резервный вариант для сложных страниц. |

Отсутствие ключей провайдеров допускается. Провайдеры без учётных данных пропускаются, если только они не поддерживают неаутентифицированный доступ.

## Структура проекта

```text
ai-search-skill/
├── SKILL.md                # Root skill entry for agent use
├── docs/
│   ├── ARCHITECTURE.md
│   └── INSTALL_SKILL.md
├── src/aisearch/
│   ├── cli.py              # Typer CLI entrypoint
│   ├── config.py           # Environment and provider configuration
│   ├── models.py           # Pydantic output contracts
│   ├── planner.py          # Intent detection, query expansion, budgets
│   ├── router.py           # Provider selection by intent
│   ├── orchestrator.py     # End-to-end research/search/fetch flow
│   ├── reader.py           # Page fetching and fallback order
│   ├── verifier.py         # Deduplication, confidence, conflict checks
│   ├── scoring.py          # Keyword/freshness/authority scoring
│   ├── thread_reader.py    # GitHub/thread reference extraction
│   └── providers/          # Provider adapters
├── examples/
│   └── research-output.example.json
├── tests/
└── pyproject.toml
```

Архитектура на уровне модулей описана в [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md).

## Установка

Требуется Python 3.11 или выше.

Для использования в качестве навыка:

```powershell
git clone git@github.com:lzQ78/ai-search-skill.git
cd ai-search-skill
Copy-Item .env.example .env
python aisearch.py doctor
python aisearch.py research --query "latest Python release" --format json
```

Для разработки и тестирования:

```powershell
git clone git@github.com:lzQ78/ai-search-skill.git
cd ai-search-skill
python -m pip install -e .[dev]
Copy-Item .env.example .env
```

В macOS или Linux:

```bash
git clone git@github.com:lzQ78/ai-search-skill.git
cd ai-search-skill
cp .env.example .env
python aisearch.py doctor
```

`-e` означает редактируемую установку (editable install). Она связывает локальное дерево исходного кода со средой Python, поэтому изменения в коде вступают в силу немедленно. `[dev]` добавляет только зависимости для разработки, такие как `pytest`.

При использовании в качестве навыка агента запускайте команды из корня репозитория через прослойку:

```bash
python aisearch.py doctor
python aisearch.py research --query "latest Python release" --format json
```

В вашей среде всё равно должны быть установлены Python-зависимости из `pyproject.toml`.

Заполняйте только те ключи, которые собираетесь использовать. Шаблон группирует переменные по назначению и отмечает все ключи провайдеров как необязательные:

```env
# Search providers
TAVILY_API_KEY=
BRAVE_API_KEY=
EXA_API_KEY=
JINA_API_KEY=
PERPLEXITY_API_KEY=

# Content fetch and extraction
FIRECRAWL_API_KEY=
MINERU_API_TOKEN=

# Optional GitHub thread enrichment
GITHUB_TOKEN=

# Runtime controls
AISEARCH_REQUEST_TIMEOUT=30
AISEARCH_FETCH_CONCURRENCY=4
AISEARCH_MAX_THREAD_FETCHES=3

# Optional outbound proxy
# Use this when the agent process needs explicit public internet access through
# a local proxy, and the proxy is not enabled globally for child processes.
# HTTP_PROXY=http://127.0.0.1:7890
# HTTPS_PROXY=http://127.0.0.1:7890
# ALL_PROXY=http://127.0.0.1:7890
NO_PROXY=127.0.0.1,localhost
```

Проверить локальное состояние провайдеров:

```bash
python aisearch.py doctor
```

## Использование в качестве навыка

В корне этого репозитория находится файл `SKILL.md`. После клонирования репозитория и установки зависимостей Python агент может использовать сам репозиторий как каталог навыка. Агент должен выполнять команды из этого корня навыка, чтобы `aisearch.py` мог загрузить локальное дерево исходного кода и `.env`.

Минимальный рабочий процесс:

```bash
git clone git@github.com:lzQ78/ai-search-skill.git
cd ai-search-skill
cp .env.example .env
python aisearch.py doctor
```

Затем подключите этот репозиторий к системе навыков вашего агента.

Устанавливайте весь каталог репозитория целиком, а не только `SKILL.md`. Навык вызывает локальный CLI и нуждается в дереве исходного кода и `.env` рядом с ним.

Пути установки для Cursor, Claude Code и Codex см. в [docs/INSTALL_SKILL.md](docs/INSTALL_SKILL.md).

## Использование CLI

Запустить полное исследование:

```bash
python aisearch.py research --query "latest Python release" --format json
```

Выполнить сравнительный запрос с явным повышением оценки доменов:

```bash
python aisearch.py research \
  --query "Bun vs Deno" \
  --intent comparison \
  --domain-boost github.com,deno.com,bun.sh \
  --format json
```

Исследовать GitHub issue и извлечь ссылки на ветки:

```bash
python aisearch.py research \
  --query "https://github.com/owner/repo/issues/123" \
  --thread-depth 1 \
  --format json
```

Только поиск, без загрузки страниц и проверки:

```bash
python aisearch.py search \
  --query "AI search agents" \
  --providers tavily,brave,exa \
  --format json
```

Загрузить один URL:

```bash
python aisearch.py fetch --url "https://example.com" --format json
```

## Параметры исследования

Профили управляют стоимостью и глубиной:

| Профиль | Поведение |
|---|---|
| `quick` | Меньше провайдеров, загрузка топ-2 страниц. |
| `balanced` | По умолчанию: максимум 4 поисковых провайдера, загрузка топ-5 страниц. |
| `deep` | Более широкое использование провайдеров, загрузка топ-10 страниц. |

Полезные параметры:

| Параметр | Значение |
|---|---|
| `--intent auto|factual|status|comparison|tutorial|exploratory|news|resource|technical|academic` | Переопределить автоматическое определение намерения. |
| `--domain-boost github.com,docs.example.com` | Повысить оценку авторитетности для выбранных доменов. |
| `--thread-depth 0|1|2|3` | Переходить по ссылкам на ветки обсуждений. |
| `--max-thread-fetches 3` | Ограничить количество загрузок веток. |
| `--content-fallback auto|off|mineru` | Управлять резервным извлечением контента. |

Намерение влияет на расширение запроса, маршрутизацию провайдеров, обработку свежести и оценку источников.

## Контракт вывода

`research` возвращает JSON со следующей структурой верхнего уровня:

```json
{
  "schema_version": "1.1",
  "query": "...",
  "profile": "balanced",
  "intent": "status",
  "plan": {},
  "confidence": "high",
  "claims": [],
  "sources": [],
  "conflicts": [],
  "thread_refs": [],
  "content_artifacts": [],
  "provider_runs": []
}
```

Важные поля:

| Поле | Значение |
|---|---|
| `plan` | Определённое намерение, сгенерированные ракурсы запроса, свежесть и бюджеты. |
| `sources` | Дедуплицированные кандидаты доказательств. Отдавайте предпочтение загруженным источникам перед сниппетами. |
| `claims` | Минимальная сводка доказательств для агента. Не является финальным текстом ответа. |
| `conflicts` | Простые обнаруженные конфликты между источниками. |
| `thread_refs` | Ссылки, найденные в GitHub issue, PR или страницах-обсуждениях. Рассматривайте как зацепки до загрузки. |
| `content_artifacts` | Отслеживаемые результаты работы резервных экстракторов, таких как MinerU. |
| `provider_runs` | Статус, время выполнения и ошибки по каждому провайдеру. |

## Диагностика ответа

Когда агент использует этот навык, итоговый ответ должен начинаться с блока диагностики на китайском языке, сформированного из `provider_runs`, например:

```text
AI Search Skill 使用情况：
- 状态：已使用
- 成功搜索：tavily, exa
- 成功抓取：firecrawl, tavily
- 跳过：brave 缺少 BRAVE_API_KEY；perplexity 缺少 PERPLEXITY_API_KEY
- 报错：jina search ConnectTimeout；firecrawl fetch 403
- 未使用：mineru
```

Если ни один провайдер не вернул пригодных доказательств, агент должен явно сообщить об этом перед ответом:

```text
AI Search Skill 使用情况：
- 状态：已使用，但未获得可用证据
- 成功搜索：无
- 成功抓取：无
- 跳过：brave 缺少 BRAVE_API_KEY
- 报错：jina search ConnectTimeout
- 未使用：无
```

Это сделано намеренно. Так отсутствующие ключи, истёкшие ключи, сбои провайдеров и пустые результаты поиска становятся видимыми пользователю.

## Принципы проектирования

- Доказательства на первом месте. CLI возвращает структурированные данные, а не пишет итоговый ответ.
- Сбои провайдеров изолированы. Ошибка одного провайдера не должна приводить к сбою всего запуска.
- ИИ-синтез — не доказательство. Сгенерированный моделью результат поиска рассматривается как зацепка.
- Загрузка источника имеет значение. Сниппеты полезны, но загруженные страницы имеют больший вес.
- Контракты остаются стабильными. Новые поля по возможности должны быть аддитивными.
- Корневой `SKILL.md` является единственной официальной точкой входа навыка.

## Тесты

```bash
python -m pytest
```

Набор тестов охватывает маршрутизацию планировщика, полезные нагрузки провайдеров, резервное чтение, верификацию, поведение CLI, оценку и извлечение ссылок на ветки.

Тесты с реальными провайдерами по умолчанию отключены. Используйте их только при добавлении реальных проверок API:

```bash
RUN_LIVE_SEARCH_TESTS=1 python -m pytest
```

PowerShell:

```powershell
$env:RUN_LIVE_SEARCH_TESTS = "1"
python -m pytest
```

## Текущие ограничения

- Обнаружение конфликтов намеренно сделано простым. Оно выявляет очевидные расхождения в годах, но не полные противоречия на уровне утверждений.
- Поддержка MinerU опциональна и зависит от действительного `MINERU_API_TOKEN`.
- Извлечение веток в первую очередь ориентировано на ссылки GitHub issue/PR. Для HN, Reddit, V2EX и обычных страниц используется более лёгкое извлечение URL/ссылок.
- Вывод предназначен для агентов. По умолчанию это не отчёт для чтения человеком.
