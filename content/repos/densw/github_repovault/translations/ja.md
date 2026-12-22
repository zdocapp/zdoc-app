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

RepoVault はローカル環境で動作するオープンソースプロジェクト用ブックマーク集です。GitHub リンクを貼り付けるだけで保存でき、自分の Star も同期できます。リポジトリ名を忘れたときは用途・タグ・個人メモで検索できます。プロジェクト削除が心配な場合はソースバックアップを有効にすればローカルに ZIP を保管できます。

![サンプルデータを使用した RepoVault デスクトップコレクション](docs/images/home.png)

## 日常の使い方

1. **保存**　トップページの入力欄にリポジトリ・ファイル・README・Issue のリンクを 1 行ずつ貼り付けます。リンク保存に Star は不要です。異なる経路から登録された同一リポジトリは統合表示され、具体的なページリンクは詳細画面に残ります。
2. **整理**　カテゴリとタグで用途を記述します。よく使うプロジェクトはピン留めし、自分の利用シーンを一言メモできます。Watching・Fork・ブラウザ履歴からの手動インポートも可能です。
3. **見つける**　「画面録画 GIF」のように検索してみてください。複数語が別々の項目にまたがっていてもヒットします。カテゴリ・取得元・保存日時での絞り込みやローカル README 内検索もできます。
4. **ソース保護**　重要なプロジェクトでソースバックアップを有効にし、初回ダウンロード成功後にローカルファイルを確認してください。ピン留めとソースバックアップは独立して設定できます。

## 同期と更新

| タスク | デフォルト頻度 | 動作 |
| --- | --- | --- |
| 自分の Stars を同期 | デフォルト無効。有効時は起動時チェック・毎時新規チェック・毎日完全照合 | 自分の Stars を読み取れる GitHub Token が必要です。初回同期は分割取得し、完全照合成功後にのみ Star 解除フラグを更新します |
| 保存済み資料の更新 | 毎日（毎週に変更可能） | リンク貼り付けのみの項目を含む有効な全 GitHub 登録項目の概要と README を確認します |
| 重要プロジェクトのバックアップ | 有効化時に即時ダウンロード、以降は資料チェックに連動 | デフォルトブランチのコミット更新時に新しい ZIP をダウンロード・検証し、成功時のみローカルファイルを差し替えます |

サービス停止中は定期タスクを実行せず、再起動後に期限切れの項目を補完チェックします。バックグラウンド処理の競合を避けるため、サービスプロセスは 1 つだけ起動してください。Star 解除でローカル登録は消えず、ゴミ箱移動時は更新を一時停止します。

**各重要プロジェクトでは直近の成功バックアップのみ保持します。** 上流リポジトリへの接続失敗や検証失敗時は既存ローカルファイルを維持します。バックアップ無効化は今後の更新停止のみ行います。完全削除時は ZIP も同時に削除するか確認してください。バックアップには完全な Git 履歴・他ブランチ・サブモジュール・Release 添付ファイルは含まれません。Git LFS 大容量ファイルや外部依存の保管には使わず、過去バージョン復元やローカルドライブ障害対策は別途バックアップしてください。

## クイックスタート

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

ブラウザで [ローカルコレクション](http://127.0.0.1:8011) を開きます。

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

ブラウザで [ローカルコレクション](http://127.0.0.1:8011) を開きます。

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

Docker は実行データをホストへマウントします：

```text
./.env   本地配置和密钥
./data   SQLite 数据库、定期更新的 README、源码 ZIP 和检查状态
./vault  Obsidian Markdown 知识库
./repos  克隆下来的 GitHub 仓库
```

これらのディレクトリはローカル実行成果物であり、公開リポジトリへコミットしないことを推奨します。

## 設定ガイド

`.env.example` を `.env` にコピーして必要に応じて記入してください：

```env
DEEPSEEK_API_KEY=
OPENAI_API_KEY=

GITHUB_TOKEN=
GITHUB_API_BASE_URL=https://api.github.com

DEEPSEEK_MODEL=deepseek-v4-pro
OPENAI_MODEL=gpt-5.5

TRANSLATION_PROVIDER=disabled
```

主な設定項目：

| 設定項目 | 説明 |
| --- | --- |
| `DEEPSEEK_API_KEY` | AI 分類または翻訳フォールバック用の DeepSeek API キー |
| `OPENAI_API_KEY` | AI 分類または翻訳フォールバック用の OpenAI API キー |
| `GITHUB_TOKEN` | API レート制限を引き上げる GitHub Personal Access Token |
| `GITHUB_API_BASE_URL` | GitHub API ベース URL（デフォルト：`https://api.github.com`） |
| `TRANSLATION_PROVIDER` | 中国語 README の取得元（`zdoc`・`api`・`disabled`） |

新規インストールではローカルルール分類が既定となり、外部翻訳は無効です。公開プロジェクトの保存に AI キーは不要です。オンライン分類や翻訳を有効にすると処理に必要な内容が選択サービスへ送信されます。既存環境をアップグレードする際は、意図しない外部呼び出しを避けるため既存設定と `.env` を確認してください。GitHub 取得にはインターネット接続が必要ですが、保存済みコンテンツはオフラインで閲覧できます。

## ローカルストレージ

アップグレード前に既存データをバックアップし、ご自身の `.env` を保持してください。起動時に不足しているデータベース列が自動追加されます。デフォルトパスは以下のとおりです。

| パス | 内容 |
| --- | --- |
| `data/knowledge.db` | SQLite の登録レコード・カテゴリ・タグ・個人メモ・設定 |
| `data/backups/<id>.zip` | 重要プロジェクト向けの唯一の自動ソースバックアップ |
| `data/backups/<id>.md`、`<id>.json` | 最新取得の README とチェック状態 |
| `vault/` | Obsidian で開けるプロジェクトノートとインデックス |
| `repos/` | 手動 Git clone / pull 用の作業ディレクトリ（定期 ZIP バックアップとは独立） |

## API 概要

| メソッド | パス | 説明 |
| --- | --- | --- |
| `POST` | `/api/links` | 1 件以上のリンクを登録 |
| `POST` | `/api/stars` | 自分の Stars を完全同期しソース別に統合 |
| `POST` | `/api/check` | 有効な全 GitHub 登録項目を即時チェック |
| `POST` | `/api/items/{id}/check` | 単一リポジトリをチェック |
| `GET` | `/api/items/{id}/zip` | 保存済みソースアーカイブをダウンロード |
| `POST` | `/api/categories` | カテゴリを作成・調整 |
| `GET` | `/api/items` | リソース一覧を取得 |
| `PATCH` | `/api/items/{id}` | リソース情報を更新 |
| `DELETE` | `/api/items/{id}` | ゴミ箱へ移動 |
| `POST` | `/api/items/{id}/restore` | ゴミ箱から復元 |
| `DELETE` | `/api/items/{id}/permanent` | ゴミ箱レコードを完全削除（`?delete_zip=true` を明示指定した場合のみソース ZIP も削除） |
| `POST` | `/api/items/{id}/reclassify` | 再分類を実行 |
| `POST` | `/api/import/browser-history` | ブラウザ履歴から GitHub リポジトリをインポート |
| `POST` | `/api/import/github` | GitHub Star / Watching / Fork からインポート |
| `POST` | `/api/git/update/{id}` | 単一リポジトリを更新し README を同期 |
| `POST` | `/api/git/update-all` | 全 GitHub リポジトリを更新 |
| `POST` | `/api/readme/backfill` | README の一括補完同期 |
| `GET` | `/api/settings` | 公開設定を取得 |
| `PUT` | `/api/settings` | ローカル設定を更新 |
| `POST` | `/api/github/token` | 現プロセス内の GitHub Token を設定 |
| `DELETE` | `/api/github/token` | 現プロセス内の GitHub Token を削除 |

ブラウザ履歴と GitHub 一括インポート API は `?wait=1` に対応しています。`PATCH /api/items/{id}` で `{"backup_enabled":true}` を送信するとソースバックアップを有効化できます。`PUT /api/settings` で `{"refresh_days":"7","sync_stars":"1"}` を送信すると毎週チェックへの変更と Star 同期の有効化を行えます。

## 開発とテスト

本アプリは Python 3.10+、FastAPI、SQLite、Jinja2、素の JavaScript/CSS で構成されており、フロントエンドビルドは不要です。

```powershell
.\.venv\Scripts\Activate.ps1

python -m pytest
python -m compileall app
node --check app\static\app.js
```

プロジェクト規約：

- バックエンドは FastAPI とローカルファイルシステム優先を維持する。
- フロントエンドは素の JavaScript を使い、Node ビルドチェーンを導入しない。
- 設定追加時は `.env.example` と README を同時に更新する。
- API や重要挙動を追加する際は pytest を追加する。
- `.env`、データベース、個人ナレッジベース、クローン済みリポジトリ、キャッシュディレクトリをコミットしない。

## セキュリティ上の注意

以下はコミットしないでください：

- `.env`
- `data/`
- `vault/`
- `repos/`
- `.venv/`
- `.idea/`
- `.pytest_cache/`
- あらゆる API キー、GitHub Token、秘密鍵、Cookie、ブラウザ履歴データベース

リポジトリ内の `.env.example` には空欄のみを残し、実際のシークレットはローカルの `.env` または環境変数にのみ保管してください。

GitHub Token には最小権限を推奨します。公開リポジトリの README 同期は公開コンテンツの読み取りのみで十分です。プライベートリポジトリにアクセスする場合は必要に応じて読み取り専用権限を付与してください。

## よくある質問

### GitHub API 403 またはレート制限超過

`.env` に `GITHUB_TOKEN` を設定するか、設定画面で GitHub Personal Access Token を一時的に貼り付けて再試行してください。

### 中国語 README が生成されない

`TRANSLATION_PROVIDER` を確認してください：

- `zdoc`：収録済みの公開リポジトリページから訳文を取得します。「設定 → 分類と翻訳 → README 翻訳」で `zdoc` を選んで保存し、プロジェクト詳細で「今すぐチェック」をクリックしてください。定期チェックでも訳文が更新されます。中国語ファイル `README_ZH.md` はローカルのプロジェクトノートの横に保存され、詳細ページから閲覧・ダウンロードできます。上流リポジトリへ送信したり、ソース ZIP を改変したりすることはありません。未収録や取得失敗時は既存ファイルを保持します。
- `api`：設定済みの DeepSeek または OpenAI で翻訳します。
- `disabled`：上流のオリジナル README とリポジトリ内の既存中国語 README のみ保存します。

## ライセンス

本プロジェクトは [MIT License](LICENSE) の下で公開されています。元の著作権表示とライセンス文を保持する限り、自由に利用・複製・改変・配布できます。
