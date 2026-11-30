<!-- Keep these links. Translations will automatically update with the README. -->
[中文](https://zdoc.app/zh/gaoyifan/china-operator-ip) | 
[Deutsch](https://zdoc.app/de/gaoyifan/china-operator-ip) | 
[English](https://zdoc.app/en/gaoyifan/china-operator-ip) | 
[Español](https://zdoc.app/es/gaoyifan/china-operator-ip) | 
[français](https://zdoc.app/fr/gaoyifan/china-operator-ip) | 
[日本語](https://zdoc.app/ja/gaoyifan/china-operator-ip) | 
[한국어](https://zdoc.app/ko/gaoyifan/china-operator-ip) | 
[Português](https://zdoc.app/pt/gaoyifan/china-operator-ip) | 
[Русский](https://zdoc.app/ru/gaoyifan/china-operator-ip)

# 中国通信事業者別 IP アドレスデータベース

中国のネットワーク事業者ごとに分類された IP アドレスデータベースです。

## このプロジェクトを作った理由

中国における BGP/ASN データの分析と活用の分野では、現在主に [ipip.net](https://www.ipip.net) などの商用サービスが利用されており、事業者別 IP データベースの精度も高い水準にあります。

インターネットの継続的な発展に伴い、Border Gateway Protocol（BGP）は大規模なルーティングデータを処理する上で不可欠な基盤プロトコルの 1 つとなりました。BGP を通じて新しい IP アドレス（またはプレフィックス）が世界中のインターネットへ広報され、他の自律システム（AS）によって学習・到達できるようになります。そのため、BGP データは帰属分析や事業者別 IP 分類のための貴重なデータ基盤となります。

しかし、現在中国国内のほとんどの IP データベースはデータソースとして [WHOIS データベース](https://ftp.apnic.net/apnic/whois/apnic.db.inetnum.gz) に依存しています。WHOIS は IP の登録組織を示すことはできますが、実際の利用状況までは反映されないため、事業者が直接広報していない一部の IP アドレスが正確に分類されない原因となります。ipip.net のように早くから BGP データと ASN データを組み合わせて分析してきた企業は、豊富で精度の高いデータサービスを提供できますが、その高品質なデータの一部は有料です。

私は他のプロジェクトで BGP データを利用した経験があったため、オープンソースの理念に基づいて関連コードを整理・公開し、本プロジェクトを作成しました。本 IP データベースはさまざまな用途に柔軟に活用でき、たとえば [@ustclug](https://github.com/ustclug) では権威 DNS サーバーにおけるスプリットビュー名前解決に利用されたり、事業者別のアウトバウンド経路制御の参考として使われたりしています。

個人の時間と労力には限りがあるため、本プロジェクトの IP カバレッジを商用サービスと同等にするのは難しく、特に一部のバックボーンノードに関連するアドレスでは漏れが生じる可能性がありますが、一般的な多くのユーザーにとっては大きな影響はありません。

ご提案や問題がありましたら、[issue](https://github.com/gaoyifan/china-operator-ip/issues) からお気軽にフィードバックをお寄せください。

## 収録されている事業者

* 中国電信（chinanet）
* 中国移動（cmcc）
* 中国聯通（unicom）
* ~~中国鉄通（tietong）~~<非推奨>
* 教育網（cernet）
* 科技網（cstnet）
* 鵬博士（drpeng）<実験段階>
* Google 中国（googlecn）<実験段階>

*P.S. 中国移動と中国鉄通が合併したため、鉄通セットは廃止されました。詳細は [issue #10](https://github.com/gaoyifan/china-operator-ip/issues/10) をご覧ください。*

*P.S. 鵬博士グループ（鵬博士データ、北京電信通、長城ブロードバンド、ブロードバンド通を含む）の IP アドレスは、すべてが独立した AS から広報されているわけではなく、現在も大部分のアドレスが中国電信、中国聯通、科技網によって代理広報されています。そのため、[リスト](https://github.com/gaoyifan/china-operator-ip/blob/ip-lists/drpeng.txt) に含まれるアドレスは鵬博士が所有する IP アドレスの一部のみであり、これらの IP は中国電信と中国聯通の 2 つのアップストリーム出口を同時に持っています。詳細は [issue #2](https://github.com/gaoyifan/china-operator-ip/issues/2) をご覧ください。*

*P.S. `china` は BGP データに基づいて生成され、DNS のトラフィック振り分けに利用できます。`china-rir` はこれに加えて、RIR に中国として登録されているものの BGP 広報が観測されていないアドレスを補完したものです。RIR の割り当てデータのみに基づいて生成された中国アドレスセットが必要な場合は、[chnroutes2](https://github.com/misakaio/chnroutes2) プロジェクトを参照してください。*

事業者リストは BGP パスに基づいて分類されます。origin から上流へ向かって共通パスサフィックスを確認し、最も近い既知の事業者に到達した時点で停止します。そのため、中国電信を経由してトランジットされる教育網のアドレスは引き続き教育網に分類され、下流ネットワークも共通の上流事業者に帰属させることができます。同じプレフィックスが複数の origin ASN から広報されている場合、複数のリストに含まれることがあり、リスト間の厳密な相互排他性は保証されません。詳細なルールは [分類アルゴリズム](docs/algorithm.md#processing-steps) を参照してください。

## データの取得方法

### 方法 1：事前生成された結果を使用する

IP リスト（CIDR 形式）はリポジトリの [ip-lists ブランチ](https://github.com/gaoyifan/china-operator-ip/tree/ip-lists) に保存されており、GitHub Actions によって毎日自動更新されます。

```sh
git clone -b ip-lists https://github.com/gaoyifan/china-operator-ip.git
```

以下のサイトからも取得できます：

| 事業者 | [EdgeOne Pages](https://china-operator-ip.yfgao.com) | [GitHub Pages](https://gaoyifan.github.io/china-operator-ip) |
|---|---|---|
| 中国（BGP のみ） | [IPv4](https://china-operator-ip.yfgao.com/china.txt) \| [IPv6](https://china-operator-ip.yfgao.com/china6.txt) \| [IPv4+IPv6](https://china-operator-ip.yfgao.com/china46.txt) | [IPv4](https://gaoyifan.github.io/china-operator-ip/china.txt) \| [IPv6](https://gaoyifan.github.io/china-operator-ip/china6.txt) \| [IPv4+IPv6](https://gaoyifan.github.io/china-operator-ip/china46.txt) |
| 中国（BGP + RIR 登録フォールバック） | [IPv4](https://china-operator-ip.yfgao.com/china-rir.txt) \| [IPv6](https://china-operator-ip.yfgao.com/china-rir6.txt) \| [IPv4+IPv6](https://china-operator-ip.yfgao.com/china-rir46.txt) | [IPv4](https://gaoyifan.github.io/china-operator-ip/china-rir.txt) \| [IPv6](https://gaoyifan.github.io/china-operator-ip/china-rir6.txt) \| [IPv4+IPv6](https://gaoyifan.github.io/china-operator-ip/china-rir46.txt) |
| 中国電信 | [IPv4](https://china-operator-ip.yfgao.com/chinanet.txt) \| [IPv6](https://china-operator-ip.yfgao.com/chinanet6.txt) \| [IPv4+IPv6](https://china-operator-ip.yfgao.com/chinanet46.txt) | [IPv4](https://gaoyifan.github.io/china-operator-ip/chinanet.txt) \| [IPv6](https://gaoyifan.github.io/china-operator-ip/chinanet6.txt) \| [IPv4+IPv6](https://gaoyifan.github.io/china-operator-ip/chinanet46.txt) |
| 中国移動 | [IPv4](https://china-operator-ip.yfgao.com/cmcc.txt) \| [IPv6](https://china-operator-ip.yfgao.com/cmcc6.txt) \| [IPv4+IPv6](https://china-operator-ip.yfgao.com/cmcc46.txt) | [IPv4](https://gaoyifan.github.io/china-operator-ip/cmcc.txt) \| [IPv6](https://gaoyifan.github.io/china-operator-ip/cmcc6.txt) \| [IPv4+IPv6](https://gaoyifan.github.io/china-operator-ip/cmcc46.txt) |
| 中国聯通 | [IPv4](https://china-operator-ip.yfgao.com/unicom.txt) \| [IPv6](https://china-operator-ip.yfgao.com/unicom6.txt) \| [IPv4+IPv6](https://china-operator-ip.yfgao.com/unicom46.txt) | [IPv4](https://gaoyifan.github.io/china-operator-ip/unicom.txt) \| [IPv6](https://gaoyifan.github.io/china-operator-ip/unicom6.txt) \| [IPv4+IPv6](https://gaoyifan.github.io/china-operator-ip/unicom46.txt) |
| 教育網 | [IPv4](https://china-operator-ip.yfgao.com/cernet.txt) \| [IPv6](https://china-operator-ip.yfgao.com/cernet6.txt) \| [IPv4+IPv6](https://china-operator-ip.yfgao.com/cernet46.txt) | [IPv4](https://gaoyifan.github.io/china-operator-ip/cernet.txt) \| [IPv6](https://gaoyifan.github.io/china-operator-ip/cernet6.txt) \| [IPv4+IPv6](https://gaoyifan.github.io/china-operator-ip/cernet46.txt) |
| 科技網 | [IPv4](https://china-operator-ip.yfgao.com/cstnet.txt) \| [IPv6](https://china-operator-ip.yfgao.com/cstnet6.txt) \| [IPv4+IPv6](https://china-operator-ip.yfgao.com/cstnet46.txt) | [IPv4](https://gaoyifan.github.io/china-operator-ip/cstnet.txt) \| [IPv6](https://gaoyifan.github.io/china-operator-ip/cstnet6.txt) \| [IPv4+IPv6](https://gaoyifan.github.io/china-operator-ip/cstnet46.txt) |
| 鵬博士 | [IPv4](https://china-operator-ip.yfgao.com/drpeng.txt) \| [IPv6](https://china-operator-ip.yfgao.com/drpeng6.txt) \| [IPv4+IPv6](https://china-operator-ip.yfgao.com/drpeng46.txt) | [IPv4](https://gaoyifan.github.io/china-operator-ip/drpeng.txt) \| [IPv6](https://gaoyifan.github.io/china-operator-ip/drpeng6.txt) \| [IPv4+IPv6](https://gaoyifan.github.io/china-operator-ip/drpeng46.txt) |
| Google 中国 | [IPv4](https://china-operator-ip.yfgao.com/googlecn.txt) \| [IPv6](https://china-operator-ip.yfgao.com/googlecn6.txt) \| [IPv4+IPv6](https://china-operator-ip.yfgao.com/googlecn46.txt) | [IPv4](https://gaoyifan.github.io/china-operator-ip/googlecn.txt) \| [IPv6](https://gaoyifan.github.io/china-operator-ip/googlecn6.txt) \| [IPv4+IPv6](https://gaoyifan.github.io/china-operator-ip/googlecn46.txt) |
| 統計 | [stat](https://china-operator-ip.yfgao.com/stat) | [stat](https://gaoyifan.github.io/china-operator-ip/stat) |

ミラーの説明：
* **EdgeOne Pages**：中国本土内の完全ミラー
* **GitHub Pages**：海外の完全ミラー

### 方法 2：BGP データから生成する

#### 依存関係のインストール

* [just](https://github.com/casey/just?tab=readme-ov-file#installation)
* [Rust Toolchain](https://www.rust-lang.org/tools/install)
* [bgpkit-broker](https://github.com/bgpkit/bgpkit-broker) (`cargo install bgpkit-broker@0.7.0`)
* [aria2](https://github.com/aria2/aria2)
* [Ruby](https://www.ruby-lang.org)

#### IP リストの生成

```shell
just
```

注：`just --list` を実行すると利用可能なすべてのコマンドを確認できます。

`china` セットでは、`operators.yaml` の `trusted_transit_operators` が信頼できる国内事業者を定義しています。現在、中国電信、中国移動、中国聯通、科技網、教育網が含まれています。教育網は完全な `cernet` 名一致セットを使用しており、その中にすでに AS4538 と AS23910 が含まれているため、バックボーン ASN を別途設定する必要はありません。

生成時には、各 `AS_PATH` の origin 側から上流に向かって連続する CN サフィックスを確認します。各 origin ASN について、観測されたパスのうち少なくとも 1 つの連続 CN サフィックスに信頼できる事業者 ASN が含まれていれば、その ASN が広報するプレフィックスは `china` セットに追加されます。最初の非 CN または国不明の ASN に出会った時点で即座に停止し、海外トランジットを越えて国内事業者を探すことはできません。

`exclude_asn` は、信頼できる国内パスを持ちつつ既知の海外アドレスブロックを広報している AS142111 と AS45102 を除外します。

`just gen china` は BGP 分類のみを含むリストを生成します。`just gen china-rir` はさらに AFRINIC、APNIC、ARIN、LACNIC、RIPE NCC の extended delegated statistics を読み込み、中国の組織に登録されており、かつすべての RIB で具体的な広報が観測されていない IPv4/IPv6 アドレスを補完します。いずれかの ASN がその中のアドレスを広報していることが観測された場合、そのアドレスは BGP ルールに従って分類されます。正規化された登録入力は `result/.china-rir.registered.txt` に保存されます。詳細は [Issue #45 実装説明](docs/issue-45-fallback-prefixes.md) をご覧ください。

生成された信頼できる ASN セットは次のコマンドで確認できます：

```shell
just trusted_transit_asn china
```

BGP 分類プログラムの Rust ソースコードはリポジトリ最上位の `src/` にあり、`just dependency` を実行すると現在のリポジトリでビルドされます。ローカルの `rib-*` スナップショットを直接読み込み、生成ルールと同じコミットおよび CI で同期して変更・検証されます。

## コミュニティ関連プロジェクト

- [Loyalsoldier/geoip](https://github.com/Loyalsoldier/geoip): Nginx、V2Ray、Clash、Surge、sing-box などのソフトウェア向けにカスタマイズ可能な各種フォーマットの GeoIP ファイルおよびルールセット
- [OneOhCloud/One-GeoIP](https://github.com/OneOhCloud/one-geoip): sing-box 向けルールセット
- [fcshark-org/route-list](https://github.com/fcshark-org/route-list): dnsmasq 向けルールセット
- [zxlhhyccc/smartdns-list-scripts](https://github.com/zxlhhyccc/smartdns-list-scripts): smartdns 用ルールセット

## 謝辞

* [設計アイデア](https://github.com/ustclug/discussions/issues/79#issuecomment-267958775) を提案してくださった [boj](https://ring0.me) 先輩に感謝します
* [bgpkit](https://bgpkit.com)
* [University of Oregon Route Views Archive Project](http://archive.routeviews.org)
* [GitHub Action](https://github.com/features/actions)
* [Tencent EdgeOne](https://edgeone.ai/zh?from=github)

## ライセンス

[MIT License](LICENSE)
