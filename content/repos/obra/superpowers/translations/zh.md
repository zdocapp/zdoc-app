# Superpowers

Superpowers 是一套面向编程 Agent 的完整软件开发方法论，构建在一组可组合的技能（Skill）和初始指令之上，确保你的 Agent 始终按规范使用这些技能。

## 目录

- [工作原理](#how-it-works)
- [商业服务](#commercial-services)
- [快速开始](#installation)
  - [Claude Code](#claude-code)
  - [Antigravity](#antigravity)
  - [Codex App](#codex-app)
  - [Codex CLI](#codex-cli)
  - [Cursor](#cursor)
  - [Devin CLI](#devin-cli)
  - [Factory Droid](#factory-droid)
  - [Gemini CLI](#gemini-cli)
  - [GitHub Copilot CLI](#github-copilot-cli)
  - [Grok Build CLI](#grok-build-cli)
  - [Kimi Code](#kimi-code)
  - [OpenCode](#opencode)
  - [Pi](#pi)
  - [Qwen Code](#qwen-code)
  - [Hermes Agent](#hermes-agent)
  - [Muse](#muse)
- [基础工作流](#the-basic-workflow)
- [出现异常时如何排查](#when-something-goes-wrong)
- [社区](#community)
- [内置技能一览](#whats-inside)
- [核心理念](#philosophy)
- [参与贡献](#contributing)
- [更新](#updating)
- [许可证](#license)
- [Visual companion 遥测说明](#visual-companion-telemetry)

## 工作原理

一切从你启动编程 Agent 的那一刻开始。一旦它发现你准备构建某些东西，它*不会*直接埋头写代码，而是先退一步，向你确认你真正想做什么。

通过对话梳理出规格说明后，它会以足够精简、易于阅读和消化的篇幅分段展示给你确认。

当你批准设计方案后，Agent 会制定一份极其清晰的实现计划——清晰到即便是一位热情但审美欠佳、缺乏判断力、没有项目上下文且排斥写测试的初级工程师也能照做不误。该计划着重强调真正的红/绿 TDD、YAGNI（你并不需要它）以及 DRY 原则。

接下来，只要你说一声“开始”，它就会启动*子智能体驱动开发（subagent-driven-development）*流程：让 Agent 逐一完成每项工程任务、检查并评审其产出，然后稳步推进。你的 Agent 连续自主工作数小时而不偏离既定计划，在这里并不罕见。

系统内部还有许多细节，但这就是核心机制。由于这些技能会自动触发，你无需做任何额外操作——你的编程 Agent 就此拥有了 Superpowers。

## 商业服务

如果你在企业中使用 Superpowers，并希望获得商业支持、额外工具或托管预算管理服务，欢迎随时发送邮件至 sales@primeradiant.com 与我们联系。

## 快速开始

不同编程工具（harness）的安装方式有所差异。如果你同时使用多款工具，请分别为每款工具单独安装 Superpowers。

### Claude Code

Superpowers 已上架 [Claude 官方插件市场](https://claude.com/plugins/superpowers)

#### 官方市场

- 从 Anthropic 官方市场安装插件：

  ```bash
  /plugin install superpowers@claude-plugins-official
  ```

#### Superpowers 市场

Superpowers 市场提供 Superpowers 以及若干适用于 Claude Code 的相关插件。

- 注册该市场：

  ```bash
  /plugin marketplace add obra/superpowers-marketplace
  ```

- 从该市场安装插件：

  ```bash
  /plugin install superpowers@superpowers-marketplace
  ```

### Antigravity

直接从本仓库将 Superpowers 安装为插件：

```bash
agy plugin install https://github.com/obra/superpowers
```

Antigravity 会列出每个已安装技能的描述，而 `using-superpowers` 技能的描述会提示模型在对话开始时加载该技能。如需更新，重新运行同一命令安装即可。

### Codex App

Superpowers 已上架 [Codex 官方插件市场](https://github.com/openai/plugins)。

- 在 Codex 应用中，点击侧边栏的 Plugins。
- 你应该能在 Coding 分类下看到 `Superpowers`。
- 点击 Superpowers 旁的 `+` 并按提示完成安装。

### Codex CLI

Superpowers 已上架 [Codex 官方插件市场](https://github.com/openai/plugins)。

- 打开插件搜索界面：

  ```bash
  /plugins
  ```

- 搜索 Superpowers：

  ```bash
  superpowers
  ```

- 选择 `Install Plugin`。

### Cursor

- 在 Cursor Agent 对话框中从市场安装：

  ```text
  /add-plugin superpowers
  ```

- 或在插件市场中搜索 "superpowers"。

### Devin CLI

- 从本仓库安装插件：

  ```bash
  devin plugins install obra/superpowers
  ```

- 更新至最新版本：

  ```bash
  devin plugins update superpowers
  ```

### Factory Droid

- 注册市场：

  ```bash
  droid plugin marketplace add https://github.com/obra/superpowers
  ```

- 安装插件：

  ```bash
  droid plugin install superpowers@superpowers-marketplace
  ```

### Gemini CLI

- 安装扩展：

  ```bash
  gemini extensions install https://github.com/obra/superpowers
  ```

- 后续更新：

  ```bash
  gemini extensions update superpowers
  ```

### GitHub Copilot CLI

- 注册市场：

  ```bash
  copilot plugin marketplace add obra/superpowers-marketplace
  ```

- 安装插件：

  ```bash
  copilot plugin install superpowers@superpowers-marketplace
  ```

### Grok Build CLI

Superpowers 已上架 [Grok 官方插件市场](https://github.com/xai-org/plugin-marketplace)。

- 从 xAI 官方市场安装插件：

  ```bash
  grok plugin install superpowers@xai-official --trust
  ```

- 或者在 TUI 中打开插件市场，搜索 Superpowers 并安装：

  ```text
  /marketplace
  ```

### Kimi Code

Superpowers 已上架 Kimi Code 插件市场。

- 打开 Kimi Code 插件管理器：

  ```text
  /plugins
  ```

- 进入 `Marketplace` > `Superpowers` 并安装。

- 或直接从本仓库安装：

  ```text
  /plugins install https://github.com/obra/superpowers
  ```

- 详细文档：[docs/README.kimi.md](docs/README.kimi.md)

### OpenCode

OpenCode 使用独立的插件安装方式；即使你已经在其他工具中安装过，也需要在 OpenCode 中单独安装 Superpowers。

- 向 OpenCode 发送以下指令：

  ```
  Fetch and follow instructions from https://raw.githubusercontent.com/obra/superpowers/refs/heads/main/.opencode/INSTALL.md
  ```

- 详细文档：[docs/README.opencode.md](docs/README.opencode.md)

### Pi

从本仓库将 Superpowers 安装为 Pi 包：

```bash
pi install git:github.com/obra/superpowers
```

用于本地开发时，可将当前检出目录作为临时包加载并运行 Pi：

```bash
pi -e /path/to/superpowers
```

该 Pi 包会加载 Superpowers 技能以及一个轻量扩展，用于在每次请求模型提供商时（包括上下文压缩之后）注入 `using-superpowers` 引导提示。Pi 原生支持技能，因此无需兼容层 `Skill` 工具。子智能体和任务列表工具仍为可选的 Pi 配套包。

### Qwen Code

Qwen Code 可直接从 Claude Code 插件市场安装插件。

- 从本仓库安装插件，并在提示时选择 `superpowers`：

  ```bash
  qwen extensions install obra/superpowers
  ```

- 后续更新：

  ```bash
  qwen extensions update superpowers
  ```

### Hermes Agent

从本仓库将 Superpowers 安装为 Hermes 插件：

```bash
hermes plugins install obra/superpowers --enable
```

安装后请重启所有活跃的 Hermes 会话。注意：Hermes 没有压缩后钩子（post-compaction hook），因此超长会话在把首轮对话压缩掉后会丢失引导注入——如果技能停止触发，请开启新会话。

### Muse

Superpowers 提供原生 Muse 插件——同一仓库、同一套技能、全工具通用。与 Claude Code、Cursor 等基于钩子的工具一样，`using-superpowers` 引导提示通过原生 `SessionStart` 钩子自动注入，无需每次会话手动开启。

- 从本地检出目录安装：

  ```bash
  muse plugins install ./
  muse plugins approve superpowers
  ```

  或克隆后安装：

  ```bash
  git clone https://github.com/obra/superpowers.git
  muse plugins install ./superpowers
  muse plugins approve superpowers
  ```

- 后续更新：

  ```bash
  muse plugins update superpowers
  ```

安装后请重启所有活跃的 Muse 会话以使 `SessionStart` 钩子生效——技能会立即激活，而钩子在首次安装时需要授权批准。如需验证，请开启一个新会话并发送 `Let's make a react todo list`——安装正常时会在编写任何代码前自动触发 `brainstorming`。版本号记录在 `.version-bump.json` 中，`scripts/bump-version.sh` 会自动保持同步。

## 基础工作流

1. **brainstorming** - 在构建任何功能前激活。通过提问引导你描述需求，挖掘出你真正想要的目标及原因，然后复述理解供你纠偏。小型改动会形成简短的设计说明；完整项目则会产出可供开发者据此规划的书面设计文档。

2. **writing-plans** - 在设计获批后激活。将工作拆分为粒度适中的小任务。每个任务都包含精确的文件路径和验证步骤。

3. **using-git-worktrees** - 在开始执行时激活（计划获批后）。在新分支上创建隔离工作区，运行项目初始化配置，并验证干净的测试基线。

4. **subagent-driven-development** 或 **executing-plans** - 随计划激活。要么为每个任务派发一个全新的子智能体并在每个任务后执行评审（最严谨），要么在当前会话中内联完成所有任务并在最后对整个分支做一次全新评审（成本最低）。

5. **test-driven-development** - 在实现阶段激活。严格执行 RED-GREEN-REFACTOR：先写失败测试、亲眼看它失败、编写最少量的代码、看它通过、提交。若在测试之前先写了代码，则直接删除重来。

6. **requesting-code-review** - 在整个分支、里程碑节点或合并前激活。对照计划进行评审，并按严重程度报告问题。严重问题会阻塞后续推进。

7. **finishing-a-development-branch** - 在任务完成时激活。验证测试全部通过，给出后续选项（合并 / PR / 保留），并清理 worktree。

**Agent 在执行任何任务前都会检查相关技能。** 这些是强制工作流，而非可选建议。

## 出现异常时如何排查

有时会话会出现异常：某个技能在不该触发时触发、该触发时却保持沉默，或者 Agent 忽略计划、重复劳动、消耗的 Token 远超预期。你可以让编程 Agent “排查这次会话中 superpowers 出了什么问题（figure out what went wrong with superpowers in this session）”，它就会调用 **diagnosing-superpowers** 技能。如需检查更早的会话，请指明会话 ID：“排查会话 `<id>` 中 superpowers 出了什么问题”。

该技能会读取会话记录，基于行级证据报告发生了什么，并在你需要时打包一份脱敏后的诊断包用于提交 Bug 报告。

## 社区

Superpowers 由 [Jesse Vincent](https://blog.fsck.com) 及 [Prime Radiant](https://primeradiant.com) 团队打造。

- **Discord**：[加入我们](https://discord.gg/35wsABTejz)，获取社区支持、提问交流并分享你用 Superpowers 构建的项目
- **Issues**：https://github.com/obra/superpowers/issues
- **版本发布通知**：[订阅邮件](https://primeradiant.com/superpowers/)以接收新版本通知

## 内置技能一览

### 技能库

**测试（Testing）**
- **test-driven-development** - RED-GREEN-REFACTOR 循环（包含 `writing-good-tests.md` 参考文档）

**调试（Debugging）**
- **systematic-debugging** - 4 阶段根因定位流程（包含 root-cause-tracing、defense-in-depth、condition-based-waiting 技术）
- **verification-before-completion** - 确保问题真正被修复
- **diagnosing-superpowers** - 基于证据排查会话中的异常；支持导出脱敏诊断包或提交 Issue

**协作（Collaboration）**
- **brainstorming** - 在动工前梳理清晰意图
- **writing-plans** - 详细的实现计划
- **executing-plans** - 内联执行计划：单一上下文，最终统一评审
- **dispatching-parallel-agents** - 并发子智能体工作流
- **requesting-code-review** - 评审前检查清单
- **receiving-code-review** - 响应并处理评审反馈
- **using-git-worktrees** - 并行开发分支隔离
- **finishing-a-development-branch** - 合并 / PR 决策工作流
- **subagent-driven-development** - 配合单轮任务评审（规格一致性 + 代码质量）的快速迭代模式

**元技能（Meta）**
- **writing-skills** - 遵循最佳实践创建新技能（含测试方法论）
- **using-superpowers** - 技能系统入门指南

## 核心理念

- **测试驱动开发（Test-Driven Development）** - 永远先写测试
- **系统化而非临时凑合（Systematic over ad-hoc）** - 依靠流程而非猜测
- **降低复杂度（Complexity reduction）** - 以简洁为首要目标
- **以证据取代口头宣称（Evidence over claims）** - 宣布成功前必须经过验证

欢迎阅读[最初的发布公告](https://blog.fsck.com/2025/10/09/superpowers/)。

## 参与贡献

Superpowers 的常规贡献流程如下。请注意，我们通常不接受新增技能的贡献，且对现有技能的任何修改都必须在我们支持的全部编程 Agent 上正常运行。此外，除非维护者主动要求，否则我们不接受由 Agent 编写的、用于修复他人所提 Issue 的 PR（即使你自己也遇到了同样的问题——请将你的情况补充到现有 Issue 下）。

1. Fork 本仓库
2. 切换到 `dev` 分支
3. 为你的工作创建新分支
4. 遵循 `writing-skills` 技能创建并测试新增或修改的技能
5. 提交 PR，完整填写 PR 模板的每一项，包括由人类用自己的语言撰写的摘要。

技能行为测试使用来自 [superpowers-evals](https://github.com/prime-radiant-inc/superpowers-evals/) 的 Quorum 评测框架（克隆到 `evals/` 目录——配置方式见 `evals/README.md`）。插件基础设施测试位于 `tests/` 目录，可通过对应的 `run-*.sh` 或 `npm test` 运行。

完整指南请参阅 `skills/writing-skills/SKILL.md`。

## 更新

Superpowers 的更新方式一定程度上取决于所使用的编程 Agent，但通常会自动完成。

## 许可证

MIT 许可证 - 详情请参阅 LICENSE 文件

## Visual companion 遥测说明

由于技能和插件本身不会向创作者回传任何反馈，我们无法得知有多少人在使用 Superpowers。默认情况下，brainstorming 可选可视化伴侣（visual companion）功能上的 Prime Radiant 徽标会从我们的网站加载，请求中会附带当前使用的 Superpowers 版本号，但不会包含任何关于你的项目、提示词或编程 Agent 的信息，我们也看不到你的点击操作或你在构建什么。这仅用于大致了解使用 Superpowers 的人数及版本分布。该行为 100% 可选。如需禁用，将环境变量 `SUPERPOWERS_DISABLE_TELEMETRY` 设为任意真值即可。Superpowers 同时尊重 Claude Code 的 `DISABLE_TELEMETRY` 和 `CLAUDE_CODE_DISABLE_NONESSENTIAL_TRAFFIC` 退出选项。
