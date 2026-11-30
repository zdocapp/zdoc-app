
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
      <h1>Agentlang - Agentes de IA Empresariais Confiáveis</h1>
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

Agentlang é uma DSL declarativa (construída sobre TypeScript) para criar Agentes de IA e Aplicações Agênticas full-stack. Com o Agentlang, você define, versiona, executa, orienta e monitora equipes de agentes de IA, juntamente com a infraestrutura de aplicação de que precisam: modelo de dados, fluxos de trabalho, RBAC, integrações e UI. Chamamos essa abordagem — reunir o desenvolvimento de agentes de IA e o desenvolvimento de aplicações em uma única disciplina coerente — de Team-as-Code (nossa releitura de IaC).

* **Para desenvolvedores e não desenvolvedores:** Programe e faça vibe-coding em sua IDE, concentrando-se na lógica de negócios da sua aplicação, e não nas conexões. Como alternativa, você pode criar, executar, orientar e monitorar sua equipe de IA no Studio — nosso construtor visual (em breve). Alterne entre os dois modos perfeitamente.

* **Integrações robustas:** O runtime do Agentlang vem com integrações nativas para LLMs, bancos de dados, bancos vetoriais e provedores de autenticação. Nossa arquitetura de conectores foi criada para empresas, com um catálogo em rápido crescimento para sistemas como Salesforce, ServiceNow, HubSpot, Snowflake e muito mais. Além disso, como o Agentlang compila para Node.js (e é executado no navegador), você pode usar qualquer biblioteca JavaScript existente imediatamente.

* **Pronto para produção**: Por baixo dos panos, tudo é TypeScript moderno — tipagem forte, ferramentas, testes e fluxos de trabalho compatíveis com CI/CD — construído para confiabilidade, governança e escala de nível empresarial.

O Agentlang apresenta duas inovações fundamentais: [Agentic Reliability Modeling](#-agentic-reliability-modeling) e [AgentLang Ontology](#agentlang-ontology)

<table>
    <tr>
        <td valign="top">
          <div>
          <b>Agentic Reliability Modeling</b>
          <ul>
<li> Agentes de IA de primeira classe </li>
<li> Flows </li>
<li> Decisions </li>
<li> Directives </li>
<li> Scenarios </li>
<li> Glossário </li>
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
<li> Modelo de Dados </li>
<li> CRUD autogerado </li>
<li> Eventos & Fluxos de trabalho </li>
<li> RBAC Declarativo </li>
<li> UI autogerada </li>
          </ul>
            <img width="441" height="1">
          </div>
        </td>
    </tr>
</table>

<div align="center">

## 🎯 Agentic Reliability Modeling

</div>

### Crie Agentes de IA que realmente funcionam!

Crie **equipes de Agentes de IA confiáveis** que seguem de perto os processos da sua organização, enquanto se adaptam a novos cenários. Os agentes colaboram entre si e com humanos para lidar com tarefas complexas, demoradas e monótonas e entregar resultados!

Depender apenas de instruções para agentes é receita para o fracasso. A linguagem natural é elegante, mas ambígua — forçando-nos a ficar presos em um ciclo interminável de ajustes de prompts para atingir nosso objetivo. O Agentlang oferece **a estrutura na medida certa** para complementar as instruções em linguagem natural e modelar vários aspectos dos seus agentes — sem ambiguidades, mas ainda sem esforço — para torná-los confiáveis.

### Um Exemplo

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


### ✨ Agentes de IA de Primeira Classe

Agentes e muitos conceitos que os agentes utilizam são construções nativas da linguagem.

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

Flows são centrais para a modelagem de confiabilidade do Agentlang. Defina seus processos de negócios usando uma sintaxe de fluxo intuitiva — os fluxos orientam (não impõem rigidamente) o comportamento de um agente de perto. O runtime adaptativo do Agentlang os executará, adaptando dinamicamente o fluxo de execução conforme necessário.

Cada etapa do fluxo pode ser um agente ou uma ferramenta (workflow).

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

Um agente que toma uma decisão para ramificação em um fluxo pode ser expresso como uma **tabela de decisão** de expressões `case`. Cada `case` especifica uma condição como texto puro ou uma expressão lógica. A consequência de um `case` será uma tag que informa ao avaliador de fluxo para qual nó ramificar.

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

As condições `case` também podem ser escritas como expressões lógicas:

```typescript
   case (carType == "SUV" and segment == "luxury") {
      LuxurySUV
   }

   case (carType == "SUV") {
      EconomySUV
   }

```

Conforme o fluxo é executado, um agente especializado em avaliar tabelas de decisão será invocado para o nó `classifyOrder`. A tag retornada por esse agente será usada para selecionar o nó `orderEconomySUV` ou `orderLuxurySUV` do fluxo.

### Directives

**Directives** aprimoram a capacidade de tomada de decisão dos agentes, fornecendo ações precisas a serem tomadas sob condições específicas.

```typescript
agent salaryHikeAgent {
    role "hr_manager",
    instruction "Give an employee a salary-hike based on his/her sales performance",
    tools acme/employee
}

directive salaryHikeAgent.hike5p { if ("employee sales exceeded 5000") { "Give a salary hike of 5 percent" }}
directive salaryHikeAgent.hike2p { if ("sales is more than 2000 but less than 5000") { "hike salary by 2 percent" }}
```

Conforme o `salaryHikeAgent` tenta calcular o aumento salarial de um determinado funcionário, as directives o orientarão a tomar uma decisão mais precisa com base em condições específicas.

### Scenarios

**Scenarios** fornecem aos agentes exemplos concretos de solicitações de usuários e suas respectivas respostas de LLM.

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

Aqui, o cenário fornecido ajuda o agente a tomar uma ação bem especificada no caso de um funcionário ser considerado "outperformed" (desempenho acima do esperado).

### Glossário

**Glossários** ajudam o agente a compreender o significado do vocabulário específico de domínio que o usuário pode usar ao interagir com o agente.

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

Os recursos sofisticados de modelagem do Agentlang permitem projetar o esquema de dados, os fluxos de trabalho e as construções de controle de acesso da sua aplicação de forma declarativa. Os agentes podem trabalhar diretamente com essa ontologia e gerar fluxos de trabalho de negócios dinamicamente, transformando sua aplicação em um sistema vivo que se adapta constantemente a novos requisitos e demandas.

Esta aplicação simples de blog demonstra os poderosos recursos de modelagem de dados e integração de agentes do Agentlang.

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

Entidades como `Post`, `Comment` e `Category` definem um esquema de domínio claro conectado por relacionamentos declarativos, como `contains` e `between`. Regras de acesso, como a anotação `@rbac` em postagens, mostram como políticas podem ser incorporadas diretamente ao próprio modelo.

O que torna esse modelo especial é a naturalidade com que um agente pode interagir com ele — por exemplo, o agente `postEditor` pode criar novas postagens diretamente usando a entidade `Post` como ferramenta. Esse forte acoplamento entre esquema e lógica de agente permite que a automação inteligente opere com segurança e previsibilidade dentro de uma estrutura de dados organizada.

Para começar a usar a Agentlang Ontology, consulte o [Tutorial do Agentlang](https://docs.fractl.io/app) ou explore as seguintes aplicações de exemplo:

 * [Car Dealership](https://github.com/agentlang-ai/agentlang/tree/main/example/car_dealership)
 * [Customer Support System](https://github.com/agentlang-ai/agentlang/tree/main/example/customer_support_system)

## 🚀 Primeiros Passos

### Instalação

Instale a CLI do Agentlang globalmente usando npm:

```shell
npm i -g @agentlang/cli
```

### Executando Aplicações Agentlang

```shell
# switch to example directory where package.json is located
cd example/blog

# Parse and validate an Agentlang file present in that directory
agent parseAndValidate blog.al

# Run the app
agent run
```

## 🔌 Servidor MCP

O Agentlang pode servir os eventos `@public` da sua aplicação como ferramentas de um servidor [Model Context Protocol](https://modelcontextprotocol.io), para que qualquer cliente MCP (Claude, Cursor, VS Code, Codex, ...) possa chamá-los.

### 1. Marcar eventos como ferramentas

```agentlang
@public event CreateTask {
    id Int,
    title String,
    @meta {"mcp": true, "documentation": "Creates a task."}
}
```

A ferramenta é chamada `<Module>_<Event>` (por ex., `Todo_CreateTask`), sua descrição vem de `documentation` e seu esquema de entrada vem dos atributos do evento.

### 2. Habilitar o endpoint HTTP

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

Os clientes conectam-se a `http://<host>:<port>/mcp` (Streamable HTTP). As chamadas de ferramentas passam pela mesma autenticação e RBAC que o endpoint REST do evento: envie o cabeçalho usual `Authorization: Bearer <token>`.

### 3. Ou servir via stdio

```shell
AGENTLANG_MCP_TOKEN=<token> agentlang mcp <app-dir>
```

`AGENTLANG_MCP_TOKEN` só é necessário quando a autenticação está habilitada.

## ⚠️ Mensagens de Erro Personalizadas

O Agentlang mapeia falhas de banco de dados e de runtime para códigos de erro estáveis (por ex., `AL_DB_UNIQUE_VIOLATION`, que é retornado como HTTP `409`). Você pode substituir a mensagem retornada para qualquer código pelo seu próprio texto, seja globalmente ou por entidade. Consulte [docs/error-codes.md](docs/error-codes.md) para obter a lista completa de códigos e seus significados.

### 1. Habilitar o recurso

Na configuração da sua aplicação, ative as mensagens de erro personalizadas:

```jsonc
{
  "customErrorMessages": { "enabled": true }
}
```

Quando desabilitado, a mensagem padrão integrada é sempre retornada.

### 2. Adicionar uma substituição

Mensagens personalizadas são armazenadas na entidade de sistema `agentlang/errorMessage`, que possui três campos:

| Campo | Descrição |
| --------- | -------------------------------------------------------------------------------------------- |
| `target` | `"*"` para uma substituição universal (apenas por código) ou `"Module/Entry"` para uma específica de entidade. |
| `code` | O código de erro a ser substituído, por ex., `"AL_DB_UNIQUE_VIOLATION"`. |
| `message` | A mensagem substituta. Pode conter os marcadores `{{code}}` e `{{message}}`. |

Uma substituição específica de entidade (`Module/Entry`) tem prioridade sobre uma universal (`*`) para o mesmo código. O campo `id` é gerado automaticamente, portanto, omita-o.

Você pode criar um registro de dentro do Agentlang:

```
{agentlang/errorMessage {target "*", code "AL_DB_UNIQUE_VIOLATION", message "A record with this value already exists."}}
```

Ou via HTTP — as entidades são expostas em `POST /<module>/<entity>`:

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

Os marcadores `{{code}}` e `{{message}}` são substituídos pelo código de erro de runtime e pela mensagem original no momento da resolução, por ex., `"Duplicate value ({{code}}): {{message}}"`. A substituição altera apenas o texto do corpo da resposta; o status HTTP do código (por ex., `409` para `AL_DB_UNIQUE_VIOLATION`) permanece inalterado.

## 👨‍💻 Desenvolvimento

Para colaboradores que desejam compilar e desenvolver o próprio Agentlang:

### Configuração

```shell
# Install dependencies
npm install

OR

# Install pnpm: https://pnpm.io/installation
# Use pnpm
pnpm install
```
**Nota**: Se o pnpm exibir avisos de script de compilação, execute `pnpm approve-builds` e aprove esbuild e sqlite3.

### ⚡ Compilação

```shell
# Generate parser and build
npm run langium:generate
npm run build
```

### ⚡ Testes

```shell
# Run all tests
npm test

# Run tests with verbose output
npm run test:verbose
```

### Executar a partir do código-fonte

```shell
# Parse and validate an Agentlang file
node ./bin/cli.js parseAndValidate example/blog/blog.al

# Run a specific app
node ./bin/cli.js run example/blog
```

### Qualidade de Código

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

### Modo Watch

```shell
# Watch for changes and rebuild
npm run watch
```
