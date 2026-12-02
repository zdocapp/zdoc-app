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
  <a href="https://github.com/breakingcircuits1337/BCs-Book_NG">
    <img src="docs/assets/hero.svg" alt="Logo">
  </a>

  <h3 align="center">BCs BookNG</h3>

  <p align="center">
    注重隐私的 AI 研究助手 — 由 Luis Novo 的 <a href="https://github.com/lfnovo/open-notebook">Open Notebook</a> 派生而来。
    <br /><strong>欢迎加入我们的 <a href="https://discord.gg/37XJPXfz2w">Discord 服务器</a>获取帮助、分享工作流思路并提出功能建议！</strong>
    <br />
    <a href="https://www.open-notebook.ai"><strong>上游项目官网 »</strong></a>
    <br />
    <br />
    <a href="docs/0-START-HERE/index.md">📚 快速开始</a>
    ·
    <a href="docs/3-USER-GUIDE/index.md">📖 用户指南</a>
    ·
    <a href="docs/2-CORE-CONCEPTS/index.md">✨ 核心特性</a>
    ·
    <a href="docs/1-INSTALLATION/index.md">🚀 部署指南</a>
  </p>
</div>

<p align="center">
<a href="https://trendshift.io/repositories/14536" target="_blank"><img src="https://trendshift.io/api/badge/repositories/14536" alt="lfnovo%2Fopen-notebook | Trendshift" style="width: 250px; height: 55px;" width="250" height="55"/></a>
</p>

<div align="center">
  <!-- Keep these links. Translations will automatically update with the README. -->
  <a href="https://zdoc.app/de/breakingcircuits1337/BCs-Book_NG">Deutsch</a> | 
  <a href="https://zdoc.app/es/breakingcircuits1337/BCs-Book_NG">Español</a> | 
  <a href="https://zdoc.app/fr/breakingcircuits1337/BCs-Book_NG">français</a> | 
  <a href="https://zdoc.app/ja/breakingcircuits1337/BCs-Book_NG">日本語</a> | 
  <a href="https://zdoc.app/ko/breakingcircuits1337/BCs-Book_NG">한국어</a> | 
  <a href="https://zdoc.app/pt/breakingcircuits1337/BCs-Book_NG">Português</a> | 
  <a href="https://zdoc.app/ru/breakingcircuits1337/BCs-Book_NG">Русский</a> | 
  <a href="https://zdoc.app/zh/breakingcircuits1337/BCs-Book_NG">中文</a>
</div>

## BCs BookNG — 隐私优先、多模型、100% 本地化的全功能 Notebook LM 替代方案

![新建笔记本](docs/assets/asset_list.png)

在人工智能主导的世界里，思考 🧠 与获取新知识 💡 的能力不应只是少数人的特权，也不应受限于单一服务商。

**BCs BookNG 赋能您：**
- 🔒 **掌控您的数据** - 让您的研究资料保持私密与安全
- 🤖 **自由选择 AI 模型** - 支持 OpenAI、Anthropic、Ollama、LM Studio 等 16+ 模型提供商
- 📚 **整理多模态内容** - 支持 PDF、视频、音频、网页等多种格式
- 🎙️ **生成专业播客** - 支持多发言人的高阶播客生成
- 🎵 **生成 AI 音乐** - 集成 Suno 与 Udio，支持基于风格的智能路由
- 🎬 **生成 AI 视频** - 集成 RunwayML 与 Pika，支持图生视频
- 🎞️ **创作音视频融合媒体** - 并行生成音乐与视频，并通过 ffmpeg 自动合成
- 🔍 **智能检索** - 对所有内容进行全文检索与向量检索
- 💬 **基于上下文对话** - 依托您的研究资料进行 AI 对话
- 💻 **代码片段笔记** - 使用 Monaco 编辑器保存并语法高亮 20+ 种编程语言的代码
- 🌐 **多语言界面** - 支持英语、葡萄牙语、中文（简体与繁体）和日语
- 🎨 **主题自定义** - 深色、浅色或跟随系统主题，内置 6 种强调色预设并跨会话持久化
- 🖥️ **桌面应用** - 可从任意 Chromium 浏览器安装为 PWA，或使用一键式 Linux 桌面启动器

访问 [https://www.open-notebook.ai](https://www.open-notebook.ai) 了解更多项目详情

---

## 🆚 BCs BookNG 对比 Google Notebook LM

| 功能 | BCs BookNG | Google Notebook LM | 优势 |
|---------|------------|--------------------|-----------|
| **隐私与控制权** | 自托管，数据归您所有 | 仅限 Google 云端 | 完全的数据主权 |
| **AI 提供商选择** | 16+ 提供商（OpenAI、Anthropic、Ollama、LM Studio 等） | 仅限 Google 模型 | 灵活性与成本优化 |
| **播客发言人** | 1-4 位发言人，支持自定义人设 | 仅限 2 位发言人 | 极致的灵活性 |
| **内容转换** | 自定义与内置转换 | 选项有限 | 无限的内容处理能力 |
| **音乐生成** | Suno + Udio，按风格智能路由 | 无 | 独特的创意能力 |
| **视频生成** | RunwayML + Pika，支持图生视频 | 无 | 独特的创意能力 |
| **融合媒体** | 音乐 + 视频并行生成，ffmpeg 合成 | 无 | 端到端媒体制作 |
| **API 访问** | 完整 REST API | 无 API | 完全自动化 |
| **部署方式** | Docker、云端或本地 | 仅限 Google 托管 | 随处可部署 |
| **引用溯源** | 基础引用（持续改进中） | 完整的来源引用 | 研究严谨性 |
| **可定制性** | 开源，完全可定制 | 封闭系统 | 无限扩展性 |
| **成本** | 仅按实际 AI 用量付费 | 免费额度 + 按月订阅 | 透明可控 |

**为什么选择 BCs BookNG？**
- 🔒 **隐私优先**：您的敏感研究资料完全保持私密
- 💰 **成本可控**：可选择更经济的 AI 提供商，或使用 Ollama 本地运行
- 🎙️ **更出色的播客**：相比受限的 2 人深度对话格式，提供完整脚本控制与多发言人灵活性
- 🔧 **无限定制**：按需修改、扩展和集成
- 🌐 **无供应商锁定**：随时切换提供商、随处部署，数据始终掌握在自己手中

### 技术栈

[![Python][Python]][Python-url] [![Next.js][Next.js]][Next-url] [![React][React]][React-url] [![SurrealDB][SurrealDB]][SurrealDB-url] [![LangChain][LangChain]][LangChain-url]

## 🚀 快速开始

选择您的安装方式：

### 🐳 **Docker（推荐）**

**适合大多数用户** - 使用 Docker Compose 快速搭建：

→ **[Docker Compose 安装指南](docs/1-INSTALLATION/docker-compose.md)**
- 多容器部署（推荐）
- 配置耗时 5-10 分钟
- 需要安装 Docker Desktop

**快速起步：**
- 获取 API 密钥（OpenAI、Anthropic、Google 等）或配置 Ollama
- 创建 `docker-compose.yml`（指南中附有示例）
- 运行：`docker compose up -d`
- 访问：http://localhost:8502

---

### 💻 **从源码运行（开发者）**

**适合开发与贡献者：**

→ **[源码安装指南](docs/1-INSTALLATION/from-source.md)**
- 克隆并在本地运行
- 配置耗时 10-15 分钟
- 环境要求：Python 3.11+、Node.js 18+、Docker、uv

**快速起步：**

```bash
git clone https://github.com/breakingcircuits1337/BCs-Book_NG.git
uv sync
make start-all
```

访问：http://localhost:3000 （开发模式）或 http://localhost:8502 （生产模式）

---

### 🐧 **原生 / 无 Docker（Linux 与 Mac）**

**无需 Docker** — 在 Python 虚拟环境中以原生进程方式运行 SurrealDB、API 与前端：

**一次性初始化：**
```bash
git clone https://github.com/breakingcircuits1337/BCs-Book_NG.git
cd BCs-Book_NG
bash scripts/setup-native.sh   # installs uv, SurrealDB binary, Python venv, Node deps
# then add at least one AI provider key to .env
```

**启动：**
```bash
bash scripts/launch-native.sh   # starts all services + opens app in browser
# or: make start-native
```

**添加桌面图标**（GNOME / KDE / XFCE）：
```bash
bash scripts/install-desktop.sh --mode=native
```
之后应用会出现在应用启动器中，点击即可自动启动全部服务。所有数据存储在 `data/` 目录中，重启后依然保留。

**停止：**
```bash
bash scripts/launch-native.sh --stop   # or: make stop-native
```

---

### 📖 需要帮助？

- **🤖 AI 安装助手**：[协助您安装的 CustomGPT](https://chatgpt.com/g/g-68776e2765b48191bd1bae3f30212631-open-notebook-installation-assistant)
- **🆘 故障排查**：[5 分钟快速排错指南](docs/6-TROUBLESHOOTING/quick-fixes.md)
- **💬 社区支持**：[Discord 服务器](https://discord.gg/37XJPXfz2w)
- **🐛 问题反馈**：[GitHub Issues](https://github.com/breakingcircuits1337/BCs-Book_NG/issues)

---

## Star 趋势

[![Star History Chart](https://api.star-history.com/svg?repos=breakingcircuits1337/BCs-Book_NG&type=date&legend=top-left)](https://www.star-history.com/#breakingcircuits1337/BCs-Book_NG&type=date&legend=top-left)


## 媒体生成提供商矩阵

BCs BookNG 通过四家专业提供商新增了原生音乐与视频生成能力：

| 提供商 | 类型 | 智能路由适用场景 | 所需配置 |
|----------|------|-----------------|---------|
| **Suno** | 音乐 | 人声、带歌词歌曲、流行、摇滚、嘻哈 | `SUNO_API_KEY` |
| **Udio** | 音乐 | 器乐、氛围音乐、电影配乐、古典、爵士 | `UDIO_API_KEY` |
| **RunwayML** | 视频 | 电影质感、照片级写实、自然风光、产品展示 | `RUNWAY_API_KEY` |
| **Pika** | 视频 | 动画、卡通、风格化、抽象、动漫 | `PIKA_API_KEY` |

> **融合模式**会并行生成音乐与视频，并使用 ffmpeg 将其合成为一体。四家提供商均支持可选的风格提示和时长参数。您可以按需配置任意子集的密钥——智能路由仅使用已配置的提供商并支持自动回退。

---

## LLM / Embedding 提供商支持矩阵

得益于 [Esperanto](https://github.com/lfnovo/esperanto) 库，我们开箱即支持以下提供商！

| 提供商 | LLM 支持 | Embedding 支持 | 语音转文字 | 文字转语音 |
|--------------|-------------|------------------|----------------|----------------|
| OpenAI       | ✅          | ✅               | ✅             | ✅             |
| Anthropic    | ✅          | ❌               | ❌             | ❌             |
| Groq         | ✅          | ❌               | ✅             | ❌             |
| Google (GenAI) | ✅        | ✅               | ❌             | ✅             |
| Vertex AI    | ✅          | ✅               | ❌             | ✅             |
| Ollama       | ✅          | ✅               | ❌             | ❌             |
| Perplexity   | ✅          | ❌               | ❌             | ❌             |
| ElevenLabs   | ❌          | ❌               | ✅             | ✅             |
| Azure OpenAI | ✅          | ✅               | ❌             | ❌             |
| Mistral      | ✅          | ✅               | ❌             | ❌             |
| DeepSeek     | ✅          | ❌               | ❌             | ❌             |
| Voyage       | ❌          | ✅               | ❌             | ❌             |
| xAI          | ✅          | ❌               | ❌             | ❌             |
| OpenRouter   | ✅          | ❌               | ❌             | ❌             |
| OpenAI 兼容接口* | ✅      | ❌               | ❌             | ❌             |

*支持 LM Studio 及任何兼容 OpenAI 的接口端点

## ✨ 核心功能

### 基础能力
- **🔒 隐私优先**：数据始终由您掌控——不依赖云端服务
- **🎯 多笔记本管理**：无缝管理多个研究项目
- **📚 通用内容支持**：PDF、视频、音频、网页、Office 文档等
- **🤖 多模型 AI 支持**：涵盖 OpenAI、Anthropic、Ollama、Google、LM Studio 等 16+ 提供商
- **🎙️ 专业播客生成**：支持剧集人设的高阶多发言人播客
- **🔍 智能搜索**：对所有内容进行全文检索与向量检索
- **💬 上下文感知对话**：基于您的研究资料展开 AI 对话
- **📝 AI 辅助笔记**：生成洞察、手动编写笔记，或通过 Monaco 编辑器保存带语法高亮的代码片段
- **🗨️ 单源对话**：直接针对单个来源文档对话——无需加载整个笔记本上下文，即可围绕单个 PDF、网页或文件提问

### 进阶特性
- **⚡ 推理模型支持**：全面支持 DeepSeek-R1、Qwen3 等思考型模型
- **🔧 内容转换**：强大的可定制动作，用于摘要生成与洞察提取
- **🌐 完整 REST API**：提供完整的编程接口以便自定义集成 [![API Docs](https://img.shields.io/badge/API-Documentation-blue?style=flat-square)](http://localhost:5055/docs)
- **🔐 可选密码保护**：通过身份验证保障公开部署的安全性
- **📊 精细化上下文控制**：精确选择要共享给 AI 模型的内容
- **📎 引用溯源**：获取带有规范来源引用的回答
- **🎨 主题与强调色自定义**：可在设置页选择深色/浅色/系统模式及 6 种强调色预设；设置会持久化保存并即时生效，无需刷新页面
- **🖥️ 桌面应用支持**：支持通过任意 Chromium 浏览器安装为 PWA，或使用 Linux 原生 `.desktop` 启动器——在无边框应用窗口中打开，关闭时保留全部数据

### 媒体生成（BCs BookNG 专属）
- **🎵 AI 音乐生成**：通过 Suno 或 Udio 根据文本提示词生成音乐。风格感知智能路由会自动挑选最佳提供商（人声/歌曲选 Suno，器乐/氛围/电影配乐选 Udio），支持可选风格提示与时长。
- **🎬 AI 视频生成**：通过 RunwayML 或 Pika 根据文本提示词或输入图片生成视频，两家均支持图生视频。按风格智能路由（电影级/写实风格选 RunwayML，动画/风格化选 Pika）。
- **🎞️ 音乐 + 视频融合**：一次提交两项提示词——音乐与视频并行生成，随后由 ffmpeg 自动合成为单个文件。
- **📋 实时任务看板**：通过彩色状态徽章（排队中/运行中/已完成/失败）、内嵌音视频播放、下载按钮和一键删除实时追踪所有生成任务。存在活跃任务时每 5 秒自动轮询刷新。
- **🔌 提供商状态指示**：直接在媒体页面直观查看哪些提供商已完成配置（绿点）或缺少 API 密钥（灰点）。
- **⚙️ 异步任务队列**：所有生成任务均通过 fire-and-forget 任务队列在后台运行——提供商处理期间界面绝不卡顿。


## 播客功能

[![查看我们的播客示例](https://img.youtube.com/vi/D-760MlGwaI/0.jpg)](https://www.youtube.com/watch?v=D-760MlGwaI)

## 📚 文档

### 快速入门
- **[📖 简介](docs/0-START-HERE/index.md)** - 了解 Open Notebook 提供的功能
- **[⚡ 快速开始](docs/0-START-HERE/quick-start.md)** - 5 分钟完成启动与运行
- **[🔧 安装指南](docs/1-INSTALLATION/index.md)** - 全面的配置说明
- **[🎯 您的第一个笔记本](docs/0-START-HERE/first-notebook.md)** - 手把手教程

### 用户指南
- **[📱 界面概览](docs/3-USER-GUIDE/interface-overview.md)** - 了解页面布局
- **[📚 笔记本](docs/3-USER-GUIDE/notebooks.md)** - 组织您的研究资料
- **[📄 来源](docs/3-USER-GUIDE/sources.md)** - 管理各类内容来源
- **[📝 笔记](docs/3-USER-GUIDE/notes.md)** - 创建与管理笔记
- **[💬 对话](docs/3-USER-GUIDE/chat.md)** - AI 对话交流
- **[🔍 搜索](docs/3-USER-GUIDE/search.md)** - 查找信息

### 进阶主题
- **[🎙️ 播客生成](docs/2-CORE-CONCEPTS/podcasts.md)** - 制作专业播客
- **[🔧 内容转换](docs/2-CORE-CONCEPTS/transformations.md)** - 自定义内容处理流程
- **[🤖 AI 模型](docs/4-AI-PROVIDERS/index.md)** - AI 模型配置指南
- **[🔌 MCP 集成](docs/5-CONFIGURATION/mcp-integration.md)** - 连接 Claude Desktop、VS Code 及其他 MCP 客户端
- **[🔧 REST API 参考](docs/7-DEVELOPMENT/api-reference.md)** - 完整 API 文档
- **[🔐 安全](docs/5-CONFIGURATION/security.md)** - 密码保护与隐私设置
- **[🚀 部署](docs/1-INSTALLATION/index.md)** - 适用各类场景的完整部署指南

<p align="right">(<a href="#readme-top">返回顶部</a>)</p>

## 🗺️ 路线图

### 即将推出
- **前端实时更新**：实时 UI 刷新，带来更流畅的使用体验
- **异步处理**：通过异步内容处理提升界面响应速度
- **跨笔记本来源**：在不同项目间复用研究资料
- **书签集成**：连接您常用的书签应用

### 近期已完成 ✅
- **代码片段笔记**：直接将代码保存为一种笔记类型——支持 20+ 种语言，使用 Monaco 编辑器（VS Code 同款内核）编辑，笔记列表支持语法高亮与等宽字体预览
- **AI 媒体生成** *（BCs BookNG 专属）*：完整的音乐、视频及融合生成管线——Suno/Udio 负责音乐，RunwayML/Pika 负责视频，按风格关键词智能路由，ffmpeg 并行合成，带内嵌播放与自动轮询的实时任务看板
- **主题自定义**：内置强调色选择器（6 种预设：Blue、Purple、Green、Rose、Orange、Teal）与深色/浅色/系统切换，持久化至 localStorage，页面加载无闪烁
- **桌面应用 / PWA**：可从任意 Chromium 浏览器安装为渐进式 Web 应用；通过 `scripts/install-desktop.sh` 一键生成 Linux `.desktop` 启动器
- **原生（无 Docker）安装**：完全摆脱 Docker 的安装路径——`setup-native.sh` 将所有依赖安装至隔离的 Python venv，`launch-native.sh` 统一管理四大服务并支持优雅关闭
- **Next.js 前端**：基于 React 的现代化前端，性能全面提升
- **完整 REST API**：对全部功能提供完整的编程接口访问
- **多模型支持**：支持 OpenAI、Anthropic、Ollama、LM Studio 等 16+ AI 提供商
- **高阶播客生成器**：支持剧集人设的专业多发言人播客
- **内容转换**：强大的可定制内容处理动作
- **增强型引用**：优化的排版布局与更精细的来源引用控制
- **多会话聊天**：在笔记本内管理多个独立对话

查看 [开放 Issue](https://github.com/breakingcircuits1337/BCs-Book_NG/issues) 获取完整的拟议功能与已知问题列表。

<p align="right">(<a href="#readme-top">返回顶部</a>)</p>


## 📖 需要帮助？
- **🤖 AI 安装助手**：我们打造了一个 [用于协助安装 Open Notebook 的 CustomGPT](https://chatgpt.com/g/g-68776e2765b48191bd1bae3f30212631-open-notebook-installation-assistant)，它将一步步引导您完成安装！
- **刚接触 Open Notebook？** 请从 [快速入门指南](docs/0-START-HERE/index.md) 开始
- **需要安装帮助？** 请查阅 [安装指南](docs/1-INSTALLATION/index.md)
- **想立刻上手体验？** 请尝试 [快速开始教程](docs/0-START-HERE/quick-start.md)

## 🤝 社区与贡献

### 加入社区
- 💬 **[Discord 服务器](https://discord.gg/37XJPXfz2w)** - 获取帮助、分享想法并与其他用户交流
- 🐛 **[GitHub Issues](https://github.com/breakingcircuits1337/BCs-Book_NG/issues)** - 提交 Bug 反馈与功能建议
- ⭐ **为本仓库点亮 Star** - 表达您的支持，让更多人发现 BCs BookNG

### 参与贡献
欢迎您的贡献！我们尤其欢迎在以下方面的协助：
- **前端开发**：帮助完善现代化的 Next.js/React 用户界面
- **测试与缺陷修复**：让 Open Notebook 更加稳定可靠
- **功能开发**：共同打造最出色的研究工具
- **文档完善**：改进指南与教程内容

**当前技术栈**：Python、FastAPI、Next.js、React、SurrealDB
**未来规划**：实时更新、增强型异步处理

请参阅 [贡献指南](CONTRIBUTING.md) 获取详细入门信息。

<p align="right">(<a href="#readme-top">返回顶部</a>)</p>


## 📄 许可证

BCs BookNG 采用 MIT 许可证。详情请参阅 [LICENSE](LICENSE) 文件。

BCs BookNG 是由 Luis Novo 创建的 [Open Notebook](https://github.com/lfnovo/open-notebook) 的派生项目，基于 MIT 许可证使用。原始版权声明已按要求保留在 LICENSE 文件中。


**社区支持**：
- 💬 [Discord 服务器](https://discord.gg/37XJPXfz2w) - 获取帮助、分享创意并与用户交流
- 🐛 [GitHub Issues](https://github.com/breakingcircuits1337/BCs-Book_NG/issues) - 报告错误与请求新功能
- 🌐 [官网](https://www.open-notebook.ai) - 进一步了解上游项目

<p align="right">(<a href="#readme-top">返回顶部</a>)</p>


<!-- MARKDOWN LINKS & IMAGES -->
<!-- https://www.markdownguide.org/basic-syntax/#reference-style-links -->
[contributors-shield]: https://img.shields.io/github/contributors/breakingcircuits1337/BCs-Book_NG.svg?style=for-the-badge
[contributors-url]: https://github.com/breakingcircuits1337/BCs-Book_NG/graphs/contributors
[forks-shield]: https://img.shields.io/github/forks/breakingcircuits1337/BCs-Book_NG.svg?style=for-the-badge
[forks-url]: https://github.com/breakingcircuits1337/BCs-Book_NG/network/members
[stars-shield]: https://img.shields.io/github/stars/breakingcircuits1337/BCs-Book_NG.svg?style=for-the-badge
[stars-url]: https://github.com/breakingcircuits1337/BCs-Book_NG/stargazers
[issues-shield]: https://img.shields.io/github/issues/breakingcircuits1337/BCs-Book_NG.svg?style=for-the-badge
[issues-url]: https://github.com/breakingcircuits1337/BCs-Book_NG/issues
[license-shield]: https://img.shields.io/github/license/breakingcircuits1337/BCs-Book_NG.svg?style=for-the-badge
[license-url]: https://github.com/breakingcircuits1337/BCs-Book_NG/blob/master/LICENSE
[linkedin-shield]: https://img.shields.io/badge/-LinkedIn-black.svg?style=for-the-badge&logo=linkedin&colorB=555
[linkedin-url]: https://linkedin.com/in/lfnovo
[product-screenshot]: images/screenshot.png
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
