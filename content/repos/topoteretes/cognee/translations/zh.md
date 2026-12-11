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

  <p><strong>带上 LLM API 密钥，体验完整功能。</strong><br />
  没有密钥？Cognee 也能用 CPU 上的小型本地模型免费运行。</p>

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
  <img src="assets/cognee-memory-demo.gif" alt="一次 Claude Code 会话：Cognee 插件指出同事的冲突改动以及来自本体的 Queue 规则，随后由本体编辑器应用插件提议的改动" width="100%" />
</p>
</div>

**Cognee 背后的研究**

- [Graph-free Retrieval with Graph-Modified Embeddings](https://arxiv.org/abs/2610.18410), Santi et al., 2026
- [Optimizing the Interface Between Knowledge Graphs and LLMs for Complex Reasoning](https://arxiv.org/abs/2505.24478), Markovic et al., 2025

## 何时使用 Cognee

- **构建公司大脑（Company Brain）。** 将文档、对话、工单、代码和 Agent 工作汇入共享记忆。帮助你的团队和 Agent 把决策与背后的讨论和实现关联起来。[探索 Company Brain](https://www.cognee.ai/company-brain)。
- **让 Agent 跨运行拥有记忆。** 保留项目上下文、过往决策、修复方案和学到的规则。将有用的会话经验提炼为持久知识，供另一个会话检索。[连接你的 Agent](#connect-your-agent)。
- **让 Agent 扎根于你的领域。** 用自定义数据模型和本体，围绕应用所需的实体与关系组织记忆。[探索本体](https://docs.cognee.ai/guides/ontology-support)。

## 快速入门

用几行代码试用 Cognee。需要 **Python 3.10–3.14**。

### 第 1 步：安装 Cognee

使用 **pip**、**uv** 或你偏好的 Python 包管理器：

```bash
uv pip install cognee
```

### 第 2 步：添加 LLM API 密钥

在运行目录下创建 `.env` 文件并填入密钥，默认使用 OpenAI：

```bash
LLM_API_KEY="your_openai_api_key"
```

Cognee 在导入时读取 `.env`，会从工作目录或任意上级目录查找；也可以在 Shell 中直接导出 `LLM_API_KEY`。

任何提供商都可以：Anthropic、Gemini、Azure OpenAI、AWS Bedrock、Ollama、OpenRouter 以及其他 OpenAI 兼容端点。参见 [LLM 提供商](https://docs.cognee.ai/setup-configuration/llm-providers) 和完整的 [`.env.template`](https://github.com/topoteretes/cognee/blob/main/.env.template)。

### 第 3 步：运行流水线

Cognee 的 API 提供四个操作 —— `remember`、`recall`、`forget` 和 `improve`：

```python
import asyncio

import cognee


async def main():
    # Store permanently in the knowledge graph (runs add + cognify + improve)
    await cognee.remember("Cognee turns documents into AI memory.")

    # Store in session memory (fast cache, syncs to graph in background)
    await cognee.remember("User prefers detailed explanations.", session_id="chat_1")

    # Query with auto-routing (picks best search strategy automatically)
    results = await cognee.recall("What does Cognee do?")
    for result in results:
        print(result)

    # Query session memory first, fall through to graph if needed
    results = await cognee.recall("What does the user prefer?", session_id="chat_1")
    for result in results:
        print(result)

    # Delete when done
    await cognee.forget(dataset="main_dataset")


if __name__ == "__main__":
    asyncio.run(main())
```

同样的工作流也可通过 CLI 使用：

```bash
cognee-cli remember "Cognee turns documents into AI memory."
cognee-cli recall "What does Cognee do?"
cognee-cli forget --all
```

要打开本地 UI，运行 `cognee-cli -ui`。UI 启动器需要 Node.js/npm；其 MCP 服务需要 Docker。参见[本地 UI 设置](https://docs.cognee.ai/cognee-cli/overview)。

### 免费方案：无需 API 密钥运行

没有 LLM 密钥？Cognee 依然能构建和检索记忆，使用在 CPU 上运行的小模型。安装 `gliner` extra：

```bash
uv pip install "cognee[gliner]"
```

然后跳过第 2 步，直接运行第 3 步的代码。未设置 `LLM_API_KEY` 时，同样的 `remember` 与 `recall` 调用会用本地 GLiNER 模型抽取图谱、用本地嵌入模型进行嵌入，两者均在首次使用时下载。唯一可见的差别：`recall` 返回匹配的段落，而不是生成的答案。

没有密钥时你能得到：文本摄取、图谱抽取、匹配段落检索与会话存储；依赖 LLM 的改进阶段会自动跳过。需要密钥的功能：生成的答案，以及需要视觉或转录模型的媒体处理。随时添加 `LLM_API_KEY` 即可切换到完整流水线。

内置的 GLiNER 抽取器是 Cognee 小模型流水线的演示。若需要准确率更高、标签覆盖更广的生产就绪版本，请[联系我们](mailto:social@cognee.ai)。

### 探索内置演示

若要在不下载任何模型、也不设置密钥的情况下查看预构建图谱：

```bash
cognee-cli demo
```

该命令适用于基础的 `pip install cognee` 包。它会加载内置示例数据并运行关键词搜索。若要从你自己的文本构建图谱，请使用上面的快速入门。

## Cognee 的工作原理

<p align="center">
  <img src="assets/how-cognee-works.gif" alt="数据源被摄取进永久记忆，Agent 从中检索，每次会话的记忆在会话结束时被提炼回永久记忆" width="100%">
</p>

你的 Agent 把学到的东西存进 Cognee；Cognee 负责处理、提炼，并在需要时把下一步所需交还给 Agent。

1. **存储。** `remember` 接收文档、对话、代码与数据库记录，以及 Agent 在工作过程中获得的一切；带上 `session_id` 时，写入会先进入快速的会话记忆。
2. **处理。** 摄取把文本变成实体、关系和可搜索的数据块，把代码变成符号与依赖的图谱，每个数据集对应一份永久记忆。
3. **提炼。** 会话结束时，`improve` 读取其中发生的事——问题、回答与纠正——把经验写入永久记忆，于是下一次会话从上次学到的东西开始。
4. **理解。** `recall` 为问题选择检索策略，拉取相关的图谱、向量或代码上下文，并把它们或生成的答案返回给 Agent。

Claude Code 与 Codex 插件会替你跑这套循环：每一轮都进入会话记忆，经验从中提炼，并在下一次会话开始时以及命中的提示词上回灌。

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

`cognee/cognee` 镜像内置 GLiNER 运行时，因此[免费本地方案](#free-alternative-run-without-an-api-key)在 Docker 中同样可用：不设置 `LLM_API_KEY`，本地抽取与嵌入模型会在首次使用时下载。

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

关于 Cognee 检索背后的研究，参见 [Graph-free Retrieval with Graph-Modified Embeddings](https://arxiv.org/abs/2610.18410)（Santi 等人，2026）：它在离线阶段把图结构折入嵌入，使向量检索无需在查询时访问图谱即可找回经由中间实体关联的证据；以及讨论图/LLM 接口的 [Optimizing the Interface Between Knowledge Graphs and LLMs for Complex Reasoning](https://arxiv.org/abs/2505.24478)（Markovic 等人，2025）。

## 最新动态

[![Watch Demo](https://img.youtube.com/vi/8hmqS2Y5RVQ/maxresdefault.jpg)](https://www.youtube.com/watch?v=8hmqS2Y5RVQ&t=13s)

- **[v1.6.12 — 存储后端与集成可靠性](https://github.com/topoteretes/cognee/releases/tag/v1.6.12)**（2026 年 12 月 4 日）：新增 Azure Blob Storage 后端，更安全的 Postgres 图谱迁移，更可靠的 Slack 与 Asana 连接器。**破坏性变更：** 托管在对象存储上的数据库仅限 LanceDB 与服务器型数据库。
- **[v1.6.11 — 检索与连接器改进](https://github.com/topoteretes/cognee/releases/tag/v1.6.11)**（2026 年 11 月 26 日）：新增 Granola 连接器，BROAD 检索移出事件循环，本地嵌入默认使用 `pplx-embed-v1-0.6b`，更稳健的文本编码处理，流水线可跨工作进程分片。
- **[v1.6.10 — 可靠性与可观测性](https://github.com/topoteretes/cognee/releases/tag/v1.6.10)**（2026 年 11 月 18 日）：Postgres 按数据集限制连接池，可捕获带调用方元数据的嵌套 LLM 调用，更严格的数据块校验。
- **[v1.6.0 — 无密钥工作流](https://github.com/topoteretes/cognee/releases/tag/v1.6.0)**（2026 年 9 月 18 日）：使用本地模型构建和搜索文本记忆，无需云端 LLM 密钥；未配置 LLM 时依赖 LLM 的改进阶段自动跳过。

## 社区与支持

### 参与贡献
我们欢迎社区贡献！你的意见有助于让 Cognee 对所有人更好。请参阅 [`CONTRIBUTING.md`](CONTRIBUTING.md) 开始。

### 行为准则

我们致力于营造包容、尊重的社区。请阅读我们的[行为准则](https://github.com/topoteretes/cognee/blob/main/CODE_OF_CONDUCT.md)了解规范。

## 研究与引用

两篇论文介绍了 Cognee 背后的研究。第一篇把图结构折入嵌入，让普通向量检索就能找到经由中间实体关联的证据：

```bibtex
@misc{santi2026graphfreeretrieval,
      title={Graph-free Retrieval with Graph-Modified Embeddings},
      author={Federica Santi and Vasilije Markovic and Daniel Scott and Lazar Obradovic},
      year={2026},
      eprint={2610.18410},
      archivePrefix={arXiv},
      primaryClass={cs.IR},
      url={https://arxiv.org/abs/2610.18410},
}
```

第二篇讨论为 LLM 推理优化知识图谱：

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
