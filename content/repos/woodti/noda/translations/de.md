<div align="center">

<img src="docs/assets/icon.png" width="104" height="104" alt="Noda App-Symbol" />

# Noda

### Lassen Sie Claude Code & Codex Architekturdiagramme zeichnen — und verfeinern Sie sie anschließend nativ auf macOS.

*Skizzenhafte Wärme im Excalidraw-Stil × Architekturpräzision im Draw.io-Stil · Integrierte `noda`-CLI & Agent Skill · Reines Swift, kein Electron*

<p>
  <a href="https://woodui.com/noda/en/"><img src="https://img.shields.io/badge/Website-woodui.com%2Fnoda-4263EB?style=flat-square" alt="Offizielle Website" /></a>
  <a href="https://woodui.com/noda/en/templates/"><img src="https://img.shields.io/badge/Templates-10%20Free%20Boards-0EA5E9?style=flat-square" alt="Vorlagenzentrum" /></a>
  <a href="https://github.com/woodti/noda/releases/latest"><img src="https://img.shields.io/github/v/release/woodti/noda?style=flat-square&color=4263EB&label=Release" alt="Neueste Version" /></a>
  <img src="https://img.shields.io/badge/macOS-26%2B%20Apple%20Silicon-111827?style=flat-square&logo=apple&logoColor=white" alt="macOS 26+ Apple Silicon" />
  <img src="https://img.shields.io/badge/Swift-Pure%20Native-F05138?style=flat-square&logo=swift&logoColor=white" alt="Reines Swift" />
  <img src="https://img.shields.io/badge/Apple-Notarized-0CA678?style=flat-square&logo=apple&logoColor=white" alt="Von Apple notarisiert" />
  <a href="LICENSE"><img src="https://img.shields.io/badge/License-MIT-7950F2?style=flat-square" alt="MIT-Lizenz" /></a>
  <a href="https://linux.do/"><img src="https://img.shields.io/badge/LINUX%20DO-Community-f8c12c?style=flat-square" alt="LINUX DO" /></a>
  <a href="https://t.me/noda_mac"><img src="https://img.shields.io/badge/Telegram-Community-26A5E4?style=flat-square&logo=telegram&logoColor=white" alt="Telegram-Gruppe" /></a>
</p>

<p>
  <b>English</b> ·
  <a href="README.zh-CN.md">简体中文</a> ·
  <a href="README.zh-TW.md">繁體中文</a> ·
  <a href="README.ja.md">日本語</a> ·
  <a href="README.ko.md">한국어</a> ·
  <a href="README.de.md">Deutsch</a> ·
  <a href="README.es.md">Español</a> ·
  <a href="README.fr.md">Français</a>
</p>

<p>
  <a href="#use-with-claude-code--codex">Claude Code &amp; Codex</a> ·
  <a href="#two-visual-engines">Duale Stile</a> ·
  <a href="#mind-maps-tables--fluid-editing">Mindmaps &amp; Tabellen</a> ·
  <a href="#why-noda">Vergleich</a> ·
  <a href="#installation">Installation</a> ·
  <a href="https://woodui.com/noda/en/docs/cli-and-agent-skill/">CLI-Doku</a>
</p>

<br />

<img src="docs/assets/hero-showcase.gif" alt="Noda-Demo der nativen macOS-Whiteboard-App: Skizzen- und Engineering-Blueprint-Stil, Architekturdiagramme, Mindmaps und interaktive Tabellen" width="100%" />

</div>

---

> **Geben Sie sich nicht länger mit statischer ASCII-Kunst oder Wegwerf-Mermaid-Blöcken im Terminal-Chat zufrieden.**
> **Noda** ist eine Local-First-**Whiteboard- und Diagramm-App für macOS in reinem Swift** (kein Electron, keine Drittanbieter-Abhängigkeiten, MIT-Open-Source) mit gebündelter **`noda`-CLI** und **Agent Skill**. Lassen Sie **Claude Code**, **Codex**, **Cursor** oder **OpenCode** Ihre Codebasis scannen und echte `.noda`-Diagramme erstellen oder gezielt patchen — während Sie Layouts verschieben, zwischen Sketchy ↔ Engineering-Blueprint-Stil wechseln und bei 120 Hz 2×-Retina-PNG/SVG exportieren.
>
> 🌐 **Website**: [woodui.com/noda/en](https://woodui.com/noda/en/) · 🧩 **Kostenlose Vorlagen**: [Vorlagenzentrum](https://woodui.com/noda/en/templates/) · 📖 **CLI-Anleitung**: [CLI- & Agent-Skill-Doku](https://woodui.com/noda/en/docs/cli-and-agent-skill/)

---

## Verwendung mit Claude Code & Codex

Bringen Sie KI-Coding-Agents in 30 Sekunden dazu, direkt auf Ihrer nativen macOS-Zeichenfläche zu zeichnen:

### 1. Noda & die `noda`-CLI installieren

```bash
brew install --cask woodti/tap/noda
```

*(Stattdessen per DMG installiert? Machen Sie die gebündelte CLI mit `ln -sf /Applications/Noda.app/Contents/Helpers/noda /opt/homebrew/bin/noda` verfügbar.)*

### 2. Das offizielle Plugin oder den Agent Skill hinzufügen

| Werkzeug | Installationsbefehl |
| :--- | :--- |
| **Claude Code** (offizielles Plugin) | `/plugin install noda --marketplace woodti/noda` |
| **Codex / Cursor / OpenCode / Claude Code** | `npx skills add woodti/noda` |

### 3. Ihren Coding-Agent zeichnen lassen

- *„Scanne dieses Repo und zeichne die Service-Architektur in Noda im Blueprint-Stil.“*
- *„Lies das Board `Order Service` in Noda, füge einen Redis-Cache und eine Kafka-DLQ hinzu, ohne bestehende Knoten zu verschieben, und öffne es.“*
- *„Verwandle `docs/rfc-auth.md` in eine ausbalancierte Mindmap und erstelle eine SLA-Vergleichstabelle auf einer zweiten Seite.“*
- *„Exportiere `Order Service` als 2×-PNG nach `./docs/architecture.png` für den PR.“*

### Live-Canvas-Reload + Ein-Schritt-Rückgängig (`⌘Z`)

Wenn ein Agent `noda patch` oder `noda mermaid` auf ein in **Noda.app** geöffnetes Board anwendet, wird die Zeichenfläche **direkt an Ort und Stelle per Hot-Reload aktualisiert**, behält Ihren Ansichtsausschnitt bei und zeichnet einen Rückgängig-Schnappschuss auf — drücken Sie jederzeit `⌘Z`, um eine Bearbeitung des Agents rückgängig zu machen, oder verfeinern Sie das Layout direkt von Hand weiter.

<details>
<summary><b>Einblick in die <code>noda</code>-CLI-Befehle, die Ihr Agent verwendet</b></summary>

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
noda schema   # Print full CanvasPatchBatch JSON schema for AI agents
```

</details>

---

## Zwei visuelle Engines

Wechseln Sie bei exakt demselben Diagramm mit einem Klick zwischen **handgezeichneter Wärme im Excalidraw-Stil** (für Brainstorming & RFCs) und **gestochen scharfer Architekturpräzision im Draw.io-Stil** (für Design-Dokumente & Reviews). Enthält **7 kuratierte Themes** (*Warm Paper, Pure White, Sage, Mist, Blueprint, Midnight, Adaptive*) und **5 unendliche Rasterhintergründe**.

<table>
  <tr>
    <td align="center" width="50%">
      <img src="docs/assets/style-sketchy.png" alt="Noda-Skizzenstil auf Warm Paper" />
      <br />
      <sub><b>Sketchy · Warm Paper</b> — zugängliche, handgezeichnete Klarheit für die Ideenfindung</sub>
    </td>
    <td align="center" width="50%">
      <img src="docs/assets/style-blueprint.png" alt="Noda-Architekturstil auf technischem Blueprint" />
      <br />
      <sub><b>Architectural · Blueprint</b> — scharfe Vektoren &amp; orthogonales Routing, bereit für Reviews</sub>
    </td>
  </tr>
</table>

- **Mehrseitige Arbeitsmappen (`⌘T`)**: Halten Sie High-Level-Architektur, Request-Flows, Mindmaps und SLA-Tabellen gemeinsam in einem einzigen `.noda`-Dokument fest.
- **Intelligente Ankerverbinder**: Ziehen Sie von jedem Kanten-Port aus, um Verbinder einrasten zu lassen; beim Verschieben von Knoten werden gebogene, gerade oder 90°-orthogonale Pfeile automatisch neu geroutet.

---

## Mindmaps, Tabellen & flüssiges Bearbeiten

Weit mehr als Kästchen und Pfeile — Noda vereint die drei wichtigsten Visualisierungen im Engineering (**Architekturdiagramme, Mindmaps und strukturierte Tabellen**) auf einer einzigen unendlichen nativen Zeichenfläche.

<div align="center">
  <img src="docs/assets/canvas-workflow.gif" alt="Schwebende Noda Liquid Glass-Typografieleiste, Inspektor und Mindmaps mit mehreren Layouts" width="100%" />
</div>

<br />

- **Native interaktive Mindmaps (`M`)**: Drücken Sie `Tab` für Unterknoten und `⌘↩` für Geschwisterknoten; wechseln Sie zwischen den automatischen Layouts **Ausbalanciert / Rechtsbaum / Organigramm (Oben nach unten)**, klappen Sie Zweige ein (`+N`-Badge) und importieren/exportieren Sie Markdown-Gliederungen.
- **Editierbare strukturierte Tabellen (`G`)**: Doppelklicken Sie Zellen direkt inline, navigieren Sie mit `Tab` / `⇧Tab` durch Zellen, ziehen Sie Spaltentrenner, fügen Sie beliebige **Markdown-Tabellen** (`⌘V`) direkt auf die Zeichenfläche ein und exportieren Sie sie wieder als Markdown.
- **Liquid Glass-Typografie**: Ziehen Sie Textfelder direkt auf oder doppelklicken Sie eine beliebige Form; eine schwebende macOS-26-Liquid Glass-Leiste bietet sofortige Steuerung für Schriftgröße, -stärke, -familie, Ausrichtung und Farbe.

---

## Lokale Galerie, Sofortsuche & integriertes KI-Studio

Alles liegt als portable, versionierbare lokale JSON-Dateien unter `~/Documents/Noda/` — bereit für Finder, Git oder iCloud, ganz ohne Cloud-Lock-in.

<div align="center">
  <img src="docs/assets/ai-search-gallery.gif" alt="Visuelle Noda-Galerie, echte Ordner, Sofortsuche, AI & Skills Studio, Mermaid Studio und Befehlspalette" width="100%" />
</div>

<br />

- **Visuelle Galerie & echte Ordner (`⇧⌘O`)**: Live-Vorschaubild-Galerie, die 1:1 echte verschachtelte Ordner auf der Festplatte abbildet — mit Anheften, Duplizieren und sofortiger Ordnerfilterung.
- **Volltextsuche in unter einer Millisekunde (`⌘F`) & macOS Spotlight**: Durchsuchen Sie jedes Board und jede Seite nach Text, `#tag`, `@role` oder chinesischen Pinyin-Initialen — plus automatische macOS-CoreSpotlight-Indexierung.
- **Integriertes AI & Skills Studio (`⇧⌘A`)**: Erzeugen Sie Diagramme, Mindmaps, Tabellen oder gezielte Patches direkt in der App mit **DeepSeek**, **Apple Intelligence**, jedem **OpenAI-kompatiblen Endpunkt** oder lokalem **Ollama**, gesteuert durch stapelbare `SKILL.md`-Prompts.
- **Offene Formate, kein Lock-in**: Bidirektionales **Mermaid Studio (`⇧⌘M`)**, nativer `.excalidraw`-Import/-Export, Vektor-**SVG** und **2×-Retina-PNG** (`⇧⌘C` kopiert direkt in die Zwischenablage).
- **8 native UI-Sprachen**: English, 简体中文, 繁體中文, 日本語, 한국어, Deutsch, Español und Français.

---

## Warum Noda

| Funktion | Noda | Excalidraw | Draw.io | Obsidian Canvas | Apple Freeform |
| :--- | :---: | :---: | :---: | :---: | :---: |
| **Claude Code & Codex CLI + Agent Skill** | ✅ Integriert + Live-Reload | ❌ | ❌ | Manuelles JSON | ❌ |
| **Reines Swift, nativ für macOS (kein Electron)** | ✅ Reines Swift | ❌ Web / PWA | ❌ Electron / Web | ❌ Electron | ✅ Nativ |
| **Sketchy ↔ Architectural per Klick** | ✅ Dual-Engine | Nur Sketchy | Nur Architectural | Notizkarten | ❌ |
| **Native Multi-Layout-Mindmaps & Tabellen** | ✅ Erstklassig | ❌ | Teilweise | Markdown-Karten | ❌ |
| **Echte lokale Ordner + Visuelle Galerie** | ✅ Local-First | Manuelle Dateien | Manuelle Dateien | ✅ Lokaler Vault | Nur iCloud |
| **Mermaid- & `.excalidraw`-Round-Trip** | ✅ Bidirektional | Nur Import | Teilweise | Über Plugins | ❌ |
| **Open Source & dauerhaft kostenlos** | ✅ MIT | ✅ MIT | ✅ Apache-2.0 | Proprietär | Proprietär |

> Lesen Sie die vollständigen Vergleiche: [macOS-Whiteboard-Vergleich 2026 (inkl. Miro & Canva)](https://woodui.com/noda/en/blog/best-macos-whiteboard-diagram-tools-comparison/) · [Obsidian Canvas vs Noda](https://woodui.com/noda/en/blog/obsidian-canvas-vs-noda/)

---

## Installation

> **Voraussetzungen**: macOS 26.0+ · Apple Silicon (M-Serie) · Signiert mit Apple Developer ID & notarisiert

### Option 1: Homebrew (Empfohlen — installiert sowohl `Noda.app` als auch die `noda`-CLI)

```bash
brew install --cask woodti/tap/noda
```

### Option 2: Signierte & notarisierte DMG

Laden Sie `Noda-x.y.z-arm64.dmg` über [GitHub Releases](https://github.com/woodti/noda/releases/latest) oder [woodui.com/noda/en/download](https://woodui.com/noda/en/download/) herunter. Ziehen Sie **Noda.app** in den Ordner **Programme**. So fügen Sie die CLI zum `$PATH` hinzu:

```bash
ln -sf /Applications/Noda.app/Contents/Helpers/noda /opt/homebrew/bin/noda
```

### Option 3: Aus dem Quellcode erstellen

```bash
git clone https://github.com/woodti/noda.git
cd noda
./scripts/build-app.sh
open dist/Noda.app
```

---

## FAQ & Tastaturkürzel

<details>
<summary><b>Häufig gestellte Fragen</b></summary>

- **Brauche ich einen API-Schlüssel, um Noda oder die `noda`-CLI mit Claude Code / Codex zu nutzen?**
  Nein. Jede Zeichenflächen-Funktion und jeder `noda`-CLI-Befehl läuft zu 100 % lokal und offline. Ihr Coding-Agent ruft `noda` direkt auf, ganz ohne zusätzliche API-Schlüssel. Die KI in der App (`⇧⌘A`) ist optional und unterstützt DeepSeek, Apple Intelligence, OpenAI-kompatible Endpunkte und lokales Ollama.
- **Wie teile ich Boards mit Teammitgliedern unter Windows oder Linux?**
  Exportieren Sie aus der App oder per `noda export` in standardkonformes `.excalidraw`, SVG, 2×-PNG oder Mermaid.
- **Unterstützt Noda Echtzeit-Multiplayer?**
  Derzeit nicht. Noda ist für Local-First-Einzelarbeit und Git-basierte Workflows gebaut. Wenn Live-Multiplayer im Browser Ihre oberste Priorität ist, kombinieren Sie Noda mit Excalidraw Web (über den `.excalidraw`-Export) oder Miro.

</details>

<details>
<summary><b>Vollständige Tastaturkürzel</b></summary>

| Kategorie | Tastaturkürzel | Aktion |
| :--- | :--- | :--- |
| **Navigation** | `Space + Drag` / Zwei-Finger-Scrollen | Unendliche Zeichenfläche verschieben |
| | `⌘0` / `⌘1` | Zoom zurücksetzen / Auf Ansicht anpassen |
| | `⌘T` | Neue Seite in der Arbeitsmappe |
| **Werkzeuge** | `V` / `H` | Auswahl- / Hand-Werkzeug |
| | `R` / `U` / `O` / `D` / `B` | Rechteck / Abgerundete Karte / Ellipse / Raute / Datenbank |
| | `A` / `L` / `P` / `T` | Pfeil / Linie / Freihand / Text |
| | `N` / `M` / `G` / `F` | Haftnotiz / Mindmap / Tabelle / Rahmen |
| **Mindmap & Tabelle** | `Tab` / `⌘↩` | Unter- / Geschwisterknoten hinzufügen (oder durch Tabellenzellen navigieren) |
| **Produktivität** | `⌘F` | Volltextsuche (`#tag`, `@role`, Pinyin) |
| | `⌘K` | Befehlspalette im Spotlight-Stil |
| | `⇧⌘O` | Visuelle Galerie & Ordner |
| | `⇧⌘A` / `⇧⌘M` | AI & Skills Studio / Mermaid Studio |
| **Export** | `⇧⌘C` | 2×-Retina-PNG in die Zwischenablage kopieren |
| | `⌘,` | Einstellungen |

</details>

---

## Danksagungen & Lizenz

Geteilt mit der [LINUX DO](https://linux.do/)-Community.

Noda wurde in reinem Swift ohne Drittanbieter-Abhängigkeiten entwickelt und ist inspiriert von sowie interoperabel mit diesen großartigen Open-Source-Projekten:

- [Excalidraw](https://github.com/excalidraw/excalidraw) & [Rough.js](https://github.com/rough-stuff/rough) — handgezeichnete Ästhetik & bidirektionale `.excalidraw`-Formatunterstützung
- [Draw.io (diagrams.net)](https://github.com/jgraph/drawio) — architektonische Präzision, orthogonale Verbinder & mehrseitige Arbeitsmappen
- [tldraw](https://github.com/tldraw/tldraw) — flüssige Interaktion auf der unendlichen Zeichenfläche & Local-First-Philosophie
- [Mermaid](https://github.com/mermaid-js/mermaid) — Workflows für Text-zu-Diagramm & Diagramm-zu-Text
- [Homebrew](https://github.com/Homebrew/brew) — mühelose Installation auf macOS

Issues und Pull Requests sind willkommen. Lizenziert unter der [MIT-Lizenz](LICENSE).

<div align="center">
  <br />
  <a href="https://t.me/noda_mac">
    <img src="docs/assets/telegram-qr.png" width="156" height="156" alt="Noda Telegram-Gruppe beitreten" />
  </a>
  <br />
  <sub>Scannen oder klicken, um der <a href="https://t.me/noda_mac">Noda Telegram-Gruppe (t.me/noda_mac)</a> beizutreten</sub>
  <br /><br />
  <sub>Mit Swift für macOS entwickelt · Gemacht für Menschen und KI-Coding-Agents</sub>
</div>