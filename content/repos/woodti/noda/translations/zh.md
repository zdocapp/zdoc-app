<div align="center">

<img src="docs/assets/icon.png" width="108" height="108" alt="Noda 应用图标" />

# Noda

**让 Claude Code 与 Codex 直接绘制架构图，随后在 macOS 上原生精修。**

*Excalidraw 手绘质感 × Draw.io 架构精度 · 内置 `noda` CLI 与 Agent Skill · 3.5 MB 纯 Swift 原生应用*

<p>
  <a href="https://woodui.com/noda/en/">
    <img src="https://img.shields.io/badge/Website-woodui.com%2Fnoda-4263EB?style=flat-square" alt="官方网站" />
  </a>
  <a href="https://woodui.com/noda/en/templates/">
    <img src="https://img.shields.io/badge/Templates-Template%20Center-0EA5E9?style=flat-square" alt="模板中心" />
  </a>
  <a href="https://github.com/woodti/noda/releases/latest">
    <img src="https://img.shields.io/github/v/release/woodti/noda?style=flat-square&color=4263EB&label=Release" alt="最新版本" />
  </a>
  <img src="https://img.shields.io/badge/macOS-26%2B%20Apple%20Silicon-111827?style=flat-square&logo=apple&logoColor=white" alt="macOS 26+ Apple Silicon" />
  <img src="https://img.shields.io/badge/Swift-Pure%20Native-F05138?style=flat-square&logo=swift&logoColor=white" alt="纯 Swift 原生" />
  <img src="https://img.shields.io/badge/Apple-Notarized-0CA678?style=flat-square&logo=apple&logoColor=white" alt="Apple 公证认证" />
  <a href="LICENSE">
    <img src="https://img.shields.io/badge/License-MIT-7950F2?style=flat-square" alt="MIT 许可证" />
  </a>
  <a href="https://linux.do/">
    <img src="https://img.shields.io/badge/LINUX%20DO-Community-f8c12c?style=flat-square" alt="LINUX DO" />
  </a>
  <a href="https://t.me/noda_mac">
    <img src="https://img.shields.io/badge/Telegram-Community-26A5E4?style=flat-square&logo=telegram&logoColor=white" alt="Telegram 交流群" />
  </a>
</p>

<p>
  <a href="#use-with-claude-code--codex"><b>Claude Code &amp; Codex</b></a> ·
  <a href="#two-visual-engines"><b>视觉风格</b></a> ·
  <a href="#why-noda"><b>对比优势</b></a> ·
  <a href="#installation"><b>安装指南</b></a> ·
  <a href="https://woodui.com/noda/en/templates/"><b>模板中心</b></a> ·
  <a href="README.zh-CN.md"><b>简体中文</b></a>
</p>

<!-- Keep these links. Translations will automatically update with the README. -->
[简体中文](README.zh-CN.md) |
[Deutsch](https://zdoc.app/de/woodti/noda) | 
[Español](https://zdoc.app/es/woodti/noda) | 
[Français](https://zdoc.app/fr/woodti/noda) | 
[日本語](https://zdoc.app/ja/woodti/noda) | 
[한국어](https://zdoc.app/ko/woodti/noda) | 
[Português](https://zdoc.app/pt/woodti/noda) | 
[Русский](https://zdoc.app/ru/woodti/noda)

<br />

<img src="docs/assets/hero-showcase.gif" alt="Noda 演示：手绘与蓝图风格、架构图、思维导图与交互式表格" width="100%" />

</div>

---

> **告别聊天窗口里静态的 ASCII 字符画和一次性的 Mermaid 代码块。**
> Noda 为 **Claude Code**、**Codex** 等编程 Agent 提供原生 CLI（`noda`）与 Agent Skill，支持创建、查看、精准增量修改并导出真正的图表——而你可以在一款 **3.5 MB 纯 Swift 原生 macOS 应用**中随时拖拽排版、调整连线、切换风格并打磨细节，零 Electron 依赖，支持 120Hz 顺滑缩放与本地优先的 `.noda` 文件。

---

## 配合 Claude Code 与 Codex 使用

30 秒让 AI 编程 Agent 直接在 Noda 中作图：

### 1. 安装 Noda 与 `noda` CLI

```bash
brew install --cask woodti/tap/noda
```

*（更喜欢直接下载 DMG？可前往 [GitHub Releases](https://github.com/woodti/noda/releases/latest) 下载，并将 `/Applications/Noda.app/Contents/Helpers/noda` 软链接到 `/opt/homebrew/bin/noda`。）*

### 2. 添加 Agent Skill

**Claude Code**（官方插件市场）：
```bash
/plugin install noda --marketplace woodti/noda
```

**Codex / Cursor / OpenCode / Claude Code**（通过 `skills`）：
```bash
npx skills add woodti/noda
```

### 3. 让编程 Agent 为你作图

- *“扫描这个仓库，用蓝图风格在 Noda 中画出服务架构图。”*
- *“读取 Noda 中的 `Order Service` 画板，补充一个 Redis 缓存和 Kafka DLQ，然后打开它。”*
- *“把 `docs/rfc-auth.md` 转成一张左右均衡的思维导图，并在第二页生成一张 SLA 对比表。”*
- *“把 `Order Service` 导出为 2× PNG 到 `./docs/architecture.png`，准备放进 PR。”*

### 实时热重载 + 单步 `⌘Z` 撤销

当 Agent 对你已在 **Noda.app** 中打开的画板执行 `noda patch` 或 `noda mermaid` 时，画布会**自动热重载**并记录撤销快照——随时按下 `⌘Z` 即可撤回 Agent 的修改，也可以直接手动继续微调布局。

<details>
<summary><b>查看 Agent 常用的 <code>noda</code> CLI 命令</b></summary>

```bash
# Create a board from Mermaid and open it immediately in Noda.app
noda create "Order Service" --style architectural --theme blueprint --bg grid --mermaid - --open <<'EOF'
flowchart LR
  Client[Web & iOS] --> GW[API Gateway]
  GW --> Order[Order Service]
  Order --> DB[(PostgreSQL)]
  Order --> Cache[(Redis)]
EOF

# Inspect an existing board as token-efficient semantic JSON (node refs n1, n2, e1...)
noda list
noda read "Order Service" --format json

# Surgically add/update/delete/connect/group nodes without redrawing the whole board
noda patch "Order Service" --open <<'EOF'
{
  "summary": "Add Kafka event bus",
  "operations": [
    { "op": "createNode", "ref": "mq", "kind": "database", "role": "queue", "text": "Kafka", "near": "n3", "placement": "below", "stroke": "purple", "fill": "fillPurple" },
    { "op": "connect", "from": "n3", "to": "mq", "label": "OrderCreated", "routing": "orthogonal" }
  ]
}
EOF

# Generate native mind maps, Markdown tables, multi-page workbooks, and headless exports
noda mindmap "Roadmap" --outline @roadmap.md --layout balanced --open
noda table "Order Service" --new-page "SLAs" --markdown @slas.md
noda export "Order Service" --to ./docs/architecture.png --scale 2
noda schema   # Full CanvasPatchBatch JSON schema for AI agents
```

</details>

---

## 双视觉渲染引擎

同一张图表支持一键在 **Excalidraw 风格的温暖手绘质感**（适合头脑风暴与 RFC 讨论）和 **Draw.io 风格的锐利架构精度**（适合设计文档与技术评审）之间自由切换。内置 **7 套精选主题**（*Warm Paper、Pure White、Sage、Mist、Blueprint、Midnight、Adaptive*）与 **5 种无限网格背景**。

<table>
  <tr>
    <td align="center" width="50%">
      <img src="docs/assets/style-sketchy.png" alt="Warm Paper 主题下的手绘风格" />
      <br />
      <sub><b>Sketchy · Warm Paper</b> — 亲切清晰的手绘质感，适合方案探索</sub>
    </td>
    <td align="center" width="50%">
      <img src="docs/assets/style-blueprint.png" alt="工程蓝图主题下的架构风格" />
      <br />
      <sub><b>Architectural · Blueprint</b> — 锐利矢量与正交路由连线，直接用于技术评审</sub>
    </td>
  </tr>
</table>

- **多分页工作簿（`⌘T`）**：将整体架构、请求链路、思维导图和 SLA 表格统一收纳在同一个 `.noda` 文档中。
- **智能锚点连线**：从图形边缘任意端口拖拽即可自动吸附连接；移动节点时，曲线、直线或 90° 正交箭头会自动重新规划路径。

---

## 思维导图、交互式表格与流畅编辑

不止于方框与箭头——Noda 将工程领域最高频的三类可视化表达（**架构图、思维导图、结构化表格**）融汇于同一块原生无限画布。

<div align="center">
  <img src="docs/assets/canvas-workflow.gif" alt="悬浮 Liquid Glass 排版工具栏、检查器与多布局思维导图" width="100%" />
</div>

<br />

- **原生交互式思维导图（`M`）**：按 `Tab` 添加子节点，按 `⌘↩` 添加同级节点；支持在**左右均衡 / 向右展开树 / 自上而下组织架构**自动布局间切换，支持折叠分支（`+N` 徽标）以及 Markdown 大纲导入导出。
- **可编辑结构化表格（`G`）**：双击单元格即可内联编辑，使用 `Tab` / `⇧Tab` 切换单元格，拖拽列分隔线调宽；支持将任意 **Markdown 表格**直接粘贴（`⌘V`）到画布上，并可导出回 Markdown。
- **Liquid Glass 排版工具栏**：直接拖出文本框或双击任意图形，悬浮的 macOS 26 Liquid Glass 工具栏即可即时调节字号、字重、字体、对齐方式与颜色。

---

## 本地画廊、极速搜索与应用内 AI 工作室

所有内容均以干净的本地 JSON 文件存储在 `~/Documents/Noda/` 下——方便整理、使用 Git 进行版本控制或通过 iCloud 同步。

<div align="center">
  <img src="docs/assets/ai-search-gallery.gif" alt="可视化画廊、文件夹、极速搜索、AI & Skills Studio、Mermaid Studio 与命令面板" width="100%" />
</div>

<br />

- **可视化画廊与真实文件夹（`⇧⌘O`）**：实时缩略图画廊与磁盘上的真实嵌套文件夹 1:1 映射，支持置顶、复制与即时文件夹筛选。
- **亚毫秒级全文搜索（`⌘F`）与 macOS Spotlight**：跨所有画板与分页按文本、`#tag`、`@role` 或中文拼音首字母搜索，并自动接入 macOS Spotlight 索引。
- **内置 AI & Skills Studio（`⇧⌘A`）**：可直接在应用内通过 **DeepSeek**、**Apple Intelligence**、任意 **OpenAI 兼容接口**或本地 **Ollama**，结合可叠加的 `SKILL.md` 提示词生成图表、思维导图、表格或精准增量修改。
- **开放格式，零厂商锁定**：内置双向 **Mermaid Studio（`⇧⌘M`）**，支持 `.excalidraw` 原生导入导出、矢量 **SVG** 与 **2× Retina PNG**（`⇧⌘C` 直接复制到剪贴板）。

---

## 为什么选择 Noda

| 能力 | Noda | Excalidraw | Draw.io | Apple Freeform |
| :--- | :---: | :---: | :---: | :---: |
| **Claude Code & Codex CLI + Agent Skill** | ✅ 内置 + 实时热重载 | ❌ | ❌ | ❌ |
| **纯 Swift 原生 macOS（零 Electron）** | ✅ 约 3.5 MB | ❌ Web / PWA | ❌ Electron / Web | ✅ 原生 |
| **手绘 ↔ 架构风格一键切换** | ✅ 双渲染引擎 | 仅手绘 | 仅架构 | ❌ |
| **原生多布局思维导图与表格** | ✅ 一等公民 | ❌ | 部分支持 | ❌ |
| **真实本地文件夹 + 可视化画廊** | ✅ 本地优先 | 手动管理文件 | 手动管理文件 | 仅 iCloud |
| **Mermaid 与 `.excalidraw` 双向互通** | ✅ 双向支持 | 仅导入 | 部分支持 | ❌ |
| **开源且永久免费** | ✅ MIT | ✅ MIT | ✅ Apache-2.0 | 闭源 |

---

## 安装

> **系统要求**：macOS 26.0+ · Apple Silicon（M 系列芯片）

### 方式一：Homebrew（推荐——同时安装 `Noda.app` 与 `noda` CLI）

```bash
brew install --cask woodti/tap/noda
```

### 方式二：已签名并公证的 DMG

从 [GitHub Releases](https://github.com/woodti/noda/releases/latest) 或 [woodui.com/noda](https://woodui.com/noda/en/download/) 下载最新版 `Noda-x.y.z-arm64.dmg`。应用已通过 Apple Developer ID 签名并经 Apple 公证。

将内置 CLI 暴露到 `$PATH`：
```bash
ln -sf /Applications/Noda.app/Contents/Helpers/noda /opt/homebrew/bin/noda
```

### 方式三：从源码构建

```bash
git clone https://github.com/woodti/noda.git
cd noda
./scripts/build-app.sh
open dist/Noda.app
```

### 可选：应用内 AI 配置

所有画布、CLI、思维导图、表格、画廊与导出功能均可 100% 离线使用，无需任何 API 密钥。如需启用内置 AI Studio（`⇧⌘A`），打开设置（`⌘,`）填入 DeepSeek 密钥、切换至 **Apple Intelligence**、连接本地 **Ollama**，或指向任意 OpenAI 兼容接口（也可在 `~/.env` 中添加 `DEEPSEEK_API="sk-..."`）。

---

## 键盘快捷键

<details>
<summary>展开完整键盘快捷键速查表</summary>

| 分类 | 快捷键 | 功能 |
| :--- | :--- | :--- |
| **画布导航** | `Space + Drag` / 双指滑动 | 平移无限画布 |
| | `⌘0` / `⌘1` | 重置缩放 / 适配全部内容 |
| | `⌘T` | 在工作簿中新建分页 |
| **工具** | `V` / `H` | 选择 / 抓手工具 |
| | `R` / `U` / `O` / `D` / `B` | 矩形 / 圆角卡片 / 椭圆 / 菱形 / 数据库 |
| | `A` / `L` / `P` / `T` | 箭头 / 直线 / 自由画笔 / 文本 |
| | `N` / `M` / `G` / `F` | 便签 / 思维导图 / 表格 / 分组框 |
| **导图与表格** | `Tab` / `⌘↩` | 新增子节点 / 同级节点（或在表格单元格间跳转） |
| **效率工具** | `⌘F` | 全文搜索（`#tag`、`@role`、拼音） |
| | `⌘K` | Spotlight 风格命令面板 |
| | `⇧⌘O` | 可视化画廊与文件夹 |
| | `⇧⌘A` / `⇧⌘M` | AI & Skills Studio / Mermaid Studio |
| **导出** | `⇧⌘C` | 复制 2× Retina PNG 到剪贴板 |
| | `⌘,` | 设置 |

</details>

---

## 致谢与许可证

分享于 [LINUX DO](https://linux.do/) 社区。

Noda 以纯 Swift 零第三方依赖构建，灵感源自以下优秀开源项目并与之互通：

- [Excalidraw](https://github.com/excalidraw/excalidraw) & [Rough.js](https://github.com/rough-stuff/rough) — 手绘美学与 `.excalidraw` 双向格式支持
- [Draw.io (diagrams.net)](https://github.com/jgraph/drawio) — 架构级精度、正交连线与多分页工作簿
- [tldraw](https://github.com/tldraw/tldraw) — 流畅的无限画布交互与本地优先理念
- [Mermaid](https://github.com/mermaid-js/mermaid) — 文本转图表与图表转文本工作流
- [Homebrew](https://github.com/Homebrew/brew) — 轻松便捷的 macOS 安装体验

- 欢迎加入 [Telegram 社区](https://t.me/noda_mac) 分享图表作品、自定义 `SKILL.md` 提示词或提出反馈。
- 非常欢迎提交 Issue 与 Pull Request。
- 基于 [MIT License](LICENSE) 开源。

<div align="center">
  <br />
  <a href="https://t.me/noda_mac">
    <img src="docs/assets/telegram-qr.png" width="160" height="160" alt="加入 Noda Telegram 群组" />
  </a>
  <br />
  <sub>扫码或点击加入 <a href="https://t.me/noda_mac">Noda Telegram 群组（t.me/noda_mac）</a></sub>
  <br /><br />
  <sub>使用 Swift 为 macOS 打造 · 为人类与 AI 编程 Agent 而生</sub>
</div>
