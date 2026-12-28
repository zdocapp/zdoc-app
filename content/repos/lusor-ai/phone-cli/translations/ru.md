# phone-cli

<p align="center">
  <a href="https://github.com/lusor-ai/phone-cli/actions/workflows/ci.yml"><img src="https://github.com/lusor-ai/phone-cli/actions/workflows/ci.yml/badge.svg" alt="CI"></a>
  <a href="https://www.npmjs.com/package/phone-cli"><img src="https://badgen.net/npm/v/phone-cli" alt="npm version"></a>
  <a href="LICENSE"><img src="https://badgen.net/badge/license/MIT/blue" alt="License: MIT"></a>
  <a href="https://glama.ai/mcp/servers/lusor-ai/phone-cli"><img src="https://glama.ai/mcp/servers/lusor-ai/phone-cli/badges/score.svg" alt="phone-cli MCP server"></a>
</p>

<p align="center">
  <a href="https://x.com/lusor_ai"><img src="https://shieldcn.dev/badge/Follow_on_X-000000.svg?size=sm&logoColor=fff&logo=x" alt="Follow on X"></a>
  <a href="https://discord.gg/9tET4gQPV4"><img src="https://shieldcn.dev/badge/Join_the_Discord-5865F2.svg?size=sm&logoColor=fff&logo=discord" alt="Join the Discord"></a>
  <a href="https://lusor.ai"><img src="https://shieldcn.dev/badge/Visit_lusor.ai-111111.svg?size=sm&logoColor=fff" alt="Visit lusor.ai"></a>
</p>

<p align="center">
  <a href="#quick-start">Быстрый старт</a> · <a href="#platform-support">Поддержка платформ</a> · <a href="#1-prompt-agent-setup">Настройка за 1 промпт</a> · <a href="#mcp-server-setup">MCP (в 1 клик)</a> · <a href="#commands">Команды</a>
</p>

<!-- Keep these links. Translations will automatically update with the README. -->
[Deutsch](https://zdoc.app/de/lusor-ai/phone-cli) | 
[English](https://zdoc.app/en/lusor-ai/phone-cli) | 
[Español](https://zdoc.app/es/lusor-ai/phone-cli) | 
[Français](https://zdoc.app/fr/lusor-ai/phone-cli) | 
[日本語](https://zdoc.app/ja/lusor-ai/phone-cli) | 
[한국어](README.ko.md) | 
[Português](https://zdoc.app/pt/lusor-ai/phone-cli) | 
[Русский](https://zdoc.app/ru/lusor-ai/phone-cli) | 
[中文](https://zdoc.app/zh/lusor-ai/phone-cli)

![phone-cli: управление реальными iPhone и Android. Без Xcode. Без ключей.](.github/assets/phone-cli-hero.jpg)

Позвольте вашему агенту управлять любым смартфоном.

`phone-cli` предоставляет агентам программирования единый инструмент командной строки и stdio MCP-сервер для реальных iPhone, смартфонов Android, эмуляторов и опциональных облачных телефонов. Локальный режим работает напрямую на вашей машине без учётной записи Lusor, без API-ключей моделей и без телеметрии.

## Быстрый старт

```bash
npm install -g phone-cli
phone devices
phone doctor
phone snapshot
```

Вы также можете запускать инструмент без глобальной установки через `npx -y phone-cli devices`. Глобальная установка предоставляет как исполняемый файл `phone`, так и псевдоним `phone-cli`.

В версии `v0.6.0` готовые бинарные файлы в npm и GitHub Releases поставляются для macOS (`arm64`, `x64`) и Linux (`x64`). Для Windows и Linux (`arm64`) требуется сборка из исходного кода с помощью Rust (`git clone https://github.com/lusor-ai/phone-cli && cd phone-cli/crates && cargo build --release -p phone-cli`).

## Что входит в v0.6.0

`phone-cli` `v0.6.0` в npm и на [github.com/lusor-ai/phone-cli](https://github.com/lusor-ai/phone-cli) включает все 20 плоских CLI-команд, `--format <compact|markdown|json>` (псевдоним `md`), все 4 встроенных файла навыков и все 16 имён MCP-инструментов:

- **Наложения Live View, кнопка Stop и исправление `READ-ONLY` (`v0.6.0`).** `phone live` отображает исключительно в браузере анимированные круги нажатий, направленные следы свайпов и верхний баннер действий как для действий в браузере, так и для локальных вызовов CLI/MCP (скриншоты устройства остаются чистыми), добавляет кнопку `Stop` в один клик (`POST /stop`) и исправляет видимость значка `READ-ONLY`.
- **Автообнаружение нескольких агентов в `phone skill install` (`v0.6.0`).** Запуск `phone skill install` без `--agent` и `--target`/`--dir` обнаруживает установленные локальные корневые каталоги агентов (`.claude`, `.codex`, `.cursor`, `.gemini`, `.openclaw`, `.hermes`, `.pi/agent` или `.pi` и `.agents`) и устанавливает все 4 встроенных файла навыков вместе (`SKILL.md`, `onboarding.md`, `install.md` и `setup-prompt.md`), а также поддерживает `--agent gemini` и `--dir`.
- **Android TV, Fire TV и Wear OS через `adb` (`v0.6.0`).** Автоматическое определение `formFactor` и `deviceOs` в `phone devices` и `phone doctor`, клавиши крестовины/медиа для ТВ и колёсико/боковые кнопки Wear OS в `phone press`, а также метки состояния `[focused]` в снимках экрана.
- **Локальный драйвер виртуальных устройств Apple `vphone-cli` 3.x (`v0.6.0`).** Автоматически обнаруживает запущенные ВМ `vphone-cli` 3.x в `~/.vphone/machines/*/vphone.sock` на Mac с Apple Silicon при включённом Full SIP и без Xcode, либо подключается через `--vphone-sock <path>` или loopback `--vphone-url http://127.0.0.1:<port>`.
- **Обновление `idevice 0.1.69` и защита через системный `File::try_lock()` (`v0.6.0`).** Обновляет нативный стек CoreDevice для iOS 27+ до `idevice 0.1.69` и защищает псевдонимы устройств, состояние WDA и журналы событий Live View с помощью системного `File::try_lock()`.
- **Автонастройка и запуск Xcode WDA на Mac.** `phone wda` (`setup`, `start`, `stop`, `status`) автоматически собирает, подписывает, запускает и пробрасывает WebDriverAgent в macOS для iPhone с версией ниже iOS 27 (например, iOS 26) и запущенных симуляторов iOS/iPhone с помощью встроенного в процесс пробросчика `usbmuxd` на чистом Rust без зависимости от `iproxy`.
- **Реальные имена устройств, псевдонимы, умный выбор и Wi-Fi для iPhone из CLI.** `phone devices` показывает реальные имена iPhone, версии iOS и модели Android; `phone devices rename <id-or-name> <alias>` (псевдонимы `name`, `--clear`, `unname`) сохраняет пользовательские псевдонимы в `~/.phone-cli/devices.json`, доступные через `-d <name-or-alias>`; команды без указания устройства автоматически выбирают единственное готовое устройство; `phone devices wifi` (и автоматическое включение по возможности для сопряжённых по USB iPhone) включает доступ iOS Wi-Fi lockdown без Finder.
- **Совмещённый снимок UI и скриншот.** `phone snapshot --screenshot [path] [--base64]` и `phone read --screenshot [path] [--base64]` захватывают дерево UI и PNG-скриншот за один вызов (без накладных расходов, если флаг не указан), а MCP-инструменты `phone_snapshot` / `phone_read` возвращают встроенный блок `image` при `screenshot: true`.
- **Базовое управление, инспекция браузера, карты приложений, запись и MCP.** Плоские глагольные команды (`devices`, `doctor`, `snapshot`/`tree`, `read [-i]`, `tap`, `type`, `swipe`, `scroll`, `press`, `open`, `screenshot`), `phone browser` (псевдоним `phone cdp`, включая `phone browser call` и мост `--cdp-compat` для WebKit Inspector на iOS 27+), `phone map`, `phone walk`, `phone record`, `phone watch` и `phone mcp` (16 имён инструментов: 15 в `tools/list` плюс псевдоним `phone_cdp`).

## Поддержка платформ

`phone-cli` объединяет в одном CLI нативное дерево доступности и HID-ввод для iOS 27+, управление Android через `adb` по USB, Wi-Fi и в эмуляторах, поколенческие ссылки снимков `{ ref, seq }`, встроенные навыки агентов и MCP, а также опциональный флаг `--cloud`.

| Цель | Подключение и ОС | Чтение экрана и ввод | Инспекция браузера | Учётная запись и стоимость |
| --- | --- | --- | --- | --- |
| Реальный iPhone (iOS 27+) | USB, Wi-Fi или Tailscale встроены напрямую в единый бинарный файл `phone` (с автоматическим включением Wi-Fi из CLI на сопряжённых по USB iPhone). Готовые бинарники `v0.6.0` поставляются для macOS (`arm64`, `x64`) и Linux (`x64`); на Windows и Linux (`arm64`) собирается из исходного кода на Rust. Не требуются Xcode, WebDriverAgent, подпись Apple Developer или отдельный бинарник `phone-ios`. | Напрямую читает дерево доступности iOS с нативным сенсорным и клавиатурным HID-вводом, без захвата окна iPhone Mirroring на Mac и без опоры на Vision OCR. | WebKit Inspector для Safari и WebView с опциональным мостом `--cdp-compat`. | Бесплатно локально, без аккаунта, без API-ключа модели, без телеметрии. |
| Реальный iPhone (до iOS 27) и Xcode Simulator | На macOS с Xcode команда `phone wda start` (или `phone wda start --simulator`) автоматически собирает, запускает и пробрасывает WebDriverAgent внутри процесса (`usbmuxd`, без `iproxy`) для iPhone до iOS 27 и запущенных симуляторов iOS/iPhone. `--wda-url <url>` также подключается к любому внешнему раннеру WebDriverAgent через изолированный туннель, USB `iproxy` или Simulator. | Читает дерево доступности iOS со ссылками `{ ref, seq }`, поддерживает нажатия, ввод текста, свайпы, прокрутку и совмещённый `snapshot --screenshot`. | Используйте нативный iOS 27+ или Android для инспекции браузера/CDP. | Бесплатно локально, без аккаунта, без API-ключа модели, без телеметрии. |
| Локальное виртуальное устройство Apple `vphone-cli` 3.x | На Mac с Apple Silicon с включённым Full SIP и без Xcode команда `phone devices` автоматически находит запущенные ВМ `vphone-cli` 3.x в `~/.vphone/machines/*/vphone.sock` (и сокеты Launchpad) либо подключается через `--vphone-sock <path>` или loopback `--vphone-url http://127.0.0.1:<port>` (`VPHONE_API_TOKEN`). | Читает нативное дерево доступности iOS (`ui.tree`) с поколенческими ссылками `{ ref, seq }`, поддерживает HID-касания, ввод Unicode, аппаратные клавиши, открытие URL через FrontBoard и PNG-скриншоты. | Используйте физический iOS 27+ или Android для инспекции браузера/CDP. | Бесплатно локально, без аккаунта, без API-ключа модели, без телеметрии. |
| Реальный Android и эмуляторы (смартфоны, планшеты, Android TV, Fire TV, Wear OS) | USB `adb`, Беспроводная отладка или `adb connect` по Wi-Fi, а также эмуляторы Android. Автоматическое определение `formFactor` и `deviceOs` (`android`, `android-tv`, `fire-tv`, `wear-os`) при `phone devices` и `phone doctor` без лишних вызовов при нажатиях или действиях. Готовые бинарники `v0.6.0` поставляются для macOS (`arm64`, `x64`) и Linux (`x64`); на Windows и Linux (`arm64`) собирается из исходного кода на Rust. | Читает дерево доступности UI Android со ссылками `{ ref, seq }`, метками `[focused]` для навигации крестовиной, клавишами ТВ-пульта и Wear OS, а также вводом ASCII и Unicode. | CDP для Chrome и WebView, включая `phone browser call`. | Бесплатно локально, без аккаунта, без API-ключа модели, без телеметрии. |
| Опционально `--cloud` | Те же плоские команды управления для размещённых в Lusor Cloud iPhone и Cloud Android с использованием `LUSOR_API_KEY`. | Те же команды управления, ссылки `{ ref, seq }` и инструменты `phone mcp` для автономных, доступных из Linux или параллельных запусков с реальными приложениями App Store и Play Store. | `phone --cloud --device <id> browser ws` (или `cdp ws`) возвращает CDP WebSocket URL для Cloud Android (`tabs`, `eval`, `url` и `call` работают только локально). | Опциональная учётная запись Lusor Cloud и кредиты при передаче `--cloud`. |

Нативное дерево доступности и HID-ввод iOS 27+ встроены напрямую в единый бинарный файл `phone` без Xcode, WebDriverAgent и отдельного бинарника `phone-ios`. `PHONE_IOS_DRIVER_BIN` остаётся опциональным переопределением, `--wda-url <url>` поддерживает старые раннеры iOS и симуляторы Xcode, а локальные ВМ `vphone-cli` 3.x обнаруживаются автоматически через `vphone.sock` (или указываются через `--vphone-sock` / loopback `--vphone-url`). Carryseed — это отдельная локальная пользовательская песочница iOS для Mac с экранами только через OCR и без зашифрованных приложений App Store; `phone-cli` остаётся единым CLI и MCP для физических iPhone, симуляторов Xcode, локальных ВМ `vphone-cli` 3.x, Android и `--cloud` с нативными деревьями доступности и поколенческими ссылками.

## Настройка агента за 1 промпт

Вставьте этот промпт в Claude Code, Codex, Cursor, Gemini CLI, OpenClaw, Hermes или Pi:

```text
Install phone-cli (`npm install -g phone-cli`, or run each command below with `npx -y phone-cli`), register the skill (`phone skill install`, or `phone skill install --agent <claude|codex|cursor|gemini|openclaw|hermes|pi> --scope user`, or `phone skill install --dir <client-skills-dir>`), run `phone doctor`, and walk me through connecting my iPhone or Android phone using https://github.com/lusor-ai/phone-cli/blob/main/skills/phone/onboarding.md and https://github.com/lusor-ai/phone-cli/blob/main/skills/phone/install.md.
```

Запуск `phone skill install` без `--agent` и `--dir`/`--target` сканирует домашний каталог (`--scope user`, по умолчанию) или текущую рабочую область (`--scope project`) на наличие корневых каталогов агентов (`.claude`, `.codex`, `.cursor`, `.gemini`, `.openclaw`, `.hermes`, `.pi/agent` или `.pi` и `.agents`), устанавливает полный комплект из 4 файлов навыков во все найденные каталоги агентов одной командой и выводит все установленные пути. Если ни один из этих каталогов ещё не существует, используется резервный путь `.agents/skills/phone/SKILL.md`. Вы также можете указать конкретного агента через `--agent <name>` или произвольную папку через `--dir <dir>` (псевдоним `--target <dir>`).

```bash
phone skill show
phone skill install
phone skill install --agent claude --scope user
phone skill install --agent codex --scope user
phone skill install --agent cursor --scope project
phone skill install --agent gemini --scope user
phone skill install --agent openclaw --scope user
phone skill install --agent hermes --scope user
phone skill install --agent pi --scope user
phone skill install --dir ./custom-skills-dir
```

`phone skill install` встраивает и устанавливает все 4 файла из комплекта вместе (`SKILL.md`, `onboarding.md`, `install.md` и `setup-prompt.md`).

### Настройка MCP-сервера

`phone mcp` запускает stdio JSON-RPC 2.0 MCP-сервер локально или для телефонов Lusor Cloud при передаче `--cloud`. Он предоставляет 16 имён MCP-инструментов (15 инструментов в `tools/list` плюс обратно совместимый псевдоним `phone_cdp`):

- **Базовое управление и браузер (13 имён инструментов).** `phone_devices`, `phone_doctor`, `phone_snapshot`, `phone_read`, `phone_tap`, `phone_type`, `phone_swipe`, `phone_scroll`, `phone_press`, `phone_open`, `phone_screenshot` и `phone_browser` (с сохранением псевдонима `phone_cdp`).
- **Встроенные карты приложений только для чтения (3 инструмента).** `phone_map_show`, `phone_map_route` и `phone_map_validate`. В целях безопасности эти три MCP-инструмента `phone_map_*` принимают только встроенные JSON-объекты `map` и отклоняют аргументы `path` к файлам хоста; для чтения файлов с диска используйте локальный CLI `phone map`.

Установка в 1 клик или 1 строку:

- **Cursor:** [Установить в Cursor](https://cursor.com/en/install-mcp?name=phone-cli&config=eyJjb21tYW5kIjoibnB4IiwiYXJncyI6WyIteSIsInBob25lLWNsaSIsIm1jcCJdfQ==)
- **VS Code:** [Установить в VS Code](https://insiders.vscode.dev/redirect/mcp/install?name=phone-cli&config=%7B%22type%22%3A%22stdio%22%2C%22command%22%3A%22npx%22%2C%22args%22%3A%5B%22-y%22%2C%22phone-cli%22%2C%22mcp%22%5D%7D)
- **Pi:** выполните `pi install npm:pi-phone-cli` (нативное расширение Pi без зависимостей с 18 плоскими инструментами `phone_*`, командой `/phone` и встроенным `SKILL.md`)
- **Маркетплейс Claude Code:** выполните `/plugin install phone-cli --marketplace lusor-ai/phone-cli`

```bash
# Pi (native extension + skill)
pi install npm:pi-phone-cli

# Claude Code (1-line MCP install)
claude mcp add phone-cli -- npx -y phone-cli mcp

# Codex (1-line MCP install)
codex mcp add phone-cli -- npx -y phone-cli mcp
```

Или добавьте stdio-сервер напрямую в конфигурацию любого MCP-клиента:

```json
{
  "mcpServers": {
    "phone": {
      "command": "npx",
      "args": ["-y", "phone-cli", "mcp"]
    }
  }
}
```

Передайте `["-y", "phone-cli", "mcp", "--cloud"]` вместе с `LUSOR_API_KEY` в окружении сервера, чтобы открыть доступ к телефонам вашего рабочего пространства Lusor Cloud через те же инструменты `phone_*`.

## Безопасный первый запуск и действия

Большинство команд по умолчанию выводят компактный текст, экономящий токены (`phone read` по умолчанию выводит Markdown). Добавьте `--json` для строгого вывода JSON или `--format <compact|markdown|json>` (псевдоним `md` для `markdown`) для выбора формата.

Начните с проверок только для чтения, чтобы убедиться в работе драйвера и посмотреть содержимое экрана:

```bash
phone doctor
phone devices
phone snapshot
```

Перед выполнением действия просмотрите ссылки, выведенные `phone snapshot`, и выберите нужный элемент. Ссылки вроде `e4` и `e2` ниже приведены лишь как иллюстративные примеры из снимка; всегда делайте свежий `phone snapshot` после действия перед обращением к новым элементам:

```bash
# 1. Open an app or URL and capture a snapshot (seq + e0..eN refs)
phone open com.apple.Preferences
phone snapshot

# 2. Tap a ref from your snapshot output with a --seq guard
phone tap e4 --seq 1

# 3. Take a fresh snapshot before targeting elements on the new screen
phone snapshot
phone type "Wi-Fi" --ref e2 --clear --submit

# 4. Scroll, swipe, and return to the home screen (back and recent are Android keys)
phone scroll down --amount 0.6
phone swipe up
phone press home

# 5. Save a screenshot or inspect browser tabs
phone screenshot ./screen.png
phone browser tabs
```

### Поколенческие ссылки и `StaleRefError`

`phone snapshot` (псевдоним `phone tree`; передайте `-i` только для интерактивных элементов) присваивает текущему экрану монотонно растущий номер `seq` и ссылки на элементы `e0..eN`. Состояние сессии автоматически сохраняется для каждого устройства в `~/.phone-cli/sessions/` (переопределяется через `--session` или `--id`).

Передача `--seq <n>` в `phone tap` или `phone type --ref` отклоняет устаревшие ссылки, если порядковый номер снимка продвинулся после предыдущих действий или ожиданий, возвращая актуальный экран вместо срабатывания по устаревшей ссылке. Вы также можете обращаться к элементам напрямую с помощью живого селектора с индексацией от 0 (`--text`, `--desc` или `--res`, опционально `--index`) или по координатам (`phone tap 540 1200`).

## Справочник команд

### Глобальные флаги

| Флаг | Описание |
| --- | --- |
| `--device <id-or-name>`, `-d <id-or-name>` | Выбор конкретного телефона по ID устройства, пользовательскому псевдониму (`phone devices rename`) или отображаемому имени. Если не указан, автоматически выбирается единственный готовый локальный телефон. |
| `--platform <ios\|android>` | Ограничивает выбор устройства платформой `ios` (также принимается `iphone`) или `android`. |
| `--wda-url <url>` | Подключение к изолированному URL раннера WebDriverAgent (туннель, USB `iproxy` или iOS Simulator) вместо нативного iOS 27+. |
| `--vphone-sock <path>` | Прямое подключение к локальному Unix-сокету `vphone-cli` 3.x (`vphone.sock`; также настраивается через `VPHONE_SOCK`). |
| `--vphone-url <url>` | Подключение к loopback-конечной точке HTTP RPC для `vphone-cli` 3.x (`http://127.0.0.1:<port>`, опционально `VPHONE_API_TOKEN`; также настраивается через `VPHONE_API_URL`). Не-loopback URL отклоняются. |
| `--cloud` | Выполнение команды на телефонах Lusor Cloud с использованием `LUSOR_API_KEY`. |
| `--session <name>`, `--id <name>` | Переопределение сессии по умолчанию для устройства, хранящейся в `~/.phone-cli/sessions/`. |
| `--format <compact\|markdown\|json>` | Выбор формата вывода (`compact`, `markdown`, `md` или `json`; `phone map show` также поддерживает `mermaid`). |
| `--json` | Строгий вывод JSON вместо компактного текста. |

### Команды

Все 20 плоских CLI-команд в `v0.6.0`:

| Команда | Использование | Описание |
| --- | --- | --- |
| `devices` | `phone devices [rename <id-or-name> <alias> \| rename <id-or-name> --clear \| unname <id-or-name> \| wifi [id-or-name]]` | Выводит список подключённых локальных устройств Apple (iPhone, iPad, симуляторы, виртуальные гости iOS/iPadOS/tvOS/watchOS/visionOS из `vphone-cli` 3.x), устройств Android (смартфоны, планшеты, Android TV, Fire TV, Wear OS) или устройств рабочего пространства с `--cloud`, включая метаданные `formFactor` и `deviceOs` в компактном, Markdown и JSON форматах; сохраняет пользовательские псевдонимы (`~/.phone-cli/devices.json`); включает доступ iPhone Wi-Fi lockdown из CLI. |
| `doctor` | `phone doctor [ios\|android\|cloud]` | Проверяет состояние драйверов, готовность транспорта, практические подсказки `phone wda start` в macOS и учётные данные для `ios`, `android` или `cloud`. |
| `wda` | `phone wda setup [--simulator] [--team <id>] [--bundle-prefix <id>] [--wda-source <dir>] [--rebuild] [--timeout-s <n>]` / `phone wda start [--port <n>] [--simulator] [--team <id>] [--bundle-prefix <id>] [--wda-source <dir>] [--rebuild] [--foreground] [--timeout-s <n>]` / `phone wda stop [--port <n>] [--timeout-s <n>]` / `phone wda status [--port <n>]` | Менеджер автонастройки и жизненного цикла Xcode WebDriverAgent в macOS для iPhone до iOS 27 (со встроенным в процесс пробросом `usbmuxd`) и запущенных симуляторов iOS/iPhone. Только локально, только CLI. |
| `snapshot` | `phone snapshot [-i] [--screenshot [path]] [--base64]` (псевдоним `phone tree`) | Читает активное дерево доступности UI и проставляет `seq` вместе со ссылками `e0..eN`. Передайте `-i` только для интерактивных элементов и `--screenshot` для захвата PNG в том же вызове. |
| `read` | `phone read [-i] [--screenshot [path]] [--base64]` | Читает активный экран в виде чистого Markdown по умолчанию (переопределяется через `--format compact` или `--json`), с опциональным захватом `--screenshot`. |
| `tap` | `phone tap <ref> [--seq <n>]` / `phone tap <x> <y>` / `phone tap --text\|--desc\|--res <val> [--index <n>]` | Нажимает по ссылке из снимка с опциональной защитой `seq`, по точным координатам или по живому селектору с индексом от 0. |
| `type` | `phone type <text> [--ref <eN> [--seq <n>] \| --text\|--desc\|--res <val> [--index <n>]] [--clear] [--submit]` | Вводит текст ASCII или Unicode в активное поле или указанный элемент с опциональной защитой `seq`, индексом селектора `--index` от 0, очисткой и отправкой. |
| `swipe` | `phone swipe <x1> <y1> <x2> <y2> [--ms <n>]` / `phone swipe <up\|down\|left\|right> [--ms <n>]` | Выполняет свайп по координатам или в заданном направлении с опциональной длительностью в миллисекундах (`--ms`, от `1` до `60000`, по умолчанию `300`). |
| `scroll` | `phone scroll <up\|down\|left\|right> [--amount <0.05..0.95>]` | Прокручивает экран в заданном направлении на долю экрана (рекомендуется от `0.05` до `0.95`, допустимо `(0.0, 1.0]`, по умолчанию `0.6`). |
| `press` | `phone press <key>` | Отправляет базовую клавишу (`home`, `back`, `enter`, `backspace`, `tab`, `escape`, `up`, `down`, `left`, `right`, `recent`, `search`, `volume-up`, `volume-down`, `power`), клавишу крестовины или медиапульта ТВ (`dpad_up`, `dpad_down`, `dpad_left`, `dpad_right`, `dpad_center`/`select`/`ok`, `menu`, `play_pause`, `media_play`, `media_pause`, `media_next`, `media_prev`, `rewind`, `fast_forward`, `channel_up`, `channel_down`, `mute`, `captions`, `guide`, `info`) или клавишу Wear OS / часов (`stem_primary`/`crown`/`watch_button`, `stem_1`, `stem_2`, `stem_3`, `sleep`, `wakeup`). |
| `open` | `phone open <app-or-url>` | Запускает приложение по Bundle ID, имени пакета, псевдониму приложения или URL. |
| `screenshot` | `phone screenshot [path] [--base64]` | Сохраняет PNG-скриншот по указанному пути или пути по умолчанию, либо выводит PNG-данные в кодировке base64 с флагом `--base64`. |
| `browser` (`cdp`) | `phone browser <tabs\|ws\|url [new-url]\|eval <js>\|call <method> [params-json]> [--port <n>] [--tab <id-or-index>] [--protocol <webkit\|cdp>] [--cdp-compat]` | Инспектирует вкладки браузера, выводит или обслуживает WebSocket-эндпоинты, выполняет JavaScript, читает или открывает URL, а также отправляет сырые JSON-RPC-вызовы в Android Chrome/WebViews и через мост WebKit Inspector для iOS 27+. `--protocol <webkit\|cdp>` и `--cdp-compat` применяются только к `phone browser ws` (нельзя сочетать `--protocol webkit` с `--cdp-compat`). В режиме `--cloud` поддерживается только `ws` с `--device <id>` (CDP WebSocket URL для Cloud Android). |
| `map` | `phone map <show\|route\|validate\|sanitize\|record> ...` | Отображает (`--format compact\|markdown\|json\|mermaid`), строит маршрут (`--to`, `--app`, `--from-title`, `--max-depth`), валидирует (`--strict`), очищает PII и сырые координатные рёбра (`--out`, `--in-place`, `--drop-points`) или записывает (`--out`, `--steps`, `--interval-ms`, `--sanitize`, только локально) канонические файлы `app-map.json`. |
| `walk` | `phone walk [--app <app>] [--max-steps <n>] [--max-depth <n>] [--out <path>] [--checkpoint <path>] [--resume <path>] [--sanitize] [--dry-run]` | Исследует локальное приложение методом поиска в ширину (BFS) без API-ключей LLM, со списком запретов безопасности и атомарными контрольными точками (`0600`). Только локально. |
| `live` | `phone live [--port <0..65535>] [--interval-ms <100..10000>] [--read-only] [--open]` | Запускает локальный браузерный Live View на `127.0.0.1` с интерактивными наложениями элементов, браузерными анимированными кругами нажатий, направленными следами свайпов и верхним баннером действий как для браузера, так и для локальных CLI/MCP (скриншоты остаются чистыми), кнопкой Stop в один клик, элементами управления с защитой от CSRF и копируемыми командами `phone`. Только локально. |
| `record` | `phone record [--out <dir>] [--max-steps <1..500>] [--interval-ms <200..10000>] [--duration-s <1..600>] [--video] [--audio [--audio-device <name>]] [--sanitize] [--script]` | Записывает шаги UI с временными метками (`steps.json` с правами `0600`) и ключевые кадры PNG в приватный каталог `0700`, опционально с `recording.mp4`, `audio.wav`, редактированием PII и `replay.sh` (`0700`). Только локально (отклоняет `--cloud`). Если процесс записи был принудительно прерван в середине, используйте новый каталог `--out` или удалите `.phone-record.lock` только после того, как убедитесь, что запись не запущена. |
| `watch` | `phone watch <recording-dir-or-video> [--ocr auto\|tesseract\|byok\|none] [--transcribe auto\|whisper\|none] [--byok-url <url>] [--byok-model <name>] [--max-frames <1..500>] [--fps <0.1..10.0>] [--loop-threshold <2..20>] [--out <path>] [--format compact\|markdown\|json]` | Офлайн-анализ каталога `phone record` или отдельного видеофайла на чистом Rust для выявления смены сцен, зависаний и циклических петель с периодом от 2 до 4, плюс опциональный локальный OCR `tesseract`, локальная транскрибация аудио Whisper (`PHONE_CLI_WHISPER_MODEL`) или подключаемый по желанию BYOK vision OCR (`--byok-url` с `https://` или loopback `http://` вместе с `--byok-model` и `PHONE_CLI_API_KEY` или `OPENAI_API_KEY`; в противном случае сетевых вызовов нет). Только локально, только CLI (отклоняет `--cloud`). |
| `skill` | `phone skill [show\|install] [--agent claude\|codex\|cursor\|gemini\|openclaw\|hermes\|pi] [--scope user\|project] [--target\|--dir <dir>]` | Выводит или устанавливает все 4 встроенных файла навыков агента `phone-cli` (`SKILL.md`, `onboarding.md`, `install.md`, `setup-prompt.md`). Если `--agent` и `--target`/`--dir` не указаны, автоматически находит установленные локальные каталоги агентов (с откатом к `.agents/skills/phone/SKILL.md`, если ни одного нет) и выводит все установленные пути. |
| `mcp` | `phone mcp` | Запускает stdio JSON-RPC 2.0 MCP-сервер локально или с `--cloud` (16 имён инструментов: 15 в `tools/list` плюс псевдоним `phone_cdp`). |

## Нужны автономные или параллельные телефоны?

Локальный режим работает на вашем собственном iPhone, устройстве Android или эмуляторе без учётной записи и ключа модели. Когда вам нужны автономные запуски, чистый сброс состояния или параллельные телефоны, создайте `LUSOR_API_KEY` на [app.lusor.ai](https://app.lusor.ai) и передайте `--cloud`, чтобы запускать команды управления и `phone mcp` на Lusor Cloud iPhone и Cloud Android. В режиме `--cloud` инспекция браузера поддерживает `phone --cloud --device <id> browser ws` (или `cdp ws`) для Cloud Android, тогда как `tabs`, `eval`, `url` и `call` работают только локально; `map record`, `walk`, `live`, `record` и `watch` также работают только локально (для облачных телефонов используйте встроенный Cloud Live View в панели управления Lusor). Исходный код доступен на [github.com/lusor-ai/phone-cli](https://github.com/lusor-ai/phone-cli), документация `phone-cli` — на [docs.phone-cli.dev](https://docs.phone-cli.dev), а документация Lusor Cloud — на [docs.lusor.ai](https://docs.lusor.ai).

## Полезно знать

- **Готовые бинарные файлы против сборки из исходников.** Готовые архивы `v0.6.0` поставляются для macOS (`arm64`, `x64`) и Linux (`x64`). На Windows и Linux (`arm64`) собирайте из исходного кода на Rust (`git clone https://github.com/lusor-ai/phone-cli && cd phone-cli/crates && cargo build --release -p phone-cli`).
- **iOS 27+ против более старых версий iOS и симуляторов.** Реальные iPhone с iOS 27+ работают по USB, Wi-Fi или Tailscale без Xcode и без WebDriverAgent. iPhone с версией ниже iOS 27 (например, iOS 26) и запущенные симуляторы iOS/iPhone используют `phone wda` в macOS с Xcode либо `--wda-url <url>` для внешнего раннера WebDriverAgent. `phone devices` также обнаруживает и классифицирует в macOS запущенные симуляторы iPad, Apple TV, Apple Watch и Vision Pro.
- **Локальная конфиденциальность по умолчанию.** Локальные команды не требуют учётной записи Lusor, API-ключа модели и не отправляют телеметрию. Облачные вызовы выполняются только при передаче `--cloud` вместе с `LUSOR_API_KEY`.

## Сопутствующие пакеты

- `pi-phone-cli` ([npm](https://www.npmjs.com/package/pi-phone-cli)). Нативное расширение и навык для Pi без зависимостей, оборачивающее `phone-cli` (`pi install npm:pi-phone-cli`).
- [`blood-phone`](https://github.com/lusor-ai/blood-phone) ([npm](https://www.npmjs.com/package/blood-phone)). Первый инструмент управления телефоном, написанный на Blood (один очищенный бинарник 1,45 МиБ, холодный старт 1,17 мс, ноль внешних зависимостей).
- `device-cli` ([npm](https://www.npmjs.com/package/device-cli), [crates.io](https://crates.io/crates/device-cli)). Мультидевайсная обёртка над `phone-cli` для смартфонов, планшетов, ТВ, часов, симуляторов, эмуляторов и локальных гостевых систем `vphone-cli` 3.x.
- `tvos-cli` ([npm](https://www.npmjs.com/package/tvos-cli), [crates.io](https://crates.io/crates/tvos-cli)). Обёртка над `phone-cli` с настройками по умолчанию для платформ Apple под сценарии tvOS и пульта ТВ.
- `watchos-cli` ([npm](https://www.npmjs.com/package/watchos-cli), [crates.io](https://crates.io/crates/watchos-cli)). Обёртка над `phone-cli` с настройками по умолчанию для платформ Apple под сценарии watchOS.
- `wear-cli` ([npm](https://www.npmjs.com/package/wear-cli), [crates.io](https://crates.io/crates/wear-cli)). Обёртка над `phone-cli` с настройками по умолчанию для Android и примерами клавиш Wear OS.

## Участие в разработке

`github.com/lusor-ai/phone-cli` — основной репозиторий для pull request'ов по CLI, драйверам платформ, документации и очищенным картам приложений (`app_maps/<app>/app-map.json`). Сообщайте о воспроизводимых ошибках с очищенным выводом команд в [github.com/lusor-ai/phone-cli/issues](https://github.com/lusor-ai/phone-cli/issues) и ознакомьтесь с [CONTRIBUTING.md](CONTRIBUTING.md) перед созданием pull request. Pull request'ы для карт приложений должны соответствовать [app_maps/SCHEMA.md](app_maps/SCHEMA.md) и проходить `phone map validate <path> --strict`.

До завершения перехода каталога навыков приложений навыки для мобильных приложений принимаются в [github.com/lusor-ai/lusor](https://github.com/lusor-ai/lusor) согласно [CONTRIBUTING.md#app-skills](https://github.com/lusor-ai/lusor/blob/main/CONTRIBUTING.md#app-skills). Отправляйте новые навыки и тестовые задания в `skills-unverified/<app>/SKILL.md`, а проверенные обновления — в `skills/<app>/`.

## Благодарности

`phone-cli` опирается на следующие проекты с открытым исходным кодом и стандарты:

- [`idevice`](https://github.com/jkcoxson/idevice) и [`jktcp`](https://github.com/jkcoxson/jktcp) от Джексона Коксона (лицензия MIT). Стек протоколов CoreDevice tunnel, RSD, DDI/Cryptex1, HID и WebInspector, обеспечивающий управление iOS 27+ без Xcode.
- Android Platform Tools (`adb` и `uiautomator`) и Chrome DevTools Protocol (CDP). Управление устройствами Android, дерево доступности UI и инспекция браузера.
- [Appium WebDriverAgent](https://github.com/appium/WebDriverAgent) (BSD-3-Clause). Опциональный резервный вариант `--wda-url` для старых версий iOS и симуляторов iOS.
- [Model Context Protocol (MCP)](https://modelcontextprotocol.io). Stdio JSON-RPC 2.0 сервер, предоставляемый командой `phone mcp`.

**Зачем это нужно.** Агенты программирования уже отлично справляются с терминалами и браузерами, тогда как реальные смартфоны по-прежнему упираются в подпись Xcode, хрупкие циклы OCR и одноразовые скрипты. `phone-cli` объединяет реальные iPhone, устройства Android, симуляторы и опциональные облачные телефоны за одним быстрым бинарником, единой моделью ссылок дерева доступности и одним stdio MCP-сервером.
