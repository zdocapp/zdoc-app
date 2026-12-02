# Final Review Agent

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/assets/readme-hero-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="docs/assets/readme-hero-light.svg">
  <img alt="Final Review Agent：コース資料から出典付きノート、模擬テスト、弱点復習へ" src="docs/assets/readme-hero-light.svg" width="1200">
</picture>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://readme-typing-svg.demolab.com/?font=Noto+Sans+SC&amp;size=22&amp;duration=3500&amp;pause=1200&amp;color=9FDDBD&amp;vCenter=true&amp;width=720&amp;height=48&amp;lines=%E6%8A%8A%E8%AF%BE%E7%A8%8B%E8%B5%84%E6%96%99%E6%95%B4%E7%90%86%E6%88%90%E6%9C%89%E6%9D%A5%E6%BA%90%E7%9A%84%E5%A4%8D%E4%B9%A0%E7%AC%94%E8%AE%B0%3B%E5%9B%B4%E7%BB%95%E8%80%83%E8%AF%95%E9%87%8D%E7%82%B9%EF%BC%8C%E7%94%9F%E6%88%90%E6%A8%A1%E6%8B%9F%E6%B5%8B%E9%AA%8C%3B%E8%BF%BD%E8%B8%AA%E9%94%99%E9%A2%98%E4%B8%8E%E8%96%84%E5%BC%B1%E7%82%B9%EF%BC%8C%E8%AE%A9%E4%B8%8B%E4%B8%80%E6%AC%A1%E5%A4%8D%E4%B9%A0%E6%9B%B4%E6%9C%89%E6%96%B9%E5%90%91">
  <img alt="コース資料を出典付きの復習ノートに整理。試験の重点に沿って模擬テストを生成。誤答と弱点を追跡し、次の復習をより的確に。" src="https://readme-typing-svg.demolab.com/?font=Noto+Sans+SC&amp;size=22&amp;duration=3500&amp;pause=1200&amp;color=286B59&amp;vCenter=true&amp;width=720&amp;height=48&amp;lines=%E6%8A%8A%E8%AF%BE%E7%A8%8B%E8%B5%84%E6%96%99%E6%95%B4%E7%90%86%E6%88%90%E6%9C%89%E6%9D%A5%E6%BA%90%E7%9A%84%E5%A4%8D%E4%B9%A0%E7%AC%94%E8%AE%B0%3B%E5%9B%B4%E7%BB%95%E8%80%83%E8%AF%95%E9%87%8D%E7%82%B9%EF%BC%8C%E7%94%9F%E6%88%90%E6%A8%A1%E6%8B%9F%E6%B5%8B%E9%AA%8C%3B%E8%BF%BD%E8%B8%AA%E9%94%99%E9%A2%98%E4%B8%8E%E8%96%84%E5%BC%B1%E7%82%B9%EF%BC%8C%E8%AE%A9%E4%B8%8B%E4%B8%80%E6%AC%A1%E5%A4%8D%E4%B9%A0%E6%9B%B4%E6%9C%89%E6%96%B9%E5%90%91" width="720" height="48">
</picture>

[![Python 3.11+](https://img.shields.io/badge/Python-3.11%2B-3776AB?style=flat-square&logo=python&logoColor=white)](pyproject.toml)
[![LangGraph](https://img.shields.io/badge/LangGraph-%E6%99%BA%E8%83%BD%E5%B7%A5%E4%BD%9C%E6%B5%81-286B59?style=flat-square)](docs/architecture.md)
[![PostgreSQL + pgvector](https://img.shields.io/badge/PostgreSQL-pgvector-4169E1?style=flat-square&logo=postgresql&logoColor=white)](docs/local-postgres.md)
[![FastAPI](https://img.shields.io/badge/FastAPI-%E6%8E%A5%E5%8F%A3%E6%9C%8D%E5%8A%A1-009688?style=flat-square&logo=fastapi&logoColor=white)](src/final_review/api.py)
[![Docker Compose](https://img.shields.io/badge/Docker-%E5%AE%B9%E5%99%A8%E9%83%A8%E7%BD%B2-2496ED?style=flat-square&logo=docker&logoColor=white)](compose.yaml)

<!-- Keep these links. Translations will automatically update with the README. -->
[中文](README.md) |
[English](https://zdoc.app/en/lucianwhy/final-review) |
[Deutsch](https://zdoc.app/de/lucianwhy/final-review) |
[Español](https://zdoc.app/es/lucianwhy/final-review) |
[français](https://zdoc.app/fr/lucianwhy/final-review) |
[日本語](https://zdoc.app/ja/lucianwhy/final-review) |
[한국어](https://zdoc.app/ko/lucianwhy/final-review) |
[Português](https://zdoc.app/pt/lucianwhy/final-review) |
[Русский](https://zdoc.app/ru/lucianwhy/final-review)

<sub>その他の言語は zdoc の自動翻訳で閲覧できます。</sub>

[クイックスタート](#快速启动) · [機能と実装](#能力与实现) · [使用例](#跑通一次复习) · [テスト](#测试) · [アーキテクチャ](docs/architecture.md)

**LangChain + LangGraph + PostgreSQL/pgvector** をベースにした期末試験対策 Agent バックエンドです。単体で動作させることも、学習システムの 1 つの Agent モジュールとして組み込むこともできます。

コース資料を受け取り、資料の登録、出典付き Q&A、模擬試験の出題、解答の採点、弱点フィードバックまでを一貫して処理します。元の [SKILL.md](SKILL.md) はドメイン仕様として保持されており、[policy.py](src/final_review/policy.py) とワークフローが主要ルールをコードとして実装しています。

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://skillicons.dev/icons?i=python,fastapi,postgres,docker,react,ts,vite,git&amp;theme=dark">
  <img alt="技術スタック：Python、FastAPI、PostgreSQL、Docker、React、TypeScript、Vite、Git" src="https://skillicons.dev/icons?i=python,fastapi,postgres,docker,react,ts,vite,git&amp;theme=light" width="448" height="48">
</picture>

## 機能と実装

| 機能 | 実装 |
| --- | --- |
| 資料処理 | PDF/DOCX は MarkItDown を使用；PPT/PPTX はネイティブテキストを保持しつつページごとに PDF 変換および画像レンダリングを行って中英 OCR で補完；旧形式の DOC は LibreOffice で変換；PNG/JPG/WebP は OCR を実行；その後クレンジング、チャンク分割、Embedding、トランザクション登録を実施 |
| RAG | コース／章フィルタリング → PostgreSQL/pgvector 検索 → 関連度しきい値 → 出題元重み付けリランキング |
| 認証と分離 | FastAPI による Argon2id パスワード管理、HttpOnly Session Cookie；すべての業務クエリは Session の `user_id` に紐づけ |
| Tool Calling | モデルが `search_course_material` を呼び出し、実際に LangChain Retriever を実行して `ToolMessage` を受け取る；最大 2 ラウンド |
| 構造化出力 | ChatModel + PromptTemplate + Pydantic、構造エラー時は回数限定でリトライ |
| ワークフロー | LangGraph `StateGraph`、条件分岐ルーティング、エビデンス検証ループ、人的入力のための割り込み（interrupt） |
| 復習戦略 | 過去問を優先；知識ポイントごとに 1〜6 問を割り当て；試験の出題形式と問題数を検証；採点解説を保持 |
| フィードバックループ | 出題 → ユーザー解答 → 採点 → セッション弱点の更新 → 次ラウンドで優先出題 |
| 復旧 | カスタム PostgreSQL Checkpointer によりグラフ状態、親チェックポイント、pending writes を保存 |
| ノートレビュー | 「マイノート」で下書きを再取得し、試験ポイント別に Markdown と引用を編集、差分プレビュー、確定アーカイブおよび不変の公式バージョン履歴を提供；[ノートの編集と確定](docs/note-review.md) を参照 |
| 公式試験下書き | 設定確定後にバックグラウンドで生成し、問題形式・配点・引用を検証して 1 問ずつレビュー；Quiz/Question revisions を永続化し、元のチャットと「模擬テスト」から解答・出典を再取得してプレビュー可能；[試験下書き生成](docs/quiz-draft-generation.md) を参照 |
| 試験編集と正式受験 | 下書き編集、意味レビュー、確定および 2 種類の印刷版；確定版からのオンライン受験、採点、1 問ごとの確認と追加質問。ローカルエンジニアリング受け入れ：バックエンド全 350 件合格、分離 PostgreSQL 12 件合格、ブラウザー 43 件合格；[M3 開発レポート](docs/m3-development-report-2026-10-12.md) を参照 |
| 誤答管理（M4 第 1 ラウンド） | 正式採点時に追跡可能な誤答を自動生成；コース、試験、章、知識ポイント、問題形式、習得状態での複合フィルタリング、手動タグ付け、記録付き単問再演習の作成が可能；[開発レポートと手動受け入れチェックリスト](docs/m4-round1-development-report-2026-10-21.md) を参照。レポートと計画は今後の開発待ち。 |
| 配信 | FastAPI `/docs`、JSON レスポンス、問題・解答分離型 Markdown エクスポート、Docker Compose |

M3 の実際の検証結果は [完全受け入れ記録](docs/m3-acceptance-2026-10-12.md)、ローカル起動と E2E チェックは [M3 運用マニュアル](docs/m3-local-runbook.md)、ソースコードの自習順は [M3 ソース学習ルート](docs/m3-source-learning-route.md) をご覧ください。

```mermaid
flowchart TD
    A[資料アップロード] --> B[MarkItDown / クレンジング / チャンク分割]
    B --> C[Embedding → PostgreSQL / pgvector]
    D[ユーザーリクエスト] --> E[インテントルーティング]
    E -->|出題| F[試験情報確認 / interrupt]
    E -->|Q&A| G[モデルが資料検索ツールを呼び出し]
    F --> G
    C --> G
    G --> H[Q&A / 知識ポイントと問題生成]
    H --> I[引用および内容の検証]
    I -->|失敗かつリトライ残あり| G
    I -->|Q&A 合格| J[出典付き回答を返却]
    I -->|出題合格| K[解答待ち / interrupt]
    K --> L[採点 → 弱点を更新]
    L --> M[解説と復習アドバイスを返却]
    L -.次ラウンドで状態を読み取り.-> H
```

存在する Agent は `FinalReviewAgent` 1 つのみで、図中の他のステップは決定論的ノードまたはモデル呼び出しです。具体的な設計判断は [アーキテクチャ説明](docs/architecture.md) を参照してください。

## クイックスタート

コース＆試験ワークベンチには Python 3.11+、[uv](https://docs.astral.sh/uv/)、Docker（またはローカルの PostgreSQL + pgvector）が必要です。AI 資料 Q&A と生成には、さらに Tool Calling 対応のチャットモデルと Embedding モデルが必要です（両モデルは異なる OpenAI 互換プロバイダーでも構いません）。

ローカルで PPT/PPTX/DOC を処理するには LibreOffice、PPT ページレンダリングには Poppler の `pdftoppm`、画像 OCR には Tesseract と `chi_sim`・`eng` 言語パックが必要です。Docker Compose で Agent を起動する場合、これらの依存関係はイメージに含まれます。ツールや言語パックが不足している場合、アップロード時に明確な失敗理由が表示されます。PPT は最大 80 ページまで処理され、検索結果ではスライド位置が保持されます。

PPT/PPTX の視覚理解は `MATERIAL_VISION_ENABLED=true` で有効化されます。`MATERIAL_VISION_MODEL_ID` で既存の `CHAT_MODELS` 内のプロバイダー ID を選択し、`MATERIAL_VISION_MODEL` でそのアカウントで利用可能なビジョンモデル（例：[Qwen3-VL](https://help.aliyun.com/zh/model-studio/qwen3-vl-plus)）を指定します。この設定は資料処理のみに影響し、チャットモデルは変更しません。worker はネイティブテキスト、講師ノート、元ページ画像を別々に番号付けし、出典抜粋を紐づけながらページ単位で知識ブロックを整理し、証拠と照合してブロックごとに検証します。ローカル OCR は補助ヒントのみを提供し、一次事実として使用したり直接登録したりすることはできません。検証に合格したブロックのみがインデックス化され、1 つのブロックが要確認となった場合でも同ページの他の合格済み内容は保持され、ページは「一部合格」とマークされてプレビューに各ブロックの状態・出典種別・問題点が一覧表示されます。整理段階での疑問点は検証段階で明確に解消される必要があり、目次ページは別途ナビゲーション検証を経て検索対象から除外されます。最終チャンクは有効なコード記号を保持したプレーンテキストになります。この設定を無効にすると旧式の抽出フローが使われ、プレビューには未視覚検証であることが明示されます。

モデル 1 回あたりのリクエストタイムアウトは `MATERIAL_VISION_TIMEOUT`、修復回数は `MATERIAL_VISION_REPAIRS`、1 資料あたりの同時処理ページ数（1〜4）は `MATERIAL_VISION_CONCURRENCY` で制御されます。ページ単位のキャッシュは元のアップロードファイルと同名の `.analysis` ディレクトリに保存され、モデル・プロンプト・ソースが変更されるとキャッシュは無効になります。検証済みのページは失敗時のリトライで再利用できますが、モデル残高不足やチャネル利用不可の場合は生の OCR 登録へフォールバックせず明確に失敗します。

既存の資料は自動的には変更されません。`uv run python scripts/rebuild_materials.py --document-id DOCUMENT_ID --pages 6,7` で候補ページを確認できます（候補は `.analysis/candidate.json` にあり、部分チェックでは公開できません）。完全再構築には `--publish` を使用し、検証と Embedding 完了後にトランザクションでインデックスを置き換えます（その間は旧バージョンを保持し、要確認の知識ブロックは検索から除外され、過去の引用断片は別途保持されます）。一括再構築には `uv run python scripts/rebuild_course_materials.py --course-id COURSE_ID --workers 2` を使用します。これらのコマンドはプロジェクトルートから実行し、更新後は資料 worker とバックエンドを再起動して新しいフローと元ページプレビュー API を有効化してください。

ツールが worker の PATH に含まれていない場合は、プロジェクトの `.env` に実行ファイルの絶対パスを設定できます：`POPPLER_EXECUTABLE`（pdftoppm）、`LIBREOFFICE_EXECUTABLE`（soffice）、`TESSERACT_EXECUTABLE`。`TESSDATA_PREFIX` は `chi_sim.traineddata` と `eng.traineddata` を含むディレクトリを指します。Windows のパスには `/` の使用を推奨します。明示的な設定は PATH より優先され、無効な設定がある場合は該当項目が報告されます。変更後はプロジェクトルートから資料処理 worker を再起動し、失敗した資料で「リトライ」をクリックしてください。ファイル名と元コンテンツが同一の重複アップロードは既存資料を再利用し、失敗したタスクを自動リトライすることはありません。

```powershell
uv sync --frozen
Copy-Item .env.example .env
# 编辑 .env，填入 POSTGRES_PASSWORD 和 DATABASE_URL；使用 AI 功能时再配置模型
docker compose up -d postgres
uv run python -m final_review.migrations
uv run uvicorn final_review.api:create_app --factory --host 127.0.0.1 --port 8080 --workers 1
# 在另一个终端启动资料处理 worker
uv run python -m final_review.material_jobs
# 在第三个终端启动笔记生成 worker
uv run python -m final_review.note_jobs
# 在独立终端启动正式试卷生成 worker（使用用户选择的聊天模型）
uv run python -m final_review.quiz_jobs
# 首次使用 PDF 导出先安装 Chromium
uv run playwright install chromium
# 在第四个终端启动笔记导出 worker（无需模型 Key）
uv run python -m final_review.export_jobs
```

[API ドキュメント](http://127.0.0.1:8080/docs) を開きます。マイグレーションコマンドは `.env` から `DATABASE_URL` を読み取るため、既存データベースもアップグレードされます。Compose では Agent が起動時に自動でマイグレーションを実行します。詳細は [ローカル PostgreSQL デプロイ](docs/local-postgres.md) をご覧ください。

フル Docker 起動：

```powershell
docker compose up --build -d
```

データベースは Compose の名前付きボリュームに書き込まれます。デフォルトではローカルポートのみがマッピングされます。現在の実装は単一プロセスセッションロックを使用しているため、**`--workers 1` を維持し、複数のバックエンドレプリカを起動しないでください**。

ファイルアップロード `POST /knowledge/upload` は元ファイルを保存し、即座に `202`、`job_id`、`document_id` を返します。独立した worker が解析／OCR、クレンジング、インデックス作成を実行します。進捗は `GET /api/courses/{course_id}/material-jobs/{job_id}` で照会でき、失敗後は対応する `POST .../retry` で再キューできます。同一アップロードには重複登録を防ぐために `Idempotency-Key` を付与できます。`/knowledge/ingest` の直接 Markdown 登録 API は引き続き同期実行されます。

AI チャットでノートを生成する際、ユーザーは現在のコースから検索可能な資料を少なくとも 1 つ明示的に選択する必要があります（単一選択、複数選択、または全選択が可能。作成指示は空欄可）。ノートは選択した資料のみから根拠を取得し、各項目に出典抜粋を保持します。特定の章を指定したにもかかわらず選択した資料内に対応する内容が見つからない場合、システムは資料または指示の変更を促し、他の章で穴埋めすることはしません。
ノートモデルがまれに構造化形式で応答しない場合、システムは現在のタスク内でリトライします。あるバッチのモデル応答または出典照合が依然として失敗した場合、そのバッチは選択した資料からの逐語的抜粋を用いて下書きを生成し、タイトルとチャット返信に「資料抜粋」と明記します。選択した資料に利用可能なテキスト断片が一切ない場合にのみ、ノートを生成できません。
チャット入力はまず現在選択されているモデルによってバックエンドで意図判定されます。暗記用資料や試験前ノートなどの生成表現はノート設定へ進み、通常の質問はチャットを継続し、曖昧なリクエストは先にユーザーへ確認を求めます。キュー待ちまたは生成中のノートは、ステータス横の「生成をキャンセル」ボタンまたは「生成をキャンセル」コマンド送信でキャンセルできます。実行中のモデル呼び出しはそのバッチ終了まで継続する場合がありますが、キャンセル成功後は下書きが公開されません。下書きがすでに最終保存段階に入っている場合、キャンセル時は完了を待つよう案内されます。
ノート資料選択ボックスはドラッグ＆ドロップまたはクリックでのアップロードに対応しています。ここでアップロードされた新規ファイルはデフォルトで「外部アップロード」とマークされ、タイトルはデフォルトでファイル名、章は任意となります。「マイ資料」側の既存ソース選択はそのまま維持されます。アップロード処理が完了し検索可能になると自動的に選択されますが、ユーザーは引き続き「ノートを生成」をクリックする必要があります。同一ユーザー・同一コース内では、ファイル名と元ファイル内容の両方が一致する場合にのみ資料が再利用され、別名で同内容または同名で別内容の場合は独立した資料として保持されます。処理中または失敗した選択済みファイルは、完了待ち・リトライ・削除のいずれかが必要であり、黙って無視されることはありません。
チャット入力欄には 1 つ以上のファイルを直接ドラッグ＆ドロップでき、「＋」から複数選択して追加することも可能で、ファイルは現在のコースへ自動アップロードされます。入力欄にはファイル名と処理状態が表示され、処理完了後は質問と一緒に送信したりノート生成に使ったりできます。添付を削除しても今回の選択が解除されるだけで、資料は「マイ資料」に残ります。通常 Q&A では今回の添付ファイルのクレンジング済みテキストが使用され（1 ファイルあたり最大 12,000 文字、合計最大 60,000 文字）、超過時は冒頭部分のみ提供していることが明示されます。
ノート設定は独立したモーダルで完了し、チャット入力欄の位置は変わりません。ノート種別にはページと同じ選択メニューが使用されます。生成前であれば設定をキャンセルでき、キャンセル記録はチャットに残り、古いノートタスクは再開できなくなりますが、ユーザーは同じ会話内で再実行できます。

| 設定 | 意味 |
| --- | --- |
| LLM_API_KEY / LLM_BASE_URL / LLM_MODEL | チャットモデル（Tool Calling 対応必須） |
| NOTE_MODEL_TIMEOUT / NOTE_MODEL_MAX_RETRIES | ノート worker の 1 回あたりモデルリクエストタイムアウト（デフォルト 120 秒）と下層リトライ回数（デフォルト 1）。Web チャットの `MODEL_TIMEOUT` とは独立 |
| QUIZ_MAX_OUTPUT_TOKENS / QUIZ_CHOICE_BATCH_SIZE / QUIZ_WRITTEN_BATCH_SIZE | 1 回の出力予算（デフォルト 16384 tokens）、客観式問題の 1 バッチ問題数（デフォルト 5）、記述式問題の 1 バッチ問題数（デフォルト 2）。公式試験は最大 100 問 |
| QUIZ_MODEL_TIMEOUT / QUIZ_MAX_REPAIRS | 公式試験の 1 回あたりモデルリクエストタイムアウト（デフォルト 120 秒）と有界修復予算（デフォルト 2）。バッチ生成しつつ検証済み進捗を保存し、失敗時は続行生成が可能 |
| EXPORTS_DIR | 非公開エクスポートファイルディレクトリ（デフォルト `exports`）。バックエンドとエクスポート worker は同一ディレクトリを指す必要があり、静的ディレクトリとして公開不可 |
| EXPORT_PANDOC_EXECUTABLE / EXPORT_CHROMIUM_EXECUTABLE | 任意のコンバーター絶対パス。デフォルトでは依存関係とともにインストールされた Pandoc と Playwright Chromium を使用 |
| EMBEDDING_API_KEY / EMBEDDING_BASE_URL / EMBEDDING_MODEL | Embedding プロバイダー |
| EMBEDDING_DIMENSIONS | 実際の次元数と一致させる必要あり。プロバイダー API が `dimensions` パラメーターを受け付ける必要あり |
| DATABASE_URL | ローカル PostgreSQL 接続文字列 |
| AUTH_COOKIE_SECURE / AUTH_SESSION_DAYS | HTTPS Cookie スイッチ / Session 有効期間（デフォルト 30 日） |
| API_TOKEN | 任意の Bearer Token。共有デプロイ時に設定 |
| TOP_K / RETRIEVAL_CANDIDATES | 最終コンテキスト数 / 初期検索数（デフォルト 5 / 20） |
| MIN_SIMILARITY / MAX_REPAIRS | 関連度しきい値 / 検証の最大修復回数（デフォルト 0.25 / 1） |

起動時にデータベース内の Embedding 設定を照合します。モデル、次元数、またはプロバイダー URL を変更する場合は、ベクトル空間の混在を防ぐため新しいデータベースを使用して再登録してください。

## 復習フローを一通り試す

```powershell
uv run python examples/demo.py
```

デモでは [教材資料](examples/course.md) をアップロードし、Q&A と出題を実行した後、ターミナルで解答を入力してフィードバックを取得します。教材資料は **AI 補足サンプル** であり、実際の講義資料として偽装表示しません。スクリプトは実際のバックエンドとモデルを使用します。`API_TOKEN` を有効にしている場合はスクリプト環境にも設定してください。

`/docs` での手動デモ：

1. `POST /knowledge/ingest` で Markdown をアップロード、または `/knowledge/upload` でファイルをアップロード。
2. `POST /agent/invoke` で Q&A または出題を実行。
3. `needs_input` が返ったら `/agent/resume` で試験情報を送信。
4. `awaiting_answers` が返ったら `/assessment/evaluate` ですべての解答を送信。
5. `GET /agent/export` で Markdown をエクスポート（すべての問題が先頭に、解答と解説が後半にまとまって出力されます）。

資料登録リクエスト：

```json
{
  "course_id": "network",
  "title": "TCP 教学示例",
  "source_type": "ai_supplement",
  "chapter": "TCP",
  "markdown": "TCP 三次握手用于同步双方初始序列号。"
}
```

出題リクエスト：

```json
{
  "course_id": "network",
  "session_id": "review-001",
  "intent": "quiz",
  "message": "围绕 TCP 三次握手出题，重点练习原因分析",
  "chapter": "TCP",
  "exam_profile": {
    "question_types": ["short_answer", "fill_blank"],
    "emphasis": ["三次握手"],
    "excluded_topics": []
  }
}
```

`intent` は `auto` / `ask` / `quiz` に対応しています。`exam_profile` を省略すると出題フローは一時停止し、ユーザーの確認を待ちます。以降の同一セッションでは確認済み情報を引き継ぐほか、明示的に新しい情報を渡すこともできます。

解答リクエスト：

```json
{
  "course_id": "network",
  "session_id": "review-001",
  "answers": {
    "本轮返回的完整题目ID": "我的答案"
  }
}
```

`answers` のキーは本ラウンドのすべての問題 ID を網羅している必要があります。ID はラウンドごとに独立しており、古い解答が新しい問題に誤適用されることはありません。採点レスポンスには `assessment.score`、問題別フィードバック、模範解答、`weak_points`、`suggestions` が含まれます。同一ラウンドで同じ解答を再送すると既存の結果がそのまま返されます。

| エンドポイント | 用途 |
| --- | --- |
| GET /health | プロセス生存確認（モデルの利用可否は示しません） |
| POST /knowledge/ingest | Markdown 登録 |
| POST /knowledge/upload | ファイル変換・登録 |
| POST /agent/invoke | Q&A または評価ラウンドを開始 |
| POST /agent/resume | 試験情報を補完し、割り込みから再開 |
| POST /assessment/evaluate | 完全な解答を送信し、採点とフィードバックを実行 |
| GET /agent/session?course_id=...&session_id=... | 公開状態を取得 |
| POST /agent/recover?course_id=...&session_id=... | 障害後の未完了ノードを復旧 |
| GET /agent/export?course_id=...&session_id=... | 結果を Markdown としてエクスポート |

解答待ちの間は、模範解答、採点基準、または解答を含む資料本文は返却されません。未知のセッションは `404`、不正な操作順序は `409`、不正な入力は `422`、モデル／データベース障害は `502`/`503` を返します。

## テスト

```powershell
uv run pytest -q
uv run ruff check src tests examples eval
uv run ruff format --check src tests examples eval
```

デフォルトテストは明示的なテスト用アダプターを使用するため、モデル API キーは不要です。実際の LangGraph と LangChain のリクエストエンコード／デコードをカバーしていますが、モデル精度のベンチマークではありません。

実モデルでの評価については [eval/README.md](eval/README.md) を参照してください。正解率や検索精度向上率などの数値は事前入力していません。

## 適用範囲と制限事項

- 単一プロセスバックエンドです。ユーザーはメールアドレスとパスワードで登録し、データはバックエンドが有効な Session から取得した `user_id` ごとに分離されます。弱点は同一 `session_id` 内で累積します。
- 検索はデータベース内の厳密コサイン類似度計算であり、HNSW、ハイブリッド検索、学習済み Reranker ではありません。出典の重み付けとしきい値はヒューリスティックであり、実際のコースデータでの調整が必要です。
- 引用 ID／原文一致は決定論的チェックであり、意味的な裏付けはモデルが再確認します。モデルによる再確認・出題・採点には誤りが生じる可能性があり、形式的証明や公的な試験成績として扱うことはできません。
- 小規模コーパスでは文字数ベースのチャンク分割、軽量クレンジング、チャンク重複排除を採用しています。スキャン資料は先に OCR を行うため、複雑な数式やレイアウトは変換結果を抜き取り確認してください。
- 完了済みステップは復旧可能ですが、失敗ノードはモデルを再呼び出しして課金が発生する可能性があります。分散ロック、チェックポイント自動削除、タスクキャンセル API はまだありません。
- バックエンドは JSON/Markdown を出力します。完全な HTML インタラクション仕様は Skill 側に残されており、現在のバックエンドには HTML ページ生成器はありません。

## リポジトリ構成

```text
src/final_review/
  agent.py          # 图、状态、中断、反馈闭环
  llm.py            # LangChain 模型、工具循环、结构化输出
  rag.py            # 清洗、Embedding、Retriever、题源重排
  postgres.py       # PostgreSQL 事务、向量查询、按用户隔离的业务记录
  auth.py           # Argon2id 密码与服务端 Session
  checkpoints.py    # LangGraph Checkpointer
  schemas.py        # 请求、证据、知识点、题目、评分模型
  policy.py         # Skill 对应的可执行规则
  api.py            # FastAPI
  rendering.py      # 题答分离 Markdown
tests/              # 工作流、接口、模型协议、真实数据库测试
eval/               # 可运行的真实模型评测
examples/           # 教学资料与端到端演示
docs/               # 架构与取舍
SKILL.md            # 完整领域规范，可继续独立作为 Skill 使用
AGENTS.md           # 仓库长期复习规则
```

技術リファレンス：[LangGraph 永続化](https://docs.langchain.com/oss/python/langgraph/persistence)、[ヒューマンインタラプト](https://docs.langchain.com/oss/python/langgraph/interrupts)、[LangChain モデル](https://docs.langchain.com/oss/python/langchain/models)。
