<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./assets/static-images/mobilerun-dark.png">
  <source media="(prefers-color-scheme: light)" srcset="./assets/static-images/mobilerun.png">
  <img src="./assets/static-images/mobilerun.png" width="560" alt="Mobilerun">
</picture>

<h3>Computer Use für Android und iOS: Gib einem KI-Agenten ein Smartphone.</h3>

<p>
  Ein Open-Source-Framework für mobile Agenten auf lokalen und Cloud-Smartphones.<br>
  Lass einen KI-Agenten beliebige Apps anhand eines Ziels in natürlicher Sprache bedienen: automatisiertes Testen, Registrierungen und Datenerfassung.<br>
  Nutze den MCP-Server für Android- und iOS-Smartphones direkt aus dem Chat oder skripte jeden einzelnen Tap in Python.
</p>

[![GitHub stars](https://img.shields.io/github/stars/droidrun/mobilerun?style=social)](https://github.com/droidrun/mobilerun/stargazers)
[![mobilerun.ai](https://img.shields.io/badge/mobilerun.ai-white)](https://mobilerun.ai)
[![Twitter Follow](https://img.shields.io/twitter/follow/mobilerun_ai?style=social)](https://x.com/mobilerun_ai)
[![Discord](https://img.shields.io/discord/1360219330318696488?color=white&label=Discord&logo=discord&logoColor=white)](https://discord.gg/ZZbKEZZkwK)
[![Telegram Support](https://img.shields.io/badge/Telegram-Support-26A5E4?logo=telegram&logoColor=white)](https://t.me/+_r43WkbbyiA1OGUy)
[![Benchmark](https://img.shields.io/badge/Benchmark-91.4﹪-white)](https://mobilerun.ai/benchmark)

<!-- Keep these links. Translations will automatically update with the README. -->
[Deutsch](https://zdoc.app/de/droidrun/mobilerun) | 
[Español](https://zdoc.app/es/droidrun/mobilerun) | 
[Français](https://zdoc.app/fr/droidrun/mobilerun) | 
[日本語](https://zdoc.app/ja/droidrun/mobilerun) | 
[한국어](https://zdoc.app/ko/droidrun/mobilerun) | 
[Português](https://zdoc.app/pt/droidrun/mobilerun) | 
[Русский](https://zdoc.app/ru/droidrun/mobilerun) | 
[中文](https://zdoc.app/zh/droidrun/mobilerun)

[MCP](#mcp-server-for-android-and-ios) · [Smartphone verbinden](#connect-a-phone) · [Funktionen](#features) · [Beispiele](#examples) · [Mobilerun erweitern](#extend-mobilerun) · [Dokumentation](https://docs.mobilerun.ai)

<img src="./assets/static-images/mobilerun-demo.gif" alt="Ein KI-Smartphone-Agent führt eine Anweisung in natürlicher Sprache auf einem Smartphone-Bildschirm aus" width="320">

</div>

## Was macht ein Phone-Use-Agent?

Mobilerun ist ein Open-Source-Framework zur Steuerung echter Android-Smartphones und iPhones – lokal oder in der Cloud – und wurde von Grund auf für KI-Agenten entwickelt. Gib einem Phone-Use-Agenten ein Ziel in natürlicher Sprache: Er öffnet die App, liest den Bildschirm aus und entscheidet, wohin er als Nächstes tippt oder was er eingibt. Er kann [einen Warenkorb testen](#mobile-qa-with-a-cloud-agent) oder [Daten aus Apps ohne API erfassen](#mobile-scraping-check-prices-by-country). Dieselbe Geräte-API funktioniert auch ohne LLM: Skripte Taps und Texteingaben direkt oder speichere einen erfolgreichen Durchlauf als [Makro](#macros) und spiele ihn erneut ab.

Starte mit [einem Smartphone](#connect-a-phone) oder führe denselben Workflow auf einer ganzen Geräteflotte aus. Jedes Cloud-Smartphone kann eine eigene Identität erhalten:

- Eine [Telefonnummer](#phone-numbers) und ein [Postfach](#mailboxes) ermöglichen es dem Agenten, Bestätigungscodes zu empfangen und [Registrierungen abzuschließen](#sign-up-with-a-fresh-phone-number).
- [Gespeicherte Zugangsdaten](#credential-vault) ermöglichen es einem gehosteten Agenten, sich erneut anzumelden, ohne dass ein Passwort im Prompt steht.
- Ein [Proxy](#proxies) weist dem Smartphone eine IP-Adresse in einer gewählten Region zu, sodass der Agent Preise derselben App in verschiedenen Ländern vergleichen kann.

## Installation

```bash
pip install mobilerun
```

Erfordert Python 3.11–3.13. In einem uv-Projekt: `uv add mobilerun`.

Nutze [`mobilerun agent run`](#agent-tasks) mit einem beliebigen installierten Operator. Das Add-on `mobilerun-agents` stellt den Standard-Operator bereit.

## MCP-Server für Android und iOS

Gib Claude über den gehosteten MCP-Server Zugriff auf ein Smartphone. Dieser Befehl konfiguriert Claude Code und zeigt den Anmeldeschritt an:

```bash
mobilerun mcp install --agent claude-code
```

Anschließend kannst du den Agenten bitten: *„Öffne die Einstellungen auf dem Smartphone und aktiviere den Dunkelmodus.“*

| Client | Einrichtung |
| --- | --- |
| Claude Code | `mobilerun mcp install --agent claude-code` |
| Codex | Damit Codex ein Android-Smartphone oder iPhone steuern kann, führe `mobilerun mcp install --agent codex` und danach `codex mcp login mobilerun` aus. Das ChatGPT-Plugin funktioniert ebenfalls in Codex. |
| Cursor | `mobilerun mcp install --agent cursor`, oder das [Mobilerun-Plugin](https://cursor.directory/plugins/mobilerun) im Cursor Directory |
| OpenCode | `mobilerun mcp install --agent opencode` |
| ChatGPT | [Gib ChatGPT Zugriff auf ein Smartphone](https://chatgpt.com/plugins/plugin_asdk_app_6af1abbe3dcc81919b76acb7300887db) mit dem Mobilerun-Plugin. |

Füge `--project` hinzu, um die Installation auf ein einzelnes Projekt zu beschränken. Der Server betreibt Smartphones in der [Mobilerun Cloud](https://cloud.mobilerun.ai); Smartphone- und KI-Nutzung verbrauchen zuerst enthaltene Credits, danach Prepaid-Credits und zulässige kostenpflichtige Mehrnutzung. Siehe [MCP-Einrichtung](mobilerun/mcp/README.md).

### Agent-Skills für Mobile Use

Installiere die Agent-Skills für Mobilerun in Claude Code, Codex, OpenCode oder Cursor:

```bash
mobilerun skills install --all --agent claude-code
```

Für Mobile Use direkt aus einem Editor siehe [Mobile Harness](https://github.com/droidrun/mobile-harness). Weitere Informationen unter [Skills](mobilerun/skills/README.md).

## Smartphone verbinden

Schließe für lokale Android-Automatisierung ein Smartphone an oder starte einen Android-Emulator. Für iPhone-Automatisierung verbinde ein iPhone per USB oder verwende ein Cloud-Gerät. Die folgenden Beispiele nutzen ein Cloud-Smartphone.

### Lokales Smartphone

Starte einen Android-Emulator. Beim ersten Lauf installiert `mobilerun device setup emulator-5554` Portal, damit der Agent Bildschirmbeschriftungen lesen kann. Wenn das Settings-Symbol sichtbar ist:

```python
from mobilerun_core import Mobilerun

phone = Mobilerun().connect("emulator-5554")   # -> Device wrapping AsyncAdbAndroidDevice
phone.tap_text("Settings")
```

### Eigenes Smartphone verbinden

**Android über USB.** Aktiviere das USB-Debugging, schließe das Smartphone an und bestätige die Debugging-Abfrage. Führe `mobilerun device list` aus, um die Seriennummer zu ermitteln. Ersetze `SERIAL` durch diesen Wert; für Bildschirmbeschriftungen führe einmalig `mobilerun device setup SERIAL` aus.

```python
phone = Mobilerun().connect("SERIAL")
```

**Android über WLAN (ADB).** Aktiviere Kabelloses Debugging auf dem Smartphone. Wähle für das erstmalige Koppeln **Gerät mit Kopplungscode koppeln** und gib den Code ein, wenn ADB danach fragt. Verbinde dich anschließend über die Adresse auf dem Hauptbildschirm für Kabelloses Debugging; deren Port unterscheidet sich vom Kopplungsport.

```bash
adb pair HOST:PAIRING_PORT
mobilerun device set-default HOST:PORT
```

**Android über Portal HTTP.** Aktiviere den HTTP-Server in der Android-Portal-App. Verwende in einem vertrauenswürdigen Netzwerk die Adresse des Smartphones und den erforderlichen Token vom Hauptbildschirm von Portal:

```python
phone = Mobilerun().connect(url="http://PHONE_IP:8080", platform="android", token=portal_token)
```

**iPhone über iOS Portal.** Verbinde das iPhone per USB und starte [mobilerun-ios](https://github.com/droidrun/mobilerun-ios-releases) mit `mobilerun-ios --local UDID`. Verbinde dich mit dem lokalen Endpunkt unten. Für einen iOS-Simulator mit Portal verwende stattdessen Port `6643`.

```python
phone = Mobilerun().connect(url="http://localhost:8080", platform="ios")
```

### Cloud-Smartphone für KI-Agenten

Starte mit einem Cloud-Smartphone für KI-Agenten und füge bei Bedarf weitere Geräte hinzu, ohne eine eigene Gerätefarm zu warten.

**1. Anmelden**

```bash
mobilerun account login
```

Scanne den QR-Code oder öffne den Link und gib den Code ein. Schritt 2 kauft einen Residential-Proxy und ein Cloud-Smartphone – gewähre daher Vollzugriff oder Berechtigungen, die Käufe einschließen. Führe `mobilerun account status` aus, um die gespeicherte Anmeldung zu prüfen.

**2. Smartphone erstellen**

```bash
mobilerun proxy create --country US --type residential                     # prints PROXY_ID
mobilerun device cloud create --name demo --plan minute --proxy PROXY_ID   # prints DEVICE_ID
```

Eine vorhandene Connect-Proxy-ID kann wiederverwendet werden, statt eine neue zu erstellen; `mobilerun proxy list` zeigt verfügbare Proxys an. Die Erstellung eines Cloud-Smartphones erfordert eine Connect-Proxy-ID, keine benutzerdefinierte Proxy-URL.

Führe `create` für jedes weitere Smartphone erneut aus, um eine Geräteflotte aufzubauen.

Gerätezeit und Residential-Traffic verbrauchen zuerst enthaltene Kontingente, danach Prepaid-Guthaben und zulässige kostenpflichtige Mehrnutzung.

**3. Verbindung herstellen**

Setze [`MOBILERUN_API_KEY`](https://docs.mobilerun.ai/api-keys) und verbinde dich per ID. Die verfügbaren Aktionen hängen vom Gerät und Backend ab:

```python
from mobilerun_core import Mobilerun

with Mobilerun() as run:
    phone = run.connect("DEVICE_ID")
    phone.tap_text("Settings")
```

Um mehrere Smartphones zu steuern, verbinde dich mit jeder ID:

```python
with Mobilerun() as run:
    for device_id in ["DEVICE_1", "DEVICE_2", "DEVICE_3"]:
        run.connect(device_id).tap_text("Settings")
```

Die CLI akzeptiert dieselbe ID: `mobilerun device input tap 100 200 DEVICE_ID`.

**4. Stoppen oder löschen**

| Ziel | Befehl |
| --- | --- |
| Cloud Android stoppen und Daten behalten | `mobilerun device cloud stop DEVICE_ID` |
| Smartphone und Daten löschen | `mobilerun device cloud terminate DEVICE_ID` |

Weitere Informationen im [Leitfaden für Cloud-Geräte](https://docs.mobilerun.ai/cloud-devices).
Gib den Proxy nach dem Beenden des Smartphones nur dann frei, wenn er eigens für dieses Beispiel erstellt wurde und nicht mehr benötigt wird: `mobilerun proxy release PROXY_ID`. Gib niemals einen wiederverwendeten Proxy frei.

## Funktionen

Sofern nicht anders angegeben, verwenden die Beispiele ein verbundenes Cloud-Smartphone. `DEVICE` ist dessen Cloud-Smartphone-ID. Der Funktionsumfang hängt von Gerät und Backend ab; Android-spezifische Beispiele sind unten gekennzeichnet.

| Funktion | Beschreibung |
| --- | --- |
| [Steuerung](#control) | Tippen, eingeben, scrollen, Apps öffnen, Screenshots erstellen, Bildschirm auslesen. |
| [Aufzeichnungen](#recordings) | Jede Aktion eines Durchlaufs mit Vorher- und Nachher-Screenshots speichern. |
| [Makros](#macros) | Einen aufgezeichneten Durchlauf ohne LLM erneut abspielen. |
| [Zugangsdaten](#credentials) | Ein gespeichertes Passwort per Namen eingeben; der Wert bleibt außerhalb des Skripts. |
| [Maskierung](#masking) | Gespeicherte Geheimnisse in Bildschirmansichten und Aufzeichnungen verbergen. |
| [Agent-Aufgaben](#agent-tasks) | Ein lokaler oder gehosteter Agent erfüllt ein Ziel in natürlicher Sprache. |
| [Telefonnummern](#phone-numbers) und [Postfächer](#mailboxes) | Bestätigungscodes empfangen. |
| [Proxys](#proxies) | Einem Cloud-Smartphone eine IP-Adresse und ein Land zuweisen. |
| [Webhooks](#webhooks) | Aufgabenergebnisse an ein Backend senden. |
| [Workspace](#workspace) | Apps und Dateien für Cloud-Smartphones bereithalten. |
| [Credential Vault](#credential-vault) | Ermöglicht gehosteten Agenten die Anmeldung, ohne dass sie das Passwort sehen. |

### Steuerung

Dieses Beispiel verwendet einen Android-Emulator mit aktiviertem Portal. Ersetze `emulator-5554` bei Bedarf durch die Seriennummer deines Smartphones.

```python
from mobilerun_core import Mobilerun

with Mobilerun() as run:
    phone = run.connect("emulator-5554")
    phone.start_app("com.android.settings")
    if not phone.wait_for_text("Network"):
        raise SystemExit("Network did not appear in Android Settings.")
    phone.tap_text("Network")
    phone.scroll("down")
    phone.key("back")
    image = phone.screenshot()
```

Die CLI unterstützt ebenfalls direkte Geräteaktionen.

```bash
mobilerun device app start com.android.settings DEVICE
mobilerun device input type "hello" DEVICE
mobilerun device screen screenshot DEVICE
mobilerun device screen ui DEVICE
```

`tap_text` findet Elemente anhand ihrer sichtbaren Beschriftung, sodass Skripte über verschiedene Bildschirmgrößen hinweg stabil bleiben. Die vollständige Übersicht findest du in der [SDK-Referenz](https://docs.mobilerun.ai/framework/sdk/reference) und im [CLI-Leitfaden](mobilerun/cli/README.md).

> [!NOTE]
> Aufzeichnungen, Makros, Zugangsdaten und Maskierung nutzen die asynchrone API. Die folgenden Beispiele verwenden Top-Level-`await`: Führe sie in einem Notebook oder mit `python -m asyncio` aus. Halte für Codeausschnitte mit `phone` eine asynchrone Verbindung über `async with` offen, wie unten unter gehosteten Ressourcen gezeigt.

### Upgrade von 1.0

Siehe die [Migrationstabelle für 2.0](CHANGELOG.md#upgrading-to-20). Diese Version erfordert Core 3. Prüfe deine Add-ons und Abhängigkeits-Pins vor dem Upgrade.
Programme, die `AsyncMobilerun` oder `AsyncDevice` aus `mobilerun_core` importieren, benötigen weiterhin Core 2.
Das folgende Aufzeichnungsbeispiel zeigt, wie ein Cloud-Smartphone mit Core 3 geöffnet wird.
Cloud- und Makro-Ergebnisse speichern weiterhin den Namen der Geräteklasse in `ExecutionResult.device`.
Core 3 verwendet möglicherweise andere Klassennamen für dasselbe Gerät. Lies `phone.id` für die tatsächliche Kennung aus.
Functions-Bindings sind [optional](#functions).

Wenn eine Cloud-Ressource `client=` akzeptiert, wählt der übergebene SDK-Client das Konto und den Endpunkt aus.
Das zusätzliche Übergeben von `api_key=` oder `base_url=` löst eine `DeprecationWarning` aus – selbst bei leeren Zeichenketten.
Lass diese Überschreibungen weg und schließe den Client nach der Verwendung selbst.

### Aufzeichnungen

Zeichne Geräteaktionen einmal auf, um ein wiederverwendbares [Makro](#macros) zu erstellen. Der Recorder erfasst alle Aktionen, die über das verbundene `phone`-Handle ausgeführt werden:

```python
from mobilerun_core import Devices
from mobilerun.core.runs import ScreenRecording

async with Devices() as devices, await devices.get("DEVICE") as phone:
    async with ScreenRecording(phone) as recorded:
        await phone.start_app("com.android.settings")  # Android
        recorded.finish("succeeded")
    print(recorded.run_dir)
```

`ScreenRecording` speichert jede Aktion samt Bildschirm davor und danach. `ActionRecording` speichert nur die Aktionen. Siehe [runs](mobilerun/core/runs/README.md).

### Makros

Wandle eine Aufzeichnung in ein Makro um:

```python
from mobilerun.macro import build_macro

build_macro(recorded.run_dir / "steps.jsonl", "open-settings")
```

Bringe das Smartphone zurück auf den Startbildschirm und spiele es ab. Kein LLM, keine Tokens:

```bash
mobilerun macro replay open-settings DEVICE
```

Prüfe aufgezeichnete Aktionen vor dem Abspielen oder Teilen. Siehe [macros](mobilerun/macro/README.md).

### Zugangsdaten

Core erfordert eine bekannte Vordergrund-App und ein fokussiertes bearbeitbares Feld. Bei paketbezogenen lokalen Zugangsdaten muss die Vordergrund-App dem jeweiligen Paket entsprechen. Schlägt eine Prüfung fehl, verweigert Core die Eingabe.

```python
from mobilerun_core.domains import FileCredentials, type_credential

login = await FileCredentials("credentials.yaml").get("com.example.shop/login")
await type_credential(phone, login, "password")
```

Halte lokale YAML- oder JSON-Dateien privat (`chmod 600` unter POSIX). Für gehostete Agenten siehe [Credential Vault](#credential-vault).

### Maskierung

Übergib die ausgewählten Core-Zugangsdaten über `resources=`. Maskierte Aufnahmen lehnen dateibasierte Handles ab. Core hält Cloud-Werte privat, sodass das Framework sie in normalen Textfeldern nicht erkennen kann. Einzelne Core-Cloud-Handles verlassen sich ausschließlich auf die Erkennung von Passwortfeldern.

```python
from mobilerun_core.domains import EnvCredentials
from mobilerun.core.screen import ScreenProvider

login = await EnvCredentials().get("/login")
screen = ScreenProvider(phone, resources=[login], mask=True)
snapshot = await screen.observe(screenshot=True)
```

Die Maskierung erfolgt per Opt-in und unterliegt [Einschränkungen](mobilerun/core/credentials/README.md#limits); `phone.screenshot()` liefert stets den unbearbeiteten Bildschirm zurück.

Das lokale Agent-Add-on benötigt kein Mobilerun-Cloud-Konto. Gehostete Aufgaben und Cloud-Ressourcen hingegen schon. Enthaltene Kontingente werden zuerst genutzt; kostenpflichtige Buchungen erfordern einen Checkout und die Nutzung kann zulässige kostenpflichtige Mehrnutzung verursachen. Python-Ausschnitte mit `phone` setzen ein verbundenes asynchrones Smartphone voraus. Führe sie in einem asynchronen Kontext aus, damit das Handle auch bei Fehlern geschlossen wird:

```python
from mobilerun_core import Devices

async with Devices() as devices, await devices.get("DEVICE_ID") as phone:
    await phone.observe()
```

### Agent-Aufgaben

#### Lokaler Agent

Das Framework stellt `mobilerun agent run` bereit (vormals `mobilerun run`). Liste installierte Operatoren auf und prüfe die Standardoptionen ohne Smartphone.

```sh
mobilerun plugins list
mobilerun agent run --help
```

Probiere mit dem [Echo-Beispiel-Plugin](mobilerun/addons/README.md#add-options-to-an-installed-operator) und einem als `emulator-5554` laufenden Android-Emulator Folgendes aus. Dieser Operator funktioniert ohne `mobilerun-agents`.

```sh
mobilerun agent run --operator echo --help
mobilerun agent run "hello" --operator echo --uppercase --android -d emulator-5554
```

Stelle `--operator NAME` vor Plugin-Optionen. Die CLI wählt zuerst den Operator aus und parst anschließend dessen Optionen. Ein Plugin-Wert wie `-d` könnte sonst im ersten Durchlauf fälschlicherweise als Geräteoption interpretiert werden.

Lass `--operator` weg, um den Operator namens `agent` auszuwählen. Ist ein kompatibles `mobilerun-agents`-Add-on installiert und konfiguriert, kann dies LLM-Tokens verbrauchen.

```sh
mobilerun agent run "Open Settings" --android -d emulator-5554 --steps 10
```

Jeder Operator steuert seine eigene Maskierung. Prüfe die Hilfe des ausgewählten Operators, bevor du sensible Daten sendest. Verwende `--no-record`, um die Aufzeichnung zu deaktivieren. Der Befehl gibt die Antwort oder die Fehlerursache sowie die Schrittanzahl und den Aufzeichnungspfad (falls verfügbar) aus. Erfolge gehen an stdout (Exit-Code 0), Fehler an stderr (Exit-Code 1). Strg+C beendet mit Code 130.

Das folgende Python-Beispiel verwendet das konfigurierte `mobilerun-agents`-Add-on.

```python
from mobilerun_agents import MobilerunAgent
from mobilerun_core import LocalDevices


async def lookup_order(email: str) -> str:
    """Find the newest order for an email address."""
    return "A-17"


async with await LocalDevices().get("emulator-5554") as phone:
    agent = MobilerunAgent(tools=[lookup_order, phone.tap, phone.type])

    task = await agent.run(device=phone, task="Open the newest order")
    result = await task.wait()
    print(result.message)
```

Verwende `Tasks`, wenn du mehrere Durchläufe auflisten oder nachschlagen möchtest. Mit demselben geöffneten Smartphone und konfigurierten Agenten:

```python
from mobilerun import Tasks

tasks = Tasks(device=phone, agent=agent)
task = await tasks.run(task="Open the newest order")
```

Alles, was du übergibst, erweitert die Standardaktionen des Smartphones. Nenne einzelne Smartphone-Aktionen wie `phone.tap`, um das Smartphone auf diese zu beschränken. Nimm das gesamte Smartphone in die Liste auf, um alle Geräteaktionen bereitzustellen. Übergib deine Funktionen direkt ohne Dekorator. Wenn du ein geöffnetes Postfach hast, kannst du es in dieselbe Liste aufnehmen:

```python
agent = MobilerunAgent(tools=[lookup_order, phone.tap, phone.type, mailbox])
```

Ein konfiguriertes Modell kann LLM-Tokens verbrauchen.

Probiere die [Anleitung für lokale Tasks](tests/demos/LOCAL_TASKS.md) aus, um eine Aufgabe offline auszuführen, ein Android-Smartphone zu verbinden oder deine eigene Agent-Schleife einzubinden. Das Offline-Beispiel benötigt weder Modell noch Konto oder Gerät.

#### Gehosteter Agent

Lass einen KI-Agenten ein Android-Smartphone oder iPhone steuern, indem du das gewünschte Ergebnis beschreibst. Der gehostete Agent navigiert selbstständig durch die Bildschirme:

```bash
mobilerun task run "Open Settings and turn on dark mode" --device DEVICE_ID
mobilerun task list --status running --json
mobilerun task trajectory TASK_ID
```

```python
from mobilerun.core.operator.cloud import CloudAgentOperator

agent = CloudAgentOperator()
result = await agent.do(phone, "Open Settings and turn on dark mode")
print(result.success, result.answer)

await agent.expect(phone, "Dark mode is on")
```

`task trajectory` zeigt jeden Schritt, den der Agent ausgeführt hat. `expect` löst eine Ausnahme aus, wenn die Bedingung nicht erfüllt ist. Siehe [operators](mobilerun/core/operator/README.md).

Wähle mit `--model` ein [Aufgabenmodell](https://docs.mobilerun.ai/tasks#model-selection), zum Beispiel `--model mobilerun/mobile-agent-fast`. Füge `--vision` für Aufgaben hinzu, die Bilder auf dem Bildschirm interpretieren müssen. Um eine Aufgabe zeitgesteuert erneut auszuführen, füge sie als Schritt in einer [Cloud-Routine](https://docs.mobilerun.ai/routines) hinzu. Ein Agent-Schritt nutzt bei jedem Lauf ein Modell; [Makro-Wiedergabe](#macros) wiederholt aufgezeichnete Geräteaktionen ohne Modell.

### Telefonnummern

```bash
mobilerun number create --country US
mobilerun number code NUMBER_ID
mobilerun number release NUMBER_ID  # only a number created for this example
```

```python
from mobilerun_core import PhoneNumbers
from mobilerun.core.phone_number import wait_for_code

async with PhoneNumbers() as numbers:
    number = await numbers.get("NUMBER_ID")
    code = await wait_for_code(number)
# The number stays; release it with `mobilerun number release NUMBER_ID`.
```

| Option | CLI | Beschreibung |
| --- | --- | --- |
| Zuerst enthaltenes Kontingent | `number create --plan included` | Nutzt zuerst das enthaltene Kontingent, mietet danach. |
| Nur enthaltenes Kontingent | `number create --plan included_only` | Nutzt nur das enthaltene Kontingent; mietet nie. |
| Mieten | `number create --plan rent` | Mietet immer. |
| Vorhandene ID | `number status NUMBER_ID` | Prüft eine bereits vorhandene Nummer. |

Wird kein Plan angegeben, gilt die Server-Standardeinstellung.

Verwende `numbers.get("NUMBER_ID")`, um eine vorhandene Nummer auszulesen.
`PhoneNumbers.create()` in Core ist deaktiviert.
Verwende `mobilerun number create`, um eine neue Nummer bereitzustellen. Es können Kosten anfallen.

Siehe [numbers](mobilerun/core/phone_number/README.md).

### Postfächer

```bash
mobilerun mailbox create
mobilerun mailbox code MAILBOX_ID
mobilerun mailbox release MAILBOX_ID  # only a mailbox created for this example
```

Wähle für einen lokalen Operator ein Postfach oder nur dessen Methode zum Abrufen von Codes aus. Verwende den Operator, solange die Sammlung geöffnet ist.

```python
from mobilerun_core import Mailboxes
from mobilerun.core.operator import Operator

async with Mailboxes() as mailboxes:
    mailbox = await mailboxes.get("MAILBOX_ID")
    code = (await mailbox.wait_for_otp(sender="Example")).code
    agent = Operator(tools=[mailbox])  # mailbox_wait_for_otp and mailbox_messages
    limited = Operator(tools=[mailbox.wait_for_otp])  # mailbox_wait_for_otp only
```

| Option | CLI | Beschreibung |
| --- | --- | --- |
| Zuerst enthaltenes Kontingent | `mailbox create --plan included` | Nutzt zuerst das enthaltene Kontingent, mietet danach. |
| Nur enthaltenes Kontingent | `mailbox create --plan included_only` | Nutzt nur das enthaltene Kontingent; mietet nie. |
| Mieten | `mailbox create --plan rent` | Mietet immer. |
| Vorhandene ID | `mailbox status MAILBOX_ID` | Prüft ein Postfach vor dem Einbinden. |

Wird kein Plan angegeben, gilt die Server-Standardeinstellung.

Siehe [Ressourcen-Adapter](mobilerun/core/extensions/README.md#resources).

> [!NOTE]
> Wenn eine Zahlung erforderlich ist, öffnet `mobilerun number create` den Checkout und wartet (`--payment-timeout`).
> Der Postfach-Adapter des Frameworks löst standardmäßig `PaymentRequired` aus, wenn ein Checkout nötig ist.
> `Mailboxes.create()` in Core ist deaktiviert. Verwende `mobilerun mailbox create`, um ein neues Postfach bereitzustellen. Es können Kosten anfallen.

### Proxys

```bash
mobilerun proxy create --country US --type residential
mobilerun proxy bind PROXY_ID DEVICE_ID
# After use, release only the proxy created above, not a reused proxy:
mobilerun proxy release PROXY_ID
```

Erstelle den Proxy über die CLI und verwende anschließend dessen Connect-ID in Python:

```python
from mobilerun_core import ConnectProxyRef

await phone.set_proxy(ConnectProxyRef("PROXY_ID"))
```

| Option | Erstellung mit | Läuft auf |
| --- | --- | --- |
| Standard Residential | `proxy create --type residential` | Cloud-Smartphone; Erstellung von Cloud-Smartphones |
| Dedicated Residential | `proxy create --type dedicated_residential` | Cloud-Smartphone; Erstellung von Cloud-Smartphones |
| Mobilfunk | `proxy create --type mobile` | Cloud-Smartphone; Erstellung von Cloud-Smartphones |
| Vorhandene Connect-ID | `ConnectProxyRef("PROXY_ID")` / `proxy bind PROXY_ID DEVICE_ID` | Cloud-Smartphone; Erstellung von Cloud-Smartphones |
| Benutzerdefiniertes SOCKS5 | `mobilerun.core.proxy.socks5_from_url(...)` | Cloud-Smartphone |
| Benutzerdefiniertes HTTP | `await phone.set_proxy(HttpProxy(...))` | Lokales Android ADB |

Siehe [proxies](mobilerun/core/proxy/README.md).

### Webhooks

Registriere einen HTTPS-Endpunkt und sende anschließend eine signierte Testzustellung:

```bash
mobilerun webhook register https://receiver.example/results
mobilerun webhook ping ENDPOINT_ID
```

```python
from mobilerun.core.webhooks import DEFAULT_WEBHOOK_EVENT, CloudWebhooks

hooks = CloudWebhooks()
registration = await hooks.register(
    "https://receiver.example/results", event_types=[DEFAULT_WEBHOOK_EVENT]
)
delivered, http_status = await hooks.ping(registration.endpoint.id)
```

Bewahre das einmalige Signing-Secret (`registration.secret`) sicher auf. Siehe [webhooks](mobilerun/core/webhooks/README.md).

### Workspace

Lade eine App oder Datei einmalig hoch, um sie auf allen Cloud-Smartphones bereitzuhalten. Die APK und der Zielpfad `/sdcard` unten sind Android-spezifisch:

```bash
mobilerun workspace apps upload app.apk
mobilerun workspace files upload photo.jpg
```

```python
from mobilerun import Workspace

workspace = Workspace()
file = await workspace.upload_file("photo.jpg")
await workspace.push_file(file, phone, "/sdcard/Download/photo.jpg")
```

Siehe [workspace](mobilerun/core/WORKSPACE.md).

### Credential Vault

Speichere Zugangsdaten im Cloud-Vault. Gehostete Agenten erhalten nur eine Referenz darauf, niemals den Wert selbst:

```bash
mobilerun credentials save com.example.shop login
```

Für gehostete Aufgaben können Kosten anfallen. Verwende dasselbe Konto für das Cloud-Smartphone, die Zugangsdaten und die Aufgabe. Dieses Beispiel wählt einen Login anhand seiner Owner-UUID aus.

```python
from mobilerun_core import Credentials
from mobilerun.core.operator import CloudAgentOperator

async def sign_in(phone, credential_id):
    async with Credentials() as credentials:
        login = await credentials.get(credential_id)
        agent = CloudAgentOperator(tools=[login])
        return await agent.do(phone, "Sign in to the Shop app")
```

Die Anfrage gruppiert ausgewählte Namen in `credentials` nach Paket. Lokale Zugangsdaten, andere Ressourcentypen und Operationen schlagen bereits vor dem Absenden fehl.

| Quelle | Klasse / CLI | Funktioniert mit | Wann wählen |
| --- | --- | --- | --- |
| Cloud-Vault | `tools=[login]` / `credentials save` | Gehostete Aufgaben | Vault-Referenzen. |
| Private lokale Datei | `FileCredentials` / `credentials save --local` | Lokale Eingabe über Android Portal | In einer privaten Datei gespeicherte Zugangsdaten. |
| Umgebungsvariablen | `EnvCredentials` / `MOBILERUN_SECRET_`-Variablen | Lokale Eingabe über Android Portal | Über die Umgebung bereitgestellte Zugangsdaten. |

Siehe [credentials](mobilerun/core/credentials/README.md).

## Beispiele

Python-Codeausschnitte verwenden Top-Level-`await`; sofern nicht anders angegeben, ist `phone` eine bestehende asynchrone Cloud-Verbindung, die wie unter [gehostete Ressourcen](#agent-tasks) beschrieben geschlossen wird.

### Mobile QA mit einem Cloud-Agenten

Für Tests mobiler Apps auf echten Geräten gibst du einem KI-Agenten einen Ablauf und das erwartete Ergebnis vor. Dieses End-to-End-Testbeispiel verwendet einen KI-Agenten für Android, um sich anzumelden, ein T-Shirt in den Warenkorb zu legen und zu prüfen, ob der Warenkorb einen Artikel enthält.

```bash
mobilerun workspace apps upload app.apk  # prints the workspace App ID
mobilerun device app install --app-id APP_ID --device DEVICE_ID
mobilerun task run "Open Shop, sign in, add a T-shirt to the cart" --device DEVICE_ID
mobilerun task trajectory TASK_ID
mobilerun workspace apps remove APP_ID  # remove only the app uploaded above
```

Die CLI fragt vor der Installation der App nach einer Bestätigung. Verwende `--yes` für unbeaufsichtigte Installationen.

```python
from mobilerun import Workspace
from mobilerun_core import Devices
from mobilerun.core.operator.cloud import CloudAgentOperator

async with (
    Devices() as devices,
    await devices.get("DEVICE_ID") as phone,
):
    app = await Workspace().upload_app("app.apk")
    await phone.install_app(app.identity)
    agent = CloudAgentOperator()
    result = await agent.do(phone, "Open Shop, sign in, add a T-shirt to the cart")
    print(result.success)
    await agent.expect(phone, "The cart shows 1 item")
```

Aufgaben und Speicher nutzen zuerst enthaltene Kontingente; danach können Prepaid-KI-Credits und zulässige kostenpflichtige Mehrnutzung folgen. Entferne die hochgeladene App, wenn sie nicht mehr benötigt wird.

### Mobile Scraping: Preise nach Ländern prüfen

Mit Mobile Scraping lassen sich Daten aus Apps ohne API erfassen. Hier liest der KI-Smartphone-Agent einen Preis in der deutschen Storefront aus und gibt Produkt, Preis und Währung als getrennte Felder zurück.

```bash
mobilerun proxy create --country DE --type residential
mobilerun device cloud create --country DE --plan minute --proxy PROXY_ID
mobilerun task run "Find the price of a T-shirt on Amazon Germany" --device DEVICE_ID
mobilerun task trajectory TASK_ID
mobilerun device cloud terminate DEVICE_ID
mobilerun proxy release PROXY_ID
```

```python
from pydantic import BaseModel
from mobilerun_core import Devices
from mobilerun.core.operator.cloud import CloudAgentOperator

class Price(BaseModel):
    product: str
    price: str
    currency: str

async with Devices() as devices, await devices.get("DEVICE_ID") as phone:  # from `device cloud create`
    result = await CloudAgentOperator().do(phone, "Find the price of a T-shirt on Amazon Germany", output=Price)
    print(result.output)
# The phone keeps running until `mobilerun device cloud terminate DEVICE_ID`.
```

Gerätezeit, Residential-Traffic und KI-Nutzung verbrauchen zuerst enthaltene Kontingente, danach Prepaid-Guthaben und zulässige kostenpflichtige Mehrnutzung.

### Registrierung mit einer neuen Telefonnummer

Empfange einen SMS-Code und lass ihn vom Agenten eingeben.

```bash
mobilerun number create --country US
```

Starte den Code-Listener in einem zweiten Terminal, **bevor** du die Registrierungsaufgabe ausführst:

```bash
mobilerun number code NUMBER_ID
```

Führe im ersten Terminal die Registrierung aus und gib anschließend den im zweiten Terminal ausgegebenen Code ein:

```bash
mobilerun task run "Sign up in the Shop app with +1... and stop at the code screen" --device DEVICE_ID
mobilerun task run "Enter the code CODE" --device DEVICE_ID
mobilerun number release NUMBER_ID
```

```python
from datetime import datetime, timezone

from mobilerun.core.operator.cloud import CloudAgentOperator
from mobilerun.core.phone_number import wait_for_code
from mobilerun_core import PhoneNumbers

async with PhoneNumbers() as numbers:
    number = await numbers.get("NUMBER_ID")
    agent = CloudAgentOperator()
    since = datetime.now(timezone.utc)
    await agent.do(phone, f"Sign up in the Shop app with {number.phone_number} and stop at the code screen")
    code = await wait_for_code(number, after=since)
    await agent.do(phone, f"Enter the code {code}")
```

Nummern nutzen zuerst die enthaltene Kapazität oder erfordern einen kostenpflichtigen Checkout; Aufgaben verbrauchen zuerst enthaltene KI-Credits, danach Prepaid-Credits und zulässige kostenpflichtige Mehrnutzung.

### Was Agenten mit einem Prompt erledigen

Wähle ein Video für den vollständigen Durchlauf aus.

**Unterkunft buchen**

[![Ein Mobile-Use-Agent sucht auf einem Smartphone nach einer Unterkunft](assets/static-images/demo-apartment-search.gif)](https://youtu.be/VUpCyq1PSXw)

**Trendinhalte finden**

[![Mobilerun findet Trendinhalte](assets/static-images/demo-reddit-trends.gif)](https://youtu.be/7V8S2f8PnkQ)

**B2B-Leads aus Google Maps generieren**

[![Mobilerun generiert B2B-Leads mit Google Maps auf einem Cloud-Gerät](assets/static-images/google-maps.gif)](https://www.youtube.com/watch?v=CaL71WorysA)

## Functions

Eine Function ist ein kleines Python-Skript mit einem typisierten Einstiegspunkt, das die Mobilerun-Plattform für dich ausführt – zum Beispiel als Routine. Installiere das optionale Paket [`mobilerun-functions`](https://pypi.org/project/mobilerun-functions/) samt Geräte-Bindings, um das folgende Beispiel auszuführen.

```bash
pip install 'mobilerun[functions]'
```

```python
from pydantic import BaseModel

from mobilerun_functions import script


class Input(BaseModel):
    name: str = "world"


class Output(BaseModel):
    message: str


@script
def main(input: Input) -> Output:
    return Output(message=f"Hello, {input.name}!")
```

Ein Skript importiert ausschließlich aus `mobilerun_functions`. `@script` (Functions, der Einstiegspunkt, den ein Durchlauf ausführt) und `@tool` (dieses Framework, eine von Agenten aufrufbare `Extension`-Methode) sind voneinander getrennt: `@tool` markiert niemals einen Function-Einstiegspunkt, und der eigene Code von Mobilerun importiert niemals `mobilerun_functions`.

## Mobilerun erweitern

Mobilerun besteht aus kleinen Bausteinen, die ausgetauscht oder erweitert werden können.

### Ein Tool hinzufügen

Eine Erweiterung ist eine Klasse. Jede mit `@tool` dekorierte Methode wird zu einem Tool, das Operatoren aufrufen und Makros erneut abspielen können:

```python
from mobilerun.core.extensions import Extension, tool

class Orders(Extension):
    default_name = "orders"

    @tool
    async def status(self, order_id: str) -> str:
        """Return the shipping status of an order."""
        return "shipped"
```

Siehe [extensions](mobilerun/core/extensions/README.md#build-and-record-an-extension).

### Einen Operator schreiben

Ein Operator legt fest, wie eine Aufgabe auf einem Smartphone ausgeführt wird. Implementiere `_execute`; Aufrufer nutzen `await TapOperator().do(phone, "tap")`:

```python
from mobilerun.core.operator import Operator
from mobilerun.models.results import ExecutionResult

class TapOperator(Operator):
    async def _execute(self, device, instruction, *, output=None, max_steps=None, timeout=None):
        await device.tap(10, 20)
        return ExecutionResult(success=True, answer=instruction, device=type(device).__name__)
```

Siehe [operators](mobilerun/core/operator/README.md#build-your-own-operator).

### Einen CLI-Befehl bereitstellen

Registriere einen [Click](https://click.palletsprojects.com)-Befehl als Entry Point in der `pyproject.toml` des Plugins:

```toml
[project.entry-points."mobilerun.cli"]
hello = "example_plugin.cli:hello"
```

```python
# example_plugin/cli.py
import click

PLUGIN_API_VERSION = 1

@click.command()
def hello():
    click.echo("Hello from a plugin")
```

`mobilerun hello` gibt nun die Begrüßung aus. Siehe [plugins](mobilerun/addons/README.md#write-a-plugin).

## Einstellungen

Einstellungen erfolgen über Umgebungsvariablen. Setze sie in der Shell oder in CI:

| Variable | Wirkung | Standard |
| --- | --- | --- |
| `MOBILERUN_API_KEY` | Cloud-API-Schlüssel für Python und CI. | Gespeicherter Login |
| `MOBILERUN_LOG_LEVEL` | `quiet`, `normal`, `verbose` oder `debug`. | `normal` |
| `MOBILERUN_USER_CONFIG_DIR` | Ordner für Konfiguration, Zugangsdaten, Aufzeichnungen und Makros. | Benutzer-Konfigurationsordner |
| `MOBILERUN_CONFIG` | Pfad zu einer anderen `config.yaml`. | `config.yaml` im Konfigurationsordner |
| `MOBILERUN_RUNS_DIR` | Speicherort für Aufzeichnungen. | `runs` im Konfigurationsordner |
| `MOBILERUN_MACRO_DIRECTORY` | Speicherort für Makros. | `macros` im Konfigurationsordner |
| `MOBILERUN_MACRO_DELAY` | Sekunden zwischen den einzelnen Makroaktionen bei der Wiedergabe. | `1.0` |
| `MOBILERUN_CREDENTIALS_FILE` | Lokale Zugangsdatendatei. | `credentials.yaml` im Konfigurationsordner |
| `MOBILERUN_CLOUD_TASK_TIMEOUT_SECONDS` | Maximale Wartezeit für eine Cloud-Aufgabe. | `1800` |

Um das Argument `DEVICE` auszulassen, speichere ein Standardgerät:

```bash
mobilerun device set-default DEVICE
```

Das Framework selbst sendet keine Telemetrie-Ereignisse. Siehe [Konfiguration](mobilerun/config/README.md), [Makro-Einstellungen](mobilerun/macro/README.md) und [Telemetrie](mobilerun/telemetry/README.md).

## Häufige Fragen

- **Ist ein physisches Smartphone erforderlich?** Nein. Starte mit einem [lokalen Android-Emulator](#local-phone) oder einem [Cloud-Smartphone für KI-Agenten](#cloud-phone-for-ai-agents).
- **Funktioniert Computer Use für Android und iOS identisch?** Beide Plattformen nutzen dieselbe Geräteschnittstelle, die unterstützten Aktionen unterscheiden sich jedoch. Für ein echtes iPhone [verbinde ein vorhandenes Gerät](#connect-your-own-phone) oder wähle dedizierte Cloud-Hardware.
- **Wie kann ein Chat-Assistent als Computer-Use-Agent für Android und iOS agieren?** [Verbinde ihn über MCP](#mcp-server-for-android-and-ios), damit ein LLM ein Android-Smartphone oder iPhone per Prompt steuern kann.
- **Wo läuft der Agent?** Das [Agent-Add-on](#agent-tasks) läuft lokal; gehostete Aufgaben laufen in der Mobilerun Cloud und erfordern ein Cloud-Konto.
- **Ist es kostenlos?** Das Framework steht unter der [MIT-Lizenz](#license). Lokale Geräteskripte benötigen weder Modell noch Cloud-Schlüssel. Cloud-Smartphones und gehostete Aufgaben nutzen zuerst enthaltene Credits, danach Prepaid-Credits und zulässige kostenpflichtige Mehrnutzung.

## Dokumentation

| Leitfäden | Referenz |
| --- | --- |
| [Framework-Schnellstart](https://docs.mobilerun.ai/framework/quickstart) | [SDK-Referenz](https://docs.mobilerun.ai/framework/sdk/reference) |
| [Cloud-Schnellstart](https://docs.mobilerun.ai/quickstart) | [CLI-Leitfaden](mobilerun/cli/README.md) |
| [Geräteeinrichtung](https://docs.mobilerun.ai/framework/guides/device-setup) | [Paketübersicht](mobilerun/README.md) · [Changelog](CHANGELOG.md) |

## Feedback und Community

Feedback ist jederzeit willkommen: Welche Smartphone-Workflows haben funktioniert und was stand im Weg? Melde Fehler oder schlage Funktionen in den [GitHub Issues](https://github.com/droidrun/mobilerun/issues) vor oder diskutiere auf [Discord](https://discord.gg/ZZbKEZZkwK), [Telegram](https://t.me/+_r43WkbbyiA1OGUy) oder [X](https://x.com/mobilerun_ai) mit.

## Mitwirken

Informationen zu Entwicklungsumgebung, Tests und Sicherheitsprüfungen (`bandit -r mobilerun`, `safety scan`) findest du in [CONTRIBUTING.md](CONTRIBUTING.md).

## Lizenz

Mobilerun ist unter der [MIT License](LICENSE) lizenziert.
