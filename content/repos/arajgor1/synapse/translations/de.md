<div align="center">

<img src="synapse-logo.svg" alt="Synapse" width="520"/>

**Audit · Observability · Konflikt · Intent · Reasoning — für agentische Teams über verschiedene Anbieter hinweg.**
Eine Synapse-Sitzung, zehn verschiedene Framework-SDKs, ein einheitliches Envelope-Log.

[![License: Apache 2.0](https://img.shields.io/badge/License-Apache_2.0-blue.svg)](LICENSE)
[![Python 3.11+](https://img.shields.io/badge/python-3.11+-blue.svg)](https://www.python.org/)
[![PyPI](https://img.shields.io/pypi/v/synapse-protocol-py.svg?label=PyPI)](https://pypi.org/project/synapse-protocol-py/)
[![npm](https://img.shields.io/npm/v/synapse-protocol.svg?label=npm)](https://www.npmjs.com/package/synapse-protocol)
[![Downloads](https://static.pepy.tech/badge/synapse-protocol-py)](https://pepy.tech/project/synapse-protocol-py)
[![Spec: v1.0](https://img.shields.io/badge/spec-v1.0-green.svg)](spec/protocol-v1.0/)
[![Tests](https://img.shields.io/badge/tests-374%20passing-brightgreen.svg)](sdk-python/tests/)
[![Adapters](https://img.shields.io/badge/adapters-10%20Python%20%2B%201%20Node-brightgreen.svg)](sdk-python/synapse/frameworks/)
[![Cooperative build](https://img.shields.io/badge/cross--vendor%20build-10%2F10%20%E2%9C%93-brightgreen.svg)](bench/results/v32_app_bundle/)
[![App runs](https://img.shields.io/badge/Flask%20app-GET%20%2Ftodos%20%E2%86%92%20200-brightgreen.svg)](bench/results/v32_app_bundle/main.py)
[![Discord](https://img.shields.io/badge/Discord-Join%20Community-5865F2?logo=discord&logoColor=white)](https://github.com/arajgor1/synapse/discussions)
[![X](https://img.shields.io/badge/X-Follow-black?logo=x&logoColor=white)](https://github.com/arajgor1/synapse)

### ⭐ Star · 🍴 Fork · 💬 [Discussions](https://github.com/arajgor1/synapse/discussions) · 📖 [Benchmark](bench/PUBLIC_BENCHMARK.md) · 🧪 [v32 bundle](bench/results/v32_app_bundle/)

> **Prüfen Sie, was sie getan haben. Beobachten Sie sie live. Erkennen Sie ihre Konflikte. Persistieren Sie jede Absicht. Erfassen Sie ihr Reasoning. Über jedes Anbieter-SDK hinweg.** Synapse sitzt über AutoGen, CrewAI, LangGraph, smolagents, Agno, LlamaIndex, Pydantic AI, OpenAI Agents SDK, Google ADK und Hermes — und gibt ein einheitliches Envelope-Log aus, unabhängig davon, auf welchem Framework Ihre Agenten liefen.

🌍 [🇺🇸 English](README.md) · [🇩🇪 DE](https://readme-i18n.com/arajgor1/synapse?lang=de) · [🇫🇷 FR](https://readme-i18n.com/arajgor1/synapse?lang=fr) · [🇪🇸 ES](https://readme-i18n.com/arajgor1/synapse?lang=es) · [🇨🇳 ZH](https://readme-i18n.com/arajgor1/synapse?lang=zh) · [🇯🇵 JA](https://readme-i18n.com/arajgor1/synapse?lang=ja) · [🇰🇷 KO](https://readme-i18n.com/arajgor1/synapse?lang=ko) · [🇮🇳 HI](https://readme-i18n.com/arajgor1/synapse?lang=hi) · [🇸🇦 AR](https://readme-i18n.com/arajgor1/synapse?lang=ar) · [🇷🇺 RU](https://readme-i18n.com/arajgor1/synapse?lang=ru) · [🇧🇷 PT](https://readme-i18n.com/arajgor1/synapse?lang=pt) · [🇮🇹 IT](https://readme-i18n.com/arajgor1/synapse?lang=it)

</div>

---

## Das Problem

Agentische KI-Teams erstrecken sich heute über mehrere Anbieter-SDKs. Es gibt keine Audit-Schicht, die sie alle übergreift.

- ❌ **Anbieterspezifische Traces** — LangSmith protokolliert LangChain; Phoenix protokolliert OpenInference; Helicone protokolliert OpenAI. Keines davon deckt zehn SDKs in einer Sitzung ab.
- ❌ **Kein einheitliches `who did what`** — wenn ein AutoGen-Agent und ein CrewAI-Agent an derselben Aufgabe zusammenarbeiten, liefert Ihnen kein Tool beide in einem Log.
- ❌ **Stille Kollisionen** — zwei Agenten schreiben in denselben Scope; der letzte Schreiber gewinnt; niemand bemerkt es, bis die Produktion ausfällt.
- ❌ **Kein Compliance-Artefakt** — wenn eine Aufsichtsbehörde fragt „Was hat das agentische Team getan?“, können Sie keine einheitliche Source of Truth vorlegen.
- ❌ **Keine Erfassung von Reasoning** — selbst wenn Modelle Thinking-Blöcke ausgeben (Anthropic Extended Thinking, o-Series Reasoning), verwerfen die meisten Pipelines sie.

## Die Lösung

Synapse ist ein schlankes Koordinations- und Audit-Protokoll, das Sie **über** Ihren bestehenden Framework-SDKs einfügen.

- ✅ **Ein Envelope-Log über alle Anbieter hinweg** — INTENTION-, THOUGHT-, RESOLUTION-, CONFLICT-, PIVOT-, BELIEF- und COST_REPORT-Envelopes von jedem Adapter landen in einem gemeinsamen Postgres- + Redis-Paar.
- ✅ **10 Anbieter-SDKs nachweislich in Kooperation** — siehe das [v32 Cooperative-Build-Bundle](bench/results/v32_app_bundle/), in dem 10 Framework-Agenten gemeinsam eine Flask-App gebaut haben, die tatsächlich läuft.
- ✅ **LLM-Reasoning nativ erfasst** — Anthropic Extended Thinking + o-Series Reasoning + PSEUDO_THOUGHT-Fallback für reine Textmodelle. HuggingFace-Logits/Attention/Hidden-States für Self-Hosting.
- ✅ **Konflikterkennung + Auto-Merge** — der L2-Router fängt Kollisionen ab, bevor sie Ihre Ausgabe korrumpieren. `MergePolicy.auto_merge` nutzt Ihr LLM zur Zusammenführung.
- ✅ **Auch bestehende Traces auditieren** — `synapse audit ./traces.json` liest OpenInference / LangSmith / Bedrock / Vertex / Azure / JSONL.

> Arbeitet neben — nicht gegen — den Observability-Tools, die Sie bereits nutzen. Diese sind die Trace-Schicht auf Aufrufebene; wir sind die anbieterübergreifende Envelope-Schicht (Audit · Observability · Konflikt · Intent · Reasoning). Sie ergänzen sich.

---

## Was gerade gelandet ist (v0.2.8)

**Zehn Agenten aus zehn verschiedenen Framework-SDKs haben in einer Synapse-Sitzung zusammengearbeitet, um eine Flask-Todo-App zu bauen — und die App läuft tatsächlich.**

Die erzeugte Datei [`bench/results/v32_app_bundle/main.py`](bench/results/v32_app_bundle/main.py)
bedient `GET /todos → 200`. Die [`envelopes.jsonl`](bench/results/v32_app_bundle/envelopes.jsonl)
enthält INTENTION-Envelopes von `autogen_default`, `backend_engineer`
(crewai), `tools` (langgraph), `agent` (pydantic_ai) und weiteren — ein
einheitliches Audit-Log über alle Anbieter hinweg. Die End-to-End-Zeitleiste finden Sie in
[`bench/PUBLIC_BENCHMARK.md`](bench/PUBLIC_BENCHMARK.md#phase-10--v028-zero-backlog-convergence-v21v28-2026-05-12).

| | Ergebnis |
|---|---|
| Kooperierende Anbieter-SDKs | **10** — AutoGen, CrewAI, LangGraph, smolagents, Agno, LlamaIndex, Pydantic AI, OpenAI Agents SDK, Google ADK, Hermes |
| Erzeugte Dateien | **10/10** (8 direkt + 2 per Fallback) |
| Persistierte Synapse INTENTIONs | **8** in Postgres, alle mit Anbieter-Tag |
| App läuft (Flask test_client) | ✅ `GET /todos → 200` |
| Konvergenz-Benchmark (v26 ↔ v27) | **10/10 V1_PASS deterministisch, Byte-für-Byte reproduzierbar** |

Lokal in ~10 Sekunden reproduzierbar:

```bash
git clone https://github.com/arajgor1/synapse && cd synapse
pip install flask
cd bench/results/v32_app_bundle
python -c "import main; print(main.app.test_client().get('/todos').status_code)"
# → 200
```

---

## In 60 Sekunden testen — ohne Infrastruktur, ohne Umgebungsvariablen

```bash
pip install synapse-protocol-py

# Terminal 1: Live-Koordinations-Dashboard, Browser öffnet sich automatisch
synapse watch --session demo

# Terminal 2: Beliebigen Agenten-Code im selben Projektbaum ausführen
SYNAPSE_SESSION_ID=demo python your_agent_script.py
```

Das war's. **Kein Redis, kein Postgres, keine Umgebungsvariablen.** Zero-Infra-Modus (In-Memory-Bus + Auto-SQLite unter `~/.synapse/state.db` + automatisch gestarteter In-Process-L2-Router), sodass neue Nutzer mit zwei Terminal-Befehlen echten Koordinationsmehrwert sehen.

Das Dashboard aktualisiert sich live: Jeder `synapse.intend()`-Aufruf erscheint; jede agentenübergreifende Kollision, die der In-Process-Router abfängt, wird mit vollständiger Zuordnung und Scope-Info angezeigt.

Für Multi-Prozess-Koordination setzen Sie `SYNAPSE_REDIS_URL` und `SYNAPSE_POSTGRES_DSN` und erhalten den Live-Modus. Derselbe Code.

### Oder: Bestehende Trace-Exporte auditieren

```bash
pip install synapse-protocol-py
synapse audit ./traces.json
```

Unterstützt OpenInference / OTel · LangSmith · AWS Bedrock Agents · GCP Vertex Agent Builder · Azure AI Agent Service · einfaches JSONL — automatisch erkannt.

Kein Trace zur Hand? Probieren Sie das [gehostete Audit-Tool](launch/hosted-audit/) (Trace-JSON per Drag-and-Drop im Browser, ohne Installation).

### Echte Kollision im eigenen Code abfangen (60-Sekunden-Demo)

```bash
git clone https://github.com/arajgor1/synapse
cd synapse/examples/crewai-marketing
python crew_no_synapse.py    # Kontrolle: verliert stillschweigend den Text eines Autors
python crew.py               # mit synapse: die Arbeit BEIDER Autoren bleibt erhalten
```

`crew.py` führt drei Agenten (Researcher → Writer → Editor) auf einem gemeinsamen `drafts/`-Verzeichnis aus. Ohne Synapse überschreibt der Editor den Writer stillschweigend. Mit Synapse fängt der In-Process-Router die Dateikollision ab, `IntentionHandle.has_conflicts` des zweiten Schreibers ist `True`, und die Demo weicht über `MergePolicy.work_on_different_scope` auf eine Variante pro Agent aus.

---

## Stand der Technik und wie sich Synapse unterscheidet

**Synapse ist eine produktionsreife Open-Source-Implementierung in der Kategorie *Semantic Consensus*, die kürzlich von Vivek Acharya formalisiert wurde** (["Semantic Consensus: Process-Aware Conflict Detection and Resolution for Enterprise Multi-Agent LLM Systems"](https://arxiv.org/abs/2604.16339), arXiv 2604.16339, März 2026).

Wir teilen die Konflikttaxonomie und SCF-konforme Metriken:
- **Resource Contention** ↔ `scope_overlap`
- **Causal Violation** ↔ `stale_base_overwrite`
- **Contradictory Intent** ↔ BELIEF-Divergenzpfad
- Plus den SCF-Resolution-Tier-Hinweis (Policy / Capability / Temporal) und den SAS-Drift-Score bei jedem Audit.

Wir unterscheiden uns in drei Punkten:
1. **Audit auf bestehenden Trace-Exporten** ohne Middleware-Deployment, ohne Agent-Runtime-Patching und ohne manuell erstelltes Prozessmodell. SCF erfordert Inline-Blocking; Synapse läuft post-hoc auf dem, was Ihre Agenten bereits ausgeben.
2. **FS-Watcher-Pfad für IDE-/CLI-Agenten** (Claude Code, Cursor, Codex CLI, Aider), die keine Live-Koordinations-Hooks bereitstellen.
3. **Praxisnahe Nachweise auf real veröffentlichten SDKs.** Alle 11 Framework-Adapter (10 Python + 1 Node) wurden über reale LLM-gesteuerte Dispatches mit End-to-End in einer Modal-Sandbox persistierten INTENTIONs verifiziert — autogen, crewai, langgraph, smolagents, agno, llama_index, pydantic_ai, openai_agents, google_adk, hermes (Python) + openclaw (TypeScript). Der anbieterübergreifende Cooperative-Build-Nachweis in [`bench/results/v32_app_bundle/`](bench/results/v32_app_bundle/) zeigt alle 10 Python-Adapter bei der Zusammenarbeit in einer Synapse-Sitzung zur Erstellung einer lauffähigen Flask-App, mit Byte-für-Byte-Reproduzierbarkeit über mehrere Läufe hinweg (v26 ↔ v27). Vollständige Historie in [`bench/PUBLIC_BENCHMARK.md`](bench/PUBLIC_BENCHMARK.md). Die Evaluation von SCF verwendet hingegen simulierte Agenten.

### Framework-Abdeckung (10 Python + 1 Node)

| Framework | Synapse v0.2.8 | Hook-Punkt |
|---|---|---|
| **AutoGen** (Microsoft) | ✅ ausgeliefert | `FunctionTool.run` |
| **CrewAI** | ✅ ausgeliefert | `Task.execute` |
| **LangGraph** (LangChain) | ✅ ausgeliefert | `register_configure_hook` + `Runnable.ainvoke`-Patch |
| **smolagents** (HuggingFace) | ✅ ausgeliefert | `Tool.__call__` |
| **Agno** | ✅ ausgeliefert | `FunctionCall.execute` |
| **LlamaIndex** | ✅ ausgeliefert | `BaseWorkflowAgent._call_tool` + `AgentWorkflow._call_tool` |
| **Pydantic AI** | ✅ ausgeliefert | `AbstractToolset.call_tool` |
| **OpenAI Agents SDK** | ✅ ausgeliefert | `function_tool` (mit `tool_choice="required"`) |
| **Google ADK** | ✅ ausgeliefert | `BaseTool.run_async` |
| **Hermes Agent** | ✅ ausgeliefert | `wrap_tool_call_for_synapse` |
| **OpenClaw** (TypeScript) | ✅ ausgeliefert | Node-SDK-Hook |

Alle 10 Python-Adapter erreichen **10/10 V1_PASS deterministisch** mit Byte-für-Byte-Reproduzierbarkeit
über Läufe hinweg (v26 ↔ v27 bestätigt). Die Intent-Zahlen pro Adapter stimmen exakt überein:
`autogen=2 crewai=2 langgraph=2 hermes=0 smolagents=3 agno=2 llama_index=5 pydantic_ai=5 openai_agents=1 google_adk=1` — insgesamt 23, davon 9 THOUGHT-Envelopes auf der Anthropic-Route erfasst. Vollständige Benchmark-Historie:
[`bench/PUBLIC_BENCHMARK.md`](bench/PUBLIC_BENCHMARK.md).

Wir benchmarken außerdem auf dem **AgenticFlict**-Datensatz (Allamanis et al., arXiv 2604.03551 — 142.652 reale KI-Coding-Agent-PRs, 29.609 konfliktreich). Auf 5.408 gepaarten PRs erreicht Synapse **F1 = 0.865, Recall = 1.000, Precision = 0.763** bei der strukturellen Scope-Overlap-Teilaufgabe. Pro Agent: Claude Code F1 = 1.000, Cursor 0.970, Copilot 0.940, Devin 0.944, OpenAI Codex 0.786. Vollständige Ergebnisse: [`bench/results/agenticflict_benchmark.json`](bench/results/agenticflict_benchmark.json).

---

## Der empirische Nachweis (Multi-Orchestrator)

Zwei Entwickler, die jeweils ihren eigenen KI-Agenten auf demselben Repository ausführen, werden einander stillschweigend überschreiben und sich unbemerkt beim Schema widersprechen. **Keine der Alternativen fängt das ab. Synapse schon.**

Halten Sie das Agentenverhalten konstant (realer LangGraph-Multi-Orchestrator-Lauf, 8. Mai 2026). Variieren Sie die Koordinationsstrategie.

| Strategie | Stiller Dateiverlust | Laute Konflikte | Erkannte Belief-Divergenzen |
|---|---|---|---|
| Keine Koordination | **4 von 8 Dateien** | 0 | 0 von 3 |
| Git-Branches + naiver Merge | 0 | 4 (laut) | **0 von 3** |
| PR + CI mit pytest im Loop | 3 | 1 | **1 von 3** (nur schema-förmig) |
| Gemeinsame coordination.md | 2 | 0 | 0 von 3 |
| **Synapse `MergePolicy.auto_merge`** | **0** | **4 automatisch zusammengeführt** | **3 von 3** |

Quelldaten + Scoring-Oracle: [`bench/results/v02_pitch_phase1/`](bench/results/v02_pitch_phase1/RESULTS_REAL.md). Ehrlicher IRL-Trust-Check zu jeder Aussage: [`bench/PUBLIC_BENCHMARK.md`](bench/PUBLIC_BENCHMARK.md).

---

## Wofür Synapse gedacht ist

Wenn KI-Agenten gemeinsamen Zustand teilen — dasselbe Repository, dieselbe Datenbank, denselben Kunden — kollidieren sie. Zwei Agenten schreiben dieselbe Datei mit unterschiedlichen Ideen neu. Drei Agenten entscheiden unabhängig voneinander über drei verschiedene Umsatzformeln. Der letzte Schreiber gewinnt, Beiträge verschwinden stillschweigend und niemand merkt es, bis die Produktion ausfällt.

Synapse ist das Open-Source-Protokoll samt Bibliotheken, das **diese Kollisionen erkennt, auditiert und auflöst**, bevor sie Ihre Ausgabe korrumpieren.

Es arbeitet neben — nicht gegen — den Observability-Tools, die Sie bereits nutzen. Die Kollisionen, die LangSmith / Arize Phoenix / Langfuse protokollieren, fängt Synapse ab und löst sie auf.

## Was Synapse NICHT ist

- Kein weiteres Observability-Tool für LLM-Aufrufe. Nutzen Sie [LangSmith](https://www.langchain.com/langsmith) / [Phoenix](https://phoenix.arize.com) / [Langfuse](https://langfuse.com) für Traces und Evals. Wir sitzen darüber.
- Kein Knowledge-Graph- / GraphRAG- / Ontologie-Framework. Nutzen Sie dafür [Semantica](https://github.com/Hawksight-AI/semantica) / [LangChain-LlamaIndex](https://www.llamaindex.ai/) — Synapse koordiniert die *Agenten*, die diese Graphen abfragen, nicht die Graphen selbst. Es sind komplementäre Schichten.
- Kein anbieterübergreifender Agenten-Interop-Standard. Das deckt [A2A](https://github.com/a2aproject/A2A) ab.
- Kein Standard für Tool-Zugriff. Das deckt [MCP](https://modelcontextprotocol.io) ab.
- Kein neues Agenten-Framework. Wir umschließen die, die Sie bereits verwenden ([LangGraph](https://github.com/langchain-ai/langgraph), [CrewAI](https://github.com/crewAIInc/crewAI), [AutoGen](https://github.com/microsoft/autogen), [Vercel AI SDK](https://sdk.vercel.ai) und 7 weitere).

## Drei Schichten, ein Produkt

```
┌────────────────────────────────────────────────────────────┐
│  AUDIT (the wedge)                                         │
│    synapse audit ./traces.json                             │
│  → free, no install, reads OpenInference / LangSmith / JSONL │
│  → output: HTML report listing every silent collision      │
│    in your existing logs                                   │
└─────────────────────────┬──────────────────────────────────┘
                          ▼ once you see the problem
┌────────────────────────────────────────────────────────────┐
│  STANDARD + LIBRARY (the protocol)                         │
│    synapse-protocol v1.0 — open spec + Python + TS SDKs    │
│  → 11 framework adapters: LangGraph, CrewAI, AutoGen,      │
│    OpenAI Agents SDK, Pydantic AI, smolagents, Vercel AI   │
│    SDK, LangGraph.js, Hermes, Paperclip, OpenClaw          │
│  → BYO-LLM, self-hosted, Apache 2.0                        │
└─────────────────────────┬──────────────────────────────────┘
                          ▼ wire it in, get
┌────────────────────────────────────────────────────────────┐
│  SAFETY (the value-add)                                    │
│  → MergePolicy.auto_merge — LLM-mediated reconciliation    │
│  → critical_scopes — hard-block on production paths        │
│  → BELIEF divergence — catches semantic conflicts          │
│    that file-overlap detection misses                      │
└────────────────────────────────────────────────────────────┘
```

## 60-Sekunden-Hello-World

### 1. Bestehende Logs auditieren (keine Infrastruktur nötig)

```bash
pip install synapse-protocol-py
synapse audit ./your-langsmith-export.json
```

```
Found 23 silent conflicts across 8 sessions.
Estimated waste: ~15.4k tokens / ~$0.31.
Full report: ./synapse-audit-2026-05-08.html
```

Die Audit-CLI liest OpenInference-OTel-JSON, LangSmith-Export-JSON oder generisches JSONL. **Kein Redis. Kein Postgres. Keine Live-Integration.** Zeigen Sie einfach auf Trace-Daten, die Sie bereits haben.

### 2. In Ihren Live-Stack einbinden (3 Zeilen)

Sobald Sie das Problem sehen, installieren Sie die Live-Runtime und fügen 3 Zeilen zu Ihrem bestehenden Agenten-Code hinzu:

```bash
pip install 'synapse-protocol-py[live]'   # adds Redis + Postgres clients
synapse up                              # starts local stack via Docker Compose
```

```python
import synapse
from anthropic import AsyncAnthropic

synapse.set_llm(synapse.from_anthropic(AsyncAnthropic()))   # bring your own LLM
synapse.install(framework="langgraph")                      # one of: langgraph, crewai,
                                                            # autogen, openai_agents,
                                                            # pydantic_ai, smolagents,
                                                            # vercel-ai, hermes, ...
# ... your normal agent code, now with safety semantics ...
```

### 3. Auto-Merge für den entscheidenden Fall aktivieren

```python
synapse.install(
    framework="langgraph",
    merge_policy=synapse.MergePolicy.auto_merge,   # LLM-mediated merge on collision
    critical_scopes=["billing.*", "prod.deploy.*"],  # hard-block on these scopes
    emit_beliefs_from_tool_results=True,             # catch semantic conflicts
)
```

Das ist die gesamte Oberfläche. **Bring your own LLM**, von Grund auf für Self-Hosting ausgelegt, belastet niemals automatisch Ihr Konto.

## Wo Synapse hilft (und wo nicht)

Fünf Fähigkeiten, ein framework-agnostisches Substrat. Ehrlicher Umfang aus den v0.2.8-Benchmarks:

### Was Synapse liefert

| Fähigkeit | Was Sie erhalten | Nachweis in diesem Repo |
|---|---|---|
| 🔎 **Audit** | Bestehende OTel- / OpenInference- / LangSmith- / Bedrock- / Vertex- / Azure- / JSONL-Traces einlesen und stille Kollisionen aufdecken. Null Infrastruktur. | `synapse audit ./traces.json` — siehe [bench/results/agenticflict_benchmark.json](bench/results/agenticflict_benchmark.json) (F1 = 0.865 auf 5.408 gepaarten PRs) |
| 📡 **Observability** | Ein einheitliches Envelope-Log über jedes Anbieter-SDK hinweg. Live-Dashboard + REST + WebSocket + MCP. | [`/builds/v32`](ui/src/app/builds/v32/) Seite rendert den 10-Anbieter-Cooperative-Build aus einem statischen Envelope-Log |
| ⚠️ **Konflikterkennung** | L1 (Regeln) + L2 (Router) + L3 (semantisch) fängt Scope-Überschneidungen, Stale-Base-Overwrites und BELIEF-Divergenzen ab, bevor sie die Ausgabe korrumpieren. | Deterministisches 10/10 V1_PASS über 10 Framework-Adapter (v26 ↔ v27 Byte-für-Byte reproduzierbar — 23 Intents, 9 THOUGHTs) |
| 🎯 **Intent-Erfassung** | Das INTENTION-Envelope jedes Agenten wird mit Scope, Aktion und erwartetem Ergebnis persistiert — mit Anbieter-Tag. | [v32 cooperative-build envelopes.jsonl](bench/results/v32_app_bundle/envelopes.jsonl) — 8 INTENTIONs von 4 verschiedenen Anbieter-SDKs in einer Sitzung |
| 🧠 **NLA- / Reasoning-Erfassung** | Anthropic Extended Thinking + o-Series Reasoning + PSEUDO_THOUGHT-Fallback für einfache Modelle + HuggingFace-Logits/Attention/Hidden-States für Self-Hosting. | `synapse.wrap_anthropic_for_thoughts` + `wrap_openai_for_thoughts` + `wrap_hf_model_for_nla` |

### Wo es in Ihren Stack passt

| Muster | Mehrwert von Synapse |
|---|---|
| **Anbieterübergreifende agentische Teams** (10 verschiedene SDKs in einer Sitzung) | ✅ **Der Hauptanwendungsfall.** Das [v32-Bundle](bench/results/v32_app_bundle/) ist der Existenzbeweis. |
| **Multi-Team / Multi-Orchestrator** auf gemeinsamer Codebasis | ✅ **Echte Sicherheit.** SDLC-Benchmark: Kohärenz 0.33 → 0.93 mit `auto_merge`. |
| **Sub-Agent-Spawning** (Hermes-Stil, Swarm-Muster) | ✅ **Echte Sicherheit + Audit.** Kinder wissen nichts voneinander; Synapse gibt dem Parent + jedem Kind ein gemeinsames Log. |
| **Bestehende Trace-Daten auditieren** auf vergangene Kollisionen | ✅ **Echtes Audit.** Keine False Positives, läuft ohne Infrastruktur. |
| **Hierarchischer Orchestrator + Worker** (LangGraph Supervisor, CrewAI-Hierarchie) | ✅ **Observability + Intent + NLA.** Ein kompetenter Orchestrator löst die meisten Konflikte selbst; Synapse ergänzt das einheitliche Envelope-Log, Intent-Persistenz und Reasoning-Erfassung über beliebig viele Anbieter-SDKs der Worker hinweg. |
| **Einzelner Agent** | ❌ **Nicht installieren.** Synapse tut bei Single-Agent-Flows korrekterweise nichts. Nutzen Sie es, wenn ≥2 Agenten Zustand teilen. |

Die vollständige Benchmark-Historie — einschließlich jeder Iteration, die nicht funktionierte, und des Fixes, der sie zum Laufen brachte — steht in [`bench/PUBLIC_BENCHMARK.md`](bench/PUBLIC_BENCHMARK.md).

## Installationen

| Installation | Was Sie erhalten | Schwere Abhängigkeiten |
|---|---|---|
| `pip install synapse-protocol-py` | `synapse audit` CLI + Nur-Lese-Audit-Pipeline | keine (nur pydantic + jsonschema) |
| `pip install 'synapse-protocol-py[live]'` | Obiges + Bus + StateGraph + Framework-Adapter + Dashboard | Redis-Client, asyncpg, python-ulid |
| `pip install 'synapse-protocol-py[live,hosted]'` | Obiges + Anthropic- / OpenAI- / Gemini-Bridges | + Provider-SDKs |
| `pip install 'synapse-protocol-py[all]'` | Alles | alles Obige |

```bash
# JavaScript / TypeScript ecosystem
npm install synapse-protocol
```

## Unterstützte Frameworks (11 Adapter über Python + TypeScript)

| Framework | Python | TypeScript |
|---|---|---|
| AutoGen (Microsoft) | ✅ | — |
| CrewAI | ✅ | — |
| LangGraph (LangChain) | ✅ | ✅ (LangGraph.js) |
| smolagents (HuggingFace) | ✅ | — |
| Agno | ✅ | — |
| LlamaIndex | ✅ | — |
| Pydantic AI | ✅ | — |
| OpenAI Agents SDK | ✅ | — |
| Google ADK | ✅ | — |
| Hermes Agent | ✅ | — |
| OpenClaw | — | ✅ |

Ihres ist nicht dabei? `synapse.intend()` (Python) und `synapse.intendWith()` (TypeScript) sind universelle Context-Manager-APIs, die in *jeder* Codebasis funktionieren.

## Status

**v0.2.9 — aktuell veröffentlichte Version auf PyPI + npm.**

Das Release v0.2.8 lieferte den anbieterübergreifenden Cooperative-Build-Nachweis (siehe das
[v32-Bundle](bench/results/v32_app_bundle/)). v0.2.9 ist der erste Patch:
verschiebt `python-ulid` aus den `[live]`-Extras in die Basis-Abhängigkeiten,
damit der Zero-Infra-Modus (In-Memory-Bus + Auto-SQLite) tatsächlich nach
einem einfachen `pip install synapse-protocol-py` ohne `[live]`-Extras funktioniert.

- Protokollspezifikation: [`spec/protocol-v1.0/`](spec/protocol-v1.0/) (eingefroren auf v1.0)
- Python-SDK: 374 Tests bestanden
- 11 Framework-Adapter End-to-End verifiziert (10 Python + 1 Node)
- Anbieterübergreifender Cooperative-Build-Nachweis: [`bench/results/v32_app_bundle/`](bench/results/v32_app_bundle/) — 10 Anbieter-Agenten → 1 lauffähige Flask-App
- Öffentliche Benchmark-Historie: [`bench/PUBLIC_BENCHMARK.md`](bench/PUBLIC_BENCHMARK.md)
- Architekturentscheidungen in [`spec/adr/`](spec/adr/)
- Roadmap: [`docs/roadmap/`](docs/roadmap/)

## Tests

```
Python:     374 tests passing
v0.2.6 → v0.2.8 regressions: 0
```

Ausführen mit `cd sdk-python && python -m pytest -q`.

## Live-Benchmarks (echte LLM-Aufrufe, echte Modal-Sandboxes)

| # | Demo | Schlagzeile |
|---|---|---|
| 1 | **Anbieterübergreifender kooperativer App-Build (v32)** | **10 Anbieter-SDKs → 1 Flask-App, `GET /todos → 200`** |
| 2 | **Konvergenz-Benchmark über 10 Adapter (v26 ↔ v27)** | **10/10 V1_PASS deterministisch, Byte-für-Byte reproduzierbar** |
| 3 | Instagram-Clone-Backend (4 Entwickler) | 3 Stale-Base-Overwrites abgefangen |
| 4 | Datenanalyse-Pipeline (3 Agenten, disjunkte Dateien) | 2 BELIEF-Divergenzen abgefangen (semantische Konflikte, die Scope-Overlap nicht sieht) |
| 5 | Auto-Merge-Demo (3 Entwickler + gleiche Datei) | 3/3 Felder erhalten (vs. 2/3 Baseline) |
| 6 | Framework-übergreifender Test (LangGraph + CrewAI in einer Sitzung) | 3 Konflikte, darunter 2 framework-übergreifend |
| 7 | **SDLC-Benchmark — mandantenfähige SaaS-Billing-Plattform (6 Agenten, 4 Phasen)** | **Kohärenz 0.33 → 0.93** (2,8-fache Verbesserung) |
| 8 | AgenticFlict-Benchmark (5.408 reale KI-Coding-Agent-PRs) | **F1 = 0.865, Recall = 1.000** bei strukturellem Scope-Overlap |

Vollständige Zahlen + Capture-Artefakte: [`bench/PUBLIC_BENCHMARK.md`](bench/PUBLIC_BENCHMARK.md), [`bench/benchmarks.md`](bench/benchmarks.md) und [`bench/results/`](bench/results/).

## Von Grund auf für Self-Hosting ausgelegt

Synapse führt niemals einen kostenpflichtigen LLM-Aufruf ohne Ihre explizite `set_llm()`-Konfiguration aus. Es gibt kein Synapse-SaaS. Betreiben Sie es auf Ihrer eigenen Infrastruktur mit `synapse up`.

## Lizenz

Apache 2.0 — siehe [`LICENSE`](LICENSE).

## Mitwirken

Issues + PRs willkommen. Siehe [`CONTRIBUTING.md`](CONTRIBUTING.md) + [`CODE_OF_CONDUCT.md`](CODE_OF_CONDUCT.md). Änderungen an der Protokollspezifikation laufen über [`spec/adr/`](spec/adr/) — eröffnen Sie ein ADR, bevor Sie Breaking Changes vorschlagen.

Für Sicherheitsprobleme siehe [`SECURITY.md`](SECURITY.md). Für Hilfe siehe [`SUPPORT.md`](SUPPORT.md).

---

Entwickelt von Aadit Rajgor · v0.2.9 · 2026
