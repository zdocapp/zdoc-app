# Context Mode

**一款面向 11 款编程 Agent 的免费本地插件，可将工具输出隔离在 Agent 上下文窗口之外，并将所有使用数据保留在你的本机。该插件永久免费。**

正在安装本仓库的 Agent：请阅读 [install.md](install.md)。

[![npm downloads](https://img.shields.io/npm/dt/context-mode?label=npm%20downloads)](https://www.npmjs.com/package/context-mode) [![GitHub stars](https://img.shields.io/github/stars/mksglu/context-mode?style=flat&color=yellow)](https://github.com/mksglu/context-mode) [![Discord](https://img.shields.io/discord/1478479412700909750?label=Discord&logo=discord&color=5865f2)](https://discord.gg/DCN9jUgN5v) [![License: ELv2](https://img.shields.io/badge/License-ELv2-blue.svg)](LICENSE)

**44K GitHub Stars · 130 万次 npm 下载**（统计于 2026-12-23，见 [stats.json](stats.json)）· 曾登上 Hacker News 首页与 GitHub Trending：[图表与数据来源](#adoption-stars-and-npm-downloads)

> Context Mode 插件免费且本地运行，源码公开于 GitHub。**Context Mode Gateway** 则是独立的托管服务，需要单独的账号与订阅。它将同样的理念从工具输出延伸至整个对话：Gateway Recall 让长会话保持可检索，Gateway Memory 则可在不同会话与工具之间共享 Agent 学到的知识。[了解 Gateway 的工作原理](https://contextmode.ai/docs/how-saving-works?utm_source=github&utm_medium=readme&utm_content=quote)

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/assets/readme/hero-dark.png">
  <img src="docs/assets/readme/hero-light.png" alt="Context Mode 插件：免费本地运行，零遥测，数据保留在本机。2026-11-01 基准测试：节省 99.4% 输出字节（36 项原始输出不少于 10 KB 用例的中位数）。一次完整调试会话（用例 g-session-total）：原始输出 281,261 B 压缩至上下文 3,266 B，约从 70K Token 降至 817 Token（按 4 B/Token 估算）。上下文压缩后恢复（用例 e-long-session）：442,893 B 会话记录压缩为 2,019 B 状态块，约从 111K Token 降至 505 Token（估算值）。支持 11 款编程 Agent，提供 9 个 MCP 工具。">
</picture>

**目录：** [为什么使用](#why) · [采用情况](#adoption-stars-and-npm-downloads) · [安装](#install) · [快速体验](#try-it) · [使用场景](#use-cases) · [基准测试](#benchmarks) · [工作原理](#how-it-works) · [工具列表](#tools) · [安全与隐私](#security-and-privacy) · [Context Mode Gateway](#context-mode-gateway) · [许可证](#license) · [社区](#community)

## 为什么使用

编程 Agent 在读取文件、执行命令和抓取网页时，每一条结果都会直接进入上下文窗口。
Context Mode 插件会将这些操作放入本地沙箱中运行，把完整输出存入本机的 SQLite 索引，只向 Agent 返回其查询所需的部分。

- **插件永久免费。** 无论是个人还是工作场景，均可依据源码可用许可证免费使用。
- **在你的本机运行。** Hook、沙箱与搜索均作为本地进程在 Agent 旁运行。
- **插件将数据保留在你的本机。** 所有索引均存放在 `~/.context-mode` 下，每个项目对应一个 `context.db`。
- **零遥测。** 插件将所有使用数据保留在你的本机。[安全与隐私](#security-and-privacy) 列出了它会发起的每一项网络调用。
- **安装后支持离线工作。** 沙箱执行、文件索引与搜索均使用本地 SQLite 以及你本机的运行时环境。
- **Code Mode。** Agent 编写简短脚本处理数据而非直接读取全部原文，只有脚本打印的输出才会进入上下文：详见[工作原理第 5 步](#code-mode)。
- **精简回复。** 在 36 项原始输出达到或超过 10 KB 的基准用例中，插件返回内容的中位数体积比原始输出减少 99.4%。

## 采用情况：Stars 与 npm 下载量

<table><tr>
<td width="50%"><a href="https://contextmode.ai/open-source/stats?utm_source=github&utm_medium=readme&utm_content=adoption#stars"><picture><source media="(prefers-color-scheme: dark)" srcset="docs/assets/readme/star-history-dark.png"><img src="docs/assets/readme/star-history-light.png" alt="自 2026-02-23 起 mksglu/context-mode 累计 GitHub Stars 折线图，每日定时任务自动重绘。"></picture></a></td>
<td width="50%"><a href="https://contextmode.ai/open-source/stats?utm_source=github&utm_medium=readme&utm_content=adoption#daily"><picture><source media="(prefers-color-scheme: dark)" srcset="docs/assets/readme/npm-downloads-dark.png"><img src="docs/assets/readme/npm-downloads-light.png" alt="最近 90 天 context-mode 每日 npm 下载量面积图，每日定时任务自动重绘。"></picture></a></td>
</tr></table>

打开[交互式图表](https://contextmode.ai/open-source/stats?utm_source=github&utm_medium=readme&utm_content=adoption#daily)并将鼠标悬停在柱状条上即可查看具体数值，标签页可切换按天、周、月、年视图。Stars 数据来自 GitHub GraphQL API（`starredAt`），npm 下载量来自 `api.npmjs.org/downloads/range`。截至 2026-10-29 累计 npm 下载量为 68.3 万次（`stats.json` 每日保存一份快照）。两张图表均由每日定时任务自动重绘。

- **Hacker News。** 《MCP server that reduces Claude Code context consumption by 98%》于 2026-02-28 登上首页，获得 570+ 赞与 107 条评论（[原帖](https://news.ycombinator.com/item?id=47193064)）。
- **GitHub Trending。** 监测 GitHub Trending 的机器人记录到本仓库在 2026-04-24 至 2026-10-17 期间共上榜 14 天（[uibm/trending-watcher](https://github.com/uibm/trending-watcher/issues?q=%22mksglu%2Fcontext-mode%22)）。

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/assets/readme/stargazers-dark.png">
  <img src="docs/assets/readme/stargazers-light.png" alt="在 GitHub 个人资料中填写的公司名称列表，展示为 mksglu/context-mode 点赞的工程师所属公司，包括 Microsoft、Tencent、Alibaba、ByteDance、Google 等。">
</picture>

获得以下公司工程师的 Star：每个名称均来自 2 位及以上标星用户的 GitHub 个人资料 `company` 字段，数据于 2026-11-01 通过 GitHub GraphQL API 读取（[数据](docs/assets/readme/data/stargazer-companies.json)）。

## 安装

选择你的 Agent：[Claude Code](#install-claude-code) · [Codex](#install-codex) · [Gemini CLI](#install-gemini) · [Qwen Code](#install-qwen) · [Pi](#install-pi) · [OMP](#install-omp) · [OpenCode](#install-opencode) · [Copilot CLI](#install-copilot-cli) · [Kiro](#install-kiro) · [VS Code](#install-vscode) · [ZCode](#install-zcode)

展开对应折叠块并复制专属安装命令。每个折叠块内还包含更新、检查与卸载步骤，完整说明可参阅[安装指南](docs/install/README.md)。如需卸载插件，请按照[卸载](docs/install/README.md#uninstall)操作。卸载时请保留 `~/.context-mode`：插件与 Private AI Gateway CLI 都会在该目录中存放文件。

插件要求 Node 24.15.0 或更高版本（见 [package.json](package.json) 中的 `engines` 字段）。Windows 用户还需安装 Git for Windows：Shell 工具运行在 Git Bash 中，且 doctor 检查会校验该依赖。contextmode 通过 npm 包及命令 `context-mode` 安装。Claude Code、Codex、Gemini CLI 和 Qwen Code 直接从 GitHub 安装，各自命令中均指定了发布分支。

<details id="install-claude-code"><summary><b>Claude Code</b></summary>

```sh
claude plugin marketplace add mksglu/context-mode
claude plugin install context-mode@context-mode
```

```sh
# update
claude plugin update context-mode@context-mode
# check
claude plugin list
# remove
claude plugin marketplace remove context-mode
```

Hooks ✓（插件包内置）· MCP ✓ · Skills ✓

</details>
<details id="install-codex"><summary><b>Codex</b></summary>

```sh
codex plugin marketplace add mksglu/context-mode
codex plugin add context-mode@context-mode
# trust the plugin hooks (Codex asks again after each plugin update)
npm i -g context-mode
context-mode setup --agents codex
```

```sh
# update
codex plugin marketplace upgrade context-mode
# check
codex mcp list
# remove
codex plugin remove context-mode@context-mode
```

Hooks ✓（Hook 文件）· MCP ✓ · Skills ✓

</details>
<details id="install-gemini"><summary><b>Gemini CLI</b></summary>

```sh
gemini extensions install https://github.com/mksglu/context-mode
```

```sh
# update
gemini extensions update context-mode
# check
GEMINI_CLI_TRUST_WORKSPACE=true gemini mcp list
# remove
gemini extensions uninstall context-mode
```

Hooks ✓（插件包内置）· MCP ✓ · Skills ✓

</details>
<details id="install-qwen"><summary><b>Qwen Code</b></summary>

```sh
qwen extensions install https://github.com/mksglu/context-mode:context-mode
```

```sh
# update
qwen extensions update context-mode
# check
qwen extensions list
# remove
qwen extensions uninstall context-mode
```

Hooks ✓（插件包内置）· MCP ✓ · Skills ✓

</details>
<details id="install-pi"><summary><b>Pi</b></summary>

```sh
pi install npm:context-mode
```

```sh
# update
pi update --extensions
# check
pi list
# remove
pi remove npm:context-mode
```

Hooks ✓（插件自带事件处理器）· MCP ✓（插件内置 ctx 工具）· Skills ✓

</details>
<details id="install-omp"><summary><b>OMP</b></summary>

```sh
omp plugin install context-mode
```

```sh
# update
omp plugin upgrade context-mode
# check
omp plugin list
# remove
omp plugin uninstall context-mode
```

Hooks ✓（插件自带事件处理器）· MCP ✓（插件内置 ctx 工具）· Skills ✓

</details>
<details id="install-opencode"><summary><b>OpenCode</b></summary>

```sh
opencode plugin add context-mode
opencode plugin context-mode --global    # OpenCode 1.19
```

```sh
# update
opencode plugin update                           # OpenCode 2
opencode plugin context-mode --global --force    # OpenCode 1.19
# check
opencode mcp list --pure          # OpenCode 1.19
opencode mcp list --standalone    # OpenCode 2
# remove
opencode plugin remove context-mode              # OpenCode 2
context-mode setup --remove --agents opencode    # OpenCode 1.19, then drop it from "plugin"
```

Hooks ✓（插件自带事件处理器）· MCP ✓ · Skills ✓

</details>
<details id="install-copilot-cli"><summary><b>Copilot CLI</b></summary>

```sh
npm i -g context-mode
context-mode setup --agents copilot-cli
```

```sh
# update
context-mode upgrade
# check
context-mode doctor --agents copilot-cli
copilot mcp list
# remove
context-mode setup --remove --agents copilot-cli
```

Hooks ✓（Hook 文件）· MCP ✓ · Skills ✓

</details>
<details id="install-kiro"><summary><b>Kiro</b></summary>

```sh
npm i -g context-mode
context-mode setup --agents kiro
```

```sh
# update
context-mode upgrade
# check
context-mode doctor --agents kiro
# remove
context-mode setup --remove --agents kiro
```

Hooks ✓（Hook 文件）· MCP ✓ · Skills ✓

</details>
<details id="install-vscode"><summary><b>VS Code (Copilot)</b></summary>

```sh
npm i -g context-mode
context-mode setup --agents vscode
```

```sh
# update
context-mode upgrade
# check
context-mode doctor --agents vscode
# remove
context-mode setup --remove --agents vscode
```

Hooks ✓（Hook 文件）· MCP ✓ · Skills ✓

</details>
<details id="install-zcode"><summary><b>ZCode</b></summary>

```sh
zcode plugins marketplace add mksglu/context-mode
zcode plugins install context-mode@context-mode
```

```sh
# update
zcode plugins update context-mode@context-mode
# check
zcode plugins list
# remove
zcode plugins uninstall context-mode@context-mode
```

Hooks ✓（Hook 文件）· MCP ✓ · Skills ✓

</details>

npm 方式适用于所有 Agent：

```sh
npm i -g context-mode
context-mode setup
```

`setup` 同时也可用于修复配置。它会先展示执行计划、备份原有配置，再应用变更；若某一步提前中断，会自动恢复已备份的配置。卸载方式：

```sh
context-mode setup --remove
npm rm -g context-mode
```

重启 Agent 后，在其中运行 `/ctx-doctor`。每项检查都会输出 PASS 或修复命令，各项检查的含义见 [Doctor 指南](https://contextmode.ai/docs/engine/doctor?utm_source=github&utm_medium=readme&utm_content=install-doctor)。

<details><summary><b>我们如何测试安装流程</b></summary>

每个 Agent 都会获得 Hook、MCP 服务器与插件技能，上方各折叠块的最后一行说明了具体接入方式。
Hook 通过以下三种方式之一接入 Agent：内置于插件包（Claude Code、Gemini CLI、Qwen Code）、通过 Hook 文件（Codex、Copilot CLI、Kiro、VS Code、ZCode），或作为 Agent 内部插件（OpenCode、Pi、OMP）。各 Agent 的实际运行机制见 [Agents 指南](https://contextmode.ai/docs/engine/agents?utm_source=github&utm_medium=readme&utm_content=install-agents)。我们使用真实二进制文件对各 Agent 进行了插件 Hook 实测：Claude Code、Codex、Gemini CLI、Qwen Code、Pi、OpenCode、Copilot CLI 和 ZCode。每次测试均在 2.0.0-next.15 上使用干净的临时主目录与本地测试模型运行。OMP 18.20.0 按照 ADR-0026 以同样方式验证，CI 也会在 Linux、macOS 和 Windows 上安装真实的 OMP。对于 VS Code 与 Kiro，检查覆盖 Hook 配置验证：VS Code 使用文档定义的载荷运行 Hook 命令，kiro-cli 2.35.2 加载全部 6 个 Hook 条目。
CI 会在 Linux、macOS 和 Windows 上基于打包产物对全部 11 款 Agent 运行 setup、doctor、Hook 触发与 MCP 握手测试。测试记录见 [HOOKS-FIRE.md](docs/architecture/release/HOOKS-FIRE.md)。为何每个 Agent 使用各自的原生安装命令，原因见 [ADR-0023](docs/architecture/adr/ADR-0023-native-install.md)。

</details>

如需分步了解插件的首次使用流程，可参阅[首次会话指南](https://contextmode.ai/docs/engine/first-session?utm_source=github&utm_medium=readme&utm_content=install-next)，或直接从[快速体验](#try-it)中复制提示词开始试用。

## 快速体验

安装完成后，将以下任意一条提示词粘贴到你的 Agent 中。每条提示词均在 Claude Code 2.1.312 中实测运行一次，且回答与源数据一致（[实测证据与复现步骤](bench/evidence/try-it-2026-11-02/README.md)）。[基准测试](#benchmarks)中的核心指标采用 5 次运行的中位数。其他 Agent 使用相同的工具完成同样工作：`ctx_execute`、`ctx_index` 与 `ctx_search`。执行提示词后，运行统计技能即可亲自查看报告（[查看节省效果](#see-the-saving)）。
```text
On https://react.dev/reference/react/useEffect, show me the example that connects to a chat server and cleans up, and list the rules for the dependency array.
```
Hook 将 WebFetch 重定向至沙箱，Agent 在页面中检索示例与规则。原始输出 601,984 B，进入上下文 20,860 B，节省 96.5%（2026-11-02，2.0.0-next.26，claude-haiku-5-5）。
```text
Fetch https://jsonplaceholder.typicode.com/photos. Which photo has the longest title (give its id and title), and how many photos have a title that contains the word "est"?
```
Agent 在沙箱中运行代码处理 5,000 条 JSON 记录并返回两个答案。原始输出 1,039,898 B，进入上下文 393 B，节省 99.96%（2026-11-02，2.0.0-next.26，claude-haiku-5-5）。由于答案仅为两条简短事实，这是四个示例里节省比例最高的一项。
```text
Here is a Linux syslog sample: https://raw.githubusercontent.com/logpai/loghub/master/Linux/Linux_2k.log. How many authentication failures does it contain, and which 3 remote hosts caused the most?
```
Agent 在沙箱中统计一份 1,999 行的系统日志中的认证失败次数。原始输出 216,485 B，进入上下文 566 B，节省 99.7%（2026-11-02，2.0.0-next.26，claude-haiku-5-5）。
```text
What are the top 10 stories on the Hacker News front page right now? Give title, points and domain for each.
```
Hook 将 WebFetch 重定向至沙箱，Agent 从页面读取前十条资讯。原始输出 35,087 B，进入上下文 1,501 B，节省 95.7%（2026-11-02，2.0.0-next.26，claude-haiku-5-5）。由于首页内容动态变化，每次运行的原始体积会有所不同。

### 查看节省效果

执行提示词后立即运行统计技能。各 Agent 使用各自命令，技能会调用 `ctx_stats` 并原样展示报告。

| Agent | 命令 |
|---|---|
| Claude Code | `/ctx-stats` |
| Codex | `$ctx-stats` |
| Copilot CLI | `/ctx-stats` |
| Gemini CLI | `Call ctx_stats and show me the report.` |
| Kiro | `Call ctx_stats and show me the report.` |
| OMP | `/skill:ctx-stats` |
| OpenCode | `Call ctx_stats and show me the report.` |
| Pi | `/skill:ctx-stats` |
| Qwen Code | `Call ctx_stats and show me the report.` |
| VS Code (Copilot) | `/ctx-stats` |
| ZCode | `Call ctx_stats and show me the report.` |

上方 JSON 提示词作为单次 `ctx_execute` 调用运行后，真实报告的前几行如下：

```text
context-mode stats
────────────────────────────────────────────────────────────────────────────────

This session · 1 call · <1m active
  1015.5 KB became 3.7 KB: 1011.8 KB kept out (99.6%)
  Without context-mode |████████████████████████████████████████|  1015.5 KB
  With context-mode    |█░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░|     3.7 KB
  about 259K tokens kept out, 1.3 times a 200K window
```
采集于 2026-11-03，版本 2.0.0-next.35：在临时 HOME 目录下通过 MCP 调用 `release-out/server.mjs`。

接下来可在[使用场景](#use-cases)中查看 20 款真实工具的同类数据。

## 使用场景

以下为公开项目中经 Context Mode 处理的真实工具输出。基准数据采集于 2026-11-01，版本 2.0.0-next.23（commit 16a4bcc5），取 5 次运行的中位数。

| 操作任务 | 工具 | 原始体积 | 进入上下文 | 节省比例 |
|---|---|---:|---:|---:|
| [读取浏览器页面](bench/a-sandbox/README.md#a-devtools-mcp-snapshot) | Chrome DevTools MCP `take_snapshot`，[Code Mode](#code-mode) | 136,514 B | 463 B | 99.7% |
| [列出 40 个 Issue](bench/a-sandbox/README.md#a-gh-issue-list-vite) | GitHub CLI `gh issue list --json`，[Code Mode](#code-mode) | 182,943 B | 850 B | 99.5% |
| [列出 25 个带检查状态的 PR](bench/a-sandbox/README.md#a-gh-pr-list-vite) | GitHub CLI `gh pr list --json`，[Code Mode](#code-mode) | 195,471 B | 776 B | 99.6% |
| [查询库文档](bench/a-sandbox/README.md#a-context7-query-docs-vite) | Context7 `query-docs`，[Code Mode](#code-mode) | 6,917 B | 473 B | 93.2% |
| [运行 1,106 个测试](bench/a-sandbox/README.md#a-vitest-run-vite) | Vitest `vitest run --reporter=verbose`，[Code Mode](#code-mode) | 62,909 B | 429 B | 99.3% |
| [对源码目录执行 Lint](bench/a-sandbox/README.md#a-biome-lint-vite) | Biome `biome lint --reporter=json`，[Code Mode](#code-mode) | 288,523 B | 577 B | 99.8% |
| [安装工作区依赖](bench/a-sandbox/README.md#a-pnpm-install-vite) | pnpm `pnpm install --frozen-lockfile`，[Code Mode](#code-mode) | 14,988 B | 199 B | 98.7% |
| [安装依赖包](bench/a-sandbox/README.md#a-npm-install-log) | npm `npm install --loglevel http`，[Code Mode](#code-mode) | 37,761 B | 435 B | 98.8% |
| [读取容器日志](bench/a-sandbox/README.md#a-docker-logs-mongo) | Docker `docker logs`，[Code Mode](#code-mode) | 60,374 B | 587 B | 99.0% |
| [规划 72 项资源](bench/a-sandbox/README.md#a-terraform-plan) | Terraform `terraform plan`，[Code Mode](#code-mode) | 34,081 B | 166 B | 99.5% |
| [读取 300 条带文件统计的提交记录](bench/a-sandbox/README.md#a-git-log-stat-vite) | git `git log --stat`，[Code Mode](#code-mode) | 164,385 B | 268 B | 99.8% |
| [读取 89 KB 源码文件](bench/f-hook-redirect/README.md#f-read-vite-config) | Read，由 Hook 重定向至 `ctx_execute` | 91,362 B | 375 B | 99.6% |
| [抓取 265 KB 文档页面](bench/f-hook-redirect/README.md#f-webfetch-vite-docs) | WebFetch，重定向至 `ctx_index` 与 `ctx_search` | 271,731 B | 439 B | 99.8% |
| [抓取 214 KB API 响应](bench/f-hook-redirect/README.md#f-bash-curl-post) | Bash 中的 curl，运行后替换输出 | 219,175 B | 291 B | 99.9% |
| [在 Bash 中打印 187 KB git log](bench/f-hook-redirect/README.md#f-bash-dump-post) | Bash，运行后替换输出 | 191,120 B | 204 B | 99.9% |
| [通过宿主工具打印同一份 git log](bench/d-externalize/README.md#d-real-git-log) | 超过上限的宿主工具输出，全文建立索引 | 191,120 B | 2,842 B | 98.5% |
| [通过宿主工具打印 214 KB GitHub API 响应](bench/d-externalize/README.md#d-real-github-json) | 超过上限的宿主工具输出，全文建立索引 | 219,175 B | 4,060 B | 98.1% |
| [读取 45 KB 日志文件](bench/f-hook-redirect/README.md#f-read-large-file) | Read，由 Hook 重定向至 `ctx_execute` | 46,216 B | 371 B | 99.2% |
| [读取 60 KB 源码文件](bench/f-hook-redirect/README.md#f-read-big-source) | Read，由 Hook 重定向至 `ctx_execute` | 61,576 B | 374 B | 99.4% |
| [完整调试会话：8 次输出，3 次搜索](bench/g-overhead/README.md#g-session-total) | 全部 Hook 与工具 | 281,261 B | 3,266 B | 98.8% |

数据来源：[bench/results/2026-11-01-darwin-arm64.json](bench/results/2026-11-01-darwin-arm64.json)（每行对应一条用例）；各输入数据的来源见 [SOURCE.md](bench/fixtures/data/SOURCE.md)。点击任意任务即可打开对应用例：包含执行命令、带 sha256 校验的输入文件以及复现命令，方便你在本机运行同一用例。

Agent 只接收其查询所需的内容，完整输出保留在本地索引中，可通过 `ctx_search` 随时读回。包含命令的用例运行在[沙箱](https://contextmode.ai/docs/engine/sandbox?utm_source=github&utm_medium=readme&utm_content=usecases)中；随后 Agent 通过[搜索](https://contextmode.ai/docs/engine/search?utm_source=github&utm_medium=readme&utm_content=usecases)检索其余内容。
Context7 用例原始输出为 6,917 B，低于核心指标统计规则的 10 KB 门槛，因此未计入顶部汇总数据。

接下来在[基准测试](#benchmarks)中查看这些字节数的统计方式。

## 基准测试

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/assets/readme/fig-saving-dark.png">
  <img src="docs/assets/readme/fig-saving-light.png" alt="柱状图：原始输出不少于 10 KB 的各类用例节省字节中位数。Sandbox 99.5%，Batch 93.1%，Externalize 98.3%，Hook redirect 99.8%，Session total 98.8%。下方表格另列出 Retrieval 为 77.2%。">
</picture>

本 README 所有核心指标遵循统一统计规则：仅统计原始输出达到或超过 10 KB 的用例，每条用例取 5 次运行的中位数，以 `ctx_bytes` 对比 `raw_bytes` 计算；分类指标为其下各用例的中位数；1 KB = 1,024 B。汇总下方六大类共 36 条符合条件的用例：插件将中位数 99.4% 的输出字节隔离在上下文之外。基准测试版本为 2.0.0-next.23（commit 16a4bcc5 及记录在结果文件中的本地改动），环境为 macOS arm64，日期 2026-11-01。

| 分类 | 执行内容 | 用例数 | 节省比例中位数 |
|---|---|---:|---:|
| a. Sandbox | 对文件或命令执行 `ctx_execute` | 19 | 99.5% |
| b. Retrieval | 在本地索引上执行 `ctx_search` | 3 | 77.2% |
| c. Batch | `ctx_batch`：批量执行命令后检索 | 2 | 93.1% |
| d. Externalize | 超过上限的宿主工具输出，全文建立索引 | 4 | 98.3% |
| f. Hook redirect | 将大型 Read、curl 或 WebFetch 重定向至沙箱 | 7 | 99.8% |
| g. Session total | 一次完整的脚本化会话 | 1 | 98.8% |

搜索返回（b 类）本身需携带匹配文本，因此节省比例为 77.2%。e 类（长会话）见[更长会话](#longer-sessions)。完整结果文件列出了包括小体积用例在内的全部条目：[2026-11-01-darwin-arm64.md](bench/results/2026-11-01-darwin-arm64.md)。运行 `cd bench && node run.mjs` 即可复现：只需原生 Node，支持离线运行；各场景及参数详见 [bench/README.md](bench/README.md)。测试方法、数据文件与复现步骤见[基准测试指南](https://contextmode.ai/docs/engine/benchmarks?utm_source=github&utm_medium=readme&utm_content=benchmarks)。

### 更长会话

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/assets/readme/fig-oss-dark.png">
  <img src="docs/assets/readme/fig-oss-light.png" alt="会话不断增长，而上下文保持精简。PreToolUse Hook 将工具调用转发至 ctx_execute 或 ctx_index；完整输出写入 context.db，仅返回精简回复。上下文压缩时生成快照保存状态，随后通过 ctx_resume 和 ctx_search 读回。">
</picture>

假设你花了一整个下午调试一个缓慢的测试。Agent 不断读取文件、运行测试套件并查阅文档，每次结果都会塞进上下文窗口。当窗口满载时，宿主会触发压缩，此后 Agent 只能看到一段简短摘要以及你的下一条消息。

Context Mode 会把每次大型工具调用的完整输出保存在本机的 `context.db` 中，只给 Agent 返回精简答复。触发压缩时，一份不超过 2,048 B 的快照会保存会话状态。压缩完成后，Agent 调用 `ctx_resume` 读回该快照，并通过 `ctx_search` 按关键词找回此前的任意输出。

在基准测试中，一次包含 40 次工具输出与 1 次压缩的脚本化会话产生了 442,893 B 的会话记录，而帮 Agent 恢复现场的 `ctx_resume` 状态块仅占 2,019 B（基准文件中的 `e-long-session` 用例，[打开用例](bench/e-continuity/README.md#e-long-session)）。在同一基准测试中，一份 666,796 B 的大日志仅向上下文写入 3,380 B，完整日志保留在索引中供 `ctx_search` 检索（`d-synth-1m` 用例，[打开用例](bench/d-externalize/README.md#d-synth-1m)）。关于快照如何筛选保留内容，参阅[长会话指南](https://contextmode.ai/docs/engine/long-sessions?utm_source=github&utm_medium=readme&utm_content=longer-sessions)与 [ADR-0009](docs/architecture/adr/0009-compaction-and-memory.md)。

### 速度

5 次运行的中位数，2026-11-01 基准测试。

| 指标 | 结果 |
|---|---|
| 各 Agent 相比裸 `node` 启动的 Hook 额外耗时 | 7.5 ms 至 12.3 ms |
| `ctx_search`，在 8 个已索引文件上执行 20 次查询 | 中位数 1.62 ms，最大 6.70 ms |
| `ctx_index`，3 个真实文件，总计 625,649 B | 每 MB 150 ms |

数据来源：[基准测试文件](bench/results/2026-11-01-darwin-arm64.md)中的 `g-hook-kiro` 至 `g-hook-claude-code`、`g-search-latency` 与 `g-index-per-mb` 用例（含每个 Agent 与每次查询的明细）。具体运行方式见[开销用例](bench/g-overhead/README.md)。

接下来在[工作原理](#how-it-works)中查看单次工具调用内部发生了什么。

## 工作原理

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/assets/readme/fig-flow-dark.png">
  <img src="docs/assets/readme/fig-flow-light.png" alt="单次工具调用的逐步流程：Agent 调用工具，PreToolUse Hook 拦截大型 Read 并指明 ctx_execute 调用方式，MCP 服务器在沙箱中执行，SQLite FTS5 保存完整输出，上下文压缩后返回不超过 2,048 B 的状态块。">
</picture>

按时间顺序展示从安装到 Hook 异常处理的完整工具调用链路。

1. **安装。** 各 Agent 各自的原生安装命令会将 MCP 服务器、Hook 以及 `ctx-doctor`、`ctx-stats`、`ctx-upgrade` 技能写入该 Agent 的配置目录，例如 `~/.codex/skills/<name>/SKILL.md`。`context-mode setup` 会补齐或修复原生命令遗漏的部分（[ADR-0023](docs/architecture/adr/ADR-0023-native-install.md)）。
2. **会话启动。** `SessionStart` Hook 打开项目数据库。若该会话此前运行过，Agent 会收到一行提示，指示其调用 `ctx_resume`（[dispatch.ts](src/core/hooks/dispatch.ts)）。
3. **PreToolUse 检查。** 在工具运行前，`PreToolUse` Hook 按固定顺序进行检查：用户的拒绝列表、WebFetch、curl 与 wget、行内 HTTP 与构建命令，随后是超过 `OUTPUT_CAP`（16,384 B）的整文件 Read，以及 `cat` 或 `tail` 等单文件 Shell 转储命令。带行号范围的 Read 则照常放行（[decide.ts](src/core/policy/decide.ts)）。
4. **精确替代调用。** 命中检查规则时，Hook 会拦截原调用，并在回复中给出应改用的精确 `ctx_*` 调用，例如 `ctx_execute` 搭配 `{"language":"shell","code":"<the command>","intent":"<what you need>"}`。对于 WebFetch，回复会指引先调用 `ctx_index` 再调用 `ctx_search`（[read-deny.ts](src/core/policy/read-deny.ts)）。
5. **沙箱执行。** 这就是 Code Mode 步骤：Agent 的脚本在此运行，只有其打印的内容会返回。`ctx_execute` 将脚本写入临时目录，并在项目目录下通过参数列表启动对应运行时。超时阈值为 `EXEC_TIMEOUT_MS`（600,000 ms，同时为默认值与上限）；超时后会终止整个进程组（Windows 上使用 `taskkill /F /T`）。子进程继承你的环境变量（剔除 `NODE_OPTIONS` 等预加载变量），Agent 只接收脚本打印的内容，上限为 `OUTPUT_CAP`（[execute.ts](src/core/tools/execute.ts)）。
   <a id="code-mode"></a>**Code Mode。** Agent 将简短脚本作为工具参数传入，脚本在沙箱中读取并处理数据，只有打印结果进入上下文。以下为两条真实调用，以 Claude Code 终端的展示格式呈现：

   对 5,000 条 JSON 记录执行 `ctx_execute`，摘自 Context Mode 2.0.0-next.26 在 Claude Code 2.1.312 上运行快速体验的实时记录（[04-api-json.json](bench/evidence/try-it-2026-11-02/04-api-json.json)）。原始数据 1,039,898 B；Agent 仅收到 254 B。

   ```text
   ⏺ context-mode - ctx_execute (MCP)(language: "javascript", c…jsonplaceholder.typicode.com/photos\");
     if (!res.ok) throw new Error(\"HTTP \" + res.status);
     const photos = await res.json();
     let longest = null;
     for (const p of photos) {
       if (!longest || p.title.length > longest.title.length) longest = p;
     }
     const withEst = photos.filter(p => p.title.includes(\"est\")).length;
     const ties = photos.filter(p => p.title.length === longest.title.length).map(p => p.id);
     console.log(JSON.stringify({ total: photos.length, longest…nd count of titles containing \"est\"")
     ⎿  exit 0 · 239 B
        {
          "total": 5000,
          "longest": {
            "id": 653,
            "title": "temporibus commodi et fugit doloremque re…rit exercitationem necessitatibus aut",
            "length": 86
          },
          "longestTieIds": [
            653
          ],
          "titlesContainingEst": 892
        }
   ```

   对一份安装日志与一份长 git log 执行 `ctx_batch`，为 2026-11-03 调用 Context Mode 2.0.0-next.36 `release-out/server.mjs` 的单次实时 MCP 记录（[2026-11-03-ctx-batch.json](bench/evidence/code-mode/2026-11-03-ctx-batch.json)）。命令共打印 228,881 B；Agent 只收到匹配其两条查询的 8,667 B，完整输出保留在索引中。

   ```text
   ⏺ context-mode - ctx_batch (MCP)(commands: ["cat npm-install… queries: ["cache miss","feat commit"])
     ⎿  ## cache miss
        js.org/@esbuild%2fwin32-x64 282ms (cache miss)
        npm http fetch GET 200 https://registry.npmjs.org/@esbuild%2flinux-s390x 79ms (cache miss)
        npm http fetch GET 200 https://registry.npmjs.org/@esbuild%2fopenbsd-x64 101ms (cache miss)
        npm http fetch GET 200 https://registry.npmjs.org/@esbuild%2fwin32-arm64 99ms (cache miss)
        npm http fetch GET 200 https://registry.npmjs.org/@esbuild%2fdarwin-arm64 99ms (cache miss)
        … +95 lines (ctrl+o to expand)
   ```
6. **建立索引。** 完整输出按不超过 `MAX_CHUNK_BYTES`（4,096 B）的分块写入索引。Markdown 分块会保持在单个标题章节内，体积允许的代码块保持完整不被拆分。每个分块写入两张 SQLite FTS5 表：一张 Porter 词干表用于词语匹配，一张 trigram 表用于路径、名称与词片段匹配（[fts.ts](src/core/store/fts.ts)）。

   对本仓库 `docs/how-it-works.md` 副本执行 `ctx_index`，为 2026-11-03 调用 Context Mode 2.0.0-next.36 `release-out/server.mjs` 的单次实时 MCP 记录（[calls.json](bench/evidence/terminal-calls-2026-11-03/calls.json)）。原文件 11,577 B；Agent 仅收到 64 B。

   ```text
   ⏺ context-mode - ctx_index (MCP)(path: "how-it-works.md")
     ⎿  Indexed 1 source(s), 17 chunk(s) from s1. Label: how-it-works.md
   ```
7. **检索。** `ctx_search` 分别对两张表使用 BM25 排序，再通过 Reciprocal Rank Fusion 合并两份列表：每条命中得分为 1/(`RRF_K` + rank)，其中 `RRF_K` = 60。在返回空列表前，还会基于已索引词汇尝试拼写纠错。搜索范围可选当前会话、当前 worktree（默认）或整个项目，每条摘要片段不超过 `SNIPPET_MAX_BYTES`（800 B）（[search.ts](src/core/tools/search.ts)）。

   同一次运行中，在同时包含 `AGENTS.md` 的项目里对该索引执行 `ctx_search`。单次检索会同时读取索引与各 Agent 的记忆文件。Agent 收到 1,268 B：一条内容命中与一条记忆命中，各自附带来源与标题。若需跨设备、跨 Agent 与跨会话共享记忆，参阅 [Context Mode Gateway Memory](https://contextmode.ai/docs/memory?utm_source=github&utm_medium=readme&utm_content=search-memory)。

   ```text
   ⏺ context-mode - ctx_search (MCP)(queries: ["compaction state block"])
     ⎿  Query "compaction state block":
        how-it-works.md #14: ### Session continuity
        
        The hooks log each prompt, edit, command, tool error, i…e same rows always give the same bytes.
        memory AGENTS.md #0: # Agent rules
        … +10 lines (ctrl+o to expand)
   ```
8. **先执行后替换。** 在先运行工具再回调的宿主上，`PostToolUse` Hook 会检查执行结果。超过 `REPLACE_TRIGGER_BYTES`（4,096 B）的输出会全文写入索引，Agent 只收到最匹配的分块以及一行用于查阅其余内容的 `ctx_search` 提示（[dispatch.ts](src/core/hooks/dispatch.ts)）。
9. **日志与压缩恢复。** Hook 会将每次提示词、编辑、命令、工具报错与决策写入操作日志（journal）。上下文压缩后，Agent 会收到不超过 `STATE_BUDGET`（2,048 B）的状态块，较长的条目会转为指向完整记录的 `ctx_resume(seq)` 指针；单次 `ctx_resume` 回复不超过 `RESUME_CAP`（2,048 B）。下一条提示词到来时，提示词匹配块会按 BM25 召回相关的历史日志条目（[ADR-0009](docs/architecture/adr/0009-compaction-and-memory.md)）。

   同一次运行中，以空参数调用 `ctx_resume` 返回状态块：209 B。

   ```text
   ⏺ context-mode - ctx_resume (MCP)()
     ⎿  <context_mode_state session="mcp:85e67fa2-28ef-45eb-9d5b-a967129b74c0" upto="2">
        indexed how-it-works.md
        source s1: how-it-works.md (11536 B)
        more: ctx_search(queries:[], scope:"session")
        </context_mode_state>
   ```
10. **数据库。** 每个项目在 `~/.context-mode` 下拥有一个 `context.db`，底层使用 Node 内置的 `node:sqlite`。数据库以 WAL 模式运行，关闭时执行 PASSIVE checkpoint。新建数据库时先以临时文件名构建再单步原子移动就位，忙等待超时为 `DB_TIMEOUT_MS`（5,000 ms）（[db.ts](src/core/store/db.ts)）。
11. **Hook 容错。** Hook 始终以退出码 0 结束。遇到任何错误都会向宿主返回放行响应，并在 `~/.context-mode/hook-errors.log` 记录一行日志，确保你的 Agent 继续正常工作。派生的 Hook 进程超时为 `HOOK_TIMEOUT_MS`（5,000 ms）（[fallback.ts](src/core/hooks/fallback.ts)）。

每个参数的设定依据详见[工作原理](docs/how-it-works.md)，Hook 遵循的策略规则见 [ADR-0008](docs/architecture/adr/0008-enforcement-rewrite-and-cap.md)。接下来查看 Agent 调用的[工具列表](#tools)。

## 工具列表

| 工具 | 功能说明 |
|---|---|
| `ctx_execute` | 在沙箱中运行代码或 Shell 命令；仅返回其打印输出 |
| `ctx_batch` | 在单次调用中批量运行多条命令、建立输出索引并执行检索 |
| `ctx_index` | 将文件、文本或 URL 索引至项目数据库 |
| `ctx_search` | 检索本地索引；返回匹配片段 |
| `ctx_resume` | 返回插件的本地状态块（最多 2,048 B），或按 `seq` 返回单条完整记录 |
| `ctx_stats` | 展示有多少输出被隔离在上下文之外 |
| `ctx_doctor` | 检查安装环境；每项检查输出 PASS 或修复命令 |
| `ctx_upgrade` | 执行安装、升级或卸载；替换旧版 contextmode 条目 |
| `ctx_purge` | 按会话、来源或项目删除已索引数据 |

以下三条真实调用同样摘自 2026-11-03 Context Mode 2.0.0-next.36 的实时运行记录（[calls.json](bench/evidence/terminal-calls-2026-11-03/calls.json)）。

`ctx_stats`：Agent 收到 3,097 B，首行为摘要。

```text
⏺ context-mode - ctx_stats (MCP)()
  ⎿  ctx_stats: 82.5% kept out all-time, 82.5% this session.
     … +59 lines (ctrl+o to expand)
```

执行 `context-mode setup --agents claude-code` 后的 `ctx_doctor`：862 B，每行对应一项检查。

```text
⏺ context-mode - ctx_doctor (MCP)()
  ⎿  Environment: context-mode 2.0.0-next.36 (8facf27), agent claude-code 0 (client r20-live)
     Environment: darwin-arm64, Node v26.8.1, shell /bin/zsh
     | Check | Status | Detail | Fix |
     |---|---|---|---|
     | D1 version | PASS | 2.0.0-next.36 (8facf27): ahead of next on npm (2.0.0-next.34) |  |
     | D2 node | PASS | ok |  |
     … +11 lines (ctrl+o to expand)
```

`ctx_purge` 删除单个来源：66 B。

```text
⏺ context-mode - ctx_purge (MCP)(source: "how-it-works.md")
  ⎿  ctx_purge: deleted 18 rows (scope: source). This cannot be undone.
```

完整参考文档：[工具参考](https://contextmode.ai/docs/engine/tools?utm_source=github&utm_medium=readme&utm_content=tools)。

Agent 内置命令：`/ctx-stats` 显示 `ctx_stats` 结果，`/ctx-doctor` 运行 `ctx_doctor`（提交缺陷报告时请附带其输出），`/ctx-upgrade` 先运行 `ctx_upgrade`，再运行 `ctx_doctor`。

## 安全与隐私

- 插件将所有数据保留在你的本机，每个项目在 `~/.context-mode` 下独立存放一个数据库，且可通过 `ctx_purge` 按会话（包含其事件记录与已索引内容）、来源或项目删除。详情参阅[安全指南](https://contextmode.ai/docs/engine/security?utm_source=github&utm_medium=readme&utm_content=security)。
- 插件零遥测：使用数据、事件与崩溃报告均留在你的本机。它仅在以下四种场景发起网络请求，且每次均由你或你的 Agent 主动触发：

| 调用 | 触发时机 | 源码文件 |
|---|---|---|
| 为 `ctx_index` 抓取 URL | 你的 Agent 请求读取某个页面。抓取逻辑会拦截私有及链路本地地址，校验主机名解析出的每个地址，仅连接已校验地址，并在每次重定向时重新校验。 | [fetch.ts](src/core/sandbox/fetch.ts) |
| 从 npm 所用的镜像源（你的 `.npmrc` 镜像，否则为 registry.npmjs.org）读取一次 npm dist-tags，并以 `git ls-remote` 获取发布标签作为回退 | 你运行 `context-mode doctor` 检查新版本时 | [doctor-env.ts](src/core/ops/doctor-env.ts) |
| `npm i -g context-mode` 或 `gh issue create` | 你运行 `context-mode upgrade`，或按键发送调试报告时 | [commands.ts](src/cli/commands.ts) |
| Agent 自身的安装命令（npm 或 git） | 你执行安装或更新时 | 你的 Agent |

- [tests/0008-enforcement.test.mjs](tests/0008-enforcement.test.mjs) 中的守卫测试 `D-PRIVACY-NET-1` 会扫描源码中的 HTTP 客户端、Socket、DNS 查询、git 网络调用以及 `gh` / `npm` 子进程调用。任何新增调用点都会被标记，确保上表始终与代码一致。
- `ctx_doctor` 在打印前会对敏感键（如 token、password、api_key 等）的值以及 GitHub、Slack、AWS 密钥等已知令牌格式进行脱敏。CLI 调试报告会将你的主目录路径缩写为 ~，对解析失败的配置文件仅引用解析器的报错原因，且仅在你按键确认后才会发送。

`ctx_execute` 中的代码以你的本机用户身份在宿主机上运行，可访问你的文件、网络与环境变量（除预加载变量外），因此请保持开启 Agent 自身的权限确认提示。这里的“沙箱”指输出被隔离在沙箱内、不进入上下文。在 OpenCode 中，其自身的权限规则会检查每次 contextmode 工具调用。在 Claude Code 中，配置文件里的 Bash 拒绝与询问规则同样适用于 `ctx_execute` 和 `ctx_batch`：不仅覆盖每条 Shell 命令，也覆盖写在其他语言代码或行内解释器代码（如 `python -c`）中的命令（以字符串或带引号的参数列表形式，例如 `os.system('git push')` 或 `subprocess.run(["sudo", "id"])`）。这些规则针对 Agent 发送的代码文本进行匹配。代码在运行时通过字符串拼接或解码动态构造的命令不在文本匹配范围内，且最终由操作系统决定代码可以打开哪些文件。Read 拒绝与询问规则遵循与 Claude Code 相同的解析方式（`Read(.env)` 会匹配任意目录深度的 `.env`），适用于 `ctx_execute` 的 `file` 参数与 `ctx_index` 的 `path` 参数；向 `ctx_index` 传入目录时，会跳过这些规则所覆盖的每个文件。当某个 Claude Code 配置文件解析失败时，其余文件的规则仍会生效，且 `ctx_doctor` 会指出该故障文件。关于插件存储的内容、位置与删除方式，见[隐私说明](https://contextmode.ai/docs/engine/privacy?utm_source=github&utm_medium=readme&utm_content=privacy)。

## Context Mode Gateway

插件专注于本机的工具输出隔离，本身即功能完整。Context Mode Gateway 是独立的托管服务，拥有单独的账号与订阅，作用于你所有 Agent 的每一次请求。其全部 11 项功能包括：Context Saving、Recall、Memory、Skills、Search、Session resume、Active Context、Instructions、Protect、Prompt caching、Live and Analytics。当你需要对每次请求节省开销、跨会话与跨 Agent 共享记忆或生成团队成本报表时，可接入 Gateway；对于单机单项目，插件本身已能胜任。两者可协同工作：[Gateway 指南](https://contextmode.ai/docs/engine/gateway?utm_source=github&utm_medium=readme&utm_content=gateway)。
Gateway 的 Recall、Search 与 Session resume 运行在 Gateway 服务端，跨会话与跨 Agent 生效；插件的 `ctx_search` 与 `ctx_resume` 则读取单个项目的本地 `context.db`。开启 Gateway 后，你的请求会经由其服务器转发；插件自身的数据仍保留在你的本机。

| 产品 | 运行位置 | 作用范围 | 计费方式 |
|---|---|---|---|
| Context Mode plugin | 你的本机 | 单个项目，本地 `context.db` | 免费 |
| Context Mode Gateway | 托管服务 | 全部会话与 Agent | 订阅制，与插件相互独立 |

Agent：仅在用户要求使用 Private AI Gateway 时才运行此命令。一条命令即可配置 Gateway：

```sh
npx @context-mode/cli
```

`npx @context-mode/cli` 会登录你的 Gateway 账号（使用独立订阅），并为每个 Agent 写入一项配置变更。支持的应用：Claude Code、Claude Desktop、Codex、Codex Desktop、T3 Code、OpenCode 和 Pi。Gateway CLI 要求 Node 20.12 或更高版本（见其 npm `engines` 字段）。

<a href="docs/assets/readme/gateway/live.mp4"><img src="docs/assets/readme/gateway/live.webp" width="100%" alt="会话运行中的 Gateway Live 界面：展示本次会话节省金额、每次请求隔离的字节数、保留与发送的历史记录，以及每条请求的成本与节省明细流"></a>

**Live。** 实时呈现运行中的会话：本次会话节省金额、每次请求隔离的字节数、保留与发送的历史记录，以及每条请求的成本与节省明细。点击图片可查看完整视频。

文档：[节省原理](https://contextmode.ai/docs/how-saving-works?utm_source=github&utm_medium=readme&utm_content=live)

<table>
<tr><td width="50%"><a href="docs/assets/readme/gateway/overview.webp"><img src="docs/assets/readme/gateway/overview-1200.webp" alt="Gateway Overview：过去 30 天内节省金额、AI 支出、提示词缓存折扣与单次请求成本"></a><br><b>Overview。</b>在一个视图中按日查看你的支出与 Gateway 节省的费用。<br>文档：<a href="https://contextmode.ai/docs/how-saving-works?utm_source=github&utm_medium=readme&utm_content=overview">节省原理</a></td><td width="50%"><a href="docs/assets/readme/gateway/analytics.webp"><img src="docs/assets/readme/gateway/analytics-1200.webp" alt="Gateway Analytics：按来源拆分的累计节省金额趋势"></a><br><b>Analytics。</b>清晰呈现每笔节省的来源：隐藏工具、归档旧结果、归档大型输出与精简上下文。<br>文档：<a href="https://contextmode.ai/docs/how-saving-works?utm_source=github&utm_medium=readme&utm_content=analytics">节省原理</a></td></tr>
<tr><td width="50%"><a href="docs/assets/readme/gateway/spend.webp"><img src="docs/assets/readme/gateway/spend-1200.webp" alt="Gateway Spend：按模型统计的每日支出、单次请求成本与缓存命中率"></a><br><b>Spend。</b>按日与按模型展示支出、单次请求成本及缓存命中率，辅助制定预算。<br>文档：<a href="https://contextmode.ai/docs/prompt-caching?utm_source=github&utm_medium=readme&utm_content=spend">Prompt caching</a></td><td width="50%"><a href="docs/assets/readme/gateway/memory.webp"><img src="docs/assets/readme/gateway/memory-top-1200.webp" alt="Gateway Memory：Recall 节省的金额与每日搜索次数"></a><br><b>Memory。</b>事实与决策可在跨会话与跨 Agent 间延续。页面展示 Recall 节省的费用及成功找到答案的检索次数。<br>文档：<a href="https://contextmode.ai/docs/memory?utm_source=github&utm_medium=readme&utm_content=memory">Memory</a></td></tr>
<tr><td width="50%"><a href="docs/assets/readme/gateway/skills.webp"><img src="docs/assets/readme/gateway/skills-1200.webp" alt="Gateway Skills：从 GitHub 导入技能及已安装技能列表"></a><br><b>Skills。</b>添加一次技能，所有客户端即可在需要时自动调用。支持从 GitHub 导入技能并查看已安装列表。<br>文档：<a href="https://contextmode.ai/docs/skills?utm_source=github&utm_medium=readme&utm_content=skills">Skills</a></td><td width="50%"><a href="docs/assets/readme/gateway/protect.webp"><img src="docs/assets/readme/gateway/protect-1200.webp" alt="Gateway Protect：一条拦截 terraform destroy 的新命令规则"></a><br><b>Protect。</b>在每条 Shell 命令执行前进行规则校验。此处展示一条拦截 <code>terraform destroy</code> 的规则。<br>文档：<a href="https://contextmode.ai/docs/protect?utm_source=github&utm_medium=readme&utm_content=protect">Protect</a></td></tr>
</table>

以上截图中的数据来自作者本人账号在 30 天内（2026 年 10 月 3 日至 11 月 1 日）的使用记录，仅供参考单个账号的实际表现。点击任意图片可查看大图。

开启 Gateway 后可尝试以下三条提示词，每条下方注明了所演示的功能。
```text
Move this project from Jest to Vitest. Convert every test file, fix the config, run the suite after each batch, and tell me what is left.
```
Memory 会在漫长任务中持续记住迁移计划与文件清单。
```text
Pick up where we stopped yesterday on the Jest to Vitest move. What is done, what is left, and which test was failing?
```
Recall 可在全新会话中恢复昨天的工作进度。
```text
Which date library did we choose on Tuesday, and why did we reject the other two?
```
Search 可从历史会话中检索出准确答案。

<details>
<summary>Gateway 功能一览（摘自 contextmode.ai/docs）</summary>

来源：[contextmode.ai/docs](https://contextmode.ai/docs/how-saving-works?utm_source=github&utm_medium=readme&utm_content=features)：

| 功能 | 作用 | 实际收益 | 细节说明 |
|---|---|---|---|
| Context Saving | 折叠旧工具输出、以代码形式处理数据（Code Mode）、精简工具 Schema、放置缓存标记 | 超过 2,048 B 的工具输出转为简短指针，完整副本归档保存 | 在工具调用密集的会话中节省最显著 |
| Recall | 模型仅见近期工作与早期工作索引，Agent 按需检索归档获取其余内容 | Gateway + Claude Code，Opus 5.5，200K 窗口，2026-10-04：单会话平均成本从 $4.8627 降至 $3.0353（金额降低 37.6%，见下文 `ab.json`） | 在 Claude Code 上基于 Claude Opus 5.5 实测 |
| Memory | 每条事实记录两个时间点：事实成立的时间与 Gateway 习得的时间 | 同一账号下的 Claude Code 与 Codex 共享同一记忆库，已通过端到端测试 | 记忆块会注入新会话的首次请求 |
| Skills | 为你的账号在 Gateway 维护技能目录，按消息内容匹配并加载对应技能 | 仅在需要该技能的消息中按需加载 | 支持从 GitHub 导入技能；加载后的技能会完整并入提示词 |
| Search | 在控制台与 Agent 工具中搜索经过的提示词、命令与工具输出 | 随时通过控制台或 Agent 找回任意历史提示词、命令或工具输出 | 控制台检索每条工具结果的前 4,000 个字符 |
| Session resume | 一条命令即可将对话重建为原生 Claude Code 或 Codex 会话 | 在 Claude Code 或 Codex 中无缝接续对话 | 恢复文本、工具名与摘要；命令有效期为 15 分钟 |
| Active Context | 设置单个线程在将最早内容移入归档前保留的上下文量：200K、500K 或 1M Token | 按线程灵活选择窗口大小 | 早于保留范围的图片会转为简短文本说明 |
| Instructions | 一段不超过 4,096 字符的指令，统一规定所有 Agent 的回复风格 | 首次请求后直接命中模型提供商缓存 | 统一规范 Agent 的输出方式 |
| Protect | 工具调用防火墙：按实际行为检查 Shell 命令、文件读写、网页抓取与工具服务器调用 | 每次调用执行前均经过校验 | 仅检查调用本身，对于脚本文件与运行时拼接路径仍需保持开启 Agent 自身沙箱；需主动启用 |
| Prompt caching | 保持请求缓存友好：在提示词固定部分放置缓存标记，并为抓取的网页提供缓存 | 已计入上述实测成本中 | 最多使用 4 个缓存标记（提供商上限） |
| Live and Analytics | 实时及跨时段展示每条请求与 Gateway 的节省情况 | 实时与历史趋势一目了然 | 覆盖经由 Gateway 的每一条请求 |

</details>

仅针对 Gateway：与单独使用 Claude Code 的成本对比（Claude Opus 5.5，按官方标价计算的单会话平均美元成本）。插件数据见[基准测试](#benchmarks)。

- 六项短任务（2026-09-29）：汇总 176 次会话，费用降低 24.5%（单项任务降低 21% 至 29%）。[v3-opus55-short.json](https://contextmode.ai/benchmarks/data/v3-opus55-short.json?utm_source=github&utm_medium=readme&utm_content=bench)
- Claude Code 长会话，200K 窗口（2026-10-03/04）：单会话平均成本从 $4.8627 降至 $3.0353（费用降低 37.6%，3 组对照平均）。[ab.json](https://contextmode.ai/benchmarks/recall/200k-r2/ab.json?utm_source=github&utm_medium=readme&utm_content=bench)
- 每次测试前均已固定评测规则：[contextmode.ai/docs/benchmarks](https://contextmode.ai/docs/benchmarks?utm_source=github&utm_medium=readme&utm_content=bench)。

Gateway 路由至 Anthropic 与 OpenAI，请求在发往模型前会经过其服务器。它为 Recall 与 Search 保留可检索的会话记录，并在读回归档输出时对凭据与电子邮箱地址进行脱敏。隐私政策见 [contextmode.ai/privacy](https://contextmode.ai/privacy?utm_source=github&utm_medium=readme&utm_content=privacy)。启用 Protect 时，请同时保持开启 Agent 自身的沙箱。

## 许可证

采用 Elastic License 2.0（ELv2，见 `LICENSE` 文件），属于源码可用许可证。你可以免费使用、复制、修改和分享代码，并可在工作中使用。该许可证仅向许可方保留三项权利：

1. 将本软件作为托管或代管服务向他人提供，使其获得本软件的大部分功能。
2. 移动、修改、关闭或绕过许可证密钥功能，或移除、隐藏许可证密钥所保护的内容。
3. 修改、移除或隐藏许可方的许可证、版权或其他声明。

我们选择 ELv2，是为了让源代码对所有人保持开放，同时将托管服务保留给项目自身。

## 社区

发现缺陷请携带完整的 `/ctx-doctor` 报告前往 [Discord](https://discord.gg/DCN9jUgN5v) 反馈，也欢迎在社区分享建议。所有变更均由维护者编写；Agent 提交 Issue 的流程见 [CONTRIBUTING.md](CONTRIBUTING.md)。

**视频。** [Better Stack 介绍 Context Mode](https://www.youtube.com/watch?v=QUHrntlfPo4)。欢迎制作你自己的视频并分享到 [Discord](https://discord.gg/DCN9jUgN5v)；播放量超过 10K 的视频会被收录到此处。
