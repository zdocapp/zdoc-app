<div align="center">

<img src="docs/assets/icon.png" width="104" height="104" alt="Icono de la app Noda" />

# Noda

### Pizarra infinita nativa para macOS en Swift puro, sin dependencias, sin Electron, local-first y con soporte para AI Agent

*Calidez artesanal de Excalidraw × precisión arquitectónica de Draw.io · ~5 MB de tamaño ligero · `noda` CLI y Claude Code / Codex Skill integrados*

<p>
  <a href="https://woodui.com/noda/"><img src="https://img.shields.io/badge/Website-woodui.com%2Fnoda-4263EB?style=flat-square" alt="Sitio web oficial" /></a>
  <a href="https://woodui.com/noda/templates/"><img src="https://img.shields.io/badge/Templates-10%E5%A5%97%E5%85%8D%E8%B4%B9%E6%A8%A1%E6%9D%BF-0EA5E9?style=flat-square" alt="Centro de plantillas" /></a>
  <a href="https://github.com/woodti/noda/releases/latest"><img src="https://img.shields.io/github/v/release/woodti/noda?style=flat-square&color=4263EB&label=Release" alt="Última versión" /></a>
  <img src="https://img.shields.io/badge/macOS-26%2B%20Apple%20Silicon-111827?style=flat-square&logo=apple&logoColor=white" alt="macOS 26+ Apple Silicon" />
  <img src="https://img.shields.io/badge/Swift-Pure%20Native-F05138?style=flat-square&logo=swift&logoColor=white" alt="Swift puro" />
  <img src="https://img.shields.io/badge/Apple-Notarized-0CA678?style=flat-square&logo=apple&logoColor=white" alt="Notarizada por Apple" />
  <a href="LICENSE"><img src="https://img.shields.io/badge/License-MIT-7950F2?style=flat-square" alt="Licencia MIT" /></a>
  <a href="https://linux.do/"><img src="https://img.shields.io/badge/LINUX%20DO-%E6%96%B0%E7%9A%84%E7%90%86%E6%83%B3%E5%9E%8B%E7%A4%BE%E5%8C%BA-f8c12c?style=flat-square" alt="LINUX DO" /></a>
  <a href="https://t.me/noda_mac"><img src="https://img.shields.io/badge/Telegram-%E4%BA%A4%E6%B5%81%E7%BE%A4-26A5E4?style=flat-square&logo=telegram&logoColor=white" alt="Grupo de Telegram" /></a>
  <a href="#community"><img src="https://img.shields.io/badge/WeChat-%E5%BE%AE%E4%BF%A1%E4%BA%A4%E6%B5%81%E7%BE%A4-07C160?style=flat-square&logo=wechat&logoColor=white" alt="Grupo de WeChat" /></a>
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
  <a href="#双风格与主题工作室">Motor de estilo dual</a> ·
  <a href="#丝滑创作思维导图表格与排版">Mapas mentales y tablas</a> ·
  <a href="#为什么选择诺达画板">Comparativa</a> ·
  <a href="#安装与使用">Instalación</a> ·
  <a href="#community">Comunidad WeChat / TG</a> ·
  <a href="https://woodui.com/noda/docs/cli-and-agent-skill/">Documentación CLI</a>
</p>

<br />

<img src="docs/assets/hero-showcase.gif" alt="Demostración en vivo de Noda: cambio de estilo dual, plano de ingeniería, mapas mentales y tablas interactivas" width="100%" />

</div>

---

> **Herramienta nativa para macOS de pizarra infinita y diagramas de arquitectura en Swift puro, sin dependencias de terceros, sin Electron, local-first y ultraligera (código abierto MIT, gratuita para siempre).**
> Combina la **estética dibujada a mano de Excalidraw** con la **precisión arquitectónica de Draw.io**, integrando mapas mentales con múltiples diseños, tablas editables, galería de carpetas locales y búsqueda en Pinyin en milisegundos. Además, ofrece soporte nativo para **AI Agents** (`noda` CLI y Agent Skill integrados para que **Claude Code**, **Codex**, **Cursor** y **OpenCode** creen diagramas, apliquen parches parciales y recarguen en tiempo real, con opción de conectar DeepSeek, Ollama o Apple Intelligence dentro de la app).
>
> 🌐 **Sitio web**: [woodui.com/noda](https://woodui.com/noda/) · 🧩 **Plantillas gratuitas**: [10 plantillas de código abierto](https://woodui.com/noda/templates/) · 📖 **Documentación CLI**: [Guía de CLI y Agent Skill](https://woodui.com/noda/docs/cli-and-agent-skill/)

---

## Uso con Claude Code y Codex

En 30 segundos, tu asistente de programación con IA puede dibujar, modificar y exportar diagramas directamente en Noda:

### 1. Instala Noda y la CLI `noda`

```bash
brew install --cask woodti/tap/noda
```

*(Si instalaste la app manualmente mediante DMG, ejecuta `ln -sf /Applications/Noda.app/Contents/Helpers/noda /opt/homebrew/bin/noda` para añadir la CLI integrada a tu PATH.)*

### 2. Instala el plugin oficial o el Agent Skill

| Herramienta | Comando de instalación |
| :--- | :--- |
| **Claude Code** (Plugin oficial) | `/plugin install noda --marketplace woodti/noda` |
| **Codex / Cursor / OpenCode / Claude Code** | `npx skills add woodti/noda` |

### 3. Pide a tu IA que dibuje directamente en el chat

- «Analiza la cadena de llamadas de servicios de este repositorio, dibuja el diagrama de arquitectura del sistema en Noda con estilo blueprint y ábrelo.»
- «Lee el tablero "Order Service Architecture" en Noda, añade una caché Redis y una cola de mensajes fallidos Kafka sin alterar la distribución actual.»
- «Convierte `docs/rfc-auth.md` en una página de mapa mental y otra página con una tabla comparativa de SLA.»
- «Exporta este diagrama de arquitectura como PNG de alta resolución 2× en `./docs/architecture.png` para el PR.»

### Recarga en vivo + Deshacer en un paso (`⌘Z`)

Cuando Claude Code o Codex modifica un tablero que tienes abierto en **Noda.app** mediante `noda patch`, el lienzo **se recarga automáticamente en vivo** conservando tu vista y guarda una instantánea de Undo: pulsa `⌘Z` para revertir al instante si no te convence, o ajusta el diseño manualmente si te gusta.

<details>
<summary><b>Desplegar para ver comandos frecuentes de la CLI <code>noda</code></b></summary>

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

## Estilo dual y estudio de temas

Un mismo diagrama sirve tanto para sesiones de lluvia de ideas como para documentos de revisión técnica. Cambia con un clic en la barra inferior entre el **estilo artesanal de Excalidraw** y el **estilo arquitectónico preciso de Draw.io**, junto con **7 temas seleccionados** (Papel cálido, Blanco puro, Menta descansada, Azul cielo, Plano de ingeniería, Espacio oscuro, Seguir al sistema) y **5 fondos infinitos** (Puntos, Cuadrícula de ingeniería, Cuadrícula isométrica de 30°, Líneas, Color sólido).

<table>
  <tr>
    <td align="center" width="50%">
      <img src="docs/assets/style-sketchy.png" alt="Estilo dibujado a mano de Excalidraw + cuadrícula de puntos Papel cálido" />
      <br />
      <sub><b>Dibujado a mano · Papel cálido</b> — Expresa ideas con naturalidad y calidez visual</sub>
    </td>
    <td align="center" width="50%">
      <img src="docs/assets/style-blueprint.png" alt="Estilo arquitectónico preciso de Draw.io + tema Plano de ingeniería" />
      <br />
      <sub><b>Arquitectura · Plano de ingeniería</b> — Vectores nítidos y enrutamiento ortogonal listos para presentar</sub>
    </td>
  </tr>
</table>

- **Libros multipágina (`⌘T`)**: Organiza varios lienzos como «Arquitectura del sistema», «Mapa mental» y «Calendario de lanzamientos» dentro de un mismo tablero.
- **Conectores con anclaje inteligente**: Pasa el cursor por el borde de cualquier nodo para sacar flechas magnéticas que se reenrutan automáticamente al mover nodos, con soporte para líneas curvas, rectas y ortogonales de 90°.

---

## Creación fluida: mapas mentales, tablas y tipografía

Mucho más que cajas y flechas: Noda reúne los tres formatos más utilizados por ingenieros y product managers (**diagramas de arquitectura, mapas mentales y tablas de datos**) en un único lienzo infinito con control total por teclado.

<div align="center">
  <img src="docs/assets/canvas-workflow.gif" alt="Demostración de barra tipográfica flotante, inspector de propiedades y tres diseños automáticos de mapas mentales" width="100%" />
</div>

<br />

- **Mapas mentales interactivos nativos (`M`)**: Pulsa `Tab` para añadir nodos hijos y `⌘↩` para nodos hermanos; alterna con un clic entre los diseños automáticos **Equilibrado / Hacia la derecha / Organigrama descendente**, con plegado de ramas (insignia `+N`) e importación/exportación de esquemas Markdown.
- **Tablas estructuradas editables (`G`)**: Haz doble clic en cualquier celda para editar sin bordes, navega con `Tab` / `⇧Tab`, arrastra separadores para ajustar el ancho de columna o pega cualquier **tabla Markdown** con `⌘V` para convertirla al instante en una tabla interactiva.
- **Tipografía flotante Liquid Glass**: Arrastra para crear cuadros de texto o haz doble clic en formas para escribir; al seleccionar aparece una barra tipográfica macOS 26 Liquid Glass, y arrastrar las esquinas de un cuadro de texto escala directamente el tamaño de fuente.

---

## Galería local, búsqueda instantánea en Pinyin y estudio de IA integrado

Todos los tableros se guardan en formato JSON abierto con `schemaVersion` en `~/Documents/Noda/`, listos para gestionarse o respaldarse con Finder, Git o iCloud.

<div align="center">
  <img src="docs/assets/ai-search-gallery.gif" alt="Carpetas de galería, búsqueda por iniciales Pinyin, estudio de AI y Skills, edición bidireccional de Mermaid y paleta de comandos ⌘K" width="100%" />
</div>

<br />

- **Galería visual y carpetas locales (`⇧⌘O`)**: Galería con miniaturas en tiempo real mapeada 1:1 a carpetas anidadas reales, con soporte para fijar, mover y duplicar tableros.
- **Búsqueda Pinyin en milisegundos (`⌘F`) y Spotlight del sistema**: Compatible con Pinyin completo e iniciales (`jg` encuentra al instante «架构»), filtros por `#etiqueta` y `@rol`, búsqueda de texto completo entre tableros y sincronización automática con CoreSpotlight al guardar.
- **Estudio de AI y Skills integrado (`⇧⌘A`)**: Compatible con DeepSeek (clave API manual o lectura desde `~/.env`), Apple Intelligence en el dispositivo, cualquier endpoint compatible con OpenAI y Ollama local, con 8 `SKILL.md` integrados y soporte para skills personalizados.
- **Formatos abiertos, cero bloqueo**: **Estudio Mermaid bidireccional (`⇧⌘M`)**, lectura/escritura nativa de `.excalidraw`, **SVG** vectorial y **PNG 2× de alta resolución** (copiado con un clic mediante `⇧⌘C`).
- **8 idiomas nativos de interfaz**: Chino simplificado, chino tradicional, inglés, japonés, coreano, alemán, español y francés.

---

## Por qué elegir Noda

| Característica | Noda | Excalidraw | Draw.io | Obsidian Canvas | Apple Freeform |
| :--- | :---: | :---: | :---: | :---: | :---: |
| **Claude Code & Codex CLI + Agent Skill** | ✅ Integrado + recarga en vivo | ❌ | ❌ | Edición manual de JSON | ❌ |
| **Rendimiento nativo macOS (sin Electron)** | ✅ Swift puro nativo | ❌ Web / PWA | ❌ Electron / Web | ❌ Electron | ✅ Nativo |
| **Cambio instantáneo Mano alzada ↔ Arquitectura** | ✅ Motor dual | Solo boceto | Solo arquitectura | Enlaces entre tarjetas | ❌ |
| **Mapas mentales nativos y tablas interactivas** | ✅ Totalmente nativo | ❌ | Parcial | Tarjetas Markdown | ❌ |
| **Carpetas locales reales + galería de miniaturas** | ✅ Local-first | Gestión manual | Gestión manual | ✅ Vault local | Solo iCloud |
| **Búsqueda de texto completo en Pinyin + Spotlight** | ✅ En milisegundos | ❌ | ❌ | Búsqueda en Vault | Búsqueda básica |
| **Interoperabilidad bidireccional Mermaid y Excalidraw** | ✅ Ambos compatibles | Solo importación | Parcial | Requiere plugin | ❌ |
| **Código abierto y gratuito para siempre** | ✅ Código abierto MIT | ✅ MIT | ✅ Apache-2.0 | Gratuito cerrado | Gratuito cerrado |

> Lee las guías completas: [Comparativa 2026 de pizarras y herramientas de diagramas para Mac (incluye Miro y Canva)](https://woodui.com/noda/blog/best-macos-whiteboard-diagram-tools-comparison/) · [Obsidian Canvas vs. Noda](https://woodui.com/noda/blog/obsidian-canvas-vs-noda/)

---

## Instalación y uso

> **Requisitos del sistema**: macOS 26.0+ · Apple Silicon (chips serie M) · Firmada y notarizada con Apple Developer ID

### Opción 1: Instalar con Homebrew (recomendado: instala la app y la CLI `noda`)

```bash
brew install --cask woodti/tap/noda
```

### Opción 2: Descargar el DMG notarizado directamente

Descarga `Noda-x.y.z-arm64.dmg` desde la [página oficial de descargas](https://woodui.com/noda/download/) o [GitHub Releases](https://github.com/woodti/noda/releases/latest) y arrástralo a **Aplicaciones (Applications)**. Puedes abrirla desde Spotlight buscando `noda` o `诺达画板`. Para añadir la CLI integrada a tu PATH:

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
<summary><b>Preguntas frecuentes (FAQ)</b></summary>

- **¿Necesito una clave API de IA adicional para que Claude Code o Codex llamen a `noda`?**
  No. La CLI `noda` funciona completamente en local y sin conexión; tu agente de programación la invoca directamente sin depender de claves dentro de la app. El estudio de IA integrado (`⇧⌘A`) es opcional.
- **¿Cómo comparto mis diagramas con compañeros en Windows o Linux?**
  Puedes exportar archivos `.excalidraw` estándar, SVG vectoriales, PNG 2× o código Mermaid desde la app o mediante `noda export`.
- **¿Admite colaboración multijugador en tiempo real desde el navegador?**
  Actualmente se centra en flujos local-first y colaboración basada en archivos Git. Si necesitas edición simultánea en tiempo real, puedes exportar a `.excalidraw` para la versión web o usar Miro.

</details>

<details>
<summary><b>Referencia completa de atajos de teclado</b></summary>

| Categoría | Atajo | Acción |
| :--- | :--- | :--- |
| **Navegación del lienzo** | `Space + Arrastrar` / Desplazamiento con dos dedos | Desplazar el lienzo infinito |
| | `⌘0` / `⌘1` | Restablecer zoom / Ajustar todo el contenido |
| | `⌘T` | Nueva página de lienzo |
| **Herramientas principales** | `V` / `H` | Herramienta de selección / Mano para desplazar |
| | `R` / `U` / `O` / `D` / `B` | Rectángulo / Tarjeta redondeada / Elipse / Rombo / Base de datos |
| | `A` / `L` / `P` / `T` | Flecha conectora / Línea / Dibujo libre / Cuadro de texto |
| | `N` / `M` / `G` / `F` | Nota adhesiva / Mapa mental / Tabla editable / Marco de grupo |
| **Mapas mentales y tablas** | `Tab` / `⌘↩` | Nuevo nodo hijo / nodo hermano (navegar celdas en tablas) |
| **Búsqueda y productividad** | `⌘F` | Búsqueda completa en milisegundos (Pinyin, `#etiqueta`, `@rol`) |
| | `⌘K` | Paleta de comandos estilo Spotlight |
| | `⇧⌘O` | Abrir galería y vista de carpetas |
| | `⇧⌘A` / `⇧⌘M` | Abrir estudio de AI y Skills / Estudio Mermaid bidireccional |
| **Compartir y exportar** | `⇧⌘C` | Copiar PNG 2× de alta resolución al portapapeles |
| | `⌘,` | Abrir ajustes de la aplicación |

</details>

---

## Agradecimientos y comunidad

Proyecto compartido en [LINUX DO](https://linux.do/) — una comunidad tecnológica sincera, amigable, unida y profesional.

Noda está desarrollada de forma nativa en Swift puro sin dependencias de terceros, inspirada y respaldada por estos excelentes proyectos de código abierto:

- [Excalidraw](https://github.com/excalidraw/excalidraw) & [Rough.js](https://github.com/rough-stuff/rough) — Estética de trazo manual y lectura/escritura bidireccional de `.excalidraw`
- [Draw.io (diagrams.net)](https://github.com/jgraph/drawio) — Estilo vectorial arquitectónico preciso, conexiones ortogonales y libros multipágina
- [tldraw](https://github.com/tldraw/tldraw) — Interacción fluida en lienzo infinito y filosofía local-first
- [Mermaid](https://github.com/mermaid-js/mermaid) — Conversión bidireccional texto ↔ lienzo para diagramas de flujo y mapas mentales
- [Homebrew](https://github.com/Homebrew/brew) — Instalación fluida en macOS con un solo comando

Únete a la **comunidad de WeChat de Noda** o al [grupo de Telegram](https://t.me/noda_mac), y no dudes en abrir un [Issue](https://github.com/woodti/noda/issues) o Pull Request. Distribuido bajo la [Licencia MIT](LICENSE).

<a id="community"></a>

<div align="center">
  <br />
  <table>
    <tr>
      <td align="center" width="220">
        <img src="docs/assets/wechat-qr.png" width="160" alt="Escanea para unirte a la comunidad de WeChat de Noda" />
        <br />
        <sub><b>Comunidad de WeChat de Noda</b><br />Escanea con WeChat para unirte (abre un Issue si el QR caducó)</sub>
      </td>
      <td align="center" width="220">
        <a href="https://t.me/noda_mac">
          <img src="docs/assets/telegram-qr.png" width="160" height="160" alt="Escanea para unirte al grupo de Telegram de Noda" />
        </a>
        <br />
        <sub><b>Grupo de Telegram</b><br /><a href="https://t.me/noda_mac">t.me/noda_mac</a></sub>
      </td>
    </tr>
  </table>
  <br />
  <sub>Creada de forma nativa para macOS en Swift · Dibuja codo a codo con herramientas de programación con IA</sub>
</div>
