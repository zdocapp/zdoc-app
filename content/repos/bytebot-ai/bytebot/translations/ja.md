<div align="center">

<img src="docs/images/bytebot-logo.png" width="500" alt="Bytebot Logo">

# Bytebot：オープンソースの AI デスクトップエージェント

<a href="https://trendshift.io/repositories/14624" target="_blank"><img src="https://trendshift.io/api/badge/repositories/14624" alt="bytebot-ai%2Fbytebot | Trendshift" style="width: 250px; height: 55px;" width="250" height="55"/></a>

**あなたのためにタスクをこなす、自分専用のコンピュータを持った AI**

[![Deploy on Railway](https://railway.com/button.svg)](https://railway.com/deploy/bytebot?referralCode=L9lKXQ)

[![Docker](https://img.shields.io/badge/docker-ready-blue.svg)](https://github.com/bytebot-ai/bytebot/tree/main/docker)
[![License](https://img.shields.io/badge/license-Apache%202.0-green.svg)](LICENSE)
[![Discord](https://img.shields.io/discord/1232768900274585720?color=7289da&label=discord)](https://discord.com/invite/d9ewZkWPTP)

[🌐 ウェブサイト](https://bytebot.ai) • [📚 ドキュメント](https://docs.bytebot.ai) • [💬 Discord](https://discord.com/invite/d9ewZkWPTP) • [𝕏 Twitter](https://x.com/bytebot_ai)

<!-- Keep these links. Translations will automatically update with the README. -->
[Deutsch](https://zdoc.app/de/bytebot-ai/bytebot) | 
[Español](https://zdoc.app/es/bytebot-ai/bytebot) | 
[français](https://zdoc.app/fr/bytebot-ai/bytebot) | 
[日本語](https://zdoc.app/ja/bytebot-ai/bytebot) | 
[한국어](https://zdoc.app/ko/bytebot-ai/bytebot) | 
[Português](https://zdoc.app/pt/bytebot-ai/bytebot) | 
[Русский](https://zdoc.app/ru/bytebot-ai/bytebot) | 
[中文](https://zdoc.app/zh/bytebot-ai/bytebot)
</div>

---

https://github.com/user-attachments/assets/f271282a-27a3-43f3-9b99-b34007fdd169

https://github.com/user-attachments/assets/72a43cf2-bd87-44c5-a582-e7cbe176f37f

## デスクトップエージェントとは？

デスクトップエージェントとは、自分専用のコンピュータを持つ AI のことです。ブラウザ専用エージェントや従来の RPA ツールとは異なり、Bytebot には完全な仮想デスクトップが付属しており、以下のことができます：

- あらゆるアプリケーションの利用（ブラウザ、メールクライアント、オフィスツール、IDE）
- 独自のファイルシステムでのファイルのダウンロードと整理
- パスワードマネージャーを使ったウェブサイトやアプリケーションへのログイン
- ドキュメント、PDF、スプレッドシートの読み取りと処理
- 異なるプログラムをまたいだ複雑な複数ステップのワークフローの完了

画面を見て、マウスを動かし、キーボードで入力し、人間と同じようにタスクをこなす、専用のコンピュータを持った仮想の従業員だと考えてください。

## なぜ AI に専用のコンピュータを与えるのか？

AI が完全なデスクトップ環境にアクセスできるようになると、ブラウザ専用エージェントや API 連携では不可能な能力が解放されます：

### 完全なタスク自律性

Bytebot に「ベンダーポータルからすべての請求書をダウンロードしてフォルダに整理して」のようなタスクを与えると、次のように動作します：

- ブラウザを開く
- 各ポータルへ移動する
- 認証を処理する（パスワードマネージャー経由の 2FA を含む）
- ローカルファイルシステムにファイルをダウンロードする
- フォルダに整理する

### ドキュメントの処理

Bytebot のデスクトップに直接ファイルをアップロードすると、以下のことができます：

- PDF 全体をコンテキストに読み込む
- 複雑なドキュメントからデータを抽出する
- 複数ファイル間で情報を相互参照する
- 分析結果に基づいて新しいドキュメントを作成する
- API ではアクセスできない形式を処理する

### 本物のアプリケーションを使う

Bytebot は Web インターフェースに限定されません。以下のことが可能です：

- テキストエディタ、VS Code、メールクライアントなどのデスクトップアプリを使用する
- スクリプトやコマンドラインツールを実行する
- 必要に応じて新しいソフトウェアをインストールする
- 特定のワークフローに合わせてアプリケーションを設定する

## クイックスタート

### 2 分でデプロイ

**オプション 1：Railway（最も簡単）**
[![Deploy on Railway](https://railway.com/button.svg)](https://railway.com/deploy/bytebot?referralCode=L9lKXQ)

クリックして AI プロバイダーの API キーを追加するだけです。

**オプション 2：Docker Compose**

```bash
git clone https://github.com/bytebot-ai/bytebot.git
cd bytebot

# Add your AI provider key (choose one)
echo "ANTHROPIC_API_KEY=sk-ant-..." > docker/.env
# Or: echo "OPENAI_API_KEY=sk-..." > docker/.env
# Or: echo "GEMINI_API_KEY=..." > docker/.env

docker-compose -f docker/docker-compose.yml up -d

# Open http://localhost:9992
```

[完全なデプロイガイド →](https://docs.bytebot.ai/quickstart)

## 仕組み

Bytebot は 4 つの統合コンポーネントで構成されています：

1. **仮想デスクトップ**：アプリケーションがプリインストールされた完全な Ubuntu Linux 環境
2. **AI エージェント**：タスクを理解し、デスクトップを操作して完了させる
3. **タスクインターフェース**：タスクを作成し、Bytebot の作業を視聴する Web UI
4. **API**：プログラムからタスクを作成しデスクトップを制御するための REST エンドポイント

### 主な機能

- **自然言語タスク**：やってほしいことを言葉で説明するだけ
- **ファイルアップロード**：タスクにファイルをドロップして Bytebot に処理させる
- **ライブデスクトップ表示**：Bytebot の作業をリアルタイムで視聴
- **テイクオーバーモード**：手助けや設定が必要なときに操作を引き継ぐ
- **パスワードマネージャー対応**：1Password、Bitwarden などをインストールして自動認証
- **永続環境**：プログラムをインストールすると将来のタスクでも利用可能

## タスク例

### 基本的な例

```
"Go to Wikipedia and create a summary of quantum computing"
"Research flights from NYC to London and create a comparison document"
"Take screenshots of the top 5 news websites"
```

### ドキュメント処理

```
"Read the uploaded contracts.pdf and extract all payment terms and deadlines"
"Process these 5 invoice PDFs and create a summary report"
"Download and analyze the latest financial report and answer: What were the key risks mentioned?"
```

### マルチアプリケーション・ワークフロー

```
"Download last month's bank statements from our three banks and consolidate them"
"Check all our vendor portals for new invoices and create a summary report"
"Log into our CRM, export the customer list, and update records in the ERP system"
```

## プログラムからの制御

### API 経由でのタスク作成

```python
import requests

# Simple task
response = requests.post('http://localhost:9991/tasks', json={
    'description': 'Download the latest sales report and create a summary'
})

# Task with file upload
files = {'files': open('contracts.pdf', 'rb')}
response = requests.post('http://localhost:9991/tasks',
    data={'description': 'Review these contracts for important dates'},
    files=files
)
```

### 直接デスクトップ制御

```bash
# Take a screenshot
curl -X POST http://localhost:9990/computer-use \
  -H "Content-Type: application/json" \
  -d '{"action": "screenshot"}'

# Click at specific coordinates
curl -X POST http://localhost:9990/computer-use \
  -H "Content-Type: application/json" \
  -d '{"action": "click_mouse", "coordinate": [500, 300]}'
```

[完全な API ドキュメント →](https://docs.bytebot.ai/api-reference/introduction)

## デスクトップエージェントのセットアップ

### 1. Bytebot をデプロイする

上記のいずれかのデプロイ方法を使用して Bytebot を起動します。

### 2. デスクトップを設定する

UI の Desktop タブを使用して以下を行います：

- 必要な追加プログラムをインストールする
- 認証用のパスワードマネージャーをセットアップする
- 好みに合わせてアプリケーションを設定する
- Bytebot にアクセスさせたいウェブサイトにログインする

### 3. タスクの指示を開始する

自然言語でタスクを作成し、設定済みのデスクトップを使って Bytebot がタスクを完了する様子を確認します。

## ユースケース

### ビジネスプロセス自動化

- 請求書処理とデータ抽出
- マルチシステム間のデータ同期
- 複数ソースからのレポート作成
- プラットフォーム横断のコンプライアンスチェック

### 開発とテスト

- 自動 UI テスト
- クロスブラウザ互換性チェック
- スクリーンショット付きドキュメント作成
- コードデプロイの検証

### 調査と分析

- ウェブサイト間の競合分析
- 複数ソースからのデータ収集
- ドキュメント分析と要約
- 市場調査の取りまとめ

## アーキテクチャ

Bytebot の構成要素：

- **デスクトップ**：XFCE、Firefox、VS Code などのツールを備えた Ubuntu 22.04
- **エージェント**：AI とデスクトップ操作を調整する NestJS サービス
- **UI**：タスク管理用の Next.js アプリケーション
- **AI サポート**：Anthropic Claude、OpenAI GPT、Google Gemini に対応
- **デプロイ**：簡単にセルフホストできる Docker コンテナ

## なぜセルフホストなのか？

- **データプライバシー**：すべてがご自身のインフラ上で動作
- **完全な制御**：必要に応じてデスクトップ環境をカスタマイズ可能
- **制限なし**：プラットフォームの制限なしに独自の AI API キーを使用可能
- **柔軟性**：あらゆるソフトウェアをインストールし、あらゆるシステムにアクセス可能

## 高度な機能

### 複数の AI プロバイダー

[LiteLLM 連携](https://docs.bytebot.ai/deployment/litellm)を通じて任意の AI プロバイダーを利用できます：

- Azure OpenAI
- AWS Bedrock
- Ollama 経由のローカルモデル
- その他 100 以上のプロバイダー

### エンタープライズデプロイ

Helm を使って Kubernetes にデプロイ：

```bash
# Clone the repository
git clone https://github.com/bytebot-ai/bytebot.git
cd bytebot

# Install with Helm
helm install bytebot ./helm \
  --set agent.env.ANTHROPIC_API_KEY=sk-ant-...
```

[エンタープライズデプロイガイド →](https://docs.bytebot.ai/deployment/helm)

## コミュニティとサポート

- **Discord**：ヘルプや議論のために[コミュニティに参加](https://discord.com/invite/d9ewZkWPTP)
- **ドキュメント**：[docs.bytebot.ai](https://docs.bytebot.ai) の包括的なガイド
- **GitHub Issues**：バグ報告や機能リクエスト

## コントリビューション

コントリビューションを歓迎します！以下のような貢献をお待ちしています：

- 🐛 バグ修正
- ✨ 新機能
- 📚 ドキュメントの改善
- 🌐 翻訳

ご協力の際は：

1. まず既存の [Issue](https://github.com/bytebot-ai/bytebot/issues) を確認してください
2. 大きな変更について議論するには Issue を作成してください
3. 明確な説明を添えて PR を提出してください
4. アイデアを議論するために [Discord](https://discord.com/invite/d9ewZkWPTP) に参加してください

## ライセンス

Bytebot は Apache 2.0 ライセンスのもとで公開されているオープンソースソフトウェアです。

---

<div align="center">

**AI に専用のコンピュータを与えよう。何ができるか確かめてください。**

[![Deploy on Railway](https://railway.com/button.svg)](https://railway.com/deploy/bytebot?referralCode=L9lKXQ)

<sub>[Tantl Labs](https://tantl.com) とオープンソースコミュニティによって構築</sub>

</div>
