<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./docs/images/header-dark.png">
    <source media="(prefers-color-scheme: light)" srcset="./docs/images/header-light.png">
    <img src="./docs/images/header-light.png" alt="Plain Week：あなたの1週間を、シンプルに。ミニマルな週間プランナー＆To-Doリスト。" width="100%">
  </picture>
</p>

<p align="center">
  <strong>あなたの1週間を、シンプルに。</strong><br>
  <strong>1週間を1画面に。ローカルファーストでプライバシー重視：アカウント不要、タスクはブラウザー内に保存され、
  オフラインでも動作します。無料・MIT ライセンス。</strong><br>
  ブラウザー上およびご自身のサーバーでは無料で利用できます。plainweek.eu でのデバイス間同期は週5件の新規タスクまで無料で、プランに加入すると上限が解除されます。
</p>

<p align="center">
  <img src="./docs/images/promo-loop.gif" alt="Plain Week の動作イメージ：各曜日に直接タスクを入力し、曜日間でドラッグ＆ドロップして移動" width="100%">
</p>

<p align="center">
  <a href="https://zdoc.app/de/victor-falcon/plain-week">Deutsch</a> |
  <a href="https://zdoc.app/es/victor-falcon/plain-week">Español</a> |
  <a href="https://zdoc.app/fr/victor-falcon/plain-week">Français</a> |
  <a href="https://zdoc.app/ja/victor-falcon/plain-week">日本語</a> |
  <a href="https://zdoc.app/ko/victor-falcon/plain-week">한국어</a> |
  <a href="https://zdoc.app/pt/victor-falcon/plain-week">Português</a> |
  <a href="https://zdoc.app/ru/victor-falcon/plain-week">Русский</a> |
  <a href="https://zdoc.app/zh/victor-falcon/plain-week">中文</a>
</p>

<p align="center">
  <a href="./LICENSE"><img src="https://img.shields.io/github/license/victor-falcon/plain-week" alt="ライセンス: MIT"></a>
  <a href="https://github.com/victor-falcon/plain-week/releases/latest"><img src="https://img.shields.io/github/v/release/victor-falcon/plain-week" alt="最新リリース"></a>
  <a href="https://github.com/victor-falcon/plain-week/actions/workflows/tests.yml"><img src="https://github.com/victor-falcon/plain-week/actions/workflows/tests.yml/badge.svg?branch=main" alt="テスト"></a>
  <a href="https://github.com/victor-falcon/plain-week/pkgs/container/plain-week"><img src="https://img.shields.io/badge/ghcr.io-victor--falcon%2Fplain--week-2496ED?logo=docker&amp;logoColor=white" alt="GHCR 上の Docker イメージ"></a>
</p>

## はじめに

- 🌐 **[plainweek.eu](https://plainweek.eu) で今すぐ使う。** 開くだけですぐに計画を始められます。登録は不要です。
- 🐳 **Docker で実行する。** 1つのコンテナとボリューム上の SQLite のみで、他のサービスは不要です。起動後 http://localhost:8080 を開いてください。

    ```sh
    docker run -d -p 127.0.0.1:8080:8080 -v plainweek-storage:/app/storage \
      -e APP_URL=http://localhost:8080 -e APP_KEY="base64:$(openssl rand -base64 32)" \
      ghcr.io/victor-falcon/plain-week:latest
    ```

- 🚀 **[Coolify](https://coolify.io) にデプロイする。** **Docker Compose Empty** リソースを作成し、[テンプレート](https://raw.githubusercontent.com/victor-falcon/plain-week/main/deploy/coolify/plain-week.yaml) を貼り付け、`plainweek` サービスのドメインを設定してデプロイします（[詳細](./docs/self-hosting.md#coolify)）。

> ⭐ **Plain Week が役立ったら、スターを付けて他の人にも見つけやすくしてください。** アイデア、質問、フィードバックは [GitHub Discussions](https://github.com/victor-falcon/plain-week/discussions) までお寄せください。

## 主な機能

- ⚡ **高速入力。** 空の行をクリックして入力し、Enter を押して続けて入力できます。「17:30 Gym」と入力すると時刻が自動設定されます。
- 🔁 **繰り返しタスク。** N 日ごと、毎週の任意の曜日、または毎月指定日に繰り返せます（終了日の設定も可能）。
  1回分だけ、またはその回以降すべてを変更・移動できます。
- 🎨 **カラー、メモ、サブタスク。** 8色のカラー、プレーンテキストのメモ、チェックリストを1つのタスクダイアログにまとめています。
- ↔️ **ドラッグ＆ドロップ。** 同じ日の中での並び替え、別の曜日や「いつか」への移動、画面端へのドロップによる別週への移動に対応。マウス、タッチ、キーボードで操作できます。
- 🖱️ **右クリックでさらに操作。** コンテキストメニューから色変更、複製、削除、明日・来週・「いつか」への移動が行え、元に戻すこともできます。
- ⌨️ **キーボードショートカット。** h / j / k / l または矢印キーで移動し、H / L または Shift ← / → で週を切り替え、T で今日に戻ります。
- 📴 **オフラインファースト＆インストール可能。** データは IndexedDB に保存され、インターネット接続なしでも読み込んで動作し、アプリ（PWA）としてインストールできます。
- 🔄 **任意のアカウントと同期。** ゲストとして完全ローカルで始められます。ご自身のサーバーまたは [plainweek.eu](https://plainweek.eu)（週5件の新規タスクまで無料、プラン加入で無制限）にアカウントを作成するとデバイス間で同期でき、ローカルのデータもそのまま引き継がれます。
- 📦 **エクスポートとインポート。** アカウントがあれば、設定 › データからすべてのタスクを JSON としてダウンロードし、どのインスタンスでも復元できます。
- 🌗 **ライト／ダークモード、右から左（RTL）レイアウト対応。**
- 🏠 **1コンテナでのセルフホスト。** GHCR の Docker イメージ、Coolify テンプレート、SQLite のみで他のサービスは不要です。

![Plain Week：ライトモードの週間ビュー](./docs/images/desktop-light.png)

| ダークモード                                                         | タスクダイアログ                                        |
| -------------------------------------------------------------------- | ------------------------------------------------------- |
| ![ダークモードの週間ビュー](./docs/images/desktop-dark.png)          | ![タスクダイアログ](./docs/images/dialog-light.png)     |

| N 日ごとの繰り返し                                                      | 右クリックメニュー                                               |
| ----------------------------------------------------------------------- | ---------------------------------------------------------------- |
| ![タスクの繰り返しオプション](./docs/images/repeat-light.png)           | ![タスクのコンテキストメニュー](./docs/images/context-menu-light.png) |

| エクスポートとインポート                                                            | タスクダイアログ（ダーク）                                         |
| ----------------------------------------------------------------------------------- | ------------------------------------------------------------------ |
| ![設定 › データ：エクスポートとインポート](./docs/images/settings-data-light.png)   | ![ダークモードのタスクダイアログ](./docs/images/dialog-dark.png)   |

| スマートフォン（ライト）                                                              | スマートフォン（ダーク）                                                             |
| ------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------ |
| <img src="./docs/images/mobile-light.png" alt="スマートフォン（ライト）" width="300"> | <img src="./docs/images/mobile-dark.png" alt="スマートフォン（ダーク）" width="300"> |

## ローカル開発

動作要件：PHP 8.3+（8.5 推奨）、Composer、bun 1.3+、Node.js 24+。

```sh
git clone https://github.com/victor-falcon/plain-week.git
cd plain-week
composer setup      # install dependencies, create .env, generate key, migrate SQLite, build assets
composer run dev    # serve the app, queue worker, logs and Vite
```

その後 http://127.0.0.1:8000 を開きます。

プッシュ前に CI と同じチェックを実行してください：

```sh
composer ci:check   # JS lint/format, TS types, JS tests, Pint, PHPStan, Pest
bun run build       # production assets
```

## セルフホスト

1つのコンテナとボリューム上の SQLite のみで、他のサービスは不要です。[はじめに](#get-started) の `docker run` 1行だけで起動できます。また、[Coolify](https://coolify.io) テンプレート、任意のサーバー向け `docker-compose.yml`、Docker なしで実行するガイド、およびすべての環境変数（メール、Google カレンダー、通知）については [docs/self-hosting.md](./docs/self-hosting.md) をご覧ください。

## ドキュメント

アーキテクチャ（オフラインファーストと同期仕様）、スタイルガイド、技術スタック、規約については [docs/](./docs/README.md) を、各リリースの変更点については [CHANGELOG.md](./CHANGELOG.md) をご覧ください。

## ライセンス

[MIT](./LICENSE)
