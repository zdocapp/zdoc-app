<h1 align="center">Agente de IA universal</h1>

<picture>
  <source media="(prefers-color-scheme: light)" srcset="https://github.com/ai-forever/giga_agent/blob/v0.1/docs/images/giga-agent_light_logo.png">
  <source media="(prefers-color-scheme: dark)" srcset="https://github.com/ai-forever/giga_agent/blob/v0.1/docs/images/giga-agent_dark_logo.png">
  <img alt="Shows a black and red Giga Agent Logo in light color mode and a white and red in dark color mode" src="docs/images/giga-agent_dark_logo.png"  width="full">
</picture>

[ [Русский](https://www.zdoc.app/ru/ai-forever/giga_agent) | 
[中文](https://www.zdoc.app/zh/ai-forever/giga_agent) | 
[English](https://www.zdoc.app/en/ai-forever/giga_agent) | 
[Español](https://www.zdoc.app/es/ai-forever/giga_agent) ]

**GigaAgent puede resolver una gran variedad de tareas utilizando más de 30 herramientas y subagentes integrados.**

[![Deploy to DO](https://www.deploytodo.com/do-btn-blue.svg)](https://cloud.digitalocean.com/apps/new?repo=https://github.com/ai-forever/giga_agent/tree/main)

Por ejemplo, te permite trabajar con archivos grandes mediante código (un archivo Excel con decenas de miles de filas), [crear un meme](docs/examples/memes/chat.pdf), [describir el modelo de negocio de una startup](docs/examples/lean_canvas/lean_canvas.pdf) o [crear una landing page](docs/examples/changelog_landing/changelog_landing.pdf).
Para ello, GigaAgent utiliza subagentes, un entorno REPL para la ejecución de código y servicios de terceros.

GigaAgent se desarrolla dentro del proyecto [GigaChain](https://github.com/ai-forever/gigachain), un conjunto de herramientas de código abierto para desarrollar aplicaciones LLM y sistemas multiagente.

GigaAgent puede:

- trabajar con distintos modelos [disponibles en LangChain](https://python.langchain.com/docs/integrations/chat/#all-chat-models): GigaChat, ChatGPT, Anthropic y otros
- ejecutar código en el chat mediante un entorno REPL similar a los [notebooks de Jupyter](https://jupyter.org/)
- conectar servicios externos a través del catálogo de conectores: Yandex Mail, Calendario y Disco, VK, GitHub y otros servidores MCP
- usar herramientas para análisis de datos, generación de imágenes, creación de presentaciones y landing pages
- generar imágenes con distintos proveedores: GigaChat, FusionBrain, OpenAI
- mostrar resultados mediante widgets interactivos en el chat: correos, calendario, archivos
- ejecutar tareas programadas y responder en Telegram a través de canales
- ejecutarse localmente o en la nube mediante Docker
- aplicar conocimiento de tus documentos usando RAG

## Demo

<img src="docs/images/demo.gif" width=500>

Ejemplos de uso de GigaAgent en formato PDF:

- [agrupación de comentarios en VK](docs/examples/cluster_comments/clusters_ru.pdf)
- [análisis de sentimiento de comentarios en VK y extracción de principales quejas](docs/examples/sentiment_analysis/sentiment_analysis.pdf)
- [creación de un sitio con lista de cambios basada en los últimos PR cerrados](docs/examples/changelog_landing/changelog_landing.pdf)

Encontrarás ejemplos de uso de subagentes e información detallada sobre ellos en la sección [Subagentes](SUBAGENTS.md).
La descripción de las herramientas disponibles y del proceso de creación de nuevas herramientas está en [Herramientas en GigaAgent](TOOLS.md)

## Inicio rápido

1. Instala el paquete:
  ```bash
   uv add giga_agent
  ```
  Para un entorno aislado local con Jupyter, instala el extra:
  ```bash
   pip install -U "giga-agent[jupyter]"
  ```
2. Inicia el servidor de desarrollo:
  ```bash
   uv run giga_agent dev
  ```
3. Abre en el navegador:
  ```text
   http://localhost:9090
  ```

Credenciales predeterminadas en la primera inicialización (cuando no hay usuarios en la base de datos):

- `admin@example.com`
- `giga_agent_admin`

Para obtener la primera respuesta del agente, abre la configuración y añade una conexión a un proveedor de modelos (pestaña «Conexiones») y luego un modelo de lenguaje. Para trabajar con documentos y memoria se necesitan Embeddings, y para ejecutar código, un Sandbox. Paso a paso: [Primer chat](https://agent.giga.chat/docs/next/quickstart/first-chat).

## Ejecución con Docker

La imagen standalone ejecuta la UI y la API en un solo proceso en el puerto `9090`, usa SQLite y guarda los datos en `/data/.giga_agent`:

```bash
docker run --rm -it \
  -p 9090:9090 \
  -v giga-agent-data:/data/.giga_agent \
  ghcr.io/ai-forever/giga_agent:latest
```

Docker Compose levanta servicios independientes (nginx, PostgreSQL, Redis, Qdrant) para autoalojamiento:

```bash
cp .env.example .env   # заполните минимум GIGA_AGENT_SECRET_KEY
make build
make up                # UI на http://localhost:8123
```

Detalles y variables de entorno: [Ejecución con Docker](https://agent.giga.chat/docs/next/quickstart/docker) y [referencia de env](docs/configuration/env.md).

## Documentación

La documentación completa está en un sitio dedicado — <https://agent.giga.chat/docs/> — en dos versiones (paquete estable de PyPI y rama `main` actual) y en dos idiomas:

- [Inicio rápido](https://agent.giga.chat/docs/next/quickstart/local) — instalación, primer chat, Docker
- [Guía de usuario](https://agent.giga.chat/docs/next/user-guide/chat) — chat, proyectos, conectores, servicios de Yandex, widgets, tareas programadas, canales
- [Capacidades y requisitos](https://agent.giga.chat/docs/next/user-guide/capabilities) — qué funciona de inmediato y qué requiere configuración
- [Para desarrolladores](https://agent.giga.chat/docs/next/developer/architecture) — arquitectura, módulos, integraciones, GenUI
- [Operación](https://agent.giga.chat/docs/next/operations/configuration) — configuración, entorno aislado, servidor compartido, solución de problemas

## Stack tecnológico

### Backend

- **Python 3.11+** — Python moderno con async/await
- **[LangGraph 1.2](https://github.com/langchain-ai/langgraph)** — máquina de estados para agentes de IA de LangChain
- **[FastAPI](https://fastapi.tiangolo.com/)** — framework web de alto rendimiento
- **[SQLAlchemy 2.0](https://www.sqlalchemy.org/)** — ORM asíncrono compatible con SQLite y PostgreSQL
- **[Alembic](https://alembic.sqlalchemy.org/)** — sistema de migraciones con soporte multi-scope
- **Redis** — caché y bloqueos distribuidos (mediante [cashews](https://github.com/Krukov/cashews))
- **[Qdrant](https://qdrant.tech/)** — base de datos vectorial para RAG y memoria
- **[E2B](https://e2b.dev/)** — sandboxes en la nube para ejecución segura de código
- **Docker SDK** — gestión de contenedores sandbox locales
- **Jupyter Server** — extra opcional `giga-agent[jupyter]` para sandbox `local_jupyter` solo para administradores con un proceso singleton por agente

### Frontend

- **[React 19](https://react.dev/)** — última versión de React
- **[TypeScript 5.8](https://www.typescriptlang.org/)** — tipado estático
- **[Vite 8](https://vitejs.dev/)** — compilación rápida y servidor de desarrollo
- **[Tailwind CSS 4](https://tailwindcss.com/)** — framework CSS utility-first
- **[Radix UI](https://www.radix-ui.com/)** — componentes UI headless
- **[LangGraph SDK](https://github.com/langchain-ai/langgraph/tree/main/libs/sdk-js)** — integración con LangGraph para streaming
- **[Framer Motion](https://www.framer.com/motion/)** — animaciones

### Infraestructura

- **Docker & Docker Compose** — contenerización
- **Nginx** — proxy inverso para producción
- **PostgreSQL** — base de datos de producción (doble base de datos: LangGraph + app)
- **SQLite** — base de datos de desarrollo

## Para desarrolladores

Comandos CLI clave:

- Comprobar estado de migraciones:
  ```bash
  giga_agent check
  ```
- Aplicar migraciones:
  ```bash
  giga_agent migrate
  ```
- Generar migraciones:
  ```bash
  giga_agent makemigrations
  ```
- Redirigir comandos de Alembic:
  ```bash
  giga_agent alembic --scope core upgrade head
  ```
- Exportar configuración de LangGraph:
  ```bash
  giga_agent export-langgraph-json
  ```

Sobre la estructura de módulos, herramientas y puntos de extensión, consulta la [sección para desarrolladores](https://agent.giga.chat/docs/next/developer/architecture).

## Recursos adicionales

- 📖 Documentación completa: <https://agent.giga.chat/docs/>
- Subagentes: [SUBAGENTS.md](SUBAGENTS.md)
- Herramientas: [TOOLS.md](TOOLS.md)
- Referencia de env: [docs/configuration/env.md](docs/configuration/env.md)
- Observabilidad para ejecución local: [docs/configuration/observability-local.md](docs/configuration/observability-local.md)

## Contribuir

Las PR y los issues son bienvenidos. Para cambios grandes, es recomendable describir primero una propuesta en un issue con el impacto esperado y el plan de validación.

## Licencia

El proyecto se distribuye bajo la licencia MIT. Consulta el archivo [LICENSE](LICENSE).
