<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./images/wordmark-dark.svg">
    <source media="(prefers-color-scheme: light)" srcset="./images/wordmark-light.svg">
    <img alt="esbuild：极速 JavaScript 打包工具" src="./images/wordmark-light.svg">
  </picture>
  <br>
  <a href="https://esbuild.github.io/">官网</a> |
  <a href="https://esbuild.github.io/getting-started/">快速开始</a> |
  <a href="https://esbuild.github.io/api/">文档</a> |
  <a href="https://esbuild.github.io/plugins/">插件</a> |
  <a href="https://esbuild.github.io/faq/">常见问题</a>
</p>

## 为什么选择 esbuild？

我们目前使用的 Web 构建工具比它们本应达到的速度慢了 10-100 倍：

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./images/benchmark-dark.svg">
    <source media="(prefers-color-scheme: light)" srcset="./images/benchmark-light.svg">
    <img alt="基准测试结果柱状图" src="./images/benchmark-light.svg">
  </picture>
</p>

esbuild 打包工具项目的主要目标是开启构建工具性能的新纪元，并在此过程中打造一款简单易用的现代化打包工具。

主要特性：

- 无需缓存即可实现极致速度
- 内置支持 [JavaScript](https://esbuild.github.io/content-types/#javascript)、[CSS](https://esbuild.github.io/content-types/#css)、[TypeScript](https://esbuild.github.io/content-types/#typescript) 和 [JSX](https://esbuild.github.io/content-types/#jsx)
- 为 CLI、JS 和 Go 提供直观易用的 [API](https://esbuild.github.io/api/)
- 支持打包 ESM 和 CommonJS 模块
- 支持打包 CSS，包括 [CSS modules](https://github.com/css-modules/css-modules)
- 支持 Tree shaking、[代码压缩](https://esbuild.github.io/api/#minify) 和 [Source Map](https://esbuild.github.io/api/#sourcemap)
- 提供 [本地服务器](https://esbuild.github.io/api/#serve)、[监听模式](https://esbuild.github.io/api/#watch) 和 [插件系统](https://esbuild.github.io/plugins/)

如果你想尝试使用 esbuild，请查看 [快速开始](https://esbuild.github.io/getting-started/) 指南。
