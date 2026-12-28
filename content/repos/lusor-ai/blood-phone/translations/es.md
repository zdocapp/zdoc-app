# blood-phone

<p align="center">
  <a href="https://github.com/lusor-ai/blood-phone/actions/workflows/ci.yml"><img src="https://github.com/lusor-ai/blood-phone/actions/workflows/ci.yml/badge.svg" alt="CI"></a>
  <a href="https://www.npmjs.com/package/blood-phone"><img src="https://badgen.net/npm/v/blood-phone" alt="versión de npm"></a>
  <a href="LICENSE"><img src="https://badgen.net/badge/license/MIT/blue" alt="Licencia: MIT"></a>
  <a href="https://blood-lang.org"><img src="https://badgen.net/badge/written%20in/Blood/B91C1C" alt="Escrito en Blood"></a>
</p>

<p align="center">
  <a href="https://x.com/lusor_ai"><img src="https://shieldcn.dev/badge/Follow_on_X-000000.svg?size=sm&logoColor=fff&logo=x" alt="Seguir en X"></a>
  <a href="https://discord.gg/9tET4gQPV4"><img src="https://shieldcn.dev/badge/Join_the_Discord-5865F2.svg?size=sm&logoColor=fff&logo=discord" alt="Unirse a Discord"></a>
  <a href="https://lusor.ai"><img src="https://shieldcn.dev/badge/Visit_lusor.ai-111111.svg?size=sm&logoColor=fff" alt="Visitar lusor.ai"></a>
</p>

<p align="center">
  <a href="#quick-start">Inicio rápido</a> ·
  <a href="#compared-with-appium-410">Comparación con Appium</a> ·
  <a href="#cli-commands">Comandos</a> ·
  <a href="#mcp-server">MCP (1 clic)</a> ·
  <a href="#benchmarks">Benchmarks</a>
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

![blood-phone: controla teléfonos iPhone y Android desde tu terminal](.github/assets/blood-phone-hero.jpg)

La primera herramienta de control móvil construida en Blood. Un único binario de 1.53 MiB escrito íntegramente en Blood para controlar dispositivos Android e iPhone desde la terminal o MCP, sin necesidad de Xcode en iOS 27+.

`blood-phone` no tiene paquetes Blood de terceros, ni `std.Unsafe`, ni C FFI, ni TLS o criptografía de Blood. Se compila con Blood `0.0.22` en un único ejecutable nativo con un arranque en frío mediano de 1.17 ms, referencias generacionales de instantáneas `{ ref, seq }`, salida de pantalla en Markdown y un servidor MCP stdio JSON-RPC 2.0 integrado.

- **Tamaño del binario.** 1.53 MiB sin símbolos (`1,605,008` bytes, Linux x86_64)
- **Arranque en frío.** 1.17 ms de mediana (`--version`, 25 ejecuciones)
- **Dependencias.** 0 paquetes externos de Blood, 0 `std.Unsafe`, 0 C FFI, 0 Blood TLS
- **Protocolos.** `adb` local para Android con argv fijo, asistente complementario `phone` sin Xcode para iOS 27+ (USB, Wi-Fi, Tailscale), WebDriverAgent HTTP en loopback para iPhone (`--wda-url`) y MCP stdio JSON-RPC 2.0 (11 herramientas)

### Comparación con Appium 4.1.0

| Métrica | Appium 4.1.0 (`xcuitest` + `uiautomator2`) | `blood-phone` 0.2.0 | Diferencia |
| --- | ---: | ---: | ---: |
| Espacio de instalación | 142 MiB (15,419 archivos) | 1.53 MiB (1 binario) | 93x más pequeño |
| Arranque en frío `--version` (mediana de 25) | 621 ms | 1.17 ms | Más de 500x más rápido |
| Paquetes externos | 205 paquetes | 0 paquetes | Cero dependencias |

Medido en Linux x86_64 (AMD EPYC 7F72, Node 22.23.4) con `npm i --omit=dev --ignore-scripts appium appium-xcuitest-driver appium-uiautomator2-driver`. Appium es un servidor WebDriver completo que admite numerosos controladores; `blood-phone` usa `adb` para Android, el asistente complementario `phone` para iOS 27+ sin Xcode y WebDriverAgent en loopback para versiones anteriores a iOS 27 o simuladores. Las cifras de arranque miden el inicio en frío del proceso `--version`, no la latencia de toque.

> Blood `0.0.22` es un lenguaje y compilador en fase pre-alfa. Para CDP de navegador, Live View local, grabación, mapas de aplicaciones o teléfonos en la nube opcionales, usa el binario en Rust [phone-cli](https://github.com/lusor-ai/phone-cli) o [lusor.ai](https://lusor.ai).

## Inicio rápido

Instala el binario precompilado con `curl` (también descarga el asistente complementario `phone` verificado con SHA-256 en `~/.blood-phone/bin/phone` cuando `phone` no está en `PATH`; define `BLOOD_PHONE_NO_IOS_HELPER=1` para omitirlo):

```sh
curl -fsSL https://raw.githubusercontent.com/lusor-ai/blood-phone/main/install.sh | sh
```

O ejecútalo mediante `npx` (descarga y verifica mediante SHA-256 el binario de la plataforma y el asistente complementario para iOS 27+ en la primera ejecución con un dispositivo):

```sh
npx -y blood-phone devices
npx -y blood-phone doctor
npx -y blood-phone read -i
```

O instala el paquete independiente de Pi ([`pi-blood-phone`](https://www.npmjs.com/package/pi-blood-phone)) para disponer de 11 herramientas `blood_phone_*` y `/blood-phone` dentro de Pi:

```sh
pi install npm:pi-blood-phone
```

Verifica tu entorno y lee la pantalla de tu teléfono:

```bash
blood-phone doctor
blood-phone devices
blood-phone snapshot -i
blood-phone read -i
```

## Compilar desde el código fuente

Requiere la cadena de herramientas de Blood `0.0.22` (`blood` en `PATH`).

```bash
blood --all-errors check
blood lint
blood test
blood build --release -o ./blood-phone
```

## Comandos de CLI

![Salida de terminal de blood-phone para el control de Android e iPhone](.github/assets/blood-phone-demo.png)

Cada comando imprime texto compacto de forma predeterminada, o Markdown en `read`. Pasa `--format compact`, `--format markdown` (alias `md`) o `--format json` (o `--json`) en cualquier posición de la lista de argumentos.

```bash
# Inspect attached phones and local drivers
blood-phone --version
blood-phone devices --json
blood-phone doctor

# Read the screen with generational seq and e0..eN refs
blood-phone snapshot -i
blood-phone snapshot --format md
blood-phone read -i

# Tap by snapshot ref, coordinates, or 0-based live selector
blood-phone tap e4 --seq 1
blood-phone tap 540 659
blood-phone tap --text "Network & internet" --index 0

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

### Salida en Markdown

`blood-phone read` y `blood-phone snapshot --format markdown` imprimen Markdown limpio que conserva las referencias `eN` entre turnos:

```markdown
# com.android.settings

> seq: 1 | screen: 1080x2400

- [e0] text "Settings"
- **[e1]** button "Network & internet"
```

Los controles interactivos usan etiquetas de referencia en negrita (`**[e1]**`). Los nodos no interactivos usan etiquetas de referencia simples (`[e0]`).

### Opciones globales

| Opción | Descripción |
| --- | --- |
| `-d`, `--device <id-or-name>` | Selecciona un número de serie de Android, un UDID o nombre de dispositivo iOS 27+, o una URL WDA en loopback cuando hay varios dispositivos conectados. |
| `--wda-url <url>` | Apunta a una URL `http://` en loopback de WebDriverAgent para iPhone (`127.0.0.1`, `localhost` o `[::1]`). |
| `--session`, `--id <name>` | Identificador de sesión para la persistencia de instantáneas entre turnos (se asigna automáticamente por dispositivo). |
| `--format <fmt>` | Formato de salida: `compact`, `markdown` (alias `md`) o `json`. |
| `--json` | Emite JSON estricto en stdout para cada comando y error. |
| `-V`, `--version` | Muestra la versión. |
| `-h`, `--help` | Muestra la ayuda general o de cada comando. |

### Referencia de comandos

| Comando | Resumen |
| --- | --- |
| `devices` | Lista dispositivos locales Android (`adb`), iOS 27+ sin Xcode (asistente nativo) e iPhone en loopback (WDA). |
| `doctor` | Comprueba el entorno de ejecución de Blood, Android `adb`, el asistente de iOS 27+ sin Xcode y la disponibilidad de WDA en loopback para iPhone. |
| `snapshot` (`tree`) | Lee el árbol de interfaz de usuario con `seq` monotónico y referencias `e0..eN`. Pasa `-i` para incluir solo elementos interactivos. |
| `read` | Lee el árbol de interfaz de usuario como Markdown con `seq` y referencias `e0..eN`. Pasa `-i` para incluir solo elementos interactivos. |
| `tap` | Toca mediante referencia de instantánea (`e0 --seq 1`), coordenadas (`x y`) o selector en vivo con índice desde 0 (`--text`, `--desc`, `--res`, `--index`). |
| `type` | Escribe texto ASCII o Unicode en el campo enfocado o en un elemento objetivo (`--ref`, `--seq`, `--clear`, `--submit`). |
| `swipe` | Desliza en una dirección cardinal (`up`, `down`, `left`, `right`) o por coordenadas (`x1 y1 x2 y2`) con `--ms`. |
| `scroll` | Desplaza el contenido en una dirección con `--amount` en `[0.05, 0.95]`. |
| `press` | Pulsa `home`, `back`, `enter`, `backspace`, `tab`, `escape`, `up`, `down`, `left`, `right`, `recent`, `search`, `volume-up`, `volume-down` o `power`. |
| `open` | Abre un alias de aplicación, un paquete de Android o bundle ID de iOS, o una URL validada. |
| `screenshot` | Guarda una captura PNG en disco o emite base64 RFC 4648 (`--base64`). |
| `mcp` | Ejecuta el servidor MCP stdio JSON-RPC 2.0 delimitado por saltos de línea. |
| `format` | Analiza y formatea sin conexión un archivo XML de `uiautomator dump` de Android. |

## Servidor MCP

`blood-phone mcp` ejecuta un servidor MCP stdio JSON-RPC 2.0 puro en Blood (`protocolVersion` `2025-03-26`). Lee solicitudes delimitadas por saltos de línea con `std.io.StdinLineReader`, escribe una línea de respuesta por solicitud con `std.io.StdoutWriter` y vacía el búfer tras cada mensaje sin escribir registros de depuración en stdout.

Instálalo con un solo comando para Claude Code o Codex:

```sh
claude mcp add blood-phone -- npx -y blood-phone mcp
codex mcp add blood-phone -- npx -y blood-phone mcp
```

O instálalo en un clic en [Cursor](https://cursor.com/en/install-mcp?name=blood-phone&config=eyJjb21tYW5kIjoibnB4IiwiYXJncyI6WyIteSIsImJsb29kLXBob25lIiwibWNwIl19) o [VS Code](https://insiders.vscode.dev/redirect/mcp/install?name=blood-phone&config=%7B%22type%22%3A%22stdio%22%2C%22command%22%3A%22npx%22%2C%22args%22%3A%5B%22-y%22%2C%22blood-phone%22%2C%22mcp%22%5D%7D). En Claude Code también puedes ejecutar `/plugin install blood-phone --marketplace lusor-ai/blood-phone`.

O agrégalo manualmente a cualquier host MCP stdio:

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

Si instalaste el binario nativo con `install.sh`, establece `"command": "blood-phone"` y `"args": ["mcp"]` para eliminar por completo la sobrecarga de arranque de Node.

### Herramientas MCP expuestas

| Herramienta | Parámetros | Descripción |
| --- | --- | --- |
| `phone_devices` | `wdaUrl?` | Lista dispositivos Android locales e iPhone en loopback. |
| `phone_doctor` | `wdaUrl?` | Comprueba la disponibilidad de los controladores locales. |
| `phone_snapshot` | `interactive?`, `format?` (`compact`, `markdown`, `json`), `device?`, `wdaUrl?`, `session?` | Captura una instantánea generacional de la interfaz de usuario. |
| `phone_read` | `interactive?`, `device?`, `wdaUrl?`, `session?` | Captura la pantalla como Markdown limpio. |
| `phone_tap` | `ref?`, `seq?`, `x?`, `y?`, `text?`, `desc?`, `res?`, `index?`, `device?`, `wdaUrl?`, `session?` | Toca por referencia, coordenadas o selector en vivo con índice desde 0. |
| `phone_type` | `text`, `ref?`, `seq?`, `targetText?`, `desc?`, `res?`, `index?`, `clear?`, `submit?`, `device?`, `wdaUrl?`, `session?` | Escribe en el campo enfocado o en un elemento objetivo. |
| `phone_swipe` | `direction?`, `x1?`, `y1?`, `x2?`, `y2?`, `ms?`, `device?`, `wdaUrl?`, `session?` | Desliza por dirección o coordenadas. |
| `phone_scroll` | `direction`, `amount?`, `device?`, `wdaUrl?`, `session?` | Desplaza la pantalla actual. |
| `phone_press` | `key`, `device?`, `wdaUrl?`, `session?` | Pulsa una tecla física o de teclado. |
| `phone_open` | `target`, `device?`, `wdaUrl?`, `session?` | Abre un alias de aplicación, paquete o bundle ID, o URL. |
| `phone_screenshot` | `device?`, `wdaUrl?`, `session?` | Captura una imagen PNG y la devuelve como un bloque MCP `image` en línea (no escribe archivos en el host). |

Ante un `stale_ref`, `tools/call` devuelve `isError: true` tanto con el texto legible de la pantalla actualizada en `content` como con el objeto completo de la nueva instantánea (`expectedSeq`, `currentSeq`, `screen`) en `structuredContent`, para que el cliente pueda elegir la nueva referencia y reintentar en un solo turno.

## Arquitectura y límites de seguridad

- **Android (`src/adb.blood`).** Usa invocaciones `adb` de argv fijo mediante `std.sys.Process`. Funciona con teléfonos Android por Wi-Fi (`adb connect` y depuración inalámbrica), USB `adb` y emuladores de Android. Valida esquemas RFC 3986 y entrecomilla con comillas simples POSIX los argumentos de URL pasados a `adb shell am start`.
- **iPhone iOS 27+ sin Xcode (`src/ios_native.blood`).** Usa invocaciones `std.sys.Process` de argv fijo con un tiempo de espera de 30 s y sin interpolación de shell contra el binario complementario `phone` de [phone-cli](https://github.com/lusor-ai/phone-cli). La detección comprueba `BLOOD_PHONE_IOS_HELPER` (falla explícitamente si apunta a una ruta inexistente o no ejecutable), `BLOOD_PHONE_HELPER_DIR/phone`, `~/.blood-phone/bin/phone`, `phone` en `PATH` y `phone-cli` en `PATH`. Funciona por USB, Wi-Fi y Tailscale sin Xcode y sin WebDriverAgent, manteniendo el almacén de referencias `~/.blood-phone/sessions/`, el manejo de `stale_ref`, la salida Markdown y el servidor MCP stdio de 11 herramientas propios de `blood-phone`. Define `BLOOD_PHONE_NO_IOS_HELPER=1` para desactivar la descarga automática del asistente en `install.sh` y `npx blood-phone`.
- **iPhone anteriores a iOS 27 y simuladores (`src/wda.blood`).** Habla HTTP/1.1 plano sobre TCP en loopback (`http://127.0.0.1:8100`, `http://localhost:8100` o `http://[::1]:8100`) mediante `std.sys.Net` y `std.sys.Poll`. Funciona con WebDriverAgent a través de un túnel local aislado (`--wda-url`), `iproxy` por USB o simuladores de iOS. Rechaza `https://`, credenciales incrustadas, cadenas de consulta y hosts que no sean loopback.
- **Efectos tipados (`src/interact.blood`, `src/mcp.blood`).** Modela la E/S de dispositivos como un efecto `service DeviceTransport` de Blood y el despacho MCP como `service McpExecutor`, de modo que todas las pruebas de interacción, continuidad ante `stale_ref` y despacho JSON-RPC se ejecutan sobre capas simuladas tipadas sin E/S en el host.
- **Estado de sesión aislado (`src/session.blood`).** Persiste instantáneas entre turnos de forma atómica bajo `~/.blood-phone/sessions/` (o `BLOOD_PHONE_SESSION_DIR` / `PHONE_CLI_SESSION_DIR`) con comprobaciones de permisos de directorio `0700`, permisos de archivo `0600`, bloqueos consultivos exclusivos no bloqueantes, rechazo de enlaces simbólicos mediante `lstat` y comprobaciones fail-closed ante discrepancias de dispositivo.
- **Invariantes de seguridad de Blood.** Cero `std.Unsafe`, cero C FFI, cero paquetes de terceros y cero código Blood de TLS o criptografía.

## Benchmarks

Medido en Linux x86_64 (AMD EPYC 7F72, Blood `0.0.22`, `rustc 1.94.1`, `bun 1.4.4`, `node v22.23.4`). La metodología completa, las comprobaciones de paridad SHA-256 y las notas técnicas se encuentran en [BENCHMARKS.md](BENCHMARKS.md).

| Métrica | TypeScript (Bun / Node) | Rust (`phone` / `lusor-format`) | Blood (`blood-phone`) |
| --- | ---: | ---: | ---: |
| Tamaño del binario release sin símbolos | 102.34 MiB (runtime Bun) | 6.60 MiB `phone` / 0.53 MiB bench | 1.45 MiB |
| Arranque en frío `--version` (mediana / p95 de 25 ejecuciones) | 13.24 / 15.02 ms (Bun), 45.48 / 53.42 ms (wrapper Node) | 1.76 / 2.68 ms (`phone`), 1.32 / 2.09 ms (bench) | 1.17 / 1.68 ms |
| Formateo CLI de una ejecución (`medium_feed.xml`, mediana / p95) | 30.61 / 35.55 ms | 1.48 / 2.20 ms | 1.92 / 2.58 ms |
| En proceso `large_catalog.xml` default (mediana / p95) | 5,957.5 / 8,583.8 us | 763.5 / 947.9 us | 1,547.9 / 2,091.1 us |
| En proceso `large_catalog.xml` compact (mediana / p95) | 3,494.2 / 4,820.5 us | 496.2 / 561.0 us | 990.3 / 1,350.7 us |
| Paridad byte a byte en 3 fixtures XML y 269 casos de referencia | Línea base | Coincidencia exacta | Coincidencia exacta |

## Información importante

- **Blood `0.0.22` está en fase pre-alfa.** El compilador y la biblioteca estándar son jóvenes, así que trata `blood-phone` como un CLI local rápido e implementación de referencia, más que como un entorno de ejecución endurecido para producción.
- **Los binarios precompilados se distribuyen para macOS Apple Silicon (`arm64`) y Linux (`x86_64`).** Otras arquitecturas requieren compilar desde el código fuente con la cadena de herramientas de Blood `0.0.22`.
- **Sin TLS ni modo nube dentro del binario de Blood.** Android funciona mediante `adb` local (Wi-Fi, USB o emulador), iPhone con iOS 27+ funciona sin Xcode mediante el asistente complementario `phone` (USB, Wi-Fi o Tailscale), y las versiones anteriores a iOS 27 o simuladores usan WebDriverAgent en loopback (`--wda-url`). Para CDP de navegador, Live View, grabación, mapas de aplicaciones o teléfonos `--cloud`, usa [phone-cli](https://github.com/lusor-ai/phone-cli).

## ¿Necesitas CDP de navegador, Live View o teléfonos en la nube gestionados?

`blood-phone` cubre el control local determinista de Android (`adb`), iOS 27+ sin Xcode (mediante el asistente complementario `phone`) e iPhone en loopback (WebDriverAgent) con cero Blood TLS y cero paquetes Blood de terceros.

- **CDP de navegador, Live View, grabación y mapas de aplicaciones.** Usa [phone-cli](https://github.com/lusor-ai/phone-cli) (`npx phone-cli`). Su binario en Rust añade CDP para Safari y Chrome, Live View local en navegador, flujos de grabación y observación, mapas de aplicaciones y configuración de Xcode con `phone wda`.
- **Teléfonos en la nube desatendidos o en paralelo.** Usa [Lusor](https://lusor.ai) para iPhones y Androids gestionados en la nube con Live View, reproducciones, proxies y `--cloud` en `phone-cli`.

## Licencia

MIT. Consulta [LICENSE](LICENSE) y [NOTICE](NOTICE).

**Por qué existe.** Construimos [Lusor](https://lusor.ai) para permitir que los agentes de IA controlen iPhones y teléfonos Android reales. Queríamos comprobar qué tan pequeño y rápido podía ser un CLI móvil y servidor MCP sin dependencias construido en Blood.
