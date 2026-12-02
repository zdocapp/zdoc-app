<div align="center">
  <img src="images/screenshot.png" alt="截图">
</div>

[中文](https://zdoc.app/zh/jae-jae/codex-opener) | 
[Deutsch](https://zdoc.app/de/jae-jae/codex-opener) | 
[English](https://zdoc.app/en/jae-jae/codex-opener) | 
[Español](https://zdoc.app/es/jae-jae/codex-opener) | 
[français](https://zdoc.app/fr/jae-jae/codex-opener) | 
[日本語](https://zdoc.app/ja/jae-jae/codex-opener) | 
[한국어](https://zdoc.app/ko/jae-jae/codex-opener) | 
[Português](https://zdoc.app/pt/jae-jae/codex-opener) | 
[Русский](https://zdoc.app/ru/jae-jae/codex-opener) | 


# Codex Opener

一个 VS Code 扩展，只需一键即可在 [Codex](https://github.com/openai/codex) 桌面应用中打开当前项目。

> 🌟 **推荐**：[OllaMan](https://ollaman.com/) - 强大的 Ollama AI 模型管理器。

## 功能特性

- 编辑器标题栏一键打开按钮
- 自动激活 Codex 窗口（即使应用尚未运行）
- 支持 macOS、Windows 和 Linux
- 无需配置即可使用

## 安装

### 从应用市场安装

在 VS Code 扩展市场中搜索 **“Codex Opener”**，或点击以下链接：

- [VS Code Marketplace](https://marketplace.visualstudio.com/items?itemName=Jaeger.codex-opener)
- [Open VSX Registry](https://open-vsx.org/extension/Jaeger/codex-opener)

### 从 Releases 安装

从 [Releases](https://github.com/jae-jae/codex-opener/releases) 下载最新的 `.vsix` 文件并安装：

```bash
code --install-extension codex-opener-*.vsix
```

## 环境要求

- 已安装 [Codex CLI](https://github.com/openai/codex)
- 已安装 [Codex Desktop](https://github.com/openai/codex)

## 使用方法

1. 在 VS Code 中打开文件夹或工作区
2. 点击编辑器标题栏右上角的 Codex 图标
3. 项目将在 Codex Desktop 中打开

## 配置项

| 设置 | 默认值 | 说明 |
|---------|---------|-------------|
| `codexOpener.codexPath` | `codex` | codex CLI 可执行文件路径 |

## 许可证

MIT
