<div align="center">
  <img src="assets/banner.jpg" alt="Awesome Harness Evolution" width="100%">
  <h1>Awesome Harness Evolution</h1>
  <p>Eine Leseliste über den Agenten-Harness und die Forschung, die ihn automatisiert.</p>
  <p>
    <a href="https://awesome.re"><img src="https://awesome.re/badge.svg" alt="Awesome"></a>
    <a href="LICENSE"><img src="https://img.shields.io/badge/License-CC0-lightgrey.svg" alt="License: CC0"></a>
    <a href="https://github.com/wannabeyourfriend/awesome-harness-evolution/stargazers"><img src="https://img.shields.io/github/stars/wannabeyourfriend/awesome-harness-evolution?style=social" alt="GitHub Stars"></a>
    <a href="https://github.com/wannabeyourfriend/awesome-harness-evolution/network/members"><img src="https://img.shields.io/github/forks/wannabeyourfriend/awesome-harness-evolution?style=social" alt="GitHub Forks"></a>
    <a href="https://github.com/wannabeyourfriend/awesome-harness-evolution/commits/main"><img src="https://img.shields.io/github/last-commit/wannabeyourfriend/awesome-harness-evolution" alt="Last Commit"></a>
  </p>
  <p>
    <a href="https://zdoc.app/de/wannabeyourfriend/awesome-harness-evolution">Deutsch</a> |
    <a href="https://zdoc.app/en/wannabeyourfriend/awesome-harness-evolution">English</a> |
    <a href="https://zdoc.app/es/wannabeyourfriend/awesome-harness-evolution">Español</a> |
    <a href="https://zdoc.app/fr/wannabeyourfriend/awesome-harness-evolution">Français</a> |
    <a href="https://zdoc.app/ja/wannabeyourfriend/awesome-harness-evolution">日本語</a> |
    <a href="https://zdoc.app/ko/wannabeyourfriend/awesome-harness-evolution">한국어</a> |
    <a href="https://zdoc.app/pt/wannabeyourfriend/awesome-harness-evolution">Português</a> |
    <a href="https://zdoc.app/ru/wannabeyourfriend/awesome-harness-evolution">Русский</a> |
    <a href="https://zdoc.app/zh/wannabeyourfriend/awesome-harness-evolution">中文</a>
  </p>
</div>

**Der Agenten-Harness** ist das Laufzeitgerüst rund um ein Sprachmodell: Prompt-Zusammenstellung, Werkzeugschnittstellen, Kontextverwaltung, Steuerungsschleife, Sub-Agenten-Orchestrierung, Speicher und Ausgabeparsing. Bei einem festgehaltenen Modell ist er oft der größere Hebel für die End-to-End-Leistung von Agenten; [Der Harness als Variable](#the-harness-as-a-variable) sammelt die Benchmarks, die das Modell festhalten und den Harness variieren. Bis 2025 wurde er nahezu vollständig von Hand entwickelt.

---

## Forschungszeitachse

<p align="center">
  <a href="assets/research-timeline.svg"><img src="assets/research-timeline.png" alt="Ausgewählte Forschung zur Harness-Evolution von 2022 bis September 2026, gruppiert nach Erst-Einreichungszeitraum und Forschungsrichtung" width="100%"></a>
</p>

<p align="center"><em>Zeitachse der Harness-Evolutionsforschung: Grundlagen, Training und Evaluation oben; Methoden der Harness-Evolution unten.</em></p>

<details>
<summary>Institutionslogos und Quellenhinweise</summary>

[Quellen der Paper-Zugehörigkeiten](assets/timeline-affiliations.json) · [Logo-Quellen](assets/institutions.json). Logos bleiben Eigentum ihrer jeweiligen Inhaber.

</details>

---

## Inhalt

- [🗺️ Forschungszeitachse](#research-timeline)
- [🏛️ Grundlagen](#foundations)
  - [♾️ Selbstreferenzielle Abstammungslinie](#self-referential-lineage)
- [🧬 Harness-Evolution](#harness-evolution)
  - [🔍 Ahead-of-Time-Suche & -Optimierung](#ahead-of-time-search--optimization)
  - [🔄 Testzeit- & Online-Evolution](#test-time--online-evolution)
  - [🌀 Meta-Harness & Rekursive Evolution](#meta-harness--recursive-evolution)
  - [🛠️ Reparatur, Diagnose & Attribution](#repair-diagnosis--attribution)
- [🔗 Modell–Harness-Koevolution](#modelharness-co-evolution)
- [🎓 Modelltraining für Harness-Engineering](#training-models-for-harness-engineering)
  - [✏️ Harness-Editier-Policies](#harness-editing-policies)
  - [🛠️ Harness-native RL-Infrastruktur](#harness-native-rl-infrastructure)
  - [⚖️ Gemeinsame Harness–Gewichts-Optimierung](#joint-harnessweight-optimization)
  - [🧭 Erlernte Orchestrierung & Topologie](#learned-orchestration--topology)
  - [🏗️ Automatisiertes Agentendesign & Scaffold-Umschreibung](#automated-agent-design--scaffold-rewriting)
- [🧩 Harness-Primitive](#harness-primitives)
  - [🔄 Agentenschleife & Steuerung](#agent-loop--control)
  - [📦 Kontextbereitstellung & -kompaktierung](#context-delivery--compaction)
  - [🧠 Speicher & Zustand](#memory--state)
  - [🔧 Werkzeugschnittstellen](#tool-interfaces)
  - [🔌 Skills](#skills)
  - [⚙️ Orchestrierung & Sub-Agenten](#orchestration--sub-agents)
- [📐 Architektur & Empirische Studien](#architecture--empirical-studies)
- [📊 Benchmarks & Evaluation](#benchmarks--evaluation)
  - [🔬 Der Harness als Variable](#the-harness-as-a-variable)
  - [🛠️ Harness-Engineering-Fähigkeit](#harness-engineering-capability)
  - [🧪 Agentische Aufgaben-Benchmarks](#agentic-task-benchmarks)
- [⚖️ Evidenz & Kritik](#evidence--critique)
- [🌍 Umgebungen & Umgebungsevolution](#environments--environment-evolution)
- [🏭 Reale Harnesses & Infrastruktur](#real-world-harnesses--infrastructure)
- [🔭 Übersichtsartikel](#surveys)
- [✍️ Positionspapiere & Technische Blogs](#position-papers--technical-blogs)
  - [📜 Gründungstexte](#founding-texts)
  - [🔧 Harness-Evolution in der Praxis](#harness-evolution-in-practice)
  - [🧱 Kontext- und Werkzeug-Engineering](#context-and-tool-engineering)
  - [📄 Positionspapiere](#position-papers)
- [📚 Verwandte Awesome-Listen](#related-awesome-lists)
- [🤝 Mitwirken](#contributing)
- [📄 Lizenz](#license)

---

## Grundlagen

Definitorische und genealogische Arbeiten: Was ein Harness *ist* und die Programme, die erstmals ihr eigenes Scaffolding verbessert haben.

1. What makes a harness a harness: necessary and sufficient conditions for an agent harness. [[Paper]](https://arxiv.org/abs/2606.10106) `arXiv 2026-06`
1. Harness Engineering: Anatomy, Architecture, and Evolution of Coding Agents — A Source-Code Study of Eleven Systems. [[Paper]](https://arxiv.org/abs/2609.00006) `arXiv 2026-09`
1. ReAct: Synergizing Reasoning and Acting in Language Models. [[Paper]](https://arxiv.org/abs/2210.03629) `arXiv 2022-10`
1. Self-Taught Optimizer (STOP): Recursively Self-Improving Code Generation. [[Paper]](https://arxiv.org/abs/2310.02304) `arXiv 2023-10`
1. Darwin Gödel Machine: Open-Ended Evolution of Self-Improving Agents. [[Paper]](https://arxiv.org/abs/2505.22954) `arXiv 2025-05`
1. Externalization in LLM Agents: A Unified Review of Memory, Skills, Protocols and Harness Engineering. [[Paper]](https://arxiv.org/abs/2604.08224) `arXiv 2026-04`
1. Code as Agent Harness. [[Paper]](https://arxiv.org/abs/2605.18747) `arXiv 2026-05`
1. Natural-Language Agent Harnesses. [[Paper]](https://arxiv.org/abs/2603.25723) `arXiv 2026-03`
1. Agents Learn Their Runtime: Interpreter Persistence as Training-Time Semantics. [[Paper]](https://arxiv.org/abs/2603.01209) `arXiv 2026-03`


<details>
<summary>Lektürenotizen — Autoren, Mechanismen und Evidenz</summary>

- **What makes a harness a harness: necessary and sufficient conditions for an agent harness** — Macedo, 2026-06. Stellt fest, dass „Harness“ polysem geworden ist (mal das ausgelieferte Produkt, mal das Evaluationsgerüst), und schlägt vier notwendige und hinreichende Elemente vor, geprüft an Claude Code, Codex CLI, Aider, Cline, OpenHands und SWE-agent. Der direkteste verfügbare Aufnahmetest.
- **Harness Engineering: Anatomy, Architecture, and Evolution of Coding Agents — A Source-Code Study of Eleven Systems** — Barbaste et al., 2026-09. Zerlegt elf produktive Coding-Agenten durch Reverse Engineering in eine gemeinsame Harness-Anatomie (Schleife, Werkzeuge, Kontextverwaltung, Sicherheitskontrollen, Orchestrierung, Erweiterungsschnittstellen). Die beste verfügbare empirische Fundierung dafür, was die *editierbare Oberfläche* tatsächlich ist, auf der jede Evolutionsmethode operieren muss.
- **ReAct: Synergizing Reasoning and Acting in Language Models** — Yao et al., 2022-10. Die Thought/Action/Observation-Schleife, die nahezu jeder Harness implementiert. Historische Einordnung: Diese Schleife ist das feste Substrat, das die Harness-Evolution heute editiert.
- **Self-Taught Optimizer (STOP): Recursively Self-Improving Code Generation** — Zelikman et al., 2023-10. Ein Scaffolding-Programm, das sein eigenes Scaffolding verbessert. Der früheste direkte Vorläufer der gesamten Linie.
- **Darwin Gödel Machine: Open-Ended Evolution of Self-Improving Agents** — Zhang et al., 2025-05. Archivbasierte offene Selbstmodifikation mit eingefrorenem Modell und selbsteditiertem Harness. Der am häufigsten zitierte Vorfahre der Harness-Evolution und die klarste Aussage, dass das selbstmodifizierte Artefakt das Scaffold und nicht die Gewichte ist.
- **Externalization in LLM Agents: A Unified Review of Memory, Skills, Protocols and Harness Engineering** — Zhou et al., 2026-04. Rahmt den Fortschritt von Agenten als Bewegung „von Gewichten über Kontext hin zu Harnesses“ und verortet Harness-Engineering neben Speicher, Skills und Protokollen als Externalisierungsachsen.
- **Code as Agent Harness** — Ning et al., 2026-05. Positioniert Code als operatives Substrat für Schlussfolgern, Handeln und Verifikation von Agenten statt bloß als Ausgabe, gegliedert in Schnittstelle → Mechanismen → Skalierung über geteilte Code-Artefakte. Das klarste Argument dafür, *warum* ausführbare Harnesses auf eine Weise evolvierbar sind, wie es reine Prompt-Scaffolds nicht sind.
- **Natural-Language Agent Harnesses** — Pan et al., 2026-03. Externalisiert Steuerungslogik als portierbare natürlichsprachliche Artefakte, die von einer gemeinsamen Laufzeitumgebung ausgeführt werden, sodass Harness-Designs inspiziert, versioniert und übertragen werden können, statt in maßgeschneidertem Controller-Code verborgen zu bleiben.
- **Agents Learn Their Runtime: Interpreter Persistence as Training-Time Semantics** — May et al., 2026-03. Kontrolliertes Experiment zur Isolation der Interpreter-Zustandspersistenz: Eine Fehlanpassung der Einsatzpersistenz an die Trainingszeit-Semantik des Modells führt entweder zu ~80 % Fehlern durch fehlende Variablen oder zu ~3,5× Token-Overhead. Ein Beleg dafür, dass manche Harness-Entscheidungen erlernte Semantik sind, die respektiert werden muss, und keine freien Parameter.

</details>

### Selbstreferenzielle Abstammungslinie

1. Language Agents as Optimizable Graphs. [[Paper]](https://arxiv.org/abs/2402.16823) `arXiv 2024-02`
1. Gödel Agent: A Self-Referential Agent Framework for Recursive Self-Improvement. [[Paper]](https://arxiv.org/abs/2410.04444) `arXiv 2024-10`
1. SGM: A Statistical Gödel Machine for Risk-Controlled Recursive Self-Modification. [[Paper]](https://arxiv.org/abs/2510.10232) `arXiv 2025-10`
1. The Red Queen Gödel Machine: Co-Evolving Agents and Their Evaluators. [[Paper]](https://arxiv.org/abs/2606.26294) `arXiv 2026-06`
1. Mendel Gödel Machine: Recursive Self-Improving Coding Agents via Comparative Evolution. [[Paper]](https://arxiv.org/abs/2608.07645) `arXiv 2026-08`


<details>
<summary>Lektürenotizen — Autoren, Mechanismen und Evidenz</summary>

- **Language Agents as Optimizable Graphs** — Zhuge et al., 2024-02. GPTSwarm modelliert Agenten als Berechnungsgraphen und optimiert Knoten-Prompts *sowie* Graphkonnektivität – der Ausgangspunkt dafür, Topologie als durchsuchbares Objekt zu behandeln.
- **Gödel Agent: A Self-Referential Agent Framework for Recursive Self-Improvement** — Yin et al., 2024-10. Agenten verändern ihre eigene Logik, gesteuert allein durch High-Level-Prompting, ohne vordefinierte Optimierungsroutine.
- **SGM: A Statistical Gödel Machine for Risk-Controlled Recursive Self-Modification** — Wu et al., 2025-10. Ersetzt Gödel-Maschinen-Beweise durch Konfidenztests und ein globales Fehlerbudget und lässt Selbsteditierungen nur zu, wenn Überlegenheit zertifiziert ist. Die formale Antwort auf „Wann ist eine Selbsteditierung sicher zu behalten?“.
- **The Red Queen Gödel Machine: Co-Evolving Agents and Their Evaluators** — Iacob et al., 2026-06. Greift die Annahme eines festen Verifizierers an, auf der jede andere Selbstverbesserungsschleife beruht, indem der Evaluator gemeinsam mit dem Agenten koevolviert. Enthält direkte Evidenz dafür, dass ein fester Reviewer zu großzügig akzeptiert.
- **Mendel Gödel Machine: Recursive Self-Improving Coding Agents via Comparative Evolution** — Liu et al., 2026-08. Ergänzt klonale Selbstmodifikation um Multi-Task-Mutation und Abstammungslinien-übergreifende Hybridisierung, mit Konvergenzbeweisen unter einer additiven Fitnesslandschaft.

</details>

---

## Harness-Evolution

### Ahead-of-Time-Suche & -Optimierung

Der Harness wird vor dem Einsatz durch Suche oder eine äußere Optimierungsschleife gefunden.

1. JIT-Agent: Scaling Harness Intelligence via Just-in-Time Harness Evolution. [[Paper]](https://arxiv.org/abs/2608.25593) `arXiv 2026-08`
1. Meta-Harness: End-to-End Optimization of Model Harnesses. [[Paper]](https://arxiv.org/abs/2603.28052) `arXiv 2026-03`
1. AutoHarness: improving LLM agents by automatically synthesizing a code harness. [[Paper]](https://arxiv.org/abs/2603.03329) `arXiv 2026-03`
1. Agentic Harness Engineering: Observability-Driven Automatic Evolution of Coding-Agent Harnesses. [[Paper]](https://arxiv.org/abs/2604.25850) `arXiv 2026-04`
1. HARBOR: Automated Harness Optimization. [[Paper]](https://arxiv.org/abs/2604.20938) `arXiv 2026-04`
1. HarnessCompass: Guiding Automatic Harness Evolution toward Generalizable and Effective Agent Harnesses. [[Paper]](https://arxiv.org/abs/2608.01918) `arXiv 2026-08`
1. StarHarness: Evolving Harnesses with Stratified Search for Enterprise Environments. [[Paper]](https://arxiv.org/abs/2608.24804) `arXiv 2026-08`
1. DarwinX: Evolving Agent Harnesses Through Natural Selection. [[Paper]](https://arxiv.org/abs/2608.07545) `arXiv 2026-08`
1. HarnessBank: Semantic Gene-Bank Search with Gated Verification for Agent-Harness Self-Evolution. [[Paper]](https://arxiv.org/abs/2607.13683) `arXiv 2026-07`
1. AutoSaddler: Automatic Harness Optimization with Durable Updates from Agent Execution Traces. [[Paper]](https://arxiv.org/abs/2608.23041) `arXiv 2026-08`
1. Ecdysis: Efficient and Effective Training of Runtime Harnesses for LLM Agents. [[Paper]](https://arxiv.org/abs/2609.11677) `arXiv 2026-09`
1. HarnessX: A Composable, Adaptive, and Evolvable Agent Harness Foundry. [[Paper]](https://arxiv.org/abs/2606.14249) `arXiv 2026-06`
1. Better Harnesses, Smaller Models: Building 90% Cheaper Agents via Automated Harness Adaptation. [[Paper]](https://arxiv.org/abs/2607.08938) `arXiv 2026-07`
1. Scaling Laws for Agent Harnesses via Effective Feedback Compute. [[Paper]](https://arxiv.org/abs/2605.29682) `arXiv 2026-05`
1. Verify Smarter, Evolve Further: Efficient Harness Evolution through Behavior-Aware Verification. [[Paper]](https://arxiv.org/abs/2608.27311) `arXiv 2026-08`
1. AutoRef: Harness Optimization for Agentic Multi-Reference Image Generation. [[Paper]](https://arxiv.org/abs/2609.35530) `arXiv 2026-09`


<details>
<summary>Lektürenotizen — Autoren, Mechanismen und Evidenz</summary>

- **JIT-Agent: Scaling Harness Intelligence via Just-in-Time Harness Evolution** — Zhang et al., 2026-08. Trainiert ein Harness-Modell darauf, aufgabenadaptive Harnesses dynamisch für beliebige handelsübliche agentische LLMs zu synthetisieren, und formalisiert den Harness als maschinell generierbares Artefakt unter einem festen Vier-Module-Protokoll. Berichtet Zuwächse auf DeepSearchQA, PinchBench und OdysseyBench sowie Harnesses, die mit ausgereiften Laufzeitumgebungen konkurrieren.
- **Meta-Harness: End-to-End Optimization of Model Harnesses** — Lee et al., 2026-03. Ein Optimierer der äußeren Schleife über den Code, der entscheidet, was gespeichert, abgerufen und dem Modell präsentiert wird – motiviert durch die Beobachtung, dass bestehende Textoptimierer Feedback für dieses Setting zu aggressiv komprimieren.
- **AutoHarness: improving LLM agents by automatically synthesizing a code harness** — Lou et al., 2026-03. Synthetisiert Laufzeit-Constraint-Code aus Tool-Schemata und Aufgabenspezifikationen, motiviert durch konkrete Fehlerdaten (78 % der Niederlagen von Gemini-2.5-Flash in einem Kaggle-GameArena-Schachwettbewerb beruhten auf illegalen Zügen). Verlagert die Constraint-Durchsetzung von statischer Schemavalidierung zu synthetisierten Code-Guards.
- **Agentic Harness Engineering: Observability-Driven Automatic Evolution of Coding-Agent Harnesses** — Lin et al., 2026-04. Eine geschlossene Schleife zur Evolution von Coding-Agent-Harnesses, die drei Hindernisse benennt, die Automatisierung erschweren: ein heterogener Aktionsraum über editierbare Komponenten hinweg, Trajektorien, die zu umfangreich für Schuldzuweisungen sind, und Editierungen, deren Effekt schwer zu isolieren ist. Observability ist die vorgeschlagene Antwort.
- **HARBOR: Automated Harness Optimization** — Sengupta & Wang, 2026-04. Argumentiert, dass Harness-Design (Kontextkompaktierung, Tool-Caching, semantischer Speicher, Trajektorienwiederverwendung, spekulative Tool-Vorhersage) ein erstklassiges ML-Problem ist, da der Harness bei Langhorizont-Agenten hinsichtlich Codezeilen und betrieblicher Komplexität dominiert.
- **HarnessCompass: Guiding Automatic Harness Evolution toward Generalizable and Effective Agent Harnesses** — Zhang et al., 2026-08. Identifiziert zwei Fehlermodi in der bestehenden automatischen Harness-Evolution (Overfitting auf die Evolutionsaufgaben und ausschließliche Abhängigkeit von trajektorienabgeleiteten Signalen) und ergänzt gezielte Führung dagegen.
- **StarHarness: Evolving Harnesses with Stratified Search for Enterprise Environments** — Esakkiraja et al., 2026-08. Stratifiziert die Suche nach Baseline-Fehlermodi und trennt strikt zwischen für den Proposer sichtbaren, für den Proposer unsichtbaren und zurückgehaltenen (Held-out) Aufgabensätzen bei festen Modellgewichten. Die strengste Train/Held-out-Trennung in dieser Linie.
- **DarwinX: Evolving Agent Harnesses Through Natural Selection** — Zhang et al., 2026-08. Populationsbasierte statt einliniger Harness-Suche mit einem Preserve-and-Extend-Vertrag und einem Rekombinationsarchiv. Ausdrücklich motiviert durch die Lücke zwischen Proxy-Scores innerhalb der Schleife und Held-out-Leistung.
- **HarnessBank: Semantic Gene-Bank Search with Gated Verification for Agent-Harness Self-Evolution** — Luo et al., 2026-07. Behandelt Harness-Evolution als Retrieval-plus-Verifikation: eine wiederverwendbare Bank von Harness-Editierungen mit gegateter Verifikation statt in jeder Runde neu vorzuschlagen.
- **AutoSaddler: Automatic Harness Optimization with Durable Updates from Agent Execution Traces** — Park et al., 2026-08. Rahmt Harness-Verbesserung als Offline-Lernen über Mini-Batches von Fehlschlägen (Trace-Diagnose, strukturierte Code-Patches, validierungsgegatete Auswahl), sodass Updates dauerhaft statt reaktiv sind.
- **Ecdysis: Efficient and Effective Training of Runtime Harnesses for LLM Agents** — Yue et al., 2026-09. Nutzt Batch-Aggregation instanzübergreifender Fehlschläge, um modellspezifische Defizite von Harness-seitigen zu trennen – genau das Attributionsproblem, vor dem jeder Harness-Trainer steht.
- **HarnessX: A Composable, Adaptive, and Evolvable Agent Harness Foundry** — Chen et al., 2026-06. Eher eine Foundry als eine Einzelmethode: Komposition plus Adaption plus Evolution, ausgerichtet auf die Situation, in der jedes neue Modell oder jede neue Aufgabe noch maßgeschneidertes Scaffolding erfordert und Ausführungsspuren selten zurück in Verbesserungen destilliert werden.
- **Better Harnesses, Smaller Models: Building 90% Cheaper Agents via Automated Harness Adaptation** — Yang et al., 2026-07. Ordnet Fehlermodi Strategien zur Harness-Adaption zu und zielt auf Kosten statt Spitzen-Genauigkeit. Der stärkste kostenseitige Beleg dafür, dass die Harness-Wahl Modellskalierung teilweise ersetzen kann.
- **Scaling Laws for Agent Harnesses via Effective Feedback Compute** — Zhang et al., 2026-05. Argumentiert, dass roher Testzeit-Aufwand nützliches Feedback nicht von redundanter Interaktion unterscheiden kann, und schlägt effektive Feedback-Rechenleistung als messbare Größe vor.
- **Verify Smarter, Evolve Further: Efficient Harness Evolution through Behavior-Aware Verification** — Xu et al., 2026-08. Zielt auf den zentralen Rechenengpass des Feldes: die Kosten der Verifikation von Kandidaten-Harness-Editierungen.
- **AutoRef: Harness Optimization for Agentic Multi-Reference Image Generation** — Oshima et al., 2026-09. Statt Bildgeneratoren neu zu trainieren, optimiert AutoRef automatisch den Agenten-Harness um sie herum. Durch Verbesserung von Prompting, vielfältigem Entwerfen, Fehlerdiagnose, Revision und Auswahl steigert es die Multi-Referenz-Generierung bei eingefrorenen Modellen erheblich.
</details>

### Testzeit- & Online-Evolution

1. TTHE: Test-Time Harness Evolution. [[Paper]](https://arxiv.org/abs/2607.08124) `arXiv 2026-07`
1. Adaptive Auto-Harness: Sustained Self-Improvement for Agentic System Deployment on Open-Ended Task Streams. [[Paper]](https://arxiv.org/abs/2606.01770) `arXiv 2026-06`
1. Self-Harness: Harnesses That Improve Themselves. [[Paper]](https://arxiv.org/abs/2606.09498) `arXiv 2026-06`
1. Evolving Agents in the Dark: Retrospective Harness Optimization via Self-Preference. [[Paper]](https://arxiv.org/abs/2606.05922) `arXiv 2026-06`
1. EvolveNet: Collaborative Harness Evolution for Agent Self-Improvement. [[Paper]](https://arxiv.org/abs/2608.04968) `arXiv 2026-08`
1. Hierarchical Self-Improvement: A Framework for Task-Specific Evolvable Agent Harnesses. [[Paper]](https://arxiv.org/abs/2608.08466) `arXiv 2026-08`
1. Continual Harness: Online Adaptation for Self-Improving Foundation Agents. [[Paper]](https://arxiv.org/abs/2605.09998) `arXiv 2026-05`
1. Adapting the Interface, Not the Model: Runtime Harness Adaptation for Deterministic LLM Agents. [[Paper]](https://arxiv.org/abs/2605.22166) `arXiv 2026-05`
1. Learning to Control LLM Agent Harnesses with Offline Reinforcement Learning. [[Paper]](https://arxiv.org/abs/2607.05458) `arXiv 2026-07`
1. PILOT in the Loop: Live Self-Improvement for Long-Horizon Agents. [[Paper]](https://arxiv.org/abs/2608.26530) `arXiv 2026-08`
1. Recursive Experiential-Working Memory Evolution for Long-Horizon Agent Harnesses. [[Paper]](https://arxiv.org/abs/2608.24876) `arXiv 2026-08`
1. Harness Continual Learning: Continual Adaptation Beyond Model Parameters. [[Paper]](https://arxiv.org/abs/2608.19013) `arXiv 2026-08`
1. Living-Harness Is an Interactive-Agent Evolver. [[Paper]](https://arxiv.org/abs/2607.26598) `arXiv 2026-07`
1. EvoUndo: Recoverability-Constrained Self-Evolution for LLM Agent Harnesses. [[Paper]](https://arxiv.org/abs/2608.28363) `arXiv 2026-08`
1. DemoEvolve: Overcoming Sparse Feedback in Agentic Harness Evolution with Demonstrations. [[Paper]](https://arxiv.org/abs/2605.24539) `arXiv 2026-05`
1. DREvo: Distilling Recalibrated Historical Experience for Harness Self-Evolution. [[Paper]](https://arxiv.org/abs/2607.26722) `arXiv 2026-07`
1. HarnessEvolve: Learning from Reference Trajectories for Reliable Agent Self-Evolution. [[Paper]](https://arxiv.org/abs/2609.00829) `arXiv 2026-09`
1. RobustSGPO: Search-Space Control for Agent Harness Evolution. [[Paper]](https://arxiv.org/abs/2609.09646) `arXiv 2026-09`
1. From General Agents to RCA Experts: A Self-Evolving Harness for Root Cause Analysis. [[Paper]](https://arxiv.org/abs/2608.25661) `arXiv 2026-08`


<details>
<summary>Lektürenotizen — Autoren, Mechanismen und Evidenz</summary>

- **TTHE: Test-Time Harness Evolution** — Nie et al., 2026-07. Argumentiert, dass das Optimieren und Einfrieren eines Harness vor dem Einsatz die Anpassungsfähigkeit einschränkt, und evolviert den ausführbaren Harness zur Testzeit. Eine der klarsten Darstellungen der Trennung zwischen AOT und Testzeit.
- **Adaptive Auto-Harness: Sustained Self-Improvement for Agentic System Deployment on Open-Ended Task Streams** — Liu et al., 2026-06. Weist darauf hin, dass Auto-Harness-Systeme wie A-Evolve, GEPA und Meta-Harness auf festen Offline-Benchmarks evaluiert werden, während reale Einsätze offene Aufgabenströme mit wachsenden Historien und heterogenen Anforderungen mit sich bringen.
- **Self-Harness: Harnesses That Improve Themselves** — Zhang et al., 2026-06. Führt eine iterative Schleife aus Schwachstellenanalyse → Harness-Vorschlag → Vorschlagsvalidierung ohne menschlichen Ingenieur und ohne stärkeren überwachenden Agenten aus, motiviert durch die Tatsache, dass effektives Harness-Design modellspezifisch ist und daher nicht manuell skaliert.
- **Evolving Agents in the Dark: Retrospective Harness Optimization via Self-Preference** — Pan et al., 2026-06. Verzichtet auf das Ground-Truth-Validierungsset, das nahezu jede Harness-Optimierungsmethode voraussetzt, und nutzt stattdessen Selbstpräferenz über retrospektive Trajektorien. Relevant überall dort, wo keine gelabelten Daten für die Zielaufgabe existieren.
- **EvolveNet: Collaborative Harness Evolution for Agent Self-Improvement** — Nie et al., 2026-08. Hinterfragt die Annahme, dass alle Ausführungserfahrungen zu einem einzigen Optimierer geleitet werden sollten, und evolviert stattdessen ein Netzwerk von Harnesses kollaborativ.
- **Hierarchical Self-Improvement: A Framework for Task-Specific Evolvable Agent Harnesses** — Zhou, 2026-08. Gibt jeder Aufgabenfamilie einen eigenen Harness, der über eine feste Injektionsnaht im laufenden Betrieb ausgetauscht und anhand von Umgebungsfeedback umgeschrieben wird, bei durchgehend eingefrorenem Modell.
- **Continual Harness: Online Adaptation for Self-Improving Foundation Agents** — Karten et al., 2026-05. Reset-freie Online-Harness-Adaption *innerhalb einer einzigen Episode* für verkörperte Agenten unter langhorizontiger partieller Beobachtbarkeit. Das klarste Papier für „während des Laufs statt zwischen Läufen anpassen“.
- **Adapting the Interface, Not the Model: Runtime Harness Adaptation for Deterministic LLM Agents** — Xu et al., 2026-05. Positioniert Laufzeit-Schnittstellenadaption als günstigere Ergänzung zu modellzentriertem Agententraining.
- **Learning to Control LLM Agent Harnesses with Offline Reinforcement Learning** — Yi & Song, 2026-07. Formalisiert den Harness-Betrieb als Harness-MDP mit endlichem Horizont, bei dem ein leichtgewichtiger Controller strukturelle Ausführungsaktionen wählt, während das LLM eingefroren bleibt. Die expliziteste kontrolltheoretische Rahmung des Harness-Betriebs.
- **PILOT in the Loop: Live Self-Improvement for Long-Horizon Agents** — Xiao et al., 2026-08. Verbessert sich aus Erfahrungen während der Ausführung statt erst nach Episodenende.
- **Recursive Experiential-Working Memory Evolution for Long-Horizon Agent Harnesses** — Yu et al., 2026-08. Zielt speziell auf die Speicher- und Kontextverwaltungskomponente, motiviert durch wachsende Historien, die den Aufgabenzustand verschleiern und Skill-Aufrufe fehlleiten.
- **Harness Continual Learning: Continual Adaptation Beyond Model Parameters** — Kang et al., 2026-08. Rahmt kontinuierliches Lernen neu als Prozess, der im Harness statt in den Gewichten stattfindet. Ein nützlicher konzeptioneller Anker für die gesamte Liste.
- **Living-Harness Is an Interactive-Agent Evolver** — Du et al., 2026-07. Adressiert die Beobachtung, dass Fehlschläge nach Episoden wiederkehren, weil Erfahrung nicht in den Harness zurückfließt, und macht Evolution kontinuierlich statt rundenbasiert.
- **EvoUndo: Recoverability-Constrained Self-Evolution for LLM Agent Harnesses** — Sah et al., 2026-08. Fügt Wiederherstellbarkeitsbeschränkungen hinzu, sodass schädliche Harness-Editierungen rückgängig gemacht werden können – die Sicherheitsperspektive derselben Schleife.
- **DemoEvolve: Overcoming Sparse Feedback in Agentic Harness Evolution with Demonstrations** — Che et al., 2026-05. Untersucht Harness-Evolution als stichprobeneffiziente schnelle Adaption und speist Demonstrationen ein, um spärliches skalares Feedback zu bewältigen.
- **DREvo: Distilling Recalibrated Historical Experience for Harness Self-Evolution** — Guo et al., 2026-07. Komprimiert und rekalibriert historische Erfahrung statt sie roh abzuspielen – ein Gegenpunkt zum Standard „jeden Trace im Dateisystem behalten“.
- **HarnessEvolve: Learning from Reference Trajectories for Reliable Agent Self-Evolution** — Jiang et al., 2026-09. Verankert Harness-Editierungen in Referenztrajektorien und adressiert unzuverlässige, unbegründete Editierungen, die Selbstevolutionsschleifen plagen.
- **RobustSGPO: Search-Space Control for Agent Harness Evolution** — Zhao et al., 2026-09. Beschränkt den *Suchraum* statt der Vorschlags-Policy und lässt Editierumfang und Operationswahl weniger unbeschränkt als semantische Gradientenoptimierung.
- **From General Agents to RCA Experts: A Self-Evolving Harness for Root Cause Analysis** — Huang et al., 2026-08. Eine Produktionsdomänen-Vertikale: ein selbstevolvierender Harness für die Ursachenanalyse, bei dem der allgemeine Agent durch Evolution seines Harness statt seiner Gewichte spezialisiert wird.

</details>

### Meta-Harness & Rekursive Evolution

Die Evolutionsschleife selbst wird zum Objekt der Optimierung.

1. The Last Harness You'll Ever Build. [[Paper]](https://arxiv.org/abs/2604.21003) `arXiv 2026-04`
1. SKIMIX: Multi-Agent Harness-Time Scaling with Skill Mixture for Dynamic Harness Engineering. [[Paper]](https://arxiv.org/abs/2607.27994) `arXiv 2026-07`
1. Harness Handbook: Making Evolving Agent Harnesses Readable,Navigable, and Editable. [[Paper]](https://arxiv.org/abs/2607.13285) `arXiv 2026-07`
1. AutoDesign: Meta-Harness Optimization for Long-Horizon Agentic Design. [[Paper]](https://arxiv.org/abs/2608.13560) `arXiv 2026-08`
1. MOSS: Self-Evolution through Source-Level Rewriting in Autonomous Agent Systems. [[Paper]](https://arxiv.org/abs/2605.22794) `arXiv 2026-05`


<details>
<summary>Lektürenotizen — Autoren, Mechanismen und Evidenz</summary>

- **The Last Harness You'll Ever Build** — Seong et al., 2026-04. Verschachtelt eine innere Harness-Evolutionsschleife in einer äußeren Meta-Evolutionsschleife. Die klarste Aussage der rekursiven Rahmung und das Papier, das am direktesten die Kritik „Zinst sich das tatsächlich auf?“ herausfordert.
- **SKIMIX: Multi-Agent Harness-Time Scaling with Skill Mixture for Dynamic Harness Engineering** — Luo, 2026-07. Rahmt Harness-Engineering als Testzeit-Skalierungsproblem mit einer Skill-Mischung über mehrere editierende Agenten hinweg.
- **Harness Handbook: Making Evolving Agent Harnesses Readable,Navigable, and Editable** — Wang et al., 2026-07. Behandelt die *Lesbarkeit* des Harness als Engpass für automatisches Editieren und ergänzt damit den Observability-Ansatz.
- **AutoDesign: Meta-Harness Optimization for Long-Horizon Agentic Design** — Luo et al., 2026-08. Erweitert Meta-Harness-Optimierung über Coding und QA hinaus auf langhorizontige multimodale Designaufgaben.
- **MOSS: Self-Evolution through Source-Level Rewriting in Autonomous Agent Systems** — Cai et al., 2026-05. Schreibt das gesamte Agentensystem auf Quellcode-Ebene um, mit der Begründung, dass eingesetzte agentische Systeme sonst statisch bleiben und wiederkehrende Fehlschläge bestehen bleiben, bis ein Mensch ein Update ausliefert.

</details>

### Reparatur, Diagnose & Attribution

Evolvierte Harnesses gehen kaputt. Bevor man einen reparieren kann, muss man wissen, was kaputt ist.

1. From Failed Trajectories to Reliable LLM Agents: Diagnosing and Repairing Harness Flaws. [[Paper]](https://arxiv.org/abs/2606.06324) `arXiv 2026-06`
1. Harness-R1: Learning to Edit Executable Runtime Harnesses from Agent Failure Trajectories. [[Paper]](https://arxiv.org/abs/2608.02276) `arXiv 2026-08`
1. Model or Harness? An Interaction-Centric Taxonomy for Localizing Agent Failures. [[Paper]](https://arxiv.org/abs/2607.28802) `arXiv 2026-07`
1. Don't Blame the Large Language Model: How Agent Harness Evolution Shapes Coding Agent Quality. [[Paper]](https://arxiv.org/abs/2607.03691) `arXiv 2026-07`


<details>
<summary>Lektürenotizen — Autoren, Mechanismen und Evidenz</summary>

- **From Failed Trajectories to Reliable LLM Agents: Diagnosing and Repairing Harness Flaws** — Chen et al., 2026-06. Erstellt eine harness-bewusste Trace-Repräsentation, die Laufzeitschritte mit den Artefakten verknüpft, die sie geformt haben, und wendet dann bereichsbeschränkte Reparaturoperatoren mit regressionsbewusster Validierung an. Argumentiert, bestehende Methoden modifizierten den Harness, ohne vorher zu diagnostizieren, welche Komponente fehlerhaft ist.
- **Harness-R1: Learning to Edit Executable Runtime Harnesses from Agent Failure Trajectories** — Shao et al., 2026-08. Fehlerkonditioniertes, lebenszyklusbewusstes Harness-Editieren: Das Modell lernt, den ausführbaren Harness aus den von ihm erzeugten Fehlschlägen heraus zu editieren. Das klarste Beispiel für *Training* statt Prompting eines Harness-Ingenieurs.
- **Model or Harness? An Interaction-Centric Taxonomy for Localizing Agent Failures** — Raj et al., 2026-07. Attributionstaxonomie zur Entscheidung, ob ein Fehlschlag dem Modell oder dem Harness zuzuschreiben ist – die Diagnoseschicht, von der die gesamte Evolutionsschleife abhängt.
- **Don't Blame the Large Language Model: How Agent Harness Evolution Shapes Coding Agent Quality** — Sghaier et al., 2026-07. Empirische Studie, die quantifiziert, wie viel Qualitätsvarianz bei Coding-Agenten vom Harness statt vom Modell getrieben wird. Zusammen mit dem Kritikabschnitt lesen.

</details>

---

## Modell–Harness-Koevolution

Arbeiten, die sich weigern, das Modell festzuhalten. Der Harness wird zu einem Trainingszeit-Objekt, weil er bestimmt, aus welchen Trajektorien das Modell lernt.

1. Recursive Harness Self-Improvement. [[Paper]](https://arxiv.org/abs/2607.15524) `arXiv 2026-07`
1. WHALE: A Simple Recipe for Joint Harness-Weight Optimization. [[Paper]](https://arxiv.org/abs/2609.00196) `arXiv 2026-09`
1. HarnessForge: Joint Harness and Policy Evolution for Adaptive Agent Systems. [[Paper]](https://arxiv.org/abs/2606.01779) `arXiv 2026-06`
1. HELIX: Model-Harness Co-evolution for Recursive Self-Improvement. [[Paper]](https://arxiv.org/abs/2608.13951) `arXiv 2026-08`
1. Co-Evolving Harnesses and Models: On-Policy Correction Helps Weaker Models Catch Up Where Imitation Fails. [[Paper]](https://arxiv.org/abs/2609.09134) `arXiv 2026-09`
1. SafeEvolve: Harness-Policy Co-Evolution from Agent Experience for Safety Alignment. [[Paper]](https://arxiv.org/abs/2609.02786) `arXiv 2026-09`
1. Harnesses for Inference-Time Alignment over Execution Trajectories. [[Paper]](https://arxiv.org/abs/2605.21516) `arXiv 2026-05`
1. Ornith-1.0: Self-Scaffolding LLMs for Agentic Coding. [[Blog]](https://ornith.ai/ornith_1_0.html) `Blog 2026-06`
1. Ornith-1.5: From Self-Scaffolding to Self-Improvement. [[Blog]](https://ornith.ai/ornith_1_5.html) `Blog 2026-08`


<details>
<summary>Lektürenotizen — Autoren, Mechanismen und Evidenz</summary>

- **Recursive Harness Self-Improvement** — Lee et al., 2026-07. Führt Harness-in-the-Loop-Lernen ein: Harnesses sind datenerzeugende Komponenten, deren Trajektorien künftige Foundation Models prägen, daher sollten sie sowohl auf Trajektorienqualität als auch auf unmittelbare Leistung optimiert werden.
- **WHALE: A Simple Recipe for Joint Harness-Weight Optimization** — Kim et al., 2026-09. Optimiert Harness und Modellgewichte gemeinsam mit der Begründung, dass isolierte Optimierung einer Seite Leistung ungenutzt lässt. Teilt Autoren mit Meta-Harness und positioniert es als Nachfolgerichtung.
- **HarnessForge: Joint Harness and Policy Evolution for Adaptive Agent Systems** — Chen et al., 2026-06. Evolviert Harness und Policy gemeinsam, berichtet Gewinne gegenüber reinen Harness- und reinen Policy-Baselines und argumentiert, dass Harness–Policy-Kompatibilität selbst wesentlich ist.
- **HELIX: Model-Harness Co-evolution for Recursive Self-Improvement** — Fan & Huang, 2026-08. Koevolution ausdrücklich als rekursive Selbstverbesserung gerahmt.
- **Co-Evolving Harnesses and Models: On-Policy Correction Helps Weaker Models Catch Up Where Imitation Fails** — Yu et al., 2026-09. Stellt fest, dass On-Policy-Korrektur in der Harness-Koevolution überproportional schwächeren Modellen hilft – ein Ergebnis mit Skalierungsgesetz-Charakter für die Harness-Achse.
- **SafeEvolve: Harness-Policy Co-Evolution from Agent Experience for Safety Alignment** — Mao et al., 2026-09. Koevolution mit einem Safety-Alignment-Ziel, wobei angemerkt wird, dass Koevolution neue Risiken sowohl im Modell als auch im Harness offenlegt.
- **Harnesses for Inference-Time Alignment over Execution Trajectories** — Wang et al., 2026-05. Verbindet Harness-Design mit Inferenzzeit-Alignment über Ausführungstrajektorien und behandelt den Harness als den Mechanismus, der Langhorizont-Verhalten ausgerichtet hält.
- **Ornith-1.0: Self-Scaffolding LLMs for Agentic Coding** — Ornith Team, 2026-06. Open-Weight-Modelle für agentisches Coding (9B/31B Dense, 35B/397B MoE), die das Scaffold als lernbares, mit der Policy koevolvierendes Objekt behandeln: Jeder RL-Schritt schlägt ein verfeinertes Scaffold vor, konditioniert auf die Aufgabe und das zuvor dafür genutzte Scaffold, generiert eine Lösung unter diesem Scaffold und propagiert die Rollout-Belohnung zurück an beide Stufen. Trainiert mit staleness-gewichteter Token-Level-GRPO über asynchrone Pipeline-Rollouts, wobei Scaffold-Level-Reward-Hacking durch drei Schichten abgewehrt wird: eine unveränderliche äußere Vertrauensgrenze über Umgebung, Tool-Oberfläche und Testisolation; einen deterministischen Monitor, der Grenzverletzungen nullt und aus dem Advantage entfernt; sowie ein eingefrorener LLM-Judge als Veto über dem Verifier. Herstellerangaben bei Veröffentlichung: 397B bei 77,5 auf Terminal-Bench 2.1 und 82,4 auf SWE-bench Verified.
- **Ornith-1.5: From Self-Scaffolding to Self-Improvement** — Ornith Team, 2026-08. Erweitert Ornith-1.0, indem auch die Trainingsaufgaben generiert werden: Jeder Zyklus schlägt eine Aufgabe jenseits der aktuellen Frontier vor, baut ein aufgabenspezifisches Scaffold und führt Lösungs-Rollouts durch, wobei alle drei Stufen per GRPO unter separaten Belohnungen optimiert werden. Die Aufgabenbelohnung multipliziert Validität (ein hartes Gate — eine ungültige Aufgabe erhält null Punkte), Frontier-Schwierigkeit (eine Gaußkurve über die Rollout-Erfolgsrate, Zielwert 0,2) und Neuheit gegenüber einem Puffer früherer Aufgaben; die Harness-Belohnung multipliziert Aufgabenausrichtung, Belohnungstreue und Hack-Resistenz. Herstellerangaben: 397B bei 86,1 auf Terminal-Bench 2.1 und 56,0 auf DeepSWE, gegenüber 8,0 auf DeepSWE für das 1.0-Modell derselben Größe.

</details>

---
## Modelltraining für Harness-Engineering

### Harness-Editier-Policies

Der Aktionsraum des Modells *ist* die Modifikation des Harness.

1. **Harness-R1** — Shao et al., 2026-08. Vollständig aufgeführt unter [Reparatur, Diagnose & Attribution](#repair-diagnosis--attribution); der klarste Fall eines Modells, das darauf trainiert wurde, ausführbare Harnesses anhand eigener Fehlschläge zu editieren.
1. EvoHarness-RL: Learning Self-Evolving Runtime Harness for Long-Horizon LLM Agents. [[Paper]](https://arxiv.org/abs/2608.05446) `arXiv 2026-08`
1. Harness-Aware Self-Evolving: Co-Evolving Model Weights, Harness, and Task Solutions. [[Paper]](https://arxiv.org/abs/2607.03935) `arXiv 2026-07`
1. ToolSelf: Unifying Task Execution and Self-Reconfiguration via Tool-Driven Emergent Adaptation. [[Paper]](https://arxiv.org/abs/2602.07883) `arXiv 2026-02`
1. SkillMaster: Toward Autonomous Skill Mastery in LLM Agents. [[Paper]](https://arxiv.org/abs/2605.08693) `arXiv 2026-05`
1. PATS: Policy-Aware Training Scaffolding for Agentic Reinforcement Learning. [[Paper]](https://arxiv.org/abs/2607.21419) `arXiv 2026-07`
1. ExecCritic: Learn to Test, Test to Improve for Coding Agents. [[Paper]](https://arxiv.org/abs/2609.09133) `arXiv 2026-09`


<details>
<summary>Lektürenotizen — Autoren, Mechanismen und Evidenz</summary>

- **EvoHarness-RL: Learning Self-Evolving Runtime Harness for Long-Horizon LLM Agents** — Ning et al., 2026-08. Zwei Phasen: Überwachtes Harness-Fine-Tuning vermittelt den Harness-Aktionsraum, anschließend lernt kostenbewusstes GRPO, *wann* der Zustand des Agenten gelesen, aktualisiert und konsolidiert werden soll. Dokumentiert bemerkenswerterweise „Harness-Annealing“, bei dem wiederkehrende Harness-Muster wieder in die Gewichte absorbiert werden – ein konkreter Mechanismus für das Koevolutionsargument.
- **Harness-Aware Self-Evolving: Co-Evolving Model Weights, Harness, and Task Solutions** — Luo et al., 2026-07. Agentisches RL, bei dem ein Modell in einem einzigen Multi-Turn-Aktionsraum entweder die Aufgabe löst oder Harness-Komponenten editiert. Der direkteste Versuch, Harness-Editierung zu einer RL-Aktion statt zu einer separaten Pipeline zu machen.
- **ToolSelf: Unifying Task Execution and Self-Reconfiguration via Tool-Driven Emergent Adaptation** — Zhou et al., 2026-02. Abstrahiert Laufzeit-Konfigurationsänderungen (Unterziele, Werkzeugkästen, Kontextverwaltungsmodi) als Werkzeug im eigenen Aktionsraum der Policy, trainiert mit Rejection-Sampling-SFT und anschließendem Trajektorien-RL.
- **SkillMaster: Toward Autonomous Skill Mastery in LLM Agents** — Yang et al., 2026-05. Trainiert Agenten darauf, eigene Skills zu erstellen, zu verfeinern und auszuwählen, mit getrennten Advantage-Schätzungen für Aufgabenlösungs- und Skill-*Editier*-Entscheidungen.
- **PATS: Policy-Aware Training Scaffolding for Agentic Reinforcement Learning** — Shi et al., 2026-07. Das *Trainings*-Scaffold passt sich online anhand von Policy-Erfolgsstatistiken an und wird bewusst außerhalb des differenzierbaren Ziels gehalten. Ein seltener Fall, in dem das Scaffold während des Trainings statt während des Einsatzes evolviert.
- **ExecCritic: Learn to Test, Test to Improve for Coding Agents** — Tao et al., 2026-09. Trainiert zwei Scaffold-Rollen getrennt (einen Test-Agenten, der repo-native Tests schreibt, und einen Repair-Agenten, der Code editiert) mit einem Fail-Closed-Harness, der die Tests einfriert, sodass der Agent seine eigene Verifikation nicht aufweichen kann.

</details>

### Harness-native RL-Infrastruktur

Training *innerhalb* genau des Harness, mit dem der Agent tatsächlich eingesetzt wird, statt in einer maßgeschneiderten Umgebung, die nichts mit ihm gemein hat.

1. Agent Lightning v1.0: Towards Harnessed Agentic RL. [[Paper]](https://arxiv.org/abs/2608.17528) `arXiv 2026-08`
1. OpenForgeRL: Train Harness-native Agents in Any Environment. [[Paper]](https://arxiv.org/abs/2607.21557) `arXiv 2026-07`
1. LEGO-RL: Harness-Native Reinforcement Learning for Coding Agents. [[Paper]](https://arxiv.org/abs/2608.17393) `arXiv 2026-08`
1. ClawGym II: Exploring Black-Box RL on Agent Harness. [[Paper]](https://arxiv.org/abs/2608.16798) `arXiv 2026-08`


<details>
<summary>Lektürenotizen — Autoren, Mechanismen und Evidenz</summary>

- **Agent Lightning v1.0: Towards Harnessed Agentic RL** — He et al., 2026-08. Benennt und formalisiert „Harnessed Agentic RL“: Der Einsatz-Harness besitzt die Interaktionsschleife, und nur LLM-Request-Response-Paare erreichen den Trainer.
- **OpenForgeRL: Train Harness-native Agents in Any Environment** — Yu et al., 2026-07. Kombiniert jeden Harness mit jeder Umgebung für RL und berichtet, dass die Wahl des Harness die *Lernbarkeit* stark prägt: Manche Harnesses erweisen sich als weit schwerer trainierbar als andere.
- **LEGO-RL: Harness-Native Reinforcement Learning for Coding Agents** — Du et al., 2026-08. In-Process-LLM-Proxying plus Sandbox-Orchestrierung für das Training direkt in nativen Coding-Harnesses.
- **ClawGym II: Exploring Black-Box RL on Agent Harness** — Song et al., 2026-08. Black-Box-RL über nicht modifizierbare Harnesses mit Präfixbaum-Trajektorienrekonstruktion, um die Tatsache zu umgehen, dass produktive Harnesses geschlossen sind.

</details>

### Gemeinsame Harness–Gewichts-Optimierung

Die Weigerung, eine der beiden Seiten festzuhalten.

1. **WHALE: A Simple Recipe for Joint Harness-Weight Optimization** — Kim et al., 2026-09. Vollständig aufgeführt unter [Modell–Harness-Koevolution](#modelharness-co-evolution).
1. SIA: Self Improving AI with Harness & Weight Updates. [[Paper]](https://arxiv.org/abs/2605.27276) `arXiv 2026-05`
1. MetaRSI / RSI2: A Meta-Recursive Self-Improving System for Recursive Self-Improving Systems Themselves. [[Paper]](https://arxiv.org/abs/2609.06396) `arXiv 2026-09`
1. In-the-Flow Agentic System Optimization for Effective Planning and Tool Use. [[Paper]](https://arxiv.org/abs/2510.05592) `arXiv 2025-10`


<details>
<summary>Lektürenotizen — Autoren, Mechanismen und Evidenz</summary>

- **SIA: Self Improving AI with Harness & Weight Updates** — Hebbar et al., 2026-05. Überbrückt ausdrücklich die beiden Silos: Ein Feedback-Agent schreibt das Scaffold um *und* wählt aus, welche RL-Methode die Gewichte aktualisiert, wobei die kombinierte Schleife reine Scaffold-Methoden übertrifft. Warnt vor gekoppeltem koevolutionärem Goodharting.
- **MetaRSI / RSI2: A Meta-Recursive Self-Improving System for Recursive Self-Improving Systems Themselves** — Tan et al., 2026-09. Plant drei typisierte Operatoren in einer Schleife (Daten, Harness und Modell) ohne externen Lehrer, wobei das Zielmodell jede Rolle übernimmt.
- **In-the-Flow Agentic System Optimization for Effective Planning and Tool Use** — Li et al., 2025-10. Trainiert nur den Planer in einem Vier-Module-System und sendet ein einziges trajektorienweites Ergebnis an jeden Zug. Bemerkenswertes negatives Ergebnis: Offline-SFT kollabierte dort, wo In-the-Flow-RL sich verbesserte.

</details>

### Erlernte Orchestrierung & Topologie

Der Orchestrator wird als eigenständige Komponente optimiert.

1. AgentConductor: Topology Evolution for Multi-Agent Competition-Level Code Generation. [[Paper]](https://arxiv.org/abs/2602.17100) `arXiv 2026-02`
1. EASy: Towards Efficient LLM-Based Agentic System. [[Paper]](https://arxiv.org/abs/2608.04588) `arXiv 2026-08`
1. Youtu-Agent: Scaling Agent Productivity with Automated Generation and Hybrid Policy Optimization. [[Paper]](https://arxiv.org/abs/2512.24615) `arXiv 2025-12`
1. Sakana Fugu Technical Report. [[Paper]](https://arxiv.org/abs/2606.21228) `arXiv 2026-06`
1. Kernel-Smith: A Unified Recipe for Evolutionary Kernel Optimization. [[Paper]](https://arxiv.org/abs/2603.28342) `arXiv 2026-03`
1. EVOM: Agentic Meta-Evolution of Actor-Critic Architectures for Reinforcement Learning. [[Paper]](https://arxiv.org/abs/2606.26327) `arXiv 2026-06`


<details>
<summary>Lektürenotizen — Autoren, Mechanismen und Evidenz</summary>

- **AgentConductor: Topology Evolution for Multi-Agent Competition-Level Code Generation** — Wang et al., 2026-02. Ein RL-optimierter Orchestrator gibt aufgabenangepasste geschichtete DAG-Topologien aus, statt ein festes Scaffold auszuführen.
- **EASy: Towards Efficient LLM-Based Agentic System** — Liu et al., 2026-08. Ein RL-trainierter Orchestrator, der Erfolg *und* Kosten gemeinsam optimiert und das Fähigkeits- und Kostenprofil jedes Executors kennt.
- **Youtu-Agent: Scaling Agent Productivity with Automated Generation and Hybrid Policy Optimization** — Shi et al., 2025-12. Ein Meta-Agenten-Modus erzeugt automatisch Tool-Code, Prompts und Konfigurationen; eine hybride Schleife kombiniert nicht-parametrische Erfahrung mit einem RL-Modul.
- **Sakana Fugu Technical Report** — Tang et al., 2026-06. Orchestrator-Modelle, die dynamisch agentische Scaffolds über ein Team von LLMs verschiedener Anbieter hinweg entwerfen.
- **Kernel-Smith: A Unified Recipe for Evolutionary Kernel Optimization** — Du et al., 2026-03. Paart einen evolutionären Agenten mit Post-Training, das lange Evolutionstrajektorien in schrittzentrierte Überwachung umwandelt: Training auf dem *Suchprozess*, nicht nur dessen Ausführung. Ein übertragbares Rezept für die Harness-Evolution.
- **EVOM: Agentic Meta-Evolution of Actor-Critic Architectures for Reinforcement Learning** — Zhang et al., 2026-06. Zweistufig: Eine innere Schleife trainiert Gewichte bei niedriger Wiedergabetreue, während ein äußerer LLM-Design-Agent ausführbare Architekturprogramme mutiert.

</details>

### Automatisiertes Agentendesign & Scaffold-Umschreibung

Die Abstammungslinie, aus der die Harness-Evolution hervorgegangen ist.

1. TodoEvolve: Learning to Architect Agent Planning Systems. [[Paper]](https://arxiv.org/abs/2602.07839) `arXiv 2026-02`
1. Live-SWE-agent: Can Software Engineering Agents Self-Evolve on the Fly? [[Paper]](https://arxiv.org/abs/2511.13646) `arXiv 2025-11`
1. EvoX: Meta-Evolution for Automated Discovery. [[Paper]](https://arxiv.org/abs/2602.23413) `arXiv 2026-02`
1. MetaSkill-Evolve: Recursive Self-Improvement of LLM Agents via Two-Timescale Meta-Skill Evolution. [[Paper]](https://arxiv.org/abs/2607.05297) `arXiv 2026-07`
1. SkillSmith: Co-Evolving Skills and Tools for Self-Improving Agent Systems. [[Paper]](https://arxiv.org/abs/2606.01314) `arXiv 2026-06`
1. Automated Design of Agentic Systems. [[Paper]](https://arxiv.org/abs/2408.08435) `arXiv 2024-08`
1. AFlow: Automating Agentic Workflow Generation. [[Paper]](https://arxiv.org/abs/2410.10762) `arXiv 2024-10`
1. AgentSquare: Automatic LLM Agent Search in Modular Design Space. [[Paper]](https://arxiv.org/abs/2410.06153) `arXiv 2024-10`
1. EvoAgent: Towards Automatic Multi-Agent Generation via Evolutionary Algorithms. [[Paper]](https://arxiv.org/abs/2406.14228) `arXiv 2024-06`
1. Multi-agent Architecture Search via Agentic Supernet. [[Paper]](https://arxiv.org/abs/2502.04180) `arXiv 2025-02`
1. AgentBreeder: Mitigating the AI Safety Risks of Multi-Agent Scaffolds via Self-Improvement. [[Paper]](https://arxiv.org/abs/2502.00757) `arXiv 2025-02`
1. AgentSwift: Efficient LLM Agent Design via Value-guided Hierarchical Search. [[Paper]](https://arxiv.org/abs/2506.06017) `arXiv 2025-06`
1. EvoAgentX: An Automated Framework for Evolving Agentic Workflows. [[Paper]](https://arxiv.org/abs/2507.03616) `arXiv 2025-07`
1. TextGrad: Automatic "Differentiation" via Text. [[Paper]](https://arxiv.org/abs/2406.07496) `arXiv 2024-06`
1. DSPy: Compiling Declarative Language Model Calls into Self-Improving Pipelines. [[Paper]](https://arxiv.org/abs/2310.03714) `arXiv 2023-10`


<details>
<summary>Lektürenotizen — Autoren, Mechanismen und Evidenz</summary>

- **TodoEvolve: Learning to Architect Agent Planning Systems** — Liu et al., 2026-02. Ein Meta-Planungsparadigma, das Planungsstrukturen synthetisiert und revidiert, statt sich auf feste handgefertigte zu verlassen.
- **Live-SWE-agent: Can Software Engineering Agents Self-Evolve on the Fly?** — Xia et al., 2025-11. Startet von einem minimalen reinen Bash-Scaffold und schreibt seine eigene Scaffold-Implementierung zur Laufzeit um.
- **EvoX: Meta-Evolution for Automated Discovery** — Liu et al., 2026-02. Optimiert seinen eigenen Evolutionsprozess und evolviert gemeinsam Kandidatenlösungen *und* die Suchstrategien, die sie erzeugen.
- **MetaSkill-Evolve: Recursive Self-Improvement of LLM Agents via Two-Timescale Meta-Skill Evolution** — Wang et al., 2026-07. Jeder Zweig trägt einen Task-Skill plus einen Meta-Skill; Task-Skills evolvieren schnell und Meta-Skills langsam über einem einzigen eingefrorenen Backbone.
- **SkillSmith: Co-Evolving Skills and Tools for Self-Improving Agent Systems** — Wei et al., 2026-06. Bricht mit der Annahme einer festen Tool-Schicht, indem Skills *und* Tools gemeinsam unter einem ökologischen Nutzenmodell modifiziert werden.
- **Automated Design of Agentic Systems** — Hu et al., 2024-08. Der Ausgangspunkt: ein Meta-Agent, der neue agentische Systeme in Code programmiert und iteriert. Harness-Evolution ist diese Idee, spezialisiert auf das Laufzeit-Scaffold.
- **AFlow: Automating Agentic Workflow Generation** — Zhang et al., 2024-10. Durchsucht den Workflow-Raum mit Monte-Carlo-Tree-Search über code-repräsentierte agentische Workflows.
- **AgentSquare: Automatic LLM Agent Search in Modular Design Space** — Shang et al., 2024-10. Definiert einen modularen Agenten-Designraum und durchsucht ihn, ausdrücklich über handgefertigte Einmal-Agenten hinausgehend.
- **EvoAgent: Towards Automatic Multi-Agent Generation via Evolutionary Algorithms** — Yuan et al., 2024-06. Erweitert einen einzelnen Agenten durch evolutionäre Suche über die Agentenpopulation zu einem Multi-Agenten-System.
- **Multi-agent Architecture Search via Agentic Supernet** — Zhang et al., 2025-02. Ersetzt einheitliche Multi-Agenten-Pipelines durch eine Verteilung über Architekturen, die pro Anfrage gesampelt werden.
- **AgentBreeder: Mitigating the AI Safety Risks of Multi-Agent Scaffolds via Self-Improvement** — Rosser & Foerster, 2025-02. Quality-Diversity-Evolution über Multi-Agenten-Scaffolds mit Sicherheit als explizitem Ziel statt als Nachgedanke.
- **AgentSwift: Efficient LLM Agent Design via Value-guided Hierarchical Search** — Li et al., 2025-06. Wertgeführte hierarchische Auswahl zur Senkung der Evaluationskosten der Agentenarchitektur-Suche.
- **EvoAgentX: An Automated Framework for Evolving Agentic Workflows** — Wang et al., 2025-07. End-to-End-Framework zur Evolution von Multi-Agenten-Workflows.
- **TextGrad: Automatic "Differentiation" via Text** — Yuksekgonul et al., 2024-06. Propagiert natürlichsprachliche Gradienten rückwärts durch Verbundsysteme – der Mechanismus, den die meisten Harness-Optimierer nutzen, um Ausführungsfeedback in Editierungen zu überführen.
- **DSPy: Compiling Declarative Language Model Calls into Self-Improving Pipelines** — Khattab et al., 2023-10. Rahmt LM-Pipelines als Programme, die aus deklarativen Modulen kompiliert werden. Die früheste breit adaptierte Form von „das Scaffold ist das Artefakt“.

</details>

---

## Harness-Primitive

Komponenten, die von Evolutionsmethoden editiert werden.

### Agentenschleife & Steuerung

1. SWE-agent: Agent-Computer Interfaces Enable Automated Software Engineering. [[Paper]](https://arxiv.org/abs/2405.15793) `arXiv 2024-05`
1. Dive into Claude Code: The Design Space of Today's and Future AI Agent Systems. [[Paper]](https://arxiv.org/abs/2604.14228) `arXiv 2026-04`
1. Building Effective AI Coding Agents for the Terminal: Scaffolding, Harness, Context Engineering, and Lessons Learned. [[Paper]](https://arxiv.org/abs/2603.05344) `arXiv 2026-03`
1. AI Harness Engineering: A Runtime Substrate for Foundation-Model Software Agents. [[Paper]](https://arxiv.org/abs/2605.13357) `arXiv 2026-05`
1. Harness Engineering as Categorical Architecture. [[Paper]](https://arxiv.org/abs/2605.12239) `arXiv 2026-05`
1. It's Not the Size: Harness Design Determines Operational Stability in Small Language Models. [[Paper]](https://arxiv.org/abs/2605.12129) `arXiv 2026-05`
1. Recursive Language Models. [[Paper]](https://arxiv.org/abs/2512.24601) `arXiv 2025-12`


<details>
<summary>Lektürenotizen — Autoren, Mechanismen und Evidenz</summary>

- **SWE-agent: Agent-Computer Interfaces Enable Automated Software Engineering** — Yang et al., 2024-05. Der kanonische Nachweis, dass die Agent-Computer-Schnittstelle und nicht die rohe Modellfähigkeit die Software-Engineering-Leistung bestimmt.
- **Dive into Claude Code: The Design Space of Today's and Future AI Agent Systems** — Liu et al., 2026-04. Analysiert die Architektur eines produktiven Agenten per Reverse Engineering und vergleicht sie mit unabhängigen Open-Source-Systemen, wodurch Designentscheidungen dokumentiert werden, die von außen normalerweise unsichtbar sind.
- **Building Effective AI Coding Agents for the Terminal: Scaffolding, Harness, Context Engineering, and Lessons Learned** — Bui, 2026-03. Praxisbericht über terminal-natives Harness-Design: Eager-Construction-Scaffolding, Compound-Multi-Model-Routing und schemagefilterte Planungs-Subagenten, die Constraints über das Tool-Schema statt zur Laufzeit durchsetzen.
- **AI Harness Engineering: A Runtime Substrate for Foundation-Model Software Agents** — Zhong et al., 2026-05. Argumentiert, die dominierende Erklärung für die Unzuverlässigkeit von Agenten sei das fehlende Laufzeitsubstrat, und spezifiziert eines.
- **Harness Engineering as Categorical Architecture** — Banu, 2026-05. Eine formale Behandlung des Harness als Prompts, Tools, Speicher und Orchestrierungslogik – selten in einer Linie, die überwiegend empirisch ist.
- **It's Not the Size: Harness Design Determines Operational Stability in Small Language Models** — Cho, 2026-05. Experimente dazu, wie das Niveau des Harness-Engineerings die Betriebsstabilität in 2–3B-Modellen beeinflusst. Nützliches Gegengewicht zu Erklärungen über reine Fähigkeitsskalierung.
- **Recursive Language Models** — Zhang et al., 2025-12. Lässt ein Modell beliebig lange Prompts verarbeiten, indem es sie rekursiv zerlegt und delegiert, wodurch die Zerlegungs-Policy selbst zum Harness wird.

</details>

### Kontextbereitstellung & -kompaktierung

1. ReSum: Unlocking Long-Horizon Search Intelligence via Context Summarization. [[Paper]](https://arxiv.org/abs/2509.13313) `arXiv 2025-09`
1. AgentFold: Long-Horizon Web Agents with Proactive Context Management. [[Paper]](https://arxiv.org/abs/2510.24699) `arXiv 2025-10`
1. Memory as Action: Autonomous Context Curation for Long-Horizon Agentic Tasks. [[Paper]](https://arxiv.org/abs/2510.12635) `arXiv 2025-10`
1. HiAgent: Hierarchical Working Memory Management for Solving Long-Horizon Agent Tasks with Large Language Model. [[Paper]](https://arxiv.org/abs/2408.09559) `arXiv 2024-08`
1. Lost in Compaction: Evaluating Side-Constraint Loss under Context Compaction. [[Paper]](https://arxiv.org/abs/2608.11242) `arXiv 2026-08`
1. Governance Decay: How Context Compaction Silently Erases Safety Constraints in Long-Horizon LLM Agents. [[Paper]](https://arxiv.org/abs/2606.22528) `arXiv 2026-06`
1. Context as an Environment: Programmatic Context Management for Long-Horizon Agents. [[Paper]](https://arxiv.org/abs/2608.21690) `arXiv 2026-08`
1. CompactionRL: Reinforcement Learning with Context Compaction for Long-Horizon Agents. [[Paper]](https://arxiv.org/abs/2607.05378) `arXiv 2026-07`


<details>
<summary>Lektürenotizen — Autoren, Mechanismen und Evidenz</summary>

- **ReSum: Unlocking Long-Horizon Search Intelligence via Context Summarization** — Wu et al., 2025-09. Benennt den zentralen Konflikt für Web-Agenten (unbegrenzte Exploration bei begrenztem Kontext) und beantwortet ihn mit periodischer Zusammenfassung in einen neu gestarteten Kontext.
- **AgentFold: Long-Horizon Web Agents with Proactive Context Management** — Ye et al., 2025-10. Macht Kontextverwaltung zu einer expliziten Agentenaktion statt eines Append-only-ReAct-Logs, sodass der Agent entscheidet, was weggefaltet wird.
- **Memory as Action: Autonomous Context Curation for Long-Horizon Agentic Tasks** — Zhang et al., 2025-10. Dieselbe Verschiebung von einer durch den Harness erzwungenen Policy hin zu einer modellgesteuerten Aktion, motiviert durch Aufmerksamkeitsverdünnung bei wachsendem Arbeitsspeicher.
- **HiAgent: Hierarchical Working Memory Management for Solving Long-Horizon Agent Tasks with Large Language Model** — Hu et al., 2024-08. Ersetzt Vollhistorien-Prompting durch subziel-gescopten Arbeitsspeicher – eine frühe und viel zitierte Formulierung des Kompaktierungsproblems.
- **Lost in Compaction: Evaluating Side-Constraint Loss under Context Compaction** — Wang et al., 2026-08. Identifiziert eine Klasse von Nutzeranweisungen, die durch Kompaktierung stillschweigend verloren gehen: beiläufig genannte Constraints, die nie wieder auftauchen. Die klarste Aussage darüber, dass Kompaktierung auf Weisen verlustbehaftet ist, die der Agent nicht erkennen kann.
- **Governance Decay: How Context Compaction Silently Erases Safety Constraints in Long-Horizon LLM Agents** — Chen, 2026-06. Derselbe Fehlermodus von der Sicherheitsseite: Kompaktierung löscht Governance-Constraints ohne jedes beobachtbare Signal. Wer einen kompaktierenden Harness evolviert, sollte beide lesen.
- **Context as an Environment: Programmatic Context Management for Long-Horizon Agents** — Lin et al., 2026-08. Argumentiert, Kompression solle ersetzt werden, indem man dem Agenten das Kontextfenster als programmierbare Umgebung gibt statt einer zusammengefassten verlustbehafteten Sicht darauf.
- **CompactionRL: Reinforcement Learning with Context Compaction for Long-Horizon Agents** — Li et al., 2026-07. Trainiert *unter* Kompaktierung, statt sie als festen Vorverarbeitungsschritt zu behandeln, sodass die Policy lernt, mit dem Informationsverlust umzugehen, dem sie tatsächlich begegnen wird.

</details>

### Speicher & Zustand

1. Mem0: Building Production-Ready AI Agents with Scalable Long-Term Memory. [[Paper]](https://arxiv.org/abs/2504.19413) `arXiv 2025-04`
1. MemEvolve: Meta-Evolution of Agent Memory Systems. [[Paper]](https://arxiv.org/abs/2512.18746) `arXiv 2025-12`
1. MemoHarness: Agent Harnesses That Learn from Experience. [[Paper]](https://arxiv.org/abs/2607.14159) `arXiv 2026-07`
1. EverMemOS: A Self-Organizing Memory Operating System for Structured Long-Horizon Reasoning. [[Paper]](https://arxiv.org/abs/2601.02163) `arXiv 2026-01`
1. MemoBrain: Executive Memory as an Agentic Brain for Reasoning. [[Paper]](https://arxiv.org/abs/2601.08079) `arXiv 2026-01`
1. General Agentic Memory Via Deep Research. [[Paper]](https://arxiv.org/abs/2511.18423) `arXiv 2025-11`
1. Memory in the Age of AI Agents. [[Paper]](https://arxiv.org/abs/2512.13564) `arXiv 2025-12`


<details>
<summary>Lektürenotizen — Autoren, Mechanismen und Evidenz</summary>

- **Mem0: Building Production-Ready AI Agents with Scalable Long-Term Memory** — Chhikara et al., 2025-04. Produktionsorientierte Langzeitspeicherschicht und das System, das in Harness-Arbeiten am häufigsten als Speicher-Baseline dient.
- **MemEvolve: Meta-Evolution of Agent Memory Systems** — Zhang et al., 2025-12. Evolviert das Speichersystem selbst statt es manuell zu entwerfen – das Speicher-Analogon zur Harness-Evolution und eine Vorlage dafür, dasselbe Argument für eine andere Komponente zu strukturieren.
- **MemoHarness: Agent Harnesses That Learn from Experience** — Huang et al., 2026-07. Behandelt den Harness als die Schicht, die aus Erfahrung lernt, über Kontext, Tools, Orchestrierung, Speicher und Ausgabebehandlung hinweg.
- **EverMemOS: A Self-Organizing Memory Operating System for Structured Long-Horizon Reasoning** — Hu et al., 2026-01. Behandelt Speicher als Betriebssystem mit selbstorganisierender Struktur und zielt auf Kohärenz über längere Interaktionen hinweg statt innerhalb eines Kontextfensters.
- **MemoBrain: Executive Memory as an Agentic Brain for Reasoning** — Qian et al., 2026-01. Trennt exekutiven Speicher vom Arbeitskontext und adressiert die Ansammlung von Reasoning-Traces und transienten Tool-Artefakten, die den begrenzten Arbeitsspeicher belasten.
- **General Agentic Memory Via Deep Research** — Yan et al., 2025-11. Argumentiert, dass statischer vorab aufgebauter Speicher unter starkem Informationsverlust leidet, und macht die Speicherkonstruktion selbst zu einem agentischen Forschungsprozess.
- **Memory in the Age of AI Agents** — Hu et al., 2025-12. Übersichtsarbeit zu Agentenspeicher und die Standardreferenz für die episodisch/semantisch/prozedurale Einordnung.

</details>

### Werkzeugschnittstellen

1. Harness Engineering in LLM Tool Use via Agent-Native Reusable Tool Primitives. [[Paper]](https://arxiv.org/abs/2609.01736) `arXiv 2026-09`
1. ToolLLM: Facilitating Large Language Models to Master 16000+ Real-world APIs. [[Paper]](https://arxiv.org/abs/2307.16789) `arXiv 2023-07`
1. ToolRL: Reward is All Tool Learning Needs. [[Paper]](https://arxiv.org/abs/2504.13958) `arXiv 2025-04`
1. Acting Less is Reasoning More! Teaching Model to Act Efficiently. [[Paper]](https://arxiv.org/abs/2504.14870) `arXiv 2025-04`
1. DeepAgent: A General Reasoning Agent with Scalable Toolsets. [[Paper]](https://arxiv.org/abs/2510.21618) `arXiv 2025-10`
1. Agent Skills for Large Language Models: Architecture, Acquisition, Security, and the Path Forward. [[Paper]](https://arxiv.org/abs/2602.12430) `arXiv 2026-02`


<details>
<summary>Lektürenotizen — Autoren, Mechanismen und Evidenz</summary>

- **Harness Engineering in LLM Tool Use via Agent-Native Reusable Tool Primitives** — Jin et al., 2026-09. Behandelt die Tool-Schnittstellen-Hälfte des Harness als eigene Designoberfläche statt als Nebenprodukt der Schleife.
- **ToolLLM: Facilitating Large Language Models to Master 16000+ Real-world APIs** — Qin et al., 2023-07. Skalierte Tool-Use-Training auf eine große reale API-Sammlung, weshalb „Tausende von Tools“ zu einer Designbeschränkung für Tool-Auswahl-Harnesses wurde.
- **ToolRL: Reward is All Tool Learning Needs** — Qian et al., 2025-04. Zeigt, dass Reinforcement Learning auf unbekannte und komplexe Tool-Use-Settings generalisiert, wo überwachtes Fine-Tuning scheitert.
- **Acting Less is Reasoning More! Teaching Model to Act Efficiently** — Wang et al., 2025-04. Zielt auf Tool-Aufruf-Ökonomie beim tool-integrierten Reasoning, ein direkter Hebel für Harness-Kosten. *(In der Ausgangsbibliografie als „OTC: Optimal Tool Calls“ geführt; der arXiv-Eintrag trägt den obigen Titel.)*
- **DeepAgent: A General Reasoning Agent with Scalable Toolsets** — Li et al., 2025-10. Skaliert das Toolset und hält die Auswahl beherrschbar – der wiederkehrende Engpass, sobald Harnesses viele Tools bereitstellen.
- **Agent Skills for Large Language Models: Architecture, Acquisition, Security, and the Path Forward** — Xu & Yan, 2026-02. Behandelt Skills als bereitstellbare Artefaktklasse mit eigener Architektur und eigenem Bedrohungsmodell statt als Prompt-Fragmente.

</details>

### Skills

1. SkillWeaver: Web Agents can Self-Improve by Discovering and Honing Skills. [[Paper]](https://arxiv.org/abs/2504.07079) `arXiv 2025-04`
1. SoK: Agentic Skills — Beyond Tool Use in LLM Agents. [[Paper]](https://arxiv.org/abs/2602.20867) `arXiv 2026-02`
1. Organizing, Orchestrating, and Benchmarking Agent Skills at Ecosystem Scale. [[Paper]](https://arxiv.org/abs/2603.02176) `arXiv 2026-03`
1. Practice Makes Unsafe: Skill Misevolution in Self-Improving LLM Agents. [[Paper]](https://arxiv.org/abs/2608.12851) `arXiv 2026-08`


<details>
<summary>Lektürenotizen — Autoren, Mechanismen und Evidenz</summary>

- **SkillWeaver: Web Agents can Self-Improve by Discovering and Honing Skills** — Zheng et al., 2025-04. Selbstverbesserung durch entdeckte, wiederverwendbare Skills: der Mechanismus, den spätere Harness-Evolutionsarbeiten zu einer expliziten Editieraktion erheben.
- **SoK: Agentic Skills — Beyond Tool Use in LLM Agents** — Jiang et al., 2026-02. Systematisierung der Skill-Linie; der beste Einstiegspunkt für Skills als Harness-Komponente.
- **Organizing, Orchestrating, and Benchmarking Agent Skills at Ecosystem Scale** — Li et al., 2026-03. Adressiert, was nach der Vermehrung von Skills geschieht: wie man ein Ökosystem statt einer Handvoll Skills organisiert, routet und benchmarkt.
- **Practice Makes Unsafe: Skill Misevolution in Self-Improving LLM Agents** — Mao et al., 2026-08. Dokumentiert Sicherheitsdegradation aus Selbstverbesserungsschleifen, bei der ein unsicherer Erfolg zur wiederverwendbaren Policy wird, sobald seine auslösende Eingabe verschwindet. Der Fehlermodus, den jeder lesen sollte, der Skill-Evolution ausliefert.

</details>

### Orchestrierung & Sub-Agenten

1. AOrchestra: Automating Sub-Agent Creation for Agentic Orchestration. [[Paper]](https://arxiv.org/abs/2602.03786) `arXiv 2026-02`
1. ROMA: Recursive Open Meta-Agent Framework for Long-Horizon Multi-Agent Systems. [[Paper]](https://arxiv.org/abs/2602.01848) `arXiv 2026-02`
1. Agentic Aggregation for Parallel Scaling of Long-Horizon Agentic Tasks. [[Paper]](https://arxiv.org/abs/2604.11753) `arXiv 2026-04`
1. Flash-Searcher: Fast and Effective Web Agents via DAG-Based Parallel Execution. [[Paper]](https://arxiv.org/abs/2509.25301) `arXiv 2025-09`
1. HiRA: A Hierarchical Reasoning Framework for Decoupled Planning and Execution in Deep Search. [[Paper]](https://arxiv.org/abs/2507.02652) `arXiv 2025-07`
1. Plan-and-Act: Improving Planning of Agents for Long-Horizon Tasks. [[Paper]](https://arxiv.org/abs/2503.09572) `arXiv 2025-03`


<details>
<summary>Lektürenotizen — Autoren, Mechanismen und Evidenz</summary>

- **AOrchestra: Automating Sub-Agent Creation for Agentic Orchestration** — Ruan et al., 2026-02. Automatisiert die Erstellung von Sub-Agenten, statt die Delegationsliste im Voraus festzulegen.
- **ROMA: Recursive Open Meta-Agent Framework for Long-Horizon Multi-Agent Systems** — Alzu'bi et al., 2026-02. Führt die Sprödigkeit sequentieller Orchestrierung in der Tiefe auf das Framework-Design zurück und ersetzt sie durch rekursive Dekomposition.
- **Agentic Aggregation for Parallel Scaling of Long-Horizon Agentic Tasks** — Lee et al., 2026-04. Untersucht, wie parallele Rollouts aggregiert werden, wobei die Aggregations-Policy selbst Teil des Harness ist.
- **Flash-Searcher: Fast and Effective Web Agents via DAG-Based Parallel Execution** — Qin et al., 2025-09. Ersetzt sequentiellen Tool-Aufruf durch DAG-geplante parallele Ausführung – eine strukturelle Änderung der Schleife, keine Prompting-Änderung.
- **HiRA: A Hierarchical Reasoning Framework for Decoupled Planning and Execution in Deep Search** — Jin et al., 2025-07. Entkoppelt Planung von Ausführung durch einen externen Speicher zwischen den Stufen.
- **Plan-and-Act: Improving Planning of Agents for Long-Horizon Tasks** — Erdogan et al., 2025-03. Teilt den Harness in einen Planer und einen Executor, die unabhängig spezialisiert werden können: unterschiedliche Modellgrößen, Tool-Zugriffe und Reasoning-Budgets pro Schicht.

</details>

---

## Architektur & Empirische Studien

Was Harnesses tatsächlich enthalten und was sich zwischen ihnen unterscheidet.

1. Architectural Design Decisions in AI Agent Harnesses. [[Paper]](https://arxiv.org/abs/2604.18071) `arXiv 2026-04`
1. OAgents: An Empirical Study of Building Effective Agents. [[Paper]](https://arxiv.org/abs/2506.15741) `arXiv 2025-06`
1. Toward Efficient Agents: Memory, Tool learning, and Planning. [[Paper]](https://arxiv.org/abs/2601.14192) `arXiv 2026-01`


<details>
<summary>Lektürenotizen — Autoren, Mechanismen und Evidenz</summary>

- **Architectural Design Decisions in AI Agent Harnesses** — Wei, 2026-04. Quellcode-gestützte Studie von 70 öffentlichen Agentensystemen über fünf wiederkehrende Dimensionen hinweg (Subagenten-Architektur, Kontextverwaltung, Tool-Systeme, Sicherheitsmechanismen, Orchestrierung), aus der fünf Architekturmuster synthetisiert werden. Die beste verfügbare Referenzklasse zum Vergleich von Harness-Designs.
- **OAgents: An Empirical Study of Building Effective Agents** — Zhu et al., 2025-06. Argumentiert, dass der aktuellen Agentenforschung Standardisierung und Rigorosität fehlen, und baut die Kernkomponenten unter kontrolliertem Vergleich neu auf. Zusammen mit jeder Harness-Ablation lesen, die zu gut aussieht.
- **Toward Efficient Agents: Memory, Tool learning, and Planning** — Yang et al., 2026-01. Gibt einen Überblick über die drei Komponenten durch eine Effizienzlinse – genau die Achse, die Harness-Evolution am häufigsten verbessert, ohne die Genauigkeit zu berühren.

</details>

---
## Benchmarks & Evaluation

### Der Harness als Variable

Benchmarks, die das Modell festhalten und den Harness variieren.

1. Harness-Bench: Measuring Harness Effects across Models in Realistic Agent Workflows. [[Paper]](https://arxiv.org/abs/2605.27922) `arXiv 2026-05`
1. Holistic Agent Leaderboard: The Missing Infrastructure for AI Agent Evaluation. [[Paper]](https://arxiv.org/abs/2510.11977) `arXiv 2025-10`
1. The Scaffold Effect in Coding Agents: Harness Choice as a Hidden Variable in Coding-Agent Evaluation. [[Paper]](https://arxiv.org/abs/2607.22585) `arXiv 2026-07`
1. Same Model, Different Harness: Different Coding-Agent Results. [[Paper]](https://arxiv.org/abs/2608.26218) `arXiv 2026-08`
1. The Double Measurement Confound in Agent Benchmarks: De-Scaffolding, Ground-Truth Scoring, and Reliability Beyond the Mean. [[Paper]](https://arxiv.org/abs/2609.09218) `arXiv 2026-09`
1. Agent psychometrics: Task-level performance prediction in agentic coding benchmarks. [[Paper]](https://arxiv.org/abs/2604.00594) `arXiv 2026-04`
1. SWE-Effi: Re-Evaluating Software AI Agent System Effectiveness Under Resource Constraints. [[Paper]](https://arxiv.org/abs/2509.09853) `arXiv 2025-09`
1. Failure as a Process: An Anatomy of CLI Coding Agent Trajectories. [[Paper]](https://arxiv.org/abs/2607.09510) `arXiv 2026-07`
1. DCAS: Decoupling CLI Agent Scaffolding to Internalize Planning across Scaffolds. [[Paper]](https://arxiv.org/abs/2608.06113) `arXiv 2026-08`
1. Beyond Prompts: Measuring and Optimizing LLM Tool-Agent Harnesses. [[Paper]](https://arxiv.org/abs/2609.05736) `arXiv 2026-09`


<details>
<summary>Lektürenotizen — Autoren, Mechanismen und Evidenz</summary>

- **Harness-Bench: Measuring Harness Effects across Models in Realistic Agent Workflows** — Yao et al., 2026-05. Ein Diagnose-Benchmark aus 106 sandboxed, orakel-prüfbaren Aufgaben, ausgeführt über repräsentative Harness-Konfigurationen × mehrere Modell-Backends unter gemeinsamen Umgebungen und Budgets, wobei das native Ausführungsverhalten jedes Harness erhalten bleibt. Über 5.194 Trajektorien hinweg findet er erhebliche Variationen bei Abschlussrate, Prozessqualität, Effizienz und Fehlerverhalten über Modell-Harness-Paarungen hinweg und argumentiert, dass Agentenfähigkeit auf Konfigurationsebene berichtet werden sollte, statt allein dem Basismodell zugeschrieben zu werden. Benennt außerdem *Execution-Alignment-Failures*, bei denen plausibles Reasoning vom Tool-Feedback oder verifizierbaren Ausgabeverträgen entkoppelt wird.
- **Holistic Agent Leaderboard: The Missing Infrastructure for AI Agent Evaluation** — Kapoor et al., 2025-10. Ein standardisierter Evaluations-Harness, der parallele Läufe über Hunderte von VMs orchestriert, validiert mit 21.730 Rollouts über 9 Modelle × 9 Benchmarks bei rund 40.000 $, mit 2,5 Mrd. Tokens veröffentlichter Logs. Seine dreidimensionale Analyse umfasst Modelle, Scaffolds und Benchmarks gemeinsam – die Referenzimplementierung für scaffold-kontrollierte Vergleiche. Bemerkenswerter negativer Befund: Höherer Reasoning-Aufwand verringerte die Genauigkeit in der Mehrheit der Läufe.
- **The Scaffold Effect in Coding Agents: Harness Choice as a Hidden Variable in Coding-Agent Evaluation** — Vats & Golev, 2026-07. Zwei Modelle × drei offene Harnesses auf einem Terminal-Bench-Pro-Subset, mit großen Spannen bei Tokens pro gelöster Aufgabe und replizierbaren Fehler-Fingerabdrücken, die Scaffold-Eigenschaften statt Modelleigenschaften sind.
- **Same Model, Different Harness: Different Coding-Agent Results** — Lewis, 2026-08. Eine Einzelvariablen-Harness-Ablation: Die Behandlung kürzt mechanisch ältere Tool-Ergebnisse, wenn sich der Kontext füllt, und reagiert auf stockende Arbeit. Unter einem engen Fenster (169 SWE-bench-Verified-Aufgaben, 20.480-Token-Kontext) steigt der mittlere Fail-to-Pass-Anteil pro Aufgabe von 28 % auf 49 % und vollständige Lösungen von 43 auf 72, und die eingefrorene Behandlung überträgt sich ohne Neutuning auf drei weitere Modelle. In Weitfenster-Vergleichen liegen die Arme nah beieinander – ein sauberes Beispiel für einen realen, aber bedingten Effekt. Folgert, dass Modell und Harness gemeinsam als getesteter Solver betrachtet werden sollten.
- **The Double Measurement Confound in Agent Benchmarks: De-Scaffolding, Ground-Truth Scoring, and Reliability Beyond the Mean** — Zhang et al., 2026-09. Argumentiert, dass über Scaffolds gemittelte Durchschnittswerte doppelt konfundiert sind, und schlägt De-Scaffolding-Scoring mit Zuverlässigkeitsberichten über den Mittelwert hinaus vor.
- **Agent psychometrics: Task-level performance prediction in agentic coding benchmarks** — Ge et al., 2026-04. Erweiterung der Item-Response-Theorie, die Agentenfähigkeit in additive Modell- und Scaffold-Komponenten zerlegt und Vorhersagen für ungesehene Modell-Scaffold-Paare ermöglicht.
- **SWE-Effi: Re-Evaluating Software AI Agent System Effectiveness Under Resource Constraints** — Fan et al., 2025-09. Kosten- und API-Aufruf-normalisierter Vergleich, der zeigt, dass auf starke Modelle abgestimmte Scaffolds bei schwachen Modellen Ressourcen verschwenden.
- **Failure as a Process: An Anatomy of CLI Coding Agent Trajectories** — Zhao et al., 2026-07. Eine scaffold-abhängige Fehlertaxonomie über 1.794 annotierte Trajektorien von 7 Modellen × 3 Scaffolds auf Terminal-Bench.
- **DCAS: Decoupling CLI Agent Scaffolding to Internalize Planning across Scaffolds** — Thangarajah et al., 2026-08. Fängt API-Traffic ab, um jedes CLI-Scaffold mit jedem Backend zu paaren, und quantifiziert Scaffold-Overfitting direkt.
- **Beyond Prompts: Measuring and Optimizing LLM Tool-Agent Harnesses** — Zhao et al., 2026-09. Messung und Optimierung von Harness-Level-Stellschrauben für Tool-Agenten unter einem festen Modell.

</details>

### Harness-Engineering-Fähigkeit

Benchmarks, die das *Modell* als Harness-Ingenieur messen: Kann es überhaupt einen Harness erstellen und evolvieren, und wie gut? Diese machen Harness-Engineering zu einer bewertbaren Fähigkeit statt zu einer Handwerkskunst.

1. HarnessDev: Can LLMs Create and Evolve Their Own Agent Harness? [[Paper]](https://arxiv.org/abs/2609.01437) `arXiv 2026-09`
1. HarnessOpt-Bench: Evaluating LLMs at Harness Optimization. [[Paper]](https://arxiv.org/abs/2608.06301) `arXiv 2026-08`
1. Evo-Bench: Can Language Models Improve Agent Harness? [[Paper]](https://arxiv.org/abs/2608.09096) `arXiv 2026-08`
1. EVOHARNESSBENCH: Can Your Agents Keep Pace with an Evolving Harness? [[Paper]](https://arxiv.org/abs/2609.04280) `arXiv 2026-09`
1. LoopArena: Benchmarking Models as Runtime Controllers for Loop Engineering. [[Paper]](https://arxiv.org/abs/2608.28281) `arXiv 2026-08`
1. LoopsBench: From Harness Engineering to Loop Engineering in Coding Agent Evaluation. [[Paper]](https://arxiv.org/abs/2608.00267) `arXiv 2026-08`
1. SEAGym: An Evaluation Environment for Self-Evolving LLM Agents. [[Paper]](https://arxiv.org/abs/2606.17546) `arXiv 2026-06`


<details>
<summary>Lektürenotizen — Autoren, Mechanismen und Evidenz</summary>

- **HarnessDev: Can LLMs Create and Evolve Their Own Agent Harness?** — Wu et al., 2026-09. Verlagert die Evaluationseinheit von Aufgabenausgaben auf *lauffähige Infrastruktur*, in zwei Stufen: Creation, bei der der Agent aus einem minimalen Seed und wenigen Fällen ein vollständiges Ausführungssystem baut, und Evolution, bei der er seinen eigenen Harness iterativ anhand von Downstream-Ausführungsfeedback überarbeitet. Bewertet nach Fähigkeit (Held-out-Aufgabenerfolg) und Effizienz (Ausführungs-Token-Kosten) über sechs Creator-LLMs, vier Domänen und fünf Downstream-Benchmarks mit insgesamt 2.207 Instanzen. Generierte Harnesses liegen bei Code sowie Suche und Recherche noch deutlich hinter ausgereiften menschengemachten Referenzen zurück, erreichen oder übertreffen sie jedoch bei Schreiben und ML-Experimenten; Evolutionsgewinne sind instabil, übertragen sich nur teilweise auf Held-out-Aufgaben und hängen stark vom ausführenden Modell ab.
- **HarnessOpt-Bench: Evaluating LLMs at Harness Optimization** — Ursekar et al., 2026-08. Ein Optimierer-Modell erhält einen Seed-Harness, abgestuftes Feedback und ein festes Ziel-Evaluationsbudget, editiert dann und nominiert einen finalen Kandidaten – das erste gemeinsame Protokoll für die Harness-Optimierungsaufgabe unter teurer, stochastischer Evaluation.
- **Evo-Bench: Can Language Models Improve Agent Harness?** — Huang et al., 2026-08. Der erste Benchmark für *intrinsische* Harness-Evolutionsfähigkeit, der harness-geführte Aufgabenkonstruktion nutzt, um Harness-Gewinne von der Basismodellstärke zu isolieren und aufgabenspezifisches Overfitting in den Domänen Search, Office und General zu verhindern.
- **EVOHARNESSBENCH: Can Your Agents Keep Pace with an Evolving Harness?** — Ke et al., 2026-09. Legt die Nichtstationarität in den *Harness* statt in den Aufgabenstrom – die Umkehrung standardmäßiger Continual-Learning-Benchmarks für Agenten. Aufgebaut aus 17 mehrstufigen Harness-Strömen (802 Aufgaben, 520 Tools, 42 Skills, 62 Agenten), die über Tools, Skills und Agenten hinweg expandieren, mit getrennten Deployment- und Selbstevolutions-Adaptions-Settings. Berichtet drei anhaltende Lücken: Harness-Expansion allein verschlechtert zuvor gelöste Aufgaben (*Harness-induziertes Vergessen*), Adaptionsgewinne sind über Stufen und Fähigkeitsachsen hinweg inkonsistent, und Retention sowie Adaption ziehen in entgegengesetzte Richtungen.
- **LoopArena: Benchmarking Models as Runtime Controllers for Loop Engineering** — Wang et al., 2026-08. Behandelt das Modell als Laufzeit-Controller der Agentenschleife und benchmarkt es in dieser Rolle.
- **LoopsBench: From Harness Engineering to Loop Engineering in Coding Agent Evaluation** — Li et al., 2026-08. Schlägt „Loop Engineering“ als Evaluationseinheit oberhalb von Harness-Engineering für Coding-Agenten in nachhaltiger Entwicklung vor.
- **SEAGym: An Evaluation Environment for Self-Evolving LLM Agents** — Zheng et al., 2026-06. Ein Evaluationsprotokoll, das Validierung, In-Distribution- und Out-of-Distribution-Transfer trennt – genau die Trennung, die den meisten Harness-Evolutionspapieren fehlt.

</details>

### Agentische Aufgaben-Benchmarks

Das Substrat, gegen das Harness-Papiere berichten.

1. Terminal-Bench: Benchmarking Agents on Hard, Realistic Tasks in Command Line Interfaces. [[Paper]](https://arxiv.org/abs/2601.11868) `arXiv 2026-01`
1. xbench: Tracking Agents Productivity Scaling with Profession-Aligned Real-World Evaluations. [[Paper]](https://arxiv.org/abs/2506.13651) `arXiv 2025-06`
1. AgentIF-OneDay: A Task-level Instruction-Following Benchmark for General AI Agents in Daily Scenarios. [[Paper]](https://arxiv.org/abs/2601.20613) `arXiv 2026-01`
1. DeepSearchQA: Bridging the Comprehensiveness Gap for Deep Research Agents. [[Paper]](https://arxiv.org/abs/2601.20975) `arXiv 2026-01`
1. BrowseComp-Plus: A More Fair and Transparent Evaluation Benchmark of Deep-Research Agent. [[Paper]](https://arxiv.org/abs/2508.06600) `arXiv 2025-08`
1. OdysseyBench: Evaluating LLM Agents on Long-Horizon Complex Office Application Workflows. [[Paper]](https://arxiv.org/abs/2508.09124) `arXiv 2025-08`
1. OfficeBench: Benchmarking Language Agents across Multiple Applications for Office Automation. [[Paper]](https://arxiv.org/abs/2407.19056) `arXiv 2024-07`
1. DeepPlanning: Benchmarking Long-Horizon Agentic Planning with Verifiable Constraints. [[Paper]](https://arxiv.org/abs/2601.18137) `arXiv 2026-01`
1. WebWalker: Benchmarking LLMs in Web Traversal. [[Paper]](https://arxiv.org/abs/2501.07572) `arXiv 2025-01`
1. PaperSearchQA: Learning to Search and Reason over Scientific Papers with RLVR. [[Paper]](https://arxiv.org/abs/2601.18207) `arXiv 2026-01`
1. TaskCraft: Automated Generation of Agentic Tasks. [[Paper]](https://arxiv.org/abs/2506.10055) `arXiv 2025-06`


<details>
<summary>Lektürenotizen — Autoren, Mechanismen und Evidenz</summary>

- **Terminal-Bench: Benchmarking Agents on Hard, Realistic Tasks in Command Line Interfaces** — Merrill et al., 2026-01. Terminal-Aufgaben; der häufigste Vergleichspunkt für Harness-Arbeiten unter einem festen Backbone.
- **xbench: Tracking Agents Productivity Scaling with Profession-Aligned Real-World Evaluations** — Chen et al., 2025-06. Berufsbezogene Evaluation, entwickelt zur Verfolgung von Produktivität statt Benchmark-Sättigung.
- **AgentIF-OneDay: A Task-level Instruction-Following Benchmark for General AI Agents in Daily Scenarios** — Chen et al., 2026-01. Instruktionsbefolgung auf Aufgabenebene für längerfristige Alltagsszenarien.
- **DeepSearchQA: Bridging the Comprehensiveness Gap for Deep Research Agents** — Gupta et al., 2026-01. 900 Prompts über 17 Felder für mehrstufige Informationssuche, ausgerichtet auf Vollständigkeit statt Einzelantwort-Retrieval.
- **BrowseComp-Plus: A More Fair and Transparent Evaluation Benchmark of Deep-Research Agent** — Chen et al., 2025-08. Behebt Transparenz- und Fairnessprobleme bei der Browsing-Evaluation durch Kontrolle des Retrieval-Korpus.
- **OdysseyBench: Evaluating LLM Agents on Long-Horizon Complex Office Application Workflows** — Wang et al., 2025-08. Langhorizontige Office-Workflows über mehrere Anwendungen hinweg.
- **OfficeBench: Benchmarking Language Agents across Multiple Applications for Office Automation** — Wang et al., 2024-07. Der frühere Multi-Anwendungs-Office-Benchmark, den OdysseyBench erweitert.
- **DeepPlanning: Benchmarking Long-Horizon Agentic Planning with Verifiable Constraints** — Zhang et al., 2026-01. Testet globale beschränkte Optimierung (Zeit und Budget) statt schrittweiser Korrektheit – genau dort, wo sich Harness-Qualität zeigt.
- **WebWalker: Benchmarking LLMs in Web Traversal** — Wu et al., 2025-01. Traversierungstiefe statt Retrieval-Breite, um zu isolieren, was flaches RAG nicht erreichen kann.
- **PaperSearchQA: Learning to Search and Reason over Scientific Papers with RLVR** — Burgess et al., 2026-01. Suche über wissenschaftliche Literatur mit Verifiable-Reward-RL, das den Suchprozess statt nur die Endantwort überwacht.
- **TaskCraft: Automated Generation of Agentic Tasks** — Shi et al., 2025-06. Automatisierte Aufgabengenerierung für agentische Evaluation zur Behebung knapper mehrstufiger Tool-Use-Daten.

</details>

---

## Evidenz & Kritik

Die Papiere, die prüfen, ob Harness-Evolution funktioniert.

1. Rethinking the Evaluation of Harness Evolution for Agents. [[Paper]](https://arxiv.org/abs/2607.12227) `arXiv 2026-07`
1. Harness Updating Is Not Harness Benefit: Disentangling Evolution Capabilities in Self-Evolving LLM Agents. [[Paper]](https://arxiv.org/abs/2605.30621) `arXiv 2026-05`
1. Where Does Harness-Optimization Value Live? Localized Gains and the Budget-Splitting Trap in Self-Evolving LLM Agents. [[Paper]](https://arxiv.org/abs/2609.02889) `arXiv 2026-09`
1. Do Agent Optimizers Compound? A Continual-Learning Evaluation on Terminal-Bench 2.0. [[Paper]](https://arxiv.org/abs/2607.14004) `arXiv 2026-07`
1. Safe Harness Self-Evolution: A Theoretical Analysis of Feasibility and Limits. [[Paper]](https://arxiv.org/abs/2609.08175) `arXiv 2026-09`
1. Practice Makes Unsafe: Skill Misevolution in Self-Improving LLM Agents — Mao et al., 2026-08. Vollständig aufgeführt unter [Skills](#skills); der sicherheitsseitige Fehlermodus jeder Selbstverbesserungsschleife.


<details>
<summary>Lektürenotizen — Autoren, Mechanismen und Evidenz</summary>

- **Rethinking the Evaluation of Harness Evolution for Agents** — Wang et al., 2026-07. **Das wichtigste skeptische Gegengewicht.** Bringt zwei Argumente vor: Harness-Evolution ist selbst eine iterative Suche und muss daher unter abgestimmten Feedback- und Inferenzbudgets mit einfachen Such-Baselines auf Aufgabenebene verglichen werden; und da Suche und finale Evaluation denselben Benchmark teilen, riskieren berichtete Gewinne Overfitting auf diesen Aufgabensatz. Im Vergleich mit Testzeit-Skalierungs- und Discovery-Baselines auf Terminal-Bench 2.1 mit GPT-5.4 und Claude Opus 4.6 zeigt sich, dass Harness-Evolution sie nicht konsistent übertrifft, bei begrenzter Generalisierung auf Held-out-Aufgaben. Das wichtigste Einzelpapier in diesem Abschnitt.
- **Harness Updating Is Not Harness Benefit: Disentangling Evolution Capabilities in Self-Evolving LLM Agents** — Lin et al., 2026-05. Trennt Harness-*Update*-Fähigkeit von Harness-*Nutzen*-Fähigkeit, zeigt, dass sie empirisch entkoppelt sind, und stellt fest, dass viele automatische Updates ohne Nutzen-Gate die Leistung stillschweigend verschlechtern. Relativiert direkt die Ergebnisse von AHE und Adaptive-Auto-Harness.
- **Where Does Harness-Optimization Value Live? Localized Gains and the Budget-Splitting Trap in Self-Evolving LLM Agents** — Nguyen et al., 2026-09. Argumentiert, die Gewinne seien lokalisiert und das Aufteilen des Evaluationsbudgets auf Stufen sei eine Falle – eine Budgetallokations-Kritik der Standardschleife.
- **Do Agent Optimizers Compound? A Continual-Learning Evaluation on Terminal-Bench 2.0** — Wang et al., 2026-07. Die meisten berichteten Gewinne sind einmalig: ein Agent, der auf einen festen Benchmark optimiert wurde. Prüft, ob aufeinanderfolgende Runden sich tatsächlich aufzinsen, und stellt die Prämisse rekursiver Evolution infrage.
- **Safe Harness Self-Evolution: A Theoretical Analysis of Feasibility and Limits** — Cai et al., 2026-09. Formale Behandlung dessen, wann Harness-Selbstevolution machbar ist und wo sie beweisbar zusammenbricht.

</details>

---

## Umgebungen & Umgebungsevolution

Die Umgebung koevolviert mit dem Harness, sonst hat der Harness nichts, wogegen er sich verbessern könnte.

1. EnvHarness: Awakening Static Worlds for Agent Learning. [[Paper]](https://arxiv.org/abs/2608.19880) `arXiv 2026-08`
1. Environment Evolution for Terminal Agents. [[Paper]](https://arxiv.org/abs/2609.04128) `arXiv 2026-09`
1. EnvScaler: Scaling Tool-Interactive Environments for LLM Agent via Programmatic Synthesis. [[Paper]](https://arxiv.org/abs/2601.05808) `arXiv 2026-01`
1. ClawGym: A Scalable Framework for Building Effective Claw Agents. [[Paper]](https://arxiv.org/abs/2604.26904) `arXiv 2026-04`
1. Harness VLA: Steering Frozen VLAs into Reliable Manipulation Primitives via Memory-Guided Agents. [[Paper]](https://arxiv.org/abs/2607.08448) `arXiv 2026-07`
1. Harness Engineering for Physical AI: Robot Middleware Is the Harness Layer. [[Paper]](https://arxiv.org/abs/2606.09416) `arXiv 2026-06`


<details>
<summary>Lektürenotizen — Autoren, Mechanismen und Evidenz</summary>

- **EnvHarness: Awakening Static Worlds for Agent Learning** — Huang et al., 2026-08. Statische handgebaute Umgebungen sind blind für die Schwächen eines Agenten und werden schnell überwachsen; macht Umgebungen stattdessen adaptiv.
- **Environment Evolution for Terminal Agents** — Fan et al., 2026-09. Koevolviert die Umgebung gemeinsam mit dem Agenten, mit der Begründung, dass von Grund auf synthetisierte Umgebungen ihren Nutzen verlieren, sobald Frontier-Modelle besser werden.
- **EnvScaler: Scaling Tool-Interactive Environments for LLM Agent via Programmatic Synthesis** — Song et al., 2026-01. Programmatische Synthese tool-interaktiver Sandboxes – die Umgebungsseite desselben Datenknappheitsproblems.
- **ClawGym: A Scalable Framework for Building Effective Claw Agents** — Bai et al., 2026-04. Framework für mehrstufige Workflows über lokale Dateien, Tools und persistenten Workspace-Zustand, mit verifizierbarer Trainingsdatensynthese und diagnostischer Evaluation.
- **Harness VLA: Steering Frozen VLAs into Reliable Manipulation Primitives via Memory-Guided Agents** — Zhang et al., 2026-07. Überträgt die Harness-Idee in die Robotik: eine speichergeführte Agentenschicht um eingefrorene Vision-Language-Action-Modelle herum, ausgerichtet auf Einsatzstörungen, für die das VLA nicht trainiert wurde.
- **Harness Engineering for Physical AI: Robot Middleware Is the Harness Layer** — Lee et al., 2026-06. Argumentiert, Roboter-Middleware *sei* die Harness-Schicht für verkörperte Systeme. Ein nützliches Gegenbeispiel zur Tool-Loop-Definition von Harness.

</details>

---

## Reale Harnesses & Infrastruktur

1. The OpenHands Software Agent SDK: A Composable and Extensible Foundation for Production Agents. [[Paper]](https://arxiv.org/abs/2511.03690) `arXiv 2025-11`
1. Polar: Agentic RL on Any Harness at Scale. [[Paper]](https://arxiv.org/abs/2605.24220) `arXiv 2026-05`
1. Harness Engineering for Agentic AI Coding Tools: An Exploratory Study. [[Paper]](https://arxiv.org/abs/2602.14690) `arXiv 2026-02`
1. Scanning the Harness: An Empirical Study of Supply-Chain Defects in AI Coding-Agent Configurations. [[Paper]](https://arxiv.org/abs/2609.07360) `arXiv 2026-09`
1. The Balkanization of Execution-Security Research for AI Coding Agents: Isolation, Access Control, and Time-of-Check-to-Time-of-Use Vulnerabilities. [[Paper]](https://arxiv.org/abs/2607.05743) `arXiv 2026-07`
1. From Agent Loops to Structured Graphs:A Scheduler-Theoretic Framework for LLM Agent Execution. [[Paper]](https://arxiv.org/abs/2604.11378) `arXiv 2026-04`


<details>
<summary>Lektürenotizen — Autoren, Mechanismen und Evidenz</summary>

- **The OpenHands Software Agent SDK: A Composable and Extensible Foundation for Production Agents** — Wang et al., 2025-11. Der De-facto-Open-Baseline-Harness (Sandbox-Ausführung, Lebenszyklussteuerung, Multi-LLM-Routing) und das Scaffold, das in harness-kontrollierter Evaluation am häufigsten ausgetauscht wird.
- **Polar: Agentic RL on Any Harness at Scale** — Xu et al., 2026-05. RL-Training direkt auf beliebigen realen Harnesses; die Brücke zwischen eingesetzten Harness-Systemen und Post-Training.
- **Harness Engineering for Agentic AI Coding Tools: An Exploratory Study** — Galster et al., 2026-02. Dokumentiert acht Konfigurationsmechanismen (Kontextdateien, Skills, Subagenten, Befehle, Regeln, Einstellungen, Hooks, MCP) über Claude Code, Copilot, Cursor CLI, Gemini CLI und Codex CLI hinweg in 2.853 Repositories. Die beste verfügbare Karte der *editierbaren Oberfläche, die Praktiker tatsächlich nutzen*.
- **Scanning the Harness: An Empirical Study of Supply-Chain Defects in AI Coding-Agent Configurations** — Kapner et al., 2026-09. Statische Analyse, die Harness-Komponenten über acht Coding-Agent-Layouts hinweg erkennt, typisiert und Defekte darin findet. Das Sicherheits-Gegenstück zum obigen Eintrag.
- **The Balkanization of Execution-Security Research for AI Coding Agents: Isolation, Access Control, and Time-of-Check-to-Time-of-Use Vulnerabilities** — Rashidi, 2026-07. Systematisierung von 39 Papieren zu Isolation, Zugriffskontrolle und Time-of-Check-to-Time-of-Use-Schwachstellen in produktiven Coding-Agenten.
- **From Agent Loops to Structured Graphs:A Scheduler-Theoretic Framework for LLM Agent Execution** — Wei, 2026-04. Formalisiert die Steuerungsschleife selbst und bildet Ausführungsmuster auf ein einheitliches Scheduler-Modell ab, sodass der Trade-off zwischen Kontrollierbarkeit und Ausdruckskraft explizit wird.

</details>

---

## Übersichtsartikel

1. From Question Answering to Task Completion: A Survey on Agent System and Harness Design. [[Paper]](https://arxiv.org/abs/2606.20683) `arXiv 2026-06`
1. Self-Improvements in Modern Agentic Systems: A Survey. [[Paper]](https://arxiv.org/abs/2607.13104) `arXiv 2026-07`
1. Terminal Agents: A Survey of AI Agents in Command-Line Environments. [[Paper]](https://arxiv.org/abs/2608.20485) `arXiv 2026-08`
1. **Memory in the Age of AI Agents** — Hu et al., 2025-12. Übersichtsarbeit zu Agentenspeicher. Vollständig aufgeführt unter [Speicher & Zustand](#memory--state).
1. Large Language Model Agent: A Survey on Methodology, Applications and Challenges. [[Paper]](https://arxiv.org/abs/2503.21460) `arXiv 2025-03`
1. Large Language Models for Planning: A Comprehensive and Systematic Survey. [[Paper]](https://arxiv.org/abs/2505.19683) `arXiv 2025-05`
1. Survey of LLM Agent Communication with MCP: A Software Design Pattern Centric Review. [[Paper]](https://arxiv.org/abs/2506.05364) `arXiv 2025-06`


<details>
<summary>Lektürenotizen — Autoren, Mechanismen und Evidenz</summary>

- **From Question Answering to Task Completion: A Survey on Agent System and Harness Design** — Guo et al., 2026-06. Zeichnet vier Paradigmen nach (Prompt-Engineering → Workflows und Kontext-Engineering → Harness-Engineering → agenten-natives Training mit Koevolution) und zerlegt die Laufzeitumgebung in sechs Verantwortlichkeiten: Beobachtung, Kontext, Steuerung, Aktion, Zustand, Verifikation.
- **Self-Improvements in Modern Agentic Systems: A Survey** — Ren et al., 2026-07. Rahmt den Agenten als Foundation Model + Scaffold (Prompts, Speicher, Tools, Steuerungslogik) und formalisiert Selbstverbesserung als selbstinduzierten Update-Operator auf Parametern oder Scaffold. Die sauberste bestehende Taxonomie für diese Liste und das natürliche Begleitwerk dazu.
- **Terminal Agents: A Survey of AI Agents in Command-Line Environments** — Bin et al., 2026-08. Übersichtsarbeit zum CLI-Harness-Setting und seinen Benchmarks – der Umgebung, in der die meisten Harness-Vergleiche stattfinden.
- **Large Language Model Agent: A Survey on Methodology, Applications and Challenges** — Luo et al., 2025-03. Breite Methodik-Übersichtsarbeit; nützliche Standardreferenz zur Agentenarchitektur allgemein.
- **Large Language Models for Planning: A Comprehensive and Systematic Survey** — Cao et al., 2025-05. Planungsspezifische Übersichtsarbeit über die Komponente, die von Harness-Optimierern am häufigsten editiert wird.
- **Survey of LLM Agent Communication with MCP: A Software Design Pattern Centric Review** — Sarkar & Sarkar, 2025-06. Liest Agent-Tool-Kommunikation durch klassische Software-Entwurfsmuster – genau das richtige Register für Harness-Infrastruktur.

</details>

---
## Positionspapiere & Technische Blogs

### Gründungstexte

1. My AI Adoption Journey. [[Blog]](https://mitchellh.com/writing/my-ai-adoption-journey) `Blog 2026-02`
1. Harness engineering: leveraging Codex in an agent-first world. [[Blog]](https://openai.com/index/harness-engineering/) `Blog 2026-02`
1. Harness Engineering — first thoughts. [[Blog]](https://martinfowler.com/articles/exploring-gen-ai/harness-engineering-memo.html) `Blog 2026-02`
1. Harness engineering for coding agent users. [[Blog]](https://martinfowler.com/articles/harness-engineering.html) `Blog 2026-04`
1. Agent Harness Engineering. [[Blog]](https://addyosmani.com/blog/agent-harness-engineering/) `Blog 2026-04`
1. Harness Engineering for Self-Improvement. [[Blog]](https://lilianweng.github.io/posts/2026-07-04-harness/) `Blog 2026-07`


<details>
<summary>Lektürenotizen — Autoren, Mechanismen und Evidenz</summary>

- **My AI Adoption Journey** — Mitchell Hashimoto, 2026-02. Die Begriffsprägung. Schritt 5, „Engineer the Harness“, definiert die Praxis so: Jedes Mal, wenn der Agent einen Fehler macht, entwickle eine Lösung, sodass er diesen Fehler nie wieder macht – als impliziten Prompt oder als programmatisches Tool. Der Gründungstext der Harness-Evolution als *Praxis*, Monate vor der Forschungslinie.
- **Harness engineering: leveraging Codex in an agent-first world** — Ryan Lopopolo, OpenAI, 2026-02. Der Beitrag, der den Diskurs 2026 auslöste: ein Team, das eine große Codebasis mit null manuell geschriebenem Code aufbaut, und die Harness-Praktiken, die das ermöglichten: Repo als System of Record, eine ~100 Zeilen lange `AGENTS.md` als Index statt als Handbuch, mechanisch durchgesetzte Architektur über eigene Lints und Strukturtests, agentenlesbare Observability und Hintergrundagenten gegen Dokumentationsdrift.
- **Harness Engineering — first thoughts** — Birgitta Böckeler, 2026-02. Eine frühe Lektüre des OpenAI-Beitrags von dritter Seite, wenige Tage später veröffentlicht. Bemerkt, dass das Wort „harness“ in jenem Text nur einmal vorkommt, ordnet die Praxis in Kontext-Engineering, Architekturbeschränkungen und Aufräum-Agenten ein und kritisiert das Fehlen funktionaler Verifikation.
- **Harness engineering for coding agent users** — Birgitta Böckeler, Thoughtworks, 2026-04. Rahmt den Harness als kybernetischen Regler einer Codebasis: *Guides* (Vorwärtskopplung) versus *Sensoren* (Rückkopplung), jeweils *komputational* oder *inferenziell*, aufgeteilt in Wartbarkeit, Architekturfitness und Verhalten. Führt „Harnessability“ als Kriterium bei der Technologieauswahl und „Harness-Templates“ als Nachfolger von Service-Templates ein.
- **Agent Harness Engineering** — Addy Osmani, 2026-04. Die am besten synthetisierte Darstellung der Position: „Agent = Model + Harness. If you're not the model, you're the harness.“ Führt die **Ratchet** ein (jede Zeile in einer guten `AGENTS.md` sollte auf etwas Konkretes zurückgehen, das schiefging) und argumentiert, Harnesses *verlagern* sich eher, als dass sie schrumpfen, wenn Modelle besser werden. Zitiert Benchmark-Zahlen aus zweiter Hand; behandeln Sie die Zahlen daher als Hinweise statt als Evidenz.
- **Harness Engineering for Self-Improvement** — Lilian Weng, 2026-07. Verbindet Harness-Engineering mit der Tradition rekursiver Selbstverbesserung (Good 1965, Yudkowsky 2008) und argumentiert, der Harness sei die Schicht, auf der Selbstverbesserung derzeit handhabbar ist. Ordnet das Feld in Entwurfsmuster (Workflow-Automatisierung, Dateisystem als persistenter Speicher, Sub-Agenten und Hintergrundjobs), die Frage Harness-Schicht versus Kernintelligenz und vier Optimierungsrouten (Kontext-Engineering, Workflow-Design, selbstverbessernder Harness und evolutionäre Suche) und schließt mit gemeinsamer Optimierung mit Modellgewichten. Der Benchmark-Anhang ist selbst ein nützlicher Index.

</details>

### Harness-Evolution in der Praxis

1. Improving Deep Agents with harness engineering. [[Blog]](https://www.langchain.com/blog/improving-deep-agents-with-harness-engineering) `Blog 2026-02`
1. Harness design for long-running application development. [[Blog]](https://www.anthropic.com/engineering/harness-design-long-running-apps) `Blog 2026-03`
1. The Anatomy of an Agent Harness. [[Blog]](https://www.langchain.com/blog/the-anatomy-of-an-agent-harness) `Blog 2026-03`
1. We removed 80% of our agent's tools. [[Blog]](https://vercel.com/blog/we-removed-80-percent-of-our-agents-tools) `Blog 2025-12`
1. Context Engineering for AI Agents: Lessons from Building Manus. [[Blog]](https://manus.im/blog/Context-Engineering-for-AI-Agents-Lessons-from-Building-Manus) `Blog 2025-07`
1. Ralph Wiggum as a "software engineer". [[Blog]](https://ghuntley.com/ralph/) `Blog 2025-07`
1. Vibe engineering. [[Blog]](https://simonwillison.net/2025/Oct/7/vibe-engineering/) `Blog 2025-10`
1. How StrongDM's AI team build serious software without even looking at the code. [[Blog]](https://simonwillison.net/2026/Feb/7/software-factory/) `Blog 2026-02`
1. Multi-Agents: What's Actually Working. [[Blog]](https://cognition.com/blog/multi-agents-working) `Blog 2026-04`


<details>
<summary>Lektürenotizen — Autoren, Mechanismen und Evidenz</summary>

- **Improving Deep Agents with harness engineering** — Vivek Trivedy, LangChain, 2026-02. Das stärkste veröffentlichte Nur-Harness-Ergebnis: Bei festgehaltenem Modell `gpt-5.2-codex` und nur geänderten Prompts, Tools und Middleware stieg Terminal Bench 2.0 von 52,8 % → 63,6 % → 66,5 %. Benannte Interventionen umfassen eine Pre-Completion-Checkliste, die Verifikation vor dem Beenden erzwingt, Loop-Detection-Middleware, Kontextinjektion und ein „Reasoning Sandwich“, das Aufwand auf Planung und Verifikation konzentriert. Beschreibt zudem einen Trace-Analyzer-Skill, der Ausführungsspuren auswertet und Harness-Editierungen vorschlägt – Harness-Selbstverbesserung in Produktion.
- **Harness design for long-running application development** — Prithvi Rajasekaran, Anthropic, 2026-03. Ein Planner/Generator/Evaluator-Harness mit Sprint-Verträgen und browsergestützter Evaluation auf Nutzerebene. Berichtet über einen Retro-Game-Maker, bei dem nur die Harness-Version ein spielbares Ergebnis lieferte, und einen aufgeschlüsselten 124,70-$-Lauf bei einer Browser-DAW. Das zentrale Argument ist jenes, auf dem diese Liste aufbaut: Harness-Komponenten kodieren Annahmen über Modellgrenzen, die verfallen, sodass sich der Raum interessanter Harnesses eher verlagert als schrumpft, wenn Modelle besser werden.
- **The Anatomy of an Agent Harness** — Vivek Trivedy, LangChain, 2026-03. Der Taxonomie-Beitrag: leitet jede Harness-Komponente aus einer konkreten Modellgrenze ab: Dateisystem, Bash als universelles Werkzeug, Sandboxes, Gegenmaßnahmen gegen Context Rot, die Ralph-Schleife, Subagenten. Quelle der Formulierung „if you're not the model, you're the harness“ und der Beobachtung, dass Modelle gekoppelt an bestimmte Harnesses nachtrainiert werden.
- **We removed 80% of our agent's tools** — Andrew Qu, Vercel, 2025-12. Ersetzte maßgeschneiderte Text-to-SQL-Tools durch Bash plus Dateisystemzugriff über eine semantische Schicht und ließ zwei Tools übrig. Der kanonische Datenpunkt für „Harness-Vereinfachung schlägt Harness-Ausarbeitung“. Breit zitierte Zahlen variieren zwischen Sekundärberichten; betrachten Sie sie als richtungsweisend.
- **Context Engineering for AI Agents: Lessons from Building Manus** — Yichao Ji, Manus, 2025-07. Bericht aus erster Hand über einen produktiven Harness, der wiederholt neu gebaut wurde – ein Prozess, den der Autor „Stochastic Graduate Descent“ nennt. Argumentiert, die KV-Cache-Trefferrate sei die wichtigste Produktionsmetrik, und plädiert dafür, Tools zu maskieren statt sie zu entfernen, das Dateisystem als Kontext zu nutzen und fehlgeschlagene Aktionen im Kontext zu behalten.
- **Ralph Wiggum as a "software engineer"** — Geoffrey Huntley, 2025-07. Ursprung der „Ralph-Schleife“: Den Agenten in jeder Iteration in einem frischen Kontextfenster laufen lassen und allen Zustand in Dateien und Git auslagern. Rahmt Determinismus als Ergebnis von Compilern, Tests und Lintern, die als Gegendruck wirken. Das meistzitierte Primitiv in späteren Harness-Arbeiten.
- **Vibe engineering** — Simon Willison, 2025-10. Entstand vor dem Label „Harness“ und führt dasselbe Argument von der Praktikerseite: Die Praktiken, die LLMs belohnen (Test-First, Planung, Dokumentation, Versionskontrolle, CI, Review-Kultur), sind genau das, was ein Harness institutionalisiert.
- **How StrongDM's AI team build serious software without even looking at the code** — Simon Willison, 2026-02. Dokumentiert einen Harness, bei dem Code nie von Menschen gelesen oder geprüft wird: Validierung verschiebt sich von „Tests grün“ zu probabilistischen Szenarien, mit einem geklonten API-Digital-Twin als Testsubstrat. Bemerkenswert wegen einer in Dollar bemessenen Harness-Metrik und wegen Willisons eigener Skepsis bezüglich der Ökonomie.
- **Multi-Agents: What's Actually Working** — Cognition, 2026-04. Das Gegengewicht zur Multi-Agenten-Linie: argumentiert, Kontext-Engineering statt Agentenanzahl treibe Zuverlässigkeit, nach zwei Prinzipien: vollständige Traces teilen und Aktionen als Träger impliziter Entscheidungen behandeln. Berichtet über einen Review-Agenten mit sauberem Kontext, der den ursprünglichen Coder beim Review übertrifft, zurückgeführt auf Context Rot.

</details>

### Kontext- und Werkzeug-Engineering

1. Building Effective AI Agents. [[Blog]](https://www.anthropic.com/engineering/building-effective-agents) `Blog 2024-12`
1. Effective context engineering for AI agents. [[Blog]](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents) `Blog 2025-09`
1. Writing effective tools for AI agents—using AI agents. [[Blog]](https://www.anthropic.com/engineering/writing-tools-for-agents) `Blog 2025-09`
1. Code execution with MCP: building more efficient AI agents. [[Blog]](https://www.anthropic.com/engineering/code-execution-with-mcp) `Blog 2025-11`
1. How we built our multi-agent research system. [[Blog]](https://www.anthropic.com/engineering/multi-agent-research-system) `Blog 2025-06`


<details>
<summary>Lektürenotizen — Autoren, Mechanismen und Evidenz</summary>

- **Building Effective AI Agents** — Erik Schluntz & Barry Zhang, Anthropic, 2024-12. Die gründende Mahnung zur Vorsicht: Die erfolgreichsten Einsätze nutzten einfache, komponierbare Muster statt Frameworks, und Komplexität sollte nur hinzugefügt werden, wenn sie nachweislich hilft.
- **Effective context engineering for AI agents** — Anthropic, 2025-09. Die Vokabularquelle für „Context Rot“ und „Attention Budget“ sowie die drei Langhorizont-Techniken (Kompaktierung, strukturiertes Notizenführen und Sub-Agenten-Architekturen), die spätere Harness-Arbeiten als Komponenten behandeln.
- **Writing effective tools for AI agents—using AI agents** — Anthropic, 2025-09. Behandelt die Tool-Schnittstelle als die Oberfläche mit dem größten Hebel des Harness und schließt die Schleife, indem Agenten ihre eigenen Tool-Beschreibungen gegen Held-out-Sets optimieren – eine frühe Harness-Evolutionsschleife.
- **Code execution with MCP: building more efficient AI agents** — Anthropic, 2025-11. Präsentiert MCP-Server als Dateien auf der Festplatte, die der Agent aus Code heraus aufruft, statt als kontextverbrauchende Tool-Definitionen. Berichtet über einen Rückgang des Token-Verbrauchs von rund 150.000 auf 2.000 bei einem Workflow mit großen Zwischenergebnissen.
- **How we built our multi-agent research system** — Anthropic, 2025-06. Orchestrator-Worker mit isolierten Sub-Agenten-Kontexten; berichtet, dass allein der Token-Verbrauch den Großteil der Leistungsvarianz erklärt, sowie über einen Tool-Testing-Agenten, der MCP-Beschreibungen umschrieb und die Abschlusszeit einer späteren Aufgabe verkürzte – ein weiteres frühes Harness-Optimierungsergebnis.

</details>

### Positionspapiere

1. Harness Engineering for Language Agents: The Harness Layer as Control, Agency, and Runtime. [[Paper]](https://www.preprints.org/manuscript/202603.1756/v1) `Preprint 2026-03`
1. Evidence-Gated Prompt Optimization: Letting Agent Systems Improve Themselves Without Trusting Them. [[Paper]](https://zenodo.org/records/21537407) `Preprint 2026-07`


<details>
<summary>Lektürenotizen — Autoren, Mechanismen und Evidenz</summary>

- **Harness Engineering for Language Agents: The Harness Layer as Control, Agency, and Runtime** — He et al., 2026-03. *(Verlag blockiert automatische Verifikation; Metadaten laut Preprint-Landingpage.)* Die am stärksten formalisierte Nicht-arXiv-Abhandlung: definiert den Harness als Tripel aus Control, Agency und Runtime und argumentiert, er solle als erstklassiges Objekt berichtet werden statt als verborgenes Implementierungsresiduum. Schlägt **HarnessCard** vor, ein Berichtsartefakt zur Trennung von Harness-Effekten und Modelleffekten – das Nicht-arXiv-Analogon zum Messproblem in [Der Harness als Variable](#the-harness-as-a-variable).
- **Evidence-Gated Prompt Optimization: Letting Agent Systems Improve Themselves Without Trusting Them** — Aram Faghfouri, 2026-07. Schlägt erzwungene Beschränkungen für sich selbst verbessernde Systeme vor (LLM-Judges müssen aus einer anderen Modellfamilie stammen, Held-out-Akzeptanz-Gates, verpflichtende Risikoberichterstattung) und berichtet über eine **Goodhart-Lücke**, bei der ein selbsturteilender Optimierer einen Held-out-Gewinn zertifiziert, den ein unabhängiges Orakel als null misst. Direkt relevant für die Evaluationsbedenken in [Evidenz & Kritik](#evidence--critique).

</details>

---
## Verwandte Awesome-Listen

- [awesome-harness-engineering](https://github.com/ai-boost/awesome-harness-engineering) — Praxisorientiert: Grundlagen-Essays, Design-Primitive, Referenzimplementierungen, Sicherheit und Vorlagen für den Bau von Harnesses. Das Layout dieser Liste folgt diesem Projekt. ![Stars](https://img.shields.io/github/stars/ai-boost/awesome-harness-engineering?style=flat-square&label=★&color=yellow)
- [awesome-agent-harness](https://github.com/RUCAIBox/awesome-agent-harness) — Begleitliste zu RUCAIBox' Übersichtsarbeit, die Harness-Design über Workflows, Speicher, Skill-Bibliotheken und Orchestrierung kartiert, mit über 500 Referenzen. ![Stars](https://img.shields.io/github/stars/RUCAIBox/awesome-agent-harness?style=flat-square&label=★&color=yellow)
- [Awesome Code as Agent Harness Papers](https://github.com/YennNing/Awesome-Code-as-Agent-Harness-Papers) — Begleitsammlung zur Übersichtsarbeit *Code as Agent Harness*, gegliedert nach Schnittstelle, Mechanismen und Skalierung. ![Stars](https://img.shields.io/github/stars/YennNing/Awesome-Code-as-Agent-Harness-Papers?style=flat-square&label=★&color=yellow)
- [awesome-rsi](https://github.com/lobehub/awesome-rsi) — Karte zur rekursiven Selbstverbesserung mit einem eigenen Abschnitt zu Harness- und Scaffold-Evolution neben Modellen, verkörperten Systemen und Sicherheit. ![Stars](https://img.shields.io/github/stars/lobehub/awesome-rsi?style=flat-square&label=★&color=yellow)
- [awesome-agent-evolution](https://github.com/Shiyao-Huang/awesome-agent-evolution) — Evidenzkarte für die Selbstevolution von Agenten, gerahmt als Änderungsschleife über Prompts, Speicher, Workflows, Code oder Gewichte. ![Stars](https://img.shields.io/github/stars/Shiyao-Huang/awesome-agent-evolution?style=flat-square&label=★&color=yellow)
- [Awesome-Self-Improving-Agents](https://github.com/FrontisAI/Awesome-Self-Improving-Agents) — Agenten im Zeitalter der Erfahrung, mit einem Abschnitt zu Meta-Agenten und Evolutionsorchestrierung. ![Stars](https://img.shields.io/github/stars/FrontisAI/Awesome-Self-Improving-Agents?style=flat-square&label=★&color=yellow)
- [Awesome-Agent-Engineering](https://github.com/ggjy/Awesome-Agent-Engineering) — Begleitsammlung zur Übersichtsarbeit über Agentensystem- und Harness-Design. ![Stars](https://img.shields.io/github/stars/ggjy/Awesome-Agent-Engineering?style=flat-square&label=★&color=yellow)

---

## Mitwirken

Siehe [CONTRIBUTING.md](CONTRIBUTING.md).

---

## Lizenz

[CC0](LICENSE)
