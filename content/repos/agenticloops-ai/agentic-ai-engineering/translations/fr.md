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
**Construire des agents d'IA relève de l'ingénierie, pas de la magie. Arrêtez de lire sur les agents. Commencez à les construire.**

<img align="right" width="400" src=".docs/agentic-loop.gif" alt="La boucle agentique : un prompt rejoint le prompt système et les schémas d'outils dans le contexte, le LLM raisonne, exécute des outils, les résultats sont ajoutés au contexte et la boucle se répète jusqu'à ce qu'il puisse répondre" />

Voici le dépôt pour les ingénieurs qui veulent comprendre ce qui se cache derrière des agents populaires comme **Claude Code**, **Claude Cowork**, **Codex** et **GitHub Copilot** — et comment en construire un soi-même.

- 🔁 **Tout le parcours** — de votre premier appel LLM jusqu'à un environnement d'évaluation de production
- 🧱 **Aucun framework superflu** — juste une API LLM, quelques outils et une boucle
- 🌱 **Aucune expérience préalable en IA/ML requise** — les bases de Python et de la **curiosité** suffisent

💡 **Construisez-en un ce week-end.** Vous comprendrez mieux les agents qu'en lisant 100 articles de blog.

Si cela vous est utile, une ⭐️ étoile nous aide à savoir que nous sommes sur la bonne voie. Rejoignez la [💬 discussion](https://github.com/agenticloops-ai/agentic-ai-engineering/discussions) ou signalez un [🐛 problème](https://github.com/agenticloops-ai/agentic-ai-engineering/issues) — vos retours façonnent directement la suite.

<br clear="both" />

## 🎯 Pourquoi ce dépôt ?

- 📦 **Premiers principes, aucune boîte noire.** Vous construisez la boucle d'agent, l'exécuteur d'outils, la couche mémoire et l'environnement d'évaluation à partir de zéro — _avant_ d'introduire le moindre framework. Apprenez ce que chaque abstraction cache avant de la laisser le cacher pour vous.
- ⚡ **Exécutable en une commande.** `uv run --directory <tutorial> python <script>.py`. Pas de galère avec conda. Pas de chasse au noyau Jupyter.
- 🔬 **Nous démontons des agents de production.** La série Substack [_Disassembling AI Agents_](https://agenticloopsai.substack.com) rétro-ingénierie Claude Code, GitHub Copilot et OpenCode. Vous lisez comment fonctionnent les vrais agents, puis vous reconstruisez les briques ici.

## ❓ Pourquoi vous devez apprendre cela
La maîtrise des agents est le nouvel entretien sur les structures de données. Nous l'enseignons **à partir des premiers principes** : vous construisez la boucle, les appels d'outils, la mémoire et les évaluations vous-même avant même d'introduire un framework. Pas de magie. Pas de boîte noire. Juste les primitives, dans l'ordre où elles ont été inventées.

<table>
<tr>
<td width="22%" align="center" valign="middle">
<a href="https://ghuntley.com"><img src="https://avatars.githubusercontent.com/u/127353?v=4" width="72" alt="Geoffrey Huntley" /></a>
<br/>
<b>Geoffrey Huntley</b>
<br/>
<sub>créateur de <a href="https://ghuntley.com/ralph/">Ralph Wiggum</a></sub>
</td>
<td width="78%" valign="middle">
<em>Combien d'entre vous peuvent réellement sortir un tableau blanc et me construire un agent ? Pouvez-vous me montrer la boucle d'inférence ?</em>
<br/>
<b><em>Si vous ne savez pas cela, votre carrière est en danger.</em></b>
<br/>
<em>Qu'est-ce qu'un appel d'outil ? Si vous ne le savez pas, vous devez apprendre ce que c'est ainsi que tous ces fondamentaux. Je préfère les candidats qui savent ce qu'est un appel d'outil, comment fonctionne la boucle d'inférence, et qui peuvent le dessiner au tableau blanc — tout comme nous disions autrefois : montre-moi une liste chaînée, inverse-moi cette structure de données.</em>
<br/>
<em><b>C'est désormais une connaissance de base</b> parce que nous recevons des candidats qui savent répondre à ces questions.</em>
<br/>
<a href="https://www.youtube.com/clip/UgkxNl2grro6BiM_x9bGSH_xMOSl32fxvthr">▶️ Compétences et connaissances fondamentales indispensables en 2026 pour un SWE</a>
</td>
</tr>
</table>

**Toutes les réponses sont dans ce dépôt.** Ce qu'est un appel d'outil, comment fonctionne la boucle d'inférence, ce qui vit dans le contexte — vous ne vous contenterez pas de lire les réponses, vous les construirez de vos propres mains, dès [01 - Fondations](01-foundations/README.md). Au prochain entretien, ce sera vous au tableau blanc en train de dessiner la boucle.

## ⚡ Démarrage rapide en 60 secondes

```bash
brew install uv   # or: pipx install uv
git clone https://github.com/agenticloops-ai/agentic-ai-engineering.git
cd agentic-ai-engineering
cp .env.example .env   # add your Anthropic and/or OpenAI keys

uv run --directory 01-foundations/01-simple-llm-call python 01_llm_call_anthropic.py
```

C'est tout. Chaque tutoriel est autonome et idempotent — vous pouvez commencer n'importe où. Tous les détails d'installation sont dans [SETUP.md](SETUP.md). Ou [ouvrez dans Codespaces](https://codespaces.new/agenticloops-ai/agentic-ai-engineering) et ignorez complètement la configuration locale.

---

### 🎓 [01 - Fondations](01-foundations/README.md) ![new](https://img.shields.io/badge/new-brightgreen)

Vos premiers pas — d'un simple appel API à une boucle d'agent entièrement autonome. Construisez tout de zéro pour comprendre ce qui se passe réellement sous le capot.

1. **[Appel LLM simple](01-foundations/01-simple-llm-call/)** — Premier appel API avec suivi des jetons
2. **[Prompt Engineering](01-foundations/02-prompt-engineering/)** — Guider le comportement du modèle
3. **[Chat](01-foundations/03-chat/)** — Discussion interactive avec historique des messages
4. **[Utilisation d'outils](01-foundations/04-tool-use/)** — Activer l'appel de fonctions
5. **[Boucle d'agent](01-foundations/05-agent-loop/)** — Agents autonomes utilisant des outils
6. **[Navigateur de base de code](01-foundations/06-codebase-navigator/)** ![🏆 capstone](https://img.shields.io/badge/🏆_capstone-blue) — Le LLM augmenté avec RAG, outils et mémoire

### 🧩 [02 - Modèles d'agents efficaces](02-effective-agents/README.md) ![new](https://img.shields.io/badge/new-brightgreen)

Les modèles architecturaux qui séparent les démos jouets des vrais agents. Basé sur « [Building Effective Agents](https://www.anthropic.com/engineering/building-effective-agents) » d'Anthropic — apprenez quand chaîner, router, paralléliser ou déléguer.

1. **[Chaînage de prompts](02-effective-agents/01-prompt-chaining/)** — Pipelines séquentiels en plusieurs étapes
2. **[Routage](02-effective-agents/02-routing/)** — Classifier l'entrée, distribuer vers des gestionnaires spécialisés
3. **[Parallélisation](02-effective-agents/03-parallelization/)** — Fan-out/fan-in, appels d'outils en parallèle
4. **[Orchestrateur-Travailleurs](02-effective-agents/04-orchestrator-workers/)** — Décomposition dynamique des tâches
5. **[Évaluateur-Optimiseur](02-effective-agents/05-evaluator-optimizer/)** — Autocritique, affinement itératif
6. **[Humain dans la boucle](02-effective-agents/06-human-in-the-loop/)** — Portes d'approbation, escalade, retours
7. **[Rédacteur de contenu](02-effective-agents/07-content-writer/)** ![🏆 capstone](https://img.shields.io/badge/🏆_capstone-blue) — Agent complet combinant tous les modèles de workflow agentique

### 🧬 [03 - Techniques avancées](03-advanced-techniques/README.md) ![new](https://img.shields.io/badge/new-brightgreen)

Les problèmes pratiques d'ingénierie que vous rencontrez dès que les agents quittent le stade du prototype. Contexte, coût, mémoire, multimodalité, sécurité — résolus un tutoriel à la fois.

1. **[Sortie structurée](03-advanced-techniques/01-structured-output/)** — Mode JSON, schémas, génération contrainte
2. **[Streaming](03-advanced-techniques/02-streaming/)** — SSE, sortie jeton par jeton, appels d'outils en streaming
3. **[Ingénierie du contexte](03-advanced-techniques/03-context-engineering/)** — Stratégies de fenêtre, résumé, contexte des outils
4. **[Optimisation des coûts](03-advanced-techniques/04-cost-optimization/)** — Mise en cache des prompts, routage de modèles
5. **[Mémoire](03-advanced-techniques/05-memory/)** — Court terme, long terme, inspection de la mémoire
6. **[Techniques RAG](03-advanced-techniques/06-rag-techniques/)** — Recherche hybride, récupération agentique
7. **[Multimodal](03-advanced-techniques/07-multimodal/)** — Vision, génération d'images, audio
8. **[Garde-fous (Guardrails)](03-advanced-techniques/08-guardrails/)** — Filtrage d'entrée/sortie, modèles de sécurité

### 🧪 [04 - Tests et évaluation](04-testing-evaluation/README.md) ![new](https://img.shields.io/badge/new-brightgreen)

Les agents sont non déterministes — les tester exige une autre approche. Mesurez la qualité, détectez les régressions et gagnez en confiance avant la mise en production.

1. **[Tests unitaires d'agents](04-testing-evaluation/01-unit-testing-agents/)** — Simulation de LLM, tests déterministes
2. **[Évaluations (Evals)](04-testing-evaluation/02-evals/)** — Précision, qualité, benchmarks de régression
3. **[Traçage et débogage](04-testing-evaluation/03-tracing-debugging/)** — Observabilité pendant le développement
4. **[Red Teaming et sécurité](04-testing-evaluation/04-red-teaming-safety/)** — Tests adversariaux, garde-fous
5. **[Benchmarking](04-testing-evaluation/05-benchmarking/)** — Comparaison directe de modèles, prompts et architectures
6. **[Frameworks d'évaluation](04-testing-evaluation/06-eval-frameworks/)** — Intégration Promptfoo, Braintrust, Langfuse
7. **[Eval Harness](04-testing-evaluation/07-eval-harness/)** ![🏆 capstone](https://img.shields.io/badge/🏆_capstone-blue) — Pipeline complet d'évaluation combinant toutes les techniques

### 🔁 [05 - Ingénierie de la boucle](05-loop-engineering/README.md) ![coming soon](https://img.shields.io/badge/coming%20soon-orange)

Prenez la boucle d'agent brute et maîtrisez-la. Compétences, hooks, sandboxing, MCP, sous-agents et compaction — une surface de contrôle à la fois — transforment une boucle naïve en un véritable agent extensible.

1. **[Compétences (Skills)](05-loop-engineering/01-skills/)** — Agent Skills sur système de fichiers, divulgation progressive
2. **[Hooks et cycle de vie](05-loop-engineering/02-hooks-lifecycle/)** — Intercepter les événements avant/après outil et d'arrêt
3. **[Sandboxing](05-loop-engineering/03-sandboxing/)** — Isoler le code exécuté par l'agent avec des limites de ressources
4. **[Intégration MCP](05-loop-engineering/04-mcp/)** — Découvrir les outils des serveurs MCP, publier les vôtres
5. **[Sous-agents et délégation](05-loop-engineering/05-subagents/)** — Lancer des boucles enfants avec contexte isolé
6. **[Compaction de contexte](05-loop-engineering/06-context-compaction/)** — Compacter l'historique dans les boucles de longue durée
7. **[Agent extensible](05-loop-engineering/07-extensible-agent/)** ![🏆 capstone](https://img.shields.io/badge/🏆_capstone-blue) — Hooks + sandbox + MCP + sous-agents + compaction combinés

### 🏗️ [06 - Frameworks](06-frameworks/README.md) ![coming soon](https://img.shields.io/badge/coming%20soon-orange)

Un agent, dix implémentations. Construisez le même système avec chaque framework et comparez les compromis de vos propres mains.

1. **[Sans framework](06-frameworks/01-no-framework/)** — Ligne de base SDK brut
2. **[Pi](06-frameworks/02-pi/)** - Harnais d'agent minimal
3. **[LangGraph](06-frameworks/03-langgraph/)** — Orchestration basée sur des graphes
4. **[Pydantic AI](06-frameworks/04-pydantic-ai/)** — Agents typés en toute sécurité
5. **[Google ADK](06-frameworks/05-google-adk/)** — Agent Development Kit de Google
6. **[AWS Strands](06-frameworks/06-aws-strands/)** — SDK d'agents AWS
7. **[CrewAI](06-frameworks/07-crewai/)** — Collaboration multi-agents basée sur les rôles
8. **[AutoGen](06-frameworks/08-autogen/)** — Conversations multi-agents
9. **[LlamaIndex](06-frameworks/09-llamaindex/)** — Agents centrés sur les données
10. **[Semantic Kernel](06-frameworks/10-semantic-kernel/)** — Orchestration IA de Microsoft

### 🏭 [07 - Production](07-production/README.md) ![coming soon](https://img.shields.io/badge/coming%20soon-orange)

L'écart entre « ça marche sur mon ordinateur portable » et « ça tourne de manière fiable à grande échelle ». Principes, déploiement, surveillance, maîtrise des coûts et sécurité.

1. **[Agents 12-Factor](07-production/01-twelve-factor-agents/)** — Principes pour des agents de qualité production
2. **[Stratégies de déploiement](07-production/02-deployment-strategies/)** — Conteneurs, serverless, mise à l'échelle
3. **[Surveillance et observabilité](07-production/03-monitoring-observability/)** — Métriques, journaux, traçage en production
4. **[Optimisation des coûts](07-production/04-cost-optimization/)** — Budgets de jetons, cache, routage de modèles
5. **[Sécurité et garde-fous](07-production/05-security-guardrails/)** — Authentification, sandboxing, défense contre les injections
6. **[Gestion des erreurs et résilience](07-production/06-error-handling-resilience/)** — Nouvelles tentatives, solutions de repli, dégradation gracieuse


## 🗂️ Structure des tutoriels

Les tutoriels sont organisés en **modules** (`01-foundations`, `02-effective-agents`) qui progressent des bases aux concepts avancés. Chaque module contient des **tutoriels** numérotés qui s'appuient sur les leçons précédentes. Dans chaque dossier de tutoriel, vous trouverez :

- **Scripts Python** ![Python](https://img.shields.io/badge/Python-3.11+-3776AB?logo=python&logoColor=white) - Exemples autonomes et exécutables illustrant les concepts clés
- **README.md** - Explications détaillées, visites guidées du code et objectifs d'apprentissage

Vous pouvez explorer chaque script indépendamment ou suivre le parcours complet du début à la fin. Chaque module se termine par un projet ![🏆 capstone](https://img.shields.io/badge/🏆_capstone-blue) qui combine tous les concepts du module en un seul agent de niveau production.

## 📚 Lectures complémentaires

Les tutoriels vous apprennent à construire. Notre [Substack](https://agenticloopsai.substack.com) vous donne d'abord le modèle mental — une introduction fondamentale sur le fonctionnement réel des agents, suivie d'analyses détaillées de véritables agents de production que vous utilisez chaque jour. **Lisez l'article. Ouvrez le tutoriel. Reconstruisez le modèle.**

[**How Agents Work: The Patterns Behind the Magic**](https://agenticloopsai.substack.com/p/how-agents-work-the-patterns-behind) - la boucle agentique fondamentale à partir des premiers principes. Les quatre niveaux de modèles (one-shot → outil unique → ReAct → planification), le rôle du prompt système comme conception comportementale et le Ralph Mode comme boucle externe. Si vous ne lisez qu'une chose avant d'ouvrir le dépôt, lisez ceci. Va de pair avec → `01-foundations`.

## 💜 Soutenez-nous

Si vous trouvez ce projet utile, envisagez de nous soutenir :

[![Sponsor](https://img.shields.io/badge/Sponsor-Support_Us-ea4aaa?logo=githubsponsors&logoColor=white)](https://github.com/sponsors/agenticloops-ai)
## 💬 FAQ

**Module introuvable ?** Exécutez `uv sync` dans le répertoire de la leçon.

**Erreurs d'API ou échecs d'authentification ?** Vous avez besoin de clés API d'[Anthropic](https://console.anthropic.com/), d'[OpenAI](https://platform.openai.com/) ou des deux, selon les exemples exécutés. Consultez [SETUP.md](SETUP.md) pour plus de détails.


## ⚖️ Licence

Ce projet est sous licence MIT — voir le fichier [LICENSE](LICENSE) pour plus de détails.
