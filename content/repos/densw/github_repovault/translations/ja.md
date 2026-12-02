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

GitHub RepoVault は、ローカルファーストの GitHub リソースナレッジベースツールです。GitHub リポジトリ、記事、動画リンクを収集し、メタデータを自動取得して分類・整理し、リポジトリの README を Obsidian でそのまま開ける Markdown ナレッジベースとして同期します。

オープンソースプロジェクトを頻繁にスターし、Star / Watching / Fork のリソースをローカルの資料ライブラリとして蓄積したい方に適しています。すべての実行データはデフォルトでローカルマシンに保存され、API キーと GitHub Token は環境変数または `.env` からのみ読み込まれ、データベースには書き込まれません。

## 画面プレビュー

![RepoVault ホームプレビュー](https://github.com/densw/github_repovault/blob/main/docs/images/home.png?raw=true)

## 主な機能

- リンクの一括インポート：複数の URL の手動貼り付けに対応。
- GitHub アカウントインポート：Star、Watching、Fork したリポジトリのインポートに対応。
- ブラウザ履歴インポート：ローカルのブラウザ履歴からアクセスした GitHub リポジトリを抽出。
- README 同期：上流リポジトリの元の `README.md` を優先して保存。
- 中国語 README：ネイティブの中国語 README が見つかった場合は `README_ZH.md` として保存し、zdoc 経由で同期された中国語版を取得することも可能。
- AI 支援分類：DeepSeek または OpenAI を使用して分類、要約、タグ、保存理由を生成可能。キーがない場合はオフラインのフォールバック分類を使用。
- Obsidian フレンドリー：`カテゴリ/サブカテゴリ/リソース名` の形式で Markdown ディレクトリとインデックスを生成。
- ローカル Git メンテナンス：保存済みの GitHub リポジトリをローカルの `repos/` に clone / pull 可能。
- ローカル Web UI：FastAPI + Jinja2 テンプレート + バニラ JavaScript で構築され、フロントエンドのビルドプロセスは不要。

## 技術スタック

- Python 3.10+
- FastAPI
- SQLite
- Jinja2
- バニラ JavaScript / CSS
- pytest
- Docker / Docker Compose

## クイックスタート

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

ブラウザで開く：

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

ブラウザで開く：

```text
http://127.0.0.1:8011
```

## Docker 起動

```bash
git clone https://github.com/densw/github_repovault.git
cd github_repovault
cp .env.example .env
docker compose up --build
```

デフォルトのサービスアドレス：

```text
http://127.0.0.1:8011
```

Docker は実行データをホストにマウントします：

```text
./.env   本地配置和密钥
./data   SQLite 数据库
./vault  Obsidian Markdown 知识库
./repos  克隆下来的 GitHub 仓库
```

これらのディレクトリはローカルの実行成果物であるため、公開リポジトリへのコミットは推奨されません。

## 設定説明

`.env.example` を `.env` にコピーした後、必要に応じて記入してください：

```env
DEEPSEEK_API_KEY=
OPENAI_API_KEY=

GITHUB_TOKEN=
GITHUB_API_BASE_URL=https://api.github.com

DEEPSEEK_MODEL=deepseek-v4-pro
OPENAI_MODEL=gpt-5.5

TRANSLATION_PROVIDER=zdoc
```

主な設定項目：

| 設定項目 | 説明 |
| --- | --- |
| `DEEPSEEK_API_KEY` | AI 分類または翻訳フォールバック用の DeepSeek API Key |
| `OPENAI_API_KEY` | AI 分類または翻訳フォールバック用の OpenAI API Key |
| `GITHUB_TOKEN` | API レート制限を引き上げるための GitHub Personal Access Token |
| `GITHUB_API_BASE_URL` | GitHub API アドレス（デフォルトは `https://api.github.com`） |
| `TRANSLATION_PROVIDER` | 中国語 README の取得元（`zdoc`、`api`、`disabled` から選択） |

AI キーを設定しない場合でもプロジェクトは動作し、分類と要約にはオフラインルールがフォールバックとして使用されます。

## ワークフロー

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

コアディレクトリの役割：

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

## API 概要

| メソッド | パス | 説明 |
| --- | --- | --- |
| `POST` | `/api/links` | 1 つ以上のリンクを送信 |
| `GET` | `/api/items` | リソース一覧を取得 |
| `PATCH` | `/api/items/{id}` | リソース情報を編集 |
| `DELETE` | `/api/items/{id}` | ゴミ箱へ移動 |
| `POST` | `/api/items/{id}/restore` | ゴミ箱から復元 |
| `DELETE` | `/api/items/{id}/permanent` | インデックス記録を完全に削除 |
| `POST` | `/api/items/{id}/reclassify` | 再分類 |
| `POST` | `/api/import/browser-history` | ブラウザ履歴から GitHub リポジトリをインポート |
| `POST` | `/api/import/github` | GitHub Star / Watching / Fork からインポート |
| `POST` | `/api/git/update/{id}` | 単一リポジトリを更新し README を同期 |
| `POST` | `/api/git/update-all` | すべての GitHub リポジトリを更新 |
| `POST` | `/api/readme/backfill` | README を一括補完同期 |
| `GET` | `/api/settings` | 公開設定を表示 |
| `PUT` | `/api/settings` | ローカル設定を更新 |
| `POST` | `/api/github/token` | 現在のプロセス内の GitHub Token を設定 |
| `DELETE` | `/api/github/token` | 現在のプロセス内の GitHub Token を消去 |

インポート API は `?wait=1` に対応しており、スクリプトがタスク完了を待機しやすくなっています。

## 開発とテスト

```powershell
.\.venv\Scripts\Activate.ps1

python -m pytest
python -m compileall app
node --check app\static\app.js
```

プロジェクト規約：

- バックエンドは FastAPI サービスとローカルファイルシステム優先を維持する。
- フロントエンドはバニラ JavaScript を使用し、Node ビルドチェーンを導入しない。
- 新しい設定を追加する場合は `.env.example` と README を同時に更新する。
- 新しいエンドポイントや重要な動作を追加する場合は pytest を追加する。
- `.env`、データベース、個人用ナレッジベース、クローン済みリポジトリ、キャッシュディレクトリをリポジトリにコミットしない。

## セキュリティについて

以下の内容はコミットしないでください：

- `.env`
- `data/`
- `vault/`
- `repos/`
- `.venv/`
- `.idea/`
- `.pytest_cache/`
- あらゆる API キー、GitHub Token、秘密鍵、Cookie、ブラウザ履歴データベース

リポジトリ内の `.env.example` には空のフィールドのみを残し、実際のシークレットはローカルの `.env` またはシステム環境変数にのみ配置してください。

GitHub Token には最小権限の使用を推奨します。公開リポジトリの README 同期には通常パブリックコンテンツの読み取り権限のみで十分です。プライベートリポジトリにアクセスする場合は、必要に応じて読み取り専用権限のみを付与してください。

## よくある質問

### GitHub API 403 またはレート制限不足

`.env` に `GITHUB_TOKEN` を設定するか、設定ページに一時的に GitHub Personal Access Token を貼り付けて再試行してください。

### 中国語 README が生成されない

`TRANSLATION_PROVIDER` を確認してください：

- `zdoc`：zdoc から中国語 README の取得を試みます。
- `api`：設定済みの DeepSeek または OpenAI を使用して翻訳します。
- `disabled`：上流の元の README とリポジトリ内に既存の中国語 README のみを保存します。

## ライセンス

本プロジェクトは [MIT License](LICENSE) に基づいて公開されています。元の著作権表示およびライセンス条文を保持する限り、本プロジェクトのコードを自由に使用、複製、改変、配布できます。
