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

## Теперь на Rust

Начиная с v1.0.0 бэкенд работает на [Laravel Rust](https://laravel.com/rust/docs/0.x) — замене 1:1 приложения на Laravel (PHP), с которого всё начиналось. По замерам в продакшене на том же сервере, базе данных и аккаунте основные страницы отвечают на 31 % быстрее и завершают загрузку на 32 % раньше: [цифры по страницам](rust/README.md#performance-php-vs-rust).

Уже самостоятельно размещаете версию 0.x? Перед загрузкой нового образа см. [Обновление с 0.x](#upgrading-from-0x).

## Возможности

- 🔐 **Конфиденциальность прежде всего** — ваши данные принадлежат вам, и мы никогда их не продаём. Разверните самостоятельно, направьте ИИ на [локальную модель](#ai-provider) и [отключите телеметрию](#telemetry), чтобы всё оставалось полностью на вашей собственной инфраструктуре
- 🏦 **Управление банковскими счетами** — отслеживайте несколько счетов в одном месте: вручную, из импорта или синхронизируя напрямую из банка через [open banking](#bank-connections-open-banking)
- 📊 **Категоризация транзакций** — автоматическая и ручная категоризация
- 🤖 **Правила автоматизации** — настраивайте правила для автоматической категоризации транзакций
- 📈 **Финансовая аналитика** — понимайте свои модели расходов

## Технологический стек

- **Бэкенд:** [Laravel Rust](https://laravel.com/rust/docs/0.x) (Axum и Tokio), в [`rust/`](rust/README.md)
- **Фронтенд:** React 19, Inertia.js v3, TypeScript
- **Стили:** Tailwind CSS v4
- **База данных:** MySQL 8, в которой также хранятся очередь, кэш и, по умолчанию, сессии
- **Redis:** необязательно, для сессий
- **Тестирование:** `cargo test` и Vitest

## Дизайн-система

Интерфейс следует небольшой дизайн-системе, построенной на shadcn/ui и токенах Tailwind:

- [`docs/design-system.md`](docs/design-system.md): правила (токены, компоненты, суммы, графики, шаблоны страниц) и каталог известных пробелов.
- [whisper.money/design-system](https://whisper.money/design-system): живые превью реальных компонентов с переключателями светлой/тёмной темы, режима приватности и темы графиков.

## Запуск локально

Чтобы попробовать приложение, [запустите Docker-образ](#running-with-docker-production-image). Для работы над ним вам понадобятся [Rust](https://rustup.rs) (rustup устанавливает закреплённый тулчейн), [Bun](https://bun.sh), Node.js с npm (его вызывает установочный скрипт), Docker для базы данных и клиент `mysql`, который загружает схему.

1. **Клонируйте репозиторий и запустите MySQL:**

```bash
git clone https://github.com/whisper-money/whisper-money.git
cd whisper-money
docker run -d --name whisper-money-mysql -p 127.0.0.1:3306:3306 \
  -e MYSQL_ROOT_PASSWORD=secret -e MYSQL_DATABASE=whisper_money mysql:8.0
```

2. **Запустите бэкенд:**

```bash
cd rust
cp .env.example .env          # then set DB_PASSWORD=secret
cargo run -- key:generate
cargo run -- migrate
cargo run                     # http://localhost:8000
```

3. **Запустите Vite** в другом терминале в корне репозитория для фронтенда с горячей перезагрузкой:

```bash
bun install
export WAYFINDER_COMMAND="env APP_BASE_PATH=. LOG_CHANNEL=stderr rust/target/debug/whisper-money wayfinder:generate"
bun run dev
```

Приложение доступно по адресу **<http://localhost:8000>**. Письма, например то, что подтверждает новый аккаунт, записываются в вывод бэкенда. В [`rust/README.md`](rust/README.md) есть остальное: тесты, воркеры и планировщик, а также схема базы данных.

## Запуск через Docker (производственный образ)

`ghcr.io/whisper-money/whisper-money` содержит всё в одном контейнере: веб-сервер, воркеры очереди и планировщик. `latest` — самая новая сборка; чтобы остаться на версии, используйте её тег (`1.0.0`, `1.0` или `1`).

1. **Получите репозиторий** ради его Compose-файла и скопируйте производственный файл окружения:

```bash
git clone https://github.com/whisper-money/whisper-money.git
cd whisper-money
cp .env.production.example .env
```

2. **Сгенерируйте ключ шифрования** и задайте его как `APP_KEY` в `.env`. Сохраните его: без него нельзя прочитать банковские учётные данные и секреты двухфакторной аутентификации.

```bash
docker run --rm ghcr.io/whisper-money/whisper-money:latest whisper-money key:generate --show
```

3. **Задайте `DB_PASSWORD`** в `.env`, а `APP_URL` — адрес, по которому вы будете открывать приложение. Любой другой, даже `127.0.0.1` вместо `localhost`, покажет `400 Bad request`.

4. **Запустите сервисы:**

```bash
docker compose -f docker-compose.production.yml up -d
```

Приложение будет доступно по адресу `http://localhost:8080`. Пока вы не настроите почтового провайдера, письма попадают в лог контейнера. Это касается и ссылки, подтверждающей новый аккаунт:

```bash
docker compose -f docker-compose.production.yml logs app | grep verify-email
```

Чтобы использовать другой порт, задайте его в `.env` как `APP_PORT` (`APP_PORT=3000`) и в `APP_URL`, затем снова выполните `up -d`.

Чтобы хранить сессии в Redis вместо MySQL, задайте `SESSION_DRIVER=redis` и `REDIS_HOST=redis` в `.env` и запустите также необязательный сервис:

```bash
docker compose -f docker-compose.production.yml --profile redis up -d
```

## Развёртывание на Coolify

Whisper Money можно легко развернуть на [Coolify](https://coolify.io) с помощью нашего шаблона Docker Compose.

### Быстрое развёртывание

1. В Coolify создайте новый ресурс и выберите **Docker Compose**
2. Выберите **Empty Compose File** в качестве источника
3. Вставьте содержимое нашего шаблона:
   👉 **[whisper-money.yaml](https://raw.githubusercontent.com/whisper-money/whisper-money/main/templates/coolify/whisper-money.yaml)**
4. Выполните `docker run --rm ghcr.io/whisper-money/whisper-money:latest whisper-money key:generate --show` на любой машине с Docker, сохраните выведенное значение как `APP_KEY` в **Environment Variables** Coolify и разверните!
5. Откройте приложение и зарегистрируйтесь. Пока вы не зададите `MAIL_MAILER` и его учётные данные, письма не отправляются: ссылка, подтверждающая ваш аккаунт, находится в логах контейнера `whisper-money` (ищите `verify-email`)

Шаблон включает:

- Контейнер приложения Whisper Money
- Базу данных MySQL 8.0 с проверками работоспособности
- Постоянные тома для данных и хранилища
- Автоматически генерируемые учётные данные базы данных

## Конфигурация

### Обязательные переменные окружения

Шаблон Coolify и `.env.production.example` уже задают переменные, отмеченные ✓.

| Переменная         | Значение | |
| ------------------ | -------- | - |
| `APP_KEY`          | То, что выводит `whisper-money key:generate --show`, запущенная как в шагах выше. Если оставить пустым, при каждом запуске создаётся новый, и то, что зашифровал предыдущий, теряется | |
| `APP_URL`          | Адрес, по которому обслуживается приложение. Другие хосты получают `400`, кроме его поддоменов | ✓ |
| `DB_HOST`, `DB_PORT`, `DB_DATABASE`, `DB_USERNAME`, `DB_PASSWORD` | База данных MySQL | ✓ |
| `CACHE_STORE`      | `database`: с другим значением контейнер не запускается | ✓ |
| `QUEUE_CONNECTION` | `database`: с другим значением контейнер не запускается | ✓ |
| `MAIL_MAILER`      | `resend` (с `RESEND_API_KEY`), `smtp` (с `MAIL_HOST`, `MAIL_PORT`, `MAIL_USERNAME` и `MAIL_PASSWORD`), `ses` (с `AWS_ACCESS_KEY_ID`, `AWS_SECRET_ACCESS_KEY` и `AWS_DEFAULT_REGION`) или `log`, который лишь записывает их в лог контейнера | ✓ |

### Необязательные переменные окружения

| Переменная              | По умолчанию | Описание                                                                                                                              |
| ----------------------- | ------------ | ------------------------------------------------------------------------------------------------------------------------------------- |
| `DRIP_EMAILS_ENABLED`   | `true`       | Включить автоматические письма (приветствие, онбординг, отзывы)                                                                       |
| `REGISTRATION_ENABLED`  | `true`       | Установите `false`, чтобы закрыть публичную регистрацию (маршруты `/register` возвращают 403, а все CTA регистрации скрыты), сохранив `/login` открытым |
| `SUBSCRIPTIONS_ENABLED` | `false`      | Включить подписки Stripe                                                                                                              |
| `STRIPE_KEY`            | -            | Публичный ключ Stripe                                                                                                                 |
| `STRIPE_SECRET`         | -            | Секретный ключ Stripe                                                                                                                 |
| `STRIPE_WEBHOOK_SECRET` | -            | Секрет подписи вебхука Stripe                                                                                                         |
| `AI_PROVIDER`           | `gemini`     | Провайдер ИИ для всех функций ИИ (`gemini`, `ollama` или `openai-compatible`)                                                          |
| `ENABLEBANKING_APP_ID`  | -            | Включает [банковские подключения](#bank-connections-open-banking); пустое значение оставляет их выключенными                          |
| `TELEMETRY_ENABLED`     | `true`       | Установите `false`, чтобы не отправлять события использования в Whisper Money ([Телеметрия](#telemetry))                              |
| `EMAIL_VERIFICATION_ENABLED` | `true`  | Установите `false`, чтобы пускать новых пользователей без подтверждения email                                                         |
| `SESSION_DRIVER`        | `database`   | Где хранятся сессии: `database`, `redis`, `file` или `cookie`                                                                         |
| `REDIS_HOST`, `REDIS_PORT`, `REDIS_USERNAME`, `REDIS_PASSWORD`, `REDIS_DB` | `127.0.0.1`, `6379`, -, -, `0` | Redis для `SESSION_DRIVER=redis`; образ не запускает его. `REDIS_URL` заменяет их все |
| `LOG_CHANNEL`           | `stderr`     | `stderr` (`docker logs`) или `daily` (файлы в `storage/logs`)                                                                         |
| `TRUSTED_PROXIES`       | все          | Разделённые запятыми IP или CIDR прокси, чьим заголовкам `X-Forwarded-*` доверяют. Задайте на публичном сервере                     |
| `RUN_MIGRATIONS`        | `true`       | Установите `false`, чтобы при запуске только проверять схему, без миграций                                                             |
| `RUN_WORKERS`           | `true`       | Установите `false`, чтобы не запускать воркеры очереди в этом контейнере                                                               |
| `RUN_SCHEDULER`         | `true`       | Установите `false`, чтобы не запускать планировщик в этом контейнере. Запускать его может только один контейнер                       |
| `PASSPORT_PRIVATE_KEY` / `PASSPORT_PUBLIC_KEY` | - | Ключи подписи OAuth. Пусто: контейнер использует пару в `storage/keys/oauth-*.key` или иначе генерирует её в `storage/oauth-*.key` и переиспользует при каждом развёртывании. Для ротации удалите обе, затем перезапустите |

[`docker/rust/README.md`](docker/rust/README.md) подробнее объясняет образ.

### Телеметрия

Телеметрия включена по умолчанию. Опубликованный образ отправляет события использования (просмотры страниц, клики без текста нажатого элемента и действия в приложении) с меткой вашего домена в PostHog Whisper Money и связывает их с email и именем вошедшего пользователя. Чтобы отключить её, задайте это и снова выполните `up -d` (в Coolify — переразверните). Тогда PostHog вообще не запускается. Браузер, который уже пользовался приложением, может ещё раз открыть сохранённую страницу с включённой телеметрией, пока не отправит следующий запрос на сервер:

```dotenv
TELEMETRY_ENABLED=false
```

### Обновление с 0.x

Эти шаги предназначены для Docker-образа и Coolify. Установка, сделанная через `setup.sh`, запускает PHP-код репозитория, который 1.0.1 удалил вместе со скриптом, и пока не имеет пути обновления: не запускайте на ней `whispermoney upgrade`, так как он подтянет удаление и остановится на полпути. Вместо этого закрепите её на последнем релизе 0.x, что также перестанет предлагать обновление (если вы уже подтянули изменения, та же команда вернёт код; том базы данных не затронут):

```bash
git checkout v0.2.16
```

База данных, том хранилища и `APP_KEY` переносятся: сохраните все три. Новое в этом образе: [телеметрия](#telemetry), включённая, если вы её не отключите. Образ 0.x запускал PHP со встроенным Redis, а новый отказывается запускаться с некоторыми его настройками:

1. Сохраните ваш `APP_KEY`. Если вы его никогда не задавали, 0.x при запуске печатал используемый в логе: скопируйте его до пересоздания контейнера, затем задайте.
2. Сделайте резервную копию базы данных.
3. Запустите последний образ 0.x, `ghcr.io/whisper-money/whisper-money:v0.2.16-production`, один раз, даже если вы уже работаете на 0.2.16: с Compose задайте `WHISPER_IMAGE` на него в `.env` и выполните `up -d`; в Coolify измените строку `image:` и переразверните. Он применяет последние PHP-миграции, которые новый образ не может: без них он отказывается запускаться.
4. Оставьте его работать, пока это число не перестанет уменьшаться. Новый образ не может выполнить то, что поставила в очередь 0.x: он переносит это в `failed_jobs`.

```bash
docker compose -f docker-compose.production.yml exec mysql \
  sh -c 'mysql -uroot -p"$MYSQL_ROOT_PASSWORD" "$MYSQL_DATABASE" -e "SELECT COUNT(*) FROM jobs"'
```

5. Измените эти переменные в вашем `.env`. В Coolify вставьте шаблон заново или отредактируйте эти строки в вашем compose-файле:

| Переменная                 | 0.x             | Сейчас                                       |
| -------------------------- | --------------- | -------------------------------------------- |
| `LOG_CHANNEL`              | `stack`         | `stderr` или удалите её                      |
| `LOG_LEVEL`                | `error`         | `info`, если `MAIL_MAILER=log`, иначе письма не видны |
| `CACHE_STORE`              | `redis`         | `database`                                   |
| `SESSION_DRIVER`           | `redis`         | `database` или `redis` с вашим Redis         |
| `REDIS_HOST`, `REDIS_PORT` | `127.0.0.1`     | Удалите их, если у вас нет Redis             |
| `APP_URL`                  | Подходило любое значение | Адрес, по которому вы открываете приложение. Любой другой хост получает `400` |
| `APP_KEY`                  | Мог быть пустым | Тот, что вы сохранили                        |
| `AI_PROVIDER`              | Любой провайдер `laravel/ai` | `gemini`, `ollama` или `openai-compatible` ([Провайдер ИИ](#ai-provider)) |

6. Верните образ на `ghcr.io/whisper-money/whisper-money:latest` (с Compose удалите `WHISPER_IMAGE`), подтяните его и запустите. Пользователям, не отметившим «запомнить меня», придётся один раз войти заново.

Чтобы остаться на PHP, закрепите последний образ 0.x: `ghcr.io/whisper-money/whisper-money:v0.2.16-production`.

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
| `ENABLEBANKING_PRIVATE_KEY_PATH` | -            | Путь к приватному RSA-ключу относительно `/app` в контейнере (например, `storage/keys/enablebanking.pem`) |
| `ENABLEBANKING_REDIRECT_URL`      | -            | `${APP_URL}/open-banking/callback`                                                                  |

Поместите ключ в том хранилища, где пользователь приложения сможет его прочитать:

```bash
docker compose -f docker-compose.production.yml exec app mkdir -p storage/keys
docker compose -f docker-compose.production.yml cp enablebanking.pem app:/app/storage/keys/
docker compose -f docker-compose.production.yml exec app chown www-data storage/keys/enablebanking.pem
```

Все три обязательны вместе. При отсутствии любой из них open banking остаётся
выключенным, и ничего больше не затрагивается.

## Провайдер ИИ

Функции ИИ Whisper Money (категоризация транзакций, предложения правил
автоматизации и сводки) по умолчанию используют Google **Gemini**. Провайдер настраивается
независимо от модели:

- `gemini`, по умолчанию;
- `ollama`, самостоятельно размещённый сервер **[Ollama](https://ollama.com)**, который сохраняет обработку ИИ полностью
  локальной и приватной: данные никогда не покидают вашу инфраструктуру;
- `openai-compatible`, для [любой конечной точки, говорящей на API OpenAI](#any-openai-compatible-endpoint).

Любое другое имя приводит к ошибке при запуске функции ИИ.

| Переменная                  | По умолчанию             | Описание                                                                 |
| --------------------------- | ------------------------ | ------------------------------------------------------------------------ |
| `AI_PROVIDER`               | `gemini`                 | Провайдер для всех функций ИИ. Установите один раз, чтобы переключить всё. |
| `AI_SUGGESTIONS_PROVIDER`   | `AI_PROVIDER`            | Переопределяет провайдера только для предложений правил.                  |
| `AI_CATEGORIZATION_PROVIDER`| `AI_PROVIDER`            | Переопределяет провайдера только для категоризации транзакций.           |
| `AI_REPORTS_PROVIDER`       | `AI_PROVIDER`            | Переопределяет провайдера только для сводок статистических отчётов.      |
| `AI_MONTHLY_SUMMARY_PROVIDER`| `AI_PROVIDER`           | Переопределяет провайдера только для ежемесячной сводки.                 |
| `AI_SUGGESTIONS_MODEL`      | `gemini-flash-latest`    | Модель, используемая для предложений правил.                             |
| `AI_CATEGORIZATION_MODEL`   | `gemini-flash-latest`    | Модель, используемая для категоризации транзакций.                       |
| `AI_REPORTS_MODEL`          | `gemini-flash-latest`    | Модель, используемая для сводок статистических отчётов.                  |
| `AI_MONTHLY_SUMMARY_MODEL`  | `gemini-flash-latest`    | Модель, используемая для ежемесячной сводки.                             |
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
AI_REPORTS_MODEL=gemma3:12b
AI_MONTHLY_SUMMARY_MODEL=gemma3:12b
```

Убедитесь, что модель сначала загружена на сервере Ollama (`ollama pull gemma3:12b`).
Задайте каждую переменную `*_MODEL` на модель, которая есть на этом сервере.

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
AI_MONTHLY_SUMMARY_MODEL=orcarouter/auto
```

`orcarouter/auto` позволяет OrcaRouter выбрать модель; прямое указание имени
(`provider/model-name`) также работает. Любая другая совместимая с OpenAI конечная точка
следует той же форме — меняются только URL и имена моделей.

## Лицензия

Это произведение лицензировано под
[Creative Commons Attribution-NonCommercial 4.0 International License][cc-by-nc].

[cc-by-nc]: https://creativecommons.org/licenses/by-nc/4.0/
[cc-by-nc-shield]: https://img.shields.io/badge/License-CC%20BY--NC%204.0-lightgrey.svg
