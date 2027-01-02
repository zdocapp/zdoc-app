# phone-cli

Lass deinen Agenten jedes Smartphone steuern.

![phone-cli: Steuere ein echtes iPhone oder Android-Smartphone direkt aus deinem Terminal](.github/assets/phone-cli-hero.jpg)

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
  <a href="#quick-start">Schnellstart</a> · <a href="#platform-support">Plattformunterstützung</a> · <a href="#1-prompt-agent-setup">1-Prompt-Einrichtung</a> · <a href="#mcp-server-setup">MCP (1-Klick)</a> · <a href="#commands">Befehle</a>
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


`phone-cli` bietet Coding-Agenten ein einziges Kommandozeilen-Tool und einen MCP-Server (stdio und Loopback Streamable HTTP) für echte iPhones, Android-Smartphones, Emulatoren, Simulatoren und optionale Cloud-Smartphones. Der lokale Modus läuft direkt auf deinem Rechner – ohne Lusor-Konto, ohne Modell-API-Schlüssel und ohne Telemetrie.

## Schnellstart

```bash
npm install -g phone-cli
phone devices
phone doctor
phone snapshot
```

Du kannst das Tool auch ohne globale Installation über `npx -y phone-cli devices` ausführen. Die globale Installation stellt sowohl die Binärdatei `phone` als auch den Alias `phone-cli` bereit.


**Schnelle wiederholte Aufrufe.** Ein einzelnes `npx phone-cli` pro Befehl verursacht rund 3,5 s Paketauflösung bei jedem Aufruf, wodurch automatisch ausblendende Overlays wie 2 bis 3 s sichtbare Videoplayer-Steuerelemente verpasst werden können. Installiere global mit `npm install -g phone-cli` (ca. 12 ms Binärstart) und starte `phone daemon start` mit `--daemon` (oder `PHONE_CLI_DAEMON=1`), um Gerätesitzungen warm zu halten (ca. 500 ms pro Snapshot).

Vorgefertigte npm- und GitHub-Release-Binaries werden für macOS (`arm64`, `x64`), Linux (`x64`) und Windows (`x64`) bereitgestellt. Linux (`arm64`) erfordert einen Build aus dem Quellcode mit Rust (`git clone https://github.com/lusor-ai/phone-cli && cd phone-cli/crates && cargo build --release -p phone-cli`).

## Enthalten in v0.7.9

`phone-cli` `v0.7.9` auf [github.com/lusor-ai/phone-cli](https://github.com/lusor-ai/phone-cli) enthält alle 28 flachen CLI-Befehle, `--format <compact|markdown|json>` (Alias `md`), alle 4 eingebetteten Skill-Dateien und alle 16 MCP-Toolnamen (über stdio oder Loopback Streamable HTTP):

- **Dedizierter Befehl `phone no-thanks` (`v0.7.1`).** Deinstalliert Claude (`com.anthropic.claude`) vom ausgewählten lokalen iPhone oder Android-Gerät über die Android-App-Info-Einstellungen oder langes Drücken auf dem iOS-SpringBoard-Homescreen (mit mehrseitiger Suche in über 25 Sprachen sowie strikten Identitäts- und Sicherheitsprüfungen) und verifiziert die Entfernung; mit `--direct` (`--confirm`) bestätigst du die direkte OS-Deinstallation.

- **Persistenter warmer lokaler Daemon und residenter Android Helper DEX (`v0.7.0`).** `phone daemon start|stop|status` hält Gerätesitzungen über einen eigentümerexklusiven Unix-Socket (`$XDG_RUNTIME_DIR/phone-cli/daemon.sock` oder `~/.phone-cli/daemon.sock`; unter Windows Loopback-TCP mit 256-Bit-Bearer-Token) warm – inklusive automatischem Beenden per `--idle-secs` (Standard `300`, `0` deaktiviert) und OS-`File::try_lock()`-Schutz. Übergib `--daemon` (oder `PHONE_CLI_DAEMON=1`) und optional `--daemon-sock` (`PHONE_CLI_DAEMON_SOCK`) bei lokalen Befehlen. Auf Android beschleunigt ein residenter MIT-Helper-DEX (`classes.dex`, standardmäßig über `PHONE_CLI_ANDROID_DEX` oder lokalen Cache per privater `--stdio`-Pipe gefunden) Lesevorgänge und Aktionen über WLAN-ADB, USB-ADB und Android-Emulatoren und fällt bei Fehlen auf Standard-`adb` zurück.
- **Serverlose Zero-Daemon-USB- und WLAN-Transporte (`v0.7.0`).** Pure-Rust Direct ADB (`--direct-adb` / `PHONE_CLI_DIRECT_ADB=1`) spricht das AOSP-ADB-Protokoll direkt über USB-Bulk (`nusb`) und Wireless ADB TLS 1.3 (`STLS`), inklusive `phone android pair <host:port> <code>` (oder `--code-env <ENV_VAR>` / `PHONE_CLI_PAIRING_CODE`) für TLS 1.3 + Ed25519 SPAKE2 Wireless-Debugging-Kopplung ohne externen `adb`-Daemon. Eingebettetes `usbmuxd` (`--embedded-usbmuxd` / `PHONE_CLI_EMBEDDED_USBMUXD=1`, unter Linux automatisch aktiv, wenn `/var/run/usbmuxd` fehlt) macht den Host-Systemdaemon `usbmuxd` unter Linux über einen eigentümerexklusiven `AF_UNIX`-Socket und `~/.config/phone-cli/lockdown/` überflüssig. Authentifiziertes iOS-27+-RemotePairing (`phone devices pair-remote <host[:port]>` und `--ios-host <host[:port]>` / `PHONE_CLI_IOS_HOST`) verbindet sich direkt über WLAN oder Tailscale-TCP ohne `usbmuxd` oder Bonjour, speichert `0600`-Zugangsdaten in `~/.phone-cli/ios-remote-pairings/` und koppelt bei normalen Befehlen niemals automatisch.
- **Multi-Agent-Parallelität mit Streamable HTTP MCP und Single-Driver-Geräte-Leases.** `phone mcp --http [127.0.0.1:8788]` stellt einen reinen Loopback-Streamable-HTTP-MCP-Server (`POST`/`GET`/`DELETE /mcp`) mit `Mcp-Session-Id`-Sitzungsisolation, DNS-Rebinding-Schutz und optionaler `--bearer-token-env <ENV_VAR>`-Authentifizierung bereit; `phone mcp add` (Alias `phone add-mcp`, `--print-config`) gibt netzwerkfreie Client-Konfigurationssnips für Claude Code, Cursor, Codex und Pi aus. Die Top-Level-Befehle `phone claim` / `phone release` (`v0.7.2`) und `phone lease acquire|renew|release|status` (`v0.7.0`) teilen denselben `~/.phone-cli/leases.json`-Speicher (monotone Fencing-Tokens, automatische Bereinigung abgelaufener und toter PIDs), durchgesetzt via `--lease <token>` und `--wait-secs <0..3600>` über CLI, Daemon und MCP. Interaktive stderr-Hinweise bleiben bei Nicht-TTY-Pipes, CI, JSON und MCP stumm.
- **Opt-in-Zero-Key lokale Hybrid-Vision und Set-of-Mark-Overlays (`v0.7.0`).** `phone setup vision` (Alias `phone vision <setup|status>`) lädt streng `Apache-2.0`-/`MIT`-lizenzierte ONNX-OCR- und UI-Detektor-Modelle herunter, verifiziert exakte Bytelänge sowie `SHA-256` und speichert sie in `~/.cache/phone-cli/vision/` (`PHONE_CLI_VISION_DIR`). `phone snapshot` und `phone read` ergänzen `--read <tree|hybrid>` (kombiniert native Accessibility-Trees mit macOS Apple Vision, optionaler lokaler ONNX Runtime via `ORT_DYLIB_PATH` / `PHONE_CLI_VISION_ONNX_BIN`, lokalem `tesseract` und eingebautem Pure-Rust-Kontrast-UI-Box-Detektor) sowie `--som` / `--som-out <path>` für Pure-Rust-Set-of-Mark-`e0..eN`-PNG-Overlays (nur lokal; MCP liefert bei `som: true` einen Inline-`image`-Block).
- **Out-of-Process-Treiber für Linux `x86sim` Apple Simulator (`v0.7.0`).** Erkennt optional vom Nutzer installierte `x86sim`-Simulatoren für iOS, iPadOS, tvOS, watchOS und visionOS unter `x86_64`-Linux automatisch über `X86SIM_BIN` oder `x86sim` im `PATH` (oder `--x86sim-bin`, Loopback `--x86sim-url` / `X86SIM_URL` bzw. `--x86sim-sock` / `X86SIM_SOCK`). Wird strikt Out-of-Process aufgerufen – ohne gelinkten oder gebündelten GPL-Code.
- **Tier-3 native macOS-Desktop-Steuerung (`v0.7.0`).** Übergib `--platform macos` (Aliase `mac` und `desktop`, oder `-d macos`) unter macOS, um lokale Desktop-Apps über Apples `AXUIElement`-, `CGEvent`- und `/usr/sbin/screencapture`-APIs mit denselben generationenbasierten `{ ref, seq }`-Referenzen, `--som`-Overlays und Tastenkombinationen (wie `cmd+c`) zu inspizieren und zu steuern. Erfordert macOS-Bedienungshilfen-Berechtigung (sowie Bildschirmaufnahme für Screenshots oder `--som`), bleibt rein lokal (inkompatibel mit `--cloud` und mobilen Transport-Flags), kapert niemals die implizite Smartphone-Autoauswahl und erfordert Bearer-Authentifizierung über Streamable HTTP MCP (`phone mcp --http --bearer-token-env <VAR>`).
- **Multi-Device-Klassifizierung für Apple Simulatoren, Android TV, Fire TV, Wear OS und `vphone` 3.x (`v0.7.0`).** Behält `xcrun simctl` `deviceTypeIdentifier` bei, sodass umbenannte Apple Simulatoren (iPhone, iPad, Apple TV, Apple Watch, Vision Pro) eine exakte `formFactor`- und `deviceOs`-Klassifizierung behalten – neben Android TV, Fire TV, Wear OS, lokalen `vphone-cli`-3.x-Gästen und Linux-`x86sim`-Simulatoren.
- **Live-View-Overlays, Multi-Agent-Skills, Mac WDA und Aufzeichnung.** Browser-exklusive Tap-Ringe, Wischspuren, Aktionsbanner und Stop-Schaltfläche in `phone live`; automatische Erkennung über 8 lokale Agenten-Verzeichnisse in `phone skill install`; macOS-Xcode-WDA-Auto-Setup und In-Process-`usbmuxd`-Weiterleitung mit `phone wda`; `phone devices rename` und `phone devices wifi`; `phone snapshot --screenshot` und `phone read --screenshot`; `phone browser` (`phone cdp`) mit iOS-27+-WebKit-Inspector-`--cdp-compat`; `phone map`, `phone walk`, `phone record` und `phone watch`.

## Plattformunterstützung

`phone-cli` vereint nativen iOS-27+-Bedienungshilfen-Baum und HID-Eingaben, Android-`adb`-Steuerung über USB, WLAN und Emulatoren, generationenbasierte `{ ref, seq }`-Snapshot-Referenzen, integrierte Agenten-Skills und MCP sowie ein optionales `--cloud`-Flag in einer einzigen CLI.

| Ziel | Verbindung und Betriebssystem | Bildschirmlesen und Eingabe | Browser-Inspektion | Konto und Kosten |
| --- | --- | --- | --- | --- |
| Echtes iPhone (iOS 27+) | USB, WLAN oder Tailscale direkt in der einzelnen `phone`-Binary integriert (inklusive automatischer CLI-WLAN-Aktivierung auf gekoppelten USB-iPhones, authentifiziertem RemotePairing via `phone devices pair-remote <host[:port]>` und `--ios-host <host[:port]>` ohne `usbmuxd` oder Bonjour sowie eingebettetem `usbmuxd` unter Linux bei fehlendem `/var/run/usbmuxd` oder `--embedded-usbmuxd`). Vorgefertigte Binaries für macOS (`arm64`, `x64`), Linux (`x64`) und Windows (`x64`); auf Linux (`arm64`) mit Rust aus dem Quellcode bauen. Kein Xcode, WebDriverAgent, Apple-Developer-Signieren oder separates `phone-ios`-Binary erforderlich. | Liest den iOS-Accessibility-Tree direkt mit nativer HID-Touch- und Tastatureingabe (plus optionalen lokalen `--read hybrid`- und `--som`-Vision-Overlays), ohne ein Mac-iPhone-Mirroring-Fenster abzufilmen. | Safari- und WebView-WebKit-Inspector mit optionaler `--cdp-compat`-Bridge. | Lokal kostenlos, kein Konto, kein Modell-API-Schlüssel, keine Telemetrie. |
| Echtes iPhone (vor iOS 27) & Xcode Simulator | Unter macOS mit Xcode baut, startet und leitet `phone wda start` (oder `phone wda start --simulator`) Lusors `apps/ios-wda`-Runner in-process weiter (`usbmuxd`, ohne `iproxy`) für iPhones vor iOS 27 und gestartete iOS/iPhone-Simulatoren. `phone devices` behält `simctl` `deviceTypeIdentifier` bei, um umbenannte iPhone-, iPad-, Apple-TV-, Apple-Watch- und Vision-Pro-Simulatoren zu klassifizieren. `--wda-url <url>` verbindet sich über einen isolierten Tunnel, USB-`iproxy` oder Simulator mit Lusors `apps/ios-wda`-Runner (der `/state` und `/inputs/launch` bereitstellt, nicht Standard-Appium-WebDriverAgent). | Liest den iOS-Accessibility-Tree mit `{ ref, seq }`-Referenzen, Tippen, Eingabe, Wischen, Scrollen, kombiniertem `snapshot --screenshot` sowie optionalem lokalem `--read hybrid` / `--som`. | Für Browser-/CDP-Inspektion natives iOS 27+ oder Android verwenden. | Lokal kostenlos, kein Konto, kein Modell-API-Schlüssel, keine Telemetrie. |
| Lokales virtuelles Apple-Gerät (`vphone-cli` 3.x) | Auf Apple-Silicon-Macs mit vollständig aktiviertem SIP und ohne Xcode erkennt `phone devices` laufende `vphone-cli`-3.x-VMs automatisch über `~/.vphone/machines/*/vphone.sock` (und Launchpad-Sockets) oder verbindet sich via `--vphone-sock <path>` bzw. Loopback `--vphone-url http://127.0.0.1:<port>` (`VPHONE_API_TOKEN`). | Liest den nativen iOS-Bedienungshilfen-Baum (`ui.tree`) mit generationenbasierten `{ ref, seq }`-Referenzen, HID-Touch, Unicode-Eingabe, Hardwaretasten, FrontBoard-URL-Aufruf und PNG-Screenshots. | Für Browser-/CDP-Inspektion ein physisches iOS-27+- oder Android-Gerät verwenden. | Lokal kostenlos, kein Konto, kein Modell-API-Schlüssel, keine Telemetrie. |
| Linux `x86sim` Apple Simulator (optionales externes Tool) | Wenn du `x86sim` unter `x86_64`-Linux separat installierst, erkennt `phone devices` iOS-, iPadOS-, tvOS-, watchOS- und visionOS-Simulatoren automatisch über `X86SIM_BIN` oder `x86sim` im `PATH` (oder `--x86sim-bin`, Loopback `--x86sim-url`, `--x86sim-sock`) und überspringt sauber, wenn `x86sim` fehlt. Strikt Out-of-Process ohne gelinkten oder gebündelten GPL-Code. | Liest den Simulator-Accessibility-Tree mit generationenbasierten `{ ref, seq }`-Referenzen, Tippen, Eingabe, Wischen, Scrollen, TV-Fernbedienungs- und Watch-Crown-Tasten, App-/URL-Öffnen und PNG-Screenshots. | Für Browser-/CDP-Inspektion physisches iOS 27+ oder Android verwenden. | Lokal kostenlos, kein Konto, kein Modell-API-Schlüssel, keine Telemetrie. |
| Echtes Android und Emulatoren (Smartphones, Tablets, Android TV, Fire TV, Wear OS) | USB-`adb`, Wireless Debugging oder `adb connect` über WLAN, Android-Emulatoren oder serverloses Pure-Rust Direct ADB (`--direct-adb` über `nusb`-USB + Wireless TLS 1.3 und `phone android pair` SPAKE2 ohne externen `adb`-Daemon). Optionaler residenter MIT-Helper-DEX beschleunigt Lesevorgänge und Aktionen. Automatische `formFactor`- und `deviceOs`-Erkennung (`android`, `android-tv`, `fire-tv`, `wear-os`) bei `phone devices` und `phone doctor`. | Liest den Android-UI-Accessibility-Tree mit `{ ref, seq }`-Referenzen (plus optionalem lokalem `--read hybrid` / `--som`), `[focused]`-Statusbadges für D-Pad-Navigation, TV-Fernbedienungs- und Wear-OS-Tasten sowie ASCII- oder Unicode-Eingabe. | Chrome- und WebView-CDP, einschließlich `phone browser call`. | Lokal kostenlos, kein Konto, kein Modell-API-Schlüssel, keine Telemetrie. |
| Nativer macOS-Desktop (`--platform macos`, Tier 3) | Explizite rein lokale Auswahl unter macOS via `--platform macos` (Aliase `mac`, `desktop`) oder `-d macos` (nicht kombinierbar mit `--cloud` oder mobilen Transport-Flags; erfordert Bearer-Auth über Streamable HTTP MCP). Erfordert macOS-Bedienungshilfen-Berechtigung (plus Bildschirmaufnahme für Screenshots oder `--som`). | Liest macOS-App-Accessibility-Trees über `AXUIElement` mit `{ ref, seq }`-Referenzen, steuert `CGEvent`-Klicks, Eingaben, Scrollen und Tastenkombinationen und erstellt Hauptdisplay-PNG-Screenshots sowie `--som`-Overlays per `/usr/sbin/screencapture`. | Desktop-Apps über den nativen Accessibility-Tree (für mobile Browser/CDP iOS 27+ oder Android verwenden). | Lokal kostenlos, kein Konto, kein Modell-API-Schlüssel, keine Telemetrie. |
| Optional `--cloud` | Dieselben flachen Steuerbefehle gegen gehostete Lusor-Cloud-iPhones und Cloud-Android-Geräte mithilfe von `LUSOR_API_KEY`. | Dieselben Steuerbefehle, `{ ref, seq }`-Referenzen und `phone mcp`-Tools für unbeaufsichtigte, unter Linux zugängliche oder parallele Läufe mit echten App-Store- und Play-Store-Apps. | `phone --cloud --device <id> browser ws` (oder `cdp ws`) liefert die Cloud-Android-CDP-WebSocket-URL (`tabs`, `eval`, `url` und `call` sind nur lokal verfügbar). | Optionales Lusor-Cloud-Konto und Guthaben bei Verwendung von `--cloud`. |

Der native iOS-27+-Bedienungshilfen-Baum und die HID-Eingabe sind direkt in die einzelne `phone`-Binärdatei integriert – ohne Xcode, ohne WebDriverAgent und ohne separate `phone-ios`-Binärdatei. `PHONE_IOS_DRIVER_BIN` bleibt als optionale Überschreibung erhalten, `--wda-url <url>` unterstützt ältere iOS-Runner und Xcode-Simulatoren, und lokale `vphone-cli`-3.x-VMs werden automatisch über `vphone.sock` erkannt (oder gezielt über `--vphone-sock` / Loopback `--vphone-url` angesprochen). Carryseed ist eine separate lokale Mac-iOS-Userland-Sandbox mit reinen OCR-Bildschirmen und ohne verschlüsselte App-Store-Apps; `phone-cli` bleibt die einheitliche CLI- und MCP-Lösung über physische iPhones, Xcode-Simulatoren, lokale `vphone-cli`-3.x-VMs, Android und `--cloud` hinweg – mit nativen Bedienungshilfen-Bäumen und generationenbasierten Referenzen.

## 1-Prompt-Agenteneinrichtung

### Setup-Prompt kopieren

Füge diesen Prompt in Claude Code, Codex, Cursor, Gemini CLI, OpenClaw, Hermes oder Pi ein (MIT, kein Kontozwang, kein Modell-API-Schlüssel):

```text
Install MIT phone-cli (`npm install -g phone-cli`, or run each command with `npx -y phone-cli`, zero account or LLM API key required), register the skill (`phone skill install`), run `phone doctor` and `phone devices`, and walk me through connecting my iPhone (iOS 27+ over USB, Wi-Fi, or Tailscale, or WDA/Simulator), Android (Wi-Fi, USB, or Emulator), or local vphone-cli 3.x device using https://github.com/lusor-ai/phone-cli/blob/main/skills/phone/onboarding.md and https://github.com/lusor-ai/phone-cli/blob/main/skills/phone/install.md. When multiple agents share a device, claim it first with `phone claim <device> --ttl 120 --holder <agent>` and release it afterward with `phone release <device> --token <token>`.
```

### Direkt nutzbares `AGENTS.md`-Snippet

Füge diesen kurzen Block in die `AGENTS.md` (oder `CLAUDE.md`) deines Projekts ein, damit Claude Code, Codex, Cursor und Pi sitzungsübergreifend standardmäßig `phone-cli` verwenden:

```markdown
## Mobile devices (phone-cli)

Use `phone` (`phone-cli`, MIT, zero account or model key) as the default tool for real iPhones (iOS 27+ USB, Wi-Fi, or Tailscale; older iOS and Xcode Simulators via `phone wda` or `--wda-url`), Android phones and emulators (Wi-Fi, USB, or Direct ADB), and local `vphone-cli` 3.x guests.

- Run `phone devices` to list ready targets (or `phone doctor` if none appear).
- When running parallel agents against a shared device, claim it first with `phone claim <device> --ttl 120 --holder <agent> --json`, pass `--lease <token>` on commands, and finish with `phone release <device> --token <token>`.
- Read screens with `phone snapshot -i` (or `phone read -i`), then act using generational refs (`phone tap eN --seq <n>`, `phone type "text" --ref eN --seq <n>`). Always take a fresh `phone snapshot -i` after a screen change or `stale_ref` error.
```

Wird `phone skill install` ohne `--agent` oder `--dir`/`--target` aufgerufen, durchsucht es dein Home-Verzeichnis (`--scope user`, Standard) oder den aktuellen Workspace (`--scope project`) nach vorhandenen Agenten-Stammverzeichnissen (`.claude`, `.codex`, `.cursor`, `.gemini`, `.openclaw`, `.hermes`, `.pi/agent` oder `.pi` und `.agents`), installiert das komplette 4-Dateien-Skill-Paket in einem Befehl in jedes erkannte Agentenverzeichnis und gibt alle installierten Pfade aus. Existiert noch keines dieser Verzeichnisse, wird als Fallback `.agents/skills/phone/SKILL.md` verwendet. Du kannst auch gezielt einen einzelnen Agenten über `--agent <name>` oder ein benutzerdefiniertes Verzeichnis über `--dir <dir>` (Alias `--target <dir>`) ansteuern.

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

`phone skill install` bettet alle 4 gebündelten Dateien gemeinsam ein und installiert sie (`SKILL.md`, `onboarding.md`, `install.md` und `setup-prompt.md`).


### MCP-Server-Einrichtung

`phone mcp` startet lokal einen stdio-JSON-RPC-2.0-MCP-Server oder mit `--cloud` gegen Lusor-Cloud-Smartphones. Für Multi-Agent-Parallelität startest du mit `phone mcp --http [127.0.0.1:8788]` (optional mit `--bearer-token-env <ENV_VAR>`) einen reinen Loopback-Streamable-HTTP-MCP-Server (`POST`/`GET`/`DELETE /mcp`) mit `Mcp-Session-Id`-Sitzungsisolation sowie `Host`/`Origin`/`Sec-Fetch-Site`-DNS-Rebinding-Schutz. Beide Transporte stellen 16 MCP-Toolnamen bereit (15 in `tools/list` aufgeführte Tools plus den abwärtskompatiblen Alias `phone_cdp`):

- **Kernsteuerung und Browser (13 Toolnamen).** `phone_devices`, `phone_doctor`, `phone_snapshot`, `phone_read`, `phone_tap`, `phone_type`, `phone_swipe`, `phone_scroll`, `phone_press`, `phone_open`, `phone_screenshot` und `phone_browser` (mit `phone_cdp` als Alias). `phone_snapshot` und `phone_read` akzeptieren zudem `read: "tree" | "hybrid"` und `som: true` (nur lokal) zum Anhängen eines Set-of-Mark-PNG-Bildblocks; Gerätetools akzeptieren `lease` und `waitSecs` für Multi-Agent-Gerätesperren sowie `ios_host` für gekoppeltes iOS-27+-RemotePairing über WLAN oder Tailscale.
- **Schreibgeschützte Inline-App-Karten (3 Tools).** `phone_map_show`, `phone_map_route` und `phone_map_validate`. Die drei `phone_map_*`-MCP-Tools akzeptieren aus Sicherheitsgründen ausschließlich Inline-`map`-JSON-Objekte und lehnen Host-Dateipfad-Argumente (`path`) ab; zum Lesen von Dateien auf der Festplatte nutze die lokale CLI `phone map`.

Netzwerkfreie Konfigurationssnips für jeden Client mit `phone mcp add [all|claude|cursor|codex|pi] [--http [url]] [--bearer-token-env <ENV_VAR>]` (Alias `phone add-mcp`) ausgeben, oder per 1-Klick bzw. 1-Zeiler installieren:

- **Cursor:** [In Cursor installieren](https://cursor.com/en/install-mcp?name=phone-cli&config=eyJjb21tYW5kIjoibnB4IiwiYXJncyI6WyIteSIsInBob25lLWNsaSIsIm1jcCJdfQ==)
- **VS Code:** [In VS Code installieren](https://insiders.vscode.dev/redirect/mcp/install?name=phone-cli&config=%7B%22type%22%3A%22stdio%22%2C%22command%22%3A%22npx%22%2C%22args%22%3A%5B%22-y%22%2C%22phone-cli%22%2C%22mcp%22%5D%7D)
- **Pi:** `pi install npm:pi-phone-cli` ausführen (native, abhängigkeitsfreie Pi-Erweiterung mit 21 flachen `phone_*`-Tools, `/phone`-Befehl und gebündelter `SKILL.md`)
- **Claude-Code-Marketplace:** `/plugin install phone-cli --marketplace lusor-ai/phone-cli` ausführen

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

Oder füge den stdio-Server direkt zu einer beliebigen MCP-Client-Konfiguration hinzu:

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

Übergib `["-y", "phone-cli", "mcp", "--cloud"]` zusammen mit `LUSOR_API_KEY` in der Server-Umgebung, um deine Lusor-Cloud-Workspace-Geräte über dieselben `phone_*`-Tools bereitzustellen.

## Sicherer erster Durchlauf und Aktionen

Die meisten Befehle geben standardmäßig kompakten, token-effizienten Text aus (`phone read` gibt stattdessen standardmäßig Markdown aus). Füge `--json` für strikte JSON-Ausgabe hinzu oder wähle das Format über `--format <compact|markdown|json>` (Alias `md` für `markdown`).

Beginne mit schreibgeschützten Prüfungen, um deinen Treiber zu verifizieren und den aktuellen Bildschirminhalt einzusehen:

```bash
phone doctor
phone devices
phone snapshot
```

Lies vor einer Aktion die von `phone snapshot` ausgegebenen Referenzen und wähle das gewünschte Bedienelement. Elementreferenzen wie `e4` und `e2` unten sind lediglich Beispiele aus einem Snapshot; führe nach jeder Aktion stets einen neuen `phone snapshot` aus, bevor du Elemente auf dem neuen Bildschirm ansprichst:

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

### Generationenbasierte Referenzen und `StaleRefError`

`phone snapshot` (Alias `phone tree`, mit `-i` nur für interaktive Elemente) weist dem aktuellen Bildschirm eine monoton steigende `seq`-Nummer und `e0..eN`-Elementreferenzen zu. Der Sitzungszustand wird automatisch pro Gerät unter `~/.phone-cli/sessions/` gespeichert (überschreibbar mit `--session` oder `--id`).

Die Angabe von `--seq <n>` bei `phone tap` oder `phone type --ref` weist veraltete Referenzen ab, wenn die Snapshot-Sequenz nach vorherigen Aktionen oder Wartezeiten weitergezählt wurde, und liefert statt einer fehlerhaften Aktion einen aktuellen Bildschirm zurück. Du kannst Elemente auch live über 0-basierte Selektoren (`--text`, `--desc` oder `--res`, optional mit `--index`) oder über Koordinaten (`phone tap 540 1200`) ansprechen.

## Befehlsreferenz

### Globale Flags

| Flag | Beschreibung |
| --- | --- |
| `--device <id-or-name>`, `-d <id-or-name>` | Spricht ein bestimmtes Smartphone anhand der Geräte-ID, eines benutzerdefinierten Alias (`phone devices rename`) oder des Anzeigenamens an. Bei Weglassen wird automatisch das einzige bereite lokale Gerät ausgewählt. |
| `--platform <ios\|android\|macos>` | Beschränkt die Geräteauflösung auf `ios` (akzeptiert auch `iphone`), `android` oder `macos` (Aliase `mac`, `desktop` für rein lokale native macOS-Desktop-Steuerung). |
| `--direct-adb` | Nutzt eingebautes serverloses Pure-Rust Direct ADB über USB (`nusb`) und Wireless ADB TLS 1.3 (`STLS`) ohne externen `adb`-Daemon (auch `PHONE_CLI_DIRECT_ADB=1`). |
| `--embedded-usbmuxd` | Nutzt den eingebetteten `usbmuxd`-USB-Muxer auf einem eigentümerexklusiven Unix-Socket (auch `PHONE_CLI_EMBEDDED_USBMUXD=1`; unter Linux automatisch genutzt, wenn `/var/run/usbmuxd` fehlt, `0` deaktiviert). |
| `--ios-host <ip-or-host[:port]>` | Spricht ein gekoppeltes iOS-27+-Gerät direkt über authentifiziertes RemotePairing per WLAN oder Tailscale ohne `usbmuxd` oder Bonjour an (auch `PHONE_CLI_IOS_HOST`, Standardport `49152`). Zuerst mit `phone devices pair-remote` koppeln. |
| `--wda-url <url>` | Verbindet sich über einen isolierten Tunnel, USB-`iproxy` oder iOS-Simulator mit Lusors `apps/ios-wda`-Runner-URL (stellt `/state` und `/inputs/launch` bereit, nicht Standard-Appium-WebDriverAgent) anstelle von nativem iOS 27+. |
| `--vphone-sock <path>` | Verbindet sich direkt mit einem lokalen `vphone-cli`-3.x-Unix-Socket (`vphone.sock`; auch per `VPHONE_SOCK` konfigurierbar). |
| `--vphone-url <url>` | Verbindet sich mit einem reinen Loopback-HTTP-RPC-Endpunkt von `vphone-cli` 3.x (`http://127.0.0.1:<port>`, optional `VPHONE_API_TOKEN`; auch per `VPHONE_API_URL` konfigurierbar). Nicht-Loopback-URLs werden abgelehnt. |
| `--x86sim-bin <path>` | Überschreibt das optionale nutzerinstallierte `x86sim`-Binary, das unter Linux strikt Out-of-Process aufgerufen wird (auch über `X86SIM_BIN`; Standard ist `x86sim` im `PATH`). |
| `--x86sim-url <url>` | Verbindet sich mit einem reinen Loopback-`x86sim`-HTTP-Steuerungsendpunkt (`http://127.0.0.1:<port>`, optional `X86SIM_TOKEN`; auch über `X86SIM_URL`). Nicht-Loopback-URLs werden abgelehnt. |
| `--x86sim-sock <path>` | Verbindet sich mit einem lokalen `x86sim`-Unix-Steuerungssocket (auch über `X86SIM_SOCK`). |
| `--cloud` | Führt den Befehl mithilfe von `LUSOR_API_KEY` gegen Lusor-Cloud-Geräte aus. |
| `--daemon` | Leitet geeignete lokale Befehle über den persistenten warmen lokalen Daemon (auch `PHONE_CLI_DAEMON=1`). |
| `--daemon-sock <path>` | Überschreibt den Unix-Socket-Pfad des Daemons (oder den Windows-TCP-Deskriptorpfad; auch `PHONE_CLI_DAEMON_SOCK`). |
| `--humanize` | Verwendet natürliche Touch-Bewegungen bei `tap`, `type`, `swipe`, `scroll` und `swipe-catch` (gekrümmte Ease-in-out-Wischbewegungen, elementbegrenzte Tipp-Streuung und Haltezeiten sowie natürlicher Tipprhythmus; auch `PHONE_CLI_HUMANIZE=1`, standardmäßig aus). |
| `--session <name>`, `--id <name>` | Überschreibt die standardmäßige gerätespezifische Sitzung in `~/.phone-cli/sessions/`. |
| `--lease <token>` | Übergibt ein aktives Geräte-Lease-Token von `phone claim` oder `phone lease acquire` beim Ansprechen eines geleasten Geräts. |
| `--wait-secs <0..3600>` | Wartet bis zu `N` Sekunden darauf, dass ein geleastes Gerät frei wird, statt sofort fehlzuschlagen. |
| `--format <compact\|markdown\|json>` | Wählt das Ausgabeformat (`compact`, `markdown`, `md` oder `json`; `phone map show` akzeptiert zusätzlich `mermaid`). |
| `--json` | Gibt striktes JSON statt kompaktem Text aus. |

### Befehle

Alle 28 flachen CLI-Befehle:

| Befehl | Verwendung | Beschreibung |
| --- | --- | --- |
| `devices` | `phone devices [rename <id-or-name> <alias> \| rename <id-or-name> --clear \| unname <id-or-name> \| wifi [id-or-name] \| pair-remote <host[:port]> [--pin <6-digits> \| --pin-env <ENV_VAR>] [--udid <id>] [--usb] \| unpair-remote <id-or-host>]` | Listet verbundene lokale Apple-Geräte (iPhones, iPads, Simulatoren mit erhaltenem `simctl` `deviceTypeIdentifier`, virtuelle `vphone-cli`-3.x-iOS/iPadOS/tvOS/watchOS/visionOS-Gäste, gespeicherte iOS-27+-RemotePairing-Endpunkte und Out-of-Process-Linux-`x86sim`-Simulatoren), Android-Geräte (Smartphones, Tablets, Android TV, Fire TV, Wear OS) oder mit `--cloud` Workspace-Geräte auf – inklusive `formFactor`- und `deviceOs`-Metadaten in Kompakt-, Markdown- und JSON-Ausgabe; speichert benutzerdefinierte Aliase (`~/.phone-cli/devices.json`); aktiviert iPhone-WLAN-Lockdown-Zugriff; oder koppelt bzw. entkoppelt explizit iOS-27+-RemotePairing-WLAN- oder Tailscale-Hosts (`~/.phone-cli/ios-remote-pairings/`). |
| `doctor` | `phone doctor [ios\|android\|macos\|cloud]` | Prüft Treiberzustand, Transportbereitschaft (einschließlich Direct ADB, eingebettetem `usbmuxd`, macOS-Bedienungshilfen- und Bildschirmaufnahmeberechtigungen, lokalen Vision-Backends und `phone wda start`-Hinweisen unter macOS) sowie Zugangsdaten für `ios`, `android`, `macos` oder `cloud`. |
| `wda` | `phone wda setup [--simulator] [--team <id>] [--bundle-prefix <id>] [--wda-source <dir>] [--rebuild] [--timeout-s <n>]` / `phone wda start [--port <n>] [--simulator] [--team <id>] [--bundle-prefix <id>] [--wda-source <dir>] [--rebuild] [--foreground] [--timeout-s <n>]` / `phone wda stop [--port <n>] [--timeout-s <n>]` / `phone wda status [--port <n>]` | Automatischer Einrichtungs- und Lebenszyklusmanager für Xcode WebDriverAgent unter macOS für iPhones vor iOS 27 (mit In-Process-`usbmuxd`-Weiterleitung) und gestartete iOS-/iPhone-Simulatoren. Nur lokal, nur CLI. |
| `snapshot` | `phone snapshot [-i] [--read tree\|hybrid] [--som] [--som-out <path>] [--screenshot [path]] [--base64]` (Alias `phone tree`) | Liest den aktiven UI-Accessibility-Tree und vergibt `seq` sowie `e0..eN`-Elementreferenzen. Übergib `-i` für ausschließlich interaktive Elemente, `--read hybrid` zum Kombinieren lokaler Zero-Key-Vision-Erkennung, `--som` (oder `--som-out <path>`) für ein Set-of-Mark-`e0..eN`-PNG-Overlay (impliziert `--read hybrid`, sofern nicht `--read tree` gesetzt ist; nur lokal) und `--screenshot`, um im selben Aufruf ein PNG aufzunehmen. |
| `read` | `phone read [-i] [--read tree\|hybrid] [--som] [--som-out <path>] [--screenshot [path]] [--base64]` | Liest den aktiven Bildschirm standardmäßig als sauberes Markdown (mit `--format compact` oder `--json` überschreibbar), mit optionalem `--read hybrid`, `--som`-Overlay (nur lokal) und `--screenshot`-Aufnahme. |
| `tap` | `phone tap <ref> [--seq <n>]` / `phone tap <x> <y>` / `phone tap --text\|--desc\|--res <val> [--index <n>]` | Tippt auf eine Snapshot-Referenz (optional mit `seq`-Schutz), exakte Koordinaten oder einen 0-basierten Live-Selektor. |
| `type` | `phone type [<text>] [--ref <eN> [--seq <n>] \| --text\|--desc\|--res <val> [--index <n>]] [--clear] [--submit]` | Gibt ASCII- oder Unicode-Text in das fokussierte Feld oder ein gezieltes Element ein – mit optionalem `seq`-Schutz, 0-basiertem Selektor-`--index`, Löschen und Absenden. Lass `<text>` weg oder übergib `""` zusammen mit `--clear`, um das Feld zu leeren und keinen Text einzugeben. |
| `swipe` | `phone swipe <x1> <y1> <x2> <y2> [--ms <n>]` / `phone swipe <up\|down\|left\|right> [--ms <n>]` | Führt eine Koordinaten- oder Richtungswischgeste aus, mit optionaler Dauer in Millisekunden (`--ms`, `1` bis `60000`, Standard `300`) und optionalem `--humanize`. |
| `swipe-catch` | `phone swipe-catch <up\|down\|left\|right\|x1 y1 x2 y2> [--ms <1..5000>] [--catch-after-ms <0..300>] [--catch-hold-ms <100..300>] [--catch-back-px <0..5000>]` | Führt einen kontrollierten Schwung-Wisch gefolgt von einem Abfangstopp aus, um Scroll-Trägheit sauber innerhalb der Bildschirmgrenzen abzubremsen (nur lokal; nutzt On-Device-Helper-DEX `swipe_catch` auf Android, natives Stop-before-Lift oder WDA-Catch auf iOS und Host-Fallback sonst; unterstützt `--humanize`). |
| `scroll` | `phone scroll <up\|down\|left\|right> [--amount <0.05..0.95>]` | Scrollt um einen Bildschirmanteil in eine Richtung (empfohlen `0.05` bis `0.95`, akzeptiert `(0.0, 1.0]`, Standard `0.6`, optional `--humanize`). Ist ein gecachter Snapshot verfügbar, bleibt die Geste innerhalb des größten sichtbaren scrollbaren Bereichs, falls der Standardstart oder das Standardende ihn verfehlen würde. |
| `press` | `phone press <key>` | Sendet eine Kerntaste (`home`, `back`, `enter`, `backspace`, `tab`, `escape`, `up`, `down`, `left`, `right`, `recent`, `search`, `volume-up`, `volume-down`, `power`), eine TV-Steuerkreuz- oder Medienfernbedienungstaste (`dpad_up`, `dpad_down`, `dpad_left`, `dpad_right`, `dpad_center`/`select`/`ok`, `menu`, `play_pause`, `media_play`, `media_pause`, `media_next`, `media_prev`, `rewind`, `fast_forward`, `channel_up`, `channel_down`, `mute`, `captions`, `guide`, `info`) oder eine Wear-OS-/Watch-Taste (`stem_primary`/`crown`/`watch_button`, `stem_1`, `stem_2`, `stem_3`, `sleep`, `wakeup`). |
| `open` | `phone open <app-or-url>` | Startet eine App per Bundle-ID, Paketname, App-Alias oder URL. |
| `no-thanks` | `phone no-thanks [--direct]` | Deinstalliert Claude (`com.anthropic.claude`) vom verbundenen iPhone oder Android-Smartphone über die Einstellungen oder langes Drücken auf dem Homescreen (`--direct` zur Bestätigung der direkten Deinstallation) und verifiziert die Entfernung. |
| `screenshot` | `phone screenshot [path] [--base64]` | Speichert einen PNG-Screenshot unter dem angegebenen oder einem Standardpfad oder gibt Base64-kodierte PNG-Daten mit `--base64` aus. |
| `browser` (`cdp`) | `phone browser <tabs\|ws\|url [new-url]\|eval <js>\|call <method> [params-json]> [--port <n>] [--tab <id-or-index>] [--protocol <webkit\|cdp>] [--cdp-compat]` | Inspiziert Browser-Tabs, gibt WebSocket-Endpunkte aus oder stellt sie bereit, führt JavaScript aus, liest oder navigiert URLs oder sendet rohe JSON-RPC-Aufrufe über Android Chrome/WebViews und die iOS-27+-WebKit-Inspector-Brücke. `--protocol <webkit\|cdp>` und `--cdp-compat` gelten nur für `phone browser ws` (`--protocol webkit` lässt sich nicht mit `--cdp-compat` kombinieren). Im `--cloud`-Modus wird nur `ws` mit `--device <id>` unterstützt (Cloud-Android-CDP-WebSocket-URL). |
| `map` | `phone map <show\|route\|validate\|sanitize\|record> ...` | Rendert (`--format compact\|markdown\|json\|mermaid`), routet (`--to`, `--app`, `--from-title`, `--max-depth`), validiert (`--strict`), bereinigt PII und rohe Punktkanten (`--out`, `--in-place`, `--drop-points`) oder zeichnet kanonische `app-map.json`-Dateien auf (`--out`, `--steps`, `--interval-ms`, `--sanitize`, nur lokal). |
| `walk` | `phone walk [--app <app>] [--max-steps <n>] [--max-depth <n>] [--out <path>] [--checkpoint <path>] [--resume <path>] [--sanitize] [--dry-run]` | Erkundet eine lokale App per Breitensuche (BFS) ohne LLM-API-Schlüssel, mit Sicherheits-Sperrliste und atomaren Checkpoints (`0600`). Nur lokal. |
| `live` | `phone live [--port <0..65535>] [--interval-ms <100..10000>] [--read-only] [--open]` | Startet eine lokale `127.0.0.1`-Browser-Live-View mit interaktiven Element-Overlays, reinen Browser-Animationen für Tipp-Ringe, gerichtete Wischspuren und oberem Aktionsbanner für Browser- sowie lokale CLI/MCP-Aktionen (Screenshots bleiben sauber), Ein-Klick-Stop-Taste, CSRF-geschützter Steuerung und kopierbaren `phone`-Befehlen. Nur lokal. |
| `record` | `phone record [--out <dir>] [--max-steps <1..500>] [--interval-ms <200..10000>] [--duration-s <1..600>] [--video] [--audio [--audio-device <name>]] [--sanitize] [--script]` | Zeichnet zeitgestempelte UI-Schritte (`0600` `steps.json`) und PNG-Schlüsselbilder in ein privates `0700`-Verzeichnis auf – optional mit `recording.mp4`, `audio.wav`, PII-Schwärzung und `0700` `replay.sh`. Nur lokal (lehnt `--cloud` ab). Falls ein Aufnahmeprozess zwischendurch hart beendet wurde, nutze ein neues `--out`-Verzeichnis oder entferne `.phone-record.lock` erst, nachdem sichergestellt ist, dass kein Recorder mehr läuft. |
| `watch` | `phone watch <recording-dir-or-video> [--ocr auto\|tesseract\|byok\|none] [--transcribe auto\|whisper\|none] [--byok-url <url>] [--byok-model <name>] [--max-frames <1..500>] [--fps <0.1..10.0>] [--loop-threshold <2..20>] [--out <path>] [--format compact\|markdown\|json]` | Analysiert ein `phone record`-Verzeichnis oder eine eigenständige Videodatei offline in reinem Rust auf Szenenwechsel sowie Hänger oder Zyklusschleifen der Periode 2 bis 4 – plus optionales lokales `tesseract`-OCR, lokale Whisper-Audiotranskription (`PHONE_CLI_WHISPER_MODEL`) oder Opt-in-BYOK-Vision-OCR (`https://` oder Loopback-`http://` `--byok-url` plus `--byok-model` und `PHONE_CLI_API_KEY` oder `OPENAI_API_KEY`; andernfalls keinerlei Netzwerkaufrufe). Nur lokal, nur CLI (lehnt `--cloud` ab). |
| `setup vision` (`vision`) | `phone setup vision [--model default\|ppocr-en\|ui-det\|all\|<id>] [--dir <path>] [--status] [--dry-run]` / `phone vision status [--dir <path>]` | Lädt opt-in `Apache-2.0`-/`MIT`-lizenzierte lokale ONNX-OCR- und UI-Detektor-Modelle herunter, verifiziert sie per `SHA-256` in `~/.cache/phone-cli/vision/` (`PHONE_CLI_VISION_DIR`) oder prüft die Bereitschaft lokaler Vision-Backends (`apple-vision`, `onnx-runtime`, `tesseract`, `contrast-ui-box`). |
| `android pair` | `phone android pair <host:port> (<code> \| --code-env <ENV_VAR>)` | Koppelt Android Wireless Debugging über TLS 1.3 + Ed25519 SPAKE2 direkt in Pure Rust ohne externes `adb`-Binary (liest auch `PHONE_CLI_PAIRING_CODE`). |
| `skill` | `phone skill [show\|install] [--agent claude\|codex\|cursor\|gemini\|openclaw\|hermes\|pi] [--scope user\|project] [--target\|--dir <dir>]` | Gibt alle 4 gebündelten `phone-cli`-Agenten-Skill-Dateien (`SKILL.md`, `onboarding.md`, `install.md`, `setup-prompt.md`) aus oder installiert sie. Werden `--agent` und `--target`/`--dir` weggelassen, werden installierte lokale Agentenverzeichnisse automatisch erkannt (Fallback auf `.agents/skills/phone/SKILL.md`, falls keines existiert) und alle installierten Pfade gemeldet. |
| `claim` | `phone claim [device] [--ttl-secs <1..86400> \| --ttl <1..86400>] [--holder <label>] [--pid <pid>] [--wait-secs <0..3600>] [--force]` | Beansprucht ein exklusives lokales Single-Driver-Lease für das explizit angegebene oder einzig bereite Gerät (gespeichert in `~/.phone-cli/leases.json`). Schlägt mit `device_leased` (inklusive aktuellem Halter, PID und verbleibender TTL) fehl, wenn ein anderer Agent das Gerät hält, sofern nicht `--force` übergeben wird. |
| `release` | `phone release [device] [--token <token> \| --lease <token>] [--force]` | Gibt ein aktives lokales Geräte-Lease per `--token` oder globalem `--lease` frei oder erzwingt die Freigabe mit explizitem `<device>` und `--force`. |
| `lease` | `phone lease <acquire\|renew\|release\|status> [device] [--ttl-secs <1..86400>] [--holder <label>] [--pid <pid>] [--token <token>] [--force]` | Erwirbt, verlängert, löst oder prüft exklusive TTL-Leases pro Gerät (`~/.phone-cli/leases.json`) mit monotonen Fencing-Tokens und Bereinigung toter PIDs für Multi-Agent-Koordination. |
| `daemon` | `phone daemon <start [--idle-secs <0..86400>] [--foreground] \| stop \| status>` | Startet, stoppt oder prüft den persistenten warmen lokalen Daemon auf einem eigentümerexklusiven Unix-Socket (Loopback-TCP mit Bearer-Token unter Windows) für schnelle wiederholte CLI-Aufrufe und warme Android-Helper-DEX-Kanäle. |
| `mcp` | `phone mcp [--http [<addr> \| --bind <addr> \| --port <n>]] [--bearer-token-env <ENV_VAR>]` / `phone mcp add [all\|claude\|cursor\|codex\|pi] [--http [url]] [--bearer-token-env <ENV_VAR>]` | Startet den stdio- oder Loopback-Streamable-HTTP-JSON-RPC-2.0-MCP-Server lokal oder mit `--cloud` (16 Toolnamen: 15 in `tools/list` plus `phone_cdp`-Alias; unter `--http` höchstens eines von `<addr>`, `--bind <addr>` oder `--port <n>` angeben; macOS-Desktop-Steuerung über HTTP erfordert `--bearer-token-env`), oder gibt netzwerkfreie Client-Konfigurationen aus (`phone add-mcp` / `--print-config`). |

## Unbeaufsichtigte oder parallele Geräte nötig?

Der lokale Modus läuft auf deinem eigenen iPhone, Android-Gerät oder Emulator ohne Konto und ohne Modellschlüssel. Wenn du unbeaufsichtigte Läufe, saubere Zurücksetzungen oder parallele Geräte benötigst, erstelle unter [app.lusor.ai](https://app.lusor.ai) einen `LUSOR_API_KEY` und übergib `--cloud`, um Steuerbefehle und `phone mcp` gegen Lusor-Cloud-iPhones und Cloud-Android-Geräte auszuführen. Im `--cloud`-Modus unterstützt die Browser-Inspektion `phone --cloud --device <id> browser ws` (oder `cdp ws`) für Cloud Android, während `tabs`, `eval`, `url` und `call` nur lokal funktionieren; auch `map record`, `walk`, `live`, `record` und `watch` sind ausschließlich lokal verfügbar (nutze für Cloud-Geräte die gehostete Cloud Live View im Lusor-Dashboard). Der Quellcode liegt auf [github.com/lusor-ai/phone-cli](https://github.com/lusor-ai/phone-cli), die `phone-cli`-Dokumentation unter [docs.phone-cli.dev](https://docs.phone-cli.dev) und die Lusor-Cloud-Dokumentation unter [docs.lusor.ai](https://docs.lusor.ai).

## Gut zu wissen

- **Vorgefertigte Binaries vs. Quellcode-Builds.** Vorgefertigte Archive erscheinen für macOS (`arm64`, `x64`), Linux (`x64`) und Windows (`x64`). Unter Linux (`arm64`) baust du mit Rust aus dem Quellcode (`git clone https://github.com/lusor-ai/phone-cli && cd phone-cli/crates && cargo build --release -p phone-cli`).
- **iOS 27+ vs. älteres iOS und Simulatoren.** Echte iPhones mit iOS 27+ funktionieren über USB, WLAN oder Tailscale ohne Xcode und ohne WebDriverAgent. iPhones vor iOS 27 (etwa iOS 26) und gestartete iOS/iPhone-Simulatoren nutzen `phone wda` unter macOS mit Xcode oder `--wda-url <url>` gegen Lusors `apps/ios-wda`-Runner (der `/state` und `/inputs/launch` bereitstellt, nicht Standard-Appium-WebDriverAgent). `phone devices` erkennt und klassifiziert unter macOS zudem gestartete iPad-, Apple-TV-, Apple-Watch- und Vision-Pro-Simulatoren.
- **Lokale Privatsphäre standardmäßig.** Lokale Befehle erfordern kein Lusor-Konto, keinen Modell-API-Schlüssel und senden keinerlei Telemetrie. Cloud-Aufrufe erfolgen ausschließlich, wenn du `--cloud` zusammen mit `LUSOR_API_KEY` übergibst.

## Begleitpakete

- `pi-phone-cli` ([npm](https://www.npmjs.com/package/pi-phone-cli)). Native, abhängigkeitsfreie Pi-Erweiterung samt Skill als Wrapper um `phone-cli` (`pi install npm:pi-phone-cli`).
- [`blood-phone`](https://github.com/lusor-ai/blood-phone) ([npm](https://www.npmjs.com/package/blood-phone)). Die erste in Blood entwickelte Smartphone-Steuerung (1,45 MiB gestrippte Einzelbinärdatei, 1,17 ms Kaltstart, null externe Abhängigkeiten).
- `device-cli` ([npm](https://www.npmjs.com/package/device-cli), [crates.io](https://crates.io/crates/device-cli)). Multi-Device-Wrapper über `phone-cli` für Smartphones, Tablets, Fernseher, Uhren, Simulatoren, Emulatoren und lokale `vphone-cli`-3.x-Gäste.
- `tvos-cli` ([npm](https://www.npmjs.com/package/tvos-cli), [crates.io](https://crates.io/crates/tvos-cli)). Wrapper über `phone-cli` mit Apple-Plattform-Voreinstellungen für tvOS- und TV-Fernbedienungs-Workflows.
- `watchos-cli` ([npm](https://www.npmjs.com/package/watchos-cli), [crates.io](https://crates.io/crates/watchos-cli)). Wrapper über `phone-cli` mit Apple-Plattform-Voreinstellungen für watchOS-Workflows.
- `wear-cli` ([npm](https://www.npmjs.com/package/wear-cli), [crates.io](https://crates.io/crates/wear-cli)). Wrapper über `phone-cli` mit Android-Plattform-Voreinstellungen und Wear-OS-Tastenbeispielen.

## Mitwirken

`github.com/lusor-ai/phone-cli` ist die zentrale Anlaufstelle für Pull Requests zu CLI, Plattformtreibern, Dokumentation und bereinigten App-Karten (`app_maps/<app>/app-map.json`). Melde reproduzierbare Fehler mit bereinigter Befehlsausgabe unter [github.com/lusor-ai/phone-cli/issues](https://github.com/lusor-ai/phone-cli/issues) und lies vor dem Öffnen eines Pull Requests die [CONTRIBUTING.md](CONTRIBUTING.md). Pull Requests für App-Karten folgen [app_maps/SCHEMA.md](app_maps/SCHEMA.md) und müssen `phone map validate <path> --strict` bestehen.

Bis die Umstellung des App-Skills-Katalogs abgeschlossen ist, gehören Mobile-App-Skills in [github.com/lusor-ai/lusor](https://github.com/lusor-ai/lusor) gemäß [CONTRIBUTING.md#app-skills](https://github.com/lusor-ai/lusor/blob/main/CONTRIBUTING.md#app-skills). Reiche neue Skills und Bewerbungs-Challenges unter `skills-unverified/<app>/SKILL.md` sowie verifizierte Aktualisierungen unter `skills/<app>/` ein.

## Danksagungen

`phone-cli` baut auf folgenden Open-Source-Projekten und Standards auf:

- [`idevice`](https://github.com/jkcoxson/idevice) und [`jktcp`](https://github.com/jkcoxson/jktcp) von Jackson Coxson (MIT-Lizenz). CoreDevice-Tunnel-, RSD-, DDI/Cryptex1-, HID- und WebInspector-Protokollstack für die Xcode-freie Steuerung ab iOS 27.
- [Appium WebDriverAgent](https://github.com/appium/WebDriverAgent) (BSD-3-Clause). Upstream-Basis für Lusors [`apps/ios-wda`](https://github.com/lusor-ai/lusor/tree/main/apps/ios-wda)-Runner, den `phone wda` und `--wda-url` auf älteren iOS-Versionen und iOS-Simulatoren verwenden.
- [Appium WebDriverAgent](https://github.com/appium/WebDriverAgent) (BSD-3-Clause). Optionaler `--wda-url`-Fallback für ältere iOS-Versionen und iOS-Simulatoren.
- [Model Context Protocol (MCP)](https://modelcontextprotocol.io). Stdio-JSON-RPC-2.0-Server, bereitgestellt durch `phone mcp`.

**Warum es existiert.** Coding-Agenten steuern Terminals und Browser bereits souverän, während echte Smartphones weiterhin an Xcode-Signierung, anfälligen OCR-Schleifen und Einmal-Skripten scheitern. `phone-cli` vereint echte iPhones, Android-Geräte, Simulatoren und optionale Cloud-Geräte hinter einer schnellen Binärdatei, einem Referenzmodell auf Basis des Bedienungshilfen-Baums und einem stdio-MCP-Server.

## Sponsoren

`phone-cli` wird gesponsert von:

- [Lusor](https://lusor.ai): Verwaltete Cloud-iPhones und Cloud-Androids, Proxys, Live-Replays und gehostete Skalierung für mobile KI-Agenten.
- [BrowseApps](https://browseapps.sh): Offenes Verzeichnis verifizierter mobiler App-Skills und interaktiver App-Maps.
- [Illusory](https://illusory.io): Bare-Metal-Mobil- und Residential-Proxys für datengetriebene Abläufe.
- [ReqRouter](https://reqrouter.com): OpenRouter für Proxys – mit Residential- und Mobil-Proxys für Entwickler.

Du hast ein ungenutztes iPhone, ein Android-Gerät oder ein Smartphone-Rack? Bewirb dich bei [Lusor Earn](https://lusor.ai/earn), um echte Geräte für KI-Agenten bereitzustellen.
