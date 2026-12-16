# GPUI

[![License](https://img.shields.io/badge/license-Apache--2.0-blue.svg)](https://github.com/zed-industries/gpui/blob/main/LICENSE-APACHE)
[![Crates.io](https://img.shields.io/crates/v/gpui.svg)](https://crates.io/crates/gpui)
[![Downloads](https://img.shields.io/crates/d/gpui.svg)](https://crates.io/crates/gpui)
[![Docs](https://docs.rs/gpui/badge.svg)](https://docs.rs/gpui)
[![Discord](https://img.shields.io/badge/discord-%23gpui-7389D8.svg?logo=discord&logoColor=ffffff)](https://discord.com/invite/zedindustries)

## 什么是 GPUI？

GPUI 是由 [Zed](https://zed.dev) 与 [Delta](https://delta.dev) 团队打造的 Rust GPU 加速 UI 框架。它原生支持 macOS、Windows、Linux 和 FreeBSD，并可通过 WebAssembly 在浏览器中运行。iOS 支持目前处于实验阶段。GPUI 基于 Apache-2.0 许可证免费开源。

## Pre-1.0 状态

GPUI 目前仍处于 1.0 之前的阶段，正随着 Zed 与 Delta 持续快速演进，因此版本更新可能包含破坏性 API 变更。

**Rust 版本：** GPUI 不承诺最低支持 Rust 版本（MSRV），始终跟踪最新稳定版（`rustup update stable`）。Web 端默认采用的[多线程 Web 构建](https://gpui.rs/docs/platforms/web/)需要 nightly 版本的 Rust。

## 设计目标

* **极致性能：** 直接调用各平台图形 API（`Metal`、`DirectX 11`、`wgpu`、WebAssembly）以 120fps 渲染界面。
* **熟悉的布局与样式：** 采用 Flexbox 布局，间距、颜色、边框与悬停状态通过类似 Tailwind 类名风格的 Rust 链式方法调用来编写。
* **声明式视图与显式状态：** 视图如同 React 一样根据状态构建元素树，但无需虚拟 DOM 或 Hooks：直接更新普通 Rust 结构体并调用 `cx.notify()`，GPUI 便会绘制下一帧。
* **历经生产环境验证：** 在桌面端与 Web 端实时稳定地驱动着 [Zed](https://zed.dev) 与 [Delta](https://delta.dev)。

## 启动一个桌面应用

安装适用于你的操作系统的[系统依赖](https://gpui.rs/docs/installation/#system-dependencies)，然后运行：

```sh
cargo new my-app
cd my-app
cargo add gpui gpui_platform --features gpui_platform/font-kit,gpui_platform/wayland,gpui_platform/x11
```

`gpui` 提供 UI 类型。[`gpui_platform`](https://crates.io/crates/gpui_platform) 将这些类型连接到你的操作系统。这两个 crate 需要同步升级。

要打开窗口，请用[快速入门示例](https://gpui.rs/docs/#write-main)替换 `src/main.rs`，然后运行 `cargo run`。

## 文档资源

* **[入门指南](https://gpui.rs/get-started)：** 配置平台工具链并打开你的第一个交互式窗口。
* **[官方文档](https://gpui.rs/docs/)：** 涵盖实体（Entities）、上下文（Contexts）、视图与元素、操作（Actions）、异步处理、无障碍支持与测试的专题指南。
* **[GPUI Rust API 文档（`docs.rs`）](https://docs.rs/gpui)：** 可检索的全部 GPUI 类型、Trait 与样式方法参考。
* **[官方示例](https://github.com/zed-industries/gpui/tree/main/crates/gpui/examples)：** 涵盖布局、文本输入、虚拟化列表、自定义着色器、菜单与 AccessKit 的可运行示例（`cargo run -p gpui --example hello_world`）。

## 可选依赖补丁

GPUI 的部分传递依赖存在已在 Fork 中修复、但尚未合入 GPUI 可用正式版本的缺陷。由于 Cargo 会忽略依赖包自身的 `[patch]` 配置，GPUI 无法自动应用这些修复。若需要对应修复，请将相应条目添加到你应用根目录的 `Cargo.toml` 中：

```toml
[patch.crates-io]
# Linux: limits idle callbacks to about 10 ms per event-loop dispatch, so a flood
# of them can't starve input and display events. Not in any calloop release.
calloop = { git = "https://github.com/zed-industries/calloop", rev = "3759371fee14c40066d64777e2a36b6ffcc22590" }

# Linux and other EGL users: returns an error instead of panicking when an EGL call
# fails but eglGetError reports EGL_SUCCESS, which some drivers do. Not upstream.
khronos-egl = { git = "https://github.com/zed-industries/khronos-egl", rev = "42214b36347b108fd9630ca6254b96dde59e04fe" }

# Windows with the `screen-capture` feature, GPUI 0.3.0 and earlier only: fixes
# monitor names in the screen capture source list. Upstream fixed this in
# windows-capture 2.x (NiiightmareXD/windows-capture#148), but scap still depends
# on 1.x. Later GPUI versions don't include screen capture.
windows-capture = { git = "https://github.com/zed-industries/windows-capture.git", rev = "f0d6c1b6691db75461b732f6d5ff56eed002eeb9" }

# Web with the `multithreaded` feature, GPUI 0.3.0 and earlier only: silences
# wasm-bindgen's "using deprecated parameters for the initialization function"
# warning that each worker thread logs at startup. Threads work the same without
# it. Later GPUI versions depend on the fork directly.
wasm_thread = { git = "https://github.com/zed-industries/wasm_thread", rev = "0cf96c7708dfb97ccf3da50347e25edcf75d6937" }
```

## 社区

在参与贡献或社区交流前，请先阅读 **[Zed 行为准则](https://zed.dev/code-of-conduct)**。

* **[Discord（`#gpui`）](https://discord.com/invite/zedindustries)：** 与其他开发者及 Zed 团队交流、提问并分享截图。
* **[GitHub Discussions](https://github.com/zed-industries/gpui/discussions)：** 提出想法、探讨架构问题并展示你的项目。
* **[案例与生态（`gpui.rs`）](https://gpui.rs/community)：** 在 [Awesome GPUI](https://zed-industries.github.io/awesome-gpui/) 中探索基于或面向 GPUI 构建的应用、库和工具，或[提交你自己的项目](https://github.com/zed-industries/awesome-gpui/blob/main/CONTRIBUTING.md)。

### 参与贡献

如果你想帮助改进 GPUI，请阅读 **[贡献指南](https://github.com/zed-industries/gpui/blob/main/CONTRIBUTING.md)**：

* 对于缺陷修复、文档完善和示例补充，请先[提交 Issue](https://github.com/zed-industries/gpui/issues) 并将你的 Pull Request 关联到该 Issue。
* 对于新的核心功能或架构变更，请先发起 [GitHub Discussion](https://github.com/zed-industries/gpui/discussions) 与维护者对齐方案。

## 致谢

GPUI 凝聚了 Zed 团队以及社区中所有贡献代码、平台修复、缺陷报告、文档与生态 Crate 的开发者的共同努力。

## 许可证

GPUI 免费开源，采用 **[Apache-2.0](https://github.com/zed-industries/gpui/blob/main/LICENSE-APACHE)** 许可证。

内置字体的各自许可证见 [assets/fonts](https://github.com/zed-industries/gpui/tree/main/assets/fonts)。[SVG 示例图形](https://github.com/zed-industries/gpui/blob/main/crates/gpui/examples/svg/dragon.svg) 源自 [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Dragon_clip_art.svg)，采用 [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/) 许可。颜色通道测试素材改编自 [Lucide Grip](https://lucide.dev/icons/grip)，详见其[许可声明](https://github.com/zed-industries/gpui/blob/main/crates/gpui/examples/image/color.svg.LICENSE)。
