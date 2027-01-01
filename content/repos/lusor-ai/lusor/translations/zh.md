[![Lusor：将 Agent 带入移动端。真实云端 iPhone 与 Android。开源。](.github/assets/lusor-readme-header.png)](https://youtu.be/lK5igqFrYGY)

<p align="center">
  <a href="https://trendshift.io/repositories/401314?utm_source=repository-badge&amp;utm_medium=badge&amp;utm_campaign=badge-repository-401314" target="_blank" rel="noopener noreferrer"><img src="https://trendshift.io/api/badge/repositories/401314" alt="lusor-ai/lusor | Trendshift" width="250" height="55"/></a>
</p>

<p align="center">
  <a href="https://youtu.be/lK5igqFrYGY"><strong>观看产品视频</strong></a>
</p>

<p align="center">
  <a href="https://docs.lusor.ai"><img src="https://badgen.net/badge/docs/docs.lusor.ai/111111" alt="Docs"></a>
  <a href="https://www.npmjs.com/package/@lusor/sdk"><img src="https://badgen.net/npm/v/@lusor/sdk?color=111111&label=%40lusor%2Fsdk" alt="@lusor/sdk on npm"></a>
  <a href="https://www.npmjs.com/package/lusor-ai"><img src="https://badgen.net/npm/v/lusor-ai?color=111111&label=lusor-ai" alt="lusor-ai on npm"></a>
  <a href="NOTICE"><img src="https://badgen.net/badge/license/MIT/111111" alt="MIT license"></a>
  <a href="https://github.com/lusor-ai/lusor"><img src="https://badgen.net/github/stars/lusor-ai/lusor?color=111111&label=stars" alt="GitHub stars"></a>
</p>

<p align="center">
  <a href="https://x.com/lusor_ai"><img src="https://img.shields.io/badge/Follow%20on%20X-000000?style=for-the-badge&logo=x&logoColor=white" alt="Follow on X"></a>
  <a href="https://discord.gg/9tET4gQPV4"><img src="https://img.shields.io/badge/Join%20the%20Discord-5865F2?style=for-the-badge&logo=discord&logoColor=white" alt="Join the Discord"></a>
</p>

<!-- Keep these links. Translations will automatically update with the README. -->
[Deutsch](https://zdoc.app/de/lusor-ai/lusor) | 
[English](https://zdoc.app/en/lusor-ai/lusor) | 
[Español](https://zdoc.app/es/lusor-ai/lusor) | 
[Français](https://zdoc.app/fr/lusor-ai/lusor) | 
[日本語](https://zdoc.app/ja/lusor-ai/lusor) | 
[한국어](README.ko.md) | 
[Português](https://zdoc.app/pt/lusor-ai/lusor) | 
[Русский](https://zdoc.app/ru/lusor-ai/lusor) | 
[简体中文](README.zh-CN.md)

**通过 Claude、ChatGPT、Cursor、Codex、Grok、Hermes 或 Pi，或使用 `@lusor/sdk` 与 `npx lusor-ai` 编写代码，直接驱动真实的 iPhone 和 Android 应用。**模拟器用于测试你自己构建的应用，而 Lusor 运行人们日常生活中真正使用的真实应用。iOS 模拟器只能运行你自行编译的应用，无法从 App Store 安装应用，也不具备已登录的消费者状态；Lusor 则能在你自己的手机或云端 Lusor Phone 上对真实 iOS 和 Android 应用进行抓取（scrape）、爬取（crawl）和交互。当流程已知时，可以运行确定性的 `phone.*` 脚本；当界面发生变化时，可自动回退给 AI Agent 处理；你还可以通过 CDP 将 Playwright 连接到 Android 上的 Chrome。

| 起步方式 | 命令或 URL |
| --- | --- |
| 本地 CLI | `npx lusor-ai` |
| 远程 MCP | `https://mcp.lusor.ai/mcp` |
| Kits 与 App Skills | `npx skills add lusor-ai/lusor` |

- **本地 Android CLI。**无需 Mac，也无需 Lusor 账号，即可通过 Wi-Fi（`adb connect` 或无线调试）、USB `adb` 或 Android 模拟器运行 `npx lusor-ai`。
- **本地 iPhone CLI。**在本地通过 `npx lusor-ai` 控制 iPhone 需要一台装有 Xcode 的 Mac，用于通过隔离隧道（`--wda-url`）、USB `iproxy` 或 iOS 模拟器运行 Lusor WebDriverAgent 运行器。
- **iOS 27 个人 iPhone 配对。**TestFlight 测试版应用支持无需电脑直接通过 Wi-Fi 配对 iPhone（需 Lusor 账号）。iOS 17 至 26 请通过 Lusor for Mac 进行配对。
- **Lusor Cloud Phones。**云端托管的 Android 手机（每台 $40/月）无需本地硬件，需 Lusor 账号及对应套餐。
- **Lusor Earn（试点候补名单）。**如果你希望在试点计划中托管闲置手机或移动设备机架，请在 [lusor.ai/earn](https://lusor.ai/earn) 申请。本地 CLI 工具绝不会将手机纳入该计划。
- **按需本地录屏。**仅当你传入 `--record` 时，本地 CLI 才会录制视频，并将 `recording.mp4` 和 `steps.json` 保存在你的本机上。
- **AndroidWorld 基准测试。**2026 年 11 月 9 日的 Lusor 生产构建版本在 AndroidWorld 上获得 Mobilerun 评分器 116/116、Google 原始评分器 114/116 的成绩，单任务中位耗时 48.2 秒，全部任务模型总成本 $2.95。详见 [AndroidWorld 测试结果](https://lusor.ai/benchmarks/androidworld)。本仓库中的开源 CLI 和本地运行器尚未参与该基准测试。

[文档](https://docs.lusor.ai) · [llms.txt](https://docs.lusor.ai/llms.txt) · [Earn](https://lusor.ai/earn) · [Lusor 与同类工具对比](#how-lusor-compares)

欢迎为本仓库点亮 Star，关注最新动态。

## 使用 AI Agent 一键配置（1 条提示词）

将以下提示词粘贴到 Claude Code、Codex、Cursor、ChatGPT、Grok、Hermes、OpenCode 或 Pi 中：

```text
Set up Lusor for my iPhone or Android. Read https://lusor.ai/agent-onboarding/SKILL.md, help me connect my phone locally or through Lusor MCP, then verify the connection by reading one screen in Settings. Ask before changing configuration or spending credits.
```

完整指南：[onboarding.md](onboarding.md) · [lusor.ai/agent-onboarding/SKILL.md](https://lusor.ai/agent-onboarding/SKILL.md)

## 基于 Pi 构建

Lusor 运行在 [Pi](https://pi.dev) 编程 Agent 运行时（`@earendil-works/pi-coding-agent`）之上。统一的窄腰层 `InteractEngine` 将编程 Agent、`@lusor/sdk` 与 `npx lusor-ai` 连接到确定性 `phone.*` 脚本、分代 `{ ref, seq }` 快照引用以及真实的 Android 和 iPhone 驱动。架构详解请参阅 [lusor.ai/blog/built-on-pi](https://lusor.ai/blog/built-on-pi)。

```text
Coding agent / @lusor/sdk / npx lusor-ai
  -> Pi agent loop + InteractEngine narrow waist
  -> phone.* code + generational { ref, seq } snapshot refs
  -> Android driver (Wi-Fi, USB, Emulator) | iPhone driver (tunnel WDA, USB, Simulator)
  -> Or Lusor Cloud (hosted Android/iPhone, Vault, SMS/Mail, Lusor Internet)
```

## 在你自己的手机上快速开始（无需注册）

无需 Lusor 账号，即可在本地直接控制真实手机。本地控制支持通过 Wi-Fi（`adb connect` 和无线调试）、USB `adb` 以及 Android 模拟器连接 Android；支持通过隔离隧道 WebDriverAgent（`--wda-url`，例如加密的 CoreDevice 隧道或 SSH 回环转发）、USB `iproxy` 以及 iOS 模拟器连接 iPhone。

```bash
# 1. List connected Android phones and iPhone WDA runners
npx lusor-ai devices

# 2. Read an app screen as Markdown (no model key required)
npx lusor-ai scrape app://settings --formats markdown

# 3. Inspect a screen with generational { ref, seq } snapshot refs, then tap a ref
ID=$(npx lusor-ai interact app://settings --direct '[{"type":"state"}]' | jq -r .id)
npx lusor-ai interact --id "$ID" --direct '{"type":"tap","ref":"e2","seq":1}' --formats markdown
npx lusor-ai interact --id "$ID" --stop
```

`npx lusor-ai devices` 示例输出：

```json
[
  {
    "serial": "emulator-5554",
    "state": "device",
    "model": "sdk_gphone64_arm64",
    "product": "sdk_gphone64_arm64",
    "device": "emu64a"
  }
]
```

`npx lusor-ai scrape app://settings --formats markdown` 示例输出：

```json
{
  "status": "completed",
  "markdown": "# Settings\n- **Network & internet**: Mobile, Wi-Fi, hotspot\n- **Connected devices**: Bluetooth, pairing\n- **Apps**: Assistant, recent apps, default apps\n- **Battery**: 100%\n- **Display & touch**: Dark theme, font size, brightness",
  "metadata": {
    "url": "app://settings",
    "sourceURL": "app://settings",
    "title": "Settings",
    "app": "com.android.settings",
    "screensRead": 2,
    "reachedEnd": true,
    "durationMs": 4120
  },
  "error": null
}
```

### 将 Lusor 添加到你的编程 Agent

一条命令即可将所有 Lusor Kits 和 App Skills 安装到你的编程 Agent 中：

```bash
npx skills add lusor-ai/lusor
```

通过 Lusor MCP 服务器 `https://mcp.lusor.ai/mcp` 将你的手机连接到各类 AI 应用（使用 Lusor 账号登录，AI 应用不会接触到任何密钥），或者从 [`packages/pi`](packages/pi) 安装 MIT 协议的 Pi 扩展 `@lusor/pi-phone-use`。

| 应用 | 添加 Lusor |
| --- | --- |
| [Claude Code](https://docs.lusor.ai/connect/claude) | `claude mcp add --transport http lusor https://mcp.lusor.ai/mcp` |
| [Codex](https://docs.lusor.ai/connect/codex) | `codex mcp add lusor --url https://mcp.lusor.ai/mcp`，然后运行 `codex mcp login lusor` |
| [Pi](https://docs.lusor.ai/connect/pi) | `pi mcp add lusor --url https://mcp.lusor.ai/mcp`，然后运行 `pi mcp login lusor`（或使用 `@lusor/pi-phone-use`） |
| [Hermes](https://docs.lusor.ai/connect/hermes) | `hermes mcp add --url https://mcp.lusor.ai/mcp --auth oauth lusor` |
| [Cursor](https://docs.lusor.ai/connect/cursor) | [将 Lusor 添加到 Cursor](cursor://anysphere.cursor-deeplink/mcp/install?name=lusor&config=eyJ1cmwiOiJodHRwczovL21jcC5sdXNvci5haS9tY3AifQ==) |
| [Claude](https://docs.lusor.ai/connect/claude)、[ChatGPT](https://docs.lusor.ai/connect/chatgpt)、[Grok](https://docs.lusor.ai/connect/grok) | 使用 `https://mcp.lusor.ai/mcp` 添加自定义连接器 |

如果编程 Agent 直接读取文档，请引导其访问 [docs.lusor.ai/llms.txt](https://docs.lusor.ai/llms.txt) 和 [面向 AI Agent 的文档](https://docs.lusor.ai/connect/for-agents)。

---

## Lusor Kits 与 App Skills

本仓库将移动端自动化知识划分为两个采用 MIT 协议的层级：

- **App Skills（[`skills/`](skills)）。**紧凑的单应用导航手册，教导 Agent 在特定应用中控件的位置、有效步骤以及需要避开的陷阱。
- **Lusor Kits（[`kits/`](kits)）。**可直接运行的面向结果的任务包，结合了确定性 `phone.*` 脚本、界面偏离时的 Pi Agent 回退机制、显式声明的权限与暂停闸门、JSON Schema（`output.schema.json`）以及经过真机验证的输出示例（`sample-output.json`）。

### 可用的 Kits

| Kit | 权限 | 暂停闸门 | 返回内容 |
| --- | --- | --- | --- |
| [`mobile-qa-checkout`](kits/mobile-qa-checkout) | `read`、`act` | 除非明确要求，否则停在 Checkout Overview 页面，不会点击 Finish | 商品明细、商品小计、税费、订单总额、`finishVisible` 与 `finishTapped` |
| [`amazon-price-compare`](kits/amazon-price-compare) | `read` | 只读；除非明确要求，否则绝不加购或下单 | Buy Box 价格、标价、评分、评论数及排序后的全新/二手报价 |
| [`airbnb-stay-finder`](kits/airbnb-stay-finder) | `read` | 只读；除非明确要求，否则绝不预订或联系房东 | 低于每晚价格上限的排序房源，附带展示总价与每晚单价对比 |
| [`tiktok-video-research`](kits/tiktok-video-research) | `read` | 只读；除非明确要求，否则绝不点赞、评论或关注 | 创作者显示名称、文案、互动数据、推广标记以及结构化要点 |
| [`social-trend-to-mobile-action`](kits/social-trend-to-mobile-action) | `read`、`act` | 只读主页检查；除非明确要求，否则绝不订阅、关注、点赞、评论或私信 | 排序后的 `/v1/search` 视频发现、头部创作者筛选以及原生频道/主页详情（`writeActionExecuted: false`） |
| [`authenticated-purchase`](kits/authenticated-purchase) | `read`、`act`、`transact` | 下单前通过提示词引导进入人工审批检查点（`awaiting_human`），运行器在发送 `approve` 前校验 `MAX_TOTAL_USD`；Vault 密钥绝不会进入模型上下文 | 订单收据摘要、商品价格、税费、总额、审批状态及录屏引用 |

### 使用 `@lusor/sdk` 2.1.0 实现渐进式执行

先用确定性 `phone.*` 代码和分代 `{ ref, seq }` 快照引用高速执行。当界面在步骤中途变化时，`StaleRefError` 会拦截过期点击，让脚本重新读取 `phone.snapshot()`。如果布局变化超出了脚本的处理范围，可在同一任务 ID 上将实时会话无缝移交给 Pi Agent。

```ts
import Lusor from "@lusor/sdk";

const lusor = new Lusor({ apiKey: process.env.LUSOR_API_KEY! });

const checkoutSchema = {
  type: "object",
  properties: {
    status: { type: "string" },
    itemTotalUsd: { type: "number" },
    taxUsd: { type: "number" },
    totalUsd: { type: "number" },
    finishVisible: { type: "boolean" },
    finishTapped: { type: "boolean" },
  },
  required: ["status", "itemTotalUsd", "taxUsd", "totalUsd", "finishVisible", "finishTapped"],
};

const code = `
  const labelOf = (el) => String(el.text || el.desc || "");
  async function tapRef(pattern) {
    const snap = await phone.snapshot();
    const target = snap.elements.find((el) => pattern.test(labelOf(el)));
    if (!target?.ref) throw new Error("Missing element: " + pattern);
    try {
      await phone.tap({ ref: target.ref, seq: snap.seq });
    } catch (err) {
      if (!String(err?.message ?? "").startsWith("StaleRefError:")) throw err;
      const fresh = await phone.snapshot();
      const updated = fresh.elements.find((el) => pattern.test(labelOf(el)));
      if (!updated?.ref) throw err;
      await phone.tap({ ref: updated.ref, seq: fresh.seq });
    }
  }
  await tapRef(/add to cart/i);
  await tapRef(/cart/i);
  await tapRef(/checkout/i);
  const overview = await phone.snapshot();
  const finishVisible = overview.elements.some((el) => /finish/i.test(labelOf(el)));
  return JSON.stringify({ status: finishVisible ? "passed_to_overview" : "failed", finishVisible, finishTapped: false });
`;

const turn = await lusor.interact("app://com.swaglabsmobileapp", {
  freshLaunch: true,
  code,
  formats: ["markdown"],
});

try {
  let scriptResult: { status?: string } | null = null;
  if (typeof turn.output === "string") {
    try {
      scriptResult = JSON.parse(turn.output) as { status?: string };
    } catch {
      scriptResult = null;
    }
  }

  if (!turn.success || turn.status !== "completed" || scriptResult?.status !== "passed_to_overview") {
    const fallback = await lusor.interact(turn.id, {
      prompt: "Continue to Checkout Overview, read item totals and tax, and stop before tapping Finish.",
      formats: [{ type: "json", schema: checkoutSchema }],
    });
    console.log(fallback.data?.json);
  } else {
    console.log(scriptResult);
  }
} finally {
  await lusor.stopInteraction(turn.id).catch(() => undefined);
}
```

以下为完整的 [`mobile-qa-checkout`](kits/mobile-qa-checkout) Kit 运行器（会在进入 Overview 前填写 Swag Labs 结账信息）经验证的输出，详见 [`kits/mobile-qa-checkout/sample-output.json`](kits/mobile-qa-checkout/sample-output.json)：

```json
{
  "status": "passed_to_overview",
  "app": "com.swaglabsmobileapp",
  "items": [
    {
      "name": "Sauce Labs Backpack",
      "unitPriceUsd": 29.99,
      "quantity": 1
    },
    {
      "name": "Sauce Labs Bike Light",
      "unitPriceUsd": 9.99,
      "quantity": 1
    }
  ],
  "itemTotalUsd": 39.98,
  "taxUsd": 3.2,
  "totalUsd": 43.18,
  "finishVisible": true,
  "finishTapped": false,
  "fallbackUsed": false
}
```

---

## 更多真机演示

以下剪辑后的 iPhone 演示视频将原始运行中脱敏的步骤摘录与独立的 Kit 示例输出配对呈现。在本地运行时传入 `--record`，会在 `recording.mp4` 同目录保存操作轨迹 `steps.json`。

### TikTok 创业营销搜索

Lusor 在 TikTok 上搜索创业营销技巧并观看视频。

https://github.com/user-attachments/assets/9ab62e8a-730e-4e4d-b339-a67a0677f424

[Kit 运行器](kits/tiktok-video-research/run.ts) · [Kit 示例输出](kits/tiktok-video-research/sample-output.json) · [脱敏运行步骤](kits/tiktok-video-research/sample-steps.json)

### Airbnb 里斯本阿尔法玛（Alfama）房源搜索

Lusor 以 4 倍速在 Airbnb 上搜索里斯本阿尔法玛每晚不超过 $180 的房源。独立的 Kit 示例采用 $120 上限。

https://github.com/user-attachments/assets/d912aba7-9e8c-4021-989f-c1b9d491700b

[Kit 运行器](kits/airbnb-stay-finder/run.ts) · [Kit 示例输出](kits/airbnb-stay-finder/sample-output.json) · [脱敏运行步骤](kits/airbnb-stay-finder/sample-steps.json)

---

## 为什么选择 Lusor

- **AndroidWorld 116/116 满分。**Google Research 涵盖 20 个 Android 应用、共 116 项任务的基准测试，采用 Mobilerun 分支评分器评测。该成绩测自 2026 年 11 月 9 日的 Lusor 生产构建版本；本仓库中的开源 CLI 与本地运行器尚未参与该基准测试。[查看结果](https://lusor.ai/benchmarks/androidworld)
- **单任务中位耗时 48.2 秒，全部 116 项任务模型总成本仅 $2.95。**统计自 2026 年 11 月 9 日完整生产评测，包含辅助校验开销。
- **对前缀友好的提示词缓存。**固定块上下文省略机制会完整保留最新的 2 次 UI 读取和最新截图，同时将更早的块（每次 8 次 UI 读取或 2 张截图）压缩为简短文本摘要，从而让模型提示词缓存在长时间运行中始终保持命中。
- **人工接管与 Vault 密钥隔离。**Agent 可通过 `request_human` 在遇到歧义决策时干净地暂停，通过 `request_secret` 请求密码或 2FA 验证码。在 Lusor Cloud 会话中，已保存的 Lusor Vault 与 1Password `secrets` 会通过 `type_secret` 直接输入到手机输入框中，绝不会进入模型上下文。
- **零本地遥测。**`npx lusor-ai` 与 `@lusor/local` 不包含任何分析 SDK、使用情况信标或后台回传调用。本地任务运行只会与你连接的手机和你自己的模型服务商通信；其他外部网络请求只有在显式安装 skills 或选择启用 `--cloud` 时才会发起。
- **自有手机或云端手机任选。**既可在你自己的 Android 或 iPhone 上运行，也可在云端按需开通托管的 Lusor Phones。
- **确定性脚本与 Agent 回退兼备。**界面可预测时使用带有分代 `{ ref, seq }` 引用的 `phone.*` 代码轮次；应用出现意外变化时平滑升级为 Pi Agent 轮次。
- **一次配置，畅连七大 AI 应用。**通过 MCP 连接 Claude、ChatGPT、Cursor、Codex、Grok、Hermes 或 Pi，或使用 `npx skills add lusor-ai/lusor` 安装 Kits 与 App Skills。

---

## Lusor 与同类工具对比

| 框架 | Android + iOS 原生树（无镜像锁定） | Pi Agent + `phone.*` 脚本 + `{ ref, seq }` | 结构化应用抓取（`scrape`/`crawl`/`map`）与视频 | 提示词缓存循环、`request_human` 与 Vault | 零本地遥测 | 真机云手机 + 代理/SMS/Mail |
| --- | --- | --- | --- | --- | --- | --- |
| **Lusor** | ✓ Android（`adb` Wi-Fi、USB、模拟器）与 iOS（WDA 隧道、USB、模拟器）原生 UI 树，并支持 iOS 27 Wi-Fi 配对。 | ✓ Pi 运行时 + `codemode`、扁平 `phone.*` 脚本，以及 Android 和 iOS 上的分代 `{ ref, seq }` 引用（`StaleRefError`）。 | ✓ 本地 `scrape`、`crawl` 与 `--formats video`（iOS ReplayKit H.264 + 应用音频；Android 视频片段）。云端额外提供 `map` 与视频 `search()`。 | ✓ 面向提示词缓存的固定块上下文省略、`request_human` / `request_secret` 暂停，以及 Cloud Vault / 1Password `type_secret` 隔离。 | ✓ `npx lusor-ai` 与 `@lusor/local` 中无分析 SDK 或回传信标。 | ✓ 托管 Android 与 iPhone 集群、地理/轮换/静态 IP 与 BYOP SOCKS5、真实美国 SMS 号码以及 Agent Mail。 |
| **`phone-harness`** | 部分支持。Android 通过 `adb`；本地 iPhone 依赖 macOS iPhone 镜像或实验性的 AirPlay/蓝牙 BetterMirroring，并配合 OCR/截图。 | ✗ 由外部 Agent 驱动的 Python 辅助 CLI（`screenshot()`、`tap()`、`find_text()`）；无 Agent 运行时或分代 `{ ref, seq }` 引用。 | ✗ 仅支持屏幕捕获与 OCR/视觉读取；无 `scrape`、`crawl`、`map` 或音视频提取。 | ✗ 无提示词缓存省略循环、`request_human` / `request_secret` 暂停协议或隔离凭据 Vault。 | ✗ 默认启用可退出的产品分析 CLI 遥测（`DO_NOT_TRACK=1` 可禁用；云端调用会发送 `X-Install-Id`）。 | 部分支持。托管云端 Android 模拟器与 iPhone，可选 eSIM；无 Agent Mail 或内置按手机代理路由。 |
| **Glasshand** | ✗ 闭源托管的 iPhone 与 Mac 租赁 API，通过 HTTPS REST、控制 WebSocket 和 JPEG 截图控制（无 Android，无本地开源驱动）。 | ✗ 面向外部 Agent 的设备租赁 API，基于 HTTPS REST 与 WebSocket；无内嵌 Agent 运行时、确定性 `phone.*` 脚本或 `{ ref, seq }` 引用。 | ✗ 托管设备控制与 JPEG 截图 API；无 `scrape`、`crawl`、`map` 或视频提取。 | ✗ 无 Agent 循环、提示词缓存省略、`request_human` 暂停工具或隔离凭据 Vault。 | ✗ 仅提供闭源托管服务；无本地开源 CLI。 | 部分支持。托管专用 iPhone 与 Mac，可选 eSIM/SMS；无 Cloud Android、Agent Mail 或按手机代理路由。 |
| **Callstack `agent-device`** | ✓ 覆盖 Android 与 iOS 设备、模拟器和仿真器的原生无障碍树。 | 部分支持。通过 CLI、MCP 与 Node API 提供 `@e2` 引用、`--settle` 差异以及 `.ad` / Maestro YAML 回放；无 Agent 运行时或分代 `seq` 校验。 | 部分支持。支持会话视频录制（`record` / `--record-video`）；无 `scrape`、`crawl`、`map` 或结构化应用数据提取。 | ✗ 仅为设备驱动层；无 Agent 循环、提示词缓存省略、`request_human` 或 Vault。 | ✓ 本地开源 CLI、MCP 服务器与 Node 客户端，无内置使用遥测。 | 部分支持。直接接入第三方服务商插件（如 TestMu AI）以支持托管真机与虚拟设备，DeviceRouter（抢先体验）可路由虚拟仿真器与模拟器；无内置代理、SMS 或 Mail。 |
| **Mobilerun（`droidrun/mobilerun`）** | ✓ 原生 Android（Portal 无障碍服务）与 iOS 驱动。 | 部分支持。自定义 Python 扩展（`@tool`）、`phone.tap_text()` / `agent.do()`，以及带 Agent 接管的屏幕指纹 JSONL 宏回放；无 Pi 运行时、codemode REPL 或 `{ ref, seq }` 引用。 | 部分支持。基于提示词的 Pydantic `output_schema=` 提取；无 `scrape`、`crawl`、`map` 或视频提取。 | 部分支持。`mobilerun-agents` v0.2.5 在非标记类服务商上保持近期屏幕可缓存（不含 Claude），并新增 `request_user_action` 验证码暂停与凭据掩码，但无固定块屏幕省略或 `request_secret` 设备端输入。 | ✗ 默认启用可退出的使用遥测（`DO_NOT_TRACK=1` 可退出）。 | 部分支持。托管 Cloud Android 与 iOS 集群、托管 Connect 与自带 SOCKS5 代理（含 `smartIp`）以及 `Mailboxes`；无内置真实美国 SMS 号码。 |
| **Mobile Next `mobile-mcp`** | ✓ 原生 Android（`adb`）与 iOS（`WDA` / `simctl`）无障碍树与截图。 | ✗ 聚焦型 MCP 服务器，提供坐标点击与元素引用；无 Agent 运行时、确定性脚本 SDK 或分代 `seq` 校验。 | 部分支持。支持保存录屏（`mobile_start_screen_recording`）、日志与崩溃报告；无 `scrape`、`crawl`、`map` 或结构化应用数据提取。 | ✗ 无状态 MCP 设备桥接层；无 Agent 循环、提示词缓存省略、`request_human` 或 Vault。 | ✗ 默认收集匿名使用遥测（可通过 `MOBILEMCP_DISABLE_TELEMETRY=1` 或 `DO_NOT_TRACK=1` 退出）。 | 部分支持。可选的 Mobile Next Cloud 提供托管真实 iOS 与 Android 设备；无内置按手机代理、SMS 或 Agent Mail。 |
| **Midscene.js** | ✗ Android 与 iOS 上仅基于视觉的截图控制；设计上跳过无障碍树与选择器。 | ✗ YAML 与 JavaScript 视觉 E2E 运行器（`act`、`tap`、`query`）；无 Pi 运行时、`phone.*` 脚本或 `{ ref, seq }` 引用。 | 部分支持。`query()` 仅读取单个可见屏幕；无 `scrape`、`crawl`、`map` 或视频提取。 | ✗ E2E 测试运行器，无固定块提示词缓存省略、`request_human` 或 Vault 隔离。 | ✓ 本地开源运行器，调用你配置的视觉模型。 | ✗ 仅支持本地设备与模拟器；无托管云手机集群、代理、SMS 或 Mail。 |
| **Minitap `mobile-use`** | 部分支持。本地部署支持 Android 设备与模拟器（包括其仅限 Android 的 Docker 快速开始）以及 macOS 上通过 `fb-idb` 连接的 iOS 模拟器，不支持本地真实 iPhone。 | ✗ Python LangGraph 自然语言 Agent 循环；无确定性 `phone.*` SDK 或 `{ ref, seq }` 引用。 | 部分支持。支持基于提示词的 `--output-description` JSON 输出；无 `scrape`、`crawl`、`map` 或视频提取。 | ✗ 无固定块提示词缓存省略、`request_human` / `request_secret` 暂停流程或 Vault 隔离。 | ✗ 附带可退出的使用遥测（`MOBILE_USE_TELEMETRY_ENABLED=false` 可禁用）。 | 部分支持。可选托管云设备；无内置 Agent Mail 或按手机代理与 SMS 套件。 |

如果你主要需要针对自有应用的 QA 和 E2E 测试，可以选择 `agent-device` 或 Midscene.js；如果你只需要极简的 MCP 设备桥接，可以选择 `mobile-mcp`；如果你只需要通过 HTTP 租用 Mac 或 iPhone，可以选择 Glasshand。如果你希望在同一技术栈中同时拥有带提示词缓存省略的闭环 Pi Agent、带分代引用的确定性 `phone.*` 脚本、结构化应用抓取与视频读取、Vault 隔离的人工接管、零本地遥测以及可选的云端真机，请选择 Lusor。

---

## Lusor Cloud 能力

Lusor Cloud（[app.lusor.ai](https://app.lusor.ai)）提供托管的 Android 和 iPhone 集群、个人手机配对以及完整的 Lusor API。

| 能力 | 已上线功能 |
| --- | --- |
| [**Vault 与 1Password `secrets`**](https://docs.lusor.ai/agents/answer-the-agent#use-saved-secrets) | 在 Lusor Vault 中保存工作区凭据，或连接 1Password 服务账号。在 `secrets` 中传入密钥名称（例如 `["amazon.email", "amazon.password"]`），Lusor 会将密码和一次性验证码直接输入到手机输入框中，明文值绝不会进入模型上下文。 |
| [**SMS 手机号与 Agent Mail**](https://docs.lusor.ai/phones/phone-numbers-and-email) | 真实非 VoIP 美国接收号码（`real_sim`）、`voip` 号码以及 Agent Mail 邮箱。可通过工作区 API 读取收到的短信和邮件。 |
| [**Lusor Internet 与 GPS**](https://docs.lusor.ai/phones/internet-and-static-ip) | 按国家、州、城市、住宅/移动网络及 ASN 为每台手机配置出口 IP。支持轮换 IP（按需或定时）、持久静态 IP、在 Lusor 应用中自带 SOCKS5 代理，以及 [GPS 定位与时区](https://docs.lusor.ai/phones/location-and-timezone) 控制。 |
| [**Live View、录屏与 `awaiting_human`**](https://docs.lusor.ai/phones/live-view) | 在套餐和设备支持的情况下，通过只读 `liveViewUrl` 链接实时观看运行画面。关联的 WebRTC 流 API 适用于用户配对的手机，使用 API 密钥访问托管手机的原始 WebRTC 流端点会返回 `403`。支持回放视频录制与操作时间线，并可在 `awaiting_human`（`hitl_requested`）状态下暂停运行，等待人工通过 `session.answer()` 或 Lusor 应用响应。 |
| [**消费上限与锁屏密码拒填**](https://docs.lusor.ai/billing/credits-and-minutes) | 在 `agent()` 运行中设置 `maxCredits`，统一封顶 AI、云手机时长及录屏总开销（达到上限时返回 `stopReason: "credit_limit_reached"`）。锁屏密码和 Face ID 提示会被自动拒绝，绝不代填（`passcode_prompt` 与 `haltOnInterruption`）。 |
| [**应用数据 API 与 Agent**](https://docs.lusor.ai/core/overview) | 单次调用 `agent()`、`scrape()`、`map()`、`crawl()`、`interact()`（支持代码、直接指令或提示词轮次）、结构化 JSON Schema 输出以及持久化命名 Agent。视频应用 `search()` 在已启用的工作区可用；未开通权限的工作区会收到 `unsupported_format`。 |
| [**Lusor Phones 与个人设备配对**](https://docs.lusor.ai/help/lusor-phones) | 托管 Cloud Android 与 Cloud iPhone 实例，并支持通过 TestFlight 测试版应用配对个人 iPhone（iOS 17+，iOS 27 无需电脑，iOS 17 至 26 通过 Lusor for Mac）以及通过 Lusor Launcher 配对个人 Android。 |

### Cloud SDK 快速开始

在 [app.lusor.ai](https://app.lusor.ai) 的 **API keys** 中创建 API 密钥，在 **Phones** 中连接手机，然后安装 `@lusor/sdk`：

```bash
npm install @lusor/sdk
export LUSOR_API_KEY="lusor_..."
```

```ts
import Lusor from "@lusor/sdk";

const lusor = new Lusor({ apiKey: process.env.LUSOR_API_KEY! });

const task = await lusor.agent({
  prompt: "Open Settings, open About, and read the OS version and model.",
  maxCredits: 100,
  schema: {
    type: "object",
    properties: {
      version: { type: "string" },
      model: { type: "string" },
    },
    required: ["version", "model"],
  },
});

console.log(task.status, task.data, task.recordingUrl);
```

<details>
<summary>使用 curl 实现相同操作</summary>

```bash
# 1. Start a task on your workspace phone
TASK_ID=$(curl -sS https://api.lusor.ai/v1/agent \
  -H "X-Api-Key: $LUSOR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "prompt": "Open Settings, open About, and read the OS version and model.",
    "maxCredits": 100
  }' | jq -r .id)

# 2. Read the task status and output
curl -sS "https://api.lusor.ai/v1/agent/$TASK_ID" \
  -H "X-Api-Key: $LUSOR_API_KEY"
```

</details>

关于 `scrape()`、`map()`、`crawl()`、`interact()`、`lusor.device(id)`、持久化命名 Agent（`agents.create` 与 `agents.turns.create`）以及 `phone.sessions.create()` 中的 Vault `secrets`，请参阅 [`packages/sdk/README.md`](packages/sdk/README.md)。可运行的 npm 示例项目位于 [`examples`](examples) 和 [`kits`](kits)。

---

## 我应该选择哪种 Lusor？

| 你的需求 | 推荐方案 | 从这里开始 |
| --- | --- | --- |
| 用自己的模型密钥在自有 Android 或 iPhone 上本地运行，无需 Lusor 账号 | 本仓库中的 `npx lusor-ai` 与 Lusor Local | [在你自己的手机上快速开始](#quickstart-on-your-own-phone-no-signup) |
| 使用确定性 `phone.*` 代码和 Pi Agent 回退机制运行可复用任务 | Lusor Kits 与 `@lusor/sdk` 2.1.0 | [Lusor Kits 与 App Skills](#lusor-kits-and-app-skills) |
| 将任务交给运行在自有 iPhone 上的 Agent | TestFlight 上的 Lusor iPhone 应用（iOS 17+，iOS 27 无需电脑，iOS 17 至 26 通过 Lusor for Mac） | [加入 TestFlight 测试](https://testflight.apple.com/join/uk1zgamU) · [安装 iPhone 应用](https://docs.lusor.ai/help/install-the-iphone-app) · [连接你的 iPhone](https://docs.lusor.ai/help/connect-your-iphone) |
| 将任务交给运行在自有 Android 手机上的 Agent | 手机端 Lusor Launcher | [连接你的 Android 手机](https://docs.lusor.ai/help/connect-your-android) |
| 开通带 Vault、SMS/Mail 和 Lusor Internet 的托管云手机 | [app.lusor.ai](https://app.lusor.ai) 上的 Lusor Cloud | [Lusor Cloud 能力](#lusor-cloud-capabilities) |
| 从 Claude、ChatGPT、Cursor、Codex、Grok、Hermes 或 Pi 控制手机 | Lusor MCP 服务器或 `@lusor/pi-phone-use` | [将 Lusor 添加到你的编程 Agent](#add-lusor-to-your-coding-agent) |

## 开源版本与 Lusor Cloud 对比

| 领域 | 本仓库开源内容（MIT、BSD-3-Clause） | Lusor Cloud（[app.lusor.ai](https://app.lusor.ai)） |
| --- | --- | --- |
| CLI、SDK 与 Kits | `npx lusor-ai` CLI（MIT）、`@lusor/sdk`（MIT）、Python `lusor` SDK（MIT）、`@lusor/pi-phone-use`（MIT）、`kits/`（MIT）、`skills/`（MIT）、`examples/`（MIT） | 托管 Lusor API 与 MCP 服务器 |
| 手机连接 | 本地 Android：Wi-Fi（`adb connect` 和无线调试）、USB `adb` 与 Android 模拟器；本地 iPhone：隔离隧道 WDA（`--wda-url`）、USB `iproxy` 与 iOS 模拟器；`--cloud` 客户端 | 托管 Cloud Android 与 Cloud iPhone 集群，以及通过 TestFlight iPhone 应用、Lusor for Mac 和 Lusor Launcher 实现免 Xcode 配对 |
| 屏幕读取与爬取 | 本地 UI 树读取（`--read tree`）、BYOK `--read hybrid` 与 `--read screen`、多页 Android 爬取（`packages/local`）以及中立的公开屏幕检查默认项 | 调优后的混合屏幕读取、`map` 应用索引以及跨视频应用的 `search` |
| 视频与录屏 | 本地 `recording.mp4` 与 `steps.json`（`--record`）、iPhone ReplayKit H.264 与应用音频流，以及单机 BYOK `scrape`、`crawl` 和 `interact --formats video` | 托管 WebRTC Live View、托管视频回放以及规模化实时多机视频抓取 |
| 密钥、消息与网络 | 本地 Chrome Playwright CDP（`lusor browser`）、Herdr Mod 与 Layout，以及 Rex 手机面板（`lusor rex`） | Lusor Vault 与 1Password `secrets`、真实非 VoIP 美国 SMS 手机号、Agent Mail 邮箱、Lusor Internet（地理定位、轮换、持久 IP、自带 SOCKS5）、GPS 控制、`maxCredits` 与工作区计费 |

---

## 在你的手机上本地运行（Android 或 iPhone）

Lusor Local 可从你的电脑直接控制自己的手机运行 Agent、执行 scrape、crawl 和 `interact` 轮次。它使用你自己的 API 密钥调用你配置的模型服务商，无需 Lusor 账号。

环境要求：

- **运行时。**Node 22.19 及以上，或 [Bun](https://bun.sh)。使用 Bun 时请运行 `bunx --bun lusor-ai`。如需全局安装 `lusor` 命令，请运行 `npm install -g lusor-ai`。
- **Android。**`PATH` 中包含 `adb`，且 Android 手机通过 Wi-Fi（`adb connect` 或无线调试）、USB `adb` 或 Android 模拟器连接。
- **iPhone。**一台装有 Xcode 的 Mac，通过隔离隧道（`--wda-url`，如加密 CoreDevice 隧道或 SSH 回环转发）、USB `iproxy` 或 iOS 模拟器运行 [`apps/ios-wda`](apps/ios-wda) 中的 Lusor WebDriverAgent 运行器。
- **Agent 运行所需的模型密钥。**`run` 和 `interact --prompt` 需要配置模型密钥。默认模型为 `deepseek/deepseek-flash`（`DEEPSEEK_API_KEY`）。可通过 `--model` 切换其他服务商，例如搭配 `ANTHROPIC_API_KEY` 使用 `anthropic/claude-sonnet-4-6`。

```bash
export DEEPSEEK_API_KEY="sk-..."

# Run an agent task and record recording.mp4 and steps.json locally
npx lusor-ai run "Open Settings and tell me which Android version this phone runs." --record

# Send screenshots and the UI tree to your own vision model
export ANTHROPIC_API_KEY="sk-ant-..."
npx lusor-ai run "Which colour is the Settings icon?" --read hybrid --model anthropic/claude-sonnet-4-6

# Read an app page as Markdown with a saved screenshot
npx lusor-ai scrape app://settings --read hybrid --formats markdown,screenshot

# Crawl Settings and the pages its first two rows open
npx lusor-ai crawl app://settings --limit 3

# Watch five TikTok videos with your own vision model and Whisper-compatible transcriber
export OPENAI_API_KEY="sk-..."
npx lusor-ai crawl app://tiktok --formats video --limit 5

# Forward Chrome DevTools Protocol on an Android phone for Playwright
npx lusor-ai browser

# Keep the forward on a fixed local port instead of an ephemeral port
npx lusor-ai browser --port 9222
```

`devices` 会输出已连接手机的 JSON 数组，无连接设备时输出 `[]`。当缺少 `adb` 且无 iPhone 运行器响应时，会输出结构化错误并以退出码 2 退出。`run`、`scrape`、`crawl` 和 `interact` 均输出单个 JSON 对象，完成返回 0，失败返回 1，运行前拒绝返回 2。仅连接一台手机时可省略 `--device`。完整参数说明、视频抓取选项、本地 `interact --code` 与 `--direct` 轮次以及 macOS 上的 `lusor rex` 实时面板，请参阅 [`packages/cli/README.md`](packages/cli/README.md)。

本地运行仅在传入 `--record` 时录制视频，并将 `recording.mp4` 和 `steps.json` 保存在 `./lusor-artifacts/sessions/<session id>/`（或 `--artifacts <dir>`）下。录制文件仅保留在你的本机，绝不会上传到 Lusor；而你配置的模型、视觉和转写服务商将接收你选择发送的屏幕内容、视频帧和应用音频。

### iPhone 与 iOS 模拟器

Lusor Local 通过 [`apps/ios-wda`](apps/ios-wda) 中的 Lusor WebDriverAgent 运行器驱动 iPhone 或 iOS 模拟器。

1. 在装有 Xcode 的 Mac 上，按照 [`apps/ios-wda/README.md`](apps/ios-wda/README.md) 中的命令构建运行器，并使用 `xcodebuild test-without-building` 启动。
2. 通过隔离隧道（加密 CoreDevice 隧道或 SSH 回环转发）、通过 USB 使用 `iproxy 8100 8100`（来自 libimobiledevice），或在 iOS 模拟器上直接访问 `http://127.0.0.1:8100` 来连接运行器。系统会拒绝共享 Wi-Fi 局域网绑定。
3. 传入 `--wda-url` 或导出 `LUSOR_WDA_URL`：

```bash
export LUSOR_WDA_URL=http://127.0.0.1:8100
npx lusor-ai devices --wda-url "$LUSOR_WDA_URL"
npx lusor-ai run "Open Settings and turn on dark mode" --wda-url "$LUSOR_WDA_URL" --record
npx lusor-ai scrape app://settings
```

当命令行参数和环境变量均未设置时，本地命令默认探测 `http://127.0.0.1:8100`。若要通过 `iproxy` 进行 iPhone 录屏和 `--formats video`，除了 8100 端口外还需转发 9300、9301 和 9302 端口，并确保 `PATH` 中有 `ffmpeg`。ReplayKit Broadcast 在应用播放声音时会一并传输应用音频；Android 视频片段仅包含视频。

### 从克隆仓库运行

使用 [Bun](https://bun.sh) 安装依赖，并在 `apps/agent-service` 中运行 `src/lusor-local.ts`：

```bash
git clone https://github.com/lusor-ai/lusor.git
cd lusor
(cd packages/local && bun install) && (cd apps/agent-service && bun install)
cd apps/agent-service

bun run src/lusor-local.ts devices
bun run src/lusor-local.ts run "Open Settings and tell me which Android version this phone runs."
bun run src/lusor-local.ts crawl app://settings --limit 3
```

如需嵌入 `runLocal` 或在 [`config.toml`](apps/agent-service/config.toml) 中配置自定义模型，请参阅 [`apps/agent-service/README.md`](apps/agent-service/README.md)。

### 原生 Rust CLI 与 Crate

`crates/` 下的 Rust 工作区包含三个 MIT 协议包：[`crates/lusor-format`](crates/lusor-format)（支持 `wasm32-unknown-unknown` 的屏幕格式化器）、[`crates/lusor-drivers`](crates/lusor-drivers)（确定性本地 Android `adb` 和回环 iPhone WebDriverAgent 驱动及分代快照交互引擎）以及 [`crates/lusor-cli`](crates/lusor-cli)（独立的 `lusor` 二进制文件，release 构建 strip 后仅 3.75 MiB，冷启动耗时 1.17 ms）。Android 控制支持 Wi-Fi（`adb connect` 和无线调试）、USB `adb` 及 Android 模拟器；iPhone 控制通过隔离隧道（`--wda-url`）、USB `iproxy` 或 iOS 模拟器经回环地址（`http://127.0.0.1:8100`）连接 Lusor WebDriverAgent。

```bash
git clone https://github.com/lusor-ai/lusor.git
cd lusor/crates
cargo build --release -p lusor-cli
cargo install --path lusor-cli

lusor --version
lusor devices
lusor doctor
lusor interact --direct '[{"type":"state"}]'
```

所有子命令、退出码和环境变量请参阅 [`crates/lusor-cli/README.md`](crates/lusor-cli/README.md)。

### 实验性 Blood 移植版

[`experimental/lusor-blood`](experimental/lusor-blood) 是使用 [Blood](https://github.com/anomalyco/blood)（`0.0.22`）实现的确定性 Lusor Local 核心的 MIT 实验性移植版。Blood `0.0.22` 属于实验性 pre-alpha 软件，生产环境请使用 TypeScript `lusor-ai` CLI 或 Rust `lusor-cli` 二进制文件。该移植版仅覆盖确定性本地核心，省略了 Blood 的 TLS 与加密库，且完全不使用 `std.Unsafe`。

安装官方 Blood 工具链：

```bash
curl -fsSLO https://github.com/anomalyco/blood/raw/HEAD/tools/install/install.sh && sh install.sh
export PATH="$HOME/.blood/bin:$PATH"
```

在 `experimental/lusor-blood` 中执行检查、测试、构建和基准测试：

```bash
cd experimental/lusor-blood
blood --all-errors check
blood test
blood build --release -o ./lusor-blood
./lusor-blood devices
bash bench/run.sh
```

来自 [`experimental/lusor-blood/BENCHMARKS.md`](experimental/lusor-blood/BENCHMARKS.md) 的三方一致性与性能对比结果：

| 指标 | TypeScript (Bun) | Rust (`lusor-cli` / bench) | Blood (`lusor-blood`) |
| --- | ---: | ---: | ---: |
| 二进制体积（stripped） | 102.34 MiB（Bun 运行时） | 5.85 MiB CLI / 0.52 MiB bench | 1.25 MiB |
| `--version` 冷启动耗时（中位数） | 22.16 ms | 1.41 ms CLI / 1.06 ms bench | 1.04 ms |
| 440 节点 `compact` 格式化（`large_catalog.xml`） | 2.84 ms | 1.16 ms | 1.07 ms |
| 输出 SHA-256 一致性（269 个黄金用例 + 3 个 XML 样本） | 基线 | 完全一致 | 完全一致 |

完整测试方法与注意事项请参阅 [`experimental/lusor-blood/README.md`](experimental/lusor-blood/README.md) 和 [`experimental/lusor-blood/BENCHMARKS.md`](experimental/lusor-blood/BENCHMARKS.md)。

---

## 仓库目录结构

| 路径 | 说明 |
| --- | --- |
| [`packages/sdk`](packages/sdk) | `@lusor/sdk`，基于 OpenAPI 规范生成类型的 Lusor API TypeScript 客户端。MIT。 |
| [`packages/sdk-python`](packages/sdk-python) | `lusor`，采用 snake_case 命名的 Lusor API Python 客户端。MIT。 |
| [`packages/cli`](packages/cli) | `lusor-ai`，面向本地手机与 `--cloud` 运行的命令行工具（`npx lusor-ai`、`bunx --bun lusor-ai` 或全局 `lusor`）。MIT。 |
| [`packages/local`](packages/local) | `@lusor/local`，包含本地 Android `adb` 驱动、iPhone WDA 驱动、UI 树读取器、`InteractEngine`、爬取遍历器、屏幕检查及本地录制器。MIT。 |
| [`apps/agent-service`](apps/agent-service) | 基于 Pi 的 Lusor 手机 Agent 运行器、手机工具集、scrape 与 crawl 运行器以及 `lusor-local`。MIT。 |
| [`packages/format`](packages/format) | `@lusor/format`，将屏幕元素序列化为适合模型的紧凑文本。MIT。 |
| [`packages/pi`](packages/pi) | `@lusor/pi-phone-use`，[Pi](https://pi.dev) 扩展，可通过 Lusor Cloud 读取屏幕、爬取应用、搜索视频应用并运行手机 Agent。MIT。 |
| [`apps/ios-wda`](apps/ios-wda) | Lusor WebDriverAgent 运行器，分支自 Appium WebDriverAgent v16.5.0。BSD-3-Clause。 |
| [`apps/shared-adb-lib`](apps/shared-adb-lib) | Rust 库，在 `apps/ios-wda` 执行命令前依据黑名单校验命令字段与文本。MIT。 |
| [`crates/lusor-format`](crates/lusor-format) | Rust 屏幕格式化器，与 `@lusor/format` 逐字节一致，支持原生和 `wasm32` 目标。MIT。 |
| [`crates/lusor-drivers`](crates/lusor-drivers) | Rust 本地 Android `adb` 与回环 iPhone WDA 驱动，以及确定性 `InteractEngine`。MIT。 |
| [`crates/lusor-cli`](crates/lusor-cli) | 独立 Rust `lusor` CLI 二进制文件，用于本地设备控制、诊断、skills 安装与直接交互。MIT。 |
| [`experimental/lusor-blood`](experimental/lusor-blood) | 确定性 Lusor Local 核心的实验性 pre-alpha Blood `0.0.22` 移植版与三方基准测试。MIT。 |
| [`kits`](kits) | 面向结果的可运行移动端自动化任务包，包含 `SKILL.md`、带类型的 `@lusor/sdk` 运行器、JSON Schema 及经验证的示例输出。MIT。 |
| [`skills`](skills) | 紧凑的 Markdown 指南，教导 Agent 导航特定应用，每个应用一个目录。MIT。 |
| [`skills-unverified`](skills-unverified) | 尚未在真机上完成验证的社区贡献和草稿版 App Skills。MIT。 |
| [`examples`](examples) | 使用 `@lusor/sdk` 2.1.0 编写的可运行 TypeScript 示例，涵盖 Agent、结构化输出和直接控制。MIT。 |
| [`integrations/herdr`](integrations/herdr) | Herdr Mod 与 Layout，用于列出手机、启动 `lusor-ai` 任务以及在终端旁查看实时屏幕。MIT。 |
| [`integrations/rex`](integrations/rex) | Rex 手机面板（`rexphone`），用于在 macOS 上的 Superlogical Rex 中查看和操控本地 Android、iPhone 及 Lusor Cloud 屏幕。MIT。 |
| [`integrations/raycast`](integrations/raycast) | macOS Raycast 扩展，用于在已连接的 Lusor 手机上启动任务，并查看任务状态、只读实时画面与回放。MIT。 |
| [`benchmarks/androidworld`](benchmarks/androidworld) | Lusor 2026 年 11 月 9 日 AndroidWorld 评测证据，包含针对 AndroidWorld 测试应用的六个 App Skills（仅作为基准测试证据公开，Lusor Agent 不会加载它们）。MIT。 |

## 基准测试数据

2026 年 11 月 9 日 AndroidWorld 评测中的每一项任务均已公开，供所有人复核成绩：

- [测试结果](https://lusor.ai/benchmarks/androidworld) 展示了两套评分器的得分、耗时与成本。
- [全部 116 项任务](https://lusor.ai/benchmarks/androidworld/tasks) 列出了每项任务的结果、步骤和视频。
- [原始数据](https://data.lusor.ai/benchmarks/androidworld/2026-11-09/index.json) 提供了每项任务的 `task.json`、`steps.json` 与视频，并附 [SHA256SUMS](https://data.lusor.ai/benchmarks/androidworld/2026-11-09/SHA256SUMS)。
- [lusor-ai/androidworld](https://github.com/lusor-ai/androidworld) 在同一仓库中公开了评测方法、逐任务结果与步骤数据。

该 116/116 成绩来自 2026 年 11 月 9 日的 Lusor 生产构建版本（搭配低推理强度的 DeepSeek V4.1 Flash）。本仓库中的开源 CLI 和本地运行器属于独立发行版本，尚未参与该基准测试。

## 相关资源

- [文档](https://docs.lusor.ai)
- [基于 Pi 构建的架构文章](https://lusor.ai/blog/built-on-pi)
- [API 参考](https://docs.lusor.ai/api-reference/introduction)
- [SDK 更新日志](packages/sdk/CHANGELOG.md)
- [帮助中心](https://docs.lusor.ai/help)
- [Lusor Earn](https://lusor.ai/earn) 候补名单，支持托管闲置手机、移动设备机架以及即将推出的白标嵌入式组件

## 参与贡献

欢迎提交 Issue 和 Pull Request，尤其是新的 Kits 和 App Skills。请先阅读 [CONTRIBUTING.md](CONTRIBUTING.md)。如需报告安全漏洞，请参阅 [SECURITY.md](SECURITY.md)。

## 负责任地使用

请仅将 Lusor 用于你有权使用的账号与应用，并遵守各应用的服务条款。App Skills 和 Kits 仅覆盖正常导航与合法使用场景；不接受任何绕过应用安全机制、速率限制或服务条款的提交。

## 开源协议

仓库根目录、`packages/cli`、`packages/local`、`apps/agent-service`、`apps/android-engine`、`apps/android-app`、`packages/sdk`、`packages/sdk-python`、`packages/pi`、`packages/format`、`apps/shared-adb-lib`、`crates/*`、`experimental/lusor-blood`、`integrations/*`、`plugins`、`examples`、`challenges`、`skills`、`kits`、`skills-unverified`、`benchmarks` 与 `docs` 采用 MIT 协议授权（见 [LICENSE](LICENSE)）。`apps/ios-wda` 是基于 WebDriverAgent 的分支，采用 [`apps/ios-wda/LICENSE`](apps/ios-wda/LICENSE) 中的 BSD 3-Clause 协议。[NOTICE](NOTICE) 列出了本仓库中的所有协议，包括第三方代码。

---

[官网](https://lusor.ai) · [文档](https://docs.lusor.ai) · [Earn](https://lusor.ai/earn) · [Discord](https://discord.gg/9tET4gQPV4) · [X](https://x.com/lusor_ai) · [隐私政策](https://lusor.ai/privacy) · [服务条款](https://lusor.ai/terms)
