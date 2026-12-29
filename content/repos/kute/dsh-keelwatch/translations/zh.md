<!-- Keep these links. Translations will automatically update with the README. -->
[Deutsch](https://zdoc.app/de/kute/dsh-keelwatch) | 
[Español](https://zdoc.app/es/kute/dsh-keelwatch) | 
[Français](https://zdoc.app/fr/kute/dsh-keelwatch) | 
[日本語](https://zdoc.app/ja/kute/dsh-keelwatch) | 
[한국어](https://zdoc.app/ko/kute/dsh-keelwatch) | 
[Português](https://zdoc.app/pt/kute/dsh-keelwatch) | 
[Русский](https://zdoc.app/ru/kute/dsh-keelwatch) | 
[中文](https://zdoc.app/zh/kute/dsh-keelwatch)

# dsh-keelwatch

![仪表盘](https://kute.github.io/dsh-keelwatch/images/dashboard.png)

> 上图使用仪表盘的示例数据模式（`?demo=1`）展示界面布局；实际运行时页面将显示你自己的会话数据。

Keelwatch 帮助你在升级 DeepSeek Harness（DSH）之前回答一个非常实际的问题：**你的会话所依赖的工具是否仍然能够正常工作？** 版本 2 将实时插件监控与本地 CLI 相结合，用于排查诊断、升级演练与恢复。

| 问题 | 你看到的现象 | Keelwatch 的作用 |
|:---|:---|:---|
| 插件静默失效 | DSH 正常启动，但某项能力消失了 | 读取每个 bundle 的加载结果，并报告具体失败的包 |
| 升级后会话丢失某个工具 | 此前成功的调用消失或参数结构发生变化 | 将此前的直接调用与最新请求头中的工具名称及输入 Schema 进行比对 |
| DSH 无法启动 | GUI 和对话报告均不可用 | 检查本地清单与补丁，与检查点进行比对，并可恢复由 Keelwatch 托管的配置 |
| 上游已更新，下次重装即损坏 | 今天还能用，升级后就崩溃 | 将声明的依赖版本范围与镜像源比对，并对漂移分级（major / minor / patch） |
| 单个损坏的工具被无限重试 | Token 持续消耗，对话轮次变慢 | 可按会话和工具启用冷却保护；用户主动取消和刹车拦截不计入失败 |
| Token 成本成谜 | 账单很高，却无从归因 | 按来源归因表层 Token（`user` / `model` / `tool` / `plugin:xxx`），并列出开销最高的单条消息 |

## 首先，什么是 bundle？

DSH **配置文件（profile）**（`~/.dsh/profiles/<name>/`）是多个插件的组合。你安装的基本单元称为 **bundle**：即一个 npm 包加上一份配置补丁（`cordis.patch.yml`），用于向配置文件插入若干插件*行（row）*。因此，“某个插件坏了”既可能意味着包加载失败，也可能意味着某一行配置有误。报告中的 `bundles:` 行代表包层，`row` 代表配置层。

## 安装

```sh
# Choose one source. Use a separate profile for testing.
dsh plugin --profile keelwatch-verify add @kutebai/dsh-keelwatch

# Local tarball from npm pack or a release
dsh plugin --profile keelwatch-verify add ./kutebai-dsh-keelwatch-2.0.0.tgz

# Repository with prebuilt lib/
dsh plugin --profile keelwatch-verify add github:kute/dsh-keelwatch

# Local development (directory link; rebuild + restart after changes)
pnpm install --frozen-lockfile
pnpm build
dsh plugin --profile keelwatch-verify add "$PWD"
```

**在 DSH 插件市场中**：没有中央索引——请在「插件 → 发现 → 添加索引源」中添加以下 URL：

```
https://kute.github.io/dsh-keelwatch/index.json
```

支持的 DSH 版本范围：`>=0.3.0-rc.2 <0.4.0-0 || >=0.4.0-rc.1 <0.5.0-0`。本包需要 Node `>=22.19`。CI 中使用的 DSH 启动器需要 `^24.22.3 || >=26.13.1`。如需配合 DSH 0.2.x，请使用 Keelwatch 0.4.3。

## CLI：检查升级

如果在源码检出目录中运行，请将下方的 `keelwatch` 替换为 `node lib/cli.js`。在已安装本包的 npm 项目中，请使用 `./node_modules/.bin/keelwatch`。默认配置文件为 `web`；如需操作其他配置文件，请显式传入 `--profile`。输出格式为 JSON。`--out file.json` 会创建新文件并拒绝覆盖已有文件。

```sh
keelwatch doctor --profile keelwatch-verify
keelwatch preflight --profile keelwatch-verify --target 0.4.0-rc.1 --candidate ./my-bundle
keelwatch sessions --profile keelwatch-verify
keelwatch incidents --profile keelwatch-verify
keelwatch impact --profile keelwatch-verify --bundle my-bundle
keelwatch simulate --profile keelwatch-verify --threshold 3
```

- `doctor`（别名 `inspect`）和 `preflight` 仅检查文件，不会导入候选代码。目标版本检查覆盖引擎范围、依赖项、补丁行以及精选兼容性提示。`preflight` 在静态检查无异常时以 **0** 退出，存在阻塞性不兼容时以 **1** 退出，存在风险、证据不足或输入无效时以 **2** 退出。`doctor` 也会以 JSON 报告非阻塞性发现并返回退出码 0。
- 其余命令需要已保存的观测记录。`sessions --from-profile old --profile new` 可跨配置文件匹配相同的会话化名。`missing` 和 `changed` 会与早期成功的直接调用进行对比；`unknown` 表示当前缺乏可用证据。仅凭存在性无法证明能够正常执行。`impact` 依赖已观测的预设和显式的 `toolToBundle` 映射。
- `simulate` 使用给定的连续错误阈值（2–100）按默认策略回放已记录的结果。`successes` 统计原本会被该策略拦截的成功调用次数。

### 运行本地演练

```sh
keelwatch rehearse --allow-exec --bin "$OLD_DSH_BIN" --repeat 2 --out before.json
keelwatch rehearse --allow-exec --bin "$NEW_DSH_BIN" --baseline before.json --with ./my-bundle
keelwatch isolate --allow-exec --bin "$NEW_DSH_BIN" --with ./bundle-a --with ./bundle-b
```

请使用指向可信 DSH `lib/bin.js` 文件以及已安装依赖的本地 bundle 的绝对路径。每次试验都会在带回环模拟模型的临时无头配置文件中运行代码。**这不提供操作系统级沙箱。** 模拟模型仅请求 `keelwatch_report` 状态。`--tool` 仅校验声明，绝不会重放捕获的工具调用。`--profile` 会将观测到的需求与无头请求头进行比对，后者可能与 Web 预设存在差异。基线对比会标记被移除或发生变更的工具。`isolate` 需要一个通过的基础配置和一组可复现的失败组合，并将声明的依赖项保持在一起。

### 保存基线与恢复

```sh
keelwatch checkpoint --profile keelwatch-verify
keelwatch scenario --profile keelwatch-verify --tool read --out read.json
# After the change, exercise the tool in DSH and let observations flush.
keelwatch verify --profile keelwatch-verify --scenario read.json
keelwatch diff --profile keelwatch-verify
keelwatch recover --profile keelwatch-verify --dry-run
```

请在**执行变更之前**，且在本次运行中观测到活跃行和一次成功的直接调用后创建检查点。每个配置文件保留一个检查点。`verify` 会检查最新会话或 `--session <pseudonym>` 自启动以来是否具备匹配的 Schema 以及成功的直接调用结果；若缺少证据或检查失败，则返回退出码 1。

请仔细查看 `configChanges` 和 `canRestoreRow`。要应用预览变更，请使用**当前的** `patch` 标识符运行 `keelwatch recover --profile keelwatch-verify --confirm <patch>`。恢复操作会先备份补丁文件，且仅修改由 Keelwatch 托管的 `config`。包版本、其他配置行以及手写 YAML 均保持不变。重启并重新验证即可。

## 配置

选择配置文件覆盖项的管理方式：

1. **Web GUI** — 插件 → `@kutebai/dsh-keelwatch` → 配置。保存时会校验配置值，创建备份后将该行的 `config` 替换为单行 JSON 映射。
2. **YAML** — 直接编辑 `~/.dsh/profiles/<profile>/cordis.patch.yml`。GUI 会将手写的块级映射视为只读。

```yaml
- id: keelwatch
  config:
    driftRadar:
      enabled: true
      checkIntervalHours: 24     # 0 = scan at startup only
      alertLevel: major          # major | minor | all
      whitelist: []
      registryUrl: ''            # empty = https://registry.npmjs.org
      requestTimeoutMs: 8000
    failureBrake:
      enabled: false             # enable with log to observe without blocking
      action: log                # log | brake
      maxConsecutiveErrors: 5
      thresholds: {}             # e.g. {read: 3}
      cooldownMinutes: 10
      windowSize: 0              # 0 = off; otherwise 5–200 results
      failurePercent: 80         # 10–100; applies to a full window
      maxBackoff: 1              # 1–32; failed probes double the cooldown up to this multiple
      tools: []
      exclude: []
      neverBrake: [ask_user_question]
    costAttribution:
      enabled: true
      captureRuntime: true       # session and incident timeline
      previews: false            # opt in to 100-character message excerpts
      retentionDays: 7
      topN: 10
      toolToBundle: {}
    dashboard:
      enabled: false        # opt-in: serves /keelwatch/dashboard
      refreshSeconds: 30    # 10-600
```

## 仪表盘（按需开启，默认关闭）

在插件配置页面或 YAML 中启用：

```yaml
dashboard:
  enabled: true       # default false
  refreshSeconds: 30  # 10–600
```

从配置页面点击 **打开仪表盘 ↗**，或在同一 DSH 源站访问 `/keelwatch/dashboard`。使用 `?demo=1` 查看合成示例数据，或使用 `?lang=en` 切换至英文界面。

八个标签页涵盖能力、会话、追踪、用量、事件、变更、保护以及升级/恢复。支持按会话或工具筛选，并可导出包含时间戳、计数、事件类型、错误码和耗时的事件摘要。标签页下方展示 bundle 健康度、依赖漂移、刹车状态、工具耗时、Token 来源、高开销消息、七日趋势和近期历史。

请确保 DSH 仅绑定到回环地址。当宿主公布 GUI Token 时，仪表盘、状态、配置和历史路由均要求携带该 Token；否则在存在 `Origin` 时将其主机名与 `Host` 比对，不含 `Origin` 的请求可通过。关闭仪表盘仅移除仪表盘和状态路由。

## 检测运行机制

| 检查项 | 触发时机 |
|:---|:---|
| Bundle 健康度（是否存在加载失败？） | 启动后 5 秒执行，启用雷达后按计划周期检查 |
| 依赖漂移 | 启动时执行，随后每隔 `checkIntervalHours` 小时检查一次 |
| 失败刹车 | 实时运行：每次调用后计数，下次调用前执行拦截 |
| Token / 耗时 | 实时累计，按需汇总 |

`checkIntervalHours`（默认 24，`0` 表示仅启动时扫描）用于设置周期检查间隔。报告与仪表盘请求共享短期扫描缓存，必要时会触发全新扫描。

## 通知方式

1. **日志** — 严重发现也会写入 `stderr`（例如 `~/Library/Logs/dsh-web.err.log`），无需打开会话即可留存。
2. **插件页面** — *近期检测* 列表，每条记录包含时间、级别以及一行双语摘要。
3. **对话** — 调用 `keelwatch_report` 获取完整报告及结论。

它绝不会向你的对话中注入监控噪音：主动推送会消耗上下文，按需拉取更干净。

## 历史记录存储位置

| 位置 | 内容 |
|:---|:---|
| 插件页面 → 近期检测 | 最近 20 条记录：时间、级别、中英双语 |
| `$DSH_HOME/keelwatch/profiles/<profile>/history.jsonl` | 原始记录（`kind`/`level`/`en`/`zh`/`detail`/`at`） |
| `GET /keelwatch/history?limit=50` | 通过 HTTP 获取相同数据 |

`DSH_HOME` 默认为 `~/.dsh`。在 2.0 中每个配置文件都有各自独立的目录，旧版共享的历史记录和刹车文件将被忽略。历史记录会按 500 条和 `retentionDays`（默认 7 天）进行压缩。`runtime.json` 最多保留 64 个会话和 512 条近期事件。运行时与刹车状态（`brake.json`）每 30 秒及正常卸载时落盘一次。显式创建的 `checkpoint.json` 会一直保留，直到被替换或删除。

记录器仅保存会话与调用的化名、名称、Schema 指纹、用量及结果状态，不会记录提示词、工具参数或返回结果。将 `captureRuntime` 设为 `false` 即可停止录制运行时快照；当雷达或仪表盘仍处于启用状态时，仅关闭成本归因不会停止录制，既有文件也会保留。开启 `previews: true` 可能会在实时报告和仪表盘中展示消息摘要。请将检查点、配置备份和导出文件视为私密数据妥善保管。

## 报告说明

```
keelwatch_report                                    # status (default)
keelwatch_report action=capabilities                 # registry and row states
keelwatch_report action=sessions                     # recent session changes
keelwatch_report action=incidents                    # recent grouped errors
keelwatch_report action=impact bundle=<pkg name>     # affected rows, presets and sessions
keelwatch_report action=disable bundle=<pkg name>   # turn off a broken bundle
```

每个部分均同时附带 `EN:` 与 `ZH:` 读数，报告末尾以一条 `Conclusion` 明确告知你是否需要采取行动：

```
[1] Bundles 插件包            29 tracked, no load errors
[2] Dependency drift 依赖漂移 19 scanned, 2 findings (minor)
[3] Failure brake 失败刹车    disabled in configuration
[4] Tool time 工具耗时        per tool: calls, errors, total, p95
[5] Tokens 上下文成本          surface / total per session, by source kind
[6] Conclusion 结论           incomplete if coverage is insufficient
Runtime 运行诊断              profile, DSH version, pending rows, changes, incidents
```

阅读提示：

- `bundles` 为包层统计（包含随附但已禁用的 bundle）；`drift` 仅扫描磁盘上实际存在 `package.json` 的包，因此两者数量可能不同。
- 在 `alertLevel: major` 下显示 `no findings` 仅表示没有跨越主版本边界；设为 `all` 即可查看次版本漂移。
- `unattributed` 表示来源不可用，例如某条消息早于启动时间或其记录已过期。

## 有意不做的事情

超时、取消和重复调用提醒由宿主负责。Keelwatch 不会干涉正在执行的调用，也不会修改插件源码。

## 归因准确度

| 维度 | 准确度 |
|:---|:---|
| 会话总用量、上下文压力 | 精确（来自宿主 `ctx.tokenMeter`） |
| 按消息来源类型划分的 Token | 对 Keelwatch 加载后观测到的事件精确 |
| 单工具耗时与错误率 | 基于匹配到执行与最终结果的调用；p95 使用每个工具最近的 200 个样本 |
| 归因至 npm 包 | 依赖显式工具映射或插件提供的来源标签 |

## 开发

```sh
pnpm install --frozen-lockfile
pnpm build      # tsc -> lib/ ; browser half src/client/index.js -> lib/client.js
pnpm typecheck
pnpm test
pnpm market:check
pnpm verify:host "$OLD_DSH_BIN" "$NEW_DSH_BIN"
pnpm verify:web "$NEW_DSH_BIN"  # requires Google Chrome
pnpm measure                    # synthetic tools/result observer timings
```

开发请使用 pnpm 11。`test/e2e-cordis.test.mjs` 会使用真实的 Cordis 挂载插件。仅静态注入 `tools`。定时器通过 `std:timer`、旧版 `timer` 服务或绑定生命周期的 Node 定时器解析。

验证与回滚：[VERIFY.md](VERIFY.md)、[scripts/rollback.sh](scripts/rollback.sh)。

## 许可证

[MITNC-1.1](LICENSE)（MIT + No Capture License）——源码可用，但并非 OSI 开源许可证。
