<!-- Keep these links. Translations will automatically update with the README. -->
[中文](https://zdoc.app/zh/rootsli/claude-quickstart-cn) | 
[English](https://zdoc.app/en/rootsli/claude-quickstart-cn) | 
[Deutsch](https://zdoc.app/de/rootsli/claude-quickstart-cn) | 
[Español](https://zdoc.app/es/rootsli/claude-quickstart-cn) | 
[français](https://zdoc.app/fr/rootsli/claude-quickstart-cn) | 
[日本語](https://zdoc.app/ja/rootsli/claude-quickstart-cn) | 
[한국어](https://zdoc.app/ko/rootsli/claude-quickstart-cn) | 
[Português](https://zdoc.app/pt/rootsli/claude-quickstart-cn) | 
[Русский](https://zdoc.app/ru/rootsli/claude-quickstart-cn)

# Claude Quickstart Kit (Chinese Edition)

A Chinese starter configuration kit for Claude, including global Claude configuration templates, project-level configuration templates, and `.claude` configuration templates (hooks, rules, skills, etc.), helping you quickly configure Claude rules for your project from scratch.

## Installation

1. **Global Rules**: Copy the contents of `global-CLAUDE.md` to the global configuration directory and rename it to `~/.claude/CLAUDE.md` [Optional]
2. **Project Rules**: Copy the entire `.claude/` folder into the project root directory
3. **Project Rules**: Copy `CLAUDE.md` into the project root directory
4. [**Install Superpowers**](https://github.com/obra/superpowers): Superpowers includes a collection of skills and instructions (such as brainstorming, code review, TDD, debugging, etc.) that greatly enhance Claude Code's capabilities and efficiency [Recommended]
5. [**Install planning-with-files**](https://github.com/OthmanAdi/planning-with-files): planning-with-files is a file-based project planning tool that helps you manage project plans more conveniently [Recommended]
> This tool is built on Manus core technical practices and is worth trying
6. Installation complete

```
项目根目录/
├── global-CLAUDE.md                   <- 全局配置
├── CLAUDE.md                          <- 项目级配置
├── .claude/                           <- 完整复制此文件夹
│   ├── settings.json                  <- 钩子配置（自动PRD检测）
│   ├── hooks/
│   │   └── prd-detector.py            <- PRD关键字检测钩子
│   ├── skills/
│   │   └── debug-helper/
│   │   │   └── SKILL.md               <- /debug-helper 技能
│   │   └── git-commit/
│   │   │   └── SKILL.md               <- /git-commit 技能
│   │   └── prd-create/
│   │       └── SKILL.md               <- /prd-create 技能
│   └── rules/
│       ├── coding-style.md            <- 编码风格规范
│       ├── date-rules.md              <- 日期计算规则
│       ├── execution-rules.md         <- 执行完整性规则
│       ├── prd-guide.md               <- PRD编写参考指南
│       ├── project-rules.md           <- 开发流程规范
│       └── security-rules.md          <- 安全规则
├── src/
└── ...
```

6. Modify each configuration file according to your own project, especially the "Tech Stack" section in `CLAUDE.md`
7. After running Claude Code, the rules will be applied automatically

## Description of Each File

| File | Purpose | Description |
|------|------|------|
| `global-CLAUDE.md` | Global Configuration | Contains global rules such as project name, project description, project tech stack, etc. |
| `CLAUDE.md` | Project-Level Configuration | Contains 8 major sections of rules covering project language, tech stack, quality, security, architecture, etc. |
| `settings.json` | Hook Configuration | Configures automatic PRD keyword detection |
| `prd-detector.py` | PRD Detection Hook | Identifies PRD-related keywords in user input and provides usage guidance |
| `SKILL.md` | PRD Generation Skill | Enter `/prd-create` to trigger the five-step PRD authoring workflow |
| `coding-style.md` | Coding Style Guidelines | 8 rules covering naming conventions, constant definitions, type constraints, error handling, etc. |
| `project-rules.md` | Development Workflow Guidelines | 10 rules covering TDD, upfront risk checks, commit conventions, error handling, etc. |
| `date-rules.md` | Date Calculation Rules | Date calculations must be implemented in code; LLM mental estimation is prohibited (4 rules total) |
| `execution-rules.md` | Execution Integrity Rules | 4 execution rules covering post-edit verification, global search, variant search, etc. |
| `security-rules.md` | Security Rules | 6 major sections covering authentication & authorization, OWASP Top 10, secret management, etc. |
| `prd-guide.md` | PRD Writing Reference | A five-step reference guide for turning product ideas into standard PRD documents |

## How to Use the PRD (Product Requirements Document) Feature

Simply enter phrases like "I want to build an app like this", and the system will automatically guide you into the PRD authoring workflow.

### Method 1: Automatic Detection (Hook Triggered)

Just type naturally as in everyday conversation:
- "Help me build a sports recommendation app"
- "Help me write a requirements document"
- "Generate a service proposal for me"

Once PRD-related keywords are detected, it will automatically prompt you to use the `/prd-create` command.

### Method 2: Manual Invocation (Skill Command)

Type `/prd-create` directly in Claude Code to immediately start the five-step standard PRD authoring workflow.

### Five-Stage Workflow

| Stage | Topic | Specific Function |
|------|------|--------|
| Stage 1 | Concretizing the Idea | Turns vague ideas into clear requirements through 4 core questions |
| Stage 2 | Business Feasibility Assessment | 5-item scoring for project approval + breakdown analysis of 3 competitors |
| Stage 3 | Technical Research | Determine the tech stack + gather references and implementation approaches |
| Stage 4 | Generate PRD Document | Automatically generates a complete PRD document across 10 standard sections |
| Stage 5 | Follow-up Actions | Choose to save to `docs/PRD.md`, revise the document, or start development directly |

## Hook System Overview

### What is a Hook?
A hook is a script that runs automatically in Claude Code when a specific event is triggered.
This project includes a hook that automatically detects PRD-related keywords **when the user sends a message**.

### How It Works
1. You send a message to Claude Code
2. `prd-detector.py` searches the message for PRD keywords
3. If keywords match, it automatically prompts: recommended to use `/prd-create`
4. If no keywords match, it runs silently without affecting normal conversation

### Customizing Keywords
Open `.claude/hooks/prd-detector.py` and modify `POSITIVE_KEYWORDS` and `NEGATIVE_KEYWORDS` as needed.

## 5 Major Development Pain Points Solved by This Kit

| Pain Point | Root Cause | Configuration Solution | Further Optimization Direction |
|------|------|----------------|---------------|
| Change one place, break many | Same config scattered across multiple places | Follows the SSOT (Single Source of Truth) principle, defined in one place only | Automated validation to prevent missed updates |
| AI coding style varies every time | No unified rules, AI guesses randomly | `CLAUDE.md` provides unified mandatory standards | Fine-grained rules customizable per project |
| Similar bugs keep recurring | AI forgets past mistakes | Prevented upfront via error-handling and security rules | Automated accumulation of an error knowledge base |
| Code grows bloated and messy | Oversized files, mixed responsibilities | Enforces SRP (Single Responsibility Principle) + file line-count limits | Support for automated refactoring and code-splitting tools |
| Unsure where to start modifying/maintaining | Cannot see overall project structure | Enforces pre-edit verification and TDD workflow standards | AI automated project structure analysis + advanced workflows |

## Verifying That Configuration Is Active
1. Enter in Claude Code: `告诉我这个项目的所有规则` (Tell me all the rules of this project)
2. Confirm the reply is in Simplified Chinese
3. Check whether it accurately identifies the project tech stack (Next.js, TypeScript, etc.)
4. Enter: `写代码需要遵守哪些规范？` (What rules must be followed when writing code?); if it mentions principles like SSOT and SRP, the configuration is working properly

## Frequently Asked Questions (FAQ)

**Q: How do I change the tech stack?**
A: Modify the "技术栈" (Tech Stack) section in `CLAUDE.md` according to your own project. You can use React, Vue, Python, or any technology.

**Q: Can it be used in the Cursor editor?**
A: Cursor uses a `.cursorrules` file. Copying the contents of `CLAUDE.md` into `.cursorrules` achieves a similar effect.

**Q: Why does it feel like nothing changed after configuration?**
A: Restart Claude Code and enter "告诉我项目规则" again. If it still isn't recognized, check that the folder paths are placed correctly.

**Q: Why doesn't the `/prd-create` command respond?**
A: Check whether `.claude/skills/prd-create/SKILL.md` exists. Restarting Claude Code will load the skill. Skills only work in Claude Code (not supported in other editors like Cursor).

**Q: What if the hook doesn't take effect?**
A: Check in the following order:
1. Check whether `.claude/settings.json` exists
2. Check whether Python 3 is installed (`python3 --version`)
3. Run the test command: `echo '{"prompt":"想做应用"}' | python3 .claude/hooks/prd-detector.py`
4. If there is output, it works; if no output, no keyword matched

**Q: How do I disable the hook?**
A: Simply remove the `"hooks"` section from `.claude/settings.json`. The rule files (`rules/`) and skill (`/prd-create`) work independently without the hook.

**Q: Why do bugs still appear even after tests pass?**
A: Tests only cover the scenarios you wrote; you need to add edge cases such as null values, network interruptions, and massive datasets. The upfront risk-check rules in `project-rules.md` are designed to prevent such omissions.

## Limitations of This Kit

This is a **basic static rule configuration** and does not include the following advanced capabilities:

- **No pop-up warnings when rules are violated** — If AI ignores rules while writing code, it will not automatically detect or roll back changes
- **Dangerous AI operations (deleting files, force pushing, etc.) cannot be automatically intercepted or rolled back** — There is no mechanism to automatically block dangerous commands before execution
- **Does not support one-line automation of complex repetitive tasks** — There are no workflows to automate repetitive tasks such as component creation or page setup
- **Cannot orchestrate multi-AI division of labor** — Cannot form an AI team with separate roles for design, development, and verification
