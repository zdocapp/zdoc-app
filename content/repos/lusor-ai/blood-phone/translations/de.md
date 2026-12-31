# blood-phone

<p align="center">
  <a href="https://github.com/lusor-ai/blood-phone/actions/workflows/ci.yml"><img src="https://github.com/lusor-ai/blood-phone/actions/workflows/ci.yml/badge.svg" alt="CI"></a>
  <a href="https://www.npmjs.com/package/blood-phone"><img src="https://badgen.net/npm/v/blood-phone" alt="npm-Version"></a>
  <a href="LICENSE"><img src="https://badgen.net/badge/license/MIT/blue" alt="Lizenz: MIT"></a>
  <a href="https://blood-lang.org"><img src="https://badgen.net/badge/written%20in/Blood/B91C1C" alt="Geschrieben in Blood"></a>
</p>

<p align="center">
  <a href="https://x.com/lusor_ai"><img src="https://shieldcn.dev/badge/Follow_on_X-000000.svg?size=sm&logoColor=fff&logo=x" alt="Auf X folgen"></a>
  <a href="https://discord.gg/9tET4gQPV4"><img src="https://shieldcn.dev/badge/Join_the_Discord-5865F2.svg?size=sm&logoColor=fff&logo=discord" alt="Dem Discord beitreten"></a>
  <a href="https://lusor.ai"><img src="https://shieldcn.dev/badge/Visit_lusor.ai-111111.svg?size=sm&logoColor=fff" alt="lusor.ai besuchen"></a>
</p>

<p align="center">
  <a href="#quick-start">Schnellstart</a> ·
  <a href="#compared-with-appium-410">Appium-Vergleich</a> ·
  <a href="#cli-commands">Befehle</a> ·
  <a href="#mcp-server">MCP (1-Klick)</a> ·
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

![blood-phone: Steuere iPhone- und Android-Geräte direkt vom Terminal aus](.github/assets/blood-phone-hero.jpg)

Die erste Smartphone-Steuerung in Blood. Eine einzelne, 1,53 MiB große, reine Blood-Binärdatei zur Steuerung von Android- und iPhone-Geräten über das Terminal oder MCP – ganz ohne Xcode ab iOS 27+.

`blood-phone` hat null Drittanbieter-Blood-Pakete, null `std.Unsafe`, null C-FFI und null Blood-TLS oder -Kryptografie. Es wird mit Blood `0.0.22` zu einer einzigen nativen ausführbaren Datei mit 1,17 ms Median-Kaltstart, generationenbasierten `{ ref, seq }`-Snapshot-Referenzen, Markdown-Bildschirmausgabe und einem integrierten stdio-JSON-RPC-2.0-MCP-Server kompiliert.

- **Binärgröße:** 1,53 MiB gestrippt (`1,605,008` Bytes, Linux x86_64)
- **Kaltstart:** 1,17 ms Median (`--version`, 25 Durchläufe)
- **Abhängigkeiten:** 0 externe Blood-Pakete, 0 `std.Unsafe`, 0 C-FFI, 0 Blood-TLS
- **Protokolle:** Lokales Android-`adb` mit festem argv (Smartphones, Tablets, Android TV, Fire TV, Wear OS), Xcode-freier iOS-27+-Begleit-Helper `phone` (USB, Wi-Fi, Tailscale), native `vphone`-3.x- (`3.6.0`) / `vphone-blood`-Unix-Domain-Sockets (`~/.vphone/machines/*/vphone.sock`, `--vphone-sock`, `VPHONE_SOCK`), Loopback-HTTP-iPhone-WebDriverAgent (`--wda-url`) und stdio-JSON-RPC-2.0-MCP (12 Tools)

### Im Vergleich zu Appium 4.1.0

| Metrik | Appium 4.1.0 (`xcuitest` + `uiautomator2`) | `blood-phone` 0.4.0 | Unterschied |
| --- | ---: | ---: | ---: |
| Installationsgröße | 142 MiB (15.419 Dateien) | 1,53 MiB (1 Binärdatei) | 93x kleiner |
| Kaltstart `--version` (Median aus 25) | 621 ms | 1,17 ms | Über 500x schneller |
| Externe Pakete | 205 Pakete | 0 Pakete | Null Abhängigkeiten |

Gemessen unter Linux x86_64 (AMD EPYC 7F72, Node 22.23.4) mit `npm i --omit=dev --ignore-scripts appium appium-xcuitest-driver appium-uiautomator2-driver`. Appium ist ein vollständiger WebDriver-Server mit Unterstützung für viele Treiber; `blood-phone` nutzt `adb` für Android, den Begleit-Helper `phone` für Xcode-freies iOS 27+ und Loopback-WebDriverAgent für iOS-Versionen vor iOS 27 oder Simulatoren. Die Startzeiten messen den Kaltstart des `--version`-Prozesses, nicht die Tipp-Latenz.

> Blood `0.0.22` ist eine Pre-Alpha-Sprache und ein Pre-Alpha-Compiler. Für Browser-CDP, lokales Live View, Aufzeichnungen, App-Maps oder optionale Cloud-Smartphones verwende die Rust-Binärdatei [phone-cli](https://github.com/lusor-ai/phone-cli) oder [lusor.ai](https://lusor.ai).

## Schnellstart

Installiere die vorkompilierte Binärdatei mit `curl` (lädt außerdem den SHA-256-verifizierten Begleit-Helper `phone` nach `~/.blood-phone/bin/phone`, falls `phone` noch nicht im `PATH` ist; setze `BLOOD_PHONE_NO_IOS_HELPER=1`, um dies zu überspringen):

```sh
curl -fsSL https://raw.githubusercontent.com/lusor-ai/blood-phone/main/install.sh | sh
```

Oder führe es über `npx` aus (lädt die Plattform-Binärdatei und den Begleit-Helper für iOS 27+ beim ersten Geräteaufruf herunter und verifiziert beide per SHA-256):

```sh
npx -y blood-phone devices
npx -y blood-phone doctor
npx -y blood-phone read -i
```

Oder installiere die MIT-Pi-Erweiterung samt Skill (`pi-blood-phone`, 11 `blood_phone_*`-Tools mit `/blood-phone`):

```sh
pi install npm:pi-blood-phone
```

Überprüfe deine Umgebung und lies deinen Smartphone-Bildschirm aus:

```bash
blood-phone doctor
blood-phone devices
blood-phone snapshot -i
blood-phone read -i
```

## Aus dem Quellcode kompilieren

Erfordert die Blood-`0.0.22`-Toolchain (`blood` im `PATH`).

```bash
blood --all-errors check
blood lint
blood test
blood build --release -o ./blood-phone
```

## CLI-Befehle

![blood-phone-Terminalausgabe für die Android- und iPhone-Steuerung](.github/assets/blood-phone-demo.png)

Jeder Befehl gibt standardmäßig kompakten Text aus, oder Markdown bei `read`. Übergib `--format compact`, `--format markdown` (Alias `md`) oder `--format json` (bzw. `--json`) an beliebiger Stelle in der Argumentliste.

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

### Markdown-Ausgabe

`blood-phone read` und `blood-phone snapshot --format markdown` geben sauberes Markdown aus, das zugewiesene `eN`-Referenzen über mehrere Züge hinweg beibehält:

```markdown
# com.android.settings

> seq: 1 | screen: 1080x2400

- [e0] text "Settings"
- **[e1]** button "Network & internet"
```

Interaktive Steuerelemente verwenden fettgedruckte Referenz-Labels (`**[e1]**`). Nicht-interaktive Knoten verwenden einfache Referenz-Labels (`[e0]`).

### Globale Flags

| Flag | Beschreibung |
| --- | --- |
| `-d`, `--device <id-or-name>` | Wählt eine Android-Seriennummer, eine iOS-27+-UDID bzw. einen Gerätenamen, eine `vphone:<vm>`-ID oder eine Loopback-WDA-URL aus, wenn mehrere Geräte verbunden sind. |
| `--vphone-sock <path>` | Zielt auf einen lokalen `vphone`-3.x- oder `vphone-blood`-Unix-Domain-Socket (`vphone.sock`; wird auch über `VPHONE_SOCK` berücksichtigt). |
| `--wda-url <url>` | Zielt auf eine iPhone-WebDriverAgent-Loopback-`http://`-URL (`127.0.0.1`, `localhost` oder `[::1]`). |
| `--session`, `--id <name>` | Sitzungskennung für zugübergreifende Snapshot-Persistenz (wird pro Gerät automatisch vorbelegt). |
| `--format <fmt>` | Ausgabeformat: `compact`, `markdown` (Alias `md`) oder `json`. |
| `--json` | Gibt für jeden Befehl und jeden Fehler striktes JSON auf stdout aus. |
| `-V`, `--version` | Version ausgeben. |
| `-h`, `--help` | Allgemeine oder befehlsspezifische Hilfe ausgeben. |

### Befehlsreferenz

| Befehl | Zusammenfassung |
| --- | --- |
| `devices` | Listet lokale Android- (`adb`), Xcode-freie iOS-27+- (nativer Helper), lokale `vphone.sock`- und Loopback-iPhone-Geräte (WDA) mit `formFactor`- und `deviceOs`-Metadaten auf (`ios`, `ipados`, `tvos`, `watchos`, `visionos`, `android`, `android-tv`, `fire-tv`, `wear-os`). |
| `doctor` | Prüft die Blood-Laufzeitumgebung, Android-`adb`, den Xcode-freien iOS-27+-Helper, lokale `vphone.sock`- und die Einsatzbereitschaft des Loopback-iPhone-WDA. |
| `snapshot` (`tree`) | Liest den UI-Baum mit monotonem `seq` und `e0..eN`-Referenzen aus. Übergib `-i` für ausschließlich interaktive Elemente (stellt Labels von umschlossenen Android-Kindern, Zeilen und Geschwister-Overlays mit identischen Grenzen wieder her, ohne Grenzen zu verändern oder doppelte Referenzen auszugeben). |
| `read` | Liest den UI-Baum als Markdown mit `seq` und `e0..eN`-Referenzen aus. Übergib `-i` für ausschließlich interaktive Elemente. |
| `tap` | Tippt anhand einer Snapshot-Referenz (`e0 --seq 1`), Koordinaten (`x y`) oder eines 0-basierten Live-Selektors (`--text`, `--desc`, `--res`, `--index`). Übergib `--long [--ms <50..10000>]`, um zu drücken und zu halten. |
| `long-tap` | Drückt und hält anhand einer Snapshot-Referenz, Koordinaten oder eines 0-basierten Live-Selektors (`--ms 50..10000`, Standard `600`). |
| `type` | Gibt ASCII- oder Unicode-Text in das fokussierte Feld oder ein Zielelement ein (`--ref`, `--seq`, `--clear`, `--submit`). Lehnt horizontalen Tabulator (`\t`) unter Android von vornherein ab, verwendet getaktete `input text`-Blöcke zu 12 Zeichen und bevorzugt SDK-abhängiges Clipboard-Einfügen für ASCII-Zeilen ab 16 Zeichen mit automatischem blockweisem Fallback. |
| `swipe` | Wischt in eine Himmelsrichtung (`up`, `down`, `left`, `right`) oder per Koordinaten (`x1 y1 x2 y2`) mit `--ms`. |
| `scroll` | Scrollt Inhalte in eine Richtung mit `--amount` in `[0.05, 0.95]`. |
| `press` | Drückt Mobil-, TV- oder Watch-Fernbedienungstasten (`home`, `back`, `enter`, `backspace`, `tab`, `space`, `escape`, `up`, `down`, `left`, `right`, `dpad-center`, `menu`, `recent`, `search`, `volume-up`, `volume-down`, `mute`, `power`, `play-pause`, `media-play`, `media-pause`, `media-next`, `media-prev`, `rewind`, `fast-forward`, `channel-up`, `channel-down`, `captions`, `guide`, `info`, `stem-primary`, `stem-1`, `stem-2`, `stem-3`, `sleep`, `wakeup`). |
| `open` | Öffnet einen App-Alias, einen Android-Paketnamen, eine iOS-Bundle-ID oder eine validierte URL. |
| `apps` | Listet Gast-Apps in einer `vphone`-Sitzung auf (`--filter all\|user\|system\|running`, `--bundle-id <id>` mit serverseitigem Lookup in `3.6.0` und Fallback für `3.5.x`). |
| `screenshot` | Speichert einen PNG-Screenshot auf der Festplatte oder gibt RFC-4648-Base64 aus (`--base64`). |
| `mcp` | Startet den zeilengetrennten stdio-JSON-RPC-2.0-MCP-Server. |
| `format` | Parst und formatiert eine Android-`uiautomator dump`-XML-Datei offline. |

## MCP-Server

`blood-phone mcp` betreibt einen reinen Blood-stdio-JSON-RPC-2.0-MCP-Server (`protocolVersion` `2025-03-26`). Er liest zeilengetrennte Anfragen mit `std.io.StdinLineReader`, schreibt eine Antwortzeile pro Anfrage mit `std.io.StdoutWriter` und flusht nach jeder Nachricht, ohne Debug-Logs nach stdout zu schreiben.

Füge ihn zu Claude Code, Cursor, Codex oder einem beliebigen stdio-MCP-Host hinzu:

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

Wenn du die native Binärdatei über `install.sh` installiert hast, setze `"command": "blood-phone"` und `"args": ["mcp"]`, um den Node-Start-Overhead vollständig zu vermeiden.

### Bereitgestellte MCP-Tools

| Tool | Parameter | Beschreibung |
| --- | --- | --- |
| `phone_devices` | `vphoneSock?`, `wdaUrl?` | Listet lokale Android-, Xcode-freie iOS-27+-, `vphone.sock`- und Loopback-iPhone-Geräte mit `formFactor` und `deviceOs` auf. |
| `phone_doctor` | `vphoneSock?`, `wdaUrl?` | Prüft die Einsatzbereitschaft der lokalen Treiber. |
| `phone_snapshot` | `interactive?`, `format?` (`compact`, `markdown`, `json`), `device?`, `vphoneSock?`, `wdaUrl?`, `session?` | Erfasst einen generationenbasierten UI-Snapshot. |
| `phone_read` | `interactive?`, `device?`, `vphoneSock?`, `wdaUrl?`, `session?` | Erfasst den Bildschirm als sauberes Markdown. |
| `phone_tap` | `ref?`, `seq?`, `x?`, `y?`, `text?`, `desc?`, `res?`, `index?`, `long?`, `ms?`, `durationMs?`, `device?`, `vphoneSock?`, `wdaUrl?`, `session?` | Tippt (oder tippt lang, wenn `long: true` oder `ms` gesetzt ist) per Referenz, Koordinaten oder 0-basiertem Live-Selektor. |
| `phone_long_tap` | `ref?`, `seq?`, `x?`, `y?`, `text?`, `desc?`, `res?`, `index?`, `ms?`, `durationMs?`, `device?`, `vphoneSock?`, `wdaUrl?`, `session?` | Drückt und hält per Referenz, Koordinaten oder 0-basiertem Live-Selektor (`50..10000` ms, Standard `600`). |
| `phone_type` | `text`, `ref?`, `seq?`, `targetText?`, `desc?`, `res?`, `index?`, `clear?`, `submit?`, `device?`, `vphoneSock?`, `wdaUrl?`, `session?` | Gibt Text in das fokussierte Feld oder Zielelement ein. |
| `phone_swipe` | `direction?`, `x1?`, `y1?`, `x2?`, `y2?`, `ms?`, `device?`, `vphoneSock?`, `wdaUrl?`, `session?` | Wischt per Richtung oder Koordinaten. |
| `phone_scroll` | `direction`, `amount?`, `device?`, `vphoneSock?`, `wdaUrl?`, `session?` | Scrollt den aktuellen Bildschirm. |
| `phone_press` | `key`, `device?`, `vphoneSock?`, `wdaUrl?`, `session?` | Drückt eine Mobil-, TV- oder Watch-Fernbedienungstaste. |
| `phone_open` | `target`, `device?`, `vphoneSock?`, `wdaUrl?`, `session?` | Öffnet einen App-Alias, Paketnamen, eine Bundle-ID oder URL. |
| `phone_screenshot` | `device?`, `vphoneSock?`, `wdaUrl?`, `session?` | Erfasst einen PNG-Screenshot und gibt ihn als Inline-MCP-`image`-Block zurück (schreibt keine Dateien auf den Host). |

Bei `stale_ref` gibt `tools/call` `isError: true` zusammen mit dem lesbaren aktuellen Bildschirmtext in `content` und dem vollständigen neuen Snapshot-Objekt (`expectedSeq`, `currentSeq`, `screen`) in `structuredContent` zurück, sodass der Aufrufer die neue Referenz auswählen und in einem Schritt erneut versuchen kann.

## Pi-Paket

Installiere die MIT-Pi-Erweiterung samt gebündeltem Skill (`pi-blood-phone`) direkt von npm:

```sh
pi install npm:pi-blood-phone
```

`pi-blood-phone` kapselt die Binärdatei `blood-phone` mit 11 flachen `blood_phone_*`-Tools (`blood_phone_devices`, `blood_phone_doctor`, `blood_phone_snapshot`, `blood_phone_read`, `blood_phone_tap`, `blood_phone_type`, `blood_phone_swipe`, `blood_phone_scroll`, `blood_phone_press`, `blood_phone_open` und `blood_phone_screenshot` mit Inline-PNG), `/blood-phone [devices|doctor|snapshot|read]` und ohne Tool-Namenskollisionen mit `pi-phone-cli` oder `@lusor/pi-phone-use`.

## Architektur und Sicherheitsgrenzen

- **Android (`src/adb_socket.blood`, `src/adb.blood`, `src/uiautomator.blood`).** Verbindet sich nativ über TCP (`127.0.0.1:5037`, unter Berücksichtigung von `ADB_SERVER_SOCKET` und `ANDROID_ADB_SERVER_PORT`) mit dem lokalen ADB-Daemon via `std.sys.Net` und `std.sys.Poll` für `host:devices-l`, `host:transport:<serial>`, `shell:<cmd>` und `exec:<cmd>` (rohe PNG-Screenshots im Speicher ohne temporäre Dateien). Fällt automatisch auf `adb` mit festem argv über `std.sys.Process` zurück, wenn der Daemon nicht erreichbar ist. Funktioniert mit Android-Smartphones über Wi-Fi (`adb connect` und drahtloses Debugging), USB-`adb` sowie Android-Emulatoren. Härtet die Texteingabe durch vorherige Ablehnung horizontaler Tabulatoren, getaktete ASCII-Blöcke zu 12 Zeichen, SDK-abhängiges Clipboard-Einfügen ab 16 Zeichen (`Ctrl+V` ab API 33, `KEYCODE_PASTE` auf älteren Builds) mit blockweisem Fallback, Erkennung von Binder-`Failure calling service`, damit fehlgeschlagene Clipboard-Schreibvorgänge niemals veraltete Inhalte einfügen, umsetzbare Hinweise zum Leerlaufzustand von `uiautomator dump` sowie die Wiederherstellung von Labels umschlossener Kinder, von Buttons/Zeilen und von Geschwister-Overlays mit identischen Grenzen in `snapshot -i`. Validiert RFC-3986-Schemas und umschließt URL-Argumente für `adb shell am start` POSIX-konform mit einfachen Anführungszeichen.
- **Reine Blood-Grundlage für Apple-Wire-Protokolle (`src/plist.blood`, `src/usbmuxd.blood`, `src/apple_wire.blood`).** Implementiert Codecs für XML-plist 1.0 und binäres plist (`bplist00`), einen nativen `usbmuxd`-Client (`AF_UNIX` `/var/run/usbmuxd` unter macOS und Linux via `std.sys.Unix`, TCP `127.0.0.1:27015` unter Windows via `std.sys.Net`), `lockdownd`-Framing mit 4-Byte-Big-Endian-plist und unauthentifizierte Probes, `CDTunnel`- und IPv6-Framing, HTTP/2, RemoteXPC, RSD sowie DTX/DVT-AX-Framing. Die native `usbmuxd`-Erkennung ist in `blood-phone devices` und `blood-phone doctor` eingebunden. Siehe [WIRE_PROTOCOLS.md](WIRE_PROTOCOLS.md) für die Bereitschaftsmatrix zu mTLS, CoreDevice-Tunnel und DVT-AX unter Blood `0.0.22`.
- **iPhone iOS 27+ ohne Xcode (`src/ios_native.blood`).** Koexistiert mit der nativen `usbmuxd`-Erkennung und übernimmt die Live-Steuerung von iOS 27+ über mTLS/CoreDevice mittels `std.sys.Process`-Aufrufen mit festem argv (30 s Timeout, ohne Shell-Interpolation) gegen die Begleit-Binärdatei `phone` aus [phone-cli](https://github.com/lusor-ai/phone-cli) (Standard-Pin `0.7.3`). Die Erkennung prüft `BLOOD_PHONE_IOS_HELPER` (schlägt ausdrücklich fehl, wenn ein fehlender oder nicht ausführbarer Pfad gesetzt ist), `~/.blood-phone/bin/phone`, `phone` im `PATH` und `phone-cli` im `PATH`. Funktioniert über USB, Wi-Fi und Tailscale ohne Xcode und ohne WebDriverAgent, während `blood-phone` seinen eigenen `~/.blood-phone/sessions/`-Referenzspeicher, die `stale_ref`-Behandlung, die Markdown-Ausgabe und den stdio-MCP-Server mit 12 Tools beibehält. Setze `BLOOD_PHONE_NO_IOS_HELPER=1`, um den automatischen Helper-Download in `install.sh` und `npx blood-phone` zu deaktivieren.
- **Lokale `vphone`-Unix-Domain-Sockets (`src/vphone.blood`).** Erkennt `~/.vphone/machines/*/vphone.sock` (sowie explizites `--vphone-sock <path>` oder `VPHONE_SOCK`, wobei Symlinks und Nicht-Socket-Dateien via `lstat` und POSIX-Socket-Modusprüfungen abgelehnt werden) ohne externe Binärdateien, ohne `std.Unsafe` und ohne C-FFI. Spricht sowohl das zeilengetrennte RPC von `vphone` 3.x (verifiziert bis `3.6.0`, einschließlich gezieltem `apps.list`-Lookup per `bundle_id` mit Fallback für `3.5.x`) (`{"t":"ping"}`, `{"t":"rpc",...}`) als auch JSON-RPC 2.0 von `vphone-blood` (ABI `3.6.0`) über begrenzte `AF_UNIX`-Streams (`std.sys.Unix` und `std.sys.Poll`) für virtuelle iOS-, iPadOS-, tvOS-, watchOS- und visionOS-Gäste, mit zugübergreifender Sitzungskontinuität, die an den Socket-Pfad gebunden ist.
- **iPhone vor iOS 27 und Simulatoren (`src/wda.blood`).** Kommuniziert über einfaches HTTP/1.1 per Loopback-TCP (`http://127.0.0.1:8100`, `http://localhost:8100` oder `http://[::1]:8100`) mittels `std.sys.Net` und `std.sys.Poll`. Funktioniert mit WebDriverAgent über einen isolierten lokalen Tunnel (`--wda-url`), USB-`iproxy` oder iOS-Simulatoren. Lehnt `https://`, eingebettete Zugangsdaten, Query-Strings und Nicht-Loopback-Hosts ab.
- **Typisierte Effekte (`src/interact.blood`, `src/mcp.blood`).** Modelliert Geräte-I/O als Blood-Effekt `service DeviceTransport` und MCP-Dispatch als `service McpExecutor`, sodass alle Tests für Interaktion, `stale_ref`-Kontinuität und JSON-RPC-Dispatch gegen typisierte Fake-Layer ohne Host-I/O laufen.
- **Abgesicherter Sitzungszustand (`src/session.blood`).** Speichert zugübergreifende Snapshots atomar unter `~/.blood-phone/sessions/` (oder `BLOOD_PHONE_SESSION_DIR` / `PHONE_CLI_SESSION_DIR`) mit `0700`-Verzeichnisprüfungen, `0600`-Dateiberechtigungen, nicht-blockierenden exklusiven Advisory-Locks, Symlink-Ablehnung via `lstat` und Fail-Closed-Prüfungen bei Geräteabweichungen.
- **Blood-Sicherheitsinvarianten.** Null `std.Unsafe`, null C-FFI, null Drittanbieterpakete und null Blood-TLS- oder Kryptografiecode.

## Benchmarks

Gemessen unter Linux x86_64 (AMD EPYC 7F72, Blood `0.0.22`, `rustc 1.94.1`, `bun 1.4.4`, `node v22.23.4`). Die vollständige Methodik, SHA-256-Paritätsprüfungen und Einschränkungen findest du in [BENCHMARKS.md](BENCHMARKS.md).

| Metrik | TypeScript (Bun / Node) | Rust (`phone` / `lusor-format`) | Blood (`blood-phone`) |
| --- | ---: | ---: | ---: |
| Gestrippte Release-Binärgröße | 102,34 MiB (Bun-Runtime) | 6,60 MiB `phone` / 0,53 MiB bench | 1,45 MiB |
| Kaltstart `--version` (Median / p95 aus 25 Durchläufen) | 13,24 / 15,02 ms (Bun), 45,48 / 53,42 ms (Node-Wrapper) | 1,76 / 2,68 ms (`phone`), 1,32 / 2,09 ms (bench) | 1,17 / 1,68 ms |
| Einzelaufruf CLI-Formatierung (`medium_feed.xml`, Median / p95) | 30,61 / 35,55 ms | 1,48 / 2,20 ms | 1,92 / 2,58 ms |
| In-Process `large_catalog.xml` default (Median / p95) | 5.957,5 / 8.583,8 us | 763,5 / 947,9 us | 1.547,9 / 2.091,1 us |
| In-Process `large_catalog.xml` compact (Median / p95) | 3.494,2 / 4.820,5 us | 496,2 / 561,0 us | 990,3 / 1.350,7 us |
| Byte-Parität der Ausgabe über 3 XML-Fixtures und 269 Golden-Cases | Baseline | Exakte Übereinstimmung | Exakte Übereinstimmung |

## Du brauchst Browser-CDP, Live View oder verwaltete Cloud-Smartphones?

`blood-phone` deckt deterministische lokale Steuerung für Android (`adb`), Xcode-freies iOS 27+ (über den Begleit-Helper `phone`) und Loopback-iPhone (WebDriverAgent) mit null Blood-TLS und null Drittanbieter-Blood-Paketen ab.

- **Browser-CDP, Live View, Aufzeichnungen und App-Maps:** Verwende [phone-cli](https://github.com/lusor-ai/phone-cli) (`npx phone-cli`). Die Rust-Binärdatei ergänzt Safari- und Chrome-CDP, lokales Browser-Live-View, Aufnahme- und Watch-Pipelines, App-Maps sowie die Xcode-Einrichtung per `phone wda`.
- **Unbeaufsichtigte oder parallele Cloud-Smartphones:** Verwende [Lusor](https://lusor.ai) für verwaltete Cloud-iPhones und Cloud-Androids mit Live View, Replays, Proxys und `--cloud` in `phone-cli`.

## Lizenz

MIT. Siehe [LICENSE](LICENSE) und [NOTICE](NOTICE).
