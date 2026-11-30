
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
      <h1>Agentlang – Zuverlässige KI-Agenten für Unternehmen</h1>
    </summary>
  </ul>
</div>

<a href="https://agentlang-ai.fractl.io"><img src="https://img.shields.io/badge/Project-Home-blue?logo=homepage&logoColor=blue&style=for-the-badge"></a>
<a href="https://discord.gg/mf6ezgcg"><img src="https://img.shields.io/badge/Discord-Join%20Us-purple?logo=discord&logoColor=red&style=for-the-badge"></a>
<a href="https://github.com/agentlang-ai/agentlang/tree/main/example"><img src="https://img.shields.io/badge/Examples-Page-yellow?logo=homepage&logoColor=yellow&style=for-the-badge"></a>

[![Node Version](https://img.shields.io/badge/node-%3E%3D20.0.0-brightgreen?logo=node.js)](https://nodejs.org) [![CI](https://github.com/agentlang-ai/agentlang/actions/workflows/ci.yml/badge.svg)](https://github.com/agentlang-ai/agentlang/actions/workflows/ci.yml)![License](https://img.shields.io/badge/License-Sustainable%20Use%20v1.0-blue.svg) [![npm downloads](https://img.shields.io/npm/dm/agentlang.svg)](https://www.npmjs.com/package/agentlang)
<hr>

## Agentlang – Team as Code
</div>

Agentlang ist eine deklarative DSL (auf Basis von TypeScript) zur Erstellung von KI-Agenten und Full-Stack-Agentic-Apps. Mit Agentlang definieren, versionieren, betreiben, betreuen und überwachen Sie Teams von KI-Agenten zusammen mit der benötigten App-Infrastruktur: Datenmodell, Workflows, RBAC, Integrationen und UI. Wir bezeichnen diesen Ansatz – die Zusammenführung von KI-Agenten-Entwicklung und App-Entwicklung in einer einzigen kohärenten Disziplin – als Team-as-Code (unsere Abwandlung von IaC).

* **Für Entwickler und Nicht-Entwickler:** Programmieren und Vibe-Coden Sie in Ihrer IDE mit Fokus auf die Geschäftslogik Ihrer App statt auf Verdrahtung. Alternativ können Sie Ihr KI-Team in Studio – unserem visuellen Builder (demnächst verfügbar) – erstellen, ausführen, anleiten und überwachen. Wechseln Sie nahtlos zwischen beiden Modi hin und her.

* **Robuste Integrationen:** Die Agentlang-Laufzeitumgebung bietet native Integrationen für LLMs, Datenbanken, Vektor-DBs und Auth-Provider. Unsere Connector-Architektur ist für Unternehmen konzipiert und umfasst einen schnell wachsenden Katalog für Systeme wie Salesforce, ServiceNow, HubSpot, Snowflake und mehr. Da Agentlang nach Node.js kompiliert (und im Browser läuft), können Sie zudem jede vorhandene JavaScript-Bibliothek direkt nutzen.

* **Produktionsreif**: Unter der Haube steckt modernes TypeScript – starke Typisierung, Tooling, Testing und CI/CD-freundliche Workflows – entwickelt für unternehmensweite Zuverlässigkeit, Governance und Skalierbarkeit.

Agentlang führt zwei grundlegende Innovationen ein: [Agentic Reliability Modeling](#-agentic-reliability-modeling) und [AgentLang Ontology](#agentlang-ontology)

<table>
    <tr>
        <td valign="top">
          <div>
          <b>Agentic Reliability Modeling</b>
          <ul>
<li> Erstklassige KI-Agenten </li>
<li> Flows </li>
<li> Decisions </li>
<li> Directives </li>
<li> Scenarios </li>
<li> Glossar </li>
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
<li> Datenmodell </li>
<li> Auto-gen CRUD </li>
<li> Events & Workflows </li>
<li> Deklaratives RBAC </li>
<li> Auto-gen UI </li>
          </ul>
            <img width="441" height="1">
          </div>
        </td>
    </tr>
</table>

<div align="center">

## 🎯 Agentic Reliability Modeling

</div>

### Entwickeln Sie KI-Agenten, die wirklich funktionieren!

Erstellen Sie **Teams aus zuverlässigen KI-Agenten**, die den Prozessen Ihrer Organisation genau folgen und sich gleichzeitig an neue Szenarien anpassen. Agenten arbeiten untereinander und mit Menschen zusammen, um komplexe, zeitaufwendige und monotone Aufgaben zu bewältigen und Arbeit zu erledigen!

Sich allein auf Anweisungen für Agenten zu verlassen, ist ein Rezept für das Scheitern. Natürliche Sprache ist elegant, aber mehrdeutig – was uns in einem endlosen Zyklus aus Prompt-Tuning gefangen hält, um unser Ziel zu erreichen. Agentlang bietet **genau das richtige Maß an Struktur**, um Anweisungen in natürlicher Sprache zu ergänzen und verschiedene Aspekte Ihrer Agenten eindeutig und dennoch mühelos zu modellieren, damit sie zuverlässig arbeiten.

### Ein Beispiel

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


### ✨ Erstklassige KI-Agenten

Agenten und viele Konzepte, die Agenten verwenden, sind integrierte Sprachkonstrukte.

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

Flows stehen im Mittelpunkt der Zuverlässigkeitsmodellierung von Agentlang. Definieren Sie Ihre Geschäftsprozesse mit einer intuitiven Flow-Syntax – Flows leiten das Verhalten eines Agenten eng an (ohne es starr zu erzwingen). Die adaptive Laufzeitumgebung von Agentlang führt sie aus und passt den Ausführungsfluss bei Bedarf dynamisch an.

Jeder Schritt im Flow kann ein Agent oder ein Tool (Workflow) sein.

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

Ein Agent, der in einem Flow eine Verzweigung entscheidet, kann als **Entscheidungstabelle** aus `case`-Ausdrücken formuliert werden. Jeder `case` legt eine Bedingung als reinen Text oder als logischen Ausdruck fest. Das Ergebnis eines `case` ist ein Tag, das dem Flow-Evaluator mitteilt, zu welchem Knoten verzweigt werden soll.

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

Die `case`-Bedingungen können auch als logische Ausdrücke geschrieben werden:

```typescript
   case (carType == "SUV" and segment == "luxury") {
      LuxurySUV
   }

   case (carType == "SUV") {
      EconomySUV
   }

```

Während der Flow ausgeführt wird, wird für den Knoten `classifyOrder` ein Agent aufgerufen, der auf die Auswertung von Entscheidungstabellen spezialisiert ist. Das von diesem Agenten zurückgegebene Tag wird verwendet, um entweder den Knoten `orderEconomySUV` oder `orderLuxurySUV` im Flow auszuwählen.

### Directives

**Directives** erweitern die Entscheidungsfähigkeit von Agenten, indem sie präzise Aktionen vorgeben, die unter bestimmten Bedingungen ausgeführt werden sollen.

```typescript
agent salaryHikeAgent {
    role "hr_manager",
    instruction "Give an employee a salary-hike based on his/her sales performance",
    tools acme/employee
}

directive salaryHikeAgent.hike5p { if ("employee sales exceeded 5000") { "Give a salary hike of 5 percent" }}
directive salaryHikeAgent.hike2p { if ("sales is more than 2000 but less than 5000") { "hike salary by 2 percent" }}
```

Wenn `salaryHikeAgent` versucht, die Gehaltserhöhung für einen bestimmten Mitarbeiter zu berechnen, leiten ihn die Directives dazu an, basierend auf konkreten Bedingungen eine genauere Entscheidung zu treffen.

### Scenarios

**Scenarios** stellen Agenten konkrete Beispiele für Benutzeranfragen und die entsprechenden LLM-Antworten bereit.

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

Hier hilft das bereitgestellte Szenario dem Agenten, eine genau festgelegte Aktion auszuführen, wenn ein Mitarbeiter als „outperformed“ eingestuft wird.

### Glossar

**Glossare** helfen dem Agenten, die Bedeutung domänenspezifischer Begriffe zu verstehen, die Benutzer bei der Interaktion mit dem Agenten verwenden könnten.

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

Die ausgefeilten Modellierungsfähigkeiten von Agentlang ermöglichen es Ihnen, das Datenschema, die Workflows und die Zugriffskontrollkonstrukte Ihrer Anwendung deklarativ zu entwerfen. Agenten können direkt mit dieser Ontologie arbeiten und Geschäftsworkflows dynamisch generieren, wodurch Ihre Anwendung zu einem lebendigen System wird, das sich ständig an neue Anforderungen und Bedürfnisse anpasst.

Diese einfache Blogging-Anwendung demonstriert die leistungsstarken Datenmodellierungs- und Agenten-Integrationsfunktionen von Agentlang.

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

Entitäten wie `Post`, `Comment` und `Category` definieren ein klares Domänenschema, das über deklarative Beziehungen wie `contains` und `between` verknüpft ist. Zugriffsregeln wie die `@rbac`-Annotation auf Beiträgen zeigen, wie Richtlinien direkt in das Modell selbst integriert werden können.

Das Besondere an diesem Modell ist, wie nahtlos ein Agent damit interagieren kann – so kann der Agent `postEditor` beispielsweise direkt neue Beiträge erstellen, indem er die Entität `Post` als Tool nutzt. Diese enge Kopplung zwischen Schema und Agentenlogik ermöglicht es intelligenter Automatisierung, sicher und vorhersagbar innerhalb eines strukturierten Datenrahmens zu agieren.

Für den Einstieg in die Agentlang Ontology lesen Sie bitte das [Agentlang Tutorial](https://docs.fractl.io/app) oder erkunden Sie die folgenden Beispielanwendungen:

 * [Car Dealership](https://github.com/agentlang-ai/agentlang/tree/main/example/car_dealership)
 * [Customer Support System](https://github.com/agentlang-ai/agentlang/tree/main/example/customer_support_system)

## 🚀 Erste Schritte

### Installation

Installieren Sie die Agentlang-CLI global über npm:

```shell
npm i -g @agentlang/cli
```

### Agentlang-Anwendungen ausführen

```shell
# switch to example directory where package.json is located
cd example/blog

# Parse and validate an Agentlang file present in that directory
agent parseAndValidate blog.al

# Run the app
agent run
```

## 🔌 MCP-Server

Agentlang kann die `@public`-Events Ihrer App als Tools eines [Model Context Protocol](https://modelcontextprotocol.io)-Servers bereitstellen, sodass jeder MCP-Client (Claude, Cursor, VS Code, Codex, ...) sie aufrufen kann.

### 1. Events als Tools markieren

```agentlang
@public event CreateTask {
    id Int,
    title String,
    @meta {"mcp": true, "documentation": "Creates a task."}
}
```

Das Tool heißt `<Module>_<Event>` (z. B. `Todo_CreateTask`), seine Beschreibung stammt aus `documentation` und sein Eingabeschema aus den Attributen des Events.

### 2. HTTP-Endpunkt aktivieren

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

Clients verbinden sich mit `http://<host>:<port>/mcp` (Streamable HTTP). Tool-Aufrufe durchlaufen dieselbe Authentifizierung und dasselbe RBAC wie der REST-Endpunkt des Events: Senden Sie den üblichen `Authorization: Bearer <token>`-Header.

### 3. Oder Bereitstellung über stdio

```shell
AGENTLANG_MCP_TOKEN=<token> agentlang mcp <app-dir>
```

`AGENTLANG_MCP_TOKEN` wird nur benötigt, wenn Authentifizierung aktiviert ist.

## ⚠️ Benutzerdefinierte Fehlermeldungen

Agentlang ordnet Datenbank- und Laufzeitfehler stabilen Fehlercodes zu (z. B. `AL_DB_UNIQUE_VIOLATION`, was als HTTP `409` zurückgegeben wird). Sie können die für jeden Code zurückgegebene Meldung entweder global oder pro Entität mit Ihrem eigenen Text überschreiben. Die vollständige Liste der Codes und ihrer Bedeutungen finden Sie unter [docs/error-codes.md](docs/error-codes.md).

### 1. Funktion aktivieren

Aktivieren Sie benutzerdefinierte Fehlermeldungen in Ihrer App-Konfiguration:

```jsonc
{
  "customErrorMessages": { "enabled": true }
}
```

Wenn deaktiviert, wird immer die integrierte Standardmeldung zurückgegeben.

### 2. Überschreibung hinzufügen

Benutzerdefinierte Meldungen werden in der Systementität `agentlang/errorMessage` gespeichert, die drei Felder besitzt:

| Feld | Beschreibung |
| --------- | -------------------------------------------------------------------------------------------- |
| `target` | `"*"` für eine universelle (nur Code-basierte) Überschreibung oder `"Module/Entry"` für eine entitätsspezifische. |
| `code` | Der zu überschreibende Fehlercode, z. B. `"AL_DB_UNIQUE_VIOLATION"`. |
| `message` | Die Ersatzmeldung. Darf die Platzhalter `{{code}}` und `{{message}}` enthalten. |

Eine entitätsspezifische Überschreibung (`Module/Entry`) hat Vorrang vor einer universellen (`*`) für denselben Code. Das Feld `id` wird automatisch generiert, lassen Sie es daher weg.

Sie können einen Datensatz innerhalb von Agentlang erstellen:

```
{agentlang/errorMessage {target "*", code "AL_DB_UNIQUE_VIOLATION", message "A record with this value already exists."}}
```

Oder über HTTP – Entitäten werden unter `POST /<module>/<entity>` bereitgestellt:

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

Die Platzhalter `{{code}}` und `{{message}}` werden zur Auflösungszeit durch den Laufzeit-Fehlercode und die ursprüngliche Meldung ersetzt, z. B. `"Duplicate value ({{code}}): {{message}}"`. Die Überschreibung ändert nur den Text des Antwort-Bodys; der HTTP-Status für den Code (z. B. `409` für `AL_DB_UNIQUE_VIOLATION`) bleibt unverändert.

## 👨‍💻 Entwicklung

Für Mitwirkende, die Agentlang selbst bauen und weiterentwickeln möchten:

### Einrichtung

```shell
# Install dependencies
npm install

OR

# Install pnpm: https://pnpm.io/installation
# Use pnpm
pnpm install
```
**Hinweis**: Wenn pnpm Build-Skript-Warnungen anzeigt, führen Sie `pnpm approve-builds` aus und genehmigen Sie esbuild und sqlite3.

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

### Aus dem Quellcode ausführen

```shell
# Parse and validate an Agentlang file
node ./bin/cli.js parseAndValidate example/blog/blog.al

# Run a specific app
node ./bin/cli.js run example/blog
```

### Codequalität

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

### Watch-Modus

```shell
# Watch for changes and rebuild
npm run watch
```
