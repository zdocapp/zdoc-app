<p align="center">
  <img src="https://whisper.money/images/og_whisper_money.png?20260215075346" alt="Whisper Money" width="100%">
</p>
<p align="center">
<a href="https://zdoc.app/de/whisper-money/whisper-money">Deutsch</a> |
<a href="https://zdoc.app/es/whisper-money/whisper-money">Español</a> |
<a href="https://zdoc.app/fr/whisper-money/whisper-money">français</a> |
<a href="https://zdoc.app/ja/whisper-money/whisper-money">日本語</a> |
<a href="https://zdoc.app/ko/whisper-money/whisper-money">한국어</a> |
<a href="https://zdoc.app/pt/whisper-money/whisper-money">Português</a> |
<a href="https://zdoc.app/ru/whisper-money/whisper-money">Русский</a> |
<a href="https://zdoc.app/zh/whisper-money/whisper-money">中文</a>
</p>

# Whisper Money

<img src="https://github.com/whisper-money/whisper-money/actions/workflows/ci.yml/badge.svg" /> [![CC BY-NC 4.0][cc-by-nc-shield]][cc-by-nc]

**了解个人财务最安全的方式。**

Whisper Money 是一款隐私优先的个人财务管理应用，帮助你追踪、分类并理解自己的支出。我们不出售你的数据，也不会为广告而对你进行画像。整个代码库完全公开，你可以确切查看数据的去向。

> 💬 **加入我们的社区：** 无论你是寻求帮助的用户，还是希望贡献代码的开发者，我们都欢迎你加入 [Discord 服务器](https://discord.gg/m8hUhx6D9D)！分享反馈、提出问题、讨论新功能，或只是与志同道合的隐私爱好者一起交流。

## 现已采用 Rust

自 v1.0.0 起，后端运行在 [Laravel Rust](https://laravel.com/rust/docs/0.x) 之上，它是对最初使用的 Laravel（PHP）应用的 1:1 替代。在同一台服务器、同一个数据库和同一个账户上进行的生产环境实测显示，主要页面的响应速度快了 31 %，加载完成时间提前了 32 %：[逐页数据](rust/README.md#performance-php-vs-rust)。

已经在自托管 0.x 版本？在拉取新镜像之前，请先阅读[从 0.x 升级](#upgrading-from-0x)。

## 功能特性

- 🔐 **隐私优先** — 数据归你所有，我们绝不出售。自行托管它，将 AI 指向[本地模型](#ai-provider)并[关闭遥测](#telemetry)，让一切完全保留在你自己的基础设施上
- 🏦 **银行账户管理** — 在一处追踪多个账户：手动录入、从导入文件生成，或通过[开放银行](#bank-connections-open-banking)直接从你的银行同步
- 📊 **交易分类** — 自动与手动分类
- 🤖 **自动化规则** — 设置规则以自动分类交易
- 📈 **财务洞察** — 理解你的消费模式

## 技术栈

- **后端：** [Laravel Rust](https://laravel.com/rust/docs/0.x)（Axum 与 Tokio），位于 [`rust/`](rust/README.md)
- **前端：** React 19、Inertia.js v3、TypeScript
- **样式：** Tailwind CSS v4
- **数据库：** MySQL 8，同时承载队列、缓存，以及默认情况下的会话
- **Redis：** 可选，用于会话
- **测试：** `cargo test` 与 Vitest

## 设计系统

界面遵循一套构建于 shadcn/ui 与 Tailwind token 之上的小型设计系统：

- [`docs/design-system.md`](docs/design-system.md)：相关规则（token、组件、金额、图表、页面模式）以及已知缺口目录。
- [whisper.money/design-system](https://whisper.money/design-system)：真实组件的实时预览，支持浅色/深色、隐私模式与图表主题切换。

## 本地运行

想试用应用，请[运行 Docker 镜像](#running-with-docker-production-image)。若要参与开发，你需要 [Rust](https://rustup.rs)（rustup 会安装固定版本的工具链）、[Bun](https://bun.sh)、带 npm 的 Node.js（某个安装脚本会调用它）、用于数据库的 Docker，以及用于加载数据库结构的 `mysql` 客户端。

1. **克隆仓库并启动 MySQL：**

```bash
git clone https://github.com/whisper-money/whisper-money.git
cd whisper-money
docker run -d --name whisper-money-mysql -p 127.0.0.1:3306:3306 \
  -e MYSQL_ROOT_PASSWORD=secret -e MYSQL_DATABASE=whisper_money mysql:8.0
```

2. **启动后端：**

```bash
cd rust
cp .env.example .env          # then set DB_PASSWORD=secret
cargo run -- key:generate
cargo run -- migrate
cargo run                     # http://localhost:8000
```

3. **启动 Vite**，在仓库根目录的另一个终端中运行，以获得带热重载的前端：

```bash
bun install
export WAYFINDER_COMMAND="env APP_BASE_PATH=. LOG_CHANNEL=stderr rust/target/debug/whisper-money wayfinder:generate"
bun run dev
```

应用位于 **<http://localhost:8000>**。邮件（例如验证新账户的邮件）会写入后端的输出。测试、工作进程与调度器以及数据库结构等其余内容见 [`rust/README.md`](rust/README.md)。

## 使用 Docker 运行（生产镜像）

`ghcr.io/whisper-money/whisper-money` 在一个容器中包含了所有组件：Web 服务器、队列工作进程和调度器。`latest` 是最新构建；若要固定在某个版本，请使用其标签（`1.0.0`、`1.0` 或 `1`）。

1. **获取仓库**（以取得其 Compose 文件），并复制生产环境文件：

```bash
git clone https://github.com/whisper-money/whisper-money.git
cd whisper-money
cp .env.production.example .env
```

2. **生成加密密钥**，并将其设置为 `.env` 中的 `APP_KEY`。请妥善保管：没有它，银行凭据和双因素密钥将无法读取。

```bash
docker run --rm ghcr.io/whisper-money/whisper-money:latest whisper-money key:generate --show
```

3. **设置 `DB_PASSWORD`**（在 `.env` 中），并将 `APP_URL` 设为你要打开应用的地址。任何其他地址（哪怕只是用 `127.0.0.1` 代替 `localhost`）都会显示 `400 Bad request`。

4. **启动服务：**

```bash
docker compose -f docker-compose.production.yml up -d
```

应用将可通过 `http://localhost:8080` 访问。在配置邮件提供商之前，邮件会写入容器的日志，其中包括验证新账户的链接：

```bash
docker compose -f docker-compose.production.yml logs app | grep verify-email
```

要使用其他端口，请在 `.env` 中将其设为 `APP_PORT`（`APP_PORT=3000`）并同步修改 `APP_URL`，然后再次运行 `up -d`。

若要将会话保存在 Redis 而非 MySQL 中，请在 `.env` 中设置 `SESSION_DRIVER=redis` 和 `REDIS_HOST=redis`，并同时启动可选服务：

```bash
docker compose -f docker-compose.production.yml --profile redis up -d
```

## 部署到 Coolify

Whisper Money 可以使用我们的 Docker Compose 模板轻松部署到 [Coolify](https://coolify.io)。

### 快速部署

1. 在 Coolify 中创建一个新资源，并选择 **Docker Compose**
2. 选择 **Empty Compose File** 作为来源
3. 粘贴我们模板的内容：
   👉 **[whisper-money.yaml](https://raw.githubusercontent.com/whisper-money/whisper-money/main/templates/coolify/whisper-money.yaml)**
4. 在任意装有 Docker 的机器上运行 `docker run --rm ghcr.io/whisper-money/whisper-money:latest whisper-money key:generate --show`，将其输出保存为 Coolify **Environment Variables** 中的 `APP_KEY`，然后部署！
5. 打开应用并注册。在设置 `MAIL_MAILER` 及其凭据之前，不会发送任何邮件：验证账户的链接位于 `whisper-money` 容器的日志中（搜索 `verify-email`）

模板包含：

- Whisper Money 应用容器
- 带健康检查的 MySQL 8.0 数据库
- 用于数据与存储的持久化卷
- 自动生成的数据库凭据

## 配置

### 必需的环境变量

Coolify 模板和 `.env.production.example` 已设置好标记为 ✓ 的变量。

| 变量               | 值 | |
| ------------------ | ----- | - |
| `APP_KEY`          | `whisper-money key:generate --show` 的输出，按上述步骤运行。若留空，每次启动都会生成新的密钥，上一次加密的内容将无法读取 | |
| `APP_URL`          | 应用对外提供服务的地址。其他主机（其子域名除外）会收到 `400` | ✓ |
| `DB_HOST`, `DB_PORT`, `DB_DATABASE`, `DB_USERNAME`, `DB_PASSWORD` | MySQL 数据库 | ✓ |
| `CACHE_STORE`      | `database`：容器不会以其他值启动 | ✓ |
| `QUEUE_CONNECTION` | `database`：容器不会以其他值启动 | ✓ |
| `MAIL_MAILER`      | `resend`（配合 `RESEND_API_KEY`）、`smtp`（配合 `MAIL_HOST`、`MAIL_PORT`、`MAIL_USERNAME` 和 `MAIL_PASSWORD`）、`ses`（配合 `AWS_ACCESS_KEY_ID`、`AWS_SECRET_ACCESS_KEY` 和 `AWS_DEFAULT_REGION`），或 `log`（仅将邮件写入容器日志） | ✓ |

### 可选环境变量

| 变量                    | 默认值  | 说明                                                                                                                              |
| ----------------------- | ------- | --------------------------------------------------------------------------------------------------------------------------------- |
| `DRIP_EMAILS_ENABLED`   | `true`  | 启用定时邮件（欢迎、引导、反馈）                                                                                                  |
| `REGISTRATION_ENABLED`  | `true`  | 设为 `false` 可关闭公开注册（`/register` 路由返回 403，且所有注册 CTA 均被隐藏），同时保持 `/login` 开放                          |
| `SUBSCRIPTIONS_ENABLED` | `false` | 启用 Stripe 订阅                                                                                                                  |
| `STRIPE_KEY`            | -       | Stripe 可发布密钥                                                                                                                 |
| `STRIPE_SECRET`         | -       | Stripe 密钥                                                                                                                       |
| `STRIPE_WEBHOOK_SECRET` | -       | Stripe Webhook 签名密钥                                                                                                           |
| `AI_PROVIDER`           | `gemini`| 所有 AI 功能的 AI 提供商（`gemini`、`ollama` 或 `openai-compatible`）                                                             |
| `ENABLEBANKING_APP_ID`  | -       | 启用[银行连接](#bank-connections-open-banking)；留空则保持关闭                                                                     |
| `TELEMETRY_ENABLED`     | `true`  | 设为 `false` 可不再向 Whisper Money 发送使用事件（[遥测](#telemetry)）                                                             |
| `EMAIL_VERIFICATION_ENABLED` | `true` | 设为 `false` 可允许新用户无需验证邮箱即可进入                                                                                     |
| `SESSION_DRIVER`        | `database` | 会话的存储位置：`database`、`redis`、`file` 或 `cookie`                                                                           |
| `REDIS_HOST`, `REDIS_PORT`, `REDIS_USERNAME`, `REDIS_PASSWORD`, `REDIS_DB` | `127.0.0.1`, `6379`, -, -, `0` | `SESSION_DRIVER=redis` 所使用的 Redis；镜像本身不运行 Redis。`REDIS_URL` 可替代以上全部 |
| `LOG_CHANNEL`           | `stderr` | `stderr`（`docker logs`）或 `daily`（`storage/logs` 中的文件）                                                                     |
| `TRUSTED_PROXIES`       | 全部    | 以逗号分隔的 IP 或 CIDR，表示其 `X-Forwarded-*` 头受信任的代理。在公网服务器上请设置此项                                            |
| `RUN_MIGRATIONS`        | `true`  | 设为 `false` 则启动时仅检查数据库结构，不执行迁移                                                                                  |
| `RUN_WORKERS`           | `true`  | 设为 `false` 则此容器中不运行队列工作进程                                                                                          |
| `RUN_SCHEDULER`         | `true`  | 设为 `false` 则此容器中不运行调度器。只能有一个容器运行它                                                                          |
| `PASSPORT_PRIVATE_KEY` / `PASSPORT_PUBLIC_KEY` | - | OAuth 签名密钥。留空时：容器使用 `storage/keys/oauth-*.key` 中的密钥对，否则在 `storage/oauth-*.key` 中生成一对，并在每次部署时复用。若要轮换，请删除这两处文件，然后重启 |

[`docker/rust/README.md`](docker/rust/README.md) 更深入地介绍了该镜像。

### 遥测

遥测默认开启。发布的镜像会将使用事件（页面浏览、不含所点击文本的点击，以及在应用中的操作）打上你的域名标签后发送到 Whisper Money 的 PostHog，并将其与已登录用户的邮箱和姓名关联。要关闭它，请设置以下内容并再次运行 `up -d`（在 Coolify 上则重新部署）。此后 PostHog 将完全不会启动。此前使用过该应用的浏览器可能会在下次向服务器发起请求之前，再打开一次已缓存的页面并仍带有遥测：

```dotenv
TELEMETRY_ENABLED=false
```

### 从 0.x 升级

以下步骤适用于 Docker 镜像和 Coolify。使用 `setup.sh` 完成的安装运行的是仓库中的 PHP 代码，而 1.0.1 已将该代码连同脚本一并移除，且目前尚无升级路径：不要对它运行 `whispermoney upgrade`，那会拉取移除改动并中途停止。请改为将其固定到最后一个 0.x 版本，这也会让它不再提示升级（如果你已经拉取过，同一条命令即可恢复代码；数据库卷不受影响）：

```bash
git checkout v0.2.16
```

数据库、存储卷和 `APP_KEY` 都会沿用：请保留这三者。此镜像新增了[遥测](#telemetry)，除非你将其关闭，否则默认开启。0.x 镜像运行 PHP 并内置 Redis，而新镜像在遇到其中某些设置时会拒绝启动：

1. 保存你的 `APP_KEY`。如果你从未设置过，0.x 会在启动时于日志中打印正在使用的密钥：请在重建容器之前复制它，然后进行设置。
2. 备份数据库。
3. 启动最后一个 0.x 镜像 `ghcr.io/whisper-money/whisper-money:v0.2.16-production` 一次，即使你已经在运行 0.2.16：使用 Compose 时，在 `.env` 中将 `WHISPER_IMAGE` 设为它并运行 `up -d`；在 Coolify 上，修改 `image:` 行并重新部署。它会应用最后的 PHP 迁移，而新镜像无法执行这些迁移：缺少它们时新镜像会拒绝启动。
4. 保持其运行，直到下面这个计数不再下降。新镜像无法运行 0.x 排入队列的任务：它会将其移入 `failed_jobs`。

```bash
docker compose -f docker-compose.production.yml exec mysql \
  sh -c 'mysql -uroot -p"$MYSQL_ROOT_PASSWORD" "$MYSQL_DATABASE" -e "SELECT COUNT(*) FROM jobs"'
```

5. 在你的 `.env` 中修改以下变量。在 Coolify 上，请重新粘贴模板，或在 compose 文件中编辑这些行：

| 变量                       | 0.x             | 现在                                          |
| -------------------------- | --------------- | -------------------------------------------- |
| `LOG_CHANNEL`              | `stack`         | `stderr`，或将其移除                         |
| `LOG_LEVEL`                | `error`         | 若 `MAIL_MAILER=log`，则设为 `info`，否则邮件不会显示 |
| `CACHE_STORE`              | `redis`         | `database`                                   |
| `SESSION_DRIVER`           | `redis`         | `database`，或配合你自己的 Redis 使用 `redis` |
| `REDIS_HOST`, `REDIS_PORT` | `127.0.0.1`     | 除非你运行 Redis，否则移除它们               |
| `APP_URL`                  | 任意值均可      | 你打开应用的地址。任何其他主机都会收到 `400` |
| `APP_KEY`                  | 可以为空        | 你保存的那个                                 |
| `AI_PROVIDER`              | 任意 `laravel/ai` 提供商 | `gemini`、`ollama` 或 `openai-compatible`（[AI 提供商](#ai-provider)） |

6. 将镜像改回 `ghcr.io/whisper-money/whisper-money:latest`（使用 Compose 时移除 `WHISPER_IMAGE`），拉取并启动它。未勾选“记住我”的用户需要重新登录一次。

若要继续使用 PHP，请固定到最后一个 0.x 镜像：`ghcr.io/whisper-money/whisper-money:v0.2.16-production`。

## 银行连接（开放银行）

连接银行——即拉取一整年的交易流水并自动保持最新的流程——通过持牌开放银行聚合商 [EnableBanking](https://enablebanking.com) 完成。它是**可选的**付费第三方服务，因此自托管安装默认将其关闭。

没有它，应用仍能完美运行：账户可手动创建或从 CSV 导入填充，而券商与交易所（Indexa Capital、Coinbase、
Binance、Bitpanda、Wise、Interactive Brokers）使用各自的 API 密钥连接，完全不接触 EnableBanking。银行连接在 UI 中任何位置都不会提供。

要启用它，你需要从 EnableBanking 获取两样东西：一个**应用 ID**，以及一对 **RSA 密钥对**，其公钥部分需注册到该应用
——每次 API 调用都是使用私钥部分签名的 JWT（`RS256`，以应用 ID 作为 `kid`）。应用的重定向 URL 必须为 `<APP_URL>/open-banking/callback`，银行会将用户重定向回该地址。

| 变量                             | 默认值 | 说明                                                                                          |
| -------------------------------- | ------ | --------------------------------------------------------------------------------------------- |
| `ENABLEBANKING_APP_ID`           | -      | 应用 ID                                                                                       |
| `ENABLEBANKING_PRIVATE_KEY_PATH` | -      | RSA 私钥路径，相对于容器中的 `/app`（例如 `storage/keys/enablebanking.pem`）                   |
| `ENABLEBANKING_REDIRECT_URL`     | -      | `${APP_URL}/open-banking/callback`                                                            |

将密钥放入存储卷，并确保应用用户可读取：

```bash
docker compose -f docker-compose.production.yml exec app mkdir -p storage/keys
docker compose -f docker-compose.production.yml cp enablebanking.pem app:/app/storage/keys/
docker compose -f docker-compose.production.yml exec app chown www-data storage/keys/enablebanking.pem
```

三者必须同时提供。若缺少任意一项，开放银行将保持关闭，其他功能不受影响。

## AI 提供商

Whisper Money 的 AI 功能（交易分类、自动化规则建议与摘要）默认使用 Google **Gemini**。提供商可独立于模型进行配置：

- `gemini`，默认值；
- `ollama`，自托管的 **[Ollama](https://ollama.com)** 服务器，可让 AI 处理完全保留在本地且私密：数据永不离开你的基础设施；
- `openai-compatible`，用于[任何兼容 OpenAI API 的端点](#any-openai-compatible-endpoint)。

任何其他名称都会在 AI 功能运行时失败。

| 变量                        | 默认值               | 说明                                                                 |
| --------------------------- | -------------------- | -------------------------------------------------------------------- |
| `AI_PROVIDER`               | `gemini`             | 所有 AI 功能的提供商。设置一次即可切换全部。                         |
| `AI_SUGGESTIONS_PROVIDER`   | `AI_PROVIDER`        | 仅覆盖规则建议的提供商。                                             |
| `AI_CATEGORIZATION_PROVIDER`| `AI_PROVIDER`        | 仅覆盖交易分类的提供商。                                             |
| `AI_REPORTS_PROVIDER`       | `AI_PROVIDER`        | 仅覆盖统计报告摘要的提供商。                                         |
| `AI_MONTHLY_SUMMARY_PROVIDER`| `AI_PROVIDER`       | 仅覆盖月度摘要的提供商。                                             |
| `AI_SUGGESTIONS_MODEL`      | `gemini-flash-latest`| 用于规则建议的模型。                                                 |
| `AI_CATEGORIZATION_MODEL`   | `gemini-flash-latest`| 用于交易分类的模型。                                                 |
| `AI_REPORTS_MODEL`          | `gemini-flash-latest`| 用于统计报告摘要的模型。                                             |
| `AI_MONTHLY_SUMMARY_MODEL`  | `gemini-flash-latest`| 用于月度摘要的模型。                                                 |
| `AI_REPORTS_TIMEOUT`        | `30`                 | 报告在未生成 AI 摘要的情况下发布前等待的秒数。                       |
| `GEMINI_API_KEY`            | -                    | 提供商为 `gemini` 时必需。                                           |
| `OLLAMA_URL`                | `http://localhost:11434` | Ollama 服务器 URL（提供商为 `ollama` 时使用）。                  |
| `OLLAMA_API_KEY`            | -                    | 可选；仅在需要身份验证的代理之后才需要。                              |
| `OPENAI_COMPATIBLE_URL`     | -                    | OpenAI 兼容端点的基础 URL（提供商为 `openai-compatible` 时必需）。   |
| `OPENAI_COMPATIBLE_API_KEY` | -                    | 可选；设置后将作为 bearer token 发送。                               |

### 示例：使用 Ollama 实现完全本地 AI

```dotenv
AI_PROVIDER=ollama
OLLAMA_URL=http://ollama.example.local:11434
AI_SUGGESTIONS_MODEL=gemma3:12b
AI_CATEGORIZATION_MODEL=gemma3:12b
AI_REPORTS_MODEL=gemma3:12b
AI_MONTHLY_SUMMARY_MODEL=gemma3:12b
```

请确保先在 Ollama 服务器上拉取模型（`ollama pull gemma3:12b`）。请将每个 `*_MODEL` 变量都设置为该服务器上已有的模型。

### 任意兼容 OpenAI 的端点

许多服务与本地服务器都能在并非 OpenAI 的情况下兼容 OpenAI Chat Completions API
：诸如 [OrcaRouter](https://www.orcarouter.ai/) 之类的路由/网关服务、LM Studio 或
vLLM 等本地运行时、Together 或 Fireworks 等托管推理、LiteLLM 实例，或你自己的企业代理。设置 `AI_PROVIDER=openai-compatible` 并将应用指向其中之一。

- `OPENAI_COMPATIBLE_URL` 为**必需**——它是应用追加 `chat/completions` 的基础 URL，因此请提供带版本的根路径（例如 `.../v1`）。留空会在 AI 功能运行时失败。
- `OPENAI_COMPATIBLE_API_KEY` 为**可选**——设置后将以 `Authorization: Bearer <key>` 发送。对于不进行身份验证的本地服务器可留空。
- `*_MODEL` 变量必须命名为**该端点所提供**的模型。没有默认值，且 Gemini 的默认值对它毫无意义。
- 只有**一个** `openai-compatible` 槽位，因此同一时间只能配置一个此类端点。若要连接两个，请在前面放置一个路由器。

OrcaRouter 示例：

```dotenv
AI_PROVIDER=openai-compatible
OPENAI_COMPATIBLE_URL=https://api.orcarouter.ai/v1
OPENAI_COMPATIBLE_API_KEY=sk-orca-...
AI_SUGGESTIONS_MODEL=orcarouter/auto
AI_CATEGORIZATION_MODEL=orcarouter/auto
AI_REPORTS_MODEL=orcarouter/auto
AI_MONTHLY_SUMMARY_MODEL=orcarouter/auto
```

`orcarouter/auto` 让 OrcaRouter 选择模型；直接命名某个模型（`provider/model-name`）同样可行。任何其他兼容 OpenAI 的端点都遵循相同结构——只有 URL 与模型名称会改变。

## 许可证

本作品采用 [Creative Commons Attribution-NonCommercial 4.0 International License][cc-by-nc] 许可。

[cc-by-nc]: https://creativecommons.org/licenses/by-nc/4.0/
[cc-by-nc-shield]: https://img.shields.io/badge/License-CC%20BY--NC%204.0-lightgrey.svg
