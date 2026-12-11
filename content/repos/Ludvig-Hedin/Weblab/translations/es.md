<!-- Improved compatibility of back to top link: See: https://github.com/othneildrew/Best-README-Template/pull/73 -->

<div align="center">

<img width="800" alt="Vista previa de Weblab" src="assets/web-preview.webp">

<h3>Weblab</h3>

  <p align="center">
    Cursor para diseñadores
    <br />
    <a href="https://docs.weblab.build"><strong>Explorar la documentación »</strong></a>
    <br />
    <br />
    <a href="https://github.com/Ludvig-Hedin/Weblab/issues/new?labels=bug&template=bug-report---.md">Reportar un error</a>
    ·
    <a href="https://github.com/Ludvig-Hedin/Weblab/issues/new?labels=enhancement&template=feature-request---.md">Solicitar una función</a>
  </p>
  <!-- PROJECT SHIELDS -->
<!--
*** I'm using markdown "reference style" links for readability.
*** Reference links are enclosed in brackets [ ] instead of parentheses ( ).
*** See the bottom of this document for the declaration of the reference variables
*** for forks-url, stars-url, etc. This is an optional, concise syntax you may use.
*** https://www.markdownguide.org/basic-syntax/#reference-style-links
-->
<!-- [![Forks][forks-shield]][forks-url]
[![Stargazers][stars-shield]][stars-url]
[![Issues][issues-shield]][issues-url]
[![Apache License][license-shield]][license-url] -->

> 📚 **¿Buscas documentación?** Consulta [`docs/README.md`](./docs/README.md) para ver el índice maestro que cubre documentación de agentes, guías, auditorías, notas de trabajo, producto/marketing, planes de funciones y archivo. El código fuente del sitio de documentación publicado se encuentra en [`apps/docs`](./apps/docs).

[中文](https://www.readme-i18n.com/Ludvig-Hedin/Weblab?lang=zh) |
[Español](https://www.readme-i18n.com/Ludvig-Hedin/Weblab?lang=es) |
[Deutsch](https://www.readme-i18n.com/Ludvig-Hedin/Weblab?lang=de) |
[français](https://www.readme-i18n.com/Ludvig-Hedin/Weblab?lang=fr) |
[Português](https://www.readme-i18n.com/Ludvig-Hedin/Weblab?lang=pt) |
[Русский](https://www.readme-i18n.com/Ludvig-Hedin/Weblab?lang=ru) |
[日本語](https://www.readme-i18n.com/Ludvig-Hedin/Weblab?lang=ja) |
[한국어](https://www.readme-i18n.com/Ludvig-Hedin/Weblab?lang=ko)

</div>

# Weblab

Un editor de código visual de código abierto para crear y editar proyectos web reales con IA. Weblab te permite generar proyectos, inspeccionar la vista previa en vivo, editar visualmente y mantener esos cambios conectados al código.

Weblab se centra actualmente en React y proyectos web como Next.js, Vite, Remix, Astro, TanStack Start y HTML estático, con soporte de primera clase para TailwindCSS.

### 🚧 🚧 🚧 Weblab todavía está en desarrollo 🚧 🚧 🚧

Estamos buscando activamente colaboradores para ayudar a hacer de Weblab for Web una experiencia increíble de prompt a compilación. Consulta los [issues abiertos](https://github.com/Ludvig-Hedin/Weblab/issues) para ver una lista completa de las funciones propuestas (y problemas conocidos) y colaborar con otros desarrolladores.

## Qué puedes hacer con Weblab

- [x] Crear aplicaciones web en segundos
  - [x] Comenzar desde texto o imagen
  - [x] Usar plantillas preconstruidas
  - [x] Detectar frameworks del proyecto automáticamente
  - [x] Importar desde Figma
  - [x] Importar desde un repositorio de GitHub
  - [ ] Crear un PR en un repositorio de GitHub (Próximamente)
- [x] Editar tu aplicación visualmente
  - [x] Usar una interfaz similar a Figma
  - [x] Previsualizar tu aplicación en tiempo real
  - [x] Gestionar activos de marca y tokens
  - [x] Crear y navegar entre páginas
  - [x] Explorar capas
  - [x] Gestionar imágenes del proyecto
  - [x] Detectar y usar componentes – _Anteriormente en [Weblab Desktop](https://github.com/Ludvig-Hedin/desktop)_
  - [ ] Panel de componentes de arrastrar y soltar (Próximamente)
  - [x] Usar ramas (Branching) para experimentar con diseños
- [x] Herramientas de desarrollo
  - [x] Editor de código en tiempo real
  - [x] Guardar y restaurar desde puntos de control
  - [x] Ejecutar comandos mediante CLI
  - [x] Conectar con el mercado de aplicaciones
- [x] Desplegar tu aplicación en segundos
  - [x] Generar enlaces compartibles
  - [x] Vincular tu dominio personalizado
- [x] Colaborar con tu equipo
  - [x] Edición en tiempo real
  - [x] Dejar comentarios
- [ ] Capacidades avanzadas de IA
  - [x] Poner varios mensajes en cola a la vez
  - [x] Usar imágenes como referencias y recursos en un proyecto
  - [ ] Configurar y usar MCPs en proyectos
  - [ ] Permitir que Weblab se use a sí mismo como llamada de herramienta para creación e iteración de ramas
- [x] Soporte avanzado de proyectos
  - [x] Soporte para proyectos que no usan Next.js
  - [x] Soporte para proyectos que no usan Tailwind

## Primeros pasos

Usa nuestra [aplicación alojada](https://weblab.build) o [ejecútalo localmente](https://docs.weblab.build/developers/running-locally).

### Instaladores para Mac

- [Weblab para Mac 0.2.0, Apple Silicon (.dmg)](https://github.com/Ludvig-Hedin/Weblab/releases/download/desktop-local-v0.2.0/Weblab-mac-arm64.dmg)
- [Weblab Mini 0.1.0 compilación de prueba, Apple Silicon (.dmg)](https://github.com/Ludvig-Hedin/Weblab/releases/download/weblab-mini-v0.1.0-20260928/Weblab-Mini-0.1.0-arm64.dmg)
- [Instaladores anteriores para Mac](https://github.com/Ludvig-Hedin/Weblab/releases)

Los instaladores son descargas de lanzamientos (releases) y no se almacenan en el repositorio Git.

### Uso

Importa un proyecto existente en Weblab o comienza desde cero dentro del editor. Weblab está optimizado para aplicaciones web basadas en componentes y funciona con Next.js, Vite, Remix, Astro, TanStack Start y proyectos HTML estáticos.

Usa el chat de IA para crear o editar el proyecto en el que estás trabajando. En cualquier momento puedes hacer clic derecho sobre un elemento para abrir su ubicación exacta en el código.

<br>

Dibuja nuevos divs y reorganízalos dentro de sus contenedores padre arrastrando y soltando.

<img width="600" alt="imagen" src="assets/insert-div.png">

<br>

Previsualiza el código junto al diseño de tu sitio.

<img width="600" alt="imagen" src="assets/code-connect.png">

<br>

Usa la barra de herramientas del editor de Weblab para ajustar estilos de Tailwind, manipular objetos directamente y experimentar con diseños.

<img width="600" alt="imagen" src="assets/text-styling.png" />

## Documentación

Para consultar la documentación completa, visita [docs.weblab.build](https://docs.weblab.build).

Para ver cómo contribuir, visita [Contribuir a Weblab](https://docs.weblab.build/developers) en nuestra documentación.

## Cómo funciona

<img width="676" alt="arquitectura" src="assets/architecture.png">

1. Cuando creas una aplicación, cargamos el código en un contenedor web
2. El contenedor ejecuta y sirve el código
3. Nuestro editor recibe el enlace de vista previa y lo muestra en un iFrame
4. Nuestro editor lee e indexa el código del contenedor
5. Instrumentamos el código para mapear los elementos con su ubicación exacta en el código
6. Cuando se edita un elemento, lo actualizamos en nuestro iFrame y luego en el código
7. Nuestro chat de IA también tiene acceso al código y herramientas para entenderlo y editarlo

Esta arquitectura puede escalar a cualquier lenguaje o framework que muestre elementos del DOM de forma declarativa, como JSX, TSX y HTML. Weblab se centra actualmente en el stack web moderno manteniendo extensible la capa de frameworks.

Para un recorrido completo, consulta nuestra [Documentación de Arquitectura](https://docs.weblab.build/developers/architecture).

### Nuestro Stack Tecnológico

#### Frontend y editor

- [Next.js](https://nextjs.org/) - Aplicación web con App Router
- [React](https://react.dev/) - Entorno de ejecución de UI
- [TailwindCSS](https://tailwindcss.com/) - Estilos
- [MobX](https://mobx.js.org/) - Gestión del estado del editor
- [CodeMirror](https://codemirror.net/) - Edición de código
- [TipTap](https://tiptap.dev/) - Compositor de prompts de IA

#### Backend, datos y autenticación

- [Convex](https://www.convex.dev/) - Backend de la aplicación, datos en tiempo real y almacenamiento de archivos
- [Clerk](https://clerk.com/) - Autenticación e identidad de usuario
- [tRPC](https://trpc.io/) - Interfaz API heredada mientras los puntos de llamada restantes migran a Convex
- [Supabase](https://supabase.com/) + [Drizzle](https://orm.drizzle.team/) - Capa de datos heredada mantenida por compatibilidad durante la migración

#### IA

- [AI SDK](https://ai-sdk.dev/) - Cliente LLM y UI en streaming
- [OpenRouter](https://openrouter.ai/) - Proveedor de modelos LLM
- [Morph Fast Apply](https://morphllm.com) - Proveedor de modelos de aplicación rápida
- [Relace](https://relace.ai) - Proveedor de modelos de aplicación rápida

#### Sandboxes, despliegue e infraestructura

- [CodeSandbox SDK](https://codesandbox.io/docs/sdk) - Sandboxes de desarrollo en la nube
- [Vercel Sandbox](https://vercel.com/docs/vercel-sandbox) - Entorno sandbox opcional en la nube
- [Freestyle](https://www.freestyle.sh/) - Alojamiento gestionado de aplicaciones
- [Railway](https://railway.com/) - Despliegue de la aplicación Weblab y la documentación

#### Entorno de ejecución

- [Bun](https://bun.sh/) - Gestor de paquetes del monorepo, scripts y entorno de ejecución
- [Docker](https://www.docker.com/) - Gestión de contenedores

## Contribuir

![imagen](https://github.com/user-attachments/assets/ecc94303-df23-46ae-87dc-66b040396e0b)

Si tienes una sugerencia para mejorar el proyecto, haz un fork del repositorio y crea un pull request. También puedes [abrir issues](https://github.com/Ludvig-Hedin/Weblab/issues).

Consulta [CONTRIBUTING.md](CONTRIBUTING.md) para ver las instrucciones y el código de conducta.

## Contacto

- Equipo:
  [Correo electrónico](mailto:contact@weblab.build)
- Proyecto:
  [https://github.com/Ludvig-Hedin/Weblab](https://github.com/Ludvig-Hedin/Weblab)
- Sitio web: [https://weblab.build](https://weblab.build)

## Licencia

Distribuido bajo la licencia Apache 2.0. Consulta [LICENSE.md](LICENSE.md) para más información.

<!-- https://www.markdownguide.org/basic-syntax/#reference-style-links -->

[forks-shield]: https://img.shields.io/github/forks/Ludvig-Hedin/Weblab.svg?style=for-the-badge
[forks-url]: https://github.com/Ludvig-Hedin/Weblab/network/members
[stars-shield]: https://img.shields.io/github/stars/Ludvig-Hedin/Weblab.svg?style=for-the-badge
[stars-url]: https://github.com/Ludvig-Hedin/Weblab/stargazers
[issues-shield]: https://img.shields.io/github/issues/Ludvig-Hedin/Weblab.svg?style=for-the-badge
[issues-url]: https://github.com/Ludvig-Hedin/Weblab/issues
[license-shield]: https://img.shields.io/github/license/Ludvig-Hedin/Weblab.svg?style=for-the-badge
[license-url]: https://github.com/Ludvig-Hedin/Weblab/blob/master/LICENSE.txt
[linkedin-shield]: https://img.shields.io/badge/-LinkedIn-black.svg?logo=linkedin&colorB=555
[linkedin-url]: https://www.linkedin.com/company/weblab
[twitter-shield]: https://img.shields.io/badge/-Twitter-black?logo=x&colorB=555
[twitter-url]: https://x.com/weblab
[discord-shield]: https://img.shields.io/badge/-Discord-black?logo=discord&colorB=555
[discord-url]: https://discord.gg/hERDfFZCsH
[React.js]: https://img.shields.io/badge/react-%2320232a.svg?logo=react&logoColor=%2361DAFB
[React-url]: https://reactjs.org/
[TailwindCSS]: https://img.shields.io/badge/tailwindcss-%2338B2AC.svg?logo=tailwind-css&logoColor=white
[Tailwind-url]: https://tailwindcss.com/
[Electron.js]: https://img.shields.io/badge/Electron-191970?logo=Electron&logoColor=white
[Electron-url]: https://www.electronjs.org/
[Vite.js]: https://img.shields.io/badge/vite-%23646CFF.svg?logo=vite&logoColor=white
[Vite-url]: https://vitejs.dev/
[product-screenshot]: assets/brand.png
[weave-shield]: https://img.shields.io/endpoint?url=https%3A%2F%2Fapp.workweave.ai%2Fapi%2Frepository%2Fbadge%2Forg_pWcXBHJo3Li2Te2Y4WkCPA33%2F820087727&cacheSeconds=3600&labelColor=#131313
[weave-url]: https://app.workweave.ai/reports/repository/org_pWcXBHJo3Li2Te2Y4WkCPA33/820087727
