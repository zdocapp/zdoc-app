<div align="center">
  <img src="https://raw.githubusercontent.com/tekgnosis-net/fetcher-mcp/refs/heads/main/icon.svg" width="100" height="100" alt="Fetcher MCP Icon" />
</div>

[中文](https://www.readme-i18n.com/tekgnosis-net/fetcher-mcp?lang=zh) |
[Deutsch](https://www.readme-i18n.com/tekgnosis-net/fetcher-mcp?lang=de) |
[Español](https://www.readme-i18n.com/tekgnosis-net/fetcher-mcp?lang=es) |
[français](https://www.readme-i18n.com/tekgnosis-net/fetcher-mcp?lang=fr) |
[日本語](https://www.readme-i18n.com/tekgnosis-net/fetcher-mcp?lang=ja) |
[한국어](https://www.readme-i18n.com/tekgnosis-net/fetcher-mcp?lang=ko) |
[Português](https://www.readme-i18n.com/tekgnosis-net/fetcher-mcp?lang=pt) |
[Русский](https://www.readme-i18n.com/tekgnosis-net/fetcher-mcp?lang=ru)

# Fetcher MCP

Servidor MCP para buscar conteúdo de páginas web e realizar pesquisas no Google com múltiplas consultas usando o navegador headless Playwright.

> Este projeto estende o fetcher-mcp original com automação de Google Search e uma série de melhorias de desempenho e estabilidade para implantações em Docker.

## Vantagens

- **Suporte a JavaScript**: Diferentemente dos web scrapers tradicionais, o Fetcher MCP usa Playwright para executar JavaScript, tornando-o capaz de lidar com conteúdo web dinâmico e aplicações web modernas.

- **Extração inteligente de conteúdo**: O algoritmo Readability integrado extrai automaticamente o conteúdo principal das páginas web, removendo anúncios, navegação e outros elementos não essenciais.

- **Formato de saída flexível**: Suporta formatos de saída HTML e Markdown, facilitando a integração com diversas aplicações posteriores.

- **Processamento paralelo**: A ferramenta `fetch_urls` busca várias URLs simultaneamente (limitado a 5 páginas simultâneas) para equilibrar a taxa de transferência com o uso de memória.

- **Automação de Google Search**: A ferramenta `search` reutiliza sessões furtivas de navegador para distribuir consultas do Google com múltiplas palavras-chave enquanto persiste o estado de impressão digital para limitar CAPTCHAs.

- **Otimização de recursos**: Bloqueia automaticamente recursos desnecessários (imagens, folhas de estilo, fontes, mídia) para reduzir o consumo de largura de banda e melhorar o desempenho.

- **Tratamento robusto de erros**: Tratamento abrangente de erros e registro garantem operação confiável mesmo ao lidar com páginas web problemáticas. Em caso de tempo limite de navegação, o conteúdo parcial da página ainda é extraído e retornado.

- **Parâmetros configuráveis**: Controle refinado sobre tempos limite, extração de conteúdo e formatação de saída para atender a diferentes casos de uso.

- **Implantação Docker resistente a falhas**: Vem com flags reforçadas de inicialização do Chromium (`--disable-gpu`, `--no-zygote`, `--disable-software-rasterizer`) e requer `shm_size: '2g'` para evitar falhas do renderizador em páginas pesadas em JavaScript.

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

Os clientes podem escolher qual método conectar de acordo com suas necessidades.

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
docker run -p 3000:3000 ghcr.io/tekgnosis-net/fetcher-mcp:latest
```

### Implantando com Docker Compose

```yaml
services:
  fetcher-mcp:
    image: ghcr.io/tekgnosis-net/fetcher-mcp:latest
    container_name: fetcher-mcp
    restart: unless-stopped
    ports:
      - "8098:3000"
    environment:
      - NODE_ENV=production
    # shm_size is REQUIRED — Docker's default 64 MB /dev/shm is too small for
    # Chromium's inter-process shared memory on heavy JS pages (SPAs, media-rich
    # sites). Without it, page.goto crashes with "Page crashed" immediately.
    shm_size: '2g'
    volumes:
      - ./playwright:/tmp
    # Using host network mode can improve browser access efficiency on Linux
    # network_mode: "host"
    healthcheck:
      test: ["CMD", "wget", "--spider", "-q", "http://localhost:3000"]
      interval: 30s
      timeout: 10s
      retries: 3
```

Em seguida, execute:

```bash
docker compose up -d
```

> **Importante:** A chave `shm_size: '2g'` é **obrigatória**. Omiti-la faz com que os processos de renderização do Chromium travem instantaneamente em páginas pesadas em JavaScript, gerando erros `page.goto: Page crashed` nos logs. A flag `--disable-dev-shm-usage` do Chromium sozinha não é suficiente para SPAs complexas e páginas ricas em mídia.

## Recursos

- `fetch_url` - Recupera o conteúdo de uma página web a partir de uma URL especificada

  - Usa o navegador headless Playwright para analisar JavaScript
  - Suporta extração inteligente do conteúdo principal e conversão para Markdown
  - Suporta os seguintes parâmetros:
    - `url`: A URL da página web a ser buscada (parâmetro obrigatório)
    - `timeout`: Tempo limite de carregamento da página em milissegundos, o padrão é 30000 (30 segundos)
    - `waitUntil`: Especifica quando a navegação é considerada concluída; opções: 'load', 'domcontentloaded', 'networkidle', 'commit', o padrão é 'load'
    - `extractContent`: Se deve extrair de forma inteligente o conteúdo principal, o padrão é true
    - `maxLength`: Comprimento máximo do conteúdo retornado (em caracteres), o padrão é sem limite
    - `returnHtml`: Se deve retornar conteúdo HTML em vez de Markdown, o padrão é false
    - `waitForNavigation`: Se deve aguardar navegação adicional após o carregamento inicial da página (útil para sites com verificação antibot), o padrão é false
    - `navigationTimeout`: Tempo máximo de espera para navegação adicional em milissegundos, o padrão é 10000 (10 segundos)
    - `disableMedia`: Se deve desabilitar recursos de mídia (imagens, folhas de estilo, fontes, mídia), o padrão é true
    - `debug`: Se deve habilitar o modo de depuração (exibindo a janela do navegador), substitui a flag de linha de comando --debug se especificado

- `fetch_urls` - Recupera em lote o conteúdo de páginas web de várias URLs em paralelo
  - Usa busca paralela em múltiplas abas para melhor desempenho
  - Retorna resultados combinados com separação clara entre páginas web
  - Suporta os seguintes parâmetros:
    - `urls`: Array de URLs a buscar (parâmetro obrigatório)
    - Os demais parâmetros são iguais aos de `fetch_url`

- `search` - Realiza pesquisas no Google para uma ou mais consultas com proteções antibot
  - Compartilha uma única sessão do Chromium para execuções com múltiplas consultas para imitar o comportamento humano
  - Salva a impressão digital e o estado de armazenamento por consulta para reduzir CAPTCHAs e limites de taxa
  - Suporta os seguintes parâmetros:
    - `queries`: Array de palavras-chave de pesquisa a executar (parâmetro obrigatório)
    - `limit`: Número máximo de resultados por consulta (padrão 10)
    - `timeout`: Tempo limite de carregamento da página em milissegundos (padrão 60000)
    - `noSaveState`: Desabilita a gravação de arquivos de impressão digital/estado se definido como true
    - `locale`: Dica de localidade para personalização dos resultados (padrão `en-US`)
    - `debug`: Habilita o modo visível do Playwright para resolução manual de CAPTCHA

- `browser_install` - Instala automaticamente o binário do navegador Chromium do Playwright

  - Instala o binário do navegador Chromium necessário quando não estiver disponível
  - Sugerido automaticamente quando ocorrem erros de instalação do navegador
  - Suporta os seguintes parâmetros:
    - `withDeps`: Instala dependências do sistema exigidas pelo navegador Chromium, o padrão é false
    - `force`: Força a instalação mesmo que o Chromium já esteja instalado, o padrão é false

## Dicas

### Lidando com cenários especiais de sites

#### Lidando com mecanismos anti-crawler

- **Aguardar o carregamento completo**: Para sites que usam CAPTCHA, redirecionamentos ou outros mecanismos de verificação, inclua no seu prompt:

  ```
  Please wait for the page to fully load
  ```

  Isso usará o parâmetro `waitForNavigation: true`.

- **Aumentar o tempo limite**: Para sites que carregam lentamente:
  ```
  Please set the page loading timeout to 60 seconds
  ```
  Isso ajusta tanto `timeout` quanto `navigationTimeout` de acordo.

#### Ajustes na obtenção de conteúdo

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

### Depuração e autenticação

#### Habilitando o modo de depuração

- **Ativação dinâmica da depuração**: Para exibir a janela do navegador durante uma operação de busca específica:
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

- **Interagindo com o navegador de depuração**: Quando o modo de depuração está habilitado:

  1. A janela do navegador permanece aberta
  2. Você pode fazer login manualmente no site usando suas credenciais
  3. Após a conclusão do login, o conteúdo será buscado com sua sessão autenticada

- **Habilitar depuração para solicitações específicas**: Mesmo que o servidor já esteja em execução, você pode habilitar o modo de depuração para uma solicitação específica:
  ```
  Please enable debug mode for this authentication step
  ```
  Define `debug: true` apenas para esta solicitação específica, abrindo a janela do navegador para login manual.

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

Você também pode habilitar o modo de navegador visível para depuração:

```bash
node build/index.js --debug
```

## Projetos relacionados

- [g-search-mcp](https://github.com/tekgnosis-net/g-search-mcp): Um poderoso servidor MCP para pesquisa no Google que permite pesquisas paralelas com várias palavras-chave simultaneamente. Perfeito para operações de pesquisa em lote e coleta de dados.

## Licença

Licenciado sob a [Licença MIT](https://choosealicense.com/licenses/mit/)

[![Powered by DartNode](https://dartnode.com/branding/DN-Open-Source-sm.png)](https://dartnode.com "Powered by DartNode - Free VPS for Open Source")
