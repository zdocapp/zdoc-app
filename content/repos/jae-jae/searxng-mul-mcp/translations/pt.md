[中文](https://zdoc.app/zh/jae-jae/searxng-mul-mcp) |
[Deutsch](https://zdoc.app/de/jae-jae/searxng-mul-mcp) |
[English](https://zdoc.app/en/jae-jae/searxng-mul-mcp) |
[Español](https://zdoc.app/es/jae-jae/searxng-mul-mcp) |
[français](https://zdoc.app/fr/jae-jae/searxng-mul-mcp) |
[日本語](https://zdoc.app/ja/jae-jae/searxng-mul-mcp) |
[한국어](https://zdoc.app/ko/jae-jae/searxng-mul-mcp) |
[Português](https://zdoc.app/pt/jae-jae/searxng-mul-mcp) |
[Русский](https://zdoc.app/ru/jae-jae/searxng-mul-mcp)

# SearXNG Mul MCP

Um servidor Model Context Protocol (MCP) para integração com o metabuscador SearXNG, com suporte a pesquisa paralela de múltiplas consultas usando os protocolos de transporte stdio e HTTP.

> 🌟 **Recomendado**: [OllaMan](https://ollaman.com/) - Poderoso gerenciador de modelos de IA do Ollama.

## Recursos

- ✅ **Pesquisa paralela de múltiplas consultas**: Execute várias consultas de pesquisa simultaneamente para maior eficiência
- ✅ **Suporte a transporte duplo**: Compatível com os protocolos de transporte MCP stdio e HTTP
- ✅ **Integração com a API do SearXNG**: Integração direta com a API REST do SearXNG sem automação de navegador
- ✅ **Autenticação básica**: Suporte para servidores SearXNG protegidos por Basic Auth
- ✅ **Implantação com Docker**: Conteinerização completa com Docker e Docker Compose
- ✅ **Configuração por ambiente**: Gerenciamento flexível de configurações por meio de variáveis de ambiente

## Início rápido

### Uso com NPM

#### Modo Stdio (padrão)

```bash
SEARXNG_URL=https://your.searxng.com npx -y searxng-mul-mcp
```

#### Modo HTTP

```bash
SEARXNG_URL=https://your.searxng.com npx -y searxng-mul-mcp --transport=http --host=0.0.0.0 --port=3000
```

### Variáveis de ambiente

```bash
# Required: SearXNG server URL
SEARXNG_URL=https://your.searxng.com

# Optional: Basic Auth credentials
USERNAME=your_username
PASSWORD=your_password

# Optional: Transport configuration (can also use CLI flags)
TRANSPORT=stdio|http
HOST=0.0.0.0        # HTTP mode only
PORT=3000           # HTTP mode only

# Optional: Debug mode
DEBUG=false
```

## Configuração

### Configuração do Claude Desktop

Adicione a seguinte configuração ao arquivo `claude_desktop_config.json` do seu Claude Desktop:

modo stdio:

```json
{
  "mcpServers": {
    "searxng-mul-mcp": {
      "command": "npx",
      "args": ["-y", "searxng-mul-mcp"],
      "env": {
        "SEARXNG_URL": "https://your.searxng.com",
        "USERNAME": "your_username",
        "PASSWORD": "your_password"
      }
    }
  }
}
```

### Configuração do servidor SearXNG

Este servidor MCP requer acesso a uma instância do SearXNG. Você pode:

1. Usar uma instância pública do SearXNG (como `https://your.searxng.com`)
2. Implantar seu próprio servidor SearXNG
3. Usar uma instância privada do SearXNG com Basic Auth

### Autenticação básica

Se o seu servidor SearXNG exigir Basic Auth:

```bash
export USERNAME=your_username
export PASSWORD=your_password
```

### Protocolos de transporte

#### Transporte Stdio

- Modo padrão para integração de clientes MCP
- Usa entrada/saída padrão para comunicação
- Adequado para conexões diretas de clientes MCP

#### Transporte HTTP

- Fornece interface JSON-RPC StreamableHTTP (versão do protocolo 2025-03-26)
- Inclui endpoint de verificação de integridade em `/health`
- Endpoint MCP em `/mcp` para comunicação com o cliente
- Suporta gerenciamento de sessões com limpeza automática
- Suporte completo a CORS para requisições cross-origin
- Adequado para integrações baseadas na web e clientes MCP modernos

## Instalação

### A partir do código-fonte

```bash
git clone <repository-url>
cd searxng-mul-mcp
npm install
npm run build
npm start
```

### Implantação com Docker

Crie um arquivo `docker-compose.yml`:

```yaml
services:
  searxng-mul-mcp:
    image: ghcr.io/jae-jae/searxng-mul-mcp:latest
    environment:
      - SEARXNG_URL=https://your.searxng.com
      # Optional: Basic Auth
      # - USERNAME=your_username
      # - PASSWORD=your_password
    ports:
      - "3000:3000"
```

Execute com:

```bash
docker-compose up -d
```

## Uso da ferramenta MCP

O servidor fornece uma única ferramenta `search` que aceita os seguintes parâmetros:

#### Parâmetros

- **queries** (obrigatório): Array de strings de consulta de pesquisa para executar em paralelo
- **engines** (opcional): Mecanismos de busca específicos a serem usados (por ex., "google", "bing", "duckduckgo")
- **categories** (opcional): Categorias de pesquisa para filtrar resultados (por ex., "general", "images", "news")
- **safesearch** (opcional): Nível de pesquisa segura (0=desativado, 1=moderado, 2=restrito)
- **language** (opcional): Código de idioma da pesquisa (por ex., "en", "zh", "es")

## Desenvolvimento

### Pré-requisitos

- Node.js 18 ou superior
- npm ou yarn
- TypeScript

### Comandos de compilação

```bash
# Install dependencies
npm install

# Build TypeScript
npm run build

# Start development server
npm run dev

# Run in production
npm start

# Clean build directory
npm run clean

# Run tests
npm test

# Lint code
npm run lint

# Format code
npm run format
```

### Estrutura do projeto

```
searxng-mul-mcp/
├── src/
│   ├── index.ts                 # Application entry point
│   ├── server.ts               # MCP server core logic
│   ├── config/
│   │   └── index.ts            # Configuration management
│   ├── tools/
│   │   ├── index.ts            # Tool definitions
│   │   └── searxng.ts          # SearXNG search tool implementation
│   ├── transports/
│   │   ├── index.ts            # Transport factory
│   │   ├── stdio.ts            # Stdio transport implementation
│   │   ├── http.ts             # HTTP transport implementation
│   │   └── types.ts            # Transport type definitions
│   ├── services/
│   │   └── searxng-api.ts      # SearXNG API client
│   └── utils/
│       └── logger.ts           # Logging utilities
├── build/                      # TypeScript compilation output
├── package.json               # Project dependencies and scripts
├── tsconfig.json              # TypeScript configuration
├── Dockerfile                 # Docker image build
├── docker-compose.yml         # Docker Compose configuration
└── README.md                  # This file
```

## Referência da API

### Integração com a API do SearXNG

Este servidor se integra à API de pesquisa do SearXNG. Para obter mais informações sobre os recursos da API do SearXNG, consulte: https://docs.searxng.org/dev/search_api.html

### Tratamento de erros

O servidor implementa tratamento abrangente de erros:

- **Erros de rede**: Mecanismo de nova tentativa automática (até 3 tentativas)
- **Erros de autenticação**: Mensagens de erro claras para falhas de autenticação
- **Limitação de taxa da API**: Degradação graciosa e relatório de erros
- **Tratamento de tempo limite**: Tempo limite de requisição configurável (padrão: 30 segundos)

## Monitoramento

### Verificações de integridade

O modo HTTP fornece um endpoint de verificação de integridade:

```bash
curl http://localhost:3000/health
```

Resposta:

```json
{
  "status": "healthy",
  "timestamp": "2024-01-01T00:00:00.000Z",
  "version": "1.0.0"
}
```

### Registro de logs

O servidor fornece registro estruturado com níveis configuráveis:

- **ERROR**: Erros críticos e falhas
- **WARN**: Mensagens de aviso e funcionalidade degradada
- **INFO**: Informações operacionais gerais
- **DEBUG**: Informações detalhadas de depuração (ative com `DEBUG=true`)

## Solução de problemas

### Problemas comuns

1. **Falha na conexão**: Verifique sua `SEARXNG_URL` e a conectividade de rede
2. **Erro de autenticação**: Verifique `USERNAME` e `PASSWORD` para Basic Auth
3. **Porta já em uso**: Altere a variável de ambiente `PORT` para o modo HTTP
4. **Tempo limite de pesquisa excedido**: Aumente o tempo limite ou verifique o desempenho do servidor SearXNG

### Modo de depuração

Ative o registro de depuração para solução de problemas detalhada:

```bash
DEBUG=true npx searxng-mul-mcp
```

## Licença

Licença MIT - consulte o arquivo LICENSE para obter detalhes.

## Contribuição

1. Faça um fork do repositório
2. Crie uma branch de recurso
3. Faça suas alterações
4. Adicione testes, se aplicável
5. Envie um pull request

## Suporte

Para problemas e dúvidas:

1. Verifique a seção de solução de problemas
2. Consulte a documentação do SearXNG
3. Abra uma issue no GitHub
