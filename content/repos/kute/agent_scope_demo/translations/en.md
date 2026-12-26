<!-- Keep these links. Translations will automatically update with the README. -->
[Deutsch](https://zdoc.app/de/kute/agent_scope_demo) | 
[English](https://zdoc.app/en/kute/agent_scope_demo) | 
[Español](https://zdoc.app/es/kute/agent_scope_demo) | 
[Français](https://zdoc.app/fr/kute/agent_scope_demo) | 
[日本語](https://zdoc.app/ja/kute/agent_scope_demo) | 
[한국어](https://zdoc.app/ko/kute/agent_scope_demo) | 
[Português](https://zdoc.app/pt/kute/agent_scope_demo) | 
[Русский](https://zdoc.app/ru/kute/agent_scope_demo)

# agent_scope_demo

A foundational Agent scaffold based on **AgentScope Java 2.0.5** and **Spring Boot 3.1.12**, covering core components and Harness capabilities.
Agent assembly primarily uses the Builder API from the official AgentScope 2.0.5 documentation, while Spring handles configuration binding and Bean lifecycle management.
Includes a zero-build chat UI and admin console (automatically following the system light/dark theme), supporting streaming conversations, reasoning traces, tool calls, HITL confirmations, file attachments, and 6 permission levels; the backend provides an async Run API + SSE, Kafka queue, hot-swappable model configuration, and multi-node scaling capabilities.

The project is split into two layers by responsibility, **keeping scaffold capabilities strictly separated from demo initialization content**:

- `org.example.scaffold.*`: The scaffold layer. Contains Agent assembly (configuration binding, models, tools, middleware, permissions, state storage, `HarnessAgent`), database persistence, AgentState trimming, and workspace preparation hooks; the tools and middleware included here are sample implementations shipped with the scaffold that can be replaced for your business needs—they are not demo initialization.
- `org.example.demo.*`: Demo initialization and demo runner content. Contains only the initialization data/flows prepared to make the demo run and demo drivers: sample workspace template copying (`DemoWorkspaceInitializer`), sample default permission templates (`DemoPermissionConfiguration` / `DemoPermissionPolicy`), the demo runner (`AgentDemoRunner`), and the Channel demo (`ChannelDemo`). In production environments, workspaces and permission configurations should be prepared in advance (or pushed by your deployment pipeline / config center), and this entire package can be deleted directly.

## Table of Contents

- [UI Preview](#界面预览)
- [Documentation](#文档)
- [Running](#运行)
  - [0. External Dependencies & Database Initialization (Required Before First Start)](#0-外部依赖与数据库初始化首次启动前必须执行)
  - [1. Model Configuration](#1-配置模型)
  - [2. Startup](#2-启动)
  - [3. Async Run API & SSE](#3-异步-run-api-与-sse)
  - [4. Chat UI](#4-聊天页面)
  - [5. Admin Console](#5-管理后台)
  - [6. Extensions & Production Configuration](#6-扩展能力与生产化配置)
- [Directory Structure](#目录结构)
- [Component-to-Code Mapping](#组件与代码映射)
- [Spring Management](#spring-管理方式)
- [Database Persistence (SQLite Default, Multi-DB Supported)](#数据库持久化默认-sqlite支持多数据库)
- [Notes](#说明)

## UI Preview

The chat UI and admin console share the same design language, automatically follow system light/dark mode, and are bundled with the application with zero build steps.

| Chat UI (Light Desktop) | Chat UI (Dark Desktop) |
| - | - |
| ![Chat UI (Light Desktop)](docs/images/chat-light-desktop.jpg) | ![Chat UI (Dark Desktop)](docs/images/chat-dark-desktop.jpg) |

| Admin Login (Light) | Admin Model Config (Dark) |
| - | - |
| ![Admin Login (Light)](docs/images/admin-login-light.jpg) | ![Admin Model Config (Dark)](docs/images/admin-model-dark.jpg) |

Mobile chat UI:

<img src="docs/images/chat-light-mobile.jpg" alt="Chat UI (Mobile)" width="320" />

## Documentation

| Document | Contents |
| - | - |
| [docs/脚手架说明文档.md](docs/脚手架说明文档.md) | Complete layered and modular architecture guide: role of each component, call chains, and problems solved, with source walkthroughs and architecture/sequence/state-machine diagrams, plus data models, stability & security checklists, extension points, and production recommendations |
| [docs/本地测试与二次开发指南.md](docs/本地测试与二次开发指南.md) | Local environment setup, database initialization, four startup modes, API and UI verification, automated tests, and troubleshooting; secondary development steps (adding tools/middleware/subagents/model providers/endpoints/tables, custom auth, swapping queue & event log, customizing permissions & workspace) and pre-commit checklist |

## Running

Requirement: **JDK 17+** (minimum requirement for AgentScope Java 2.0.5).

> Note: **Maven itself must also run on JDK 17+** (not just the compilation target). If `JAVA_HOME` in your terminal points to JDK 8,
> loading `spring-boot-maven-plugin:3.1.12` (class file version 61) will fail immediately with:
> `UnsupportedClassVersionError: ... this version of the Java Runtime only recognizes class file versions up to 52.0`.
> In multi-JDK environments, use `scripts/dev-up.sh` (which pins JDK 17 internally),
> or specify it manually: `JAVA_HOME=$(/usr/libexec/java_home -v 17) mvn -q -pl starter spring-boot:run`.

### 0. External Dependencies & Database Initialization (Required Before First Start)

The local startup order is fixed: **Initialize / verify SQLite database → Start Kafka and wait for health check → Start application**.
The application **does not auto-create tables** on startup; it only verifies that the tables exist and fails fast with a prompt to run the initialization script if any are missing.
Kafka is the default implementation for the command queue and event log (`demo.run.queue=kafka`, `demo.run.event-log=kafka`). The application can still start without Kafka running, but creating a run will return `503 RUNTIME_UNAVAILABLE`.

#### 0.1 Database Initialization & Backup

DDL scripts are maintained separately under `starter/src/main/resources/db/`. Choose the file matching your database type (scripts are idempotent and safe to re-run):

```bash
# 默认 SQLite（目录不存在时先创建）
mkdir -p .agentscope
sqlite3 .agentscope/agentscope.db < starter/src/main/resources/db/schema-sqlite.sql

# 其他数据库示例（当前仓库提供 MySQL / MariaDB 脚本）：
# mysql -h 127.0.0.1 -u root -p agent_demo < starter/src/main/resources/db/schema-mysql.sql
```

| Script | Supported Database |
| - | - |
| `db/schema-sqlite.sql` | SQLite (default) |
| `db/schema-mysql.sql` | MySQL / MariaDB |

The initialization script creates 9 tables: session state `agentscope_sessions`, permissions `agentscope_permission_state`, model config `agentscope_model_config`, runs `agent_run`, messages `conversation_message`, admin console tables `agentscope_admin_config` (runtime overrides), `agentscope_custom_tool` (custom HTTP tools), `agentscope_custom_skill` (custom skills), and chat attachment metadata `agentscope_attachment` (file bytes are not stored in the database).

> Upgrading an existing database: re-run the script once to add the 3 admin console tables (all use `CREATE TABLE IF NOT EXISTS` and are safe to re-run).
> The permission level column `agentscope_permission_state.chat_level` is a **newly added column**; the script does not alter existing tables, so existing databases need to run once manually:
> `ALTER TABLE agentscope_permission_state ADD COLUMN chat_level VARCHAR(16);` (without this column, the app still starts and permission rules still work, but the selected level will not be remembered).

The default SQLite file is `.agentscope/agentscope.db` (git-ignored, not committed). For backups, use SQLite's online backup command rather than directly copying a file being written to:

```bash
mkdir -p .agentscope/backups
sqlite3 .agentscope/agentscope.db ".backup '.agentscope/backups/agentscope-$(date +%Y%m%d-%H%M%S).db'"

# 恢复：停止应用与 Kafka 消费后，用备份文件替换数据库并重启
# cp .agentscope/backups/agentscope-YYYYMMDD-HHMMSS.db .agentscope/agentscope.db
```

> A local SQLite file is only suitable for single-machine validation when multiple instances share a database; for multi-host deployments, switch to a shared database such as MySQL or PostgreSQL per "Database Persistence → Switching to Other Databases".

#### 0.2 Starting Kafka with Docker Compose (Local Dev Only)

The repository root provides `docker-compose.yml`, which starts a single-node Kafka broker (KRaft mode, no ZooKeeper) via Docker Compose with health checks and named volume persistence; the database remains local SQLite and is not started by Compose.

```bash
# 首次准备本地环境文件（.env 已忽略，不提交）
cp .env.example .env

# 方式一：脚本按顺序执行 docker compose up -d --wait 等待 Kafka 健康，再以 docker profile 启动应用
./scripts/dev-up.sh

# 方式二：手动分步执行
docker compose up -d --wait
mvn -q -pl starter spring-boot:run -Dspring-boot.run.profiles=docker

# 停止 Kafka（保留数据卷）；需要清理本地 Kafka 数据时追加 -v
docker compose down
```

- `.env` holds only local non-sensitive defaults (ports, container names, Topic settings, etc.); Kafka SASL/SSL credentials must only be injected via environment variables, uncommitted `.env`, or a secret manager—never committed to the repository.
- `application-docker.yml` only overrides `spring.kafka.bootstrap-servers` (default `localhost:9092`) and `demo.run.role=all`; it does not switch the SQLite data source.
- Compose is for local development and testing only; a single broker with replication factor 1 must not be used in production. See "Kafka Production Deployment Notes" below for production requirements.

### 1. Model Configuration

Model configuration uses a **database-first + Spring properties fallback** layered approach:

- When an enabled default record (`id=1, enabled=1`) exists in `agentscope_model_config`, it takes precedence;
  empty fields among `provider` / `model_name` / `base_url` / `api_key_encrypted` / `stream` inherit from `demo.model.*` on a per-field basis;
- When the database has no record or the record is disabled, the entire configuration falls back to `demo.model.*`;
- On startup, `ModelConfigService` loads the configuration and initializes the model; it fails fast if the table is missing, the configuration is invalid, or ciphertext cannot be decrypted;
- If neither source provides a usable API key, the application still starts and the Runner prints offline component descriptions.

#### 1.1 Spring Configuration Fallback (`demo.model.*`)

Spring Properties under the `demo.model` prefix; the app starts even without an API key and prints offline component info:

```bash
# 本地敏感配置（api-key / base-url / 模型名等）放在 starter/src/main/resources/application-local.yml，
# 该文件已加入 .gitignore，不会提交到 Git；可参考同目录 application.yml 中的 demo.model 结构。
export DASHSCOPE_API_KEY=sk-xxxx
# 也可使用 Spring 宽松绑定的环境变量（优先级高于 application.yml）：
# export DEMO_MODEL_API_KEY=sk-xxxx
# 或在 application-local.yml 中配置（默认激活 local profile）：
#   demo:
#     model:
#       provider: dashscope            # 可选：dashscope（阿里云百炼）/ openai（OpenAI 及兼容网关）
#       api-key: sk-xxxx
#       model-name: qwen-plus
#       base-url: https://dashscope.aliyuncs.com/compatible-mode/v1
#       stream: true
# 也可用命令行参数覆盖：--demo.model.api-key=sk-xxxx

# 使用 OpenAI 或 OpenAI 兼容网关（DeepSeek / 企业内网网关 / vLLM 等）：
#   demo:
#     model:
#       provider: openai
#       api-key: sk-xxxx
#       base-url: https://api.openai.com/v1   # 兼容网关地址，provider=openai 时必填
#       model-name: gpt-4.1-mini
#       stream: true
```

#### 1.2 Database Configuration & API Key Encryption

The `agentscope_model_config` table stores only a single default configuration. The API key is encrypted with AES-256-GCM and stored in `api_key_encrypted` with the `ENC1:` prefix—plaintext is never persisted. Inject the master password and salt via environment variables (do not commit them to the repository):

```bash
# password 至少 16 个字符；salt 为至少 16 位的偶数长度十六进制字符串
export AGENTSCOPE_MODEL_CRYPTO_PASSWORD='your-master-password-16+'
export AGENTSCOPE_MODEL_CRYPTO_SALT='0123456789abcdef0123456789abcdef'
```

- Write / update: inject `ModelConfigService` and call `saveConfig(ModelConfigInput)`; the input API key is encrypted before being saved;
  omitting a new key preserves the existing ciphertext, while `clearApiKey=true` clears the ciphertext and reverts to inheriting `demo.model.api-key`;
- Runtime refresh: call `ModelConfigService#refresh()` after external direct database edits; the active model is atomically swapped only after the new configuration validates and the model builds successfully—on failure, the old model is retained and an error is logged;
- Fallback reset: `ModelConfigService#clearConfig()` deletes the database configuration and reverts to `demo.model.*`;
- Remote model connectivity checks are not enforced at startup to prevent model service blips from blocking application startup.

#### 1.3 HTTP Management API

After startup, the service listens on `8081` by default (overridable via `SERVER_PORT` or `server.port`) and exposes model configuration management endpoints:

| Method | Path | Description |
| - | - | - |
| `GET` | `/api/model/config` | Query currently active configuration (API key returned only as masked summary) |
| `PUT` | `/api/model/config` | Save / update database default configuration and hot-swap immediately |
| `DELETE` | `/api/model/config` | Delete database configuration and fall back to `demo.model.*` |
| `POST` | `/api/model/config/refresh` | Re-read database and atomically refresh the model |

```bash
# 查询当前配置
curl http://localhost:8081/api/model/config

# 更新配置：apiKey 明文仅出现在请求中，服务端加密为 ENC1: 密文后入库
curl -X PUT http://localhost:8081/api/model/config \
  -H 'Content-Type: application/json' \
  -d '{"provider":"openai","modelName":"gpt-4.1-mini","baseUrl":"https://api.openai.com/v1",
       "apiKey":"sk-xxxxxx","stream":true,"enabled":true,"updatedBy":"admin"}'

# 外部直接改库后刷新
curl -X POST http://localhost:8081/api/model/config/refresh

# 清除数据库配置并回退 demo.model.*
curl -X DELETE http://localhost:8081/api/model/config
```

- Leaving API key empty without `clearApiKey` preserves existing ciphertext; passing `"clearApiKey": true` clears ciphertext and falls back to inheriting `demo.model.api-key`.
- Invalid parameters return `400`, server state errors (such as missing encryption key or persistence failure) return `500`, with a unified error body `{"code":"...","message":"...","traceId":"..."}`.
- By default (when auth is disabled), this endpoint is unprotected and intended only for internal administration / local testing; in production, enable authentication and add authn/authz at the gateway or security layer.

```java
// 示例：管理端 / CLI 注入 ModelConfigService 后保存配置并热刷新
modelConfigService.saveConfig(new ModelConfigInput(
        "openai", "gpt-4.1-mini", "https://api.openai.com/v1",
        "sk-xxxxxx", false, true, true, "admin"));

// 外部直接改库后手动刷新
modelConfigService.refresh();
```

#### 1.4 Multi-Node `/refresh` & MQ Adapter Notes

The current implementation only refreshes the node that receives the HTTP request. The shared database holds the source of truth for configuration, but does not actively notify other nodes;
`Model` instances exist only in each node's local cache and should not be serialized or transmitted via Redis or MQ.

For production, a "**DB commit + config-change message + per-node local refresh**" pattern is recommended:

1. After writing to the database, the updating node publishes a lightweight event such as `agentscope-model-config-changed`;
   the event should contain only `eventId`, `configId`, and `occurredAt`—never the API key, ciphertext, or `Model`.
2. Each application node consumes the event and invokes its own `ModelConfigService#refresh()`, re-reading the latest database config,
   and letting `ModelProvider` reuse or create the node's `Model` accordingly.
3. Duplicate messages are idempotent: consumers always re-read the latest database state rather than overwriting config from the message payload; on failure, the old model is preserved,
   and the MQ adapter layer handles retries, alerting, and dead-lettering.
4. The updating node can complete its local hot-swap immediately and then publish the event to notify peers; publish failures should have logging and compensation,
   and a low-frequency scheduled refresh can serve as a safety net to prevent nodes from staying on stale config.

When integrating, have the application layer depend only on a "config-change publisher" and a "config-change event handler", placing the concrete MQ inside an adapter;
this allows swapping between local implementations and production RocketMQ / Kafka / RabbitMQ without changing model creation or caching logic.

Choose your local testing setup based on your goal:

- **Verify publish/consume flow only (single JVM)**: use Spring's `ApplicationEventPublisher` + `@EventListener` directly,
  with no extra middleware; note this is not a cross-process MQ and cannot verify multi-node notification.
- **Verify two application nodes (cross-process)**: a lightweight option is local Redis Pub/Sub, e.g.,
  `docker run --rm --name agentscope-redis -p 6379:6379 redis:7-alpine`, then start two instances on different
  `SERVER_PORT` values. Redis Pub/Sub does not persist messages, making it suitable for testing cache-refresh notifications; nodes read the latest database config on startup anyway. If zero message loss is required, switch to a persistent, retry-capable MQ and keep periodic refresh as a fallback.

### 2. Startup

```bash
# 服务模式（默认）：只提供 HTTP API、聊天页面与 Worker 执行链路，启动后不执行任何演示
mvn -q -pl starter spring-boot:run

# 引导式自动演示（需显式开启 demo.runner.enabled）
mvn -q -pl starter spring-boot:run -Dspring-boot.run.arguments=--demo.runner.enabled=true

# 交互对话模式（支持 /state /plan /perm /clear /exit）
mvn -q -pl starter spring-boot:run -Dspring-boot.run.arguments="--demo.runner.enabled=true --chat"

# Docker 沙箱模式（需要本机 Docker 可用）
mvn -q -pl starter spring-boot:run -Dspring-boot.run.arguments="--demo.runner.enabled=true --demo.agent.sandbox-enabled=true"
```

In multi-JDK environments, use `scripts/dev-up.sh`: it pins JDK 17 (`/usr/libexec/java_home -v 17`),
runs `docker compose up -d --wait` to start Kafka and verify its health, and then launches the app with the `local` profile.

```bash
scripts/dev-up.sh
```

The CLI demo runner `AgentDemoRunner` (together with the long-lived demo `HarnessAgent`) is controlled by `demo.runner.enabled` and is
**disabled by default** (`DEMO_RUNNER_ENABLED=false`): when disabled, neither Bean is registered and the model is not called automatically on startup;
enable it via `--demo.runner.enabled=true` or environment variable `DEMO_RUNNER_ENABLED=true`.

Any property under `demo.agent.*` can be overridden via environment variables or command-line arguments; see
`starter/src/main/resources/application.yml` and `AgentProperties` for definitions. The `local` profile is active by default and
can be switched via `--spring.profiles.active=xxx` or `SPRING_PROFILES_ACTIVE`; local sensitive config goes in
`starter/src/main/resources/application-local.yml` (git-ignored, not committed).

Once started, open <http://localhost:8081/chat> (the root path `/` redirects automatically) to use the built-in chat UI—see "4. Chat UI" below.

### 3. Async Run API & SSE

WebFlux provides a long-running Run API: `POST` creates a run and immediately returns `runId + streamUrl`, Workers consume from the Kafka command queue and
drive `AgentRuntime` execution using database leases/CAS, SSE replays and tails from the Kafka event log by `{partition}:{offset}`,
and final messages and run status are persisted to SQLite. Default `demo.run.role=all` (API + Worker); for multi-instance deployments, split into `api` and `worker` roles.

#### 3.1 REST Endpoints

| Method | Path | Description | Success Status |
| - | - | - | - |
| `POST` | `/api/chat/runs` | Create a run (idempotency key replay returns existing run) | Created `202`; idempotency hit `200` |
| `GET` | `/api/chat/runs/{runId}` | Query run status, error code/safe message, usage, and output message reference | `200` |
| `GET` | `/api/chat/runs/{runId}/stream` | SSE subscription / disconnect resume | `200 text/event-stream` |
| `POST` | `/api/chat/runs/{runId}/cancel` | Explicitly cancel a run (idempotent) | Queued direct cancel / already terminal `200`; running accepted `202` |
| `GET` | `/api/chat/sessions/{sessionId}/messages` | Cursor-paginated message history (`before={createdAt}:{messageId}`, `limit=1..100`, default 20) | `200` |
| `GET` | `/api/chat/sessions` | Paginated session list (`limit=1..100` default 50, `offset` non-negative, default 0), ordered by latest activity descending | `200` |
| `POST` | `/api/chat/sessions` | Allocate a new session ID (persisted on first run creation) | `201` |
| `DELETE` | `/api/chat/sessions/{sessionId}` | Delete session and its messages; `404` if missing or not owned, `409` if an active run exists | `204` |
| `POST` | `/api/chat/attachments` | Upload attachment (multipart, field name `file`; optional `?sessionId=`), returns attachment reference | `201` |
| `GET` | `/api/chat/attachments/{attachmentId}` | Fetch attachment bytes (images inline for thumbnails and history display) | `200` |
| `DELETE` | `/api/chat/attachments/{attachmentId}` | Delete an unsent attachment | `204` |
| `GET` | `/api/chat/sessions/{sessionId}/pending-confirmations` | Query tool calls awaiting human confirmation (ASK permission) in the session | `200` |
| `GET` | `/api/chat/sessions/{sessionId}/permission-level` | Query current session permission level and all available levels | `200` |
| `PUT` | `/api/chat/sessions/{sessionId}/permission-level` | Switch session permission level (`ask` / `accept_edits` / `auto` / `explore` / `dont_ask` / `full`, persisted per session, takes effect on next run) | `200` |
| `GET` | `/api/me` | Current user ID, role, and authentication status | `200` |
| `GET` | `/chat` | Chat UI entry (`/` redirects to `/chat`) | `200 text/html` |

Create-run request and response example:

```bash
curl -X POST http://localhost:8081/api/chat/runs \
  -H 'Content-Type: application/json' \
  -H 'X-API-Key: <api-key>' \
  -d '{"sessionId":"s-1","input":"请帮我总结这份文档","idempotencyKey":"idem-001"}'
```

```json
{
  "runId": "9ecce715-2415-48dc-aab3-daad5fab22a6",
  "sessionId": "s-1",
  "status": "QUEUED",
  "streamUrl": "/api/chat/runs/9ecce715-2415-48dc-aab3-daad5fab22a6/stream",
  "createdAt": 1700000000000
}
```

Conventions & error codes:

- Idempotency keys are unique per `(userId, idempotencyKey)`; matching key with same `sessionId/input` returns the original run (`200`), while mismatched payloads return `409 IDEMPOTENCY_CONFLICT`.
- Only one active run (`QUEUED/RUNNING`) is allowed per session; conflicts return `409 RUN_ALREADY_ACTIVE` with `details.activeRunId`;
  exceeding the per-user active run limit returns `429 ACTIVE_RUN_LIMIT_EXCEEDED`, and exceeding the creation rate limit returns `429 RATE_LIMITED`.
- Empty input, oversized input (`demo.run.max-input-chars`), or malformed parameters return `400 INVALID_ARGUMENT`; non-existent or unowned runs uniformly return `404 RUN_NOT_FOUND` to avoid leaking resource existence.
- Cancellation semantics: `QUEUED` transitions directly via CAS to `CANCELLED` and writes a terminal event; `RUNNING` sets `cancel_requested=1`, and the Worker detects and cancels execution within ≤1s, saves any non-empty partial output, and marks `CANCELLED`; repeated cancellation on terminal runs is idempotent.
- Kafka commands are produced synchronously after DB transaction commit; if enqueueing fails, the run is converged to `FAILED / ENQUEUE_FAILED` and `503 RUNTIME_UNAVAILABLE` is returned, leaving no dangling `QUEUED` runs.
- Unified JSON error response: `{"code":"...","message":"...","traceId":"...","details":{...}}` (`details` optional); query endpoints never return user input, model output text, or ciphertext.

Paginated history response: `{"items":[{"messageId":"...","runId":"...","role":"USER|ASSISTANT","content":"decrypted text","contentType":"text","metadataJson":null,"createdAt":1700000000000}],"nextBefore":"1700000000000:msg-id"}`, ordered by creation time descending; `nextBefore=null` means no older messages exist.

#### 3.2 SSE Event Contract

```text
id:0:1
event:content
data:{"type":"CONTENT","runId":"...","delta":"模型输出增量"}

id:0:2
event:run_completed
data:{"type":"RUN_COMPLETED","runId":"...","status":"COMPLETED","outputMessageId":"..."}

: heartbeat
```

- `id` directly uses the event record's `{partition}:{offset}` (partition determined by hashing `runId`, no extra `seq` maintained); `event` uses the wire name of the event type: `run_started`, `thinking`, `content`, `tool_start`, `tool_end`, `run_completed`, `run_failed`, `run_cancelled`; `data` is `RunEvent` JSON.
- Consecutive `content`/`thinking` deltas are coalesced by the publisher according to `demo.run.event-coalesce-window` and `demo.run.event-coalesce-max-chars` before writing to the event log; all other event types are written immediately.
- Resume prefers the `Last-Event-ID` header and falls back to the `?lastEventId=` query parameter (native `EventSource` cannot set custom headers); invalid cursor format, mismatched partition, or offset beyond watermark returns `400 INVALID_EVENT_CURSOR`; a cursor earlier than the partition's earliest available offset (past retention window) returns `410 EVENT_CURSOR_EXPIRED`, even if the run is already terminal—clients should then query `GET /api/chat/runs/{runId}` or message history instead of silently dropping events.
- Without a cursor on an active run: reads from the partition's earliest available offset filtered by `runId` and tails; without a cursor on a terminal run: emits a single synthetic terminal event at the current watermark without replaying historical deltas.
- Heartbeats are SSE comment lines `: heartbeat` (no `id`, not written to the event log, does not update client `Last-Event-ID`) at interval `demo.run.sse-heartbeat` (default 15s, `0` disables).
- While idle, the database run state is checked every `demo.run.sse-idle-db-check` (default 5s); if the DB is already terminal but no terminal event arrived on the stream (covering crashes between DB commit and event write), a synthetic terminal event is emitted and the stream closes.
- Errors before stream start (`400/401/404/410/503`) return normal HTTP JSON; read exceptions after stream start emit a `run_failed` event and close without exposing stack traces. Client disconnect only cancels the subscription and **does not alter run state**; stopping generation requires calling the dedicated cancel endpoint.

```bash
# 断线续流示例：请求头 Last-Event-ID 优先于 lastEventId 查询参数
curl -N http://localhost:8081/api/chat/runs/<runId>/stream \
  -H 'Accept: text/event-stream' \
  -H 'Last-Event-ID: 0:12' \
  -H 'X-API-Key: <api-key>'
```

#### 3.3 Authentication Differences Between EventSource and Fetch Streaming

When authentication is enabled (`demo.auth.enabled=true`), `/api/chat/**` is protected and accepts `Authorization: Bearer <key>` or `X-API-Key: <key>`. Native `EventSource` **cannot send custom request headers**, so there are two integration approaches:

1. **Recommended: `fetch` + `ReadableStream` (or `@microsoft/fetch-event-source`)**, which sends both auth headers and `Last-Event-ID` without putting secrets in the URL:

```javascript
let lastEventId = null;
async function openStream(runId) {
  const headers = { Accept: 'text/event-stream', 'X-API-Key': '<api-key>' };
  if (lastEventId) headers['Last-Event-ID'] = lastEventId;
  const resp = await fetch(`/api/chat/runs/${runId}/stream`, { headers });
  if (!resp.ok) {
    // 流开始前错误为普通 HTTP JSON（401/404/410 等），按 resp.json() 处理
    throw new Error(`HTTP ${resp.status}`);
  }
  const reader = resp.body.pipeThrough(new TextDecoderStream()).getReader();
  let buffer = '';
  for (;;) {
    const { value, done } = await reader.read();
    if (done) break;
    buffer += value;
    let index;
    while ((index = buffer.indexOf('\n\n')) >= 0) {
      const frame = buffer.slice(0, index);
      buffer = buffer.slice(index + 2);
      let event = 'message';
      let data = [];
      for (const line of frame.split('\n')) {
        if (line.startsWith('id:')) lastEventId = line.slice(3).trim();
        else if (line.startsWith('event:')) event = line.slice(6).trim();
        else if (line.startsWith('data:')) data.push(line.slice(5).trim());
        // 以 ':' 开头的心跳注释行直接忽略
      }
      if (data.length) handleEvent(event, JSON.parse(data.join('\n')));
    }
  }
}
openStream(runId).catch(() => setTimeout(() => openStream(runId), 1000));
```

2. **Native `EventSource`** is suitable only when authentication is handled by a gateway or session cookie; resume can use `?lastEventId=0:12` in the URL.
   **Never** append long-lived API keys to query parameters (they leak into proxy/access logs and browser history), and do not expect `EventSource` to send custom `Authorization` headers.

#### 3.4 Reverse Proxy & Gateway Notes

SSE requires long-lived connections with frame-by-frame delivery; disable response buffering and compression in deployment, and ensure read timeouts exceed the heartbeat interval:

- Responses already include `Cache-Control: no-cache` and `X-Accel-Buffering: no`; for Nginx, explicitly configure `proxy_http_version 1.1; proxy_buffering off; proxy_cache off; gzip off; proxy_read_timeout 3600s;` (`proxy_read_timeout` must exceed `demo.run.sse-heartbeat`, and also exceed the idle DB check interval if enabled).
- Disable response buffering, compression, and caching for `text/event-stream` on cloud gateways/CDNs/load balancers; do not apply `Content-Encoding: gzip` to SSE.
- Before a proxy/gateway drops or times out a connection, clients can auto-resume with `Last-Event-ID`; clients should still retain `lastEventId` after a complete stream, though events may expire once a run is terminal (`410` means query status/history instead).
- If a proxy caps single-connection lifetime, ensure it exceeds `demo.run.run-timeout` or pair it with heartbeat idle reclamation and disconnect resume.

#### 3.5 Configuration Reference

Aside from `spring.kafka.*`, all async run settings are declared in `RunProperties` (prefix `demo.run`) and `RetentionProperties` (prefix `demo.retention`), with defaults in `application.yml`:

| Property | Default | Description |
| - | - | - |
| `demo.run.role` | `all` | Runtime role: `all` / `api` / `worker` |
| `demo.run.queue` | `kafka` | Command queue implementation: `kafka` / `memory` (`memory` for local/test only) |
| `demo.run.event-log` | `kafka` | Event log implementation: `kafka` / `memory` (`memory` for local/test only) |
| `demo.run.default-user-id` | `local-user` | Default user when auth is disabled |
| `demo.run.max-active-per-user` | `2` | Max active runs per user |
| `demo.run.create-rate-limit-per-minute` | `30` | Max run creations per user per minute |
| `demo.run.max-input-chars` | `8000` | Max characters per input |
| `demo.run.max-attempts` | `3` | Max attempts per run (including initial) |
| `demo.run.run-timeout` | `30m` | Max execution duration per run; timeout marks `FAILED / RUN_TIMEOUT` |
| `demo.run.lease-duration` | `60s` | Worker lease duration |
| `demo.run.lease-renew-interval` | `15s` | Lease renewal interval |
| `demo.run.reaper-interval` | `15s` | Reaper reconciliation scan interval |
| `demo.run.queued-stale-threshold` | `30s` | Threshold for re-sending stale `QUEUED` commands |
| `demo.run.shutdown-grace` | `20s` | Worker graceful shutdown wait window; timeout releases lease back to `QUEUED` without terminal state |
| `demo.run.sse-heartbeat` | `15s` | SSE heartbeat interval; `0` disables |
| `demo.run.sse-idle-db-check` | `5s` | SSE idle DB terminal-state fallback check interval; `0` disables |
| `demo.run.event-coalesce-window` | `80ms` | Coalescing window for `content`/`thinking` deltas |
| `demo.run.event-coalesce-max-chars` | `512` | Character threshold for flushing coalesced deltas |
| `demo.run.memory-queue-capacity` | `1000` | In-memory queue capacity (`queue=memory`) |
| `demo.run.memory-event-max-events` | `10000` | Max events in in-memory event log (`event-log=memory`) |
| `demo.run.memory-event-retention` | `2h` | In-memory event log retention window (`event-log=memory`) |
| `demo.run.kafka.commands-topic` | `agent.runs.commands` | Task command Topic |
| `demo.run.kafka.events-topic` | `agent.runs.events` | Event log Topic |
| `demo.run.kafka.dlt-topic` | `agent.runs.commands.dlt` | Dead-letter Topic for invalid commands |
| `demo.run.kafka.consumer-group-id` | `agent-run-worker` | Command consumer group |
| `demo.run.kafka.topic-partitions` | `6` | Partition count for newly created Topics |
| `demo.run.kafka.topic-replicas` | `1` | Replication factor for newly created Topics (1 locally; must be ≥3 in production) |
| `demo.run.kafka.commands-retention` | `7d` | Command Topic retention |
| `demo.run.kafka.events-retention` | `2h` | Event Topic retention; should cover disconnect-resume window |
| `demo.run.kafka.dlt-retention` | `14d` | Dead-letter Topic retention |
| `demo.run.kafka.produce-timeout` | `10s` | Producer metadata/ack timeout |
| `demo.run.kafka.consumer-concurrency` | `2` | Consumer concurrency per Worker |
| `demo.run.kafka.max-poll-records` | `1` | Max commands polled per batch |
| `demo.run.kafka.auto-create-topics` | `true` | Whether app auto-creates Topics (disable in production; pre-create via ops) |
| `demo.run.kafka.topic-cleanup-policy-compact-delete` | `false` | Whether to use `compact,delete` cleanup policy |
| `demo.retention.enabled` | `false` | Session data retention cleanup switch |
| `demo.retention.cron` | `0 30 3 * * *` | Cleanup schedule cron |
| `demo.retention.message-days` | `90` | Message retention days |
| `demo.retention.run-days` | `30` | Terminal run retention days |
| `demo.retention.batch-size` | `500` | Rows deleted per batch |

`spring.kafka.producer.*` defaults to `acks=all`, `retries=5`, `enable.idempotence=true`, `compression.type=lz4`;
`spring.kafka.consumer.enable-auto-commit=false`, `auto-offset-reset=earliest`, with Kafka queue consumers using dedicated consumers and manual offset commits.
When `demo.retention.enabled=true`, cleanup deletes only messages and terminal runs older than the retention period and never deletes `QUEUED` / `RUNNING` runs; `db/schema-mysql.sql` is maintained in sync.

#### 3.6 Kafka Production Deployment Notes

- Local Docker Compose runs only a single-node KRaft broker (replication factor 1) for dev/testing; production requires a Kafka cluster with ≥ 3 brokers, Topic replication factor ≥ 3, `min.insync.replicas=2`, `unclean.leader.election.enable=false`, and producer `acks=all` with idempotence enabled.
- Disable broker auto-topic creation (`auto.create.topics.enable=false`) and set `demo.run.kafka.auto-create-topics=false` in production; pre-create command/event/DLT Topics via ops with proper partition counts, replicas, retention, and cleanup policies.
- Topic semantics: command Topic key=`sessionId` (durable task dispatch; duplicate commands are deduplicated idempotently via DB CAS; invalid/undeserializable commands go to DLT); event Topic key=`runId` (replayed/resumed by `{partition}:{offset}`); event retention should cover typical run duration plus client reconnect windows—once expired, SSE returns `410` and results are read from the database.
- Monitor consumer lag, produce failures, retry counts, DLT volume, and active SSE connections; inject Kafka SASL/SSL auth, ACLs, and secrets exclusively from environment variables or a secret manager—never commit them to the repo or `.env.example`.
- Multi-instance: `api` role handles HTTP/SSE and enqueueing; `worker` role consumes commands, executes under lease, and runs the Reaper; both share Kafka and a shared database (switch to MySQL/PostgreSQL for multi-host deployments—local SQLite is single-host only). Leases are guaranteed by DB CAS + `attempt` fencing, and Reaper reclaims expired leases and re-dispatches stalled `QUEUED` commands from the database source of truth.

### 4. Chat UI

Includes a zero-build chat UI with source in `starter/src/main/resources/static/` (`chat.html` / `chat.css` / `chat.js`),
bundled directly with the app—**no Node required, no separate frontend deployment**. `ChatPageController` maps `/chat` to `static/chat.html`,
and the root path `/` redirects to `/chat`.

| Chat UI (Light Desktop) | Chat UI (Dark Desktop) |
| - | - |
| ![Chat UI (Light Desktop)](docs/images/chat-light-desktop.jpg) | ![Chat UI (Dark Desktop)](docs/images/chat-dark-desktop.jpg) |

See "UI Preview" at the top for the mobile screenshot.

UI capabilities:

- **Visuals & motion**: aurora glow + subtle grid + noise background, glassmorphism sidebar and input area, consistent line icons and brand mark; follows Chrome Modern Web Guidance (contrast, `prefers-reduced-motion`, `:has()`, CSS nesting, `@starting-style`, native `<dialog>`, focus visibility, and skip-navigation link), zero external dependencies, works offline;
- Left session sidebar: paginated session list (title taken from the first user message), search filtering, new conversation, delete session (prompts to cancel first if an active run exists);
- Right message stream: user bubbles, assistant replies (Markdown rendering), collapsible reasoning trace panel, tool-call step list (running/succeeded/failed status and duration), copy reply (briefly shows "Copied");
- **Welcome view**: empty sessions display the brand mark, onboarding copy, and quick prompt chips (click to populate the input box);
- **Reasoning trace (collapsed by default)**: expanding reveals everything injected during a ReAct loop—prompt injections (system prompt / runtime hints),
  history message injections and available tool list per model call, and tool-call arguments and result deltas;
- **Interrupt & send**: you can still send while streaming—normal send queues the message to fire automatically once the current run finishes;
  clicking "Interrupt & send" cancels the current run, waits for terminal state, and immediately sends the new message;
- **Token footer bar**: displays real-time breakdown of token usage (input / output / cache hit / cache write / reasoning / tool prompt / total) and model call count at the bottom of the page,
  while the backend logs `[token] 模型调用用量` and `[token] run 汇总`;
- **Attachments**: supports **pasting images/files**, **drag-and-drop into the chat box**, and clicking "Attach" to pick files; uploaded items appear above the input box as thumbnails (images) or file cards and can be removed individually; sent images render inline in user bubbles and persist in history. Images enter the model as multimodal `ImageBlock`, text files are truncated and inlined, and other types pass name/type/size metadata only;
- **Tool confirmation (HITL)**: tools whose permission decision is ASK (`execute` shell and `delete_note` in the demo template) do not run immediately;
  the Agent pauses and emits a `confirm_required` event, popping up a confirmation card (tool name + arguments + Allow / Deny);
  decisions are submitted via `confirmations` in `POST /api/chat/runs` to resume execution. Refreshing or switching sessions restores cards via
  `GET /api/chat/sessions/{sessionId}/pending-confirmations`; sending a normal message while pending returns an explicit
  `CONFIRMATION_REQUIRED` prompt without crashing. Paused state is persisted in `agentscope_sessions` and survives restarts;
- **Permission levels**: the "Permission" dropdown in the input toolbar supports 6 levels (**Default Ask / Auto Edit / Don't Ask / Read-Only Explore / Unattended / Full Access**), persisted per session and taking effect on the next run;
  "Auto Edit" automatically allows file modifications inside the workspace, "Read-Only Explore" allows reads and denies writes/commands, "Unattended" automatically denies operations requiring confirmation;
  "Don't Ask" preserves deny rules and built-in tool safety checks, while "Full Access" bypasses deny rules too (built-in tool safety checks remain unbypassable); switching levels never implicitly resolves already pending confirmations;
- Streaming pipeline: after `POST /api/chat/runs` creates a run, subscribes to `GET /api/chat/runs/{runId}/stream` via `fetch` + `ReadableStream`,
  consuming `run_started` / `thinking` / `content` / `prompt` / `context` / `tool_start` / `tool_args` / `tool_result` /
  `tool_end` / `usage` / `confirm_required` / `external_execution_required` / `run_completed` / `run_failed` / `run_cancelled` events,
  supporting "Stop generating" (`POST /api/chat/runs/{runId}/cancel`) and disconnect resume (`Last-Event-ID` header + `?lastEventId=` fallback);
- History playback: switching sessions loads historical messages via cursor pagination on `GET /api/chat/sessions/{sessionId}/messages`;
- **Theming & responsiveness**: automatically follows system light/dark mode via `color-scheme: light dark` and CSS `light-dark()` with no manual toggle; narrow viewports auto-collapse the sidebar with backdrop click, `Esc` close, and focus management;
- **Static asset versioning & caching**: pages reference `chat.css` / `chat.js` with `?v=` version query params; the server returns `Cache-Control: no-cache` for static assets (`spring.web.resources.cache.cachecontrol.no-cache=true`), ensuring browsers revalidate on every request so updated HTML never pairs with stale cached CSS/JS.

Authentication notes: the page and static assets are listed in `demo.auth.public-paths` (browsers cannot send API keys when loading HTML),
while `/api/**` requests made by the page attach `X-API-Key` as needed; when auth is disabled, `demo.run.default-user-id` is used as the local default user.
When auth is enabled (`demo.auth.enabled=true`), a `401` response pops up a "Credentials Required" dialog;
entering the API key (matching `demo.auth.api-key`) saves it only in local browser `localStorage` and retries automatically.

#### Attachment Upload & Storage Strategy

Attachments are uploaded first and then referenced by a run; raw bytes are **never stored in the database**:

```bash
# 上传（multipart，字段名 file）
curl -X POST http://localhost:8081/api/chat/attachments -F "file=@./screenshot.png;type=image/png"
# → 201 {"id":"...","name":"screenshot.png","mediaType":"image/png","size":12345,"url":"/api/chat/attachments/..."}

# 创建 run 时携带（可只发附件，input 留空）
curl -X POST http://localhost:8081/api/chat/runs -H 'Content-Type: application/json' \
  -d '{"sessionId":"<sid>","input":"请描述这张图片","attachmentIds":["<id>"]}'
```

Configuration (`demo.attachment.*`):

| Property | Default | Description |
| - | - | - |
| `enabled` | `true` | Enable attachment uploads |
| `storage` | `local` | Storage strategy name; startup fails fast if no matching strategy is found |
| `local-dir` | `.agentscope/uploads` | Local storage root directory, stored as `{yyyy-MM-dd}/{attachmentId}{ext}` |
| `max-file-size` | `10MB` | Per-file size limit; exceeding returns 400 |
| `max-files-per-message` | `6` | Max attachments per message; exceeding returns 400 |
| `inline-text-max-chars` | `20000` | Truncation length when inlining text attachments into model input |
| `oss.endpoint` / `oss.bucket` / `oss.prefix` | empty / empty / `attachments` | OSS endpoint, bucket, and object prefix when `storage=oss` |
| `oss.access-key-id` / `oss.access-key-secret` / `oss.security-token` | empty | OSS credentials, injected only from environment variables or `application-local.yml` |

Model input mapping: images → `ImageBlock(Base64)`; text types (`text/*`, JSON/XML/YAML/CSV…) → truncated and inlined;
other types (PDF, Office, archives…) → name/type/size metadata only.

**Extending storage strategies**: implement `org.example.scaffold.attachment.AttachmentStorage`, register it as a Spring Bean,
and point `demo.attachment.storage` to that strategy name (object storage, NAS, encrypted disk, etc.)—
callers for upload, preview, run resolution, and deletion require no changes.

> When auth is enabled (`demo.auth.enabled=true`), images in historical messages are fetched by the frontend using `fetch` with `X-API-Key` and rendered via
> `blob:` URLs (`<img src>` cannot send custom headers); input-area thumbnails use local `objectURL` and are unaffected.
> Attachment storage can be switched to Alibaba Cloud OSS (`demo.attachment.storage=oss`), while metadata remains in the local database table.

### 5. Admin Console

Entry point <http://localhost:8081/admin> (also linked from the top-right corner of the chat UI), with source in `starter/src/main/resources/static/admin.*`,
likewise zero-build and bundled with the app. **A password must be configured first**, otherwise all `/api/admin/**` endpoints return `403`:

```bash
export DEMO_ADMIN_PASSWORD='your-password'      # 或在 application-local.yml 配置 demo.admin.password
```

Logging in issues an in-memory token (valid for 8 hours; re-login required after app restart), sent on subsequent requests via the `X-Admin-Token` header.

| Admin Login (Light) | Admin Model Config (Dark) |
| - | - |
| ![Admin Login (Light)](docs/images/admin-login-light.jpg) | ![Admin Model Config (Dark)](docs/images/admin-model-dark.jpg) |

The admin console shares the same design language and tokens as the chat UI (aurora + fine grid + noise background, glassmorphism, line icons, unified brand mark), automatically follows system light/dark mode via `color-scheme: light dark` and `light-dark()` with no manual toggle, and scrolls navigation horizontally while centering the active module on narrow screens. Pages reference `admin.css` / `admin.js` with `?v=` query parameters and serve static assets with `Cache-Control: no-cache`.

| Module | Capabilities |
| - | - |
| Model Config | View / switch provider, model, base-url, API key (masked echo only), hot-swap immediately |
| System Prompt | Override system prompt in DB; "Restore Default" deletes override and falls back to `demo.agent.system-prompt` |
| Session Management | Cross-user session list, delete session (also cleans up messages and run records) |
| Conversation History | Inspect messages of any session (falls back to placeholder text if decryption fails) |
| User Permissions | View and update permission mode and rules |
| Compaction Policy | Context compaction toggle and trigger / keep message thresholds |
| Skill Mounting | Toggle built-in skills by name; CRUD for **custom skills** (name + description + Markdown body) |
| Tool Settings | Toggle built-in tools by name; CRUD for **custom HTTP tools** (method / URL template / headers / input Schema / timeout) |
| Audit Logs | Read-only tail of the last N lines of `logs/agent.log` with keyword filtering |
| Metrics | JVM metrics + run statistics + Micrometer meters |

**When changes take effect**: all overrides and custom tools/skills are read from the database whenever an Agent is constructed,
so **changes take effect on the very next run after saving** without restarting; currently executing runs are unaffected.

**Custom tool security boundary**: restricted strictly to "URL template rendering + a single HTTP request" with zero dynamic code execution;
only http/https URLs are permitted, tool names cannot collide with built-in tools, input Schema must have `type=object`,
responses exceeding 10,000 characters are truncated, and non-2xx / timeout / network errors are returned to the model as error results without aborting the run.

Main endpoints:

| Method | Path | Description |
| - | - | - |
| `POST` | `/api/admin/login` | Exchange password for token (public) |
| `GET` | `/api/admin/session` | Check whether password is set / whether logged in (public) |
| `POST` | `/api/admin/logout` | Revoke token |
| `GET/PUT/DELETE` | `/api/admin/model/config` | Query / update / clear model configuration |
| `POST` | `/api/admin/model/config/refresh` | Refresh current node after external DB edit |
| `GET/PUT` | `/api/admin/agent/config` | System prompt, compaction policy, built-in tool & skill toggles |
| `GET/POST` | `/api/admin/custom-tools`, `/api/admin/custom-skills` | List and create custom tools / skills |
| `PUT/DELETE` | `/api/admin/custom-tools/{name}`, `/api/admin/custom-skills/{name}` | Update and delete |
| `GET/DELETE` | `/api/admin/sessions`, `/api/admin/sessions/{id}`, `/api/admin/sessions/{id}/messages` | Sessions and message history |
| `GET/PUT` | `/api/admin/permissions` | Permissions |
| `GET` | `/api/admin/audit/logs?lines=&keyword=` | Audit logs |
| `GET` | `/api/admin/metrics` | Metrics |

### 6. Extensions & Production Configuration

While keeping default behavior unchanged, the scaffold integrates AgentScope Java 2.0.5 official extensions and production capabilities; all features are off by default or keep backward-compatible defaults, and can be enabled as needed via `application.yml` or environment variables.

#### 6.1 Official Extensions

| Capability | Config Prefix | Description |
| - | - | - |
| MCP Tools | `demo.agent.mcp.*` | Supports `stdio` / `sse` / `streamable-http` with connection lifecycle managed by Harness; supports allow/deny/strict-allow, tool filtering, and registration listeners |
| RAG Knowledge Base | `demo.agent.rag.*` | `provider=simple` (in-memory vector store + DashScope/OpenAI Embedding) or `bailian`; `mode=tool` exposes a retrieval tool, `mode=auto` retrieves and injects context before each call; optional startup directory import |
| Mem0 Long-Term Memory | `demo.agent.long-term-memory.*` | Application-layer integration built on `Mem0Client` with bounded per-userId cached store instances; `mode=record/retrieve/both` injects retrieved memories before calls and records conversations afterward |
| Sandbox & Filesystem | `demo.agent.filesystem.*` | Supports `local` / `docker` / `kubernetes` / `e2b` / `daytona` / `agentrun` / `remote`; unified `isolation-scope` (default `USER` multi-tenant bucketing); backward-compatible with legacy `demo.agent.sandbox-enabled` |
| Skill Market | `demo.agent.skills.market.*` | Supports official Git / MySQL / PostgreSQL skill repositories; DB repos do not auto-create tables—run `db/schema-skill-mysql.sql` or `db/schema-skill-postgresql.sql` first |
| Skill Self-Learning & Curation | `demo.agent.skills.learning.*` | Skill management tools, promotion gates (`reject-all` / `local`), environment/canary/allowlist filtering; background curation runs via a long-lived maintenance Agent |
| External Channels | `demo.channel.*` | Supports Feishu / DingTalk / GitHub / GitLab / WeCom; callback path `/api/channels/**` is public by default (channels verify signatures themselves); `GatewayBootstrap` starts the gateway when enabled |

#### 6.2 SDK Core Capabilities

| Capability | Entry / Config | Description |
| - | - | - |
| Structured Output | `POST /api/chat/structured` | Request `{sessionId, input, schema}` synchronously returns `{runId, replyId, data}` matching JSON Schema; bypasses async run queue and history table |
| Model Fallback | `demo.model.fallback.*` | Automatically switches to official `fallbackModel` when primary model retries fail; fallback model is validated at startup and fails fast on error |
| Multimodal Messages | Attachment upload + `attachmentIds` | Images → `ImageBlock(Base64)`, audio/video → `DataBlock(Base64)`, text truncated and inlined |
| Tool Groups | `demo.agent.tool-groups.*` | Activates tools by group, supporting `META` / `SKILL` groups; automatically registers meta tool `reset_equipped_tools` when enabled |
| Per-Request Tools | `requestTools` in `POST /api/chat/runs` | Carries tool schemas on a single request, injected via `RequestToolProvider` and `RuntimeContext` for that run only |
| External Execution Tools | `demo.agent.external-tools.enabled=true` | Sample tool `external_sync` pauses upon invocation and emits `external_execution_required`; next request resumes by supplying results via `externalExecutions` |
| Built-in Middleware | `demo.agent.middleware.final-answer-filter-enabled` | Enables the official final-answer filter middleware by config |
| 6 Permission Levels | `GET/PUT /api/chat/sessions/{sessionId}/permission-level` | `ask` / `accept_edits` / `auto` / `explore` / `dont_ask` / `full` |
| Redis Session & Distributed Store | `agentscope.redis.*` / `agentscope.distributed.*` / `agentscope.state.store=redis` | Shares `JedisPooled`; supports Redis session state storage and `RedisDistributedStore`; `demo.run.rate-limit-backend=redis` enables multi-node sliding-window rate limiting |
| Multi-Tenant Isolation | `demo.agent.filesystem.isolation-scope=USER` | Buckets workspaces by user; `remote` mode requires distributed storage, `kubernetes` mode requires `warm-pool-name` |

#### 6.3 Engineering Capabilities

- **Redis rate limiting**: `docker-compose.yml` includes a Redis service with health check; `scripts/dev-up.sh` waits for both Kafka and Redis; `demo.run.rate-limit-backend=redis` uses a Lua ZSET sliding window to share quotas across nodes (requires synchronized node clocks).
- **Multi-node model config broadcast**: when `demo.model.broadcast.enabled=true`, broadcasts lightweight `SAVE/CLEAR/REFRESH` events (no secrets) over a dedicated Kafka Topic; each node consumes with a unique consumer group and re-reads the DB to refresh its local model.
- **Observability**: `demo.observability.otel.enabled=true` enables OTLP HTTP export (configurable `service-name` / `timeout`); `demo.observability.metrics.prometheus-enabled=true` registers `PrometheusMeterRegistry` and exposes `/actuator/prometheus` via Actuator.
- **OSS attachment storage**: `demo.attachment.storage=oss` uses the Alibaba Cloud OSS SDK for put/get/delete with object keys `{prefix}/{yyyy-MM-dd}/{attachmentId}{ext}`; credentials are injected only from environment variables or local git-ignored files.
- **New endpoints**: `POST /api/chat/structured`, `GET /api/chat/sessions/{sessionId}/pending-external-executions`; `POST /api/chat/runs` adds optional fields `requestTools` and `externalExecutions`.

## Directory Structure

```text
starter/src/main/java/org/example
├── App.java                                      # @SpringBootApplication 启动类
├── scaffold/                                     # 脚手架层：Agent 装配 + 通用能力（工具等为示例实现）
│   ├── common/crypto/
│   │   └── SensitiveTextCipher.java              # 通用敏感文本 AES-256-GCM 加解密（ENC1: 密文，不依赖业务模型）
│   ├── config/
│   │   └── AgentConfiguration.java               # Tool / Middleware / HarnessAgent 装配
│   ├── controller/
│   │   └── model/
│   │       ├── dto/ModelConfigResponse.java      # HTTP 响应 DTO（脱敏 API Key）
│   │       └── ModelConfigController.java        # 模型配置管理 HTTP 接口（查询 / 更新 / 删除 / 刷新）
│   ├── model/
│   │   ├── config/
│   │   │   ├── ModelConfiguration.java           # 模型存储 / 加密 / Provider / ReloadableModel / 配置服务装配
│   │   │   └── ModelConfig.java                  # 已解析生效的模型配置（来源 DATABASE / PROPERTIES）
│   │   ├── service/
│   │   │   ├── ModelConfigInput.java             # 配置服务入参（管理端 / CLI 共用）
│   │   │   └── ModelConfigService.java           # 启动加载 / 字段继承 / 校验 / 保存 / 热刷新
│   │   ├── persistence/
│   │   │   ├── StoredModelConfig.java            # 模型配置表行对象
│   │   │   ├── ModelConfigSql.java               # 模型配置表 SQL 集中定义（? 占位符）
│   │   │   ├── ModelConfigStore.java             # 模型配置持久化接口（单条默认配置）
│   │   │   └── JdbcModelConfigStore.java         # 模型配置表 JDBC 实现（JdbcTemplate + 事务，启动校验表存在）
│   │   ├── provider/
│   │   │   ├── ModelStrategy.java                # 厂商标识、特有校验与客户端构建策略
│   │   │   ├── DashScopeModelStrategy.java       # 百炼客户端构建策略
│   │   │   ├── OpenAiModelStrategy.java          # OpenAI 兼容客户端构建策略与 base-url 校验
│   │   │   └── ModelProvider.java                # 策略注册表 + 节点内 Model 缓存（不序列化到分布式缓存）
│   │   └── runtime/ReloadableModel.java          # 可原子替换底层 Model 的委托，供 HarnessAgent 长期持有
│   ├── properties/
│   │   ├── AgentProperties.java                  # @ConfigurationProperties("demo.agent")
│   │   ├── AgentStateProperties.java             # @ConfigurationProperties("agentscope.state")
│   │   ├── ModelProperties.java                  # @ConfigurationProperties("demo.model") 兜底模型配置
│   │   └── ModelCryptoProperties.java            # @ConfigurationProperties("agentscope.model.crypto")
│   ├── component/
│   │   ├── tools/WorkspaceTools.java             # 示例工具（注解式）：时间 / 计算器 / 保存笔记
│   │   ├── tools/DeleteNoteTool.java             # 示例工具（ToolBase）：删除笔记 + 内置权限检查
│   │   ├── AuditLogMiddleware.java               # 审计日志中间件（5 个钩子）
│   │   ├── StopOnAllDeniedMiddleware.java        # 全部工具被拒绝时停止循环
│   │   └── EventPrinter.java                     # AgentEvent 流式事件渲染 + HITL 事件收集
│   ├── persistence/
│   │   ├── config/PersistenceConfiguration.java  # DataSource / AgentStateStore / PermissionStateStore 装配
│   │   ├── PermissionSql.java                    # 权限表 SQL 集中定义（全部使用 ? 占位符）
│   │   ├── PermissionStateStore.java             # 权限状态持久化接口（按 userId + sessionId）
│   │   ├── JdbcPermissionStateStore.java         # 权限表 JDBC 实现（启动校验表存在，不建表）
│   │   └── PermissionAwareAgentStateStore.java   # AgentStateStore 装饰器：新会话注入默认权限、权限变更落库
│   ├── state/
│   │   └── TrimmingAgentStateStore.java          # AgentStateStore 装饰器：落库前裁剪上下文
│   └── workspace/WorkspaceInitializer.java       # 工作区准备钩子（Agent 构建前调用，生产可提前准备）
└── demo/                                         # 演示初始化与演示运行内容（生产环境可删除）
    ├── init/
    │   ├── DemoPermissionPolicy.java             # 示例默认权限规则模板
    │   ├── DemoPermissionConfiguration.java      # 注册默认 PermissionContextState Bean
    │   └── DemoWorkspaceInitializer.java         # 启动时从 workspace-template 复制示例工作区文件（幂等）
    ├── channel/ChannelDemo.java                  # ChatUiChannel / SendOptions 演示
    └── runner/AgentDemoRunner.java               # ApplicationRunner：概览 / 引导演示 / 交互对话 / HITL 确认
```

Additional structures for Async Run / SSE / Kafka / Observability (in the `scaffold` layer):

```text
scaffold/
├── admin/                        # AdminTokenService、AdminConfigService、AdminQueryService、AdminRegistryService、AdminAuthWebFilter
├── attachment/                   # AttachmentStorage、本地 / OSS 存储策略与附件服务
├── auth/                         # AuthConfiguration、AuthWebFilter、ApiKeyIdentityProvider、RequestIdentity
├── chat/
│   ├── config/RunConfiguration.java          # Run 业务服务、Worker、Reaper、发布器、SSE 服务装配（按 role 条件）
│   ├── event/                                # RunEvent/RunEventType/EventCoordinate、事件日志接口、聚合发布器
│   ├── memory/                               # InMemoryRunQueue、InMemoryRunEventLog（仅本地/测试）
│   ├── queue/                                # RunQueue、RunCommand、处理器与不可用异常
│   ├── run/                                  # ChatRunService、RunStatus、RunStateMachine
│   ├── session/                              # ChatSessionService、SessionConfiguration、SessionRetentionService、RetentionConfiguration
│   ├── sse/RunSseService.java                # SSE 游标校验、重放 + tail、心跳、终态兜底
│   └── worker/                               # RunWorker、RunLeaseManager、RunReaper、WorkerLifecycle
├── kafka/                        # KafkaConfiguration、KafkaRunQueue、KafkaRunEventLog、Topic/分区/初始化
├── controller/
│   ├── admin/                                # 管理后台接口（登录 / 模型 / 系统提示词 / 会话 / 权限 / 自定义工具与技能 / 审计 / 指标）
│   ├── advice/GlobalExceptionHandler.java    # 统一错误体 {code, message, traceId}
│   ├── chat/ChatRunController.java           # Run API / SSE / 取消 / 历史消息
│   ├── chat/ChatSessionController.java       # 会话列表 / 新建 / 删除
│   ├── chat/ChatPageController.java          # 聊天页面入口（/chat → static/chat.html，/ 重定向）
│   ├── chat/dto/                             # HTTP 请求/响应 DTO
│   └── identity/IdentityController.java      # 当前用户信息（/api/me）
├── observability/                # TraceFilter、RunMetrics、Micrometer/OTel 装配
├── persistence/
│   ├── config/                   # 数据源与启动校验（缺表快速失败）
│   ├── message/                  # ConversationMessage、JdbcConversationMessageStore、MessageSql
│   ├── run/                      # AgentRunRecord、JdbcAgentRunStore、AgentRunSql
│   └── session/                  # ChatSessionRecord、JdbcChatSessionStore、ChatSessionSql
├── runtime/                      # 契约 AgentRuntime/AgentRuntimeEvent、AgentEventMapper、DefaultAgentRuntime、AgentFactory
└── properties/                   # Agent/Run/Retention/Auth/Observability/Resilience/Compaction 等配置绑定
```

Resource directories:

- `starter/src/main/resources/application.yml`: all externalized configuration (including `demo.run.*` / `demo.retention.*` defaults)
- `starter/src/main/resources/application-docker.yml`: docker profile sample (overrides only Kafka bootstrap servers and runtime role)
- `starter/src/main/resources/db/`: database initialization scripts (`schema-*.sql`)
- `starter/src/main/resources/workspace-template/`: workspace template (`AGENTS.md`, `MEMORY.md`, `knowledge/`, `skills/`, `subagents/`, `tools.json`)
- `starter/src/main/resources/skills/`: classpath skill repository sample
- `starter/src/main/resources/static/`: built-in chat UI (`chat.html` / `chat.css` / `chat.js`) and admin console (`admin.html` / `admin.css` / `admin.js`), zero-build bundled in the JAR
- `docs/images/`: README UI screenshots (chat UI and admin console)
- Repo root `docker-compose.yml` (Kafka KRaft only), `.env.example`, `scripts/dev-up.sh`: local dependency orchestration and startup script

## Component-to-Code Mapping

| Capability | Implementation | Notes |
| - | - | - |
| Agent | `AgentConfiguration#harnessAgent` | Assembled with `HarnessAgent.builder()`, `destroyMethod = "close"` |
| Messages & Events | `EventPrinter`, `AgentDemoRunner#printMessageDemo`, `streamWithHitl` | `Msg` / `ContentBlock` and `AgentEvent` streaming events |
| Middleware | `AuditLogMiddleware`, `StopOnAllDeniedMiddleware` | 5 hooks: onAgent / onReasoning / onActing / onModelCall / onSystemPrompt |
| Model | `ModelConfiguration` (`ModelConfigService` + `ModelProvider` + `ReloadableModel`) | DB `agentscope_model_config` first, `demo.model.*` fallback; AES-GCM encrypted key; startup load + hot refresh; offline info mode when no key is available |
| Permission System | `DemoPermissionPolicy` (demo init), `DeleteNoteTool#checkPermissions`, `JdbcPermissionStateStore` | Rules (ALLOW/ASK/DENY) + mode + tool built-in checks + HITL confirmation; default permission template belongs to demo init; permission context persisted per session |
| Tool | `WorkspaceTools` (annotations), `DeleteNoteTool` (ToolBase) | Registered into `Toolkit`; annotation-based tools auto-inject `RuntimeContext` |
| Context & AgentState | `RuntimeContext`, `JdbcAgentStateStore` + `TrimmingAgentStateStore` + `PermissionAwareAgentStateStore` | Isolated by `(userId, sessionId)`, AgentState trimmed and persisted to `agentscope_sessions` |
| Harness Architecture | `AgentConfiguration#harnessAgent` | Layers workspace / memory / compaction / filesystem capabilities on top of the ReAct loop |
| Context Compaction | `CompactionConfig` + `ToolResultEvictionConfig` | Summarizes when message count exceeds threshold; spills oversized tool outputs to disk with preview |
| Workspace | `WorkspaceInitializer` hook + `DemoWorkspaceInitializer` + `workspace-template/` | Scaffold only defines the "ready before Agent build" lifecycle point; sample files copied by demo init |
| Memory | `MemoryConfig` | Daily log `memory/YYYY-MM-DD.md` + long-term memory `MEMORY.md` |
| Filesystem | `LocalFilesystemSpec` (default) | Overlay semantics + `ROOTED` path restriction + configurable shell timeout / output limit |
| Sandbox | `DockerFilesystemSpec` (`sandbox-enabled=true`) | Container-isolated file operations and shell execution, `IsolationScope.USER` |
| Subagent | `workspace-template/subagents/researcher.md`, `SubagentDeclaration` | Workspace declarations + code-declared `reviewer` + built-in `general-purpose` |
| Skill | `workspace-template/skills/weekly-report`, `resources/skills/code-explainer` | Workspace auto-discovery + `ClasspathSkillRepository` |
| Plan Mode | `enablePlanMode()` / `enterPlanMode()` / `exitPlanMode()` | `plan_enter` / `plan_write` / `plan_exit` and `todo_write` |
| Channel | `ChannelDemo` | `agent.channel(ChatUiChannel.create())`, `SendOptions` |

## Spring Management

All components are managed as Spring Beans so modules can be easily replaced or extended:

- Model: assembled centrally by `ModelConfiguration`:
  - `ModelConfigService` reads `agentscope_model_config` on startup (preferring an enabled record with empty fields inheriting `demo.model.*`, or falling back wholly to `demo.model.*`), handling validation, API key decryption, and model initialization;
  - `ModelProvider` selects the vendor implementation via the `ModelStrategy` registry and caches model clients: `provider=dashscope` uses `DashScopeChatModel`, `provider=openai` uses `OpenAIChatModel` (`base-url` required); concrete strategies auto-register via `@Component`, and `ModelConfiguration` injects only the strategy list, so adding a new provider requires no changes to `ModelConfiguration` or `ModelProvider`;
  - `ReloadableModel` implements `Model` and is injected as the sole `Model` Bean into `HarnessAgent`; calling `ModelConfigService#refresh()` atomically swaps the underlying model, keeping the old one on failure;
  - `SensitiveTextCipher` (generic utility in `scaffold.common.crypto`) encrypts database API keys with AES-256-GCM (`ENC1:` prefix); logs and `toString` emit only masked summaries;
  - `ModelConfigController` (`scaffold.controller.model`) exposes `/api/model/config` query / update / delete / refresh endpoints, returning masked keys only.
- Multi-node deployment: `Model` is cached only inside each node's process while the database config is the shared source of truth; current save and `/refresh` endpoints hot-refresh only the receiving node—see "1.4 Multi-Node `/refresh` & MQ Adapter Notes" for cross-node notifications and local testing.
- Tools: `WorkspaceTools` and `DeleteNoteTool` are Beans injected into `harnessAgent` and registered into the same `Toolkit`.
- Middleware: `AuditLogMiddleware` and `StopOnAllDeniedMiddleware` are Beans that can be added or removed as needed.
- Permissions: default `PermissionContextState` template is supplied by an optional Bean; the demo layer constructs it via `DemoPermissionConfiguration` + `DemoPermissionPolicy` using `demo.agent.permission-mode`; the scaffold layer ships no built-in demo rules and uses a neutral "empty rules + DEFAULT mode" template when no Bean is provided.
- State & permissions: the `AgentStateStore` Bean chain is `PermissionAwareAgentStateStore -> TrimmingAgentStateStore -> JdbcAgentStateStore`, sharing the same `DataSource` with `JdbcPermissionStateStore` (SQLite by default).
- Workspace: `AgentConfiguration` prepares the workspace before building `HarnessAgent` via an optional `WorkspaceInitializer` hook; the demo layer's `DemoWorkspaceInitializer` copies the sample template at container startup (without overwriting existing files) so the complete workspace is visible even in offline mode; without a hook, the scaffold only creates the directory (production environments typically pre-provision it).
- Harness feature toggles: `compaction-enabled`, `memory-enabled`, `plan-mode-enabled`, `skills-enabled`, `subagents-enabled`, `sandbox-enabled`.

## Database Persistence (SQLite Default, Multi-DB Supported)

### Initialization & Schema

**DDL statements are never concatenated in Java code**; they are maintained centrally in `starter/src/main/resources/db/schema-*.sql` and executed by the deployer before first startup (see "0.1 Database Initialization & Backup" above). The app only verifies table existence and fails fast if any are missing.

| Table | Maintainer | Contents |
| - | - | - |
| `agentscope_sessions` | Official `JdbcAgentStateStore` (`agentscope-extensions-jdbc`) | AgentState and other state JSON stored by `(session_id, state_key, item_index)` with a `version` column for CAS optimistic concurrency |
| `agentscope_permission_state` | `JdbcPermissionStateStore` | Keyed by `(user_id, session_id)`, stores permission `mode` and full `PermissionContextState` JSON (rules + working directory), with `updated_at` timestamp (epoch ms) |
| `agentscope_model_config` | `JdbcModelConfigStore` | Single default model config row (fixed `id=1`); empty fields inherit `demo.model.*`, `api_key_encrypted` stores only `ENC1:`-prefixed AES-256-GCM ciphertext, `updated_at` timestamp (epoch ms) |
| `agent_run` | `JdbcAgentRunStore` | Long-running task state (`QUEUED/RUNNING/COMPLETED/FAILED/CANCELLED`), lease `lease_owner/lease_until`, `attempt` fencing, `cancel_requested`, idempotency key, and usage summary; unique constraints on `(user_id, idempotency_key)` and `(session_id, active_key)` enforce idempotency and single active run per session |
| `conversation_message` | `JdbcConversationMessageStore` | Session user/assistant messages with `content_encrypted` storing only `ENC1:` ciphertext; indexed on `(session_id, created_at)` for cursor pagination, retention cleanup, and history API |
| `agentscope_admin_config` | `JdbcAdminConfigStore` | Admin console runtime overrides (system prompt, compaction toggle & thresholds, disabled tools/skills), stored as string key-value pairs and read on every Agent creation |
| `agentscope_custom_tool` | `JdbcCustomRegistryStore` | Custom HTTP tools added via admin UI: description, input JSON Schema, HTTP method, URL template, static headers, timeout, enabled flag |
| `agentscope_custom_skill` | `JdbcCustomRegistryStore` | Custom skills added via admin UI: description + Markdown body + enabled flag; overrides built-in skill of the same name at runtime |
| `agentscope_attachment` | `JdbcAttachmentStore` | Chat attachment metadata: original filename, MIME, size, storage strategy, and locator key; bytes are handled by the `AttachmentStorage` strategy (currently fixed local directory) |

The `agentscope_sessions` schema must match the dialect of the `agentscope-extensions-jdbc` version in use (documented in the SQL file header); verify when upgrading the extension. The default SQLite file is `.agentscope/agentscope.db`—see "0.1 Database Initialization & Backup" for backup and restore.

### Configuration

DataSource configuration in `application.yml`:

```yaml
spring:
  datasource:
    url: jdbc:sqlite:.agentscope/agentscope.db
    driver-class-name: org.sqlite.JDBC
```

- Automatically creates the parent directory for the SQLite database file on startup (directory only, no table creation).
- SQLite connection pool is pinned to a single connection (`maximumPoolSize=1`) to prevent `SQLITE_BUSY` from concurrent writes.

### SQL Management Conventions

- **DDL**: lives exclusively in `resources/db/schema-*.sql`; Java code contains no `CREATE / ALTER / DROP` DDL statements.
- **DML**: centrally defined as complete SQL constants in `PermissionSql` / `ModelConfigSql` / `AgentRunSql` / `MessageSql` (no inline string concatenation), consistently using `?` placeholders bound via `PreparedStatement`.
- **Official storage**: DML for `agentscope_sessions` is managed by the `agentscope-extensions-jdbc` dialect implementation (also fully parameterized) and is not re-implemented here.
- **Cross-DB writes**: permission and model config tables use a portable "`UPDATE` first within a transaction, then `INSERT` if 0 rows affected" pattern, avoiding vendor-specific upsert syntax.

### AgentState Persistence & Trimming

Harness already performs runtime context compaction (`triggerMessages=30`, `keepMessages=10`); the persistence layer adds an extra safeguard
to prevent unbounded state JSON growth if compaction is disabled, fails, or context spikes abnormally:

```yaml
agentscope:
  state:
    context-keep-messages: 40   # 落库保留的上下文消息条数（含 compaction 摘要）；0 表示关闭裁剪
```

- **When trimming runs**: activates only when `context` exceeds `context-keep-messages`; applies to both `save` and `saveIfVersion`, never to reads; states within the limit are persisted verbatim, and `0` disables trimming.
- **Trimming rules** (`TrimmingAgentStateStore`): selects messages without mutating content—retains the most recent compaction summary message + the latest N messages; preserves the most recent user message within budget; ensures the trimmed suffix never starts with a TOOL message to avoid orphaned tool results. Thinking blocks and summary bodies are preserved intact.
- **Preserved fields**: `permissionContext`, `toolContext`, `tasksContext`, `planModeContext`, `summary`, `replyId`, `curIter`, `shutdownInterrupted`, etc. are all preserved intact. Because this project enables plan mode, task lists, and subagents, trimming replaces only `context` and must never clear these fields, otherwise runtime state recovery would break.
- **Versioning**: `TrimmingAgentStateStore` fully delegates `supportsVersioning` / `getVersioned` / `saveIfVersion` so wrapping never loses CAS optimistic concurrency.

### Read / Write Flow

1. **New session**: when `getVersioned` finds no `agent_state`, it checks the permission table first; if still absent, it uses the demo layer's `PermissionContextState` Bean (built by `DemoPermissionConfiguration` / `DemoPermissionPolicy` from `demo.agent.permission-mode`) as default permissions and returns an initial AgentState with `version=0`.
2. **Persisting permission changes**: after `/perm` switches mode or HITL confirmation adds an ALLOW rule, the framework saves `agent_state`, and `PermissionAwareAgentStateStore` syncs `permissionContext` to the permission table once the save (including CAS) succeeds; no sync occurs if `saveIfVersion` fails due to conflict.
3. **Existing session**: after loading `agent_state`, permission context is backfilled from the permission table as the source of truth so restarts never overwrite runtime permissions with the static default template; legacy records having only `agent_state` without a permission row are backfilled into the permission table, and records with an empty permission context are filled from the default template.
4. **Deleting a session**: `delete(userId, sessionId)` deletes both `agent_state` and the permission table record.
5. **Not setting `builder.permissionContext`**: in AgentScope 2.0.5, `ReActAgent` overwrites database permissions on initial session load if the builder supplies an initial permission context; injecting initial permissions only for new sessions via the decorator ensures runtime changes like `BYPASS` survive restarts.

### Switching to Other Databases

1. Replace `spring.datasource.*` with the target database URL / driver / username / password and add the corresponding JDBC driver dependency in `starter/pom.xml`;
2. Initialize tables with the matching script: the repo ships `db/schema-mysql.sql`; for PostgreSQL / H2 / others, adapt column types from that script to your target dialect (`agentscope_sessions` must match the official extension dialect).

- AgentState: official `AbstractJdbcDialect` auto-detects SQLite / MySQL / PostgreSQL / H2 via SPI and uses the matching dialect to read/write `agentscope_sessions`.
- Permission table: `JdbcPermissionStateStore` uses portable cross-DB SQL, with column types chosen per DB in `schema-*.sql` (MySQL `LONGTEXT`, H2 `CLOB`, SQLite/PostgreSQL `TEXT`).
- Model config table: `JdbcModelConfigStore` likewise uses portable SQL; `stream` / `enabled` use `INTEGER` / `TINYINT` boolean semantics in SQLite/MySQL and can be adjusted to `BOOLEAN` for other dialects.

### Testing

```bash
mvn -pl starter test
```

The test database runs `db/schema-sqlite.sql` first to mirror deployer table creation (the app does not auto-create tables):

- `SqlitePersistenceTest`: official dialect auto-detection, AgentState CRUD + CAS versioning, permission table CRUD, restart recovery, and default permission isolation.
- `TrimmingAgentStateStoreTest`: over-limit trimming, within-limit verbatim save, summary retention, latest user retention, TOOL suffix cleanup, disabling trimming, version delegation, and CAS pass-through.
- `HarnessAgentPersistenceIntegrationTest`: real `HarnessAgent` switching permission modes, mutating AgentState, and reconstructing the Agent from SQLite.
- `PersistenceConfigurationTest`: Spring wiring (SQLite DataSource, init script DDL, Store Bean read/write & CAS, `agentscope.state.*` config-driven trimming, fail-fast prompt on missing tables).
- `SensitiveTextCipherTest`: generic AES-GCM encrypt/decrypt round-trip, random IV, wrong key / ciphertext tampering, missing key, rejecting plaintext and invalid args.
- `JdbcModelConfigStoreTest`: model config table CRUD, nullable fields, fail-fast on missing tables.
- `ModelConfigServiceTest`: DB-first and field inheritance, fallback to `demo.model.*` when disabled/absent, offline mode, hot refresh success and old-model retention on failure, encrypt/keep/clear key on save, invalid config rejection.
- `ModelConfigurationTest`: Spring wiring loading DB config on startup, offline startup, fail-fast on missing tables.
- `ModelProviderTest`: strategy selection, custom strategy registration, vendor-specific validation, per-node cache reuse for identical config, and isolation across distinct Provider instances.
- `ModelConfigControllerTest`: HTTP query / update / refresh / delete, masked responses, `400` on invalid params, offline status response.
- Extension tests: `McpToolsConfigFactoryTest`, `RagComponentsTest`, `LongTermMemoryTest`, `SkillComponentsTest`, `ChannelGatewayLifecycleTest`, `ToolAdvancedTest`, `AgentFactoryToolGroupTest`, `StructuredOutputServiceTest`, `ChatStructuredControllerTest`, `RunInputMetadataCodecExtendedTest`, `ChatRunServiceExtendedTest`, `PermissionLevelSixModesTest`, `RateLimiterTest`, `SandboxFilesystemSpecFactoryTest`, `ModelFallbackAndBroadcastTest`, `OssAttachmentStorageTest`.
- Async run / SSE tests (all default to in-memory queue and in-memory event log, with no external Kafka or network dependency):
  - `RunStateMachineTest`, `JdbcAgentRunStoreTest`, `JdbcConversationMessageStoreTest`: run state machine, CAS/lease/idempotency unique constraints, message encryption/decryption, and cursor pagination;
  - `ChatRunServiceTest`: creation/idempotent replay/idempotency conflict/single-session active `409`/active limit `429`/rate limit `429`, enqueue failure convergence, idempotent cancel, history pagination, and ownership checks;
  - `RunWorkerTest`, `RunWorkerCancelTest`, `RunLeaseManagerTest`, `RunReaperTest`: event mapping, terminal ordering, timeout, cancellation, partial output persistence, lease renewal/fencing, Reaper reclaiming expired leases and re-dispatching stalled commands;
  - `RunEventPublisherTest`: delta coalescing window/char threshold, event ordering, terminal closure, write failure retry and skip;
  - `RunSseServiceTest`: replay from offset + tail, `Last-Event-ID` precedence, cursor `400`/`410`, heartbeat without id, disconnect not cancelling run, synthetic terminal event and DB fallback, mid-stream exception to `run_failed`;
  - `ChatRunControllerTest`: WebTestClient coverage for create `202`/`200`, query, cancel `202`/`200`, history pagination, auth `401`/ownership `404`, SSE headers, and pre-stream JSON errors;
  - `WorkerLifecycleTest`: idempotent start/stop, grace period wait, grace timeout releasing lease back to `QUEUED` without terminal state, Reaper/queue lifecycle;
  - `SessionRetentionServiceTest`, `RunPropertiesTest`: batched retention cleanup preserving active runs, config defaults/kebab-case binding/invalid value validation.

Real Kafka cluster integration test (`RunSseKafkaIT`) is skipped by default; enable explicitly after starting local Compose Kafka:

```bash
docker compose up -d --wait
KAFKA_IT_ENABLED=true KAFKA_BOOTSTRAP_SERVERS=localhost:9092 \
  mvn -pl starter test -Dtest=RunSseKafkaIT
```

## Notes

- When `agentscope_model_config` has no enabled record and Spring property `demo.model.api-key` is empty (default placeholder reads `DASHSCOPE_API_KEY`),
  `ModelConfigService` marks the model inactive while `ReloadableModel` is still injected into `HarnessAgent` as the `Model` Bean; the app still starts, initializes the workspace, and prints the offline component map for easy code exploration.
  Actually invoking the model throws an exception with setup instructions; once configured and `ModelConfigService#refresh()` is called, it atomically switches to the live model.
- Workspace, state, and memory are generated by default under `.agentscope/` in the launch directory (added to `.gitignore`).
- The demo workspace template (`resources/workspace-template/`) and sample workspace initializer (`DemoWorkspaceInitializer`) are demo content; in production, pre-provision workspace files or delete the `org.example.demo` package.
- API usage strictly aligns with AgentScope Java 2.0.5 (official docs: <https://java.agentscope.io/v2.0.5/zh/docs/quickstart>).
