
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
      <h1>Agentlang - Agentes de IA empresariales confiables</h1>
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

Agentlang es un DSL declarativo (basado en TypeScript) para crear agentes de IA y aplicaciones agénticas full-stack. Con Agentlang, defines, versionas, ejecutas, guías y supervisas equipos de agentes de IA junto con la infraestructura de aplicación que necesitan: modelo de datos, flujos de trabajo, RBAC, integraciones e interfaz de usuario. A este enfoque —unir el desarrollo de agentes de IA y el desarrollo de aplicaciones en una única disciplina coherente— lo llamamos Team-as-Code (nuestra variante de IaC).

* **Para desarrolladores y no desarrolladores:** Programa y haz vibe-coding en tu IDE centrándote en la lógica de negocio de tu aplicación, no en el cableado. Alternativamente, puedes crear, ejecutar, guiar y supervisar tu equipo de IA en Studio, nuestro constructor visual (próximamente). Cambia entre ambos modos sin interrupciones.

* **Integraciones sólidas:** El entorno de ejecución de Agentlang incluye integraciones nativas para LLMs, bases de datos, bases de datos vectoriales y proveedores de autenticación. Nuestra arquitectura de conectores está pensada para empresas, con un catálogo en rápido crecimiento para sistemas como Salesforce, ServiceNow, HubSpot, Snowflake y más. Además, como Agentlang compila a Node.js (y se ejecuta en el navegador), puedes utilizar cualquier biblioteca JavaScript existente desde el primer momento.

* **Listo para producción**: Por debajo todo es TypeScript moderno —tipado estricto, herramientas, pruebas y flujos de trabajo compatibles con CI/CD— diseñado para ofrecer confiabilidad, gobernanza y escala de nivel empresarial.

Agentlang introduce dos innovaciones fundamentales: [Agentic Reliability Modeling](#-agentic-reliability-modeling) y [AgentLang Ontology](#agentlang-ontology)

<table>
    <tr>
        <td valign="top">
          <div>
          <b>Agentic Reliability Modeling</b>
          <ul>
<li> Agentes de IA de primera clase </li>
<li> Flows </li>
<li> Decisions </li>
<li> Directives </li>
<li> Scenarios </li>
<li> Glosario </li>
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
<li> Modelo de datos </li>
<li> CRUD autogenerado </li>
<li> Eventos y flujos de trabajo </li>
<li> RBAC declarativo </li>
<li> UI autogenerada </li>
          </ul>
            <img width="441" height="1">
          </div>
        </td>
    </tr>
</table>

<div align="center">

## 🎯 Agentic Reliability Modeling

</div>

### ¡Crea agentes de IA que realmente funcionen!

Construye **equipos de agentes de IA confiables** que sigan de cerca los procesos de tu organización mientras se adaptan a nuevos escenarios. ¡Los agentes colaboran entre sí y con humanos para resolver tareas complejas, largas y monótonas y sacar el trabajo adelante!

Depender únicamente de instrucciones para los agentes es una receta para el fracaso. El lenguaje natural es elegante, pero ambiguo, lo que nos obliga a quedar atrapados en un ciclo interminable de ajuste de prompts para alcanzar nuestro objetivo. Agentlang ofrece **justo la estructura necesaria** para complementar las instrucciones en lenguaje natural y modelar distintos aspectos de tus agentes —sin ambigüedades, pero sin esfuerzo— para hacerlos confiables.

### Un ejemplo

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


### ✨ Agentes de IA de primera clase

Los agentes y muchos conceptos que utilizan son construcciones integradas en el lenguaje.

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

Los Flows son fundamentales en el modelado de confiabilidad de Agentlang. Define tus procesos de negocio usando una sintaxis de flujo intuitiva: los flujos guían de cerca (sin imponer rígidamente) el comportamiento de un agente. El entorno de ejecución adaptativo de Agentlang los ejecutará, adaptando dinámicamente el flujo de ejecución según sea necesario.

Cada paso del flujo puede ser un agente o una herramienta (workflow).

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

Un agente que toma una decisión para bifurcar un flujo puede expresarse como una **tabla de decisión** de expresiones `case`. Cada `case` especifica una condición como texto puro o como una expresión lógica. La consecuencia de un `case` será una etiqueta que indica al evaluador del flujo a qué nodo bifurcar.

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

Las condiciones `case` también pueden escribirse como expresiones lógicas:

```typescript
   case (carType == "SUV" and segment == "luxury") {
      LuxurySUV
   }

   case (carType == "SUV") {
      EconomySUV
   }

```

A medida que el flujo se ejecuta, se invocará para el nodo `classifyOrder` un agente especializado en evaluar tablas de decisión. La etiqueta devuelta por este agente se utilizará para seleccionar el nodo `orderEconomySUV` o `orderLuxurySUV` del flujo.

### Directives

Las **Directives** mejoran la capacidad de toma de decisiones de los agentes al proporcionar acciones precisas que deben ejecutarse bajo condiciones específicas.

```typescript
agent salaryHikeAgent {
    role "hr_manager",
    instruction "Give an employee a salary-hike based on his/her sales performance",
    tools acme/employee
}

directive salaryHikeAgent.hike5p { if ("employee sales exceeded 5000") { "Give a salary hike of 5 percent" }}
directive salaryHikeAgent.hike2p { if ("sales is more than 2000 but less than 5000") { "hike salary by 2 percent" }}
```

Cuando `salaryHikeAgent` intenta calcular el incremento salarial de un empleado concreto, las directives lo guiarán para tomar una decisión más precisa basada en condiciones específicas.

### Scenarios

Los **Scenarios** proporcionan a los agentes ejemplos concretos de solicitudes de usuario y sus correspondientes respuestas del LLM.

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

Aquí, el escenario proporcionado ayuda al agente a tomar una acción bien especificada en caso de que se indique que un empleado ha obtenido un rendimiento sobresaliente («outperformed»).

### Glosario

Los **Glosarios** ayudan al agente a comprender el significado del vocabulario específico del dominio que el usuario pueda utilizar al interactuar con el agente.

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

Las sofisticadas capacidades de modelado de Agentlang te permiten diseñar el esquema de datos, los flujos de trabajo y las construcciones de control de acceso de tu aplicación de manera declarativa. Los agentes pueden trabajar directamente con esta ontología y generar dinámicamente flujos de trabajo de negocio, convirtiendo tu aplicación en un sistema vivo que se adapta constantemente a nuevos requisitos y demandas.

Esta sencilla aplicación de blog demuestra las potentes capacidades de modelado de datos e integración de agentes de Agentlang.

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

Entidades como `Post`, `Comment` y `Category` definen un esquema de dominio claro conectado mediante relaciones declarativas como `contains` y `between`. Las reglas de acceso, como la anotación `@rbac` en las publicaciones, muestran cómo las políticas pueden integrarse directamente en el propio modelo.

Lo que hace especial a este modelo es la fluidez con la que un agente puede interactuar con él; por ejemplo, el agente `postEditor` puede crear nuevas publicaciones directamente usando la entidad `Post` como herramienta. Este estrecho acoplamiento entre el esquema y la lógica del agente permite que la automatización inteligente opere de forma segura y predecible dentro de un marco de datos estructurado.

Para empezar con Agentlang Ontology, consulta el [Tutorial de Agentlang](https://docs.fractl.io/app) o explora las siguientes aplicaciones de ejemplo:

 * [Car Dealership](https://github.com/agentlang-ai/agentlang/tree/main/example/car_dealership)
 * [Customer Support System](https://github.com/agentlang-ai/agentlang/tree/main/example/customer_support_system)

## 🚀 Primeros pasos

### Instalación

Instala la CLI de Agentlang globalmente mediante npm:

```shell
npm i -g @agentlang/cli
```

### Ejecución de aplicaciones Agentlang

```shell
# switch to example directory where package.json is located
cd example/blog

# Parse and validate an Agentlang file present in that directory
agent parseAndValidate blog.al

# Run the app
agent run
```

## 🔌 Servidor MCP

Agentlang puede exponer los eventos `@public` de tu aplicación como herramientas de un servidor de [Model Context Protocol](https://modelcontextprotocol.io), para que cualquier cliente MCP (Claude, Cursor, VS Code, Codex, ...) pueda invocarlos.

### 1. Marcar eventos como herramientas

```agentlang
@public event CreateTask {
    id Int,
    title String,
    @meta {"mcp": true, "documentation": "Creates a task."}
}
```

La herramienta se denomina `<Module>_<Event>` (p. ej., `Todo_CreateTask`), su descripción proviene de `documentation` y su esquema de entrada de los atributos del evento.

### 2. Habilitar el endpoint HTTP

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

Los clientes se conectan a `http://<host>:<port>/mcp` (Streamable HTTP). Las llamadas a herramientas pasan por la misma autenticación y RBAC que el endpoint REST del evento: envía el encabezado habitual `Authorization: Bearer <token>`.

### 3. O servir mediante stdio

```shell
AGENTLANG_MCP_TOKEN=<token> agentlang mcp <app-dir>
```

`AGENTLANG_MCP_TOKEN` solo es necesario cuando la autenticación está habilitada.

## ⚠️ Mensajes de error personalizados

Agentlang asigna los fallos de base de datos y de tiempo de ejecución a códigos de error estables (p. ej., `AL_DB_UNIQUE_VIOLATION`, que se devuelve como HTTP `409`). Puedes sobrescribir el mensaje devuelto para cualquier código con tu propio texto, ya sea de forma global o por entidad. Consulta [docs/error-codes.md](docs/error-codes.md) para ver la lista completa de códigos y sus significados.

### 1. Habilitar la función

En la configuración de tu aplicación, activa los mensajes de error personalizados:

```jsonc
{
  "customErrorMessages": { "enabled": true }
}
```

Cuando está deshabilitada, siempre se devuelve el mensaje predeterminado integrado.

### 2. Añadir una sobrescritura

Los mensajes personalizados se almacenan en la entidad del sistema `agentlang/errorMessage`, que tiene tres campos:

| Campo | Descripción |
| --------- | -------------------------------------------------------------------------------------------- |
| `target` | `"*"` para una sobrescritura universal (solo por código), o `"Module/Entry"` para una específica de entidad. |
| `code` | El código de error que se desea sobrescribir, p. ej., `"AL_DB_UNIQUE_VIOLATION"`. |
| `message` | El mensaje de reemplazo. Puede contener los marcadores de posición `{{code}}` y `{{message}}`. |

Una sobrescritura específica de entidad (`Module/Entry`) prevalece sobre una universal (`*`) para el mismo código. El campo `id` se genera automáticamente, así que omítelo.

Puedes crear un registro desde dentro de Agentlang:

```
{agentlang/errorMessage {target "*", code "AL_DB_UNIQUE_VIOLATION", message "A record with this value already exists."}}
```

O mediante HTTP — las entidades se exponen en `POST /<module>/<entity>`:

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

Los marcadores `{{code}}` y `{{message}}` se sustituyen por el código de error en tiempo de ejecución y el mensaje original en el momento de la resolución, p. ej., `"Duplicate value ({{code}}): {{message}}"`. La sobrescritura cambia únicamente el texto del cuerpo de la respuesta; el estado HTTP del código (p. ej., `409` para `AL_DB_UNIQUE_VIOLATION`) no cambia.

## 👨‍💻 Desarrollo

Para colaboradores que deseen compilar y desarrollar el propio Agentlang:

### Configuración

```shell
# Install dependencies
npm install

OR

# Install pnpm: https://pnpm.io/installation
# Use pnpm
pnpm install
```
**Nota**: Si pnpm muestra advertencias sobre scripts de compilación, ejecuta `pnpm approve-builds` y aprueba esbuild y sqlite3.

### ⚡ Compilación

```shell
# Generate parser and build
npm run langium:generate
npm run build
```

### ⚡ Pruebas

```shell
# Run all tests
npm test

# Run tests with verbose output
npm run test:verbose
```

### Ejecutar desde el código fuente

```shell
# Parse and validate an Agentlang file
node ./bin/cli.js parseAndValidate example/blog/blog.al

# Run a specific app
node ./bin/cli.js run example/blog
```

### Calidad del código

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

### Modo de observación (Watch)

```shell
# Watch for changes and rebuild
npm run watch
```
