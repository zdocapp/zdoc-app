[中文](https://zdoc.app/zh/jae-jae/cronx) |
[Deutsch](https://zdoc.app/de/jae-jae/cronx) |
[English](https://zdoc.app/en/jae-jae/cronx) |
[Español](https://zdoc.app/es/jae-jae/cronx) |
[français](https://zdoc.app/fr/jae-jae/cronx) |
[日本語](https://zdoc.app/ja/jae-jae/cronx) |
[한국어](https://zdoc.app/ko/jae-jae/cronx) |
[Português](https://zdoc.app/pt/jae-jae/cronx) |
[Русский](https://zdoc.app/ru/jae-jae/cronx)

# Cronx

Ein plattformübergreifender, leichtgewichtiger Task-Scheduler mit erweiterten Funktionen.

> 🌟 **Empfohlen**: [OllaMan](https://ollaman.com/) – Leistungsstarker Ollama AI Model Manager.

## Einführung

Cronx ist ein plattformübergreifender, leichtgewichtiger Task-Scheduler, der die Verwaltung geplanter Aufgaben vereinfacht. Er ist in Go geschrieben und bietet eine moderne, effiziente Lösung für die Aufgabenautomatisierung mit Funktionen auf Enterprise-Niveau.

### Hauptfunktionen

- **🚀 Plattformübergreifende Unterstützung**: Läuft nahtlos unter Linux, macOS, Windows und in Docker-Umgebungen
- **📝 Einfache Konfiguration**: YAML-basierte Konfigurationsdateien für einfache Aufgabendefinition und -verwaltung
- **⏰ Flexible Zeitplanung**: Unterstützung für Standard-Cron-Ausdrücke, vordefinierte Zeitpläne (`@daily`, `@hourly`) und intervallbasierte Planung (`@every 30s`)
- **🔄 Intelligente Parallelitätssteuerung**: Drei Parallelitätsrichtlinien – mehrere Instanzen zulassen, überspringen falls aktiv oder Ausführungen in die Warteschlange stellen
- **⚡ Wiederholungsmechanismus**: Automatische Wiederholung mit konfigurierbaren Versuchen und Verzögerungen bei fehlgeschlagenen Aufgaben
- **⏱️ Timeout-Verwaltung**: Maximale Ausführungszeit für Aufgaben festlegen, um hängende Prozesse zu verhindern
- **📊 Echtzeit-Überwachung**: Integrierter HTTP-API-Server für Live-Statusüberwachung und Health-Checks
- **📁 Ausgabeverwaltung**: Aufgabenausgaben zur besseren Übersicht in bestimmte Logdateien umleiten
- **🌍 Zeitzonen-Unterstützung**: Aufgaben so konfigurieren, dass sie in bestimmten Zeitzonen laufen
- **🔧 Umgebungsvariablen**: Unterstützung für globale und aufgabenspezifische Umgebungsvariablen
- **🏃 Einmalige Ausführung**: Aufgaben zu Testzwecken sofort und ohne Zeitplan ausführen
- **📋 Aufgabenvalidierung**: Integrierte Konfigurationsvalidierung, um Fehler vor dem Deployment zu erkennen
- **🐳 Docker-bereit**: Offizielle Docker-Images mit Docker-Compose-Unterstützung für einfaches Deployment
- **🔍 Versionsverwaltung**: Automatische Versionserkennung aus Git-Tags mit Unterstützung für Entwicklungsbuilds

## Installation

Du kannst Cronx mit einer der folgenden Methoden installieren:

### Mit `go install`

Stelle sicher, dass Go installiert ist, und führe dann folgenden Befehl aus:

```shell
go install github.com/jae-jae/cronx@latest
```

### Herunterladen von GitHub Releases

Alternativ kannst du das vorkompilierte Binary von der [Releases-Seite](https://github.com/jae-jae/cronx/releases) auf GitHub herunterladen. Wähle die passende Version für dein Betriebssystem, lade das Binary herunter und füge es zum `PATH` deines Systems hinzu.

### Mit Docker

Du kannst Cronx mit Docker unter Verwendung des offiziellen Images aus der GitHub Container Registry ausführen:

```shell
# Pull the latest image
docker pull ghcr.io/jae-jae/cronx:latest

# Run with a configuration file
docker run -p 8665:8665 -v $(pwd)/cronx.yaml:/app/cronx.yaml ghcr.io/jae-jae/cronx:latest
```

### Mit Docker Compose

Für ein einfacheres Deployment kannst du Docker Compose verwenden. Erstelle eine `docker-compose.yml`-Datei:

```yaml
version: "3.8"

services:
  cronx:
    image: ghcr.io/jae-jae/cronx:latest
    container_name: cronx
    ports:
      - "8665:8665"  # HTTP API port for status monitoring
    volumes:
      - ./cronx.yaml:/app/cronx.yaml:ro
      - ./logs:/app/logs
    restart: unless-stopped
    environment:
      - TZ=Asia/Shanghai # Set your timezone
```

Führe anschließend aus:

```shell
docker-compose up -d
```

Nach dem Start des Containers kannst du auf die HTTP-API zur Statusüberwachung zugreifen:

```shell
# Check container status
curl http://localhost:8665/health

# Monitor task status
curl http://localhost:8665/status
```

## Verwendung

Eine Cron-Aufgabe ausführen:

```shell
cronx
```

Pfad zur Konfigurationsdatei angeben:

```shell
cronx -c cronx.yaml
```

Aufgaben einmalig ausführen, typischerweise zu Testzwecken:

```shell
cronx run task1 task2
# or
cronx -c cronx.yaml run task1 task2
```

Alle konfigurierten Aufgaben mit ihren Zeitplänen auflisten:

```shell
cronx list
```

Den Status laufender und wartender Aufgaben prüfen (erfordert einen laufenden `cronx`-Daemon):

```shell
cronx status
```

Konfigurationsdatei validieren:

```shell
cronx validate
```

Versionsinformationen anzeigen:

```shell
cronx version
```

### Hintergrundbetrieb mit PM2

Für Produktionsumgebungen kannst du PM2 verwenden, um Cronx als Hintergrunddienst auszuführen:

```shell
# Install PM2 globally
npm install -g pm2

# Start Cronx as a background service
pm2 start cronx -c cronx.yaml

# Monitor the service
pm2 logs cronx
pm2 status

# Stop the service
pm2 stop cronx

# Restart the service
pm2 restart cronx

# Save PM2 configuration to start on system boot
pm2 save
pm2 startup
```

## Konfiguration

Die Konfigurationsdatei `cronx.yaml` dient zum Definieren von Aufgaben und ihren Zeitplänen. Standardmäßig sucht Cronx im aktuellen Verzeichnis nach dieser Datei.

### Grundkonfiguration

Unten siehst du ein Beispiel für eine Grundkonfiguration:

```yaml
# scheduled task list
tasks:
  task1:
    schedule: "@every 1s"
    commands:
      - echo "hello world1!"
```

### Vollständige Konfiguration

Hier ist ein Beispiel für eine vollständigere Konfiguration:

```yaml
# Global Settings
settings:
  timezone: "UTC"
  log_path: "/var/log/cronx.log" # Optional: cronx log file path

# Set global environment variables
env:
  KEY1: value1
  KEY2: value2

# Scheduled task list
tasks:
  simple-task:
    schedule: "@every 1s"
    commands:
      - echo "Simple task executed at $(date)"

  task-with-retry:
    schedule: "@every 30s"
    dir: /tmp
    commands:
      - echo "Task with retry and timeout"
      - curl -f "http://example.com/api" # This might fail
    timeout: "10s" # Task timeout
    output: "/var/log/api-task.log" # Task output file
    concurrency: "skip" # Skip if already running
    on_failure:
      retries: 3 # Retry 3 times on failure
      retry_delay: "5s" # Wait 5s between retries
    env:
      API_KEY: "your-api-key"

  backup-task:
    schedule: "0 2 * * *" # Daily at 2 AM
    commands:
      - /usr/local/bin/backup.sh
      - echo "Backup completed"
    timeout: "1h" # 1 hour timeout
    output: "/var/log/backup.log"
    concurrency: "queue" # Queue if already running

  quick-task:
    schedule: "@every 10s"
    commands:
      - echo "Quick task"
      - ls -la

  long-running-task:
    schedule: "@every 1m"
    commands:
      - sleep 90 # This will take longer than schedule interval
    concurrency: "skip" # Skip if previous run is still active
```

### Konfigurationsanleitung

Die folgende Tabelle beschreibt die in der Konfigurationsdatei `cronx.yaml` verwendeten Felder:

| Feld                                  | Standard                    | Beschreibung                                  |
| ------------------------------------- | --------------------------- | --------------------------------------------- |
| settings                              |                             | Globale Einstellungen                         |
| settings.timezone                     | (aktuelle Server-Zeitzone)  | Zeitzone für den Cron-Job festlegen           |
| settings.log_path                     |                             | Optionaler Logdateipfad für Cronx-Ausgaben    |
| settings.api_port                     | 8665                        | HTTP-API-Server-Port zur Statusüberwachung    |
| env                                   |                             | Globale Umgebungsvariablen                    |
| tasks                                 |                             | Liste der geplanten Aufgaben                  |
| tasks.[taskID]                        |                             | Eindeutige Aufgaben-ID                        |
| tasks.[taskID].schedule               |                             | Cron-Ausdruck                                 |
| tasks.[taskID].dir                    | (aktuelles Arbeitsverzeichnis) | Verzeichnis für die Befehlsausführung      |
| tasks.[taskID].commands               |                             | Liste der Befehle                             |
| tasks.[taskID].env                    |                             | Umgebungsvariablen für den aktuellen Befehl   |
| tasks.[taskID].output                 |                             | Aufgabenausgabe in eine Datei umleiten        |
| tasks.[taskID].timeout                |                             | Timeout-Dauer der Aufgabe (z. B. `"1h"`, `"30m"`) |
| tasks.[taskID].concurrency            | `"allow"`                   | Parallelitätsrichtlinie: `"allow"`, `"skip"`, `"queue"` |
| tasks.[taskID].on_failure             |                             | Konfiguration für Fehlerbehandlung            |
| tasks.[taskID].on_failure.retries     | 0                           | Anzahl der Wiederholungsversuche bei Fehlschlag |
| tasks.[taskID].on_failure.retry_delay | `"1s"`                      | Verzögerung zwischen Wiederholungsversuchen   |

### Parallelitätsrichtlinien

- **allow**: Mehrere Instanzen derselben Aufgabe dürfen gleichzeitig laufen (Standard)
- **skip**: Ausführung überspringen, wenn die Aufgabe bereits läuft
- **queue**: Die neue Ausführung in die Warteschlange stellen, bis die aktuelle beendet ist

### Erweiterte Aufgabensteuerung

- **Timeout-Unterstützung**: Maximale Ausführungszeit für Aufgaben festlegen
- **Wiederholungsmechanismus**: Fehlgeschlagene Aufgaben automatisch mit konfigurierbaren Verzögerungen wiederholen
- **Ausgabeumleitung**: Aufgabenausgaben in bestimmte Logdateien umleiten
- **Parallelitätsverwaltung**: Steuern, wie gleichzeitige Ausführungen behandelt werden

## Statusüberwachung

cronx bietet Echtzeit-Statusüberwachung über einen HTTP-API-Server, der automatisch zusammen mit dem Daemon gestartet wird.

### Konfiguration

Füge den API-Port zu deiner Konfigurationsdatei hinzu:

```yaml
settings:
  api_port: 8665  # Default port, optional
```

### Verwendung

1. **Den `cronx`-Daemon starten** (dadurch startet auch der API-Server):
   ```shell
   cronx -c cronx.yaml
   ```

2. **Status aus einem anderen Terminal prüfen**:
   ```shell
   cronx status -c cronx.yaml
   ```

### API-Endpunkte

Die HTTP-API stellt die folgenden Endpunkte bereit:

- `GET /status` – Detaillierte Aufgabenstatusinformationen abrufen
- `GET /health` – Health-Check-Endpunkt

Beispiel für die API-Nutzung:
```shell
# Get status as JSON
curl http://localhost:8665/status

# Health check
curl http://localhost:8665/health
```

### Statusinformationen

Der Befehl `status` zeigt:
- **Laufende Aufgaben**: Aktuell ausgeführte Aufgaben mit Instanz-IDs, Startzeiten und Laufzeiten
- **Wartende Aufgaben**: Aufgaben in der Warteschlange mit Wartezeiten (bei Verwendung von `concurrency: "queue"`)
- **Echtzeit-Updates**: Live-Daten vom laufenden `cronx`-Daemon

## Cron-Ausdrücke

Eine ausführliche Dokumentation findest du in der [robfig/cron-Dokumentation](https://pkg.go.dev/github.com/robfig/cron).

Ein Cron-Ausdruck besteht aus sechs durch Leerzeichen getrennten Feldern:

```shell
* * * * * *
| | | | | |
| | | | | +-- Seconds (0 - 59)
| | | | +---- Minutes (0 - 59)
| | | +------ Hours (0 - 23)
| | +-------- Day of the month (1 - 31)
| +---------- Month (1 - 12) (or JAN-DEC)
+------------ Day of the week (0 - 6) (or SUN-SAT)
```

### Vordefinierte Zeitpläne

Anstelle eines Cron-Ausdrucks kannst du vordefinierte Zeitpläne verwenden:

| Eintrag                | Beschreibung                                 | Entspricht      |
| ---------------------- | -------------------------------------------- | --------------- |
| @yearly (oder @annually) | Einmal jährlich, Mitternacht, 1. Januar    | 0 0 0 1 1 \*    |
| @monthly               | Einmal monatlich, Mitternacht, 1. des Monats | 0 0 0 1 \* \*   |
| @weekly                | Einmal wöchentlich, Mitternacht Sa/So        | 0 0 0 \* \* 0   |
| @daily (oder @midnight) | Einmal täglich, Mitternacht                 | 0 0 0 \* \* \*  |
| @hourly                | Einmal stündlich, zu Beginn der Stunde       | 0 0 \* \* \* \* |

### Intervalle

Du kannst Jobs auch so planen, dass sie in festen Intervallen ausgeführt werden:

```shell
@every <duration>
```

wobei „duration“ eine Zeichenkette ist, die von `time.ParseDuration` (http://golang.org/pkg/time/#ParseDuration) akzeptiert wird.

Zum Beispiel plant `@every 1h30m10s` einen Job so, dass er alle 1 Stunde, 30 Minuten und 10 Sekunden ausgeführt wird.

Hinweis: Das Intervall berücksichtigt nicht die Laufzeit des Jobs. Wenn ein Job 3 Minuten läuft und alle 5 Minuten geplant ist, liegt zwischen den Ausführungen eine Leerlaufzeit von 2 Minuten.

## Aus dem Quellcode bauen

### Voraussetzungen

- Go 1.24 oder neuer
- Make (optional)

### Build-Befehle

```shell
# Build for current platform
make build

# Build for all platforms
make build-all

# Run tests
make test

# Run tests with coverage
make test-coverage

# Validate configuration
make validate

# Install to system
make install
```

## Verwandte Projekte

- [robfig/cron](https://github.com/robfig/cron)
