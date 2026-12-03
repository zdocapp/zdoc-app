banbot
=======

banbot 是一款高性能、易用、支持多交易对、多策略、多周期、多账户的事件驱动交易机器人。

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

### 主要特性
* Web UI：无需 IDE 即可编写策略、回测并部署。
* 高性能：数秒内完成 1 年 K 线数据的回测。
* 简单易用：编写一次，同时支持回测与实盘交易。
* 灵活：自由组合交易对、策略与时间周期。
* 事件驱动：无未来函数（no lookahead），更自由地实现您的交易想法。
* 可扩展：支持多个交易所账户同时交易。
* 超参数优化：支持 bayes/tpe/random/cmaes/ipop-cmaes/bipop-cmaes

### 支持的交易所
banbot 支持由 [banexg](https://github.com/banbox/banexg) 驱动的交易所：

| 图标                                                                                                            | id      | 名称              | 版本 | websocket | 
|-----------------------------------------------------------------------------------------------------------------|---------|-------------------|------|-----------|
| ![binance](https://user-images.githubusercontent.com/1294454/29604020-d5483cdc-87ee-11e7-94c7-d1a8d9169293.jpg) | binance | spot/usd-m/coin-m | *    | Y         |

### 快速开始
![image](https://docs.banbot.site/uidev.gif)
#### 1. 启动 timescaledb
```bash
docker network create mynet
docker run -d --name timescaledb --network mynet -p 127.0.0.1:5432:5432 \
  -v /opt/pgdata:/var/lib/postgresql/data \
  -e POSTGRES_PASSWORD=123 timescale/timescaledb:latest-pg17
```

#### 2. 启动 banbot
创建您的 `/root/config.yml`：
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

### 文档
请前往 [BanBot 网站](https://www.banbot.site/) 查看文档。

### 参与贡献
请遵循[如何贡献](/doc/contribute.md)。欢迎通过 [Discord](https://discord.com/invite/XXjA8ctqga) 聊天室联系我们，讨论开发、新功能与未来路线图。  
除非您明确另有声明，否则您有意提交以纳入您所创建的 banbot 工作区的任何贡献均将按 AGPLv3 许可，不附带任何其他条款或条件。

### 捐赠支持
如果 banbot 让您的工作更轻松，并希望帮助我们进一步完善它，或者希望加快新功能的开发进度，欢迎打赏支持我们。感谢每一份贡献！  

| 方式 | 地址                                       |
|------|--------------------------------------------|
| BTC  | bc1qah04suzc2amupds7uqgpukellktscuuyurgflt |
| ETH  | 0xedBF0e5ABD81e5F01c088f6B6991a623dB14D43b |

### 许可证
本项目采用 GNU AGPLv3 许可证与商业许可证双许可。免费使用与修改代码可使用 AGPLv3 许可证；如需不同条款的商业授权，请联系我。
