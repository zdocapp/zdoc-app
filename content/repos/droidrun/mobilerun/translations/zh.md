<picture align="center">
  <source media="(prefers-color-scheme: dark)" srcset="./static/mobilerun-dark.png">
  <source media="(prefers-color-scheme: light)" srcset="./static/mobilerun.png">
  <img src="./static/mobilerun.png"  width="full">
</picture>

<p align="center">
  <strong>Mobilerun 是一个开源框架，用于在真实 Android 和 iOS 设备上进行移动应用测试、QA 以及运行 AI Agent。</strong><br>
  它为 Agent 提供移动端原生工具，使其能够检查 UI 状态、理解屏幕截图、点击、滑动、输入文本、规划多步骤工作流，并通过 CLI 或 Python API 返回结果。
</p>

<div align="center">

<a href="https://docs.mobilerun.ai">📕 文档</a>
·
<a href="https://cloud.mobilerun.ai">☁️ Mobilerun Cloud</a>
·
<a href="https://github.com/droidrun/mobile-harness">🛡️ Mobile Harness</a>

[![GitHub stars](https://img.shields.io/github/stars/droidrun/mobilerun?style=social)](https://github.com/droidrun/mobilerun/stargazers)
[![mobilerun.ai](https://img.shields.io/badge/mobilerun.ai-white)](https://mobilerun.ai)
[![Twitter Follow](https://img.shields.io/twitter/follow/mobilerun_ai?style=social)](https://x.com/mobilerun_ai)
[![Discord](https://img.shields.io/discord/1360219330318696488?color=white&label=Discord&logo=discord&logoColor=white)](https://discord.gg/ZZbKEZZkwK)
[![Telegram Support](https://img.shields.io/badge/Telegram-Support-26A5E4?logo=telegram&logoColor=white)](https://t.me/+_r43WkbbyiA1OGUy)
[![Benchmark](https://img.shields.io/badge/Benchmark-91.4﹪-white)](https://mobilerun.ai/benchmark)



<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://api.producthunt.com/widgets/embed-image/v1/top-post-badge.svg?post_id=983810&theme=dark&period=daily&t=1753948032207">
  <source media="(prefers-color-scheme: light)" srcset="https://api.producthunt.com/widgets/embed-image/v1/top-post-badge.svg?post_id=983810&theme=neutral&period=daily&t=1753948125523">
  <a href="https://www.producthunt.com/products/droidrun-framework-for-mobile-agent?embed=true&utm_source=badge-top-post-badge&utm_medium=badge&utm_source=badge-droidrun" target="_blank"><img src="https://api.producthunt.com/widgets/embed-image/v1/top-post-badge.svg?post_id=983810&theme=neutral&period=daily&t=1753948125523" alt="Droidrun - 赋予 AI 对实体和虚拟手机的原生控制能力 | Product Hunt" style="width: 200px; height: 54px;" width="200" height="54" /></a>
</picture>


[Deutsch](https://zdoc.app/de/droidrun/mobilerun) | 
[Español](https://zdoc.app/es/droidrun/mobilerun) | 
[français](https://zdoc.app/fr/droidrun/mobilerun) | 
[日本語](https://zdoc.app/ja/droidrun/mobilerun) | 
[한국어](https://zdoc.app/ko/droidrun/mobilerun) | 
[Português](https://zdoc.app/pt/droidrun/mobilerun) | 
[Русский](https://zdoc.app/ru/droidrun/mobilerun) | 
[中文](https://zdoc.app/zh/droidrun/mobilerun)

</div>


<p align="center">
  <img src="./static/mobilerun-demo.gif" alt="Mobilerun 使用自然语言自动化操作手机" width="320">
</p>

- 🤖 使用自然语言指令控制 Android 和 iOS 设备
- 🔀 支持 OpenAI、Anthropic、Gemini、xAI、Ollama、DeepSeek、OpenRouter 以及兼容 OpenAI 的模型
- 🧠 直接执行任务，或开启推理模式（reasoning mode）完成复杂的多步骤自动化
- 💻 支持从 CLI、终端 UI、Docker 或 Python 代码进行自动化
- 🐍 使用自定义工具、结构化输出、应用卡片和凭据扩展 Agent
- 📸 结合无障碍树（accessibility trees）与屏幕截图实现视觉理解
- 🫆 使用 Arize Phoenix 或 Langfuse 追踪执行过程

当你希望在自己的机器上运行 Agent 时，请使用本框架。当你希望获得开箱即用的解决方案——支持本地手机或云端托管的虚拟/实体手机、托管基础设施以及 API 驱动的设备工作流，而无需在本地机器运行 Agent 时，请使用 [Mobilerun Cloud](https://cloud.mobilerun.ai)。[查看我们的基准测试结果](https://mobilerun.ai/benchmark)。

## 🎯 平台支持

| 目标平台 | 支持 | 配置方式 |
| --- | :---: | --- |
| Android 真机 | ✅ | `adb` 或 [Portal](https://github.com/droidrun/mobilerun-portal) 应用 |
| Android 模拟器 | ✅ | 运行中的模拟器 (`adb`) |
| iOS 真机 | ✅ | 通过 USB 连接 [`mobilerun-ios`](https://docs.mobilerun.ai/framework/guides/device-setup) |
| iOS 模拟器 | ✅ | [iOS Portal](https://github.com/droidrun/ios-portal) 应用 |
| [Mobilerun Cloud](https://mobilerun.ai) 上的 Android | ✅ | 托管手机或你自己的设备 |
| [Mobilerun Cloud](https://mobilerun.ai) 上的 iOS | ✅ | 托管 iPhone 或你自己的设备 |

## 📦 安装

> **注意：** 目前暂不支持 Python 3.14。请使用 Python `>=3.11,<3.14`。

使用 [`uv`](https://docs.astral.sh/uv/) 安装 Mobilerun：

```bash
# CLI usage
uv tool install mobilerun
```

```bash
# CLI + Python integration
uv pip install mobilerun
```

大多数 LLM 提供商已默认包含在内。如需支持 Anthropic，请安装可选扩展：

```bash
uv tool install "mobilerun[anthropic]"
```

## 🚀 快速开始

```bash
uv tool install mobilerun
mobilerun setup
mobilerun configure
mobilerun run "Open settings and turn on dark mode"
```

开始之前，请确保你已安装 [ADB](https://developer.android.com/studio/releases/platform-tools)，并且有一台已开启开发者选项和 USB 调试的 Android 设备。对于 iOS，请为 iPhone 配置 [`mobilerun-ios`](https://docs.mobilerun.ai/framework/guides/device-setup)，或为模拟器安装 [iOS Portal](https://github.com/droidrun/ios-portal) 应用。

### 1. 在设备上安装 Portal

```bash
mobilerun setup
```

此命令会安装 Mobilerun Portal 应用、启用其无障碍服务，并为本地控制做好设备准备。

### 2. 验证连接

```bash
mobilerun ping
```

你应该会看到 Portal 已安装且可访问的确认信息。

### 3. 配置你的 LLM 提供商

```bash
mobilerun configure
```

向导会引导你选择提供商、认证方式和模型。你也可以使用提供商环境变量，例如 `GOOGLE_API_KEY`、`OPENAI_API_KEY`、`ANTHROPIC_API_KEY`、`XAI_API_KEY` 或 `MINIMAX_API_KEY`。

### 4. 运行你的第一条命令

```bash
mobilerun run "Open the settings app and tell me the Android version"
```

常用运行选项：

```bash
mobilerun run "Open settings and turn on dark mode"
mobilerun run "What app is currently open?" --vision
mobilerun run "Find a contact named John and send him an email" --reasoning
mobilerun run "Take a screenshot" --ios
mobilerun run "Open Settings" --steps 30 --debug
```

阅读完整的[框架文档](https://docs.mobilerun.ai/framework/quickstart)。

## ⚙️ 功能特性

- **CLI：** 从终端执行一次性自然语言任务、检查设备、回放宏以及调试。
- **Python API：** 使用 Python 构建自定义移动自动化工作流并使用自定义工具。
- **Android 和 iOS 支持：** 通过 Portal 应用控制 Android，通过 `mobilerun-ios` 控制 iPhone，或通过 iOS Portal 应用控制 iOS 模拟器。
- **基于 Portal 的控制：** 从 Portal 运行时获取并使用 UI 树、屏幕截图、文本输入、手势、应用启动和设备状态。
- **视觉模式：** 使用 `--vision` 将截图发送给 LLM，或使用 `--vision-only` 进行纯截图控制（适用于没有无障碍树信息的应用）。
- **推理模式：** 在较长或更复杂的任务中使用 `--reasoning` 进行管理者-执行者规划。
- **追踪与遥测：** 使用 Arize Phoenix、Langfuse、保存的轨迹和详细日志调试执行过程。
- **结构化输出：** 从移动工作流中返回结构化数据。
- **应用卡片与自定义工具：** 添加特定应用的指导说明，让 Agent 在你的场景下表现更佳。
- **Docker：** 在容器中运行 Mobilerun，获得可复现的本地环境。

## ☁️ 框架 vs 云服务

| | Mobilerun Framework | Mobilerun Cloud |
| --- | --- | --- |
| 最适合 | 在你自己的机器和设备上本地运行 Agent | 开箱即用的本地手机控制、托管真实或虚拟设备、API 工作流以及托管设备运维 |
| 运行环境 | 你的机器 | Mobilerun 托管基础设施 |
| 接口 | CLI、Docker 和 Python API | 控制台、REST API、SDK 和托管设备 |

当你需要对 Agent 运行时拥有完全的本地控制权时，请使用框架。当你需要托管设备、设备集群工作流或云端 API，而不想在本地运行 Agent 时，请使用 [Mobilerun Cloud](https://cloud.mobilerun.ai)。在[框架概览](https://docs.mobilerun.ai/framework/overview)和[云服务文档](https://docs.mobilerun.ai)中了解更多信息。

### 我该选择哪一个？

- 选择 **Mobilerun Framework** 进行本地 Agent 执行与代码级控制。
- 选择 **Mobilerun Cloud** 使用托管手机、API 并轻松扩展，无需在本地运行 Agent。

### 云设备类型

| 设备类型 | 简介 | 最适合 |
| --- | --- | --- |
| Personal | 连接到 Mobilerun Cloud 的你自己的硬件 | 在你拥有的设备上快速实现自动化 |
| Cloud Phone（托管） | 即开即用的云端托管手机 | 可扩展的托管自动化 |
| Physical Phone（托管） | 真实硬件，非模拟器 | 需要真实设备行为（传感器、相机、推送通知、支付）的 QA 与工作流 |

### 在 Cloud Phone 上运行 Agent

让 Agent 测试你应用中的引导流程：打开应用、完成欢迎页面、使用测试账号登录，并确认主屏幕加载成功。实时观看每一步并检查结果以诊断故障。

### 在 Cloud Phone 上使用 Google Maps 挖掘潜在客户

<a href="https://www.youtube.com/watch?v=CaL71WorysA">
  <img src="./static/google-maps.gif" alt="Mobilerun 在云端设备上使用 Google Maps 生成商业潜在客户" width="800">
</a>

## 🧩 Agent 技能

使用 [mobile-harness](https://github.com/droidrun/mobile-harness) 技能，让 Claude Code、Codex 或其他编程 Agent 直接控制 Android 和 iOS 设备。将以下内容复制粘贴到你的 Agent 中：

```text
Set up https://github.com/droidrun/mobile-harness for me.

Read `install.md` and follow the steps to install `mobile-harness`.
```

该技能会教会 Agent 驱动本地设备（ADB、Portal、iPhone、iOS 模拟器）以及 Mobilerun Cloud 手机。

## 🎬 演示视频

### 通过提示词预订住宿

展示 Mobilerun 搜索住宿时的多步骤导航、文本输入以及应用状态推理。

<a href="https://youtu.be/VUpCyq1PSXw">
  <img src="./static/demo-apartment-search.gif" alt="Mobilerun 通过提示词预订住宿" width="800">
</a>

### 查找热门内容

展示根据自然语言任务进行浏览、应用导航和结果提取的过程。

<a href="https://youtu.be/7V8S2f8PnkQ">
  <img src="./static/demo-reddit-trends.gif" alt="Mobilerun 通过提示词查找热门内容" width="800">
</a>

## 💡 使用场景示例

- 移动应用 QA 与回归测试
- 面向非技术用户的引导式工作流
- 移动设备上的重复性任务自动化
- 基于定时任务、通知或自定义触发器的事件驱动自动化
- 从原生移动应用中提取数据
- 在多个设备和操作系统版本上并行测试同一流程

## 🌐 Mobilerun 生态组件

Mobilerun 是用 AI Agent 驱动真实手机的工具套件之一：

- **[Mobilerun Portal](https://github.com/droidrun/mobilerun-portal)**：让你能够控制和自动化手机的 Android 应用。
- **[mobilerun-ios](https://github.com/droidrun/mobilerun-ios-releases)**：通过 USB 将 iPhone 连接到本框架（`--local`）或 Mobilerun Cloud。
- **[iOS Portal](https://github.com/droidrun/ios-portal)**：让框架能够驱动 iOS 模拟器的 iOS 应用。
- **[mobile-harness](https://github.com/droidrun/mobile-harness)**：让 Claude Code、Codex 和 OpenClaw 控制 Android、iOS 和云端手机的 Agent 技能。应用卡片会教 Agent 了解每个应用的运作方式，共享内存则会跨任务保留学到的经验。它在 AndroidWorld 上达到 100%，在 iOSWorld 上达到 98.34%（[基准测试结果](https://mobilerun.ai/benchmark/)）。
- **[Mobilerun Cloud](https://mobilerun.ai)**：面向 AI Agent 的云手机。提供托管 Android 手机和专用 iPhone，用于在真实设备上测试和运行你的 Agent；配备电话号码和收件箱，确保登录和验证等端到端流程能在你的应用中正常运行；提供多区域设备用于本地化测试，并支持定时与事件触发器。可通过 REST API、[Python](https://github.com/droidrun/mobilerun-sdk-python) 和 [TypeScript](https://github.com/droidrun/mobilerun-sdk-typescript) SDK 或 MCP 进行驱动，并实时查看每一步。

## 📚 文档

- [框架快速开始](https://docs.mobilerun.ai/framework/quickstart)
- [Mobilerun Cloud 快速开始](https://docs.mobilerun.ai/quickstart)
- [设备配置](https://docs.mobilerun.ai/framework/guides/device-setup)
- [CLI 指南](https://docs.mobilerun.ai/framework/guides/cli)
- [SDK 参考](https://docs.mobilerun.ai/framework/sdk/reference)
- [自定义工具](https://docs.mobilerun.ai/framework/features/custom-tools)
- [Agent 架构](https://docs.mobilerun.ai/framework/concepts/architecture)
- [结构化输出](https://docs.mobilerun.ai/framework/features/structured-output)
- [追踪](https://docs.mobilerun.ai/framework/features/tracing)

## 👥 参与贡献

欢迎贡献代码。请随时提交 Pull Request 或创建 Issue。

## 📄 许可证

本项目基于 MIT 许可证发布。详情请见 [LICENSE](./LICENSE)。

## 安全检查

为帮助在提交更改前发现安全问题，请运行：

```bash
bandit -r mobilerun
safety scan
```
