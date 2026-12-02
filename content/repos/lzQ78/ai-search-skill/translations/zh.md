<!-- Keep these links. Translations will automatically update with the README. -->
[中文](https://zdoc.app/zh/lzQ78/ai-search-skill) |
[Deutsch](https://zdoc.app/de/lzQ78/ai-search-skill) |
[English](https://zdoc.app/en/lzQ78/ai-search-skill) |
[Español](https://zdoc.app/es/lzQ78/ai-search-skill) |
[français](https://zdoc.app/fr/lzQ78/ai-search-skill) |
[日本語](https://zdoc.app/ja/lzQ78/ai-search-skill) |
[한국어](https://zdoc.app/ko/lzQ78/ai-search-skill) |
[Português](https://zdoc.app/pt/lzQ78/ai-search-skill) |
[Русский](https://zdoc.app/ru/lzQ78/ai-search-skill)

# AI Search Skill

AI Search Skill 是一个面向 AI Agent 的本地多搜索源编排 CLI。

它并不试图成为另一个聊天机器人问答引擎。它的职责是收集证据：通过多个搜索源检索、尽可能抓取原始网页、对 URL 去重、对来源评分、标记简单冲突，并返回结构稳定的 JSON 数据包，供 Agent 撰写有据可查的回答。

本项目自成一体。仓库根目录包含 `SKILL.md`，因此配置完成后，仓库本身就是 Skill 目录。

安装 Skill 目录与安装 Python 包是分开的。Skill 目录包含源码树，但 Python 不会自动导入 Codex Skill 目录。面向 Agent 的命令应从 Skill 根目录使用 `python aisearch.py ...` 运行；`python -m aisearch ...` 适用于已通过 `python -m pip install -e .` 安装包的环境。

## 为什么需要它

AI Agent 经常需要获取最新的外部信息，但原始网页搜索远远不够。搜索摘要可能过时、重复、受限于供应商格式，或是由模型生成的。本项目将“检索”与“综合”分离。

核心思路很简单：

1. 规划查询。
2. 通过最佳可用搜索源进行检索。
3. 尽可能抓取原始来源。
4. 根据相关性、时效性、权威性和搜索源信号对证据评分。
5. 返回 JSON，而不是自然语言长文。

最终回答仍由 Agent 负责，`aisearch` 在其下层提供证据层支持。

## 核心能力

- 支持通过 Tavily、Brave、Exa、Jina 和 Perplexity 进行多搜索源检索。
- 支持通过 Firecrawl、Jina、Tavily、Exa 以及可选的 MinerU 抓取原始网页。
- 支持事实、状态、对比、教程、探索、新闻、资源、技术、学术以及 URL 输入的查询意图识别。
- 基于配置档的搜索预算控制：`quick`、`balanced` 和 `deep`。
- URL 规范化与去重。
- 结合关键词、时效性、权威性、域名加权、搜索源信号和抓取加分的来源评分机制。
- 检测不同来源之间简单的年份不一致冲突。
- 提取 GitHub Issue/PR 讨论串引用。
- 为下游 Agent 提供稳定的 JSON 输出。

Perplexity 被视为 `ai_synthesis`。它可以提供线索，但单独使用不足以支撑高置信度结论。

## 搜索源与抓取器

| 提供商 | 搜索 | 抓取 | 说明 |
|---|---:|---:|---|
| Tavily | 支持 | 支持 | 通用网页及对时效性敏感的查询。 |
| Brave | 支持 | 不支持 | 广泛网页搜索。 |
| Exa | 支持 | 支持 | 技术、语义、学术与资源发现。 |
| Firecrawl | 不支持 | 支持 | 网页抓取兜底方案。 |
| Jina | 支持 | 支持 | 搜索需要 `JINA_API_KEY`；抓取可无密钥运行。 |
| Perplexity | 支持 | 不支持 | 仅 AI 综合；视为线索。 |
| MinerU | 不支持 | 支持 | 针对高门槛页面的可选兜底方案。 |

允许缺少部分提供商密钥。未配置凭据的提供商将被跳过，除非其支持免认证访问。

## 项目结构

```text
ai-search-skill/
├── SKILL.md                # Root skill entry for agent use
├── docs/
│   ├── ARCHITECTURE.md
│   └── INSTALL_SKILL.md
├── src/aisearch/
│   ├── cli.py              # Typer CLI entrypoint
│   ├── config.py           # Environment and provider configuration
│   ├── models.py           # Pydantic output contracts
│   ├── planner.py          # Intent detection, query expansion, budgets
│   ├── router.py           # Provider selection by intent
│   ├── orchestrator.py     # End-to-end research/search/fetch flow
│   ├── reader.py           # Page fetching and fallback order
│   ├── verifier.py         # Deduplication, confidence, conflict checks
│   ├── scoring.py          # Keyword/freshness/authority scoring
│   ├── thread_reader.py    # GitHub/thread reference extraction
│   └── providers/          # Provider adapters
├── examples/
│   └── research-output.example.json
├── tests/
└── pyproject.toml
```

模块级设计请参阅 [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md)。

## 安装

需要 Python 3.11 或更高版本。

作为 Skill 使用：

```powershell
git clone git@github.com:lzQ78/ai-search-skill.git
cd ai-search-skill
Copy-Item .env.example .env
python aisearch.py doctor
python aisearch.py research --query "latest Python release" --format json
```

用于开发和测试：

```powershell
git clone git@github.com:lzQ78/ai-search-skill.git
cd ai-search-skill
python -m pip install -e .[dev]
Copy-Item .env.example .env
```

在 macOS 或 Linux 上：

```bash
git clone git@github.com:lzQ78/ai-search-skill.git
cd ai-search-skill
cp .env.example .env
python aisearch.py doctor
```

`-e` 表示可编辑安装（editable install）。它会将本地源码树链接到 Python 环境中，使代码修改立即生效。`[dev]` 仅用于安装 `pytest` 等开发依赖。

将其用作 Agent Skill 时，请通过入口脚本从仓库根目录运行：

```bash
python aisearch.py doctor
python aisearch.py research --query "latest Python release" --format json
```

你的环境中仍需安装 `pyproject.toml` 中的 Python 依赖。

仅需填写你想使用的密钥。模板按用途对变量进行分组，所有提供商密钥均标记为可选：

```env
# Search providers
TAVILY_API_KEY=
BRAVE_API_KEY=
EXA_API_KEY=
JINA_API_KEY=
PERPLEXITY_API_KEY=

# Content fetch and extraction
FIRECRAWL_API_KEY=
MINERU_API_TOKEN=

# Optional GitHub thread enrichment
GITHUB_TOKEN=

# Runtime controls
AISEARCH_REQUEST_TIMEOUT=30
AISEARCH_FETCH_CONCURRENCY=4
AISEARCH_MAX_THREAD_FETCHES=3

# Optional outbound proxy
# Use this when the agent process needs explicit public internet access through
# a local proxy, and the proxy is not enabled globally for child processes.
# HTTP_PROXY=http://127.0.0.1:7890
# HTTPS_PROXY=http://127.0.0.1:7890
# ALL_PROXY=http://127.0.0.1:7890
NO_PROXY=127.0.0.1,localhost
```

检查本地提供商状态：

```bash
python aisearch.py doctor
```

## 作为 Skill 使用

本仓库根目录包含 `SKILL.md`。克隆仓库并安装 Python 依赖后，Agent 即可将仓库本身作为 Skill 目录使用。Agent 应在该 Skill 根目录运行命令，以便 `aisearch.py` 加载本地源码树和 `.env`。

最小可用流程：

```bash
git clone git@github.com:lzQ78/ai-search-skill.git
cd ai-search-skill
cp .env.example .env
python aisearch.py doctor
```

然后向你的 Agent Skill 系统暴露此仓库。

请安装整个仓库目录，而不仅仅是 `SKILL.md`。该 Skill 会调用本地 CLI，需要旁边的源码树和 `.env`。

有关 Cursor、Claude Code 和 Codex 的安装路径，请参阅 [docs/INSTALL_SKILL.md](docs/INSTALL_SKILL.md)。

## CLI 用法

运行完整调研：

```bash
python aisearch.py research --query "latest Python release" --format json
```

运行带显式域名加权的对比查询：

```bash
python aisearch.py research \
  --query "Bun vs Deno" \
  --intent comparison \
  --domain-boost github.com,deno.com,bun.sh \
  --format json
```

调研 GitHub Issue 并提取讨论串引用：

```bash
python aisearch.py research \
  --query "https://github.com/owner/repo/issues/123" \
  --thread-depth 1 \
  --format json
```

仅搜索，不抓取也不校验：

```bash
python aisearch.py search \
  --query "AI search agents" \
  --providers tavily,brave,exa \
  --format json
```

抓取单个 URL：

```bash
python aisearch.py fetch --url "https://example.com" --format json
```

## 调研选项

配置档控制成本与深度：

| 配置档 | 行为 |
|---|---|
| `quick` | 更少搜索源，抓取前 2 个结果。 |
| `balanced` | 默认值，最多 4 个搜索源，抓取前 5 个结果。 |
| `deep` | 使用更广泛的搜索源，抓取前 10 个结果。 |

常用选项：

| 选项 | 含义 |
|---|---|
| `--intent auto|factual|status|comparison|tutorial|exploratory|news|resource|technical|academic` | 覆盖自动意图识别。 |
| `--domain-boost github.com,docs.example.com` | 提高指定域名的权威性评分。 |
| `--thread-depth 0|1|2|3` | 跟踪讨论串引用。 |
| `--max-thread-fetches 3` | 限制讨论串抓取次数。 |
| `--content-fallback auto|off|mineru` | 控制兜底提取策略。 |

意图会影响查询扩展、搜索源路由、时效性处理和来源评分。

## 输出契约

`research` 返回具有以下顶层结构的 JSON：

```json
{
  "schema_version": "1.1",
  "query": "...",
  "profile": "balanced",
  "intent": "status",
  "plan": {},
  "confidence": "high",
  "claims": [],
  "sources": [],
  "conflicts": [],
  "thread_refs": [],
  "content_artifacts": [],
  "provider_runs": []
}
```

重要字段：

| 字段 | 含义 |
|---|---|
| `plan` | 识别到的意图、生成的查询角度、时效性与预算。 |
| `sources` | 去重后的证据候选列表。优先使用已抓取来源而非摘要片段。 |
| `claims` | 面向 Agent 的精简证据摘要，非最终正文。 |
| `conflicts` | 检测到的简单来源冲突。 |
| `thread_refs` | 在 GitHub Issue、PR 或讨论串式页面中发现的引用。在抓取前仅作线索处理。 |
| `content_artifacts` | 来自 MinerU 等兜底提取器的可追踪输出。 |
| `provider_runs` | 各提供商的运行状态、耗时和错误信息。 |

## 回答诊断信息

当 Agent 使用此 Skill 时，最终回答应以根据 `provider_runs` 生成的中文诊断信息块开头，例如：

```text
AI Search Skill 使用情况：
- 状态：已使用
- 成功搜索：tavily, exa
- 成功抓取：firecrawl, tavily
- 跳过：brave 缺少 BRAVE_API_KEY；perplexity 缺少 PERPLEXITY_API_KEY
- 报错：jina search ConnectTimeout；firecrawl fetch 403
- 未使用：mineru
```

如果没有任何提供商返回可用证据，Agent 应在回答前明确说明：

```text
AI Search Skill 使用情况：
- 状态：已使用，但未获得可用证据
- 成功搜索：无
- 成功抓取：无
- 跳过：brave 缺少 BRAVE_API_KEY
- 报错：jina search ConnectTimeout
- 未使用：无
```

这是刻意设计的机制，用于向用户透明展示缺失密钥、过期密钥、提供商故障及空搜索结果。

## 设计原则

- 证据优先：CLI 返回结构化数据，而非代写最终回答。
- 提供商故障隔离：单个提供商失败不应导致整次运行失败。
- AI 综合不等于证明：模型生成的搜索输出仅作为线索处理。
- 来源抓取至关重要：摘要片段有参考价值，但已抓取页面的权重更高。
- 契约保持稳定：新字段应尽可能以增量方式添加。
- 根目录 `SKILL.md` 是唯一的官方 Skill 入口。

## 测试

```bash
python -m pytest
```

测试套件涵盖规划器路由、提供商负载、阅读器兜底、校验逻辑、CLI 行为、评分机制及讨论串引用提取。

在线提供商测试默认不启用，仅在添加真实 API 检查时使用：

```bash
RUN_LIVE_SEARCH_TESTS=1 python -m pytest
```

PowerShell：

```powershell
$env:RUN_LIVE_SEARCH_TESTS = "1"
python -m pytest
```

## 当前限制

- 冲突检测刻意保持简单：它能捕获明显的年份不一致，但尚不支持完整的论断级矛盾检测。
- MinerU 支持为可选项，依赖有效的 `MINERU_API_TOKEN`。
- 讨论串提取优先针对 GitHub Issue/PR 引用；HN、Reddit、V2EX 及通用页面使用较轻量的 URL/引用提取。
- 输出面向 Agent 设计，默认并非人类可读报告。
