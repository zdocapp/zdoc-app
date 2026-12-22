# Knolo

[![Sponsor](https://img.shields.io/badge/Sponsor-HiveForensics--AI-ea4aaa?logo=githubsponsors&logoColor=white)](https://github.com/sponsors/HiveForensics-AI)

Knolo 是供 AI Agent 相互共享知识的开放框架：将知识打包为可移植的 Knowledge Image，通过摘要固定版本，在本地挂载，并可证明所引用的内容。

一个 Agent 将知识打包进文件，另一个 Agent 在自己的机器上挂载该文件。摘要即固定标识（pin）。查询会返回回执 ID 与状态根，而回执文件保留在执行查询的机器上。这是一种完整性校验，并不代表某项主张已被证实。下一个 Agent 会对照其固定摘要核验所挂载的镜像。Knolo 既不调用模型，也不运行 Agent。简明指南请参阅[两个 Agent 共享知识](docs/guides/agents-sharing-knowledge.md)。

> **知识应当是一种可供检查、验证、迁移和运行的资产，而不是被锁在应用程序内部的不透明上下文。**

**V6 · KAR · V5 Knowledge Images · 兼容 V4 · 本地优先 · 确定性 · 可验证**

## 当前版本

当前代码树为 Knolo 6.2.0。V6 新增了 [KAR](docs/kar/README.md)：从 V5 Knowledge Image 与已提交证据图（Committed Evidence Graph）中确定性地检索最小证据集。6.1.0 新增了[可验证组合（verifiable composition）](docs/composition/README.md)。6.2.0 新增了 [Knolo Cortex](docs/cortex/README.md)：带可验证追踪链路的有界证据检索。宿主应用拥有并控制所有模型，验证通过并不意味着答案本身为真。词法检索、V5 镜像与 V4 包均保持不变。

```ts
import {
  createKarSession,
  evaluateKar,
  verifyKar,
  explainKarResult,
  createKarDossier,
  createKarCoverage,
} from '@knolo/core/kar';
```

根入口 `@knolo/core` 不会加载 KAR。`@knolo/core/experimental/kar` 在本周期内仍保留为兼容入口。`SATISFIED` 表示已满足声明的证据要求，并不意味着某项主张已被证实；`UNSATISFIED_EVIDENCE_REQUIREMENTS` 表示未满足这些要求，也不意味着该主张为假。

已发布的 `@knolo/core` 版本为 `6.2.7`，当前代码树中的核心包文件版本为 `6.2.7`。`6.2.1` 新增了可选的 `textQuery` 计划：保留的词项按整词匹配；不含 `textQuery` 的 EQL `SEARCH` 计划仍要求每个词项作为子串匹配，并按对象 ID 顺序返回。`@knolo/langchain`、`@knolo/llamaindex` 和 `create-knolo-app` 保持为 `6.2.1`。`@knolo/semantic-ollama` 版本为 `6.2.2`，依赖 `@knolo/core` `^6.0.0`。当前代码树中的 `@knolo/cli` 包文件版本为 `6.2.13`，依赖 `@knolo/core` `^6.2.3` 和 `@knolo/exchange` `^0.1.1`。CLI 在 npm 上的 `latest` 版本为 `6.2.13`。`6.2.10` 包含 `knolo persona`、`knolo ask` 和 `knolo compose`。`6.2.11` 新增了 `knolo receipt export`、`knolo receipt verify`、`knolo receipt cite` 和 `knolo outdated`。`@knolo/cli@6.2.8` 不包含 `ask.mjs` 和 `--category`，但包含 `knolo kite`、`knolo research verify` 和 `knolo exchange relay`。`@knolo/cli@6.2.7` 包含 `knolo kite`，不包含 `research verify` 或 relay。`@knolo/cli@6.2.5` 不包含 `knolo kite`。`@knolo/exchange` 在 npm 上的 `latest` 版本为 `0.1.3`，`@knolo/exchange@0.1.0` 不包含 relay。`@knolo/tools` 版本为 `0.2.5`，依赖 `@knolo/core` `^6.2.3`；`@knolo/tools@0.2.1` 不包含 KITE 评估或验证工具。当前代码树中的 `@knolo/mcp` 版本为 `0.2.6`，依赖 `@knolo/core` `^6.2.1` 和 `@knolo/tools` `^0.2.2`；MCP 在 npm 上的 `latest` 版本为 `0.2.6`；`@knolo/mcp@0.2.3` 不包含 KITE 工具。`@knolo/ai-sdk` 版本为 `0.1.3`，依赖 `@knolo/core` `^6.2.3` 和 `@knolo/tools` `^0.2.2`；`@knolo/ai-sdk@0.1.0` 不包含 KITE 宿主工具。`@knolo/box` 在 npm 上的 `latest` 版本为 `0.1.4` 并包含 `export`；`@knolo/box@0.1.1` 包含 `ensure-fresh` 但没有 `export` 命令。`@knolo/code` 版本为 `0.1.3`。`@knolo/reflex` 保持为 `0.2.2`。`@knolo/evidence-gate` 保持为 `0.1.2`。Rust 与 ICP canister 保持为 `5.5.1`。Rust 支持评估公开的 KAR V5 并重放 KITE 证书，但不实现 Cortex 或组合功能。当前代码树中的 Python 包版本为 `5.6.0`，支持评估与验证公开的 KAR V5 并重放 KITE 证书，但不实现包构建器、Cortex 或组合功能。ICP canister 不实现 KAR、Cortex 或组合功能。内置的合同、策略与运维 Domain Pack 均标记为 `review-required`。本地标签 `v6.0.0` 保留在 6.0.0 提交上，本地标签 `v6.1.0` 保留在 6.1.0 提交上。请勿重新发布这些版本。

当前代码树中的 `description` 字段已采用上述知识共享定位；在后续新版本发布前，npm 上仍会显示旧版简介。

可以从以下文档与示例开始：[KAR 指南](docs/kar/README.md)、[组合指南](docs/composition/README.md)、[Cortex 指南](docs/cortex/README.md)、[6.2.0 发布说明](docs/releases/v6.2.0.md)、[`examples/kar-v6`](examples/kar-v6/README.md)、[`examples/kar-coverage`](examples/kar-coverage/README.md)、[`examples/composition-v1`](examples/composition-v1/README.md) 以及 [`examples/cortex-v1`](examples/cortex-v1/README.md)。

## 时代机遇

下一代 AI 产品的竞争焦点在于知识层的质量与可信度。模型可能会迅速更迭，而真正持久的价值会沉淀在围绕模型的证据、策略、检索行为、运行时状态以及运维历史之中。

Knolo 为这一层提供了中立的基础设施基座：

- **可移植知识** —— 将知识库打包为自包含的 Knowledge Image，而非专有数据库的导出文件。
- **可验证状态** —— 每个 V5 镜像都具备确定性编码、域隔离 SHA-256 根哈希、有界区段与提交历史。
- **可追溯答案** —— 在检索与 Agent 执行全链路中保留来源、分块（chunk）、主张（claim）、引用与证据标识。
- **可复现行为** —— 借助确定性查询计划、回执、迁移记录与运行时诊断，让每一步结果都可检查。
- **可组合基础设施** —— 将存储、验证、检索、策略与 Agent 执行解耦，让产品可以按需采用。

这正是 Knolo 背后的核心战略判断：可信的知识运行时可以成为众多 AI 应用、Agent 与企业工作流共同依赖的基础设施。

## 为什么选择 Knolo

| 传统 AI 知识层 | Knolo |
| --- | --- |
| 请求时以不透明方式临时拼装上下文 | 可挂载、可检查的 Knowledge Image |
| 检索结果随隐藏索引与环境状态漂移 | 确定性的查询计划、根哈希与回执 |
| 生成完成后证据往往被丢弃 | 稳定标识与溯源信息始终可查询 |
| 数据与单一应用或厂商强耦合 | 带兼容迁移路径的可移植工件 |
| 产品上线后才事后补加审计 | 验证与有界校验是核心契约 |
| 运行时状态难以复现 | 不可变区段、提交、快照与诊断能力 |

Knolo 并不试图成为又一个模型提供商或聊天应用，而是为这些产品提供可以依托的知识与运行时基座。

## 现有能力

本仓库包含构建在 V5 Knowledge Image 基座之上的 V6 KAR 能力面，同时保留未改动的 V4 参考路径。

### Knowledge Images

V5 定义了最小可验证容器格式，包含：

- 支持基于代次恢复与活跃提交指针的双超级块（dual superblocks）；
- 不可变的对象段与事件段；
- 包含父提交、对象、事件、视图、模式（schema）、策略、运行时及序列根哈希的提交记录；
- 按区段记录的边界与摘要；
- 针对必填区段、偏移量、重叠、重复区段、整数溢出及摘要不匹配的故障关闭（fail-closed）校验；
- 对未知可选区段的前向兼容处理。

其产物是一个有界字节工件，可跨运行时挂载、检查、验证、复制与比对。V5 的 `stateRoot` 用于标识镜像，而 KAR 的 `knowledgeRoot` 是另一个不同的摘要。

### KAR

KAR 用于在声明的计划下，请求评估某个命题所需的最小适用证据集。支持、反对、限定条件、时间适用性与权威性均由该计划进行类型化约束。整个评估过程可重放；它不是基于排序的段落搜索，也不会取代 `query()`。

已提交证据图由可编辑的 CEG Source 编译而成，`compileCegSource()` 负责写出这些字节数据。编写相关的导入项位于 `@knolo/core/kar/authoring`。覆盖率报告会指明哪些已提供的证据要求得到了满足、哪些存在缺口以及哪些计划未能得出结论。完整演示请参阅 [`examples/kar-v6`](examples/kar-v6/README.md) 与 [`examples/kar-coverage`](examples/kar-coverage/README.md)，公开测试向量位于 [`conformance/kar/v1`](conformance/kar/v1/README.md) 与 [`conformance/kar/coverage-v1`](conformance/kar/coverage-v1/README.md)。

合同、策略与运维 Domain Pack 可以生成 CEG Source 提案，它们在 [`domains/v6-catalog.json`](domains/v6-catalog.json) 中的成熟度为 `review-required`。在将这些提案视为经验证的语义之前，仍需要人工审核。无论如何，KAR 始终只评估已经提交的证据图。

论文：[KAR-1: Frontier-Constrained Minimum Evidence Retrieval over Committed Knowledge Images](https://www.researchgate.net/publication/415581037_KAR-1_Frontier-Constrained_Minimum_Evidence_Retrieval_over_Committed_Knowledge_Images_Deterministic_Support_Opposition_Qualification_Temporal_and_Authority_Frontiers_with_Replayable_Evidence_Certifica)（预印本）。

### 确定性契约

Rust 与 TypeScript 共享核心字节与根哈希契约的黄金测试向量：

- 确定性 CBOR 编码；
- 域隔离的 `knolo:<domain>:v1` SHA-256 摘要；
- 对象根、事件根、提交根与状态根；
- 超级块选择与撕裂写（torn-write）恢复；
- 区段目录与摘要校验；
- 迁移回执。

### V4 迁移

现有的 V1–V4 工件仍保持可读。V4 工件可以先通过验证，再确定性地迁移为 V5 创世镜像（genesis image）。迁移过程会导入来源、分块、主张、Agent 与元数据，将旧版块标识符映射为稳定的证据标识，并生成包含源摘要、目标根哈希和标识映射表的回执。

### 只读运行时基座

当前的 V5 内核支持构建可信知识产品所需的底层原语：

- 内容寻址对象与不可变事件；
- 采用单写者并发模型的快照读取器；
- 有界 EQL 查询规划与确定性结果回执；
- 查询索引与历史记录；
- 策略评估、权限会话、签名信封与密钥轮换；
- 同步摘要、快进式交换、合并规划与重放；
- 具有宿主可控执行边界的持久化 Agent 运行；
- 运行时健康检查与诊断；
- 只读 Studio 管理快照契约 KIP-0026；
- 原生 Rust 验证与迁移基础能力。

事务、权限变更工作流、网络编排、模型推理以及 Studio UI/服务则是有意留作后续层次的能力。

## 简明架构

```text
Sources, claims, agents, metadata
                │
                ▼
       Build or migrate deterministically
                │
                ▼
       ┌──────────────────────────┐
       │     V5 Knowledge Image    │
       │ objects · events · commit │
       │ roots · policy · runtime  │
       └──────────────────────────┘
          │          │          │
          ▼          ▼          ▼
       Verify      Query     CEG Source
          │          │          │
          │          │          ▼
          │          │   Committed Evidence Graph
          │          │          │
          │          │          ▼
          │          │         KAR
          │          │          │
          └──────────┼──────────┘
                     ▼
          Agents, products, dossiers, and Studio
```

这一边界是有意设计的：Knolo 负责工件、标识、证据、根哈希、校验、确定性规划与有界运行时状态；宿主应用则负责网络通信、凭据、模型推理、外部副作用以及部署选择。

## 产品能力面

| 层级 | 职责 | 当前路径 |
| --- | --- | --- |
| 知识工件 | 可移植的来源、分块、主张、Agent、元数据、对象与事件 | `@knolo/core` |
| 验证 | 容器校验、根哈希、摘要、回执与恢复 | TypeScript 与 Rust |
| 检索 | 词法 V4 检索以及有界 V5 查询规划与索引 | `@knolo/core` |
| KAR | 在声明的计划下检索最小证据集 | `@knolo/core/kar` |
| CEG 编写 | 将 CEG Source 编译为已提交证据图 | `@knolo/core/kar/authoring` |
| Domain Packs | 标记为 `review-required` 的规则、词汇表与计划模板 | `domains/` |
| Agent 边界 | 持久化运行、证据感知上下文、策略与权限原语 | `@knolo/core` |
| Evidence Gate | 主张级别的支持、冲突、弃权与离线证书检查 | `@knolo/evidence-gate` |
| 运维 | 健康检查、诊断、Studio 快照、同步、合并与重放 | `@knolo/core` 与 `@knolo/cli` |
| 应用集成 | LangChain、LlamaIndex、Python、ICP 与脚手架工作区路径 | `examples/`、`packages/` |
| 行为包 | 确定性的作用域规程、约束、上下文选择与回执 | `@knolo/reflex` |

## 快速开始

### 创建兼容应用

```bash
npx create-knolo-app my-knowledge-app
cd my-knowledge-app
npm install
npm run dev
```

脚手架工作区为应用提供了兼容 V4 的检索路径，同时保留了渐进采用 V5 工件的空间。

### 检查并验证 V5 镜像

```bash
npm run knolo -- v5 info ./dist/knowledge.v5
npm run knolo -- v5 health ./dist/knowledge.v5
npm run knolo -- v5 studio ./dist/knowledge.v5
```

### 发现并安装 Hub 包

CLI 可以从生产环境的 Hub 发现已发布的包，并仅在校验通过其清单（manifest）、Blob 字节、摘要、大小以及本地 V4/V5 Knowledge Image 结构后才会执行安装：

```bash
npm install -g @knolo/cli
knolo search "refund policy"
knolo info acme/refund-policy
knolo add acme/refund-policy@1.2.0
knolo ask "what is the refund window?" --model llama3.2
```

`knolo search` 按以下规则读取包列表；`knolo skill list` 与 `knolo skill search` 对技能列表采用相同规则。技能搜索在本机过滤合并后的目录，不会向远端发送查询词。

每次分页读取 GET /api/v1/packs，每次请求均携带 limit=100 及相同的筛选条件。当响应包含 nextCursor 时，下一次请求将该值作为 cursor 发送。当 nextCursor 缺失、为 null 或为空字符串时停止读取。若注册表省略了 nextCursor，则返回该单次响应。最多读取 100 页；更长的目录会报错退出，且不会打印不完整列表。遇到 400 invalid_cursor 时也是如此，请重试命令。cursor 仅在筛选条件与排序方式与生成该游标的请求一致时才有效。

每次分页读取 GET /api/v1/skills，每次请求均携带 limit=100 及相同的筛选条件。当响应包含 nextCursor 时，下一次请求将该值作为 cursor 发送。当 nextCursor 缺失、为 null 或为空字符串时停止读取。若注册表省略了 nextCursor，则返回该单次响应。最多读取 100 页；更长的目录会报错退出，且不会打印不完整列表。遇到 400 invalid_cursor 时也是如此，请重试命令。cursor 仅在筛选条件与排序方式与生成该游标的请求一致时才有效。

`knolo ask` 会基于 Hub 摘录为模型提供依据。所用模型即你本机已在运行的推理引擎：默认使用位于 `http://127.0.0.1:11434/v1` 的 Ollama，或通过 `KNOLO_MODEL_BASE_URL` 指定的任意 OpenAI 兼容端点（包括 `https://api.x.ai/v1` 等云网关）。模型密钥保存在 `KNOLO_MODEL_API_KEY` 中，不会发送到 Hub。传入 `--evidence` 将打印引用的摘录并跳过模型调用。

安装采用内容寻址并记录在 `knolo.lock.json` 中。测试本地或合作伙伴 Hub 时，可使用 `KNOLO_HUB_URL` 或 `--registry`。

Hub 写入 API 接受控制台签发的 `kno_…` 令牌，且必须携带 `Authorization: Bearer kno_…` 请求头。`knolo login` 会在本地保存原始密钥；仅在 https://hub.knolo.dev/dashboard/tokens 签发令牌时需要 GitHub 登录。`knolo publish` 使用该令牌向 Hub 申请公开 Blob 的 PUT 授权，将字节上传至授权 URL（绝不携带 `kno_…` 令牌），然后用公开的包 URL 完成发布。请勿在 CLI 中设置 `PACKS_READ_WRITE_TOKEN` —— 那是 Hub 的存储密钥。

```bash
knolo login --token kno_…
knolo publish ./dist/knowledge.knolo --slug refund-policy \
  --version 1.2.0 --license Apache-2.0
knolo yank acme/refund-policy@1.2.0
```

CLI 使用路径名 `sha256/<64-lowercase-hex>.knolo`。由于 Hub 验证必须能够拉取工件，因此会拒绝私有 Blob 主机。CLI 绝不会将 `kno_…` 令牌发送给 Blob，也绝不会将其包含在查询字符串、Cookie 或包字节中。返回 401 通常意味着缺少 `Bearer` 前缀或令牌已被吊销，而非 Hub 需要 GitHub 浏览器会话。可使用以下命令对已存储的凭据进行冒烟测试：

```bash
curl -sS -H "Authorization: Bearer kno_…" \
  -H "Accept: application/json" \
  https://hub.knolo.dev/api/v1/account
```

`POST /api/v1/tokens` 不是 CLI 登录端点，仅用于控制台/会话令牌签发。

### 通过 MCP 提供已固定的镜像

[`@knolo/mcp`](packages/mcp/README.md) 是面向已固定 V5 Knowledge Image 的只读 stdio MCP 服务器。按 [llms-install.md](packages/mcp/llms-install.md) 中的步骤固定镜像并编写 `knolo-mcp.json`，然后将其注册到 Claude Code：

```bash
claude mcp add knolo -- npx -y @knolo/mcp@0.2.6 --config /absolute/knolo-mcp.json
```

运行 `claude mcp list` 即可查看该服务器。Claude Desktop、Cursor、VS Code 及其他客户端的配置方法请参阅 [MCP 包指南](packages/mcp/README.md#clients)。

### 直接使用 V5 内核

```ts
import {
  migrateV4ToV5,
  mountKnowledgeImageV5,
  verifyKnowledgeImageV5,
} from '@knolo/core';

const { image, receipt } = await migrateV4ToV5(v4Bytes);
const verification = verifyKnowledgeImageV5(image);
const mounted = mountKnowledgeImageV5(image);

console.log({
  verified: verification.valid,
  stateRoot: mounted.commit.stateRoot,
  migratedFrom: receipt.sourceDigest,
});
```

V5 API 为增量扩展，现有的 V4 检索 API 与行为仍作为普通搜索的默认兼容路径。

### 使用 KAR 评估已提交证据图

在代码检出目录中执行：

```bash
npm run build --workspace @knolo/core
node examples/kar-v6/run.mjs
```

`knolo kar demo` 会运行同一脚本，`knolo kar conformance` 用于校验公开测试向量。[KAR 快速开始](docs/kar/quickstart.md) 介绍了会话、证据档案与验证流程。

### 使用 Reflex 添加确定性行为

[`@knolo/reflex`](packages/reflex/README.md) 是一个独立的公开包，用于在 `@knolo/core` 之上构建并运行可验证的行为包。Reflex 包包含带作用域的原子（atoms）、规程（procedures）、约束与可渲染包（bundles）。在运行时，Reflex 会为请求选择有界上下文，并返回包含所选 ID、根哈希与 token 计量的回执。模型推理仍由宿主应用全权控制。

```bash
npm install @knolo/reflex @knolo/core
```

```ts
import { openReflexSessionV1, selectReflexContextV1 } from '@knolo/reflex';

const session = await openReflexSessionV1(packBytes, {
  namespace: 'support',
});
const selection = selectReflexContextV1(session, 'account recovery provider');

if (selection.disposition === 'ready') {
  // Give selection.context to the model and retain selection.receipt.
}
```

该包独立采用 `0.2.0` 版本号，兼容 `@knolo/core` `^6.0.0`，并内置面向本地 Ollama 服务器的可选适配器。有关 CLI、验证、评估、优化、蒸馏与安全细节，请参阅 [Reflex 包指南](packages/reflex/README.md)。

当前的 Reflex 0.2 开发线新增了冻结教师溯源（frozen teacher provenance）、行为签名聚类（behavior-signature clusters）、校准 MRS 选择、离线帕累托前沿（Pareto frontiers）以及划分感知（split-aware）基准测试框架。在更大规模的冻结评估集、一致性审查与发布门禁完成之前，这些新增特性仍处于实验阶段。

## 信任模型与工程验证

Knolo 的信任模型体现在可执行契约而非营销话术中。可在本地运行仓库校验：

```bash
npm ci
npm run release:check
npm test
npm run trustbench:test
cargo test --manifest-path packages/core-rust/Cargo.toml
```

发布检查覆盖 TypeScript 构建与测试、CLI 兼容性、Rust 测试、一致性夹具、文档格式化以及 V5 验证路径。跨运行时测试夹具维护在 [`conformance/v5`](conformance/v5/README.md) 下。

数据损坏被视为常规测试工况：截断、非法偏移量、重叠或重复区段、格式错误的必填区段、非法代次、超限声明以及摘要不匹配都必须故障关闭（fail-closed）；未知可选区段则予以接受以保持前向兼容。

## 面向多运行时构建

| 运行时 | 角色 |
| --- | --- |
| TypeScript | V4 参考实现以及完整的 V5 基座 API |
| Rust | 原生 V5 字节契约、验证、迁移及未来嵌入式内核 |
| Python | 只读 V5 验证/查询、公开 KAR V5 以及 KITE 证书重放 |
| Internet Computer | 带同步 Rust 模板的传统兼容配置 |
| LangChain / LlamaIndex | 便于应用接入的适配器示例 |
| CLI | 面向人工与自动化的工件检查和诊断入口 |

架构保持宿主中立：无论外围使用何种模型、编排框架、部署目标或 UI，Agent 都可以将 Knolo 用作其知识基座。

## 适用团队

Knolo 面向正在构建以下系统的团队：

- 每个回答都需要证据与溯源的企业级知识系统；
- 数据必须保持可移植的私有化、端侧、边缘或离线 AI；
- 需要持久化状态、且不愿将控制权让渡给托管黑盒的 Agent 运行时；
- 要求确定性导出、验证与迁移记录的受监管工作流；
- 希望在多个应用和运行时之间共享同一份知识资产的多产品平台；
- 差异化优势建立在可信度（而不仅是模型输出）之上的 AI 基础设施产品。

## 路线图

当前活跃的路线图维护在 [`docs/ROADMAP.md`](docs/ROADMAP.md)。

### 已交付基础能力

- V5 容器、根哈希、确定性编码与故障关闭校验；
- 带确定性回执的 V1–V4 迁移；
- Rust/TypeScript 共享一致性测试向量；
- 只读检索、索引、历史记录、策略、权限、密钥轮换、同步、合并、重放与持久化运行；
- 运行时诊断与 KIP-0026 Studio 快照；
- CLI 检查、健康状态与 Studio 管理命令；
- 完整保留的 V4 兼容性；
- KAR 评估、解释、验证、证据档案（Evidence Dossiers）与证据覆盖率报告；
- CEG Source 编译与公开 KAR 一致性测试向量；
- 离线组合记录、有界摘录与 Ed25519 证明信封；
- 成熟度为 `review-required` 的合同、策略与运维 Domain Pack。

### 后续规划

- 发布 `6.1.0` 并运行注册表冒烟测试；
- 在将 Domain Pack 视为已验证前完成人工审核；
- 为仍停留在 `5.5.1` 的 ICP canister 补齐 KAR 支持；
- 面向模型提供商与外部工具的宿主侧扩展。

V5 仍然是可移植镜像与验证层，V6 在该层之上新增了 KAR。Domain Pack 提取本身并不是经过验证的自动语义层。

## 文档索引

- [文档总目录](docs/README.md)
- [KAR](docs/kar/README.md)
- [KAR 快速开始](docs/kar/quickstart.md)
- [Knolo 6.2.0 发布说明](docs/releases/v6.2.0.md)
- [Knolo 6.1.0 发布说明](docs/releases/v6.1.0.md)
- [Cortex](docs/cortex/README.md)
- [Knolo 6.0.0 发布说明](docs/releases/v6.0.0.md)
- [组合（Composition）](docs/composition/README.md)
- [V5 路线图](docs/ROADMAP.md)
- [V5 发布指南](docs/RELEASE.md)
- [VQF-1 格式冻结边界](docs/VQF1_FORMAT_FREEZE.md)
- [VQF-1 词法状态](docs/VQF1_LEXICAL_STATUS.md)
- [VQF-1 后续阶段交接](docs/VQF1_NEXT_PHASES.md)
- [V5 规范索引](spec/README.md)
- [TypeScript 核心库](packages/core/README.md)
- [CLI](packages/cli/README.md)
- [Rust 内核](packages/core-rust/README.md)
- [一致性测试夹具](conformance/README.md)
- [示例](examples/langchain-basic/README.md)
- [架构与设计资料](docs/README.md)

## 仓库结构

```text
packages/core/       TypeScript runtime, including `@knolo/core/kar`, `@knolo/core/composition`, and `@knolo/core/cortex`
packages/core-rust/  Native Rust V5 kernel and verifier (5.5.1), including public KAR V5 evaluate/verify. No Cortex, authoring, coverage, or composition
packages/cli/        Knolo command-line interface, including `knolo kar`, `knolo compose`, and `knolo cortex`
packages/core-python/ Python V5 verifier/query package (5.6.0), including public KAR V5 evaluate/verify and KITE certificate replay. No pack builder, Cortex, or composition
packages/icp-canister/ Internet Computer compatibility package (5.5.1, no KAR or Cortex)
packages/mcp/        `@knolo/mcp` read-only stdio MCP server for a pinned Knowledge Image (0.2.6)
packages/reflex/     `@knolo/reflex` verifiable behavior packs (0.2.2)
domains/             Review-required Domain Packs
examples/kar-v6/     Redistributable KAR demos
examples/cortex-v1/  Cortex find / abstain / verify demo
examples/            Framework and product integration examples
spec/                KIP contracts, including KAR-1
conformance/kar/v1/  Public KAR vectors
conformance/kar/coverage-v1/  Evidence coverage vectors
conformance/composition/v1/  Composition and attestation vectors
conformance/cortex/v1/  Cortex trace vectors
conformance/         Cross-runtime fixtures and acceptance tests
docs/kar/            KAR, CEG, dossiers, and the V6 release notes
docs/composition/    Offline composition and attestation
docs/cortex/         Knolo Cortex reasoned evidence retrieval
```

## 状态与贡献

Knolo 6.2.0 是本仓库当前的产品主线。V5 Knowledge Image 仍是证据容器，V4 检索仍是普通搜索的兼容路径。KAR 语义保持为 `kar-1-research-1`。组合功能引用这些工件而不改变其根哈希；Cortex 在其之上执行检索同样不改变其根哈希。在人工验证完成前，Domain Pack 始终处于需审核状态（review-required）。

在提交变更前，请先阅读 [CONTRIBUTING.md](CONTRIBUTING.md)，然后运行相关的包测试以及 `npm run release:check`。涉及字节格式、摘要域、标识规则或必填区段的改动必须同步更新规范文本与跨运行时测试夹具。

## 赞助 Knolo

Knolo 基于 Apache-2.0 协议开源，由 Hive Forensics AI Inc. Corp R&D 构建。赞助资金将用于持续维护、安全修复、Knolo Hub 与文档建设。

通过 GitHub Sponsors 赞助：https://github.com/sponsors/HiveForensics-AI

赞助档位：

- 支持者（Supporter），每月 $5
- 资助者（Backer），每月 $25：在本 README 中署名致谢
- 企业赞助（Company），每月 $250：在 knolo.dev 与本 README 中展示您的 Logo
- 合作伙伴（Partner），每月 $1,000：展示 Logo 并享有 Issue 优先分流（赞助方的 Issue 会优先处理；这并不构成交付特定功能的承诺）

### 赞助方

合作伙伴：（在此展示您的 Logo）

企业赞助：（在此展示您的 Logo）

资助者：（在此展示您的名字）

## 许可证

请参阅 [`LICENSE`](LICENSE)。
