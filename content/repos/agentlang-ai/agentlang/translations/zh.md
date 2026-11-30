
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
      <h1>Agentlang - 可靠的企业级 AI 智能体</h1>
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

Agentlang 是一种声明式 DSL（基于 TypeScript 构建），用于创建 AI 智能体（AI Agents）和全栈智能体应用（Agentic Apps）。借助 Agentlang，您可以定义、版本化管理、运行、指导和监控 AI 智能体团队及其所需的应用基础设施：数据模型、工作流、RBAC、集成和 UI。我们将这种把 AI 智能体开发与应用开发融合为单一连贯学科的方法称为 Team-as-Code（我们对 IaC 的致敬与演进）。

* **面向开发者与非开发者：** 在您的 IDE 中编写代码或进行 Vibe Coding，专注于应用的业务逻辑而非繁琐的胶水连接。您也可以在 Studio——我们的可视化构建器（即将推出）中构建、运行、指导和监控您的 AI 团队，并在两种模式之间无缝切换。

* **强大的集成能力：** Agentlang 运行时内置了对 LLM、数据库、向量数据库和身份验证提供商的原生集成。我们的连接器架构专为企业打造，拥有快速增长的系统目录，涵盖 Salesforce、ServiceNow、HubSpot、Snowflake 等。此外，由于 Agentlang 编译为 Node.js（并可在浏览器中运行），您可以开箱即用任何现有的 JavaScript 库。

* **生产级品质**：底层完全采用现代 TypeScript——具备强类型、完善的工具链、测试能力以及对 CI/CD 友好的工作流——专为企业级可靠性、治理与规模化而构建。

Agentlang 引入了两项基础性创新：[Agentic Reliability Modeling](#-agentic-reliability-modeling) 和 [AgentLang Ontology](#agentlang-ontology)

<table>
    <tr>
        <td valign="top">
          <div>
          <b>Agentic Reliability Modeling</b>
          <ul>
<li> 一等公民 AI 智能体 </li>
<li> Flows </li>
<li> Decisions </li>
<li> Directives </li>
<li> Scenarios </li>
<li> 术语表（Glossary） </li>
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
<li> 数据模型 </li>
<li> 自动生成 CRUD </li>
<li> 事件与工作流 </li>
<li> 声明式 RBAC </li>
<li> 自动生成 UI </li>
          </ul>
            <img width="441" height="1">
          </div>
        </td>
    </tr>
</table>

<div align="center">

## 🎯 Agentic Reliability Modeling

</div>

### 构建真正可用的 AI 智能体！

构建**可靠的 AI 智能体团队**，在严格遵循组织流程的同时适应新场景。智能体之间以及智能体与人类相互协作，处理复杂、耗时、单调的任务并高效完成工作！

仅仅依赖给智能体的指令注定会失败。自然语言虽然优美，却充满歧义——这迫使我们陷入无休止的提示词微调循环中以期达成目标。Agentlang 提供了**恰到好处的结构**来增强自然语言指令，以清晰无歧义且轻松的方式对智能体的各个方面进行建模，从而确保其可靠性。

### 示例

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


### ✨ 一等公民 AI 智能体

智能体以及智能体所使用的诸多概念都是语言内置的一等结构。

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

Flows 是 Agentlang 可靠性建模的核心。使用直观的流程语法定义您的业务流程——flows 会紧密引导（而非死板强制）智能体的行为。Agentlang 的自适应运行时会执行这些流程，并根据需要动态调整执行流。

流程中的每一步都可以是一个智能体或一个工具（工作流）。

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

在流程中负责分支决策的智能体可以表示为由 `case` 表达式构成的**决策表**。每个 `case` 可以用纯文本或逻辑表达式指定条件。`case` 的结果是一个标签，用于告诉流程求值器应当分支到哪个节点。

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

`case` 条件也可以写成逻辑表达式：

```typescript
   case (carType == "SUV" and segment == "luxury") {
      LuxurySUV
   }

   case (carType == "SUV") {
      EconomySUV
   }

```

当流程执行到 `classifyOrder` 节点时，会调用专门负责评估决策表的智能体。该智能体返回的标签将用于选择流程中的 `orderEconomySUV` 或 `orderLuxurySUV` 节点。

### Directives

**Directives** 通过提供在特定条件下应采取的精确操作，增强智能体的决策能力。

```typescript
agent salaryHikeAgent {
    role "hr_manager",
    instruction "Give an employee a salary-hike based on his/her sales performance",
    tools acme/employee
}

directive salaryHikeAgent.hike5p { if ("employee sales exceeded 5000") { "Give a salary hike of 5 percent" }}
directive salaryHikeAgent.hike2p { if ("sales is more than 2000 but less than 5000") { "hike salary by 2 percent" }}
```

当 `salaryHikeAgent` 尝试计算某位员工的加薪幅度时，directives 会引导它根据具体条件做出更准确的决策。

### Scenarios

**Scenarios** 为智能体提供用户请求及其对应 LLM 响应的具体示例。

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

在这里，所提供的场景帮助智能体在员工被认定为“表现卓越（outperformed）”时采取明确指定的操作。

### 术语表（Glossary）

**术语表**帮助智能体理解用户在与智能体交互时可能使用的特定领域词汇的含义。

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

Agentlang 强大的建模能力使您可以以声明式方式设计应用的数据模式、工作流和访问控制结构。智能体可以直接基于该本体工作并动态生成业务工作流，使您的应用成为一个能够不断适应新需求与新挑战的鲜活系统。

这个简单的博客应用展示了 Agentlang 强大的数据建模与智能体集成能力。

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

诸如 `Post`、`Comment` 和 `Category` 等实体定义了清晰的领域模式，并通过 `contains` 和 `between` 等声明式关系相互连接。诸如文章上的 `@rbac` 注解等访问规则展示了如何将策略直接内置到模型本身之中。

该模型的独特之处在于智能体能够如此无缝地与之交互——例如，`postEditor` 智能体可以直接将 `Post` 实体作为工具来创建新文章。模式与智能体逻辑之间的这种紧密耦合，使智能自动化能够在结构化数据框架内安全且可预测地运行。

要开始使用 Agentlang Ontology，请参阅 [Agentlang 教程](https://docs.fractl.io/app) 或探索以下示例应用：

 * [Car Dealership](https://github.com/agentlang-ai/agentlang/tree/main/example/car_dealership)
 * [Customer Support System](https://github.com/agentlang-ai/agentlang/tree/main/example/customer_support_system)

## 🚀 快速开始

### 安装

使用 npm 全局安装 Agentlang CLI：

```shell
npm i -g @agentlang/cli
```

### 运行 Agentlang 应用

```shell
# switch to example directory where package.json is located
cd example/blog

# Parse and validate an Agentlang file present in that directory
agent parseAndValidate blog.al

# Run the app
agent run
```

## 🔌 MCP 服务器

Agentlang 可以将您应用的 `@public` 事件作为 [Model Context Protocol](https://modelcontextprotocol.io) 服务器的工具对外提供，使任何 MCP 客户端（Claude、Cursor、VS Code、Codex 等）都能调用它们。

### 1. 将事件标记为工具

```agentlang
@public event CreateTask {
    id Int,
    title String,
    @meta {"mcp": true, "documentation": "Creates a task."}
}
```

工具名称为 `<Module>_<Event>`（例如 `Todo_CreateTask`），其描述来自 `documentation`，输入模式来自事件的属性。

### 2. 启用 HTTP 端点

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

客户端连接到 `http://<host>:<port>/mcp`（Streamable HTTP）。工具调用会经过与事件 REST 端点相同的身份验证和 RBAC：发送常规的 `Authorization: Bearer <token>` 请求头即可。

### 3. 或通过 stdio 提供服务

```shell
AGENTLANG_MCP_TOKEN=<token> agentlang mcp <app-dir>
```

仅在启用身份验证时才需要 `AGENTLANG_MCP_TOKEN`。

## ⚠️ 自定义错误消息

Agentlang 将数据库和运行时故障映射为稳定的错误代码（例如 `AL_DB_UNIQUE_VIOLATION`，对应返回 HTTP `409`）。您可以用自己的文本覆盖任何代码返回的消息，支持全局覆盖或按实体覆盖。有关完整的代码列表及其含义，请参阅 [docs/error-codes.md](docs/error-codes.md)。

### 1. 启用该功能

在应用配置中开启自定义错误消息：

```jsonc
{
  "customErrorMessages": { "enabled": true }
}
```

禁用时，始终返回内置的默认消息。

### 2. 添加覆盖规则

自定义消息存储在系统实体 `agentlang/errorMessage` 中，它包含三个字段：

| 字段 | 说明 |
| --------- | -------------------------------------------------------------------------------------------- |
| `target` | `"*"` 表示全局（仅按代码）覆盖，或 `"Module/Entry"` 表示针对特定实体的覆盖。 |
| `code` | 要覆盖的错误代码，例如 `"AL_DB_UNIQUE_VIOLATION"`。 |
| `message` | 替换消息。可包含 `{{code}}` 和 `{{message}}` 占位符。 |

对于同一错误代码，特定实体覆盖（`Module/Entry`）优先于全局覆盖（`*`）。`id` 字段会自动生成，请勿填写。

您可以在 Agentlang 内部创建一条记录：

```
{agentlang/errorMessage {target "*", code "AL_DB_UNIQUE_VIOLATION", message "A record with this value already exists."}}
```

或者通过 HTTP 创建——实体暴露在 `POST /<module>/<entity>`：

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

`{{code}}` 和 `{{message}}` 占位符会在解析时替换为运行时错误代码和原始消息，例如 `"Duplicate value ({{code}}): {{message}}"`。覆盖仅更改响应正文文本；该错误代码对应的 HTTP 状态码（例如 `AL_DB_UNIQUE_VIOLATION` 对应的 `409`）保持不变。

## 👨‍💻 开发

适用于希望构建和开发 Agentlang 本身的贡献者：

### 环境配置

```shell
# Install dependencies
npm install

OR

# Install pnpm: https://pnpm.io/installation
# Use pnpm
pnpm install
```
**注意**：如果 pnpm 显示构建脚本警告，请运行 `pnpm approve-builds` 并批准 esbuild 和 sqlite3。

### ⚡ 构建

```shell
# Generate parser and build
npm run langium:generate
npm run build
```

### ⚡ 测试

```shell
# Run all tests
npm test

# Run tests with verbose output
npm run test:verbose
```

### 从源码运行

```shell
# Parse and validate an Agentlang file
node ./bin/cli.js parseAndValidate example/blog/blog.al

# Run a specific app
node ./bin/cli.js run example/blog
```

### 代码质量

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

### 监听模式（Watch Mode）

```shell
# Watch for changes and rebuild
npm run watch
```
