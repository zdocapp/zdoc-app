# CloudPaste 📋

<div align="center">
    <p>
    <a href="README_CN.md">中文</a> | <a href="README.md">English</a> |
    <a href="https://www.readme-i18n.com/ling-drag0n/CloudPaste?lang=es">Español</a> |
    <a href="https://www.readme-i18n.com/ling-drag0n/CloudPaste?lang=fr">français</a> |
    <a href="https://www.readme-i18n.com/ling-drag0n/CloudPaste?lang=ja">日本語</a>
    </p>
    <img width="100" height="100" src="https://img.icons8.com/dusk/100/paste.png" alt="paste"/>
    <h3>🌩️ Ferramenta serverless para gerenciamento de arquivos e compartilhamento de Markdown, com suporte a agregação de múltiplos armazenamentos, visualização online de mais de 30 formatos de arquivo e montagem WebDAV</h3>
</div>

<div align="center">
    <a href="https://deepwiki.com/ling-drag0n/CloudPaste"><img src="https://deepwiki.com/badge.svg" alt="Ask DeepWiki"></a>
    <a href="./LICENSE"><img src="https://img.shields.io/badge/license-Apache%202.0-blue.svg" alt="License"></a>
    <a href="https://github.com/ling-drag0n/CloudPaste/stargazers"><img src="https://img.shields.io/github/stars/ling-drag0n/CloudPaste.svg" alt="GitHub Stars"></a>
    <a href="https://www.cloudflare.com/"><img src="https://img.shields.io/badge/Powered%20by-Cloudflare-F38020?logo=cloudflare" alt="Powered by Cloudflare"></a>
    <a href="https://hub.docker.com/r/dragon730/cloudpaste-backend"><img src="https://img.shields.io/docker/pulls/dragon730/cloudpaste-backend.svg" alt="Docker Pulls"></a>
</div>

<p align="center">
  <a href="#-showcase">📸 Demonstração</a> •
  <a href="#-features">✨ Recursos</a> •
  <a href="#-deployment-guide">🚀 Guia de Implantação</a> •
  <a href="#-tech-stack">🔧 Stack Tecnológica</a> •
  <a href="#-development">💻 Desenvolvimento</a> •
  <a href="#-license">📄 Licença</a>
</p>

## 📸 Demonstração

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

## ✨ Recursos Principais

### Arquitetura Nativa da Cloudflare

- **Computação de Borda**: Baseado em Cloudflare Workers, WorkFlow e banco de dados D1, com mais de 300 nós globais para respostas próximas
- **Zero Manutenção**: Sem gerenciamento de servidores, escalonamento automático, cobrança por requisição
- **Implantação Integrada**: Frontend e backend empacotados no mesmo Worker, economizando tempo e esforço
- **Implantação Separada**: Separação opcional entre frontend e backend, adaptável com flexibilidade às necessidades pessoais

### Suporte a Múltiplos Armazenamentos

- **Compatível com S3**: Cloudflare R2, Backblaze B2, AWS S3, Alibaba Cloud OSS, Tencent Cloud COS, MinIO, etc.
- **Integração com Armazenamento em Nuvem**: WebDAV, OneDrive, Google Drive, Telegram, Discord Bot, HuggingFace Database, GitHub API/Releases (somente leitura), etc.
- **Armazenamento Local**: Implantação Docker suporta sistema de arquivos local
- **Upload Inteligente**: Upload direto pré-assinado no frontend + upload em streaming + upload retomável em partes, com exibição de progresso em tempo real, minimizando limitações do CF
- **Visualização de Arquivos**: Suporte a visualização direta de mais de 30 formatos (imagens, vídeos, áudio, PDF, Office, código, e-books, etc.); outros podem ser visualizados via incorporação externa por IFrame com [KKFileview](https://github.com/kekingcn/kkFileView)
- **Tarefas Agendadas**: Suporte a tarefas automatizadas como limpeza de sessões de upload, sincronização de armazenamento, reconstrução de índice de busca, etc.
- **Gerenciamento Unificado**: Configuração visual para múltiplos armazenamentos, alternância flexível de fontes de armazenamento padrão

### Editor Markdown Poderoso

- **Integração com Vditor**: Suporte a Markdown estilo GitHub, fórmulas matemáticas, fluxogramas, mapas mentais
- **Visualização em Tempo Real**: Experiência de edição WYSIWYG
- **Exportação Multiformato**: Exportação em um clique para PDF, HTML, PNG, Word
- **Compartilhamento Seguro**: Proteção por senha, tempo de expiração, limites de contagem de acesso
- **Links Diretos Raw**: Semelhante ao GitHub Raw, adequado para hospedagem de arquivos de configuração

### Suporte ao Protocolo WebDAV

- **Protocolo Padrão**: Suporta montagem como unidade de rede com qualquer cliente WebDAV
- **Operações Completas**: Criação de diretórios, upload de arquivos, exclusão, renomeação, movimentação
- **Controle de Permissões**: Autorização por chave API, controle de acesso granular
- **Otimização de Cache**: TTL configurável, reduzindo requisições ao upstream

### Gerenciamento Flexível de Permissões

- **Chaves API**: Crie chaves de leitura/gravação com múltiplas permissões, vinculadas a caminhos de armazenamento específicos
- **Controle de Tempo**: Período de validade personalizado, expiração automática e revogação manual
- **Autenticação JWT**: Sistema seguro de autenticação de administrador
- **Suporte a PWA**: Pode ser instalado como aplicativo de desktop, utilizável offline

### Múltiplos Métodos de Implantação

- **Implantação Automática**: Implantação em um clique via GitHub Actions, suporta disparo automático
- **Implantação Manual**: Implantação via Wrangler CLI, flexível e controlável
- **Implantação Docker**: Imagens de frontend e backend + inicialização em um clique com Docker Compose
- **Multiplataforma**: Suporta Cloudflare, Vercel, ClawCloud, HuggingFace, etc.

## 🚀 Guia de Implantação

### Pré-requisitos

Antes de iniciar a implantação, certifique-se de ter preparado o seguinte:

- [ ] Conta [Cloudflare](https://dash.cloudflare.com) (obrigatória)
- [ ] Se usar R2: Ativar o serviço **Cloudflare R2** e criar um bucket (requer método de pagamento)
- [ ] Se usar Vercel: Registrar uma conta na [Vercel](https://vercel.com)
- [ ] Informações de configuração para outros serviços de armazenamento S3:
    - `S3_ACCESS_KEY_ID`
    - `S3_SECRET_ACCESS_KEY`
    - `S3_BUCKET_NAME`
    - `S3_ENDPOINT`

**O tutorial a seguir pode estar desatualizado. Para detalhes específicos, consulte: [Documentação Online de Implantação do Cloudpaste](https://doc.cloudpaste.qzz.io)**

<details>
<summary><b>👉 Ver Guia Completo de Implantação</b></summary>

### 📑 Índice

- [Action Automated Deployment](#Action-Automated-Deployment)
    - [Deployment Architecture Selection](#Deployment-Architecture-Selection)
    - [Configure GitHub Repository](#Configure-GitHub-Repository)
    - [Unified Deployment Tutorial (Recommended)](#Unified-Deployment-Tutorial-Recommended)
    - [Separated Deployment Tutorial](#Separated-Deployment-Tutorial)
- [Manual Deployment](#Manual-Deployment)
    - [Unified Manual Deployment (Recommended)](#Unified-Manual-Deployment-Recommended)
    - [Separated Manual Deployment](#Separated-Manual-Deployment)
- [ClawCloud CloudPaste Deployment Tutorial](#ClawCloud-CloudPaste-Deployment-Tutorial)

---

## Implantação Automatizada com Action

O uso do GitHub Actions permite a implantação automática da sua aplicação após o envio do código. O CloudPaste oferece duas arquiteturas de implantação para você escolher.

### Seleção de Arquitetura de Implantação

#### 🔄 Implantação Unificada (Recomendada)

**Frontend e backend implantados no mesmo Cloudflare Worker**

✨ **Vantagens:**
- **Mesma Origem (Same Origin)** - Sem problemas de CORS, configuração mais simples
- **Menor Custo** - Requisições de navegação são gratuitas, economizando mais de 60% em comparação à implantação separada
- **Implantação Mais Simples** - Implante frontend e backend de uma só vez, sem precisar gerenciar múltiplos serviços
- **Melhor Desempenho** - Frontend e backend no mesmo Worker, tempo de resposta mais rápido

#### 🔀 Implantação Separada

**Backend implantado no Cloudflare Workers, frontend implantado no Cloudflare Pages**

✨ **Vantagens:**
- **Gerenciamento Flexível** - Implantação independente, sem interferência mútua
- **Colaboração em Equipe** - Frontend e backend podem ser mantidos por equipes diferentes
- **Escalabilidade** - O frontend pode migrar facilmente para outras plataformas (ex.: Vercel)

---

### Configurar Repositório GitHub

#### 1️⃣ Fazer Fork ou Clonar Repositório

Visite e faça Fork do repositório: [https://github.com/ling-drag0n/CloudPaste](https://github.com/ling-drag0n/CloudPaste)

#### 2️⃣ Configurar GitHub Secrets

Vá às configurações do seu repositório GitHub: **Settings** → **Secrets and variables** → **Actions** → **New repository secret**

Adicione os seguintes Secrets:

| Nome do Secret          | Obrigatório | Finalidade                                                                               |
| ----------------------- | -------- | ------------------------------------------------------------------------------------- |
| `CLOUDFLARE_API_TOKEN`  | ✅       | Token da API Cloudflare (requer permissões de Workers, D1 e Pages)                                      |
| `CLOUDFLARE_ACCOUNT_ID` | ✅       | ID da conta Cloudflare                                                                                   |
| `ENCRYPTION_SECRET`     | ❌       | Chave para criptografar dados sensíveis (será gerada automaticamente se não fornecida)                              |
| `ACTIONS_VAR_TOKEN`     | ✅       | Token do GitHub para o painel de controle de implantação (obrigatório apenas ao usar o painel de controle; caso contrário, pule) |

#### 3️⃣ Obter Token da API Cloudflare

**Obter Token da API:**

1. Visite [Cloudflare API Tokens](https://dash.cloudflare.com/profile/api-tokens)
2. Clique em **Create Token**
3. Selecione o modelo **Edit Cloudflare Workers**
4. **Adicione permissões adicionais**:
    - Account → **D1** → **Edit**
    - Account → **Cloudflare Pages** → **Edit** (se usar implantação separada)
5. Clique em **Continue to summary** → **Create Token**
6. **Copie o Token** e salve nos GitHub Secrets

![D1 Permission](./images/D1.png)

**Obter Account ID:**

1. Visite o [Cloudflare Dashboard](https://dash.cloudflare.com)
2. Encontre **Account ID** na barra lateral direita
3. Clique para copiar e salve nos GitHub Secrets

#### 4️⃣ (Opcional) Configurar Painel de Controle de Implantação

Se quiser usar o painel de controle visual para gerenciar chaves de implantação automática, você precisará de configuração adicional:

**Criar GitHub Personal Access Token:**

1. Visite [GitHub Token Settings](https://github.com/settings/tokens)
2. Clique em **Generate new token** → **Generate new token (classic)**
3. Defina o nome do Token (ex.: `CloudPaste Deployment Control`)
4. Selecione as permissões:
    - ✅ **repo** (Acesso total ao repositório)
    - ✅ **workflow** (Permissões de workflow)
5. Clique em **Generate token**
6. Copie o Token e salve como Secret `ACTIONS_VAR_TOKEN`

**Usando o Painel de Controle:**

1. Vá para a aba **Actions** do repositório
2. Na lista de workflows à esquerda, clique em **🎛️ Deployment Control Panel**
3. Clique em **Run workflow** → **Run workflow** à direita
4. No pop-up, selecione o método de implantação para ativar/desativar
5. Clique em **Run workflow** para aplicar a configuração
6. Após atualizar o estado da chave, o painel de controle disparará automaticamente o workflow de implantação correspondente uma vez (se realmente implanta ou não é decidido pelo estado atual da chave)

---

### 🔄 Tutorial de Implantação Unificada (Recomendada)

#### Etapas de Implantação

1️⃣ **Configure os GitHub Secrets** (consulte a seção de configuração acima)

2️⃣ **Dispare o Workflow de Implantação**

Método 1: Disparo Manual (recomendado para a primeira implantação)

- Vá para a aba **Actions** do repositório
- Clique em **Deploy SPA CF Workers[一体化部署]** à esquerda
- Clique em **Run workflow** à direita → selecione a branch `main` → **Run workflow**

Método 2: Disparo Automático

- Use o painel de controle de implantação para ativar **SPA Unified Auto Deploy**
- Depois disso, a implantação será disparada automaticamente ao enviar código para os diretórios `frontend/` ou `backend/` na branch `main`

> Nota: Quando você executa manualmente **Deploy SPA CF Workers[一体化部署]** na página Actions, ele **sempre implantará uma vez independentemente da chave de implantação automática**. O comportamento automático (disparado por push ou painel de controle) continua controlado pela chave `SPA_DEPLOY`.

3️⃣ **Aguarde a Conclusão da Implantação**

O processo de implantação leva cerca de 3 a 5 minutos. O workflow concluirá automaticamente as seguintes etapas:

- ✅ Compilar ativos estáticos do frontend
- ✅ Instalar dependências do backend
- ✅ Criar/verificar banco de dados D1
- ✅ Inicializar esquema do banco de dados
- ✅ Definir segredo de criptografia
- ✅ Implantar no Cloudflare Workers

4️⃣ **Obter URL de Implantação**

Após a implantação bem-sucedida, você verá uma saída semelhante a esta no log do Actions:

```
Published cloudpaste-spa (X.XX sec)
  https://cloudpaste-spa.your-account.workers.dev
```

Seu CloudPaste foi implantado com sucesso! Visite a URL acima para usá-lo.

#### Implantação Concluída

**Visite sua aplicação:** `https://cloudpaste-spa.your-account.workers.dev`

**Configuração Pós-Implantação:**

1. O banco de dados será inicializado automaticamente na primeira visita
2. Faça login com a conta de administrador padrão:
    - Nome de usuário: `admin`
    - Senha: `admin123`
3. **⚠️ Importante: Altere a senha padrão de administrador imediatamente!**
4. Configure seu serviço de armazenamento compatível com S3 no painel de administração
5. (Opcional) Vincule um domínio personalizado no Cloudflare Dashboard

**Resumo das Vantagens:**
- ✅ Mesma origem para frontend e backend, sem problemas de CORS
- ✅ Requisições de navegação são gratuitas, reduzindo custos em mais de 60%
- ✅ Implante de uma só vez, gerenciamento simples

---

### 🔀 Tutorial de Implantação Separada

Se você escolher a implantação separada, siga estas etapas:

#### Implantação do Backend

1️⃣ **Configure os GitHub Secrets** (consulte a seção de configuração acima)

2️⃣ **Dispare a Implantação do Backend**

Método 1: Disparo Manual

- Vá para a aba **Actions** do repositório
- Clique em **Deploy Backend CF Workers[Worker后端分离部署]** à esquerda
- Clique em **Run workflow** → **Run workflow**

Método 2: Disparo Automático

- Use o painel de controle de implantação para ativar **Backend Separated Auto Deploy**
- A implantação será disparada automaticamente ao enviar código do diretório `backend/`

3️⃣ **Aguarde a Conclusão da Implantação**

O workflow concluirá automaticamente:

- ✅ Criar/verificar banco de dados D1
- ✅ Inicializar esquema do banco de dados
- ✅ Definir segredo de criptografia
- ✅ Implantar Worker na Cloudflare

4️⃣ **Anote a URL do Backend**

Após a implantação bem-sucedida, anote a URL do seu Worker de backend:
`https://cloudpaste-backend.your-account.workers.dev`

**<span style="color:red">⚠️ Importante: Lembre-se do seu domínio de backend, você precisará dele para a implantação do frontend!</span>**

#### Implantação do Frontend

##### Cloudflare Pages

1️⃣ **Dispare a Implantação do Frontend**

Método 1: Disparo Manual

- Vá para a aba **Actions** do repositório
- Clique em **Deploy Frontend CF Pages[Pages前端分离部署]** à esquerda
- Clique em **Run workflow** → **Run workflow**

Método 2: Disparo Automático

- Use o painel de controle de implantação para ativar **Frontend Separated Auto Deploy**
- A implantação será disparada automaticamente ao enviar código do diretório `frontend/`

> Nota: Quando você executa manualmente os workflows de implantação de **Backend** ou **Frontend** na página Actions, eles **sempre implantarão uma vez independentemente da chave de implantação automática**. O comportamento automático é controlado pelas chaves `BACKEND_DEPLOY` / `FRONTEND_DEPLOY`.

2️⃣ **Configure as Variáveis de Ambiente**

**Etapa obrigatória: Após a implantação do frontend, você deve configurar manualmente o endereço do backend!**

1. Faça login no [Cloudflare Dashboard](https://dash.cloudflare.com/)
2. Navegue até **Pages** → **cloudpaste-frontend**
3. Clique em **Settings** → **Environment variables**
4. Adicione a variável de ambiente:
    - **Name**: `VITE_BACKEND_URL`
    - **Value**: Sua URL do Worker de backend (ex.: `https://cloudpaste-backend.your-account.workers.dev`)
    - **Nota**: Sem `/` no final, domínio personalizado recomendado

**<span style="color:red">⚠️ Deve preencher o domínio completo do backend, formato: https://xxxx.com</span>**

3️⃣ **Reimplantar o Frontend**

**Importante: Após configurar as variáveis de ambiente, você deve executar o workflow do frontend novamente!**

- Retorne ao GitHub Actions
- Dispare manualmente o workflow **Deploy Frontend CF Pages** novamente
- Isso é necessário para carregar a configuração do domínio do backend

![Frontend Redeploy](./images/test-1.png)

4️⃣ **Acessar a Aplicação**

URL de implantação do frontend: `https://cloudpaste-frontend.pages.dev`

**<span style="color:red">⚠️ Siga rigorosamente as etapas, caso contrário o carregamento do domínio do backend falhará!</span>**

##### Vercel (Alternativa)

Etapas de implantação na Vercel:

1. Importe o projeto GitHub na Vercel após fazer fork
2. Configure os parâmetros de implantação:

```
Framework Preset: Vite
Build Command: npm run build
Output Directory: dist
Install Command: npm install
```

3. Configure as variáveis de ambiente:
    - Name: `VITE_BACKEND_URL`
    - Value: Sua URL do Worker de backend
4. Clique no botão **Deploy** para implantar

**☝️ Escolha Cloudflare Pages ou Vercel**

**<span style="color:red">⚠️ Aviso de Segurança: Por favor, altere a senha padrão de administrador imediatamente após a inicialização do sistema (usuário: admin, senha: admin123).</span>**

---

## Implantação Manual

O CloudPaste suporta dois métodos de implantação manual: implantação unificada (recomendada) e implantação separada.

### 🔄 Implantação Manual Unificada (Recomendada)

A implantação unificada implanta frontend e backend no mesmo Cloudflare Worker, oferecendo configuração mais simples e custos menores.

#### Etapa 1: Clonar Repositório

```bash
git clone https://github.com/ling-drag0n/CloudPaste.git
cd CloudPaste
```

#### Etapa 2: Compilar o Frontend

```bash
cd frontend
npm install
npm run build
cd ..
```

**Verificar saída da compilação:** Certifique-se de que o diretório `frontend/dist` exista e contenha `index.html`

#### Etapa 3: Configurar o Backend

```bash
cd backend
npm install
npx wrangler login
```

#### Etapa 4: Criar Banco de Dados D1

```bash
npx wrangler d1 create cloudpaste-db
```

Anote o `database_id` da saída (ex.: `xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx`)

#### Etapa 5: Inicializar Banco de Dados

```bash
npx wrangler d1 execute cloudpaste-db --file=./schema.sql
```

#### Etapa 6: Configurar `wrangler.spa.toml`

Edite o arquivo `backend/wrangler.spa.toml` e modifique o ID do banco de dados:

```toml
[[d1_databases]]
binding = "DB"
database_name = "cloudpaste-db"
database_id = "YOUR_DATABASE_ID"  # Replace with ID from Step 4
```

#### Etapa 7: Implantar no Cloudflare Workers

```bash
npx wrangler deploy --config wrangler.spa.toml
```

Após a implantação bem-sucedida, você verá a URL da sua aplicação:

```
Published cloudpaste-spa (X.XX sec)
  https://cloudpaste-spa.your-account.workers.dev
```

#### Implantação Concluída!

**Visite sua aplicação:** Abra a URL acima para usar o CloudPaste

**Configuração Pós-Implantação:**
1. O banco de dados será inicializado automaticamente na primeira visita
2. Faça login com a conta padrão de administrador (usuário: `admin`, senha: `admin123`)
3. **⚠️ Altere a senha padrão de administrador imediatamente!**
4. Configure o serviço de armazenamento compatível com S3 no painel de administração
5. (Opcional) Vincule um domínio personalizado no Cloudflare Dashboard

**<span style="color:red">⚠️ Aviso de Segurança: Por favor, altere a senha padrão de administrador imediatamente após a inicialização do sistema.</span>**

---

### 🔀 Implantação Manual Separada

Se você precisar implantar e gerenciar frontend e backend de forma independente, pode escolher o método de implantação separada.

#### Implantação Manual do Backend

1. Clone o repositório

```bash
git clone https://github.com/ling-drag0n/CloudPaste.git
cd CloudPaste/backend
```

2. Instale as dependências

   ```bash
   npm install
   ```

3. Faça login na Cloudflare

   ```bash
   npx wrangler login
   ```

4. Crie o banco de dados D1

   ```bash
   npx wrangler d1 create cloudpaste-db
   ```

   Anote o ID do banco de dados na saída.

5. Modifique a configuração `wrangler.toml`

   ```toml
   [[d1_databases]]
   binding = "DB"
   database_name = "cloudpaste-db"
   database_id = "YOUR_DATABASE_ID"
   ```

6. Implante o Worker

   ```bash
   npx wrangler deploy
   ```

   Anote a URL na saída; este é o seu endereço de API do backend.

7. Inicialize o banco de dados (automático)
   Visite a URL do seu Worker para disparar a inicialização:

   ```
   https://cloudpaste-backend.your-username.workers.dev
   ```

**<span style="color:red">⚠️ Importante: Lembre-se do seu domínio de backend, você precisará dele para a implantação do frontend!</span>**

#### Implantação Manual do Frontend

#### Cloudflare Pages

1. Prepare o código do frontend

   ```bash
   cd CloudPaste/frontend
   npm install
   ```

2. Configure as variáveis de ambiente
   Crie ou modifique o arquivo `.env.production`:

   ```
   VITE_BACKEND_URL=https://cloudpaste-backend.your-username.workers.dev
   VITE_APP_ENV=production
   VITE_ENABLE_DEVTOOLS=false
   ```

3. Compile o projeto frontend

   ```bash
   npm run build
   ```

   [Tenha cuidado ao compilar!!](https://github.com/ling-drag0n/CloudPaste/issues/6#issuecomment-2818746354)

4. Implante no Cloudflare Pages

   **Método 1**: Via Wrangler CLI

   ```bash
   npx wrangler pages deploy dist --project-name=cloudpaste-frontend
   ```

   **Método 2**: Via Cloudflare Dashboard

    1. Faça login no [Cloudflare Dashboard](https://dash.cloudflare.com/)
    2. Selecione "Pages"
    3. Clique em "Create a project" → "Direct Upload"
    4. Envie os arquivos do diretório `dist`
    5. Defina o nome do projeto (ex.: "cloudpaste-frontend")
    6. Clique em "Save and Deploy"

#### Vercel

1. Prepare o código do frontend

   ```bash
   cd CloudPaste/frontend
   npm install
   ```

2. Instale e faça login na Vercel CLI

   ```bash
   npm install -g vercel
   vercel login
   ```

3. Configure as variáveis de ambiente, igual ao Cloudflare Pages
4. Compile e implante

   ```bash
   vercel --prod
   ```

   Siga as instruções para configurar o projeto.

---

## Tutorial de Implantação do CloudPaste na ClawCloud

#### 10 GB de tráfego gratuito por mês, adequado apenas para uso leve

###### Etapa 1:

Link de registro: [Claw Cloud](https://ap-northeast-1.run.claw.cloud/signin) (sem #AFF)
Sem necessidade de cartão de crédito; desde que a data de registro da sua conta GitHub tenha mais de 180 dias, você recebe $5 de crédito todo mês.

###### Etapa 2:

Após o registro, clique em APP Launchpad na página inicial e depois clique em create app no canto superior direito

![image.png](https://s2.loli.net/2025/04/21/soj5eWMhxTg1VFt.png)

###### Etapa 3:

Primeiro implante o backend, conforme mostrado na figura (apenas para referência):
![image.png](https://s2.loli.net/2025/04/21/AHrMnuVyNhK6eUk.png)

O armazenamento de dados do backend fica aqui:
![image.png](https://s2.loli.net/2025/04/21/ANaoU5Y6cxPOVfw.png)

###### Etapa 4:

Em seguida o frontend, conforme mostrado na figura (apenas para referência):
![image.png](https://s2.loli.net/2025/04/21/kaT5Qu8ctovFdUp.png)

##### A implantação está concluída e pronta para uso; nomes de domínio personalizados podem ser configurados conforme necessário

</details>

<details>
<summary><b>👉 Guia de Implantação Docker</b></summary>

### 📑 Índice

- [Docker Command Line Deployment](#Docker-Command-Line-Deployment)
    - [Backend Docker Deployment](#Backend-Docker-Deployment)
    - [Frontend Docker Deployment](#Frontend-Docker-Deployment)
- [Docker Compose One-Click Deployment](#Docker-Compose-One-Click-Deployment)

---

## Implantação por Linha de Comando Docker

### Implantação Docker do Backend

O backend do CloudPaste pode ser implantado rapidamente usando a imagem oficial do Docker.

1. Crie o diretório de armazenamento de dados

   ```bash
   mkdir -p sql_data
   ```

2. Execute o contêiner do backend

   ```bash
   docker run -d --name cloudpaste-backend \
     -p 8787:8787 \
     -v $(pwd)/sql_data:/data \
     -e ENCRYPTION_SECRET=your-encryption-key \
     -e NODE_ENV=production \
     dragon730/cloudpaste-backend:latest
   ```

   Anote a URL de implantação (ex.: `http://your-server-ip:8787`), que será necessária para a implantação do frontend.

**<span style="color:red">⚠️ Dica de segurança: Certifique-se de personalizar ENCRYPTION_SECRET e mantê-lo seguro, pois essa chave é usada para criptografar dados sensíveis.</span>**

### Implantação Docker do Frontend

O frontend usa Nginx para servir e configura o endereço da API do backend na inicialização.

```bash
docker run -d --name cloudpaste-frontend \
  -p 80:80 \
  -e BACKEND_URL=http://your-server-ip:8787 \
  dragon730/cloudpaste-frontend:latest
```

**<span style="color:red">⚠️ Nota: BACKEND_URL deve incluir a URL completa (incluindo o protocolo http:// ou https://)</span>**
**<span style="color:red">⚠️ Lembrete de segurança: Por favor, altere a senha padrão de administrador imediatamente após a inicialização do sistema (Usuário: admin, Senha: admin123).</span>**

### Atualização de Imagem Docker

Quando uma nova versão do projeto for lançada, você pode atualizar sua implantação Docker seguindo estas etapas:

1. Baixe as imagens mais recentes

   ```bash
   docker pull dragon730/cloudpaste-backend:latest
   docker pull dragon730/cloudpaste-frontend:latest
   ```

2. Pare e remova os contêineres antigos

   ```bash
   docker stop cloudpaste-backend cloudpaste-frontend
   docker rm cloudpaste-backend cloudpaste-frontend
   ```

3. Inicie novos contêineres usando os mesmos comandos run acima (preservando o diretório de dados e a configuração)

## Implantação em Um Clique com Docker Compose

Usar Docker Compose permite implantar os serviços de frontend e backend com um clique, sendo o método mais simples recomendado.

1. Crie um arquivo `docker-compose.yml`

```yaml
version: "3.8"

services:
  frontend:
    image: dragon730/cloudpaste-frontend:latest
    environment:
      - BACKEND_URL=https://xxx.com # Fill in the backend service address
    ports:
      - "8080:80" #"127.0.0.1:8080:80"
    depends_on:
      - backend # Depends on backend service
    networks:
      - cloudpaste-network
    restart: unless-stopped

  backend:
    image: dragon730/cloudpaste-backend:latest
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
      - cloudpaste-network
    restart: unless-stopped

networks:
  cloudpaste-network:
    driver: bridge
```

2. Inicie os serviços

```bash
docker-compose up -d
```

**<span style="color:red">⚠️ Lembrete de segurança: Por favor, altere a senha padrão de administrador imediatamente após a inicialização do sistema (Usuário: admin, Senha: admin123).</span>**

3. Acesse os serviços

Frontend: `http://your-server-ip:80`
Backend: `http://your-server-ip:8787`

### Atualização do Docker Compose

Quando precisar atualizar para uma nova versão:

1. Baixe as imagens mais recentes

   ```bash
   docker-compose pull
   ```

2. Recrie os contêineres usando as novas imagens (preservando os volumes de dados)

   ```bash
   docker-compose up -d --force-recreate
   ```

**<span style="color:orange">💡 Dica: Se houver alterações de configuração, você pode precisar fazer backup dos dados e modificar o arquivo docker-compose.yml</span>**

### Exemplo de Proxy Reverso Nginx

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
        client_max_body_size 0;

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

**<span style="color:red">⚠️ Dica de segurança: Recomenda-se configurar HTTPS e um proxy reverso (como o Nginx) para aumentar a segurança.</span>**

</details>

<details>
<summary><b>👉 Guia de Configuração Cross-Origin S3</b></summary>

## Obtenção de API R2 e Configuração Cross-Origin

1. Faça login no Cloudflare Dashboard
2. Clique em R2 Storage e crie um bucket.
3. Crie um token de API
   ![R2api](./images/R2/R2-api.png)
   ![R2rw](./images/R2/R2-rw.png)

4. Salve todos os dados após a criação; você precisará deles mais tarde
5. Configure as regras de cross-origin: clique no bucket correspondente, clique em Settings, edite a política CORS conforme mostrado abaixo:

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

## Obtenção de API B2 e Configuração Cross-Origin

1. Se você não tiver uma conta B2, [registre-se](https://www.backblaze.com/sign-up/cloud-storage?referrer=getstarted) primeiro e depois crie um bucket.
   ![B2账号注册](./images/B2/B2-1.png)
2. Clique em Application Key na barra lateral, clique em Create Key e siga a ilustração.
   ![B2key](./images/B2/B2-2.png)
3. Configure o cross-origin do B2; a configuração cross-origin do B2 é mais complexa, observe
   ![B2cors](./images/B2/B2-3.png)
4. Você pode tentar as opções 1 ou 2 primeiro, ir para a página de upload e ver se consegue enviar. Se o console F12 mostrar erros de cross-origin, use a opção 3. Para uma solução permanente, use a opção 3 diretamente.

   ![B21](./images/B2/B2-4.png)

Sobre a configuração da opção 3, como o painel não consegue configurá-la, você precisa configurar manualmente [baixando a ferramenta B2 CLI](https://www.backblaze.com/docs/cloud-storage-command-line-tools). Para mais detalhes, consulte: "https://docs.cloudreve.org/zh/usage/storage/b2".

Após o download, no diretório de download correspondente no CMD, digite os seguintes comandos:

```txt
b2-windows.exe account authorize   //Log in to your account, following prompts to enter your keyID and applicationKey
b2-windows.exe bucket get <bucketName> //You can execute to get bucket information, replace <bucketName> with your bucket name
```

Configuração no Windows, use ".\b2-windows.exe xxx",
Python CLI seria semelhante:

```cmd
b2-windows.exe bucket update <bucketName> allPrivate --cors-rules "[{\"corsRuleName\":\"CloudPaste\",\"allowedOrigins\":[\"*\"],\"allowedHeaders\":[\"*\"],\"allowedOperations\":[\"b2_upload_file\",\"b2_download_file_by_name\",\"b2_download_file_by_id\",\"s3_head\",\"s3_get\",\"s3_put\",\"s3_post\",\"s3_delete\"],\"exposeHeaders\":[\"Etag\",\"content-length\",\"content-type\",\"x-bz-content-sha1\"],\"maxAgeSeconds\":3600}]"
```

Substitua <bucketName> pelo nome do seu bucket. Para `allowedOrigins` na permissão cross-origin, você pode configurar conforme suas necessidades; aqui permite todos.

5. Configuração cross-origin concluída

## Acesso à API MinIO e Configuração Cross-Origin

1. **Implantar Servidor MinIO**

   Use a seguinte configuração do Docker Compose (referência) para implantar o MinIO rapidamente:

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

2. **Configurar Proxy Reverso (Referência)**

   Para garantir que o MinIO funcione corretamente, especialmente a visualização de arquivos, configure o proxy reverso adequadamente. Configurações recomendadas do OpenResty/Nginx:

   **Proxy Reverso da API S3 MinIO (minio.example.com)**:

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

   **Proxy Reverso do Console MinIO (console.example.com)**:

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

3. **Acessar o Console para Criar Buckets e Access Keys**

   Para configuração detalhada, consulte a documentação oficial:  
   https://min.io/docs/minio/container/index.html  
   CN: https://min-io.cn/docs/minio/container/index.html

   ![minio-1](./images/minio-1.png)

4. **Configuração Adicional (Opcional)**

   Allowed origins deve incluir seu domínio de frontend.  
   ![minio-2](./images/minio-2.png)

5. **Configurar MinIO no CloudPaste**

    - Faça login no painel de administração do CloudPaste
    - Vá para "S3 Storage Settings" → "Add Storage Configuration"
    - Selecione "Other S3-compatible service" como provedor
    - Insira os detalhes:
        - Name: Nome personalizado
        - Endpoint URL: URL do serviço MinIO (ex.: `https://minio.example.com`)
        - Bucket Name: Bucket pré-criado
        - Access Key ID: Sua Access Key
        - Secret Key: Sua Secret Key
        - Region: Deixar em branco
        - Path-Style Access: DEVE HABILITAR!
    - Clique em "Test Connection" para verificar
    - Salve as configurações

6. **Solução de Problemas**

    - **Nota**: Se usar a CDN da Cloudflare, pode ser necessário adicionar `proxy_set_header Accept-Encoding "identity"`, e há questões de cache a considerar. Recomenda-se usar apenas resolução DNS.
    - **Erro 403**: Certifique-se de que o proxy reverso inclua `proxy_cache off` e `proxy_buffering off`
    - **Problemas de Visualização**: Verifique se `MINIO_SERVER_URL` e `MINIO_BROWSER_REDIRECT_URL` estão configurados corretamente
    - **Falhas de Upload**: Verifique as configurações de CORS; allowed origins deve incluir o domínio do frontend
    - **Console Inacessível**: Verifique a configuração WebSocket, especialmente `Connection "upgrade"`

## Mais configurações relacionadas a S3 em breve......

</details>

<details>
<summary><b>👉 Guia de Configuração WebDAV</b></summary>

## Guia de Configuração e Uso do WebDAV

O CloudPaste oferece suporte simples ao protocolo WebDAV, permitindo montar espaços de armazenamento como unidades de rede para acesso e gerenciamento convenientes de arquivos diretamente por gerenciadores de arquivos.

### Informações Básicas do Serviço WebDAV

- **URL Base WebDAV**: `https://your-backend-domain/dav`
- **Métodos de Autenticação Suportados**:
    - Autenticação Básica (usuário+senha)
- **Tipos de Permissão Suportados**:
    - Contas de administrador - Permissões completas de operação
    - Chaves API - Requer permissão de montagem habilitada (mount_permission)

### Configuração de Permissões

#### 1. Acesso com Conta de Administrador

Use a conta e senha de administrador para acessar diretamente o serviço WebDAV:

- **Nome de usuário**: Nome de usuário do administrador
- **Senha**: Senha do administrador

#### 2. Acesso com Chave API (Recomendado)

Para um método de acesso mais seguro, recomenda-se criar uma chave API dedicada:

1. Faça login na interface de gerenciamento
2. Navegue até "API Key Management"
3. Crie uma nova chave API, **garanta que "Mount Permission" esteja habilitado**
4. Método de uso:
    - **Nome de usuário**: Valor da chave API
    - **Senha**: O mesmo valor da chave API do nome de usuário

### Configuração de Proxy Reverso NGINX

Se usar NGINX como proxy reverso, uma configuração específica do WebDAV precisa ser adicionada para garantir que todos os métodos WebDAV funcionem corretamente:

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

### Problemas Comuns e Soluções

1. **Problemas de Conexão**:

    - Confirme que o formato da URL WebDAV está correto
    - Verifique se as credenciais de autenticação são válidas
    - Verifique se a chave API possui permissão de montagem

2. **Erros de Permissão**:

    - Confirme que a conta possui as permissões necessárias
    - Contas de administrador devem ter permissões completas
    - Chaves API precisam ter a permissão de montagem especificamente habilitada

3. **⚠️⚠️ Problemas de Upload WebDAV**:

    - O tamanho de upload para WebDAV implantado via Workers pode ser limitado pelas restrições de CDN do CF para cerca de 100 MB, resultando em um erro 413.
    - Para implantações Docker, basta prestar atenção à configuração do proxy nginx; qualquer modo de upload é aceito

</details>

## 🔧 Stack Tecnológica

### Frontend

- **Framework**: Vue.js 3 + Vite
- **Estilização**: TailwindCSS
- **Editor**: Vditor
- **Internacionalização**: Vue-i18n
- **Gráficos**: Chart.js + Vue-chartjs

### Backend

- **Runtime**: Cloudflare Workers
- **Framework**: Hono
- **Banco de Dados**: Cloudflare D1 (SQLite)
- **Armazenamento**: Múltiplos serviços compatíveis com S3 (suporta R2, B2, AWS S3)
- **Autenticação**: Tokens JWT + chaves API

## 💻 Desenvolvimento

### Documentação da API

[Documentação da API](Api-doc.md)

[Documentação da API de Upload Direto de Arquivos pelo Servidor](Api-s3_direct.md) - Descrição detalhada da interface de upload direto de arquivos pelo servidor

### Configuração de Desenvolvimento Local

1. **Clonar repositório do projeto**

   ```bash
   git clone https://github.com/ling-drag0n/cloudpaste.git
   cd cloudpaste
   ```

2. **Configuração do backend**

   ```bash
   cd backend
   npm install
   # Initialize D1 database
   wrangler d1 create cloudpaste-db
   wrangler d1 execute cloudpaste-db --file=./schema.sql
   ```

3. **Configuração do frontend**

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

### Estrutura do Projeto

```
CloudPaste/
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

### Build Docker Personalizado

Se quiser personalizar imagens Docker ou depurar durante o desenvolvimento, siga estas etapas para compilar manualmente:

1. **Compilar imagem do backend**

   ```bash
   # Execute in the project root directory
   docker build -t cloudpaste-backend:custom -f docker/backend/Dockerfile .

   # Run the custom built image
   docker run -d --name cloudpaste-backend \
     -p 8787:8787 \
     -v $(pwd)/sql_data:/data \
     -e ENCRYPTION_SECRET=development-test-key \
     cloudpaste-backend:custom
   ```

2. **Compilar imagem do frontend**

   ```bash
   # Execute in the project root directory
   docker build -t cloudpaste-frontend:custom -f docker/frontend/Dockerfile .

   # Run the custom built image
   docker run -d --name cloudpaste-frontend \
     -p 80:80 \
     -e BACKEND_URL=http://localhost:8787 \
     cloudpaste-frontend:custom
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

Este projeto é licenciado sob a Apache License 2.0 - veja o arquivo [LICENSE](LICENSE) para detalhes.

## ❤️ Contribuição
- **Patrocínio**: Manter o projeto não é fácil. Se você gosta deste projeto, pode dar um pouco de incentivo ao autor. Cada apoio é a motivação para eu seguir em frente~

  ![image.png](./images/PayQrcode.png)

  <a href="https://afdian.com/a/drag0n"><img width="200" src="https://pic1.afdiancdn.com/static/img/welcome/button-sponsorme.png" alt=""></a>

    - **Patrocinadores**: Um enorme obrigado aos seguintes patrocinadores pelo apoio a este projeto!!

      [![Sponsors](https://afdian.730888.xyz/image)](https://afdian.com/a/drag0n)

- **Contribuidores**: Obrigado aos seguintes contribuidores por suas contribuições altruístas para este projeto!

  [![Contributors](https://contrib.rocks/image?repo=ling-drag0n/CloudPaste)](https://github.com/ling-drag0n/CloudPaste/graphs/contributors)

**Se você acha o projeto bom, espero que possa dar uma estrela gratuita ✨✨, Muito obrigado!**
