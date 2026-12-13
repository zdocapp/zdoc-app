<div align="center">
<img width="7559" height="1200" alt="Weave Router" src="docs/router-banner.png" />

[![License: Apache-2.0](https://img.shields.io/badge/License-Apache_2.0-blue.svg)](LICENSE)
[![Managed deployment](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Frouter.weaveos.com%2Fv1%2Fversion&query=%24.display&label=managed%20deployment&color=EC6341&cacheSeconds=1800)](https://github.com/weave-os/router/deployments)

![Built with Weave Router](docs/badges/router-badge-dark.svg)
</div>

# Weave Router

Weave Router 是一个为每次 API 请求智能选择模型的代理。它兼容 Anthropic、OpenAI 和 Gemini API，因此既可用于各类编程工具，也可接入你自己的应用程序。你可以直接使用托管版路由器，也可以使用自己的模型提供商密钥自行部署。如需最佳体验，建议使用 Weave 提供的托管路由器。

> [!TIP]
> 想以每月 $10 的价格通过路由器充分发挥开源模型的潜力？试试 [Weave Max](https://weavemax.com)，首月免费！

该路由器采用 HMM 分类器策略从已启用的模型中进行选择，支持流式输出、工具调用和视觉能力。

## 快速开始

若使用托管路由器，请运行安装程序并按配置提示操作：

```bash
npx @weave-os/router
```

需要 Node 18 及以上版本。托管配置页面会引导你获取路由密钥；你也可以在 [Weave 仪表盘](https://app.weaveos.com/) 的 Settings → API keys 中手动创建。如需直接指定工具，请运行以下命令之一：

```bash
npx @weave-os/router --claude
npx @weave-os/router --codex
npx @weave-os/router --copilot
npx @weave-os/router --opencode
npx @weave-os/router --pi
```

安装程序会将你选择的工具配置为使用 Weave。对于 Copilot，它会将 Weave Router 添加到模型选择器中；你也可以直接使用 `copilot --model weave/auto` 启动。

例如，要将 Codex 切回之前的提供商，可运行 `npx @weave-os/router off --codex`。运行 `on --codex` 可切回 Weave，运行 `--uninstall --codex` 可移除配置。各工具的具体变更、项目级配置以及所有可用选项，请参阅 [安装指南](install/README.md)。

有关特定客户端的配置、连接检查、切回与卸载步骤，请参阅 [Router 快速入门](https://weaveos.com/router/quickstart)、[Claude Code 指南](https://weaveos.com/router/claude-code) 和 [Codex CLI 指南](https://weaveos.com/router/codex)。

### FreeHand（自带运行框架）

将 `WEAVE_ROUTER_API_KEY` 设置为 Weave Router 路由密钥（`rk_…`），并使用 FreeHand 的 OpenAI Responses 提供商即可，无需单独登录 FreeHand。

```bash
freehand --provider openai-responses \
  --api-base https://router.weaveos.com/v1 \
  --api-key-env WEAVE_ROUTER_API_KEY \
  --model weave-auto
```

对于自托管部署，请将路由器 URL 设置为以 `/v1` 结尾的地址。FreeHand 可能会在未经确认的情况下执行 Shell 命令；处理不受信任的工作区或提示词时，请使用不含无关凭据的沙盒环境。

## 自行部署

你需要准备 Docker、Go 1.26 或更高版本、模型提供商 API 密钥，以及本地代码仓库。以 OpenRouter 密钥为例：

```bash
git clone https://github.com/weave-os/router.git
cd router
echo 'OPENROUTER_API_KEY=sk-or-v1-...' >> .env.local
echo 'ROUTER_ADMIN_PASSWORD=replace-with-a-strong-password' >> .env.local
make full-setup
```

该命令会启动路由器和 Postgres、创建一个路由密钥，并提示是否配置 Claude Code。路由器监听在 <http://localhost:8080> ，仪表盘地址为 <http://localhost:8080/ui/> 。路由密钥（`rk_...`）会在配置过程中打印出来，用于客户端身份验证。你的模型提供商密钥是独立的，保存在
`.env.local` 中。未设置管理员密码时，推理功能仍可正常工作，但仪表盘管理功能将被禁用。

> [!NOTE]
> `make full-setup` 会根据根目录的 `docker-compose.yml` 启动本地开发栈，使用桩分类器（stub classifier）和固定凭据。它仅适用于在本地试用路由器，切勿用于生产部署。如需在自有主机上部署生产环境，请参阅 [自托管生产指南](docs/SELF_HOSTED.md)。

要将其他受支持的工具连接到本地路由器，请在安装命令中添加 `--local` 参数，例如：

```bash
npx @weave-os/router --codex --local
```

Cursor 会将其 Agent 和 Ask 对话路由至本路由器。由于 Cursor 是从其自有服务器（而非你的本机）调用基础 URL，因此 `localhost` 路由器无法访问：请使用托管路由器或公网可达的自托管 URL。在 Cursor 中，打开 Settings → Models，使用你的 `rk_...` 路由密钥开启 *OpenAI API Key*，将 *Override OpenAI Base URL* 设为 `<base-url>/v1`，并添加一个名为 `Weave Auto` 的自定义模型（路由器也接受 `weave-auto`，但会拒绝其他以 `weave-` 开头的名称）。Tab 补全和 Apply 功能仍使用 Cursor 自有模型，且 BYOK 需要付费 Cursor 席位。

自托管路由器会将提示词发送给你配置的模型提供商，并支持通过 OpenTelemetry 进行链路追踪。有关配置项、部署细节及其他提供商选项，请参阅 [配置参考](docs/CONFIGURATION.md)。

### 自托管 HMM

可选的自托管 HMM 是该策略的精简冻结版本，不包含托管服务的模型训练、在线学习或注册表功能。如需最佳体验，建议使用 [Weave 托管路由器](#get-started)。自托管栈默认采用此策略（`hmm_embedding`）。本地 Compose 栈默认启动仅供本地开发使用的桩分类器（`smoke/hmmstub`），它会将每轮对话归入同一个路由分组；运行 `make up-hmm`（同样仅供本地开发）可切换为真实的 sidecar。配置方式请参阅 [HMM 指南](sidecars/hmm/README.md)。

### 架构

本地开发栈包含路由器、分类器和 Postgres。Docker Compose 默认使用桩分类器。运行 `make up-hmm` 可切换至运行在 `8093` 端口上的可选冻结版 HMM sidecar，它依赖兼容的嵌入服务（默认使用 Google 的嵌入 API）。有关生产环境部署，请参阅 [自托管指南](docs/SELF_HOSTED.md)。

```mermaid
flowchart LR
    accTitle: Weave Router local development stack
    client["Claude Code · Codex<br/>opencode · pi · Cursor<br/>Your own app"]
    router["Router :8080<br/>/v1/messages<br/>/v1/chat/completions<br/>/v1/responses<br/>/v1beta/models/:action<br/>POST /v1/route<br/>(decision only)<br/>Dashboard /ui"]
    hmm["Classifier<br/>Stub by default<br/>Optional frozen HMM"]
    pg[("Postgres<br/>installations, rk_ keys,<br/>encrypted BYOK keys, usage")]
    providers["Model providers<br/>Anthropic · OpenAI · Gemini<br/>OpenRouter and any<br/>OpenAI-compatible endpoint"]
    otel["Your OTLP collector<br/>Honeycomb, Datadog, Grafana"]

    client -->|"Request<br/>rk_… bearer token"| router
    router -->|"Response<br/>(streamed when requested)"| client
    router -->|"classify request"| hmm
    router -->|"auth, config, usage"| pg
    router -->|"provider key from env or BYOK"| providers
    router -.->|"spans and usage logs"| otel

    classDef external fill:#f4f4f5,stroke:#a1a1aa,color:#3f3f46
    class providers,otel external
```

多副本部署还需要使用 Pub/Sub 进行缓存失效同步；Docker Compose 会在本地运行一个模拟器。

## API

路由器支持 Anthropic Messages（`/v1/messages`）、OpenAI Chat Completions（`/v1/chat/completions`）、OpenAI Responses（`/v1/responses`）以及 Gemini 请求（`/v1beta/models/:action`）。如需在不向模型发送实际请求的情况下查看路由决策，请调用 `POST /v1/route`。有关健康检查、响应费用及其他接口的说明，请参阅 [接口参考](docs/ENDPOINTS.md)。

例如，使用本地路由器发起请求：

```bash
curl http://localhost:8080/v1/chat/completions \
  -H 'Authorization: Bearer rk_...' \
  -H 'Content-Type: application/json' \
  -d '{"model":"gpt-4o-mini","messages":[{"role":"user","content":"Hi"}]}'
```

有关路由器设置请参阅 [配置参考](docs/CONFIGURATION.md)，导出路由决策请参阅 [分析指南](docs/ANALYTICS_EXPORT.md)，查看用量与成本节省请参阅 [会话成本指南](docs/SESSION_COST.md)。

如需查阅其余文档（包括路由术语与策略集成），请参阅 [文档索引](docs/README.md)。

## 参与贡献

开发环境配置与测试说明请参阅 [CONTRIBUTING.md](CONTRIBUTING.md)。包结构说明请参阅 [架构指南](AGENTS.md)，评估基准框架请参阅 [基准测试指南](bench/README.md)。

## 许可证

本项目采用 [Apache License 2.0](LICENSE) 许可。归属说明和第三方许可证请参阅 [NOTICE](NOTICE) 与 [THIRD_PARTY.md](THIRD_PARTY.md)。Apache-2.0 发布线始于 `router-v0.2.24`，更早的版本仍保留其发布时的原有许可证。
