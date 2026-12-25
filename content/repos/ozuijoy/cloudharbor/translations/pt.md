# CloudHarbor 📋
> **CloudHarbor** é um derivado do CloudPaste (o projeto original não é mais mantido). Consulte [`ATTRIBUTION.md`](ATTRIBUTION.md).


<div align="center">
    <p>
    <a href="README_zh-TW.md">繁體中文</a> | <a href="README.md">English</a> |
    <a href="https://www.readme-i18n.com/ozuijoy/cloudharbor?lang=es">Español</a> |
    <a href="https://www.readme-i18n.com/ozuijoy/cloudharbor?lang=fr">français</a> |
    <a href="https://www.readme-i18n.com/ozuijoy/cloudharbor?lang=ja">日本語</a>
    </p>
    <img width="100" height="100" src="https://img.icons8.com/dusk/100/paste.png" alt="paste"/>
    <h3>🌩️ Ferramenta serverless de gerenciamento de arquivos e compartilhamento de Markdown, com agregação de múltiplos armazenamentos, pré-visualização online de mais de 30 formatos de arquivo e montagem WebDAV</h3>
</div>

<div align="center">
    <a href="https://deepwiki.com/ozuijoy/cloudharbor"><img src="https://deepwiki.com/badge.svg" alt="Ask DeepWiki"></a>
    <a href="./LICENSE"><img src="https://img.shields.io/badge/license-Apache%202.0-blue.svg" alt="License"></a>
    <a href="https://github.com/ozuijoy/cloudharbor/stargazers"><img src="https://img.shields.io/github/stars/ozuijoy/cloudharbor.svg" alt="GitHub Stars"></a>
    <a href="https://www.cloudflare.com/"><img src="https://img.shields.io/badge/Powered%20by-Cloudflare-F38020?logo=cloudflare" alt="Powered by Cloudflare"></a>
    <a href="https://hub.docker.com/r/ozuijoy/cloudharbor-backend"><img src="https://img.shields.io/docker/pulls/ozuijoy/cloudharbor-backend.svg" alt="Docker Pulls"></a>
</div>

<p align="center">
  <a href="#-showcase">📸 Capturas</a> •
  <a href="#-features">✨ Recursos</a> •
  <a href="#-deployment-guide">🚀 Guia de implantação</a> •
  <a href="#-tech-stack">🔧 Stack tecnológica</a> •
  <a href="#-development">💻 Desenvolvimento</a> •
  <a href="#-license">📄 Licença</a>
</p>

## 📸 Capturas

<table align="center">
  <tr>
    <td><img src="./images/image-1.png" width="400"/></td>
    <td><img src="./images/image-2.png" width="400"/></td>
  </tr>
  <tr>
    <td><img src="./images/image-3.png" width="400"/></td>
    <td><img src="./images/image-4.png" width="400"/></td>
  </tr>
  <tr>
    <td><img src="./images/image-5.png" width="400"/></td>
    <td><img src="./images/image-en1.png" width="400"/></td>
  </tr>
  <tr>
    <td><img src="./images/image-mount1.png" width="400"/></td>
    <td><img src="./images/image-mount2.png" width="400"/></td>
  </tr>
</table>

## ✨ Recursos principais

### Arquitetura nativa Cloudflare

- **Edge Computing**: Baseada em Cloudflare Workers, WorkFlow e banco de dados D1, com mais de 300 nós globais para respostas próximas ao usuário
- **Zero manutenção**: Sem gerenciamento de servidores, escalabilidade automática e cobrança por requisição
- **Implantação integrada**: Frontend e backend empacotados no mesmo Worker, economizando tempo e esforço
- **Implantação separada**: Separação opcional de frontend e backend, flexível para se adaptar às suas necessidades

### Suporte multiarmazenamento

- **Compatível com S3**: Cloudflare R2, Backblaze B2, AWS S3, Alibaba Cloud OSS, Tencent Cloud COS, MinIO, etc.
- **Integração com armazenamento em nuvem**: WebDAV, OneDrive, Google Drive, Telegram, Discord Bot, HuggingFace Database, GitHub API/Releases (somente leitura), etc.
- **Armazenamento local**: A implantação via Docker suporta o sistema de arquivos local
- **Upload inteligente**: Upload direto pré-assinado no frontend + upload em streaming + upload em partes retomável, com progresso em tempo real, minimizando limitações da CF
- **Pré-visualização de arquivos**: Pré-visualização direta para mais de 30 formatos (imagens, vídeos, áudio, PDF, Office, código, e-books, etc.); outros formatos podem ser visualizados via incorporação externa em IFrame com [KKFileview](https://github.com/kekingcn/kkFileView)
- **Tarefas agendadas**: Suporte a tarefas automatizadas como limpeza de sessões de upload, sincronização de armazenamento, reconstrução de índices de busca, etc.
- **Gerenciamento unificado**: Configuração visual de múltiplos armazenamentos e troca flexível da fonte padrão

### Editor Markdown poderoso

- **Integração com Vditor**: Suporte a Markdown estilo GitHub, fórmulas matemáticas, fluxogramas e mapas mentais
- **Pré-visualização em tempo real**: Experiência de edição WYSIWYG
- **Exportação multiformato**: Exportação em um clique para PDF, HTML, PNG e Word
- **Compartilhamento seguro**: Proteção por senha, prazo de expiração e limite de acessos
- **Links diretos Raw**: Semelhante ao GitHub Raw, ideal para hospedar arquivos de configuração

### Suporte ao protocolo WebDAV

- **Protocolo padrão**: Permite montar como unidade de rede em qualquer cliente WebDAV
- **Operações completas**: Criação de diretórios, upload, exclusão, renomeação e movimentação de arquivos
- **Controle de permissões**: Autorização por chave de API e controle de acesso granular
- **Otimização de cache**: TTL configurável, reduzindo requisições ao destino

### Gerenciamento flexível de permissões

- **Chaves de API**: Crie chaves de leitura/escrita com múltiplas permissões vinculadas a caminhos específicos de armazenamento
- **Controle de validade**: Período personalizado, expiração automática e revogação manual
- **Autenticação JWT**: Sistema seguro de autenticação de administradores
- **Suporte a PWA**: Pode ser instalado como aplicativo de desktop e utilizado offline

### Múltiplos métodos de implantação

- **Implantação automática**: Implantação em um clique via GitHub Actions, com disparo automático
- **Implantação manual**: Implantação via Wrangler CLI, flexível e controlável
- **Implantação com Docker**: Imagens de frontend e backend + inicialização em um clique com Docker Compose
- **Multiplataforma**: Suporta Cloudflare, Vercel, ClawCloud, HuggingFace, etc.

## 🚀 Guia de implantação

### Pré-requisitos

Antes de iniciar a implantação, certifique-se de ter preparado o seguinte:

- [ ] Conta na [Cloudflare](https://dash.cloudflare.com) (obrigatória)
- [ ] Se usar R2: Ativar o serviço **Cloudflare R2** e criar um bucket (requer método de pagamento)
- [ ] Se usar Vercel: Criar uma conta na [Vercel](https://vercel.com)
- [ ] Informações de configuração para outros serviços de armazenamento S3:
    - `S3_ACCESS_KEY_ID`
    - `S3_SECRET_ACCESS_KEY`
    - `S3_BUCKET_NAME`
    - `S3_ENDPOINT`

**O tutorial a seguir pode estar desatualizado. Para detalhes específicos, consulte: [Documentação de implantação online do cloudharbor](https://your-docs.example.com)**

<details>
<summary><b>👉 Ver guia completo de implantação</b></summary>

### 📑 Sumário

- [Action Automated Deployment](#Action-Automated-Deployment)
    - [Deployment Architecture Selection](#Deployment-Architecture-Selection)
    - [Configure GitHub Repository](#Configure-GitHub-Repository)
    - [Unified Deployment Tutorial (Recommended)](#Unified-Deployment-Tutorial-Recommended)
    - [Separated Deployment Tutorial](#Separated-Deployment-Tutorial)
- [Manual Deployment](#Manual-Deployment)
    - [Unified Manual Deployment (Recommended)](#Unified-Manual-Deployment-Recommended)
    - [Separated Manual Deployment](#Separated-Manual-Deployment)
- [ClawCloud CloudHarbor Deployment Tutorial](#ClawCloud-CloudHarbor-Deployment-Tutorial)

---

## Implantação automatizada com GitHub Actions

O uso do GitHub Actions permite implantar automaticamente sua aplicação após enviar código. O CloudHarbor oferece duas arquiteturas de implantação à sua escolha.

### Escolha da arquitetura de implantação

#### 🔄 Implantação unificada (Recomendada)

**Frontend e backend implantados no mesmo Cloudflare Worker**

✨ **Vantagens:**
- **Mesma origem** - Sem problemas de CORS, configuração mais simples
- **Menor custo** - Requisições de navegação são gratuitas, economizando mais de 60% em relação à implantação separada
- **Implantação mais simples** - Implante frontend e backend de uma vez, sem gerenciar múltiplos serviços
- **Melhor desempenho** - Frontend e backend no mesmo Worker, tempos de resposta mais rápidos

#### 🔀 Implantação separada

**Backend implantado no Cloudflare Workers, frontend implantado no Cloudflare Pages**

✨ **Vantagens:**
- **Gerenciamento flexível** - Implantação independente, sem interferência mútua
- **Colaboração em equipe** - Frontend e backend podem ser mantidos por equipes diferentes
- **Escalabilidade** - O frontend pode migrar facilmente para outras plataformas (ex.: Vercel)

---

### Configurar o repositório no GitHub

#### 1️⃣ Fazer Fork ou clonar o repositório

Visite e faça Fork do repositório: [https://github.com/ozuijoy/cloudharbor](https://github.com/ozuijoy/cloudharbor)

#### 2️⃣ Configurar GitHub Secrets

Acesse as configurações do seu repositório no GitHub: **Settings** → **Secrets and variables** → **Actions** → **New repository secret**

Adicione os seguintes Secrets:

| Nome do Secret          | Obrigatório | Finalidade                                                                                       |
| ----------------------- | ----------- | ------------------------------------------------------------------------------------------------ |
| `CLOUDFLARE_API_TOKEN`  | ✅          | Token da API Cloudflare (requer permissões de Workers, D1 e Pages)                               |
| `CLOUDFLARE_ACCOUNT_ID` | ✅          | ID da conta Cloudflare                                                                           |
| `ENCRYPTION_SECRET`     | ❌          | Chave para criptografar dados sensíveis (será gerada automaticamente se não for informada)       |
| `ACTIONS_VAR_TOKEN`     | ✅          | Token do GitHub para o painel de controle de implantação (obrigatório apenas ao usar esse painel) |

#### 3️⃣ Obter o Cloudflare API Token

**Obter o API Token:**

1. Acesse [Cloudflare API Tokens](https://dash.cloudflare.com/profile/api-tokens)
2. Clique em **Create Token**
3. Selecione o modelo **Edit Cloudflare Workers**
4. **Adicione permissões adicionais**:
    - Account → **D1** → **Edit**
    - Account → **Cloudflare Pages** → **Edit** (se usar implantação separada)
5. Clique em **Continue to summary** → **Create Token**
6. **Copie o Token** e salve-o em GitHub Secrets

![D1 Permission](./images/D1.png)

**Obter o Account ID:**

1. Acesse o [Cloudflare Dashboard](https://dash.cloudflare.com)
2. Encontre **Account ID** na barra lateral direita
3. Clique para copiar e salve em GitHub Secrets

#### 4️⃣ (Opcional) Configurar o painel de controle de implantação

Se quiser usar o painel visual para gerenciar os interruptores de implantação automática, faça esta configuração adicional:

**Criar um GitHub Personal Access Token:**

1. Acesse [GitHub Token Settings](https://github.com/settings/tokens)
2. Clique em **Generate new token** → **Generate new token (classic)**
3. Defina um nome para o token (ex.: `CloudHarbor Deployment Control`)
4. Selecione as permissões:
    - ✅ **repo** (acesso completo ao repositório)
    - ✅ **workflow** (permissões de workflow)
5. Clique em **Generate token**
6. Copie o Token e salve como Secret `ACTIONS_VAR_TOKEN`

**Como usar o painel de controle:**

1. Vá à aba **Actions** do repositório
2. Na lista de workflows à esquerda, clique em **🎛️ Deployment Control Panel**
3. Clique em **Run workflow** → **Run workflow** à direita
4. No pop-up, selecione o método de implantação a ativar/desativar
5. Clique em **Run workflow** para aplicar a configuração
6. Após atualizar o estado do interruptor, o painel disparará automaticamente uma vez o workflow de implantação correspondente (se a implantação ocorrerá de fato depende do estado atual do interruptor)

---

### 🔄 Tutorial de implantação unificada (Recomendada)

#### Etapas da implantação

1️⃣ **Configurar GitHub Secrets** (consulte a seção de configuração acima)

2️⃣ **Disparar o workflow de implantação**

Método 1: Disparo manual (recomendado para a primeira implantação)

- Vá à aba **Actions** do repositório
- Clique em **Deploy SPA CF Workers[一體化部署]** à esquerda
- Clique em **Run workflow** à direita → selecione a branch `main` → **Run workflow**

Método 2: Disparo automático

- Use o painel de controle de implantação para ativar **SPA Unified Auto Deploy**
- A partir daí, a implantação será disparada automaticamente ao enviar código para `frontend/` ou `backend/` na branch `main`

> Nota: Ao executar manualmente **Deploy SPA CF Workers[一體化部署]** na página Actions, ele **sempre implantará uma vez, independentemente do interruptor de implantação automática**. O comportamento automático (por push ou painel de controle) continua controlado pelo interruptor `SPA_DEPLOY`.

3️⃣ **Aguardar a conclusão da implantação**

O processo leva cerca de 3 a 5 minutos. O workflow executará automaticamente as seguintes etapas:

- ✅ Compilar ativos estáticos do frontend
- ✅ Instalar dependências do backend
- ✅ Criar/verificar o banco de dados D1
- ✅ Inicializar o esquema do banco de dados
- ✅ Definir o segredo de criptografia
- ✅ Implantar no Cloudflare Workers

4️⃣ **Obter a URL de implantação**

Após o sucesso, você verá uma saída semelhante a esta no log de Actions:

```
Published cloudharbor-spa (X.XX sec)
  https://cloudharbor-spa.your-account.workers.dev
```

Seu CloudHarbor foi implantado com sucesso! Acesse a URL acima para utilizá-lo.

#### Implantação concluída

**Acesse sua aplicação:** `https://cloudharbor-spa.your-account.workers.dev`

**Configuração pós-implantação:**

1. O banco de dados será inicializado automaticamente no primeiro acesso
2. Faça login com a conta de administrador padrão:
    - Usuário: `admin`
    - Senha: `admin123`
3. **⚠️ Importante: Altere a senha padrão do administrador imediatamente!**
4. Configure seu serviço de armazenamento compatível com S3 no painel administrativo
5. (Opcional) Vincule um domínio personalizado no Cloudflare Dashboard

**Resumo das vantagens:**
- ✅ Mesma origem para frontend e backend, sem problemas de CORS
- ✅ Requisições de navegação gratuitas, reduzindo custos em mais de 60%
- ✅ Implantação em uma única etapa, gerenciamento simples

---

### 🔀 Tutorial de implantação separada

Se optar pela implantação separada, siga estas etapas:

#### Implantação do backend

1️⃣ **Configurar GitHub Secrets** (consulte a seção acima)

2️⃣ **Disparar a implantação do backend**

Método 1: Disparo manual

- Vá à aba **Actions** do repositório
- Clique em **Deploy Backend CF Workers[Worker後端分離部署]** à esquerda
- Clique em **Run workflow** → **Run workflow**

Método 2: Disparo automático

- Use o painel de controle de implantação para ativar **Backend Separated Auto Deploy**
- A implantação será disparada automaticamente ao enviar código no diretório `backend/`

3️⃣ **Aguardar a conclusão da implantação**

O workflow concluirá automaticamente:

- ✅ Criar/verificar o banco de dados D1
- ✅ Inicializar o esquema do banco de dados
- ✅ Definir o segredo de criptografia
- ✅ Implantar o Worker na Cloudflare

4️⃣ **Anotar a URL do backend**

Após a implantação bem-sucedida, anote a URL do Worker de backend:
`https://cloudharbor-backend.your-account.workers.dev`

**<span style="color:red">⚠️ Importante: Guarde seu domínio de backend, você precisará dele para implantar o frontend!</span>**

#### Implantação do frontend

##### Cloudflare Pages

1️⃣ **Disparar a implantação do frontend**

Método 1: Disparo manual

- Vá à aba **Actions** do repositório
- Clique em **Deploy Frontend CF Pages[Pages前端分離部署]** à esquerda
- Clique em **Run workflow** → **Run workflow**

Método 2: Disparo automático

- Use o painel de controle de implantação para ativar **Frontend Separated Auto Deploy**
- A implantação será disparada automaticamente ao enviar código no diretório `frontend/`

> Nota: Ao executar manualmente os workflows de **Backend** ou **Frontend** na página Actions, eles **sempre implantarão uma vez, independentemente do interruptor de implantação automática**. O comportamento automático é controlado pelos interruptores `BACKEND_DEPLOY` / `FRONTEND_DEPLOY`.

2️⃣ **Configurar variáveis de ambiente**

**Passo obrigatório: Após implantar o frontend, você precisa configurar manualmente o endereço do backend!**

1. Faça login no [Cloudflare Dashboard](https://dash.cloudflare.com/)
2. Acesse **Pages** → **cloudharbor-frontend**
3. Clique em **Settings** → **Environment variables**
4. Adicione a variável de ambiente:
    - **Name**: `VITE_BACKEND_URL`
    - **Value**: A URL do seu Worker de backend (ex.: `https://cloudharbor-backend.your-account.workers.dev`)
    - **Nota**: Sem `/` no final; recomenda-se domínio personalizado

**<span style="color:red">⚠️ É obrigatório informar o domínio completo do backend, no formato: https://xxxx.com</span>**

3️⃣ **Reimplantar o frontend**

**Importante: Após configurar as variáveis de ambiente, você deve executar o workflow do frontend novamente!**

- Volte para o GitHub Actions
- Dispare manualmente o workflow **Deploy Frontend CF Pages** mais uma vez
- Isso é necessário para carregar a configuração do domínio do backend

![Frontend Redeploy](./images/test-1.png)

4️⃣ **Acessar a aplicação**

URL de implantação do frontend: `https://cloudharbor-frontend.pages.dev`

**<span style="color:red">⚠️ Siga estritamente as etapas; caso contrário, o carregamento do domínio do backend falhará!</span>**

##### Vercel (Alternativa)

Etapas de implantação na Vercel:

1. Importe o projeto do GitHub na Vercel após fazer Fork
2. Configure os parâmetros de implantação:

```
Framework Preset: Vite
Build Command: npm run build
Output Directory: dist
Install Command: npm install
```

3. Configure as variáveis de ambiente:
    - Name: `VITE_BACKEND_URL`
    - Value: A URL do seu Worker de backend
4. Clique no botão **Deploy** para implantar

**☝️ Escolha Cloudflare Pages ou Vercel**

**<span style="color:red">⚠️ Aviso de segurança: Altere imediatamente a senha padrão do administrador após inicializar o sistema (usuário: admin, senha: admin123).</span>**

---

## Implantação manual

O CloudHarbor oferece dois métodos de implantação manual: unificada (recomendada) e separada.

### 🔄 Implantação manual unificada (Recomendada)

A implantação unificada coloca frontend e backend no mesmo Cloudflare Worker, simplificando a configuração e reduzindo custos.

#### Passo 1: Clonar o repositório

```bash
git clone https://github.com/ozuijoy/cloudharbor.git
cd CloudHarbor
```

#### Passo 2: Compilar o frontend

```bash
cd frontend
npm install
npm run build
cd ..
```

**Verificar saída do build:** Certifique-se de que o diretório `frontend/dist` existe e contém `index.html`

#### Passo 3: Configurar o backend

```bash
cd backend
npm install
npx wrangler login
```

#### Passo 4: Criar o banco de dados D1

```bash
npx wrangler d1 create cloudharbor-db
```

Anote o `database_id` exibido na saída (ex.: `xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx`)

#### Passo 5: Inicializar o banco de dados

```bash
npx wrangler d1 execute cloudharbor-db --file=./schema.sql
```

#### Passo 6: Configurar wrangler.spa.toml

Edite o arquivo `backend/wrangler.spa.toml` e atualize o ID do banco de dados:

```toml
[[d1_databases]]
binding = "DB"
database_name = "cloudharbor-db"
database_id = "YOUR_DATABASE_ID"  # Replace with ID from Step 4
```

#### Passo 7: Implantar no Cloudflare Workers

```bash
npx wrangler deploy --config wrangler.spa.toml
```

Após a implantação bem-sucedida, a URL da aplicação será exibida:

```
Published cloudharbor-spa (X.XX sec)
  https://cloudharbor-spa.your-account.workers.dev
```

#### Implantação concluída!

**Acesse sua aplicação:** Abra a URL acima para usar o CloudHarbor

**Configuração pós-implantação:**
1. O banco de dados será inicializado automaticamente no primeiro acesso
2. Faça login com a conta de administrador padrão (usuário: `admin`, senha: `admin123`)
3. **⚠️ Altere a senha padrão do administrador imediatamente!**
4. Configure um serviço de armazenamento compatível com S3 no painel administrativo
5. (Opcional) Vincule um domínio personalizado no Cloudflare Dashboard

**<span style="color:red">⚠️ Aviso de segurança: Altere imediatamente a senha padrão do administrador após inicializar o sistema.</span>**

---

### 🔀 Implantação manual separada

Se precisar implantar e gerenciar frontend e backend de forma independente, escolha o método separado.

#### Implantação manual do backend

1. Clonar o repositório

```bash
git clone https://github.com/ozuijoy/cloudharbor.git
cd CloudHarbor/backend
```

2. Instalar dependências

   ```bash
   npm install
   ```

3. Fazer login na Cloudflare

   ```bash
   npx wrangler login
   ```

4. Criar o banco de dados D1

   ```bash
   npx wrangler d1 create cloudharbor-db
   ```

   Anote o ID do banco de dados exibido na saída.

5. Modificar a configuração de `wrangler.toml`

   ```toml
   [[d1_databases]]
   binding = "DB"
   database_name = "cloudharbor-db"
   database_id = "YOUR_DATABASE_ID"
   ```

6. Implantar o Worker

   ```bash
   npx wrangler deploy
   ```

   Anote a URL exibida na saída; este é o endereço da sua API de backend.

7. Inicializar o banco de dados (automático)
   Acesse a URL do Worker para disparar a inicialização:

   ```
   https://cloudharbor-backend.your-username.workers.dev
   ```

**<span style="color:red">⚠️ Importante: Guarde seu domínio de backend, você precisará dele para implantar o frontend!</span>**

#### Implantação manual do frontend

#### Cloudflare Pages

1. Preparar o código do frontend

   ```bash
   cd CloudHarbor/frontend
   npm install
   ```

2. Configurar variáveis de ambiente
   Crie ou modifique o arquivo `.env.production`:

   ```
   VITE_BACKEND_URL=https://cloudharbor-backend.your-username.workers.dev
   VITE_APP_ENV=production
   VITE_ENABLE_DEVTOOLS=false
   ```

3. Compilar o projeto do frontend

   ```bash
   npm run build
   ```

   [Tenha cuidado ao compilar! !](https://github.com/ozuijoy/cloudharbor/issues)

4. Implantar no Cloudflare Pages

   **Método 1**: Via Wrangler CLI

   ```bash
   npx wrangler pages deploy dist --project-name=cloudharbor-frontend
   ```

   **Método 2**: Via Cloudflare Dashboard

    1. Faça login no [Cloudflare Dashboard](https://dash.cloudflare.com/)
    2. Selecione "Pages"
    3. Clique em "Create a project" → "Direct Upload"
    4. Envie os arquivos do diretório `dist`
    5. Defina o nome do projeto (ex.: "cloudharbor-frontend")
    6. Clique em "Save and Deploy"

#### Vercel

1. Preparar o código do frontend

   ```bash
   cd CloudHarbor/frontend
   npm install
   ```

2. Instalar e fazer login na Vercel CLI

   ```bash
   npm install -g vercel
   vercel login
   ```

3. Configure as variáveis de ambiente da mesma forma que para o Cloudflare Pages
4. Compilar e implantar

   ```bash
   vercel --prod
   ```

   Siga as instruções para configurar o projeto.

---

## Tutorial de implantação do CloudHarbor no ClawCloud

#### 10 GB de tráfego gratuito por mês, adequado apenas para uso leve

###### Passo 1:

Link de cadastro: [Claw Cloud](https://ap-northeast-1.run.claw.cloud/signin) (sem #AFF)
Não exige cartão de crédito; desde que sua conta do GitHub tenha mais de 180 dias, você recebe $5 de crédito por mês.

###### Passo 2:

Após o cadastro, clique em APP Launchpad na página inicial e depois em `create app` no canto superior direito

![image.png](https://s2.loli.net/2025/04/21/soj5eWMhxTg1VFt.png)

###### Passo 3:

Implante primeiro o backend, conforme mostrado na imagem (apenas referência):
![image.png](https://s2.loli.net/2025/04/21/AHrMnuVyNhK6eUk.png)

O armazenamento de dados do backend fica aqui:
![image.png](https://s2.loli.net/2025/04/21/ANaoU5Y6cxPOVfw.png)

###### Passo 4:

Depois o frontend, conforme mostrado na imagem (apenas referência):
![image.png](https://s2.loli.net/2025/04/21/kaT5Qu8ctovFdUp.png)

##### A implantação foi concluída e está pronta para uso; domínios personalizados podem ser configurados conforme necessário

</details>

<details>
<summary><b>👉 Guia de implantação com Docker</b></summary>

### 📑 Sumário

- [Docker Command Line Deployment](#Docker-Command-Line-Deployment)
    - [Backend Docker Deployment](#Backend-Docker-Deployment)
    - [Frontend Docker Deployment](#Frontend-Docker-Deployment)
- [Docker Compose One-Click Deployment](#Docker-Compose-One-Click-Deployment)

---

## Implantação pela linha de comando do Docker

### Implantação Docker do backend

O backend do CloudHarbor pode ser implantado rapidamente com a imagem oficial do Docker.

1. Criar diretório de armazenamento de dados

   ```bash
   mkdir -p sql_data
   ```

2. Executar o contêiner do backend

   ```bash
   docker run -d --name cloudharbor-backend \
     -p 8787:8787 \
     -v $(pwd)/sql_data:/data \
     -e ENCRYPTION_SECRET=your-encryption-key \
     -e NODE_ENV=production \
     ozuijoy/cloudharbor-backend:latest
   ```

   Anote a URL de implantação (ex.: `http://your-server-ip:8787`), necessária para implantar o frontend.

**<span style="color:red">⚠️ Dica de segurança: Personalize ENCRYPTION_SECRET e guarde-o em segurança, pois essa chave criptografa dados sensíveis.</span>**

### Implantação Docker do frontend

O frontend usa Nginx para servir a aplicação e configura o endereço da API do backend na inicialização.

```bash
docker run -d --name cloudharbor-frontend \
  -p 80:80 \
  -e BACKEND_URL=http://your-server-ip:8787 \
  ozuijoy/cloudharbor-frontend:latest
```

**<span style="color:red">⚠️ Nota: BACKEND_URL deve incluir a URL completa (incluindo o protocolo http:// ou https://)</span>**
**<span style="color:red">⚠️ Lembrete de segurança: Altere imediatamente a senha padrão do administrador após a inicialização do sistema (Usuário: admin, Senha: admin123).</span>**

### Atualização de imagens Docker

Quando uma nova versão for lançada, atualize sua implantação Docker seguindo estas etapas:

1. Baixar as imagens mais recentes

   ```bash
   docker pull ozuijoy/cloudharbor-backend:latest
   docker pull ozuijoy/cloudharbor-frontend:latest
   ```

2. Parar e remover os contêineres antigos

   ```bash
   docker stop cloudharbor-backend cloudharbor-frontend
   docker rm cloudharbor-backend cloudharbor-frontend
   ```

3. Iniciar novos contêineres usando os mesmos comandos acima (preservando o diretório de dados e as configurações)

## Implantação em um clique com Docker Compose

O Docker Compose permite implantar os serviços de frontend e backend em um clique, sendo o método recomendado mais simples.

1. Criar um arquivo `docker-compose.yml`

```yaml
version: "3.8"

services:
  frontend:
    image: ozuijoy/cloudharbor-frontend:latest
    environment:
      - BACKEND_URL=https://xxx.com # Fill in the backend service address
    ports:
      - "8080:80" #"127.0.0.1:8080:80"
    depends_on:
      - backend # Depends on backend service
    networks:
      - cloudharbor-network
    restart: unless-stopped

  backend:
    image: ozuijoy/cloudharbor-backend:latest
    environment:
      - NODE_ENV=production
      - PORT=8787
      - ENCRYPTION_SECRET=custom-key # Please modify this to your own security key
      - TASK_WORKER_POOL_SIZE=2
    volumes:
      - ./sql_data:/data # Data persistence
    ports:
      - "8787:8787" #"127.0.0.1:8787:8787"
    networks:
      - cloudharbor-network
    restart: unless-stopped

networks:
  cloudharbor-network:
    driver: bridge
```

2. Iniciar os serviços

```bash
docker-compose up -d
```

**<span style="color:red">⚠️ Lembrete de segurança: Altere imediatamente a senha padrão do administrador após a inicialização do sistema (Usuário: admin, Senha: admin123).</span>**

3. Acessar os serviços

Frontend: `http://your-server-ip:80`
Backend: `http://your-server-ip:8787`

### Atualização via Docker Compose

Quando precisar atualizar para uma nova versão:

1. Baixar as imagens mais recentes

   ```bash
   docker-compose pull
   ```

2. Recriar contêineres com as novas imagens (preservando volumes de dados)

   ```bash
   docker-compose up -d --force-recreate
   ```

**<span style="color:orange">💡 Dica: Se houver alterações de configuração, talvez seja necessário fazer backup dos dados e modificar o arquivo docker-compose.yml</span>**

### Exemplo de proxy reverso Nginx

```nginx
server {
    listen 443 ssl;
    server_name paste.yourdomain.com;  # Replace with your domain name

    # SSL certificate configuration
    ssl_certificate     /path/to/cert.pem;  # Replace with certificate path
    ssl_certificate_key /path/to/key.pem;   # Replace with key path

    # Frontend proxy configuration
    location / {
        proxy_pass http://localhost:80;  # Docker frontend service address
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
    }

    # Backend API proxy configuration
    location /api {
        proxy_pass http://localhost:8787;  # Docker backend service address
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;

        # Upload settings (important for large files)
        # - client_max_body_size 0    : no request body size limit
        # - proxy_request_buffering off: stream the request body to the backend instead of
        #                               buffering the whole file on disk first
        # - long timeouts             : a slow link needs far more than nginx's 60s default
        client_max_body_size 0;
        proxy_request_buffering off;
        proxy_buffering off;
        client_body_timeout 3600s;
        proxy_connect_timeout 3600s;
        proxy_send_timeout 3600s;
        proxy_read_timeout 3600s;

        # WebSocket support (if needed)
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection "upgrade";
    }

    # WebDAV Configuration
    location /dav {
        proxy_pass http://localhost:8787/dav;  # Points to your backend service

        # WebDAV necessary headers
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;

        # WebDAV method support
        proxy_pass_request_headers on;

        # Support all WebDAV methods
        proxy_method $request_method;

        # Necessary header processing
        proxy_set_header Destination $http_destination;
        proxy_set_header Overwrite $http_overwrite;

        # Handle large files
        client_max_body_size 0;

        # Timeout settings
        proxy_connect_timeout 3600s;
        proxy_send_timeout 3600s;
        proxy_read_timeout 3600s;
    }
}
```

**<span style="color:red">⚠️ Dica de segurança: Recomenda-se configurar HTTPS e um proxy reverso (como Nginx) para aumentar a segurança.</span>**

</details>

<details>
<summary><b>👉 Guia de configuração CORS para S3</b></summary>

## Obtenção da API R2 e configuração Cross-Origin

1. Faça login no Cloudflare Dashboard
2. Clique em R2 Storage e crie um bucket.
3. Crie um API token
   ![R2api](./images/R2/R2-api.png)
   ![R2rw](./images/R2/R2-rw.png)

4. Salve todos os dados após a criação; você precisará deles depois
5. Configure as regras Cross-Origin: clique no bucket correspondente, abra Settings e edite a política CORS conforme abaixo:

```json
[
  {
    "AllowedOrigins": ["http://localhost:3000", "https://replace-with-your-frontend-domain"],
    "AllowedMethods": ["GET", "PUT", "POST", "DELETE", "HEAD"],
    "AllowedHeaders": ["*"],
    "ExposeHeaders": ["ETag"],
    "MaxAgeSeconds": 3600
  }
]
```

## Obtenção da API B2 e configuração Cross-Origin

1. Se não tiver uma conta B2, [cadastre-se](https://www.backblaze.com/sign-up/cloud-storage?referrer=getstarted) primeiro e crie um bucket.
   ![B2賬號註冊](./images/B2/B2-1.png)
2. Clique em Application Key na barra lateral, clique em Create Key e siga a ilustração.
   ![B2key](./images/B2/B2-2.png)
3. Configure o Cross-Origin do B2; a configuração CORS do B2 é mais complexa, fique atento
   ![B2cors](./images/B2/B2-3.png)
4. Você pode testar primeiro as opções 1 ou 2 e verificar na página de upload se o envio funciona. Se o console F12 mostrar erros de Cross-Origin, use a opção 3. Para uma solução definitiva, use diretamente a opção 3.

   ![B21](./images/B2/B2-4.png)

Quanto à opção 3, como o painel não permite configurá-la, é necessário configurar manualmente [baixando a ferramenta B2 CLI](https://www.backblaze.com/docs/cloud-storage-command-line-tools). Para mais detalhes, consulte: "https://docs.cloudreve.org/zh/usage/storage/b2".

Após o download, no CMD dentro do diretório baixado, execute os comandos abaixo:

```txt
b2-windows.exe account authorize   //Log in to your account, following prompts to enter your keyID and applicationKey
b2-windows.exe bucket get <bucketName> //You can execute to get bucket information, replace <bucketName> with your bucket name
```

No Windows, use `.\b2-windows.exe xxx`;
na CLI em Python o uso é semelhante:

```cmd
b2-windows.exe bucket update <bucketName> allPrivate --cors-rules "[{\"corsRuleName\":\"CloudHarbor\",\"allowedOrigins\":[\"*\"],\"allowedHeaders\":[\"*\"],\"allowedOperations\":[\"b2_upload_file\",\"b2_download_file_by_name\",\"b2_download_file_by_id\",\"s3_head\",\"s3_get\",\"s3_put\",\"s3_post\",\"s3_delete\"],\"exposeHeaders\":[\"Etag\",\"content-length\",\"content-type\",\"x-bz-content-sha1\"],\"maxAgeSeconds\":3600}]"
```

Substitua `<bucketName>` pelo nome do seu bucket. Em `allowedOrigins`, você pode restringir as origens conforme necessário; aqui todas são permitidas.

5. Configuração Cross-Origin concluída

## Acesso à API MinIO e configuração Cross-Origin

1. **Implantar o servidor MinIO**

   Use a configuração Docker Compose a seguir (referência) para implantar o MinIO rapidamente:

   ```yaml
   version: "3"

   services:
     minio:
       image: minio/minio:RELEASE.2025-02-18T16-25-55Z
       container_name: minio-server
       command: server /data --console-address :9001 --address :9000
       environment:
         - MINIO_ROOT_USER=minioadmin # Admin username
         - MINIO_ROOT_PASSWORD=minioadmin # Admin password
         - MINIO_BROWSER=on
         - MINIO_SERVER_URL=https://minio.example.com # S3 API access URL
         - MINIO_BROWSER_REDIRECT_URL=https://console.example.com # Console access URL
       ports:
         - "9000:9000" # S3 API port
         - "9001:9001" # Console port
       volumes:
         - ./data:/data
         - ./certs:/root/.minio/certs # SSL certificates (if needed)
       restart: always
   ```

   Execute `docker-compose up -d` para iniciar o serviço.

2. **Configurar proxy reverso (Referência)**

   Para garantir que o MinIO funcione corretamente, especialmente na pré-visualização de arquivos, configure o proxy reverso de forma adequada. Configurações recomendadas para OpenResty/Nginx:

   **Proxy reverso da API S3 do MinIO (minio.example.com)**:

   ```nginx
   location / {
       proxy_pass http://127.0.0.1:9000;
       proxy_set_header Host $host;
       proxy_set_header X-Real-IP $remote_addr;
       proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
       proxy_set_header X-Forwarded-Proto $scheme;

       # HTTP optimization
       proxy_http_version 1.1;
       proxy_set_header Connection "";  # Enable HTTP/1.1 keepalive

       # Critical: Resolve 403 errors & preview issues
       proxy_cache off;
       proxy_buffering off;
       proxy_request_buffering off;

       # No file size limit
       client_max_body_size 0;
   }
   ```

   **Proxy reverso do console do MinIO (console.example.com)**:

   ```nginx
   location / {
       proxy_pass http://127.0.0.1:9001;
       proxy_set_header Host $host;
       proxy_set_header X-Real-IP $remote_addr;
       proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
       proxy_set_header X-Forwarded-Proto $scheme;

       # WebSocket support
       proxy_http_version 1.1;
       proxy_set_header Upgrade $http_upgrade;
       proxy_set_header Connection "upgrade";

       # Critical settings
       proxy_cache off;
       proxy_buffering off;

       # No file size limit
       client_max_body_size 0;
   }
   ```

3. **Acessar o console para criar buckets e chaves de acesso**

   Para configuração detalhada, consulte a documentação oficial:  
   https://min.io/docs/minio/container/index.html  
   CN: https://min-io.cn/docs/minio/container/index.html

   ![minio-1](./images/minio-1.png)

4. **Configuração adicional (Opcional)**

   As origens permitidas devem incluir o domínio do seu frontend.  
   ![minio-2](./images/minio-2.png)

5. **Configurar o MinIO no CloudHarbor**

    - Faça login no painel administrativo do CloudHarbor
    - Acesse "S3 Storage Settings" → "Add Storage Configuration"
    - Selecione "Other S3-compatible service" como provedor
    - Preencha os detalhes:
        - Name: Nome personalizado
        - Endpoint URL: URL do serviço MinIO (ex.: `https://minio.example.com`)
        - Bucket Name: Bucket criado previamente
        - Access Key ID: Sua Access Key
        - Secret Key: Sua Secret Key
        - Region: Deixar vazio
        - Path-Style Access: DEVE SER ATIVADO!
    - Clique em "Test Connection" para verificar
    - Salve as configurações

6. **Solução de problemas**

    - **Nota**: Ao usar o CDN da Cloudflare, pode ser necessário adicionar `proxy_set_header Accept-Encoding "identity"`, além de considerar questões de cache. Recomenda-se usar apenas resolução DNS.
    - **Erro 403**: Certifique-se de que o proxy reverso inclui `proxy_cache off` e `proxy_buffering off`
    - **Problemas de pré-visualização**: Verifique se `MINIO_SERVER_URL` e `MINIO_BROWSER_REDIRECT_URL` estão configurados corretamente
    - **Falhas no upload**: Revise as configurações CORS; as origens permitidas devem incluir o domínio do frontend
    - **Console inacessível**: Verifique a configuração de WebSocket, especialmente `Connection "upgrade"`

## Mais configurações relacionadas ao S3 em breve......

</details>

<details>
<summary><b>👉 Guia de configuração do WebDAV</b></summary>

## Guia de configuração e uso do WebDAV

O CloudHarbor oferece suporte simples ao protocolo WebDAV, permitindo montar espaços de armazenamento como unidades de rede para acessar e gerenciar arquivos diretamente pelo gerenciador de arquivos.

### Informações básicas do serviço WebDAV

- **URL base do WebDAV**: `https://your-backend-domain/dav`
- **Métodos de autenticação suportados**:
    - Autenticação básica (usuário + senha)
- **Tipos de permissão suportados**:
    - Contas de administrador - Permissões completas de operação
    - Chaves de API - Requer permissão de montagem ativada (`mount_permission`)

### Configuração de permissões

#### 1. Acesso com conta de administrador

Use a conta e a senha de administrador para acessar diretamente o serviço WebDAV:

- **Usuário**: Nome de usuário do administrador
- **Senha**: Senha do administrador

#### 2. Acesso com chave de API (Recomendado)

Para um acesso mais seguro, recomenda-se criar uma chave de API dedicada:

1. Faça login na interface de administração
2. Acesse "API Key Management"
3. Crie uma nova chave de API e **certifique-se de ativar "Mount Permission"**
4. Modo de uso:
    - **Usuário**: Valor da chave de API
    - **Senha**: O mesmo valor da chave de API usado como usuário

### Configuração de proxy reverso NGINX

Se utilizar NGINX como proxy reverso, adicione a configuração específica de WebDAV abaixo para que todos os métodos WebDAV funcionem corretamente:

```nginx
# WebDAV Configuration
location /dav {
    proxy_pass http://localhost:8787;  # Points to your backend service

    # WebDAV necessary headers
    proxy_set_header Host $host;
    proxy_set_header X-Real-IP $remote_addr;
    proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;

    # WebDAV method support
    proxy_pass_request_headers on;

    # Support all WebDAV methods
    proxy_method $request_method;

    # Necessary header processing
    proxy_set_header Destination $http_destination;
    proxy_set_header Overwrite $http_overwrite;

    # Handle large files
    client_max_body_size 0;

    # Timeout settings
    proxy_connect_timeout 3600s;
    proxy_send_timeout 3600s;
    proxy_read_timeout 3600s;
}
```

### Problemas comuns e soluções

1. **Problemas de conexão**:

    - Confirme se o formato da URL do WebDAV está correto
    - Verifique se as credenciais de autenticação são válidas
    - Confirme se a chave de API possui permissão de montagem

2. **Erros de permissão**:

    - Confirme se a conta possui as permissões necessárias
    - Contas de administrador devem ter permissões completas
    - Chaves de API precisam ter a permissão de montagem explicitamente ativada

3. **⚠️⚠️ Problemas de upload via WebDAV**:

    - O tamanho de upload no WebDAV implantado via Workers pode ficar limitado pelo CDN da CF a cerca de 100 MB, gerando erro 413.
    - Em implantações Docker, basta configurar corretamente o proxy Nginx; qualquer modo de upload funciona.

</details>

## 🔧 Stack tecnológica

### Frontend

- **Framework**: Vue.js 3 + Vite
- **Estilização**: TailwindCSS
- **Editor**: Vditor
- **Internacionalização**: Vue-i18n
- **Gráficos**: Chart.js + Vue-chartjs

### Backend

- **Runtime**: Cloudflare Workers
- **Framework**: Hono
- **Banco de dados**: Cloudflare D1 (SQLite)
- **Armazenamento**: Múltiplos serviços compatíveis com S3 (suporta R2, B2, AWS S3)
- **Autenticação**: Tokens JWT + chaves de API

## 💻 Desenvolvimento

### Documentação da API

[Documentação da API](Api-doc.md)

[Documentação da API de upload direto de arquivos para o servidor](Api-s3_direct.md) - Descrição detalhada da interface de upload direto de arquivos para o servidor

### Configuração do ambiente de desenvolvimento local

1. **Clonar o repositório do projeto**

   ```bash
   git clone https://github.com/ozuijoy/cloudharbor.git
   cd cloudharbor
   ```

2. **Configurar o backend**

   ```bash
   cd backend
   npm install
   # Initialize D1 database
   wrangler d1 create cloudharbor-db
   wrangler d1 execute cloudharbor-db --file=./schema.sql
   ```

3. **Configurar o frontend**

   ```bash
   cd frontend
   npm install
   ```

4. **Configurar variáveis de ambiente**

    - No diretório `backend`, crie um arquivo `wrangler.toml` para definir as variáveis de ambiente de desenvolvimento
    - No diretório `frontend`, configure o arquivo `.env.development` para definir as variáveis de ambiente do frontend

5. **Iniciar servidores de desenvolvimento**

   ```bash
   # Backend
   cd backend
   npm run dev

   # Frontend (in another terminal)
   cd frontend
   npm run dev
   ```

### Estrutura do projeto

```
CloudHarbor/
├── frontend/                         # Frontend Vite + Vue 3 SPA
│   ├── src/
│   │   ├── api/                      # HTTP client & API services (no domain semantics)
│   │   ├── modules/                  # Domain modules layer (by business area)
│   │   │   ├── paste/                # Text sharing (editor / public view / admin)
│   │   │   ├── fileshare/            # File sharing (public page / admin)
│   │   │   ├── fs/                   # Mounted file system explorer (MountExplorer)
│   │   │   ├── upload/               # Upload controller & upload views
│   │   │   ├── storage-core/         # Storage drivers & Uppy wiring (low-level abstraction)
│   │   │   ├── security/             # Frontend auth bridge & Authorization header helpers
│   │   │   ├── pwa-offline/          # PWA offline queue & state
│   │   │   └── admin/                # Admin panel (dashboard / settings / key management, etc.)
│   │   ├── components/               # Reusable, cross-module UI components (no module imports)
│   │   ├── composables/              # Shared composition APIs (file-system / preview / upload, etc.)
│   │   ├── stores/                   # Pinia stores (auth / fileSystem / siteConfig, etc.)
│   │   ├── router/                   # Vue Router configuration (single entry for all views)
│   │   ├── pwa/                      # PWA state & installation prompts
│   │   ├── utils/                    # Utilities (clipboard / time / file icons, etc.)
│   │   ├── styles/                   # Global styles & Tailwind config entry
│   │   └── assets/                   # Static assets
│   ├── eslint.config.cjs             # Frontend ESLint config (including import boundaries)
│   ├── vite.config.js                # Vite build configuration
│   └── package.json
├── backend/                          # Backend (Cloudflare Workers / Docker runtime)
│   ├── src/
│   │   ├── routes/                   # HTTP routing layer (fs / files / pastes / admin / system, etc.)
│   │   │   ├── fs/                   # Mount FS APIs (list / read / write / search / share)
│   │   │   ├── files/                # File sharing APIs (public / protected)
│   │   │   ├── pastes/               # Text sharing APIs (public / protected)
│   │   │   ├── adminRoutes.js        # Generic admin routes
│   │   │   ├── apiKeyRoutes.js       # API key management routes
│   │   │   ├── mountRoutes.js        # Mount configuration routes
│   │   │   ├── systemRoutes.js       # System settings & dashboard stats
│   │   │   └── fsRoutes.js           # Unified FS entry aggregation
│   │   ├── services/                 # Domain services (pastes / files / system / apiKey, etc.)
│   │   ├── security/                 # Auth + authorization (AuthService / securityContext / authorize / policies)
│   │   ├── webdav/                   # WebDAV implementation & path handling
│   │   ├── storage/                  # Storage abstraction (S3 drivers, mount manager, file system ops)
│   │   ├── repositories/             # Data access layer (D1 + SQLite repositories)
│   │   ├── cache/                    # Cache & invalidation (mainly FS)
│   │   ├── constants/                # Constants (ApiStatus / Permission / DbTables / UserType, etc.)
│   │   ├── http/                     # Unified error types & response helpers
│   │   └── utils/                    # Utilities (common / crypto / environment, etc.)
│   ├── schema.sql                    # D1 / SQLite schema bootstrap
│   ├── wrangler.toml                 # Cloudflare Workers / D1 configuration
│   └── package.json
├── docs/                             # Architecture & design docs
│   ├── frontend-architecture-implementation.md    # Frontend layering & modules/* design
│   ├── frontend-architecture-optimization-plan.md # Frontend optimization plan (Phase 2/3)
│   ├── auth-permissions-design.md                # Auth & permissions system design
│   └── backend-error-handling-refactor.md        # Backend error handling refactor design
├── docker/                           # Docker & Compose deployment configs
├── images/                           # Screenshots used in README
├── Api-doc.md                        # API overview
├── Api-s3_direct.md                  # S3 direct upload API docs
└── README.md                         # Main project README
```

### Build Docker personalizado

Se quiser personalizar as imagens Docker ou depurar durante o desenvolvimento, siga estas etapas para compilar manualmente:

1. **Compilar a imagem do backend**

   ```bash
   # Execute in the project root directory
   docker build -t cloudharbor-backend:custom -f docker/backend/Dockerfile .

   # Run the custom built image
   docker run -d --name cloudharbor-backend \
     -p 8787:8787 \
     -v $(pwd)/sql_data:/data \
     -e ENCRYPTION_SECRET=development-test-key \
     cloudharbor-backend:custom
   ```

2. **Compilar a imagem do frontend**

   ```bash
   # Execute in the project root directory
   docker build -t cloudharbor-frontend:custom -f docker/frontend/Dockerfile .

   # Run the custom built image
   docker run -d --name cloudharbor-frontend \
     -p 80:80 \
     -e BACKEND_URL=http://localhost:8787 \
     cloudharbor-frontend:custom
   ```

3. **Docker Compose para ambiente de desenvolvimento**

   Crie um arquivo `docker-compose.dev.yml`:

   ```yaml
   version: "3.8"

   services:
     frontend:
       build:
         context: .
         dockerfile: docker/frontend/Dockerfile
       environment:
         - BACKEND_URL=http://backend:8787
       ports:
         - "80:80"
       depends_on:
         - backend

     backend:
       build:
         context: .
         dockerfile: docker/backend/Dockerfile
       environment:
         - NODE_ENV=development
         - RUNTIME_ENV=docker
         - PORT=8787
         - ENCRYPTION_SECRET=dev_secret_key
       volumes:
         - ./sql_data:/data
       ports:
         - "8787:8787"
   ```

   Inicie o ambiente de desenvolvimento:

   ```bash
   docker-compose -f docker-compose.yml up --build
   ```

## 📄 Licença

Apache License 2.0

Este projeto está licenciado sob a Apache License 2.0 — consulte o arquivo [LICENSE](LICENSE) para mais detalhes.

## ❤️ Contribuição
- **Contribuidores**: Obrigado aos seguintes contribuidores pelas suas contribuições generosas para este projeto!

  [![Contributors](https://contrib.rocks/image?repo=ozuijoy/cloudharbor)](https://github.com/ozuijoy/cloudharbor/graphs/contributors)

**Se você achou o projeto bom, esperamos que possa dar uma estrela gratuita ✨✨. Muito obrigado!**
