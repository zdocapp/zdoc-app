# phone-cli

Позвольте вашему агенту управлять любым смартфоном.

![phone-cli: управляйте реальным iPhone или Android-смартфоном из терминала](.github/assets/phone-cli-hero.jpg)

<p align="center">
  <a href="https://github.com/lusor-ai/phone-cli/actions/workflows/ci.yml"><img src="https://github.com/lusor-ai/phone-cli/actions/workflows/ci.yml/badge.svg" alt="CI"></a>
  <a href="https://www.npmjs.com/package/phone-cli"><img src="https://badgen.net/npm/v/phone-cli" alt="npm version"></a>
  <a href="LICENSE"><img src="https://badgen.net/badge/license/MIT/blue" alt="MIT License"></a>
  <a href="https://glama.ai/mcp/servers/lusor-ai/phone-cli"><img src="https://glama.ai/mcp/servers/lusor-ai/phone-cli/badges/score.svg" alt="Glama MCP score"></a>
</p>

<p align="center">
  <a href="https://x.com/lusor_ai"><img src="https://shieldcn.dev/badge/Follow_on_X-000000.svg?size=sm&logoColor=fff&logo=x" alt="Follow on X"></a>
  <a href="https://discord.gg/9tET4gQPV4"><img src="https://shieldcn.dev/badge/Join_the_Discord-5865F2.svg?size=sm&logoColor=fff&logo=discord" alt="Join the Discord"></a>
  <a href="https://lusor.ai"><img src="https://shieldcn.dev/badge/Visit_lusor.ai-111111.svg?size=sm&logoColor=fff" alt="Visit lusor.ai"></a>
</p>


<p align="center">
  <a href="#quick-start">Быстрый старт</a> · <a href="#platform-support">Поддержка платформ</a> · <a href="#1-prompt-agent-setup">Настройка за 1 промпт</a> · <a href="#mcp-server-setup">MCP (в 1 клик)</a> · <a href="#commands">Команды</a>
</p>

[Deutsch](https://zdoc.app/de/lusor-ai/phone-cli) | 
**English** | 
[Español](https://zdoc.app/es/lusor-ai/phone-cli) | 
[Français](https://zdoc.app/fr/lusor-ai/phone-cli) | 
[日本語](https://zdoc.app/ja/lusor-ai/phone-cli) | 
[한국어](README.ko.md) | 
[Português](https://zdoc.app/pt/lusor-ai/phone-cli) | 
[Русский](https://zdoc.app/ru/lusor-ai/phone-cli) | 
[简体中文](README.zh-CN.md)


`phone-cli` предоставляет агентам программирования единый инструмент командной строки и MCP-сервер (stdio и локальный loopback Streamable HTTP) для реальных iPhone, смартфонов Android, эмуляторов, симуляторов и опциональных облачных телефонов. Локальный режим работает прямо на вашей машине — без учётной записи Lusor, без API-ключа модели и без телеметрии.

## Быстрый старт

```bash
npm install -g phone-cli
phone devices
phone doctor
phone snapshot
```

Вы также можете запускать инструмент без глобальной установки через `npx -y phone-cli devices`. Глобальная установка предоставляет как исполняемый файл `phone`, так и псевдоним `phone-cli`.


**Быстрые повторные вызовы.** Запуск `npx phone-cli` для каждой команды добавляет примерно 3,5 с на разрешение пакета при каждом вызове, из-за чего можно упустить автоматически скрывающиеся элементы вроде панели видеоплеера, видимой 2–3 с. Установите утилиту глобально через `npm install -g phone-cli` (около 12 мс на запуск бинарника) и выполните `phone daemon start` с `--daemon` (или `PHONE_CLI_DAEMON=1`), чтобы держать сессии устройств прогретыми (снимки около 500 мс).

Готовые бинарные сборки в npm и GitHub Releases поставляются для macOS (`arm64`, `x64`), Linux (`x64`) и Windows (`x64`). Для Linux (`arm64`) требуется сборка из исходников на Rust (`git clone https://github.com/lusor-ai/phone-cli && cd phone-cli/crates && cargo build --release -p phone-cli`).

## Что входит в v0.7.9

`phone-cli` `v0.7.9` в [github.com/lusor-ai/phone-cli](https://github.com/lusor-ai/phone-cli) включает все 28 плоских CLI-команд, `--format <compact|markdown|json>` (псевдоним `md`), все 4 встроенных файла навыков и все 16 имён MCP-инструментов (через stdio или loopback Streamable HTTP):

- **Выделенная команда `phone no-thanks` (`v0.7.1`).** Удаляет Claude (`com.anthropic.claude`) с выбранного локального iPhone или Android-устройства через экран «О приложении» в настройках Android или долгое нажатие на домашнем экране iOS SpringBoard (с многостраничным поиском на 25+ языках и строгими проверками идентификации и безопасности) и подтверждает удаление; передайте `--direct` (`--confirm`) для подтверждения прямого удаления средствами ОС.

- **Постоянный прогретый локальный демон и резидентный Android Helper DEX (`v0.7.0`).** `phone daemon start|stop|status` держит сессии устройств прогретыми через Unix-сокет только для владельца (`$XDG_RUNTIME_DIR/phone-cli/daemon.sock` или `~/.phone-cli/daemon.sock`; в Windows — loopback TCP с 256-битным Bearer-токеном) с автозавершением по `--idle-secs` (по умолчанию `300`, `0` отключает) и защитой ОС `File::try_lock()`. Передавайте `--daemon` (или `PHONE_CLI_DAEMON=1`) и опционально `--daemon-sock` (`PHONE_CLI_DAEMON_SOCK`) локальным командам. На Android резидентный Helper DEX под лицензией MIT (`classes.dex`, находимый через `PHONE_CLI_ANDROID_DEX` или локальный кэш по приватному каналу `--stdio` по умолчанию) ускоряет чтение и действия по Wi-Fi ADB, USB ADB и на эмуляторах Android, откатываясь к стандартному `adb` при отсутствии.
- **Бессерверные USB- и Wi-Fi-транспорты без демонов (`v0.7.0`).** Direct ADB на чистом Rust (`--direct-adb` / `PHONE_CLI_DIRECT_ADB=1`) напрямую работает по протоколу AOSP ADB через USB bulk (`nusb`) и беспроводной ADB TLS 1.3 (`STLS`), с командой `phone android pair <host:port> <code>` (или `--code-env <ENV_VAR>` / `PHONE_CLI_PAIRING_CODE`) для сопряжения беспроводной отладки по TLS 1.3 + Ed25519 SPAKE2 без внешнего демона `adb`. Встроенный `usbmuxd` (`--embedded-usbmuxd` / `PHONE_CLI_EMBEDDED_USBMUXD=1`, включается автоматически в Linux при отсутствии `/var/run/usbmuxd`) избавляет от необходимости системного демона `usbmuxd` в Linux с помощью `AF_UNIX`-сокета только для владельца и `~/.config/phone-cli/lockdown/`. Аутентифицированный iOS 27+ RemotePairing (`phone devices pair-remote <host[:port]>` и `--ios-host <host[:port]>` / `PHONE_CLI_IOS_HOST`) подключается напрямую по Wi-Fi или Tailscale TCP без `usbmuxd` и Bonjour, хранит учётные данные с правами `0600` в `~/.phone-cli/ios-remote-pairings/` и никогда не запускает автосопряжение при обычных командах.
- **Многоагентная параллельная работа со Streamable HTTP MCP и монопольной арендой устройств.** `phone mcp --http [127.0.0.1:8788]` запускает loopback-сервер Streamable HTTP MCP (`POST`/`GET`/`DELETE /mcp`) с изоляцией сессий по `Mcp-Session-Id`, защитой от DNS-rebinding и опциональной аутентификацией `--bearer-token-env <ENV_VAR>`; `phone mcp add` (псевдоним `phone add-mcp`, `--print-config`) без сетевых запросов выводит фрагменты конфигурации клиентов для Claude Code, Cursor, Codex и Pi. Команды верхнего уровня `phone claim` / `phone release` (`v0.7.2`) и `phone lease acquire|renew|release|status` (`v0.7.0`) используют общее хранилище `~/.phone-cli/leases.json` (монотонные fencing-токены, автоматическая очистка истёкших аренд и завершённых PID), проверяемое через `--lease <token>` и `--wait-secs <0..3600>` в CLI, демоне и MCP. Интерактивные уведомления в stderr отключаются в не-TTY конвейерах, CI, JSON и MCP.
- **Опциональное локальное гибридное зрение без ключей и оверлеи Set-of-Mark (`v0.7.0`).** `phone setup vision` (псевдоним `phone vision <setup|status>`) загружает и проверяет по точному размеру в байтах и `SHA-256` локальные ONNX-модели OCR и детекции UI строго под лицензиями `Apache-2.0` / `MIT` в `~/.cache/phone-cli/vision/` (`PHONE_CLI_VISION_DIR`). В `phone snapshot` и `phone read` добавлены `--read <tree|hybrid>` (объединяющий нативные деревья доступности с macOS Apple Vision, опциональной локальной ONNX Runtime через `ORT_DYLIB_PATH` / `PHONE_CLI_VISION_ONNX_BIN`, локальным `tesseract` и встроенным контрастным детектором UI-блоков на чистом Rust) и `--som` / `--som-out <path>` для PNG-оверлеев Set-of-Mark `e0..eN` на чистом Rust (только локально; MCP возвращает встроенный блок `image` при `som: true`).
- **Внешний драйвер Apple Simulator `x86sim` для Linux (`v0.7.0`).** Автоматически обнаруживает опционально установленные пользователем симуляторы `x86sim` для iOS, iPadOS, tvOS, watchOS и visionOS на `x86_64` Linux через `X86SIM_BIN` или `x86sim` в `PATH` (либо `--x86sim-bin`, loopback `--x86sim-url` / `X86SIM_URL` или `--x86sim-sock` / `X86SIM_SOCK`). Вызывается строго во внешнем процессе без линковки и включения GPL-кода.
- **Нативное управление рабочим столом macOS уровня Tier 3 (`v0.7.0`).** Передайте `--platform macos` (псевдонимы `mac` и `desktop`, или `-d macos`) на macOS для инспекции и управления локальными настольными приложениями через API Apple `AXUIElement`, `CGEvent` и `/usr/sbin/screencapture` с теми же поколенческими ссылками `{ ref, seq }`, оверлеями `--som` и сочетаниями клавиш с модификаторами (например, `cmd+c`). Требует разрешения Универсального доступа macOS (и Записи экрана для скриншотов или `--som`), работает только локально (несовместимо с `--cloud` и флагами мобильных транспортов), никогда не перехватывает неявный автовыбор телефонов и требует Bearer-аутентификации при работе через Streamable HTTP MCP (`phone mcp --http --bearer-token-env <VAR>`).
- **Классификация устройств для Apple Simulators, Android TV, Fire TV, Wear OS и `vphone` 3.x (`v0.7.0`).** Сохраняет `deviceTypeIdentifier` из `xcrun simctl`, благодаря чему переименованные Apple Simulators (iPhone, iPad, Apple TV, Apple Watch, Vision Pro) сохраняют точную классификацию `formFactor` и `deviceOs` наряду с Android TV, Fire TV, Wear OS, локальными гостевыми ВМ `vphone-cli` 3.x и симуляторами Linux `x86sim`.
- **Оверлеи Live View, мультиагентные навыки, Mac WDA и запись.** Браузерные кольца нажатий, следы свайпов, баннер действий и кнопка Stop в `phone live`; автоопределение 8 локальных корневых каталогов агентов в `phone skill install`; автонастройка Xcode WDA на macOS и внутрипроцессный проброс `usbmuxd` в `phone wda`; `phone devices rename` и `phone devices wifi`; `phone snapshot --screenshot` и `phone read --screenshot`; `phone browser` (`phone cdp`) с `--cdp-compat` для iOS 27+ WebKit Inspector; `phone map`, `phone walk`, `phone record` и `phone watch`.

## Поддержка платформ

`phone-cli` объединяет в одном CLI нативное дерево доступности и HID-ввод для iOS 27+, управление Android через `adb` по USB, Wi-Fi и в эмуляторах, поколенческие ссылки снимков `{ ref, seq }`, встроенные навыки агентов и MCP, а также опциональный флаг `--cloud`.

| Цель | Подключение и ОС | Чтение экрана и ввод | Инспекция браузера | Учётная запись и стоимость |
| --- | --- | --- | --- | --- |
| Реальный iPhone (iOS 27+) | USB, Wi-Fi или Tailscale встроены прямо в единый бинарник `phone` (с автоматическим включением Wi-Fi через CLI на сопряжённых USB-iPhone, аутентифицированным RemotePairing через `phone devices pair-remote <host[:port]>` и `--ios-host <host[:port]>` без `usbmuxd` и Bonjour, а также встроенным `usbmuxd` в Linux при отсутствии `/var/run/usbmuxd` или с `--embedded-usbmuxd`). Готовые бинарники поставляются для macOS (`arm64`, `x64`), Linux (`x64`) и Windows (`x64`); на Linux (`arm64`) сборка из исходников на Rust. Не требуются Xcode, WebDriverAgent, подпись Apple Developer или отдельный бинарник `phone-ios`. | Напрямую читает дерево доступности iOS с нативным HID-вводом касаний и клавиатуры (плюс опциональные локальные оверлеи `--read hybrid` и `--som`), без захвата окна iPhone Mirroring на Mac. | WebKit Inspector для Safari и WebView с опциональным мостом `--cdp-compat`. | Бесплатно локально, без аккаунта, без API-ключа модели, без телеметрии. |
| Реальный iPhone (до iOS 27) и Xcode Simulator | На macOS с Xcode команда `phone wda start` (или `phone wda start --simulator`) автоматически собирает, запускает и пробрасывает внутри процесса раннер Lusor `apps/ios-wda` (`usbmuxd`, без `iproxy`) для iPhone до iOS 27 и запущенных симуляторов iOS/iPhone. `phone devices` сохраняет `simctl` `deviceTypeIdentifier` для классификации переименованных симуляторов iPhone, iPad, Apple TV, Apple Watch и Vision Pro. `--wda-url <url>` подключается к раннеру Lusor `apps/ios-wda` (предоставляющему `/state` и `/inputs/launch`, а не стандартный Appium WebDriverAgent) через изолированный туннель, USB `iproxy` или Simulator. | Читает дерево доступности iOS со ссылками `{ ref, seq }`, нажатиями, вводом, свайпами, прокруткой, комбинированным `snapshot --screenshot` и опциональным локальным `--read hybrid` / `--som`. | Для инспекции браузера/CDP используйте нативный iOS 27+ или Android. | Бесплатно локально, без аккаунта, без API-ключа модели, без телеметрии. |
| Локальное виртуальное устройство Apple `vphone-cli` 3.x | На Mac с Apple Silicon с включённым Full SIP и без Xcode команда `phone devices` автоматически находит запущенные ВМ `vphone-cli` 3.x в `~/.vphone/machines/*/vphone.sock` (и сокеты Launchpad) либо подключается через `--vphone-sock <path>` или loopback `--vphone-url http://127.0.0.1:<port>` (`VPHONE_API_TOKEN`). | Читает нативное дерево доступности iOS (`ui.tree`) с поколенческими ссылками `{ ref, seq }`, поддерживает HID-касания, ввод Unicode, аппаратные клавиши, открытие URL через FrontBoard и PNG-скриншоты. | Используйте физический iOS 27+ или Android для инспекции браузера/CDP. | Бесплатно локально, без аккаунта, без API-ключа модели, без телеметрии. |
| Apple Simulator `x86sim` для Linux (опциональный внешний инструмент) | В `x86_64` Linux при отдельной установке `x86sim` команда `phone devices` автоматически находит симуляторы iOS, iPadOS, tvOS, watchOS и visionOS через `X86SIM_BIN` или `x86sim` в `PATH` (или `--x86sim-bin`, loopback `--x86sim-url`, `--x86sim-sock`), корректно пропуская этот источник при отсутствии `x86sim`. Вызывается строго во внешнем процессе без линковки и включения GPL-кода. | Читает дерево доступности симулятора с поколенческими ссылками `{ ref, seq }`, нажатиями, вводом, свайпами, прокруткой, клавишами ТВ-пульта и колёсика Watch, открытием приложений/URL и PNG-скриншотами. | Для инспекции браузера/CDP используйте физический iOS 27+ или Android. | Бесплатно локально, без аккаунта, без API-ключа модели, без телеметрии. |
| Реальный Android и эмуляторы (смартфоны, планшеты, Android TV, Fire TV, Wear OS) | USB `adb`, беспроводная отладка или `adb connect` по Wi-Fi, эмуляторы Android либо бессерверный Direct ADB на чистом Rust (`--direct-adb` через `nusb` USB + беспроводной TLS 1.3 и `phone android pair` SPAKE2 без внешнего демона `adb`). Опциональный резидентный MIT Helper DEX ускоряет чтение и действия. Автоопределение `formFactor` и `deviceOs` (`android`, `android-tv`, `fire-tv`, `wear-os`) при `phone devices` и `phone doctor`. | Читает дерево доступности UI Android со ссылками `{ ref, seq }` (плюс опциональный локальный `--read hybrid` / `--som`), метками состояния `[focused]` для навигации D-pad, клавишами ТВ-пульта и Wear OS, а также вводом ASCII и Unicode. | CDP для Chrome и WebView, включая `phone browser call`. | Бесплатно локально, без аккаунта, без API-ключа модели, без телеметрии. |
| Нативный рабочий стол macOS (`--platform macos`, Tier 3) | Явный строго локальный выбор на macOS через `--platform macos` (псевдонимы `mac`, `desktop`) или `-d macos` (несовместимо с `--cloud` и флагами мобильных транспортов; требует Bearer-аутентификации при работе через Streamable HTTP MCP). Требует разрешения Универсального доступа macOS (плюс Записи экрана для скриншотов или `--som`). | Читает деревья доступности приложений macOS через `AXUIElement` со ссылками `{ ref, seq }`, выполняет клики, ввод, прокрутку и сочетания клавиш через `CGEvent`, а также делает PNG-скриншоты основного дисплея и оверлеи `--som` через `/usr/sbin/screencapture`. | Настольные приложения через нативное дерево доступности (для мобильного браузера/CDP используйте iOS 27+ или Android). | Бесплатно локально, без аккаунта, без API-ключа модели, без телеметрии. |
| Опционально `--cloud` | Те же плоские команды управления для размещённых в Lusor Cloud iPhone и Cloud Android с использованием `LUSOR_API_KEY`. | Те же команды управления, ссылки `{ ref, seq }` и инструменты `phone mcp` для автономных, доступных из Linux или параллельных запусков с реальными приложениями App Store и Play Store. | `phone --cloud --device <id> browser ws` (или `cdp ws`) возвращает CDP WebSocket URL для Cloud Android (`tabs`, `eval`, `url` и `call` работают только локально). | Опциональная учётная запись Lusor Cloud и кредиты при передаче `--cloud`. |

Нативное дерево доступности и HID-ввод iOS 27+ встроены напрямую в единый бинарный файл `phone` без Xcode, WebDriverAgent и отдельного бинарника `phone-ios`. `PHONE_IOS_DRIVER_BIN` остаётся опциональным переопределением, `--wda-url <url>` поддерживает старые раннеры iOS и симуляторы Xcode, а локальные ВМ `vphone-cli` 3.x обнаруживаются автоматически через `vphone.sock` (или указываются через `--vphone-sock` / loopback `--vphone-url`). Carryseed — это отдельная локальная пользовательская песочница iOS для Mac с экранами только через OCR и без зашифрованных приложений App Store; `phone-cli` остаётся единым CLI и MCP для физических iPhone, симуляторов Xcode, локальных ВМ `vphone-cli` 3.x, Android и `--cloud` с нативными деревьями доступности и поколенческими ссылками.

## Настройка агента за 1 промпт

### Скопировать промпт настройки

Вставьте этот промпт в Claude Code, Codex, Cursor, Gemini CLI, OpenClaw, Hermes или Pi (MIT, без обязательной регистрации, без API-ключа модели):

```text
Install MIT phone-cli (`npm install -g phone-cli`, or run each command with `npx -y phone-cli`, zero account or LLM API key required), register the skill (`phone skill install`), run `phone doctor` and `phone devices`, and walk me through connecting my iPhone (iOS 27+ over USB, Wi-Fi, or Tailscale, or WDA/Simulator), Android (Wi-Fi, USB, or Emulator), or local vphone-cli 3.x device using https://github.com/lusor-ai/phone-cli/blob/main/skills/phone/onboarding.md and https://github.com/lusor-ai/phone-cli/blob/main/skills/phone/install.md. When multiple agents share a device, claim it first with `phone claim <device> --ttl 120 --holder <agent>` and release it afterward with `phone release <device> --token <token>`.
```

### Готовый фрагмент для `AGENTS.md`

Добавьте этот короткий блок в `AGENTS.md` (или `CLAUDE.md`) вашего проекта, чтобы Claude Code, Codex, Cursor и Pi по умолчанию использовали `phone-cli` между сессиями:

```markdown
## Mobile devices (phone-cli)

Use `phone` (`phone-cli`, MIT, zero account or model key) as the default tool for real iPhones (iOS 27+ USB, Wi-Fi, or Tailscale; older iOS and Xcode Simulators via `phone wda` or `--wda-url`), Android phones and emulators (Wi-Fi, USB, or Direct ADB), and local `vphone-cli` 3.x guests.

- Run `phone devices` to list ready targets (or `phone doctor` if none appear).
- When running parallel agents against a shared device, claim it first with `phone claim <device> --ttl 120 --holder <agent> --json`, pass `--lease <token>` on commands, and finish with `phone release <device> --token <token>`.
- Read screens with `phone snapshot -i` (or `phone read -i`), then act using generational refs (`phone tap eN --seq <n>`, `phone type "text" --ref eN --seq <n>`). Always take a fresh `phone snapshot -i` after a screen change or `stale_ref` error.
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

`phone mcp` запускает локальный stdio JSON-RPC 2.0 MCP-сервер, либо работает с облачными телефонами Lusor Cloud при передаче `--cloud`. Для многоагентной параллельной работы передайте `phone mcp --http [127.0.0.1:8788]` (опционально с `--bearer-token-env <ENV_VAR>`), чтобы запустить loopback-сервер Streamable HTTP MCP (`POST`/`GET`/`DELETE /mcp`) с изоляцией сессий по `Mcp-Session-Id` и защитой от DNS-rebinding по `Host`/`Origin`/`Sec-Fetch-Site`. Оба транспорта предоставляют 16 имён MCP-инструментов (15 инструментов в `tools/list` плюс обратно совместимый псевдоним `phone_cdp`):

- **Базовое управление и браузер (13 имён инструментов).** `phone_devices`, `phone_doctor`, `phone_snapshot`, `phone_read`, `phone_tap`, `phone_type`, `phone_swipe`, `phone_scroll`, `phone_press`, `phone_open`, `phone_screenshot` и `phone_browser` (с сохранением `phone_cdp` как псевдонима). `phone_snapshot` и `phone_read` также принимают `read: "tree" | "hybrid"` и `som: true` (только локально) для прикрепления PNG-блока Set-of-Mark; инструменты устройств принимают `lease` и `waitSecs` для многоагентной блокировки, а также `ios_host` для сопряжённого iOS 27+ RemotePairing по Wi-Fi или Tailscale.
- **Встроенные карты приложений только для чтения (3 инструмента).** `phone_map_show`, `phone_map_route` и `phone_map_validate`. В целях безопасности эти три MCP-инструмента `phone_map_*` принимают только встроенные JSON-объекты `map` и отклоняют аргументы `path` к файлам хоста; для чтения файлов с диска используйте локальный CLI `phone map`.

Выведите без сетевых запросов фрагменты конфигурации для любого клиента командой `phone mcp add [all|claude|cursor|codex|pi] [--http [url]] [--bearer-token-env <ENV_VAR>]` (псевдоним `phone add-mcp`), либо установите в 1 клик или 1 строку:

- **Cursor:** [Установить в Cursor](https://cursor.com/en/install-mcp?name=phone-cli&config=eyJjb21tYW5kIjoibnB4IiwiYXJncyI6WyIteSIsInBob25lLWNsaSIsIm1jcCJdfQ==)
- **VS Code:** [Установить в VS Code](https://insiders.vscode.dev/redirect/mcp/install?name=phone-cli&config=%7B%22type%22%3A%22stdio%22%2C%22command%22%3A%22npx%22%2C%22args%22%3A%5B%22-y%22%2C%22phone-cli%22%2C%22mcp%22%5D%7D)
- **Pi:** выполните `pi install npm:pi-phone-cli` (нативное расширение Pi без зависимостей с 21 плоскими инструментами `phone_*`, командой `/phone` и встроенным `SKILL.md`)
- **Маркетплейс Claude Code:** выполните `/plugin install phone-cli --marketplace lusor-ai/phone-cli`

```bash
# Print ready-to-paste MCP client snippets (stdio or Streamable HTTP)
phone mcp add
phone mcp add claude --http http://127.0.0.1:8788/mcp

# Run loopback Streamable HTTP MCP server for concurrent agents
phone mcp --http 127.0.0.1:8788 --bearer-token-env PHONE_MCP_TOKEN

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
| `--platform <ios\|android\|macos>` | Ограничивает выбор устройства платформой `ios` (также принимается `iphone`), `android` или `macos` (псевдонимы `mac`, `desktop` для строго локального нативного управления рабочим столом macOS). |
| `--direct-adb` | Использует встроенный бессерверный Direct ADB на чистом Rust через USB (`nusb`) и беспроводной ADB TLS 1.3 (`STLS`) без внешнего демона `adb` (также `PHONE_CLI_DIRECT_ADB=1`). |
| `--embedded-usbmuxd` | Использует встроенный USB-мультиплексор `usbmuxd` на Unix-сокете только для владельца (также `PHONE_CLI_EMBEDDED_USBMUXD=1`; автоматически применяется в Linux при отсутствии `/var/run/usbmuxd`, `0` отключает). |
| `--ios-host <ip-or-host[:port]>` | Подключается напрямую к сопряжённому устройству iOS 27+ через аутентифицированный RemotePairing по Wi-Fi или Tailscale без `usbmuxd` и Bonjour (также `PHONE_CLI_IOS_HOST`, порт по умолчанию `49152`). Сначала выполните сопряжение через `phone devices pair-remote`. |
| `--wda-url <url>` | Подключается к URL раннера Lusor `apps/ios-wda` (предоставляющего `/state` и `/inputs/launch`, а не стандартный Appium WebDriverAgent) через изолированный туннель, USB `iproxy` или iOS Simulator вместо нативного iOS 27+. |
| `--vphone-sock <path>` | Прямое подключение к локальному Unix-сокету `vphone-cli` 3.x (`vphone.sock`; также настраивается через `VPHONE_SOCK`). |
| `--vphone-url <url>` | Подключение к loopback-конечной точке HTTP RPC для `vphone-cli` 3.x (`http://127.0.0.1:<port>`, опционально `VPHONE_API_TOKEN`; также настраивается через `VPHONE_API_URL`). Не-loopback URL отклоняются. |
| `--x86sim-bin <path>` | Переопределяет опциональный установленный пользователем бинарник `x86sim`, вызываемый строго во внешнем процессе в Linux (также настраивается через `X86SIM_BIN`; по умолчанию `x86sim` в `PATH`). |
| `--x86sim-url <url>` | Подключается к loopback-конечной точке HTTP-управления `x86sim` (`http://127.0.0.1:<port>`, опционально `X86SIM_TOKEN`; также настраивается через `X86SIM_URL`). Не-loopback URL отклоняются. |
| `--x86sim-sock <path>` | Подключается к локальному Unix-сокету управления `x86sim` (также настраивается через `X86SIM_SOCK`). |
| `--cloud` | Выполнение команды на телефонах Lusor Cloud с использованием `LUSOR_API_KEY`. |
| `--daemon` | Направляет подходящие локальные команды через постоянный прогретый локальный демон (также `PHONE_CLI_DAEMON=1`). |
| `--daemon-sock <path>` | Переопределяет путь к Unix-сокету демона (или путь к файлу TCP-дескриптора в Windows; также `PHONE_CLI_DAEMON_SOCK`). |
| `--humanize` | Использует естественную динамику касаний для `tap`, `type`, `swipe`, `scroll` и `swipe-catch` (плавные дугообразные свайпы, микроразброс и удержания нажатий в пределах элемента и естественный ритм ввода; также `PHONE_CLI_HUMANIZE=1`, по умолчанию выключено). |
| `--session <name>`, `--id <name>` | Переопределение сессии по умолчанию для устройства, хранящейся в `~/.phone-cli/sessions/`. |
| `--lease <token>` | Передаёт активный токен аренды устройства, полученный от `phone claim` или `phone lease acquire`, при работе с арендованным устройством. |
| `--wait-secs <0..3600>` | Ждёт освобождения арендованного устройства до `N` секунд вместо немедленного завершения с ошибкой. |
| `--format <compact\|markdown\|json>` | Выбор формата вывода (`compact`, `markdown`, `md` или `json`; `phone map show` также поддерживает `mermaid`). |
| `--json` | Строгий вывод JSON вместо компактного текста. |

### Команды

Все 28 плоских CLI-команд:

| Команда | Использование | Описание |
| --- | --- | --- |
| `devices` | `phone devices [rename <id-or-name> <alias> \| rename <id-or-name> --clear \| unname <id-or-name> \| wifi [id-or-name] \| pair-remote <host[:port]> [--pin <6-digits> \| --pin-env <ENV_VAR>] [--udid <id>] [--usb] \| unpair-remote <id-or-host>]` | Выводит подключённые локальные устройства Apple (iPhone, iPad, симуляторы с сохранённым `simctl` `deviceTypeIdentifier`, виртуальные гости `vphone-cli` 3.x iOS/iPadOS/tvOS/watchOS/visionOS, сохранённые конечные точки iOS 27+ RemotePairing и внешние симуляторы Linux `x86sim`), устройства Android (смартфоны, планшеты, Android TV, Fire TV, Wear OS) или устройства рабочего пространства с `--cloud`, включая метаданные `formFactor` и `deviceOs` в компактном выводе, Markdown и JSON; сохраняет пользовательские псевдонимы (`~/.phone-cli/devices.json`); включает Wi-Fi lockdown на iPhone; либо явно выполняет сопряжение и отвязку хостов iOS 27+ RemotePairing по Wi-Fi или Tailscale (`~/.phone-cli/ios-remote-pairings/`). |
| `doctor` | `phone doctor [ios\|android\|macos\|cloud]` | Проверяет состояние драйверов, готовность транспортов (включая Direct ADB, встроенный `usbmuxd`, разрешения Универсального доступа и Записи экрана в macOS, локальные бэкенды зрения и подсказки `phone wda start` на macOS) и учётные данные для `ios`, `android`, `macos` или `cloud`. |
| `wda` | `phone wda setup [--simulator] [--team <id>] [--bundle-prefix <id>] [--wda-source <dir>] [--rebuild] [--timeout-s <n>]` / `phone wda start [--port <n>] [--simulator] [--team <id>] [--bundle-prefix <id>] [--wda-source <dir>] [--rebuild] [--foreground] [--timeout-s <n>]` / `phone wda stop [--port <n>] [--timeout-s <n>]` / `phone wda status [--port <n>]` | Менеджер автонастройки и жизненного цикла Xcode WebDriverAgent в macOS для iPhone до iOS 27 (со встроенным в процесс пробросом `usbmuxd`) и запущенных симуляторов iOS/iPhone. Только локально, только CLI. |
| `snapshot` | `phone snapshot [-i] [--read tree\|hybrid] [--som] [--som-out <path>] [--screenshot [path]] [--base64]` (псевдоним `phone tree`) | Читает активное дерево доступности UI и присваивает `seq` и ссылки элементов `e0..eN`. Передайте `-i` только для интерактивных элементов, `--read hybrid` для объединения с локальным зрением без ключей, `--som` (или `--som-out <path>`) для PNG-оверлея Set-of-Mark `e0..eN` (подразумевает `--read hybrid`, если не задан `--read tree`; только локально) и `--screenshot` для захвата PNG в том же вызове. |
| `read` | `phone read [-i] [--read tree\|hybrid] [--som] [--som-out <path>] [--screenshot [path]] [--base64]` | Читает активный экран в виде чистого Markdown по умолчанию (переопределяется `--format compact` или `--json`), с опциональными `--read hybrid`, оверлеем `--som` (только локально) и захватом `--screenshot`. |
| `tap` | `phone tap <ref> [--seq <n>]` / `phone tap <x> <y>` / `phone tap --text\|--desc\|--res <val> [--index <n>]` | Нажимает по ссылке из снимка с опциональной защитой `seq`, по точным координатам или по живому селектору с индексом от 0. |
| `type` | `phone type [<text>] [--ref <eN> [--seq <n>] \| --text\|--desc\|--res <val> [--index <n>]] [--clear] [--submit]` | Вводит текст ASCII или Unicode в активное поле или указанный элемент с опциональной защитой `seq`, индексом селектора `--index` от 0, очисткой и отправкой. Опустите `<text>` или передайте `""` вместе с `--clear`, чтобы очистить поле и ничего не вводить. |
| `swipe` | `phone swipe <x1> <y1> <x2> <y2> [--ms <n>]` / `phone swipe <up\|down\|left\|right> [--ms <n>]` | Выполняет свайп по координатам или направлению с опциональной длительностью в миллисекундах (`--ms`, от `1` до `60000`, по умолчанию `300`) и опциональным `--humanize`. |
| `swipe-catch` | `phone swipe-catch <up\|down\|left\|right\|x1 y1 x2 y2> [--ms <1..5000>] [--catch-after-ms <0..300>] [--catch-hold-ms <100..300>] [--catch-back-px <0..5000>]` | Выполняет контролируемый быстрый свайп с последующим торможением удержанием, чтобы точно погасить инерцию прокрутки в границах экрана (только локально; на Android используется Helper DEX `swipe_catch` на устройстве, на iOS — нативное удержание до отрыва или WDA catch, в остальных случаях — откат на стороне хоста; поддерживает `--humanize`). |
| `scroll` | `phone scroll <up\|down\|left\|right> [--amount <0.05..0.95>]` | Прокручивает экран в выбранном направлении на заданную долю экрана (рекомендуется от `0.05` до `0.95`, допустимо `(0.0, 1.0]`, по умолчанию `0.6`, опционально `--humanize`). При наличии кэшированного снимка жест остаётся внутри самой большой видимой прокручиваемой области, если начальная или конечная точка по умолчанию выходит за её пределы. |
| `press` | `phone press <key>` | Отправляет базовую клавишу (`home`, `back`, `enter`, `backspace`, `tab`, `escape`, `up`, `down`, `left`, `right`, `recent`, `search`, `volume-up`, `volume-down`, `power`), клавишу крестовины или медиапульта ТВ (`dpad_up`, `dpad_down`, `dpad_left`, `dpad_right`, `dpad_center`/`select`/`ok`, `menu`, `play_pause`, `media_play`, `media_pause`, `media_next`, `media_prev`, `rewind`, `fast_forward`, `channel_up`, `channel_down`, `mute`, `captions`, `guide`, `info`) или клавишу Wear OS / часов (`stem_primary`/`crown`/`watch_button`, `stem_1`, `stem_2`, `stem_3`, `sleep`, `wakeup`). |
| `open` | `phone open <app-or-url>` | Запускает приложение по Bundle ID, имени пакета, псевдониму приложения или URL. |
| `no-thanks` | `phone no-thanks [--direct]` | Удаляет Claude (`com.anthropic.claude`) с подключённого iPhone или Android-смартфона через Настройки или долгое нажатие на домашнем экране (передайте `--direct` для подтверждения прямого удаления) и проверяет удаление. |
| `screenshot` | `phone screenshot [path] [--base64]` | Сохраняет PNG-скриншот по указанному пути или пути по умолчанию, либо выводит PNG-данные в кодировке base64 с флагом `--base64`. |
| `browser` (`cdp`) | `phone browser <tabs\|ws\|url [new-url]\|eval <js>\|call <method> [params-json]> [--port <n>] [--tab <id-or-index>] [--protocol <webkit\|cdp>] [--cdp-compat]` | Инспектирует вкладки браузера, выводит или обслуживает WebSocket-эндпоинты, выполняет JavaScript, читает или открывает URL, а также отправляет сырые JSON-RPC-вызовы в Android Chrome/WebViews и через мост WebKit Inspector для iOS 27+. `--protocol <webkit\|cdp>` и `--cdp-compat` применяются только к `phone browser ws` (нельзя сочетать `--protocol webkit` с `--cdp-compat`). В режиме `--cloud` поддерживается только `ws` с `--device <id>` (CDP WebSocket URL для Cloud Android). |
| `map` | `phone map <show\|route\|validate\|sanitize\|record> ...` | Отображает (`--format compact\|markdown\|json\|mermaid`), строит маршрут (`--to`, `--app`, `--from-title`, `--max-depth`), валидирует (`--strict`), очищает PII и сырые координатные рёбра (`--out`, `--in-place`, `--drop-points`) или записывает (`--out`, `--steps`, `--interval-ms`, `--sanitize`, только локально) канонические файлы `app-map.json`. |
| `walk` | `phone walk [--app <app>] [--max-steps <n>] [--max-depth <n>] [--out <path>] [--checkpoint <path>] [--resume <path>] [--sanitize] [--dry-run]` | Исследует локальное приложение методом поиска в ширину (BFS) без API-ключей LLM, со списком запретов безопасности и атомарными контрольными точками (`0600`). Только локально. |
| `live` | `phone live [--port <0..65535>] [--interval-ms <100..10000>] [--read-only] [--open]` | Запускает локальный браузерный Live View на `127.0.0.1` с интерактивными наложениями элементов, браузерными анимированными кругами нажатий, направленными следами свайпов и верхним баннером действий как для браузера, так и для локальных CLI/MCP (скриншоты остаются чистыми), кнопкой Stop в один клик, элементами управления с защитой от CSRF и копируемыми командами `phone`. Только локально. |
| `record` | `phone record [--out <dir>] [--max-steps <1..500>] [--interval-ms <200..10000>] [--duration-s <1..600>] [--video] [--audio [--audio-device <name>]] [--sanitize] [--script]` | Записывает шаги UI с временными метками (`steps.json` с правами `0600`) и ключевые кадры PNG в приватный каталог `0700`, опционально с `recording.mp4`, `audio.wav`, редактированием PII и `replay.sh` (`0700`). Только локально (отклоняет `--cloud`). Если процесс записи был принудительно прерван в середине, используйте новый каталог `--out` или удалите `.phone-record.lock` только после того, как убедитесь, что запись не запущена. |
| `watch` | `phone watch <recording-dir-or-video> [--ocr auto\|tesseract\|byok\|none] [--transcribe auto\|whisper\|none] [--byok-url <url>] [--byok-model <name>] [--max-frames <1..500>] [--fps <0.1..10.0>] [--loop-threshold <2..20>] [--out <path>] [--format compact\|markdown\|json]` | Офлайн-анализ каталога `phone record` или отдельного видеофайла на чистом Rust для выявления смены сцен, зависаний и циклических петель с периодом от 2 до 4, плюс опциональный локальный OCR `tesseract`, локальная транскрибация аудио Whisper (`PHONE_CLI_WHISPER_MODEL`) или подключаемый по желанию BYOK vision OCR (`--byok-url` с `https://` или loopback `http://` вместе с `--byok-model` и `PHONE_CLI_API_KEY` или `OPENAI_API_KEY`; в противном случае сетевых вызовов нет). Только локально, только CLI (отклоняет `--cloud`). |
| `setup vision` (`vision`) | `phone setup vision [--model default\|ppocr-en\|ui-det\|all\|<id>] [--dir <path>] [--status] [--dry-run]` / `phone vision status [--dir <path>]` | Загружает и проверяет по `SHA-256` опциональные локальные ONNX-модели OCR и детекции UI под лицензиями `Apache-2.0` / `MIT` в `~/.cache/phone-cli/vision/` (`PHONE_CLI_VISION_DIR`), либо проверяет готовность локальных бэкендов зрения (`apple-vision`, `onnx-runtime`, `tesseract`, `contrast-ui-box`). |
| `android pair` | `phone android pair <host:port> (<code> \| --code-env <ENV_VAR>)` | Выполняет сопряжение беспроводной отладки Android по TLS 1.3 + Ed25519 SPAKE2 напрямую на чистом Rust без внешнего бинарника `adb` (также читает `PHONE_CLI_PAIRING_CODE`). |
| `skill` | `phone skill [show\|install] [--agent claude\|codex\|cursor\|gemini\|openclaw\|hermes\|pi] [--scope user\|project] [--target\|--dir <dir>]` | Выводит или устанавливает все 4 встроенных файла навыков агента `phone-cli` (`SKILL.md`, `onboarding.md`, `install.md`, `setup-prompt.md`). Если `--agent` и `--target`/`--dir` не указаны, автоматически находит установленные локальные каталоги агентов (с откатом к `.agents/skills/phone/SKILL.md`, если ни одного нет) и выводит все установленные пути. |
| `claim` | `phone claim [device] [--ttl-secs <1..86400> \| --ttl <1..86400>] [--holder <label>] [--pid <pid>] [--wait-secs <0..3600>] [--force]` | Запрашивает эксклюзивную локальную аренду одного драйвера на указанное или единственное готовое устройство (хранится в `~/.phone-cli/leases.json`). Завершается ошибкой `device_leased` с указанием текущего владельца, PID и оставшегося TTL, если устройство занято другим агентом, пока не передан `--force`. |
| `release` | `phone release [device] [--token <token> \| --lease <token>] [--force]` | Освобождает активную локальную аренду устройства по `--token` или глобальному `--lease`, либо принудительно сбрасывает её с явным `<device>` и `--force`. |
| `lease` | `phone lease <acquire\|renew\|release\|status> [device] [--ttl-secs <1..86400>] [--holder <label>] [--pid <pid>] [--token <token>] [--force]` | Получает, продлевает, освобождает или проверяет эксклюзивные TTL-аренды по устройствам (`~/.phone-cli/leases.json`) с монотонными fencing-токенами и очисткой завершённых PID для координации нескольких агентов. |
| `daemon` | `phone daemon <start [--idle-secs <0..86400>] [--foreground] \| stop \| status>` | Запускает, останавливает или проверяет постоянный прогретый локальный демон на Unix-сокете только для владельца (loopback TCP с Bearer-токеном в Windows) для быстрых повторных CLI-вызовов и прогретых каналов Android Helper DEX. |
| `mcp` | `phone mcp [--http [<addr> \| --bind <addr> \| --port <n>]] [--bearer-token-env <ENV_VAR>]` / `phone mcp add [all\|claude\|cursor\|codex\|pi] [--http [url]] [--bearer-token-env <ENV_VAR>]` | Запускает stdio или loopback Streamable HTTP JSON-RPC 2.0 MCP-сервер локально или с `--cloud` (16 имён инструментов: 15 в `tools/list` плюс псевдоним `phone_cdp`; с `--http` передавайте не более одного из `<addr>`, `--bind <addr>` или `--port <n>`; управление рабочим столом macOS по HTTP требует `--bearer-token-env`), либо выводит конфигурации клиентов без сети (`phone add-mcp` / `--print-config`). |

## Нужны автономные или параллельные телефоны?

Локальный режим работает на вашем собственном iPhone, устройстве Android или эмуляторе без учётной записи и ключа модели. Когда вам нужны автономные запуски, чистый сброс состояния или параллельные телефоны, создайте `LUSOR_API_KEY` на [app.lusor.ai](https://app.lusor.ai) и передайте `--cloud`, чтобы запускать команды управления и `phone mcp` на Lusor Cloud iPhone и Cloud Android. В режиме `--cloud` инспекция браузера поддерживает `phone --cloud --device <id> browser ws` (или `cdp ws`) для Cloud Android, тогда как `tabs`, `eval`, `url` и `call` работают только локально; `map record`, `walk`, `live`, `record` и `watch` также работают только локально (для облачных телефонов используйте встроенный Cloud Live View в панели управления Lusor). Исходный код доступен на [github.com/lusor-ai/phone-cli](https://github.com/lusor-ai/phone-cli), документация `phone-cli` — на [docs.phone-cli.dev](https://docs.phone-cli.dev), а документация Lusor Cloud — на [docs.lusor.ai](https://docs.lusor.ai).

## Полезно знать

- **Готовые бинарники и сборка из исходников.** Готовые архивы поставляются для macOS (`arm64`, `x64`), Linux (`x64`) и Windows (`x64`). На Linux (`arm64`) соберите из исходников с помощью Rust (`git clone https://github.com/lusor-ai/phone-cli && cd phone-cli/crates && cargo build --release -p phone-cli`).
- **iOS 27+ и более старые версии iOS / симуляторы.** Реальные iPhone с iOS 27+ работают по USB, Wi-Fi или Tailscale без Xcode и без WebDriverAgent. iPhone с версиями до iOS 27 (например, iOS 26) и запущенные симуляторы iOS/iPhone используют `phone wda` на macOS с Xcode либо `--wda-url <url>` для раннера Lusor `apps/ios-wda` (предоставляющего `/state` и `/inputs/launch`, а не стандартный Appium WebDriverAgent). `phone devices` также обнаруживает и классифицирует запущенные симуляторы iPad, Apple TV, Apple Watch и Vision Pro на macOS.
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
- [Appium WebDriverAgent](https://github.com/appium/WebDriverAgent) (BSD-3-Clause). Исходная база для раннера Lusor [`apps/ios-wda`](https://github.com/lusor-ai/lusor/tree/main/apps/ios-wda), используемого в `phone wda` и `--wda-url` на старых версиях iOS и iOS Simulators.
- [Appium WebDriverAgent](https://github.com/appium/WebDriverAgent) (BSD-3-Clause). Опциональный резервный вариант `--wda-url` для старых версий iOS и симуляторов iOS.
- [Model Context Protocol (MCP)](https://modelcontextprotocol.io). Stdio JSON-RPC 2.0 сервер, предоставляемый командой `phone mcp`.

**Зачем это нужно.** Агенты программирования уже отлично справляются с терминалами и браузерами, тогда как реальные смартфоны по-прежнему упираются в подпись Xcode, хрупкие циклы OCR и одноразовые скрипты. `phone-cli` объединяет реальные iPhone, устройства Android, симуляторы и опциональные облачные телефоны за одним быстрым бинарником, единой моделью ссылок дерева доступности и одним stdio MCP-сервером.

## Спонсоры

`phone-cli` спонсируется:

- [Lusor](https://lusor.ai): управляемые облачные iPhone и Android, прокси, живые повторы и облачное масштабирование для мобильных ИИ-агентов.
- [BrowseApps](https://browseapps.sh): открытый каталог проверенных навыков мобильных приложений и интерактивных карт приложений.
- [Illusory](https://illusory.io): bare-metal мобильные и резидентные прокси для задач, основанных на данных.
- [ReqRouter](https://reqrouter.com): OpenRouter для прокси — резидентные и мобильные прокси для разработчиков.

Есть свободный iPhone, лишний Android или мобильная стойка? Подайте заявку на размещение реальных устройств для ИИ-агентов на [Lusor Earn](https://lusor.ai/earn).
