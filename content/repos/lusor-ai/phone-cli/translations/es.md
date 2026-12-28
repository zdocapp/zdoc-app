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
  <a href="#quick-start">Inicio rápido</a> · <a href="#platform-support">Plataformas compatibles</a> · <a href="#1-prompt-agent-setup">Configuración en 1 prompt</a> · <a href="#mcp-server-setup">MCP (1 clic)</a> · <a href="#commands">Comandos</a>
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

![phone-cli: controla iPhones y dispositivos Android reales. Sin Xcode. Sin claves.](.github/assets/phone-cli-hero.jpg)

Deja que tu agente controle cualquier teléfono.

`phone-cli` ofrece a los agentes de programación una única herramienta de línea de comandos y un servidor MCP stdio para iPhones reales, teléfonos Android, emuladores y teléfonos en la nube opcionales. El modo local se ejecuta directamente en tu máquina sin cuenta de Lusor, sin clave API de modelos y sin telemetría.

## Inicio rápido

```bash
npm install -g phone-cli
phone devices
phone doctor
phone snapshot
```

También puedes ejecutarlo sin instalarlo de forma global mediante `npx -y phone-cli devices`. La instalación global proporciona tanto el binario `phone` como el alias `phone-cli`.

En `v0.6.0`, se incluyen binarios precompilados en npm y GitHub Releases para macOS (`arm64`, `x64`) y Linux (`x64`). Windows y Linux (`arm64`) requieren compilar desde el código fuente con Rust (`git clone https://github.com/lusor-ai/phone-cli && cd phone-cli/crates && cargo build --release -p phone-cli`).

## Incluido en v0.6.0

`phone-cli` `v0.6.0` en npm y [github.com/lusor-ai/phone-cli](https://github.com/lusor-ai/phone-cli) incluye los 20 comandos CLI planos, `--format <compact|markdown|json>` (alias `md`), los 4 archivos de skill integrados y los 16 nombres de herramientas MCP:

- **Superposiciones en Live View, botón Stop y corrección de `READ-ONLY` (`v0.6.0`).** `phone live` dibuja únicamente en el navegador anillos animados de toque, estelas direccionales de deslizamiento y un banner superior de acciones tanto para interacciones desde el navegador como desde CLI/MCP local (las capturas de pantalla del dispositivo permanecen limpias), añade un botón `Stop` de un clic (`POST /stop`) y corrige la visibilidad de la insignia `READ-ONLY`.
- **Detección automática multiagente en `phone skill install` (`v0.6.0`).** Al ejecutar `phone skill install` sin `--agent` ni `--target`/`--dir`, detecta los directorios raíz de agentes locales instalados (`.claude`, `.codex`, `.cursor`, `.gemini`, `.openclaw`, `.hermes`, `.pi/agent` o `.pi`, y `.agents`) e instala juntos los 4 archivos de skill incluidos (`SKILL.md`, `onboarding.md`, `install.md` y `setup-prompt.md`), además de admitir `--agent gemini` y `--dir`.
- **Android TV, Fire TV y Wear OS por `adb` (`v0.6.0`).** Detección automática de `formFactor` y `deviceOs` durante `phone devices` y `phone doctor`, teclas de cruceta/multimedia de TV y corona/botones de Wear OS en `phone press`, e insignias de estado `[focused]` en las instantáneas.
- **Controlador local de dispositivos Apple virtuales `vphone-cli` 3.x (`v0.6.0`).** Descubre automáticamente las máquinas virtuales `vphone-cli` 3.x en ejecución desde `~/.vphone/machines/*/vphone.sock` en Macs con Apple Silicon con Full SIP activado y sin Xcode, o se conecta mediante `--vphone-sock <path>` o el bucle local `--vphone-url http://127.0.0.1:<port>`.
- **Actualización a `idevice 0.1.69` y refuerzo con `File::try_lock()` del sistema operativo (`v0.6.0`).** Actualiza la pila nativa CoreDevice de iOS 27+ a `idevice 0.1.69` y protege los alias de dispositivos, el estado de WDA y los registros de eventos de Live View mediante `File::try_lock()` del sistema operativo.
- **Configuración e inicio automático de Xcode WDA en Mac.** `phone wda` (`setup`, `start`, `stop`, `status`) compila, firma, inicia y reenvía WebDriverAgent automáticamente en macOS para iPhones anteriores a iOS 27 (como iOS 26) y simuladores de iOS/iPhone iniciados, mediante un reenviador `usbmuxd` en proceso escrito íntegramente en Rust sin dependencia de `iproxy`.
- **Nombres reales de dispositivos, alias, selección inteligente y Wi-Fi de iPhone por CLI.** `phone devices` muestra los nombres reales de iPhone, versiones de iOS y modelos de Android; `phone devices rename <id-or-name> <alias>` (alias `name`, `--clear`, `unname`) guarda alias personalizados en `~/.phone-cli/devices.json` resolubles con `-d <name-or-alias>`; los comandos sin especificar dispositivo seleccionan automáticamente el único dispositivo listo; `phone devices wifi` (y la activación automática de mejor esfuerzo en iPhones USB emparejados) habilita el acceso lockdown por Wi-Fi de iOS sin Finder.
- **Instantánea y captura combinadas.** `phone snapshot --screenshot [path] [--base64]` y `phone read --screenshot [path] [--base64]` capturan el árbol de UI y la captura PNG en una sola llamada (sin sobrecarga si se omite), y las herramientas MCP `phone_snapshot` / `phone_read` devuelven un bloque `image` en línea cuando `screenshot: true`.
- **Control principal, inspección de navegadores, mapas de apps, grabación y MCP.** Verbos planos (`devices`, `doctor`, `snapshot`/`tree`, `read [-i]`, `tap`, `type`, `swipe`, `scroll`, `press`, `open`, `screenshot`), `phone browser` (alias `phone cdp`, incluidos `phone browser call` y el puente `--cdp-compat` de WebKit Inspector para iOS 27+), `phone map`, `phone walk`, `phone record`, `phone watch` y `phone mcp` (16 nombres de herramientas: 15 listadas en `tools/list` más el alias `phone_cdp`).

## Plataformas compatibles

`phone-cli` combina árbol de accesibilidad y entrada HID nativos para iOS 27+, control Android por `adb` en USB, Wi-Fi y emuladores, referencias generacionales `{ ref, seq }`, skills integradas para agentes y MCP, además de un indicador opcional `--cloud` en una sola CLI.

| Destino | Conexión y sistema operativo | Lectura de pantalla y entrada | Inspección de navegador | Cuenta y costo |
| --- | --- | --- | --- | --- |
| iPhone real (iOS 27+) | USB, Wi-Fi o Tailscale integrados directamente en el único binario `phone` (con activación automática de Wi-Fi por CLI en iPhones USB emparejados). Los binarios precompilados `v0.6.0` están disponibles para macOS (`arm64`, `x64`) y Linux (`x64`); compila desde el código fuente con Rust en Windows y Linux (`arm64`). No requiere Xcode, WebDriverAgent, firma de Apple Developer ni un binario `phone-ios` separado. | Lee directamente el árbol de accesibilidad de iOS con entrada táctil y de teclado HID nativa, sin capturar una ventana de iPhone Mirroring en Mac ni depender de Vision OCR. | WebKit Inspector de Safari y WebView con puente `--cdp-compat` opcional. | Gratis en local, sin cuenta, sin clave API de modelos, sin telemetría. |
| iPhone real (anterior a iOS 27) y Xcode Simulator | En macOS con Xcode, `phone wda start` (o `phone wda start --simulator`) compila, inicia y reenvía automáticamente WebDriverAgent en proceso (`usbmuxd`, sin `iproxy`) para iPhones anteriores a iOS 27 y simuladores iOS/iPhone iniciados. `--wda-url <url>` también conecta con cualquier ejecutor externo de WebDriverAgent a través de un túnel aislado, `iproxy` USB o Simulator. | Lee el árbol de accesibilidad de iOS con referencias `{ ref, seq }`, toque, escritura, deslizamiento, desplazamiento y `snapshot --screenshot` combinado. | Usa iOS 27+ nativo o Android para inspección de navegador/CDP. | Gratis en local, sin cuenta, sin clave API de modelos, sin telemetría. |
| Dispositivo Apple virtual local `vphone-cli` 3.x | En Macs con Apple Silicon con Full SIP activado y sin Xcode, `phone devices` descubre automáticamente las VM `vphone-cli` 3.x en ejecución desde `~/.vphone/machines/*/vphone.sock` (y sockets de Launchpad), o se conecta por `--vphone-sock <path>` o bucle local `--vphone-url http://127.0.0.1:<port>` (`VPHONE_API_TOKEN`). | Lee el árbol de accesibilidad nativo de iOS (`ui.tree`) con referencias generacionales `{ ref, seq }`, toque HID, escritura Unicode, teclas de hardware, apertura de URL por FrontBoard y capturas PNG. | Usa un iOS 27+ físico o Android para inspección de navegador/CDP. | Gratis en local, sin cuenta, sin clave API de modelos, sin telemetría. |
| Android real y emuladores (teléfonos, tabletas, Android TV, Fire TV, Wear OS) | `adb` por USB, Depuración inalámbrica o `adb connect` por Wi-Fi y emuladores de Android. Detección automática de `formFactor` y `deviceOs` (`android`, `android-tv`, `fire-tv`, `wear-os`) durante `phone devices` y `phone doctor` sin llamadas adicionales en rutas de toque o acción. Los binarios precompilados `v0.6.0` están disponibles para macOS (`arm64`, `x64`) y Linux (`x64`); compila desde el código fuente con Rust en Windows y Linux (`arm64`). | Lee el árbol de accesibilidad de UI de Android con referencias `{ ref, seq }`, insignias de estado `[focused]` para navegación con cruceta, teclas de control remoto de TV y Wear OS, además de escritura ASCII y Unicode. | CDP de Chrome y WebView, incluido `phone browser call`. | Gratis en local, sin cuenta, sin clave API de modelos, sin telemetría. |
| Opcional `--cloud` | Los mismos comandos planos de control contra iPhones y Android alojados en Lusor Cloud usando `LUSOR_API_KEY`. | Los mismos comandos de control, referencias `{ ref, seq }` y herramientas `phone mcp` para ejecuciones desatendidas, accesibles desde Linux o en paralelo con apps reales de App Store y Play Store. | `phone --cloud --device <id> browser ws` (o `cdp ws`) devuelve la URL WebSocket CDP de Cloud Android (`tabs`, `eval`, `url` y `call` son solo locales). | Cuenta y créditos opcionales de Lusor Cloud cuando pasas `--cloud`. |

El árbol de accesibilidad y la entrada HID nativos de iOS 27+ vienen integrados directamente en el único binario `phone`, sin Xcode, sin WebDriverAgent y sin binario `phone-ios` separado. `PHONE_IOS_DRIVER_BIN` se mantiene como anulación opcional, `--wda-url <url>` da soporte a ejecutores iOS más antiguos y simuladores de Xcode, y las VM locales `vphone-cli` 3.x se descubren automáticamente mediante `vphone.sock` (o se indican con `--vphone-sock` / bucle local `--vphone-url`). Carryseed es un sandbox local independiente en espacio de usuario de iOS para Mac con pantallas solo por OCR y sin apps cifradas de la App Store; `phone-cli` sigue siendo la CLI y MCP unificada para iPhones físicos, simuladores de Xcode, VM locales `vphone-cli` 3.x, Android y `--cloud` con árboles de accesibilidad nativos y referencias generacionales.

## Configuración de agente en 1 prompt

Pega este prompt en Claude Code, Codex, Cursor, Gemini CLI, OpenClaw, Hermes o Pi:

```text
Install phone-cli (`npm install -g phone-cli`, or run each command below with `npx -y phone-cli`), register the skill (`phone skill install`, or `phone skill install --agent <claude|codex|cursor|gemini|openclaw|hermes|pi> --scope user`, or `phone skill install --dir <client-skills-dir>`), run `phone doctor`, and walk me through connecting my iPhone or Android phone using https://github.com/lusor-ai/phone-cli/blob/main/skills/phone/onboarding.md and https://github.com/lusor-ai/phone-cli/blob/main/skills/phone/install.md.
```

Al ejecutar `phone skill install` sin `--agent` ni `--dir`/`--target`, se escanea tu directorio personal (`--scope user`, por defecto) o el espacio de trabajo actual (`--scope project`) en busca de directorios raíz de agentes existentes (`.claude`, `.codex`, `.cursor`, `.gemini`, `.openclaw`, `.hermes`, `.pi/agent` o `.pi`, y `.agents`), instala el paquete completo de 4 archivos de skill en cada directorio de agente detectado con un solo comando e informa todas las rutas instaladas. Si todavía no existe ninguno de esos directorios, recurre a `.agents/skills/phone/SKILL.md`. También puedes apuntar a un agente concreto con `--agent <name>` o a una carpeta personalizada con `--dir <dir>` (alias `--target <dir>`).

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

`phone skill install` incorpora e instala juntos los 4 archivos incluidos (`SKILL.md`, `onboarding.md`, `install.md` y `setup-prompt.md`).

### Configuración del servidor MCP

`phone mcp` inicia localmente un servidor MCP JSON-RPC 2.0 sobre stdio, o contra teléfonos de Lusor Cloud cuando pasas `--cloud`. Expone 16 nombres de herramientas MCP (15 herramientas listadas en `tools/list` más el alias retrocompatible `phone_cdp`):

- **Control principal y navegador (13 nombres de herramientas).** `phone_devices`, `phone_doctor`, `phone_snapshot`, `phone_read`, `phone_tap`, `phone_type`, `phone_swipe`, `phone_scroll`, `phone_press`, `phone_open`, `phone_screenshot` y `phone_browser` (manteniendo `phone_cdp` como alias).
- **Mapas de apps en línea de solo lectura (3 herramientas).** `phone_map_show`, `phone_map_route` y `phone_map_validate`. Por seguridad, estas tres herramientas MCP `phone_map_*` aceptan únicamente objetos JSON `map` en línea y rechazan argumentos `path` de archivos del host; usa la CLI local `phone map` para leer archivos en disco.

Instala en 1 clic o 1 línea:

- **Cursor:** [Instalar en Cursor](https://cursor.com/en/install-mcp?name=phone-cli&config=eyJjb21tYW5kIjoibnB4IiwiYXJncyI6WyIteSIsInBob25lLWNsaSIsIm1jcCJdfQ==)
- **VS Code:** [Instalar en VS Code](https://insiders.vscode.dev/redirect/mcp/install?name=phone-cli&config=%7B%22type%22%3A%22stdio%22%2C%22command%22%3A%22npx%22%2C%22args%22%3A%5B%22-y%22%2C%22phone-cli%22%2C%22mcp%22%5D%7D)
- **Pi:** ejecuta `pi install npm:pi-phone-cli` (extensión nativa de Pi sin dependencias con 18 herramientas planas `phone_*`, comando `/phone` y `SKILL.md` integrado)
- **Marketplace de Claude Code:** ejecuta `/plugin install phone-cli --marketplace lusor-ai/phone-cli`

```bash
# Pi (native extension + skill)
pi install npm:pi-phone-cli

# Claude Code (1-line MCP install)
claude mcp add phone-cli -- npx -y phone-cli mcp

# Codex (1-line MCP install)
codex mcp add phone-cli -- npx -y phone-cli mcp
```

O añade el servidor stdio directamente a la configuración de cualquier cliente MCP:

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

Pasa `["-y", "phone-cli", "mcp", "--cloud"]` con `LUSOR_API_KEY` en el entorno del servidor para exponer los teléfonos de tu espacio de trabajo de Lusor Cloud a través de las mismas herramientas `phone_*`.

## Primera ejecución segura y acciones

La mayoría de los comandos imprimen texto compacto y eficiente en tokens por defecto (`phone read` usa Markdown por defecto). Añade `--json` para obtener JSON estricto, o `--format <compact|markdown|json>` (alias `md` para `markdown`) para elegir el formato.

Empieza con comprobaciones de solo lectura para confirmar tu controlador e inspeccionar qué hay en pantalla:

```bash
phone doctor
phone devices
phone snapshot
```

Antes de actuar, lee las referencias mostradas por `phone snapshot` y elige el control que deseas. Las referencias como `e4` y `e2` a continuación son meros ejemplos ilustrativos de una instantánea; ejecuta siempre un nuevo `phone snapshot` tras una acción antes de referenciar nuevos elementos:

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

### Referencias generacionales y `StaleRefError`

`phone snapshot` (alias `phone tree`; pasa `-i` solo para elementos interactivos) asigna un número `seq` monotónico y referencias de elementos `e0..eN` a la pantalla actual. El estado de la sesión se guarda automáticamente por dispositivo en `~/.phone-cli/sessions/` (sobrescribible con `--session` o `--id`).

Pasar `--seq <n>` en `phone tap` o `phone type --ref` rechaza referencias obsoletas cuando la secuencia de instantáneas ha avanzado tras acciones o esperas previas, devolviendo una pantalla actualizada en lugar de actuar sobre una referencia caducada. También puedes seleccionar elementos en vivo mediante selectores de índice base 0 (`--text`, `--desc` o `--res`, con `--index` opcional) o por coordenadas (`phone tap 540 1200`).

## Referencia de comandos

### Indicadores globales

| Indicador | Descripción |
| --- | --- |
| `--device <id-or-name>`, `-d <id-or-name>` | Apunta a un teléfono específico por ID de dispositivo, alias personalizado (`phone devices rename`) o nombre visible. Si se omite, selecciona automáticamente el único teléfono local listo. |
| `--platform <ios\|android>` | Restringe la resolución de dispositivos a `ios` (también acepta `iphone`) o `android`. |
| `--wda-url <url>` | Conecta a una URL de ejecutor WebDriverAgent aislado (túnel, `iproxy` USB o iOS Simulator) en lugar de iOS 27+ nativo. |
| `--vphone-sock <path>` | Conecta directamente a un socket Unix local de `vphone-cli` 3.x (`vphone.sock`; también configurable con `VPHONE_SOCK`). |
| `--vphone-url <url>` | Conecta a un punto de conexión HTTP RPC exclusivo de bucle local para `vphone-cli` 3.x (`http://127.0.0.1:<port>`, `VPHONE_API_TOKEN` opcional; también configurable con `VPHONE_API_URL`). Las URL que no sean de bucle local se rechazan. |
| `--cloud` | Ejecuta el comando contra teléfonos de Lusor Cloud usando `LUSOR_API_KEY`. |
| `--session <name>`, `--id <name>` | Sobrescribe la sesión predeterminada por dispositivo almacenada en `~/.phone-cli/sessions/`. |
| `--format <compact\|markdown\|json>` | Selecciona el formato de salida (`compact`, `markdown`, `md` o `json`; `phone map show` también admite `mermaid`). |
| `--json` | Emite salida JSON estricta en lugar de texto compacto. |

### Comandos

Los 20 comandos CLI planos disponibles en `v0.6.0`:

| Comando | Uso | Descripción |
| --- | --- | --- |
| `devices` | `phone devices [rename <id-or-name> <alias> \| rename <id-or-name> --clear \| unname <id-or-name> \| wifi [id-or-name]]` | Lista los dispositivos Apple locales conectados (iPhones, iPads, simuladores, invitados virtuales iOS/iPadOS/tvOS/watchOS/visionOS de `vphone-cli` 3.x), dispositivos Android (teléfonos, tabletas, Android TV, Fire TV, Wear OS) o dispositivos del espacio de trabajo con `--cloud`, incluyendo metadatos `formFactor` y `deviceOs` en salida compacta, Markdown y JSON; guarda alias personalizados (`~/.phone-cli/devices.json`); habilita el acceso lockdown por Wi-Fi de iPhone desde la CLI. |
| `doctor` | `phone doctor [ios\|android\|cloud]` | Comprueba el estado de los controladores, la disponibilidad del transporte, sugerencias prácticas de `phone wda start` en macOS y las credenciales para `ios`, `android` o `cloud`. |
| `wda` | `phone wda setup [--simulator] [--team <id>] [--bundle-prefix <id>] [--wda-source <dir>] [--rebuild] [--timeout-s <n>]` / `phone wda start [--port <n>] [--simulator] [--team <id>] [--bundle-prefix <id>] [--wda-source <dir>] [--rebuild] [--foreground] [--timeout-s <n>]` / `phone wda stop [--port <n>] [--timeout-s <n>]` / `phone wda status [--port <n>]` | Gestor automático de configuración y ciclo de vida de Xcode WebDriverAgent en macOS para iPhones anteriores a iOS 27 (con reenvío `usbmuxd` en proceso) y simuladores iOS/iPhone iniciados. Solo local, solo CLI. |
| `snapshot` | `phone snapshot [-i] [--screenshot [path]] [--base64]` (alias `phone tree`) | Lee el árbol de accesibilidad de la UI activa y asigna `seq` junto con referencias de elementos `e0..eN`. Pasa `-i` solo para elementos interactivos y `--screenshot` para capturar un PNG en la misma llamada. |
| `read` | `phone read [-i] [--screenshot [path]] [--base64]` | Lee la pantalla activa como Markdown limpio por defecto (sobrescribible con `--format compact` o `--json`), con captura opcional mediante `--screenshot`. |
| `tap` | `phone tap <ref> [--seq <n>]` / `phone tap <x> <y>` / `phone tap --text\|--desc\|--res <val> [--index <n>]` | Toca una referencia de instantánea con protección opcional `seq`, coordenadas exactas o un selector en vivo con índice base 0. |
| `type` | `phone type <text> [--ref <eN> [--seq <n>] \| --text\|--desc\|--res <val> [--index <n>]] [--clear] [--submit]` | Introduce texto ASCII o Unicode en el campo enfocado o en un elemento específico, con protección opcional `seq`, `--index` de selector base 0, borrado y envío. |
| `swipe` | `phone swipe <x1> <y1> <x2> <y2> [--ms <n>]` / `phone swipe <up\|down\|left\|right> [--ms <n>]` | Realiza un deslizamiento por coordenadas o direccional, con duración opcional en milisegundos (`--ms`, de `1` a `60000`, por defecto `300`). |
| `scroll` | `phone scroll <up\|down\|left\|right> [--amount <0.05..0.95>]` | Desplaza en una dirección una fracción de la pantalla (recomendado de `0.05` a `0.95`, aceptado `(0.0, 1.0]`, por defecto `0.6`). |
| `press` | `phone press <key>` | Envía una tecla principal (`home`, `back`, `enter`, `backspace`, `tab`, `escape`, `up`, `down`, `left`, `right`, `recent`, `search`, `volume-up`, `volume-down`, `power`), una tecla de cruceta o mando multimedia de TV (`dpad_up`, `dpad_down`, `dpad_left`, `dpad_right`, `dpad_center`/`select`/`ok`, `menu`, `play_pause`, `media_play`, `media_pause`, `media_next`, `media_prev`, `rewind`, `fast_forward`, `channel_up`, `channel_down`, `mute`, `captions`, `guide`, `info`) o una tecla de Wear OS / reloj (`stem_primary`/`crown`/`watch_button`, `stem_1`, `stem_2`, `stem_3`, `sleep`, `wakeup`). |
| `open` | `phone open <app-or-url>` | Abre una aplicación por Bundle ID, nombre de paquete, alias de app o URL. |
| `screenshot` | `phone screenshot [path] [--base64]` | Guarda una captura de pantalla PNG en la ruta indicada o en una ruta predeterminada, o imprime los datos PNG codificados en base64 con `--base64`. |
| `browser` (`cdp`) | `phone browser <tabs\|ws\|url [new-url]\|eval <js>\|call <method> [params-json]> [--port <n>] [--tab <id-or-index>] [--protocol <webkit\|cdp>] [--cdp-compat]` | Inspecciona pestañas del navegador, imprime o sirve puntos de conexión WebSocket, evalúa JavaScript, lee o navega URLs o envía llamadas JSON-RPC sin procesar en Android Chrome/WebViews y el puente WebKit Inspector de iOS 27+. `--protocol <webkit\|cdp>` y `--cdp-compat` solo se aplican a `phone browser ws` (no se puede combinar `--protocol webkit` con `--cdp-compat`). En modo `--cloud`, solo se admite `ws` con `--device <id>` (URL WebSocket CDP de Cloud Android). |
| `map` | `phone map <show\|route\|validate\|sanitize\|record> ...` | Renderiza (`--format compact\|markdown\|json\|mermaid`), enruta (`--to`, `--app`, `--from-title`, `--max-depth`), valida (`--strict`), limpia PII y aristas de puntos sin procesar (`--out`, `--in-place`, `--drop-points`) o graba (`--out`, `--steps`, `--interval-ms`, `--sanitize`, solo local) archivos canónicos `app-map.json`. |
| `walk` | `phone walk [--app <app>] [--max-steps <n>] [--max-depth <n>] [--out <path>] [--checkpoint <path>] [--resume <path>] [--sanitize] [--dry-run]` | Explora una app local mediante búsqueda en anchura (BFS) sin claves API de LLM, con lista de denegación de seguridad y puntos de control atómicos (`0600`). Solo local. |
| `live` | `phone live [--port <0..65535>] [--interval-ms <100..10000>] [--read-only] [--open]` | Sirve una vista Live View local en el navegador sobre `127.0.0.1` con superposiciones interactivas de elementos, anillos animados de toque exclusivos del navegador, estelas direccionales de deslizamiento y banner superior de acciones tanto para el navegador como para CLI/MCP local (las capturas quedan limpias), botón Stop de un clic, controles protegidos contra CSRF y comandos `phone` copiables. Solo local. |
| `record` | `phone record [--out <dir>] [--max-steps <1..500>] [--interval-ms <200..10000>] [--duration-s <1..600>] [--video] [--audio [--audio-device <name>]] [--sanitize] [--script]` | Graba pasos de UI con marca de tiempo (`steps.json` `0600`) y fotogramas clave PNG en un directorio privado `0700`, con `recording.mp4`, `audio.wav`, censura de PII y `replay.sh` `0700` opcionales. Solo local (rechaza `--cloud`). Si un proceso de grabación se termina a la fuerza a mitad de ejecución, usa un directorio `--out` nuevo o elimina `.phone-record.lock` solo tras confirmar que no hay ninguna grabadora ejecutándose. |
| `watch` | `phone watch <recording-dir-or-video> [--ocr auto\|tesseract\|byok\|none] [--transcribe auto\|whisper\|none] [--byok-url <url>] [--byok-model <name>] [--max-frames <1..500>] [--fps <0.1..10.0>] [--loop-threshold <2..20>] [--out <path>] [--format compact\|markdown\|json]` | Analiza sin conexión un directorio de `phone record` o un archivo de vídeo independiente en Rust puro para detectar cambios de escena y bloqueos o bucles cíclicos de periodo 2 a 4, además de OCR local opcional con `tesseract`, transcripción de audio local con Whisper (`PHONE_CLI_WHISPER_MODEL`) u OCR de visión BYOK opcional (`--byok-url` con `https://` o `http://` de bucle local junto con `--byok-model` y `PHONE_CLI_API_KEY` o `OPENAI_API_KEY`; sin llamadas de red en caso contrario). Solo local, solo CLI (rechaza `--cloud`). |
| `skill` | `phone skill [show\|install] [--agent claude\|codex\|cursor\|gemini\|openclaw\|hermes\|pi] [--scope user\|project] [--target\|--dir <dir>]` | Muestra o instala los 4 archivos de skill integrados de `phone-cli` (`SKILL.md`, `onboarding.md`, `install.md`, `setup-prompt.md`). Si se omiten `--agent` y `--target`/`--dir`, detecta automáticamente los directorios de agentes locales instalados (recurriendo a `.agents/skills/phone/SKILL.md` si no existe ninguno) e informa todas las rutas instaladas. |
| `mcp` | `phone mcp` | Inicia el servidor MCP stdio JSON-RPC 2.0 en local o con `--cloud` (16 nombres de herramientas: 15 listadas en `tools/list` más el alias `phone_cdp`). |

## ¿Necesitas teléfonos desatendidos o en paralelo?

El modo local se ejecuta en tu propio iPhone, dispositivo Android o emulador sin cuenta y sin clave de modelo. Cuando necesites ejecuciones desatendidas, restablecimientos limpios o teléfonos en paralelo, crea `LUSOR_API_KEY` en [app.lusor.ai](https://app.lusor.ai) y pasa `--cloud` para ejecutar los comandos de control y `phone mcp` contra iPhones y Android de Lusor Cloud. En modo `--cloud`, la inspección de navegador admite `phone --cloud --device <id> browser ws` (o `cdp ws`) para Cloud Android, mientras que `tabs`, `eval`, `url` y `call` son solo locales; `map record`, `walk`, `live`, `record` y `watch` también son solo locales (usa la vista alojada Cloud Live View en el panel de Lusor para Cloud Phones). El código fuente está en [github.com/lusor-ai/phone-cli](https://github.com/lusor-ai/phone-cli), la documentación de `phone-cli` en [docs.phone-cli.dev](https://docs.phone-cli.dev) y la documentación de Lusor Cloud en [docs.lusor.ai](https://docs.lusor.ai).

## Bueno saber

- **Binarios precompilados frente a compilación desde el código fuente.** Los archivos precompilados `v0.6.0` se distribuyen para macOS (`arm64`, `x64`) y Linux (`x64`). En Windows y Linux (`arm64`), compila desde el código fuente con Rust (`git clone https://github.com/lusor-ai/phone-cli && cd phone-cli/crates && cargo build --release -p phone-cli`).
- **iOS 27+ frente a iOS anteriores y simuladores.** Los iPhones reales con iOS 27+ funcionan por USB, Wi-Fi o Tailscale sin Xcode y sin WebDriverAgent. Los iPhones anteriores a iOS 27 (como iOS 26) y los simuladores iOS/iPhone iniciados utilizan `phone wda` en macOS con Xcode, o `--wda-url <url>` contra un ejecutor externo de WebDriverAgent. `phone devices` también descubre y clasifica en macOS los simuladores iniciados de iPad, Apple TV, Apple Watch y Vision Pro.
- **Privacidad local por defecto.** Los comandos locales no requieren cuenta de Lusor ni clave API de modelos y no envían telemetría. Las llamadas a la nube solo se ejecutan cuando pasas `--cloud` con `LUSOR_API_KEY`.

## Paquetes complementarios

- `pi-phone-cli` ([npm](https://www.npmjs.com/package/pi-phone-cli)). Extensión y skill nativa de Pi sin dependencias que envuelve `phone-cli` (`pi install npm:pi-phone-cli`).
- [`blood-phone`](https://github.com/lusor-ai/blood-phone) ([npm](https://www.npmjs.com/package/blood-phone)). El primer control de teléfonos construido en Blood (binario único reducido de 1,45 MiB, arranque en frío de 1,17 ms, cero dependencias externas).
- `device-cli` ([npm](https://www.npmjs.com/package/device-cli), [crates.io](https://crates.io/crates/device-cli)). Envoltorio multidispositivo sobre `phone-cli` para teléfonos, tabletas, televisores, relojes, simuladores, emuladores e invitados locales `vphone-cli` 3.x.
- `tvos-cli` ([npm](https://www.npmjs.com/package/tvos-cli), [crates.io](https://crates.io/crates/tvos-cli)). Envoltorio sobre `phone-cli` con valores predeterminados de plataforma Apple para flujos de trabajo de tvOS y control remoto de TV.
- `watchos-cli` ([npm](https://www.npmjs.com/package/watchos-cli), [crates.io](https://crates.io/crates/watchos-cli)). Envoltorio sobre `phone-cli` con valores predeterminados de plataforma Apple para flujos de trabajo de watchOS.
- `wear-cli` ([npm](https://www.npmjs.com/package/wear-cli), [crates.io](https://crates.io/crates/wear-cli)). Envoltorio sobre `phone-cli` con valores predeterminados de plataforma Android y ejemplos de teclas para Wear OS.

## Contribuir

`github.com/lusor-ai/phone-cli` es el repositorio de pull requests para la CLI, los controladores de plataforma, la documentación y los mapas de apps saneados (`app_maps/<app>/app-map.json`). Informa incidencias reproducibles con salida de comandos saneada en [github.com/lusor-ai/phone-cli/issues](https://github.com/lusor-ai/phone-cli/issues) y lee [CONTRIBUTING.md](CONTRIBUTING.md) antes de abrir un pull request. Los pull requests de mapas de apps siguen [app_maps/SCHEMA.md](app_maps/SCHEMA.md) y deben superar `phone map validate <path> --strict`.

Hasta que finalice la transición del catálogo de skills de aplicaciones, las skills de apps móviles se envían a [github.com/lusor-ai/lusor](https://github.com/lusor-ai/lusor) siguiendo [CONTRIBUTING.md#app-skills](https://github.com/lusor-ai/lusor/blob/main/CONTRIBUTING.md#app-skills). Envía nuevas skills y retos de contratación en `skills-unverified/<app>/SKILL.md`, y envía actualizaciones verificadas en `skills/<app>/`.

## Créditos

`phone-cli` se apoya en estos proyectos de código abierto y estándares:

- [`idevice`](https://github.com/jkcoxson/idevice) y [`jktcp`](https://github.com/jkcoxson/jktcp) de Jackson Coxson (licencia MIT). Pila de protocolos CoreDevice tunnel, RSD, DDI/Cryptex1, HID y WebInspector que impulsa el control de iOS 27+ sin Xcode.
- Android Platform Tools (`adb` y `uiautomator`) y Chrome DevTools Protocol (CDP). Control de dispositivos Android, árbol de accesibilidad de UI e inspección de navegadores.
- [Appium WebDriverAgent](https://github.com/appium/WebDriverAgent) (BSD-3-Clause). Alternativa opcional `--wda-url` para versiones anteriores de iOS y simuladores de iOS.
- [Model Context Protocol (MCP)](https://modelcontextprotocol.io). Servidor stdio JSON-RPC 2.0 expuesto por `phone mcp`.

**Por qué existe.** Los agentes de programación ya manejan bien terminales y navegadores, mientras que los teléfonos reales siguen frenados por firmas de Xcode, bucles frágiles de OCR y scripts desechables. `phone-cli` coloca iPhones reales, dispositivos Android, simuladores y teléfonos en la nube opcionales detrás de un único binario rápido, un único modelo de referencias del árbol de accesibilidad y un único servidor MCP stdio.
