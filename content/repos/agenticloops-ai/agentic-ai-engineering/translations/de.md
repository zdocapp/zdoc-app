<div align="center">

<!-- ![AI Agents Engineering](.docs/banner.png) -->

<!-- Keep these links. Translations will automatically update with the README. -->
[English](https://zdoc.app/en/agenticloops-ai/agentic-ai-engineering) |
[Deutsch](https://zdoc.app/de/agenticloops-ai/agentic-ai-engineering) |
[Español](https://zdoc.app/es/agenticloops-ai/agentic-ai-engineering) |
[français](https://zdoc.app/fr/agenticloops-ai/agentic-ai-engineering) |
[日本語](https://zdoc.app/ja/agenticloops-ai/agentic-ai-engineering) |
[한국어](https://zdoc.app/ko/agenticloops-ai/agentic-ai-engineering) |
[Português](https://zdoc.app/pt/agenticloops-ai/agentic-ai-engineering) |
[中文](https://zdoc.app/zh/agenticloops-ai/agentic-ai-engineering)

[![GitHub stars](https://img.shields.io/github/stars/agenticloops-ai/agentic-ai-engineering?style=for-the-badge&logo=github&color=e3b341&labelColor=191919)](https://github.com/agenticloops-ai/agentic-ai-engineering/stargazers)
[![Website](https://img.shields.io/badge/Website-agenticloops.ai-green?style=for-the-badge&logo=googlechrome&logoColor=white)](https://agenticloops.ai)
[![Substack](https://img.shields.io/badge/Substack-Blogs_&_Newsletter-orange?style=for-the-badge&logo=substack&logoColor=white)](https://agenticloopsai.substack.com)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Connect-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/company/agenticloops-ai)
[![Follow @agenticloops_ai](https://img.shields.io/badge/Follow%20%40agenticloops__ai-black?style=for-the-badge&logo=x&logoColor=white)](https://x.com/agenticloops_ai)

</div>

# Agentic AI Engineering
**KI-Agenten zu bauen ist Ingenieurskunst, keine Magie. Hören Sie auf, über Agenten zu lesen. Fangen Sie an, sie zu bauen.**

<img align="right" width="400" src=".docs/agentic-loop.gif" alt="Der Agentic Loop: Ein Prompt kommt mit dem System-Prompt und Tool-Schemas in den Kontext, das LLM denkt nach, führt Tools aus, Ergebnisse werden wieder an den Kontext angehängt, und die Schleife wiederholt sich, bis es antworten kann" />

Dieses Repository richtet sich an Entwickler, die verstehen möchten, was hinter bekannten Agenten wie **Claude Code**, **Claude Cowork**, **Codex** und **GitHub Copilot** steckt – und wie man selbst einen baut.

- 🔁 **Der gesamte Weg** – von Ihrem ersten LLM-Aufruf bis hin zu einem produktionsreifen Eval-Harness
- 🧱 **Keine aufgeblähten Frameworks** – nur eine LLM-API, ein paar Tools und eine Schleife
- 🌱 **Keine vorherige KI-/ML-Erfahrung nötig** – Python-Grundkenntnisse und **Neugier** reichen aus

💡 **Bauen Sie an diesem Wochenende einen.** Sie werden Agenten besser verstehen, als 100 Blogposts zu lesen.

Wenn Ihnen das hilft, zeigt uns ein ⭐️ Stern, dass wir auf dem richtigen Weg sind. Beteiligen Sie sich an der [💬 Diskussion](https://github.com/agenticloops-ai/agentic-ai-engineering/discussions) oder melden Sie ein [🐛 Problem](https://github.com/agenticloops-ai/agentic-ai-engineering/issues) – Ihr Feedback prägt direkt, was wir als Nächstes bauen.

<br clear="both" />

## 🎯 Warum dieses Repository?

- 📦 **First Principles, keine Blackboxes.** Sie bauen den Agent-Loop, den Tool-Executor, die Speicherschicht und das Eval-Harness von Grund auf selbst – _bevor_ wir ein einziges Framework einführen. Lernen Sie, was jede Abstraktion verbirgt, bevor Sie sich darauf verlassen.
- ⚡ **Mit einem Befehl ausführbar.** `uv run --directory <tutorial> python <script>.py`. Kein Conda-Aufwand. Keine Suche nach Jupyter-Kerneln.
- 🔬 **Wir nehmen Produktions-Agenten auseinander.** Die Substack-Reihe [_Disassembling AI Agents_](https://agenticloopsai.substack.com) analysiert Claude Code, GitHub Copilot und OpenCode. Sie lesen, wie echte Agenten funktionieren, und bauen die Bausteine hier nach.

## ❓ Warum Sie das lernen sollten
Kompetenz rund um Agenten ist das neue Datenstrukturen-Interview. Wir vermitteln es **von Grund auf (First Principles)** – Sie bauen die Schleife, die Tool-Aufrufe, den Speicher und die Evals selbst, bevor wir überhaupt ein Framework einführen. Keine Magie. Keine Blackboxes. Nur die Grundbausteine, in der Reihenfolge, in der sie erfunden wurden.

<table>
<tr>
<td width="22%" align="center" valign="middle">
<a href="https://ghuntley.com"><img src="https://avatars.githubusercontent.com/u/127353?v=4" width="72" alt="Geoffrey Huntley" /></a>
<br/>
<b>Geoffrey Huntley</b>
<br/>
<sub>Erfinder von <a href="https://ghuntley.com/ralph/">Ralph Wiggum</a></sub>
</td>
<td width="78%" valign="middle">
<em>Wie viele von Ihnen können tatsächlich ein Whiteboard nehmen und mir einen Agenten bauen? Können Sie mir die Inferencing-Schleife zeigen?</em>
<br/>
<b><em>Wenn Sie das nicht wissen, ist Ihre Karriere in Gefahr.</em></b>
<br/>
<em>Was ist ein Tool-Aufruf? Wenn Sie das nicht wissen, müssen Sie lernen, was das ist, und all diese Grundlagen beherrschen. Ich bevorzuge Kandidaten, die wissen, was ein Tool-Aufruf ist, wie die Inferencing-Schleife funktioniert und es am Whiteboard zeigen können – genauso wie wir früher sagten: Zeig mir eine verkettete Liste, dreh mir diese Datenstruktur um.</em>
<br/>
<em><b>Das ist heute Basiswissen</b>, weil sich bei uns Kandidaten bewerben, die diese Dinge beantworten können.</em>
<br/>
<a href="https://www.youtube.com/clip/UgkxNl2grro6BiM_x9bGSH_xMOSl32fxvthr">▶️ Grundlegende Fähigkeiten und Kenntnisse, die man 2026 für SWE haben muss</a>
</td>
</tr>
</table>

**Alle Antworten sind in diesem Repository.** Was ein Tool-Aufruf ist, wie die Inferencing-Schleife funktioniert, was im Kontext liegt – Sie lesen die Antworten nicht nur, Sie bauen sie mit Ihren eigenen Händen, beginnend mit [01 - Grundlagen](01-foundations/README.md). Im nächsten Vorstellungsgespräch stehen Sie am Whiteboard und zeichnen die Schleife.

## ⚡ 60-Sekunden-Schnellstart

```bash
brew install uv   # or: pipx install uv
git clone https://github.com/agenticloops-ai/agentic-ai-engineering.git
cd agentic-ai-engineering
cp .env.example .env   # add your Anthropic and/or OpenAI keys

uv run --directory 01-foundations/01-simple-llm-call python 01_llm_call_anthropic.py
```

Das war's. Jedes Tutorial ist eigenständig und idempotent – Sie können überall einsteigen. Vollständige Einrichtungsdetails finden Sie in [SETUP.md](SETUP.md). Oder [in Codespaces öffnen](https://codespaces.new/agenticloops-ai/agentic-ai-engineering) und die lokale Einrichtung komplett überspringen.

---

### 🎓 [01 - Grundlagen](01-foundations/README.md) ![new](https://img.shields.io/badge/new-brightgreen)

Ihre ersten Schritte – von einem einzelnen API-Aufruf bis zu einer vollständig autonomen Agentenschleife. Bauen Sie alles von Grund auf selbst, um zu verstehen, was unter der Haube wirklich passiert.

1. **[Einfacher LLM-Aufruf](01-foundations/01-simple-llm-call/)** — Erster API-Aufruf mit Token-Tracking
2. **[Prompt Engineering](01-foundations/02-prompt-engineering/)** — Modellverhalten steuern
3. **[Chat](01-foundations/03-chat/)** — Interaktiver Chat mit Nachrichtenverlauf
4. **[Tool-Nutzung](01-foundations/04-tool-use/)** — Function Calling aktivieren
5. **[Agent-Loop](01-foundations/05-agent-loop/)** — Autonome Agenten mit Tool-Nutzung
6. **[Codebase Navigator](01-foundations/06-codebase-navigator/)** ![🏆 capstone](https://img.shields.io/badge/🏆_capstone-blue) — Das erweiterte LLM mit RAG, Tools und Speicher

### 🧩 [02 - Muster effektiver Agenten](02-effective-agents/README.md) ![new](https://img.shields.io/badge/new-brightgreen)

Architekturmuster, die Spielzeug-Demos von echten Agenten unterscheiden. Basierend auf Anthropics „[Building Effective Agents](https://www.anthropic.com/engineering/building-effective-agents)“ – lernen Sie, wann Sie verketten, routen, parallelisieren oder delegieren sollten.

1. **[Prompt Chaining](02-effective-agents/01-prompt-chaining/)** — Sequenzielle mehrstufige Pipelines
2. **[Routing](02-effective-agents/02-routing/)** — Eingaben klassifizieren und an spezialisierte Handler weiterleiten
3. **[Parallelisierung](02-effective-agents/03-parallelization/)** — Fan-out/Fan-in, parallele Tool-Aufrufe
4. **[Orchestrator-Workers](02-effective-agents/04-orchestrator-workers/)** — Dynamische Aufgabenzerlegung
5. **[Evaluator-Optimizer](02-effective-agents/05-evaluator-optimizer/)** — Selbstkritik, iterative Verfeinerung
6. **[Human in the Loop](02-effective-agents/06-human-in-the-loop/)** — Genehmigungsschranken, Eskalation, Feedback
7. **[Content Writer](02-effective-agents/07-content-writer/)** ![🏆 capstone](https://img.shields.io/badge/🏆_capstone-blue) — Vollständiger Agent, der alle agentischen Workflow-Muster kombiniert

### 🧬 [03 - Fortgeschrittene Techniken](03-advanced-techniques/README.md) ![new](https://img.shields.io/badge/new-brightgreen)

Praktische Engineering-Probleme, auf die Sie stoßen, sobald Agenten die Prototypphase verlassen. Kontext, Kosten, Speicher, Multimodalität, Sicherheit – gelöst ein Tutorial nach dem anderen.

1. **[Strukturierte Ausgabe](03-advanced-techniques/01-structured-output/)** — JSON-Modus, Schemas, eingeschränkte Generierung
2. **[Streaming](03-advanced-techniques/02-streaming/)** — SSE, Token-für-Token-Ausgabe, Streaming-Tool-Aufrufe
3. **[Context Engineering](03-advanced-techniques/03-context-engineering/)** — Fensterstrategien, Zusammenfassung, Tool-Kontext
4. **[Kostenoptimierung](03-advanced-techniques/04-cost-optimization/)** — Prompt Caching, Modell-Routing
5. **[Speicher (Memory)](03-advanced-techniques/05-memory/)** — Kurzzeit-, Langzeit- und Speicherinspektion
6. **[RAG-Techniken](03-advanced-techniques/06-rag-techniques/)** — Hybride Suche, agentisches Retrieval
7. **[Multimodal](03-advanced-techniques/07-multimodal/)** — Vision, Bildgenerierung, Audio
8. **[Guardrails](03-advanced-techniques/08-guardrails/)** — Ein-/Ausgabefilterung, Sicherheitsmuster

### 🧪 [04 - Testen & Evaluation](04-testing-evaluation/README.md) ![new](https://img.shields.io/badge/new-brightgreen)

Agenten sind nicht-deterministisch – sie zu testen erfordert ein anderes Denken. Messen Sie Qualität, erkennen Sie Regressionen und schaffen Sie Vertrauen vor der Auslieferung.

1. **[Unit-Testing für Agenten](04-testing-evaluation/01-unit-testing-agents/)** — Mocking von LLMs, deterministische Tests
2. **[Evals](04-testing-evaluation/02-evals/)** — Genauigkeit, Qualität, Regressions-Benchmarks
3. **[Tracing & Debugging](04-testing-evaluation/03-tracing-debugging/)** — Observability während der Entwicklung
4. **[Red Teaming & Sicherheit](04-testing-evaluation/04-red-teaming-safety/)** — Adversariale Tests, Guardrails
5. **[Benchmarking](04-testing-evaluation/05-benchmarking/)** — Modelle, Prompts und Architekturen direkt vergleichen
6. **[Eval-Frameworks](04-testing-evaluation/06-eval-frameworks/)** — Integration von Promptfoo, Braintrust, Langfuse
7. **[Eval Harness](04-testing-evaluation/07-eval-harness/)** ![🏆 capstone](https://img.shields.io/badge/🏆_capstone-blue) — Vollständige Eval-Pipeline, die alle Techniken kombiniert

### 🔁 [05 - Loop Engineering](05-loop-engineering/README.md) ![coming soon](https://img.shields.io/badge/coming%20soon-orange)

Nehmen Sie den nackten Agent-Loop und machen Sie ihn einsatzbereit. Skills, Hooks, Sandboxing, MCP, Subagenten und Compaction – eine Steuerungsebene nach der anderen – verwandeln eine naive Schleife in einen echten, erweiterbaren Agenten.

1. **[Skills](05-loop-engineering/01-skills/)** — Dateisystem-Agent-Skills, schrittweise Offenlegung
2. **[Hooks & Lebenszyklus](05-loop-engineering/02-hooks-lifecycle/)** — Pre-/Post-Tool-Use- und Stop-Events abfangen
3. **[Sandboxing](05-loop-engineering/03-sandboxing/)** — Vom Agenten ausgeführten Code mit Ressourcenlimits isolieren
4. **[MCP-Integration](05-loop-engineering/04-mcp/)** — Tools von MCP-Servern entdecken, eigene veröffentlichen
5. **[Subagenten & Delegation](05-loop-engineering/05-subagents/)** — Kind-Schleifen mit isoliertem Kontext starten
6. **[Kontext-Compaction](05-loop-engineering/06-context-compaction/)** — Verlauf in langlaufenden Schleifen verdichten
7. **[Erweiterbarer Agent](05-loop-engineering/07-extensible-agent/)** ![🏆 capstone](https://img.shields.io/badge/🏆_capstone-blue) — Kombination aus Hooks + Sandbox + MCP + Subagenten + Compaction

### 🏗️ [06 - Frameworks](06-frameworks/README.md) ![coming soon](https://img.shields.io/badge/coming%20soon-orange)

Ein Agent, zehn Implementierungen. Bauen Sie dasselbe System mit jedem Framework und vergleichen Sie die Kompromisse selbst.

1. **[Ohne Framework](06-frameworks/01-no-framework/)** — Rohe SDK-Baseline
2. **[Pi](06-frameworks/02-pi/)** - Minimales Agent-Harness
3. **[LangGraph](06-frameworks/03-langgraph/)** — Graph-basierte Orchestrierung
4. **[Pydantic AI](06-frameworks/04-pydantic-ai/)** — Typsichere Agenten
5. **[Google ADK](06-frameworks/05-google-adk/)** — Googles Agent Development Kit
6. **[AWS Strands](06-frameworks/06-aws-strands/)** — AWS Agent SDK
7. **[CrewAI](06-frameworks/07-crewai/)** — Rollenbasierte Multi-Agenten-Zusammenarbeit
8. **[AutoGen](06-frameworks/08-autogen/)** — Multi-Agenten-Konversationen
9. **[LlamaIndex](06-frameworks/09-llamaindex/)** — Datenzentrierte Agenten
10. **[Semantic Kernel](06-frameworks/10-semantic-kernel/)** — Microsoft KI-Orchestrierung

### 🏭 [07 - Produktion](07-production/README.md) ![coming soon](https://img.shields.io/badge/coming%20soon-orange)

Die Lücke zwischen „läuft auf meinem Laptop“ und „läuft zuverlässig im großen Maßstab“. Prinzipien, Deployment, Monitoring, Kostenkontrolle und Sicherheit.

1. **[12-Factor Agents](07-production/01-twelve-factor-agents/)** — Prinzipien für produktionsreife Agenten
2. **[Deployment-Strategien](07-production/02-deployment-strategies/)** — Container, Serverless, Skalierung
3. **[Monitoring & Observability](07-production/03-monitoring-observability/)** — Metriken, Logging, Tracing in der Produktion
4. **[Kostenoptimierung](07-production/04-cost-optimization/)** — Token-Budgets, Caching, Modell-Routing
5. **[Sicherheit & Guardrails](07-production/05-security-guardrails/)** — Authentifizierung, Sandboxing, Injection-Abwehr
6. **[Fehlerbehandlung & Resilienz](07-production/06-error-handling-resilience/)** — Wiederholungen, Fallbacks, Graceful Degradation


## 🗂️ Struktur der Tutorials

Die Tutorials sind in **Module** (`01-foundations`, `02-effective-agents`) gegliedert, die von den Grundlagen zu fortgeschrittenen Konzepten aufbauen. Jedes Modul enthält nummerierte **Tutorials**, die aufeinander aufbauen. In jedem Tutorial-Ordner finden Sie:

- **Python-Skripte** ![Python](https://img.shields.io/badge/Python-3.11+-3776AB?logo=python&logoColor=white) – Eigenständige, ausführbare Beispiele, die Schlüsselkonzepte demonstrieren
- **README.md** – Ausführliche Erklärungen, Code-Walkthroughs und Lernziele

Sie können einzelne Skripte unabhängig erkunden oder dem vollständigen Lernpfad von Anfang bis Ende folgen. Jedes Modul endet mit einem ![🏆 capstone](https://img.shields.io/badge/🏆_capstone-blue)-Projekt, das alle Konzepte des Moduls zu einem einzigen, produktionsnahen Agenten verbindet.

## 📚 Begleitende Lektüre

Die Tutorials bringen Ihnen das Bauen bei. Unser [Substack](https://agenticloopsai.substack.com) vermittelt zuerst das mentale Modell – eine grundlegende Einführung, wie Agenten tatsächlich funktionieren, gefolgt von Analysen echter Produktions-Agenten, die Sie täglich nutzen. **Lesen Sie den Beitrag. Öffnen Sie das Tutorial. Bauen Sie das Muster nach.**

[**How Agents Work: The Patterns Behind the Magic**](https://agenticloopsai.substack.com/p/how-agents-work-the-patterns-behind) – der Kern-Agentic-Loop von Grund auf. Die vier Muster-Ebenen (One-Shot → Single-Tool → ReAct → Planning), die Rolle des System-Prompts als Verhaltensdesign und der Ralph Mode als äußere Schleife. Wenn Sie vor dem Öffnen des Repos nur einen Text lesen, lesen Sie diesen. Passt zu → `01-foundations`.

## 💜 Unterstützen Sie uns

Wenn Sie dieses Projekt nützlich finden, ziehen Sie in Betracht, uns zu unterstützen:

[![Sponsor](https://img.shields.io/badge/Sponsor-Support_Us-ea4aaa?logo=githubsponsors&logoColor=white)](https://github.com/sponsors/agenticloops-ai)
## 💬 Häufig gestellte Fragen (FAQ)

**Modul nicht gefunden?** Führen Sie `uv sync` im Lektionsverzeichnis aus.

**API-Fehler oder Authentifizierungsprobleme?** Sie benötigen API-Schlüssel von [Anthropic](https://console.anthropic.com/), [OpenAI](https://platform.openai.com/) oder beiden, je nachdem, welche Beispiele Sie ausführen. Details finden Sie in [SETUP.md](SETUP.md).


## ⚖️ Lizenz

Dieses Projekt steht unter der MIT-Lizenz – Details finden Sie in der Datei [LICENSE](LICENSE).
