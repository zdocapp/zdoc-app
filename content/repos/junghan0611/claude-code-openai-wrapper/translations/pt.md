# Claude Code OpenAI API Wrapper

Um wrapper compatível com a API OpenAI para o Claude Code, permitindo usar o Claude Code com qualquer biblioteca cliente da OpenAI. **Agora com o Claude Agent SDK oficial v0.1.36** com autenticação e recursos aprimorados.

---

## Branch ko: Integração Doom Emacs + gptel

<!-- Keep these links. Translations will automatically update with the README. -->
[Deutsch](https://zdoc.app/de/junghan0611/claude-code-openai-wrapper) | 
[English](https://zdoc.app/en/junghan0611/claude-code-openai-wrapper) | 
[Español](https://zdoc.app/es/junghan0611/claude-code-openai-wrapper) | 
[français](https://zdoc.app/fr/junghan0611/claude-code-openai-wrapper) | 
[日本語](https://zdoc.app/ja/junghan0611/claude-code-openai-wrapper) | 
[한국어](https://zdoc.app/ko/junghan0611/claude-code-openai-wrapper) | 
[Português](https://zdoc.app/pt/junghan0611/claude-code-openai-wrapper) | 
[Русский](https://zdoc.app/ru/junghan0611/claude-code-openai-wrapper) | 
[中文](https://zdoc.app/zh/junghan0611/claude-code-openai-wrapper)

> **Esta seção é específica do fork da branch `ko`. Para os recursos upstream, veja abaixo.**

Este fork é otimizado para usuários de **Doom Emacs + gptel** que desejam usar a assinatura de taxa fixa do Claude Code por meio de uma API compatível com OpenAI.

### Início rápido (usuários de gptel)

```bash
# Clone ko branch
git clone -b ko https://github.com/junghan0611/claude-code-openai-wrapper
cd claude-code-openai-wrapper

# Start with Nix (recommended)
nix develop
./run.sh

# Or with Poetry
poetry install && ./run.sh
```

### Configuração do gptel (Emacs)

```elisp
(setq gptel-claude-code-backend
      (gptel-make-openai "Claude-Code"
        :host "localhost:8000"
        :endpoint "/v1/chat/completions"
        :protocol "http"
        :stream t
        :key "not-needed"
        :models '((claude-sonnet-4-6
                   :description "Fast + intelligent, best value"
                   :capabilities (tool-use))
                  (claude-opus-4-6
                   :description "Most intelligent model"
                   :capabilities (tool-use))
                  (claude-sonnet-4-5-20250929
                   :description "Sonnet 4.5 legacy"
                   :capabilities (tool-use)))))

;; Enable Claude Code tools (Read, Write, Bash, WebSearch, etc.)
(advice-add 'gptel--request-data :around #'gptel--claude-code-add-enable-tools)
```

### Otimização de desempenho (exclusivo da branch ko)

Duas variáveis de ambiente oferecem **resposta ~57% mais rápida** (10 s → 4,3 s):

| Variável | Padrão | Efeito |
|----------|---------|--------|
| `CLAUDE_INDEPENDENT_MODE` | `true` | Desativa MCP/plugins (-31%) |
| `CLAUDE_MINIMAL_TOOLS` | `true` | Usa apenas 8 ferramentas principais (-39%) |

**Ferramentas principais preservadas:** Bash, Glob, Grep, Read, Edit, Write, WebFetch, WebSearch

### Recursos da branch ko

- **Suporte ao NixOS** via `flake.nix`
- **Otimizações de desempenho** (Independent Mode, Minimal Tools)
- **Banner de inicialização limpo** com exibição de modo
- **Rastreamento de issues bd (beads)** para desenvolvimento

### Arquivos relacionados

- Configuração do gptel: `~/sync/emacs/doomemacs-config/lisp/ai-gptel.el`
- Executor Docker: `~/sync/emacs/doomemacs-config/docker/claude-wrapper/run.sh`
- Arquitetura: `docs/ARCHITECTURE_ANALYSIS.md`
- Registro de alterações: `CHANGELOG.md`

---

## Versão

**Versão atual:** 2.2.0
- **Página inicial interativa:** Explorador de API na URL raiz com testes de endpoints ao vivo
- **Anthropic Messages API:** Endpoint nativo `/v1/messages` ao lado do formato OpenAI
- **Seleção explícita de autenticação:** Nova variável de ambiente `CLAUDE_AUTH_METHOD` para controle de autenticação
- **Correção na execução de ferramentas:** `enable_tools: true` agora habilita corretamente as ferramentas do Claude Code

**Atualizando da v1.x?**
1. Baixe o código mais recente: `git pull origin main`
2. Atualize as dependências: `poetry install`
3. Reinicie o servidor — pronto!

**Recursos de migração:**
- [MIGRATION_STATUS.md](./MIGRATION_STATUS.md) - Status detalhado da migração v2.0.0
- [UPGRADE_PLAN.md](./UPGRADE_PLAN.md) - Estratégia abrangente de migração e detalhes técnicos

## Status

🎉 **Pronto para produção** - Todos os principais recursos funcionando e testados:
- ✅ Endpoint de chat completions com o **Claude Agent SDK oficial v0.1.36**
- ✅ **Anthropic Messages API** (`/v1/messages`) para compatibilidade nativa
- ✅ Respostas com streaming e sem streaming
- ✅ Compatibilidade total com o SDK da OpenAI
- ✅ **Página inicial interativa** com explorador de API
- ✅ **Autenticação multiproviders** (chave de API, Bedrock, Vertex AI, auth CLI)
- ✅ **Suporte a prompt do sistema** via opções do SDK
- ✅ Suporte à seleção de modelo com validação
- ✅ **Rápido por padrão** - Ferramentas desativadas para compatibilidade com OpenAI (5–10x mais rápido)
- ✅ Uso opcional de ferramentas (Read, Write, Bash, etc.) quando habilitado explicitamente
- ✅ **Rastreamento de custo e tokens em tempo real** pelo SDK
- ✅ **Continuidade de sessão** com histórico de conversa entre requisições
- ✅ **Endpoints de gerenciamento de sessão** para controle total das sessões
- ✅ Endpoints de saúde, status de autenticação e modelos
- ✅ **Modo de desenvolvimento** com recarregamento automático

## Recursos

### 🔥 **Compatibilidade principal de API**
- Endpoint `/v1/chat/completions` compatível com OpenAI
- Endpoint `/v1/messages` compatível com Anthropic
- Suporte para respostas com streaming e sem streaming
- Compatível com o OpenAI Python SDK e todas as bibliotecas clientes da OpenAI
- Validação e seleção automática de modelos

### 🛠 **Integração com Claude Agent SDK**
- **Integração oficial com Claude Agent SDK** (v0.1.18) 🆕
- **Rastreamento de custos em tempo real** - custos reais dos metadados do SDK
- **Contagem precisa de tokens** - tokens de entrada/saída do SDK
- **Gerenciamento de sessão** - IDs de sessão adequados e continuidade
- **Tratamento de erros aprimorado** com diagnósticos detalhados de autenticação
- **Recursos modernos do SDK** - Capacidades e melhorias mais recentes

### 🔐 **Autenticação multiproviders**
- **Detecção automática** do método de autenticação
- **Claude CLI auth** - funciona com a configuração existente de `claude auth`
- **Chave de API direta** - variável de ambiente `ANTHROPIC_API_KEY`
- **AWS Bedrock** - autenticação corporativa com credenciais AWS
- **Google Vertex AI** - suporte para autenticação GCP

### ⚡ **Recursos avançados**
- **Suporte a prompt do sistema** via opções do SDK
- **Uso opcional de ferramentas** - Habilite ferramentas do Claude Code (Read, Write, Bash, etc.) quando necessário
- **Modo rápido padrão** - Ferramentas desativadas por padrão para compatibilidade com a API OpenAI
- **Modo de desenvolvimento** com recarregamento automático (`uvicorn --reload`)
- **Proteção interativa por chave de API** - Segurança opcional com tokens gerados automaticamente
- **Registro abrangente** e recursos de depuração

### 🌐 **Página inicial interativa**
- **Explorador de API** na URL raiz (`http://localhost:8000/`)
- **Testes de endpoints ao vivo** - Acordeões expansíveis buscam dados em tempo real
- **Alternância de tema claro/escuro** - Persiste a preferência no localStorage
- **Copiar para a área de transferência** - Cópia com um clique para comandos de início rápido
- **Badge de versão** e link do GitHub

## Início rápido

Comece em menos de 2 minutos:

```bash
# 1. Clone and setup the wrapper
git clone https://github.com/RichardAtCT/claude-code-openai-wrapper
cd claude-code-openai-wrapper
poetry install  # Installs SDK with bundled Claude Code CLI

# 2. Authenticate (choose one method)
export ANTHROPIC_API_KEY=your-api-key  # Recommended
# OR use CLI auth: claude auth login

# 3. Start the server
poetry run uvicorn src.main:app --reload --port 8000

# 4. Test it works
poetry run python test_endpoints.py
```

🎉 **É isso!** Sua API do Claude Code compatível com OpenAI está rodando em `http://localhost:8000`

## Pré-requisitos

1. **Python 3.10+**: Necessário para o servidor (suporta Python 3.10, 3.11, 3.12, 3.13)

2. **Poetry**: Para gerenciamento de dependências
   ```bash
   # Install Poetry (if not already installed)
   curl -sSL https://install.python-poetry.org | python3 -
   ```

3. **Autenticação**: Escolha um método:
   - **Opção A**: Definir variável de ambiente (recomendado)
     ```bash
     export ANTHROPIC_API_KEY=your-api-key
     ```
   - **Opção B**: Autenticar via CLI
     ```bash
     claude auth login
     ```
   - **Opção C**: Usar AWS Bedrock ou Google Vertex AI (veja a seção Configuração)

> **Nota:** A CLI do Claude Code vem integrada ao SDK (v0.1.36+). Não é necessária instalação separada de Node.js ou npm!

## Instalação

1. Clone o repositório:
   ```bash
   git clone https://github.com/RichardAtCT/claude-code-openai-wrapper
   cd claude-code-openai-wrapper
   ```

2. Instale as dependências com Poetry:
   ```bash
   poetry install
   ```

   Isso criará um ambiente virtual e instalará todas as dependências.

3. Configure o ambiente:
   ```bash
   cp .env.example .env
   # Edit .env with your preferences
   ```

## Configuração

Edite o arquivo `.env`:

```env
# Claude CLI path (usually just "claude")
CLAUDE_CLI_PATH=claude

# Explicit authentication method (optional)
# Options: cli, api_key, bedrock, vertex
# If not set, auto-detects based on available credentials
# CLAUDE_AUTH_METHOD=cli

# Optional API key for client authentication
# If not set, server will prompt for interactive API key protection on startup
# API_KEY=your-optional-api-key

# Server port
PORT=8000

# Timeout in milliseconds
MAX_TIMEOUT=600000

# CORS origins
CORS_ORIGINS=["*"]

# Working directory for Claude Code (optional)
# If not set, uses an isolated temporary directory for security
# CLAUDE_CWD=/path/to/your/workspace
```

### 📁 **Configuração do diretório de trabalho**

Por padrão, o Claude Code é executado em um **diretório temporário isolado** para evitar que ele acesse o código-fonte do wrapper. Isso aumenta a segurança garantindo que o Claude Code tenha acesso apenas ao workspace desejado.

**Opções de configuração:**

1. **Padrão (Recomendado)**: Cria automaticamente um workspace temporário isolado
   ```bash
   # No configuration needed - secure by default
   poetry run python main.py
   ```

2. **Diretório personalizado**: Defina um diretório de workspace específico
   ```bash
   export CLAUDE_CWD=/path/to/your/project
   poetry run python main.py
   ```

3. **Via arquivo .env**: Adicione ao seu arquivo `.env`
   ```env
   CLAUDE_CWD=/home/user/my-workspace
   ```

**Notas importantes:**
- O diretório temporário é limpo automaticamente quando o servidor para
- Isso impede que o Claude Code modifique acidentalmente o próprio código do wrapper
- Compatível entre plataformas (Windows, macOS, Linux)

### 🔐 **Configuração de segurança da API**

O servidor oferece suporte à **proteção interativa por chave de API** para acesso remoto seguro:

1. **Nenhuma chave de API definida**: O servidor pergunta "Enable API key protection? (y/N)" ao iniciar
   - Escolha **No** (padrão): O servidor executa sem autenticação
   - Escolha **Yes**: O servidor gera e exibe uma chave de API segura

2. **Chave de API de ambiente definida**: Usa a `API_KEY` configurada sem perguntar

```bash
# Example: Interactive protection enabled
poetry run python main.py

# Output:
# ============================================================
# 🔐 API Endpoint Security Configuration
# ============================================================
# Would you like to protect your API endpoint with an API key?
# This adds a security layer when accessing your server remotely.
# 
# Enable API key protection? (y/N): y
# 
# 🔑 API Key Generated!
# ============================================================
# API Key: Xf8k2mN9-vLp3qR5_zA7bW1cE4dY6sT0uI
# ============================================================
# 📋 IMPORTANT: Save this key - you'll need it for API calls!
#    Example usage:
#    curl -H "Authorization: Bearer Xf8k2mN9-vLp3qR5_zA7bW1cE4dY6sT0uI" \
#         http://localhost:8000/v1/models
# ============================================================
```

**Ideal para:**
- 🏠 **Desenvolvimento local** - Sem necessidade de autenticação
- 🌐 **Acesso remoto** - Protegido com tokens gerados
- 🔒 **VPN/Tailscale** - Adicione uma camada de segurança para endpoints remotos

### 🛡️ **Limitação de taxa (Rate Limiting)**

A limitação de taxa integrada protege contra abusos e garante uso justo:

- **Chat Completions** (`/v1/chat/completions`): 10 requisições/minuto
- **Requisições de depuração** (`/v1/debug/request`): 2 requisições/minuto
- **Status de autenticação** (`/v1/auth/status`): 10 requisições/minuto
- **Verificação de saúde** (`/health`): 30 requisições/minuto

Os limites de taxa são aplicados por endereço IP usando um algoritmo de janela fixa. Quando excedido, a API retorna HTTP 429 com uma resposta de erro estruturada:

```json
{
  "error": {
    "message": "Rate limit exceeded. Try again in 60 seconds.",
    "type": "rate_limit_exceeded",
    "code": "too_many_requests",
    "retry_after": 60
  }
}
```

Configure a limitação de taxa por meio de variáveis de ambiente:

```bash
RATE_LIMIT_ENABLED=true
RATE_LIMIT_CHAT_PER_MINUTE=10
RATE_LIMIT_DEBUG_PER_MINUTE=2
RATE_LIMIT_AUTH_PER_MINUTE=10
RATE_LIMIT_HEALTH_PER_MINUTE=30
```

## Executando o servidor

1. Verifique se o Claude Code está instalado e funcionando:
   ```bash
   claude --version
   claude --print --model claude-haiku-4-5-20251001 "Hello"  # Test with fastest model
   ```

2. Inicie o servidor:

   **Modo de desenvolvimento (recomendado - recarrega automaticamente ao alterar):**
   ```bash
   poetry run uvicorn src.main:app --reload --port 8000
   ```

   **Modo de produção:**
   ```bash
   poetry run python main.py
   ```

   **Opções de porta para o modo de produção:**
   - Padrão: Usa a porta 8000 (ou `PORT` do `.env`)
   - Se a porta estiver em uso, encontra automaticamente a próxima porta disponível
   - Especificar porta personalizada: `poetry run python main.py 9000`
   - Definir no ambiente: `PORT=9000 poetry run python main.py`

## Docker

Construa e execute o wrapper em um contêiner Docker.

### Build

```bash
docker build -t claude-wrapper:latest .
```

### Executar

**Produção:**
```bash
docker run -d -p 8000:8000 \
  -v ~/.claude:/root/.claude \
  --name claude-wrapper \
  claude-wrapper:latest
```

**Com workspace personalizado:**
```bash
docker run -d -p 8000:8000 \
  -v ~/.claude:/root/.claude \
  -v /path/to/project:/workspace \
  -e CLAUDE_CWD=/workspace \
  claude-wrapper:latest
```

**Desenvolvimento (hot reload):**
```bash
docker run -d -p 8000:8000 \
  -v ~/.claude:/root/.claude \
  -v $(pwd):/app \
  claude-wrapper:latest \
  poetry run uvicorn src.main:app --host 0.0.0.0 --port 8000 --reload
```

### Docker Compose

```yaml
version: '3.8'
services:
  claude-wrapper:
    build: .
    ports:
      - "8000:8000"
    volumes:
      - ~/.claude:/root/.claude
    environment:
      - PORT=8000
      - MAX_TIMEOUT=600
    restart: unless-stopped
```

Executar: `docker-compose up -d` | Parar: `docker-compose down`

### Variáveis de ambiente

| Variável | Descrição | Padrão |
|----------|-------------|---------|
| `PORT` | Porta do servidor | `8000` |
| `MAX_TIMEOUT` | Tempo limite da requisição (segundos) | `300` |
| `CLAUDE_CWD` | Diretório de trabalho | temp dir |
| `CLAUDE_AUTH_METHOD` | Método de autenticação: `cli`, `api_key`, `bedrock`, `vertex` | auto-detect |
| `ANTHROPIC_API_KEY` | Chave de API direta | - |
| `API_KEYS` | Chaves de API de cliente separadas por vírgula | - |

### Gerenciamento

```bash
docker logs -f claude-wrapper        # View logs
docker stop claude-wrapper           # Stop
docker start claude-wrapper          # Start
docker rm claude-wrapper             # Remove
```

### Teste

```bash
curl http://localhost:8000/health
curl http://localhost:8000/v1/models
```

## Exemplos de uso

### Usando curl

```bash
# Basic chat completion (no auth)
curl -X POST http://localhost:8000/v1/chat/completions \
  -H "Content-Type: application/json" \
  -d '{
    "model": "claude-sonnet-4-5-20250929",
    "messages": [
      {"role": "user", "content": "What is 2 + 2?"}
    ]
  }'

# With API key protection (when enabled)
curl -X POST http://localhost:8000/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer your-generated-api-key" \
  -d '{
    "model": "claude-sonnet-4-5-20250929",
    "messages": [
      {"role": "user", "content": "Write a Python hello world script"}
    ],
    "stream": true
  }'
```

### Usando OpenAI Python SDK

```python
from openai import OpenAI

# Configure client (automatically detects auth requirements)
client = OpenAI(
    base_url="http://localhost:8000/v1",
    api_key="your-api-key-if-required"  # Only needed if protection enabled
)

# Alternative: Let examples auto-detect authentication
# The wrapper's example files automatically check server auth status

# Basic chat completion
response = client.chat.completions.create(
    model="claude-sonnet-4-5-20250929",
    messages=[
        {"role": "system", "content": "You are a helpful assistant."},
        {"role": "user", "content": "What files are in the current directory?"}
    ]
)

print(response.choices[0].message.content)
# Output: Fast response without tool usage (default behaviour)

# Enable tools when you need them (e.g., to read files)
response = client.chat.completions.create(
    model="claude-sonnet-4-5-20250929",
    messages=[
        {"role": "user", "content": "What files are in the current directory?"}
    ],
    extra_body={"enable_tools": True}  # Enable tools for file access
)
print(response.choices[0].message.content)
# Output: Claude will actually read your directory and list the files!

# Check real costs and tokens
print(f"Cost: ${response.usage.total_tokens * 0.000003:.6f}")  # Real cost tracking
print(f"Tokens: {response.usage.total_tokens} ({response.usage.prompt_tokens} + {response.usage.completion_tokens})")

# Streaming
stream = client.chat.completions.create(
    model="claude-sonnet-4-5-20250929",
    messages=[
        {"role": "user", "content": "Explain quantum computing"}
    ],
    stream=True
)

for chunk in stream:
    if chunk.choices[0].delta.content:
        print(chunk.choices[0].delta.content, end="")
```

## Modelos suportados

Todos os modelos Claude até fevereiro de 2026 são suportados:

### Claude 4.6 (Mais recente - fevereiro de 2026)
- **`claude-sonnet-4-6`** ⭐ Melhor custo-benefício - Rápido + inteligente, busca agêntica, $3/$15 por 1M de tokens
- **`claude-opus-4-6`** 🎯 Mais inteligente - Contexto de 200K/1M, saída de 128K, pensamento adaptativo

### Família Claude 4.5 (Outono de 2025)
- **`claude-sonnet-4-5-20250929`** - Modelo forte para programação, rápido
- **`claude-haiku-4-5-20251001`** ⚡ Mais rápido - Inteligência próxima à fronteira pelo menor custo

### Modelos legados
- `claude-opus-4-5-20251101` - Opus 4.5 (novembro de 2025)
- `claude-opus-4-1-20250805` - Opus 4.1
- `claude-opus-4-20250514` / `claude-sonnet-4-20250514` - Família 4.0 original

**Nota:** O parâmetro `model` é passado para o Claude Code por meio da seleção de modelo do SDK.

## Continuidade de sessão 🆕

O wrapper agora oferece suporte à **continuidade de sessão**, permitindo manter o contexto da conversa entre múltiplas requisições. Esse é um recurso poderoso que vai além da API padrão da OpenAI.

### Como funciona

- **Modo sem estado** (padrão): Cada requisição é independente, assim como na API padrão da OpenAI
- **Modo de sessão**: Inclua um `session_id` para manter o histórico da conversa entre requisições

### Usando sessões com OpenAI SDK

```python
import openai

client = openai.OpenAI(
    base_url="http://localhost:8000/v1",
    api_key="not-needed"
)

# Start a conversation with session continuity
response1 = client.chat.completions.create(
    model="claude-sonnet-4-5-20250929",
    messages=[
        {"role": "user", "content": "Hello! My name is Alice and I'm learning Python."}
    ],
    extra_body={"session_id": "my-learning-session"}
)

# Continue the conversation - Claude remembers the context
response2 = client.chat.completions.create(
    model="claude-sonnet-4-5-20250929",
    messages=[
        {"role": "user", "content": "What's my name and what am I learning?"}
    ],
    extra_body={"session_id": "my-learning-session"}  # Same session ID
)
# Claude will remember: "Your name is Alice and you're learning Python."
```

### Usando sessões com curl

```bash
# First message (add -H "Authorization: Bearer your-key" if auth enabled)
curl -X POST http://localhost:8000/v1/chat/completions \
  -H "Content-Type: application/json" \
  -d '{
    "model": "claude-sonnet-4-5-20250929",
    "messages": [{"role": "user", "content": "My favourite color is blue."}],
    "session_id": "my-session"
  }'

# Follow-up message - context is maintained
curl -X POST http://localhost:8000/v1/chat/completions \
  -H "Content-Type: application/json" \
  -d '{
    "model": "claude-sonnet-4-5-20250929",
    "messages": [{"role": "user", "content": "What's my favourite color?"}],
    "session_id": "my-session"
  }'
```

### Gerenciamento de sessões

O wrapper fornece endpoints para gerenciar sessões ativas:

- `GET /v1/sessions` - Listar todas as sessões ativas
- `GET /v1/sessions/{session_id}` - Obter detalhes da sessão
- `DELETE /v1/sessions/{session_id}` - Excluir uma sessão
- `GET /v1/sessions/stats` - Obter estatísticas de sessão

```bash
# List active sessions
curl http://localhost:8000/v1/sessions

# Get session details
curl http://localhost:8000/v1/sessions/my-session

# Delete a session
curl -X DELETE http://localhost:8000/v1/sessions/my-session
```

### Recursos de sessão

- **Expiração automática**: As sessões expiram após 1 hora de inatividade
- **Suporte a streaming**: A continuidade de sessão funciona tanto em requisições com streaming quanto sem streaming
- **Persistência em memória**: O histórico completo da conversa é mantido dentro da sessão
- **Armazenamento eficiente**: Apenas sessões ativas são mantidas na memória

### Exemplos

Consulte `examples/session_continuity.py` para exemplos completos em Python e `examples/session_curl_example.sh` para exemplos com curl.

## Endpoints da API

### Endpoints principais
- `GET /` - Página inicial interativa com explorador de API
- `POST /v1/chat/completions` - Chat completions compatível com OpenAI (suporta `session_id`)
- `POST /v1/messages` - Endpoint de mensagens compatível com Anthropic
- `GET /v1/models` - Listar modelos disponíveis
- `GET /v1/auth/status` - Verificar status de autenticação e configuração
- `GET /version` - Obter versão da API
- `GET /health` - Endpoint de verificação de integridade

### Endpoints de gerenciamento de sessão 🆕
- `GET /v1/sessions` - Listar todas as sessões ativas
- `GET /v1/sessions/{session_id}` - Obter informações detalhadas da sessão
- `DELETE /v1/sessions/{session_id}` - Excluir uma sessão específica
- `GET /v1/sessions/stats` - Obter estatísticas do gerenciador de sessões

## Limitações e roadmap

### 🚫 **Limitações atuais**
- **Imagens em mensagens** são convertidas em placeholders de texto
- **Function calling** não suportado (as ferramentas funcionam automaticamente com base nos prompts)
- **Parâmetros da OpenAI** ainda não mapeados: `temperature`, `top_p`, `max_tokens`, `logit_bias`, `presence_penalty`, `frequency_penalty`
- **Múltiplas respostas** (`n > 1`) não suportadas

### 🛣 **Melhorias planejadas** 
- [ ] **Configuração de ferramentas** - endpoints para ferramentas permitidas/não permitidas  
- [ ] **Mapeamento de parâmetros da OpenAI** - suporte a `temperature`, `top_p`, `max_tokens`
- [ ] **Streaming aprimorado** - melhor tratamento de chunks
- [ ] **Integração MCP** - suporte a servidores Model Context Protocol

### ✅ **Melhorias recentes (v2.2.0)**
- **Página inicial interativa**: Explorador de API com testes de endpoints ao vivo
- **Anthropic Messages API**: Endpoint nativo `/v1/messages`
- **Seleção explícita de autenticação**: Variável de ambiente `CLAUDE_AUTH_METHOD`
- **Correção na execução de ferramentas**: `enable_tools: true` agora funciona corretamente

### ✅ **Recursos das versões v2.0.0 - v2.1.0**
- Claude Agent SDK v0.1.36 com CLI integrada
- Autenticação multiproviders (CLI, chave de API, Bedrock, Vertex AI)
- Continuidade e gerenciamento de sessões
- Rastreamento de custos e tokens em tempo real
- Suporte a prompt do sistema

## Solução de problemas

1. **Claude CLI não encontrado**:
   ```bash
   # Check Claude is in PATH
   which claude
   # Update CLAUDE_CLI_PATH in .env if needed
   ```

2. **Erros de autenticação**:
   ```bash
   # Test authentication with fastest model
   claude --print --model claude-haiku-4-5-20251001 "Hello"
   # If this fails, re-authenticate if needed
   ```

3. **Erros de tempo limite**:
   - Aumente `MAX_TIMEOUT` no `.env`
   - Nota: O Claude Code pode levar algum tempo em requisições complexas

## Testes

### 🧪 **Suíte de testes rápida**
Teste todos os endpoints com um script simples:
```bash
# Make sure server is running first
poetry run python test_endpoints.py
```

### 📝 **Suíte de testes básica**
Execute a suíte de testes abrangente:
```bash
# Make sure server is running first  
poetry run python test_basic.py

# With API key protection enabled, set TEST_API_KEY:
TEST_API_KEY=your-generated-key poetry run python test_basic.py
```

A suíte de testes detecta automaticamente se a proteção por chave de API está ativada e fornece orientações úteis para fornecer a autenticação necessária.

### 🔍 **Teste de autenticação**
Verifique o status da autenticação:
```bash
curl http://localhost:8000/v1/auth/status | python -m json.tool
```

### ⚙️ **Ferramentas de desenvolvimento**
```bash
# Install development dependencies
poetry install --with dev

# Format code
poetry run black .

# Run full tests (when implemented)
poetry run pytest tests/
```

### ✅ **Resultados esperados**
Todos os testes devem mostrar:
- **4/4 testes de endpoint aprovados**
- **4/4 testes básicos aprovados** 
- **Método de autenticação detectado** (claude_cli, anthropic, bedrock ou vertex)
- **Rastreamento real de custos** (por exemplo, $0.001-0.005 por chamada de teste)
- **Contagens precisas de tokens** dos metadados do SDK

## Conformidade com os termos

Este wrapper foi projetado para estar em conformidade com os [Termos de Serviço da Anthropic](https://www.anthropic.com/legal).

### Requisitos para usuários

> **Importante:** Você deve ter sua própria assinatura válida do Claude ou acesso à API para usar este wrapper.

- **Assinatura Claude Pro ou Max** - Para autenticação via CLI (`claude auth login`)
- **Chave de API da Anthropic** - Disponível em [platform.claude.com](https://platform.claude.com)
- **AWS Bedrock ou Google Vertex AI** - Para autenticação corporativa na nuvem

Este wrapper não fornece acesso ao Claude — ele fornece uma interface compatível com OpenAI para serviços do Claude aos quais você já tem acesso.

### Como este wrapper funciona

- **Usa o Claude Agent SDK oficial** - O mesmo SDK que a Anthropic fornece para desenvolvedores
- **Cada usuário autentica individualmente** - Sem compartilhamento ou agrupamento de credenciais
- **Apenas tradução de formato** - Converte requisições no formato OpenAI em chamadas ao Claude SDK
- **Sem revenda** - Os usuários acessam o Claude por meio de suas próprias assinaturas/chaves de API

### Uso pessoal vs. comercial

| Caso de uso | Autenticação recomendada | Notas |
|----------|---------------------------|-------|
| Projetos pessoais | Auth CLI (Pro/Max) ou chave de API | Aceitável em escala moderada |
| Empresarial/Comercial | Chave de API, Bedrock ou Vertex AI | Use [platform.claude.com](https://platform.claude.com) |
| Aplicações em grande escala | Bedrock ou Vertex AI | Autenticação corporativa recomendada |

**Nota sobre planos de consumidor:** As assinaturas Claude Pro e Max são projetadas principalmente para uso individual e interativo. Usá-las por meio de wrappers ou implementações automatizadas é aceitável para projetos pessoais em escala moderada. Para uso comercial ou aplicações que escalam significativamente, as ofertas comerciais da API da Anthropic em [platform.claude.com](https://platform.claude.com) são mais apropriadas.

### Métodos de autenticação

| Método | Termos | Conformidade |
|--------|-------|------------|
| `ANTHROPIC_API_KEY` | Commercial Terms | Explicitamente permitido para acesso programático |
| AWS Bedrock | Commercial Terms | Explicitamente permitido para acesso programático |
| Google Vertex AI | Commercial Terms | Explicitamente permitido para acesso programático |
| CLI Auth (Pro/Max) | Consumer Terms | Usa o SDK oficial com métodos de autenticação oficiais |

### Nota sobre autenticação CLI

Usar a autenticação CLI (`claude auth login`) com este wrapper é funcionalmente equivalente a usar o Claude Code diretamente — ambos usam o Claude Agent SDK com sua assinatura pessoal. A Anthropic fornece o SDK com suporte à autenticação CLI, e este wrapper simplesmente oferece um formato de interface alternativo.

### O que este wrapper NÃO faz

- Não compartilha nem agrupa credenciais entre usuários
- Não inclui nem expõe chaves de API ou credenciais
- Não revende acesso à API
- Não treina modelos de IA concorrentes
- Não faz scraping nem coleta dados
- Não contorna autenticação ou limites de taxa

### Responsabilidades do usuário

Ao usar este wrapper, você concorda em:
- Cumprir os [Termos de Serviço da Anthropic](https://www.anthropic.com/legal/consumer-terms)
- Cumprir a [Política de Uso da Anthropic](https://www.anthropic.com/legal/aup)
- Usar sua própria assinatura válida do Claude ou acesso à API
- Não compartilhar suas credenciais com terceiros
- Usar acesso comercial à API para aplicações empresariais

### Aviso legal

Este é um projeto de código aberto independente, não afiliado ou endossado pela Anthropic. Os usuários são responsáveis por garantir que seu próprio uso esteja em conformidade com os termos da Anthropic. A Anthropic reserva-se o direito de modificar seus Termos de Serviço a qualquer momento.

Em caso de dúvida, use a autenticação `ANTHROPIC_API_KEY`, que é explicitamente permitida para acesso programático sob os Commercial Terms.

Para os termos oficiais da Anthropic, consulte:
- [Política de Uso (Usage Policy)](https://www.anthropic.com/legal/aup)
- [Termos do Consumidor (Consumer Terms)](https://www.anthropic.com/legal/consumer-terms)
- [Termos Comerciais (Commercial Terms)](https://www.anthropic.com/legal/commercial-terms)

## Licença

Licença MIT

## Contribuindo

Contribuições são bem-vindas! Abra uma issue ou envie um pull request.
