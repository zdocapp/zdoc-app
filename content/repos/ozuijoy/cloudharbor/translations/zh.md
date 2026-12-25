# CloudHarbor 📋
> **CloudHarbor** 是 CloudPaste 的衍生项目（上游项目已停止维护）。详见 [`ATTRIBUTION.md`](ATTRIBUTION.md)。


<div align="center">
    <p>
    <a href="README_zh-TW.md">繁體中文</a> | <a href="README.md">English</a> |
    <a href="https://www.readme-i18n.com/ozuijoy/cloudharbor?lang=es">Español</a> |
    <a href="https://www.readme-i18n.com/ozuijoy/cloudharbor?lang=fr">français</a> |
    <a href="https://www.readme-i18n.com/ozuijoy/cloudharbor?lang=ja">日本語</a>
    </p>
    <img width="100" height="100" src="https://img.icons8.com/dusk/100/paste.png" alt="paste"/>
    <h3>🌩️ 无服务器文件管理与 Markdown 分享工具，支持多存储聚合、30+ 种文件格式在线预览与 WebDAV 挂载</h3>
</div>

<div align="center">
    <a href="https://deepwiki.com/ozuijoy/cloudharbor"><img src="https://deepwiki.com/badge.svg" alt="Ask DeepWiki"></a>
    <a href="./LICENSE"><img src="https://img.shields.io/badge/license-Apache%202.0-blue.svg" alt="License"></a>
    <a href="https://github.com/ozuijoy/cloudharbor/stargazers"><img src="https://img.shields.io/github/stars/ozuijoy/cloudharbor.svg" alt="GitHub Stars"></a>
    <a href="https://www.cloudflare.com/"><img src="https://img.shields.io/badge/Powered%20by-Cloudflare-F38020?logo=cloudflare" alt="Powered by Cloudflare"></a>
    <a href="https://hub.docker.com/r/ozuijoy/cloudharbor-backend"><img src="https://img.shields.io/docker/pulls/ozuijoy/cloudharbor-backend.svg" alt="Docker Pulls"></a>
</div>

<p align="center">
  <a href="#-showcase">📸 界面展示</a> •
  <a href="#-features">✨ 核心功能</a> •
  <a href="#-deployment-guide">🚀 部署指南</a> •
  <a href="#-tech-stack">🔧 技术栈</a> •
  <a href="#-development">💻 开发指南</a> •
  <a href="#-license">📄 开源协议</a>
</p>

## 📸 界面展示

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

## ✨ 核心功能

### Cloudflare 原生架构

- **边缘计算**：基于 Cloudflare Workers、WorkFlow 与 D1 数据库，依托全球 300+ 节点就近响应
- **零运维成本**：无需管理服务器，自动弹性伸缩，按请求计费
- **一体化部署**：前后端打包在同一个 Worker 中，省时省力
- **分离式部署**：可选前后端分离部署，灵活适配个性化需求

### 多存储支持

- **S3 兼容存储**：Cloudflare R2、Backblaze B2、AWS S3、阿里云 OSS、腾讯云 COS、MinIO 等
- **云存储集成**：WebDAV、OneDrive、Google Drive、Telegram、Discord Bot、HuggingFace Database、GitHub API/Releases（只读）等
- **本地存储**：Docker 部署支持本地文件系统
- **智能上传**：前端预签名直传 + 流式上传 + 分片断点续传，实时进度展示，最大限度规避 CF 限制
- **文件预览**：直接预览 30+ 种格式（图片、视频、音频、PDF、Office、代码、电子书等），其他格式可通过外部 IFrame 嵌入 [KKFileview](https://github.com/kekingcn/kkFileView) 预览
- **定时任务**：支持清理上传会话、存储同步、重建搜索索引等自动化任务
- **统一管理**：可视化配置多个存储源，灵活切换默认存储

### 强大的 Markdown 编辑器

- **集成 Vditor**：支持 GitHub 风格 Markdown、数学公式、流程图与思维导图
- **实时预览**：所见即所得（WYSIWYG）编辑体验
- **多格式导出**：一键导出为 PDF、HTML、PNG、Word
- **安全分享**：支持密码保护、过期时间与访问次数限制
- **Raw 直链**：类似 GitHub Raw，适合托管配置文件

### WebDAV 协议支持

- **标准协议**：支持通过任意 WebDAV 客户端挂载为网络磁盘
- **完整操作**：支持创建目录、上传、删除、重命名与移动文件
- **权限控制**：支持 API 密钥授权与细粒度访问控制
- **缓存优化**：可配置 TTL，减少对上游存储的请求

### 灵活的权限管理

- **API 密钥**：支持创建绑定到指定存储路径的多权限读写密钥
- **时效控制**：自定义有效期，支持自动过期与手动吊销
- **JWT 认证**：安全的管理员认证体系
- **PWA 支持**：可安装为桌面应用并支持离线使用

### 多种部署方式

- **自动部署**：通过 GitHub Actions 一键部署，支持自动触发
- **手动部署**：通过 Wrangler CLI 部署，灵活可控
- **Docker 部署**：前后端镜像 + Docker Compose 一键启动
- **多平台兼容**：支持 Cloudflare、Vercel、ClawCloud、HuggingFace 等

## 🚀 部署指南

### 前置条件

开始部署前，请确保已准备好以下内容：

- [ ] [Cloudflare](https://dash.cloudflare.com) 账号（必需）
- [ ] 如使用 R2：开通 **Cloudflare R2** 服务并创建存储桶（需绑定支付方式）
- [ ] 如使用 Vercel：注册 [Vercel](https://vercel.com) 账号
- [ ] 其他 S3 存储服务的配置信息：
    - `S3_ACCESS_KEY_ID`
    - `S3_SECRET_ACCESS_KEY`
    - `S3_BUCKET_NAME`
    - `S3_ENDPOINT`

**以下教程可能已过时，具体细节请参阅：[cloudharbor 在线部署文档](https://your-docs.example.com)**

<details>
<summary><b>👉 查看完整部署指南</b></summary>

### 📑 目录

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

## GitHub Actions 自动部署

使用 GitHub Actions 可在推送代码后自动部署应用。CloudHarbor 提供两种部署架构供选择。

### 部署架构选择

#### 🔄 一体化部署（推荐）

**前后端部署在同一个 Cloudflare Worker 上**

✨ **优势：**
- **同源部署** - 无 CORS 跨域问题，配置更简单
- **成本更低** - 页面导航请求免费，相比分离部署可节省 60%+ 成本
- **部署更简单** - 一次性部署前后端，无需管理多个服务
- **性能更好** - 前后端同处一个 Worker，响应速度更快

#### 🔀 分离部署

**后端部署到 Cloudflare Workers，前端部署到 Cloudflare Pages**

✨ **优势：**
- **管理灵活** - 独立部署，互不干扰
- **团队协作** - 前后端可由不同团队分别维护
- **扩展性强** - 前端可轻松切换到其他平台（如 Vercel）

---

### 配置 GitHub 仓库

#### 1️⃣ Fork 或克隆仓库

访问并 Fork 仓库：[https://github.com/ozuijoy/cloudharbor](https://github.com/ozuijoy/cloudharbor)

#### 2️⃣ 配置 GitHub Secrets

进入 GitHub 仓库设置：**Settings** → **Secrets and variables** → **Actions** → **New repository secret**

添加以下 Secrets：

| Secret 名称             | 是否必需 | 用途                                                                 |
| ----------------------- | -------- | -------------------------------------------------------------------- |
| `CLOUDFLARE_API_TOKEN`  | ✅       | Cloudflare API 令牌（需要 Workers、D1 和 Pages 权限）                |
| `CLOUDFLARE_ACCOUNT_ID` | ✅       | Cloudflare 账号 ID                                                   |
| `ENCRYPTION_SECRET`     | ❌       | 用于加密敏感数据的密钥（未提供时将自动生成）                         |
| `ACTIONS_VAR_TOKEN`     | ✅       | 部署控制面板所需的 GitHub Token（仅使用控制面板时需要，否则可跳过）  |

#### 3️⃣ 获取 Cloudflare API 令牌

**获取 API 令牌：**

1. 访问 [Cloudflare API Tokens](https://dash.cloudflare.com/profile/api-tokens)
2. 点击 **Create Token**
3. 选择 **Edit Cloudflare Workers** 模板
4. **添加额外权限**：
    - Account → **D1** → **Edit**
    - Account → **Cloudflare Pages** → **Edit**（如果使用分离部署）
5. 点击 **Continue to summary** → **Create Token**
6. **复制 Token** 并保存到 GitHub Secrets

![D1 Permission](./images/D1.png)

**获取 Account ID：**

1. 访问 [Cloudflare Dashboard](https://dash.cloudflare.com)
2. 在右侧栏找到 **Account ID**
3. 点击复制并保存到 GitHub Secrets

#### 4️⃣（可选）配置部署控制面板

如果希望通过可视化控制面板管理自动部署开关，需进行以下额外配置：

**创建 GitHub Personal Access Token：**

1. 访问 [GitHub Token Settings](https://github.com/settings/tokens)
2. 点击 **Generate new token** → **Generate new token (classic)**
3. 设置 Token 名称（例如 `CloudHarbor Deployment Control`）
4. 勾选权限：
    - ✅ **repo**（完整仓库访问权限）
    - ✅ **workflow**（工作流权限）
5. 点击 **Generate token**
6. 复制 Token 并保存为 Secret `ACTIONS_VAR_TOKEN`

**使用控制面板：**

1. 进入仓库的 **Actions** 选项卡
2. 在左侧工作流列表中点击 **🎛️ Deployment Control Panel**
3. 点击右侧的 **Run workflow** → **Run workflow**
4. 在弹窗中选择要启用/禁用的部署方式
5. 点击 **Run workflow** 应用配置
6. 更新开关状态后，控制面板会自动触发一次对应的部署工作流（是否实际执行部署取决于当前开关状态）

---

### 🔄 一体化部署教程（推荐）

#### 部署步骤

1️⃣ **配置 GitHub Secrets**（参考上方配置章节）

2️⃣ **触发部署工作流**

方式一：手动触发（推荐用于首次部署）

- 进入仓库 **Actions** 选项卡
- 点击左侧的 **Deploy SPA CF Workers[一體化部署]**
- 点击右侧的 **Run workflow** → 选择 `main` 分支 → **Run workflow**

方式二：自动触发

- 使用部署控制面板启用 **SPA Unified Auto Deploy**
- 之后向 `main` 分支的 `frontend/` 或 `backend/` 目录推送代码时将自动触发部署

> 注意：从 Actions 页面手动运行 **Deploy SPA CF Workers[一體化部署]** 时，**无论自动部署开关状态如何都会执行一次部署**。自动触发行为（push 或控制面板触发）仍由 `SPA_DEPLOY` 开关控制。

3️⃣ **等待部署完成**

部署过程约需 3–5 分钟，工作流会自动完成以下步骤：

- ✅ 构建前端静态资源
- ✅ 安装后端依赖
- ✅ 创建/校验 D1 数据库
- ✅ 初始化数据库表结构
- ✅ 设置加密密钥
- ✅ 部署到 Cloudflare Workers

4️⃣ **获取部署地址**

部署成功后，在 Actions 日志中会看到类似如下输出：

```
Published cloudharbor-spa (X.XX sec)
  https://cloudharbor-spa.your-account.workers.dev
```

CloudHarbor 已成功部署！访问上述 URL 即可使用。

#### 部署完成

**访问应用：** `https://cloudharbor-spa.your-account.workers.dev`

**部署后配置：**

1. 首次访问时数据库将自动初始化
2. 使用默认管理员账号登录：
    - 用户名：`admin`
    - 密码：`admin123`
3. **⚠️ 重要：请立即修改默认管理员密码！**
4. 在管理后台配置你的 S3 兼容存储服务
5. （可选）在 Cloudflare Dashboard 中绑定自定义域名

**优势回顾：**
- ✅ 前后端同源，无 CORS 跨域问题
- ✅ 页面导航请求免费，成本降低 60%+
- ✅ 一次性部署，管理简单

---

### 🔀 分离部署教程

如果选择分离部署，请按以下步骤操作：

#### 后端部署

1️⃣ **配置 GitHub Secrets**（参考上方配置章节）

2️⃣ **触发后端部署**

方式一：手动触发

- 进入仓库 **Actions** 选项卡
- 点击左侧的 **Deploy Backend CF Workers[Worker後端分離部署]**
- 点击 **Run workflow** → **Run workflow**

方式二：自动触发

- 使用部署控制面板启用 **Backend Separated Auto Deploy**
- 向 `backend/` 目录推送代码时将自动触发部署

3️⃣ **等待部署完成**

工作流会自动完成：

- ✅ 创建/校验 D1 数据库
- ✅ 初始化数据库表结构
- ✅ 设置加密密钥
- ✅ 将 Worker 部署到 Cloudflare

4️⃣ **记录后端 URL**

部署成功后，记下你的后端 Worker 地址：

`https://cloudharbor-backend.your-account.workers.dev`

**<span style="color:red">⚠️ 重要：请牢记你的后端域名，前端部署时会用到！</span>**

#### 前端部署

##### Cloudflare Pages

1️⃣ **触发前端部署**

方式一：手动触发

- 进入仓库 **Actions** 选项卡
- 点击左侧的 **Deploy Frontend CF Pages[Pages前端分離部署]**
- 点击 **Run workflow** → **Run workflow**

方式二：自动触发

- 使用部署控制面板启用 **Frontend Separated Auto Deploy**
- 向 `frontend/` 目录推送代码时将自动触发部署

> 注意：在 Actions 页面手动运行 **Backend** 或 **Frontend** 部署工作流时，**无论自动部署开关如何都会执行一次部署**。自动触发行为由 `BACKEND_DEPLOY` / `FRONTEND_DEPLOY` 开关控制。

2️⃣ **配置环境变量**

**必做步骤：前端部署完成后，必须手动配置后端地址！**

1. 登录 [Cloudflare Dashboard](https://dash.cloudflare.com/)
2. 进入 **Pages** → **cloudharbor-frontend**
3. 点击 **Settings** → **Environment variables**
4. 添加环境变量：
    - **Name**：`VITE_BACKEND_URL`
    - **Value**：你的后端 Worker 地址（例如 `https://cloudharbor-backend.your-account.workers.dev`）
    - **注意**：末尾不要带 `/`，建议使用自定义域名

**<span style="color:red">⚠️ 必须填写完整的后端域名，格式：https://xxxx.com</span>**

3️⃣ **重新部署前端**

**重要：配置完环境变量后，必须再次运行前端部署工作流！**

- 返回 GitHub Actions
- 再次手动触发 **Deploy Frontend CF Pages** 工作流
- 这一步是加载后端域名配置的必要操作

![Frontend Redeploy](./images/test-1.png)

4️⃣ **访问应用**

前端部署地址：`https://cloudharbor-frontend.pages.dev`

**<span style="color:red">⚠️ 请严格按照上述步骤操作，否则将无法正确加载后端域名！</span>**

##### Vercel（替代方案）

Vercel 部署步骤：

1. Fork 仓库后在 Vercel 中导入 GitHub 项目
2. 配置部署参数：

```
Framework Preset: Vite
Build Command: npm run build
Output Directory: dist
Install Command: npm install
```

3. 配置环境变量：
    - Name：`VITE_BACKEND_URL`
    - Value：你的后端 Worker 地址
4. 点击 **Deploy** 按钮完成部署

**☝️ Cloudflare Pages 与 Vercel 二选一即可**

**<span style="color:red">⚠️ 安全提示：系统初始化后请立即修改默认管理员密码（用户名：admin，密码：admin123）。</span>**

---

## 手动部署

CloudHarbor 支持两种手动部署方式：一体化部署（推荐）与分离部署。

### 🔄 一体化手动部署（推荐）

一体化部署将前后端部署在同一个 Cloudflare Worker 中，配置更简单且成本更低。

#### 第 1 步：克隆仓库

```bash
git clone https://github.com/ozuijoy/cloudharbor.git
cd CloudHarbor
```

#### 第 2 步：构建前端

```bash
cd frontend
npm install
npm run build
cd ..
```

**检查构建产物：** 确认 `frontend/dist` 目录存在且包含 `index.html`

#### 第 3 步：配置后端

```bash
cd backend
npm install
npx wrangler login
```

#### 第 4 步：创建 D1 数据库

```bash
npx wrangler d1 create cloudharbor-db
```

记下输出中的 `database_id`（例如 `xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx`）

#### 第 5 步：初始化数据库

```bash
npx wrangler d1 execute cloudharbor-db --file=./schema.sql
```

#### 第 6 步：配置 wrangler.spa.toml

编辑 `backend/wrangler.spa.toml` 文件，填入数据库 ID：

```toml
[[d1_databases]]
binding = "DB"
database_name = "cloudharbor-db"
database_id = "YOUR_DATABASE_ID"  # Replace with ID from Step 4
```

#### 第 7 步：部署到 Cloudflare Workers

```bash
npx wrangler deploy --config wrangler.spa.toml
```

部署成功后将看到应用地址：

```
Published cloudharbor-spa (X.XX sec)
  https://cloudharbor-spa.your-account.workers.dev
```

#### 部署完成！

**访问应用：** 打开上述地址即可使用 CloudHarbor

**部署后配置：**
1. 首次访问时数据库将自动初始化
2. 使用默认管理员账号登录（用户名：`admin`，密码：`admin123`）
3. **⚠️ 请立即修改默认管理员密码！**
4. 在管理后台配置 S3 兼容存储服务
5. （可选）在 Cloudflare Dashboard 中绑定自定义域名

**<span style="color:red">⚠️ 安全提示：系统初始化后请立即修改默认管理员密码。</span>**

---

### 🔀 分离手动部署

如果需要独立部署和管理前后端，可选择分离部署方式。

#### 后端手动部署

1. 克隆仓库

```bash
git clone https://github.com/ozuijoy/cloudharbor.git
cd CloudHarbor/backend
```

2. 安装依赖

   ```bash
   npm install
   ```

3. 登录 Cloudflare

   ```bash
   npx wrangler login
   ```

4. 创建 D1 数据库

   ```bash
   npx wrangler d1 create cloudharbor-db
   ```

   记下输出中的数据库 ID。

5. 修改 `wrangler.toml` 配置

   ```toml
   [[d1_databases]]
   binding = "DB"
   database_name = "cloudharbor-db"
   database_id = "YOUR_DATABASE_ID"
   ```

6. 部署 Worker

   ```bash
   npx wrangler deploy
   ```

   记下输出中的 URL，这就是你的后端 API 地址。

7. 初始化数据库（自动）：访问你的 Worker URL 触发自动初始化：

   ```
   https://cloudharbor-backend.your-username.workers.dev
   ```

**<span style="color:red">⚠️ 重要：请牢记你的后端域名，前端部署时会用到！</span>**

#### 前端手动部署

#### Cloudflare Pages

1. 准备前端代码

   ```bash
   cd CloudHarbor/frontend
   npm install
   ```

2. 配置环境变量：创建或修改 `.env.production` 文件：

   ```
   VITE_BACKEND_URL=https://cloudharbor-backend.your-username.workers.dev
   VITE_APP_ENV=production
   VITE_ENABLE_DEVTOOLS=false
   ```

3. 构建前端项目

   ```bash
   npm run build
   ```

   [构建时请注意！！](https://github.com/ozuijoy/cloudharbor/issues)

4. 部署到 Cloudflare Pages

   **方式 1**：通过 Wrangler CLI

   ```bash
   npx wrangler pages deploy dist --project-name=cloudharbor-frontend
   ```

   **方式 2**：通过 Cloudflare Dashboard

    1. 登录 [Cloudflare Dashboard](https://dash.cloudflare.com/)
    2. 选择 "Pages"
    3. 点击 "Create a project" → "Direct Upload"
    4. 上传 `dist` 目录中的文件
    5. 设置项目名称（例如 "cloudharbor-frontend"）
    6. 点击 "Save and Deploy"

#### Vercel

1. 准备前端代码

   ```bash
   cd CloudHarbor/frontend
   npm install
   ```

2. 安装并登录 Vercel CLI

   ```bash
   npm install -g vercel
   vercel login
   ```

3. 环境变量配置同 Cloudflare Pages
4. 构建并部署

   ```bash
   vercel --prod
   ```

   按提示完成项目配置即可。

---

## ClawCloud 部署 CloudHarbor 教程

#### 每月 10GB 免费流量，仅适合轻度使用

###### 第 1 步：

注册链接：[Claw Cloud](https://ap-northeast-1.run.claw.cloud/signin)（无 #AFF）

无需信用卡，只要 GitHub 账号注册满 180 天，每月即可获赠 $5 额度。

###### 第 2 步：

注册后在首页点击 APP Launchpad，再点击右上角 `create app`

![image.png](https://s2.loli.net/2025/04/21/soj5eWMhxTg1VFt.png)

###### 第 3 步：

先部署后端，如图所示（仅供参考）：
![image.png](https://s2.loli.net/2025/04/21/AHrMnuVyNhK6eUk.png)

后端数据存储配置在此处：
![image.png](https://s2.loli.net/2025/04/21/ANaoU5Y6cxPOVfw.png)

###### 第 4 步：

再部署前端，如图所示（仅供参考）：
![image.png](https://s2.loli.net/2025/04/21/kaT5Qu8ctovFdUp.png)

##### 部署完成即可使用，可按需配置自定义域名

</details>

<details>
<summary><b>👉 Docker 部署指南</b></summary>

### 📑 目录

- [Docker Command Line Deployment](#Docker-Command-Line-Deployment)
    - [Backend Docker Deployment](#Backend-Docker-Deployment)
    - [Frontend Docker Deployment](#Frontend-Docker-Deployment)
- [Docker Compose One-Click Deployment](#Docker-Compose-One-Click-Deployment)

---

## Docker 命令行部署

### 后端 Docker 部署

可使用官方 Docker 镜像快速部署 CloudHarbor 后端。

1. 创建数据存储目录

   ```bash
   mkdir -p sql_data
   ```

2. 运行后端容器

   ```bash
   docker run -d --name cloudharbor-backend \
     -p 8787:8787 \
     -v $(pwd)/sql_data:/data \
     -e ENCRYPTION_SECRET=your-encryption-key \
     -e NODE_ENV=production \
     ozuijoy/cloudharbor-backend:latest
   ```

   记下部署地址（例如 `http://your-server-ip:8787`），前端部署时会用到。

**<span style="color:red">⚠️ 安全提示：请务必自定义 ENCRYPTION_SECRET 并妥善保管，该密钥用于加密敏感数据。</span>**

### 前端 Docker 部署

前端使用 Nginx 提供服务，并在启动时配置后端 API 地址。

```bash
docker run -d --name cloudharbor-frontend \
  -p 80:80 \
  -e BACKEND_URL=http://your-server-ip:8787 \
  ozuijoy/cloudharbor-frontend:latest
```

**<span style="color:red">⚠️ 注意：BACKEND_URL 必须包含完整 URL (含协议头 http:// 或 https://)</span>**
**<span style="color:red">⚠️ 安全提醒：系统初始化后请立即修改默认管理员密码（用户名：admin，密码：admin123）。</span>**

### 更新 Docker 镜像

当项目发布新版本时，可按以下步骤更新 Docker 部署：

1. 拉取最新镜像

   ```bash
   docker pull ozuijoy/cloudharbor-backend:latest
   docker pull ozuijoy/cloudharbor-frontend:latest
   ```

2. 停止并删除旧容器

   ```bash
   docker stop cloudharbor-backend cloudharbor-frontend
   docker rm cloudharbor-backend cloudharbor-frontend
   ```

3. 使用与上方相同的命令启动新容器（保留数据目录与配置）

## Docker Compose 一键部署

使用 Docker Compose 可一键同时部署前后端服务，是最简单且推荐的方式。

1. 创建 `docker-compose.yml` 文件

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

2. 启动服务

```bash
docker-compose up -d
```

**<span style="color:red">⚠️ 安全提醒：系统初始化后请立即修改默认管理员密码（用户名：admin，密码：admin123）。</span>**

3. 访问服务

前端：`http://your-server-ip:80`
后端：`http://your-server-ip:8787`

### Docker Compose 更新

需要升级到新版本时：

1. 拉取最新镜像

   ```bash
   docker-compose pull
   ```

2. 使用新镜像重建容器（保留数据卷）

   ```bash
   docker-compose up -d --force-recreate
   ```

**<span style="color:orange">💡 提示：如涉及配置变更，可能需要先备份数据并修改 docker-compose.yml 文件</span>**

### Nginx 反向代理示例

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

**<span style="color:red">⚠️ 安全提示：建议配置 HTTPS 与反向代理（如 Nginx）以提升安全性。</span>**

</details>

<details>
<summary><b>👉 S3 跨域（CORS）配置指南</b></summary>

## R2 API 获取与跨域配置

1. 登录 Cloudflare Dashboard
2. 点击 R2 Storage 并创建一个存储桶。
3. 创建 API 令牌
   ![R2api](./images/R2/R2-api.png)
   ![R2rw](./images/R2/R2-rw.png)

4. 创建完成后保存所有信息，后续会用到
5. 配置跨域规则：点击对应存储桶，进入 Settings，按如下内容编辑 CORS 策略：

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

## B2 API 获取与跨域配置

1. 如还没有 B2 账号，请先[注册](https://www.backblaze.com/sign-up/cloud-storage?referrer=getstarted)，然后创建存储桶。
   ![B2賬號註冊](./images/B2/B2-1.png)
2. 在左侧栏点击 Application Key，点击 Create Key，并按图示操作。
   ![B2key](./images/B2/B2-2.png)
3. 配置 B2 跨域；B2 的跨域配置较为复杂，请注意
   ![B2cors](./images/B2/B2-3.png)
4. 可以先尝试选项 1 或 2，然后到上传页面测试是否能上传。如果 F12 控制台出现跨域错误，请改用选项 3。如需一劳永逸，直接采用选项 3 即可。

   ![B21](./images/B2/B2-4.png)

关于选项 3 的配置，由于控制台无法直接设置，需要[下载 B2 CLI 工具](https://www.backblaze.com/docs/cloud-storage-command-line-tools)手动配置。更多详情可参考："https://docs.cloudreve.org/zh/usage/storage/b2"。

下载后，在对应下载目录的 CMD 中输入以下命令：

```txt
b2-windows.exe account authorize   //Log in to your account, following prompts to enter your keyID and applicationKey
b2-windows.exe bucket get <bucketName> //You can execute to get bucket information, replace <bucketName> with your bucket name
```

Windows 下请使用 `.\b2-windows.exe xxx`，
Python CLI 用法类似：

```cmd
b2-windows.exe bucket update <bucketName> allPrivate --cors-rules "[{\"corsRuleName\":\"CloudHarbor\",\"allowedOrigins\":[\"*\"],\"allowedHeaders\":[\"*\"],\"allowedOperations\":[\"b2_upload_file\",\"b2_download_file_by_name\",\"b2_download_file_by_id\",\"s3_head\",\"s3_get\",\"s3_put\",\"s3_post\",\"s3_delete\"],\"exposeHeaders\":[\"Etag\",\"content-length\",\"content-type\",\"x-bz-content-sha1\"],\"maxAgeSeconds\":3600}]"
```

将 `<bucketName>` 替换为你的存储桶名称。跨域允许列表中的 `allowedOrigins` 可按需配置，此处为允许全部来源。

5. 跨域配置完成

## MinIO API 接入与跨域配置

1. **部署 MinIO 服务**

   可使用以下 Docker Compose 配置（参考）快速部署 MinIO：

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

   运行 `docker-compose up -d` 启动服务。

2. **配置反向代理（参考）**

   为确保 MinIO 正常运行（尤其是文件预览功能），请正确配置反向代理。推荐的 OpenResty/Nginx 配置如下：

   **MinIO S3 API 反向代理（minio.example.com）**：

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

   **MinIO 控制台反向代理（console.example.com）**：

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

3. **访问控制台创建存储桶与访问密钥**

   详细配置请参阅官方文档：  
   https://min.io/docs/minio/container/index.html  
   中文文档：https://min-io.cn/docs/minio/container/index.html

   ![minio-1](./images/minio-1.png)

4. **附加配置（可选）**

   允许的来源（Allowed origins）必须包含你的前端域名。  
   ![minio-2](./images/minio-2.png)

5. **在 CloudHarbor 中配置 MinIO**

    - 登录 CloudHarbor 管理后台
    - 进入「S3 Storage Settings」→「Add Storage Configuration」
    - 服务商选择「Other S3-compatible service」
    - 填写以下信息：
        - Name：自定义名称
        - Endpoint URL：MinIO 服务地址（例如 `https://minio.example.com`）
        - Bucket Name：预先创建的存储桶名称
        - Access Key ID：你的 Access Key
        - Secret Key：你的 Secret Key
        - Region：留空
        - Path-Style Access：必须开启！
    - 点击「Test Connection」验证连接
    - 保存配置

6. **常见问题排查**

    - **注意**：如果启用了 Cloudflare CDN，可能需要添加 `proxy_set_header Accept-Encoding "identity"`，并留意缓存问题；建议仅开启 DNS 解析。
    - **403 错误**：确认反向代理配置中包含 `proxy_cache off` 和 `proxy_buffering off`
    - **预览异常**：检查 `MINIO_SERVER_URL` 与 `MINIO_BROWSER_REDIRECT_URL` 是否配置正确
    - **上传失败**：检查 CORS 设置，允许来源必须包含前端域名
    - **控制台无法访问**：检查 WebSocket 配置，尤其是 `Connection "upgrade"`

## 更多 S3 相关配置即将补充......

</details>

<details>
<summary><b>👉 WebDAV 配置指南</b></summary>

## WebDAV 配置与使用指南

CloudHarbor 提供简洁的 WebDAV 协议支持，可将存储空间挂载为网络磁盘，方便直接在文件管理器中访问和管理文件。

### WebDAV 服务基本信息

- **WebDAV 基础地址**：`https://your-backend-domain/dav`
- **支持的认证方式**：
    - Basic 认证（用户名 + 密码）
- **支持的权限类型**：
    - 管理员账号 - 拥有完整操作权限
    - API 密钥 - 需要开启挂载权限（`mount_permission`）

### 权限配置

#### 1. 管理员账号访问

直接使用管理员账号和密码访问 WebDAV 服务：

- **用户名**：管理员用户名
- **密码**：管理员密码

#### 2. API 密钥访问（推荐）

为了更安全地访问，建议创建专用 API 密钥：

1. 登录管理后台
2. 进入「API Key Management」
3. 创建新的 API 密钥，**务必开启「Mount Permission」**
4. 使用方式：
    - **用户名**：API 密钥值
    - **密码**：与用户名相同的 API 密钥值

### NGINX 反向代理配置

如果使用 NGINX 作为反向代理，需添加以下 WebDAV 专用配置以确保所有 WebDAV 方法正常工作：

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

### 常见问题与解决方法

1. **连接问题**：

    - 确认 WebDAV 地址格式正确
    - 验证认证凭据是否有效
    - 检查 API 密钥是否具备挂载权限

2. **权限错误**：

    - 确认账号拥有所需权限
    - 管理员账号应拥有完整权限
    - API 密钥必须明确开启挂载权限

3. **⚠️⚠️ WebDAV 上传问题**：

    - 通过 Workers 部署的 WebDAV 上传大小可能受 CF CDN 限制（约 100MB），超出时会返回 413 错误。
    - Docker 部署只需正确配置 Nginx 代理，任意上传模式均可正常使用。

</details>

## 🔧 技术栈

### 前端

- **框架**：Vue.js 3 + Vite
- **样式**：TailwindCSS
- **编辑器**：Vditor
- **国际化**：Vue-i18n
- **图表**：Chart.js + Vue-chartjs

### 后端

- **运行时**：Cloudflare Workers
- **框架**：Hono
- **数据库**：Cloudflare D1 (SQLite)
- **存储**：多种 S3 兼容服务（支持 R2、B2、AWS S3）
- **认证**：JWT 令牌 + API 密钥

## 💻 开发指南

### API 文档

[API 文档](Api-doc.md)

[服务端直传文件 API 文档](Api-s3_direct.md) - 服务端直传文件接口详细说明

### 本地开发环境搭建

1. **克隆项目仓库**

   ```bash
   git clone https://github.com/ozuijoy/cloudharbor.git
   cd cloudharbor
   ```

2. **配置后端**

   ```bash
   cd backend
   npm install
   # Initialize D1 database
   wrangler d1 create cloudharbor-db
   wrangler d1 execute cloudharbor-db --file=./schema.sql
   ```

3. **配置前端**

   ```bash
   cd frontend
   npm install
   ```

4. **配置环境变量**

    - 在 `backend` 目录创建 `wrangler.toml` 文件，设置后端开发环境变量
    - 在 `frontend` 目录配置 `.env.development` 文件，设置前端环境变量

5. **启动开发服务器**

   ```bash
   # Backend
   cd backend
   npm run dev

   # Frontend (in another terminal)
   cd frontend
   npm run dev
   ```

### 项目结构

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

### 自定义 Docker 构建

如需自定义 Docker 镜像或在开发期间调试，可按以下步骤手动构建：

1. **构建后端镜像**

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

2. **构建前端镜像**

   ```bash
   # Execute in the project root directory
   docker build -t cloudharbor-frontend:custom -f docker/frontend/Dockerfile .

   # Run the custom built image
   docker run -d --name cloudharbor-frontend \
     -p 80:80 \
     -e BACKEND_URL=http://localhost:8787 \
     cloudharbor-frontend:custom
   ```

3. **开发环境 Docker Compose**

   创建 `docker-compose.dev.yml` 文件：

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

   启动开发环境：

   ```bash
   docker-compose -f docker-compose.yml up --build
   ```

## 📄 开源协议

Apache License 2.0

本项目采用 Apache License 2.0 协议开源，详见 [LICENSE](LICENSE) 文件。

## ❤️ 贡献者
- **贡献者**：感谢以下贡献者对本项目的无私奉献！

  [![Contributors](https://contrib.rocks/image?repo=ozuijoy/cloudharbor)](https://github.com/ozuijoy/cloudharbor/graphs/contributors)

**如果你觉得这个项目不错，欢迎点个免费的 Star ✨✨，非常感谢！**
