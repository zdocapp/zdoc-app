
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
      <h1>Agentlang - 信頼性の高いエンタープライズ AI エージェント</h1>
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

Agentlang は、AI エージェントやフルスタックのエージェンティックアプリを作成するための宣言型 DSL（TypeScript ベース）です。Agentlang を使えば、AI エージェントのチームとそれに必要なアプリインフラ（データモデル、ワークフロー、RBAC、連携、UI）を定義・バージョン管理・実行・指導・監視できます。AI エージェント開発とアプリ開発を1つの一貫した分野に統合するこのアプローチを、私たちは Team-as-Code（IaC をもじった名称）と呼んでいます。

* **開発者にも非開発者にも：** IDE でコーディングやバイブコーディングを行い、配線作業ではなくアプリのビジネスロジックに集中できます。あるいは、ビジュアルビルダーである Studio（近日公開）で AI チームを構築・実行・指導・監視することも可能です。2つのモードをシームレスに切り替えられます。

* **堅牢な連携機能：** Agentlang ランタイムには LLM、データベース、ベクトル DB、認証プロバイダー向けのネイティブ連携が標準搭載されています。コネクタアーキテクチャはエンタープライズ向けに構築されており、Salesforce、ServiceNow、HubSpot、Snowflake などのシステム向けカタログが急速に拡充しています。さらに、Agentlang は Node.js にコンパイルされ（ブラウザでも動作するため）、既存のあらゆる JavaScript ライブラリをそのまま利用できます。

* **本番環境対応**：内部はすべてモダンな TypeScript で構成されており、強力な型付け、ツール群、テスト、CI/CD フレンドリーなワークフローを備え、エンタープライズクラスの信頼性・ガバナンス・スケーラビリティを実現します。

Agentlang は 2つの基盤となるイノベーションを導入しています：[Agentic Reliability Modeling](#-agentic-reliability-modeling) と [AgentLang Ontology](#agentlang-ontology)

<table>
    <tr>
        <td valign="top">
          <div>
          <b>Agentic Reliability Modeling</b>
          <ul>
<li> ファーストクラスの AI エージェント </li>
<li> Flows </li>
<li> Decisions </li>
<li> Directives </li>
<li> Scenarios </li>
<li> 用語集（Glossary） </li>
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
<li> データモデル </li>
<li> CRUD 自動生成 </li>
<li> イベントとワークフロー </li>
<li> 宣言型 RBAC </li>
<li> UI 自動生成 </li>
          </ul>
            <img width="441" height="1">
          </div>
        </td>
    </tr>
</table>

<div align="center">

## 🎯 Agentic Reliability Modeling

</div>

### 実際に機能する AI エージェントを構築しよう！

組織のプロセスに忠実に従いながら、新しいシナリオにも適応する**信頼性の高い AI エージェントのチーム**を構築できます。エージェント同士や人間と協調し、複雑で時間のかかる単調なタスクを処理して業務を完了させます！

エージェントへの指示だけに頼るのは失敗のもとです。自然言語は美しい反面、曖昧さを含んでおり、目標達成のために終わりのないプロンプト調整のループに陥りがちです。Agentlang は自然言語による指示を補強する**過不足ない構造**を提供し、エージェントのさまざまな側面を曖昧さなく、かつ手軽にモデル化して信頼性を高めます。

### 例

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


### ✨ ファーストクラスの AI エージェント

エージェントおよびエージェントが使用する多くの概念は、組み込みの言語構造として用意されています。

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

Flows は Agentlang の信頼性モデリングの中核です。直感的なフロー構文を使用してビジネスプロセスを定義します。フローはエージェントの振る舞いを（強制ではなく）密接にガイドします。Agentlang の適応型ランタイムがこれらを実行し、必要に応じて実行フローを動的に適応させます。

フロー内の各ステップはエージェントまたはツール（ワークフロー）にすることができます。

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

フロー内で分岐の判断を行うエージェントは、`case` 式の**デシジョンテーブル**として表現できます。各 `case` は純粋なテキストまたは論理式として条件を指定します。`case` の結果は、フロー評価器にどのノードへ分岐すべきかを伝えるタグになります。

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

`case` 条件は論理式として記述することもできます：

```typescript
   case (carType == "SUV" and segment == "luxury") {
      LuxurySUV
   }

   case (carType == "SUV") {
      EconomySUV
   }

```

フローが実行されると、ノード `classifyOrder` に対してデシジョンテーブルの評価に特化したエージェントが呼び出されます。このエージェントが返したタグを使用して、フローの `orderEconomySUV` または `orderLuxurySUV` ノードが選択されます。

### Directives

**Directives** は、特定の条件下で取るべき正確なアクションを提供することで、エージェントの意思決定能力を強化します。

```typescript
agent salaryHikeAgent {
    role "hr_manager",
    instruction "Give an employee a salary-hike based on his/her sales performance",
    tools acme/employee
}

directive salaryHikeAgent.hike5p { if ("employee sales exceeded 5000") { "Give a salary hike of 5 percent" }}
directive salaryHikeAgent.hike2p { if ("sales is more than 2000 but less than 5000") { "hike salary by 2 percent" }}
```

`salaryHikeAgent` が特定の従業員の昇給額を計算しようとする際、Directives が特定の条件に基づいてより正確な判断を下すよう導きます。

### Scenarios

**Scenarios** は、ユーザーリクエストとそれに対応する LLM レスポンスの具体的な例をエージェントに提供します。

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

ここでは、提供されたシナリオにより、従業員が「outperformed（期待を上回る成果を出した）」と判断された場合に、エージェントが明確に定義されたアクションを実行できるようになります。

### 用語集（Glossary）

**用語集**は、ユーザーがエージェントと対話する際に使用するドメイン固有の語彙の意味をエージェントが理解するのに役立ちます。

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

Agentlang の高度なモデリング機能により、アプリケーションのデータスキーマ、ワークフロー、アクセス制御構造を宣言的に設計できます。エージェントはこのオントロジーを直接操作してビジネスワークフローを動的に生成できるため、アプリケーションは新しい要件や需要に絶えず適応する生きたシステムへと進化します。

このシンプルなブログアプリケーションは、Agentlang の強力なデータモデリングとエージェント連携機能を示しています。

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

`Post`、`Comment`、`Category` などのエンティティは、`contains` や `between` といった宣言型リレーションシップで結ばれた明確なドメインスキーマを定義します。投稿に対する `@rbac` アノテーションのようなアクセスルールは、ポリシーをモデル自体に直接組み込めることを示しています。

このモデルの特長は、エージェントがいかにシームレスに操作できるかにあります。たとえば、`postEditor` エージェントは `Post` エンティティをツールとして使用し、新しい投稿を直接作成できます。スキーマとエージェントロジックのこの緊密な結合により、構造化されたデータフレームワーク内でインテリジェントな自動化を安全かつ予測可能に動作させることができます。

Agentlang Ontology を始めるには、[Agentlang チュートリアル](https://docs.fractl.io/app)をご覧いただくか、以下のサンプルアプリケーションをお試しください：

 * [Car Dealership](https://github.com/agentlang-ai/agentlang/tree/main/example/car_dealership)
 * [Customer Support System](https://github.com/agentlang-ai/agentlang/tree/main/example/customer_support_system)

## 🚀 はじめに

### インストール

npm を使用して Agentlang CLI をグローバルにインストールします：

```shell
npm i -g @agentlang/cli
```

### Agentlang アプリケーションの実行

```shell
# switch to example directory where package.json is located
cd example/blog

# Parse and validate an Agentlang file present in that directory
agent parseAndValidate blog.al

# Run the app
agent run
```

## 🔌 MCP サーバー

Agentlang は、アプリの `@public` イベントを [Model Context Protocol](https://modelcontextprotocol.io) サーバーのツールとして公開できるため、あらゆる MCP クライアント（Claude、Cursor、VS Code、Codex など）から呼び出すことができます。

### 1. イベントをツールとしてマークする

```agentlang
@public event CreateTask {
    id Int,
    title String,
    @meta {"mcp": true, "documentation": "Creates a task."}
}
```

ツール名は `<Module>_<Event>`（例：`Todo_CreateTask`）となり、説明は `documentation` から、入力スキーマはイベントの属性から生成されます。

### 2. HTTP エンドポイントを有効化する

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

クライアントは `http://<host>:<port>/mcp`（Streamable HTTP）に接続します。ツール呼び出しはイベントの REST エンドポイントと同じ認証および RBAC を経由するため、通常の `Authorization: Bearer <token>` ヘッダーを送信してください。

### 3. または stdio 経由で提供する

```shell
AGENTLANG_MCP_TOKEN=<token> agentlang mcp <app-dir>
```

`AGENTLANG_MCP_TOKEN` は認証が有効な場合にのみ必要です。

## ⚠️ カスタムエラーメッセージ

Agentlang はデータベースおよびランタイムの失敗を安定したエラーコード（例：HTTP `409` として返される `AL_DB_UNIQUE_VIOLATION`）にマッピングします。グローバルまたはエンティティ単位で、任意のコードに対して返されるメッセージを独自のテキストで上書きできます。コードと意味の全一覧については [docs/error-codes.md](docs/error-codes.md) を参照してください。

### 1. 機能を有効化する

アプリ設定でカスタムエラーメッセージを有効にします：

```jsonc
{
  "customErrorMessages": { "enabled": true }
}
```

無効の場合、組み込みのデフォルトメッセージが常に返されます。

### 2. 上書き設定を追加する

カスタムメッセージは `agentlang/errorMessage` システムエンティティに保存され、次の 3つのフィールドを持ちます：

| フィールド | 説明 |
| --------- | -------------------------------------------------------------------------------------------- |
| `target` | 汎用（コードのみ）の上書きには `"*"`、エンティティ固有の上書きには `"Module/Entry"` を指定します。 |
| `code` | 上書きするエラーコード（例：`"AL_DB_UNIQUE_VIOLATION"`）。 |
| `message` | 置換メッセージ。`{{code}}` および `{{message}}` プレースホルダーを含めることができます。 |

同じコードに対しては、エンティティ固有の上書き（`Module/Entry`）が汎用の上書き（`*`）より優先されます。`id` フィールドは自動生成されるため省略してください。

Agentlang 内からレコードを作成できます：

```
{agentlang/errorMessage {target "*", code "AL_DB_UNIQUE_VIOLATION", message "A record with this value already exists."}}
```

または HTTP 経由で作成します — エンティティは `POST /<module>/<entity>` で公開されています：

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

`{{code}}` と `{{message}}` のプレースホルダーは、解決時にランタイムエラーコードと元のメッセージに置換されます（例：`"Duplicate value ({{code}}): {{message}}"`）。上書きによって変更されるのはレスポンスボディのテキストのみであり、コードに対応する HTTP ステータス（例：`AL_DB_UNIQUE_VIOLATION` の場合は `409`）は変わりません。

## 👨‍💻 開発

Agentlang 自体をビルドおよび開発したいコントリビューター向け：

### セットアップ

```shell
# Install dependencies
npm install

OR

# Install pnpm: https://pnpm.io/installation
# Use pnpm
pnpm install
```
**注**：pnpm がビルドスクリプトの警告を表示する場合は、`pnpm approve-builds` を実行して esbuild と sqlite3 を承認してください。

### ⚡ ビルド

```shell
# Generate parser and build
npm run langium:generate
npm run build
```

### ⚡ テスト

```shell
# Run all tests
npm test

# Run tests with verbose output
npm run test:verbose
```

### ソースから実行

```shell
# Parse and validate an Agentlang file
node ./bin/cli.js parseAndValidate example/blog/blog.al

# Run a specific app
node ./bin/cli.js run example/blog
```

### コード品質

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

### ウォッチモード

```shell
# Watch for changes and rebuild
npm run watch
```
