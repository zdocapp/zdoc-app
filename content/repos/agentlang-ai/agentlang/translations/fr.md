
<div align="center">

<p>
  <a href="https://zdoc.app/ja/agentlang-ai/agentlang">日本語</a> |
  <a href="https://zdoc.app/es/agentlang-ai/agentlang">Español</a> |
  <a href="https://zdoc.app/fr/agentlang-ai/agentlang">français</a> |
  <a href="https://zdoc.app/de/agentlang-ai/agentlang">Deutsch</a> |
  <a href="https://zdoc.app/pt/agentlang-ai/agentlang">Português</a> |
  <a href="https://zdoc.app/ru/agentlang-ai/agentlang">Русский</a> |
  <a href="https://zdoc.app/ko/agentlang-ai/agentlang">한국어</a> |
  <a href="https://zdoc.app/zh/agentlang-ai/agentlang">中文</a>
</p>

<div id="toc"> <!-- both work, toc or user-content-toc -->
  <ul style="list-style: none;">
    <summary>
      <h1>Agentlang - Agents IA d'entreprise fiables</h1>
    </summary>
  </ul>
</div>

<a href="https://agentlang-ai.fractl.io"><img src="https://img.shields.io/badge/Project-Home-blue?logo=homepage&logoColor=blue&style=for-the-badge"></a>
<a href="https://discord.gg/mf6ezgcg"><img src="https://img.shields.io/badge/Discord-Join%20Us-purple?logo=discord&logoColor=red&style=for-the-badge"></a>
<a href="https://github.com/agentlang-ai/agentlang/tree/main/example"><img src="https://img.shields.io/badge/Examples-Page-yellow?logo=homepage&logoColor=yellow&style=for-the-badge"></a>

[![Node Version](https://img.shields.io/badge/node-%3E%3D20.0.0-brightgreen?logo=node.js)](https://nodejs.org) [![CI](https://github.com/agentlang-ai/agentlang/actions/workflows/ci.yml/badge.svg)](https://github.com/agentlang-ai/agentlang/actions/workflows/ci.yml)![License](https://img.shields.io/badge/License-Sustainable%20Use%20v1.0-blue.svg) [![npm downloads](https://img.shields.io/npm/dm/agentlang.svg)](https://www.npmjs.com/package/agentlang)
<hr>

## Agentlang - Team as Code
</div>

Agentlang est un DSL déclaratif (basé sur TypeScript) pour créer des agents IA et des applications agentiques full-stack. Avec Agentlang, vous définissez, versionnez, exécutez, encadrez et supervisez des équipes d'agents IA ainsi que l'infrastructure applicative dont elles ont besoin : modèle de données, workflows, RBAC, intégrations et interface utilisateur. Nous appelons cette approche — réunir le développement d'agents IA et le développement d'applications en une seule discipline cohérente — Team-as-Code (notre clin d'œil à l'IaC).

* **Pour développeurs et non-développeurs :** Codez et faites du vibe-coding dans votre IDE en vous concentrant sur la logique métier de votre application plutôt que sur le câblage. Vous pouvez également construire, exécuter, encadrer et superviser votre équipe IA dans Studio, notre constructeur visuel (bientôt disponible). Basculez de manière fluide entre les deux modes.

* **Intégrations robustes :** Le runtime Agentlang inclut des intégrations natives pour les LLM, bases de données, bases vectorielles et fournisseurs d'authentification. Notre architecture de connecteurs est conçue pour l'entreprise, avec un catalogue en croissance rapide pour des systèmes tels que Salesforce, ServiceNow, HubSpot, Snowflake et bien d'autres. De plus, comme Agentlang compile vers Node.js (et s'exécute dans le navigateur), vous pouvez utiliser n'importe quelle bibliothèque JavaScript existante prête à l'emploi.

* **Prêt pour la production** : Sous le capot, tout repose sur du TypeScript moderne — typage fort, outillage, tests et workflows adaptés à la CI/CD — conçu pour une fiabilité, une gouvernance et une mise à l'échelle de niveau entreprise.

Agentlang introduit deux innovations fondamentales : [Agentic Reliability Modeling](#-agentic-reliability-modeling) et [AgentLang Ontology](#agentlang-ontology)

<table>
    <tr>
        <td valign="top">
          <div>
          <b>Agentic Reliability Modeling</b>
          <ul>
<li> Agents IA de première classe </li>
<li> Flows </li>
<li> Decisions </li>
<li> Directives </li>
<li> Scenarios </li>
<li> Glossaire </li>
          </ul>
            <img width="441" height="1">
          </div>
        </td>
        <td>
          <div align="center">
          <img width="350" height="420" alt="image" src="https://github.com/user-attachments/assets/b240a235-3804-4423-a639-cdfb90f07282" />
          <img width="441" height="1">
          </div>
        </td>
        <td valign="top">
        <div>
          <b>Agentlang Ontology</b>
          <ul>
<li> Modèle de données </li>
<li> CRUD auto-généré </li>
<li> Événements & Workflows </li>
<li> RBAC déclaratif </li>
<li> UI auto-générée </li>
          </ul>
            <img width="441" height="1">
          </div>
        </td>
    </tr>
</table>

<div align="center">

## 🎯 Agentic Reliability Modeling

</div>

### Créez des agents IA qui fonctionnent vraiment !

Construisez des **équipes d'agents IA fiables** qui suivent fidèlement les processus de votre organisation tout en s'adaptant à de nouveaux scénarios. Les agents collaborent entre eux et avec les humains pour accomplir des tâches complexes, chronophages et monotones et faire avancer le travail !

S'en remettre uniquement aux instructions pour les agents mène droit à l'échec. Le langage naturel est élégant, mais ambigu — ce qui nous enferme dans un cycle sans fin d'ajustements de prompts pour atteindre notre objectif. Agentlang offre **juste assez de structure** pour compléter les instructions en langage naturel et modéliser divers aspects de vos agents — sans ambiguïté, mais sans effort — afin de les rendre fiables.

### Un exemple

```typescript
flow TicketFlow {
    ticketTriager --> "DNS" ticketInProgress
    ticketTriager --> "WLAN" ticketInProgress
    ticketTriager --> "NotEnoughInfo" ticketPending
}

agent TicketFlow {
    llm "gpt4o",
    role "ticket_manager",
    goal "You are a network ticket management application. Your job is to triage any ticket passed to you
          and update the ticket with appropriate assigned_to, status and triaging comments.",
	glossary [
		{"name": "incident", "meaning": "a problem report", "synonyms": "ticket"},
		{"name": "task", "meaning": "a record that captures some work that needs to be done", "synonyms": "ticket"},
		{"name": "DNS", "meaning": "Domain Name Service - is used to translate human-readable domain names to IP addresses", "synonyms": "DNS name, CNAME, DNS HOST record"}
		{"name": "WLAN", "meaning": "Wireless LAN - wireless network to connect devices to each other and the internet", "synonyms": "Office network"}
    ]
}

decision ticketTriager {
   case ("Ticket is related to DNS provisioning. If the request is to point one host/DNS name to an IP address") {
      DNS
   }
   case ("Ticket is related to WLAN provisioning. If the request is to add/whitelist a MAC address on the wireless network") {
      WLAN
   }
   case ("There is not enough information in the ticket about what the category is") {
      NotEnoughInfo
   }
   default {
      Other
   }
}

workflow ticketInProgress {
    // workflow body is declarative code that is executed by the symbolic runtime
    ...
}
```


### ✨ Agents IA de première classe

Les agents et de nombreux concepts qu'ils utilisent sont des constructions intégrées au langage.

```typescript
agent TicketFlow {
    llm "gpt4o",
    role "ticket_manager",
    goal "You are a network ticket management agent. Your job is to triage any ticket passed to you and
          update the ticket with appropriate assigned_to, status and triaging comments."
}

directive TicketFlow {
    if ("the context indicates the ticket as handled") {
        "set status to done"
    }
}
```

### Flows

Les Flows sont au cœur de la modélisation de fiabilité d'Agentlang. Définissez vos processus métier à l'aide d'une syntaxe de flux intuitive : les flows guident de près (sans l'imposer rigidement) le comportement d'un agent. Le runtime adaptatif d'Agentlang les exécute en ajustant dynamiquement le flux d'exécution si nécessaire.

Chaque étape du flow peut être un agent ou un outil (workflow).

```typescript
flow networkProvisioningRequestManager {
    classifyProvisioningRequest --> "DNS" provisionDNS
    classifyProvisioningRequest --> "WLAN" provisionWLAN
    classifyProvisioningRequest --> "Other" reportFailure
    provisionDNS --> ticketUpdater
    provisionWLAN --> ticketUpdater
}
```

### Decisions

Un agent qui prend une décision pour orienter un embranchement dans un flow peut être exprimé sous forme de **table de décision** d'expressions `case`. Chaque `case` spécifie une condition en texte pur ou sous forme d'expression logique. La conséquence d'un `case` est une étiquette indiquant à l'évaluateur de flow vers quel nœud se diriger.

```typescript
decision classifyOrder {
    case ("if requested car type is SUV and customer tier is premier") {
      LuxurySUV
    }

    case ("if the requested car type is SUV and segment is economy") {
      EconomySUV
    }
}

flow carOrderRequestManager {
   analyseCarOrderRequest --> classifyOrder
   classifyOrder --> "EconomySUV" orderEconomySUV
   classifyOrder --> "LuxurySUV" orderLuxurySUV
}
```

Les conditions `case` peuvent également être écrites sous forme d'expressions logiques :

```typescript
   case (carType == "SUV" and segment == "luxury") {
      LuxurySUV
   }

   case (carType == "SUV") {
      EconomySUV
   }

```

Lors de l'exécution du flow, un agent spécialisé dans l'évaluation des tables de décision est invoqué pour le nœud `classifyOrder`. L'étiquette renvoyée par cet agent est utilisée pour sélectionner le nœud `orderEconomySUV` ou `orderLuxurySUV` du flow.

### Directives

Les **Directives** renforcent la capacité de prise de décision des agents en fournissant des actions précises à entreprendre dans des conditions spécifiques.

```typescript
agent salaryHikeAgent {
    role "hr_manager",
    instruction "Give an employee a salary-hike based on his/her sales performance",
    tools acme/employee
}

directive salaryHikeAgent.hike5p { if ("employee sales exceeded 5000") { "Give a salary hike of 5 percent" }}
directive salaryHikeAgent.hike2p { if ("sales is more than 2000 but less than 5000") { "hike salary by 2 percent" }}
```

Lorsque `salaryHikeAgent` tente de calculer l'augmentation salariale d'un employé donné, les directives le guident afin qu'il prenne une décision plus précise en fonction de conditions spécifiques.

### Scenarios

Les **Scenarios** fournissent aux agents des exemples concrets de requêtes utilisateur et de réponses LLM correspondantes.

```typescript
agent salaryHikeAgent {
    role "hr_manager",
    instruction "Give an employee a salary-hike based on his/her sales performance",
    tools acme/employee
}

directive salaryHikeAgent.hike5p { if ("employee sales exceeded 5000") { "Give a salary hike of 5 percent" }}
directive salaryHikeAgent.hike2p { if ("sales is more than 2000 but less than 5000") {  "hike salary by 2 percent" }}

scenario salaryHikeAgent.outperform {
    if ("Jake's sale exceeded 5000") {
        handleOutperform
    }
}

workflow handleOutperform {
  {acme/employee {email? "jake@acme.com"}} @as [employee];
  {acme/employee {id? employee.id,
                  salary employee.salary + employee.salary * 0.5}}
}
```

Ici, le scénario fourni aide l'agent à entreprendre une action bien définie dans le cas où un employé est qualifié d'« outperformed ».

### Glossaire

Les **Glossaires** aident l'agent à comprendre le sens du vocabulaire spécifique au domaine que l'utilisateur peut employer lorsqu'il interagit avec l'agent.

```typescript
agent campaignAnalyzer {
    role "marketing_analyst",
    instruction "Evaluate and optimize marketing campaign performance based on key performance indicators (KPIs) and assign a performance rating",
    tools acme/campaign_eval,
    // ...
}

glossaryEntry campaignAnalyzer.entry1 {
    word "outstanding",
    meaning "CTR ≥ 5%, Conversion Rate ≥ 10%, ROI ≥ 50%",
    synonyms "exceptional, high-impact"
}

glossaryEntry campaignAnalyzer.entry2 {
    word "satisfactory",
    meaning "CTR 2-4.9%, Conversion Rate 5-9.9%, ROI 20-49%",
    synonyms "solid, effective"
}

glossaryEntry campaignAnalyzer.entry3 {
    word "underperforming",
    meaning "CTR < 2%, Conversion Rate < 5%, ROI < 20%",
    synonyms "needs improvement, low-impact"
}
```

<div align="center">

## Agentlang Ontology

</div>

Les capacités de modélisation avancées d'Agentlang vous permettent de concevoir le schéma de données, les workflows et les constructions de contrôle d'accès de votre application de manière déclarative. Les agents peuvent travailler directement avec cette ontologie et générer dynamiquement des workflows métier, faisant de votre application un système vivant qui s'adapte en permanence aux nouvelles exigences et demandes.

Cette application de blog simple illustre les puissantes capacités de modélisation de données et d'intégration d'agents d'Agentlang.

```typescript
module blog.core

entity Post {
    id UUID @id @default(uuid()),
    title String,
    content String,
    postedBy Email,
    createdAt DateTime @default(now()),
    @rbac [(roles: [manager], allow: [create, read])]
}

entity Comment {
   id UUID @id @default(uuid()),
   content String,
   postedBy Email,
   postedOn DateTime @default(now())
}

relationship PostComment contains(Post, Comment)

entity Category {
    id UUID @id @default(uuid()),
    name String
}

relationship PostCategory between(Post, Category)

@public agent postEditor {
    role "content_editor",
    instruction "Create a new blog post based on the outline provided to you.",
    tools [blog.core/Post]
}
```

Des entités telles que `Post`, `Comment` et `Category` définissent un schéma de domaine clair, relié par des relations déclaratives comme `contains` et `between`. Les règles d'accès, comme l'annotation `@rbac` sur les articles, montrent comment les politiques peuvent être intégrées directement dans le modèle lui-même.

Ce qui rend ce modèle particulier, c'est la fluidité avec laquelle un agent peut interagir avec lui — par exemple, l'agent `postEditor` peut créer directement de nouveaux articles en utilisant l'entité `Post` comme outil. Ce couplage étroit entre le schéma et la logique d'agent permet à l'automatisation intelligente d'opérer de manière sûre et prévisible dans un cadre de données structuré.

Pour débuter avec Agentlang Ontology, consultez le [Tutoriel Agentlang](https://docs.fractl.io/app) ou explorez les applications d'exemple suivantes :

 * [Car Dealership](https://github.com/agentlang-ai/agentlang/tree/main/example/car_dealership)
 * [Customer Support System](https://github.com/agentlang-ai/agentlang/tree/main/example/customer_support_system)

## 🚀 Premiers pas

### Installation

Installez la CLI Agentlang globalement avec npm :

```shell
npm i -g @agentlang/cli
```

### Exécution d'applications Agentlang

```shell
# switch to example directory where package.json is located
cd example/blog

# Parse and validate an Agentlang file present in that directory
agent parseAndValidate blog.al

# Run the app
agent run
```

## 🔌 Serveur MCP

Agentlang peut exposer les événements `@public` de votre application en tant qu'outils d'un serveur [Model Context Protocol](https://modelcontextprotocol.io), afin que tout client MCP (Claude, Cursor, VS Code, Codex, ...) puisse les appeler.

### 1. Marquer des événements comme outils

```agentlang
@public event CreateTask {
    id Int,
    title String,
    @meta {"mcp": true, "documentation": "Creates a task."}
}
```

L'outil est nommé `<Module>_<Event>` (par ex. `Todo_CreateTask`), sa description provient de `documentation` et son schéma d'entrée des attributs de l'événement.

### 2. Activer le point de terminaison HTTP

```jsonc
{
  "mcpServer": {
    "enabled": true,
    "path": "/mcp", // default
    "expose": "annotated", // or "public": every public event unless @meta {"mcp": false}
    "include": ["Todo/ListTasks"], // optional, always expose
    "exclude": ["Todo/DeleteAll"] // optional, never expose
  }
}
```

Les clients se connectent à `http://<host>:<port>/mcp` (Streamable HTTP). Les appels d'outils passent par la même authentification et le même RBAC que le point de terminaison REST de l'événement : envoyez l'en-tête habituel `Authorization: Bearer <token>`.

### 3. Ou servir via stdio

```shell
AGENTLANG_MCP_TOKEN=<token> agentlang mcp <app-dir>
```

`AGENTLANG_MCP_TOKEN` n'est nécessaire que lorsque l'authentification est activée.

## ⚠️ Messages d'erreur personnalisés

Agentlang associe les échecs de base de données et d'exécution à des codes d'erreur stables (par ex. `AL_DB_UNIQUE_VIOLATION`, renvoyé en tant que HTTP `409`). Vous pouvez remplacer le message renvoyé pour n'importe quel code par votre propre texte, globalement ou par entité. Consultez [docs/error-codes.md](docs/error-codes.md) pour la liste complète des codes et leurs significations.

### 1. Activer la fonctionnalité

Dans la configuration de votre application, activez les messages d'erreur personnalisés :

```jsonc
{
  "customErrorMessages": { "enabled": true }
}
```

Lorsqu'elle est désactivée, le message par défaut intégré est toujours renvoyé.

### 2. Ajouter une surcharge

Les messages personnalisés sont stockés dans l'entité système `agentlang/errorMessage`, qui comporte trois champs :

| Champ | Description |
| --------- | -------------------------------------------------------------------------------------------- |
| `target` | `"*"` pour une surcharge universelle (uniquement par code), ou `"Module/Entry"` pour une surcharge spécifique à une entité. |
| `code` | Le code d'erreur à surcharger, par ex. `"AL_DB_UNIQUE_VIOLATION"`. |
| `message` | Le message de remplacement. Peut contenir les espaces réservés `{{code}}` et `{{message}}`. |

Une surcharge spécifique à une entité (`Module/Entry`) prévaut sur une surcharge universelle (`*`) pour le même code. Le champ `id` est généré automatiquement, ne le renseignez donc pas.

Vous pouvez créer un enregistrement depuis Agentlang :

```
{agentlang/errorMessage {target "*", code "AL_DB_UNIQUE_VIOLATION", message "A record with this value already exists."}}
```

Ou via HTTP — les entités sont exposées à `POST /<module>/<entity>` :

```bash
# Entity-specific override
curl -X POST http://localhost:8080/agentlang/errorMessage \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <token>" \
  -d '{
    "target": "HRT/User",
    "code": "AL_DB_UNIQUE_VIOLATION",
    "message": "A user with this email already exists."
  }'

# Universal override (applies to any entity for this code)
curl -X POST http://localhost:8080/agentlang/errorMessage \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <token>" \
  -d '{
    "target": "*",
    "code": "AL_DB_UNIQUE_VIOLATION",
    "message": "A record with this value already exists."
  }'
```

Les espaces réservés `{{code}}` et `{{message}}` sont remplacés par le code d'erreur d'exécution et le message d'origine au moment de la résolution, par ex. `"Duplicate value ({{code}}): {{message}}"`. La surcharge modifie uniquement le texte du corps de la réponse ; le statut HTTP du code (par ex. `409` pour `AL_DB_UNIQUE_VIOLATION`) reste inchangé.

## 👨‍💻 Développement

Pour les contributeurs qui souhaitent compiler et développer Agentlang lui-même :

### Configuration

```shell
# Install dependencies
npm install

OR

# Install pnpm: https://pnpm.io/installation
# Use pnpm
pnpm install
```
**Remarque** : Si pnpm affiche des avertissements de scripts de build, exécutez `pnpm approve-builds` et approuvez esbuild et sqlite3.

### ⚡ Build

```shell
# Generate parser and build
npm run langium:generate
npm run build
```

### ⚡ Tests

```shell
# Run all tests
npm test

# Run tests with verbose output
npm run test:verbose
```

### Exécuter depuis les sources

```shell
# Parse and validate an Agentlang file
node ./bin/cli.js parseAndValidate example/blog/blog.al

# Run a specific app
node ./bin/cli.js run example/blog
```

### Qualité du code

```shell
# Lint code
npm run lint

# Lint and auto-fix issues
npm run lint:fix

# Format code
npm run format

# Check formatting without changes
npm run format:check
```

### Mode Watch

```shell
# Watch for changes and rebuild
npm run watch
```
