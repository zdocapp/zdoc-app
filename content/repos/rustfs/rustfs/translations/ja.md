[![RustFS](https://repository-images.githubusercontent.com/722597620/0fa936a2-8164-4f53-867f-def4beb64b21)](https://rustfs.com)

<p align="center">RustFS は Rust で構築された高性能な分散オブジェクトストレージシステムです。</p>

<p align="center">
  <a href="https://github.com/rustfs/rustfs/actions/workflows/ci.yml"><img alt="CI" src="https://github.com/rustfs/rustfs/actions/workflows/ci.yml/badge.svg" /></a>
  <a href="https://github.com/rustfs/rustfs/actions/workflows/docker.yml"><img alt="Build and Push Docker Images" src="https://github.com/rustfs/rustfs/actions/workflows/docker.yml/badge.svg" /></a>
  <a href="https://www.bestpractices.dev/projects/17421"><img alt="OpenSSF Best Practices" src="https://www.bestpractices.dev/projects/17421/badge" /></a>
  <img alt="GitHub commit activity" src="https://img.shields.io/github/commit-activity/m/rustfs/rustfs"/>
  <img alt="Github Last Commit" src="https://img.shields.io/github/last-commit/rustfs/rustfs"/>
  <a href="https://join.slack.com/t/rustfs-community/shared_invite/zt-4m8x639ra-Kwby7yhTHnKI9XDqVkokdA"><img alt="Slack" src="https://img.shields.io/badge/Slack-Join%20Chat-4A154B?logo=slack&logoColor=white" /></a>
  <a href="https://hellogithub.com/repository/rustfs/rustfs" target="_blank"><img src="https://abroad.hellogithub.com/v1/widgets/recommend.svg?rid=b95bcb72bdc340b68f16fdf6790b7d5b&claim_uid=MsbvjYeLDKAH457&theme=small" alt="Featured｜HelloGitHub" /></a>
</p>

<p align="center">
<a href="https://trendshift.io/repositories/14181" target="_blank"><img src="https://trendshift.io/api/badge/repositories/14181" alt="rustfs%2Frustfs | Trendshift" style="width: 250px; height: 55px;" width="250" height="55"/></a>
</p>

<p align="center">
  <a href="https://docs.rustfs.com/en/installation">はじめに</a>
  · <a href="https://docs.rustfs.com/">ドキュメント</a>
  · <a href="https://github.com/rustfs/rustfs/issues">バグ報告</a>
  · <a href="https://github.com/rustfs/rustfs/discussions">ディスカッション</a>
</p>

<p align="center">
English | <a href="https://github.com/rustfs/rustfs/blob/main/README_ZH.md">简体中文</a> |
  <a href="https://readme-i18n.com/rustfs/rustfs?lang=de">Deutsch</a> |
  <a href="https://readme-i18n.com/rustfs/rustfs?lang=es">Español</a> |
  <a href="https://readme-i18n.com/rustfs/rustfs?lang=fr">français</a> |
  <a href="https://readme-i18n.com/rustfs/rustfs?lang=ja">日本語</a> |
  <a href="https://readme-i18n.com/rustfs/rustfs?lang=ko">한국어</a> |
  <a href="https://readme-i18n.com/rustfs/rustfs?lang=pt">Portuguese</a> |
  <a href="https://readme-i18n.com/rustfs/rustfs?lang=ru">Русский</a>
</p>

RustFS は、世界中で最も愛されているプログラミング言語のひとつである Rust で開発された、高性能な分散オブジェクトストレージシステムです。MinIO のシンプルさと Rust のメモリ安全性・圧倒的な処理性能を融合し、対応機能について幅広い S3 API 互換性を備えた完全オープンソース製品として、データレイク、AI、ビッグデータワークロードに最適化されています。

他のストレージシステムとは異なり、RustFS は寛容な Apache 2.0 ライセンスのもとで公開されており、AGPL の制約を回避できます。Rust を基盤とすることで、次世代オブジェクトストレージに求められる高速性と安全な分散機能を実現します。

## 機能と対応状況

- **高パフォーマンス**：Rust で実装されており、最大限の速度とリソース効率を発揮します。
- **分散アーキテクチャ**：大規模デプロイに適したスケーラブルかつ耐障害性の高い設計。
- **S3 互換性**：一般的な S3 互換アプリやツールとシームレスに連携可能。現在の対応範囲は [S3 互換性マトリクス](docs/architecture/s3-compatibility-matrix.md) で管理しています。
- **OpenStack Swift API**：Keystone 認証を備えた Swift プロトコルをネイティブサポート。
- **OpenStack Keystone 連携**：`X-Auth-Token` ヘッダーによる OpenStack Keystone 認証をネイティブサポート。
- **データレイク対応**：高スループットなビッグデータおよび AI ワークロード向けに最適化。
- **オープンソース**：Apache 2.0 ライセンスを採用し、自由なコミュニティ貢献と商用利用を後押しします。
- **使いやすさ**：シンプルさを重視して設計されており、導入と管理が容易です。

ステータス凡例：✅ 利用可能 — 実装済みで CI ゲートにより検証済み；🧪 プレビュー — オプトインフラグ有効時、または限定的な互換性範囲で提供；🧬 アルファ — 変更される可能性のある初期機能。

| 機能                             | ステータス   | 機能                               | ステータス   |
| :------------------------------- | :----------- | :--------------------------------- | :----------- |
| **S3 コア機能**                  | ✅ 利用可能  | **分散モード**                     | ✅ 利用可能  |
| **アップロード / ダウンロード**  | ✅ 利用可能  | **シングルノードモード**           | ✅ 利用可能  |
| **バージョニング**               | ✅ 利用可能  | **ビットロット保護**               | ✅ 利用可能  |
| **Object Lock（WORM）**          | ✅ 利用可能  | **修復＆スキャナー**               | ✅ 利用可能  |
| **サーバーサイド暗号化**         | ✅ 利用可能  | **プール拡張 / デコミッション**    | ✅ 利用可能  |
| **RustFS KMS**                   | ✅ 利用可能  | **バケットレプリケーション**       | ✅ 利用可能  |
| **ライフサイクル管理（ILM）**    | ✅ 利用可能  | **サイトレプリケーション**         | ✅ 利用可能  |
| **ILM ティアリング（リモート S3）** | ✅ 利用可能 | **バケットクォータ**               | ✅ 利用可能  |
| **S3 Select**                    | ✅ 利用可能  | **イベント通知**                   | ✅ 利用可能  |
| **S3 Tables（Iceberg REST）**    | ✅ 利用可能  | **監査ログ**                       | ✅ 利用可能  |
| **IAM / ポリシー**               | ✅ 利用可能  | **ログ＆オブザーバビリティ**       | ✅ 利用可能  |
| **OIDC / SSO**                   | ✅ 利用可能  | **Web コンソール**                 | ✅ 利用可能  |
| **Keystone 認証**                | ✅ 利用可能  | **K8s Helm Charts**                | ✅ 利用可能  |
| **Swift API**                    | ✅ 利用可能  | **FTPS / WebDAV**                  | ✅ 利用可能  |
| **マルチテナンシー**             | ✅ 利用可能  | **SFTP**                           | ✅ 利用可能  |
| **MinIO マイグレーション**       | ✅ 利用可能  | **ゼロダウンタイム拡張**           | ✅ 利用可能  |
| **S3 Over RDMA**                 | 🧬 アルファ  | **KV バケット**                    | 🧬 アルファ  |
| **S3 Vector**                    | 🧬 アルファ  | **イレイジャーコーディング**       | ✅ 利用可能  |
| **ネイティブ CLI(rc)**           | ✅ 利用可能  |                                    |              |

補足：

- **RustFS KMS**：本番環境では Vault（KV2 / Transit）および AWS KMS バックエンドをサポートします。`Local` および `Static` バックエンドは開発・テスト専用です。詳細は [KMS バックエンドのセキュリティ特性](docs/operations/kms-backend-security.md) を参照してください。
- **Swift API / SFTP**：オプトインの Cargo フィーチャー（`--features swift`、`--features sftp`、または `full`）として提供されます。FTPS と WebDAV はデフォルトビルドで有効です。
- **S3 Tables**：PyIceberg および DuckDB の自動テストでカバーされた Iceberg REST Catalog として提供されます。その他のエンジンやベンダープロファイルの対応範囲は [S3 Tables サポートマトリクス](docs/architecture/s3-tables-support-matrix.md) に記載しています。
- **MinIO マイグレーション**：デフォルトビルドでは、未暗号化の MinIO `xl.meta`（meta_ver 1–3）を読み取り、`.minio.sys` のバケットメタデータおよび平文またはルート認証情報で暗号化された IAM レコードを `.rustfs.sys` へ一方向インポートします（MinIO で暗号化されたオブジェクトはフェイルクローズで拒否します）。`--features m-compatible` を指定したソースビルド（`default`、`full` およびリリースバイナリ／イメージには含まれません）では、さらに MinIO 組み込みの静的 KMS（共通マスターキーを用いた `SSE-S3` / `SSE-KMS`）および `SSE-C` オブジェクト、静的 KMS の IAM レコードも読み取れます。KES / MinKMS で封印されたオブジェクトはすべてのビルドで非対応です。詳細は [MinIO ファイル形式相互運用性](docs/architecture/minio-file-format-compat.md) を参照してください。

## RustFS vs MinIO パフォーマンス

**負荷テスト環境：**

| 項目         | パラメーター | 備考                                                     |
| ------------ | ------------ | -------------------------------------------------------- |
| CPU          | 2 Core       | Intel Xeon (Sapphire Rapids) Platinum 8475B, 2.7/3.2 GHz |
| メモリ       | 4GB          |                                                          |
| ネットワーク | 15Gbps       |                                                          |
| ドライブ     | 40GB x 4     | IOPS 3800 / ドライブ                                     |

<https://github.com/user-attachments/assets/2e4979b5-260c-4f2c-ac12-c87fd558072a>

### RustFS と他オブジェクトストレージの比較

| 比較項目             | RustFS                                                                                                                                      | 他のオブジェクトストレージ                                                       |
| :------------------- | :------------------------------------------------------------------------------------------------------------------------------------------ | :------------------------------------------------------------------------------- |
| **コンソール体験**   | **高機能コンソール**<br>包括的な管理インターフェース。                                                                                      | **基本的／限定的なコンソール**<br>簡素すぎるか、重要機能が欠けていることが多い。 |
| **言語と安全性**     | **Rust ベース**<br>設計段階からのメモリ安全性。                                                                                             | **Go または C ベース**<br>GC 停止やメモリリークの懸念。                          |
| **データ主権**       | **テレメトリなし／完全準拠**<br>不正な越境データ送信を防止。GDPR（EU/UK）、CCPA（米国）、APPI（日本）に準拠。                             | **潜在的リスク**<br>法的リスクや意図しないデータ送信の可能性。                   |
| **ライセンス**       | **寛容な Apache 2.0**<br>商用利用に優しく、「ポイズンピル」条項なし。                                                                       | **制限的な AGPL v3**<br>ライセンス上の罠や知財汚染のリスク。                     |
| **互換性**           | **S3 互換コア**<br>一般的な S3 互換クライアントで動作し、対応範囲を互換性マトリクスで管理。                                                 | **互換性にばらつき**<br>一部クラウドや特定 API に未対応の場合あり。              |
| **エッジ＆IoT**      | **強力なエッジ対応**<br>安全で先進的なエッジデバイスに最適。                                                                                | **エッジ対応が弱い**<br>エッジゲートウェイには重すぎる場合が多い。               |
| **リスクプロファイル** | **エンタープライズリスク低減**<br>明確な知的財産権で商用利用も安心。                                                                      | **法的リスク**<br>知的財産権の曖昧さや利用制限。                                 |

## 最新情報をキャッチ

GitHub で RustFS にスターを付けると、新リリースの通知をすぐに受け取れます。

<img src="https://github.com/user-attachments/assets/7ee40bb4-3e46-4eac-b0d0-5fbeb85ff8f3" />

## クイックスタート

> [!IMPORTANT]
> **プール拡張に関する注意：**
>
> - シングルノード・シングルドライブ（SNSD）構成は、独立したローカルパスとしてのみサポートされます。その場での拡張やプールとしての追加はできません。マルチドライブ構成へ移行するには、新しいデプロイを作成し S3 経由でデータを移行してください。
> - 既存のマルチドライブプールのエンドポイントおよび Erasure Set 幅は変更せず、新しいプールを追加して拡張してください。省略記号（`...`）による拡張では、すべてのプール引数に省略記号式を含め、最低 2 つのドライブエンドポイントへ展開される必要があります。
> - シングルノード・マルチドライブプールおよびノードあたり 1 ドライブのマルチノードプールは、有効な Erasure Set 構成と EC 設定を満たす場合に許可されますが、構成の受理はホスト障害耐性を保証するものではありません。
>
> これらのトポロジールールは MinIO に準拠していますが、自動パリティ選択は両プロジェクトで異なります。デプロイ拡張前に [プールレイアウト互換性と回帰テスト](docs/testing/pool-layout-compatibility.md) を参照してください。

RustFS を始める手順は以下のとおりです：

### 1. ワンクリックインストール（方法 1）

```bash
curl -O https://rustfs.com/install_rustfs.sh && bash install_rustfs.sh
```

### 2. Docker クイックスタート（方法 2）

RustFS コンテナは非 root ユーザー `rustfs`（UID/GID `10001:10001`）で実行されます。Docker や Compose でホストディレクトリをバインドマウントする場合、マウントするすべてのパスがこのユーザーから書き込み可能である必要があります。そうでない場合、権限エラーで起動に失敗します。これはデータディレクトリ、ログディレクトリ、および `RUSTFS_TLS_PATH` 有効時の TLS 証明書ディレクトリすべてに適用されます。

**既存データボリュームのアップグレード：** 古いイメージの一部は root で動作していました。イメージを置き換えても、マウント済みファイルの所有権は変わりません。非 root イメージへアップグレードする前に、そのボリュームを使用するインスタンスを停止し、実際のホストマウントパスと実行時 UID/GID を確認したうえで、既存のデータおよびログディレクトリすべてにそのユーザー権限を付与してください。デフォルト UID/GID を用いる通常の Docker バインドマウントでは、ホスト上で `sudo chown -R 10001:10001 /actual/data /actual/logs` を実行します。データマウントごとに繰り返してください（無関係な共有ディレクトリへ再帰適用しないでください）。Kubernetes、NFS、ACL、rootless UID マッピング環境では異なる所有権やアクセス制御の調整が必要になる場合があります。

RustFS はローカルディスクを開く際、各データルートおよび固定の内部メタデータディレクトリで小さな一時ファイルの作成・書き込み・削除を検証します。検証に失敗すると、既存の起動／クォーラム規則に従ってそのディスクは拒否され、ファイルシステムエラーが記録されます（Unix の権限診断には実行時 UID/GID とパス所有者が含まれます）。これは既存バケットやオブジェクトの再帰スキャンではないため、中身へのアクセス権限も別途必要です。RustFS は所有権を自動変更しません。移行後はヘルスエンドポイントが正常であるだけでなく、アップロード・ダウンロード・削除を実際に検証してください。

```bash
# Create data and logs directories
mkdir -p data logs

# Change the owner of these directories
chown -R 10001:10001 data logs

# Using latest version
docker run -d -p 9000:9000 -p 127.0.0.1:9001:9001 \
  -e RUSTFS_CONSOLE_S3_ENDPOINT=http://127.0.0.1:9000 \
  -e RUSTFS_CONSOLE_STS_ENDPOINT=http://127.0.0.1:9000 \
  -e RUSTFS_CORS_ALLOWED_ORIGINS=http://127.0.0.1:9001 \
  -v "$(pwd)/data:/data" -v "$(pwd)/logs:/logs" rustfs/rustfs:latest

# Using specific version
docker run -d -p 9000:9000 -p 127.0.0.1:9001:9001 -v $(pwd)/data:/data -v $(pwd)/logs:/logs rustfs/rustfs:1.0.5
```

現行のリリースパイプラインで公開される公式リリースイメージは、Cosign キーレス署名によりダイジェスト単位で署名されており、SLSA プロベナンスおよび CycloneDX SBOM アテステーションが付与されています。デプロイ前にリリースノートに記載された正確なイメージダイジェストを検証してください：

```bash
IMAGE="docker.io/rustfs/rustfs@sha256:<index-digest>"
IMAGE_IDENTITY="https://github.com/rustfs/rustfs/.github/workflows/release-publish.yml@refs/heads/main"
cosign verify --certificate-identity "$IMAGE_IDENTITY" --certificate-oidc-issuer https://token.actions.githubusercontent.com "$IMAGE"
gh attestation verify "oci://$IMAGE" --repo rustfs/rustfs --cert-identity "$IMAGE_IDENTITY"
```

プロベナンス、SBOM、およびリリースアセットの検証コマンドについては、[リリース検証](docs/operations/release-pipeline.md#verify-a-published-release)を参照してください。

Docker の代わりに [podman](https://github.com/containers/podman) を使用している場合は、次のコマンドで RustFS を起動できます：

```bash
# Create data and logs directories
mkdir -p data logs

# Run the container (podman will automatically set the folders ownership)
podman run -d -p 9000:9000 -p 127.0.0.1:9001:9001 \
  -e RUSTFS_CONSOLE_S3_ENDPOINT=http://127.0.0.1:9000 \
  -e RUSTFS_CONSOLE_STS_ENDPOINT=http://127.0.0.1:9000 \
  -e RUSTFS_CORS_ALLOWED_ORIGINS=http://127.0.0.1:9001 \
  -v "$(pwd)/data:/data:Z,U" -v "$(pwd)/logs:/logs:Z,U" rustfs/rustfs:latest
```

バインドマウントした証明書ディレクトリで TLS を有効にする場合も同様に準備します：

```bash
mkdir -p certs
chown -R 10001:10001 certs
```

ルートディレクトリの `docker-compose-simple.yml` を使って Docker Compose で起動することもできます：

```bash
docker compose -f docker-compose-simple.yml up -d
```

ローカルの Console は `http://127.0.0.1:9001/rustfs/console/` で開きます。ブラウザは S3 および STS に `http://127.0.0.1:9000` を使用します。`localhost` はブラウザ上では別オリジンとして扱われるため、`127.0.0.1` で統一してください。`docker-compose.yml` の `dev` プロファイルでは追加インスタンスにポート 9011 と 9010 を使用します。オプションの `proxy` プロファイルは S3、STS、および Console アセットを提供します。完全版の Console および Admin V5 には制限付きの管理ポートを使用してください。

Compose の例では、S3 をホストに公開し、管理ポートをホストのループバックにバインドします。`docker-compose-simple.yml` では、`RUSTFS_CONSOLE_PORT` がホスト側の管理ポートを設定しますが、コンテナ内では引き続き 9001 で待ち受けます。リモートの管理クライアントからアクセスする必要がある場合は、`RUSTFS_MANAGEMENT_HOST_IP` を明示的なプライベートホストアドレスに設定してください。制限されたコンテナネットワーク上のプロキシは、ホスト側の管理ポートマッピングなしで `rustfs:9001` に到達できます。

TLS やリモートブラウザを使用する場合は、`RUSTFS_CONSOLE_S3_ENDPOINT` と `RUSTFS_CONSOLE_STS_ENDPOINT` を[ブラウザから到達可能な URL](crates/config/README.md#browser-endpoints-for-the-embedded-console) で上書きし、`RUSTFS_CORS_ALLOWED_ORIGINS` に正確な Console オリジン（非標準ポートを含む）を設定してください。信頼できる同一オリジンのプロキシがすでに S3 と STS をルーティングしている場合は、これら 3 つの Compose 変数すべてを空文字列に設定してローカルのデフォルト値を無効化します。

デコミッションの例では、RustFS S3 API を `http://127.0.0.1:9100` に、管理ポートを `http://127.0.0.1:9101` に公開します。オブザーバビリティの例では、それぞれ `http://127.0.0.1:9000` と `http://127.0.0.1:9001` に公開します。いずれもコンテナポート 9000 と 9001 を使用します。[サイトレプリケーションの例](.docker/test/site-replication/README.md#ports)では、サイトごとにこれらのコンテナポートを個別にマッピングします。

リリースイメージおよびソース開発イメージは、自動公開（`-P`）用に S3 ポートのみを公開します。ホストからアクセスする必要がある場合は、`-p 127.0.0.1:9001:9001` で管理ポートを明示的に公開してください。`RUSTFS_CONSOLE_ENABLE=false` は Web UI を無効化しますが、管理リスナーは維持されます。ホストネットワークを使用する場合、コンテナはホストネットワーク上に直接バインドするため、`RUSTFS_CONSOLE_ADDRESS` をループバックまたはプライベートなホストアドレスに設定してください。共有コンテナネットワークや Pod ネットワークでは、ポート 9001 へのアクセスを制限してください。

公開アドレスやポートを変更した後は、`compose up -d` でコンテナを再作成してください。ロールバックするには、以前のイメージダイジェストと Compose 設定を復元し、既存のデータマウントのままコンテナを再作成します。

ホストバインドマウント付きで Compose を実行する前に：

- マウントするすべてのホストパスが `10001:10001` から書き込み可能であることを確認してください。
- TLS を有効にする場合は、`/opt/tls` 用の証明書マウントが `10001:10001` から読み取り可能であることも確認してください。
- ホスト所有権の変更が難しい場合は、代わりに `rustfs` サービスを `user: "<host-uid>:<host-gid>"` で実行してください。
- `docker-compose-simple.yml` には名前付きボリューム向けの `volume-permission-helper` サービスが含まれていますが、ホストバインドマウントのパスは事前に準備しておく必要があります。

同様に、podman でも起動できます：

```bash
podman compose -f docker-compose-simple.yml up -d
```

Webhook 通知クイックスタート（Docker）：

```bash
docker run -d --name rustfs -p 9000:9000 \
  -e RUSTFS_NOTIFY_ENABLE=true \
  -e RUSTFS_NOTIFY_WEBHOOK_ENABLE_PRIMARY=on \
  -e RUSTFS_NOTIFY_WEBHOOK_ENDPOINT_PRIMARY=http://<host-ip>:3020/webhook \
  -e RUSTFS_NOTIFY_WEBHOOK_QUEUE_DIR_PRIMARY=/tmp/rustfs-events \
  -e RUSTFS_OUTBOUND_ALLOW_ORIGINS=http://<host-ip>:3020 \
  rustfs/rustfs:latest
```

補足：
- `RUSTFS_NOTIFY_ENABLE=true` は通知モジュールのグローバルスイッチを有効にします。
- ARN `arn:rustfs:sqs::primary:webhook` に対しては `_PRIMARY` 付きのインスタンス別環境変数を使用します。
- キューディレクトリを省略した場合、公式イメージは `/opt/rustfs/events` を永続 `/data` ボリュームにマッピングするため、実行ユーザーが書き込み可能であり、未送信イベントもコンテナ再作成後も保持されます。別の構成を使う場合は `queue_dir` を上書きするか、`RUSTFS_TARGET_STORE_DIR` を設定して全デフォルトキューを移動してください（ネイティブ Windows のデフォルトは `%ProgramData%\RustFS`）。詳細は [Target queue storage](docs/operations/target-queue-storage.md) を参照してください。
- `RUSTFS_NOTIFY_WEBHOOK_SKIP_TLS_VERIFY_PRIMARY` のデフォルトは `false` です。有効にすると Webhook の TLS 証明書検証をスキップして MITM 攻撃を許容し、起動時に警告を出力します。プライベート CA には `RUSTFS_NOTIFY_WEBHOOK_CLIENT_CA_PRIMARY` を使用してください。
- `1.0.0-beta.11` 以降、プライベートネットワークやコンテナネットワーク上の Webhook エンドポイント（`Docker Compose service names`、`host.docker.internal`、RFC 1918 アドレス）は、正確なオリジン `scheme://host:port`（パスなしのオリジンのみ）が `RUSTFS_OUTBOUND_ALLOW_ORIGINS` に列挙されていない限りブロックされます。詳細は [Outbound Connection Policy](docs/operations/outbound-connection-policy.md) を参照してください。

**注意**：実行前に `docker-compose.yml` を確認することを推奨します。RustFS のオブザーバビリティに役立つ Grafana、Prometheus、Jaeger などのサービスが定義されています。Redis や Nginx コンテナを起動したい場合は、対応するプロファイルを指定してください。

### 3\. ソースからビルド（方法 3）– 上級者向け

マルチアーキテクチャ対応の RustFS Docker イメージをソースからビルドしたい開発者向けの手順です：

```bash
# Build multi-architecture images locally
./docker-buildx.sh

# Build a single-platform image locally
./docker-buildx.sh -p linux/amd64

# Build and push to registry
./docker-buildx.sh --push

# Build specific version
./docker-buildx.sh --release 1.0.5 --push

# Build for custom registry
./docker-buildx.sh --registry your-registry.com --namespace yourname --push
```

`docker-buildx.sh` スクリプトは以下をサポートします：

- **マルチアーキテクチャビルド**：`linux/amd64`、`linux/arm64`
- **自動バージョン検出**：Git タグまたはコミットハッシュを使用
- **柔軟なレジストリ対応**：Docker Hub、GitHub Container Registry などに対応
- **ビルド最適化**：キャッシュと並列ビルドを内蔵

便利な Make ターゲットも利用できます：

```bash
make docker-buildx                    # Build locally
make docker-buildx-push               # Build and push
make docker-buildx-version VERSION=1.0.5  # Build specific version
make help-docker                      # Show all Docker-related commands
```

> **注意（macOS でのクロスコンパイル）**：macOS はデフォルトの `ulimit -n` が 256 のままのため、Linux 向けに `cargo zigbuild` や `./build-rustfs.sh --platform ...` を実行すると `ProcessFdQuotaExceeded` で失敗する場合があります。ビルドスクリプトは上限引き上げを自動で試みますが、警告が解消しない場合はビルド前にシェルで `ulimit -n 4096`（以上）を実行してください。

### 4\. Helm Chart で構築（方法 4）– クラウドネイティブ

[Helm Chart README](https://charts.rustfs.com/) の手順に従って、Kubernetes クラスタへ RustFS をインストールします。

スキャナーのペース制御、サイクル予算、ビットロット実行間隔、ライフサイクル移行ステータス、シングルノード・シングルディスクでのアイドル CPU チューニングについては [Scanner Runtime Controls](docs/operations/scanner-runtime-controls.md) をご覧ください。再現可能なスキャナー負荷検証は [Scanner Benchmark Runbook](docs/operations/scanner-benchmark-runbook.md) を、低速ストレージ向けのドライブタイムアウト調整（大きなプレフィックスに対する `ListObjects` のウォーク停滞予算を含む）は [Drive Timeout Tuning](docs/operations/drive-timeout-tuning.md) を参照してください。

### 5\. Nix Flake（方法 5）

[Flakes が有効な Nix](https://nixos.wiki/wiki/Flakes#Enable_flakes) をお使いの場合：

```bash
# Run directly without installing
nix run github:rustfs/rustfs

# Build the binary
nix build github:rustfs/rustfs
./result/bin/rustfs --help

# Or from a local checkout
nix build
nix run
```

この Flake は NixOS モジュールと RustFS クライアント `rc` もエクスポートしています。両方が利用可能な場合、この Flake のモジュールは NixOS 組み込みの RustFS モジュールを置き換えます。

シークレットを Nix ストアに保存しないよう、実行時ファイル（例：`sops-nix` や `agenix`）経由で認証情報を渡してください：

```nix
imports = [ inputs.rustfs.nixosModules.rustfs ];

services.rustfs = {
  enable = true;
  accessKeyFile = "/run/secrets/rustfs-access-key";
  secretKeyFile = "/run/secrets/rustfs-secret-key";
  volumes = [ "/var/lib/rustfs" ];
};
```

S3 互換クライアントは `nix profile install github:rustfs/rustfs#rustfs-client`（実行ファイル名は `rc`）でインストールするか、システム設定内で `inputs.rustfs.packages.${pkgs.system}.rustfs-client` を使用してください。

### 6\. X-CMD（方法 6）

[x-cmd](https://www.x-cmd.com/install/rustfs) ユーザーの場合：

```bash
# Run directly without installing
x rustfs

# Download the binary and install it to the global environment
x env use rustfs
rustfs --help
```

### 7\. SwarmCLI チャートを用いた Docker Swarm（方法 7）

オープンソースの [SwarmCLI `rustfs` チャート](https://github.com/Eldara-Tech/swarmcli-charts/tree/main/charts/rustfs) を使って、シングルノードサービスまたはノードあたり 1 ピアの分散イレイジャーコーディングクラスタとして Docker Swarm 上で RustFS を動かすには、[SwarmCLI チャートガイド](https://docs.rustfs.com/en/installation/cloud-native/swarmcli-chart) を参照してください。このチャートはルート認証情報を Docker secrets に保持してデフォルトの `rustfsadmin` キーを拒否し、バージョン管理されたリリースとしてアップグレードとロールバックを実行でき、Traefik 経由で S3 API を HTTPS 提供することも可能です。コンソールは明示的に有効化するまでオフのままです。このチャートおよび [SwarmCLI](https://github.com/Eldara-Tech/swarmcli) は RustFS プロジェクトではなく Eldara Tech によって保守されています。

---

### RustFS へのアクセス

1. 上記のローカルコンテナ例では、`http://127.0.0.1:9001/rustfs/console/` で **Console を開きます**。その他のデプロイでは、設定済みの管理 URL を使用してください。
    - デフォルト認証情報：`rustfsadmin` / `rustfsadmin`
2. **バケットの作成**：コンソールからオブジェクト保存用の新しいバケットを作成します。
3. **オブジェクトのアップロード**：コンソールから直接ファイルをアップロードするか、S3 互換 API／クライアントから RustFS インスタンスを操作できます。

**注意**：`https` 経由で RustFS インスタンスへアクセスする方法は [TLS 設定ドキュメント](https://docs.rustfs.com/integration/tls-configured) を参照してください。

### OIDC Roles Claim（Microsoft Entra ID）

RustFS はロール値を含む OIDC クレームを既存の認可パイプラインへマッピングできます。`roles_claim` 設定は**オプション**であり、未設定または空の場合は従来の RustFS と同じく `groups` クレームのみが認可に使用されます。Microsoft Entra ID のアプリロールを利用する場合は `roles_claim=roles` を設定することで、コンソール管理者チェックとバケット IAM ポリシーの双方でロールを評価できます。

環境変数の設定例（オプトインのロールクレーム）：

```bash
RUSTFS_IDENTITY_OPENID_ENABLE=on
RUSTFS_IDENTITY_OPENID_CONFIG_URL="https://login.microsoftonline.com/<tenant-id>/v2.0/.well-known/openid-configuration"
RUSTFS_IDENTITY_OPENID_CLIENT_ID="<client-id>"
RUSTFS_IDENTITY_OPENID_CLIENT_SECRET="<client-secret>"
RUSTFS_IDENTITY_OPENID_SCOPES="openid,profile,email"
RUSTFS_IDENTITY_OPENID_GROUPS_CLAIM="groups"
RUSTFS_IDENTITY_OPENID_ROLES_CLAIM="roles"
```

ポリシー条件の例（`jwt:roles` でアプリロールを直接評価します。`roles_claim` を設定した場合、RustFS は既存ポリシーとの後方互換性のためそれらの値を `jwt:groups` にも統合します）：

```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Effect": "Allow",
      "Action": ["admin:*"],
      "Resource": ["arn:aws:s3:::*"],
      "Condition": {
        "ForAnyValue:StringEquals": {
          "jwt:roles": ["RustFS.ConsoleAdmin"]
        }
      }
    }
  ]
}
```

## ドキュメント

設定オプション、API リファレンス、高度な活用方法を含む詳細ドキュメントは [Documentation](https://docs.rustfs.com) をご覧ください。

## ヘルプを得る

質問やサポートが必要な場合：

- よくある質問と解決策は [FAQ](https://github.com/rustfs/rustfs/discussions/categories/q-a) を確認してください。
- 質問や知見の共有は [GitHub Discussions](https://github.com/rustfs/rustfs/discussions) にご参加ください。
- バグ報告や機能リクエストは [GitHub Issues](https://github.com/rustfs/rustfs/issues) から起票してください。

## リンク

- [Documentation](https://docs.rustfs.com) - 必読マニュアル
- [Changelog](https://github.com/rustfs/rustfs/releases) - 変更点と修正履歴
- [Slack](https://join.slack.com/t/rustfs-community/shared_invite/zt-4m8x639ra-Kwby7yhTHnKI9XDqVkokdA) - RustFS コミュニティとチャット

## お問い合わせ

- **バグ報告**：[GitHub Issues](https://github.com/rustfs/rustfs/issues)
- **ビジネス**：[hello@rustfs.com](mailto:hello@rustfs.com)
- **採用**：[jobs@rustfs.com](mailto:jobs@rustfs.com)
- **Slack チャンネル**：[Slack](https://join.slack.com/t/rustfs-community/shared_invite/zt-4m8x639ra-Kwby7yhTHnKI9XDqVkokdA)
- **コントリビュート**：[CONTRIBUTING.md](CONTRIBUTING.md)

## コントリビューター

RustFS はコミュニティ主導のプロジェクトであり、あらゆる貢献に感謝しています。RustFS をより良くしてくれた素晴らしいメンバーは [Contributors](https://github.com/rustfs/rustfs/graphs/contributors) ページでご覧いただけます。

<a href="https://github.com/rustfs/rustfs/graphs/contributors">
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/rustfs/rustfs/star-history/contributors-dark.svg">
  <img src="https://raw.githubusercontent.com/rustfs/rustfs/star-history/contributors-light.svg" alt="RustFS コントリビューター">
</picture>
</a>

## Star 履歴

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/rustfs/rustfs/star-history/star-history-dark.svg">
  <img src="https://raw.githubusercontent.com/rustfs/rustfs/star-history/star-history-light.svg" alt="RustFS スター履歴チャート">
</picture>

## ライセンス

[Apache 2.0](https://opensource.org/licenses/Apache-2.0)

**RustFS** は RustFS, Inc. の商標です。その他の商標はすべて各所有者に帰属します。
