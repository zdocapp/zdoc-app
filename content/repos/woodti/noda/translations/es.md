<div align="center">

<img src="docs/assets/icon.png" width="108" height="108" alt="Icono de la app Noda" />

# Noda

**Pizarra infinita y herramienta de diagramas de arquitectura nativa en Swift puro para macOS**

*La calidez de trazo manual de Excalidraw × La precisión arquitectónica de Draw.io × Local-First × IA nativa*

<p>
  <a href="https://woodui.com/noda/">
    <img src="https://img.shields.io/badge/Website-woodui.com%2Fnoda-4263EB?style=flat-square" alt="Sitio oficial" />
  </a>
  <a href="https://woodui.com/noda/docs/">
    <img src="https://img.shields.io/badge/Docs-%E4%BD%BF%E7%94%A8%E6%89%8B%E5%86%8C-0EA5E9?style=flat-square" alt="Guía de usuario" />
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
    <img src="https://img.shields.io/badge/Telegram-%E4%BA%A4%E6%B5%81%E7%BE%A4-26A5E4?style=flat-square&logo=telegram&logoColor=white" alt="Grupo de Telegram" />
  </a>
</p>

<p>
  <a href="https://woodui.com/noda/"><b>Sitio oficial</b></a> ·
  <a href="https://woodui.com/noda/docs/"><b>Guía de usuario</b></a> ·
  <a href="https://woodui.com/noda/download/"><b>Descarga directa</b></a> ·
  <a href="https://t.me/noda_mac"><b>Grupo de Telegram</b></a> ·
  <a href="#双风格与主题工作室">Aspecto visual</a> ·
  <a href="#为什么选择诺达画板">Comparativa</a> ·
  <a href="#安装与使用">Instalación</a> ·
  <a href="#常用快捷键">Atajos</a>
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

<img src="docs/assets/hero-showcase.gif" alt="Demo real de Noda: cambio de estilo dual, plano técnico, mapas mentales y tablas interactivas" width="100%" />

</div>

---

> **La pizarra dibujada a mano de Excalidraw + la precisión de arquitectura de Draw.io, más mapas mentales nativos, tablas Markdown y AI Skills.**
> Noda está construido de forma totalmente nativa con **Swift + SwiftUI + AppKit**, sin dependencias de terceros, siguiendo el lenguaje de diseño macOS 26 Liquid Glass. El instalador ocupa solo unos **3,5 MB**, sin Electron, con arranque instantáneo y zoom fluido a 120 Hz. Todos los tableros se guardan como archivos abiertos en tu propio Mac, gratis y de código abierto para siempre.
>
> 🌐 **Sitio web**: [woodui.com/noda](https://woodui.com/noda/) ｜ 📖 **Manual completo**: [woodui.com/noda/docs](https://woodui.com/noda/docs/) ｜ ⬇️ **Descargas**: [woodui.com/noda/download](https://woodui.com/noda/download/)

---

## Estudio de estilo dual y temas

Un mismo diagrama sirve tanto para hacer lluvia de ideas como para insertarlo directamente en documentos de revisión técnica. Cambia con un clic en la parte inferior entre el **estilo de trazo manual tipo Excalidraw** y la **arquitectura de precisión tipo Draw.io**, junto con **7 temas de lienzo seleccionados** (Papel cálido, Blanco puro, Cian descanso visual, Cielo despejado, Plano de ingeniería, Espacio oscuro, Seguir sistema) y **5 tramas infinitas** (Puntos, Cuadrícula de ingeniería, Rejilla isométrica de 30°, Líneas horizontales, Color sólido).

<table>
  <tr>
    <td align="center" width="50%">
      <img src="docs/assets/style-sketchy.png" alt="Estilo manual Excalidraw + Papel cálido con puntos" />
      <br />
      <sub><b>Trazo manual · Papel cálido</b> — Expresa ideas con soltura y calidez artesanal</sub>
    </td>
    <td align="center" width="50%">
      <img src="docs/assets/style-blueprint.png" alt="Arquitectura de precisión Draw.io + Tema Plano de ingeniería" />
      <br />
      <sub><b>Arquitectura precisa · Plano técnico</b> — Vectores nítidos y enrutamiento ortogonal listos para presentar</sub>
    </td>
  </tr>
</table>

- **Libros multipágina (`⌘T`)**: Organiza libremente «Arquitectura del sistema», «Mapa mental», «Planificación de versiones» y más lienzos dentro de un mismo archivo.
- **Conectores inteligentes con anclajes**: Pasa el cursor por el borde de un nodo para sacar flechas magnéticas; al mover los nodos las líneas se reajustan automáticamente, con soporte para curvas, líneas rectas y rutas ortogonales de 90°.

---

## Creación fluida: mapas mentales, tablas y tipografía

Más que cajas y flechas: Noda reúne las herramientas más usadas por ingenieros y product managers (**diagramas de arquitectura, mapas mentales y tablas de datos**) en un único lienzo infinito, totalmente operable desde el teclado.

<div align="center">
  <img src="docs/assets/canvas-workflow.gif" alt="Barra flotante de formato de texto, inspector de propiedades y tres diseños automáticos de mapa mental" width="100%" />
</div>

<br />

- **Mapas mentales interactivos nativos (`M`)**
  - `Tab` añade un nodo hijo y `⌘↩` añade un nodo hermano sin interrumpir tus ideas.
  - Cambia con un clic entre tres diseños automáticos: **Equilibrado a ambos lados / Despliegue a la derecha / Organigrama descendente**, con plegado de ramas en un clic (insignia `+N`) y exportación a esquema Markdown.
- **Tablas estructuradas editables (`G`)**
  - Haz doble clic en cualquier celda para editar sin bordes, usa `Tab` / `⇧Tab` para saltar entre celdas (añadiendo fila automáticamente en la última) y arrastra las líneas verticales para ajustar anchos de columna.
  - Copia cualquier **tabla Markdown** y pégala con `⌘V` en el lienzo para generar al instante una tabla interactiva editable, con exportación de vuelta a Markdown en un clic.
- **Texto intuitivo y formato flotante**
  - Arrastra para dibujar cuadros de texto o haz doble clic en cualquier figura para editar texto; al seleccionar aparece arriba la **barra flotante Liquid Glass** (tamaño `A- / A+`, negrita, fuente, alineación, color), y al arrastrar las esquinas de un cuadro de texto simple se escala directamente el tamaño de fuente.

---

## IA nativa, galería y búsqueda Pinyin en milisegundos

De la chispa al diagrama, de unos pocos bocetos a cientos de documentos de arquitectura: todo responde localmente en milisegundos.

<div align="center">
  <img src="docs/assets/ai-search-gallery.gif" alt="Carpetas de galería, búsqueda por iniciales Pinyin, Estudio AI & Skills, edición bidireccional Mermaid y paleta de comandos ⌘K" width="100%" />
</div>

<br />

- **Estudio de arquitectura AI & Skills (`⇧⌘A`)**
  - **Cuatro modos**: Genera **diagramas de arquitectura**, **mapas mentales** y **tablas de datos** con una sola frase, además de **edición parcial de precisión** para añadir, modificar o eliminar elementos en lienzos existentes (cada cambio puede deshacerse en un paso con `⌘Z`).
  - **Sistema apilable `SKILL.md`**: Incluye 8 habilidades integradas (Arquitecto Cloud-Native, AI Agent & RAG Blueprint, Diagrama de flujo de producto, ER de base de datos, Arquitectura nativa de Apple, Resolución de fallos, etc.) y permite crear o importar Markdown Skills en cualquier momento para estandarizar el trabajo del equipo.
  - **Soporte flexible de modelos**: funciona con DeepSeek, modelos Apple Intelligence en el dispositivo, cualquier API compatible con OpenAI (añade `/v1` automáticamente) y **Ollama** local sin clave, con «Probar conexión» de un clic en Ajustes.
- **Galería visual y carpetas locales (`⇧⌘O`)**
  - Galería de miniaturas WYSIWYG en tiempo real mapeada directamente a carpetas anidadas reales en `~/Documents/Noda/`, con soporte para fijar, mover de categoría y duplicar; gestiona y respalda libremente con Finder, Git o iCloud.
- **Búsqueda completa con Pinyin en milisegundos (`⌘F`) y Spotlight**
  - Compatible con **Pinyin completo e iniciales de Pinyin** (escribe `jg` para encontrar «架构» y `swdt` para «思维导图»), búsquedas combinadas, filtros por `#标签` y `@角色`, y búsqueda de texto completo entre pizarras desde la galería.
  - Al guardar se sincroniza automáticamente con **Spotlight** de macOS para abrir cualquier pizarra desde `⌘Space`.
- **Formatos abiertos, sin ataduras**
  - **Estudio bidireccional Mermaid (`⇧⌘M`)** integrado para convertir libremente entre código y lienzo.
  - Importación y exportación nativa de **Excalidraw (`.excalidraw`)**, **SVG** vectorial y **PNG HD 2×** (con `⇧⌘C` para copiar al portapapeles al instante).

---

## Por qué elegir Noda

| Característica | Noda | Excalidraw | Draw.io | Apple Freeform |
| :--- | :---: | :---: | :---: | :---: |
| **Rendimiento nativo puro en macOS (cero Electron)** | ✅ Swift nativo | ❌ Web / PWA | ❌ Electron / Web | ✅ Nativo |
| **Cambio instantáneo entre trazo manual y arquitectura** | ✅ Motor dual | Solo manual | Solo arquitectura | ❌ |
| **Mapas mentales nativos (multidiseño) y tablas interactivas** | ✅ Nativo profundo | ❌ | Parcial | ❌ |
| **Carpetas locales reales + galería de miniaturas** | ✅ Local-First | Gestión manual | Gestión manual | Solo iCloud |
| **Búsqueda de texto completo en Pinyin + Spotlight** | ✅ ms entre pizarras | ❌ | ❌ | Búsqueda básica |
| **Generación con AI Skills + edición parcial precisa** | ✅ Integrado nativo | Texto a diagrama básico | ❌ | ❌ |
| **Interoperabilidad bidireccional Mermaid y Excalidraw** | ✅ Ambos compatibles | Solo importación | Parcial | ❌ |
| **Código abierto y gratis para siempre** | ✅ MIT Open Source | ✅ MIT | ✅ Apache-2.0 | Gratis, código cerrado |

---

## Instalación y uso

> **Requisitos del sistema**: macOS 26.0+ · Apple Silicon (chips serie M)

### Opción 1: Instalar con Homebrew (recomendado)

```bash
brew install --cask woodti/tap/noda
```

### Opción 2: Descarga directa del instalador

Ve a la [página oficial de descargas](https://woodui.com/noda/download/) o a [GitHub Releases](https://github.com/woodti/noda/releases/latest) para descargar el `Noda-x.y.z-arm64.dmg` más reciente (firmado y notarizado con Apple Developer ID, sin avisos de Gatekeeper), ábrelo y arrastra **Noda.app** (se muestra como **诺达画板** en sistemas en chino) a **Applications**; Spotlight lo encuentra con `noda` o `诺达画板`, y el Finder abre los archivos `.noda` / `.excalidraw` directamente.

### Opción 3: Compilar desde el código fuente

```bash
git clone https://github.com/woodti/noda.git
cd noda
swift run Noda
```

Para compilar un `.app` o `.dmg` distribuible:

```bash
./scripts/build-app.sh
open dist/Noda.app
```

### Configurar IA (opcional)

Todas las funciones de lienzo, mapas mentales, tablas, galería y búsqueda funcionan 100 % sin conexión y sin claves API. Si deseas activar la generación de arquitectura con IA en la nube:

1. Añade tu clave en `~/.env` (solo se lee localmente en tiempo de ejecución, sin subir datos innecesarios):
   ```bash
   DEEPSEEK_API="sk-your-key"
   ```
2. O bien pulsa `⌘,` para abrir Ajustes y cambiar a **Apple Intelligence en el dispositivo**, cualquier **endpoint compatible con OpenAI** o **Ollama** local sin clave; pulsa «Probar conexión» para verificarlo.

> Para más tutoriales ilustrados, consulta el manual en línea: [https://woodui.com/noda/docs/](https://woodui.com/noda/docs/)

---

## Atajos frecuentes

<details>
<summary>Haz clic para desplegar la guía rápida completa de teclado</summary>

| Categoría | Atajo | Acción |
| :--- | :--- | :--- |
| **Navegación del lienzo** | `Space + 拖拽` / Deslizamiento con dos dedos | Desplazar el lienzo infinito |
| | `⌘0` / `⌘1` | Restablecer zoom / Ajustar todo el contenido |
| | `⌘T` | Crear nueva página de lienzo |
| **Herramientas principales** | `V` / `H` | Herramienta de selección / Mano para desplazar |
| | `R` / `U` / `O` / `D` / `B` | Rectángulo / Tarjeta redondeada / Elipse / Rombo / Base de datos |
| | `A` / `L` / `P` / `T` | Conector de flecha / Línea / Lápiz libre / Cuadro de texto |
| | `N` / `M` / `G` / `F` | Nota adhesiva / Mapa mental / Tabla editable / Marco de grupo |
| **Mapa mental y tabla** | `Tab` / `⌘↩` | Añadir nodo hijo / nodo hermano (saltar celda en tabla) |
| **Búsqueda y productividad** | `⌘F` | Búsqueda en milisegundos (Pinyin, `#标签`, `@角色`) |
| | `⌘K` | Paleta de comandos |
| | `⇧⌘O` | Abrir vista general de galería y carpetas |
| | `⇧⌘A` / `⇧⌘M` | Abrir Estudio AI & Skills / Estudio bidireccional Mermaid |
| **Compartir y exportar** | `⇧⌘C` | Copiar PNG HD 2× al portapapeles |
| | `⌘,` | Abrir ajustes de la aplicación |

</details>

---

## Agradecimientos

Este proyecto se comparte en [LINUX DO](https://linux.do/) — una comunidad técnica sincera, amable, unida y profesional.

Noda está desarrollado de forma nativa en Swift puro sin dependencias de terceros, y su filosofía de interacción, estilos de renderizado e interoperabilidad con formatos abiertos están profundamente inspirados en los siguientes proyectos de código abierto:

- [Excalidraw](https://github.com/excalidraw/excalidraw) & [Rough.js](https://github.com/rough-stuff/rough) — Inspiraron el renderizado de trazo manual y la compatibilidad de lectura/escritura bidireccional `.excalidraw`
- [Draw.io (diagrams.net)](https://github.com/jgraph/drawio) — Inspiró el estilo vectorial de arquitectura precisa, los conectores ortogonales y los libros multipágina
- [tldraw](https://github.com/tldraw/tldraw) — Inspiró la interacción ligera y fluida del lienzo infinito y el enfoque local-first
- [Mermaid](https://github.com/mermaid-js/mermaid) — Inspiró la conversión bidireccional texto ↔ lienzo para diagramas de flujo y mapas mentales
- [Homebrew](https://github.com/Homebrew/brew) — Ofrece una experiencia de instalación y distribución en un clic limpia y fluida para macOS

## Contribuir y licencia

- Únete al [grupo de Telegram](https://t.me/noda_mac) para intercambiar consejos de uso, dar feedback o compartir tus plantillas `SKILL.md`.
- Puedes abrir un [Issue](https://github.com/woodti/noda/issues) o enviar un Pull Request para mejorar Noda juntos.
- Para conocer los módulos internos y el diseño de formatos de datos, consulta la [documentación de arquitectura](docs/ARCHITECTURE.md).
- Este proyecto se distribuye bajo la licencia [MIT License](LICENSE).

<div align="center">
  <br />
  <a href="https://t.me/noda_mac">
    <img src="docs/assets/telegram-qr.png" width="160" height="160" alt="Escanea para unirte al grupo de Telegram de Noda" />
  </a>
  <br />
  <sub>Escanea o haz clic para unirte al <a href="https://t.me/noda_mac">grupo de Telegram (t.me/noda_mac)</a></sub>
  <br /><br />
  <sub>Si Noda te ayudó a crear un gran diagrama de arquitectura o mapa mental, ¡regálanos una <b>⭐ Star</b> para apoyar el software open source nativo para macOS!</sub>
</div>
