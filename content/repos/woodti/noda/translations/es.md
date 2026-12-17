<div align="center">

<img src="docs/assets/icon.png" width="104" height="104" alt="Icono de la app Noda" />

# Noda

### Deja que Claude Code y Codex dibujen diagramas de arquitectura — y luego refínalos de forma nativa en macOS.

*Calidez de boceto al estilo Excalidraw × precisión arquitectónica al estilo Draw.io · CLI `noda` y Agent Skill integrados · Swift puro, sin Electron*

<p>
  <a href="https://woodui.com/noda/en/"><img src="https://img.shields.io/badge/Website-woodui.com%2Fnoda-4263EB?style=flat-square" alt="Sitio web oficial" /></a>
  <a href="https://woodui.com/noda/en/templates/"><img src="https://img.shields.io/badge/Templates-10%20Free%20Boards-0EA5E9?style=flat-square" alt="Centro de plantillas" /></a>
  <a href="https://github.com/woodti/noda/releases/latest"><img src="https://img.shields.io/github/v/release/woodti/noda?style=flat-square&color=4263EB&label=Release" alt="Último lanzamiento" /></a>
  <img src="https://img.shields.io/badge/macOS-26%2B%20Apple%20Silicon-111827?style=flat-square&logo=apple&logoColor=white" alt="macOS 26+ Apple Silicon" />
  <img src="https://img.shields.io/badge/Swift-Pure%20Native-F05138?style=flat-square&logo=swift&logoColor=white" alt="Swift puro" />
  <img src="https://img.shields.io/badge/Apple-Notarized-0CA678?style=flat-square&logo=apple&logoColor=white" alt="Notarizado por Apple" />
  <a href="LICENSE"><img src="https://img.shields.io/badge/License-MIT-7950F2?style=flat-square" alt="Licencia MIT" /></a>
  <a href="https://linux.do/"><img src="https://img.shields.io/badge/LINUX%20DO-Community-f8c12c?style=flat-square" alt="LINUX DO" /></a>
  <a href="https://t.me/noda_mac"><img src="https://img.shields.io/badge/Telegram-Community-26A5E4?style=flat-square&logo=telegram&logoColor=white" alt="Grupo de Telegram" /></a>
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
  <a href="#two-visual-engines">Estilos duales</a> ·
  <a href="#mind-maps-tables--fluid-editing">Mapas mentales y tablas</a> ·
  <a href="#why-noda">Comparativa</a> ·
  <a href="#installation">Instalación</a> ·
  <a href="https://woodui.com/noda/en/docs/cli-and-agent-skill/">Docs de la CLI</a>
</p>

<br />

<img src="docs/assets/hero-showcase.gif" alt="Demo de la pizarra nativa de Noda para macOS: estilos Boceto y Engineering Blueprint, diagramas de arquitectura, mapas mentales y tablas interactivas" width="100%" />

</div>

---

> **Deja de conformarte con arte ASCII estático o bloques Mermaid desechables en el chat de la terminal.**
> **Noda** es una **app de pizarra y diagramación para macOS en Swift puro** con enfoque local-first (sin Electron, sin dependencias de terceros, código abierto MIT) que incluye la **CLI `noda`** y un **Agent Skill**. Deja que **Claude Code**, **Codex**, **Cursor** u **OpenCode** analicen tu código y creen o apliquen parches precisos a diagramas `.noda` reales — mientras arrastras el diseño, alternas entre los estilos Sketchy ↔ Engineering Blueprint y exportas PNG/SVG Retina 2× a 120 Hz.
>
> 🌐 **Sitio web**: [woodui.com/noda/en](https://woodui.com/noda/en/) · 🧩 **Plantillas gratuitas**: [Centro de plantillas](https://woodui.com/noda/en/templates/) · 📖 **Guía de la CLI**: [Docs de CLI y Agent Skill](https://woodui.com/noda/en/docs/cli-and-agent-skill/)

---

## Uso con Claude Code y Codex

Haz que los agentes de programación con IA dibujen directamente en tu lienzo nativo de macOS en 30 segundos:

### 1. Instala Noda y la CLI `noda`

```bash
brew install --cask woodti/tap/noda
```

*(¿Lo instalaste desde el DMG? Expón la CLI incluida con `ln -sf /Applications/Noda.app/Contents/Helpers/noda /opt/homebrew/bin/noda`.)*

### 2. Añade el plugin oficial o el Agent Skill

| Herramienta | Comando de instalación |
| :--- | :--- |
| **Claude Code** (plugin oficial) | `/plugin install noda --marketplace woodti/noda` |
| **Codex / Cursor / OpenCode / Claude Code** | `npx skills add woodti/noda` |

### 3. Pide a tu agente de programación que dibuje

- *«Analiza este repositorio y dibuja la arquitectura de servicios en Noda con el estilo blueprint.»*
- *«Lee el tablero `Order Service` en Noda, añade una caché Redis y una DLQ de Kafka sin mover los nodos existentes, y ábrelo.»*
- *«Convierte `docs/rfc-auth.md` en un mapa mental equilibrado y una tabla comparativa de SLA en una segunda página.»*
- *«Exporta `Order Service` como PNG 2× a `./docs/architecture.png` para el PR.»*

### Recarga del lienzo en vivo + Deshacer en un paso con `⌘Z`

Cuando un agente ejecuta `noda patch` o `noda mermaid` sobre un tablero abierto en **Noda.app**, el lienzo **se recarga en caliente en el mismo lugar**, conservando tu vista y guardando una instantánea de deshacer: pulsa `⌘Z` en cualquier momento para revertir una edición del agente, o sigue afinando el diseño a mano.

<details>
<summary><b>Echa un vistazo a los comandos de la CLI <code>noda</code> que usa tu agente</b></summary>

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

## Dos motores visuales

Alterna exactamente el mismo diagrama entre la **calidez dibujada a mano al estilo Excalidraw** (para lluvia de ideas y RFC) y la **precisión arquitectónica nítida al estilo Draw.io** (para documentos de diseño y revisiones) con un clic. Incluye **7 temas seleccionados** (*Warm Paper, Pure White, Sage, Mist, Blueprint, Midnight, Adaptive*) y **5 fondos de cuadrícula infinita**.

<table>
  <tr>
    <td align="center" width="50%">
      <img src="docs/assets/style-sketchy.png" alt="Estilo Sketchy de Noda sobre Warm Paper" />
      <br />
      <sub><b>Sketchy · Warm Paper</b> — claridad cercana dibujada a mano para explorar ideas</sub>
    </td>
    <td align="center" width="50%">
      <img src="docs/assets/style-blueprint.png" alt="Estilo Architectural de Noda sobre Engineering Blueprint" />
      <br />
      <sub><b>Architectural · Blueprint</b> — vectores nítidos &amp; enrutamiento ortogonal listos para revisiones</sub>
    </td>
  </tr>
</table>

- **Libros multipágina (`⌘T`)**: Mantén la arquitectura general, los flujos de solicitudes, los mapas mentales y las tablas de SLA juntos dentro de un único documento `.noda`.
- **Conectores con anclaje inteligente**: Arrastra desde cualquier puerto de borde para acoplar conectores; al mover nodos, las flechas curvas, rectas u ortogonales a 90° se redirigen automáticamente.

---

## Mapas mentales, tablas y edición fluida

Más allá de cajas y flechas: Noda reúne los tres recursos visuales más frecuentes en ingeniería (**diagramas de arquitectura, mapas mentales y tablas estructuradas**) sobre un único lienzo nativo infinito.

<div align="center">
  <img src="docs/assets/canvas-workflow.gif" alt="Barra flotante de tipografía Liquid Glass de Noda, Inspector y mapas mentales con múltiples diseños" width="100%" />
</div>

<br />

- **Mapas mentales interactivos nativos (`M`)**: Pulsa `Tab` para nodos hijos y `⌘↩` para nodos hermanos; alterna entre los diseños automáticos **Equilibrado / Árbol derecho / Organigrama descendente**, contrae ramas (insignia `+N`) e importa/exporta esquemas Markdown.
- **Tablas estructuradas editables (`G`)**: Haz doble clic en las celdas para editarlas directamente, navega con `Tab` / `⇧Tab`, arrastra los divisores de columna, pega cualquier **tabla Markdown** (`⌘V`) directamente en el lienzo y expórtala de vuelta a Markdown.
- **Tipografía Liquid Glass**: Arrastra cuadros de texto directamente o haz doble clic en cualquier forma; una barra flotante Liquid Glass de macOS 26 ofrece control inmediato de tamaño, grosor, familia, alineación y color de fuente.

---

## Galería local, búsqueda instantánea y estudio de IA integrado

Todo se guarda como archivos JSON locales portátiles y versionables en `~/Documents/Noda/`, listos para Finder, Git o iCloud sin ataduras a la nube.

<div align="center">
  <img src="docs/assets/ai-search-gallery.gif" alt="Galería visual de Noda, carpetas reales, búsqueda instantánea, AI & Skills Studio, Mermaid Studio y paleta de comandos" width="100%" />
</div>

<br />

- **Galería visual y carpetas reales (`⇧⌘O`)**: Galería de miniaturas en vivo mapeada 1:1 con carpetas anidadas reales en disco, con fijado, duplicación y filtrado instantáneo por carpeta.
- **Búsqueda de texto completo en menos de un milisegundo (`⌘F`) y macOS Spotlight**: Busca en todos los tableros y páginas por texto, `#tag`, `@role` o iniciales de Pinyin chino, además de indexación automática en macOS CoreSpotlight.
- **AI & Skills Studio integrado (`⇧⌘A`)**: Genera diagramas, mapas mentales, tablas o parches precisos dentro de la app usando **DeepSeek**, **Apple Intelligence**, cualquier **endpoint compatible con OpenAI** o **Ollama** local, guiado por prompts `SKILL.md` combinables.
- **Formatos abiertos, sin ataduras**: **Mermaid Studio bidireccional (`⇧⌘M`)**, importación/exportación nativa de `.excalidraw`, **SVG** vectorial y **PNG Retina 2×** (`⇧⌘C` copia directamente al portapapeles).
- **8 idiomas nativos de interfaz**: English, 简体中文, 繁體中文, 日本語, 한국어, Deutsch, Español y Français.

---

## Por qué Noda

| Capacidad | Noda | Excalidraw | Draw.io | Obsidian Canvas | Apple Freeform |
| :--- | :---: | :---: | :---: | :---: | :---: |
| **CLI para Claude Code y Codex + Agent Skill** | ✅ Integrado + recarga en vivo | ❌ | ❌ | JSON manual | ❌ |
| **macOS nativo en Swift puro (sin Electron)** | ✅ Swift puro | ❌ Web / PWA | ❌ Electron / Web | ❌ Electron | ✅ Nativo |
| **Cambio Sketchy ↔ Architectural en un clic** | ✅ Doble motor | Solo Sketchy | Solo Architectural | Tarjetas de notas | ❌ |
| **Mapas mentales multidiseño y tablas nativas** | ✅ De primera clase | ❌ | Parcial | Tarjetas Markdown | ❌ |
| **Carpetas locales reales + Galería visual** | ✅ Local-First | Archivos manuales | Archivos manuales | ✅ Bóveda local | Solo iCloud |
| **Ida y vuelta con Mermaid y `.excalidraw`** | ✅ Bidireccional | Solo importación | Parcial | Mediante plugins | ❌ |
| **Código abierto y gratis para siempre** | ✅ MIT | ✅ MIT | ✅ Apache-2.0 | Código cerrado | Código cerrado |

> Lee las guías completas: [Comparativa de pizarras para macOS 2026 (incl. Miro y Canva)](https://woodui.com/noda/en/blog/best-macos-whiteboard-diagram-tools-comparison/) · [Obsidian Canvas vs Noda](https://woodui.com/noda/en/blog/obsidian-canvas-vs-noda/)

---

## Instalación

> **Requisitos**: macOS 26.0+ · Apple Silicon (serie M) · Firmado con Apple Developer ID y notarizado

### Opción 1: Homebrew (Recomendada — instala tanto `Noda.app` como la CLI `noda`)

```bash
brew install --cask woodti/tap/noda
```

### Opción 2: DMG firmado y notarizado

Descarga `Noda-x.y.z-arm64.dmg` desde [GitHub Releases](https://github.com/woodti/noda/releases/latest) o [woodui.com/noda/en/download](https://woodui.com/noda/en/download/). Arrastra **Noda.app** a **Aplicaciones**. Para añadir la CLI a `$PATH`:

```bash
ln -sf /Applications/Noda.app/Contents/Helpers/noda /opt/homebrew/bin/noda
```

### Opción 3: Compilar desde el código fuente

```bash
git clone https://github.com/woodti/noda.git
cd noda
./scripts/build-app.sh
open dist/Noda.app
```

---

## Preguntas frecuentes y atajos de teclado

<details>
<summary><b>Preguntas frecuentes</b></summary>

- **¿Necesito una clave API para usar Noda o la CLI `noda` con Claude Code / Codex?**
  No. Todas las funciones del lienzo y todos los comandos de la CLI `noda` se ejecutan 100 % localmente y sin conexión. Tu agente de programación invoca `noda` directamente sin claves API adicionales. La IA integrada en la app (`⇧⌘A`) es opcional y admite DeepSeek, Apple Intelligence, endpoints compatibles con OpenAI y Ollama local.
- **¿Cómo comparto tableros con compañeros que usan Windows o Linux?**
  Exporta a `.excalidraw` estándar, SVG, PNG 2× o Mermaid desde la app o mediante `noda export`.
- **¿Noda admite colaboración multijugador en tiempo real?**
  Por ahora no. Noda está diseñado para flujos de trabajo individuales local-first y basados en Git. Si la colaboración en vivo desde el navegador es tu máxima prioridad, combina Noda con Excalidraw web (mediante la exportación `.excalidraw`) o Miro.

</details>

<details>
<summary><b>Atajos de teclado completos</b></summary>

| Categoría | Atajo | Acción |
| :--- | :--- | :--- |
| **Navegación** | `Space + Drag` / Desplazamiento con dos dedos | Desplazar lienzo infinito |
| | `⌘0` / `⌘1` | Restablecer zoom / Ajustar a la vista |
| | `⌘T` | Nueva página en el libro |
| **Herramientas** | `V` / `H` | Herramienta Selección / Mano |
| | `R` / `U` / `O` / `D` / `B` | Rectángulo / Tarjeta redondeada / Elipse / Rombo / Base de datos |
| | `A` / `L` / `P` / `T` | Flecha / Línea / Mano alzada / Texto |
| | `N` / `M` / `G` / `F` | Nota adhesiva / Mapa mental / Tabla / Marco |
| **Mapa mental y tabla** | `Tab` / `⌘↩` | Añadir nodo hijo / hermano (o navegar por celdas de tabla) |
| **Productividad** | `⌘F` | Búsqueda de texto completo (`#tag`, `@role`, Pinyin) |
| | `⌘K` | Paleta de comandos estilo Spotlight |
| | `⇧⌘O` | Galería visual y carpetas |
| | `⇧⌘A` / `⇧⌘M` | AI & Skills Studio / Mermaid Studio |
| **Exportación** | `⇧⌘C` | Copiar PNG Retina 2× al portapapeles |
| | `⌘,` | Ajustes |

</details>

---

## Agradecimientos y licencia

Compartido con la comunidad de [LINUX DO](https://linux.do/).

Noda está desarrollado en Swift puro sin dependencias de terceros, inspirado en estos excelentes proyectos de código abierto e interoperable con ellos:

- [Excalidraw](https://github.com/excalidraw/excalidraw) y [Rough.js](https://github.com/rough-stuff/rough) — estética dibujada a mano y compatibilidad bidireccional con el formato `.excalidraw`
- [Draw.io (diagrams.net)](https://github.com/jgraph/drawio) — precisión arquitectónica, conectores ortogonales y libros multipágina
- [tldraw](https://github.com/tldraw/tldraw) — interacción fluida en lienzo infinito y filosofía local-first
- [Mermaid](https://github.com/mermaid-js/mermaid) — flujos de trabajo de texto a diagrama y de diagrama a texto
- [Homebrew](https://github.com/Homebrew/brew) — instalación sencilla en macOS

Los issues y pull requests son bienvenidos. Distribuido bajo la [Licencia MIT](LICENSE).

<div align="center">
  <br />
  <a href="https://t.me/noda_mac">
    <img src="docs/assets/telegram-qr.png" width="156" height="156" alt="Unirse al grupo de Telegram de Noda" />
  </a>
  <br />
  <sub>Escanea o haz clic para unirte al <a href="https://t.me/noda_mac">grupo de Telegram de Noda (t.me/noda_mac)</a></sub>
  <br /><br />
  <sub>Hecho con Swift para macOS · Creado para humanos y agentes de programación con IA</sub>
</div>