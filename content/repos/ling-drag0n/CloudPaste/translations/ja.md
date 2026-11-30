# CloudPaste 📋

<div align="center">
    <p>
    <a href="README_CN.md">中文</a> | <a href="README.md">English</a> |
    <a href="https://www.readme-i18n.com/ling-drag0n/CloudPaste?lang=es">Español</a> |
    <a href="https://www.readme-i18n.com/ling-drag0n/CloudPaste?lang=fr">français</a> |
    <a href="https://www.readme-i18n.com/ling-drag0n/CloudPaste?lang=ja">日本語</a>
    </p>
    <img width="100" height="100" src="https://img.icons8.com/dusk/100/paste.png" alt="paste"/>
    <h3>🌩️ サーバーレスのファイル管理・Markdown 共有ツール。マルチストレージ集約、30 種類以上のファイル形式のオンラインプレビュー、WebDAV マウントに対応</h3>
</div>

<div align="center">
    <a href="https://deepwiki.com/ling-drag0n/CloudPaste"><img src="https://deepwiki.com/badge.svg" alt="Ask DeepWiki"></a>
    <a href="./LICENSE"><img src="https://img.shields.io/badge/license-Apache%202.0-blue.svg" alt="License"></a>
    <a href="https://github.com/ling-drag0n/CloudPaste/stargazers"><img src="https://img.shields.io/github/stars/ling-drag0n/CloudPaste.svg" alt="GitHub Stars"></a>
    <a href="https://www.cloudflare.com/"><img src="https://img.shields.io/badge/Powered%20by-Cloudflare-F38020?logo=cloudflare" alt="Powered by Cloudflare"></a>
    <a href="https://hub.docker.com/r/dragon730/cloudpaste-backend"><img src="https://img.shields.io/docker/pulls/dragon730/cloudpaste-backend.svg" alt="Docker Pulls"></a>
</div>

<p align="center">
  <a href="#-showcase">📸 ショーケース</a> •
  <a href="#-features">✨ 機能</a> •
  <a href="#-deployment-guide">🚀 デプロイガイド</a> •
  <a href="#-tech-stack">🔧 技術スタック</a> •
  <a href="#-development">💻 開発</a> •
  <a href="#-license">📄 ライセンス</a>
</p>

## 📸 ショーケース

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

## ✨ 主な機能

### Cloudflare ネイティブアーキテクチャ

- **エッジコンピューティング**：Cloudflare Workers、WorkFlow、D1 データベースをベースに、世界 300 以上のノードで近接レスポンスを実現
- **ゼロメンテナンス**：サーバー管理不要、自動スケーリング、リクエストごとの従量課金
- **統合デプロイ**：フロントエンドとバックエンドを同一 Worker にパッケージ化し、手間と時間を節約
- **分離デプロイ**：オプションでフロントエンドとバックエンドを分離でき、個人のニーズに合わせて柔軟に対応

### マルチストレージ対応

- **S3 互換**：Cloudflare R2、Backblaze B2、AWS S3、Alibaba Cloud OSS、Tencent Cloud COS、MinIO など
- **クラウドストレージ統合**：WebDAV、OneDrive、Google Drive、Telegram、Discord Bot、HuggingFace Database、GitHub API/Releases（読み取り専用）など
- **ローカルストレージ**：Docker デプロイではローカルファイルシステムをサポート
- **スマートアップロード**：フロントエンドの署名付きダイレクトアップロード + ストリーミングアップロード + チャンク分割レジュームアップロードに対応し、リアルタイム進捗表示で CF の制限を最小化
- **ファイルプレビュー**：30 種類以上の形式（画像、動画、音声、PDF、Office、コード、電子書籍など）の直接プレビューに対応。その他は外部 IFrame 埋め込み [KKFileview](https://github.com/kekingcn/kkFileView) でプレビュー可能
- **スケジュールタスク**：アップロードセッションのクリーンアップ、ストレージ同期、検索インデックス再構築などの自動化タスクをサポート
- **統合管理**：複数ストレージのビジュアル設定、デフォルトストレージソースの柔軟な切り替え

### 高機能 Markdown エディター

- **Vditor 統合**：GitHub スタイルの Markdown、数式、フローチャート、マインドマップをサポート
- **リアルタイムプレビュー**：WYSIWYG 編集体験
- **マルチフォーマットエクスポート**：PDF、HTML、PNG、Word へワンクリックでエクスポート
- **安全な共有**：パスワード保護、有効期限、アクセス回数制限
- **Raw ダイレクトリンク**：GitHub Raw と同様に、設定ファイルのホスティングに最適

### WebDAV プロトコル対応

- **標準プロトコル**：任意の WebDAV クライアントでネットワークドライブとしてマウント可能
- **完全な操作**：ディレクトリ作成、ファイルアップロード、削除、名前変更、移動
- **権限管理**：API キー認証、きめ細かなアクセス制御
- **キャッシュ最適化**：TTL を設定可能で、アップストリームへのリクエストを削減

### 柔軟な権限管理

- **API キー**：特定のストレージパスに紐付けたマルチ権限の読み書きキーを作成可能
- **時間制御**：カスタム有効期間、自動失効および手動失効
- **JWT 認証**：安全な管理者認証システム
- **PWA 対応**：デスクトップアプリとしてインストールでき、オフラインでも利用可能

### 多様なデプロイ方法

- **自動デプロイ**：GitHub Actions によるワンクリックデプロイ、自動トリガー対応
- **手動デプロイ**：Wrangler CLI によるデプロイ、柔軟で制御しやすい
- **Docker デプロイ**：フロントエンド・バックエンドイメージ + Docker Compose ワンクリック起動
- **マルチプラットフォーム**：Cloudflare、Vercel、ClawCloud、HuggingFace などに対応

## 🚀 デプロイガイド

### 前提条件

デプロイを開始する前に、以下が準備できていることを確認してください：

- [ ] [Cloudflare](https://dash.cloudflare.com) アカウント（必須）
- [ ] R2 を使用する場合：**Cloudflare R2** サービスを有効化しバケットを作成（支払い方法の登録が必要）
- [ ] Vercel を使用する場合：[Vercel](https://vercel.com) アカウントを登録
- [ ] その他の S3 ストレージサービスの設定情報：
    - `S3_ACCESS_KEY_ID`
    - `S3_SECRET_ACCESS_KEY`
    - `S3_BUCKET_NAME`
    - `S3_ENDPOINT`

**以下のチュートリアルは内容が古い場合があります。詳細は [Cloudpaste オンラインデプロイドキュメント](https://doc.cloudpaste.qzz.io) を参照してください**

<details>
<summary><b>👉 完全なデプロイガイドを表示</b></summary>

### 📑 目次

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

## Action 自動デプロイ

GitHub Actions を使うと、コードのプッシュ後にアプリケーションを自動デプロイできます。CloudPaste では 2 つのデプロイアーキテクチャから選択できます。

### デプロイアーキテクチャの選択

#### 🔄 統合デプロイ（推奨）

**フロントエンドとバックエンドを同じ Cloudflare Worker にデプロイ**

✨ **メリット：**
- **同一オリジン（Same Origin）** - CORS の問題がなく、設定がシンプル
- **低コスト** - ナビゲーションリクエストが無料で、分離デプロイと比べて 60% 以上コストを削減
- **シンプルなデプロイ** - フロントエンドとバックエンドを一度にデプロイでき、複数サービスの管理が不要
- **高パフォーマンス** - フロントエンドとバックエンドが同じ Worker 上にあるため応答が高速

#### 🔀 分離デプロイ

**バックエンドを Cloudflare Workers に、フロントエンドを Cloudflare Pages にデプロイ**

✨ **メリット：**
- **柔軟な管理** - 独立してデプロイでき、相互に干渉しない
- **チーム協業** - フロントエンドとバックエンドを別々のチームで保守可能
- **拡張性** - フロントエンドを他のプラットフォーム（例：Vercel）へ簡単に切り替え可能

---

### GitHub リポジトリの設定

#### 1️⃣ リポジトリのフォークまたはクローン

リポジトリにアクセスしてフォークします：[https://github.com/ling-drag0n/CloudPaste](https://github.com/ling-drag0n/CloudPaste)

#### 2️⃣ GitHub Secrets の設定

GitHub リポジトリの設定へ移動：**Settings** → **Secrets and variables** → **Actions** → **New repository secret**

以下の Secrets を追加します：

| Secret 名               | 必須     | 用途                                                                               |
| ----------------------- | -------- | ------------------------------------------------------------------------------------- |
| `CLOUDFLARE_API_TOKEN`  | ✅       | Cloudflare API トークン（Workers、D1、Pages の権限が必要）                                      |
| `CLOUDFLARE_ACCOUNT_ID` | ✅       | Cloudflare アカウント ID                                                                                   |
| `ENCRYPTION_SECRET`     | ❌       | 機密データ暗号化用キー（未指定の場合は自動生成）                              |
| `ACTIONS_VAR_TOKEN`     | ✅       | デプロイコントロールパネル用 GitHub トークン（コントロールパネル使用時のみ必須、使わない場合はスキップ） |

#### 3️⃣ Cloudflare API トークンの取得

**API トークンの取得：**

1. [Cloudflare API Tokens](https://dash.cloudflare.com/profile/api-tokens) にアクセス
2. **Create Token** をクリック
3. **Edit Cloudflare Workers** テンプレートを選択
4. **追加の権限を付与**：
    - Account → **D1** → **Edit**
    - Account → **Cloudflare Pages** → **Edit**（分離デプロイを使用する場合）
5. **Continue to summary** → **Create Token** をクリック
6. **トークンをコピー**し、GitHub Secrets に保存

![D1 Permission](./images/D1.png)

**Account ID の取得：**

1. [Cloudflare Dashboard](https://dash.cloudflare.com) にアクセス
2. 右側サイドバーで **Account ID** を確認
3. クリックしてコピーし、GitHub Secrets に保存

#### 4️⃣（任意）デプロイコントロールパネルの設定

ビジュアルコントロールパネルで自動デプロイスイッチを管理したい場合は、追加設定が必要です：

**GitHub Personal Access Token の作成：**

1. [GitHub Token Settings](https://github.com/settings/tokens) にアクセス
2. **Generate new token** → **Generate new token (classic)** をクリック
3. トークン名を設定（例：`CloudPaste Deployment Control`）
4. 権限を選択：
    - ✅ **repo**（リポジトリへのフルアクセス）
    - ✅ **workflow**（ワークフロー権限）
5. **Generate token** をクリック
6. トークンをコピーし、Secret `ACTIONS_VAR_TOKEN` として保存

**コントロールパネルの使い方：**

1. リポジトリの **Actions** タブへ移動
2. 左側のワークフロー一覧で **🎛️ Deployment Control Panel** をクリック
3. 右側の **Run workflow** → **Run workflow** をクリック
4. ポップアップで有効化／無効化するデプロイ方式を選択
5. **Run workflow** をクリックして設定を反映
6. スイッチ状態の更新後、コントロールパネルが対応するデプロイワークフローを自動で 1 回トリガーします（実際にデプロイされるかどうかは現在のスイッチ状態で決まります）

---

### 🔄 統合デプロイチュートリアル（推奨）

#### デプロイ手順

1️⃣ **GitHub Secrets を設定**（上記の設定セクションを参照）

2️⃣ **デプロイワークフローをトリガー**

方法 1：手動トリガー（初回デプロイに推奨）

- リポジトリの **Actions** タブへ移動
- 左側の **Deploy SPA CF Workers[一体化部署]** をクリック
- 右側の **Run workflow** をクリック → `main` ブランチを選択 → **Run workflow**

方法 2：自動トリガー

- デプロイコントロールパネルで **SPA Unified Auto Deploy** を有効化
- 以降、`main` ブランチの `frontend/` または `backend/` ディレクトリにコードをプッシュすると自動的にデプロイがトリガーされます

> 注記：Actions ページから **Deploy SPA CF Workers[一体化部署]** を手動実行した場合、**自動デプロイスイッチの状態にかかわらず必ず 1 回デプロイされます**。自動動作（プッシュまたはコントロールパネルによるトリガー）は引き続き `SPA_DEPLOY` スイッチで制御されます。

3️⃣ **デプロイ完了まで待機**

デプロイ処理には約 3〜5 分かかります。ワークフローは次の手順を自動的に実行します：

- ✅ フロントエンド静的アセットのビルド
- ✅ バックエンド依存関係のインストール
- ✅ D1 データベースの作成／検証
- ✅ データベーススキーマの初期化
- ✅ 暗号化シークレットの設定
- ✅ Cloudflare Workers へのデプロイ

4️⃣ **デプロイ URL の取得**

デプロイが成功すると、Actions ログに次のような出力が表示されます：

```
Published cloudpaste-spa (X.XX sec)
  https://cloudpaste-spa.your-account.workers.dev
```

CloudPaste のデプロイが完了しました！上記の URL にアクセスして利用できます。

#### デプロイ完了

**アプリにアクセス：** `https://cloudpaste-spa.your-account.workers.dev`

**デプロイ後の設定：**

1. 初回アクセス時にデータベースが自動的に初期化されます
2. デフォルトの管理者アカウントでログインします：
    - ユーザー名：`admin`
    - パスワード：`admin123`
3. **⚠️ 重要：直ちにデフォルトの管理者パスワードを変更してください！**
4. 管理パネルで S3 互換ストレージサービスを設定
5. （任意）Cloudflare Dashboard でカスタムドメインを紐付け

**メリットまとめ：**
- ✅ フロントエンドとバックエンドが同一オリジンで CORS 問題なし
- ✅ ナビゲーションリクエストが無料でコストを 60% 以上削減
- ✅ 一括デプロイで管理がシンプル

---

### 🔀 分離デプロイチュートリアル

分離デプロイを選択する場合は、次の手順に従ってください：

#### バックエンドデプロイ

1️⃣ **GitHub Secrets を設定**（上記の設定セクションを参照）

2️⃣ **バックエンドデプロイをトリガー**

方法 1：手動トリガー

- リポジトリの **Actions** タブへ移動
- 左側の **Deploy Backend CF Workers[Worker后端分离部署]** をクリック
- **Run workflow** → **Run workflow** をクリック

方法 2：自動トリガー

- デプロイコントロールパネルで **Backend Separated Auto Deploy** を有効化
- `backend/` ディレクトリのコードをプッシュすると自動的にデプロイがトリガーされます

3️⃣ **デプロイ完了まで待機**

ワークフローが以下を自動で完了します：

- ✅ D1 データベースの作成／検証
- ✅ データベーススキーマの初期化
- ✅ 暗号化シークレットの設定
- ✅ Cloudflare への Worker デプロイ

4️⃣ **バックエンド URL を控える**

デプロイ成功後、バックエンド Worker の URL を控えておきます：
`https://cloudpaste-backend.your-account.workers.dev`

**<span style="color:red">⚠️ 重要：バックエンドのドメインを控えておいてください。フロントエンドのデプロイ時に必要になります！</span>**

#### フロントエンドデプロイ

##### Cloudflare Pages

1️⃣ **フロントエンドデプロイをトリガー**

方法 1：手動トリガー

- リポジトリの **Actions** タブへ移動
- 左側の **Deploy Frontend CF Pages[Pages前端分离部署]** をクリック
- **Run workflow** → **Run workflow** をクリック

方法 2：自動トリガー

- デプロイコントロールパネルで **Frontend Separated Auto Deploy** を有効化
- `frontend/` ディレクトリのコードをプッシュすると自動的にデプロイがトリガーされます

> 注記：Actions ページから **Backend** または **Frontend** のデプロイワークフローを手動実行した場合、**自動デプロイスイッチにかかわらず必ず 1 回デプロイされます**。自動動作は `BACKEND_DEPLOY` / `FRONTEND_DEPLOY` スイッチで制御されます。

2️⃣ **環境変数の設定**

**必須手順：フロントエンドのデプロイ後、手動でバックエンドアドレスを設定する必要があります！**

1. [Cloudflare Dashboard](https://dash.cloudflare.com/) にログイン
2. **Pages** → **cloudpaste-frontend** へ移動
3. **Settings** → **Environment variables** をクリック
4. 環境変数を追加：
    - **Name**: `VITE_BACKEND_URL`
    - **Value**: バックエンド Worker の URL（例：`https://cloudpaste-backend.your-account.workers.dev`）
    - **注記**：末尾の `/` は不要、カスタムドメイン推奨

**<span style="color:red">⚠️ 完全なバックエンドドメインを入力してください（形式：https://xxxx.com）</span>**

3️⃣ **フロントエンドの再デプロイ**

**重要：環境変数を設定した後、必ずフロントエンドワークフローを再実行してください！**

- GitHub Actions に戻る
- **Deploy Frontend CF Pages** ワークフローを再度手動トリガー
- これはバックエンドドメイン設定を読み込むために必須です

![Frontend Redeploy](./images/test-1.png)

4️⃣ **アプリケーションへアクセス**

フロントエンドデプロイ URL：`https://cloudpaste-frontend.pages.dev`

**<span style="color:red">⚠️ 手順を厳密に守ってください。そうしないとバックエンドドメインの読み込みに失敗します！</span>**

##### Vercel（代替手段）

Vercel デプロイ手順：

1. フォーク後、Vercel に GitHub プロジェクトをインポート
2. デプロイパラメータを設定：

```
Framework Preset: Vite
Build Command: npm run build
Output Directory: dist
Install Command: npm install
```

3. 環境変数を設定：
    - Name: `VITE_BACKEND_URL`
    - Value: バックエンド Worker の URL
4. **Deploy** ボタンをクリックしてデプロイ

**☝️ Cloudflare Pages または Vercel のいずれかを選択してください**

**<span style="color:red">⚠️ セキュリティ通知：システム初期化後、直ちにデフォルトの管理者パスワード（ユーザー名：admin、パスワード：admin123）を変更してください。</span>**

---

## 手動デプロイ

CloudPaste は統合デプロイ（推奨）と分離デプロイの 2 つの手動デプロイ方法に対応しています。

### 🔄 統合手動デプロイ（推奨）

統合デプロイではフロントエンドとバックエンドの両方を同じ Cloudflare Worker にデプロイするため、設定が簡単でコストも抑えられます。

#### ステップ 1：リポジトリをクローン

```bash
git clone https://github.com/ling-drag0n/CloudPaste.git
cd CloudPaste
```

#### ステップ 2：フロントエンドをビルド

```bash
cd frontend
npm install
npm run build
cd ..
```

**ビルド出力を確認：** `frontend/dist` ディレクトリが存在し、`index.html` が含まれていることを確認

#### ステップ 3：バックエンドを設定

```bash
cd backend
npm install
npx wrangler login
```

#### ステップ 4：D1 データベースを作成

```bash
npx wrangler d1 create cloudpaste-db
```

出力にある `database_id` を控えます（例：`xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx`）

#### ステップ 5：データベースを初期化

```bash
npx wrangler d1 execute cloudpaste-db --file=./schema.sql
```

#### ステップ 6：`wrangler.spa.toml` を設定

`backend/wrangler.spa.toml` ファイルを編集し、データベース ID を変更します：

```toml
[[d1_databases]]
binding = "DB"
database_name = "cloudpaste-db"
database_id = "YOUR_DATABASE_ID"  # Replace with ID from Step 4
```

#### ステップ 7：Cloudflare Workers へデプロイ

```bash
npx wrangler deploy --config wrangler.spa.toml
```

デプロイ成功後、アプリケーションの URL が表示されます：

```
Published cloudpaste-spa (X.XX sec)
  https://cloudpaste-spa.your-account.workers.dev
```

#### デプロイ完了！

**アプリにアクセス：** 上記の URL を開いて CloudPaste を利用します

**デプロイ後の設定：**
1. 初回アクセス時にデータベースが自動的に初期化されます
2. デフォルトの管理者アカウントでログイン（ユーザー名：`admin`、パスワード：`admin123`）
3. **⚠️ 直ちにデフォルトの管理者パスワードを変更してください！**
4. 管理パネルで S3 互換ストレージサービスを設定
5. （任意）Cloudflare Dashboard でカスタムドメインを紐付け

**<span style="color:red">⚠️ セキュリティ通知：システム初期化後、直ちにデフォルトの管理者パスワードを変更してください。</span>**

---

### 🔀 分離手動デプロイ

フロントエンドとバックエンドを独立してデプロイ・管理したい場合は、分離デプロイ方法を選択できます。

#### バックエンド手動デプロイ

1. リポジトリをクローン

```bash
git clone https://github.com/ling-drag0n/CloudPaste.git
cd CloudPaste/backend
```

2. 依存関係をインストール

   ```bash
   npm install
   ```

3. Cloudflare にログイン

   ```bash
   npx wrangler login
   ```

4. D1 データベースを作成

   ```bash
   npx wrangler d1 create cloudpaste-db
   ```

   出力からデータベース ID を控えます。

5. `wrangler.toml` の設定を変更

   ```toml
   [[d1_databases]]
   binding = "DB"
   database_name = "cloudpaste-db"
   database_id = "YOUR_DATABASE_ID"
   ```

6. Worker をデプロイ

   ```bash
   npx wrangler deploy
   ```

   出力の URL を控えます；これがバックエンド API アドレスです。

7. データベースを初期化（自動）
   Worker の URL にアクセスして初期化をトリガーします：

   ```
   https://cloudpaste-backend.your-username.workers.dev
   ```

**<span style="color:red">⚠️ 重要：バックエンドのドメインを控えておいてください。フロントエンドのデプロイ時に必要になります！</span>**

#### フロントエンド手動デプロイ

#### Cloudflare Pages

1. フロントエンドコードを準備

   ```bash
   cd CloudPaste/frontend
   npm install
   ```

2. 環境変数を設定
   `.env.production` ファイルを作成または編集します：

   ```
   VITE_BACKEND_URL=https://cloudpaste-backend.your-username.workers.dev
   VITE_APP_ENV=production
   VITE_ENABLE_DEVTOOLS=false
   ```

3. フロントエンドプロジェクトをビルド

   ```bash
   npm run build
   ```

   [ビルド時の注意点！！](https://github.com/ling-drag0n/CloudPaste/issues/6#issuecomment-2818746354)

4. Cloudflare Pages へデプロイ

   **方法 1**：Wrangler CLI 経由

   ```bash
   npx wrangler pages deploy dist --project-name=cloudpaste-frontend
   ```

   **方法 2**：Cloudflare Dashboard 経由

    1. [Cloudflare Dashboard](https://dash.cloudflare.com/) にログイン
    2. 「Pages」を選択
    3. 「Create a project」→「Direct Upload」をクリック
    4. `dist` ディレクトリ内のファイルをアップロード
    5. プロジェクト名を設定（例：「cloudpaste-frontend」）
    6. 「Save and Deploy」をクリック

#### Vercel

1. フロントエンドコードを準備

   ```bash
   cd CloudPaste/frontend
   npm install
   ```

2. Vercel CLI をインストールしてログイン

   ```bash
   npm install -g vercel
   vercel login
   ```

3. 環境変数を設定（Cloudflare Pages と同じ）
4. ビルドしてデプロイ

   ```bash
   vercel --prod
   ```

   プロンプトに従ってプロジェクトを設定します。

---

## ClawCloud CloudPaste デプロイチュートリアル

#### 月間 10GB の無料トラフィック、ライトユース向け

###### ステップ 1：

登録リンク：[Claw Cloud](https://ap-northeast-1.run.claw.cloud/signin)（#AFF なし）
クレジットカード不要。GitHub の登録日から 180 日以上経過していれば、毎月 $5 のクレジットが付与されます。

###### ステップ 2：

登録後、トップページの APP Launchpad をクリックし、右上の create app をクリックします

![image.png](https://s2.loli.net/2025/04/21/soj5eWMhxTg1VFt.png)

###### ステップ 3：

まず図のようにバックエンドをデプロイします（参考用）：
![image.png](https://s2.loli.net/2025/04/21/AHrMnuVyNhK6eUk.png)

バックエンドのデータストレージはこちらです：
![image.png](https://s2.loli.net/2025/04/21/ANaoU5Y6cxPOVfw.png)

###### ステップ 4：

次に図のようにフロントエンドをデプロイします（参考用）：
![image.png](https://s2.loli.net/2025/04/21/kaT5Qu8ctovFdUp.png)

##### デプロイ完了後すぐ利用でき、必要に応じてカスタムドメイン名も設定可能です

</details>

<details>
<summary><b>👉 Docker デプロイガイド</b></summary>

### 📑 目次

- [Docker Command Line Deployment](#Docker-Command-Line-Deployment)
    - [Backend Docker Deployment](#Backend-Docker-Deployment)
    - [Frontend Docker Deployment](#Frontend-Docker-Deployment)
- [Docker Compose One-Click Deployment](#Docker-Compose-One-Click-Deployment)

---

## Docker コマンドラインデプロイ

### バックエンド Docker デプロイ

CloudPaste バックエンドは公式 Docker イメージを使って迅速にデプロイできます。

1. データ保存ディレクトリを作成

   ```bash
   mkdir -p sql_data
   ```

2. バックエンドコンテナを実行

   ```bash
   docker run -d --name cloudpaste-backend \
     -p 8787:8787 \
     -v $(pwd)/sql_data:/data \
     -e ENCRYPTION_SECRET=your-encryption-key \
     -e NODE_ENV=production \
     dragon730/cloudpaste-backend:latest
   ```

   デプロイ URL（例：`http://your-server-ip:8787` ）を控えておきます。フロントエンドのデプロイ時に必要になります。

**<span style="color:red">⚠️ セキュリティのヒント：ENCRYPTION_SECRET は機密データの暗号化に使用されるため、必ず独自の値に変更して安全に保管してください。</span>**

### フロントエンド Docker デプロイ

フロントエンドは配信に Nginx を使用し、起動時にバックエンド API アドレスを設定します。

```bash
docker run -d --name cloudpaste-frontend \
  -p 80:80 \
  -e BACKEND_URL=http://your-server-ip:8787 \
  dragon730/cloudpaste-frontend:latest
```

**<span style="color:red">⚠️ 注記：BACKEND_URL には完全な URL（プロトコル http:// または https:// を含む）を指定する必要があります</span>**
**<span style="color:red">⚠️ セキュリティリマインダー：システム初期化後、直ちにデフォルトの管理者パスワード（ユーザー名：admin、パスワード：admin123）を変更してください。</span>**

### Docker イメージの更新

プロジェクトの新バージョンがリリースされたら、次の手順で Docker デプロイを更新できます：

1. 最新イメージをプル

   ```bash
   docker pull dragon730/cloudpaste-backend:latest
   docker pull dragon730/cloudpaste-frontend:latest
   ```

2. 古いコンテナを停止して削除

   ```bash
   docker stop cloudpaste-backend cloudpaste-frontend
   docker rm cloudpaste-backend cloudpaste-frontend
   ```

3. 上記と同じ run コマンドで新しいコンテナを起動（データディレクトリと設定は維持）

## Docker Compose ワンクリックデプロイ

Docker Compose を使うと、フロントエンドとバックエンドの両サービスをワンクリックでデプロイでき、最も簡単で推奨される方法です。

1. `docker-compose.yml` ファイルを作成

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

2. サービスを起動

```bash
docker-compose up -d
```

**<span style="color:red">⚠️ セキュリティリマインダー：システム初期化後、直ちにデフォルトの管理者パスワード（ユーザー名：admin、パスワード：admin123）を変更してください。</span>**

3. サービスへアクセス

フロントエンド：`http://your-server-ip:80`
バックエンド：`http://your-server-ip:8787`

### Docker Compose の更新

新バージョンへ更新する必要がある場合：

1. 最新イメージをプル

   ```bash
   docker-compose pull
   ```

2. 新しいイメージでコンテナを再作成（データボリュームは維持）

   ```bash
   docker-compose up -d --force-recreate
   ```

**<span style="color:orange">💡 ヒント：設定変更がある場合は、データのバックアップと docker-compose.yml ファイルの修正が必要になることがあります</span>**

### Nginx リバースプロキシ例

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

**<span style="color:red">⚠️ セキュリティのヒント：セキュリティ強化のため、HTTPS およびリバースプロキシ（Nginx など）の設定を推奨します。</span>**

</details>

<details>
<summary><b>👉 S3 クロスオリジン設定ガイド</b></summary>

## R2 API 取得とクロスオリジン設定

1. Cloudflare Dashboard にログイン
2. R2 Storage をクリックし、バケットを作成します。
3. API トークンを作成
   ![R2api](./images/R2/R2-api.png)
   ![R2rw](./images/R2/R2-rw.png)

4. 作成後にすべてのデータを保存します。後で使用します
5. クロスオリジンルールを設定：対象バケットをクリックし、Settings をクリックして CORS ポリシーを下のように編集します：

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

## B2 API 取得とクロスオリジン設定

1. B2 アカウントをお持ちでない場合は、先に[登録](https://www.backblaze.com/sign-up/cloud-storage?referrer=getstarted)してからバケットを作成してください。
   ![B2账号注册](./images/B2/B2-1.png)
2. サイドバーの Application Key をクリックし、Create Key をクリックして図に沿って操作します。
   ![B2key](./images/B2/B2-2.png)
3. B2 のクロスオリジンを設定します。B2 のクロスオリジン設定はやや複雑なためご注意ください
   ![B2cors](./images/B2/B2-3.png)
4. まずオプション 1 または 2 を試し、アップロードページへ移動してアップロードできるか確認できます。F12 コンソールにクロスオリジンエラーが出る場合はオプション 3 を使用してください。恒久的な解決策としては最初からオプション 3 を使用します。

   ![B21](./images/B2/B2-4.png)

オプション 3 の設定については、パネルから設定できないため、[B2 CLI をダウンロード](https://www.backblaze.com/docs/cloud-storage-command-line-tools)して手動で設定する必要があります。詳細は "https://docs.cloudreve.org/zh/usage/storage/b2" を参照してください。

ダウンロード後、該当のダウンロードディレクトリの CMD で次のコマンドを入力します：

```txt
b2-windows.exe account authorize   //Log in to your account, following prompts to enter your keyID and applicationKey
b2-windows.exe bucket get <bucketName> //You can execute to get bucket information, replace <bucketName> with your bucket name
```

Windows での設定は ".\b2-windows.exe xxx" を使用します。
Python CLI でも同様です：

```cmd
b2-windows.exe bucket update <bucketName> allPrivate --cors-rules "[{\"corsRuleName\":\"CloudPaste\",\"allowedOrigins\":[\"*\"],\"allowedHeaders\":[\"*\"],\"allowedOperations\":[\"b2_upload_file\",\"b2_download_file_by_name\",\"b2_download_file_by_id\",\"s3_head\",\"s3_get\",\"s3_put\",\"s3_post\",\"s3_delete\"],\"exposeHeaders\":[\"Etag\",\"content-length\",\"content-type\",\"x-bz-content-sha1\"],\"maxAgeSeconds\":3600}]"
```

<bucketName> をご自身のバケット名に置き換えてください。クロスオリジン許可の `allowedOrigins` は必要に応じて設定できます。ここではすべて許可しています。

5. クロスオリジン設定完了

## MinIO API アクセスとクロスオリジン設定

1. **MinIO サーバーのデプロイ**

   次の Docker Compose 設定（参考）を使って MinIO を素早くデプロイします：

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

   `docker-compose up -d` を実行してサービスを起動します。

2. **リバースプロキシの設定（参考）**

   MinIO、特にファイルプレビューが正しく動作するよう、リバースプロキシを適切に設定してください。推奨される OpenResty/Nginx 設定：

   **MinIO S3 API リバースプロキシ（minio.example.com）**：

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

   **MinIO コンソールリバースプロキシ（console.example.com）**：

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

3. **コンソールへアクセスしてバケットと Access Key を作成**

   詳細な設定については公式ドキュメントを参照してください：  
   https://min.io/docs/minio/container/index.html  
   CN: https://min-io.cn/docs/minio/container/index.html

   ![minio-1](./images/minio-1.png)

4. **追加設定（任意）**

   Allowed origins にはフロントエンドドメインを含める必要があります。  
   ![minio-2](./images/minio-2.png)

5. **CloudPaste で MinIO を設定**

    - CloudPaste 管理パネルにログイン
    - 「S3 Storage Settings」→「Add Storage Configuration」へ移動
    - プロバイダーとして「Other S3-compatible service」を選択
    - 詳細を入力：
        - Name: カスタム名
        - Endpoint URL: MinIO サービス URL（例：`https://minio.example.com`）
        - Bucket Name: 事前作成したバケット
        - Access Key ID: お持ちの Access Key
        - Secret Key: お持ちの Secret Key
        - Region: 空欄のまま
        - Path-Style Access: 必ず有効化！
    - 「Test Connection」をクリックして確認
    - 設定を保存

6. **トラブルシューティング**

    - **注記**：Cloudflare の CDN を使用している場合、`proxy_set_header Accept-Encoding "identity"` の追加が必要になることがあり、キャッシュの問題も考慮する必要があります。DNS 解決のみの使用を推奨します。
    - **403 エラー**：リバースプロキシに `proxy_cache off` と `proxy_buffering off` が含まれていることを確認してください
    - **プレビューの問題**：`MINIO_SERVER_URL` と `MINIO_BROWSER_REDIRECT_URL` が正しく設定されているか確認してください
    - **アップロード失敗**：CORS 設定を確認してください；allowed origins にフロントエンドドメインが含まれている必要があります
    - **コンソールに到達できない**：WebSocket 設定、特に `Connection "upgrade"` を確認してください

## S3 関連のさらなる設定は今後追加予定......

</details>

<details>
<summary><b>👉 WebDAV 設定ガイド</b></summary>

## WebDAV 設定および利用ガイド

CloudPaste はシンプルな WebDAV プロトコルサポートを提供しており、ストレージスペースをネットワークドライブとしてマウントしてファイルマネージャーから直接ファイルを簡単にアクセス・管理できます。

### WebDAV サービス基本情報

- **WebDAV ベース URL**：`https://your-backend-domain/dav`
- **対応認証方式**：
    - Basic 認証（ユーザー名+パスワード）
- **対応権限タイプ**：
    - 管理者アカウント - 完全な操作権限
    - API キー - マウント権限（mount_permission）の有効化が必要

### 権限設定

#### 1. 管理者アカウントでのアクセス

管理者アカウントとパスワードを使用して WebDAV サービスへ直接アクセスします：

- **ユーザー名**：管理者ユーザー名
- **パスワード**：管理者パスワード

#### 2. API キーでのアクセス（推奨）

より安全なアクセス方法として、専用の API キーを作成することを推奨します：

1. 管理画面にログイン
2. 「API Key Management」へ移動
3. 新しい API キーを作成し、**「Mount Permission」が有効になっていることを確認**
4. 使用方法：
    - **ユーザー名**：API キーの値
    - **パスワード**：ユーザー名と同じ API キーの値

### NGINX リバースプロキシ設定

NGINX をリバースプロキシとして使用する場合は、すべての WebDAV メソッドが正しく動作するように特定の WebDAV 設定を追加する必要があります：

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

### よくある問題と解決方法

1. **接続の問題**：

    - WebDAV URL の形式が正しいか確認してください
    - 認証情報が有効か確認してください
    - API キーにマウント権限があるか確認してください

2. **権限エラー**：

    - アカウントに必要な権限があるか確認してください
    - 管理者アカウントには完全な権限があるはずです
    - API キーにはマウント権限が明示的に有効化されている必要があります

3. **⚠️⚠️ WebDAV アップロードの問題**：

    - Workers でデプロイされた WebDAV のアップロードサイズは CF の CDN 制限により約 100MB に制限され、413 エラーが発生する場合があります。
    - Docker デプロイの場合は nginx プロキシ設定に注意するだけで、どのアップロードモードでも利用可能です

</details>

## 🔧 技術スタック

### フロントエンド

- **フレームワーク**：Vue.js 3 + Vite
- **スタイリング**：TailwindCSS
- **エディター**：Vditor
- **国際化**：Vue-i18n
- **チャート**：Chart.js + Vue-chartjs

### バックエンド

- **ランタイム**：Cloudflare Workers
- **フレームワーク**：Hono
- **データベース**：Cloudflare D1 (SQLite)
- **ストレージ**：複数の S3 互換サービス（R2、B2、AWS S3 に対応）
- **認証**：JWT トークン + API キー

## 💻 開発

### API ドキュメント

[API ドキュメント](Api-doc.md)

[サーバーダイレクトファイルアップロード API ドキュメント](Api-s3_direct.md) - サーバーダイレクトファイルアップロードインターフェースの詳細説明

### ローカル開発セットアップ

1. **プロジェクトリポジトリをクローン**

   ```bash
   git clone https://github.com/ling-drag0n/cloudpaste.git
   cd cloudpaste
   ```

2. **バックエンドセットアップ**

   ```bash
   cd backend
   npm install
   # Initialize D1 database
   wrangler d1 create cloudpaste-db
   wrangler d1 execute cloudpaste-db --file=./schema.sql
   ```

3. **フロントエンドセットアップ**

   ```bash
   cd frontend
   npm install
   ```

4. **環境変数を設定**

    - `backend` ディレクトリに `wrangler.toml` ファイルを作成し、開発用環境変数を設定
    - `frontend` ディレクトリで `.env.development` ファイルを設定し、フロントエンド環境変数を設定

5. **開発サーバーを起動**

   ```bash
   # Backend
   cd backend
   npm run dev

   # Frontend (in another terminal)
   cd frontend
   npm run dev
   ```

### プロジェクト構成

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

### カスタム Docker ビルド

Docker イメージをカスタマイズしたり開発中にデバッグしたりしたい場合は、次の手順で手動ビルドできます：

1. **バックエンドイメージのビルド**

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

2. **フロントエンドイメージのビルド**

   ```bash
   # Execute in the project root directory
   docker build -t cloudpaste-frontend:custom -f docker/frontend/Dockerfile .

   # Run the custom built image
   docker run -d --name cloudpaste-frontend \
     -p 80:80 \
     -e BACKEND_URL=http://localhost:8787 \
     cloudpaste-frontend:custom
   ```

3. **開発環境 Docker Compose**

   `docker-compose.dev.yml` ファイルを作成します：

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

   開発環境を起動します：

   ```bash
   docker-compose -f docker-compose.yml up --build
   ```

## 📄 ライセンス

Apache License 2.0

本プロジェクトは Apache License 2.0 の下でライセンスされています - 詳細は [LICENSE](LICENSE) ファイルをご覧ください。

## ❤️ コントリビューション
- **スポンサーシップ**：プロジェクトの維持は簡単ではありません。このプロジェクトを気に入っていただけたら、作者に少しばかり応援をいただけると嬉しいです。皆様のご支援の一つひとつが前進する原動力になります~

  ![image.png](./images/PayQrcode.png)

  <a href="https://afdian.com/a/drag0n"><img width="200" src="https://pic1.afdiancdn.com/static/img/welcome/button-sponsorme.png" alt=""></a>

    - **スポンサー**：本プロジェクトをご支援くださった以下のスポンサーの皆様に心より感謝申し上げます！！

      [![Sponsors](https://afdian.730888.xyz/image)](https://afdian.com/a/drag0n)

- **コントリビューター**：本プロジェクトに惜しみなく貢献してくださった以下のコントリビューターの皆様に感謝いたします！

  [![Contributors](https://contrib.rocks/image?repo=ling-drag0n/CloudPaste)](https://github.com/ling-drag0n/CloudPaste/graphs/contributors)

**このプロジェクトが良いと思われたら、ぜひ無料のスター ✨✨ をお願いします。本当にありがとうございます！**
