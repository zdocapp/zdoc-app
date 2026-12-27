<a id="readme-top"></a>

<!-- [![Contributors][contributors-shield]][contributors-url] -->
[![Forks][forks-shield]][forks-url]
[![Stargazers][stars-shield]][stars-url]
[![Issues][issues-shield]][issues-url]
[![MIT License][license-shield]][license-url]
<!-- [![LinkedIn][linkedin-shield]][linkedin-url] -->


<!-- PROJECT LOGO -->
<br />
<div align="center">
  <a href="https://github.com/lfnovo/open-notebook">
    <img src="docs/assets/hero.svg" alt="Logo">
  </a>

  <h3 align="center">Open Notebook</h3>

  <p align="center">
    Google Notebook LM 的开源、隐私优先替代方案！
    <br /><strong>欢迎加入我们的 <a href="https://discord.gg/37XJPXfz2w">Discord 服务器</a>获取帮助、交流工作流创意并提出功能建议！</strong>
    <br />
    <a href="https://www.open-notebook.ai"><strong>访问我们的官网 »</strong></a>
    <br />
    在 X 上关注 <a href="https://x.com/lfnovo">@lfnovo</a> 获取最新动态
    <br />
    <br />
    <a href="docs/0-START-HERE/index.md">📚 快速开始</a>
    ·
    <a href="docs/3-USER-GUIDE/index.md">📖 用户指南</a>
    ·
    <a href="docs/2-CORE-CONCEPTS/index.md">✨ 核心功能</a>
    ·
    <a href="docs/1-INSTALLATION/index.md">🚀 部署指南</a>
  </p>
</div>

<p align="center">
<a href="https://trendshift.io/repositories/14536" target="_blank"><img src="https://trendshift.io/api/badge/repositories/14536" alt="lfnovo%2Fopen-notebook | Trendshift" style="width: 250px; height: 55px;" width="250" height="55"/></a>
</p>

<div align="center">
  <!-- Keep these links. Translations come from zdoc.app, which follows the current README automatically. Arabic and Turkish are hand-maintained under docs/i18n/ only because zdoc.app does not serve them; new languages are not added by hand (#1550). -->
  <a href="docs/i18n/ar/README.md" dir="rtl">العربية</a> |
  <a href="https://zdoc.app/de/lfnovo/open-notebook">Deutsch</a> | 
  <a href="https://zdoc.app/es/lfnovo/open-notebook">Español</a> | 
  <a href="https://zdoc.app/fr/lfnovo/open-notebook">français</a> | 
  <a href="https://zdoc.app/ja/lfnovo/open-notebook">日本語</a> | 
  <a href="https://zdoc.app/ko/lfnovo/open-notebook">한국어</a> | 
  <a href="https://zdoc.app/pt/lfnovo/open-notebook">Português</a> | 
  <a href="https://zdoc.app/ru/lfnovo/open-notebook">Русский</a> | 
  <a href="docs/i18n/tr/README.md">Türkçe</a> |
  <a href="https://zdoc.app/zh/lfnovo/open-notebook">中文</a>
</div>

## 私有、多模型、100% 本地化的全功能 Notebook LM 替代方案

![新建笔记本](docs/assets/asset_list.png)

在一个由人工智能主导的世界里，独立思考 🧠 和获取新知识 💡 的能力不应只是少数人的特权，也不应受限于单一服务商。

**Open Notebook 助你实现：**
- 🔒 **掌控自有数据** - 让你的研究资料保持私密与安全
- 🤖 **自由选择 AI 模型** - 支持 20+ 提供商，包括 OpenAI、Anthropic、Google、Mistral、Ollama 以及任意 OpenAI 兼容服务端（LM Studio、vLLM）
- 📚 **整理多模态内容** - 支持 PDF、视频、音频、网页等多种资料
- 🎙️ **生成专业播客** - 强大的多主播播客生成能力
- 🔍 **智能检索** - 覆盖全部内容的全文检索与向量检索
- 💬 **上下文对话** - 基于你的研究资料展开 AI 对话
- 🌐 **多语言界面** - 支持英语、阿拉伯语、孟加拉语、加泰罗尼亚语、中文（简体与繁体）、法语、德语、希伯来语、印度尼西亚语、意大利语、日语、波斯语、波兰语、葡萄牙语、俄语、西班牙语、瑞典语和土耳其语

访问 [https://www.open-notebook.ai](https://www.open-notebook.ai) 了解更多项目详情。

---

## 🆚 Open Notebook 与 Google Notebook LM 对比

| 特性 | Open Notebook | Google Notebook LM | 优势 |
|---------|---------------|--------------------|-----------|
| **隐私与控制权** | 自托管，数据完全归你所有 | 仅限 Google 云端 | 完整的数据主权 |
| **AI 提供商选择** | 20+ 提供商，云端或本地均可（OpenAI、Anthropic、Google、Ollama、LM Studio 等） | 仅限 Google 模型 | 高度灵活且可优化成本 |
| **播客主播** | 1–4 位主播，支持自定义人设 | 仅限 2 位主播 | 极高的创作自由度 |
| **内容转换** | 支持自定义与内置转换 | 选项有限 | 无限的处理扩展能力 |
| **API 访问** | 完整 REST API | 无 API | 全面支持自动化 |
| **部署方式** | Docker、云端或本地 | 仅限 Google 托管 | 随处可部署 |
| **来源引用** | 回答明确标注所引用的资料、笔记与洞察 | 带来源的完整引用 | 保障研究严谨性 |
| **可定制性** | 开源，完全可定制 | 封闭系统 | 无限可扩展性 |
| **费用** | 仅按实际 AI 用量付费 | 免费额度 + 按月订阅 | 透明且可控 |

**为什么选择 Open Notebook？**
- 🔒 **隐私优先**：敏感研究资料始终完全私有
- 💰 **成本可控**：可选用性价比更高的 AI 提供商，或通过 Ollama 在本地运行
- 🎙️ **更出色的播客**：支持完整脚本控制与多主播配置，突破双人深度对谈的格式局限
- 🔧 **无限定制**：按需修改、扩展与集成
- 🌐 **无厂商锁定**：随时切换提供商、任意环境部署，始终拥有自己的数据

### 技术栈

[![Python][Python]][Python-url] [![Next.js][Next.js]][Next-url] [![React][React]][React-url] [![SurrealDB][SurrealDB]][SurrealDB-url] [![LangChain][LangChain]][LangChain-url]

## 🚀 快速开始

### 前置条件
- [Docker Desktop](https://www.docker.com/products/docker-desktop/)（macOS、Windows）或安装有 Compose 插件的 Docker Engine（Linux）
- AI 提供商的 API Key，或本地模型服务（如 Ollama）。这些配置直接在界面中添加，无需手动写入配置文件。

### 第 1 步：下载 docker-compose.yml
```bash
mkdir open-notebook && cd open-notebook
curl -o docker-compose.yml https://raw.githubusercontent.com/lfnovo/open-notebook/main/docker-compose.yml
```

这是本仓库官方提供的 [docker-compose.yml](docker-compose.yml)，用于启动两个服务：`surrealdb`（数据库）和 `open_notebook`（UI、API 及后台 Worker）。

### 第 2 步：设置加密密钥
在 `docker-compose.yml` 同级目录创建 `.env` 文件，并将 `OPEN_NOTEBOOK_ENCRYPTION_KEY` 设为你自行生成的长随机密钥（例如使用 `openssl rand -hex 32`；[其他方式](docs/1-INSTALLATION/docker-compose.md#step-2-set-your-encryption-key)）。官方 Compose 文件会从 `.env` 读取该变量，也可以直接编辑 `docker-compose.yml` 中的对应行。该密钥用于加密存储的 API Key，请妥善保存。如果两处均未设置，文件仅会为曾使用该占位符的旧安装回退到 `change-me-to-a-secret-string`。若已有安装实例在旧 Compose 文件中配置了自定义密钥，请先将该密钥原样复制到 `.env` 再替换文件，切勿重新生成。默认回退值是公开的，保存提供商密钥前务必替换。

> **在共享网络或服务器上运行？** 默认情况下，UI（`8502`）与 API（`5055`）会绑定到所有网络接口且无密码保护。如果其他设备可以访问当前机器，请在启动前将这两行端口映射修改为 `"127.0.0.1:8502:8502"` 和 `"127.0.0.1:5055:5055"`，或在同一 `.env` 文件中设置 `OPEN_NOTEBOOK_PASSWORD`。

### 第 3 步：启动服务
```bash
docker compose up -d
```

等待约 30 秒，然后打开：**http://localhost:8502**

### 第 4 步：连接 AI 提供商
1. 在左侧栏的 Manage 下打开 **Models**。
2. 找到你的提供商（OpenAI、Anthropic、Google 等）并点击 **Add Configuration**。
3. 输入名称与 API Key（Ollama 等本地提供商则填写 **Base URL**），然后点击 **Add Configuration**。
4. 在新建的配置上点击 **Test** 验证连接。
5. 点击 **Models**，选择 **Model Type**，勾选要添加的模型并点击 **Add**。请至少添加一个 **Language** 模型和一个 **Embedding** 模型。
6. 在 **Default Model Assignments** 下点击 **Auto-assign Defaults**（或自行选择默认模型）。

大功告成！现在可以创建笔记本、添加资料并开始对话。完整步骤请参阅：[连接提供商](docs/4-AI-PROVIDERS/index.md#connect-a-provider)。

> **需要获取 API Key？** 可前往以下平台申请：[OpenAI](https://platform.openai.com/api-keys) · [Anthropic](https://console.anthropic.com/settings/keys) · [Google](https://aistudio.google.com/app/apikey) · [Groq](https://console.groq.com/keys)
>
> Anthropic 与 Groq 不提供 Embedding 模型，请搭配支持 Embedding 的提供商使用（参见[支持矩阵](#provider-support-matrix)）。

> **想要免费本地 AI？** 请查看[本地快速开始](docs/0-START-HERE/quick-start-local.md)（Docker 运行 Ollama）。

---

### 📚 更多安装方式

- **[使用 Ollama 运行本地 AI](docs/0-START-HERE/quick-start-local.md)** - 本地运行模型，零 API 费用
- **[Docker Compose 指南](docs/1-INSTALLATION/docker-compose.md)** - 配置项、备份、升级与远程访问
- **[源码运行（开发者）](docs/1-INSTALLATION/from-source.md)** - 适用于开发与贡献代码
- **[完整安装指南](docs/1-INSTALLATION/index.md)** - 覆盖所有部署场景

---

### 📖 需要帮助？

- **🤖 AI 安装助手**：[协助安装的 CustomGPT](https://chatgpt.com/g/g-68776e2765b48191bd1bae3f30212631-open-notebook-installation-assistant)
- **🆘 故障排查**：[5 分钟快速排障指南](docs/6-TROUBLESHOOTING/quick-fixes.md)
- **💬 社区支持**：[Discord 服务器](https://discord.gg/37XJPXfz2w)
- **🐛 问题反馈**：[GitHub Issues](https://github.com/lfnovo/open-notebook/issues)

---

## Star 历史

[![Star History Chart](https://star-history.dera.page/svg?repos=lfnovo/open-notebook&type=date&legend=top-left)](https://star-history.dera.page/#lfnovo/open-notebook&type=date&legend=top-left)


## 提供商支持矩阵

依托 [Esperanto](https://github.com/lfnovo/esperanto) 库，我们开箱即用地支持以下提供商。各列表示提供商提供的模型能力，实际可用项取决于你的账户权限。

| 提供商     | LLM 支持 | Embedding 支持 | Speech-to-Text | Text-to-Speech |
|--------------|-------------|------------------|----------------|----------------|
| OpenAI       | ✅          | ✅               | ✅             | ✅             |
| Anthropic    | ✅          | ❌               | ❌             | ❌             |
| Google (GenAI) | ✅          | ✅               | ✅             | ✅             |
| Groq         | ✅          | ❌               | ✅             | ❌             |
| Mistral      | ✅          | ✅               | ✅             | ✅             |
| DeepSeek     | ✅          | ❌               | ❌             | ❌             |
| xAI          | ✅          | ❌               | ❌             | ✅             |
| OpenRouter   | ✅          | ✅               | ✅             | ✅             |
| DashScope (Qwen) | ✅          | ❌               | ❌             | ❌             |
| MiniMax      | ✅          | ❌               | ❌             | ✅             |
| Novita       | ✅          | ❌               | ❌             | ❌             |
| SiliconFlow  | ✅          | ❌               | ❌             | ❌             |
| Z.ai         | ✅          | ❌               | ❌             | ❌             |
| PayPerQ (PPQ) | ✅          | ✅               | ✅             | ✅             |
| Cohere       | ✅          | ✅               | ❌             | ❌             |
| Voyage       | ❌          | ✅               | ❌             | ❌             |
| ElevenLabs   | ❌          | ❌               | ✅             | ✅             |
| Deepgram     | ❌          | ❌               | ✅             | ✅             |
| Ollama       | ✅          | ✅               | ❌             | ❌             |
| oMLX         | ✅          | ✅               | ❌             | ❌             |
| Azure OpenAI | ✅          | ✅               | ✅             | ✅             |
| Vertex AI    | ✅          | ✅               | ❌             | ✅             |
| OpenAI Compatible* | ✅          | ✅               | ✅             | ✅             |
| Anthropic Compatible | ✅          | ❌               | ❌             | ❌             |

*支持 LM Studio 及任意 OpenAI 兼容端点。使用 [oMLX](https://omlx.ai/)（Apple Silicon）时建议优先选用原生 **oMLX** 提供商，详见 [docs/5-CONFIGURATION/omlx.md](docs/5-CONFIGURATION/omlx.md)。

## ✨ 核心特性

### 基础能力
- **🔒 隐私优先**：支持自托管，配合本地模型可确保数据完全不出本机
- **🎯 多笔记本管理**：轻松并行管理多个研究项目
- **📚 全类型内容支持**：PDF、视频、音频、网页、Office 文档等
- **🤖 多模型 AI 支持**：覆盖 OpenAI、Anthropic、Ollama、Google、LM Studio 等 20+ 提供商
- **🎙️ 专业播客生成**：支持 Episode Profiles 的高级多主播播客
- **🔍 智能搜索**：对全部内容提供全文搜索与向量搜索
- **💬 上下文感知对话**：基于个人研究资料的 AI 问答
- **📝 AI 辅助笔记**：支持自动提炼洞察或手动撰写笔记

### 进阶能力
- **⚡ 推理模型支持**：全面兼容 DeepSeek-R1、Qwen3 等思考型模型
- **🔧 内容转换**：强大且可自定义的内容摘要与洞察提取操作
- **🌐 完整 REST API**：提供全面编程接口，便于自定义集成 [![API Docs](https://img.shields.io/badge/API-Documentation-blue?style=flat-square)](http://localhost:5055/docs)
- **🔐 可选密码保护**：通过身份验证保护公网部署实例
- **📊 精细化上下文控制**：精确决定向 AI 模型共享哪些内容
- **📎 来源引用**：回答附带准确的资料来源引用


## 播客功能演示

[![收听我们的播客示例](https://img.youtube.com/vi/D-760MlGwaI/0.jpg)](https://www.youtube.com/watch?v=D-760MlGwaI)

## 📚 文档目录

### 入门指南
- **[📖 项目介绍](docs/0-START-HERE/index.md)** - 了解 Open Notebook 的核心能力
- **[⚡ 云端提供商快速开始](docs/0-START-HERE/quick-start-cloud.md)** - 5 分钟接入 OpenAI、Anthropic、Google 等模型
- **[🔧 安装指南](docs/1-INSTALLATION/index.md)** - 全面的部署与配置说明
- **[🎯 纯本地运行](docs/0-START-HERE/quick-start-local.md)** - 使用 Ollama/LM Studio 实现完全私有运行

### 用户指南
- **[📱 界面概览](docs/3-USER-GUIDE/interface-overview.md)** - 熟悉界面布局
- **[📚 笔记本、资料与笔记](docs/2-CORE-CONCEPTS/notebooks-sources-notes.md)** - 高效组织研究内容
- **[📄 添加资料](docs/3-USER-GUIDE/adding-sources.md)** - 管理各类内容来源
- **[📝 使用笔记](docs/3-USER-GUIDE/working-with-notes.md)** - 创建与整理笔记
- **[💬 高效对话](docs/3-USER-GUIDE/chat-effectively.md)** - 提升 AI 对话质量
- **[🔍 搜索](docs/3-USER-GUIDE/search.md)** - 快速定位所需信息

### 进阶主题
- **[🎙️ 播客生成](docs/2-CORE-CONCEPTS/podcasts-explained.md)** - 制作专业播客
- **[🔧 内容转换](docs/3-USER-GUIDE/transformations.md)** - 自定义内容处理流程
- **[🤖 AI 提供商](docs/4-AI-PROVIDERS/index.md)** - 连接模型提供商并设置默认模型
- **[🔌 MCP 集成](docs/5-CONFIGURATION/mcp-integration.md)** - 接入 Claude Desktop、VS Code 及其他 MCP 客户端
- **[🔧 REST API 参考](docs/7-DEVELOPMENT/api-reference.md)** - 完整 API 接口文档
- **[🔐 安全配置](docs/5-CONFIGURATION/security.md)** - 密码保护与隐私设置
- **[🚀 部署指南](docs/1-INSTALLATION/index.md)** - 覆盖各类场景的完整部署方案
- **[🧭 愿景与原则](VISION.md)** - 了解 Open Notebook 的定位与演进方向
- **[🛠️ 开发者文档](docs/7-DEVELOPMENT/index.md)** - 架构设计、开发环境、贡献流程与决策记录

<p align="right">(<a href="#readme-top">返回顶部</a>)</p>

## 🗺️ 发展方向

当前阶段我们专注于打磨所有提供商与部署方式下的核心体验（资料管理、对话、搜索、笔记、播客），在此基础上再拓展新的产品形态。更长远的探索方向（例如多用户支持、全新输出格式，以及通过 MCP 操作 Open Notebook 的 Agent）记录在 [VISION.md](VISION.md#horizon) 的 **Horizon** 章节中；这些属于长期方向，而非带明确日期的承诺。

欢迎浏览 [GitHub Discussions](https://github.com/lfnovo/open-notebook/discussions/categories/ideas) 了解功能提议与产品构想，或在 [open Issues](https://github.com/lfnovo/open-notebook/issues) 查看已知问题与已批准的开发任务。近期更新请参见 [CHANGELOG](CHANGELOG.md)。

<p align="right">(<a href="#readme-top">返回顶部</a>)</p>


## 📖 需要帮助？
- **🤖 AI 安装助手**：我们提供了[专为 Open Notebook 打造的 CustomGPT 安装助手](https://chatgpt.com/g/g-68776e2765b48191bd1bae3f30212631-open-notebook-installation-assistant)，逐步引导你完成安装！
- **初次接触 Open Notebook？** 请从[快速开始指南](docs/0-START-HERE/index.md)读起
- **安装遇到问题？** 请查阅[安装指南](docs/1-INSTALLATION/index.md)
- **想马上体验？** 试试[快速入门教程](docs/0-START-HERE/index.md)

## 🤝 社区与贡献

### 加入社区
- 💬 **[Discord 服务器](https://discord.gg/37XJPXfz2w)** - 获取帮助、分享创意并与其他用户交流
- 𝕏 **[在 X 上关注 @lfnovo](https://x.com/lfnovo)** - 获取维护者发布的项目更新与动态
- 💡 **[GitHub Discussions](https://github.com/lfnovo/open-notebook/discussions)** - 提出问题，参与讨论功能特性、产品方向、设计与架构
- 🐛 **[GitHub Issues](https://github.com/lfnovo/open-notebook/issues)** - 反馈可复现的 Bug 并查找已确认的开发任务
- ⭐ **给本仓库点个 Star** - 表达支持，帮助更多人发现 Open Notebook

### 参与贡献
欢迎任何形式的贡献！我们尤其期待以下方向的协助：
- **前端开发**：帮助完善现代化的 Next.js/React 界面
- **测试与 Bug 修复**：让 Open Notebook 更加稳健可靠
- **功能开发**：共同打造最出色的研究工具
- **文档建设**：改进指南与教程内容

**当前技术栈**：Python、FastAPI、Next.js、React、SurrealDB

请参阅[贡献指南](CONTRIBUTING.md)了解详细的参与流程，包括我们对 [AI 辅助贡献](docs/7-DEVELOPMENT/contributing.md#ai-assisted-and-agent-generated-prs)的规范。如需了解项目的边界与取舍，请阅读 [VISION.md](VISION.md)。

<p align="right">(<a href="#readme-top">返回顶部</a>)</p>


## 📄 许可证

Open Notebook 采用 MIT 许可证发布，详见 [LICENSE](LICENSE) 文件。


**社区支持**：
- 💬 [Discord 服务器](https://discord.gg/37XJPXfz2w) - 获取帮助、交流创意并结识用户
- 𝕏 [在 X 上关注 @lfnovo](https://x.com/lfnovo) - 获取维护者发布的项目更新与资讯
- 💡 [GitHub Discussions](https://github.com/lfnovo/open-notebook/discussions) - 提问并完善产品构想
- 🐛 [GitHub Issues](https://github.com/lfnovo/open-notebook/issues) - 报告可复现 Bug 并查找已批准任务
- 🌐 [官网](https://www.open-notebook.ai) - 了解更多项目信息

<p align="right">(<a href="#readme-top">返回顶部</a>)</p>


<!-- MARKDOWN LINKS & IMAGES -->
<!-- https://www.markdownguide.org/basic-syntax/#reference-style-links -->
[contributors-shield]: https://img.shields.io/github/contributors/lfnovo/open-notebook.svg?style=for-the-badge
[contributors-url]: https://github.com/lfnovo/open-notebook/graphs/contributors
[forks-shield]: https://img.shields.io/github/forks/lfnovo/open-notebook.svg?style=for-the-badge
[forks-url]: https://github.com/lfnovo/open-notebook/network/members
[stars-shield]: https://img.shields.io/github/stars/lfnovo/open-notebook.svg?style=for-the-badge
[stars-url]: https://github.com/lfnovo/open-notebook/stargazers
[issues-shield]: https://img.shields.io/github/issues/lfnovo/open-notebook.svg?style=for-the-badge
[issues-url]: https://github.com/lfnovo/open-notebook/issues
[license-shield]: https://img.shields.io/github/license/lfnovo/open-notebook.svg?style=for-the-badge
[license-url]: https://github.com/lfnovo/open-notebook/blob/main/LICENSE
[linkedin-shield]: https://img.shields.io/badge/-LinkedIn-black.svg?style=for-the-badge&logo=linkedin&colorB=555
[linkedin-url]: https://linkedin.com/in/lfnovo
[Next.js]: https://img.shields.io/badge/Next.js-000000?style=for-the-badge&logo=next.js&logoColor=white
[Next-url]: https://nextjs.org/
[React]: https://img.shields.io/badge/React-61DAFB?style=for-the-badge&logo=react&logoColor=black
[React-url]: https://reactjs.org/
[Python]: https://img.shields.io/badge/Python-3776AB?style=for-the-badge&logo=python&logoColor=white
[Python-url]: https://www.python.org/
[LangChain]: https://img.shields.io/badge/LangChain-3A3A3A?style=for-the-badge&logo=chainlink&logoColor=white
[LangChain-url]: https://www.langchain.com/
[SurrealDB]: https://img.shields.io/badge/SurrealDB-FF5E00?style=for-the-badge&logo=databricks&logoColor=white
[SurrealDB-url]: https://surrealdb.com/
