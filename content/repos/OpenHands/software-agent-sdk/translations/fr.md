<a name="readme-top"></a>

<div align="center">
  <img src="https://raw.githubusercontent.com/OpenHands/docs/main/openhands/static/img/logo.png" alt="Logo" width="200">
  <h1 align="center">OpenHands Software Agent SDK </h1>
</div>


<div align="center">
  <a href="https://github.com/OpenHands/software-agent-sdk/blob/main/LICENSE"><img src="https://img.shields.io/github/license/OpenHands/software-agent-sdk?style=for-the-badge&color=blue" alt="MIT License"></a>
  <a href="https://openhands.dev/joinslack"><img src="https://img.shields.io/badge/Slack-Join%20Us-red?logo=slack&logoColor=white&style=for-the-badge" alt="Join our Slack community"></a>
  <br>
  <a href="https://docs.openhands.dev/sdk"><img src="https://img.shields.io/badge/Documentation-000?logo=googledocs&logoColor=FFE165&style=for-the-badge" alt="Check out the documentation"></a>
  <a href="https://arxiv.org/abs/2511.03690"><img src="https://img.shields.io/badge/Paper-000?logoColor=FFE165&logo=arxiv&style=for-the-badge" alt="Tech Report"></a>
  <a href="https://docs.google.com/spreadsheets/d/1wOUdFCMyY6Nt0AIqF705KN4JKOWgeI4wUGUP60krXXs/edit?gid=811504672#gid=811504672"><img src="https://img.shields.io/badge/SWEBench-77.6-000?logoColor=FFE165&style=for-the-badge" alt="Benchmark Score"></a>
  <br>
  <!-- Keep these links. Translations will automatically update with the README. -->
  <a href="https://www.readme-i18n.com/OpenHands/software-agent-sdk?lang=de">Deutsch</a> |
  <a href="https://www.readme-i18n.com/OpenHands/software-agent-sdk?lang=es">Español</a> |
  <a href="https://www.readme-i18n.com/OpenHands/software-agent-sdk?lang=fr">français</a> |
  <a href="https://www.readme-i18n.com/OpenHands/software-agent-sdk?lang=ja">日本語</a> |
  <a href="https://www.readme-i18n.com/OpenHands/software-agent-sdk?lang=ko">한국어</a> |
  <a href="https://www.readme-i18n.com/OpenHands/software-agent-sdk?lang=pt">Português</a> |
  <a href="https://www.readme-i18n.com/OpenHands/software-agent-sdk?lang=ru">Русский</a> |
  <a href="https://www.readme-i18n.com/OpenHands/software-agent-sdk?lang=zh">中文</a>

  <hr>
</div>

Le OpenHands Software Agent SDK fournit des API Python, TypeScript et REST pour **créer des agents qui travaillent avec du code**.

Vous pouvez utiliser le OpenHands Software Agent SDK pour :
* Des tâches ponctuelles, comme rédiger un README pour votre dépôt
* Des tâches de maintenance courantes, comme mettre à jour des dépendances
* Des tâches majeures impliquant plusieurs agents, comme des refactorisations et des réécritures

Point important, les agents peuvent soit utiliser la machine locale comme espace de travail, soit s'exécuter dans des espaces de travail éphémères (par ex. dans Docker ou Kubernetes) à l'aide de l'Agent Server.

Vous pouvez même utiliser le SDK pour concevoir de nouvelles expériences développeur : c'est le moteur derrière [OpenHands CLI](https://github.com/OpenHands/OpenHands-CLI) et [OpenHands Cloud](https://github.com/OpenHands/OpenHands).

Commencez avec quelques [exemples](https://docs.openhands.dev/sdk/guides/hello-world) ou [consultez la documentation](https://docs.openhands.dev/sdk) pour en savoir plus.

## Démarrage rapide

Voici à quoi ressemble le développement avec le SDK :

```python
import os

from openhands.sdk import LLM, Agent, Conversation, Tool
from openhands.tools.file_editor import FileEditorTool
from openhands.tools.task_tracker import TaskTrackerTool
from openhands.tools.terminal import TerminalTool


llm = LLM(
    model="gpt-5.5",
    api_key=os.getenv("LLM_API_KEY"),
)

agent = Agent(
    llm=llm,
    tools=[
        Tool(name=TerminalTool.name),
        Tool(name=FileEditorTool.name),
        Tool(name=TaskTrackerTool.name),
    ],
)

cwd = os.getcwd()
conversation = Conversation(agent=agent, workspace=cwd)

conversation.send_message("Write 3 facts about the current project into FACTS.txt.")
conversation.run()
print("All done!")
```

Pour les instructions d'installation et la configuration détaillée, consultez le [Guide de démarrage](https://docs.openhands.dev/sdk/getting-started).
Pour le développement local depuis ce dépôt, exécutez `make build` afin d'installer les dépendances de l'espace de travail et les hooks pre-commit.

## Périmètre du dépôt

Ce dépôt héberge le SDK Python canonique et l'implémentation de l'Agent Server, ainsi que le [client TypeScript](clients/typescript/) compatible navigateur. Il gère les agents, les outils, les conversations, les espaces de travail, les événements, l'API REST/WebSocket et l'accès client typé à cette API. [`OpenHands/OpenHands`](https://github.com/OpenHands/OpenHands) consomme le client TypeScript en tant qu'Agent Canvas, tandis que [`OpenHands/automation`](https://github.com/OpenHands/automation) gère la planification, les webhooks, l'historique d'exécution et la distribution. Le SDK/Agent Server exécute les conversations distribuées par automation.

Le flux normal est SDK/Agent Server → contrat OpenAPI → `clients/typescript` → Agent Canvas. Le comportement backend et les points de terminaison appartiennent aux paquets du SDK Python ou de l'Agent Server ; l'accès client compatible navigateur appartient à `clients/typescript`, l'interface utilisateur à Agent Canvas, et la gestion du cycle de vie d'automatisation à `automation`.

## Documentation

Pour une documentation détaillée, des tutoriels et la référence API, visitez :

**[https://docs.openhands.dev/sdk](https://docs.openhands.dev/sdk)**

La documentation inclut :
- [Guide de démarrage](https://docs.openhands.dev/sdk/getting-started) - Installation et configuration
- [Architecture et concepts clés](https://docs.openhands.dev/sdk/arch/overview) - Agents, outils, espaces de travail, etc.
- [Guides](https://docs.openhands.dev/sdk/guides/hello-world) - Hello World, outils personnalisés, MCP, compétences, etc.
- [Référence API de l'Agent Server](https://docs.openhands.dev/sdk/guides/agent-server/api-reference/server-details/alive) - Référence API REST pour le serveur d'agents distant

## Exemples

Le répertoire `examples/` contient des exemples d'utilisation complets :

- **SDK autonome** (`examples/01_standalone_sdk/`) - Utilisation de base des agents, outils personnalisés et workflows principaux
- **Agent Server distant** (`examples/02_remote_agent_server/`) - Architecture client-serveur et connexions WebSocket
- **Workflows GitHub** (`examples/03_github_workflows/`) - Intégration CI/CD et workflows automatisés
- **Compétences et plugins** (`examples/05_skills_and_plugins/`) - Exemples d'AgentSkills, de plugins et de marketplace

## Compétences pour les outils de paquets modernes

Si vous activez les compétences publiques avec `AgentContext(load_public_skills=True)`, le marketplace par défaut `OpenHands/extensions` inclut par exemple des compétences pour `uv` et `deno`.
Les agents peuvent automatiquement récupérer les guides de gestion de paquets à jour pour les dépôts utilisant des marqueurs comme `uv.lock`, `deno.json`, `deno.jsonc` ou `deno.lock`.

Consultez `examples/01_standalone_sdk/03_activate_skill.py` pour un exemple minimal activant le chargement des compétences publiques.

## Contribuer

Pour la configuration de développement, les tests et les consignes de contribution, consultez [DEVELOPMENT.md](DEVELOPMENT.md).

## Communauté

- [Rejoindre Slack](https://openhands.dev/joinslack) - Échanger avec la communauté OpenHands
- [Dépôt GitHub](https://github.com/OpenHands/software-agent-sdk) - Code source et tickets
- [Documentation](https://docs.openhands.dev/sdk) - Documentation complète

## Citer

```
@misc{wang2025openhandssoftwareagentsdk,
      title={The OpenHands Software Agent SDK: A Composable and Extensible Foundation for Production Agents}, 
      author={Xingyao Wang and Simon Rosenberg and Juan Michelini and Calvin Smith and Hoang Tran and Engel Nyst and Rohit Malhotra and Xuhui Zhou and Valerie Chen and Robert Brennan and Graham Neubig},
      year={2025},
      eprint={2511.03690},
      archivePrefix={arXiv},
      primaryClass={cs.SE},
      url={https://arxiv.org/abs/2511.03690}, 
}
```
<hr>

### Merci à nos contributeurs

[![Contributors](https://assets.openhands.dev/readme/openhands-software-agent-sdk-contributors.svg)](https://github.com/OpenHands/software-agent-sdk/graphs/contributors)

<hr>

### Approuvé par les ingénieurs de

<div align="center">
<br/><br/>
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://assets.openhands.dev/logos/external/white/tiktok.svg">
  <img src="https://assets.openhands.dev/logos/external/black/tiktok.svg" alt="TikTok" height="17" hspace="5">
</picture>
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://assets.openhands.dev/logos/external/white/vmware.svg">
  <img src="https://assets.openhands.dev/logos/external/black/vmware.svg" alt="VMware" height="17" hspace="5">
</picture>
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://assets.openhands.dev/logos/external/white/roche.svg">
  <img src="https://assets.openhands.dev/logos/external/black/roche.svg" alt="Roche" height="17" hspace="5">
</picture>
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://assets.openhands.dev/logos/external/white/amazon.svg">
  <img src="https://assets.openhands.dev/logos/external/black/amazon.svg" alt="Amazon" height="17" hspace="5">
</picture>
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://assets.openhands.dev/logos/external/white/c3-ai.svg">
  <img src="https://assets.openhands.dev/logos/external/black/c3-ai.svg" alt="C3 AI" height="17" hspace="5">
</picture>
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://assets.openhands.dev/logos/external/white/netflix.svg">
  <img src="https://assets.openhands.dev/logos/external/black/netflix.svg" alt="Netflix" height="17" hspace="5">
</picture>
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://assets.openhands.dev/logos/external/white/mastercard.svg">
  <img src="https://assets.openhands.dev/logos/external/black/mastercard.svg" alt="Mastercard" height="17" hspace="5">
</picture>
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://assets.openhands.dev/logos/external/white/red-hat.svg">
  <img src="https://assets.openhands.dev/logos/external/black/red-hat.svg" alt="Red Hat" height="17" hspace="5">
</picture>
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://assets.openhands.dev/logos/external/white/mongodb.svg">
  <img src="https://assets.openhands.dev/logos/external/black/mongodb.svg" alt="MongoDB" height="17" hspace="5">
</picture>
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://assets.openhands.dev/logos/external/white/apple.svg">
  <img src="https://assets.openhands.dev/logos/external/black/apple.svg" alt="Apple" height="17" hspace="5">
</picture>
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://assets.openhands.dev/logos/external/white/nvidia.svg">
  <img src="https://assets.openhands.dev/logos/external/black/nvidia.svg" alt="NVIDIA" height="17" hspace="5">
</picture>
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://assets.openhands.dev/logos/external/white/google.svg">
  <img src="https://assets.openhands.dev/logos/external/black/google.svg" alt="Google" height="17" hspace="5">
</picture>
</div>
