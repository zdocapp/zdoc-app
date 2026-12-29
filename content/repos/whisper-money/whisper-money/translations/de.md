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

## Jetzt in Rust

Seit v1.0.0 läuft das Backend auf [Laravel Rust](https://laravel.com/rust/docs/0.x), einem 1:1-Ersatz der Laravel-(PHP-)App, mit der es begonnen hat. In der Produktion auf demselben Server, mit derselben Datenbank und demselben Konto gemessen, antworten die Hauptseiten 31 % schneller und sind 32 % früher vollständig geladen: [die Zahlen, Seite für Seite](rust/README.md#performance-php-vs-rust).

Du hostest bereits eine 0.x-Version selbst? Sieh dir [Upgrade von 0.x](#upgrading-from-0x) an, bevor du das neue Image pullst.

## Funktionen

- 🔐 **Datenschutz zuerst** — Deine Daten gehören dir, wir verkaufen sie nie. Hoste es selbst, richte die KI auf ein [lokales Modell](#ai-provider) und [schalte die Telemetrie ab](#telemetry), damit alles vollständig auf deiner eigenen Infrastruktur bleibt
- 🏦 **Bankkontenverwaltung** — Verfolge mehrere Konten an einem Ort, per Hand, aus einem Import oder direkt von deiner Bank synchronisiert über [Open Banking](#bank-connections-open-banking)
- 📊 **Transaktionskategorisierung** — Automatische und manuelle Kategorisierung
- 🤖 **Automatisierungsregeln** — Lege Regeln fest, um Transaktionen automatisch zu kategorisieren
- 📈 **Finanzielle Einblicke** — Verstehe deine Ausgabemuster

## Tech-Stack

- **Backend:** [Laravel Rust](https://laravel.com/rust/docs/0.x) (Axum und Tokio), in [`rust/`](rust/README.md)
- **Frontend:** React 19, Inertia.js v3, TypeScript
- **Styling:** Tailwind CSS v4
- **Datenbank:** MySQL 8, das auch die Queue, den Cache und standardmäßig die Sessions enthält
- **Redis:** optional, für die Sessions
- **Tests:** `cargo test` und Vitest

## Designsystem

Die Oberfläche folgt einem kleinen Designsystem auf Basis von shadcn/ui und Tailwind-Tokens:

- [`docs/design-system.md`](docs/design-system.md): die Regeln (Tokens, Komponenten, Beträge, Diagramme, Seitenmuster) und der Katalog bekannter Lücken.
- [whisper.money/design-system](https://whisper.money/design-system): Live-Vorschauen der echten Komponenten mit Hell/Dunkel-, Datenschutzmodus- und Diagramm-Theme-Umschaltern.

## Lokal ausführen

Um die App auszuprobieren, [starte das Docker-Image](#running-with-docker-production-image). Um daran zu arbeiten, brauchst du [Rust](https://rustup.rs) (rustup installiert die festgelegte Toolchain), [Bun](https://bun.sh), Node.js mit npm (ein Installationsskript ruft es auf), Docker für die Datenbank und den `mysql`-Client, der das Schema lädt.

1. **Repository klonen und MySQL starten:**

```bash
git clone https://github.com/whisper-money/whisper-money.git
cd whisper-money
docker run -d --name whisper-money-mysql -p 127.0.0.1:3306:3306 \
  -e MYSQL_ROOT_PASSWORD=secret -e MYSQL_DATABASE=whisper_money mysql:8.0
```

2. **Backend starten:**

```bash
cd rust
cp .env.example .env          # then set DB_PASSWORD=secret
cargo run -- key:generate
cargo run -- migrate
cargo run                     # http://localhost:8000
```

3. **Vite starten**, in einem anderen Terminal im Wurzelverzeichnis des Repositorys, für das Frontend mit Hot Reloading:

```bash
bun install
export WAYFINDER_COMMAND="env APP_BASE_PATH=. LOG_CHANNEL=stderr rust/target/debug/whisper-money wayfinder:generate"
bun run dev
```

Die App ist unter **<http://localhost:8000>** erreichbar. E-Mails, etwa die zur Bestätigung eines neuen Kontos, werden in die Ausgabe des Backends geschrieben. [`rust/README.md`](rust/README.md) enthält den Rest: Tests, Worker und Scheduler sowie das Datenbankschema.

## Mit Docker ausführen (Produktions-Image)

`ghcr.io/whisper-money/whisper-money` enthält alles in einem Container: den Webserver, die Queue-Worker und den Scheduler. `latest` ist der neueste Build; um auf einer Version zu bleiben, verwende deren Tag (`1.0.0`, `1.0` oder `1`).

1. **Repository holen**, wegen der Compose-Datei, und die Produktions-Umgebungsdatei kopieren:

```bash
git clone https://github.com/whisper-money/whisper-money.git
cd whisper-money
cp .env.production.example .env
```

2. **Verschlüsselungsschlüssel generieren** und in `.env` als `APP_KEY` setzen. Bewahre ihn auf: Bank-Zugangsdaten und Zwei-Faktor-Geheimnisse lassen sich ohne ihn nicht lesen.

```bash
docker run --rm ghcr.io/whisper-money/whisper-money:latest whisper-money key:generate --show
```

3. **`DB_PASSWORD`** in `.env` setzen und `APP_URL` auf die Adresse, unter der du die App öffnen wirst. Jede andere, selbst `127.0.0.1` statt `localhost`, zeigt einen `400 Bad request`.

4. **Dienste starten:**

```bash
docker compose -f docker-compose.production.yml up -d
```

Die Anwendung ist unter `http://localhost:8080` verfügbar. Bis du einen Mail-Anbieter konfigurierst, gehen E-Mails in das Log des Containers. Das gilt auch für den Link, der ein neues Konto bestätigt:

```bash
docker compose -f docker-compose.production.yml logs app | grep verify-email
```

Um einen anderen Port zu verwenden, setze ihn in `.env` als `APP_PORT` (`APP_PORT=3000`) und in `APP_URL` und führe `up -d` erneut aus.

Um die Sessions in Redis statt in MySQL zu halten, setze `SESSION_DRIVER=redis` und `REDIS_HOST=redis` in `.env` und starte auch den optionalen Dienst:

```bash
docker compose -f docker-compose.production.yml --profile redis up -d
```

## Bereitstellung auf Coolify

Whisper Money kann über unsere Docker-Compose-Vorlage einfach auf [Coolify](https://coolify.io) bereitgestellt werden.

### Schnelle Bereitstellung

1. Erstelle in Coolify eine neue Ressource und wähle **Docker Compose**
2. Wähle **Empty Compose File** als Quelle
3. Füge den Inhalt unserer Vorlage ein:
   👉 **[whisper-money.yaml](https://raw.githubusercontent.com/whisper-money/whisper-money/main/templates/coolify/whisper-money.yaml)**
4. Führe `docker run --rm ghcr.io/whisper-money/whisper-money:latest whisper-money key:generate --show` auf einer beliebigen Maschine mit Docker aus, speichere die Ausgabe als `APP_KEY` in den **Environment Variables** von Coolify und stelle bereit!
5. Öffne die App und registriere dich. Bis du `MAIL_MAILER` und dessen Zugangsdaten setzt, wird keine Mail versendet: Der Link, der dein Konto bestätigt, steht im Log des `whisper-money`-Containers (suche nach `verify-email`)

Die Vorlage enthält:

- Whisper-Money-Anwendungscontainer
- MySQL-8.0-Datenbank mit Health-Checks
- Persistente Volumes für Daten und Speicher
- Automatisch generierte Datenbank-Zugangsdaten

## Konfiguration

### Erforderliche Umgebungsvariablen

Die Coolify-Vorlage und `.env.production.example` setzen bereits die mit ✓ markierten.

| Variable           | Wert | |
| ------------------ | ----- | - |
| `APP_KEY`          | Was `whisper-money key:generate --show` ausgibt, ausgeführt wie in den Schritten oben. Leer gelassen erzeugt jeder Start einen neuen, und was der letzte verschlüsselt hat, ist verloren | |
| `APP_URL`          | Die Adresse, unter der die App bereitgestellt wird. Andere Hosts erhalten einen `400`, abgesehen von ihren Subdomains | ✓ |
| `DB_HOST`, `DB_PORT`, `DB_DATABASE`, `DB_USERNAME`, `DB_PASSWORD` | Die MySQL-Datenbank | ✓ |
| `CACHE_STORE`      | `database`: Mit einem anderen Wert startet der Container nicht | ✓ |
| `QUEUE_CONNECTION` | `database`: Mit einem anderen Wert startet der Container nicht | ✓ |
| `MAIL_MAILER`      | `resend` (mit `RESEND_API_KEY`), `smtp` (mit `MAIL_HOST`, `MAIL_PORT`, `MAIL_USERNAME` und `MAIL_PASSWORD`), `ses` (mit `AWS_ACCESS_KEY_ID`, `AWS_SECRET_ACCESS_KEY` und `AWS_DEFAULT_REGION`) oder `log`, das sie nur in das Log des Containers schreibt | ✓ |

### Optionale Umgebungsvariablen

| Variable                | Standard | Beschreibung                                                                                                                         |
| ----------------------- | -------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| `DRIP_EMAILS_ENABLED`   | `true`   | Drip-E-Mails aktivieren (Willkommen, Onboarding, Feedback)                                                                           |
| `REGISTRATION_ENABLED`  | `true`   | Auf `false` setzen, um öffentliche Registrierungen zu schließen (die `/register`-Routen geben 403 zurück und alle Registrierungs-CTAs werden ausgeblendet), während `/login` offen bleibt |
| `SUBSCRIPTIONS_ENABLED` | `false`  | Stripe-Abonnements aktivieren                                                                                                        |
| `STRIPE_KEY`            | -        | Stripe Publishable Key                                                                                                               |
| `STRIPE_SECRET`         | -        | Stripe Secret Key                                                                                                                    |
| `STRIPE_WEBHOOK_SECRET` | -        | Stripe-Webhook-Signierschlüssel                                                                                                      |
| `AI_PROVIDER`           | `gemini` | KI-Anbieter für jede KI-Funktion (`gemini`, `ollama` oder `openai-compatible`)                                                       |
| `ENABLEBANKING_APP_ID`  | -        | Aktiviert [Bankverbindungen](#bank-connections-open-banking); leer lässt sie ausgeschaltet                                         |
| `TELEMETRY_ENABLED`     | `true`   | Auf `false` setzen, um keine Nutzungsereignisse an Whisper Money zu senden ([Telemetrie](#telemetry))                               |
| `EMAIL_VERIFICATION_ENABLED` | `true` | Auf `false` setzen, um neue Nutzer ohne E-Mail-Bestätigung zuzulassen                                                              |
| `SESSION_DRIVER`        | `database` | Wo die Sessions liegen: `database`, `redis`, `file` oder `cookie`                                                                  |
| `REDIS_HOST`, `REDIS_PORT`, `REDIS_USERNAME`, `REDIS_PASSWORD`, `REDIS_DB` | `127.0.0.1`, `6379`, -, -, `0` | Das Redis für `SESSION_DRIVER=redis`; das Image startet keines. `REDIS_URL` ersetzt sie alle |
| `LOG_CHANNEL`           | `stderr` | `stderr` (`docker logs`) oder `daily` (Dateien in `storage/logs`)                                                                    |
| `TRUSTED_PROXIES`       | alle     | Kommagetrennte IPs oder CIDRs der Proxys, deren `X-Forwarded-*`-Header vertraut wird. Auf einem öffentlichen Server setzen          |
| `RUN_MIGRATIONS`        | `true`   | Auf `false` setzen, um beim Start nur das Schema zu prüfen, ohne zu migrieren                                                        |
| `RUN_WORKERS`           | `true`   | Auf `false` setzen, um in diesem Container keine Queue-Worker laufen zu lassen                                                       |
| `RUN_SCHEDULER`         | `true`   | Auf `false` setzen, um in diesem Container keinen Scheduler laufen zu lassen. Nur ein Container darf ihn ausführen                   |
| `PASSPORT_PRIVATE_KEY` / `PASSPORT_PUBLIC_KEY` | - | OAuth-Signierschlüssel. Leer: Der Container verwendet das Paar in `storage/keys/oauth-*.key` oder erzeugt andernfalls eines in `storage/oauth-*.key` und verwendet es bei jedem Deployment erneut. Zum Rotieren beide löschen und anschließend neu starten |

[`docker/rust/README.md`](docker/rust/README.md) erklärt das Image ausführlicher.

### Telemetrie

Telemetrie ist standardmäßig aktiviert. Das veröffentlichte Image sendet Nutzungsereignisse (Seitenaufrufe, Klicks ohne den angeklickten Text und was in der App getan wird), versehen mit deiner Domain, an das PostHog von Whisper Money und verknüpft sie mit der E-Mail-Adresse und dem Namen der angemeldeten Person. Zum Abschalten setze dies und führe `up -d` erneut aus (auf Coolify: neu bereitstellen). PostHog wird dann nie gestartet. Ein Browser, der die App zuvor genutzt hat, kann eine gespeicherte Seite noch einmal mit aktivierter Telemetrie öffnen, bis seine nächste Anfrage an den Server erfolgt:

```dotenv
TELEMETRY_ENABLED=false
```

### Upgrade von 0.x

Diese Schritte gelten für das Docker-Image und Coolify. Eine mit `setup.sh` erstellte Installation führt den PHP-Code des Repositorys aus, den 1.0.1 zusammen mit dem Skript entfernt hat, und hat noch keinen Upgrade-Pfad: Führe darauf kein `whispermoney upgrade` aus, da es die Entfernung nachziehen und auf halbem Weg stehen bleiben würde. Binde sie stattdessen an das letzte 0.x-Release, was auch die Upgrade-Aufforderung beendet (falls du bereits gepullt hast, holt derselbe Befehl den Code zurück; das Datenbank-Volume bleibt unberührt):

```bash
git checkout v0.2.16
```

Die Datenbank, das Storage-Volume und `APP_KEY` werden übernommen: Behalte alle drei. Neu in diesem Image: [Telemetrie](#telemetry), aktiv, sofern du sie nicht abschaltest. Das 0.x-Image führte PHP mit einem integrierten Redis aus, und das neue startet mit einigen seiner Einstellungen nicht:

1. Sichere deinen `APP_KEY`. Falls du nie einen gesetzt hast, hat 0.x den verwendeten beim Start in sein Log geschrieben: Kopiere ihn, bevor du den Container neu erstellst, und setze ihn dann.
2. Sichere die Datenbank.
3. Starte das letzte 0.x-Image, `ghcr.io/whisper-money/whisper-money:v0.2.16-production`, einmal, auch wenn du bereits 0.2.16 ausführst: Mit Compose setze `WHISPER_IMAGE` in `.env` darauf und führe `up -d` aus; auf Coolify ändere die `image:`-Zeile und stelle neu bereit. Es wendet die letzten PHP-Migrationen an, was das neue Image nicht kann: Ohne sie verweigert es den Start.
4. Lass es laufen, bis dieser Zähler nicht mehr sinkt. Das neue Image kann nicht ausführen, was 0.x eingereiht hat: Es verschiebt es nach `failed_jobs`.

```bash
docker compose -f docker-compose.production.yml exec mysql \
  sh -c 'mysql -uroot -p"$MYSQL_ROOT_PASSWORD" "$MYSQL_DATABASE" -e "SELECT COUNT(*) FROM jobs"'
```

5. Ändere diese Variablen in deiner `.env`. Auf Coolify füge die Vorlage erneut ein oder bearbeite diese Zeilen in deiner Compose-Datei:

| Variable                   | 0.x             | Jetzt                                        |
| -------------------------- | --------------- | -------------------------------------------- |
| `LOG_CHANNEL`              | `stack`         | `stderr`, oder entfernen                     |
| `LOG_LEVEL`                | `error`         | `info`, wenn `MAIL_MAILER=log`, sonst erscheinen die Mails nicht |
| `CACHE_STORE`              | `redis`         | `database`                                   |
| `SESSION_DRIVER`           | `redis`         | `database`, oder `redis` mit einem eigenen Redis |
| `REDIS_HOST`, `REDIS_PORT` | `127.0.0.1`     | Entfernen, außer du betreibst ein Redis      |
| `APP_URL`                  | Jeder Wert funktionierte | Die Adresse, unter der du die App öffnest. Jeder andere Host erhält einen `400` |
| `APP_KEY`                  | Konnte leer sein | Der von dir gesicherte                       |
| `AI_PROVIDER`              | Jeder `laravel/ai`-Anbieter | `gemini`, `ollama` oder `openai-compatible` ([KI-Anbieter](#ai-provider)) |

6. Setze das Image zurück auf `ghcr.io/whisper-money/whisper-money:latest` (mit Compose: `WHISPER_IMAGE` entfernen), pulle es und starte es. Nutzer, die „Angemeldet bleiben“ nicht angehakt haben, melden sich einmal erneut an.

Um bei PHP zu bleiben, binde das letzte 0.x-Image fest: `ghcr.io/whisper-money/whisper-money:v0.2.16-production`.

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
| `ENABLEBANKING_PRIVATE_KEY_PATH` | -        | Pfad zum RSA-Privatschlüssel, relativ zu `/app` im Container (z. B. `storage/keys/enablebanking.pem`) |
| `ENABLEBANKING_REDIRECT_URL`     | -        | `${APP_URL}/open-banking/callback`                                                                    |

Lege den Schlüssel im Storage-Volume ab, wo der Benutzer der App ihn lesen kann:

```bash
docker compose -f docker-compose.production.yml exec app mkdir -p storage/keys
docker compose -f docker-compose.production.yml cp enablebanking.pem app:/app/storage/keys/
docker compose -f docker-compose.production.yml exec app chown www-data storage/keys/enablebanking.pem
```

Alle drei werden gemeinsam benötigt. Fehlt auch nur eine, bleibt Open Banking
ausgeschaltet und nichts anderes wird beeinträchtigt.

## KI-Anbieter

Die KI-Funktionen von Whisper Money (Transaktionskategorisierung,
Vorschläge für Automatisierungsregeln und Zusammenfassungen) verwenden
standardmäßig Google **Gemini**. Der Anbieter ist unabhängig vom Modell
konfigurierbar:

- `gemini`, der Standard;
- `ollama`, ein selbst gehosteter **[Ollama](https://ollama.com)**-Server, der die KI-Verarbeitung vollständig
  lokal und privat hält: Daten verlassen deine Infrastruktur nie;
- `openai-compatible`, für [jeden Endpunkt, der die OpenAI-API spricht](#any-openai-compatible-endpoint).

Jeder andere Name scheitert, wenn die KI-Funktion ausgeführt wird.

| Variable                     | Standard              | Beschreibung                                                             |
| ---------------------------- | --------------------- | ------------------------------------------------------------------------ |
| `AI_PROVIDER`                | `gemini`              | Anbieter für alle KI-Funktionen. Einmal setzen, um alles umzuschalten.  |
| `AI_SUGGESTIONS_PROVIDER`    | `AI_PROVIDER`         | Überschreibt den Anbieter nur für Regelvorschläge.                      |
| `AI_CATEGORIZATION_PROVIDER` | `AI_PROVIDER`         | Überschreibt den Anbieter nur für die Transaktionskategorisierung.       |
| `AI_REPORTS_PROVIDER`        | `AI_PROVIDER`         | Überschreibt den Anbieter nur für die Statistik-Berichtszusammenfassungen. |
| `AI_MONTHLY_SUMMARY_PROVIDER`| `AI_PROVIDER`         | Überschreibt den Anbieter nur für die Monatszusammenfassung.            |
| `AI_SUGGESTIONS_MODEL`       | `gemini-flash-latest` | Modell für Regelvorschläge.                                              |
| `AI_CATEGORIZATION_MODEL`    | `gemini-flash-latest` | Modell für die Transaktionskategorisierung.                              |
| `AI_REPORTS_MODEL`           | `gemini-flash-latest` | Modell für die Statistik-Berichtszusammenfassungen.                     |
| `AI_MONTHLY_SUMMARY_MODEL`   | `gemini-flash-latest` | Modell für die Monatszusammenfassung.                                   |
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
AI_REPORTS_MODEL=gemma3:12b
AI_MONTHLY_SUMMARY_MODEL=gemma3:12b
```

Stelle sicher, dass das Modell zuerst auf dem Ollama-Server geladen wird (`ollama pull gemma3:12b`).
Setze jede `*_MODEL`-Variable auf ein Modell, das dieser Server hat.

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
AI_MONTHLY_SUMMARY_MODEL=orcarouter/auto
```

`orcarouter/auto` lässt OrcaRouter das Modell auswählen; die direkte Nennung
(`provider/model-name`) funktioniert ebenfalls. Jeder andere OpenAI-kompatible
Endpunkt folgt der gleichen Form – nur die URL und die Modellnamen ändern sich.

## Lizenz

Dieses Werk ist unter einer
[Creative Commons Attribution-NonCommercial 4.0 International License][cc-by-nc] lizenziert.

[cc-by-nc]: https://creativecommons.org/licenses/by-nc/4.0/
[cc-by-nc-shield]: https://img.shields.io/badge/License-CC%20BY--NC%204.0-lightgrey.svg
