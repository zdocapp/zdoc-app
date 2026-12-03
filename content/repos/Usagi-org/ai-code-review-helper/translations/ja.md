<!-- Keep these links. Translations will automatically update with the README. -->
[Deutsch](https://www.readme-i18n.com/dingyufei615/ai-code-review-helper?lang=de) | 
[English](https://www.readme-i18n.com/dingyufei615/ai-code-review-helper?lang=en) | 
[Español](https://www.readme-i18n.com/dingyufei615/ai-code-review-helper?lang=es) | 
[français](https://www.readme-i18n.com/dingyufei615/ai-code-review-helper?lang=fr) | 
[日本語](https://www.readme-i18n.com/dingyufei615/ai-code-review-helper?lang=ja) | 
[한국어](https://www.readme-i18n.com/dingyufei615/ai-code-review-helper?lang=ko) | 
[Português](https://www.readme-i18n.com/dingyufei615/ai-code-review-helper?lang=pt) | 
[Русский](https://www.readme-i18n.com/dingyufei615/ai-code-review-helper?lang=ru) | 
[中文](https://www.readme-i18n.com/dingyufei615/ai-code-review-helper?lang=zh)

# AI Code Review Helper

LLM ベースの自動コードレビューアシスタントです。GitHub/GitLab の Webhook 経由で PR/MR の変更を監視し、AI を呼び出してコードを分析し、レビュー意見を PR/MR へ自動コメントするとともに、複数の通知チャネルをサポートします。

[クリックして Bilibili のデモ動画を視聴](https://www.bilibili.com/video/BV1TF7ozaEPv)
> GitHub の制限により、動画プレーヤーを直接埋め込むことはできません。

## 主な機能

- **マルチプラットフォーム対応**：GitHub および GitLab の Webhook を統合し、Pull Request / Merge Request イベントを監視します。
- **スマートレビューモード**：
    - **詳細レビュー（`/github_webhook`, `/gitlab_webhook`）**：AI が各変更ファイルを分析し、具体的な問題の検出を目指します。レビュー意見は構造化された形式（例：特定のコード行への位置付け、問題分類、深刻度、分析、提案）で PR/MR に1件ずつコメントされます。AI モデルは JSON 形式の分析結果を出力し、システムがそれを複数の独立したコメントに変換します。
    - **汎用レビュー（`/github_webhook_general`, `/gitlab_webhook_general`）**：AI が各変更ファイルを全体的に分析し、ファイルごとに Markdown 形式の総括コメントを1つ生成します。
- **自動化フロー**：
    - AI レビュー意見（詳細モードでは複数件、汎用モードではファイルごとに1件）を PR/MR に自動投稿します。
    - すべてのファイルのレビュー完了後、PR/MR に総括コメントを自動投稿します。
    - AI が報告すべき問題を発見しなかった場合でも、適切な案内メッセージと総括コメントを投稿します。
    - レビュータスクを非同期で処理し、Webhook へ迅速に応答します。
    - Redis により同一 Commit に対する重複レビューを防止します。
- **柔軟な設定**：
    - 環境変数による基本設定が可能です。
    - Web 管理パネル（`/admin`）および API（`/config/*`）を提供し、以下を管理できます：
        - GitHub/GitLab リポジトリ/プロジェクトの Webhook Secret と Access Token。
        - LLM パラメータ（API Key, Base URL, Model）。
        - 通知用 Webhook URL（WeCom、カスタム Webhook）。
        - AI レビュー履歴の閲覧。
    - Redis を使用して設定とレビュー結果を永続化します。
- **通知と記録**：
    - レビュー概要（PR/MR リンク、ブランチ情報、レビュー結果概要を含む）を WeCom やカスタム Webhook に送信します。
    - レビュー結果を Redis に保存し（デフォルトの有効期限は7日間）、管理パネルでの閲覧およびクローズ/マージ済み PR/MR のレコード自動クリーンアップをサポートします。
- **デプロイ**：Docker デプロイまたは Python アプリケーションの直接実行に対応しています。

## 🚀 クイックスタート

### 🐳 クイック起動デプロイ
```bash
# 使用官方镜像
docker run -d -p 8088:8088 \
  -e ADMIN_API_KEY="your-key" \
  -e OPENAI_API_BASE_URL="https://api.openai.com/v1" \
  -e OPENAI_API_KEY="your-key" \
  -e OPENAI_MODEL="gpt-4o" \
  -e REDIS_HOST="your-redis-host" \
  -e REDIS_PASSWORD="your-redis-pwd"
  --name ai-code-review-helper \
  dingyufei/ai-code-review-helper:latest
```

> 📌 必須環境変数：
> - `ADMIN_API_KEY` - 管理バックエンドのパスワード。デフォルト値：`change_this_unified_secret_key`
> - `OPENAI_API_KEY` - AI サービスキー  
> - `REDIS_HOST` - Redis アドレス

## 設定

### 1. 環境変数（主要項目）
-   `ADMIN_API_KEY`：**必須**。管理インターフェースを保護するキー。デフォルト値は `change_this_unified_secret_key` なので必ず変更してください。
-   `OPENAI_API_KEY`：**必須**。OpenAI API キー。
-   `OPENAI_MODEL`：（デフォルト：`gpt-4o`）使用する OpenAI モデル。
-   `OPENAI_API_BASE_URL`：（任意）OpenAI API ベース URL（形式：`http(s)://xxxx/v1`）。デフォルト値： https://api.openai.com/v1
-   `WECOM_BOT_WEBHOOK_URL`：（任意）WeCom ボットの Webhook URL。
-   `REDIS_HOST`：**必須**。Redis サーバーアドレス。未設定または接続不可の場合、サービスは起動できません。
-   `REDIS_PORT`：（デフォルト：`6379`）Redis サーバーポート。
-   `REDIS_PASSWORD`：（任意）Redis パスワード。
-   `REDIS_DB`：（デフォルト：`0`）Redis データベース番号。
-   `REDIS_SSL_ENABLED`：（デフォルト：`true`）Redis 接続に SSL を有効にするかどうか。無効にする場合は `false` に設定します。
-   （`SERVER_HOST`、`SERVER_PORT`、`GITHUB_API_URL`、`GITLAB_INSTANCE_URL` などのその他の変数は、起動ログまたはソースコードを参照してください。）

### 2. 管理パネルと API
- **管理パネル（`/admin`）**：以下のための Web インターフェースを提供します：
    - GitHub リポジトリおよび GitLab プロジェクトの Webhook Secret と Access Token の設定。
    - グローバル LLM パラメータ（OpenAI API Key, Base URL, Model）の管理。
    - グローバル通知 Webhook URL（WeCom ボット、カスタム Webhook）の設定。
    - 過去の AI レビュー記録の閲覧と管理。
    - すべての管理操作は環境変数 `ADMIN_API_KEY` で設定されたキーによる認証が必要です。
- **設定 API**：上記の設定をプログラムで管理するための RESTful API（`/config/*`）を提供し、同様に認証用の `X-Admin-API-Key` リクエストヘッダーが必要です。

**設定の永続化**：
- **Redis（必須）**：リポジトリ/プロジェクト設定、処理済み Commit SHA、AI レビュー結果（デフォルト7日間で期限切れ、PR/MR のクローズ/マージ後に関連レコードもクリーンアップされます）を保存します。サービスは Redis に強く依存して動作します。
- **環境変数**：主にグローバル設定（LLM Key/URL、Redis 接続情報、Admin API Key など）の読み込みに使用されます。管理パネル経由で行ったこれらのグローバル設定の変更は実行時に即座に反映されますが、サービスを再起動すると環境変数から再読み込みされます。そのため、永続化が必要なグローバル設定は環境変数で管理することを推奨します。

## 使用方法

1.  **サービスの起動**：Docker または Python アプリケーションの直接実行を使用し、必要な環境変数（`ADMIN_API_KEY`, `OPENAI_API_KEY`, `REDIS_HOST` など）が設定されていることを確認します。
2.  **リポジトリ/プロジェクトの設定**：管理パネル（`/admin`）または API を通じて、対象の GitHub リポジトリまたは GitLab プロジェクトの設定（Webhook Secret および PR/MR コメントの読み書き権限を持つ Access Token を含む）を追加します。
3.  **Webhook の設定**：GitHub/GitLab のリポジトリ/プロジェクト設定で Webhook を追加します：
    - **Payload URL**：サービスのアドレスと対応する Webhook エンドポイントを指定します（下記参照）。
    - **Content type**：`application/json`。
    - **Secret**：前の手順で管理パネルに設定した Webhook Secret を入力します。
    - **Events**：GitHub では「Pull requests」を選択し、GitLab では「Merge request events」にチェックを入れます。
4.  **レビューのトリガー**：PR/MR を作成または更新すると、サービスが自動的にコードレビューを実行します。

### レビューモードの選択
- **詳細レビュー**（エンドポイント：`/github_webhook`, `/gitlab_webhook`）：
    - AI が各ファイルの変更を詳細に分析し、具体的なコード行（AI が特定できる場合）に対する構造化されたレビュー意見の生成を目指します。
    - 各問題は、PR/MR の該当コード行への独立したコメント（可能な場合）または全体コメントの一部として投稿されます。
    - このモードでは、AI モデルは JSON 形式の分析結果を出力するよう指示され、システムがそれを解析して PR/MR のコメントに変換します。
    - 指示追従能力が高く安定した JSON を出力できるモデル（GPT-4 シリーズなど）に適しています。コメントが不十分または欠落している場合は、アプリケーションログで LLM の生出力が期待される JSON 形式に準拠しているか確認してください。
- **汎用レビュー**（エンドポイント：`/github_webhook_general`, `/gitlab_webhook_general`）：
    - AI が各変更ファイルの全体内容を分析し、そのファイルに対して単一の Markdown 形式のレビューコメントを生成します。
    - ファイル変更のマクロな評価を行いたい場合や、詳細レビューモードでのモデル出力が不安定な場合に適しています。

### 開発モード
```bash
# 1. 克隆仓库
git clone https://github.com/dingyufei615/ai-code-review-helper.git
cd ai-code-review-helper

# 2. 创建并激活虚拟环境
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate

# 3. 安装依赖
pip install -r requirements.txt

# 4. 配置环境变量 (参考 .env.example 或 配置 部分)

# 5. 启动服务
python -m api.ai_code_review_helper

# 6. 运行测试 (可选)
python -m unittest discover tests
```

## 注意事項
- **セキュリティ**：必ず強力な `ADMIN_API_KEY` を使用し、すべての Token と Secret を適切に保管してください。
- **コスト**：使用する LLM サービスの API 呼び出しコストにご注意ください。
- **ログ**：サービスはトラブルシューティングしやすいよう、コンソールに詳細な実行ログを出力します。
- **Redis 依存**：サービスは設定と結果の保存に Redis へ強く依存しています。

## 貢献
本コードの 90% は [Aider](https://github.com/Aider-AI/aider) + Gemini の協調によって作成されました。
Pull Request や Issue の提出を歓迎します。
