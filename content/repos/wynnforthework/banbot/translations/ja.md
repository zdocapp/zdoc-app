banbot
=======

banbot は、マルチシンボル・マルチ戦略・マルチ時間足・マルチアカウントに対応した、高性能で使いやすいイベント駆動型トレーディングボットです。

[![AGPLv3 licensed][agpl-badge]][agpl-url]
[![Discord chat][discord-badge]][discord-url]
[![Ask DeepWiki](https://deepwiki.com/badge.svg)](https://deepwiki.com/banbox/banbot)

[agpl-badge]: https://img.shields.io/badge/license-AGPL--v3-green.svg
[agpl-url]: https://github.com/banbox/banbot/blob/develop/LICENSE
[discord-badge]: https://img.shields.io/discord/1289838115325743155.svg?logo=discord&style=flat-square
[discord-url]: https://discord.com/invite/XXjA8ctqga


<div align="center">
  <!-- Keep these links. Translations will automatically update with the README. -->
  <a href="https://www.readme-i18n.com/de/wynnforthework/banbot">Deutsch</a> | 
  <a href="https://www.readme-i18n.com/es/wynnforthework/banbot">Español</a> | 
  <a href="https://www.readme-i18n.com/fr/wynnforthework/banbot">français</a> | 
  <a href="https://www.readme-i18n.com/ja/wynnforthework/banbot">日本語</a> | 
  <a href="https://www.readme-i18n.com/ko/wynnforthework/banbot">한국어</a> | 
  <a href="https://www.readme-i18n.com/pt/wynnforthework/banbot">Português</a> | 
  <a href="https://www.readme-i18n.com/ru/wynnforthework/banbot">Русский</a> | 
  <a href="https://www.readme-i18n.com/zh/wynnforthework/banbot">中文</a>
</div>

---

### 主な機能
* Web UI：IDE なしで戦略の作成、バックテスト、デプロイが可能です。
* 高性能：1年分のローソク足（klines）のバックテストを数秒で実行します。
* 使いやすさ：一度記述するだけで、バックテストと実取引の両方に対応します。
* 柔軟性：シンボル、戦略、時間足を自由に組み合わせられます。
* イベント駆動：先読み（lookahead）がなく、トレードアイデアをより自由に実装できます。
* スケーラブル：複数の取引所アカウントで同時に取引できます。
* ハイパーパラメータ最適化：bayes/tpe/random/cmaes/ipop-cmaes/bipop-cmaes をサポートしています。

### 対応取引所
banbot は [banexg](https://github.com/banbox/banexg) を基盤とした取引所に対応しています：

| ロゴ                                                                                                            | ID      | 名称              | ver | websocket | 
|-----------------------------------------------------------------------------------------------------------------|---------|-------------------|-----|-----------|
| ![binance](https://user-images.githubusercontent.com/1294454/29604020-d5483cdc-87ee-11e7-94c7-d1a8d9169293.jpg) | binance | spot/usd-m/coin-m | *   | Y         |

### クイックスタート
![image](https://docs.banbot.site/uidev.gif)
#### 1. timescaledb の起動
```bash
docker network create mynet
docker run -d --name timescaledb --network mynet -p 127.0.0.1:5432:5432 \
  -v /opt/pgdata:/var/lib/postgresql/data \
  -e POSTGRES_PASSWORD=123 timescale/timescaledb:latest-pg17
```

#### 2. banbot の起動
`/root/config.yml` を作成します：
```yaml
accounts:
  user1:  # you can change this
    binance:
      prod:
        api_key: your_api_key_here
        api_secret: your_secret_here
database:
  url: postgresql://postgres:123@[timescaledb]:5432/ban
```
```bash
docker run -d --name banbot -p 8000:8000 --network mynet -v /root:/root banbot/banbot:latest -config /root/config.yml
```

### ドキュメント
ドキュメントは [BanBot ウェブサイト](https://www.banbot.site/) をご覧ください。

### コントリビュート
[コントリビュート方法](/doc/contribute.md) に従ってください。開発、新機能、今後のロードマップについての議論は、[Discord](https://discord.com/invite/XXjA8ctqga) チャットからお気軽にご連絡ください。  
明示的に別段の記載をしない限り、ご自身で作成した banbot ワークスペースに含めるために意図的に提出されたすべてのコントリビューションは、追加の条件なしに AGPLv3 の下でライセンスされます。

### 寄付
banbot がお役に立ち、さらなる改善や新機能の開発スピードアップを支援していただける場合は、ぜひチップでご支援ください。すべての貢献に感謝いたします！  

| 方法 | アドレス                                   |
|------|--------------------------------------------|
| BTC  | bc1qah04suzc2amupds7uqgpukellktscuuyurgflt |
| ETH  | 0xedBF0e5ABD81e5F01c088f6B6991a623dB14D43b |

### ライセンス
本プロジェクトは GNU AGPLv3 ライセンスと商用ライセンスのデュアルライセンスです。無料利用およびコードの改変には AGPLv3 ライセンスをご利用いただけます。異なる条件の商用ライセンスが必要な場合は、お問い合わせください。
