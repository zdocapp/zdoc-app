<div align="center">

<p>
<a href="https://trendshift.io/repositories/25042?utm_source=repository-badge&amp;utm_medium=badge&amp;utm_campaign=badge-repository-25042" target="_blank" rel="noopener noreferrer"><img src="https://trendshift.io/api/badge/repositories/25042" alt="1jehuang/jcode | Trendshift" width="250" height="55"></a>
</p>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/brand/jcode-mark-dark.png">
  <img src="assets/brand/jcode-mark.png" alt="jcode drafted torus logo" width="160">
</picture>

# jcode

<p>
  <strong>高性能编程智能体。</strong><br>
  通过单个共享后台进程并行运行多个智能体。
</p>

[![Last Commit](https://img.shields.io/github/last-commit/1jehuang/jcode/master?style=flat-square&logo=github)](https://github.com/1jehuang/jcode/commits/master)
[![GitHub Stars](https://img.shields.io/github/stars/1jehuang/jcode?style=flat-square&logo=github)](https://github.com/1jehuang/jcode/stargazers)
[![GitHub Downloads](https://img.shields.io/endpoint?url=https%3A%2F%2Fraw.githubusercontent.com%2F1jehuang%2Fjcode%2Fmaster%2Fdocs%2Fbadges%2Fdownloads.json&style=flat-square&logo=github)](https://github.com/1jehuang/jcode/releases)

[![Discord](https://img.shields.io/badge/Discord-Join%20Community-5865F2?style=flat-square&logo=discord&logoColor=white)](https://discord.gg/nBe9vGyK9a)
[![Y Combinator](https://img.shields.io/badge/Y%20Combinator-S26-F26625?style=flat-square&logo=ycombinator&logoColor=white)](https://www.ycombinator.com/companies/jcode)
[![X (Twitter)](https://img.shields.io/badge/follow-%401jehuang-000000?style=flat-square&logo=x&logoColor=white)](https://x.com/1jehuang)

</div>

<div align="center">

  <a href="https://github.com/1jehuang/jcode/releases/download/readme-assets/jcode-performance-demo-2026-10.mp4">
    <img src="https://github.com/1jehuang/jcode/releases/download/readme-assets/jcode-performance-demo-2026-10-30fps.webp" alt="jcode 性能演示" width="900">
  </a>

  <p><em>jcode 性能演示（1 倍速）</em></p>

<a href="https://github.com/1jehuang/jcode/releases/download/readme-assets/jcode-yc-launch.mp4">
  <img src="https://github.com/1jehuang/jcode/releases/download/readme-assets/jcode-yc-launch.webp" alt="jcode YC 发布视频" width="800">
</a>

</div>

<div align="center">

## 安装

</div>

```bash
# macOS & Linux
curl -fsSL https://jcode.sh/install | bash
```

**Windows：** 打开 PowerShell（不要使用 Git Bash）并运行：

```powershell
irm https://jcode.sh/install.ps1 | iex
jcode
```

安装程序会自动选择 x64 或 ARM64。你可以直接使用现有终端。如果找不到 `jcode`，请参阅 [Windows 设置与故障排查](docs/WINDOWS.md)。

想切换到预发布版（Linux x86_64）并实时更新正在运行的会话吗？运行：

```bash
curl -fsSL https://jcode.sh/install | bash -s -- --prerelease
```

已经在用较新构建版本了吗？你也可以运行 `jcode update --prerelease`（或在 jcode 内执行 `/update prerelease`），随时可通过 `jcode update --stable`（或 `/update stable`）切回稳定版。详见[更新通道](docs/UPDATE_CHANNELS.md)和 [Linux 自开发预发布版](RELEASING.md#linux-self-dev-prereleases)。

**视频输入：** 将视频片段拖入终端，或运行 `jcode run --video clip.mp4 'What changes on screen?'`。使用 OpenAI API 密钥的 GPT-6.3 Astra 可以请求视频帧和音频。使用 ChatGPT/Codex 登录时则获取带时间戳的视频帧（**不含音频**）。有关配置、其他模型和限制，请参阅[视频附件](docs/VIDEO_INPUT.md)。

<div align="center">

## 基准测试

</div>

### 每个额外会话的 RAM 占用

在 2026 年 12 月 20 日的五轮脚本测试中，10 个无头会话**共占用 62.02 MiB**。每个额外会话的中位开销从 1.41 MiB 降至 **0.67 MiB**。

| 工作负载 | 总计（1 个会话） | 总计（10 个会话） | 额外开销（优化前） | 额外开销（优化后） |
|:--|--:|--:|--:|--:|
| 无头模式，5 轮对话 | 56.09 MiB | 62.02 MiB | 1.41 MiB | **0.67 MiB** |
| 本地终端，5 轮对话 | 94.25 MiB | 159.09 MiB | 8.89 MiB | **7.21 MiB** |
| 全新本地终端 | 86.12 MiB | 145.01 MiB | 7.49 MiB | **6.55 MiB** |
| 全新无服务终端 | 84.00 MiB | 148.90 MiB | 8.01 MiB | **7.19 MiB** |

两项总计值均基于优化构建版本，并包含其共享守护进程。每个数值均为 Linux 上五次运行的中位数。“额外开销”按每次运行的 **(10 个会话的 PSS − 1 个会话的 PSS) ÷ 9** 计算，其中 PSS 为比例集大小（Proportional Set Size）。

五轮会话使用脚本化的模型回复和真实工具。全新终端接受输入但不运行任何对话轮次。无服务模式仅统计客户端内存。

[测试方法与复现步骤](docs/benchmarks/session-pss-2026-12-20.md) · [原始测量数据 (KiB)](docs/benchmarks/session-pss-2026-12-20.csv) · [图表](https://jcode.sh/#benchmarks)

<details>
<summary>2026 年 10 月 21 日快照：与其他工具的对比</summary>

早期的无头模式对比使用了在线真实模型。12 月的脚本测试仅对比了两个 jcode 构建版本。

#### 无头模式 RAM

| 工具 | 首个会话 | 每个额外会话 | 对比（额外会话） |
|---|---|---|---|
| **jcode** | **71.3 MB** | **~3.3 MB** | 基准 |
| **OpenCode** | 637.1 MB | ~5.9 MB | **1.8× 更高 RAM** |
| **pi** | 84.0 MB | ~79.6 MB | **24.1× 更高 RAM** |
| **Claude Code** | 272.9 MB | ~169.3 MB | **51.3× 更高 RAM** |
| **Codex CLI** | 398.6 MB | ~194.1 MB | **58.8× 更高 RAM** |

[原始无头模式基准测试](https://github.com/1jehuang/jcode/blob/e168c36cd92d9eadee3cd5386392920a1f393e49/scripts/bench_headless_memory.py)。

#### 首次输入响应时间

在 10 次交互式启动中，从键入文本到其显示在屏幕上的耗时。

| 工具 | 首次输入响应时间 | 对比 |
|---|---|---|
| **jcode** | **19.1 ms** | 基准 |
| **pi** | 596.4 ms | **慢 31.2×** |
| **Codex CLI** | 905.8 ms | **慢 47.4×** |
| **OpenCode** | 1047.9 ms | **慢 54.9×** |
| **Claude Code** | 3512.8 ms | **慢 183.9×** |

</details>

<div align="center">

## 截图

[在 jcode.sh 上浏览交互式图库](https://jcode.sh/#screenshots)。

<table>
  <tr>
    <td align="center"><a href="https://jcode.sh/screenshots/inline-image-rendering.webp"><img src="https://jcode.sh/screenshots/thumbs/inline-image-rendering.webp" alt="jcode 在读取图片文件后内联渲染截图" width="440" /></a><br>内联图片</td>
    <td align="center"><a href="https://jcode.sh/screenshots/resume-menu.webp"><img src="https://jcode.sh/screenshots/thumbs/resume-menu.webp" alt="jcode 带会话列表和预览的恢复会话菜单" width="440" /></a><br>恢复会话菜单</td>
  </tr>
  <tr>
    <td align="center"><a href="https://jcode.sh/screenshots/latex-math-rendering.webp"><img src="https://jcode.sh/screenshots/thumbs/latex-math-rendering.webp" alt="jcode 内联渲染 LaTeX 数学公式" width="440" /></a><br>内联 LaTeX</td>
    <td align="center"><a href="https://jcode.sh/screenshots/cache-cold-notification.webp"><img src="https://jcode.sh/screenshots/thumbs/cache-cold-notification.webp" alt="jcode 提示词缓存变冷警告" width="440" /></a><br>缓存变冷通知</td>
  </tr>
</table>

</div>

## 集群协作（Swarm）

在同一个仓库中启动两个或多个智能体，服务器会自动对其进行管理以实现原生协作。当智能体 A 编辑了智能体 B 已经读取的文件（即底层代码发生变化）时，服务器会通知智能体 B。智能体 B 如果认为无关可以忽略，也可以查看 diff 以确保没有冲突。每个智能体都具备消息通信能力，可以单独向某个智能体发私信、向服务器托管的所有其他智能体广播，或仅向同一仓库中工作的智能体广播。这样你就可以在同一个仓库中启动多个会话，并自动处理所有冲突。

智能体还可以自主拉起自己的集群。它们内置了 swarm 工具，可以生成自己的队友来并行完成任务。此时主智能体会成为协调者，生成的智能体则成为执行者。智能体分组、消息通道以及完成状态等都会被自动管理。该功能在无头模式和有界面模式下均可使用。

## OAuth 与提供商

支持[多种提供商](https://jcode.sh/docs#providers)，包括 Claude OAuth 和 OpenAI Codex OAuth。

## 可定制性 / 自开发

jcode 正在开创新的可定制形式，不再受限于插件或扩展的能力边界。只需让你的 jcode 智能体进入自开发（self-dev）模式，它就会开始修改自身的源代码。jcode 针对自我迭代进行了专门优化，内置了完善的自开发基础设施，支持自动编辑、构建、测试自身源码，然后重新加载自身二进制文件并在你的（可能是多个）会话中无缝继续工作。

<!-- Add self-dev demo thumbnail/video and fuller writeup here. -->

## 其他

- [Token 优化](docs/HARNESS.md#token-optimization)
- [KV 缓存](docs/HARNESS.md#kv-cache)
- [可爬坡优化的测量指标](docs/HARNESS.md#hill-climbable-measurements)
