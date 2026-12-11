<p align="center">
<img width="2428" alt="cocoindex code" src="https://github.com/user-attachments/assets/d05961b4-0b7b-42ea-834a-59c3c01717ca" />
</p>


<h1 align="center">基于 AST 的语义代码搜索</h1>

![effect](https://github.com/user-attachments/assets/cb3a4cae-0e1f-49c4-890b-7bb93317ab60)


CocoIndex Code 为你的代码库提供基于 AST 的语义搜索，构建于 [CocoIndex](https://github.com/cocoindex-io/cocoindex) Rust 数据转换引擎之上。可通过 CLI 直接使用，或通过 [Skill](#skill-recommended) 或 [MCP](#mcp-server) 接入 Claude、Codex、Cursor 等编程智能体。

<div align="center">

[![Discord](https://img.shields.io/discord/1314801574169673738?logo=discord&color=5B5BD6&logoColor=white)](https://discord.com/invite/zpA9S2DR7s)
[![GitHub](https://img.shields.io/github/stars/cocoindex-io/cocoindex?color=5B5BD6)](https://github.com/cocoindex-io/cocoindex)
[![Documentation](https://img.shields.io/badge/Documentation-394e79?logo=readthedocs&logoColor=00B9FF)](https://cocoindex.io/docs/getting_started/quickstart)
[![License](https://img.shields.io/badge/license-Apache%202.0-5B5BD6?logoColor=white)](https://opensource.org/licenses/Apache-2.0)
[![cocoindex-code MCP server](https://glama.ai/mcp/servers/cocoindex-io/cocoindex-code/badge)](https://glama.ai/mcp/servers/cocoindex-io/cocoindex-code)
<!--[![PyPI - Downloads](https://img.shields.io/pypi/dm/cocoindex)](https://pypistats.org/packages/cocoindex) -->
[![PyPI Downloads](https://static.pepy.tech/badge/cocoindex/month)](https://pepy.tech/projects/cocoindex)
[![CI](https://github.com/cocoindex-io/cocoindex/actions/workflows/CI.yml/badge.svg?event=push&color=5B5BD6)](https://github.com/cocoindex-io/cocoindex/actions/workflows/CI.yml)
[![release](https://github.com/cocoindex-io/cocoindex/actions/workflows/release.yml/badge.svg?event=push&color=5B5BD6)](https://github.com/cocoindex-io/cocoindex/actions/workflows/release.yml)


如果觉得有用，欢迎为 [CocoIndex](https://github.com/cocoindex-io/cocoindex) 点个 Star。

[Deutsch](https://readme-i18n.com/cocoindex-io/cocoindex-code?lang=de) |
[English](https://readme-i18n.com/cocoindex-io/cocoindex-code?lang=en) |
[Español](https://readme-i18n.com/cocoindex-io/cocoindex-code?lang=es) |
[français](https://readme-i18n.com/cocoindex-io/cocoindex-code?lang=fr) |
[日本語](https://readme-i18n.com/cocoindex-io/cocoindex-code?lang=ja) |
[한국어](https://readme-i18n.com/cocoindex-io/cocoindex-code?lang=ko) |
[Português](https://readme-i18n.com/cocoindex-io/cocoindex-code?lang=pt) |
[Русский](https://readme-i18n.com/cocoindex-io/cocoindex-code?lang=ru) |
[中文](https://readme-i18n.com/cocoindex-io/cocoindex-code?lang=zh)

</div>


<a id="get-started--zero-config-lets-go"></a>

## 快速开始

### 安装

使用 [pipx](https://pipx.pypa.io/stable/installation/)：
```bash
pipx install 'cocoindex-code[full]'          # batteries included (local embeddings)
pipx upgrade cocoindex-code                  # upgrade
```

使用 [uv](https://docs.astral.sh/uv/getting-started/installation/)：
```bash
uv tool install --upgrade 'cocoindex-code[full]'
```

提供两种安装方式——与同名 Docker 镜像变体一一对应：
- `cocoindex-code[full]` — 开箱即用完整版。会引入 `sentence-transformers`，无需 API Key 即可直接使用本地嵌入模型。`ccc init` 交互式提示默认选择 [Snowflake/snowflake-arctic-embed-xs](https://huggingface.co/Snowflake/snowflake-arctic-embed-xs)。
- `cocoindex-code` (slim) — 仅含 LiteLLM；需要云端嵌入服务商和 API Key。如果你不需要本地嵌入依赖（约 1 GB 的 torch + transformers），可使用此版本。

接下来配置你的[编程智能体集成](#coding-agent-integration)——如果你更喜欢直接控制，也可以直接跳到[手动 CLI 使用](#manual-cli-usage)。

## 编程智能体集成

本仓库是一个**单一插件市场**（`.claude-plugin/marketplace.json`），同时供 **Claude Code** 和 **Grok** 使用——相同的插件 ID `cocoindex-code`，相同的 `ccc` Skill。Grok 可选通过 `--trust` 启用内置的钩子（Hooks）和 MCP 服务器；Claude Code 用户可以安装同一个市场，仅依赖 Skill，或按需从插件加载钩子/MCP。

### Skill（推荐）

安装 `ccc` Skill，让你的编程智能体在需要时自动使用语义搜索：

```bash
npx skills add cocoindex-io/cocoindex-code
```

该 Skill 会引导智能体完成初始化、索引构建和搜索，因此你无需自己运行 `ccc init` 或 `ccc index`。智能体会在你工作期间持续保持索引最新。

智能体会在有帮助时自动使用语义搜索。你也可以明确引导它——只需让它搜索代码库，例如 *“find how user sessions are managed”*，或输入 `/ccc` 直接调用该 Skill。

支持 [Claude Code](https://docs.anthropic.com/en/docs/claude-code) 及其他兼容 Skill 的智能体。

#### Claude Code 插件市场

对于 Claude Code 用户，本仓库同时也是一个[插件市场](https://code.claude.com/docs/en/plugin-marketplaces)。可在 Claude Code 内部使用以下命令安装 Skill：

```text
/plugin marketplace add cocoindex-io/cocoindex-code
/plugin install cocoindex-code@cocoindex-code
```

其中包含相同的 `ccc` Skill，支持版本锁定以及通过 `/plugin marketplace update` 更新。

另有一份仅含 Skill 的插件副本位于 [`plugins/cocoindex-code/`](plugins/cocoindex-code/)，不含钩子也不含 MCP 服务器，供 Claude 插件目录使用：包含相同的 `ccc` Skill、一个图标和一份简短 README，别无其他。

本仓库还为 Grok（以及会加载这些文件的 Claude Code 插件安装）提供了 `hooks/hooks.json` 和 `.mcp.json`；若 Claude 用户只想仅用 Skill 搜索，可以只依赖 Skill，并在下方 [MCP 服务器](#mcp-server) 部分手动添加 MCP，而无需使用内置的 `.mcp.json`。

#### Grok 插件

对于 [Grok](https://github.com/xai-org/grok) 用户，请通过 Grok 的插件系统安装。该插件包含三个组件：

| 组件 | 用途 |
|-----------|---------|
| **Skill** (`skills/ccc/`) | 智能体通过 CLI 运行 `ccc search` / `ccc index`（与上方 Claude Code 相同） |
| **Hook** (`hooks/hooks.json`) | `SessionStart` + `PostToolUse` (Edit/Write/…) → 当存在 `.cocoindex_code/settings.yml` 时执行增量 `ccc index`（绝不会在存放 ccc 用户配置的目录中运行，默认为 `~`） |
| **MCP** (`.mcp.json`) | `ccc mcp` stdio 服务器——默认 `refresh_index=true` 的 `search` 工具 |

Grok **不会**导入 Claude 的 `enabledPlugins` 或插件缓存；即使你已经在 Claude Code 中使用 cocoindex，也需要单独安装。

**完整安装**（Skill + Hook + MCP）：

```bash
grok plugin marketplace add cocoindex-io/cocoindex-code
grok plugin install cocoindex-io/cocoindex-code --trust
grok plugin enable cocoindex-code
```

安装时建议优先使用 GitHub 简写（`cocoindex-io/cocoindex-code`）——当没有市场插件匹配裸名称时，`grok plugin install cocoindex-code` 可能会失败。

必须加上 `--trust`，Grok 才会激活插件的钩子和 MCP 服务器（Skill 会在启用插件时自动加载）。

**仅安装 Skill**（与 Claude Code 一致——无自动索引钩子，无 MCP 工具）：

按上述步骤安装并启用后，禁用可选组件：

1. **Hooks** — 打开 `/hooks`，选中来自 `cocoindex-code` 的 `SessionStart` / `PostToolUse` 钩子，按 `Space` 禁用。
2. **MCP** — 打开 `/mcps`，选中 `cocoindex-code`，按 `Space` 禁用；或在 `~/.grok/config.toml` 中持久化配置：

```toml
[mcp_servers.cocoindex-code]
enabled = false
```

智能体仍会像 Claude Code 一样通过 `ccc` Skill 负责索引（`ccc index` / 索引过期时使用 `ccc search --refresh`）。

为避免从你的 Claude/Cursor 用户配置中导入无关的 MCP 服务器：

```toml
[compat.claude]
mcps = false

[compat.cursor]
mcps = false
```

#### Oh My Pi 插件

[Oh My Pi](https://github.com/can1357/oh-my-pi) 会优先读取 `.omp-plugin/marketplace.json`，若不存在则回退到 `.claude-plugin/marketplace.json`。

```bash
omp plugin marketplace add cocoindex-io/cocoindex-code
omp plugin install cocoindex-code@cocoindex-code --scope project
```

随后请重启会话（`/reload-plugins` 不会重新加载扩展）。要求 `PATH` 中包含 `ccc`（`uv tool install --upgrade 'cocoindex-code[full]'`）。

| 组件 | 用途 |
|-----------|---------|
| **Skill** (`skills/ccc/`) | 智能体通过 CLI 运行 `ccc search` / `ccc index` |
| **Hook**（通过 `package.json#omp.extensions` 加载的 `extensions/ccc-index.ts`） | `session_start` + 编辑后的 `tool_result` → 当存在 `.cocoindex_code/settings.yml` 时执行增量 `ccc index`（绝不会在存放 ccc 用户配置的目录中运行，默认为 `~`） |
| **MCP** (`.mcp.json`) | `ccc mcp` stdio 服务器 |

OMP **不会**执行 Claude 的 `hooks/hooks.json` 命令钩子。该 TypeScript 扩展正是 Claude/Grok 中 SessionStart + PostToolUse 组合在 OMP 中的等价实现。

仅使用 Skill（无 MCP、无自动索引）：可通过 `npx skills add cocoindex-io/cocoindex-code` 安装 Skill，或在 Shell 中直接运行 `ccc search` / `ccc index`。

#### Gemini CLI 扩展

[Gemini CLI](https://github.com/google-gemini/gemini-cli) 可将本仓库作为扩展安装（`gemini-extension.json`）：包含 `ccc mcp` 服务器，以及作为扩展上下文文件的 `GEMINI.md`，即 `ccc` Skill 的说明。

```bash
gemini extensions install https://github.com/cocoindex-io/cocoindex-code
```

需要 `ccc` 位于 `PATH` 中（`uv tool install --upgrade 'cocoindex-code[full]'`）。更新命令：`gemini extensions update cocoindex-code`。

#### Agent Plugins 清单

仓库根目录还提供符合 [Agent Plugins](https://agent-plugins.org/) 格式的 `plugin.json` 与 `mcp.json`，供 Codex 及其他遵循该标准的客户端使用：`skills/` 下的 `ccc` Skill，以及 [MCP 服务器](#mcp-server) 一节中 Codex 那一行手动注册的同一个 `ccc mcp` 服务器。

### MCP 服务器

<!-- Ownership marker for the official MCP registry. It must match "name" in server.json. Keep the next line. -->
<!-- mcp-name: io.github.cocoindex-io/cocoindex-code -->

或者，也可以直接使用 `ccc mcp` 作为 MCP 服务器运行：

<details>
<summary>Claude Code</summary>

```bash
claude mcp add cocoindex-code -- ccc mcp
```
</details>

<details>
<summary>Codex</summary>

```bash
codex mcp add cocoindex-code -- ccc mcp
```
</details>

<details>
<summary>OpenCode</summary>

```bash
opencode mcp add
```
输入 MCP 服务器名称：`cocoindex-code`
选择 MCP 服务器类型：`local`
输入要运行的命令：`ccc mcp`

或使用 opencode.json：
```json
{
  "$schema": "https://opencode.ai/config.json",
  "mcp": {
    "cocoindex-code": {
      "type": "local",
      "command": [
        "ccc", "mcp"
      ]
    }
  }
}
```
</details>

<details>
<summary>Kilo Code</summary>

在 `~/.config/kilo/kilo.jsonc`、`kilo.jsonc` 或 `.kilo/kilo.jsonc` 中添加本地 MCP 服务器：

```json
{
  "mcp": {
    "cocoindex-code": {
      "type": "local",
      "command": ["ccc", "mcp"],
      "enabled": true
    }
  }
}
```
</details>

<details>
<summary>Oh My Pi</summary>

建议优先使用上方的市场安装方式。手动项目级 MCP（`.omp/mcp.json`）：

```json
{
  "mcpServers": {
    "cocoindex-code": {
      "command": "ccc",
      "args": ["mcp"]
    }
  }
}
```
</details>

配置完成后，智能体即可通过语义搜索按描述查找代码、探索不熟悉的代码库，并在不知道精确名称的情况下定位实现。

> **注意：** 为保持向后兼容，不带子命令的 `cocoindex-code` 命令仍然可以作为 MCP 服务器运行。首次运行时会根据环境变量自动创建配置。

<details>
<summary>MCP 工具参考</summary>

以 MCP 服务器模式（`ccc mcp`）运行时，会暴露以下工具：

**`search`** — 使用语义相似度搜索代码库。

```
search(
    query: str,                          # Natural language query or code snippet
    limit: int = 5,                      # Maximum results (1-100)
    offset: int = 0,                     # Pagination offset
    refresh_index: bool = True,          # Refresh index before querying
    languages: list[str] | None = None,  # Filter by language (e.g. ["python", "typescript"])
    paths: list[str] | None = None,      # Filter by path glob (e.g. ["src/utils/*"])
)
```

返回匹配的代码分块，包含文件路径、语言、代码内容、行号和相似度得分。
</details>

## 手动 CLI 使用

你也可以直接使用 CLI——适合手动控制、在修改配置后运行索引、检查状态或在智能体之外执行搜索。

```bash
ccc init                                # initialize project (creates settings)
ccc index                               # build the index
ccc search "authentication logic"       # search!
```

后台守护进程会在首次使用时自动启动。

> **提示：** 你可以跳过 `ccc init` 直接运行 `ccc index`——它会自动用默认配置初始化新项目。如果全局配置也不存在（机器上首次使用），在交互式运行时会引导你完成与 `ccc init` 相同的模型配置流程；非交互式运行（脚本、钩子）仍需先执行一次 `ccc init`。

> **注意：** `ccc index` 绝不会自动初始化存放 ccc 用户配置目录的那个目录：默认为你的主目录（`~/.cocoindex_code` 存放全局配置和守护进程文件），或当 `$COCOINDEX_CODE_DIR` 名为 `.cocoindex_code` 时的父目录。如果在那里创建项目，就会覆盖其下的所有仓库。即使该目录已经成为项目，编辑器钩子也会跳过它。如果旧版本 ccc 把你的主目录变成了项目（存在 `~/.cocoindex_code/settings.yml`），请在主目录运行 `ccc reset --all`：它会移除该项目的配置与索引，并保留你的全局配置。如果你确实有意索引整个主目录，请在主目录中运行 `ccc init`。

### CLI 参考

| 命令 | 说明 |
|---------|-------------|
| `ccc init` | 初始化项目——创建配置文件，将 `.cocoindex_code/` 添加到 `.gitignore` |
| `ccc index` | 构建或更新索引（需要时自动初始化）。显示流式进度。 |
| `ccc search <query>` | 跨代码库语义搜索 |
| `ccc grep <pattern> [path]` | 按示例进行结构化代码搜索（无需索引） |
| `ccc status` | 显示索引统计信息（分块数量、文件数量、语言分布） |
| `ccc duplicates` | 对现有索引中的相似分块进行分组 |
| `ccc mcp` | 以 stdio 模式作为 MCP 服务器运行 |
| `ccc doctor` | 运行诊断——检查配置、守护进程、模型、文件匹配及索引健康状况 |
| `ccc reset` | 删除索引数据库。`--all` 同时移除配置。`-f` 跳过确认。 |
| `ccc version` | 打印 CLI 版本 |
| `ccc daemon status` | 显示守护进程版本、运行时长和已加载的项目 |
| `ccc daemon restart` | 重启后台守护进程 |
| `ccc daemon stop` | 停止守护进程 |

### 搜索选项

```bash
ccc search database schema                           # basic search
ccc search --lang python --lang markdown schema      # filter by language
ccc search --path 'src/utils/*' query handler        # filter by path
ccc search --offset 10 --limit 5 database schema     # pagination
ccc search --refresh database schema                 # update index first, then search
```

默认情况下，`ccc search` 会将结果限定在当前工作目录（相对于项目根目录）。使用 `--path` 可覆盖此范围。

### 在仓库中查找相似代码

在运行 `ccc duplicates` 之前，请先用 `ccc index` 构建索引。

```bash
ccc duplicates                                          # whole index, default threshold 0.95
ccc duplicates --lang python --path 'src/*'             # filter by language and path
ccc duplicates --threshold 0.98 --min-lines 10 --json   # near-identical chunks of 10+ lines
```

该命令直接读取已存储的嵌入向量，不会运行模型或刷新索引。每个分组通过得分达到或超过 `--threshold`（默认 0.95）的成对分块连接而成。同一分组中的两个分块即使彼此得分低于阈值，也可能通过第三个分块相连，因此较低的阈值可能会把许多弱相关的分块合并成一个大组。同一文件中行范围重叠的分块绝不会彼此匹配，因为索引器本身会让相邻分块重叠。请将相似分组视为人工审查的候选。精确比较的时间复杂度与所选分块数量呈平方关系，因此在大型索引上请结合文件和语言过滤条件使用。

### 结构化搜索（`ccc grep`）

`ccc grep` 按**结构**而非纯文本查找代码——你编写一个示例模式，它通过 cocoindex 的 `code_match` 匹配语法树，因此格式、空白符以及中间的 token 都不影响匹配。它完全在本地运行：无需索引、守护进程或嵌入模型。

```bash
ccc grep 'def \NAME(\(ARGS*\)):'                      # every Python function def under the cwd
ccc grep 'foo(\(ARGS*\))' src/                        # calls to foo(...) anywhere under src/
ccc grep 'fn \NAME(\(A*\))' --lang rust               # restrict to one language
ccc grep 'class \NAME:' --path 'tests/**'            # restrict to a path glob
ccc grep 'TODO(\(A*\))' path/to/file.py               # a single file
```

元变量使用 `\` 前缀：`\NAME` 捕获单个节点，`\(NAME*\)` 捕获一组同级节点，`\_`/`\*` 进行匿名匹配。模式按语言分别匹配，因此单次调用会扫描所有受支持的源文件（其余文件跳过）。在已初始化的项目中，`ccc grep` 会遵循项目的 include/exclude 模式和 `.gitignore`；否则会扫描路径下所有受支持的源文件。

结果会在找到匹配后逐文件流式输出到终端（按完成顺序，因为文件是并行匹配的），而不是等全部结束后一次性输出。每个匹配文件都会显示匹配的行范围；在 TTY 环境下路径会着色，行号和匹配周围未命中的上下文会暗淡显示，从而突出匹配内容。

> **注意：** `ccc grep` 依赖 cocoindex 的结构化 `code_match` 特性。在该特性进入 cocoindex 正式发布版之前，请配合本地构建的 cocoindex 运行。

## Docker

对于希望获得可复现、零依赖环境的团队，我们提供了 Docker 镜像——宿主机无需安装 Python、`uv` 或系统依赖。

推荐采用**常驻容器**方式：启动一次，之后使用 `docker exec` 运行 CLI 命令或连接 MCP 会话。容器内的守护进程会在会话之间保持热启动状态，因此嵌入模型只需加载一次。

### 选择镜像

每次发布都会提供两个变体：

| 标签 | 大小 | 嵌入后端 | 适用场景 |
|---|---|---|---|
| `cocoindex/cocoindex-code:latest` (slim，默认) | ~450 MB | LiteLLM（云端：OpenAI、Voyage、Gemini、Ollama 等） | 大多数用户。云端嵌入、镜像更小、拉取更快。 |
| `cocoindex/cocoindex-code:full` | ~5 GB | sentence-transformers（本地）+ LiteLLM | 需要无 API Key 的本地嵌入，或需要可离线运行的容器。因包含 torch + transformers 而体积较大。 |

本节其余部分以 `:latest` 为例——如果你需要完整版，请将 `image:` / `docker run` 命令中的标签替换为 `:full`。

> **运行 `:full` 变体的 Mac 用户请注意：** Docker 内的本地嵌入推理仅使用 CPU，因为 macOS 上的 Docker 无法访问 Apple Metal (MPS) GPU。如果你希望使用本地嵌入并获得更快的推理速度，请改用原生安装：`pipx install 'cocoindex-code[full]'`。`:latest` (slim) 变体不受影响——LiteLLM 在服务商一侧运行模型，因此 Docker 与原生安装没有区别。

### 快速开始 — `docker compose up -d`

一行命令启动——无需克隆仓库（bash / zsh）：

```bash
# macOS / Windows
docker compose -f <(curl -L https://raw.githubusercontent.com/cocoindex-io/cocoindex-code/refs/heads/main/docker/docker-compose.yml) up -d

# Linux (aligns file ownership on bind-mounted paths with your host user)
PUID=$(id -u) PGID=$(id -g) docker compose -f <(curl -L https://raw.githubusercontent.com/cocoindex-io/cocoindex-code/refs/heads/main/docker/docker-compose.yml) up -d
```

或者获取 [`docker/docker-compose.yml`](./docker/docker-compose.yml)，在其同级目录运行 `docker compose up -d`（适用于任何 Shell，包括 Windows cmd / PowerShell）。

默认情况下，你的主目录会挂载到容器中（设置 `COCOINDEX_HOST_WORKSPACE` 可将其缩小为特定的代码目录）。索引数据和嵌入模型缓存会在重启之间持久化保存在 Docker 卷中。位于 `$HOME/.cocoindex_code/global_settings.yml` 的全局配置文件可在宿主机直接查看和编辑；修改会在下一次执行 `ccc` 命令时生效。

> **选择其他镜像：** 设置 `COCOINDEX_CODE_IMAGE` 覆盖默认值。例如使用 `:full` 变体或 GHCR：
> ```bash
> COCOINDEX_CODE_IMAGE=cocoindex/cocoindex-code:full docker compose up -d
> COCOINDEX_CODE_IMAGE=ghcr.io/cocoindex-io/cocoindex-code:latest docker compose up -d
> ```

### 或者：`docker run`

<details>
<summary>Docker Desktop (macOS / Windows)</summary>

```bash
docker run -d --name cocoindex-code \
  --volume "$HOME:/workspace" \
  --volume cocoindex-data:/var/cocoindex \
  -e COCOINDEX_CODE_HOST_PATH_MAPPING="/workspace=$HOME" \
  cocoindex/cocoindex-code:latest
```
</details>

<details>
<summary>Linux（带 <code>PUID</code>/<code>PGID</code>）</summary>

```bash
docker run -d --name cocoindex-code \
  -e PUID=$(id -u) -e PGID=$(id -g) \
  --volume "$HOME:/workspace" \
  --volume cocoindex-data:/var/cocoindex \
  -e COCOINDEX_CODE_HOST_PATH_MAPPING="/workspace=$HOME" \
  cocoindex/cocoindex-code:latest
```
</details>

### `ccc` 命令的 Shell 包装器

将以下内容粘贴到 `~/.bashrc` / `~/.zshrc`，让 `ccc` 在宿主机上用起来如同原生命令，并根据当前目录自动识别对应项目：

```bash
ccc() {
  docker exec -it -e COCOINDEX_CODE_HOST_CWD="$PWD" cocoindex-code ccc "$@"
}
```

现在 `cd` 进入工作区下的某个项目，运行 `ccc init`、`ccc index`、`ccc search ...` 或 `ccc status` 即可。

### 连接你的编程智能体

<details>
<summary>Claude Code</summary>

在目标项目内部注册 MCP，使 `$PWD` 指向该项目：

```bash
claude mcp add cocoindex-code -- docker exec -i \
  -e COCOINDEX_CODE_HOST_CWD="$PWD" cocoindex-code ccc mcp
```

或通过 `.mcp.json`：

```json
{
  "mcpServers": {
    "cocoindex-code": {
      "type": "stdio",
      "command": "docker",
      "args": [
        "exec",
        "-i",
        "-e",
        "COCOINDEX_CODE_HOST_CWD=${PWD}",
        "cocoindex-code",
        "ccc",
        "mcp"
      ]
    }
  }
}
```

> 注意：请使用 `-i`（不要使用 `-it`）。`-t` 参数会分配伪终端，这会干扰 MCP 通过 stdin/stdout 进行的 JSON 通信——仅在 `ccc init` 等交互式 `ccc` 命令中使用 `-t`。
</details>

<details>
<summary>Codex</summary>

```bash
codex mcp add cocoindex-code -- docker exec -i \
  -e COCOINDEX_CODE_HOST_CWD="$PWD" cocoindex-code ccc mcp
```
</details>

### 从旧版镜像升级

早期镜像分别使用 `cocoindex-db` 和 `cocoindex-model-cache` 两个卷；当前镜像已将它们合并为单一的 `cocoindex-data` 卷。在拉取新镜像前，请删除旧容器和旧卷——索引会在下次运行 `ccc index` 时重建，嵌入模型也会在首次启动时自动重新填充：

```bash
docker rm -f cocoindex-code
docker volume rm cocoindex-db cocoindex-model-cache
```

### 通过环境变量配置

使用 `-e` 向 `docker run` / compose 传递配置：

```bash
# Extra extensions (e.g. Typesafe Config, SBT build files)
-e COCOINDEX_CODE_EXTRA_EXTENSIONS="conf,sbt"

# Exclude build artefacts (Scala/SBT example)
-e COCOINDEX_CODE_EXCLUDE_PATTERNS='["**/target/**","**/.bloop/**","**/.metals/**"]'

# Set an API key
-e VOYAGE_API_KEY=your-key
```

> **安全提示：** 挂载 `$HOME` 会让容器对其下的所有内容拥有读写权限。如果范围过大，请改为绑定挂载更窄的目录（`COCOINDEX_HOST_WORKSPACE=/path/to/code`）。

### 本地构建镜像

```bash
docker build -t cocoindex-code:local -f docker/Dockerfile .
```

## 特性
- **语义代码搜索**：当 grep 效果不佳时，用自然语言查询找到相关代码。
- **增量索引**：[Rust 索引引擎](https://github.com/cocoindex-io/cocoindex)仅重新索引发生变更的文件。
- **多语言支持**：Python、JavaScript/TypeScript、Rust、Go、Java、C/C++、C#、SQL、Shell 等。
- **嵌入式存储**：无需配置数据库。
- **嵌入模型提供方**：通过 `[full]` 扩展使用免 API Key 的本地 SentenceTransformers，或通过 LiteLLM 接入 100+ 云端服务商。

## 配置

关于选择和配置嵌入模型的详细指南，请参阅 [EMBEDDINGS.md](EMBEDDINGS.md)。

配置保存在两个 YAML 文件中，均由 `ccc init` 自动创建。

### 用户配置（`~/.cocoindex_code/global_settings.yml`）

跨所有项目共享。控制嵌入模型以及守护进程的环境变量。

```yaml
embedding:
  provider: sentence-transformers                    # or "litellm"
  model: Snowflake/snowflake-arctic-embed-xs
  device: mps                                        # optional: cpu, cuda, mps (auto-detected if omitted)
  min_interval_ms: 300                               # optional: pace LiteLLM embedding requests to reduce 429s; defaults to 5 for LiteLLM
  mps_low_watermark_ratio: 0.4                       # optional: PyTorch allocator soft limit
  mps_high_watermark_ratio: 0.5                      # optional: PyTorch allocator hard limit

  # Optional extra kwargs passed to the embedder, separately for indexing vs query.
  # `ccc init` auto-populates these for known models (e.g. Cohere, Voyage, Nvidia NIM,
  # nomic-ai code-retrieval models, Snowflake arctic-embed).
  # indexing_params:
  #   input_type: search_document        # litellm: input_type
  # query_params:
  #   input_type: search_query           # sentence-transformers: prompt_name

envs:                                                # extra environment variables for the daemon
  OPENAI_API_KEY: your-key                           # only needed if not already in your shell environment

daemon:
  idle_timeout_minutes: 180                          # optional: exit the daemon after this long without client activity (default 180, 0 = never)
  keep_alive_with_mcp: true                          # optional: keep the daemon warm while an MCP client is connected (default true)
```

> **注意：** 守护进程会继承你的 Shell 环境变量。如果某个 API Key（例如 `OPENAI_API_KEY`）已经在环境变量中设置，就无需在 `envs` 中重复填写。`envs` 字段仅用于环境中尚未设置的变量。

> **Apple Silicon 内存安全：** MPS SentenceTransformer 调用使用 [CocoIndex 的隔离 GPU 子进程](https://github.com/cocoindex-io/cocoindex/blob/v1.0.18/python/cocoindex/_internal/runner.py)，在保持模型常驻内存的同时将 Metal 内存分配与守护进程隔离开。低水位和高水位比例是相对于 PyTorch 推荐最大工作集的比例，此处默认为 `0.4` 和 `0.5`。遇到 MPS 内存不足错误时，CocoIndex 会逐步减小批次大小重试，且 cocoindex-code 会在每次索引运行后[释放未使用的分配器缓存](https://docs.pytorch.org/docs/stable/generated/torch.mps.empty_cache.html)。显式设置的 `COCOINDEX_RUN_GPU_IN_SUBPROCESS`、`PYTORCH_MPS_LOW_WATERMARK_RATIO` 和 `PYTORCH_MPS_HIGH_WATERMARK_RATIO` 环境变量优先级高于这些默认值。

> **索引并发：** 多个项目可以并发准备索引，而 CocoIndex 会通过其单个 MPS 子进程串行执行它们的 GPU 调用。只有当某个项目自身仍需要初始索引时，搜索才会等待。

> **空闲超时：** 后台守护进程会在内存中保留嵌入模型，因此在连续 `daemon.idle_timeout_minutes` 无客户端活动后会自动退出，并在你下次执行 `ccc` 命令或 MCP 搜索时自动重启。默认情况下，活跃的 MCP 会话会定期发送心跳，让守护进程在编程智能体连接期间保持热启动状态。设置 `daemon.keep_alive_with_mcp: false` 可允许守护进程在长时 MCP 会话中空闲退出，并在实际请求之间释放模型。设置 `idle_timeout_minutes: 0` 则让守护进程永久运行。

> **自定义路径：** 设置 `COCOINDEX_CODE_DIR` 可将 `global_settings.yml` 存放在 `~/.cocoindex_code/` 之外的位置——当你希望配置文件与项目一起存放（例如在同步文件夹中）时非常有用。

#### `indexing_params` / `query_params`

部分嵌入模型针对文档和查询提供了不同模式（非对称检索）。例如，Cohere 的 v3 模型在嵌入语料内容时需要 `input_type: search_document`，在嵌入用户查询时需要 `input_type: search_query`；多个 SentenceTransformers 模型则出于同样目的使用 `prompt_name: passage` / `prompt_name: query`。这些参数位于 `indexing_params` 和 `query_params` 下：

```yaml
embedding:
  provider: litellm
  model: cohere/embed-english-v3.0
  indexing_params:
    input_type: search_document
  query_params:
    input_type: search_query
```

`ccc init` 会为已知模型自动填充这些配置——包括所有 Cohere v3、Voyage、Nvidia NIM、Gemini 嵌入模型（`gemini/gemini-embedding-*`、`gemini/text-embedding-*`、`gemini/embedding-*`——LiteLLM 会自动将 `input_type` 映射为 Gemini 的 `task_type`）、`nomic-ai/CodeRankEmbed`、`nomic-ai/nomic-embed-code`、`nomic-ai/nomic-embed-text-v1`/`v1.5`、`mixedbread-ai/mxbai-embed-large-v1` 以及 `Snowflake/snowflake-arctic-embed-*` 系列——并打印选定的默认值。对于其他模型，它会在 `embedding:` 下保留一个注释模板供你手动填写。

OpenAI 嵌入模型（`text-embedding-3-*`、`text-embedding-ada-002`）刻意未列入其中：它们是对称模型，没有对应的参数。

**支持的键：** `prompt_name`（sentence-transformers）和 `input_type`（litellm）。其他键会在守护进程启动时被拒绝并给出明确错误。注意：`dimensions` 刻意不在此处暴露——输出维度在索引和查询时必须一致，因此它是模型级配置，而非单侧参数。

**Doctor 会同时检查两侧。** `ccc doctor` 会分别使用 `indexing_params` 和 `query_params` 各测试一次模型，并将结果分别报告为 `Model Check (indexing)` / `Model Check (query)`——这样任意一侧的配置错误都能被独立诊断，不会被另一侧掩盖。

**旧版兼容警告：** 如果你从早期版本升级，且 `global_settings.yml` 使用了 `nomic-ai/CodeRankEmbed` 或 `nomic-ai/nomic-embed-code` 但未配置 `indexing_params` / `query_params`，守护进程会继续沿用之前的行为（查询时使用 `prompt_name: query`），并打印一次警告提示你显式配置该项。你可以添加诸如 `query_params: {}` 的空块来消除该警告。

### 项目配置（`<project>/.cocoindex_code/settings.yml`）

按项目配置。控制要索引哪些文件。

```yaml
include_patterns:
  - "**/*.py"
  - "**/*.js"
  - "**/*.ts"
  - "**/*.rs"
  - "**/*.go"
  # ... (sensible defaults for 28+ file types)

exclude_patterns:
  - "**/.*"                # hidden directories
  - "**/__pycache__"
  - "**/node_modules"
  - "**/dist"
  # ...

max_file_size: 500KB       # skip files larger than this (default: no limit)

language_overrides:
  - ext: inc               # treat .inc files as PHP
    lang: php

chunkers:
  - ext: toml              # use a custom chunker for .toml files
    module: example_toml_chunker:toml_chunker
```

> 初始化期间会自动将 `.cocoindex_code/` 添加到 `.gitignore`。

`max_file_size` 可以将打包产物或生成文件排除在索引之外，而无需在 `exclude_patterns` 中逐一列举。它接受纯字节数（`1048576`）或带二进制单位后缀的大小：`B`、`KB`、`MB`、`GB`（不区分大小写，因此 `500KB` 与 `500 kb` 等效）。该限制包含边界值；省略该键则会索引任意大小的文件。它适用于所有执行项目文件匹配的地方，因此 `ccc grep` 也会跳过相同的文件。

编辑 `include_patterns`、`exclude_patterns`、`max_file_size` 或 `language_overrides` 后：

- 运行 `ccc doctor` 预览匹配的文件。
- 运行 `ccc index` 或 `ccc search --refresh ...` 更新现有索引。
- 这些文件匹配规则的变更无需删除索引或重启守护进程。
- 修改 `language_overrides` 后的下一次运行会重新分块所有文件，包括内容未变化的文件；该次运行会将其报告为已重新处理。文本未变化的分块会保留缓存的嵌入向量。

如果你添加或修改了自定义 `chunkers`，或编辑了分块器模块，请重启守护进程（`ccc daemon restart`），然后运行 `ccc index`。守护进程只在启动时导入一次分块器，因此在重启前仍会运行旧的分块器代码。重启后的首次运行会重新分块所有文件，而不仅仅是变更条目适用的文件；文本未变化的分块会保留缓存的嵌入向量。当 `module:` 值发生变化或所指定模块的文件发生变化时，分块器即被视为已变更。不会检测该文件所导入的其他模块的编辑：进行此类编辑后，请同时修改分块器自身的模块文件（例如更新其中的版本注释）。

当你想控制某种文件类型在索引前如何拆分为分块时，请使用 `chunkers`。

`module: example_toml_chunker:toml_chunker` 的含义是：
- `example_toml_chunker` 是一个本地 Python 模块
- `toml_chunker` 是该模块中的函数

在实践中，这通常意味着：
- 在你的项目中创建一个 Python 文件，例如 `example_toml_chunker.py`
- 在该文件中添加一个函数
- 在 `settings.yml` 中用 `module.path:function_name` 指向它

该函数应使用以下签名：

```python
from pathlib import Path
from cocoindex_code.chunking import Chunk

def my_chunker(path: Path, content: str) -> tuple[str | None, list[Chunk]]:
    ...
```

- `path` 是正在索引的文件
- `content` 是该文件的完整文本
- 如果你想覆盖语言检测，请返回类似 `"toml"` 的字符串作为 `language_override`
- 如果你想保留检测到的语言，请返回 `None` 作为 `language_override`
- 返回包含要存入索引的分块的 `list[Chunk]`

公开类型请参见 [`src/cocoindex_code/chunking.py`](./src/cocoindex_code/chunking.py)，完整示例请参见 [`tests/example_toml_chunker.py`](./tests/example_toml_chunker.py)。

## 嵌入模型

安装 `[full]` 扩展后，`ccc init` 默认使用本地 SentenceTransformers 模型（[Snowflake/snowflake-arctic-embed-xs](https://huggingface.co/Snowflake/snowflake-arctic-embed-xs)）——无需 API Key。如需使用其他模型，请编辑 `~/.cocoindex_code/global_settings.yml`。

> 下方的 `envs` 条目仅在你的 Shell 环境中尚未设置对应 Key 时才需要——守护进程会自动继承你的环境。

<details>
<summary>Ollama（本地）</summary>

```yaml
embedding:
  model: ollama/nomic-embed-text
```

如果你的 Ollama 服务器不在 `http://localhost:11434` 上，请在 `envs:` 中设置 `OLLAMA_API_BASE`。

</details>

<details>
<summary>OpenAI</summary>

```yaml
embedding:
  model: text-embedding-3-small
  min_interval_ms: 300                               # optional: override the 5ms LiteLLM default
envs:
  OPENAI_API_KEY: your-api-key
```

</details>

<details>
<summary>OpenAI 兼容（自定义端点）</summary>

许多服务商（vLLM、LM Studio、LocalAI、Together、Fireworks、DeepInfra 等）都提供兼容 OpenAI 的嵌入 API。使用 `openai/` 前缀，并将 `OPENAI_BASE_URL` 指向你的端点：

```yaml
embedding:
  model: openai/your-model-name
envs:
  OPENAI_BASE_URL: https://your-endpoint/v1
  OPENAI_API_KEY: your-api-key
```

不要在基础 URL 后追加 `/embeddings`——LiteLLM 会自动处理。

</details>

<details>
<summary>Azure OpenAI</summary>

```yaml
embedding:
  model: azure/your-deployment-name
envs:
  AZURE_API_KEY: your-api-key
  AZURE_API_BASE: https://your-resource.openai.azure.com
  AZURE_API_VERSION: "2024-06-01"
```

</details>

<details>
<summary>Gemini</summary>

```yaml
embedding:
  model: gemini/gemini-embedding-001
envs:
  GEMINI_API_KEY: your-api-key
```

</details>

<details>
<summary>Mistral</summary>

```yaml
embedding:
  model: mistral/mistral-embed
envs:
  MISTRAL_API_KEY: your-api-key
```

</details>

<details>
<summary>Voyage（代码优化）</summary>

```yaml
embedding:
  model: voyage/voyage-code-3
envs:
  VOYAGE_API_KEY: your-api-key
```

</details>

<details>
<summary>Cohere</summary>

```yaml
embedding:
  model: cohere/embed-v4.0
envs:
  COHERE_API_KEY: your-api-key
```

</details>

<details>
<summary>AWS Bedrock</summary>

```yaml
embedding:
  model: bedrock/amazon.titan-embed-text-v2:0
envs:
  AWS_ACCESS_KEY_ID: your-access-key
  AWS_SECRET_ACCESS_KEY: your-secret-key
  AWS_REGION_NAME: us-east-1
```

</details>

<details>
<summary>Nebius</summary>

```yaml
embedding:
  model: nebius/BAAI/bge-en-icl
envs:
  NEBIUS_API_KEY: your-api-key
```

</details>

任何 [LiteLLM 支持的模型](https://docs.litellm.ai/docs/embedding/supported_embedding)均可使用。使用 LiteLLM 模型时，请设置 `provider: litellm`（或省略 `provider`——对于非 `sentence-transformers` 模型，默认即为 LiteLLM）。关于各服务商读取的完整环境变量列表（API Key、基础 URL、区域等），请参阅 LiteLLM 的 [Setting API Keys](https://docs.litellm.ai/docs/set_keys)。

### 本地 SentenceTransformers 模型

设置 `provider: sentence-transformers`，即可使用任意 [SentenceTransformers](https://www.sbert.net/) 模型（无需 API Key）。

**示例——通用文本模型：**
```yaml
embedding:
  provider: sentence-transformers
  model: nomic-ai/nomic-embed-text-v1.5
```

**GPU 优化的代码检索：**

[`nomic-ai/CodeRankEmbed`](https://huggingface.co/nomic-ai/CodeRankEmbed) 的代码检索效果显著优于默认模型。它拥有 137M 参数，需要约 1 GB 显存，支持 8192 Token 上下文窗口。

```yaml
embedding:
  provider: sentence-transformers
  model: nomic-ai/CodeRankEmbed
```

**注意：** 切换模型后由于向量维度不同，需要重新索引代码库（`ccc reset && ccc index`）。

## 支持的语言

| 语言 | 别名 | 文件扩展名 |
|----------|---------|-----------------|
| c | | `.c` |
| cpp | c++ | `.cpp`, `.cc`, `.cxx`, `.h`, `.hpp` |
| csharp | csharp, cs | `.cs` |
| css | | `.css`, `.scss` |
| dart | | `.dart` |
| dtd | | `.dtd` |
| elixir | | `.ex`, `.exs` |
| fortran | f, f90, f95, f03 | `.f`, `.f90`, `.f95`, `.f03` |
| go | golang | `.go` |
| html | | `.html`, `.htm` |
| java | | `.java` |
| javascript | js | `.js` |
| json | | `.json` |
| kotlin | | `.kt`, `.kts` |
| lua | | `.lua` |
| markdown | md | `.md`, `.mdx` |
| pascal | pas, dpr, delphi | `.pas`, `.dpr` |
| php | | `.php` |
| python | | `.py` |
| r | | `.r` |
| ruby | | `.rb` |
| rust | rs | `.rs` |
| scala | | `.scala` |
| solidity | | `.sol` |
| sql | | `.sql` |
| svelte | | `.svelte` |
| swift | | `.swift` |
| toml | | `.toml` |
| tsx | | `.tsx` |
| typescript | ts | `.ts` |
| vue | | `.vue` |
| xml | | `.xml` |
| yaml | | `.yaml`, `.yml` |

### 自定义数据库位置

默认情况下，索引数据库（`cocoindex.db` 和 `target_sqlite.db`）与配置一同存放在 `<project>/.cocoindex_code/`。在 Docker 中运行时，为了性能你可能希望把数据库放在容器的原生文件系统中（LMDB 在挂载卷上表现不佳），同时将源代码和配置保留在挂载卷上。

设置 `COCOINDEX_CODE_DB_PATH_MAPPING` 以按路径前缀重映射数据库位置：

```bash
COCOINDEX_CODE_DB_PATH_MAPPING=/workspace=/db-files
```

使用该映射后，位于 `/workspace/myrepo` 的项目会将其数据库存储在 `/db-files/myrepo/`，而不是 `/workspace/myrepo/.cocoindex_code/`。配置文件仍留在原位置。

多个映射使用逗号分隔并按顺序解析（最先匹配者生效）：

```bash
COCOINDEX_CODE_DB_PATH_MAPPING=/workspace=/db-files,/workspace2=/db-files2
```

源路径和目标路径都必须是绝对路径。若没有匹配的映射，则使用默认位置。

## 故障排查

运行 `ccc doctor` 检查配置、守护进程健康状况、嵌入模型、文件匹配及索引状态。

### `sqlite3.Connection object has no attribute enable_load_extension`

部分 Python 安装包（例如 macOS 预装的 Python）自带的 SQLite 库未启用扩展功能。

**macOS 修复方法：** 通过 [Homebrew](https://brew.sh/) 安装 Python：

```bash
brew install python3
```

然后重新安装 cocoindex-code（安装方式见[快速开始](#get-started)）：

使用 pipx：
```bash
pipx install cocoindex-code       # first install
pipx upgrade cocoindex-code       # upgrade
```

使用 uv（安装或升级）：
```bash
uv tool install --upgrade cocoindex-code
```

### `MDB_MAP_FULL: Environment mapsize limit reached`

索引存储在 LMDB 数据库中，其最大容量在守护进程启动时固定。默认上限为 **4 GiB**，包含数万个文件的代码库可能会耗尽该上限，尤其是使用 `nomic-ai/CodeRankEmbed` 这类高维嵌入模型时。

通过环境变量 `COCOINDEX_LMDB_MAP_SIZE` 提高上限（单位为**字节**）。LMDB 只会在写入数据时增长文件，因此设置较大的上限不会预先占用磁盘空间——可以放心设大一些：

```yaml
# ~/.cocoindex_code/global_settings.yml
envs:
  COCOINDEX_LMDB_MAP_SIZE: "34359738368"   # 32 GiB (= 32 * 1024^3)
```

或者，如果你更倾向于在 Shell 环境中设置（守护进程会继承）：

```bash
export COCOINDEX_LMDB_MAP_SIZE=$((32 * 1024 * 1024 * 1024))   # 32 GiB
```

Map 大小在守护进程启动时读取，因此需要重启使其生效并重新索引：

```bash
ccc daemon restart
ccc index
```

> 此手动步骤为临时方案。待 [cocoindex#2108](https://github.com/cocoindex-io/cocoindex/issues/2108) 合入后，Map 大小会在需要时自动增长，届时不再需要设置 `COCOINDEX_LMDB_MAP_SIZE`。

## 历史兼容：环境变量

如果你之前通过环境变量配置过 `cocoindex-code`，`cocoindex-code` MCP 命令仍然会读取它们，并在首次运行时自动迁移为 YAML 配置。对于新环境，我们建议切换到 YAML 配置。

| 环境变量 | YAML 等价项 |
|---------------------|-----------------|
| `COCOINDEX_CODE_EMBEDDING_MODEL` | `global_settings.yml` 中的 `embedding.model` |
| `COCOINDEX_CODE_DEVICE` | `global_settings.yml` 中的 `embedding.device` |
| `COCOINDEX_CODE_ROOT_PATH` | 请改在项目根目录运行 `ccc init` |
| `COCOINDEX_CODE_EXCLUDED_PATTERNS` | 项目 `settings.yml` 中的 `exclude_patterns` |
| `COCOINDEX_CODE_EXTRA_EXTENSIONS` | 项目 `settings.yml` 中的 `include_patterns` + `language_overrides` |

## 遥测

`cocoindex-code` 会通过 CocoIndex 发送匿名使用情况遥测数据，以便我们从整体上了解工具的使用情况并排定改进优先级。事件标识为 `application: cocoindex-code`。

我们**不会**收集你的源代码、文件路径、查询、搜索结果、嵌入向量、配置或来自你代码库和环境的任何其他内容。

如需退出，请设置：

```bash
export COCOINDEX_DISABLE_USAGE_TRACKING=1
```

## 大型代码库 / 企业版
需要索引大型或多个仓库的团队可以在开发者之间共享 [CocoIndex](https://github.com/cocoindex-io/cocoindex) 索引。企业版特性包括跨分支去重。

> 如果索引因 `MDB_MAP_FULL` 失败，请提高 LMDB Map 大小。参阅故障排查中的 [`MDB_MAP_FULL: Environment mapsize limit reached`](#mdb_map_full-environment-mapsize-limit-reached)。

如需远程部署协助，请发送邮件至 linghua@cocoindex.io。

## 参与贡献

欢迎贡献代码。本项目使用 [uv](https://docs.astral.sh/uv/getting-started/installation/) 进行开发。CI 会对每个 PR 检查 lint、格式、类型与测试。请在发起 PR 前在本地运行相同检查；pre-commit 检查失败是新 PR 导致 CI 变红的最常见原因。

### 1. 安装开发依赖

安装 [uv](https://docs.astral.sh/uv/getting-started/installation/) 后同步项目。这会安装检查所需的全部工具——包括快速 pre-commit 运行器 [prek](https://github.com/j178/prek)，以及 Ruff、mypy 和 pytest：

```bash
uv sync
```

### 2. 在每次提交 PR 前运行全部检查

对所有文件运行完整的钩子套件——这与 CI 执行的内容完全一致：

```bash
uv run prek run --all-files
```

它会运行行尾空白/文件末尾修复、Ruff lint（`--fix`）与格式化、`uv.lock` 校验、mypy 类型检查以及 pytest 测试套件。修复报告的所有问题（Ruff 会自动修复大多数 lint/格式问题），重新运行直到全部通过后再推送。

### 3. （可选）每次提交时自动运行

如需在每次 `git commit` 时自动运行相同检查，只需安装一次 git 钩子：

```bash
uv run prek install
```

更多详情请参阅我们的[贡献指南](https://cocoindex.io/docs/contributing/guide)。

## 许可证

Apache-2.0
