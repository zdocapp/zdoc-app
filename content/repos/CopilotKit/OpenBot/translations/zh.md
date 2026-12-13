<div align="center">

<img src="app/src/assets/openbot-logo.png" alt="" width="72">

# OpenBot

### 企业级 AI 同事工作空间。

模块化、可自托管的 AI 同事协作空间。<br>
自选模型，接入自有智能体，完全掌控你的基础设施。

[open.bot](https://open.bot) · [文档](docs/README.md) · [Kubernetes 部署](#deploy-on-kubernetes) · [从源码运行](#run-from-source)

[![GitHub Trending: #3 Repository Of The Day](https://trendshift.io/api/badge/repositories/175080)](https://trendshift.io/repositories/175080)
[![Trendshift: #3 Repository Of The Day](https://trendshift.io/api/badge/trendshift/repositories/175080/daily)](https://trendshift.io/repositories/175080)
<a href="https://www.producthunt.com/products/copilotkit?embed=true&amp;utm_source=badge-featured&amp;utm_medium=badge&amp;utm_campaign=badge-openbot-3" target="_blank" rel="noopener noreferrer"><img alt="OpenBot - Grok Bot alternative: free, open-source, self-hostable | Product Hunt" width="250" height="54" src="https://api.producthunt.com/widgets/embed-image/v1/featured.svg?post_id=1232008&amp;theme=light&amp;t=1794785577522"></a>

<br>

[![Download for Mac (Apple silicon)](https://img.shields.io/github/v/release/CopilotKit/OpenBot?style=for-the-badge&labelColor=3A3466&logo=data%3Aimage%2Fsvg%2Bxml%3Bbase64%2CPHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCI%2BPHBhdGggZmlsbD0iI2ZmZiIgZD0iTTExIDNoMnYxMC4ybDMuNi0zLjZMMTggMTFsLTYgNi02LTYgMS40LTEuNCAzLjYgMy42ek01IDE5aDE0djJINXoiLz48L3N2Zz4%3D&label=Download%20for%20Mac%20%28Apple%20silicon%29&color=6E6AE0)](https://downloads.copilotkit.ai/latest/OpenBot-mac-arm64.dmg)
[![Download for Mac (Intel)](https://img.shields.io/github/v/release/CopilotKit/OpenBot?style=for-the-badge&labelColor=3A3466&logo=data%3Aimage%2Fsvg%2Bxml%3Bbase64%2CPHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCI%2BPHBhdGggZmlsbD0iI2ZmZiIgZD0iTTExIDNoMnYxMC4ybDMuNi0zLjZMMTggMTFsLTYgNi02LTYgMS40LTEuNCAzLjYgMy42ek01IDE5aDE0djJINXoiLz48L3N2Zz4%3D&label=Download%20for%20Mac%20%28Intel%29&color=4A7CC8)](https://downloads.copilotkit.ai/latest/OpenBot-mac-x64.dmg)
[![Download for Windows](https://img.shields.io/github/v/release/CopilotKit/OpenBot?style=for-the-badge&labelColor=3A3466&logo=data%3Aimage%2Fsvg%2Bxml%3Bbase64%2CPHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCI%2BPHBhdGggZmlsbD0iI2ZmZiIgZD0iTTExIDNoMnYxMC4ybDMuNi0zLjZMMTggMTFsLTYgNi02LTYgMS40LTEuNCAzLjYgMy42ek01IDE5aDE0djJINXoiLz48L3N2Zz4%3D&label=Download%20for%20Windows&color=9A5CC6)](https://downloads.copilotkit.ai/latest/OpenBot-windows-x64-setup.exe)

[![Download for iPhone on the App Store](https://img.shields.io/badge/Download_for_iPhone-App_Store-2F7FD8?style=for-the-badge&labelColor=3A3466&logo=apple&logoColor=white)](https://go.copilotkit.ai/openbot-iphone)
[![Get it for Android on Google Play](https://img.shields.io/badge/Download_for_Android-Google_Play-2E9E6A?style=for-the-badge&labelColor=3A3466&logo=googleplay&logoColor=white)](https://go.copilotkit.ai/openbot-android)

<sub>经过公证的 Apple Silicon 与 Intel Mac .dmg 安装包 · 已签名的 Windows x64 安装程序 · 适用于 iPhone 与 Android 的 OpenBot Mobile · 无需终端或开发者工具 · [发行说明](https://github.com/CopilotKit/OpenBot/releases/latest)</sub>

<br>

[![OpenBot for Business: get early access](https://img.shields.io/badge/OpenBot_for_Business-Get_early_access_%E2%86%92-D14B9C?style=for-the-badge&labelColor=3A3466)](https://dashboard.operations.copilotkit.ai/early-access/openbot?platform=business&ref=github&utm_source=github&utm_medium=readme&utm_campaign=openbot-early-access)

<sub>由 [AG-UI](https://github.com/ag-ui-protocol/ag-ui) 缔造者 [CopilotKit](https://www.copilotkit.ai) 打造。</sub>

</div>

https://github.com/user-attachments/assets/c60f07da-8b6d-46eb-a573-17fc1e65a644

<p align="center"><sub>实时观看 Bot 使用浏览器与工具、以交互式结果作答，并在发送前等待你的审批。在需要时随时接管，并将你已运行的智能体接入其中。</sub></p>

## 快速开始

### 在个人电脑上运行

最简单的上手方式是安装运行在个人电脑上的全功能独立应用，它将 OpenBot 前端与基于 Docker 的后端整合在同一个应用中。

[Mac / Apple Silicon](https://downloads.copilotkit.ai/latest/OpenBot-mac-arm64.dmg) · [Mac / Intel](https://downloads.copilotkit.ai/latest/OpenBot-mac-x64.dmg) · [Windows](https://downloads.copilotkit.ai/latest/OpenBot-windows-x64-setup.exe)

[从源码运行](#run-from-source)

### 面向团队部署

**OpenBot for Business** 将团队的各类智能体汇聚到统一工作空间中，提供企业单点登录、工具权限管理、审批流与审计日志。既可部署在你自己的基础设施上，也可与我们的工程师合作完成托管与深度定制。

[**申请 OpenBot for Business 抢先体验 →**](https://dashboard.operations.copilotkit.ai/early-access/openbot?platform=business&ref=github&utm_source=github&utm_medium=readme&utm_campaign=openbot-early-access) · [**联系工程师**](https://open.bot/business) · [**Kubernetes 部署指南**](#deploy-on-kubernetes)

<a id="early-access-platforms"></a>

### 网页端、移动端与即时通讯

[Web](https://dashboard.operations.copilotkit.ai/early-access/openbot?platform=web&ref=github&utm_source=github&utm_medium=readme&utm_campaign=openbot-early-access) · [iOS](https://go.copilotkit.ai/openbot-iphone) · [Android](https://go.copilotkit.ai/openbot-android) · [Slack](https://dashboard.operations.copilotkit.ai/early-access/openbot?platform=slack&ref=github&utm_source=github&utm_medium=readme&utm_campaign=openbot-early-access) · [Teams](https://dashboard.operations.copilotkit.ai/early-access/openbot?platform=teams&ref=github&utm_source=github&utm_medium=readme&utm_campaign=openbot-early-access)

## 你的工作空间，你的技术栈。

<div align="center">
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/assets/openbot-stack-dark.svg">
  <img src="docs/assets/openbot-stack-light.svg" alt="OpenBot's modular stack: an enterprise workspace over built-in or AG-UI agents, your models, MCP tools, configurable infrastructure, and deployment on your laptop or Kubernetes." width="90%">
</picture>
</div>

- **自选模型。** 可使用 OpenAI、Claude、Gemini，或通过 OpenAI 兼容接口接入托管于第三方或自有基础设施上的开源模型。保留你现有的供应商合作关系，并随业务需求灵活切换模型。
- **接入自有智能体。** 既可在 OpenBot 服务端运行内置 Bot，也可通过 AG-UI 接入部署在任意智能体执行平台上的现有智能体。不同技术栈构建的智能体可以在同一工作空间协同工作。
- **自由定制。** 可直接使用基于 MIT 协议的模板，或进行白标化与深度二次开发。AG-UI 负责连接智能体，MCP 负责连接工具，前后端可各自独立演进。
- **全团队统一治理。** 企业登录、角色权限、工具访问控制、审批与审计覆盖整个工作空间。你的智能体会在同一套安全策略下使用 OpenBot 的工具与运行环境。
- **获得部署协助。** CopilotKit 工程师可与你的团队协作部署 OpenBot、对接内部系统并自动化特定岗位的工作流。

[接入你的智能体](#bring-your-own-agent) · [配置模型与工具](docs/configuration.md) · [了解 OpenBot for Business](https://open.bot/business)

## 基于 CopilotKit 与 AG-UI 构建

OpenBot 构建于 [CopilotKit](https://www.copilotkit.ai) 之上，该框架已[在半数以上《财富》500 强企业的生产环境中投入使用](https://www.copilotkit.ai/blog/series-a)。

**兼容你的智能体技术栈。** [AG-UI](https://docs.ag-ui.com/introduction#supported-integrations) 为主流智能体框架与运行时提供一流集成，包括 Anthropic 的 Claude Agent SDK、Microsoft Agent Framework 与 Agent Harness、Google ADK、AWS Strands、Oracle Agent Spec、LangChain、Mastra、Pydantic AI、Agno 与 CrewAI。其中多项提供官方原生支持；[Amazon Bedrock AgentCore 已直接支持 AG-UI](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/runtime-agui.html)。

**兼容你的执行平台。** 你的智能体可继续托管在 Amazon Bedrock AgentCore、Claude Managed Agents、[Google Agent Platform](https://docs.cloud.google.com/gemini-enterprise-agent-platform)、LangChain Managed Deep Agents、[Microsoft Foundry Agent Service](https://learn.microsoft.com/en-us/azure/foundry/agents/concepts/hosted-agents) 或自有基础设施上，只需通过 AG-UI 端点（必要时配合适配器）接入 OpenBot。智能体平台的选型与工作空间完全解耦。

## 系统架构

OpenBot 由三部分组成。在个人电脑上，安装程序会自动为你启动后端与 Intelligence。面向团队部署时，可通过 Helm Chart 将两者部署到自有 Kubernetes 基础设施上：`openbot-bundle` 会同时安装两者，而 `openbot` 则用于在已有 Intelligence 实例旁单独部署 OpenBot。

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/assets/architecture-overview-dark.svg">
  <img src="docs/assets/architecture-overview-light.svg" alt="Open-source frontends (web, Mac, Windows, iOS, Android, Slack, Teams, or your own) reach the OpenBot backend through the OpenBot API. Its core includes CopilotKit Intelligence for memory, learning, and governance. Lanes run from the core, each with a built-in option inside the backend and your own outside it: agents (Built-in Bots or your own custom agents, or any agent such as ADK, LangChain, or Claude Agent SDK, hosted on AgentCore, LangSmith, Gemini Agent Runtime, or elsewhere), computers (a virtual machine for every user and bot, or your own sandbox such as Daytona, E2B, or Modal), tools (thousands of built-in connectors, or any MCP server or hub), and vaults (the built-in vault, or 1Password, HashiCorp Vault, or AWS Secrets Manager). More lanes follow the same pattern." width="100%">
</picture>

| 组件 | 职责说明 |
| --- | --- |
| **OpenBot 前端** | Mac、Windows、Web、iOS、Android、Slack 和 Teams 均连接到同一个工作空间。对话、交互式结果、运行环境视图与审批均针对各终端做了适配。[选择前端](#getting-started)。 |
| **OpenBot 后端** | 运行工作空间 API 与内置 Bot，连接外部智能体与工具，管理 Bot 的虚拟计算机，并强制执行身份认证、权限、操作策略与审计。以已签名镜像和 Helm Chart 形式发布，通过[统一 API](#api) 访问，基于 PostgreSQL 和持久化存储部署在 Kubernetes 上。 |
| **CopilotKit Intelligence** | 提供持久化会话、记忆、自动学习（Automatic Learning）与企业级治理服务。独立授权，在 Kubernetes 上与 OpenBot 并行运行。 |

OpenBot 在其 API 层强制执行登录认证、工具权限、操作策略与审计，与 Intelligence 平台服务协同工作。内置 Bot 运行在 OpenBot 服务端；你自己的智能体既可以运行在 OpenBot 旁，也可以运行在任意智能体执行平台上。两者均采用 AG-UI 协议，并可共享同一工作空间。

计算执行环境支持插拔式扩展：可直接使用默认的 Kubernetes 方案，或对接兼容的外部计算环境供应商。

[架构详情](docs/architecture.md) · [服务与端口](#services-and-ports) · [Kubernetes 部署](#deploy-on-kubernetes)

## 开源、本地运行与许可说明

**OpenBot 应用模板采用 [MIT 协议](LICENSE) 开源。** 你可以自由 fork、修改和白标化。它所依赖的 **CopilotKit Intelligence** 独立授权，且完全可以运行在你自己的机器或基础设施上。

| 运行场景 | CopilotKit Intelligence 许可要求 |
| --- | --- |
| **个人电脑，用于个人使用与尝鲜实验** | 需要免费的本地 Intelligence 许可。桌面端安装程序会自动为你处理。 |
| **Kubernetes 评估** | 需要免费的 Intelligence 试用许可。[申请试用](https://dashboard.operations.copilotkit.ai/early-access/openbot?platform=business&ref=github&utm_source=github&utm_medium=readme&utm_campaign=openbot-early-access)。 |
| **Kubernetes / 生产环境** | 评估之后需要生产级 Intelligence 许可。OpenBot for Business 已包含搭配 OpenBot 使用的 Intelligence 授权。[方案与定价](https://open.bot/pricing)。 |

**支持完全本地化运行。** 可在本地同时运行 OpenBot、Intelligence 和兼容模型。如果接入了云端模型或在线应用，请求仍会发送至相应服务。首次下载、账号登录与本地许可续期需要联网。

---

## Kubernetes 部署

可将 OpenBot 部署至 **AWS EKS、Azure AKS、Google GKE 或自建 Kubernetes 集群**。每个版本均发布两份与版本同步编号的 Helm Chart（例如 v1.2.13 中的 `openbot-bundle-1.2.13.tgz` 与 `openbot-1.2.13.tgz`）：

| Chart | 安装内容 |
| --- | --- |
| **`openbot-bundle`** | 在同一台 PostgreSQL 服务器上同时部署 OpenBot 与 CopilotKit Intelligence。无需人工登录 Intelligence：Chart 会自动在其中创建 OpenBot 的组织、项目与密钥。这是在集群上体验 OpenBot 最快的方式，下文评估步骤即采用此方案。 |
| **`openbot`** | 仅部署 OpenBot，指向已运行的托管或自托管 Intelligence 实例：通过 `config.intelligence.apiUrl`、`config.intelligence.gatewayWsUrl` 以及项目密钥完成连接。 |

首次评估需要一个具备**默认 StorageClass** 的集群、`kubectl`、Helm、**试用或生产许可**以及模型 API 密钥。运行时大约请求 3.15 vCPU，安装 Job 运行期间额外需要约 0.4 vCPU；在 EKS 上需要 3 台 t3.large 节点（2 台不足）。下方命令以 OpenAI 密钥为例。如需使用 Anthropic、模型路由、自有数据库，或让 OpenBot 对接已有的 Intelligence 实例，请参阅随 Chart 发布的 Helm 指南（对 Chart 执行 `helm show readme`）。

> **使用 AI 助手协助部署？** 请将本 README 与 Helm 指南（对下方 Chart 执行 `helm show readme`）一并提供给它。该指南涵盖各云厂商专用配置、存储、机密管理、登录认证、网络、升级与排障。下文评估配置仅限通过本地 port-forward 访问；在向他人开放前请务必配置登录认证与 TLS。

1. **在本地创建 `openbot-values.yaml`。** 将占位符替换为你的许可令牌与模型密钥，切勿将该文件提交至代码仓库。

   ```yaml
   openbot:
     config:
       singleUser: true
     secrets:
       licenseToken: "<your CopilotKit trial or production license>"
       modelApiKey: "<your OpenAI API key>"
   ```

2. **安装**随该版本发布的 `openbot-bundle` Chart。

   此评估配置使用**共享计算机（shared computers）**：所有 Bot 运行在同一台计算机上，某个 Bot 执行的命令可以读取其他用户的文件。这仅适合概念验证，`openbot.computers.sharedModeAcknowledged=true` 表示你已知晓该风险。面向真实用户时请改用沙箱模式（为每位用户分配独立计算机，安全性更高）：在集群中安装 agent-sandbox 控制器并设置 `openbot.computers.mode=sandbox`（具体命令见 Helm 指南）。

   ```sh
   helm install openbot https://github.com/CopilotKit/OpenBot/releases/download/v1.2.13/openbot-bundle-1.2.13.tgz \
     --namespace openbot --create-namespace \
     --values openbot-values.yaml \
     --set openbot.computers.sharedModeAcknowledged=true \
     --timeout 15m
   ```

   在 arm64 节点上请额外添加 `--set intelligence.embeddings.enabled=false`。OpenBot 镜像同时支持 amd64 与 arm64，但 Intelligence 用于 Memory 的向量嵌入服务仅支持 amd64；关闭后 Memory 将按关键词召回。

   自 v1.1.2 之后的版本起，Chart 还会在 `openbot-system` 中安装 CopilotKit 管理代理，默认将持有团队许可的实例连接至 CopilotKit（详见 [CopilotKit 管理代理](#copilotkit-management-on-by-default)）。如不需要，可添加 `--set openbot.management.enabled=false`。

3. **访问评估环境。**

   ```sh
   kubectl -n openbot get pods,jobs
   kubectl -n openbot port-forward svc/openbot-server 3001:3001
   ```

   打开 <http://127.0.0.1:3001>。此配置为单用户模式：任何能够访问该地址的人都是管理员，请确保 port-forward 仅限本地。

Chart 会自动生成两款产品所需的全部密码、密钥与令牌，创建两个数据库，并初始化 Intelligence 组织、OpenBot 项目与 Learning 容器。OpenBot 服务端会在启动时自行执行数据库迁移并运行定时任务，因此无需单独的迁移 Job 或 CronJob。自动学习（Automatic Learning）同样会使用你的模型密钥。

如需让 OpenBot 对接托管版 Intelligence 或你已运行的 Intelligence 实例，请改用 `openbot` Chart（`https://github.com/CopilotKit/OpenBot/releases/download/v1.2.13/openbot-1.2.13.tgz`），并配置 `config.intelligence.apiUrl`、`config.intelligence.gatewayWsUrl` 和 `secrets.intelligenceApiKey`（具体命令见该 Chart 的指南）。仍在运行自带 Intelligence 的 0.2 版 Chart 发行版不支持直接升级至后续版本：请继续停留在 0.2，或在独立命名空间中以新发行版形式安装 `openbot-bundle`。

面向团队的生产部署，请参照 Helm 指南（对 Chart 执行 `helm show readme`）配置认证、TLS、数据库、机密、持久化存储与网络策略。如需单容器部署方案，请参阅 [容器部署](#deploy-it)。

### CopilotKit 管理代理（默认开启）

自 v1.1.2 之后的版本起，两份 Chart 都会在 `openbot-system` 命名空间中安装一个管理代理（`management.enabled`）。在持有团队许可时，OpenBot 服务端会自动请求将该实例连接至 CopilotKit 管理服务。对于需要审批的服务端版本，许可所属组织的管理员需在 CopilotKit 审批页一次性批准（授权码显示在 Admin → Managed updates）；1.2.16 及更早版本仅凭许可即可直连。OpenBot Desktop、个人版、OpenBot Cloud 以及无团队许可的实例绝不会发起连接。

- **发送内容。** 每分钟通过双向 TLS 发送一次心跳，仅包含 OpenBot 版本、Chart 与镜像摘要、最近一次数据库迁移、Pod 就绪数量以及升级状态。绝不包含任何对话、消息、文件、提示词、名称、机密或日志。
- **可执行操作。** 在收到 CopilotKit 签名指令后，可重启工作负载并将诊断支持包写入集群内的存储卷。在你主动启用托管升级之前不会执行任何升级；启用后也仅在维护窗口内且完成备份校验后才升级。
- **关闭方式。** 设置 `management.enabled=false`（`openbot-bundle` 中为 `openbot.management.enabled=false`），或由管理员在 Admin → Managed updates 中点击 Disconnect；在同一页面点击 Connect 可重新开启。

[Kubernetes 上的 CopilotKit 管理代理](docs/managed-upgrades.md) 详列了所有离开集群的字段以及托管升级的配置方式。

## 从源码运行

使用此模板可以自定义工作空间、品牌标识、Bot 与技能。下方的源码运行方式默认使用[本机运行的 Intelligence](#intelligence-on-your-own-machine)；你也可以选择托管版 Intelligence。

```sh
git clone https://github.com/CopilotKit/OpenBot.git
cd OpenBot
```

### 环境要求

在本地运行开源模板需要准备以下环境：

- Docker，用于运行 PostgreSQL、API 服务器与内置 Bot。服务端及 Bot 虚拟计算机均使用已发布的 OpenBot 镜像，`scripts/start.sh` 会按 `backend-images.env` 中指定的标签拉取镜像：`main` 分支拉取 `main` 标签构建的镜像，发行版则拉取对应版本标签（例如 v1.0.3 标签下的 `v1.0.3`），无需额外构建。
- [Bun](https://bun.sh) 1.4+，用于运行前端应用、配置助手与测试（部分测试在 1.3 上会失败）。
- 一个 CopilotKit 账号，用于 CopilotKit Intelligence。免费方案已涵盖本机运行的 Intelligence 与托管项目。
- 一个模型 API 密钥。示例配置默认使用 OpenAI；设置 `BOT_PROVIDER` 后同样支持 Anthropic 与 Google。

### 快速启动

示例配置设置了 `OPENBOT_SINGLE_USER=true`，方便你以本地管理员身份体验应用。在向他人开放访问前，请先配置[登录认证](#sign-in)。

> **使用 AI 助手协助配置？** 请先将 [`prompt.txt`](prompt.txt) 粘贴给它。其中包含与下文相同的步骤以及容易踩坑的细节：`
> `.env.example` 中的哪些空白键需要你自行填写（CopilotKit 密钥与模型密钥）、哪些由启动脚本自动填充，以及各类启动拒绝提示的含义。其中每项说明均已与本仓库核对一致。

1. 创建 `.env`:

   ```sh
   cp .env.example .env
   bun install
   ```

2. 连接 Intelligence。`.env.example` 中的两个地址与密钥默认留空，由以下任一方式填充。

   **在本机运行**（默认方式，适用于 macOS + Docker Desktop 的预览版，详见 [在本机运行 Intelligence](#intelligence-on-your-own-machine)）：

   ```sh
   npx --yes copilotkit@latest login
   npx --yes copilotkit@latest local setup
   npx --yes copilotkit@latest local connect --approve-connection
   ```

   `local setup` 会在独立的本地集群中安装 Intelligence，`local connect` 则会将其两个地址与项目密钥写入 `.env`。每次安装都有各自独立的端口，因此示例文件未预填地址。

   **改用托管项目**（当不运行本地 Intelligence 或希望将对话保存在托管服务中时）。请先在 `.env` 中设置这两个地址：

   ```sh
   INTELLIGENCE_API_URL=https://api.intelligence.copilotkit.ai
   INTELLIGENCE_GATEWAY_WS_URL=wss://realtime.intelligence.copilotkit.ai
   ```

   然后执行：

   ```sh
   npx --yes copilotkit@latest login
   npx --yes copilotkit@latest project select
   bun scripts/setup-learning.ts
   ```

   `login` 会在本机打开浏览器。在无浏览器的环境中（例如通过 SSH），可使用 `npx --yes copilotkit@latest login --device` 在任意浏览器中通过验证码登录。`project select` 会在终端中询问目标项目；在无交互终端的环境下可直接指定：`npx --yes copilotkit@latest project select --project <slug or id> --json`。

   该助手会为所选项目签发运行时密钥、创建或复用其 `openbot` Learning 容器，并将两项配置写入 `.env`。它会保留
   自定义容器分配且绝不覆盖已有的 OpenBot 密钥；若已设置密钥，仅在对应项目中缺少 `openbot` 容器时才创建。
   对于全新的自托管部署，请将 `INTELLIGENCE_API_URL` 设为该部署的 HTTPS API 源地址（本地部署为 `http://localhost`），然后直接运行助手而无需执行前述两条 `npx` 命令。它会打开一个独立的 Chrome 或 Edge 窗口供你正常登录并选择项目（请先安装其中任一浏览器）。对于由 CLI 管理的本地评估安装，它会使用最新安装或缓存的 CopilotKit CLI 发现对应的控制台，并通过该控制台完成登录与会话请求；发现过程通过 Bun 离线执行，无需下载 CLI，也不要求 PATH 中存在 `npx`。若无可用 CLI，手动托管的部署会直接使用其 API 源地址登录。按浏览器提示完成本地授权批准后，运行时 API URL 保持不变；助手会写入 API URL、密钥与容器名，但不会写入 `INTELLIGENCE_GATEWAY_WS_URL`，需自行将其设为同一部署地址。一旦 `openbot` 容器存在，除非 [Admin → Automatic Learning](docs/automatic-learning.md) 中已有保存的设置，服务端会自动将其设为默认。
   托管版 Intelligence 无需单独的许可令牌。

   运行 `bash scripts/start.sh` 时，同一 CopilotKit CLI 登录态也会自动配置 Composio。若无法完成，OpenBot 仍可正常启动，仅应用集成暂不可用。你也可以先运行 `bun run setup:composio` 单独准备，或稍后重试；它不依赖 Learning 容器。该助手会为当前安装创建或复用一个隔离的 Composio 项目，并将其项目密钥保存至 `.env`。
   现有的 Composio 密钥与 Arcade 配置均会保留。请妥善保留私有文件
   `.env.openbot-installation-id`（在重启和配置中断期间均需保留）；
   切勿将其复制到新的安装目录。此流程要求已发布的 CopilotKit CLI 包含 `integrations composio provision` 命令，且已启用托管配置服务。
   部署准备详见 [Composio 配置](docs/plugins/composio.md#automatic-project-setup)。

3. 填写其余必填项：

   - `OPENAI_API_KEY`，或使用 Anthropic 时同时填写 `ANTHROPIC_API_KEY` 与 `BOT_PROVIDER=anthropic`

   示例中的 `KEY_ENCRYPTION_KEY` 是公开值，本地体验可直接使用；如需自行生成，可运行：

   ```sh
   openssl rand -base64 32
   ```

4. 启动：

   ```sh
   bash scripts/start.sh
   ```

5. 打开 <http://localhost:3010>。

`scripts/start.sh` 会按 `backend-images.env` 中指定的标签拉取 OpenBot 镜像、启动 Docker 服务、基于 OpenBot 服务端镜像在 3001 端口启动 API 服务器（启动时自动执行数据库迁移并自行触发例行任务）、从当前检出目录在 3010 端口启动前端应用，并在打印后续指引前检查各服务的健康检查路由。每次启动都会拉取最新镜像，因此 `main` 分支始终运行基于最新 `main` 构建的镜像；离线时则使用本机已有镜像。服务端日志可通过 `docker compose logs server` 查看。

`scripts/stop.sh` 会停止上述全部服务，包括不受 compose 管理的各 Bot 虚拟计算机；加上 `--keep-computers` 可保持虚拟计算机继续运行。不会删除任何数据：数据库、Bot 文件及其浏览器配置均保存在持久卷中。

每个代码检出目录都会运行独立的服务栈，因此多个实例可以并行运行。上述端口属于主检出目录。每个 `git worktree` 都会分配独立端口段（启动时打印）以及以其命名的 Compose 项目，且 `scripts/start.sh` 与 `scripts/stop.sh` 只会复用或停止当前检出目录启动的服务：其他 worktree 的服务栈、其他仓库启动的服务栈以及 OpenBot Desktop 均不受影响。原理详见 `scripts/stack-own.sh`。

### 在 Windows 上运行

请在 WSL 2 的 Ubuntu 环境中克隆仓库，并在 Ubuntu 终端中执行上述全部步骤。[Windows (WSL 2)](docs/development.md#windows-wsl-2) 列出了需预先在 Ubuntu 中安装的依赖。使用 OpenBot 期间请保持 Ubuntu 终端开启，并在 Windows 浏览器中访问 <http://127.0.0.1:3010>。上述步骤已通过第 2 步中的托管项目方式验证。

### 在本机运行 Intelligence

示例配置默认使用通过 CopilotKit CLI 安装在本机的 Intelligence，详见 [本地评估 Intelligence](https://docs.copilotkit.ai/intelligence/self-hosting-local)。免费的 [开发者计划](https://www.copilotkit.ai/pricing) 即可使用。本地许可有效期为 30 天，只要账号状态正常，即可随时运行 `npx copilotkit@latest local renew` 续期。该功能目前为面向 macOS + Docker Desktop 的预览版，并非生产部署。请在 OpenBot 根目录（即 `.env` 所在目录）运行 `npx copilotkit@latest local connect`。

该命令会将 `INTELLIGENCE_API_URL`、`INTELLIGENCE_GATEWAY_WS_URL` 与 `CPK_INTELLIGENCE_API_KEY` 写入 `.env`。
OpenBot 会直接读取这些配置，无需复制或重命名密钥。旧配置中的 `INTELLIGENCE_API_KEY` 仍受支持；当两者同时设置时，非空的 CLI 密钥优先级更高，从而保证重新连接后使用新项目密钥。

如需在该服务栈上为 Bot 配备 Learning 容器，请参阅 [自动学习](docs/automatic-learning.md)。

## 容器部署

单个镜像即可打包前端应用、API、Bot 驱动的浏览器以及可选的 PostgreSQL。沿用同一份
`.env` 文件，无需 Kubernetes。

```sh
# The published image. Nothing to clone and nothing to build.
docker run -p 3001:3001 --env-file .env \
  -e EMBEDDED_POSTGRES=on -v openbot-data:/var/lib/postgresql \
  ghcr.io/copilotkit/openbot:latest
```

此方式中所有服务（含前端应用）均运行在 3001 端口，而非源码检出所用的 3010。`latest` 指向最新发行版，也可使用如 `:v1.0.1` 的版本标签固定版本。

关闭 `EMBEDDED_POSTGRES` 并设置 `DATABASE_URL` 即可指向你已有的数据库。最低规格、平台说明以及多副本运行行为详见 [docs/deployment.md](docs/deployment.md)。

## 上手体验

挑一个你熟悉、便于审核的任务来试用。例如，让 Bot 对照 Google Drive 中的差旅政策核对一张酒店发票，并要求它把房费和税费分开列示，以便你判断是否符合每晚限额。随后使用 **Teach a Bot** 录下你希望它在下次报销审核时遵循的步骤。

- 打开 `/bot` 并提问：`Open news.ycombinator.com and tell me the top story.`
- 让 Bot 填写 <https://httpbin.org/forms/post>，然后前往 `/admin/audit` 查看审计记录。
- 打开 `/admin/boundaries`，添加一条拒绝规则或预设策略，再重试刚才的浏览器操作。
- 在 `/bots` 中创建一个 Bot，赋予它常驻职责，并与它开启一个频道。

## 产品简介

在个人版（Personal Edition）中，你会从本机上的一个助手起步。使用源码模板时，Docker Compose 会启动配套服务、PostgreSQL 存储工作空间配置，由你自主选择模型。OpenBot 会加密存储模型凭据，且绝不将其写入日志。

团队模板内置两个 Bot：**General Assistant** 协助处理日常事务；**Knowledge** 基于你接入的企业文档回答问题并附带引用来源。

如需新增 Bot，可打开 `/bots` 或参考 [YAML 示例](examples/fintech/catalog/)。例如，[Meeting Follow-ups](examples/fintech/catalog/meeting-follow-ups.yaml) 会阅读会议纪要并列出各自认领的待办事项。将该文件复制到 `examples/fintech/agents/` 并重启 OpenBot 即可试用。工具访问权限是单独授予的，因此你可以只允许 Bot 读取文档而不授予编辑权限。

更多信息请访问 [open.bot](https://open.bot)。

## 基于 AG-UI 构建

任何支持 [AG-UI](https://github.com/ag-ui-protocol/ag-ui)（面向智能体与用户交互的开放协议）的端点都可以成为一个 Bot，因此 OpenBot 不会绑定特定框架，你也不会受限。无论是用 LangGraph、Mastra、CrewAI、Pydantic AI、Google ADK 构建还是手写的智能体，都以相同方式接入，且治理能力依托于协议本身而非框架。

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/architecture-dark.svg">
  <img src="assets/architecture-light.svg" alt="You talk to the server, which sends the turn to a Bot over AG-UI. Every tool call the Bot makes comes back through the gateway, which resolves the target, decides it against your policy, records an audit row, and only then acts, or refuses and names the rule. Allowed browser and file actions reach that Bot's own computer, one container each with its own Chromium, logins and workspace, built by the supervisor. Decisions land in PostgreSQL and threads in CopilotKit Intelligence.">
</picture>

## 主要功能界面

每个 Bot 都有八大核心模块，始终按此顺序排列：Conversations（对话）、Routines（例行任务）、Memory（记忆）、Skills（技能）、Apps（应用）、Computer（计算机）、Approvals（审批）与 Activity（活动）。各模块详解见 [OpenBot 工作原理](docs/how-openbot-works.md)。每项最多可在三处配置：单个 Bot 的专属页面、面向所有 Bot 的主菜单（Routines、Memory、Skills、Apps）或 Settings（其余四项），以及团队版中面向全员的 Admin 后台。

| | 单个 Bot | 所有 Bot | 全员（Admin） |
| --- | --- | --- | --- |
| Conversations | `/channel/:id`, `/bot?agent=<id>` | `/`, `/channel/new` | |
| Routines | `/bots/:id/routines` | `/routines` | `/admin/proactive` (Proactivity) |
| Memory | `/bots/:id/memory` | `/memory` | |
| Skills | `/bots/:id/skills` | `/skills` | `/admin/skills`, `/admin/learning` |
| Apps | `/bots/:id/apps` | `/connections` | `/admin/plugins`, `/admin/components`, `/admin/playground` |
| Computer | `/bots/:id/computer` | `/settings/computer` | `/admin/computers` |
| Approvals | `/bots/:id/approvals` | `/settings/approvals` | `/admin/approvals`, `/admin/boundaries`, `/admin/what-if` |
| Activity | `/bots/:id/activity` | `/settings/activity`（个人版） | `/admin/audit` |

除上述八大模块外：

| 路由 | 用途 |
| --- | --- |
| `/bots` | 查看你可访问的所有 Bot；创建新 Bot 并打开其页面进行配置。 |
| `/bots/:id` | 单个 Bot 概览：待你处理事项、当前执行状态及按上述顺序排列的各模块。 |
| `/bots/:id/setup` | Bot 名称、指令及任务转交对象。 |
| `/bots/:id/reach`, `/bots/:id/sharing` | 团队版：在 Slack、Microsoft Teams 或短信中触达该 Bot，以及共享设置。 |
| `/artifacts` | Bot 在对话中生成的产物。 |
| `/settings` | 你的账号与偏好设置。 |
| `/settings/notifications` | 更新通知去向、你的设备及近期投递记录。 |
| `/settings/vault` | 已保存的登录信息，以及个人版中的密钥；任何 Bot 均无法查看其中内容。 |
| `/settings/setup` | OpenBot 已就绪及仍待完成的配置项。 |
| `/admin/credentials` | Admin → Vault：部署级只写加密凭据库。 |
| `/admin/people`, `/admin/permissions`, `/admin/identity-providers`, `/admin/providers` | Admin → Team：人员登录权限、操作授权以及 Bot 所用模型配置。 |

旧路由会自动重定向至上述新页面：

| 旧地址 | 跳转目标 |
| --- | --- |
| `/capabilities`, `/capabilities/skills`, `/settings/skills`, `/settings/learning` | `/skills` |
| `/settings/skills/new`, `/settings/skills/:slug`（个人版） | `/skills/new`, `/skills/:slug` |
| `/capabilities/memory`, `/settings/memory` | `/memory`（个人版中会打开 `/bots`） |
| `/responsibilities` | `/routines` |
| `/agents`, `/team-bots` | `/bots` |
| `/approvals` | `/settings/approvals` |
| `/reachability` | `/settings/notifications` |
| `/group/new` | `/channel/new` |
| `/bots/:id/responsibilities` | `/bots/:id/routines` |
| `/bots/:id/access` | `/bots/:id/apps` |
| `/settings/passwords`, `/settings/credentials` | `/settings/vault` |
| `/settings/credentials/new` | 个人版跳转至 `/settings/vault/new`，团队版跳转至 `/settings/vault` |
| `/settings/this-computer` | `/settings/computer#this-computer` |
| `/settings/browsers` | `/settings/computer#browsers` |

## 核心特性

- **每人一台专属计算机**：supervisor 为每位用户分配独立容器，并为其下每个 Bot 配备独立文件夹和浏览器配置文件。勾选 Bot 的 Isolated 选项可进一步为其分配独立容器。在宿主机支持的情况下，设置 `COMPUTER_RUNTIME=runsc` 可在 gVisor 下运行。
- **不仅有浏览器，还有 Shell**：Bot 可在工作区中执行命令、安装所需工具并处理已保存的文件。所有操作均经过同一策略闸门，规则可直接禁止 Shell 或拒绝特定命令，且无论放行与否都会留痕。命令仅继承 PATH、locale、terminal 与代理变量，不暴露部署环境中的其他变量。
- **网关是唯一入口**：网关先从服务端持有的快照中解析目标、评估策略、写入审计记录，随后才调用计算机。不存在跳过审计记录直接执行的路径。
- **Cedar 策略，默认故障关闭**：规则采用 [Cedar](https://docs.cedarpolicy.com/) 策略语言，保存时依据 OpenBot schema 校验，可检查 `tool.name`、`intent`、`bot.id`、`actor.id`、`page.url`、`page.host`、`element.*`、`key`、`command`、`file.*`、`mcp.*`、`app.*`、`window.*`、`delivery`、`run.*` 与 `initiator.*`（发起本次运行的主体，从而允许规则拒绝定时任务执行某些仅允许人工触发的操作）。`forbid` 优先于 `permit`，缺失策略默认全拒绝，无法求值的规则会直接拒绝而非放行。原有 CEL 规则继续有效，并在等价的 Cedar 规则生效后平滑迁移。
- **实时观测执行过程**：画面实时展示 Bot 正在查看的界面，下方的 Activity 列表展示本轮对话中执行、读取和保存的操作及输出。对话记录中的命令行也可直接展开查看同样信息。已保存文件仅显示路径与大小，不暴露内容。
- **随时人工接管**：当 Bot 遇到登录墙或双因素认证提示时会主动求助。控制权在同一面板内交接，并记录为 `computer.help_requested`、`computer.control_taken` 与 `computer.control_released`。人工操控期间，Bot 的操作会被直接拒绝而不会排队。
- **机密绝不进入对话记录**：审计轨迹仅记录请求过某项机密及其长度，绝不记录明文值。
- **接入自有智能体**：任意 AG-UI 端点（无论基于框架还是手写）都可作为 Bot 接入。端点会经过与浏览器导航相同的目标校验，认证请求头以只写方式存储。
- **用交互组件替代纯文本**：预编译的 React 组件位于 `app/src/components/gallery/`，沙箱化组件可在 `/admin/playground` 中编写并免部署发布。每次调用都会向服务端核验组件是否存在、已发布且未对该 Bot 禁用；数据函数按组件单独授权。
- **受治理的 MCP**：目录内置 Google Drive、Notion 以及[公网检索供应商](docs/web-research.md) Parallel、Exa 与 Firecrawl，Composio 则可通过单一账号代理数百款其他应用（也可改用 Arcade 代理），每次调用均以提问者本人身份访问。目录仅收录本部署认可的供应商，新增供应商即意味着完成审查。自定义服务器必须通过 URL 校验；未知工具与自定义服务器工具默认按写操作处理，目录中服务端声明但未标明为写操作的工具归类为读操作。Bot 清楚当前有哪些连接器以及自己获授了哪些，因此未获授权时会直接说明，而不会自行打开供应商网站。
- **技能是指令而非权限**：个人技能仅挂载在作者本人拥有的 Bot 上，部署级技能归管理员所有，两者均可在输入框中通过 `/` 触发。任何 Bot 都可在你对话要求时为你编写技能或创建新 Bot，但仅在你批准卡片后才会保存；获授内置 `skill-creator` 技能的 Bot 还会先向你访谈需求。
- **对接企业现有登录体系**：可通过环境变量接入 Google、Microsoft、Okta 或 Apple，也可在运行期注册企业自有 SAML 或 OpenID Connect 身份提供商并按邮箱域名路由。配置任意一项即启用登录认证，并支持同时配置多项。
- **精细掌控准入人员**：`/admin/people` 列出所有登录过的用户，支持升降角色及移除访问权限（立即终止其当前会话并阻止后续登录）。所有变更均记入审计日志。
- **清晰可读的审计轨迹**：`/admin/audit` 列出所有被放行、拒绝和失败的操作，每条拒绝记录均附带触发该决策的规则。
- **凭据静态加密**：通过 `/admin/credentials` 存入，绝不经由 API 返回，并在审计事件中自动脱敏。
- **默认回环监听**：虚拟计算机绑定到 `127.0.0.1` 且需要单容器令牌，防止他人仅凭端口号访问已登录的浏览器。supervisor 同样绑定回环地址，因为它持有 Docker socket 且令牌属于共享密钥而非网络边界。
- **持久化线程与记忆**：依托 CopilotKit Intelligence，对话在重启后依然完整保留，每个部署实例都会为其拥有的线程打上标识。
- **例行任务（Routines）**：让 Bot 按计划定时执行任务，以你的身份在你发起请求的频道中运行。最低 15 分钟间隔与最多 20 个启用任务的上限可防止一句指令意外排布过多任务；连续失败 10 次后会自动暂停，避免无限消耗模型费用。服务端自身负责触发调度，无需额外组件；详见 [docs/routines.md](docs/routines.md)。

## 接入自有智能体

任何 AG-UI 端点都可以成为一个 Bot。

在 `/bots` 中创建 Bot 时可填写：

- 名称与指令（构成其角色描述）；
- 私有或公开可见性；
- 可选的 AG-UI 端点（若属于新建 Bot 列表中的框架，可指定对应框架）；
- 可选的只写认证请求头。

服务端会在注册时以及端点返回的每次重定向时，使用与浏览器导航相同的目标校验规则检查智能体端点。若未配置自定义端点，新建 Bot 默认运行在 OpenBot 的 LangGraph (TypeScript) 引擎（`agent-langgraph-ts`）上。设置 `OPENBOT_DEFAULT_BOT_ENGINE=built-in` 时，若已配置 `MANAGED_AGENT_AG_UI_URL` 则使用该地址，否则直接在 OpenBot 服务端内运行。

内网地址默认被拒绝，除非已列入 `AGENT_ENDPOINT_ALLOWED_HOSTS`：

```sh
AGENT_ENDPOINT_ALLOWED_HOSTS=agents.internal,10.0.0.42:9000
```

仅填主机名会放行该主机的所有端口；带端口号则锁定该端口。采用精确匹配，不支持通配符或后缀。若条目写成 URL 或包含 `*`，服务端会中止启动并指出该条目。

该列表仅作用于智能体端点，不影响浏览器访问；存放部署自身云凭据的地址无论如何配置都会被拒绝；且将地址加入列表仅允许在此注册智能体，并不会自动授予该智能体任何权限。

租户包中的智能体声明在 `TENANT_PACKAGE_DIR`（默认 `examples/fintech`）目录的 `agents.yaml` 中，或以独立文件形式存放在该包的 `agents/` 目录下，类型可选：

- `built-in`：带系统提示词的内置智能体；
- `remote-ag-ui`：带远程 AG-UI 端点；或
- `remote-mastra`：带 Mastra 服务器地址。

详见 [docs/configuration.md](docs/configuration.md) 与 [docs/coworkers.md](docs/coworkers.md)。

## 配置说明

`.env.example` 是配置模板文件。缺少以下任一变量时，API 服务端将拒绝启动：

- `DATABASE_URL`
- `KEY_ENCRYPTION_KEY`
- `INTELLIGENCE_API_URL`
- `INTELLIGENCE_GATEWAY_WS_URL`
- `CPK_INTELLIGENCE_API_KEY`（或旧版 `INTELLIGENCE_API_KEY`）

`COPILOTKIT_LICENSE_TOKEN` 为可选项。未设置时，只要位于 `INTELLIGENCE_API_URL` 的 Intelligence 接受项目密钥，服务端即可凭该项目密钥启动（托管版 Intelligence 不签发许可）。一旦设置了该变量，就必须是有效的 CopilotKit 许可：若无效或已过期，启动会直接中止并点名该变量，不会回退尝试项目密钥。该令牌也会转发给运行时。服务端启动时还会检查 Intelligence 是否具备其调用的全部操作，若有缺失则提示满足要求的最低 Intelligence 版本。自托管 Intelligence 自身部署同样需要配置许可，否则会拒绝记忆功能；缺失时 OpenBot 启动日志会记录 `intelligence-entitlement-not-ready`。

值得了解的配置项：

| 环境变量 | 用途 |
| --- | --- |
| `OPENBOT_SINGLE_USER` | 将所有请求视为单个管理员放行。未配置身份提供商时必填；`.env.example` 默认将其开启。 |
| `OPENAI_BASE_URL` | 将 OpenAI 格式请求指向其他地址（如网关或代理）。 |
| `COPILOTKIT_OPENAI_API` | `responses` 或 `chat`：内置 Bot 通过上述 `OPENAI_BASE_URL` 调用的 OpenAI API 类型。未设置时，仅支持通过 Responses API 调用工具的模型（`gpt-5.6` 及更高版本）使用 `responses`，其余使用 `chat`。 |
| `ANTHROPIC_BASE_URL`, `GOOGLE_GENERATIVE_AI_BASE_URL` | 对应这两个 API 的自定义基础地址。 |
| `COMPUTER_TOKEN` | 每次 Bot 计算机请求必须出示的密钥。`start.sh` 会自动生成并写入 `.env`，无默认值。 |
| `SUPERVISOR_TOKEN` | supervisor 所需的密钥。`start.sh` 会自动生成并写入 `.env`，无默认值。 |
| `AGENT_TOOL_TOKEN` | Bot 回调已授权工具时出示的密钥。`start.sh` 会自动设置；缺失时任何 Bot 均无法调用工具。 |
| `COMPUTER_SUPERVISOR_URL` | 为每位用户分配独立计算机，而非共用一台共享计算机。 |
| `COMPUTER_RUNTIME` | 设为 `runsc` 可在支持 gVisor 的宿主机上运行计算机。 |
| `COMPUTER_SANDBOX` | 设为 `on` 可在宿主机允许的情况下启用 Chromium 自身沙箱。 |
| `EMBEDDED_POSTGRES` | 设为 `on` 可在部署容器内部启动数据库。 |
| `AGENT_COMPUTER_POLICY` | JSON 格式的操作策略。JSON 格式有误会阻止服务端启动。 |
| `AGENT_COMPUTER_ALLOW_PRIVATE_HOSTS` | 允许 Bot 访问本机服务。仅限本地使用，`NODE_ENV=production` 下会被拒绝。 |
| `AGENT_ENDPOINT_ALLOWED_HOSTS` | 允许注册智能体的内网地址（逗号分隔），填写主机名及可选端口。 |
| `TENANT_PACKAGE_DIR` | 存放租户 YAML 的目录，默认为 `../examples/fintech`。 |
| `DEPLOYMENT_ID` | 当两个部署共用同一 Intelligence 项目时用于标识当前部署。 |
| `OPENBOT_SELF_HOST_BANNER` | 设为 `false` 可隐藏提供 CopilotKit 自托管协助的提示栏。付费 Intelligence 方案中从不显示。 |
| `OPENBOT_BUG_REPORTS` | 自 1.2.14 起，问题反馈默认发送至 CopilotKit 而非本地管理员。设为 `off` 可在全局关闭问题反馈。 |
| `OPENBOT_UPDATE_CHECK` | 企业运行的正式版 OpenBot 每天检查一次 GitHub 是否有新版本（不上传任何部署信息），并在 Admin 中提示管理员。无外网环境可设为 `off` 关闭。 |

完整参考文档：[docs/configuration.md](docs/configuration.md)。

## 服务与端口

| 服务 | 端口 | 用途 |
| --- | --- | --- |
| `app` | 3010 | React/Vite 前端界面。 |
| `server` | 3001 | Hono API、CopilotKit 运行时、认证、策略、审计、插件、组件、AI 同事与频道。 |
| `agent-computer` | 4100 | Chromium 以及 `/workspace` 和浏览器配置。 |
| `agent-langgraph-agui` | 宿主机 4201 / 容器 4206 | 托管 Bot：团队版 Risk Analyst 运行所依赖的 LangGraph 运行时。 |
| `agent-langgraph-ts` | 4215 | 新建 Bot 运行所用的 TypeScript LangGraph 引擎。各版本 Compose 均会启动。 |
| `agent-harness` | 4202 至 4216（按框架） | 在 OpenBot Desktop 安装向导中所选的智能体框架，位于 `harness` Compose profile 下。 |
| `agent-claude-plan`, `agent-chatgpt-plan` | 宿主机无映射 | 用于已登录 Claude 或 ChatGPT 订阅方案的引擎，用户在 OpenBot Desktop 登录时启动。 |
| `supervisor` | 宿主机 4500 / 容器 4300 | 为每位用户及每个隔离 Bot 创建并管理独立计算机。 |
| PostgreSQL | 5432 | 产品数据、策略、审计、凭据、授权、频道与组件元数据。 |
| `object-storage` | 宿主机无映射 | 支持版本控制的 S3 兼容存储，用于保存产物及其历史版本。 |
| CopilotKit Intelligence | 外部服务 | 持久化线程与记忆。 |

服务端网关是 Bot 调用浏览器与文件工具的产品/API 必经路径：它负责解析目标、评估策略、写入审计记录，再调用 `agent-computer`。虚拟计算机本身也暴露了受令牌保护的底层服务端点，请保持其私有，切勿绕过网关直接调用。

更多细节见 [docs/architecture.md](docs/architecture.md)。

## API

所有 OpenBot 客户端均使用同一套 API，规范文件位于本仓库的 [`api/`](api/README.md) 目录：

- **REST**（OpenAPI 3.1）：[`api/openapi.yaml`](api/openapi.yaml)，由 `api/openapi/` 中按领域拆分的多个文件打包而成。除少数位于 `/api/v2/people/me/` 下归属当前登录用户本人的接口外，所有资源均挂载在 `/api/v2/organizations/{organizationId}/` 下（`organizationId` 为组织 ID 或 slug）。`default` 是首个组织，承载引入多组织之前的全部资源，因此其 Bot 位于 `/api/v2/organizations/default/bots`。当 `OPENBOT_ORGANIZATION_AUTHORITY` 为 `intelligence-platform` 或 `ops` 时，单个 OpenBot 可容纳多个组织；非该组织成员的调用方会收到与资源不存在相同的 not found 响应。
- **实时频道**（WebSockets，AsyncAPI 3.1）：[`api/asyncapi.yaml`](api/asyncapi.yaml)，用于传输 Bot 流式运行过程、对话变更以及 Bot 的屏幕与终端。

全局遵循统一约定：错误响应采用 Problem Details 格式（`application/problem+json`，RFC 9457）；列表分页使用 `cursor` 与 `limit`；所有写操作均支持 `Idempotency-Key` 请求头，24 小时内使用相同键重放请求只会执行一次。Web 应用使用会话 Cookie 登录；其他客户端通过 `Authorization: Bearer` 携带 API 密钥（以创建者身份执行）或 OAuth 2.1 + PKCE 访问令牌。两者均仅适用于 `/api/v2`。

客户端只需面对一个地址，即 OpenBot 地址。并行运行的 Intelligence 也通过该地址访问：在个人电脑上，OpenBot 服务端会在自身端口承载 Intelligence 网关的 socket；在集群中，Ingress 或 HTTPRoute 会将该 socket 路径直接转发至 Intelligence，其余流量发往 OpenBot。从源码检出运行时，除非设置了 `OPENBOT_PUBLIC_URL`，应用会保留网关自身端口。详见 [配置说明](docs/configuration.md#required-api-server-variables)。

Web 应用客户端由规范自动生成（运行 `bun run api:generate`，输出至 `app/src/lib/api/generated`），CI 会在规范破坏现有客户端时拦截 PR。目前所有客户端均已迁移至该 API。旧的 `/api/...` 地址已退役，仅保留少数因特定原因留在外部的路径（如登录、CopilotKit 运行时、机器回调、Webhook 与健康检查），详列于 [`api/client-boundary.allow.ts`](api/client-boundary.allow.ts) 的 `STAYS` 中。外部脚本请仅调用 `/api/v2`。

## 登录认证

`.env.example` 默认开启 `OPENBOT_SINGLE_USER=true`，即单管理员免登录模式，方便新克隆的仓库无需先注册 OAuth 客户端即可体验产品。在向他人开放部署之前，请删除该行并配置 Google、Microsoft、Okta 或 Apple 中的**任意一种**。若两者皆未配置，服务会拒绝启动，而不会将所有人放行为管理员。配置多个提供商时，登录页会全部列出供选择。

无论选择哪家身份提供商，以下四项均为必填：

```sh
BETTER_AUTH_URL=http://localhost:3001        # where OAuth callbacks come back to
BETTER_AUTH_SECRET=                          # openssl rand -base64 32
TRUSTED_ORIGINS=http://localhost:3010        # where the app is served from
INITIAL_ADMIN_EMAILS=you@example.com         # comma separated
```

接着配置具体的身份提供商，并注册旁边列出的回调地址：

```sh
# Google — http://localhost:3001/api/auth/callback/google
GOOGLE_OAUTH_CLIENT_ID=
GOOGLE_OAUTH_CLIENT_SECRET=

# Microsoft — http://localhost:3001/api/auth/callback/microsoft
MICROSOFT_OAUTH_CLIENT_ID=
MICROSOFT_OAUTH_CLIENT_SECRET=
MICROSOFT_OAUTH_TENANT_ID=common             # your directory GUID for staff only

# Okta — http://localhost:3001/api/auth/callback/okta
OKTA_OAUTH_CLIENT_ID=
OKTA_OAUTH_CLIENT_SECRET=
OKTA_OAUTH_ISSUER=https://example.okta.com/oauth2/default

# Apple: https://<your domain>/api/auth/callback/apple (HTTPS on a real domain only)
APPLE_OAUTH_CLIENT_ID=                       # your Services ID
APPLE_OAUTH_TEAM_ID=
APPLE_OAUTH_KEY_ID=
APPLE_OAUTH_PRIVATE_KEY=                     # the .p8 key's contents
```

重启服务。账号、会话与角色均与其余数据存储在同一 PostgreSQL 数据库中。

企业自有的 SAML 或 OpenID Connect 身份提供商可在运行期于 Admin → Identity providers 中注册，并按邮箱域名路由。注册 OIDC 时，不仅要将 issuer，还需将提供商 discovery 文档中的每个主机都加入 `TRUSTED_ORIGINS`。

- `INITIAL_ADMIN_EMAILS` 为必填项，用于授予首位管理员权限。此后可通过 `/admin/people` 提升其他用户，但此处列出的邮箱将始终保持管理员身份，无法在该页面降级或移除。每次登录都会重新读取该变量，因此修改后在下次登录时生效。
- `MICROSOFT_OAUTH_TENANT_ID` 默认为 `common`，同时允许个人与工作 Microsoft 账号登录。在多租户应用注册中，Entra 可能不返回 `email` 声明，因此 OpenBot 会依次回退到 `upn` 与 `preferred_username`。若三者均缺失，登录会被拒绝并记录原因：请将 `email` 添加为可选声明，或在此填写你的目录 GUID。
- **Apple** 仅接受真实域名的 HTTPS（不支持 `localhost`），且没有可直接复制的 client secret，由服务端根据 `.p8` 私钥生成。请向 Apple 注册 OpenBot 发信邮箱地址，否则发往隐藏邮箱用户的邮件将被退信。详见 [通过 Apple 登录](docs/configuration.md#sign-in-with-apple)。
- 配置不完整的提供商会在启动阶段就被拒绝，而非等到用户首次尝试登录时才报错：例如有 client id 却缺少 secret、`BETTER_AUTH_SECRET` 短于 32 个字符，或仅配了 Okta issuer 却缺少凭据。
- **SAML 与 OIDC** 是在部署运行期间动态注册的，无需在此配置。以管理员身份登录并进入 Admin → Identity providers，填入身份团队提供的元数据即可。用户登录时只需输入邮箱，系统会根据域名将其导向对应的身份提供商。
- **请为任何部署前置 TLS。** 除 localhost 外，通过明文 `http://` 提供的页面不属于安全上下文，而登录 Cookie 需要 `Secure` 属性。

### 通过另一台 OpenBot 实现组织级登录

团队部署可将登录委托给另一台充当认证中心（authority）且已配置上述 Google、Microsoft 或 Okta 设置的 OpenBot（你的 Kubernetes OpenBot 可担任此角色）。将 `OPENBOT_ORGANIZATION_AUTH_URL=https://openbot.company.example` 设为认证中心的源地址。请使用 HTTPS 源地址；HTTP 仅在本地测试的回环地址上受支持。身份提供商的客户端密钥仅保留在认证中心。认证中心会校验用户身份及其当前角色；组织模式绝不会回退为 `dev@openbot.local`，且其登录优先级高于 `OPENBOT_SINGLE_USER`。

该可选 URL 与 `INTELLIGENCE_API_URL`、`INTELLIGENCE_GATEWAY_WS_URL` 及 `CPK_INTELLIGENCE_API_KEY` 相互独立。每个部署各自保留自己的 Intelligence 项目凭据。

OpenBot Desktop 不提供组织级登录。它安装的是个人版，会拒绝 `OPENBOT_ORGANIZATION_AUTH_URL`，并在每次启动时从其 `.env` 中移除该配置。

## 仅限本机访问的安全实践

- `agent-computer` 驱动着保存真实登录态的浏览器。`docker-compose.yml` 默认将其绑定到回环地址，请勿更改。
- 通过 `/admin/credentials` 加密存储凭据，切勿将凭据明文写入租户 YAML 或已提交的文件。
- `AGENT_COMPUTER_ALLOW_PRIVATE_HOSTS` 允许 Bot 访问本机服务。它在 `.env.example` 中默认注释掉，仅限个人电脑使用，在 `NODE_ENV=production` 下设置该项会导致服务拒绝启动。
- 如需让部署访问你自有网络中的智能体，请改为将其地址填入 `AGENT_ENDPOINT_ALLOWED_HOSTS`。它仅放行单个地址，而上方开关会放行整个网络。

## 本地开发

```sh
bun run format:check
bun run lint
bun run typecheck
bun run test
bun run build
```

修改 `api/openapi/` 下的 API 规范后，请重新打包并生成前端客户端代码，并将两者一并提交（详见 [api/README.md](api/README.md)）：

```sh
bun run api:generate
```

使用 `bash scripts/start.sh` 启动完整服务栈，使用 `bash scripts/stop.sh` 停止。仅在服务端已经运行、只需单独启动前端应用时使用 `bun run dev`。数据库 schema 及其迁移脚本随服务端镜像一并发布，并在启动时自动应用。

## 项目状态

[![CI](https://github.com/CopilotKit/openbot/actions/workflows/ci.yml/badge.svg)](https://github.com/CopilotKit/openbot/actions/workflows/ci.yml)
[![security](https://github.com/CopilotKit/openbot/actions/workflows/security_zizmor.yml/badge.svg)](https://github.com/CopilotKit/openbot/actions/workflows/security_zizmor.yml)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](./LICENSE)
[![Latest OpenBot release](https://img.shields.io/github/v/release/CopilotKit/OpenBot?label=release&color=blue)](https://github.com/CopilotKit/OpenBot/releases/latest)

## 相关文档

- [open.bot](https://open.bot)
- [docs/how-openbot-works.md](docs/how-openbot-works.md)：Bot 的八大核心模块及其配置位置
- [docs/README.md](docs/README.md)
- [docs/architecture.md](docs/architecture.md)
- [docs/configuration.md](docs/configuration.md)
- [docs/personal-edition.md](docs/personal-edition.md)：面向单人使用的 OpenBot，无需登录与管理后台
- [docs/development.md](docs/development.md)
- [api/README.md](api/README.md)：API 规范说明及修改方式
- [docs/coworkers.md](docs/coworkers.md)
- [docs/routines.md](docs/routines.md)
- [docs/automatic-learning.md](docs/automatic-learning.md)
- [docs/deployment.md](docs/deployment.md)
- 随每个版本发布的 `openbot` 与 `openbot-bundle` Helm Chart：对任一 Chart 执行 `helm show readme` 即可查看其部署指南
- [docs/managed-upgrades.md](docs/managed-upgrades.md)：Kubernetes 上的 CopilotKit 管理代理、上报内容、关闭方式与托管升级
- [docs/TELEMETRY.md](docs/TELEMETRY.md)：OpenBot 上报的遥测数据及关闭方式
- [docs/releasing.md](docs/releasing.md)
- [docs/web-research.md](docs/web-research.md)：通过 Parallel、Exa 或 Firecrawl 进行公网搜索与内容提取

## 参与贡献

- 开始重大改动前请先提交 Issue 或进行沟通协调。
- 保持改动聚焦；当安装、配置、架构或用户行为发生变化时同步更新文档。
- 切勿将密钥、服务账号 JSON、客户数据或本地会话记录提交到仓库。
- 提交 Pull Request 前请先运行 [本地开发](#development) 中的全部检查。

## 开源协议

OpenBot 应用源码采用 [MIT 协议](./LICENSE) 授权 © CopilotKit。CopilotKit Intelligence 单独授权。OpenBot for Business 已包含搭配 OpenBot 使用的 Intelligence 授权，详见 [方案与定价](https://open.bot/pricing)。
