<h1 align="center">Universeller KI-Agent</h1>

<picture>
  <source media="(prefers-color-scheme: light)" srcset="https://github.com/ai-forever/giga_agent/blob/v0.1/docs/images/giga-agent_light_logo.png">
  <source media="(prefers-color-scheme: dark)" srcset="https://github.com/ai-forever/giga_agent/blob/v0.1/docs/images/giga-agent_dark_logo.png">
  <img alt="Shows a black and red Giga Agent Logo in light color mode and a white and red in dark color mode" src="docs/images/giga-agent_dark_logo.png"  width="full">
</picture>

[ [Русский](https://www.zdoc.app/ru/ai-forever/giga_agent) | 
[中文](https://www.zdoc.app/zh/ai-forever/giga_agent) | 
[English](https://www.zdoc.app/en/ai-forever/giga_agent) | 
[Español](https://www.zdoc.app/es/ai-forever/giga_agent) ]

**GigaAgent kann verschiedenste Aufgaben mithilfe von mehr als 30 integrierten Tools und Sub-Agenten lösen.**

[![Deploy to DO](https://www.deploytodo.com/do-btn-blue.svg)](https://cloud.digitalocean.com/apps/new?repo=https://github.com/ai-forever/giga_agent/tree/main)

Beispielsweise ermöglicht er die Verarbeitung großer Dateien per Code (eine Excel-Datei mit Zehntausenden von Zeilen), [ein Meme zu erstellen](docs/examples/memes/chat.pdf), [das Geschäftsmodell eines Startups zu beschreiben](docs/examples/lean_canvas/lean_canvas.pdf) oder [eine Landingpage zu bauen](docs/examples/changelog_landing/changelog_landing.pdf).
Dafür nutzt GigaAgent Sub-Agenten, eine REPL-Umgebung zur Codeausführung und externe Dienste.

GigaAgent wurde im Rahmen des Projekts [GigaChain](https://github.com/ai-forever/gigachain) entwickelt – einem Open-Source-Toolkit für die Entwicklung von LLM-Anwendungen und Multi-Agenten-Systemen.

GigaAgent kann:

- mit verschiedenen Modellen arbeiten, die [in LangChain verfügbar sind](https://python.langchain.com/docs/integrations/chat/#all-chat-models): GigaChat, ChatGPT, Anthropic und weiteren
- Code im Chat mithilfe einer REPL-Umgebung ähnlich zu [Jupyter-Notebooks](https://jupyter.org/) ausführen
- externe Dienste über den Konnektoren-Katalog anbinden: Yandex Mail, Kalender und Disk, VK, GitHub und andere MCP-Server
- Tools zur Datenanalyse, Bildgenerierung sowie Erstellung von Präsentationen und Landingpages nutzen
- Bilder über verschiedene Anbieter generieren: GigaChat, FusionBrain, OpenAI
- Ergebnisse über interaktive Widgets im Chat anzeigen: E-Mails, Kalender, Dateien
- geplante Aufgaben ausführen und über Kanäle in Telegram antworten
- lokal oder in der Cloud mithilfe von Docker laufen
- Wissen aus Ihren Dokumenten mithilfe von RAG anwenden

## Demo

<img src="docs/images/demo.gif" width=500>

Beispiele für die Arbeit mit GigaAgent im PDF-Format:

- [Clustering von Kommentaren in VK](docs/examples/cluster_comments/clusters_ru.pdf)
- [Stimmungsanalyse von Kommentaren in VK und Ausgabe der wichtigsten Beschwerden](docs/examples/sentiment_analysis/sentiment_analysis.pdf)
- [Erstellung einer Website mit einer Änderungsliste auf Basis der zuletzt geschlossenen PRs](docs/examples/changelog_landing/changelog_landing.pdf)

Beispiele für die Arbeit von Sub-Agenten sowie ausführliche Informationen dazu finden Sie im Abschnitt [Sub-Agenten](SUBAGENTS.md).
Eine Beschreibung der verfügbaren Tools und des Prozesses zur Erstellung neuer Tools finden Sie im Abschnitt [Tools in GigaAgent](TOOLS.md)

## Schnellstart

1. Installieren Sie das Paket:
  ```bash
   uv add giga_agent
  ```
  Für eine lokale isolierte Umgebung über Jupyter installieren Sie das Extra:
  ```bash
   pip install -U "giga-agent[jupyter]"
  ```
2. Starten Sie den Dev-Server:
  ```bash
   uv run giga_agent dev
  ```
3. Öffnen Sie im Browser:
  ```text
   http://localhost:9090
  ```

Standard-Anmeldedaten bei der Erstinitialisierung (wenn noch keine Benutzer in der Datenbank existieren):

- `admin@example.com`
- `giga_agent_admin`

Für die erste Antwort des Agenten öffnen Sie die Einstellungen und fügen eine Verbindung zu einem Modellanbieter (Tab „Verbindungen“) sowie ein Sprachmodell hinzu. Für die Arbeit mit Dokumenten und Speicher werden Embeddings benötigt, für die Codeausführung eine Sandbox. Schritt für Schritt: [Erster Chat](https://agent.giga.chat/docs/next/quickstart/first-chat).

## Start über Docker

Das Standalone-Image startet UI und API in einem einzigen Prozess auf Port `9090`, verwendet SQLite und speichert Daten unter `/data/.giga_agent`:

```bash
docker run --rm -it \
  -p 9090:9090 \
  -v giga-agent-data:/data/.giga_agent \
  ghcr.io/ai-forever/giga_agent:latest
```

Docker Compose startet separate Dienste (nginx, PostgreSQL, Redis, Qdrant) für das Self-Hosting:

```bash
cp .env.example .env   # заполните минимум GIGA_AGENT_SECRET_KEY
make build
make up                # UI на http://localhost:8123
```

Details und Umgebungsvariablen: [Start über Docker](https://agent.giga.chat/docs/next/quickstart/docker) und [env-Referenz](docs/configuration/env.md).

## Dokumentation

Die vollständige Dokumentation befindet sich auf einer eigenen Website – <https://agent.giga.chat/docs/> – in zwei Versionen (stabiles PyPI-Paket und aktueller `main`-Branch) und in zwei Sprachen:

- [Schnellstart](https://agent.giga.chat/docs/next/quickstart/local) – Installation, erster Chat, Docker
- [Benutzerhandbuch](https://agent.giga.chat/docs/next/user-guide/chat) – Chat, Projekte, Konnektoren, Yandex-Dienste, Widgets, geplante Aufgaben, Kanäle
- [Funktionen & Anforderungen](https://agent.giga.chat/docs/next/user-guide/capabilities) – was sofort funktioniert und was konfiguriert werden muss
- [Für Entwickler](https://agent.giga.chat/docs/next/developer/architecture) – Architektur, Module, Integrationen, GenUI
- [Betrieb](https://agent.giga.chat/docs/next/operations/configuration) – Konfiguration, isolierte Umgebung, gemeinsamer Server, Fehlerbehebung

## Technologie-Stack

### Backend

- **Python 3.11+** – modernes Python mit async/await
- **[LangGraph 1.2](https://github.com/langchain-ai/langgraph)** – State Machine für KI-Agenten von LangChain
- **[FastAPI](https://fastapi.tiangolo.com/)** – hochperformantes Web-Framework
- **[SQLAlchemy 2.0](https://www.sqlalchemy.org/)** – Async-ORM mit Unterstützung für SQLite und PostgreSQL
- **[Alembic](https://alembic.sqlalchemy.org/)** – Migrationssystem mit Multi-Scope-Unterstützung
- **Redis** – Caching und Distributed Locks (über [cashews](https://github.com/Krukov/cashews))
- **[Qdrant](https://qdrant.tech/)** – Vektorspeicher für RAG und Speicher
- **[E2B](https://e2b.dev/)** – Cloud-Sandboxes zur sicheren Codeausführung
- **Docker SDK** – Verwaltung lokaler Sandbox-Container
- **Jupyter Server** – optionales Extra `giga-agent[jupyter]` für eine Admin-only `local_jupyter`-Sandbox mit einem Singleton-Prozess pro Agent

### Frontend

- **[React 19](https://react.dev/)** – neueste Version von React
- **[TypeScript 5.8](https://www.typescriptlang.org/)** – statische Typisierung
- **[Vite 8](https://vitejs.dev/)** – schneller Build und Dev-Server
- **[Tailwind CSS 4](https://tailwindcss.com/)** – Utility-First-CSS-Framework
- **[Radix UI](https://www.radix-ui.com/)** – Headless-UI-Komponenten
- **[LangGraph SDK](https://github.com/langchain-ai/langgraph/tree/main/libs/sdk-js)** – Integration mit LangGraph für Streaming
- **[Framer Motion](https://www.framer.com/motion/)** – Animationen

### Infrastruktur

- **Docker & Docker Compose** – Containerisierung
- **Nginx** – Reverse Proxy für Produktion
- **PostgreSQL** – Produktionsdatenbank (Dual-Database: LangGraph + App)
- **SQLite** – Entwicklungsdatenbank

## Für Entwickler

Wichtige CLI-Befehle:

- Migrationsstatus prüfen:
  ```bash
  giga_agent check
  ```
- Migrationen anwenden:
  ```bash
  giga_agent migrate
  ```
- Migrationen generieren:
  ```bash
  giga_agent makemigrations
  ```
- Alembic-Befehle weiterleiten:
  ```bash
  giga_agent alembic --scope core upgrade head
  ```
- LangGraph-Konfiguration exportieren:
  ```bash
  giga_agent export-langgraph-json
  ```

Informationen zum Aufbau von Modulen, Tools und Erweiterungspunkten finden Sie im [Entwicklerbereich](https://agent.giga.chat/docs/next/developer/architecture).

## Weitere Materialien

- 📖 Vollständige Dokumentation: <https://agent.giga.chat/docs/>
- Sub-Agenten: [SUBAGENTS.md](SUBAGENTS.md)
- Tools: [TOOLS.md](TOOLS.md)
- Env-Referenz: [docs/configuration/env.md](docs/configuration/env.md)
- Observability für lokale Starts: [docs/configuration/observability-local.md](docs/configuration/observability-local.md)

## Mitwirken

PRs und Issues sind willkommen. Bei größeren Änderungen empfiehlt es sich, vorab ein Proposal in einem Issue mit erwartetem Effekt und Validierungsplan zu beschreiben.

## Lizenz

Das Projekt steht unter der MIT-Lizenz. Siehe Datei [LICENSE](LICENSE).
