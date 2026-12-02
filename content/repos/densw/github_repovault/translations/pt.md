# GitHub RepoVault

<!-- Keep these links. Translations will automatically update with the README. -->
<a href="https://zdoc.app/de/densw/github_repovault">Deutsch</a> |
<a href="https://zdoc.app/en/densw/github_repovault">English</a> |
<a href="https://zdoc.app/es/densw/github_repovault">Español</a> |
<a href="https://zdoc.app/fr/densw/github_repovault">français</a> |
<a href="https://zdoc.app/ja/densw/github_repovault">日本語</a> |
<a href="https://zdoc.app/ko/densw/github_repovault">한국어</a> |
<a href="https://zdoc.app/pt/densw/github_repovault">Português</a> |
<a href="https://zdoc.app/ru/densw/github_repovault">Русский</a> |
<a href="https://zdoc.app/zh/densw/github_repovault">中文</a>

O GitHub RepoVault é uma ferramenta de base de conhecimento local-first para recursos do GitHub. Ele reúne repositórios do GitHub, artigos e links de vídeo, busca metadados automaticamente, classifica e organiza tudo, e sincroniza os READMEs dos repositórios em uma base de conhecimento Markdown que pode ser aberta diretamente no Obsidian.

O projeto é ideal para quem costuma favoritar projetos open-source e deseja consolidar recursos de Star / Watching / Fork em uma biblioteca local. Todos os dados de execução são salvos localmente por padrão; chaves de API e tokens do GitHub são lidos apenas de variáveis de ambiente ou `.env` e nunca são gravados no banco de dados.

## Pré-visualização da interface

![Pré-visualização da página inicial do RepoVault](https://github.com/densw/github_repovault/blob/main/docs/images/home.png?raw=true)

## Principais recursos

- Importação de links em lote: suporta colar manualmente várias URLs.
- Importação de conta GitHub: suporta importar repositórios de Star, Watching e Fork.
- Importação do histórico do navegador: extrai repositórios do GitHub visitados a partir do histórico local do navegador.
- Sincronização de README: prioriza salvar o `README.md` original do repositório upstream.
- README em chinês: salva como `README_ZH.md` quando encontra um README nativo em chinês, ou obtém uma versão em chinês sincronizada via zdoc.
- Classificação assistida por IA: pode usar DeepSeek ou OpenAI para gerar categorias, resumos, tags e motivos de salvamento; quando não há chave, utiliza classificação offline como fallback.
- Amigável ao Obsidian: gera diretórios e índices Markdown por `Categoria/Subcategoria/NomeDoRecurso`.
- Manutenção Git local: pode clonar ou atualizar (`clone` / `pull`) repositórios do GitHub salvos para o diretório local `repos/`.
- Interface web local: FastAPI + templates Jinja2 + JavaScript nativo, sem etapa de build de frontend.

## Stack tecnológica

- Python 3.10+
- FastAPI
- SQLite
- Jinja2
- JavaScript / CSS nativo
- pytest
- Docker / Docker Compose

## Início rápido

### Windows

```powershell
git clone https://github.com/densw/github_repovault.git
cd github_repovault

py -m venv .venv
.\.venv\Scripts\Activate.ps1

py -m pip install -U pip
py -m pip install -r requirements.txt

Copy-Item .env.example .env
python -m uvicorn app.main:app --reload --host 127.0.0.1 --port 8011
```

Abra:

```text
http://127.0.0.1:8011
```

### macOS / Linux

```bash
git clone https://github.com/densw/github_repovault.git
cd github_repovault

python3 -m venv .venv
source .venv/bin/activate

python -m pip install -U pip
python -m pip install -r requirements.txt

cp .env.example .env
python -m uvicorn app.main:app --reload --host 127.0.0.1 --port 8011
```

Abra:

```text
http://127.0.0.1:8011
```

## Inicialização com Docker

```bash
git clone https://github.com/densw/github_repovault.git
cd github_repovault
cp .env.example .env
docker compose up --build
```

Endereço padrão do serviço:

```text
http://127.0.0.1:8011
```

O Docker monta os dados de execução no host:

```text
./.env   本地配置和密钥
./data   SQLite 数据库
./vault  Obsidian Markdown 知识库
./repos  克隆下来的 GitHub 仓库
```

Esses diretórios são artefatos locais de execução e não devem ser enviados para repositórios públicos.

## Configuração

Após copiar `.env.example` para `.env`, preencha conforme necessário:

```env
DEEPSEEK_API_KEY=
OPENAI_API_KEY=

GITHUB_TOKEN=
GITHUB_API_BASE_URL=https://api.github.com

DEEPSEEK_MODEL=deepseek-v4-pro
OPENAI_MODEL=gpt-5.5

TRANSLATION_PROVIDER=zdoc
```

Opções comuns:

| Opção | Descrição |
| --- | --- |
| `DEEPSEEK_API_KEY` | Chave da API DeepSeek para classificação por IA ou fallback de tradução |
| `OPENAI_API_KEY` | Chave da API OpenAI para classificação por IA ou fallback de tradução |
| `GITHUB_TOKEN` | GitHub Personal Access Token para aumentar o limite de requisições da API |
| `GITHUB_API_BASE_URL` | Endereço da API do GitHub; padrão `https://api.github.com` |
| `TRANSLATION_PROVIDER` | Origem do README em chinês; opções: `zdoc`, `api`, `disabled` |

Se nenhuma chave de IA for configurada, o projeto continua funcionando usando regras offline para classificação e resumos.

## Fluxo de trabalho

```mermaid
flowchart LR
  A["提交链接或导入来源"] --> B["抓取网页 / GitHub 元数据"]
  B --> C["AI 或离线规则分类"]
  C --> D["写入 SQLite"]
  D --> E["生成 Obsidian Markdown"]
  E --> F["同步原始 README"]
  F --> G["保存中文 README"]
  F --> H["可选 clone / pull 仓库"]
```

Estrutura dos diretórios principais:

```text
app/                 应用代码
app/services/        分类、导入、GitHub、README 同步、Vault 写入等服务
app/templates/       Jinja2 页面模板
app/static/          前端 JavaScript 和 CSS
tests/               pytest 测试
data/                本地数据库，运行时生成，不提交
vault/               本地 Obsidian 知识库，运行时生成，不提交
repos/               本地克隆仓库，运行时生成，不提交
```

## Visão geral da API

| Método | Caminho | Descrição |
| --- | --- | --- |
| `POST` | `/api/links` | Enviar um ou mais links |
| `GET` | `/api/items` | Consultar lista de recursos |
| `PATCH` | `/api/items/{id}` | Editar informações do recurso |
| `DELETE` | `/api/items/{id}` | Mover para a lixeira |
| `POST` | `/api/items/{id}/restore` | Restaurar da lixeira |
| `DELETE` | `/api/items/{id}/permanent` | Excluir permanentemente o registro de índice |
| `POST` | `/api/items/{id}/reclassify` | Reclassificar |
| `POST` | `/api/import/browser-history` | Importar repositórios do GitHub a partir do histórico do navegador |
| `POST` | `/api/import/github` | Importar de GitHub Star / Watching / Fork |
| `POST` | `/api/git/update/{id}` | Atualizar um repositório e sincronizar o README |
| `POST` | `/api/git/update-all` | Atualizar todos os repositórios do GitHub |
| `POST` | `/api/readme/backfill` | Sincronizar READMEs pendentes em lote |
| `GET` | `/api/settings` | Visualizar configuração pública |
| `PUT` | `/api/settings` | Atualizar configuração local |
| `POST` | `/api/github/token` | Definir o token do GitHub no processo atual |
| `DELETE` | `/api/github/token` | Limpar o token do GitHub no processo atual |

Os endpoints de importação suportam `?wait=1` para facilitar que scripts aguardem a conclusão da tarefa.

## Desenvolvimento e testes

```powershell
.\.venv\Scripts\Activate.ps1

python -m pytest
python -m compileall app
node --check app\static\app.js
```

Convenções do projeto:

- Manter o backend com serviço FastAPI e prioridade no sistema de arquivos local.
- Usar JavaScript nativo no frontend, sem introduzir toolchain de build Node.
- Atualizar `.env.example` e README em sincronia ao adicionar novas configurações.
- Adicionar testes pytest ao incluir novos endpoints ou comportamentos principais.
- Não enviar `.env`, bancos de dados, cofres pessoais, repositórios clonados ou diretórios de cache ao repositório.

## Segurança

Não faça commit do seguinte:

- `.env`
- `data/`
- `vault/`
- `repos/`
- `.venv/`
- `.idea/`
- `.pytest_cache/`
- Quaisquer chaves de API, tokens do GitHub, chaves privadas, cookies ou bancos de histórico do navegador

O arquivo `.env.example` no repositório mantém apenas campos vazios; segredos reais devem ficar apenas no `.env` local ou em variáveis de ambiente do sistema.

Recomenda-se usar permissões mínimas para o token do GitHub. A sincronização de README de repositórios públicos geralmente precisa apenas de leitura de conteúdo público; ao acessar repositórios privados, conceda apenas permissão somente leitura conforme necessário.

## Perguntas frequentes

### Erro 403 na API do GitHub ou limite insuficiente

Configure `GITHUB_TOKEN` em `.env`, ou cole temporariamente um GitHub Personal Access Token na página de configurações e tente novamente.

### Nenhum README em chinês foi gerado

Verifique `TRANSLATION_PROVIDER`:

- `zdoc`: tenta obter o README em chinês a partir do zdoc.
- `api`: usa DeepSeek ou OpenAI configurado para traduzir.
- `disabled`: salva apenas o README original upstream e quaisquer READMEs em chinês já existentes no repositório.

## Licença

Este projeto é de código aberto sob a [MIT License](LICENSE). Você pode usar, copiar, modificar e distribuir livremente o código deste projeto, desde que mantenha o aviso de direitos autorais original e o texto da licença.
