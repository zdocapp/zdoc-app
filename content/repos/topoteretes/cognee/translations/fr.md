<div align="center">
  <a href="https://github.com/topoteretes/cognee">
    <img src="assets/cognee-logo.svg" alt="Logo Cognee" width="260">
  </a>

  <br />

  <p>Cognee — La plateforme de mémoire IA gratuite et open source pour les agents</p>

  <p align="center">
  <a href="https://www.youtube.com/watch?v=8hmqS2Y5RVQ&t=13s">Démo</a>
  .
  <a href="https://docs.cognee.ai/">Documentation</a>
  .
  <a href="https://cognee.ai">En savoir plus</a>
  ·
  <a href="https://discord.gg/NQPKmU5CCg">Rejoindre Discord</a>
  ·
  <a href="https://www.reddit.com/r/AIMemory/">Rejoindre r/AIMemory</a>
  .
  <a href="https://github.com/topoteretes/cognee-community">Plugins et extensions de la communauté</a>
  </p>

  <p>
  <a href="https://GitHub.com/topoteretes/cognee/network/"><img src="https://img.shields.io/github/forks/topoteretes/cognee.svg?style=social&amp;label=Fork&amp;maxAge=2592000" alt="Forks GitHub"></a>
  <a href="https://github.com/topoteretes/cognee"><img src="https://img.shields.io/github/stars/topoteretes/cognee.svg?style=social&amp;label=Star&amp;maxAge=2592000" alt="Étoiles GitHub"></a>
  <a href="https://GitHub.com/topoteretes/cognee/commit/"><img src="https://badgen.net/github/commits/topoteretes/cognee" alt="Commits GitHub"></a>
  <a href="https://github.com/topoteretes/cognee/tags/"><img src="https://badgen.net/github/tag/topoteretes/cognee" alt="Tag GitHub"></a>
  <a href="https://pepy.tech/project/cognee"><img src="https://static.pepy.tech/badge/cognee" alt="Téléchargements"></a>
  <a href="https://github.com/topoteretes/cognee/blob/main/LICENSE"><img src="https://img.shields.io/github/license/topoteretes/cognee?colorA=00C586&amp;colorB=000000" alt="Licence"></a>
  <a href="https://github.com/topoteretes/cognee/graphs/contributors"><img src="https://img.shields.io/github/contributors/topoteretes/cognee?colorA=00C586&amp;colorB=000000" alt="Contributeurs"></a>
  <a href="https://github.com/sponsors/topoteretes"><img src="https://img.shields.io/badge/Sponsor-❤️-ff69b4.svg" alt="Sponsor"></a>
  </p>

<p>
  <a href="https://trendshift.io/repositories/13955" target="_blank" style="display:inline-block;">
    <img src="https://trendshift.io/api/badge/repositories/13955" alt="topoteretes%2Fcognee | Trendshift" width="250" height="55" />
  </a>
</p>

  <p>Cognee est une plateforme de mémoire IA gratuite et open source qui offre aux agents IA une mémoire persistante à long terme entre les sessions. Transformez documents, code et conversations en graphe de connaissances auto-hébergé que vos agents peuvent rechercher et réutiliser.</p>

  <p><strong>Ajoutez une clé d'API LLM pour l'expérience complète.</strong><br />
  Pas de clé ? Cognee fonctionne aussi gratuitement sur votre CPU avec de petits modèles locaux.</p>

  <p align="center">
  🌐 Ce README est également disponible en :<br />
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
  <img src="assets/cognee-memory-demo.gif" alt="Une session Claude Code où le plugin Cognee fait apparaître une modification conflictuelle d'un collègue et une règle de file d'attente issue de l'ontologie, puis l'éditeur d'ontologie applique la modification proposée par le plugin" width="100%" />
</p>
</div>

**La recherche derrière Cognee**

- [Graph-free Retrieval with Graph-Modified Embeddings](https://arxiv.org/abs/2610.18410), Santi et al., 2026
- [Optimizing the Interface Between Knowledge Graphs and LLMs for Complex Reasoning](https://arxiv.org/abs/2505.24478), Markovic et al., 2025

## Quand utiliser Cognee

- **Construisez un cerveau d'entreprise (Company Brain).** Rassemblez documentation, conversations, tickets, code et travail des agents dans une mémoire partagée. Aidez votre équipe et vos agents à relier une décision à la discussion et à l'implémentation qui la sous-tendent. [Découvrir Company Brain](https://www.cognee.ai/company-brain).
- **Donnez de la mémoire aux agents entre les exécutions.** Conservez le contexte du projet, les décisions passées, les correctifs et les règles apprises. Distillez les leçons utiles d'une session en connaissances durables qu'une autre session peut récupérer. [Connectez votre agent](#connect-your-agent).
- **Ancrez les agents dans votre domaine.** Structurez la mémoire autour des entités et des relations dont votre application a besoin, avec des modèles de données et des ontologies personnalisés. [Découvrir les ontologies](https://docs.cognee.ai/guides/ontology-support).

## Démarrage rapide

Essayez Cognee en quelques lignes de code. Nécessite **Python 3.10–3.14**.

### Étape 1 : installer Cognee

Utilisez **pip**, **uv** ou votre gestionnaire de paquets Python préféré :

```bash
uv pip install cognee
```

### Étape 2 : ajouter votre clé d'API LLM

Créez un fichier `.env` dans le répertoire d'exécution et ajoutez votre clé. OpenAI est la valeur par défaut :

```bash
LLM_API_KEY="your_openai_api_key"
```

Cognee lit `.env` à l'import, depuis le répertoire de travail ou n'importe quel parent. Vous pouvez aussi exporter `LLM_API_KEY` dans votre shell.

Tout fournisseur fonctionne : Anthropic, Gemini, Azure OpenAI, AWS Bedrock, Ollama, OpenRouter et d'autres points de terminaison compatibles OpenAI. Voir [fournisseurs LLM](https://docs.cognee.ai/setup-configuration/llm-providers) et le [`.env.template`](https://github.com/topoteretes/cognee/blob/main/.env.template) complet.

### Étape 3 : exécuter le pipeline

L'API de Cognee expose quatre opérations — `remember`, `recall`, `forget` et `improve` :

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

Le même flux de travail est disponible en CLI :

```bash
cognee-cli remember "Cognee turns documents into AI memory."
cognee-cli recall "What does Cognee do?"
cognee-cli forget --all
```

Pour ouvrir l'interface locale, exécutez `cognee-cli -ui`. Le lanceur nécessite Node.js/npm ; son service MCP nécessite Docker. Voir [configuration locale de l'UI](https://docs.cognee.ai/cognee-cli/overview).

### Alternative gratuite : fonctionner sans clé d'API

Pas de clé LLM ? Cognee construit et interroge quand même la mémoire, avec de petits modèles exécutés sur votre CPU. Installez l'extra `gliner` :

```bash
uv pip install "cognee[gliner]"
```

Sautez ensuite l'étape 2 et exécutez le code de l'étape 3 tel quel. Sans `LLM_API_KEY`, les mêmes appels `remember` et `recall` extraient le graphe avec le modèle GLiNER local et génèrent les embeddings avec un modèle local ; les deux sont téléchargés au premier usage. Seule différence visible : `recall` renvoie les passages correspondants au lieu d'une réponse générée.

Sans clé, vous obtenez : ingestion de texte, extraction du graphe, récupération des passages correspondants et stockage de session ; les étapes d'amélioration dépendant d'un LLM sont ignorées automatiquement. Ce qui exige une clé : les réponses générées et les médias nécessitant un modèle de vision ou de transcription. Ajoutez `LLM_API_KEY` à tout moment pour passer au pipeline complet.

L'extracteur GLiNER fourni est une démo du pipeline à petits modèles de Cognee. Pour une version prête pour la production, plus précise et avec une couverture de labels plus large, [contactez-nous](mailto:social@cognee.ai).

### Explorer la démo fournie

Pour voir un graphe préconstruit sans télécharger de modèle ni définir de clé :

```bash
cognee-cli demo
```

Cette commande fonctionne avec le paquet de base `pip install cognee`. Elle charge des données d'exemple fournies et lance une recherche par mots-clés. Utilisez le démarrage rapide ci-dessus pour construire un graphe à partir de votre propre texte.

## Comment fonctionne Cognee

<p align="center">
  <img src="assets/how-cognee-works.gif" alt="Les sources de données sont ingérées dans la mémoire permanente, les agents y récupèrent des éléments, et la mémoire de chaque session est distillée vers la mémoire permanente à la fin de la session" width="100%">
</p>

Votre agent stocke dans Cognee ce qu'il apprend ; Cognee le traite, le distille et lui rend ce dont il a besoin ensuite.

1. **Stocker.** `remember` accepte des documents, des conversations, du code et des enregistrements de base de données, ainsi que tout ce qu'un agent capte pendant son travail. Avec un `session_id`, l'écriture passe d'abord par la mémoire de session rapide.
2. **Traiter.** L'ingestion transforme le texte en entités, relations et blocs interrogeables, et le code en un graphe de symboles et de dépendances, dans une mémoire permanente par jeu de données.
3. **Distiller.** À la fin d'une session, `improve` lit ce qui s'y est passé — questions, réponses et corrections — et écrit les enseignements en mémoire permanente, afin que la session suivante reparte de ce que la précédente a appris.
4. **Comprendre.** `recall` choisit une stratégie de récupération pour la question, extrait le contexte graphe, vectoriel ou de code pertinent et le renvoie, ou une réponse générée, à l'agent.

Les plugins Claude Code et Codex exécutent cette boucle pour vous : chaque tour entre en mémoire de session, les enseignements en sont distillés, et ils reviennent au début de la session suivante et sur les prompts qu'ils concernent.

| Opération | Ce qu'elle fait | En savoir plus |
| --- | --- | --- |
| `remember` | Stocke du contenu ou du code dans la mémoire permanente, ou dans une session si un ID de session est fourni. | [Stocker la mémoire](https://docs.cognee.ai/core-concepts/main-operations/remember) |
| `recall` | Récupère le contexte et les réponses, via un routage automatique ou une stratégie de recherche choisie. | [Interroger la mémoire](https://docs.cognee.ai/core-concepts/main-operations/recall) |
| `improve` | Enrichit la mémoire, applique les retours et relie les connaissances de session au graphe. | [Améliorer la mémoire](https://docs.cognee.ai/core-concepts/main-operations/improve) |
| `forget` | Supprime un élément ou un jeu de données spécifique. | [Supprimer la mémoire](https://docs.cognee.ai/core-concepts/main-operations/forget) |

Explorez l'[architecture](https://docs.cognee.ai/core-concepts/architecture) et le [cycle de vie des sessions](https://docs.cognee.ai/core-concepts/sessions-and-caching).

## Connectez votre agent

Installez le plugin Claude Code :

```bash
claude plugin marketplace add topoteretes/cognee-integrations
claude plugin install cognee-memory@cognee
```

Ou installez le plugin Codex. Activez d'abord les hooks, soit via la CLI :

```bash
codex features enable hooks
```

soit dans `~/.codex/config.toml` :

```toml
[features]
hooks = true
```

Ajoutez ensuite le marketplace et le plugin :

```bash
codex plugin marketplace add topoteretes/cognee-integrations --ref main
codex plugin add cognee@cognee
```

Suivez le guide de configuration de [Claude Code](https://github.com/topoteretes/cognee-integrations/tree/main/integrations/claude-code) ou [Codex](https://github.com/topoteretes/cognee-integrations/tree/main/integrations/codex) pour configurer une mémoire locale ou distante.

| Interface | Commencez ici |
| --- | --- |
| Plugin de mémoire Claude Code | [Installer et configurer le plugin](https://github.com/topoteretes/cognee-integrations/tree/main/integrations/claude-code) |
| Plugin de mémoire Codex | [Installer et configurer le plugin](https://github.com/topoteretes/cognee-integrations/tree/main/integrations/codex) |
| Plugin de mémoire OpenClaw | [Installer `@cognee/cognee-openclaw`](https://www.npmjs.com/package/@cognee/cognee-openclaw) |
| Cursor, Cline et autres clients MCP | [Guide MCP de Cognee](https://docs.cognee.ai/cognee-mcp/mcp-overview) et [README du serveur](cognee-mcp/README.md) |
| Applications Python | [Référence de l'API Python](https://docs.cognee.ai/python-api) |
| Applications TypeScript | [SDK TypeScript](https://docs.cognee.ai/typescript/getting-started) |
| Applications Rust | [Cognee-RS](https://github.com/topoteretes/cognee-rs) |
| Applications utilisant HTTP | [Référence de l'API REST](https://docs.cognee.ai/api-reference/introduction) |

Parcourez le [dépôt d'intégrations](https://github.com/topoteretes/cognee-integrations) pour les frameworks d'agents, les plugins et les connecteurs de source. Chaque guide décrit sa configuration et son comportement de capture de mémoire.

## Explorer les exemples

- Construisez un petit Company Brain à partir de texte, de code et de leçons de session : [examples/cookbooks/company_brain/docs_code_conversations/company_brain_demo.py](examples/cookbooks/company_brain/docs_code_conversations/company_brain_demo.py).
- Construisez un Company Brain à partir de votre base de données, de l'export de tickets et de la documentation (ou d'une entreprise d'exemple), puis parcourez-le dans l'UI et interrogez-le depuis Claude Code ou Codex : [examples/cookbooks/company_brain/company_qa/](examples/cookbooks/company_brain/company_qa/).
- [Importez de la mémoire](https://docs.cognee.ai/examples/migrate-memory-systems) depuis Mem0, Letta, Zep ou Graphiti en utilisant le format d'échange COGX.
- Exécutez avec des [modèles Ollama locaux](https://docs.cognee.ai/guides/local-ollama), y compris un modèle d'embedding local.
- [Visualisez votre graphe de connaissances](https://docs.cognee.ai/guides/graph-visualization) et inspectez ses connexions.
- Parcourez les exemples exécutables : [examples/README.md](examples/README.md) pour l'ingestion, les sessions, les retours et les pipelines personnalisés.
- Exécutez l'API préconstruite avec Docker Compose : [docs/minimal-docker-compose.md](docs/minimal-docker-compose.md) ou utilisez les [modèles de déploiement](distributed/deploy/README.md).
- [Explorez les adaptateurs et extensions de la communauté](https://github.com/topoteretes/cognee-community).

<a id="run-with-docker"></a>

## Déployer Cognee

Pour une démo API locale utilisant une image préconstruite, suivez le [guide Docker Compose minimal](docs/minimal-docker-compose.md). Il inclut une configuration de volume persistant et explique les paramètres de la démo mono-utilisateur. Ou exécutez directement l'image :

```bash
docker run --rm -it -p 8000:8000 \
  -e LLM_API_KEY="sk-..." \
  -e ENABLE_BACKEND_ACCESS_CONTROL=false \
  -v cognee_storage:/cognee-storage \
  cognee/cognee:main
```

`ENABLE_BACKEND_ACCESS_CONTROL=false` est la posture mono-utilisateur/locale — sinon l'API est par défaut en mode multi-locataire et chaque appel `/api/v1` nécessite un utilisateur authentifié. Pour conserver l'authentification activée, définissez `DEFAULT_USER_PASSWORD` afin que le compte par défaut puisse se connecter (voir le [guide compose](docs/minimal-docker-compose.md)). Notez que `--rm` supprime les données locales du conteneur à la sortie ; le volume nommé `-v cognee_storage:/cognee-storage` conserve votre mémoire entre les exécutions.

Pour exécuter l'API, l'UI et le serveur MCP à partir d'un checkout source, clonez ce dépôt, entrez dans son répertoire, copiez [`.env.template`](.env.template) vers `.env` et configurez vos fournisseurs. Puis exécutez :

```bash
docker compose --profile ui --profile mcp up
```

Les ports par défaut sont API **8000**, UI **3000** et MCP **8001**. Pour un déploiement au-delà d'une démo locale, configurez l'authentification, le stockage persistant et les backends compatibles à l'aide du [guide des permissions](https://docs.cognee.ai/setup-configuration/permissions) et des [modèles de déploiement](distributed/deploy/README.md). [Cognee Cloud](https://docs.cognee.ai/cognee-cloud/overview) propose l'option gérée.

L'image `cognee/cognee` embarque le runtime GLiNER ; l'[alternative locale gratuite](#free-alternative-run-without-an-api-key) fonctionne donc aussi dans Docker : laissez `LLM_API_KEY` non défini et les modèles locaux d'extraction et d'embedding seront téléchargés au premier usage.

## Exécuter toute la couche de mémoire sur Postgres

La mémoire de graphe signifie traditionnellement exploiter une pile — une base de données de graphes pour les relations, une base vectorielle pour les embeddings, Redis pour les sessions et une base relationnelle pour les métadonnées — tout cela déployé, sécurisé et payé avant qu'un agent ne se souvienne de quoi que ce soit. Depuis cognee 1.0, vous pouvez exécuter toute la couche de mémoire sur une seule instance Postgres.

> **⚠️ Avertissement :** L'utilisation de Postgres comme stockage de graphes est actuellement publiée en tant que fonctionnalité de démo. La version prête pour la production est disponible sous forme de produit sous licence. Utilisez la démo pour maintenir ensemble les métadonnées relationnelles, PGVector et l'état du graphe dans un seul service Postgres.

<a id="benchmarks"></a>

## Benchmarks et recherche

L'[évaluation BEAM](cognee/eval_framework/beam/REPORT.md) mesure la mémoire conversationnelle à l'aide de conversations synthétiques à long contexte et d'un juge LLM. Les exécutions rapportées utilisent les composants de mémoire de Cognee avec un formatage de données, des prompts et une configuration de récupération spécifiques au benchmark.

| Contexte BEAM | Score rapporté (0–1) | Portée |
| --- | --- | --- |
| 100K tokens | **0.79** | Récupération hybride fixe ; quatre rounds d'évaluation sur 20 questions provenant d'une conversation réservée. |
| 10M tokens | **0.67** | Résultat exploratoire ; le routage par type de question a été sélectionné et noté sur le même jeu de questions, moyenné sur cinq rounds. |

Les deux paramètres utilisent des conversations, des modèles d'ingestion et des procédures de sélection de récupération différents. Lisez la [méthodologie, les modèles, les limites et les instructions de reproduction](cognee/eval_framework/beam/REPORT.md) avant de comparer ces scores à d'autres systèmes. Le rapport documente également l'écart de reproduction restant pour l'ingestion distribuée de 10M.

Pour la recherche derrière la récupération de Cognee, voir [Graph-free Retrieval with Graph-Modified Embeddings](https://arxiv.org/abs/2610.18410) (Santi et al., 2026), qui intègre la structure du graphe aux embeddings hors ligne afin que la recherche vectorielle retrouve les preuves liées via des entités intermédiaires sans toucher au graphe au moment de la requête, et [Optimizing the Interface Between Knowledge Graphs and LLMs for Complex Reasoning](https://arxiv.org/abs/2505.24478) (Markovic et al., 2025) sur l'interface graphe/LLM.

## Dernières actualités

[![Watch Demo](https://img.youtube.com/vi/8hmqS2Y5RVQ/maxresdefault.jpg)](https://www.youtube.com/watch?v=8hmqS2Y5RVQ&t=13s)

- **[v1.6.12 — Backends de stockage et fiabilité des intégrations](https://github.com/topoteretes/cognee/releases/tag/v1.6.12)** (4 décembre 2026) : backend Azure Blob Storage, migrations de graphe Postgres plus sûres, connecteurs Slack et Asana plus fiables. **Rupture :** les bases hébergées sur un stockage objet sont limitées à LanceDB et aux bases serveur.
- **[v1.6.11 — Améliorations de la récupération et des connecteurs](https://github.com/topoteretes/cognee/releases/tag/v1.6.11)** (26 novembre 2026) : connecteur Granola, récupération BROAD hors de la boucle d'événements, embeddings locaux par défaut sur `pplx-embed-v1-0.6b`, gestion robuste des encodages de texte, partitionnement du pipeline entre processus.
- **[v1.6.10 — Fiabilité et observabilité](https://github.com/topoteretes/cognee/releases/tag/v1.6.10)** (18 novembre 2026) : pools de connexions Postgres bornés par jeu de données, capture des appels LLM imbriqués avec métadonnées de l'appelant, validation des chunks plus stricte.
- **[v1.6.0 — Workflows sans clé](https://github.com/topoteretes/cognee/releases/tag/v1.6.0)** (18 septembre 2026) : construire et interroger la mémoire textuelle avec des modèles locaux, sans clé LLM cloud ; les étapes d'amélioration dépendant d'un LLM sont ignorées quand aucun LLM n'est configuré.

## Communauté et support

### Contribuer
Nous accueillons les contributions de la communauté ! Vos retours aident à améliorer Cognee pour tous. Consultez [`CONTRIBUTING.md`](CONTRIBUTING.md) pour commencer.

### Code de conduite

Nous nous engageons à favoriser une communauté inclusive et respectueuse. Lisez notre [Code de conduite](https://github.com/topoteretes/cognee/blob/main/CODE_OF_CONDUCT.md) pour les consignes.

## Recherche et citation

Deux articles décrivent la recherche derrière Cognee. Le premier intègre la structure du graphe aux embeddings afin qu'une simple recherche vectorielle retrouve les preuves liées via des entités intermédiaires :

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

Le second porte sur l'optimisation des graphes de connaissances pour le raisonnement des LLM :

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
