<div align="center">

<img src="docs/assets/icon.png" width="104" height="104" alt="Noda App Icon" />

# Noda

### Pure Swift, zero-dependency, zero-Electron, local-first lightweight native macOS infinite whiteboard with AI Agent support

*Excalidraw hand-drawn warmth × Draw.io architectural precision · ~5 MB lightweight footprint · Built-in `noda` CLI &amp; Claude Code / Codex Skill*

<p>
  <a href="https://woodui.com/noda/"><img src="https://img.shields.io/badge/Website-woodui.com%2Fnoda-4263EB?style=flat-square" alt="Official Website" /></a>
  <a href="https://woodui.com/noda/templates/"><img src="https://img.shields.io/badge/Templates-10%E5%A5%97%E5%85%8D%E8%B4%B9%E6%A8%A1%E6%9D%BF-0EA5E9?style=flat-square" alt="Template Center" /></a>
  <a href="https://github.com/woodti/noda/releases/latest"><img src="https://img.shields.io/github/v/release/woodti/noda?style=flat-square&color=4263EB&label=Release" alt="Latest Release" /></a>
  <img src="https://img.shields.io/badge/macOS-26%2B%20Apple%20Silicon-111827?style=flat-square&logo=apple&logoColor=white" alt="macOS 26+ Apple Silicon" />
  <img src="https://img.shields.io/badge/Swift-Pure%20Native-F05138?style=flat-square&logo=swift&logoColor=white" alt="Pure Swift" />
  <img src="https://img.shields.io/badge/Apple-Notarized-0CA678?style=flat-square&logo=apple&logoColor=white" alt="Apple Notarized" />
  <a href="LICENSE"><img src="https://img.shields.io/badge/License-MIT-7950F2?style=flat-square" alt="MIT License" /></a>
  <a href="https://linux.do/"><img src="https://img.shields.io/badge/LINUX%20DO-%E6%96%B0%E7%9A%84%E7%90%86%E6%83%B3%E5%9E%8B%E7%A4%BE%E5%8C%BA-f8c12c?style=flat-square" alt="LINUX DO" /></a>
  <a href="https://t.me/noda_mac"><img src="https://img.shields.io/badge/Telegram-%E4%BA%A4%E6%B5%81%E7%BE%A4-26A5E4?style=flat-square&logo=telegram&logoColor=white" alt="Telegram Group" /></a>
  <a href="#community"><img src="https://img.shields.io/badge/WeChat-%E5%BE%AE%E4%BF%A1%E4%BA%A4%E6%B5%81%E7%BE%A4-07C160?style=flat-square&logo=wechat&logoColor=white" alt="WeChat Group" /></a>
</p>

<p>
  <b>简体中文</b> ·
  <a href="README.en.md">English</a> ·
  <a href="README.zh-TW.md">繁體中文</a> ·
  <a href="README.ja.md">日本語</a> ·
  <a href="README.ko.md">한국어</a> ·
  <a href="README.de.md">Deutsch</a> ·
  <a href="README.es.md">Español</a> ·
  <a href="README.fr.md">Français</a>
</p>

<p>
  <a href="#接入-claude-code-与-codex">Claude Code &amp; Codex</a> ·
  <a href="#双风格与主题工作室">Dual-Style Engine</a> ·
  <a href="#丝滑创作思维导图表格与排版">Mind Maps &amp; Tables</a> ·
  <a href="#为什么选择诺达画板">Comparison</a> ·
  <a href="#安装与使用">Installation</a> ·
  <a href="#community">WeChat / TG Community</a> ·
  <a href="https://woodui.com/noda/docs/cli-and-agent-skill/">CLI Docs</a>
</p>

<br />

<img src="docs/assets/hero-showcase.gif" alt="Noda live demo: dual-style switching, engineering blueprint, mind maps, and interactive tables" width="100%" />

</div>

---

> **A pure Swift, zero-third-party-dependency, zero-Electron, local-first, lightweight native macOS infinite whiteboard and architecture diagramming tool (MIT open source, free forever).**
> Combines **Excalidraw hand-drawn aesthetics** with **Draw.io architectural precision**, featuring multi-layout mind maps, editable tables, a local folder gallery, and millisecond Pinyin search; natively supports **AI Agents** (built-in `noda` CLI and Agent Skill allowing **Claude Code**, **Codex**, **Cursor**, and **OpenCode** to create diagrams, apply targeted patches, and live-reload directly on canvas, plus in-app DeepSeek / Ollama / Apple Intelligence integration).
>
> 🌐 **Website**: [woodui.com/noda](https://woodui.com/noda/) · 🧩 **Free Templates**: [10 Open-Source Templates](https://woodui.com/noda/templates/) · 📖 **CLI Docs**: [CLI & Agent Skill Guide](https://woodui.com/noda/docs/cli-and-agent-skill/)

---

## Use with Claude Code & Codex

Get your AI coding assistant creating, patching, and exporting diagrams in Noda in 30 seconds:

### 1. Install Noda & the `noda` CLI

```bash
brew install --cask woodti/tap/noda
```

*(If installed manually via DMG, run `ln -sf /Applications/Noda.app/Contents/Helpers/noda /opt/homebrew/bin/noda` to add the bundled CLI to your PATH.)*

### 2. Install the Official Plugin or Agent Skill

| Tool | Install Command |
| :--- | :--- |
| **Claude Code** (Official Plugin) | `/plugin install noda --marketplace woodti/noda` |
| **Codex / Cursor / OpenCode / Claude Code** | `npx skills add woodti/noda` |

### 3. Ask Your AI to Draw Directly in Chat

- "Scan this repo's service call chain and draw a system architecture diagram in Noda using blueprint style, then open it."
- "Read the `Order Service Architecture` board in Noda, add a Redis cache and a Kafka dead-letter queue without disrupting the existing layout."
- "Turn `docs/rfc-auth.md` into one page of mind map plus one page of SLA comparison table."
- "Export this architecture diagram as a 2× high-res PNG to `./docs/architecture.png` for the PR."

### Live Hot Reload + Single-Step `⌘Z` Undo

When Claude Code or Codex updates a board you currently have open in **Noda.app** via `noda patch`, the canvas **hot-reloads automatically** while preserving your viewport and pushes a single Undo snapshot—hit `⌘Z` to revert instantly if you don't like it, or drag to refine the layout if you do.

<details>
<summary><b>Expand to view common <code>noda</code> CLI commands</b></summary>

```bash
# 用 Mermaid 直接创建架构图并在 Noda.app 中打开
noda create "订单服务架构" --style architectural --theme blueprint --bg grid --mermaid - --open <<'EOF'
flowchart LR
  Client[Web & iOS] --> GW[API Gateway]
  GW --> Order[订单服务]
  Order --> DB[(PostgreSQL)]
  Order --> Cache[(Redis)]
EOF

# 列出画板 & 读取 Token 优化语义 JSON（含节点引用 n1, n2, e1...）
noda list
noda read "订单服务架构" --format json

# 对已有画板做局部增量补丁（增/改/删节点、连线、分组、换肤，不重画整张图）
noda patch "订单服务架构" --open <<'EOF'
{
  "summary": "补充 Kafka 事件总线",
  "operations": [
    { "op": "createNode", "ref": "mq", "kind": "database", "role": "queue", "text": "Kafka", "near": "n3", "placement": "below", "stroke": "purple", "fill": "fillPurple" },
    { "op": "connect", "from": "n3", "to": "mq", "label": "OrderCreated", "routing": "orthogonal" }
  ]
}
EOF

# 原生思维导图、Markdown 表格、多分页工作簿与无头高清导出
noda mindmap "版本路线图" --outline @roadmap.md --layout balanced --open
noda table "订单服务架构" --new-page "服务 SLA" --markdown @slas.md
noda export "订单服务架构" --to ./docs/architecture.png --scale 2
noda schema   # 查看完整 CanvasPatchBatch JSON 协议定义
```

</details>

---

## Dual-Style & Theme Studio

Use the same diagram for brainstorming and drop it straight into technical design reviews. Switch with one click at the bottom between **Excalidraw hand-drawn warmth** and **Draw.io architectural precision**, paired with **7 curated canvas themes** (Warm Paper, Pure White, Eye-Care Mint, Sky Blue, Engineering Blueprint, Deep Space Dark, Follow System) and **5 infinite backgrounds** (Dots, Engineering Grid, 30° Isometric Grid, Ruled Lines, Solid).

<table>
  <tr>
    <td align="center" width="50%">
      <img src="docs/assets/style-sketchy.png" alt="Excalidraw hand-drawn style + Warm Paper dot grid" />
      <br />
      <sub><b>Hand-Drawn · Warm Paper</b> — Express ideas effortlessly with sketchy warmth</sub>
    </td>
    <td align="center" width="50%">
      <img src="docs/assets/style-blueprint.png" alt="Draw.io precise architectural style + Engineering Blueprint theme" />
      <br />
      <sub><b>Architectural · Blueprint</b> — Crisp vectors and orthogonal routing, presentation-ready</sub>
    </td>
  </tr>
</table>

- **Multi-Page Workbooks (`⌘T`)**: Organize multiple canvases such as "System Architecture", "Mind Map", and "Release Schedule" inside a single board.
- **Smart Anchor Connectors**: Hover over any node edge to pull out snapping arrows that reroute automatically as nodes move, supporting curved, straight, and 90° orthogonal lines.

---

## Effortless Creation: Mind Maps, Tables & Typography

More than boxes and arrows—Noda brings together the three workflows engineers and product managers use most (**architecture diagrams, mind maps, and data tables**) on one infinite canvas with full keyboard fluency.

<div align="center">
  <img src="docs/assets/canvas-workflow.gif" alt="Floating typography bar, property inspector, and three mind map auto-layouts demo" width="100%" />
</div>

<br />

- **Native Interactive Mind Maps (`M`)**: Press `Tab` for a child node and `⌘↩` for a sibling node, switch between **Balanced / Right-Expand / Top-Down Org Chart** auto-layouts in one click, with branch collapsing (`+N` badge) and Markdown outline import/export.
- **Editable Structured Tables (`G`)**: Double-click any cell for borderless inline editing, press `Tab` / `⇧Tab` to navigate cells, drag vertical borders to resize columns, or press `⌘V` to paste any **Markdown table** into an instant interactive table.
- **Liquid Glass Floating Typography**: Drag directly to draw text boxes or double-click shapes to type; selecting text reveals a macOS 26 Liquid Glass formatting bar, and dragging the corners of plain text boxes scales font size directly.

---

## Local Gallery, Instant Pinyin Search & Built-in AI Studio

Every board is saved as open, `schemaVersion`-tagged JSON under `~/Documents/Noda/`, ready to manage or back up with Finder, Git, or iCloud.

<div align="center">
  <img src="docs/assets/ai-search-gallery.gif" alt="Gallery folders, Pinyin initial search, AI & Skills Studio, bidirectional Mermaid editing, and ⌘K command palette" width="100%" />
</div>

<br />

- **Visual Gallery & Local Folders (`⇧⌘O`)**: Live thumbnail gallery mapped 1:1 to real nested folders, supporting pinning, folder moves, and duplication.
- **Millisecond Full-Stack Pinyin Search (`⌘F`) & System Spotlight**: Supports full Pinyin and initials (`jg` instantly matches "架构"), `#tag` and `@role` filtering, cross-board full-text search, and automatic CoreSpotlight indexing on save.
- **In-App AI & Skills Studio (`⇧⌘A`)**: Supports DeepSeek (manual API key or reading `~/.env`), on-device Apple Intelligence, any OpenAI-compatible endpoint, and local Ollama, with 8 built-in and custom `SKILL.md` skills.
- **Open Formats, Zero Lock-in**: Bidirectional **Mermaid Studio (`⇧⌘M`)**, native `.excalidraw` read/write, vector **SVG**, and **2× high-res PNG** (`⇧⌘C` one-click copy).
- **8 Native UI Languages**: Simplified Chinese, Traditional Chinese, English, Japanese, Korean, German, Spanish, and French.

---

## Why Choose Noda

| Feature | Noda | Excalidraw | Draw.io | Obsidian Canvas | Apple Freeform |
| :--- | :---: | :---: | :---: | :---: | :---: |
| **Claude Code & Codex CLI + Agent Skill** | ✅ Built-in + Hot Reload | ❌ | ❌ | Manual JSON editing | ❌ |
| **Pure Native macOS Performance (Zero Electron)** | ✅ Pure Swift Native | ❌ Web / PWA | ❌ Electron / Web | ❌ Electron | ✅ Native |
| **One-Click Hand-Drawn ↔ Architectural Switch** | ✅ Dual Engine | Sketchy only | Architectural only | Card links | ❌ |
| **Native Mind Maps (Multi-Layout) & Interactive Tables** | ✅ Deeply Native | ❌ | Partial | Markdown cards | ❌ |
| **Real Local Folders + Thumbnail Gallery** | ✅ Local-First | Manual management | Manual management | ✅ Local Vault | iCloud only |
| **Chinese Pinyin Full-Text Search + Spotlight** | ✅ Millisecond Cross-Board | ❌ | ❌ | Vault search | Basic search |
| **Bidirectional Mermaid & Excalidraw Interop** | ✅ Both Supported | One-way import only | Partial | Plugin required | ❌ |
| **Open Source & Free Forever** | ✅ MIT Open Source | ✅ MIT | ✅ Apache-2.0 | Free closed-source | Free closed-source |

> Read the full comparison guides: [2026 Mac Whiteboard & Diagramming Tools Comparison (including Miro / Canva Whiteboard)](https://woodui.com/noda/blog/best-macos-whiteboard-diagram-tools-comparison/) · [Obsidian Canvas vs Noda](https://woodui.com/noda/blog/obsidian-canvas-vs-noda/)

---

## Installation & Usage

> **System Requirements**: macOS 26.0+ · Apple Silicon (M-series chips) · Signed and notarized with Apple Developer ID

### Option 1: Install via Homebrew (Recommended — installs both App & `noda` CLI)

```bash
brew install --cask woodti/tap/noda
```

### Option 2: Download the Notarized DMG Directly

Download `Noda-x.y.z-arm64.dmg` from the [Official Download Page](https://woodui.com/noda/download/) or [GitHub Releases](https://github.com/woodti/noda/releases/latest) and drag it into **Applications**. Launch directly via Spotlight by searching `noda` or `诺达画板`. To add the bundled CLI to your PATH:

```bash
ln -sf /Applications/Noda.app/Contents/Helpers/noda /opt/homebrew/bin/noda
```

### Option 3: Build from Source

```bash
git clone https://github.com/woodti/noda.git
cd noda
./scripts/build-app.sh
open dist/Noda.app
```

---

## FAQ & Keyboard Shortcuts

<details>
<summary><b>Frequently Asked Questions (FAQ)</b></summary>

- **Do I need an extra AI API Key for Claude Code / Codex to call `noda`?**
  No. The `noda` CLI runs completely offline locally and is invoked directly by your coding agent without relying on in-app API keys. The in-app AI Studio (`⇧⌘A`) is optional.
- **How can I share diagrams with teammates on Windows or Linux?**
  Export standard `.excalidraw` files, vector SVG, 2× PNG, or Mermaid code directly from the app or via `noda export`.
- **Does it support real-time multiplayer browser collaboration?**
  Noda currently focuses on local-first workflows and Git-based file collaboration. If real-time multiplayer co-editing is essential, export `.excalidraw` to the web version or use Miro.

</details>

<details>
<summary><b>Full Keyboard Shortcuts Cheat Sheet</b></summary>

| Category | Shortcut | Action |
| :--- | :--- | :--- |
| **Canvas Navigation** | `Space + Drag` / Two-finger scroll | Pan infinite canvas |
| | `⌘0` / `⌘1` | Reset zoom / Fit all content |
| | `⌘T` | New canvas page |
| **Core Tools** | `V` / `H` | Select tool / Hand pan |
| | `R` / `U` / `O` / `D` / `B` | Rectangle / Rounded Card / Ellipse / Diamond / Database |
| | `A` / `L` / `P` / `T` | Arrow connector / Line / Freehand pen / Text box |
| | `N` / `M` / `G` / `F` | Sticky note / Mind map / Editable table / Frame group |
| **Mind Maps & Tables** | `Tab` / `⌘↩` | Add child node / sibling node (navigate cells in tables) |
| **Search & Productivity** | `⌘F` | Millisecond full-stack search (Pinyin, `#tag`, `@role`) |
| | `⌘K` | Spotlight-style command palette |
| | `⇧⌘O` | Open gallery & folder overview |
| | `⇧⌘A` / `⇧⌘M` | Open AI & Skills Studio / Bidirectional Mermaid Studio |
| **Share & Export** | `⇧⌘C` | Copy 2× high-res PNG to clipboard |
| | `⌘,` | Open app settings |

</details>

---

## Acknowledgements & Community

Shared on [LINUX DO](https://linux.do/) — a sincere, friendly, united, and professional tech community.

Noda is natively built in pure Swift with zero third-party dependencies, inspired and supported by these outstanding open-source projects:

- [Excalidraw](https://github.com/excalidraw/excalidraw) & [Rough.js](https://github.com/rough-stuff/rough) — Hand-drawn stroke aesthetics and bidirectional `.excalidraw` read/write
- [Draw.io (diagrams.net)](https://github.com/jgraph/drawio) — Crisp architectural vector style, orthogonal connectors, and multi-page workbooks
- [tldraw](https://github.com/tldraw/tldraw) — Fluid infinite canvas interaction and local-first philosophy
- [Mermaid](https://github.com/mermaid-js/mermaid) — Bidirectional text ↔ canvas conversion for flowcharts and mind maps
- [Homebrew](https://github.com/Homebrew/brew) — Seamless one-command macOS installation

Join the **Noda WeChat Community** or [Telegram Group](https://t.me/noda_mac), and feel free to open an [Issue](https://github.com/woodti/noda/issues) or Pull Request. Released under the [MIT License](LICENSE).

<a id="community"></a>

<div align="center">
  <br />
  <table>
    <tr>
      <td align="center" width="220">
        <img src="docs/assets/wechat-qr.png" width="160" alt="Scan to join the Noda WeChat Community" />
        <br />
        <sub><b>Noda WeChat Community</b><br />Scan with WeChat to join (open an Issue if QR expired)</sub>
      </td>
      <td align="center" width="220">
        <a href="https://t.me/noda_mac">
          <img src="docs/assets/telegram-qr.png" width="160" height="160" alt="Scan to join the Noda Telegram Group" />
        </a>
        <br />
        <sub><b>Telegram Group</b><br /><a href="https://t.me/noda_mac">t.me/noda_mac</a></sub>
      </td>
    </tr>
  </table>
  <br />
  <sub>Built natively for macOS in Swift · Draw side by side with AI coding tools</sub>
</div>
