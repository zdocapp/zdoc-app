# GitHub RepoVault

<!-- Keep these links. Translations will automatically update with the README. -->
<a href="https://zdoc.app/de/densw/github_repovault">Deutsch</a> |
<a href="https://zdoc.app/en/densw/github_repovault">English</a> |
<a href="https://zdoc.app/es/densw/github_repovault">Español</a> |
<a href="https://zdoc.app/fr/densw/github_repovault">français</a> |
<a href="https://zdoc.app/ja/densw/github_repovault">日本語</a> |
<a href="https://zdoc.app/ko/densw/github_repovault">한국어</a> |
<a href="https://zdoc.app/pt/densw/github_repovault">Português</a> |
<a href="https://zdoc.app/ru/densw/github_repovault">Русский</a> |
<a href="https://zdoc.app/zh/densw/github_repovault">中文</a>

GitHub RepoVault — это локальный инструмент базы знаний для ресурсов GitHub (local-first). Он позволяет собирать репозитории GitHub, статьи и ссылки на видео, автоматически получать метаданные, классифицировать и упорядочивать их, а также синхронизировать README репозиториев в базу знаний Markdown, которую можно сразу открыть в Obsidian.

Проект подходит тем, кто часто добавляет open-source проекты в избранное и хочет превратить ресурсы из Star / Watching / Fork в локальную базу материалов. Все рабочие данные по умолчанию хранятся локально, а API-ключи и GitHub Token считываются только из переменных окружения или `.env` и никогда не записываются в базу данных.

## Предпросмотр интерфейса

![Предпросмотр главной страницы RepoVault](https://github.com/densw/github_repovault/blob/main/docs/images/home.png?raw=true)

## Основные возможности

- Пакетный импорт ссылок: поддерживается ручная вставка нескольких URL.
- Импорт из аккаунта GitHub: поддерживается импорт репозиториев из Star, Watching и Fork.
- Импорт из истории браузера: извлекает посещённые репозитории GitHub из локальной истории браузера.
- Синхронизация README: в приоритете сохраняет оригинальный `README.md` из upstream-репозитория.
- Китайский README: при обнаружении нативного китайского README сохраняет его как `README_ZH.md`, а также может получать синхронизированную китайскую версию через zdoc.
- Классификация с помощью ИИ: может использовать DeepSeek или OpenAI для генерации категорий, кратких описаний, тегов и причин сохранения; при отсутствии ключа используется офлайн-классификация по правилам.
- Дружелюбность к Obsidian: формирует каталоги и индексы Markdown по структуре `Категория/Подкатегория/ИмяРесурса`.
- Локальное обслуживание Git: позволяет клонировать и обновлять (`clone` / `pull`) сохранённые репозитории GitHub в локальный каталог `repos/`.
- Локальный веб-интерфейс: FastAPI + шаблоны Jinja2 + нативный JavaScript без этапа сборки фронтенда.

## Технологический стек

- Python 3.10+
- FastAPI
- SQLite
- Jinja2
- Нативный JavaScript / CSS
- pytest
- Docker / Docker Compose

## Быстрый старт

### Windows

```powershell
git clone https://github.com/densw/github_repovault.git
cd github_repovault

py -m venv .venv
.\.venv\Scripts\Activate.ps1

py -m pip install -U pip
py -m pip install -r requirements.txt

Copy-Item .env.example .env
python -m uvicorn app.main:app --reload --host 127.0.0.1 --port 8011
```

Откройте:

```text
http://127.0.0.1:8011
```

### macOS / Linux

```bash
git clone https://github.com/densw/github_repovault.git
cd github_repovault

python3 -m venv .venv
source .venv/bin/activate

python -m pip install -U pip
python -m pip install -r requirements.txt

cp .env.example .env
python -m uvicorn app.main:app --reload --host 127.0.0.1 --port 8011
```

Откройте:

```text
http://127.0.0.1:8011
```

## Запуск в Docker

```bash
git clone https://github.com/densw/github_repovault.git
cd github_repovault
cp .env.example .env
docker compose up --build
```

Адрес сервиса по умолчанию:

```text
http://127.0.0.1:8011
```

Docker монтирует рабочие данные на хост-машину:

```text
./.env   本地配置和密钥
./data   SQLite 数据库
./vault  Obsidian Markdown 知识库
./repos  克隆下来的 GitHub 仓库
```

Эти каталоги являются локальными артефактами выполнения, и их не рекомендуется отправлять в публичные репозитории.

## Настройка конфигурации

После копирования `.env.example` в `.env` заполните нужные параметры:

```env
DEEPSEEK_API_KEY=
OPENAI_API_KEY=

GITHUB_TOKEN=
GITHUB_API_BASE_URL=https://api.github.com

DEEPSEEK_MODEL=deepseek-v4-pro
OPENAI_MODEL=gpt-5.5

TRANSLATION_PROVIDER=zdoc
```

Основные параметры:

| Параметр | Описание |
| --- | --- |
| `DEEPSEEK_API_KEY` | DeepSeek API Key для ИИ-классификации или резервного перевода |
| `OPENAI_API_KEY` | OpenAI API Key для ИИ-классификации или резервного перевода |
| `GITHUB_TOKEN` | GitHub Personal Access Token для увеличения лимитов API |
| `GITHUB_API_BASE_URL` | Адрес GitHub API, по умолчанию `https://api.github.com` |
| `TRANSLATION_PROVIDER` | Источник китайского README: `zdoc`, `api` или `disabled` |

Если ключ ИИ не указан, проект всё равно работает — для классификации и кратких описаний используются офлайн-правила.

## Рабочий процесс

```mermaid
flowchart LR
  A["提交链接或导入来源"] --> B["抓取网页 / GitHub 元数据"]
  B --> C["AI 或离线规则分类"]
  C --> D["写入 SQLite"]
  D --> E["生成 Obsidian Markdown"]
  E --> F["同步原始 README"]
  F --> G["保存中文 README"]
  F --> H["可选 clone / pull 仓库"]
```

Назначение основных каталогов:

```text
app/                 应用代码
app/services/        分类、导入、GitHub、README 同步、Vault 写入等服务
app/templates/       Jinja2 页面模板
app/static/          前端 JavaScript 和 CSS
tests/               pytest 测试
data/                本地数据库，运行时生成，不提交
vault/               本地 Obsidian 知识库，运行时生成，不提交
repos/               本地克隆仓库，运行时生成，不提交
```

## Обзор API

| Метод | Путь | Описание |
| --- | --- | --- |
| `POST` | `/api/links` | Отправить одну или несколько ссылок |
| `GET` | `/api/items` | Получить список ресурсов |
| `PATCH` | `/api/items/{id}` | Изменить данные ресурса |
| `DELETE` | `/api/items/{id}` | Переместить в корзину |
| `POST` | `/api/items/{id}/restore` | Восстановить из корзины |
| `DELETE` | `/api/items/{id}/permanent` | Безвозвратно удалить запись индекса |
| `POST` | `/api/items/{id}/reclassify` | Переклассифицировать |
| `POST` | `/api/import/browser-history` | Импортировать репозитории GitHub из истории браузера |
| `POST` | `/api/import/github` | Импортировать из GitHub Star / Watching / Fork |
| `POST` | `/api/git/update/{id}` | Обновить отдельный репозиторий и синхронизировать README |
| `POST` | `/api/git/update-all` | Обновить все репозитории GitHub |
| `POST` | `/api/readme/backfill` | Пакетно досинхронизировать недостающие README |
| `GET` | `/api/settings` | Просмотреть публичную конфигурацию |
| `PUT` | `/api/settings` | Обновить локальную конфигурацию |
| `POST` | `/api/github/token` | Задать GitHub Token в рамках текущего процесса |
| `DELETE` | `/api/github/token` | Очистить GitHub Token в рамках текущего процесса |

Эндпоинты импорта поддерживают `?wait=1`, чтобы скрипты могли дождаться завершения задачи.

## Разработка и тестирование

```powershell
.\.venv\Scripts\Activate.ps1

python -m pytest
python -m compileall app
node --check app\static\app.js
```

Соглашения проекта:

- Бэкенд остаётся на базе FastAPI с приоритетом локальной файловой системы.
- Фронтенд использует нативный JavaScript без добавления цепочки сборки Node.
- При добавлении новых параметров синхронно обновлять `.env.example` и README.
- При добавлении новых эндпоинтов или ключевого поведения дополнять тесты pytest.
- Не коммитить `.env`, базы данных, личную базу знаний, клонированные репозитории и каталоги кэша.

## Безопасность

Пожалуйста, не коммитьте следующее:

- `.env`
- `data/`
- `vault/`
- `repos/`
- `.venv/`
- `.idea/`
- `.pytest_cache/`
- Любые API-ключи, GitHub Token, приватные ключи, cookie, базы истории браузера

В файле `.env.example` в репозитории оставлены только пустые поля; реальные секреты должны храниться только в локальном `.env` или переменных окружения системы.

Для GitHub Token рекомендуется использовать минимально необходимые права. Для синхронизации README публичных репозиториев обычно достаточно чтения публичного содержимого; при доступе к приватным репозиториям выдавайте только права на чтение по мере необходимости.

## Частые вопросы

### Ошибка GitHub API 403 или нехватка лимита запросов

Укажите `GITHUB_TOKEN` в `.env` или временно вставьте GitHub Personal Access Token на странице настроек и повторите попытку.

### Китайский README не был сгенерирован

Проверьте `TRANSLATION_PROVIDER`:

- `zdoc`: пытается получить китайский README из zdoc.
- `api`: использует настроенный DeepSeek или OpenAI для перевода.
- `disabled`: сохраняет только оригинальный upstream README и уже имеющийся в репозитории китайский README.

## Лицензия

Проект распространяется с открытым исходным кодом под лицензией [MIT License](LICENSE). Вы можете свободно использовать, копировать, изменять и распространять код проекта при условии сохранения исходного уведомления об авторских правах и текста лицензии.
