<div align="center">

<img src="docs/assets/icon.png" width="104" height="104" alt="Noda App-Symbol" />

# Noda

### Leichtgewichtiges, natives macOS-Endlos-Whiteboard in reinem Swift — ohne Abhängigkeiten, ohne Electron, lokal-first und mit AI-Agent-Unterstützung

*Handgezeichnete Wärme von Excalidraw × Architekturpräzision von Draw.io · ca. 5 MB leicht · Integrierte `noda` CLI &amp; Claude Code / Codex Skill*

<p>
  <a href="https://woodui.com/noda/"><img src="https://img.shields.io/badge/Website-woodui.com%2Fnoda-4263EB?style=flat-square" alt="Offizielle Website" /></a>
  <a href="https://woodui.com/noda/templates/"><img src="https://img.shields.io/badge/Templates-10%E5%A5%97%E5%85%8D%E8%B4%B9%E6%A8%A1%E6%9D%BF-0EA5E9?style=flat-square" alt="Vorlagenzentrum" /></a>
  <a href="https://github.com/woodti/noda/releases/latest"><img src="https://img.shields.io/github/v/release/woodti/noda?style=flat-square&color=4263EB&label=Release" alt="Neueste Version" /></a>
  <img src="https://img.shields.io/badge/macOS-26%2B%20Apple%20Silicon-111827?style=flat-square&logo=apple&logoColor=white" alt="macOS 26+ Apple Silicon" />
  <img src="https://img.shields.io/badge/Swift-Pure%20Native-F05138?style=flat-square&logo=swift&logoColor=white" alt="Reines Swift" />
  <img src="https://img.shields.io/badge/Apple-Notarized-0CA678?style=flat-square&logo=apple&logoColor=white" alt="Von Apple notarisiert" />
  <a href="LICENSE"><img src="https://img.shields.io/badge/License-MIT-7950F2?style=flat-square" alt="MIT-Lizenz" /></a>
  <a href="https://linux.do/"><img src="https://img.shields.io/badge/LINUX%20DO-%E6%96%B0%E7%9A%84%E7%90%86%E6%83%B3%E5%9E%8B%E7%A4%BE%E5%8C%BA-f8c12c?style=flat-square" alt="LINUX DO" /></a>
  <a href="https://t.me/noda_mac"><img src="https://img.shields.io/badge/Telegram-%E4%BA%A4%E6%B5%81%E7%BE%A4-26A5E4?style=flat-square&logo=telegram&logoColor=white" alt="Telegram-Gruppe" /></a>
  <a href="#community"><img src="https://img.shields.io/badge/WeChat-%E5%BE%AE%E4%BF%A1%E4%BA%A4%E6%B5%81%E7%BE%A4-07C160?style=flat-square&logo=wechat&logoColor=white" alt="WeChat-Gruppe" /></a>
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
  <a href="#双风格与主题工作室">Dual-Style-Engine</a> ·
  <a href="#丝滑创作思维导图表格与排版">Mindmaps &amp; Tabellen</a> ·
  <a href="#为什么选择诺达画板">Vergleich</a> ·
  <a href="#安装与使用">Installation</a> ·
  <a href="#community">WeChat- / TG-Community</a> ·
  <a href="https://woodui.com/noda/docs/cli-and-agent-skill/">CLI-Dokumentation</a>
</p>

<br />

<img src="docs/assets/hero-showcase.gif" alt="Noda Live-Demo: Dual-Style-Umschaltung, technischer Bauplan, Mindmaps und interaktive Tabellen" width="100%" />

</div>

---

> **Ein natives, leichtgewichtiges macOS-Endlos-Whiteboard- und Architekturdiagramm-Tool in reinem Swift ohne Drittanbieter-Abhängigkeiten, ohne Electron und lokal-first (MIT-Open-Source, dauerhaft kostenlos).**
> Vereint die **handgezeichnete Ästhetik von Excalidraw** mit der **präzisen Architekturdarstellung von Draw.io** und bietet Mindmaps mit mehreren Layouts, bearbeitbare Tabellen, eine lokale Ordnergalerie sowie Pinyin-Suche im Millisekundenbereich. Unterstützt zudem nativ **AI Agents** (integrierte `noda` CLI und Agent Skill, sodass **Claude Code**, **Codex**, **Cursor** und **OpenCode** direkt Diagramme erstellen, gezielte Patches anwenden und live neu laden können; optional auch mit DeepSeek, Ollama oder Apple Intelligence direkt in der App).
>
> 🌐 **Website**: [woodui.com/noda](https://woodui.com/noda/) · 🧩 **Kostenlose Vorlagen**: [10 Open-Source-Vorlagen](https://woodui.com/noda/templates/) · 📖 **CLI-Doku**: [CLI- & Agent-Skill-Leitfaden](https://woodui.com/noda/docs/cli-and-agent-skill/)

---

## Nutzung mit Claude Code & Codex

In 30 Sekunden erstellt, bearbeitet und exportiert dein KI-Programmierassistent Diagramme direkt in Noda:

### 1. Noda und die `noda` CLI installieren

```bash
brew install --cask woodti/tap/noda
```

*(Bei manueller Installation per DMG fügst du die integrierte CLI mit `ln -sf /Applications/Noda.app/Contents/Helpers/noda /opt/homebrew/bin/noda` zum PATH hinzu.)*

### 2. Offizielles Plugin oder Agent Skill installieren

| Tool | Installationsbefehl |
| :--- | :--- |
| **Claude Code** (Offizielles Plugin) | `/plugin install noda --marketplace woodti/noda` |
| **Codex / Cursor / OpenCode / Claude Code** | `npx skills add woodti/noda` |

### 3. Direkt im Chat zeichnen lassen

- „Analysiere die Service-Aufrufkette dieses Repos, zeichne im Blueprint-Stil ein Systemarchitekturdiagramm in Noda und öffne es.“
- „Lies das Board ‚Order Service Architecture‘ in Noda, ergänze einen Redis-Cache und eine Kafka-Dead-Letter-Queue, ohne das bestehende Layout zu verändern.“
- „Erstelle aus `docs/rfc-auth.md` eine Seite als Mindmap und eine zweite Seite als SLA-Vergleichstabelle.“
- „Exportiere dieses Architekturdiagramm als 2×-HD-PNG nach `./docs/architecture.png` für den PR.“

### Live-Hot-Reload + Einzel-Schritt-Rückgängig (`⌘Z`)

Wenn Claude Code oder Codex ein aktuell in **Noda.app** geöffnetes Board per `noda patch` bearbeitet, lädt die Zeichenfläche **automatisch per Hot-Reload** bei gleichbleibendem Bildausschnitt neu und legt einen Undo-Snapshot an — mit `⌘Z` lässt sich die Änderung sofort rückgängig machen, oder du passt das Layout direkt manuell an.

<details>
<summary><b>Häufige Befehle der <code>noda</code> CLI einblenden</b></summary>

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

## Dual-Style & Theme-Studio

Ein einziges Diagramm eignet sich sowohl fürs Brainstorming als auch direkt für technische Reviews. Unten wechselst du mit einem Klick zwischen **Excalidraw-Handzeichnungsstil** und **präzisem Draw.io-Architekturstil**, kombiniert mit **7 kuratierten Canvas-Themes** (Warmes Papier, Reines Weiß, Augenschonendes Mint, Himmelblau, Technischer Bauplan, Tiefschwarzer Weltraum, Systemstandard) und **5 Endlos-Hintergründen** (Punktraster, Ingenieurraster, 30°-Isometrieraster, Linien, Vollton).

<table>
  <tr>
    <td align="center" width="50%">
      <img src="docs/assets/style-sketchy.png" alt="Excalidraw-Handzeichnungsstil + Punktraster Warmes Papier" />
      <br />
      <sub><b>Handgezeichnet · Warmes Papier</b> — Ideen locker und ausdrucksstark skizzieren</sub>
    </td>
    <td align="center" width="50%">
      <img src="docs/assets/style-blueprint.png" alt="Präziser Draw.io-Architekturstil + Bauplan-Theme" />
      <br />
      <sub><b>Architektur · Bauplan</b> — Scharfe Vektoren und orthogonale Linien, direkt präsentationsfertig</sub>
    </td>
  </tr>
</table>

- **Mehrseitige Arbeitsmappen (`⌘T`)**: Organisiere mehrere Zeichenflächen wie „Systemarchitektur“, „Mindmap“ und „Release-Plan“ in einem einzigen Board.
- **Intelligente Anker-Verbindungen**: Ziehe direkt vom Rand eines Knotens einrastende Pfeile heraus, die beim Verschieben automatisch neu geroutet werden — geschwungen, gerade oder 90°-orthogonal.

---

## Flüssiges Arbeiten: Mindmaps, Tabellen & Typografie

Mehr als Kästchen und Pfeile — Noda vereint die drei wichtigsten Werkzeuge für Entwickler und Produktmanager (**Architekturdiagramme, Mindmaps und Datentabellen**) auf einer endlosen Zeichenfläche mit vollständiger Tastaturbedienung.

<div align="center">
  <img src="docs/assets/canvas-workflow.gif" alt="Demo von schwebender Typografieleiste, Eigenschaften-Inspektor und drei automatischen Mindmap-Layouts" width="100%" />
</div>

<br />

- **Native interaktive Mindmaps (`M`)**: `Tab` für Unterknoten, `⌘↩` für Geschwisterknoten, Ein-Klick-Wechsel zwischen **Ausgewogen / Nach rechts / Organigramm nach unten**, inklusive einklappbarer Zweige (`+N`-Badge) sowie Import/Export von Markdown-Gliederungen.
- **Bearbeitbare strukturierte Tabellen (`G`)**: Doppelklick in jede Zelle für rahmenloses Direktbearbeiten, `Tab` / `⇧Tab` zum Wechseln der Zellen, Spaltenbreite per Ziehen anpassen oder beliebige **Markdown-Tabellen** per `⌘V` direkt als interaktive Tabelle einfügen.
- **Schwebende Liquid-Glass-Typografie**: Textfelder direkt aufziehen oder Formen per Doppelklick beschriften; bei Auswahl erscheint eine macOS-26-Liquid-Glass-Formatierungsleiste, und durch Ziehen der Ecken reiner Textfelder lässt sich die Schriftgröße direkt skalieren.

---

## Lokale Galerie, Pinyin-Sofortsuche & Integriertes AI-Studio

Alle Boards werden als offenes JSON mit `schemaVersion` unter `~/Documents/Noda/` gespeichert und lassen sich jederzeit per Finder, Git oder iCloud verwalten und sichern.

<div align="center">
  <img src="docs/assets/ai-search-gallery.gif" alt="Galerie-Ordner, Pinyin-Anfangsbuchstabensuche, AI & Skills Studio, bidirektionale Mermaid-Bearbeitung und ⌘K-Befehlspalette" width="100%" />
</div>

<br />

- **Visuelle Galerie & lokale Ordner (`⇧⌘O`)**: Live-Vorschaubilder mit 1:1-Abbildung echter verschachtelter Ordner, inklusive Anheften, Verschieben und Duplizieren.
- **Full-Stack-Pinyin-Suche in Millisekunden (`⌘F`) & System-Spotlight**: Unterstützt vollständiges Pinyin und Anfangsbuchstaben (`jg` findet sofort „架构“), Filter nach `#Tag` und `@Rolle`, boardübergreifende Volltextsuche sowie automatische CoreSpotlight-Synchronisation beim Speichern.
- **Integriertes AI & Skills Studio (`⇧⌘A`)**: Unterstützt DeepSeek (manueller API-Key oder aus `~/.env`), lokales Apple Intelligence, beliebige OpenAI-kompatible Endpunkte sowie lokales Ollama — erweiterbar mit 8 integrierten und eigenen `SKILL.md`-Skills.
- **Offene Formate ohne Lock-in**: Bidirektionales **Mermaid-Studio (`⇧⌘M`)**, natives Lesen und Schreiben von `.excalidraw`, Vektor-**SVG** sowie **2×-HD-PNG** (Ein-Klick-Kopie per `⇧⌘C`).
- **8 native Oberflächensprachen**: Vereinfachtes Chinesisch, Traditionelles Chinesisch, Englisch, Japanisch, Koreanisch, Deutsch, Spanisch und Französisch.

---

## Warum Noda wählen

| Funktion | Noda | Excalidraw | Draw.io | Obsidian Canvas | Apple Freeform |
| :--- | :---: | :---: | :---: | :---: | :---: |
| **Claude Code & Codex CLI + Agent Skill** | ✅ Integriert + Hot-Reload | ❌ | ❌ | Manuelles JSON-Editieren | ❌ |
| **Rein native macOS-Performance (ohne Electron)** | ✅ Reines natives Swift | ❌ Web / PWA | ❌ Electron / Web | ❌ Electron | ✅ Nativ |
| **Handgezeichnet ↔ Architektur per Klick** | ✅ Dual-Engine | Nur Skizze | Nur Architektur | Karten-Verbindungen | ❌ |
| **Native Mindmaps (Multi-Layout) & Tabellen** | ✅ Tief integriert | ❌ | Teilweise | Markdown-Karten | ❌ |
| **Echte lokale Ordner + Vorschaubild-Galerie** | ✅ Lokal-first | Manuelle Verwaltung | Manuelle Verwaltung | ✅ Lokaler Vault | Nur iCloud |
| **Chinesische Pinyin-Volltextsuche + Spotlight** | ✅ Boardübergreifend in ms | ❌ | ❌ | Vault-Suche | Basissuche |
| **Bidirektionales Mermaid & Excalidraw** | ✅ Beides unterstützt | Nur Einweg-Import | Teilweise | Plugin erforderlich | ❌ |
| **Open Source & dauerhaft kostenlos** | ✅ MIT-Open-Source | ✅ MIT | ✅ Apache-2.0 | Kostenlos (Closed Source) | Kostenlos (Closed Source) |

> Vollständige Vergleichsartikel: [Mac-Whiteboard- und Diagramm-Tools 2026 im Vergleich (inkl. Miro / Canva Whiteboard)](https://woodui.com/noda/blog/best-macos-whiteboard-diagram-tools-comparison/) · [Obsidian Canvas vs. Noda](https://woodui.com/noda/blog/obsidian-canvas-vs-noda/)

---

## Installation & Verwendung

> **Systemanforderungen**: macOS 26.0+ · Apple Silicon (M-Serie) · Signiert und notarisiert mit Apple Developer ID

### Option 1: Installation via Homebrew (empfohlen — installiert App & `noda` CLI)

```bash
brew install --cask woodti/tap/noda
```

### Option 2: Notarisiertes DMG direkt herunterladen

Lade `Noda-x.y.z-arm64.dmg` von der [offiziellen Download-Seite](https://woodui.com/noda/download/) oder den [GitHub Releases](https://github.com/woodti/noda/releases/latest) herunter und ziehe die App in **Programme (Applications)**. Über Spotlight lässt sie sich direkt mit `noda` oder `诺达画板` starten. Um die integrierte CLI dem PATH hinzuzufügen:

```bash
ln -sf /Applications/Noda.app/Contents/Helpers/noda /opt/homebrew/bin/noda
```

### Option 3: Aus dem Quellcode kompilieren

```bash
git clone https://github.com/woodti/noda.git
cd noda
./scripts/build-app.sh
open dist/Noda.app
```

---

## Häufige Fragen & Tastenkürzel

<details>
<summary><b>Häufig gestellte Fragen (FAQ)</b></summary>

- **Benötigt Claude Code / Codex für den Aufruf von `noda` einen zusätzlichen KI-API-Key?**
  Nein. Die `noda` CLI läuft vollständig lokal und offline und wird direkt von deinem Coding-Agenten aufgerufen, ohne auf App-interne API-Keys angewiesen zu sein. Das integrierte AI-Studio (`⇧⌘A`) ist optional.
- **Wie teile ich fertige Diagramme mit Kolleginnen und Kollegen unter Windows oder Linux?**
  Exportiere Standard-`.excalidraw`-Dateien, Vektor-SVG, 2×-PNG oder Mermaid-Code direkt in der App oder über `noda export`.
- **Wird Echtzeit-Mehrbenutzer-Kollaboration im Browser unterstützt?**
  Der Fokus liegt derzeit auf Lokal-first-Workflows und Git-basierter Dateizusammenarbeit. Bei starkem Bedarf an Echtzeit-Kollaboration empfiehlt sich der `.excalidraw`-Export in die Web-Version oder Miro.

</details>

<details>
<summary><b>Vollständige Übersicht der Tastenkürzel</b></summary>

| Kategorie | Tastenkürzel | Funktion |
| :--- | :--- | :--- |
| **Canvas-Navigation** | `Space + Ziehen` / Zwei-Finger-Scrollen | Endlose Zeichenfläche verschieben |
| | `⌘0` / `⌘1` | Zoom zurücksetzen / Gesamten Inhalt einpassen |
| | `⌘T` | Neue Canvas-Seite erstellen |
| **Kernwerkzeuge** | `V` / `H` | Auswahlwerkzeug / Handwerkzeug |
| | `R` / `U` / `O` / `D` / `B` | Rechteck / Abgerundete Karte / Ellipse / Raute / Datenbank |
| | `A` / `L` / `P` / `T` | Pfeilverbindung / Linie / Freihandstift / Textfeld |
| | `N` / `M` / `G` / `F` | Haftnotiz / Mindmap / Bearbeitbare Tabelle / Gruppenrahmen |
| **Mindmaps & Tabellen** | `Tab` / `⌘↩` | Unterknoten / Geschwisterknoten (in Tabellen: Zellenwechsel) |
| **Suche & Produktivität** | `⌘F` | Full-Stack-Suche in Millisekunden (Pinyin, `#Tag`, `@Rolle`) |
| | `⌘K` | Befehlspalette im Spotlight-Stil |
| | `⇧⌘O` | Galerie- und Ordnerübersicht öffnen |
| | `⇧⌘A` / `⇧⌘M` | AI & Skills Studio / Bidirektionales Mermaid-Studio öffnen |
| **Teilen & Export** | `⇧⌘C` | 2×-HD-PNG in die Zwischenablage kopieren |
| | `⌘,` | App-Einstellungen öffnen |

</details>

---

## Danksagung & Community

Dieses Projekt wird auf [LINUX DO](https://linux.do/) geteilt — einer aufrichtigen, freundlichen, solidarischen und professionellen Tech-Community.

Noda wurde nativ in reinem Swift ohne Drittanbieter-Abhängigkeiten entwickelt und von folgenden herausragenden Open-Source-Projekten inspiriert und unterstützt:

- [Excalidraw](https://github.com/excalidraw/excalidraw) & [Rough.js](https://github.com/rough-stuff/rough) — Handgezeichnete Linienästhetik und bidirektionales Lesen/Schreiben von `.excalidraw`
- [Draw.io (diagrams.net)](https://github.com/jgraph/drawio) — Präziser Architektur-Vektorstil, orthogonale Verbindungen und mehrseitige Arbeitsmappen
- [tldraw](https://github.com/tldraw/tldraw) — Flüssige Interaktion auf endloser Zeichenfläche und Lokal-first-Philosophie
- [Mermaid](https://github.com/mermaid-js/mermaid) — Bidirektionale Text-↔-Canvas-Konvertierung für Flussdiagramme und Mindmaps
- [Homebrew](https://github.com/Homebrew/brew) — Mühelose Ein-Befehl-Installation unter macOS

Tritt gerne der **Noda WeChat-Community** oder der [Telegram-Gruppe](https://t.me/noda_mac) bei und eröffne jederzeit ein [Issue](https://github.com/woodti/noda/issues) oder einen Pull Request. Veröffentlicht unter der [MIT-Lizenz](LICENSE).

<a id="community"></a>

<div align="center">
  <br />
  <table>
    <tr>
      <td align="center" width="220">
        <img src="docs/assets/wechat-qr.png" width="160" alt="QR-Code zum Beitreten der Noda WeChat-Gruppe" />
        <br />
        <sub><b>Noda WeChat-Community</b><br />Mit WeChat scannen (bei abgelaufenem Code bitte ein Issue erstellen)</sub>
      </td>
      <td align="center" width="220">
        <a href="https://t.me/noda_mac">
          <img src="docs/assets/telegram-qr.png" width="160" height="160" alt="QR-Code zum Beitreten der Noda Telegram-Gruppe" />
        </a>
        <br />
        <sub><b>Telegram-Gruppe</b><br /><a href="https://t.me/noda_mac">t.me/noda_mac</a></sub>
      </td>
    </tr>
  </table>
  <br />
  <sub>Nativ in Swift für macOS entwickelt · Gemeinsam mit KI-Programmierwerkzeugen zeichnen</sub>
</div>
