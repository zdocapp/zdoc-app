# LangMap

LangMap é uma plataforma de mapa linguístico online, de código aberto e impulsionada pela comunidade, dedicada a coletar frases e expressões de idiomas ao redor do mundo, mostrar diferenças entre línguas e oferecer um recurso valioso de aprendizado para entusiastas de idiomas.

**[→ Comece a usar langmap.io](https://langmap.io/)**

<!-- Keep these links. Translations will automatically update with the README. -->
中文 |
[English](https://zdoc.app/en/tsunhua/langmap) | 
[日本語](https://zdoc.app/ja/tsunhua/langmap) | 
[Español](https://zdoc.app/es/tsunhua/langmap) | 
[français](https://zdoc.app/fr/tsunhua/langmap) | 
[Deutsch](https://zdoc.app/de/tsunhua/langmap) | 
[한국어](https://zdoc.app/ko/tsunhua/langmap) | 
[Português](https://zdoc.app/pt/tsunhua/langmap) | 
[Русский](https://zdoc.app/ru/tsunhua/langmap)


## Principais recursos

- **Mapa de idiomas** — Mapa de calor na página inicial visualizando a distribuição global e a riqueza do corpus de cada idioma (Leaflet + OpenStreetMap)
- **Busca de expressões** — Suporta busca e filtragem multidimensional por palavra-chave, idioma, região etc., permitindo comparar traduções entre idiomas dentro de um grupo de expressões (Expression Group)
- **Contribuir com expressões** — Usuários podem enviar novas expressões ou enviar em lote expressões multilíngues com o mesmo significado; o sistema as agrupa automaticamente em um Expression Group
- **Manual de aprendizado (Handbook)** — Notas de estudo estruturadas baseadas em Markdown; ao incorporar grupos de expressões, é possível alternar dinamicamente o idioma de destino e renderizar traduções em tempo real
- **Coleções** — Crie coleções públicas ou privadas de expressões para organizar e compartilhar facilmente
- **Lista de idiomas** — Navegue por todas as entradas por idioma e veja estatísticas do corpus de cada idioma
- **Interface multilíngue** — Suporta troca dinâmica do idioma da interface, com contribuições de tradução online pela comunidade

> Para o planejamento detalhado de recursos, consulte o [PRD](./docs/specs/PRD.md); para a arquitetura técnica, consulte o [Design da arquitetura do sistema](./docs/design/system/architecture.md).

## Stack tecnológica

| Camada | Tecnologia |
|------|------|
| Frontend | Vue 3 + Vite + Tailwind CSS + vue-i18n + Leaflet |
| Backend | Hono + TypeScript + Cloudflare Workers |
| Banco de dados | PostgreSQL + R2 (armazenamento de objetos) |
| Implantação | Cloudflare Workers + Assets |

## Desenvolvimento

### Pré-requisitos

- Node.js >= 22
- npm

### Desenvolvimento frontend

```bash
cd web
npm install
npm run dev
```

### Desenvolvimento backend

```bash
cd backend
npm install
npm run dev
```

O backend é executado localmente com Wrangler e conecta-se ao PostgreSQL local ou de teste via `DATABASE_URL`; o R2 usa emulação local. As traduções chamam a API compatível com OpenAI do Cloudflare Workers AI por meio do SDK oficial `openai` no lado do servidor Worker.

### Desenvolvimento full-stack local

```bash
./dev.sh
```

`./dev.sh` inicia o frontend e o Worker, e verifica `DATABASE_URL` em `backend/.dev.vars` ou nas variáveis de ambiente. O schema e as migrações do banco são gerenciados por `scripts/postgres/manage.py` e não são recriados nem apagados no script de dev.

- `./dev.sh`: Inicia os serviços full-stack locais.
- `./dev.sh --port=8790`: Vincula a API local à porta especificada; o frontend continua fazendo proxy para essa porta.
- No macOS, o PostgreSQL pode ser instalado via Homebrew; a aplicação e o importador não dependem do Homebrew nem do `psql`.

A tradução requer configurar credenciais do Cloudflare em `backend/.dev.vars` (este arquivo não é enviado ao repositório):

```dotenv
CLOUDFLARE_ACCOUNT_ID="your-account-id"
CLOUDFLARE_API_TOKEN="your-workers-ai-token"
```

O Wrangler local carrega automaticamente `.dev.vars` no Worker; tokens sem o prefixo `VITE_` não serão expostos ao navegador via `import.meta.env` do Vite. Ao implantar no Cloudflare, o ID da conta já está configurado em `backend/wrangler.jsonc`; defina o token de API como segredo do Worker:

```bash
cd backend
npx wrangler secret put CLOUDFLARE_API_TOKEN
```

### Build completo

```bash
./build.sh
```

Este script instala as dependências do frontend, compila a aplicação frontend e copia os artefatos para o diretório `backend/public`.

### Configuração do banco de dados

Após criar um banco de dados PostgreSQL vazio, inicialize a linha de base com `DATABASE_URL`:

```bash
python3 scripts/postgres/manage.py init
python3 scripts/postgres/manage.py migrate
```

No macOS, você pode instalar e iniciar o PostgreSQL local com Homebrew:

```bash
brew install postgresql@17
brew services start postgresql@17
createdb langmap
```

O `.dev.vars` local precisa no mínimo de:

```dotenv
DATABASE_URL="postgresql:///langmap"
SECRET_KEY="local-development-secret"
```

Os CSVs canônicos do dicionário são validados primeiro com `--check` e depois aplicados com `--apply` usando a mesma `DATABASE_URL`; pontos de entrada e contratos de campos estão documentados no [inventário de scripts](./docs/runbooks/scripts-inventory.md).

### Guia de contribuição

1. Faça um fork deste repositório
2. Crie uma branch de funcionalidade (`git checkout -b feat/your-feature`)
3. Faça commit das alterações (`git commit -m 'feat: add your feature'`)
4. Faça push para a branch (`git push origin feat/your-feature`)
5. Abra um Pull Request

## Implantação

Após enviar código para a branch `main`, o Cloudflare compila e implanta automaticamente, sem necessidade de intervenção manual.

Para implantar manualmente:

```bash
./deploy.sh
```

Este comando compila primeiro o frontend e depois usa o Wrangler para implantar tanto os ativos estáticos do frontend (via Cloudflare Assets) quanto a API de backend (via Cloudflare Workers) na rede de borda do Cloudflare.

Para validar apenas o conteúdo da implantação sem publicar de fato:

```bash
./deploy.sh --dry-run
```

Quando o backend não tiver sido alterado, você pode pular o build do frontend:

```bash
./deploy.sh --skip-build
```

## Documentação

- [Documento de Requisitos de Negócio (BRD)](./docs/specs/BRD.md)
- [Documento de Requisitos de Produto (PRD)](./docs/specs/PRD.md)
- [Design da Arquitetura do Sistema](./docs/design/system/architecture.md)
- [Documentação da API](./docs/api/)
- [Design dos Módulos Funcionais](./docs/design/features/)

## Licença

[Apache-2.0](./LICENSE)
