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

## 功能特性

- 🔐 **隐私优先** — 数据归你所有，我们绝不出售。自行托管它，并将 AI 指向[本地模型](#ai-provider)，让一切完全保留在你自己的基础设施上
- 🏦 **银行账户管理** — 在一处追踪多个账户：手动录入、从导入文件生成，或通过[开放银行](#bank-connections-open-banking)直接从你的银行同步
- 📊 **交易分类** — 自动与手动分类
- 🤖 **自动化规则** — 设置规则以自动分类交易
- 📈 **财务洞察** — 理解你的消费模式

## 技术栈

- **后端：** Laravel 13、PHP 8.5
- **前端：** React 19、Inertia.js v3、TypeScript
- **样式：** Tailwind CSS v4
- **数据库：** MySQL
- **缓存/队列：** Redis
- **测试：** Pest v4

## 设计系统

界面遵循一套构建于 shadcn/ui 与 Tailwind token 之上的小型设计系统：

- [`docs/design-system.md`](docs/design-system.md)：相关规则（token、组件、金额、图表、页面模式）以及已知缺口目录。
- [whisper.money/design-system](https://whisper.money/design-system)：真实组件的实时预览，支持浅色/深色、隐私模式与图表主题切换。

## 本地运行

### 快速开始（推荐）

最简单的上手方式是使用我们的自动化安装脚本：

```bash
bash <(curl -fsSL https://whisper.money/setup.sh)
```

安装完成后，只需在浏览器中访问 **<https://whisper.money.localhost>**。

### 手动安装

如果你更希望手动设置：

1. **克隆仓库：**

```bash
git clone https://github.com/whisper-money/whisper-money.git
cd whisper-money
```

1. **运行安装脚本：**

```bash
whispermoney install
```

### 可用命令

> **重要：** 在使用任何其他命令之前，你必须先运行 `whispermoney install`。如果跳过安装步骤，`start` 等命令将无法工作。

安装完成后，你可以使用 `whispermoney` 命令完成常见任务：

```bash
# Start all services
whispermoney start

# Stop all services
whispermoney stop

# Upgrade to latest version
whispermoney upgrade

# Interactive menu
whispermoney
```

### 开发服务器

用于带热重载的活跃开发：

```bash
composer run dev
```

这会同时启动：

- PHP 开发服务器（通过 [Portless](https://portless.sh) HTTPS 代理）
- 队列工作进程
- 日志查看器（Pail）
- Vite 开发服务器

应用将可通过 **<https://dev.whisper.money.localhost>** 访问。在 git worktree 中，分支名会自动添加为前缀（例如 `https://fix-ui.dev.whisper.money.localhost`）。

## 使用 Docker 运行（生产镜像）

用于在本地测试生产 Docker 镜像：

1. **复制生产环境文件：**

```bash
cp .env.production.example .env
```

1. **启动服务：**

```bash
docker compose -f docker-compose.production.yml up -d
```

应用将可通过 `http://localhost:8080` 访问。

要使用其他端口，请设置 `APP_PORT`：

```bash
APP_PORT=3000 docker compose -f docker-compose.production.yml up -d
```

## 部署到 Coolify

Whisper Money 可以使用我们的 Docker Compose 模板轻松部署到 [Coolify](https://coolify.io)。

### 快速部署

1. 在 Coolify 中创建一个新资源，并选择 **Docker Compose**
2. 选择 **Empty Compose File** 作为来源
3. 粘贴我们模板的内容：
   👉 **[whisper-money.yaml](https://raw.githubusercontent.com/whisper-money/whisper-money/main/templates/coolify/whisper-money.yaml)**
4. 部署！

模板包含：

- Whisper Money 应用容器
- 带健康检查的 MySQL 8.0 数据库
- 用于数据与存储的持久化卷
- 自动生成的数据库凭据

### 必需的环境变量

| 变量               | 说明                                             |
| ------------------ | ------------------------------------------------ |
| `RESEND_API_KEY`   | 邮件服务 API 密钥（用于密码重置、通知）           |

> **注意**：`APP_KEY` 与 `APP_URL` 会自动配置。若首次启动时未提供 `APP_KEY`，容器会自动生成一个。

### 可选环境变量

| 变量                    | 默认值  | 说明                                                                                                                              |
| ----------------------- | ------- | --------------------------------------------------------------------------------------------------------------------------------- |
| `DRIP_EMAILS_ENABLED`   | `true`  | 启用定时邮件（欢迎、引导、反馈）                                                                                                  |
| `REGISTRATION_ENABLED`  | `true`  | 设为 `false` 可关闭公开注册（`/register` 路由返回 403，且所有注册 CTA 均被隐藏），同时保持 `/login` 开放                          |
| `SUBSCRIPTIONS_ENABLED` | `false` | 启用 Stripe 订阅                                                                                                                  |
| `STRIPE_KEY`            | -       | Stripe 可发布密钥                                                                                                                 |
| `STRIPE_SECRET`         | -       | Stripe 密钥                                                                                                                       |
| `STRIPE_WEBHOOK_SECRET` | -       | Stripe Webhook 签名密钥                                                                                                           |
| `AI_PROVIDER`           | `gemini`| 所有 AI 功能的 AI 提供商（`gemini`、`ollama`、`openai`、...）                                                                    |
| `ENABLEBANKING_APP_ID`  | -       | 启用[银行连接](#bank-connections-open-banking)；留空则保持关闭                                                                     |
| `RUN_SCHEDULER`         | `true`  | 设为 `false` 可在此容器中保持调度器停止（队列工作进程仍会运行）。仅接受 `true` 或 `false` |
| `PASSPORT_PRIVATE_KEY` / `PASSPORT_PUBLIC_KEY` | - | OAuth 签名密钥。留空时：容器会在 `storage/keys/oauth-*.key` 中保留一对生成的密钥，并在每次部署时复用。若要轮换，请删除 `storage/keys/oauth-*.key` 和 `storage/oauth-*.key`，然后重启 |

## 银行连接（开放银行）

连接银行——即拉取一整年的交易流水并自动保持最新的流程——通过持牌开放银行聚合商 [EnableBanking](https://enablebanking.com) 完成。它是**可选的**付费第三方服务，因此自托管安装默认将其关闭。

没有它，应用仍能完美运行：账户可手动创建或从 CSV 导入填充，而券商与交易所（Indexa Capital、Coinbase、
Binance、Bitpanda、Wise、Interactive Brokers）使用各自的 API 密钥连接，完全不接触 EnableBanking。银行连接在 UI 中任何位置都不会提供。

要启用它，你需要从 EnableBanking 获取两样东西：一个**应用 ID**，以及一对 **RSA 密钥对**，其公钥部分需注册到该应用
——每次 API 调用都是使用私钥部分签名的 JWT（`RS256`，以应用 ID 作为 `kid`）。应用的重定向 URL 必须为 `<APP_URL>/open-banking/callback`，银行会将用户重定向回该地址。

| 变量                             | 默认值 | 说明                                                                                          |
| -------------------------------- | ------ | --------------------------------------------------------------------------------------------- |
| `ENABLEBANKING_APP_ID`           | -      | 应用 ID                                                                                       |
| `ENABLEBANKING_PRIVATE_KEY_PATH` | -      | RSA 私钥路径，相对于项目根目录（例如 `storage/keys/enablebanking.pem`）                        |
| `ENABLEBANKING_REDIRECT_URL`     | -      | `${APP_URL}/open-banking/callback`                                                            |

三者必须同时提供。若缺少任意一项，开放银行将保持关闭，其他功能不受影响。

## AI 提供商

Whisper Money 的 AI 功能（交易分类与自动化规则建议）运行在 [`laravel/ai`](https://github.com/laravel/ai) 之上，默认使用
Google **Gemini**。提供商可独立于模型进行配置，因此你可以将应用指向 **`laravel/ai` 支持的任意文本提供商**
——`gemini`、`openai`、`anthropic`、`azure`、`groq`、`xai`、`deepseek`、`mistral`、自托管的
**[Ollama](https://ollama.com)** 服务器，或面向任意兼容 OpenAI API 端点的 `openai-compatible`。Ollama 是最典型的用例，因为它让 AI 处理完全保留在本地且私密——数据永不离开你的基础设施——但该切换是通用的。

每个提供商都需要为 `laravel/ai` 配置各自的凭据（例如 `GEMINI_API_KEY`、`OPENAI_API_KEY`、`ANTHROPIC_API_KEY` 或 `OLLAMA_URL`）。未知或非文本提供商在 AI 功能运行时会快速失败。

| 变量                        | 默认值               | 说明                                                                 |
| --------------------------- | -------------------- | -------------------------------------------------------------------- |
| `AI_PROVIDER`               | `gemini`             | 所有 AI 功能的提供商。设置一次即可切换全部。                         |
| `AI_SUGGESTIONS_PROVIDER`   | `AI_PROVIDER`        | 仅覆盖规则建议的提供商。                                             |
| `AI_CATEGORIZATION_PROVIDER`| `AI_PROVIDER`        | 仅覆盖交易分类的提供商。                                             |
| `AI_REPORTS_PROVIDER`       | `AI_PROVIDER`        | 仅覆盖统计报告摘要的提供商。                                         |
| `AI_SUGGESTIONS_MODEL`      | `gemini-flash-latest`| 用于规则建议的模型。                                                 |
| `AI_CATEGORIZATION_MODEL`   | `gemini-flash-latest`| 用于交易分类的模型。                                                 |
| `AI_REPORTS_MODEL`          | `gemini-flash-latest`| 用于统计报告摘要的模型。                                             |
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
```

请确保先在 Ollama 服务器上拉取模型（`ollama pull gemma3:12b`）。任何其他提供商都遵循相同模式：设置 `AI_PROVIDER`、该提供商的凭据，以及将 `*_MODEL` 变量设为其某个模型。Gemini 仍是默认值，因此现有部署不受影响。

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
```

`orcarouter/auto` 让 OrcaRouter 选择模型；直接命名某个模型（`provider/model-name`）同样可行。任何其他兼容 OpenAI 的端点都遵循相同结构——只有 URL 与模型名称会改变。

## 许可证

本作品采用 [Creative Commons Attribution-NonCommercial 4.0 International License][cc-by-nc] 许可。

[cc-by-nc]: https://creativecommons.org/licenses/by-nc/4.0/
[cc-by-nc-shield]: https://img.shields.io/badge/License-CC%20BY--NC%204.0-lightgrey.svg
