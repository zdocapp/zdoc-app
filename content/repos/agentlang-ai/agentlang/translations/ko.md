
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
      <h1>Agentlang - 신뢰할 수 있는 엔터프라이즈 AI 에이전트</h1>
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

Agentlang은 AI 에이전트와 풀스택 에이전틱 앱을 구축하기 위한 선언형 DSL(TypeScript 기반)입니다. Agentlang을 사용하면 AI 에이전트 팀과 이에 필요한 앱 인프라(데이터 모델, 워크플로, RBAC, 통합, UI)를 정의, 버전 관리, 실행, 멘토링 및 모니터링할 수 있습니다. AI 에이전트 개발과 앱 개발을 하나의 일관된 분야로 통합하는 이 접근 방식을 우리는 Team-as-Code(IaC에서 착안한 명칭)라고 부릅니다.

* **개발자와 비개발자 모두를 위해:** IDE에서 코딩 및 바이브 코딩을 하며 연결 작업이 아닌 앱의 비즈니스 로직에 집중하세요. 또는 비주얼 빌더인 Studio(출시 예정)에서 AI 팀을 구축, 실행, 멘토링 및 모니터링할 수도 있습니다. 두 모드 간에 원활하게 전환할 수 있습니다.

* **강력한 통합:** Agentlang 런타임에는 LLM, 데이터베이스, 벡터 DB, 인증 공급자를 위한 네이티브 통합이 기본으로 포함되어 있습니다. 커넥터 아키텍처는 엔터프라이즈를 위해 설계되었으며 Salesforce, ServiceNow, HubSpot, Snowflake 등 다양한 시스템용 카탈로그가 빠르게 확장되고 있습니다. 또한 Agentlang은 Node.js로 컴파일되므로(그리고 브라우저에서도 실행되므로) 기존의 모든 JavaScript 라이브러리를 즉시 사용할 수 있습니다.

* **프로덕션급**: 내부적으로는 모두 최신 TypeScript로 구동되며, 강력한 타이핑, 도구, 테스트 및 CI/CD 친화적인 워크플로를 통해 엔터프라이즈급 신뢰성, 거버넌스 및 확장성을 제공합니다.

Agentlang은 두 가지 핵심 혁신을 도입했습니다: [Agentic Reliability Modeling](#-agentic-reliability-modeling) 과 [AgentLang Ontology](#agentlang-ontology)

<table>
    <tr>
        <td valign="top">
          <div>
          <b>Agentic Reliability Modeling</b>
          <ul>
<li> 일급(First-class) AI 에이전트 </li>
<li> Flows </li>
<li> Decisions </li>
<li> Directives </li>
<li> Scenarios </li>
<li> 용어집(Glossary) </li>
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
<li> 데이터 모델 </li>
<li> CRUD 자동 생성 </li>
<li> 이벤트 및 워크플로 </li>
<li> 선언형 RBAC </li>
<li> UI 자동 생성 </li>
          </ul>
            <img width="441" height="1">
          </div>
        </td>
    </tr>
</table>

<div align="center">

## 🎯 Agentic Reliability Modeling

</div>

### 실제로 작동하는 AI 에이전트를 구축하세요!

새로운 시나리오에 적응하면서도 조직의 프로세스를 충실히 따르는 **신뢰할 수 있는 AI 에이전트 팀**을 구축하세요. 에이전트들은 서로 및 인간과 협업하여 복잡하고 시간이 많이 걸리며 단조로운 작업을 처리하고 일을 완수합니다!

에이전트에 대한 지침에만 의존하는 것은 실패의 지름길입니다. 자연어는 아름답지만 모호하여 목표를 달성하기 위해 끝없는 프롬프트 수정의 굴레에 갇히게 만듭니다. Agentlang은 자연어 지침을 보완할 **딱 알맞은 구조**를 제공하여 에이전트의 다양한 측면을 모호함 없이, 그러면서도 손쉽게 모델링해 신뢰성을 확보합니다.

### 예시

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


### ✨ 일급(First-class) AI 에이전트

에이전트와 에이전트가 사용하는 여러 개념은 내장된 언어 구문입니다.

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

Flows는 Agentlang 신뢰성 모델링의 핵심입니다. 직관적인 플로우 구문을 사용하여 비즈니스 프로세스를 정의하세요. 플로우는 에이전트의 동작을 강제하지 않으면서도 긴밀하게 안내합니다. Agentlang의 적응형 런타임이 이를 실행하며 필요에 따라 실행 흐름을 동적으로 조정합니다.

플로우의 각 단계는 에이전트 또는 도구(워크플로)가 될 수 있습니다.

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

플로우에서 분기 결정을 내리는 에이전트는 `case` 표현식의 **의사결정 테이블**로 표현할 수 있습니다. 각 `case` 는 순수 텍스트 또는 논리 표현식으로 조건을 지정합니다. `case` 의 결과는 플로우 평가기(flow-evaluator)에게 어느 노드로 분기할지 알려주는 태그가 됩니다.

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

`case` 조건은 논리 표현식으로도 작성할 수 있습니다:

```typescript
   case (carType == "SUV" and segment == "luxury") {
      LuxurySUV
   }

   case (carType == "SUV") {
      EconomySUV
   }

```

플로우가 실행되면 `classifyOrder` 노드에 대해 의사결정 테이블 평가를 전문으로 하는 에이전트가 호출됩니다. 이 에이전트가 반환한 태그는 플로우의 `orderEconomySUV` 또는 `orderLuxurySUV` 노드를 선택하는 데 사용됩니다.

### Directives

**Directives**는 특정 조건에서 수행해야 할 정확한 작업을 제공하여 에이전트의 의사결정 능력을 향상시킵니다.

```typescript
agent salaryHikeAgent {
    role "hr_manager",
    instruction "Give an employee a salary-hike based on his/her sales performance",
    tools acme/employee
}

directive salaryHikeAgent.hike5p { if ("employee sales exceeded 5000") { "Give a salary hike of 5 percent" }}
directive salaryHikeAgent.hike2p { if ("sales is more than 2000 but less than 5000") { "hike salary by 2 percent" }}
```

`salaryHikeAgent` 가 특정 직원의 급여 인상분을 계산하려고 할 때, directives는 특정 조건에 따라 더 정확한 결정을 내리도록 안내합니다.

### Scenarios

**Scenarios**는 에이전트에게 사용자 요청과 그에 해당하는 LLM 응답의 구체적인 예시를 제공합니다.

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

여기서 제공된 시나리오는 직원이 "outperformed(탁월한 성과)"로 평가된 경우 에이전트가 명확하게 지정된 조치를 취할 수 있도록 돕습니다.

### 용어집(Glossary)

**용어집**은 사용자가 에이전트와 상호작용할 때 사용할 수 있는 도메인 특화 어휘의 의미를 에이전트가 이해하도록 돕습니다.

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

Agentlang의 정교한 모델링 기능을 사용하면 애플리케이션의 데이터 스키마, 워크플로 및 접근 제어 구문을 선언형 방식으로 설계할 수 있습니다. 에이전트는 이 온톨로지와 직접 상호작용하여 비즈니스 워크플로를 동적으로 생성할 수 있으므로, 애플리케이션이 새로운 요구 사항과 수요에 끊임없이 적응하는 살아있는 시스템이 됩니다.

이 간단한 블로깅 애플리케이션은 Agentlang의 강력한 데이터 모델링 및 에이전트 통합 기능을 보여줍니다.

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

`Post`, `Comment`, `Category` 와 같은 엔티티는 `contains` 및 `between` 같은 선언형 관계를 통해 연결된 명확한 도메인 스키마를 정의합니다. 게시물에 적용된 `@rbac` 어노테이션과 같은 접근 규칙은 정책이 모델 자체에 직접 내장될 수 있음을 보여줍니다.

이 모델이 특별한 이유는 에이전트가 얼마나 원활하게 상호작용할 수 있는지에 있습니다. 예를 들어 `postEditor` 에이전트는 `Post` 엔티티를 도구로 사용하여 새 게시물을 직접 생성할 수 있습니다. 스키마와 에이전트 로직 간의 이러한 긴밀한 결합을 통해 지능형 자동화가 구조화된 데이터 프레임워크 내에서 안전하고 예측 가능하게 작동할 수 있습니다.

Agentlang Ontology를 시작하려면 [Agentlang 튜토리얼](https://docs.fractl.io/app)을 참고하거나 다음 예제 애플리케이션을 살펴보세요:

 * [Car Dealership](https://github.com/agentlang-ai/agentlang/tree/main/example/car_dealership)
 * [Customer Support System](https://github.com/agentlang-ai/agentlang/tree/main/example/customer_support_system)

## 🚀 시작하기

### 설치

npm을 사용하여 Agentlang CLI를 전역으로 설치합니다:

```shell
npm i -g @agentlang/cli
```

### Agentlang 애플리케이션 실행

```shell
# switch to example directory where package.json is located
cd example/blog

# Parse and validate an Agentlang file present in that directory
agent parseAndValidate blog.al

# Run the app
agent run
```

## 🔌 MCP 서버

Agentlang은 앱의 `@public` 이벤트를 [Model Context Protocol](https://modelcontextprotocol.io) 서버의 도구로 제공하여 모든 MCP 클라이언트(Claude, Cursor, VS Code, Codex 등)가 호출할 수 있게 합니다.

### 1. 이벤트를 도구로 표시

```agentlang
@public event CreateTask {
    id Int,
    title String,
    @meta {"mcp": true, "documentation": "Creates a task."}
}
```

도구 이름은 `<Module>_<Event>`(예: `Todo_CreateTask`)로 지정되며, 설명은 `documentation` 에서, 입력 스키마는 이벤트의 속성에서 가져옵니다.

### 2. HTTP 엔드포인트 활성화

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

클라이언트는 `http://<host>:<port>/mcp`(Streamable HTTP)에 연결합니다. 도구 호출은 이벤트의 REST 엔드포인트와 동일한 인증 및 RBAC를 거치므로 일반적인 `Authorization: Bearer <token>` 헤더를 전송하세요.

### 3. 또는 stdio를 통해 제공

```shell
AGENTLANG_MCP_TOKEN=<token> agentlang mcp <app-dir>
```

`AGENTLANG_MCP_TOKEN` 은 인증이 활성화된 경우에만 필요합니다.

## ⚠️ 사용자 정의 오류 메시지

Agentlang은 데이터베이스 및 런타임 오류를 안정적인 오류 코드(예: HTTP `409` 로 반환되는 `AL_DB_UNIQUE_VIOLATION`)에 매핑합니다. 전역 또는 엔티티별로 모든 코드에 대해 반환되는 메시지를 원하는 텍스트로 재정의할 수 있습니다. 전체 코드 목록과 의미는 [docs/error-codes.md](docs/error-codes.md) 를 참조하세요.

### 1. 기능 활성화

앱 구성에서 사용자 정의 오류 메시지를 켭니다:

```jsonc
{
  "customErrorMessages": { "enabled": true }
}
```

비활성화되어 있으면 항상 기본 내장 메시지가 반환됩니다.

### 2. 재정의(Override) 추가

사용자 정의 메시지는 세 개의 필드를 가진 `agentlang/errorMessage` 시스템 엔티티에 저장됩니다:

| 필드 | 설명 |
| --------- | -------------------------------------------------------------------------------------------- |
| `target` | 범용(코드 전용) 재정의의 경우 `"*"`, 엔티티별 재정의의 경우 `"Module/Entry"`. |
| `code` | 재정의할 오류 코드(예: `"AL_DB_UNIQUE_VIOLATION"`). |
| `message` | 대체 메시지. `{{code}}` 및 `{{message}}` 플레이스홀더를 포함할 수 있습니다. |

동일한 코드에 대해 엔티티별 재정의(`Module/Entry`)가 범용 재정의(`*`)보다 우선합니다. `id` 필드는 자동 생성되므로 생략하세요.

Agentlang 내부에서 레코드를 생성할 수 있습니다:

```
{agentlang/errorMessage {target "*", code "AL_DB_UNIQUE_VIOLATION", message "A record with this value already exists."}}
```

또는 HTTP를 통해 생성할 수 있습니다 — 엔티티는 `POST /<module>/<entity>` 에 노출됩니다:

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

`{{code}}` 및 `{{message}}` 플레이스홀더는 확인 시점에 런타임 오류 코드와 원래 메시지로 대체됩니다(예: `"Duplicate value ({{code}}): {{message}}"`). 재정의는 응답 본문 텍스트만 변경하며, 코드에 대한 HTTP 상태(예: `AL_DB_UNIQUE_VIOLATION` 의 경우 `409`)는 변경되지 않습니다.

## 👨‍💻 개발

Agentlang 자체를 빌드하고 개발하려는 기여자를 위한 안내입니다:

### 설정

```shell
# Install dependencies
npm install

OR

# Install pnpm: https://pnpm.io/installation
# Use pnpm
pnpm install
```
**참고**: pnpm에 빌드 스크립트 경고가 표시되면 `pnpm approve-builds` 를 실행하고 esbuild 및 sqlite3을 승인하세요.

### ⚡ 빌드

```shell
# Generate parser and build
npm run langium:generate
npm run build
```

### ⚡ 테스트

```shell
# Run all tests
npm test

# Run tests with verbose output
npm run test:verbose
```

### 소스에서 실행

```shell
# Parse and validate an Agentlang file
node ./bin/cli.js parseAndValidate example/blog/blog.al

# Run a specific app
node ./bin/cli.js run example/blog
```

### 코드 품질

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

### 감시(Watch) 모드

```shell
# Watch for changes and rebuild
npm run watch
```
