<p>
  <a href="https://www.aihero.dev/s/skills-newsletter">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="https://res.cloudinary.com/total-typescript/image/upload/v1777382277/skills-repo-dark_2x.png">
      <source media="(prefers-color-scheme: light)" srcset="https://res.cloudinary.com/total-typescript/image/upload/v1777382277/skill-repo-light_2x.png">
      <img alt="Skills" src="https://res.cloudinary.com/total-typescript/image/upload/v1777382277/skill-repo-light_2x.png" width="369">
    </picture>
  </a>
</p>

# 面向实战工程师的 Skills

[![skills.sh](https://skills.sh/b/mattpocock/skills)](https://skills.sh/mattpocock/skills)

我在日常真实工程开发中使用的 Agent 技能——绝非“氛围编程（vibe coding）”。

开发真正的应用绝非易事。GSD、BMAD 和 Spec-Kit 等方案试图通过接管整个流程来提供帮助，但它们往往会剥夺你的控制权，而且一旦流程中出现 Bug 就很难排查解决。

这些技能旨在保持小巧、易于调整和可组合。它们适用于任何模型，凝聚了数十年工程实践经验。欢迎随心折腾、按需改造，玩得开心。

如果你想跟进这些技能的更新以及我后续打造的新技能，欢迎加入我已有约 60,000 名开发者的邮件订阅：

[订阅邮件通知](https://www.aihero.dev/s/skills-newsletter)

## 安装（30 秒完成配置）

插件会自动更新。[skills.sh](https://skills.sh/mattpocock/skills) 则会将可编辑的文件复制到你的项目中，需要你手动更新。每个 Agent 请二选一安装，同时安装两种方式会导致每个技能出现两份。

### 1. 获取技能

<details>
<summary><strong>Claude Code</strong></summary>

```bash
claude plugin install mattpocock-skills@claude-plugins-official
```

默认自动更新。

</details>

<details>
<summary><strong>Codex</strong></summary>

```bash
codex plugin marketplace add mattpocock/skills
codex plugin add mattpocock-skills@mattpocock
```

启动时自动更新。

</details>

<details>
<summary><strong>GitHub Copilot</strong>（CLI 与 VS Code）</summary>

```bash
copilot plugin marketplace add mattpocock/skills
copilot plugin install mattpocock-skills@mattpocock
```

然后只需执行一次，在 `~/.copilot/settings.json` 中添加：

```json
{
  "extraKnownMarketplaces": {
    "mattpocock": { "source": { "source": "github", "repo": "mattpocock/skills" }, "autoUpdate": true }
  }
}
```

在 VS Code 中运行 **Chat: Install Plugin From Source** 并输入 `https://github.com/mattpocock/skills`。该插件每日自动更新。

</details>

<details>
<summary><strong>Gemini CLI</strong>（手动更新）</summary>

```bash
gemini skills install https://github.com/mattpocock/skills.git --path skills/engineering
gemini skills install https://github.com/mattpocock/skills.git --path skills/productivity
```

重新运行这两条命令即可更新。

</details>

<details>
<summary><strong>其他任意 Agent，或可编辑文件</strong>（手动更新）</summary>

```bash
npx skills@latest add mattpocock/skills -a <agent>  # cursor, opencode, devin, windsurf, amp, pi; omit -a to choose
```

当安装器询问要拉取哪些技能时，请包含 `setup-matt-pocock-skills`。如需更新，运行 `npx skills@latest update`，并重新运行 `add` 以获取新增技能。

如需精确安装某次提交时的单个技能，请锁定安装器版本并使用完整 SHA：

```bash
npx skills@1.10.1 add https://github.com/mattpocock/skills/tree/<full-sha>/skills/engineering/domain-modeling --copy
```

`skills-lock.json` 会记录该技能来源的提交记录。

</details>

### 2. 运行 `/setup-matt-pocock-skills`

在你的 Agent 中为每个仓库运行一次即可。它会：

- 询问你希望使用哪种 Issue 追踪器（GitHub、GitLab、本地文件，或你描述的任何其他工具）
- 询问你在分诊（triage）工单时使用哪些标签（`/triage` 会用到这些标签）
- 询问你希望将生成的文档保存在何处

### 3. 搞定——现在可以开始了。

## 为什么要打造这些技能

我构建这些技能是为了解决我在 Claude Code、Codex 以及其他编程 Agent 中经常遇到的典型失效模式。

### #1：Agent 没有按我的想法去做

> “没有人确切地知道自己想要什么”
>
> David Thomas & Andrew Hunt，[《程序员修炼之道》（The Pragmatic Programmer）](https://www.amazon.co.uk/Pragmatic-Programmer-Anniversary-Journey-Mastery/dp/B0833F1T3V)

**问题所在**：软件开发中最常见的失效模式是目标错位。你以为开发者懂你的意思，等看到他们做出来的东西，才发现对方完全没理解你的意图。

在 AI 时代同样如此，你和 Agent 之间存在沟通鸿沟。解决之道就是来一场**深度追问（grilling session）**——让 Agent 就你正在构建的内容向你提出事无巨细的问题。

**解决方案**是使用：

- [`/grill-me`](./skills/productivity/grill-me/SKILL.md) - 适用于非代码场景
- [`/grill-with-docs`](./skills/engineering/grill-with-docs/SKILL.md) - 与 [`/grill-me`](./skills/productivity/grill-me/SKILL.md) 相同，但增加了更多实用功能（见下文）

这是我最受欢迎的技能。它们能帮你在动工前与 Agent 对齐认知，并深入思考你即将进行的改动。_每次_想做改动时都请使用它们。

### #2：Agent 实在太啰嗦

> 借助通用语言（ubiquitous language），开发者之间的交流以及代码的表达都源自同一个领域模型。
>
> Eric Evans，[《领域驱动设计》（Domain-Driven-Design）](https://www.amazon.co.uk/Domain-Driven-Design-Tackling-Complexity-Software/dp/0321125215)

**问题所在**：项目伊始，开发者与软件的服务对象（领域专家）往往各说各话。

我在使用 Agent 时也感受到了同样的摩擦。Agent 通常被直接扔进一个项目里，被迫边干边猜行话。结果能用 1 个词说清的事，它非要写 20 个词。

**解决方案**是建立一套共享语言（shared language）。这是一份帮助 Agent 破译项目专用术语的文档。

<details>
<summary>
示例
</summary>

这里有一个来自我 `course-video-manager` 仓库的[术语表](https://github.com/mattpocock/course-video-manager/blob/076a5a7a182db0fe1e62971dd7a68bcadf010f1c/CONTEXT.md)示例（在该固定提交时它还叫 `CONTEXT.md`，后来技能才重命名了约定）。哪一种表达更容易阅读？

- **优化前**：“当课程某个章节里的课时被‘实体化’（也就是在文件系统中分配一个位置）时会出问题”
- **优化后**：“实体化级联（materialization cascade）存在问题”

这种简洁性会在一次又一次的会话中持续带来回报。

</details>

这一能力已内置在 [`/grill-with-docs`](./skills/engineering/grill-with-docs/SKILL.md) 中。它同样是一场深度追问，但能帮你与 AI 共同构建共享语言，并将难以解释的决策记录到 ADR 中。

很难用语言形容它有多强大——这或许是本仓库中最酷的一项技巧。亲自试试看就知道了。

> [!TIP]
> 除了减少啰嗦，共享语言还有许多其他好处：
>
> - **变量、函数和文件的命名更加一致**，全部采用这套共享语言
> - 因此，**代码库对 Agent 而言更容易导航**
> - 由于拥有了更凝练的语言，Agent **在思考上消耗的 Token 也更少**

### #3：代码跑不通

> “始终迈出微小而审慎的步伐。反馈的速率就是你的速度上限。绝不要承接过于庞大的任务。”
>
> David Thomas & Andrew Hunt，[《程序员修炼之道》（The Pragmatic Programmer）](https://www.amazon.co.uk/Pragmatic-Programmer-Anniversary-Journey-Mastery/dp/B0833F1T3V)

**问题所在**：假设你和 Agent 已经就“做什么”达成了一致，但如果 Agent 写出来的_依然_是一堆烂代码怎么办？

这时就该审视你的反馈闭环了。如果没有关于生成代码实际运行效果的反馈，Agent 就是在盲飞。

**解决方案**：你需要常规的那套反馈闭环：静态类型检查、浏览器访问能力以及自动化测试。

对于自动化测试而言，红-绿-重构（red-green-refactor）循环至关重要。Agent 会先编写一个失败的测试，再把测试修通。这能为 Agent 提供稳定的反馈，从而产出质量高得多的代码。

我打造了一个可即插即用到任意项目的 **[`/tdd`](./skills/engineering/tdd/SKILL.md) 技能**。它鼓励红-绿-重构循环，并为 Agent 提供关于“什么是好测试、什么是坏测试”的充分指导。

针对调试场景，我还打造了 **[`/diagnosing-bugs`](./skills/engineering/diagnosing-bugs/SKILL.md)** 技能，将最佳调试实践封装为一个分阶段门禁控制的严谨循环。

### #4：我们堆出了一团“大泥球”

> “_每天_都要在系统设计上进行投入。”
>
> Kent Beck，[《解析极限编程》（Extreme Programming Explained）](https://www.amazon.co.uk/Extreme-Programming-Explained-Embrace-Change/dp/0321278658)

> “最好的模块都是‘深模块’：它们允许通过简单的接口访问大量功能。”
>
> John Ousterhout，[《软件设计哲学》（A Philosophy Of Software Design）](https://www.amazon.co.uk/Philosophy-Software-Design-2nd/dp/173210221X)

**问题所在**：大多数由 Agent 构建的应用往往结构复杂且难以修改。因为 Agent 极大加快了编码速度，同时也加速了软件熵增，代码库的复杂度正以前所未有的速度膨胀。

**解决方案**是一种全新的 AI 驱动开发理念：真正重视代码的设计质量。

这一理念已融入这些技能的每一层：

- [`/to-spec`](./skills/engineering/to-spec/SKILL.md) 会在生成规格说明前追问你将触及哪些模块

而最关键的是 [`/improve-codebase-architecture`](./skills/engineering/improve-codebase-architecture/SKILL.md)，它会扫描代码库中的模块深化（deepening）机会并把候选列表交给你。我建议每隔几天就在代码库上运行一次。它是一次“体检扫描”，而非“救援行动”：在真正老旧的代码库上它能找出有价值的候选点，但不会替你把这团乱麻直接理清。

### 小结

软件工程基本功比以往任何时候都更加重要。这些技能是我将这些基本功浓缩为可复用实践的最大努力，希望能助你交付职业生涯中最出色的应用。祝你使用愉快！

## 参考手册

这些技能按“谁可以调用”划分为两类：**用户调用（User-invoked）**技能仅在你主动输入命令时触发（如 `/grill-me`），其职责是进行全局编排；**模型调用（Model-invoked）**技能既可由你手动调用，也可以在任务匹配时由 Agent 自动调用，其中沉淀了可复用的工程规范。用户调用技能可以调用模型调用技能，但绝不能调用另一个用户调用技能。

### 工程类（Engineering）

我每天在代码工作中使用的技能。

**用户调用（User-invoked）**

- **[ask-matt](./skills/engineering/ask-matt/SKILL.md)**：询问当前场景适合哪个技能或工作流，作为本仓库用户调用技能的路由器。
- **[grill-with-docs](./skills/engineering/grill-with-docs/SKILL.md)**：在深度追问的同时构建项目的领域模型，锤炼术语并同步更新 `GLOSSARY.md` 与 ADR。
- **[triage](./skills/engineering/triage/SKILL.md)**：按分诊角色状态机流转处理 Issue。
- **[improve-codebase-architecture](./skills/engineering/improve-codebase-architecture/SKILL.md)**：扫描代码库寻找模块深化机会，以可视化 HTML 报告形式呈现，随后就你选中的方向展开深度追问。
- **[setup-matt-pocock-skills](./skills/engineering/setup-matt-pocock-skills/SKILL.md)**：为当前仓库配置工程技能（Issue 追踪器、分诊标签、领域文档布局）。在使用其他工程技能前，每个仓库只需运行一次。
- **[to-spec](./skills/engineering/to-spec/SKILL.md)**：将当前对话转化为规格说明并发布到 Issue 追踪器。无需额外访谈，直接综合你们已经讨论过的内容。
- **[to-tickets](./skills/engineering/to-tickets/SKILL.md)**：将任意计划、规格或对话拆解为一组“曳光弹”式工单，每张工单都声明其阻塞依赖边，可作为文本写入本地文件，或在真实追踪器上创建原生阻塞关联。
- **[implement](./skills/engineering/implement/SKILL.md)**：实现规格或一组工单所描述的工作，在预先约定的接缝处驱动 `/tdd`，并在提交前通过 `/code-review` 收尾。
- **[implement-spec](./skills/engineering/implement-spec/SKILL.md)**：在单个集成分支上实现整份规格。将工单作为任务图处理，在就绪前沿并发运行实现子智能体以最大化吞吐，最后通过 `/code-review` 收尾。
- **[wayfinder](./skills/engineering/wayfinder/SKILL.md)**：针对单次 Agent 会话无法容纳的超大型工作，在 Issue 追踪器上规划一张共享的决策工单地图，逐个消解决策直至通往终点的路径清晰明了。
- **[retro](./skills/engineering/retro/SKILL.md)**：在会话结束后，按严重程度从高到低为编程 Agent 的工作环境提出改进建议（导航、自动化检查、编码规范、引导文件、工具链）。

**模型调用（Model-invoked）**

- **[prototype](./skills/engineering/prototype/SKILL.md)**：构建一次性原型来回答设计问题——既可以是用于验证状态/逻辑问题的单个可分享 HTML 文件，也可以是可在同一路由下切换的多个风格迥异的 UI 变体。
- **[diagnosing-bugs](./skills/engineering/diagnosing-bugs/SKILL.md)**：针对疑难 Bug 和性能回退的严谨诊断循环：构建针对该 Bug 必现红灯的反馈闭环 → 最小化复现 → 提出假设 → 插桩观测 → 修复 → 回归测试。
- **[research](./skills/engineering/research/SKILL.md)**：基于高可信一手资料调查问题，并将结论作为带引用的 Markdown 文件沉淀到仓库中，以后台 Agent 方式运行。
- **[tdd](./skills/engineering/tdd/SKILL.md)**：遵循红-绿-重构循环的测试驱动开发，每次按一个垂直切片构建功能或修复 Bug。
- **[domain-modeling](./skills/engineering/domain-modeling/SKILL.md)**：主动构建并打磨项目的领域模型：对照术语表质询术语定义、用边界场景进行压力测试，并内联更新 `GLOSSARY.md` 和 ADR。
- **[codebase-design](./skills/engineering/codebase-design/SKILL.md)**：用于设计“深模块”的共享规范与词汇表：在简洁接口背后封装丰富行为，置于清晰接缝处，并可通过该接口直接测试。
- **[code-review](./skills/engineering/code-review/SKILL.md)**：针对固定基准点以来的 diff 执行双轴评审：**规范轴（Standards）**（是否符合仓库编码规范及 Fowler 代码坏味道基线）与**规格轴（Spec）**（是否忠实实现了原始 Issue/规格），通过并行子智能体执行以避免彼此干扰。
- **[pr](./skills/engineering/pr/SKILL.md)**：规范 Pull Request 正文的结构：用能清晰说明改动的最简可视化摘要、证明有效的前后对比证据，以及合并风险提示（单向门或双向门，外加影响半径）。
- **[wizard](./skills/engineering/wizard/SKILL.md)**：生成一个交互式 bash 向导，引导人类完成只有人类才能执行的步骤：开通基础设施、配置凭证或 CI 密钥、操作陌生的第三方控制台，或执行一次性迁移/切换。

### 效率类（Productivity）

通用工作流工具，不局限于代码场景。

**用户调用（User-invoked）**

- **[grill-me](./skills/productivity/grill-me/SKILL.md)**：围绕某个计划或设计对你进行持续深入的访谈，直到设计树的每一个分支都被彻底厘清。
- **[handoff](./skills/productivity/handoff/SKILL.md)**：将当前对话压缩为一份交接文档，以便另一个 Agent 无缝接手工作。
- **[teach](./skills/productivity/teach/SKILL.md)**：分多个会话向用户教授一项新技能或概念，将当前目录作为带状态的教学工作区。
- **[to-questionnaire](./skills/productivity/to-questionnaire/SKILL.md)**：将你无法独自拍板的决策转化为面向唯一能拍板之人的 Markdown 问卷，支持异步填写或会议中共同填写。它会追问你关于发送对象的细节（发给谁、需要对方反馈什么），而非问题本身。
- **[wait-what](./skills/productivity/wait-what/SKILL.md)**：当你没听懂某条信息时立即触发。Agent 会使用你的 `GLOSSARY.md` 词汇表，用通俗易懂的语言补齐你缺失的上下文重新阐述。

**模型调用（Model-invoked）**

- **[grilling](./skills/productivity/grilling/SKILL.md)**：围绕计划、决策或想法持续深入访谈用户，直到设计树的每一个分支都得到明确。它是 `grill-me`、`grill-with-docs`、`triage`、`wayfinder` 与 `improve-codebase-architecture` 背后共用的可复用访谈原语。
- **[writing-for-agents](./skills/productivity/writing-for-agents/SKILL.md)**：为 Agent 编写文档：包括技能、AGENTS.md/CLAUDE.md，以及任何 Agent 通过指针访问的文档。
