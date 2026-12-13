<div align="center">

<img src="docs/assets/icon.png" width="108" height="108" alt="Noda App Icon" />

# Noda

**A Pure Swift Native Infinite Whiteboard & Architecture Diagramming Tool Built for macOS**

*Excalidraw's Hand-Drawn Warmth × Draw.io's Architectural Precision × Local-First × AI-Native*

<p>
  <a href="https://woodui.com/noda/">
    <img src="https://img.shields.io/badge/Website-woodui.com%2Fnoda-4263EB?style=flat-square" alt="Official Website" />
  </a>
  <a href="https://woodui.com/noda/docs/">
    <img src="https://img.shields.io/badge/Docs-%E4%BD%BF%E7%94%A8%E6%89%8B%E5%86%8C-0EA5E9?style=flat-square" alt="User Guide" />
  </a>
  <a href="https://github.com/woodti/noda/releases/latest">
    <img src="https://img.shields.io/github/v/release/woodti/noda?style=flat-square&color=4263EB&label=Release" alt="Latest Release" />
  </a>
  <img src="https://img.shields.io/badge/macOS-26%2B%20Apple%20Silicon-111827?style=flat-square&logo=apple&logoColor=white" alt="macOS 26+ Apple Silicon" />
  <img src="https://img.shields.io/badge/Swift-Pure%20Native-F05138?style=flat-square&logo=swift&logoColor=white" alt="Pure Swift" />
  <img src="https://img.shields.io/badge/Apple-Notarized-0CA678?style=flat-square&logo=apple&logoColor=white" alt="Apple Notarized" />
  <a href="LICENSE">
    <img src="https://img.shields.io/badge/License-MIT-7950F2?style=flat-square" alt="MIT License" />
  </a>
  <a href="https://linux.do/">
    <img src="https://img.shields.io/badge/LINUX%20DO-%E6%96%B0%E7%9A%84%E7%90%86%E6%83%B3%E5%9E%8B%E7%A4%BE%E5%8C%BA-f8c12c?style=flat-square" alt="LINUX DO" />
  </a>
  <a href="https://t.me/noda_mac">
    <img src="https://img.shields.io/badge/Telegram-%E4%BA%A4%E6%B5%81%E7%BE%A4-26A5E4?style=flat-square&logo=telegram&logoColor=white" alt="Telegram Group" />
  </a>
</p>

<p>
  <a href="https://woodui.com/noda/"><b>Official Site</b></a> ·
  <a href="https://woodui.com/noda/docs/"><b>User Guide</b></a> ·
  <a href="https://woodui.com/noda/download/"><b>Direct Download</b></a> ·
  <a href="https://t.me/noda_mac"><b>Telegram Group</b></a> ·
  <a href="#双风格与主题工作室">Visuals</a> ·
  <a href="#为什么选择诺达画板">Comparison</a> ·
  <a href="#安装与使用">Install</a> ·
  <a href="#常用快捷键">Shortcuts</a>
</p>

<!-- Keep these links. Translations will automatically update with the README. -->
[Deutsch](https://zdoc.app/de/woodti/noda) | 
[English](https://zdoc.app/en/woodti/noda) | 
[Español](https://zdoc.app/es/woodti/noda) | 
[Français](https://zdoc.app/fr/woodti/noda) | 
[日本語](https://zdoc.app/ja/woodti/noda) | 
[한국어](https://zdoc.app/ko/woodti/noda) | 
[Português](https://zdoc.app/pt/woodti/noda) | 
[Русский](https://zdoc.app/ru/woodti/noda)

<br />

<img src="docs/assets/hero-showcase.gif" alt="Noda Live Demo: Dual-Style Switching, Engineering Blueprint, Mind Map & Interactive Tables" width="100%" />

</div>

---

> **Excalidraw's hand-drawn whiteboard + Draw.io's architectural precision, plus native mind maps, Markdown tables and AI Skills.**
> Noda is built natively on **Swift + SwiftUI + AppKit** with zero third-party dependencies, following the macOS 26 Liquid Glass design language. The installer is only about **3.5 MB**, with zero Electron, instant launch and buttery 120Hz zooming. All boards live as open files on your own Mac, free and open-source forever.
>
> 🌐 **Website**: [woodui.com/noda](https://woodui.com/noda/) ｜ 📖 **Full user guide**: [woodui.com/noda/docs](https://woodui.com/noda/docs/) ｜ ⬇️ **Downloads**: [woodui.com/noda/download](https://woodui.com/noda/download/)

---

## Dual-Style & Theme Studio

Use the same diagram for brainstorming and drop it straight into technical review docs. Switch with one click at the bottom between **Excalidraw hand-drawn feel** and **Draw.io precision architecture style**, paired with **7 curated canvas themes** (Warm Paper, Pure White, Eye-Care Cyan, Clear Sky, Engineering Blueprint, Deep Space Dark, Follow System) and **5 infinite backgrounds** (Dots, Engineering Grid, 30° Isometric Grid, Ruled Lines, Solid).

<table>
  <tr>
    <td align="center" width="50%">
      <img src="docs/assets/style-sketchy.png" alt="Excalidraw Hand-Drawn Style + Warm Paper Dots" />
      <br />
      <sub><b>Hand-Drawn · Warm Paper</b> — Express ideas effortlessly with natural hand-drawn warmth</sub>
    </td>
    <td align="center" width="50%">
      <img src="docs/assets/style-blueprint.png" alt="Draw.io Precision Architecture + Engineering Blueprint Theme" />
      <br />
      <sub><b>Precision Architecture · Blueprint</b> — Crisp vectors and orthogonal routing, ready for presentations</sub>
    </td>
  </tr>
</table>

- **Multi-Page Workbooks (`⌘T`)**: Organize "System Architecture", "Mind Map", "Release Schedule", and more canvases freely within a single board file.
- **Smart Anchor Connectors**: Hover near a node edge to pull out snapping arrows; moving nodes automatically re-routes connected lines, supporting curved, straight, and 90° orthogonal paths.

---

## Fluid Creation: Mind Maps, Tables & Typography

More than boxes and arrows—Noda brings the three most frequent tools for engineers and product managers (**architecture diagrams, mind maps, and data tables**) onto one infinite canvas with full keyboard fluency.

<div align="center">
  <img src="docs/assets/canvas-workflow.gif" alt="Floating Text Formatting Bar, Property Inspector, and Three Auto Mind Map Layouts" width="100%" />
</div>

<br />

- **Native Interactive Mind Maps (`M`)**
  - Press `Tab` to add a child node and `⌘↩` to add a sibling node without breaking your flow.
  - Switch with one click among three auto-layouts: **Balanced Two-Sided / Right-Expanding / Top-Down Org Chart**, with one-click branch collapsing (`+N` badge) and Markdown outline export.
- **Editable Structured Tables (`G`)**
  - Double-click any cell for borderless inline editing, use `Tab` / `⇧Tab` to jump across cells (automatically adding a new row at the last cell), and drag vertical dividers to resize columns freely.
  - Copy any **Markdown table** and press `⌘V` on the canvas to turn it into an editable interactive table, or export back to Markdown in one click.
- **Intuitive Text & Floating Formatting**
  - Drag to draw text boxes or double-click any shape to edit text; selecting text brings up the floating **Liquid Glass formatting bar** (font size `A- / A+`, bold, font family, alignment, color). Dragging the corners of a plain text box scales font size directly.

---

## AI-Native, Gallery & Millisecond Pinyin Search

From spark to diagram, from a few sketches to hundreds of architecture docs—everything responds locally in milliseconds.

<div align="center">
  <img src="docs/assets/ai-search-gallery.gif" alt="Gallery Folders, Pinyin Initial Search, AI & Skills Studio, Bidirectional Mermaid Editor & ⌘K Command Palette" width="100%" />
</div>

<br />

- **AI & Skills Architecture Studio (`⇧⌘A`)**
  - **Four Modes**: Generate **architecture diagrams**, **mind maps**, and **data tables** from a single prompt, plus **precision partial edits** to add, modify, or remove elements on existing canvases (every change can be undone in one step with `⌘Z`).
  - **Composable `SKILL.md` System**: Includes 8 built-in domain skills (Cloud-Native Architect, AI Agent & RAG Blueprint, Product Flowchart, Database ER, Apple Native Architecture, Troubleshooting, etc.), and lets you create or import Markdown Skills anytime to codify team diagramming standards.
  - **Flexible Model Support**: Works with DeepSeek, on-device Apple Intelligence models, any OpenAI-compatible API (automatically completes `/v1`), and keyless local **Ollama**, with one-click "Test Connection" in Settings.
- **Visual Gallery & Local Folders (`⇧⌘O`)**
  - WYSIWYG live thumbnail gallery mapped directly to real nested folders under `~/Documents/Noda/`, supporting pinning, category moves, and duplication—manage and back up freely with Finder, Git, or iCloud.
- **Millisecond Full-Stack Pinyin Search (`⌘F`) & System Spotlight**
  - Supports **full Chinese Pinyin and Pinyin initials** (type `jg` to match "架构", `swdt` to match "思维导图"), multi-term queries, `#标签` and `@角色` filters, and cross-board full-text search in the gallery.
  - Saving a board automatically syncs with macOS **Spotlight**, so you can jump straight to any board from `⌘Space`.
- **Open Formats, Zero Lock-In**
  - Built-in **Bidirectional Mermaid Studio (`⇧⌘M`)** to convert freely between code and canvas.
  - Native import/export for **Excalidraw (`.excalidraw`)**, vector **SVG**, and **2× HiDPI PNG** (with `⇧⌘C` to copy high-res images directly to the clipboard).

---

## Why Choose Noda

| Feature | Noda | Excalidraw | Draw.io | Apple Freeform |
| :--- | :---: | :---: | :---: | :---: |
| **Pure Native macOS Performance (Zero Electron)** | ✅ Native Swift | ❌ Web / PWA | ❌ Electron / Web | ✅ Native |
| **Hand-Drawn ↔ Precision Architecture Toggle** | ✅ Dual Engine | Hand-Drawn Only | Architecture Only | ❌ |
| **Native Mind Maps (Multi-Layout) & Interactive Tables** | ✅ Deeply Native | ❌ | Partial | ❌ |
| **Real Local Folders + Thumbnail Gallery** | ✅ Local-First | Manual | Manual | iCloud Only |
| **Chinese Pinyin Full-Text Search + Spotlight** | ✅ ms Cross-Board | ❌ | ❌ | Basic Search |
| **AI Skills Generation + Precision Partial Edits** | ✅ Built-in Native | Basic Text-to-Diagram | ❌ | ❌ |
| **Bidirectional Mermaid & Excalidraw** | ✅ Both Supported | Import Only | Partial | ❌ |
| **Open Source & Free Forever** | ✅ MIT Open Source | ✅ MIT | ✅ Apache-2.0 | Free Closed Source |

---

## Installation & Usage

> **System Requirements**: macOS 26.0+ · Apple Silicon (M-series chips)

### Option 1: Install via Homebrew (Recommended)

```bash
brew install --cask woodti/tap/noda
```

### Option 2: Direct Installer Download

Go to the [official download page](https://woodui.com/noda/download/) or [GitHub Releases](https://github.com/woodti/noda/releases/latest) to download the latest `Noda-x.y.z-arm64.dmg` (signed and notarized with Apple Developer ID—no Gatekeeper warnings), open it, and drag **Noda.app** (shown as **诺达画板** on Chinese systems) into **Applications**; Spotlight finds it with `noda` or `诺达画板`, and Finder opens `.noda` / `.excalidraw` files directly.

### Option 3: Build from Source

```bash
git clone https://github.com/woodti/noda.git
cd noda
swift run Noda
```

To build a distributable `.app` or `.dmg`:

```bash
./scripts/build-app.sh
open dist/Noda.app
```

### Configure AI (Optional)

All canvas, mind map, table, gallery, and search features work completely offline without any API keys. To enable cloud AI diagram generation:

1. Add your key to `~/.env` (read locally at runtime only; no unrelated data is uploaded):
   ```bash
   DEEPSEEK_API="sk-your-key"
   ```
2. Or press `⌘,` to open Settings and switch to **on-device Apple Intelligence**, any **OpenAI-compatible endpoint**, or keyless local **Ollama**; click "Test Connection" to verify.

> For more illustrated tutorials, see the online user guide: [https://woodui.com/noda/docs/](https://woodui.com/noda/docs/)

---

## Common Shortcuts

<details>
<summary>Click to expand the full keyboard shortcut cheat sheet</summary>

| Category | Shortcut | Action |
| :--- | :--- | :--- |
| **Canvas Navigation** | `Space + 拖拽` / Two-finger scroll | Pan the infinite canvas |
| | `⌘0` / `⌘1` | Reset zoom / Fit all content |
| | `⌘T` | Create new canvas page |
| **Core Tools** | `V` / `H` | Select tool / Hand pan tool |
| | `R` / `U` / `O` / `D` / `B` | Rectangle / Rounded Card / Ellipse / Diamond / Database |
| | `A` / `L` / `P` / `T` | Arrow Connector / Line / Freehand Pen / Text Box |
| | `N` / `M` / `G` / `F` | Sticky Note / Mind Map / Editable Table / Group Frame |
| **Mind Map & Table** | `Tab` / `⌘↩` | Add child node / sibling node (next cell in tables) |
| **Search & Productivity** | `⌘F` | Millisecond full-stack search (Pinyin, `#标签`, `@角色`) |
| | `⌘K` | Focus command palette |
| | `⇧⌘O` | Open gallery & folder overview |
| | `⇧⌘A` / `⇧⌘M` | Open AI & Skills Studio / Bidirectional Mermaid Studio |
| **Share & Export** | `⇧⌘C` | Copy 2× HiDPI PNG to clipboard |
| | `⌘,` | Open app settings |

</details>

---

## Acknowledgments

This project is shared on [LINUX DO](https://linux.do/) — a sincere, friendly, united, and professional tech community.

Noda is built natively in pure Swift with zero third-party dependencies, and its interaction design, rendering styles, and open-format interoperability are deeply inspired by these outstanding open-source projects:

- [Excalidraw](https://github.com/excalidraw/excalidraw) & [Rough.js](https://github.com/rough-stuff/rough) — Inspired the hand-drawn stroke rendering and bidirectional `.excalidraw` file compatibility
- [Draw.io (diagrams.net)](https://github.com/jgraph/drawio) — Inspired the precision vector architecture style, orthogonal routing connectors, and multi-page workbooks
- [tldraw](https://github.com/tldraw/tldraw) — Inspired the lightweight, fluid infinite canvas interactions and local-first philosophy
- [Mermaid](https://github.com/mermaid-js/mermaid) — Inspired bidirectional text ↔ canvas conversion for flowcharts and mind maps
- [Homebrew](https://github.com/Homebrew/brew) — Provides clean, smooth one-command macOS installation and distribution

## Contributing & License

- Join the [Telegram group](https://t.me/noda_mac) to share usage tips, feedback, or the `SKILL.md` templates you wrote.
- Feel free to open an [Issue](https://github.com/woodti/noda/issues) or submit a Pull Request to improve Noda together.
- To learn about internal modules and data format design, read the [Architecture Documentation](docs/ARCHITECTURE.md).
- This project is open-sourced under the [MIT License](LICENSE).

<div align="center">
  <br />
  <a href="https://t.me/noda_mac">
    <img src="docs/assets/telegram-qr.png" width="160" height="160" alt="Scan to join the Noda Telegram group" />
  </a>
  <br />
  <sub>Scan or click to join the <a href="https://t.me/noda_mac">Telegram group (t.me/noda_mac)</a></sub>
  <br /><br />
  <sub>If Noda helped you draw a great architecture diagram or mind map, consider giving it a <b>⭐ Star</b> to support pure native macOS open-source software!</sub>
</div>
