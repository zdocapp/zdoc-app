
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
      <h1>Agentlang — надежные корпоративные ИИ-агенты</h1>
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

Agentlang — это декларативный DSL (на базе TypeScript) для создания ИИ-агентов и полнофункциональных агентных приложений. С помощью Agentlang вы определяете, версионируете, запускаете, наставляете и контролируете команды ИИ-агентов вместе с необходимой им инфраструктурой приложения: моделью данных, рабочими процессами, RBAC, интеграциями и пользовательским интерфейсом. Мы называем этот подход — объединение разработки ИИ-агентов и разработки приложений в единую целостную дисциплину — Team-as-Code (наша вариация IaC).

* **Для разработчиков и не-разработчиков:** Пишите код и занимайтесь вайб-кодингом в своей IDE, сосредоточившись на бизнес-логике приложения, а не на связующем коде. Либо создавайте, запускайте, наставляйте и контролируйте свою ИИ-команду в Studio — нашем визуальном конструкторе (скоро выйдет). Переключайтесь между этими двумя режимами без усилий.

* **Надежные интеграции:** Среда выполнения Agentlang поставляется со встроенными интеграциями для LLM, баз данных, векторных БД и провайдеров аутентификации. Наша архитектура коннекторов создана для корпоративного сектора и включает быстро растущий каталог для таких систем, как Salesforce, ServiceNow, HubSpot, Snowflake и других. Кроме того, поскольку Agentlang компилируется в Node.js (и работает в браузере), вы можете сразу использовать любую существующую библиотеку JavaScript.

* **Готовность к продакшну**: Под капотом — современный TypeScript: строгая типизация, инструментарий, тестирование и удобные для CI/CD рабочие процессы, созданные для корпоративной надежности, управляемости и масштабируемости.

Agentlang представляет две основополагающие инновации: [Agentic Reliability Modeling](#-agentic-reliability-modeling) и [AgentLang Ontology](#agentlang-ontology)

<table>
    <tr>
        <td valign="top">
          <div>
          <b>Agentic Reliability Modeling</b>
          <ul>
<li> ИИ-агенты первого класса </li>
<li> Flows </li>
<li> Decisions </li>
<li> Directives </li>
<li> Scenarios </li>
<li> Глоссарий </li>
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
<li> Модель данных </li>
<li> Автогенерация CRUD </li>
<li> События и рабочие процессы </li>
<li> Декларативный RBAC </li>
<li> Автогенерация UI </li>
          </ul>
            <img width="441" height="1">
          </div>
        </td>
    </tr>
</table>

<div align="center">

## 🎯 Agentic Reliability Modeling

</div>

### Создавайте ИИ-агентов, которые действительно работают!

Создавайте **команды надежных ИИ-агентов**, которые точно следуют процессам вашей организации и одновременно адаптируются к новым сценариям. Агенты взаимодействуют друг с другом и с людьми, чтобы справляться со сложными, трудоемкими и монотонными задачами и доводить работу до конца!

Полагаться исключительно на текстовые инструкции для агентов — верный путь к провалу. Естественный язык красив, но неоднозначен, из-за чего мы застреваем в бесконечном цикле подбора промптов для достижения цели. Agentlang предлагает **ровно столько структуры**, сколько нужно для дополнения инструкций на естественном языке и однозначного, но при этом легкого моделирования различных аспектов ваших агентов, чтобы сделать их надежными.

### Пример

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


### ✨ ИИ-агенты первого класса

Агенты и многие используемые ими концепции являются встроенными языковыми конструкциями.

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

Flows занимают центральное место в моделировании надежности Agentlang. Определяйте бизнес-процессы с помощью интуитивно понятного синтаксиса потоков — flows направляют (но не сковывают жестко) поведение агента. Адаптивная среда выполнения Agentlang будет исполнять их, динамически подстраивая поток выполнения по мере необходимости.

Каждый шаг в потоке может быть агентом или инструментом (рабочим процессом).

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

Агент, принимающий решение о ветвлении в потоке, может быть выражен как **таблица решений** из выражений `case`. Каждый `case` задает условие в виде обычного текста или логического выражения. Результатом `case` становится тег, который сообщает обработчику потока, к какому узлу перейти.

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

Условия `case` также можно записывать в виде логических выражений:

```typescript
   case (carType == "SUV" and segment == "luxury") {
      LuxurySUV
   }

   case (carType == "SUV") {
      EconomySUV
   }

```

Во время выполнения потока для узла `classifyOrder` будет вызван агент, специализирующийся на оценке таблиц решений. Тег, возвращенный этим агентом, будет использован для выбора узла `orderEconomySUV` или `orderLuxurySUV` в потоке.

### Directives

**Directives** расширяют возможности принятия решений агентами, задавая точные действия, которые необходимо предпринять при определенных условиях.

```typescript
agent salaryHikeAgent {
    role "hr_manager",
    instruction "Give an employee a salary-hike based on his/her sales performance",
    tools acme/employee
}

directive salaryHikeAgent.hike5p { if ("employee sales exceeded 5000") { "Give a salary hike of 5 percent" }}
directive salaryHikeAgent.hike2p { if ("sales is more than 2000 but less than 5000") { "hike salary by 2 percent" }}
```

Когда `salaryHikeAgent` пытается рассчитать повышение зарплаты для конкретного сотрудника, директивы помогут ему принять более точное решение на основе заданных условий.

### Scenarios

**Scenarios** предоставляют агентам конкретные примеры пользовательских запросов и соответствующих им ответов LLM.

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

Здесь приведенный сценарий помогает агенту выполнить четко определенное действие в случае, если считается, что сотрудник показал выдающийся результат («outperformed»).

### Глоссарий

**Глоссарии** помогают агенту понимать значение предметно-ориентированной лексики, которую пользователь может использовать при взаимодействии с агентом.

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

Продвинутые возможности моделирования Agentlang позволяют декларативно проектировать схему данных, рабочие процессы и конструкции контроля доступа вашего приложения. Агенты могут работать напрямую с этой онтологией и динамически генерировать бизнес-процессы, превращая ваше приложение в живую систему, которая постоянно адаптируется к новым требованиям и запросам.

Это простое блоговое приложение демонстрирует мощные возможности моделирования данных и интеграции агентов в Agentlang.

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

Сущности, такие как `Post`, `Comment` и `Category`, определяют четкую схему предметной области, связанную декларативными отношениями, такими как `contains` и `between`. Правила доступа, например аннотация `@rbac` для записей, показывают, как политики могут быть встроены непосредственно в саму модель.

Особенность этой модели заключается в том, насколько органично с ней может взаимодействовать агент — например, агент `postEditor` может напрямую создавать новые публикации, используя сущность `Post` как инструмент. Такая тесная связь между схемой и логикой агента позволяет интеллектуальной автоматизации работать безопасно и предсказуемо в рамках структурированной модели данных.

Чтобы начать работу с Agentlang Ontology, ознакомьтесь с [Руководством по Agentlang](https://docs.fractl.io/app) или изучите следующие примеры приложений:

 * [Car Dealership](https://github.com/agentlang-ai/agentlang/tree/main/example/car_dealership)
 * [Customer Support System](https://github.com/agentlang-ai/agentlang/tree/main/example/customer_support_system)

## 🚀 Начало работы

### Установка

Установите Agentlang CLI глобально с помощью npm:

```shell
npm i -g @agentlang/cli
```

### Запуск приложений Agentlang

```shell
# switch to example directory where package.json is located
cd example/blog

# Parse and validate an Agentlang file present in that directory
agent parseAndValidate blog.al

# Run the app
agent run
```

## 🔌 Сервер MCP

Agentlang может предоставлять `@public` события вашего приложения в виде инструментов сервера [Model Context Protocol](https://modelcontextprotocol.io), чтобы любой MCP-клиент (Claude, Cursor, VS Code, Codex, ...) мог их вызывать.

### 1. Отметьте события как инструменты

```agentlang
@public event CreateTask {
    id Int,
    title String,
    @meta {"mcp": true, "documentation": "Creates a task."}
}
```

Инструмент получает имя `<Module>_<Event>` (например, `Todo_CreateTask`), его описание берется из `documentation`, а входная схема — из атрибутов события.

### 2. Включите HTTP-эндпоинт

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

Клиенты подключаются к `http://<host>:<port>/mcp` (Streamable HTTP). Вызовы инструментов проходят через ту же аутентификацию и RBAC, что и REST-эндпоинт события: отправляйте обычный заголовок `Authorization: Bearer <token>`.

### 3. Или обслуживайте через stdio

```shell
AGENTLANG_MCP_TOKEN=<token> agentlang mcp <app-dir>
```

`AGENTLANG_MCP_TOKEN` требуется только при включенной аутентификации.

## ⚠️ Пользовательские сообщения об ошибках

Agentlang сопоставляет сбои базы данных и среды выполнения со стабильными кодами ошибок (например, `AL_DB_UNIQUE_VIOLATION`, который возвращается как HTTP `409`). Вы можете переопределить сообщение, возвращаемое для любого кода, собственным текстом — глобально или для конкретной сущности. Полный список кодов и их значений см. в [docs/error-codes.md](docs/error-codes.md).

### 1. Включите функцию

В конфигурации приложения включите пользовательские сообщения об ошибках:

```jsonc
{
  "customErrorMessages": { "enabled": true }
}
```

Когда функция отключена, всегда возвращается встроенное сообщение по умолчанию.

### 2. Добавьте переопределение

Пользовательские сообщения хранятся в системной сущности `agentlang/errorMessage`, которая имеет три поля:

| Поле | Описание |
| --------- | -------------------------------------------------------------------------------------------- |
| `target` | `"*"` для универсального переопределения (только по коду) или `"Module/Entry"` для переопределения конкретной сущности. |
| `code` | Код ошибки для переопределения, например `"AL_DB_UNIQUE_VIOLATION"`. |
| `message` | Замещающее сообщение. Может содержать заполнители `{{code}}` и `{{message}}`. |

Переопределение для конкретной сущности (`Module/Entry`) имеет приоритет над универсальным (`*`) для того же кода. Поле `id` генерируется автоматически, поэтому опустите его.

Вы можете создать запись изнутри Agentlang:

```
{agentlang/errorMessage {target "*", code "AL_DB_UNIQUE_VIOLATION", message "A record with this value already exists."}}
```

Или по HTTP — сущности доступны по адресу `POST /<module>/<entity>`:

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

Заполнители `{{code}}` и `{{message}}` при разрешении заменяются на код ошибки времени выполнения и исходное сообщение, например `"Duplicate value ({{code}}): {{message}}"`. Переопределение изменяет только текст тела ответа; HTTP-статус для кода (например, `409` для `AL_DB_UNIQUE_VIOLATION`) остается прежним.

## 👨‍💻 Разработка

Для участников, которые хотят собирать и разрабатывать сам Agentlang:

### Настройка

```shell
# Install dependencies
npm install

OR

# Install pnpm: https://pnpm.io/installation
# Use pnpm
pnpm install
```
**Примечание**: Если pnpm показывает предупреждения о скриптах сборки, выполните `pnpm approve-builds` и одобрите esbuild и sqlite3.

### ⚡ Сборка

```shell
# Generate parser and build
npm run langium:generate
npm run build
```

### ⚡ Тестирование

```shell
# Run all tests
npm test

# Run tests with verbose output
npm run test:verbose
```

### Запуск из исходников

```shell
# Parse and validate an Agentlang file
node ./bin/cli.js parseAndValidate example/blog/blog.al

# Run a specific app
node ./bin/cli.js run example/blog
```

### Качество кода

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

### Режим наблюдения (Watch)

```shell
# Watch for changes and rebuild
npm run watch
```
