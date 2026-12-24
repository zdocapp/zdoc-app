<div align="center">

<img width="110" src="apps/desktop/packaging/icons/stable/128x128@2x.png" alt="anarlog 图标" />

<h1>anarlog</h1>

<p><b>本地优先、开源的 AI 会议记事本。</b></p>

<p>
    <a href="https://anarlog.so">官网</a>
    &nbsp;•&nbsp;
    <a href="https://anarlog.so/download">下载</a>
    &nbsp;•&nbsp;
    <a href="https://docs.anarlog.so">文档</a>
    &nbsp;•&nbsp;
    <a href="https://anarlog.so/eu">欧盟与 GDPR</a>
    &nbsp;•&nbsp;
    <a href="https://anarlog.so/security">安全性</a>
    &nbsp;•&nbsp;
    <a href="https://anarlog.so/discord">Discord</a>
    &nbsp;•&nbsp;
    <a href="https://www.reddit.com/r/anarlog/">r/anarlog</a>
    &nbsp;•&nbsp;
    <a href="https://x.com/anarlogapp">@anarlogapp</a>
  </p>

<p>
    <a href="https://github.com/fastrepl/anarlog"><img src="https://img.shields.io/github/stars/fastrepl/anarlog?style=flat&color=ffe09d" alt="GitHub stars" /></a>
    <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-black" alt="MIT 许可证" /></a>
    <a href="https://anarlog.so/discord"><img src="https://img.shields.io/badge/Discord-join-5865F2?logo=discord&logoColor=white" alt="Discord" /></a>
    <a href="https://deepwiki.com/fastrepl/anarlog"><img src="https://deepwiki.com/badge.svg" alt="Ask DeepWiki" /></a>
  </p>

<img width="100%" src="assets/readme/anarlog-2.0-demo.gif" alt="Anarlog 演示：示例会议议程、实时逐字稿与摘要。团队将于周五发布 Beta 版。Mina 将在中午前发送邀请。" />

</div>

<br />

anarlog 是 Granola 的开源替代方案。它无需派机器人加入通话即可记录会议笔记：直接监听你的设备音频，支持在本地机器上完成转写，并将你的笔记保存在本地 SQLite 数据库中。

在 macOS 15 或更高版本上：

```bash
brew install --cask anarlog
```

在 Windows 10 或 11（x64，Beta）上，请在 PowerShell 中运行：

```powershell
winget install --id Microsoft.VCRedist.2015+.x64 --exact --source winget
winget install --id XPDLN196NKSW10 --source msstore
```

第一条命令会安装 anarlog 所需的 Microsoft Visual C++ 运行时。第二条命令会从 Microsoft Store 安装 anarlog。

在 Linux（Beta）上，请复制 [Debian 与 Ubuntu](#apt-repository-debian-and-ubuntu)、[Arch Linux](#arch-linux) 或[其他发行版](#other-linux-distributions)对应的命令。

Windows 与 Linux 构建版（Beta）以及 macOS DMG 安装包可在 [anarlog.so/download](https://anarlog.so/download) 获取。完整安装方式请参阅[安装](#install)。

<a id="get-started"></a>

## 安装

| 平台                                                | 安装方式                                                                                                                                    | 状态 |
| --------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------- | ------ |
| macOS 15 或更高版本（Apple Silicon 或 Intel）          | `brew install --cask anarlog`，或从 [anarlog.so/download](https://anarlog.so/download) 下载 DMG                                                 |        |
| Windows 10 或 11（x64）                              | 上方 WinGet 命令，或从 [anarlog.so/download](https://anarlog.so/download) 获取安装程序或通过 Microsoft Store 安装                                | Beta   |
| Debian 13、Ubuntu 24.04 或更高版本（x64 或 ARM64）    | 已签名的 APT 软件源，见[下方命令](#apt-repository-debian-and-ubuntu)，或从 [anarlog.so/download](https://anarlog.so/download) 下载 `.deb` | Beta   |
| Arch Linux（x64 或 ARM64）                           | PKGBUILD，见[下方命令](#arch-linux)                                                                                                           | Beta   |
| 其他使用 glibc 2.39 或更高版本的 Linux（x64 或 ARM64） | [Homebrew](#other-linux-distributions)，或从 [anarlog.so/download](https://anarlog.so/download) 下载 AppImage                                   | Beta   |

[桌面端安装指南](https://docs.anarlog.so/desktop-installation)对每种方式都有更详细的说明。

每个发行版本及其构建产物的 SHA-256 校验和均发布于 [GitHub Releases](https://github.com/fastrepl/anarlog/releases/latest)。

端侧实时转写（Soniqo、Apple Speech）需要受支持的 Apple Silicon Mac。内置 Whisper 模型同样支持在 Apple Silicon、Windows 与 Linux 上进行本地转写（x86-64 需 CPU 支持 AVX2、FMA、F16C 和 BMI2），但采用批处理模式而非实时转写。Intel Mac 用户可使用本地转写服务或自选服务商。

### APT 软件源（Debian 与 Ubuntu）

适用于 Debian 13、Ubuntu 24.04 或更高版本。在更早的发行版上，软件包可以安装，但 anarlog 无法启动。

```bash
sudo apt update && sudo apt install -y curl ca-certificates

sudo install -d -m 0755 /etc/apt/keyrings
curl -fsSL https://anarlog.so/apt/anarlog-archive-keyring.asc \
  | sudo tee /etc/apt/keyrings/anarlog.asc > /dev/null
sudo chmod a+r /etc/apt/keyrings/anarlog.asc

sudo tee /etc/apt/sources.list.d/anarlog.sources > /dev/null <<'EOF'
Types: deb
URIs: https://anarlog.so/apt
Suites: stable
Components: main
Signed-By: /etc/apt/keyrings/anarlog.asc
EOF

sudo apt update && sudo apt install anarlog
```

之后新版本可通过 `apt upgrade` 自动获取。

### Arch Linux

安装 `base-devel` 后，使用本仓库的 PKGBUILD 构建软件包：

```bash
mkdir -p anarlog-bin && cd anarlog-bin
curl -fsSLO https://raw.githubusercontent.com/fastrepl/anarlog/main/packaging/aur/anarlog-bin/PKGBUILD
makepkg -si
```

再次运行相同命令即可更新。

### 其他 Linux 发行版

使用 [Homebrew](https://brew.sh) 时，与 macOS 相同的命令会安装 AppImage 并将其添加到应用菜单：

```bash
brew install --cask anarlog
```

接下来，[录制你的第一场会议](https://docs.anarlog.so/quickstart)。

## 为什么选择 anarlog

- **无需机器人加入通话。** anarlog 直接在你的设备上采集音频，参会者列表中不会出现任何机器人。
- **按你所需保持本地运行。** 内置转写模型在设备端运行：在受支持的 Apple Silicon Mac 上支持实时转写，Whisper 在 Apple Silicon、Windows 与 Linux 上支持批量转写。搭配 Ollama 或 LM Studio 等本地模型服务后，摘要与对话也能完全在你的电脑上运行；若已登录的对话启用了网页搜索，搜索查询会发送至 Anarlog 托管服务。
- **你的数据，以可读格式保存。** 笔记与逐字稿存储在本地 SQLite 中，录音保存为本地文件，且可随时导出为 Markdown。
- **自带 AI。** 支持使用你自己的 API Key 接入受支持的服务商，或连接任意兼容 OpenAI 接口的本地服务。
- **云端完全可选。** 本地录音与笔记无需注册账号。托管 AI、加密 CloudSync 与分享属于 Anarlog Pro 功能，Anarlog Cloud 运行在美国。Pro 用户的 CloudSync 默认开启并在加密配置完成后启动，你可在 **Settings → Sync** 中将其关闭。
- **MIT 许可证。** 自由 Fork、审计或自行编译构建。

## anarlog、Granola 与 Otter 对比

三者都用于生成 AI 会议笔记，但它们在会议数据的存储与处理位置以及代码是否开放方面存在差异。

|                      | anarlog                                                                                         | Granola                                                                                 | Otter                                                                                                              |
| -------------------- | ----------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------ |
| 通话中的机器人       | 无。直接采集你的设备音频                                                                        | 无。采集设备音频进行实时转写，且不保留录音                                              | 可选。Otter Notetaker 会作为可见访客加入 Zoom、Google Meet 或 Teams；桌面应用也可在不派机器人时录制                |
| 会议数据存储位置     | 你电脑上的本地 SQLite                                                                           | 你的 Granola 账号，托管于美国 AWS，带本地缓存供离线查看                                 | 你的 Otter 工作区，托管于 AWS                                                                                      |
| 转写与 AI            | 由你决定：端侧模型、本地服务、自有 API Key 或可选的 Anarlog Cloud（美国）                       | Granola 云端。不支持自带模型                                                            | Otter 云端。桌面端与离线录音会上传进行转写                                                                         |
| 源代码               | MIT 许可证，开源托管于 GitHub                                                                   | 未列出开源许可证                                                                        | 未列出开源许可证                                                                                                   |

它们在某些方面领先于 anarlog：Otter Notetaker 可以代你参加你缺席的会议，Granola 提供用于共享与 AI 增强笔记的托管工作区，且两者均持有 SOC 2 Type II 报告。anarlog 不声称拥有 SOC 2、ISO 27001 或 HIPAA 认证，其可选云服务运行在美国。

各厂商细节均于 2026 年 12 月依据其公开页面核对：Granola 的[安全性](https://www.granola.ai/security)、[转写说明](https://docs.granola.ai/help-center/taking-notes/transcription)与[数据 FAQ](https://docs.granola.ai/help-center/consent-security-privacy/security-privacy-data-faqs)；Otter 的 [Notetaker](https://help.otter.ai/hc/en-us/articles/4425393298327-Otter-Notetaker-Overview)、[桌面应用](https://help.otter.ai/hc/en-us/articles/35973988280215-Otter-Desktop-App-Mac-Windows)、[离线录音](https://help.otter.ai/hc/en-us/articles/44008744581271-Record-with-Otter-offline-or-without-an-internet-connection)与[隐私和安全](https://otter.ai/privacy-security)。完整对比请参阅 [anarlog vs Granola](https://anarlog.so/blog/anarlog-vs-granola/) 和 [anarlog vs Otter](https://anarlog.so/blog/anarlog-vs-otter/)。

如果 anarlog 契合你的工作方式，欢迎[为本仓库点亮 Star](https://github.com/fastrepl/anarlog)，这有助于更多人发现它。

## Anarlog 2.0：基于 GPUI 重构

Anarlog 2.0 用基于 [GPUI](https://www.gpui.rs/) 构建的原生 Rust UI 替换了原先的 Tauri 与系统 WebView 外壳，你的笔记仍保留在同一个本地 SQLite 数据库中。在 macOS 上与 1.4.35 版本的对比如下：

| 指标（macOS）                 | 1.4.35     | 2.0      |
| ----------------------------- | ---------- | -------- |
| 冷启动（5,000 条笔记列表）    | 4,404.8 ms | 248.7 ms |
| 空闲内存（窗口可见）          | 985.1 MiB  | 52.2 MiB |

Linux 与 Windows 测试结果、测试夹具及注意事项请参阅[使用 GPUI 重构 Anarlog](https://anarlog.so/blog/rebuilding-anarlog-in-gpui/)。版本发布说明见[更新日志](https://anarlog.so/changelog)。

## 各环节运行位置

| 工作流环节                   | 运行位置                                                                                                                                                                                                                                                                                                                                                                                                                 |
| ---------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 音频采集与录制               | 你的设备                                                                                                                                                                                                                                                                                                                                                                                                                 |
| 语音转写                     | 你的设备（端侧模型或本地服务），或你选择的服务商                                                                                                                                                                                                                                                                                                                                                                         |
| 笔记与逐字稿存储             | 本地 SQLite 与本地文件                                                                                                                                                                                                                                                                                                                                                                                                   |
| AI 摘要与对话                | 由你决定：本地模型、自有 API Key 或可选的 Anarlog Cloud（美国）                                                                                                                                                                                                                                                                                                                                                          |
| 同步                         | 非 Pro 版本仅存本地。Pro 版本的 CloudSync 默认开启并在加密配置完成后启动，可在 **Settings → Sync** 中关闭                                                                                                                                                                                                                                                                                                                |
| 分享                         | 仅在你主动分享或将文件夹设为自动分享新笔记时触发。单条笔记分享会发送标题、会议时间、参会人与摘要，在分享期间持续更新摘要，且仅当你开启 **Share audio** 时才附带录音。文件夹分享会发送文件夹说明及其中的每条笔记（有摘要发摘要，无摘要发笔记正文），不包含录音。详见[分享说明](https://docs.anarlog.so/sharing)。 |

## AI 工作原理

anarlog 将音频转写与用于摘要和对话的语言模型解耦，你可以独立更换其中任意一项而不影响另一项。

| 阶段                                        | 应用设置                    | Anarlog Cloud（可选，运行于美国）                                                                                                                                            | 本地或自带模型                                                                                                                                                         |
| ------------------------------------------- | --------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 音频 → 逐字稿                               | **AI → Transcription**      | 托管的 **Pro (Cloud)** 在实时与批量转写中优先使用 Soniox 6，以 Deepgram Nova 3 作为主备选，并按语种与模式启用其他符合条件的备选方案。                                        | 受支持 Apple Silicon Mac 上的 Soniqo 或 Apple Speech（实时），Apple Silicon、Windows 与 Linux 上的 Whisper（批量），或你自选的转写服务商与模型                         |
| 逐字稿 + 备忘 → 摘要、标题或对话            | **AI → Summaries and chat** | 托管的 **Auto**（亦显示为 Pro (Cloud)）目前通过 OpenRouter 使用最新的 Claude Sonnet 别名。                                                                                   | 你自选的 API、订阅、Ollama 等兼容 OpenAI 的本地服务，或符合条件的 Apple Intelligence                                                                                   |

你当前选择的服务商与模型（或托管路由）始终可在 **Settings → Voice** 与 **Settings → Intelligence** 中查看。阅读[模型与服务商](https://docs.anarlog.so/models-and-providers)以了解当前路由、本地模型列表与隐私边界。

## CLI 与 MCP

`anarlog` 命令将 CLI 与本地 MCP 服务器集于同一个可执行文件中。它直接读取桌面应用的本地数据库，让智能体无需云端账号即可搜索和读取你的会议内容。直接下载版桌面应用可在 **Settings → Integrations**（依次进入 **Advanced** → **CLI & MCP**）中安装；Mac App Store 版本不包含该工具，需从源码构建：

```bash
cargo install --locked --path apps/cli
anarlog --version
```

通过 stdio 连接 MCP 客户端的配置如下：

```json
{
  "mcpServers": {
    "anarlog": {
      "command": "anarlog",
      "args": ["mcp"]
    }
  }
}
```

该本地服务器不会监听任何端口，也不会向 Anarlog 服务器发送任何会议数据。详见 [CLI 安装](https://docs.anarlog.so/installation)与[面向智能体的 MCP](https://docs.anarlog.so/agents/mcp)。

## 问题反馈与建议

请在 [GitHub Issues](https://github.com/fastrepl/anarlog/issues) 报告 Bug，并附上你的操作系统与 Anarlog 版本号。如有疑问或想法，欢迎在 [GitHub Discussions](https://github.com/fastrepl/anarlog/discussions) 交流，或加入我们的 [Discord](https://anarlog.so/discord)。

请通过 [GitHub 私密漏洞报告](https://github.com/fastrepl/anarlog/security/advisories/new)私下报告安全漏洞，不要在公开 Issue 中提交。详见 [SECURITY.md](SECURITY.md)。

## 仓库结构

| 路径                | 内容说明                                                                               |
| ------------------- | -------------------------------------------------------------------------------------- |
| `apps/desktop`      | 基于 GPUI 构建的原生 Rust 桌面应用                                                     |
| `apps/web`          | anarlog.so 官网、账号门户与分享笔记页面；非桌面记事本                                  |
| `apps/api`          | 用于 AI、同步、分享与集成的可选托管服务                                                |
| `apps/cli`          | 本地 CLI 与 MCP 服务器                                                                 |
| `apps/mobile`       | iOS 与 Android 客户端源码                                                              |
| `apps/stripe`       | 计费集成                                                                               |
| `apps/watch/apple`  | 随移动端应用构建的 watchOS 配套源码                                                    |
| `crates/*`          | 负责音频采集、转写、说话人分离、存储与服务的 Rust 库                                   |
| `packages/*`        | 供编辑器、移动端数据库运行时、Supabase 辅助工具与 UI 使用的共享 TypeScript 包          |
| `supabase/`         | 托管认证、分享、同步、计费与 Cloud API 数据                                            |
| `skills/anarlog`    | 已发布的 CLI 与 MCP 服务器智能体技能                                                   |
| `enterprise/`       | 源码可见的企业版组件，采用商业许可                                                     |

## 本地开发

本地优先的桌面应用与网站无需配置密钥即可启动。托管 AI、CloudSync、认证、计费以及外部集成需要对应的可选本地服务与配置。

你需要 Node.js 22 或更高版本、pnpm 11.1.1、Rust（根工作区见 `rust-toolchain.toml`，桌面应用见 `apps/desktop/rust-toolchain.toml`）以及 [process-compose](https://f1bonacc1.github.io/process-compose/installation/) 1.122.0 或更高版本（macOS 上运行 `brew install process-compose`）。Apple Silicon Mac 还需要安装包含 Metal Toolchain 组件的 Xcode 以编译 MLX 着色器库（Xcode 26 及以上版本可运行 `DEVELOPER_DIR=/Applications/Xcode.app/Contents/Developer xcodebuild -downloadComponent MetalToolchain`）；仅安装 Command Line Tools 并不足够。在 Debian 或 Ubuntu 上，仓库提供了自动安装所需工具链与系统包的脚本：

```bash
bash scripts/setup-linux.sh
```

安装工作区依赖并启动你要开发的应用：

```bash
pnpm install --frozen-lockfile
pnpm dev:desktop
# or
pnpm dev:web
```

Process Compose 会先构建共享 UI、管理各应用进程，并将日志保存在 `.process-compose/` 下。完成可选后端配置后，可运行 `pnpm dev` 一键启动桌面端、Web、API 与本地 Supabase 完整技术栈。

有关后端配置、进程控制、校验命令、代码归属与贡献流程，请阅读 [CONTRIBUTING.md](CONTRIBUTING.md)。如需某个子系统的代码索引级讲解，可向 [DeepWiki](https://deepwiki.com/fastrepl/anarlog) 提问。

## 名称沿革

**anarlog** 最初名为 **Hyprnote**，之后曾短暂使用 **char** 这一名称。

Fastrepl 目前打造两款产品。**anarlog** 是 Fastrepl 开源、本地优先的会议笔记应用，保持活跃开发并为团队与企业提供商业支持：包含采用 MIT 许可证的社区客户端，以及采用商业许可的企业级管控与客户自托管采集能力（详见[企业版](https://anarlog.so/enterprise)与[欧盟与 GDPR](https://anarlog.so/eu)）。**[char](https://char.com)** 则是 Fastrepl 另一款独立的 AI 待办记事本。

社区版应用将持续采用 MIT 许可证，支持自由 Fork 与从源码构建，专为由你自主掌控的本地笔记而生。

如果你从 Granola 迁移而来，欢迎加入。如果你从 Hyprnote 回归，欢迎回来。

无论哪种方式，它都属于你。

## 参与贡献

欢迎提交 Pull Request 与文档修复。

- 提交 Pull Request 前请阅读 [CONTRIBUTING.md](CONTRIBUTING.md)。
- 在 [GitHub Issues](https://github.com/fastrepl/anarlog/issues) 报告问题，并在 [GitHub Discussions](https://github.com/fastrepl/anarlog/discussions) 提问或分享想法。
- 加入 Discord 或 [r/anarlog](https://www.reddit.com/r/anarlog/) 社区交流。

`enterprise/` 目录之外的贡献均基于 MIT 许可证分发。

## 许可证

- 社区版应用：[MIT](LICENSE)
- 企业版组件：[商业许可](LICENSE.enterprise)
- 完整许可边界：[LICENSING.md](LICENSING.md)

由 [fastrepl](https://github.com/fastrepl) 维护。

## 贡献者

<a href="https://github.com/fastrepl/anarlog/graphs/contributors">
  <img src="https://contrib.rocks/image?repo=fastrepl/anarlog" alt="贡献者" />
</a>
