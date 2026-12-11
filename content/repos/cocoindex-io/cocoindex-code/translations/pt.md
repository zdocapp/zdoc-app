<p align="center">
<img width="2428" alt="cocoindex code" src="https://github.com/user-attachments/assets/d05961b4-0b7b-42ea-834a-59c3c01717ca" />
</p>


<h1 align="center">Busca semântica de código baseada em AST</h1>

![effect](https://github.com/user-attachments/assets/cb3a4cae-0e1f-49c4-890b-7bb93317ab60)


O CocoIndex Code oferece busca semântica baseada em AST para sua base de código, construída sobre o motor de transformação de dados em Rust [CocoIndex](https://github.com/cocoindex-io/cocoindex). Use-o pela CLI ou conecte Claude, Codex, Cursor e outros agentes de codificação por meio de uma [Skill](#skill-recommended) ou [MCP](#mcp-server).

<div align="center">

[![Discord](https://img.shields.io/discord/1314801574169673738?logo=discord&color=5B5BD6&logoColor=white)](https://discord.com/invite/zpA9S2DR7s)
[![GitHub](https://img.shields.io/github/stars/cocoindex-io/cocoindex?color=5B5BD6)](https://github.com/cocoindex-io/cocoindex)
[![Documentation](https://img.shields.io/badge/Documentation-394e79?logo=readthedocs&logoColor=00B9FF)](https://cocoindex.io/docs/getting_started/quickstart)
[![License](https://img.shields.io/badge/license-Apache%202.0-5B5BD6?logoColor=white)](https://opensource.org/licenses/Apache-2.0)
[![cocoindex-code MCP server](https://glama.ai/mcp/servers/cocoindex-io/cocoindex-code/badge)](https://glama.ai/mcp/servers/cocoindex-io/cocoindex-code)
<!--[![PyPI - Downloads](https://img.shields.io/pypi/dm/cocoindex)](https://pypistats.org/packages/cocoindex) -->
[![PyPI Downloads](https://static.pepy.tech/badge/cocoindex/month)](https://pepy.tech/projects/cocoindex)
[![CI](https://github.com/cocoindex-io/cocoindex/actions/workflows/CI.yml/badge.svg?event=push&color=5B5BD6)](https://github.com/cocoindex-io/cocoindex/actions/workflows/CI.yml)
[![release](https://github.com/cocoindex-io/cocoindex/actions/workflows/release.yml/badge.svg?event=push&color=5B5BD6)](https://github.com/cocoindex-io/cocoindex/actions/workflows/release.yml)


Dê uma estrela ao [CocoIndex](https://github.com/cocoindex-io/cocoindex) se achar útil.

[Deutsch](https://readme-i18n.com/cocoindex-io/cocoindex-code?lang=de) |
[English](https://readme-i18n.com/cocoindex-io/cocoindex-code?lang=en) |
[Español](https://readme-i18n.com/cocoindex-io/cocoindex-code?lang=es) |
[français](https://readme-i18n.com/cocoindex-io/cocoindex-code?lang=fr) |
[日本語](https://readme-i18n.com/cocoindex-io/cocoindex-code?lang=ja) |
[한국어](https://readme-i18n.com/cocoindex-io/cocoindex-code?lang=ko) |
[Português](https://readme-i18n.com/cocoindex-io/cocoindex-code?lang=pt) |
[Русский](https://readme-i18n.com/cocoindex-io/cocoindex-code?lang=ru) |
[中文](https://readme-i18n.com/cocoindex-io/cocoindex-code?lang=zh)

</div>


<a id="get-started--zero-config-lets-go"></a>

## Primeiros passos

### Instalação

Usando [pipx](https://pipx.pypa.io/stable/installation/):
```bash
pipx install 'cocoindex-code[full]'          # batteries included (local embeddings)
pipx upgrade cocoindex-code                  # upgrade
```

Usando [uv](https://docs.astral.sh/uv/getting-started/installation/):
```bash
uv tool install --upgrade 'cocoindex-code[full]'
```

Dois estilos de instalação — eles espelham as variantes de imagem Docker com os mesmos nomes:
- `cocoindex-code[full]` — tudo incluído. Instala `sentence-transformers` para que embeddings locais (sem necessidade de chave API) funcionem imediatamente. O prompt interativo `ccc init` usa por padrão [Snowflake/snowflake-arctic-embed-xs](https://huggingface.co/Snowflake/snowflake-arctic-embed-xs).
- `cocoindex-code` (slim) — apenas LiteLLM; requer um provedor de embeddings em nuvem e chave API. Use quando não quiser as dependências de embeddings locais (~1 GB de torch + transformers).

Em seguida, configure sua [integração com agente de codificação](#coding-agent-integration) — ou pule para [Uso manual da CLI](#manual-cli-usage) se preferir controle direto.

## Integração com agentes de codificação

Este repositório é um **único marketplace de plugins** (`.claude-plugin/marketplace.json`) consumido tanto pelo **Claude Code** quanto pelo **Grok** — mesmo ID de plugin `cocoindex-code`, mesma skill `ccc`. O Grok ativa opcionalmente os hooks e o servidor MCP incluídos com `--trust`; usuários do Claude Code podem instalar o mesmo marketplace e contar apenas com a skill ou carregar hooks/MCP do plugin conforme necessário.

### Skill (recomendado)

Instale a skill `ccc` para que seu agente de codificação use automaticamente a busca semântica quando necessário:

```bash
npx skills add cocoindex-io/cocoindex-code
```

A skill ensina o agente a lidar com inicialização, indexação e busca, para que você não precise executar `ccc init` ou `ccc index` manualmente. O agente mantém o índice atualizado enquanto você trabalha.

O agente usa a busca semântica automaticamente quando for útil. Você também pode incentivá-lo explicitamente — basta pedir para ele pesquisar na base de código, por exemplo, *"find how user sessions are managed"*, ou digitar `/ccc` para invocar a skill diretamente.

Funciona com o [Claude Code](https://docs.anthropic.com/en/docs/claude-code) e outros agentes compatíveis com skills.

#### Marketplace de plugins do Claude Code

Para usuários do Claude Code, este repositório também é um [marketplace de plugins](https://code.claude.com/docs/en/plugin-marketplaces). Instale a skill de dentro do Claude Code com:

```text
/plugin marketplace add cocoindex-io/cocoindex-code
/plugin install cocoindex-code@cocoindex-code
```

Isso inclui a mesma skill `ccc`, com fixação de versão e `/plugin marketplace update` para atualizações.

Há uma cópia do plugin apenas com a skill, sem hooks e sem servidor MCP, em [`plugins/cocoindex-code/`](plugins/cocoindex-code/) para o diretório de plugins do Claude: a mesma skill `ccc`, um ícone e um README curto, nada mais.

O repositório também fornece `hooks/hooks.json` e `.mcp.json` para o Grok (e para instalações do plugin no Claude Code que carregam esses arquivos); usuários do Claude que querem apenas a busca por skill podem usar a skill sozinha e adicionar MCP manualmente na seção [Servidor MCP](#mcp-server) abaixo, em vez de usar o `.mcp.json` incluído.

#### Plugin do Grok

Para usuários do [Grok](https://github.com/xai-org/grok), instale via sistema de plugins do Grok. O plugin empacota três componentes:

| Componente | Finalidade |
|-----------|---------|
| **Skill** (`skills/ccc/`) | O agente executa `ccc search` / `ccc index` pela CLI (igual ao Claude Code acima) |
| **Hook** (`hooks/hooks.json`) | `SessionStart` + `PostToolUse` (Edit/Write/…) → `ccc index` incremental quando `.cocoindex_code/settings.yml` existir (nunca no diretório que guarda as configurações de usuário do ccc, `~` por padrão) |
| **MCP** (`.mcp.json`) | Servidor stdio `ccc mcp` — ferramenta `search` com `refresh_index=true` por padrão |

O Grok **não** importa `enabledPlugins` nem o cache de plugins do Claude; instale separadamente mesmo que você já use cocoindex no Claude Code.

**Instalação completa** (skill + hook + MCP):

```bash
grok plugin marketplace add cocoindex-io/cocoindex-code
grok plugin install cocoindex-io/cocoindex-code --trust
grok plugin enable cocoindex-code
```

Prefira a forma abreviada do GitHub (`cocoindex-io/cocoindex-code`) para instalar — `grok plugin install cocoindex-code` pode falhar quando nenhum plugin do marketplace corresponder a esse nome simples.

`--trust` é obrigatório para que o Grok ative os hooks e o servidor MCP do plugin (as skills carregam quando o plugin é ativado).

**Apenas skill** (equivalente ao Claude Code — sem hook de autoindexação, sem ferramenta MCP):

Instale e ative como acima, depois desative os componentes opcionais:

1. **Hooks** — abra `/hooks`, selecione os hooks `SessionStart` / `PostToolUse` de `cocoindex-code`, pressione `Space` para desativar.
2. **MCP** — abra `/mcps`, selecione `cocoindex-code`, pressione `Space` para desativar; ou persista em `~/.grok/config.toml`:

```toml
[mcp_servers.cocoindex-code]
enabled = false
```

O agente continua responsável pela indexação via skill `ccc` (`ccc index` / `ccc search --refresh` quando desatualizado), igual ao Claude Code.

Para evitar importar servidores MCP da sua configuração de usuário do Claude/Cursor (não relacionada a este plugin):

```toml
[compat.claude]
mcps = false

[compat.cursor]
mcps = false
```

#### Plugin do Oh My Pi

O [Oh My Pi](https://github.com/can1357/oh-my-pi) lê `.omp-plugin/marketplace.json` (preferencial) e recorre a `.claude-plugin/marketplace.json`.

```bash
omp plugin marketplace add cocoindex-io/cocoindex-code
omp plugin install cocoindex-code@cocoindex-code --scope project
```

Em seguida, reinicie a sessão (`/reload-plugins` não recarrega extensões). Requer `ccc` no `PATH` (`uv tool install --upgrade 'cocoindex-code[full]'`).

| Componente | Finalidade |
|-----------|---------|
| **Skill** (`skills/ccc/`) | O agente executa `ccc search` / `ccc index` pela CLI |
| **Hook** (`extensions/ccc-index.ts` via `package.json#omp.extensions`) | `session_start` + `tool_result` pós-edição → `ccc index` incremental quando `.cocoindex_code/settings.yml` existir (nunca no diretório que guarda as configurações de usuário do ccc, `~` por padrão) |
| **MCP** (`.mcp.json`) | Servidor stdio `ccc mcp` |

O OMP **não** executa hooks de comando `hooks/hooks.json` do Claude. A extensão TypeScript é o equivalente no OMP ao par SessionStart + PostToolUse do Claude/Grok.

Apenas skill (sem MCP, sem autoindexação): instale a skill via `npx skills add cocoindex-io/cocoindex-code`, ou execute `ccc search` / `ccc index` pelo shell.

#### Extensão do Gemini CLI

O [Gemini CLI](https://github.com/google-gemini/gemini-cli) instala o repositório como extensão (`gemini-extension.json`): o servidor `ccc mcp`, além de `GEMINI.md`, as instruções da skill `ccc` como arquivo de contexto da extensão.

```bash
gemini extensions install https://github.com/cocoindex-io/cocoindex-code
```

Requer `ccc` no `PATH` (`uv tool install --upgrade 'cocoindex-code[full]'`). Atualize com `gemini extensions update cocoindex-code`.

#### Manifestos Agent Plugins

A raiz do repositório também traz `plugin.json` e `mcp.json` no formato [Agent Plugins](https://agent-plugins.org/), para o Codex e outros clientes que leem esse padrão: a skill `ccc` em `skills/` e o mesmo servidor `ccc mcp` que a linha do Codex na seção [Servidor MCP](#mcp-server) registra manualmente.

### Servidor MCP

<!-- Ownership marker for the official MCP registry. It must match "name" in server.json. Keep the next line. -->
<!-- mcp-name: io.github.cocoindex-io/cocoindex-code -->

Como alternativa, use `ccc mcp` para executar como um servidor MCP:

<details>
<summary>Claude Code</summary>

```bash
claude mcp add cocoindex-code -- ccc mcp
```
</details>

<details>
<summary>Codex</summary>

```bash
codex mcp add cocoindex-code -- ccc mcp
```
</details>

<details>
<summary>OpenCode</summary>

```bash
opencode mcp add
```
Digite o nome do servidor MCP: `cocoindex-code`
Selecione o tipo do servidor MCP: `local`
Digite o comando a executar: `ccc mcp`

Ou use opencode.json:
```json
{
  "$schema": "https://opencode.ai/config.json",
  "mcp": {
    "cocoindex-code": {
      "type": "local",
      "command": [
        "ccc", "mcp"
      ]
    }
  }
}
```
</details>

<details>
<summary>Kilo Code</summary>

Adicione um servidor MCP local em `~/.config/kilo/kilo.jsonc`, `kilo.jsonc` ou `.kilo/kilo.jsonc`:

```json
{
  "mcp": {
    "cocoindex-code": {
      "type": "local",
      "command": ["ccc", "mcp"],
      "enabled": true
    }
  }
}
```
</details>

<details>
<summary>Oh My Pi</summary>

Prefira a instalação pelo marketplace acima. MCP manual de projeto (`.omp/mcp.json`):

```json
{
  "mcpServers": {
    "cocoindex-code": {
      "command": "ccc",
      "args": ["mcp"]
    }
  }
}
```
</details>

Uma vez configurado, o agente pode usar a busca semântica para encontrar código por descrição, explorar bases de código desconhecidas e localizar implementações sem nomes exatos.

> **Nota:** O comando `cocoindex-code` (sem subcomando) ainda funciona como servidor MCP para compatibilidade retroativa. Ele cria configurações automaticamente a partir de variáveis de ambiente na primeira execução.

<details>
<summary>Referência da ferramenta MCP</summary>

Ao executar como servidor MCP (`ccc mcp`), a seguinte ferramenta é exposta:

**`search`** — Busca na base de código usando similaridade semântica.

```
search(
    query: str,                          # Natural language query or code snippet
    limit: int = 5,                      # Maximum results (1-100)
    offset: int = 0,                     # Pagination offset
    refresh_index: bool = True,          # Refresh index before querying
    languages: list[str] | None = None,  # Filter by language (e.g. ["python", "typescript"])
    paths: list[str] | None = None,      # Filter by path glob (e.g. ["src/utils/*"])
)
```

Retorna trechos de código correspondentes com caminho do arquivo, linguagem, conteúdo do código, números de linha e pontuação de similaridade.
</details>

## Uso manual da CLI

Você também pode usar a CLI diretamente — útil para controle manual, executar a indexação após alterar configurações, verificar status ou pesquisar fora de um agente.

```bash
ccc init                                # initialize project (creates settings)
ccc index                               # build the index
ccc search "authentication logic"       # search!
```

O daemon em segundo plano inicia automaticamente no primeiro uso.

> **Dica:** Você pode pular `ccc init` e ir direto para `ccc index` — ele inicializa automaticamente novos projetos com configurações padrão. Se as configurações globais também estiverem ausentes (primeiro uso na máquina), ele guia você pela mesma configuração de modelo que `ccc init` quando executado interativamente; execuções não interativas (scripts, hooks) ainda exigem um `ccc init` único antes.

> **Nota:** `ccc index` nunca inicializa automaticamente o diretório que contém o diretório de configurações de usuário do ccc: seu diretório pessoal por padrão (`~/.cocoindex_code` guarda as configurações globais e arquivos do daemon), ou o pai de `$COCOINDEX_CODE_DIR` quando esse diretório se chama `.cocoindex_code`. Um projeto ali cobriria todos os repositórios abaixo dele. Os hooks de editor ignoram esse diretório mesmo que ele já seja um projeto. Se uma versão mais antiga do ccc transformou seu diretório pessoal em um projeto (`~/.cocoindex_code/settings.yml` existe), execute `ccc reset --all` no seu diretório pessoal: ele remove as configurações e índices desse projeto e mantém suas configurações globais. Para indexar todo o seu diretório pessoal de propósito, execute `ccc init` lá.

### Referência da CLI

| Comando | Descrição |
|---------|-------------|
| `ccc init` | Inicializa um projeto — cria arquivos de configuração, adiciona `.cocoindex_code/` ao `.gitignore` |
| `ccc index` | Constrói ou atualiza o índice (auto-inicializa se necessário). Mostra progresso em streaming. |
| `ccc search <query>` | Busca semântica em toda a base de código |
| `ccc grep <pattern> [path]` | Busca estrutural de código por exemplo (sem necessidade de índice) |
| `ccc status` | Mostra estatísticas do índice (contagem de chunks, contagem de arquivos, divisão por linguagem) |
| `ccc duplicates` | Agrupa chunks semelhantes do índice existente |
| `ccc mcp` | Executa como servidor MCP no modo stdio |
| `ccc doctor` | Executa diagnósticos — verifica configurações, daemon, modelo, correspondência de arquivos e saúde do índice |
| `ccc reset` | Exclui bancos de dados do índice. `--all` também remove as configurações. `-f` pula a confirmação. |
| `ccc version` | Imprime a versão da CLI |
| `ccc daemon status` | Mostra versão do daemon, tempo ativo e projetos carregados |
| `ccc daemon restart` | Reinicia o daemon em segundo plano |
| `ccc daemon stop` | Para o daemon |

### Opções de busca

```bash
ccc search database schema                           # basic search
ccc search --lang python --lang markdown schema      # filter by language
ccc search --path 'src/utils/*' query handler        # filter by path
ccc search --offset 10 --limit 5 database schema     # pagination
ccc search --refresh database schema                 # update index first, then search
```

Por padrão, `ccc search` restringe os resultados ao seu diretório de trabalho atual (relativo à raiz do projeto). Use `--path` para substituir.

### Encontrar código semelhante em um repositório

Construa o índice com `ccc index` antes de executar `ccc duplicates`.

```bash
ccc duplicates                                          # whole index, default threshold 0.95
ccc duplicates --lang python --path 'src/*'             # filter by language and path
ccc duplicates --threshold 0.98 --min-lines 10 --json   # near-identical chunks of 10+ lines
```

O comando lê embeddings armazenados sem executar o modelo nem atualizar o índice. Cada grupo é conectado por pares com pontuação igual ou superior a `--threshold` (padrão 0,95). Dois chunks no mesmo grupo podem ser conectados por meio de um terceiro chunk mesmo que sua própria pontuação esteja abaixo do limite, portanto um limite menor pode mesclar muitos chunks fracamente relacionados em um grupo grande. Chunks do mesmo arquivo cujos intervalos de linhas se sobrepõem nunca correspondem entre si, porque o indexador sobrepõe chunks vizinhos. Trate grupos de similaridade como candidatos para revisão manual. A comparação exata leva tempo quadrático no número de chunks selecionados, portanto use filtros de arquivo e linguagem em índices grandes.

### Busca estrutural (`ccc grep`)

`ccc grep` encontra código por **estrutura**, não por texto — você escreve um padrão por exemplo e ele corresponde à árvore sintática (via `code_match` do cocoindex), portanto formatação, espaços em branco e tokens intermediários não importam. Ele roda totalmente local: sem índice, daemon ou embeddings necessários.

```bash
ccc grep 'def \NAME(\(ARGS*\)):'                      # every Python function def under the cwd
ccc grep 'foo(\(ARGS*\))' src/                        # calls to foo(...) anywhere under src/
ccc grep 'fn \NAME(\(A*\))' --lang rust               # restrict to one language
ccc grep 'class \NAME:' --path 'tests/**'            # restrict to a path glob
ccc grep 'TODO(\(A*\))' path/to/file.py               # a single file
```

Metavariáveis usam o sigilo `\`: `\NAME` captura um nó, `\(NAME*\)` uma sequência de irmãos, `\_`/`\*` correspondem anonimamente. O padrão é correspondido por linguagem, portanto uma única invocação varre todos os arquivos-fonte suportados (outros são ignorados). Dentro de um projeto inicializado, `ccc grep` respeita os padrões include/exclude do projeto e `.gitignore`; caso contrário, varre todos os arquivos-fonte suportados sob o caminho.

Os resultados fluem para o terminal arquivo por arquivo conforme cada correspondência é encontrada (na ordem de conclusão, pois os arquivos são comparados em paralelo) em vez de todos de uma vez no final. Cada arquivo correspondente mostra seu intervalo de linhas; em um TTY o caminho é colorido, os números de linha ficam esmaecidos e o contexto não correspondente ao redor de uma correspondência fica esmaecido para que ela se destaque.

> **Nota:** `ccc grep` depende do recurso estrutural `code_match` do cocoindex. Até que ele seja lançado em uma versão publicada do cocoindex, execute contra uma compilação local do cocoindex.

## Docker

Uma imagem Docker está disponível para equipes que desejam uma configuração reproduzível e sem dependências — sem necessidade de Python, `uv` ou dependências de sistema no host.

A abordagem recomendada é um **contêiner persistente**: inicie-o uma vez e use `docker exec` para executar comandos da CLI ou conectar sessões MCP a ele. O daemon interno permanece aquecido entre sessões, de modo que o modelo de embeddings é carregado apenas uma vez.

### Escolhendo uma imagem

Duas variantes são publicadas a cada lançamento:

| Tag | Tamanho | Backends de embeddings | Quando escolher |
|---|---|---|---|
| `cocoindex/cocoindex-code:latest` (slim, padrão) | ~450 MB | LiteLLM (nuvem: OpenAI, Voyage, Gemini, Ollama, …) | Maioria dos usuários. Embeddings na nuvem, imagem menor, pulls rápidos. |
| `cocoindex/cocoindex-code:full` | ~5 GB | sentence-transformers (local) + LiteLLM | Quando você quer embeddings locais sem chave API, ou um contêiner pronto para uso offline. Mais pesada por causa de torch + transformers. |

O restante desta seção usa `:latest` — substitua por `:full` nos comandos `image:` / `docker run` se quiser a variante completa.

> **Usuários de Mac executando a variante `:full`:** a inferência local de embeddings roda apenas em CPU dentro do Docker, porque o Docker no macOS não consegue acessar a GPU Metal (MPS) da Apple. Se quiser embeddings locais e inferência rápida, instale nativamente: `pipx install 'cocoindex-code[full]'`. A variante `:latest` (slim) não é afetada — o LiteLLM executa o modelo do lado do provedor, então Docker vs. nativo não faz diferença.

### Início rápido — `docker compose up -d`

Suba em uma linha — sem precisar clonar (bash / zsh):

```bash
# macOS / Windows
docker compose -f <(curl -L https://raw.githubusercontent.com/cocoindex-io/cocoindex-code/refs/heads/main/docker/docker-compose.yml) up -d

# Linux (aligns file ownership on bind-mounted paths with your host user)
PUID=$(id -u) PGID=$(id -g) docker compose -f <(curl -L https://raw.githubusercontent.com/cocoindex-io/cocoindex-code/refs/heads/main/docker/docker-compose.yml) up -d
```

Ou pegue [`docker/docker-compose.yml`](./docker/docker-compose.yml) e execute `docker compose up -d` ao lado dele (funciona em qualquer shell, incluindo Windows cmd / PowerShell).

Por padrão seu diretório pessoal é montado no contêiner (defina `COCOINDEX_HOST_WORKSPACE` para restringir a uma pasta de código específica). Os dados de índice e o cache do modelo de embeddings persistem em um volume Docker entre reinicializações. Seu arquivo de configurações globais em `$HOME/.cocoindex_code/global_settings.yml` é visível e editável no host; as edições entram em vigor no seu próximo comando `ccc`.

> **Escolha uma imagem diferente:** defina `COCOINDEX_CODE_IMAGE` para substituir o padrão. Por exemplo, a variante `:full` ou GHCR:
> ```bash
> COCOINDEX_CODE_IMAGE=cocoindex/cocoindex-code:full docker compose up -d
> COCOINDEX_CODE_IMAGE=ghcr.io/cocoindex-io/cocoindex-code:latest docker compose up -d
> ```

### Ou: `docker run`

<details>
<summary>Docker Desktop (macOS / Windows)</summary>

```bash
docker run -d --name cocoindex-code \
  --volume "$HOME:/workspace" \
  --volume cocoindex-data:/var/cocoindex \
  -e COCOINDEX_CODE_HOST_PATH_MAPPING="/workspace=$HOME" \
  cocoindex/cocoindex-code:latest
```
</details>

<details>
<summary>Linux (com <code>PUID</code>/<code>PGID</code>)</summary>

```bash
docker run -d --name cocoindex-code \
  -e PUID=$(id -u) -e PGID=$(id -g) \
  --volume "$HOME:/workspace" \
  --volume cocoindex-data:/var/cocoindex \
  -e COCOINDEX_CODE_HOST_PATH_MAPPING="/workspace=$HOME" \
  cocoindex/cocoindex-code:latest
```
</details>

### Wrapper de shell para comandos `ccc`

Cole isto em `~/.bashrc` / `~/.zshrc` para que `ccc` pareça nativo no host e escolha o projeto certo com base no seu diretório atual:

```bash
ccc() {
  docker exec -it -e COCOINDEX_CODE_HOST_CWD="$PWD" cocoindex-code ccc "$@"
}
```

Agora faça `cd` para um projeto dentro do seu workspace e execute `ccc init`, `ccc index`, `ccc search ...` ou `ccc status`.

### Conecte seu agente de codificação

<details>
<summary>Claude Code</summary>

Registre o MCP de dentro do projeto de destino para que `$PWD` aponte para lá:

```bash
claude mcp add cocoindex-code -- docker exec -i \
  -e COCOINDEX_CODE_HOST_CWD="$PWD" cocoindex-code ccc mcp
```

Ou via `.mcp.json`:

```json
{
  "mcpServers": {
    "cocoindex-code": {
      "type": "stdio",
      "command": "docker",
      "args": [
        "exec",
        "-i",
        "-e",
        "COCOINDEX_CODE_HOST_CWD=${PWD}",
        "cocoindex-code",
        "ccc",
        "mcp"
      ]
    }
  }
}
```

> Nota: use `-i` (não `-it`). A flag `-t` aloca um terminal, o que interfere nas mensagens JSON do MCP via stdin/stdout — adicione-a apenas para comandos `ccc` interativos como `ccc init`.
</details>

<details>
<summary>Codex</summary>

```bash
codex mcp add cocoindex-code -- docker exec -i \
  -e COCOINDEX_CODE_HOST_CWD="$PWD" cocoindex-code ccc mcp
```
</details>

### Atualizando de uma imagem mais antiga

Imagens anteriores usavam volumes separados `cocoindex-db` e `cocoindex-model-cache`; a imagem atual os consolida em um único volume `cocoindex-data`. Antes de baixar a nova imagem, remova o contêiner e os volumes antigos — os índices são reconstruídos no seu próximo `ccc index`, e o modelo de embeddings é repovoado automaticamente na primeira inicialização:

```bash
docker rm -f cocoindex-code
docker volume rm cocoindex-db cocoindex-model-cache
```

### Configuração via variáveis de ambiente

Passe a configuração para `docker run` / compose com `-e`:

```bash
# Extra extensions (e.g. Typesafe Config, SBT build files)
-e COCOINDEX_CODE_EXTRA_EXTENSIONS="conf,sbt"

# Exclude build artefacts (Scala/SBT example)
-e COCOINDEX_CODE_EXCLUDE_PATTERNS='["**/target/**","**/.bloop/**","**/.metals/**"]'

# Set an API key
-e VOYAGE_API_KEY=your-key
```

> **Nota de segurança:** montar `$HOME` dá ao contêiner acesso de leitura e escrita a tudo o que está abaixo dele. Se isso for amplo demais, faça bind-mount de um diretório mais restrito (`COCOINDEX_HOST_WORKSPACE=/path/to/code`).

### Construir a imagem localmente

```bash
docker build -t cocoindex-code:local -f docker/Dockerfile .
```

## Recursos
- **Busca semântica de código**: Encontre código relevante usando consultas em linguagem natural quando o grep não funciona bem.
- **Indexação incremental**: O [motor de indexação em Rust](https://github.com/cocoindex-io/cocoindex) reindexa apenas arquivos alterados.
- **Suporte multilíngue**: Python, JavaScript/TypeScript, Rust, Go, Java, C/C++, C#, SQL, Shell e mais.
- **Armazenamento integrado**: Nenhuma configuração de banco de dados necessária.
- **Provedores de embeddings**: SentenceTransformers local via extra `[full]`, sem chave API, ou mais de 100 provedores em nuvem via LiteLLM.

## Configuração

Para um guia detalhado sobre escolha e configuração de modelos de embeddings, consulte [EMBEDDINGS.md](EMBEDDINGS.md).

A configuração reside em dois arquivos YAML, ambos criados automaticamente por `ccc init`.

### Configurações do usuário (`~/.cocoindex_code/global_settings.yml`)

Compartilhado entre todos os projetos. Controla o modelo de embeddings e variáveis de ambiente para o daemon.

```yaml
embedding:
  provider: sentence-transformers                    # or "litellm"
  model: Snowflake/snowflake-arctic-embed-xs
  device: mps                                        # optional: cpu, cuda, mps (auto-detected if omitted)
  min_interval_ms: 300                               # optional: pace LiteLLM embedding requests to reduce 429s; defaults to 5 for LiteLLM
  mps_low_watermark_ratio: 0.4                       # optional: PyTorch allocator soft limit
  mps_high_watermark_ratio: 0.5                      # optional: PyTorch allocator hard limit

  # Optional extra kwargs passed to the embedder, separately for indexing vs query.
  # `ccc init` auto-populates these for known models (e.g. Cohere, Voyage, Nvidia NIM,
  # nomic-ai code-retrieval models, Snowflake arctic-embed).
  # indexing_params:
  #   input_type: search_document        # litellm: input_type
  # query_params:
  #   input_type: search_query           # sentence-transformers: prompt_name

envs:                                                # extra environment variables for the daemon
  OPENAI_API_KEY: your-key                           # only needed if not already in your shell environment

daemon:
  idle_timeout_minutes: 180                          # optional: exit the daemon after this long without client activity (default 180, 0 = never)
  keep_alive_with_mcp: true                          # optional: keep the daemon warm while an MCP client is connected (default true)
```

> **Nota:** O daemon herda seu ambiente de shell. Se uma chave API (por exemplo, `OPENAI_API_KEY`) já estiver definida como variável de ambiente, você não precisa duplicá-la em `envs`. O campo `envs` é apenas para valores que não estão no seu ambiente.

> **Segurança de memória no Apple Silicon:** Chamadas MPS de SentenceTransformer usam o [subprocesso de GPU isolado do CocoIndex](https://github.com/cocoindex-io/cocoindex/blob/v1.0.18/python/cocoindex/_internal/runner.py), mantendo o modelo carregado enquanto isolam alocações Metal do daemon. As marcas d'água baixa e alta são proporções do conjunto de trabalho máximo recomendado pelo PyTorch; aqui o padrão é `0.4` e `0.5`. O CocoIndex tenta novamente falhas de falta de memória MPS com lotes progressivamente menores, e o cocoindex-code [libera cache não utilizado do alocador](https://docs.pytorch.org/docs/stable/generated/torch.mps.empty_cache.html) após cada execução de índice. Variáveis de ambiente explícitas `COCOINDEX_RUN_GPU_IN_SUBPROCESS`, `PYTORCH_MPS_LOW_WATERMARK_RATIO` e `PYTORCH_MPS_HIGH_WATERMARK_RATIO` têm precedência sobre esses padrões.

> **Concorrência de indexação:** Múltiplos projetos podem preparar índices simultaneamente, enquanto o CocoIndex serializa suas chamadas de GPU por meio de seu único subprocesso MPS. Uma busca só aguarda quando seu próprio projeto ainda precisa do índice inicial.

> **Tempo limite de inatividade:** o daemon em segundo plano mantém o modelo de embeddings na RAM, portanto ele encerra após `daemon.idle_timeout_minutes` sem atividade do cliente e reinicia automaticamente no seu próximo comando `ccc` ou busca MCP. Por padrão, uma sessão MCP ativa envia heartbeats periódicos para que o daemon permaneça aquecido enquanto seu agente de codificação estiver conectado. Defina `daemon.keep_alive_with_mcp: false` para deixar o daemon encerrar por inatividade durante sessões MCP longas e liberar o modelo entre requisições reais. Defina `idle_timeout_minutes: 0` para manter o daemon rodando para sempre.

> **Localização personalizada:** defina `COCOINDEX_CODE_DIR` para colocar `global_settings.yml` em outro lugar que não `~/.cocoindex_code/` — útil se quiser que o arquivo fique junto aos seus projetos (por exemplo, em uma pasta sincronizada).

#### `indexing_params` / `query_params`

Alguns modelos de embeddings expõem modos diferentes para documentos e consultas (recuperação assimétrica). Por exemplo, modelos v3 da Cohere esperam `input_type: search_document` ao gerar embeddings de conteúdo do corpus e `input_type: search_query` ao gerar embeddings de uma consulta do usuário; vários modelos SentenceTransformers usam `prompt_name: passage` / `prompt_name: query` para o mesmo fim. Esses ajustes ficam em `indexing_params` e `query_params`:

```yaml
embedding:
  provider: litellm
  model: cohere/embed-english-v3.0
  indexing_params:
    input_type: search_document
  query_params:
    input_type: search_query
```

`ccc init` preenche esses campos automaticamente para modelos que reconhece — incluindo todos os Cohere v3, Voyage, Nvidia NIM, embeddings do Gemini (`gemini/gemini-embedding-*`, `gemini/text-embedding-*`, `gemini/embedding-*` — o LiteLLM mapeia automaticamente `input_type` para o `task_type` do Gemini), `nomic-ai/CodeRankEmbed`, `nomic-ai/nomic-embed-code`, `nomic-ai/nomic-embed-text-v1`/`v1.5`, `mixedbread-ai/mxbai-embed-large-v1` e a família `Snowflake/snowflake-arctic-embed-*` — e imprime os padrões escolhidos. Para outros modelos, deixa um modelo comentado em `embedding:` para que você possa preencher manualmente.

Embeddings da OpenAI (`text-embedding-3-*`, `text-embedding-ada-002`) ficam intencionalmente fora da lista: são simétricos e não têm ajuste equivalente.

**Chaves aceitas:** `prompt_name` (sentence-transformers) e `input_type` (litellm). Outras chaves são rejeitadas na inicialização do daemon com um erro claro. Nota: `dimensions` não é exposto aqui intencionalmente — a dimensão de saída deve ser idêntica para indexação e consulta, portanto é uma configuração global do modelo e não por lado.

**O Doctor verifica os dois lados.** `ccc doctor` exercita o modelo uma vez com `indexing_params` e outra com `query_params`, relatando cada um como uma entrada separada `Model Check (indexing)` / `Model Check (query)` — assim uma configuração incorreta de um lado é diagnosticável sem se esconder atrás do outro.

**Aviso de ponte legada:** se você estiver atualizando de uma versão anterior e seu `global_settings.yml` usar `nomic-ai/CodeRankEmbed` ou `nomic-ai/nomic-embed-code` sem `indexing_params` / `query_params`, o daemon continua aplicando o comportamento anterior (`prompt_name: query` em tempo de consulta) e imprime um aviso único pedindo que você torne a configuração explícita. Você pode silenciar o aviso adicionando um bloco vazio como `query_params: {}`.

### Configurações do projeto (`<project>/.cocoindex_code/settings.yml`)

Por projeto. Controla quais arquivos indexar.

```yaml
include_patterns:
  - "**/*.py"
  - "**/*.js"
  - "**/*.ts"
  - "**/*.rs"
  - "**/*.go"
  # ... (sensible defaults for 28+ file types)

exclude_patterns:
  - "**/.*"                # hidden directories
  - "**/__pycache__"
  - "**/node_modules"
  - "**/dist"
  # ...

max_file_size: 500KB       # skip files larger than this (default: no limit)

language_overrides:
  - ext: inc               # treat .inc files as PHP
    lang: php

chunkers:
  - ext: toml              # use a custom chunker for .toml files
    module: example_toml_chunker:toml_chunker
```

> `.cocoindex_code/` é adicionado automaticamente ao `.gitignore` durante a inicialização.

`max_file_size` mantém arquivos empacotados ou gerados fora do índice sem precisar enumerá-los em `exclude_patterns`. Aceita uma contagem simples de bytes (`1048576`) ou um tamanho com sufixo de unidade binária: `B`, `KB`, `MB`, `GB` (insensível a maiúsculas/minúsculas, então `500KB` e `500 kb` são iguais). O limite é inclusivo, e omitir a chave indexa arquivos de qualquer tamanho. Aplica-se onde quer que a correspondência de arquivos do projeto aconteça, então `ccc grep` pula os mesmos arquivos.

Após editar `include_patterns`, `exclude_patterns`, `max_file_size` ou `language_overrides`:

- Execute `ccc doctor` para visualizar quais arquivos correspondem.
- Execute `ccc index` ou `ccc search --refresh ...` para atualizar o índice existente.
- Você não precisa excluir o índice nem reiniciar o daemon para essas alterações de correspondência de arquivos.
- Após qualquer alteração em `language_overrides`, a próxima execução refaz o chunking de todos os arquivos, incluindo arquivos cujo conteúdo não mudou; a execução os relata como reprocessados. Chunks cujo texto não mudou mantêm seus embeddings em cache.

Se você adicionar ou alterar `chunkers` personalizados, ou editar um módulo de chunker, reinicie o daemon (`ccc daemon restart`) e depois execute `ccc index`. O daemon importa os chunkers uma vez na inicialização, então até reiniciar ele continua rodando o código antigo do chunker. A primeira execução após o reinício refaz o chunking de todos os arquivos, não apenas daqueles aos quais a entrada alterada se aplica; chunks cujo texto não mudou mantêm seus embeddings em cache. Um chunker conta como alterado quando seu valor `module:` muda ou quando o arquivo do módulo que ele nomeia muda. Edições em outros módulos que esse arquivo importa não são detectadas: após tal edição, altere também o arquivo do próprio módulo do chunker (por exemplo, atualize um comentário de versão nele).

Use `chunkers` quando quiser controlar como um tipo de arquivo é dividido em chunks antes da indexação.

`module: example_toml_chunker:toml_chunker` significa:
- `example_toml_chunker` é um módulo Python local
- `toml_chunker` é a função dentro desse módulo

Na prática, isso geralmente significa:
- você cria um arquivo Python no seu projeto, por exemplo `example_toml_chunker.py`
- você adiciona uma função nesse arquivo
- você aponta `settings.yml` para ela com `module.path:function_name`

A função deve usar esta assinatura:

```python
from pathlib import Path
from cocoindex_code.chunking import Chunk

def my_chunker(path: Path, content: str) -> tuple[str | None, list[Chunk]]:
    ...
```

- `path` é o arquivo sendo indexado
- `content` é o texto completo desse arquivo
- retorne `language_override` como uma string como `"toml"` se quiser substituir a detecção de linguagem
- retorne `None` como `language_override` se quiser manter a linguagem detectada
- retorne uma `list[Chunk]` com os chunks que deseja armazenar no índice

Consulte [`src/cocoindex_code/chunking.py`](./src/cocoindex_code/chunking.py) para os tipos públicos e [`tests/example_toml_chunker.py`](./tests/example_toml_chunker.py) para um exemplo completo.

## Modelos de Embeddings

Com o extra `[full]` instalado, `ccc init` usa por padrão um modelo local do SentenceTransformers ([Snowflake/snowflake-arctic-embed-xs](https://huggingface.co/Snowflake/snowflake-arctic-embed-xs)) — sem necessidade de chave API. Para usar um modelo diferente, edite `~/.cocoindex_code/global_settings.yml`.

> As entradas `envs` abaixo só são necessárias se a chave ainda não estiver no seu ambiente de shell — o daemon herda seu ambiente automaticamente.

<details>
<summary>Ollama (Local)</summary>

```yaml
embedding:
  model: ollama/nomic-embed-text
```

Defina `OLLAMA_API_BASE` em `envs:` se seu servidor Ollama não estiver em `http://localhost:11434`.

</details>

<details>
<summary>OpenAI</summary>

```yaml
embedding:
  model: text-embedding-3-small
  min_interval_ms: 300                               # optional: override the 5ms LiteLLM default
envs:
  OPENAI_API_KEY: your-api-key
```

</details>

<details>
<summary>Compatível com OpenAI (endpoint personalizado)</summary>

Muitos provedores (vLLM, LM Studio, LocalAI, Together, Fireworks, DeepInfra, …) expõem uma API de embeddings compatível com OpenAI. Use o prefixo `openai/` e aponte `OPENAI_BASE_URL` para seu endpoint:

```yaml
embedding:
  model: openai/your-model-name
envs:
  OPENAI_BASE_URL: https://your-endpoint/v1
  OPENAI_API_KEY: your-api-key
```

Não anexe `/embeddings` à URL base — o LiteLLM cuida disso.

</details>

<details>
<summary>Azure OpenAI</summary>

```yaml
embedding:
  model: azure/your-deployment-name
envs:
  AZURE_API_KEY: your-api-key
  AZURE_API_BASE: https://your-resource.openai.azure.com
  AZURE_API_VERSION: "2024-06-01"
```

</details>

<details>
<summary>Gemini</summary>

```yaml
embedding:
  model: gemini/gemini-embedding-001
envs:
  GEMINI_API_KEY: your-api-key
```

</details>

<details>
<summary>Mistral</summary>

```yaml
embedding:
  model: mistral/mistral-embed
envs:
  MISTRAL_API_KEY: your-api-key
```

</details>

<details>
<summary>Voyage (otimizado para código)</summary>

```yaml
embedding:
  model: voyage/voyage-code-3
envs:
  VOYAGE_API_KEY: your-api-key
```

</details>

<details>
<summary>Cohere</summary>

```yaml
embedding:
  model: cohere/embed-v4.0
envs:
  COHERE_API_KEY: your-api-key
```

</details>

<details>
<summary>AWS Bedrock</summary>

```yaml
embedding:
  model: bedrock/amazon.titan-embed-text-v2:0
envs:
  AWS_ACCESS_KEY_ID: your-access-key
  AWS_SECRET_ACCESS_KEY: your-secret-key
  AWS_REGION_NAME: us-east-1
```

</details>

<details>
<summary>Nebius</summary>

```yaml
embedding:
  model: nebius/BAAI/bge-en-icl
envs:
  NEBIUS_API_KEY: your-api-key
```

</details>

Qualquer [modelo suportado pelo LiteLLM](https://docs.litellm.ai/docs/embedding/supported_embedding) funciona. Ao usar um modelo LiteLLM, defina `provider: litellm` (ou omita `provider` — LiteLLM é o padrão para modelos que não são `sentence-transformers`). Para a lista completa de variáveis de ambiente que cada provedor lê (chaves API, URLs base, regiões, …), consulte [Setting API Keys](https://docs.litellm.ai/docs/set_keys) do LiteLLM.

### Modelos locais SentenceTransformers

Defina `provider: sentence-transformers` e use qualquer modelo [SentenceTransformers](https://www.sbert.net/) (sem necessidade de chave API).

**Exemplo — modelo de texto de propósito geral:**
```yaml
embedding:
  provider: sentence-transformers
  model: nomic-ai/nomic-embed-text-v1.5
```

**Recuperação de código otimizada para GPU:**

[`nomic-ai/CodeRankEmbed`](https://huggingface.co/nomic-ai/CodeRankEmbed) oferece recuperação de código significativamente melhor do que o modelo padrão. Possui 137M de parâmetros, requer ~1 GB de VRAM e tem janela de contexto de 8192 tokens.

```yaml
embedding:
  provider: sentence-transformers
  model: nomic-ai/CodeRankEmbed
```

**Nota:** Trocar de modelo requer reindexar sua base de código (`ccc reset && ccc index`), pois as dimensões dos vetores diferem.

## Linguagens suportadas

| Linguagem | Aliases | Extensões de arquivo |
|----------|---------|-----------------|
| c | | `.c` |
| cpp | c++ | `.cpp`, `.cc`, `.cxx`, `.h`, `.hpp` |
| csharp | csharp, cs | `.cs` |
| css | | `.css`, `.scss` |
| dart | | `.dart` |
| dtd | | `.dtd` |
| elixir | | `.ex`, `.exs` |
| fortran | f, f90, f95, f03 | `.f`, `.f90`, `.f95`, `.f03` |
| go | golang | `.go` |
| html | | `.html`, `.htm` |
| java | | `.java` |
| javascript | js | `.js` |
| json | | `.json` |
| kotlin | | `.kt`, `.kts` |
| lua | | `.lua` |
| markdown | md | `.md`, `.mdx` |
| pascal | pas, dpr, delphi | `.pas`, `.dpr` |
| php | | `.php` |
| python | | `.py` |
| r | | `.r` |
| ruby | | `.rb` |
| rust | rs | `.rs` |
| scala | | `.scala` |
| solidity | | `.sol` |
| sql | | `.sql` |
| svelte | | `.svelte` |
| swift | | `.swift` |
| toml | | `.toml` |
| tsx | | `.tsx` |
| typescript | ts | `.ts` |
| vue | | `.vue` |
| xml | | `.xml` |
| yaml | | `.yaml`, `.yml` |

### Localização personalizada do banco de dados

Por padrão, os bancos de dados do índice (`cocoindex.db` e `target_sqlite.db`) ficam ao lado das configurações em `<project>/.cocoindex_code/`. Ao executar no Docker, você pode querer os bancos no sistema de arquivos nativo do contêiner por desempenho (LMDB não funciona bem em volumes montados), mantendo o código-fonte e as configurações em um volume montado.

Defina `COCOINDEX_CODE_DB_PATH_MAPPING` para remapear locais de banco de dados por prefixo de caminho:

```bash
COCOINDEX_CODE_DB_PATH_MAPPING=/workspace=/db-files
```

Com esse mapeamento, um projeto em `/workspace/myrepo` armazena seus bancos em `/db-files/myrepo/` em vez de `/workspace/myrepo/.cocoindex_code/`. Os arquivos de configuração permanecem no local original.

Múltiplos mapeamentos são separados por vírgula e resolvidos em ordem (a primeira correspondência vence):

```bash
COCOINDEX_CODE_DB_PATH_MAPPING=/workspace=/db-files,/workspace2=/db-files2
```

Tanto a origem quanto o destino devem ser caminhos absolutos. Se nenhum mapeamento corresponder, o local padrão é usado.

## Solução de problemas

Execute `ccc doctor` para verificar suas configurações, saúde do daemon, modelo de embeddings, correspondência de arquivos e status do índice.

### `sqlite3.Connection object has no attribute enable_load_extension`

Algumas instalações do Python (por exemplo, a pré-instalada no macOS) vêm com uma biblioteca SQLite que não habilita extensões.

**Correção no macOS:** Instale o Python pelo [Homebrew](https://brew.sh/):

```bash
brew install python3
```

Em seguida, reinstale o cocoindex-code (consulte [Primeiros passos](#get-started) para opções de instalação):

Usando pipx:
```bash
pipx install cocoindex-code       # first install
pipx upgrade cocoindex-code       # upgrade
```

Usando uv (instalar ou atualizar):
```bash
uv tool install --upgrade cocoindex-code
```

### `MDB_MAP_FULL: Environment mapsize limit reached`

O índice é armazenado em um banco de dados LMDB cujo tamanho máximo é fixado quando o daemon inicia. O teto padrão é **4 GiB**, que bases de código com dezenas de milhares de arquivos podem esgotar, especialmente com modelos de embeddings de alta dimensão como `nomic-ai/CodeRankEmbed`.

Aumente o teto com a variável de ambiente `COCOINDEX_LMDB_MAP_SIZE` (valor em **bytes**). O LMDB só aumenta o arquivo à medida que dados são gravados, então um limite alto não pré-aloca disco — é seguro defini-lo generosamente:

```yaml
# ~/.cocoindex_code/global_settings.yml
envs:
  COCOINDEX_LMDB_MAP_SIZE: "34359738368"   # 32 GiB (= 32 * 1024^3)
```

Ou, se preferir definir no seu ambiente de shell (o daemon herda):

```bash
export COCOINDEX_LMDB_MAP_SIZE=$((32 * 1024 * 1024 * 1024))   # 32 GiB
```

O tamanho do mapa é lido quando o daemon inicia, portanto reinicie-o para aplicar a alteração e depois reindexe:

```bash
ccc daemon restart
ccc index
```

> Esta etapa manual é temporária. Assim que [cocoindex#2108](https://github.com/cocoindex-io/cocoindex/issues/2108) for integrado, o tamanho do mapa crescerá automaticamente quando necessário e `COCOINDEX_LMDB_MAP_SIZE` não será mais necessário.

## Legado: Variáveis de ambiente

Se você configurou anteriormente o `cocoindex-code` por variáveis de ambiente, o comando MCP `cocoindex-code` ainda as lê e migra automaticamente para configurações YAML na primeira execução. Recomendamos mudar para as configurações YAML em novas instalações.

| Variável de ambiente | Equivalente YAML |
|---------------------|-----------------|
| `COCOINDEX_CODE_EMBEDDING_MODEL` | `embedding.model` em `global_settings.yml` |
| `COCOINDEX_CODE_DEVICE` | `embedding.device` em `global_settings.yml` |
| `COCOINDEX_CODE_ROOT_PATH` | Execute `ccc init` na raiz do seu projeto em vez disso |
| `COCOINDEX_CODE_EXCLUDED_PATTERNS` | `exclude_patterns` em `settings.yml` do projeto |
| `COCOINDEX_CODE_EXTRA_EXTENSIONS` | `include_patterns` + `language_overrides` em `settings.yml` do projeto |

## Telemetria

O `cocoindex-code` envia telemetria anônima de uso por meio do CocoIndex para que possamos ver como a ferramenta é usada de forma agregada e priorizar melhorias. Os eventos se identificam como `application: cocoindex-code`.

Nós **não** coletamos seu código-fonte, caminhos de arquivo, consultas, resultados de busca, embeddings, configurações ou qualquer outro conteúdo da sua base de código ou ambiente.

Para desativar, defina:

```bash
export COCOINDEX_DISABLE_USAGE_TRACKING=1
```

## Base de código grande / Enterprise
Equipes que indexam repositórios grandes ou múltiplos podem compartilhar índices do [CocoIndex](https://github.com/cocoindex-io/cocoindex) entre desenvolvedores. Recursos Enterprise incluem desduplicação entre branches.

> Se a indexação falhar com `MDB_MAP_FULL`, aumente o tamanho do mapa LMDB. Veja [`MDB_MAP_FULL: Environment mapsize limit reached`](#mdb_map_full-environment-mapsize-limit-reached) em Solução de problemas.

Para ajuda com configuração remota, envie um e-mail para linghua@cocoindex.io.

## Contribuindo

Contribuições são bem-vindas. Este projeto usa [uv](https://docs.astral.sh/uv/getting-started/installation/) para desenvolvimento. A CI verifica lint, formatação, tipos e testes para cada PR. Execute as mesmas verificações localmente antes de abrir um PR; verificações pre-commit com falha são a causa mais comum de CI vermelha em PRs recebidos.

### 1. Instalar as dependências de desenvolvimento

Após instalar o [uv](https://docs.astral.sh/uv/getting-started/installation/), sincronize o projeto. Isso instala tudo o que as verificações precisam — incluindo [prek](https://github.com/j178/prek), um executor rápido de pre-commit, além de Ruff, mypy e pytest:

```bash
uv sync
```

### 2. Executar todas as verificações antes de cada PR

Execute a suíte completa de hooks em todos os arquivos — isso é exatamente o que a CI executa:

```bash
uv run prek run --all-files
```

Ela executa correções de espaço à direita / fim de arquivo, lint (`--fix`) e formatação Ruff, validação de `uv.lock`, verificação de tipos mypy e a suíte pytest. Corrija tudo o que ela relatar (o Ruff corrige automaticamente a maioria dos problemas de lint/formatação), execute novamente até passar e depois faça push.

### 3. (Opcional) Executar automaticamente em cada commit

Para que as mesmas verificações rodem em cada `git commit`, instale o hook git uma única vez:

```bash
uv run prek install
```

Para mais detalhes, consulte nosso [guia de contribuição](https://cocoindex.io/docs/contributing/guide).

## Licença

Apache-2.0
