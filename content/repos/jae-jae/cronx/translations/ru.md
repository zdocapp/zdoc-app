[中文](https://zdoc.app/zh/jae-jae/cronx) |
[Deutsch](https://zdoc.app/de/jae-jae/cronx) |
[English](https://zdoc.app/en/jae-jae/cronx) |
[Español](https://zdoc.app/es/jae-jae/cronx) |
[français](https://zdoc.app/fr/jae-jae/cronx) |
[日本語](https://zdoc.app/ja/jae-jae/cronx) |
[한국어](https://zdoc.app/ko/jae-jae/cronx) |
[Português](https://zdoc.app/pt/jae-jae/cronx) |
[Русский](https://zdoc.app/ru/jae-jae/cronx)

# Cronx

Кроссплатформенный лёгкий планировщик задач с расширенными возможностями.

> 🌟 **Рекомендуем**: [OllaMan](https://ollaman.com/) — мощный менеджер AI-моделей Ollama.

## Введение

Cronx — это кроссплатформенный лёгкий планировщик задач, созданный для упрощения управления запланированными задачами. Написанный на Go, он предлагает современное и эффективное решение для автоматизации задач с возможностями корпоративного уровня.

### Основные возможности

- **🚀 Кроссплатформенная поддержка**: безупречно работает в средах Linux, macOS, Windows и Docker
- **📝 Простая настройка**: файлы конфигурации в формате YAML для удобного описания и управления задачами
- **⏰ Гибкое планирование**: поддержка стандартных cron-выражений, предустановленных расписаний (`@daily`, `@hourly`) и интервального планирования (`@every 30s`)
- **🔄 Умное управление параллелизмом**: три политики параллельного выполнения — разрешать несколько экземпляров, пропускать при уже запущенном выполнении или ставить в очередь
- **⚡ Механизм повторных попыток**: автоматический повтор с настраиваемым числом попыток и задержками для завершившихся ошибкой задач
- **⏱️ Управление таймаутами**: установка максимального времени выполнения задач для предотвращения зависших процессов
- **📊 Мониторинг в реальном времени**: встроенный HTTP API-сервер для отслеживания статуса в реальном времени и проверок состояния
- **📁 Управление выводом**: перенаправление вывода задач в отдельные файлы журналов для лучшей организации
- **🌍 Поддержка часовых поясов**: настройка запуска задач в конкретных часовых поясах
- **🔧 Переменные окружения**: поддержка глобальных переменных окружения и переменных для отдельных задач
- **🏃 Разовый запуск**: немедленный запуск задач для тестирования без настройки расписания
- **📋 Проверка задач**: встроенная валидация конфигурации для выявления ошибок до развёртывания
- **🐳 Готовность к Docker**: официальные Docker-образы с поддержкой Docker Compose для простого развёртывания
- **🔍 Управление версиями**: автоматическое определение версии из Git-тегов с поддержкой сборок для разработки

## Установка

Вы можете установить Cronx одним из следующих способов:

### С помощью `go install`

Убедитесь, что у вас установлен Go, затем выполните следующую команду:

```shell
go install github.com/jae-jae/cronx@latest
```

### Загрузка из GitHub Releases

В качестве альтернативы можно скачать предварительно собранный бинарный файл со [страницы релизов](https://github.com/jae-jae/cronx/releases) на GitHub. Выберите версию для вашей операционной системы, скачайте бинарный файл и добавьте его в системный `PATH`.

### Использование Docker

Вы можете запускать Cronx в Docker с помощью официального образа из GitHub Container Registry:

```shell
# Pull the latest image
docker pull ghcr.io/jae-jae/cronx:latest

# Run with a configuration file
docker run -p 8665:8665 -v $(pwd)/cronx.yaml:/app/cronx.yaml ghcr.io/jae-jae/cronx:latest
```

### Использование Docker Compose

Для более простого развёртывания можно использовать Docker Compose. Создайте файл `docker-compose.yml`:

```yaml
version: "3.8"

services:
  cronx:
    image: ghcr.io/jae-jae/cronx:latest
    container_name: cronx
    ports:
      - "8665:8665"  # HTTP API port for status monitoring
    volumes:
      - ./cronx.yaml:/app/cronx.yaml:ro
      - ./logs:/app/logs
    restart: unless-stopped
    environment:
      - TZ=Asia/Shanghai # Set your timezone
```

Затем выполните:

```shell
docker-compose up -d
```

После запуска контейнера вы можете обратиться к HTTP API для мониторинга статуса:

```shell
# Check container status
curl http://localhost:8665/health

# Monitor task status
curl http://localhost:8665/status
```

## Использование

Запуск cron-задачи:

```shell
cronx
```

Указание пути к файлу конфигурации:

```shell
cronx -c cronx.yaml
```

Однократный запуск задач, обычно для тестирования:

```shell
cronx run task1 task2
# or
cronx -c cronx.yaml run task1 task2
```

Список всех настроенных задач с их расписаниями:

```shell
cronx list
```

Проверка статуса выполняющихся и стоящих в очереди задач (требуется запущенный демон `cronx`):

```shell
cronx status
```

Проверка файла конфигурации:

```shell
cronx validate
```

Вывод информации о версии:

```shell
cronx version
```

### Фоновый запуск с PM2

Для производственных сред можно использовать PM2, чтобы запускать Cronx как фоновый сервис:

```shell
# Install PM2 globally
npm install -g pm2

# Start Cronx as a background service
pm2 start cronx -c cronx.yaml

# Monitor the service
pm2 logs cronx
pm2 status

# Stop the service
pm2 stop cronx

# Restart the service
pm2 restart cronx

# Save PM2 configuration to start on system boot
pm2 save
pm2 startup
```

## Конфигурация

Файл конфигурации `cronx.yaml` используется для определения задач и их расписаний. По умолчанию Cronx ищет этот файл в текущем каталоге.

### Базовая конфигурация

Ниже приведён пример базовой конфигурации:

```yaml
# scheduled task list
tasks:
  task1:
    schedule: "@every 1s"
    commands:
      - echo "hello world1!"
```

### Полная конфигурация

Ниже приведён пример более полной конфигурации:

```yaml
# Global Settings
settings:
  timezone: "UTC"
  log_path: "/var/log/cronx.log" # Optional: cronx log file path

# Set global environment variables
env:
  KEY1: value1
  KEY2: value2

# Scheduled task list
tasks:
  simple-task:
    schedule: "@every 1s"
    commands:
      - echo "Simple task executed at $(date)"

  task-with-retry:
    schedule: "@every 30s"
    dir: /tmp
    commands:
      - echo "Task with retry and timeout"
      - curl -f "http://example.com/api" # This might fail
    timeout: "10s" # Task timeout
    output: "/var/log/api-task.log" # Task output file
    concurrency: "skip" # Skip if already running
    on_failure:
      retries: 3 # Retry 3 times on failure
      retry_delay: "5s" # Wait 5s between retries
    env:
      API_KEY: "your-api-key"

  backup-task:
    schedule: "0 2 * * *" # Daily at 2 AM
    commands:
      - /usr/local/bin/backup.sh
      - echo "Backup completed"
    timeout: "1h" # 1 hour timeout
    output: "/var/log/backup.log"
    concurrency: "queue" # Queue if already running

  quick-task:
    schedule: "@every 10s"
    commands:
      - echo "Quick task"
      - ls -la

  long-running-task:
    schedule: "@every 1m"
    commands:
      - sleep 90 # This will take longer than schedule interval
    concurrency: "skip" # Skip if previous run is still active
```

### Описание параметров конфигурации

В следующей таблице описаны поля, используемые в файле конфигурации `cronx.yaml`:

| Поле                                  | По умолчанию                | Описание                                      |
| ------------------------------------- | --------------------------- | --------------------------------------------- |
| settings                              |                             | Глобальные настройки                          |
| settings.timezone                     | (текущий часовой пояс сервера) | Установить часовой пояс для cron-задачи    |
| settings.log_path                     |                             | Необязательный путь к файлу журнала cronx     |
| settings.api_port                     | 8665                        | Порт HTTP API-сервера для мониторинга статуса |
| env                                   |                             | Глобальные переменные окружения               |
| tasks                                 |                             | Список запланированных задач                  |
| tasks.[taskID]                        |                             | Уникальный идентификатор задачи               |
| tasks.[taskID].schedule               |                             | Cron-выражение                                |
| tasks.[taskID].dir                    | (текущий рабочий каталог)   | Каталог для выполнения команд                 |
| tasks.[taskID].commands               |                             | Список команд                                 |
| tasks.[taskID].env                    |                             | Переменные окружения для текущей команды      |
| tasks.[taskID].output                 |                             | Перенаправить вывод задачи в файл             |
| tasks.[taskID].timeout                |                             | Длительность таймаута задачи (напр., `"1h"`, `"30m"`) |
| tasks.[taskID].concurrency            | `"allow"`                   | Политика параллелизма: `"allow"`, `"skip"`, `"queue"` |
| tasks.[taskID].on_failure             |                             | Настройки обработки сбоев                     |
| tasks.[taskID].on_failure.retries     | 0                           | Количество повторных попыток при сбое         |
| tasks.[taskID].on_failure.retry_delay | `"1s"`                      | Задержка между повторными попытками           |

### Политики параллелизма

- **allow**: разрешить одновременное выполнение нескольких экземпляров одной и той же задачи (по умолчанию)
- **skip**: пропустить запуск, если задача уже выполняется
- **queue**: поставить новый запуск в очередь до завершения текущего

### Расширенное управление задачами

- **Поддержка таймаутов**: ограничение максимального времени выполнения задач
- **Механизм повторных попыток**: автоматический повтор неудавшихся задач с настраиваемыми задержками
- **Перенаправление вывода**: перенаправление вывода задач в конкретные файлы журналов
- **Управление параллелизмом**: контроль обработки одновременных запусков

## Мониторинг статуса

cronx обеспечивает мониторинг статуса в реальном времени через HTTP API-сервер, который запускается автоматически вместе с демоном.

### Конфигурация

Добавьте порт API в файл конфигурации:

```yaml
settings:
  api_port: 8665  # Default port, optional
```

### Использование

1. **Запустите демон `cronx`** (это также запустит API-сервер):
   ```shell
   cronx -c cronx.yaml
   ```

2. **Проверьте статус из другого терминала**:
   ```shell
   cronx status -c cronx.yaml
   ```

### Эндпоинты API

HTTP API предоставляет следующие эндпоинты:

- `GET /status` — получить подробную информацию о статусе задач
- `GET /health` — эндпоинт проверки работоспособности

Пример использования API:
```shell
# Get status as JSON
curl http://localhost:8665/status

# Health check
curl http://localhost:8665/health
```

### Информация о статусе

Команда `status` отображает:
- **Выполняющиеся задачи**: текущие выполняющиеся задачи с ID экземпляров, временем начала и длительностью
- **Задачи в очереди**: задачи, ожидающие в очереди, со временем ожидания (при использовании `concurrency: "queue"`)
- **Обновления в реальном времени**: живые данные от работающего демона `cronx`

## Cron-выражения

Подробную документацию см. в [документации robfig/cron](https://pkg.go.dev/github.com/robfig/cron).

Cron-выражение состоит из шести полей, разделённых пробелами:

```shell
* * * * * *
| | | | | |
| | | | | +-- Seconds (0 - 59)
| | | | +---- Minutes (0 - 59)
| | | +------ Hours (0 - 23)
| | +-------- Day of the month (1 - 31)
| +---------- Month (1 - 12) (or JAN-DEC)
+------------ Day of the week (0 - 6) (or SUN-SAT)
```

### Предустановленные расписания

Вместо cron-выражения можно использовать предустановленные расписания:

| Запись                 | Описание                                     | Эквивалент      |
| ---------------------- | -------------------------------------------- | --------------- |
| @yearly (или @annually) | Раз в год, в полночь, 1 января              | 0 0 0 1 1 \*    |
| @monthly               | Раз в месяц, в полночь, 1-го числа           | 0 0 0 1 \* \*   |
| @weekly                | Раз в неделю, в полночь между сб и вс        | 0 0 0 \* \* 0   |
| @daily (или @midnight) | Раз в день, в полночь                        | 0 0 0 \* \* \*  |
| @hourly                | Раз в час, в начале часа                     | 0 0 \* \* \* \* |

### Интервалы

Вы также можете планировать выполнение задач с фиксированными интервалами:

```shell
@every <duration>
```

где «duration» — строка, принимаемая `time.ParseDuration` (http://golang.org/pkg/time/#ParseDuration).

Например, `@every 1h30m10s` планирует запуск задачи каждые 1 час, 30 минут и 10 секунд.

Примечание: интервал не учитывает время выполнения задачи. Если задача выполняется 3 минуты и запланирована на запуск каждые 5 минут, между запусками будет 2 минуты простоя.

## Сборка из исходного кода

### Предварительные требования

- Go 1.24 или новее
- Make (необязательно)

### Команды сборки

```shell
# Build for current platform
make build

# Build for all platforms
make build-all

# Run tests
make test

# Run tests with coverage
make test-coverage

# Validate configuration
make validate

# Install to system
make install
```

## Связанные проекты

- [robfig/cron](https://github.com/robfig/cron)
