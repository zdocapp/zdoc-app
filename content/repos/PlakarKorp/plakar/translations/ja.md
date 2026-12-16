<div align="center">

<img src="./docs/banner.png" alt="Plakar: オープンソースのバックアップエンジン" />

# Plakar: オープンソースのバックアップエンジン

**暗号化、重複排除、検証可能、そしてスケーラブル。**

ゼロトラスト暗号化とベンダーロックインなしで、あらゆるものをバックアップし、どこにでも保存し、どこへでも復元できます。

[![Join our Discord community](https://img.shields.io/badge/Discord-Join%20Us-purple?logo=discord&logoColor=white&style=for-the-badge)](https://discord.gg/uuegtnF2Q5)
[![Subscribe on YouTube](https://img.shields.io/badge/YouTube-Subscribe-red?logo=youtube&logoColor=white&style=for-the-badge)](https://www.youtube.com/@PlakarKorp)
[![Join our Subreddit](https://img.shields.io/badge/Reddit-Join%20r%2Fplakar-orange?logo=reddit&logoColor=white&style=for-the-badge)](https://www.reddit.com/r/plakar/)

[Deutsch](https://www.readme-i18n.com/PlakarKorp/plakar?lang=de) |
[Español](https://www.readme-i18n.com/PlakarKorp/plakar?lang=es) |
[français](https://www.readme-i18n.com/PlakarKorp/plakar?lang=fr) |
[日本語](https://www.readme-i18n.com/PlakarKorp/plakar?lang=ja) |
[한국어](https://www.readme-i18n.com/PlakarKorp/plakar?lang=ko) |
[Português](https://www.readme-i18n.com/PlakarKorp/plakar?lang=pt) |
[Русский](https://www.readme-i18n.com/PlakarKorp/plakar?lang=ru) |
[中文](https://www.readme-i18n.com/PlakarKorp/plakar?lang=zh)

</div>

## Plakar とは？

Plakar は [Kloset](https://www.plakar.io/posts/2025-04-29/kloset-the-immutable-data-store) と [ptar](https://www.plakar.io/posts/2025-06-27/it-doesnt-make-sense-to-wrap-modern-data-in-a-1979-format-introducing-.ptar/) を基盤としたオープンソースのバックアップソリューションです。データのスナップショットを作成して暗号化・重複排除されたストアに保存し、後から検査、検証、復元することができます。

Plakar は 2021 年 3 月からオープンに開発されています。リリース一覧は [リリースページ](https://github.com/PlakarKorp/plakar/releases) に掲載されており、変更履歴は [CHANGELOG.md](./CHANGELOG.md) で確認できます。

Plakar は高度なデータ保護シナリオを実現するオープンソースの不変データストアである [Kloset](https://www.plakar.io/posts/2025-04-29/kloset-the-immutable-data-store) にバックアップを保存します。

[インテグレーション](https://www.plakar.io/integrations) を通じて、Plakar は通常のファイルだけでなく、データベース、Kubernetes ワークロード、オブジェクトストア、その他のソースもバックアップおよび復元できます。

Plakar の特長：

- スナップショットは閲覧可能：内容を確認したり、2 つのスナップショットの差分を取ったり、他のファイルに触れることなく単一のファイルだけを復元したりできます。
- どのスナップショットも何も復元せずに独立して検証できます。
- バックアップは重複排除および圧縮されるため、多くのスナップショットを保持してもストレージコストが倍増しません。
- 暗号化はデータとメタデータの両方をカバーし、[監査済みの暗号実装](https://www.plakar.io/posts/2025-02-28/audit-of-plakar-cryptography/)を備えています。
- Plakar は追加のソース、ストレージバックエンド、保存先向けのインテグレーションによって拡張可能です。

Plakar はコマンドラインまたは組み込みの Web UI から使用できます。

## クイックスタート

```sh
# Install (macOS, Linux)
brew install plakar

# Create a local repository
plakar at /var/backups create

# Back up a directory
plakar at /var/backups backup /etc

# List snapshots
plakar at /var/backups ls

# Restore a snapshot
plakar at /var/backups restore -to /tmp/restore <snapshot-id>

# Open the web UI
plakar at /var/backups ui
```

ビルド済みバイナリおよび Debian/Ubuntu apt リポジトリも利用可能です：[インストール](https://www.plakar.io/docs/community/v1.1.0/quickstart/installation/) を参照してください。全体のウォークスルーについては [クイックスタートガイド](https://www.plakar.io/docs/community/v1.1.0/quickstart/first-backup) をご覧ください。

## S3 へのバックアップ

ストアは任意の S3 互換バケット上に直接配置できます：

```sh
plakar pkg add s3
plakar store add mybucket location=s3://<endpoint>/<bucket> access_key=<key-id> secret_access_key=<secret>
plakar at @mybucket create
plakar at @mybucket backup /etc
```

ビルド済みパッケージの利用には `plakar login` が必要です。アカウントがない場合は、`plakar pkg build s3` でオープンソースのインテグレーションをソースからビルドできます。[S3 インテグレーションページ](https://www.plakar.io/docs/community/v1.1.0/integrations/s3/) を参照してください。

## インストール

### Homebrew

```sh
brew install plakar
```

### Debian および Ubuntu

Plakar は apt リポジトリを公開しています。セットアップコマンドについては [インストールガイド](https://www.plakar.io/docs/community/v1.1.0/quickstart/installation/) を参照してください。

### ビルド済みバイナリ

お使いのプラットフォーム向けのバイナリをダウンロードしてください： https://www.plakar.io/download

### ソースからビルド

Plakar には Go 1.23.3 以上が必要です。

```sh
go install github.com/PlakarKorp/plakar@latest
```

`@latest` は Web UI を含む最新リリースをインストールします。`main` ブランチのビルドには含まれません：`go install github.com/PlakarKorp/plakar@main` またはクローン内での `make` では、`plakar ui` は API と UI の入手方法を説明するページを提供します。クローン内で UI をビルドするには、`make` の前に `make ui` を実行してください（Node.js と pnpm が必要です）。

## Plakar をさらに活用する

**アーカイブ。** `plakar ptar` を使って 1 つ以上のスナップショットを `.ptar` アーカイブとしてエクスポートできます。`.ptar` ファイルは自己完結型で、重複排除・圧縮・暗号化されたアーカイブです。

**インテグレーション。** Plakar はパッケージマネージャーを通じて追加のバックアップソースやストレージバックエンドをサポートしています。利用可能なインテグレーションには PostgreSQL、MySQL、etcd、Kubernetes、S3 互換オブジェクトストアなどがあります。

```sh
plakar pkg add <integration>
```

**分散ストア。** Kloset ストアを拠点間で同期し、3-2-1 バックアップ戦略や、異種環境間でのより高度なプッシュ、プル、同期ワークフローを実装できます。

```sh
plakar at /var/backups sync to @s3
```

**保持ポリシー。** `plakar at @mybucket prune -days 7 -per-day 1 -months 12 -per-month 1` は、1 週間分は 1 日 1 スナップショット、1 年分は 1 か月 1 スナップショットを保持します。`-apply` を付けるまでは削除予定の内容を表示するだけです。その後、`plakar maintenance` を実行すると 7 日間の猶予期間を経てストレージ領域が解放されます。

**定期バックアップ。** Plakar はデーモンとして常駐しません。スケジュールに従ってバックアップするには、systemd タイマーまたは cron から `plakar backup` を実行してください。[バックアップのスケジュール設定](https://www.plakar.io/docs/community/v1.1.0/guides/setup-scheduler-daily-backups/) を参照してください。

```sh
0 2 * * * /usr/local/bin/plakar at /var/backups backup /etc
```

**復元されたファイルの配置先。** `restore -to` はバックアップ対象パスの内容をターゲットディレクトリへ直接書き込みます。スナップショットが `/etc` から取得された場合、`plakar at /var/backups restore -to /tmp/restore <id>` は `/tmp/restore/etc/hosts` ではなく `/tmp/restore/hosts` を生成します。1 つのディレクトリまたはファイルを復元するには、スナップショット ID にそのパスを追加してください：`<id>:/etc/ssh`。

サポートされているワークフローの全一覧は [ドキュメント](https://www.plakar.io/docs/community) をご覧ください。

## ドキュメント

https://www.plakar.io/docs/community

ドキュメントはマイナーリリース単位でバージョン管理されています。`v1.1.0` 配下のページは最新版を含むすべての 1.1.x リリースを対象としています。

- [クイックスタート](https://www.plakar.io/docs/community/v1.1.0/quickstart/first-backup)
- [コマンドリファレンス](https://www.plakar.io/docs/community/v1.1.0/references/commands)
- [インテグレーション](https://www.plakar.io/integrations)

## コントリビューションと問題の報告

プルリクエストを開く前に [コントリビューションガイドライン](./CONTRIBUTING.md) と [行動規範](./CODE_OF_CONDUCT.md) をお読みください。

バグを見つけたり変更を要望したりする場合は、issue を作成してください：

https://github.com/PlakarKorp/plakar/issues

## リリース手順

リリースタグにはビルド済みの Web UI が含まれますが、`main` には含まれません。リリースは `release/vX.Y` ブランチから作成します：新しいマイナーバージョンの場合は `main` から作成し、そのパッチリリースでも再利用します。`vX.Y.Z` をリリースするには：

```sh
git switch release/vX.Y        # for vX.Y.0: git switch -c release/vX.Y main
# set version to "vX.Y.Z" in utils/utils.go
make release-ui
git commit -am "release vX.Y.Z"
git tag vX.Y.Z
git push origin release/vX.Y vX.Y.Z
```

パッチリリースを含め、すべてのリリースで `make release-ui` を実行してください：ブランチにはすでに前回リリースの UI が含まれており、リリースワークフローは自身の `ui/web/src` からビルドされていない UI を持つタグを拒否します。

## コミュニティ

- [Discord](https://discord.gg/A2yvjS6r2C)
- [Reddit](https://www.reddit.com/r/plakar/)
- [YouTube](https://www.youtube.com/@PlakarKorp)

## 変更履歴

リリースノートおよびバージョン履歴については [CHANGELOG.md](./CHANGELOG.md) をご覧ください。
