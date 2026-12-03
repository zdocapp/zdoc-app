<div align="center">

<img src="synapse-logo.svg" alt="Synapse" width="520"/>

**Audit · Observabilité · Conflit · Intention · Raisonnement — pour les équipes agentiques multi-fournisseurs.**
Une session Synapse, dix SDK de frameworks différents, un journal d'enveloppes unifié.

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

> **Auditez ce qu'ils ont fait. Observez-les en direct. Détectez leurs conflits. Persistez chaque intention. Capturez leur raisonnement. Sur n'importe quel SDK fournisseur.** Synapse se place au-dessus d'AutoGen, CrewAI, LangGraph, smolagents, Agno, LlamaIndex, Pydantic AI, OpenAI Agents SDK, Google ADK et Hermes — et émet un journal d'enveloppes unifié quel que soit le framework sur lequel vos agents ont tourné.

🌍 [🇺🇸 English](README.md) · [🇩🇪 DE](https://readme-i18n.com/arajgor1/synapse?lang=de) · [🇫🇷 FR](https://readme-i18n.com/arajgor1/synapse?lang=fr) · [🇪🇸 ES](https://readme-i18n.com/arajgor1/synapse?lang=es) · [🇨🇳 ZH](https://readme-i18n.com/arajgor1/synapse?lang=zh) · [🇯🇵 JA](https://readme-i18n.com/arajgor1/synapse?lang=ja) · [🇰🇷 KO](https://readme-i18n.com/arajgor1/synapse?lang=ko) · [🇮🇳 HI](https://readme-i18n.com/arajgor1/synapse?lang=hi) · [🇸🇦 AR](https://readme-i18n.com/arajgor1/synapse?lang=ar) · [🇷🇺 RU](https://readme-i18n.com/arajgor1/synapse?lang=ru) · [🇧🇷 PT](https://readme-i18n.com/arajgor1/synapse?lang=pt) · [🇮🇹 IT](https://readme-i18n.com/arajgor1/synapse?lang=it)

</div>

---

## Le problème

Les équipes d'agents IA s'étendent aujourd'hui sur plusieurs SDK fournisseurs. Il n'existe aucune couche d'audit qui les traverse tous.

- ❌ **Traces spécifiques à chaque fournisseur** — LangSmith journalise LangChain ; Phoenix journalise OpenInference ; Helicone journalise OpenAI. Aucun ne couvre dix SDK dans une même session.
- ❌ **Aucun `who did what` unifié** — lorsqu'un agent AutoGen et un agent CrewAI collaborent sur la même tâche, aucun outil ne vous donne les deux dans un seul journal.
- ❌ **Collisions silencieuses** — deux agents écrivent dans le même périmètre ; le dernier qui écrit l'emporte ; personne ne le remarque jusqu'à ce que la production casse.
- ❌ **Aucun artefact de conformité** — lorsqu'un régulateur demande « qu'a fait l'équipe agentique ? », vous ne pouvez pas lui remettre une source de vérité unique.
- ❌ **Aucune capture du raisonnement** — même lorsque les modèles émettent des blocs de réflexion (Anthropic extended thinking, raisonnement série o), la plupart des pipelines les ignorent.

## La solution

Synapse est un protocole léger de coordination + audit que vous ajoutez **au-dessus** de vos SDK de frameworks existants.

- ✅ **Un journal d'enveloppes multi-fournisseurs** — les enveloppes INTENTION, THOUGHT, RESOLUTION, CONFLICT, PIVOT, BELIEF et COST_REPORT de chaque adaptateur aboutissent dans une seule paire Postgres + Redis.
- ✅ **10 SDK fournisseurs prouvés en coopération** — voir le [bundle de build coopératif v32](bench/results/v32_app_bundle/) où 10 agents de frameworks ont collaboré pour construire une application Flask qui fonctionne réellement.
- ✅ **Raisonnement LLM capturé nativement** — Anthropic extended thinking + raisonnement série o + repli PSEUDO_THOUGHT pour les modèles texte brut. Logits/attention/états cachés HuggingFace pour l'auto-hébergement.
- ✅ **Détection de conflits + fusion automatique** — le routeur L2 intercepte les collisions avant qu'elles ne corrompent votre sortie. `MergePolicy.auto_merge` utilise votre LLM pour réconcilier.
- ✅ **Auditez aussi les traces existantes** — `synapse audit ./traces.json` lit OpenInference / LangSmith / Bedrock / Vertex / Azure / JSONL.

> Se place à côté — et non contre — les outils d'observabilité que vous utilisez déjà. Ils constituent la couche de trace au niveau des appels ; nous sommes la couche d'enveloppes multi-fournisseurs (audit · observabilité · conflit · intention · raisonnement). Ils sont complémentaires.

---

## Ce qui vient d'arriver (v0.2.8)

**Dix agents issus de dix SDK de frameworks différents ont collaboré sur une session Synapse
pour construire une application Todo Flask — et l'application fonctionne réellement.**

Le fichier produit [`bench/results/v32_app_bundle/main.py`](bench/results/v32_app_bundle/main.py)
sert `GET /todos → 200`. Le fichier [`envelopes.jsonl`](bench/results/v32_app_bundle/envelopes.jsonl)
contient des enveloppes INTENTION de `autogen_default`, `backend_engineer`
(crewai), `tools` (langgraph), `agent` (pydantic_ai) et d'autres — un
journal d'audit unifié entre fournisseurs. La chronologie complète figure dans
[`bench/PUBLIC_BENCHMARK.md`](bench/PUBLIC_BENCHMARK.md#phase-10--v028-zero-backlog-convergence-v21v28-2026-05-12).

| | Résultat |
|---|---|
| SDK fournisseurs en coopération | **10** — AutoGen, CrewAI, LangGraph, smolagents, Agno, LlamaIndex, Pydantic AI, OpenAI Agents SDK, Google ADK, Hermes |
| Fichiers produits | **10/10** (8 directs + 2 par repli) |
| INTENTIONs Synapse persistées | **8** dans Postgres, toutes étiquetées par fournisseur |
| L'application tourne (Flask test_client) | ✅ `GET /todos → 200` |
| Benchmark de convergence (v26 ↔ v27) | **10/10 V1_PASS déterministe, reproductible octet pour octet** |

Reproduisez localement en ~10 secondes :

```bash
git clone https://github.com/arajgor1/synapse && cd synapse
pip install flask
cd bench/results/v32_app_bundle
python -c "import main; print(main.app.test_client().get('/todos').status_code)"
# → 200
```

---

## Essayez-le en 60 secondes — sans infrastructure, sans variables d'environnement

```bash
pip install synapse-protocol-py

# Terminal 1 : tableau de bord de coordination en direct, le navigateur s'ouvre automatiquement
synapse watch --session demo

# Terminal 2 : exécutez n'importe quel code d'agent dans la même arborescence projet
SYNAPSE_SESSION_ID=demo python your_agent_script.py
```

C'est tout. **Pas de Redis, pas de Postgres, pas de variables d'environnement.** Mode zéro infrastructure (bus en mémoire + auto-SQLite dans `~/.synapse/state.db` + routeur L2 in-process lancé automatiquement) afin qu'un nouvel utilisateur voie une réelle valeur de coordination en deux commandes terminal.

Le tableau de bord se met à jour en direct : chaque appel `synapse.intend()` apparaît ; chaque collision inter-agents interceptée par le routeur in-process remonte avec l'attribution complète et les informations de périmètre.

Pour la coordination multi-processus, définissez `SYNAPSE_REDIS_URL` et `SYNAPSE_POSTGRES_DSN` et vous obtenez le mode live. Même code.

### Ou : auditez des exports de traces existants

```bash
pip install synapse-protocol-py
synapse audit ./traces.json
```

Prend en charge OpenInference / OTel · LangSmith · AWS Bedrock Agents · GCP Vertex Agent Builder · Azure AI Agent Service · JSONL brut — détectés automatiquement.

Pas de trace ? Essayez l'[outil d'audit hébergé](launch/hosted-audit/) (glissez-déposez un JSON de trace dans votre navigateur, zéro installation).

### Interceptez une vraie collision dans votre propre code (démo de 60 secondes)

```bash
git clone https://github.com/arajgor1/synapse
cd synapse/examples/crewai-marketing
python crew_no_synapse.py    # témoin : perd silencieusement le texte d'un rédacteur
python crew.py               # avec synapse : le travail des DEUX rédacteurs survit
```

`crew.py` exécute trois agents (Researcher → Writer → Editor) sur un répertoire partagé `drafts/`. Sans Synapse, l'Editor écrase silencieusement le Writer. Avec Synapse, le routeur in-process intercepte la collision de fichier, `IntentionHandle.has_conflicts` du second rédacteur vaut `True`, et la démo bascule vers une variante par agent via `MergePolicy.work_on_different_scope`.

---

## État de l'art et ce qui distingue Synapse

**Synapse est une implémentation open source prête pour la production dans la catégorie du *consensus sémantique* récemment formalisée par Vivek Acharya** (["Semantic Consensus: Process-Aware Conflict Detection and Resolution for Enterprise Multi-Agent LLM Systems"](https://arxiv.org/abs/2604.16339), arXiv 2604.16339, mars 2026).

Nous partageons la taxonomie des conflits et les métriques alignées sur SCF :
- **Resource Contention** ↔ `scope_overlap`
- **Causal Violation** ↔ `stale_base_overwrite`
- **Contradictory Intent** ↔ chemin de divergence BELIEF
- Plus l'indication de niveau de résolution SCF (politique / capacité / temporel) et le score de dérive SAS sur chaque audit.

Nous nous distinguons sur trois points :
1. **Audit sur des exports de traces existants** sans déploiement de middleware, sans patch du runtime d'agent et sans modèle de processus rédigé à la main. SCF exige un blocage en ligne ; Synapse s'exécute a posteriori sur ce que vos agents émettent déjà.
2. **Chemin de surveillance du système de fichiers pour les agents IDE/CLI** (Claude Code, Cursor, Codex CLI, Aider) qui n'exposent pas de hooks de coordination en direct.
3. **Preuves réelles sur de vrais SDK publiés.** Les 11 adaptateurs de frameworks (10 Python + 1 Node) ont été vérifiés par un dispatch réel piloté par LLM avec des INTENTIONs persistées de bout en bout dans une sandbox Modal — autogen, crewai, langgraph, smolagents, agno, llama_index, pydantic_ai, openai_agents, google_adk, hermes (Python) + openclaw (TypeScript). La preuve de build coopératif multi-fournisseurs dans [`bench/results/v32_app_bundle/`](bench/results/v32_app_bundle/) montre les 10 adaptateurs Python collaborant sur une session Synapse pour produire une application Flask exécutable, avec une reproductibilité octet pour octet d'une exécution à l'autre (v26 ↔ v27). Historique complet dans [`bench/PUBLIC_BENCHMARK.md`](bench/PUBLIC_BENCHMARK.md). L'évaluation de SCF, en revanche, utilise des agents simulés.

### Couverture des frameworks (10 Python + 1 Node)

| Framework | Synapse v0.2.8 | Point de hook |
|---|---|---|
| **AutoGen** (Microsoft) | ✅ livré | `FunctionTool.run` |
| **CrewAI** | ✅ livré | `Task.execute` |
| **LangGraph** (LangChain) | ✅ livré | `register_configure_hook` + patch `Runnable.ainvoke` |
| **smolagents** (HuggingFace) | ✅ livré | `Tool.__call__` |
| **Agno** | ✅ livré | `FunctionCall.execute` |
| **LlamaIndex** | ✅ livré | `BaseWorkflowAgent._call_tool` + `AgentWorkflow._call_tool` |
| **Pydantic AI** | ✅ livré | `AbstractToolset.call_tool` |
| **OpenAI Agents SDK** | ✅ livré | `function_tool` (avec `tool_choice="required"`) |
| **Google ADK** | ✅ livré | `BaseTool.run_async` |
| **Hermes Agent** | ✅ livré | `wrap_tool_call_for_synapse` |
| **OpenClaw** (TypeScript) | ✅ livré | Hook SDK Node |

Les 10 adaptateurs Python ont atteint **10/10 V1_PASS déterministe** avec reproductibilité octet pour octet
entre exécutions (v26 ↔ v27 confirmé). Les comptes d'intentions par adaptateur
correspondent exactement : `autogen=2 crewai=2 langgraph=2 hermes=0 smolagents=3 agno=2
llama_index=5 pydantic_ai=5 openai_agents=1 google_adk=1` — 23 au total, 9 enveloppes THOUGHT
capturées sur la route Anthropic. Historique complet des benchmarks :
[`bench/PUBLIC_BENCHMARK.md`](bench/PUBLIC_BENCHMARK.md).

Nous évaluons également sur le jeu de données **AgenticFlict** (Allamanis et al., arXiv 2604.03551 — 142 652 PR réelles d'agents de codage IA, 29 609 en conflit). Sur 5 408 PR appariées, Synapse atteint **F1 = 0.865, recall = 1.000, precision = 0.763** sur la sous-tâche structurelle de chevauchement de périmètre. Par agent : Claude Code F1 = 1.000, Cursor 0.970, Copilot 0.940, Devin 0.944, OpenAI Codex 0.786. Résultats complets : [`bench/results/agenticflict_benchmark.json`](bench/results/agenticflict_benchmark.json).

---

## La preuve empirique (multi-orchestrateur)

Deux ingénieurs, exécutant chacun leur propre agent IA sur le même dépôt, s'écraseront silencieusement et divergeront discrètement sur le schéma. **Aucune des alternatives ne l'intercepte. Synapse si.**

Maintenez le comportement des agents constant (exécution réelle multi-orchestrateur LangGraph, 8 mai 2026). Faites varier la stratégie de coordination.

| Stratégie | Perte silencieuse de fichiers | Conflits bruyants | Divergences de croyance détectées |
|---|---|---|---|
| Aucune coordination | **4 fichiers sur 8** | 0 | 0 sur 3 |
| Branches Git + fusion naïve | 0 | 4 (bruyants) | **0 sur 3** |
| PR + CI avec pytest en boucle | 3 | 1 | **1 sur 3** (uniquement de forme schéma) |
| coordination.md partagé | 2 | 0 | 0 sur 3 |
| **Synapse `MergePolicy.auto_merge`** | **0** | **4 fusionnés automatiquement** | **3 sur 3** |

Données sources + oracle de notation : [`bench/results/v02_pitch_phase1/`](bench/results/v02_pitch_phase1/RESULTS_REAL.md). Vérification honnête de confiance en conditions réelles pour chaque affirmation : [`bench/PUBLIC_BENCHMARK.md`](bench/PUBLIC_BENCHMARK.md).

---

## À quoi sert Synapse

Lorsque des agents IA partagent un état — le même dépôt, la même base de données, le même client — ils entrent en collision. Deux agents réécrivent le même fichier avec des idées différentes. Trois agents décident indépendamment de trois formules de revenus différentes. Le dernier qui écrit gagne, les contributions disparaissent silencieusement et personne ne s'en aperçoit avant que la production ne casse.

Synapse est le protocole + les bibliothèques open source qui **détectent, auditent et résolvent ces collisions** avant qu'elles ne corrompent votre sortie.

Il se place à côté — et non contre — les outils d'observabilité que vous utilisez déjà. Les collisions que LangSmith / Arize Phoenix / Langfuse journalisent, Synapse les intercepte et les résout.

## Ce que Synapse N'EST PAS

- Pas un autre outil d'observabilité des appels LLM. Utilisez [LangSmith](https://www.langchain.com/langsmith) / [Phoenix](https://phoenix.arize.com) / [Langfuse](https://langfuse.com) pour les traces et les évaluations. Nous nous plaçons au-dessus.
- Pas un framework de graphe de connaissances / GraphRAG / ontologie. Utilisez [Semantica](https://github.com/Hawksight-AI/semantica) / [LangChain-LlamaIndex](https://www.llamaindex.ai/) pour cela — Synapse coordonne les *agents* qui interrogent ces graphes, pas les graphes eux-mêmes. Ce sont des couches complémentaires.
- Pas un standard d'interopérabilité d'agents inter-fournisseurs. [A2A](https://github.com/a2aproject/A2A) couvre cela.
- Pas un standard d'accès aux outils. [MCP](https://modelcontextprotocol.io) couvre cela.
- Pas un nouveau framework d'agents. Nous encapsulons ceux que vous utilisez déjà ([LangGraph](https://github.com/langchain-ai/langgraph), [CrewAI](https://github.com/crewAIInc/crewAI), [AutoGen](https://github.com/microsoft/autogen), [Vercel AI SDK](https://sdk.vercel.ai) et 7 autres).

## Trois couches, un produit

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

## Hello-world en 60 secondes

### 1. Auditez vos journaux existants (aucune infrastructure requise)

```bash
pip install synapse-protocol-py
synapse audit ./your-langsmith-export.json
```

```
Found 23 silent conflicts across 8 sessions.
Estimated waste: ~15.4k tokens / ~$0.31.
Full report: ./synapse-audit-2026-05-08.html
```

La CLI d'audit lit le JSON OTel OpenInference, le JSON d'export LangSmith ou le JSONL générique. **Pas de Redis. Pas de Postgres. Pas d'intégration en direct.** Pointez-la simplement vers les données de trace dont vous disposez déjà.

### 2. Branchez-le dans votre stack en direct (3 lignes)

Une fois le problème identifié, installez le runtime live et ajoutez 3 lignes à votre code d'agent existant :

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

### 3. Activez l'auto-merge pour le cas qui compte

```python
synapse.install(
    framework="langgraph",
    merge_policy=synapse.MergePolicy.auto_merge,   # LLM-mediated merge on collision
    critical_scopes=["billing.*", "prod.deploy.*"],  # hard-block on these scopes
    emit_beliefs_from_tool_results=True,             # catch semantic conflicts
)
```

C'est toute la surface. **Apportez votre propre LLM**, auto-hébergé par conception, ne débite jamais automatiquement votre compte.

## Où Synapse aide (et où il n'aide pas)

Cinq capacités, un substrat indépendant du framework. Périmètre honnête issu des benchmarks v0.2.8 :

### Ce que Synapse fournit

| Capacité | Ce qu'elle vous apporte | Preuve dans ce dépôt |
|---|---|---|
| 🔎 **Audit** | Lit les traces OTel / OpenInference / LangSmith / Bedrock / Vertex / Azure / JSONL existantes et met au jour les collisions silencieuses. Zéro infrastructure. | `synapse audit ./traces.json` — voir [bench/results/agenticflict_benchmark.json](bench/results/agenticflict_benchmark.json) (F1 = 0.865 sur 5 408 PR appariées) |
| 📡 **Observabilité** | Un journal d'enveloppes unifié sur tous les SDK fournisseurs. Tableau de bord en direct + REST + WebSocket + MCP. | La page [`/builds/v32`](ui/src/app/builds/v32/) restitue le build coopératif de 10 fournisseurs à partir d'un journal d'enveloppes statique |
| ⚠️ **Détection de conflits** | L1 (règles) + L2 (routeur) + L3 (sémantique) intercepte les chevauchements de périmètre, les écrasements sur base obsolète et les divergences BELIEF avant qu'ils ne corrompent la sortie. | 10/10 V1_PASS déterministe sur 10 adaptateurs de frameworks (v26 ↔ v27 reproductible octet pour octet — 23 intentions, 9 THOUGHTs) |
| 🎯 **Capture d'intentions** | Chaque enveloppe INTENTION d'agent est persistée avec son périmètre, son action et le résultat attendu — étiquetée par fournisseur. | [v32 cooperative-build envelopes.jsonl](bench/results/v32_app_bundle/envelopes.jsonl) — 8 INTENTIONs provenant de 4 SDK fournisseurs distincts dans une session |
| 🧠 **Capture NLA / raisonnement** | Anthropic extended thinking + raisonnement série o + repli PSEUDO_THOUGHT pour les modèles simples + logits/attention/états cachés HuggingFace pour l'auto-hébergement. | `synapse.wrap_anthropic_for_thoughts` + `wrap_openai_for_thoughts` + `wrap_hf_model_for_nla` |

### Où il s'intègre dans votre stack

| Modèle | Valeur de Synapse |
|---|---|
| **Équipes agentiques multi-fournisseurs** (10 SDK différents dans une session) | ✅ **Le cas d'usage phare.** Le [bundle v32](bench/results/v32_app_bundle/) en est la preuve d'existence. |
| **Multi-équipes / multi-orchestrateurs** partageant une base de code | ✅ **Sécurité réelle.** Benchmark SDLC : cohérence 0.33 → 0.93 avec `auto_merge`. |
| **Lancement de sous-agents** (style Hermes, modèles en essaim) | ✅ **Sécurité réelle + audit.** Les enfants ne se connaissent pas entre eux ; Synapse donne au parent + à chaque enfant un journal unique. |
| **Auditer des données de traces existantes** à la recherche de collisions passées | ✅ **Audit réel.** Aucun faux positif, fonctionne sans infrastructure. |
| **Orchestrateur hiérarchique + travailleurs** (superviseur LangGraph, hiérarchie CrewAI) | ✅ **Observabilité + intention + NLA.** Un orchestrateur compétent gère la majorité de la déconflictualisation ; Synapse ajoute le journal d'enveloppes unifié, la persistance des intentions et la capture du raisonnement sur tous les SDK fournisseurs utilisés par les travailleurs. |
| **Agent unique** | ❌ **Ne l'installez pas.** Synapse ne fait légitimement rien pour les flux mono-agent. Utilisez-le lorsque ≥2 agents partagent un état. |

L'historique complet des benchmarks — y compris chaque itération qui n'a pas fonctionné et le correctif qui l'a fait fonctionner — se trouve dans [`bench/PUBLIC_BENCHMARK.md`](bench/PUBLIC_BENCHMARK.md).

## Installations

| Installation | Ce que vous obtenez | Dépendances lourdes |
|---|---|---|
| `pip install synapse-protocol-py` | CLI `synapse audit` + pipeline d'audit en lecture seule | aucune (pydantic + jsonschema uniquement) |
| `pip install 'synapse-protocol-py[live]'` | Ci-dessus + Bus + StateGraph + adaptateurs de frameworks + tableau de bord | client Redis, asyncpg, python-ulid |
| `pip install 'synapse-protocol-py[live,hosted]'` | Ci-dessus + ponts Anthropic / OpenAI / Gemini | + SDK fournisseurs |
| `pip install 'synapse-protocol-py[all]'` | Tout | tout ce qui précède |

```bash
# JavaScript / TypeScript ecosystem
npm install synapse-protocol
```

## Frameworks pris en charge (11 adaptateurs en Python + TypeScript)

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

Vous ne voyez pas le vôtre ? `synapse.intend()` (Python) et `synapse.intendWith()` (TypeScript) sont des API universelles de gestionnaire de contexte qui fonctionnent dans *n'importe quelle* base de code.

## Statut

**v0.2.9 — version actuellement publiée sur PyPI + npm.**

La version v0.2.8 a livré la preuve de build coopératif multi-fournisseurs (voir le
[bundle v32](bench/results/v32_app_bundle/)). v0.2.9 est le premier correctif :
déplace `python-ulid` des extras `[live]` vers les dépendances de base
afin que le mode zéro infrastructure (bus en mémoire + auto-SQLite) fonctionne réellement après
un simple `pip install synapse-protocol-py` sans nécessiter les extras `[live]`.

- Spécification du protocole : [`spec/protocol-v1.0/`](spec/protocol-v1.0/) (gelée à la v1.0)
- SDK Python : 374 tests réussis
- 11 adaptateurs de frameworks vérifiés de bout en bout (10 Python + 1 Node)
- Preuve de build coopératif multi-fournisseurs : [`bench/results/v32_app_bundle/`](bench/results/v32_app_bundle/) — 10 agents fournisseurs → 1 application Flask fonctionnelle
- Historique public des benchmarks : [`bench/PUBLIC_BENCHMARK.md`](bench/PUBLIC_BENCHMARK.md)
- Décisions d'architecture dans [`spec/adr/`](spec/adr/)
- Feuille de route : [`docs/roadmap/`](docs/roadmap/)

## Tests

```
Python:     374 tests passing
v0.2.6 → v0.2.8 regressions: 0
```

Exécutez avec `cd sdk-python && python -m pytest -q`.

## Benchmarks en direct (vrais appels LLM, vraies sandboxes Modal)

| # | Démo | Point clé |
|---|---|---|
| 1 | **Build coopératif d'application multi-fournisseurs (v32)** | **10 SDK fournisseurs → 1 app Flask, `GET /todos → 200`** |
| 2 | **Benchmark de convergence sur 10 adaptateurs (v26 ↔ v27)** | **10/10 V1_PASS déterministe, reproductible octet pour octet** |
| 3 | Backend clone d'Instagram (4 ingénieurs) | 3 écrasements sur base obsolète interceptés |
| 4 | Pipeline d'analyse de données (3 agents, fichiers disjoints) | 2 divergences BELIEF interceptées (conflits sémantiques invisibles au chevauchement de périmètre) |
| 5 | Démo d'auto-merge (3 ingénieurs + même fichier) | 3/3 champs préservés (contre 2/3 en référence) |
| 6 | Test inter-frameworks (LangGraph + CrewAI sur une session) | 3 conflits dont 2 inter-frameworks |
| 7 | **Benchmark SDLC — plateforme SaaS de facturation multi-locataire (6 agents, 4 étapes)** | **Cohérence 0.33 → 0.93** (amélioration de 2,8x) |
| 8 | Benchmark AgenticFlict (5 408 PR réelles d'agents de codage IA) | **F1 = 0.865, recall = 1.000** sur le chevauchement structurel de périmètre |

Chiffres complets + artefacts de capture : [`bench/PUBLIC_BENCHMARK.md`](bench/PUBLIC_BENCHMARK.md), [`bench/benchmarks.md`](bench/benchmarks.md) et [`bench/results/`](bench/results/).

## Auto-hébergé par conception

Synapse n'effectue jamais d'appel LLM payant sans votre configuration explicite `set_llm()`. Il n'existe pas de SaaS Synapse. Exécutez-le sur votre propre infrastructure avec `synapse up`.

## Licence

Apache 2.0 — voir [`LICENSE`](LICENSE).

## Contribuer

Issues + PR bienvenus. Voir [`CONTRIBUTING.md`](CONTRIBUTING.md) + [`CODE_OF_CONDUCT.md`](CODE_OF_CONDUCT.md). Les modifications de la spécification du protocole passent par [`spec/adr/`](spec/adr/) — ouvrez un ADR avant de proposer des changements incompatibles.

Pour les problèmes de sécurité, voir [`SECURITY.md`](SECURITY.md). Pour obtenir de l'aide, voir [`SUPPORT.md`](SUPPORT.md).

---

Créé par Aadit Rajgor · v0.2.9 · 2026
