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

**O GigaAgent pode resolver uma ampla variedade de tarefas usando mais de 30 ferramentas e subagentes integrados.**

[![Deploy to DO](https://www.deploytodo.com/do-btn-blue.svg)](https://cloud.digitalocean.com/apps/new?repo=https://github.com/ai-forever/giga_agent/tree/main)

Por exemplo, ele permite trabalhar com arquivos grandes via código (um arquivo Excel com dezenas de milhares de linhas), [criar um meme](docs/examples/memes/chat.pdf), [descrever o modelo de negócios de uma startup](docs/examples/lean_canvas/lean_canvas.pdf) ou [construir uma landing page](docs/examples/changelog_landing/changelog_landing.pdf).
Para isso, o GigaAgent utiliza subagentes, um ambiente REPL para execução de código e serviços de terceiros.

O GigaAgent é desenvolvido como parte do projeto [GigaChain](https://github.com/ai-forever/gigachain) – um conjunto de ferramentas de código aberto para o desenvolvimento de aplicações LLM e sistemas multiagente.

O GigaAgent pode:

- trabalhar com diferentes modelos [disponíveis no LangChain](https://python.langchain.com/docs/integrations/chat/#all-chat-models): GigaChat, ChatGPT, Anthropic e outros
- executar código no chat usando um ambiente REPL semelhante aos [notebooks Jupyter](https://jupyter.org/)
- conectar serviços externos por meio do catálogo de conectores: Yandex Mail, Agenda e Disco, VK, GitHub e outros servidores MCP
- usar ferramentas para análise de dados, geração de imagens, criação de apresentações e landing pages
- gerar imagens com diferentes provedores: GigaChat, FusionBrain, OpenAI
- exibir resultados como widgets interativos no chat: e-mails, calendário, arquivos
- executar tarefas agendadas e responder no Telegram por meio de canais
- rodar localmente ou na nuvem usando Docker
- aplicar conhecimento dos seus documentos usando RAG

## Demo

<img src="docs/images/demo.gif" width=500>

Exemplos de uso do GigaAgent em formato PDF:

- [clusterização de comentários no VK](docs/examples/cluster_comments/clusters_ru.pdf)
- [análise de sentimento de comentários no VK e extração das principais reclamações](docs/examples/sentiment_analysis/sentiment_analysis.pdf)
- [criação de um site com lista de alterações baseada nos últimos PRs fechados](docs/examples/changelog_landing/changelog_landing.pdf)

Exemplos de execução de subagentes e informações detalhadas sobre eles estão na seção [Subagentes](SUBAGENTS.md).
A descrição das ferramentas disponíveis e do processo de criação de novas ferramentas está na seção [Ferramentas no GigaAgent](TOOLS.md)

## Início rápido

1. Instale o pacote:
  ```bash
   uv add giga_agent
  ```
  Para um ambiente isolado local via Jupyter, instale o extra:
  ```bash
   pip install -U "giga-agent[jupyter]"
  ```
2. Inicie o servidor de desenvolvimento:
  ```bash
   uv run giga_agent dev
  ```
3. Abra no navegador:
  ```text
   http://localhost:9090
  ```

Login padrão na primeira inicialização (quando não há usuários no banco de dados):

- `admin@example.com`
- `giga_agent_admin`

Para a primeira resposta do agente, abra as configurações e adicione uma conexão com um provedor de modelos (aba "Conexões") e depois um modelo de linguagem. Para trabalhar com documentos e memória serão necessários Embeddings; para execução de código, um Sandbox. Passo a passo: [Primeiro chat](https://agent.giga.chat/docs/next/quickstart/first-chat).

## Execução via Docker

A imagem standalone executa a UI e a API em um único processo na porta `9090`, usa SQLite e armazena os dados em `/data/.giga_agent`:

```bash
docker run --rm -it \
  -p 9090:9090 \
  -v giga-agent-data:/data/.giga_agent \
  ghcr.io/ai-forever/giga_agent:latest
```

O Docker Compose sobe serviços separados (nginx, PostgreSQL, Redis, Qdrant) para auto-hospedagem:

```bash
cp .env.example .env   # заполните минимум GIGA_AGENT_SECRET_KEY
make build
make up                # UI на http://localhost:8123
```

Detalhes e variáveis de ambiente: [Execução via Docker](https://agent.giga.chat/docs/next/quickstart/docker) e [referência de env](docs/configuration/env.md).

## Documentação

A documentação completa fica em um site dedicado — <https://agent.giga.chat/docs/> — em duas versões (pacote estável do PyPI e branch `main` atual) e em dois idiomas:

- [Início rápido](https://agent.giga.chat/docs/next/quickstart/local) — instalação, primeiro chat, Docker
- [Guia do usuário](https://agent.giga.chat/docs/next/user-guide/chat) — chat, projetos, conectores, serviços Yandex, widgets, tarefas agendadas, canais
- [Capacidades e requisitos](https://agent.giga.chat/docs/next/user-guide/capabilities) — o que funciona de imediato e o que precisa ser configurado
- [Para desenvolvedores](https://agent.giga.chat/docs/next/developer/architecture) — arquitetura, módulos, integrações, GenUI
- [Operação](https://agent.giga.chat/docs/next/operations/configuration) — configuração, ambiente isolado, servidor compartilhado, solução de problemas

## Stack tecnológica

### Backend

- **Python 3.11+** — Python moderno com async/await
- **[LangGraph 1.2](https://github.com/langchain-ai/langgraph)** — máquina de estados para agentes de IA da LangChain
- **[FastAPI](https://fastapi.tiangolo.com/)** — framework web de alto desempenho
- **[SQLAlchemy 2.0](https://www.sqlalchemy.org/)** — ORM assíncrono com suporte a SQLite e PostgreSQL
- **[Alembic](https://alembic.sqlalchemy.org/)** — sistema de migrações com suporte multi-scope
- **Redis** — cache e locks distribuídos (via [cashews](https://github.com/Krukov/cashews))
- **[Qdrant](https://qdrant.tech/)** — banco vetorial para RAG e memória
- **[E2B](https://e2b.dev/)** — sandboxes na nuvem para execução segura de código
- **Docker SDK** — gerenciamento de contêineres sandbox locais
- **Jupyter Server** — extra opcional `giga-agent[jupyter]` para sandbox `local_jupyter` exclusiva para administradores com um processo singleton por agente

### Frontend

- **[React 19](https://react.dev/)** — versão mais recente do React
- **[TypeScript 5.8](https://www.typescriptlang.org/)** — tipagem estática
- **[Vite 8](https://vitejs.dev/)** — build rápido e servidor de desenvolvimento
- **[Tailwind CSS 4](https://tailwindcss.com/)** — framework CSS utility-first
- **[Radix UI](https://www.radix-ui.com/)** — componentes de UI headless
- **[LangGraph SDK](https://github.com/langchain-ai/langgraph/tree/main/libs/sdk-js)** — integração com LangGraph para streaming
- **[Framer Motion](https://www.framer.com/motion/)** — animações

### Infraestrutura

- **Docker & Docker Compose** — conteinerização
- **Nginx** — proxy reverso para produção
- **PostgreSQL** — banco de dados de produção (duplo banco de dados: LangGraph + app)
- **SQLite** — banco de dados de desenvolvimento

## Para desenvolvedores

Principais comandos CLI:

- Verificar status das migrações:
  ```bash
  giga_agent check
  ```
- Aplicar migrações:
  ```bash
  giga_agent migrate
  ```
- Gerar migrações:
  ```bash
  giga_agent makemigrations
  ```
- Encaminhar comandos Alembic:
  ```bash
  giga_agent alembic --scope core upgrade head
  ```
- Exportar configuração LangGraph:
  ```bash
  giga_agent export-langgraph-json
  ```

Sobre a estrutura de módulos, ferramentas e pontos de extensão — na [seção para desenvolvedores](https://agent.giga.chat/docs/next/developer/architecture).

## Materiais adicionais

- 📖 Documentação completa: <https://agent.giga.chat/docs/>
- Subagentes: [SUBAGENTS.md](SUBAGENTS.md)
- Ferramentas: [TOOLS.md](TOOLS.md)
- Referência de env: [docs/configuration/env.md](docs/configuration/env.md)
- Observabilidade para execução local: [docs/configuration/observability-local.md](docs/configuration/observability-local.md)

## Contribuindo

PRs e issues são bem-vindas. Para grandes alterações, é recomendável descrever antes uma proposta em uma issue com o impacto esperado e o plano de validação.

## Licença

O projeto é distribuído sob a licença MIT. Veja o arquivo [LICENSE](LICENSE).
