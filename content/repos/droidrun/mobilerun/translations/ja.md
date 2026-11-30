<picture align="center">
  <source media="(prefers-color-scheme: dark)" srcset="./static/mobilerun-dark.png">
  <source media="(prefers-color-scheme: light)" srcset="./static/mobilerun.png">
  <img src="./static/mobilerun.png"  width="full">
</picture>

<p align="center">
  <strong>Mobilerun は、モバイルアプリのテスト、QA、および実機の Android・iOS デバイス上での AI エージェント実行のためのオープンソースフレームワークです。</strong><br>
  エージェントに UI 状態の検査、スクリーンショットの理解、タップ、スワイプ、テキスト入力、複数ステップのワークフロー計画、そして CLI または Python API 経由での結果返却を行うモバイルネイティブなツールを提供します。
</p>

<div align="center">

<a href="https://docs.mobilerun.ai">📕 ドキュメント</a>
·
<a href="https://cloud.mobilerun.ai">☁️ Mobilerun Cloud</a>
·
<a href="https://github.com/droidrun/mobile-harness">🛡️ Mobile Harness</a>

[![GitHub stars](https://img.shields.io/github/stars/droidrun/mobilerun?style=social)](https://github.com/droidrun/mobilerun/stargazers)
[![mobilerun.ai](https://img.shields.io/badge/mobilerun.ai-white)](https://mobilerun.ai)
[![Twitter Follow](https://img.shields.io/twitter/follow/mobilerun_ai?style=social)](https://x.com/mobilerun_ai)
[![Discord](https://img.shields.io/discord/1360219330318696488?color=white&label=Discord&logo=discord&logoColor=white)](https://discord.gg/ZZbKEZZkwK)
[![Telegram Support](https://img.shields.io/badge/Telegram-Support-26A5E4?logo=telegram&logoColor=white)](https://t.me/+_r43WkbbyiA1OGUy)
[![Benchmark](https://img.shields.io/badge/Benchmark-91.4﹪-white)](https://mobilerun.ai/benchmark)



<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://api.producthunt.com/widgets/embed-image/v1/top-post-badge.svg?post_id=983810&theme=dark&period=daily&t=1753948032207">
  <source media="(prefers-color-scheme: light)" srcset="https://api.producthunt.com/widgets/embed-image/v1/top-post-badge.svg?post_id=983810&theme=neutral&period=daily&t=1753948125523">
  <a href="https://www.producthunt.com/products/droidrun-framework-for-mobile-agent?embed=true&utm_source=badge-top-post-badge&utm_medium=badge&utm_source=badge-droidrun" target="_blank"><img src="https://api.producthunt.com/widgets/embed-image/v1/top-post-badge.svg?post_id=983810&theme=neutral&period=daily&t=1753948125523" alt="Droidrun - AI に物理・仮想スマートフォンのネイティブ制御を提供 | Product Hunt" style="width: 200px; height: 54px;" width="200" height="54" /></a>
</picture>


[Deutsch](https://zdoc.app/de/droidrun/mobilerun) | 
[Español](https://zdoc.app/es/droidrun/mobilerun) | 
[français](https://zdoc.app/fr/droidrun/mobilerun) | 
[日本語](https://zdoc.app/ja/droidrun/mobilerun) | 
[한국어](https://zdoc.app/ko/droidrun/mobilerun) | 
[Português](https://zdoc.app/pt/droidrun/mobilerun) | 
[Русский](https://zdoc.app/ru/droidrun/mobilerun) | 
[中文](https://zdoc.app/zh/droidrun/mobilerun)

</div>


<p align="center">
  <img src="./static/mobilerun-demo.gif" alt="自然言語でスマートフォンを自動操作する Mobilerun" width="320">
</p>

- 🤖 自然言語コマンドで Android および iOS デバイスを制御
- 🔀 OpenAI、Anthropic、Gemini、xAI、Ollama、DeepSeek、OpenRouter、および OpenAI 互換モデルを利用可能
- 🧠 直接タスクを実行、または複雑な複数ステップの自動化向けに推論モード（reasoning mode）を有効化
- 💻 CLI、ターミナル UI、Docker、または Python コードから自動化
- 🐍 カスタムツール、構造化出力、アプリカード、認証情報でエージェントを拡張
- 📸 アクセシビリティツリーとスクリーンショットを組み合わせて視覚的に理解
- 🫆 Arize Phoenix または Langfuse で実行をトレース

自分のマシン上でエージェントを実行したい場合はフレームワークを使用してください。ローカルマシン上でエージェントを実行せずに、ローカル端末やクラウドでホストされた仮想/実機端末、マネージドインフラ、API 駆動のデバイスワークフローをすぐ使えるソリューションとして利用したい場合は [Mobilerun Cloud](https://cloud.mobilerun.ai) を使用してください。[ベンチマーク結果を見る](https://mobilerun.ai/benchmark)。

## 🎯 対応プラットフォーム

| 対象 | 対応 | セットアップ |
| --- | :---: | --- |
| Android 実機 | ✅ | `adb` または [Portal](https://github.com/droidrun/mobilerun-portal) アプリ |
| Android エミュレータ | ✅ | 実行中のエミュレータ (`adb`) |
| iOS 実機 | ✅ | USB 接続の [`mobilerun-ios`](https://docs.mobilerun.ai/framework/guides/device-setup) |
| iOS シミュレータ | ✅ | [iOS Portal](https://github.com/droidrun/ios-portal) アプリ |
| [Mobilerun Cloud](https://mobilerun.ai) 上の Android | ✅ | ホスト端末またはご自身の端末 |
| [Mobilerun Cloud](https://mobilerun.ai) 上の iOS | ✅ | ホスト iPhone またはご自身の端末 |

## 📦 インストール

> **注意:** Python 3.14 は現在サポートされていません。Python `>=3.11,<3.14` をご使用ください。

[`uv`](https://docs.astral.sh/uv/) を使って Mobilerun をインストールします：

```bash
# CLI usage
uv tool install mobilerun
```

```bash
# CLI + Python integration
uv pip install mobilerun
```

ほとんどの LLM プロバイダーはデフォルトで含まれています。Anthropic サポートが必要な場合は、オプションの extra をインストールしてください：

```bash
uv tool install "mobilerun[anthropic]"
```

## 🚀 クイックスタート

```bash
uv tool install mobilerun
mobilerun setup
mobilerun configure
mobilerun run "Open settings and turn on dark mode"
```

始める前に、[ADB](https://developer.android.com/studio/releases/platform-tools) がインストールされており、開発者向けオプションと USB デバッグが有効になった Android デバイスがあることを確認してください。iOS の場合は、iPhone 向けに [`mobilerun-ios`](https://docs.mobilerun.ai/framework/guides/device-setup) を、シミュレータ向けに [iOS Portal](https://github.com/droidrun/ios-portal) アプリをセットアップしてください。

### 1. デバイスに Portal をインストールする

```bash
mobilerun setup
```

これにより Mobilerun Portal アプリがインストールされ、ユーザー補助サービスが有効化され、ローカル制御の準備が整います。

### 2. 接続を確認する

```bash
mobilerun ping
```

Portal がインストールされアクセス可能であることの確認メッセージが表示されます。

### 3. LLM プロバイダーを設定する

```bash
mobilerun configure
```

ウィザードに従ってプロバイダー、認証方法、モデルを選択します。`GOOGLE_API_KEY`、`OPENAI_API_KEY`、`ANTHROPIC_API_KEY`、`XAI_API_KEY`、`MINIMAX_API_KEY` などのプロバイダー環境変数も使用できます。

### 4. 最初のコマンドを実行する

```bash
mobilerun run "Open the settings app and tell me the Android version"
```

便利な実行オプション：

```bash
mobilerun run "Open settings and turn on dark mode"
mobilerun run "What app is currently open?" --vision
mobilerun run "Find a contact named John and send him an email" --reasoning
mobilerun run "Take a screenshot" --ios
mobilerun run "Open Settings" --steps 30 --debug
```

完全な[フレームワークドキュメント](https://docs.mobilerun.ai/framework/quickstart)をお読みください。

## ⚙️ 機能

- **CLI：** ターミナルから単発の自然言語タスクの実行、デバイスの検査、マクロの再生、デバッグを行います。
- **Python API：** Python でカスタムのモバイル自動化ワークフローを構築し、カスタムツールを使用します。
- **Android と iOS のサポート：** Portal アプリ経由で Android、`mobilerun-ios` 経由で iPhone、iOS Portal アプリ経由で iOS シミュレータを制御します。
- **Portal ベースの制御：** Portal ランタイムから UI ツリー、スクリーンショット、テキスト入力、ジェスチャー、アプリ起動、デバイス状態を使用します。
- **Vision モード：** `--vision` でスクリーンショットを LLM に送信するか、`--vision-only` でスクリーンショットのみの制御を使用します（アクセシビリティツリー情報を持たないアプリに便利です）。
- **Reasoning モード：** より長いタスクや複雑なタスクでのマネージャー・エグゼキューター計画には `--reasoning` を使用します。
- **トレースとテレメトリ：** Arize Phoenix、Langfuse、保存されたトラジェクトリ、詳細ログで実行をデバッグします。
- **構造化出力：** モバイルワークフローから構造化データを返します。
- **アプリカードとカスタムツール：** アプリ固有のガイダンスを追加して、ユースケースでのエージェントのパフォーマンスを向上させます。
- **Docker：** 再現可能なローカル環境のためにコンテナ内で Mobilerun を実行します。

## ☁️ フレームワーク vs クラウド

| | Mobilerun Framework | Mobilerun Cloud |
| --- | --- | --- |
| 最適な用途 | 自身のマシンとデバイス上でローカルにエージェントを実行する場合 | すぐ使えるローカル端末制御、ホストされた実機または仮想デバイス、API ワークフロー、マネージドデバイス運用 |
| ランタイム | 自身のマシン | Mobilerun マネージドインフラ |
| インターフェース | CLI、Docker、Python API | ダッシュボード、REST API、SDK、ホストデバイス |

エージェントランタイムをローカルで完全に制御したい場合はフレームワークを使用してください。ローカルでエージェントを実行せずにマネージドデバイス、フリートワークフロー、またはクラウド API を利用したい場合は [Mobilerun Cloud](https://cloud.mobilerun.ai) を使用してください。詳細は[フレームワーク概要](https://docs.mobilerun.ai/framework/overview)および[クラウドドキュメント](https://docs.mobilerun.ai)をご覧ください。

### どちらを選ぶべきですか？

- ローカルでのエージェント実行とコードレベルの制御には **Mobilerun Framework** を選択してください。
- ローカルでエージェントを実行せずにマネージド端末、API、スケーリングを利用するには **Mobilerun Cloud** を選択してください。

### クラウドデバイスの種類

| デバイスタイプ | 概要 | 最適な用途 |
| --- | --- | --- |
| Personal | Mobilerun Cloud に接続されたご自身のハードウェア | 所有しているデバイスでの素早い自動化 |
| Cloud Phone (Hosted) | 即座に利用可能なクラウドホスト端末 | スケーラブルなホスト型自動化 |
| Physical Phone (Hosted) | エミュレートではない実機ハードウェア | 実機の挙動（センサー、カメラ、プッシュ通知、決済）が必要な QA やワークフロー |

### Cloud Phone 上でエージェントを実行する

アプリのオンボーディングフローをテストするようエージェントに指示できます：アプリを開き、ウェルカム画面を完了し、テストアカウントでサインインして、ホーム画面が読み込まれることを確認します。各ステップをライブで視聴し、結果を検査して失敗を診断できます。

### Cloud Phone 上の Google マップでリードを生成する

<a href="https://www.youtube.com/watch?v=CaL71WorysA">
  <img src="./static/google-maps.gif" alt="クラウドデバイス上の Google マップでビジネスリードを生成する Mobilerun" width="800">
</a>

## 🧩 エージェントスキル

[mobile-harness](https://github.com/droidrun/mobile-harness) スキルを使って、Claude Code、Codex、その他のコーディングエージェントに Android と iOS デバイスの直接制御権限を与えましょう。以下をエージェントにコピー＆ペーストしてください：

```text
Set up https://github.com/droidrun/mobile-harness for me.

Read `install.md` and follow the steps to install `mobile-harness`.
```

このスキルは、ローカルデバイス（ADB、Portal、iPhone、iOS シミュレータ）および Mobilerun Cloud 端末を操作する方法をエージェントに教えます。

## 🎬 デモ動画

### プロンプトから宿泊施設を予約する

Mobilerun が宿泊施設を検索する際の複数ステップのナビゲーション、テキスト入力、アプリ状態推論を示しています。

<a href="https://youtu.be/VUpCyq1PSXw">
  <img src="./static/demo-apartment-search.gif" alt="プロンプトから宿泊施設を予約する Mobilerun" width="800">
</a>

### トレンドコンテンツを見つける

自然言語タスクからのブラウジング、アプリナビゲーション、結果抽出を示しています。

<a href="https://youtu.be/7V8S2f8PnkQ">
  <img src="./static/demo-reddit-trends.gif" alt="プロンプトからトレンドコンテンツを見つける Mobilerun" width="800">
</a>

## 💡 ユースケース例

- モバイルアプリの QA およびリグレッションテスト
- 非技術系ユーザー向けのガイド付きワークフロー
- モバイルデバイス上の反復タスクの自動化
- スケジュール、通知、カスタムトリガーによるイベント駆動の自動化
- ネイティブモバイルアプリからのデータ抽出
- 多数のデバイスや OS バージョンにわたる同一フローの並列テスト

## 🌐 Mobilerun エコシステムの一部

Mobilerun は、AI エージェントで実機のスマートフォンを駆動するためのツールキットの一部です：

- **[Mobilerun Portal](https://github.com/droidrun/mobilerun-portal)**：スマートフォンを制御・自動化できる Android アプリ。
- **[mobilerun-ios](https://github.com/droidrun/mobilerun-ios-releases)**：USB 経由で iPhone をこのフレームワーク（`--local`）または Mobilerun Cloud に接続します。
- **[iOS Portal](https://github.com/droidrun/ios-portal)**：フレームワークが iOS シミュレータを駆動できるようにする iOS アプリ。
- **[mobile-harness](https://github.com/droidrun/mobile-harness)**：Claude Code、Codex、OpenClaw が Android、iOS、クラウド端末を制御できるようにするエージェントスキル。アプリカードが各アプリの仕組みをエージェントに教え、共有メモリがタスク間で学習内容を保持します。AndroidWorld で 100%、iOSWorld で 98.34% を記録しています（[ベンチマーク結果](https://mobilerun.ai/benchmark/)）。
- **[Mobilerun Cloud](https://mobilerun.ai)**：AI エージェント向けのクラウドスマートフォン。実機上でエージェントをテスト・実行するためのホスト型 Android 端末と専用 iPhone を提供し、サインインや認証などのエンドツーエンドのフローが自社アプリで動作するよう電話番号や受信トレイを備え、ローカライズテスト向けの複数リージョン端末やスケジュール・イベントトリガーにも対応しています。REST API、[Python](https://github.com/droidrun/mobilerun-sdk-python) / [TypeScript](https://github.com/droidrun/mobilerun-sdk-typescript) SDK、または MCP で操作し、すべてのステップをライブで確認できます。

## 📚 ドキュメント

- [フレームワーククイックスタート](https://docs.mobilerun.ai/framework/quickstart)
- [Mobilerun Cloud クイックスタート](https://docs.mobilerun.ai/quickstart)
- [デバイスセットアップ](https://docs.mobilerun.ai/framework/guides/device-setup)
- [CLI ガイド](https://docs.mobilerun.ai/framework/guides/cli)
- [SDK リファレンス](https://docs.mobilerun.ai/framework/sdk/reference)
- [カスタムツール](https://docs.mobilerun.ai/framework/features/custom-tools)
- [エージェントアーキテクチャ](https://docs.mobilerun.ai/framework/concepts/architecture)
- [構造化出力](https://docs.mobilerun.ai/framework/features/structured-output)
- [トレース](https://docs.mobilerun.ai/framework/features/tracing)

## 👥 コントリビューション

コントリビューションを歓迎します。プルリクエストの送信や Issue の作成をお気軽に行ってください。

## 📄 ライセンス

このプロジェクトは MIT ライセンスのもとで公開されています。詳細は [LICENSE](./LICENSE) をご覧ください。

## セキュリティチェック

変更を送信する前にセキュリティ上の問題を検出するには、以下を実行してください：

```bash
bandit -r mobilerun
safety scan
```
