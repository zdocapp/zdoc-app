<!--lint disable no-literal-urls-->
<div align="center">
    <img src="./logo.svg" width="200px"/>
</div>
<br/>
<div align="center">
    <strong>❤️ Rust で実装された TURN サーバー</strong>
    <p>この TURN サーバーは、VoIP メディアトラフィック向けの NAT トラバーサルサーバー兼ゲートウェイです。</p>
</div>
<div align="center">
    <img src="https://img.shields.io/github/actions/workflow/status/mycrl/turn-rs/tests.yml?branch=main&style=flat-square"/>
    <img src="https://img.shields.io/crates/v/turn-server?style=flat-square"/>
    <img src="https://img.shields.io/docsrs/turn-server?style=flat-square"/>
    <img src="https://img.shields.io/github/license/mycrl/turn-rs?style=flat-square"/>
    <img src="https://img.shields.io/github/issues/mycrl/turn-rs?style=flat-square"/>
    <img src="https://img.shields.io/github/stars/mycrl/turn-rs?style=flat-square"/>
</div>
<div align="center">
    <a href="https://zdoc.app/de/mycrl/turn-rs">Deutsch</a> | 
    <a href="https://zdoc.app/es/mycrl/turn-rs">Español</a> | 
    <a href="https://zdoc.app/fr/mycrl/turn-rs">français</a> | 
    <a href="https://zdoc.app/ja/mycrl/turn-rs">日本語</a> | 
    <a href="https://zdoc.app/ko/mycrl/turn-rs">한국어</a> | 
    <a href="https://zdoc.app/pt/mycrl/turn-rs">Português</a> | 
    <a href="https://zdoc.app/ru/mycrl/turn-rs">Русский</a> | 
    <a href="https://zdoc.app/zh/mycrl/turn-rs">中文</a>
</div>

---

純粋な Rust で実装されたフォワーディングサーバーは、Rust のメモリ安全性と並行処理の安全性を活かし、単一スレッドで毎秒 4,000 万件のチャネルデータ転送メッセージと 60 万件の割り当てリクエストを処理します（ネットワークスタックのオーバーヘッドを除く）。転送遅延は 35 マイクロ秒未満に保たれます（A 地点と B 地点間のローカルネットワークにおける完全な送受信遅延に相当）。本プロジェクトはコア機能を重視しており、最小限の設定で使用でき、すぐに使える実用性を備えています。

非常に軽量な実装であり、基本機能だけを起動すれば turn-rs はデータを高速に転送します。また、バースト的な負荷に対応するため随所で事前割り当てメモリを使用しており、全体的に優れたパフォーマンスを発揮します（私の Raspberry Pi 4 でも非常に高速な転送性能を発揮し、多数のクライアントが接続した場合でも良好に動作します）。

WebRTC 業務向けに純粋な TURN サーバーだけが必要で、優れた転送性能を求めているのであれば、本プロジェクトは期待に応えます。

## coturn との違いは？

まず最初に、私は coturn に対して深い敬意と尊敬を抱いています。coturn ははるかに成熟した実装であり、幅広い機能を非常に包括的にサポートしています。

しかし、turn-rs は単なる重複実装ではなく、盲目的な「RIIR」でもありません。現在 TURN サーバーの最大の利用シーンは WebRTC であり、WebRTC 業務においては多くの機能が必ずしも必要ではないため、シンプルかつ高速に保つことが最善の選択です。

## 目次

詳細についてはドキュメントを直接お読みください：[AGENTS.md](./AGENTS.md)

-   [機能](#features)
-   [使い方](#usage)
    -   [Docker](#docker)
    -   [Linux サービス](#linux-service)
-   [ビルド](#building)
-   [ドキュメント](./docs)
    -   [インストール](./docs/install.md)
    -   [ビルド](./docs/build.md)
    -   [サーバーの起動](./docs/start-the-server.md)
    -   [設定](./docs/configure.md)
    -   [API](./sdk/protos/server.proto)

## 機能

-   長期認証情報（Long-term credential）メカニズムのみを使用します。
-   設定ファイル内で静的認証リストを使用できます。
-   常に仮想ポートのみが割り当てられ、実際のシステムポートは占有されません。
-   トランスポート層は TCP および UDP プロトコルに対応し、複数のネットワークカードやインターフェースのバインドをサポートします。
-   gRPC API を使用することで、TURN サーバーから外部サービスへイベントを能動的に通知でき、外部サービスからも TURN サーバーを能動的に制御してセッションを管理できます。

#### RFC

-   [RFC 3489](https://datatracker.ietf.org/doc/html/rfc3489) - 「クラシック」STUN、Binding リクエストのみ対応
-   [RFC 8489](https://datatracker.ietf.org/doc/html/rfc8489) - 現行 STUN（MESSAGE-INTEGRITY-SHA256 およびパスワードアルゴリズムネゴシエーションを含む）
-   [RFC 5389](https://datatracker.ietf.org/doc/html/rfc5389) - ベースとなる「新しい」STUN 仕様（RFC 8489 により廃止）
-   [RFC 5769](https://datatracker.ietf.org/doc/html/rfc5769) - STUN プロトコルテスト用テストベクター
-   [RFC 8656](https://datatracker.ietf.org/doc/html/rfc8656) - 現行 TURN：ピア IP ごとのパーミッション、チャネルおよびパーミッションの有効期間、nonce およびエラー処理
-   [RFC 5766](https://datatracker.ietf.org/doc/html/rfc5766) - ベースとなる TURN 仕様（RFC 8656 により廃止）
-   [RFC 6156](https://datatracker.ietf.org/doc/html/rfc6156) - TURN 用 IPv6 拡張
-   [TURN REST API](http://tools.ietf.org/html/draft-uberti-behave-turn-rest-00)

TCP リレー割り当て（[RFC 6062](https://datatracker.ietf.org/doc/html/rfc6062)）には対応していません。リレーは仮想的であり、このサーバーの TURN クライアント同士を接続します。なお、TURN クライアントは TCP または TLS 経由でサーバーに接続することは引き続き可能です。

## 使い方

まず、[github release](https://github.com/mycrl/turn-rs/releases) からコンパイル済みバイナリを取得します。

設定ファイルを指定して起動します：

```bash
turn-server --config=/etc/turn-server/config.toml
```

詳細はサンプル設定ファイルをご確認ください：[turn-server.toml](./turn-server.toml)

#### Docker

```bash
docker pull ghcr.io/mycrl/turn-server
```

カスタム設定ファイルは `-v` を通じてイメージ内の `/etc/turn-server/config.toml` パスを上書きします。

#### Linux サービス

```
./install-service.sh
```

これによりプロジェクトがコンパイルされ、サービスがインストールおよび起動されます。

## ビルド

#### 前提条件

Rust ツールチェーンをインストールする必要があります（すでにインストール済みの場合はスキップできます）。[Rust をインストール](https://www.rust-lang.org/tools/install) 後、ソースコードを取得します：

```bash
git clone https://github.com/mycrl/turn-rs
```

#### ワークスペースのビルド

ワークスペース全体をリリースモードでコンパイルします：

```bash
cd turn-rs
cargo build --release
```

#### 機能（Features）

特定の機能が不要な場合は、必要な機能のみを有効にすることでパッケージサイズを削減できます。

-   `udp` - UDP トランスポート層のサポートを有効にします。
-   `tcp` - TCP トランスポート層のサポートを有効にします。
-   `ssl` - TLS 暗号化のサポートを有効にします。
-   `api` - gRPC API サーバー機能を有効にします。
-   `prometheus` - Prometheus のサポートを有効にします。

> [!NOTE]
> データプレーンにおいて、TCP インターフェースで `server.interfaces.ssl` を有効にすると TLS に切り替わります。UDP トランスポートは ssl をサポートしていません。

すべての機能はデフォルトで有効になっています。

```bash
cargo build --release
```

コンパイル完了後、バイナリファイルは `"target/release"` ディレクトリに生成されます。

## ライセンス

[MIT](./LICENSE)
Copyright (c) 2022 Mycrl.
