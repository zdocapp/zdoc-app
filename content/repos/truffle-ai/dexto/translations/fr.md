Dexto 2.0 CLI : gérez vos agents cloud Dexto, vos discussions, vos sandboxes et vos Sites, et exécutez des agents d'IA dans votre terminal.

Fonctionne avec Node.js 20 ou ultérieur ; la version 22 est recommandée. Utilisez npm. Installation en une fois :

```sh
npm install -g dexto
```

Si npm échoue avec EACCES, n'utilisez pas sudo ; utilisez le [script d'installation](https://www.dexto.ai/docs/cli/#install-script)
(installe dans `~/.dexto`, sans droits administrateur).

`dexto login --device` affiche un lien et un code sur stderr, puis attend l'approbation. Exécutez-le de manière à pouvoir
lire sa sortie pendant qu'il attend, et transmettez les deux à la personne concernée.
N'approuvez pas la connexion à sa place. Vérifiez le premier résultat du compte :

```sh
dexto whoami --json
```

Le succès renvoie le code de sortie 0 avec l'identité de votre compte. Les commandes de compte non connectées se terminent avec le code 3 et
`needs_sign_in` ; sur une machine headless, exécutez `dexto login --device` et réessayez. L'installation et
`dexto --version` ne nécessitent aucune connexion. Les requêtes de compte et d'espace de travail en nécessitent une ; les exécutions de modèles nécessitent également un
modèle configuré ou des crédits. Cette vérification ne lance aucune exécution de modèle.

Ordre d'authentification : chaque commande utilise d'abord `--api-key`, puis `DEXTO_API_KEY`, puis la connexion `dexto login` enregistrée dans le profil
ou une clé API enregistrée, de sorte qu'une clé définie pour une exécution (y compris dans un fichier `.env`)
prime sur une connexion et est facturée à sa propre organisation. Supprimez `DEXTO_API_KEY` pour utiliser la connexion ;
`dexto whoami` indique celle qui est utilisée.

Les nouveaux utilisateurs qui s'inscrivent avec Google ou GitHub reçoivent un crédit d'utilisation unique de 5 $ par adresse e-mail vérifiée.

<a href="https://dexto.ai">
  <div align="center">
    <picture>
      <source media="(prefers-color-scheme: light)" srcset=".github/assets/dexto_logo_light.svg">
      <source media="(prefers-color-scheme: dark)" srcset=".github/assets/dexto_logo_dark.svg">
      <img alt="Dexto" src=".github/assets/dexto_logo_dark.svg" width="55%" style="max-width: 1000px; padding: 48px 8px;">
    </picture>
  </div>
</a>

<p align="center">
  <img src="https://img.shields.io/badge/Status-Beta-yellow">
  <img src="https://img.shields.io/badge/License-Elastic%202.0-blue.svg">
  <a href="https://discord.gg/GFzWFAAZcm"><img src="https://img.shields.io/badge/Discord-Join%20Chat-7289da?logo=discord&logoColor=white"></a>
  <a href="https://deepwiki.com/truffle-ai/dexto"><img src="https://deepwiki.com/badge.svg"></a>
</p>

<!-- Keep these links. Translations will automatically update with the README. -->
<p align="center">
<a href="https://zdoc.app/de/truffle-ai/dexto">Deutsch</a> |
<a href="https://zdoc.app/en/truffle-ai/dexto">English</a> |
<a href="https://zdoc.app/es/truffle-ai/dexto">Español</a> |
<a href="https://zdoc.app/fr/truffle-ai/dexto">français</a> |
<a href="https://zdoc.app/ja/truffle-ai/dexto">日本語</a> |
<a href="https://zdoc.app/ko/truffle-ai/dexto">한국어</a> |
<a href="https://zdoc.app/pt/truffle-ai/dexto">Português</a> |
<a href="https://zdoc.app/ru/truffle-ai/dexto">Русский</a> |
<a href="https://zdoc.app/zh/truffle-ai/dexto">中文</a>
</p>

<p align="center"><b>Un environnement d'exécution ouvert pour les applications d'IA — livré avec un puissant agent de programmation.</b></p>

<div align="center">
  <img src=".github/assets/dexto_title.gif" alt="Dexto Demo" width="600" />
</div>

---

## Qu'est-ce que Dexto ?

Dexto est un **agent harness** — la couche d'orchestration qui transforme les LLM en agents fiables et avec état, capables d'agir, de retenir le contexte et de se remettre des erreurs.

Voyez-le comme un système d'exploitation pour les agents d'IA :

| Composant | Analogie | Rôle |
|-----------|---------|------|
| **LLM** | CPU | Puissance de traitement brute |
| **Fenêtre de contexte** | RAM | Mémoire de travail |
| **Dexto** | Système d'exploitation | Orchestration, état, outils, reprise |
| **Votre agent** | Application | Logique métier spécifique et clients |

### Pourquoi Dexto ?

- **Piloté par la configuration** : Définissez vos agents en YAML. Changez de modèle et d'outils sans toucher au code.
- **Prêt à l'emploi** : Gestion des sessions, orchestration des outils, mémoire, prise en charge multimodale et observabilité — dès le départ.
- **Exécution partout** : En local, dans le cloud ou en hybride. CLI, Discord, Telegram ou intégré dans votre application.

### Ce que vous pouvez construire

- **Agents de programmation** – Créer, déboguer et refactoriser du code de manière autonome
- **Agents autonomes** – Planifier, exécuter et s'adapter aux objectifs utilisateur
- **Compagnons numériques** – Des assistants qui retiennent le contexte et anticipent les besoins
- **Clients et serveurs MCP** – Connecter outils, fichiers et API via Model Context Protocol
- **Systèmes multi-agents** – Des agents qui collaborent, délèguent et résolvent ensemble des tâches complexes

---

## Agent de programmation

Dexto est livré avec un **agent de programmation prêt pour la production** utilisable immédiatement via la CLI.

```bash
# Launch the coding agent (default)
dexto

# Or explicitly
dexto --agent coding-agent
```

**Ce qu'il sait faire :**
- Créer de nouvelles applications de zéro
- Lire, écrire et refactoriser du code dans toute votre base de code
- Exécuter des commandes shell et lancer des tests
- Lancer des sous-agents spécialisés pour l'exploration et la planification
- Conserver le contexte d'une session à l'autre grâce à une mémoire persistante
- Fonctionner avec n'importe lequel des 50+ LLM (changer de modèle en pleine conversation)

**Interfaces prêtes à l'emploi :**
- **CLI** – Native dans le terminal avec `/commands`, sortie en streaming et gestion des sessions

L'agent de programmation n'est qu'un exemple de ce que vous pouvez créer. Concevez vos propres agents en définissant une configuration YAML : même architecture, votre domaine.

---

## Démarrage rapide

### Installer

```bash
npm install -g dexto

# Alternative: native installer (no sudo)
# macOS / Linux / WSL
curl -fsSL https://dexto.ai/install | sh

# Windows PowerShell
irm https://dexto.ai/install.ps1 | iex

# Or build from source
git clone https://github.com/truffle-ai/dexto.git
cd dexto && pnpm install && pnpm install-cli
```

Les instructions de mise à niveau, de désinstallation et de dépannage de migration se trouvent dans la documentation :
- Guide d'installation : https://cli.dexto.ai/docs/getting-started/installation
- Référence des commandes CLI : https://cli.dexto.ai/docs/guides/cli/overview

### Exécuter

```bash
# Start Dexto (first run: `dexto login`, or set a provider key such as ANTHROPIC_API_KEY)
dexto
```

**Plus d'options :**

```bash
dexto -p "create a landing page for a coffee shop" # One-shot task
dexto --auto-approve "refactor this codebase"      # Skip confirmations
dexto -m claude-sonnet-4-5-20250929                # Switch models
dexto --help                                       # Explore all options
```

**Dans la CLI interactive**, tapez `/` pour explorer les commandes : changer de modèle, gérer les sessions, configurer les outils, et plus encore.

### Gérer les paramètres

Changez de modèle avec `/model` dans la CLI interactive, ou passez `-m <model>`.

Les journaux sont stockés dans `~/.dexto/logs/`. Utilisez `DEXTO_LOG_LEVEL=debug` pour une sortie détaillée.

---

## Fonctionnalités principales

### 50+ LLM, changement instantané

Changez de modèle en cours de conversation : sans modification de code, sans redémarrage.

| Fournisseur | Modèles |
|----------|--------|
| **OpenAI** | gpt-5.2, gpt-5.2-pro, gpt-5.2-codex, o4-mini |
| **Anthropic** | Claude Sonnet, Opus, Haiku (avec réflexion étendue) |
| **Google** | Gemini 3 Pro, 2.5 Pro/Flash |
| **Groq** | Llama 4, Qwen, DeepSeek |
| **xAI** | Grok 4, Grok 3 |
| **Local** | Ollama, GGUF via node-llama-cpp (Llama, Qwen, Mistral, etc.) |
| **+ Passerelles** | OpenRouter, AWS Bedrock, Vertex AI, LiteLLM |

**Exécution locale pour la confidentialité** : Les modèles locaux gardent les données sur votre machine avec détection automatique du GPU (Metal, CUDA, Vulkan).

### Intégration MCP (30+ outils)

Connectez-vous aux serveurs Model Context Protocol : Puppeteer, Linear, ElevenLabs, Firecrawl, Sora, et bien d'autres.

```yaml
# agents/my-agent.yml
mcpServers:
  filesystem:
    type: stdio
    command: npx
    args: ['-y', '@modelcontextprotocol/server-filesystem', '.']
  browser:
    type: stdio
    command: npx
    args: ['-y', '@anthropics/mcp-server-puppeteer']
```

Parcourez et ajoutez des serveurs via les commandes `/mcp` dans la CLI.

### Contrôles Human-in-the-Loop

Contrôle précis sur ce que votre agent peut faire :

```yaml
permissions:
  mode: asks-you         # Asks you: approve file edits, shell commands and other changes
  # mode: full-access    # Full access: run tools without asking
  toolPolicies:
    alwaysAllow:
      - mcp--filesystem--read_file
      - mcp--filesystem--list_directory
```

Les agents mémorisent les outils que vous avez approuvés pour chaque session.

### Sessions persistantes et mémoire

Les conversations persistent entre les redémarrages. Créez des mémoires qui orientent le comportement de l'agent.

```bash
# Continue last conversation
dexto -c

# Resume specific session
dexto -r session-abc123

# Read a chat's messages
dexto chat history session-abc123 --local
```

### Systèmes multi-agents

Les agents peuvent lancer des sous-agents spécialisés pour gérer des sous-tâches complexes. L'agent de programmation l'utilise pour déléguer l'exploration :

```yaml
# In your agent config
tools:
  - type: agent-spawner
    allowedAgents: ["explore-agent"]
    maxConcurrentAgents: 5
    defaultTimeout: 300000  # 5 minutes
```

**Sous-agents intégrés :**
- **explore-agent** – Exploration rapide et en lecture seule de la base de code

Tout agent du [Registre d'agents](#agent-registry) peut être lancé en tant que sous-agent, y compris les agents personnalisés que vous créez et enregistrez.

Les sous-agents s'exécutent de manière éphémère, se nettoient automatiquement une fois terminés et transmettent les demandes d'approbation d'outils au parent : les utilisateurs bénéficient ainsi d'un flux d'approbation unifié.

---

## Modes d'exécution

| Mode | Commande | Cas d'usage |
|------|---------|----------|
| **CLI** | `dexto` | Discussion interactive dans le terminal |
| **Headless** | `dexto run "task"` | Une tâche ; sortie JSON lorsqu'elle est redirigée |

Intégrations de plateforme : [Discord](examples/discord-bot/), [Telegram](examples/telegram-bot/)

---

## Dexto Agents SDK

Construisez des agents d'IA par programme. Tout ce que fait la CLI, votre code peut le faire aussi.

```bash
npm install @dexto/core
```

```typescript
import { DextoAgent } from '@dexto/core';

const agent = new DextoAgent({
  llm: { provider: 'openai', model: 'gpt-5.2', apiKey: process.env.OPENAI_API_KEY }
});
await agent.start();

const session = await agent.createSession();
const response = await agent.generate('What is TypeScript?', session.id);
console.log(response.content);

// Streaming
for await (const event of await agent.stream('Write a story', session.id)) {
  if (event.name === 'llm:chunk') process.stdout.write(event.content);
}

// Multimodal
await agent.generate([
  { type: 'text', text: 'Describe this image' },
  { type: 'image', image: base64Data, mimeType: 'image/png' }
], session.id);

// Switch models mid-conversation
await agent.switchLLM({ model: 'claude-sonnet-4-5-20250929' });
```

**Démarrer un serveur par programme :**

Démarrez un serveur Dexto par programme pour exposer des API REST et de streaming SSE afin d'interagir avec votre backend d'agent et de le gérer.

```typescript
import { DextoAgent } from '@dexto/core';
import { loadAgentConfig, startHonoApiServer } from 'dexto';

const config = await loadAgentConfig('./agents/my-agent.yml');
const agent = new DextoAgent(config);
const { server } = await startHonoApiServer(agent, 3001);
// POST /api/message, GET /api/sessions, etc.
```

Cela démarre un serveur HTTP doté d'API REST et SSE complètes, permettant l'intégration avec des interfaces Web, des webhooks et d'autres services. Consultez la [Documentation de l'API REST](https://cli.dexto.ai/api/rest/) pour connaître les points de terminaison disponibles.

<details>
<summary><strong>Utilisation avancée du SDK</strong></summary>

### Gestion des sessions

Créez et gérez plusieurs sessions de conversation avec stockage persistant.

```typescript
const agent = new DextoAgent(config);
await agent.start();

// Create and manage sessions
const session = await agent.createSession('user-123');
await agent.generate('Hello, how can you help me?', session.id);

// List and manage sessions
const sessions = await agent.listSessions();
const history = await agent.getSessionHistory('user-123');
await agent.deleteSession('user-123');

// Search across conversations
const results = await agent.searchMessages('bug fix', { limit: 10 });
```

### Gestion des LLM

Basculez dynamiquement entre les modèles et les fournisseurs.

```typescript
// Get current configuration
const currentLLM = agent.getCurrentLLMConfig();

// Switch models (provider inferred automatically)
await agent.switchLLM({ model: 'gpt-5.2' });
await agent.switchLLM({ model: 'claude-sonnet-4-5-20250929' });

// Switch model for a specific session
await agent.switchLLM({ model: 'gpt-5.2' }, 'session-123');

// Get supported providers and models
const providers = agent.getSupportedProviders();
const models = agent.getSupportedModels();
```

### Gestionnaire MCP

Pour une gestion avancée des serveurs MCP, utilisez directement MCPManager.

```typescript
import { MCPManager } from '@dexto/core';

const manager = new MCPManager();

// Connect to MCP servers
await manager.connectServer('filesystem', {
  type: 'stdio',
  command: 'npx',
  args: ['-y', '@modelcontextprotocol/server-filesystem', '.']
});

// Access tools, prompts, and resources
const tools = await manager.getAllTools();
const prompts = await manager.getAllPrompts();
const resources = await manager.getAllResources();

// Execute tools
const result = await manager.executeTool('readFile', { path: './README.md' });

await manager.disconnectAll();
```

### Stockage et persistance

Configurez des backends de stockage pour la production.

```yaml
# agents/production-agent.yml
storage:
  cache:
    type: redis
    url: $REDIS_URL
  database:
    type: postgres
    connectionString: $POSTGRES_CONNECTION_STRING

sessions:
  maxSessions: 1000
  sessionTTL: 86400000  # 24 hours
```

**Backends pris en charge :**
- **Cache** : Redis, en mémoire
- **Base de données** : PostgreSQL, SQLite, en mémoire

Consultez le [guide de configuration du stockage](https://cli.dexto.ai/docs/guides/configuring-dexto/storage) pour plus de détails.

</details>

---

## Registre d'agents

Agents préconstruits pour les cas d'usage courants :

```bash
dexto --agent coding-agent
dexto --agent ./my-agent.yml
```

**Disponibles :** Programmation, Podcast, Éditeur d'images, Vidéo (Sora), Base de données, GitHub, Triage (multi-agents), et plus encore.

Voir le [Registre d'agents](https://cli.dexto.ai/docs/guides/agent-registry) complet.

---

## Configuration d'agent

Dexto traite chaque configuration comme un agent unique, vous permettant de définir et d'enregistrer des combinaisons de LLM, serveurs, options de stockage, etc. selon vos besoins pour une portabilité aisée. Définissez vos agents en YAML versionné. Modifiez le fichier, rechargez et discutez : l'état, la mémoire et les outils se mettent à jour automatiquement.

```yaml
# agents/production-agent.yml
llm:
  provider: anthropic
  model: claude-sonnet-4-5-20250929
  apiKey: $ANTHROPIC_API_KEY

mcpServers:
  filesystem:
    type: stdio
    command: npx
    args: ['-y', '@modelcontextprotocol/server-filesystem', '.']

systemPrompt: |
  You are a helpful assistant with filesystem access.

storage:
  cache:
    type: redis
    url: $REDIS_URL
  database:
    type: postgres
    connectionString: $POSTGRES_CONNECTION_STRING

permissions:
  mode: asks-you
```

### Fournisseurs de LLM

Passez d'un fournisseur à l'autre instantanément, sans aucune modification de code.

#### Fournisseurs intégrés

| Fournisseur | Modèles | Configuration |
|----------|--------|-------|
| **OpenAI** | `gpt-5.2`, `gpt-5.2-pro`, `gpt-5.2-codex`, `o4-mini` | Clé API |
| **Anthropic** | `claude-sonnet-4-5-20250929`, `claude-opus-4-5-20250929`, réflexion étendue | Clé API |
| **Google** | `gemini-3-pro`, `gemini-2.5-pro`, `gemini-2.5-flash` | Clé API |
| **Groq** | `llama-4-scout`, `qwen-qwq`, `deepseek-r1-distill` | Clé API |
| **xAI** | `grok-4`, `grok-3`, `grok-3-fast` | Clé API |
| **Cohere** | `command-r-plus`, `command-r` | Clé API |

#### Modèles locaux (confidentialité d'abord)

| Fournisseur | Modèles | Configuration |
|----------|--------|-------|
| **Ollama** | Llama, Qwen, Mistral, DeepSeek, etc. | Installation locale |
| **node-llama-cpp** | Tout modèle GGUF | Intégré (détection GPU auto : Metal, CUDA, Vulkan) |

#### Plateformes cloud

| Fournisseur | Modèles | Configuration |
|----------|--------|-------|
| **AWS Bedrock** | Claude, Llama, Mistral | Identifiants AWS |
| **Google Vertex AI** | Gemini, Claude | Identifiants GCP |

#### Fournisseurs de passerelle

| Fournisseur | Accès | Configuration |
|----------|--------|-------|
| **OpenRouter** | 100+ modèles de plusieurs fournisseurs | Clé API |
| **LiteLLM** | API unifiée pour tout fournisseur | Auto-hébergé ou clé API |
| **Glama** | Passerelle multi-fournisseurs | Clé API |

```bash
# Switch models via CLI
dexto -m claude-sonnet-4-5-20250929
dexto -m gemini-2.5-pro
dexto -m llama-4-scout
```

Changez de modèle dans la CLI interactive (`/model`) sans modifier la configuration.

Consultez le [Guide de configuration](https://cli.dexto.ai/docs/category/agent-configuration-guide).

---

## Démos et exemples

| Éditeur d'images | Boutique MCP | Agents portables |
|:---:|:---:|:---:|
| <img src=".github/assets/image_editor_demo.gif" alt="Image Editor" width="280"/> | <img src=".github/assets/mcp_store_demo.gif" alt="MCP Store" width="280"/> | <img src=".github/assets/portable_agent_demo.gif" alt="Portable Agents" width="280"/> |
| Détection et annotation de visages avec OpenCV | Parcourir et ajouter des MCP | Utiliser les agents dans Cursor, Claude Code via MCP|

<details>
<summary><strong>Plus d'exemples</strong></summary>

### Agent de programmation
Créez des applications en langage naturel :
```bash
dexto --agent coding-agent
# "Create a snake game and open it in the browser"
```
<img src=".github/assets/coding_agent_demo.gif" alt="Coding Agent Demo" width="600"/>

### Agent Podcast
Générez du contenu audio multi-locuteurs :
```bash
dexto --agent podcast-agent
```
<img src="https://github.com/user-attachments/assets/cfd59751-3daa-4ccd-97b2-1b2862c96af1" alt="Podcast Agent Demo" width="600"/>

### Système de mémoire
Contexte persistant qui façonne le comportement :
<img src=".github/assets/memory_demo.gif" alt="Memory Demo" width="600">

### Formulaires dynamiques
Les agents génèrent des formulaires pour une saisie structurée :
<img src=".github/assets/user_form_demo.gif" alt="User Form Demo" width="600">

### Automatisation du navigateur
<a href="https://youtu.be/C-Z0aVbl4Ik">
  <img src="https://github.com/user-attachments/assets/3f5be5e2-7a55-4093-a071-8c52f1a83ba3" alt="Amazon Shopping Demo" width="600"/>
</a>

### MCP Playground
Testez les outils avant de déployer :
<img src=".github/assets/playground_demo.gif" alt="Playground Demo" width="600">

</details>

---

<details>
<summary><strong>Référence CLI</strong></summary>

```text
Usage: dexto [options] [command]

  dexto                    Start the interactive CLI
  dexto -p "query"         Start the CLI and run the prompt
  dexto run "query"        Run one headless task
  dexto -c                 Continue last conversation
  dexto -r <id>            Resume specific session

Options:
  -a, --agent <path>       Agent config file or ID
  -m, --model <model>      LLM model to use
  --auto-approve           Skip tool confirmations
  --no-elicitation         Disable elicitation prompts

Commands:
  login | logout | whoami  Sign in to Dexto
  chat list|get|start      Your cloud chats (chat list --local: this machine's)
  cloud, workspace, ...    Dexto Cloud and your workspace
```

Référence complète : `dexto --help`

</details>

---

## Documentation

- **[Démarrage rapide](https://cli.dexto.ai/docs/getting-started/intro/)** – Démarrez en quelques minutes
- **[Guide de configuration](https://cli.dexto.ai/docs/category/guides/)** – Agents, LLM, outils
- **[Référence SDK](https://cli.dexto.ai/api/sdk/dexto-agent)** – Utilisation programmatique
- **[API REST](https://cli.dexto.ai/api/rest/)** – Points de terminaison HTTP

---

## Télémétrie

Nous collectons des données d'utilisation anonymes (aucune information personnelle ou sensible) pour améliorer Dexto. Cela inclut :

- Commandes utilisées
- Temps d'exécution des commandes
- Erreurs rencontrées
- Informations système (OS, version de Node)
- Modèles LLM utilisés

Pour désactiver :

Définissez la variable d'environnement `DEXTO_ANALYTICS_DISABLED=1`

---

## Contribuer

Voir [CONTRIBUTING.md](./CONTRIBUTING.md).

---

## Communauté

Conçu par [Truffle AI](https://www.trytruffle.ai). Rejoignez [Discord](https://discord.gg/GFzWFAAZcm) pour obtenir de l'aide.

Si Dexto vous est utile, n'hésitez pas à nous laisser une ⭐ sur GitHub — cela aide beaucoup !

[![Twitter Follow](https://img.shields.io/twitter/follow/Dexto?style=social)](https://x.com/intent/user?screen_name=dexto_ai)
[![Twitter Follow](https://img.shields.io/twitter/follow/Rahul?style=social)](https://x.com/intent/user?screen_name=Road_Kill11)
[![Twitter Follow](https://img.shields.io/twitter/follow/Shaunak?style=social)](https://x.com/intent/user?screen_name=shaun5k_)

---

## Contributeurs

[![Contributors](https://contrib.rocks/image?repo=truffle-ai/dexto)](https://github.com/truffle-ai/dexto/graphs/contributors)

---

## Licence

Elastic License 2.0. Voir [LICENSE](LICENSE).
