<div align="center">
  <a href="https://github.com/topoteretes/cognee">
    <img src="assets/cognee-logo.svg" alt="Cognee-Logo" width="260">
  </a>

  <br />

  <p>Cognee – Die kostenlose Open-Source-KI-Speicherplattform für Agenten</p>

  <p align="center">
  <a href="https://www.youtube.com/watch?v=8hmqS2Y5RVQ&t=13s">Demo</a>
  .
  <a href="https://docs.cognee.ai/">Dokumentation</a>
  .
  <a href="https://cognee.ai">Mehr erfahren</a>
  ·
  <a href="https://discord.gg/NQPKmU5CCg">Discord beitreten</a>
  ·
  <a href="https://www.reddit.com/r/AIMemory/">r/AIMemory beitreten</a>
  .
  <a href="https://github.com/topoteretes/cognee-community">Community-Plugins & Add-ons</a>
  </p>


  <p>
  <a href="https://GitHub.com/topoteretes/cognee/network/"><img src="https://img.shields.io/github/forks/topoteretes/cognee.svg?style=social&amp;label=Fork&amp;maxAge=2592000" alt="GitHub Forks"></a>
  <a href="https://github.com/topoteretes/cognee"><img src="https://img.shields.io/github/stars/topoteretes/cognee.svg?style=social&amp;label=Star&amp;maxAge=2592000" alt="GitHub Stars"></a>
  <a href="https://GitHub.com/topoteretes/cognee/commit/"><img src="https://badgen.net/github/commits/topoteretes/cognee" alt="GitHub Commits"></a>
  <a href="https://github.com/topoteretes/cognee/tags/"><img src="https://badgen.net/github/tag/topoteretes/cognee" alt="GitHub-Tag"></a>
  <a href="https://pepy.tech/project/cognee"><img src="https://static.pepy.tech/badge/cognee" alt="Downloads"></a>
  <a href="https://github.com/topoteretes/cognee/blob/main/LICENSE"><img src="https://img.shields.io/github/license/topoteretes/cognee?colorA=00C586&amp;colorB=000000" alt="Lizenz"></a>
  <a href="https://github.com/topoteretes/cognee/graphs/contributors"><img src="https://img.shields.io/github/contributors/topoteretes/cognee?colorA=00C586&amp;colorB=000000" alt="Mitwirkende"></a>
  <a href="https://github.com/sponsors/topoteretes"><img src="https://img.shields.io/badge/Sponsor-❤️-ff69b4.svg" alt="Sponsor"></a>
  </p>

<p>
  <a href="https://trendshift.io/repositories/13955" target="_blank" style="display:inline-block;">
    <img src="https://trendshift.io/api/badge/repositories/13955" alt="topoteretes%2Fcognee | Trendshift" width="250" height="55" />
  </a>
</p>

  <p>Cognee ist eine kostenlose Open-Source-KI-Speicherplattform, die KI-Agenten persistentes Langzeitgedächtnis über Sitzungen hinweg gibt. Verwandeln Sie Dokumente, Code und Gespräche in einen selbst gehosteten Wissensgraphen, den Ihre Agenten durchsuchen und wiederverwenden können.</p>

  <p><strong>Läuft lokal kostenlos – kein API-Schlüssel erforderlich.</strong><br />
  Wir setzen auf kostenlose kleine Modelle, die Ihre CPU nutzen.</p>

  <p align="center">
  🌐 Diese README ist auch verfügbar in:<br />
  <!-- Keep these links. Translations will automatically update with the README. -->
  <a href="https://www.readme-i18n.com/topoteretes/cognee?lang=de">Deutsch</a> |
  <a href="https://www.readme-i18n.com/topoteretes/cognee?lang=es">Español</a> |
  <a href="https://www.readme-i18n.com/topoteretes/cognee?lang=fr">Français</a> |
  <a href="https://www.readme-i18n.com/topoteretes/cognee?lang=ja">日本語</a> |
  <a href="README_ko.md">한국어</a> |
  <a href="https://www.readme-i18n.com/topoteretes/cognee?lang=pt">Português</a> |
  <a href="https://www.readme-i18n.com/topoteretes/cognee?lang=ru">Русский</a> |
  <a href="https://www.readme-i18n.com/topoteretes/cognee?lang=zh">中文</a>
  </p>

<p align="center">
  <img src="assets/cognee-demo.gif" alt="Cognee-Demo" width="80%" />
</p>
</div>

📄 Lesen Sie das Forschungspapier: [Optimizing the Interface Between Knowledge Graphs and LLMs for Complex Reasoning](https://arxiv.org/abs/2505.24478) – Markovic et al., 2025

## Wann Cognee eingesetzt wird

- **Ein Unternehmensgehirn aufbauen.** Bringen Sie Dokumente, Gespräche, Tickets, Code und Agentenarbeit in gemeinsames Gedächtnis. Helfen Sie Ihrem Team und Ihren Agenten, eine Entscheidung mit der Diskussion und Implementierung dahinter zu verbinden. [Company Brain erkunden](https://www.cognee.ai/company-brain).
- **Agenten gedächtnisübergreifend geben.** Behalten Sie Projektkontext, vergangene Entscheidungen, Fixes und gelernte Regeln. Destillieren Sie nützliche Sitzungserkenntnisse in dauerhaftes Wissen, das eine andere Sitzung abrufen kann. [Verbinden Sie Ihren Agenten](#connect-your-agent).
- **Agenten in Ihrer Domäne verankern.** Strukturieren Sie Gedächtnis um die Entitäten und Beziehungen, die Ihre Anwendung benötigt, mit benutzerdefinierten Datenmodellen und Ontologien. [Ontologien erkunden](https://docs.cognee.ai/guides/ontology-support).

## Wählen Sie Ihren Ausgangspunkt

| Ich möchte… | Hier starten |
| --- | --- |
| Gedächtnis ohne LLM aufbauen | [Lokaler Python-Schnellstart](#run-locally-without-an-llm) |
| Einen vorgefertigten Graphen ohne Modell-Downloads erkunden | [Eingebaute Demo](#explore-the-bundled-demo) |
| Antworten mit einem lokalen oder gehosteten LLM erzeugen | [Optionale LLM-Konfiguration](#optional-configure-the-llm) |
| Einem bestehenden Agenten Gedächtnis geben | [Plugins und MCP](#connect-your-agent) |
| Cognee auf meiner Infrastruktur ausführen | [Bereitstellungsoptionen](#deploy-cognee) |
| Einen verwalteten Dienst nutzen | [Cognee Cloud](https://docs.cognee.ai/cognee-cloud/overview) |

## Schnellstart

Erfordert **Python 3.10–3.14**.

**1. Installieren Sie Cognee** mit **pip**, **uv** oder Ihrem bevorzugten Python-Paketmanager. Das `gliner`-Extra bringt das lokale Extraktionsmodell mit, das verwendet wird, wenn kein LLM-Schlüssel konfiguriert ist:

```bash
uv pip install "cognee[gliner]"
```

### Lokal ohne LLM ausführen

**2. Gedächtnis aufbauen und abfragen.** Ohne konfigurierten LLM-Schlüssel extrahiert Cognee den Graphen mit dem lokalen GLiNER-Modell und bettet mit einem lokalen Einbettungsmodell ein; beide werden bei der ersten Nutzung heruntergeladen.

Speichern Sie dies als `quickstart.py` und führen Sie `python quickstart.py` aus, wenn Sie es altmodisch mögen, oder lassen Sie Ihr LLM es tun:

```python
import asyncio

import cognee


async def main():
    # Extract a knowledge graph and embed the text with local models.
    await cognee.remember(
        "Marie Curie was born in Warsaw and worked at the University of Paris.",
        dataset_name="local_quickstart",
    )

    # Retrieve the matching source text; no LLM generates an answer.
    results = await cognee.recall(
        "Where was Marie Curie born?",
        datasets=["local_quickstart"],
    )
    for result in results:
        print(result)


if __name__ == "__main__":
    asyncio.run(main())
```

Derselbe Workflow ist über die CLI verfügbar:

```bash
cognee-cli remember "Marie Curie was born in Warsaw." -d local_quickstart
cognee-cli recall "Where was Marie Curie born?" -d local_quickstart
```

Textaufnahme, Abruf und Sitzungsspeicherung funktionieren ohne LLM. LLM-abhängige Verbesserungsstufen werden automatisch übersprungen.

Generierte Antworten und Medienverarbeitung, die ein Vision- oder Transkriptionsmodell erfordern, benötigen eine zusätzliche LLM-Konfiguration.

Der gebündelte GLiNER-Extraktor ist eine Demo der kleinen Modellpipeline von Cognee. Für eine produktionsreife Version mit höherer Genauigkeit und größerer Label-Abdeckung [kontaktieren Sie uns](mailto:social@cognee.ai).

### Optional: LLM konfigurieren

**3. Fügen Sie ein LLM hinzu**, um generierte Antworten statt abgerufener Passagen zu erhalten:

```python
import os

os.environ["LLM_API_KEY"] = "YOUR_OPENAI_API_KEY"
```
Alternativ erstellen Sie eine `.env`-Datei mit unserer [Vorlage](https://github.com/topoteretes/cognee/blob/main/.env.template).

Sobald ein Schlüssel gesetzt ist, verwendet Cognee OpenAI für Sprachmodelle und Einbettungen; Verarbeitung und generierte Antworten rufen Anbieter auf. Siehe [Installation](https://docs.cognee.ai/getting-started/installation), [andere Anbieter](https://docs.cognee.ai/setup-configuration/llm-providers) oder [lokale Ollama-Modelle](https://docs.cognee.ai/guides/local-ollama) für andere Setups.



### Eingebaute Demo erkunden

Um einen vorgefertigten Graphen ohne Download von Extraktions- oder Einbettungsmodellen zu erkunden:

```bash
cognee-cli demo
```

Dieser Befehl funktioniert mit dem Basis-Paket `pip install cognee`. Er lädt gebündelte Beispieldaten und führt eine Schlüsselwortsuche ohne API-Schlüssel aus. Nutzen Sie den lokalen Schnellstart oben, um einen Graphen aus Ihrem eigenen Text aufzubauen.



## Wie Cognee funktioniert

Cognee baut verbundenes Gedächtnis aus verschiedenen Quellen auf. Text wird zu Entitäten, Beziehungen und durchsuchbaren Chunks; Code wird zu einem Graphen aus Symbolen und Abhängigkeiten. Die Sitzungsdestillation kuratiert akzeptierte Lektionen zu dauerhaftem Gedächtnis.

<p align="center">
  <img src="assets/remember.svg" alt="Text, Code und Sitzungsanleitungen folgen ihren Aufnahmepfaden in das persistente Cognee-Gedächtnis" width="100%">
</p>

Zur Abfragezeit wählt der Abruf relevante Graph-, Vektor- oder Code-Kontexte aus. Ihre Anwendung kann die abgerufenen Belege prüfen und verwenden, um eine Frage zu beantworten oder eine Agentenaufgabe fortzusetzen.

<p align="center">
  <img src="assets/recall.svg" alt="Recall ruft ein Dokumentfakt, ein Code-Symbol und eine gelernte Release-Regel für die nächste Aufgabe eines Agenten ab" width="100%">
</p>

| Operation | Was sie tut | Mehr erfahren |
| --- | --- | --- |
| `remember` | Speichern Sie Inhalte oder Code im permanenten Gedächtnis oder in einer Sitzung, wenn eine Sitzungs-ID angegeben wird. | [Gedächtnis speichern](https://docs.cognee.ai/core-concepts/main-operations/remember) |
| `recall` | Rufen Sie Kontext und Antworten ab, mit automatischer Routung oder einer gewählten Suchstrategie. | [Gedächtnis abfragen](https://docs.cognee.ai/core-concepts/main-operations/recall) |
| `improve` | Reichern Sie Gedächtnis an, wenden Sie Feedback an und überbrücken Sie Sitzungswissen in den Graphen. | [Gedächtnis verbessern](https://docs.cognee.ai/core-concepts/main-operations/improve) |
| `forget` | Entfernen Sie ein bestimmtes Element oder einen Datensatz. | [Gedächtnis löschen](https://docs.cognee.ai/core-concepts/main-operations/forget) |

Erkunden Sie die [Architektur](https://docs.cognee.ai/core-concepts/architecture) und den [Sitzungslebenszyklus](https://docs.cognee.ai/core-concepts/sessions-and-caching).

## Verbinden Sie Ihren Agenten

Installieren Sie das Claude-Code-Plugin:

```bash
claude plugin marketplace add topoteretes/cognee-integrations
claude plugin install cognee-memory@cognee
```

Oder installieren Sie das Codex-Plugin. Aktivieren Sie zuerst Hooks, entweder über die CLI:

```bash
codex features enable hooks
```

oder in `~/.codex/config.toml`:

```toml
[features]
hooks = true
```

Fügen Sie dann den Marketplace und das Plugin hinzu:

```bash
codex plugin marketplace add topoteretes/cognee-integrations --ref main
codex plugin add cognee@cognee
```

Folgen Sie der Setup-Anleitung für [Claude Code](https://github.com/topoteretes/cognee-integrations/tree/main/integrations/claude-code) oder [Codex](https://github.com/topoteretes/cognee-integrations/tree/main/integrations/codex), um lokales oder entferntes Gedächtnis zu konfigurieren.

| Schnittstelle | Hier starten |
| --- | --- |
| Claude-Code-Gedächtnisplugin | [Plugin installieren und konfigurieren](https://github.com/topoteretes/cognee-integrations/tree/main/integrations/claude-code) |
| Codex-Gedächtnisplugin | [Plugin installieren und konfigurieren](https://github.com/topoteretes/cognee-integrations/tree/main/integrations/codex) |
| OpenClaw-Gedächtnisplugin | [`@cognee/cognee-openclaw` installieren](https://www.npmjs.com/package/@cognee/cognee-openclaw) |
| Cursor, Cline und andere MCP-Clients | [Cognee-MCP-Anleitung](https://docs.cognee.ai/cognee-mcp/mcp-overview) und [Server-README](cognee-mcp/README.md) |
| Python-Anwendungen | [Python-API-Referenz](https://docs.cognee.ai/python-api) |
| TypeScript-Anwendungen | [TypeScript-SDK](https://docs.cognee.ai/typescript/getting-started) |
| Rust-Anwendungen | [Cognee-RS](https://github.com/topoteretes/cognee-rs) |
| Anwendungen mit HTTP | [REST-API-Referenz](https://docs.cognee.ai/api-reference/introduction) |

Durchsuchen Sie das [Integrations-Repository](https://github.com/topoteretes/cognee-integrations) nach Agenten-Frameworks, Plugins und Quellenkonnektoren. Jede Anleitung beschreibt ihr Setup und das Verhalten bei der Gedächtniserfassung.

Um eine lokale Installation in der UI zu prüfen:

```bash
cognee-cli -ui
```

Der UI-Launcher benötigt Node.js/npm; für seinen MCP-Dienst ist Docker erforderlich. Siehe [lokale UI-Einrichtung](https://docs.cognee.ai/cognee-cli/overview).

## Beispiele erkunden

- Bauen Sie ein kleines Company Brain aus Text, Code und Sitzungslektionen: [examples/cookbooks/company_brain/docs_code_conversations/company_brain_demo.py](examples/cookbooks/company_brain/docs_code_conversations/company_brain_demo.py).
- Bauen Sie ein Company Brain aus Ihrer Datenbank, Ticket-Export und Dokumenten (oder einer Beispiel-Firma), durchsuchen Sie es in der UI und fragen Sie es über Claude Code oder Codex ab: [examples/cookbooks/company_brain/company_qa/](examples/cookbooks/company_brain/company_qa/).
- Importieren Sie Gedächtnis aus Mem0, Letta, Zep oder Graphiti über das COGX-Austauschformat: [Gedächtnissysteme migrieren](https://docs.cognee.ai/examples/migrate-memory-systems).
- Führen Sie es mit [lokalen Ollama-Modellen](https://docs.cognee.ai/guides/local-ollama) aus, einschließlich eines lokalen Einbettungsmodells.
- [Visualisieren Sie Ihren Wissensgraphen](https://docs.cognee.ai/guides/graph-visualization) und prüfen Sie seine Verbindungen.
- Durchsuchen Sie ausführbare Beispiele: [examples/README.md](examples/README.md) für Aufnahme, Sitzungen, Feedback und benutzerdefinierte Pipelines.
- Führen Sie die vorgefertigte API mit Docker Compose aus: [docs/minimal-docker-compose.md](docs/minimal-docker-compose.md) oder nutzen Sie die [Bereitstellungsvorlagen](distributed/deploy/README.md).
- [Community-Adapter und Add-ons erkunden](https://github.com/topoteretes/cognee-community).

<a id="run-with-docker"></a>

## Cognee bereitstellen

Für eine lokale API-Demo mit einem vorgefertigten Image folgen Sie der [minimalen Docker-Compose-Anleitung](docs/minimal-docker-compose.md). Sie enthält eine persistente Volumenkonfiguration und erklärt die Einzelbenutzer-Demo-Einstellungen. Oder führen Sie das Image direkt aus:

```bash
docker run --rm -it -p 8000:8000 \
  -e LLM_API_KEY="sk-..." \
  -e ENABLE_BACKEND_ACCESS_CONTROL=false \
  -v cognee_storage:/cognee-storage \
  cognee/cognee:main
```

`ENABLE_BACKEND_ACCESS_CONTROL=false` ist die Einzelbenutzer-/Lokal-Haltung – andernfalls standardmäßig im API-Modus Multi-Tenant, und jeder `/api/v1`-Aufruf erfordert einen authentifizierten Benutzer. Um die Authentifizierung beizubehalten, setzen Sie `DEFAULT_USER_PASSWORD`, damit sich das Standardkonto anmelden kann (siehe [Compose-Anleitung](docs/minimal-docker-compose.md)). Beachten Sie, dass `--rm` containerlokale Daten beim Beenden verwirft; das benannte Volume `-v cognee_storage:/cognee-storage` behält Ihr Gedächtnis über mehrere Läufe.

Um API, UI und MCP-Server aus einem Quell-Checkout auszuführen, klonen Sie dieses Repository, wechseln Sie in sein Verzeichnis, kopieren Sie [`.env.template`](.env.template) nach `.env` und konfigurieren Sie Ihre Anbieter. Führen Sie dann aus:

```bash
docker compose --profile ui --profile mcp up
```

Die Standardports sind API **8000**, UI **3000** und MCP **8001**. Für eine Bereitstellung über die lokale Demo hinaus konfigurieren Sie Authentifizierung, persistenten Speicher und kompatible Backends mit der [Berechtigungsanleitung](https://docs.cognee.ai/setup-configuration/permissions) und den [Bereitstellungsvorlagen](distributed/deploy/README.md). [Cognee Cloud](https://docs.cognee.ai/cognee-cloud/overview) bietet die verwaltete Option.

Das `cognee/cognee`-Image enthält die GLiNER-Laufzeit eingebaut, sodass Textaufnahme und Abruf in Docker ohne LLM-Schlüssel funktionieren; die lokalen Extraktions- und Einbettungsmodelle werden bei der ersten Nutzung heruntergeladen. Setzen Sie `LLM_API_KEY` (wie oben), wenn Sie generierte Antworten wünschen.

## Die gesamte Gedächtnisschicht auf Postgres ausführen

Graphgedächtnis bedeutet traditionell den Betrieb eines Stacks – eine Graphendatenbank für Beziehungen, eine Vektordatenbank für Einbettungen, Redis für Sitzungen und eine relationale Datenbank für Metadaten – alles bereitgestellt, abgesichert und bezahlt, bevor ein Agent etwas erinnert. Seit cognee 1.0 können Sie die gesamte Gedächtnisschicht auf einer einzigen Postgres-Instanz ausführen.

> **⚠️ Warnung:** Die Verwendung von Postgres als Graphspeicher wird derzeit als Demo-Funktion veröffentlicht. Die produktionsreife Version ist als lizenziertes Produkt verfügbar. Nutzen Sie die Demo, um relationale Metadaten, PGVector und Graphzustand gemeinsam in einem Postgres-Dienst zu halten.

<a id="benchmarks"></a>

## Benchmarks und Forschung

Die [BEAM-Bewertung](cognee/eval_framework/beam/REPORT.md) misst Gesprächsgedächtnis mit synthetischen Langkontext-Gesprächen und einem LLM-Juror. Die gemeldeten Läufe verwenden Cognees Gedächtniskomponenten mit benchmark-spezifischer Datenformatierung, Prompts und Abrufkonfiguration.

| BEAM-Kontext | Gemeldete Punktzahl (0–1) | Umfang |
| --- | --- | --- |
| 100K Tokens | **0.79** | Feste hybride Abfrage; vier Bewertungsrunden über 20 Fragen aus einem zurückgehaltenen Gespräch. |
| 10M Tokens | **0.67** | Exploratives Ergebnis; die Fragen-Typ-Routung wurde auf demselben Fragensatz ausgewählt und bewertet, gemittelt über fünf Runden. |

Die beiden Einstellungen verwenden unterschiedliche Gespräche, Aufnahmemodelle und Abrufauswahlverfahren. Lesen Sie [Methodik, Modelle, Einschränkungen und Reproduktionsanweisungen](cognee/eval_framework/beam/REPORT.md), bevor Sie diese Scores mit anderen Systemen vergleichen. Der Bericht dokumentiert auch die verbleibende Reproduktionslücke für die verteilte 10M-Aufnahme.

Für die Forschung hinter Cognees Graph/LLM-Schnittstelle siehe [Optimizing the Interface Between Knowledge Graphs and LLMs for Complex Reasoning](https://arxiv.org/abs/2505.24478) (Markovic et al., 2025).

## Neueste Nachrichten

[![Watch Demo](https://img.youtube.com/vi/8hmqS2Y5RVQ/maxresdefault.jpg)](https://www.youtube.com/watch?v=8hmqS2Y5RVQ&t=13s)

- **[v1.6.1 – Google-Synchronisierung und Visualisierung](https://github.com/topoteretes/cognee/releases/tag/v1.6.1)** (24. September 2026): Google-Drive- und Gmail-OAuth-Konnektoren im SDK gebündelt, `/visualize/json` wird für große Graphen chunkweise gestreamt, und der GLiNER-Installer wurde aus der Event-Loop verschoben; CPU-torch wird bei der ersten Nutzung installiert.
- Das Dokument-`external_metadata` wird in jeden Chunk gestempelt und in der hybriden Abfrage angezeigt. **Breaking:** `dlt` ist jetzt eine Kernabhängigkeit – stellen Sie sicher, dass es installiert ist, wenn Sie Abhängigkeiten manuell verwalten.
- **[v1.6.0 – Schlüssellose Workflows und Pipeline-Zuverlässigkeit](https://github.com/topoteretes/cognee/releases/tag/v1.6.0)** (18. September 2026): Textgedächtnis mit lokalen Modellen und ohne Cloud-LLM-Schlüssel aufbauen und durchsuchen; LLM-abhängige Verbesserungsstufen werden übersprungen, wenn kein LLM konfiguriert ist, und die Pipeline-Wiederherstellung bewahrt abgeschlossene Dokumente nach Abstürzen.


## Community & Support

### Mitwirken
Wir begrüßen Beiträge aus der Community! Ihr Input hilft, Cognee für alle besser zu machen. Siehe [`CONTRIBUTING.md`](CONTRIBUTING.md) für den Einstieg.

### Verhaltenskodex

Wir setzen uns für eine inklusive und respektvolle Community ein. Lesen Sie unseren [Verhaltenskodex](https://github.com/topoteretes/cognee/blob/main/CODE_OF_CONDUCT.md) für Richtlinien.

## Forschung & Zitierung

Wir haben kürzlich ein Forschungspapier zur Optimierung von Wissensgraphen für die LLM-Reasoning veröffentlicht:

```bibtex
@misc{markovic2025optimizinginterfaceknowledgegraphs,
      title={Optimizing the Interface Between Knowledge Graphs and LLMs for Complex Reasoning},
      author={Vasilije Markovic and Lazar Obradovic and Laszlo Hajdu and Jovan Pavlovic},
      year={2025},
      eprint={2505.24478},
      archivePrefix={arXiv},
      primaryClass={cs.AI},
      url={https://arxiv.org/abs/2505.24478},
}
```
