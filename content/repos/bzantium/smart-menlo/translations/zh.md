<h1 align="center">
  <img src="assets/icon48.png" alt="Smart Menlo Logo" style="width: 32px; height: 32px;"> Smart Menlo
</h1>

<div align="center" style="line-height: 1.5;">
  <img alt="Chrome Extension" src="https://img.shields.io/badge/Chrome-Extension-brightgreen.svg">
  <img alt="Manifest V3" src="https://img.shields.io/badge/Manifest-V3-blue.svg">
  <a href="LICENSE" target="_blank"><img alt="License" src="https://img.shields.io/badge/License-MIT-lightgrey.svg"></a>
  <br>
  <a href="https://github.com/bzantium/smart-menlo" target="_blank"><img alt="GitHub Repo" src="https://img.shields.io/badge/View_Source-GitHub-181717?logo=github"></a>
</div>

<div align="center">
  <a href="https://www.readme-i18n.com/bzantium/smart-menlo?lang=en">English</a> |
  <a href="https://www.readme-i18n.com/bzantium/smart-menlo?lang=ko">한국어</a> |
  <a href="https://www.readme-i18n.com/bzantium/smart-menlo?lang=ja">日本語</a> |
  <a href="https://www.readme-i18n.com/bzantium/smart-menlo?lang=zh">中文</a>
</div>

---

### 问题背景

在使用 Menlo Security 的企业环境中，不同的 VPN 方案会带来不同的痛点：

- **Global Protect**：VPN 会自动将大多数网站通过 Menlo 重定向，但部分 URL（例如 `x.com`）会被遗漏。没有简便的方法强制这些网站走 Menlo，而且在 `prod`/`dev` 模式之间切换还需要跳转到管理页面。
- **Ivanti**：没有自动重定向功能——当某个网站被拦截时，需要手动复制 URL 并通过 Menlo 打开。同事分享的 Menlo 链接也需要去掉前缀才能访问原始网站。

### 解决方案：Smart Menlo 🚀

**Smart Menlo** 是一款 Chrome 扩展程序，可根据你的 VPN 配置自动管理 Menlo Security 重定向。它支持 **Global** 和 **Ivanti** 两种模式，以自动适配不同的 VPN 环境。

### 🚧 开发状态

本项目目前正处于积极开发中。如果你发现了问题或有改进建议，欢迎[提交 Issue](https://github.com/bzantium/smart-menlo/issues)！

---

### 功能特性

#### Global 模式（自动）

专为 **Global Protect** VPN 用户设计。

- **VPN 状态检测**：通过检查策略端点自动检测 VPN 是否已连接，并在弹窗中显示 `VPN: On (prod/dev)` 或 `VPN: Off`。
- **prod/dev 模式切换**：直接从弹窗中在 `prod` 和 `dev` VPN 模式之间切换——无需打开管理页面。
- **会话计时器**：通过进度条显示剩余 VPN 会话时间。如果已安装原生助手（native helper），它会从 GlobalProtect 日志中读取精确的连接时间；否则从扩展程序首次检测到连接时开始估算。
- **到期提醒**：当会话临近过期时，工具栏图标上的圆点会闪烁——剩余 1 小时时慢速闪烁，剩余 10 分钟时快速闪烁。
- **强制列表（Force List）**：当 VPN 处于 `prod` 模式时，强制列表中的 URL 始终会通过 Menlo 路由，补齐 VPN 自动重定向遗漏的网站。
- **智能链接处理**：自动去除不在强制列表中的 URL 的 Menlo 前缀，让你直接访问目标网站。当 `prod` 关闭时，所有 Menlo 前缀都会自动去除。

#### Ivanti 模式（手动）

专为 **Ivanti** VPN 用户设计。

- **手动开关**：通过单个开关即可启用或禁用 Menlo 重定向。
- **强制列表**：扩展程序启用时，强制列表中的 URL 始终通过 Menlo 路由。
- **自动回退**：当网站连接失败时，Smart Menlo 会自动通过 Menlo Security 重试。
- **智能链接处理**：去除非强制列表 URL 中的 Menlo 前缀以实现直接访问。

#### 通用功能

- **强制列表管理**：添加、编辑和删除 URL 匹配规则，并可独立开关强制列表。
- **使用 Menlo 打开当前页面**：一键将当前活动标签页通过 Menlo Security 打开。
- **多语言支持**：English、한국어、日本語、中文。

---

### 安装方法

1. 克隆本仓库：
    ```sh
    git clone https://github.com/bzantium/smart-menlo.git
    ```
2. 打开 Chrome 并访问 `chrome://extensions/`。
3. 开启右上角的 **开发者模式**。
4. 点击 **加载已解压的扩展程序**，并选择克隆后的仓库文件夹。
5. （可选）将扩展程序固定到工具栏以便快速访问。

#### 会话计时器配置（可选，仅限 Global 模式）

要获取精确的 VPN 会话剩余时间，请安装原生助手：

```sh
cd smart-menlo
bash install.sh
```

该脚本会注册一个轻量级程序，用于读取 GlobalProtect 事件日志以确定当前 VPN 会话的开始时间。它会自动检测你的扩展程序 ID，并为所有已检测到的基于 Chromium 的浏览器（Chrome、Arc、Chromium、Edge）完成安装。

- **未安装助手时**，计时器将回退为从扩展程序首次检测到 VPN 连接时开始估算。

---

### 强制列表规则

| 规则类型 | 示例 | 行为 |
| :--- | :--- | :--- |
| **子域名**（不含 `/`） | `notion.site` | 匹配该域名及其所有子域名。<br>`https://www.notion.site` → 重定向<br>`https://bzantium.notion.site` → 重定向 |
| **路径**（包含 `/`） | `huggingface.co/papers` | 匹配以该精确路径开头的 URL。<br>`https://huggingface.co/papers/2305.12345` → 重定向<br>`https://huggingface.co/models` → 不重定向 |

---

### 架构说明

```
smart-menlo/
├── manifest.json          # Chrome Extension Manifest V3 config
├── background.js          # Service worker entry point (dispatcher)
├── bg-shared.js           # Shared constants, state, URL matching, icon rendering
├── bg-global.js           # Global mode: VPN policy check, native host query
├── bg-ivanti.js           # Ivanti mode: navigation handler
├── popup.html             # Extension popup UI
├── popup.js               # Shared popup logic (i18n, force list, mode switching)
├── popup-global.js        # Global mode UI (VPN status, session timer)
├── popup-ivanti.js        # Ivanti mode UI (enable toggle)
├── style.css              # Popup styles
├── install.sh             # Native helper installer (session timer)
├── native/                # Native messaging host source
│   ├── com.smartmenlo.sessiond.py    # Python script (reads GP logs)
│   └── com.smartmenlo.sessiond.json  # Chrome native messaging manifest
├── _locales/              # Translations (en, ko, ja, zh)
└── assets/                # Extension icons
```

---

### 故障排查

- **扩展程序不工作？** 请在 `chrome://extensions` 中刷新扩展程序，或切换一次 VPN APP 模式。
- **VPN 状态一直卡在 "Switching"？** 刷新扩展程序即可——切换状态会自动重置。
- **Global 模式下强制列表未生效？** 请确认 VPN 处于 `prod` 模式且强制列表开关已开启。

---

### 许可证

[MIT](LICENSE) © Minho Ryu
