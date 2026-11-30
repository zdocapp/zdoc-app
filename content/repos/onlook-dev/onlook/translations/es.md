<div align="center">
<img width="800" alt="header image" src="assets/web-preview.png">
<h3 align="center">Onlook</h3>
  <p align="center">
    <strong>La herramienta de desarrollo para diseñadores</strong>
    <br />
    Onlook es un editor gratuito y local-first donde los diseñadores crean experiencias excepcionales directamente en código
    <br />
    <br />
    <a href="https://www.onlook.com/install?utm_source=github&utm_medium=readme"><strong>→ Descargar hoy </strong></a>
  </p>
  <p align="center">
    👨‍💻👩‍💻👨‍💻
    <a href="https://www.ycombinator.com/companies/onlook/jobs/">¡Estamos contratando ingenieros y diseñadores en SF!</a>
    👩‍💻👨‍💻👩‍💻
  </p>

[![Discord][discord-shield]][discord-url]
[![LinkedIn][linkedin-shield]][linkedin-url]
[![X / Twitter][twitter-shield]][twitter-url]
[![YouTube][youtube-shield]][youtube-url]
[![Substack][substack-shield]][substack-url]

[中文](https://www.readme-i18n.com/onlook-dev/onlook?lang=zh) |
[Español](https://www.readme-i18n.com/onlook-dev/onlook?lang=es) |
[Deutsch](https://www.readme-i18n.com/onlook-dev/onlook?lang=de) |
[français](https://www.readme-i18n.com/onlook-dev/onlook?lang=fr) |
[Português](https://www.readme-i18n.com/onlook-dev/onlook?lang=pt) |
[Русский](https://www.readme-i18n.com/onlook-dev/onlook?lang=ru) |
[日本語](https://www.readme-i18n.com/onlook-dev/onlook?lang=ja) |
[한국어](https://www.readme-i18n.com/onlook-dev/onlook?lang=ko)

</div>


# Un lienzo de código abierto y centrado en lo visual para trabajar con código

Crea sitios web, prototipos y diseños con IA sobre un lienzo pensado para el trabajo creativo. Ve tu aplicación real ejecutándose en vivo, dale forma visualmente y deja que tu propio agente escriba el código. Una alternativa de código abierto a Figma, V0, Replit Agent, Base 44, Webflow, etc.

## Por qué elegir Onlook

- 🎨 **Creado para el diseño.** Onlook es la herramienta de desarrollo de código abierto para diseñadores. Puedes ver tu aplicación real funcionando en vivo sobre un lienzo, explorar ideas una al lado de la otra y moldear la interfaz visualmente en lugar de hacerlo desde una terminal. Diseña aplicaciones, sitios web, pósteres, gráficos y más utilizando tus fuentes y recursos locales.
- 🤖 **Trae tu propio agente.** No incluimos un modelo propio. Conecta la cuenta de Claude Code o ChatGPT/Codex que ya tienes, y ese agente trabajará directamente dentro de tu proyecto. Conecta más herramientas mediante conectores MCP para llevar todo el contexto necesario a tu flujo creativo. Trabaja en varias tareas de diseño a la vez entre distintos repositorios y páginas.
- 📁 **Funciona sobre tu repositorio real.** Onlook abre cualquier repositorio Git en tu equipo y ejecuta tu propio servidor de desarrollo, de modo que lo que diseñas es tu producto real y no un prototipo que alguien tendrá que reconstruir después.
- 🖥️ **Una app de escritorio, local-first.** Onlook se ejecuta en tu ordenador. Tu código permanece en tu máquina y compilar desde el código fuente no requiere cuenta de Onlook, claves en la nube ni archivo `.env`.
- 📤 **Comparte lo que creas.** Exporta artefactos como archivos independientes HTML, PNG, JPEG o PDF para entregarlos, revisarlos o publicarlos.
- 🧡 **Código abierto.** Licencia Apache 2.0. Léelo, haz un fork y personalízalo a tu gusto (¡nos encantará saber cómo lo personalizas!).

## Qué puedes hacer con Onlook

- [x] Diseñar sobre tu base de código real
  - [x] Aplicación en vivo sobre un lienzo infinito
  - [x] Marcos de móvil, tableta y escritorio uno al lado del otro
  - [x] Copia segura mediante worktree para que tu carpeta nunca se modifique directamente
  - [x] Proyectos en paralelo en pestañas
- [x] Diseñar con tu propio agente
  - [x] Usa tu propio plan de Claude Code o ChatGPT/Codex
  - [x] Pregunta sobre cualquier elemento del lienzo
  - [x] El agente organiza el lienzo por ti (variaciones, estados, flujos)
  - [x] Imágenes de referencia en el lienzo
- [x] Bocetar y compartir
  - [x] Artefactos para bocetos HTML rápidos fuera de tu repositorio
  - [x] Exportación a HTML, PDF, PNG y JPEG
- [x] Publicar
  - [x] Importar un repositorio de GitHub
  - [x] Iniciar bases de código completamente nuevas desde cero
  - [x] Pull requests con un clic, desde las comprobaciones hasta el merge

## Primeros pasos
🖥️ [Descargar la aplicación de escritorio](https://www.onlook.com/install) (Recomendado) – La forma más rápida de empezar con Onlook.

* macOS (Apple Silicon · Intel x64) → [Descargar](https://www.onlook.com/install)
* Windows (x64) → [Descargar](https://www.onlook.com/install)
* Linux – No se publica ningún paquete para Linux y todavía estamos evaluando la demanda. Únete a la [lista de espera de Linux aquí](https://www.onlook.com/waitlist?os=linux) para recibir un correo cuando haya novedades.

🧑‍💻 Compilar desde el código fuente – [SOURCE_BUILD.md](SOURCE_BUILD.md) explica cómo compilar y ejecutar Onlook en Mac. No requiere cuenta de Onlook ni claves en la nube.

## Cómo funciona

1. **Abre un proyecto.** Apunta Onlook a cualquier repositorio Git en tu equipo o importa uno. Tu código permanece en su lugar.
2. **Onlook ejecuta tu app.** Inicia tu propio servidor de desarrollo en local, igual que lo harías desde una terminal.
3. **Velo en vivo en el lienzo.** Tu aplicación en ejecución aparece en marcos sobre un lienzo abierto para que puedas comparar páginas, tamaños e ideas lado a lado.
4. **Diseña con tu agente.** Describe en el chat lo que deseas. Onlook envía la solicitud a la cuenta de Claude Code o ChatGPT/Codex que conectaste, y ese agente edita los archivos reales de tu repositorio.
5. **Observa las actualizaciones.** Los cambios aparecen en el lienzo a medida que recarga tu servidor de desarrollo, y Git lleva el registro de todo lo modificado.
6. **Comparte el resultado.** Exporta artefactos como HTML, PNG, JPEG o PDF autónomos.

Como Onlook ejecuta tu proyecto con sus propias herramientas, es compatible con todos los frameworks web y lenguajes que tu servidor de desarrollo ya soporte.

## Un ejemplo de flujo de trabajo

1. Inicia un nuevo proyecto vacío haciendo clic en el botón "New Draft" en la esquina superior izquierda de la página de proyectos.
2. Usa el cuadro de entrada en la esquina inferior derecha de la pantalla para escribir lo que te gustaría diseñar en Onlook.
3. Responde a las preguntas aclaratorias del agente y espera a que lo construya.
4. Haz clic para seleccionar marcos individuales como contexto en prompts posteriores, o haz doble clic en un elemento concreto para usar el chat en línea y guiar a la IA para editar ese elemento específico.
5. Pide más ideas sobre uno o varios diseños hasta que estés listo para compartir tu trabajo con un compañero.
6. Selecciona el marco que quieres compartir y pide al agente que lo convierta en un Artifact para exportarlo.
7. Exporta el artefacto como HTML/CSS o como PNG usando el botón de exportación en la esquina superior derecha del marco.
8. Pega el artefacto exportado en Slack, correo electrónico o cualquier herramienta de mensajería.


## Nuestro stack tecnológico

| Capa | Stack |
|---|---|
| Escritorio | [Electron](https://www.electronjs.org/) · [React 19](https://react.dev/) · [Astryx](https://astryx.atmeta.com/) (Sistema de diseño)· [React Flow](https://reactflow.dev/) · [Zustand](https://zustand.docs.pmnd.rs/) · [CodeMirror](https://codemirror.net/) |
| Tu proyecto | [Git](https://git-scm.com/) para trabajar directamente sobre tu repo · [node-pty](https://github.com/microsoft/node-pty) para ejecutar tu servidor de desarrollo y shells |
| Herramientas | [Bun](https://bun.sh/) · [Turborepo](https://turbo.build/) · analíticas de uso (ver [Datos de uso](#usage-data)) |
| Exportación | HTML · PNG y JPEG ([Electron capturePage](https://www.electronjs.org/docs/latest/api/web-contents#contentscapturepagerect-opts)) · PDF ([Electron printToPDF](https://www.electronjs.org/docs/latest/api/web-contents#contentsprinttopdfoptions)) y [pdf-lib](https://pdf-lib.js.org/) |


## Contribuir

Si tienes una sugerencia para mejorar el proyecto, haz un fork del repositorio y crea un pull request. También puedes explorar los [issues abiertos](https://github.com/onlook-dev/onlook/issues).

Consulta [CONTRIBUTING.md](CONTRIBUTING.md) para ver las instrucciones y el código de conducta.

Para informar sobre un problema de seguridad, sigue [SECURITY.md](SECURITY.md) en lugar de abrir un issue público.

#### Colaboradores

<a href="https://github.com/onlook-dev/onlook/graphs/contributors">
  <img src="https://contrib.rocks/image?repo=onlook-dev/onlook" />
</a>

## Contacto

- Contáctanos: [Discord](https://discord.gg/hERDfFZCsH) - [Correo electrónico](mailto:contact@onlook.com)
- Novedades: [Twitter](https://twitter.com/onlookdev) - [LinkedIn](https://www.linkedin.com/company/onlook/) - [YouTube](https://youtube.com/@onlookdev) - [Substack](https://onlook.substack.com/)
- Proyecto: [https://github.com/onlook-dev/onlook](https://github.com/onlook-dev/onlook)
- Sitio web: [https://onlook.com](https://onlook.com/?utm_source=github&utm_medium=readme&utm_campaign=github)

## ¿Buscas la versión anterior de Onlook?

- **Onlook v1 (web):** la versión basada en navegador se encuentra en la rama [`v1`](https://github.com/onlook-dev/onlook/tree/v1) de este repositorio.
- **Onlook Desktop (Electron, original):** la primera versión de escritorio está en [onlook-dev/desktop](https://github.com/onlook-dev/desktop).

## Datos de uso

Onlook recopila analíticas de uso del producto para ayudarnos a mejorar la aplicación. En la descarga oficial vienen activadas por defecto; en una compilación desde el código fuente se solicita confirmación primero. Puedes desactivarlas en Configuración o establecer `STUDIO_TELEMETRY=0` para ejecutar o compilar sin ellas. Consulta la [política de privacidad](https://www.onlook.com/privacy-policy) para más detalles.

## Licencia

El código fuente de Onlook se distribuye bajo la licencia Apache 2.0. Consulta [LICENSE](LICENSE) para más detalles.

La licencia cubre el código fuente, pero no todos los recursos de este repositorio. Los iconos de Onlook provienen de [Central Icons](https://iconists.co/central) de Iconists. Están licenciados para Onlook para su propio producto y dicha licencia no se extiende a los forks. Las marcas de Onlook, el arte DMG y los sonidos tampoco están cubiertos. Consulta [ASSETS.md](ASSETS.md) para saber qué está cubierto y qué debes reemplazar si haces un fork, y [NOTICE](NOTICE) para los avisos de terceros.

<!-- https://www.markdownguide.org/basic-syntax/#reference-style-links -->

[linkedin-shield]: https://img.shields.io/badge/-LinkedIn-0A66C2?style=flat-square&logo=data:image/svg%2bxml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0id2hpdGUiPjxwYXRoIGQ9Ik0yMC40NSAyMC40NWgtMy41NnYtNS41N2MwLTEuMzMtLjAyLTMuMDQtMS44NS0zLjA0LTEuODUgMC0yLjEzIDEuNDUtMi4xMyAyLjk0djUuNjdIOS4zNVY5aDMuNDF2MS41NmguMDVjLjQ4LS45IDEuNjQtMS44NSAzLjM3LTEuODUgMy42IDAgNC4yNyAyLjM3IDQuMjcgNS40NnY2LjI4ek01LjM0IDcuNDNhMi4wNiAyLjA2IDAgMSAxIDAtNC4xMyAyLjA2IDIuMDYgMCAwIDEgMCA0LjEzek03LjEyIDIwLjQ1SDMuNTZWOWgzLjU2djExLjQ1ek0yMi4yMiAwSDEuNzdDLjc5IDAgMCAuNzcgMCAxLjczdjIwLjU0QzAgMjMuMjMuNzkgMjQgMS43NyAyNGgyMC40NWMuOTggMCAxLjc4LS43NyAxLjc4LTEuNzNWMS43M0MyNCAuNzcgMjMuMiAwIDIyLjIyIDB6Ii8+PC9zdmc+
[linkedin-url]: https://www.linkedin.com/company/onlook
[twitter-shield]: https://img.shields.io/badge/-X-000000?style=flat-square&logo=x&logoColor=white
[twitter-url]: https://x.com/onlookdev
[discord-shield]: https://img.shields.io/badge/-Discord-black?style=flat-square&logo=discord&logoColor=white&color=5865F2
[discord-url]: https://discord.gg/hERDfFZCsH
[youtube-shield]: https://img.shields.io/badge/-YouTube-black?style=flat-square&logo=youtube&logoColor=white&color=FF0000
[youtube-url]: https://www.youtube.com/@onlookdev
[substack-shield]: https://img.shields.io/badge/-Substack-black?style=flat-square&logo=substack&logoColor=white&color=FF6719
[substack-url]: https://onlook.substack.com
