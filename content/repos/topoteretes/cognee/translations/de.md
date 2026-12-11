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

  <p><strong>Mit einem LLM-API-Schlüssel erhalten Sie den vollen Funktionsumfang.</strong><br />
  Kein Schlüssel? Cognee läuft auch kostenlos auf Ihrer CPU mit kleinen lokalen Modellen.</p>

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
  <img src="assets/cognee-memory-demo.gif" alt="Eine Claude-Code-Sitzung, in der das Cognee-Plugin eine widersprüchliche Änderung eines Kollegen und eine Queue-Regel aus der Ontologie aufdeckt, woraufhin der Ontologie-Editor die vom Plugin vorgeschlagene Änderung anwendet" width="100%" />
</p>
</div>

**Die Forschung hinter Cognee**

- [Graph-free Retrieval with Graph-Modified Embeddings](https://arxiv.org/abs/2610.18410), Santi et al., 2026
- [Optimizing the Interface Between Knowledge Graphs and LLMs for Complex Reasoning](https://arxiv.org/abs/2505.24478), Markovic et al., 2025

## Wann Cognee eingesetzt wird

- **Ein Unternehmensgehirn aufbauen.** Bringen Sie Dokumente, Gespräche, Tickets, Code und Agentenarbeit in gemeinsames Gedächtnis. Helfen Sie Ihrem Team und Ihren Agenten, eine Entscheidung mit der Diskussion und Implementierung dahinter zu verbinden. [Company Brain erkunden](https://www.cognee.ai/company-brain).
- **Agenten gedächtnisübergreifend geben.** Behalten Sie Projektkontext, vergangene Entscheidungen, Fixes und gelernte Regeln. Destillieren Sie nützliche Sitzungserkenntnisse in dauerhaftes Wissen, das eine andere Sitzung abrufen kann. [Verbinden Sie Ihren Agenten](#connect-your-agent).
- **Agenten in Ihrer Domäne verankern.** Strukturieren Sie Gedächtnis um die Entitäten und Beziehungen, die Ihre Anwendung benötigt, mit benutzerdefinierten Datenmodellen und Ontologien. [Ontologien erkunden](https://docs.cognee.ai/guides/ontology-support).

## Schnellstart

Probieren Sie Cognee mit wenigen Codezeilen aus. Erfordert **Python 3.10–3.14**.

### Schritt 1: Cognee installieren

Verwenden Sie **pip**, **uv** oder Ihren bevorzugten Python-Paketmanager:

```bash
uv pip install cognee
```

### Schritt 2: LLM-API-Schlüssel hinzufügen

Legen Sie im Arbeitsverzeichnis eine `.env`-Datei an und tragen Sie Ihren Schlüssel ein. Standard ist OpenAI:

```bash
LLM_API_KEY="your_openai_api_key"
```

Cognee liest `.env` beim Import – aus dem Arbeitsverzeichnis oder einem übergeordneten Ordner. Alternativ exportieren Sie `LLM_API_KEY` in Ihrer Shell.

Jeder Anbieter funktioniert: Anthropic, Gemini, Azure OpenAI, AWS Bedrock, Ollama, OpenRouter und andere OpenAI-kompatible Endpunkte. Siehe [LLM-Anbieter](https://docs.cognee.ai/setup-configuration/llm-providers) und die vollständige [`.env.template`](https://github.com/topoteretes/cognee/blob/main/.env.template).

### Schritt 3: Pipeline ausführen

Die API von Cognee bietet vier Operationen – `remember`, `recall`, `forget` und `improve`:

```python
import asyncio

import cognee


async def main():
    # Store permanently in the knowledge graph (runs add + cognify + improve)
    await cognee.remember("Cognee turns documents into AI memory.")

    # Store in session memory (fast cache, syncs to graph in background)
    await cognee.remember("User prefers detailed explanations.", session_id="chat_1")

    # Query with auto-routing (picks best search strategy automatically)
    results = await cognee.recall("What does Cognee do?")
    for result in results:
        print(result)

    # Query session memory first, fall through to graph if needed
    results = await cognee.recall("What does the user prefer?", session_id="chat_1")
    for result in results:
        print(result)

    # Delete when done
    await cognee.forget(dataset="main_dataset")


if __name__ == "__main__":
    asyncio.run(main())
```

Derselbe Workflow ist auch über die CLI verfügbar:

```bash
cognee-cli remember "Cognee turns documents into AI memory."
cognee-cli recall "What does Cognee do?"
cognee-cli forget --all
```

Um die lokale UI zu öffnen, führen Sie `cognee-cli -ui` aus. Der UI-Launcher benötigt Node.js/npm; für seinen MCP-Dienst wird Docker benötigt. Siehe [lokale UI-Einrichtung](https://docs.cognee.ai/cognee-cli/overview).

### Kostenlose Alternative: ohne API-Schlüssel laufen

Kein LLM-Schlüssel? Cognee baut und durchsucht Speicher trotzdem – mit kleinen Modellen auf Ihrer CPU. Installieren Sie das `gliner`-Extra:

```bash
uv pip install "cognee[gliner]"
```

Überspringen Sie dann Schritt 2 und führen Sie den Code aus Schritt 3 unverändert aus. Ohne gesetzten `LLM_API_KEY` extrahieren dieselben `remember`- und `recall`-Aufrufe den Graphen mit dem lokalen GLiNER-Modell und betten mit einem lokalen Embedding-Modell ein; beide werden beim ersten Einsatz heruntergeladen. Der einzige sichtbare Unterschied: `recall` liefert die passenden Textstellen statt einer generierten Antwort.

Ohne Schlüssel erhalten Sie: Textaufnahme, Graph-Extraktion, Abruf der passenden Textstellen und Sitzungsspeicher; LLM-abhängige Verbesserungsstufen werden automatisch übersprungen. Mit Schlüssel: generierte Antworten und Medien, die ein Vision- oder Transkriptionsmodell brauchen. Fügen Sie jederzeit `LLM_API_KEY` hinzu, um die vollständige Pipeline zu nutzen.

Der mitgelieferte GLiNER-Extraktor ist eine Demo der Kleinmodell-Pipeline von Cognee. Für eine produktionsreife Version mit höherer Genauigkeit und breiterer Label-Abdeckung [kontaktieren Sie uns](mailto:social@cognee.ai).

### Mitgelieferte Demo erkunden

Um einen vorgefertigten Graphen zu sehen, ohne ein Modell herunterzuladen oder einen Schlüssel zu setzen:

```bash
cognee-cli demo
```

Dies funktioniert mit dem Basis-Paket `pip install cognee`. Es lädt mitgelieferte Beispieldaten und führt eine Stichwortsuche aus. Nutzen Sie den obigen Schnellstart, um einen Graphen aus Ihrem eigenen Text zu bauen.

## Wie Cognee funktioniert

<p align="center">
  <img src="assets/how-cognee-works.gif" alt="Datenquellen werden in den permanenten Speicher aufgenommen, Agenten rufen daraus ab, und das Gedächtnis jeder Sitzung wird am Sitzungsende zurück in den permanenten Speicher destilliert" width="100%">
</p>

Ihr Agent legt in Cognee ab, was er lernt; Cognee verarbeitet es, destilliert es und gibt zurück, was der Agent als Nächstes braucht.

1. **Speichern.** `remember` nimmt Dokumente, Gespräche, Code und Datenbankeinträge auf sowie alles, was ein Agent während der Arbeit aufschnappt. Mit einer `session_id` geht der Schreibvorgang zuerst in den schnellen Sitzungsspeicher.
2. **Verarbeiten.** Die Aufnahme macht aus Text Entitäten, Beziehungen und durchsuchbare Blöcke und aus Code einen Graphen aus Symbolen und Abhängigkeiten – in einem permanenten Speicher pro Datensatz.
3. **Destillieren.** Am Ende einer Sitzung liest `improve`, was darin passiert ist – Fragen, Antworten und Korrekturen – und schreibt die Lehren in den permanenten Speicher, sodass die nächste Sitzung dort beginnt, wo die letzte gelernt hat.
4. **Verstehen.** `recall` wählt eine Abrufstrategie für die Frage, zieht den passenden Graph-, Vektor- oder Codekontext und gibt ihn oder eine generierte Antwort an den Agenten zurück.

Die Plugins für Claude Code und Codex führen diese Schleife für Sie aus: Jeder Zug geht in den Sitzungsspeicher, daraus werden Lehren destilliert, und sie kommen zu Beginn der nächsten Sitzung und bei passenden Prompts zurück.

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

Das Image `cognee/cognee` bringt die GLiNER-Laufzeit mit, daher funktioniert auch die [kostenlose lokale Alternative](#free-alternative-run-without-an-api-key) in Docker: Lassen Sie `LLM_API_KEY` ungesetzt, dann werden die lokalen Extraktions- und Embedding-Modelle beim ersten Einsatz heruntergeladen.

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

Zur Forschung hinter dem Abruf von Cognee siehe [Graph-free Retrieval with Graph-Modified Embeddings](https://arxiv.org/abs/2610.18410) (Santi et al., 2026), das die Graphstruktur offline in die Embeddings einbettet, sodass die Vektorsuche Belege über Zwischenentitäten hinweg findet, ohne zur Abfragezeit den Graphen zu berühren, sowie [Optimizing the Interface Between Knowledge Graphs and LLMs for Complex Reasoning](https://arxiv.org/abs/2505.24478) (Markovic et al., 2025) zur Graph/LLM-Schnittstelle.

## Neueste Nachrichten

[![Watch Demo](https://img.youtube.com/vi/8hmqS2Y5RVQ/maxresdefault.jpg)](https://www.youtube.com/watch?v=8hmqS2Y5RVQ&t=13s)

- **[v1.6.12 — Speicher-Backends & Integrationszuverlässigkeit](https://github.com/topoteretes/cognee/releases/tag/v1.6.12)** (4. Dezember 2026): Azure-Blob-Storage-Backend, sicherere Postgres-Graphmigrationen, zuverlässigere Slack- und Asana-Konnektoren. **Breaking:** Datenbanken auf einem Objektspeicher sind auf LanceDB und Server-Datenbanken beschränkt.
- **[v1.6.11 — Verbesserungen bei Abruf & Konnektoren](https://github.com/topoteretes/cognee/releases/tag/v1.6.11)** (26. November 2026): Granola-Konnektor, BROAD-Abruf außerhalb der Event-Loop, lokale Embeddings standardmäßig `pplx-embed-v1-0.6b`, robustere Textkodierung, Pipeline-Sharding über Worker-Prozesse.
- **[v1.6.10 — Zuverlässigkeit & Observability](https://github.com/topoteretes/cognee/releases/tag/v1.6.10)** (18. November 2026): begrenzte Postgres-Verbindungspools pro Datensatz, Erfassung verschachtelter LLM-Aufrufe mit Aufrufer-Metadaten, strengere Chunk-Validierung.
- **[v1.6.0 — Keyless-Workflows](https://github.com/topoteretes/cognee/releases/tag/v1.6.0)** (18. September 2026): Textgedächtnis mit lokalen Modellen aufbauen und durchsuchen, ohne Cloud-LLM-Schlüssel; LLM-abhängige Verbesserungsstufen werden ohne LLM automatisch übersprungen.

## Community & Support

### Mitwirken
Wir begrüßen Beiträge aus der Community! Ihr Input hilft, Cognee für alle besser zu machen. Siehe [`CONTRIBUTING.md`](CONTRIBUTING.md) für den Einstieg.

### Verhaltenskodex

Wir setzen uns für eine inklusive und respektvolle Community ein. Lesen Sie unseren [Verhaltenskodex](https://github.com/topoteretes/cognee/blob/main/CODE_OF_CONDUCT.md) für Richtlinien.

## Forschung & Zitierung

Zwei Papers beschreiben die Forschung hinter Cognee. Das erste bettet die Graphstruktur in Embeddings ein, sodass eine reine Vektorsuche Belege über Zwischenentitäten hinweg findet:

```bibtex
@misc{santi2026graphfreeretrieval,
      title={Graph-free Retrieval with Graph-Modified Embeddings},
      author={Federica Santi and Vasilije Markovic and Daniel Scott and Lazar Obradovic},
      year={2026},
      eprint={2610.18410},
      archivePrefix={arXiv},
      primaryClass={cs.IR},
      url={https://arxiv.org/abs/2610.18410},
}
```

Das zweite befasst sich mit der Optimierung von Knowledge Graphs für LLM-Reasoning:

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
