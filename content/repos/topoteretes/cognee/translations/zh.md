<div align="center">
  <a href="https://github.com/topoteretes/cognee">
    <img src="assets/cognee-logo.svg" alt="Cognee 标志" width="260">
  </a>

  <br />

  <p>Cognee —— 面向 Agent 的免费开源 AI 记忆平台</p>

  <p align="center">
  <a href="https://www.youtube.com/watch?v=8hmqS2Y5RVQ&t=13s">演示</a>
  .
  <a href="https://docs.cognee.ai/">文档</a>
  .
  <a href="https://cognee.ai">了解更多</a>
  ·
  <a href="https://discord.gg/NQPKmU5CCg">加入 Discord</a>
  ·
  <a href="https://www.reddit.com/r/AIMemory/">加入 r/AIMemory</a>
  .
  <a href="https://github.com/topoteretes/cognee-community">社区插件与附加组件</a>
  </p>


  <p>
  <a href="https://GitHub.com/topoteretes/cognee/network/"><img src="https://img.shields.io/github/forks/topoteretes/cognee.svg?style=social&amp;label=Fork&amp;maxAge=2592000" alt="GitHub Fork 数"></a>
  <a href="https://github.com/topoteretes/cognee"><img src="https://img.shields.io/github/stars/topoteretes/cognee.svg?style=social&amp;label=Star&amp;maxAge=2592000" alt="GitHub Star 数"></a>
  <a href="https://GitHub.com/topoteretes/cognee/commit/"><img src="https://badgen.net/github/commits/topoteretes/cognee" alt="GitHub 提交数"></a>
  <a href="https://github.com/topoteretes/cognee/tags/"><img src="https://badgen.net/github/tag/topoteretes/cognee" alt="GitHub 标签"></a>
  <a href="https://pepy.tech/project/cognee"><img src="https://static.pepy.tech/badge/cognee" alt="下载量"></a>
  <a href="https://github.com/topoteretes/cognee/blob/main/LICENSE"><img src="https://img.shields.io/github/license/topoteretes/cognee?colorA=00C586&amp;colorB=000000" alt="许可证"></a>
  <a href="https://github.com/topoteretes/cognee/graphs/contributors"><img src="https://img.shields.io/github/contributors/topoteretes/cognee?colorA=00C586&amp;colorB=000000" alt="贡献者"></a>
  <a href="https://github.com/sponsors/topoteretes"><img src="https://img.shields.io/badge/Sponsor-❤️-ff69b4.svg" alt="赞助"></a>
  </p>

<p>
  <a href="https://trendshift.io/repositories/13955" target="_blank" style="display:inline-block;">
    <img src="https://trendshift.io/api/badge/repositories/13955" alt="topoteretes%2Fcognee | Trendshift" width="250" height="55" />
  </a>
</p>

  <p>Cognee 是一个免费的开源 AI 记忆平台，可为 AI Agent 提供跨会话的持久化长期记忆。将文档、代码和对话转化为可自托管的知识图谱，供你的 Agent 搜索和复用。</p>

  <p><strong>本地免费运行 —— 无需 API 密钥。</strong><br />
  我们依赖使用 CPU 的免费小模型。</p>

  <p align="center">
  🌐 本 README 也提供以下语言版本：<br />
  <!-- Keep these links. Translations will automatically update with the README. -->
  <a href="https://www.readme-i18n.com/topoteretes/cognee?lang=de">Deutsch</a> |
  <a href="https://www.readme-i18n.com/topoteretes/cognee?lang=es">Español</a> |
  <a href="https://www.readme-i18n.com/topoteretes/cognee?lang=fr">Français</a> |
  <a href="https://www.readme-i18n.com/topoteretes/cognee?lang=ja">日本語</a> |
  <a href="README_ko.md">한국어</a> |
  <a href="https://www.readme-i18n.com/topoteretes/cognee?lang=pt">Português</a> |
  <a href="https://www.readme-i18n.com/topoteretes/cognee?lang=ru">Русский</a> |
  <a href="https://www.readme-i18n.com/topoteretes/cognee?lang=zh">中文</a>
  </p>

<p align="center">
  <img src="assets/cognee-demo.gif" alt="Cognee 演示" width="80%" />
</p>
</div>

📄 阅读研究论文：[Optimizing the Interface Between Knowledge Graphs and LLMs for Complex Reasoning](https://arxiv.org/abs/2505.24478) — Markovic 等人，2025

## 何时使用 Cognee

- **构建公司大脑（Company Brain）。** 将文档、对话、工单、代码和 Agent 工作汇入共享记忆。帮助你的团队和 Agent 把决策与背后的讨论和实现关联起来。[探索 Company Brain](https://www.cognee.ai/company-brain)。
- **让 Agent 跨运行拥有记忆。** 保留项目上下文、过往决策、修复方案和学到的规则。将有用的会话经验提炼为持久知识，供另一个会话检索。[连接你的 Agent](#connect-your-agent)。
- **让 Agent 扎根于你的领域。** 用自定义数据模型和本体，围绕应用所需的实体与关系组织记忆。[探索本体](https://docs.cognee.ai/guides/ontology-support)。

## 选择你的起点

| 我想… | 从这里开始 |
| --- | --- |
| 不使用 LLM 构建记忆 | [本地 Python 快速入门](#run-locally-without-an-llm) |
| 无需下载模型即可探索预构建图谱 | [内置演示](#explore-the-bundled-demo) |
| 使用本地或托管 LLM 生成答案 | [可选的 LLM 配置](#optional-configure-the-llm) |
| 为现有 Agent 赋予记忆 | [插件与 MCP](#connect-your-agent) |
| 在我的基础设施上运行 Cognee | [部署选项](#deploy-cognee) |
| 使用托管服务 | [Cognee Cloud](https://docs.cognee.ai/cognee-cloud/overview) |

## 快速入门

需要 **Python 3.10–3.14**。

**1. 安装 Cognee**，使用 **pip**、**uv** 或你偏好的 Python 包管理器。`gliner` extra 会带来在未配置 LLM 密钥时使用的本地抽取模型：

```bash
uv pip install "cognee[gliner]"
```

### 在不使用 LLM 的情况下本地运行

**2. 构建并查询记忆。** 未配置 LLM 密钥时，Cognee 使用本地 GLiNER 模型抽取图谱，并使用本地嵌入模型进行嵌入；两者均在首次使用时下载。

将以下内容保存为 `quickstart.py`，如果你喜欢老派方式就运行 `python quickstart.py`，或者直接让你的 LLM 来做：

```python
import asyncio

import cognee


async def main():
    # Extract a knowledge graph and embed the text with local models.
    await cognee.remember(
        "Marie Curie was born in Warsaw and worked at the University of Paris.",
        dataset_name="local_quickstart",
    )

    # Retrieve the matching source text; no LLM generates an answer.
    results = await cognee.recall(
        "Where was Marie Curie born?",
        datasets=["local_quickstart"],
    )
    for result in results:
        print(result)


if __name__ == "__main__":
    asyncio.run(main())
```

同样的工作流也可通过 CLI 使用：

```bash
cognee-cli remember "Marie Curie was born in Warsaw." -d local_quickstart
cognee-cli recall "Where was Marie Curie born?" -d local_quickstart
```

文本摄取、检索和会话存储无需 LLM 即可工作。依赖 LLM 的改进阶段会自动跳过。

需要视觉或转录模型的生成答案和媒体处理，需要额外的 LLM 配置。

内置的 GLiNER 抽取器是 Cognee 小模型流水线的演示。若需要准确率更高、标签覆盖更广的生产就绪版本，请[联系我们](mailto:social@cognee.ai)。

### 可选：配置 LLM

**3. 添加 LLM**，以获得生成的答案而非检索到的段落：

```python
import os

os.environ["LLM_API_KEY"] = "YOUR_OPENAI_API_KEY"
```
或者，使用我们的[模板](https://github.com/topoteretes/cognee/blob/main/.env.template)创建 `.env` 文件。

设置密钥后，Cognee 会使用 OpenAI 提供语言模型和嵌入，处理与生成答案都会发起提供商调用。其他配置请参阅[安装](https://docs.cognee.ai/getting-started/installation)、[其他提供商](https://docs.cognee.ai/setup-configuration/llm-providers)或[本地 Ollama 模型](https://docs.cognee.ai/guides/local-ollama)。



### 探索内置演示

若要在不下载抽取或嵌入模型的情况下探索预构建图谱：

```bash
cognee-cli demo
```

该命令适用于基础的 `pip install cognee` 包。它会加载内置示例数据，并在没有 API 密钥的情况下运行关键词搜索。若要从你自己的文本构建图谱，请使用上面的本地快速入门。



## Cognee 的工作原理

Cognee 从不同来源构建相互连接的记忆。文本变为实体、关系和可搜索的数据块；代码变为符号与依赖的图谱。会话提炼会把经过确认的经验整理进永久记忆。

<p align="center">
  <img src="assets/remember.svg" alt="文本、代码和会话指引沿各自的摄取路径进入持久化的 Cognee 记忆" width="100%">
</p>

在查询时，检索会选择相关的图谱、向量或代码上下文。你的应用可以检查检索到的证据，并据此回答问题或继续 Agent 任务。

<p align="center">
  <img src="assets/recall.svg" alt="Recall 为 Agent 的下一项任务检索文档事实、代码符号和学到的发布规则" width="100%">
</p>

| 操作 | 作用 | 了解更多 |
| --- | --- | --- |
| `remember` | 将内容或代码存入永久记忆；若提供会话 ID，则存入会话。 | [存储记忆](https://docs.cognee.ai/core-concepts/main-operations/remember) |
| `recall` | 使用自动路由或所选搜索策略检索上下文和答案。 | [查询记忆](https://docs.cognee.ai/core-concepts/main-operations/recall) |
| `improve` | 丰富记忆、应用反馈，并把会话知识桥接进图谱。 | [改进记忆](https://docs.cognee.ai/core-concepts/main-operations/improve) |
| `forget` | 删除特定条目或数据集。 | [删除记忆](https://docs.cognee.ai/core-concepts/main-operations/forget) |

探索[架构](https://docs.cognee.ai/core-concepts/architecture)和[会话生命周期](https://docs.cognee.ai/core-concepts/sessions-and-caching)。

## 连接你的 Agent

安装 Claude Code 插件：

```bash
claude plugin marketplace add topoteretes/cognee-integrations
claude plugin install cognee-memory@cognee
```

或者安装 Codex 插件。先启用 hooks，可通过 CLI：

```bash
codex features enable hooks
```

或在 `~/.codex/config.toml` 中：

```toml
[features]
hooks = true
```

然后添加 marketplace 和插件：

```bash
codex plugin marketplace add topoteretes/cognee-integrations --ref main
codex plugin add cognee@cognee
```

按照 [Claude Code](https://github.com/topoteretes/cognee-integrations/tree/main/integrations/claude-code) 或 [Codex](https://github.com/topoteretes/cognee-integrations/tree/main/integrations/codex) 的设置指南配置本地或远程记忆。

| 接口 | 从这里开始 |
| --- | --- |
| Claude Code 记忆插件 | [安装并配置插件](https://github.com/topoteretes/cognee-integrations/tree/main/integrations/claude-code) |
| Codex 记忆插件 | [安装并配置插件](https://github.com/topoteretes/cognee-integrations/tree/main/integrations/codex) |
| OpenClaw 记忆插件 | [安装 `@cognee/cognee-openclaw`](https://www.npmjs.com/package/@cognee/cognee-openclaw) |
| Cursor、Cline 及其他 MCP 客户端 | [Cognee MCP 指南](https://docs.cognee.ai/cognee-mcp/mcp-overview)和[服务器 README](cognee-mcp/README.md) |
| Python 应用 | [Python API 参考](https://docs.cognee.ai/python-api) |
| TypeScript 应用 | [TypeScript SDK](https://docs.cognee.ai/typescript/getting-started) |
| Rust 应用 | [Cognee-RS](https://github.com/topoteretes/cognee-rs) |
| 使用 HTTP 的应用 | [REST API 参考](https://docs.cognee.ai/api-reference/introduction) |

浏览[集成仓库](https://github.com/topoteretes/cognee-integrations)，获取 Agent 框架、插件和源连接器。每份指南都说明了其设置与记忆捕获行为。

要在 UI 中检查本地安装：

```bash
cognee-cli -ui
```

UI 启动器需要 Node.js/npm；其 MCP 服务需要 Docker。参见[本地 UI 设置](https://docs.cognee.ai/cognee-cli/overview)。

## 探索示例

- 基于文本、代码和会话经验构建一个小型 Company Brain：[examples/cookbooks/company_brain/docs_code_conversations/company_brain_demo.py](examples/cookbooks/company_brain/docs_code_conversations/company_brain_demo.py)。
- 基于你的数据库、工单导出和文档构建 Company Brain（或使用示例公司），然后在 UI 中浏览，并从 Claude Code 或 Codex 查询：[examples/cookbooks/company_brain/company_qa/](examples/cookbooks/company_brain/company_qa/)。
- 使用 COGX 交换格式从 Mem0、Letta、Zep 或 Graphiti [导入记忆](https://docs.cognee.ai/examples/migrate-memory-systems)。
- 使用[本地 Ollama 模型](https://docs.cognee.ai/guides/local-ollama)运行，包括本地嵌入模型。
- [可视化你的知识图谱](https://docs.cognee.ai/guides/graph-visualization)并检查其连接。
- 浏览可运行示例：[examples/README.md](examples/README.md)，涵盖摄取、会话、反馈和自定义流水线。
- 使用 Docker Compose 运行预构建 API：[docs/minimal-docker-compose.md](docs/minimal-docker-compose.md)，或使用[部署模板](distributed/deploy/README.md)。
- [探索社区适配器与附加组件](https://github.com/topoteretes/cognee-community)。

<a id="run-with-docker"></a>

## 部署 Cognee

若要使用预构建镜像进行本地 API 演示，请遵循[最小 Docker Compose 指南](docs/minimal-docker-compose.md)。它包含持久化卷配置，并说明了单用户演示设置。也可以直接运行镜像：

```bash
docker run --rm -it -p 8000:8000 \
  -e LLM_API_KEY="sk-..." \
  -e ENABLE_BACKEND_ACCESS_CONTROL=false \
  -v cognee_storage:/cognee-storage \
  cognee/cognee:main
```

`ENABLE_BACKEND_ACCESS_CONTROL=false` 是单用户/本地姿态——否则 API 默认采用多租户模式，每个 `/api/v1` 调用都需要已认证用户。若想保持认证开启，请设置 `DEFAULT_USER_PASSWORD` 以使默认账户可登录（参见 [compose 指南](docs/minimal-docker-compose.md)）。请注意，`--rm` 会在退出时丢弃容器本地数据；命名卷 `-v cognee_storage:/cognee-storage` 可在多次运行之间保留你的记忆。

要从源码检出运行 API、UI 和 MCP 服务器，请克隆本仓库、进入其目录、将 [`.env.template`](.env.template) 复制为 `.env`，并配置你的提供商。然后运行：

```bash
docker compose --profile ui --profile mcp up
```

默认端口为 API **8000**、UI **3000**、MCP **8001**。对于本地演示之外的部署，请使用[权限指南](https://docs.cognee.ai/setup-configuration/permissions)和[部署模板](distributed/deploy/README.md)配置认证、持久化存储和兼容后端。[Cognee Cloud](https://docs.cognee.ai/cognee-cloud/overview) 提供托管选项。

`cognee/cognee` 镜像内置 GLiNER 运行时，因此在 Docker 中无需 LLM 密钥即可进行文本摄取和检索；本地抽取与嵌入模型在首次使用时下载。当你需要生成答案时，按上述方式设置 `LLM_API_KEY`。

## 在 Postgres 上运行整个记忆层

图记忆传统上意味着运维一整套技术栈——用于关系的图数据库、用于嵌入的向量数据库、用于会话的 Redis，以及用于元数据的关系数据库——在 Agent 记住任何内容之前，全部都要部署、保障安全并付费。从 cognee 1.0 起，你可以在单个 Postgres 实例上运行整个记忆层。

> **⚠️ 警告：** 将 Postgres 用作图存储目前作为演示功能发布。生产就绪版本以授权产品形式提供。使用该演示可在一个 Postgres 服务中协同保持关系元数据、PGVector 和图状态。

<a id="benchmarks"></a>

## 基准测试与研究

[BEAM 评估](cognee/eval_framework/beam/REPORT.md)使用合成的长上下文对话和 LLM 评审器来衡量会话记忆。报告的运行使用 Cognee 的记忆组件，并采用基准特定的数据格式、提示和检索配置。

| BEAM 上下文 | 报告分数（0–1） | 范围 |
| --- | --- | --- |
| 100K tokens | **0.79** | 固定混合检索；在一个留出对话的 20 个问题上进行四轮评估。 |
| 10M tokens | **0.67** | 探索性结果；问题类型路由在同一问题集上选择并评分，取五轮平均值。 |

两种设置使用不同的对话、摄取模型和检索选择流程。在将这些分数与其他系统比较之前，请阅读[方法、模型、局限和复现说明](cognee/eval_framework/beam/REPORT.md)。该报告还记录了分布式 10M 摄取尚存的复现差距。

关于 Cognee 图/LLM 接口背后的研究，参见 [Optimizing the Interface Between Knowledge Graphs and LLMs for Complex Reasoning](https://arxiv.org/abs/2505.24478)（Markovic 等人，2025）。

## 最新动态

[![Watch Demo](https://img.youtube.com/vi/8hmqS2Y5RVQ/maxresdefault.jpg)](https://www.youtube.com/watch?v=8hmqS2Y5RVQ&t=13s)

- **[v1.6.1 — Google 同步与可视化](https://github.com/topoteretes/cognee/releases/tag/v1.6.1)**（2026 年 9 月 24 日）：SDK 内置 Google Drive 和 Gmail OAuth 连接器，`/visualize/json` 针对大型图谱分块流式传输，GLiNER 安装程序移出事件循环，并在首次使用时安装 CPU 版 torch。
- 文档 `external_metadata` 会被标记到每个数据块上，并在混合检索中呈现。**破坏性变更：** `dlt` 现在是核心依赖——如果你手动管理依赖，请确保已安装它。
- **[v1.6.0 — 无密钥工作流与流水线可靠性](https://github.com/topoteretes/cognee/releases/tag/v1.6.0)**（2026 年 9 月 18 日）：使用本地模型构建和搜索文本记忆，无需云端 LLM 密钥；未配置 LLM 时依赖 LLM 的改进阶段会跳过，流水线恢复可在崩溃后保留已完成的文档。


## 社区与支持

### 参与贡献
我们欢迎社区贡献！你的意见有助于让 Cognee 对所有人更好。请参阅 [`CONTRIBUTING.md`](CONTRIBUTING.md) 开始。

### 行为准则

我们致力于营造包容、尊重的社区。请阅读我们的[行为准则](https://github.com/topoteretes/cognee/blob/main/CODE_OF_CONDUCT.md)了解规范。

## 研究与引用

我们最近发表了一篇关于为 LLM 推理优化知识图谱的研究论文：

```bibtex
@misc{markovic2025optimizinginterfaceknowledgegraphs,
      title={Optimizing the Interface Between Knowledge Graphs and LLMs for Complex Reasoning},
      author={Vasilije Markovic and Lazar Obradovic and Laszlo Hajdu and Jovan Pavlovic},
      year={2025},
      eprint={2505.24478},
      archivePrefix={arXiv},
      primaryClass={cs.AI},
      url={https://arxiv.org/abs/2505.24478},
}
```
