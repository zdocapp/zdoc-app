# phone-cli

Deja que tu agente controle cualquier teléfono.

![phone-cli: controla un iPhone o teléfono Android real desde tu terminal](.github/assets/phone-cli-hero.jpg)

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
  <a href="#quick-start">Inicio rápido</a> · <a href="#platform-support">Plataformas compatibles</a> · <a href="#1-prompt-agent-setup">Configuración en 1 prompt</a> · <a href="#mcp-server-setup">MCP (1 clic)</a> · <a href="#commands">Comandos</a>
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


`phone-cli` ofrece a los agentes de programación una única herramienta de línea de comandos y servidor MCP (stdio y Streamable HTTP en loopback) para iPhones reales, teléfonos Android, emuladores, simuladores y teléfonos en la nube opcionales. El modo local se ejecuta directamente en tu máquina sin cuenta de Lusor, sin clave de API de modelos y sin telemetría.

## Inicio rápido

```bash
npm install -g phone-cli
phone devices
phone doctor
phone snapshot
```

También puedes ejecutarlo sin instalarlo de forma global mediante `npx -y phone-cli devices`. La instalación global proporciona tanto el binario `phone` como el alias `phone-cli`.


**Llamadas repetidas rápidas.** Ejecutar `npx phone-cli` por comando añade aproximadamente 3,5 s de resolución de paquetes en cada invocación, lo que puede hacer que se pierdan superposiciones que se ocultan solas, como controles de reproductor de vídeo visibles de 2 a 3 s. Instala globalmente con `npm install -g phone-cli` (unos 12 ms de arranque binario) y ejecuta `phone daemon start` con `--daemon` (o `PHONE_CLI_DAEMON=1`) para mantener las sesiones del dispositivo activas (snapshots de unos 500 ms).

Los binarios precompilados en npm y GitHub Releases están disponibles para macOS (`arm64`, `x64`), Linux (`x64`) y Windows (`x64`). Linux (`arm64`) requiere compilar desde el código fuente con Rust (`git clone https://github.com/lusor-ai/phone-cli && cd phone-cli/crates && cargo build --release -p phone-cli`).

## Incluido en v0.7.9

`phone-cli` `v0.7.9` en [github.com/lusor-ai/phone-cli](https://github.com/lusor-ai/phone-cli) incluye los 28 comandos CLI planos, `--format <compact|markdown|json>` (alias `md`), los 4 archivos de skill integrados y los 16 nombres de herramientas MCP (mediante stdio o Streamable HTTP en loopback):

- **Comando dedicado `phone no-thanks` (`v0.7.1`).** Desinstala Claude (`com.anthropic.claude`) del iPhone o dispositivo Android local seleccionado mediante Información de la aplicación en Ajustes de Android o pulsación prolongada en la pantalla de inicio de iOS SpringBoard (con búsqueda multipágina en más de 25 idiomas y estrictos rechazos de identidad y seguridad) y verifica su eliminación; pasa `--direct` (`--confirm`) para confirmar la desinstalación directa del sistema operativo.

- **Daemon local persistente y Android Helper DEX residente (`v0.7.0`).** `phone daemon start|stop|status` mantiene las sesiones de dispositivo activas a través de un socket Unix exclusivo del propietario (`$XDG_RUNTIME_DIR/phone-cli/daemon.sock` o `~/.phone-cli/daemon.sock`; TCP en loopback con token Bearer de 256 bits en Windows) con apagado automático mediante `--idle-secs` (por defecto `300`, `0` lo desactiva) y seguridad `File::try_lock()` del sistema operativo. Pasa `--daemon` (o `PHONE_CLI_DAEMON=1`) y opcionalmente `--daemon-sock` (`PHONE_CLI_DAEMON_SOCK`) en comandos locales. En Android, un Helper DEX residente con licencia MIT (`classes.dex`, detectado vía `PHONE_CLI_ANDROID_DEX` o caché local por tubería privada `--stdio` por defecto) acelera lecturas y acciones sobre ADB Wi-Fi, ADB USB y emuladores Android, recurriendo al `adb` estándar cuando no está presente.
- **Transportes USB y Wi-Fi sin servidor ni daemon (`v0.7.0`).** Direct ADB en Rust puro (`--direct-adb` / `PHONE_CLI_DIRECT_ADB=1`) habla el protocolo AOSP ADB directamente sobre USB bulk (`nusb`) y ADB inalámbrico TLS 1.3 (`STLS`), con `phone android pair <host:port> <code>` (o `--code-env <ENV_VAR>` / `PHONE_CLI_PAIRING_CODE`) para emparejamiento de depuración inalámbrica TLS 1.3 + Ed25519 SPAKE2 sin daemon `adb` externo. `usbmuxd` integrado (`--embedded-usbmuxd` / `PHONE_CLI_EMBEDDED_USBMUXD=1`, habilitado automáticamente en Linux si falta `/var/run/usbmuxd`) elimina el requisito del daemon de sistema `usbmuxd` en Linux mediante un socket `AF_UNIX` exclusivo del propietario y `~/.config/phone-cli/lockdown/`. RemotePairing autenticado de iOS 27+ (`phone devices pair-remote <host[:port]>` y `--ios-host <host[:port]>` / `PHONE_CLI_IOS_HOST`) se conecta por Wi-Fi directo o Tailscale TCP sin `usbmuxd` ni Bonjour, guardando credenciales `0600` en `~/.phone-cli/ios-remote-pairings/` y sin autoemparejar nunca en comandos normales.
- **Concurrencia multiagente con Streamable HTTP MCP y arrendamientos de dispositivo de un solo controlador.** `phone mcp --http [127.0.0.1:8788]` sirve un servidor Streamable HTTP MCP solo en loopback (`POST`/`GET`/`DELETE /mcp`) con aislamiento por sesión `Mcp-Session-Id`, protección contra DNS rebinding y autenticación opcional `--bearer-token-env <ENV_VAR>`; `phone mcp add` (alias `phone add-mcp`, `--print-config`) imprime fragmentos de configuración sin red para Claude Code, Cursor, Codex y Pi. Los comandos de nivel superior `phone claim` / `phone release` (`v0.7.2`) y `phone lease acquire|renew|release|status` (`v0.7.0`) comparten el mismo almacén `~/.phone-cli/leases.json` (tokens de aislamiento monótonos, limpieza automática de arrendamientos expirados y de PIDs terminados), aplicado mediante `--lease <token>` y `--wait-secs <0..3600>` en CLI, daemon y MCP. Los avisos interactivos en stderr permanecen en silencio en tuberías no-TTY, CI, JSON y MCP.
- **Visión híbrida local opcional sin claves y superposiciones Set-of-Mark (`v0.7.0`).** `phone setup vision` (alias `phone vision <setup|status>`) descarga y verifica modelos ONNX de OCR y detección de UI estrictamente bajo licencia `Apache-2.0` / `MIT` por longitud exacta en bytes y `SHA-256` en `~/.cache/phone-cli/vision/` (`PHONE_CLI_VISION_DIR`). `phone snapshot` y `phone read` añaden `--read <tree|hybrid>` (combinando árboles de accesibilidad nativos con macOS Apple Vision, ONNX Runtime local opcional vía `ORT_DYLIB_PATH` / `PHONE_CLI_VISION_ONNX_BIN`, `tesseract` local y un detector integrado de cajas de UI por contraste en Rust puro) y `--som` / `--som-out <path>` para superposiciones PNG Set-of-Mark `e0..eN` en Rust puro (solo local; MCP devuelve un bloque `image` en línea cuando `som: true`).
- **Controlador fuera de proceso Linux `x86sim` para Apple Simulator (`v0.7.0`).** Detecta automáticamente simuladores `x86sim` instalados opcionalmente por el usuario para iOS, iPadOS, tvOS, watchOS y visionOS en Linux `x86_64` mediante `X86SIM_BIN` o `x86sim` en `PATH` (o `--x86sim-bin`, loopback `--x86sim-url` / `X86SIM_URL`, o `--x86sim-sock` / `X86SIM_SOCK`). Se invoca estrictamente fuera de proceso, sin código GPL enlazado ni empaquetado.
- **Control nativo de escritorio macOS de nivel 3 (`v0.7.0`).** Pasa `--platform macos` (alias `mac` y `desktop`, o `-d macos`) en macOS para inspeccionar y controlar aplicaciones de escritorio locales mediante las API de Apple `AXUIElement`, `CGEvent` y `/usr/sbin/screencapture` con las mismas referencias generacionales `{ ref, seq }`, superposiciones `--som` y atajos con modificadores (como `cmd+c`). Requiere permiso de Accesibilidad de macOS (y Grabación de pantalla para capturas o `--som`), es estrictamente local (incompatible con `--cloud` y banderas de transporte móvil), nunca interfiere con la autoselección implícita de teléfonos y requiere autenticación Bearer sobre Streamable HTTP MCP (`phone mcp --http --bearer-token-env <VAR>`).
- **Clasificación multidispositivo entre Apple Simulators, Android TV, Fire TV, Wear OS y `vphone` 3.x (`v0.7.0`).** Conserva `deviceTypeIdentifier` de `xcrun simctl` para que los Apple Simulators renombrados (iPhone, iPad, Apple TV, Apple Watch, Vision Pro) mantengan una clasificación precisa de `formFactor` y `deviceOs`, junto con Android TV, Fire TV, Wear OS, invitados locales `vphone-cli` 3.x y simuladores Linux `x86sim`.
- **Superposiciones de Live View, skills multiagente, Mac WDA y grabación.** Anillos de toque, estelas de deslizamiento, banner de acciones y botón Stop exclusivos del navegador en `phone live`; detección automática en 8 directorios raíz de agentes locales con `phone skill install`; configuración automática de Xcode WDA en macOS y reenvío `usbmuxd` en proceso con `phone wda`; `phone devices rename` y `phone devices wifi`; `phone snapshot --screenshot` y `phone read --screenshot`; `phone browser` (`phone cdp`) con `--cdp-compat` de WebKit Inspector en iOS 27+; `phone map`, `phone walk`, `phone record` y `phone watch`.

## Plataformas compatibles

`phone-cli` combina árbol de accesibilidad y entrada HID nativos para iOS 27+, control Android por `adb` en USB, Wi-Fi y emuladores, referencias generacionales `{ ref, seq }`, skills integradas para agentes y MCP, además de un indicador opcional `--cloud` en una sola CLI.

| Destino | Conexión y sistema operativo | Lectura de pantalla y entrada | Inspección de navegador | Cuenta y costo |
| --- | --- | --- | --- | --- |
| iPhone real (iOS 27+) | USB, Wi-Fi o Tailscale integrados directamente en el binario único `phone` (con habilitación automática de Wi-Fi por CLI en iPhones USB emparejados, RemotePairing autenticado mediante `phone devices pair-remote <host[:port]>` y `--ios-host <host[:port]>` sin `usbmuxd` ni Bonjour, y `usbmuxd` integrado en Linux si falta `/var/run/usbmuxd` o con `--embedded-usbmuxd`). Los binarios precompilados están disponibles para macOS (`arm64`, `x64`), Linux (`x64`) y Windows (`x64`); compila desde el código fuente con Rust en Linux (`arm64`). Sin Xcode, WebDriverAgent, firma de Apple Developer ni binario `phone-ios` aparte. | Lee el árbol de accesibilidad de iOS directamente con entrada táctil y de teclado HID nativa (más superposiciones locales opcionales `--read hybrid` y `--som`), sin capturar una ventana de Duplicación de iPhone en Mac. | WebKit Inspector de Safari y WebView con puente `--cdp-compat` opcional. | Gratis en local, sin cuenta, sin clave de API de modelos, sin telemetría. |
| iPhone real (anterior a iOS 27) y Xcode Simulator | En macOS con Xcode, `phone wda start` (o `phone wda start --simulator`) compila, inicia y reenvía automáticamente el ejecutor `apps/ios-wda` de Lusor en proceso (`usbmuxd`, sin `iproxy`) para iPhones anteriores a iOS 27 y simuladores iOS/iPhone iniciados. `phone devices` conserva `simctl` `deviceTypeIdentifier` para clasificar simuladores renombrados de iPhone, iPad, Apple TV, Apple Watch y Vision Pro. `--wda-url <url>` se conecta al ejecutor `apps/ios-wda` de Lusor (que expone `/state` y `/inputs/launch`, no Appium WebDriverAgent estándar) mediante un túnel aislado, `iproxy` USB o Simulator. | Lee el árbol de accesibilidad de iOS con referencias `{ ref, seq }`, toque, escritura, deslizamiento, desplazamiento, `snapshot --screenshot` combinado y `--read hybrid` / `--som` local opcional. | Usa iOS 27+ nativo o Android para inspección de navegador/CDP. | Gratis en local, sin cuenta, sin clave de API de modelos, sin telemetría. |
| Dispositivo Apple virtual local `vphone-cli` 3.x | En Macs con Apple Silicon con Full SIP activado y sin Xcode, `phone devices` descubre automáticamente las VM `vphone-cli` 3.x en ejecución desde `~/.vphone/machines/*/vphone.sock` (y sockets de Launchpad), o se conecta por `--vphone-sock <path>` o bucle local `--vphone-url http://127.0.0.1:<port>` (`VPHONE_API_TOKEN`). | Lee el árbol de accesibilidad nativo de iOS (`ui.tree`) con referencias generacionales `{ ref, seq }`, toque HID, escritura Unicode, teclas de hardware, apertura de URL por FrontBoard y capturas PNG. | Usa un iOS 27+ físico o Android para inspección de navegador/CDP. | Gratis en local, sin cuenta, sin clave API de modelos, sin telemetría. |
| Simulador Apple Linux `x86sim` (herramienta externa opcional) | En Linux `x86_64`, si instalas `x86sim` por separado, `phone devices` detecta automáticamente simuladores de iOS, iPadOS, tvOS, watchOS y visionOS mediante `X86SIM_BIN` o `x86sim` en `PATH` (o `--x86sim-bin`, loopback `--x86sim-url` o `--x86sim-sock`), omitiéndolo limpiamente cuando `x86sim` no está presente. Se invoca estrictamente fuera de proceso sin código GPL enlazado ni empaquetado. | Lee el árbol de accesibilidad del simulador con referencias generacionales `{ ref, seq }`, toque, escritura, deslizamiento, desplazamiento, teclas de mando de TV y corona de Watch, apertura de apps/URL y capturas PNG. | Usa iOS 27+ físico o Android para inspección de navegador/CDP. | Gratis en local, sin cuenta, sin clave de API de modelos, sin telemetría. |
| Android reales y emuladores (teléfonos, tablets, Android TV, Fire TV, Wear OS) | `adb` por USB, Depuración inalámbrica o `adb connect` por Wi-Fi, emuladores Android o Direct ADB sin servidor en Rust puro (`--direct-adb` sobre USB `nusb` + TLS 1.3 inalámbrico y `phone android pair` SPAKE2 sin daemon `adb` externo). Un Helper DEX residente opcional con licencia MIT acelera lecturas y acciones. Detección automática de `formFactor` y `deviceOs` (`android`, `android-tv`, `fire-tv`, `wear-os`) durante `phone devices` y `phone doctor`. | Lee el árbol de accesibilidad de UI de Android con referencias `{ ref, seq }` (más `--read hybrid` / `--som` local opcional), etiquetas de estado `[focused]` para navegación con cruceta, teclas de mando de TV y Wear OS, y escritura ASCII o Unicode. | CDP de Chrome y WebView, incluido `phone browser call`. | Gratis en local, sin cuenta, sin clave de API de modelos, sin telemetría. |
| Escritorio nativo de macOS (`--platform macos`, Nivel 3) | Selección explícita solo local en macOS mediante `--platform macos` (alias `mac`, `desktop`) o `-d macos` (no combinable con `--cloud` ni indicadores de transporte móvil; requiere autenticación Bearer sobre Streamable HTTP MCP). Requiere permiso de Accesibilidad de macOS (más Grabación de pantalla para capturas o `--som`). | Lee árboles de accesibilidad de apps de macOS mediante `AXUIElement` con referencias `{ ref, seq }`, controla clics, escritura, desplazamiento y atajos con modificadores mediante `CGEvent`, y toma capturas PNG de la pantalla principal y superposiciones `--som` con `/usr/sbin/screencapture`. | Apps de escritorio mediante el árbol de accesibilidad nativo (usa iOS 27+ o Android para navegador móvil/CDP). | Gratis en local, sin cuenta, sin clave de API de modelos, sin telemetría. |
| Opcional `--cloud` | Los mismos comandos planos de control contra iPhones y Android alojados en Lusor Cloud usando `LUSOR_API_KEY`. | Los mismos comandos de control, referencias `{ ref, seq }` y herramientas `phone mcp` para ejecuciones desatendidas, accesibles desde Linux o en paralelo con apps reales de App Store y Play Store. | `phone --cloud --device <id> browser ws` (o `cdp ws`) devuelve la URL WebSocket CDP de Cloud Android (`tabs`, `eval`, `url` y `call` son solo locales). | Cuenta y créditos opcionales de Lusor Cloud cuando pasas `--cloud`. |

El árbol de accesibilidad y la entrada HID nativos de iOS 27+ vienen integrados directamente en el único binario `phone`, sin Xcode, sin WebDriverAgent y sin binario `phone-ios` separado. `PHONE_IOS_DRIVER_BIN` se mantiene como anulación opcional, `--wda-url <url>` da soporte a ejecutores iOS más antiguos y simuladores de Xcode, y las VM locales `vphone-cli` 3.x se descubren automáticamente mediante `vphone.sock` (o se indican con `--vphone-sock` / bucle local `--vphone-url`). Carryseed es un sandbox local independiente en espacio de usuario de iOS para Mac con pantallas solo por OCR y sin apps cifradas de la App Store; `phone-cli` sigue siendo la CLI y MCP unificada para iPhones físicos, simuladores de Xcode, VM locales `vphone-cli` 3.x, Android y `--cloud` con árboles de accesibilidad nativos y referencias generacionales.

## Configuración de agente en 1 prompt

### Copiar prompt de configuración

Pega este prompt en Claude Code, Codex, Cursor, Gemini CLI, OpenClaw, Hermes o Pi (MIT, sin barrera de cuenta, sin clave de API de modelos):

```text
Install MIT phone-cli (`npm install -g phone-cli`, or run each command with `npx -y phone-cli`, zero account or LLM API key required), register the skill (`phone skill install`), run `phone doctor` and `phone devices`, and walk me through connecting my iPhone (iOS 27+ over USB, Wi-Fi, or Tailscale, or WDA/Simulator), Android (Wi-Fi, USB, or Emulator), or local vphone-cli 3.x device using https://github.com/lusor-ai/phone-cli/blob/main/skills/phone/onboarding.md and https://github.com/lusor-ai/phone-cli/blob/main/skills/phone/install.md. When multiple agents share a device, claim it first with `phone claim <device> --ttl 120 --holder <agent>` and release it afterward with `phone release <device> --token <token>`.
```

### Fragmento listo para usar en `AGENTS.md`

Añade este breve bloque al `AGENTS.md` (o `CLAUDE.md`) de tu proyecto para que Claude Code, Codex, Cursor y Pi usen `phone-cli` por defecto entre sesiones:

```markdown
## Mobile devices (phone-cli)

Use `phone` (`phone-cli`, MIT, zero account or model key) as the default tool for real iPhones (iOS 27+ USB, Wi-Fi, or Tailscale; older iOS and Xcode Simulators via `phone wda` or `--wda-url`), Android phones and emulators (Wi-Fi, USB, or Direct ADB), and local `vphone-cli` 3.x guests.

- Run `phone devices` to list ready targets (or `phone doctor` if none appear).
- When running parallel agents against a shared device, claim it first with `phone claim <device> --ttl 120 --holder <agent> --json`, pass `--lease <token>` on commands, and finish with `phone release <device> --token <token>`.
- Read screens with `phone snapshot -i` (or `phone read -i`), then act using generational refs (`phone tap eN --seq <n>`, `phone type "text" --ref eN --seq <n>`). Always take a fresh `phone snapshot -i` after a screen change or `stale_ref` error.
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

`phone mcp` inicia un servidor MCP JSON-RPC 2.0 por stdio de forma local, o contra teléfonos de Lusor Cloud al pasar `--cloud`. Para concurrencia multiagente, ejecuta `phone mcp --http [127.0.0.1:8788]` (con `--bearer-token-env <ENV_VAR>` opcional) para levantar un servidor Streamable HTTP MCP solo en loopback (`POST`/`GET`/`DELETE /mcp`) con aislamiento de sesión `Mcp-Session-Id` y protección contra DNS rebinding en `Host`/`Origin`/`Sec-Fetch-Site`. Ambos transportes exponen 16 nombres de herramientas MCP (15 herramientas listadas en `tools/list` más el alias retrocompatible `phone_cdp`):

- **Control principal y navegador (13 nombres de herramientas).** `phone_devices`, `phone_doctor`, `phone_snapshot`, `phone_read`, `phone_tap`, `phone_type`, `phone_swipe`, `phone_scroll`, `phone_press`, `phone_open`, `phone_screenshot` y `phone_browser` (manteniendo `phone_cdp` como alias). `phone_snapshot` y `phone_read` también aceptan `read: "tree" | "hybrid"` y `som: true` (solo local) para adjuntar un bloque de imagen PNG Set-of-Mark; las herramientas de dispositivo aceptan `lease` y `waitSecs` para bloqueo multiagente, e `ios_host` para RemotePairing de iOS 27+ emparejado por Wi-Fi o Tailscale.
- **Mapas de apps en línea de solo lectura (3 herramientas).** `phone_map_show`, `phone_map_route` y `phone_map_validate`. Por seguridad, estas tres herramientas MCP `phone_map_*` aceptan únicamente objetos JSON `map` en línea y rechazan argumentos `path` de archivos del host; usa la CLI local `phone map` para leer archivos en disco.

Imprime fragmentos de configuración sin red para cualquier cliente con `phone mcp add [all|claude|cursor|codex|pi] [--http [url]] [--bearer-token-env <ENV_VAR>]` (alias `phone add-mcp`), o instala en 1 clic o 1 línea:

- **Cursor:** [Instalar en Cursor](https://cursor.com/en/install-mcp?name=phone-cli&config=eyJjb21tYW5kIjoibnB4IiwiYXJncyI6WyIteSIsInBob25lLWNsaSIsIm1jcCJdfQ==)
- **VS Code:** [Instalar en VS Code](https://insiders.vscode.dev/redirect/mcp/install?name=phone-cli&config=%7B%22type%22%3A%22stdio%22%2C%22command%22%3A%22npx%22%2C%22args%22%3A%5B%22-y%22%2C%22phone-cli%22%2C%22mcp%22%5D%7D)
- **Pi:** ejecuta `pi install npm:pi-phone-cli` (extensión nativa de Pi sin dependencias con 21 herramientas planas `phone_*`, comando `/phone` y `SKILL.md` integrado)
- **Marketplace de Claude Code:** ejecuta `/plugin install phone-cli --marketplace lusor-ai/phone-cli`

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
| `--platform <ios\|android\|macos>` | Restringe la resolución de dispositivos a `ios` (también acepta `iphone`), `android` o `macos` (alias `mac`, `desktop` para control nativo solo local del escritorio macOS). |
| `--direct-adb` | Usa Direct ADB integrado sin servidor en Rust puro sobre USB (`nusb`) y ADB inalámbrico TLS 1.3 (`STLS`) sin daemon `adb` externo (también `PHONE_CLI_DIRECT_ADB=1`). |
| `--embedded-usbmuxd` | Usa el multiplexor USB `usbmuxd` integrado en un socket Unix exclusivo del propietario (también `PHONE_CLI_EMBEDDED_USBMUXD=1`; usado automáticamente en Linux si falta `/var/run/usbmuxd`, usa `0` para desactivarlo). |
| `--ios-host <ip-or-host[:port]>` | Apunta directamente a un dispositivo iOS 27+ emparejado por RemotePairing autenticado en Wi-Fi o Tailscale sin `usbmuxd` ni Bonjour (también `PHONE_CLI_IOS_HOST`, puerto por defecto `49152`). Empareja primero con `phone devices pair-remote`. |
| `--wda-url <url>` | Conecta con la URL del ejecutor `apps/ios-wda` de Lusor (que expone `/state` y `/inputs/launch`, no Appium WebDriverAgent estándar) mediante un túnel aislado, `iproxy` USB o iOS Simulator en lugar de iOS 27+ nativo. |
| `--vphone-sock <path>` | Conecta directamente a un socket Unix local de `vphone-cli` 3.x (`vphone.sock`; también configurable con `VPHONE_SOCK`). |
| `--vphone-url <url>` | Conecta a un punto de conexión HTTP RPC exclusivo de bucle local para `vphone-cli` 3.x (`http://127.0.0.1:<port>`, `VPHONE_API_TOKEN` opcional; también configurable con `VPHONE_API_URL`). Las URL que no sean de bucle local se rechazan. |
| `--x86sim-bin <path>` | Sobrescribe el binario opcional `x86sim` instalado por el usuario e invocado estrictamente fuera de proceso en Linux (también configurable mediante `X86SIM_BIN`; por defecto usa `x86sim` en `PATH`). |
| `--x86sim-url <url>` | Conecta con un endpoint de control HTTP `x86sim` solo en loopback (`http://127.0.0.1:<port>`, `X86SIM_TOKEN` opcional; también configurable mediante `X86SIM_URL`). Se rechazan URLs que no sean loopback. |
| `--x86sim-sock <path>` | Conecta con un socket de control Unix local de `x86sim` (también configurable mediante `X86SIM_SOCK`). |
| `--cloud` | Ejecuta el comando contra teléfonos de Lusor Cloud usando `LUSOR_API_KEY`. |
| `--daemon` | Enruta los comandos locales elegibles a través del daemon local persistente (también `PHONE_CLI_DAEMON=1`). |
| `--daemon-sock <path>` | Sobrescribe la ruta del socket Unix del daemon (o la ruta del descriptor TCP en Windows; también `PHONE_CLI_DAEMON_SOCK`). |
| `--humanize` | Usa movimiento táctil natural en `tap`, `type`, `swipe`, `scroll` y `swipe-catch` (deslizamientos curvos con aceleración suave, variación y pulsaciones contenidas dentro del elemento, y cadencia natural de escritura; también `PHONE_CLI_HUMANIZE=1`, desactivado por defecto). |
| `--session <name>`, `--id <name>` | Sobrescribe la sesión predeterminada por dispositivo almacenada en `~/.phone-cli/sessions/`. |
| `--lease <token>` | Pasa un token activo de arrendamiento de dispositivo devuelto por `phone claim` o `phone lease acquire` al operar sobre un dispositivo arrendado. |
| `--wait-secs <0..3600>` | Espera hasta `N` segundos a que un dispositivo arrendado quede libre en lugar de fallar de inmediato. |
| `--format <compact\|markdown\|json>` | Selecciona el formato de salida (`compact`, `markdown`, `md` o `json`; `phone map show` también admite `mermaid`). |
| `--json` | Emite salida JSON estricta en lugar de texto compacto. |

### Comandos

Los 28 comandos CLI planos:

| Comando | Uso | Descripción |
| --- | --- | --- |
| `devices` | `phone devices [rename <id-or-name> <alias> \| rename <id-or-name> --clear \| unname <id-or-name> \| wifi [id-or-name] \| pair-remote <host[:port]> [--pin <6-digits> \| --pin-env <ENV_VAR>] [--udid <id>] [--usb] \| unpair-remote <id-or-host>]` | Lista dispositivos Apple locales conectados (iPhones, iPads, simuladores con `simctl` `deviceTypeIdentifier` conservado, invitados virtuales `vphone-cli` 3.x de iOS/iPadOS/tvOS/watchOS/visionOS, endpoints guardados de RemotePairing iOS 27+ y simuladores Linux `x86sim` fuera de proceso), dispositivos Android (teléfonos, tablets, Android TV, Fire TV, Wear OS) o dispositivos del espacio de trabajo con `--cloud`, incluyendo metadatos `formFactor` y `deviceOs` en salida compacta, Markdown y JSON; guarda alias personalizados (`~/.phone-cli/devices.json`); habilita el acceso Wi-Fi lockdown del iPhone; o empareja y desempareja explícitamente hosts Wi-Fi o Tailscale de RemotePairing iOS 27+ (`~/.phone-cli/ios-remote-pairings/`). |
| `doctor` | `phone doctor [ios\|android\|macos\|cloud]` | Comprueba la salud de los controladores, la disponibilidad del transporte (incluidos Direct ADB, `usbmuxd` integrado, permisos de Accesibilidad y Grabación de pantalla en macOS, backends de visión local y sugerencias de `phone wda start` en macOS) y las credenciales para `ios`, `android`, `macos` o `cloud`. |
| `wda` | `phone wda setup [--simulator] [--team <id>] [--bundle-prefix <id>] [--wda-source <dir>] [--rebuild] [--timeout-s <n>]` / `phone wda start [--port <n>] [--simulator] [--team <id>] [--bundle-prefix <id>] [--wda-source <dir>] [--rebuild] [--foreground] [--timeout-s <n>]` / `phone wda stop [--port <n>] [--timeout-s <n>]` / `phone wda status [--port <n>]` | Gestor automático de configuración y ciclo de vida de Xcode WebDriverAgent en macOS para iPhones anteriores a iOS 27 (con reenvío `usbmuxd` en proceso) y simuladores iOS/iPhone iniciados. Solo local, solo CLI. |
| `snapshot` | `phone snapshot [-i] [--read tree\|hybrid] [--som] [--som-out <path>] [--screenshot [path]] [--base64]` (alias `phone tree`) | Lee el árbol de accesibilidad de UI activo y asigna `seq` junto con referencias de elementos `e0..eN`. Pasa `-i` solo para elementos interactivos, `--read hybrid` para fusionar detecciones de visión local sin claves, `--som` (o `--som-out <path>`) para generar una superposición PNG Set-of-Mark `e0..eN` (implica `--read hybrid` salvo que se indique `--read tree`; solo local) y `--screenshot` para capturar un PNG en la misma llamada. |
| `read` | `phone read [-i] [--read tree\|hybrid] [--som] [--som-out <path>] [--screenshot [path]] [--base64]` | Lee la pantalla activa como Markdown limpio por defecto (sobrescribible con `--format compact` o `--json`), con `--read hybrid`, superposición `--som` (solo local) y captura `--screenshot` opcionales. |
| `tap` | `phone tap <ref> [--seq <n>]` / `phone tap <x> <y>` / `phone tap --text\|--desc\|--res <val> [--index <n>]` | Toca una referencia de instantánea con protección opcional `seq`, coordenadas exactas o un selector en vivo con índice base 0. |
| `type` | `phone type [<text>] [--ref <eN> [--seq <n>] \| --text\|--desc\|--res <val> [--index <n>]] [--clear] [--submit]` | Introduce texto ASCII o Unicode en el campo enfocado o en un elemento específico, con protección opcional `seq`, `--index` de selector base 0, borrado y envío. Omite `<text>` o pasa `""` con `--clear` para vaciar el campo sin escribir nada. |
| `swipe` | `phone swipe <x1> <y1> <x2> <y2> [--ms <n>]` / `phone swipe <up\|down\|left\|right> [--ms <n>]` | Realiza un deslizamiento por coordenadas o direccional, con duración opcional en milisegundos (`--ms`, de `1` a `60000`, por defecto `300`) y `--humanize` opcional. |
| `swipe-catch` | `phone swipe-catch <up\|down\|left\|right\|x1 y1 x2 y2> [--ms <1..5000>] [--catch-after-ms <0..300>] [--catch-hold-ms <100..300>] [--catch-back-px <0..5000>]` | Realiza un deslizamiento rápido controlado seguido de una parada de retención para frenar la inercia del desplazamiento dentro de los límites de la pantalla (solo local; usa Helper DEX `swipe_catch` en dispositivo en Android, retención nativa antes de levantar o WDA catch en iOS y respaldo en el host en el resto; admite `--humanize`). |
| `scroll` | `phone scroll <up\|down\|left\|right> [--amount <0.05..0.95>]` | Desplaza en una dirección una fracción de pantalla (recomendado de `0.05` a `0.95`, aceptado `(0.0, 1.0]`, por defecto `0.6`, `--humanize` opcional). Cuando hay una instantánea en caché disponible, el gesto permanece dentro del mayor elemento desplazable visible si el inicio o el final predeterminados no lo alcanzarían. |
| `press` | `phone press <key>` | Envía una tecla principal (`home`, `back`, `enter`, `backspace`, `tab`, `escape`, `up`, `down`, `left`, `right`, `recent`, `search`, `volume-up`, `volume-down`, `power`), una tecla de cruceta o mando multimedia de TV (`dpad_up`, `dpad_down`, `dpad_left`, `dpad_right`, `dpad_center`/`select`/`ok`, `menu`, `play_pause`, `media_play`, `media_pause`, `media_next`, `media_prev`, `rewind`, `fast_forward`, `channel_up`, `channel_down`, `mute`, `captions`, `guide`, `info`) o una tecla de Wear OS / reloj (`stem_primary`/`crown`/`watch_button`, `stem_1`, `stem_2`, `stem_3`, `sleep`, `wakeup`). |
| `open` | `phone open <app-or-url>` | Abre una aplicación por Bundle ID, nombre de paquete, alias de app o URL. |
| `no-thanks` | `phone no-thanks [--direct]` | Desinstala Claude (`com.anthropic.claude`) del iPhone o teléfono Android conectado mediante Ajustes o pulsación prolongada en la pantalla de inicio (pasa `--direct` para confirmar la desinstalación directa) y verifica la eliminación. |
| `screenshot` | `phone screenshot [path] [--base64]` | Guarda una captura de pantalla PNG en la ruta indicada o en una ruta predeterminada, o imprime los datos PNG codificados en base64 con `--base64`. |
| `browser` (`cdp`) | `phone browser <tabs\|ws\|url [new-url]\|eval <js>\|call <method> [params-json]> [--port <n>] [--tab <id-or-index>] [--protocol <webkit\|cdp>] [--cdp-compat]` | Inspecciona pestañas del navegador, imprime o sirve puntos de conexión WebSocket, evalúa JavaScript, lee o navega URLs o envía llamadas JSON-RPC sin procesar en Android Chrome/WebViews y el puente WebKit Inspector de iOS 27+. `--protocol <webkit\|cdp>` y `--cdp-compat` solo se aplican a `phone browser ws` (no se puede combinar `--protocol webkit` con `--cdp-compat`). En modo `--cloud`, solo se admite `ws` con `--device <id>` (URL WebSocket CDP de Cloud Android). |
| `map` | `phone map <show\|route\|validate\|sanitize\|record> ...` | Renderiza (`--format compact\|markdown\|json\|mermaid`), enruta (`--to`, `--app`, `--from-title`, `--max-depth`), valida (`--strict`), limpia PII y aristas de puntos sin procesar (`--out`, `--in-place`, `--drop-points`) o graba (`--out`, `--steps`, `--interval-ms`, `--sanitize`, solo local) archivos canónicos `app-map.json`. |
| `walk` | `phone walk [--app <app>] [--max-steps <n>] [--max-depth <n>] [--out <path>] [--checkpoint <path>] [--resume <path>] [--sanitize] [--dry-run]` | Explora una app local mediante búsqueda en anchura (BFS) sin claves API de LLM, con lista de denegación de seguridad y puntos de control atómicos (`0600`). Solo local. |
| `live` | `phone live [--port <0..65535>] [--interval-ms <100..10000>] [--read-only] [--open]` | Sirve una vista Live View local en el navegador sobre `127.0.0.1` con superposiciones interactivas de elementos, anillos animados de toque exclusivos del navegador, estelas direccionales de deslizamiento y banner superior de acciones tanto para el navegador como para CLI/MCP local (las capturas quedan limpias), botón Stop de un clic, controles protegidos contra CSRF y comandos `phone` copiables. Solo local. |
| `record` | `phone record [--out <dir>] [--max-steps <1..500>] [--interval-ms <200..10000>] [--duration-s <1..600>] [--video] [--audio [--audio-device <name>]] [--sanitize] [--script]` | Graba pasos de UI con marca de tiempo (`steps.json` `0600`) y fotogramas clave PNG en un directorio privado `0700`, con `recording.mp4`, `audio.wav`, censura de PII y `replay.sh` `0700` opcionales. Solo local (rechaza `--cloud`). Si un proceso de grabación se termina a la fuerza a mitad de ejecución, usa un directorio `--out` nuevo o elimina `.phone-record.lock` solo tras confirmar que no hay ninguna grabadora ejecutándose. |
| `watch` | `phone watch <recording-dir-or-video> [--ocr auto\|tesseract\|byok\|none] [--transcribe auto\|whisper\|none] [--byok-url <url>] [--byok-model <name>] [--max-frames <1..500>] [--fps <0.1..10.0>] [--loop-threshold <2..20>] [--out <path>] [--format compact\|markdown\|json]` | Analiza sin conexión un directorio de `phone record` o un archivo de vídeo independiente en Rust puro para detectar cambios de escena y bloqueos o bucles cíclicos de periodo 2 a 4, además de OCR local opcional con `tesseract`, transcripción de audio local con Whisper (`PHONE_CLI_WHISPER_MODEL`) u OCR de visión BYOK opcional (`--byok-url` con `https://` o `http://` de bucle local junto con `--byok-model` y `PHONE_CLI_API_KEY` o `OPENAI_API_KEY`; sin llamadas de red en caso contrario). Solo local, solo CLI (rechaza `--cloud`). |
| `setup vision` (`vision`) | `phone setup vision [--model default\|ppocr-en\|ui-det\|all\|<id>] [--dir <path>] [--status] [--dry-run]` / `phone vision status [--dir <path>]` | Descarga y verifica mediante `SHA-256` modelos locales ONNX de OCR y detección de UI opcionales con licencia `Apache-2.0` / `MIT` en `~/.cache/phone-cli/vision/` (`PHONE_CLI_VISION_DIR`), o inspecciona la disponibilidad de los backends de visión local (`apple-vision`, `onnx-runtime`, `tesseract`, `contrast-ui-box`). |
| `android pair` | `phone android pair <host:port> (<code> \| --code-env <ENV_VAR>)` | Empareja la depuración inalámbrica de Android por TLS 1.3 + Ed25519 SPAKE2 directamente en Rust puro sin binario `adb` externo (también lee `PHONE_CLI_PAIRING_CODE`). |
| `skill` | `phone skill [show\|install] [--agent claude\|codex\|cursor\|gemini\|openclaw\|hermes\|pi] [--scope user\|project] [--target\|--dir <dir>]` | Muestra o instala los 4 archivos de skill integrados de `phone-cli` (`SKILL.md`, `onboarding.md`, `install.md`, `setup-prompt.md`). Si se omiten `--agent` y `--target`/`--dir`, detecta automáticamente los directorios de agentes locales instalados (recurriendo a `.agents/skills/phone/SKILL.md` si no existe ninguno) e informa todas las rutas instaladas. |
| `claim` | `phone claim [device] [--ttl-secs <1..86400> \| --ttl <1..86400>] [--holder <label>] [--pid <pid>] [--wait-secs <0..3600>] [--force]` | Reclama un arrendamiento local exclusivo de un solo controlador sobre el dispositivo indicado o el único listo (respaldado por `~/.phone-cli/leases.json`). Falla con `device_leased` indicando el titular actual, PID y TTL restante si otro agente posee el dispositivo, salvo que se pase `--force`. |
| `release` | `phone release [device] [--token <token> \| --lease <token>] [--force]` | Libera un arrendamiento local activo mediante `--token` o el global `--lease`, o fuerza su eliminación con un `<device>` explícito y `--force`. |
| `lease` | `phone lease <acquire\|renew\|release\|status> [device] [--ttl-secs <1..86400>] [--holder <label>] [--pid <pid>] [--token <token>] [--force]` | Adquiere, renueva, libera o inspecciona arrendamientos TTL exclusivos por dispositivo (`~/.phone-cli/leases.json`) con tokens de aislamiento monótonos y limpieza de PIDs terminados para coordinación multiagente. |
| `daemon` | `phone daemon <start [--idle-secs <0..86400>] [--foreground] \| stop \| status>` | Inicia, detiene o inspecciona el daemon local persistente sobre un socket Unix exclusivo del propietario (TCP en loopback con token Bearer en Windows) para llamadas CLI repetidas rápidas y canales activos de Android Helper DEX. |
| `mcp` | `phone mcp [--http [<addr> \| --bind <addr> \| --port <n>]] [--bearer-token-env <ENV_VAR>]` / `phone mcp add [all\|claude\|cursor\|codex\|pi] [--http [url]] [--bearer-token-env <ENV_VAR>]` | Inicia el servidor MCP JSON-RPC 2.0 por stdio o Streamable HTTP en loopback de forma local o con `--cloud` (16 nombres de herramientas: 15 listadas en `tools/list` más el alias `phone_cdp`; bajo `--http`, pasa como máximo uno de `<addr>`, `--bind <addr>` o `--port <n>`; el control de escritorio macOS por HTTP requiere `--bearer-token-env`), o imprime configuraciones de cliente sin red (`phone add-mcp` / `--print-config`). |

## ¿Necesitas teléfonos desatendidos o en paralelo?

El modo local se ejecuta en tu propio iPhone, dispositivo Android o emulador sin cuenta y sin clave de modelo. Cuando necesites ejecuciones desatendidas, restablecimientos limpios o teléfonos en paralelo, crea `LUSOR_API_KEY` en [app.lusor.ai](https://app.lusor.ai) y pasa `--cloud` para ejecutar los comandos de control y `phone mcp` contra iPhones y Android de Lusor Cloud. En modo `--cloud`, la inspección de navegador admite `phone --cloud --device <id> browser ws` (o `cdp ws`) para Cloud Android, mientras que `tabs`, `eval`, `url` y `call` son solo locales; `map record`, `walk`, `live`, `record` y `watch` también son solo locales (usa la vista alojada Cloud Live View en el panel de Lusor para Cloud Phones). El código fuente está en [github.com/lusor-ai/phone-cli](https://github.com/lusor-ai/phone-cli), la documentación de `phone-cli` en [docs.phone-cli.dev](https://docs.phone-cli.dev) y la documentación de Lusor Cloud en [docs.lusor.ai](https://docs.lusor.ai).

## Bueno saber

- **Binarios precompilados frente a compilación desde el código fuente.** Los archivos precompilados están disponibles para macOS (`arm64`, `x64`), Linux (`x64`) y Windows (`x64`). En Linux (`arm64`), compila desde el código fuente con Rust (`git clone https://github.com/lusor-ai/phone-cli && cd phone-cli/crates && cargo build --release -p phone-cli`).
- **iOS 27+ frente a versiones anteriores de iOS y simuladores.** Los iPhones reales con iOS 27+ funcionan por USB, Wi-Fi o Tailscale sin Xcode y sin WebDriverAgent. Los iPhones anteriores a iOS 27 (como iOS 26) y los simuladores iOS/iPhone iniciados usan `phone wda` en macOS con Xcode, o `--wda-url <url>` contra el ejecutor `apps/ios-wda` de Lusor (que expone `/state` y `/inputs/launch`, no Appium WebDriverAgent estándar). `phone devices` también detecta y clasifica simuladores iniciados de iPad, Apple TV, Apple Watch y Vision Pro en macOS.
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
- [Appium WebDriverAgent](https://github.com/appium/WebDriverAgent) (BSD-3-Clause). Base upstream del ejecutor [`apps/ios-wda`](https://github.com/lusor-ai/lusor/tree/main/apps/ios-wda) de Lusor usado por `phone wda` y `--wda-url` en versiones anteriores de iOS y en iOS Simulators.
- [Appium WebDriverAgent](https://github.com/appium/WebDriverAgent) (BSD-3-Clause). Alternativa opcional `--wda-url` para versiones anteriores de iOS y simuladores de iOS.
- [Model Context Protocol (MCP)](https://modelcontextprotocol.io). Servidor stdio JSON-RPC 2.0 expuesto por `phone mcp`.

**Por qué existe.** Los agentes de programación ya manejan bien terminales y navegadores, mientras que los teléfonos reales siguen frenados por firmas de Xcode, bucles frágiles de OCR y scripts desechables. `phone-cli` coloca iPhones reales, dispositivos Android, simuladores y teléfonos en la nube opcionales detrás de un único binario rápido, un único modelo de referencias del árbol de accesibilidad y un único servidor MCP stdio.

## Patrocinadores

`phone-cli` está patrocinado por:

- [Lusor](https://lusor.ai): Cloud iPhones y Cloud Androids gestionados, proxies, repeticiones en vivo y escala alojada para agentes móviles de IA.
- [BrowseApps](https://browseapps.sh): Directorio abierto de skills verificados de apps móviles y mapas interactivos de apps.
- [Illusory](https://illusory.io): Proxies móviles y residenciales bare-metal para operaciones basadas en datos.
- [ReqRouter](https://reqrouter.com): OpenRouter para proxies, con proxies residenciales y móviles para desarrolladores.

¿Tienes un iPhone libre, un Android sin usar o un rack móvil? Solicita alojar dispositivos reales para agentes de IA en [Lusor Earn](https://lusor.ai/earn).
