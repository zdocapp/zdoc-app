# Gitingest

[![Captura de tela da página inicial do Gitingest](https://raw.githubusercontent.com/coderamp-labs/gitingest/refs/heads/main/docs/frontpage.png)](https://gitingest.com)

<!-- Badges -->
<!-- markdownlint-disable MD033 -->
<p align="center">
  <!-- row 1 — install & compat -->
  <a href="https://pypi.org/project/gitingest"><img src="https://img.shields.io/pypi/v/gitingest.svg" alt="PyPI"></a>
  <a href="https://pypi.org/project/gitingest"><img src="https://img.shields.io/pypi/pyversions/gitingest.svg" alt="Python Versions"></a>
  <br>
  <!-- row 2 — quality & community -->
  <a href="https://github.com/coderamp-labs/gitingest/actions/workflows/ci.yml?query=branch%3Amain"><img src="https://github.com/coderamp-labs/gitingest/actions/workflows/ci.yml/badge.svg?branch=main" alt="CI"></a>

  <a href="https://github.com/astral-sh/ruff"><img src="https://img.shields.io/endpoint?url=https://raw.githubusercontent.com/astral-sh/ruff/main/assets/badge/v2.json" alt="Ruff"></a>
  <a href="https://scorecard.dev/viewer/?uri=github.com/coderamp-labs/gitingest"><img src="https://api.scorecard.dev/projects/github.com/coderamp-labs/gitingest/badge" alt="OpenSSF Scorecard"></a>
  <br>
  <a href="https://github.com/coderamp-labs/gitingest/blob/main/LICENSE"><img src="https://img.shields.io/github/license/coderamp-labs/gitingest.svg" alt="License"></a>
  <a href="https://pepy.tech/project/gitingest"><img src="https://pepy.tech/badge/gitingest" alt="Downloads"></a>
  <a href="https://github.com/coderamp-labs/gitingest"><img src="https://img.shields.io/github/stars/coderamp-labs/gitingest" alt="GitHub Stars"></a>
  <a href="https://discord.com/invite/zerRaGK9EC"><img src="https://img.shields.io/badge/Discord-Join_chat-5865F2?logo=discord&logoColor=white" alt="Discord"></a>
  <br>
  <a href="https://trendshift.io/repositories/13519"><img src="https://trendshift.io/api/badge/repositories/13519" alt="Trendshift" height="50"></a>
</p>
<!-- markdownlint-enable MD033 -->

Transforme qualquer repositório Git em um resumo de texto amigável para prompts de LLMs.

Você também pode substituir `hub` por `ingest` em qualquer URL do GitHub para acessar o resumo correspondente.

<!-- Extensions -->
[gitingest.com](https://gitingest.com) · [Extensão do Chrome](https://chromewebstore.google.com/detail/adfjahbijlkjfoicpjkhjicpjpjfaood) · [Complemento do Firefox](https://addons.mozilla.org/firefox/addon/gitingest)

<!-- Languages -->
[Deutsch](https://www.readme-i18n.com/coderamp-labs/gitingest?lang=de) |
[Español](https://www.readme-i18n.com/coderamp-labs/gitingest?lang=es) |
[Français](https://www.readme-i18n.com/coderamp-labs/gitingest?lang=fr) |
[日本語](https://www.readme-i18n.com/coderamp-labs/gitingest?lang=ja) |
[한국어](https://www.readme-i18n.com/coderamp-labs/gitingest?lang=ko) |
[Português](https://www.readme-i18n.com/coderamp-labs/gitingest?lang=pt) |
[Русский](https://www.readme-i18n.com/coderamp-labs/gitingest?lang=ru) |
[中文](https://www.readme-i18n.com/coderamp-labs/gitingest?lang=zh)

## 🚀 Recursos

- **Contexto de código fácil**: Obtenha um resumo em texto a partir da URL de um repositório Git ou de um diretório
- **Formatação inteligente**: Formato de saída otimizado para prompts de LLM
- **Estatísticas sobre**:
  - Estrutura de arquivos e diretórios
  - Tamanho da extração
  - Contagem de tokens
- **Ferramenta CLI**: Execute como um comando de shell
- **Pacote Python**: Importe no seu código

## 📚 Requisitos

- Python 3.8+
- Para repositórios privados: Um Token de Acesso Pessoal (PAT) do GitHub. [Gere seu token **aqui**!](https://github.com/settings/tokens/new?description=gitingest&scopes=repo)

### 📦 Instalação

O Gitingest está disponível no [PyPI](https://pypi.org/project/gitingest/).
Você pode instalá-lo usando `pip`:

```bash
pip install gitingest
```

ou

```bash
pip install gitingest[server]
```

para incluir as dependências do servidor para auto-hospedagem.

No entanto, pode ser uma boa ideia usar o `pipx` para instalá-lo.
Você pode instalar o `pipx` usando seu gerenciador de pacotes preferido.

```bash
brew install pipx
apt install pipx
scoop install pipx
...
```

Se você estiver usando o pipx pela primeira vez, execute:

```bash
pipx ensurepath
```

```bash
# install gitingest
pipx install gitingest
```

## 🧩 Uso da extensão do navegador

<!-- markdownlint-disable MD033 -->
<a href="https://chromewebstore.google.com/detail/adfjahbijlkjfoicpjkhjicpjpjfaood" target="_blank" title="Obter a extensão Gitingest na Chrome Web Store"><img height="48" src="https://github.com/user-attachments/assets/20a6e44b-fd46-4e6c-8ea6-aad436035753" alt="Disponível na Chrome Web Store" /></a>
<a href="https://addons.mozilla.org/firefox/addon/gitingest" target="_blank" title="Obter a extensão Gitingest nos Complementos do Firefox"><img height="48" src="https://github.com/user-attachments/assets/c0e99e6b-97cf-4af2-9737-099db7d3538b" alt="Obter o complemento para Firefox" /></a>
<a href="https://microsoftedge.microsoft.com/addons/detail/nfobhllgcekbmpifkjlopfdfdmljmipf" target="_blank" title="Obter a extensão Gitingest nos Complementos do Microsoft Edge"><img height="48" src="https://github.com/user-attachments/assets/204157eb-4cae-4c0e-b2cb-db514419fd9e" alt="Obter nos Complementos do Edge" /></a>
<!-- markdownlint-enable MD033 -->

A extensão é de código aberto em [lcandy2/gitingest-extension](https://github.com/lcandy2/gitingest-extension).

Issues e solicitações de recursos são bem-vindos no repositório.

## 💡 Uso pela linha de comando

A ferramenta de linha de comando `gitingest` permite analisar bases de código e criar um dump de texto do seu conteúdo.

```bash
# Basic usage (writes to digest.txt by default)
gitingest /path/to/directory

# From URL
gitingest https://github.com/coderamp-labs/gitingest

# or from specific subdirectory
gitingest https://github.com/coderamp-labs/gitingest/tree/main/src/gitingest/utils
```

Para repositórios privados, use a opção `--token/-t`.

```bash
# Get your token from https://github.com/settings/personal-access-tokens
gitingest https://github.com/username/private-repo --token github_pat_...

# Or set it as an environment variable
export GITHUB_TOKEN=github_pat_...
gitingest https://github.com/username/private-repo

# Include repository submodules
gitingest https://github.com/username/repo-with-submodules --include-submodules
```

Por padrão, arquivos listados no `.gitignore` são ignorados. Use `--include-gitignored` se você precisar desses arquivos no resumo.

Por padrão, o resumo é gravado em um arquivo de texto (`digest.txt`) no seu diretório de trabalho atual. Você pode personalizar a saída de duas maneiras:

- Use `--output/-o <filename>` para gravar em um arquivo específico.
- Use `--output/-o -` para enviar diretamente para `STDOUT` (útil para encadear com outras ferramentas).

Veja mais opções e detalhes de uso com:

```bash
gitingest --help
```

## 🐍 Uso como pacote Python

```python
# Synchronous usage
from gitingest import ingest

summary, tree, content = ingest("path/to/directory")

# or from URL
summary, tree, content = ingest("https://github.com/coderamp-labs/gitingest")

# or from a specific subdirectory
summary, tree, content = ingest("https://github.com/coderamp-labs/gitingest/tree/main/src/gitingest/utils")
```

Para repositórios privados, você pode passar um token:

```python
# Using token parameter
summary, tree, content = ingest("https://github.com/username/private-repo", token="github_pat_...")

# Or set it as an environment variable
import os
os.environ["GITHUB_TOKEN"] = "github_pat_..."
summary, tree, content = ingest("https://github.com/username/private-repo")

# Include repository submodules
summary, tree, content = ingest("https://github.com/username/repo-with-submodules", include_submodules=True)
```

Por padrão, isso não grava um arquivo, mas pode ser habilitado com o argumento `output`.

```python
# Asynchronous usage
from gitingest import ingest_async
import asyncio

result = asyncio.run(ingest_async("path/to/directory"))
```

### Uso no Jupyter Notebook

```python
from gitingest import ingest_async

# Use await directly in Jupyter
summary, tree, content = await ingest_async("path/to/directory")

```

Isso ocorre porque os notebooks Jupyter são assíncronos por padrão.

## 🐳 Auto-hospedagem

### Usando Docker

1. Construa a imagem:

   ``` bash
   docker build -t gitingest .
   ```

2. Execute o contêiner:

   ``` bash
   docker run -d --name gitingest -p 8000:8000 gitingest
   ```

A aplicação estará disponível em `http://localhost:8000`.

Se você estiver hospedando em um domínio, pode especificar os hostnames permitidos por meio da variável de ambiente `ALLOWED_HOSTS`.

   ```bash
   # Default: "gitingest.com, *.gitingest.com, localhost, 127.0.0.1".
   ALLOWED_HOSTS="example.com, localhost, 127.0.0.1"
   ```

### Variáveis de ambiente

A aplicação pode ser configurada usando as seguintes variáveis de ambiente:

- **ALLOWED_HOSTS**: Lista separada por vírgulas de hostnames permitidos (padrão: "gitingest.com, *.gitingest.com, localhost, 127.0.0.1")
- **GITINGEST_METRICS_ENABLED**: Habilita o servidor de métricas Prometheus (defina qualquer valor para habilitar)
- **GITINGEST_METRICS_HOST**: Host para o servidor de métricas (padrão: "127.0.0.1")
- **GITINGEST_METRICS_PORT**: Porta para o servidor de métricas (padrão: "9090")
- **GITINGEST_SENTRY_ENABLED**: Habilita o rastreamento de erros do Sentry (defina qualquer valor para habilitar)
- **GITINGEST_SENTRY_DSN**: DSN do Sentry (obrigatório se o Sentry estiver habilitado)
- **GITINGEST_SENTRY_TRACES_SAMPLE_RATE**: Taxa de amostragem para dados de desempenho (padrão: "1.0", intervalo: 0.0-1.0)
- **GITINGEST_SENTRY_PROFILE_SESSION_SAMPLE_RATE**: Taxa de amostragem para sessões de perfil (padrão: "1.0", intervalo: 0.0-1.0)
- **GITINGEST_SENTRY_PROFILE_LIFECYCLE**: Modo de ciclo de vida do perfil (padrão: "trace")
- **GITINGEST_SENTRY_SEND_DEFAULT_PII**: Enviar informações de identificação pessoal por padrão (padrão: "true")
- **S3_ALIAS_HOST**: URL pública/CDN para acessar recursos do S3 (padrão: "127.0.0.1:9000/gitingest-bucket")
- **S3_DIRECTORY_PREFIX**: Prefixo opcional para caminhos de arquivos S3 (se definido, adiciona este valor como prefixo a todos os caminhos S3)

### Usando Docker Compose

O projeto inclui um arquivo `compose.yml` que permite executar facilmente a aplicação tanto em ambientes de desenvolvimento quanto de produção.

#### Estrutura do arquivo Compose

O arquivo `compose.yml` usa âncoras YAML com `&app-base` e `<<: *app-base` para definir uma configuração comum compartilhada entre os serviços:

```yaml
# Common base configuration for all services
x-app-base: &app-base
  build:
    context: .
    dockerfile: Dockerfile
  ports:
    - "${APP_WEB_BIND:-8000}:8000"  # Main application port
    - "${GITINGEST_METRICS_HOST:-127.0.0.1}:${GITINGEST_METRICS_PORT:-9090}:9090"  # Metrics port
  # ... other common configurations
```

#### Serviços

O arquivo define três serviços:

1. **app**: Configuração do serviço de produção
   - Usa o perfil `prod`
   - Define o ambiente do Sentry como "production"
   - Configurado para operação estável com `restart: unless-stopped`

2. **app-dev**: Configuração do serviço de desenvolvimento
   - Usa o perfil `dev`
   - Habilita o modo de depuração
   - Monta o código-fonte para desenvolvimento ao vivo
   - Usa recarregamento automático (hot reloading) para desenvolvimento mais rápido

3. **minio**: Armazenamento de objetos compatível com S3 para desenvolvimento
   - Usa o perfil `dev` (disponível apenas no modo de desenvolvimento)
   - Fornece armazenamento compatível com S3 para desenvolvimento local
   - Acessível via:
     - API: Porta 9000 ([localhost:9000](http://localhost:9000))
     - Console Web: Porta 9001 ([localhost:9001](http://localhost:9001))
   - Credenciais de administrador padrão:
     - Nome de usuário: `minioadmin`
     - Senha: `minioadmin`
   - Configurável por meio de variáveis de ambiente:
     - `MINIO_ROOT_USER`: Nome de usuário de administrador personalizado (padrão: minioadmin)
     - `MINIO_ROOT_PASSWORD`: Senha de administrador personalizada (padrão: minioadmin)
   - Inclui armazenamento persistente via volume Docker
   - Cria automaticamente um bucket e credenciais específicas da aplicação:
     - Nome do bucket: `gitingest-bucket` (configurável via `S3_BUCKET_NAME`)
     - Chave de acesso: `gitingest` (configurável via `S3_ACCESS_KEY`)
     - Chave secreta: `gitingest123` (configurável via `S3_SECRET_KEY`)
   - Essas credenciais são passadas automaticamente para o serviço app-dev via variáveis de ambiente:
     - `S3_ENDPOINT`: URL do servidor MinIO
     - `S3_ACCESS_KEY`: Chave de acesso para o bucket S3
     - `S3_SECRET_KEY`: Chave secreta para o bucket S3
     - `S3_BUCKET_NAME`: Nome do bucket S3
     - `S3_REGION`: Região para o bucket S3 (padrão: us-east-1)
     - `S3_ALIAS_HOST`: URL pública/CDN para acessar recursos do S3 (padrão: "127.0.0.1:9000/gitingest-bucket")

#### Exemplos de uso

Para executar a aplicação no modo de desenvolvimento:

```bash
docker compose --profile dev up
```

Para executar a aplicação no modo de produção:

```bash
docker compose --profile prod up -d
```

Para construir e executar a aplicação:

```bash
docker compose --profile prod build
docker compose --profile prod up -d
```

## 🤝 Contribuindo

### Formas não técnicas de contribuir

- **Criar uma Issue**: Se você encontrar um bug ou tiver uma ideia para um novo recurso, por favor [crie uma issue](https://github.com/coderamp-labs/gitingest/issues/new) no GitHub. Isso nos ajudará a acompanhar e priorizar sua solicitação.
- **Divulgar**: Se você gosta do Gitingest, compartilhe com seus amigos, colegas e nas redes sociais. Isso nos ajudará a fazer a comunidade crescer e tornar o Gitingest ainda melhor.
- **Usar o Gitingest**: O melhor feedback vem do uso no mundo real! Se você encontrar algum problema ou tiver ideias de melhoria, avise-nos [criando uma issue](https://github.com/coderamp-labs/gitingest/issues/new) no GitHub ou entrando em contato conosco no [Discord](https://discord.com/invite/zerRaGK9EC).

### Formas técnicas de contribuir

O Gitingest procura ser amigável para contribuidores de primeira viagem, com uma base de código simples em Python e HTML. Se precisar de qualquer ajuda ao trabalhar com o código, fale conosco no [Discord](https://discord.com/invite/zerRaGK9EC). Para instruções detalhadas sobre como fazer um pull request, consulte [CONTRIBUTING.md](./CONTRIBUTING.md).

## 🛠️ Stack

- [Tailwind CSS](https://tailwindcss.com) - Frontend
- [FastAPI](https://github.com/fastapi/fastapi) - Framework de backend
- [Jinja2](https://jinja.palletsprojects.com) - Templates HTML
- [tiktoken](https://github.com/openai/tiktoken) - Estimativa de tokens
- [posthog](https://github.com/PostHog/posthog) - Análises incríveis
- [Sentry](https://sentry.io) - Rastreamento de erros e monitoramento de desempenho

### Procurando um pacote JavaScript/FileSystemNode?

Confira a alternativa em NPM 📦 Repomix: <https://github.com/yamadashy/repomix>

## 🚀 Crescimento do projeto

[![Star History Chart](https://api.star-history.com/svg?repos=coderamp-labs/gitingest&type=Date)](https://star-history.com/#coderamp-labs/gitingest&Date)
