<div align="center">
  <img src="https://raw.githubusercontent.com/jae-jae/fetcher-mcp/refs/heads/main/icon.svg" width="100" height="100" alt="Fetcher MCP Icon" />
</div>

[中文](https://www.readme-i18n.com/jae-jae/fetcher-mcp?lang=zh) |
[Deutsch](https://www.readme-i18n.com/jae-jae/fetcher-mcp?lang=de) |
[Español](https://www.readme-i18n.com/jae-jae/fetcher-mcp?lang=es) |
[français](https://www.readme-i18n.com/jae-jae/fetcher-mcp?lang=fr) |
[日本語](https://www.readme-i18n.com/jae-jae/fetcher-mcp?lang=ja) |
[한국어](https://www.readme-i18n.com/jae-jae/fetcher-mcp?lang=ko) |
[Português](https://www.readme-i18n.com/jae-jae/fetcher-mcp?lang=pt) |
[Русский](https://www.readme-i18n.com/jae-jae/fetcher-mcp?lang=ru)

# Fetcher MCP

Servidor MCP para buscar conteúdo de páginas web usando o navegador headless Playwright.

> 🌟 **Recomendado**: [OllaMan](https://ollaman.com/) - Poderoso gerenciador de modelos de IA Ollama.

## Patrocinadores

<a href="https://byteful.com/?utm_source=github&utm_medium=github-sponsor&utm_campaign=jaejae_github_sponsorships"><img src="byteful-banner.png" alt="Byteful — Ethical Residential, Mobile, ISP & Datacenter Proxies" width="100%"></a>

A [Byteful](https://byteful.com/?utm_source=github&utm_medium=github-sponsor&utm_campaign=jaejae_github_sponsorships) fornece proxies residenciais, móveis, de ISP e de datacenter éticos, além de ferramentas de raspagem e automação com IA.

Use o código `JAEJAE`: 10% de desconto em proxies residenciais. [Obtenha seus proxies agora →](https://byteful.com/?utm_source=github&utm_medium=github-sponsor&utm_campaign=jaejae_github_sponsorships)

## Vantagens

- **Suporte a JavaScript**: Diferentemente dos scrapers web tradicionais, o Fetcher MCP usa o Playwright para executar JavaScript, tornando-o capaz de lidar com conteúdo web dinâmico e aplicações web modernas.

- **Extração inteligente de conteúdo**: O algoritmo Readability integrado extrai automaticamente o conteúdo principal das páginas web, removendo anúncios, navegação e outros elementos não essenciais.

- **Formato de saída flexível**: Suporta formatos de saída HTML e Markdown, facilitando a integração com diversas aplicações posteriores.

- **Processamento paralelo**: A ferramenta `fetch_urls` permite buscar múltiplas URLs simultaneamente, melhorando significativamente a eficiência em operações em lote.

- **Otimização de recursos**: Bloqueia automaticamente recursos desnecessários (imagens, folhas de estilo, fontes, mídia) para reduzir o consumo de largura de banda e melhorar o desempenho.

- **Tratamento robusto de erros**: Tratamento abrangente de erros e registro de logs garantem operação confiável mesmo ao lidar com páginas web problemáticas.

- **Parâmetros configuráveis**: Controle refinado sobre tempos limite, extração de conteúdo e formatação de saída para atender a diferentes casos de uso.

## Início rápido

Execute diretamente com npx:

```bash
npx -y fetcher-mcp
```

Configuração inicial - instale o navegador necessário executando o seguinte comando no seu terminal:

```bash
npx playwright install chromium
```

### Transporte HTTP e SSE

Use o parâmetro `--transport=http` para iniciar simultaneamente os serviços de endpoint Streamable HTTP e endpoint SSE:

```bash
npx -y fetcher-mcp --log --transport=http --host=0.0.0.0 --port=3000
```

Após a inicialização, o servidor fornece os seguintes endpoints:

- `/mcp` - Endpoint Streamable HTTP (protocolo MCP moderno)
- `/sse` - Endpoint SSE (protocolo MCP legado)
- `/openapi.json` - Especificação OpenAPI 3.1 para a API REST de ferramentas (apenas no modo HTTP)
- `POST /tools/{name}` - Endpoint REST para cada ferramenta (`fetch_url`, `fetch_urls`, `browser_install`)

Os clientes podem escolher qual método usar para se conectar de acordo com suas necessidades. O modo stdio não expõe as rotas HTTP, SSE ou REST.

> **Sem autenticação.** `/openapi.json` e `POST /tools/{name}` não autenticam os chamadores. Isso inclui `browser_install`, que instala um navegador no host. Use esses endpoints apenas em localhost ou em uma rede interna confiável. Não os exponha em uma rede não confiável (por exemplo, vinculando `--host=0.0.0.0` onde a porta esteja acessível de fora dessa rede).

### Modo de depuração

Execute com a opção `--debug` para exibir a janela do navegador para depuração:

```bash
npx -y fetcher-mcp --debug
```

## Configuração MCP

Configure este servidor MCP no Claude Desktop:

No macOS: `~/Library/Application Support/Claude/claude_desktop_config.json`

No Windows: `%APPDATA%/Claude/claude_desktop_config.json`

```json
{
  "mcpServers": {
    "fetcher": {
      "command": "npx",
      "args": ["-y", "fetcher-mcp"]
    }
  }
}
```

## Implantação com Docker

### Executando com Docker

```bash
docker run -p 3000:3000 ghcr.io/jae-jae/fetcher-mcp:latest
```

### Implantando com Docker Compose

Crie um arquivo `docker-compose.yml`:

```yaml
version: "3.8"

services:
  fetcher-mcp:
    image: ghcr.io/jae-jae/fetcher-mcp:latest
    container_name: fetcher-mcp
    restart: unless-stopped
    ports:
      - "3000:3000"
    environment:
      - NODE_ENV=production
    # Using host network mode on Linux hosts can improve browser access efficiency
    # network_mode: "host"
    volumes:
      # For Playwright, may need to share certain system paths
      - /tmp:/tmp
    # Health check
    healthcheck:
      test: ["CMD", "wget", "--spider", "-q", "http://localhost:3000"]
      interval: 30s
      timeout: 10s
      retries: 3
```

Depois execute:

```bash
docker-compose up -d
```

## Recursos

- `fetch_url` - Obter conteúdo de página web a partir de uma URL especificada

  - Usa o navegador headless Playwright para analisar JavaScript
  - Suporta extração inteligente do conteúdo principal e conversão para Markdown
  - Suporta os seguintes parâmetros:
    - `url`: A URL da página web a ser buscada (parâmetro obrigatório)
    - `timeout`: Tempo limite de carregamento da página em milissegundos, padrão é 30000 (30 segundos)
    - `waitUntil`: Especifica quando a navegação é considerada concluída, opções: 'load', 'domcontentloaded', 'networkidle', 'commit', padrão é 'load'
    - `extractContent`: Se deve extrair de forma inteligente o conteúdo principal, padrão é true
    - `maxLength`: Comprimento máximo do conteúdo retornado (em caracteres), padrão é sem limite
    - `returnHtml`: Se deve retornar conteúdo HTML em vez de Markdown, padrão é false
    - `returnText`: Se deve retornar texto simples (`innerText` do corpo da página) em vez de Markdown. Ignora a extração do Readability e a conversão para Markdown. O padrão é false. Quando omitido, a resposta é a mesma saída Markdown de antes
    - `waitForNavigation`: Se deve aguardar navegação adicional após o carregamento inicial da página (útil para sites com verificação antibot), padrão é false
    - `navigationTimeout`: Tempo máximo de espera por navegação adicional em milissegundos, padrão é 10000 (10 segundos)
    - `disableMedia`: Se deve desativar recursos de mídia (imagens, folhas de estilo, fontes, mídia), padrão é true
    - `debug`: Se deve ativar o modo de depuração (exibindo a janela do navegador), substitui a flag --debug da linha de comando se especificado

- `fetch_urls` - Buscar em lote conteúdo de páginas web de múltiplas URLs em paralelo
  - Usa busca paralela em múltiplas abas para melhor desempenho
  - Retorna resultados combinados com separação clara entre as páginas web
  - Suporta os seguintes parâmetros:
    - `urls`: Array de URLs a serem buscadas (parâmetro obrigatório)
    - Os demais parâmetros são os mesmos de `fetch_url`

- `browser_install` - Instalar automaticamente o binário do navegador Chromium do Playwright

  - Instala o binário necessário do navegador Chromium quando não estiver disponível
  - Sugerido automaticamente quando ocorrem erros de instalação do navegador
  - Suporta os seguintes parâmetros:
    - `withDeps`: Instalar dependências de sistema necessárias para o navegador Chromium, padrão é false
    - `force`: Forçar instalação mesmo se o Chromium já estiver instalado, padrão é false

## Dicas

### Lidando com cenários especiais de sites

#### Lidando com mecanismos anti-crawler

- **Aguardar carregamento completo**: Para sites que usam CAPTCHA, redirecionamentos ou outros mecanismos de verificação, inclua no seu prompt:

  ```
  Please wait for the page to fully load
  ```

  Isso usará o parâmetro `waitForNavigation: true`.

- **Aumentar o tempo limite**: Para sites que carregam lentamente:
  ```
  Please set the page loading timeout to 60 seconds
  ```
  Isso ajusta os parâmetros `timeout` e `navigationTimeout` adequadamente.

#### Ajustes na recuperação de conteúdo

- **Preservar a estrutura HTML original**: Quando a extração de conteúdo puder falhar:

  ```
  Please preserve the original HTML content
  ```

  Define `extractContent: false` e `returnHtml: true`.

- **Buscar o conteúdo completo da página**: Quando o conteúdo extraído for muito limitado:

  ```
  Please fetch the complete webpage content instead of just the main content
  ```

  Define `extractContent: false`.

- **Retornar conteúdo como HTML**: Quando o formato HTML for necessário em vez do Markdown padrão:
  ```
  Please return the content in HTML format
  ```
  Define `returnHtml: true`.

- **Retornar apenas texto visível**: Quando a marcação Markdown for desnecessária:
  ```
  Please return only the visible text
  ```
  Define `returnText: true`.

### Destinos de requisição

`fetch_url` e `fetch_urls` aceitam apenas URLs `http:` e `https:`. Destinos de loopback, privados, link-local e de metadados em nuvem são bloqueados por padrão, incluindo grafias numéricas de IP (decimal, hexadecimal, octal e formas curtas) e nomes como `localhost` e `metadata.google.internal`. Defina `FETCHER_MCP_ALLOW_PRIVATE_IPS=true` para permitir esses destinos, incluindo nomes de host bloqueados.

Um nome de host que não esteja por si só na lista de bloqueio não é resolvido antes de o navegador buscá-lo, e redirecionamentos não são verificados novamente. Um nome que resolve para um endereço privado, ou um redirecionamento para um endereço interno, ainda pode alcançar esse endereço.

### Depuração e autenticação

#### Ativando o modo de depuração

- **Ativação dinâmica de depuração**: Para exibir a janela do navegador durante uma operação de busca específica:
  ```
  Please enable debug mode for this fetch operation
  ```
  Isso define `debug: true` mesmo que o servidor tenha sido iniciado sem a flag `--debug`.

#### Usando cookies personalizados para autenticação

- **Login manual**: Para fazer login usando suas próprias credenciais:

  ```
  Please run in debug mode so I can manually log in to the website
  ```

  Define `debug: true` ou usa a flag `--debug`, mantendo a janela do navegador aberta para login manual.

- **Interagindo com o navegador de depuração**: Quando o modo de depuração está ativado:

  1. A janela do navegador permanece aberta
  2. Você pode fazer login manualmente no site usando suas credenciais
  3. Após concluir o login, o conteúdo será buscado com sua sessão autenticada

- **Ativar depuração para requisições específicas**: Mesmo que o servidor já esteja em execução, você pode ativar o modo de depuração para uma requisição específica:
  ```
  Please enable debug mode for this authentication step
  ```
  Define `debug: true` apenas para essa requisição específica, abrindo a janela do navegador para login manual.

## Desenvolvimento

### Instalar dependências

```bash
npm install
```

### Instalar navegador Playwright

Instale os navegadores necessários para o Playwright:

```bash
npm run install-browser
```

### Compilar o servidor

```bash
npm run build
```

## Depuração

Use o MCP Inspector para depuração:

```bash
npm run inspector
```

Você também pode ativar o modo de navegador visível para depuração:

```bash
node build/index.js --debug
```

## Projetos relacionados

- [g-search-mcp](https://github.com/jae-jae/g-search-mcp): Um poderoso servidor MCP para pesquisa no Google que permite buscas paralelas com múltiplas palavras-chave simultaneamente. Perfeito para operações de busca em lote e coleta de dados.

## Licença

Licenciado sob a [MIT License](https://choosealicense.com/licenses/mit/)

[![Powered by DartNode](https://dartnode.com/branding/DN-Open-Source-sm.png)](https://dartnode.com "Powered by DartNode - Free VPS for Open Source")
