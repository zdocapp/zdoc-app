<a id="readme-top"></a>

<!-- [![Contributors][contributors-shield]][contributors-url] -->
[![Forks][forks-shield]][forks-url]
[![Stargazers][stars-shield]][stars-url]
[![Issues][issues-shield]][issues-url]
[![MIT License][license-shield]][license-url]
<!-- [![LinkedIn][linkedin-shield]][linkedin-url] -->


<!-- PROJECT LOGO -->
<br />
<div align="center">
  <a href="https://github.com/lfnovo/open-notebook">
    <img src="docs/assets/hero.svg" alt="Logo">
  </a>

  <h3 align="center">Open Notebook</h3>

  <p align="center">
    Google の Notebook LM に代わる、オープンソースかつプライバシー重視の代替ツール！
    <br /><strong>質問、ワークフローのアイデア共有、機能提案は <a href="https://discord.gg/37XJPXfz2w">Discord サーバー</a>へどうぞ！</strong>
    <br />
    <a href="https://www.open-notebook.ai"><strong>公式サイトを見る »</strong></a>
    <br />
    最新情報は <a href="https://x.com/lfnovo">X で @lfnovo</a> をフォロー
    <br />
    <br />
    <a href="docs/0-START-HERE/index.md">📚 はじめに</a>
    ·
    <a href="docs/3-USER-GUIDE/index.md">📖 ユーザーガイド</a>
    ·
    <a href="docs/2-CORE-CONCEPTS/index.md">✨ 機能</a>
    ·
    <a href="docs/1-INSTALLATION/index.md">🚀 デプロイ</a>
  </p>
</div>

<p align="center">
<a href="https://trendshift.io/repositories/14536" target="_blank"><img src="https://trendshift.io/api/badge/repositories/14536" alt="lfnovo%2Fopen-notebook | Trendshift" style="width: 250px; height: 55px;" width="250" height="55"/></a>
</p>

<div align="center">
  <!-- Keep these links. Translations come from zdoc.app, which follows the current README automatically. Arabic and Turkish are hand-maintained under docs/i18n/ only because zdoc.app does not serve them; new languages are not added by hand (#1550). -->
  <a href="docs/i18n/ar/README.md" dir="rtl">العربية</a> |
  <a href="https://zdoc.app/de/lfnovo/open-notebook">Deutsch</a> | 
  <a href="https://zdoc.app/es/lfnovo/open-notebook">Español</a> | 
  <a href="https://zdoc.app/fr/lfnovo/open-notebook">français</a> | 
  <a href="https://zdoc.app/ja/lfnovo/open-notebook">日本語</a> | 
  <a href="https://zdoc.app/ko/lfnovo/open-notebook">한국어</a> | 
  <a href="https://zdoc.app/pt/lfnovo/open-notebook">Português</a> | 
  <a href="https://zdoc.app/ru/lfnovo/open-notebook">Русский</a> | 
  <a href="docs/i18n/tr/README.md">Türkçe</a> |
  <a href="https://zdoc.app/zh/lfnovo/open-notebook">中文</a>
</div>

## プライベート・マルチモデル・100% ローカル対応のフル機能 Notebook LM 代替ツール

![新しいノートブック](docs/assets/asset_list.png)

人工知能が主導する世界において、思考し 🧠 新たな知識を獲得する力 💡 は、一部の人だけの特権であってはならず、特定の単一プロバイダーに制限されるべきでもありません。

**Open Notebook でできること：**
- 🔒 **データの主権を確保** - リサーチデータをプライベートかつ安全に管理
- 🤖 **AI モデルを自由に選択** - OpenAI、Anthropic、Google、Mistral、Ollama、さらに任意の OpenAI 互換サーバー（LM Studio、vLLM）を含む 20 以上のプロバイダーに対応
- 📚 **マルチモーダルコンテンツを整理** - PDF、動画、音声、Web ページなどに対応
- 🎙️ **プロ品質のポッドキャストを生成** - 高度なマルチスピーカー・ポッドキャスト生成
- 🔍 **インテリジェント検索** - すべてのコンテンツを横断する全文検索とベクトル検索
- 💬 **コンテキスト付きチャット** - 自分のリサーチ資料に基づいた AI 対話
- 🌐 **多言語 UI** - 英語、アラビア語、ベンガル語、カタルーニャ語、中国語（簡体字・繁体字）、フランス語、ドイツ語、ヘブライ語、インドネシア語、イタリア語、日本語、ペルシャ語、ポーランド語、ポルトガル語、ロシア語、スペイン語、スウェーデン語、トルコ語

プロジェクトの詳細は [https://www.open-notebook.ai](https://www.open-notebook.ai) をご覧ください。

---

## 🆚 Open Notebook と Google Notebook LM の比較

| 機能 | Open Notebook | Google Notebook LM | 強み |
|---------|---------------|--------------------|-----------|
| **プライバシーと管理** | セルフホスト、自分のデータ | Google クラウドのみ | 完全なデータ主権 |
| **AI プロバイダー選択** | クラウド・ローカル問わず 20 以上（OpenAI、Anthropic、Google、Ollama、LM Studio など） | Google モデルのみ | 柔軟性とコスト最適化 |
| **ポッドキャスト話者** | カスタムプロフィール付き 1〜4 名 | 2 名のみ | 圧倒的な柔軟性 |
| **コンテンツ変換** | カスタムおよび組み込み変換 | 選択肢が限定的 | 無制限の処理能力 |
| **API アクセス** | 完全な REST API | API なし | 完全な自動化 |
| **デプロイ** | Docker、クラウド、ローカル | Google ホストのみ | どこでもデプロイ可能 |
| **引用** | 使用したソース・ノート・インサイトを明示して回答 | ソース付きで包括的 | 調査の信頼性 |
| **カスタマイズ** | オープンソース、完全カスタマイズ可能 | クローズドシステム | 無制限の拡張性 |
| **コスト** | AI 利用分のみ支払い | 無料枠＋月額サブスクリプション | 透明かつ管理可能 |

**Open Notebook を選ぶ理由**
- 🔒 **プライバシー最優先**：機密性の高いリサーチを完全にプライベートに保持
- 💰 **コスト管理**：より安価な AI プロバイダーを選んだり、Ollama でローカル実行したり可能
- 🎙️ **より優れたポッドキャスト**：2 名固定のディープダイブ形式ではなく、完全な台本制御とマルチ話者の柔軟性
- 🔧 **無制限のカスタマイズ**：必要に応じて変更・拡張・連携が可能
- 🌐 **ベンダーロックインなし**：プロバイダーを自由に切り替え、任意の場所にデプロイし、データを自分で所有

### 使用技術

[![Python][Python]][Python-url] [![Next.js][Next.js]][Next-url] [![React][React]][React-url] [![SurrealDB][SurrealDB]][SurrealDB-url] [![LangChain][LangChain]][LangChain-url]

## 🚀 クイックスタート

### 前提条件
- [Docker Desktop](https://www.docker.com/products/docker-desktop/)（macOS、Windows）または Compose プラグイン付き Docker Engine（Linux）
- AI プロバイダーの API キー、または Ollama などのローカルモデルサーバー。設定ファイルではなく UI 上で追加します。

### ステップ 1：docker-compose.yml をダウンロード
```bash
mkdir open-notebook && cd open-notebook
curl -o docker-compose.yml https://raw.githubusercontent.com/lfnovo/open-notebook/main/docker-compose.yml
```

これは本リポジトリ公式の [docker-compose.yml](docker-compose.yml) です。`surrealdb`（データベース）と `open_notebook`（UI、API、バックグラウンドワーカー）の 2 つのサービスを起動します。

### ステップ 2：暗号化キーを設定
`docker-compose.yml` と同じディレクトリに `.env` ファイルを作成し、`OPEN_NOTEBOOK_ENCRYPTION_KEY` に自身で生成した長いランダム文字列を設定します（例：`openssl rand -hex 32`。[その他の方法](docs/1-INSTALLATION/docker-compose.md#step-2-set-your-encryption-key)）。同梱の Compose ファイルは `.env` からこの値を読み込みます。`docker-compose.yml` 内の該当行を直接編集する方法も有効です。保存する API キーの暗号化に使われるため、大切に保管してください。どちらも未設定の場合、従来のプレースホルダーを使っていた環境向けに `change-me-to-a-secret-string` へフォールバックします。既存の環境で旧 Compose ファイルに独自のキーを設定していた場合は、ファイルを置き換える前にそのキーをそのまま `.env` にコピーしてください（新しく生成しないでください）。フォールバック値は公開されているため、プロバイダーキーを保存する前に必ず置き換えてください。

> **共有ネットワークやサーバーで運用する場合**：UI（`8502`）と API（`5055`）はデフォルトですべてのネットワークインターフェースに公開され、パスワードは設定されていません。他の端末からこのマシンへアクセスできる環境では、起動前に 2 つのポート設定行を `"127.0.0.1:8502:8502"` および `"127.0.0.1:5055:5055"` に変更するか、同じ `.env` ファイルに `OPEN_NOTEBOOK_PASSWORD` を設定してください。

### ステップ 3：サービスを起動
```bash
docker compose up -d
```

約 30 秒待ってから **http://localhost:8502** を開きます。

### ステップ 4：AI プロバイダーを接続
1. サイドバーの Manage 配下にある **Models** を開きます。
2. 利用するプロバイダー（OpenAI、Anthropic、Google など）を選び、**Add Configuration** をクリックします。
3. 名前と API キーを入力し（Ollama などのローカルプロバイダーでは代わりに **Base URL** を入力）、**Add Configuration** をクリックします。
4. 作成した設定で **Test** をクリックし、接続を確認します。
5. **Models** をクリックし、**Model Type** を選択して追加したいモデルにチェックを入れ、**Add** をクリックします。少なくとも 1 つの **Language** モデルと 1 つの **Embedding** モデルを追加してください。
6. **Default Model Assignments** の下で **Auto-assign Defaults** をクリックします（または手動でモデルを指定します）。

これで完了です！ノートブックを作成し、ソースを追加してチャットを始めましょう。詳しい手順：[プロバイダーの接続](docs/4-AI-PROVIDERS/index.md#connect-a-provider)。

> **API キーが必要な場合**：以下から取得できます。[OpenAI](https://platform.openai.com/api-keys) · [Anthropic](https://console.anthropic.com/settings/keys) · [Google](https://aistudio.google.com/app/apikey) · [Groq](https://console.groq.com/keys)
>
> Anthropic と Groq には Embedding モデルがないため、対応プロバイダーと組み合わせて使用してください（[対応表](#provider-support-matrix)を参照）。

> **無料でローカル AI を使いたい場合**：[ローカルクイックスタート](docs/0-START-HERE/quick-start-local.md)（Docker 上の Ollama）を参照してください。

---

### 📚 その他のインストール方法

- **[Ollama を使ったローカル AI](docs/0-START-HERE/quick-start-local.md)** - API コストなしでモデルをローカル実行
- **[Docker Compose ガイド](docs/1-INSTALLATION/docker-compose.md)** - 設定、バックアップ、アップデート、リモートアクセス
- **[ソースからビルド（開発者向け）](docs/1-INSTALLATION/from-source.md)** - 開発・コントリビュート向け
- **[完全インストールガイド](docs/1-INSTALLATION/index.md)** - すべてのデプロイシナリオを網羅

---

### 📖 ヘルプが必要ですか？

- **🤖 AI インストールアシスタント**：[導入を支援する CustomGPT](https://chatgpt.com/g/g-68776e2765b48191bd1bae3f30212631-open-notebook-installation-assistant)
- **🆘 トラブルシューティング**：[5 分トラブルシューティングガイド](docs/6-TROUBLESHOOTING/quick-fixes.md)
- **💬 コミュニティサポート**：[Discord サーバー](https://discord.gg/37XJPXfz2w)
- **🐛 不具合報告**：[GitHub Issues](https://github.com/lfnovo/open-notebook/issues)

---

## Star 履歴

[![Star 履歴チャート](https://star-history.dera.page/svg?repos=lfnovo/open-notebook&type=date&legend=top-left)](https://star-history.dera.page/#lfnovo/open-notebook&type=date&legend=top-left)


## プロバイダー対応マトリクス

[Esperanto](https://github.com/lfnovo/esperanto) ライブラリにより、以下のプロバイダーを標準サポートしています。各列はプロバイダーが提供するモデル種別を示しており、実際に利用できる機能はアカウント契約に依存します。

| プロバイダー     | LLM 対応 | Embedding 対応 | Speech-to-Text | Text-to-Speech |
|--------------|-------------|------------------|----------------|----------------|
| OpenAI       | ✅          | ✅               | ✅             | ✅             |
| Anthropic    | ✅          | ❌               | ❌             | ❌             |
| Google (GenAI) | ✅          | ✅               | ✅             | ✅             |
| Groq         | ✅          | ❌               | ✅             | ❌             |
| Mistral      | ✅          | ✅               | ✅             | ✅             |
| DeepSeek     | ✅          | ❌               | ❌             | ❌             |
| xAI          | ✅          | ❌               | ❌             | ✅             |
| OpenRouter   | ✅          | ✅               | ✅             | ✅             |
| DashScope (Qwen) | ✅          | ❌               | ❌             | ❌             |
| MiniMax      | ✅          | ❌               | ❌             | ✅             |
| Novita       | ✅          | ❌               | ❌             | ❌             |
| SiliconFlow  | ✅          | ❌               | ❌             | ❌             |
| Z.ai         | ✅          | ❌               | ❌             | ❌             |
| PayPerQ (PPQ) | ✅          | ✅               | ✅             | ✅             |
| Cohere       | ✅          | ✅               | ❌             | ❌             |
| Voyage       | ❌          | ✅               | ❌             | ❌             |
| ElevenLabs   | ❌          | ❌               | ✅             | ✅             |
| Deepgram     | ❌          | ❌               | ✅             | ✅             |
| Ollama       | ✅          | ✅               | ❌             | ❌             |
| oMLX         | ✅          | ✅               | ❌             | ❌             |
| Azure OpenAI | ✅          | ✅               | ✅             | ✅             |
| Vertex AI    | ✅          | ✅               | ❌             | ✅             |
| OpenAI Compatible* | ✅          | ✅               | ✅             | ✅             |
| Anthropic Compatible | ✅          | ❌               | ❌             | ❌             |

*LM Studio および任意の OpenAI 互換エンドポイントに対応しています。[oMLX](https://omlx.ai/)（Apple Silicon）ではネイティブの **oMLX** プロバイダーの利用を推奨します。詳細は [docs/5-CONFIGURATION/omlx.md](docs/5-CONFIGURATION/omlx.md) をご覧ください。

## ✨ 主な機能

### コア機能
- **🔒 プライバシーファースト**：セルフホスト型で、ローカルモデルを使えばデータは一切外部に出ません
- **🎯 マルチノートブック管理**：複数のリサーチプロジェクトをシームレスに整理
- **📚 汎用コンテンツ対応**：PDF、動画、音声、Web ページ、Office ドキュメントなど
- **🤖 マルチモデル AI 対応**：OpenAI、Anthropic、Ollama、Google、LM Studio など 20 以上のプロバイダー
- **🎙️ プロ品質のポッドキャスト生成**：Episode Profiles を用いた高度なマルチスピーカー・ポッドキャスト
- **🔍 インテリジェント検索**：すべてのコンテンツに対する全文検索＋ベクトル検索
- **💬 コンテキスト認識チャット**：リサーチ資料に基づいた AI 対話
- **📝 AI 支援ノート**：インサイトの自動生成や手動でのノート作成

### 高度な機能
- **⚡ 推論モデル対応**：DeepSeek-R1 や Qwen3 などの思考モデルを完全サポート
- **🔧 コンテンツ変換**：要約や知見抽出のための強力なカスタムアクション
- **🌐 包括的な REST API**：カスタム連携のための完全なプログラマティックアクセス [![API Docs](https://img.shields.io/badge/API-Documentation-blue?style=flat-square)](http://localhost:5055/docs)
- **🔐 オプションのパスワード保護**：認証により公開デプロイを保護
- **📊 きめ細かなコンテキスト制御**：AI モデルに渡す情報を厳密に選択
- **📎 引用表示**：適切な出典リンク付きの回答を取得


## ポッドキャスト機能

[![ポッドキャストのサンプルを聴く](https://img.youtube.com/vi/D-760MlGwaI/0.jpg)](https://www.youtube.com/watch?v=D-760MlGwaI)

## 📚 ドキュメント

### はじめに
- **[📖 イントロダクション](docs/0-START-HERE/index.md)** - Open Notebook でできることを知る
- **[⚡ クラウドプロバイダーでクイックスタート](docs/0-START-HERE/quick-start-cloud.md)** - OpenAI、Anthropic、Google などを 5 分で導入
- **[🔧 インストール](docs/1-INSTALLATION/index.md)** - 包括的なセットアップガイド
- **[🎯 完全ローカル実行](docs/0-START-HERE/quick-start-local.md)** - Ollama / LM Studio で完全プライベート運用

### ユーザーガイド
- **[📱 インターフェース概要](docs/3-USER-GUIDE/interface-overview.md)** - 画面構成を理解する
- **[📚 ノートブック・ソース・ノート](docs/2-CORE-CONCEPTS/notebooks-sources-notes.md)** - リサーチの整理方法
- **[📄 ソースの追加](docs/3-USER-GUIDE/adding-sources.md)** - コンテンツ種別の管理
- **[📝 ノートの活用](docs/3-USER-GUIDE/working-with-notes.md)** - ノートの作成と管理
- **[💬 効果的なチャット](docs/3-USER-GUIDE/chat-effectively.md)** - AI との対話テクニック
- **[🔍 検索](docs/3-USER-GUIDE/search.md)** - 情報を見つける

### 高度なトピック
- **[🎙️ ポッドキャスト生成](docs/2-CORE-CONCEPTS/podcasts-explained.md)** - プロ品質のポッドキャストを作成
- **[🔧 コンテンツ変換](docs/3-USER-GUIDE/transformations.md)** - コンテンツ処理のカスタマイズ
- **[🤖 AI プロバイダー](docs/4-AI-PROVIDERS/index.md)** - プロバイダー接続とデフォルトモデル設定
- **[🔌 MCP 連携](docs/5-CONFIGURATION/mcp-integration.md)** - Claude Desktop、VS Code、その他 MCP クライアントとの接続
- **[🔧 REST API リファレンス](docs/7-DEVELOPMENT/api-reference.md)** - 完全な API ドキュメント
- **[🔐 セキュリティ](docs/5-CONFIGURATION/security.md)** - パスワード保護とプライバシー
- **[🚀 デプロイ](docs/1-INSTALLATION/index.md)** - あらゆる環境向けのデプロイガイド
- **[🧭 ビジョンと原則](VISION.md)** - Open Notebook の目指す姿と方向性
- **[🛠️ 開発者ドキュメント](docs/7-DEVELOPMENT/index.md)** - アーキテクチャ、環境構築、コントリビュート、設計判断記録

<p align="right">(<a href="#readme-top">トップへ戻る</a>)</p>

## 🗺️ 今後の方向性

現在は新しい機能領域を広げる前に、あらゆるプロバイダーとデプロイ環境でコア体験（ソース、チャット、検索、ノート、ポッドキャスト）を盤石にすることに注力しています。マルチユーザー対応、新しい出力形式、MCP 経由で Open Notebook を操作するエージェントといった大きな方向性は、[VISION.md](VISION.md#horizon) の **Horizon** セクションに記載しています。これらは方向性であり、期日付きの約束ではありません。

提案されている機能やプロダクトアイデアは [GitHub Discussions](https://github.com/lfnovo/open-notebook/discussions/categories/ideas)、既知のバグや承認済みタスクは [open Issues](https://github.com/lfnovo/open-notebook/issues) をご覧ください。最近の変更点は [CHANGELOG](CHANGELOG.md) にまとまっています。

<p align="right">(<a href="#readme-top">トップへ戻る</a>)</p>


## 📖 ヘルプが必要ですか？
- **🤖 AI インストールアシスタント**：[Open Notebook の導入を手伝う CustomGPT](https://chatgpt.com/g/g-68776e2765b48191bd1bae3f30212631-open-notebook-installation-assistant) がステップごとに案内します！
- **Open Notebook が初めての方**：まずは[スタートガイド](docs/0-START-HERE/index.md)へ
- **インストールでお困りの方**：[インストールガイド](docs/1-INSTALLATION/index.md)をご確認ください
- **実際の動きを試したい方**：[クイックスタートチュートリアル](docs/0-START-HERE/index.md)をお試しください

## 🤝 コミュニティ＆コントリビュート

### コミュニティに参加する
- 💬 **[Discord サーバー](https://discord.gg/37XJPXfz2w)** - 質問、アイデア共有、他のユーザーとの交流
- 𝕏 **[X で @lfnovo をフォロー](https://x.com/lfnovo)** - メンテナーからの最新アップデートとニュース
- 💡 **[GitHub Discussions](https://github.com/lfnovo/open-notebook/discussions)** - 質問や、機能・プロダクト方針・デザイン・アーキテクチャの議論
- 🐛 **[GitHub Issues](https://github.com/lfnovo/open-notebook/issues)** - 再現可能なバグ報告や承認済みタスクの確認
- ⭐ **リポジトリにスターを付ける** - プロジェクトを応援し、より多くの人に Open Notebook を知ってもらいましょう

### コントリビュート
皆さまからのコントリビュートを歓迎します！特に以下の分野で協力者を募集しています：
- **フロントエンド開発**：モダンな Next.js/React UI の改善
- **テストとバグ修正**：Open Notebook のさらなる安定化
- **機能開発**：最高のリサーチツールを一緒に作り上げる
- **ドキュメント**：ガイドやチュートリアルの充実

**現在の技術スタック**：Python、FastAPI、Next.js、React、SurrealDB

参加手順の詳細は [Contributing Guide](CONTRIBUTING.md)（[AI 支援コントリビューションのガイドライン](docs/7-DEVELOPMENT/contributing.md#ai-assisted-and-agent-generated-prs)を含む）をご覧ください。何を作り、何を作らないかについては [VISION.md](VISION.md) を参照してください。

<p align="right">(<a href="#readme-top">トップへ戻る</a>)</p>


## 📄 ライセンス

Open Notebook は MIT ライセンスのもとで公開されています。詳細は [LICENSE](LICENSE) ファイルをご覧ください。


**コミュニティサポート**：
- 💬 [Discord サーバー](https://discord.gg/37XJPXfz2w) - 質問、アイデア共有、ユーザー同士の交流
- 𝕏 [X で @lfnovo をフォロー](https://x.com/lfnovo) - メンテナーからの更新情報とお知らせ
- 💡 [GitHub Discussions](https://github.com/lfnovo/open-notebook/discussions) - 質問とアイデアのブラッシュアップ
- 🐛 [GitHub Issues](https://github.com/lfnovo/open-notebook/issues) - 再現可能なバグ報告と承認済みタスク
- 🌐 [公式サイト](https://www.open-notebook.ai) - プロジェクトの詳細を見る

<p align="right">(<a href="#readme-top">トップへ戻る</a>)</p>


<!-- MARKDOWN LINKS & IMAGES -->
<!-- https://www.markdownguide.org/basic-syntax/#reference-style-links -->
[contributors-shield]: https://img.shields.io/github/contributors/lfnovo/open-notebook.svg?style=for-the-badge
[contributors-url]: https://github.com/lfnovo/open-notebook/graphs/contributors
[forks-shield]: https://img.shields.io/github/forks/lfnovo/open-notebook.svg?style=for-the-badge
[forks-url]: https://github.com/lfnovo/open-notebook/network/members
[stars-shield]: https://img.shields.io/github/stars/lfnovo/open-notebook.svg?style=for-the-badge
[stars-url]: https://github.com/lfnovo/open-notebook/stargazers
[issues-shield]: https://img.shields.io/github/issues/lfnovo/open-notebook.svg?style=for-the-badge
[issues-url]: https://github.com/lfnovo/open-notebook/issues
[license-shield]: https://img.shields.io/github/license/lfnovo/open-notebook.svg?style=for-the-badge
[license-url]: https://github.com/lfnovo/open-notebook/blob/main/LICENSE
[linkedin-shield]: https://img.shields.io/badge/-LinkedIn-black.svg?style=for-the-badge&logo=linkedin&colorB=555
[linkedin-url]: https://linkedin.com/in/lfnovo
[Next.js]: https://img.shields.io/badge/Next.js-000000?style=for-the-badge&logo=next.js&logoColor=white
[Next-url]: https://nextjs.org/
[React]: https://img.shields.io/badge/React-61DAFB?style=for-the-badge&logo=react&logoColor=black
[React-url]: https://reactjs.org/
[Python]: https://img.shields.io/badge/Python-3776AB?style=for-the-badge&logo=python&logoColor=white
[Python-url]: https://www.python.org/
[LangChain]: https://img.shields.io/badge/LangChain-3A3A3A?style=for-the-badge&logo=chainlink&logoColor=white
[LangChain-url]: https://www.langchain.com/
[SurrealDB]: https://img.shields.io/badge/SurrealDB-FF5E00?style=for-the-badge&logo=databricks&logoColor=white
[SurrealDB-url]: https://surrealdb.com/
