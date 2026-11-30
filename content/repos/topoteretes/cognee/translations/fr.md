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

  <p><strong>Exécuté localement gratuitement — aucune clé API requise.</strong><br />
  Nous nous appuyons sur de petits modèles gratuits qui utilisent votre CPU.</p>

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
  <img src="assets/cognee-demo.gif" alt="Démo Cognee" width="80%" />
</p>
</div>

📄 Lisez l'article de recherche : [Optimizing the Interface Between Knowledge Graphs and LLMs for Complex Reasoning](https://arxiv.org/abs/2505.24478) — Markovic et al., 2025

## Quand utiliser Cognee

- **Construisez un cerveau d'entreprise (Company Brain).** Rassemblez documentation, conversations, tickets, code et travail des agents dans une mémoire partagée. Aidez votre équipe et vos agents à relier une décision à la discussion et à l'implémentation qui la sous-tendent. [Découvrir Company Brain](https://www.cognee.ai/company-brain).
- **Donnez de la mémoire aux agents entre les exécutions.** Conservez le contexte du projet, les décisions passées, les correctifs et les règles apprises. Distillez les leçons utiles d'une session en connaissances durables qu'une autre session peut récupérer. [Connectez votre agent](#connect-your-agent).
- **Ancrez les agents dans votre domaine.** Structurez la mémoire autour des entités et des relations dont votre application a besoin, avec des modèles de données et des ontologies personnalisés. [Découvrir les ontologies](https://docs.cognee.ai/guides/ontology-support).

## Choisissez votre point de départ

| Je veux… | Commencez ici |
| --- | --- |
| Construire de la mémoire sans LLM | [Démarrage rapide Python local](#run-locally-without-an-llm) |
| Explorer un graphe préconstruit sans télécharger de modèles | [Démo intégrée](#explore-the-bundled-demo) |
| Générer des réponses avec un LLM local ou hébergé | [Configuration LLM optionnelle](#optional-configure-the-llm) |
| Donner de la mémoire à un agent existant | [Plugins et MCP](#connect-your-agent) |
| Exécuter Cognee sur mon infrastructure | [Options de déploiement](#deploy-cognee) |
| Utiliser un service géré | [Cognee Cloud](https://docs.cognee.ai/cognee-cloud/overview) |

## Démarrage rapide

Nécessite **Python 3.10–3.14**.

**1. Installez Cognee** avec **pip**, **uv** ou votre gestionnaire de paquets Python préféré. L'extra `gliner` apporte le modèle d'extraction local utilisé lorsqu'aucune clé LLM n'est configurée :

```bash
uv pip install "cognee[gliner]"
```

### Exécuter localement sans LLM

**2. Construisez et interrogez la mémoire.** Sans clé LLM configurée, Cognee extrait le graphe avec le modèle local GLiNER et génère des embeddings avec un modèle d'embedding local ; les deux sont téléchargés lors de la première utilisation.

Enregistrez ceci sous `quickstart.py` et exécutez `python quickstart.py` si vous aimez la méthode classique, ou demandez à votre LLM de le faire :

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

Le même flux de travail est disponible via la CLI :

```bash
cognee-cli remember "Marie Curie was born in Warsaw." -d local_quickstart
cognee-cli recall "Where was Marie Curie born?" -d local_quickstart
```

L'ingestion de texte, la récupération et le stockage des sessions fonctionnent sans LLM. Les étapes d'amélioration dépendantes du LLM sont automatiquement ignorées.

Les réponses générées et le traitement des médias nécessitant un modèle de vision ou de transcription requièrent une configuration LLM supplémentaire.

L'extracteur GLiNER fourni est une démonstration du pipeline de petits modèles de Cognee. Pour une version prête pour la production avec une précision plus élevée et une couverture d'étiquettes plus large, [contactez-nous](mailto:social@cognee.ai).

### Optionnel : Configurer le LLM

**3. Ajoutez un LLM** pour obtenir des réponses générées plutôt que des passages récupérés :

```python
import os

os.environ["LLM_API_KEY"] = "YOUR_OPENAI_API_KEY"
```
Sinon, créez un fichier `.env` à l'aide de notre [modèle](https://github.com/topoteretes/cognee/blob/main/.env.template).

Une fois la clé définie, Cognee utilise OpenAI pour les modèles de langage et les embeddings, et le traitement ainsi que les réponses générées effectuent des appels au fournisseur. Consultez [installation](https://docs.cognee.ai/getting-started/installation), [autres fournisseurs](https://docs.cognee.ai/setup-configuration/llm-providers) ou [modèles Ollama locaux](https://docs.cognee.ai/guides/local-ollama) pour d'autres configurations.



### Explorer la démo intégrée

Pour explorer un graphe préconstruit sans télécharger de modèles d'extraction ou d'embedding :

```bash
cognee-cli demo
```

Cette commande fonctionne avec le paquet de base `pip install cognee`. Elle charge des données d'exemple fournies et exécute une recherche par mots-clés sans clé API. Utilisez le démarrage rapide local ci-dessus pour construire un graphe à partir de votre propre texte.



## Comment fonctionne Cognee

Cognee construit une mémoire connectée à partir de différentes sources. Le texte devient des entités, des relations et des fragments recherchables ; le code devient un graphe de symboles et de dépendances. La distillation des sessions organise les leçons validées en mémoire permanente.

<p align="center">
  <img src="assets/remember.svg" alt="Le texte, le code et les conseils de session suivent leurs chemins d'ingestion vers la mémoire persistante de Cognee" width="100%">
</p>

Au moment de la requête, la récupération sélectionne le contexte de graphe, vectoriel ou de code pertinent. Votre application peut inspecter les preuves récupérées et les utiliser pour répondre à une question ou poursuivre une tâche d'agent.

<p align="center">
  <img src="assets/recall.svg" alt="Recall récupère un fait documentaire, un symbole de code et une règle de publication apprise pour la prochaine tâche d'un agent" width="100%">
</p>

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

Pour inspecter une installation locale dans l'UI :

```bash
cognee-cli -ui
```

Le lanceur d'UI nécessite Node.js/npm ; son service MCP nécessite Docker. Voir la [configuration de l'UI locale](https://docs.cognee.ai/cognee-cli/overview).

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

L'image `cognee/cognee` embarque le runtime GLiNER, donc l'ingestion et la récupération de texte fonctionnent dans Docker sans clé LLM ; les modèles locaux d'extraction et d'embedding sont téléchargés lors de la première utilisation. Définissez `LLM_API_KEY` (comme ci-dessus) lorsque vous souhaitez des réponses générées.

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

Pour la recherche sous-jacente à l'interface graphe/LLM de Cognee, voir [Optimizing the Interface Between Knowledge Graphs and LLMs for Complex Reasoning](https://arxiv.org/abs/2505.24478) (Markovic et al., 2025).

## Dernières actualités

[![Watch Demo](https://img.youtube.com/vi/8hmqS2Y5RVQ/maxresdefault.jpg)](https://www.youtube.com/watch?v=8hmqS2Y5RVQ&t=13s)

- **[v1.6.1 — Synchronisation Google et visualisation](https://github.com/topoteretes/cognee/releases/tag/v1.6.1)** (24 septembre 2026) : connecteurs OAuth Google Drive et Gmail intégrés au SDK, `/visualize/json` diffusé en chunks pour les grands graphes, et installateur GLiNER déplacé hors de la boucle d'événements avec torch CPU installé lors de la première utilisation.
- Le `external_metadata` du document est estampillé sur chaque chunk et affiché dans la récupération hybride. **Breaking :** `dlt` est désormais une dépendance principale — assurez-vous qu'il est installé si vous gérez vous-même les dépendances.
- **[v1.6.0 — Workflows sans clé et fiabilité des pipelines](https://github.com/topoteretes/cognee/releases/tag/v1.6.0)** (18 septembre 2026) : construisez et recherchez de la mémoire textuelle avec des modèles locaux et sans clé LLM cloud ; les étapes d'amélioration dépendantes du LLM sont ignorées lorsqu'aucun LLM n'est configuré, et la récupération de pipeline conserve les documents terminés après les crashs.


## Communauté et support

### Contribuer
Nous accueillons les contributions de la communauté ! Vos retours aident à améliorer Cognee pour tous. Consultez [`CONTRIBUTING.md`](CONTRIBUTING.md) pour commencer.

### Code de conduite

Nous nous engageons à favoriser une communauté inclusive et respectueuse. Lisez notre [Code de conduite](https://github.com/topoteretes/cognee/blob/main/CODE_OF_CONDUCT.md) pour les consignes.

## Recherche et citation

Nous avons récemment publié un article de recherche sur l'optimisation des graphes de connaissances pour le raisonnement des LLM :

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
