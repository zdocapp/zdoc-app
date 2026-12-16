<div align="center">

<img src="docs/assets/icon.png" width="108" height="108" alt="Icono de la app Noda" />

# Noda

**Deja que Claude Code y Codex dibujen diagramas de arquitectura — y luego refínalos de forma nativa en macOS.**

*Estilo boceto de Excalidraw × precisión arquitectónica de Draw.io · CLI `noda` y Agent Skill integrados · 3,5 MB en Swift puro*

<p>
  <a href="https://woodui.com/noda/en/">
    <img src="https://img.shields.io/badge/Website-woodui.com%2Fnoda-4263EB?style=flat-square" alt="Sitio web oficial" />
  </a>
  <a href="https://woodui.com/noda/en/templates/">
    <img src="https://img.shields.io/badge/Templates-Template%20Center-0EA5E9?style=flat-square" alt="Centro de plantillas" />
  </a>
  <a href="https://github.com/woodti/noda/releases/latest">
    <img src="https://img.shields.io/github/v/release/woodti/noda?style=flat-square&color=4263EB&label=Release" alt="Último lanzamiento" />
  </a>
  <img src="https://img.shields.io/badge/macOS-26%2B%20Apple%20Silicon-111827?style=flat-square&logo=apple&logoColor=white" alt="macOS 26+ Apple Silicon" />
  <img src="https://img.shields.io/badge/Swift-Pure%20Native-F05138?style=flat-square&logo=swift&logoColor=white" alt="Swift puro" />
  <img src="https://img.shields.io/badge/Apple-Notarized-0CA678?style=flat-square&logo=apple&logoColor=white" alt="Notarizado por Apple" />
  <a href="LICENSE">
    <img src="https://img.shields.io/badge/License-MIT-7950F2?style=flat-square" alt="Licencia MIT" />
  </a>
  <a href="https://linux.do/">
    <img src="https://img.shields.io/badge/LINUX%20DO-Community-f8c12c?style=flat-square" alt="LINUX DO" />
  </a>
  <a href="https://t.me/noda_mac">
    <img src="https://img.shields.io/badge/Telegram-Community-26A5E4?style=flat-square&logo=telegram&logoColor=white" alt="Grupo de Telegram" />
  </a>
</p>

<p>
  <a href="#use-with-claude-code--codex"><b>Claude Code &amp; Codex</b></a> ·
  <a href="#two-visual-engines"><b>Estilos visuales</b></a> ·
  <a href="#why-noda"><b>Comparativa</b></a> ·
  <a href="#installation"><b>Instalación</b></a> ·
  <a href="https://woodui.com/noda/en/templates/"><b>Plantillas</b></a> ·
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

<img src="docs/assets/hero-showcase.gif" alt="Demo de Noda: estilos Boceto y Blueprint, diagramas de arquitectura, mapas mentales y tablas interactivas" width="100%" />

</div>

---

> **Deja de conformarte con esquemas ASCII estáticos o bloques Mermaid desechables en el chat.**
> Noda ofrece a **Claude Code**, **Codex** y otros agentes de programación una CLI nativa (`noda`) y un Agent Skill para crear, inspeccionar, aplicar parches precisos y exportar diagramas reales — mientras los arrastras, rediriges conexiones, cambias el estilo y los pules en una **app nativa para macOS de 3,5 MB en Swift puro**, sin Electron, con zoom a 120 Hz y archivos `.noda` con enfoque local-first.

---

## Uso con Claude Code y Codex

Haz que los agentes de programación con IA dibujen directamente en Noda en 30 segundos:

### 1. Instala Noda y la CLI `noda`

```bash
brew install --cask woodti/tap/noda
```

*(¿Prefieres un DMG directo? Descárgalo desde [GitHub Releases](https://github.com/woodti/noda/releases/latest) y crea un enlace simbólico de `/Applications/Noda.app/Contents/Helpers/noda` en `/opt/homebrew/bin/noda`.)*

### 2. Añade el Agent Skill

**Claude Code** (marketplace oficial de plugins):
```bash
/plugin install noda --marketplace woodti/noda
```

**Codex / Cursor / OpenCode / Claude Code** (mediante `skills`):
```bash
npx skills add woodti/noda
```

### 3. Pide a tu agente de programación que dibuje

- *«Analiza este repositorio y dibuja la arquitectura de servicios en Noda con el estilo blueprint.»*
- *«Lee el tablero `Order Service` en Noda, añade una caché Redis y una DLQ de Kafka, y ábrelo.»*
- *«Convierte `docs/rfc-auth.md` en un mapa mental equilibrado y una tabla comparativa de SLA en una segunda página.»*
- *«Exporta `Order Service` como PNG 2× a `./docs/architecture.png` para el PR.»*

### Recarga en vivo + Deshacer en un paso con `⌘Z`

Cuando un agente ejecuta `noda patch` o `noda mermaid` sobre un tablero que ya tienes abierto en **Noda.app**, el lienzo **se recarga automáticamente en caliente** y guarda una instantánea de deshacer: pulsa `⌘Z` en cualquier momento para revertir una edición del agente, o sigue afinando el diseño a mano.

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
noda schema   # Full CanvasPatchBatch JSON schema for AI agents
```

</details>

---

## Dos motores visuales

Alterna exactamente el mismo diagrama entre la **calidez dibujada a mano al estilo Excalidraw** (para lluvia de ideas y RFC) y la **precisión arquitectónica nítida al estilo Draw.io** (para documentos de diseño y revisiones) con un solo clic. Incluye **7 temas seleccionados** (*Warm Paper, Pure White, Sage, Mist, Blueprint, Midnight, Adaptive*) y **5 fondos de cuadrícula infinita**.

<table>
  <tr>
    <td align="center" width="50%">
      <img src="docs/assets/style-sketchy.png" alt="Estilo Sketchy sobre Warm Paper" />
      <br />
      <sub><b>Sketchy · Warm Paper</b> — claridad cercana dibujada a mano para explorar ideas</sub>
    </td>
    <td align="center" width="50%">
      <img src="docs/assets/style-blueprint.png" alt="Estilo Architectural sobre Engineering Blueprint" />
      <br />
      <sub><b>Architectural · Blueprint</b> — vectores nítidos y enrutamiento ortogonal listos para revisiones</sub>
    </td>
  </tr>
</table>

- **Libros multipágina (`⌘T`)**: Mantén la arquitectura general, los flujos de solicitudes, los mapas mentales y las tablas de SLA juntos dentro de un único documento `.noda`.
- **Conectores con anclaje inteligente**: Arrastra desde cualquier puerto de borde para acoplar conectores; al mover nodos, las flechas curvas, rectas u ortogonales a 90° se redirigen automáticamente.

---

## Mapas mentales, tablas interactivas y edición fluida

Más allá de cajas y flechas: Noda reúne los tres recursos visuales más frecuentes en ingeniería (**diagramas de arquitectura, mapas mentales y tablas estructuradas**) sobre un único lienzo nativo infinito.

<div align="center">
  <img src="docs/assets/canvas-workflow.gif" alt="Barra flotante de tipografía Liquid Glass, Inspector y mapas mentales con múltiples diseños" width="100%" />
</div>

<br />

- **Mapas mentales interactivos nativos (`M`)**: Pulsa `Tab` para nodos hijos y `⌘↩` para nodos hermanos; alterna entre los diseños automáticos **Equilibrado / Árbol derecho / Organigrama descendente**, contrae ramas (insignia `+N`) e importa/exporta esquemas Markdown.
- **Tablas estructuradas editables (`G`)**: Haz doble clic en las celdas para editarlas directamente, navega con `Tab` / `⇧Tab`, arrastra los divisores de columna, pega cualquier **tabla Markdown** (`⌘V`) directamente en el lienzo y expórtala de vuelta a Markdown.
- **Tipografía Liquid Glass**: Arrastra cuadros de texto directamente o haz doble clic en cualquier forma; una barra flotante Liquid Glass de macOS 26 ofrece control inmediato de tamaño, grosor, familia, alineación y color de fuente.

---

## Galería local, búsqueda instantánea y estudio de IA integrado

Todo se guarda como archivos JSON locales limpios en `~/Documents/Noda/`, fáciles de organizar, versionar con Git o sincronizar con iCloud.

<div align="center">
  <img src="docs/assets/ai-search-gallery.gif" alt="Galería visual, carpetas, búsqueda instantánea, AI & Skills Studio, Mermaid Studio y paleta de comandos" width="100%" />
</div>

<br />

- **Galería visual y carpetas reales (`⇧⌘O`)**: Galería de miniaturas en vivo mapeada 1:1 con carpetas anidadas reales en disco, con fijado, duplicación y filtrado instantáneo por carpeta.
- **Búsqueda de texto completo en menos de un milisegundo (`⌘F`) y macOS Spotlight**: Busca en todos los tableros y páginas por texto, `#tag`, `@role` o iniciales de Pinyin chino, además de indexación automática en macOS Spotlight.
- **AI & Skills Studio integrado (`⇧⌘A`)**: Genera diagramas, mapas mentales, tablas o parches precisos directamente en la app usando **DeepSeek**, **Apple Intelligence**, cualquier **endpoint compatible con OpenAI** o **Ollama** local, guiado por prompts `SKILL.md` combinables.
- **Formatos abiertos, sin ataduras**: **Mermaid Studio bidireccional (`⇧⌘M`)**, importación/exportación nativa de `.excalidraw`, **SVG** vectorial y **PNG Retina 2×** (`⇧⌘C` copia directamente al portapapeles).

---

## Por qué Noda

| Capacidad | Noda | Excalidraw | Draw.io | Apple Freeform |
| :--- | :---: | :---: | :---: | :---: |
| **CLI para Claude Code y Codex + Agent Skill** | ✅ Integrado + recarga en vivo | ❌ | ❌ | ❌ |
| **macOS nativo en Swift puro (sin Electron)** | ✅ ~3,5 MB | ❌ Web / PWA | ❌ Electron / Web | ✅ Nativo |
| **Cambio Sketchy ↔ Architectural en un clic** | ✅ Doble motor | Solo Sketchy | Solo Architectural | ❌ |
| **Mapas mentales multidiseño y tablas nativas** | ✅ De primera clase | ❌ | Parcial | ❌ |
| **Carpetas locales reales + Galería visual** | ✅ Local-First | Archivos manuales | Archivos manuales | Solo iCloud |
| **Ida y vuelta con Mermaid y `.excalidraw`** | ✅ Bidireccional | Solo importación | Parcial | ❌ |
| **Código abierto y gratis para siempre** | ✅ MIT | ✅ MIT | ✅ Apache-2.0 | Cerrado |

---

## Instalación

> **Requisitos**: macOS 26.0+ · Apple Silicon (serie M)

### Opción 1: Homebrew (Recomendada — instala tanto `Noda.app` como la CLI `noda`)

```bash
brew install --cask woodti/tap/noda
```

### Opción 2: DMG firmado y notarizado

Descarga el último `Noda-x.y.z-arm64.dmg` desde [GitHub Releases](https://github.com/woodti/noda/releases/latest) o [woodui.com/noda](https://woodui.com/noda/en/download/). Firmado con Apple Developer ID y notarizado por Apple.

Para exponer la CLI incluida en `$PATH`:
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

### Opcional: Configuración de IA en la app

Todas las funciones de lienzo, CLI, mapas mentales, tablas, galería y exportación funcionan 100 % sin conexión y sin clave API. Si también quieres usar el estudio de IA integrado (`⇧⌘A`), abre Ajustes (`⌘,`) para introducir una clave de DeepSeek, cambiar a **Apple Intelligence**, conectar **Ollama** local o apuntar a cualquier endpoint compatible con OpenAI (o añade `DEEPSEEK_API="sk-..."` en `~/.env`).

---

## Atajos de teclado

<details>
<summary>Desplegar hoja completa de atajos de teclado</summary>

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

- Únete a la [comunidad de Telegram](https://t.me/noda_mac) para compartir diagramas, prompts `SKILL.md` personalizados o comentarios.
- Los issues y pull requests son muy bienvenidos.
- Distribuido bajo la [Licencia MIT](LICENSE).

<div align="center">
  <br />
  <a href="https://t.me/noda_mac">
    <img src="docs/assets/telegram-qr.png" width="160" height="160" alt="Unirse al grupo de Telegram de Noda" />
  </a>
  <br />
  <sub>Escanea o haz clic para unirte al <a href="https://t.me/noda_mac">grupo de Telegram de Noda (t.me/noda_mac)</a></sub>
  <br /><br />
  <sub>Hecho con Swift para macOS · Creado para humanos y agentes de programación con IA</sub>
</div>
