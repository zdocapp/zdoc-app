<div align="center">

<img src="https://img.pub/p/e810c5680509b4f051a5.png" width="128" alt="Logo do LandPPT" />

# LandPPT

Plataforma de geração de apresentações baseada em grandes modelos de linguagem (LLM): informe um tema ou envie documentos para gerar slides HTML / SVG editáveis, com suporte a roteiros de apresentação, narração página por página, vídeos explicativos e exportação em múltiplos formatos.

[![GitHub stars](https://img.shields.io/github/stars/sligter/LandPPT?style=flat-square)](https://github.com/sligter/LandPPT/stargazers)
[![GitHub forks](https://img.shields.io/github/forks/sligter/LandPPT?style=flat-square)](https://github.com/sligter/LandPPT/network)
[![GitHub issues](https://img.shields.io/github/issues/sligter/LandPPT?style=flat-square)](https://github.com/sligter/LandPPT/issues)
[![License](https://img.shields.io/badge/license-Apache%202.0-blue.svg?style=flat-square)](LICENSE)
[![Python](https://img.shields.io/badge/python-3.11+-blue.svg?style=flat-square)](https://www.python.org)
[![FastAPI](https://img.shields.io/badge/FastAPI-0.104+-green.svg?style=flat-square)](https://fastapi.tiangolo.com)
[![Docker](https://img.shields.io/badge/docker-supported-blue.svg?style=flat-square)](https://hub.docker.com/r/bradleylzh/landppt)

**简体中文** · [English](README_EN.md) · Versão atual `0.6.0`

<!-- Keep these links. Translations will automatically update with the README. -->
[Deutsch](https://zdoc.app/de/sligter/LandPPT) | 
[Español](https://zdoc.app/es/sligter/LandPPT) | 
[Français](https://zdoc.app/fr/sligter/LandPPT) | 
[日本語](https://zdoc.app/ja/sligter/LandPPT) | 
[한국어](https://zdoc.app/ko/sligter/LandPPT) | 
[Português](https://zdoc.app/pt/sligter/LandPPT) | 
[Русский](https://zdoc.app/ru/sligter/LandPPT)

[Documentação](http://landppt-doc.52yyds.top/docs) · [Docker Hub](https://hub.docker.com/r/bradleylzh/landppt) · [Issues](https://github.com/sligter/LandPPT/issues) · [Discussions](https://github.com/sligter/LandPPT/discussions) · [Guia de implantação](deploy/README.md)

</div>

## ❤️ Patrocinadores

Este projeto é patrocinado por <a href="https://a6api.ai/?auth=register&aff=SiOW">A6API (Bolsa de Tokens A6)</a> · **[Quer aparecer aqui?](mailto:ai@yydsapp.com)**

<details open>
<summary>Clique para recolher</summary>

<table>
  <tr>
    <td width="300"><a href="https://a6api.ai/?auth=register&aff=SiOW"><img src="assets/sponsors/a6api.jpg" alt="A6API (Bolsa de Tokens A6)" width="280"></a></td>
    <td>
      <strong>Plataforma de negociação de tokens de IA · Comparador de preços de tokens</strong><br>
      🛒 <strong>Milhares de fornecedores, comparação em um só lugar</strong>: multiplicadores de GPT a partir de 0,01; roteamento inteligente escolhe automaticamente o canal mais rápido e econômico, uma única chave para modelos de toda a rede<br>
      🛡 <strong>Canais verificados, compensação 10x em caso de falsificação</strong>: controle rigoroso contra diluição, fraude e inflação de tokens; preço baixo sem abrir mão da qualidade<br>
      🎁 <strong>10 milhões de tokens grátis todos os dias</strong>: renovação automática diária; a cada amigo convidado que se cadastrar, ganhe mais 10 milhões sem data de validade
    </td>
  </tr>
</table>

</details>

## Prévia da interface

<table>
  <tr>
    <td width="50%" align="center">
      <img src="assets/screenshots/home.png" alt="Página de apresentação do produto" />
      <br /><sub>Página de apresentação do produto</sub>
    </td>
    <td width="50%" align="center">
      <img src="assets/screenshots/dashboard.png" alt="Início de criação e projetos recentes" />
      <br /><sub>Início de criação e projetos recentes</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" align="center">
      <img src="assets/screenshots/editor.png" alt="Área de edição: tema Roma Antiga" />
      <br /><sub>Área de edição e assistente de IA (Exemplo 1)</sub>
    </td>
    <td width="50%" align="center">
      <img src="assets/screenshots/editor-2.png" alt="Área de edição: tema jaqueta" />
      <br /><sub>Área de edição e assistente de IA (Exemplo 2)</sub>
    </td>
  </tr>
</table>

<details>
<summary>Ver mais exemplos (geração de roteiro / resultado de exportação)</summary>

<p align="center">
  <img src="https://img.pub/p/c53b752e0a6833c0ee87.png" alt="Exemplo de geração de roteiro" />
  <br /><sub>Geração de roteiro</sub>
</p>
<p align="center">
  <img src="https://img.pub/p/62694101810bfa472db9.png" alt="Exemplo de resultado de exportação" />
  <br /><sub>Resultado de exportação</sub>
</p>

</details>

## Principais recursos

- **Análise multiformato de documentos e pesquisa**: suporta `.pdf`, `.docx`, `.xlsx`, `.pptx`, `.md`, `.txt`, `.jpg`, `.jpeg` e `.png` (arquivos Office são analisados via MarkItDown e precisam conter texto editável; não há suporte para `.doc` / `.xls` / `.ppt`). Suporta busca e resumo web com Tavily e SearXNG.
- **Geração de slides em modo duplo**:
  - *Modo padrão (HTML)*: confirmação de requisitos → edição do esboço → acompanhamento de tarefas → geração paralela de slides HTML, com modelos mestres globais, modelos de cenário e edição por chat na barra lateral de IA.
  - *Modo rápido (pacotes de modelos SVG)*: a IA gera conteúdo estruturado, seleciona layouts reutilizáveis do pacote de modelos e preenche componentes SVG; suporta pacotes integrados, importados, criação a partir de `.pptx` / `.potx` / `.ppsx` ("réplica visual" ou "manter fundo original", limite de 50 MB / 40 páginas por arquivo) e criação com IA.
- **Multimodelo e roteamento por função**: compatível com OpenAI, Anthropic Claude, Google Gemini, Azure OpenAI, Ollama e APIs compatíveis com OpenAI (DeepSeek, Moonshot, Qwen etc.). É possível definir modelos separados para esboço, slides, edição, modelos e roteiros.
- **Imagens de múltiplas fontes**: integra biblioteca local, Pixabay / Unsplash e geração de imagens por IA (OpenAI DALL·E, Gemini, SiliconFlow, Pollinations), desativado por padrão (`ENABLE_IMAGE_SERVICE=true` para ativar).
- **Roteiro, narração e vídeo explicativo**: gera roteiros em DOCX / Markdown / notas de PPT; suporta narração página a página com Edge-TTS, Fish Audio e ComfyUI Qwen3-TD, exportando vídeos MP4 1080p (30/60 fps) com legendas via `ffmpeg`; a página pública compartilhada suporta reprodução de áudio e legendas.
- **Contas e implantação multilocatário**: login por usuário/e-mail, OAuth do GitHub / Linux Do, verificação de e-mail, limitação de cadastros, Cloudflare Turnstile e sistema opcional de créditos. Tarefas em segundo plano (PDF / PPTX / vídeo) suportam execução assíncrona via Worker.
- **Integração automatizada**: serviço MCP Streamable HTTP integrado, endpoints compatíveis com OpenAI (`/v1/chat/completions`, `/v1/completions`, `/v1/models`) e API REST autenticada por API Key.

### PPTX e outros métodos de exportação

Além de PDF, HTML, imagens, DOCX e Markdown, o formato PPTX oferece 5 métodos de exportação:

| Método de exportação | Páginas aplicáveis | Características | Dependências adicionais |
| :--- | :--- | :--- | :--- |
| Exportação PPTX no cliente (Beta) | Páginas HTML | Conversão no navegador; texto e formas suportadas permanecem editáveis | Nenhuma |
| PPTX de objetos nativos SVG | Páginas SVG | Converte texto e formas em objetos nativos do PowerPoint | Nenhuma |
| PPTX vetorial fiel SVG | Páginas SVG | Uma camada SVG completa por página para maior fidelidade | Nenhuma |
| PPTX baseado em imagens | Todas | Capturas no servidor; maior fidelidade para layouts complexos, não editável | Nenhuma |
| PPTX padrão (legado) | Páginas HTML | Exibido somente quando ativado pelo administrador com licença configurada | `APRYSE_LICENSE_KEY` |

## Início rápido

### Requisitos de ambiente

- Python 3.11+ (execução local a partir do código-fonte)
- Node.js 22.12+ (obrigatório para compilar os ativos do frontend localmente)
- SQLite 3 (padrão local, sem necessidade de banco externo)
- `ffmpeg` (obrigatório para exportar vídeos explicativos)
- Docker e Docker Compose (opcional para implantação em contêineres)

### Método 1: Execução local (uv)

```bash
git clone https://github.com/sligter/LandPPT.git
cd LandPPT

# 编译 Ant Design 前端资源
npm ci --prefix frontend
npm run build --prefix frontend

# 安装 Python 依赖
uv sync --extra dev

# 初始化配置（至少填写一个 AI 提供商的 API Key）
cp .env.example .env

# 启动服务（默认 http://localhost:8000，SQLite + 内存缓存）
uv run python run.py
```

<details>
<summary>Instalação com pip (sem uv)</summary>

```bash
git clone https://github.com/sligter/LandPPT.git
cd LandPPT

python -m venv venv
# Windows: venv\Scripts\activate
# macOS / Linux: source venv/bin/activate

npm ci --prefix frontend
npm run build --prefix frontend
pip install -e .
cp .env.example .env
python run.py
```

</details>

### Método 2: Docker Compose (recomendado para produção)

O `docker-compose.yml` orquestra `landppt` (Web), `worker`, PostgreSQL, Valkey, RustFS (incluindo criação automática de bucket `rustfs-init`) e `pptx-renderer`:

```bash
cp .env.example .env
# 生产启动前至少修改：AI API Key、SECRET_KEY、POSTGRES_PASSWORD

docker compose up -d
docker compose logs -f landppt
```

- Interface web: `http://localhost:8000` (ajustável via `LANDPPT_PORT`)
- Documentação da API: `http://localhost:8000/docs`
- Verificação de saúde: `http://localhost:8000/health`
- Console RustFS: `http://localhost:9001` (compatível com as variáveis legadas `MINIO_ROOT_USER` / `MINIO_ROOT_PASSWORD`)

> A orquestração de produção desativa por padrão a inicialização automática de administrador; na primeira implantação, defina `LANDPPT_BOOTSTRAP_ADMIN_ENABLED=true` com usuário e senha e altere ou desative após o login.

### Método 3: Contêiner único do Docker

```bash
# 先在当前目录准备 .env（至少包含 AI API Key）
docker pull bradleylzh/landppt:latest

docker run -d \
  --name landppt \
  -p 8000:8000 \
  -v $(pwd)/.env:/app/.env \
  -v landppt_data:/app/data \
  -v landppt_uploads:/app/uploads \
  -v landppt_reports:/app/research_reports \
  -v landppt_cache:/app/temp \
  -v landppt_lib:/app/lib \
  bradleylzh/landppt:latest
```

### Método 4: Implantação em um clique no Railway

[![Deploy on Railway](https://railway.com/button.svg)](https://railway.com/deploy/landppt-ai-presentations)

Implantação em nó único usando a imagem oficial `bradleylzh/landppt` e PostgreSQL, com arquivos salvos no volume persistente `/app/data`. Cada implantação gera automaticamente uma `SECRET_KEY` aleatória e uma senha de administrador (consulte a variável `LANDPPT_BOOTSTRAP_ADMIN_PASSWORD`).

<details>
<summary>Hot-reload de desenvolvimento, depuração do frontend e testes de regressão de UI</summary>

```bash
cp .env.example .env
npm ci --prefix frontend
npm run build --prefix frontend
docker compose -f docker-compose-dev.yaml up -d --build
```

- A configuração de desenvolvimento monta o código-fonte local com hot-reload e inicializa a conta padrão `admin` / `admin123` (somente uso local).
- O código-fonte do frontend fica em `frontend/` e compila em `src/landppt/web/static/antd/`; durante o desenvolvimento, execute `npm run dev --prefix frontend` para compilação contínua.
- Instale o Chromium antes de executar os testes isolados de regressão de UI:

```bash
uv run --extra dev python -m playwright install chromium
uv run --extra dev pytest tests/test_app_ui.py tests/test_antd_ui.py tests/test_antd_projects_ui.py tests/test_antd_account_ui.py tests/test_antd_admin_ui.py tests/test_antd_admin_management_ui.py tests/test_antd_community_ui.py tests/test_antd_images_ui.py tests/test_antd_templates_ui.py tests/test_antd_creation_research_ui.py tests/test_antd_home_generator_ui.py tests/test_antd_presentation_ui.py tests/test_antd_todo_ui.py tests/test_antd_editor_ui.py tests/test_antd_remaining_ui.py tests/test_template_package_workspace_ui.py -q
```

</details>

### Migrações de banco de dados

Por padrão, as migrações são detectadas e executadas automaticamente na inicialização (desativável com `LANDPPT_AUTO_MIGRATE_ON_STARTUP=false`). Em bancos compartilhados por múltiplos nós ou ao atualizar versões antigas para o recurso de pacotes de modelos (migração `019`, que adiciona campos como `template_kind` aos modelos antigos e cria a tabela de versões), recomenda-se rodar a migração separadamente antes de iniciar a nova versão:

```bash
uv run python -m landppt.cli migrate
# Compose 环境：
# docker compose exec landppt python -m landppt.cli migrate
```

Consulte [deploy/README.md](deploy/README.md#helm-and-argo-cd) para armazenamento compartilhado, isolamento do renderizador e Jobs de migração no Helm e Argo CD.

## Configuração

Veja todas as variáveis de ambiente em [`.env.example`](.env.example) e sua definição no código em `src/landppt/core/config.py`.

### Configuração mínima (local)

```env
DEFAULT_AI_PROVIDER=openai
OPENAI_API_KEY=your_openai_api_key_here
# 也可改用 ANTHROPIC_API_KEY / GOOGLE_API_KEY / 本地 Ollama

HOST=0.0.0.0
PORT=8000
```

### Alterações obrigatórias em produção

```env
SECRET_KEY=replace-with-long-random-string
POSTGRES_PASSWORD=replace-with-strong-password

LANDPPT_BOOTSTRAP_ADMIN_ENABLED=false
# 首次部署可临时设为 true 并指定管理员账号密码
# LANDPPT_BOOTSTRAP_ADMIN_USERNAME=
# LANDPPT_BOOTSTRAP_ADMIN_PASSWORD=

LANDPPT_API_KEY=replace-with-strong-random-key
# 多密钥格式：LANDPPT_API_KEYS=admin:prod-key,robot:n8n-key

# 生产数据库与缓存
# DATABASE_URL=postgresql://landppt:password@localhost:5432/landppt
# CACHE_BACKEND=valkey
# VALKEY_URL=valkey://localhost:6379
```

### Configurações opcionais comuns

```env
# 按角色分配模型
OUTLINE_MODEL_NAME=gpt-4o-mini
SLIDE_GENERATION_MODEL_NAME=gpt-4o
SPEECH_SCRIPT_MODEL_NAME=gpt-4o-mini

# 深度研究
TAVILY_API_KEY=
# SEARXNG_HOST=http://localhost:8888
# RESEARCH_PROVIDER=tavily   # tavily | searxng | both

# 图像服务（默认关闭）
ENABLE_IMAGE_SERVICE=true
PIXABAY_API_KEY=
UNSPLASH_ACCESS_KEY=
SILICONFLOW_API_KEY=

# TTS 配音（可选）
# FISH_AUDIO_API_KEY=
# FISH_AUDIO_MODEL_ID=s2.1-pro-free
# FISH_AUDIO_REFERENCE_ID=
# COMFYUI_BASE_URL=http://127.0.0.1:8188
# COMFYUI_TTS_WORKFLOW_PATH=tests/Qwen3-TD-TTS.json

# 账号 / OAuth / 积分 / 旧版 PPTX 导出
# ENABLE_USER_REGISTRATION=true
# GITHUB_OAUTH_ENABLED=false
# ENABLE_CREDITS_SYSTEM=false
# APRYSE_LICENSE_KEY=
```

## Dependências e limites de capacidade

| Recurso | Dependências obrigatórias | Observações |
| :--- | :--- | :--- |
| Geração básica (esboço / PPT HTML) | Pelo menos uma chave de provedor de IA | Também aceita inferência local offline com Ollama |
| Pesquisa aprofundada | `TAVILY_API_KEY` ou SearXNG | Opcional |
| Imagens web / IA | `ENABLE_IMAGE_SERVICE=true` + chave correspondente | Desativado por padrão |
| Criar pacotes de modelos a partir de PPTX | LibreOffice `pptx-renderer` + modelo de modelos | Incluído no Compose; réplica visual exige modelo multimodal com entrada de imagem |
| Exportação de vídeo explicativo (MP4) | `ffmpeg` | TTS opcional via ComfyUI / Fish Audio |
| Exportação PPTX padrão legada | `APRYSE_LICENSE_KEY` (licença comercial) | Desativado por padrão; exportação no cliente não depende disso |
| Produção multiusuário e tarefas assíncronas | PostgreSQL + Valkey + RustFS + Worker | Recomenda-se `docker-compose.yml` |

## MCP e integração automatizada

Após entrar no LandPPT, crie uma chave em `Perfil → API Key` (`/auth/profile#apikeys`) e copie o valor do cabeçalho com o prefixo `Bearer ` em `Perfil → Configuração MCP` (`/auth/profile#mcp`). Em um agente com suporte a Streamable HTTP, preencha:

| Campo | Valor |
| :--- | :--- |
| Nome do servidor | `LandPPT` |
| Tipo | Streamable HTTP (conectar à URL) |
| URL | `http://127.0.0.1:8000/mcp` |
| Cabeçalho | `Authorization: Bearer <API Key>` (ou `X-API-Key: <API Key>`) |

Ferramentas e comportamentos comuns:

- **Fluxo de geração**: `landppt_create_project` → `landppt_generate` (em sequência `outline`, `free_template`, `slides`; projetos com pacote de modelos ignoram `free_template`) → `landppt_confirm_template` → `landppt_get_task`.
- **Exportar arquivos**: chame `landppt_export` informando `project_id` e `format`. `pptx_client` executa o motor de conversão do editor em Chromium no servidor para exportar slides HTML salvos em PPTX editável sem Apryse; `html` exporta um ZIP HTML. O uso de `pdf` e do formato legado `pptx` permanece igual.
- **Baixar arquivos**: acompanhe o progresso com `landppt_get_task(task_id)`. Após a conclusão, `download_url` pode ser baixado com a mesma API Key ou sessão do navegador. Para download sem login, chame `landppt_get_download(task_id, confirm=true)` em tarefas `html` ou `pptx_client`. O link vale por 15 minutos e permite baixar apenas esse arquivo; reemiti-lo invalida o link anterior.
- **Descobrir outras ações**: `landppt_search` / `landppt_describe` / `landppt_call` acionam interfaces de edição, imagens, roteiros, narração etc. (limite de 4 MiB por requisição MCP; para arquivos grandes, use a interface web ou REST).
- **Permissões e segurança**: as chaves herdam as permissões da conta (exportar MP4 e fluxos autônomos exigem permissão de administrador). Excluir projetos, restaurar versões e gerar links públicos exigem `confirm=true`.
- **Acesso remoto e Helm**: por padrão aceita apenas o Host local; em implantações remotas, configure HTTPS e defina `LANDPPT_MCP_HOSTS=ppt.example.com` (vários domínios separados por vírgula; inclua a porta se não for padrão). Defina `LANDPPT_ENABLE_MCP=false` para desativar o MCP; no Helm ele vem desativado por padrão.

## Estrutura do projeto

```text
LandPPT/
├── src/
│   ├── landppt/          # FastAPI 主应用（api / web / services / database / core）
│   └── summeryanyfile/   # 文档解析与摘要工作流
├── frontend/             # Ant Design + Vite 前端源码
├── assets/screenshots/   # README 预览截图
├── deploy/               # 部署说明与运维配置
├── helm/                 # Helm Chart
├── docs/                 # 专项配置文档
├── tests/                # 单元与 UI 回归测试
├── docker-compose.yml    # 生产编排（Web + Worker + PG + Valkey + RustFS + Renderer）
└── docker-compose-dev.yaml
```

## Perguntas frequentes

**Os links de imagem continuam apontando para `localhost:8000` atrás de um proxy reverso?**  
Abra `https://your-domain.com/ai-config`, informe seu domínio externo em "Configuração do aplicativo → URL base (`BASE_URL`)" e salve. Veja [docs/base_url_configuration.md](docs/base_url_configuration.md).

**A lista de modelos ou a API de pacotes de modelos retorna erro 500 após atualizar?**  
Verifique os logs da aplicação e do Job de migração para confirmar se a migração `019` foi concluída; caso contrário, execute-a manualmente conforme [Migrações de banco de dados](#数据库迁移).

**O modo rápido precisa configurar o Jev separadamente?**  
Não; por padrão, modelos de IA existentes ou regras escolhem o layout. Para usar um modelo de decisão dedicado, preencha protocolo, URL do endpoint, modelo e chave em "Configuração do sistema → Configuração do modelo de decisão" e teste a conexão.

**Como ativar a renderização de pacotes de modelos PPTX em implantações via código-fonte ou contêiner único?**  
Inicie separadamente [docker-compose-pptx-renderer.yaml](docker-compose-pptx-renderer.yaml), aponte `LANDPPT_PPTX_RENDER_SPOOL` da aplicação para o mesmo diretório compartilhado do renderizador e garanta permissões consistentes de leitura/escrita para o usuário do contêiner. O renderizador não precisa expor porta HTTP.

**Como configurar o áudio explicativo com Fish Audio?**  
Preencha a API Key em "Parâmetros de geração → Síntese de voz TTS → Fish Audio" e selecione Fish Audio na ferramenta de narração do editor ou nas configurações autônomas (modelo padrão `s2.1-pro-free`; o ID de voz pode ficar em branco).

## Contribuição e patrocínio

Sinta-se à vontade para relatar problemas ou enviar Pull Requests via [Issues](https://github.com/sligter/LandPPT/issues) (siga Conventional Commits, ex.: `feat(outline): ...` / `fix(web): ...`):

1. Faça fork do repositório e crie uma branch (`git checkout -b feat/your-feature`)
2. Faça commit das alterações e execute os testes pytest relacionados
3. Abra um Pull Request com os comandos de verificação; anexe capturas de tela em caso de mudanças de UI ou modelos

Para patrocínios, entre em contato pelo e-mail [ai@yydsapp.com](mailto:ai@yydsapp.com) ou converse em [Discussions](https://github.com/sligter/LandPPT/discussions).

[Linux Do](https://linux.do/) — Uma comunidade feita por desenvolvedores, para desenvolvedores.

## Licença

Este projeto é de código aberto sob a [Apache License 2.0](LICENSE). A exportação opcional para PPTX padrão via Apryse segue seus próprios termos de licença comercial; confirme a conformidade antes de ativar.

<details>
<summary>Star History</summary>

[![Star History Chart](https://api.star-history.com/svg?repos=sligter/LandPPT&type=Date)](https://www.star-history.com/#sligter/LandPPT&Date)

</details>
