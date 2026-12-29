<div align=center>
<img src="https://raw.githubusercontent.com/CurvineIO/curvine-doc/refs/heads/main/static/img/curvine_logo.svg",  width="180" height="200">
</div>

![curvine-font-dark](https://raw.githubusercontent.com/CurvineIO/curvine-doc/refs/heads/main/static/img/curvine_font_dark.svg#gh-light-mode-only)
![curvine-font-light](https://raw.githubusercontent.com/CurvineIO/curvine-doc/refs/heads/main/static/img/curvine_font_white.svg#gh-dark-mode-only)
<p align="center">
  English |
  <a href="https://github.com/CurvineIO/curvine/blob/main/README_zh.md">简体中文</a> |
  <a href="https://github.com/CurvineIO/curvine/blob/main/README_tr.md">Türkçe</a> |
  <a href="https://readme-i18n.com/CurvineIO/curvine?lang=de">Deutsch</a> |
  <a href="https://readme-i18n.com/CurvineIO/curvine?lang=es">Español</a> |
  <a href="https://readme-i18n.com/CurvineIO/curvine?lang=fr">français</a> |
  <a href="https://readme-i18n.com/CurvineIO/curvine?lang=ja">日本語</a> |
  <a href="https://readme-i18n.com/CurvineIO/curvine?lang=ko">한국어</a> |
  <a href="https://readme-i18n.com/CurvineIO/curvine?lang=pt">Português</a> |
  <a href="https://readme-i18n.com/CurvineIO/curvine?lang=ru">Русский</a>
</p>

<p align="center">
  <a href="https://www.cncf.io/projects/curvine/"><img src="https://img.shields.io/badge/CNCF-Sandbox-0086FF?logo=cncf&logoColor=white" alt="CNCF Sandbox"></a>
  <a href="https://landscape.cncf.io/?item=runtime--cloud-native-storage--curvine"><img src="https://img.shields.io/badge/CNCF%20Landscape-5699C6" alt="CNCF Landscape"></a>
  <a href="https://github.com/CurvineIO/curvine/releases"><img src="https://img.shields.io/github/v/release/CurvineIO/curvine?include_prereleases" alt="Release"></a>
  <a href="https://opensource.org/licenses/Apache-2.0"><img src="https://img.shields.io/badge/License-Apache%202.0-blue.svg" alt="License"></a>
  <a href="https://www.rust-lang.org"><img src="https://img.shields.io/badge/Rust-1.86%2B-orange" alt="Rust"></a>
  <a href="https://scorecard.dev/viewer/?uri=github.com/CurvineIO/curvine"><img src="https://api.scorecard.dev/projects/github.com/CurvineIO/curvine/badge" alt="OpenSSF Scorecard"></a>
  <a href="https://www.bestpractices.dev/projects/18082"><img src="https://www.bestpractices.dev/projects/18082/badge" alt="OpenSSF Best Practices"></a>
  <a href="https://app.fossa.com/projects/git%2Bgithub.com%2FCurvineIO%2Fcurvine?ref=badge_shield"><img src="https://app.fossa.com/api/projects/git%2Bgithub.com%2FCurvineIO%2Fcurvine.svg?type=shield" alt="FOSSA Status"></a>
</p>

<p align="center">
  <a href="https://inviter.co/cncf"><img src="https://img.shields.io/badge/Slack-Join%20our%20community-4A154B?style=for-the-badge&logo=slack&logoColor=white" alt="Join our Slack"></a><br>
  CNCF Slack に参加し、次に <code>#curvine</code> チャンネルに参加してください。
</p>

<p align="center">
  <b>AIネイティブ、クラウドネイティブなファイルシステム。</b><br>
  オブジェクトストレージ上で完全な POSIX セマンティクスを提供し、多層分散キャッシュを内蔵しています。<br>
  AI学習、推論、AIエージェントプラットフォーム向けに Rust で構築されています。
</p>

<p align="center">
  <a href="#-quick-start">クイックスタート</a> ·
  <a href="https://curvineio.github.io/docs/">ドキュメント</a> ·
  <a href="#-performance">ベンチマーク</a> ·
  <a href="#-community">コミュニティ</a>
</p>

---

## ✨ Curvine が選ばれる理由

オブジェクトストレージは安価で高耐久ですが、AIワークロードは高速なローカルファイルシステムを前提としています。Curvine はその中間に位置し、データは S3（または任意の互換ストア）に保持したまま、メモリ・SSD・HDD キャッシュに支えられた POSIX ファイルシステムをアプリケーションに提供します。

- **GPU に十分な高速性。** 同一の AWS インスタンスタイプで実施した [MLPerf Storage v2.0 の比較](https://curvineio.github.io/blog/2026/09/07/mlperf-storage-curvine-vs-alluxio) において、オープンソース版 Curvine は 8 回中 6 回の実行でアクセラレータ稼働率において Alluxio Enterprise AI の提出結果を上回りました。
- **真の POSIX 互換性。** FUSE マウントは [Linux Test Project（LTP）の 1,129 件のファイルシステムテストにエラーゼロで合格](https://curvineio.github.io/blog/2026/08/11/curvine-ltp-compatibility) しており、`git`、Vite、`inotify` などのツールが変更なしで動作します。
- **大規模エージェント向けに構築。** 単一クラスターで 50 億ファイルを保持できます。Kubernetes 上では新しいボリュームが単なる `mkdir` にすぎないため、ボリュームごとのクラウド API 呼び出しなしで [EKS 上で 10,000 以上のステートフルなエージェント Pod を実行](https://curvineio.github.io/blog/2026/07/07/ai-agent-storage-curvine-eks) できます。
- **LLM 推論での実績。** AWS は [Amazon SageMaker HyperPod と Curvine を用いた階層型 KV キャッシュ](https://aws.amazon.com/blogs/machine-learning/tiered-kv-cache-for-large-llms-on-amazon-sagemaker-hyperpod-with-curvine/) のリファレンスアーキテクチャを公開しています。
- **ロックインなし。** ファイルは S3 のオブジェクトパスに 1:1 でマッピングされます。バケットに永続化されたデータは、Curvine が停止していても通常のオブジェクトとして読み取り可能です。

## 🚀 クイックスタート

### Docker で試す

1 つのコマンドでシングルノードのデモクラスター（master 1 台、worker 1 台）を起動します：

```bash
curl -fsSL https://curvineio.github.io/install.sh | bash
```

スクリプトは Web UI のアドレスと、コンテナの確認・削除コマンドを出力します。

### Kubernetes へのデプロイ

```bash
helm repo add curvineio https://curvineio.github.io/helm-charts
helm repo update

# Curvine クラスター
helm upgrade --install curvine curvineio/curvine -n curvine --create-namespace

# クラスターに到達可能になったら CSI ドライバーを導入
helm upgrade --install curvine-csi curvineio/curvine-csi -n curvine-system --create-namespace
```

設定については [Helm チャート](https://github.com/CurvineIO/curvine-helm)、`StorageClass` の作成については [CSI ドライバーガイド](https://curvineio.github.io/docs/User-Manuals/K8S-CSI-Driver/) を参照してください。

### ソースからのビルドと実行

[ビルド手順](https://curvineio.github.io/docs/Deploy/build-instructions/) に従って `build/dist` にパッケージを作成し、以下を実行します：

```bash
cd build/dist
export CURVINE_MASTER_HOSTNAME=localhost
./bin/curvine-master.sh start
./bin/curvine-worker.sh start
./bin/curvine-fuse.sh start   # /curvine-fuse にマウント

bin/cv report                 # クラスター状態を確認
bin/cv fs mkdir /hello
ls /curvine-fuse
```

停止するには、逆順で `stop` を指定して同じスクリプトを実行します：`curvine-fuse.sh`、`curvine-worker.sh`、`curvine-master.sh`。

Web UI：master は `http://<host>:9001` 、worker は `http://<host>:9002` 。

各手順の詳細は [クイックスタートガイド](https://curvineio.github.io/docs/Deploy/quick-start/) で解説しています。

## 📈 ユースケース

![use_case](https://raw.githubusercontent.com/CurvineIO/curvine-doc/refs/heads/main/docs/1-Overview/img/curvine-scene.png)

| ユースケース | Curvine の役割 |
| --- | --- |
| **AIエージェントプラットフォーム向けストレージ** | 数万のステートフルなエージェント Pod に独自の POSIX ワークスペースをミリ秒単位でプロビジョニングし、ノードあたりのボリューム数制限をなくします。 |
| **LLM 学習** | データセットとチェックポイントを GPU ノードの近くにキャッシュし、学習時の I/O 待ち時間を削減します。 |
| **モデル配布** | 各ノードでオブジェクトストレージから取得する代わりに、キャッシュを通じてリージョン間でモデルの重みを配布します。 |
| **マルチモーダルデータレイク** | 画像、動画、Lance データセットをローカルディスクにコピーすることなく POSIX 経由で提供します。 |
| **OLAP 高速化** | StarRocks などのコンピュート・ストレージ分離型エンジン向けにホットデータをキャッシュします。 |
| **ビッグデータ処理** | Apache Celeborn を使用する Spark ジョブ向けにリモートシャッフルストレージを提供します。 |
| **マルチクラウドキャッシュ** | 異なるクラウドプロバイダーのオブジェクトストレージ前面に単一のキャッシュ層を配置します。 |

<details>
<summary><b>各ユースケースの動作を見る</b></summary>

**AIエージェントプラットフォーム向けストレージ**

<img src="images/use-cases/01-ai-agent-platform-storage.gif" alt="AI agent platform storage" width="720">

**LLM 学習**

<img src="images/use-cases/02-llm-training-acceleration.gif" alt="LLM training acceleration" width="720">

**モデル配布**

<img src="images/use-cases/03-llm-model-distribution.gif" alt="LLM model distribution" width="720">

**マルチモーダルデータレイク**

<img src="images/use-cases/04-multimodal-data-lake.gif" alt="Multimodal data lake access" width="720">

**OLAP 高速化**

<img src="images/use-cases/05-olap-query-acceleration.gif" alt="OLAP query acceleration" width="720">

**マルチクラウドキャッシュ**

<img src="images/use-cases/06-multi-cloud-data-caching.gif" alt="Multi-cloud data caching" width="720">

</details>

## 🏗️ アーキテクチャ

![Curvine アーキテクチャ：アクセス層、プロトコル層、クラスターコア、ストレージ層](images/curvine-architecture.png)

Curvine は上図で色分けされた 4 つの層で構成されています：

- **アクセス層（Access layer）。** 最上位のワークロード：AIエージェント Pod、学習・推論ジョブ、OLAP およびビッグデータエンジン、`cv` CLI。
- **プロトコル層（Protocol layer）。** 既存ツールはコード変更なしで POSIX（FUSE）、S3 互換ゲートウェイ、Hadoop FileSystem API、Java/Python/Rust SDK、または Kubernetes CSI ドライバー経由で接続できます。
- **クラスターコア（Cluster core）。**
  - *コントロールプレーン* は Raft でレプリケーションされた **master** であり、メタデータ、名前空間、スケジューリング、クラスター調整を管理します。Web UI とメトリクスも提供します。
  - *データプレーン* は **worker** 群であり、メモリ → SSD → HDD のキャッシュからデータを提供し、ホットデータの昇格とコールドデータの追い出しを自動で行います。
- **ストレージ層（Storage layer）。** オブジェクトストレージが永続コピーを保持します：AWS S3、Azure Blob Storage、Google Cloud Storage、Alibaba Cloud OSS、MinIO、その他の S3 互換ストア、または HDFS。

メタデータ要求は RPC 経由で master へ送られます。データはクライアントと worker 間で直接やり取りされます。キャッシュミス時には worker がオブジェクトストレージから読み込み、書き込みはオブジェクトストレージに永続化されます。Kubernetes 上では CSI ドライバーが FUSE マウントを PVC として公開するため、ボリューム作成はディレクトリを作成するだけで完了し、ミリ秒単位で処理されます。

## 🧩 主な機能

| 分野 | 詳細 |
| --- | --- |
| **アクセス** | FUSE 経由の POSIX（`open`、`read`、`write`、`seek`、`rename`、`list`）、S3 ゲートウェイ、Hadoop FileSystem API、Java/Python/Rust SDK |
| **Kubernetes** | 動的プロビジョニングおよび `Immediate` バインディング対応の CSI ドライバー、クラスター用 Helm チャート |
| **ストレージバックエンド** | AWS S3、Azure Blob Storage、Google Cloud Storage、Alibaba Cloud OSS、MinIO およびその他の S3 互換ストア、HDFS |
| **キャッシュ** | メモリ → SSD → HDD 階層、ホットデータの自動昇格、追い出し、レプリケーション |
| **パフォーマンス** | Rust と Tokio 非同期 I/O、ゼロコピーデータパス、ガベージコレクタなし；約 100 µs のレイテンシと 100K QPS 超の持続スループット |
| **スケーラビリティ** | 1 クラスターあたり最大 50 億ファイル |
| **信頼性** | Raft によるメタデータのレプリケーション；ファイルはオブジェクトパスに 1:1 でマッピングされるため、オブジェクトストレージから直接読み取り可能 |
| **可観測性** | 各コンポーネントに組み込まれたメトリクスと Web UI |

## 📊 パフォーマンス

### メタデータ操作

40 並列クライアント。JuiceFS と OSS の数値は [JuiceFS が公開したベンチマーク](https://juicefs.com/en/blog/engineering/meta-perf-hdfs-oss-jfs) によるものです。

| 操作 | Curvine (QPS) | JuiceFS (QPS) | OSS (QPS) |
| --- | --- | --- | --- |
| create | 19,985 | 16,000 | 2,000 |
| open | 60,376 | 50,000 | 3,900 |
| rename | 43,009 | 21,000 | 200 |
| delete | 39,013 | 41,000 | 1,900 |

### Alluxio との読み取りスループット比較

同一ハードウェア上での 256 KB 読み取り。Alluxio の数値は [Alluxio 自身が公開した比較](https://www.alluxio.com.cn/alluxio-enterprise-vs-open-source/) によるものです。「N/A」はそのスレッド数で Alluxio が結果を公開していないことを示します。

| スレッド数 | シーケンシャル：Curvine (GiB/s) | シーケンシャル：Alluxio OSS (GiB/s) | ランダム：Curvine (GiB/s) | ランダム：Alluxio OSS (GiB/s) |
| --- | --- | --- | --- | --- |
| 1 | 2.2 | 0.6 | 0.3 | 0.0 |
| 2 | 3.7 | 1.1 | 0.7 | 0.1 |
| 4 | 6.8 | 2.3 | 1.4 | 0.1 |
| 8 | 8.9 | 4.5 | 2.8 | 0.2 |
| 16 | 9.2 | 7.9 | 5.2 | 0.4 |
| 32 | 9.5 | 8.8 | 7.8 | 0.3 |
| 64 | 9.2 | N/A | 8.7 | N/A |
| 128 | 9.2 | N/A | 9.0 | N/A |

### リソース使用量

本番環境のビッグデータシャッフルワークロードにおいて、Curvine は Alluxio と比較してメモリ使用量を 90% 以上、CPU 使用量を 50% 以上削減しました。

FIO や小容量ファイルの読み取りを含むさらなる結果は [ベンチマークドキュメント](https://curvineio.github.io/docs/Benchmark/) に掲載されています。

## 📚 詳細情報

- [ドキュメント](https://curvineio.github.io/docs/)
- [アーキテクチャ詳細解説](https://curvineio.github.io/docs/Architecture/)
- [ベストプラクティス](https://curvineio.github.io/docs/User-Manuals/best-practices/)
- [DeepWiki：コードベースについて質問する](https://deepwiki.com/CurvineIO/curvine)
- [ブログ](https://curvineio.github.io/blog)

## 💬 コミュニティ

- **チャット：** [CNCF Slack](https://inviter.co/cncf) に参加し、`#curvine` チャンネルを検索して参加してください。または [Discord](https://discord.gg/xfxMQKv3) でチャットできます。
- **質問とアイデア：** [GitHub Discussions](https://github.com/CurvineIO/curvine/discussions)
- **バグ報告と機能要望：** [GitHub Issues](https://github.com/CurvineIO/curvine/issues)
- **Curvine をご利用中ですか？** [ADOPTERS.md](ADOPTERS.md) に企業名を追加してください。
- **プロジェクトの方向性：** [ロードマップ](ROADMAP.md) と [ガバナンス](GOVERNANCE.md) をご覧ください。

## 🤝 コントリビューション

貢献を歓迎します。[コントリビューションガイド](CONTRIBUTING.md) を読んで始め、[`good first issue`](https://github.com/CurvineIO/curvine/labels/good%20first%20issue) ラベルの付いた Issue を探してみてください。

<a href="https://github.com/CurvineIO/curvine/graphs/contributors">
  <img src="https://contrib.rocks/image?repo=CurvineIO/curvine" alt="Contributors" />
</a>

[contrib.rocks](https://contrib.rocks/) で作成。

## 🪐 名前の由来

「Curvine」は、劉慈欣のSF小説『三体』（*The Three-Body Problem*）に登場する超光速航法「曲率エンジン（*curvature engine*）」に由来します。データアクセスを可能な限り高速化するという本プロジェクトの目的にちなんで名付けました。

## ☁️ CNCF

Curvine は [Cloud Native Computing Foundation](https://www.cncf.io/) のサンドボックスプロジェクトです。

<p align="center">
  <img src="https://raw.githubusercontent.com/cncf/artwork/main/other/cncf/horizontal/color/cncf-color.svg" width="300" alt="CNCF logo">
</p>

## 📜 ライセンス

Curvine は [Apache License 2.0](LICENSE) の下でライセンスされています。

[![FOSSA Status](https://app.fossa.com/api/projects/git%2Bgithub.com%2FCurvineIO%2Fcurvine.svg?type=large)](https://app.fossa.com/projects/git%2Bgithub.com%2FCurvineIO%2Fcurvine?ref=badge_large)
