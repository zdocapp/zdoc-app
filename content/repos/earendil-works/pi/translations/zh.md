<p align="center">
  <a href="https://pi.dev">
    <img alt="pi logo" src="https://pi.dev/logo-auto.svg" width="128">
  </a>
</p>
<p align="center">
  <a href="https://discord.com/invite/3cU7Bz4UPx"><img alt="Discord" src="https://img.shields.io/badge/discord-community-5865F2?style=flat-square&logo=discord&logoColor=white" /></a>
  <a href="https://www.npmjs.com/package/@earendil-works/pi-coding-agent"><img alt="npm" src="https://img.shields.io/npm/v/@earendil-works/pi-coding-agent?style=flat-square" /></a>
</p>

> 来自新贡献者的 Issue 和 PR 默认会自动关闭。维护者每天都会审阅自动关闭的 Issue。详见 [CONTRIBUTING.md](CONTRIBUTING.md)。

# Pi

Pi 是一个极简、可扩展的智能体框架（agent harness），你可以按自己的需求自由定制。

让 Pi 适配你的工作流，而不是反过来去迁就工具。你可以通过[扩展（extensions）](packages/coding-agent/docs/extensions.md)、[技能（skills）](packages/coding-agent/docs/skills.md)、[提示词模板（prompt templates）](packages/coding-agent/docs/prompt-templates.md)和[主题（themes）](packages/coding-agent/docs/themes.md)来定制 Pi，并将它们打包为 [Pi 包（Pi packages）](packages/coding-agent/docs/packages.md)，通过 npm 或 git 分享。

Pi 内置强大的默认配置，但刻意精简了子智能体（sub-agents）和规划模式（plan mode）等功能。你可以直接让 Pi 为你构建所需功能，或者安装按你偏好的方式实现的扩展包。

你可以[交互式使用](packages/coding-agent/docs/usage.md) Pi，在[打印或 JSON 模式](packages/coding-agent/docs/cli.md)下实现自动化，通过 [RPC](packages/coding-agent/docs/rpc.md) 进行控制，或使用 [Pi TypeScript SDK](packages/coding-agent/docs/sdk.md) 构建应用。实际集成案例可参考 [OpenClaw](https://github.com/OpenClaw/OpenClaw)。

## 快速开始

安装命令行工具：

```bash
curl -fsSL https://pi.dev/install.sh | sh
```

在 Windows 上：

```shell
powershell -c "irm https://pi.dev/install.ps1 | iex"
```

该安装程序会锁定所有依赖版本，并可通过 `pi update` 更新 Pi。你也可以直接通过 npm 安装（不会锁定传递依赖）：

```bash
npm install -g --ignore-scripts @earendil-works/pi-coding-agent
```

Pi 需要 Node.js 22.19 或更高版本。macOS、Linux 和 Windows 安装程序会在需要时自动安装。正常通过 npm 安装 Pi 时，无需运行依赖的生命周期脚本。

在希望开展工作的目录中启动 Pi：

```bash
cd /path/to/project
pi
```

如需使用内置 AI 提供商，可在 Pi 内部运行 `/login` 绑定订阅或 API 密钥，然后向 Pi 下达任务即可。

完整的配置与使用说明请参阅[官方文档](https://pi.dev/docs/latest)，或[访问 pi.dev](https://pi.dev) 观看演示。

## 使用 Nix 运行

```bash
nix run github:earendil-works/pi/stable
```

`stable` 指向最新稳定版本。可通过 `nix profile add github:earendil-works/pi/stable` 安装，并通过 `nix profile upgrade pi` 更新。使用类似 `github:earendil-works/pi/v1.0.0` 的发布标签可锁定版本，使用 `github:earendil-works/pi` 则对应 `main` 分支上的未发布变更。Nix 会从源码构建 Pi。

支持 Linux 和 macOS 上的 ARM64 与 x86-64 架构。使用 `nix build .` 或 `nix run .` 可从本地检出代码进行构建或运行。

由于 Nix 构建是离线进行的，内置的模型数据来自锁定在 `nix/model-catalog.json` 中的 pi.dev 模型目录修订版本。运行时，Pi 仍会照常从 pi.dev 叠加更新的模型目录数据。当 `main` 分支上的锁定版本与当前检出代码不再匹配时（例如新增了提供商或某提供商新增了模型类型），Nix 工作流会自动更新该锁定文件。如需手动刷新：

```bash
npm run update:model-catalog-pin
```

## 包列表

此 Monorepo 包含 Pi CLI 及其配套支持库。

| 包名 | 说明 |
|------|------|
| **[@earendil-works/chord](packages/chord)** | 跨进程应用对象运行时：提供契约（contracts）、文档、状态存储、链接、支持热重载的插件、HTTP、Worker 以及 Web 与终端客户端 |
| **[@earendil-works/pi-telemetry](packages/telemetry)** | 厂商中立的遥测契约、参考适配器、一致性测试与类型化 Schema |
| **[@earendil-works/pi-ai](packages/ai)** | 统一的多提供商 LLM API（OpenAI、Anthropic、Google 等） |
| **[@earendil-works/pi-durable](packages/durable)** | 持久化对话、任务与文档运行时 |
| **[@earendil-works/pi-agent-core](packages/agent)** | 支持工具调用与状态管理的智能体运行时 |
| **[@earendil-works/pi-coding-agent](packages/coding-agent)** | 交互式编程智能体 CLI |
| **[@earendil-works/pi-tui](packages/tui)** | 支持差异渲染的终端 UI 库 |

如需 Slack/聊天自动化与工作流集成，请参阅 [earendil-works/pi-chat](https://github.com/earendil-works/pi-chat)。

## 权限与容器化

Pi 不包含用于限制文件系统、进程、网络或凭据访问的内置权限系统。默认情况下，它以启动它的用户与进程权限运行。

如果你需要更强的隔离边界，可将 Pi 容器化或置于沙盒中运行。请参阅 [packages/coding-agent/docs/containerization.md](packages/coding-agent/docs/containerization.md) 了解三种隔离模式：

- **Gondolin 扩展**：将 `pi` 与提供商认证保留在宿主机上，同时将内置工具和 `!` 命令路由到本地 Linux 微型虚拟机中执行。
- **纯 Docker**：将整个 `pi` 进程运行在本地容器中，实现简单隔离。
- **OpenShell**：将整个 `pi` 进程运行在受策略控制的沙盒环境中。

## 参与贡献

贡献指南请参阅 [CONTRIBUTING.md](CONTRIBUTING.md)，项目专属规范（同时适用于人类开发者和智能体）请参阅 [AGENTS.md](AGENTS.md)。Pi 的长期规划也可在 [RFCs](https://rfc.earendil.com/keyword/pi) 中查阅。

## 本地开发

```bash
npm install --ignore-scripts  # 安装所有依赖，不运行生命周期脚本
npm run build         # 刷新模型数据，然后构建所有包
npm run build:offline # 使用现有模型数据离线重新构建
npm run check         # 代码检查、格式化与类型检查
./test.sh            # 运行测试（无 API 密钥时跳过依赖 LLM 的测试）
./pi-test.sh         # 从源码运行 pi（可在任意目录执行）
```

### 在 Monorepo 外部使用本地包

将所有公开包构建为一套一致的本地产物集合：

```bash
npm run pack:packages -- --out .artifacts/pi-packages
```

该命令会在构建 `pi-ai` 前刷新模型数据。如果模型数据已经就绪且希望避免网络访问，可传入 `--offline-model-data`。

接着配置外部项目，使其消费某个包并从同一产物集合中解析其所有 Pi 依赖（默认使用 npm）：

```bash
node scripts/use-local-packages.mjs \
  --manifest .artifacts/pi-packages/manifest.json \
  --consumer ../my-project \
  --package @earendil-works/pi-durable \
  --package @earendil-works/pi-agent-core
cd ../my-project
npm install --ignore-scripts
```

对于 pnpm 项目，请将 `--consumer` 指向工作区根目录：

```bash
node scripts/use-local-packages.mjs \
  --manifest .artifacts/pi-packages/manifest.json \
  --consumer ../my-project \
  --package @earendil-works/pi-agent-core \
  --package-manager pnpm
cd ../my-project
pnpm install --ignore-scripts
```

每个直接依赖可重复传入 `--package`。该命令会用基于内容寻址的本地 `file:` 引用更新消费方的 `package.json`，并为 npm 在 `package.json` 中写入传递依赖覆盖项（overrides），或为 pnpm 写入 `pnpm-workspace.yaml`。在安装或更新消费方项目期间请保持产物目录可用；修改 Pi 源码后请重新运行上述两条命令。

## 从发布源码构建独立二进制文件

GitHub Release 包含带版本号的源码压缩包，并附有对应的 `SHA256SUMS` 校验文件。解压后可运行与官方独立二进制文件相同的构建脚本：

```bash
VERSION="<release-version>"
tar -xzf "pi-${VERSION}-source.tar.gz"
cd "pi-${VERSION}"
./scripts/build-binaries.sh --offline-model-data --platform linux-x64 --out "$PWD/out"
```

压缩包内已包含发布时的模型数据与原生预构建产物。`--offline-model-data` 会直接使用这些模型数据，而不会刷新提供商目录。脚本会安装依赖并构建带运行时资源的可执行文件；若依赖已提前准备就绪，可传入 `--skip-install`。

## 供应链加固

我们将 npm 依赖变更视为需经评审的代码变更来对待。

- 直接外部依赖均锁定为精确版本；内部工作区包保持版本范围声明。
- `.npmrc` 设置了 `save-exact=true` 与 `min-release-age=2`，避免在 npm 依赖解析时拉取当天刚发布的依赖版本。
- `package-lock.json` 是依赖关系的唯一事实来源。除非设置 `PI_ALLOW_LOCKFILE_CHANGE=1`，否则 pre-commit 钩子会阻止意外提交锁文件。
- `npm run check` 会校验精确锁定的直接依赖、原生 TypeScript 导入兼容性以及生成的 coding-agent 安装锁。
- pi.dev 安装程序从基于根锁文件生成的 `packages/coding-agent/install-lock/` 进行安装，以锁定传递依赖；npm 包本身不锁定传递依赖。
- 本地发布冒烟测试与 npm 发布使用同一套 tarball 打包器；npm 发布的是经过验证的 tarball，而非重新打包工作区目录。
- 本地发布安装、文档推荐的 npm 安装以及 `pi update --self` 在支持的情况下均使用 `--ignore-scripts`。
- CI 使用 `npm ci --ignore-scripts` 安装依赖，且定时 GitHub 工作流会运行 `npm audit --omit=dev` 与 `npm audit signatures --omit=dev`。
- 安装锁生成流程维护了依赖生命周期脚本的显式白名单；任何新增的生命周期脚本依赖在未经评审前都会导致检查失败。

## 分享你的开源编程智能体会话

如果你使用 Pi 或其他编程智能体参与开源工作，欢迎分享你的会话记录。

公开的开源会话数据包含真实任务、工具调用、失败案例与修复过程，有助于在真实场景下改进编程智能体，而不仅仅依赖玩具级基准测试。

完整说明请参阅[这条 X 帖子](https://x.com/badlogicgames/status/2037811643774652911)。

发布会话可使用 [`badlogic/pi-share-hf`](https://github.com/badlogic/pi-share-hf)，配置步骤请阅读其 README.md。你只需要一个 Hugging Face 账号、Hugging Face CLI 以及 `pi-share-hf`。

你也可以观看[这段视频](https://x.com/badlogicgames/status/2041151967695634619)，了解我如何发布自己的 `pi-mono` 会话。

我会定期在此发布我自己的 `pi-mono` 工作会话：

- [Hugging Face 上的 badlogicgames/pi-mono](https://huggingface.co/datasets/badlogicgames/pi-mono)

## 许可证

MIT

### Fork 项目与 Google AI Ultra 方案登录

pi 的 Google AI Ultra 方案登录使用了 Google 仅批准给 pi 使用的 Google OAuth 客户端（位于 [`packages/coding-agent/src/core/client-identity.ts`](packages/coding-agent/src/core/client-identity.ts) 中的 `PI_GOOGLE_AI_ULTRA_CLIENT`）。Fork 项目以及基于 pi 的包构建的其他应用必须自行注册 Google OAuth 客户端并替换 pi 的客户端。`@earendil-works/pi-ai` 不附带任何客户端；详见 [`packages/ai/README.md`](packages/ai/README.md#oauth-providers) 中的“OAuth Providers”一节。

<p align="center">
  <a href="https://pi.dev">pi.dev</a> 域名由以下机构慷慨捐赠
  <br /><br />
  <a href="https://exe.dev"><img src="packages/coding-agent/docs/images/exy.png" alt="Exy mascot" width="48" /><br />exe.dev</a>
</p>
