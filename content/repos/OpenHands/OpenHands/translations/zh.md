<a name="readme-top"></a>

<div align="center">
  <img src="https://assets.openhands.dev/logo-whitebackground.png" alt="OpenHands logo" width="340">
  <h1 align="center" style="border-bottom: none">Agent Canvas</h1>
  <p align="center">
    <strong>面向编程智能体与自动化工作流的自托管开发者控制中心。</strong>
  </p>
  <p align="center">
    在本地、远程及云端后端运行 OpenHands、Claude Code、Codex、Gemini、Pi、OpenCode 或任意兼容 ACP 协议的智能体。
  </p>
</div>
<div align="center">
  <a href="https://github.com/OpenHands/OpenHands/actions/workflows/ci.yml"><img src="https://img.shields.io/github/actions/workflow/status/OpenHands/OpenHands/ci.yml?branch=main&style=for-the-badge" alt="CI status"></a>
  <a href="https://www.npmjs.com/package/@openhands/agent-canvas"><img src="https://img.shields.io/npm/v/%40openhands%2Fagent-canvas?style=for-the-badge&logo=npm" alt="npm version"></a>
  <a href="https://docs.openhands.dev/openhands/usage/agent-canvas/backends"><img src="https://img.shields.io/badge/Documentation-000?logo=googledocs&logoColor=FFE165&style=for-the-badge" alt="Documentation"></a>
  <a href="https://go.openhands.dev/slack"><img src="https://img.shields.io/badge/Slack-Join%20the%20community-611f69?logo=slack&logoColor=white&style=for-the-badge" alt="Join us on Slack"></a>
</div>
<div align="center">
  <a href="#quickstart">快速开始</a> |
  <a href="./docs/README.md">文档</a> |
  <a href="./docs/SELF_HOSTING.md">自托管</a> |
  <a href="https://docs.openhands.dev/openhands/usage/agent-canvas/acp-agents">ACP 智能体</a> |
  <a href="https://docs.openhands.dev/openhands/usage/agent-canvas/prebuilt-automations">自动化</a> |
  <a href="https://go.openhands.dev/slack">Slack</a>
</div>
<p align="center">
  <img src="https://assets.openhands.dev/screenshot/automation-preview.png" alt="Agent Canvas 自动化预览" width="100%">
</p>
<hr>

OpenHands Agent Canvas 将你的编程智能体打造成一支自托管、全天候在线的工程团队。它是一个开发者控制中心，可用于发起会话并自动化日常任务——例如生成报告并发布到 Slack，或自动将 GitHub Issue 拆解为具体任务。

默认情况下它运行在你的本地机器上，但同时支持连接多个“智能体后端”，例如运行在 Docker 容器、虚拟机或企业内部基础设施中的智能体。你也可以选择在 OpenHands Cloud 或 OpenHands Enterprise 基础设施上运行智能体。

Agent Canvas 开箱即用支持开源的 OpenHands 智能体，同时兼容 Claude Code、Codex、Gemini CLI、Pi、OpenCode 等第三方智能体。

|                                                                                                                      |                                                                                                                                          |
| -------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| [**按你的方式自托管**](https://docs.openhands.dev/openhands/usage/agent-canvas/backend-setup/vm)                     | 在本地、Docker、虚拟机或任何可运行 Agent Server 后端的环境中运行智能体                                                                   |
| [**自由切换不同后端**](https://docs.openhands.dev/openhands/usage/agent-canvas/backends)                             | 在本地、远程与云端智能体之间无缝切换，不打断工作流                                                                                       |
| [**创建自动化流程**](https://docs.openhands.dev/openhands/usage/agent-canvas/prebuilt-automations)                   | 构建与 Slack、GitHub、Linear 等集成的自动化工作流，支持定时执行或 Webhook 事件触发                                                       |
| [**集成常用工具**](https://docs.openhands.dev/openhands/usage/agent-canvas/prebuilt-automations)                     | 将自动化流程与 Slack、GitHub、Notion 等第三方服务打通，实现端到端自动化                                                                  |
| [**自带大模型**](https://docs.openhands.dev/openhands/usage/settings/llm-settings#llm-profiles)                      | 支持接入任意 LLM                                                                                                                         |
| [**兼容任意智能体**](https://docs.openhands.dev/openhands/usage/agent-canvas/acp-agents)                             | 支持 OpenHands、Claude Code、Codex、Gemini、Pi、OpenCode 或任何实现 Agent-Client Protocol（ACP）的智能体。                               |

如有疑问或建议，欢迎提交 GitHub Issue 或加入 [Slack 中的 #proj-agent-canvas 频道](https://openhands.dev/joinslack)。

## 快速开始

你可以在任意设备上安装并运行 OpenHands 智能体：个人笔记本、Mac Mini 等专用主机，或云服务器。

最强大的运行方式是部署在云服务器上：即使合上笔记本，智能体仍可持续运行，也更便于通过 Slack、GitHub、Datadog 等第三方服务触发任务。详细信息（尤其是安全加固规范）请参阅 [SELF_HOSTING.md](docs/SELF_HOSTING.md)。

值得一提的是，你可以在_多个不同环境_中运行后端，并通过同一个 Agent Canvas 前端自由切换。例如，你可以与团队共享一台用于代码审查和依赖升级的 Agent Server，同时在自己的笔记本上运行个人智能体。

### 方式一：无沙箱直接运行

> [!WARNING]
> 该方式会直接在当前安装机器上运行 agent-server——智能体将拥有你文件系统的完全访问权限！

**前置要求**：[Node.js](https://nodejs.org/) 24 或更高版本、`uv`

```sh
npm install -g @openhands/agent-canvas
agent-canvas
```

`agent-canvas` 命令默认启动完整的本地服务栈。如需分别运行各组件，可按以下方式拆分启动：

```sh
agent-canvas --frontend-only  # static frontend + ingress only
agent-canvas --backend-only   # agent server + automation backend + ingress only
```

当启动摘要输出 `Main UI: http://localhost:8000/` 时，在浏览器打开 [http://localhost:8000](http://localhost:8000)。

### 方式二：使用 Docker 沙箱运行

在 macOS/Windows 上安装 Docker Desktop，或在 Linux 上安装 Docker Engine / Docker Desktop。
Windows 用户可参考 [PowerShell 快速开始](./README.windows.md)。

以下步骤适用于 macOS 和 Linux。命名 Docker 卷用于持久化配置、密钥与会话记录，项目目录会挂载至 `/projects`。

**1. 准备工作区**

```sh
export PROJECTS_PATH="$HOME/projects"  # directory containing your project folders
mkdir -p "$PROJECTS_PATH"
```

在 **Linux Docker Engine** 环境下，容器内的 uid 10001 必须具备工作区及其既有文件的读写权限。请按系统规范通过所有权或 ACL 授权。若该工作区为专用目录且可对所有本地用户开放，也可执行以下命令：

```sh
find "$PROJECTS_PATH" -type d -exec chmod a+rwX {} +
find "$PROJECTS_PATH" -type f -exec chmod a+rw {} +
```

上述命令会授予宿主机上所有用户对该工作区的访问权限，请务必将其与 `~/.openhands` 及其他敏感数据隔离。macOS/Windows 上的 Docker Desktop 会自动处理绑定挂载权限，通常无需运行这些命令。

**2. 启动 Agent Canvas**

```sh
docker run -it --rm \
  -p 127.0.0.1:8000:8000 \
  -e AGENT_CANVAS_ALLOW_LAN_SESSION_KEY=true \
  -v openhands-state:/home/openhands/.openhands \
  -v "${PROJECTS_PATH}:/projects" \
  ghcr.io/openhands/agent-canvas:1.49.0 # x-release-please-version
```

打开 [http://localhost:8000/canvas](http://localhost:8000/canvas)。复用 `openhands-state` 卷可在容器销毁后保留状态；新建卷不会包含宿主机原有的 `~/.openhands` 数据，可通过 `docker volume inspect openhands-state` 检查或备份。

<details>
<summary>Linux 权限排障与复用既有状态</summary>

若启动时报错 `Permission denied`，请检查报错中指定路径的访问权限。在启用 SELinux 的宿主机上，请确认绑定挂载是否需要添加 `:z` 或 `:Z` 标签。如果你将现有的 `~/.openhands` 状态目录绑定挂载而非使用命名卷，uid 10001 需要访问其中的目录、既有密钥文件及自动化数据库；请通过所有权或 ACL 授权并保持密钥私密。将状态目录设为所有用户可写会导致其他本地用户能够替换会话密钥，切勿对该目录递归授予全局写权限。

请保留默认容器用户。覆盖容器用户可能导致浏览器配置目录无法访问；若确需覆盖，请配置可写的 `XDG_CONFIG_HOME` 并确保状态与工作区挂载路径可访问。

</details>

> [!NOTE]
> 当 Agent Server 约 30 秒未响应 `/alive` 健康检查时，入口脚本会以退出码 1 终止容器，使崩溃或卡死显式暴露，避免容器持续对所有请求返回 502。
> 如需自动恢复，请配置重启策略：使用 `--restart unless-stopped` 替代 `--rm`，或在 Docker Compose 中设置 `restart: unless-stopped`。

智能体将可以访问 `PROJECTS_PATH` 下的任意项目。

当容器日志输出 `All services started` 时即表示 OpenHands 已就绪，打开 [http://localhost:8000/canvas](http://localhost:8000/canvas)。

### 方式三：多 Docker 沙箱并行运行

为每个新会话启动独立的 Docker 容器，各自拥有专属的 Agent Server 与工具集，适合同时并行运行多个智能体。Canvas 与外层 Agent Server 运行在宿主机上，负责将会话请求路由到对应容器。

**前置要求**：Node.js 24 或更高版本、`uv`，以及正在运行的 Docker Desktop（macOS）或 Docker Engine / Docker Desktop（Linux）。启动 Canvas 的用户需具备执行 `docker` 命令的权限。

**macOS / Linux：**

```sh
npm install -g @openhands/agent-canvas
OH_CONVERSATION_RUNTIME=docker agent-canvas
```

打开 [http://localhost:8000](http://localhost:8000) 并发起新会话。既有的本地会话不会被自动转换。每个容器都会挂载该会话的工作区和持久化状态，因此重建容器后工作区文件与会话历史仍会保留。共用同一宿主机工作区的多个会话会共享文件，建议选择不同目录或 Git worktree 以避免编辑冲突。

此配置仅隔离会话执行环境，不会将整个 Canvas 或自动化服务移入沙箱。Windows 环境请参阅 [README.windows.md](./README.windows.md#option-3-with-multiple-docker-sandboxes-wsl-2)。

### 方式四：从源码运行

> [!WARNING]
> 该方式会直接在当前安装机器上运行 agent-server——智能体将拥有你文件系统的完全访问权限！

**前置要求**：[Node.js](https://nodejs.org/) 24 或更高版本、npm 11.12.1（仓库锁定版本）、`uv`（用于通过 `uvx` 运行 agent server）

解析依赖前请先检查 `npm --version`。7 天发布冷却过滤规则（`npm install --min-release-age=7`）要求 npm >=11.10，旧版本不会强制执行该策略。请使用 `npm ci` 按仓库提交的锁文件安装依赖。该 npm 版本要求仅面向参与贡献时的依赖解析，安装已发布的 Canvas 包无需此要求。

```sh
git clone https://github.com/OpenHands/OpenHands.git
cd OpenHands
npm ci
npm run dev
```

当启动摘要输出 `Main UI: http://localhost:8000/` 时，打开 [http://localhost:8000](http://localhost:8000)。

---

### 后续步骤

1. 参考[首次配置指南](https://docs.openhands.dev/openhands/usage/agent-canvas/first-time-setup)选择智能体、验证后端、配置 LLM 并开始使用。
2. 按需[配置更多 LLM 配置文件](https://docs.openhands.dev/openhands/usage/settings/llm-settings#llm-profiles)或[添加其他后端](https://docs.openhands.dev/openhands/usage/agent-canvas/backends)，例如远程 Agent Server 或 OpenHands Cloud。

本地监听（`npx` / `npm run dev`）默认仅绑定**回环地址**（`127.0.0.1`），以确保自动注入的会话密钥无法被网络中的其他机器访问。如需监听所有网卡，请传入 `--host 0.0.0.0`（或设置 `OH_BIND_HOST`）；此时会话密钥**不会**自动注入，界面将与 `--public` 模式一样要求手动输入 API 密钥。回环监听仅响应回环 `Host` 和 `Origin`（防止 DNS 重绑定攻击）；如需通过 ngrok 或反向代理经由公网域名访问，请将该域名添加到 `OH_ALLOWED_HOSTS`（逗号分隔，如 `OH_ALLOWED_HOSTS=abc.ngrok.app`）。

Docker 会监听容器内所有网卡以支持端口映射，但默认不会将会话密钥注入 HTML。上述快速开始示例显式开启了密钥注入，同时仅将宿主机端口映射到 `127.0.0.1`。若将 Docker 端口暴露到局域网或公网，请移除 `AGENT_CANVAS_ALLOW_LAN_SESSION_KEY` 并在界面中手动输入 API 密钥。请将 `LOCAL_BACKEND_API_KEY` 设为强密钥，或运行 `docker exec <container> sh -c 'cat "$STATE_DIR/api-key.txt"'` 查看自动生成的密钥。面向公网的部署请务必遵循[自托管指南](./docs/SELF_HOSTING.md)。

# 架构设计

Agent Canvas 由 [OpenHands Agent Server](https://github.com/OpenHands/software-agent-sdk/tree/main/openhands-agent-server/openhands/agent_server) 驱动，它提供了一套可在单台机器上运行多个智能体的 REST API。每个 Agent Server 运行在独立的主机/端口上，Agent Canvas 可同时连接多个 Agent Server 并轻松切换。

你可以在任何地方运行 Agent Server：

- 直接运行在个人笔记本上（请注意安全！）
- 运行在 Mac Mini 等专用设备上
- 运行在云端虚拟机中
- 运行在 OpenHands Cloud（官方商业托管服务）内

Agent Server 通常与 [Automation Server](https://github.com/OpenHands/automation) 配合使用，用于配置按定时计划或事件触发运行的智能体。

<img width="1456" height="1258" alt="image" src="https://github.com/user-attachments/assets/cb6de6f5-ac30-4d04-a76a-b5c259f0c163" />

### 仓库职责边界

Agent Canvas 是多仓库 OpenHands 体系的一部分，相关改动应提交至对应职责的仓库：

| 仓库                                                                              | 职责范围                                                                                                  |
| --------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------- |
| [`OpenHands/OpenHands`](https://github.com/OpenHands/OpenHands)                   | Agent Canvas 前端、面向用户的控制中心、后端切换与本地服务栈编排。                                         |
| [`OpenHands/software-agent-sdk`](https://github.com/OpenHands/software-agent-sdk) | Python SDK、Agent Server、智能体、工具、会话、工作区、事件以及标准服务端 API。                            |
| [`OpenHands/typescript-client`](https://github.com/OpenHands/typescript-client)   | 兼容浏览器的 Agent Server API TypeScript 客户端。                                                         |
| [`OpenHands/automation`](https://github.com/OpenHands/automation)                 | 自动化定义、定时调度、Webhook、运行历史与任务分发。                                                       |

Agent Server API 由 SDK 实现，并由 Agent Canvas 通过 TypeScript 客户端调用；自动化服务负责决定何时触发任务并将会话分发给 Agent Server/SDK，由后者决定具体执行内容。贡献者职责边界及必读的自定义代码审查指南请参阅 [`AGENTS.md`](./AGENTS.md)。

## 更多文档

- [文档索引](./docs/README.md)
- [架构概览](./docs/architecture.md)
- [开发指南](./docs/DEVELOPMENT.md)，包含[将 Canvas 组件嵌入宿主应用](./docs/DEVELOPMENT.md#css-isolation-and-host-app-customization)（请在组件导入旁加载一次 `@openhands/agent-canvas/styles.css`）
- [自托管指南](./docs/SELF_HOSTING.md)
