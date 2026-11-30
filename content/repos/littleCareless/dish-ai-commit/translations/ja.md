<div align="center">

<h1>Dish AI Commit Gen</h1>

AI 技術を活用して標準化された Git/SVN コミットメッセージを生成する強力な VSCode 拡張機能です。インテリジェントなコード解析とセマンティックインデックス機能を備え、複数の AI プロバイダーに対応しています。

[バグを報告][github-issues-link] · [機能をリクエスト][github-issues-link]

<!-- SHIELD GROUP -->

[![][github-contributors-shield]][github-contributors-link]
[![][github-forks-shield]][github-forks-link]
[![][github-stars-shield]][github-stars-link]
[![][github-issues-shield]][github-issues-link]
[![][vscode-marketplace-shield]][vscode-marketplace-link]
[![][total-installs-shield]][total-installs-link]
[![][avarage-rating-shield]][avarage-rating-link]
[![][github-license-shield]][github-license-link]

![Demo](images/demo.gif)

</div>

[English](README.md) | [简体中文](README.zh-CN.md)

<!-- Keep these links. Translations will automatically update with the README. -->

[Deutsch](https://www.readme-i18n.com/littleCareless/dish-ai-commit?lang=de) |
[Español](https://www.readme-i18n.com/littleCareless/dish-ai-commit?lang=es) |
[français](https://www.readme-i18n.com/littleCareless/dish-ai-commit?lang=fr) |
[日本語](https://www.readme-i18n.com/littleCareless/dish-ai-commit?lang=ja) |
[한국어](https://www.readme-i18n.com/littleCareless/dish-ai-commit?lang=ko) |
[Português](https://www.readme-i18n.com/littleCareless/dish-ai-commit?lang=pt) |
[Русский](https://www.readme-i18n.com/littleCareless/dish-ai-commit?lang=ru) |
[中文](https://www.readme-i18n.com/littleCareless/dish-ai-commit?lang=zh)



> 💡 **選ばれる理由** 他の AI コミットツールと比較して、最も包括的な AI プロバイダー対応、先駆的なセマンティックコード解析、そして多次元のインテリジェント生成機能を提供しており、開発者にとって最良の選択肢となります。

## 🚀 主な機能の概要

- **AI によるコミット生成**: コンテキストを認識した解析により、コード変更からインテリジェントにコミットメッセージを作成
- **マルチ VCS 対応**: Git と SVN の両方のバージョン管理システムで動作
- **20 以上の AI プロバイダー**: OpenAI、Ollama、GitHub Copilot、Zhipu AI、DashScope、Gemini、Anthropic Claude、Mistral AI などに対応（無料オプション、Ollama によるローカルデプロイ、Azure OpenAI・Vertex AI・Cloudflare Workers AI などのエンタープライズソリューションを含む）
- **セマンティックコード解析**: Tree-sitter + Qdrant ベクトルデータベースにより、コミットメッセージ生成に正確なコンテキストを提供
- **多言語対応**: 英語・中国語を含む 19 言語をサポート
- **標準化されたコミット形式**: インテリジェントな絵文字マッチングを備えた Conventional Commits 仕様に準拠
- **PR サマリー生成**: コミット履歴から PR のタイトルと説明を自動生成
- **ブランチ名生成**: 要件やコード変更に基づくスマートなブランチ命名
- **週報生成**: AI による作業要約と進捗追跡
- **コードレビュー**: 詳細なフィードバックを提供する AI 支援コードレビュー
- **対話型チャットインターフェース**: 自然言語によるリアルタイムのコミット生成
- **動的設定 UI**: スキーマに基づいて自動生成される設定画面
- **マルチリポジトリ対応**: 単一ワークスペース内で複数のリポジトリを処理

## 🎯 競合に対する独自の優位性

### 1. **最も包括的な AI プロバイダー対応**
- 無料オプションを含め 10 以上の主要 AI サービスに対応
- さまざまなシナリオに合わせてワンクリックで異なる AI モデルを切り替え可能

### 2. **インテリジェントなセマンティック解析**
- tree-sitter に基づく先駆的なコードセマンティックインデックス
- コード変更のより正確な理解とコンテキスト解析を提供

### 3. **多次元のインテリジェント生成**
- コミットメッセージだけでなく、PR サマリー、ブランチ名、週報の生成にも対応
- 開発者のドキュメント作成ニーズに対するワンストップソリューション

### 4. **エンタープライズグレードの機能**
- SVN と Git の両方のバージョン管理システムに対応
- チームコラボレーションに適した動的な設定インターフェース
- 包括的なエラー処理とユーザーフィードバック機構

## ✨ 新機能

- **PR サマリー生成**: Git コミット履歴に基づいて PR のタイトルと説明を自動生成します。
- **コードのセマンティックインデックスと検索**: `tree-sitter` とベクトルデータベース（Qdrant）を活用してコードベースをセマンティックにインデックス化し、コミットメッセージやコードレビューの生成により豊かなコンテキストを提供します。
- **Function Calling モード**: AI の関数呼び出し機能を通じて構造化されたコミットメッセージを生成する実験的機能です。
- **動的設定 UI**: プラグインの設定画面が設定定義に基づいて動的に生成されるようになり、より柔軟で詳細なオプションを提供します。

## 機能

### 🤖 包括的な AI プロバイダー対応

本拡張機能は 20 以上の AI プロバイダーに対応しており、利用可能な中で最も包括的な AI コミットメッセージ生成器です：

| カテゴリ | プロバイダー | 主な特徴 | 最適な用途 |
|----------|-----------|--------------|----------|
| **プレミアム AI** | OpenAI (GPT-3.5, GPT-4, GPT-4o, o1-preview, o1-mini) | 最高品質、最新モデル | 本番利用、高品質要件 |
| **ローカルデプロイ** | Ollama, LM Studio | 100 以上のオープンソースモデル、完全なプライバシー | データ機密環境、オフライン利用 |
| **VSCode 統合** | GitHub Copilot | VSCode 組み込み AI サービス | Copilot サブスクライバー |
| **中国 AI サービス** | Zhipu AI (GLM-4), DashScope (Alibaba), Doubao (ByteDance), Deepseek, Baidu Qianfan | 優れた中国語処理、エンタープライズ対応 | 中国語ユーザー、エンタープライズアプリ |
| **国際サービス** | Gemini AI, Anthropic Claude, Mistral AI, SiliconFlow, OpenRouter | グローバル対応、多彩なモデル選択肢 | 国際チーム、モデル柔軟性 |
| **エンタープライズ** | Azure OpenAI, Vertex AI, Cloudflare Workers AI | エンタープライズ級のセキュリティとコンプライアンス | 大規模組織、コンプライアンス要件 |
| **オープンソース** | Together AI, X.AI (Grok), Groq, Prem AI | 高コストパフォーマンス、コミュニティ主導 | 予算重視のユーザー、OSS プロジェクト |

#### 🆓 無料 AI モデル

- **Zhipu AI (GLM-4-Flash)**: 毎月の固定無料枠（[API キーを取得](https://open.bigmodel.cn/usercenter/apikeys)）
- **Gemini AI**: 1 日 1,500 回の無料リクエスト（[API キーを取得](https://makersuite.google.com/app/apikey)）
- **Ollama**: 100 以上のモデルを用いた完全無料のローカルデプロイ
- **LM Studio**: 無料のローカルモデルホスティングと管理

### 📝 バージョン管理システム対応

- **Git**: 高度な機能を備えた Git リポジトリの完全サポート
- **SVN**: コミットメッセージ生成を含む完全な SVN 統合
- **マルチリポジトリ**: 単一ワークスペース内で複数リポジトリを処理
- **混在環境**: Git と SVN の両プロジェクトでシームレスに動作

### 📊 週報生成

- **AI による要約**: 包括的な週次作業レポートを自動生成
- **進捗追跡**: コミット履歴とコード変更を分析して進捗を要約
- **カスタマイズ可能なテンプレート**: 独自のレポート形式や構成を作成可能
- **マルチプロバイダー対応**: サポートされている任意の AI プロバイダーでレポート生成可能
- **エクスポートオプション**: 共有しやすいさまざまな形式でレポートを生成

### 🌿 ブランチ名生成

- **スマートなブランチ命名**: 要件に基づき標準化されたブランチ名を自動生成
- **複数の入力モード**: 機能説明またはコード変更から生成
- **命名規則**: さまざまなブランチ命名パターンと形式に対応
- **AI 統合**: サポートされているすべての AI プロバイダーとシームレスに連携
- **チームの一貫性**: 開発チーム全体で一貫したブランチ命名を維持

### 🧠 高度なコード解析とセマンティックインデックス

- **Tree-sitter 統合**: 30 以上のプログラミング言語に対応した深いコード構文解析
- **ベクトルデータベース**: Qdrant を活用したセマンティックコードインデックスによる高度なコンテキスト理解
- **セマンティックブロック抽出**: 関数、クラス、インターフェース、メソッドを識別・抽出
- **インテリジェントなコンテキスト収集**: コード変更の自動解析とコンテキスト構築
- **マルチ Embedding 対応**: OpenAI、Ollama、および OpenAI 互換の Embedding サービスに対応
- **増分インデックス**: 変更されたファイルのみをスマートに更新しパフォーマンスを向上

### 🎨 モダンな WebView インターフェース

- **対話型チャットインターフェース**: 自然言語での会話を通じたリアルタイムのコミットメッセージ生成
- **動的設定 UI**: スキーマ定義に基づき自動生成される設定画面
- **テーマ対応**: VS Code と統合されたライト／ダークテーマ切り替え
- **レスポンシブデザイン**: Tailwind CSS でスタイリングされたモダンな React ベース UI
- **リアルタイムプレビュー**: コミットメッセージのライブプレビューと編集機能
- **コマンドパレット統合**: VSCode コマンドパレットからすべての機能へ素早くアクセス

### ⚙️ エンタープライズグレードの設定

- **動的設定**: 自動検証を備えたスキーマ駆動の設定
- **モデル選択**: リアルタイム反映を伴う迅速な AI プロバイダー・モデル切り替え
- **トークン統計**: 包括的な使用量追跡とコスト監視
- **カスタムプロンプト**: シナリオやユースケースごとのパーソナライズされたシステムプロンプト
- **ワークスペース統合**: プロジェクト固有の設定管理と継承
- **設定検証**: 設定および API キーの自動検証

### 🌍 多言語コミットメッセージ生成

以下の 19 言語に対応しています：

- 簡体字中国語 (简体中文)
- 繁体字中国語 (繁體中文)
- 日本語 (日本語)
- 韓国語 (한국어)
- チェコ語 (Čeština)
- ドイツ語 (Deutsch)
- フランス語 (Français)
- イタリア語 (Italiano)
- オランダ語 (Nederlands)
- ポルトガル語 (Português)
- ベトナム語 (Tiếng Việt)
- 英語
- スペイン語 (Español)
- スウェーデン語 (Svenska)
- ロシア語 (Русский)
- インドネシア語 (Bahasa Indonesia)
- ポーランド語 (Polski)
- トルコ語 (Türkçe)
- タイ語 (ไทย)

### 🎨 Conventional Commits 準拠

[Conventional Commits](https://www.conventionalcommits.org/) 仕様に従ってコミットメッセージを生成します：

- コミットメッセージ形式：

  ```
  <type>[optional scope]: <description>

  [optional body]

  [optional footer(s)]
  ```

- サポートされているコミットタイプ：

  - `feat`: 新機能
  - `fix`: バグ修正
  - `docs`: ドキュメントの変更
  - `style`: コードスタイルの調整
  - `refactor`: コードのリファクタリング
  - `perf`: パフォーマンス改善
  - `test`: テスト関連の変更
  - `build`: ビルド関連の変更
  - `ci`: CI/CD 関連の変更
  - `chore`: その他の変更
  - `revert`: コミットの取り消し

- 自動スコープ検出：

  - 変更されたファイルパスから自動推論
  - 複数ファイル変更のスマートな分類
  - 設定によるスコープルールのカスタマイズ

- Breaking Changes 対応：

  - `!` で破壊的変更を明示
  - 本文に詳細な影響説明を記載
  - 例：`feat!: Restructure authentication system`

- インテリジェントな説明生成：
  - コード変更の自動解析
  - 主要な変更ポイントの抽出
  - 明確で簡潔な説明文の生成

### 😄 自動絵文字追加

- コミットメッセージに絵文字を自動追加
- 設定から有効／無効を切り替え可能：

```json
{
  "dish-ai-commit.features.commitFormat.enableEmoji": true // Enable emoji
}
```

- コミットタイプに絵文字が自動対応：
  - ✨ feat: 新機能
  - 🐛 fix: バグ修正
  - 📝 docs: ドキュメント
  - 💄 style: スタイル
  - ♻️ refactor: リファクタリング
  - ⚡️ perf: パフォーマンス
  - ✅ test: テスト
  - 🔧 chore: その他の変更

### 📊 コード解析機能

- インテリジェントなコード差分解析
- 複雑なコード変更を自動で簡略化
- 重要なコンテキスト情報を保持

### 🔄 マージコミット対応

`enableMergeCommit` オプションを有効にすることで：

- 複数の関連ファイルからの変更を 1 つのコミットメッセージに統合
- ファイル間の関連性を自動解析
- より簡潔なコミット履歴を生成

### 📋 件名のみのコミットメッセージ

`enableBody` オプションを無効にすることで：

- 本文を含めず件名行のみのコミットメッセージを生成
- より簡潔なコミット履歴を作成
- 本質的な情報に集中

設定から有効／無効を切り替え可能：

```json
{
  "dish-ai-commit.features.commitFormat.enableBody": false // Disable commit message body
}
```

### 📝 週報テンプレート

週報生成はカスタムテンプレートに対応しています：

- `systemPrompt` 設定でプロンプトをカスタマイズ
- プロジェクト／タスク単位で要約
- レポート形式や主要コンテンツをカスタマイズ

### 🚀 PR サマリー生成

- **自動 PR サマリー生成**: Git コミット履歴に基づいて PR のタイトルと説明を自動生成します。
- **マルチ AI プロバイダー対応**: サマリー生成に複数の AI プロバイダーをサポートしています。
- **カスタマイズ可能**: サマリーテンプレートをカスタマイズできます。

### 🧠 コードのセマンティックインデックスと検索

- **セマンティックインデックス**: `tree-sitter` とベクトルデータベース（Qdrant）を使用してコードベースをセマンティックにインデックス化します。
- **コンテキスト強化**: コミットメッセージやコードレビューの生成により豊かなコンテキストを提供します。
- **マルチ Embedding サービス対応**: Ollama や Qdrant など複数の Embedding サービスに対応しています。

### 📞 Function Calling モード

- **構造化コミット**: AI の関数呼び出し機能を通じて構造化されたコミットメッセージを生成する実験的機能です。
- **ツール統合**: 指定されたツールを通じて AI モデルが構造化されたコミットメッセージデータを返せるようにします。

### ⚙️ 動的設定 UI

- **動的生成**: プラグインの設定インターフェースが設定定義に基づいて動的に生成されるようになりました。
- **柔軟な設定**: より柔軟で詳細な設定オプションを提供します。

### 📢 システム通知

- **即時フィードバック**: コミットメッセージや週報の生成が成功するとシステムレベルの通知を受け取れます。
- **クロスプラットフォーム**: `node-notifier` を使用し、macOS、Windows、Linux でのネイティブ通知をサポートしています。
- **依存関係**: この機能はネイティブのシステムライブラリに依存しています。通知が正しく動作するよう、システムに必要なコンポーネントがインストールされていることを確認してください（例：Windows の `SnoreToast`、macOS の `terminal-notifier`）。

## 設定

| 設定                                                   | 型      | デフォルト                | 説明                                                |
| ------------------------------------------------------ | ------- | ------------------------- | --------------------------------------------------- |
| dish-ai-commit.base.language                           | string  | Simplified Chinese        | コミットメッセージの言語                            |
| dish-ai-commit.base.systemPrompt                       | string  | ""                        | カスタムシステムプロンプト                          |
| dish-ai-commit.base.provider                           | string  | OpenAI                    | AI プロバイダー                                     |
| dish-ai-commit.base.model                              | string  | gpt-3.5-turbo             | AI モデル                                           |
| dish-ai-commit.providers.openai.apiKey                 | string  | ""                        | OpenAI API キー                                     |
| dish-ai-commit.providers.openai.baseUrl                | string  | https://api.openai.com/v1 | OpenAI API ベース URL                               |
| dish-ai-commit.providers.zhipu.apiKey                  | string  | ""                        | Zhipu AI API キー                                   |
| dish-ai-commit.providers.dashscope.apiKey              | string  | ""                        | DashScope API キー                                  |
| dish-ai-commit.providers.doubao.apiKey                 | string  | ""                        | Doubao API キー                                     |
| dish-ai-commit.providers.ollama.baseUrl                | string  | http://localhost:11434    | Ollama API ベース URL                               |
| dish-ai-commit.providers.gemini.apiKey                 | string  | ""                        | Gemini AI API キー                                  |
| dish-ai-commit.providers.deepseek.apiKey               | string  | ""                        | Deepseek AI API キー                                |
| dish-ai-commit.providers.siliconflow.apiKey            | string  | ""                        | SiliconFlow API キー                                |
| dish-ai-commit.providers.openrouter.apiKey             | string  | ""                        | OpenRouter API キー                                 |
| dish-ai-commit.features.codeAnalysis.simplifyDiff      | boolean | false                     | diff 内容の簡略化を有効にする                       |
| dish-ai-commit.features.commitFormat.enableMergeCommit | boolean | false                     | 複数ファイルの変更を 1 つのコミットに統合する       |
| dish-ai-commit.features.commitFormat.enableEmoji       | boolean | true                      | コミットメッセージで絵文字を使用する                |
| dish-ai-commit.features.commitFormat.enableBody        | boolean | true                      | コミットメッセージに本文を含める                    |
| dish-ai-commit.features.weeklyReport.systemPrompt      | string  | ""                        | 週報用カスタムシステムプロンプト                    |
| dish-ai-commit.features.prSummary.systemPrompt         | string  | ""                        | PR サマリー用カスタムシステムプロンプト             |
| dish-ai-commit.features.codeIndex.enabled              | boolean | false                     | コードのセマンティックインデックスを有効にする      |
| dish-ai-commit.features.codeIndex.provider             | string  | "ollama"                  | コードインデックス用 Embedding プロバイダー         |
| dish-ai-commit.features.codeIndex.model                | string  | "nomic-embed-text"        | コードインデックス用 Embedding モデル               |
| dish-ai-commit.features.codeIndex.qdrantUrl            | string  | "http://localhost:6333"   | Qdrant ベクトルデータベース URL                     |

### コマンド

| コマンド ID                          | カテゴリ         | タイトル                                    | 説明                                                               |
| ------------------------------------ | ---------------- | ------------------------------------------- | ------------------------------------------------------------------ |
| dish-ai-commit.selectModel           | [Dish AI Commit] | Select the AI ​​model for commit generation | コミットメッセージ生成用の AI モデルを選択                         |
| dish-ai-commit.generateWeeklyReport  | [Dish AI Commit] | Generate weekly report                      | AI 駆動の週次作業レポートを生成                                    |
| dish-ai-commit.generateBranchName    | [Dish AI Commit] | Generate branch name                        | 要件説明に基づき標準化されたブランチ名を生成                       |
| dish-ai-commit.generateCommitMessage | [Dish AI Commit] | Generate commit message                     | 仕様に準拠したコミットメッセージを生成                             |
| dish-ai-commit.reviewCode            | [Dish AI Commit] | Code review                                 | AI 支援によるコードレビュー                                        |
| dish-ai-commit.generatePRSummary     | [Dish AI Commit] | Generate PR Summary                         | Git コミット履歴に基づき PR サマリーを生成                         |

## 設定手順

1. OpenAI 設定

```json
{
  "dish-ai-commit.base.provider": "openai",
  "dish-ai-commit.providers.openai.apiKey": "your-api-key",
  "dish-ai-commit.providers.openai.baseUrl": "https://api.openai.com/v1"
}
```

2. Ollama 設定

```json
{
  "dish-ai-commit.base.provider": "ollama",
  "dish-ai-commit.providers.ollama.baseUrl": "http://localhost:11434"
}
```

3. VSCode 設定

```json
{
  "dish-ai-commit.base.provider": "vscode"
}
```

4. Deepseek AI 設定

```json
{
  "dish-ai-commit.base.provider": "deepseek",
  "dish-ai-commit.providers.deepseek.apiKey": "your-api-key"
}
```

5. SiliconFlow 設定

```json
{
  "dish-ai-commit.base.provider": "siliconflow",
  "dish-ai-commit.providers.siliconflow.apiKey": "your-api-key"
}
```

6. OpenRouter 設定

```json
{
  "dish-ai-commit.base.provider": "openrouter",
  "dish-ai-commit.providers.openrouter.apiKey": "your-api-key"
}
```

## 📋 使い方

- ソース管理ビューからコミットするファイルを選択します
- ソース管理のタイトルバーにある「Dish AI Commit」アイコンをクリックします
- またはコマンドパレットで「Dish AI Commit」コマンドを実行します
- AI が仕様に準拠したコミットメッセージを自動的に生成します

## 📥 インストール

1. VS Code 拡張機能マーケットプレイスで「Dish AI Commit」を検索します
2. 「インストール」をクリックします
3. VS Code を再起動します
4. 実際のニーズに応じて AI サービスパラメータを設定します

## 📝 変更履歴

詳細なバージョン履歴については [CHANGELOG.md](CHANGELOG.md) をご覧ください。

## 📋 依存要件

- VS Code 1.80.0+
- [SVN Command Line Tool](http://subversion.apache.org/packages.html)
- SVN SCM（任意）- VSCode の SCM 入力欄にコミットメッセージを入力する必要がある場合は [SVN SCM v2.18.1+](https://marketplace.visualstudio.com/items?itemName=littleCareless.svn-scm-ai) をインストールしてください
  - [リリースページ](https://marketplace.visualstudio.com/items?itemName=littleCareless.svn-scm-ai) から最新バージョンの SVN SCM 拡張機能をダウンロードできます
- Git SCM（任意）- VSCode の SCM 入力欄にコミットメッセージを入力する必要がある場合は [Git SCM](https://marketplace.visualstudio.com/items?itemName=vscode.git) をインストールしてください
- 有効な AI サービス設定（OpenAI API キーまたは Ollama サービス）

## 💡 よくある質問

- SVN コマンドラインツールが正しくインストールされアクセス可能であることを確認してください
- SVN SCM 拡張機能が正しくインストールされ有効になっていることを確認してください
- 正しい AI サービスパラメータを設定してください
- ネットワークから選択した AI サービスへアクセスできることを確認してください

## 🛠️ 開発ガイド

オンライン開発には GitHub Codespaces を利用できます：

[![github-codespace][github-codespace-shield]][github-codespace-link]

または、リポジトリをクローンしてローカル開発用に以下のコマンドを実行できます：

```bash
$ git clone https://github.com/littleCareless/dish-ai-commit
$ cd dish-ai-commit
$ npm install
```

VSCode でプロジェクトフォルダを開き、F5 キーを押してプロジェクトを実行します。新しい Extension Development Host ウィンドウが立ち上がり、拡張機能が起動します。

## 🤝 コントリビューションガイドライン

以下を含むあらゆる形の貢献を歓迎します：

- バグ報告のための [Issues][github-issues-link] の提出
- 新機能の提案
- コード改善のための Pull Request の提出
- ドキュメントの改善

PR を提出する前に以下をご確認ください：

1. コードがテストされていること

2. 関連ドキュメントが更新されていること

3. プロジェクトのコード規約に従っていること

[![][pr-welcome-shield]][pr-welcome-link]

### 💗 コントリビューターの皆様に感謝します

[![][github-contrib-shield]][github-contrib-link]

## 🙏 謝辞

本プロジェクトは以下の優れたオープンソースプロジェクトから着想を得ており、参考にしています：

- [svn-scm](https://github.com/JohnstonCode/svn-scm) - VSCode 用 SVN ソース管理
- [vscode](https://github.com/microsoft/vscode) - Visual Studio Code エディタ
- [vscode-gitlens](https://github.com/gitkraken/vscode-gitlens) - VSCode 用 Git 機能強化
- [ai-commit](https://github.com/Sitoi/ai-commit) - AI 支援 Git コミットメッセージ生成
- [vscode-copilot-chat](https://github.com/microsoft/vscode-copilot-chat) - Copilot による AI チャット機能

## 📄 ライセンス

本プロジェクトは [MIT](./LICENSE) ライセンスの下で公開されています。

<!-- LINK GROUP -->

[github-codespace-link]: https://codespaces.new/littleCareless/dish-ai-commit
[github-codespace-shield]: https://github.com/littleCareless/dish-ai-commit/blob/main/images/codespaces.png?raw=true
[github-contributors-link]: https://github.com/littleCareless/dish-ai-commit/graphs/contributors
[github-contributors-shield]: https://img.shields.io/github/contributors/littleCareless/dish-ai-commit?color=c4f042&labelColor=black&style=flat-square
[github-forks-link]: https://github.com/littleCareless/dish-ai-commit/network/members
[github-forks-shield]: https://img.shields.io/github/forks/littleCareless/dish-ai-commit?color=8ae8ff&labelColor=black&style=flat-square
[github-issues-link]: https://github.com/littleCareless/dish-ai-commit/issues
[github-issues-shield]: https://img.shields.io/github/issues/littleCareless/dish-ai-commit?color=ff80eb&labelColor=black&style=flat-square
[github-license-link]: https://github.com/littleCareless/dish-ai-commit/blob/main/LICENSE
[github-license-shield]: https://img.shields.io/github/license/littleCareless/dish-ai-commit?color=white&labelColor=black&style=flat-square
[github-stars-link]: https://github.com/littleCareless/dish-ai-commit/network/stargazers
[github-stars-shield]: https://img.shields.io/github/stars/littleCareless/dish-ai-commit?color=ffcb47&labelColor=black&style=flat-square
[pr-welcome-link]: https://github.com/littleCareless/dish-ai-commit/pulls
[pr-welcome-shield]: https://img.shields.io/badge/🤯_pr_welcome-%E2%86%92-ffcb47?labelColor=black&style=for-the-badge
[github-contrib-link]: https://github.com/littleCareless/dish-ai-commit/graphs/contributors
[github-contrib-shield]: https://contrib.rocks/image?repo=littleCareless%2Fdish-ai-commit
[vscode-marketplace-link]: https://marketplace.visualstudio.com/items?itemName=littleCareless.dish-ai-commit
[vscode-marketplace-shield]: https://img.shields.io/vscode-marketplace/v/littleCareless.dish-ai-commit.svg?label=vscode%20marketplace&color=blue&labelColor=black&style=flat-square
[total-installs-link]: https://marketplace.visualstudio.com/items?itemName=littleCareless.dish-ai-commit
[total-installs-shield]: https://img.shields.io/vscode-marketplace/d/littleCareless.dish-ai-commit.svg?&color=greeen&labelColor=black&style=flat-square
[avarage-rating-link]: https://marketplace.visualstudio.com/items?itemName=littleCareless.dish-ai-commit
[avarage-rating-shield]: https://img.shields.io/vscode-marketplace/r/littleCareless.dish-ai-commit.svg?&color=green&labelColor=black&style=flat-square
