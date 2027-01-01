<div align="center">

<img src="https://img.pub/p/e810c5680509b4f051a5.png" width="128" alt="LandPPT Logo" />

# LandPPT

Платформа генерации презентаций на базе LLM: введите тему или загрузите документ, чтобы создать редактируемые слайды HTML / SVG с поддержкой текстов выступлений, постраничной озвучки, видеопрезентаций и экспорта в различные форматы.

[![GitHub stars](https://img.shields.io/github/stars/sligter/LandPPT?style=flat-square)](https://github.com/sligter/LandPPT/stargazers)
[![GitHub forks](https://img.shields.io/github/forks/sligter/LandPPT?style=flat-square)](https://github.com/sligter/LandPPT/network)
[![GitHub issues](https://img.shields.io/github/issues/sligter/LandPPT?style=flat-square)](https://github.com/sligter/LandPPT/issues)
[![License](https://img.shields.io/badge/license-Apache%202.0-blue.svg?style=flat-square)](LICENSE)
[![Python](https://img.shields.io/badge/python-3.11+-blue.svg?style=flat-square)](https://www.python.org)
[![FastAPI](https://img.shields.io/badge/FastAPI-0.104+-green.svg?style=flat-square)](https://fastapi.tiangolo.com)
[![Docker](https://img.shields.io/badge/docker-supported-blue.svg?style=flat-square)](https://hub.docker.com/r/bradleylzh/landppt)

**Упрощённый китайский** · [English](README_EN.md) · Текущая версия `0.6.0`

<!-- Keep these links. Translations will automatically update with the README. -->
[Deutsch](https://zdoc.app/de/sligter/LandPPT) | 
[Español](https://zdoc.app/es/sligter/LandPPT) | 
[Français](https://zdoc.app/fr/sligter/LandPPT) | 
[日本語](https://zdoc.app/ja/sligter/LandPPT) | 
[한국어](https://zdoc.app/ko/sligter/LandPPT) | 
[Português](https://zdoc.app/pt/sligter/LandPPT) | 
[Русский](https://zdoc.app/ru/sligter/LandPPT)

[Документация](http://landppt-doc.52yyds.top/docs) · [Docker Hub](https://hub.docker.com/r/bradleylzh/landppt) · [Issues](https://github.com/sligter/LandPPT/issues) · [Discussions](https://github.com/sligter/LandPPT/discussions) · [Руководство по развёртыванию](deploy/README.md)

</div>

## ❤️ Спонсоры

Проект поддерживается спонсором <a href="https://a6api.ai/?auth=register&aff=SiOW">A6API (биржа A6 Token)</a> · **[Хотите разместиться здесь?](mailto:ai@yydsapp.com)**

<details open>
<summary>Нажмите, чтобы свернуть</summary>

<table>
  <tr>
    <td width="300"><a href="https://a6api.ai/?auth=register&aff=SiOW"><img src="assets/sponsors/a6api.jpg" alt="A6API (биржа A6 Token)" width="280"></a></td>
    <td>
      <strong>Биржа AI-токенов · Маркетплейс токенов по минимальным ценам</strong><br>
      🛒 <strong>Конкуренция тысяч поставщиков и сравнение цен в одном месте</strong>: коэффициент GPT от 0,01; умная маршрутизация автоматически выбирает быстрый и выгодный канал — один ключ для моделей по всей сети<br>
      🛡 <strong>Гарантия подлинных каналов, компенсация ×10 при подделке</strong>: строгий контроль против подмены, фальсификации и завышения расхода токенов — низкая цена без компромиссов по качеству<br>
      🎁 <strong>10 млн токенов бесплатно каждый день</strong>: ежедневное автоматическое обновление; за каждого приглашённого друга дополнительно начисляется 10 млн токенов без срока действия
    </td>
  </tr>
</table>

</details>

## Обзор интерфейса

<table>
  <tr>
    <td width="50%" align="center">
      <img src="assets/screenshots/home.png" alt="Страница обзора продукта" />
      <br /><sub>Страница обзора продукта</sub>
    </td>
    <td width="50%" align="center">
      <img src="assets/screenshots/dashboard.png" alt="Главная страница создания и недавние проекты" />
      <br /><sub>Главная страница создания и недавние проекты</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" align="center">
      <img src="assets/screenshots/editor.png" alt="Рабочая область редактора: тема Древнего Рима" />
      <br /><sub>Рабочая область редактора и AI-ассистент (пример 1)</sub>
    </td>
    <td width="50%" align="center">
      <img src="assets/screenshots/editor-2.png" alt="Рабочая область редактора: тема куртки" />
      <br /><sub>Рабочая область редактора и AI-ассистент (пример 2)</sub>
    </td>
  </tr>
</table>

<details>
<summary>Показать больше примеров (генерация текста выступления / результаты экспорта)</summary>

<p align="center">
  <img src="https://img.pub/p/c53b752e0a6833c0ee87.png" alt="Пример генерации текста выступления" />
  <br /><sub>Генерация текста выступления</sub>
</p>
<p align="center">
  <img src="https://img.pub/p/62694101810bfa472db9.png" alt="Пример результата экспорта" />
  <br /><sub>Результат экспорта</sub>
</p>

</details>

## Основные возможности

- **Парсинг документов разных форматов и веб-исследование**: поддержка `.pdf`, `.docx`, `.xlsx`, `.pptx`, `.md`, `.txt`, `.jpg`, `.jpeg`, `.png` (файлы Office парсятся через MarkItDown и должны содержать редактируемый текст; форматы `.doc` / `.xls` / `.ppt` не поддерживаются). Поддерживается веб-поиск и суммаризация через Tavily и SearXNG.
- **Двухрежимная генерация слайдов**:
  - *Стандартный режим (HTML)*: уточнение требований → редактирование структуры → отслеживание задач → параллельная генерация HTML-слайдов; поддерживаются глобальные мастер-шаблоны, тематические шаблоны и диалоговое редактирование через боковую панель AI.
  - *Быстрый режим (пакеты SVG-шаблонов)*: ИИ формирует структурированный контент, подбирает макет из переиспользуемого пакета шаблонов и заполняет SVG-компоненты; поддерживаются встроенные пакеты, импорт пакетов, создание из `.pptx` / `.potx` / `.ppsx` («визуальное воспроизведение» или «сохранение исходного фона», лимит 50 МБ / 40 страниц на файл), а также генерация с помощью ИИ.
- **Поддержка множества моделей и ролевая маршрутизация**: OpenAI, Anthropic Claude, Google Gemini, Azure OpenAI, Ollama и OpenAI-совместимые API (DeepSeek, Moonshot, Qwen и др.). Можно назначать отдельные модели для структуры, слайдов, редактирования, шаблонов и текста выступления.
- **Подбор и генерация изображений из разных источников**: локальная библиотека изображений, Pixabay / Unsplash и AI-генерация (OpenAI DALL·E, Gemini, SiliconFlow, Pollinations); по умолчанию отключено (включается через `ENABLE_IMAGE_SERVICE=true`).
- **Тексты выступлений, озвучка и видеопрезентации**: генерация текстов выступлений в DOCX / Markdown / заметках PPT; постраничная озвучка через Edge-TTS, Fish Audio и ComfyUI Qwen3-TD с экспортом MP4-видео 1080p (30/60fps) и субтитров через `ffmpeg`; публичная страница просмотра поддерживает воспроизведение аудио и субтитров.
- **Учётные записи и мультитенантное развёртывание**: вход по имени пользователя/email, GitHub / Linux Do OAuth, подтверждение почты, ограничение частоты регистраций, Cloudflare Turnstile и опциональная система кредитов. Фоновые задачи (PDF / PPTX / видео) выполняются асинхронно через Worker.
- **Автоматизация и интеграции**: встроенный сервер Streamable HTTP MCP, OpenAI-совместимые эндпоинты (`/v1/chat/completions`, `/v1/completions`, `/v1/models`) и REST API с аутентификацией по API Key.

### PPTX и другие способы экспорта

Помимо PDF, HTML, изображений, DOCX и Markdown, для PPTX доступны 5 способов экспорта:

| Способ экспорта | Подходящие слайды | Особенности | Дополнительные зависимости |
| :--- | :--- | :--- | :--- |
| Клиентский экспорт PPTX (Beta) | HTML-страницы | Конвертация в браузере; текст и поддерживаемые фигуры редактируемы | Нет |
| PPTX с нативными объектами SVG | SVG-страницы | Текст и графика преобразуются в нативные объекты PowerPoint | Нет |
| Векторный SVG PPTX высокой точности | SVG-страницы | Один цельный SVG-слой на страницу для максимальной визуальной точности | Нет |
| PPTX на основе изображений | Все | Серверный рендеринг скриншотов; наилучшая точность сложных макетов, без редактирования внутри слайда | Нет |
| Стандартный PPTX (устаревший способ) | HTML-страницы | Отображается только после включения администратором и настройки лицензии | `APRYSE_LICENSE_KEY` |

## Быстрый старт

### Требования к окружению

- Python 3.11+ (для локального запуска из исходного кода)
- Node.js 22.12+ (обязательно для локальной сборки фронтенда из исходников)
- SQLite 3 (локально по умолчанию, внешняя БД не требуется)
- `ffmpeg` (обязательно для экспорта видеопрезентаций)
- Docker & Docker Compose (опционально для контейнерного развёртывания)

### Способ 1: локальный запуск (uv)

```bash
git clone https://github.com/sligter/LandPPT.git
cd LandPPT

# Сборка фронтенд-ресурсов Ant Design
npm ci --prefix frontend
npm run build --prefix frontend

# Установка зависимостей Python
uv sync --extra dev

# Инициализация конфигурации (укажите API Key хотя бы одного AI-провайдера)
cp .env.example .env

# 启动服务（默认 http://localhost:8000，SQLite + 内存缓存）
uv run python run.py
```

<details>
<summary>Установка через pip (без uv)</summary>

```bash
git clone https://github.com/sligter/LandPPT.git
cd LandPPT

python -m venv venv
# Windows: venv\Scripts\activate
# macOS / Linux: source venv/bin/activate

npm ci --prefix frontend
npm run build --prefix frontend
pip install -e .
cp .env.example .env
python run.py
```

</details>

### Способ 2: Docker Compose (рекомендуется для продакшена)

`docker-compose.yml` оркестрирует `landppt` (Web), `worker`, PostgreSQL, Valkey, RustFS (включая автосоздание бакетов `rustfs-init`) и `pptx-renderer`:

```bash
cp .env.example .env
# Перед запуском в продакшене обязательно измените: AI API Key, SECRET_KEY, POSTGRES_PASSWORD

docker compose up -d
docker compose logs -f landppt
```

- Веб-интерфейс: `http://localhost:8000` (настраивается через `LANDPPT_PORT`)
- Документация API: `http://localhost:8000/docs`
- Проверка состояния: `http://localhost:8000/health`
- Консоль RustFS: `http://localhost:9001` (совместимо со старыми переменными `MINIO_ROOT_USER` / `MINIO_ROOT_PASSWORD`)

> В продакшен-конфигурации автоинициализация администратора по умолчанию отключена. При первом развёртывании задайте `LANDPPT_BOOTSTRAP_ADMIN_ENABLED=true` и учётные данные администратора, а после входа сразу смените пароль или отключите эту опцию.

### Способ 3: один контейнер Docker

```bash
# Предварительно подготовьте .env в текущем каталоге (минимум с AI API Key)
docker pull bradleylzh/landppt:latest

docker run -d \
  --name landppt \
  -p 8000:8000 \
  -v $(pwd)/.env:/app/.env \
  -v landppt_data:/app/data \
  -v landppt_uploads:/app/uploads \
  -v landppt_reports:/app/research_reports \
  -v landppt_cache:/app/temp \
  -v landppt_lib:/app/lib \
  bradleylzh/landppt:latest
```

### Способ 4: развёртывание в один клик на Railway

[![Deploy on Railway](https://railway.com/button.svg)](https://railway.com/deploy/landppt-ai-presentations)

Используется официальный образ `bradleylzh/landppt` и одноузловой PostgreSQL; файлы хранятся в постоянном томе `/app/data`. При каждом развёртывании автоматически генерируются случайный `SECRET_KEY` и пароль администратора (см. переменную окружения `LANDPPT_BOOTSTRAP_ADMIN_PASSWORD`).

<details>
<summary>Hot Reload для разработки, отладка фронтенда и регрессионные UI-тесты</summary>

```bash
cp .env.example .env
npm ci --prefix frontend
npm run build --prefix frontend
docker compose -f docker-compose-dev.yaml up -d --build
```

- Конфигурация для разработки монтирует локальный исходный код с включённым Hot Reload и создаёт учётную запись по умолчанию `admin` / `admin123` (только для локального использования).
- Исходный код фронтенда находится в `frontend/`, результат сборки помещается в `src/landppt/web/static/antd/`; для сборки в режиме отслеживания при разработке запустите `npm run dev --prefix frontend`.
- Перед запуском изолированных регрессионных UI-тестов установите Chromium:

```bash
uv run --extra dev python -m playwright install chromium
uv run --extra dev pytest tests/test_app_ui.py tests/test_antd_ui.py tests/test_antd_projects_ui.py tests/test_antd_account_ui.py tests/test_antd_admin_ui.py tests/test_antd_admin_management_ui.py tests/test_antd_community_ui.py tests/test_antd_images_ui.py tests/test_antd_templates_ui.py tests/test_antd_creation_research_ui.py tests/test_antd_home_generator_ui.py tests/test_antd_presentation_ui.py tests/test_antd_todo_ui.py tests/test_antd_editor_ui.py tests/test_antd_remaining_ui.py tests/test_template_package_workspace_ui.py -q
```

</details>

### Миграция базы данных

По умолчанию миграции определяются и применяются автоматически при запуске (отключается через `LANDPPT_AUTO_MIGRATE_ON_STARTUP=false`). При использовании общей базы данных несколькими узлами или при обновлении со старой версии до функциональности пакетов шаблонов (миграция `019` добавляет поля вроде `template_kind` к старым шаблонам и создаёт таблицу версий) рекомендуется выполнить миграцию отдельно до запуска новой версии:

```bash
uv run python -m landppt.cli migrate
# В среде Compose:
# docker compose exec landppt python -m landppt.cli migrate
```

Подробности об общем хранилище, изоляции рендерера и Job-миграциях для Helm и Argo CD см. в [deploy/README.md](deploy/README.md#helm-and-argo-cd).

## Настройка конфигурации

Полный перечень переменных окружения приведён в [`.env.example`](.env.example), определения в исходном коде — в `src/landppt/core/config.py`.

### Минимальная конфигурация (локально)

```env
DEFAULT_AI_PROVIDER=openai
OPENAI_API_KEY=your_openai_api_key_here
# Также можно использовать ANTHROPIC_API_KEY / GOOGLE_API_KEY / локальный Ollama

HOST=0.0.0.0
PORT=8000
```

### Обязательные параметры для продакшена

```env
SECRET_KEY=replace-with-long-random-string
POSTGRES_PASSWORD=replace-with-strong-password

LANDPPT_BOOTSTRAP_ADMIN_ENABLED=false
# При первом развёртывании можно временно установить true и задать логин/пароль администратора
# LANDPPT_BOOTSTRAP_ADMIN_USERNAME=
# LANDPPT_BOOTSTRAP_ADMIN_PASSWORD=

LANDPPT_API_KEY=replace-with-strong-random-key
# Формат нескольких ключей: LANDPPT_API_KEYS=admin:prod-key,robot:n8n-key

# База данных и кеш для продакшена
# DATABASE_URL=postgresql://landppt:password@localhost:5432/landppt
# CACHE_BACKEND=valkey
# VALKEY_URL=valkey://localhost:6379
```

### Часто используемые опциональные параметры

```env
# Назначение моделей по ролям
OUTLINE_MODEL_NAME=gpt-4o-mini
SLIDE_GENERATION_MODEL_NAME=gpt-4o
SPEECH_SCRIPT_MODEL_NAME=gpt-4o-mini

# Глубокое исследование
TAVILY_API_KEY=
# SEARXNG_HOST=http://localhost:8888
# RESEARCH_PROVIDER=tavily   # tavily | searxng | both

# Сервис изображений (по умолчанию отключён)
ENABLE_IMAGE_SERVICE=true
PIXABAY_API_KEY=
UNSPLASH_ACCESS_KEY=
SILICONFLOW_API_KEY=

# Озвучка TTS (опционально)
# FISH_AUDIO_API_KEY=
# FISH_AUDIO_MODEL_ID=s2.1-pro-free
# FISH_AUDIO_REFERENCE_ID=
# COMFYUI_BASE_URL=http://127.0.0.1:8188
# COMFYUI_TTS_WORKFLOW_PATH=tests/Qwen3-TD-TTS.json

# Учётные записи / OAuth / кредиты / устаревший экспорт PPTX
# ENABLE_USER_REGISTRATION=true
# GITHUB_OAUTH_ENABLED=false
# ENABLE_CREDITS_SYSTEM=false
# APRYSE_LICENSE_KEY=
```

## Зависимости и границы возможностей

| Функция | Обязательные зависимости | Примечания |
| :--- | :--- | :--- |
| Базовая генерация (структура / HTML PPT) | Хотя бы один ключ AI Provider | Возможен локальный офлайн-инференс через Ollama |
| Глубокое исследование | `TAVILY_API_KEY` или SearXNG | Опционально |
| Веб- / AI-изображения | `ENABLE_IMAGE_SERVICE=true` + соответствующий ключ | По умолчанию отключено |
| Создание пакета шаблонов из PPTX | LibreOffice `pptx-renderer` + модель шаблонов | Встроено в Compose; для визуального воспроизведения нужна мультимодальная модель с вводом изображений |
| Экспорт видеопрезентации (MP4) | `ffmpeg` | Опционально ComfyUI / Fish Audio TTS |
| Устаревший стандартный экспорт PPTX | `APRYSE_LICENSE_KEY` (коммерческая лицензия) | По умолчанию отключено; клиентский экспорт от него не зависит |
| Продакшен-многопользовательский режим и асинхронные задачи | PostgreSQL + Valkey + RustFS + Worker | Рекомендуется использовать `docker-compose.yml` |

## MCP и автоматизация

После входа в LandPPT создайте новый ключ в разделе `Профиль → API Key` (`/auth/profile#apikeys`) и скопируйте значение заголовка с префиксом `Bearer ` в разделе `Профиль → Конфигурация MCP` (`/auth/profile#mcp`). В агенте с поддержкой Streamable HTTP укажите:

| Поле | Значение |
| :--- | :--- |
| Имя сервера | `LandPPT` |
| Тип | Streamable HTTP (подключение к URL) |
| URL | `http://127.0.0.1:8000/mcp` |
| Заголовок запроса | `Authorization: Bearer <API Key>` (или `X-API-Key: <API Key>`) |

Основные инструменты и поведение:

- **Поток генерации**: `landppt_create_project` → `landppt_generate` (последовательно `outline`, `free_template`, `slides`; проекты с выбранным пакетом шаблонов пропускают `free_template`) → `landppt_confirm_template` → `landppt_get_task`.
- **Экспорт файлов**: вызовите `landppt_export` с параметрами `project_id` и `format`. `pptx_client` запускает движок конвертации редактора в серверном Chromium и экспортирует сохранённые HTML-слайды в редактируемый PPTX без Apryse; `html` экспортирует HTML ZIP. Использование `pdf` и устаревшего стандартного `pptx` остаётся прежним.
- **Скачивание файлов**: проверяйте статус через `landppt_get_task(task_id)`. После завершения задачи `download_url` доступен для скачивания по API Key того же аккаунта или через браузерную сессию. Если требуется скачивание без авторизации, вызовите `landppt_get_download(task_id, confirm=true)` для задачи `html` или `pptx_client`. Ссылка действует 15 минут и позволяет скачать только этот файл любому, у кого она есть; повторный выпуск аннулирует старую ссылку.
- **Поиск других операций**: `landppt_search` / `landppt_describe` / `landppt_call` позволяют обращаться к интерфейсам редактирования, изображений, текстов выступлений, озвучки и др. (лимит одного запроса MCP — 4 МиБ; крупные файлы загружайте через веб-интерфейс или REST).
- **Права и безопасность**: ключ наследует права учётной записи (экспорт MP4 и автономные сценарии требуют прав администратора). Для удаления проекта, восстановления версии и создания публичной ссылки необходимо передавать `confirm=true`.
- **Удалённый доступ и Helm**: по умолчанию принимаются запросы только с локального Host; при удалённом развёртывании настройте HTTPS и задайте `LANDPPT_MCP_HOSTS=ppt.example.com` (несколько доменов через запятую; для нестандартных портов укажите порт). Установите `LANDPPT_ENABLE_MCP=false`, чтобы отключить MCP; в Helm MCP отключён по умолчанию.

## Структура проекта

```text
LandPPT/
├── src/
│   ├── landppt/          # Основное приложение FastAPI (api / web / services / database / core)
│   └── summeryanyfile/   # Пайплайн парсинга и суммаризации документов
├── frontend/             # Исходный код фронтенда Ant Design + Vite
├── assets/screenshots/   # Скриншоты превью для README
├── deploy/               # Документация и конфигурации для развёртывания
├── helm/                 # Helm Chart
├── docs/                 # Профильная документация по настройке
├── tests/                # Модульные и регрессионные UI-тесты
├── docker-compose.yml    # Продакшен-оркестрация (Web + Worker + PG + Valkey + RustFS + Renderer)
└── docker-compose-dev.yaml
```

## Часто задаваемые вопросы

**После настройки обратного прокси ссылки на изображения по-прежнему указывают на `localhost:8000`?**  
Откройте `https://your-domain.com/ai-config`, в разделе «Настройки приложения → Базовый URL (`BASE_URL`)» укажите внешний домен и сохраните. Подробнее см. [docs/base_url_configuration.md](docs/base_url_configuration.md).

**После обновления список шаблонов или API пакетов шаблонов возвращает 500?**  
Проверьте логи приложения и миграционного Job, убедившись, что миграция `019` завершилась успешно; если нет, выполните её вручную по разделу [Миграция базы данных](#数据库迁移).

**Нужно ли отдельно настраивать Jev для быстрого режима?**  
Нет, по умолчанию макет выбирается с помощью текущей AI-модели или правил. Если нужна отдельная модель принятия решений, укажите протокол, URL эндпоинта, модель и ключ в разделе «Системные настройки → Настройка модели принятия решений» и проверьте подключение.

**Как включить рендеринг пакетов шаблонов PPTX при запуске из исходников или в одном контейнере?**  
Запустите отдельно [docker-compose-pptx-renderer.yaml](docker-compose-pptx-renderer.yaml), направьте `LANDPPT_PPTX_RENDER_SPOOL` приложения на тот же общий каталог, что и у рендерера, и обеспечьте совместимые права чтения/записи пользователей контейнеров. Открывать HTTP-порт рендерера не требуется.

**Как настроить озвучку Fish Audio?**  
Введите API Key в разделе «Параметры генерации → Синтез речи TTS → Fish Audio», затем выберите Fish Audio в инструменте озвучки редактора или в настройках автономного режима (модель по умолчанию `s2.1-pro-free`, ID голоса можно оставить пустым).

## Участие в проекте и спонсорство

Сообщения о проблемах через [Issues](https://github.com/sligter/LandPPT/issues) и Pull Request приветствуются (пожалуйста, придерживайтесь Conventional Commits, например `feat(outline): ...` / `fix(web): ...`):

1. Сделайте Fork репозитория и создайте ветку (`git checkout -b feat/your-feature`)
2. Зафиксируйте изменения и запустите соответствующие тесты pytest
3. Откройте Pull Request с командами проверки; при изменениях UI или шаблонов приложите скриншоты

По вопросам спонсорства пишите на [ai@yydsapp.com](mailto:ai@yydsapp.com) или обсудите в [Discussions](https://github.com/sligter/LandPPT/discussions).

[Linux Do](https://linux.do/) — сообщество разработчиков и для разработчиков.

## Лицензия

Проект распространяется с открытым исходным кодом под лицензией [Apache License 2.0](LICENSE). Опциональный стандартный экспорт PPTX через Apryse регулируется собственными условиями коммерческой лицензии; перед включением самостоятельно проверьте соблюдение требований.

<details>
<summary>Star History</summary>

[![Star History Chart](https://api.star-history.com/svg?repos=sligter/LandPPT&type=Date)](https://www.star-history.com/#sligter/LandPPT&Date)

</details>
