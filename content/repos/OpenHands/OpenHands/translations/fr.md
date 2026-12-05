<a name="readme-top"></a>

<div align="center">
  <img src="https://assets.openhands.dev/logo-whitebackground.png" alt="OpenHands logo" width="340">
  <h1 align="center" style="border-bottom: none">Agent Canvas</h1>
  <p align="center">
    <strong>Le centre de contrôle auto-hébergé des développeurs pour les agents de code et les automatisations.</strong>
  </p>
  <p align="center">
    Exécutez OpenHands, Claude Code, Codex, Gemini, Pi, OpenCode ou tout agent compatible ACP sur des backends locaux, distants et cloud.
  </p>
</div>
<div align="center">
  <a href="https://github.com/OpenHands/OpenHands/actions/workflows/ci.yml"><img src="https://img.shields.io/github/actions/workflow/status/OpenHands/OpenHands/ci.yml?branch=main&style=for-the-badge" alt="CI status"></a>
  <a href="https://www.npmjs.com/package/@openhands/agent-canvas"><img src="https://img.shields.io/npm/v/%40openhands%2Fagent-canvas?style=for-the-badge&logo=npm" alt="npm version"></a>
  <a href="https://docs.openhands.dev/openhands/usage/agent-canvas/backends"><img src="https://img.shields.io/badge/Documentation-000?logo=googledocs&logoColor=FFE165&style=for-the-badge" alt="Documentation"></a>
  <a href="https://go.openhands.dev/slack"><img src="https://img.shields.io/badge/Slack-Join%20the%20community-611f69?logo=slack&logoColor=white&style=for-the-badge" alt="Join us on Slack"></a>
</div>
<div align="center">
  <a href="#quickstart">Démarrage rapide</a> |
  <a href="./docs/README.md">Documentation</a> |
  <a href="./docs/SELF_HOSTING.md">Auto-hébergement</a> |
  <a href="https://docs.openhands.dev/openhands/usage/agent-canvas/acp-agents">Agents ACP</a> |
  <a href="https://docs.openhands.dev/openhands/usage/agent-canvas/prebuilt-automations">Automatisations</a> |
  <a href="https://go.openhands.dev/slack">Slack</a>
</div>
<p align="center">
  <img src="https://assets.openhands.dev/screenshot/automation-preview.png" alt="Aperçu des automatisations d'Agent Canvas" width="100%">
</p>
<hr>

OpenHands Agent Canvas transforme vos agents de code en une équipe d'ingénierie auto-hébergée et disponible en permanence. C'est un centre de contrôle développeur permettant de lancer des conversations et d'automatiser des tâches quotidiennes — comme générer des rapports publiés sur Slack ou décomposer automatiquement des issues GitHub en tâches.

Il s'exécute localement sur votre machine par défaut, mais peut se connecter à plusieurs « backends d'agents », par exemple des agents dans des conteneurs Docker, sur des VM ou au sein de votre infrastructure d'entreprise. Vous pouvez également choisir d'exécuter vos agents sur OpenHands Cloud ou sur l'infrastructure OpenHands Enterprise.

Agent Canvas exécute l'agent open source OpenHands prêt à l'emploi, mais peut utiliser des agents tiers tels que Claude Code, Codex, Gemini CLI, Pi et OpenCode.

|                                                                                                                      |                                                                                                                                          |
| -------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| [**Auto-hébergez à votre façon**](https://docs.openhands.dev/openhands/usage/agent-canvas/backend-setup/vm)          | Exécutez des agents en local, dans Docker, sur des VM ou partout où un backend Agent Server peut tourner                                 |
| [**Basculez entre différents backends**](https://docs.openhands.dev/openhands/usage/agent-canvas/backends)           | Passez d'un agent local, distant ou cloud à un autre sans perdre votre contexte                                                          |
| [**Créez des automatisations**](https://docs.openhands.dev/openhands/usage/agent-canvas/prebuilt-automations)        | Créez des automatisations et des workflows intégrés à Slack, GitHub, Linear et bien plus, planifiés ou déclenchés par webhook            |
| [**Intégrez vos outils habituels**](https://docs.openhands.dev/openhands/usage/agent-canvas/prebuilt-automations)    | Connectez vos automatisations à des services tiers comme Slack, GitHub, Notion et d'autres pour automatiser vos workflows                |
| [**Apportez votre propre modèle**](https://docs.openhands.dev/openhands/usage/settings/llm-settings#llm-profiles)    | Utilisable avec n'importe quel LLM                                                                                                       |
| [**Utilisable avec n'importe quel agent**](https://docs.openhands.dev/openhands/usage/agent-canvas/acp-agents)       | Compatible avec OpenHands, Claude Code, Codex, Gemini, Pi, OpenCode ou tout agent prenant en charge l'Agent-Client Protocol (ACP).       |

Si vous avez des questions ou des retours, ouvrez une issue GitHub ou rejoignez le [canal #proj-agent-canvas sur Slack](https://openhands.dev/joinslack).

## Démarrage rapide

Vous pouvez installer OpenHands pour exécuter des agents sur n'importe quelle machine : votre ordinateur portable, une machine dédiée comme un Mac Mini ou un serveur dans le cloud.

La façon la plus puissante d'exécuter OpenHands est sur un serveur dans le cloud. Vos agents peuvent ainsi continuer à travailler même lorsque votre ordinateur portable est fermé, et il devient plus simple de les déclencher via des services tiers tels que Slack, GitHub et Datadog. Consultez [SELF_HOSTING.md](docs/SELF_HOSTING.md) pour plus de détails, en particulier sur le durcissement de la sécurité.

Vous pouvez notamment exécuter le backend dans _plusieurs environnements différents_ et basculer de l'un à l'autre depuis le même frontend Agent Canvas. Par exemple, vous pouvez partager un Agent Server avec votre équipe pour les revues de code et mises à jour de dépendances, tout en gardant vos agents personnels sur votre ordinateur portable.

### Option 1 : Sans sandbox

> [!WARNING]
> Cette option exécute l'agent-server directement sur la machine sur laquelle vous l'installez — l'agent aura un accès complet à votre système de fichiers !

**Prérequis** : [Node.js](https://nodejs.org/) 24 ou ultérieur, `uv`

```sh
npm install -g @openhands/agent-canvas
agent-canvas
```

La commande `agent-canvas` démarre par défaut l'ensemble de la pile locale. Vous pouvez aussi la scinder si vous souhaitez lancer les composants séparément :

```sh
agent-canvas --frontend-only  # static frontend + ingress only
agent-canvas --backend-only   # agent server + automation backend + ingress only
```

Lorsque le résumé de démarrage affiche `Main UI: http://localhost:8000/`, ouvrez [http://localhost:8000](http://localhost:8000).

### Option 2 : Avec une sandbox Docker

Installez Docker Desktop sur macOS/Windows, ou Docker Engine/Docker Desktop sur Linux.
Les utilisateurs Windows peuvent suivre le [démarrage rapide PowerShell](./README.windows.md).

Les étapes ci-dessous concernent macOS et Linux. Un volume Docker nommé stocke les paramètres, les secrets et les conversations ; les projets sont montés dans `/projects`.

**1. Préparer un espace de travail**

```sh
export PROJECTS_PATH="$HOME/projects"  # directory containing your project folders
mkdir -p "$PROJECTS_PATH"
```

Sous **Linux Docker Engine**, l'uid 10001 à l'intérieur du conteneur doit pouvoir lire et écrire dans l'espace de travail et ses fichiers existants. Accordez cet accès via les droits de propriété ou des ACL adaptés à votre système. Pour un espace de travail dédié que vous acceptez de partager avec tous les utilisateurs locaux, voici une autre option :

```sh
find "$PROJECTS_PATH" -type d -exec chmod a+rwX {} +
find "$PROJECTS_PATH" -type f -exec chmod a+rw {} +
```

Ces commandes donnent accès à l'espace de travail à tous les utilisateurs de l'hôte. Gardez-le séparé de `~/.openhands` et des autres données sensibles. Docker Desktop sur macOS/Windows gère les permissions de bind-mount ; ces commandes y sont normalement inutiles.

**2. Démarrer Agent Canvas**

```sh
docker run -it --rm \
  -p 127.0.0.1:8000:8000 \
  -e AGENT_CANVAS_ALLOW_LAN_SESSION_KEY=true \
  -v openhands-state:/home/openhands/.openhands \
  -v "${PROJECTS_PATH}:/projects" \
  ghcr.io/openhands/agent-canvas:1.49.0 # x-release-please-version
```

Ouvrez [http://localhost:8000/canvas](http://localhost:8000/canvas). Réutilisez `openhands-state` pour conserver l'état après la suppression du conteneur. Un nouveau volume ne contient pas les données existantes de `~/.openhands` ; inspectez-le ou sauvegardez-le avec `docker volume inspect openhands-state`.

<details>
<summary>Dépannage des permissions Linux et état existant</summary>

Si le démarrage signale `Permission denied`, vérifiez l'accès au chemin indiqué dans l'erreur. Sur les hôtes SELinux, vérifiez si le montage bind nécessite un label `:z` ou `:Z`. Si vous montez un état `~/.openhands` existant au lieu du volume nommé, l'uid 10001 a besoin d'accéder à ses répertoires, aux fichiers de clés existants et à la base de données d'automatisation. Accordez l'accès via la propriété ou des ACL tout en gardant les clés privées. Rendre les répertoires d'état accessibles en écriture à tous les utilisateurs permettrait à un autre utilisateur local de remplacer la clé de session ; n'y appliquez pas de permissions d'écriture globales récursives.

Conservez l'utilisateur par défaut du conteneur. Le remplacer peut rendre le répertoire de configuration du navigateur inaccessible. Si vous le remplacez, configurez un `XDG_CONFIG_HOME` accessible en écriture et vérifiez que les montages d'état et d'espace de travail sont accessibles.

</details>

> [!NOTE]
> L'entrypoint arrête le conteneur avec le code de sortie 1 lorsque l'Agent Server cesse de répondre à sa vérification `/alive` pendant environ 30 secondes, afin qu'un crash ou un blocage échoue visiblement au lieu de laisser un conteneur renvoyer 502 à chaque requête.
> Une reprise automatique nécessite une politique de redémarrage : utilisez `--restart unless-stopped` au lieu de `--rm`, ou `restart: unless-stopped` dans Docker Compose.

L'agent pourra accéder à tout projet situé sous `PROJECTS_PATH`.

Lorsque les journaux du conteneur affichent `All services started`, OpenHands est prêt. Ouvrez [http://localhost:8000/canvas](http://localhost:8000/canvas).

### Option 3 : Avec plusieurs sandboxes Docker

Exécutez chaque nouvelle conversation dans son propre conteneur Docker, avec son propre Agent Server et ses propres outils. C'est utile pour exécuter plusieurs agents simultanément. Canvas et l'Agent Server externe tournent sur votre hôte et acheminent les requêtes de conversation vers les conteneurs.

**Prérequis** : Node.js 24 ou ultérieur, `uv` et Docker Desktop (macOS) ou Docker Engine/Desktop (Linux) en cours d'exécution. L'utilisateur qui démarre Canvas doit pouvoir exécuter les commandes `docker`.

**macOS / Linux :**

```sh
npm install -g @openhands/agent-canvas
OH_CONVERSATION_RUNTIME=docker agent-canvas
```

Ouvrez [http://localhost:8000](http://localhost:8000) et démarrez une nouvelle conversation. Les conversations locales existantes ne sont pas converties. Chaque conteneur monte l'espace de travail et l'état persistant de sa conversation, de sorte que les fichiers et l'historique survivent au remplacement du conteneur. Les conversations partageant le même espace de travail hôte partagent toujours ces fichiers ; choisissez des répertoires ou des worktrees distincts pour éviter les conflits d'édition.

Ce paramètre isole l'exécution des conversations ; il ne déplace pas l'ensemble de Canvas ni le service d'automatisation dans une sandbox. Pour Windows, consultez [README.windows.md](./README.windows.md#option-3-with-multiple-docker-sandboxes-wsl-2).

### Option 4 : Depuis les sources

> [!WARNING]
> Cette option exécute l'agent-server directement sur la machine sur laquelle vous l'installez — l'agent aura un accès complet à votre système de fichiers !

**Prérequis** : [Node.js](https://nodejs.org/) 24 ou ultérieur, npm 11.12.1 (version épinglée du dépôt), `uv` (pour exécuter l'agent server via `uvx`)

Vérifiez `npm --version` avant de résoudre les dépendances. Le filtre d'ancienneté de sept jours (`npm install --min-release-age=7`) nécessite npm >=11.10 ; les versions antérieures ne l'appliquent pas. Utilisez `npm ci` pour rejouer le fichier de verrouillage commité. Cette exigence npm concerne la résolution des dépendances des contributeurs, pas l'installation du paquet Canvas publié.

```sh
git clone https://github.com/OpenHands/OpenHands.git
cd OpenHands
npm ci
npm run dev
```

Lorsque le résumé de démarrage affiche `Main UI: http://localhost:8000/`, ouvrez [http://localhost:8000](http://localhost:8000).

---

### Étapes suivantes

1. Suivez le [guide de première configuration](https://docs.openhands.dev/openhands/usage/agent-canvas/first-time-setup) pour choisir un agent, vérifier votre backend, configurer un LLM et commencer à travailler.
2. En option, [configurez d'autres profils LLM](https://docs.openhands.dev/openhands/usage/settings/llm-settings#llm-profiles) ou [ajoutez un autre backend](https://docs.openhands.dev/openhands/usage/agent-canvas/backends), comme un Agent Server distant ou OpenHands Cloud.

Les écouteurs locaux (`npx` / `npm run dev`) se lient **uniquement sur loopback** (`127.0.0.1`) afin que la clé de session injectée automatiquement ne soit pas accessible depuis d'autres machines du réseau. Pour écouter sur toutes les interfaces, passez `--host 0.0.0.0` (ou définissez `OH_BIND_HOST`) ; la clé de session n'est alors **pas** injectée et l'interface utilise le même écran de saisie de clé API que `--public`. Un écouteur loopback ne répond qu'aux noms `Host` et `Origin` de loopback (protection contre le DNS rebinding) ; pour y accéder via ngrok ou un proxy inverse transmettant son nom d'hôte public, listez ce nom dans `OH_ALLOWED_HOSTS` (séparés par des virgules, ex. `OH_ALLOWED_HOSTS=abc.ngrok.app`).

Docker écoute sur toutes les interfaces du conteneur pour permettre la publication de ports, mais n'injecte pas sa clé de session dans le HTML par défaut. Le démarrage rapide ci-dessus active explicitement l'injection tout en publiant le port hôte uniquement sur `127.0.0.1`. Si vous publiez Docker sur un réseau local ou une interface publique, omettez `AGENT_CANVAS_ALLOW_LAN_SESSION_KEY` et saisissez la clé API dans l'interface. Définissez `LOCAL_BACKEND_API_KEY` avec une valeur robuste, ou récupérez la valeur générée avec `docker exec <container> sh -c 'cat "$STATE_DIR/api-key.txt"'`. Pour les installations exposées sur Internet, suivez [l'auto-hébergement](./docs/SELF_HOSTING.md).

# Architecture

Agent Canvas s'appuie sur [OpenHands Agent Server](https://github.com/OpenHands/software-agent-sdk/tree/main/openhands-agent-server/openhands/agent_server), une API REST permettant d'exécuter plusieurs agents sur une même machine. Chaque Agent Server tourne sur un hôte/port ; Agent Canvas peut se connecter à plusieurs Agent Servers et basculer facilement entre eux.

Vous pouvez exécuter un Agent Server n'importe où :

- Directement sur votre ordinateur portable (prudence !)
- Sur une machine dédiée comme un Mac Mini
- Sur une machine virtuelle dans le cloud
- Dans OpenHands Cloud (notre offre commerciale)

L'Agent Server est souvent associé à un [Automation Server](https://github.com/OpenHands/automation), qui vous permet de configurer des agents s'exécutant selon un calendrier ou en réponse à des événements.

<img width="1456" height="1258" alt="image" src="https://github.com/user-attachments/assets/cb6de6f5-ac30-4d04-a76a-b5c259f0c163" />

### Limites entre dépôts

Agent Canvas fait partie d'un système OpenHands multi-dépôts. Les modifications doivent être apportées dans le dépôt responsable du comportement concerné :

| Dépôt                                                                             | Responsabilité                                                                                            |
| --------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------- |
| [`OpenHands/OpenHands`](https://github.com/OpenHands/OpenHands)                   | Frontend Agent Canvas, centre de contrôle utilisateur, sélection de backend et orchestration de pile locale. |
| [`OpenHands/software-agent-sdk`](https://github.com/OpenHands/software-agent-sdk) | SDK Python, Agent Server, agents, outils, conversations, espaces de travail, événements et API serveur canonique. |
| [`OpenHands/typescript-client`](https://github.com/OpenHands/typescript-client)   | Client TypeScript compatible navigateur pour l'API Agent Server.                                          |
| [`OpenHands/automation`](https://github.com/OpenHands/automation)                 | Définitions d'automatisations, planification, webhooks, historique d'exécution et répartition.            |

L'API Agent Server est implémentée par le SDK et consommée via le client TypeScript par Agent Canvas. Le service d'automatisation décide quand le travail s'exécute et envoie les conversations à l'Agent Server/SDK, qui décide ce qui s'exécute. Consultez [`AGENTS.md`](./AGENTS.md) pour les limites spécifiques aux contributeurs et le guide obligatoire de revue de code personnalisée.

## Documentation complémentaire

- [Index de la documentation](./docs/README.md)
- [Vue d'ensemble de l'architecture](./docs/architecture.md)
- [Guide de développement](./docs/DEVELOPMENT.md), y compris [l'intégration des composants Canvas dans une application hôte](./docs/DEVELOPMENT.md#css-isolation-and-host-app-customization) (chargez `@openhands/agent-canvas/styles.css` une fois à côté des imports de composants)
- [Guide d'auto-hébergement](./docs/SELF_HOSTING.md)
