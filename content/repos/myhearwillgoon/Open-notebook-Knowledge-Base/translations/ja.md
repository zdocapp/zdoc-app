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
  <a href="https://github.com/myhearwillgoon/Open-notebook-Knowledge-Base">
    <img src="docs/assets/hero.svg" alt="Logo">
  </a>

  <h3 align="center">Open Notebook</h3>

  <p align="center">
    Google Notebook LM に代わる、オープンソースでプライバシー重視の選択肢！
    <br /><strong>ヘルプの入手、ワークフローのアイデア共有、機能提案のために <a href="https://discord.gg/37XJPXfz2w">Discord サーバー</a> に参加しましょう！</strong>
    <br />
    <a href="https://www.open-notebook.ai"><strong>公式サイトを見る »</strong></a>
    <br />
    <br />
    <a href="docs/0-START-HERE/index.md">📚 はじめる</a>
    ·
    <a href="docs/3-USER-GUIDE/index.md">📖 ユーザーガイド</a>
    ·
    <a href="docs/2-CORE-CONCEPTS/index.md">✨ 機能</a>
    ·
    <a href="docs/1-INSTALLATION/index.md">🚀 デプロイ</a>
  </p>
</div>

<p align="center">
<a href="https://trendshift.io/repositories/14536" target="_blank"><img src="https://trendshift.io/api/badge/repositories/14536" alt="myhearwillgoon/Open-notebook-Knowledge-Base | Trendshift" style="width: 250px; height: 55px;" width="250" height="55"/></a>
</p>

<div align="center">
  <!-- Keep these links. Translations will automatically update with the README. -->
  <a href="https://zdoc.app/de/myhearwillgoon/Open-notebook-Knowledge-Base">Deutsch</a> | 
  <a href="https://zdoc.app/es/myhearwillgoon/Open-notebook-Knowledge-Base">Español</a> | 
  <a href="https://zdoc.app/fr/myhearwillgoon/Open-notebook-Knowledge-Base">français</a> | 
  <a href="https://zdoc.app/ja/myhearwillgoon/Open-notebook-Knowledge-Base">日本語</a> | 
  <a href="https://zdoc.app/ko/myhearwillgoon/Open-notebook-Knowledge-Base">한국어</a> | 
  <a href="https://zdoc.app/pt/myhearwillgoon/Open-notebook-Knowledge-Base">Português</a> | 
  <a href="https://zdoc.app/ru/myhearwillgoon/Open-notebook-Knowledge-Base">Русский</a> | 
  <a href="https://zdoc.app/zh/myhearwillgoon/Open-notebook-Knowledge-Base">中文</a>
</div>

## プライベート・マルチモデル・100% ローカル対応・フル機能の Notebook LM 代替ツール

![New Notebook](docs/assets/asset_list.png)

AI が支配する現代において、思考する力 🧠 と新しい知識を獲得する力 💡 は、一部の人だけの特権であってはならず、特定のプロバイダーに制限されるべきものでもありません。

**Open Notebook でできること：**
- 🔒 **データの完全な管理** - リサーチをプライベートかつ安全に保ちます
- 🤖 **AI モデルの自由な選択** - OpenAI、Anthropic、Ollama、LM Studio をはじめとする 16 以上のプロバイダーに対応
- 📚 **マルチモーダルコンテンツの整理** - PDF、動画、音声、Web ページなどを一元管理
- 🎙️ **プロ品質のポッドキャスト生成** - 高度なマルチスピーカー対応ポッドキャスト生成
- 🔍 **インテリジェント検索** - すべてのコンテンツに対する全文検索およびベクトル検索
- 💬 **コンテキストを活かしたチャット** - 自分のリサーチ資料に基づいた AI との対話
- 🌐 **多言語 UI** - 英語、ポルトガル語、中国語（簡体字・繁体字）、日本語、ロシア語に対応

プロジェクトの詳細は [https://www.open-notebook.ai](https://www.open-notebook.ai) をご覧ください。

---

## 🆚 Open Notebook vs Google Notebook LM

| 機能 | Open Notebook | Google Notebook LM | メリット |
|------|---------------|--------------------|----------|
| **プライバシーと管理** | セルフホスト、データは手元に | Google クラウドのみ | 完全なデータ主権 |
| **AI プロバイダーの選択** | 16 以上のプロバイダー（OpenAI、Anthropic、Ollama、LM Studio など） | Google モデルのみ | 柔軟性とコスト最適化 |
| **ポッドキャスト話者** | カスタムプロフィール付きで 1〜4 人 | 2 人のみ | 極めて高い柔軟性 |
| **コンテンツ変換** | カスタムおよび組み込み変換 | 制限されたオプション | 無制限の処理能力 |
| **API アクセス** | 完全な REST API | API なし | 完全な自動化 |
| **デプロイ** | Docker、クラウド、またはローカル | Google ホストのみ | どこにでもデプロイ可能 |
| **引用** | 基本的な参照（今後改善予定） | 出典付きの包括的な引用 | リサーチの信頼性 |
| **カスタマイズ** | オープンソース、完全にカスタマイズ可能 | クローズドシステム | 無制限の拡張性 |
| **コスト** | AI 利用分のみの支払い | 無料枠 + 月額サブスクリプション | 透明性とコスト管理 |

**Open Notebook を選ぶ理由**
- 🔒 **プライバシー第一**：機密性の高いリサーチを完全にプライベートに保てます
- 💰 **コスト管理**：より安価な AI プロバイダーを選択したり、Ollama でローカル実行したりできます
- 🎙️ **より優れたポッドキャスト**：2 人固定の Deep Dive 形式に縛られず、台本の完全な制御とマルチスピーカー構成が可能です
- 🔧 **無制限のカスタマイズ**：必要に応じて自由に改変、拡張、統合できます
- 🌐 **ベンダーロックインなし**：プロバイダーを切り替え、好きな場所にデプロイし、データを自分の手元に保てます

### 技術スタック

[![Python][Python]][Python-url] [![Next.js][Next.js]][Next-url] [![React][React]][React-url] [![SurrealDB][SurrealDB]][SurrealDB-url] [![LangChain][LangChain]][LangChain-url]

## 🚀 クイックスタート（2 分）

### 前提条件
- [Docker Desktop](https://www.docker.com/products/docker-desktop/) がインストールされていること
- 必要なのはこれだけです！（API キーは後ほど UI 上で設定します）

### ステップ 1：docker-compose.yml を取得する

**方法 A：** 直接ダウンロードする
```bash
curl -o docker-compose.yml https://raw.githubusercontent.com/myhearwillgoon/Open-notebook-Knowledge-Base/main/docker-compose.yml
```

**方法 B：** 手動でファイルを作成する
以下の内容を `docker-compose.yml` という新しいファイルにコピーしてください：

```yaml
services:
  surrealdb:
    image: surrealdb/surrealdb:v2
    command: start --log info --user root --pass root rocksdb:/mydata/mydatabase.db
    user: root
    ports:
      - "8000:8000"
    volumes:
      - ./surreal_data:/mydata
    restart: always

  open_notebook:
    image: lfnovo/open_notebook:v1-latest
    ports:
      - "8502:8502"
      - "5055:5055"
    environment:
      - OPEN_NOTEBOOK_ENCRYPTION_KEY=change-me-to-a-secret-string
      - SURREAL_URL=ws://surrealdb:8000/rpc
      - SURREAL_USER=root
      - SURREAL_PASSWORD=root
      - SURREAL_NAMESPACE=open_notebook
      - SURREAL_DATABASE=open_notebook
    volumes:
      - ./notebook_data:/app/data
    depends_on:
      - surrealdb
    restart: always
```

### ステップ 2：暗号化キーを設定する
`docker-compose.yml` を編集し、次の行を変更します：
```yaml
- OPEN_NOTEBOOK_ENCRYPTION_KEY=change-me-to-a-secret-string
```
任意のシークレット値（例：`my-super-secret-key-123`）に書き換えてください。

### ステップ 3：サービスを起動する
```bash
docker compose up -d
```

15〜20 秒待ってから、ブラウザで **http://localhost:8502** を開きます。

> **接続 URL：**
> - **Web UI**：http://localhost:8502 （メインのアプリケーション画面）
> - **REST API**：http://localhost:5055 （プログラムからのアクセスおよび API ドキュメント）

### ステップ 4：AI プロバイダーを設定する
1. **Settings** → **API Keys** に移動します
2. **Add Credential** をクリックします
3. プロバイダー（OpenAI、Anthropic、Google など）を選択します
4. API キーを貼り付けて **Save** をクリックします
5. **Test Connection** → **Discover Models** → **Register Models** をクリックします

完了です！最初のノートブックを作成する準備が整いました。

> **API キーが必要ですか？** こちらから取得できます：
> [OpenAI](https://platform.openai.com/api-keys) · [Anthropic](https://console.anthropic.com/) · [Google](https://aistudio.google.com/) · [Groq](https://console.groq.com/)（無料枠あり）

> **無料のローカル AI を使いたいですか？** Ollama のセットアップについては [examples/docker-compose-ollama.yml](examples/) をご覧ください。

---

### 📚 その他のインストール方法

- **[別のコンピューターで実行する](docs/1-INSTALLATION/run-from-zero.md)** - 新しいマシン向けのゼロからの起動スクリプト
- **[Ollama を使用する（無料のローカル AI）](examples/docker-compose-ollama.yml)** - API コストなしでモデルをローカル実行
- **[ソースからビルド（開発者向け）](docs/1-INSTALLATION/from-source.md)** - 開発およびコントリビューション用
- **[完全なインストールガイド](docs/1-INSTALLATION/index.md)** - すべてのデプロイシナリオ

---

### 📖 ヘルプが必要ですか？

- **🤖 AI インストールアシスタント**：[インストールを支援する CustomGPT](https://chatgpt.com/g/g-68776e2765b48191bd1bae3f30212631-open-notebook-installation-assistant)
- **🆘 トラブルシューティング**：[5 分で解決するトラブルシューティングガイド](docs/6-TROUBLESHOOTING/quick-fixes.md)
- **💬 コミュニティサポート**：[Discord サーバー](https://discord.gg/37XJPXfz2w)
- **🐛 不具合の報告**：[GitHub Issues](https://github.com/myhearwillgoon/Open-notebook-Knowledge-Base/issues)

---

## Star History

[![Star History Chart](https://api.star-history.com/svg?repos=myhearwillgoon/Open-notebook-Knowledge-Base&type=date&legend=top-left)](https://www.star-history.com/#myhearwillgoon/Open-notebook-Knowledge-Base&type=date&legend=top-left)


## プロバイダー対応マトリックス

[Esperanto](https://github.com/lfnovo/esperanto) ライブラリのおかげで、これらのプロバイダーをすぐに利用できます！

| プロバイダー   | LLM 対応 | Embedding 対応 | 音声認識 (STT) | 音声合成 (TTS) |
|----------------|----------|----------------|----------------|----------------|
| OpenAI       | ✅          | ✅               | ✅             | ✅             |
| Anthropic    | ✅          | ❌               | ❌             | ❌             |
| Groq         | ✅          | ❌               | ✅             | ❌             |
| Google (GenAI) | ✅          | ✅               | ❌             | ✅             |
| Vertex AI    | ✅          | ✅               | ❌             | ✅             |
| Ollama       | ✅          | ✅               | ❌             | ❌             |
| Perplexity   | ✅          | ❌               | ❌             | ❌             |
| ElevenLabs   | ❌          | ❌               | ✅             | ✅             |
| Azure OpenAI | ✅          | ✅               | ❌             | ❌             |
| Mistral      | ✅          | ✅               | ❌             | ❌             |
| DeepSeek     | ✅          | ❌               | ❌             | ❌             |
| Voyage       | ❌          | ✅               | ❌             | ❌             |
| xAI          | ✅          | ❌               | ❌             | ❌             |
| OpenRouter   | ✅          | ❌               | ❌             | ❌             |
| OpenAI 互換* | ✅          | ❌               | ❌             | ❌             |

*LM Studio および任意の OpenAI 互換エンドポイントに対応

## ✨ 主な機能

### コア機能
- **🔒 プライバシー第一**：データはあなたの管理下に置かれ、クラウドへの依存はありません
- **🎯 マルチノートブック整理**：複数のリサーチプロジェクトをシームレスに管理
- **📚 ユニバーサルなコンテンツ対応**：PDF、動画、音声、Web ページ、Office ドキュメントなど
- **🤖 マルチモデル AI 対応**：OpenAI、Anthropic、Ollama、Google、LM Studio をはじめとする 16 以上のプロバイダー
- **🎙️ プロ品質のポッドキャスト生成**：Episode Profiles を備えた高度なマルチスピーカーポッドキャスト
- **🔍 インテリジェント検索**：すべてのコンテンツに対する全文検索およびベクトル検索
- **💬 コンテキスト認識チャット**：リサーチ資料を活用した AI との対話
- **📝 AI アシスト付きノート**：インサイトを自動生成したり、手動でメモを作成したりできます

### 高度な機能
- **⚡ 推論モデル対応**：DeepSeek-R1 や Qwen3 などの思考モデル（thinking models）に完全対応
- **🔧 コンテンツ変換**：要約やインサイト抽出のための強力なカスタマイズ可能アクション
- **🌐 包括的な REST API**：カスタム統合のための完全なプログラムアクセス [![API Docs](https://img.shields.io/badge/API-Documentation-blue?style=flat-square)](http://localhost:5055/docs)
- **🔐 オプションのパスワード保護**：認証により公開デプロイを保護
- **📊 きめ細かなコンテキスト制御**：AI モデルと共有する内容を正確に選択
- **📎 引用**：適切な出典引用付きの回答を取得


## ポッドキャスト機能

[![Check out our podcast sample](https://img.youtube.com/vi/D-760MlGwaI/0.jpg)](https://www.youtube.com/watch?v=D-760MlGwaI)

## 📚 ドキュメント

### はじめる
- **[📖 イントロダクション](docs/0-START-HERE/index.md)** - Open Notebook でできることを知る
- **[⚡ クイックスタート](docs/0-START-HERE/quick-start.md)** - 5 分で使い始める
- **[🔧 インストール](docs/1-INSTALLATION/index.md)** - 包括的なセットアップガイド
- **[🎯 最初のノートブック](docs/0-START-HERE/first-notebook.md)** - ステップバイステップのチュートリアル

### ユーザーガイド
- **[📱 インターフェース概要](docs/3-USER-GUIDE/interface-overview.md)** - 画面レイアウトの理解
- **[📚 ノートブック](docs/3-USER-GUIDE/notebooks.md)** - リサーチの整理
- **[📄 ソース](docs/3-USER-GUIDE/sources.md)** - コンテンツタイプの管理
- **[📝 ノート](docs/3-USER-GUIDE/notes.md)** - ノートの作成と管理
- **[💬 チャット](docs/3-USER-GUIDE/chat.md)** - AI との対話
- **[🔍 検索](docs/3-USER-GUIDE/search.md)** - 情報の検索

### 高度なトピック
- **[🎙️ ポッドキャスト生成](docs/2-CORE-CONCEPTS/podcasts.md)** - プロ品質のポッドキャストを作成
- **[🔧 コンテンツ変換](docs/2-CORE-CONCEPTS/transformations.md)** - コンテンツ処理のカスタマイズ
- **[🤖 AI モデル](docs/4-AI-PROVIDERS/index.md)** - AI モデルの設定
- **[🔌 MCP 統合](docs/5-CONFIGURATION/mcp-integration.md)** - Claude Desktop、VS Code、その他の MCP クライアントとの連携
- **[🔧 REST API リファレンス](docs/7-DEVELOPMENT/api-reference.md)** - 完全な API ドキュメント
- **[🔐 セキュリティ](docs/5-CONFIGURATION/security.md)** - パスワード保護とプライバシー
- **[🚀 デプロイ](docs/1-INSTALLATION/index.md)** - あらゆるシナリオ向けの完全なデプロイガイド

<p align="right">(<a href="#readme-top">トップへ戻る</a>)</p>

## 🗺️ ロードマップ

### 今後の機能
- **ライブフロントエンド更新**：よりスムーズな体験のためのリアルタイム UI 更新
- **非同期処理**：非同期コンテンツ処理による UI の高速化
- **ノートブック間でのソース共有**：プロジェクトをまたいだリサーチ資料の再利用
- **ブックマーク統合**：お気に入りのブックマークアプリとの連携

### 最近完了した機能 ✅
- **Next.js フロントエンド**：パフォーマンスが向上したモダンな React ベース UI
- **包括的な REST API**：すべての機能への完全なプログラムアクセス
- **マルチモデル対応**：OpenAI、Anthropic、Ollama、LM Studio など 16 以上の AI プロバイダー
- **高度なポッドキャストジェネレーター**：Episode Profiles を備えたプロ品質のマルチスピーカーポッドキャスト
- **コンテンツ変換**：コンテンツ処理のための強力なカスタマイズ可能アクション
- **強化された引用機能**：改善されたレイアウトと出典引用のより細かな制御
- **複数チャットセッション**：ノートブック内で複数の会話を管理

提案されている機能や既知の問題の完全な一覧については、[open issues](https://github.com/myhearwillgoon/Open-notebook-Knowledge-Base/issues) をご覧ください。

<p align="right">(<a href="#readme-top">トップへ戻る</a>)</p>


## 📖 ヘルプが必要ですか？
- **🤖 AI インストールアシスタント**：[Open Notebook のインストールを支援する CustomGPT](https://chatgpt.com/g/g-68776e2765b48191bd1bae3f30212631-open-notebook-installation-assistant) を用意しています。各ステップを案内します！
- **Open Notebook は初めてですか？** まずは [スタートガイド](docs/0-START-HERE/index.md) から始めましょう
- **インストールでお困りですか？** [インストールガイド](docs/1-INSTALLATION/index.md) をご確認ください
- **実際の動作を見てみたいですか？** [クイックスタートチュートリアル](docs/0-START-HERE/quick-start.md) をお試しください

## 🤝 コミュニティとコントリビューション

### コミュニティに参加する
- 💬 **[Discord サーバー](https://discord.gg/37XJPXfz2w)** - ヘルプの入手、アイデアの共有、他のユーザーとの交流
- 🐛 **[GitHub Issues](https://github.com/myhearwillgoon/Open-notebook-Knowledge-Base/issues)** - バグ報告や機能リクエスト
- ⭐ **このリポジトリにスターを付ける** - プロジェクトへの支援を示し、他の人が Open Notebook を見つけやすくします

### コントリビューション
コントリビューションを歓迎します！特に以下の分野での協力を求めています：
- **フロントエンド開発**：モダンな Next.js/React UI の改善
- **テストとバグ修正**：Open Notebook のさらなる安定化
- **機能開発**：最高のリサーチツールを一緒に構築
- **ドキュメント**：ガイドやチュートリアルの改善

**現在の技術スタック**：Python、FastAPI、Next.js、React、SurrealDB
**今後のロードマップ**：リアルタイム更新、非同期処理の強化

始め方の詳細は [コントリビューションガイド](CONTRIBUTING.md) をご覧ください。

<p align="right">(<a href="#readme-top">トップへ戻る</a>)</p>


## 📄 ライセンス

Open Notebook は MIT ライセンスの下で公開されています。詳細は [LICENSE](LICENSE) ファイルをご覧ください。


**コミュニティサポート**：
- 💬 [Discord サーバー](https://discord.gg/37XJPXfz2w) - ヘルプの入手、アイデアの共有、ユーザー同士の交流
- 🐛 [GitHub Issues](https://github.com/myhearwillgoon/Open-notebook-Knowledge-Base/issues) - バグ報告や機能リクエスト
- 🌐 [ウェブサイト](https://www.open-notebook.ai) - プロジェクトの詳細を見る

<p align="right">(<a href="#readme-top">トップへ戻る</a>)</p>


<!-- MARKDOWN LINKS & IMAGES -->
<!-- https://www.markdownguide.org/basic-syntax/#reference-style-links -->
[contributors-shield]: https://img.shields.io/github/contributors/myhearwillgoon/Open-notebook-Knowledge-Base.svg?style=for-the-badge
[contributors-url]: https://github.com/myhearwillgoon/Open-notebook-Knowledge-Base/graphs/contributors
[forks-shield]: https://img.shields.io/github/forks/myhearwillgoon/Open-notebook-Knowledge-Base.svg?style=for-the-badge
[forks-url]: https://github.com/myhearwillgoon/Open-notebook-Knowledge-Base/network/members
[stars-shield]: https://img.shields.io/github/stars/myhearwillgoon/Open-notebook-Knowledge-Base.svg?style=for-the-badge
[stars-url]: https://github.com/myhearwillgoon/Open-notebook-Knowledge-Base/stargazers
[issues-shield]: https://img.shields.io/github/issues/myhearwillgoon/Open-notebook-Knowledge-Base.svg?style=for-the-badge
[issues-url]: https://github.com/myhearwillgoon/Open-notebook-Knowledge-Base/issues
[license-shield]: https://img.shields.io/github/license/myhearwillgoon/Open-notebook-Knowledge-Base.svg?style=for-the-badge
[license-url]: https://github.com/myhearwillgoon/Open-notebook-Knowledge-Base/blob/master/LICENSE.txt
[linkedin-shield]: https://img.shields.io/badge/-LinkedIn-black.svg?style=for-the-badge&logo=linkedin&colorB=555
[linkedin-url]: https://linkedin.com/in/lfnovo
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
