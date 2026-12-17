# security-audit

一款将你的编程 Agent 转化为安全审计员的技能。它可以审计整个代码库、在 CI 中基于审计基线审查每次变更，并可通过六阶段隔离 Agent 工作流在沙箱中深入复现漏洞。

这项技能孕育了 Cloudflare 的漏洞发现框架（详见 [Build your own vulnerability harness](https://blog.cloudflare.com/build-your-own-vulnerability-harness)）。该框架后来演进为多阶段、全舰队规模的系统，而本技能正是它最初的单仓库起点。

本文第一部分面向使用该技能的开发者；第二部分面向负责安装和运行该技能的 Agent，以及想深入了解细节的读者。

## 面向开发者

向你的编程 Agent 提问，并告知它需要检查的仓库路径。请在目标仓库外部启动 Agent：在仓库内部启动的 Agent 会加载该仓库自身的 Agent 指令与配置。

```
security audit this codebase
security review of this branch against main
write a threat model file for this repository
```

**请在容器中运行。** 该技能会使用能以你的身份执行命令的 Agent 读取你可能并不信任的代码。它可以在本机的常规框架会话中运行，但我们建议你在一次性容器或虚拟机中运行 Agent，例如 Docker 或 Podman（Windows 上为 WSL2 中的 Docker）。将其迁移到 [Cloudflare Containers](https://developers.cloudflare.com/containers/) 也非常简单。请以只读方式挂载目标仓库，仅为 Agent 提供一个可写输出目录，仅允许访问你的模型提供商的网络（该套件默认不会自动配置网络限制，请参阅 [Running in a container](containers/README.md#network) 中的 `Network` 部分），并且不要挂载你的主目录。详见 [Running in a container](containers/README.md)。

Agent 会选择合适的工作流、读取仓库，并向你说明计划执行的步骤、所需 Agent 数量、预计耗时和成本。在启动子 Agent、向漏洞通告数据库发送公共包名以及拉取依赖源码之前，它都会先征求你的同意。你的代码只会发送给你所用框架（harness）配置的模型提供商。

你将获得一份安全缺陷报告，每条发现均包含代码中的攻击路径、影响评估、修复建议以及第二轮独立复核的裁定结论。仅靠仓库外部代码才能回答的问题，也会单独列出供仓库维护者确认。

预期效果与注意事项：

- 在 `medium` 推理强度下，对中型仓库执行完整审计约需 1-2.5 小时、花费 $17-51；小型仓库约需 20-40 分钟。
- 审计发现是基于代码阅读得出的高可信线索，而非实证：默认审计不执行代码。采取行动前请先人工确认。
- 两次运行往往能发现不同缺陷。对于关键代码，可让 Agent 运行两次，它会自动将两次结果合并为一份报告。

环境要求：支持子 Agent 的编程 Agent（OpenCode、Claude Code、Codex、GitHub Copilot 或 Pi / oh-my-pi，见下方“安装”表格）、Node.js 18 或更高版本，以及 git。

如需安装，直接将本 README 交给你的 Agent，并让它安装该技能（参照 `面向 Agent` 中的 `安装` 部分）。

问题与反馈：security-ai-research@cloudflare.com

如需参与贡献，请阅读 [CONTRIBUTING.md](CONTRIBUTING.md)。如需报告本技能自身的安全漏洞，请阅读 [SECURITY.md](SECURITY.md)。

## 面向 Agent

### 安装

克隆本仓库：

```bash
git clone https://github.com/cloudflare/security-audit-skill.git ~/src/security-audit-skill
```

将技能目录复制到所用框架的 skills 目录中。请解析符号链接后完整复制，而不是直接软链接到克隆目录：审计过程中若技能文件发生变动会混用两个版本（`plan-units.cjs` 遇到软链接或未提交修改时会发出警告）。

| 框架 | Skills 目录 |
|------|------------|
| OpenCode | `~/.config/opencode/skills/` |
| Claude Code | `~/.claude/skills/` |
| Codex | `~/.codex/skills/` |
| Antigravity (`agy`) | `~/.gemini/config/skills/` |
| GitHub Copilot | `~/.copilot/skills/`（或按仓库使用 `.github/skills/`） |
| Pi / oh-my-pi (`omp`) | `~/.omp/agent/skills/` |

```bash
SKILLS=~/.config/opencode/skills   # the directory of your harness, from the table
mkdir -p "$SKILLS"
rm -rf "${SKILLS:?}/security-audit" && cp -rL ~/src/security-audit-skill/skills/security-audit "$SKILLS/security-audit"
ls "$SKILLS/security-audit/SKILL.md"   # check: the harness reads this file
```

在容器中同样按上述方式将技能文件复制到镜像中：`containers/Dockerfile` 已完成该复制步骤。

如果你使用的框架版本采用其他目录，请查阅对应文档；随后开启新会话并询问 Agent 当前有哪些技能，列表中必须出现 `security-audit`。更新时只需拉取最新代码并重新复制。所有脚本仅依赖 Node 18 或更高版本与 git，无其他外部依赖。

我们在一个小型仓库（5 个单元）上，使用 `gpt-6.1-sol` 与 `claude-opus-5-5`（推理强度 `medium`）完整测试了从单元审查到最终报告的每一步（审查 Agent 由 `delegate/run-agents.cjs` 启动）：

| 框架 | 版本 | gpt-6.1-sol | claude-opus-5-5 | 配置说明 |
|------|------|-------------|-----------------|---------|
| OpenCode | 1.18.34 | 已完成，40 分钟 | 已完成，36 分钟 | 无 |
| Claude Code | 2.1.318 | 已完成，19 分钟 | 已完成，18 分钟 | 无 |
| Codex | 0.166.0 | 已完成，26 分钟 | 尚未测试 | 驱动端需加 `--sandbox danger-full-access`，且仅限在容器或虚拟机内使用；详见 `DELEGATION.md`。在本容器套件中，Codex 审查员无法启动自身的沙箱（Docker 阻止了 user namespace），因此 Codex 框架目前无法在此容器环境中运行，请在容器内改用 OpenCode 或 Claude Code。 |
| Antigravity (`agy`) | - | 维护者尚未测试 | 维护者尚未测试 | 使用 `run-agents.cjs --harness agy`；请先运行其自检并查看返回结果（详见 `DELEGATION.md`） |
| GitHub Copilot | - | 维护者尚未测试 | 维护者尚未测试 | 使用 `run-agents.cjs --harness copilot`；请先运行其自检并查看返回结果（详见 `DELEGATION.md`） |
| Pi / oh-my-pi (`omp`) | 18.16.0 | 已完成，37 分钟 | 尚未测试 | 该次测试通过 `run-agents.cjs --harness opencode` 启动审查 Agent；实际请改用 `DELEGATION.md` 中的原生 OMP 审查方式 |

所有已完成的测试均发现了相同的核心缺陷。运行时间与具体发现会在不同次运行间有所波动。

参数建议：任选能力充足的模型即可。`high` 推理强度分析最深入，`medium` 可显著降低成本与耗时。驱动 Agent 与所有子 Agent 请保持相同的模型和推理强度。大规模审计前，请参阅 `DELEGATION.md`（`Notes for each harness`）核对各框架的注意事项。

### 工作内容

Agent 会根据请求自动选择运行模式（见 `SKILL.md` 中的 `Choose a workflow`）。安全咨询或定向审查会使用引导模式：Agent 仅阅读技能中相关的部分，不写入审计文件。请求生成威胁模型文件时会产出一份草稿（`THREAT-MODEL.md`）。其余三种属于完整工作流，其中前两种是一体化设计：共享审查规则、缺陷契约与仓库威胁模型，且互为输入输出。

| 工作流 | 适用场景 | Agent 构成 | 输出产物 |
|--------|---------|-----------|---------|
| 全量审计：单元审查（`UNIT-REVIEW.md`） | 对整个代码库或其中一部分执行默认审计。采用流水线方式：逐单元审查、对每条发现进行二次复核、跨单元审查，以及 `advise.cjs` 为该仓库推荐的专项检查（依赖检查、生命周期、入口点、提交历史、变体检索、攻击链） | 每个文件单元分配一个只读审查 Agent 并行运行，后续各阶段再分配少量 Agent | `FINAL-REPORT.md`、`final.json`、`findings.json`、SARIF 与 `baseline.json` |
| Diff 审查（`DIFF-REVIEW.md`） | 在 CI 或会话中审查单次变更 | 1 个只读审查 Agent，单轮完成 | 合并请求评论、SARIF 或 Code Quality 报告，以及流水线状态 |
| 六阶段审计（`SKILL.md`） | 对指定范围进行深度审计：沙箱复现、覆盖率台账、独立核验 | 1 个父 Agent 调度彼此隔离的挖掘员、质疑者与验证员 | `REPORT.md`、`FINDINGS-DETAIL.md`、`NEEDS-VALIDATION.md`、`findings.json`、`coverage-ledger.json` |

前两种工作流的协作方式：

1. 单元审查读取现有代码并生成基线：记录每个已审查文件的内容标识及发现的缺陷。
2. Diff 审查读取每次变更。借助基线，它不会重复报告审计已在变更文件中记录过的已知缺陷，也绝不会因旧缺陷阻断合并。
3. 下一次单元审查仅读取文件发生变更的单元，仍然存在的缺陷会保留其原有标识。

### 各工作流的发现能力与开销

| 工作流 | 发现内容 | 实测开销 |
|--------|---------|---------|
| Diff 审查 | 单次变更引入的缺陷 | 1 个 Agent |
| 单元审查 | 少数文件内部存在的缺陷 | 每单元 1 个 Agent（每单元约 12 个文件） |
| + 第二轮单元审查 | 首轮遗漏的缺陷（由 `advise.cjs --second-pass` 排序选出的三分之一单元，或全部单元） | 每单元再运行 1 个 Agent |
| + 二次复核 | 排查各阶段发现中的误报、严重度偏差以及原子弱点（primitives） | 每 10 条发现 1 个 Agent |
| + 跨单元审查 | 解答各单元留下的疑问；发现需要结合其他仓库或依赖才能判定的缺陷（第 2 轮） | 7-9 个 Agent |
| + 生命周期审查 | 已结束、已过期或重新绑定但仍被接受的状态；绕过检查的其他路径 | 约 20 个 Agent |
| + 依赖检查 | 锁定依赖版本中被当前代码触发的已知漏洞（先查 OSV 通告，再做可达性判定） | 1 次网络查询 + 少量 Agent |
| + 入口点审查 | 任意单元中缺少同类路由共有安全校验的入口 | 约 1 + 10-25 个 Agent |
| + 变体检索 | 针对每条已确认的中危及以上缺陷，检索具有相同根因的其他位置 | 每条发现 1 个 Agent，最多 10 个 |
| + 历史视角与文档不变量 | 历史安全修复的同类根因在其他位置的残留；违反文档声明安全属性的代码路径 | 最多 3 个 Agent；无 git 历史则跳过 |
| 六阶段审计 | 按攻击类别进行广泛覆盖，并在代码可运行时执行沙箱复现 | 120-150 个 Agent，6-9 小时 |

`advise.cjs --repo <dir>` 会读取目标仓库，并输出建议执行的步骤、开销估算以及需向用户确认的问题。判定规则见 `SKILL.md`（`Choose a workflow`）。

### 如何选择配置方案

| 时机 | 执行内容 | 读取范围 | 开销 |
|------|---------|---------|------|
| 每次 MR 或 PR | 结合上次审计基线执行 Diff 审查 | 仅本次变更 | 1 个 Agent |
| 每次推送到默认分支，或每晚定时 | 增量审计：带 `--baseline` 和 `--stale-only` 运行单元审查 | 自基线以来文件发生变动的单元；其余单元的发现直接沿用 | 在我们的实测中，约占全量审计单元数的 13%、Token 消耗的 16-20% |
| 发布前、大型功能合入后，或每周一次 | 全量审计 | 所有单元与所有专项检查 | 见下方实测数据 |
| 高价值核心代码 | 带第二轮单元审查的全量审计，或用 `--also` 合并两次全量审计 | 所有单元各审查两遍 | 最高为单次全量审计的 2 倍 |
| 仅仓库的某一部分 | 带 `--scope` 的全量审计 | 指定范围内的单元；后续所有阶段均限定在该范围内 | 与范围大小成正比 |

建议从一次全量审计起步：它会生成供 Diff 审查与增量审计复用的基线。`diff-review/examples/` 与 `unit-review/examples/` 中的示例展示了如何在 CI 中配置前三行场景：Diff 审查、每次推送触发的增量单元审查，以及定时全量单元审查。单元审查示例默认未包含二次复核与后续专项检查，可按 `UNIT-REVIEW.md` 自行补充。请妥善保管审计报告与基线，勿公开泄露：其中记录了尚未修复的缺陷。`--scope` 不等同于增量审计：涉及范围内外文件交互的缺陷可能需要全仓库跨单元审查；若要检查自上次审计以来的改动，请使用增量审计。

实测全量审计开销（执行 `advise.cjs` 列出的全部步骤，单一模型、`medium` 推理强度、同时并发 3-6 个 Agent）：47 个单元的服务约 $17、耗时 1-1.7 小时；65 个单元的服务约 $20、耗时 2 小时；包含大量会话与 Token 逻辑的 56 个单元服务约 $31、耗时 2.6 小时；183 个单元的框架共动用 225 个 Agent，约 $51、耗时 2.5 小时。单次运行大约能发现多次运行总计缺陷的一半：对于高价值目标，建议运行两次或开启第二轮单元审查。

### 使用方法

在待审计代码库外部启动你的编程 Agent，告知其仓库路径，然后让它执行安全审计：

```
security audit this codebase
```

```
find security vulnerabilities in ./src
```

```
do a security review, output to ~/audits/my-project
```

审查单次变更：

```
security review of this branch against main
```

生成初版威胁模型文件，供维护者后续修订：

```
write a threat model file for this repository
```

用自然语言指定全量审计选项：

```
security audit of ./services/auth only                 # --scope: a part of the repository
security audit this codebase, with a second unit pass  # more coverage for high-stakes code
security audit this codebase at medium effort          # lower cost and time; high is the default
security audit this codebase, the agents may read ../auth-service   # a repository that this code trusts
security audit of the changes since the last audit, baseline ~/audits/my-project/report/baseline.json   # incremental audit
```

在启动子 Agent 之前，主 Agent 会运行 `advise.cjs`，向你展示计划步骤、Agent 数量、预计时间及待确认问题。它会在启动子 Agent 之前、在依赖检查向 OSV 发送公共包名与版本号之前，以及在拉取依赖源码之前征求你的同意。你的代码只会发送给你所用框架的模型提供商，不会传往他处。

**对于重要代码，建议多运行一次。** 单个单元审查员无法穷尽所有问题，两次运行往往会发现不同缺陷：在我们的测试中，单次运行大约能找出重复运行总计发现的一半。第二轮单元审查可在单次审计内完成这一目标：首轮单元审查结束后，新的审查员会重审首轮遗留疑点最多的三分之一单元（或全部单元），合并后再进入后续阶段；按排序重审三分之一单元的成本约为完整一轮的三分之一。如需完整重复全部步骤，让 Agent 再跑一次审计即可：它会将第二次全量审计输出到另一个目录（成本与单次全量审计相当），再用 `final-report.cjs --out <first dir> --also <second dir>` 合并为一份报告。合并报告对每个缺陷只保留一条记录，标明发现该缺陷的轮次，并统计多轮共同发现与单轮独有发现的数量。

当请求命中触发词（安全审计、查找漏洞、代码渗透测试等）时，该技能会自动激活。直接要求审计整个代码库或渗透测试时，会进入全量审计模式：默认采用单元审查；若你明确要求六阶段审计、沙箱复现、覆盖率台账或其专属报告文件，则采用六阶段审计。要求审查 diff、分支或合并请求时，进入 Diff 审查模式。要求编写威胁模型文件时，按 `THREAT-MODEL.md` 流程生成初稿。安全问答与定向漏洞排查默认使用引导模式，除非你明确要求生成报告产物。六阶段审计若未指定输出目录，默认写入 `~/security-audit-skill/<repo-name>/run-<N>`。只有当你显式指定了一个被版本控制忽略的目录时，工作流才会在目标仓库内写入文件。

### 阅读审计报告

全量审计完成后，会在输出目录生成 `FINAL-REPORT.md`（及 `final.json`）。报告头部会写明哪些步骤已执行、哪些未执行以及所有覆盖缺口。正文包含四个部分：

1. **Findings（安全发现）**：按二次复核后的严重度排序。每条包含攻击者假设、代码调用路径、缺失的安全控制、安全影响、修复建议以及二次复核裁定：`confirmed` 或 `unclear`（会明确标注）。标为 **conditional** 的发现仅在仓库外部某项事实成立时触发（`Holds if: ...`），其严重度按该外部事实对攻击者有利的情形评估。
2. **Primitives（原子弱点）**：真实存在但需与其他缺陷组合才能造成危害的薄弱点，攻击链分析阶段会专门寻找此类组合。
3. **Facts for the owners（待维护者确认的事实）**：仅靠仓库外部代码或配置才能回答的问题，每条均指明具体事实与涉及位置。回答这些问题，或向 Agent 提供包含答案的关联仓库后，重新运行跨单元审查即可。
4. **Refuted and not security（已证伪及非安全问题）**：附带判定理由，方便你复核审查员的判断。

每条发现均是模型阅读源码后提出的判断，并经由第二个模型复核，全程未执行代码。请将发现视为高价值线索并在采取行动前加以验证。根据我们的实测，绝大多数高危发现属实，而中危与低危发现中约有一半属于误报或夸大。

### 运行要求与依赖

- 建议所有模式均使用一次性容器或虚拟机运行 Agent 会话（参见 `containers/`）。六阶段审计还额外需要用于运行目标代码的沙箱（见下文）。容器可降低风险，但并非硬隔离边界；虚拟机的隔离强度更高。
- 支持工具调用与并行子 Agent 的编程 Agent 及模型（Diff 审查模式仅需工具调用与单个 Agent；单元审查需要为每个单元分配一个只读 Agent）
- Node.js，用于运行零依赖校验器、任务包构建器与门禁脚本
- 在 CI 中使用 Diff 审查模式：需要可回溯至合并基线（merge base）的 git 历史，以及支持只读工具的无头（headless）Agent 命令
- 六阶段审计：需要由操作系统强制隔离的沙箱，用于运行受目标代码控制的构建、测试、进程、浏览器、模拟器、模糊测试器与测试夹具。沙箱必须禁用外部网络、使用经净化的白名单环境变量、施加资源限制，并仅允许写入指定的临时目录。若缺少这些约束，工作流会将线索保留为 `needs_validation`，而不执行目标代码。

### 设计原则

- **仅确认有确凿证据的边界失效。** 对于有源码依据但因条件未决而受阻的线索，保持为 `needs_validation` 并记录确切的待确认事实。
- **对抗式验证。** 复核某条发现的 Agent 绝不能是最初发现它的 Agent。
- **严重度取决于实际影响。** 依据发生可能性 × 影响程度评定，而非机械对照检查清单。
- **纵深防御缺口不等于漏洞。** 若 A 层控制已阻止攻击，B 层控制的缺失仅记为加固建议。
- **多轮运行可提升覆盖率。** 在我们的实测中，单次运行发现的漏洞大约占多次运行累计总数的一半。

### 单元审查模式

1. `unit-review/plan-units.cjs` 将文件划分为多个单元，并为每个单元生成一份审查任务包。每个任务包包含常规攻击类别，以及最多 6 KB 与该单元代码匹配的配套类别文件和扩展（More）说明块。
2. 每个单元由一个仅具备只读工具的 Agent 完整通读并返回单个 JSON 对象。各单元相互独立、并行执行。
3. `unit-review/merge-units.cjs` 校验各审查员输出，并生成报告、发现列表与基线。
4. `unit-review/cross-unit.cjs` 将合并结果交给少量可读取全仓库的 Agent：它们负责消解未决线索与开放条件、核验仓库文档中声明的安全属性、归并同类根因，并报告需要跨越两个单元才能看清的缺陷。启用 `--history` 时，还会将 git 历史中的过往安全修复交给最多 3 个 Agent，排查相同根因是否残留在其他位置。

每位审查员执行两遍扫描：第一遍从外部输入正向追踪到其触达的操作；第二遍从代码必须具备的安全控制反向检查缺失或某条路径漏检的控制。整个过程不执行代码。具体步骤、增量审计、可选二次复核与限制见 `UNIT-REVIEW.md`。`unit-review/examples/` 提供了在默认分支上运行审计并维护基线（供下次审计与 Diff 审查复用）的流水线配置。

### Diff 审查模式

针对单次变更（MR、PR、分支或未提交改动），本技能提供专为 CI 设计的轻量工作流：

1. `diff-review/build-packet.cjs` 将审查规则、根据变更文件筛选出的攻击类别及配套章节、仓库威胁模型、代码 diff，以及（启用 `--baseline` 时）上次单元审查在变更文件中的已有发现组装为单条提示词。
2. 一个仅具备只读工具的 Agent 执行单轮有界审查并返回单个 JSON 对象。
3. `diff-review/gate.cjs` 校验该输出，生成合并请求评论以及 SARIF 或 Code Quality 报告，并设置流水线状态。

审查过程受仓库维护者维护的威胁模型文件指导。该文件明确谁是潜在攻击者、哪些安全属性必须成立、维护者关注哪些缺陷、哪些问题不予处理，以及有效发现需给出哪些证明。它是强引导而非硬性过滤：当代码实际情况与文件矛盾，或缺陷足够严重时，审查员会突破限制并说明理由。`THREAT-MODEL.md` 给出了文件格式及撰写初版的步骤。该文件由维护者编写且为可选项：若缺失，审查仍会运行并在结果中声明所假设的攻击者模型。所有工作流共享同一份威胁模型文件。

详细步骤、门禁策略与流水线安全规则见 `DIFF-REVIEW.md`；GitLab CI 与 GitHub Actions 配置示例见 `diff-review/examples/`。

### 六阶段审计

六阶段审计依次执行以下阶段：

1. **侦察（Reconnaissance）** -- 在 `architecture.md` 与 `coverage-ledger.json` 中测绘系统架构、信任边界、输入面、既有证据与确定性覆盖范围。
2. **覆盖率驱动挖掘（Coverage-led hunting）** -- 按台账单元分派相互隔离的挖掘 Agent、记录检查过程，并借助覆盖率质疑者排查遗漏。
3. **候选验证（Candidate validation）** -- 将每条去重后的候选发现交给全新的验证 Agent，尝试证伪。
4. **结构化输出（Structured output）** -- 将 `confirmed`、`needs_validation` 和 `rejected` 记录写入 `findings.json`，并对照 `report-schema.json` 校验。
5. **独立记录核验（Independent record verification）** -- 由全新 Agent 核验最终的源码依据；若发生实质性替换，再由另一位独立验证员复核。
6. **目标中立报告（Target-neutral reporting）** -- 基于已核验记录与覆盖率台账生成 `REPORT.md`、`FINDINGS-DETAIL.md` 和 `NEEDS-VALIDATION.md`。

父 Agent 会在创建台账后以及每次更新台账后运行 `validate-coverage-ledger.cjs`，并在第 4 阶段及第 5 阶段每次替换后运行 `validate-findings.cjs`。

三种裁定界限分明：`confirmed` 具备完整源码追踪链路与有界实测结果；`needs_validation` 给出确切的待确认事实且不评定严重度；`rejected` 记录已被证伪的候选发现。

建议在完成全量审计后，针对存在高危发现或未决项的特定范围启用六阶段审计，尤其适用于需要在沙箱中复现漏洞、建立覆盖率台账或对每条记录做独立核验的场景。在我们的测试目标上，其成本为全量审计的数倍且发现的已知缺陷更少；若无法执行代码，其大多数结果会停留在 `needs_validation`。

对同一仓库的多次运行支持增量叠加：技能会利用既有台账与发现定位覆盖缺口、重新验证发生变更的源码，并沿用仍与当前源码一致的证据，而不会将过期或未解决的工作误算为已覆盖。

### 文件清单

| 文件 | 用途 |
|------|------|
| `SKILL.md` | 运行模式、核心原则、平台术语、六阶段配置与流程，以及审计反模式 |
| `RECONNAISSANCE.md` | 六阶段审计：第 1 阶段侦察提示词与综合指南 |
| `HUNTING.md` | 六阶段审计：第 2 阶段编排、挖掘方法论与验证规则 |
| `ATTACK-CLASSES.md` | 核心攻击类、控制缺失类、通配类与显性漏洞提示词 |
| `MEMORY-SAFETY-AND-BINARY.md` | 面向原生目标的内存安全、二进制与内核挖掘类别 |
| `AI-AND-LLM.md` | 面向 LLM 应用的提示词注入、Agent/工具调用与输出处理挖掘类别 |
| `WEB-PROTOCOL-AND-AUTH.md` | 面向 HTTP 协议与认证目标的请求走私/分帧、缓存与认证协议挖掘类别 |
| `CLIENT-SIDE.md` | 面向客户端/浏览器目标的 DOM 注入、消息信任、界面伪装与原型链污染挖掘类别 |
| `SUPPLY-CHAIN-AND-RELEASE.md` | 依赖、CI、发布、签名、更新、插件与扩展相关挖掘类别 |
| `CLOUD-AND-DEPLOYMENT.md` | IAM、基础设施即代码、容器、Serverless、入口网关与运行时配置挖掘类别 |
| `PROTOCOLS-RPC-AND-MESSAGING.md` | RPC、序列化、队列、消息代理、Webhook 与流式协议挖掘类别 |
| `RESOURCE-EXHAUSTION-AND-AVAILABILITY.md` | 共享资源、配额、队列、工作进程与运维成本耗尽挖掘类别 |
| `DATA-ISOLATION-AND-LIFECYCLE.md` | 租户隔离、缓存、搜索、导出、备份、迁移、删除与恢复挖掘类别 |
| `DESKTOP-MOBILE-AND-LOCAL-IPC.md` | 原生应用、深层链接、WebView、导出组件、辅助程序、守护进程与本地 IPC 挖掘类别 |
| `VALIDATION-AND-REPORTING.md` | 第 3–6 阶段候选验证、结构化输出、记录核验与报告生成 |
| `report-schema.json` | `findings.json` 三种裁定结果的 JSON Schema |
| `validate-findings.cjs` | 第 4、5 阶段用于校验 `findings.json` 的零依赖校验器 |
| `validate-findings.test.cjs` | 发现校验器的单元测试及生产端兼容测试夹具 |
| `validate-coverage-ledger.cjs` | 第 1–5 阶段用于校验 `coverage-ledger.json` 的零依赖校验器 |
| `validate-coverage-ledger.test.cjs` | 覆盖率台账校验器的单元测试 |
| `safe-open.cjs` | 两个校验器共用的零依赖辅助模块，用于在不跟随符号链接的情况下打开输入文件 |
| `safe-open.test.cjs` | `safe-open.cjs` 的单元测试，包含对 Windows 及其他平台的模拟测试 |
| `UNIT-REVIEW.md` | 单元审查模式：步骤、审查员配置、增量审计、基线在 Diff 审查中的用法、可选二次复核与限制 |
| `unit-review/instructions.md` | 单元审查员的规则、两遍扫描法、严重度分级与输出契约 |
| `unit-review/plan-units.cjs` | 零依赖规划器：将文件划分为单元并为每个单元生成任务包 |
| `unit-review/merge-units.cjs` | 零依赖合并器：校验审查员输出，生成报告、发现列表与基线；生成可选二次复核提示词并将裁定写回发现列表 |
| `unit-review/verify.md` | 审计发现可选二次复核的指导说明 |
| `prompt-parts.md` | 多个提示词共用的规则、分级标准与发现字段；脚本会将其填入对应提示词的 `{{NAME}}` 占位符 |
| `unit-review/cross-unit.cjs`, `unit-review/cross-unit.md` | 合并后的跨单元审查：在全仓库范围内消解线索、开放条件与推断步骤，归并根因并追踪跨单元状态 |
| `deps/scan-deps.cjs` | 依赖检查：列出各生态的锁定版本，向 OSV 查询通告并向包注册表查询新版本（仅公共包，需经批准），并解压受影响源码供可达性检查 |
| `unit-review/final-report.cjs` | 将审计各阶段的报告汇总为一份带覆盖缺口说明的排序报告（`FINAL-REPORT.md`） |
| `advise.cjs` | 读取仓库并给出工作流与步骤建议，附带开销估算及需向用户确认的问题 |
| `ORG-CONTEXT-TEMPLATE.md`, `org-context.cjs` | 可选的组织上下文文件：含占位主题的模板，以及按单元代码自动匹配对应主题的脚本 |
| `FRAMEWORK-DEFAULTS.md`, `framework-defaults.cjs` | 常见框架与服务器的安全默认配置及其检测逻辑；单元或 Diff 任务包会自动附带其中涉及框架的配置说明 |
| `unit-review/entry-inventory.md`, `unit-review/entry-group.md`, `unit-review/variant.md` | 入口点审查（先绘制入口点及其控制映射表，再为存在异常项的同类分组分配 Agent）与变体检索（每条已确认中危及以上发现 1 个 Agent，最多 10 个） |
| `unit-review/lifecycle-inventory.md`, `unit-review/lifecycle-flow.md` | 生命周期审查：1 个 Agent 梳理持久化状态与流转，每个状态族由 1 个 Agent 检查终结、过期、竞态、绑定、旁路与身份变更 |
| `DELEGATION.md`, `delegate/run-agents.cjs` | 框架不支持原生子 Agent 时的启动方案：需告知用户的内容、各 Agent 限制及单框架参考脚本（启动前会先询问用户） |
| `unit-review/plan-units.test.cjs`, `unit-review/merge-units.test.cjs` | 规划器与合并器的单元测试 |
| `unit-review/examples/` | 在默认分支运行审计并保留基线的 GitLab CI 任务与 GitHub Actions 工作流 |
| `examples/sparse-checkout/` | 稀疏检出（sparse-checkout）测试夹具及其预期覆盖率台账；供 `advise.cjs` 与 `plan-units.cjs` 的测试使用 |
| `DIFF-REVIEW.md` | Diff 审查模式：步骤、门禁策略、已知发现处理、审查员配置、流水线安全与限制 |
| `THREAT-MODEL.md` | 受审仓库中威胁模型文件的格式规范、规则与初版编写方法 |
| `diff-review/instructions.md` | Diff 审查员的规则、方法、严重度分级与输出契约 |
| `diff-review/build-packet.cjs` | 零依赖 Diff 审查任务包构建器 |
| `diff-review/gate.cjs` | 零依赖审查输出校验器；负责写入报告与设置流水线状态 |
| `diff-review/review-schema.json` | Diff 审查员输出的 JSON Schema |
| `diff-review/verify.md` | 单次变更阻断性发现的可选二次复核说明 |
| `diff-review/build-packet.test.cjs`, `diff-review/gate.test.cjs` | 构建器与门禁脚本的单元测试 |
| `diff-review/host-contract.test.cjs` | 确保 `instructions.md` 中的方法可供宿主现有审查器复用（见 `DIFF-REVIEW.md` 中的“Inside an existing reviewer”） |
| `diff-review/examples/` | GitLab CI 与 GitHub Actions 流水线定义，含获取审计基线的可选步骤 |

## 许可证

采用 MIT 许可证 —— 详见 [LICENSE](LICENSE)。
