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
  <a href="https://github.com/HariHaranDFX/open-notebook">
    <img src="docs/assets/hero.svg" alt="Logo">
  </a>

  <h3 align="center">Open Notebook</h3>

  <p align="center">
    Googleの Notebook LM に対する、オープンソースかつプライバシーを重視した代替ツールです！
    <br /><strong>ヘルプの取得、ワークフローのアイデア共有、機能提案のためにぜひ<a href="https://discord.gg/37XJPXfz2w">Discordサーバー</a>にご参加ください！</strong>
    <br />
    <a href="https://www.open-notebook.ai"><strong>ウェブサイトを見る »</strong></a>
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
<a href="https://trendshift.io/repositories/14536" target="_blank"><img src="https://trendshift.io/api/badge/repositories/14536" alt="Open Notebook | Trendshift" style="width: 250px; height: 55px;" width="250" height="55"/></a>
</p>

<div align="center">
  <!-- Keep these links. Translations will automatically update with the README. -->
  <a href="https://zdoc.app/de/HariHaranDFX/open-notebook">Deutsch</a> | 
  <a href="https://zdoc.app/es/HariHaranDFX/open-notebook">Español</a> | 
  <a href="https://zdoc.app/fr/HariHaranDFX/open-notebook">français</a> | 
  <a href="https://zdoc.app/ja/HariHaranDFX/open-notebook">日本語</a> | 
  <a href="https://zdoc.app/ko/HariHaranDFX/open-notebook">한국어</a> | 
  <a href="https://zdoc.app/pt/HariHaranDFX/open-notebook">Português</a> | 
  <a href="https://zdoc.app/ru/HariHaranDFX/open-notebook">Русский</a> | 
  <a href="https://zdoc.app/zh/HariHaranDFX/open-notebook">中文</a>
</div>

## Notebook LM のプライベート、マルチモデル、100% ローカル、高機能な代替ツール

![New Notebook](docs/assets/asset_list.png)

人工知能が席巻する世界において、思考し 🧠 新しい知識を習得する能力 💡 は、少数の特権であってはならず、単一のプロバイダーに制限されるべきでもありません。

**open-notebook は以下のことを可能にします：**
- 🔒 **データを管理する** - 研究データをプライベートかつ安全に保ちます
- 🤖 **AIモデルを選択する** - OpenAI、Anthropic、Ollama、LM Studioなど18以上のプロバイダーをサポート
- 📚 **マルチモーダルなコンテンツを整理する** - PDF、動画、音声、ウェブページなどをサポート
- 🎙️ **プロ仕様のポッドキャストを生成する** - 高度な複数話者対応のポッドキャスト生成
- 🔍 **インテリジェントに検索する** - すべてのコンテンツに対する全文検索およびベクトル検索
- 💬 **コンテキスト付きでチャットする** - 研究に基づいたAIとの会話
- 🌐 **多言語UI** - 英語、ポルトガル語、中国語（簡体字・繁体字）、日本語、ロシア語、ベンガル語をサポート

プロジェクトの詳細については [https://www.open-notebook.ai](https://www.open-notebook.ai) をご覧ください。

---

## 🆚 open-notebook と Google Notebook LM の比較

| 機能 | open-notebook | Google Notebook LM | メリット |
|---------|---------------|--------------------|-----------|
| **プライバシーと管理** | セルフホスト、お客様のデータ | Googleクラウドのみ | 完全なデータ主権 |
| **AIプロバイダーの選択肢** | 18以上のプロバイダー（OpenAI、Anthropic、Ollama、LM Studioなど） | Googleモデルのみ | 柔軟性とコスト最適化 |
| **ポッドキャストの話者** | カスタムプロファイル付きの1〜4人の話者 | 2人の話者のみ | 圧倒的な柔軟性 |
| **コンテンツ変換** | カスタムおよび組み込み | 限られたオプション | 無制限の処理能力 |
| **APIアクセス** | 完全なREST API | APIなし | 完全な自動化 |
| **デプロイ** | Docker、クラウド、またはローカル | Googleホストのみ | どこにでもデプロイ可能 |
| **引用** | 基本的な参照（今後改善予定） | ソース付きの包括的なもの | 研究の信頼性 |
| **カスタマイズ** | オープンソース、完全にカスタマイズ可能 | クローズドシステム | 無制限の拡張性 |
| **コスト** | AIの使用分のみお支払い | 無料プラン ＋ 月額サブスクリプション | 透明性が高く制御可能 |

**open-notebook を選ぶ理由**
- 🔒 **プライバシー優先**: 機密性の高い研究データが完全に非公開に保たれます
- 💰 **コスト管理**: より安価なAIプロバイダーを選択するか、Ollamaでローカル実行できます
- 🎙️ **優れたポッドキャスト**: 台本の完全な制御と複数話者の柔軟性を備え、制限された2話者の深掘り形式とは異なります
- 🔧 **無制限のカスタマイズ**: 必要に応じて修正、拡張、統合を行えます
- 🌐 **ベンダーロックインなし**: プロバイダーの切り替え、任意の場所へのデプロイ、データの所有が可能

### 使用技術

[![Python][Python]][Python-url] [![Next.js][Next.js]][Next-url] [![React][React]][React-url] [![SurrealDB][SurrealDB]][SurrealDB-url] [![LangChain][LangChain]][LangChain-url]

## 🚀 クイックスタート（2分）

### 前提条件
- [Docker Desktop](https://www.docker.com/products/docker-desktop/) がインストールされていること
- 以上です！（APIキーは後ほどUIで設定します）

### ステップ 1: `docker-compose.yml` を取得する

**オプション A:** 直接ダウンロードする
```bash
curl -o docker-compose.yml https://raw.githubusercontent.com/HariHaranDFX/open-notebook/main/docker-compose.yml
```

**オプション B:** 手動でファイルを作成する
`docker-compose.yml` という名前の新しいファイルに以下をコピーします：

```yaml
services:
  surrealdb:
    image: surrealdb/surrealdb:v2
    # Credentials default to root:root for a zero-config local setup. Before
    # exposing this instance to a network, set SURREAL_USER / SURREAL_PASSWORD
    # in a .env file (see .env.example) — they are applied here and to the
    # open_notebook service below, so the two always stay in sync.
    # List (exec) form so each interpolated value stays a single argument —
    # a password containing spaces would otherwise be split into several.
    command: ["start", "--log", "info", "--user", "${SURREAL_USER:-root}", "--pass", "${SURREAL_PASSWORD:-root}", "rocksdb:/mydata/mydatabase.db"]
    user: root  # Required for bind mounts on Linux
    ports:
      # Bound to localhost only: the open_notebook service reaches this over
      # the internal compose network regardless, so the host port is purely
      # for local debugging (e.g. Surrealist, `surreal sql`). Exposing this
      # on 0.0.0.0 would let anyone who can reach the host connect with the
      # default root:root credentials.
      - "127.0.0.1:8000:8000"
    volumes:
      - ./surreal_data:/mydata
    environment:
      - SURREAL_EXPERIMENTAL_GRAPHQL=true
    restart: always
    pull_policy: always

  open_notebook:
    image: haribabudfx/open-notebook-commercial:latest
    ports:
      - "8502:8502"  # Web UI
      - "5055:5055"  # REST API
    environment:
      # REQUIRED: Change this to your own secret string
      # This encrypts your API keys in the database
      - OPEN_NOTEBOOK_ENCRYPTION_KEY=change-me-to-a-secret-string

      # Database connection. SURREAL_USER / SURREAL_PASSWORD default to root:root
      # for local use; override them in a .env file before exposing the instance
      # (the same values configure the surrealdb service above).
      - SURREAL_URL=ws://surrealdb:8000/rpc
      - SURREAL_USER=${SURREAL_USER:-root}
      - SURREAL_PASSWORD=${SURREAL_PASSWORD:-root}
      - SURREAL_NAMESPACE=open_notebook
      - SURREAL_DATABASE=open_notebook
    volumes:
      - ./notebook_data:/app/data
    depends_on:
      - surrealdb
    restart: always
    pull_policy: always
```

### ステップ 2: 暗号化キーを設定する
`docker-compose.yml` を編集し、次の行を変更します：
```yaml
- OPEN_NOTEBOOK_ENCRYPTION_KEY=change-me-to-a-secret-string
```
任意のシークレット値に変更します（例: `my-super-secret-key-123`）

### ステップ 3: サービスを起動する
```bash
docker compose up -d
```

15〜20秒ほど待ってから、次を開きます: **http://localhost:8502**

### ステップ 4: AIプロバイダーを設定する
1. **Models**（モデル）に移動し、プロバイダーを選択します（OpenAI、Anthropic、Googleなど）
2. **+ Add Configuration**（設定を追加）をクリックします
3. 必要に応じてAPIキーやその他の情報を貼り付け、**Add Configuration** をクリックします
4. **Test** をクリックして接続テストを行います
5. **Sync Models**（モデルの同期）をクリックし、含めるモデルにチェックを入れます
6. **Default Model Assignments**（デフォルトモデルの割り当て）の下にある **Auto-Assign Defaults**（デフォルトを自動割り当て）をクリックするか、どのタスクにどのモデルを使用するかを手動で指定します

完了です！最初のノートブックを作成する準備が整いました。

> **APIキーが必要ですか？** 以下から取得できます：
> [OpenAI](https://platform.openai.com/api-keys) · [Anthropic](https://console.anthropic.com/) · [Google](https://aistudio.google.com/) · [Groq](https://console.groq.com/) （無料枠あり）

> **無料のローカルAIを使用したいですか？** Ollamaの設定については [examples/docker-compose-ollama.yml](examples/) をご覧ください。

---

### 📚 その他のインストール方法

- **[Ollamaを使用する（無料のローカルAI）](examples/docker-compose-ollama.yml)** - APIコストなしでモデルをローカル実行
- **[ソースからビルド（開発者向け）](docs/1-INSTALLATION/from-source.md)** - 開発およびコントリビューション用
- **[完全なインストールガイド](docs/1-INSTALLATION/index.md)** - すべてのデプロイシナリオ

---

### 📖 ヘルプが必要ですか？

- **🤖 AIインストールアシスタント**: [インストールを支援するCustomGPT](https://chatgpt.com/g/g-68776e2765b48191bd1bae3f30212631-open-notebook-installation-assistant)
- **🆘 トラブルシューティング**: [5分でわかるトラブルシューティングガイド](docs/6-TROUBLESHOOTING/quick-fixes.md)
- **💬 コミュニティサポート**: [Discordサーバー](https://discord.gg/37XJPXfz2w)
- **🐛 バグ報告**: [GitHub Issues](https://github.com/HariHaranDFX/open-notebook/issues)

---

## スターの推移 (Star History)

[![Star History Chart](https://api.star-history.com/svg?repos=HariHaranDFX/open-notebook&type=date&legend=top-left)](https://www.star-history.com/#HariHaranDFX/open-notebook&type=date&legend=top-left)


## プロバイダーサポートマトリックス

[Esperanto](https://github.com/lfnovo/esperanto) ライブラリのおかげで、これらのプロバイダーをすぐにサポートしています！

| プロバイダー | LLMサポート | 埋め込みサポート | 音声認識 (Speech-to-Text) | 音声合成 (Text-to-Speech) |
|--------------|-------------|------------------|----------------|----------------|
| OpenAI       | ✅          | ✅               | ✅             | ✅             |
| Anthropic    | ✅          | ❌               | ❌             | ❌             |
| Groq         | ✅          | ❌               | ✅             | ✅             |
| Google (GenAI) | ✅          | ✅               | ✅             | ✅             |
| Vertex AI    | ✅          | ✅               | ❌             | ✅             |
| Ollama       | ✅          | ✅               | ❌             | ❌             |
| oMLX         | ✅          | ✅               | ❌             | ❌             |
| Perplexity   | ✅          | ❌               | ❌             | ❌             |
| ElevenLabs   | ❌          | ❌               | ✅             | ✅             |
| Deepgram     | ❌          | ❌               | ✅             | ✅             |
| Azure OpenAI | ✅          | ✅               | ✅             | ✅             |
| Mistral      | ✅          | ✅               | ✅             | ✅             |
| DeepSeek     | ✅          | ❌               | ❌             | ❌             |
| Cohere       | ✅          | ✅               | ❌             | ❌             |
| Voyage       | ❌          | ✅               | ❌             | ❌             |
| xAI          | ✅          | ❌               | ❌             | ✅             |
| OpenRouter   | ✅          | ✅               | ✅             | ✅             |
| DashScope (Qwen) | ✅          | ❌               | ❌             | ❌             |
| MiniMax      | ✅          | ❌               | ❌             | ❌             |
| Novita       | ✅          | ❌               | ❌             | ❌             |
| PayPerQ (PPQ) | ✅          | ✅               | ✅             | ✅             |
| OpenAI Compatible* | ✅          | ✅               | ✅             | ✅             |

*LM Studioおよび任意のOpenAI互換エンドポイントをサポートします。[oMLX](https://omlx.ai/)（Apple Silicon）の場合は、ネイティブの **oMLX** プロバイダーをお勧めします。[docs/5-CONFIGURATION/omlx.md](docs/5-CONFIGURATION/omlx.md) をご覧ください。

## ✨ 主な機能

### コア機能
- **🔒 プライバシー第一**: データはお客様の管理下に置かれ、クラウドへの依存はありません
- **🎯 マルチノートブック管理**: 複数の研究プロジェクトをシームレスに管理
- **📚 ユニバーサルなコンテンツサポート**: PDF、動画、音声、ウェブページ、Office文書など
- **🤖 マルチモデルAIサポート**: OpenAI、Anthropic、Ollama、Google、LM Studioなど18以上のプロバイダー
- **🎙️ プロ仕様のポッドキャスト生成**: エピソードプロファイルを備えた高度な複数話者ポッドキャスト
- **🔍 インテリジェント検索**: すべてのコンテンツに対する全文検索およびベクトル検索
- **💬 コンテキスト認識型チャット**: 研究資料に基づくAIとの会話
- **📝 AIアシスト付きノート**: インサイトの生成または手動でのノート作成

### 高度な機能
- **⚡ 推論モデルのサポート**: DeepSeek-R1やQwen3などの思考モデルを完全サポート
- **🔧 コンテンツ変換**: 要約やインサイト抽出のための強力なカスタマイズ可能なアクション
- **🌐 包括的なREST API**: カスタム統合のための完全なプログラムによるアクセス [![API Docs](https://img.shields.io/badge/API-Documentation-blue?style=flat-square)](http://localhost:5055/docs)
- **🔐 オプションのパスワード保護**: 認証による安全なパブリックデプロイ
- **📊 きめ細やかなコンテキスト制御**: AIモデルと共有する内容を正確に選択
- **📎 引用**: 適切なソースの引用付きで回答を取得


## ポッドキャスト機能

[![ポッドキャストのサンプルを見る](https://img.youtube.com/vi/D-760MlGwaI/0.jpg)](https://www.youtube.com/watch?v=D-760MlGwaI)

## 📚 ドキュメント

### はじめに
- **[📖 はじめに (Introduction)](docs/0-START-HERE/index.md)** - open-notebook の機能について学ぶ
- **[⚡ OpenAIによるクイックスタート](docs/0-START-HERE/quick-start-openai.md)** - 5分でセットアップして実行
- **[🔧 インストール](docs/1-INSTALLATION/index.md)** - 包括的なセットアップガイド
- **[🎯 完全ローカル実行](docs/0-START-HERE/quick-start-local.md)** - Ollama/LM Studioによる完全なプライベート実行

### ユーザーガイド
- **[📱 インターフェースの概要](docs/3-USER-GUIDE/interface-overview.md)** - レイアウトの理解
- **[📚 ノートブック、ソース、ノート](docs/2-CORE-CONCEPTS/notebooks-sources-notes.md)** - 研究の整理
- **[📄 ソースの追加](docs/3-USER-GUIDE/adding-sources.md)** - コンテンツタイプの管理
- **[📝 ノートの操作](docs/3-USER-GUIDE/working-with-notes.md)** - ノートの作成と管理
- **[💬 効果的なチャット](docs/3-USER-GUIDE/chat-effectively.md)** - AIとの会話
- **[🔍 検索](docs/3-USER-GUIDE/search.md)** - 情報の検索

### 高度なトピック
- **[🎙️ ポッドキャスト生成](docs/2-CORE-CONCEPTS/podcasts-explained.md)** - プロ仕様のポッドキャストを作成
- **[🔧 コンテンツ変換](docs/3-USER-GUIDE/transformations.md)** - コンテンツ処理のカスタマイズ
- **[🤖 AIモデル](docs/4-AI-PROVIDERS/index.md)** - AIモデルの設定
- **[🔌 MCP統合](docs/5-CONFIGURATION/mcp-integration.md)** - Claude Desktop、VS Code、その他のMCPクライアントとの接続
- **[🔧 REST APIリファレンス](docs/7-DEVELOPMENT/api-reference.md)** - 完全なAPIドキュメント
- **[🔐 セキュリティ](docs/5-CONFIGURATION/security.md)** - パスワード保護とプライバシー
- **[🚀 デプロイ](docs/1-INSTALLATION/index.md)** - すべてのシナリオに向けた完全なデプロイガイド
- **[🧭 ビジョンと原則](VISION.md)** - open-notebook とは何か、そしてどこに向かうのか
- **[🛠️ 開発者ドキュメント](docs/7-DEVELOPMENT/index.md)** - アーキテクチャ、セットアップ、コントリビューション、決定レコード

<p align="right">(<a href="#readme-top">トップに戻る</a>)</p>

## 🗺️ ロードマップ

### 今後の機能予定
- **ライブフロントエンド更新**: よりスムーズな操作感のためのリアルタイムUI更新
- **非同期処理**: 非同期コンテンツ処理による高速なUI
- **ノートブック間ソース共有**: プロジェクト間で研究資料を再利用
- **ブックマーク連携**: お気に入りのブックマークアプリとの接続

### 最近完了した機能 ✅
- **Next.jsフロントエンド**: パフォーマンスが向上したモダンなReactベースのフロントエンド
- **包括的なREST API**: すべての機能への完全なプログラムによるアクセス
- **マルチモデルサポート**: OpenAI、Anthropic、Ollama、LM Studioなど18以上のAIプロバイダー
- **高度なポッドキャストジェネレーター**: エピソードプロファイルを備えたプロ仕様の複数話者ポッドキャスト
- **コンテンツ変換**: コンテンツ処理のための強力なカスタマイズ可能なアクション
- **拡張された引用**: ソース引用のレイアウト改善とより詳細な制御
- **複数のチャットセッション**: ノートブック内で異なる会話を管理

提案された機能や既知の問題の完全なリストについては、[open issues](https://github.com/HariHaranDFX/open-notebook/issues) をご覧ください。

<p align="right">(<a href="#readme-top">トップに戻る</a>)</p>


## 📖 ヘルプが必要ですか？
- **🤖 AIインストールアシスタント**: [open-notebook のインストールを支援するために構築された CustomGPT](https://chatgpt.com/g/g-68776e2765b48191bd1bae3f30212631-open-notebook-installation-assistant) があります。各ステップを案内してくれます！
- **open-notebook は初めてですか？** [はじめてガイド (Getting Started Guide)](docs/0-START-HERE/index.md) から始めましょう。
- **インストールのヘルプが必要ですか？** [インストールガイド (Installation Guide)](docs/1-INSTALLATION/index.md) をご確認ください。
- **実際の動作を確認したいですか？** [クイックスタートチュートリアル](docs/0-START-HERE/index.md) をお試しください。

## 🤝 コミュニティとコントリビューション

### コミュニティに参加する
- 💬 **[Discordサーバー](https://discord.gg/37XJPXfz2w)** - ヘルプの取得、アイデアの共有、他のユーザーとの交流
- 🐛 **[GitHub Issues](https://github.com/HariHaranDFX/open-notebook/issues)** - バグの報告と機能リクエスト
- ⭐ **リポジトリにスターを付ける** - サポートを示し、他の人が open-notebook を見つけるのを助ける

### コントリビューション
コントリビューションを歓迎します！特に以下の分野でのご協力を探しています：
- **フロントエンド開発**: モダンな Next.js/React UI の改善にご協力ください
- **テストとバグ修正**: open-notebook をより堅牢にする
- **機能開発**: 最高のリサーチツールを一緒に作り上げる
- **ドキュメント**:ガイドやチュートリアルの改善

**現在の技術スタック**: Python, FastAPI, Next.js, React, SurrealDB
**今後のロードマップ**: リアルタイム更新、非同期処理の強化

開始方法の詳細（[AI支援によるコントリビューションのガイドライン](docs/7-DEVELOPMENT/contributing.md#ai-assisted-and-agent-generated-prs)を含む）については、[コントリビューションガイド (Contributing Guide)](CONTRIBUTING.md) をご覧ください。私たちが構築しているもの（および私たちが採用しないもの）を理解するには、[VISION.md](VISION.md) をお読みください。

<p align="right">(<a href="#readme-top">トップに戻る</a>)</p>


## 📄 ライセンス

open-notebook は MIT ライセンスの下でライセンスされています。詳細については [LICENSE](LICENSE) ファイルをご覧ください。


**コミュニティサポート**:
- 💬 [Discordサーバー](https://discord.gg/37XJPXfz2w) - ヘルプの取得、アイデアの共有、ユーザーとの交流
- 🐛 [GitHub Issues](https://github.com/HariHaranDFX/open-notebook/issues) - バグの報告と機能リクエスト
- 🌐 [ウェブサイト](https://www.open-notebook.ai) - プロジェクトの詳細を見る

<p align="right">(<a href="#readme-top">トップに戻る</a>)</p>


<!-- MARKDOWN LINKS & IMAGES -->
<!-- https://www.markdownguide.org/basic-syntax/#reference-style-links -->
[contributors-shield]: https://img.shields.io/github/contributors/HariHaranDFX/open-notebook.svg?style=for-the-badge
[contributors-url]: https://github.com/HariHaranDFX/open-notebook/graphs/contributors
[forks-shield]: https://img.shields.io/github/forks/HariHaranDFX/open-notebook.svg?style=for-the-badge
[forks-url]: https://github.com/HariHaranDFX/open-notebook/network/members
[stars-shield]: https://img.shields.io/github/stars/HariHaranDFX/open-notebook.svg?style=for-the-badge
[stars-url]: https://github.com/HariHaranDFX/open-notebook/stargazers
[issues-shield]: https://img.shields.io/github/issues/HariHaranDFX/open-notebook.svg?style=for-the-badge
[issues-url]: https://github.com/HariHaranDFX/open-notebook/issues
[license-shield]: https://img.shields.io/github/license/HariHaranDFX/open-notebook.svg?style=for-the-badge
[license-url]: https://github.com/HariHaranDFX/open-notebook/blob/main/LICENSE
[linkedin-shield]: https://img.shields.io/badge/-LinkedIn-black.svg?style=for-the-badge&logo=linkedin&colorB=555
[product-screenshot]: images/screenshot.png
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
