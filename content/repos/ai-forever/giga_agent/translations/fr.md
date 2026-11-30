<h1 align="center">Agent d'IA universel</h1>

<picture>
  <source media="(prefers-color-scheme: light)" srcset="https://github.com/ai-forever/giga_agent/blob/v0.1/docs/images/giga-agent_light_logo.png">
  <source media="(prefers-color-scheme: dark)" srcset="https://github.com/ai-forever/giga_agent/blob/v0.1/docs/images/giga-agent_dark_logo.png">
  <img alt="Shows a black and red Giga Agent Logo in light color mode and a white and red in dark color mode" src="docs/images/giga-agent_dark_logo.png"  width="full">
</picture>

[ [Русский](https://www.zdoc.app/ru/ai-forever/giga_agent) | 
[中文](https://www.zdoc.app/zh/ai-forever/giga_agent) | 
[English](https://www.zdoc.app/en/ai-forever/giga_agent) | 
[Español](https://www.zdoc.app/es/ai-forever/giga_agent) ]

**GigaAgent peut résoudre des tâches très variées à l'aide de plus de 30 outils et sous-agents intégrés.**

[![Deploy to DO](https://www.deploytodo.com/do-btn-blue.svg)](https://cloud.digitalocean.com/apps/new?repo=https://github.com/ai-forever/giga_agent/tree/main)

Par exemple, il vous permet de traiter de gros fichiers via du code (un fichier Excel de plusieurs dizaines de milliers de lignes), [d'imaginer un mème](docs/examples/memes/chat.pdf), [de décrire le modèle économique d'une startup](docs/examples/lean_canvas/lean_canvas.pdf) ou [de créer une landing page](docs/examples/changelog_landing/changelog_landing.pdf).
Pour cela, GigaAgent utilise des sous-agents, un environnement REPL pour l'exécution de code et des services tiers.

GigaAgent est développé dans le cadre du projet [GigaChain](https://github.com/ai-forever/gigachain) – une boîte à outils open source pour le développement d'applications LLM et de systèmes multi-agents.

GigaAgent sait :

- travailler avec différents modèles [disponibles dans LangChain](https://python.langchain.com/docs/integrations/chat/#all-chat-models) : GigaChat, ChatGPT, Anthropic et d'autres
- exécuter du code dans le chat à l'aide d'un environnement REPL semblable aux [notebooks Jupyter](https://jupyter.org/)
- connecter des services externes via le catalogue de connecteurs : Yandex Mail, Calendrier et Disque, VK, GitHub et d'autres serveurs MCP
- utiliser des outils pour l'analyse de données, la génération d'images, la création de présentations et de landing pages
- générer des images avec différents fournisseurs : GigaChat, FusionBrain, OpenAI
- afficher les résultats sous forme de widgets interactifs dans le chat : e-mails, calendrier, fichiers
- exécuter des tâches planifiées et répondre dans Telegram via des canaux
- fonctionner en local ou dans le cloud avec Docker
- exploiter les connaissances de vos documents grâce au RAG

## Démo

<img src="docs/images/demo.gif" width=500>

Exemples d'utilisation de GigaAgent au format PDF :

- [clustering de commentaires sur VK](docs/examples/cluster_comments/clusters_ru.pdf)
- [analyse de sentiment des commentaires VK et extraction des principales plaintes](docs/examples/sentiment_analysis/sentiment_analysis.pdf)
- [création d'un site avec journal des modifications généré à partir des dernières PR fermées](docs/examples/changelog_landing/changelog_landing.pdf)

Des exemples de fonctionnement des sous-agents ainsi que des informations détaillées à leur sujet figurent dans la section [Sous-agents](SUBAGENTS.md).
La description des outils disponibles et du processus de création de nouveaux outils se trouve dans la section [Outils dans GigaAgent](TOOLS.md)

## Démarrage rapide

1. Installez le paquet :
  ```bash
   uv add giga_agent
  ```
  Pour un environnement isolé local via Jupyter, installez l'option :
  ```bash
   pip install -U "giga-agent[jupyter]"
  ```
2. Lancez le serveur de développement :
  ```bash
   uv run giga_agent dev
  ```
3. Ouvrez dans votre navigateur :
  ```text
   http://localhost:9090
  ```

Identifiants par défaut lors de la première initialisation (lorsqu'il n'y a aucun utilisateur dans la base de données) :

- `admin@example.com`
- `giga_agent_admin`

Pour la première réponse de l'agent, ouvrez les paramètres et ajoutez une connexion à un fournisseur de modèles (onglet « Connexions »), puis un modèle de langage. Pour travailler avec les documents et la mémoire, vous aurez besoin d'Embeddings, et pour l'exécution de code, d'une Sandbox. Étape par étape : [Premier chat](https://agent.giga.chat/docs/next/quickstart/first-chat).

## Exécution via Docker

L'image standalone lance l'UI et l'API dans un seul processus sur le port `9090`, utilise SQLite et stocke les données dans `/data/.giga_agent` :

```bash
docker run --rm -it \
  -p 9090:9090 \
  -v giga-agent-data:/data/.giga_agent \
  ghcr.io/ai-forever/giga_agent:latest
```

Docker Compose démarre des services séparés (nginx, PostgreSQL, Redis, Qdrant) pour l'auto-hébergement :

```bash
cp .env.example .env   # заполните минимум GIGA_AGENT_SECRET_KEY
make build
make up                # UI на http://localhost:8123
```

Détails et variables d'environnement : [Exécution via Docker](https://agent.giga.chat/docs/next/quickstart/docker) et [référence env](docs/configuration/env.md).

## Documentation

La documentation complète est hébergée sur un site dédié — <https://agent.giga.chat/docs/> — en deux versions (paquet PyPI stable et branche `main` actuelle) et en deux langues :

- [Démarrage rapide](https://agent.giga.chat/docs/next/quickstart/local) — installation, premier chat, Docker
- [Guide utilisateur](https://agent.giga.chat/docs/next/user-guide/chat) — chat, projets, connecteurs, services Yandex, widgets, tâches planifiées, canaux
- [Fonctionnalités et prérequis](https://agent.giga.chat/docs/next/user-guide/capabilities) — ce qui fonctionne immédiatement et ce qu'il faut configurer
- [Pour les développeurs](https://agent.giga.chat/docs/next/developer/architecture) — architecture, modules, intégrations, GenUI
- [Exploitation](https://agent.giga.chat/docs/next/operations/configuration) — configuration, environnement isolé, serveur partagé, dépannage

## Stack technique

### Backend

- **Python 3.11+** — Python moderne avec async/await
- **[LangGraph 1.2](https://github.com/langchain-ai/langgraph)** — machine à états pour agents d'IA par LangChain
- **[FastAPI](https://fastapi.tiangolo.com/)** — framework Web haute performance
- **[SQLAlchemy 2.0](https://www.sqlalchemy.org/)** — ORM asynchrone compatible SQLite et PostgreSQL
- **[Alembic](https://alembic.sqlalchemy.org/)** — système de migrations avec prise en charge multi-scope
- **Redis** — mise en cache et verrous distribués (via [cashews](https://github.com/Krukov/cashews))
- **[Qdrant](https://qdrant.tech/)** — base vectorielle pour le RAG et la mémoire
- **[E2B](https://e2b.dev/)** — sandboxes cloud pour l'exécution sécurisée de code
- **Docker SDK** — gestion des conteneurs sandbox locaux
- **Jupyter Server** — extra optionnel `giga-agent[jupyter]` pour la sandbox `local_jupyter` réservée aux administrateurs avec un processus singleton par agent

### Frontend

- **[React 19](https://react.dev/)** — dernière version de React
- **[TypeScript 5.8](https://www.typescriptlang.org/)** — typage statique
- **[Vite 8](https://vitejs.dev/)** — build rapide et serveur de développement
- **[Tailwind CSS 4](https://tailwindcss.com/)** — framework CSS utility-first
- **[Radix UI](https://www.radix-ui.com/)** — composants UI headless
- **[LangGraph SDK](https://github.com/langchain-ai/langgraph/tree/main/libs/sdk-js)** — intégration avec LangGraph pour le streaming
- **[Framer Motion](https://www.framer.com/motion/)** — animations

### Infrastructure

- **Docker & Docker Compose** — conteneurisation
- **Nginx** — proxy inverse pour la production
- **PostgreSQL** — base de données de production (double base : LangGraph + app)
- **SQLite** — base de données de développement

## Pour les développeurs

Commandes CLI principales :

- Vérifier l'état des migrations :
  ```bash
  giga_agent check
  ```
- Appliquer les migrations :
  ```bash
  giga_agent migrate
  ```
- Générer des migrations :
  ```bash
  giga_agent makemigrations
  ```
- Relayer les commandes Alembic :
  ```bash
  giga_agent alembic --scope core upgrade head
  ```
- Exporter la configuration LangGraph :
  ```bash
  giga_agent export-langgraph-json
  ```

Pour en savoir plus sur l'organisation des modules, les outils et les points d'extension, consultez la [section développeurs](https://agent.giga.chat/docs/next/developer/architecture).

## Ressources complémentaires

- 📖 Documentation complète : <https://agent.giga.chat/docs/>
- Sous-agents : [SUBAGENTS.md](SUBAGENTS.md)
- Outils : [TOOLS.md](TOOLS.md)
- Référence env : [docs/configuration/env.md](docs/configuration/env.md)
- Observabilité pour l'exécution locale : [docs/configuration/observability-local.md](docs/configuration/observability-local.md)

## Contribuer

Les PR et issues sont les bienvenues. Pour les changements importants, il est préférable de décrire d'abord une proposition dans une issue avec l'effet attendu et le plan de validation.

## Licence

Le projet est distribué sous licence MIT. Voir le fichier [LICENSE](LICENSE).
