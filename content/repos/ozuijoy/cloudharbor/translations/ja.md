# CloudHarbor 📋
> **CloudHarbor** は CloudPaste の派生プロジェクトです（上流リポジトリのメンテナンスは終了しています）。[`ATTRIBUTION.md`](ATTRIBUTION.md) を参照してください。


<div align="center">
    <p>
    <a href="README_zh-TW.md">繁體中文</a> | <a href="README.md">English</a> |
    <a href="https://www.readme-i18n.com/ozuijoy/cloudharbor?lang=es">Español</a> |
    <a href="https://www.readme-i18n.com/ozuijoy/cloudharbor?lang=fr">français</a> |
    <a href="https://www.readme-i18n.com/ozuijoy/cloudharbor?lang=ja">日本語</a>
    </p>
    <img width="100" height="100" src="https://img.icons8.com/dusk/100/paste.png" alt="paste"/>
    <h3>🌩️ マルチストレージ集約、30 種類以上のファイル形式のオンラインプレビュー、WebDAV マウントに対応したサーバーレスなファイル管理・Markdown 共有ツール</h3>
</div>

<div align="center">
    <a href="https://deepwiki.com/ozuijoy/cloudharbor"><img src="https://deepwiki.com/badge.svg" alt="Ask DeepWiki"></a>
    <a href="./LICENSE"><img src="https://img.shields.io/badge/license-Apache%202.0-blue.svg" alt="License"></a>
    <a href="https://github.com/ozuijoy/cloudharbor/stargazers"><img src="https://img.shields.io/github/stars/ozuijoy/cloudharbor.svg" alt="GitHub Stars"></a>
    <a href="https://www.cloudflare.com/"><img src="https://img.shields.io/badge/Powered%20by-Cloudflare-F38020?logo=cloudflare" alt="Powered by Cloudflare"></a>
    <a href="https://hub.docker.com/r/ozuijoy/cloudharbor-backend"><img src="https://img.shields.io/docker/pulls/ozuijoy/cloudharbor-backend.svg" alt="Docker Pulls"></a>
</div>

<p align="center">
  <a href="#-showcase">📸 画面プレビュー</a> •
  <a href="#-features">✨ 主な機能</a> •
  <a href="#-deployment-guide">🚀 デプロイガイド</a> •
  <a href="#-tech-stack">🔧 技術スタック</a> •
  <a href="#-development">💻 開発</a> •
  <a href="#-license">📄 ライセンス</a>
</p>

## 📸 画面プレビュー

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

- **エッジコンピューティング**: Cloudflare Workers、WorkFlow、D1 データベースを基盤とし、世界 300 以上のノードから最寄りで応答
- **メンテナンス不要**: サーバー管理不要、自動スケーリング、リクエスト単位の従量課金
- **統合デプロイ**: フロントエンドとバックエンドを同一 Worker にパッケージ化し、手間と時間を削減
- **分離デプロイ**: フロントエンド・バックエンド分離も選択可能で、用途に合わせて柔軟に対応

### マルチストレージ対応

- **S3 互換**: Cloudflare R2、Backblaze B2、AWS S3、Alibaba Cloud OSS、Tencent Cloud COS、MinIO など
- **クラウドストレージ統合**: WebDAV、OneDrive、Google Drive、Telegram、Discord Bot、HuggingFace Database、GitHub API/Releases（読み取り専用）など
- **ローカルストレージ**: Docker デプロイ時はローカルファイルシステムに対応
- **スマートアップロード**: フロントエンドからの署名付きダイレクトアップロード + ストリーミングアップロード + 分割レジュームアップロードにリアルタイム進捗表示を組み合わせ、CF の制限を最小化
- **ファイルプレビュー**: 30 種類以上の形式（画像、動画、音声、PDF、Office、コード、電子書籍など）を直接プレビュー可能。その他の形式も外部 IFrame 埋め込みで [KKFileview](https://github.com/kekingcn/kkFileView) によるプレビューに対応
- **スケジュールタスク**: アップロードセッションのクリーンアップ、ストレージ同期、検索インデックス再構築などの自動化タスクに対応
- **統合管理**: 複数ストレージの視覚的な設定と、デフォルトストレージの柔軟な切り替え

### 高機能な Markdown エディタ

- **Vditor 統合**: GitHub 形式の Markdown、数式、フローチャート、マインドマップに対応
- **リアルタイムプレビュー**: WYSIWYG 編集体験
- **マルチフォーマット出力**: PDF、HTML、PNG、Word へのワンクリックエクスポート
- **安全な共有**: パスワード保護、有効期限、アクセス回数制限
- **Raw 直リンク**: GitHub Raw と同様に利用でき、設定ファイルのホスティングに最適

### WebDAV プロトコル対応

- **標準プロトコル**: 任意の WebDAV クライアントからネットワークドライブとしてマウント可能
- **完全なファイル操作**: ディレクトリ作成、ファイルアップロード、削除、リネーム、移動
- **権限制御**: API キー認証によるきめ細かいアクセス制御
- **キャッシュ最適化**: TTL 設定により上流へのリクエストを削減

### 柔軟な権限管理

- **API キー**: 特定のストレージパスに紐づけた複数権限の読み書きキーを作成可能
- **有効期限管理**: カスタム有効期間、自動失効、手動失効に対応
- **JWT 認証**: 安全な管理者認証システム
- **PWA 対応**: デスクトップアプリとしてインストールでき、オフラインでも利用可能

### 多様なデプロイ方法

- **自動デプロイ**: GitHub Actions によるワンクリックデプロイと自動トリガー対応
- **手動デプロイ**: Wrangler CLI による柔軟で制御しやすいデプロイ
- **Docker デプロイ**: フロントエンド／バックエンドイメージ + Docker Compose でのワンクリック起動
- **マルチプラットフォーム**: Cloudflare、Vercel、ClawCloud、HuggingFace などに対応

## 🚀 デプロイガイド

### 事前準備

デプロイを開始する前に、以下を準備してください。

- [ ] [Cloudflare](https://dash.cloudflare.com) アカウント（必須）
- [ ] R2 を使用する場合：**Cloudflare R2** サービスを有効化し、バケットを作成（支払い方法の登録が必要）
- [ ] Vercel を使用する場合：[Vercel](https://vercel.com) アカウントを登録
- [ ] その他の S3 ストレージサービスの設定情報：
    - `S3_ACCESS_KEY_ID`
    - `S3_SECRET_ACCESS_KEY`
    - `S3_BUCKET_NAME`
    - `S3_ENDPOINT`

**以下のチュートリアルは内容が古い場合があります。最新かつ詳細な手順は [cloudharbor オンラインデプロイドキュメント](https://your-docs.example.com) を参照してください。**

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
- [ClawCloud CloudHarbor Deployment Tutorial](#ClawCloud-CloudHarbor-Deployment-Tutorial)

---

## GitHub Actions による自動デプロイ

GitHub Actions を使うと、コードのプッシュ後にアプリケーションを自動デプロイできます。CloudHarbor では 2 種類のデプロイ構成から選択できます。

### デプロイ構成の選択

#### 🔄 統合デプロイ（推奨）

**フロントエンドとバックエンドを同一の Cloudflare Worker にデプロイ**

✨ **メリット:**
- **同一オリジン** - CORS の問題がなく、設定がシンプル
- **低コスト** - ナビゲーションリクエストが無料になり、分離デプロイと比べてコストを 60% 以上削減
- **簡単なデプロイ** - フロントエンドとバックエンドを一度にデプロイでき、複数サービスの管理が不要
- **高パフォーマンス** - 同一 Worker 上で動作するため応答が高速

#### 🔀 分離デプロイ

**バックエンドを Cloudflare Workers、フロントエンドを Cloudflare Pages にデプロイ**

✨ **メリット:**
- **柔軟な管理** - 相互に影響せず独立してデプロイ可能
- **チーム開発向け** - フロントエンドとバックエンドを別々のチームで保守可能
- **拡張性** - フロントエンドを他プラットフォーム（Vercel など）へ容易に切り替え可能

---

### GitHub リポジトリの設定

#### 1️⃣ リポジトリをフォークまたはクローン

リポジトリにアクセスしてフォークします：[https://github.com/ozuijoy/cloudharbor](https://github.com/ozuijoy/cloudharbor)

#### 2️⃣ GitHub Secrets の設定

GitHub リポジトリの設定画面を開きます：**Settings** → **Secrets and variables** → **Actions** → **New repository secret**

以下の Secrets を追加します：

| Secret 名               | 必須 | 用途                                                                                       |
| ----------------------- | ---- | ------------------------------------------------------------------------------------------ |
| `CLOUDFLARE_API_TOKEN`  | ✅   | Cloudflare API トークン（Workers、D1、Pages の権限が必要）                                 |
| `CLOUDFLARE_ACCOUNT_ID` | ✅   | Cloudflare アカウント ID                                                                   |
| `ENCRYPTION_SECRET`     | ❌   | 機密データ暗号化用キー（未指定の場合は自動生成）                                           |
| `ACTIONS_VAR_TOKEN`     | ✅   | デプロイコントロールパネル用の GitHub トークン（コントロールパネルを使う場合のみ必須）     |

#### 3️⃣ Cloudflare API トークンの取得

**API トークンの作成：**

1. [Cloudflare API Tokens](https://dash.cloudflare.com/profile/api-tokens) にアクセス
2. **Create Token** をクリック
3. **Edit Cloudflare Workers** テンプレートを選択
4. **追加の権限を付与**：
    - Account → **D1** → **Edit**
    - Account → **Cloudflare Pages** → **Edit**（分離デプロイの場合）
5. **Continue to summary** → **Create Token** をクリック
6. **トークンをコピー**して GitHub Secrets に保存

![D1 Permission](./images/D1.png)

**Account ID の取得：**

1. [Cloudflare Dashboard](https://dash.cloudflare.com) にアクセス
2. 右側サイドバーの **Account ID** を確認
3. クリックしてコピーし、GitHub Secrets に保存

#### 4️⃣ （任意）デプロイコントロールパネルの設定

自動デプロイスイッチを視覚的なコントロールパネルから管理したい場合は、追加で以下を設定します。

**GitHub Personal Access Token の作成：**

1. [GitHub Token Settings](https://github.com/settings/tokens) にアクセス
2. **Generate new token** → **Generate new token (classic)** をクリック
3. トークン名を設定（例：`CloudHarbor Deployment Control`）
4. 権限を選択：
    - ✅ **repo**（リポジトリへのフルアクセス）
    - ✅ **workflow**（ワークフロー権限）
5. **Generate token** をクリック
6. トークンをコピーし、Secret `ACTIONS_VAR_TOKEN` として保存

**コントロールパネルの使い方：**

1. リポジトリの **Actions** タブを開く
2. 左側のワークフロー一覧から **🎛️ Deployment Control Panel** をクリック
3. 右側の **Run workflow** → **Run workflow** をクリック
4. ポップアップで有効化／無効化するデプロイ方式を選択
5. **Run workflow** をクリックして設定を反映
6. スイッチ状態の更新後、対応するデプロイワークフローが自動で 1 回トリガーされます（実際にデプロイされるかは現在のスイッチ状態によって決まります）

---

### 🔄 統合デプロイチュートリアル（推奨）

#### デプロイ手順

1️⃣ **GitHub Secrets を設定**（上記の設定セクションを参照）

2️⃣ **デプロイワークフローを実行**

方法 1：手動トリガー（初回デプロイに推奨）

- リポジトリの **Actions** タブを開く
- 左側の **Deploy SPA CF Workers[一體化部署]** をクリック
- 右側の **Run workflow** → `main` ブランチを選択 → **Run workflow** をクリック

方法 2：自動トリガー

- デプロイコントロールパネルで **SPA Unified Auto Deploy** を有効化
- 以降、`main` ブランチの `frontend/` または `backend/` へコードをプッシュすると自動デプロイされます

> 注：Actions ページから **Deploy SPA CF Workers[一體化部署]** を手動実行した場合、**自動デプロイスイッチの状態に関わらず必ず 1 回デプロイされます**。自動動作（プッシュまたはコントロールパネル経由）は引き続き `SPA_DEPLOY` スイッチで制御されます。

3️⃣ **デプロイ完了を待つ**

デプロイには約 3〜5 分かかります。ワークフローが以下を自動で実行します：

- ✅ フロントエンドの静的アセットをビルド
- ✅ バックエンド依存パッケージをインストール
- ✅ D1 データベースの作成／確認
- ✅ データベーススキーマの初期化
- ✅ 暗号化シークレットの設定
- ✅ Cloudflare Workers へのデプロイ

4️⃣ **デプロイ URL を確認**

デプロイ成功後、Actions ログに以下のような出力が表示されます：

```
Published cloudharbor-spa (X.XX sec)
  https://cloudharbor-spa.your-account.workers.dev
```

これで CloudHarbor のデプロイは完了です！上記 URL にアクセスして利用できます。

#### デプロイ完了

**アプリにアクセス：** `https://cloudharbor-spa.your-account.workers.dev`

**デプロイ後の設定：**

1. 初回アクセス時にデータベースが自動初期化されます
2. デフォルトの管理者アカウントでログインします：
    - ユーザー名：`admin`
    - パスワード：`admin123`
3. **⚠️ 重要：デフォルトの管理者パスワードを直ちに変更してください！**
4. 管理画面で S3 互換ストレージサービスを設定します
5. （任意）Cloudflare Dashboard でカスタムドメインを紐づけます

**メリットのまとめ：**
- ✅ フロントエンドとバックエンドが同一オリジンで CORS 問題なし
- ✅ ナビゲーションリクエストが無料でコストを 60% 以上削減
- ✅ 一括デプロイで管理がシンプル

---

### 🔀 分離デプロイチュートリアル

分離デプロイを選択した場合は、以下の手順で進めます。

#### バックエンドのデプロイ

1️⃣ **GitHub Secrets を設定**（上記セクションを参照）

2️⃣ **バックエンドデプロイを実行**

方法 1：手動トリガー

- リポジトリの **Actions** タブを開く
- 左側の **Deploy Backend CF Workers[Worker後端分離部署]** をクリック
- **Run workflow** → **Run workflow** をクリック

方法 2：自動トリガー

- デプロイコントロールパネルで **Backend Separated Auto Deploy** を有効化
- `backend/` ディレクトリへのプッシュ時に自動デプロイされます

3️⃣ **デプロイ完了を待つ**

ワークフローが以下を自動で完了します：

- ✅ D1 データベースの作成／確認
- ✅ データベーススキーマの初期化
- ✅ 暗号化シークレットの設定
- ✅ Cloudflare への Worker デプロイ

4️⃣ **バックエンド URL を控える**

デプロイ成功後、バックエンド Worker の URL をメモします：
`https://cloudharbor-backend.your-account.workers.dev`

**<span style="color:red">⚠️ 重要：バックエンドドメインはフロントエンドのデプロイ時に必要になるため必ず控えてください！</span>**

#### フロントエンドのデプロイ

##### Cloudflare Pages

1️⃣ **フロントエンドデプロイを実行**

方法 1：手動トリガー

- リポジトリの **Actions** タブを開く
- 左側の **Deploy Frontend CF Pages[Pages前端分離部署]** をクリック
- **Run workflow** → **Run workflow** をクリック

方法 2：自動トリガー

- デプロイコントロールパネルで **Frontend Separated Auto Deploy** を有効化
- `frontend/` ディレクトリへのプッシュ時に自動デプロイされます

> 注：Actions ページから **Backend** または **Frontend** のデプロイワークフローを手動実行した場合、**自動デプロイスイッチに関わらず必ず 1 回デプロイされます**。自動動作は `BACKEND_DEPLOY` / `FRONTEND_DEPLOY` スイッチで制御されます。

2️⃣ **環境変数の設定**

**必須手順：フロントエンドのデプロイ後、バックエンドアドレスを手動で設定する必要があります！**

1. [Cloudflare Dashboard](https://dash.cloudflare.com/) にログイン
2. **Pages** → **cloudharbor-frontend** へ移動
3. **Settings** → **Environment variables** をクリック
4. 環境変数を追加：
    - **Name**: `VITE_BACKEND_URL`
    - **Value**: バックエンド Worker の URL（例：`https://cloudharbor-backend.your-account.workers.dev`）
    - **注**: 末尾の `/` は不要、カスタムドメイン推奨

**<span style="color:red">⚠️ バックエンドドメインは完全な形式で入力してください（例：https://xxxx.com）</span>**

3️⃣ **フロントエンドを再デプロイ**

**重要：環境変数を設定した後、フロントエンドワークフローを再度実行する必要があります！**

- GitHub Actions に戻る
- **Deploy Frontend CF Pages** ワークフローを再度手動実行
- これによりバックエンドドメインの設定が読み込まれます

![Frontend Redeploy](./images/test-1.png)

4️⃣ **アプリにアクセス**

フロントエンドデプロイ URL：`https://cloudharbor-frontend.pages.dev`

**<span style="color:red">⚠️ 手順通りに実行しないと、バックエンドドメインの読み込みに失敗します！</span>**

##### Vercel（代替案）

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

**<span style="color:red">⚠️ セキュリティ通知：システム初期化後、直ちにデフォルトの管理者パスワードを変更してください（ユーザー名：admin、パスワード：admin123）。</span>**

---

## 手動デプロイ

CloudHarbor は統合デプロイ（推奨）と分離デプロイの 2 通りの手動デプロイに対応しています。

### 🔄 統合手動デプロイ（推奨）

統合デプロイではフロントエンドとバックエンドを同じ Cloudflare Worker に配置するため、設定が簡単でコストも抑えられます。

#### ステップ 1：リポジトリをクローン

```bash
git clone https://github.com/ozuijoy/cloudharbor.git
cd CloudHarbor
```

#### ステップ 2：フロントエンドをビルド

```bash
cd frontend
npm install
npm run build
cd ..
```

**ビルド出力を確認：** `frontend/dist` ディレクトリが作成され、`index.html` が含まれていることを確認します

#### ステップ 3：バックエンドを準備

```bash
cd backend
npm install
npx wrangler login
```

#### ステップ 4：D1 データベースを作成

```bash
npx wrangler d1 create cloudharbor-db
```

出力に表示された `database_id`（例：`xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx`）を控えます

#### ステップ 5：データベースを初期化

```bash
npx wrangler d1 execute cloudharbor-db --file=./schema.sql
```

#### ステップ 6：wrangler.spa.toml を設定

`backend/wrangler.spa.toml` を編集し、データベース ID を設定します：

```toml
[[d1_databases]]
binding = "DB"
database_name = "cloudharbor-db"
database_id = "YOUR_DATABASE_ID"  # Replace with ID from Step 4
```

#### ステップ 7：Cloudflare Workers へデプロイ

```bash
npx wrangler deploy --config wrangler.spa.toml
```

デプロイが成功すると、アプリの URL が表示されます：

```
Published cloudharbor-spa (X.XX sec)
  https://cloudharbor-spa.your-account.workers.dev
```

#### デプロイ完了！

**アプリにアクセス：** 上記 URL を開いて CloudHarbor を利用できます

**デプロイ後の設定：**
1. 初回アクセス時にデータベースが自動初期化されます
2. デフォルトの管理者アカウント（ユーザー名：`admin`、パスワード：`admin123`）でログインします
3. **⚠️ デフォルトの管理者パスワードを直ちに変更してください！**
4. 管理画面で S3 互換ストレージサービスを設定します
5. （任意）Cloudflare Dashboard でカスタムドメインを紐づけます

**<span style="color:red">⚠️ セキュリティ通知：システム初期化後、直ちにデフォルトの管理者パスワードを変更してください。</span>**

---

### 🔀 分離手動デプロイ

フロントエンドとバックエンドを個別にデプロイ・管理したい場合は、分離デプロイを選択します。

#### バックエンド手動デプロイ

1. リポジトリをクローン

```bash
git clone https://github.com/ozuijoy/cloudharbor.git
cd CloudHarbor/backend
```

2. 依存パッケージをインストール

   ```bash
   npm install
   ```

3. Cloudflare にログイン

   ```bash
   npx wrangler login
   ```

4. D1 データベースを作成

   ```bash
   npx wrangler d1 create cloudharbor-db
   ```

   出力されたデータベース ID を控えます。

5. `wrangler.toml` の設定を変更

   ```toml
   [[d1_databases]]
   binding = "DB"
   database_name = "cloudharbor-db"
   database_id = "YOUR_DATABASE_ID"
   ```

6. Worker をデプロイ

   ```bash
   npx wrangler deploy
   ```

   出力された URL を控えます。これがバックエンド API のアドレスです。

7. データベースを初期化（自動）
   Worker の URL にアクセスして初期化を実行します：

   ```
   https://cloudharbor-backend.your-username.workers.dev
   ```

**<span style="color:red">⚠️ 重要：バックエンドドメインはフロントエンドのデプロイ時に必要になるため必ず控えてください！</span>**

#### フロントエンド手動デプロイ

#### Cloudflare Pages

1. フロントエンドのコードを準備

   ```bash
   cd CloudHarbor/frontend
   npm install
   ```

2. 環境変数を設定：`.env.production` ファイルを作成または編集します：

   ```
   VITE_BACKEND_URL=https://cloudharbor-backend.your-username.workers.dev
   VITE_APP_ENV=production
   VITE_ENABLE_DEVTOOLS=false
   ```

3. フロントエンドプロジェクトをビルド

   ```bash
   npm run build
   ```

   [ビルド時は注意してください！ !](https://github.com/ozuijoy/cloudharbor/issues)

4. Cloudflare Pages へデプロイ

   **方法 1**：Wrangler CLI を使用

   ```bash
   npx wrangler pages deploy dist --project-name=cloudharbor-frontend
   ```

   **方法 2**：Cloudflare Dashboard を使用

    1. [Cloudflare Dashboard](https://dash.cloudflare.com/) にログイン
    2. 「Pages」を選択
    3. 「Create a project」→「Direct Upload」をクリック
    4. `dist` ディレクトリ内のファイルをアップロード
    5. プロジェクト名（例：`cloudharbor-frontend`）を設定
    6. 「Save and Deploy」をクリック

#### Vercel

1. フロントエンドのコードを準備

   ```bash
   cd CloudHarbor/frontend
   npm install
   ```

2. Vercel CLI をインストールしてログイン

   ```bash
   npm install -g vercel
   vercel login
   ```

3. Cloudflare Pages と同様に環境変数を設定
4. ビルドしてデプロイ

   ```bash
   vercel --prod
   ```

   プロンプトに従ってプロジェクトを設定します。

---

## ClawCloud CloudHarbor デプロイチュートリアル

#### 月間 10GB の無料トラフィック付き（ライトユース向け）

###### ステップ 1：

登録リンク：[Claw Cloud](https://ap-northeast-1.run.claw.cloud/signin)（アフィリエイトなし）

クレジットカード不要。GitHub の登録日から 180 日以上経過していれば毎月 $5 のクレジットが付与されます。

###### ステップ 2：

登録後、トップページの APP Launchpad をクリックし、右上の `create app` をクリックします

![image.png](https://s2.loli.net/2025/04/21/soj5eWMhxTg1VFt.png)

###### ステップ 3：

まず図を参考にバックエンドをデプロイします（参考例）：
![image.png](https://s2.loli.net/2025/04/21/AHrMnuVyNhK6eUk.png)

バックエンドのデータ保存先はこちらです：
![image.png](https://s2.loli.net/2025/04/21/ANaoU5Y6cxPOVfw.png)

###### ステップ 4：

次に図を参考にフロントエンドをデプロイします（参考例）：
![image.png](https://s2.loli.net/2025/04/21/kaT5Qu8ctovFdUp.png)

##### デプロイが完了し利用可能になります。必要に応じてカスタムドメインを設定できます

</details>

<details>
<summary><b>👉 Docker デプロイガイド</b></summary>

### 📑 目次

- [Docker Command Line Deployment](#Docker-Command-Line-Deployment)
    - [Backend Docker Deployment](#Backend-Docker-Deployment)
    - [Frontend Docker Deployment](#Frontend-Docker-Deployment)
- [Docker Compose One-Click Deployment](#Docker-Compose-One-Click-Deployment)

---

## Docker コマンドラインによるデプロイ

### バックエンドの Docker デプロイ

公式 Docker イメージを使って CloudHarbor バックエンドを素早くデプロイできます。

1. データ保存用ディレクトリを作成

   ```bash
   mkdir -p sql_data
   ```

2. バックエンドコンテナを起動

   ```bash
   docker run -d --name cloudharbor-backend \
     -p 8787:8787 \
     -v $(pwd)/sql_data:/data \
     -e ENCRYPTION_SECRET=your-encryption-key \
     -e NODE_ENV=production \
     ozuijoy/cloudharbor-backend:latest
   ```

   フロントエンドのデプロイに必要なため、デプロイ URL（例：`http://your-server-ip:8787`）を控えておきます。

**<span style="color:red">⚠️ セキュリティのヒント：ENCRYPTION_SECRET は機密データの暗号化に使用されるため、必ず独自の値に変更し安全に保管してください。</span>**

### フロントエンドの Docker デプロイ

フロントエンドは Nginx で配信され、起動時にバックエンド API アドレスを設定します。

```bash
docker run -d --name cloudharbor-frontend \
  -p 80:80 \
  -e BACKEND_URL=http://your-server-ip:8787 \
  ozuijoy/cloudharbor-frontend:latest
```

**<span style="color:red">⚠️ 注：BACKEND_URL にはプロトコル (http:// または https://) を含む完全な URL を指定してください</span>**
**<span style="color:red">⚠️ セキュリティリマインダー：システム初期化後、直ちにデフォルトの管理者パスワードを変更してください（ユーザー名：admin、パスワード：admin123）。</span>**

### Docker イメージの更新

新しいバージョンがリリースされたら、以下の手順で更新できます：

1. 最新イメージを取得

   ```bash
   docker pull ozuijoy/cloudharbor-backend:latest
   docker pull ozuijoy/cloudharbor-frontend:latest
   ```

2. 古いコンテナを停止・削除

   ```bash
   docker stop cloudharbor-backend cloudharbor-frontend
   docker rm cloudharbor-backend cloudharbor-frontend
   ```

3. 上記と同じ実行コマンドで新しいコンテナを起動（データディレクトリと設定は維持されます）

## Docker Compose ワンクリックデプロイ

Docker Compose を使えばフロントエンドとバックエンドをまとめて起動でき、最もシンプルで推奨される方法です。

1. `docker-compose.yml` ファイルを作成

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

2. サービスを起動

```bash
docker-compose up -d
```

**<span style="color:red">⚠️ セキュリティリマインダー：システム初期化後、直ちにデフォルトの管理者パスワードを変更してください（ユーザー名：admin、パスワード：admin123）。</span>**

3. サービスにアクセス

フロントエンド：`http://your-server-ip:80`
バックエンド：`http://your-server-ip:8787`

### Docker Compose の更新

新バージョンへ更新する手順：

1. 最新イメージを取得

   ```bash
   docker-compose pull
   ```

2. 新イメージでコンテナを再作成（データボリュームは維持）

   ```bash
   docker-compose up -d --force-recreate
   ```

**<span style="color:orange">💡 ヒント：設定変更がある場合は、データをバックアップしたうえで docker-compose.yml を修正してください</span>**

### Nginx リバースプロキシ設定例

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

**<span style="color:red">⚠️ セキュリティのヒント：セキュリティ強化のため、HTTPS とリバースプロキシ（Nginx など）の構成を推奨します。</span>**

</details>

<details>
<summary><b>👉 S3 クロスオリジン（CORS）設定ガイド</b></summary>

## R2 API の取得とクロスオリジン設定

1. Cloudflare Dashboard にログイン
2. R2 Storage をクリックしてバケットを作成します。
3. API トークンを作成
   ![R2api](./images/R2/R2-api.png)
   ![R2rw](./images/R2/R2-rw.png)

4. 作成後に表示される全情報を保存します（後で使用します）
5. クロスオリジンルールを設定：対象バケット → Settings を開き、CORS ポリシーを以下のように編集します：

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

## B2 API の取得とクロスオリジン設定

1. B2 アカウントをお持ちでない場合は、先に [登録](https://www.backblaze.com/sign-up/cloud-storage?referrer=getstarted) してバケットを作成します。
   ![B2賬號註冊](./images/B2/B2-1.png)
2. サイドバーの Application Key → Create Key をクリックし、図に従って作成します。
   ![B2key](./images/B2/B2-2.png)
3. B2 のクロスオリジンを設定します。B2 の設定はやや複雑なため注意してください
   ![B2cors](./images/B2/B2-3.png)
4. まずオプション 1 または 2 を試し、アップロード画面でアップロードできるか確認します。F12 コンソールにクロスオリジンエラーが出る場合はオプション 3 を使用してください。恒久的な解決策としては最初からオプション 3 を使うのが確実です。

   ![B21](./images/B2/B2-4.png)

オプション 3 は管理画面から設定できないため、[B2 CLI ツールをダウンロード](https://www.backblaze.com/docs/cloud-storage-command-line-tools) して手動で設定する必要があります。詳細は "https://docs.cloudreve.org/zh/usage/storage/b2" を参照してください。

ダウンロード後、該当ディレクトリで CMD を開き、以下のコマンドを実行します：

```txt
b2-windows.exe account authorize   //Log in to your account, following prompts to enter your keyID and applicationKey
b2-windows.exe bucket get <bucketName> //You can execute to get bucket information, replace <bucketName> with your bucket name
```

Windows では `.\b2-windows.exe xxx` を使用します。
Python CLI でも同様です：

```cmd
b2-windows.exe bucket update <bucketName> allPrivate --cors-rules "[{\"corsRuleName\":\"CloudHarbor\",\"allowedOrigins\":[\"*\"],\"allowedHeaders\":[\"*\"],\"allowedOperations\":[\"b2_upload_file\",\"b2_download_file_by_name\",\"b2_download_file_by_id\",\"s3_head\",\"s3_get\",\"s3_put\",\"s3_post\",\"s3_delete\"],\"exposeHeaders\":[\"Etag\",\"content-length\",\"content-type\",\"x-bz-content-sha1\"],\"maxAgeSeconds\":3600}]"
```

`<bucketName>` はご自身のバケット名に置き換えてください。`allowedOrigins` は必要に応じて制限できます（ここではすべて許可しています）。

5. クロスオリジン設定完了

## MinIO API アクセスとクロスオリジン設定

1. **MinIO サーバーのデプロイ**

   以下の Docker Compose 設定（参考）で MinIO を素早く起動できます：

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

   MinIO（特にファイルプレビュー）を正常に動作させるには、リバースプロキシを適切に設定する必要があります。推奨の OpenResty/Nginx 設定：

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

   **MinIO コンソール リバースプロキシ（console.example.com）**：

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

3. **コンソールにアクセスしてバケットとアクセスキーを作成**

   詳細な設定は公式ドキュメントを参照してください：  
   https://min.io/docs/minio/container/index.html  
   CN: https://min-io.cn/docs/minio/container/index.html

   ![minio-1](./images/minio-1.png)

4. **追加設定（任意）**

   許可オリジンにフロントエンドドメインを含める必要があります。  
   ![minio-2](./images/minio-2.png)

5. **CloudHarbor で MinIO を設定**

    - CloudHarbor の管理画面にログイン
    - 「S3 Storage Settings」→「Add Storage Configuration」へ移動
    - プロバイダーとして「Other S3-compatible service」を選択
    - 詳細を入力：
        - Name：任意の名前
        - Endpoint URL：MinIO サービス URL（例：`https://minio.example.com`）
        - Bucket Name：事前に作成したバケット名
        - Access Key ID：アクセスキー
        - Secret Key：シークレットキー
        - Region：空欄のまま
        - Path-Style Access：必ず有効化！
    - 「Test Connection」をクリックして接続確認
    - 設定を保存

6. **トラブルシューティング**

    - **注**：Cloudflare の CDN を経由している場合、`proxy_set_header Accept-Encoding "identity"` の追加やキャッシュ問題への対処が必要になることがあります。DNS のみでの解決を推奨します。
    - **403 エラー**：リバースプロキシに `proxy_cache off` と `proxy_buffering off` が含まれているか確認
    - **プレビュー不具合**：`MINIO_SERVER_URL` と `MINIO_BROWSER_REDIRECT_URL` が正しく設定されているか確認
    - **アップロード失敗**：CORS 設定を確認し、許可オリジンにフロントエンドドメインが含まれているか確認
    - **コンソール接続不可**：WebSocket 設定（特に `Connection "upgrade"`）を確認

## その他の S3 設定ガイドも順次追加予定......

</details>

<details>
<summary><b>👉 WebDAV 設定ガイド</b></summary>

## WebDAV 設定・利用ガイド

CloudHarbor はシンプルな WebDAV プロトコルをサポートしており、ストレージ空間をネットワークドライブとしてマウントし、ファイルマネージャーから直接ファイルへアクセス・管理できます。

### WebDAV サービス基本情報

- **WebDAV ベース URL**: `https://your-backend-domain/dav`
- **対応認証方式**:
    - Basic 認証（ユーザー名 + パスワード）
- **対応権限タイプ**:
    - 管理者アカウント - すべての操作権限
    - API キー - マウント権限（`mount_permission`）の有効化が必要

### 権限設定

#### 1. 管理者アカウントでのアクセス

管理者のユーザー名とパスワードで WebDAV サービスへ直接アクセスします：

- **ユーザー名**：管理者ユーザー名
- **パスワード**：管理者パスワード

#### 2. API キーでのアクセス（推奨）

より安全に利用するため、専用の API キーを作成することを推奨します：

1. 管理画面にログイン
2. 「API Key Management」へ移動
3. 新しい API キーを作成し、**「Mount Permission」が有効になっていることを確認**
4. 使用方法：
    - **ユーザー名**：API キーの値
    - **パスワード**：ユーザー名と同じ API キーの値

### NGINX リバースプロキシ設定

NGINX をリバースプロキシとして使用する場合は、すべての WebDAV メソッドが正しく動作するよう専用の設定を追加してください：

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

### よくある問題と解決策

1. **接続エラー**：

    - WebDAV URL の形式が正しいか確認
    - 認証情報が有効か確認
    - API キーにマウント権限が付与されているか確認

2. **権限エラー**：

    - アカウントに必要な権限があるか確認
    - 管理者アカウントには全権限があります
    - API キーにはマウント権限を明示的に有効化する必要があります

3. **⚠️⚠️ WebDAV アップロードの問題**：

    - Workers でデプロイした WebDAV では、CF の CDN 制限によりアップロードサイズが約 100MB に制限され、413 エラーが発生する場合があります。
    - Docker デプロイでは、Nginx プロキシ設定を正しく行えばどのアップロードモードでも利用可能です。

</details>

## 🔧 技術スタック

### フロントエンド

- **フレームワーク**: Vue.js 3 + Vite
- **スタイリング**: TailwindCSS
- **エディタ**: Vditor
- **国際化**: Vue-i18n
- **チャート**: Chart.js + Vue-chartjs

### バックエンド

- **ランタイム**: Cloudflare Workers
- **フレームワーク**: Hono
- **データベース**: Cloudflare D1 (SQLite)
- **ストレージ**: 複数の S3 互換サービス（R2、B2、AWS S3 に対応）
- **認証**: JWT トークン + API キー

## 💻 開発

### API ドキュメント

[API ドキュメント](Api-doc.md)

[サーバー直接ファイルアップロード API ドキュメント](Api-s3_direct.md) - サーバー直接ファイルアップロードインターフェースの詳細仕様

### ローカル開発環境のセットアップ

1. **リポジトリをクローン**

   ```bash
   git clone https://github.com/ozuijoy/cloudharbor.git
   cd cloudharbor
   ```

2. **バックエンドのセットアップ**

   ```bash
   cd backend
   npm install
   # Initialize D1 database
   wrangler d1 create cloudharbor-db
   wrangler d1 execute cloudharbor-db --file=./schema.sql
   ```

3. **フロントエンドのセットアップ**

   ```bash
   cd frontend
   npm install
   ```

4. **環境変数の設定**

    - `backend` ディレクトリに `wrangler.toml` を作成して開発用環境変数を設定
    - `frontend` ディレクトリで `.env.development` を設定してフロントエンド環境変数を指定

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

### カスタム Docker ビルド

Docker イメージをカスタマイズしたり開発中にデバッグしたい場合は、以下の手順で手動ビルドできます：

1. **バックエンドイメージのビルド**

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

2. **フロントエンドイメージのビルド**

   ```bash
   # Execute in the project root directory
   docker build -t cloudharbor-frontend:custom -f docker/frontend/Dockerfile .

   # Run the custom built image
   docker run -d --name cloudharbor-frontend \
     -p 80:80 \
     -e BACKEND_URL=http://localhost:8787 \
     cloudharbor-frontend:custom
   ```

3. **開発環境向け Docker Compose**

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

本プロジェクトは Apache License 2.0 の下でライセンスされています。詳細は [LICENSE](LICENSE) ファイルを参照してください。

## ❤️ 貢献
- **コントリビューター**：本プロジェクトに惜しみない貢献をしてくださった以下のコントリビューターの皆様に感謝します！

  [![Contributors](https://contrib.rocks/image?repo=ozuijoy/cloudharbor)](https://github.com/ozuijoy/cloudharbor/graphs/contributors)

**このプロジェクトを気に入っていただけたら、ぜひスター ✨✨ をお願いします。ありがとうございます！**
