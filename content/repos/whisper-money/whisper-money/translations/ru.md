<p align="center">
  <img src="https://whisper.money/images/og_whisper_money.png?20260215075346" alt="Whisper Money" width="100%">
</p>
<p align="center">
<a href="https://zdoc.app/de/whisper-money/whisper-money">Deutsch</a> |
<a href="https://zdoc.app/es/whisper-money/whisper-money">Español</a> |
<a href="https://zdoc.app/fr/whisper-money/whisper-money">français</a> |
<a href="https://zdoc.app/ja/whisper-money/whisper-money">日本語</a> |
<a href="https://zdoc.app/ko/whisper-money/whisper-money">한국어</a> |
<a href="https://zdoc.app/pt/whisper-money/whisper-money">Português</a> |
<a href="https://zdoc.app/ru/whisper-money/whisper-money">Русский</a> |
<a href="https://zdoc.app/zh/whisper-money/whisper-money">中文</a>
</p>

# Whisper Money

<img src="https://github.com/whisper-money/whisper-money/actions/workflows/ci.yml/badge.svg" /> [![CC BY-NC 4.0][cc-by-nc-shield]][cc-by-nc]

**Самый безопасный способ понять свои финансы.**

Whisper Money — это приложение для личных финансов с приоритетом конфиденциальности, которое помогает отслеживать, категоризировать и понимать ваши расходы. Мы не продаём ваши данные и не создаём рекламные профили. Весь код открыт, поэтому вы можете точно проверить, куда уходят ваши данные.

> 💬 **Присоединяйтесь к нашему сообществу:** Независимо от того, являетесь ли вы пользователем, ищущим помощь, или разработчиком, желающим внести вклад, мы будем рады видеть вас на нашем [сервере Discord](https://discord.gg/m8hUhx6D9D)! Делитесь отзывами, задавайте вопросы, обсуждайте новые функции или просто общайтесь с единомышленниками, увлечёнными приватностью.

## Возможности

- 🔐 **Конфиденциальность прежде всего** — ваши данные принадлежат вам, и мы никогда их не продаём. Разверните самостоятельно и направьте ИИ на [локальную модель](#ai-provider), чтобы всё оставалось полностью на вашей собственной инфраструктуре
- 🏦 **Управление банковскими счетами** — отслеживайте несколько счетов в одном месте: вручную, из импорта или синхронизируя напрямую из банка через [open banking](#bank-connections-open-banking)
- 📊 **Категоризация транзакций** — автоматическая и ручная категоризация
- 🤖 **Правила автоматизации** — настраивайте правила для автоматической категоризации транзакций
- 📈 **Финансовая аналитика** — понимайте свои модели расходов

## Технологический стек

- **Бэкенд:** Laravel 13, PHP 8.5
- **Фронтенд:** React 19, Inertia.js v3, TypeScript
- **Стили:** Tailwind CSS v4
- **База данных:** MySQL
- **Кэш/Очередь:** Redis
- **Тестирование:** Pest v4

## Дизайн-система

Интерфейс следует небольшой дизайн-системе, построенной на shadcn/ui и токенах Tailwind:

- [`docs/design-system.md`](docs/design-system.md): правила (токены, компоненты, суммы, графики, шаблоны страниц) и каталог известных пробелов.
- [whisper.money/design-system](https://whisper.money/design-system): живые превью реальных компонентов с переключателями светлой/тёмной темы, режима приватности и темы графиков.

## Запуск локально

### Быстрый старт (рекомендуется)

Самый простой способ начать — использовать наш автоматизированный скрипт настройки:

```bash
bash <(curl -fsSL https://whisper.money/setup.sh)
```

После установки просто посетите **<https://whisper.money.localhost>** в браузере.

### Ручная настройка

Если вы предпочитаете настроить вручную:

1. **Клонируйте репозиторий:**

```bash
git clone https://github.com/whisper-money/whisper-money.git
cd whisper-money
```

1. **Запустите скрипт настройки:**

```bash
whispermoney install
```

### Доступные команды

> **Важно:** Вы должны выполнить `whispermoney install` перед использованием любой другой команды. Если пропустить шаг установки, такие команды, как `start`, не будут работать.

После установки вы можете использовать команду `whispermoney` для общих задач:

```bash
# Start all services
whispermoney start

# Stop all services
whispermoney stop

# Upgrade to latest version
whispermoney upgrade

# Interactive menu
whispermoney
```

### Сервер разработки

Для активной разработки с горячей перезагрузкой:

```bash
composer run dev
```

Это одновременно запустит:

- PHP-сервер разработки (через HTTPS-прокси [Portless](https://portless.sh))
- Воркер очереди
- Просмотрщик логов (Pail)
- Vite-сервер разработки

Приложение будет доступно по адресу **<https://dev.whisper.money.localhost>**. В git worktrees имя ветки автоматически добавляется префиксом (например, `https://fix-ui.dev.whisper.money.localhost`).

## Запуск через Docker (производственный образ)

Для локального тестирования производственного Docker-образа:

1. **Скопируйте производственный файл окружения:**

```bash
cp .env.production.example .env
```

1. **Запустите сервисы:**

```bash
docker compose -f docker-compose.production.yml up -d
```

Приложение будет доступно по адресу `http://localhost:8080`.

Чтобы использовать другой порт, установите `APP_PORT`:

```bash
APP_PORT=3000 docker compose -f docker-compose.production.yml up -d
```

## Развёртывание на Coolify

Whisper Money можно легко развернуть на [Coolify](https://coolify.io) с помощью нашего шаблона Docker Compose.

### Быстрое развёртывание

1. В Coolify создайте новый ресурс и выберите **Docker Compose**
2. Выберите **Empty Compose File** в качестве источника
3. Вставьте содержимое нашего шаблона:
   👉 **[whisper-money.yaml](https://raw.githubusercontent.com/whisper-money/whisper-money/main/templates/coolify/whisper-money.yaml)**
4. Разверните!

Шаблон включает:

- Контейнер приложения Whisper Money
- Базу данных MySQL 8.0 с проверками работоспособности
- Постоянные тома для данных и хранилища
- Автоматически генерируемые учётные данные базы данных

### Обязательные переменные окружения

| Переменная       | Описание                                                     |
| ---------------- | ------------------------------------------------------------ |
| `RESEND_API_KEY` | API-ключ почтового сервиса (для сброса паролей, уведомлений) |

> **Примечание**: `APP_KEY` и `APP_URL` настраиваются автоматически. Контейнер генерирует `APP_KEY` при первом запуске, если он не предоставлен.

### Необязательные переменные окружения

| Переменная              | По умолчанию | Описание                                                                                                                              |
| ----------------------- | ------------ | ------------------------------------------------------------------------------------------------------------------------------------- |
| `DRIP_EMAILS_ENABLED`   | `true`       | Включить автоматические письма (приветствие, онбординг, отзывы)                                                                       |
| `REGISTRATION_ENABLED`  | `true`       | Установите `false`, чтобы закрыть публичную регистрацию (маршруты `/register` возвращают 403, а все CTA регистрации скрыты), сохранив `/login` открытым |
| `SUBSCRIPTIONS_ENABLED` | `false`      | Включить подписки Stripe                                                                                                              |
| `STRIPE_KEY`            | -            | Публичный ключ Stripe                                                                                                                 |
| `STRIPE_SECRET`         | -            | Секретный ключ Stripe                                                                                                                 |
| `STRIPE_WEBHOOK_SECRET` | -            | Секрет подписи вебхука Stripe                                                                                                         |
| `AI_PROVIDER`           | `gemini`     | Провайдер ИИ для всех функций ИИ (`gemini`, `ollama`, `openai`, ...)                                                                  |
| `ENABLEBANKING_APP_ID`  | -            | Включает [банковские подключения](#bank-connections-open-banking); пустое значение оставляет их выключенными                          |
| `RUN_SCHEDULER`         | `true`       | Установите `false`, чтобы планировщик оставался остановленным в этом контейнере (воркеры очереди при этом продолжают работать). Только `true` или `false` |
| `PASSPORT_PRIVATE_KEY` / `PASSPORT_PUBLIC_KEY` | - | Ключи подписи OAuth. Пусто: контейнер хранит сгенерированную пару в `storage/keys/oauth-*.key` и переиспользует её при каждом развёртывании. Для ротации удалите `storage/keys/oauth-*.key` и `storage/oauth-*.key`, затем перезапустите |

## Банковские подключения (Open Banking)

Подключение банка — поток, который загружает год движений и самостоятельно
поддерживает их актуальность — проходит через [EnableBanking](https://enablebanking.com),
лицензированного агрегатора open banking. Это **необязательный** платный
сторонний сервис, поэтому самостоятельная установка поставляется с выключенной
функцией.

Без него приложение работает отлично: счета создаются вручную или заполняются
из CSV-импорта, а брокеры и биржи (Indexa Capital, Coinbase,
Binance, Bitpanda, Wise, Interactive Brokers) подключаются с собственным API-ключом
и никогда не касаются EnableBanking. Банковское подключение просто не предлагается
нигде в интерфейсе.

Чтобы включить его, вам нужны две вещи от EnableBanking: **идентификатор приложения** и
**пара RSA-ключей**, публичная половина которой зарегистрирована для этого приложения
— каждый API-вызов представляет собой JWT, подписанный приватной половиной (`RS256`,
идентификатор приложения в качестве `kid`). URL перенаправления приложения должен быть
`<APP_URL>/open-banking/callback`, куда банк возвращает пользователя.

| Переменная                       | По умолчанию | Описание                                                                                            |
| -------------------------------- | ------------ | --------------------------------------------------------------------------------------------------- |
| `ENABLEBANKING_APP_ID`           | -            | Идентификатор приложения                                                                            |
| `ENABLEBANKING_PRIVATE_KEY_PATH` | -            | Путь к приватному RSA-ключу относительно корня проекта (например, `storage/keys/enablebanking.pem`) |
| `ENABLEBANKING_REDIRECT_URL`      | -            | `${APP_URL}/open-banking/callback`                                                                  |

Все три обязательны вместе. При отсутствии любой из них open banking остаётся
выключенным, и ничего больше не затрагивается.

## Провайдер ИИ

Функции ИИ Whisper Money (категоризация транзакций и предложения правил
автоматизации) работают на [`laravel/ai`](https://github.com/laravel/ai) и по умолчанию используют Google
**Gemini**. Провайдер настраивается независимо от модели, поэтому вы можете направить
приложение на **любой текстовый провайдер, поддерживаемый `laravel/ai`** — `gemini`,
`openai`, `anthropic`, `azure`, `groq`, `xai`, `deepseek`, `mistral`,
самостоятельно размещённый **[Ollama](https://ollama.com)**-сервер или
`openai-compatible` для любой конечной точки, говорящей на API OpenAI. Ollama —
главный пример, поскольку он сохраняет обработку ИИ полностью локальной и приватной
— данные никогда не покидают вашу инфраструктуру, — но переключатель универсален.

Каждый провайдер требует собственных учётных данных, настроенных для `laravel/ai`
(например, `GEMINI_API_KEY`, `OPENAI_API_KEY`, `ANTHROPIC_API_KEY` или `OLLAMA_URL`).
Неизвестный или нетекстовый провайдер быстро завершается ошибкой при запуске функции ИИ.

| Переменная                  | По умолчанию             | Описание                                                                 |
| --------------------------- | ------------------------ | ------------------------------------------------------------------------ |
| `AI_PROVIDER`               | `gemini`                 | Провайдер для всех функций ИИ. Установите один раз, чтобы переключить всё. |
| `AI_SUGGESTIONS_PROVIDER`   | `AI_PROVIDER`            | Переопределяет провайдера только для предложений правил.                  |
| `AI_CATEGORIZATION_PROVIDER`| `AI_PROVIDER`            | Переопределяет провайдера только для категоризации транзакций.           |
| `AI_REPORTS_PROVIDER`       | `AI_PROVIDER`            | Переопределяет провайдера только для сводок статистических отчётов.      |
| `AI_SUGGESTIONS_MODEL`      | `gemini-flash-latest`    | Модель, используемая для предложений правил.                             |
| `AI_CATEGORIZATION_MODEL`   | `gemini-flash-latest`    | Модель, используемая для категоризации транзакций.                       |
| `AI_REPORTS_MODEL`          | `gemini-flash-latest`    | Модель, используемая для сводок статистических отчётов.                  |
| `AI_REPORTS_TIMEOUT`        | `30`                     | Секунды до публикации отчёта без его ИИ-сводки.                          |
| `GEMINI_API_KEY`            | -                        | Обязателен, когда провайдер — `gemini`.                                  |
| `OLLAMA_URL`                | `http://localhost:11434` | URL сервера Ollama (используется, когда провайдер — `ollama`).           |
| `OLLAMA_API_KEY`            | -                        | Необязателен; нужен только за прокси с аутентификацией.                  |
| `OPENAI_COMPATIBLE_URL`     | -                        | Базовый URL совместимой с OpenAI конечной точки (обязателен, когда провайдер — `openai-compatible`). |
| `OPENAI_COMPATIBLE_API_KEY` | -                        | Необязателен; отправляется как bearer-токен при установке.                |

### Пример: полностью локальный ИИ с Ollama

```dotenv
AI_PROVIDER=ollama
OLLAMA_URL=http://ollama.example.local:11434
AI_SUGGESTIONS_MODEL=gemma3:12b
AI_CATEGORIZATION_MODEL=gemma3:12b
```

Убедитесь, что модель сначала загружена на сервере Ollama (`ollama pull gemma3:12b`).
Любой другой провайдер следует той же схеме: установите `AI_PROVIDER`, учётные данные
этого провайдера и переменные `*_MODEL` на одну из его моделей. Gemini остаётся
значением по умолчанию, поэтому существующие развёртывания не затрагиваются.

### Любая совместимая с OpenAI конечная точка

Многие сервисы и локальные серверы говорят на API Chat Completions OpenAI,
не являясь OpenAI: сервисы маршрутизаторов/шлюзов, такие как
[OrcaRouter](https://www.orcarouter.ai/), локальные среды выполнения, такие как LM Studio или
vLLM, хостинговый вывод, такой как Together или Fireworks, экземпляр LiteLLM или
ваш собственный корпоративный прокси. Установите `AI_PROVIDER=openai-compatible` и
направьте приложение на один из них.

- `OPENAI_COMPATIBLE_URL` **обязателен** — это базовый URL, к которому приложение
  добавляет `chat/completions`, поэтому укажите корень с версией (например, `.../v1`).
  Пустое значение приводит к ошибке при запуске функции ИИ.
- `OPENAI_COMPATIBLE_API_KEY` **необязателен** — при установке отправляется как
  `Authorization: Bearer <key>`. Оставьте пустым для локального сервера без аутентификации.
- Переменные `*_MODEL` должны называть модель, **которую обслуживает эта конечная точка**.
  Значения по умолчанию отсутствуют, а значения по умолчанию Gemini не имеют для неё смысла.
- Существует **один** слот `openai-compatible`, поэтому одновременно можно настроить
  только одну такую конечную точку. Чтобы достичь двух, поместите маршрутизатор перед ними.

Пример с OrcaRouter:

```dotenv
AI_PROVIDER=openai-compatible
OPENAI_COMPATIBLE_URL=https://api.orcarouter.ai/v1
OPENAI_COMPATIBLE_API_KEY=sk-orca-...
AI_SUGGESTIONS_MODEL=orcarouter/auto
AI_CATEGORIZATION_MODEL=orcarouter/auto
AI_REPORTS_MODEL=orcarouter/auto
```

`orcarouter/auto` позволяет OrcaRouter выбрать модель; прямое указание имени
(`provider/model-name`) также работает. Любая другая совместимая с OpenAI конечная точка
следует той же форме — меняются только URL и имена моделей.

## Лицензия

Это произведение лицензировано под
[Creative Commons Attribution-NonCommercial 4.0 International License][cc-by-nc].

[cc-by-nc]: https://creativecommons.org/licenses/by-nc/4.0/
[cc-by-nc-shield]: https://img.shields.io/badge/License-CC%20BY--NC%204.0-lightgrey.svg
