# claude-code-best-practice
从 vibe coding 到智能体工程——实践让 Claude 臻于完美

![由 Claude Code 更新](https://img.shields.io/badge/updated_with_Claude_Code-Dec%2020%2C%202026%208%3A31%20AM%20PKT-white?style=flat&labelColor=555) <a href="https://github.com/shanraisshan/claude-code-best-practice/stargazers"><img src="https://img.shields.io/github/stars/shanraisshan/claude-code-best-practice?style=flat&label=%E2%98%85&labelColor=555&color=white" alt="GitHub Star 数"></a><br>

[![最佳实践](!/tags/best-practice.svg)](best-practice/) [![已实现](!/tags/implemented.svg)](implementation/) [![编排工作流](!/tags/orchestration-workflow.svg)](orchestration-workflow/orchestration-workflow.md) [![Claude](!/tags/claude.svg)](https://code.claude.com/docs) [![Boris](!/tags/boris-cherny.svg)](#-tips-and-tricks) [![社区](!/tags/community.svg)](#-subscribe) ![点击下方徽章可查看真实来源](!/tags/click-badges.svg)<br>
<img src="!/tags/a.svg" height="14"> = 代理（Agents） · <img src="!/tags/c.svg" height="14"> = 命令（Commands） · <img src="!/tags/s.svg" height="14"> = 技能（Skills）

<p align="center">
  <img src="!/claude-jumping.svg" alt="Claude Code 吉祥物跳跃" width="120" height="100"><br>
  <a href="https://github.com/trending"><img src="!/root/github-trending-day.svg" alt="GitHub Trending 当日第一仓库"></a>
</p>

<p align="center">
  <img src="!/root/supported-label.svg" alt="赞助方：" height="34">&nbsp;&nbsp;<a href="https://disrupt.com/?utm_source=github&utm_campaign=shayan_claude_code_best_practice"><img src="!/root/supported-disrupt.svg" alt="Disrupt.com — Ventures Reimagined" height="34"></a>&nbsp;&nbsp;<a href="https://www.articos.com/?utm_source=github&utm_medium=sponsorship&utm_campaign=shayan_claude_code_best_practice"><img src="!/root/supported-articos.svg" alt="Articos — Synthetic user research" height="34"></a>
</p>

<p align="center">
  <img src="!/root/boris-slider.gif" alt="Boris Cherny 谈 Claude Code" width="600"><br>
  Boris Cherny 在 X 上（<a href="https://x.com/bcherny/status/2007179832300581177">推文 1</a> · <a href="https://x.com/bcherny/status/2017742741636321619">推文 2</a> · <a href="https://x.com/bcherny/status/2021699851499798911">推文 3</a>）
</p>

> [!TIP]
> 访问 [**使用方法**](#how-to-use) 章节，充分利用本仓库。

## 🧠 概念

| 特性 | 位置 | 说明 |
|---------|----------|-------------|
| <img src="!/tags/a.svg" height="14"> [**子代理（Subagents）**](https://code.claude.com/docs/en/sub-agents) | `.claude/agents/<name>.md` | [![最佳实践](!/tags/best-practice.svg)](best-practice/claude-subagents.md) [![已实现](!/tags/implemented.svg)](implementation/claude-subagents-implementation.md) |
| <img src="!/tags/c.svg" height="14"> [**命令（Commands）**](https://code.claude.com/docs/en/commands) | `.claude/commands/<name>.md` | [![最佳实践](!/tags/best-practice.svg)](best-practice/claude-commands.md) [![已实现](!/tags/implemented.svg)](implementation/claude-commands-implementation.md) |
| <img src="!/tags/s.svg" height="14"> [**技能（Skills）**](https://code.claude.com/docs/en/skills) | `.claude/skills/<name>/SKILL.md` | [![最佳实践](!/tags/best-practice.svg)](best-practice/claude-skills.md) [![已实现](!/tags/implemented.svg)](implementation/claude-skills-implementation.md) [官方 Skills](https://github.com/anthropics/skills/tree/main/skills) · [Monorepo 中的 Skills](reports/claude-skills-for-larger-mono-repos.md) |
| [**工作流（Workflows）**](https://code.claude.com/docs/en/common-workflows) | [`.claude/commands/weather-orchestrator.md`](.claude/commands/weather-orchestrator.md) | [![编排工作流](!/tags/orchestration-workflow.svg)](orchestration-workflow/orchestration-workflow.md) |
| [**钩子（Hooks）**](https://code.claude.com/docs/en/hooks) | `.claude/hooks/` | [![最佳实践](!/tags/best-practice.svg)](https://github.com/shanraisshan/claude-code-hooks) [![已实现](!/tags/implemented.svg)](https://github.com/shanraisshan/claude-code-hooks) [指南](https://code.claude.com/docs/en/hooks-guide) |
| [**MCP Servers**](https://code.claude.com/docs/en/mcp) | `.claude/settings.json`, `.mcp.json` | [![最佳实践](!/tags/best-practice.svg)](best-practice/claude-mcp.md) [![已实现](!/tags/implemented.svg)](.mcp.json) |
| [**插件（Plugins）**](https://code.claude.com/docs/en/plugins/overview) | 可分发包 | [Marketplaces](https://code.claude.com/docs/en/plugins/anthropic-marketplaces) · [创建 Marketplace](https://code.claude.com/docs/en/plugins/create-marketplace) · [Mods](https://code.claude.com/docs/en/plugins/mods/overview) |
| [**设置（Settings）**](https://code.claude.com/docs/en/settings) | `.claude/settings.json` | [![最佳实践](!/tags/best-practice.svg)](best-practice/claude-settings.md) [![已实现](!/tags/implemented.svg)](.claude/settings.json) · [权限](https://code.claude.com/docs/en/permissions) · [模型配置](https://code.claude.com/docs/en/model-config) · [输出风格](https://code.claude.com/docs/en/output-styles) · [沙箱](https://code.claude.com/docs/en/sandboxing) · [快捷键](https://code.claude.com/docs/en/keybindings) · [Auto Mode 配置](https://code.claude.com/docs/en/auto-mode-config) |
| [**状态栏（Status Line）**](https://code.claude.com/docs/en/statusline) | `.claude/settings.json` | [![最佳实践](!/tags/best-practice.svg)](https://github.com/shanraisshan/claude-code-status-line) [![已实现](!/tags/implemented.svg)](.claude/settings.json) |
| [**记忆（Memory）**](https://code.claude.com/docs/en/memory) | `CLAUDE.md`, `AGENTS.md`, `.claude/rules/`, `~/.claude/rules/`, `~/.claude/projects/<project>/memory/` | [![最佳实践](!/tags/best-practice.svg)](best-practice/claude-memory.md) [![已实现](!/tags/implemented.svg)](CLAUDE.md) · [Auto Memory](https://code.claude.com/docs/en/memory) · [Auto Memory 深入解析](reports/claude-agent-memory.md) · [Rules](https://code.claude.com/docs/en/memory#organize-rules-with-claude/rules/) |
| [**检查点（Checkpointing）**](https://code.claude.com/docs/en/checkpointing) | 自动（文件编辑跟踪） |  |
| [**会话（Sessions）**](https://code.claude.com/docs/en/sessions) | `--resume`, `--continue`, `/resume`, `/branch` |  |
| [**上下文窗口（Context Window）**](https://code.claude.com/docs/en/context-window) | `/compact`, `/clear`, `/context` |  |
| [**CLI 启动参数**](https://code.claude.com/docs/en/cli-reference) | `claude [flags]` | [![最佳实践](!/tags/best-practice.svg)](best-practice/claude-cli-startup-flags.md) · [交互模式](https://code.claude.com/docs/en/interactive-mode) · [环境变量](https://code.claude.com/docs/en/env-vars) |
| **AI 术语** | | [![最佳实践](!/tags/best-practice.svg)](https://github.com/shanraisshan/claude-code-codex-cursor-gemini/blob/main/reports/ai-terms.md) |
| [**最佳实践**](https://code.claude.com/docs/en/best-practices) | | [提示词工程](https://github.com/anthropics/prompt-eng-interactive-tutorial) · [扩展 Claude Code](https://code.claude.com/docs/en/features-overview) |
| [**提示词库（Prompt Library）**](https://code.claude.com/docs/en/prompt-library) | |  |

### 🔥 热门

| 特性 | 位置 | 说明 |
|---------|----------|-------------|
| [**Ultrareview**](https://code.claude.com/docs/en/ultrareview) ![beta](!/tags/beta.svg) | `/code-review ultra`, `claude ultrareview [target]` | [任务跟踪](https://code.claude.com/docs/en/ultrareview#track-a-running-review) |
| [**Eval Builder**](https://code.claude.com/docs/en/eval-builder) ![beta](!/tags/beta.svg) | `/eval-builder` |  |
| [**Devcontainers**](https://code.claude.com/docs/en/devcontainer) | `.devcontainer/` |  |
| [**Channels**](https://code.claude.com/docs/en/channels) ![beta](!/tags/beta.svg) | `--channels`，基于插件 | [参考](https://code.claude.com/docs/en/channels-reference) |
| [**No Flicker Mode**](https://code.claude.com/docs/en/fullscreen) ![beta](!/tags/beta.svg) | `/tui fullscreen`, `CLAUDE_CODE_NO_FLICKER=1` | [![最佳实践](!/tags/best-practice.svg)](https://x.com/bcherny/status/2039421575422980329) |
| [**Auto Mode**](https://code.claude.com/docs/en/permission-modes#eliminate-permission-prompts-with-auto-mode) | `--permission-mode auto`, `Shift+Tab` | [![最佳实践](!/tags/best-practice.svg)](https://x.com/claudeai/status/2036503582166393240) [博客](https://claude.com/blog/auto-mode) |
| [**Power-ups**](best-practice/claude-power-ups.md) | `/powerup` | [![最佳实践](!/tags/best-practice.svg)](best-practice/claude-power-ups.md) |
| [**Fast Mode**](https://code.claude.com/docs/en/fast-mode) ![beta](!/tags/beta.svg) | `/fast`, `"fastMode": true` |  |
| [**Advisor**](https://code.claude.com/docs/en/advisor) ![beta](!/tags/beta.svg) | `/advisor`, `advisorModel`, `--advisor` | [博客](https://claude.com/blog/the-advisor-strategy) |
| [**Code Mode**](https://code.claude.com/docs/en/code-mode) ![beta](!/tags/beta.svg) | `CLAUDE_CODE_EXPERIMENTAL_CODE_MODE=1` |  |
| [**Computer Use**](https://code.claude.com/docs/en/computer-use) ![beta](!/tags/beta.svg) | `computer-use` MCP server | [桌面端](https://code.claude.com/docs/en/desktop#let-claude-use-your-computer) |
| [**Agent SDK**](https://code.claude.com/docs/en/agent-sdk/overview) | `npm` / `pip` 包 | [快速开始](https://code.claude.com/docs/en/agent-sdk/quickstart) · [示例](https://github.com/anthropics/claude-agent-sdk-demos) |
| [**Ralph Wiggum Loop**](https://github.com/anthropics/claude-code/tree/main/plugins/ralph-wiggum) | 插件 | [![最佳实践](!/tags/best-practice.svg)](https://github.com/ghuntley/how-to-ralph-wiggum) [![已实现](!/tags/implemented.svg)](https://github.com/shanraisshan/ralph-wiggum-self-evolving-loop) |
| [**Chrome**](https://code.claude.com/docs/en/chrome) | `--chrome`，扩展 | [![最佳实践](!/tags/best-practice.svg)](reports/claude-in-chrome-v-chrome-devtools-mcp.md) |
| [**Claude Code Web**](https://code.claude.com/docs/en/claude-code-on-the-web) ![beta](!/tags/beta.svg) | `claude.ai/code` | [Routines](https://code.claude.com/docs/en/routines) |
| [**Projects**](https://code.claude.com/docs/en/claude-projects) ![beta](!/tags/beta.svg) | `claude.ai/code`，桌面应用 |  |
| [**Share Sessions**](https://code.claude.com/docs/en/share-sessions) | 云端 / Remote Control 会话 |  |
| [**Artifacts**](https://code.claude.com/docs/en/artifacts) | `/share`, `Artifact` 工具 |  |
| [**Slack**](https://code.claude.com/docs/en/slack) | Slack 中的 `@Claude` | [Claude Tag](https://code.claude.com/docs/en/claude-tag) |
| [**Code Review**](https://code.claude.com/docs/en/code-review) | GitHub App（托管） | [![最佳实践](!/tags/best-practice.svg)](https://x.com/claudeai/status/2031088171262554195) [博客](https://claude.com/blog/code-review) · [本地 /code-review](https://code.claude.com/docs/en/code-review-local) · [Claude Ship](https://code.claude.com/docs/en/claude-ship) · [PR Steward](https://code.claude.com/docs/en/pr-steward) · [审批](https://code.claude.com/docs/en/approvals) · [/ship](https://code.claude.com/docs/en/ship-command) |
| [**GitHub Actions**](https://code.claude.com/docs/en/github-actions) | `.github/workflows/` | [GitLab CI/CD](https://code.claude.com/docs/en/gitlab-ci-cd) |
| [**远程控制（Remote Control）**](https://code.claude.com/docs/en/remote-control) | `/remote-control`, `/rc` | [![最佳实践](!/tags/best-practice.svg)](https://x.com/noahzweben/status/2032533699116355819) [无头模式](https://code.claude.com/docs/en/headless) |
| [**Deep Links**](https://code.claude.com/docs/en/deep-links) | `claude-cli://open?repo=…&q=…` |  |
| [**动态工作流（Dynamic Workflows）**](https://code.claude.com/docs/en/workflows) | `/workflows`, `ultracode` 关键词, `/effort ultracode`, `.claude/workflows/` | [Deep Research](https://code.claude.com/docs/en/workflows#run-a-bundled-workflow) |
| [**Agent Teams**](https://code.claude.com/docs/en/agent-teams) ![beta](!/tags/beta.svg) | 内置（环境变量） | [![最佳实践](!/tags/best-practice.svg)](https://x.com/bcherny/status/2019472394696683904) [![已实现](!/tags/implemented.svg)](implementation/claude-agent-teams-implementation.md) |
| [**Agent View**](https://code.claude.com/docs/en/agent-view) ![beta](!/tags/beta.svg) | `claude agents`, `--bg`, `/bg` |  |
| [**跨会话消息（Cross-Session Messaging）**](https://code.claude.com/docs/en/cross-session-messaging) | `SendMessage`, `ListAgents`, `/list-agents` |  |
| [**定时任务（Scheduled Tasks）**](https://code.claude.com/docs/en/scheduled-tasks) | `/loop`, `/schedule`, cron 工具 | [![最佳实践](!/tags/best-practice.svg)](https://x.com/bcherny/status/2030193932404150413) [![已实现](!/tags/implemented.svg)](implementation/claude-scheduled-tasks-implementation.md) · [桌面端定时任务](https://code.claude.com/docs/en/desktop-scheduled-tasks) · [公告](https://x.com/noahzweben/status/2036129220959805859) |
| [**Routines**](https://code.claude.com/docs/en/routines) ![beta](!/tags/beta.svg) | `claude.ai/code/routines`, `/schedule` | [桌面端任务](https://code.claude.com/docs/en/desktop-scheduled-tasks) |
| [**Tasks**](reports/claude-global-vs-project-settings.md#tasks-system) | `/tasks`, `~/.claude/tasks/` | [![最佳实践](!/tags/best-practice.svg)](reports/claude-global-vs-project-settings.md) · [Ultrareview 跟踪](https://code.claude.com/docs/en/ultrareview#track-a-running-review) |
| [**Goal**](https://code.claude.com/docs/en/goal) | `/goal <condition>`, `/goal clear` | [![已实现](!/tags/implemented.svg)](implementation/claude-goal-implementation.md) |
| [**语音听写（Voice Dictation）**](https://code.claude.com/docs/en/voice-dictation) | `/voice` | [![最佳实践](!/tags/best-practice.svg)](https://x.com/trq212/status/2028628570692890800) |
| [**内置 Skills**](https://code.claude.com/docs/en/skills#bundled-skills) | `/code-review`, `/batch` | [![最佳实践](!/tags/best-practice.svg)](https://x.com/bcherny/status/2027534984534544489) |
| [**Git Worktrees**](https://code.claude.com/docs/en/worktrees) | `--worktree`/`-w`, `.worktreeinclude`, `EnterWorktree`/`ExitWorktree`, `isolation: "worktree"`, `WorktreeCreate`/`WorktreeRemove` hooks | [![最佳实践](!/tags/best-practice.svg)](https://x.com/bcherny/status/2025007393290272904) |

<p align="center">
  <img src="!/claude-jumping.svg" alt="章节分隔符" width="60" height="50">
</p>

<a id="orchestration-workflow"></a>

## <a href="orchestration-workflow/orchestration-workflow.md"><img src="!/tags/orchestration-workflow-hd.svg" alt="编排工作流"></a>

关于 <img src="!/tags/c.svg" height="14"> **命令** → <img src="!/tags/a.svg" height="14"> **代理** → <img src="!/tags/s.svg" height="14"> **技能** 模式的实现细节，详见 [orchestration-workflow](orchestration-workflow/orchestration-workflow.md)。


<p align="center">
  <img src="orchestration-workflow/orchestration-workflow.svg" alt="命令·技能·代理架构流程" width="100%">
</p>
<p align="center">
  <img src="orchestration-workflow/orchestration-workflow.gif" alt="编排工作流演示" width="600">
</p>

![使用方法](!/tags/how-to-use.svg)

```bash
claude
/weather-orchestrator
```

<p align="center">
  <img src="!/claude-jumping.svg" alt="章节分隔符" width="60" height="50">
</p>

## ⚙️ 开发工作流

所有主流工作流都收敛于同一架构模式：**调研（Research）→ 计划（Plan）→ 执行（Execute）→ 评审（Review）→ 交付（Ship）**

| 名称 | ★ | 工作流 | <img src="!/tags/a.svg" height="14"> | <img src="!/tags/c.svg" height="14"> | <img src="!/tags/s.svg" height="14"> |
|------|---|----------|---|---|---|
| [Matt Pocock Skills](https://github.com/mattpocock/skills) | 352k | <img src="https://img.shields.io/badge/grill--me-ddf4ff" alt="grill-me" align="middle"> → <img src="https://img.shields.io/badge/grill--with--docs-ddf4ff" alt="grill-with-docs" align="middle"> → <img src="https://img.shields.io/badge/to--spec-ddf4ff" alt="to-spec" align="middle"> → <img src="https://img.shields.io/badge/to--tickets-ddf4ff" alt="to-tickets" align="middle"> → <img src="https://img.shields.io/badge/tdd-fff3b0" alt="tdd" align="middle"> → <img src="https://img.shields.io/badge/implement-fff3b0" alt="implement" align="middle"> → <img src="https://img.shields.io/badge/code--review-fff3b0" alt="code-review" align="middle"> → <img src="https://img.shields.io/badge/pr-ddf4ff" alt="pr" align="middle"> → <img src="https://img.shields.io/badge/improve--codebase--architecture-ddf4ff" alt="improve-codebase-architecture" align="middle"> | 0 | 0 | 40 |
| [Superpowers](https://github.com/obra/superpowers) | 341k | <img src="https://img.shields.io/badge/brainstorming-ddf4ff" alt="brainstorming" align="middle"> → <img src="https://img.shields.io/badge/writing--plans-ddf4ff" alt="writing-plans" align="middle"> → <img src="https://img.shields.io/badge/using--git--worktrees-ddf4ff" alt="using-git-worktrees" align="middle"> → <img src="https://img.shields.io/badge/subagent--driven--development-ddf4ff" alt="subagent-driven-development" align="middle"> → <img src="https://img.shields.io/badge/test--driven--development-fff3b0" alt="test-driven-development" align="middle"> → <img src="https://img.shields.io/badge/requesting--code--review-fff3b0" alt="requesting-code-review" align="middle"> → <img src="https://img.shields.io/badge/receiving--code--review-fff3b0" alt="receiving-code-review" align="middle"> → <img src="https://img.shields.io/badge/finishing--a--development--branch-ddf4ff" alt="finishing-a-development-branch" align="middle"> | 0 | 0 | 15 |
| [Everything Claude Code](https://github.com/affaan-m/everything-claude-code) | 325k | <img src="https://img.shields.io/badge/plan-ddf4ff" alt="plan" align="middle"> → <img src="https://img.shields.io/badge/test-fff3b0" alt="test" align="middle"> → <img src="https://img.shields.io/badge/implement-fff3b0" alt="implement" align="middle"> → <img src="https://img.shields.io/badge/review-fff3b0" alt="review" align="middle"> → <img src="https://img.shields.io/badge/verify-fff3b0" alt="verify" align="middle"> → <img src="https://img.shields.io/badge/remember-fff3b0" alt="remember" align="middle"> → <img src="https://img.shields.io/badge/improve-ddf4ff" alt="improve" align="middle"> | 75 | 99 | 328 |
| [Spec Kit](https://github.com/github/spec-kit) | 156k | <img src="https://img.shields.io/badge/%2Fspeckit.constitution-ddf4ff" alt="/speckit.constitution" align="middle"> → <img src="https://img.shields.io/badge/%2Fspeckit.specify-ddf4ff" alt="/speckit.specify" align="middle"> → <img src="https://img.shields.io/badge/%2Fspeckit.plan-ddf4ff" alt="/speckit.plan" align="middle"> → <img src="https://img.shields.io/badge/%2Fspeckit.tasks-ddf4ff" alt="/speckit.tasks" align="middle"> → <img src="https://img.shields.io/badge/%2Fspeckit.implement-fff3b0" alt="/speckit.implement" align="middle"> → <img src="https://img.shields.io/badge/%2Fspeckit.converge-fff3b0" alt="/speckit.converge" align="middle"> | 0 | 9 | 0 |
| [gstack](https://github.com/garrytan/gstack) | 145k | <img src="https://img.shields.io/badge/%2Foffice--hours-ddf4ff" alt="/office-hours" align="middle"> → <img src="https://img.shields.io/badge/%2Fautoplan-ddf4ff" alt="/autoplan" align="middle"> → <img src="https://img.shields.io/badge/%2Freview-ddf4ff" alt="/review" align="middle"> → <img src="https://img.shields.io/badge/%2Fqa-ddf4ff" alt="/qa" align="middle"> → <img src="https://img.shields.io/badge/%2Fgstack--ship-ddf4ff" alt="/gstack-ship" align="middle"> → <img src="https://img.shields.io/badge/%2Fland--and--deploy-ddf4ff" alt="/land-and-deploy" align="middle"> → <img src="https://img.shields.io/badge/%2Fretro-ddf4ff" alt="/retro" align="middle"> | 0 | 0 | 67 |
| [agent-skills](https://github.com/addyosmani/agent-skills) | 99.7k | <img src="https://img.shields.io/badge/%2Fspec-ddf4ff" alt="/spec" align="middle"> → <img src="https://img.shields.io/badge/%2Fplan-ddf4ff" alt="/plan" align="middle"> → <img src="https://img.shields.io/badge/%2Fbuild-ddf4ff" alt="/build" align="middle"> → <img src="https://img.shields.io/badge/%2Ftest-ddf4ff" alt="/test" align="middle"> → <img src="https://img.shields.io/badge/%2Freview-ddf4ff" alt="/review" align="middle"> → <img src="https://img.shields.io/badge/%2Fship-ddf4ff" alt="/ship" align="middle"> | 3 | 7 | 21 |
| [OpenSpec](https://github.com/Fission-AI/OpenSpec) | 77k | <img src="https://img.shields.io/badge/openspec--explore-ddf4ff" alt="openspec-explore" align="middle"> → <img src="https://img.shields.io/badge/openspec--propose-ddf4ff" alt="openspec-propose" align="middle"> → <img src="https://img.shields.io/badge/openspec--apply--change-ddf4ff" alt="openspec-apply-change" align="middle"> → <img src="https://img.shields.io/badge/openspec--verify--change-fff3b0" alt="openspec-verify-change" align="middle"> → <img src="https://img.shields.io/badge/openspec--archive--change-ddf4ff" alt="openspec-archive-change" align="middle"> | 0 | 0 | 17 |
| [Get Shit Done](https://github.com/gsd-build/get-shit-done) | 64.1k | <img src="https://img.shields.io/badge/%2Fgsd--new--project-ddf4ff" alt="/gsd-new-project" align="middle"> → <img src="https://img.shields.io/badge/%2Fgsd--new--milestone-ddf4ff" alt="/gsd-new-milestone" align="middle"> → <img src="https://img.shields.io/badge/%2Fgsd--spec--phase-ddf4ff" alt="/gsd-spec-phase" align="middle"> → <img src="https://img.shields.io/badge/%2Fgsd--plan--phase-ddf4ff" alt="/gsd-plan-phase" align="middle"> → <img src="https://img.shields.io/badge/%2Fgsd--execute--phase-fff3b0" alt="/gsd-execute-phase" align="middle"> → <img src="https://img.shields.io/badge/%2Fgsd--verify--work-fff3b0" alt="/gsd-verify-work" align="middle"> → <img src="https://img.shields.io/badge/%2Fgsd--complete--milestone-ddf4ff" alt="/gsd-complete-milestone" align="middle"> → <img src="https://img.shields.io/badge/%2Fgsd--ship-ddf4ff" alt="/gsd-ship" align="middle"> | 33 | 85 | 0 |
| [BMAD-METHOD](https://github.com/bmad-code-org/BMAD-METHOD) | 57.0k | <img src="https://img.shields.io/badge/bmad--brainstorming-ddf4ff" alt="bmad-brainstorming" align="middle"> → <img src="https://img.shields.io/badge/bmad--facilitate-ddf4ff" alt="bmad-facilitate" align="middle"> → <img src="https://img.shields.io/badge/bmad--build-ddf4ff" alt="bmad-build" align="middle"> → <img src="https://img.shields.io/badge/bmad--code--review-fff3b0" alt="bmad-code-review" align="middle"> → <img src="https://img.shields.io/badge/bmad--qa--generate--e2e--tests-fff3b0" alt="bmad-qa-generate-e2e-tests" align="middle"> → <img src="https://img.shields.io/badge/bmad--retrospective-ddf4ff" alt="bmad-retrospective" align="middle"> | 11 | 0 | 32 |
| [oh-my-claudecode](https://github.com/Yeachan-Heo/oh-my-claudecode) | 41.4k | <img src="https://img.shields.io/badge/omc--setup-ddf4ff" alt="omc-setup" align="middle"> → <img src="https://img.shields.io/badge/ralplan-ddf4ff" alt="ralplan" align="middle"> → <img src="https://img.shields.io/badge/team--exec-ddf4ff" alt="team-exec" align="middle"> → <img src="https://img.shields.io/badge/executor-fff3b0" alt="executor" align="middle"> → <img src="https://img.shields.io/badge/critic-fff3b0" alt="critic" align="middle"> → <img src="https://img.shields.io/badge/code--reviewer-fff3b0" alt="code-reviewer" align="middle"> → <img src="https://img.shields.io/badge/team--verify-ddf4ff" alt="team-verify" align="middle"> → <img src="https://img.shields.io/badge/team--fix-fff3b0" alt="team-fix" align="middle"> → <img src="https://img.shields.io/badge/autopilot-ddf4ff" alt="autopilot" align="middle"> | 19 | 21 | 85 |
| [Compound Engineering](https://github.com/EveryInc/compound-engineering-plugin) | 26.5k | <img src="https://img.shields.io/badge/%2Fce--brainstorm-ddf4ff" alt="/ce-brainstorm" align="middle"> → <img src="https://img.shields.io/badge/%2Fce--plan-ddf4ff" alt="/ce-plan" align="middle"> → <img src="https://img.shields.io/badge/%2Fce--work-ddf4ff" alt="/ce-work" align="middle"> → <img src="https://img.shields.io/badge/%2Fce--simplify--code-fff3b0" alt="/ce-simplify-code" align="middle"> → <img src="https://img.shields.io/badge/%2Fce--code--review-fff3b0" alt="/ce-code-review" align="middle"> → <img src="https://img.shields.io/badge/%2Fce--commit-fff3b0" alt="/ce-commit" align="middle"> → <img src="https://img.shields.io/badge/%2Fce--compound-ddf4ff" alt="/ce-compound" align="middle"> | 0 | 1 | 40 |
| [HumanLayer](https://github.com/humanlayer/humanlayer) | 13.1k | <img src="https://img.shields.io/badge/grind--research-ddf4ff" alt="grind-research" align="middle"> → <img src="https://img.shields.io/badge/grind--design--discussion-ddf4ff" alt="grind-design-discussion" align="middle"> → <img src="https://img.shields.io/badge/codebase--design-ddf4ff" alt="codebase-design" align="middle"> → <img src="https://img.shields.io/badge/subagent--orchestrator-fff3b0" alt="subagent-orchestrator" align="middle"> → <img src="https://img.shields.io/badge/test--it--locally-fff3b0" alt="test-it-locally" align="middle"> → <img src="https://img.shields.io/badge/bump--version-ddf4ff" alt="bump-version" align="middle"> | 0 | 0 | 29 |

> *注意：黄色标签是子循环——在父步骤内部重复执行的步骤（例如按任务、按故事卡，或直到某个验证条件通过为止）。*

### 其他
- [RPI](development-workflows/rpi/rpi-workflow.md) [![已实现](!/tags/implemented.svg)](development-workflows/rpi/rpi-workflow.md)
- [Ralph Wiggum Loop](https://www.youtube.com/watch?v=eAtvoGlpeRU) [![已实现](!/tags/implemented.svg)](https://github.com/shanraisshan/ralph-wiggum-self-evolving-loop)
- [Andrej Karpathy（OpenAI 创始成员）工作流](https://x.com/karpathy/status/2015883857489522876)
- [Peter Steinberger（OpenClaw 创造者）工作流](https://youtu.be/8lF7HmQ_RgY?t=2582)
- Boris Cherny（Claude Code 创造者）工作流 — [13 条建议](tips/claude-boris-13-tips-03-jan-26.md) · [10 条建议](tips/claude-boris-10-tips-01-feb-26.md) · [12 条建议](tips/claude-boris-12-tips-12-feb-26.md) · [2 条建议](tips/claude-boris-2-tips-25-mar-26.md) · [15 条建议](tips/claude-boris-15-tips-30-mar-26.md) · [6 条建议](tips/claude-boris-6-tips-16-apr-26.md) [![Boris](!/tags/boris-cherny.svg)](https://x.com/bcherny)
- Thariq（Anthropic）工作流 — [Skills](tips/claude-thariq-tips-17-mar-26.md) · [会话管理](tips/claude-thariq-tips-16-apr-26.md) [![Thariq](!/tags/thariq.svg)](https://x.com/trq212)

<p align="center">
  <img src="!/claude-jumping.svg" alt="章节分隔符" width="60" height="50">
</p>

## 🔀 跨模型工作流

通过三种机制将 Claude Code 与其他模型（Codex、Gemini、GPT、Kimi、DeepSeek、本地模型）配合使用：

- **插件（Plugin）**——另一个模型的 CLI 运行在 Claude Code 内部（如 `/codex:review` 这类斜杠命令）
- **MCP**——Claude Code 通过 Model Context Protocol 将另一个模型作为工具调用
- **Router（路由）**——Claude Code 的 API 端点被切换到不同提供商

方法论：[跨模型（Claude Code + Codex）工作流](development-workflows/cross-model-workflow/cross-model-workflow.md) [![已实现](!/tags/implemented.svg)](development-workflows/cross-model-workflow/cross-model-workflow.md) ——双终端手动流程：在 Claude 中做计划，在 Codex 中做 QA 评审。

| 名称 | ★ | 类型 | 对接对象 | 功能说明 |
|------|---|------|------------|--------------|
| [musistudio/claude-code-router](https://github.com/musistudio/claude-code-router) | 34k | Router | OpenRouter, DeepSeek, Ollama, Gemini, Kimi, Qwen, Groq, +更多 | 将 Claude Code 的 API 路由到任意兼容提供商，并支持按任务选择模型 |
| [router-for-me/CLIProxyAPI](https://github.com/router-for-me/CLIProxyAPI) | 32k | Router | Gemini CLI, Codex, Claude Code, Antigravity | 将每个 CLI 封装为兼容 OpenAI/Gemini/Claude/Codex 的 API 服务 |
| [openai/codex-plugin-cc](https://github.com/openai/codex-plugin-cc) | 18k | Plugin | Codex / GPT-5 | OpenAI 官方插件：在 Claude Code 内提供 `/codex:review`、`/codex:adversarial-review`、`/codex:rescue` |
| [BeehiveInnovations/pal-mcp-server](https://github.com/BeehiveInnovations/pal-mcp-server) | 12k | MCP | Gemini, OpenAI, Azure, Grok, Ollama, OpenRouter（50+ 模型） | 多模型 MCP server（前身 `zen-mcp-server`）——将其他模型作为 Claude 工具调用 |

<p align="center">
  <img src="!/claude-jumping.svg" alt="章节分隔符" width="60" height="50">
</p>

## 🧰 技能合集（Skill Collections）

以下仓库主要以 `SKILL.md` 文件精选库而闻名（不同于上文的完整工作流方法论）。按 Star 数降序排列。

| 名称 | ★ | <img src="!/tags/s.svg" height="14"> |
|------|---|---|
| [mattpocock/skills](https://github.com/mattpocock/skills) | 353k | 30 |
| [anthropics/skills](https://github.com/anthropics/skills) | 210k | 19 |
| [Egonex-AI/Understand-Anything](https://github.com/Egonex-AI/Understand-Anything) | 67k | 8 |
| [scientific-agent-skills](https://github.com/K-Dense-AI/scientific-agent-skills) | 61k | 177 |
| [wshobson/agents](https://github.com/wshobson/agents) | 44k | 186 |
| [awesome-agent-skills](https://github.com/VoltAgent/awesome-agent-skills) | 38k | 1,497+（精选列表） |
| [impeccable](https://github.com/pbakaus/impeccable) | 27k | 1（含 7 个设计领域参考） |
| [agent-skills](https://github.com/addyosmani/agent-skills) | 27k | 21 |
| [claude-skills](https://github.com/alirezarezvani/claude-skills) | 15k | 246（覆盖 9 个领域） |
| [shanraisshan/draw-json-architecture-skill](https://github.com/shanraisshan/draw-json-architecture-skill) | 3 | 1 |

<p align="center">
  <img src="!/claude-jumping.svg" alt="章节分隔符" width="60" height="50">
</p>

## 🤖 代理合集（Agent Collections）

以下仓库主要以子代理定义（`.claude/agents/*.md`）精选库而闻名。按 Star 数降序排列。

| 名称 | ★ | <img src="!/tags/a.svg" height="14"> |
|------|---|---|
| [msitarzewski/agency-agents](https://github.com/msitarzewski/agency-agents) | 177k | 283 |
| [VoltAgent/awesome-claude-code-subagents](https://github.com/VoltAgent/awesome-claude-code-subagents) | 27k | 170（精选列表） |

<p align="center">
  <img src="!/claude-jumping.svg" alt="章节分隔符" width="60" height="50">
</p>

## 💡 技巧与窍门（84）

🚫👶 = 不要手把手照看（不要过度干预细节）

[提示词](#tips-prompting) · [计划](#tips-planning) · [上下文](#tips-context) · [会话](#tips-session) · [CLAUDE.md + .claude/rules](#tips-claudemd) · [代理](#tips-agents) · [命令](#tips-commands) · [技能](#tips-skills) · [钩子](#tips-hooks) · [工作流](#tips-workflows) · [进阶](#tips-workflows-advanced) · [Git / PR](#tips-git-pr) · [调试](#tips-debugging) · [实用工具](#tips-utilities) · [日常](#tips-daily) · [用量 / 限额](#tips-usage)

![社区](!/tags/community.svg)

<a id="tips-prompting"></a>■ **提示词（3）**

| 建议 | 来源 |
|-----|--------|
| 向 Claude 发起挑战：“围绕这些改动盘问我，在我通过你的测试之前不要提交 PR”，或“向我证明这套方案可行”，并让 Claude 在 main 与你的分支之间做 diff 🚫👶 | [![Boris](!/tags/boris-cherny.svg)](https://x.com/bcherny/status/2017742752566632544) |
| 在一次平庸的修复之后——“以你现在掌握的全部信息，推倒重做，实现更优雅的方案” 🚫👶 | [![Boris](!/tags/boris-cherny.svg)](https://x.com/bcherny/status/2017742752566632544) |
| Claude 自己能修复大多数 bug——贴出问题、说“修复”即可，不要事无巨细地干预实现方式 🚫👶 | [![Boris](!/tags/boris-cherny.svg)](https://x.com/bcherny/status/2017742750473720121) |

<a id="tips-planning"></a>■ **计划 / 规格说明（7）**

| 建议 | 来源 |
|-----|--------|
| 始终从 [计划模式](https://code.claude.com/docs/en/common-workflows) 开始 | [![Boris](!/tags/boris-cherny.svg)](https://x.com/bcherny/status/2007179845336527000) |
| 从最小化的规格说明或提示词开始，让 Claude 使用 [AskUserQuestion](https://code.claude.com/docs/en/cli-reference) 工具向你提问访谈，然后另开一个会话执行该规格说明 | [![Thariq](!/tags/thariq.svg)](https://x.com/trq212/status/2005315275026260309) |
| 始终制定分阶段、带关卡门禁的计划，每个阶段都有多个测试（单元、自动化、集成） | [![Dex](!/tags/community-dex.svg)](videos/claude-dex-mlops-community-24-mar-26.md) [![Video](!/tags/video.svg)](https://youtu.be/YwZR6tc7qYg?t=1032) |
| 将 PRD 拆成贯穿所有层（数据库 + 服务 + UI）的纵向切片（曳光弹式）——AI 默认按横向分阶段（先数据库阶段、再 API 阶段、最后前端阶段），这会把端到端反馈推迟到最后一个阶段。源自《程序员修炼之道》（The Pragmatic Programmer）🚫👶 | [![Matt](!/tags/community-matt.svg)](videos/claude-matt-pocock-24-apr-26.md) [![Video](!/tags/video.svg)](https://youtu.be/-QFHIoCo-Ko) |
| 再起一个 Claude 以资深工程师（staff engineer）角色评审你的计划，或使用 [跨模型](development-workflows/cross-model-workflow/cross-model-workflow.md) 进行评审 | [![Boris](!/tags/boris-cherny.svg)](https://x.com/bcherny/status/2017742745365057733) |
| 交付工作前编写详尽的规格说明、消除歧义——你描述得越具体，产出质量越高 | [![Boris](!/tags/boris-cherny.svg)](https://x.com/bcherny/status/2017742752566632544) |
| 原型 > PRD：与其写规格说明，不如构建 20–30 个版本；构建成本很低，所以多试几次 | [![Boris](!/tags/boris-cherny.svg)](https://youtu.be/julbw1JuAz0?t=3630) [![Video](!/tags/video.svg)](https://youtu.be/julbw1JuAz0?t=3630) |

<a id="tips-context"></a>■ **上下文（5）**

| 建议 | 来源 |
|-----|--------|
| 在 1M 上下文模型上，上下文腐化（context rot）大约在 300–400k token 左右开始——对模型智能要求高的工作，不要让会话漂移超过这个范围 | [![Thariq](!/tags/thariq.svg)](tips/claude-thariq-tips-16-apr-26.md) |
| “变笨区间”大约在上下文用到 40% 左右开始——“到了这个点，结果质量就会下降”。新手：“尽量保持在 40% 以内；如果已经到 60%，就考虑收尾”。老手：“激进地压在 30% 以下”——只有简单任务才推到 60%。切换任务时手动执行 [/compact](https://code.claude.com/docs/en/interactive-mode) 或 [/clear](https://code.claude.com/docs/en/cli-reference) 重置 | [![Dex](!/tags/community-dex.svg)](videos/claude-dex-mlops-community-24-mar-26.md) [![Video](!/tags/video.svg)](https://youtu.be/YwZR6tc7qYg?t=1541) |
| 回退优于纠正——用 double-Esc 或 [/rewind](https://code.claude.com/docs/en/checkpointing) 回到失败尝试之前，带着学到的教训重新提示，而不是让失败尝试和修正记录污染上下文 🚫👶 | [![Thariq](!/tags/thariq.svg)](tips/claude-thariq-tips-16-apr-26.md) |
| 带提示的 [/compact](https://code.claude.com/docs/en/interactive-mode)（如“/compact 聚焦认证重构，丢弃测试调试部分”）优于放任自动压缩——由于上下文腐化，模型在自动压缩时刻正处于最不聪明的状态 | [![Thariq](!/tags/thariq.svg)](tips/claude-thariq-tips-16-apr-26.md) |
| 用子代理做上下文管理——问自己：“我还会再次需要这个工具的输出，还是只需要结论？”——20 次文件读取 + 12 次 grep + 3 条死胡同留在子代理上下文中，只有最终报告返回 🚫👶 | [![Thariq](!/tags/thariq.svg)](tips/claude-thariq-tips-16-apr-26.md) |

<a id="tips-session"></a>■ **会话管理（6）**

| 建议 | 来源 |
|-----|--------|
| 每一轮都是分叉点——Claude 结束一轮后，根据需要保留多少既有上下文，在 Continue、/rewind、/clear、/compact 或 Subagent 之间选择 | [![Thariq](!/tags/thariq.svg)](tips/claude-thariq-tips-16-apr-26.md) |
| 新任务 = 新会话——相关任务（例如为刚完成的功能写文档）为提高效率可以复用上下文，但真正全新的任务应该开新会话 | [![Thariq](!/tags/thariq.svg)](tips/claude-thariq-tips-16-apr-26.md) |
| 回退前使用“从这里开始总结”，让 Claude 写一份交接信息——就像未来的自己写给上一轮 Claude 的便条 | [![Thariq](!/tags/thariq.svg)](tips/claude-thariq-tips-16-apr-26.md) |
| /compact 与 /clear：compact 有信息损失但利于保持势头（任务中途，模糊细节可接受）；/clear + 简要提示工作量更大，但能精确控制保留什么（下一步风险较高时使用） | [![Thariq](!/tags/thariq.svg)](tips/claude-thariq-tips-16-apr-26.md) |
| 长时间运行的会话使用 recap（回顾摘要）——简短概括 Claude 做了什么、接下来做什么，适合几分钟或几小时后回来时使用。可在 /config 中通过 recaps 关闭 | [![Boris](!/tags/boris-cherny.svg)](tips/claude-boris-6-tips-16-apr-26.md) |
| 用 [/rename](https://code.claude.com/docs/en/cli-reference) 给重要会话命名（如 [TODO - 重构任务]），之后再 [/resume](https://code.claude.com/docs/en/cli-reference) 恢复——同时运行多个 Claude 实例时给每个实例打上标签 | [![Cat](!/tags/cat-wu.svg)](https://every.to/podcast/how-to-use-claude-code-like-the-people-who-built-it) |

<a id="tips-claudemd"></a>■ **CLAUDE.md + .claude/rules（8）**

| 建议 | 来源 |
|-----|--------|
| [CLAUDE.md](https://code.claude.com/docs/en/memory) 每个文件应控制在 [200 行](https://code.claude.com/docs/en/memory#write-effective-instructions) 以内。humanlayer 的做法是 [60 行](https://www.humanlayer.dev/blog/writing-a-good-claude-md)（[仍不能 100% 保证生效](https://www.reddit.com/r/ClaudeCode/comments/1qn9pb9/claudemd_says_must_use_agent_claude_ignores_it_80/)） | [![Boris](!/tags/boris-cherny.svg)](https://x.com/bcherny/status/2007179840848597422) [![Dex](!/tags/community-dex.svg)](https://www.humanlayer.dev/blog/writing-a-good-claude-md) |
| `.claude/rules/*.md` 像 CLAUDE.md 一样自动加载到每个会话——在 YAML frontmatter 中添加 `paths:`，仅当 Claude 触碰到匹配 glob 的文件时才懒加载 | [![Claude](!/tags/claude.svg)](https://code.claude.com/docs/en/memory#organize-rules-with-claude/rules/) |
| 将领域特定的 CLAUDE.md 规则包裹在 [\<important if="..."\>](https://www.hlyr.dev/blog/stop-claude-from-ignoring-your-claude-md) 标签中，避免文件变长后 Claude 忽略这些规则 | [![Dex](!/tags/community-dex.svg)](https://www.hlyr.dev/blog/stop-claude-from-ignoring-your-claude-md) |
| Monorepo 使用 [多个 CLAUDE.md](best-practice/claude-memory.md)——祖先目录 + 后代目录逐级加载 | [![Boris](!/tags/boris-cherny.svg)](https://x.com/bcherny/status/2016339448863355206) |
| 用 [.claude/rules/](https://code.claude.com/docs/en/memory#organize-rules-with-claude/rules/) 拆分大型指令 | [![Claude](!/tags/claude.svg)](https://code.claude.com/docs/en/memory#organize-rules-with-claude/rules/) |
| 任何开发者都应能启动 Claude、说“运行测试”，并且第一次就成功——如果做不到，说明你的 CLAUDE.md 缺少必要的安装/构建/测试命令 | [![Dex](!/tags/community-dex.svg)](https://x.com/dexhorthy/status/2034713765401551053) |
| 保持代码库整洁并完成迁移——部分迁移的框架会迷惑模型，使其选错模式 | [![Boris](!/tags/boris-cherny.svg)](https://youtu.be/julbw1JuAz0?t=1112) [![Video](!/tags/video.svg)](https://youtu.be/julbw1JuAz0?t=1112) |
| 用 [settings.json](best-practice/claude-settings.md) 实现由运行框架强制的行为（署名、权限、模型）——当 `attribution.commit: ""` 已是确定性配置时，不要在 CLAUDE.md 里写“NEVER add Co-Authored-By” | [![davila7](!/tags/community-davila7.svg)](https://x.com/dani_avila7/status/2036182734310195550) |

<a id="tips-agents"></a><img src="!/tags/a.svg" height="14"> **代理（4）**

| 建议 | 来源 |
|-----|--------|
| 使用面向特定功能的 [子代理](https://code.claude.com/docs/en/sub-agents)（额外上下文）配合 [Skills](https://code.claude.com/docs/en/skills)（渐进式披露），而不是通用的 QA、后端工程师 | [![Boris](!/tags/boris-cherny.svg)](https://x.com/bcherny/status/2007179850139000872) |
| 说“use subagents”以投入更多算力解决问题——卸载任务，保持主上下文干净专注 🚫👶 | [![Boris](!/tags/boris-cherny.svg)](https://x.com/bcherny/status/2017742755737555434) |
| 借助 [tmux 的 Agent Teams](https://code.claude.com/docs/en/agent-teams) 和 [git worktrees](https://x.com/bcherny/status/2025007393290272904) 进行并行开发 | [![Boris](!/tags/boris-cherny.svg)](https://x.com/bcherny/status/2025007393290272904) |
| 使用 [测试期算力](https://code.claude.com/docs/en/sub-agents)——独立的上下文窗口能改善结果；一个代理制造 bug，另一个（同一模型）可以找出它们 | [![Boris](!/tags/boris-cherny.svg)](https://x.com/bcherny/status/2031151689219321886) |

<a id="tips-commands"></a><img src="!/tags/c.svg" height="14"> **命令（3）**

| 建议 | 来源 |
|-----|--------|
| 工作流优先使用 [命令](https://code.claude.com/docs/en/skills) 而非 [子代理](https://code.claude.com/docs/en/sub-agents) | [![Boris](!/tags/boris-cherny.svg)](https://x.com/bcherny/status/2007179847949500714) |
| 把每天重复多次的“内循环”工作流做成 [斜杠命令](https://code.claude.com/docs/en/skills)——省去重复提示；命令存放在 `.claude/commands/` 并纳入 git 版本管理 | [![Boris](!/tags/boris-cherny.svg)](https://x.com/bcherny/status/2007179847949500714) |
| 一件事一天做超过一次，就把它做成 [Skill](https://code.claude.com/docs/en/skills) 或 [命令](https://code.claude.com/docs/en/skills)——例如构建 `/techdebt`、context-dump 或 analytics 命令 | [![Boris](!/tags/boris-cherny.svg)](https://x.com/bcherny/status/2017742748984742078) |

<a id="tips-skills"></a><img src="!/tags/s.svg" height="14"> **技能（9）**

| 建议 | 来源 |
|-----|--------|
| 用 `context: fork` 在隔离的子代理中运行 Skill——主上下文只看到最终结果，看不到中间工具调用。agent 字段可设置子代理类型 | [![Lydia](!/tags/lydia.svg)](https://x.com/lydiahallie/status/2033603164398883042) |
| Monorepo 使用 [子文件夹中的 Skills](reports/claude-skills-for-larger-mono-repos.md) | [![Claude](!/tags/claude.svg)](https://code.claude.com/docs/en/skills) |
| Skill 是文件夹而不是文件——用 `references/`、`scripts/`、`examples/` 子目录实现 [渐进式披露](https://code.claude.com/docs/en/skills) | [![Thariq](!/tags/thariq.svg)](https://x.com/trq212/status/2033949937936085378) |
| 每个 Skill 都建一个 Gotchas（踩坑）小节——这是信息量最高的内容，随时间积累 Claude 的失败点 | [![Thariq](!/tags/thariq.svg)](https://x.com/trq212/status/2033949937936085378) |
| Skill 的 description 字段是触发器而不是摘要——为模型而写（“我什么时候该被触发？”） | [![Thariq](!/tags/thariq.svg)](https://x.com/trq212/status/2033949937936085378) |
| Skill 里不要写显而易见的东西——聚焦于推动 Claude 偏离默认行为的内容 🚫👶 | [![Thariq](!/tags/thariq.svg)](https://x.com/trq212/status/2033949937936085378) |
| 不要在 Skill 里把 Claude 钉死在轨道上——给出目标和约束，而不是规定死的逐步指令 🚫👶 | [![Thariq](!/tags/thariq.svg)](https://x.com/trq212/status/2033949937936085378) |
| 在 Skill 中附带脚本和库，让 Claude 复用拼装而不是重建样板代码 | [![Thariq](!/tags/thariq.svg)](https://x.com/trq212/status/2033949937936085378) |
| 在 SKILL.md 中嵌入 `!command`，把动态 shell 输出注入提示——Claude 调用时执行，模型只看到结果 | [![Lydia](!/tags/lydia.svg)](https://x.com/lydiahallie/status/2034337963820327017) |

<a id="tips-hooks"></a>■ **钩子（5）**

| 建议 | 来源 |
|-----|--------|
| 在 Skill 中使用 [按需钩子](https://code.claude.com/docs/en/skills)——`/careful` 阻止破坏性命令，`/freeze` 阻止目录外的编辑 | [![Thariq](!/tags/thariq.svg)](https://x.com/trq212/status/2033949937936085378) |
| 用 PreToolUse 钩子 [统计 Skill 使用情况](https://code.claude.com/docs/en/skills)，找出热门或触发不足的 Skill | [![Thariq](!/tags/thariq.svg)](https://x.com/trq212/status/2033949937936085378) |
| 用 [PostToolUse 钩子](https://code.claude.com/docs/en/hooks) 自动格式化代码——Claude 生成的代码格式良好，钩子处理最后 10%，避免 CI 失败 | [![Boris](!/tags/boris-cherny.svg)](https://x.com/bcherny/status/2007179852047335529) |
| 通过钩子把 [权限请求](https://code.claude.com/docs/en/hooks) 路由给 Opus——让它扫描攻击行为并自动批准安全请求 🚫👶 | [![Boris](!/tags/boris-cherny.svg)](https://x.com/bcherny/status/2017742755737555434) |
| 用 [Stop 钩子](https://code.claude.com/docs/en/hooks) 在一轮结束时提示 Claude 继续推进或验证自己的工作 | [![Boris](!/tags/boris-cherny.svg)](https://x.com/bcherny/status/2021701059253874861) |

<a id="tips-workflows"></a>■ **工作流（5）**

| 建议 | 来源 |
|-----|--------|
| 用 [/model](https://code.claude.com/docs/en/model-config) 选择模型和推理强度，[/context](https://code.claude.com/docs/en/interactive-mode) 查看上下文用量，[/usage](https://code.claude.com/docs/en/costs) 检查套餐限额，[/extra-usage](https://code.claude.com/docs/en/interactive-mode) 配置超额计费，[/config](https://code.claude.com/docs/en/settings) 配置设置——计划模式用 Opus、写代码用 Sonnet，兼得两者之长 | [![Cat](!/tags/cat-wu.svg)](https://x.com/_catwu/status/1955694117264261609) |
| 在 [/config](https://code.claude.com/docs/en/settings) 中始终开启 thinking mode（true，可查看推理过程）和 Output Style 的 Explanatory 风格（查看带 ★ Insight 框的详细输出），以便更好理解 Claude 的决策 | [![Boris](!/tags/boris-cherny.svg)](https://x.com/bcherny/status/2007179838864666847) |
| 提示词中使用 `ultrathink` 关键词以获得 [高投入推理](https://docs.anthropic.com/en/docs/build-with-claude/extended-thinking#tips-and-best-practices) | [![Claude](!/tags/claude.svg)](https://docs.anthropic.com/en/docs/build-with-claude/extended-thinking#tips-and-best-practices) |
| `/focus` 模式隐藏所有中间过程，只显示最终结果——信任模型执行正确命令，只看结果（用 `/focus` 切换） | [![Boris](!/tags/boris-cherny.svg)](tips/claude-boris-6-tips-16-apr-26.md) |
| 用 Opus 4.7 的自适应思考调节投入级别：low 偏向速度和更少 token，max 偏向最强智能（滑杆：low · medium · high · xhigh · max） | [![Boris](!/tags/boris-cherny.svg)](tips/claude-boris-6-tips-16-apr-26.md) |

<a id="tips-workflows-advanced"></a>■ **进阶工作流（9）**

| 建议 | 来源 |
|-----|--------|
| 多用 ASCII 图来理解架构 | [![Boris](!/tags/boris-cherny.svg)](https://x.com/bcherny/status/2017742759218794768) |
| 本地周期性监控用 [/loop](https://code.claude.com/docs/en/scheduled-tasks)（最长 30 天）· 云端周期性任务用 [/schedule](https://code.claude.com/docs/en/routines)，即使机器关机也会运行 | [![Boris](!/tags/boris-cherny.svg)](https://x.com/bcherny/status/2038454341884154269) |
| 长时间自主任务使用 [Ralph Wiggum 插件](https://github.com/shanraisshan/ralph-wiggum-self-evolving-loop) | [![Boris](!/tags/boris-cherny.svg)](https://x.com/bcherny/status/2007179858435281082) |
| 用 [/permissions](https://code.claude.com/docs/en/permissions) 的通配语法（`Bash(npm run *)`、`Edit(/docs/**)`）替代 dangerously-skip-permissions | [![Boris](!/tags/boris-cherny.svg)](https://x.com/bcherny/status/2007179854077407667) |
| 用 [/sandbox](https://code.claude.com/docs/en/sandboxing) 通过文件和网络隔离减少权限提示——内部数据显示减少 84% | [![Boris](!/tags/boris-cherny.svg)](https://x.com/bcherny/status/2021700506465579443) [![Cat](!/tags/cat-wu.svg)](https://creatoreconomy.so/p/inside-claude-code-how-an-ai-native-actually-works-cat-wu) |
| 投入产品验证 Skill（signup-flow-driver、checkout-verifier）——花一周打磨值得 | [![Thariq](!/tags/thariq.svg)](https://x.com/trq212/status/2033949937936085378) |
| 用 [auto mode](https://code.claude.com/docs/en/permission-modes#eliminate-permission-prompts-with-auto-mode) 替代 dangerously-skip-permissions——基于模型的分类器判断每条命令是否安全并自动批准，有风险则暂停询问。Shift+Tab 在 Ask → Plan → Auto 模式间循环 🚫👶 | [![Boris](!/tags/boris-cherny.svg)](tips/claude-boris-6-tips-16-apr-26.md) |
| 用 `/less-permission-prompts` Skill 扫描会话历史，找出反复触发提示的安全 bash/MCP 命令，得到推荐允许列表后粘贴到 [settings](best-practice/claude-settings.md) | [![Boris](!/tags/boris-cherny.svg)](tips/claude-boris-6-tips-16-apr-26.md) |
| 构建一个 `/go` Skill：(1) 通过 bash/浏览器/Computer Use 做端到端测试，(2) 运行 `/simplify`，(3) 提交 PR——这样你回来时就知道代码是可用的 🚫👶 | [![Boris](!/tags/boris-cherny.svg)](tips/claude-boris-6-tips-16-apr-26.md) |

<a id="tips-git-pr"></a>■ **Git / PR（5）**

| 建议 | 来源 |
|-----|--------|
| 保持 PR 小而聚焦——[p50 为 118 行](tips/claude-boris-2-tips-25-mar-26.md)（一天 141 个 PR、改动 4.5 万行），每个 PR 一个功能，便于评审和回滚 | [![Boris](!/tags/boris-cherny.svg)](https://x.com/bcherny/status/2038552880018538749) |
| 始终 [squash merge](tips/claude-boris-2-tips-25-mar-26.md) PR——干净的线性历史，每个功能一个提交，便于 git revert 和 git bisect | [![Boris](!/tags/boris-cherny.svg)](https://x.com/bcherny/status/2038552880018538749) |
| 频繁提交——尽量每小时至少提交一次，任务一完成就提交 | ![Shayan](!/tags/community-shayan.svg) |
| 在同事的 PR 上 [@claude](https://github.com/apps/claude) 标签，自动为反复出现的评审反馈生成 lint 规则——把自己从代码评审中自动化解放出来 🚫👶 | [![Boris](!/tags/boris-cherny.svg)](https://youtu.be/julbw1JuAz0?t=2715) [![Video](!/tags/video.svg)](https://youtu.be/julbw1JuAz0?t=2715) |
| 用 [/code-review](https://code.claude.com/docs/en/code-review) 做多代理 PR 分析——在合并前捕获 bug、安全漏洞和回归问题 | [![Boris](!/tags/boris-cherny.svg)](https://x.com/bcherny/status/2031089411820228645) |

<a id="tips-debugging"></a>■ **调试（6）**

| 建议 | 来源 |
|-----|--------|
| 养成习惯：遇到任何问题卡住时，截图发给 Claude | ![Shayan](!/tags/community-shayan.svg) |
| 用 MCP（[Claude in Chrome](https://code.claude.com/docs/en/chrome)、[Playwright](https://github.com/microsoft/playwright-mcp)、[Chrome DevTools](https://developer.chrome.com/blog/chrome-devtools-mcp)）让 Claude 自行查看 Chrome 控制台日志 | [![Claude](!/tags/claude.svg)](https://code.claude.com/docs/en/chrome) |
| 为便于调试，总是让 Claude 把（你想查看日志的）终端作为后台任务运行 | ![Shayan](!/tags/community-shayan.svg) |
| [/doctor](https://code.claude.com/docs/en/cli-reference) 诊断安装、认证和配置问题 | ![Shayan](!/tags/community-shayan.svg) |
| QA 使用 [跨模型](development-workflows/cross-model-workflow/cross-model-workflow.md)——例如用 [Codex](https://github.com/shanraisshan/codex-cli-best-practice) 评审计划和实现 | ![Shayan](!/tags/community-shayan.svg) |
| 智能体搜索（glob + grep）优于 RAG——Claude Code 尝试过并放弃了向量数据库，因为代码会失同步、权限模型也复杂 | [![Boris](!/tags/boris-cherny.svg)](https://youtu.be/julbw1JuAz0?t=3095) [![Video](!/tags/video.svg)](https://youtu.be/julbw1JuAz0?t=3095) |

<a id="tips-utilities"></a>■ **实用工具（5）**

| 建议 | 来源 |
|-----|--------|
| 用 [iTerm](https://iterm2.com/)/[Ghostty](https://ghostty.org/)/[tmux](https://github.com/tmux/tmux) 终端代替 IDE（[VS Code](https://code.visualstudio.com/)/[Cursor](https://www.cursor.com/)） | [![Boris](!/tags/boris-cherny.svg)](https://x.com/bcherny/status/2017742753971769626) |
| 语音提示用 [/voice](https://code.claude.com/docs/en/voice-dictation) 或 [Wispr Flow](https://wisprflow.ai)（10 倍生产力） | [![Boris](!/tags/boris-cherny.svg)](https://x.com/bcherny/status/2038454362226467112) |
| [claude-code-hooks](https://github.com/shanraisshan/claude-code-hooks) 用于 Claude 反馈 | ![Shayan](!/tags/community-shayan.svg) |
| [状态栏](https://github.com/shanraisshan/claude-code-status-line) 用于上下文感知和快速压缩 | [![Boris](!/tags/boris-cherny.svg)](https://x.com/bcherny/status/2021700784019452195) ![Shayan](!/tags/community-shayan.svg) |
| 探索 [settings.json](best-practice/claude-settings.md) 的 [Plans Directory](best-practice/claude-settings.md#plans-directory)、[Spinner Verbs](best-practice/claude-settings.md#display--ux) 等功能，打造个性化体验 | [![Boris](!/tags/boris-cherny.svg)](https://x.com/bcherny/status/2021701145023197516) |

<a id="tips-daily"></a>■ **日常（2）**

| 建议 | 来源 |
|-----|--------|
| 每天 [更新](https://code.claude.com/docs/en/setup) Claude Code | ![Shayan](!/tags/community-shayan.svg) |
| 每天从阅读 [changelog](https://github.com/anthropics/claude-code/blob/main/CHANGELOG.md) 开始 | ![Shayan](!/tags/community-shayan.svg) |

<a id="tips-usage"></a>■ **用量 / 限额（2）**

| 建议 | 来源 |
|-----|--------|
| 达到限额？付费前先检查 Settings → Usage → “Reset for free”——Anthropic 偶尔会免费[重置限额](reports/claude-usage-and-rate-limits.md#limit-resets--free-refills)（发布活动、补偿性重置），在网页端完成重置也会解除 Claude Code 的限制 | ![Shayan](!/tags/community-shayan.svg) [![Video](!/tags/video.svg)](video-studio/2026-11-11-weekly-limit-reset-tip/weekly-limit-reset-tip.mp4) |
| Max 或 Ultra 套餐用户，在 Settings → Billing 关联一个 Console 组织即可领取 [月度 API 额度](reports/claude-usage-and-rate-limits.md#monthly-api-credits-max-ultra-team)（$100 / $200）——额度覆盖 API 和 Agent SDK，不含 Claude Code 用量，且不结转下月 | ![Shayan](!/tags/community-shayan.svg) [![Video](!/tags/video.svg)](video-studio/2026-11-11-weekly-limit-reset-tip/weekly-limit-reset-tip.mp4) |

![Boris Cherny + 团队](!/tags/claude.svg)

| 文章 / 推文 | 来源 |
|-----------------|--------|
| [用好 Opus 4.7 的 6 条建议（Boris）\| 2026/4/16](tips/claude-boris-6-tips-16-apr-26.md) | [推文](https://x.com/bcherny) |
| [会话管理与 1M 上下文（Thariq）\| 2026/4/16](tips/claude-thariq-tips-16-apr-26.md) | [推文](https://x.com/trq212) |
| [Claude Code 中 15 个隐藏且未被充分利用的功能（Boris）\| 2026/3/30](tips/claude-boris-15-tips-30-mar-26.md) | [推文](https://x.com/bcherny/status/2038454336355999749) |
| [Squash 合并与 PR 规模分布（Boris）\| 2026/3/25](tips/claude-boris-2-tips-25-mar-26.md) | [推文](https://x.com/bcherny/status/2038552880018538749) |
| [构建 Claude Code 的经验：我们如何使用 Skills（Thariq）\| 2026/3/17](tips/claude-thariq-tips-17-mar-26.md) | [文章](https://x.com/trq212/status/2033949937936085378) |
| [代码评审与测试期算力（Boris）\| 2026/3/10](tips/claude-boris-2-tips-10-mar-26.md) | [推文](https://x.com/bcherny/status/2031089411820228645) |
| /loop——最长 3 天的周期任务调度（Boris）\| 2026 年 3 月 7 日 | [推文](https://x.com/bcherny/status/2030193932404150413) |
| AskUserQuestion + ASCII Markdown（Thariq）\| 2026 年 2 月 28 日 | [推文](https://x.com/trq212/status/2027543858289250472) |
| 像代理一样看问题——构建 Claude Code 的经验（Thariq）\| 2026 年 2 月 28 日 | [文章](https://x.com/trq212/status/2027463795355095314) |
| Git Worktrees——Boris 使用的 5 种方式\| 2026 年 2 月 21 日 | [推文](https://x.com/bcherny/status/2025007393290272904) |
| 构建 Claude Code 的经验：提示词缓存就是一切（Thariq）\| 2026 年 2 月 20 日 | [文章](https://x.com/trq212/status/2024574133011673516) |
| [人们定制 Claude 的 12 种方式（Boris）\| 2026/2/12](tips/claude-boris-12-tips-12-feb-26.md) | [推文](https://x.com/bcherny/status/2021699851499798911) |
| [团队总结的 10 条 Claude Code 使用建议（Boris）\| 2026/2/1](tips/claude-boris-10-tips-01-feb-26.md) | [推文](https://x.com/bcherny/status/2017742741636321619) |
| [我如何使用 Claude Code——来自出乎意料朴素配置的 13 条建议（Boris）\| 2026/1/3](tips/claude-boris-13-tips-03-jan-26.md) | [推文](https://x.com/bcherny/status/2007179832300581177) |
| 让 Claude 用 AskUserQuestion 工具访谈你（Thariq）\| 2025/12/28 | [推文](https://x.com/trq212/status/2005315275026260309) |
| 始终使用计划模式、给 Claude 提供验证手段、使用 /code-review（Boris）\| 2025/12/27 | [推文](https://x.com/bcherny/status/2004711722926616680) |

#### 来自 Claude Code CLI 二进制文件的技巧

[Spinner 动词与技巧（提取自 CLI 二进制 v2.1.121）](reports/claude-spinner-verbs-and-tips.md)

<p align="center">
  <img src="!/claude-jumping.svg" alt="章节分隔符" width="60" height="50">
</p>

## 🎬 视频 / 播客

| 视频 / 播客 | 来源 | YouTube |
|-----------------|--------|--------|
| 从 Vibe Coding 到智能体工程（Andrej）\| 2026 年 5 月 2 日 \| AI Engineer | [![Karpathy](!/tags/community-karpathy.svg)](https://x.com/karpathy) | [YouTube](https://www.youtube.com/watch?v=96jN2OCOfLs) |
| 完整演示：AI 编码工作流（Matt）\| 2026 年 4 月 24 日 \| Matt Pocock | [![Matt](!/tags/community-matt.svg)](https://x.com/mattpocockuk) | [YouTube](https://youtu.be/-QFHIoCo-Ko) |
| 关于调研-计划-实现，我们都错在哪里（Dex）\| 2026 年 3 月 24 日 \| MLOps Community | [![Dex](!/tags/community-dex.svg)](https://x.com/daborhyde) | [YouTube](https://youtu.be/YwZR6tc7qYg) |
| 与 Boris Cherny 一起构建 Claude Code（Boris）\| 2026 年 3 月 4 日 \| The Pragmatic Engineer | [![Boris](!/tags/boris-cherny.svg)](https://x.com/bcherny) | [YouTube](https://youtu.be/julbw1JuAz0) |
| Claude Code 负责人：编码问题解决之后会发生什么（Boris）\| 2026 年 2 月 19 日 \| Lenny's Podcast | [![Boris](!/tags/boris-cherny.svg)](https://x.com/bcherny) | [YouTube](https://youtu.be/We7BZVKbCVw) |
| 走进 Claude Code 及其创造者 Boris Cherny（Boris）\| 2026 年 2 月 17 日 \| Y Combinator | [![Boris](!/tags/boris-cherny.svg)](https://x.com/bcherny) | [YouTube](https://youtu.be/PQU9o_5rHC4) |
| Boris Cherny（Claude Code 创造者）谈他的职业成长（Boris）\| 2025 年 12 月 15 日 \| Ryan Peterman | [![Boris](!/tags/boris-cherny.svg)](https://x.com/bcherny) | [YouTube](https://youtu.be/AmdLVWMdjOk) |
| Claude Code 的秘密：来自构建它的工程师（Cat）\| 2025 年 10 月 29 日 \| Every | [![Boris](!/tags/boris-cherny.svg)](https://x.com/bcherny) | [YouTube](https://youtu.be/IDSAMqip6ms) |

<p align="center">
  <img src="!/claude-jumping.svg" alt="章节分隔符" width="60" height="50">
</p>

## 🔔 订阅

| 来源 | 名称 | 徽章 |
|--------|------|-------|
| ![Reddit](https://img.shields.io/badge/-FF4500?style=flat&logo=reddit&logoColor=white) | [r/ClaudeAI](https://www.reddit.com/r/ClaudeAI/), [r/ClaudeCode](https://www.reddit.com/r/ClaudeCode/), [r/Anthropic](https://www.reddit.com/r/Anthropic/) | ![Boris + 团队](!/tags/claude.svg) |
| ![X](https://img.shields.io/badge/-000?style=flat&logo=x&logoColor=white) | [Claude](https://x.com/claudeai), [Claude Devs](https://x.com/ClaudeDevs), [Anthropic](https://x.com/AnthropicAI), [Boris](https://x.com/bcherny), [Thariq](https://x.com/trq212), [Cat](https://x.com/_catwu), [Lydia](https://x.com/lydiahallie), [Noah](https://x.com/noahzweben), [Anthony](https://x.com/amorriscode), [Alex](https://x.com/alexalbert__), [Kenneth](https://x.com/neilhtennek) | ![Boris + 团队](!/tags/claude.svg) |
| ![X](https://img.shields.io/badge/-000?style=flat&logo=x&logoColor=white) | [Jesse Kriss](https://x.com/obra) ([Superpowers](https://github.com/obra/superpowers)), [Affaan Mustafa](https://x.com/affaanmustafa) ([ECC](https://github.com/affaan-m/everything-claude-code)), [Garry Tan](https://x.com/garrytan) ([gstack](https://github.com/garrytan/gstack)), [Dex Horthy](https://x.com/dexhorthy) ([HumanLayer](https://github.com/humanlayer/humanlayer)), [Kieran Klaassen](https://x.com/kieranklaassen) ([Compound Eng](https://github.com/EveryInc/compound-engineering-plugin)), [Tabish Gilani](https://x.com/0xTab) ([OpenSpec](https://github.com/Fission-AI/OpenSpec)), [Brian McAdams](https://x.com/BMadCode) ([BMAD](https://github.com/bmad-code-org/BMAD-METHOD)), [Lex Christopherson](https://x.com/official_taches) ([GSD](https://github.com/gsd-build/get-shit-done)), [Matt Pocock](https://x.com/mattpocockuk) ([Skills](https://github.com/mattpocock/skills)), [Dani Avila](https://x.com/dani_avila7) ([CC Templates](https://github.com/davila7/claude-code-templates)), [Dan Shipper](https://x.com/danshipper) ([Every](https://every.to/)), [Andrej Karpathy](https://x.com/karpathy) ([AutoResearch](https://x.com/karpathy/status/2015883857489522876)), [Peter Steinberger](https://x.com/steipete) ([OpenClaw](https://x.com/openclaw)), [Sigrid Jin](https://x.com/realsigridjin) ([claw-code](https://github.com/ultraworkers/claw-code)), [Yeachan Heo](https://x.com/bellman_ych) ([oh-my-claudecode](https://github.com/Yeachan-Heo/oh-my-claudecode)) | ![社区](!/tags/community.svg) |
| ![YouTube](https://img.shields.io/badge/-F00?style=flat&logo=youtube&logoColor=white) | [Anthropic](https://www.youtube.com/@anthropic-ai) | ![Boris + 团队](!/tags/claude.svg) |
| ![YouTube](https://img.shields.io/badge/-F00?style=flat&logo=youtube&logoColor=white) | [Lenny's Podcast](https://www.youtube.com/@LennysPodcast), [Y Combinator](https://www.youtube.com/@ycombinator), [The Pragmatic Engineer](https://www.youtube.com/@pragmaticengineer), [Ryan Peterman](https://www.youtube.com/@ryanlpeterman), [Every](https://www.youtube.com/@every_media), [MLOps Community](https://www.youtube.com/@MLOps) | ![社区](!/tags/community.svg) |

<p align="center">
  <img src="!/claude-jumping.svg" alt="章节分隔符" width="60" height="50">
</p>

## ☠️ 创业公司 / 商业产品

| Claude 能力 | 被替代的产品 |
|-|-|
|[**Code Review**](https://code.claude.com/docs/en/code-review)|[Greptile](https://greptile.com), [CodeRabbit](https://coderabbit.ai), [Devin Review](https://devin.ai), [OpenDiff](https://opendiff.com), [Cursor BugBot](https://bugbot.dev)|
|[**语音听写**](https://code.claude.com/docs/en/voice-dictation)|[Wispr Flow](https://wisprflow.ai), [SuperWhisper](https://superwhisper.com/)|
|[**远程控制**](https://code.claude.com/docs/en/remote-control)|[OpenClaw](https://openclaw.ai/)
|[**Claude in Chrome**](https://code.claude.com/docs/en/chrome)|[Playwright MCP](https://github.com/microsoft/playwright-mcp), [Chrome DevTools MCP](https://developer.chrome.com/blog/chrome-devtools-mcp)|
|[**Computer Use**](https://docs.anthropic.com/en/docs/agents-and-tools/computer-use)|[OpenAI CUA](https://openai.com/index/computer-using-agent/)|
|[**Cowork**](https://claude.com/blog/cowork-research-preview)|[ChatGPT Agent](https://openai.com/chatgpt/agent/), [Perplexity Computer](https://www.perplexity.ai/computer/), [Manus](https://manus.im)|
|[**Tasks**](https://x.com/trq212/status/2014480496013803643)|[Beads](https://github.com/steveyegge/beads)
|[**计划模式**](https://code.claude.com/docs/en/common-workflows)|[Agent OS](https://github.com/buildermethods/agent-os)|
|[**设计**](https://claude.com/design)|[Figma](https://figma.com), [Framer](https://framer.com), [Sketch](https://sketch.com), [v0](https://v0.dev)|
|[**Agent SDK**](https://code.claude.com/docs/en/agent-sdk/overview)|[LangChain](https://langchain.com), [LangGraph](https://www.langchain.com/langgraph), [CrewAI](https://www.crewai.com), [AutoGen](https://github.com/microsoft/autogen), [OpenAI Assistants API](https://platform.openai.com/docs/assistants/overview)|
|[**Skills / 插件**](https://code.claude.com/docs/en/plugins)|YC AI 套壳创业公司（[reddit](https://reddit.com/r/ClaudeAI/comments/1r6bh4d/claude_code_skills_are_basically_yc_ai_startup/)）|

<p align="center">
  <img src="!/claude-jumping.svg" alt="章节分隔符" width="60" height="50">
</p>

<a id="billion-dollar-questions"></a>

![价值千金的问题](!/tags/billion-dollar-questions.svg)

*如果你有答案，欢迎邮件告知：shanraisshan@gmail.com*

**记忆与指令（4）**

1. CLAUDE.md 里究竟应该写什么——又应该省略什么？
2. 已有 CLAUDE.md 的情况下，是否真的还需要单独的 constitution.md 或 rules.md？
3. CLAUDE.md 应该多久更新一次？如何判断它已经过时？
4. 为什么 Claude 仍然会忽略 CLAUDE.md 中的指令——即使指令用全大写写明 MUST？（[reddit](https://reddit.com/r/ClaudeCode/comments/1qn9pb9/claudemd_says_must_use_agent_claude_ignores_it_80/)）

**代理、Skills 与工作流（6）**

1. 什么时候该用命令、什么时候用代理、什么时候用 Skill——又什么时候原生 Claude Code 就够了？
2. 随着模型不断改进，代理、命令和工作流应该多久更新一次？
3. 应该用通用子代理，还是面向特定功能/角色的代理？给子代理设定详细 persona 能否提升质量？面向研究/视觉的“完美 persona 提示词”长什么样？
4. 应该依赖 Claude Code 内置的计划模式，还是构建自己的计划命令/代理来强制团队工作流？
5. 如果你有个人 Skill（如带自己编码风格的 `/implement`），如何在不冲突的前提下融入社区 Skill（如 `/simplify`）——两者冲突时谁说了算？
6. 我们到那一步了吗？能否把现有代码库转换成规格说明、删除代码，再让 AI 仅凭这些规格说明重新生成完全相同的代码？

**规格说明与文档（3）**

1. 仓库中的每个功能是否都应该有一份 markdown 格式的规格说明？
2. 规格说明需要多久更新一次，才不会在新功能实现后过时？
3. 实现新功能时，如何处理对其他功能规格说明的连锁影响？

### 🤔 [代码还重要吗？](https://github.com/shanraisshan/agentic-engineering)

<p align="center">
  <img src="!/claude-jumping.svg" alt="章节分隔符" width="60" height="50">
</p>

## 报告

<p align="center">
  <a href="reports/claude-agent-sdk-vs-cli-system-prompts.md"><img src="https://img.shields.io/badge/Agent_SDK_vs_CLI-555?style=for-the-badge" alt="Agent SDK 与 CLI"></a>
  <a href="reports/claude-in-chrome-v-chrome-devtools-mcp.md"><img src="https://img.shields.io/badge/Browser_Automation_MCP-555?style=for-the-badge" alt="浏览器自动化 MCP"></a>
  <a href="reports/claude-global-vs-project-settings.md"><img src="https://img.shields.io/badge/Global_vs_Project_Settings-555?style=for-the-badge" alt="全局与项目设置"></a>
  <a href="reports/claude-skills-for-larger-mono-repos.md"><img src="https://img.shields.io/badge/Skills_in_Monorepos-555?style=for-the-badge" alt="Monorepo 中的 Skills"></a>
  <br>
  <a href="reports/claude-agent-memory.md"><img src="https://img.shields.io/badge/Agent_Memory-555?style=for-the-badge" alt="代理记忆"></a>
  <a href="reports/claude-advanced-tool-use.md"><img src="https://img.shields.io/badge/Advanced_Tool_Use-555?style=for-the-badge" alt="进阶工具使用"></a>
  <a href="reports/claude-usage-and-rate-limits.md"><img src="https://img.shields.io/badge/Usage_&_Rate_Limits-555?style=for-the-badge" alt="用量与速率限制"></a>
  <a href="reports/claude-agent-command-skill.md"><img src="https://img.shields.io/badge/Agents_vs_Commands_vs_Skills-555?style=for-the-badge" alt="代理、命令与 Skills 对比"></a>
  <br>
  <a href="reports/llm-day-to-day-degradation.md"><img src="https://img.shields.io/badge/LLM_Degradation-555?style=for-the-badge" alt="LLM 退化"></a>
  <a href="reports/why-harness-is-important.md"><img src="https://img.shields.io/badge/Why_Harness_is_Important-555?style=for-the-badge" alt="为什么运行框架很重要"></a>
  <a href="reports/claude-spinner-verbs-and-tips.md"><img src="https://img.shields.io/badge/Spinner_Verbs_&_Tips-555?style=for-the-badge" alt="Spinner 动词与技巧"></a>
</p>

<p align="center">
  <img src="!/claude-jumping.svg" alt="章节分隔符" width="60" height="50">
</p>

<a id="how-to-use"></a>

## <img src="!/tags/how-to-use-hd.svg" alt="使用方法">

按以下步骤操作，充分利用本仓库：

1. **把本仓库当作一门课程来读，而不是一个工作流或 Skill。** 它首先是参考资料；实践操作留到后面。
2. **不要把 Claude 当聊天机器人用。** 学习基本构件——代理、命令、Skills、钩子——再把它们组装成你自己的工作流。
3. **运行 [`/weather-orchestrator`](orchestration-workflow/orchestration-workflow.md)**，查看完整的命令 → 代理 → Skill 流程。可把它作为任何开发工作流的模板，从计划到交付。
4. **工作时留意自定义钩子提示音。** 钩子实现位于专门的 [Claude Code Hooks 仓库](https://github.com/shanraisshan/claude-code-hooks)；其他模式如 [Agent Teams](implementation/claude-agent-teams-implementation.md) 则随本仓库的 `implementation/` 目录一同提供。
5. **从 [🔥 热门](#-hot) 子表学习进阶主题及其实现**——例如 [Ralph Wiggum 自演进循环](https://github.com/shanraisshan/ralph-wiggum-self-evolving-loop) 是一个可完整运行的仓库，你可以克隆它端到端地查看这类模式之一。
6. **在你自己的项目中，让 Claude 参考[技巧与窍门](#-tips-and-tricks-83)章节**，并请它提出修改建议——尤其是如何重构你的 `CLAUDE.md`。每条建议都来自 Claude 团队或社区。
7. **订阅[订阅章节](#-subscribe)中的 Reddit 和 YouTube 频道**，跟进社区动态。

**🎬 视频**

<a href="https://www.youtube.com/watch?v=AkAhkalkRY4"><img src="!/thumbnail/video-1.png" alt="在 YouTube 上观看" width="240"></a>
<a href="https://youtu.be/lPjhM6BBK0Q"><img src="!/thumbnail/video-2.png" alt="在 YouTube 上观看" width="240"></a>

**📊 演示文稿**

<a href="https://github.com/shanraisshan/claude-code-best-practice/tree/main/presentation/2026-04-25-gdg-kolachi-cli-claude-code-gemini"><img src="!/thumbnail/presentation-1.png" alt="Claude Code 与 Gemini CLI——GDG Kolachi" width="240"></a>

<p align="center">
  <img src="!/claude-jumping.svg" alt="章节分隔符" width="60" height="50">
</p>

<p align="center">
  <a href="https://github.com/trending?since=monthly"><img src="!/root/github-trending.png" alt="GitHub Trending" width="1200"></a><br>
  ✨2026 年 3 月 GitHub 趋势榜✨
</p>

## Star 历史

[![Star History Chart](https://api.star-history.com/svg?repos=shanraisshan/claude-code-best-practice&type=Date&v=2)](https://star-history.com/#shanraisshan/claude-code-best-practice&Date)

<a href="https://github.com/shanraisshan/claude-code-best-practice/stargazers"><img src="https://img.shields.io/github/stars/shanraisshan/claude-code-best-practice?style=flat&label=%E2%98%85&labelColor=555&color=white" alt="GitHub Star 数" align="center"></a> 星标数量仍在增长

## 其他仓库

<table>
<tr>
<td align="center" width="140">
  <a href="https://github.com/shanraisshan/claude-code-hooks"><img src="!/claude-speaking.svg" alt="Claude Code Hooks" width="64" height="64"></a><br>
  <a href="https://github.com/shanraisshan/claude-code-hooks"><strong>Claude Code<br>Hooks</strong></a>
</td>
<td align="center" width="140">
  <a href="https://github.com/shanraisshan/codex-cli-best-practice"><img src="!/codex-jumping.svg" alt="Codex CLI Best Practice" width="64" height="64"></a><br>
  <a href="https://github.com/shanraisshan/codex-cli-best-practice"><strong>Codex CLI<br>Best Practice</strong></a>
</td>
<td align="center" width="140">
  <a href="https://github.com/shanraisshan/codex-cli-hooks"><img src="!/codex-speaking.svg" alt="Codex CLI Hooks" width="64" height="64"></a><br>
  <a href="https://github.com/shanraisshan/codex-cli-hooks"><strong>Codex CLI<br>Hooks</strong></a>
</td>
<td align="center" width="140">
  <a href="https://github.com/shanraisshan/gemini-cli-best-practice"><img src="!/gemini-jumping.svg" alt="Gemini CLI Best Practice" width="64" height="64"></a><br>
  <a href="https://github.com/shanraisshan/gemini-cli-best-practice"><strong>Gemini CLI<br>Best Practice</strong></a>
</td>
<td align="center" width="140">
  <a href="https://github.com/shanraisshan/gemini-cli-hooks"><img src="!/gemini-speaking.svg" alt="Gemini CLI Hooks" width="64" height="64"></a><br>
  <a href="https://github.com/shanraisshan/gemini-cli-hooks"><strong>Gemini CLI<br>Hooks</strong></a>
</td>
</tr>
</table>

## 开发方式

![开发方式](!/tags/developed-by.svg)

> | # | 工作流 | 说明 |
> |---|----------|-------------|
> | 1 | /workflows:development-workflows | 通过并行调研全部 10 个工作流仓库，更新 DEVELOPMENT WORKFLOWS 表格和跨工作流分析报告 |
> | 2 | /workflows:skill-collections | 通过并行调研全部 5 个 Skill 合集仓库，更新 SKILL COLLECTIONS 表格 |
> | 3 | /workflows:agent-collections | 通过并行调研全部代理合集仓库，更新 AGENT COLLECTIONS 表格 |
> | 4 | /workflows:best-practice:workflow-concepts | 用最新的 Claude Code 功能和概念更新 README 的 CONCEPTS 章节 |
> | 5 | /workflows:best-practice:workflow-claude-settings | 跟踪 Claude Code 设置报告的变更，找出需要更新的内容 |
> | 6 | /workflows:best-practice:workflow-claude-subagents | 跟踪 Claude Code 子代理报告的变更，找出需要更新的内容 |
> | 7 | /workflows:best-practice:workflow-claude-commands | 跟踪 Claude Code 命令报告的变更，找出需要更新的内容 |
> | 8 | /workflows:best-practice:workflow-claude-skills | 跟踪 Claude Code Skills 报告的变更，找出需要更新的内容 |

## 附加徽章

[![Claude for OSS](!/tags/claude-for-oss.svg)](https://claude.com/contact-sales/claude-for-oss)
[![Claude Community Ambassador](!/tags/claude-community-ambassador.svg)](https://claude.com/community/ambassadors)
[![Claude Certified Architect](!/tags/claude-certified-architect.svg)](https://anthropic.skilljar.com/claude-certified-architect-foundations-access-request)
[![Anthropic Academy](!/tags/anthropic-academy.svg)](https://anthropic.skilljar.com/)
[![Join Claude Pakistan community on WhatsApp](!/tags/whatsapp-claude-pakistan.svg)](https://chat.whatsapp.com/BDUV2stIS0c7X5uY7RY6nS)

<p align="center">
  <img src="!/claude-jumping.svg" alt="章节分隔符" width="60" height="50">
</p>

## <img src="!/tags/sponsor-heart.svg" width="22" height="22" align="center"> 赞助我的工作

如果你喜欢我的工作，请请我喝一杯 doodh patti 奶茶 🍵，支持渠道：

<a href="https://buy.polar.sh/polar_cl_R6wjUESl8RiJD0iVaTyStBUV6WNuYvDmLJ0si1XXj4C"><img src="!/tags/polar.svg" alt="Polar" width="40" height="40" align="center"></a> <a href="https://buy.polar.sh/polar_cl_R6wjUESl8RiJD0iVaTyStBUV6WNuYvDmLJ0si1XXj4C"><strong>Polar</strong></a>

**想让你的品牌出现在页头？** 页头广告位开放中——邮件联系 [shanraisshan@gmail.com](mailto:shanraisshan@gmail.com)。
