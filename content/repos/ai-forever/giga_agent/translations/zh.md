<h1 align="center">通用 AI 智能体</h1>

<picture>
  <source media="(prefers-color-scheme: light)" srcset="https://github.com/ai-forever/giga_agent/blob/v0.1/docs/images/giga-agent_light_logo.png">
  <source media="(prefers-color-scheme: dark)" srcset="https://github.com/ai-forever/giga_agent/blob/v0.1/docs/images/giga-agent_dark_logo.png">
  <img alt="Shows a black and red Giga Agent Logo in light color mode and a white and red in dark color mode" src="docs/images/giga-agent_dark_logo.png"  width="full">
</picture>

[ [Русский](https://www.zdoc.app/ru/ai-forever/giga_agent) | 
[中文](https://www.zdoc.app/zh/ai-forever/giga_agent) | 
[English](https://www.zdoc.app/en/ai-forever/giga_agent) | 
[Español](https://www.zdoc.app/es/ai-forever/giga_agent) ]

**GigaAgent 可借助 30 多个内置工具和子智能体解决各类任务。**

[![Deploy to DO](https://www.deploytodo.com/do-btn-blue.svg)](https://cloud.digitalocean.com/apps/new?repo=https://github.com/ai-forever/giga_agent/tree/main)

例如，它可以帮助你通过代码处理大型文件（包含数万行的 Excel 文件）、[制作梗图](docs/examples/memes/chat.pdf)、[撰写创业公司商业模式](docs/examples/lean_canvas/lean_canvas.pdf) 或 [搭建落地页](docs/examples/changelog_landing/changelog_landing.pdf)。
为此，GigaAgent 会使用子智能体、用于代码执行的 REPL 环境以及第三方服务。

GigaAgent 是 [GigaChain](https://github.com/ai-forever/gigachain) 项目的一部分——这是一个用于开发 LLM 应用与多智能体系统的开源工具集。

GigaAgent 支持以下能力：

- 与 [LangChain 中提供的](https://python.langchain.com/docs/integrations/chat/#all-chat-models) 各类模型协作：GigaChat、ChatGPT、Anthropic 等
- 在对话中通过类似 [Jupyter Notebook](https://jupyter.org/) 的 REPL 环境执行代码
- 通过连接器目录接入外部服务：Yandex 邮箱、日历与网盘、VK、GitHub 以及其他 MCP 服务器
- 使用工具进行数据分析、图像生成以及创建演示文稿和落地页
- 使用不同提供商生成图像：GigaChat、FusionBrain、OpenAI
- 在对话中通过交互式组件展示结果：邮件、日历、文件
- 执行定时任务并通过渠道在 Telegram 中回复
- 使用 Docker 在本地或云端运行
- 借助 RAG 运用来自你文档中的知识

## 演示

<img src="docs/images/demo.gif" width=500>

GigaAgent 的 PDF 格式使用示例：

- [VK 评论聚类分析](docs/examples/cluster_comments/clusters_ru.pdf)
- [VK 评论情感分析与主要诉求汇总](docs/examples/sentiment_analysis/sentiment_analysis.pdf)
- [基于近期已关闭 PR 自动生成更新日志网站](docs/examples/changelog_landing/changelog_landing.pdf)

子智能体运行示例及详细信息请参阅 [子智能体](SUBAGENTS.md) 章节。
可用工具说明及新工具创建流程请参阅 [GigaAgent 中的工具](TOOLS.md)

## 快速开始

1. 安装软件包：
  ```bash
   uv add giga_agent
  ```
  如需通过 Jupyter 使用本地隔离环境，请安装扩展包：
  ```bash
   pip install -U "giga-agent[jupyter]"
  ```
2. 启动开发服务器：
  ```bash
   uv run giga_agent dev
  ```
3. 在浏览器中打开：
  ```text
   http://localhost:9090
  ```

首次初始化时（数据库中尚无用户）的默认登录凭据：

- `admin@example.com`
- `giga_agent_admin`

若要获取智能体的首次回复，请打开设置并添加模型提供商连接（“连接”选项卡），然后再添加语言模型。处理文档与记忆需要配置 Embeddings，执行代码需要配置 Sandbox。分步指引：[首次对话](https://agent.giga.chat/docs/next/quickstart/first-chat)。

## 通过 Docker 运行

Standalone 镜像在端口 `9090` 上以单进程运行 UI 与 API，使用 SQLite 并将数据存储在 `/data/.giga_agent`：

```bash
docker run --rm -it \
  -p 9090:9090 \
  -v giga-agent-data:/data/.giga_agent \
  ghcr.io/ai-forever/giga_agent:latest
```

Docker Compose 会启动独立服务（nginx、PostgreSQL、Redis、Qdrant）用于自托管部署：

```bash
cp .env.example .env   # заполните минимум GIGA_AGENT_SECRET_KEY
make build
make up                # UI на http://localhost:8123
```

详情与环境变量请参阅：[通过 Docker 运行](https://agent.giga.chat/docs/next/quickstart/docker) 与 [env 参考](docs/configuration/env.md)。

## 文档

完整文档托管在独立网站 — <https://agent.giga.chat/docs/> — 提供两个版本（PyPI 稳定版包与当前 `main` 分支）及两种语言：

- [快速开始](https://agent.giga.chat/docs/next/quickstart/local) — 安装、首次对话、Docker
- [用户指南](https://agent.giga.chat/docs/next/user-guide/chat) — 对话、项目、连接器、Yandex 服务、组件、定时任务、渠道
- [功能与要求](https://agent.giga.chat/docs/next/user-guide/capabilities) — 开箱即用的功能与需要配置的项
- [开发者指南](https://agent.giga.chat/docs/next/developer/architecture) — 架构、模块、集成、GenUI
- [运维指南](https://agent.giga.chat/docs/next/operations/configuration) — 配置、隔离环境、共享服务器、故障排查

## 技术栈

### 后端

- **Python 3.11+** — 支持 async/await 的现代 Python
- **[LangGraph 1.2](https://github.com/langchain-ai/langgraph)** — LangChain 推出的 AI 智能体状态机
- **[FastAPI](https://fastapi.tiangolo.com/)** — 高性能 Web 框架
- **[SQLAlchemy 2.0](https://www.sqlalchemy.org/)** — 支持 SQLite 和 PostgreSQL 的异步 ORM
- **[Alembic](https://alembic.sqlalchemy.org/)** — 支持多作用域（multi-scope）的迁移系统
- **Redis** — 缓存与分布式锁（通过 [cashews](https://github.com/Krukov/cashews)）
- **[Qdrant](https://qdrant.tech/)** — 用于 RAG 与记忆的向量数据库
- **[E2B](https://e2b.dev/)** — 用于安全执行代码的云端沙盒
- **Docker SDK** — 管理本地沙盒容器
- **Jupyter Server** — 可选扩展 `giga-agent[jupyter]`，用于仅限管理员的 `local_jupyter` 沙盒（每个智能体单实例进程）

### 前端

- **[React 19](https://react.dev/)** — 最新版本 React
- **[TypeScript 5.8](https://www.typescriptlang.org/)** — 静态类型系统
- **[Vite 8](https://vitejs.dev/)** — 快速构建与开发服务器
- **[Tailwind CSS 4](https://tailwindcss.com/)** — 原子化优先的 CSS 框架
- **[Radix UI](https://www.radix-ui.com/)** — 无头（headless）UI 组件
- **[LangGraph SDK](https://github.com/langchain-ai/langgraph/tree/main/libs/sdk-js)** — 用于流式传输的 LangGraph 集成
- **[Framer Motion](https://www.framer.com/motion/)** — 动画库

### 基础设施

- **Docker & Docker Compose** — 容器化
- **Nginx** — 生产环境反向代理
- **PostgreSQL** — 生产数据库（双数据库：LangGraph + app）
- **SQLite** — 开发数据库

## 开发者说明

核心 CLI 命令：

- 检查迁移状态：
  ```bash
  giga_agent check
  ```
- 应用迁移：
  ```bash
  giga_agent migrate
  ```
- 生成迁移：
  ```bash
  giga_agent makemigrations
  ```
- 代理执行 Alembic 命令：
  ```bash
  giga_agent alembic --scope core upgrade head
  ```
- 导出 LangGraph 配置：
  ```bash
  giga_agent export-langgraph-json
  ```

关于模块结构、工具与扩展点，请参阅 [开发者章节](https://agent.giga.chat/docs/next/developer/architecture)。

## 更多资料

- 📖 完整文档：<https://agent.giga.chat/docs/>
- 子智能体：[SUBAGENTS.md](SUBAGENTS.md)
- 工具：[TOOLS.md](TOOLS.md)
- Env 参考：[docs/configuration/env.md](docs/configuration/env.md)
- 本地运行可观测性：[docs/configuration/observability-local.md](docs/configuration/observability-local.md)

## 参与贡献

欢迎提交 PR 和 Issue。对于较大改动，建议先在 Issue 中提交提案，说明预期效果与验证计划。

## 许可证

本项目基于 MIT 许可证开源，详情请参阅 [LICENSE](LICENSE) 文件。
