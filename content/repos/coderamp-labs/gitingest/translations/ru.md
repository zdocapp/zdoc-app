# Gitingest

[![Скриншот главной страницы Gitingest](https://raw.githubusercontent.com/coderamp-labs/gitingest/refs/heads/main/docs/frontpage.png)](https://gitingest.com)

<!-- Badges -->
<!-- markdownlint-disable MD033 -->
<p align="center">
  <!-- row 1 — install & compat -->
  <a href="https://pypi.org/project/gitingest"><img src="https://img.shields.io/pypi/v/gitingest.svg" alt="PyPI"></a>
  <a href="https://pypi.org/project/gitingest"><img src="https://img.shields.io/pypi/pyversions/gitingest.svg" alt="Python Versions"></a>
  <br>
  <!-- row 2 — quality & community -->
  <a href="https://github.com/coderamp-labs/gitingest/actions/workflows/ci.yml?query=branch%3Amain"><img src="https://github.com/coderamp-labs/gitingest/actions/workflows/ci.yml/badge.svg?branch=main" alt="CI"></a>

  <a href="https://github.com/astral-sh/ruff"><img src="https://img.shields.io/endpoint?url=https://raw.githubusercontent.com/astral-sh/ruff/main/assets/badge/v2.json" alt="Ruff"></a>
  <a href="https://scorecard.dev/viewer/?uri=github.com/coderamp-labs/gitingest"><img src="https://api.scorecard.dev/projects/github.com/coderamp-labs/gitingest/badge" alt="OpenSSF Scorecard"></a>
  <br>
  <a href="https://github.com/coderamp-labs/gitingest/blob/main/LICENSE"><img src="https://img.shields.io/github/license/coderamp-labs/gitingest.svg" alt="License"></a>
  <a href="https://pepy.tech/project/gitingest"><img src="https://pepy.tech/badge/gitingest" alt="Downloads"></a>
  <a href="https://github.com/coderamp-labs/gitingest"><img src="https://img.shields.io/github/stars/coderamp-labs/gitingest" alt="GitHub Stars"></a>
  <a href="https://discord.com/invite/zerRaGK9EC"><img src="https://img.shields.io/badge/Discord-Join_chat-5865F2?logo=discord&logoColor=white" alt="Discord"></a>
  <br>
  <a href="https://trendshift.io/repositories/13519"><img src="https://trendshift.io/api/badge/repositories/13519" alt="Trendshift" height="50"></a>
</p>
<!-- markdownlint-enable MD033 -->

Превратите любой Git-репозиторий в удобный для промптов текстовый дайджест для LLM.

Вы также можете заменить `hub` на `ingest` в любом URL-адресе GitHub, чтобы получить соответствующий дайджест.

<!-- Extensions -->
[gitingest.com](https://gitingest.com) · [Расширение для Chrome](https://chromewebstore.google.com/detail/adfjahbijlkjfoicpjkhjicpjpjfaood) · [Дополнение для Firefox](https://addons.mozilla.org/firefox/addon/gitingest)

<!-- Languages -->
[Deutsch](https://www.readme-i18n.com/coderamp-labs/gitingest?lang=de) |
[Español](https://www.readme-i18n.com/coderamp-labs/gitingest?lang=es) |
[Français](https://www.readme-i18n.com/coderamp-labs/gitingest?lang=fr) |
[日本語](https://www.readme-i18n.com/coderamp-labs/gitingest?lang=ja) |
[한국어](https://www.readme-i18n.com/coderamp-labs/gitingest?lang=ko) |
[Português](https://www.readme-i18n.com/coderamp-labs/gitingest?lang=pt) |
[Русский](https://www.readme-i18n.com/coderamp-labs/gitingest?lang=ru) |
[中文](https://www.readme-i18n.com/coderamp-labs/gitingest?lang=zh)

## 🚀 Возможности

- **Удобный контекст кода**: Получите текстовый дайджест из URL-адреса Git-репозитория или локального каталога
- **Умное форматирование**: Формат вывода, оптимизированный для промптов LLM
- **Статистика по**:
  - Структуре файлов и каталогов
  - Размеру извлечённых данных
  - Количеству токенов
- **CLI-инструмент**: Запускайте как команду оболочки
- **Python-пакет**: Импортируйте в свой код

## 📚 Требования

- Python 3.8+
- Для приватных репозиториев: персональный токен доступа (PAT) GitHub. [Сгенерируйте свой токен **здесь**!](https://github.com/settings/tokens/new?description=gitingest&scopes=repo)

### 📦 Установка

Gitingest доступен на [PyPI](https://pypi.org/project/gitingest/).
Вы можете установить его с помощью `pip`:

```bash
pip install gitingest
```

или

```bash
pip install gitingest[server]
```

чтобы включить серверные зависимости для самостоятельного хостинга.

Однако может быть хорошей идеей использовать `pipx` для установки.
Вы можете установить `pipx` с помощью предпочитаемого менеджера пакетов.

```bash
brew install pipx
apt install pipx
scoop install pipx
...
```

Если вы используете pipx впервые, выполните:

```bash
pipx ensurepath
```

```bash
# install gitingest
pipx install gitingest
```

## 🧩 Использование расширения для браузера

<!-- markdownlint-disable MD033 -->
<a href="https://chromewebstore.google.com/detail/adfjahbijlkjfoicpjkhjicpjpjfaood" target="_blank" title="Установить расширение Gitingest из Chrome Web Store"><img height="48" src="https://github.com/user-attachments/assets/20a6e44b-fd46-4e6c-8ea6-aad436035753" alt="Доступно в Chrome Web Store" /></a>
<a href="https://addons.mozilla.org/firefox/addon/gitingest" target="_blank" title="Установить расширение Gitingest из Firefox Add-ons"><img height="48" src="https://github.com/user-attachments/assets/c0e99e6b-97cf-4af2-9737-099db7d3538b" alt="Установить дополнение для Firefox" /></a>
<a href="https://microsoftedge.microsoft.com/addons/detail/nfobhllgcekbmpifkjlopfdfdmljmipf" target="_blank" title="Установить расширение Gitingest из Microsoft Edge Add-ons"><img height="48" src="https://github.com/user-attachments/assets/204157eb-4cae-4c0e-b2cb-db514419fd9e" alt="Установить из Edge Add-ons" /></a>
<!-- markdownlint-enable MD033 -->

Исходный код расширения открыт в репозитории [lcandy2/gitingest-extension](https://github.com/lcandy2/gitingest-extension).

Приветствуются отчёты об ошибках (issues) и запросы на новые функции.

## 💡 Использование в командной строке

Инструмент командной строки `gitingest` позволяет анализировать кодовые базы и создавать текстовый дамп их содержимого.

```bash
# Basic usage (writes to digest.txt by default)
gitingest /path/to/directory

# From URL
gitingest https://github.com/coderamp-labs/gitingest

# or from specific subdirectory
gitingest https://github.com/coderamp-labs/gitingest/tree/main/src/gitingest/utils
```

Для приватных репозиториев используйте опцию `--token/-t`.

```bash
# Get your token from https://github.com/settings/personal-access-tokens
gitingest https://github.com/username/private-repo --token github_pat_...

# Or set it as an environment variable
export GITHUB_TOKEN=github_pat_...
gitingest https://github.com/username/private-repo

# Include repository submodules
gitingest https://github.com/username/repo-with-submodules --include-submodules
```

По умолчанию файлы, перечисленные в `.gitignore`, пропускаются. Используйте `--include-gitignored`, если эти файлы нужны в дайджесте.

По умолчанию дайджест записывается в текстовый файл (`digest.txt`) в текущем рабочем каталоге. Вы можете настроить вывод двумя способами:

- Используйте `--output/-o <filename>` для записи в конкретный файл.
- Используйте `--output/-o -` для вывода напрямую в `STDOUT` (удобно для передачи по конвейеру другим инструментам).

Дополнительные опции и подробности использования смотрите с помощью:

```bash
gitingest --help
```

## 🐍 Использование в качестве Python-пакета

```python
# Synchronous usage
from gitingest import ingest

summary, tree, content = ingest("path/to/directory")

# or from URL
summary, tree, content = ingest("https://github.com/coderamp-labs/gitingest")

# or from a specific subdirectory
summary, tree, content = ingest("https://github.com/coderamp-labs/gitingest/tree/main/src/gitingest/utils")
```

Для приватных репозиториев можно передать токен:

```python
# Using token parameter
summary, tree, content = ingest("https://github.com/username/private-repo", token="github_pat_...")

# Or set it as an environment variable
import os
os.environ["GITHUB_TOKEN"] = "github_pat_..."
summary, tree, content = ingest("https://github.com/username/private-repo")

# Include repository submodules
summary, tree, content = ingest("https://github.com/username/repo-with-submodules", include_submodules=True)
```

По умолчанию файл не записывается, но это можно включить с помощью аргумента `output`.

```python
# Asynchronous usage
from gitingest import ingest_async
import asyncio

result = asyncio.run(ingest_async("path/to/directory"))
```

### Использование в Jupyter Notebook

```python
from gitingest import ingest_async

# Use await directly in Jupyter
summary, tree, content = await ingest_async("path/to/directory")

```

Это связано с тем, что блокноты Jupyter по умолчанию асинхронны.

## 🐳 Самостоятельный хостинг

### С использованием Docker

1. Соберите образ:

   ``` bash
   docker build -t gitingest .
   ```

2. Запустите контейнер:

   ``` bash
   docker run -d --name gitingest -p 8000:8000 gitingest
   ```

Приложение будет доступно по адресу `http://localhost:8000`.

Если вы размещаете его на домене, вы можете указать разрешённые имена хостов через переменную окружения `ALLOWED_HOSTS`.

   ```bash
   # Default: "gitingest.com, *.gitingest.com, localhost, 127.0.0.1".
   ALLOWED_HOSTS="example.com, localhost, 127.0.0.1"
   ```

### Переменные окружения

Приложение можно настроить с помощью следующих переменных окружения:

- **ALLOWED_HOSTS**: Список разрешённых имён хостов через запятую (по умолчанию: "gitingest.com, *.gitingest.com, localhost, 127.0.0.1")
- **GITINGEST_METRICS_ENABLED**: Включить сервер метрик Prometheus (установите любое значение для включения)
- **GITINGEST_METRICS_HOST**: Хост для сервера метрик (по умолчанию: "127.0.0.1")
- **GITINGEST_METRICS_PORT**: Порт для сервера метрик (по умолчанию: "9090")
- **GITINGEST_SENTRY_ENABLED**: Включить отслеживание ошибок Sentry (установите любое значение для включения)
- **GITINGEST_SENTRY_DSN**: Sentry DSN (обязателен, если Sentry включён)
- **GITINGEST_SENTRY_TRACES_SAMPLE_RATE**: Частота семплирования данных производительности (по умолчанию: "1.0", диапазон: 0.0-1.0)
- **GITINGEST_SENTRY_PROFILE_SESSION_SAMPLE_RATE**: Частота семплирования сеансов профилирования (по умолчанию: "1.0", диапазон: 0.0-1.0)
- **GITINGEST_SENTRY_PROFILE_LIFECYCLE**: Режим жизненного цикла профилирования (по умолчанию: "trace")
- **GITINGEST_SENTRY_SEND_DEFAULT_PII**: Отправлять персональные данные по умолчанию (по умолчанию: "true")
- **S3_ALIAS_HOST**: Публичный URL/CDN для доступа к ресурсам S3 (по умолчанию: "127.0.0.1:9000/gitingest-bucket")
- **S3_DIRECTORY_PREFIX**: Необязательный префикс для путей файлов в S3 (если задан, добавляется ко всем путям S3)

### С использованием Docker Compose

Проект включает файл `compose.yml`, который позволяет легко запускать приложение как в среде разработки, так и в продакшене.

#### Структура файла Compose

В файле `compose.yml` используются YAML-якори с `&app-base` и `<<: *app-base` для определения общей конфигурации, разделяемой между сервисами:

```yaml
# Common base configuration for all services
x-app-base: &app-base
  build:
    context: .
    dockerfile: Dockerfile
  ports:
    - "${APP_WEB_BIND:-8000}:8000"  # Main application port
    - "${GITINGEST_METRICS_HOST:-127.0.0.1}:${GITINGEST_METRICS_PORT:-9090}:9090"  # Metrics port
  # ... other common configurations
```

#### Сервисы

Файл определяет три сервиса:

1. **app**: Конфигурация продакшен-сервиса
   - Использует профиль `prod`
   - Устанавливает окружение Sentry в "production"
   - Настроен для стабильной работы с `restart: unless-stopped`

2. **app-dev**: Конфигурация сервиса разработки
   - Использует профиль `dev`
   - Включает режим отладки
   - Монтирует исходный код для живой разработки
   - Использует горячую перезагрузку (hot reloading) для более быстрой разработки

3. **minio**: S3-совместимое объектное хранилище для разработки
   - Использует профиль `dev` (доступен только в режиме разработки)
   - Предоставляет S3-совместимое хранилище для локальной разработки
   - Доступен по адресам:
     - API: порт 9000 ([localhost:9000](http://localhost:9000))
     - Веб-консоль: порт 9001 ([localhost:9001](http://localhost:9001))
   - Учётные данные администратора по умолчанию:
     - Имя пользователя: `minioadmin`
     - Пароль: `minioadmin`
   - Настраивается через переменные окружения:
     - `MINIO_ROOT_USER`: Пользовательское имя администратора (по умолчанию: minioadmin)
     - `MINIO_ROOT_PASSWORD`: Пользовательский пароль администратора (по умолчанию: minioadmin)
   - Включает постоянное хранилище через Docker-том
   - Автоматически создаёт бакет и учётные данные приложения:
     - Имя бакета: `gitingest-bucket` (настраивается через `S3_BUCKET_NAME`)
     - Ключ доступа: `gitingest` (настраивается через `S3_ACCESS_KEY`)
     - Секретный ключ: `gitingest123` (настраивается через `S3_SECRET_KEY`)
   - Эти учётные данные автоматически передаются сервису app-dev через переменные окружения:
     - `S3_ENDPOINT`: URL сервера MinIO
     - `S3_ACCESS_KEY`: Ключ доступа для бакета S3
     - `S3_SECRET_KEY`: Секретный ключ для бакета S3
     - `S3_BUCKET_NAME`: Имя бакета S3
     - `S3_REGION`: Регион для бакета S3 (по умолчанию: us-east-1)
     - `S3_ALIAS_HOST`: Публичный URL/CDN для доступа к ресурсам S3 (по умолчанию: "127.0.0.1:9000/gitingest-bucket")

#### Примеры использования

Для запуска приложения в режиме разработки:

```bash
docker compose --profile dev up
```

Для запуска приложения в продакшен-режиме:

```bash
docker compose --profile prod up -d
```

Для сборки и запуска приложения:

```bash
docker compose --profile prod build
docker compose --profile prod up -d
```

## 🤝 Участие в разработке

### Нетехнические способы помочь

- **Создать Issue**: Если вы нашли ошибку или у вас есть идея новой функции, пожалуйста, [создайте issue](https://github.com/coderamp-labs/gitingest/issues/new) на GitHub. Это поможет нам отслеживать и приоритизировать ваш запрос.
- **Рассказать другим**: Если вам нравится Gitingest, поделитесь им с друзьями, коллегами и в соцсетях. Это поможет развивать сообщество и делать Gitingest ещё лучше.
- **Использовать Gitingest**: Лучшая обратная связь приходит из реального использования! Если вы столкнулись с проблемами или у вас есть идеи по улучшению, сообщите нам, [создав issue](https://github.com/coderamp-labs/gitingest/issues/new) на GitHub или написав в [Discord](https://discord.com/invite/zerRaGK9EC).

### Технические способы помочь

Gitingest стремится быть дружелюбным к новым участникам, предлагая простую кодовую базу на Python и HTML. Если вам понадобится помощь при работе с кодом, свяжитесь с нами в [Discord](https://discord.com/invite/zerRaGK9EC). Подробные инструкции по созданию pull request смотрите в [CONTRIBUTING.md](./CONTRIBUTING.md).

## 🛠️ Стек технологий

- [Tailwind CSS](https://tailwindcss.com) - Фронтенд
- [FastAPI](https://github.com/fastapi/fastapi) - Бэкенд-фреймворк
- [Jinja2](https://jinja.palletsprojects.com) - HTML-шаблонизатор
- [tiktoken](https://github.com/openai/tiktoken) - Оценка количества токенов
- [posthog](https://github.com/PostHog/posthog) - Отличная аналитика
- [Sentry](https://sentry.io) - Отслеживание ошибок и мониторинг производительности

### Ищете пакет для JavaScript/FileSystemNode?

Обратите внимание на NPM-альтернативу 📦 Repomix: <https://github.com/yamadashy/repomix>

## 🚀 Рост проекта

[![Star History Chart](https://api.star-history.com/svg?repos=coderamp-labs/gitingest&type=Date)](https://star-history.com/#coderamp-labs/gitingest&Date)
