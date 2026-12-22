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

O RepoVault é uma coleção local de favoritos para projetos open source. Cole um link do GitHub para salvar ou sincronize suas próprias Stars. Quando esquecer o nome de um repositório, pesquise por finalidade, tags e anotações pessoais. Se temer que um projeto seja removido, ative o backup de código-fonte para manter uma cópia ZIP local.

![Coleção desktop do RepoVault com dados de exemplo](docs/images/home.png)

## Uso diário

1. **Salvar** — Cole links de repositórios, arquivos, README ou Issues na caixa de entrada inicial, um por linha. Salvar por link não exige dar Star. O mesmo repositório coletado por entradas diferentes é unificado, mantendo os links específicos nos detalhes.
2. **Organizar** — Descreva a finalidade com categorias e tags. Fixe projetos acessados com frequência e anote seu caso de uso. Também é possível importar manualmente de Watching, Fork ou histórico do navegador.
3. **Encontrar** — Experimente buscar "gravar tela GIF". Vários termos podem corresponder a campos diferentes. Você também pode filtrar por categoria, origem ou data de salvamento, ou buscar dentro dos READMEs locais.
4. **Proteger código** — Ative o backup de código-fonte para projetos importantes e confirme o arquivo local após o primeiro download bem-sucedido. Favoritos e backup de código são configurados de forma independente.

## Sincronização e atualizações

| Tarefa | Frequência padrão | Comportamento |
| --- | --- | --- |
| Sincronizar minhas Stars | Desativada por padrão; ao ativar: verifica ao iniciar, checa novos itens a cada hora e faz conferência completa diária | Requer um GitHub Token capaz de ler suas Stars. A primeira sincronização busca tudo em lotes; remoções de Star só são marcadas após uma verificação completa bem-sucedida |
| Atualizar dados salvos | Diária (configurável para semanal) | Verifica descrições e READMEs de todos os favoritos ativos do GitHub, inclusive os salvos apenas por link |
| Backup de projetos importantes | Baixa imediatamente ao ativar e depois acompanha as verificações | Baixa e valida um novo ZIP quando o commit da branch padrão muda; substitui o arquivo local apenas em caso de sucesso |

Tarefas agendadas não rodam com o serviço parado; itens vencidos são verificados após reiniciar. Execute apenas um processo do serviço para evitar tarefas simultâneas em segundo plano. Remover uma Star não apaga o favorito local; mover para a lixeira pausa atualizações.

**Cada projeto importante mantém apenas o último backup de código-fonte bem-sucedido.** Se o repositório remoto estiver inacessível ou a validação falhar, o arquivo local é preservado. Desativar o backup apenas interrompe atualizações futuras. Ao excluir permanentemente, verifique se deseja apagar também o ZIP. O backup não inclui histórico completo do Git, outras branches, submódulos ou anexos de Release. Não dependa dele para arquivos grandes de Git LFS ou dependências externas. Para restaurar versões anteriores ou se proteger contra falha de disco local, mantenha backups separados.

## Início rápido

### Windows

```powershell
git clone https://github.com/densw/github_repovault.git
cd github_repovault

py -m venv .venv
.\.venv\Scripts\Activate.ps1

python -m pip install -U pip
python -m pip install -r requirements.txt

Copy-Item .env.example .env
python -m uvicorn app.main:app --host 127.0.0.1 --port 8011
```

Abra [Coleção local](http://127.0.0.1:8011) no navegador.

### macOS / Linux

```bash
git clone https://github.com/densw/github_repovault.git
cd github_repovault

python3 -m venv .venv
source .venv/bin/activate

python -m pip install -U pip
python -m pip install -r requirements.txt

cp .env.example .env
python -m uvicorn app.main:app --host 127.0.0.1 --port 8011
```

Abra [Coleção local](http://127.0.0.1:8011) no navegador.

## Execução com Docker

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
./data   SQLite 数据库、定期更新的 README、源码 ZIP 和检查状态
./vault  Obsidian Markdown 知识库
./repos  克隆下来的 GitHub 仓库
```

Esses diretórios são artefatos locais de execução e não devem ser enviados a repositórios públicos.

## Configuração

Copie `.env.example` para `.env` e preencha conforme necessário:

```env
DEEPSEEK_API_KEY=
OPENAI_API_KEY=

GITHUB_TOKEN=
GITHUB_API_BASE_URL=https://api.github.com

DEEPSEEK_MODEL=deepseek-v4-pro
OPENAI_MODEL=gpt-5.5

TRANSLATION_PROVIDER=disabled
```

Configurações comuns:

| Configuração | Descrição |
| --- | --- |
| `DEEPSEEK_API_KEY` | Chave API do DeepSeek para classificação com IA ou fallback de tradução |
| `OPENAI_API_KEY` | Chave API da OpenAI para classificação com IA ou fallback de tradução |
| `GITHUB_TOKEN` | GitHub Personal Access Token para aumentar limites da API |
| `GITHUB_API_BASE_URL` | URL base da API do GitHub, padrão `https://api.github.com` |
| `TRANSLATION_PROVIDER` | Fonte do README em chinês: `zdoc`, `api`, `disabled` |

Instalações novas usam por padrão classificação local por regras e mantêm a tradução externa desativada. Nenhuma chave de IA é necessária para salvar projetos públicos. Ativar classificação ou tradução online envia o conteúdo necessário ao serviço escolhido. Ao atualizar uma instância existente, revise suas configurações e `.env` para evitar chamadas externas indesejadas. Requisições ao GitHub continuam exigindo internet, mas o conteúdo salvo pode ser visualizado offline.

## Armazenamento local

Faça backup dos dados existentes e mantenha seu `.env` antes de atualizar. Colunas ausentes no banco são criadas automaticamente na inicialização. Caminhos padrão:

| Caminho | Conteúdo |
| --- | --- |
| `data/knowledge.db` | Registros SQLite, categorias, tags, anotações pessoais e configurações |
| `data/backups/<id>.zip` | Backup automático único do código-fonte de um projeto importante |
| `data/backups/<id>.md`, `<id>.json` | README mais recente obtido e status de verificação |
| `vault/` | Notas e índices de projetos prontos para abrir no Obsidian |
| `repos/` | Diretório de trabalho para clone/pull manual do Git, independente do backup ZIP |

## Visão geral da API

| Método | Caminho | Descrição |
| --- | --- | --- |
| `POST` | `/api/links` | Enviar um ou mais links |
| `POST` | `/api/stars` | Sincronização completa das suas Stars, mesclada por origem |
| `POST` | `/api/check` | Verificar imediatamente todos os favoritos ativos do GitHub |
| `POST` | `/api/items/{id}/check` | Verificar um único repositório |
| `GET` | `/api/items/{id}/zip` | Baixar o arquivo de código-fonte salvo |
| `POST` | `/api/categories` | Criar ou ajustar categorias |
| `GET` | `/api/items` | Consultar lista de recursos |
| `PATCH` | `/api/items/{id}` | Editar informações do recurso |
| `DELETE` | `/api/items/{id}` | Mover para a lixeira |
| `POST` | `/api/items/{id}/restore` | Restaurar da lixeira |
| `DELETE` | `/api/items/{id}/permanent` | Excluir permanentemente registro da lixeira; passe `?delete_zip=true` explicitamente para apagar também o ZIP |
| `POST` | `/api/items/{id}/reclassify` | Reclassificar |
| `POST` | `/api/import/browser-history` | Importar repositórios do GitHub a partir do histórico do navegador |
| `POST` | `/api/import/github` | Importar de GitHub Star / Watching / Fork |
| `POST` | `/api/git/update/{id}` | Atualizar um repositório e sincronizar o README |
| `POST` | `/api/git/update-all` | Atualizar todos os repositórios do GitHub |
| `POST` | `/api/readme/backfill` | Sincronização retroativa em lote de READMEs |
| `GET` | `/api/settings` | Visualizar configuração pública |
| `PUT` | `/api/settings` | Atualizar configuração local |
| `POST` | `/api/github/token` | Definir GitHub Token para o processo atual |
| `DELETE` | `/api/github/token` | Limpar GitHub Token do processo atual |

Os endpoints de importação em lote do histórico do navegador e do GitHub suportam `?wait=1`. Envie `PATCH /api/items/{id}` com `{"backup_enabled":true}` para ativar o backup de código-fonte. Envie `PUT /api/settings` com `{"refresh_days":"7","sync_stars":"1"}` para mudar para verificações semanais e ativar a sincronização de Stars.

## Desenvolvimento e testes

A aplicação usa Python 3.10+, FastAPI, SQLite, Jinja2 e JavaScript/CSS nativo, sem etapa de build frontend.

```powershell
.\.venv\Scripts\Activate.ps1

python -m pytest
python -m compileall app
node --check app\static\app.js
```

Convenções do projeto:

- Manter o backend baseado em FastAPI e focado no sistema de arquivos local.
- Usar JavaScript nativo no frontend sem introduzir toolchain Node de build.
- Manter `.env.example` e README sincronizados ao adicionar novas opções.
- Adicionar cobertura pytest para novos endpoints ou comportamentos essenciais.
- Nunca commitar `.env`, bancos de dados, cofres pessoais, repositórios clonados ou diretórios de cache.

## Notas de segurança

Não faça commit dos itens abaixo:

- `.env`
- `data/`
- `vault/`
- `repos/`
- `.venv/`
- `.idea/`
- `.pytest_cache/`
- Quaisquer chaves de API, GitHub Tokens, chaves privadas, cookies ou bancos de histórico do navegador

O `.env.example` no repositório contém apenas campos vazios; segredos reais devem ficar somente no `.env` local ou em variáveis de ambiente do sistema.

Recomenda-se usar permissões mínimas no GitHub Token. A sincronização de READMEs de repositórios públicos normalmente exige apenas leitura de conteúdo público; para repositórios privados, conceda permissões somente leitura conforme necessário.

## Perguntas frequentes

### GitHub API 403 ou limite insuficiente

Defina `GITHUB_TOKEN` em `.env` ou cole temporariamente um GitHub Personal Access Token na página de configurações e tente novamente.

### Nenhum README em chinês gerado

Verifique `TRANSLATION_PROVIDER`:

- `zdoc`: busca traduções em páginas indexadas de repositórios públicos. Acesse "Configurações → Classificação e Tradução → Tradução de README", selecione `zdoc` e salve; depois clique em "Verificar agora" nos detalhes do projeto. Verificações agendadas também atualizam a tradução. O arquivo `README_ZH.md` fica ao lado das notas locais e pode ser visualizado ou baixado na página de detalhes. Ele nunca é enviado ao repositório remoto nem altera o ZIP de código. Se o projeto não estiver indexado ou ocorrer falha, o arquivo existente é mantido.
- `api`: usa DeepSeek ou OpenAI configurado para traduzir.
- `disabled`: salva apenas o README original e qualquer README em chinês já existente no repositório.

## Licença

Este projeto é distribuído sob a [MIT License](LICENSE). Você pode usar, copiar, modificar e distribuir o código livremente, desde que mantenha o aviso original de direitos autorais e o texto da licença.
