<div align="center">

<img src="web/public/logo.svg" width="84" alt="ARTEX logo" />

# ARTEX

**留痕可溯的自主渗透测试。**


自托管多智能体攻防安全平台。由规划器探索路径、执行器运行真实工具，每条发现均与能够证实它的资产和 HTTP 流量严格绑定。

[![Release](https://badgen.net/github/release/BaaRai/ARTEX?label=release&color=6b34db)](https://github.com/BaaRai/ARTEX/releases)
[![License](https://img.shields.io/github/license/BaaRai/ARTEX?color=6b34db)](LICENSE)
[![X](web/public/x-badge.svg)](https://x.com/racem_m3lm)
[![CI](https://github.com/BaaRai/ARTEX/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/BaaRai/ARTEX/actions/workflows/ci.yml)
[![Go](https://img.shields.io/github/go-mod/go-version/BaaRai/ARTEX?color=6b34db)](go.mod)
[![Discord](https://img.shields.io/badge/Discord-join%20the%20server-5865F2?logo=discord&logoColor=white)](https://discord.gg/VKyvMTcgXh)

[快速开始](#quick-start) · [安装指南](INSTALL.md) · [界面截图](#screenshots) · [工作原理](#how-it-works) · [安装方式](#installation) · [配置说明](#configuration) · [安全策略](SECURITY.md)

[![Join us on Discord](https://img.shields.io/badge/JOIN%20US%20ON-DISCORD-5865F2?style=for-the-badge&logo=discord&logoColor=white)](https://discord.gg/VKyvMTcgXh) [![Follow me on X](web/public/x-badge-big.svg)](https://x.com/racem_m3lm)

</div>

---

ARTEX 是一个自托管、由 LLM 驱动的渗透测试平台。它不是扫描器外面套的一层对话壳：规划器将目标拆解为意图，执行器调用真实工具来落地执行，结果写回**两张相互关联的图谱**：一张记录你对目标的认知，一张记录测试推进的进度。每条发现都可以附带捕获到的请求与响应作为凭据，而每次自主操作都会经过范围规则、审批闸门与预算控制。

- **持续探索，而非空谈。** 目标拆解、意图派发、执行器运行与结果写回形成闭环，不断推进直至目标被证实。
- **双图联动，一条审计链。** 全局共享的资产图谱回答*存在什么*；按任务隔离的探索图谱回答*尝试了什么、产出了什么以及为什么*。两者通过锚点关联。
- **结论有据可查。** 录制型 MITM 代理与浏览器扩展共同捕获真实流量；发现、证据引用和复测均绑定到确切的请求与响应。
- **自主可控，随时刹车。** 支持人工介入审批、argv 前缀规则、范围/拒绝闸门、token 与轮次预算、目标噪声节流器，以及针对工具输出的提示词注入防护封装。
- **自托管且模型无关。** 单个内嵌 Next.js 界面的 Go 二进制文件、PostgreSQL 数据库，支持自备 Anthropic/OpenAI 兼容接口或本地 Ollama。

---

> **首次安装 ARTEX？** [INSTALL.md](INSTALL.md) 提供了三条命令完成 Docker 部署的步骤、使用初始化令牌首次登录的说明，以及最常见安装错误的修复方法。

## 快速开始

```bash
git clone https://github.com/BaaRai/ARTEX.git
cd ARTEX
cp .env.example .env            # set POSTGRES_PASSWORD, ARTEX_RUNNER_TOKEN (and optionally an LLM key)
docker compose build artex artex-runner
docker compose --profile build-only build artex-worker artex-egress-proxy
docker compose up -d            # starts PostgreSQL, the panel and the runner
```

`artex-worker` 和 `artex-egress-proxy` 镜像属于仅构建（build-only）服务：runner 会通过 Docker socket 按任务实例化它们，普通的 `docker compose up -d --build` 并不会构建这两个镜像，因此全新安装后的首个任务会报错 `No such image: artex-egress-proxy:local` (#900)。

打开 **http://localhost:8787** 即可访问。首次访问时，`/setup` 页面会要求输入启动时打印的一次性初始化令牌：

```bash
docker compose logs artex | grep "Setup token"
```

> **在 Windows 或 macOS 的 Docker Desktop 上**，需要叠加 Desktop 覆盖配置以保证智能体隔离机制正常工作：先运行上述两条构建命令，再使用 `docker compose -f docker-compose.yml -f docker-compose.desktop.yml up -d` 启动。若不加此覆盖文件，`artex` 容器会在隔离自检阶段反复崩溃重启。详见 [Windows 与 macOS 上的 Docker Desktop](#docker-desktop-on-windows-and-macos)。

> 多架构发行镜像（`linux/amd64`、`linux/arm64`）已发布至 GitHub Container Registry 的 `ghcr.io/baarai/artex`；`0.7.1` 及之后版本支持匿名拉取。拉取预构建镜像以及其他所有安装路径（安装脚本、二进制文件、源码构建、发行压缩包），请参阅 [安装方式](#installation)。

---

## 多供应商执行器轮转

在 **System → LLM** 中配置所需使用的模型配置档。在 **System → Settings** 中，于启动任务前将并发执行器数量设为至少 **2**（该数值对随后启动的任务生效）。在 **System → Agents → Worker** 中保持模型为跟随任务设置；固定指定的 Worker 模型优先级高于轮转。

创建任务时，在 **LLM config chain** 中同时选中多个配置档、排好顺序，并勾选 **Enable multi-LLM worker rotation**。对于已有任务，可打开其 LLM 配置控件，修改开关或配置档顺序并保存。

轮转会按 A、B、A、B 的顺序依次分配连续的执行器意图，不受完成先后顺序影响。不同意图可以在不同供应商上并发运行；除非发生故障转移，每个意图都会沿用其分得的供应商。规划器及其他未绑定角色继续使用任务当前的配置档。关闭轮转后会恢复按顺序进行的任务级故障转移。被排除的供应商会被跳过，因此原本绑定到已耗尽配置档的意图会回退到任务当前配置档，而不会反复重试；轮转仍会循环遍历整个列表，不会围绕失效供应商重新均衡。保存配置链会重置其失败状态。上述变更不会中断进行中的调用。服务器重启后轮转游标会重新开始，保存配置链不会重置游标；配置档顺序和开关状态会持久保存。

任务创建接口和 `PUT /api/tasks/{id}/llm` 接口在接收有序的 `llm_profile_ids` 时支持同时传入 `llm_rotate: true`。更新时若省略 `llm_rotate`，则保留原有取值。

## 界面截图

| 任务列表 | 发现列表 |
| :---: | :---: |
| ![任务列表](screenshots/tasks.png) | ![发现列表](screenshots/findings.png) |

| 任务执行：会话与工具调用 | 探索图谱 |
| :---: | :---: |
| ![任务执行](screenshots/sessions.png) | ![探索图谱](screenshots/graph.png) |

| 资产覆盖率图谱 | 流量录制 |
| :---: | :---: |
| ![资产覆盖率图谱](screenshots/assets_test.png) | ![流量录制](screenshots/traffic.png) |

| 人工介入对话 | 拦截审批 |
| :---: | :---: |
| ![人工介入对话](screenshots/chat.png) | ![拦截审批](screenshots/intercept.png) |

<details>
<summary>更多截图（资产、智能体、LLM、日志）</summary>

| 资产管理 | 智能体管理 |
| :---: | :---: |
| ![资产管理](screenshots/assets.png) | ![智能体管理](screenshots/agents.png) |

| LLM 配置 | 后端日志 |
| :---: | :---: |
| ![LLM 配置](screenshots/llm.png) | ![后端日志](screenshots/logs.png) |

</details>

---

## 工作原理

### 双图谱架构：探索图谱 + 资产图谱

ARTEX 将*测试目标是什么*与*测试推进到哪一步*拆分到两张独立图谱中，并通过锚点将二者关联起来：

- **资产图谱（跨任务共享）。** 按公司归属统一维护 `root_domain / subdomain / ip / service / app / endpoint` 的单一事实源。父子关系与去重键均由程序计算，智能体仅提交原始观测结果。
- **探索图谱（按任务隔离）。** 记录任务的推理与推进过程：`goal / intent / fact / finding / hint` 节点通过 `spawns / derived_from / yields / proves` 边连接成血缘链条。
- **通过锚点关联。** `exploration_anchors(node_id, asset_id)` 将意图、事实和发现绑定到具体资产：清晰呈现某一方向触及了哪些资产，以及哪些意图测试过某一资产。这也是**资产测试覆盖率**和覆盖率图谱的数据基础。

```mermaid
flowchart LR
  subgraph EG["Exploration graph (per-task · advance chain)"]
    direction TB
    G["goal"]
    I1["intent A"]
    F1["fact"]
    I2["intent B"]
    FD["finding (vulnerability)"]
    G -->|spawns| I1
    I1 -->|yields| F1
    F1 -->|derived_from| I2
    I2 -->|proves| FD
  end
  subgraph AG["Asset graph (globally shared · source of truth)"]
    direction TB
    RD["root_domain"]
    SD["subdomain"]
    SV["service"]
    EP["endpoint"]
    RD --> SD --> SV --> EP
  end
  I1 -. anchor .-> SD
  F1 -. anchor .-> SV
  I2 -. anchor .-> EP
  FD -. anchor .-> EP
```

**规划器（planner）**读取探索图谱、评估目标状态，仅在存在尚未覆盖的方向时派发意图；**执行器（worker）**认领单个意图并执行，将资产、事实和发现写回两张图谱后即结束。

### 引擎闭环

引擎采用事件驱动机制：任何图谱变更都会唤醒规划器，执行器认领并执行意图，结果写回后触发下一轮循环，直至 `prove_goal` 结束任务。

```mermaid
sequenceDiagram
  autonumber
  participant EV as graph-change debounce
  participant P as planner
  participant FR as frontier intent queue
  participant W as worker
  participant PX as recording proxy
  participant DB as dual graphs + activity

  EV-->>P: wake up
  P->>DB: read situation (graph_overview prefetch + coverage/scope)
  P->>FR: dispatch 0..N intents (with asset_ids)
  Note over P,FR: most wake-ups dispatch 0 (no new direction means done)
  W->>FR: claimNext claims one intent
  W->>DB: fetch the raw assets of the intent's asset_ids
  W->>PX: real tool execution (Kali / Bash / HTTP)
  PX-->>W: response (fully traced + CA verified)
  W->>DB: write back fact / asset / finding + per-step activity
  DB-->>EV: graph change
  EV-->>P: wake again (closed loop)
```

### 持久化攻击链与共享执行器记忆

真实的攻击链往往包含多个有序步骤（发现注入点 → 获取凭证 → 横向移动）。规划器会为每个任务维护一份**跨唤醒持久保留的待办清单（todolist）**：攻击链只需记录一次，随后仅当前置条件被事实满足时才会派发下一步。

执行器还可以**检索彼此的执行轨迹**（`search_all_worker_traces`、`list_worker_traces`、`get_worker_trace`）。那些尚未沉淀为正式事实的观测信息（如报错信息、响应片段、隐藏参数）仍可被后续执行器复用，同时每个执行器依然被严格限制在自己认领的意图范围内。

---

## 核心功能

### 以证据为本，而非聊天记录

- **录制型 MITM 代理**（`:8788`）内置自生成 CA：每次 Bash/HTTP 工具调用都会被追踪，请求与响应证据可直接绑定至发现。在沙箱模式下，执行器经代理发出的 HTTP(S) 流量同样会被录制：任务的出口代理会先按任务范围校验每个请求，再将其转交给录制代理（详见 [docs/SANDBOX.md](docs/SANDBOX.md#traffic-capture-of-worker-commands)）。
- **浏览器扩展**（`extension/`）适配需要认证的目标：只需登录一次（支持验证码、邮箱 OTP、双因素认证），捕获会话后，请求与响应便会汇入同一个流量存储库。

  <details>
  <summary>使用流量捕获扩展</summary>

  - 从 `extension/` 加载已解压的扩展（Chrome/Edge：开发者模式 → 加载已解压的扩展程序）；
  - 在弹窗中填写你的 ARTEX 地址和令牌，然后在当前浏览的标签页点击 **Start capture**；
  - 正常浏览目标站点；文本类请求与响应会以认证方式批量上报至 `POST /api/traffic/ingest`。二进制正文（图片、字体）会被跳过，正文在 256 KiB 处截断，每批最多 50 条；
  - 完成后点击 **Stop**。所有数据均保留在你的本地流量存储中。

  </details>
- **可选的实时共享浏览器与人工接管**（Function → Browser）：默认关闭（每次智能体运行都会启动各自私有的无头浏览器）。可通过 `-shared-browser` 或 `ARTEX_SHARED_BROWSER=true` 开启，以便实时查看浏览器并在遇到 CAPTCHA、邮箱/短信验证码、2FA 或登录流程时人工介入。系统不会启用任何反检测伪装标志（如 `AutomationControlled` 或重写 `HeadlessChrome` User-Agent）：当出现人工验证挑战时，操作类工具会被拒绝，智能体通过 `ask_operator` 移交控制权；点击 **Take over** 并在画面中完成验证，再点击 **Hand back**，智能体即可在同一标签页中继续执行（空闲的接管锁或 `ask_operator` 挂起会在 `-shared-browser-lock-timeout` / `ARTEX_SHARED_BROWSER_LOCK_TIMEOUT` 到期后自动释放，默认 `15m`）。共享浏览器默认以无头模式运行。若需要操作员完成必须使用真实浏览器窗口的交互式登录（MFA、SSO、WebAuthn、反自动化组件），请以 `-shared-browser-headed` 或 `ARTEX_BROWSER_HEADED=true` 启动 ARTEX，并在服务器宿主机上提供 `DISPLAY`（挂载 X socket，或使用 Xvfb + VNC/noVNC sidecar）。有头模式下若 `DISPLAY` 为空，会在启动时直接失败，而不会回退到无头模式。原生窗口不在 ARTEX 的接管保持范围内：在该窗口中的输入不会续期接管保持，Hand back 也不会关闭该窗口。若要求智能体在原生窗口交互期间保持暂停，请使用网页端的 Take over 控制。浏览器配置按任务或对话会话隔离在 `<data>/browser-profiles/<scope>` 下；在 Unix 上，CDP 通过 `--remote-debugging-pipe` 隔离在按次运行签发令牌鉴权的服务端代理之后，防止智能体 `Bash` 直接操控 Chromium；流量捕获仅信任 ARTEX 录制 CA 的 SPKI 指纹固定，而非直接禁用证书校验。残余风险：由于 Playwright MCP 与智能体 `Bash` 运行在同一执行器 UID 下，运行期间同 UID 的智能体进程可以读取 Playwright MCP `--cdp-endpoint` 参数中的单次令牌；但运行一结束令牌即刻吊销，Chromium 在 Unix 上不绑定任何 TCP 端口，且服务端 CDP 代理会在每个 HTTP 请求和 WebSocket 消息上强制校验操作员挂起状态与有效租约，因此无法绕过人工接管。已知限制：在 Linux 上，共享浏览器与 Playwright MCP、`playwright-cli` 一样，需以 `--no-sandbox` 运行 Chromium。镜像中不含 setuid 沙箱辅助程序（setuid 位已被剥离且面板以 `no-new-privileges` 运行），Docker 默认的 seccomp 配置也未向执行器提供 user namespace。因此渲染器漏洞仅由容器与执行器 UID 隔离，而该 UID 可读取所有任务的记录与工作区：请仅打开你愿意暴露在此边界内的页面，并保持镜像随 Chromium 安全更新及时升级。
- **可验证发现**：每条发现均带有 POE 等级、验证状态和备注；仅当存在绑定的证明/响应以及逐字证据引用支撑时，发现才会标记为 `verified`。在执行引用比对前会对 gzip/deflate 正文进行解码。发现列表支持批量更新状态，报告与导出结果会在状态旁一并展示每条发现的证明强度。
- **流量重放**：打开任意捕获的交互记录，即可在流量详情页重放已录制的请求（包括方法、URL、请求头与已存储正文）；当仅加载了正文预览时，重放功能保持禁用。
- **漏洞复测闭环**：专用的 `retester` 智能体可根据可选的修复版本或条件重新验证发现，记录 `Still reproducible / Fixed / Cannot confirm`，并可自动将发现流转为 `Fixed`。原始证据与报告均完整保留。
- **报告与导出**：支持发现、证据及任务归档导出，流量快照在落盘时保持静态加密。

### 严密管控，不拖慢节奏

- **拦截闸门**：每次工具调用均可要求人工审批，规则支持 `string`、`regex` 或 **argv 前缀**。
  argv 规则是一个包含 1 至 8 个 token 的 JSON 数组（仅限 Bash，例如 `["git","push"]`）；仅当单条简单命令解析后的前缀与模式完全一致时才匹配。管道、命令列表、重定向、前缀赋值、子 shell、后台作业、包装程序以及命令/参数替换均不会匹配；标志参数在设计上会被忽略（`["git","push"]` 可覆盖 `git push --force`，但 `git -C /repo push` 不会匹配任何规则）。每次审批都会记录决策主体：`human`、`rule`、`model`、`system` 或 `turbo`。
- **范围与目标闸门**：范围行定义了覆盖率的分母；声明范围之外的资产不会被探索。目标闸门（当任务关联了公司或资产规则时默认开启，否则关闭；可在创建时或任务概览页设置）能够拒绝未经批准的声明目标。它约束的是工具调用所声明的目标，而非沙箱执行器的底层 socket（后者由沙箱出口白名单控制）。每次开关切换都会连同操作员、客户端地址以及变更前后设置一并记录到任务活动历史中。
- **Turbo 模式**：按任务控制的开关，默认关闭，可在创建时或任务概览页调整。开启后，该任务的审批请求（目标审批与拦截审批）会自动放行，无需等待操作员点击。每次自动放行都会走与人工点击相同的决策路径，并记录为 `decided_by: turbo`；目标审批会像人工点击一样为该任务固定对应地址，但不会创建任何规则或豁免。
  Turbo 并非目标闸门开关：目标闸门依然生效，被拦截或拒绝规则否决的目标与调用仍会被拒绝，沙箱出口、平台豁免及其他所有网络控制均保持不变。Turbo 仅在 Task Scope 条目落入操作员已批准范围内时才会自动批准：已批准域名的子域名、已批准网段内的地址或网段，或操作员已授权的公司。智能体请求的其他任何内容仍会等待操作员审批，因为智能体会读取目标控制的内容，绝不能自行扩大评估范围。有两类请求仍会等待操作员审批：命中或可能命中拒绝规则的命令审批（询问代表或优先于拒绝规则），以及针对持久化变更（自定义工具、MCP 服务器、技能）的内置审批。关闭 Turbo 后会停止后续自动决策；已记录的决策及其固定地址在被撤销前依然有效。每次开关切换同样会像闸门切换一样记入任务活动历史。
- **预算控制**：`ARTEX_TASK_BUDGET_TOKENS` / `ARTEX_TASK_BUDGET_TURNS` 用于限制整个任务（规划器与执行器）的总开销；`ARTEX_INTENT_BUDGET_TOKENS` / `ARTEX_INTENT_BUDGET_TURNS` 用于限制单次执行器运行。接近上限时任务会进入强制收尾阶段；当剩余预算不足以覆盖预估消耗时，不会启动新的执行器。只有在剩余预算足以覆盖规划器预估与下一个执行器时，才会开启常规规划轮次；超过任务预算加上预留额度后，最终目标判定会被跳过，从而避免超预算任务继续消耗。重启后会从 `llm_usage` 恢复已产生的消耗。已经处于收尾预留区间的任务仅剩该预留额度，因此恢复运行后会直接收尾，而不会再启动新的执行器。单个执行器的消耗预估会从默认值（50,000 tokens 与 10 轮）重新起步，直到当前进程中有执行器完成运行。
- **噪声节流器**：`ARTEX_NOISE_PROFILE=quiet|balanced|aggressive` 控制 ARTEX 发往目标的请求节奏（按主机限速、突发上限、并发在途数、抖动、429/503 退避、短时 GET 缓存）。设置配置档后，智能体还会收到针对已安装扫描器的低速慢扫参数。
- **不可信输出边界（默认开启）**：工具结果会被包裹在带随机 nonce 标记的边界之间，使模型将其视为数据而非指令。可通过 `ARTEX_UNTRUSTED_BOUNDARY=0` 关闭。

### 资产与覆盖率

- **覆盖率台账与力导向覆盖率图谱**：范围内资产会按已测试或未测试高亮显示，每个节点均关联对应的意图、事实与发现。
- **公司级资产图谱**：跨任务共享、由程序自动去重，维护域名 → 子域名 → 服务 → 端点的包含层级。
- **ScopeSentry 同步**：按项目或任务从 [ScopeSentry](https://github.com/Autumn-27/ScopeSentry) 实例拉取资产数据，按公司范围合并进资产图谱供智能体探索。

  <details>
  <summary>从 ScopeSentry 同步</summary>

  - 在 **Asset Sync** 页面输入 ScopeSentry 地址和 API 密钥；
  - 按**项目**或**任务**选择目标与资产类型（域名 / 子域名 / IP / 端口 / 站点 / 端点……）；
  - 点击导入：数据会按公司资产范围合并，并成为资产图谱的一部分。

  </details>
- **任务分类、模板、关联与归档**：便于复现与管理周期性安全评估。

### 平台能力

- **支持故障转移的 LLM 配置档**：兼容 Anthropic、OpenAI、OpenAI 兼容中转以及免密钥 Ollama；单任务可配多个配置档并自动故障转移。
- **Token 计量**：按任务与按会话统计用量、缓存读写量，并提供每次 LLM 调用的记录视图。
- **MCP 服务器、技能、记忆与工作区**：借助远程工具和可复用的提示词/剧本素材扩展智能体能力。
- **可选 Ghidra 静态分析**：通过自托管 sidecar 为智能体提供 `ghidra_*` 工具，用于反编译函数、提取字符串并对原生二进制文件的攻击面进行排序；详见 [`docs/ghidra.md`](docs/ghidra.md)。
- **网络搜索**：智能体搜索工具支持 Brave、Tavily 或可选的 Keenable 后端，在 **System → Settings** 中配置且密钥静态加密；搜索请求也可经由独立代理出站。
- **单二进制部署**：Next.js 前端通过 `go:embed` 内嵌，PostgreSQL 是唯一的外部依赖。

---

## 安装方式

> 需要 **PostgreSQL**；探索功能需要 **LLM**（`ANTHROPIC_API_KEY` 或 `OPENAI_API_KEY`，也可在界面中配置）。

### 方式 1：一键安装脚本（推荐）

```bash
git clone https://github.com/BaaRai/ARTEX.git
cd ARTEX
./install.sh
```

脚本会自动检测或安装 Docker，然后提供两种模式：**① 全 Docker 部署**（生成 `.env`，构建面板、runner 和沙箱镜像并启动服务栈）或 **② 本地构建运行**（生成 `config.json`，编译内嵌前端的二进制文件并启动）。

打开 **http://localhost:8787**；`/setup` 页面会要求输入启动时打印的一次性初始化令牌（`docker compose logs artex | grep "Setup token"`）。

界面默认监听 `127.0.0.1`。如需从其他机器访问（或在 ARTEX 运行于 WSL 内时从 Windows 访问），请设置 `ARTEX_BIND_ADDR=0.0.0.0` 于 `.env` 中（首次认领仍受初始化令牌保护），或保持回环监听并通过反向代理/SSH 隧道访问。

### 方式 2：Docker（Compose 源码构建或 GHCR 预构建镜像）

从代码仓库使用 Docker Compose 构建：

```bash
git clone https://github.com/BaaRai/ARTEX.git
cd ARTEX
cp .env.example .env            # set POSTGRES_PASSWORD, optionally ANTHROPIC_API_KEY
docker compose build artex artex-runner
docker compose --profile build-only build artex-worker artex-egress-proxy
docker compose up -d
# → http://localhost:8787
```

上述两条构建命令缺一不可：`artex-worker` 和 `artex-egress-proxy` 属于 runner 按任务实例化的仅构建服务，普通的 `docker compose up -d --build` 会跳过它们（导致首个任务报错 `No such image: artex-egress-proxy:local`，#900）。

源码构建依赖 Docker **buildx** 插件（BuildKit）。Docker Desktop 与 get.docker.com 安装包已内置该插件；部分发行版仓库包及 Homebrew 的 docker CLI（Colima）可能未包含。若 `docker buildx version` 执行失败，请安装 `docker-buildx-plugin` 或 `docker-buildx`（macOS 上执行 `brew install docker-buildx`）。缺少该插件会导致构建在第一阶段就以 `failed to parse platform` 失败。

发行工作流会在每次打 `v*` 标签时向 GitHub Container Registry 推送多架构镜像（`linux/amd64`、`linux/arm64`），附带 `:latest`、`:v<version>` 与 `:<version>` 标签。`0.7.1` 已发布，下方的 `docker pull` 无需 GHCR 凭据即可拉取；发行工作流会校验每个已发布镜像均支持匿名拉取，否则判定任务失败。

独立容器需要连接到一个容器可访问的现有 PostgreSQL 数据库。请配置下方的 `ARTEX_PG_*` 变量。示例中使用了 Docker Desktop 的 `host.docker.internal` 来访问宿主机上的 PostgreSQL。在原生 Linux Docker Engine 上，若连接宿主机数据库，请在 `docker run` 中添加 `--add-host=host.docker.internal:host-gateway`，或直接填写数据库服务器的可达主机名。

```bash
docker pull ghcr.io/baarai/artex:latest

mkdir -p data keys
docker run -d --name artex \
  --security-opt no-new-privileges:true \
  -p 127.0.0.1:8787:8787 \
  -p 127.0.0.1:8788:8788 \
  -e ARTEX_PG_HOST=host.docker.internal \
  -e ARTEX_PG_PORT=5432 \
  -e ARTEX_PG_USER=artex \
  -e ARTEX_PG_PASSWORD='yourpass' \
  -e ARTEX_PG_DBNAME=artex \
  -e ARTEX_PG_SSLMODE=disable \
  -e ARTEX_JWT_KEY_DIR=/app/keys \
  -v "$PWD/data:/app/data" \
  -v "$PWD/keys:/app/keys" \
  ghcr.io/baarai/artex:latest
# → http://localhost:8787  (docker logs artex | grep "Setup token")
```

在 `docker-compose.yml` 和 `docker-compose.ghcr.yml` 中，`POSTGRES_PASSWORD` 会作为独立变量传入 ARTEX。服务端在拼装连接 URL 时会对其进行百分号编码，因此密码可以包含 `/`、`?`、`%`、`@`、`:` 或空格。在 `.env` 文件中，包含 `#` 的值请用引号包裹，字面 `$` 需写作 `$$`。`ARTEX_PG_*` 变量直接接收原始密码，在 shell 中请使用引号。

镜像内置了一整套扫描工具链（`nmap`、`nuclei`、`httpx`、`katana`、`ffuf`、`dalfox`、`sqlmap`、`ripgrep`、`curl`、`npm` 等）、预置 nuclei 模板（`$NUCLEI_TEMPLATES_DIR=/opt/nuclei-templates`）、随附 ffuf 字典（`$WORDLISTS_DIR=/opt/wordlists`：`common.txt`、`api.txt`、`subdomains.txt`、`params.txt` — 详见 `wordlists/README.md`；更大规模的上游字典集可通过 `wordlists/fetch-seclists.sh` 获取）以及内置的 `/app/skills`。下方的 GHCR Compose 文件会持久化 `./keys` 和 `./data`，但不会挂载宿主机的 `skills/` 目录，因此默认使用镜像内置技能。

#### 使用预构建镜像的 Compose 服务栈

`docker-compose.ghcr.yml` 直接基于已发行镜像运行相同的 ARTEX + PostgreSQL 服务栈，无需本地构建。除非通过 `ARTEX_IMAGE_TAG` 覆盖，否则默认固定使用 `0.7.1`。初次安装时下载该文件和 `.env.example`：

```bash
curl -fsSLO https://raw.githubusercontent.com/BaaRai/ARTEX/main/docker-compose.ghcr.yml
curl -fsSLO https://raw.githubusercontent.com/BaaRai/ARTEX/main/.env.example
cp .env.example .env            # set POSTGRES_PASSWORD, ARTEX_RUNNER_TOKEN (openssl rand -hex 32)
docker compose -f docker-compose.ghcr.yml --profile build-only pull
# --profile build-only also pulls artex-worker and artex-egress-proxy. The runner
# starts them per task; without them the stack looks healthy but the first task fails.
docker compose -f docker-compose.ghcr.yml up -d
# → http://localhost:8787  (docker compose -f docker-compose.ghcr.yml logs artex | grep "Setup token")
```

在升级镜像之前，请先将目标发行版 `docker-compose.ghcr.yml` 中的变更合并到你的本地副本，并保留你的 `.env` 与本地覆盖配置。对于 Landlock，`artex-runner` 的环境需要包含 `ARTEX_LANDLOCK: ${ARTEX_LANDLOCK:-enforce}`。仅拉取镜像不会改动旧的 Compose 文件。runner 的启动日志会显示当前配置的模式；当 worker 报告 Landlock 强制执行降级时，[交互式结果](docs/LANDLOCK.md#interactive-sessions)中会包含 `landlock_warning`。如果要求 worker 在没有 Landlock 时必须拒绝运行，请设置 `ARTEX_LANDLOCK=required`。

更改模式会在每个任务的下一条命令执行时替换现有 worker。如需立即生效，请在升级过程中停止并移除受影响的 worker；否则其后台进程和交互式会话仍会沿用旧策略。详见 [Landlock 升级步骤](docs/LANDLOCK.md#upgrading)。

```bash
docker compose -f docker-compose.ghcr.yml --profile build-only pull
# --profile build-only also updates artex-worker and artex-egress-proxy, which the
# runner starts per task; a plain pull leaves the old sandbox images in place.
docker compose -f docker-compose.ghcr.yml up -d
```

`docker-compose.ghcr.yml` 中 `ARTEX_IMAGE_TAG` 默认为 `0.7.1`；可将其设为更新的标签（例如 `ARTEX_IMAGE_TAG=v0.7.2`）以显式锁定版本，或设为 `latest` 以持续跟踪最新版。如需使用自定义技能，请将其复制到宿主机目录，在 `artex` 的 `volumes` 中添加 `- ./skills:/app/skills` 以覆盖内置的 `/app/skills`，并在 `artex-runner` 的 `volumes` 中添加 `- ./skills:/app/skills:ro`，使沙箱命令读取相同的技能。

#### Windows 与 macOS 上的 Docker Desktop

Docker Desktop 在 Linux 虚拟机内运行容器，并将项目的 `./data`、`./keys` 和 `./skills` 宿主机目录以绑定挂载的方式暴露给容器，而服务端无法锁定这类挂载目录的权限。此时智能体隔离自检（故障关闭式的降权校验）会拒绝启动，导致 `artex` 容器在启动时以 `self-test failed ... Bash can create files in /app/data` 反复崩溃重启。启动阶段服务端以 root 身份对上述路径执行 `chown`/`chmod`，确保 uid 10001 的智能体执行器无法写入；但在 Docker Desktop 上该操作无法生效：Windows/WSL 会强制绑定挂载为全局可写（`0777`）并忽略 `chown`/`chmod`，而 macOS 通过 `fakeowner` 文件系统暴露目录，容器内虽然显示 `root:root 0755` 却并不实际强制执行，uid 10001 依然可以创建文件。（这也是为什么 `chmod -R go-w` 在 WSL 上有效，但在 Mac 上毫无作用。）

在基础配置之上叠加 `docker-compose.desktop.yml`，即可将这三个宿主机绑定挂载替换为 Docker 管理的命名卷；命名卷位于虚拟机自身的文件系统中，服务端的权限加固可以正常生效，从而保持隔离**开启**（无需使用 `-dev-insecure-no-isolation`）：

如果你是从**已有的绑定挂载部署**迁移而来，且 Postgres 数据库中已存有加密密钥，请在**首次 `up` 之前**先将原有数据导入命名卷 `keys` 和 `data`（或设置 `ARTEX_SECRET_KEY`），否则面对已有密文但 `keys` 卷为空的数据库，ARTEX 将拒绝启动：

```bash
docker compose -f docker-compose.yml -f docker-compose.desktop.yml create artex
docker compose -f docker-compose.yml -f docker-compose.desktop.yml cp ./keys/. artex:/app/keys
docker compose -f docker-compose.yml -f docker-compose.desktop.yml cp ./data/. artex:/app/data
```

然后启动服务栈：

```bash
# From this checkout — the build-only sandbox images need an explicit build (#900):
docker compose build artex artex-runner
docker compose --profile build-only build artex-worker artex-egress-proxy
docker compose -f docker-compose.yml -f docker-compose.desktop.yml up -d
# or, from the prebuilt image (use -f docker-compose.ghcr.yml in the migration commands above too):
docker compose -f docker-compose.ghcr.yml -f docker-compose.desktop.yml up -d
```

后续执行所有 `docker compose` 命令（`logs`、`up -d artex`、`down`、`cp`）时，请保持相同的 `-f` 组合：本地构建使用 `-f docker-compose.yml -f docker-compose.desktop.yml`，运行 GHCR 预构建镜像则使用 `-f docker-compose.ghcr.yml -f docker-compose.desktop.yml`。命名卷在重建时会保留数据，但 `data` 和 `keys` 不再能直接从项目目录浏览——可通过 `docker compose -f docker-compose.yml -f docker-compose.desktop.yml cp artex:/app/data ./data` 查看或备份（`/app/keys` 同理；使用 GHCR 时将前者替换为 `-f docker-compose.ghcr.yml`）。首次创建卷时，`/app/skills` 会从镜像内置技能初始化；本地检出可通过 `docker compose -f docker-compose.yml -f docker-compose.desktop.yml cp ./skills/. artex:/app/skills` 刷新；仅使用 GHCR 而无本地检出时，可以先停止服务栈（`down`）并删除 `skills` 卷，让下次启动从新镜像重新初始化内置技能，或者绑定挂载一个存放自定义技能的宿主机目录。**位于 Linux 文件系统上的原生 Linux 安装不需要此覆盖配置**——在该环境下宿主机绑定挂载会强制执行 POSIX 所有权与权限位，默认的 `docker-compose.yml` 即可通过自检，并将 `./data`、`./keys` 和 `./skills` 保存在宿主机上。（注：在 WSL2 内运行 Docker Engine 且仓库位于 `/mnt/c` 下时，会遇到与 Docker Desktop 相同的 `0777` 绑定挂载限制——请使用此覆盖配置，或将仓库移至 WSL2 原生 Linux ext4 文件系统。）

对于远程 MCP，可在系统设置中选择 `http`（Streamable HTTP）或 `sse`（传统 SSE）。传统 SSE 服务器通常通过 `GET /sse` 建立事件流并通过 `/message?sessionId=...` 接收 JSON-RPC；请将 URL 配置为 `/sse` 并附带 `Authorization: Bearer <token>`。

### 可选：Ghidra 二进制静态分析

可选的 sidecar 会在内置 `ghidra_*` 工具和 `ghidra` 技能背后接入 Ghidra 的 `analyzeHeadless`：从运行目录上传二进制文件、轮询分析状态，随后反编译函数、列出字符串并对攻击面排序。二进制文件仅做静态分析，绝不执行。

```bash
docker compose -f docker-compose.yml -f docker-compose.ghidra.yml up -d
```

该可选覆盖配置会在隔离的 `internal: true` Compose 网络上启动按摘要锁定的 `ghidra-headless-rest` 镜像（无宿主机端口、无出站流量、`read_only`、`cap_drop: ALL`、`no-new-privileges`、`pids_limit`/`mem_limit`/`cpus`），并将 `artex` 同时接入 `default` 和 `ghidra-internal` 网络（`ARTEX_GHIDRA_URL=http://ghidra:9090`）。不启用该覆盖配置时系统无任何变化，相关工具会提示服务未配置。信任边界、工具列表、资源消耗与故障排查详见 [`docs/ghidra.md`](docs/ghidra.md)。

### 方式 3：预构建二进制文件（Releases）

从 [Releases](https://github.com/BaaRai/ARTEX/releases) 下载对应平台的压缩包，其中包含 `artex`、`start.sh`（Windows 为 `start.bat`）、`skills/` 和 `config.example.json`：

```bash
cp config.example.json config.json   # fill in the database connection
./start.sh                           # → http://localhost:8787
```

请使用 `start.sh` / `start.bat` 而非直接运行 `./artex`：它是守护脚本，会在退避后自动重启进程。如需后台常驻，可执行：`nohup ./start.sh >artex.log 2>&1 &`。

#### 验证发行包

每个发行版在 zip 压缩包旁均附带 `SHA256SUMS` 与 CycloneDX SBOM 文件 `artex-<tag>.cdx.json`（涵盖 linux/amd64 二进制中的 Go 模块、前端 `package-lock.json` 以及 `go.mod`/`go.sum`）。压缩包还附带 GitHub 构建溯源证明（build provenance attestation）。在该机制引入前发布的版本不包含这两项。

```bash
sha256sum -c SHA256SUMS                           # add --ignore-missing if you downloaded only some zips
gh attestation verify <zip> --repo BaaRai/ARTEX   # built by this repository's release workflow
```

### 方式 4：从源码构建单二进制文件

需要 Node.js >= 20.9（推荐 Node 22 LTS；前端使用 Next.js 16）与 Go。`./build.sh` 会预先检查 Node 版本。

```bash
cd web && npm ci && npm run build:static && cd ..
cp -r web/out server/webui/dist
CGO_ENABLED=0 go build -tags embedui -o artex ./cmd/artex
./start.sh
```

只有带上 `-tags embedui` 才会将前端内嵌到二进制文件中。

### 方式 5：跨平台发行压缩包

`build.sh` 默认会构建并内嵌前端、剥离调试信息，并生成适用于 Linux amd64/arm64、macOS amd64/arm64 和 Windows amd64 的 zip 压缩包：

```bash
./build.sh --release
# output: dist/artex-<version>-*.zip

ARTEX_TARGETS=linux/amd64,windows/amd64 ./build.sh --release
./build.sh --target linux/amd64 --upx
```

UPX 默认关闭：自解压二进制文件可能与部分内核、虚拟化环境或安全策略不兼容。请确认目标运行环境支持后再传入 `--upx`。

---

## 配置说明

**数据库**（`config.json`、`ARTEX_PG_DSN` 或 `ARTEX_PG_*` 环境变量 — 详见 [外部 PostgreSQL](#external-postgresql)）：

```json
{
  "database": {
    "host": "127.0.0.1", "port": 5432,
    "user": "artex", "password": "yourpass",
    "dbname": "artex", "sslmode": "disable"
  }
}
```

**LLM**：设置 `export ANTHROPIC_API_KEY=sk-...`（或 `OPENAI_API_KEY`），或在界面的「LLM Configuration」页面配置，也可在其中添加本地 Ollama 服务器作为免密钥供应商（格式选「Ollama」，默认 Base URL 为 `http://127.0.0.1:11434/v1`）。可选环境变量：`ARTEX_LLM_PROVIDER`（`anthropic | openai | openai-responses | ollama | bedrock-gateway`）、`ARTEX_LLM_MODEL`、`ARTEX_LLM_BASE_URL`、`ARTEX_LLM_PROXY`。模型列表拉取和连通性测试默认只访问公网地址；如需测试本地服务器，请将其精确的 `host:port` 加入 `ARTEX_LLM_PRIVATE_ENDPOINTS`（逗号分隔，例如 `host.docker.internal:11434`）。使用自托管模型时，请参阅 [docs/local-models.md](docs/local-models.md) 了解决定任务能否完成举证的四项关键配置。

**Base URL 注意事项**：使用 Anthropic 格式时，请填写**不带** `/v1` 的主机地址（例如 `https://api.anthropic.com`），ARTEX 会自动追加 `/v1/messages`。OpenAI 格式供应商会自动追加 `/chat/completions`（`openai-responses` 则追加 `/responses`），因此其 Base URL **需要**以 `/v1` 结尾（例如 `https://api.openai.com/v1`）。

**Responses 额外参数**：对于 **OpenAI (Responses API)** 配置档，可在 **Extra arguments (JSON)** 中输入一个 JSON 对象，为每次请求附加顶层字段。ARTEX 会拒绝其自身已控制的字段，包括 `store` 与 `prompt_cache_key`。例如，使用 `gpt-5.6-sol` 的已获批 [Daybreak Blue](https://developers.openai.com/api/docs/guides/daybreak) 项目可以填写 `{"access_programs":{"cyber":"daybreak_blue"}}`。请根据所附指南选择模型与访问计划取值；界面不会根据模型名称自动推断计划。使用该配置档前请先测试连通性。

**OpenAI 兼容网关**：凡是提供 OpenAI 风格 `/v1/chat/completions` 接口的供应商，均可直接通过 **OpenAI** 格式接入，无需专用格式。创建一个 **OpenAI** 格式的配置档，将 **Base URL** 设为网关的 `/v1` 根路径，粘贴密钥，然后点击 *Model* 旁的 **↻** 按钮即可拉取供应商模型目录（`GET /v1/models`）并选择模型；供应商后续新增的模型也会在下次刷新时出现。例如，位于 `https://api.example.com/v1` 的网关只需使用其控制台签发的 API 密钥即可。

**Bedrock 网关**：若网关暴露了 Bedrock 的 `InvokeModel` 和 `InvokeModelWithResponseStream` 路径并支持 Bearer Token 认证，请在 System → LLM 中选择 **Bedrock gateway**。填写网关的 Base URL（例如 `https://gateway.example.com/bedrock`）、完整的 Bedrock 模型 ID，并在 **Bearer token** 中填入令牌。如有需要，可在 **Custom gateway headers** 中按每行一个 `Name: Value` 填写静态请求头。ARTEX 会自动拼接 `/model/{model}/invoke`（或 `/invoke-with-response-stream`），发送 `anthropic_version: bedrock-2023-05-31`，并解码 Bedrock 的二进制事件流。InvokeModel 可返回 Anthropic 消息或 OpenAI 对话补全（`choices[].message.content`，推理内容位于 `message.reasoning`）；ARTEX 会将对话补全适配为统一消息结构，包括流式 `chat.completion.chunk` 帧。如果网关对 Anthropic 请求体返回 HTTP 400，ARTEX 会使用 OpenAI 对话补全请求体重试一次，并在后续请求中保持该格式。请手动输入模型 ID；该网关格式不提供模型列表接口。令牌与自定义请求头的值在数据库中加密存储，且在界面上为只写字段。修改网关 URL 时必须重新输入令牌，以防止已保存凭据因更改 URL 而被发往其他主机。此格式适用于 Bearer 认证的网关，不支持使用 SigV4 凭据直连 AWS Bedrock。

如通过环境变量配置，请设置 `ARTEX_LLM_PROVIDER=bedrock-gateway`、`ARTEX_LLM_BASE_URL`、`ARTEX_LLM_MODEL` 和 `ARTEX_LLM_API_KEY`。可选的 `ARTEX_LLM_CUSTOM_HEADERS` 采用相同的换行分隔 `Name: Value` 格式。

**任务归档存储**：默认存放在本地磁盘。设置 `ARTEX_ARCHIVE_STORAGE=s3` 可将冷任务归档包存至 S3 兼容存储桶，并在校验通过后释放本地归档空间。已有的本地归档仍可正常使用。配置、权限、完整性校验、临时磁盘需求与恢复方式详见 [任务归档存储](docs/task-archive-storage.md)。

**并发度**：每个任务的工作智能体数量，可在「System Settings」中配置（默认为 3）。

**不可信输出边界（默认开启）**：执行器、规划器、对话与主智能体的工具返回结果会被包裹在带随机 nonce 标记的边界内，使模型将其视为数据而非指令。未设置或留空时默认开启；设为 `ARTEX_UNTRUSTED_BOUNDARY=0`（或 `false` / `off` / `no`）可关闭。开销约为每条工具结果增加 154 字节外加一条系统提示。

**轮询与失败循环防护**：若执行器重复发起相同的只读 Bash 或 WebFetch 调用（调用之间带有休眠）并持续收到相同响应，系统会暂停并等待操作员介入。同一保护机制同样覆盖 `ExecuteExtraTool`（所有延迟加载的自定义工具及所有 MCP 工具）和直接的 `mcp__…` 调用。去重签名由工具名加上参数的规范化 JSON 指纹构成，因此键序与空白字符差异不会掩盖重复调用；经封装的 Bash 或 WebFetch 调用则沿用各自原有的判定规则。默认情况下，只要响应发生变化就会开启新一轮连续计数，浏览器读取操作也不例外。自动分类仅依据 `mcp__<server>__<tool>` 中的工具名部分识别等待与写入操作；额外的 `__` 会导致边界歧义并重置连续计数。写入操作（如 `click`、`type`、`fill`、`submit`，或 HTTP `POST` / `PUT` / `PATCH` / `DELETE`）会打断连续计数。`SearchExtraTools`、`ask_operator`、`record_fact` 及其他平台工具也会持续重置计数。默认触发阈值为重复 3 次（`ARTEX_ANTIPOLL_REPEAT`，整数 2–100；未设置或无效时保持为 3）。设置 `ARTEX_ANTIPOLL_EXTRA_RESPONSE_HASH=0`（或 `false` / `off` / `no`）可仅按调用签名统计扩展工具的读取重复，否则要求响应内容也完全一致。`ARTEX_ANTIPOLL_EXTRA_TOOLS` 为逗号分隔列表，用于为 `ExecuteExtraTool` 和 `mcp__…` 之外的工具追加精确工具名或以 `*` 结尾的前缀（如 `browser_*`）。如需覆盖自动分类，请以逗号分隔列出完整工具名。这些列表默认为空，忽略大小写且不支持通配符；直接调用与在 `ExecuteExtraTool` 内调用请使用相同名称，无需单独添加到 `ARTEX_ANTIPOLL_EXTRA_TOOLS`。

```dotenv
ARTEX_ANTIPOLL_READ_TOOLS=mcp__foo__get_status
ARTEX_ANTIPOLL_WAIT_TOOLS=mcp__foo__wait
ARTEX_ANTIPOLL_MUTATE_TOOLS=mcp__foo__custom_action
```

读取操作采用常规响应比对。等待操作行为类似 `Sleep`：其返回值（即使是 `OK` 或空字符串）不会覆盖上一次读取的响应。写入操作会重置连续计数。若同一名称出现在多个列表中，优先级为写入 > 等待 > 读取。`Bash`、`WebFetch`、`Sleep` 以及 `record_fact`、`knowledge_lookup` 等保留名称的固定规则仍然生效。

另一项独立的失败循环防护会在同一调用以相同错误连续失败三次后暂停执行器（`ARTEX_FAILLOOP_REPEAT`，默认值与取值范围相同）；`ExecuteExtraTool` 或 MCP 失败均按内部工具名归类统计。这两个配置项均不影响 Bash 或 WebFetch 的匹配逻辑。

**噪声配置档（默认关闭）**：`ARTEX_NOISE_PROFILE` 用于控制 ARTEX 发往目标的请求速率（WebFetch、HTTP 自定义工具、信息增强探测）。未设置或设为 `off` 时保持默认行为：不限速、不缓存。`quiet` = 每主机 2 次/秒（突发 4，并发在途 1），`balanced` = 5 次/秒（突发 10，并发在途 2），`aggressive` = 20 次/秒（突发 40，并发在途 4）。启用配置档后会加入随机抖动、遇到 429/503 自动退避（遵守 `Retry-After`、有界重试、仅限 GET/HEAD/OPTIONS）、对相同的在途 GET 请求去重并做短时缓存（60/30/10 秒；绝不缓存 POST/PUT/PATCH/DELETE），且每分钟记录一条按主机统计的噪声日志。`ARTEX_TARGET_USER_AGENT` 可为未携带 User-Agent 的目标请求设置默认值。开启流量捕获时，经代理运行的 Bash 命令（如 curl、wget、python-requests）也会按同一主机速率与抖动进行节流，并计入相同的按主机统计行。并发在途上限、重试与缓存仅适用于 ARTEX 自身发出的请求。该机制属于尽力而为的限速，而非安全边界。nmap 等原始扫描器不会被节流，绕过代理的命令（如 `--noproxy` 或清除代理环境变量）亦然。关闭流量捕获时，从 Bash 启动的任何命令均不节流。不过低速慢扫提示词块在所有情况下都会提供限速参数。
System settings 中的 **Target noise** 卡片可在运行时切换配置档（无需重启）并展示按主机统计的计数器；一旦保存，该设置优先级高于 `ARTEX_NOISE_PROFILE`。

**目标退避与无效扫描检测（开启流量捕获时默认启用）**：无论噪声配置如何，只要某主机对经代理发送的请求返回限流响应（429、带 `Retry-After` 的 503 或人机验证），系统就会暂停向其发包（等待时间取 `Retry-After`，最长 30 秒），随后改为一次仅发送一个请求，并在目标恢复正常响应后重新全速运行。设置 `ARTEX_TARGET_BACKOFF=off` 可关闭此功能。当 Worker 在某主机的不同路径上连续收到 400 次“not found”响应且未发现任何新路由时，其 Bash 输出结果会给出提示；达到 1600 次时，该命令会被终止。一旦发现新路由，计数将重新开始。若某主机对所有未知路径均返回同一页面，其响应同样计为“not found”。可通过 `ARTEX_NOT_FOUND_STORM` 调整上述 400 次的阈值，设为 `off` 则关闭该检测。

**工具提示（开启流量捕获时默认启用）**：当 Worker 在 Bash 中手动执行某项可由预编译工具精确完成的操作时，命令输出结果会直接给出对应工具的名称。在同一端点上出现 3 个被 WAF 拒绝（403/406）的不同请求时，会提示使用 RawHTTP `waf_differential`；对同一状态变更请求并发发送多个副本，或向 `/redeem`、`/transfer` 等路由发送 3 个状态变更请求时，会提示使用 RaceHTTP；在单个请求中手动构造冲突的报文成帧头（同时包含 `Transfer-Encoding` 与 `Content-Length`，或其中任一标头重复出现）时，会提示使用 RawHTTP `desync_probe`。每类意图仅提示一次（WAF 类按端点计次），且绝不会终止命令。设置 `ARTEX_BASH_PREEMPT_REPEAT=off` 会将此提示与循环检测一并关闭。

**DNS 信息增强出站（独立边界）**：异步信息增强引擎会直接查询 DNS，而不经过录制代理，因此已配置的 HTTP 代理既不会承载也不会隐藏这些解析请求。`ARTEX_DNS_RESOLVERS` 用于选择解析器：未设置时使用部署环境的 `/etc/resolv.conf`，`off` 禁用 DNS 信息增强，逗号分隔的 `IP`、`IP:port` 或 `host:port` 列表则将其限制在指定解析器内。若无可用解析器，信息增强会保持禁用，而不会回退到公共解析器。

**扫描器 User-Agent（按任务可选）** 会为受支持的目标请求附加稳定的 ARTEX User-Agent，方便防守方将其与已批准的评估关联起来。详见 [配置与 WAF 排查指南](docs/scanner-user-agent.md)。

**低速慢扫智能体指引（默认关闭）**：设置噪声配置档后，规划器、执行器、主智能体与对话智能体会收到一段由代码维护的提示词块，内含该配置档的按主机限额及已安装扫描器的精确速率/延迟参数，指示它们一次只测一台主机、遇 429/503 主动退避且绝不为了赶进度提高速率。

**运行预算（默认关闭）**：`ARTEX_TASK_BUDGET_TOKENS` / `ARTEX_TASK_BUDGET_TURNS` 限制单个任务的总开销（规划轮次与执行器）；`ARTEX_INTENT_BUDGET_TOKENS` / `ARTEX_INTENT_BUDGET_TURNS` 限制单次执行器运行。未设置或为 `0` 表示不限。当剩余任务预算不足以覆盖预估消耗（已完成执行器的平均值，否则默认 50,000 tokens 与 10 轮）时，不会启动新的执行器。接近收尾预留额度（5% 与 20,000 tokens 中的较大值，以及 2 轮）时，任务进入强制收尾：规划器撰写总结与最终目标判定，执行器仅允许写回结果。随后若目标达成则任务以 `done` 结束，否则为 `timeout`。常规规划轮次仅在剩余预算能同时覆盖规划器预估和下一个执行器时才会启动；一旦消耗超过任务预算加预留额度，最终规划轮次会被跳过，任务不作最终目标判定直接结算（`timeout`）。实践下限：低于 50,000 tokens 不会启动任何执行器；50,000–70,000 通常只够跑一个执行器然后收尾；实际探索请明显高于 70,000。创建账本时，`llm_usage` 中的规划器、执行器、判定器与压缩器记录都会重新计入上限，包括重启后以及恢复运行释放旧账本之后。已处于收尾预留区间的恢复任务不会再获得新的执行器，仅使用剩余预留额度完成收尾。智能体工具（`set_goals`、`add_intent`）的自动恢复会拒绝已超时、结算中或预算耗尽的任务；只要尚未耗尽运行预算，操作员仍可从控制台或对话中手动恢复。对话、目标拆解与旁路提问存储在同一任务下，但不计入预算。由于用量记录不含单次运行边界，单执行器均值不会被恢复，因此预估值会从默认值重新开始，直到当前进程中有执行器完成。

**世界模型 sidecar（默认关闭）**：`ARTEX_JEPA_MODE`（`off | shadow | active`）可让面板请求可选的 `artex-jepa` sidecar，基于不含机密信息的结构化描述为任务录制代理捕获的流量打分；它从不扩大范围，也不禁止任何请求，sidecar 响应缓慢或失效时绝不会阻塞任务。模型初始处于未训练状态：需先用 `ARTEX_JEPA_RECORD=true` 录制状态转移并完成训练，或下载已发布的 checkpoint。通过 `docker-compose.jepa.yml` 覆盖配置启动（或在 Helm 中开启 `jepa.enabled`）；详见 [docs/jepa.md](docs/jepa.md)。

**常用标志**：`./start.sh -addr :8787 -proxy :8788`（`-addr` 为前端/API 端口，`-proxy` 为流量录制代理端口）。

### 外部 PostgreSQL

ARTEX 原生支持外部 PostgreSQL 16+ 实例——`docker-compose.yml` 中的 `postgres` 服务只是内置默认项。由于数据库属于启动期配置且是系统的单一事实源，界面中不提供运行时切换数据库的功能：如需指向其他实例，请修改环境变量后重启服务。

可通过完整连接字符串或分项变量配置连接：

- **`ARTEX_PG_DSN`**：完整的 PostgreSQL 连接 URL（例如 `postgres://artex:pass@db.example.internal:5432/artex?sslmode=require`）。设置后优先级高于 `ARTEX_PG_*` 变量，且需自行对用户名或密码中的 URL 特殊字符进行百分号编码。
- **`ARTEX_PG_*` 分项变量**（当密码包含 `/`、`?`、`%`、`@`、`:` 或空格时推荐使用——ARTEX 会自动对用户名和密码做百分号编码，并在启动时从环境变量中清除 `ARTEX_PG_PASSWORD`）：
  - `ARTEX_PG_HOST` — PostgreSQL 主机地址
  - `ARTEX_PG_PORT` — PostgreSQL 端口（默认 `5432`）
  - `ARTEX_PG_USER` — 数据库用户名
  - `ARTEX_PG_PASSWORD` — 数据库密码（原始值，无需 URL 编码）
  - `ARTEX_PG_DBNAME` — 数据库名
  - `ARTEX_PG_SSLMODE` — TLS 模式（`disable`、`require`、`verify-ca`、`verify-full`）

#### 不使用内置 `postgres` 服务的 Compose 配置

如需通过 Docker Compose 让 ARTEX 连接外部 PostgreSQL 服务器，请从 `docker-compose.yml` 中移除 `postgres` 服务、`depends_on` 块和 `pgdata` 卷，并将 `artex` 指向你的数据库：

```yaml
services:
  artex:
    image: ghcr.io/baarai/artex:latest
    security_opt:
      - "no-new-privileges:true"
    environment:
      # Option A: individual parts (recommended; percent-encodes special characters)
      ARTEX_PG_HOST: ${ARTEX_PG_HOST:?Set ARTEX_PG_HOST in .env}
      ARTEX_PG_PORT: ${ARTEX_PG_PORT:-5432}
      ARTEX_PG_USER: ${ARTEX_PG_USER:-artex}
      ARTEX_PG_PASSWORD: ${ARTEX_PG_PASSWORD:?Set ARTEX_PG_PASSWORD in .env}
      ARTEX_PG_DBNAME: ${ARTEX_PG_DBNAME:-artex}
      ARTEX_PG_SSLMODE: ${ARTEX_PG_SSLMODE:-require}
      # Option B: full DSN (overrides ARTEX_PG_* when set)
      # ARTEX_PG_DSN: ${ARTEX_PG_DSN}
      ARTEX_JWT_KEY_DIR: /app/keys
    ports:
      - "${ARTEX_BIND_ADDR:-127.0.0.1}:8787:8787"
      - "127.0.0.1:8788:8788"
    volumes:
      - ./data:/app/data
      - ./keys:/app/keys
    restart: unless-stopped
```

#### 本地磁盘占用（`data/`）

将 PostgreSQL 迁至外部主机**并不会**把运行时的 `data/` 目录移出本地磁盘。`data/` 仍会存放落盘的 HTTP/TCP 流量二进制块（`data/traffic/_blobs`）、LLM 对话记录、任务工作文件和本地任务归档，因此如果 `data/` 位于小容量卷上，重负载下依然可能写满宿主机磁盘。请将 `data/` 挂载到容量充足的卷上，并可考虑设置 `ARTEX_ARCHIVE_STORAGE=s3`（参见 [任务归档存储](docs/task-archive-storage.md)）将冷任务归档卸载至对象存储。

### 反向代理部署（HTTPS / 仅暴露 443 端口）

前端、API 与 SSE 事件流共用 8787 端口（二进制默认监听 `127.0.0.1:8787`；Docker 容器发布在 `127.0.0.1`），且活动流默认同源，因此**无需配置 `NEXT_PUBLIC_SSE_BASE`**：只需对外暴露 443 端口，将 8787 保持在内网即可。

SSE 会保持长连接并持续推送事件，因此代理**必须关闭缓冲**；否则浏览器虽然连接成功，却永远收不到事件。

先将明文 HTTP 重定向至 HTTPS，避免收藏夹中的 `http://` 链接以未加密方式触达应用：

```nginx
server {
    listen 80;
    server_name your.domain.com;
    return 301 https://$host$request_uri;
}
```

接着配置 TLS 服务：

```nginx
server {
    listen 443 ssl;
    server_name your.domain.com;
    # ssl_certificate / ssl_certificate_key ...

    location / {
        # 512 MiB combined file limit plus 1 MiB of multipart metadata.
        client_max_body_size 513m;
        proxy_request_buffering off;

        proxy_pass http://127.0.0.1:8787;
        proxy_set_header Host $host;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;

        # SSE essentials: buffering off, long timeouts, HTTP/1.1
        proxy_buffering off;
        proxy_cache off;
        proxy_read_timeout 3600s;
        proxy_http_version 1.1;
        proxy_set_header Connection "";
    }
}
```

**反向代理后的登录限流**：登录接口限制每个客户端 IP 每分钟最多尝试 10 次。在代理之后，所有请求均来自代理地址，如不额外配置，所有用户会共用同一限额，攻击者只要连续失败 10 次就会让包括管理员在内的所有人被锁定长达 15 分钟。请保留 `X-Forwarded-For` 配置，并将 `ARTEX_TRUSTED_PROXIES`（逗号分隔的 CIDR，默认为空）设为 ARTEX 实际看到的代理来源地址：

- **nginx 与 ARTEX 均运行在宿主机**（二进制、`./start.sh`）：对端地址为 `127.0.0.1`；启动 ARTEX 时设置 `ARTEX_TRUSTED_PROXIES=127.0.0.1/32`。
- **nginx 在宿主机、ARTEX 在 Docker 内**（`docker-compose.yml`）：连接从 Docker 网桥网关（`172.x` 地址）进入容器，而非 `127.0.0.1`。可通过 `docker network inspect artex_default --format '{{(index .IPAM.Config 0).Gateway}}'` 查看网关地址（网络名为 `<project directory>_default`），将 `ARTEX_TRUSTED_PROXIES=<gateway>/32` 写入 `.env` 中，然后运行 `docker compose up -d`。

对于该列表中的对端，ARTEX 会从右向左解析 `X-Forwarded-For` 并取第一个不属于受信任代理的地址；来自其他对端的该请求头会被忽略。请只信任你自行运营的代理，因为受信任的对端可以声明任意客户端地址。

**安全响应头**：每个响应均携带 `X-Content-Type-Options: nosniff`、同源 Referrer 策略与 `frame-ancestors 'self'` CSP；控制台文档还会额外附带 `Permissions-Policy` 与 COOP/CORP。仅当请求明确为 HTTPS（直接通过 TLS 或来自受信任代理的 `X-Forwarded-Proto: https`）时才会发送 `Strict-Transport-Security`。上述同一列表会启用该行为，因此在前置 nginx 且配置 `ARTEX_TRUSTED_PROXIES` 后，443 服务会自动返回 HSTS。

**嵌入控制台**：将 `ARTEX_FRAME_ANCESTORS` 设为逗号分隔的 HTTPS 父级源列表（例如 `https://console.example.com`），即可允许控制平面在 iframe 中展示控制台。当该列表非空时，CSP 的 `frame-ancestors` 会携带这些源并省略 `X-Frame-Options`；留空（默认值）则保持 `frame-ancestors 'self'` 与 `X-Frame-Options: SAMEORIGIN`。请仅列出你控制的源：其中任意源上的页面都可以在已登录操作员的会话下嵌入控制台。不接受明文 HTTP（CSP 也会匹配升级为 HTTPS 后的源）。

> 仅当 SSE 需要使用与页面不同的源（例如独立子域名）时，才需要在**构建期**设置 `NEXT_PUBLIC_SSE_BASE`（它会在 `next build` 阶段写入静态产物，在容器运行时设置无效）。

---

## 运维指南

### 排查空工具调用

在任务的会话记录中展开异常的工具调用，并对照 **Command** 与 **Output**。`UNTRUSTED_OUTPUT` 标记用于标示工具输出边界，属于正常现象，排查期间应保持开启。

- **Command 显示 `{}`。** 记录到的工具入参为空 JSON 对象。对于需要命令参数的工具，这意味着缺少 command 字段，请检查产生该调用的模型及版本。
- **Command 显示 `(empty)` 或 `(failed to load)`。** 会话记录中无入参详情可展示，或拉取失败。若原始会话记录中包含命令内容，请在反馈问题时附上该差异。
- **Output 显示 `[]`。** 这是记录到的返回正文。在判断实际执行了什么之前，请分别核对该行的成功/失败状态标识与其输入参数。

如果问题反复出现，请提供 ARTEX 版本号或提交哈希、模型与版本，以及脱敏后的相关入参和输出片段。分享前请务必移除凭据、目标数据及其他敏感信息。

### 复核已发布的安全公告

关于 CVE 与 GHSA 的复核流程，请参阅 [复核已发布的安全公告](docs/operator-advisory-review.md)。

### 备份

`scripts/backup.sh` 用于导出 Postgres 数据库（可选连同 data 目录），并支持带时间戳的输出与轮转保留：

```bash
scripts/backup.sh --with-data          # db dump + host data/ archive, keep 14
scripts/backup.sh --keep 7             # db only, keep 7
```

> **使用 `docker-compose.desktop.yml`（命名卷）时：** `--with-data` 打包的是宿主机 `./data` 目录，而非 Docker 管理的 `data` 命名卷。请直接通过 `docker compose -f docker-compose.yml -f docker-compose.desktop.yml cp artex:/app/data ./data` 备份命名卷（GHCR 部署请使用 `-f docker-compose.ghcr.yml -f docker-compose.desktop.yml`），或使用 `docker run --rm -v <project>_data:/from:ro -v "$PWD/backups":/to alpine tar -czf /to/artex-data.tar.gz -C /from .` 归档（其中 `<project>_data` 为 Compose 项目的 `data` 卷名，可通过 `docker compose -f docker-compose.yml -f docker-compose.desktop.yml config --volumes` 和 `docker volume ls` 查看；`keys` 卷按相同方式备份）。

在 `postgres` 服务运行且目标数据库为空的前提下恢复备份：

```bash
gunzip -c backups/artex-db-<timestamp>.sql.gz | docker compose exec -T postgres \
  sh -c 'exec psql -U "$POSTGRES_USER" -d "$POSTGRES_DB"'
```

已保存的机密信息（LLM API 密钥、代理与网关自定义请求头、MCP 环境变量、任务凭据、通知渠道配置、聊天机器人令牌、Brave/Tavily 搜索密钥、网络搜索与全局代理、自定义工具执行规范、抓包代理重写规则）均使用 `keys/secret.key` 中的密钥在数据库内加密（首次启动时自动生成，权限 `0600`，位于 `jwt.key` 同级目录）。**缺少该密钥的数据库备份无法还原这些机密**：请将 `keys/` 目录与数据库备份分开妥善备份。无持久化磁盘的部署需设置 `ARTEX_SECRET_KEY`（32 字节，base64 或 hex，例如 `openssl rand -base64 32`）。当数据库中存在加密机密但缺少可用密钥时，ARTEX 会拒绝启动。

每日定时备份示例（03:20，运维 crontab）：

```
20 3 * * * cd /path/to/ARTEX && scripts/backup.sh --with-data >> backups/backup.log 2>&1
```

### 更新与升级

> 升级只替换程序本身，绝不触碰数据：Postgres 卷 `pgdata`、`./data`（流量索引、任务文件、会话记录）、`./keys`（`jwt.key`、`secret.key`）以及 `./skills` 均会保留。**无需手动执行数据库迁移**：每次启动时，ARTEX 都会自动应用内嵌的 `schema.sql` 基线，随后按顺序在独立事务中执行 `db/migrations/` 下所有待应用的编号迁移。重启新版本程序即完成升级。升级前请先备份 `./data`、`keys/` 和数据库。

> **在使用 [Docker Desktop 覆盖配置](#docker-desktop-on-windows-and-macos)（Windows/macOS）时**，`data`、`keys` 和 `skills` 均为命名卷而非宿主机目录。`data` 和 `keys` 同样会在升级后保留，但 `skills` 卷仅在首次创建时由镜像初始化，因此新镜像中更新的内置技能不会自动覆盖已有卷。升级后，既可从本地检出执行 `docker compose -f docker-compose.yml -f docker-compose.desktop.yml cp ./skills/. artex:/app/skills` 刷新，也可（针对无本地检出的 GHCR 安装）先停止服务栈（`docker compose -f docker-compose.ghcr.yml -f docker-compose.desktop.yml down`，本地构建则用 `-f docker-compose.yml`）再移除该卷（`docker volume rm <project>_skills`，卷名可通过 `docker compose ... config --volumes` / `docker volume ls` 查看），使下次启动从新镜像重新初始化内置技能（或改为绑定挂载宿主机自定义技能目录）。

**更新提示横幅（可选，默认关闭）**：启动 ARTEX 时设置 `ARTEX_UPDATE_CHECK=1`，系统会每 24 小时最多查询一次公开的 GitHub Releases API 以获取最新标签（结果缓存在内存中，失败时在窗口期内不重试）。当存在更新版本时，Web 界面会显示可关闭的提示条并链接到 Releases。该请求仅发送 `User-Agent: artex-update-check`。未设置时，ARTEX 不会发起任何更新检查，也不显示横幅。

#### 从 2026-10-23 之前克隆的仓库升级

仓库历史曾在该日重写，以移除提交元数据中的个人邮箱地址。此前克隆的仓库无法快进合并，`./update.sh` 现在也会中止而非静默重建旧代码。执行一次下方恢复步骤后即可正常升级：

```bash
git stash                 # only if you have local changes
git fetch origin
git reset --hard origin/main
git stash pop             # only if you stashed
```

你的数据不受影响：`./data`、`pgdata` 卷和 `./skills` 均不在 git 历史中。

#### 方式 1：一键更新脚本

```bash
cd ARTEX
./update.sh
```

脚本会按需执行 `git pull`，然后提供两种模式：**① Docker 更新**（重新构建面板、runner 与沙箱镜像，并重建 `artex` 和 `artex-runner`）或 **② 本地构建更新**（重新构建前端静态资源并重新编译 `./artex`，重启进程后生效）。

#### 方式 2：Docker（Compose 或 GHCR 镜像）

```bash
cd ARTEX
git pull
docker compose build artex artex-runner
docker compose --profile build-only build artex-worker artex-egress-proxy
docker compose up -d artex artex-runner
docker image prune -f            # optional
```

`--profile build-only` 构建可确保按任务启动的沙箱镜像与最新代码保持同步，效果等同于 `./update.sh`；若省略此步骤，当拉取的更新改动了 `Dockerfile.worker` 或 `Dockerfile.egress-proxy` 时，运行中的服务栈仍会沿用旧镜像（#900）。

如果直接运行预构建的 `ghcr.io/baarai/artex` 容器，请拉取新标签（`docker pull ghcr.io/baarai/artex:latest` 或固定版本 `:v<version>`），并使用相同的 `/app/data` 和 `/app/keys` 挂载重新创建容器。如果运行的是预构建 Compose 服务栈，更新命令为：

```bash
docker compose -f docker-compose.ghcr.yml --profile build-only pull
docker compose -f docker-compose.ghcr.yml up -d
```

#### 方式 3：预构建二进制文件

下载新版 zip 压缩包、停止旧进程、覆盖 `artex` 和 `skills/`（保留 `config.json` 和 `data/`），然后重启：

```bash
cp -r <extracted dir>/skills ./ && cp <extracted dir>/artex ./
./start.sh
```

#### 方式 4：从源码构建

```bash
git pull
cd web && npm ci && npm run build:static && cd ..
cp -r web/out server/webui/dist
CGO_ENABLED=0 go build -tags embedui -o artex ./cmd/artex
# restart ./start.sh
```

---

## 本地开发

```bash
./dev.sh    # backend(:8787) + traffic proxy(:8788) + frontend next dev(:5173) → http://localhost:5173
```

- 后端：`go run ./cmd/artex`（不带 `-tags embedui` 时不内嵌前端）
- 前端：`cd web && npm run dev`（`/api` 反向代理至后端，支持热重载）
- 测试：`go test ./...`
- 本地复现快速 CI 检查：`./scripts/verify.sh`（加 `--full` 启用 `-race` 与静态前端构建；加 `--security` 运行 `govulncheck`）
- 安全扫描：安装 `govulncheck` 后执行 `./scripts/verify.sh --security`（CI 会在每次 push 和 pull request 时运行）
- Mock 预览（无需后端）：`cd web && NEXT_PUBLIC_MOCK=1 npm run dev`

---

## 系统架构

ARTEX 是一套**由 LLM 多智能体驱动的自主渗透测试系统**：Go 单体后端（内嵌 Next.js 界面）+ PostgreSQL。智能体能力由 [`norma`](https://github.com/Autumn-27/norma) SDK（`agentcore` / `tool` / `permission` / `harness` / `memory` / `transcript`）提供。系统以**双图谱架构**为核心，并辅以两项自主协作机制：**执行器之间的过程级信息交换**与**规划器的跨轮次共享待办清单**。

```mermaid
flowchart TB
  subgraph FE["Frontend Next.js (go:embed embedded single binary)"]
    UI["Dashboard · Tasks · Assets · Coverage graph · Traffic · Workspace · System settings"]
  end
  subgraph SRV["server (Go net/http)"]
    API["REST /api/*  JWT auth  SSE"]
    ENG["engine scheduling loop"]
    MGR["Manager  task/engine/store lifecycle"]
  end
  subgraph AG["agent (norma SDK)"]
    GO["goals  goal decomposition + scope extraction"]
    PL["planner  the planner (sole intent generator)"]
    WK["worker  executor ×N"]
    MA["mainagent  human-in-the-loop"]
  end
  subgraph DB["PostgreSQL"]
    AGRAPH["Asset graph  assets / companies / task_scope"]
    EGRAPH["Exploration graph  exploration_nodes / anchors / activity"]
  end
  subgraph SUB["Supporting subsystems"]
    PROXY["Traffic recording proxy  MITM + CA tracing"]
    GUARD["guard / intercept  tool approval gate"]
    ENR["enrich  DNS / HTTP async enrichment"]
    EXT["MCP · skills · memory · report"]
  end

  UI -->|HTTP| API
  API --> MGR --> ENG
  ENG --> PL
  ENG --> WK
  API --> MA
  API --> GO
  PL --> DB
  WK --> DB
  MA --> DB
  GO --> DB
  WK -->|"Bash / HTTP fully traced"| PROXY
  WK --> GUARD
  WK --> ENR
  PL -.-> EXT
  WK -.-> EXT
  MA -.-> EXT
```

| 层级 | 职责 |
| --- | --- |
| **Frontend** | 通过 `go:embed` 内嵌的 Next.js 静态导出；涵盖任务、资产、探索与覆盖率图谱、流量及人工介入对话 |
| **server** | `net/http` 路由、JWT 鉴权、SSE；`Manager` 管理任务、引擎与数据库存储 |
| **engine** | 每个任务包含 1 个 `plannerLoop` + N 个执行器 goroutine；负责意图认领、超时/暂停/排空 |
| **agent** | goals / planner / worker / mainagent；`ToolSet` 将双图谱封装为 LLM 工具 |
| **db** | PostgreSQL 持久化（pgx）；启动时自动应用内嵌 schema 与编号迁移 |
| **Supporting** | 录制型 MITM 代理、审批闸门、异步信息增强、MCP/技能/记忆/报告 |

代码级全景（执行流程、信任边界、设计决策）请参阅 [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md)；启动流程、配置优先级、备份与密钥轮换请参阅 [docs/OPS.md](docs/OPS.md)。

---

## 安全策略

请通过 GitHub Security Advisories 私下报告漏洞，详见 [SECURITY.md](SECURITY.md)。

运行期安全特性：

- **静态机密加密**：LLM 密钥/代理/网关请求头、MCP 环境变量、任务凭据、通知配置、聊天机器人令牌、搜索密钥、代理配置、自定义工具执行规范、抓包代理重写规则以及流量证据快照均使用 `keys/secret.key`（或 `ARTEX_SECRET_KEY`）通过 AES-256-GCM 加密。存在加密数据但无可用密钥时，ARTEX 拒绝启动。
- **首次认领保护**：`/setup` 需要启动时打印的一次性令牌；界面默认绑定到 `127.0.0.1`。
- **登录防护**：按客户端 IP 限制每分钟 10 次尝试，并可通过 `ARTEX_TRUSTED_PROXIES` 在反向代理后准确识别真实客户端。
- **不可信工具输出**：默认对所有智能体封装为数据边界（提示词注入防护边界）。
- **发行完整性**：发行压缩包附带 SHA-256 校验和、CycloneDX SBOM 与 GitHub 构建溯源证明。

---

## 关于本项目

本仓库是 ARTEX 的活跃维护社区延续版本，原项目由 [Autumn-27](https://github.com/Autumn-27) 创建。它在相同的 AGPL-3.0 协议下独立演进并包含专属特性与修复，变更记录见 [CHANGELOG.md](CHANGELOG.md)。原仓库现已不再公开，因此上方链接指向原作者主页。

---

## 参考与致谢

- [Cairn](https://github.com/oritera/Cairn)
- 审批详情界面灵感来自 [AegisHook](https://github.com/RuoJi6/AegisHook)

---

## 开源协议与免责声明

### 开源协议

本项目采用 **GNU Affero General Public License v3.0 (AGPL-3.0)** 协议授权，完整条款请参阅 [LICENSE](LICENSE)。

任何人均可以使用、修改和分发本项目，但**衍生作品同样必须以 AGPL-3.0 协议开源**；特别是，**如果你修改了本项目并通过网络向用户提供服务（例如作为在线服务运行），你必须向这些用户提供对应的完整源代码**。

> **重要提示**：开源协议本身不限制软件的用途。以下使用限制与免责声明为维护者附加的条款。

**ARTEX 是一款攻防安全工具。请仅针对你本人拥有的系统，或已获得明确书面授权的目标进行测试（自有实验环境、所属组织资产，或漏洞赏金/漏洞披露计划中处于公开范围并遵循交战规则的目标）。任何未经授权的使用均违反本条款。**

### 允许的使用范围

- 阅读、学习与研究本项目源代码；
- 在你本人拥有的系统或隔离的实验环境中运行；
- 在已获授权的漏洞赏金或漏洞披露项目中，于公开范围与交战规则内运行；
- 学术研究与代码审计。

### 禁止的行为

- 未经所有者明确授权，对任何网站、在线服务或联网系统进行扫描、探测、利用或攻击；
- 超出项目公开范围或违反交战规则进行测试；
- 非法入侵、窃取数据、敲诈勒索、拒绝服务或任何破坏性、违法犯罪活动；
- 任何违反你所在国家或地区法律法规的行为。

### 合规责任

用户必须遵守所在国家或地区关于网络安全、数据保护与计算机犯罪的全部法律法规。**因使用本工具而产生的一切法律责任与后果均由用户自行承担。**

### 免责声明

本项目按「现状」提供，不附带任何明示或暗示的担保。作者及贡献者不对因使用本工具（无论是否规范使用）导致的任何直接或间接损失、数据丢失、系统损坏或法律纠纷承担责任。**下载、安装或使用本项目即表示你已阅读、理解并同意上述全部条款。**

## 容器沙箱（默认 `ARTEX_SANDBOX=required`）

> **破坏性变更：** `ARTEX_SANDBOX` 默认设为 `required`。智能体命令（`Bash`、shell、自定义命令/脚本工具）会通过 `artex-runner` 在按任务创建的一次性 `artex-worker` 容器中执行，而非直接在面板容器内运行。若 `artex-runner` 不可用，ARTEX 将拒绝启动新任务并暂停正在运行的任务，不回退至本地执行。如需在本地开发时显式关闭，请设置 `ARTEX_SANDBOX=off`（启动时会打印醒目警示横幅，并在每个任务的事件日志中写入 `sandbox=off`）。

runner、worker 与 proxy 服务均已纳入 `docker-compose.yml` 和 GHCR Compose 文件。`install.sh` 与 `update.sh` 会自动生成 `ARTEX_RUNNER_TOKEN` 并构建这三个镜像：

```bash
./install.sh          # first install
./update.sh           # existing checkout
```

从源码检出手动构建：

```bash
# Set ARTEX_RUNNER_TOKEN in .env once: paste after ARTEX_RUNNER_TOKEN= what the
# next command prints. Compose runs no command it finds in .env.
openssl rand -hex 32
docker compose build artex artex-runner
docker compose --profile build-only build artex-worker artex-egress-proxy
docker compose up -d
```

在 `.env` 中写入类似 `ARTEX_RUNNER_TOKEN=$(openssl rand -hex 32)` 的内容，会把这段字面字符直接当作令牌，导致所有安装环境使用完全相同的令牌。控制面板与 `artex-runner` 会拒绝使用包含 `$(` 或 `${` 的令牌启动。

从已发行镜像启动：

```bash
# ARTEX_RUNNER_TOKEN must be set in .env.
docker compose -f docker-compose.ghcr.yml --profile build-only pull
docker compose -f docker-compose.ghcr.yml up -d
```

`docker-compose.sandbox.yml` 仅作为现有命令的兼容覆盖文件保留，现已不再必需。

关于 runner API、按任务隔离的内部网络、HTTP/SOCKS5 出口白名单代理及安全边界，详见 [`docs/SANDBOX.md`](docs/SANDBOX.md)。
