<div align="center">

<img src="https://img.pub/p/e810c5680509b4f051a5.png" width="128" alt="LandPPT Logo" />

# LandPPT

大規模言語モデル（LLM）ベースのプレゼンテーション生成プラットフォーム。トピックを入力するかドキュメントをアップロードするだけで、編集可能な HTML / SVG スライドを生成し、発表原稿、スライドごとの音声吹き替え、解説動画、マルチフォーマット出力に対応します。

[![GitHub stars](https://img.shields.io/github/stars/sligter/LandPPT?style=flat-square)](https://github.com/sligter/LandPPT/stargazers)
[![GitHub forks](https://img.shields.io/github/forks/sligter/LandPPT?style=flat-square)](https://github.com/sligter/LandPPT/network)
[![GitHub issues](https://img.shields.io/github/issues/sligter/LandPPT?style=flat-square)](https://github.com/sligter/LandPPT/issues)
[![License](https://img.shields.io/badge/license-Apache%202.0-blue.svg?style=flat-square)](LICENSE)
[![Python](https://img.shields.io/badge/python-3.11+-blue.svg?style=flat-square)](https://www.python.org)
[![FastAPI](https://img.shields.io/badge/FastAPI-0.104+-green.svg?style=flat-square)](https://fastapi.tiangolo.com)
[![Docker](https://img.shields.io/badge/docker-supported-blue.svg?style=flat-square)](https://hub.docker.com/r/bradleylzh/landppt)

**簡体字中国語** · [English](README_EN.md) · 現在のバージョン `0.6.0`

<!-- Keep these links. Translations will automatically update with the README. -->
[Deutsch](https://zdoc.app/de/sligter/LandPPT) | 
[Español](https://zdoc.app/es/sligter/LandPPT) | 
[Français](https://zdoc.app/fr/sligter/LandPPT) | 
[日本語](https://zdoc.app/ja/sligter/LandPPT) | 
[한국어](https://zdoc.app/ko/sligter/LandPPT) | 
[Português](https://zdoc.app/pt/sligter/LandPPT) | 
[Русский](https://zdoc.app/ru/sligter/LandPPT)

[ドキュメント](http://landppt-doc.52yyds.top/docs) · [Docker Hub](https://hub.docker.com/r/bradleylzh/landppt) · [Issues](https://github.com/sligter/LandPPT/issues) · [Discussions](https://github.com/sligter/LandPPT/discussions) · [デプロイガイド](deploy/README.md)

</div>

## ❤️ スポンサー

本プロジェクトは <a href="https://a6api.ai/?auth=register&aff=SiOW">A6API（A6 Token 取引所）</a> のスポンサー提供により支援されています · **[スポンサー掲載をご希望ですか？](mailto:ai@yydsapp.com)**

<details open>
<summary>クリックして折りたたむ</summary>

<table>
  <tr>
    <td width="300"><a href="https://a6api.ai/?auth=register&aff=SiOW"><img src="assets/sponsors/a6api.jpg" alt="A6API（A6 Token 取引所）" width="280"></a></td>
    <td>
      <strong>AI Token 取引プラットフォーム · 圧倒的コスパの Token マーケット</strong><br>
      🛒 <strong>多数のプロバイダーが競合、一括で価格比較</strong>：GPT レートは最小 0.01 倍から。スマートルーティングが高速かつ低コストなチャネルを自動選択し、1 つのキーで全モデルを利用可能<br>
      🛡 <strong>正規チャネル保証、偽造時は 10 倍補償</strong>：水増し・偽造・トークン数の虚偽表示を厳格に検査し、低価格でも品質は妥協なし<br>
      🎁 <strong>毎日 1,000 万トークン無料</strong>：毎日自動リセットで毎日利用可能。友人を 1 名招待して登録されるたびにさらに 1,000 万トークンを付与（有効期限なし）
    </td>
  </tr>
</table>

</details>

## 画面プレビュー

<table>
  <tr>
    <td width="50%" align="center">
      <img src="assets/screenshots/home.png" alt="製品紹介ページ" />
      <br /><sub>製品紹介ページ</sub>
    </td>
    <td width="50%" align="center">
      <img src="assets/screenshots/dashboard.png" alt="作成ホームと最近のプロジェクト" />
      <br /><sub>作成ホームと最近のプロジェクト</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" align="center">
      <img src="assets/screenshots/editor.png" alt="編集ワークスペース：古代ローマテーマ" />
      <br /><sub>編集ワークスペースと AI アシスタント（例 1）</sub>
    </td>
    <td width="50%" align="center">
      <img src="assets/screenshots/editor-2.png" alt="編集ワークスペース：ジャケットテーマ" />
      <br /><sub>編集ワークスペースと AI アシスタント（例 2）</sub>
    </td>
  </tr>
</table>

<details>
<summary>さらにプレビューを見る（原稿生成 / エクスポート結果）</summary>

<p align="center">
  <img src="https://img.pub/p/c53b752e0a6833c0ee87.png" alt="原稿生成の例" />
  <br /><sub>原稿生成</sub>
</p>
<p align="center">
  <img src="https://img.pub/p/62694101810bfa472db9.png" alt="エクスポート結果の例" />
  <br /><sub>エクスポート結果</sub>
</p>

</details>

## 主な機能

- **マルチフォーマット文書解析とリサーチ**：`.pdf`、`.docx`、`.xlsx`、`.pptx`、`.md`、`.txt`、`.jpg`、`.jpeg`、`.png` に対応（Office ファイルは MarkItDown ベースで解析するため、編集可能なテキストが含まれている必要があります。`.doc` / `.xls` / `.ppt` は非対応）。Tavily および SearXNG を用いた Web 検索・要約にも対応しています。
- **デュアルモードのスライド生成**：
  - *標準モード（HTML）*：要件確認 → アウトライン編集 → タスク追跡 → HTML スライドの並列生成に対応。グローバルマスターテンプレート、シーンテンプレート、AI サイドバー対話編集をサポートします。
  - *高速モード（SVG テンプレートパック）*：AI が構造化コンテンツを生成した後、再利用可能なテンプレートパックのレイアウトをマッチングして SVG コンポーネントを流し込みます。内蔵パック、インポートパック、`.pptx` / `.potx` / `.ppsx` からの作成（「ビジュアル再現」または「元のスライド背景を保持」、1 ファイル最大 50 MB / 40 ページ）、および AI による自動作成に対応します。
- **マルチモデル対応と役割別ルーティング**：OpenAI、Anthropic Claude、Google Gemini、Azure OpenAI、Ollama、および OpenAI 互換 API（DeepSeek、Moonshot、Qwen など）に対応。アウトライン、スライド、編集、テンプレート、原稿ごとに使用するモデルを個別に指定できます。
- **マルチソース画像生成・取得**：ローカル画像ライブラリ、Pixabay / Unsplash、AI 画像生成（OpenAI DALL·E、Gemini、SiliconFlow、Pollinations）を統合。デフォルトでは無効化されています（`ENABLE_IMAGE_SERVICE=true` で有効化）。
- **発表原稿・音声吹き替え・解説動画**：DOCX / Markdown / PPT ノート形式の原稿を生成。Edge-TTS、Fish Audio、ComfyUI Qwen3-TD によるスライドごとの音声合成に対応し、`ffmpeg` を通じて 1080p（30/60fps）の MP4 動画および字幕をエクスポート可能。公開共有ページでも音声と字幕の再生に対応します。
- **アカウント管理とマルチテナントデプロイ**：ユーザー名／メールアドレスによるログイン、GitHub / Linux Do OAuth、メール認証、登録レート制限、Cloudflare Turnstile、オプションのクレジットシステムに対応。バックグラウンド処理（PDF / PPTX / 動画）は Worker による非同期実行をサポートします。
- **自動化連携**：Streamable HTTP MCP サーバー、OpenAI 互換エンドポイント（`/v1/chat/completions`、`/v1/completions`、`/v1/models`）、および API Key 認証付き REST API を内蔵しています。

### PPTX およびその他のエクスポート方式

PDF、HTML、画像、DOCX、Markdown に加え、PPTX では以下の 5 種類のエクスポート方式に対応しています。

| エクスポート方式 | 対象スライド | 特徴 | 追加依存 |
| :--- | :--- | :--- | :--- |
| クライアントサイド PPTX（Beta） | HTML ページ | ブラウザ内で変換し、テキストおよび対応図形を編集可能 | なし |
| SVG ネイティブオブジェクト PPTX | SVG ページ | テキストと図形を PowerPoint ネイティブオブジェクトへ変換 | なし |
| SVG ベクター忠実 PPTX | SVG ページ | 1 ページあたり 1 つの完全な SVG レイヤーとして出力し、再現性を向上 | なし |
| 画像ベース PPTX | すべて | サーバー側スクリーンショット方式。複雑なレイアウトの再現性が最も高いが、ページ内は編集不可 | なし |
| 標準 PPTX（旧方式） | HTML ページ | 管理者が有効化しライセンスを設定した場合のみ表示 | `APRYSE_LICENSE_KEY` |

## クイックスタート

### 動作要件

- Python 3.11+（ローカルソース実行時）
- Node.js 22.12+（ローカルソースでフロントエンド資産をビルドする場合に必須）
- SQLite 3（ローカルのデフォルト、外部データベース不要）
- `ffmpeg`（解説動画をエクスポートする場合に必須）
- Docker & Docker Compose（コンテナデプロイ時は任意）

### 方法 1：ローカル実行（uv）

```bash
git clone https://github.com/sligter/LandPPT.git
cd LandPPT

# Ant Design フロントエンド資産をビルド
npm ci --prefix frontend
npm run build --prefix frontend

# Python 依存関係をインストール
uv sync --extra dev

# 設定を初期化（少なくとも 1 つの AI プロバイダーの API Key を設定）
cp .env.example .env

# 启动服务（默认 http://localhost:8000，SQLite + 内存缓存）
uv run python run.py
```

<details>
<summary>pip を使用してインストール（uv なし）</summary>

```bash
git clone https://github.com/sligter/LandPPT.git
cd LandPPT

python -m venv venv
# Windows: venv\Scripts\activate
# macOS / Linux: source venv/bin/activate

npm ci --prefix frontend
npm run build --prefix frontend
pip install -e .
cp .env.example .env
python run.py
```

</details>

### 方法 2：Docker Compose（本番推奨）

`docker-compose.yml` は `landppt`（Web）、`worker`、PostgreSQL、Valkey、RustFS（自動バケット作成の `rustfs-init` を含む）、および `pptx-renderer` を一括オーケストレーションします。

```bash
cp .env.example .env
# 本番起動前に最低限変更すべき項目：AI API Key、SECRET_KEY、POSTGRES_PASSWORD

docker compose up -d
docker compose logs -f landppt
```

- Web UI：`http://localhost:8000`（`LANDPPT_PORT` で変更可能）
- API ドキュメント：`http://localhost:8000/docs`
- ヘルスチェック：`http://localhost:8000/health`
- RustFS コンソール：`http://localhost:9001`（旧変数 `MINIO_ROOT_USER` / `MINIO_ROOT_PASSWORD` 互換）

> 本番向け Compose では管理者の自動初期化がデフォルトで無効です。初回デプロイ時は `LANDPPT_BOOTSTRAP_ADMIN_ENABLED=true` と管理者アカウント・パスワードを設定し、ログイン後に速やかに変更または無効化してください。

### 方法 3：Docker シングルコンテナ

```bash
# 先にカレントディレクトリへ .env を用意（最低限 AI API Key を含むこと）
docker pull bradleylzh/landppt:latest

docker run -d \
  --name landppt \
  -p 8000:8000 \
  -v $(pwd)/.env:/app/.env \
  -v landppt_data:/app/data \
  -v landppt_uploads:/app/uploads \
  -v landppt_reports:/app/research_reports \
  -v landppt_cache:/app/temp \
  -v landppt_lib:/app/lib \
  bradleylzh/landppt:latest
```

### 方法 4：Railway ワンクリックデプロイ

[![Deploy on Railway](https://railway.com/button.svg)](https://railway.com/deploy/landppt-ai-presentations)

公式の `bradleylzh/landppt` イメージと PostgreSQL によるシングルノード構成でデプロイされ、ファイルは `/app/data` 永続ボリュームに保存されます。デプロイごとにランダムな `SECRET_KEY` と管理者パスワードが自動生成されます（環境変数 `LANDPPT_BOOTSTRAP_ADMIN_PASSWORD` を参照）。

<details>
<summary>開発用ホットリロード・フロントエンドデバッグ・UI リグレッションテスト</summary>

```bash
cp .env.example .env
npm ci --prefix frontend
npm run build --prefix frontend
docker compose -f docker-compose-dev.yaml up -d --build
```

- 開発用 Compose はローカルソースをマウントしてホットリロードを有効にし、デフォルトの初期アカウント `admin` / `admin123` を作成します（ローカル利用限定）。
- フロントエンドソースは `frontend/` にあり、ビルド出力先は `src/landppt/web/static/antd/` です。開発時は `npm run dev --prefix frontend` でウォッチビルドを実行できます。
- 隔離 UI リグレッションテストを実行する前に Chromium をインストールしてください。

```bash
uv run --extra dev python -m playwright install chromium
uv run --extra dev pytest tests/test_app_ui.py tests/test_antd_ui.py tests/test_antd_projects_ui.py tests/test_antd_account_ui.py tests/test_antd_admin_ui.py tests/test_antd_admin_management_ui.py tests/test_antd_community_ui.py tests/test_antd_images_ui.py tests/test_antd_templates_ui.py tests/test_antd_creation_research_ui.py tests/test_antd_home_generator_ui.py tests/test_antd_presentation_ui.py tests/test_antd_todo_ui.py tests/test_antd_editor_ui.py tests/test_antd_remaining_ui.py tests/test_template_package_workspace_ui.py -q
```

</details>

### データベースマイグレーション

デフォルトでは起動時に自動検知してマイグレーションを実行します（`LANDPPT_AUTO_MIGRATE_ON_STARTUP=false` で無効化可能）。複数ノードでデータベースを共有している場合や、旧バージョンからテンプレートパック機能へアップグレードする場合（マイグレーション `019` では旧テンプレートへ `template_kind` などのフィールドを追加し、バージョンテーブルを新規作成します）は、新バージョンを起動する前に単独でマイグレーションを実行することを推奨します。

```bash
uv run python -m landppt.cli migrate
# Compose 環境：
# docker compose exec landppt python -m landppt.cli migrate
```

Helm および Argo CD における共有ストレージ、レンダラー分離、マイグレーション Job の詳細は [deploy/README.md](deploy/README.md#helm-and-argo-cd) を参照してください。

## 設定ガイド

全環境変数は [`.env.example`](.env.example)、ソースコード上の定義は `src/landppt/core/config.py` を参照してください。

### 最小設定（ローカル）

```env
DEFAULT_AI_PROVIDER=openai
OPENAI_API_KEY=your_openai_api_key_here
# ANTHROPIC_API_KEY / GOOGLE_API_KEY / ローカル Ollama も利用可能

HOST=0.0.0.0
PORT=8000
```

### 本番環境で必須の変更項目

```env
SECRET_KEY=replace-with-long-random-string
POSTGRES_PASSWORD=replace-with-strong-password

LANDPPT_BOOTSTRAP_ADMIN_ENABLED=false
# 初回デプロイ時のみ一時的に true にし、管理者アカウントとパスワードを指定
# LANDPPT_BOOTSTRAP_ADMIN_USERNAME=
# LANDPPT_BOOTSTRAP_ADMIN_PASSWORD=

LANDPPT_API_KEY=replace-with-strong-random-key
# 複数キー形式：LANDPPT_API_KEYS=admin:prod-key,robot:n8n-key

# 本番用データベースおよびキャッシュ
# DATABASE_URL=postgresql://landppt:password@localhost:5432/landppt
# CACHE_BACKEND=valkey
# VALKEY_URL=valkey://localhost:6379
```

### よく使うオプション設定

```env
# 役割ごとのモデル割り当て
OUTLINE_MODEL_NAME=gpt-4o-mini
SLIDE_GENERATION_MODEL_NAME=gpt-4o
SPEECH_SCRIPT_MODEL_NAME=gpt-4o-mini

# ディープリサーチ
TAVILY_API_KEY=
# SEARXNG_HOST=http://localhost:8888
# RESEARCH_PROVIDER=tavily   # tavily | searxng | both

# 画像サービス（デフォルト無効）
ENABLE_IMAGE_SERVICE=true
PIXABAY_API_KEY=
UNSPLASH_ACCESS_KEY=
SILICONFLOW_API_KEY=

# TTS 音声吹き替え（任意）
# FISH_AUDIO_API_KEY=
# FISH_AUDIO_MODEL_ID=s2.1-pro-free
# FISH_AUDIO_REFERENCE_ID=
# COMFYUI_BASE_URL=http://127.0.0.1:8188
# COMFYUI_TTS_WORKFLOW_PATH=tests/Qwen3-TD-TTS.json

# アカウント / OAuth / クレジット / 旧版 PPTX エクスポート
# ENABLE_USER_REGISTRATION=true
# GITHUB_OAUTH_ENABLED=false
# ENABLE_CREDITS_SYSTEM=false
# APRYSE_LICENSE_KEY=
```

## 依存関係と機能境界

| 機能 | 必須依存 | 備考 |
| :--- | :--- | :--- |
| 基本生成（アウトライン / HTML PPT） | 少なくとも 1 つの AI Provider Key | ローカル Ollama によるオフライン推論も利用可能 |
| ディープリサーチ | `TAVILY_API_KEY` または SearXNG | 任意 |
| Web / AI 画像挿入 | `ENABLE_IMAGE_SERVICE=true` + 対応 Key | デフォルト無効 |
| PPTX からテンプレートパック作成 | LibreOffice `pptx-renderer` + テンプレートモデル | Compose に内蔵済み。ビジュアル再現にはマルチモーダル画像入力対応モデルが必要 |
| 解説動画エクスポート（MP4） | `ffmpeg` | ComfyUI / Fish Audio TTS は任意 |
| 旧版標準 PPTX エクスポート | `APRYSE_LICENSE_KEY`（商用ライセンス） | デフォルト無効。クライアントサイドエクスポートはこれに依存しない |
| 本番マルチユーザー・非同期タスク | PostgreSQL + Valkey + RustFS + Worker | `docker-compose.yml` の利用を推奨 |

## MCP と自動化連携

LandPPT にログイン後、`プロフィール → API Key`（`/auth/profile#apikeys`）で新しいキーを作成し、`プロフィール → MCP 設定`（`/auth/profile#mcp`）から `Bearer ` プレフィックス付きのヘッダー値をコピーします。Streamable HTTP に対応するエージェントで以下を設定してください。

| フィールド | 値 |
| :--- | :--- |
| サーバー名 | `LandPPT` |
| タイプ | Streamable HTTP（URL に接続） |
| URL | `http://127.0.0.1:8000/mcp` |
| リクエストヘッダー | `Authorization: Bearer <API Key>`（または `X-API-Key: <API Key>`） |

主なツールと動作仕様：

- **生成フロー**：`landppt_create_project` → `landppt_generate`（`outline`、`free_template`、`slides` の順に実行。テンプレートパック選択済みプロジェクトは `free_template` をスキップ）→ `landppt_confirm_template` → `landppt_get_task`。
- **ファイルのエクスポート**：`project_id` と `format` を指定して `landppt_export` を呼び出します。`pptx_client` はサーバー側 Chromium 内でエディターの変換エンジンを実行し、Apryse なしで保存済み HTML スライドを編集可能な PPTX へ出力します。`html` は HTML ZIP を出力します。`pdf` および旧版標準 `pptx` の使い方は従来どおりです。
- **ファイルのダウンロード**：`landppt_get_task(task_id)` で進捗を確認します。タスク完了後、`download_url` は同一アカウントの API Key またはブラウザのログインセッションでダウンロードできます。ログイン不要でダウンロードしたい場合は、`html` または `pptx_client` タスクに対して `landppt_get_download(task_id, confirm=true)` を呼び出してください。リンクは 15 分間有効で、リンク保持者であれば該当 1 ファイルをダウンロード可能です。再発行すると古いリンクは無効になります。
- **その他の操作の検索・実行**：`landppt_search` / `landppt_describe` / `landppt_call` を通じて、編集・画像挿入・原稿・音声吹き替えなどのエンドポイントを呼び出せます（MCP の 1 リクエスト上限は 4 MiB です。大容量ファイルは Web UI または REST でアップロードしてください）。
- **権限とセキュリティ**：API キーはアカウント権限を継承します（MP4 エクスポートと無人実行フローには管理者権限が必要）。プロジェクト削除、バージョン復元、公開共有リンク生成には `confirm=true` の指定が必要です。
- **リモートアクセスと Helm**：デフォルトではローカル Host のみを受け付けます。リモートデプロイ時は HTTPS を構成し、`LANDPPT_MCP_HOSTS=ppt.example.com` を設定してください（複数ドメインはカンマ区切り、非標準ポートはポート番号を含めます）。`LANDPPT_ENABLE_MCP=false` で MCP を無効化できます。Helm ではデフォルトで MCP が無効です。

## プロジェクト構成

```text
LandPPT/
├── src/
│   ├── landppt/          # FastAPI メインアプリ（api / web / services / database / core）
│   └── summeryanyfile/   # 文書解析・要約ワークフロー
├── frontend/             # Ant Design + Vite フロントエンドソース
├── assets/screenshots/   # README プレビュー用スクリーンショット
├── deploy/               # デプロイ手順と運用設定
├── helm/                 # Helm Chart
├── docs/                 # 個別機能の設定ドキュメント
├── tests/                # ユニットテストおよび UI リグレッションテスト
├── docker-compose.yml    # 本番用 Compose（Web + Worker + PG + Valkey + RustFS + Renderer）
└── docker-compose-dev.yaml
```

## よくある質問

**リバースプロキシ経由でアクセスしても画像リンクが `localhost:8000` を指したままになる場合は？**  
`https://your-domain.com/ai-config` を開き、「アプリ設定 → ベース URL (`BASE_URL`)」に公開ドメインを入力して保存してください。詳細は [docs/base_url_configuration.md](docs/base_url_configuration.md) を参照してください。

**アップグレード後にテンプレート一覧やテンプレートパック API が 500 エラーを返す場合は？**  
アプリログとマイグレーション Job のログを確認し、マイグレーション `019` が完了しているか確かめてください。未完了の場合は [データベースマイグレーション](#数据库迁移) に従って手動実行してください。

**高速モードで Jev を別途設定する必要はありますか？**  
不要です。デフォルトでは既存の AI モデルまたはルールでレイアウトを選択します。独立した判定モデルを使いたい場合は、「システム設定 → 判定モデル設定」でプロトコル、エンドポイント URL、モデル、キーを入力して接続テストを行ってください。

**ソース実行やシングルコンテナ環境で PPTX テンプレートパックのレンダリングを有効にする方法は？**  
別途 [docker-compose-pptx-renderer.yaml](docker-compose-pptx-renderer.yaml) を起動し、アプリの `LANDPPT_PPTX_RENDER_SPOOL` がレンダラーと同じ共有ディレクトリを指すように設定したうえで、コンテナユーザー間の読み書き権限を一致させてください。レンダラー側の HTTP ポート公開は不要です。

**Fish Audio の解説音声はどう設定しますか？**  
「生成パラメータ → TTS 音声合成 → Fish Audio」に API Key を入力し、エディターの解説ツールまたは無人実行設定で Fish Audio を選択してください（デフォルトモデルは `s2.1-pro-free`、音声 ID は空欄のままで問題ありません）。

## コントリビューションとスポンサー

[Issues](https://github.com/sligter/LandPPT/issues) からの不具合報告や Pull Request の提出を歓迎します（`feat(outline): ...` / `fix(web): ...` のような Conventional Commits 形式に従ってください）。

1. 本リポジトリを Fork し、ブランチを作成（`git checkout -b feat/your-feature`）
2. 変更をコミットし、関連する pytest テストを実行
3. 検証コマンドを添えて Pull Request を作成（UI やテンプレート変更を含む場合はスクリーンショットを添付）

スポンサーをご検討の方は [ai@yydsapp.com](mailto:ai@yydsapp.com) までご連絡いただくか、[Discussions](https://github.com/sligter/LandPPT/discussions) でご相談ください。

[Linux Do](https://linux.do/) — 開発者によって作られ、開発者のためにあるコミュニティ。

## ライセンス

本プロジェクトは [Apache License 2.0](LICENSE) のもとでオープンソース公開されています。オプションの Apryse 標準 PPTX エクスポートは独自の商用ライセンス条件に従うため、有効化する前にご自身でコンプライアンスをご確認ください。

<details>
<summary>Star History</summary>

[![Star History Chart](https://api.star-history.com/svg?repos=sligter/LandPPT&type=Date)](https://www.star-history.com/#sligter/LandPPT&Date)

</details>
