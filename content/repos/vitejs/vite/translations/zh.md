<p align="center">
  <br>
  <br>
  <a href="https://vite.dev" target="_blank" rel="noopener noreferrer">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="https://vite.dev/vite-light.svg">
      <source media="(prefers-color-scheme: light)" srcset="https://vite.dev/vite-dark.svg">
      <img alt="vite logo" src="https://vite.dev/vite-dark.svg" height="60">
    </picture>
  </a>
  <br>
  <br>
</p>
<br/>
<p align="center">
  <a href="https://npmjs.com/package/vite"><img src="https://img.shields.io/npm/v/vite.svg" alt="npm package"></a>
  <a href="https://nodejs.org/en/about/previous-releases"><img src="https://img.shields.io/node/v/vite.svg" alt="node compatibility"></a>
  <a href="https://github.com/vitejs/vite/actions/workflows/ci.yml"><img src="https://github.com/vitejs/vite/actions/workflows/ci.yml/badge.svg?branch=main" alt="build status"></a>
  <a href="https://chat.vite.dev"><img src="https://img.shields.io/badge/chat-discord-blue?style=flat&logo=discord" alt="discord chat"></a>
</p>
<br/>

# Vite ⚡

> 下一代前端开发与构建工具

- 💡 极速的服务启动
- ⚡️ 闪电般快速的热模块替换（HMR）
- 🛠️ 丰富的功能
- 📦 优化的构建
- 🔩 通用的插件接口
- 🔑 完备的类型化 API

Vite（法语意为“快速”，发音 [`/viːt/`](https://cdn.jsdelivr.net/gh/vitejs/vite@main/docs/public/vite.mp3)，类似“veet”）是一种新型前端构建工具，旨在为现代 Web 项目提供更快、更精简的开发体验。它主要由两部分组成：

- 一个开发服务器，它基于[原生 ES 模块](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Modules)提供了[丰富的内建功能增强](https://vite.dev/guide/features)，例如速度极快的[热模块替换（HMR）](https://vite.dev/guide/features#hot-module-replacement)。

- 一套构建指令，它使用 [Rolldown](https://rolldown.rs) 打包你的代码，并且预配置为可输出用于生产环境的高度优化静态资源。

此外，Vite 还通过其具备完整类型支持的[插件 API](https://vite.dev/guide/api-plugin.html) 和 [JavaScript API](https://vite.dev/guide/api-javascript.html) 提供了极高的可扩展性。

[阅读文档了解更多](https://vite.dev)。

## 核心包

| 包名                                            | 版本（点击查看更新日志）                                                                                                          |
| ----------------------------------------------- | :-------------------------------------------------------------------------------------------------------------------------------- |
| [vite](packages/vite)                           | [![vite version](https://img.shields.io/npm/v/vite.svg?label=%20)](packages/vite/CHANGELOG.md)                                    |
| [@vitejs/plugin-legacy](packages/plugin-legacy) | [![plugin-legacy version](https://img.shields.io/npm/v/@vitejs/plugin-legacy.svg?label=%20)](packages/plugin-legacy/CHANGELOG.md) |
| [create-vite](packages/create-vite)             | [![create-vite version](https://img.shields.io/npm/v/create-vite.svg?label=%20)](packages/create-vite/CHANGELOG.md)               |

## 参与贡献

请参阅[贡献指南](CONTRIBUTING.md)。

## 许可证

[MIT](LICENSE)。

## 赞助商

<p align="center">
  <a target="_blank" href="https://github.com/sponsors/vitejs">
    <img alt="sponsors" src="https://sponsors.vite.dev/sponsors.svg">
  </a>
</p>
