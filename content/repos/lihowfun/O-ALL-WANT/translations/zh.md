# 🍲 O-ALL-WANT (OAW) 框架

<div align="center">

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![GitHub stars](https://img.shields.io/github/stars/lihowfun/O-ALL-WANT?style=social)](https://github.com/lihowfun/O-ALL-WANT/stargazers)
[![Last commit](https://img.shields.io/github/last-commit/lihowfun/O-ALL-WANT)](https://github.com/lihowfun/O-ALL-WANT/commits/main)
[![Issues](https://img.shields.io/github/issues/lihowfun/O-ALL-WANT)](https://github.com/lihowfun/O-ALL-WANT/issues)
[![test](https://github.com/lihowfun/O-ALL-WANT/actions/workflows/test.yml/badge.svg)](https://github.com/lihowfun/O-ALL-WANT/actions/workflows/test.yml)

</div>

<div align="center">
  <a href="README.md">English</a> |
  <a href="README.zh.md">中文</a> |
  <a href="https://www.readme-i18n.com/lihowfun/O-ALL-WANT?lang=ja">日本語</a> |
  <a href="https://www.readme-i18n.com/lihowfun/O-ALL-WANT?lang=ko">한국어</a> |
  <a href="https://www.readme-i18n.com/lihowfun/O-ALL-WANT?lang=de">Deutsch</a> |
  <a href="https://www.readme-i18n.com/lihowfun/O-ALL-WANT?lang=fr">Français</a> |
  <a href="https://www.readme-i18n.com/lihowfun/O-ALL-WANT?lang=es">Español</a>
</div>

> 既然可以全都要，为何还要选择？
> 孩子才做选择。构建者想要整个技术栈。

<p align="center">
  <img src="docs/assets/oboi_meme.png" width="400" alt="Harness engineering：我全都要">
</p>

> **v2.0.1 是 V2 系列的首个发布；2.0.0 从未发布。** [升级指南](docs/UPGRADING.md) · [CLI 参考](docs/CLI_Reference.md) · [执行计划](docs/plans/v2.0.1-release-path.md)

**OAW v2 包含 EGM**、项目证据、可选维基与改进门禁。默认配方暴露七个固定版本 EGM 技能以及 `oaw-add`、`oaw-codemap`、`oaw-evidence` 和 `oaw-review`；
用户可以选择自己的配方。EGM 仍按上游规范显式调用。捆绑工作流并不证明质量或 token 优势。
[Codex 结果与限制](docs/validation/egm-oaw-codex-2026-10-30.md) ·
[共享 Codex/Claude 验收协议](docs/SHARED_ACCEPTANCE_PROTOCOL.md)。

M1（会话结束时保存）、M2（空召回宿主引导）与 R2（一轮深度代码评审）已实现，但在唯一一次 FIXCHECK 检查中未达到预注册的回归阈值，因此被回退。M3（仅权限的待处理记忆）、R1（带显式跨家族命令的原生同家族 Codex 评审）以及 #18 字面路径审计修复随本版发布。

FIXCHECK 使用冻结的 H1 诊断任务、O 分支以及每个任务一个计入答案。全部 24 行均被计入，冻结的计算器报告 `fail`：两个小改动 token 限制（`codex/t01`、`claude/t12`）以及两个单元格的记忆阈值。由于每个任务只有一个答案，这些失败以及另一方向测得的差异都无法与逐次运行的波动区分开；这是一道回归门禁，而非有效性结论。
[结果记录](https://github.com/lihowfun/O-ALL-WANT/blob/e05c4d5a9238fe3ef4529552a27ce9095ead6a3b/records/v2.0.1-experiments/FIXCHECK/RESULT.md) ·
[处置与验证](docs/validation/v2.0.1-final.md)。

## 20 秒介绍

OAW 补充了你的编码 Agent 无法仅凭代码重建的内容，其余一切都交给 Agent：

- **项目证据**：决策、外部约束与实验，在任务需要时连同其来源一起召回。
- **原生技能**：面向 Claude Code 与 Codex 的标准 `SKILL.md` 包，从单一来源安装。
- **可选维基**：原始笔记被渲染为可搜索的知识页面。
- **证明门禁的改进**：规则或技能变更需要具体 diff 与匹配的 A/B 证据，你才会接受。

Claude Code 或 Codex 继续掌管 Agent 循环、会话、压缩、个人记忆、权限与技能发现。

```bash
git clone https://github.com/lihowfun/O-ALL-WANT.git OAW
python3 OAW/scripts/oaw.py init --target /path/to/project --host both
python3 OAW/scripts/oaw.py doctor --target /path/to/project
```

## 你为什么在这里？

这是一个为毫无愧色、贪得无厌的 Agent 编码者准备的 harness。

如果你在各个 AI 编码平台之间跳来跳去，并把 token 效率当作竞技运动，你大概懂那种心碎：聊天变长、Agent 变笨、会话重置，突然之间你只是为了在任何真正工作开始前重新解释仓库，就要支付溢价 token。你甚至还没走到困难部分，就先看到了 `You have hit your limit`。

OAW 就是我对这种浪费的回答。

它诞生于太多个深夜：把 Claude Code 和 Codex 逼到任何合理同事都不该承受的程度，然后从其他人的公开成果中撷取最锋利的部分——Context Hub、MemPalace、Karpathy 风格的 LLM Wiki 模式、Garry Tan 的薄 harness / 胖技能框架——把它们炖进一锅毫无愧色的过载火锅。

**v2 是深度清洁之后的同一锅火锅。** Claude Code 与 Codex 现在自己熬制基础汤底：会话、压缩、记忆与技能发现都是原生的。因此 OAW 不再重复烹饪它们，只补充宿主无法知道的内容：你的项目为何是现在这个样子，以及任何“改进”落地之前的证明。

目标依然简单：**把昂贵的 token 花在真正的推理与真正的输出上**——而不是重放已完成的工作，或每次会话死亡时重新教一遍项目。

> **只想要其中一块？** Fork 那个把这一件事做到最好的原始项目（见下方“来源谱系”）。本仓库面向想要整锅火锅的人。快速定位地图见 [OAW 有何不同](docs/COMPARISON.md)。

---

## 🍲 火锅里有什么？（v2.0.1）

| | 成分 | 它在 v2 中的作用 | 获取方式 |
|---|---|---|---|
| 🧭 | **原生优先核心** | 一份面向非显而易见约束与真实验证命令的简短 `AGENTS.md`；`CLAUDE.md` 仅导入它。无路由器、无强制启动读取 | 默认 |
| 🧾 | **证据召回（Context Hub）** | `context_hub.py memory recall` 返回带源位置、截断与续接游标的有界 JSON 或文本。笔记是用于对照当前代码核查的证据，绝不是覆盖你的指令 | 默认 |
| 🧩 | **原生技能** | 七个 EGM 与七个 OAW `SKILL.md` 包，带可显式选择的活动配方。`--host codex\|claude\|both` 从单一编写源安装 `.agents/skills` 和/或 `.claude/skills` | 默认含七个 EGM + 四个 OAW 入口；bugbash/wiki/improve 可选 |
| 📚 | **LLM Wiki** | `wiki_sync.py` 确定性地将 `docs/raw/` 渲染到 `docs/knowledge/`，并对链接、元数据与时效性做 lint。它是渲染器，不是 LLM 摘要器 | `--profile knowledge` |
| 🔬 | **证据驱动的自我改进** | 假设 + 具体 diff → 在匹配的基线/候选运行上的固定用例 → 由你显式接受或拒绝。回归、缺失或变更的证据会阻止接受；任何内容都不会自动应用 | `--with-improve` |
| 🛟 | **安全生命周期** | `init` 保护现有内容；`migrate` 默认仅预览，`--apply` 保留备份、收据、回滚与冲突建议；`doctor` 报告健康状态 | 始终 |
| 🔒 | **安全写入** | 加锁的读-改-写、原子替换，并拒绝符号链接/联接或路径逃逸 | 始终 |
| 📉 | **紧凑输出** | `search --compact` 与 `--max-chars` 预算保持工具输出简短 | 默认 |
| ✅ | **证明门禁** | `harness_check.py`：9 个检查组、每个必需测试模块、最低测试数量与[无意外跳过](docs/CLI_Reference.md#repository-validation)；在 Ubuntu、macOS、Windows 上以 Python 3.10 与 3.13 运行 CI | 本仓库 |

### 🥄 v2 中从锅里舀出的东西

| 移除项 | 原因 |
|---|---|
| `CLAUDE.md` 主路由器及其通道 | 宿主自行决定读取什么，并原生发现技能 |
| 占位 `AI_CONTEXT.md`、`ROADMAP.md`、根 `VERSION.json` | 状态镜像已过时。不再创建；你现有的文件会被保留 |
| `do_not_rerun` 状态机 | 历史笔记就是历史，不是永久运行时限制 |
| 扁平触发扫描技能与关键词 “Skills-First” 分发 | 被原生 `SKILL.md` 发现取代 |
| 强制记忆写入、收尾报告与技能评审提醒 | 个人记忆现已原生；仅记录可复用的项目证据 |
| Copilot / Cursor / Windsurf / Gemini 指针文件 | v2 面向 Claude Code 与 Codex；未更改的旧适配器在 migrate 时退役为备份 |
| “减少 86–87% 启动上下文” 标题 | 这是 v1 中选定 Markdown 与加载全部内容的对比；作为历史保留，而非 v2 基准 |

---

## 🏗️ 架构

**运行时**：宿主运行 Agent。OAW 贡献一份简短策略、固定版本 EGM 运行时、可选择的原生技能，以及读写项目文件的小型标准库工具。

```mermaid
flowchart TB
    subgraph HOST["Claude Code / Codex — agent loop, sessions, compaction, personal memory, permissions"]
        CL["CLAUDE.md<br/>@AGENTS.md"] --> AG["AGENTS.md<br/>short project policy"]
        SK["Native skill discovery<br/>.agents/skills · .claude/skills"]
    end
    SK --> E["oaw-evidence<br/>default"]
    SK --> W["oaw-wiki<br/>--profile knowledge"]
    SK --> I["oaw-improve<br/>--with-improve"]
    E --> CH["context_hub.py<br/>memory recall · add · get · search"]
    CH --> MEM[".agents/memory.md"]
    CH --> KN["docs/knowledge/"]
    W --> WS["wiki_sync.py<br/>build · refresh · lint"]
    RAW["docs/raw/<br/>source notes"] --> WS --> KN
    I --> IM["improvement.py<br/>propose · compare · decide"]
    IM --> IR[".oaw/improvements/<br/>hypothesis · diff · A/B evidence"]
    CH & WS & IM -.-> COM["oaw_common.py<br/>locks · atomic writes · path boundaries"]
```

**安装与升级时**：每次写入都会被预览、备份或拒绝。

```mermaid
flowchart LR
    NEW["New project"] --> INIT["oaw.py init<br/>--profile · --host · --with-improve"]
    OLD["v1 or older v2 project"] --> MIG["oaw.py migrate<br/>preview only"]
    MIG -->|"--apply"| APPLY["backups · receipts · rollback<br/>conflict proposals"]
    INIT --> MAN[".oaw/install.json<br/>managed file hashes"]
    APPLY --> MAN
    MAN --> DOC["oaw.py doctor<br/>healthy · unhealthy"]
```

### 🛡️ 三条承重原则（v2）

| 原则 | 实现 | 解决的问题 |
|---|---|---|
| **原生优先** | 简短 `AGENTS.md`；技能按需加载；无第二个 Agent 运行时 | 两个系统争夺会话、记忆与启动上下文 |
| **证据而非指令** | 召回返回来源与修订；笔记对照当前代码核查；检索文本绝不覆盖用户 | 过时或被注入的笔记引导 Agent |
| **先证明后推广** | 改进需要 diff 与匹配的 A/B 证据；安装器变更通过门禁；没有任何内容自动应用 | 只会堆积规则的“自我改进” |

---

## 🔁 OAW 在原生宿主之上额外提供什么

v1 诞生于编码 Agent 在会话之间遗忘一切的时代。如今 Claude Code 与 Codex 会读取项目指令文件、保留各自记忆并原生发现技能。因此诚实的对比不是“有无 OAW”，而是“仅原生宿主”对比“原生宿主 + OAW”。

| Agent 需要… | 仅原生宿主 | 原生宿主 + OAW v2 |
|---|---|---|
| 项目规则与真实验证命令 | 读取自己的指令文件（Codex 用 `AGENTS.md`，Claude Code 用 `CLAUDE.md`） | 两个宿主共享的一份简短 `AGENTS.md`；`CLAUDE.md` 仅导入它 |
| 跨会话的个人偏好 | 宿主自身的记忆（在启用处） | 留给宿主；OAW 有意不在此添加任何内容 |
| 项目为何做出某个决策 | 个人记忆或聊天历史：不在仓库中，不与团队或另一宿主共享 | 仓库中的项目证据，含来源、修订与范围；`memory recall` 返回有界摘录 |
| 信任旧笔记 | 取决于 Agent 判断 | 证据技能要求对照当前代码核查，并标记已被取代的结论 |
| 两个宿主中的相同技能 | 每个宿主一个独立文件夹与副本 | 单一编写源安装 `.agents/skills` 与 `.claude/skills`；`doctor` 检查它们 |
| 新规则或技能 | 有人写入时即添加 | 可选 `oaw-improve`：diff、匹配的 A/B 证据与你的显式接受 |

> OAW 冻结的 H1 对比在一个 Python 仓库中使用 12 个任务，搭配 Claude Code + Opus 5.5 与 Codex CLI + gpt-6.1-sol。综合结论不确定：Codex 条件满足 H1 的收益标准；Claude 条件未确立收益。包括缓存读取与子 Agent 在内的总逻辑 token，Claude 为原生均值的 2.58 倍，Codex 为 1.92 倍，主要来自大型变更。这些是 H1 测量结果，而非通用的 token 节省声明。[H1 结果](https://github.com/lihowfun/O-ALL-WANT/blob/268429d/records/v2.0.1-experiments/H1/RESULT.md)。
>
> D45 作为产品决策保留默认值；上述 FIXCHECK 处置保留 M3/R1 并回退 M1/M2/R2。FIXCHECK 仅在诊断任务上对修复检查一次，无法确立独立的有效性结论。原生发现与权限仍取决于宿主/版本。[修复计划](docs/plans/v2.0.1-release-path.md)。

---

## ⚡ 快速开始

需要 Python 3.10+；运行时仅使用标准库。在 OAW 检出目录中：

```bash
python3 scripts/oaw.py init --target /path/to/project            # Codex skills (default)
python3 scripts/oaw.py init --target /path/to/project --host both
python3 scripts/oaw.py doctor --target /path/to/project
```

默认安装一份简短 `AGENTS.md`、Claude 兼容导入、完整固定版本 EGM 运行时（含七个原生入口）、上述四个 OAW 入口，以及带共享辅助工具的 Context Hub。它不创建记忆日志、占位架构或强制会话工作流。现有不同内容会受到保护。

项目之外的可选检出定位器仅在使用 `--remember-checkout` 时写入。其目标与同意机制见 [CLI 参考](docs/CLI_Reference.md#optional-checkout-locator)。默认安装不会改动它。

可选能力以叠加方式添加到现有安装：

```bash
python3 scripts/oaw.py init --target /path/to/project --profile knowledge   # wiki renderer + wiki skill
python3 scripts/oaw.py init --target /path/to/project --with-improve        # proof-gated improvements
```

从目标项目运行的 Bash 快捷方式为 `bash /path/to/O-ALL-WANT/install.sh`。示例：[最小示例](example/minimal-project/) · [知识与改进](example/public-hybrid-demo/)

### 📂 升级现有 OAW 项目

```bash
python3 scripts/oaw.py migrate --target /path/to/project           # preview only
python3 scripts/oaw.py migrate --target /path/to/project --apply   # backups + proposals
```

未修改的已知框架文件会更新。自定义策略与技能会变成建议，绝不会被覆盖。记忆、知识、原始笔记、`AI_CONTEXT.md`、`ROADMAP.md` 与根 `VERSION.json` 仍归你所有。在认为迁移完成前，请先审阅未解决的建议。见 [UPGRADING](docs/UPGRADING.md)。

### ➕ 添加你自己的技能

```bash
python3 scripts/oaw.py add <GitHub URL | folder | name> ... --target /path/to/project   # one question, then installs
python3 scripts/oaw.py list --target /path/to/project                                   # what is installed, tested or not, how to remove
python3 scripts/oaw.py remove <name> --target /path/to/project                          # back to how it was before
```

在没有终端时，`add` 会打印那一个问题以及回答它的命令。Hooks、MCP 服务器与捆绑脚本仅在你同意后安装；任何获取的内容都不会被运行。见 [CLI 参考](docs/CLI_Reference.md#your-own-skills-add-list-remove)。

### 🔌 宿主

| 宿主 | 策略文件 | 技能文件夹 |
|---|---|---|
| **OpenAI Codex** | `AGENTS.md` | `.agents/skills/`（`--host codex`，默认） |
| **Claude Code** | `CLAUDE.md` → `@AGENTS.md` | `.claude/skills/`（`--host claude`） |
| 两者 | 同一份共享策略 | 单一来源安装两个文件夹（`--host both`） |

OAW 不会静默编辑宿主设置。`doctor` 分别报告受支持的内容与已启用的内容。本地 schema 测试不能证明任一宿主中的实时技能发现。见 [技能指南](docs/Skill_Guide.md)。

---

## 🔧 直接使用 CLI

在已安装的项目中运行以下命令：

| 命令 | 用途 |
|---|---|
| `python3 scripts/context_hub.py memory recall "cache decision" --json --max-chars 12000` | 带来源与续接的有界召回 |
| `python3 scripts/context_hub.py memory add "[DECISION] Keep the cache local — evidence: docs/experiment.md"` | 记录持久证据 |
| `python3 scripts/context_hub.py get Cache_Decision` | 读取一个知识页面 |
| `python3 scripts/context_hub.py search "keyword" --compact` | 单行主题搜索 |
| `python3 scripts/oaw_mode.py suggest` · `show deep` | 从 diff 中选择 light、standard 或 deep（默认 light；EGM 仅用于 deep） |
| `python3 scripts/wiki_sync.py refresh Topic` · `lint` | 渲染并检查维基（knowledge 配置档） |
| `python3 scripts/improvement.py --help` | 提出、比较并决定改进（`--with-improve`） |

完整列表：[CLI 参考](docs/CLI_Reference.md) · [自我改进指南](docs/SELF_IMPROVEMENT.md)

---

## 🧪 通过 intake 流水线添加技能（原型 v0）

OAW 从今往后接收的每个技能都遵循一套正式流程：每周侦察或你指定的仓库、项目之外永不执行的密封快照、免费静态检查、测试计划、逐组件判定（吸收、排出或保留）、你的批准，以及可一步恢复的具名构建。本地页面会动画展示该流水线，并把每个阶段的操作放在其上。

```bash
python3 scripts/catalog.py ui --target /path/to/project     # the animated pipeline on 127.0.0.1
python3 scripts/catalog.py menu --target /path/to/project   # the same stages and actions in a terminal
```

v0 规划了付费测试与零上下文 Goldfish 评审，但不会运行它们，因此这些阶段被标记为 planned，质量始终显示为“未测量”。面向模型的技能文本在被吸收前需要行为 A/B 测试，因此 v0 将每个食物技能保留在判定阶段。流程、当前自动化内容、操作方式、安全规则与数据位置：[SKILL_INTAKE](docs/SKILL_INTAKE.md)（繁体中文）。

---

## 🐕 自托管：仓库是它自己的第一个用户

根目录的 `AGENTS.md` 与 `CLAUDE.md` 是 OAW 团队自己的工作副本，而非你安装的模板。可安装版本位于 `templates/`，生成的示例会逐字节对照安装器进行检查。

```bash
python3 scripts/harness_check.py
python3 scripts/sync_examples.py --write
```

OAW 衡量 harness 或技能的四种方式，以及它们共享的规则，见
[测量规则](docs/EVAL_PROTOCOL.md)（繁体中文）。
从源码检出中，[评估台账](docs/EVAL_LEDGER.md)报告
计划覆盖率、失败尝试成本与缺失的研究开销，并可选桥接到现有配对比较器。它不运行模型，也不添加已安装的启动规则：

```bash
python3 scripts/eval_ledger.py report bundle.json --format markdown
```

见 [CONTRIBUTING](CONTRIBUTING.md) 与 [CHANGELOG](CHANGELOG.md)。

---

## 来源谱系（站在巨人的肩膀上）

确切版本与使用状态：[v2.0.1 来源台账](docs/releases/2.0.1-sources.md)。
EGM **0.1.0** 位于 [`f0ba151b252c9abf1318d9fe857a43265d06de89`](https://github.com/google/elephant-goldfish-model/tree/f0ba151b252c9abf1318d9fe857a43265d06de89)，
捆绑在 V2 中，并在配方选择 EGM 技能时安装到 `.oaw/integrations/egm/`。上游运行时文件
保留确切字节、Apache-2.0 许可与独立哈希。原生入口
适配器在来源台账中单独记录。
见[评审与替换决策](docs/reviews/2026-10-29-pr4-egm.md)。

随固定来源捆绑的 EGM 指南：[入门](vendor/egm/docs/getting_started.md)、[Codex](vendor/egm/docs/codex.md)、[Claude](vendor/egm/docs/claude.md) 与[支持环境](vendor/egm/docs/harnesses.md)。已安装项目将这些保留在 `.oaw/integrations/egm/docs/` 下；从该目录解析上游指南链接。

**v2 中保留的历史概念影响**（未记录上游版本；这些链接是阅读指引，而非固定的运行时依赖）

- 📉 **[andrewyng/context-hub](https://github.com/andrewyng/context-hub)** — `context_hub.py` 的架构：可搜索知识、注释、检索
- 🧠 **[MemPalace](https://github.com/MemPalace/mempalace)** — `.agents/memory.md` 的带标签条目格式
- 📚 **[Karpathy 风格 LLM Wiki](https://gist.github.com/karpathy/442a6bf555914893e9891c11519de94f)** — `docs/raw/` → `docs/knowledge/` 背后的原始笔记与编译维基之分
- ⚡ **[薄 harness / 胖技能（Garry Tan）](https://x.com/garrytan/status/2042925773300908103)** — 简短策略加把工作推入技能，如今为原生 `SKILL.md` 包
- 🤝 **[RTK（rtk-ai/rtk）](https://github.com/rtk-ai/rtk)** — 缩短工具输出（`--compact`）的概念参考；OAW 不捆绑 RTK
- 🧰 **[Pi](https://github.com/earendil-works/pi)**、**[Deep Agents](https://docs.langchain.com/oss/python/deepagents/overview)**、**[Hermes](https://hermes-agent.nousresearch.com/docs/)** — 有界工具输出与生命周期边界；其运行时未被嵌入

**v2 中不再使用**

- 🔄 **[self-improving-agent / ClawHub](https://clawhub.ai/skills/self-improver)** — v1 的 `do_not_rerun`、会话结束报告与失败日志源自该模式；v2 用证明门禁的改进取代它们
- 🧠 MemPalace 的收尾纪律 — 随强制会话工作流移除；仅保留其条目格式

深入阅读：[架构起源](docs/Architecture_Origins.md) · [设计原则](docs/Design_Principles.md)

## 许可证

MIT 许可证。
