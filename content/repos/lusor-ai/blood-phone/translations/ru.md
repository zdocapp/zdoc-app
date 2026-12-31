# blood-phone

<p align="center">
  <a href="https://github.com/lusor-ai/blood-phone/actions/workflows/ci.yml"><img src="https://github.com/lusor-ai/blood-phone/actions/workflows/ci.yml/badge.svg" alt="CI"></a>
  <a href="https://www.npmjs.com/package/blood-phone"><img src="https://badgen.net/npm/v/blood-phone" alt="версия npm"></a>
  <a href="LICENSE"><img src="https://badgen.net/badge/license/MIT/blue" alt="Лицензия: MIT"></a>
  <a href="https://blood-lang.org"><img src="https://badgen.net/badge/written%20in/Blood/B91C1C" alt="Написано на Blood"></a>
</p>

<p align="center">
  <a href="https://x.com/lusor_ai"><img src="https://shieldcn.dev/badge/Follow_on_X-000000.svg?size=sm&logoColor=fff&logo=x" alt="Подписаться в X"></a>
  <a href="https://discord.gg/9tET4gQPV4"><img src="https://shieldcn.dev/badge/Join_the_Discord-5865F2.svg?size=sm&logoColor=fff&logo=discord" alt="Присоединиться к Discord"></a>
  <a href="https://lusor.ai"><img src="https://shieldcn.dev/badge/Visit_lusor.ai-111111.svg?size=sm&logoColor=fff" alt="Посетить lusor.ai"></a>
</p>

<p align="center">
  <a href="#quick-start">Быстрый старт</a> ·
  <a href="#compared-with-appium-410">Сравнение с Appium</a> ·
  <a href="#cli-commands">Команды</a> ·
  <a href="#mcp-server">MCP (в 1 клик)</a> ·
  <a href="#benchmarks">Бенчмарки</a>
</p>

<!-- Keep these links. Translations will automatically update with the README. -->
[Deutsch](https://zdoc.app/de/lusor-ai/blood-phone) | 
[English](https://zdoc.app/en/lusor-ai/blood-phone) | 
[Español](https://zdoc.app/es/lusor-ai/blood-phone) | 
[Français](https://zdoc.app/fr/lusor-ai/blood-phone) | 
[日本語](https://zdoc.app/ja/lusor-ai/blood-phone) | 
[한국어](README.ko.md) | 
[Português](https://zdoc.app/pt/lusor-ai/blood-phone) | 
[Русский](https://zdoc.app/ru/lusor-ai/blood-phone) | 
[中文](https://zdoc.app/zh/lusor-ai/blood-phone)

![blood-phone: управление iPhone и Android-смартфонами из терминала](.github/assets/blood-phone-hero.jpg)

Первый инструмент управления смартфонами, написанный на Blood. Единый бинарный файл размером 1,53 МиБ на чистом Blood для управления устройствами Android и iPhone из терминала или через MCP — без Xcode на iOS 27+.

В `blood-phone` нет сторонних пакетов Blood, нет `std.Unsafe`, нет C FFI и нет Blood TLS или криптографии. Он компилируется с помощью Blood `0.0.22` в один нативный исполняемый файл с медианным холодным стартом 1,17 мс, версионированными ссылками снимков `{ ref, seq }`, выводом экрана в формате Markdown и встроенным stdio JSON-RPC 2.0 MCP-сервером.

- **Размер бинарника:** 1,53 МиБ после strip (`1,605,008` байт, Linux x86_64)
- **Холодный старт:** медиана 1,17 мс (`--version`, 25 запусков)
- **Зависимости:** 0 внешних пакетов Blood, 0 `std.Unsafe`, 0 C FFI, 0 Blood TLS
- **Протоколы:** локальный Android `adb` с фиксированным argv (смартфоны, планшеты, Android TV, Fire TV, Wear OS), вспомогательная утилита `phone` без Xcode для iOS 27+ (USB, Wi-Fi, Tailscale), нативные Unix-доменные сокеты `vphone` 3.x (`3.6.0`) / `vphone-blood` (`~/.vphone/machines/*/vphone.sock`, `--vphone-sock`, `VPHONE_SOCK`), HTTP WebDriverAgent для iPhone через loopback (`--wda-url`) и stdio JSON-RPC 2.0 MCP (12 инструментов)

### Сравнение с Appium 4.1.0

| Метрика | Appium 4.1.0 (`xcuitest` + `uiautomator2`) | `blood-phone` 0.4.0 | Разница |
| --- | ---: | ---: | ---: |
| Размер установки | 142 МиБ (15 419 файлов) | 1,53 МиБ (1 бинарник) | В 93 раза меньше |
| Холодный старт `--version` (медиана из 25) | 621 мс | 1,17 мс | Более чем в 500 раз быстрее |
| Внешние пакеты | 205 пакетов | 0 пакетов | Ноль зависимостей |

Измерено на Linux x86_64 (AMD EPYC 7F72, Node 22.23.4) с помощью `npm i --omit=dev --ignore-scripts appium appium-xcuitest-driver appium-uiautomator2-driver`. Appium — это полноценный сервер WebDriver с поддержкой множества драйверов; `blood-phone` использует `adb` для Android, вспомогательную утилиту `phone` для iOS 27+ без Xcode и loopback WebDriverAgent для версий до iOS 27 или симуляторов. Показатели запуска измеряют холодный старт процесса `--version`, а не задержку нажатия.

> Blood `0.0.22` — это язык и компилятор на стадии пре-альфа. Для браузерного CDP, локального Live View, записи, карт приложений или облачных смартфонов используйте бинарник на Rust [phone-cli](https://github.com/lusor-ai/phone-cli) или [lusor.ai](https://lusor.ai).

## Быстрый старт

Установите готовый бинарник через `curl` (также загружает проверенную по SHA-256 вспомогательную утилиту `phone` в `~/.blood-phone/bin/phone`, если `phone` ещё не в `PATH`; задайте `BLOOD_PHONE_NO_IOS_HELPER=1`, чтобы пропустить):

```sh
curl -fsSL https://raw.githubusercontent.com/lusor-ai/blood-phone/main/install.sh | sh
```

Или запустите через `npx` (при первом обращении к устройству загружает и проверяет по SHA-256 бинарник для вашей платформы и вспомогательную утилиту iOS 27+):

```sh
npx -y blood-phone devices
npx -y blood-phone doctor
npx -y blood-phone read -i
```

Или установите расширение и навык Pi под лицензией MIT (`pi-blood-phone`, 11 инструментов `blood_phone_*` и команда `/blood-phone`):

```sh
pi install npm:pi-blood-phone
```

Проверьте окружение и считайте экран смартфона:

```bash
blood-phone doctor
blood-phone devices
blood-phone snapshot -i
blood-phone read -i
```

## Сборка из исходников

Требуется инструментарий Blood `0.0.22` (`blood` в `PATH`).

```bash
blood --all-errors check
blood lint
blood test
blood build --release -o ./blood-phone
```

## Команды CLI

![Вывод терминала blood-phone при управлении Android и iPhone](.github/assets/blood-phone-demo.png)

По умолчанию каждая команда выводит компактный текст, а `read` — Markdown. Передайте `--format compact`, `--format markdown` (псевдоним `md`) или `--format json` (либо `--json`) в любом месте списка аргументов.

```bash
# Inspect attached phones and local drivers
blood-phone --version
blood-phone devices --json
blood-phone doctor

# Read the screen with generational seq and e0..eN refs
blood-phone snapshot -i
blood-phone snapshot --format md
blood-phone read -i

# Tap or long-tap by snapshot ref, coordinates, or 0-based live selector
blood-phone tap e4 --seq 1
blood-phone tap 540 659
blood-phone tap --text "Network & internet" --index 0
blood-phone long-tap e4 --seq 1 --ms 800

# Target a local vphone 3.x or vphone-blood Unix socket directly
blood-phone --vphone-sock ~/.vphone/machines/ios27/vphone.sock devices
blood-phone --vphone-sock ~/.vphone/machines/ios27/vphone.sock apps --filter running
blood-phone --vphone-sock ~/.vphone/machines/ios27/vphone.sock apps --bundle-id com.apple.Preferences
blood-phone --vphone-sock ~/.vphone/machines/ios27/vphone.sock snapshot -i

# Type text into the focused field or a targeted element
blood-phone type "wifi"
blood-phone type "wifi" --ref e2 --seq 2 --clear --submit

# Swipe, scroll, press keys, open apps or URLs, and capture PNG screenshots
blood-phone swipe up --ms 250
blood-phone swipe 540 1600 540 600 --ms 300
blood-phone scroll down --amount 0.4
blood-phone press back
blood-phone press home
blood-phone open com.android.settings
blood-phone open https://example.com
blood-phone screenshot ./screen.png
blood-phone screenshot --base64 --json

# Start the built-in pure-Blood stdio MCP server
blood-phone mcp

# Deterministic offline XML formatting
blood-phone format --file bench/fixtures/medium_feed.xml --format default
blood-phone format --file bench/fixtures/medium_feed.xml --format compact
blood-phone format --file bench/fixtures/medium_feed.xml --format markdown --seq 1
```

### Вывод в Markdown

`blood-phone read` и `blood-phone snapshot --format markdown` выводят чистый Markdown с сохранением присвоенных ссылок `eN` между шагами:

```markdown
# com.android.settings

> seq: 1 | screen: 1080x2400

- [e0] text "Settings"
- **[e1]** button "Network & internet"
```

Интерактивные элементы выделяются жирными метками ссылок (`**[e1]**`). Неинтерактивные узлы используют обычные метки (`[e0]`).

### Глобальные флаги

| Флаг | Описание |
| --- | --- |
| `-d`, `--device <id-or-name>` | Выбирает серийный номер Android, UDID или имя устройства iOS 27+, идентификатор `vphone:<vm>` либо loopback-URL WDA при подключении нескольких устройств. |
| `--vphone-sock <path>` | Задаёт локальный Unix-доменный сокет `vphone` 3.x или `vphone-blood` (`vphone.sock`; также учитывается через `VPHONE_SOCK`). |
| `--wda-url <url>` | Задаёт loopback `http://`-URL iPhone WebDriverAgent (`127.0.0.1`, `localhost` или `[::1]`). |
| `--session`, `--id <name>` | Идентификатор сессии для сохранения снимков между шагами (выбирается автоматически для каждого устройства). |
| `--format <fmt>` | Формат вывода: `compact`, `markdown` (псевдоним `md`) или `json`. |
| `--json` | Выводит строгий JSON в stdout для каждой команды и ошибки. |
| `-V`, `--version` | Показать версию. |
| `-h`, `--help` | Показать общую справку или справку по команде. |

### Справочник команд

| Команда | Краткое описание |
| --- | --- |
| `devices` | Выводит список локальных устройств Android (`adb`), iOS 27+ без Xcode (нативная утилита), локальных `vphone.sock` и loopback iPhone (WDA) с метаданными `formFactor` и `deviceOs` (`ios`, `ipados`, `tvos`, `watchos`, `visionos`, `android`, `android-tv`, `fire-tv`, `wear-os`). |
| `doctor` | Проверяет среду выполнения Blood, Android `adb`, утилиту iOS 27+ без Xcode, локальный `vphone.sock` и готовность loopback iPhone WDA. |
| `snapshot` (`tree`) | Считывает дерево UI с монотонным `seq` и ссылками `e0..eN`. Передайте `-i`, чтобы получить только интерактивные элементы (восстанавливает метки Android для обёрнутых дочерних элементов, строк и перекрывающихся соседних элементов с одинаковыми границами, не изменяя границы и не создавая дублирующих ссылок). |
| `read` | Считывает дерево UI в формате Markdown с `seq` и ссылками `e0..eN`. Передайте `-i`, чтобы получить только интерактивные элементы. |
| `tap` | Выполняет нажатие по ссылке снимка (`e0 --seq 1`), координатам (`x y`) или живому селектору с индексацией с 0 (`--text`, `--desc`, `--res`, `--index`). Передайте `--long [--ms <50..10000>]`, чтобы выполнить длительное нажатие. |
| `long-tap` | Выполняет длительное нажатие по ссылке снимка, координатам или живому селектору с индексацией с 0 (`--ms 50..10000`, по умолчанию `600`). |
| `type` | Вводит текст ASCII или Unicode в активное поле или целевой элемент (`--ref`, `--seq`, `--clear`, `--submit`). На Android сразу отклоняет горизонтальную табуляцию (`\t`), использует размеренные фрагменты `input text` по 12 символов и предпочитает вставку из буфера обмена с учётом SDK для ASCII-строк длиной 16+ символов с автоматическим откатом на фрагменты. |
| `swipe` | Выполняет свайп по направлению (`up`, `down`, `left`, `right`) или по координатам (`x1 y1 x2 y2`) с `--ms`. |
| `scroll` | Прокручивает содержимое в указанном направлении с `--amount` в диапазоне `[0.05, 0.95]`. |
| `press` | Нажимает клавиши мобильного устройства, ТВ-пульта или пульта Watch (`home`, `back`, `enter`, `backspace`, `tab`, `space`, `escape`, `up`, `down`, `left`, `right`, `dpad-center`, `menu`, `recent`, `search`, `volume-up`, `volume-down`, `mute`, `power`, `play-pause`, `media-play`, `media-pause`, `media-next`, `media-prev`, `rewind`, `fast-forward`, `channel-up`, `channel-down`, `captions`, `guide`, `info`, `stem-primary`, `stem-1`, `stem-2`, `stem-3`, `sleep`, `wakeup`). |
| `open` | Открывает псевдоним приложения, пакет Android или bundle ID iOS, либо проверенный URL. |
| `apps` | Выводит список гостевых приложений в сессии `vphone` (`--filter all\|user\|system\|running`, `--bundle-id <id>` с серверным поиском в `3.6.0` и откатом для `3.5.x`). |
| `screenshot` | Сохраняет PNG-скриншот на диск или выводит base64 по RFC 4648 (`--base64`). |
| `mcp` | Запускает stdio JSON-RPC 2.0 MCP-сервер с разделением сообщений по переводам строк. |
| `format` | Автономно разбирает и форматирует XML-файл Android `uiautomator dump`. |

## MCP-сервер

`blood-phone mcp` запускает stdio JSON-RPC 2.0 MCP-сервер на чистом Blood (`protocolVersion` `2025-03-26`). Он читает запросы с разделителями перевода строки через `std.io.StdinLineReader`, записывает одну строку ответа на запрос через `std.io.StdoutWriter` и сбрасывает буфер после каждого сообщения, не выводя отладочные логи в stdout.

Добавьте его в Claude Code, Cursor, Codex или любой stdio MCP-хост:

```json
{
  "mcpServers": {
    "blood-phone": {
      "command": "npx",
      "args": ["-y", "blood-phone", "mcp"]
    }
  }
}
```

Если вы установили нативный бинарник через `install.sh`, укажите `"command": "blood-phone"` и `"args": ["mcp"]`, чтобы полностью исключить накладные расходы на запуск Node.

### Доступные MCP-инструменты

| Инструмент | Параметры | Описание |
| --- | --- | --- |
| `phone_devices` | `vphoneSock?`, `wdaUrl?` | Выводит список локальных устройств Android, iOS 27+ без Xcode, `vphone.sock` и loopback iPhone с `formFactor` и `deviceOs`. |
| `phone_doctor` | `vphoneSock?`, `wdaUrl?` | Проверяет готовность локальных драйверов. |
| `phone_snapshot` | `interactive?`, `format?` (`compact`, `markdown`, `json`), `device?`, `vphoneSock?`, `wdaUrl?`, `session?` | Создаёт версионированный снимок UI. |
| `phone_read` | `interactive?`, `device?`, `vphoneSock?`, `wdaUrl?`, `session?` | Возвращает экран в виде чистого Markdown. |
| `phone_tap` | `ref?`, `seq?`, `x?`, `y?`, `text?`, `desc?`, `res?`, `index?`, `long?`, `ms?`, `durationMs?`, `device?`, `vphoneSock?`, `wdaUrl?`, `session?` | Нажимает (или выполняет длительное нажатие, если задано `long: true` или `ms`) по ссылке, координатам или живому селектору с индексом с 0. |
| `phone_long_tap` | `ref?`, `seq?`, `x?`, `y?`, `text?`, `desc?`, `res?`, `index?`, `ms?`, `durationMs?`, `device?`, `vphoneSock?`, `wdaUrl?`, `session?` | Выполняет длительное нажатие по ссылке, координатам или живому селектору с индексом с 0 (`50..10000` мс, по умолчанию `600`). |
| `phone_type` | `text`, `ref?`, `seq?`, `targetText?`, `desc?`, `res?`, `index?`, `clear?`, `submit?`, `device?`, `vphoneSock?`, `wdaUrl?`, `session?` | Вводит текст в активное поле или целевой элемент. |
| `phone_swipe` | `direction?`, `x1?`, `y1?`, `x2?`, `y2?`, `ms?`, `device?`, `vphoneSock?`, `wdaUrl?`, `session?` | Выполняет свайп по направлению или координатам. |
| `phone_scroll` | `direction`, `amount?`, `device?`, `vphoneSock?`, `wdaUrl?`, `session?` | Прокручивает текущий экран. |
| `phone_press` | `key`, `device?`, `vphoneSock?`, `wdaUrl?`, `session?` | Нажимает клавишу мобильного устройства, ТВ-пульта или пульта Watch. |
| `phone_open` | `target`, `device?`, `vphoneSock?`, `wdaUrl?`, `session?` | Открывает псевдоним приложения, пакет или bundle ID, либо URL. |
| `phone_screenshot` | `device?`, `vphoneSock?`, `wdaUrl?`, `session?` | Делает PNG-скриншот и возвращает его встроенным блоком MCP `image` (не записывает файлы на хост). |

При `stale_ref` вызов `tools/call` возвращает `isError: true` с читаемым текстом свежего экрана в `content` и полным объектом нового снимка (`expectedSeq`, `currentSeq`, `screen`) в `structuredContent`, благодаря чему вызывающая сторона может выбрать новую ссылку и повторить действие за один шаг.

## Пакет Pi

Установите расширение и встроенный навык Pi под лицензией MIT (`pi-blood-phone`) напрямую из npm:

```sh
pi install npm:pi-blood-phone
```

`pi-blood-phone` оборачивает бинарник `blood-phone` и предоставляет 11 плоских инструментов `blood_phone_*` (`blood_phone_devices`, `blood_phone_doctor`, `blood_phone_snapshot`, `blood_phone_read`, `blood_phone_tap`, `blood_phone_type`, `blood_phone_swipe`, `blood_phone_scroll`, `blood_phone_press`, `blood_phone_open` и `blood_phone_screenshot` со встроенным PNG), команду `/blood-phone [devices|doctor|snapshot|read]` и не конфликтует по именам инструментов с `pi-phone-cli` или `@lusor/pi-phone-use`.

## Архитектура и границы безопасности

- **Android (`src/adb_socket.blood`, `src/adb.blood`, `src/uiautomator.blood`).** Подключается напрямую к локальному демону ADB по TCP (`127.0.0.1:5037`, с учётом `ADB_SERVER_SOCKET` и `ANDROID_ADB_SERVER_PORT`) через `std.sys.Net` и `std.sys.Poll` для `host:devices-l`, `host:transport:<serial>`, `shell:<cmd>` и `exec:<cmd>` (сырые PNG-скриншоты в памяти без временных файлов). Автоматически откатывается на `adb` с фиксированным argv через `std.sys.Process`, если демон недоступен. Работает с Android-смартфонами по Wi-Fi (`adb connect` и беспроводная отладка), USB `adb` и эмуляторами Android. Усиливает ввод текста: сразу отклоняет горизонтальную табуляцию, использует размеренные ASCII-фрагменты по 12 символов, вставку из буфера обмена с учётом SDK для строк длиной 16+ символов (`Ctrl+V` на API 33+, `KEYCODE_PASTE` на более старых сборках) с откатом на фрагменты, обнаруживает Binder `Failure calling service`, чтобы неудачная запись в буфер обмена никогда не вставляла устаревшее содержимое, выдаёт практичные подсказки о состоянии простоя `uiautomator dump` и восстанавливает метки обёрнутых дочерних элементов, кнопок/строк и перекрывающихся соседних элементов с одинаковыми границами в `snapshot -i`. Проверяет схемы RFC 3986 и экранирует URL-аргументы для `adb shell am start` одиночными кавычками POSIX.
- **Основа проводных протоколов Apple на чистом Blood (`src/plist.blood`, `src/usbmuxd.blood`, `src/apple_wire.blood`).** Реализует кодеки XML plist 1.0 и бинарного plist (`bplist00`), нативный клиент `usbmuxd` (`AF_UNIX` `/var/run/usbmuxd` в macOS и Linux через `std.sys.Unix`, TCP `127.0.0.1:27015` в Windows через `std.sys.Net`), 4-байтовую кадровку plist с обратным порядком байтов и неаутентифицированные пробы `lockdownd`, кадровку `CDTunnel` и IPv6, HTTP/2, RemoteXPC, RSD и DTX/DVT-AX. Нативное обнаружение `usbmuxd` подключено к `blood-phone devices` и `blood-phone doctor`. Матрица готовности mTLS, туннеля CoreDevice и DVT-AX для Blood `0.0.22` приведена в [WIRE_PROTOCOLS.md](WIRE_PROTOCOLS.md).
- **iPhone iOS 27+ без Xcode (`src/ios_native.blood`).** Сосуществует с нативным обнаружением `usbmuxd` и обеспечивает живое управление iOS 27+ через mTLS/CoreDevice с помощью вызовов `std.sys.Process` с фиксированным argv (таймаут 30 с, без интерполяции shell) к вспомогательному бинарнику `phone` из [phone-cli](https://github.com/lusor-ai/phone-cli) (по умолчанию закреплена версия `0.7.3`). Поиск проверяет `BLOOD_PHONE_IOS_HELPER` (завершается с явной ошибкой, если путь отсутствует или не является исполняемым), `~/.blood-phone/bin/phone`, `phone` в `PATH` и `phone-cli` в `PATH`. Работает по USB, Wi-Fi и Tailscale без Xcode и без WebDriverAgent, сохраняя собственное хранилище ссылок `~/.blood-phone/sessions/`, обработку `stale_ref`, вывод Markdown и stdio MCP-сервер с 12 инструментами из `blood-phone`. Задайте `BLOOD_PHONE_NO_IOS_HELPER=1`, чтобы отключить автозагрузку утилиты в `install.sh` и `npx blood-phone`.
- **Локальные Unix-доменные сокеты `vphone` (`src/vphone.blood`).** Обнаруживает `~/.vphone/machines/*/vphone.sock` (а также явный `--vphone-sock <path>` или `VPHONE_SOCK`, отклоняя символические ссылки и файлы, не являющиеся сокетами, через `lstat` и проверки режима сокета POSIX) без внешних бинарников, без `std.Unsafe` и без C FFI. Поддерживает как построчный RPC `vphone` 3.x (проверено до `3.6.0`, включая целевой поиск `apps.list` по `bundle_id` с откатом для `3.5.x`) (`{"t":"ping"}`, `{"t":"rpc",...}`), так и JSON-RPC 2.0 `vphone-blood` (ABI `3.6.0`) поверх ограниченных потоков `AF_UNIX` (`std.sys.Unix` и `std.sys.Poll`) для виртуальных гостей iOS, iPadOS, tvOS, watchOS и visionOS, с сохранением сессии между шагами, привязанной к пути сокета.
- **iPhone до iOS 27 и симуляторы (`src/wda.blood`).** Общается по обычному HTTP/1.1 через loopback TCP (`http://127.0.0.1:8100`, `http://localhost:8100` или `http://[::1]:8100`) с помощью `std.sys.Net` и `std.sys.Poll`. Работает с WebDriverAgent через изолированный локальный туннель (`--wda-url`), USB `iproxy` или симуляторы iOS. Отклоняет `https://`, встроенные учётные данные, строки запроса и не-loopback хосты.
- **Типизированные эффекты (`src/interact.blood`, `src/mcp.blood`).** Моделирует ввод-вывод устройства как эффект Blood `service DeviceTransport`, а маршрутизацию MCP — как `service McpExecutor`, поэтому все тесты взаимодействия, обработки `stale_ref` и диспетчеризации JSON-RPC выполняются поверх типизированных фиктивных слоёв без ввода-вывода хоста.
- **Изолированное состояние сессии (`src/session.blood`).** Атомарно сохраняет снимки между шагами в `~/.blood-phone/sessions/` (или `BLOOD_PHONE_SESSION_DIR` / `PHONE_CLI_SESSION_DIR`) с проверкой прав каталога `0700`, прав файлов `0600`, неблокирующими эксклюзивными консультативными блокировками, отклонением символических ссылок через `lstat` и проверками несовпадения устройств по принципу fail-closed.
- **Инварианты безопасности Blood.** Ноль `std.Unsafe`, ноль C FFI, ноль сторонних пакетов и ноль кода Blood TLS или криптографии.

## Бенчмарки

Измерено на Linux x86_64 (AMD EPYC 7F72, Blood `0.0.22`, `rustc 1.94.1`, `bun 1.4.4`, `node v22.23.4`). Полная методология, проверки побайтового совпадения SHA-256 и оговорки приведены в [BENCHMARKS.md](BENCHMARKS.md).

| Метрика | TypeScript (Bun / Node) | Rust (`phone` / `lusor-format`) | Blood (`blood-phone`) |
| --- | ---: | ---: | ---: |
| Размер release-бинарника после strip | 102,34 МиБ (среда Bun) | 6,60 МиБ `phone` / 0,53 МиБ bench | 1,45 МиБ |
| Холодный старт `--version` (медиана / p95 из 25 запусков) | 13,24 / 15,02 мс (Bun), 45,48 / 53,42 мс (обёртка Node) | 1,76 / 2,68 мс (`phone`), 1,32 / 2,09 мс (bench) | 1,17 / 1,68 мс |
| Разовое форматирование CLI (`medium_feed.xml`, медиана / p95) | 30,61 / 35,55 мс | 1,48 / 2,20 мс | 1,92 / 2,58 мс |
| В процессе `large_catalog.xml` default (медиана / p95) | 5 957,5 / 8 583,8 us | 763,5 / 947,9 us | 1 547,9 / 2 091,1 us |
| В процессе `large_catalog.xml` compact (медиана / p95) | 3 494,2 / 4 820,5 us | 496,2 / 561,0 us | 990,3 / 1 350,7 us |
| Побайтовое совпадение вывода на 3 XML-фикстурах и 269 эталонных тестах | Базовый уровень | Точное совпадение | Точное совпадение |

## Нужны браузерный CDP, Live View или управляемые облачные смартфоны?

`blood-phone` обеспечивает детерминированное локальное управление Android (`adb`), iOS 27+ без Xcode (через вспомогательную утилиту `phone`) и loopback iPhone (WebDriverAgent) без Blood TLS и без сторонних пакетов Blood.

- **Браузерный CDP, Live View, запись и карты приложений:** используйте [phone-cli](https://github.com/lusor-ai/phone-cli) (`npx phone-cli`). Его бинарник на Rust добавляет CDP для Safari и Chrome, локальный браузерный Live View, конвейеры записи и наблюдения, карты приложений и настройку Xcode через `phone wda`.
- **Автономные или параллельные облачные смартфоны:** используйте [Lusor](https://lusor.ai) для управляемых облачных iPhone и Android с Live View, повторами, прокси и флагом `--cloud` в `phone-cli`.

## Лицензия

MIT. См. [LICENSE](LICENSE) и [NOTICE](NOTICE).
