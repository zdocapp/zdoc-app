Dexto 2.0 CLI: gestiona tus agentes en la nube de Dexto, chats, sandboxes y Sites, y ejecuta agentes de IA en tu terminal.

Funciona con Node.js 20 o superior; se recomienda 22. Usa npm. Instala una vez:

```sh
npm install -g dexto
```

Si npm falla con EACCES, no uses sudo; usa el [script de instalación](https://www.dexto.ai/docs/cli/#install-script)
(se instala en `~/.dexto`, sin permisos de administrador).

`dexto login --device` imprime un enlace y un código en stderr, y luego espera la aprobación. Ejecútalo de forma que puedas
leer su salida mientras espera y pasa ambos datos a la persona.
No apruebes el inicio de sesión en su nombre. Comprueba el primer resultado de la cuenta:

```sh
dexto whoami --json
```

El éxito es código de salida 0 con la identidad de tu cuenta. Los comandos de cuenta sin sesión iniciada salen con código 3 y
`needs_sign_in`; en una máquina headless, ejecuta `dexto login --device` y vuelve a intentarlo. La instalación y
`dexto --version` no requieren inicio de sesión. Las solicitudes de cuenta y espacio de trabajo sí; las ejecuciones de modelos también necesitan un
modelo configurado o créditos. Esta comprobación no inicia ninguna ejecución de modelo.

Orden de autenticación: cada comando usa primero `--api-key`, luego `DEXTO_API_KEY` y después la sesión guardada de `dexto login` del perfil o una clave API guardada, de modo que una clave definida para una ejecución (incluida una en un archivo `.env`) prevalece sobre una sesión iniciada y factura a su propia organización. Desdefine `DEXTO_API_KEY` para usar la sesión iniciada; `dexto whoami` indica cuál se está usando.

Los nuevos usuarios que se registren con Google o GitHub reciben un crédito de uso único de 5 $ por correo verificado.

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

<p align="center"><b>Un entorno de ejecución abierto para aplicaciones de IA — incluye un potente agente de programación.</b></p>

<div align="center">
  <img src=".github/assets/dexto_title.gif" alt="Dexto Demo" width="600" />
</div>

---

## ¿Qué es Dexto?

Dexto es un **agent harness** — la capa de orquestación que convierte a los LLMs en agentes fiables y con estado, capaces de ejecutar acciones, recordar contexto y recuperarse de errores.

Piensa en él como un sistema operativo para agentes de IA:

| Componente | Analogía | Rol |
|-----------|---------|------|
| **LLM** | CPU | Potencia de procesamiento en bruto |
| **Ventana de contexto** | RAM | Memoria de trabajo |
| **Dexto** | Sistema operativo | Orquestación, estado, herramientas, recuperación |
| **Tu agente** | Aplicación | Lógica específica del dominio y clientes |

### ¿Por qué Dexto?

- **Basado en configuración**: Define agentes en YAML. Cambia modelos y herramientas sin tocar código.
- **Todo incluido**: Gestión de sesiones, orquestación de herramientas, memoria, soporte multimodal y observabilidad listos para usar.
- **Ejecuta en cualquier lugar**: Local, nube o híbrido. CLI, Discord, Telegram o integrado en tu aplicación.

### Qué puedes construir

- **Agentes de programación** – Crea, depura y refactoriza código de forma autónoma
- **Agentes autónomos** – Planifica, ejecuta y adáptate a los objetivos del usuario
- **Compañeros digitales** – Asistentes que recuerdan el contexto y anticipan necesidades
- **Clientes y servidores MCP** – Conecta herramientas, archivos y APIs mediante Model Context Protocol
- **Sistemas multiagente** – Agentes que colaboran, delegan y resuelven tareas complejas juntos

---

## Agente de programación

Dexto incluye un **agente de programación listo para producción** que puedes usar de inmediato desde la CLI.

```bash
# Launch the coding agent (default)
dexto

# Or explicitly
dexto --agent coding-agent
```

**Qué puede hacer:**
- Crear nuevas aplicaciones desde cero
- Leer, escribir y refactorizar código en toda tu base de código
- Ejecutar comandos de shell y correr pruebas
- Lanzar subagentes especializados para exploración y planificación
- Recordar el contexto entre sesiones con memoria persistente
- Trabajar con cualquiera de los más de 50 LLMs (cambia de modelo en mitad de una conversación)

**Interfaces listas para usar:**
- **CLI** – Nativa en terminal con `/commands`, salida en streaming y gestión de sesiones

El agente de programación es solo un ejemplo de lo que puedes construir. Crea tus propios agentes definiendo una configuración YAML: misma arquitectura, tu dominio.

---

## Inicio rápido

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

La actualización, desinstalación y solución de problemas de migración están en la documentación:
- Guía de instalación: https://cli.dexto.ai/docs/getting-started/installation
- Referencia de comandos CLI: https://cli.dexto.ai/docs/guides/cli/overview

### Ejecutar

```bash
# Start Dexto (first run: `dexto login`, or set a provider key such as ANTHROPIC_API_KEY)
dexto
```

**Más opciones:**

```bash
dexto -p "create a landing page for a coffee shop" # One-shot task
dexto --auto-approve "refactor this codebase"      # Skip confirmations
dexto -m claude-sonnet-4-5-20250929                # Switch models
dexto --help                                       # Explore all options
```

**Dentro de la CLI interactiva**, escribe `/` para explorar comandos: cambiar modelos, gestionar sesiones, configurar herramientas y más.

### Gestionar ajustes

Cambia de modelo con `/model` dentro de la CLI interactiva o pasa `-m <model>`.

Los registros se guardan en `~/.dexto/logs/`. Usa `DEXTO_LOG_LEVEL=debug` para obtener salida detallada.

---

## Características principales

### Más de 50 LLMs, cambio instantáneo

Cambia de modelo en mitad de la conversación: sin cambios de código, sin reinicios.

| Proveedor | Modelos |
|----------|--------|
| **OpenAI** | gpt-5.2, gpt-5.2-pro, gpt-5.2-codex, o4-mini |
| **Anthropic** | Claude Sonnet, Opus, Haiku (con pensamiento extendido) |
| **Google** | Gemini 3 Pro, 2.5 Pro/Flash |
| **Groq** | Llama 4, Qwen, DeepSeek |
| **xAI** | Grok 4, Grok 3 |
| **Local** | Ollama, GGUF mediante node-llama-cpp (Llama, Qwen, Mistral, etc.) |
| **+ Gateways** | OpenRouter, AWS Bedrock, Vertex AI, LiteLLM |

**Ejecuta en local para privacidad**: Los modelos locales mantienen los datos en tu máquina con detección automática de GPU (Metal, CUDA, Vulkan).

### Integración MCP (más de 30 herramientas)

Conéctate a servidores de Model Context Protocol: Puppeteer, Linear, ElevenLabs, Firecrawl, Sora y más.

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

Explora y añade servidores mediante los comandos `/mcp` en la CLI.

### Controles Human-in-the-Loop

Control granular sobre lo que tu agente puede hacer:

```yaml
permissions:
  mode: asks-you         # Asks you: approve file edits, shell commands and other changes
  # mode: full-access    # Full access: run tools without asking
  toolPolicies:
    alwaysAllow:
      - mcp--filesystem--read_file
      - mcp--filesystem--list_directory
```

Los agentes recuerdan qué herramientas has aprobado por sesión.

### Sesiones persistentes y memoria

Las conversaciones persisten entre reinicios. Crea memorias que moldean el comportamiento del agente.

```bash
# Continue last conversation
dexto -c

# Resume specific session
dexto -r session-abc123

# Read a chat's messages
dexto chat history session-abc123 --local
```

### Sistemas multiagente

Los agentes pueden lanzar subagentes especializados para resolver subtareas complejas. El agente de programación usa esto para delegar la exploración:

```yaml
# In your agent config
tools:
  - type: agent-spawner
    allowedAgents: ["explore-agent"]
    maxConcurrentAgents: 5
    defaultTimeout: 300000  # 5 minutes
```

**Subagentes integrados:**
- **explore-agent** – Exploración rápida y de solo lectura de la base de código

Cualquier agente en el [Registro de agentes](#agent-registry) puede lanzarse como subagente, incluidos los agentes personalizados que crees y registres.

Los subagentes se ejecutan de forma efímera, se limpian automáticamente al finalizar y reenvían las aprobaciones de herramientas al agente padre, de modo que los usuarios ven un único flujo de aprobación unificado.

---

## Modos de ejecución

| Modo | Comando | Caso de uso |
|------|---------|----------|
| **CLI** | `dexto` | Chat interactivo en la terminal |
| **Headless** | `dexto run "task"` | Una tarea; JSON al usar tubería |

Integraciones de plataforma: [Discord](examples/discord-bot/), [Telegram](examples/telegram-bot/)

---

## Dexto Agents SDK

Crea agentes de IA de forma programática. Todo lo que hace la CLI, tu código también puede hacerlo.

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

**Iniciar un servidor de forma programática:**

Inicia un servidor Dexto de forma programática para exponer APIs REST y de streaming SSE para interactuar y gestionar el backend de tu agente.

```typescript
import { DextoAgent } from '@dexto/core';
import { loadAgentConfig, startHonoApiServer } from 'dexto';

const config = await loadAgentConfig('./agents/my-agent.yml');
const agent = new DextoAgent(config);
const { server } = await startHonoApiServer(agent, 3001);
// POST /api/message, GET /api/sessions, etc.
```

Esto inicia un servidor HTTP con APIs REST y SSE completas, lo que permite la integración con frontends web, webhooks y otros servicios. Consulta la [Documentación de la API REST](https://cli.dexto.ai/api/rest/) para ver los endpoints disponibles.

<details>
<summary><strong>Uso avanzado del SDK</strong></summary>

### Gestión de sesiones

Crea y gestiona múltiples sesiones de conversación con almacenamiento persistente.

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

### Gestión de LLMs

Cambia entre modelos y proveedores de forma dinámica.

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

### Gestor MCP

Para una gestión avanzada de servidores MCP, usa directamente MCPManager.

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

### Almacenamiento y persistencia

Configura backends de almacenamiento para producción.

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

**Backends compatibles:**
- **Caché**: Redis, en memoria
- **Base de datos**: PostgreSQL, SQLite, en memoria

Consulta la [guía de configuración de almacenamiento](https://cli.dexto.ai/docs/guides/configuring-dexto/storage) para más detalles.

</details>

---

## Registro de agentes

Agentes preconstruidos para casos de uso comunes:

```bash
dexto --agent coding-agent
dexto --agent ./my-agent.yml
```

**Disponibles:** Programación, Podcast, Editor de imágenes, Video (Sora), Base de datos, GitHub, Triaje (multiagente) y más.

Consulta el [Registro de agentes](https://cli.dexto.ai/docs/guides/agent-registry) completo.

---

## Configuración de agentes

Dexto trata cada configuración como un agente único, permitiéndote definir y guardar combinaciones de LLMs, servidores, opciones de almacenamiento, etc. según tus necesidades para facilitar la portabilidad. Define agentes en YAML controlado por versiones. Modifica el archivo, recarga y chatea: el estado, la memoria y las herramientas se actualizan automáticamente.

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

### Proveedores de LLM

Cambia entre proveedores al instante, sin necesidad de cambios de código.

#### Proveedores integrados

| Proveedor | Modelos | Configuración |
|----------|--------|-------|
| **OpenAI** | `gpt-5.2`, `gpt-5.2-pro`, `gpt-5.2-codex`, `o4-mini` | Clave API |
| **Anthropic** | `claude-sonnet-4-5-20250929`, `claude-opus-4-5-20250929`, pensamiento extendido | Clave API |
| **Google** | `gemini-3-pro`, `gemini-2.5-pro`, `gemini-2.5-flash` | Clave API |
| **Groq** | `llama-4-scout`, `qwen-qwq`, `deepseek-r1-distill` | Clave API |
| **xAI** | `grok-4`, `grok-3`, `grok-3-fast` | Clave API |
| **Cohere** | `command-r-plus`, `command-r` | Clave API |

#### Modelos locales (privacidad ante todo)

| Proveedor | Modelos | Configuración |
|----------|--------|-------|
| **Ollama** | Llama, Qwen, Mistral, DeepSeek, etc. | Instalación local |
| **node-llama-cpp** | Cualquier modelo GGUF | Incluido (detección automática de GPU: Metal, CUDA, Vulkan) |

#### Plataformas en la nube

| Proveedor | Modelos | Configuración |
|----------|--------|-------|
| **AWS Bedrock** | Claude, Llama, Mistral | Credenciales de AWS |
| **Google Vertex AI** | Gemini, Claude | Credenciales de GCP |

#### Proveedores de pasarela

| Proveedor | Acceso | Configuración |
|----------|--------|-------|
| **OpenRouter** | Más de 100 modelos de múltiples proveedores | Clave API |
| **LiteLLM** | API unificada para cualquier proveedor | Autoalojado o clave API |
| **Glama** | Pasarela multiproveedor | Clave API |

```bash
# Switch models via CLI
dexto -m claude-sonnet-4-5-20250929
dexto -m gemini-2.5-pro
dexto -m llama-4-scout
```

Cambia dentro de la CLI interactiva (`/model`) sin modificar la configuración.

Consulta la [Guía de configuración](https://cli.dexto.ai/docs/category/agent-configuration-guide).

---

## Demos y ejemplos

| Editor de imágenes | Tienda MCP | Agentes portátiles |
|:---:|:---:|:---:|
| <img src=".github/assets/image_editor_demo.gif" alt="Image Editor" width="280"/> | <img src=".github/assets/mcp_store_demo.gif" alt="MCP Store" width="280"/> | <img src=".github/assets/portable_agent_demo.gif" alt="Portable Agents" width="280"/> |
| Detección facial y anotación con OpenCV | Explora y añade MCPs | Usa agentes en Cursor, Claude Code vía MCP|

<details>
<summary><strong>Más ejemplos</strong></summary>

### Agente de programación
Crea aplicaciones a partir de lenguaje natural:
```bash
dexto --agent coding-agent
# "Create a snake game and open it in the browser"
```
<img src=".github/assets/coding_agent_demo.gif" alt="Coding Agent Demo" width="600"/>

### Agente de podcast
Genera contenido de audio con múltiples voces:
```bash
dexto --agent podcast-agent
```
<img src="https://github.com/user-attachments/assets/cfd59751-3daa-4ccd-97b2-1b2862c96af1" alt="Podcast Agent Demo" width="600"/>

### Sistema de memoria
Contexto persistente que moldea el comportamiento:
<img src=".github/assets/memory_demo.gif" alt="Memory Demo" width="600">

### Formularios dinámicos
Los agentes generan formularios para entrada estructurada:
<img src=".github/assets/user_form_demo.gif" alt="User Form Demo" width="600">

### Automatización del navegador
<a href="https://youtu.be/C-Z0aVbl4Ik">
  <img src="https://github.com/user-attachments/assets/3f5be5e2-7a55-4093-a071-8c52f1a83ba3" alt="Amazon Shopping Demo" width="600"/>
</a>

### Playground MCP
Prueba herramientas antes de desplegar:
<img src=".github/assets/playground_demo.gif" alt="Playground Demo" width="600">

</details>

---

<details>
<summary><strong>Referencia de la CLI</strong></summary>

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

Referencia completa: `dexto --help`

</details>

---

## Documentación

- **[Inicio rápido](https://cli.dexto.ai/docs/getting-started/intro/)** – Comienza en minutos
- **[Guía de configuración](https://cli.dexto.ai/docs/category/guides/)** – Agentes, LLMs, herramientas
- **[Referencia del SDK](https://cli.dexto.ai/api/sdk/dexto-agent)** – Uso programático
- **[API REST](https://cli.dexto.ai/api/rest/)** – Endpoints HTTP

---

## Telemetría

Recopilamos datos de uso anónimos (sin información personal ni sensible) para ayudar a mejorar Dexto. Esto incluye:

- Comandos utilizados
- Tiempo de ejecución de comandos
- Errores ocurridos
- Información del sistema (SO, versión de Node)
- Modelos LLM utilizados

Para desactivarlo:

Establece la variable de entorno `DEXTO_ANALYTICS_DISABLED=1`

---

## Contribuir

Consulta [CONTRIBUTING.md](./CONTRIBUTING.md).

---

## Comunidad

Creado por [Truffle AI](https://www.trytruffle.ai). Únete a [Discord](https://discord.gg/GFzWFAAZcm) para obtener soporte.

Si Dexto te resulta útil, danos una ⭐ en GitHub: ¡ayuda mucho!

[![Twitter Follow](https://img.shields.io/twitter/follow/Dexto?style=social)](https://x.com/intent/user?screen_name=dexto_ai)
[![Twitter Follow](https://img.shields.io/twitter/follow/Rahul?style=social)](https://x.com/intent/user?screen_name=Road_Kill11)
[![Twitter Follow](https://img.shields.io/twitter/follow/Shaunak?style=social)](https://x.com/intent/user?screen_name=shaun5k_)

---

## Colaboradores

[![Contributors](https://contrib.rocks/image?repo=truffle-ai/dexto)](https://github.com/truffle-ai/dexto/graphs/contributors)

---

## Licencia

Elastic License 2.0. Consulta [LICENSE](LICENSE).
