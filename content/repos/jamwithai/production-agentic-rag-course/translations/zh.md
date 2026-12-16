# AI 项目之母
## 第一阶段 RAG 系统：arXiv 论文策展人

<div align="center">
  <h3>面向学习者的生产级 RAG 系统之旅</h3>
  <p>通过动手实践，从零开始构建现代 AI 系统</p>
  <p>掌握最抢手的 AI 工程技能：<strong>RAG（Retrieval-Augmented Generation，检索增强生成）</strong></p>
</div>

<p align="center">
  <img src="https://img.shields.io/badge/Python-3.12+-blue.svg" alt="Python 版本">
  <img src="https://img.shields.io/badge/FastAPI-0.115+-green.svg" alt="FastAPI">
  <img src="https://img.shields.io/badge/OpenSearch-2.19-orange.svg" alt="OpenSearch">
  <img src="https://img.shields.io/badge/Docker-Compose-blue.svg" alt="Docker">
  <img src="https://img.shields.io/badge/Status-Week%207%20Advanced%20Features-brightgreen.svg" alt="状态">
</p>

</br>

<p align="center">
  <a href="#-about-this-course">
    <img src="static/mother_of_ai_project_rag_architecture.gif" alt="RAG 架构" width="700">
  </a>
</p>

## 📖 关于本课程

这是一个**面向学习者的项目**：你将构建一套完整的研究助手系统，自动抓取学术论文、理解其内容，并使用高级 RAG 技术回答你的研究问题。

**arXiv 论文策展人**将教你使用业界最佳实践构建**生产级 RAG 系统**。不同于一上来就讲向量搜索的教程，我们遵循**专业路线**：先打好关键词搜索基础，再用向量能力增强为混合检索。

> **🎯 专业路线的差异：** 我们按成功公司的方式构建 RAG 系统——以扎实的搜索基础为底座，再用 AI 增强；而不是忽视搜索基础、AI 优先的做法。

学完本课程后，你将拥有自己的 AI 研究助手，以及为任意领域构建生产级 RAG 系统所需的扎实技术能力。

### **🎓 你将构建什么**

- **第 1 周：** 基于 Docker、FastAPI、PostgreSQL、OpenSearch 和 Airflow 的完整基础设施
- **第 2 周：** 自动从 arXiv 抓取并解析学术论文的数据流水线
- **第 3 周：** 带过滤和相关性评分的生产级 BM25 关键词搜索
- **第 4 周：** 智能分块 + 结合关键词与语义理解的混合搜索
- **第 5 周：** 集成本地 LLM、流式响应和 Gradio 界面的完整 RAG 流水线
- **第 6 周：** 基于 Langfuse 追踪和 Redis 缓存、面向性能优化的生产级监控
- **第 7 周：** **使用 LangGraph 的 Agentic RAG，以及支持移动端访问的 Telegram 机器人**

---

## 🏗️ 系统架构演进

### 第 7 周：Agentic RAG 与 Telegram 机器人集成
<div align="center">
  <img src="static/week7_telegram_and_agentic_ai.png" alt="第 7 周 Telegram 与 Agentic AI 架构" width="800">
  <p><em>完整的第 7 周架构，展示 Telegram 机器人与 Agentic RAG 系统的集成</em></p>
</div>

### LangGraph Agentic RAG 工作流
<div align="center">
  <img src="static/langgraph-mermaid.png" alt="LangGraph Agentic RAG 流程" width="800">
  <p><em>详细的 LangGraph 工作流，展示决策节点、文档评分与自适应检索</em></p>
</div>


**第 7 周代码讲解 + 博客：** [Agentic RAG with LangGraph and Telegram](https://jamwithai.substack.com/p/agentic-rag-with-langgraph-and-telegram) 

**第 7 周的关键创新：**
- **智能决策：** Agent 评估并调整检索策略
- **文档评分：** 通过语义评估自动判断相关性
- **查询改写：** 结果不足时自适应地优化查询
- **护栏：** 域外检测防止幻觉
- **移动端访问：** Telegram 机器人，可在任意设备上进行对话式 AI 交互
- **透明度：** 完整追踪推理步骤，便于调试和建立信任

---

## 🚀 快速开始

### **📋 前置条件**
- **Docker Desktop**（含 Docker Compose）  
- **Python 3.12+**
- **UV 包管理器**（[安装指南](https://docs.astral.sh/uv/getting-started/installation/)）
- **8GB+ 内存**和 **20GB+ 可用磁盘空间**

### **⚡ 开始使用**

```bash
# 1. Clone and setup
git clone <repository-url>
cd arxiv-paper-curator

# 2. Configure environment (IMPORTANT!)
cp .env.example .env
# The .env file contains all necessary configuration for OpenSearch, 
# arXiv API, and service connections. Defaults work out of the box.
# You need to add Jina embeddings free api key and langfuse keys (check the blogs)

# 3. Install dependencies
uv sync

# 4. Start all services
docker compose up --build -d

# 5. Verify everything works
curl http://localhost:8000/api/v1/health
```

### **📚 每周学习路径**

| 周 | 主题 | 博客文章 | 代码版本 |
|------|-------|-----------|--------------|
| **第 0 周** | AI 项目之母——6 个阶段 | [The Mother of AI project](https://jamwithai.substack.com/p/the-mother-of-ai-project) | - |
| **第 1 周** | 基础设施基石 | [The Infrastructure That Powers RAG Systems](https://jamwithai.substack.com/p/the-infrastructure-that-powers-rag) | [week1.0](https://github.com/jamwithai/arxiv-paper-curator/releases/tag/week1.0) |
| **第 2 周** | 数据接入流水线 | [Building Data Ingestion Pipelines for RAG](https://jamwithai.substack.com/p/bringing-your-rag-system-to-life) | [week2.0](https://github.com/jamwithai/arxiv-paper-curator/releases/tag/week2.0) |
| **第 3 周** | OpenSearch 接入与 BM25 检索 | [The Search Foundation Every RAG System Needs](https://jamwithai.substack.com/p/the-search-foundation-every-rag-system) | [week3.0](https://github.com/jamwithai/arxiv-paper-curator/releases/tag/week3.0) |
| **第 4 周** | **分块与混合搜索** | [The Chunking Strategy That Makes Hybrid Search Work](https://jamwithai.substack.com/p/chunking-strategies-and-hybrid-rag) | [week4.0](https://github.com/jamwithai/arxiv-paper-curator/releases/tag/week4.0) |
| **第 5 周** | **完整 RAG 系统** | [The Complete RAG System](https://jamwithai.substack.com/p/the-complete-rag-system) | [week5.0](https://github.com/jamwithai/arxiv-paper-curator/releases/tag/week5.0) |
| **第 6 周** | **生产级监控与缓存** | [Production-ready RAG: Monitoring & Caching](https://jamwithai.substack.com/p/production-ready-rag-monitoring-and) | [week6.0](https://github.com/jamwithai/arxiv-paper-curator/releases/tag/week6.0) |
| **第 7 周** | **Agentic RAG 与 Telegram 机器人** | [Agentic RAG with LangGraph and Telegram](https://jamwithai.substack.com/p/agentic-rag-with-langgraph-and-telegram) | [week7.0](https://github.com/jamwithai/arxiv-paper-curator/releases/tag/week7.0) |

**📥 克隆某一周的版本：**
```bash
# Clone a specific week's code
git clone --branch <WEEK_TAG> https://github.com/jamwithai/arxiv-paper-curator
cd arxiv-paper-curator
uv sync
docker compose down -v
docker compose up --build -d

# Replace <WEEK_TAG> with: week1.0, week2.0, etc.
```

### **📊 访问你的服务**

| 服务 | URL | 用途 |
|---------|-----|---------|
| **API 文档** | http://localhost:8000/docs | 交互式 API 测试 |
| **Gradio RAG 界面** | http://localhost:7861 | 易用的聊天界面 |
| **Langfuse 控制台** | http://localhost:3000 | RAG 流水线监控与追踪 |
| **Airflow 控制台** | http://localhost:8080 | 工作流管理 |
| **OpenSearch Dashboards** | http://localhost:5601 | 混合搜索引擎 UI |

#### **注意**：Airflow 用户名和密码见 airflow/simple_auth_manager_passwords.json.generated
---

## 📚 第 1 周：基础设施基石 ✅

**从这里开始！** 掌握支撑现代 RAG 系统的基础设施。

### **🎯 学习目标**
- 使用 Docker Compose 完成基础设施搭建
- 开发 FastAPI，附带自动文档和健康检查
- PostgreSQL 数据库配置与管理
- OpenSearch 混合搜索引擎搭建
- Ollama 本地 LLM 服务配置
- 服务编排与健康监控
- 配备代码质量工具的专业开发环境

### **🏗️ 架构概览**

<p align="center">
  <img src="static/week1_infra_setup.png" alt="第 1 周基础设施搭建" width="800">
</p>

**基础设施组件：**
- **FastAPI：** 支持异步的 REST 端点（端口 8000）  
- **PostgreSQL 16：** 论文元数据存储（端口 5432）
- **OpenSearch 2.19：** 带控制台的搜索引擎（端口 9200、5601）
- **Apache Airflow 3.0：** 工作流编排（端口 8080）
- **Ollama：** 本地 LLM 服务器（端口 11434）

### **📓 搭建指南**

```bash
# Launch the Week 1 notebook
uv run jupyter notebook notebooks/week1/week1_setup.ipynb
```

**完成指南：** 按照 [第 1 周 notebook](notebooks/week1/week1_setup.ipynb) 动手完成搭建和验证步骤。

### **📖 深入阅读**
**博客文章：** [The Infrastructure That Powers RAG Systems](https://jamwithai.substack.com/p/the-infrastructure-that-powers-rag)——详细讲解与生产实践见解

---

## 📚 第 2 周：数据接入流水线 ✅

**在第 1 周基础设施之上：** 学习如何自动抓取、处理和存储学术论文。

### **🎯 学习目标**
- 集成 arXiv API，含限流和重试逻辑
- 使用 Docling 解析科学 PDF
- 使用 Apache Airflow 构建自动化数据接入流水线
- 元数据提取与存储工作流
- 从 API 到数据库的完整论文处理流程

### **🏗️ 架构概览**

<p align="center">
  <img src="static/week2_data_ingestion_flow.png" alt="第 2 周数据接入架构" width="800">
</p>

**数据流水线组件：**
- **MetadataFetcher：** 🎯 协调整条流水线的主编排器
- **ArxivClient：** 带重试逻辑的限流论文抓取
- **PDFParserService：** 基于 Docling 的科学文档处理  
- **Airflow DAGs：** 自动化的每日论文接入工作流
- **PostgreSQL 存储：** 结构化的论文元数据与内容

### **📓 实现指南**

```bash
# Launch the Week 2 notebook  
uv run jupyter notebook notebooks/week2/week2_arxiv_integration.ipynb
```

**完成指南：** 按照 [第 2 周 notebook](notebooks/week2/week2_arxiv_integration.ipynb) 动手完成实现和验证步骤。

### **📖 深入阅读**
**博客文章：** [Building Data Ingestion Pipelines for RAG](https://jamwithai.substack.com/p/bringing-your-rag-system-to-life)——arXiv API 集成与 PDF 处理

---

## 📚 第 3 周：关键词搜索优先——至关重要的基石

**在第 1-2 周基础之上：** 实现专业 RAG 系统所依赖的关键词搜索基石。

### **🎯 学习目标**
- 为什么关键词搜索对 RAG 系统必不可少（基础优先的路线）
- OpenSearch 索引管理、映射与搜索优化
- BM25 算法，以及高效关键词搜索背后的数学原理
- 使用 Query DSL 构建带过滤和权重提升的复杂搜索查询
- 衡量相关性和性能的搜索分析方法
- 真实公司采用的生产级实践模式

### **🏗️ 架构概览**

<p align="center">
  <img src="static/week3_opensearch_flow.png" alt="第 3 周 OpenSearch 流程架构" width="800">
</p>

**搜索基础设施组件：**
- **OpenSearch 服务：** `src/services/opensearch/`——专业搜索服务实现
- **搜索 API：** `src/routers/search.py`——带 BM25 评分的搜索 API 端点
- **学习材料：** `notebooks/week3/`——完整的 OpenSearch 集成指南
- **质量指标：** 精确率、召回率和相关性评分

### **📓 搭建指南**

```bash
# Launch the Week 3 notebook
uv run jupyter notebook notebooks/week3/week3_opensearch.ipynb
```

**完成指南：** 按照 [第 3 周 notebook](notebooks/week3/week3_opensearch.ipynb) 动手完成 OpenSearch 搭建和 BM25 搜索实现。

### **📖 深入阅读**
**博客文章：** [The Search Foundation Every RAG System Needs](https://jamwithai.substack.com/p/the-search-foundation-every-rag-system)——使用 OpenSearch 的完整 BM25 实现

---

## 📚 第 4 周：分块与混合搜索——语义层

**在第 3 周基础之上：** 加入让搜索真正智能化的语义层。

### **🎯 学习目标**
- 基于章节的分块与智能文档切分
- 集成 Jina AI 的生产级嵌入及回退策略
- 掌握使用 RRF 融合的关键词 + 语义混合检索
- 统一 API 设计，单一端点支持多种搜索模式
- 不同搜索方案之间的性能分析与权衡

### **🏗️ 架构概览**

<p align="center">
  <img src="static/week4_hybrid_opensearch.png" alt="第 4 周混合搜索架构" width="800">
</p>

**混合搜索基础设施组件：**
- **Text Chunker：** `src/services/indexing/text_chunker.py`——带重叠策略的章节感知分块
- **嵌入服务：** `src/services/embeddings/`——集成 Jina AI 的生产级嵌入流水线
- **混合搜索 API：** `src/routers/hybrid_search.py`——支持所有模式的统一搜索 API
- **学习材料：** `notebooks/week4/`——完整的混合搜索实现指南

### **📓 搭建指南**

```bash
# Launch the Week 4 notebook
uv run jupyter notebook notebooks/week4/week4_hybrid_search.ipynb
```

**完成指南：** 按照 [第 4 周 notebook](notebooks/week4/week4_hybrid_search.ipynb) 动手完成实现和验证步骤。

### **📖 深入阅读**
**博客文章：** [The Chunking Strategy That Makes Hybrid Search Work](https://jamwithai.substack.com/p/chunking-strategies-and-hybrid-rag)——生产级分块与 RRF 融合实现

---

## 📚 第 5 周：集成 LLM 的完整 RAG 流水线

**在第 4 周混合搜索之上：** 加入把搜索变成智能对话的 LLM 层。

### **🎯 学习目标**
- 集成 Ollama 本地 LLM，实现完整的数据隐私
- 性能优化：提示词缩减 80%（速度提升 6 倍）
- 使用 Server-Sent Events 实现实时响应的流式输出
- 双 API 设计：标准端点与流式端点
- 带高级参数控制的交互式 Gradio 界面

### **🏗️ 架构概览**

<p align="center">
  <img src="static/week5_complete_rag.png" alt="第 5 周完整 RAG 系统架构" width="900">
</p>

**完整 RAG 基础设施组件：**
- **RAG 端点：** `src/routers/ask.py`——双端点（`/api/v1/ask` + `/api/v1/stream`）
- **Ollama 服务：** `src/services/ollama/`——带优化提示词的 LLM 客户端
- **系统提示词：** `src/services/ollama/prompts/rag_system.txt`——针对学术论文优化
- **Gradio 界面：** `src/gradio_app.py`——支持流式输出的交互式 Web UI
- **启动脚本：** `gradio_launcher.py`——一键启动脚本（运行于端口 7861）

### **📓 搭建指南**

```bash
# Launch the Week 5 notebook
uv run jupyter notebook notebooks/week5/week5_complete_rag_system.ipynb

# Launch Gradio interface
uv run python gradio_launcher.py
# Open http://localhost:7861
```

**完成指南：** 按照 [第 5 周 notebook](notebooks/week5/week5_complete_rag_system.ipynb) 动手完成 LLM 集成和 RAG 流水线实现。

### **📖 深入阅读**
**博客文章：** [The Complete RAG System](https://jamwithai.substack.com/p/the-complete-rag-system)——集成本地 LLM 与优化技术的完整 RAG 系统

---

## 📚 第 6 周：生产级监控与缓存

**在第 5 周完整 RAG 系统之上：** 加入可观测性、性能优化和生产级监控。

### **🎯 学习目标**
- 集成 Langfuse，实现端到端 RAG 流水线追踪
- 带智能缓存键和 TTL 管理的 Redis 缓存策略
- 性能监控：通过实时仪表盘跟踪延迟与成本
- 面向可观测性和优化的生产级实践模式
- 成本分析与 LLM 用量优化（缓存带来 150-400 倍提速）

### **🏗️ 架构概览**

<p align="center">
  <img src="static/week6_monitoring_and_caching.png" alt="第 6 周监控与缓存架构" width="900">
</p>

**生产基础设施组件：**
- **Langfuse 服务：** `src/services/langfuse/`——集成 RAG 专用指标的完整追踪
- **缓存服务：** `src/services/cache/`——带精确匹配缓存和优雅回退的 Redis 客户端
- **更新后的端点：** `src/routers/ask.py`——集成追踪和缓存中间件
- **Docker 配置：** `docker-compose.yml`——新增 Redis 服务和本地 Langfuse 实例
- **学习材料：** `notebooks/week6/`——完整的监控与缓存实现指南

### **📓 搭建指南**

```bash
# Launch the Week 6 notebook
uv run jupyter notebook notebooks/week6/week6_cache_testing.ipynb
```

**完成指南：** 按照 [第 6 周 notebook](notebooks/week6/week6_cache_testing.ipynb) 动手完成 Langfuse 追踪和 Redis 缓存实现。

### **📖 深入阅读**
**博客文章：** [Production-ready RAG: Monitoring & Caching](https://jamwithai.substack.com/p/production-ready-rag-monitoring-and)——带监控和缓存的生产级 RAG

---

## 📚 第 7 周：使用 LangGraph 与 Telegram 机器人的 Agentic RAG

**在第 6 周生产系统之上：** 加入智能推理、多步决策和 Telegram 机器人集成，实现移动优先的 AI 交互。

### **🎯 学习目标**
- 使用 LangGraph 工作流实现基于状态的 Agent 编排与决策节点
- 实现查询校验和领域边界检测的护栏
- 带语义相关性评估的文档评分
- 查询改写，实现自动查询优化和更好的检索效果
- 带多次尝试检索和智能回退的自适应检索
- 集成异步操作和错误处理的 Telegram 机器人
- 通过暴露 Agent 决策过程实现推理透明度

### **🏗️ 架构概览**

<p align="center">
  <img src="static/week7_telegram_and_agentic_ai.png" alt="第 7 周 Agentic RAG 与 Telegram 架构" width="900">
</p>

**Agentic RAG 基础设施组件：**
- **Agent 节点：** `src/services/agents/nodes/`——护栏、检索、评分、改写和生成节点
- **工作流编排：** `src/services/agents/agentic_rag.py`——LangGraph 工作流协调
- **Telegram 机器人：** `src/services/telegram/`——命令处理器和消息处理
- **Agentic 端点：** `src/routers/agentic_ask.py`——Agentic RAG API 端点
- **学习材料：** `notebooks/week7/`——第 7 周学习材料和示例

### **📓 搭建指南**

```bash
# Launch the Week 7 notebook
uv run jupyter notebook notebooks/week7/week7_agentic_rag.ipynb
```

**完成指南：** 按照 [第 7 周 notebook](notebooks/week7/week7_agentic_rag.ipynb) 动手完成 LangGraph Agentic RAG 和 Telegram 机器人实现。

### **📖 深入阅读**
**博客文章：** [Agentic RAG with LangGraph and Telegram](https://jamwithai.substack.com/p/agentic-rag-with-langgraph-and-telegram)——构建具备决策、自适应检索和移动端访问能力的智能 Agent

---

## ⚙️ 配置

**设置：**
```bash
cp .env.example .env
# Edit .env for your environment
```

**关键变量：**
- `JINA_API_KEY`——第 4 周及以后必需（带嵌入的混合搜索）
- `TELEGRAM__BOT_TOKEN`——第 7 周必需（Telegram 机器人集成）
- `LANGFUSE__PUBLIC_KEY` 与 `LANGFUSE__SECRET_KEY`——第 6 周可选（监控）

**完整配置：** 所有可用选项和详细文档见 [.env.example](.env.example)。

---

## 🔧 参考与开发指南

### **🛠️ 技术栈**

| 服务 | 用途 | 状态 |
|---------|---------|--------|
| **FastAPI** | 带自动文档的 REST API | ✅ 就绪 |
| **PostgreSQL 16** | 论文元数据与内容存储 | ✅ 就绪 |
| **OpenSearch 2.19** | 混合搜索引擎（BM25 + 向量） | ✅ 就绪 |
| **Apache Airflow 3.0** | 工作流自动化 | ✅ 就绪 |
| **Jina AI** | 嵌入生成（第 4 周） | ✅ 就绪 |
| **Ollama** | 本地 LLM 服务（第 5 周） | ✅ 就绪 |
| **Redis** | 高性能缓存（第 6 周） | ✅ 就绪 |
| **Langfuse** | RAG 流水线可观测性（第 6 周） | ✅ 就绪 |

**开发工具：** UV、Ruff、MyPy、Pytest、Docker Compose

### **🏗️ 项目结构**

```
arxiv-paper-curator/
├── src/                    # Main application code
│   ├── routers/            # API endpoints (search, ask, papers)
│   ├── services/           # Business logic (opensearch, ollama, agents, cache)
│   ├── models/             # Database models (SQLAlchemy)
│   ├── schemas/            # Pydantic validation schemas
│   └── config.py           # Environment configuration
├── notebooks/              # Weekly learning materials (week1-7)
├── airflow/                # Workflow orchestration (DAGs)
├── tests/                  # Test suite
└── compose.yml             # Docker service orchestration
```

### **📡 API 端点参考**

| 端点 | 方法 | 描述 | 周 |
|----------|--------|-------------|------|
| `/health` | GET | 服务健康检查 | 第 1 周 |
| `/api/v1/papers` | GET | 列出已存储论文 | 第 2 周 |
| `/api/v1/papers/{id}` | GET | 获取指定论文 | 第 2 周 |
| `/api/v1/search` | POST | BM25 关键词搜索 | 第 3 周 |
| `/api/v1/hybrid-search/` | POST | 混合搜索（BM25 + 向量） | **第 4 周** |

**API 文档：** 访问 http://localhost:8000/docs 使用交互式 API 探索器

### **🔧 常用命令**

#### **使用 Makefile**（推荐）
```bash
# View all available commands
make help

# Quick workflow
make start         # Start all services
make health        # Check all services health
make test          # Run tests
make stop          # Stop services
```

#### **所有可用命令**
| 命令 | 描述 |
|---------|-------------|
| `make start` | 启动所有服务 |
| `make stop` | 停止所有服务 |
| `make restart` | 重启所有服务 |
| `make status` | 显示服务状态 |
| `make logs` | 查看服务日志 |
| `make health` | 检查所有服务健康状态 |
| `make setup` | 安装 Python 依赖 |
| `make format` | 格式化代码 |
| `make lint` | Lint 与类型检查 |
| `make test` | 运行测试 |
| `make test-cov` | 运行测试并生成覆盖率 |
| `make clean` | 清理所有内容 |

#### **直接命令**（备选）
```bash
# If you prefer using commands directly
docker compose up --build -d    # Start services
docker compose ps               # Check status
docker compose logs            # View logs
uv run pytest                 # Run tests
```

### **🎓 目标读者**
| 人群 | 价值 |
|-----|-----|
| **AI/ML 工程师** | 超越教程，学习生产级 RAG 架构 |
| **软件工程师** | 以最佳实践构建端到端 AI 应用 |
| **数据科学家** | 使用现代工具实现生产级 AI 系统 |

---

## 🛠️ 故障排查

**常见问题：**
- **服务无法启动？** 等待 2-3 分钟，检查 `docker compose logs`
- **端口冲突？** 停止其他占用端口 8000、8080、5432、9200 的服务
- **内存不足？** 增大 Docker Desktop 的内存分配

**获取帮助：**
- 查看第 1 周 notebook 中详尽的故障排查章节
- 查看服务日志：`docker compose logs [service-name]`
- 完全重置：`docker compose down --volumes && docker compose up --build -d`

---

## 💰 成本结构

**本课程完全免费！** 你只需为可选服务支付极少费用：
- **本地开发：** $0（一切在本地运行）
- **可选云 API：** 外部 LLM 服务约 $2-5（如选择使用）

---

<div align="center">
  <h3>🎉 准备好开启你的 AI 工程之旅了吗？</h3>
  <p><strong>从第 1 周的搭建 notebook 开始，构建你的第一个生产级 RAG 系统！</strong></p>
  
  <p><em>献给希望掌握现代 AI 工程的学习者</em></p>
  <p><strong>由 <a href="https://www.linkedin.com/in/shirin-khosravi-jam/">Shirin Khosravi Jam</a> 与 <a href="https://www.linkedin.com/in/shantanuladhwe/">Shantanu Ladhwe</a> 用爱打造</strong></p>
</div>

---

## Star History

[![Star History Chart](https://api.star-history.com/svg?repos=jamwithai/production-agentic-rag-course&type=Date)](https://star-history.com/#jamwithai/production-agentic-rag-course&Date)

---

## 📄 License

MIT 许可证——详情见 [LICENSE](LICENSE) 文件。
