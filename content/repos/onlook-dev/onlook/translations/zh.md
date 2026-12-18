<div align="center">
<img width="800" alt="header image" src="assets/web-preview.png">
<h3 align="center">Onlook</h3>
  <p align="center">
    <strong>面向设计师的开发者工具</strong>
    <br />
    Onlook 是一款免费、本地优先（local-first）的编辑器，让设计师直接在代码中打造卓越的产品体验
    <br />
    <br />
    <a href="https://www.onlook.com/install?utm_source=github&utm_medium=readme"><strong>→ 立即下载 </strong></a>
  </p>
  <p align="center">
    👨‍💻👩‍💻👨‍💻
    <a href="https://www.ycombinator.com/companies/onlook/jobs/">我们正在旧金山招聘工程师和设计师！</a>
    👩‍💻👨‍💻👩‍💻
  </p>

[![Discord][discord-shield]][discord-url]
[![LinkedIn][linkedin-shield]][linkedin-url]
[![X / Twitter][twitter-shield]][twitter-url]
[![YouTube][youtube-shield]][youtube-url]
[![Substack][substack-shield]][substack-url]

[中文](https://www.readme-i18n.com/onlook-dev/onlook?lang=zh) |
[Español](https://www.readme-i18n.com/onlook-dev/onlook?lang=es) |
[Deutsch](https://www.readme-i18n.com/onlook-dev/onlook?lang=de) |
[français](https://www.readme-i18n.com/onlook-dev/onlook?lang=fr) |
[Português](https://www.readme-i18n.com/onlook-dev/onlook?lang=pt) |
[Русский](https://www.readme-i18n.com/onlook-dev/onlook?lang=ru) |
[日本語](https://www.readme-i18n.com/onlook-dev/onlook?lang=ja) |
[한국어](https://www.readme-i18n.com/onlook-dev/onlook?lang=ko)

</div>


# 开源、视觉优先的代码画布

在专为创意工作打造的画布上，借助 AI 构思并制作网站、原型和设计稿。实时查看真实应用的运行效果，以可视化方式雕琢界面，并交由你自己的 Agent 编写代码。它是 Figma、V0、Replit Agent、Base 44、Webflow 等产品的开源替代方案。

## 为什么选择 Onlook

- 🎨 **为设计而生。** Onlook 是面向设计师的开源开发者工具。你可以在画布上实时查看真实应用的运行状态，并排探索多种创意方案，以可视化方式塑造界面，而无需在终端中操作。使用本地字体和资源，设计应用、网站、海报、平面视觉等各类作品。
- 🤖 **自带你的 Agent。** 我们不捆绑自有模型。直接连接你已有的 Claude Code 或 ChatGPT/Codex 账号，即可让该 Agent 在你的项目中开展工作。通过 MCP 连接器接入更多工具，把创意工作流所需的全部上下文带入画布。支持跨仓库、跨页面同时推进多项设计任务。
- 📁 **直接基于你的真实仓库工作。** Onlook 可打开本机上的任意 Git 仓库并启动你自己的开发服务器，因此你设计的就是真实产品本身，而非事后还需要他人重新还原的静态原型。
- 🖥️ **本地优先的桌面应用。** Onlook 运行在你的电脑本地。代码始终留在本地设备中，从源码构建无需 Onlook 账号、云端密钥或 `.env` 文件。
- 📤 **轻松分享你的成果。** 可将 Samples 导出为独立完整的 HTML、PNG、JPEG 或 PDF 文件，方便交付、评审或发布。
- 🧡 **开源开放。** 采用 Apache 2.0 协议。欢迎阅读源码、Fork 并按需定制（我们也很期待看到你的定制方案！）。

## 使用 Onlook 可以做什么

- [x] 在真实代码库上直接设计
  - [x] 在无限画布上实时预览运行中的应用
  - [x] 并排查看移动端、平板端和桌面端画框
  - [x] 安全的 worktree 副本，绝不直接改动你的原始目录
  - [x] 多标签页并行处理多个项目
- [x] 与你的专属 Agent 协作设计
  - [x] 接入你自己的 Claude Code 或 ChatGPT/Codex 订阅方案
  - [x] 针对画布上的任意元素提问
  - [x] 由 Agent 自动为你排布画布（变体、状态、交互流程）
  - [x] 在画布上放置参考图片
- [x] 快速草图与分享
  - [x] 使用 Artifacts 在仓库外快速制作 HTML 草图
  - [x] 导出为 HTML、PDF、PNG 和 JPEG
- [x] 一键交付上线
  - [x] 导入 GitHub 仓库
  - [x] 从零创建全新的代码库
  - [x] 一键发起 Pull Request，涵盖检查到合并全流程

## 快速开始
🖥️ [下载桌面客户端](https://www.onlook.com/install)（推荐）– 上手 Onlook 最快捷的方式。

* macOS（Apple Silicon · Intel x64）→ [下载](https://www.onlook.com/install)
* Windows（x64）→ [下载](https://www.onlook.com/install)
* Linux – 暂未发布 Linux 构建版本，我们仍在评估 Linux 平台需求。欢迎加入 [Linux 候补名单](https://www.onlook.com/waitlist?os=linux)，有新进展时我们将通过邮件通知你。

🧑‍💻 从源码构建 – [SOURCE_BUILD.md](SOURCE_BUILD.md) 介绍了如何在 Mac 上构建并运行 Onlook，无需 Onlook 账号或云端密钥。

## 工作原理

1. **打开项目。** 将 Onlook 指向电脑上的任意 Git 仓库，或直接导入一个仓库。你的代码仍保留在原位置。
2. **Onlook 启动应用。** 它会在本地启动你项目自身的开发服务器，与在终端中运行的方式一致。
3. **在画布上实时预览。** 运行中的应用会以画框形式呈现在开放画布上，方便你并排对比不同页面、尺寸和设计思路。
4. **与 Agent 协作设计。** 在对话中描述你的想法。Onlook 会将请求发送给你已连接的 Claude Code 或 ChatGPT/Codex 账号，由该 Agent 直接编辑仓库中的真实文件。
5. **实时查看更新。** 随着开发服务器热重载，改动会即时显示在画布上，同时 Git 会完整记录所有变更。
6. **分享成果。** 将 Samples 导出为独立完整的 HTML、PNG、JPEG 或 PDF。

由于 Onlook 使用项目自身的工具链运行应用，因此兼容你开发服务器所支持的所有 Web 框架和编程语言。

## 示例工作流

1. 点击项目页面左上角的「New Draft」按钮，新建一个空白项目。
2. 使用屏幕右下角的输入框，写下你希望在 Onlook 中设计的内容。
3. 回答 Agent 提出的澄清问题，等待其完成构建。
4. 单击选中单个画框作为后续提示词的上下文，或双击特定元素使用行内对话，引导 AI 精准编辑该元素。
5. 围绕一个或多个设计持续提出更多想法，直到准备好与同事分享。
6. 选中想要分享的画框，让 Agent 将其转换为可导出的 Artifact。
7. 点击画框右上角的导出按钮，将该 Sample 导出为 HTML 或 PNG。
8. 将导出的 Sample 发送到 Slack、邮件或其他即时通讯工具中分享。


## 我们的技术栈

| 层级 | 技术栈 |
|---|---|
| 桌面端 | [Electron](https://www.electronjs.org/) · [React 19](https://react.dev/) · [Astryx](https://astryx.atmeta.com/)（设计系统）· [React Flow](https://reactflow.dev/) · [Zustand](https://zustand.docs.pmnd.rs/) · [CodeMirror](https://codemirror.net/) |
| 你的项目 | 使用 [Git](https://git-scm.com/) 直接在仓库中协作 · 使用 [node-pty](https://github.com/microsoft/node-pty) 运行开发服务器和终端 Shell |
| 工具链 | [Bun](https://bun.sh/) · [Turborepo](https://turbo.build/) · 使用情况统计分析（参见[使用数据](#usage-data)） |
| 导出能力 | HTML · PNG 与 JPEG（[Electron capturePage](https://www.electronjs.org/docs/latest/api/web-contents#contentscapturepagerect-opts)） · PDF（[Electron printToPDF](https://www.electronjs.org/docs/latest/api/web-contents#contentsprinttopdfoptions)）与 [pdf-lib](https://pdf-lib.js.org/) |


## 参与贡献

如果你有改进建议，欢迎 Fork 本仓库并提交 Pull Request，也可以浏览[待解决的 Issue](https://github.com/onlook-dev/onlook/issues)。

详细贡献指南与行为准则请参阅 [CONTRIBUTING.md](CONTRIBUTING.md)。

如需报告安全问题，请遵循 [SECURITY.md](SECURITY.md)，不要直接公开创建 Issue。

#### 贡献者

<a href="https://github.com/onlook-dev/onlook/graphs/contributors">
  <img src="https://contrib.rocks/image?repo=onlook-dev/onlook" />
</a>

## 联系我们

- 联系渠道：[Discord](https://discord.gg/hERDfFZCsH) - [邮箱](mailto:contact@onlook.com)
- 最新动态：[Twitter](https://twitter.com/onlookdev) - [LinkedIn](https://www.linkedin.com/company/onlook/) - [YouTube](https://youtube.com/@onlookdev) - [Substack](https://onlook.substack.com/)
- 项目地址：[https://github.com/onlook-dev/onlook](https://github.com/onlook-dev/onlook)
- 官方网站：[https://onlook.com](https://onlook.com/?utm_source=github&utm_medium=readme&utm_campaign=github)

## 正在寻找旧版 Onlook？

- **Onlook v1（Web 版）：** 浏览器版本位于本仓库的 [`v1` 分支](https://github.com/onlook-dev/onlook/tree/v1)。
- **Onlook Desktop（Electron 初代）：** 首个桌面版本位于 [onlook-dev/desktop](https://github.com/onlook-dev/desktop)。

## 使用数据

Onlook 会收集产品使用情况分析数据以帮助我们持续改进应用。官方下载版本默认开启；从源码构建时会先征询你的同意。你可以在设置中关闭，或设置环境变量 `STUDIO_TELEMETRY=0` 以在不启用遥测的情况下运行或构建。详情请参阅[隐私政策](https://www.onlook.com/privacy-policy)。

## 开源许可

Onlook 的源代码基于 Apache 2.0 许可证分发，详情请参阅 [LICENSE](LICENSE)。

该许可证仅涵盖源代码，并不适用于本仓库中的所有资源文件。Onlook 的图标来自 Iconists 的 [Central Icons](https://iconists.co/central)，仅授权 Onlook 用于其自有产品，该授权不延伸至 Fork 项目。Onlook 的品牌标识、DMG 美术资源和音效同样不在开源许可范围内。关于受许可覆盖的内容以及 Fork 时需要替换的资源，请参阅 [ASSETS.md](ASSETS.md)；第三方声明请参阅 [NOTICE](NOTICE)。

<!-- https://www.markdownguide.org/basic-syntax/#reference-style-links -->

[linkedin-shield]: https://img.shields.io/badge/-LinkedIn-0A66C2?style=flat-square&logo=data:image/svg%2bxml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0id2hpdGUiPjxwYXRoIGQ9Ik0yMC40NSAyMC40NWgtMy41NnYtNS41N2MwLTEuMzMtLjAyLTMuMDQtMS44NS0zLjA0LTEuODUgMC0yLjEzIDEuNDUtMi4xMyAyLjk0djUuNjdIOS4zNVY5aDMuNDF2MS41NmguMDVjLjQ4LS45IDEuNjQtMS44NSAzLjM3LTEuODUgMy42IDAgNC4yNyAyLjM3IDQuMjcgNS40NnY2LjI4ek01LjM0IDcuNDNhMi4wNiAyLjA2IDAgMSAxIDAtNC4xMyAyLjA2IDIuMDYgMCAwIDEgMCA0LjEzek03LjEyIDIwLjQ1SDMuNTZWOWgzLjU2djExLjQ1ek0yMi4yMiAwSDEuNzdDLjc5IDAgMCAuNzcgMCAxLjczdjIwLjU0QzAgMjMuMjMuNzkgMjQgMS43NyAyNGgyMC40NWMuOTggMCAxLjc4LS43NyAxLjc4LTEuNzNWMS43M0MyNCAuNzcgMjMuMiAwIDIyLjIyIDB6Ii8+PC9zdmc+
[linkedin-url]: https://www.linkedin.com/company/onlook
[twitter-shield]: https://img.shields.io/badge/-X-000000?style=flat-square&logo=x&logoColor=white
[twitter-url]: https://x.com/onlookdev
[discord-shield]: https://img.shields.io/badge/-Discord-black?style=flat-square&logo=discord&logoColor=white&color=5865F2
[discord-url]: https://discord.gg/hERDfFZCsH
[youtube-shield]: https://img.shields.io/badge/-YouTube-black?style=flat-square&logo=youtube&logoColor=white&color=FF0000
[youtube-url]: https://www.youtube.com/@onlookdev
[substack-shield]: https://img.shields.io/badge/-Substack-black?style=flat-square&logo=substack&logoColor=white&color=FF6719
[substack-url]: https://onlook.substack.com
