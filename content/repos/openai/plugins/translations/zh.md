# Plugins

本仓库包含一组精选的 Codex 插件示例。

每个插件均位于 `plugins/<name>/` 目录下，包含必需的 `.codex-plugin/plugin.json` 清单文件，以及可选的配套组件，如 `skills/`、`.app.json`、`.mcp.json`、插件级的 `agents/`、`commands/`、`hooks.json`、`assets/` 和其他支持文件。

默认插件市场位于 `.agents/plugins/marketplace.json`，指向标准的 `plugins/` 目录。使用 API 密钥登录的用户拥有独立的插件市场配置，位于 `.agents/plugins/api_marketplace.json`。

本仓库中重点展示的丰富示例包括：

- `plugins/figma`：用于 `use_figma`、Code to Canvas、Code Connect 与设计系统规范
- `plugins/notion`：用于规划、调研、会议记录与知识沉淀
- `plugins/build-ios-apps`：用于 SwiftUI 实现、重构、性能优化与调试
- `plugins/build-macos-apps`：用于 macOS SwiftUI/AppKit 工作流、构建/运行/调试循环与打包指南
- `plugins/build-web-apps`：用于部署、UI、支付与数据库工作流
- `plugins/expo`：用于 Expo 与 React Native 应用、SDK 升级、EAS 工作流及 Codex Run 操作
- `plugins/netlify`、`plugins/remotion` 与 `plugins/google-slides`：更多基于公开技能与 MCP 的插件包示例
