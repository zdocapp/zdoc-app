<!-- Keep these links. Translations will automatically update with the README. -->
[中文](https://zdoc.app/zh/lzQ78/ai-search-skill) |
[Deutsch](https://zdoc.app/de/lzQ78/ai-search-skill) |
[English](https://zdoc.app/en/lzQ78/ai-search-skill) |
[Español](https://zdoc.app/es/lzQ78/ai-search-skill) |
[français](https://zdoc.app/fr/lzQ78/ai-search-skill) |
[日本語](https://zdoc.app/ja/lzQ78/ai-search-skill) |
[한국어](https://zdoc.app/ko/lzQ78/ai-search-skill) |
[Português](https://zdoc.app/pt/lzQ78/ai-search-skill) |
[Русский](https://zdoc.app/ru/lzQ78/ai-search-skill)

# AI Search Skill

AI Search Skill ist eine lokale Multi-Provider-Suchorchestrierungs-CLI für KI-Agenten.

Es versucht nicht, eine weitere Chatbot-Antwortmaschine zu sein. Seine Aufgabe ist es, Belege zu sammeln: mehrere Anbieter durchsuchen, nach Möglichkeit Originalseiten abrufen, URLs deduplizieren, Quellen bewerten, einfache Konflikte kennzeichnen und ein stabiles JSON-Paket zurückgeben, mit dem ein Agent eine quellenbasierte Antwort verfassen kann.

Das Projekt ist eigenständig. Das Repository-Stammverzeichnis enthält `SKILL.md`, sodass das Repository nach der Einrichtung selbst das Skill-Verzeichnis bildet.

Die Installation des Skill-Verzeichnisses ist von der Installation des Python-Pakets getrennt. Das Skill-Verzeichnis enthält den Quellcodebaum, aber Python importiert Codex-Skill-Verzeichnisse nicht automatisch. Agentenbefehle sollten vom Skill-Stammverzeichnis aus mit `python aisearch.py ...` ausgeführt werden; `python -m aisearch ...` ist für Umgebungen gedacht, in denen das Paket mit `python -m pip install -e .` installiert wurde.

## Warum dieses Projekt existiert

KI-Agenten benötigen häufig aktuelle externe Informationen, aber reine Websuche reicht nicht aus. Such-Snippets können veraltet, doppelt, anbietergefärbt oder modellgeneriert sein. Dieses Projekt trennt Abruf und Synthese.

Die Grundidee ist einfach:

1. Anfrage planen.
2. Über die besten verfügbaren Anbieter suchen.
3. Nach Möglichkeit Originalquellen abrufen.
4. Belege nach Relevanz, Aktualität, Autorität und Anbietersignal bewerten.
5. JSON zurückgeben, keinen Fließtext.

Der Agent bleibt für die endgültige Antwort verantwortlich. `aisearch` stellt die Belegschicht darunter bereit.

## Was es leistet

- Multi-Provider-Suche über Tavily, Brave, Exa, Jina und Perplexity.
- Abruf von Originalseiten über Firecrawl, Jina, Tavily, Exa und optional MinerU.
- Erkennung der Suchintention für Fakten-, Status-, Vergleichs-, Tutorial-, Explorations-, Nachrichten-, Ressourcen-, Technik-, Wissenschafts- und URL-Eingaben.
- Profilbasierte Suchbudgets: `quick`, `balanced` und `deep`.
- URL-Kanonisierung und -Deduplizierung.
- Quellenbewertung mit Keyword-, Aktualitäts-, Autoritäts-, Domain-Boost-, Anbietersignal- und Abrufbonus.
- Konflikterkennung bei einfachen Jahresabweichungen zwischen Quellen.
- Extraktion von GitHub-Issue-/PR-Thread-Referenzen.
- Stabile JSON-Ausgabe für nachgelagerte Agenten.

Perplexity wird als `ai_synthesis` behandelt. Es kann Hinweise liefern, reicht aber allein nicht für Aussagen mit hoher Konfidenz aus.

## Anbieter

| Anbieter | Suche | Abruf | Hinweise |
|---|---:|---:|---|
| Tavily | Ja | Ja | Allgemeine Websuche und aktualitätssensible Anfragen. |
| Brave | Ja | Nein | Breite Websuche. |
| Exa | Ja | Ja | Technische, semantische, akademische und Ressourcen-Suche. |
| Firecrawl | Nein | Ja | Fallback für Seiten-Scraping. |
| Jina | Ja | Ja | Suche erfordert `JINA_API_KEY`; Abruf funktioniert auch ohne Schlüssel. |
| Perplexity | Ja | Nein | Nur KI-Synthese; wird als Hinweis behandelt. |
| MinerU | Nein | Ja | Optionaler Fallback für schwer zugängliche Seiten. |

Fehlende Anbieter-Schlüssel sind zulässig. Anbieter ohne Zugangsdaten werden übersprungen, sofern sie keinen unauthentifizierten Zugriff unterstützen.

## Projektstruktur

```text
ai-search-skill/
├── SKILL.md                # Root skill entry for agent use
├── docs/
│   ├── ARCHITECTURE.md
│   └── INSTALL_SKILL.md
├── src/aisearch/
│   ├── cli.py              # Typer CLI entrypoint
│   ├── config.py           # Environment and provider configuration
│   ├── models.py           # Pydantic output contracts
│   ├── planner.py          # Intent detection, query expansion, budgets
│   ├── router.py           # Provider selection by intent
│   ├── orchestrator.py     # End-to-end research/search/fetch flow
│   ├── reader.py           # Page fetching and fallback order
│   ├── verifier.py         # Deduplication, confidence, conflict checks
│   ├── scoring.py          # Keyword/freshness/authority scoring
│   ├── thread_reader.py    # GitHub/thread reference extraction
│   └── providers/          # Provider adapters
├── examples/
│   └── research-output.example.json
├── tests/
└── pyproject.toml
```

Siehe [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) für das Design auf Modulebene.

## Installation

Python 3.11 oder neuer ist erforderlich.

Für die Skill-Nutzung:

```powershell
git clone git@github.com:lzQ78/ai-search-skill.git
cd ai-search-skill
Copy-Item .env.example .env
python aisearch.py doctor
python aisearch.py research --query "latest Python release" --format json
```

Für Entwicklung und Tests:

```powershell
git clone git@github.com:lzQ78/ai-search-skill.git
cd ai-search-skill
python -m pip install -e .[dev]
Copy-Item .env.example .env
```

Unter macOS oder Linux:

```bash
git clone git@github.com:lzQ78/ai-search-skill.git
cd ai-search-skill
cp .env.example .env
python aisearch.py doctor
```

`-e` steht für Editable Install. Es verknüpft den lokalen Quellcodebaum mit der Python-Umgebung, sodass Codeänderungen sofort wirksam werden. `[dev]` fügt nur Entwicklungsabhängigkeiten wie `pytest` hinzu.

Führen Sie bei der Verwendung als Agent-Skill den Befehl über den Shim aus dem Repository-Stammverzeichnis aus:

```bash
python aisearch.py doctor
python aisearch.py research --query "latest Python release" --format json
```

Die Python-Abhängigkeiten aus `pyproject.toml` müssen dennoch in Ihrer Umgebung installiert sein.

Füllen Sie nur die Schlüssel aus, die Sie verwenden möchten. Die Vorlage gruppiert Variablen nach Zweck und markiert alle Anbieter-Schlüssel als optional:

```env
# Search providers
TAVILY_API_KEY=
BRAVE_API_KEY=
EXA_API_KEY=
JINA_API_KEY=
PERPLEXITY_API_KEY=

# Content fetch and extraction
FIRECRAWL_API_KEY=
MINERU_API_TOKEN=

# Optional GitHub thread enrichment
GITHUB_TOKEN=

# Runtime controls
AISEARCH_REQUEST_TIMEOUT=30
AISEARCH_FETCH_CONCURRENCY=4
AISEARCH_MAX_THREAD_FETCHES=3

# Optional outbound proxy
# Use this when the agent process needs explicit public internet access through
# a local proxy, and the proxy is not enabled globally for child processes.
# HTTP_PROXY=http://127.0.0.1:7890
# HTTPS_PROXY=http://127.0.0.1:7890
# ALL_PROXY=http://127.0.0.1:7890
NO_PROXY=127.0.0.1,localhost
```

Lokalen Anbieterstatus prüfen:

```bash
python aisearch.py doctor
```

## Verwendung als Skill

Dieses Repository enthält im Stammverzeichnis eine `SKILL.md`. Nach dem Klonen des Repositorys und der Installation der Python-Abhängigkeiten kann ein Agent das Repository selbst als Skill-Verzeichnis nutzen. Der Agent sollte Befehle aus diesem Skill-Stammverzeichnis ausführen, damit `aisearch.py` den lokalen Quellcodebaum und `.env` laden kann.

Minimaler Arbeitsablauf:

```bash
git clone git@github.com:lzQ78/ai-search-skill.git
cd ai-search-skill
cp .env.example .env
python aisearch.py doctor
```

Stellen Sie dieses Repository anschließend dem Skill-System Ihres Agenten zur Verfügung.

Installieren Sie das gesamte Repository-Verzeichnis, nicht nur `SKILL.md`. Der Skill ruft die lokale CLI auf und benötigt den Quellcodebaum sowie `.env` daneben.

Siehe [docs/INSTALL_SKILL.md](docs/INSTALL_SKILL.md) für Installationspfade in Cursor, Claude Code und Codex.

## CLI-Verwendung

Vollständige Recherche ausführen:

```bash
python aisearch.py research --query "latest Python release" --format json
```

Vergleichsanfrage mit explizitem Scoring-Boost ausführen:

```bash
python aisearch.py research \
  --query "Bun vs Deno" \
  --intent comparison \
  --domain-boost github.com,deno.com,bun.sh \
  --format json
```

Ein GitHub-Issue recherchieren und Thread-Referenzen extrahieren:

```bash
python aisearch.py research \
  --query "https://github.com/owner/repo/issues/123" \
  --thread-depth 1 \
  --format json
```

Nur suchen, ohne Abruf und Verifizierung:

```bash
python aisearch.py search \
  --query "AI search agents" \
  --providers tavily,brave,exa \
  --format json
```

Eine URL abrufen:

```bash
python aisearch.py fetch --url "https://example.com" --format json
```

## Recherche-Optionen

Profile steuern Kosten und Tiefe:

| Profil | Verhalten |
|---|---|
| `quick` | Weniger Anbieter, Top-2-Abrufe. |
| `balanced` | Standard, maximal 4 Suchanbieter, Top-5-Abrufe. |
| `deep` | Breitere Anbieternutzung, Top-10-Abrufe. |

Nützliche Optionen:

| Option | Bedeutung |
|---|---|
| `--intent auto|factual|status|comparison|tutorial|exploratory|news|resource|technical|academic` | Automatische Intentionserkennung überschreiben. |
| `--domain-boost github.com,docs.example.com` | Autoritätsbewertung für ausgewählte Domains erhöhen. |
| `--thread-depth 0|1|2|3` | Thread-Referenzen verfolgen. |
| `--max-thread-fetches 3` | Anzahl der Thread-Abrufe begrenzen. |
| `--content-fallback auto|off|mineru` | Fallback-Extraktion steuern. |

Die Intention beeinflusst Anfrageerweiterung, Anbieter-Routing, Aktualitätsbehandlung und Quellenbewertung.

## Ausgabevertrag

`research` gibt JSON mit folgender Top-Level-Struktur zurück:

```json
{
  "schema_version": "1.1",
  "query": "...",
  "profile": "balanced",
  "intent": "status",
  "plan": {},
  "confidence": "high",
  "claims": [],
  "sources": [],
  "conflicts": [],
  "thread_refs": [],
  "content_artifacts": [],
  "provider_runs": []
}
```

Wichtige Felder:

| Feld | Bedeutung |
|---|---|
| `plan` | Erkannte Intention, generierte Anfragewinkel, Aktualität und Budgets. |
| `sources` | Deduplizierte Belegkandidaten. Abgerufene Quellen gegenüber Snippets bevorzugen. |
| `claims` | Minimale Belegzusammenfassung für den Agenten. Kein endgültiger Fließtext. |
| `conflicts` | Einfach erkannte Quellenkonflikte. |
| `thread_refs` | Referenzen aus GitHub-Issues, PRs oder Thread-ähnlichen Seiten. Bis zum Abruf als Hinweise behandeln. |
| `content_artifacts` | Nachverfolgbare Ausgaben von Fallback-Extraktoren wie MinerU. |
| `provider_runs` | Status, Laufzeit und Fehler pro Anbieter. |

## Antwortdiagnose

Wenn ein Agent diesen Skill nutzt, sollte die endgültige Antwort mit einem chinesischen Diagnoseblock beginnen, der aus `provider_runs` erstellt wird, zum Beispiel:

```text
AI Search Skill 使用情况：
- 状态：已使用
- 成功搜索：tavily, exa
- 成功抓取：firecrawl, tavily
- 跳过：brave 缺少 BRAVE_API_KEY；perplexity 缺少 PERPLEXITY_API_KEY
- 报错：jina search ConnectTimeout；firecrawl fetch 403
- 未使用：mineru
```

Wenn kein Anbieter verwertbare Belege geliefert hat, sollte der Agent dies vor der Antwort ausdrücklich angeben:

```text
AI Search Skill 使用情况：
- 状态：已使用，但未获得可用证据
- 成功搜索：无
- 成功抓取：无
- 跳过：brave 缺少 BRAVE_API_KEY
- 报错：jina search ConnectTimeout
- 未使用：无
```

Dies ist beabsichtigt. Es macht fehlende Schlüssel, abgelaufene Schlüssel, Anbieterfehler und leere Suchen für den Benutzer sichtbar.

## Designprinzipien

- Belege zuerst. Die CLI gibt strukturierte Daten zurück, statt die endgültige Antwort zu schreiben.
- Anbieterfehler sind isoliert. Ein ausgefallener Anbieter darf nicht den gesamten Lauf zum Scheitern bringen.
- KI-Synthese ist kein Beweis. Modellgenerierte Suchausgaben werden als Hinweis behandelt.
- Seitenabruf zählt. Snippets sind nützlich, aber abgerufene Seiten haben mehr Gewicht.
- Verträge bleiben stabil. Neue Felder sollten nach Möglichkeit additiv sein.
- Die `SKILL.md` im Stammverzeichnis ist der einzige offizielle Skill-Einstiegspunkt.

## Tests

```bash
python -m pytest
```

Die Testsuite deckt Planer-Routing, Anbieter-Payloads, Reader-Fallback, Verifizierung, CLI-Verhalten, Scoring und die Extraktion von Thread-Referenzen ab.

Live-Anbietertests sind standardmäßig nicht aktiviert. Verwenden Sie sie nur beim Hinzufügen echter API-Prüfungen:

```bash
RUN_LIVE_SEARCH_TESTS=1 python -m pytest
```

PowerShell:

```powershell
$env:RUN_LIVE_SEARCH_TESTS = "1"
python -m pytest
```

## Aktuelle Einschränkungen

- Die Konflikterkennung ist bewusst einfach gehalten. Sie erkennt offensichtliche Jahresabweichungen, keine vollständigen Widersprüche auf Aussagenebene.
- Die MinerU-Unterstützung ist optional und hängt von einem gültigen `MINERU_API_TOKEN` ab.
- Die Thread-Extraktion konzentriert sich zunächst auf GitHub-Issue-/PR-Referenzen. HN, Reddit, V2EX und allgemeine Seiten verwenden eine leichtere URL-/Referenzextraktion.
- Die Ausgabe ist für Agenten konzipiert. Sie ist standardmäßig kein menschenlesbarer Bericht.
