# LangMap

LangMap — это онлайн-платформа языковой карты с открытым исходным кодом, развиваемая сообществом, которая собирает фразы и выражения из языков со всего мира, показывает различия между языками и служит ценным учебным ресурсом для любителей языков.

**[→ Начать работу с langmap.io](https://langmap.io/)**

<!-- Keep these links. Translations will automatically update with the README. -->
中文 |
[English](https://zdoc.app/en/tsunhua/langmap) | 
[日本語](https://zdoc.app/ja/tsunhua/langmap) | 
[Español](https://zdoc.app/es/tsunhua/langmap) | 
[français](https://zdoc.app/fr/tsunhua/langmap) | 
[Deutsch](https://zdoc.app/de/tsunhua/langmap) | 
[한국어](https://zdoc.app/ko/tsunhua/langmap) | 
[Português](https://zdoc.app/pt/tsunhua/langmap) | 
[Русский](https://zdoc.app/ru/tsunhua/langmap)


## Основные возможности

- **Языковая карта** — тепловая карта на главной странице, визуализирующая глобальное распространение и полноту корпуса каждого языка (Leaflet + OpenStreetMap)
- **Поиск выражений** — поддерживает многомерный поиск и фильтрацию по ключевым словам, языку, региону и т. д., позволяя сравнивать переводы на разные языки внутри группы выражений (Expression Group)
- **Добавление выражений** — пользователи могут добавлять новые выражения или пакетно отправлять многоязычные выражения с одинаковым смыслом; система автоматически объединяет их в Expression Group
- **Учебное руководство (Handbook)** — структурированные учебные заметки на основе Markdown; после встраивания групп выражений можно динамически переключать целевой язык и отображать переводы в реальном времени
- **Коллекции** — создавайте публичные или приватные коллекции выражений для удобной организации и обмена
- **Список языков** — просматривайте все записи по языкам и изучайте статистику корпуса для каждого языка
- **Многоязычный интерфейс** — поддерживает динамическое переключение языка интерфейса, а сообщество может помогать с переводами онлайн

> Подробное планирование функций см. в [PRD](./docs/specs/PRD.md), техническую архитектуру — в [Проектировании системной архитектуры](./docs/design/system/architecture.md).

## Технологический стек

| Уровень | Технология |
|------|------|
| Фронтенд | Vue 3 + Vite + Tailwind CSS + vue-i18n + Leaflet |
| Бэкенд | Hono + TypeScript + Cloudflare Workers |
| База данных | PostgreSQL + R2 (объектное хранилище) |
| Деплой | Cloudflare Workers + Assets |

## Разработка

### Подготовка окружения

- Node.js >= 22
- npm

### Разработка фронтенда

```bash
cd web
npm install
npm run dev
```

### Разработка бэкенда

```bash
cd backend
npm install
npm run dev
```

Бэкенд запускается локально с помощью Wrangler и подключается к локальной или тестовой PostgreSQL через `DATABASE_URL`; R2 использует локальную эмуляцию. Переводы выполняются через официальный SDK `openai` на стороне Worker-сервера с обращением к OpenAI-совместимому API Cloudflare Workers AI.

### Локальная full-stack разработка

```bash
./dev.sh
```

`./dev.sh` запускает фронтенд и Worker, а также проверяет `DATABASE_URL` в `backend/.dev.vars` или переменных окружения. Схема и миграции БД управляются через `scripts/postgres/manage.py` и не пересоздаются и не очищаются в dev-скрипте.

- `./dev.sh`: запуск локальных full-stack сервисов.
- `./dev.sh --port=8790`: привязывает локальный API к указанному порту, при этом фронтенд продолжает проксировать запросы на этот порт.
- На macOS PostgreSQL можно установить через Homebrew; приложение и импортёр не зависят от Homebrew или `psql`.

Для работы перевода необходимо настроить учётные данные Cloudflare в `backend/.dev.vars` (этот файл не коммитится):

```dotenv
CLOUDFLARE_ACCOUNT_ID="your-account-id"
CLOUDFLARE_API_TOKEN="your-workers-ai-token"
```

Локальный Wrangler автоматически загружает `.dev.vars` в Worker; токены без префикса `VITE_` не попадают в браузер через `import.meta.env` в Vite. При деплое в Cloudflare ID аккаунта уже указан в `backend/wrangler.jsonc`; задайте API-токен как секрет Worker:

```bash
cd backend
npx wrangler secret put CLOUDFLARE_API_TOKEN
```

### Полная сборка

```bash
./build.sh
```

Этот скрипт устанавливает зависимости фронтенда, собирает фронтенд-приложение и копирует артефакты сборки в каталог `backend/public`.

### Настройка базы данных

После создания пустой базы данных PostgreSQL инициализируйте базовую структуру с помощью `DATABASE_URL`:

```bash
python3 scripts/postgres/manage.py init
python3 scripts/postgres/manage.py migrate
```

На macOS можно установить и запустить локальный PostgreSQL через Homebrew:

```bash
brew install postgresql@17
brew services start postgresql@17
createdb langmap
```

Минимально необходимое содержимое локального `.dev.vars`:

```dotenv
DATABASE_URL="postgresql:///langmap"
SECRET_KEY="local-development-secret"
```

Канонические CSV-файлы словаря сначала проверяются с помощью `--check`, а затем применяются с `--apply` при том же `DATABASE_URL`; точки входа и контракты полей описаны в [реестре скриптов](./docs/runbooks/scripts-inventory.md).

### Руководство по участию

1. Сделайте форк этого репозитория
2. Создайте ветку с функцией (`git checkout -b feat/your-feature`)
3. Зафиксируйте изменения (`git commit -m 'feat: add your feature'`)
4. Отправьте ветку (`git push origin feat/your-feature`)
5. Откройте Pull Request

## Деплой

После отправки кода в ветку `main` Cloudflare автоматически выполняет сборку и деплой без ручного вмешательства.

Для ручного деплоя:

```bash
./deploy.sh
```

Эта команда сначала собирает фронтенд, а затем с помощью Wrangler развёртывает как статические ресурсы фронтенда (через Cloudflare Assets), так и API бэкенда (через Cloudflare Workers) в периферийной сети Cloudflare.

Чтобы проверить содержимое деплоя без фактической публикации:

```bash
./deploy.sh --dry-run
```

Если бэкенд не изменялся, сборку фронтенда можно пропустить:

```bash
./deploy.sh --skip-build
```

## Документация

- [Документ бизнес-требований (BRD)](./docs/specs/BRD.md)
- [Документ требований к продукту (PRD)](./docs/specs/PRD.md)
- [Проектирование системной архитектуры](./docs/design/system/architecture.md)
- [Документация API](./docs/api/)
- [Проектирование функциональных модулей](./docs/design/features/)

## Лицензия

[Apache-2.0](./LICENSE)
