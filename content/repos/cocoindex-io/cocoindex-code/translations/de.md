<p align="center">
<img width="2428" alt="cocoindex code" src="https://github.com/user-attachments/assets/d05961b4-0b7b-42ea-834a-59c3c01717ca" />
</p>


<h1 align="center">AST-basierte semantische Codesuche</h1>

![effect](https://github.com/user-attachments/assets/cb3a4cae-0e1f-49c4-890b-7bb93317ab60)


CocoIndex Code bietet eine AST-basierte semantische Suche für Ihre Codebasis, aufgebaut auf der Rust-Datentransformations-Engine [CocoIndex](https://github.com/cocoindex-io/cocoindex). Nutzen Sie es über die CLI oder verbinden Sie Claude, Codex, Cursor und andere Coding-Agenten über einen [Skill](#skill-recommended) oder [MCP](#mcp-server).

<div align="center">

[![Discord](https://img.shields.io/discord/1314801574169673738?logo=discord&color=5B5BD6&logoColor=white)](https://discord.com/invite/zpA9S2DR7s)
[![GitHub](https://img.shields.io/github/stars/cocoindex-io/cocoindex?color=5B5BD6)](https://github.com/cocoindex-io/cocoindex)
[![Documentation](https://img.shields.io/badge/Documentation-394e79?logo=readthedocs&logoColor=00B9FF)](https://cocoindex.io/docs/getting_started/quickstart)
[![License](https://img.shields.io/badge/license-Apache%202.0-5B5BD6?logoColor=white)](https://opensource.org/licenses/Apache-2.0)
[![cocoindex-code MCP server](https://glama.ai/mcp/servers/cocoindex-io/cocoindex-code/badge)](https://glama.ai/mcp/servers/cocoindex-io/cocoindex-code)
<!--[![PyPI - Downloads](https://img.shields.io/pypi/dm/cocoindex)](https://pypistats.org/packages/cocoindex) -->
[![PyPI Downloads](https://static.pepy.tech/badge/cocoindex/month)](https://pepy.tech/projects/cocoindex)
[![CI](https://github.com/cocoindex-io/cocoindex/actions/workflows/CI.yml/badge.svg?event=push&color=5B5BD6)](https://github.com/cocoindex-io/cocoindex/actions/workflows/CI.yml)
[![release](https://github.com/cocoindex-io/cocoindex/actions/workflows/release.yml/badge.svg?event=push&color=5B5BD6)](https://github.com/cocoindex-io/cocoindex/actions/workflows/release.yml)


Geben Sie [CocoIndex](https://github.com/cocoindex-io/cocoindex) einen Stern, wenn Sie es nützlich finden.

[Deutsch](https://readme-i18n.com/cocoindex-io/cocoindex-code?lang=de) |
[English](https://readme-i18n.com/cocoindex-io/cocoindex-code?lang=en) |
[Español](https://readme-i18n.com/cocoindex-io/cocoindex-code?lang=es) |
[français](https://readme-i18n.com/cocoindex-io/cocoindex-code?lang=fr) |
[日本語](https://readme-i18n.com/cocoindex-io/cocoindex-code?lang=ja) |
[한국어](https://readme-i18n.com/cocoindex-io/cocoindex-code?lang=ko) |
[Português](https://readme-i18n.com/cocoindex-io/cocoindex-code?lang=pt) |
[Русский](https://readme-i18n.com/cocoindex-io/cocoindex-code?lang=ru) |
[中文](https://readme-i18n.com/cocoindex-io/cocoindex-code?lang=zh)

</div>


<a id="get-started--zero-config-lets-go"></a>

## Erste Schritte

### Installation

Mit [pipx](https://pipx.pypa.io/stable/installation/):
```bash
pipx install 'cocoindex-code[full]'          # batteries included (local embeddings)
pipx upgrade cocoindex-code                  # upgrade
```

Mit [uv](https://docs.astral.sh/uv/getting-started/installation/):
```bash
uv tool install --upgrade 'cocoindex-code[full]'
```

Zwei Installationsvarianten – sie entsprechen den gleichnamigen Docker-Image-Varianten:
- `cocoindex-code[full]` – Komplettpaket. Zieht `sentence-transformers` mit ein, sodass lokale Embeddings (kein API-Key erforderlich) sofort funktionieren. Die interaktive Abfrage von `ccc init` verwendet standardmäßig [Snowflake/snowflake-arctic-embed-xs](https://huggingface.co/Snowflake/snowflake-arctic-embed-xs).
- `cocoindex-code` (slim) – nur LiteLLM; erfordert einen Cloud-Embedding-Anbieter und einen API-Key. Verwenden Sie diese Variante, wenn Sie die lokalen Embedding-Abhängigkeiten (~1 GB für torch + transformers) nicht möchten.

Richten Sie als Nächstes Ihre [Coding-Agent-Integration](#coding-agent-integration) ein – oder springen Sie direkt zu [Manuelle CLI-Nutzung](#manual-cli-usage), wenn Sie direkte Kontrolle bevorzugen.

## Coding-Agent-Integration

Dieses Repository ist ein **einzelner Plugin-Marketplace** (`.claude-plugin/marketplace.json`), der sowohl von **Claude Code** als auch von **Grok** genutzt wird – dieselbe Plugin-ID `cocoindex-code`, derselbe `ccc`-Skill. Grok aktiviert mit `--trust` optional die mitgelieferten Hooks und den MCP-Server; Claude-Code-Nutzer können denselben Marketplace installieren und sich allein auf den Skill verlassen oder bei Bedarf Hooks/MCP aus dem Plugin laden.

### Skill (empfohlen)

Installieren Sie den `ccc`-Skill, damit Ihr Coding-Agent bei Bedarf automatisch semantische Suche verwendet:

```bash
npx skills add cocoindex-io/cocoindex-code
```

Der Skill bringt dem Agenten Initialisierung, Indexierung und Suche bei, sodass Sie `ccc init` oder `ccc index` nicht selbst ausführen müssen. Der Agent hält den Index während Ihrer Arbeit aktuell.

Der Agent nutzt semantische Suche automatisch, wenn es hilfreich ist. Sie können ihn auch gezielt anstoßen – bitten Sie ihn einfach, die Codebasis zu durchsuchen, z. B. *„find how user sessions are managed“*, oder geben Sie `/ccc` ein, um den Skill direkt aufzurufen.

Funktioniert mit [Claude Code](https://docs.anthropic.com/en/docs/claude-code) und anderen Skill-kompatiblen Agenten.

#### Claude Code Plugin-Marketplace

Für Claude-Code-Nutzer ist dieses Repository auch ein [Plugin-Marketplace](https://code.claude.com/docs/en/plugin-marketplaces). Installieren Sie den Skill direkt in Claude Code mit:

```text
/plugin marketplace add cocoindex-io/cocoindex-code
/plugin install cocoindex-code@cocoindex-code
```

Dies bündelt denselben `ccc`-Skill, mit Versionsfixierung und `/plugin marketplace update` für Aktualisierungen.

Eine reine Skill-Variante des Plugins, ohne Hooks und ohne MCP-Server, liegt für das Claude-Plugin-Verzeichnis in [`plugins/cocoindex-code/`](plugins/cocoindex-code/): derselbe `ccc`-Skill, ein Icon und eine kurze README, sonst nichts.

Das Repository liefert außerdem `hooks/hooks.json` und `.mcp.json` für Grok (und Claude-Code-Plugin-Installationen, die diese Dateien laden); Claude-Nutzer, die nur die Skill-Suche wollen, können sich auf den Skill allein verlassen und MCP im Abschnitt [MCP-Server](#mcp-server) unten manuell hinzufügen, statt die mitgelieferte `.mcp.json` zu verwenden.

#### Grok-Plugin

Für [Grok](https://github.com/xai-org/grok)-Nutzer erfolgt die Installation über Groks Plugin-System. Das Plugin bündelt drei Komponenten:

| Komponente | Zweck |
|-----------|---------|
| **Skill** (`skills/ccc/`) | Der Agent führt `ccc search` / `ccc index` über die CLI aus (wie bei Claude Code oben) |
| **Hook** (`hooks/hooks.json`) | `SessionStart` + `PostToolUse` (Edit/Write/…) → inkrementelles `ccc index`, wenn `.cocoindex_code/settings.yml` existiert (niemals in dem Verzeichnis, das die Benutzereinstellungen von ccc enthält, standardmäßig `~`) |
| **MCP** (`.mcp.json`) | `ccc mcp` stdio-Server – `search`-Tool standardmäßig mit `refresh_index=true` |

Grok importiert **nicht** Claudes `enabledPlugins` oder Plugin-Cache; installieren Sie separat, auch wenn Sie cocoindex bereits in Claude Code verwenden.

**Vollinstallation** (Skill + Hook + MCP):

```bash
grok plugin marketplace add cocoindex-io/cocoindex-code
grok plugin install cocoindex-io/cocoindex-code --trust
grok plugin enable cocoindex-code
```

Bevorzugen Sie die GitHub-Kurzschreibweise (`cocoindex-io/cocoindex-code`) für die Installation – `grok plugin install cocoindex-code` kann fehlschlagen, wenn kein Marketplace-Plugin zu diesem bloßen Namen passt.

`--trust` ist erforderlich, damit Grok die Hooks und den MCP-Server des Plugins aktiviert (Skills werden geladen, sobald das Plugin aktiviert ist).

**Nur Skill** (entspricht Claude Code – kein Auto-Index-Hook, kein MCP-Tool):

Wie oben installieren und aktivieren, dann die optionalen Komponenten deaktivieren:

1. **Hooks** – öffnen Sie `/hooks`, wählen Sie die `SessionStart` / `PostToolUse`-Hooks von `cocoindex-code` und drücken Sie `Space` zum Deaktivieren.
2. **MCP** – öffnen Sie `/mcps`, wählen Sie `cocoindex-code` und drücken Sie `Space` zum Deaktivieren; oder speichern Sie es dauerhaft in `~/.grok/config.toml`:

```toml
[mcp_servers.cocoindex-code]
enabled = false
```

Der Agent übernimmt die Indexierung weiterhin über den `ccc`-Skill (`ccc index` / `ccc search --refresh` bei veraltetem Index), genau wie bei Claude Code.

Um den Import von MCP-Servern aus Ihrer Claude-/Cursor-Benutzerkonfiguration (unabhängig von diesem Plugin) zu vermeiden:

```toml
[compat.claude]
mcps = false

[compat.cursor]
mcps = false
```

#### Oh My Pi-Plugin

[Oh My Pi](https://github.com/can1357/oh-my-pi) liest `.omp-plugin/marketplace.json` (bevorzugt) und greift als Fallback auf `.claude-plugin/marketplace.json` zurück.

```bash
omp plugin marketplace add cocoindex-io/cocoindex-code
omp plugin install cocoindex-code@cocoindex-code --scope project
```

Starten Sie anschließend die Sitzung neu (`/reload-plugins` lädt Extensions nicht neu). Erfordert `ccc` im `PATH` (`uv tool install --upgrade 'cocoindex-code[full]'`).

| Komponente | Zweck |
|-----------|---------|
| **Skill** (`skills/ccc/`) | Der Agent führt `ccc search` / `ccc index` über die CLI aus |
| **Hook** (`extensions/ccc-index.ts` über `package.json#omp.extensions`) | `session_start` + Post-Edit-`tool_result` → inkrementelles `ccc index`, wenn `.cocoindex_code/settings.yml` existiert (niemals in dem Verzeichnis, das die Benutzereinstellungen von ccc enthält, standardmäßig `~`) |
| **MCP** (`.mcp.json`) | `ccc mcp` stdio-Server |

OMP führt **keine** Claude-Befehlshooks aus `hooks/hooks.json` aus. Die TypeScript-Extension ist das OMP-Äquivalent zum `SessionStart` + `PostToolUse`-Paar von Claude/Grok.

Nur Skill (kein MCP, kein Auto-Index): Installieren Sie den Skill über `npx skills add cocoindex-io/cocoindex-code` oder führen Sie `ccc search` / `ccc index` in der Shell aus.

#### Gemini-CLI-Erweiterung

[Gemini CLI](https://github.com/google-gemini/gemini-cli) installiert das Repository als Erweiterung (`gemini-extension.json`): der `ccc mcp`-Server sowie `GEMINI.md`, die Anweisungen des `ccc`-Skills als Kontextdatei der Erweiterung.

```bash
gemini extensions install https://github.com/cocoindex-io/cocoindex-code
```

Erfordert `ccc` im `PATH` (`uv tool install --upgrade 'cocoindex-code[full]'`). Aktualisierung mit `gemini extensions update cocoindex-code`.

#### Agent-Plugins-Manifeste

Das Stammverzeichnis des Repositories enthält außerdem `plugin.json` und `mcp.json` im [Agent Plugins](https://agent-plugins.org/)-Format für Codex und andere Clients, die diesen Standard lesen: der `ccc`-Skill unter `skills/` und derselbe `ccc mcp`-Server, den die Codex-Zeile im Abschnitt [MCP-Server](#mcp-server) manuell registriert.

### MCP-Server

<!-- Ownership marker for the official MCP registry. It must match "name" in server.json. Keep the next line. -->
<!-- mcp-name: io.github.cocoindex-io/cocoindex-code -->

Alternativ können Sie `ccc mcp` als MCP-Server ausführen:

<details>
<summary>Claude Code</summary>

```bash
claude mcp add cocoindex-code -- ccc mcp
```
</details>

<details>
<summary>Codex</summary>

```bash
codex mcp add cocoindex-code -- ccc mcp
```
</details>

<details>
<summary>OpenCode</summary>

```bash
opencode mcp add
```
Name des MCP-Servers eingeben: `cocoindex-code`
MCP-Servertyp auswählen: `local`
Auszuführenden Befehl eingeben: `ccc mcp`

Oder `opencode.json` verwenden:
```json
{
  "$schema": "https://opencode.ai/config.json",
  "mcp": {
    "cocoindex-code": {
      "type": "local",
      "command": [
        "ccc", "mcp"
      ]
    }
  }
}
```
</details>

<details>
<summary>Kilo Code</summary>

Fügen Sie einen lokalen MCP-Server in `~/.config/kilo/kilo.jsonc`, `kilo.jsonc` oder `.kilo/kilo.jsonc` hinzu:

```json
{
  "mcp": {
    "cocoindex-code": {
      "type": "local",
      "command": ["ccc", "mcp"],
      "enabled": true
    }
  }
}
```
</details>

<details>
<summary>Oh My Pi</summary>

Bevorzugen Sie die Marketplace-Installation oben. Manuelles Projekt-MCP (`.omp/mcp.json`):

```json
{
  "mcpServers": {
    "cocoindex-code": {
      "command": "ccc",
      "args": ["mcp"]
    }
  }
}
```
</details>

Nach der Konfiguration kann der Agent semantische Suche nutzen, um Code anhand von Beschreibungen zu finden, unbekannte Codebasen zu erkunden und Implementierungen ohne exakte Namen zu lokalisieren.

> **Hinweis:** Der Befehl `cocoindex-code` (ohne Unterbefehl) funktioniert aus Gründen der Abwärtskompatibilität weiterhin als MCP-Server. Beim ersten Start erstellt er automatisch Einstellungen aus Umgebungsvariablen.

<details>
<summary>MCP-Tool-Referenz</summary>

Beim Betrieb als MCP-Server (`ccc mcp`) wird folgendes Tool bereitgestellt:

**`search`** — Durchsucht die Codebasis mittels semantischer Ähnlichkeit.

```
search(
    query: str,                          # Natural language query or code snippet
    limit: int = 5,                      # Maximum results (1-100)
    offset: int = 0,                     # Pagination offset
    refresh_index: bool = True,          # Refresh index before querying
    languages: list[str] | None = None,  # Filter by language (e.g. ["python", "typescript"])
    paths: list[str] | None = None,      # Filter by path glob (e.g. ["src/utils/*"])
)
```

Gibt passende Code-Chunks mit Dateipfad, Sprache, Codeinhalt, Zeilennummern und Ähnlichkeitswert zurück.
</details>

## Manuelle CLI-Nutzung

Sie können die CLI auch direkt verwenden – nützlich für manuelle Steuerung, das Ausführen der Indexierung nach Einstellungsänderungen, Statusprüfungen oder die Suche außerhalb eines Agenten.

```bash
ccc init                                # initialize project (creates settings)
ccc index                               # build the index
ccc search "authentication logic"       # search!
```

Der Hintergrund-Daemon startet bei der ersten Nutzung automatisch.

> **Tipp:** Sie können `ccc init` überspringen und direkt `ccc index` ausführen – es initialisiert neue Projekte automatisch mit Standardeinstellungen. Fehlen auch globale Einstellungen (erste Nutzung auf dem Rechner), führt es Sie bei interaktiver Ausführung durch dieselbe Modell-Einrichtung wie `ccc init`; nicht-interaktive Läufe (Skripte, Hooks) erfordern weiterhin einmalig vorab `ccc init`.

> **Hinweis:** `ccc index` initialisiert niemals automatisch das Verzeichnis, in dem das Benutzereinstellungsverzeichnis von ccc liegt: standardmäßig Ihr Home-Verzeichnis (`~/.cocoindex_code` enthält die globalen Einstellungen und Daemon-Dateien), oder das übergeordnete Verzeichnis von `$COCOINDEX_CODE_DIR`, wenn dieses Verzeichnis `.cocoindex_code` heißt. Ein Projekt dort würde jedes Repository darunter abdecken. Die Editor-Hooks überspringen dieses Verzeichnis selbst dann, wenn es bereits ein Projekt ist. Falls eine ältere ccc-Version Ihr Home-Verzeichnis zu einem Projekt gemacht hat (`~/.cocoindex_code/settings.yml` existiert), führen Sie `ccc reset --all` in Ihrem Home-Verzeichnis aus: Dadurch werden Einstellungen und Indizes dieses Projekts entfernt, während Ihre globalen Einstellungen erhalten bleiben. Um Ihr gesamtes Home-Verzeichnis absichtlich zu indexieren, führen Sie dort `ccc init` aus.

### CLI-Referenz

| Befehl | Beschreibung |
|---------|-------------|
| `ccc init` | Projekt initialisieren – erstellt Einstellungsdateien, fügt `.cocoindex_code/` zu `.gitignore` hinzu |
| `ccc index` | Index erstellen oder aktualisieren (auto-initialisiert bei Bedarf). Zeigt Streaming-Fortschritt. |
| `ccc search <query>` | Semantische Suche in der Codebasis |
| `ccc grep <pattern> [path]` | Strukturelle Codesuche anhand eines Beispiels (kein Index nötig) |
| `ccc status` | Index-Statistiken anzeigen (Chunk-Anzahl, Dateianzahl, Sprachaufschlüsselung) |
| `ccc duplicates` | Ähnliche Chunks aus dem vorhandenen Index gruppieren |
| `ccc mcp` | Als MCP-Server im stdio-Modus ausführen |
| `ccc doctor` | Diagnose ausführen – prüft Einstellungen, Daemon, Modell, Dateiabgleich und Index-Zustand |
| `ccc reset` | Index-Datenbanken löschen. `--all` entfernt auch Einstellungen. `-f` überspringt die Bestätigung. |
| `ccc version` | CLI-Version ausgeben |
| `ccc daemon status` | Daemon-Version, Laufzeit und geladene Projekte anzeigen |
| `ccc daemon restart` | Hintergrund-Daemon neu starten |
| `ccc daemon stop` | Daemon stoppen |

### Suchoptionen

```bash
ccc search database schema                           # basic search
ccc search --lang python --lang markdown schema      # filter by language
ccc search --path 'src/utils/*' query handler        # filter by path
ccc search --offset 10 --limit 5 database schema     # pagination
ccc search --refresh database schema                 # update index first, then search
```

Standardmäßig beschränkt `ccc search` die Ergebnisse auf Ihr aktuelles Arbeitsverzeichnis (relativ zum Projektwurzelverzeichnis). Verwenden Sie `--path`, um dies zu überschreiben.

### Ähnlichen Code in einem Repository finden

Erstellen Sie den Index mit `ccc index`, bevor Sie `ccc duplicates` ausführen.

```bash
ccc duplicates                                          # whole index, default threshold 0.95
ccc duplicates --lang python --path 'src/*'             # filter by language and path
ccc duplicates --threshold 0.98 --min-lines 10 --json   # near-identical chunks of 10+ lines
```

Der Befehl liest gespeicherte Embeddings, ohne das Modell auszuführen oder den Index zu aktualisieren. Jede Gruppe ist über Paare verbunden, deren Score mindestens `--threshold` (Standard `0.95`) erreicht. Zwei Chunks derselben Gruppe können über einen dritten Chunk verbunden sein, selbst wenn ihr eigener Score unter dem Schwellenwert liegt; ein niedrigerer Schwellenwert kann daher viele lose verwandte Chunks zu einer großen Gruppe zusammenführen. Chunks derselben Datei, deren Zeilenbereiche sich überschneiden, werden niemals miteinander verknüpft, da der Indexer benachbarte Chunks überlappen lässt. Betrachten Sie Ähnlichkeitsgruppen als Kandidaten für eine manuelle Prüfung. Der exakte Vergleich benötigt quadratische Laufzeit in Bezug auf die Anzahl ausgewählter Chunks; nutzen Sie bei großen Indizes daher Datei- und Sprachfilter.

### Strukturelle Suche (`ccc grep`)

`ccc grep` findet Code anhand seiner **Struktur**, nicht anhand von Text – Sie schreiben ein Beispielmuster und es gleicht den Syntaxbaum ab (über CocoIndex’ `code_match`), sodass Formatierung, Leerzeichen und dazwischenliegende Tokens keine Rolle spielen. Es läuft vollständig lokal: kein Index, kein Daemon und keine Embeddings erforderlich.

```bash
ccc grep 'def \NAME(\(ARGS*\)):'                      # every Python function def under the cwd
ccc grep 'foo(\(ARGS*\))' src/                        # calls to foo(...) anywhere under src/
ccc grep 'fn \NAME(\(A*\))' --lang rust               # restrict to one language
ccc grep 'class \NAME:' --path 'tests/**'            # restrict to a path glob
ccc grep 'TODO(\(A*\))' path/to/file.py               # a single file
```

Metavariablen verwenden das `\`-Sigil: `\NAME` erfasst einen Knoten, `\(NAME*\)` eine Folge von Geschwisterknoten, `\_`/`\*` matchen anonym. Das Muster wird pro Sprache abgeglichen, sodass ein einzelner Aufruf jede unterstützte Quelldatei scannt (andere werden übersprungen). Innerhalb eines initialisierten Projekts berücksichtigt `ccc grep` die Include-/Exclude-Muster des Projekts und `.gitignore`; andernfalls scannt es alle unterstützten Quelldateien unter dem Pfad.

Ergebnisse werden dateiweise ins Terminal gestreamt, sobald jeder Treffer gefunden wird (in Abschlussreihenfolge, da Dateien parallel abgeglichen werden), statt alles erst am Ende auszugeben. Jede passende Datei zeigt ihren übereinstimmenden Zeilenbereich; in einem TTY wird der Pfad farbig dargestellt, Zeilennummern sind gedimmt und der nicht passende Kontext um einen Treffer herum wird gedimmt, damit der Treffer hervorsticht.

> **Hinweis:** `ccc grep` stützt sich auf das strukturelle `code_match`-Feature von cocoindex. Bis es in einem veröffentlichten cocoindex enthalten ist, führen Sie es gegen einen lokalen cocoindex-Build aus.

## Docker

Für Teams, die ein reproduzierbares Setup ohne Abhängigkeiten wünschen, steht ein Docker-Image bereit – auf dem Host sind weder Python noch `uv` oder Systemabhängigkeiten nötig.

Der empfohlene Ansatz ist ein **persistenter Container**: einmal starten und `docker exec` nutzen, um CLI-Befehle auszuführen oder MCP-Sitzungen damit zu verbinden. Der Daemon im Inneren bleibt über Sitzungen hinweg warm, sodass das Embedding-Modell nur einmal geladen wird.

### Image auswählen

Bei jedem Release werden zwei Varianten veröffentlicht:

| Tag | Größe | Embedding-Backends | Wann wählen |
|---|---|---|---|
| `cocoindex/cocoindex-code:latest` (slim, Standard) | ~450 MB | LiteLLM (Cloud: OpenAI, Voyage, Gemini, Ollama, …) | Die meisten Nutzer. Cloud-gestützte Embeddings, kleineres Image, schnelle Pulls. |
| `cocoindex/cocoindex-code:full` | ~5 GB | sentence-transformers (lokal) + LiteLLM | Wenn Sie lokale Embeddings ohne API-Key oder einen offlinefähigen Container wünschen. Schwerer wegen torch + transformers. |

Der Rest dieses Abschnitts verwendet `:latest` – ersetzen Sie es in den `image:`- / `docker run`-Befehlen durch `:full`, wenn Sie die Full-Variante möchten.

> **Mac-Nutzer mit der `:full`-Variante:** Lokale Embedding-Inferenz läuft innerhalb von Docker nur auf der CPU, da Docker unter macOS keinen Zugriff auf Apples Metal (MPS) GPU hat. Wenn Sie lokale Embeddings und schnelle Inferenz möchten, installieren Sie stattdessen nativ: `pipx install 'cocoindex-code[full]'`. Die `:latest`-(slim)-Variante ist davon nicht betroffen – LiteLLM führt das Modell auf Anbieterseite aus, sodass Docker vs. nativ keinen Unterschied macht.

### Schnellstart — `docker compose up -d`

In einer Zeile starten – kein Klonen nötig (bash / zsh):

```bash
# macOS / Windows
docker compose -f <(curl -L https://raw.githubusercontent.com/cocoindex-io/cocoindex-code/refs/heads/main/docker/docker-compose.yml) up -d

# Linux (aligns file ownership on bind-mounted paths with your host user)
PUID=$(id -u) PGID=$(id -g) docker compose -f <(curl -L https://raw.githubusercontent.com/cocoindex-io/cocoindex-code/refs/heads/main/docker/docker-compose.yml) up -d
```

Oder holen Sie sich [`docker/docker-compose.yml`](./docker/docker-compose.yml) und führen Sie `docker compose up -d` daneben aus (funktioniert in jeder Shell, einschließlich Windows cmd / PowerShell).

Standardmäßig wird Ihr Home-Verzeichnis in den Container gemountet (setzen Sie `COCOINDEX_HOST_WORKSPACE`, um dies auf einen bestimmten Code-Ordner einzugrenzen). Indexdaten und der Cache des Embedding-Modells bleiben über Neustarts hinweg in einem Docker-Volume erhalten. Ihre globale Einstellungsdatei unter `$HOME/.cocoindex_code/global_settings.yml` ist auf dem Host sichtbar und bearbeitbar; Änderungen greifen beim nächsten `ccc`-Befehl.

> **Ein anderes Image wählen:** Setzen Sie `COCOINDEX_CODE_IMAGE`, um den Standard zu überschreiben. Zum Beispiel die `:full`-Variante oder GHCR:
> ```bash
> COCOINDEX_CODE_IMAGE=cocoindex/cocoindex-code:full docker compose up -d
> COCOINDEX_CODE_IMAGE=ghcr.io/cocoindex-io/cocoindex-code:latest docker compose up -d
> ```

### Oder: `docker run`

<details>
<summary>Docker Desktop (macOS / Windows)</summary>

```bash
docker run -d --name cocoindex-code \
  --volume "$HOME:/workspace" \
  --volume cocoindex-data:/var/cocoindex \
  -e COCOINDEX_CODE_HOST_PATH_MAPPING="/workspace=$HOME" \
  cocoindex/cocoindex-code:latest
```
</details>

<details>
<summary>Linux (mit <code>PUID</code>/<code>PGID</code>)</summary>

```bash
docker run -d --name cocoindex-code \
  -e PUID=$(id -u) -e PGID=$(id -g) \
  --volume "$HOME:/workspace" \
  --volume cocoindex-data:/var/cocoindex \
  -e COCOINDEX_CODE_HOST_PATH_MAPPING="/workspace=$HOME" \
  cocoindex/cocoindex-code:latest
```
</details>

### Shell-Wrapper für `ccc`-Befehle

Fügen Sie dies in `~/.bashrc` / `~/.zshrc` ein, damit sich `ccc` auf dem Host nativ anfühlt und anhand Ihres aktuellen Verzeichnisses automatisch das richtige Projekt wählt:

```bash
ccc() {
  docker exec -it -e COCOINDEX_CODE_HOST_CWD="$PWD" cocoindex-code ccc "$@"
}
```

Wechseln Sie nun mit `cd` in ein Projekt unter Ihrem Workspace und führen Sie `ccc init`, `ccc index`, `ccc search ...` oder `ccc status` aus.

### Coding-Agent verbinden

<details>
<summary>Claude Code</summary>

Registrieren Sie MCP innerhalb des Zielprojekts, sodass `$PWD` dorthin zeigt:

```bash
claude mcp add cocoindex-code -- docker exec -i \
  -e COCOINDEX_CODE_HOST_CWD="$PWD" cocoindex-code ccc mcp
```

Oder über `.mcp.json`:

```json
{
  "mcpServers": {
    "cocoindex-code": {
      "type": "stdio",
      "command": "docker",
      "args": [
        "exec",
        "-i",
        "-e",
        "COCOINDEX_CODE_HOST_CWD=${PWD}",
        "cocoindex-code",
        "ccc",
        "mcp"
      ]
    }
  }
}
```

> Hinweis: Verwenden Sie `-i` (nicht `-it`). Das `-t`-Flag weist ein Terminal zu, was den JSON-Nachrichtenaustausch von MCP über stdin/stdout stört – fügen Sie es nur für interaktive `ccc`-Befehle wie `ccc init` hinzu.
</details>

<details>
<summary>Codex</summary>

```bash
codex mcp add cocoindex-code -- docker exec -i \
  -e COCOINDEX_CODE_HOST_CWD="$PWD" cocoindex-code ccc mcp
```
</details>

### Upgrade von einem älteren Image

Frühere Images verwendeten getrennte Volumes `cocoindex-db` und `cocoindex-model-cache`; das aktuelle Image fasst sie in einem einzigen Volume `cocoindex-data` zusammen. Entfernen Sie vor dem Pullen des neuen Images den alten Container und die Volumes – Indizes werden beim nächsten `ccc index` neu aufgebaut und das Embedding-Modell beim ersten Start automatisch wieder befüllt:

```bash
docker rm -f cocoindex-code
docker volume rm cocoindex-db cocoindex-model-cache
```

### Konfiguration über Umgebungsvariablen

Übergeben Sie Konfiguration an `docker run` / Compose mit `-e`:

```bash
# Extra extensions (e.g. Typesafe Config, SBT build files)
-e COCOINDEX_CODE_EXTRA_EXTENSIONS="conf,sbt"

# Exclude build artefacts (Scala/SBT example)
-e COCOINDEX_CODE_EXCLUDE_PATTERNS='["**/target/**","**/.bloop/**","**/.metals/**"]'

# Set an API key
-e VOYAGE_API_KEY=your-key
```

> **Sicherheitshinweis:** Das Mounten von `$HOME` gibt dem Container Lese-/Schreibzugriff auf alles darunter. Wenn das zu weit gefasst ist, bind-mounten Sie stattdessen ein engeres Verzeichnis (`COCOINDEX_HOST_WORKSPACE=/path/to/code`).

### Image lokal bauen

```bash
docker build -t cocoindex-code:local -f docker/Dockerfile .
```

## Funktionen
- **Semantische Codesuche**: Finden Sie relevanten Code über Anfragen in natürlicher Sprache, wenn grep nicht gut funktioniert.
- **Inkrementelle Indexierung**: Die [Rust-Indexierungs-Engine](https://github.com/cocoindex-io/cocoindex) indiziert nur geänderte Dateien neu.
- **Unterstützung vieler Sprachen**: Python, JavaScript/TypeScript, Rust, Go, Java, C/C++, C#, SQL, Shell und mehr.
- **Eingebetteter Speicher**: Keine Datenbank-Einrichtung erforderlich.
- **Embedding-Anbieter**: Lokale SentenceTransformers über das `[full]`-Extra ohne API-Key, oder über 100 Cloud-Anbieter via LiteLLM.

## Konfiguration

Eine ausführliche Anleitung zur Auswahl und Konfiguration von Embedding-Modellen finden Sie in [EMBEDDINGS.md](EMBEDDINGS.md).

Die Konfiguration befindet sich in zwei YAML-Dateien, die beide automatisch von `ccc init` erstellt werden.

### Benutzereinstellungen (`~/.cocoindex_code/global_settings.yml`)

Projektübergreifend gemeinsam genutzt. Steuert das Embedding-Modell und Umgebungsvariablen für den Daemon.

```yaml
embedding:
  provider: sentence-transformers                    # or "litellm"
  model: Snowflake/snowflake-arctic-embed-xs
  device: mps                                        # optional: cpu, cuda, mps (auto-detected if omitted)
  min_interval_ms: 300                               # optional: pace LiteLLM embedding requests to reduce 429s; defaults to 5 for LiteLLM
  mps_low_watermark_ratio: 0.4                       # optional: PyTorch allocator soft limit
  mps_high_watermark_ratio: 0.5                      # optional: PyTorch allocator hard limit

  # Optional extra kwargs passed to the embedder, separately for indexing vs query.
  # `ccc init` auto-populates these for known models (e.g. Cohere, Voyage, Nvidia NIM,
  # nomic-ai code-retrieval models, Snowflake arctic-embed).
  # indexing_params:
  #   input_type: search_document        # litellm: input_type
  # query_params:
  #   input_type: search_query           # sentence-transformers: prompt_name

envs:                                                # extra environment variables for the daemon
  OPENAI_API_KEY: your-key                           # only needed if not already in your shell environment

daemon:
  idle_timeout_minutes: 180                          # optional: exit the daemon after this long without client activity (default 180, 0 = never)
  keep_alive_with_mcp: true                          # optional: keep the daemon warm while an MCP client is connected (default true)
```

> **Hinweis:** Der Daemon erbt Ihre Shell-Umgebung. Wenn ein API-Key (z. B. `OPENAI_API_KEY`) bereits als Umgebungsvariable gesetzt ist, müssen Sie ihn nicht in `envs` duplizieren. Das Feld `envs` ist nur für Werte gedacht, die nicht in Ihrer Umgebung vorhanden sind.

> **Apple-Silicon-Speichersicherheit:** MPS-SentenceTransformer-Aufrufe nutzen [CocoIndex’ isolierten GPU-Subprozess](https://github.com/cocoindex-io/cocoindex/blob/v1.0.18/python/cocoindex/_internal/runner.py), halten das Modell geladen und isolieren Metal-Allokationen vom Daemon. Die Low- und High-Watermarks sind Anteile des von PyTorch empfohlenen maximalen Working-Sets; sie stehen hier standardmäßig auf `0.4` und `0.5`. CocoIndex wiederholt MPS-Out-of-Memory-Fehler mit schrittweise kleineren Batches, und cocoindex-code [gibt ungenutzten Allocator-Cache frei](https://docs.pytorch.org/docs/stable/generated/torch.mps.empty_cache.html) nach jedem Indexlauf. Explizite Umgebungsvariablen `COCOINDEX_RUN_GPU_IN_SUBPROCESS`, `PYTORCH_MPS_LOW_WATERMARK_RATIO` und `PYTORCH_MPS_HIGH_WATERMARK_RATIO` haben Vorrang vor diesen Standardwerten.

> **Indexierungs-Parallelität:** Mehrere Projekte können Indizes gleichzeitig vorbereiten, während CocoIndex deren GPU-Aufrufe über seinen einzigen MPS-Subprozess serialisiert. Eine Suche wartet nur dann, wenn ihr eigenes Projekt noch den initialen Index benötigt.

> **Leerlauf-Timeout:** Der Hintergrund-Daemon hält das Embedding-Modell im RAM, beendet sich also nach `daemon.idle_timeout_minutes` ohne Client-Aktivität und wird beim nächsten `ccc`-Befehl oder einer MCP-Suche automatisch neu gestartet. Standardmäßig sendet eine aktive MCP-Sitzung regelmäßige Heartbeats, sodass der Daemon warm bleibt, während Ihr Coding-Agent verbunden ist. Setzen Sie `daemon.keep_alive_with_mcp: false`, damit sich der Daemon bei langlebigen MCP-Sitzungen im Leerlauf beendet und das Modell zwischen echten Anfragen freigibt. Setzen Sie `idle_timeout_minutes: 0`, damit der Daemon dauerhaft läuft.

> **Benutzerdefinierter Speicherort:** Setzen Sie `COCOINDEX_CODE_DIR`, um `global_settings.yml` an einem anderen Ort als `~/.cocoindex_code/` abzulegen – nützlich, wenn die Datei neben Ihren Projekten liegen soll (z. B. in einem synchronisierten Ordner).

#### `indexing_params` / `query_params`

Einige Embedding-Modelle bieten unterschiedliche Modi für Dokumente gegenüber Suchanfragen (asymmetrisches Retrieval). Beispielsweise erwarten Cohere-v3-Modelle `input_type: search_document` beim Embedding von Korpus-Inhalten und `input_type: search_query` beim Embedding einer Benutzeranfrage; mehrere SentenceTransformers-Modelle verwenden `prompt_name: passage` / `prompt_name: query` für denselben Zweck. Diese Stellschrauben liegen unter `indexing_params` und `query_params`:

```yaml
embedding:
  provider: litellm
  model: cohere/embed-english-v3.0
  indexing_params:
    input_type: search_document
  query_params:
    input_type: search_query
```

`ccc init` füllt diese automatisch für erkannte Modelle aus – einschließlich aller Cohere v3, Voyage, Nvidia NIM, Gemini Embedding (`gemini/gemini-embedding-*`, `gemini/text-embedding-*`, `gemini/embedding-*` – LiteLLM ordnet `input_type` automatisch Geminis `task_type` zu), `nomic-ai/CodeRankEmbed`, `nomic-ai/nomic-embed-code`, `nomic-ai/nomic-embed-text-v1`/`v1.5`, `mixedbread-ai/mxbai-embed-large-v1` sowie der Familie `Snowflake/snowflake-arctic-embed-*` – und gibt die gewählten Standardwerte aus. Für andere Modelle belässt es eine auskommentierte Vorlage unter `embedding:`, damit Sie sie manuell ausfüllen können.

OpenAI-Embeddings (`text-embedding-3-*`, `text-embedding-ada-002`) stehen absichtlich nicht in der Liste: Sie sind symmetrisch und haben keine entsprechende Option.

**Akzeptierte Schlüssel:** `prompt_name` (sentence-transformers) und `input_type` (litellm). Andere Schlüssel werden beim Daemon-Start mit einer klaren Fehlermeldung abgelehnt. Hinweis: `dimensions` wird hier absichtlich nicht bereitgestellt – die Ausgabedimension muss für Indexierung und Abfrage identisch sein, daher ist sie eine modellweite Einstellung und kein Parameter pro Seite.

**Doctor prüft beide Seiten.** `ccc doctor` testet das Modell einmal mit `indexing_params` und einmal mit `query_params` und meldet beide als getrennte Einträge `Model Check (indexing)` / `Model Check (query)` – sodass eine Fehlkonfiguration auf einer Seite diagnostizierbar bleibt, ohne sich hinter der anderen zu verstecken.

**Legacy-Bridge-Warnung:** Wenn Sie von einer früheren Version aktualisieren und Ihre `global_settings.yml` `nomic-ai/CodeRankEmbed` oder `nomic-ai/nomic-embed-code` ohne `indexing_params` / `query_params` nutzt, wendet der Daemon weiterhin das bisherige Verhalten an (`prompt_name: query` zur Abfragezeit) und gibt eine einmalige Warnung aus, die Sie bittet, die Einstellung explizit zu machen. Sie können die Warnung unterdrücken, indem Sie einen leeren Block wie `query_params: {}` hinzufügen.

### Projekteinstellungen (`<project>/.cocoindex_code/settings.yml`)

Pro Projekt. Steuert, welche Dateien indexiert werden.

```yaml
include_patterns:
  - "**/*.py"
  - "**/*.js"
  - "**/*.ts"
  - "**/*.rs"
  - "**/*.go"
  # ... (sensible defaults for 28+ file types)

exclude_patterns:
  - "**/.*"                # hidden directories
  - "**/__pycache__"
  - "**/node_modules"
  - "**/dist"
  # ...

max_file_size: 500KB       # skip files larger than this (default: no limit)

language_overrides:
  - ext: inc               # treat .inc files as PHP
    lang: php

chunkers:
  - ext: toml              # use a custom chunker for .toml files
    module: example_toml_chunker:toml_chunker
```

> `.cocoindex_code/` wird während `init` automatisch zu `.gitignore` hinzugefügt.

`max_file_size` hält gebündelte oder generierte Dateien aus dem Index fern, ohne sie in `exclude_patterns` aufzählen zu müssen. Es akzeptiert eine reine Bytezahl (`1048576`) oder eine Größe mit binärem Einheitssuffix: `B`, `KB`, `MB`, `GB` (Groß-/Kleinschreibung wird ignoriert, sodass `500KB` und `500 kb` identisch sind). Das Limit ist inklusiv; wird der Schlüssel weggelassen, werden Dateien beliebiger Größe indexiert. Es gilt überall dort, wo Projekt-Dateiabgleich stattfindet, sodass `ccc grep` dieselben Dateien überspringt.

Nach dem Bearbeiten von `include_patterns`, `exclude_patterns`, `max_file_size` oder `language_overrides`:

- Führen Sie `ccc doctor` aus, um eine Vorschau der passenden Dateien zu sehen.
- Führen Sie `ccc index` oder `ccc search --refresh ...` aus, um den vorhandenen Index zu aktualisieren.
- Für diese Änderungen am Dateiabgleich müssen Sie weder den Index löschen noch den Daemon neu starten.
- Nach jeder Änderung an `language_overrides` zerlegt der nächste Lauf alle Dateien neu in Chunks, einschließlich Dateien, deren Inhalt sich nicht geändert hat; der Lauf meldet sie als neu verarbeitet. Chunks, deren Text unverändert blieb, behalten ihre gecachten Embeddings.

Wenn Sie benutzerdefinierte `chunkers` hinzufügen oder ändern oder ein Chunker-Modul bearbeiten, starten Sie den Daemon neu (`ccc daemon restart`) und führen Sie dann `ccc index` aus. Der Daemon importiert Chunker einmal beim Start, sodass er bis zum Neustart weiterhin den alten Chunker-Code ausführt. Der erste Lauf nach dem Neustart zerlegt alle Dateien neu in Chunks, nicht nur die, für die der geänderte Eintrag gilt; Chunks mit unverändertem Text behalten ihre gecachten Embeddings. Ein Chunker gilt als geändert, wenn sich sein `module:`-Wert ändert oder wenn sich die Datei des darin genannten Moduls ändert. Änderungen an anderen Modulen, die diese Datei importiert, werden nicht erkannt: Ändern Sie nach einer solchen Bearbeitung auch die eigene Moduldatei des Chunkers (erhöhen Sie z. B. einen Versionskommentar darin).

Verwenden Sie `chunkers`, wenn Sie steuern möchten, wie ein Dateityp vor der Indexierung in Chunks aufgeteilt wird.

`module: example_toml_chunker:toml_chunker` bedeutet:
- `example_toml_chunker` ist ein lokales Python-Modul
- `toml_chunker` ist die Funktion in diesem Modul

In der Praxis bedeutet das meist:
- Sie erstellen eine Python-Datei in Ihrem Projekt, zum Beispiel `example_toml_chunker.py`
- Sie fügen eine Funktion in diese Datei ein
- Sie verweisen in `settings.yml` mit `module.path:function_name` darauf

Die Funktion sollte folgende Signatur verwenden:

```python
from pathlib import Path
from cocoindex_code.chunking import Chunk

def my_chunker(path: Path, content: str) -> tuple[str | None, list[Chunk]]:
    ...
```

- `path` ist die Datei, die indexiert wird
- `content` ist der vollständige Text dieser Datei
- geben Sie `language_override` als String wie `"toml"` zurück, wenn Sie die Spracherkennung überschreiben möchten
- geben Sie `None` als `language_override` zurück, wenn Sie die erkannte Sprache beibehalten möchten
- geben Sie eine `list[Chunk]` mit den Chunks zurück, die im Index gespeichert werden sollen

Siehe [`src/cocoindex_code/chunking.py`](./src/cocoindex_code/chunking.py) für die öffentlichen Typen und [`tests/example_toml_chunker.py`](./tests/example_toml_chunker.py) für ein vollständiges Beispiel.

## Embedding-Modelle

Wenn das `[full]`-Extra installiert ist, nutzt `ccc init` standardmäßig ein lokales SentenceTransformers-Modell ([Snowflake/snowflake-arctic-embed-xs](https://huggingface.co/Snowflake/snowflake-arctic-embed-xs)) – kein API-Key erforderlich. Um ein anderes Modell zu verwenden, bearbeiten Sie `~/.cocoindex_code/global_settings.yml`.

> Die `envs`-Einträge unten sind nur erforderlich, wenn der Schlüssel nicht bereits in Ihrer Shell-Umgebung gesetzt ist – der Daemon erbt Ihre Umgebung automatisch.

<details>
<summary>Ollama (Lokal)</summary>

```yaml
embedding:
  model: ollama/nomic-embed-text
```

Setzen Sie `OLLAMA_API_BASE` in `envs:`, wenn Ihr Ollama-Server nicht unter `http://localhost:11434` läuft.

</details>

<details>
<summary>OpenAI</summary>

```yaml
embedding:
  model: text-embedding-3-small
  min_interval_ms: 300                               # optional: override the 5ms LiteLLM default
envs:
  OPENAI_API_KEY: your-api-key
```

</details>

<details>
<summary>OpenAI-kompatibel (benutzerdefinierter Endpunkt)</summary>

Viele Anbieter (vLLM, LM Studio, LocalAI, Together, Fireworks, DeepInfra, …) stellen eine OpenAI-kompatible Embedding-API bereit. Verwenden Sie das Präfix `openai/` und richten Sie `OPENAI_BASE_URL` auf Ihren Endpunkt:

```yaml
embedding:
  model: openai/your-model-name
envs:
  OPENAI_BASE_URL: https://your-endpoint/v1
  OPENAI_API_KEY: your-api-key
```

Hängen Sie `/embeddings` nicht an die Basis-URL an – das übernimmt LiteLLM.

</details>

<details>
<summary>Azure OpenAI</summary>

```yaml
embedding:
  model: azure/your-deployment-name
envs:
  AZURE_API_KEY: your-api-key
  AZURE_API_BASE: https://your-resource.openai.azure.com
  AZURE_API_VERSION: "2024-06-01"
```

</details>

<details>
<summary>Gemini</summary>

```yaml
embedding:
  model: gemini/gemini-embedding-001
envs:
  GEMINI_API_KEY: your-api-key
```

</details>

<details>
<summary>Mistral</summary>

```yaml
embedding:
  model: mistral/mistral-embed
envs:
  MISTRAL_API_KEY: your-api-key
```

</details>

<details>
<summary>Voyage (Code-optimiert)</summary>

```yaml
embedding:
  model: voyage/voyage-code-3
envs:
  VOYAGE_API_KEY: your-api-key
```

</details>

<details>
<summary>Cohere</summary>

```yaml
embedding:
  model: cohere/embed-v4.0
envs:
  COHERE_API_KEY: your-api-key
```

</details>

<details>
<summary>AWS Bedrock</summary>

```yaml
embedding:
  model: bedrock/amazon.titan-embed-text-v2:0
envs:
  AWS_ACCESS_KEY_ID: your-access-key
  AWS_SECRET_ACCESS_KEY: your-secret-key
  AWS_REGION_NAME: us-east-1
```

</details>

<details>
<summary>Nebius</summary>

```yaml
embedding:
  model: nebius/BAAI/bge-en-icl
envs:
  NEBIUS_API_KEY: your-api-key
```

</details>

Jedes [von LiteLLM unterstützte Modell](https://docs.litellm.ai/docs/embedding/supported_embedding) funktioniert. Wenn Sie ein LiteLLM-Modell verwenden, setzen Sie `provider: litellm` (oder lassen Sie `provider` weg – LiteLLM ist der Standard für Nicht-`sentence-transformers`-Modelle). Die vollständige Liste der Umgebungsvariablen, die jeder Anbieter liest (API-Keys, Base-URLs, Regionen, …), finden Sie in LiteLLMs [Setting API Keys](https://docs.litellm.ai/docs/set_keys).

### Lokale SentenceTransformers-Modelle

Setzen Sie `provider: sentence-transformers` und verwenden Sie ein beliebiges [SentenceTransformers](https://www.sbert.net/)-Modell (kein API-Key erforderlich).

**Beispiel — allgemeines Textmodell:**
```yaml
embedding:
  provider: sentence-transformers
  model: nomic-ai/nomic-embed-text-v1.5
```

**GPU-optimiertes Code-Retrieval:**

[`nomic-ai/CodeRankEmbed`](https://huggingface.co/nomic-ai/CodeRankEmbed) liefert ein deutlich besseres Code-Retrieval als das Standardmodell. Es hat 137M Parameter, benötigt ~1 GB VRAM und besitzt ein Kontextfenster von 8192 Tokens.

```yaml
embedding:
  provider: sentence-transformers
  model: nomic-ai/CodeRankEmbed
```

**Hinweis:** Ein Modellwechsel erfordert eine Neuindexierung Ihrer Codebasis (`ccc reset && ccc index`), da sich die Vektordimensionen unterscheiden.

## Unterstützte Sprachen

| Sprache | Aliase | Dateiendungen |
|----------|---------|-----------------|
| c | | `.c` |
| cpp | c++ | `.cpp`, `.cc`, `.cxx`, `.h`, `.hpp` |
| csharp | csharp, cs | `.cs` |
| css | | `.css`, `.scss` |
| dart | | `.dart` |
| dtd | | `.dtd` |
| elixir | | `.ex`, `.exs` |
| fortran | f, f90, f95, f03 | `.f`, `.f90`, `.f95`, `.f03` |
| go | golang | `.go` |
| html | | `.html`, `.htm` |
| java | | `.java` |
| javascript | js | `.js` |
| json | | `.json` |
| kotlin | | `.kt`, `.kts` |
| lua | | `.lua` |
| markdown | md | `.md`, `.mdx` |
| pascal | pas, dpr, delphi | `.pas`, `.dpr` |
| php | | `.php` |
| python | | `.py` |
| r | | `.r` |
| ruby | | `.rb` |
| rust | rs | `.rs` |
| scala | | `.scala` |
| solidity | | `.sol` |
| sql | | `.sql` |
| svelte | | `.svelte` |
| swift | | `.swift` |
| toml | | `.toml` |
| tsx | | `.tsx` |
| typescript | ts | `.ts` |
| vue | | `.vue` |
| xml | | `.xml` |
| yaml | | `.yaml`, `.yml` |

### Benutzerdefinierter Datenbank-Speicherort

Standardmäßig liegen Index-Datenbanken (`cocoindex.db` und `target_sqlite.db`) neben den Einstellungen in `<project>/.cocoindex_code/`. Beim Betrieb in Docker möchten Sie die Datenbanken aus Performance-Gründen möglicherweise auf dem nativen Dateisystem des Containers ablegen (LMDB funktioniert auf gemounteten Volumes nicht gut), während Quellcode und Einstellungen auf einem gemounteten Volume verbleiben.

Setzen Sie `COCOINDEX_CODE_DB_PATH_MAPPING`, um Datenbank-Speicherorte nach Pfadpräfix umzuleiten:

```bash
COCOINDEX_CODE_DB_PATH_MAPPING=/workspace=/db-files
```

Mit dieser Zuordnung speichert ein Projekt unter `/workspace/myrepo` seine Datenbanken in `/db-files/myrepo/` statt in `/workspace/myrepo/.cocoindex_code/`. Einstellungsdateien verbleiben am ursprünglichen Ort.

Mehrere Zuordnungen werden durch Kommas getrennt und der Reihe nach aufgelöst (der erste Treffer gewinnt):

```bash
COCOINDEX_CODE_DB_PATH_MAPPING=/workspace=/db-files,/workspace2=/db-files2
```

Sowohl Quelle als auch Ziel müssen absolute Pfade sein. Wenn keine Zuordnung passt, wird der Standardspeicherort verwendet.

## Fehlerbehebung

Führen Sie `ccc doctor` aus, um Einstellungen, Daemon-Zustand, Embedding-Modell, Dateiabgleich und Index-Status zu prüfen.

### `sqlite3.Connection object has no attribute enable_load_extension`

Manche Python-Installationen (z. B. die auf macOS vorinstallierte) werden mit einer SQLite-Bibliothek ausgeliefert, die keine Extensions aktiviert hat.

**macOS-Lösung:** Installieren Sie Python über [Homebrew](https://brew.sh/):

```bash
brew install python3
```

Installieren Sie anschließend cocoindex-code neu (Installationsoptionen siehe [Erste Schritte](#get-started)):

Mit pipx:
```bash
pipx install cocoindex-code       # first install
pipx upgrade cocoindex-code       # upgrade
```

Mit uv (Installation oder Upgrade):
```bash
uv tool install --upgrade cocoindex-code
```

### `MDB_MAP_FULL: Environment mapsize limit reached`

Der Index wird in einer LMDB-Datenbank gespeichert, deren maximale Größe beim Start des Daemons festgelegt wird. Die Standardobergrenze beträgt **4 GiB**, was Codebasen mit Zehntausenden von Dateien erschöpfen können, insbesondere bei hochdimensionalen Embedding-Modellen wie `nomic-ai/CodeRankEmbed`.

Erhöhen Sie die Obergrenze mit der Umgebungsvariable `COCOINDEX_LMDB_MAP_SIZE` (Wert in **Bytes**). LMDB vergrößert die Datei erst, wenn Daten geschrieben werden, daher reserviert ein hohes Limit keinen Speicherplatz vorab – es kann großzügig gesetzt werden:

```yaml
# ~/.cocoindex_code/global_settings.yml
envs:
  COCOINDEX_LMDB_MAP_SIZE: "34359738368"   # 32 GiB (= 32 * 1024^3)
```

Oder, falls Sie es lieber in Ihrer Shell-Umgebung setzen möchten (der Daemon erbt sie):

```bash
export COCOINDEX_LMDB_MAP_SIZE=$((32 * 1024 * 1024 * 1024))   # 32 GiB
```

Die Map-Größe wird beim Start des Daemons eingelesen; starten Sie ihn daher neu, um die Änderung zu übernehmen, und indexieren Sie anschließend neu:

```bash
ccc daemon restart
ccc index
```

> Dieser manuelle Schritt ist vorübergehend. Sobald [cocoindex#2108](https://github.com/cocoindex-io/cocoindex/issues/2108) integriert ist, wächst die Map-Größe bei Bedarf automatisch, und `COCOINDEX_LMDB_MAP_SIZE` wird nicht mehr nötig sein.

## Veraltet: Umgebungsvariablen

Falls Sie `cocoindex-code` zuvor über Umgebungsvariablen konfiguriert haben, liest der `cocoindex-code`-MCP-Befehl diese weiterhin aus und migriert sie beim ersten Start automatisch in YAML-Einstellungen. Für neue Einrichtungen empfehlen wir den Wechsel zu den YAML-Einstellungen.

| Umgebungsvariable | YAML-Äquivalent |
|---------------------|-----------------|
| `COCOINDEX_CODE_EMBEDDING_MODEL` | `embedding.model` in `global_settings.yml` |
| `COCOINDEX_CODE_DEVICE` | `embedding.device` in `global_settings.yml` |
| `COCOINDEX_CODE_ROOT_PATH` | Führen Sie stattdessen `ccc init` in Ihrem Projektwurzelverzeichnis aus |
| `COCOINDEX_CODE_EXCLUDED_PATTERNS` | `exclude_patterns` in der Projekt-`settings.yml` |
| `COCOINDEX_CODE_EXTRA_EXTENSIONS` | `include_patterns` + `language_overrides` in der Projekt-`settings.yml` |

## Telemetrie

`cocoindex-code` sendet anonyme Nutzungstelemetrie über CocoIndex, damit wir sehen können, wie das Tool insgesamt genutzt wird, und Verbesserungen priorisieren können. Die Ereignisse identifizieren sich als `application: cocoindex-code`.

Wir erfassen **keinen** Quellcode, keine Dateipfade, Abfragen, Suchergebnisse, Embeddings, Einstellungen oder sonstige Inhalte aus Ihrer Codebasis oder Umgebung.

Zum Deaktivieren setzen Sie:

```bash
export COCOINDEX_DISABLE_USAGE_TRACKING=1
```

## Große Codebasis / Enterprise
Teams, die große oder mehrere Repositories indexieren, können [CocoIndex](https://github.com/cocoindex-io/cocoindex)-Indizes entwicklerübergreifend teilen. Enterprise-Funktionen umfassen Deduplizierung über Branches hinweg.

> Falls die Indexierung mit `MDB_MAP_FULL` fehlschlägt, erhöhen Sie die LMDB-Map-Größe. Siehe [`MDB_MAP_FULL: Environment mapsize limit reached`](#mdb_map_full-environment-mapsize-limit-reached) unter Fehlerbehebung.

Für Unterstützung bei Remote-Setups senden Sie eine E-Mail an linghua@cocoindex.io.

## Mitwirken

Wir freuen uns über Beiträge. Dieses Projekt nutzt [uv](https://docs.astral.sh/uv/getting-started/installation/) für die Entwicklung. Die CI prüft bei jedem PR Lint, Formatierung, Typen und Tests. Führen Sie dieselben Prüfungen lokal aus, bevor Sie einen PR öffnen; fehlgeschlagene Pre-Commit-Checks sind die häufigste Ursache für rote CI bei eingehenden PRs.

### 1. Dev-Abhängigkeiten installieren

Synchronisieren Sie das Projekt nach der Installation von [uv](https://docs.astral.sh/uv/getting-started/installation/). Dies installiert alles, was die Prüfungen benötigen – einschließlich [prek](https://github.com/j178/prek), einem schnellen Pre-Commit-Runner, sowie Ruff, mypy und pytest:

```bash
uv sync
```

### 2. Alle Prüfungen vor jedem PR ausführen

Führen Sie die vollständige Hook-Suite über alle Dateien aus – genau das läuft auch in der CI:

```bash
uv run prek run --all-files
```

Sie führt Trailing-Whitespace-/End-of-File-Korrekturen, Ruff-Lint (`--fix`) und -Format, `uv.lock`-Validierung, mypy-Typprüfung und die pytest-Suite aus. Beheben Sie alle gemeldeten Probleme (Ruff behebt die meisten Lint-/Formatprobleme automatisch), führen Sie sie erneut aus, bis alles besteht, und pushen Sie dann.

### 3. (Optional) Bei jedem Commit automatisch ausführen

Damit dieselben Prüfungen bei jedem `git commit` laufen, installieren Sie den Git-Hook einmalig:

```bash
uv run prek install
```

Weitere Details finden Sie in unserem [Contributing Guide](https://cocoindex.io/docs/contributing/guide).

## Lizenz

Apache-2.0
