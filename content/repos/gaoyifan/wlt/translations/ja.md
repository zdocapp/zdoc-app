<!-- Keep these links. Translations will automatically update with the README. -->
[Deutsch](https://zdoc.app/de/gaoyifan/wlt) | 
[English](https://zdoc.app/en/gaoyifan/wlt) | 
[Español](https://zdoc.app/es/gaoyifan/wlt) | 
[français](https://zdoc.app/fr/gaoyifan/wlt) | 
[日本語](https://zdoc.app/ja/gaoyifan/wlt) | 
[한국어](https://zdoc.app/ko/gaoyifan/wlt) | 
[Português](https://zdoc.app/pt/gaoyifan/wlt) | 
[Русский](https://zdoc.app/ru/gaoyifan/wlt) | 
[中文](https://zdoc.app/zh/gaoyifan/wlt)

# ネットワーク通 (wlt)

wlt（ネットワーク通）は、Rust と Nftables をベースにした軽量なネットワーク出口マネージャーです。[wlt.ustc.edu.cn](http://wlt.ustc.edu.cn) をクローンして作成されました。

Web インターフェースまたは SSH ターミナルを通じて、自身のデバイス（IP アドレスベース）に特定のネットワーク出口（中国電信、中国聯通、CN2 など）を選択でき、アクセス期間（自動期限切れ）の設定もサポートしています。

## 特徴

*   **コントロールプレーンと DNS データプレーンの分離**：`wlt` が Web/SSH/persist のコントロールプレーンを担い、オプションの `wlt-dns` はバージョンと出口 mark のセマンティクスを共有する独立プロセスです。
*   **Nftables との深い統合**：nftables JSON API を通じて Nftables Map を直接操作し、外部データベースに依存せず単一データソースとして扱うことで、状態の完全な一貫性を保証します。
*   **Web UI 管理**：現在の IP、ホスト名、接続中の出口ステータスを表示するシンプルな Web UI。デュアルスタック（IPv4/IPv6）の分割カラム管理をサポートします。
*   **SSH ターミナル管理**：`ssh -p 2222 <host>` で認証なしに対話型メニューへ入ることができ、ブラウザのない環境に最適です。
*   **マルチ出口切り替え**：複数のネットワーク出口の設定に対応し、fwmark とポリシーベースルーティングを組み合わせてトラフィック制御を実現します。
*   **自動期限切れ**：Nftables ネイティブの timeout 機能を活用し、アクセス期間（1 時間、4 時間、無期限など）を設定でき、期限切れ時に自動でデフォルトへ戻ります。

![Screenshot](assets/screenshot.png)

## 📖 仕組みの説明：Linux ルーターと本プロジェクト

本プロジェクトは通常、ルーターとして機能する Linux サーバー上で動作します。主な動作原理は以下のとおりです：

1.  **fwmark (Firewall Mark)**：Linux カーネルはネットワークパケットに整数マーク（Mark）を付与できます。
2.  **Nftables Map**：本プログラムは Nftables Map（`src_ip : mark`）を管理します。パケットがルーターを通過すると、Nftables は送信元 IP に基づいて自動的にこの Map を検索し、レコードが存在すれば対応する Mark をパケットに付与します。
3.  **ポリシールーティング (Policy Routing)**：OS はパケット上の Mark に応じて異なるルーティングテーブルを選択します。
    *   例：Mark が `0x1` のパケットは中国電信ゲートウェイへ、Mark が `0x2` のパケットは中国移動ゲートウェイへ送られます。
4.  **自動期限切れ**：Nftables Map は要素にタイムアウト時間を設定できます。時間が経過するとカーネルが自動的にレコードを削除し、その IP のトラフィックには特定の Mark が付かなくなり、デフォルトルートへフォールバックします。

**本プロジェクトの役割はステップ 2 のみに限定されます**：ユーザーが Nftables Map 内のレコードを変更するための Web/SSH インターフェースを提供することです。ステップ 3 のポリシールーティングは各自で設定する必要があります。

## デプロイガイド (Docker)

本プロジェクトでは Docker Compose によるデプロイを推奨しています。

### 1. Nftables ルールの準備

マッピング関係を格納する Map が存在するよう、ホスト上にあらかじめ基本的な Nftables ルールを読み込んでおく必要があります。

`nft/demo.nft` を参照してください：
```nft
table inet wlt {
    map src2mark {
        type ipv4_addr : mark
        flags interval, timeout
    }
    
    chain prerouting {
        type filter hook prerouting priority mangle - 1; policy accept;
        # 核心逻辑：查询 Map 并设置 fwmark
        meta mark set ip saddr map @src2mark
    }
}
```

ルールを読み込む：
```bash
nft -f nft/demo.nft
```

### 2. 設定ファイル

サンプル設定をコピーして編集します：

```bash
cp config.example.toml config.toml
```

サービスは設定セクションに応じて有効化されます：`[web]` で Web ポータル、`[ssh]` で SSH TUI、`[persist]` で永続化が有効になり、すべて同一プロセスでホストされます：

```toml
time_limits = [1, 4, 8, 24, 0] # 0 代表永久

[web]
listen = "[::]:80"
# 可选 HTTPS（与 HTTP 提供相同路由）：
# [web.https]
# listen = "[::]:443"
# cert = "/etc/ssl/private/example/fullchain.pem"
# key = "/etc/ssl/private/example/privkey.pem"

[ssh]
listen = "[::]:2222"
host_key = "/data/ssh_host_key"   # 缺失时自动生成

[persist]
path = "/etc/nftables/wlt_src2mark.conf"
interval = 300

[[outlet_groups]]
title = "选择出口"
mask = 0xFF
[outlet_groups.outlets]
电信出口 = 0x1
移动出口 = 0x2

[[outlet_groups]]
title = "路由策略"
mask = 0xF00
[outlet_groups.outlets]
默认 = 0x0
覆盖CN路由 = 0x100
```

#### 追加設定ディレクトリ

`config.d/` に任意の数の `*.toml` 追加設定ファイルを配置できます。プログラムは最初に `config.toml` を読み込み、次にファイル名の辞書順でディープマージします。例：

```toml
# config.d/10-extra-outlets.toml
[[outlet_groups]]
title = "国内出口"
[outlet_groups.outlets]
"测试出口1" = 0xfd00
"测试出口2" = 0xfe00

[[outlet_groups]]
title = "海外出口"
[outlet_groups.outlets]
"测试出口1" = 0xfd
"测试出口2" = 0xfe
```

`outlet_groups` は `title` ごとにマージされ、グループ内の `outlets` は出口名ごとにマージされます。同名の値はファイル名順で後の設定によって上書きされます。その他の辞書は再帰的にマージされ、通常のリスト（`time_limits` など）は全体が上書きされます。`*.toml` 以外のファイルやサブディレクトリは無視されます。

#### IPv6 転送の無効化

IPv6 出口設定で `0xff00` と `0xff` を「IPv6 を無効化」として予約する場合、ホストは最終的な `fwmark 0xff` を拒否ルーティングテーブルに向ける必要があります。例えば IPv6 ポリシールーティングスクリプトに以下を追加します：

```iproute2
rule add pref 10 lookup 5255 fwmark 0xff/0xff
route replace unreachable default table 5255
```

現在の nftables の IPv6 マーキングロジックは、国内宛先アドレスに mark の上位バイト（`>> 8`）、海外宛先アドレスに mark の下位バイト（`& 0xff`）を使用します。そのためユーザーは国内 IPv6 のみ無効化、海外 IPv6 のみ無効化、または両グループとも「IPv6 を無効化」を選択できます。

#### 出口設定の永続化

`[persist]` を有効にすると、プログラムは `interval` 秒（デフォルト 5 分）ごとに `src2mark` を `path`（デフォルト `/etc/nftables/wlt_src2mark.conf`）へ保存し、内容が変化したときのみアトミックに書き込みます。Compose はすでにホストの `/etc/nftables/` をコンテナへマウントしています。

ホストの `/etc/nftables.conf` では、`inet wlt` テーブルと `src2mark` map の作成後にスナップショットを読み込む必要があります：

```nft
include "/etc/nftables/wlt_src2mark.conf"
```

期限付き要素は元の `timeout` と現在の残り `expires` を保存します。nftables やホストの再起動後、タイマーは最後に保存された残り時間から再開し、ホスト停止中は一時停止します。異常終了しても失われるのは最大で直近 5 分以内の設定変更のみです。

#### 設定詳細

| 設定項目 | デフォルト値 | 説明 |
| :--- | :--- | :--- |
| `web.listen` | `0.0.0.0:80` | Web サービスのリッスンアドレス（`[::]:80` でデュアルスタック） |
| `web.https.listen` | - | HTTPS リッスンアドレス（`cert` と `key` の両方が必要） |
| `ssh.listen` | `[::]:2222` | SSH TUI のリッスンアドレス |
| `ssh.host_key` | `ssh_host_key` | SSH host key パス。存在しない場合は自動生成（Ed25519） |
| `persist.path` | `/etc/nftables/wlt_src2mark.conf` | スナップショットファイルのパス |
| `persist.interval` | `300` | スナップショット間隔（秒） |
| `nftables.family` | `inet` | Nftables プロトコルファミリ (`inet`/`ip`/`ip6`) |
| `nftables.table` | `wlt` | Nftables テーブル名 |
| `nftables.map` | `src2mark` | IPv4 マッピングを格納する Map 名 |
| `nftables.map_v6` | `None` | IPv6 マッピングを格納する Map 名。設定すると IPv6 出口または「IPv6 を無効化」を選択可能 |
| `portal.v4_host` / `portal.v6_host` | `None` | デュアルスタック SPA 用のスプリットホライズンホスト名 |
| `portal.hosts."<host>".v4_host` / `v6_host` | `None` | SPA アクセス時のホスト名に応じてスプリットホライズン API ホストを上書き。一致しない場合は `portal.v4_host` / `portal.v6_host` にフォールバック |
| `portal.cors_domain` / `portal.cors_domains` | `None` / `[]` | API へのクロスオリジンアクセスを許可するドメイン（サブドメイン含む）。デフォルトでは CORS 無効 |
| `outlet_groups` | **(必須)** | `title`、`mask`、`outlets` を含む出口グループリスト |
| `outlet_groups[].cn_last` | `false` | `true` の場合、`CN ` で始まる名前の出口をそのグループリストの末尾に並べ替えます（表示順のみに影響し、mark は変更しません） |
| `time_limits` | **(必須)** | 選択可能な期間リスト（時間単位）、`0` は無期限 |

### 3. サービスの起動

```bash
docker compose up -d
```

⚠️ **注意**：
*   `network_mode: host` を必ず使用してください。そうしないとプログラムがユーザーの実 IP を取得できず、ホストの Nftables も操作できません。
*   コンテナには `NET_ADMIN` 権限が必要です。

## ローカル開発

```bash
cargo test          # 单元测试
cargo run -- --config config.toml
```

### wlt-dns

`wlt-dns` は Linux ルーター向けの split-forwarding DNS データプレーンです。設定内の各 LAN/WG/Nylon アドレスへ直接バインドし（DNAT を使わず）、クライアントアドレスに応じて WLT nftables map をリアルタイムで読み取り、パブリック DNS へ接続する前に対応する `SO_MARK` を設定します。ローカルドメインは dnsmasq やその他のリテラル IP バックエンドへ優先的にルーティングされ、ローカル検索に失敗した場合はパブリック解決を続行します。パブリックな A および AAAA クエリは IPv4 と IPv6 の両方のアップストリームエンドポイントを同時に使用し、A は IPv4 トランスポートの結果を優先、AAAA は IPv6 トランスポートの結果を優先し、優先トランスポートが失敗した場合は並列に問い合わせた他方のアドレスファミリの結果を使用します。その他のクエリタイプはクライアント接続のアドレスファミリに従います。コールドキャッシュ時、HTTPS/SVCB または AAAA クエリが非デフォルト出口グループにヒットしなかった場合は、同名の A レコードを追加問い合わせして出口を選択し、海外 CNAME による下流アドレスキャッシュの汚染を防ぎます。A クエリは逆に AAAA を問い合わせません。追加問い合わせは出口選択のみに使われ、元のクエリ応答には混入しません。
A/AAAA でヒットした非デフォルト出口グループはドメイン、クライアントアドレスファミリ、WLT 選択ごとにキャッシュされ、キャッシュ有効中はすべてのクエリタイプがそのグループに従います。キャッシュ時間は最低 `cache.learned_view_min_ttl_seconds`（デフォルト 600 秒）で、それより長い DNS TTL は保持されます。デフォルトグループはこのキャッシュに書き込まれず、未ヒットのクエリは引き続きデフォルトグループで解決されます。WLT と同様に、DNS の振り分けも `outlet_groups` で記述され、各グループは `title`、`mask`、`outlets`、`outlets_v6` を引き継ぎ、名前付きの `dns_server` を選択します。`[policy].family` は WLT の `[nftables].family` と同じ `inet`、`ip`、`ip6` の値を取り、単一ファミリのテーブルは対応するアドレスファミリの client map のみを設定します（デフォルトは `inet`）。ルーティング mark はグループ mask の最下位ビットで正規化されます。`wlt-dns --config-dir` は WLT の追加設定ディレクトリを直接読み込み、`outlet_groups` のみをインポートするため、Nylon などの動的出口で名前と mark のリストを二重管理する必要がありません。

グループ内の `overrides` では、選択された出口名の正規表現に応じて DNS サーバーを切り替えられます。ルールは設定順に照合され、最初に一致したものが適用されます。例えば「海外出口」グループ内で `CN ` で始まる出口だけ Aliyun を使わせる場合：

```toml
[[outlet_groups.overrides]]
outlet_regex = "^CN "
dns_server = "aliyun"
```

override はその出口グループが使用する DNS サーバーのみを置き換え、グループの mask、アドレス分類、デフォルトグループのセマンティクスは変更しません。`server.max_response_ttl` はクライアントに返すレコード TTL のみを制限し、内部キャッシュはアップストリーム元の TTL に従って期限切れになるため、出口切り替え後にクライアントが古い出口の解決結果を長く使い続けるのを防ぎます。

設定例は [`wlt-dns.example.toml`](wlt-dns.example.toml) を参照してください：

```bash
cargo run --bin wlt-dns -- --config wlt-dns.example.toml --config-dir config.d
```

Flake の `nixosModules.default` は互いに独立した `services.wlt` と `services.wltDns` を提供します。両プロセスでパッケージと追加設定ディレクトリを共有する必要がある場合は、明示的に同一ソースを設定してください：

```nix
{config, inputs, ...}: {
  imports = [inputs.wlt.nixosModules.default];

  services.wlt.configDirectory = "/var/lib/wlt/config.d";
  services.wltDns = {
    enable = true;
    package = config.services.wlt.package;
    configFile = ./wlt-dns.toml;
    configDirectory = config.services.wlt.configDirectory;
    # 仅在 nftables/RPDB 规则需要匹配固定 UID 时设置。
    uid = 398;
  };
}
```

本番環境では `CAP_NET_BIND_SERVICE`（ポート 53 での待ち受け）および `CAP_NET_ADMIN`（netfilter netlink の読み取りと `SO_MARK` の設定）が必要です。待ち受けアドレス、クライアント入口、1053 バックエンドの公開範囲はエッジファイアウォールで管理すべきであり、`wlt-dns` は ACL を重複実装しません。

## 永続化と注意事項

1.  **再起動による消失問題**：Nftables の Map データ（ユーザーの出口選択状態）はカーネルメモリに保存されます。**サーバーを再起動するとこれらの状態はリセットされ、全ユーザーがデフォルト出口に戻ります**。
    *   `[persist]` を有効にし、nftables 起動設定にスナップショットファイルを include することで再起動後も復元できます（上記参照）。
2.  **ルーティング設定**：Linux システムに対応する `ip rule` と `ip route` が設定されていることを必ず確認してください。
    *   例：`ip rule add fwmark 0x1 table 100`（テーブル 100 には中国電信経由のデフォルトルートが含まれます）

## ライセンス

MIT
