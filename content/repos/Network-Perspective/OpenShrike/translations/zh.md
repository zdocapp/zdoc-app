![OpenShrike logo](docs/openshrike-logo.png)

<div align="center">
  <a href="https://network-perspective.github.io/OpenShrike/"><img src="https://img.shields.io/badge/Website-5865F2?style=for-the-badge&logoColor=white" alt="Website"></a>
  <a href="https://marketplace.visualstudio.com/items?itemName=NetworkPerspective.openshrike"><img src="https://img.shields.io/badge/VSCode-Add-5865F2?style=for-the-badge&logoColor=white" alt="VsCode"></a>
  <a href="https://www.npmjs.com/package/@networkperspective/openshrike"><img src="https://img.shields.io/badge/NPM-Install-5865F2?style=for-the-badge&logoColor=white" alt="NPM"></a>
  <a href="https://discord.gg/4MKThAVsy2"><img src="https://img.shields.io/badge/Discord-Join-5865F2?style=for-the-badge&logo=discord&logoColor=white" alt="Discord"></a><br/>
  <a href="https://github.com/Network-Perspective/OpenShrike/releases/latest"><img src="https://img.shields.io/github/v/release/Network-Perspective/OpenShrike?style=for-the-badge&color=20B2AA" alt="Latest release"></a>
  <a href="https://github.com/Network-Perspective/OpenShrike/actions/workflows/release-bundles.yml"><img src="https://img.shields.io/github/actions/workflow/status/Network-Perspective/OpenShrike/release-bundles.yml?style=for-the-badge&label=build" alt="Build status"></a>
  <a href="https://github.com/Network-Perspective/OpenShrike/blob/main/LICENSE"><img src="https://img.shields.io/badge/LICENSE-MIT-20B2AA?style=for-the-badge" alt="MIT License"></a>
  <br/>
  <!-- Keep these links. Translations will automatically update with the README. -->
  <a href="https://www.readme-i18n.com/Network-Perspective/OpenShrike?lang=de">Deutsch</a> | 
  <a href="https://www.readme-i18n.com/Network-Perspective/OpenShrike?lang=es">Español</a> | 
  <a href="https://www.readme-i18n.com/Network-Perspective/OpenShrike?lang=fr">français</a> | 
  <a href="https://www.readme-i18n.com/Network-Perspective/OpenShrike?lang=ja">日本語</a> | 
  <a href="https://www.readme-i18n.com/Network-Perspective/OpenShrike?lang=ko">한국어</a> | 
  <a href="https://www.readme-i18n.com/Network-Perspective/OpenShrike?lang=pt">Português</a> | 
  <a href="https://www.readme-i18n.com/Network-Perspective/OpenShrike?lang=zh">中文</a>
</div>

## 将工程最佳实践转化为自动化、可预期的代码审查

代码生成很快，而代码审查成了新的瓶颈。LLM 只需几分钟就能生成 Pull Request，但彻底审查它们仍然需要数小时。团队要么被审查淹没，要么切换到 YOLO 模式——现有工具无法填补这一空白。Linter 检查语法，单元测试检查行为。OpenShrike 的目标是系统性地验证每次变更是否遵循团队设定的架构决策、安全实践和工程标准。

OpenShrike 是一款安全优先、可自托管的代码审查工具，正是为此而生。你的标准以版本化的 Markdown 检查项和策略的形式保存在仓库的 [best_practices/](best_practices/) 目录中。`shrike init` 会将选定的策略写入仓库本地的 `.openshrike/checks/` Markdown 文件中，使实际执行的检查规则既可以在代码审查中被审阅，也能由维护者编辑或扩展。随后，OpenShrike 使用 [OpenCode](https://github.com/sst/opencode) 执行这些项目本地检查，并生成包含证据、原因说明和修复建议的审查结果——可在本地或 CI 中运行，并对接你选择的任意 LLM 提供商。

> **工作原理：** OpenShrike 是策略层，而非模型运行时。它编排 [OpenCode](https://github.com/sst/opencode) 对代码差异（diff）运行仓库本地检查，然后将结果标准化为结构化报告。模型由你自己提供（参见[安全与隐私](#安全与隐私)）。

### VS Code 扩展 — [从应用市场安装](https://marketplace.visualstudio.com/items?itemName=NetworkPerspective.openshrike)
![scan screenshot](docs/vscode.png)

### 终端应用 — 安装说明见下文
![scan screenshot](docs/scan-screenshot.png)

## 为什么选择 OpenShrike

- **可预期的检查。** 你清楚地知道每个 PR 会验证什么，而不是任由自由形式的 `/review` 提示词随机决定看哪里。
- **以 Markdown 定义规范。** 标准存储在仓库中，可版本控制、可审查——无需专有 DSL，无需外部仪表板。
- **超越 Linter 与测试。** 强制执行架构边界、测试规范、边界校验、密钥卫生、超时与取消机制、可观测性以及 API 安全性。
- **智能体自动修复。** `shrike fix` 会启动智能体在 PR 到达人类审查者之前修复未通过的检查项。
- **BYOK（自带密钥）。** 自带密钥和模型——支持 OpenAI、Anthropic、Bedrock、Azure、Ollama、LMStudio 以及 OpenCode 支持的任何其他平台。
- **自托管。** 支持使用 `native` 和 `docker` 运行时在本地或 CI 中运行。使用本地模型时，数据不会离开你的机器；使用托管提供商时，仅你选择发送的 diff 和检查定义会通过你自己的密钥发送至该提供商。参见[安全与隐私](#安全与隐私)。

## 安装

前置要求：[Node.js 22+](https://nodejs.org/en/download)。

通过 npm 安装 CLI：

```bash
npm install -g @networkperspective/openshrike
```

安装 VS Code 扩展：

```bash
code --install-extension networkperspective.openshrike
```

或安装最新的 GitHub Release 安装包：

```bash
curl -fsSL https://raw.githubusercontent.com/Network-Perspective/OpenShrike/main/install | bash
```

在 Windows PowerShell 中：

```powershell
irm https://raw.githubusercontent.com/Network-Perspective/OpenShrike/main/install.ps1 | iex
```

> 通过管道将安装脚本传给 Shell 会执行远程代码。如果这在你的环境中不可接受，建议优先使用上方的 npm 安装方式，或在检查代码目录后[从源码构建](#从源码构建)。

## 简明工作流

假设 `shrike` 已在你的 `PATH` 中。如果直接从本仓库运行，请改用 `./shrike`。

```bash
shrike init
shrike scan
```

- `shrike init` 是交互式的。它会检测项目、协助配置 AI 提供商访问权限、让你选择默认项，并写入 `.openshrike/project.json`、`.openshrike/opencode.json` 以及初始化 `.openshrike/checks/`。
- `shrike scan` 会自动使用这些已保存的默认配置，并从 `.openshrike/checks/` 读取 Markdown 检查项。默认情况下，它会扫描当前仓库中未提交的变更。如果没有未提交的变更，直接运行 `shrike scan` 会询问是否改为运行全仓库扫描。
- 当你想从其他策略导入检查项，或更改已保存的模型、运行时模式或并发度默认值时，重新运行 `shrike init` 即可。

## 检查内容

OpenShrike 策略是一组针对以下方面的检查集合：

- 架构与依赖边界，
- 覆盖行为且具有确定性的测试，
- 边界校验与密钥卫生，
- 时间预算、重试与取消，
- 可部署性、健康信号与可观测性，
- API 与数据塑形安全。

内置检查库记录在 [best_practices/README.md](best_practices/README.md) 中。其目标不是重复造 Linter 的轮子，而是落实真正让系统保持安全、可维护、可观测且可靠的工程实践。

## 示例策略：baseline shared foundation

策略本质上就是检查项的组合。[baseline shared foundation](best_practices/policies/baseline-shared-foundation.md) 是 `shrike init` 默认初始化的跨语言入门策略——包含 19 项高信噪比、与语言无关的检查，无需一次性引入整个库即可为新仓库提供有意义的覆盖：

**安全性**
- [`sec-006`](best_practices/checks/shared/sec/sec-006-boundary-auth-and-principal-scoping.md) — 受保护的操作在边界处强制执行认证、授权和主体作用域限制。
- [`bp-sec-001`](best_practices/checks/shared/sec/bp-sec-001-boundary-input-validation.md) — 外部输入在信任边界处经过校验。
- [`bp-sec-004`](best_practices/checks/shared/sec/bp-sec-004-sensitive-data-not-emitted-to-logs-or-traces.md) — 敏感数据不会输出到日志或链路追踪中。
- [`sec-008`](best_practices/checks/shared/sec/sec-008-public-responses-do-not-leak-secrets-or-internals.md) — 面向客户端的错误、URL 和公开响应不会泄露密钥或内部细节。

**可靠性**
- [`bp-rel-001`](best_practices/checks/shared/rel/bp-rel-001-outbound-dependencies-have-explicit-time-budgets.md) — 出站依赖具有明确的时间预算。
- [`bp-rel-002`](best_practices/checks/shared/rel/bp-rel-002-retries-are-bounded-deliberate-and-safe.md) — 重试是有界、审慎且对操作安全的。
- [`rel-006`](best_practices/checks/shared/rel/rel-006-retried-or-redelivered-work-is-idempotent-or-deduplicated.md) — 重试或重投递的任务具有幂等性或已去重。
- [`rel-017`](best_practices/checks/shared/rel/rel-017-side-effects-run-after-durable-commit.md) — 副作用和下游任务仅在持久化提交之后运行。
- [`rel-008`](best_practices/checks/shared/rel/rel-008-overload-work-and-resource-consumption-are-bounded.md) — 可能引发过载的工作和资源消耗受到限制。

**架构**
- [`bp-arch-001`](best_practices/checks/shared/arch-core/bp-arch-001-modules-depend-through-explicit-reviewable-seams.md) — 模块之间通过明确、可审查的接缝进行依赖。
- [`bp-arch-002`](best_practices/checks/shared/arch-core/bp-arch-002-dependency-direction-follows-the-architecture-instead-of-bypassing-it.md) — 依赖方向遵循架构规范，而非绕过架构。

**API**
- [`api-004`](best_practices/checks/shared/api/api-004-retried-mutating-operations-idempotent-end-to-end.md) — 重试的变更操作在端到端上保持幂等。
- [`api-009`](best_practices/checks/shared/api/api-009-published-api-contracts-backward-compatible.md) — 已发布的 API 契约在同一版本内保持向后兼容。
- [`bp-api-001`](best_practices/checks/shared/api/bp-api-001-machine-readable-error-contracts.md) — 外部 API 返回机器可读的错误契约。

**数据**
- [`data-011`](best_practices/checks/shared/data/data-011-durable-state-mutations-are-atomic-rollback-safe-and-concurrency-correct.md) — 持久化状态变更具有原子性、回滚安全性和并发正确性。

**运维**
- [`ops-022`](best_practices/checks/shared/ops/ops-022-configuration-is-semantically-validated-before-apply.md) — 配置在应用前经过语义校验。
- [`bp-ops-001`](best_practices/checks/shared/ops/bp-ops-001-meaningful-health-signals.md) — 服务暴露有意义的健康信号。
- [`ops-017`](best_practices/checks/shared/ops/ops-017-per-unit-production-telemetry-is-structured-and-complete.md) — 按单元划分的生产遥测数据是结构化且完整的。
- [`ops-018`](best_practices/checks/shared/ops/ops-018-cross-boundary-work-preserves-correlation-and-dependency-attribution.md) — 跨边界工作保留关联信息与依赖归属。

这只是众多策略中的一种。你可以在 **[最佳实践库](https://openshrike.networkperspective.ai/library/)** 中浏览完整的检查项与策略（包括各语言基线）。

### 审查结果示例

每项已执行的检查都会输出结构化结果。未通过的检查大致如下（仅作示例）：

```text
SEC-INPUT-VALIDATION  v3   status: fail   confidence: HIGH

evidence:     src/api/orders.ts:42 — request body passed to the handler
              without validation before reaching the persistence layer.
rationale:    External input crosses a trust boundary unvalidated, which is a
              direct injection and data-integrity risk.
remediation:  Validate and type the request body at the boundary (e.g. a schema
              parser) before it is used downstream.
```

检查结果会解析为 `pass`、`fail` 或 `unknown`。当某条规则不适用于当前 diff，或证据不足以支持 `fail` 时，会使用 `unknown`——OpenShrike 宁可输出 `unknown`，也不愿产生误报。

## 命令参考

每个命令都提供 `--help` 参数以查看完整选项列表。以下示例涵盖常见用法。

### `shrike init`

在本地 `.openshrike` 目录中交互式初始化 Shrike 默认配置。

```bash
shrike init           # first-time setup
shrike init --force   # re-seed and overwrite existing files
shrike init --help    # full reference
```

### `shrike scan`

对仓库运行检查项或策略包。在运行 `shrike init` 后，直接执行 `shrike scan` 会使用 `.openshrike/project.json` 中保存的默认配置，并执行 `.openshrike/checks/` 中的 Markdown 检查项。

```bash
shrike scan                          # use saved defaults on uncommitted changes
shrike scan --scope branch \
  --target main                      # scan the current branch vs. main
shrike scan --scope pr \
  --target develop...HEAD            # PR-style diff scan
shrike scan --scope full             # scan the whole repository
shrike scan --policy baseline-lang-csharp # run a specific policy
shrike scan --runtime docker         # run in an ephemeral container
shrike scan --help                   # full reference
```

### `shrike fix`

逐个修复未通过的检查项并重新检查。适合在人工审查前清理大量机械性违规问题。

```bash
shrike fix                # fix using saved defaults
shrike fix --last-scan    # reuse .openshrike/last-scan.json instead of rescanning
shrike fix --scope branch \
  --target main           # fix changes on the current branch vs. main
shrike fix --help         # full reference
```

## 输出与退出码

- `--output markdown` 为默认值，输出人类可读的报告与错误信息。
- `--output json` 输出机器可读的报告与错误信封。

无头扫描（`shrike scan --no-ui`）还会将 PR 审查结果保存到 `.openshrike/review.md` 和 `.openshrike/review.json`。Markdown 输出中包含该审查结果；JSON 标准输出仍为原始扫描报告。当原生扫描存在未通过的检查项时，会使用已保存的扫描 Markdown 向所配置的模型发起一次额外请求。Docker 扫描、没有失败项的扫描以及合成失败的扫描则使用本地摘要。`--last-scan` 会重放已保存的输出，而不会调用模型。
- 退出码 `0`：没有未通过的检查项。
- 退出码 `1`：命令或运行时错误。
- 退出码 `2`：存在一个或多个未通过的检查项。

## 安全与隐私

OpenShrike 支持自托管，并将配置和检查项存储在你仓库的 `.openshrike/` 目录中。有两点值得明确说明：

- **你的模型提供商会看到你发送的内容。** OpenShrike 采用 BYOK 模式。当你配置托管提供商（OpenAI、Anthropic、Bedrock、Azure 等）时，待审查的 diff 以及相关检查定义会使用你自己的密钥发送至该提供商的 API，并受该提供商的数据政策约束。若希望完全本地审查、不让任何数据离开机器，请配置 Ollama 或 LMStudio 等本地模型。
- **`docker` 运行时仅隔离执行环境，不隔离网络出口。** 它在临时容器中运行检查项，但本身不会阻止模型调用访问托管提供商。

如需报告安全问题，请参阅 [SECURITY.md](SECURITY.md)。 <!-- TODO: add SECURITY.md with a contact/process -->

## 从源码构建

前置要求：[Node.js 22+](https://nodejs.org/en/download)。

```bash
npm install
npm run build
scripts/install-local.sh --source ./shrike --link
```

如果 `~/.local/bin` 不在你的 `PATH` 中，请将其添加到你的 Shell 配置文件中。`shrike init` 需要交互式终端。

### 开发

```bash
npm run dev -- scan --policy baseline-lang-csharp --path .
npm run build
npm run typecheck
npm test
```

`./shrike` 启动器在可用时会使用 `tsx src/cli.ts`，否则回退到 `dist/cli.js`。

将共享的扫描、修复和配置逻辑放在 `src/lib` 中。CLI 将 `src/commands` 连接到 `src/ui` 中的 Ink 界面；无头工作进程会跳过 UI。`src/vscode` 中的 VS Code 扩展直接使用该库，而非 CLI。运行 `npx vitest run tests/architecture.test.ts` 以检查导入关系和循环依赖。

### 发布安装包

构建本地框架安装包：

```bash
scripts/publish.sh
```

从已发布的框架安装包安装：

```bash
scripts/install-local.sh --source .artifacts/publish/framework
```

## 贡献指南

欢迎提交 Issue 和 Pull Request。如果你要新增或修改检查项，请参阅 [best_practices/README.md](best_practices/README.md) 中的编写规范。

## 许可证

基于 [MIT 许可证](LICENSE) 发布。
