<h1 align="center">Universal AI Agent</h1>

<picture>
  <source media="(prefers-color-scheme: light)" srcset="https://github.com/ai-forever/giga_agent/blob/v0.1/docs/images/giga-agent_light_logo.png">
  <source media="(prefers-color-scheme: dark)" srcset="https://github.com/ai-forever/giga_agent/blob/v0.1/docs/images/giga-agent_dark_logo.png">
  <img alt="Shows a black and red Giga Agent Logo in light color mode and a white and red in dark color mode" src="docs/images/giga-agent_dark_logo.png"  width="full">
</picture>

[ [Русский](https://www.zdoc.app/ru/ai-forever/giga_agent) | 
[中文](https://www.zdoc.app/zh/ai-forever/giga_agent) | 
[English](https://www.zdoc.app/en/ai-forever/giga_agent) | 
[Español](https://www.zdoc.app/es/ai-forever/giga_agent) ]

**GigaAgent can solve a wide variety of tasks using more than 30 built-in tools and subagents.**

[![Deploy to DO](https://www.deploytodo.com/do-btn-blue.svg)](https://cloud.digitalocean.com/apps/new?repo=https://github.com/ai-forever/giga_agent/tree/main)

For example, it lets you work with large files through code (an Excel file with tens of thousands of rows), [come up with a meme](docs/examples/memes/chat.pdf), [describe a startup's business model](docs/examples/lean_canvas/lean_canvas.pdf), or [build a landing page](docs/examples/changelog_landing/changelog_landing.pdf).
To do this, GigaAgent uses subagents, a REPL environment for code execution, and third-party services.

GigaAgent is developed as part of the [GigaChain](https://github.com/ai-forever/gigachain) project — an open-source toolkit for building LLM applications and multi-agent systems.

GigaAgent can:

- work with different models [available in LangChain](https://python.langchain.com/docs/integrations/chat/#all-chat-models): GigaChat, ChatGPT, Anthropic, and others
- execute code in chat using a REPL environment similar to [Jupyter notebooks](https://jupyter.org/)
- connect external services via the connector catalog: Yandex Mail, Calendar and Disk, VK, GitHub, and other MCP servers
- use tools for data analysis, image generation, and creating presentations and landing pages
- generate images using different providers: GigaChat, FusionBrain, OpenAI
- display results as interactive widgets in chat: emails, calendar, files
- run scheduled tasks and reply in Telegram via channels
- run locally or in the cloud using Docker
- apply knowledge from your documents using RAG

## Demo

<img src="docs/images/demo.gif" width=500>

Examples of working with GigaAgent in PDF format:

- [clustering comments in VK](docs/examples/cluster_comments/clusters_ru.pdf)
- [sentiment analysis of VK comments and extracting main complaints](docs/examples/sentiment_analysis/sentiment_analysis.pdf)
- [building a changelog website based on recent closed PRs](docs/examples/changelog_landing/changelog_landing.pdf)

Examples of subagent workflows and detailed information about them are in [Subagents](SUBAGENTS.md).
Descriptions of available tools and the process for creating new tools can be found in [Tools in GigaAgent](TOOLS.md)

## Quick Start

1. Install the package:
  ```bash
   uv add giga_agent
  ```
  For a local isolated environment via Jupyter, install the extra:
  ```bash
   pip install -U "giga-agent[jupyter]"
  ```
2. Start the dev server:
  ```bash
   uv run giga_agent dev
  ```
3. Open in your browser:
  ```text
   http://localhost:9090
  ```

Default login on first initialization (when there are no users in the DB):

- `admin@example.com`
- `giga_agent_admin`

For the agent's first response, open settings and add a connection to a model provider (the "Connections" tab), then a language model. Working with documents and memory requires Embeddings, and code execution requires a Sandbox. Step-by-step: [First Chat](https://agent.giga.chat/docs/next/quickstart/first-chat).

## Running via Docker

The standalone image runs the UI and API in a single process on port `9090`, uses SQLite, and stores data in `/data/.giga_agent`:

```bash
docker run --rm -it \
  -p 9090:9090 \
  -v giga-agent-data:/data/.giga_agent \
  ghcr.io/ai-forever/giga_agent:latest
```

Docker Compose brings up separate services (nginx, PostgreSQL, Redis, Qdrant) for self-hosting:

```bash
cp .env.example .env   # заполните минимум GIGA_AGENT_SECRET_KEY
make build
make up                # UI на http://localhost:8123
```

Details and environment variables: [Running via Docker](https://agent.giga.chat/docs/next/quickstart/docker) and [env reference](docs/configuration/env.md).

## Documentation

Full documentation lives on a dedicated website — <https://agent.giga.chat/docs/> — in two versions (the stable PyPI package and the current `main` branch) and in two languages:

- [Quick Start](https://agent.giga.chat/docs/next/quickstart/local) — installation, first chat, Docker
- [User Guide](https://agent.giga.chat/docs/next/user-guide/chat) — chat, projects, connectors, Yandex services, widgets, scheduled tasks, channels
- [Capabilities and Requirements](https://agent.giga.chat/docs/next/user-guide/capabilities) — what works out of the box and what needs to be configured
- [For Developers](https://agent.giga.chat/docs/next/developer/architecture) — architecture, modules, integrations, GenUI
- [Operations](https://agent.giga.chat/docs/next/operations/configuration) — configuration, isolated environment, shared server, troubleshooting

## Tech Stack

### Backend

- **Python 3.11+** — modern Python with async/await
- **[LangGraph 1.2](https://github.com/langchain-ai/langgraph)** — state machine for AI agents from LangChain
- **[FastAPI](https://fastapi.tiangolo.com/)** — high-performance web framework
- **[SQLAlchemy 2.0](https://www.sqlalchemy.org/)** — async ORM with SQLite and PostgreSQL support
- **[Alembic](https://alembic.sqlalchemy.org/)** — migration system with multi-scope support
- **Redis** — caching and distributed locks (via [cashews](https://github.com/Krukov/cashews))
- **[Qdrant](https://qdrant.tech/)** — vector store for RAG and memory
- **[E2B](https://e2b.dev/)** — cloud sandboxes for secure code execution
- **Docker SDK** — managing local sandbox containers
- **Jupyter Server** — optional extra `giga-agent[jupyter]` for admin-only `local_jupyter` sandbox with one singleton process per agent

### Frontend

- **[React 19](https://react.dev/)** — latest version of React
- **[TypeScript 5.8](https://www.typescriptlang.org/)** — static typing
- **[Vite 8](https://vitejs.dev/)** — fast builds and dev server
- **[Tailwind CSS 4](https://tailwindcss.com/)** — utility-first CSS framework
- **[Radix UI](https://www.radix-ui.com/)** — headless UI components
- **[LangGraph SDK](https://github.com/langchain-ai/langgraph/tree/main/libs/sdk-js)** — LangGraph integration for streaming
- **[Framer Motion](https://www.framer.com/motion/)** — animations

### Infrastructure

- **Docker & Docker Compose** — containerization
- **Nginx** — reverse proxy for production
- **PostgreSQL** — production database (dual-database: LangGraph + app)
- **SQLite** — development database

## For Developers

Key CLI commands:

- Check migration status:
  ```bash
  giga_agent check
  ```
- Apply migrations:
  ```bash
  giga_agent migrate
  ```
- Generate migrations:
  ```bash
  giga_agent makemigrations
  ```
- Proxy Alembic commands:
  ```bash
  giga_agent alembic --scope core upgrade head
  ```
- Export LangGraph config:
  ```bash
  giga_agent export-langgraph-json
  ```

Learn about modules, tools, and extension points in the [developer section](https://agent.giga.chat/docs/next/developer/architecture).

## Additional Resources

- 📖 Full documentation: <https://agent.giga.chat/docs/>
- Subagents: [SUBAGENTS.md](SUBAGENTS.md)
- Tools: [TOOLS.md](TOOLS.md)
- Env reference: [docs/configuration/env.md](docs/configuration/env.md)
- Observability for local runs: [docs/configuration/observability-local.md](docs/configuration/observability-local.md)

## Contributing

PRs and issues are welcome. For major changes, it is best to describe a proposal in an issue beforehand with the expected impact and validation plan.

## License

This project is distributed under the MIT License. See [LICENSE](LICENSE).
