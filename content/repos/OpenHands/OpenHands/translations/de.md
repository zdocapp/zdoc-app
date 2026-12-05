<a name="readme-top"></a>

<div align="center">
  <img src="https://assets.openhands.dev/logo-whitebackground.png" alt="OpenHands logo" width="340">
  <h1 align="center" style="border-bottom: none">Agent Canvas</h1>
  <p align="center">
    <strong>Die selbstgehostete Entwickler-Steuerzentrale für Coding-Agenten und Automatisierungen.</strong>
  </p>
  <p align="center">
    Führe OpenHands, Claude Code, Codex, Gemini, Pi, OpenCode oder jeden ACP-kompatiblen Agenten über lokale, entfernte und Cloud-Backends aus.
  </p>
</div>
<div align="center">
  <a href="https://github.com/OpenHands/OpenHands/actions/workflows/ci.yml"><img src="https://img.shields.io/github/actions/workflow/status/OpenHands/OpenHands/ci.yml?branch=main&style=for-the-badge" alt="CI status"></a>
  <a href="https://www.npmjs.com/package/@openhands/agent-canvas"><img src="https://img.shields.io/npm/v/%40openhands%2Fagent-canvas?style=for-the-badge&logo=npm" alt="npm version"></a>
  <a href="https://docs.openhands.dev/openhands/usage/agent-canvas/backends"><img src="https://img.shields.io/badge/Documentation-000?logo=googledocs&logoColor=FFE165&style=for-the-badge" alt="Documentation"></a>
  <a href="https://go.openhands.dev/slack"><img src="https://img.shields.io/badge/Slack-Join%20the%20community-611f69?logo=slack&logoColor=white&style=for-the-badge" alt="Join us on Slack"></a>
</div>
<div align="center">
  <a href="#quickstart">Schnellstart</a> |
  <a href="./docs/README.md">Dokumentation</a> |
  <a href="./docs/SELF_HOSTING.md">Self-Hosting</a> |
  <a href="https://docs.openhands.dev/openhands/usage/agent-canvas/acp-agents">ACP-Agenten</a> |
  <a href="https://docs.openhands.dev/openhands/usage/agent-canvas/prebuilt-automations">Automatisierungen</a> |
  <a href="https://go.openhands.dev/slack">Slack</a>
</div>
<p align="center">
  <img src="https://assets.openhands.dev/screenshot/automation-preview.png" alt="Agent Canvas Automatisierungsvorschau" width="100%">
</p>
<hr>

OpenHands Agent Canvas macht deine Coding-Agenten zu einem selbstgehosteten, rund um die Uhr verfügbaren Engineering-Team. Es ist eine Entwickler-Steuerzentrale zum Starten von Konversationen und Automatisieren alltäglicher Aufgaben — zum Beispiel das Erstellen von Berichten, die in Slack veröffentlicht werden, oder das automatische Zerlegen von GitHub-Issues in Aufgaben.

Standardmäßig läuft es lokal auf deinem Rechner, kann sich aber mit mehreren „Agent-Backends“ verbinden, etwa mit Agenten in Docker-Containern, auf VMs oder in deiner Unternehmensinfrastruktur. Optional kannst du Agenten auch auf OpenHands Cloud oder OpenHands Enterprise ausführen.

Agent Canvas führt den Open-Source-Agenten OpenHands sofort einsatzbereit aus, unterstützt aber auch Drittanbieter-Agenten wie Claude Code, Codex, Gemini CLI, Pi und OpenCode.

|                                                                                                                      |                                                                                                                                          |
| -------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| [**Nach deinen Wünschen selbst hosten**](https://docs.openhands.dev/openhands/usage/agent-canvas/backend-setup/vm)   | Führe Agenten lokal, in Docker, auf VMs oder überall dort aus, wo ein Agent-Server-Backend laufen kann                                   |
| [**Zwischen verschiedenen Backends wechseln**](https://docs.openhands.dev/openhands/usage/agent-canvas/backends)     | Wechsle zwischen lokalen, entfernten und Cloud-Agenten, ohne den Fokus zu verlieren                                                      |
| [**Automatisierungen erstellen**](https://docs.openhands.dev/openhands/usage/agent-canvas/prebuilt-automations)      | Erstelle Automatisierungen und Workflows mit Slack, GitHub, Linear und mehr – zeitgesteuert oder ausgelöst durch Webhook-Ereignisse      |
| [**Mit deinen Tools integrieren**](https://docs.openhands.dev/openhands/usage/agent-canvas/prebuilt-automations)     | Verbinde deine Automatisierungen mit Diensten wie Slack, GitHub, Notion und weiteren, um Workflows zu automatisieren                     |
| [**Eigenes Modell mitbringen**](https://docs.openhands.dev/openhands/usage/settings/llm-settings#llm-profiles)       | Mit jedem beliebigen LLM nutzbar                                                                                                         |
| [**Mit jedem Agenten nutzbar**](https://docs.openhands.dev/openhands/usage/agent-canvas/acp-agents)                  | Nutzbar mit OpenHands, Claude Code, Codex, Gemini, Pi, OpenCode oder jedem Agenten mit Agent-Client Protocol (ACP).                      |

Wenn du Fragen oder Feedback hast, öffne bitte ein GitHub-Issue oder tritt dem [#proj-agent-canvas-Kanal in Slack](https://openhands.dev/joinslack) bei.

## Schnellstart

Du kannst OpenHands installieren, um Agenten auf jedem Rechner auszuführen: auf deinem Laptop, auf einem dedizierten Rechner wie einem Mac Mini oder auf einem Server in der Cloud.

Am leistungsstärksten ist der Betrieb von OpenHands auf einem Cloud-Server. So laufen deine Agenten weiter, selbst wenn dein Laptop zugeklappt ist, und sie lassen sich einfacher über Drittanbieterdienste wie Slack, GitHub und Datadog auslösen. Siehe [SELF_HOSTING.md](docs/SELF_HOSTING.md) für Details, insbesondere zur Sicherheitsabsicherung.

Bemerkenswert ist, dass du das Backend in _mehreren verschiedenen Umgebungen_ betreiben und über dasselbe Agent-Canvas-Frontend zwischen ihnen wechseln kannst. Du kannst zum Beispiel einen Agent Server für Code-Reviews und Dependency-Updates mit deinem Team teilen und gleichzeitig deine persönlichen Agenten auf deinem Laptop ausführen.

### Option 1: Ohne Sandbox

> [!WARNING]
> Hierbei läuft der Agent Server direkt auf dem Rechner, auf dem du ihn installierst — der Agent hat vollen Zugriff auf dein Dateisystem!

**Voraussetzungen**: [Node.js](https://nodejs.org/) 24 oder neuer, `uv`

```sh
npm install -g @openhands/agent-canvas
agent-canvas
```

Der Befehl `agent-canvas` startet standardmäßig den gesamten lokalen Stack. Du kannst ihn auch aufteilen, wenn du Komponenten separat ausführen möchtest:

```sh
agent-canvas --frontend-only  # static frontend + ingress only
agent-canvas --backend-only   # agent server + automation backend + ingress only
```

Sobald in der Startzusammenfassung `Main UI: http://localhost:8000/` erscheint, öffne [http://localhost:8000](http://localhost:8000).

### Option 2: Mit Docker-Sandbox

Installiere Docker Desktop unter macOS/Windows oder Docker Engine/Docker Desktop unter Linux.
Windows-Nutzer können dem [PowerShell-Schnellstart](./README.windows.md) folgen.

Die folgenden Schritte gelten für macOS und Linux. Ein benanntes Docker-Volume speichert Einstellungen, Secrets und Konversationen; Projekte werden unter `/projects` eingebunden.

**1. Workspace vorbereiten**

```sh
export PROJECTS_PATH="$HOME/projects"  # directory containing your project folders
mkdir -p "$PROJECTS_PATH"
```

Unter **Linux Docker Engine** muss UID 10001 im Container den Workspace und dessen vorhandene Dateien lesen und schreiben können. Vergib diesem Benutzer den Zugriff über geeignete Eigentumsrechte oder ACLs für dein System. Für einen dedizierten Workspace, den du bedenkenlos mit allen lokalen Benutzern teilen kannst, ist Folgendes eine weitere Option:

```sh
find "$PROJECTS_PATH" -type d -exec chmod a+rwX {} +
find "$PROJECTS_PATH" -type f -exec chmod a+rw {} +
```

Diese Befehle gewähren allen Host-Benutzern Zugriff auf den Workspace. Trenne ihn von `~/.openhands` und anderen sensiblen Daten. Docker Desktop unter macOS/Windows übernimmt Bind-Mount-Berechtigungen automatisch, sodass diese Befehle dort normalerweise nicht nötig sind.

**2. Agent Canvas starten**

```sh
docker run -it --rm \
  -p 127.0.0.1:8000:8000 \
  -e AGENT_CANVAS_ALLOW_LAN_SESSION_KEY=true \
  -v openhands-state:/home/openhands/.openhands \
  -v "${PROJECTS_PATH}:/projects" \
  ghcr.io/openhands/agent-canvas:1.49.0 # x-release-please-version
```

Öffne [http://localhost:8000/canvas](http://localhost:8000/canvas). Verwende `openhands-state` weiter, um den Zustand über das Entfernen von Containern hinweg beizubehalten. Ein neues Volume enthält keine vorhandenen `~/.openhands`-Daten; inspiziere oder sichere es mit `docker volume inspect openhands-state`.

<details>
<summary>Linux-Berechtigungsfehler beheben und vorhandenen Zustand nutzen</summary>

Wenn beim Start `Permission denied` gemeldet wird, prüfe den Zugriff auf den in der Fehlermeldung genannten Pfad. Prüfe auf SELinux-Hosts, ob der Bind-Mount ein `:z`- oder `:Z`-Label benötigt. Wenn du vorhandenen `~/.openhands`-Zustand statt des benannten Volumes per Bind-Mount einbindest, benötigt UID 10001 Zugriff auf dessen Verzeichnisse, vorhandene Schlüsseldateien und die Automatisierungsdatenbank. Vergib den Zugriff über Eigentumsrechte oder ACLs und halte Schlüssel privat. Wenn Zustandsverzeichnisse für alle Benutzer beschreibbar sind, könnte ein anderer lokaler Benutzer den Session-Key ersetzen; verwende dort keine rekursiven weltweiten Schreibrechte.

Behalte den Standard-Containerbenutzer bei. Ein Überschreiben kann das Browser-Konfigurationsverzeichnis unzugänglich machen. Wenn du den Benutzer überschreibst, konfiguriere ein beschreibbares `XDG_CONFIG_HOME` und stelle sicher, dass Zustands- und Workspace-Mounts zugänglich sind.

</details>

> [!NOTE]
> Der Entrypoint beendet den Container mit Exit-Code 1, wenn der Agent Server etwa 30 Sekunden lang nicht auf seinen `/alive`-Check antwortet, sodass ein Absturz oder Hänger sichtbar fehlschlägt, statt einen Container laufen zu lassen, der auf jede Anfrage 502 zurückgibt.
> Für eine automatische Wiederherstellung ist eine Neustart-Richtlinie erforderlich: Verwende `--restart unless-stopped` statt `--rm`, oder `restart: unless-stopped` in Docker Compose.

Der Agent kann auf jedes Projekt unter `PROJECTS_PATH` zugreifen.

Sobald in den Container-Logs `All services started` erscheint, ist OpenHands bereit. Öffne [http://localhost:8000/canvas](http://localhost:8000/canvas).

### Option 3: Mit mehreren Docker-Sandboxes

Führe jede neue Konversation in einem eigenen Docker-Container mit eigenem Agent Server und eigenen Tools aus. Das ist nützlich, um mehrere Agenten gleichzeitig laufen zu lassen. Canvas und der äußere Agent Server laufen auf deinem Host und leiten Konversationsanfragen an die Container weiter.

**Voraussetzungen**: Node.js 24 oder neuer, `uv` sowie ein laufendes Docker Desktop (macOS) oder Docker Engine/Desktop (Linux). Der Benutzer, der Canvas startet, muss `docker`-Befehle ausführen können.

**macOS / Linux:**

```sh
npm install -g @openhands/agent-canvas
OH_CONVERSATION_RUNTIME=docker agent-canvas
```

Öffne [http://localhost:8000](http://localhost:8000) und starte eine neue Konversation. Vorhandene lokale Konversationen werden nicht konvertiert. Jeder Container bindet den Workspace und den persistierten Zustand seiner Konversation ein, sodass Workspace-Dateien und Konversationsverlauf einen Container-Austausch überstehen. Konversationen, die denselben Host-Workspace nutzen, teilen sich weiterhin diese Dateien; wähle separate Verzeichnisse oder Worktrees, um kollidierende Bearbeitungen zu vermeiden.

Diese Einstellung isoliert die Konversationsausführung; sie verschiebt nicht das gesamte Canvas oder den Automatisierungsdienst in eine Sandbox. Für Windows siehe [README.windows.md](./README.windows.md#option-3-with-multiple-docker-sandboxes-wsl-2).

### Option 4: Aus dem Quellcode

> [!WARNING]
> Hierbei läuft der Agent Server direkt auf dem Rechner, auf dem du ihn installierst — der Agent hat vollen Zugriff auf dein Dateisystem!

**Voraussetzungen**: [Node.js](https://nodejs.org/) 24 oder neuer, npm 11.12.1 (Repository-Pin), `uv` (zum Ausführen des Agent Servers über `uvx`)

Prüfe `npm --version`, bevor du Abhängigkeiten auflöst. Der siebentägige Release-Alter-Filter (`npm install --min-release-age=7`) erfordert npm >=11.10; ältere Versionen erzwingen ihn nicht. Verwende `npm ci`, um die eingecheckte Lockfile wiederherzustellen. Diese npm-Anforderung gilt für die Abhängigkeitsauflösung von Mitwirkenden, nicht für die Installation des veröffentlichten Canvas-Pakets.

```sh
git clone https://github.com/OpenHands/OpenHands.git
cd OpenHands
npm ci
npm run dev
```

Sobald in der Startzusammenfassung `Main UI: http://localhost:8000/` erscheint, öffne [http://localhost:8000](http://localhost:8000).

---

### Nächste Schritte

1. Folge dem [First-Time-Setup-Leitfaden](https://docs.openhands.dev/openhands/usage/agent-canvas/first-time-setup), um einen Agenten auszuwählen, dein Backend zu prüfen, ein LLM zu konfigurieren und loszulegen.
2. Optional kannst du [weitere LLM-Profile konfigurieren](https://docs.openhands.dev/openhands/usage/settings/llm-settings#llm-profiles) oder [ein weiteres Backend hinzufügen](https://docs.openhands.dev/openhands/usage/agent-canvas/backends), wie einen entfernten Agent Server oder OpenHands Cloud.

Lokale Listener (`npx` / `npm run dev`) binden **ausschließlich an Loopback** (`127.0.0.1`), sodass der automatisch injizierte Session-Key nicht von anderen Rechnern im Netzwerk erreichbar ist. Um auf allen Schnittstellen zu lauschen, übergib `--host 0.0.0.0` (oder setze `OH_BIND_HOST`); der Session-Key wird dann **nicht** injiziert und die UI zeigt dieselbe API-Key-Eingabemaske wie bei `--public`. Ein Loopback-Listener antwortet nur auf Loopback-`Host`- und -`Origin`-Namen (DNS-Rebinding-Schutz); um ihn über ngrok oder einen Reverse-Proxy mit öffentlichem Hostnamen zu erreichen, trage diesen Hostnamen in `OH_ALLOWED_HOSTS` ein (kommagetrennt, z. B. `OH_ALLOWED_HOSTS=abc.ngrok.app`).

Docker lauscht auf allen Container-Schnittstellen, damit die Port-Veröffentlichung funktioniert, injiziert seinen Session-Key aber standardmäßig nicht in HTML. Der obige Schnellstart aktiviert die Injektion ausdrücklich und veröffentlicht den Host-Port dabei nur auf `127.0.0.1`. Wenn du Docker auf einer LAN- oder öffentlichen Schnittstelle veröffentlichst, lasse `AGENT_CANVAS_ALLOW_LAN_SESSION_KEY` weg und gib den API-Key in der UI ein. Setze `LOCAL_BACKEND_API_KEY` auf einen starken Wert oder lies den generierten Wert mit `docker exec <container> sh -c 'cat "$STATE_DIR/api-key.txt"'` aus. Für öffentlich erreichbare Installationen folge [Self-Hosting](./docs/SELF_HOSTING.md).

# Architektur

Agent Canvas basiert auf dem [OpenHands Agent Server](https://github.com/OpenHands/software-agent-sdk/tree/main/openhands-agent-server/openhands/agent_server), einer REST-API zum Ausführen mehrerer Agenten auf einem einzelnen Rechner. Jeder Agent Server läuft auf einem Host/Port; Agent Canvas kann sich mit mehreren Agent Servern verbinden und mühelos zwischen ihnen wechseln.

Du kannst einen Agent Server überall ausführen:

- Direkt auf deinem Laptop (Vorsicht!)
- Auf einem dedizierten Rechner wie einem Mac Mini
- Auf einer virtuellen Maschine in der Cloud
- In OpenHands Cloud (unserem kommerziellen Angebot)

Der Agent Server wird oft mit einem [Automation Server](https://github.com/OpenHands/automation) kombiniert, mit dem du Agenten einrichten kannst, die zeitgesteuert oder als Reaktion auf Ereignisse laufen.

<img width="1456" height="1258" alt="image" src="https://github.com/user-attachments/assets/cb6de6f5-ac30-4d04-a76a-b5c259f0c163" />

### Repository-Grenzen

Agent Canvas ist Teil eines OpenHands-Systems aus mehreren Repositories. Änderungen sollten in dem Repository erfolgen, das für das jeweilige Verhalten zuständig ist:

| Repository                                                                        | Zuständigkeit                                                                                             |
| --------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------- |
| [`OpenHands/OpenHands`](https://github.com/OpenHands/OpenHands)                   | Agent-Canvas-Frontend, benutzerorientierte Steuerzentrale, Backend-Auswahl und lokale Stack-Orchestrierung. |
| [`OpenHands/software-agent-sdk`](https://github.com/OpenHands/software-agent-sdk) | Python-SDK, Agent Server, Agenten, Tools, Konversationen, Workspaces, Events und die kanonische Server-API. |
| [`OpenHands/typescript-client`](https://github.com/OpenHands/typescript-client)   | Browserkompatibler TypeScript-Client für die Agent-Server-API.                                            |
| [`OpenHands/automation`](https://github.com/OpenHands/automation)                 | Automatisierungsdefinitionen, Zeitplanung, Webhooks, Ausführungsverlauf und Dispatching.                  |

Die Agent-Server-API wird vom SDK implementiert und von Agent Canvas über den TypeScript-Client genutzt. Der Automatisierungsdienst entscheidet, wann Arbeit ausgeführt wird, und verteilt Konversationen an den Agent Server bzw. das SDK, das entscheidet, was ausgeführt wird. Siehe [`AGENTS.md`](./AGENTS.md) für mitwirkendenspezifische Grenzen und den erforderlichen benutzerdefinierten Code-Review-Leitfaden.

## Weitere Dokumentation

- [Dokumentationsindex](./docs/README.md)
- [Architekturübersicht](./docs/architecture.md)
- [Entwicklungsleitfaden](./docs/DEVELOPMENT.md), einschließlich [Einbettung von Canvas-Komponenten in eine Host-App](./docs/DEVELOPMENT.md#css-isolation-and-host-app-customization) (`@openhands/agent-canvas/styles.css` einmal neben den Komponenten-Imports laden)
- [Self-Hosting-Leitfaden](./docs/SELF_HOSTING.md)
