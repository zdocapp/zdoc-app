[![Ask DeepWiki](https://img.shields.io/badge/Ask-DeepWiki-blue)](https://deepwiki.com/we-promise/sure)
[![Skylight でパフォーマンスデータを見る](https://badges.skylight.io/typical/s6PEZSKwcklL.svg)](https://oss.skylight.io/app/applications/s6PEZSKwcklL)
[![Dosu](https://raw.githubusercontent.com/dosu-ai/assets/main/dosu-badge.svg)](https://app.dosu.dev/a72bdcfd-15f5-4edc-bd85-ea0daa6c3adc/ask)
[![Pipelock Security Scan](https://github.com/we-promise/sure/actions/workflows/pipelock.yml/badge.svg)](https://github.com/we-promise/sure/actions/workflows/pipelock.yml)

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/we-promise/sure/main/docs/screenshots/dashboard-dark.webp">
  <img alt="2 カラム構成の Sure ダッシュボード（キャッシュフロー、純資産、支出と流出）と、貯蓄に関する質問に答える AI アシスタント" src="https://raw.githubusercontent.com/we-promise/sure/main/docs/screenshots/dashboard-light.webp">
</picture>

<p align="center">
  <!-- Keep these links. Translations will automatically update with the README. -->
  <a href="https://readme-i18n.com/de/we-promise/sure">Deutsch</a> | 
  <a href="https://readme-i18n.com/es/we-promise/sure">Español</a> | 
  <a href="https://readme-i18n.com/fr/we-promise/sure">Français</a> | 
  <a href="https://readme-i18n.com/ja/we-promise/sure">日本語</a> | 
  <a href="https://readme-i18n.com/ko/we-promise/sure">한국어</a> | 
  <a href="https://readme-i18n.com/pt/we-promise/sure">Português</a> | 
  <a href="https://readme-i18n.com/ru/we-promise/sure">Русский</a> | 
  <a href="https://readme-i18n.com/zh/we-promise/sure">中文</a>
</p>

# Sure：すべての人のための個人向け家計・資産管理アプリ

<b>参加する：[Discord](https://discord.gg/36ZGBsxYEK) • [ウェブサイト](https://sure.am) • [Issues](https://github.com/we-promise/sure/issues)</b>

> [!IMPORTANT]
> このリポジトリは、現在開発が終了した Maybe Finance プロジェクトのコミュニティフォークです。<br />
> 詳細は[最終リリース](https://github.com/maybe-finance/maybe/releases/tag/v0.6.0)ドキュメントをご覧ください。

## 背景

[Maybe Finance](https://github.com/maybe-finance/maybe)（アーカイブ・開発終了済みリポジトリ）チームは、2021〜2022 年のほとんどを費やして高機能な個人向け家計・資産管理アプリを開発しました。サブスクリプションに含まれる形で、ユーザーを実際の CFP/CFA に接続する「Ask an Advisor」機能まで搭載していました。

しかしビジネス面がうまくいかず、2023 年半ばにアプリの開発を停止しました。

開発（従業員、業務委託、データプロバイダー、インフラなど）に約 100 万ドルを費やした後、チームはアプリをオープンソース化しました。目的はユーザーが無料でセルフホストできるようにすること、そして将来的には少額の料金でホスト版を提供することでした。

実際、そのホスト版も一時的に公開されました……。

しかしそれも持続的な B2C ビジネスとしてはうまくいかず、現在に至ります。コードベースを生かし続け、今後どこまで発展させられるかを探るため、コミュニティ主導のフォークとして維持しています。

ぜひご参加ください！

## Sure のホスティング

Sure は [Docker でセルフホスト](docs/hosting/docker.md)できる、完全に動作する個人向け家計・資産管理アプリです。
Sure はブラウザ、macOS デスクトップアプリ、モバイルアプリ、API クライアント、LLM エージェントからアクセスできます。概要は [Sure クライアント](docs/clients.md)をご覧ください。

## フォークと帰属表示

このリポジトリはアーカイブされた Maybe Finance リポジトリのコミュニティフォークです。
AGPLv3 ライセンスのもとで自由にフォークできますが、ぜひこのままここに残ってコントリビュートしていただけると嬉しいです。

規約を遵守し商標上の問題を避けるために：

- 元の [AGPLv3 ライセンス](https://github.com/maybe-finance/maybe/blob/main/LICENSE)を必ず含め、フォークが Maybe Finance に基づいているものの Maybe Finance Inc. とは**提携しておらず、承認も受けていない**ことを README に明記してください。
- 「Maybe」は Maybe Finance Inc. の商標であるため、フォークされたリポジトリでの使用（およびロゴの使用）は許可されていません。

## パフォーマンスの問題

データを大量に扱うアプリでは、パフォーマンスの問題が避けられません。デモサイトで確認された問題のあるリクエストと、デバッグに役立つスタックトレースを表示する公開ダッシュボードを用意しています。

[https://www.skylight.io/app/applications/s6PEZSKwcklL/recent/6h/endpoints](https://oss.skylight.io/app/applications/s6PEZSKwcklL/recent/6h/endpoints)

パフォーマンス改善につながるコントリビューションはどれも大歓迎です。

## ローカル開発環境のセットアップ

**アプリを_セルフホスト_したい場合は、[こちらの開始ガイドをお読みください](docs/hosting/docker.md)。**
ガイドの通り、[最新リリース](https://github.com/we-promise/sure/releases/latest)から compose ファイルをダウンロードしてください。`main` ブランチの `compose.example*.yml` は開発版に追従しているため、`stable` より新しいイメージが必要になる場合があります。

以下の手順は、開発者がアプリへのコントリビューションを始めるためのものです。

### 要件

- 必要な Ruby バージョンは `.ruby-version` ファイルを参照してください
- PostgreSQL > 9.3（最新の安定版を推奨）
- Redis > 5.4（最新の安定版を推奨）

### はじめに
```sh
cd sure
cp .env.local.example .env.local
bin/setup
bin/dev

# Optionally, load demo data
rake demo_data:default
```

http://localhost:3000 にアクセスしてアプリを確認してください。

任意のデモデータを読み込んだ場合は、次の認証情報でログインできます：

- メールアドレス：`user@example.com`
- パスワード：`Password1!`

詳しい手順については、以下のガイドをご覧ください。

### セットアップガイド

- [Mac 開発環境セットアップ](https://github.com/we-promise/sure/wiki/Mac-Dev-Setup-Guide)
- [Linux 開発環境セットアップ](https://github.com/we-promise/sure/wiki/Linux-Dev-Setup-Guide)
- [Windows 開発環境セットアップ](https://github.com/we-promise/sure/wiki/Windows-Dev-Setup-Guide)
- Dev containers — [こちらのガイド](https://code.visualstudio.com/docs/devcontainers/containers)をご覧ください

### ワンクリックインストール

Render では、ボタンの対象となる各ブランチのリポジトリルートに `render.yaml` が配置されている必要があります。ブランチ対応済みの Blueprint ファイルは別リポジトリの `branches/<branch-name>/render.yaml` にあり、対応する各ブランチのルートにコピーできます。

[![CoreHost で Sure を利用：月額 US$2.30〜](https://api.corehost.io/public/v1/apps/sure/badge/price?theme=light)](https://corehost.io/p/sure?utm_source=github&utm_medium=readme)

| オプション | デプロイ内容 | `latest` | `stable` |
| --- | --- | --- | --- |
| **Sure - No AI** | Sure Web、Sidekiq Worker、Render Postgres、Render Key Value。AI トークンは意図的に空になっています。 | [![Deploy to Render](https://render.com/images/deploy-to-render-button.svg)](https://render.com/deploy?repo=https://github.com/we-promise/sure-render-templates/tree/sure-no-ai-latest) | [![Deploy to Render](https://render.com/images/deploy-to-render-button.svg)](https://render.com/deploy?repo=https://github.com/we-promise/sure-render-templates/tree/sure-no-ai) |
| **Sure - Simple AI** | OpenAI 対応の AI 設定を含む Sure、pgvector 対応 Postgres、Sidekiq、Render Key Value。Render が OpenAI トークンの入力を求めます。 | [![Deploy to Render](https://render.com/images/deploy-to-render-button.svg)](https://render.com/deploy?repo=https://github.com/we-promise/sure-render-templates/tree/sure-simple-ai-latest) | [![Deploy to Render](https://render.com/images/deploy-to-render-button.svg)](https://render.com/deploy?repo=https://github.com/we-promise/sure-render-templates/tree/sure-simple-ai) |
| **Sure - External AI** | 外部アシスタント設定に加えて、Render 上で OpenClaw ゲートウェイを管理する AlphaClaw を含む Sure。 | [![Deploy to Render](https://render.com/images/deploy-to-render-button.svg)](https://render.com/deploy?repo=https://github.com/we-promise/sure-render-templates/tree/sure-external-ai-latest) | [![Deploy to Render](https://render.com/images/deploy-to-render-button.svg)](https://render.com/deploy?repo=https://github.com/we-promise/sure-render-templates/tree/sure-external-ai) |

[![Run on PikaPods](https://www.pikapods.com/static/run-button.svg)](https://www.pikapods.com/pods?run=sure)

[![Deploy on Hostim](https://hostim.dev/img/deploy-button.svg)](https://console.hostim.dev/dashboard?preview=1&modal=1&template=sure)

[![Weeny Cloud に Sure をデプロイ](https://weeny.cloud/deploy-on-weeny-cloud.svg)](https://weeny.cloud/deploy/sure)

## ライセンスと商標

Maybe と Sure はいずれも [AGPLv3 ライセンス](https://github.com/we-promise/sure/blob/main/LICENSE)のもとで配布されています。
- 「Maybe」は Maybe Finance, Inc. の商標です。
- 「Sure」は商標ではなく、このコミュニティフォークを指します。
