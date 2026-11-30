<div align="center">

<h1>Dish AI Commit Gen</h1>

一款强大的 VSCode 扩展程序，利用 AI 技术生成标准化的 Git/SVN 提交信息。支持多种 AI 提供商，具备智能代码分析和语义索引能力。

[报告 Bug][github-issues-link] · [请求功能][github-issues-link]

<!-- SHIELD GROUP -->

[![][github-contributors-shield]][github-contributors-link]
[![][github-forks-shield]][github-forks-link]
[![][github-stars-shield]][github-stars-link]
[![][github-issues-shield]][github-issues-link]
[![][vscode-marketplace-shield]][vscode-marketplace-link]
[![][total-installs-shield]][total-installs-link]
[![][avarage-rating-shield]][avarage-rating-link]
[![][github-license-shield]][github-license-link]

![Demo](images/demo.gif)

</div>

[English](README.md) | [简体中文](README.zh-CN.md)

<!-- Keep these links. Translations will automatically update with the README. -->

[Deutsch](https://www.readme-i18n.com/littleCareless/dish-ai-commit?lang=de) |
[Español](https://www.readme-i18n.com/littleCareless/dish-ai-commit?lang=es) |
[français](https://www.readme-i18n.com/littleCareless/dish-ai-commit?lang=fr) |
[日本語](https://www.readme-i18n.com/littleCareless/dish-ai-commit?lang=ja) |
[한국어](https://www.readme-i18n.com/littleCareless/dish-ai-commit?lang=ko) |
[Português](https://www.readme-i18n.com/littleCareless/dish-ai-commit?lang=pt) |
[Русский](https://www.readme-i18n.com/littleCareless/dish-ai-commit?lang=ru) |
[中文](https://www.readme-i18n.com/littleCareless/dish-ai-commit?lang=zh)



> 💡 **为什么选择我们？** 与其他 AI 提交工具相比，我们提供最全面的 AI 提供商支持、开创性的语义代码分析以及多维度智能生成功能，是开发者的理想之选。

## 🚀 核心功能概览

- **AI 驱动的提交生成**：基于上下文感知分析，从代码变更中智能创建提交信息
- **多版本控制系统支持**：同时支持 Git 和 SVN 版本控制系统
- **20+ AI 提供商**：支持 OpenAI、Ollama、GitHub Copilot、智谱 AI、DashScope、Gemini、Anthropic Claude、Mistral AI 等（包括免费选项、Ollama 本地部署以及 Azure OpenAI、Vertex AI、Cloudflare Workers AI 等企业级方案）
- **语义代码分析**：Tree-sitter + Qdrant 向量数据库，为提交信息生成提供精准上下文
- **多语言支持**：支持包括英语和中文在内的 19 种语言
- **标准化提交格式**：遵循 Conventional Commits 规范，并支持智能表情符号匹配
- **PR 摘要生成**：根据提交历史自动生成 PR 标题和描述
- **分支名称生成**：根据需求或代码变更智能命名分支
- **周报生成**：AI 驱动的工作总结和进度追踪
- **代码审查**：AI 辅助代码审查，提供详细反馈
- **交互式聊天界面**：通过自然语言实时生成提交信息
- **动态设置界面**：基于 Schema 自动生成的配置界面
- **跨仓库支持**：在单个工作区中处理多个仓库

## 🎯 相比竞品的独特优势

### 1. **最全面的 AI 提供商支持**
- 支持 10+ 主流 AI 服务，包括免费选项
- 一键切换不同 AI 模型，满足各种场景需求

### 2. **智能语义分析**
- 基于 tree-sitter 的开创性代码语义索引
- 提供更准确的代码变更理解与上下文分析

### 3. **多维度智能生成**
- 不仅生成提交信息，还支持 PR 摘要、分支名称和周报
- 一站式满足开发者的文档需求

### 4. **企业级特性**
- 同时支持 SVN 和 Git 版本控制系统
- 适合团队协作的动态配置界面
- 完善的错误处理和用户反馈机制

## ✨ 最新特性

- **PR 摘要生成**：根据 Git 提交历史自动生成 PR 标题和描述。
- **代码语义索引与搜索**：利用 `tree-sitter` 和向量数据库（Qdrant）对代码库进行语义索引，为生成提交信息和代码审查提供更丰富的上下文。
- **Function Calling 模式**：一项实验性功能，通过 AI 的函数调用能力生成结构化的提交信息。
- **动态设置界面**：插件的设置界面现已根据配置定义动态生成，提供更灵活、更详细的选项。

## 功能特性

### 🤖 全面的 AI 提供商支持

我们的扩展支持 20+ AI 提供商，是目前最全面的 AI 驱动提交信息生成器：

| 类别 | 提供商 | 核心特性 | 适用场景 |
|----------|-----------|--------------|----------|
| **高级 AI** | OpenAI (GPT-3.5, GPT-4, GPT-4o, o1-preview, o1-mini) | 最高质量、最新模型 | 生产环境、高质量要求 |
| **本地部署** | Ollama, LM Studio | 100+ 开源模型、完全隐私 | 数据敏感环境、离线使用 |
| **VSCode 集成** | GitHub Copilot | 内置 VSCode AI 服务 | Copilot 订阅用户 |
| **国内 AI 服务** | Zhipu AI (GLM-4), DashScope (Alibaba), Doubao (ByteDance), Deepseek, Baidu Qianfan | 出色的中文处理能力、企业级支持 | 中文用户、企业应用 |
| **国际服务** | Gemini AI, Anthropic Claude, Mistral AI, SiliconFlow, OpenRouter | 全球覆盖、多样化模型选择 | 国际团队、模型灵活性 |
| **企业级方案** | Azure OpenAI, Vertex AI, Cloudflare Workers AI | 企业级安全与合规性 | 大型组织、合规要求 |
| **开源生态** | Together AI, X.AI (Grok), Groq, Prem AI | 高性价比、社区驱动 | 注重预算的用户、开源项目 |

#### 🆓 免费 AI 模型

- **Zhipu AI (GLM-4-Flash)**：每月固定免费额度（[获取 API Key](https://open.bigmodel.cn/usercenter/apikeys)）
- **Gemini AI**：每天 1,500 次免费请求（[获取 API Key](https://makersuite.google.com/app/apikey)）
- **Ollama**：完全免费的本地部署，支持 100+ 模型
- **LM Studio**：免费的本地模型托管与管理

### 📝 版本控制系统支持

- **Git**：全面支持 Git 仓库及高级功能
- **SVN**：完整集成 SVN 并支持提交信息生成
- **跨仓库**：在单个工作区中处理多个仓库
- **混合环境**：无缝兼容 Git 和 SVN 项目

### 📊 周报生成

- **AI 驱动的摘要**：自动生成全面的每周工作报告
- **进度追踪**：分析提交历史和代码变更以总结进度
- **可自定义模板**：创建个性化的报告格式和结构
- **多提供商支持**：可使用任何受支持的 AI 提供商生成报告
- **导出选项**：以多种格式生成报告以便分享

### 🌿 分支名称生成

- **智能分支命名**：根据需求自动生成标准化的分支名称
- **多种输入模式**：支持从功能描述或代码变更生成
- **命名规范**：支持多种分支命名模式和格式
- **AI 集成**：与所有受支持的 AI 提供商无缝集成
- **团队一致性**：确保开发团队之间的分支命名保持一致

### 🧠 高级代码分析与语义索引

- **Tree-sitter 集成**：支持 30+ 编程语言的深度代码解析与分析
- **向量数据库**：基于 Qdrant 的语义代码索引，实现智能上下文理解
- **语义块提取**：识别并提取函数、类、接口和方法
- **智能上下文收集**：自动分析代码变更并构建上下文
- **多嵌入支持**：支持 OpenAI、Ollama 及 OpenAI 兼容的嵌入服务
- **增量索引**：仅对变更的文件进行智能更新，提升性能

### 🎨 现代 WebView 界面

- **交互式聊天界面**：通过自然语言对话实时生成提交信息
- **动态设置界面**：基于 Schema 定义自动生成的配置界面
- **主题支持**：与 VS Code 集成的浅色/深色主题切换
- **响应式设计**：基于 React 和 Tailwind CSS 样式的现代 UI
- **实时预览**：支持实时预览和编辑提交信息
- **命令面板集成**：通过 VSCode 命令面板快速访问所有功能

### ⚙️ 企业级配置

- **动态配置**：基于 Schema 的设置，支持自动校验
- **模型选择**：快速切换 AI 提供商和模型，实时生效
- **Token 统计**：全面的用量追踪与成本监控
- **自定义提示词**：针对不同场景和用例的个性化系统提示词
- **工作区集成**：项目级配置管理与继承
- **配置校验**：自动校验设置与 API 密钥

### 🌍 多语言提交信息生成

支持以下 19 种语言：

- 简体中文 (简体中文)
- 繁體中文 (繁體中文)
- 日语 (日本語)
- 韩语 (한국어)
- 捷克语 (Čeština)
- 德语 (Deutsch)
- 法语 (Français)
- 意大利语 (Italiano)
- 荷兰语 (Nederlands)
- 葡萄牙语 (Português)
- 越南语 (Tiếng Việt)
- 英语 (English)
- 西班牙语 (Español)
- 瑞典语 (Svenska)
- 俄语 (Русский)
- 印度尼西亚语 (Bahasa Indonesia)
- 波兰语 (Polski)
- 土耳其语 (Türkçe)
- 泰语 (ไทย)

### 🎨 遵循 Conventional Commits 规范

遵循 [Conventional Commits](https://www.conventionalcommits.org/) 规范生成提交信息：

- 提交信息格式：

  ```
  <type>[optional scope]: <description>

  [optional body]

  [optional footer(s)]
  ```

- 支持的提交类型：

  - `feat`：新功能
  - `fix`：Bug 修复
  - `docs`：文档变更
  - `style`：代码格式调整
  - `refactor`：代码重构
  - `perf`：性能优化
  - `test`：测试相关变更
  - `build`：构建相关变更
  - `ci`：CI/CD 相关变更
  - `chore`：其他变更
  - `revert`：回退提交

- 自动作用域检测：

  - 根据修改的文件路径自动推断
  - 多文件变更智能分类
  - 可通过配置自定义作用域规则

- 破坏性变更支持：

  - 使用 `!` 标记破坏性变更
  - 在正文中详细描述影响
  - 示例：`feat!: Restructure authentication system`

- 智能描述生成：
  - 自动代码变更分析
  - 关键修改点提取
  - 生成清晰简洁的描述

### 😄 自动添加表情符号

- 自动为提交信息添加表情符号
- 可通过配置启用/禁用：

```json
{
  "dish-ai-commit.features.commitFormat.enableEmoji": true // Enable emoji
}
```

- 表情符号自动匹配提交类型：
  - ✨ feat：新功能
  - 🐛 fix：Bug 修复
  - 📝 docs：文档
  - 💄 style：样式调整
  - ♻️ refactor：代码重构
  - ⚡️ perf：性能优化
  - ✅ test：测试
  - 🔧 chore：其他变更

### 📊 代码分析功能

- 智能代码差异分析
- 自动简化复杂的代码变更
- 保留关键上下文信息

### 🔄 合并提交支持

通过启用 enableMergeCommit 选项，您可以：

- 将多个相关文件的变更合并为一条提交信息
- 自动分析文件关联性
- 生成更简洁的提交记录

### 📋 仅主题提交信息

通过禁用 enableBody 选项，您可以：

- 生成仅包含主题行（不含正文内容）的提交信息
- 创建更简洁的提交历史
- 专注于核心信息

通过配置启用/禁用：

```json
{
  "dish-ai-commit.features.commitFormat.enableBody": false // Disable commit message body
}
```

### 📝 周报模板

周报生成支持自定义模板：

- 通过 systemPrompt 配置自定义提示词
- 按项目/任务汇总
- 自定义报告格式与核心内容

### 🚀 PR 摘要生成

- **自动生成 PR 摘要**：根据 Git 提交历史自动生成 PR 标题和描述。
- **多 AI 提供商支持**：支持使用多种 AI 提供商生成摘要。
- **可自定义**：支持自定义摘要模板。

### 🧠 代码语义索引与搜索

- **语义索引**：利用 `tree-sitter` 和向量数据库（Qdrant）对代码库进行语义索引。
- **上下文增强**：为生成提交信息和代码审查提供更丰富的上下文。
- **多嵌入服务支持**：支持 Ollama 和 Qdrant 等多种嵌入服务。

### 📞 Function Calling 模式

- **结构化提交**：一项实验性功能，通过 AI 的函数调用能力生成结构化的提交信息。
- **工具集成**：允许 AI 模型通过指定工具返回结构化的提交信息数据。

### ⚙️ 动态设置界面

- **动态生成**：插件的设置界面现已根据配置定义动态生成。
- **灵活配置**：提供更灵活、更详细的配置选项。

### 📢 系统通知

- **即时反馈**：成功生成提交信息或周报后接收系统级通知。
- **跨平台**：利用 `node-notifier` 支持 macOS、Windows 和 Linux 上的原生通知。
- **依赖项**：此功能依赖于原生系统库。请确保您的系统已安装必要的组件以使通知正常工作（例如 Windows 上的 `SnoreToast`，macOS 上的 `terminal-notifier`）。

## 配置项

| 配置项 | 类型 | 默认值 | 说明 |
| ------------------------------------------------------ | ------- | ------------------------- | --------------------------------------------------- |
| dish-ai-commit.base.language                           | string  | Simplified Chinese        | 提交信息语言 |
| dish-ai-commit.base.systemPrompt                       | string  | ""                        | 自定义系统提示词 |
| dish-ai-commit.base.provider                           | string  | OpenAI                    | AI 提供商 |
| dish-ai-commit.base.model                              | string  | gpt-3.5-turbo             | AI 模型 |
| dish-ai-commit.providers.openai.apiKey                 | string  | ""                        | OpenAI API 密钥 |
| dish-ai-commit.providers.openai.baseUrl                | string  | https://api.openai.com/v1 | OpenAI API 基础 URL |
| dish-ai-commit.providers.zhipu.apiKey                  | string  | ""                        | 智谱 AI API 密钥 |
| dish-ai-commit.providers.dashscope.apiKey              | string  | ""                        | DashScope API 密钥 |
| dish-ai-commit.providers.doubao.apiKey                 | string  | ""                        | 豆包 API 密钥 |
| dish-ai-commit.providers.ollama.baseUrl                | string  | http://localhost:11434    | Ollama API 基础 URL |
| dish-ai-commit.providers.gemini.apiKey                 | string  | ""                        | Gemini AI API 密钥 |
| dish-ai-commit.providers.deepseek.apiKey               | string  | ""                        | Deepseek AI API 密钥 |
| dish-ai-commit.providers.siliconflow.apiKey            | string  | ""                        | SiliconFlow API 密钥 |
| dish-ai-commit.providers.openrouter.apiKey             | string  | ""                        | OpenRouter API 密钥 |
| dish-ai-commit.features.codeAnalysis.simplifyDiff      | boolean | false                     | 启用 diff 内容简化 |
| dish-ai-commit.features.commitFormat.enableMergeCommit | boolean | false                     | 允许将多个文件变更合并为一次提交 |
| dish-ai-commit.features.commitFormat.enableEmoji       | boolean | true                      | 在提交信息中使用表情符号 |
| dish-ai-commit.features.commitFormat.enableBody        | boolean | true                      | 在提交信息中包含正文内容 |
| dish-ai-commit.features.weeklyReport.systemPrompt      | string  | ""                        | 周报自定义系统提示词 |
| dish-ai-commit.features.prSummary.systemPrompt         | string  | ""                        | PR 摘要自定义系统提示词 |
| dish-ai-commit.features.codeIndex.enabled              | boolean | false                     | 启用代码语义索引 |
| dish-ai-commit.features.codeIndex.provider             | string  | "ollama"                  | 代码索引使用的嵌入提供商 |
| dish-ai-commit.features.codeIndex.model                | string  | "nomic-embed-text"        | 代码索引使用的嵌入模型 |
| dish-ai-commit.features.codeIndex.qdrantUrl            | string  | "http://localhost:6333"   | Qdrant 向量数据库 URL |

### 命令

| 命令 ID | 分类 | 标题 | 说明 |
| ------------------------------------ | ---------------- | ------------------------------------------- | ------------------------------------------------------------------ |
| dish-ai-commit.selectModel           | [Dish AI Commit] | Select the AI ​​model for commit generation | 选择用于生成提交信息的 AI 模型 |
| dish-ai-commit.generateWeeklyReport  | [Dish AI Commit] | Generate weekly report                      | 生成 AI 驱动的每周工作报告 |
| dish-ai-commit.generateBranchName    | [Dish AI Commit] | Generate branch name                        | 根据需求描述生成标准化的分支名称 |
| dish-ai-commit.generateCommitMessage | [Dish AI Commit] | Generate commit message                     | 生成符合规范的提交信息 |
| dish-ai-commit.reviewCode            | [Dish AI Commit] | Code review                                 | AI 辅助代码审查 |
| dish-ai-commit.generatePRSummary     | [Dish AI Commit] | Generate PR Summary                         | 根据 Git 提交历史生成 PR 摘要 |

## 配置说明

1. OpenAI 配置

```json
{
  "dish-ai-commit.base.provider": "openai",
  "dish-ai-commit.providers.openai.apiKey": "your-api-key",
  "dish-ai-commit.providers.openai.baseUrl": "https://api.openai.com/v1"
}
```

2. Ollama 配置

```json
{
  "dish-ai-commit.base.provider": "ollama",
  "dish-ai-commit.providers.ollama.baseUrl": "http://localhost:11434"
}
```

3. VSCode 配置

```json
{
  "dish-ai-commit.base.provider": "vscode"
}
```

4. Deepseek AI 配置

```json
{
  "dish-ai-commit.base.provider": "deepseek",
  "dish-ai-commit.providers.deepseek.apiKey": "your-api-key"
}
```

5. SiliconFlow 配置

```json
{
  "dish-ai-commit.base.provider": "siliconflow",
  "dish-ai-commit.providers.siliconflow.apiKey": "your-api-key"
}
```

6. OpenRouter 配置

```json
{
  "dish-ai-commit.base.provider": "openrouter",
  "dish-ai-commit.providers.openrouter.apiKey": "your-api-key"
}
```

## 📋 使用方法

- 在源代码管理器中选择要提交的文件
- 点击源代码管理器标题栏中的 "Dish AI Commit" 图标
- 或在命令面板中执行 "Dish AI Commit" 命令
- AI 将自动生成符合规范的提交信息

## 📥 安装

1. 在 VS Code 扩展市场中搜索 "Dish AI Commit"
2. 点击安装
3. 重启 VS Code
4. 根据实际需求配置 AI 服务参数

## 📝 更新日志

查看 [CHANGELOG.md](CHANGELOG.md) 获取详细版本历史。

## 📋 依赖要求

- VS Code 1.80.0+
- [SVN 命令行工具](http://subversion.apache.org/packages.html)
- SVN SCM（可选）- 如需在 VSCode 的 SCM 输入框中输入提交信息，请安装 [SVN SCM v2.18.1+](https://marketplace.visualstudio.com/items?itemName=littleCareless.svn-scm-ai)
  - 从 [发布页面](https://marketplace.visualstudio.com/items?itemName=littleCareless.svn-scm-ai) 下载最新版本的 SVN SCM 扩展
- Git SCM（可选）- 如需在 VSCode 的 SCM 输入框中输入提交信息，请安装 [Git SCM](https://marketplace.visualstudio.com/items?itemName=vscode.git)
- 有效的 AI 服务配置（OpenAI API Key 或 Ollama 服务）

## 💡 常见问题

- 确保 SVN 命令行工具已正确安装并可访问
- 确保 SVN SCM 扩展已正确安装并启用
- 配置正确的 AI 服务参数
- 确保网络能够访问所选的 AI 服务

## 🛠️ 开发指南

您可以使用 Github Codespaces 进行在线开发：

[![github-codespace][github-codespace-shield]][github-codespace-link]

或者，您也可以克隆仓库并运行以下命令进行本地开发：

```bash
$ git clone https://github.com/littleCareless/dish-ai-commit
$ cd dish-ai-commit
$ npm install
```

在 VSCode 中打开项目文件夹。按 F5 运行项目，将弹出一个新的 Extension Development Host 窗口并启动扩展。

## 🤝 贡献指南

我们欢迎各种形式的贡献，包括但不限于：

- 提交 [Issues][github-issues-link] 报告 Bug
- 提出新功能建议
- 提交 Pull Request 改进代码
- 完善文档

提交 PR 前请确保：

1. 代码已通过测试

2. 更新相关文档

3. 遵循项目代码规范

[![][pr-welcome-shield]][pr-welcome-link]

### 💗 感谢我们的贡献者

[![][github-contrib-shield]][github-contrib-link]

## 🙏 致谢

本项目受到以下优秀开源项目的启发并参考了它们：

- [svn-scm](https://github.com/JohnstonCode/svn-scm) - 适用于 VSCode 的 SVN 源代码管理
- [vscode](https://github.com/microsoft/vscode) - Visual Studio Code 编辑器
- [vscode-gitlens](https://github.com/gitkraken/vscode-gitlens) - 增强版 VSCode Git 工具
- [ai-commit](https://github.com/Sitoi/ai-commit) - AI 辅助 Git 提交信息生成
- [vscode-copilot-chat](https://github.com/microsoft/vscode-copilot-chat) - 由 Copilot 驱动的 AI 聊天功能

## 📄 许可证

本项目采用 [MIT](./LICENSE) 许可证。

<!-- LINK GROUP -->

[github-codespace-link]: https://codespaces.new/littleCareless/dish-ai-commit
[github-codespace-shield]: https://github.com/littleCareless/dish-ai-commit/blob/main/images/codespaces.png?raw=true
[github-contributors-link]: https://github.com/littleCareless/dish-ai-commit/graphs/contributors
[github-contributors-shield]: https://img.shields.io/github/contributors/littleCareless/dish-ai-commit?color=c4f042&labelColor=black&style=flat-square
[github-forks-link]: https://github.com/littleCareless/dish-ai-commit/network/members
[github-forks-shield]: https://img.shields.io/github/forks/littleCareless/dish-ai-commit?color=8ae8ff&labelColor=black&style=flat-square
[github-issues-link]: https://github.com/littleCareless/dish-ai-commit/issues
[github-issues-shield]: https://img.shields.io/github/issues/littleCareless/dish-ai-commit?color=ff80eb&labelColor=black&style=flat-square
[github-license-link]: https://github.com/littleCareless/dish-ai-commit/blob/main/LICENSE
[github-license-shield]: https://img.shields.io/github/license/littleCareless/dish-ai-commit?color=white&labelColor=black&style=flat-square
[github-stars-link]: https://github.com/littleCareless/dish-ai-commit/network/stargazers
[github-stars-shield]: https://img.shields.io/github/stars/littleCareless/dish-ai-commit?color=ffcb47&labelColor=black&style=flat-square
[pr-welcome-link]: https://github.com/littleCareless/dish-ai-commit/pulls
[pr-welcome-shield]: https://img.shields.io/badge/🤯_pr_welcome-%E2%86%92-ffcb47?labelColor=black&style=for-the-badge
[github-contrib-link]: https://github.com/littleCareless/dish-ai-commit/graphs/contributors
[github-contrib-shield]: https://contrib.rocks/image?repo=littleCareless%2Fdish-ai-commit
[vscode-marketplace-link]: https://marketplace.visualstudio.com/items?itemName=littleCareless.dish-ai-commit
[vscode-marketplace-shield]: https://img.shields.io/vscode-marketplace/v/littleCareless.dish-ai-commit.svg?label=vscode%20marketplace&color=blue&labelColor=black&style=flat-square
[total-installs-link]: https://marketplace.visualstudio.com/items?itemName=littleCareless.dish-ai-commit
[total-installs-shield]: https://img.shields.io/vscode-marketplace/d/littleCareless.dish-ai-commit.svg?&color=greeen&labelColor=black&style=flat-square
[avarage-rating-link]: https://marketplace.visualstudio.com/items?itemName=littleCareless.dish-ai-commit
[avarage-rating-shield]: https://img.shields.io/vscode-marketplace/r/littleCareless.dish-ai-commit.svg?&color=green&labelColor=black&style=flat-square
