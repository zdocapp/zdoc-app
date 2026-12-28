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
  <a href="#quick-start">Schnellstart</a> · <a href="#platform-support">Plattformunterstützung</a> · <a href="#1-prompt-agent-setup">1-Prompt-Einrichtung</a> · <a href="#mcp-server-setup">MCP (1-Klick)</a> · <a href="#commands">Befehle</a>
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

![phone-cli: Echte iPhones und Android-Geräte steuern. Ohne Xcode. Ohne API-Schlüssel.](.github/assets/phone-cli-hero.jpg)

Lass deinen Agenten jedes Smartphone steuern.

`phone-cli` bietet Coding-Agenten ein einziges Kommandozeilen-Tool und einen stdio-MCP-Server für echte iPhones, Android-Smartphones, Emulatoren und optionale Cloud-Geräte. Der lokale Modus läuft direkt auf deinem Rechner – ohne Lusor-Konto, ohne Modell-API-Schlüssel und ohne Telemetrie.

## Schnellstart

```bash
npm install -g phone-cli
phone devices
phone doctor
phone snapshot
```

Du kannst das Tool auch ohne globale Installation über `npx -y phone-cli devices` ausführen. Die globale Installation stellt sowohl die Binärdatei `phone` als auch den Alias `phone-cli` bereit.

In `v0.6.0` werden vorkompilierte Binärdateien über npm und GitHub Releases für macOS (`arm64`, `x64`) und Linux (`x64`) ausgeliefert. Unter Windows und Linux (`arm64`) ist ein Build aus dem Quellcode mit Rust erforderlich (`git clone https://github.com/lusor-ai/phone-cli && cd phone-cli/crates && cargo build --release -p phone-cli`).

## Enthalten in v0.6.0

`phone-cli` `v0.6.0` auf npm und [github.com/lusor-ai/phone-cli](https://github.com/lusor-ai/phone-cli) umfasst alle 20 flachen CLI-Befehle, `--format <compact|markdown|json>` (Alias `md`), alle 4 eingebetteten Skill-Dateien und alle 16 MCP-Toolnamen:

- **Live-View-Overlays, Stop-Schaltfläche und `READ-ONLY`-Korrektur (`v0.6.0`).** `phone live` rendert ausschließlich im Browser animierte Tipp-Ringe, gerichtete Wischspuren und ein oberes Aktionsbanner sowohl für Browser- als auch für lokale CLI/MCP-Aktionen (Geräte-Screenshots bleiben unverändert), ergänzt eine Ein-Klick-Schaltfläche `Stop` (`POST /stop`) und behebt die Sichtbarkeit des `READ-ONLY`-Badges.
- **Automatische Multi-Agenten-Erkennung bei `phone skill install` (`v0.6.0`).** Wenn `phone skill install` ohne `--agent` oder `--target`/`--dir` ausgeführt wird, erkennt es installierte lokale Agenten-Stammverzeichnisse (`.claude`, `.codex`, `.cursor`, `.gemini`, `.openclaw`, `.hermes`, `.pi/agent` oder `.pi` sowie `.agents`) und installiert alle 4 gebündelten Skill-Dateien gemeinsam (`SKILL.md`, `onboarding.md`, `install.md` und `setup-prompt.md`), zusätzlich zu `--agent gemini` und `--dir`.
- **Android TV, Fire TV und Wear OS über `adb` (`v0.6.0`).** Automatische Erkennung von `formFactor` und `deviceOs` bei `phone devices` und `phone doctor`, TV-Steuerkreuz-/Medientasten und Wear-OS-Kronen-/Seitentasten in `phone press` sowie `[focused]`-Status-Badges in Snapshots.
- **Lokaler `vphone-cli`-3.x-Treiber für virtuelle Apple-Geräte (`v0.6.0`).** Erkennt laufende `vphone-cli`-3.x-VMs automatisch unter `~/.vphone/machines/*/vphone.sock` auf Apple-Silicon-Macs mit vollständig aktiviertem SIP und ohne Xcode oder verbindet sich über `--vphone-sock <path>` bzw. Loopback `--vphone-url http://127.0.0.1:<port>`.
- **Upstream-Update auf `idevice 0.1.69` und Absicherung mit OS `File::try_lock()` (`v0.6.0`).** Aktualisiert den nativen iOS-27+-CoreDevice-Stack auf `idevice 0.1.69` und schützt Geräte-Aliase, WDA-Status und Live-View-Ereignisprotokolle mit OS `File::try_lock()`.
- **Automatische Einrichtung und Start von Xcode WDA auf dem Mac.** `phone wda` (`setup`, `start`, `stop`, `status`) baut, signiert, startet und leitet WebDriverAgent unter macOS automatisch für iPhones vor iOS 27 (wie iOS 26) sowie gestartete iOS-/iPhone-Simulatoren weiter – mit einem reinen Rust-In-Process-`usbmuxd`-Forwarder ganz ohne `iproxy`-Abhängigkeit.
- **Echte Gerätenamen, Aliase, intelligente Auswahl und iPhone-WLAN per CLI.** `phone devices` zeigt echte iPhone-Namen, iOS-Versionen und Android-Modelle an; `phone devices rename <id-or-name> <alias>` (Alias `name`, `--clear`, `unname`) speichert benutzerdefinierte Aliase in `~/.phone-cli/devices.json`, auflösbar über `-d <name-or-alias>`; Befehle ohne Geräteangabe wählen automatisch das einzige bereite Gerät aus; `phone devices wifi` (sowie automatische Best-Effort-Aktivierung bei gekoppelten USB-iPhones) aktiviert den iOS-WLAN-Lockdown-Zugriff ohne Finder.
- **Kombinierter Snapshot und Screenshot.** `phone snapshot --screenshot [path] [--base64]` und `phone read --screenshot [path] [--base64]` erfassen UI-Baum und PNG-Screenshot in einem einzigen Aufruf (ohne Overhead bei Weglassen), und die MCP-Tools `phone_snapshot` / `phone_read` geben bei `screenshot: true` einen Inline-`image`-Block zurück.
- **Kernsteuerung, Browser-Inspektion, App-Karten, Aufzeichnung und MCP.** Flache Verben (`devices`, `doctor`, `snapshot`/`tree`, `read [-i]`, `tap`, `type`, `swipe`, `scroll`, `press`, `open`, `screenshot`), `phone browser` (Alias `phone cdp`, einschließlich `phone browser call` und der iOS-27+-WebKit-Inspector-`--cdp-compat`-Brücke), `phone map`, `phone walk`, `phone record`, `phone watch` und `phone mcp` (16 Toolnamen: 15 in `tools/list` aufgeführt plus der Alias `phone_cdp`).

## Plattformunterstützung

`phone-cli` vereint nativen iOS-27+-Bedienungshilfen-Baum und HID-Eingaben, Android-`adb`-Steuerung über USB, WLAN und Emulatoren, generationenbasierte `{ ref, seq }`-Snapshot-Referenzen, integrierte Agenten-Skills und MCP sowie ein optionales `--cloud`-Flag in einer einzigen CLI.

| Ziel | Verbindung und Betriebssystem | Bildschirmlesen und Eingabe | Browser-Inspektion | Konto und Kosten |
| --- | --- | --- | --- | --- |
| Echtes iPhone (iOS 27+) | USB, WLAN oder Tailscale direkt in die einzelne `phone`-Binärdatei integriert (mit automatischer CLI-WLAN-Aktivierung bei gekoppelten USB-iPhones). Vorkompilierte `v0.6.0`-Binärdateien gibt es für macOS (`arm64`, `x64`) und Linux (`x64`); unter Windows und Linux (`arm64`) mit Rust aus dem Quellcode bauen. Kein Xcode, kein WebDriverAgent, keine Apple-Developer-Signierung und keine separate `phone-ios`-Binärdatei nötig. | Liest den iOS-Bedienungshilfen-Baum direkt mit nativer HID-Touch- und Tastatureingabe, ohne ein Mac-iPhone-Mirroring-Fenster abzugreifen oder auf Vision OCR angewiesen zu sein. | Safari- und WebView-WebKit-Inspector mit optionaler `--cdp-compat`-Brücke. | Lokal kostenlos, kein Konto, kein Modell-API-Schlüssel, keine Telemetrie. |
| Echtes iPhone (vor iOS 27) & Xcode Simulator | Unter macOS mit Xcode baut, startet und leitet `phone wda start` (oder `phone wda start --simulator`) WebDriverAgent automatisch im Prozess weiter (`usbmuxd`, ohne `iproxy`) für iPhones vor iOS 27 und gestartete iOS-/iPhone-Simulatoren. `--wda-url <url>` verbindet zudem mit jedem externen WebDriverAgent-Runner über einen isolierten Tunnel, USB-`iproxy` oder Simulator. | Liest den iOS-Bedienungshilfen-Baum mit `{ ref, seq }`-Referenzen, Tippen, Eingeben, Wischen, Scrollen und kombiniertem `snapshot --screenshot`. | Für Browser-/CDP-Inspektion natives iOS 27+ oder Android verwenden. | Lokal kostenlos, kein Konto, kein Modell-API-Schlüssel, keine Telemetrie. |
| Lokales virtuelles Apple-Gerät (`vphone-cli` 3.x) | Auf Apple-Silicon-Macs mit vollständig aktiviertem SIP und ohne Xcode erkennt `phone devices` laufende `vphone-cli`-3.x-VMs automatisch über `~/.vphone/machines/*/vphone.sock` (und Launchpad-Sockets) oder verbindet sich via `--vphone-sock <path>` bzw. Loopback `--vphone-url http://127.0.0.1:<port>` (`VPHONE_API_TOKEN`). | Liest den nativen iOS-Bedienungshilfen-Baum (`ui.tree`) mit generationenbasierten `{ ref, seq }`-Referenzen, HID-Touch, Unicode-Eingabe, Hardwaretasten, FrontBoard-URL-Aufruf und PNG-Screenshots. | Für Browser-/CDP-Inspektion ein physisches iOS-27+- oder Android-Gerät verwenden. | Lokal kostenlos, kein Konto, kein Modell-API-Schlüssel, keine Telemetrie. |
| Echtes Android und Emulatoren (Smartphones, Tablets, Android TV, Fire TV, Wear OS) | USB-`adb`, Kabelloses Debugging oder `adb connect` über WLAN sowie Android-Emulatoren. Automatische Erkennung von `formFactor` und `deviceOs` (`android`, `android-tv`, `fire-tv`, `wear-os`) bei `phone devices` und `phone doctor` ohne zusätzliche Aufrufe bei Tipp- oder Aktionspfaden. Vorkompilierte `v0.6.0`-Binärdateien gibt es für macOS (`arm64`, `x64`) und Linux (`x64`); unter Windows und Linux (`arm64`) mit Rust aus dem Quellcode bauen. | Liest den Android-UI-Bedienungshilfen-Baum mit `{ ref, seq }`-Referenzen, `[focused]`-Status-Badges für Steuerkreuz-Navigation, TV-Fernbedienungs- und Wear-OS-Tasten sowie ASCII- und Unicode-Eingabe. | Chrome- und WebView-CDP, einschließlich `phone browser call`. | Lokal kostenlos, kein Konto, kein Modell-API-Schlüssel, keine Telemetrie. |
| Optional `--cloud` | Dieselben flachen Steuerbefehle gegen gehostete Lusor-Cloud-iPhones und Cloud-Android-Geräte mithilfe von `LUSOR_API_KEY`. | Dieselben Steuerbefehle, `{ ref, seq }`-Referenzen und `phone mcp`-Tools für unbeaufsichtigte, unter Linux zugängliche oder parallele Läufe mit echten App-Store- und Play-Store-Apps. | `phone --cloud --device <id> browser ws` (oder `cdp ws`) liefert die Cloud-Android-CDP-WebSocket-URL (`tabs`, `eval`, `url` und `call` sind nur lokal verfügbar). | Optionales Lusor-Cloud-Konto und Guthaben bei Verwendung von `--cloud`. |

Der native iOS-27+-Bedienungshilfen-Baum und die HID-Eingabe sind direkt in die einzelne `phone`-Binärdatei integriert – ohne Xcode, ohne WebDriverAgent und ohne separate `phone-ios`-Binärdatei. `PHONE_IOS_DRIVER_BIN` bleibt als optionale Überschreibung erhalten, `--wda-url <url>` unterstützt ältere iOS-Runner und Xcode-Simulatoren, und lokale `vphone-cli`-3.x-VMs werden automatisch über `vphone.sock` erkannt (oder gezielt über `--vphone-sock` / Loopback `--vphone-url` angesprochen). Carryseed ist eine separate lokale Mac-iOS-Userland-Sandbox mit reinen OCR-Bildschirmen und ohne verschlüsselte App-Store-Apps; `phone-cli` bleibt die einheitliche CLI- und MCP-Lösung über physische iPhones, Xcode-Simulatoren, lokale `vphone-cli`-3.x-VMs, Android und `--cloud` hinweg – mit nativen Bedienungshilfen-Bäumen und generationenbasierten Referenzen.

## 1-Prompt-Agenteneinrichtung

Füge diesen Prompt in Claude Code, Codex, Cursor, Gemini CLI, OpenClaw, Hermes oder Pi ein:

```text
Install phone-cli (`npm install -g phone-cli`, or run each command below with `npx -y phone-cli`), register the skill (`phone skill install`, or `phone skill install --agent <claude|codex|cursor|gemini|openclaw|hermes|pi> --scope user`, or `phone skill install --dir <client-skills-dir>`), run `phone doctor`, and walk me through connecting my iPhone or Android phone using https://github.com/lusor-ai/phone-cli/blob/main/skills/phone/onboarding.md and https://github.com/lusor-ai/phone-cli/blob/main/skills/phone/install.md.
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

`phone mcp` startet lokal einen stdio-JSON-RPC-2.0-MCP-Server oder verbindet sich bei Angabe von `--cloud` mit Lusor-Cloud-Geräten. Es stellt 16 MCP-Toolnamen bereit (15 in `tools/list` gelistete Tools plus den abwärtskompatiblen Alias `phone_cdp`):

- **Kernsteuerung und Browser (13 Toolnamen).** `phone_devices`, `phone_doctor`, `phone_snapshot`, `phone_read`, `phone_tap`, `phone_type`, `phone_swipe`, `phone_scroll`, `phone_press`, `phone_open`, `phone_screenshot` und `phone_browser` (wobei `phone_cdp` als Alias erhalten bleibt).
- **Schreibgeschützte Inline-App-Karten (3 Tools).** `phone_map_show`, `phone_map_route` und `phone_map_validate`. Die drei `phone_map_*`-MCP-Tools akzeptieren aus Sicherheitsgründen ausschließlich Inline-`map`-JSON-Objekte und lehnen Host-Dateipfad-Argumente (`path`) ab; zum Lesen von Dateien auf der Festplatte nutze die lokale CLI `phone map`.

Installation mit 1 Klick oder 1 Zeile:

- **Cursor:** [In Cursor installieren](https://cursor.com/en/install-mcp?name=phone-cli&config=eyJjb21tYW5kIjoibnB4IiwiYXJncyI6WyIteSIsInBob25lLWNsaSIsIm1jcCJdfQ==)
- **VS Code:** [In VS Code installieren](https://insiders.vscode.dev/redirect/mcp/install?name=phone-cli&config=%7B%22type%22%3A%22stdio%22%2C%22command%22%3A%22npx%22%2C%22args%22%3A%5B%22-y%22%2C%22phone-cli%22%2C%22mcp%22%5D%7D)
- **Pi:** `pi install npm:pi-phone-cli` ausführen (native, abhängigkeitsfreie Pi-Erweiterung mit 18 flachen `phone_*`-Tools, `/phone`-Befehl und gebündelter `SKILL.md`)
- **Claude-Code-Marketplace:** `/plugin install phone-cli --marketplace lusor-ai/phone-cli` ausführen

```bash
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
| `--platform <ios\|android>` | Beschränkt die Geräteauflösung auf `ios` (akzeptiert auch `iphone`) oder `android`. |
| `--wda-url <url>` | Verbindet sich mit einer isolierten WebDriverAgent-Runner-URL (Tunnel, USB-`iproxy` oder iOS-Simulator) statt mit nativem iOS 27+. |
| `--vphone-sock <path>` | Verbindet sich direkt mit einem lokalen `vphone-cli`-3.x-Unix-Socket (`vphone.sock`; auch per `VPHONE_SOCK` konfigurierbar). |
| `--vphone-url <url>` | Verbindet sich mit einem reinen Loopback-HTTP-RPC-Endpunkt von `vphone-cli` 3.x (`http://127.0.0.1:<port>`, optional `VPHONE_API_TOKEN`; auch per `VPHONE_API_URL` konfigurierbar). Nicht-Loopback-URLs werden abgelehnt. |
| `--cloud` | Führt den Befehl mithilfe von `LUSOR_API_KEY` gegen Lusor-Cloud-Geräte aus. |
| `--session <name>`, `--id <name>` | Überschreibt die standardmäßige gerätespezifische Sitzung in `~/.phone-cli/sessions/`. |
| `--format <compact\|markdown\|json>` | Wählt das Ausgabeformat (`compact`, `markdown`, `md` oder `json`; `phone map show` akzeptiert zusätzlich `mermaid`). |
| `--json` | Gibt striktes JSON statt kompaktem Text aus. |

### Befehle

Alle 20 flachen CLI-Befehle in `v0.6.0`:

| Befehl | Verwendung | Beschreibung |
| --- | --- | --- |
| `devices` | `phone devices [rename <id-or-name> <alias> \| rename <id-or-name> --clear \| unname <id-or-name> \| wifi [id-or-name]]` | Listet verbundene lokale Apple-Geräte (iPhones, iPads, Simulatoren, virtuelle `vphone-cli`-3.x-iOS/iPadOS/tvOS/watchOS/visionOS-Gäste), Android-Geräte (Smartphones, Tablets, Android TV, Fire TV, Wear OS) oder Workspace-Geräte mit `--cloud` auf – inklusive `formFactor`- und `deviceOs`-Metadaten in Kompakt-, Markdown- und JSON-Ausgabe; speichert benutzerdefinierte Aliase (`~/.phone-cli/devices.json`); aktiviert iPhone-WLAN-Lockdown-Zugriff per CLI. |
| `doctor` | `phone doctor [ios\|android\|cloud]` | Prüft Treiberzustand, Transportbereitschaft, konkrete `phone wda start`-Hinweise unter macOS sowie Zugangsdaten für `ios`, `android` oder `cloud`. |
| `wda` | `phone wda setup [--simulator] [--team <id>] [--bundle-prefix <id>] [--wda-source <dir>] [--rebuild] [--timeout-s <n>]` / `phone wda start [--port <n>] [--simulator] [--team <id>] [--bundle-prefix <id>] [--wda-source <dir>] [--rebuild] [--foreground] [--timeout-s <n>]` / `phone wda stop [--port <n>] [--timeout-s <n>]` / `phone wda status [--port <n>]` | Automatischer Einrichtungs- und Lebenszyklusmanager für Xcode WebDriverAgent unter macOS für iPhones vor iOS 27 (mit In-Process-`usbmuxd`-Weiterleitung) und gestartete iOS-/iPhone-Simulatoren. Nur lokal, nur CLI. |
| `snapshot` | `phone snapshot [-i] [--screenshot [path]] [--base64]` (Alias `phone tree`) | Liest den aktiven UI-Bedienungshilfen-Baum und vergibt `seq` sowie `e0..eN`-Elementreferenzen. Mit `-i` werden nur interaktive Elemente ausgegeben, mit `--screenshot` wird im selben Aufruf ein PNG aufgenommen. |
| `read` | `phone read [-i] [--screenshot [path]] [--base64]` | Liest den aktiven Bildschirm standardmäßig als sauberes Markdown (überschreibbar mit `--format compact` oder `--json`), optional mit `--screenshot`-Aufnahme. |
| `tap` | `phone tap <ref> [--seq <n>]` / `phone tap <x> <y>` / `phone tap --text\|--desc\|--res <val> [--index <n>]` | Tippt auf eine Snapshot-Referenz (optional mit `seq`-Schutz), exakte Koordinaten oder einen 0-basierten Live-Selektor. |
| `type` | `phone type <text> [--ref <eN> [--seq <n>] \| --text\|--desc\|--res <val> [--index <n>]] [--clear] [--submit]` | Gibt ASCII- oder Unicode-Text in das fokussierte Feld oder ein gezieltes Element ein – mit optionalem `seq`-Schutz, 0-basiertem Selektor-`--index`, Löschen und Absenden. |
| `swipe` | `phone swipe <x1> <y1> <x2> <y2> [--ms <n>]` / `phone swipe <up\|down\|left\|right> [--ms <n>]` | Führt eine Koordinaten- oder Richtungswischgeste mit optionaler Dauer in Millisekunden aus (`--ms`, `1` bis `60000`, Standard `300`). |
| `scroll` | `phone scroll <up\|down\|left\|right> [--amount <0.05..0.95>]` | Scrollt in eine Richtung um einen Bruchteil der Bildschirmhöhe/-breite (empfohlen `0.05` bis `0.95`, akzeptiert `(0.0, 1.0]`, Standard `0.6`). |
| `press` | `phone press <key>` | Sendet eine Kerntaste (`home`, `back`, `enter`, `backspace`, `tab`, `escape`, `up`, `down`, `left`, `right`, `recent`, `search`, `volume-up`, `volume-down`, `power`), eine TV-Steuerkreuz- oder Medienfernbedienungstaste (`dpad_up`, `dpad_down`, `dpad_left`, `dpad_right`, `dpad_center`/`select`/`ok`, `menu`, `play_pause`, `media_play`, `media_pause`, `media_next`, `media_prev`, `rewind`, `fast_forward`, `channel_up`, `channel_down`, `mute`, `captions`, `guide`, `info`) oder eine Wear-OS-/Watch-Taste (`stem_primary`/`crown`/`watch_button`, `stem_1`, `stem_2`, `stem_3`, `sleep`, `wakeup`). |
| `open` | `phone open <app-or-url>` | Startet eine App per Bundle-ID, Paketname, App-Alias oder URL. |
| `screenshot` | `phone screenshot [path] [--base64]` | Speichert einen PNG-Screenshot unter dem angegebenen oder einem Standardpfad oder gibt Base64-kodierte PNG-Daten mit `--base64` aus. |
| `browser` (`cdp`) | `phone browser <tabs\|ws\|url [new-url]\|eval <js>\|call <method> [params-json]> [--port <n>] [--tab <id-or-index>] [--protocol <webkit\|cdp>] [--cdp-compat]` | Inspiziert Browser-Tabs, gibt WebSocket-Endpunkte aus oder stellt sie bereit, führt JavaScript aus, liest oder navigiert URLs oder sendet rohe JSON-RPC-Aufrufe über Android Chrome/WebViews und die iOS-27+-WebKit-Inspector-Brücke. `--protocol <webkit\|cdp>` und `--cdp-compat` gelten nur für `phone browser ws` (`--protocol webkit` lässt sich nicht mit `--cdp-compat` kombinieren). Im `--cloud`-Modus wird nur `ws` mit `--device <id>` unterstützt (Cloud-Android-CDP-WebSocket-URL). |
| `map` | `phone map <show\|route\|validate\|sanitize\|record> ...` | Rendert (`--format compact\|markdown\|json\|mermaid`), routet (`--to`, `--app`, `--from-title`, `--max-depth`), validiert (`--strict`), bereinigt PII und rohe Punktkanten (`--out`, `--in-place`, `--drop-points`) oder zeichnet kanonische `app-map.json`-Dateien auf (`--out`, `--steps`, `--interval-ms`, `--sanitize`, nur lokal). |
| `walk` | `phone walk [--app <app>] [--max-steps <n>] [--max-depth <n>] [--out <path>] [--checkpoint <path>] [--resume <path>] [--sanitize] [--dry-run]` | Erkundet eine lokale App per Breitensuche (BFS) ohne LLM-API-Schlüssel, mit Sicherheits-Sperrliste und atomaren Checkpoints (`0600`). Nur lokal. |
| `live` | `phone live [--port <0..65535>] [--interval-ms <100..10000>] [--read-only] [--open]` | Startet eine lokale `127.0.0.1`-Browser-Live-View mit interaktiven Element-Overlays, reinen Browser-Animationen für Tipp-Ringe, gerichtete Wischspuren und oberem Aktionsbanner für Browser- sowie lokale CLI/MCP-Aktionen (Screenshots bleiben sauber), Ein-Klick-Stop-Taste, CSRF-geschützter Steuerung und kopierbaren `phone`-Befehlen. Nur lokal. |
| `record` | `phone record [--out <dir>] [--max-steps <1..500>] [--interval-ms <200..10000>] [--duration-s <1..600>] [--video] [--audio [--audio-device <name>]] [--sanitize] [--script]` | Zeichnet zeitgestempelte UI-Schritte (`0600` `steps.json`) und PNG-Schlüsselbilder in ein privates `0700`-Verzeichnis auf – optional mit `recording.mp4`, `audio.wav`, PII-Schwärzung und `0700` `replay.sh`. Nur lokal (lehnt `--cloud` ab). Falls ein Aufnahmeprozess zwischendurch hart beendet wurde, nutze ein neues `--out`-Verzeichnis oder entferne `.phone-record.lock` erst, nachdem sichergestellt ist, dass kein Recorder mehr läuft. |
| `watch` | `phone watch <recording-dir-or-video> [--ocr auto\|tesseract\|byok\|none] [--transcribe auto\|whisper\|none] [--byok-url <url>] [--byok-model <name>] [--max-frames <1..500>] [--fps <0.1..10.0>] [--loop-threshold <2..20>] [--out <path>] [--format compact\|markdown\|json]` | Analysiert ein `phone record`-Verzeichnis oder eine eigenständige Videodatei offline in reinem Rust auf Szenenwechsel sowie Hänger oder Zyklusschleifen der Periode 2 bis 4 – plus optionales lokales `tesseract`-OCR, lokale Whisper-Audiotranskription (`PHONE_CLI_WHISPER_MODEL`) oder Opt-in-BYOK-Vision-OCR (`https://` oder Loopback-`http://` `--byok-url` plus `--byok-model` und `PHONE_CLI_API_KEY` oder `OPENAI_API_KEY`; andernfalls keinerlei Netzwerkaufrufe). Nur lokal, nur CLI (lehnt `--cloud` ab). |
| `skill` | `phone skill [show\|install] [--agent claude\|codex\|cursor\|gemini\|openclaw\|hermes\|pi] [--scope user\|project] [--target\|--dir <dir>]` | Gibt alle 4 gebündelten `phone-cli`-Agenten-Skill-Dateien (`SKILL.md`, `onboarding.md`, `install.md`, `setup-prompt.md`) aus oder installiert sie. Werden `--agent` und `--target`/`--dir` weggelassen, werden installierte lokale Agentenverzeichnisse automatisch erkannt (Fallback auf `.agents/skills/phone/SKILL.md`, falls keines existiert) und alle installierten Pfade gemeldet. |
| `mcp` | `phone mcp` | Startet den stdio-JSON-RPC-2.0-MCP-Server lokal oder mit `--cloud` (16 Toolnamen: 15 in `tools/list` aufgeführt plus Alias `phone_cdp`). |

## Unbeaufsichtigte oder parallele Geräte nötig?

Der lokale Modus läuft auf deinem eigenen iPhone, Android-Gerät oder Emulator ohne Konto und ohne Modellschlüssel. Wenn du unbeaufsichtigte Läufe, saubere Zurücksetzungen oder parallele Geräte benötigst, erstelle unter [app.lusor.ai](https://app.lusor.ai) einen `LUSOR_API_KEY` und übergib `--cloud`, um Steuerbefehle und `phone mcp` gegen Lusor-Cloud-iPhones und Cloud-Android-Geräte auszuführen. Im `--cloud`-Modus unterstützt die Browser-Inspektion `phone --cloud --device <id> browser ws` (oder `cdp ws`) für Cloud Android, während `tabs`, `eval`, `url` und `call` nur lokal funktionieren; auch `map record`, `walk`, `live`, `record` und `watch` sind ausschließlich lokal verfügbar (nutze für Cloud-Geräte die gehostete Cloud Live View im Lusor-Dashboard). Der Quellcode liegt auf [github.com/lusor-ai/phone-cli](https://github.com/lusor-ai/phone-cli), die `phone-cli`-Dokumentation unter [docs.phone-cli.dev](https://docs.phone-cli.dev) und die Lusor-Cloud-Dokumentation unter [docs.lusor.ai](https://docs.lusor.ai).

## Gut zu wissen

- **Vorkompilierte Binärdateien vs. Quellcode-Builds.** Vorkompilierte `v0.6.0`-Archive stehen für macOS (`arm64`, `x64`) und Linux (`x64`) bereit. Unter Windows und Linux (`arm64`) baue aus dem Quellcode mit Rust (`git clone https://github.com/lusor-ai/phone-cli && cd phone-cli/crates && cargo build --release -p phone-cli`).
- **iOS 27+ vs. älteres iOS und Simulatoren.** Echte iPhones ab iOS 27 funktionieren über USB, WLAN oder Tailscale ganz ohne Xcode und WebDriverAgent. iPhones vor iOS 27 (z. B. iOS 26) und gestartete iOS-/iPhone-Simulatoren nutzen `phone wda` unter macOS mit Xcode oder `--wda-url <url>` gegen einen externen WebDriverAgent-Runner. `phone devices` erkennt und klassifiziert unter macOS außerdem gestartete iPad-, Apple-TV-, Apple-Watch- und Vision-Pro-Simulatoren.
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
- Android Platform Tools (`adb` und `uiautomator`) und Chrome DevTools Protocol (CDP). Android-Gerätesteuerung, UI-Bedienungshilfen-Baum und Browser-Inspektion.
- [Appium WebDriverAgent](https://github.com/appium/WebDriverAgent) (BSD-3-Clause). Optionaler `--wda-url`-Fallback für ältere iOS-Versionen und iOS-Simulatoren.
- [Model Context Protocol (MCP)](https://modelcontextprotocol.io). Stdio-JSON-RPC-2.0-Server, bereitgestellt durch `phone mcp`.

**Warum es existiert.** Coding-Agenten steuern Terminals und Browser bereits souverän, während echte Smartphones weiterhin an Xcode-Signierung, anfälligen OCR-Schleifen und Einmal-Skripten scheitern. `phone-cli` vereint echte iPhones, Android-Geräte, Simulatoren und optionale Cloud-Geräte hinter einer schnellen Binärdatei, einem Referenzmodell auf Basis des Bedienungshilfen-Baums und einem stdio-MCP-Server.
