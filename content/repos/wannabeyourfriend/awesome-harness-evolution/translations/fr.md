<div align="center">
  <img src="assets/banner.jpg" alt="Awesome Harness Evolution" width="100%">
  <h1>Awesome Harness Evolution</h1>
  <p>Une liste de lecture sur le harness d'agent et la recherche qui l'automatise.</p>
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

**Le harness d'agent** est l'échafaudage d'exécution autour d'un modèle de langage : assemblage de prompts, interfaces d'outils, gestion du contexte, boucle de contrôle, orchestration de sous-agents, mémoire et analyse des sorties. À modèle fixé, il constitue souvent le plus grand levier sur la performance de bout en bout de l'agent ; [Le harness comme variable](#the-harness-as-a-variable) rassemble les benchmarks qui maintiennent le modèle fixe et font varier le harness. Jusqu'en 2025, il était conçu presque entièrement à la main.

---

## Chronologie de la recherche

<p align="center">
  <a href="assets/research-timeline.svg"><img src="assets/research-timeline.png" alt="Sélection de recherches sur l'évolution des harnesses de 2022 à septembre 2026, regroupées par période de première soumission et direction de recherche" width="100%"></a>
</p>

<p align="center"><em>Chronologie de la recherche sur l'évolution des harnesses : fondements, entraînement et évaluation en haut ; méthodes d'évolution de harness en bas.</em></p>

<details>
<summary>Logos des institutions et notes sur les sources</summary>

[Sources des affiliations des articles](assets/timeline-affiliations.json) · [Sources des logos](assets/institutions.json). Les logos restent la propriété de leurs détenteurs respectifs.

</details>

---

## Sommaire

- [🗺️ Chronologie de la recherche](#research-timeline)
- [🏛️ Fondements](#foundations)
  - [♾️ Lignée autoréférentielle](#self-referential-lineage)
- [🧬 Évolution du harness](#harness-evolution)
  - [🔍 Recherche et optimisation en amont](#ahead-of-time-search--optimization)
  - [🔄 Évolution au moment du test et en ligne](#test-time--online-evolution)
  - [🌀 Méta-harness et évolution récursive](#meta-harness--recursive-evolution)
  - [🛠️ Réparation, diagnostic et attribution](#repair-diagnosis--attribution)
- [🔗 Co-évolution modèle–harness](#modelharness-co-evolution)
- [🎓 Entraînement de modèles pour l'ingénierie de harness](#training-models-for-harness-engineering)
  - [✏️ Politiques d'édition de harness](#harness-editing-policies)
  - [🛠️ Infrastructure RL native du harness](#harness-native-rl-infrastructure)
  - [⚖️ Optimisation conjointe harness–poids](#joint-harnessweight-optimization)
  - [🧭 Orchestration et topologie apprises](#learned-orchestration--topology)
  - [🏗️ Conception automatisée d'agents et réécriture de l'échafaudage](#automated-agent-design--scaffold-rewriting)
- [🧩 Primitives du harness](#harness-primitives)
  - [🔄 Boucle d'agent et contrôle](#agent-loop--control)
  - [📦 Fourniture et compactage du contexte](#context-delivery--compaction)
  - [🧠 Mémoire et état](#memory--state)
  - [🔧 Interfaces d'outils](#tool-interfaces)
  - [🔌 Compétences (Skills)](#skills)
  - [⚙️ Orchestration et sous-agents](#orchestration--sub-agents)
- [📐 Architecture et études empiriques](#architecture--empirical-studies)
- [📊 Benchmarks et évaluation](#benchmarks--evaluation)
  - [🔬 Le harness comme variable](#the-harness-as-a-variable)
  - [🛠️ Capacité d'ingénierie de harness](#harness-engineering-capability)
  - [🧪 Benchmarks de tâches agentiques](#agentic-task-benchmarks)
- [⚖️ Preuves et critiques](#evidence--critique)
- [🌍 Environnements et évolution des environnements](#environments--environment-evolution)
- [🏭 Harnesses réels et infrastructure](#real-world-harnesses--infrastructure)
- [🔭 États de l'art (Surveys)](#surveys)
- [✍️ Articles de positionnement et blogs techniques](#position-papers--technical-blogs)
  - [📜 Textes fondateurs](#founding-texts)
  - [🔧 L'évolution du harness en pratique](#harness-evolution-in-practice)
  - [🧱 Ingénierie du contexte et des outils](#context-and-tool-engineering)
  - [📄 Articles de positionnement](#position-papers)
- [📚 Listes Awesome connexes](#related-awesome-lists)
- [🤝 Contribuer](#contributing)
- [📄 Licence](#license)

---

## Fondements

Travaux définitionnels et généalogiques : ce qu'*est* un harness et les premiers programmes ayant amélioré leur propre échafaudage.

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
<summary>Notes de lecture — auteurs, mécanismes et preuves</summary>

- **What makes a harness a harness: necessary and sufficient conditions for an agent harness** — Macedo, 2026-06. Constate que le terme « harness » est devenu polysémique (désignant tantôt le produit livré, tantôt l'échafaudage d'évaluation) et propose quatre éléments nécessaires et suffisants, vérifiés sur Claude Code, Codex CLI, Aider, Cline, OpenHands et SWE-agent. Le critère d'inclusion le plus direct disponible.
- **Harness Engineering: Anatomy, Architecture, and Evolution of Coding Agents — A Source-Code Study of Eleven Systems** — Barbaste et al., 2026-09. Rétro-ingénierie de onze agents de programmation en production selon une anatomie commune du harness (boucle, outils, gestion du contexte, contrôles de sécurité, orchestration, surfaces d'extension). La meilleure base empirique disponible sur ce qu'est réellement la *surface éditable* sur laquelle toute méthode d'évolution doit opérer.
- **ReAct: Synergizing Reasoning and Acting in Language Models** — Yao et al., 2022-10. La boucle Thought/Action/Observation que presque tout harness implémente. Positionnement historique : cette boucle constitue le substrat fixe que l'évolution de harness modifie désormais.
- **Self-Taught Optimizer (STOP): Recursively Self-Improving Code Generation** — Zelikman et al., 2023-10. Un programme d'échafaudage qui améliore son propre échafaudage. Le plus ancien précédent direct de toute cette lignée.
- **Darwin Gödel Machine: Open-Ended Evolution of Self-Improving Agents** — Zhang et al., 2025-05. Automodification ouverte basée sur une archive, avec modèle figé et harness auto-édité. L'ancêtre le plus cité de l'évolution de harness et l'affirmation la plus nette que l'artefact automodifié est l'échafaudage, et non les poids.
- **Externalization in LLM Agents: A Unified Review of Memory, Skills, Protocols and Harness Engineering** — Zhou et al., 2026-04. Situe la progression des agents comme un mouvement « des poids vers le contexte puis vers le harness », plaçant l'ingénierie de harness aux côtés de la mémoire, des compétences et des protocoles comme axes d'externalisation.
- **Code as Agent Harness** — Ning et al., 2026-05. Positionne le code comme substrat opérationnel pour le raisonnement, l'action et la vérification de l'agent plutôt que comme simple sortie, structuré en interface → mécanismes → mise à l'échelle sur des artefacts de code partagés. L'argument le plus clair expliquant *pourquoi* les harnesses exécutables sont évolutifs d'une manière que les échafaudages purement basés sur des prompts ne sont pas.
- **Natural-Language Agent Harnesses** — Pan et al., 2026-03. Externalise la logique de contrôle sous forme d'artefacts portables en langage naturel exécutés par un moteur partagé, afin que la conception du harness puisse être inspectée, versionnée et transférée au lieu d'être enfouie dans du code de contrôleur spécifique.
- **Agents Learn Their Runtime: Interpreter Persistence as Training-Time Semantics** — May et al., 2026-03. Expérience contrôlée isolant la persistance d'état de l'interpréteur : un décalage entre la persistance au déploiement et la sémantique d'entraînement du modèle entraîne ~80 % d'erreurs de variables manquantes ou ~3,5× de surcoût en tokens. Preuve que certains choix de harness sont une sémantique apprise à respecter, et non des paramètres libres.

</details>

### Lignée autoréférentielle

1. Language Agents as Optimizable Graphs. [[Paper]](https://arxiv.org/abs/2402.16823) `arXiv 2024-02`
1. Gödel Agent: A Self-Referential Agent Framework for Recursive Self-Improvement. [[Paper]](https://arxiv.org/abs/2410.04444) `arXiv 2024-10`
1. SGM: A Statistical Gödel Machine for Risk-Controlled Recursive Self-Modification. [[Paper]](https://arxiv.org/abs/2510.10232) `arXiv 2025-10`
1. The Red Queen Gödel Machine: Co-Evolving Agents and Their Evaluators. [[Paper]](https://arxiv.org/abs/2606.26294) `arXiv 2026-06`
1. Mendel Gödel Machine: Recursive Self-Improving Coding Agents via Comparative Evolution. [[Paper]](https://arxiv.org/abs/2608.07645) `arXiv 2026-08`


<details>
<summary>Notes de lecture — auteurs, mécanismes et preuves</summary>

- **Language Agents as Optimizable Graphs** — Zhuge et al., 2024-02. GPTSwarm modélise les agents sous forme de graphes de calcul et optimise les prompts des nœuds *et* la connectivité du graphe, point de départ du traitement de la topologie comme objet recherchable.
- **Gödel Agent: A Self-Referential Agent Framework for Recursive Self-Improvement** — Yin et al., 2024-10. Les agents modifient leur propre logique guidés uniquement par un prompting de haut niveau, sans routine d'optimisation prédéfinie.
- **SGM: A Statistical Gödel Machine for Risk-Controlled Recursive Self-Modification** — Wu et al., 2025-10. Remplace les preuves des machines de Gödel par des tests de confiance et un budget d'erreur global, n'admettant les auto-éditions que lorsque la supériorité est certifiée. La réponse formelle à « quand est-il sûr de conserver une auto-édition ».
- **The Red Queen Gödel Machine: Co-Evolving Agents and Their Evaluators** — Iacob et al., 2026-06. Remet en cause l'hypothèse du vérificateur fixe sur laquelle repose toute autre boucle d'auto-amélioration, en faisant co-évoluer l'évaluateur aux côtés de l'agent. Fournit des preuves directes qu'un relecteur fixe sur-accepte.
- **Mendel Gödel Machine: Recursive Self-Improving Coding Agents via Comparative Evolution** — Liu et al., 2026-08. Ajoute la mutation multitâche et l'hybridation entre lignées à l'automodification clonale, avec des preuves de convergence sous un paysage d'adaptation additif.

</details>

---

## Évolution du harness

### Recherche et optimisation en amont

Le harness est trouvé avant le déploiement, par recherche ou par une boucle d'optimisation externe.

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
<summary>Notes de lecture — auteurs, mécanismes et preuves</summary>

- **JIT-Agent: Scaling Harness Intelligence via Just-in-Time Harness Evolution** — Zhang et al., 2026-08. Entraîne un modèle de harness à synthétiser à la volée des harnesses adaptés à la tâche pour des LLM agentiques standards arbitraires, en formalisant le harness comme un artefact générable par machine selon un protocole fixe à quatre modules. Rapporte des gains sur DeepSearchQA, PinchBench et OdysseyBench, avec des harnesses compétitifs face aux environnements d'exécution matures.
- **Meta-Harness: End-to-End Optimization of Model Harnesses** — Lee et al., 2026-03. Un optimiseur en boucle externe sur le code décidant quoi stocker, récupérer et présenter au modèle, motivé par le constat que les optimiseurs de texte existants compressent trop agressivement les retours dans ce cadre.
- **AutoHarness: improving LLM agents by automatically synthesizing a code harness** — Lou et al., 2026-03. Synthétise du code de contrainte à l'exécution à partir des schémas d'outils et des spécifications de tâches, motivé par des données d'échec concrètes (78 % des défaites de Gemini-2.5-Flash dans une compétition d'échecs Kaggle GameArena provenaient de coups illégaux). Déplace l'application des contraintes de la validation statique de schéma vers des garde-fous en code synthétisé.
- **Agentic Harness Engineering: Observability-Driven Automatic Evolution of Coding-Agent Harnesses** — Lin et al., 2026-04. Une boucle fermée pour faire évoluer les harnesses d'agents de programmation, identifiant trois obstacles à l'automatisation : un espace d'actions hétérogène entre composants éditables, des trajectoires trop volumineuses pour y attribuer les responsabilités et des éditions dont l'effet est difficile à isoler. L'observabilité est la réponse proposée.
- **HARBOR: Automated Harness Optimization** — Sengupta & Wang, 2026-04. Soutient que la conception de harness (compactage de contexte, mise en cache d'outils, mémoire sémantique, réutilisation de trajectoires, prédiction spéculative d'outils) est un problème de machine learning de premier ordre, car le harness domine les agents à long horizon en lignes de code et en complexité opérationnelle.
- **HarnessCompass: Guiding Automatic Harness Evolution toward Generalizable and Effective Agent Harnesses** — Zhang et al., 2026-08. Identifie deux modes d'échec dans l'évolution automatique de harness existante (surapprentissage sur les tâches d'évolution et dépendance exclusive aux signaux dérivés des trajectoires) et ajoute un guidage pour les contrer.
- **StarHarness: Evolving Harnesses with Stratified Search for Enterprise Environments** — Esakkiraja et al., 2026-08. Stratifie la recherche selon le mode d'échec de référence et sépare strictement les ensembles de tâches visibles par le proposeur, invisibles par le proposeur et réservés (held-out), avec les poids du modèle figés. La séparation entraînement/évaluation réservée la plus stricte de cette lignée.
- **DarwinX: Evolving Agent Harnesses Through Natural Selection** — Zhang et al., 2026-08. Recherche de harness basée sur une population plutôt que sur une seule lignée, avec un contrat préserver-et-étendre et une archive de recombinaison. Motivée explicitement par l'écart entre les scores proxy dans la boucle et les performances hors échantillon.
- **HarnessBank: Semantic Gene-Bank Search with Gated Verification for Agent-Harness Self-Evolution** — Luo et al., 2026-07. Traite l'évolution du harness comme récupération-plus-vérification : une banque réutilisable d'éditions de harness avec vérification par portes plutôt qu'une proposition à neuf à chaque tour.
- **AutoSaddler: Automatic Harness Optimization with Durable Updates from Agent Execution Traces** — Park et al., 2026-08. Cadre l'amélioration du harness comme un apprentissage hors ligne sur des mini-lots d'échecs (diagnostic de traces, correctifs de code structurés, sélection validée) afin que les mises à jour soient durables plutôt que réactives.
- **Ecdysis: Efficient and Effective Training of Runtime Harnesses for LLM Agents** — Yue et al., 2026-09. Utilise l'agrégation par lots d'échecs inter-instances pour séparer les lacunes propres au modèle de celles liées au harness, soit le problème d'attribution auquel tout entraîneur de harness est confronté.
- **HarnessX: A Composable, Adaptive, and Evolvable Agent Harness Foundry** — Chen et al., 2026-06. Une fonderie plutôt qu'une méthode : composition plus adaptation plus évolution, ciblant la situation où chaque nouveau modèle ou tâche exige encore un échafaudage sur mesure et où les traces d'exécution sont rarement distillées en améliorations.
- **Better Harnesses, Smaller Models: Building 90% Cheaper Agents via Automated Harness Adaptation** — Yang et al., 2026-07. Associe des modes d'échec à des stratégies d'adaptation du harness et vise le coût plutôt que la précision maximale. La preuve la plus solide côté coûts que le choix du harness peut partiellement remplacer la taille du modèle.
- **Scaling Laws for Agent Harnesses via Effective Feedback Compute** — Zhang et al., 2026-05. Soutient que la dépense brute au moment du test ne distingue pas le retour utile de l'interaction redondante, et propose le calcul de retour effectif comme grandeur mesurable.
- **Verify Smarter, Evolve Further: Efficient Harness Evolution through Behavior-Aware Verification** — Xu et al., 2026-08. Cible le principal goulot d'étranglement de calcul du domaine : le coût de vérification des éditions candidates du harness.
- **AutoRef: Harness Optimization for Agentic Multi-Reference Image Generation** — Oshima et al., 2026-09. Au lieu de réentraîner les générateurs d'images, AutoRef optimise automatiquement le harness d'agent qui les entoure. En améliorant le prompting, la génération de brouillons diversifiés, le diagnostic d'échecs, la révision et la sélection, il améliore nettement la génération multi-référence avec des modèles figés.
</details>

### Évolution au moment du test et en ligne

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
<summary>Notes de lecture — auteurs, mécanismes et preuves</summary>

- **TTHE: Test-Time Harness Evolution** — Nie et al., 2026-07. Soutient qu'optimiser un harness avant le déploiement puis le figer limite l'adaptation, et fait évoluer le harness exécutable au moment du test. L'une des présentations les plus nettes de la séparation AOT versus temps de test.
- **Adaptive Auto-Harness: Sustained Self-Improvement for Agentic System Deployment on Open-Ended Task Streams** — Liu et al., 2026-06. Souligne que les systèmes auto-harness tels qu'A-Evolve, GEPA et Meta-Harness sont évalués sur des benchmarks hors ligne fixes, alors que les déploiements réels présentent des flux de tâches ouverts avec des historiques croissants et des exigences hétérogènes.
- **Self-Harness: Harnesses That Improve Themselves** — Zhang et al., 2026-06. Exécute une boucle itérative miner-les-faiblesses → proposer-un-harness → valider-la-proposition sans ingénieur humain ni agent superviseur plus fort, motivée par le fait qu'une conception efficace de harness dépend du modèle et ne passe donc pas à l'échelle manuellement.
- **Evolving Agents in the Dark: Retrospective Harness Optimization via Self-Preference** — Pan et al., 2026-06. Supprime l'ensemble de validation avec vérité terrain que presque toute méthode d'optimisation de harness suppose, en utilisant à la place l'auto-préférence sur des trajectoires rétrospectives. Pertinent partout où il n'existe pas de données étiquetées pour la tâche cible.
- **EvolveNet: Collaborative Harness Evolution for Agent Self-Improvement** — Nie et al., 2026-08. Remet en cause l'hypothèse selon laquelle toute expérience d'exécution doit être acheminée vers un unique optimiseur, en faisant plutôt évoluer collaborativement un réseau de harnesses.
- **Hierarchical Self-Improvement: A Framework for Task-Specific Evolvable Agent Harnesses** — Zhou, 2026-08. Attribue à chaque famille de tâches son propre harness, permuté à chaud via un point d'injection fixe et réécrit à partir des retours de l'environnement, le modèle restant figé de bout en bout.
- **Continual Harness: Online Adaptation for Self-Improving Foundation Agents** — Karten et al., 2026-05. Adaptation du harness en ligne sans réinitialisation *au sein d'un même épisode*, pour des agents incarnés confrontés à une observabilité partielle à long horizon. L'article le plus clair sur « s'adapter pendant l'exécution, pas entre les exécutions ».
- **Adapting the Interface, Not the Model: Runtime Harness Adaptation for Deterministic LLM Agents** — Xu et al., 2026-05. Positionne l'adaptation de l'interface à l'exécution comme un complément moins coûteux à l'entraînement d'agents centré sur le modèle.
- **Learning to Control LLM Agent Harnesses with Offline Reinforcement Learning** — Yi & Song, 2026-07. Formalise le fonctionnement du harness comme un MDP de harness à horizon fini, avec un contrôleur léger sélectionnant des actions d'exécution structurelles tandis que le LLM reste figé. Le cadrage de théorie du contrôle le plus explicite pour le fonctionnement du harness.
- **PILOT in the Loop: Live Self-Improvement for Long-Horizon Agents** — Xiao et al., 2026-08. S'améliore à partir de l'expérience pendant l'exécution plutôt que seulement après la fin de l'épisode.
- **Recursive Experiential-Working Memory Evolution for Long-Horizon Agent Harnesses** — Yu et al., 2026-08. Cible spécifiquement le composant mémoire et gestion de contexte, motivé par des historiques croissants qui obscurcissent l'état de la tâche et désalignent l'invocation des compétences.
- **Harness Continual Learning: Continual Adaptation Beyond Model Parameters** — Kang et al., 2026-08. Recadre l'apprentissage continu comme se produisant dans le harness plutôt que dans les poids. Un ancrage conceptuel utile pour toute la liste.
- **Living-Harness Is an Interactive-Agent Evolver** — Du et al., 2026-07. Répond au constat que les échecs post-épisode se répètent parce que l'expérience n'est pas réinjectée dans le harness, et rend l'évolution continue plutôt que par tours.
- **EvoUndo: Recoverability-Constrained Self-Evolution for LLM Agent Harnesses** — Sah et al., 2026-08. Ajoute des contraintes de récupérabilité afin que les éditions nuisibles du harness soient annulables ; l'angle sécurité de la même boucle.
- **DemoEvolve: Overcoming Sparse Feedback in Agentic Harness Evolution with Demonstrations** — Che et al., 2026-05. Étudie l'évolution du harness comme une adaptation rapide efficace en échantillons et injecte des démonstrations pour gérer un retour scalaire épars.
- **DREvo: Distilling Recalibrated Historical Experience for Harness Self-Evolution** — Guo et al., 2026-07. Compresse et recalibre l'expérience historique au lieu de la rejouer brute, un contrepoint à l'approche par défaut « garder chaque trace sur un système de fichiers ».
- **HarnessEvolve: Learning from Reference Trajectories for Reliable Agent Self-Evolution** — Jiang et al., 2026-09. Ancre les éditions de harness dans des trajectoires de référence, ciblant les éditions peu fiables et non fondées qui minent les boucles d'auto-évolution.
- **RobustSGPO: Search-Space Control for Agent Harness Evolution** — Zhao et al., 2026-09. Contraint l'*espace de recherche* plutôt que la politique de proposition, laissant la portée d'édition et le choix d'opération moins libres que ne le fait l'optimisation par gradient sémantique.
- **From General Agents to RCA Experts: A Self-Evolving Harness for Root Cause Analysis** — Huang et al., 2026-08. Une verticale de domaine en production : un harness auto-évolutif pour l'analyse de cause racine, où l'agent généraliste est spécialisé en faisant évoluer son harness plutôt que ses poids.

</details>

### Méta-harness et évolution récursive

La boucle d'évolution elle-même devient l'objet d'optimisation.

1. The Last Harness You'll Ever Build. [[Paper]](https://arxiv.org/abs/2604.21003) `arXiv 2026-04`
1. SKIMIX: Multi-Agent Harness-Time Scaling with Skill Mixture for Dynamic Harness Engineering. [[Paper]](https://arxiv.org/abs/2607.27994) `arXiv 2026-07`
1. Harness Handbook: Making Evolving Agent Harnesses Readable,Navigable, and Editable. [[Paper]](https://arxiv.org/abs/2607.13285) `arXiv 2026-07`
1. AutoDesign: Meta-Harness Optimization for Long-Horizon Agentic Design. [[Paper]](https://arxiv.org/abs/2608.13560) `arXiv 2026-08`
1. MOSS: Self-Evolution through Source-Level Rewriting in Autonomous Agent Systems. [[Paper]](https://arxiv.org/abs/2605.22794) `arXiv 2026-05`


<details>
<summary>Notes de lecture — auteurs, mécanismes et preuves</summary>

- **The Last Harness You'll Ever Build** — Seong et al., 2026-04. Imbrique une boucle interne d'évolution de harness dans une boucle externe de méta-évolution. L'exposé le plus clair du cadrage récursif et l'article qui appelle le plus directement la critique « est-ce que cela se cumule vraiment ? ».
- **SKIMIX: Multi-Agent Harness-Time Scaling with Skill Mixture for Dynamic Harness Engineering** — Luo, 2026-07. Cadre l'ingénierie de harness comme un problème de mise à l'échelle au moment du test avec un mélange de compétences sur plusieurs agents éditeurs.
- **Harness Handbook: Making Evolving Agent Harnesses Readable,Navigable, and Editable** — Wang et al., 2026-07. Traite la *lisibilité* du harness comme le goulot d'étranglement de l'édition automatisée, en complément de l'approche par observabilité.
- **AutoDesign: Meta-Harness Optimization for Long-Horizon Agentic Design** — Luo et al., 2026-08. Étend l'optimisation méta-harness au-delà du code et du QA vers des tâches de conception multimodale à long horizon.
- **MOSS: Self-Evolution through Source-Level Rewriting in Autonomous Agent Systems** — Cai et al., 2026-05. Réécrit l'ensemble du système agentique au niveau du code source, au motif que les systèmes agentiques déployés sont autrement statiques et que les échecs récurrents persistent jusqu'à ce qu'un humain publie une mise à jour.

</details>

### Réparation, diagnostic et attribution

Les harnesses évolués cassent. Avant de pouvoir en réparer un, il faut savoir ce qui est cassé.

1. From Failed Trajectories to Reliable LLM Agents: Diagnosing and Repairing Harness Flaws. [[Paper]](https://arxiv.org/abs/2606.06324) `arXiv 2026-06`
1. Harness-R1: Learning to Edit Executable Runtime Harnesses from Agent Failure Trajectories. [[Paper]](https://arxiv.org/abs/2608.02276) `arXiv 2026-08`
1. Model or Harness? An Interaction-Centric Taxonomy for Localizing Agent Failures. [[Paper]](https://arxiv.org/abs/2607.28802) `arXiv 2026-07`
1. Don't Blame the Large Language Model: How Agent Harness Evolution Shapes Coding Agent Quality. [[Paper]](https://arxiv.org/abs/2607.03691) `arXiv 2026-07`


<details>
<summary>Notes de lecture — auteurs, mécanismes et preuves</summary>

- **From Failed Trajectories to Reliable LLM Agents: Diagnosing and Repairing Harness Flaws** — Chen et al., 2026-06. Construit une représentation de trace sensible au harness reliant les étapes d'exécution aux artefacts qui les ont façonnées, puis applique des opérateurs de réparation ciblés avec validation consciente des régressions. Soutient que les méthodes existantes modifient le harness sans diagnostiquer d'abord quel composant est fautif.
- **Harness-R1: Learning to Edit Executable Runtime Harnesses from Agent Failure Trajectories** — Shao et al., 2026-08. Édition de harness conditionnée aux échecs et consciente du cycle de vie : le modèle apprend à éditer le harness exécutable à partir des échecs qu'il a produits. L'exemple le plus net d'*entraînement* plutôt que de simple prompting d'un ingénieur de harness.
- **Model or Harness? An Interaction-Centric Taxonomy for Localizing Agent Failures** — Raj et al., 2026-07. Taxonomie d'attribution pour décider si un échec appartient au modèle ou au harness, la couche de diagnostic dont dépend toute la boucle d'évolution.
- **Don't Blame the Large Language Model: How Agent Harness Evolution Shapes Coding Agent Quality** — Sghaier et al., 2026-07. Étude empirique quantifiant quelle part de la variance de qualité des agents de programmation est due au harness plutôt qu'au modèle. À lire en parallèle de la section critique.

</details>

---

## Co-évolution modèle–harness

Travaux qui refusent de figer le modèle. Le harness devient un objet du temps d'entraînement parce qu'il détermine de quelles trajectoires le modèle apprend.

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
<summary>Notes de lecture — auteurs, mécanismes et preuves</summary>

- **Recursive Harness Self-Improvement** — Lee et al., 2026-07. Introduit l'apprentissage harness-in-the-loop : les harnesses sont des composants générateurs de données dont les traces façonnent les futurs modèles de fondation, ils doivent donc être optimisés pour la qualité des traces autant que pour la performance immédiate.
- **WHALE: A Simple Recipe for Joint Harness-Weight Optimization** — Kim et al., 2026-09. Optimise conjointement le harness et les poids du modèle, soutenant qu'une optimisation isolée de l'un ou l'autre laisse de la performance inutilisée. Partage des auteurs avec Meta-Harness, se positionnant comme la direction suivante.
- **HarnessForge: Joint Harness and Policy Evolution for Adaptive Agent Systems** — Chen et al., 2026-06. Fait co-évoluer harness et politique, rapportant des gains par rapport aux baselines harness seul et politique seule, et soutenant que la compatibilité harness–politique est elle-même essentielle.
- **HELIX: Model-Harness Co-evolution for Recursive Self-Improvement** — Fan & Huang, 2026-08. Co-évolution explicitement formulée comme auto-amélioration récursive.
- **Co-Evolving Harnesses and Models: On-Policy Correction Helps Weaker Models Catch Up Where Imitation Fails** — Yu et al., 2026-09. Montre que la correction on-policy dans la co-évolution de harness aide de manière disproportionnée les modèles plus faibles, un résultat aux allures de loi d'échelle pour l'axe harness.
- **SafeEvolve: Harness-Policy Co-Evolution from Agent Experience for Safety Alignment** — Mao et al., 2026-09. Co-évolution avec un objectif d'alignement de sécurité, notant que la co-évolution expose de nouveaux risques tant dans le modèle que dans le harness.
- **Harnesses for Inference-Time Alignment over Execution Trajectories** — Wang et al., 2026-05. Relie la conception de harness à l'alignement au moment de l'inférence sur les trajectoires d'exécution, traitant le harness comme le mécanisme qui maintient aligné le comportement à long horizon.
- **Ornith-1.0: Self-Scaffolding LLMs for Agentic Coding** — Ornith Team, 2026-06. Modèles ouverts de programmation agentique (9B/31B denses, 35B/397B MoE) traitant l'échafaudage comme un objet apprenable co-évoluant avec la politique : chaque étape RL propose un échafaudage raffiné conditionné à la tâche et à l'échafaudage précédemment utilisé pour elle, génère une solution sous cet échafaudage et rétropropage la récompense du rollout aux deux étapes. Entraîné par GRPO au niveau du token pondéré par l'obsolescence sur des rollouts en pipeline asynchrone, avec le reward hacking au niveau de l'échafaudage contenu par trois couches : une frontière de confiance externe immuable sur l'environnement, la surface d'outils et l'isolation des tests ; un moniteur déterministe qui annule les violations de frontière et les retire de l'avantage ; et un juge LLM figé faisant office de veto au-dessus du vérificateur. Chiffres annoncés par le fournisseur à la sortie : 397B à 77,5 sur Terminal-Bench 2.1 et 82,4 sur SWE-bench Verified.
- **Ornith-1.5: From Self-Scaffolding to Self-Improvement** — Ornith Team, 2026-08. Étend Ornith-1.0 en générant également les tâches d'entraînement : chaque cycle propose une tâche au-delà de la frontière actuelle, construit un échafaudage spécifique à la tâche et exécute des rollouts de solutions, les trois étapes étant optimisées par GRPO sous des récompenses distinctes. La récompense de tâche multiplie la validité (porte stricte — une tâche invalide vaut zéro), la difficulté frontière (une gaussienne sur le taux de succès du rollout, centrée sur 0,2) et la nouveauté par rapport à un tampon de tâches antérieures ; la récompense du harness multiplie alignement avec la tâche, fidélité de récompense et résistance au hacking. Chiffres annoncés par le fournisseur : 397B à 86,1 sur Terminal-Bench 2.1 et 56,0 sur DeepSWE, contre 8,0 sur DeepSWE pour le modèle 1.0 de même taille.

</details>

---
## Entraînement de modèles pour l'ingénierie de harness

### Politiques d'édition de harness

L'espace d'actions du modèle *est* la modification du harness.

1. **Harness-R1** — Shao et al., 2026-08. Listé en entier sous [Réparation, diagnostic et attribution](#repair-diagnosis--attribution) ; le cas le plus net d'un modèle entraîné à éditer des harnesses exécutables à partir de ses propres échecs.
1. EvoHarness-RL: Learning Self-Evolving Runtime Harness for Long-Horizon LLM Agents. [[Paper]](https://arxiv.org/abs/2608.05446) `arXiv 2026-08`
1. Harness-Aware Self-Evolving: Co-Evolving Model Weights, Harness, and Task Solutions. [[Paper]](https://arxiv.org/abs/2607.03935) `arXiv 2026-07`
1. ToolSelf: Unifying Task Execution and Self-Reconfiguration via Tool-Driven Emergent Adaptation. [[Paper]](https://arxiv.org/abs/2602.07883) `arXiv 2026-02`
1. SkillMaster: Toward Autonomous Skill Mastery in LLM Agents. [[Paper]](https://arxiv.org/abs/2605.08693) `arXiv 2026-05`
1. PATS: Policy-Aware Training Scaffolding for Agentic Reinforcement Learning. [[Paper]](https://arxiv.org/abs/2607.21419) `arXiv 2026-07`
1. ExecCritic: Learn to Test, Test to Improve for Coding Agents. [[Paper]](https://arxiv.org/abs/2609.09133) `arXiv 2026-09`


<details>
<summary>Notes de lecture — auteurs, mécanismes et preuves</summary>

- **EvoHarness-RL: Learning Self-Evolving Runtime Harness for Long-Horizon LLM Agents** — Ning et al., 2026-08. Deux étapes : un fine-tuning supervisé du harness enseigne l'espace d'actions du harness, puis un GRPO sensible au coût apprend *quand* lire, mettre à jour et consolider l'état de l'agent. Documente notamment le « recuit de harness » (harness annealing), où des motifs récurrents du harness sont réabsorbés dans les poids, un mécanisme concret pour l'argument de co-évolution.
- **Harness-Aware Self-Evolving: Co-Evolving Model Weights, Harness, and Task Solutions** — Luo et al., 2026-07. RL agentique où un unique modèle soit résout la tâche, soit édite des composants du harness, dans un seul espace d'actions multi-tours. La tentative la plus directe de faire de l'édition de harness une action RL plutôt qu'un pipeline séparé.
- **ToolSelf: Unifying Task Execution and Self-Reconfiguration via Tool-Driven Emergent Adaptation** — Zhou et al., 2026-02. Abstrait les changements de configuration à l'exécution (sous-objectifs, boîtes à outils, modes de gestion du contexte) comme un outil dans le propre espace d'actions de la politique, entraîné par SFT avec échantillonnage par rejet puis RL au niveau de la trajectoire.
- **SkillMaster: Toward Autonomous Skill Mastery in LLM Agents** — Yang et al., 2026-05. Entraîne des agents à créer, affiner et sélectionner leurs propres compétences, avec des estimations d'avantage distinctes pour les décisions de résolution de tâches et d'*édition* de compétences.
- **PATS: Policy-Aware Training Scaffolding for Agentic Reinforcement Learning** — Shi et al., 2026-07. L'échafaudage d'*entraînement* s'adapte en ligne à partir des statistiques de succès de la politique, délibérément maintenu hors de l'objectif différentiable. Un cas rare où l'échafaudage évolue pendant l'entraînement plutôt que pendant le déploiement.
- **ExecCritic: Learn to Test, Test to Improve for Coding Agents** — Tao et al., 2026-09. Entraîne séparément deux rôles d'échafaudage (un agent Test écrivant des tests natifs du dépôt et un agent Repair éditant le code) avec un harness fail-closed figeant les tests afin que l'agent ne puisse pas affaiblir sa propre vérification.

</details>

### Infrastructure RL native du harness

Entraîner *à l'intérieur* du harness avec lequel l'agent sera réellement déployé, plutôt que dans un environnement ad hoc qui ne partage rien avec lui.

1. Agent Lightning v1.0: Towards Harnessed Agentic RL. [[Paper]](https://arxiv.org/abs/2608.17528) `arXiv 2026-08`
1. OpenForgeRL: Train Harness-native Agents in Any Environment. [[Paper]](https://arxiv.org/abs/2607.21557) `arXiv 2026-07`
1. LEGO-RL: Harness-Native Reinforcement Learning for Coding Agents. [[Paper]](https://arxiv.org/abs/2608.17393) `arXiv 2026-08`
1. ClawGym II: Exploring Black-Box RL on Agent Harness. [[Paper]](https://arxiv.org/abs/2608.16798) `arXiv 2026-08`


<details>
<summary>Notes de lecture — auteurs, mécanismes et preuves</summary>

- **Agent Lightning v1.0: Towards Harnessed Agentic RL** — He et al., 2026-08. Nomme et formalise le « harnessed agentic RL » : le harness de déploiement possède la boucle d'interaction et seules les paires requête–réponse du LLM parviennent à l'entraîneur.
- **OpenForgeRL: Train Harness-native Agents in Any Environment** — Yu et al., 2026-07. Associe n'importe quel harness à n'importe quel environnement pour le RL, et rapporte que le choix du harness façonne fortement l'*apprenabilité* : certains harnesses s'avèrent bien plus difficiles à entraîner que d'autres.
- **LEGO-RL: Harness-Native Reinforcement Learning for Coding Agents** — Du et al., 2026-08. Proxy LLM en processus plus orchestration de sandbox pour entraîner directement dans des harnesses de programmation natifs.
- **ClawGym II: Exploring Black-Box RL on Agent Harness** — Song et al., 2026-08. RL boîte noire sur des harnesses non modifiables avec reconstruction de trajectoires par arbre de préfixes, contournant le fait que les harnesses de production sont fermés.

</details>

### Optimisation conjointe harness–poids

Refuser de figer l'un ou l'autre côté.

1. **WHALE: A Simple Recipe for Joint Harness-Weight Optimization** — Kim et al., 2026-09. Listé en entier sous [Co-évolution modèle–harness](#modelharness-co-evolution).
1. SIA: Self Improving AI with Harness & Weight Updates. [[Paper]](https://arxiv.org/abs/2605.27276) `arXiv 2026-05`
1. MetaRSI / RSI2: A Meta-Recursive Self-Improving System for Recursive Self-Improving Systems Themselves. [[Paper]](https://arxiv.org/abs/2609.06396) `arXiv 2026-09`
1. In-the-Flow Agentic System Optimization for Effective Planning and Tool Use. [[Paper]](https://arxiv.org/abs/2510.05592) `arXiv 2025-10`


<details>
<summary>Notes de lecture — auteurs, mécanismes et preuves</summary>

- **SIA: Self Improving AI with Harness & Weight Updates** — Hebbar et al., 2026-05. Relie explicitement les deux silos : un agent de rétroaction réécrit l'échafaudage *et* sélectionne la méthode RL qui met à jour les poids, la boucle combinée battant l'échafaudage seul. Met en garde contre un effet Goodhart co-évolutif couplé.
- **MetaRSI / RSI2: A Meta-Recursive Self-Improving System for Recursive Self-Improving Systems Themselves** — Tan et al., 2026-09. Ordonnance trois opérateurs typés dans une même boucle (données, harness et modèle) sans enseignant externe et avec le modèle cible tenant tous les rôles.
- **In-the-Flow Agentic System Optimization for Effective Planning and Tool Use** — Li et al., 2025-10. Entraîne uniquement le planificateur dans un système à quatre modules, diffusant un unique résultat au niveau de la trajectoire à chaque tour. Résultat négatif notable : le SFT hors ligne s'est effondré là où le RL dans le flux s'est amélioré.

</details>

### Orchestration et topologie apprises

L'orchestrateur est optimisé comme un composant à part entière.

1. AgentConductor: Topology Evolution for Multi-Agent Competition-Level Code Generation. [[Paper]](https://arxiv.org/abs/2602.17100) `arXiv 2026-02`
1. EASy: Towards Efficient LLM-Based Agentic System. [[Paper]](https://arxiv.org/abs/2608.04588) `arXiv 2026-08`
1. Youtu-Agent: Scaling Agent Productivity with Automated Generation and Hybrid Policy Optimization. [[Paper]](https://arxiv.org/abs/2512.24615) `arXiv 2025-12`
1. Sakana Fugu Technical Report. [[Paper]](https://arxiv.org/abs/2606.21228) `arXiv 2026-06`
1. Kernel-Smith: A Unified Recipe for Evolutionary Kernel Optimization. [[Paper]](https://arxiv.org/abs/2603.28342) `arXiv 2026-03`
1. EVOM: Agentic Meta-Evolution of Actor-Critic Architectures for Reinforcement Learning. [[Paper]](https://arxiv.org/abs/2606.26327) `arXiv 2026-06`


<details>
<summary>Notes de lecture — auteurs, mécanismes et preuves</summary>

- **AgentConductor: Topology Evolution for Multi-Agent Competition-Level Code Generation** — Wang et al., 2026-02. Un orchestrateur optimisé par RL émet des topologies DAG en couches adaptées à la tâche plutôt que d'exécuter un échafaudage fixe.
- **EASy: Towards Efficient LLM-Based Agentic System** — Liu et al., 2026-08. Un orchestrateur entraîné par RL optimisant conjointement succès *et* coût, conscient du profil de capacité et de coût de chaque exécuteur.
- **Youtu-Agent: Scaling Agent Productivity with Automated Generation and Hybrid Policy Optimization** — Shi et al., 2025-12. Un mode méta-agent produit automatiquement du code d'outils, des prompts et des configurations ; une boucle hybride combine expérience non paramétrique et module RL.
- **Sakana Fugu Technical Report** — Tang et al., 2026-06. Modèles orchestrateurs qui conçoivent dynamiquement des échafaudages agentiques sur une équipe de LLM issus de différents fournisseurs.
- **Kernel-Smith: A Unified Recipe for Evolutionary Kernel Optimization** — Du et al., 2026-03. Associe un agent évolutionnaire à un post-entraînement qui convertit de longues trajectoires d'évolution en supervision centrée sur les étapes : entraîner sur le *processus de recherche*, et pas seulement l'exécuter. Une recette transférable à l'évolution de harness.
- **EVOM: Agentic Meta-Evolution of Actor-Critic Architectures for Reinforcement Learning** — Zhang et al., 2026-06. Bi-niveau : une boucle interne entraîne les poids à faible fidélité tandis qu'un agent de conception LLM externe mute des programmes d'architecture exécutables.

</details>

### Conception automatisée d'agents et réécriture de l'échafaudage

La lignée dont est issue l'évolution de harness.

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
<summary>Notes de lecture — auteurs, mécanismes et preuves</summary>

- **TodoEvolve: Learning to Architect Agent Planning Systems** — Liu et al., 2026-02. Un paradigme de méta-planification qui synthétise et révise les structures de planification au lieu de s'appuyer sur des structures fixes conçues à la main.
- **Live-SWE-agent: Can Software Engineering Agents Self-Evolve on the Fly?** — Xia et al., 2025-11. Part d'un échafaudage minimal uniquement bash et réécrit sa propre implémentation d'échafaudage à l'exécution.
- **EvoX: Meta-Evolution for Automated Discovery** — Liu et al., 2026-02. Optimise son propre processus d'évolution, faisant évoluer conjointement solutions candidates *et* stratégies de recherche qui les génèrent.
- **MetaSkill-Evolve: Recursive Self-Improvement of LLM Agents via Two-Timescale Meta-Skill Evolution** — Wang et al., 2026-07. Chaque branche porte une compétence de tâche plus une méta-compétence ; les compétences de tâche évoluent vite et les méta-compétences lentement sur un unique backbone figé.
- **SkillSmith: Co-Evolving Skills and Tools for Self-Improving Agent Systems** — Wei et al., 2026-06. Rompt avec l'hypothèse de couche d'outils fixe en modifiant conjointement compétences *et* outils sous un modèle d'utilité écologique.
- **Automated Design of Agentic Systems** — Hu et al., 2024-08. Le point d'origine : un méta-agent qui programme de nouveaux systèmes agentiques en code et itère. L'évolution de harness est cette idée spécialisée à l'échafaudage d'exécution.
- **AFlow: Automating Agentic Workflow Generation** — Zhang et al., 2024-10. Explore l'espace des workflows par recherche arborescente de Monte-Carlo sur des workflows agentiques représentés en code.
- **AgentSquare: Automatic LLM Agent Search in Modular Design Space** — Shang et al., 2024-10. Définit un espace de conception modulaire d'agents et l'explore, dépassant explicitement les agents ponctuels conçus à la main.
- **EvoAgent: Towards Automatic Multi-Agent Generation via Evolutionary Algorithms** — Yuan et al., 2024-06. Étend un agent unique en un système multi-agents par recherche évolutionnaire sur la population d'agents.
- **Multi-agent Architecture Search via Agentic Supernet** — Zhang et al., 2025-02. Remplace les pipelines multi-agents uniformes par une distribution sur des architectures échantillonnées par requête.
- **AgentBreeder: Mitigating the AI Safety Risks of Multi-Agent Scaffolds via Self-Improvement** — Rosser & Foerster, 2025-02. Évolution qualité-diversité sur des échafaudages multi-agents, avec la sécurité comme objectif explicite plutôt que comme réflexion après coup.
- **AgentSwift: Efficient LLM Agent Design via Value-guided Hierarchical Search** — Li et al., 2025-06. Sélection hiérarchique guidée par la valeur pour réduire le coût d'évaluation de la recherche d'architectures d'agents.
- **EvoAgentX: An Automated Framework for Evolving Agentic Workflows** — Wang et al., 2025-07. Framework complet pour faire évoluer des workflows multi-agents.
- **TextGrad: Automatic "Differentiation" via Text** — Yuksekgonul et al., 2024-06. Rétropropage des gradients en langage naturel à travers des systèmes composés, le mécanisme que la plupart des optimiseurs de harness utilisent pour transformer les retours d'exécution en éditions.
- **DSPy: Compiling Declarative Language Model Calls into Self-Improving Pipelines** — Khattab et al., 2023-10. Recadre les pipelines de LM comme des programmes compilés à partir de modules déclaratifs. La forme la plus précoce largement adoptée de « l'échafaudage est l'artefact ».

</details>

---

## Primitives du harness

Composants que les méthodes d'évolution éditent.

### Boucle d'agent et contrôle

1. SWE-agent: Agent-Computer Interfaces Enable Automated Software Engineering. [[Paper]](https://arxiv.org/abs/2405.15793) `arXiv 2024-05`
1. Dive into Claude Code: The Design Space of Today's and Future AI Agent Systems. [[Paper]](https://arxiv.org/abs/2604.14228) `arXiv 2026-04`
1. Building Effective AI Coding Agents for the Terminal: Scaffolding, Harness, Context Engineering, and Lessons Learned. [[Paper]](https://arxiv.org/abs/2603.05344) `arXiv 2026-03`
1. AI Harness Engineering: A Runtime Substrate for Foundation-Model Software Agents. [[Paper]](https://arxiv.org/abs/2605.13357) `arXiv 2026-05`
1. Harness Engineering as Categorical Architecture. [[Paper]](https://arxiv.org/abs/2605.12239) `arXiv 2026-05`
1. It's Not the Size: Harness Design Determines Operational Stability in Small Language Models. [[Paper]](https://arxiv.org/abs/2605.12129) `arXiv 2026-05`
1. Recursive Language Models. [[Paper]](https://arxiv.org/abs/2512.24601) `arXiv 2025-12`


<details>
<summary>Notes de lecture — auteurs, mécanismes et preuves</summary>

- **SWE-agent: Agent-Computer Interfaces Enable Automated Software Engineering** — Yang et al., 2024-05. La démonstration canonique que l'interface agent–ordinateur, et non la capacité brute du modèle, gouverne la performance en génie logiciel.
- **Dive into Claude Code: The Design Space of Today's and Future AI Agent Systems** — Liu et al., 2026-04. Rétro-ingénierie de l'architecture d'un agent en production et comparaison avec des systèmes open source indépendants, documentant des décisions de conception habituellement invisibles de l'extérieur.
- **Building Effective AI Coding Agents for the Terminal: Scaffolding, Harness, Context Engineering, and Lessons Learned** — Bui, 2026-03. Retour de praticien sur la conception de harness natif pour terminal : échafaudage à construction empressée (eager-construction), routage multi-modèles composé et sous-agents de planification filtrés par schéma qui appliquent les contraintes via le schéma d'outil plutôt qu'à l'exécution.
- **AI Harness Engineering: A Runtime Substrate for Foundation-Model Software Agents** — Zhong et al., 2026-05. Soutient que l'explication dominante du manque de fiabilité des agents est l'absence de substrat d'exécution, et en spécifie un.
- **Harness Engineering as Categorical Architecture** — Banu, 2026-05. Un traitement formel du harness comme prompts, outils, mémoire et logique d'orchestration, rare dans une lignée majoritairement empirique.
- **It's Not the Size: Harness Design Determines Operational Stability in Small Language Models** — Cho, 2026-05. Expériences sur la manière dont le niveau d'ingénierie de harness affecte la stabilité opérationnelle des modèles de 2–3B. Contrepoids utile aux explications par seule mise à l'échelle des capacités.
- **Recursive Language Models** — Zhang et al., 2025-12. Permet à un modèle de traiter des prompts arbitrairement longs en les décomposant et en déléguant récursivement, faisant de la politique de décomposition elle-même le harness.

</details>

### Fourniture et compactage du contexte

1. ReSum: Unlocking Long-Horizon Search Intelligence via Context Summarization. [[Paper]](https://arxiv.org/abs/2509.13313) `arXiv 2025-09`
1. AgentFold: Long-Horizon Web Agents with Proactive Context Management. [[Paper]](https://arxiv.org/abs/2510.24699) `arXiv 2025-10`
1. Memory as Action: Autonomous Context Curation for Long-Horizon Agentic Tasks. [[Paper]](https://arxiv.org/abs/2510.12635) `arXiv 2025-10`
1. HiAgent: Hierarchical Working Memory Management for Solving Long-Horizon Agent Tasks with Large Language Model. [[Paper]](https://arxiv.org/abs/2408.09559) `arXiv 2024-08`
1. Lost in Compaction: Evaluating Side-Constraint Loss under Context Compaction. [[Paper]](https://arxiv.org/abs/2608.11242) `arXiv 2026-08`
1. Governance Decay: How Context Compaction Silently Erases Safety Constraints in Long-Horizon LLM Agents. [[Paper]](https://arxiv.org/abs/2606.22528) `arXiv 2026-06`
1. Context as an Environment: Programmatic Context Management for Long-Horizon Agents. [[Paper]](https://arxiv.org/abs/2608.21690) `arXiv 2026-08`
1. CompactionRL: Reinforcement Learning with Context Compaction for Long-Horizon Agents. [[Paper]](https://arxiv.org/abs/2607.05378) `arXiv 2026-07`


<details>
<summary>Notes de lecture — auteurs, mécanismes et preuves</summary>

- **ReSum: Unlocking Long-Horizon Search Intelligence via Context Summarization** — Wu et al., 2025-09. Nomme le conflit central des agents web (exploration illimitée sous un contexte borné) et y répond par un résumé périodique vers un contexte redémarré.
- **AgentFold: Long-Horizon Web Agents with Proactive Context Management** — Ye et al., 2025-10. Fait de la gestion du contexte une action explicite de l'agent plutôt qu'un journal ReAct en ajout seul, afin que l'agent décide ce qu'il faut replier.
- **Memory as Action: Autonomous Context Curation for Long-Horizon Agentic Tasks** — Zhang et al., 2025-10. Même basculement d'une politique imposée par le harness vers une action contrôlée par le modèle, motivé par la dilution de l'attention à mesure que la mémoire de travail grandit.
- **HiAgent: Hierarchical Working Memory Management for Solving Long-Horizon Agent Tasks with Large Language Model** — Hu et al., 2024-08. Remplace le prompting sur historique complet par une mémoire de travail bornée par sous-objectif, une formulation précoce et très citée du problème du compactage.
- **Lost in Compaction: Evaluating Side-Constraint Loss under Context Compaction** — Wang et al., 2026-08. Identifie une classe d'instructions émises par l'utilisateur que le compactage supprime silencieusement : des contraintes formulées en passant qui ne réapparaissent jamais. L'exposé le plus net montrant que le compactage est avec perte d'une manière que l'agent ne peut détecter.
- **Governance Decay: How Context Compaction Silently Erases Safety Constraints in Long-Horizon LLM Agents** — Chen, 2026-06. Le même mode d'échec côté sécurité : le compactage efface les contraintes de gouvernance sans aucun signal observable. Quiconque fait évoluer un harness qui compacte devrait lire les deux.
- **Context as an Environment: Programmatic Context Management for Long-Horizon Agents** — Lin et al., 2026-08. Soutient que la compression devrait être remplacée en donnant à l'agent la fenêtre de contexte comme un environnement programmable, plutôt qu'une vue résumée avec perte.
- **CompactionRL: Reinforcement Learning with Context Compaction for Long-Horizon Agents** — Li et al., 2026-07. Entraîne *sous* compactage plutôt que de le traiter comme un prétraitement fixe, afin que la politique apprenne à opérer avec la perte d'information qu'elle rencontrera réellement.

</details>

### Mémoire et état

1. Mem0: Building Production-Ready AI Agents with Scalable Long-Term Memory. [[Paper]](https://arxiv.org/abs/2504.19413) `arXiv 2025-04`
1. MemEvolve: Meta-Evolution of Agent Memory Systems. [[Paper]](https://arxiv.org/abs/2512.18746) `arXiv 2025-12`
1. MemoHarness: Agent Harnesses That Learn from Experience. [[Paper]](https://arxiv.org/abs/2607.14159) `arXiv 2026-07`
1. EverMemOS: A Self-Organizing Memory Operating System for Structured Long-Horizon Reasoning. [[Paper]](https://arxiv.org/abs/2601.02163) `arXiv 2026-01`
1. MemoBrain: Executive Memory as an Agentic Brain for Reasoning. [[Paper]](https://arxiv.org/abs/2601.08079) `arXiv 2026-01`
1. General Agentic Memory Via Deep Research. [[Paper]](https://arxiv.org/abs/2511.18423) `arXiv 2025-11`
1. Memory in the Age of AI Agents. [[Paper]](https://arxiv.org/abs/2512.13564) `arXiv 2025-12`


<details>
<summary>Notes de lecture — auteurs, mécanismes et preuves</summary>

- **Mem0: Building Production-Ready AI Agents with Scalable Long-Term Memory** — Chhikara et al., 2025-04. Couche de mémoire à long terme orientée production et système le plus souvent utilisé comme référence mémoire dans les travaux sur les harnesses.
- **MemEvolve: Meta-Evolution of Agent Memory Systems** — Zhang et al., 2025-12. Fait évoluer le système de mémoire lui-même plutôt que de le concevoir à la main, l'analogue mémoire de l'évolution de harness et un modèle pour structurer le même argument pour un autre composant.
- **MemoHarness: Agent Harnesses That Learn from Experience** — Huang et al., 2026-07. Traite le harness comme la couche qui apprend de l'expérience, couvrant contexte, outils, orchestration, mémoire et gestion des sorties.
- **EverMemOS: A Self-Organizing Memory Operating System for Structured Long-Horizon Reasoning** — Hu et al., 2026-01. Traite la mémoire comme un système d'exploitation à structure auto-organisée, visant la cohérence sur des interactions étendues plutôt qu'au sein d'une seule fenêtre de contexte.
- **MemoBrain: Executive Memory as an Agentic Brain for Reasoning** — Qian et al., 2026-01. Sépare la mémoire exécutive du contexte de travail, répondant à l'accumulation de traces de raisonnement et d'artefacts d'outils transitoires qui saturent la mémoire de travail bornée.
- **General Agentic Memory Via Deep Research** — Yan et al., 2025-11. Soutient que la mémoire statique préconstruite souffre d'une grave perte d'information et fait de la construction de mémoire elle-même un processus de recherche agentique.
- **Memory in the Age of AI Agents** — Hu et al., 2025-12. État de l'art sur la mémoire des agents et référence standard pour la distinction épisodique/sémantique/procédurale.

</details>

### Interfaces d'outils

1. Harness Engineering in LLM Tool Use via Agent-Native Reusable Tool Primitives. [[Paper]](https://arxiv.org/abs/2609.01736) `arXiv 2026-09`
1. ToolLLM: Facilitating Large Language Models to Master 16000+ Real-world APIs. [[Paper]](https://arxiv.org/abs/2307.16789) `arXiv 2023-07`
1. ToolRL: Reward is All Tool Learning Needs. [[Paper]](https://arxiv.org/abs/2504.13958) `arXiv 2025-04`
1. Acting Less is Reasoning More! Teaching Model to Act Efficiently. [[Paper]](https://arxiv.org/abs/2504.14870) `arXiv 2025-04`
1. DeepAgent: A General Reasoning Agent with Scalable Toolsets. [[Paper]](https://arxiv.org/abs/2510.21618) `arXiv 2025-10`
1. Agent Skills for Large Language Models: Architecture, Acquisition, Security, and the Path Forward. [[Paper]](https://arxiv.org/abs/2602.12430) `arXiv 2026-02`


<details>
<summary>Notes de lecture — auteurs, mécanismes et preuves</summary>

- **Harness Engineering in LLM Tool Use via Agent-Native Reusable Tool Primitives** — Jin et al., 2026-09. Traite la moitié interface d'outils du harness comme sa propre surface de conception plutôt que comme un sous-produit de la boucle.
- **ToolLLM: Facilitating Large Language Models to Master 16000+ Real-world APIs** — Qin et al., 2023-07. A mis à l'échelle l'entraînement à l'utilisation d'outils sur une vaste collection d'API réelles, raison pour laquelle « des milliers d'outils » est devenu une contrainte de conception pour les harnesses de sélection d'outils.
- **ToolRL: Reward is All Tool Learning Needs** — Qian et al., 2025-04. Montre que l'apprentissage par renforcement généralise à des situations d'utilisation d'outils inédites et complexes là où le fine-tuning supervisé échoue.
- **Acting Less is Reasoning More! Teaching Model to Act Efficiently** — Wang et al., 2025-04. Cible l'économie d'appels d'outils dans le raisonnement intégré aux outils, un levier direct sur le coût du harness. *(Listé dans la bibliographie initiale comme « OTC: Optimal Tool Calls » ; la notice arXiv porte le titre ci-dessus.)*
- **DeepAgent: A General Reasoning Agent with Scalable Toolsets** — Li et al., 2025-10. Met à l'échelle la boîte à outils tout en gardant la sélection traitable, le goulot d'étranglement récurrent dès que les harnesses exposent de nombreux outils.
- **Agent Skills for Large Language Models: Architecture, Acquisition, Security, and the Path Forward** — Xu & Yan, 2026-02. Traite les compétences comme une classe d'artefacts déployables dotée de sa propre architecture et de son propre modèle de menaces, plutôt que comme des fragments de prompt.

</details>

### Compétences (Skills)

1. SkillWeaver: Web Agents can Self-Improve by Discovering and Honing Skills. [[Paper]](https://arxiv.org/abs/2504.07079) `arXiv 2025-04`
1. SoK: Agentic Skills — Beyond Tool Use in LLM Agents. [[Paper]](https://arxiv.org/abs/2602.20867) `arXiv 2026-02`
1. Organizing, Orchestrating, and Benchmarking Agent Skills at Ecosystem Scale. [[Paper]](https://arxiv.org/abs/2603.02176) `arXiv 2026-03`
1. Practice Makes Unsafe: Skill Misevolution in Self-Improving LLM Agents. [[Paper]](https://arxiv.org/abs/2608.12851) `arXiv 2026-08`


<details>
<summary>Notes de lecture — auteurs, mécanismes et preuves</summary>

- **SkillWeaver: Web Agents can Self-Improve by Discovering and Honing Skills** — Zheng et al., 2025-04. Auto-amélioration par des compétences découvertes et réutilisables : le mécanisme que les travaux ultérieurs d'évolution de harness érigent en action explicite d'édition.
- **SoK: Agentic Skills — Beyond Tool Use in LLM Agents** — Jiang et al., 2026-02. Systématisation de la lignée des compétences ; le meilleur point d'entrée pour les compétences en tant que composant du harness.
- **Organizing, Orchestrating, and Benchmarking Agent Skills at Ecosystem Scale** — Li et al., 2026-03. Traite ce qui se passe une fois que les compétences prolifèrent : comment organiser, router et évaluer comparativement un écosystème plutôt qu'une poignée.
- **Practice Makes Unsafe: Skill Misevolution in Self-Improving LLM Agents** — Mao et al., 2026-08. Documente la dégradation de sécurité issue des boucles d'auto-amélioration, où un succès dangereux devient une politique réutilisable dès que son entrée déclencheuse disparaît. Le mode d'échec à lire en premier pour quiconque déploie l'évolution de compétences.

</details>

### Orchestration et sous-agents

1. AOrchestra: Automating Sub-Agent Creation for Agentic Orchestration. [[Paper]](https://arxiv.org/abs/2602.03786) `arXiv 2026-02`
1. ROMA: Recursive Open Meta-Agent Framework for Long-Horizon Multi-Agent Systems. [[Paper]](https://arxiv.org/abs/2602.01848) `arXiv 2026-02`
1. Agentic Aggregation for Parallel Scaling of Long-Horizon Agentic Tasks. [[Paper]](https://arxiv.org/abs/2604.11753) `arXiv 2026-04`
1. Flash-Searcher: Fast and Effective Web Agents via DAG-Based Parallel Execution. [[Paper]](https://arxiv.org/abs/2509.25301) `arXiv 2025-09`
1. HiRA: A Hierarchical Reasoning Framework for Decoupled Planning and Execution in Deep Search. [[Paper]](https://arxiv.org/abs/2507.02652) `arXiv 2025-07`
1. Plan-and-Act: Improving Planning of Agents for Long-Horizon Tasks. [[Paper]](https://arxiv.org/abs/2503.09572) `arXiv 2025-03`


<details>
<summary>Notes de lecture — auteurs, mécanismes et preuves</summary>

- **AOrchestra: Automating Sub-Agent Creation for Agentic Orchestration** — Ruan et al., 2026-02. Automatise la création de sous-agents plutôt que de fixer à l'avance la liste de délégation.
- **ROMA: Recursive Open Meta-Agent Framework for Long-Horizon Multi-Agent Systems** — Alzu'bi et al., 2026-02. Attribue la fragilité de l'orchestration séquentielle en profondeur à la conception du framework, et la remplace par une décomposition récursive.
- **Agentic Aggregation for Parallel Scaling of Long-Horizon Agentic Tasks** — Lee et al., 2026-04. Étudie comment agréger des rollouts parallèles, où la politique d'agrégation fait elle-même partie du harness.
- **Flash-Searcher: Fast and Effective Web Agents via DAG-Based Parallel Execution** — Qin et al., 2025-09. Remplace l'invocation séquentielle d'outils par une exécution parallèle planifiée en DAG — un changement structurel de la boucle, pas un changement de prompting.
- **HiRA: A Hierarchical Reasoning Framework for Decoupled Planning and Execution in Deep Search** — Jin et al., 2025-07. Découple la planification de l'exécution avec un stockage mémoire externe entre les étapes.
- **Plan-and-Act: Improving Planning of Agents for Long-Horizon Tasks** — Erdogan et al., 2025-03. Scinde le harness en un planificateur et un exécuteur spécialisables indépendamment : tailles de modèles, accès aux outils et budgets de raisonnement différents par couche.

</details>

---

## Architecture et études empiriques

Ce que contiennent réellement les harnesses et ce qui varie de l'un à l'autre.

1. Architectural Design Decisions in AI Agent Harnesses. [[Paper]](https://arxiv.org/abs/2604.18071) `arXiv 2026-04`
1. OAgents: An Empirical Study of Building Effective Agents. [[Paper]](https://arxiv.org/abs/2506.15741) `arXiv 2025-06`
1. Toward Efficient Agents: Memory, Tool learning, and Planning. [[Paper]](https://arxiv.org/abs/2601.14192) `arXiv 2026-01`


<details>
<summary>Notes de lecture — auteurs, mécanismes et preuves</summary>

- **Architectural Design Decisions in AI Agent Harnesses** — Wei, 2026-04. Étude fondée sur le code source de 70 systèmes agentiques publics selon cinq dimensions récurrentes (architecture de sous-agents, gestion de contexte, systèmes d'outils, mécanismes de sécurité, orchestration), synthétisant cinq patrons architecturaux. La meilleure classe de référence disponible pour comparer des conceptions de harness.
- **OAgents: An Empirical Study of Building Effective Agents** — Zhu et al., 2025-06. Soutient que la recherche actuelle sur les agents manque de standardisation et de rigueur, et reconstruit les composants centraux sous comparaison contrôlée. À lire en parallèle de toute ablation de harness qui paraît trop belle.
- **Toward Efficient Agents: Memory, Tool learning, and Planning** — Yang et al., 2026-01. Passe en revue les trois composants sous l'angle de l'efficacité, l'axe que l'évolution de harness améliore le plus souvent sans toucher à la précision.

</details>

---
## Benchmarks et évaluation

### Le harness comme variable

Benchmarks qui maintiennent le modèle fixe et font varier le harness.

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
<summary>Notes de lecture — auteurs, mécanismes et preuves</summary>

- **Harness-Bench: Measuring Harness Effects across Models in Realistic Agent Workflows** — Yao et al., 2026-05. Un benchmark diagnostique de 106 tâches en sandbox vérifiables par oracle, exécutées sur des configurations représentatives de harness × plusieurs backends de modèles sous des environnements et budgets partagés, préservant le comportement d'exécution natif de chaque harness. Sur 5 194 trajectoires, il observe une variation substantielle de complétion, qualité de processus, efficacité et comportement d'échec entre paires modèle–harness, et soutient que la capacité d'un agent doit être rapportée au niveau de la configuration plutôt qu'attribuée au seul modèle de base. Nomme aussi les *échecs d'alignement d'exécution* (execution-alignment failures), où un raisonnement plausible se découple des retours d'outils ou des contrats de sortie vérifiables.
- **Holistic Agent Leaderboard: The Missing Infrastructure for AI Agent Evaluation** — Kapoor et al., 2025-10. Un harness d'évaluation standardisé orchestrant des exécutions parallèles sur des centaines de VM, validé avec 21 730 rollouts sur 9 modèles × 9 benchmarks pour environ 40 000 $, avec 2,5 Md de tokens de logs publiés. Son analyse tridimensionnelle couvre conjointement modèles, échafaudages et benchmarks : l'implémentation de référence de la comparaison contrôlée par échafaudage. Constat négatif notable : un effort de raisonnement plus élevé a réduit la précision dans la majorité des exécutions.
- **The Scaffold Effect in Coding Agents: Harness Choice as a Hidden Variable in Coding-Agent Evaluation** — Vats & Golev, 2026-07. Deux modèles × trois harnesses ouverts sur un sous-ensemble de Terminal-Bench Pro, révélant de grands écarts de tokens par tâche résolue et des empreintes d'échec reproductibles qui sont des propriétés de l'échafaudage plutôt que du modèle.
- **Same Model, Different Harness: Different Coding-Agent Results** — Lewis, 2026-08. Une ablation de harness à une seule variable : le traitement raccourcit mécaniquement les anciens résultats d'outils lorsque le contexte se remplit et réagit au travail bloqué. Sous une fenêtre étroite (169 tâches SWE-bench Verified, contexte de 20 480 tokens), la fraction moyenne fail-to-pass par tâche passe de 28 % à 49 % et les solutions complètes de 43 à 72, et le traitement figé se transfère à trois autres modèles sans réajustement. Dans les comparaisons à fenêtre large les bras sont proches, un exemple net d'effet réel mais conditionnel. Conclut que modèle et harness doivent être traités ensemble comme le solveur testé.
- **The Double Measurement Confound in Agent Benchmarks: De-Scaffolding, Ground-Truth Scoring, and Reliability Beyond the Mean** — Zhang et al., 2026-09. Soutient que les scores moyens agrégés sur les échafaudages sont doublement confondus et propose une notation déséchafaudée avec un rapport de fiabilité au-delà de la moyenne.
- **Agent psychometrics: Task-level performance prediction in agentic coding benchmarks** — Ge et al., 2026-04. Extension de la théorie de réponse à l'item décomposant la capacité d'un agent en composantes additives de modèle et d'échafaudage, permettant la prédiction pour des paires modèle–échafaudage inédites.
- **SWE-Effi: Re-Evaluating Software AI Agent System Effectiveness Under Resource Constraints** — Fan et al., 2025-09. Comparaison normalisée par coût et appels API, montrant que les échafaudages réglés pour des modèles forts gaspillent des ressources sur des modèles faibles.
- **Failure as a Process: An Anatomy of CLI Coding Agent Trajectories** — Zhao et al., 2026-07. Une taxonomie d'échecs dépendante de l'échafaudage sur 1 794 trajectoires annotées de 7 modèles × 3 échafaudages sur Terminal-Bench.
- **DCAS: Decoupling CLI Agent Scaffolding to Internalize Planning across Scaffolds** — Thangarajah et al., 2026-08. Intercepte le trafic API pour appairer n'importe quel échafaudage CLI avec n'importe quel backend, et quantifie directement le surapprentissage à l'échafaudage.
- **Beyond Prompts: Measuring and Optimizing LLM Tool-Agent Harnesses** — Zhao et al., 2026-09. Mesure et optimisation des réglages au niveau du harness pour les agents à outils sous un modèle fixe.

</details>

### Capacité d'ingénierie de harness

Benchmarks qui mesurent le *modèle* en tant qu'ingénieur de harness : peut-il seulement créer et faire évoluer un harness, et avec quelle qualité ? Ils font de l'ingénierie de harness une capacité évaluable plutôt qu'un savoir-faire artisanal.

1. HarnessDev: Can LLMs Create and Evolve Their Own Agent Harness? [[Paper]](https://arxiv.org/abs/2609.01437) `arXiv 2026-09`
1. HarnessOpt-Bench: Evaluating LLMs at Harness Optimization. [[Paper]](https://arxiv.org/abs/2608.06301) `arXiv 2026-08`
1. Evo-Bench: Can Language Models Improve Agent Harness? [[Paper]](https://arxiv.org/abs/2608.09096) `arXiv 2026-08`
1. EVOHARNESSBENCH: Can Your Agents Keep Pace with an Evolving Harness? [[Paper]](https://arxiv.org/abs/2609.04280) `arXiv 2026-09`
1. LoopArena: Benchmarking Models as Runtime Controllers for Loop Engineering. [[Paper]](https://arxiv.org/abs/2608.28281) `arXiv 2026-08`
1. LoopsBench: From Harness Engineering to Loop Engineering in Coding Agent Evaluation. [[Paper]](https://arxiv.org/abs/2608.00267) `arXiv 2026-08`
1. SEAGym: An Evaluation Environment for Self-Evolving LLM Agents. [[Paper]](https://arxiv.org/abs/2606.17546) `arXiv 2026-06`


<details>
<summary>Notes de lecture — auteurs, mécanismes et preuves</summary>

- **HarnessDev: Can LLMs Create and Evolve Their Own Agent Harness?** — Wu et al., 2026-09. Déplace l'unité d'évaluation des sorties de tâches vers l'*infrastructure exécutable*, en deux étapes : Création, où l'agent bâtit un système d'exécution complet à partir d'une graine minimale et de quelques cas, et Évolution, où il révise itérativement son propre harness à l'aide des retours d'exécution en aval. Noté en capacité (succès sur tâches réservées) et efficacité (coût en tokens d'exécution) sur six LLM créateurs, quatre domaines et cinq benchmarks en aval totalisant 2 207 instances. Les harnesses générés restent nettement en retrait des références matures conçues par des humains en code ainsi qu'en recherche et investigation, tout en les égalant ou dépassant en rédaction et expérimentation ML ; les gains d'évolution sont instables, ne se transfèrent que partiellement aux tâches réservées et dépendent fortement du modèle exécutant le harness.
- **HarnessOpt-Bench: Evaluating LLMs at Harness Optimization** — Ursekar et al., 2026-08. Un modèle optimiseur reçoit un harness graine, des retours gradués et un budget fixe d'évaluation cible, puis édite et désigne un candidat final : le premier protocole commun pour la tâche d'optimisation de harness sous évaluation coûteuse et stochastique.
- **Evo-Bench: Can Language Models Improve Agent Harness?** — Huang et al., 2026-08. Le premier benchmark pour la capacité *intrinsèque* d'évolution de harness, utilisant une construction de tâches guidée par le harness pour isoler les gains du harness de la force du modèle de base et prévenir le surapprentissage spécifique aux tâches, dans les domaines Search, Office et General.
- **EVOHARNESSBENCH: Can Your Agents Keep Pace with an Evolving Harness?** — Ke et al., 2026-09. Place la non-stationnarité dans le *harness* plutôt que dans le flux de tâches, l'inverse des benchmarks standards d'apprentissage continu pour agents. Construit à partir de 17 flux de harness multi-étapes (802 tâches, 520 outils, 42 compétences, 62 agents) s'étendant sur outils, compétences et agents, avec des cadres distincts de déploiement et d'adaptation auto-évolutive. Rapporte trois écarts persistants : l'expansion du harness seule dégrade des tâches précédemment résolues (*oubli induit par le harness*), les gains d'adaptation sont incohérents entre étapes et axes de capacité, et rétention et adaptation tirent en sens opposés.
- **LoopArena: Benchmarking Models as Runtime Controllers for Loop Engineering** — Wang et al., 2026-08. Traite le modèle comme le contrôleur d'exécution de la boucle d'agent et l'évalue dans ce rôle.
- **LoopsBench: From Harness Engineering to Loop Engineering in Coding Agent Evaluation** — Li et al., 2026-08. Propose le « loop engineering » comme unité d'évaluation au-dessus de l'ingénierie de harness, pour les agents de programmation en développement soutenu.
- **SEAGym: An Evaluation Environment for Self-Evolving LLM Agents** — Zheng et al., 2026-06. Un protocole d'évaluation séparant validation, transfert en distribution et hors distribution, la séparation qui manque à la plupart des articles sur l'évolution de harness.

</details>

### Benchmarks de tâches agentiques

Le substrat sur lequel les articles de harness rapportent leurs résultats.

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
<summary>Notes de lecture — auteurs, mécanismes et preuves</summary>

- **Terminal-Bench: Benchmarking Agents on Hard, Realistic Tasks in Command Line Interfaces** — Merrill et al., 2026-01. Tâches en terminal ; le point de comparaison le plus courant pour les travaux sur les harnesses sous un backbone fixe.
- **xbench: Tracking Agents Productivity Scaling with Profession-Aligned Real-World Evaluations** — Chen et al., 2025-06. Évaluation alignée sur les professions, conçue pour suivre la productivité plutôt que la saturation des benchmarks.
- **AgentIF-OneDay: A Task-level Instruction-Following Benchmark for General AI Agents in Daily Scenarios** — Chen et al., 2026-01. Suivi d'instructions au niveau des tâches pour des scénarios quotidiens à plus long horizon.
- **DeepSearchQA: Bridging the Comprehensiveness Gap for Deep Research Agents** — Gupta et al., 2026-01. 900 prompts dans 17 domaines pour la recherche d'information multi-étapes, visant l'exhaustivité plutôt que la récupération d'une réponse unique.
- **BrowseComp-Plus: A More Fair and Transparent Evaluation Benchmark of Deep-Research Agent** — Chen et al., 2025-08. Corrige les problèmes de transparence et d'équité dans l'évaluation de la navigation en contrôlant le corpus de récupération.
- **OdysseyBench: Evaluating LLM Agents on Long-Horizon Complex Office Application Workflows** — Wang et al., 2025-08. Workflows bureautiques à long horizon couvrant plusieurs applications.
- **OfficeBench: Benchmarking Language Agents across Multiple Applications for Office Automation** — Wang et al., 2024-07. Le benchmark bureautique multi-applications antérieur qu'OdysseyBench étend.
- **DeepPlanning: Benchmarking Long-Horizon Agentic Planning with Verifiable Constraints** — Zhang et al., 2026-01. Teste l'optimisation globale sous contraintes (temps et budget) plutôt que l'exactitude étape par étape, là où la qualité du harness se révèle.
- **WebWalker: Benchmarking LLMs in Web Traversal** — Wu et al., 2025-01. Profondeur de parcours plutôt que largeur de récupération, isolant ce que le RAG superficiel ne peut atteindre.
- **PaperSearchQA: Learning to Search and Reason over Scientific Papers with RLVR** — Burgess et al., 2026-01. Recherche dans la littérature scientifique avec RL à récompense vérifiable supervisant le processus de recherche plutôt que la seule réponse finale.
- **TaskCraft: Automated Generation of Agentic Tasks** — Shi et al., 2025-06. Génération automatisée de tâches pour l'évaluation agentique, remédiant au manque de données multi-étapes avec usage d'outils.

</details>

---

## Preuves et critiques

Les articles qui vérifient si l'évolution de harness fonctionne.

1. Rethinking the Evaluation of Harness Evolution for Agents. [[Paper]](https://arxiv.org/abs/2607.12227) `arXiv 2026-07`
1. Harness Updating Is Not Harness Benefit: Disentangling Evolution Capabilities in Self-Evolving LLM Agents. [[Paper]](https://arxiv.org/abs/2605.30621) `arXiv 2026-05`
1. Where Does Harness-Optimization Value Live? Localized Gains and the Budget-Splitting Trap in Self-Evolving LLM Agents. [[Paper]](https://arxiv.org/abs/2609.02889) `arXiv 2026-09`
1. Do Agent Optimizers Compound? A Continual-Learning Evaluation on Terminal-Bench 2.0. [[Paper]](https://arxiv.org/abs/2607.14004) `arXiv 2026-07`
1. Safe Harness Self-Evolution: A Theoretical Analysis of Feasibility and Limits. [[Paper]](https://arxiv.org/abs/2609.08175) `arXiv 2026-09`
1. Practice Makes Unsafe: Skill Misevolution in Self-Improving LLM Agents — Mao et al., 2026-08. Listé en entier sous [Compétences (Skills)](#skills) ; le mode d'échec côté sécurité de toute boucle d'auto-amélioration.


<details>
<summary>Notes de lecture — auteurs, mécanismes et preuves</summary>

- **Rethinking the Evaluation of Harness Evolution for Agents** — Wang et al., 2026-07. **Le principal contrepoids sceptique.** Avance deux arguments : l'évolution de harness est elle-même une recherche itérative, elle doit donc être comparée à de simples baselines de recherche au niveau des tâches sous des budgets de retour et d'inférence appariés ; et comme la recherche et l'évaluation finale partagent le même benchmark, les gains rapportés risquent le surapprentissage sur cet ensemble de tâches. En comparant avec des baselines de test-time scaling et de découverte sur Terminal-Bench 2.1 avec GPT-5.4 et Claude Opus 4.6, constate que l'évolution de harness ne les surpasse pas systématiquement, avec une généralisation limitée aux tâches réservées. L'article le plus important de cette section.
- **Harness Updating Is Not Harness Benefit: Disentangling Evolution Capabilities in Self-Evolving LLM Agents** — Lin et al., 2026-05. Sépare la capacité de *mise à jour* du harness de la capacité de *bénéfice* du harness, montre qu'elles sont empiriquement découplées, et constate que de nombreuses mises à jour automatisées dégradent silencieusement les performances sans porte de bénéfice. Nuance directement les résultats d'AHE et d'Adaptive-Auto-Harness.
- **Where Does Harness-Optimization Value Live? Localized Gains and the Budget-Splitting Trap in Self-Evolving LLM Agents** — Nguyen et al., 2026-09. Soutient que les gains sont localisés et que diviser le budget d'évaluation entre étapes est un piège : une critique d'allocation budgétaire de la boucle standard.
- **Do Agent Optimizers Compound? A Continual-Learning Evaluation on Terminal-Bench 2.0** — Wang et al., 2026-07. La plupart des gains rapportés sont ponctuels : un agent optimisé contre un benchmark fixe. Teste si des tours successifs se cumulent réellement, mettant en cause la prémisse de l'évolution récursive.
- **Safe Harness Self-Evolution: A Theoretical Analysis of Feasibility and Limits** — Cai et al., 2026-09. Traitement formel des conditions dans lesquelles l'auto-évolution de harness est faisable et des points où elle échoue de manière prouvable.

</details>

---

## Environnements et évolution des environnements

L'environnement co-évolue avec le harness, sans quoi le harness n'a rien contre quoi s'améliorer.

1. EnvHarness: Awakening Static Worlds for Agent Learning. [[Paper]](https://arxiv.org/abs/2608.19880) `arXiv 2026-08`
1. Environment Evolution for Terminal Agents. [[Paper]](https://arxiv.org/abs/2609.04128) `arXiv 2026-09`
1. EnvScaler: Scaling Tool-Interactive Environments for LLM Agent via Programmatic Synthesis. [[Paper]](https://arxiv.org/abs/2601.05808) `arXiv 2026-01`
1. ClawGym: A Scalable Framework for Building Effective Claw Agents. [[Paper]](https://arxiv.org/abs/2604.26904) `arXiv 2026-04`
1. Harness VLA: Steering Frozen VLAs into Reliable Manipulation Primitives via Memory-Guided Agents. [[Paper]](https://arxiv.org/abs/2607.08448) `arXiv 2026-07`
1. Harness Engineering for Physical AI: Robot Middleware Is the Harness Layer. [[Paper]](https://arxiv.org/abs/2606.09416) `arXiv 2026-06`


<details>
<summary>Notes de lecture — auteurs, mécanismes et preuves</summary>

- **EnvHarness: Awakening Static Worlds for Agent Learning** — Huang et al., 2026-08. Les environnements statiques construits à la main sont aveugles aux faiblesses d'un agent et vite dépassés ; rend plutôt les environnements adaptatifs.
- **Environment Evolution for Terminal Agents** — Fan et al., 2026-09. Fait co-évoluer l'environnement aux côtés de l'agent, au motif que les environnements synthétisés de zéro cessent d'être utiles à mesure que les modèles frontières progressent.
- **EnvScaler: Scaling Tool-Interactive Environments for LLM Agent via Programmatic Synthesis** — Song et al., 2026-01. Synthèse programmatique de sandboxes interactives avec outils, le versant environnement du même problème de rareté des données.
- **ClawGym: A Scalable Framework for Building Effective Claw Agents** — Bai et al., 2026-04. Framework pour des workflows multi-étapes sur fichiers locaux, outils et état persistant d'espace de travail, avec synthèse vérifiable de données d'entraînement et évaluation diagnostique.
- **Harness VLA: Steering Frozen VLAs into Reliable Manipulation Primitives via Memory-Guided Agents** — Zhang et al., 2026-07. Transpose l'idée de harness à la robotique : une couche d'agent guidée par mémoire autour de modèles vision-langage-action figés, ciblant les perturbations de déploiement sur lesquelles le VLA n'a pas été entraîné.
- **Harness Engineering for Physical AI: Robot Middleware Is the Harness Layer** — Lee et al., 2026-06. Soutient que le middleware robotique *est* la couche harness des systèmes incarnés. Un contre-exemple utile à la définition du harness par boucle d'outils.

</details>

---

## Harnesses réels et infrastructure

1. The OpenHands Software Agent SDK: A Composable and Extensible Foundation for Production Agents. [[Paper]](https://arxiv.org/abs/2511.03690) `arXiv 2025-11`
1. Polar: Agentic RL on Any Harness at Scale. [[Paper]](https://arxiv.org/abs/2605.24220) `arXiv 2026-05`
1. Harness Engineering for Agentic AI Coding Tools: An Exploratory Study. [[Paper]](https://arxiv.org/abs/2602.14690) `arXiv 2026-02`
1. Scanning the Harness: An Empirical Study of Supply-Chain Defects in AI Coding-Agent Configurations. [[Paper]](https://arxiv.org/abs/2609.07360) `arXiv 2026-09`
1. The Balkanization of Execution-Security Research for AI Coding Agents: Isolation, Access Control, and Time-of-Check-to-Time-of-Use Vulnerabilities. [[Paper]](https://arxiv.org/abs/2607.05743) `arXiv 2026-07`
1. From Agent Loops to Structured Graphs:A Scheduler-Theoretic Framework for LLM Agent Execution. [[Paper]](https://arxiv.org/abs/2604.11378) `arXiv 2026-04`


<details>
<summary>Notes de lecture — auteurs, mécanismes et preuves</summary>

- **The OpenHands Software Agent SDK: A Composable and Extensible Foundation for Production Agents** — Wang et al., 2025-11. Le harness ouvert de référence de facto (exécution en sandbox, contrôle du cycle de vie, routage multi-LLM) et l'échafaudage le plus souvent échangé dans l'évaluation contrôlée par harness.
- **Polar: Agentic RL on Any Harness at Scale** — Xu et al., 2026-05. Entraînement RL directement sur des harnesses réels arbitraires ; le pont entre les systèmes de harness déployés et le post-entraînement.
- **Harness Engineering for Agentic AI Coding Tools: An Exploratory Study** — Galster et al., 2026-02. Documente huit mécanismes de configuration (fichiers de contexte, compétences, sous-agents, commandes, règles, paramètres, hooks, MCP) sur Claude Code, Copilot, Cursor CLI, Gemini CLI et Codex CLI, à travers 2 853 dépôts. La meilleure carte disponible de la *surface éditable que les praticiens utilisent réellement*.
- **Scanning the Harness: An Empirical Study of Supply-Chain Defects in AI Coding-Agent Configurations** — Kapner et al., 2026-09. Analyse statique qui découvre et type les composants de harness sur huit architectures d'agents de programmation et y détecte des défauts. Le pendant sécurité de l'entrée précédente.
- **The Balkanization of Execution-Security Research for AI Coding Agents: Isolation, Access Control, and Time-of-Check-to-Time-of-Use Vulnerabilities** — Rashidi, 2026-07. Systématisation de 39 articles sur l'isolation, le contrôle d'accès et les vulnérabilités time-of-check-to-time-of-use dans les agents de programmation en production.
- **From Agent Loops to Structured Graphs:A Scheduler-Theoretic Framework for LLM Agent Execution** — Wei, 2026-04. Formalise la boucle de contrôle elle-même, projetant les motifs d'exécution sur un modèle d'ordonnanceur unifié afin d'expliciter le compromis contrôlabilité/expressivité.

</details>

---

## États de l'art (Surveys)

1. From Question Answering to Task Completion: A Survey on Agent System and Harness Design. [[Paper]](https://arxiv.org/abs/2606.20683) `arXiv 2026-06`
1. Self-Improvements in Modern Agentic Systems: A Survey. [[Paper]](https://arxiv.org/abs/2607.13104) `arXiv 2026-07`
1. Terminal Agents: A Survey of AI Agents in Command-Line Environments. [[Paper]](https://arxiv.org/abs/2608.20485) `arXiv 2026-08`
1. **Memory in the Age of AI Agents** — Hu et al., 2025-12. État de l'art sur la mémoire des agents. Listé en entier sous [Mémoire et état](#memory--state).
1. Large Language Model Agent: A Survey on Methodology, Applications and Challenges. [[Paper]](https://arxiv.org/abs/2503.21460) `arXiv 2025-03`
1. Large Language Models for Planning: A Comprehensive and Systematic Survey. [[Paper]](https://arxiv.org/abs/2505.19683) `arXiv 2025-05`
1. Survey of LLM Agent Communication with MCP: A Software Design Pattern Centric Review. [[Paper]](https://arxiv.org/abs/2506.05364) `arXiv 2025-06`


<details>
<summary>Notes de lecture — auteurs, mécanismes et preuves</summary>

- **From Question Answering to Task Completion: A Survey on Agent System and Harness Design** — Guo et al., 2026-06. Retrace quatre paradigmes (ingénierie de prompts → workflows et ingénierie de contexte → ingénierie de harness → entraînement natif d'agents avec co-évolution) et décompose l'exécution en six responsabilités : observation, contexte, contrôle, action, état, vérification.
- **Self-Improvements in Modern Agentic Systems: A Survey** — Ren et al., 2026-07. Cadre l'agent comme modèle de fondation + échafaudage (prompts, mémoire, outils, logique de contrôle) et formalise l'auto-amélioration comme un opérateur de mise à jour auto-induit sur les paramètres ou l'échafaudage. La taxonomie existante la plus nette pour cette liste et son compagnon naturel.
- **Terminal Agents: A Survey of AI Agents in Command-Line Environments** — Bin et al., 2026-08. État de l'art du cadre harness CLI et de ses benchmarks, l'environnement où se déroulent la plupart des comparaisons de harnesses.
- **Large Language Model Agent: A Survey on Methodology, Applications and Challenges** — Luo et al., 2025-03. Large état de l'art méthodologique ; référence utile sur l'architecture des agents en général.
- **Large Language Models for Planning: A Comprehensive and Systematic Survey** — Cao et al., 2025-05. État de l'art dédié à la planification, couvrant le composant le plus souvent édité par les optimiseurs de harness.
- **Survey of LLM Agent Communication with MCP: A Software Design Pattern Centric Review** — Sarkar & Sarkar, 2025-06. Lit la communication agent–outil à travers les patrons de conception logiciels classiques, le registre adapté à l'infrastructure de harness.

</details>

---
## Articles de positionnement et blogs techniques

### Textes fondateurs

1. My AI Adoption Journey. [[Blog]](https://mitchellh.com/writing/my-ai-adoption-journey) `Blog 2026-02`
1. Harness engineering: leveraging Codex in an agent-first world. [[Blog]](https://openai.com/index/harness-engineering/) `Blog 2026-02`
1. Harness Engineering — first thoughts. [[Blog]](https://martinfowler.com/articles/exploring-gen-ai/harness-engineering-memo.html) `Blog 2026-02`
1. Harness engineering for coding agent users. [[Blog]](https://martinfowler.com/articles/harness-engineering.html) `Blog 2026-04`
1. Agent Harness Engineering. [[Blog]](https://addyosmani.com/blog/agent-harness-engineering/) `Blog 2026-04`
1. Harness Engineering for Self-Improvement. [[Blog]](https://lilianweng.github.io/posts/2026-07-04-harness/) `Blog 2026-07`


<details>
<summary>Notes de lecture — auteurs, mécanismes et preuves</summary>

- **My AI Adoption Journey** — Mitchell Hashimoto, 2026-02. L'invention du terme. L'étape 5, « Engineer the Harness », définit ainsi la pratique : chaque fois que l'agent commet une erreur, concevoir une solution afin qu'il ne commette plus jamais cette erreur, sous forme de prompt implicite ou d'outil programmatique. Le texte fondateur de l'évolution de harness en tant que *pratique*, antérieur de plusieurs mois à la lignée de recherche.
- **Harness engineering: leveraging Codex in an agent-first world** — Ryan Lopopolo, OpenAI, 2026-02. Le billet qui a déclenché le discours de 2026 : une équipe construisant une grande base de code avec zéro code écrit à la main, et les pratiques de harness qui l'ont permis : dépôt comme système de référence, un `AGENTS.md` d'environ 100 lignes comme index plutôt que manuel, architecture appliquée mécaniquement via des lints personnalisés et des tests structurels, observabilité lisible par les agents, et agents en arrière-plan contre la dérive documentaire.
- **Harness Engineering — first thoughts** — Birgitta Böckeler, 2026-02. Une lecture tierce précoce du billet d'OpenAI, publiée quelques jours après. Relève que le mot « harness » n'apparaît qu'une seule fois dans ce texte, classe la pratique en ingénierie de contexte, contraintes architecturales et agents de nettoyage, et lui reproche d'omettre la vérification fonctionnelle.
- **Harness engineering for coding agent users** — Birgitta Böckeler, Thoughtworks, 2026-04. Cadre le harness comme un régulateur cybernétique d'une base de code : *guides* (anticipation) versus *capteurs* (rétroaction), chacun *computationnel* ou *inférentiel*, répartis entre maintenabilité, adéquation architecturale et comportement. Introduit la « harnessabilité » comme critère de choix technologique et les « modèles de harness » comme successeurs des modèles de service.
- **Agent Harness Engineering** — Addy Osmani, 2026-04. La formulation la plus synthétique de cette position : « Agent = Model + Harness. If you're not the model, you're the harness. » Introduit le **cliquet** (chaque ligne d'un bon `AGENTS.md` doit renvoyer à un incident précis) et soutient que les harnesses se *déplacent* plutôt qu'ils ne rétrécissent à mesure que les modèles progressent. Cite des chiffres de benchmarks de seconde main ; considérez donc ses nombres comme des repères plutôt que comme des preuves.
- **Harness Engineering for Self-Improvement** — Lilian Weng, 2026-07. Relie l'ingénierie de harness à la tradition de l'auto-amélioration récursive (Good 1965, Yudkowsky 2008) et soutient que le harness est la couche où l'auto-amélioration est actuellement maîtrisable. Organise l'espace en patrons de conception (automatisation de workflows, système de fichiers comme mémoire persistante, sous-agents et tâches en arrière-plan), question de la couche harness face à l'intelligence centrale, et quatre voies d'optimisation (ingénierie de contexte, conception de workflows, harness auto-améliorant et recherche évolutionnaire), concluant sur l'optimisation conjointe avec les poids du modèle. Son annexe sur les benchmarks est elle-même un index utile.

</details>

### L'évolution du harness en pratique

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
<summary>Notes de lecture — auteurs, mécanismes et preuves</summary>

- **Improving Deep Agents with harness engineering** — Vivek Trivedy, LangChain, 2026-02. Le résultat publié le plus fort obtenu uniquement par le harness : avec le modèle figé sur `gpt-5.2-codex` et seuls les prompts, outils et middlewares modifiés, Terminal Bench 2.0 est passé de 52,8 % → 63,6 % → 66,5 %. Les interventions nommées incluent une check-list de pré-achèvement forçant la vérification avant sortie, un middleware de détection de boucles, l'injection de contexte et un « sandwich de raisonnement » concentrant l'effort sur la planification et la vérification. Décrit aussi une compétence d'analyse de traces qui exploite les traces d'exécution et propose des éditions du harness : l'auto-amélioration du harness en production.
- **Harness design for long-running application development** — Prithvi Rajasekaran, Anthropic, 2026-03. Un harness planificateur/générateur/évaluateur avec contrats de sprint et évaluation de niveau utilisateur pilotée par navigateur. Rapporte un créateur de jeux rétro où seule la version avec harness a produit un résultat jouable, et une exécution détaillée à 124,70 $ sur un DAW navigateur. Son argument central fonde cette liste : les composants du harness encodent des hypothèses sur les limites des modèles qui expirent, si bien que l'espace des harnesses intéressants se déplace plutôt qu'il ne rétrécit avec les progrès des modèles.
- **The Anatomy of an Agent Harness** — Vivek Trivedy, LangChain, 2026-03. L'article taxonomique : dérive chaque composant du harness d'une limite spécifique du modèle : système de fichiers, bash comme outil généraliste, sandboxes, atténuations du context rot, boucle Ralph, sous-agents. Source de la formule « if you're not the model, you're the harness » et du constat que les modèles sont post-entraînés couplés à des harnesses particuliers.
- **We removed 80% of our agent's tools** — Andrew Qu, Vercel, 2025-12. A remplacé des outils text-to-SQL sur mesure par bash plus accès au système de fichiers sur une couche sémantique, ne laissant que deux outils. Le point de référence canonique pour « la simplification du harness bat son élaboration ». Les chiffres largement cités varient selon les résumés secondaires ; prenez-les comme indicatifs.
- **Context Engineering for AI Agents: Lessons from Building Manus** — Yichao Ji, Manus, 2025-07. Récit de première main d'un harness en production reconstruit à maintes reprises, un processus que l'auteur appelle « Stochastic Graduate Descent ». Soutient que le taux de succès du KV-cache est la métrique de production la plus importante, et défend le masquage des outils plutôt que leur suppression, le système de fichiers comme contexte et la conservation des actions échouées dans le contexte.
- **Ralph Wiggum as a "software engineer"** — Geoffrey Huntley, 2025-07. Origine de la « boucle Ralph » : exécuter l'agent dans une fenêtre de contexte fraîche à chaque itération et pousser tout l'état dans des fichiers et git. Présente le déterminisme comme issu des compilateurs, tests et linters agissant comme contre-pression. La primitive la plus citée dans les travaux ultérieurs sur les harnesses.
- **Vibe engineering** — Simon Willison, 2025-10. Antérieur à l'étiquette « harness », avance le même argument côté praticien : les pratiques que les LLM récompensent (tests d'abord, planification, documentation, gestion de versions, CI, culture de revue) sont exactement celles qu'un harness institutionnalise.
- **How StrongDM's AI team build serious software without even looking at the code** — Simon Willison, 2026-02. Documente un harness où le code n'est jamais lu ni relu par des humains : la validation passe de « tests au vert » à des scénarios probabilistes, avec un jumeau numérique d'API clonée comme substrat de test. Notable pour une métrique de harness libellée en dollars et pour le propre scepticisme de Willison quant à l'économie du procédé.
- **Multi-Agents: What's Actually Working** — Cognition, 2026-04. Le contrepoids à la lignée multi-agents : soutient que l'ingénierie de contexte plutôt que le nombre d'agents gouverne la fiabilité, selon deux principes : partager les traces complètes et traiter les actions comme porteuses de décisions implicites. Rapporte un agent relecteur au contexte propre surpassant le codeur d'origine en relecture, attribué au context rot.

</details>

### Ingénierie du contexte et des outils

1. Building Effective AI Agents. [[Blog]](https://www.anthropic.com/engineering/building-effective-agents) `Blog 2024-12`
1. Effective context engineering for AI agents. [[Blog]](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents) `Blog 2025-09`
1. Writing effective tools for AI agents—using AI agents. [[Blog]](https://www.anthropic.com/engineering/writing-tools-for-agents) `Blog 2025-09`
1. Code execution with MCP: building more efficient AI agents. [[Blog]](https://www.anthropic.com/engineering/code-execution-with-mcp) `Blog 2025-11`
1. How we built our multi-agent research system. [[Blog]](https://www.anthropic.com/engineering/multi-agent-research-system) `Blog 2025-06`


<details>
<summary>Notes de lecture — auteurs, mécanismes et preuves</summary>

- **Building Effective AI Agents** — Erik Schluntz & Barry Zhang, Anthropic, 2024-12. La mise en garde fondatrice : les déploiements les plus réussis utilisaient des motifs simples et composables plutôt que des frameworks, et la complexité ne doit être ajoutée que lorsqu'elle aide de manière démontrable.
- **Effective context engineering for AI agents** — Anthropic, 2025-09. La source du vocabulaire « context rot » et « attention budget », ainsi que les trois techniques à long horizon (compactage, prise de notes structurée et architectures à sous-agents) que les travaux ultérieurs sur les harnesses traitent comme composants.
- **Writing effective tools for AI agents—using AI agents** — Anthropic, 2025-09. Traite l'interface d'outils comme la surface à plus fort levier du harness et boucle la boucle en utilisant des agents pour optimiser leurs propres descriptions d'outils sur des ensembles réservés : une boucle précoce d'évolution de harness.
- **Code execution with MCP: building more efficient AI agents** — Anthropic, 2025-11. Présente les serveurs MCP comme des fichiers sur disque que l'agent appelle depuis du code plutôt que comme des définitions d'outils consommatrices de contexte. Rapporte une chute de la consommation de tokens d'environ 150 000 à 2 000 sur un workflow à grands résultats intermédiaires.
- **How we built our multi-agent research system** — Anthropic, 2025-06. Orchestrateur-travailleur avec contextes de sous-agents isolés ; rapporte que l'usage de tokens explique à lui seul l'essentiel de la variance de performance, ainsi qu'un agent testeur d'outils qui a réécrit les descriptions MCP et réduit le temps d'achèvement d'une tâche ultérieure : un autre résultat précoce d'optimisation de harness.

</details>

### Articles de positionnement

1. Harness Engineering for Language Agents: The Harness Layer as Control, Agency, and Runtime. [[Paper]](https://www.preprints.org/manuscript/202603.1756/v1) `Preprint 2026-03`
1. Evidence-Gated Prompt Optimization: Letting Agent Systems Improve Themselves Without Trusting Them. [[Paper]](https://zenodo.org/records/21537407) `Preprint 2026-07`


<details>
<summary>Notes de lecture — auteurs, mécanismes et preuves</summary>

- **Harness Engineering for Language Agents: The Harness Layer as Control, Agency, and Runtime** — He et al., 2026-03. *(L'éditeur bloque la vérification automatique ; métadonnées selon la page d'accueil du préprint.)* Le traitement non arXiv le plus formalisé : définit le harness comme un triplet contrôle, agentivité et exécution, et soutient qu'il doit être rapporté comme un objet de première classe plutôt que comme un résidu d'implémentation caché. Propose **HarnessCard**, un artefact de rapport visant à séparer les effets du harness de ceux du modèle, analogue non arXiv du problème de mesure dans [Le harness comme variable](#the-harness-as-a-variable).
- **Evidence-Gated Prompt Optimization: Letting Agent Systems Improve Themselves Without Trusting Them** — Aram Faghfouri, 2026-07. Propose des contraintes imposées aux systèmes auto-améliorants (les juges LLM doivent provenir d'une famille de modèles différente, portes d'acceptation sur jeu réservé, rapport de risque obligatoire) et rapporte un **écart de Goodhart** dans lequel un optimiseur auto-jugeant certifie un gain hors échantillon qu'un oracle indépendant mesure à zéro. Directement pertinent pour les préoccupations d'évaluation dans [Preuves et critiques](#evidence--critique).

</details>

---
## Listes Awesome connexes

- [awesome-harness-engineering](https://github.com/ai-boost/awesome-harness-engineering) — Orientée praticiens : essais fondateurs, primitives de conception, implémentations de référence, sécurité et modèles pour construire des harnesses. La mise en page de cette liste s'en inspire. ![Stars](https://img.shields.io/github/stars/ai-boost/awesome-harness-engineering?style=flat-square&label=★&color=yellow)
- [awesome-agent-harness](https://github.com/RUCAIBox/awesome-agent-harness) — Compagnon de l'état de l'art de RUCAIBox cartographiant la conception de harnesses à travers workflows, mémoire, bibliothèques de compétences et orchestration, avec plus de 500 références. ![Stars](https://img.shields.io/github/stars/RUCAIBox/awesome-agent-harness?style=flat-square&label=★&color=yellow)
- [Awesome Code as Agent Harness Papers](https://github.com/YennNing/Awesome-Code-as-Agent-Harness-Papers) — Collection compagnon de l'état de l'art *Code as Agent Harness*, organisée par interface, mécanismes et mise à l'échelle. ![Stars](https://img.shields.io/github/stars/YennNing/Awesome-Code-as-Agent-Harness-Papers?style=flat-square&label=★&color=yellow)
- [awesome-rsi](https://github.com/lobehub/awesome-rsi) — Carte de l'auto-amélioration récursive avec une section dédiée à l'évolution des harnesses et des échafaudages, aux côtés des modèles, systèmes incarnés et de la sécurité. ![Stars](https://img.shields.io/github/stars/lobehub/awesome-rsi?style=flat-square&label=★&color=yellow)
- [awesome-agent-evolution](https://github.com/Shiyao-Huang/awesome-agent-evolution) — Carte des preuves pour l'auto-évolution des agents formulée comme une boucle de changement sur les prompts, la mémoire, les workflows, le code ou les poids. ![Stars](https://img.shields.io/github/stars/Shiyao-Huang/awesome-agent-evolution?style=flat-square&label=★&color=yellow)
- [Awesome-Self-Improving-Agents](https://github.com/FrontisAI/Awesome-Self-Improving-Agents) — Les agents à l'ère de l'expérience, avec une section sur les méta-agents et l'orchestration de l'évolution. ![Stars](https://img.shields.io/github/stars/FrontisAI/Awesome-Self-Improving-Agents?style=flat-square&label=★&color=yellow)
- [Awesome-Agent-Engineering](https://github.com/ggjy/Awesome-Agent-Engineering) — Collection compagnon de l'état de l'art sur la conception des systèmes agentiques et des harnesses. ![Stars](https://img.shields.io/github/stars/ggjy/Awesome-Agent-Engineering?style=flat-square&label=★&color=yellow)

---

## Contribuer

Voir [CONTRIBUTING.md](CONTRIBUTING.md).

---

## Licence

[CC0](LICENSE)
