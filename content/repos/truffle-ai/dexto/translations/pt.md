Dexto 2.0 CLI: gerencie seus agentes na nuvem do Dexto, chats, sandboxes e Sites, e execute agentes de IA no seu terminal.

Funciona com Node.js 20 ou superior; recomenda-se o 22. Use o npm. Instale uma vez:

```sh
npm install -g dexto
```

Se o npm falhar com EACCES, não use sudo; use o [script de instalação](https://www.dexto.ai/docs/cli/#install-script)
(instala em `~/.dexto`, sem permissão de administrador).

`dexto login --device` imprime um link e um código em stderr e aguarda aprovação. Execute-o de forma que você possa
ler sua saída enquanto ele aguarda, e envie ambos à pessoa.
Não aprove o login em nome dela. Verifique o primeiro resultado da conta:

```sh
dexto whoami --json
```

O sucesso retorna código de saída 0 com a identidade da sua conta. Comandos de conta sem sessão iniciada saem com código 3 e
`needs_sign_in`; em uma máquina headless, execute `dexto login --device` e tente novamente. A instalação e
`dexto --version` não exigem login. Requisições de conta e workspace exigem; execuções de modelo também exigem um
modelo configurado ou créditos. Essa verificação não inicia nenhuma execução de modelo.

Ordem de autenticação: cada comando usa primeiro `--api-key`, depois `DEXTO_API_KEY`, e então o login `dexto login` salvo no perfil ou uma chave de API salva, de modo que uma chave definida para uma execução (incluindo uma em um arquivo `.env`) prevalece sobre um login e é cobrada na própria organização. Desative `DEXTO_API_KEY` para usar o login; `dexto whoami` informa qual está em uso.

Novos usuários que se cadastrarem com Google ou GitHub recebem um crédito único de uso de US$ 5 por e-mail verificado.

<a href="https://dexto.ai">
  <div align="center">
    <picture>
      <source media="(prefers-color-scheme: light)" srcset=".github/assets/dexto_logo_light.svg">
      <source media="(prefers-color-scheme: dark)" srcset=".github/assets/dexto_logo_dark.svg">
      <img alt="Dexto" src=".github/assets/dexto_logo_dark.svg" width="55%" style="max-width: 1000px; padding: 48px 8px;">
    </picture>
  </div>
</a>

<p align="center">
  <img src="https://img.shields.io/badge/Status-Beta-yellow">
  <img src="https://img.shields.io/badge/License-Elastic%202.0-blue.svg">
  <a href="https://discord.gg/GFzWFAAZcm"><img src="https://img.shields.io/badge/Discord-Join%20Chat-7289da?logo=discord&logoColor=white"></a>
  <a href="https://deepwiki.com/truffle-ai/dexto"><img src="https://deepwiki.com/badge.svg"></a>
</p>

<!-- Keep these links. Translations will automatically update with the README. -->
<p align="center">
<a href="https://zdoc.app/de/truffle-ai/dexto">Deutsch</a> |
<a href="https://zdoc.app/en/truffle-ai/dexto">English</a> |
<a href="https://zdoc.app/es/truffle-ai/dexto">Español</a> |
<a href="https://zdoc.app/fr/truffle-ai/dexto">français</a> |
<a href="https://zdoc.app/ja/truffle-ai/dexto">日本語</a> |
<a href="https://zdoc.app/ko/truffle-ai/dexto">한국어</a> |
<a href="https://zdoc.app/pt/truffle-ai/dexto">Português</a> |
<a href="https://zdoc.app/ru/truffle-ai/dexto">Русский</a> |
<a href="https://zdoc.app/zh/truffle-ai/dexto">中文</a>
</p>

<p align="center"><b>Um harness aberto de agentes para aplicações de IA — inclui um poderoso agente de programação.</b></p>

<div align="center">
  <img src=".github/assets/dexto_title.gif" alt="Dexto Demo" width="600" />
</div>

---

## O que é o Dexto?

O Dexto é um **agent harness** — a camada de orquestração que transforma LLMs em agentes confiáveis e com estado, capazes de executar ações, lembrar contexto e se recuperar de erros.

Pense nele como um sistema operacional para agentes de IA:

| Componente | Analogia | Papel |
|-----------|---------|------|
| **LLM** | CPU | Poder de processamento bruto |
| **Janela de contexto** | RAM | Memória de trabalho |
| **Dexto** | Sistema operacional | Orquestração, estado, ferramentas, recuperação |
| **Seu agente** | Aplicação | Lógica específica de domínio e clientes |

### Por que Dexto?

- **Orientado a configuração**: Defina agentes em YAML. Troque modelos e ferramentas sem mexer no código.
- **Completo de fábrica**: Gerenciamento de sessões, orquestração de ferramentas, memória, suporte multimodal e observabilidade — prontos para uso.
- **Execute em qualquer lugar**: Local, nuvem ou híbrido. CLI, Discord, Telegram ou incorporado no seu app.

### O que você pode construir

- **Agentes de programação** – Crie, depure e refatore código de forma autônoma
- **Agentes autônomos** – Planeje, execute e adapte-se aos objetivos do usuário
- **Companheiros digitais** – Assistentes que lembram o contexto e antecipam necessidades
- **Clientes e servidores MCP** – Conecte ferramentas, arquivos e APIs via Model Context Protocol
- **Sistemas multiagente** – Agentes que colaboram, delegam e resolvem tarefas complexas juntos

---

## Agente de programação

O Dexto vem com um **agente de programação pronto para produção** que você pode usar imediatamente pela CLI.

```bash
# Launch the coding agent (default)
dexto

# Or explicitly
dexto --agent coding-agent
```

**O que ele pode fazer:**
- Criar novos aplicativos do zero
- Ler, escrever e refatorar código em toda a sua base de código
- Executar comandos shell e rodar testes
- Gerar subagentes especializados para exploração e planejamento
- Lembrar contexto entre sessões com memória persistente
- Trabalhar com qualquer um dos mais de 50 LLMs (troque modelos no meio da conversa)

**Interfaces prontas para uso:**
- **CLI** – Nativa no terminal com `/commands`, saída em streaming e gerenciamento de sessões

O agente de programação é apenas um exemplo do que você pode construir. Crie seus próprios agentes definindo uma configuração YAML — mesma arquitetura, seu domínio.

---

## Início rápido

### Instalar

```bash
npm install -g dexto

# Alternative: native installer (no sudo)
# macOS / Linux / WSL
curl -fsSL https://dexto.ai/install | sh

# Windows PowerShell
irm https://dexto.ai/install.ps1 | iex

# Or build from source
git clone https://github.com/truffle-ai/dexto.git
cd dexto && pnpm install && pnpm install-cli
```

Atualização/desinstalação e solução de problemas de migração estão na documentação:
- Guia de instalação: https://cli.dexto.ai/docs/getting-started/installation
- Referência de comandos CLI: https://cli.dexto.ai/docs/guides/cli/overview

### Executar

```bash
# Start Dexto (first run: `dexto login`, or set a provider key such as ANTHROPIC_API_KEY)
dexto
```

**Mais opções:**

```bash
dexto -p "create a landing page for a coffee shop" # One-shot task
dexto --auto-approve "refactor this codebase"      # Skip confirmations
dexto -m claude-sonnet-4-5-20250929                # Switch models
dexto --help                                       # Explore all options
```

**Dentro da CLI interativa**, digite `/` para explorar comandos — trocar modelos, gerenciar sessões, configurar ferramentas e muito mais.

### Gerenciar configurações

Troque de modelo com `/model` dentro da CLI interativa ou passe `-m <model>`.

Os logs são armazenados em `~/.dexto/logs/`. Use `DEXTO_LOG_LEVEL=debug` para saída detalhada.

---

## Recursos principais

### 50+ LLMs, troca instantânea

Troque de modelo no meio da conversa — sem alterações de código, sem reinicializações.

| Provedor | Modelos |
|----------|--------|
| **OpenAI** | gpt-5.2, gpt-5.2-pro, gpt-5.2-codex, o4-mini |
| **Anthropic** | Claude Sonnet, Opus, Haiku (com pensamento estendido) |
| **Google** | Gemini 3 Pro, 2.5 Pro/Flash |
| **Groq** | Llama 4, Qwen, DeepSeek |
| **xAI** | Grok 4, Grok 3 |
| **Local** | Ollama, GGUF via node-llama-cpp (Llama, Qwen, Mistral, etc.) |
| **+ Gateways** | OpenRouter, AWS Bedrock, Vertex AI, LiteLLM |

**Execute localmente para privacidade**: Modelos locais mantêm os dados na sua máquina com detecção automática de GPU (Metal, CUDA, Vulkan).

### Integração MCP (30+ ferramentas)

Conecte-se a servidores Model Context Protocol — Puppeteer, Linear, ElevenLabs, Firecrawl, Sora e muito mais.

```yaml
# agents/my-agent.yml
mcpServers:
  filesystem:
    type: stdio
    command: npx
    args: ['-y', '@modelcontextprotocol/server-filesystem', '.']
  browser:
    type: stdio
    command: npx
    args: ['-y', '@anthropics/mcp-server-puppeteer']
```

Navegue e adicione servidores pelos comandos `/mcp` na CLI.

### Controles Human-in-the-Loop

Controle refinado sobre o que o seu agente pode fazer:

```yaml
permissions:
  mode: asks-you         # Asks you: approve file edits, shell commands and other changes
  # mode: full-access    # Full access: run tools without asking
  toolPolicies:
    alwaysAllow:
      - mcp--filesystem--read_file
      - mcp--filesystem--list_directory
```

Os agentes lembram quais ferramentas você aprovou por sessão.

### Sessões persistentes e memória

As conversas persistem entre reinicializações. Crie memórias que moldam o comportamento do agente.

```bash
# Continue last conversation
dexto -c

# Resume specific session
dexto -r session-abc123

# Read a chat's messages
dexto chat history session-abc123 --local
```

### Sistemas multiagente

Agentes podem gerar subagentes especializados para lidar com subtarefas complexas. O agente de programação usa isso para delegar exploração:

```yaml
# In your agent config
tools:
  - type: agent-spawner
    allowedAgents: ["explore-agent"]
    maxConcurrentAgents: 5
    defaultTimeout: 300000  # 5 minutes
```

**Subagentes integrados:**
- **explore-agent** – Exploração rápida e somente leitura da base de código

Qualquer agente no [Registro de Agentes](#agent-registry) pode ser iniciado como subagente — incluindo agentes personalizados que você criar e registrar.

Subagentes são executados de forma efêmera, fazem limpeza automática após a conclusão e encaminham aprovações de ferramentas para o agente pai — assim os usuários veem um único fluxo de aprovação unificado.

---

## Modos de execução

| Modo | Comando | Caso de uso |
|------|---------|----------|
| **CLI** | `dexto` | Chat interativo no terminal |
| **Headless** | `dexto run "task"` | Uma tarefa; JSON quando usado em pipe |

Integrações de plataforma: [Discord](examples/discord-bot/), [Telegram](examples/telegram-bot/)

---

## Dexto Agents SDK

Construa agentes de IA programaticamente. Tudo o que a CLI faz, seu código também pode fazer.

```bash
npm install @dexto/core
```

```typescript
import { DextoAgent } from '@dexto/core';

const agent = new DextoAgent({
  llm: { provider: 'openai', model: 'gpt-5.2', apiKey: process.env.OPENAI_API_KEY }
});
await agent.start();

const session = await agent.createSession();
const response = await agent.generate('What is TypeScript?', session.id);
console.log(response.content);

// Streaming
for await (const event of await agent.stream('Write a story', session.id)) {
  if (event.name === 'llm:chunk') process.stdout.write(event.content);
}

// Multimodal
await agent.generate([
  { type: 'text', text: 'Describe this image' },
  { type: 'image', image: base64Data, mimeType: 'image/png' }
], session.id);

// Switch models mid-conversation
await agent.switchLLM({ model: 'claude-sonnet-4-5-20250929' });
```

**Iniciar um servidor programaticamente:**

Inicie um servidor Dexto programaticamente para expor APIs REST e de streaming SSE para interagir e gerenciar o backend do seu agente.

```typescript
import { DextoAgent } from '@dexto/core';
import { loadAgentConfig, startHonoApiServer } from 'dexto';

const config = await loadAgentConfig('./agents/my-agent.yml');
const agent = new DextoAgent(config);
const { server } = await startHonoApiServer(agent, 3001);
// POST /api/message, GET /api/sessions, etc.
```

Isso inicia um servidor HTTP com APIs REST e SSE completas, permitindo integração com frontends web, webhooks e outros serviços. Consulte a [Documentação da API REST](https://cli.dexto.ai/api/rest/) para ver os endpoints disponíveis.

<details>
<summary><strong>Uso avançado do SDK</strong></summary>

### Gerenciamento de sessões

Crie e gerencie múltiplas sessões de conversa com armazenamento persistente.

```typescript
const agent = new DextoAgent(config);
await agent.start();

// Create and manage sessions
const session = await agent.createSession('user-123');
await agent.generate('Hello, how can you help me?', session.id);

// List and manage sessions
const sessions = await agent.listSessions();
const history = await agent.getSessionHistory('user-123');
await agent.deleteSession('user-123');

// Search across conversations
const results = await agent.searchMessages('bug fix', { limit: 10 });
```

### Gerenciamento de LLMs

Alterne entre modelos e provedores dinamicamente.

```typescript
// Get current configuration
const currentLLM = agent.getCurrentLLMConfig();

// Switch models (provider inferred automatically)
await agent.switchLLM({ model: 'gpt-5.2' });
await agent.switchLLM({ model: 'claude-sonnet-4-5-20250929' });

// Switch model for a specific session
await agent.switchLLM({ model: 'gpt-5.2' }, 'session-123');

// Get supported providers and models
const providers = agent.getSupportedProviders();
const models = agent.getSupportedModels();
```

### Gerenciador MCP

Para gerenciamento avançado de servidores MCP, use o MCPManager diretamente.

```typescript
import { MCPManager } from '@dexto/core';

const manager = new MCPManager();

// Connect to MCP servers
await manager.connectServer('filesystem', {
  type: 'stdio',
  command: 'npx',
  args: ['-y', '@modelcontextprotocol/server-filesystem', '.']
});

// Access tools, prompts, and resources
const tools = await manager.getAllTools();
const prompts = await manager.getAllPrompts();
const resources = await manager.getAllResources();

// Execute tools
const result = await manager.executeTool('readFile', { path: './README.md' });

await manager.disconnectAll();
```

### Armazenamento e persistência

Configure backends de armazenamento para produção.

```yaml
# agents/production-agent.yml
storage:
  cache:
    type: redis
    url: $REDIS_URL
  database:
    type: postgres
    connectionString: $POSTGRES_CONNECTION_STRING

sessions:
  maxSessions: 1000
  sessionTTL: 86400000  # 24 hours
```

**Backends suportados:**
- **Cache**: Redis, em memória
- **Banco de dados**: PostgreSQL, SQLite, em memória

Consulte o [guia de configuração de armazenamento](https://cli.dexto.ai/docs/guides/configuring-dexto/storage) para detalhes.

</details>

---

## Registro de Agentes

Agentes pré-construídos para casos de uso comuns:

```bash
dexto --agent coding-agent
dexto --agent ./my-agent.yml
```

**Disponíveis:** Programação, Podcast, Editor de Imagens, Vídeo (Sora), Banco de Dados, GitHub, Triagem (multiagente) e mais.

Veja o [Registro de Agentes](https://cli.dexto.ai/docs/guides/agent-registry) completo.

---

## Configuração de Agentes

O Dexto trata cada configuração como um agente único, permitindo definir e salvar combinações de LLMs, servidores, opções de armazenamento etc. de acordo com suas necessidades para facilitar a portabilidade. Defina agentes em YAML versionado. Altere o arquivo, recarregue e converse — estado, memória e ferramentas são atualizados automaticamente.

```yaml
# agents/production-agent.yml
llm:
  provider: anthropic
  model: claude-sonnet-4-5-20250929
  apiKey: $ANTHROPIC_API_KEY

mcpServers:
  filesystem:
    type: stdio
    command: npx
    args: ['-y', '@modelcontextprotocol/server-filesystem', '.']

systemPrompt: |
  You are a helpful assistant with filesystem access.

storage:
  cache:
    type: redis
    url: $REDIS_URL
  database:
    type: postgres
    connectionString: $POSTGRES_CONNECTION_STRING

permissions:
  mode: asks-you
```

### Provedores de LLM

Alterne entre provedores instantaneamente — sem necessidade de alterações de código.

#### Provedores integrados

| Provedor | Modelos | Configuração |
|----------|--------|-------|
| **OpenAI** | `gpt-5.2`, `gpt-5.2-pro`, `gpt-5.2-codex`, `o4-mini` | Chave de API |
| **Anthropic** | `claude-sonnet-4-5-20250929`, `claude-opus-4-5-20250929`, pensamento estendido | Chave de API |
| **Google** | `gemini-3-pro`, `gemini-2.5-pro`, `gemini-2.5-flash` | Chave de API |
| **Groq** | `llama-4-scout`, `qwen-qwq`, `deepseek-r1-distill` | Chave de API |
| **xAI** | `grok-4`, `grok-3`, `grok-3-fast` | Chave de API |
| **Cohere** | `command-r-plus`, `command-r` | Chave de API |

#### Modelos locais (privacidade em primeiro lugar)

| Provedor | Modelos | Configuração |
|----------|--------|-------|
| **Ollama** | Llama, Qwen, Mistral, DeepSeek, etc. | Instalação local |
| **node-llama-cpp** | Qualquer modelo GGUF | Integrado (detecção automática de GPU: Metal, CUDA, Vulkan) |

#### Plataformas em nuvem

| Provedor | Modelos | Configuração |
|----------|--------|-------|
| **AWS Bedrock** | Claude, Llama, Mistral | Credenciais da AWS |
| **Google Vertex AI** | Gemini, Claude | Credenciais do GCP |

#### Provedores Gateway

| Provedor | Acesso | Configuração |
|----------|--------|-------|
| **OpenRouter** | 100+ modelos de múltiplos provedores | Chave de API |
| **LiteLLM** | API unificada para qualquer provedor | Auto-hospedado ou chave de API |
| **Glama** | Gateway multiproveedor | Chave de API |

```bash
# Switch models via CLI
dexto -m claude-sonnet-4-5-20250929
dexto -m gemini-2.5-pro
dexto -m llama-4-scout
```

Alterne dentro da CLI interativa (`/model`) sem alterações na configuração.

Consulte o [Guia de Configuração](https://cli.dexto.ai/docs/category/agent-configuration-guide).

---

## Demos e Exemplos

| Editor de Imagens | Loja MCP | Agentes Portáteis |
|:---:|:---:|:---:|
| <img src=".github/assets/image_editor_demo.gif" alt="Image Editor" width="280"/> | <img src=".github/assets/mcp_store_demo.gif" alt="MCP Store" width="280"/> | <img src=".github/assets/portable_agent_demo.gif" alt="Portable Agents" width="280"/> |
| Detecção e anotação facial usando OpenCV | Navegue e adicione MCPs | Use agentes no Cursor, Claude Code via MCP|

<details>
<summary><strong>Mais exemplos</strong></summary>

### Agente de Programação
Construa aplicações a partir de linguagem natural:
```bash
dexto --agent coding-agent
# "Create a snake game and open it in the browser"
```
<img src=".github/assets/coding_agent_demo.gif" alt="Coding Agent Demo" width="600"/>

### Agente de Podcast
Gere conteúdo em áudio com múltiplos locutores:
```bash
dexto --agent podcast-agent
```
<img src="https://github.com/user-attachments/assets/cfd59751-3daa-4ccd-97b2-1b2862c96af1" alt="Podcast Agent Demo" width="600"/>

### Sistema de Memória
Contexto persistente que molda o comportamento:
<img src=".github/assets/memory_demo.gif" alt="Memory Demo" width="600">

### Formulários Dinâmicos
Agentes geram formulários para entrada estruturada:
<img src=".github/assets/user_form_demo.gif" alt="User Form Demo" width="600">

### Automação de Navegador
<a href="https://youtu.be/C-Z0aVbl4Ik">
  <img src="https://github.com/user-attachments/assets/3f5be5e2-7a55-4093-a071-8c52f1a83ba3" alt="Amazon Shopping Demo" width="600"/>
</a>

### MCP Playground
Teste ferramentas antes de implantar:
<img src=".github/assets/playground_demo.gif" alt="Playground Demo" width="600">

</details>

---

<details>
<summary><strong>Referência da CLI</strong></summary>

```text
Usage: dexto [options] [command]

  dexto                    Start the interactive CLI
  dexto -p "query"         Start the CLI and run the prompt
  dexto run "query"        Run one headless task
  dexto -c                 Continue last conversation
  dexto -r <id>            Resume specific session

Options:
  -a, --agent <path>       Agent config file or ID
  -m, --model <model>      LLM model to use
  --auto-approve           Skip tool confirmations
  --no-elicitation         Disable elicitation prompts

Commands:
  login | logout | whoami  Sign in to Dexto
  chat list|get|start      Your cloud chats (chat list --local: this machine's)
  cloud, workspace, ...    Dexto Cloud and your workspace
```

Referência completa: `dexto --help`

</details>

---

## Documentação

- **[Início Rápido](https://cli.dexto.ai/docs/getting-started/intro/)** – Comece a rodar em minutos
- **[Guia de Configuração](https://cli.dexto.ai/docs/category/guides/)** – Agentes, LLMs, ferramentas
- **[Referência do SDK](https://cli.dexto.ai/api/sdk/dexto-agent)** – Uso programático
- **[API REST](https://cli.dexto.ai/api/rest/)** – Endpoints HTTP

---

## Telemetria

Coletamos dados de uso anônimos (sem informações pessoais ou sensíveis) para ajudar a melhorar o Dexto. Isso inclui:

- Comandos utilizados
- Tempo de execução dos comandos
- Ocorrências de erros
- Informações do sistema (SO, versão do Node)
- Modelos de LLM utilizados

Para desativar:

Defina a variável de ambiente `DEXTO_ANALYTICS_DISABLED=1`

---

## Contribuindo

Consulte [CONTRIBUTING.md](./CONTRIBUTING.md).

---

## Comunidade

Construído pela [Truffle AI](https://www.trytruffle.ai). Entre no [Discord](https://discord.gg/GFzWFAAZcm) para suporte.

Se você achar o Dexto útil, dê-nos uma ⭐ no GitHub — ajuda muito!

[![Twitter Follow](https://img.shields.io/twitter/follow/Dexto?style=social)](https://x.com/intent/user?screen_name=dexto_ai)
[![Twitter Follow](https://img.shields.io/twitter/follow/Rahul?style=social)](https://x.com/intent/user?screen_name=Road_Kill11)
[![Twitter Follow](https://img.shields.io/twitter/follow/Shaunak?style=social)](https://x.com/intent/user?screen_name=shaun5k_)

---

## Contribuidores

[![Contributors](https://contrib.rocks/image?repo=truffle-ai/dexto)](https://github.com/truffle-ai/dexto/graphs/contributors)

---

## Licença

Elastic License 2.0. Veja [LICENSE](LICENSE).
