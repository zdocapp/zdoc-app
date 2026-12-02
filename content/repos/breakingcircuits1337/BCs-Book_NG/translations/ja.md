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
  <a href="https://github.com/breakingcircuits1337/BCs-Book_NG">
    <img src="docs/assets/hero.svg" alt="ロゴ">
  </a>

  <h3 align="center">BCs BookNG</h3>

  <p align="center">
    プライバシー重視の AI リサーチアシスタント — Luis Novo 氏による <a href="https://github.com/lfnovo/open-notebook">Open Notebook</a> のフォークです。
    <br /><strong>ヘルプの入手、ワークフローのアイデア共有、機能提案のために <a href="https://discord.gg/37XJPXfz2w">Discord サーバー</a>へぜひご参加ください！</strong>
    <br />
    <a href="https://www.open-notebook.ai"><strong>アップストリームプロジェクトの Web サイト »</strong></a>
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
  <!-- Keep these links. Translations will automatically update with the README. -->
  <a href="https://zdoc.app/de/breakingcircuits1337/BCs-Book_NG">Deutsch</a> | 
  <a href="https://zdoc.app/es/breakingcircuits1337/BCs-Book_NG">Español</a> | 
  <a href="https://zdoc.app/fr/breakingcircuits1337/BCs-Book_NG">français</a> | 
  <a href="https://zdoc.app/ja/breakingcircuits1337/BCs-Book_NG">日本語</a> | 
  <a href="https://zdoc.app/ko/breakingcircuits1337/BCs-Book_NG">한국어</a> | 
  <a href="https://zdoc.app/pt/breakingcircuits1337/BCs-Book_NG">Português</a> | 
  <a href="https://zdoc.app/ru/breakingcircuits1337/BCs-Book_NG">Русский</a> | 
  <a href="https://zdoc.app/zh/breakingcircuits1337/BCs-Book_NG">中文</a>
</div>

## BCs BookNG — プライベート・マルチモデル・100% ローカル対応のフル機能 Notebook LM 代替ツール

![新しいノートブック](docs/assets/asset_list.png)

人工知能が主流となった世界において、考え 🧠 新しい知識を獲得する能力 💡 は、一部の人の特権であってはならず、単一のプロバイダーに制限されるべきでもありません。

**BCs BookNG でできること：**
- 🔒 **データの管理** - 研究データをプライベートかつ安全に保ちます
- 🤖 **AI モデルの選択** - OpenAI、Anthropic、Ollama、LM Studio など 16 以上のプロバイダーに対応
- 📚 **マルチモーダルコンテンツの整理** - PDF、動画、音声、Web ページなどを一元管理
- 🎙️ **プロ品質のポッドキャスト生成** - 高度なマルチスピーカー対応ポッドキャスト生成
- 🎵 **AI 音楽生成** - スタイルに応じたスマートルーティング付きで Suno と Udio に対応
- 🎬 **AI 動画生成** - Image-to-Video 対応の RunwayML と Pika
- 🎞️ **複合メディアの作成** - 音楽と動画を同時に生成し、ffmpeg で結合
- 🔍 **インテリジェント検索** - すべてのコンテンツに対する全文検索とベクトル検索
- 💬 **コンテキスト付きチャット** - 研究資料を活用した AI 対話
- 💻 **コードスニペットノート** - Monaco エディターを使って 20 以上の言語のコードをシンタックスハイライト付きで保存
- 🌐 **多言語 UI** - 英語、ポルトガル語、中国語（簡体字・繁体字）、日本語に対応
- 🎨 **テーマのカスタマイズ** - ダーク／ライト／システムテーマと 6 種類のアクセントカラープリセット（セッション間で永続化）
- 🖥️ **デスクトップアプリ** - Chromium 系ブラウザーから PWA としてインストール可能、または 1 コマンドの Linux デスクトップランチャーを使用可能

プロジェクトの詳細は [https://www.open-notebook.ai](https://www.open-notebook.ai) をご覧ください

---

## 🆚 BCs BookNG vs Google Notebook LM

| 機能 | BCs BookNG | Google Notebook LM | 優位性 |
|---------|------------|--------------------|---------|
| **プライバシーと管理** | セルフホスト、データは手元に | Google クラウドのみ | 完全なデータ主権 |
| **AI プロバイダーの選択** | 16 以上のプロバイダー（OpenAI、Anthropic、Ollama、LM Studio など） | Google モデルのみ | 柔軟性とコスト最適化 |
| **ポッドキャスト話者** | カスタムプロフィール付きで 1〜4 名 | 2 名のみ | 極めて高い柔軟性 |
| **コンテンツ変換** | カスタムおよび組み込み変換 | 限られたオプション | 無制限の処理能力 |
| **音楽生成** | Suno + Udio、スタイル別スマートルーティング | なし | 独自のクリエイティブ機能 |
| **動画生成** | RunwayML + Pika、Image-to-Video | なし | 独自のクリエイティブ機能 |
| **複合メディア** | 音楽＋動画の同時生成、ffmpeg 結合 | なし | エンドツーエンドのメディア制作 |
| **API アクセス** | 完全な REST API | API なし | 完全な自動化 |
| **デプロイ** | Docker、クラウド、またはローカル | Google ホストのみ | どこにでもデプロイ可能 |
| **引用** | 基本的な参照（今後改善予定） | 出典付きで包括的 | 研究の信頼性 |
| **カスタマイズ** | オープンソース、完全にカスタマイズ可能 | クローズドシステム | 無制限の拡張性 |
| **コスト** | AI 利用分のみ支払い | 無料枠＋月額サブスクリプション | 透明で管理しやすい |

**BCs BookNG を選ぶ理由**
- 🔒 **プライバシー第一**：機密性の高い研究データも完全にプライベートに保たれます
- 💰 **コスト管理**：より安価な AI プロバイダーを選んだり、Ollama でローカル実行したりできます
- 🎙️ **より優れたポッドキャスト**：2 名限定のディープダイブ形式に対し、スクリプトの完全制御と複数話者の柔軟性を実現
- 🔧 **無制限のカスタマイズ**：必要に応じて変更・拡張・連携が可能
- 🌐 **ベンダーロックインなし**：プロバイダーを切り替え、どこにでもデプロイし、データを自分の手元に置けます

### 使用技術

[![Python][Python]][Python-url] [![Next.js][Next.js]][Next-url] [![React][React]][React-url] [![SurrealDB][SurrealDB]][SurrealDB-url] [![LangChain][LangChain]][LangChain-url]

## 🚀 クイックスタート

インストール方法を選択してください：

### 🐳 **Docker（推奨）**

**ほとんどのユーザーに最適** - Docker Compose による高速セットアップ：

→ **[Docker Compose インストールガイド](docs/1-INSTALLATION/docker-compose.md)**
- マルチコンテナ構成（推奨）
- セットアップ時間 5〜10 分
- Docker Desktop が必要

**クイックスタート：**
- API キー（OpenAI、Anthropic、Google など）を取得するか、Ollama をセットアップ
- `docker-compose.yml` を作成（ガイド内に例あり）
- 実行：`docker compose up -d`
- アクセス：http://localhost:8502

---

### 💻 **ソースから（開発者向け）**

**開発およびコントリビューター向け：**

→ **[ソースからのインストールガイド](docs/1-INSTALLATION/from-source.md)**
- クローンしてローカルで実行
- セットアップ時間 10〜15 分
- 必要環境：Python 3.11+、Node.js 18+、Docker、uv

**クイックスタート：**

```bash
git clone https://github.com/breakingcircuits1337/BCs-Book_NG.git
uv sync
make start-all
```

アクセス：http://localhost:3000 （開発）または http://localhost:8502 （本番）

---

### 🐧 **ネイティブ / Docker なし（Linux & Mac）**

**Docker 不要** — Python venv 内のネイティブプロセスとして SurrealDB、API、フロントエンドを実行します：

**初回セットアップ：**
```bash
git clone https://github.com/breakingcircuits1337/BCs-Book_NG.git
cd BCs-Book_NG
bash scripts/setup-native.sh   # installs uv, SurrealDB binary, Python venv, Node deps
# then add at least one AI provider key to .env
```

**起動：**
```bash
bash scripts/launch-native.sh   # starts all services + opens app in browser
# or: make start-native
```

**デスクトップアイコンを追加**（GNOME / KDE / XFCE）：
```bash
bash scripts/install-desktop.sh --mode=native
```
アプリケーションランチャーにアプリが表示され、クリックするとすべてが自動起動します。すべてのデータは `data/` に保存され、再起動後も保持されます。

**停止：**
```bash
bash scripts/launch-native.sh --stop   # or: make stop-native
```

---

### 📖 ヘルプが必要ですか？

- **🤖 AI インストールアシスタント**: [インストールを支援する CustomGPT](https://chatgpt.com/g/g-68776e2765b48191bd1bae3f30212631-open-notebook-installation-assistant)
- **🆘 トラブルシューティング**: [5 分トラブルシューティングガイド](docs/6-TROUBLESHOOTING/quick-fixes.md)
- **💬 コミュニティサポート**: [Discord サーバー](https://discord.gg/37XJPXfz2w)
- **🐛 問題の報告**: [GitHub Issues](https://github.com/breakingcircuits1337/BCs-Book_NG/issues)

---

## Star History

[![Star History Chart](https://api.star-history.com/svg?repos=breakingcircuits1337/BCs-Book_NG&type=date&legend=top-left)](https://www.star-history.com/#breakingcircuits1337/BCs-Book_NG&type=date&legend=top-left)


## メディア生成プロバイダーマトリックス

BCs BookNG は 4 つの専用プロバイダーによるネイティブな音楽・動画生成を追加しています：

| プロバイダー | 種類 | スマートルーティング対象 | 必要な設定 |
|----------|------|-----------------|---------|
| **Suno** | 音楽 | ボーカル、歌詞付きの曲、ポップ、ロック、ヒップホップ | `SUNO_API_KEY` |
| **Udio** | 音楽 | インストゥルメンタル、アンビエント、シネマティック、クラシック、ジャズ | `UDIO_API_KEY` |
| **RunwayML** | 動画 | シネマティック、フォトリアリスティック、自然、プロダクト | `RUNWAY_API_KEY` |
| **Pika** | 動画 | アニメーション、カートゥーン、スタイライズド、抽象、アニメ | `PIKA_API_KEY` |

> **複合モード**では音楽と動画を同時に生成し、ffmpeg で結合します。4 つのプロバイダーすべてが任意のスタイルヒントと長さパラメーターに対応しています。キーは任意の組み合わせで設定でき、スマートルーターは設定済みのプロバイダーのみを自動フォールバック付きで使用します。

---

## LLM / Embedding プロバイダー対応マトリックス

[Esperanto](https://github.com/lfnovo/esperanto) ライブラリにより、以下のプロバイダーをそのままサポートしています！

| プロバイダー | LLM 対応 | Embedding 対応 | 音声認識 (STT) | 音声合成 (TTS) |
|--------------|-------------|------------------|----------------|----------------|
| OpenAI       | ✅          | ✅               | ✅             | ✅             |
| Anthropic    | ✅          | ❌               | ❌             | ❌             |
| Groq         | ✅          | ❌               | ✅             | ❌             |
| Google (GenAI) | ✅        | ✅               | ❌             | ✅             |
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

*LM Studio およびあらゆる OpenAI 互換エンドポイントに対応

## ✨ 主な機能

### コア機能
- **🔒 プライバシー第一**：データは自分の管理下に置かれ、クラウドへの依存はありません
- **🎯 マルチノートブック管理**：複数の研究プロジェクトをシームレスに管理
- **📚 ユニバーサルコンテンツ対応**：PDF、動画、音声、Web ページ、Office 文書などに対応
- **🤖 マルチモデル AI 対応**：OpenAI、Anthropic、Ollama、Google、LM Studio など 16 以上のプロバイダー
- **🎙️ プロ仕様のポッドキャスト生成**：エピソードプロフィールを使った高度な複数話者ポッドキャスト
- **🔍 インテリジェント検索**：すべてのコンテンツに対する全文検索とベクトル検索
- **💬 コンテキスト認識チャット**：研究資料に基づいた AI との対話
- **📝 AI アシストノート**：インサイトの生成、手動メモの作成、Monaco エディターによるシンタックスハイライト付きコードスニペットの保存
- **🗨️ ソースチャット**：単一のソース文書と直接チャット — ノートブック全体のコンテキストを使わず、1 つの PDF・Web ページ・ファイルに絞って質問可能

### 高度な機能
- **⚡ 推論モデル対応**：DeepSeek-R1 や Qwen3 などの思考モデルを完全サポート
- **🔧 コンテンツ変換**：要約やインサイト抽出を行う強力なカスタマイズ可能アクション
- **🌐 包括的な REST API**：カスタム連携のための完全なプログラマティックアクセス [![API Docs](https://img.shields.io/badge/API-Documentation-blue?style=flat-square)](http://localhost:5055/docs)
- **🔐 任意のパスワード保護**：認証により公開デプロイを保護
- **📊 きめ細かなコンテキスト制御**：AI モデルと共有する内容を正確に選択
- **📎 引用**：適切な出典引用付きの回答を取得
- **🎨 テーマ＆アクセントのカスタマイズ**：設定ページからダーク／ライト／システムモードと 6 つのアクセントカラープリセットを選択可能。設定は保存され、ページリロードなしで即座に反映
- **🖥️ デスクトップアプリ対応**：PWA（ブラウザーのインストールプロンプト）またはネイティブの Linux `.desktop` ランチャーからインストール可能 — 枠なしアプリウィンドウで開き、終了時もすべてのデータを保持

### メディア生成（BCs BookNG 独自機能）
- **🎵 AI 音楽生成**：Suno または Udio を使ってテキストプロンプトから音楽を生成。スタイル認識スマートルーティングが最適なプロバイダーを自動選択（ボーカル／楽曲には Suno、インストゥルメンタル／アンビエント／シネマティックには Udio）。任意のスタイルヒントと長さ指定に対応。
- **🎬 AI 動画生成**：RunwayML または Pika を使ってテキストプロンプトや入力画像から動画を生成。両プロバイダーで Image-to-Video に対応。スタイル別スマートルーティング（シネマティック／フォトリアリスティックには RunwayML、アニメ／スタイライズドには Pika）。
- **🎞️ 音楽＋動画の複合生成**：両方のプロンプトを同時に送信すると、音楽と動画が並列生成され、ffmpeg で自動的に 1 つのファイルへ結合されます。
- **📋 ライブジョブダッシュボード**：色分けされたステータスバッジ（待機中／実行中／完了／失敗）、インラインの音声・動画再生、ダウンロードボタン、ワンクリック削除ですべての生成ジョブをリアルタイム追跡。アクティブなジョブがある間は 5 秒ごとに自動ポーリングします。
- **🔌 プロバイダーステータス表示**：メディアページ上で、設定済みのプロバイダー（緑の点）と API キー未設定のプロバイダー（灰色の点）を一目で確認できます。
- **⚙️ 非同期ジョブキュー**：すべての生成は fire-and-forget のジョブキュー経由でバックグラウンド実行され、プロバイダー処理中も UI がブロックされることはありません。


## ポッドキャスト機能

[![ポッドキャストのサンプルをチェック](https://img.youtube.com/vi/D-760MlGwaI/0.jpg)](https://www.youtube.com/watch?v=D-760MlGwaI)

## 📚 ドキュメント

### はじめに
- **[📖 イントロダクション](docs/0-START-HERE/index.md)** - Open Notebook でできることを知る
- **[⚡ クイックスタート](docs/0-START-HERE/quick-start.md)** - 5 分で起動して使い始める
- **[🔧 インストール](docs/1-INSTALLATION/index.md)** - 包括的なセットアップガイド
- **[🎯 最初のノートブック](docs/0-START-HERE/first-notebook.md)** - ステップバイステップチュートリアル

### ユーザーガイド
- **[📱 インターフェース概要](docs/3-USER-GUIDE/interface-overview.md)** - レイアウトを理解する
- **[📚 ノートブック](docs/3-USER-GUIDE/notebooks.md)** - 研究を整理する
- **[📄 ソース](docs/3-USER-GUIDE/sources.md)** - コンテンツ種別を管理する
- **[📝 ノート](docs/3-USER-GUIDE/notes.md)** - ノートを作成・管理する
- **[💬 チャット](docs/3-USER-GUIDE/chat.md)** - AI との対話
- **[🔍 検索](docs/3-USER-GUIDE/search.md)** - 情報を探す

### 高度なトピック
- **[🎙️ ポッドキャスト生成](docs/2-CORE-CONCEPTS/podcasts.md)** - プロ品質のポッドキャストを作成
- **[🔧 コンテンツ変換](docs/2-CORE-CONCEPTS/transformations.md)** - コンテンツ処理をカスタマイズ
- **[🤖 AI モデル](docs/4-AI-PROVIDERS/index.md)** - AI モデルの設定
- **[🔌 MCP 連携](docs/5-CONFIGURATION/mcp-integration.md)** - Claude Desktop、VS Code、その他の MCP クライアントと接続
- **[🔧 REST API リファレンス](docs/7-DEVELOPMENT/api-reference.md)** - 完全な API ドキュメント
- **[🔐 セキュリティ](docs/5-CONFIGURATION/security.md)** - パスワード保護とプライバシー
- **[🚀 デプロイ](docs/1-INSTALLATION/index.md)** - あらゆるシナリオ向けの完全なデプロイガイド

<p align="right">(<a href="#readme-top">トップへ戻る</a>)</p>

## 🗺️ ロードマップ

### 今後の機能
- **ライブフロントエンド更新**：より滑らかな体験のためのリアルタイム UI 更新
- **非同期処理**：非同期コンテンツ処理による UI の高速化
- **ノートブック横断ソース**：プロジェクト間で研究資料を再利用
- **ブックマーク連携**：お気に入りのブックマークアプリと接続

### 最近完了した機能 ✅
- **コードスニペットノート**：コードをノート種別として直接保存 — 20 以上の言語から選択し、Monaco エディター（VS Code のエンジン）で編集、ノート一覧でのシンタックスハイライトと等幅プレビューに対応
- **AI メディア生成** *(BCs BookNG 独自)*：音楽・動画・複合生成のフルパイプライン — 音楽は Suno/Udio、動画は RunwayML/Pika、スタイルキーワードによるスマートルーティング、ffmpeg 結合付きの並列生成、インライン再生と自動ポーリング付きライブジョブダッシュボード
- **テーマカスタマイズ**：アプリ内アクセントカラーピッカー（6 プリセット：Blue、Purple、Green、Rose、Orange、Teal）とダーク／ライト／システム切り替え、localStorage への永続化とページ読み込み時のちらつき防止
- **デスクトップアプリ / PWA**：任意の Chromium ブラウザーから Progressive Web App としてインストール可能；`scripts/install-desktop.sh` による 1 コマンドの Linux `.desktop` ランチャー
- **ネイティブ（Docker なし）インストール**：完全な Docker 不要パス — `setup-native.sh` がすべての依存関係を隔離された Python venv にインストールし、`launch-native.sh` がグレースフルシャットダウン付きで 4 つのサービスすべてを管理
- **Next.js フロントエンド**：パフォーマンスが向上したモダンな React ベースフロントエンド
- **包括的な REST API**：すべての機能への完全なプログラマティックアクセス
- **マルチモデル対応**：OpenAI、Anthropic、Ollama、LM Studio を含む 16 以上の AI プロバイダー
- **高度なポッドキャストジェネレーター**：エピソードプロフィールを備えたプロ仕様の複数話者ポッドキャスト
- **コンテンツ変換**：コンテンツ処理のための強力なカスタマイズ可能アクション
- **強化された引用**：出典引用のレイアウト改善ときめ細かな制御
- **複数チャットセッション**：ノートブック内で複数の会話を管理

提案されている機能や既知の問題の一覧は [オープンな Issue](https://github.com/breakingcircuits1337/BCs-Book_NG/issues) をご覧ください。

<p align="right">(<a href="#readme-top">トップへ戻る</a>)</p>


## 📖 ヘルプが必要ですか？
- **🤖 AI インストールアシスタント**：[Open Notebook のインストールを支援する CustomGPT](https://chatgpt.com/g/g-68776e2765b48191bd1bae3f30212631-open-notebook-installation-assistant) を用意しています — 各ステップを案内します！
- **Open Notebook が初めてですか？** [スタートガイド](docs/0-START-HERE/index.md) から始めましょう
- **インストールの手助けが必要ですか？** [インストールガイド](docs/1-INSTALLATION/index.md) をご確認ください
- **実際の動きを見たいですか？** [クイックスタートチュートリアル](docs/0-START-HERE/quick-start.md) をお試しください

## 🤝 コミュニティとコントリビューション

### コミュニティに参加する
- 💬 **[Discord サーバー](https://discord.gg/37XJPXfz2w)** - ヘルプの入手、アイデアの共有、他のユーザーとの交流
- 🐛 **[GitHub Issues](https://github.com/breakingcircuits1337/BCs-Book_NG/issues)** - バグ報告や機能リクエスト
- ⭐ **このリポジトリにスターを付ける** - 応援を示し、他の人が BCs BookNG を見つけやすくする

### コントリビュートする
コントリビューションを歓迎します！特に以下の分野でのご協力を求めています：
- **フロントエンド開発**：モダンな Next.js/React UI の改善
- **テストとバグ修正**：Open Notebook をより堅牢にする
- **機能開発**：最高のリサーチツールを一緒に作り上げる
- **ドキュメント**：ガイドやチュートリアルの改善

**現在の技術スタック**：Python、FastAPI、Next.js、React、SurrealDB
**今後のロードマップ**：リアルタイム更新、非同期処理の強化

始め方の詳細は [コントリビューションガイド](CONTRIBUTING.md) をご覧ください。

<p align="right">(<a href="#readme-top">トップへ戻る</a>)</p>


## 📄 ライセンス

BCs BookNG は MIT ライセンスのもとで公開されています。詳細は [LICENSE](LICENSE) ファイルをご覧ください。

BCs BookNG は Luis Novo 氏による [Open Notebook](https://github.com/lfnovo/open-notebook) のフォークであり、MIT ライセンスのもとで使用されています。元の著作権表示は規定に従い LICENSE ファイルに保持されています。


**コミュニティサポート**：
- 💬 [Discord サーバー](https://discord.gg/37XJPXfz2w) - ヘルプの入手、アイデアの共有、ユーザーとの交流
- 🐛 [GitHub Issues](https://github.com/breakingcircuits1337/BCs-Book_NG/issues) - バグ報告や機能リクエスト
- 🌐 [Web サイト](https://www.open-notebook.ai) - アップストリームプロジェクトについて詳しく知る

<p align="right">(<a href="#readme-top">トップへ戻る</a>)</p>


<!-- MARKDOWN LINKS & IMAGES -->
<!-- https://www.markdownguide.org/basic-syntax/#reference-style-links -->
[contributors-shield]: https://img.shields.io/github/contributors/breakingcircuits1337/BCs-Book_NG.svg?style=for-the-badge
[contributors-url]: https://github.com/breakingcircuits1337/BCs-Book_NG/graphs/contributors
[forks-shield]: https://img.shields.io/github/forks/breakingcircuits1337/BCs-Book_NG.svg?style=for-the-badge
[forks-url]: https://github.com/breakingcircuits1337/BCs-Book_NG/network/members
[stars-shield]: https://img.shields.io/github/stars/breakingcircuits1337/BCs-Book_NG.svg?style=for-the-badge
[stars-url]: https://github.com/breakingcircuits1337/BCs-Book_NG/stargazers
[issues-shield]: https://img.shields.io/github/issues/breakingcircuits1337/BCs-Book_NG.svg?style=for-the-badge
[issues-url]: https://github.com/breakingcircuits1337/BCs-Book_NG/issues
[license-shield]: https://img.shields.io/github/license/breakingcircuits1337/BCs-Book_NG.svg?style=for-the-badge
[license-url]: https://github.com/breakingcircuits1337/BCs-Book_NG/blob/master/LICENSE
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
