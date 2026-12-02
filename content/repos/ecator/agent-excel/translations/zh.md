[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Workflow Status](https://github.com/ecator/agent-excel/actions/workflows/build.yml/badge.svg)](https://github.com/ecator/agent-excel/releases)

[🇨🇳中文](https://www.readme-i18n.com/zh/ecator/agent-excel)
[🇯🇵日本語](https://www.readme-i18n.com/ja/ecator/agent-excel)
[🇰🇷한국어](https://www.readme-i18n.com/ko/ecator/agent-excel)
[🇩🇪Deutsch](https://www.readme-i18n.com/de/ecator/agent-excel) 
[🇪🇸Español](https://www.readme-i18n.com/es/ecator/agent-excel)
[🇫🇷français](https://www.readme-i18n.com/fr/ecator/agent-excel)
[🇵🇹Português](https://www.readme-i18n.com/pt/ecator/agent-excel)
[🇷🇺Русский](https://www.readme-i18n.com/ru/ecator/agent-excel)


# AgentExcel

一个专为 AI Agent 打造的本地 HTTP API 服务与轻量级 CLI 客户端，旨在通过 RESTful API 控制 Microsoft Excel。

架构如下图所示：

```mermaid
graph LR
    A[Agent]
    
    subgraph Daemon ["AgentExcel Daemon Process"]
        B[Daemon HTTP Service]
        C[Excel COM Interop Layer]
        B --> C
    end

    subgraph Excel ["Excel Process (excel.exe)"]
        D[Excel COM Server]
    end

    A -->|HTTP Request| B
    B -->|HTTP Response| A

    C -->|COM / RPC| D
```

## 设计理念：所见即 AI 所见

AgentExcel 基于人机在实时电子表格上无缝、实时协作的原则构建：

- **共享 Excel 实例**：AI 直接在你正在操作的同一个 Excel 进程和活动工作簿中执行操作，消除割裂的后台副本或文件同步问题。
- **视觉透明性（`Visible = true`）**：刻意以 `Visible = true` 模式运行，你可以实时直观地观察 AI 在 Excel 中执行的每一步操作。这带来了完全的透明度和即时反馈，并允许你随时无缝介入或接管。

## 安装

请下载 [use-agent-excel.zip](https://github.com/ecator/agent-excel/releases/latest) 并解压到你的 Agent 技能目录中（例如 `.agents/skills`）。
安装完成后，你可以向 Agent 提出如下问题：
```
What workbooks are currently open?
```

## 核心特性

- **高频控制**：让 AI Agent 能够以极高速度读写用户当前打开并正在操作的 Excel 表格。
- **客户端-守护进程架构**：
  - **守护进程（Daemon）**：持久化后台服务，长期持有 Excel COM 对象句柄，并暴露本地 HTTP 端点。
  - **客户端（Client）**：轻量级 CLI 触发器，用于启动、停止或检查守护进程状态。
- **COM 安全性**：专注于附加到现有 Excel 实例，防止内存泄漏或僵尸进程。
- **空闲自动释放**：在连续 5 分钟无活动（无 Excel 请求）后自动释放 Excel COM 实例。释放前若没有打开的工作簿，还会退出 Excel 进程，从而避免僵尸 Excel 进程在后台无限运行并阻塞系统关机。

## 技术栈

- **语言/框架**：C# 13 / .NET 10（仅限 Windows 平台）
- **框架**：ASP.NET Core Minimal APIs
- **依赖项**：Microsoft Office Excel COM Interop

## 快速开始

### CLI 生命周期管理

**启动服务**（在后台静默运行守护进程）：
```powershell
AgentExcel.exe start
```

**检查状态**：
```powershell
AgentExcel.exe status
```

**停止服务**：
```powershell
AgentExcel.exe stop
```

**显示 API 文档**：
```powershell
AgentExcel.exe api
```
> 有关 API 用法的详细信息，请参阅 [SKILL.md](skills/use-agent-excel/SKILL.md)。

## 开发者指南

有关详细指南、代码风格规范和 COM 内存管理规则，请参阅 [AGENTS.md](AGENTS.md)。

### 开发脚本

项目在 `scripts/` 目录中提供了 PowerShell 脚本，用于自动化常见开发任务：

*   **`build.ps1`**：停止所有正在运行的后台守护进程以防止文件锁定，然后构建解决方案。
*   **`cli.ps1`**：用于执行 `AgentExcel.exe` CLI 命令的包装脚本。若源文件有更新，会自动重新构建项目。
*   **`format.ps1`**：使用 `dotnet format` 格式化 C# 源文件。
*   **`publish.ps1`**：将项目发布为位于 `skills/use-agent-excel/bin/` 下的自包含单文件可执行程序。
*   **`start.ps1`**：通过 CLI 包装器在端口 `4869` 上启动守护进程服务器。
*   **`stop.ps1`**：优雅地停止正在运行的守护进程服务器。
*   **`test.ps1`**：确保 Microsoft Excel 正在运行（必要时自动启动），并使用 `dotnet test` 执行单元/集成测试。你可以传入额外参数（例如 `--filter`）。
*   **`version.ps1 <version>`**：更新 `AgentExcel.csproj` 和技能清单 `SKILL.md` 中的版本号。

### 发布新版本

按照以下步骤发布新版本的 AgentExcel：

1.  使用版本管理脚本更新整个仓库的版本号：
```powershell
.\scripts\version.ps1 x.y.z
```
2.  发布到技能目录：
```powershell
.\scripts\publish.ps1
```
3.  暂存更改：
```powershell
git add .
```
4.  提交更改（例如使用 Conventional Commits 格式的提交信息）：
```powershell
git commit -m "chore: bump version to x.y.z"
```
5.  为新版本创建 Git 标签：
```powershell
git tag vx.y.z
```
6.  将提交和标签推送到远程仓库：
```powershell
git push
git push --tags
```
