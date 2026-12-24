[![Electron Logo](https://electronjs.org/images/electron-logo.svg)](https://electronjs.org)

[![GitHub Actions 构建状态](https://github.com/electron/electron/actions/workflows/build.yml/badge.svg)](https://github.com/electron/electron/actions/workflows/build.yml)

:memo: 可用译本：🇨🇳 🇧🇷 🇪🇸 🇯🇵 🇷🇺 🇫🇷 🇺🇸 🇩🇪。欢迎在我们的 [Crowdin](https://crowdin.com/project/electron) 项目中查看这些文档的其他语言版本。

Electron 框架让你能够使用 JavaScript、HTML 和 CSS 编写跨平台桌面应用程序。它基于 [Node.js](https://nodejs.org/) 和 [Chromium](https://www.chromium.org)，并被 [Visual Studio Code](https://github.com/Microsoft/vscode/) 以及许多其他[应用](https://electronjs.org/apps)所采用。

关注 Twitter 上的 [@electronjs](https://twitter.com/electronjs) 以获取重要公告。

本项目遵循 Contributor Covenant [行为准则](https://github.com/electron/electron/tree/main/CODE_OF_CONDUCT.md)。参与本项目即表示你同意遵守此准则。如遇不当行为，请发送邮件至 [coc@electronjs.org](mailto:coc@electronjs.org) 进行报告。

## 安装

要安装预构建的 Electron 二进制文件，请使用 [`npm`](https://docs.npmjs.com/)。推荐的做法是将 Electron 作为开发依赖安装到你的应用中：

```sh
npm install electron --save-dev
```

如需更多安装选项和故障排查提示，请参阅[安装指南](docs/tutorial/installation.md)。关于如何在应用中管理 Electron 版本，请参阅 [Electron 版本管理](docs/tutorial/electron-versioning.md)。

## 平台支持

每个 Electron 发行版都会为 macOS、Windows 和 Linux 提供二进制文件。

* macOS（Ventura 及更高版本）：Electron 为 macOS 提供 64 位 Intel 和 Apple Silicon / ARM 二进制文件。
* Windows（Windows 10 及更高版本）：Electron 为 Windows 提供 `x64`（`amd64`）和 `arm64` 二进制文件。
* Linux：Electron 为 Linux 提供 `x64`（`amd64`）和 `arm64` 二进制文件。Electron 支持仍同时受 Chromium 和发行版维护方支持（无需付费订阅）的主流 Linux 发行版（如 Ubuntu、Fedora、Debian）。预构建二进制文件基于 Ubuntu 构建。

总体而言，Electron 尽量[在平台支持方面与 Chromium 保持一致](https://support.google.com/chrome/answer/95346)。

## Electron Fiddle

使用 [`Electron Fiddle`](https://github.com/electron/fiddle) 来构建、运行和打包小型 Electron 实验项目，查看所有 Electron API 的代码示例，并尝试不同版本的 Electron。它旨在帮助你更轻松地开启 Electron 之旅。

## 学习 Electron 的资源

* [electronjs.org/docs](https://electronjs.org/docs) - Electron 的全部文档
* [electron/fiddle](https://github.com/electron/fiddle) - 用于构建、运行和打包小型 Electron 实验项目的工具

## 编程式使用

大多数人通过命令行使用 Electron，但如果你在 **Node 应用**（而非 Electron 应用）中 require `electron`，它将返回二进制文件的路径。你可以利用这一点从 Node 脚本中启动 Electron：

```javascript
const electron = require('electron')
const proc = require('node:child_process')

// 将输出类似 /Users/maf/.../Electron 的路径
console.log(electron)

// 启动 Electron
const child = proc.spawn(electron)
```

### 镜像源

* [中国](https://npmmirror.com/mirrors/electron/)

请参阅[高级安装说明](https://www.electronjs.org/docs/latest/tutorial/installation#mirror)，了解如何使用自定义镜像源。

## 文档翻译

我们通过 [Crowdin](https://crowdin.com/project/electron) 以众包方式翻译文档。目前我们接受简体中文、法语、德语、日语、葡萄牙语、俄语和西班牙语的翻译。

## 参与贡献

如果你有兴趣报告/修复问题并直接为代码库做出贡献，请参阅 [CONTRIBUTING.md](CONTRIBUTING.md)，了解我们的需求以及如何开始。

## 社区

关于报告错误、获取帮助、查找第三方工具和示例应用等更多信息，请参阅[社区页面](https://www.electronjs.org/community)。

## 许可证

[MIT](https://github.com/electron/electron/blob/main/LICENSE)

使用 Electron 徽标时，请确保遵守 [OpenJS Foundation 商标政策](https://trademark-policy.openjsf.org/)。
