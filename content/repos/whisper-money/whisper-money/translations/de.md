<p align="center">
  <img src="https://whisper.money/images/og_whisper_money.png?20260215075346" alt="Whisper Money" width="100%">
</p>
<p align="center">
<a href="https://zdoc.app/de/whisper-money/whisper-money">Deutsch</a> |
<a href="https://zdoc.app/es/whisper-money/whisper-money">Español</a> |
<a href="https://zdoc.app/fr/whisper-money/whisper-money">français</a> |
<a href="https://zdoc.app/ja/whisper-money/whisper-money">日本語</a> |
<a href="https://zdoc.app/ko/whisper-money/whisper-money">한국어</a> |
<a href="https://zdoc.app/pt/whisper-money/whisper-money">Português</a> |
<a href="https://zdoc.app/ru/whisper-money/whisper-money">Русский</a> |
<a href="https://zdoc.app/zh/whisper-money/whisper-money">中文</a>
</p>

# Whisper Money

<img src="https://github.com/whisper-money/whisper-money/actions/workflows/ci.yml/badge.svg" /> [![CC BY-NC 4.0][cc-by-nc-shield]][cc-by-nc]

**Der sicherste Weg, deine Finanzen zu verstehen.**

Whisper Money ist eine datenschutzorientierte persönliche Finanzanwendung, die dir hilft, deine Ausgaben zu verfolgen, zu kategorisieren und zu verstehen. Wir verkaufen deine Daten nicht und erstellen keine Werbeprofile. Der gesamte Code ist öffentlich, sodass du genau nachvollziehen kannst, wohin deine Daten fließen.

> 💬 **Tritt unserer Community bei:** Egal, ob du ein Nutzer bist, der Hilfe sucht, oder ein Entwickler, der beitragen möchte – wir freuen uns über dich in unserem [Discord-Server](https://discord.gg/m8hUhx6D9D)! Teile Feedback, stelle Fragen, diskutiere neue Funktionen oder verbringe einfach Zeit mit gleichgesinnten Datenschutz-Enthusiasten.

## Funktionen

- 🔐 **Datenschutz zuerst** — Deine Daten gehören dir, wir verkaufen sie nie. Hoste es selbst und richte die KI auf ein [lokales Modell](#ai-provider), damit alles vollständig auf deiner eigenen Infrastruktur bleibt
- 🏦 **Bankkontenverwaltung** — Verfolge mehrere Konten an einem Ort, per Hand, aus einem Import oder direkt von deiner Bank synchronisiert über [Open Banking](#bank-connections-open-banking)
- 📊 **Transaktionskategorisierung** — Automatische und manuelle Kategorisierung
- 🤖 **Automatisierungsregeln** — Lege Regeln fest, um Transaktionen automatisch zu kategorisieren
- 📈 **Finanzielle Einblicke** — Verstehe deine Ausgabemuster

## Tech-Stack

- **Backend:** Laravel 13, PHP 8.5
- **Frontend:** React 19, Inertia.js v3, TypeScript
- **Styling:** Tailwind CSS v4
- **Datenbank:** MySQL
- **Cache/Queue:** Redis
- **Tests:** Pest v4

## Designsystem

Die Oberfläche folgt einem kleinen Designsystem auf Basis von shadcn/ui und Tailwind-Tokens:

- [`docs/design-system.md`](docs/design-system.md): die Regeln (Tokens, Komponenten, Beträge, Diagramme, Seitenmuster) und der Katalog bekannter Lücken.
- [whisper.money/design-system](https://whisper.money/design-system): Live-Vorschauen der echten Komponenten mit Hell/Dunkel-, Datenschutzmodus- und Diagramm-Theme-Umschaltern.

## Lokal ausführen

### Schnellstart (empfohlen)

Der einfachste Einstieg ist unser automatisiertes Setup-Skript:

```bash
bash <(curl -fsSL https://whisper.money/setup.sh)
```

Besuche nach der Installation einfach **<https://whisper.money.localhost>** in deinem Browser.

### Manuelle Einrichtung

Wenn du die Einrichtung lieber manuell vornehmen möchtest:

1. **Repository klonen:**

```bash
git clone https://github.com/whisper-money/whisper-money.git
cd whisper-money
```

1. **Setup-Skript ausführen:**

```bash
whispermoney install
```

### Verfügbare Befehle

> **Wichtig:** Du musst `whispermoney install` ausführen, bevor du einen anderen Befehl verwendest. Wenn du den Installationsschritt überspringst, funktionieren Befehle wie `start` nicht.

Nach der Installation kannst du den Befehl `whispermoney` für gängige Aufgaben verwenden:

```bash
# Start all services
whispermoney start

# Stop all services
whispermoney stop

# Upgrade to latest version
whispermoney upgrade

# Interactive menu
whispermoney
```

### Entwicklungsserver

Für aktive Entwicklung mit Hot Reload:

```bash
composer run dev
```

Dadurch werden gleichzeitig gestartet:

- PHP-Entwicklungsserver (über den [Portless](https://portless.sh)-HTTPS-Proxy)
- Queue-Worker
- Log-Viewer (Pail)
- Vite-Entwicklungsserver

Die Anwendung ist unter **<https://dev.whisper.money.localhost>** verfügbar. In Git-Worktrees wird der Branch-Name automatisch vorangestellt (z. B. `https://fix-ui.dev.whisper.money.localhost`).

## Mit Docker ausführen (Produktions-Image)

Zum lokalen Testen des Produktions-Docker-Images:

1. **Kopiere die Produktions-Umgebungsdatei:**

```bash
cp .env.production.example .env
```

1. **Starte die Dienste:**

```bash
docker compose -f docker-compose.production.yml up -d
```

Die Anwendung ist unter `http://localhost:8080` verfügbar.

Um einen anderen Port zu verwenden, setze `APP_PORT`:

```bash
APP_PORT=3000 docker compose -f docker-compose.production.yml up -d
```

## Bereitstellung auf Coolify

Whisper Money kann über unsere Docker-Compose-Vorlage einfach auf [Coolify](https://coolify.io) bereitgestellt werden.

### Schnelle Bereitstellung

1. Erstelle in Coolify eine neue Ressource und wähle **Docker Compose**
2. Wähle **Empty Compose File** als Quelle
3. Füge den Inhalt unserer Vorlage ein:
   👉 **[whisper-money.yaml](https://raw.githubusercontent.com/whisper-money/whisper-money/main/templates/coolify/whisper-money.yaml)**
4. Bereitstellen!

Die Vorlage enthält:

- Whisper-Money-Anwendungscontainer
- MySQL-8.0-Datenbank mit Health-Checks
- Persistente Volumes für Daten und Speicher
- Automatisch generierte Datenbank-Zugangsdaten

### Erforderliche Umgebungsvariablen

| Variable         | Beschreibung                                              |
| ---------------- | --------------------------------------------------------- |
| `RESEND_API_KEY` | E-Mail-Dienst-API-Schlüssel (für Passwort-Resets, Benachrichtigungen) |

> **Hinweis**: `APP_KEY` und `APP_URL` werden automatisch konfiguriert. Der Container generiert beim ersten Start einen `APP_KEY`, falls keiner angegeben wurde.

### Optionale Umgebungsvariablen

| Variable                | Standard | Beschreibung                                                                                                                         |
| ----------------------- | -------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| `DRIP_EMAILS_ENABLED`   | `true`   | Drip-E-Mails aktivieren (Willkommen, Onboarding, Feedback)                                                                           |
| `REGISTRATION_ENABLED`  | `true`   | Auf `false` setzen, um öffentliche Registrierungen zu schließen (die `/register`-Routen geben 403 zurück und alle Registrierungs-CTAs werden ausgeblendet), während `/login` offen bleibt |
| `SUBSCRIPTIONS_ENABLED` | `false`  | Stripe-Abonnements aktivieren                                                                                                        |
| `STRIPE_KEY`            | -        | Stripe Publishable Key                                                                                                               |
| `STRIPE_SECRET`         | -        | Stripe Secret Key                                                                                                                    |
| `STRIPE_WEBHOOK_SECRET` | -        | Stripe-Webhook-Signierschlüssel                                                                                                      |
| `AI_PROVIDER`           | `gemini` | KI-Anbieter für jede KI-Funktion (`gemini`, `ollama`, `openai`, ...)                                                                |
| `ENABLEBANKING_APP_ID`  | -        | Aktiviert [Bankverbindungen](#bank-connections-open-banking); leer lässt sie ausgeschaltet                                         |
| `RUN_SCHEDULER`         | `true`   | Auf `false` setzen, um den Scheduler in diesem Container gestoppt zu halten (die Queue-Worker laufen weiterhin). Nur `true` oder `false` |
| `PASSPORT_PRIVATE_KEY` / `PASSPORT_PUBLIC_KEY` | - | OAuth-Signierschlüssel. Leer: Der Container behält ein generiertes Paar in `storage/keys/oauth-*.key` und verwendet es bei jedem Deployment erneut. Zum Rotieren `storage/keys/oauth-*.key` und `storage/oauth-*.key` löschen und anschließend neu starten |

## Bankverbindungen (Open Banking)

Das Verbinden einer Bank – der Ablauf, der ein Jahr an Bewegungen abruft und
sie selbst aktuell hält – läuft über [EnableBanking](https://enablebanking.com),
einen lizenzierten Open-Banking-Aggregator. Es ist **optional** und ein
kostenpflichtiger Drittanbieterdienst, daher wird eine Self-Hosted-Installation
standardmäßig ohne diese Funktion ausgeliefert.

Ohne sie läuft die App einwandfrei: Konten werden per Hand angelegt oder aus
einem CSV-Import befüllt, und Broker sowie Börsen (Indexa Capital, Coinbase,
Binance, Bitpanda, Wise, Interactive Brokers) verbinden sich mit ihrem eigenen
API-Schlüssel und berühren EnableBanking nie. Die Bankverbindung wird einfach
nirgendwo in der UI angeboten.

Um sie zu aktivieren, benötigst du zwei Dinge von EnableBanking: eine
**Anwendungs-ID** und ein **RSA-Schlüsselpaar**, dessen öffentlicher Teil bei
dieser Anwendung registriert ist – jeder API-Aufruf ist ein mit dem privaten
Teil signiertes JWT (`RS256`, die Anwendungs-ID als `kid`). Die Redirect-URL der
Anwendung muss `<APP_URL>/open-banking/callback` lauten, wohin die Bank den
Nutzer zurückleitet.

| Variable                         | Standard | Beschreibung                                                                                          |
| -------------------------------- | -------- | ----------------------------------------------------------------------------------------------------- |
| `ENABLEBANKING_APP_ID`           | -        | Die Anwendungs-ID                                                                                     |
| `ENABLEBANKING_PRIVATE_KEY_PATH` | -        | Pfad zum RSA-Privatschlüssel, relativ zum Projektroot (z. B. `storage/keys/enablebanking.pem`)        |
| `ENABLEBANKING_REDIRECT_URL`     | -        | `${APP_URL}/open-banking/callback`                                                                    |

Alle drei werden gemeinsam benötigt. Fehlt auch nur eine, bleibt Open Banking
ausgeschaltet und nichts anderes wird beeinträchtigt.

## KI-Anbieter

Die KI-Funktionen von Whisper Money (Transaktionskategorisierung und
Vorschläge für Automatisierungsregeln) laufen auf [`laravel/ai`](https://github.com/laravel/ai)
und verwenden standardmäßig Google **Gemini**. Der Anbieter ist unabhängig vom
Modell konfigurierbar, sodass du die App auf **jeden von `laravel/ai`
unterstützten Textanbieter** richten kannst – `gemini`, `openai`, `anthropic`,
`azure`, `groq`, `xai`, `deepseek`, `mistral`, einen selbst gehosteten
**[Ollama](https://ollama.com)**-Server oder `openai-compatible` für jeden
Endpunkt, der die OpenAI-API spricht. Ollama ist der Hauptfall, weil es die
KI-Verarbeitung vollständig lokal und privat hält – Daten verlassen deine
Infrastruktur nie –, aber der Schalter ist generisch.

Jeder Anbieter benötigt eigene, für `laravel/ai` konfigurierte Anmeldedaten
(z. B. `GEMINI_API_KEY`, `OPENAI_API_KEY`, `ANTHROPIC_API_KEY` oder
`OLLAMA_URL`). Ein unbekannter oder nicht-textueller Anbieter scheitert schnell,
wenn die KI-Funktion ausgeführt wird.

| Variable                     | Standard              | Beschreibung                                                             |
| ---------------------------- | --------------------- | ------------------------------------------------------------------------ |
| `AI_PROVIDER`                | `gemini`              | Anbieter für alle KI-Funktionen. Einmal setzen, um alles umzuschalten.  |
| `AI_SUGGESTIONS_PROVIDER`    | `AI_PROVIDER`         | Überschreibt den Anbieter nur für Regelvorschläge.                      |
| `AI_CATEGORIZATION_PROVIDER` | `AI_PROVIDER`         | Überschreibt den Anbieter nur für die Transaktionskategorisierung.       |
| `AI_REPORTS_PROVIDER`        | `AI_PROVIDER`         | Überschreibt den Anbieter nur für die Statistik-Berichtszusammenfassungen. |
| `AI_SUGGESTIONS_MODEL`       | `gemini-flash-latest` | Modell für Regelvorschläge.                                              |
| `AI_CATEGORIZATION_MODEL`    | `gemini-flash-latest` | Modell für die Transaktionskategorisierung.                              |
| `AI_REPORTS_MODEL`           | `gemini-flash-latest` | Modell für die Statistik-Berichtszusammenfassungen.                     |
| `AI_REPORTS_TIMEOUT`         | `30`                  | Sekunden, bevor ein Bericht ohne seine KI-Zusammenfassung veröffentlicht wird. |
| `GEMINI_API_KEY`             | -                     | Erforderlich, wenn der Anbieter `gemini` ist.                            |
| `OLLAMA_URL`                 | `http://localhost:11434` | Ollama-Server-URL (verwendet, wenn der Anbieter `ollama` ist).        |
| `OLLAMA_API_KEY`             | -                     | Optional; nur hinter einem authentifizierenden Proxy erforderlich.      |
| `OPENAI_COMPATIBLE_URL`      | -                     | Basis-URL eines OpenAI-kompatiblen Endpunkts (erforderlich, wenn der Anbieter `openai-compatible` ist). |
| `OPENAI_COMPATIBLE_API_KEY`  | -                     | Optional; wird bei Setzung als Bearer-Token gesendet.                    |

### Beispiel: vollständig lokale KI mit Ollama

```dotenv
AI_PROVIDER=ollama
OLLAMA_URL=http://ollama.example.local:11434
AI_SUGGESTIONS_MODEL=gemma3:12b
AI_CATEGORIZATION_MODEL=gemma3:12b
```

Stelle sicher, dass das Modell zuerst auf dem Ollama-Server geladen wird
(`ollama pull gemma3:12b`). Jeder andere Anbieter folgt dem gleichen Muster:
Setze `AI_PROVIDER`, die Anmeldedaten dieses Anbieters und die `*_MODEL`-Variablen
auf eines seiner Modelle. Gemini bleibt die Standardeinstellung, daher sind
bestehende Bereitstellungen nicht betroffen.

### Jeder OpenAI-kompatible Endpunkt

Viele Dienste und lokale Server sprechen die OpenAI-Chat-Completions-API, ohne
OpenAI zu sein: Router-/Gateway-Dienste wie
[OrcaRouter](https://www.orcarouter.ai/), lokale Laufzeiten wie LM Studio oder
vLLM, gehostete Inferenz wie Together oder Fireworks, eine LiteLLM-Instanz oder
dein eigener Unternehmensproxy. Setze `AI_PROVIDER=openai-compatible` und
richte die App auf einen davon.

- `OPENAI_COMPATIBLE_URL` ist **erforderlich** – es ist die Basis-URL, an die die App
  `chat/completions` anhängt; gib also die versionierte Wurzel an (z. B. `.../v1`).
  Leer lassen führt zum Scheitern, wenn die KI-Funktion läuft.
- `OPENAI_COMPATIBLE_API_KEY` ist **optional** – wenn gesetzt, wird es als
  `Authorization: Bearer <key>` gesendet. Lass es für einen lokalen Server ohne
  Authentifizierung leer.
- Die `*_MODEL`-Variablen müssen ein Modell benennen, **das dieser Endpunkt
  bereitstellt**. Es gibt keinen Standard, und die Gemini-Standards sind dafür
  bedeutungslos.
- Es gibt einen **einzigen** `openai-compatible`-Slot, sodass jeweils nur ein
  solcher Endpunkt konfiguriert werden kann. Um zwei zu erreichen, setze einen
  Router davor.

Beispiel mit OrcaRouter:

```dotenv
AI_PROVIDER=openai-compatible
OPENAI_COMPATIBLE_URL=https://api.orcarouter.ai/v1
OPENAI_COMPATIBLE_API_KEY=sk-orca-...
AI_SUGGESTIONS_MODEL=orcarouter/auto
AI_CATEGORIZATION_MODEL=orcarouter/auto
AI_REPORTS_MODEL=orcarouter/auto
```

`orcarouter/auto` lässt OrcaRouter das Modell auswählen; die direkte Nennung
(`provider/model-name`) funktioniert ebenfalls. Jeder andere OpenAI-kompatible
Endpunkt folgt der gleichen Form – nur die URL und die Modellnamen ändern sich.

## Lizenz

Dieses Werk ist unter einer
[Creative Commons Attribution-NonCommercial 4.0 International License][cc-by-nc] lizenziert.

[cc-by-nc]: https://creativecommons.org/licenses/by-nc/4.0/
[cc-by-nc-shield]: https://img.shields.io/badge/License-CC%20BY--NC%204.0-lightgrey.svg
