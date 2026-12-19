# Agent Memory

Agent Memory 是一款面向编程智能体的本地优先记忆系统。它能为智能体提供跨上下文重置、跨新会话、跨工作日的持久化项目记忆，同时无需将记忆数据库发送到任何托管服务。

当你希望智能体记住项目约定、技术决策、已知故障、用户偏好、环境事实与调研结论，并在后续任务开始前检索这些上下文时，就可以使用它。

## 核心能力

- 将持久记忆存储为包含内容、摘要、键名、标签、来源、置信度、可靠性元数据与向量化状态的结构化记录。
- 结合精确匹配与向量检索来搜索记忆，返回参考性结果，供智能体与当前仓库真实状态对照核验。
- 为每个项目根目录运行一个常驻服务，统一监管向量化任务、Qdrant、IPC 状态及本地进程发现。
- 默认使用本地 Qdrant 存储，无需安装 Docker。
- 以 Codex 技能形式安装，提供稳定的 `bin/agent-memory` 入口。
- 注入受管理的 `AGENTS.md` 区块，让后续智能体知道如何在当前仓库中发现、搜索和写入记忆。
- 提供本地网关与 Qdrant 仪表盘代理，便于可视化查看。
- 支持从 GitHub Releases 直接安装二进制文件，或使用 Cargo 从本地源码构建。

记忆仅作参考。当前用户指令、实时仓库内容、官方文档以及最新工具输出始终优先于已存储的记忆。

## 安装

将本仓库克隆为技能目录：

```bash
git clone https://github.com/imoyakin/agent_memory ~/.codex/skills/agent-memory
~/.codex/skills/agent-memory/scripts/install-agent-memory.sh
```

安装脚本提供两种模式：

- 二进制安装：从 GitHub Releases 下载 `agent-memory-<platform>` 到 `bin/`。
- 源码安装：使用 Cargo 在本地编译当前检出代码。

两种模式最终均收敛到同一路径：

```bash
~/.codex/skills/agent-memory/bin/agent-memory
```

所选模式、发布标签、平台与每周更新检查时间保存在 `bin/install-state.json` 中。该文件为本地运行时元数据，不会提交到版本库。

安装或更新技能后，请重启 Codex 以加载更新后的 `SKILL.md`。

## 初始化项目

在需要启用记忆的仓库中运行初始化配置：

```bash
agent-memory setup
```

根据你的向量化服务商、模型、维度与端点编辑生成的 `memory.yaml`，然后初始化运行时状态并启动受监管服务：

```bash
agent-memory init --start-service
```

默认情况下，初始化会写入 `.agents/agent_memory/memory.yaml` 并在受管理的 `AGENTS.md` 区块中记录该路径。配置发现按以下顺序查找：

1. `AGENTS.md` 中的记忆配置指针
2. `memory.yaml`
3. `.memory/memory.yaml`
4. `.agents/agent_memory/memory.yaml`

如需将配置文件放在其他受支持路径，请使用 `--config`。建议将 `assets/memory.example.yaml` 作为共享示例提交，除非项目有意共享，否则请将真实的 `memory.yaml` 文件保留在本地。

## 智能体日常工作流

发现当前生效的配置：

```bash
agent-memory --agent memory discover
```

在开展依赖历史上下文的任务前先检索记忆：

```bash
agent-memory --agent memory search "release packaging qdrant ownership"
```

在获得有证据支撑的结论后添加持久记忆：

```bash
agent-memory --agent memory add \
  --content "Prefer repo truth over stale memory when answering code questions." \
  --type preference \
  --source-kind user \
  --source-ref "user instruction" \
  --keys "repo truth,stale memory,user preference" \
  --confidence 0.95
```

对待处理记录执行向量化：

```bash
agent-memory --agent service worker --once
```

默认输出面向人类阅读。智能体、脚本、测试与外部集成应传入 `--agent` 并解析 JSON，而不是抓取终端表格。

## 运行时模型

除非通过 `--root` 或 `memory_root` 另行指定，运行时状态均保存在项目根目录本地：

- `.memory/config.json` 保存规范化后的运行时配置。
- `.memory/service.json`、`.memory/service.lock` 与 `.memory/service.log` 用于跟踪常驻服务。
- `.memory/qdrant/<project>-<storage.instance_uuid>/` 存储本地 Qdrant 数据。
- `.memory/qdrant-server.json` 与 `.memory/qdrant-server.log` 用于跟踪由服务托管的 Qdrant 进程。

记录仅存在于所配置的向量数据库中，不维护实时 JSONL、SQLite 或临时文件数据库。新记录插入时状态为 `embedding_status: pending`，工作进程会依次将同一数据点更新为 `embedding`、`embedded` 或 `failed`。

Qdrant 仅由常驻 `agent-memory` 服务启动。如果配置的端点已被非本根目录服务派生出的 Qdrant 进程占用，启动将会直接失败，而不会静默复用错误的数据库。

## 服务与界面

启动或复用常驻服务：

```bash
agent-memory service start
agent-memory service status
```

列出本地 Agent Memory 进程：

```bash
agent-memory ps
```

通过 Agent Memory 网关打开本地 Qdrant 仪表盘：

```bash
agent-memory service ui start
```

返回的 URL 格式如下：

```text
http://127.0.0.1:19531/view/<root_hash>/dashboard
```

网关还支持挂载经由 SSH 显式端口转发的远程网关：

```bash
ssh -L 19532:127.0.0.1:19531 user@host
agent-memory gateway attach --name workbox --url http://127.0.0.1:19532 --token <token>
agent-memory gateway remotes
```

Agent Memory 不会自行创建 SSH 隧道，也不会发起来自远程主机的回调。

## 更新

在技能根目录执行每周版本检查：

```bash
scripts/install-agent-memory.sh --check-updates
```

二进制安装会通过替换 `bin/agent-memory` 并刷新发布包内的技能文件实现静默更新。源码安装不会静默重编译；由于 Cargo 重新编译可能耗时较长，脚本会指示智能体先向用户确认是否更新。

更新检查与发布包刷新不会覆盖目标仓库的 `memory.yaml`、`.memory/` 或 `.agents/agent_memory/` 配置。

## 发布

GitHub Releases 由 CI 根据版本标签自动构建生成：

```bash
git tag v0.1.0
git push origin v0.1.0
```

发布工作流会构建并上传以下产物：

- `agent-memory-darwin-arm64`
- `agent-memory-darwin-x64`
- `agent-memory-linux-x64`
- `agent-memory-windows-x64.exe`
- 对应的 `.sha256` 校验文件
- `agent-memory-skill.tar.gz`
- `agent-memory-skill.tar.gz.sha256`

技能发布包包含技能说明、安装脚本、Rust 源码、资源文件、参考文档与设计文档，不包含本地的 `memory.yaml`、`.memory/`、`.agents/` 或 `bin/` 运行时状态。

发布二进制文件使用本仓库的 Cargo release 配置，通过 `opt-level = "z"`、LTO、单代码生成单元、剥离符号与 `panic = "abort"` 优先压缩产物体积。

## 配置

默认本地 Ollama 向量化配置：

```yaml
embedding:
  provider: ollama
  model: qwen3-embedding:8b
  dim: 4096
  endpoint: http://localhost:11434
```

OpenAI 兼容向量化配置：

```yaml
embedding:
  provider: openai
  model: text-embedding-3-small
  dim: 1536
  endpoint: https://api.openai.com/v1/embeddings
```

对于 OpenAI 兼容服务商，请通过 `OPENAI_API_KEY` 等环境变量传递凭证，切勿在 `memory.yaml` 中保存 API Key。

完整配置契约请参阅 `references/configuration.md`。

## 卸载

移除某个项目的集成：

```bash
~/.codex/skills/agent-memory/scripts/uninstall-agent-memory.sh --project-root <repo>
```

卸载脚本仅移除由 Agent Memory 生成的精确受管理 AGENTS 区块。如果用户手动编辑过该标记区块，卸载时会保留原样不动。

## 多语言 README

zdoc 目前定位为一款免费工具，可将 GitHub README 翻译为多种语言并自动保持同步：

```text
https://www.zdoc.app/en/imoyakin/agent_memory
```

只要 zdoc 对本仓库持续免费，就将其作为公开的多语言 README 入口；如果未来引入付费要求或停止为本仓库提供服务，则保留英文 README 作为唯一真源，并改为通过仓库内管理的 Markdown 文件发布译文。
