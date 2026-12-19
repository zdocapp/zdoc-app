# Agent Memory

Agent Memory ist ein Local-First-Speichersystem für Coding-Agenten. Es verleiht einem Agenten ein dauerhaftes Projektgedächtnis, das Kontext-Resets, neue Sitzungen und unterschiedliche Arbeitstage überdauert, ohne die Speicherdatenbank an einen gehosteten Dienst zu senden.

Verwende es, wenn ein Agent Projektkonventionen, Entscheidungen, bekannte Fehler, Benutzereinstellungen, Umgebungsfakten und Forschungsergebnisse behalten und diesen Kontext vor künftigen Aufgaben wieder abrufen soll.

## Funktionsumfang

- Speichert dauerhafte Erinnerungen als strukturierte Datensätze mit Inhalt, Zusammenfassung, Schlüsseln, Tags, Quelle, Konfidenz, Zuverlässigkeits-Metadaten und Embedding-Status.
- Durchsucht das Gedächtnis über exakte Treffer plus Vektorsuche und liefert beratende Ergebnisse zurück, die der Agent mit dem aktuellen Stand des Repositorys abgleichen muss.
- Führt einen dauerhaften Dienst pro Projektstammverzeichnis aus, um Embedding-Aufgaben, Qdrant, IPC-Status und lokale Prozesserkennung zu überwachen.
- Nutzt standardmäßig lokalen Qdrant-Speicher. Docker ist nicht erforderlich.
- Lässt sich als Codex-Skill mit einem stabilen `bin/agent-memory`-Einstiegspunkt installieren.
- Fügt einen verwalteten `AGENTS.md`-Block ein, damit künftige Agenten wissen, wie sie das Gedächtnis für das aktuelle Repository finden, durchsuchen und beschreiben.
- Bietet ein lokales Gateway und einen Qdrant-Dashboard-Proxy zur visuellen Inspektion.
- Unterstützt Binärinstallationen über GitHub Releases oder lokale Quellcode-Builds mit Cargo.

Gespeicherte Erinnerungen haben lediglich beratenden Charakter. Aktuelle Benutzeranweisungen, Live-Repository-Inhalte, offizielle Dokumentation und frische Tool-Ausgaben haben stets Vorrang vor gespeichertem Wissen.

## Installation

Klone dieses Repository als Skill-Verzeichnis:

```bash
git clone https://github.com/imoyakin/agent_memory ~/.codex/skills/agent-memory
~/.codex/skills/agent-memory/scripts/install-agent-memory.sh
```

Das Installationsskript bietet zwei Modi:

- Die Binärinstallation lädt `agent-memory-<platform>` aus GitHub Releases in `bin/` herunter.
- Die Quellcode-Installation kompiliert diesen Checkout lokal mit Cargo.

Beide Modi führen zu demselben Einstiegspunkt:

```bash
~/.codex/skills/agent-memory/bin/agent-memory
```

Der gewählte Modus, das Release-Tag, die Plattform und der Zeitpunkt der wöchentlichen Update-Prüfung werden in `bin/install-state.json` gespeichert. Diese Datei enthält lokale Laufzeit-Metadaten und wird nicht committet.

Starte Codex nach der Installation oder Aktualisierung des Skills neu, damit die aktualisierte `SKILL.md` geladen wird.

## Ein Projekt initialisieren

Führe das Setup in dem Repository aus, das ein Gedächtnis erhalten soll:

```bash
agent-memory setup
```

Bearbeite die erzeugte `memory.yaml` entsprechend deinem Embedding-Provider, Modell, deiner Dimension und deinem Endpunkt. Initialisiere anschließend den Laufzeitzustand und starte den überwachten Dienst:

```bash
agent-memory init --start-service
```

Standardmäßig schreibt das Setup `.agents/agent_memory/memory.yaml` und hinterlegt diesen Pfad in einem verwalteten `AGENTS.md`-Block. Die Erkennung prüft in folgender Reihenfolge:

1. `AGENTS.md`-Speicherkonfigurationszeiger
2. `memory.yaml`
3. `.memory/memory.yaml`
4. `.agents/agent_memory/memory.yaml`

Verwende `--config`, wenn die Konfiguration an einem anderen unterstützten Pfad liegen soll. Committe `assets/memory.example.yaml` als gemeinsames Beispiel; behalte echte `memory.yaml`-Dateien lokal, sofern dein Projekt sie nicht bewusst teilen möchte.

## Täglicher Agenten-Workflow

Aktive Konfiguration ermitteln:

```bash
agent-memory --agent memory discover
```

Vor historienabhängigen Aufgaben suchen:

```bash
agent-memory --agent memory search "release packaging qdrant ownership"
```

Dauerhafte Erinnerung nach belegten Erkenntnissen hinzufügen:

```bash
agent-memory --agent memory add \
  --content "Prefer repo truth over stale memory when answering code questions." \
  --type preference \
  --source-kind user \
  --source-ref "user instruction" \
  --keys "repo truth,stale memory,user preference" \
  --confidence 0.95
```

Ausstehende Datensätze einbetten:

```bash
agent-memory --agent service worker --once
```

Menschenlesbare Ausgabe ist der Standard. Agenten, Skripte, Tests und Integrationen sollten `--agent` übergeben und JSON parsen, statt Terminaltabellen auszulesen.

## Laufzeitmodell

Der Laufzeitzustand liegt lokal im Projektstammverzeichnis, sofern `--root` oder `memory_root` nicht auf einen anderen Ort verweist:

- `.memory/config.json` speichert die normalisierte Laufzeitkonfiguration.
- `.memory/service.json`, `.memory/service.lock` und `.memory/service.log` verfolgen den residenten Dienst.
- `.memory/qdrant/<project>-<storage.instance_uuid>/` speichert lokale Qdrant-Daten.
- `.memory/qdrant-server.json` und `.memory/qdrant-server.log` verfolgen den vom Dienst verwalteten Qdrant-Prozess.

Datensätze existieren ausschließlich in der konfigurierten Vektordatenbank. Es gibt keine Live-JSONL-, SQLite- oder Ad-hoc-Dateidatenbank. Neue Datensätze werden mit `embedding_status: pending` eingefügt; der Worker aktualisiert denselben Punkt über `embedding`, `embedded` oder `failed`.

Qdrant wird ausschließlich vom residenten `agent-memory`-Dienst gestartet. Ist der konfigurierte Endpunkt bereits durch einen Qdrant-Prozess belegt, der nicht vom Dienst dieses Projektstamms gestartet wurde, schlägt der Start fehl, anstatt stillschweigend die falsche Datenbank wiederzuverwenden.

## Dienst und Benutzeroberfläche

Residenten Dienst starten oder wiederverwenden:

```bash
agent-memory service start
agent-memory service status
```

Lokale Agent-Memory-Prozesse auflisten:

```bash
agent-memory ps
```

Lokales Qdrant-Dashboard über das Agent-Memory-Gateway öffnen:

```bash
agent-memory service ui start
```

Die zurückgegebene URL sieht wie folgt aus:

```text
http://127.0.0.1:19531/view/<root_hash>/dashboard
```

Das Gateway kann außerdem explizit per SSH weitergeleitete Remote-Gateways einbinden:

```bash
ssh -L 19532:127.0.0.1:19531 user@host
agent-memory gateway attach --name workbox --url http://127.0.0.1:19532 --token <token>
agent-memory gateway remotes
```

Agent Memory legt keine SSH-Tunnel an und initiiert keine Rückverbindungen von entfernten Hosts.

## Aktualisierungen

Wöchentliche Release-Prüfung aus dem Skill-Stammverzeichnis ausführen:

```bash
scripts/install-agent-memory.sh --check-updates
```

Binärinstallationen aktualisieren stillschweigend, indem sie `bin/agent-memory` ersetzen und die im Release paketierten Skill-Dateien erneuern. Quellcode-Installationen bauen nicht stillschweigend neu; das Skript weist den Agenten an, den Benutzer zu fragen, ob aktualisiert werden soll, da Cargo-Neubauten Zeit in Anspruch nehmen können.

Update-Prüfungen und Aktualisierungen von Release-Paketen überschreiben niemals `memory.yaml`, `.memory/` oder `.agents/agent_memory/` im Ziel-Repository.

## Releases

GitHub Releases werden von der CI aus Versions-Tags erstellt:

```bash
git tag v0.1.0
git push origin v0.1.0
```

Der Release-Workflow baut und lädt Folgendes hoch:

- `agent-memory-darwin-arm64`
- `agent-memory-darwin-x64`
- `agent-memory-linux-x64`
- `agent-memory-windows-x64.exe`
- zugehörige `.sha256`-Dateien
- `agent-memory-skill.tar.gz`
- `agent-memory-skill.tar.gz.sha256`

Das Release-Skill-Paket enthält den Skill-Text, Installationsskripte, Rust-Quellcode, Assets, Referenzen und Designdokumente. Es enthält keinen lokalen Laufzeitzustand aus `memory.yaml`, `.memory/`, `.agents/` oder `bin/`.

Release-Binärdateien nutzen das Cargo-Release-Profil dieses Repositorys, das mit `opt-level = "z"`, LTO, einer Codegen-Einheit, entfernten Symbolen und `panic = "abort"` auf eine kleine Paketgröße optimiert ist.

## Konfiguration

Standardkonfiguration für lokale Ollama-Embeddings:

```yaml
embedding:
  provider: ollama
  model: qwen3-embedding:8b
  dim: 4096
  endpoint: http://localhost:11434
```

OpenAI-kompatible Embeddings:

```yaml
embedding:
  provider: openai
  model: text-embedding-3-small
  dim: 1536
  endpoint: https://api.openai.com/v1/embeddings
```

Übergib Zugangsdaten für OpenAI-kompatible Provider über Umgebungsvariablen wie `OPENAI_API_KEY`. Speichere keine API-Schlüssel in `memory.yaml`.

Den vollständigen Konfigurationsvertrag findest du in `references/configuration.md`.

## Deinstallation

Projektintegration entfernen:

```bash
~/.codex/skills/agent-memory/scripts/uninstall-agent-memory.sh --project-root <repo>
```

Das Deinstallationsskript entfernt ausschließlich den exakten verwalteten AGENTS-Block, der von Agent Memory erzeugt wurde. Hat ein Benutzer diesen markierten Block bearbeitet, lässt die Deinstallation ihn unverändert.

## Mehrsprachiges README

zdoc beschreibt sich derzeit als kostenloses Tool, das GitHub-READMEs in mehrere Sprachen übersetzt und aktuell hält:

```text
https://www.zdoc.app/en/imoyakin/agent_memory
```

Solange zdoc für dieses Repository kostenlos bleibt, dient es als öffentlicher Einstiegspunkt für das mehrsprachige README. Sollte es kostenpflichtig werden oder dieses Repository nicht mehr bedienen, bleibt das englische README die maßgebliche Quelle und Übersetzungen werden stattdessen aus im Repository verwalteten Markdown-Dateien veröffentlicht.
