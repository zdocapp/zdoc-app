banbot
=======

banbot — это высокопроизводительный, простой в использовании событийно-ориентированный торговый робот с поддержкой множества символов, стратегий, таймфреймов и аккаунтов.

[![Лицензия AGPLv3][agpl-badge]][agpl-url]
[![Чат Discord][discord-badge]][discord-url]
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

### Основные возможности
* веб-интерфейс: написание стратегий, бэктестинг и развёртывание без IDE.
* высокая производительность: бэктест свечей (klines) за 1 год за считанные секунды.
* простота использования: напишите один раз, поддерживается как бэктестинг, так и реальная торговля.
* гибкость: свободное комбинирование символов, стратегий и таймфреймов.
* событийно-ориентированная архитектура: без заглядывания в будущее (no lookahead), больше свободы для реализации ваших торговых идей.
* масштабируемость: одновременная торговля на нескольких биржевых аккаунтах.
* оптимизация гиперпараметров: поддержка bayes/tpe/random/cmaes/ipop-cmaes/bipop-cmaes

### Поддерживаемые биржи
banbot поддерживает биржи на базе [banexg](https://github.com/banbox/banexg):

| логотип                                                                                                         | id      | название          | ver | websocket | 
|-----------------------------------------------------------------------------------------------------------------|---------|-------------------|-----|-----------|
| ![binance](https://user-images.githubusercontent.com/1294454/29604020-d5483cdc-87ee-11e7-94c7-d1a8d9169293.jpg) | binance | spot/usd-m/coin-m | *   | Y         |

### Быстрый старт
![image](https://docs.banbot.site/uidev.gif)
#### 1. запуск timescaledb
```bash
docker network create mynet
docker run -d --name timescaledb --network mynet -p 127.0.0.1:5432:5432 \
  -v /opt/pgdata:/var/lib/postgresql/data \
  -e POSTGRES_PASSWORD=123 timescale/timescaledb:latest-pg17
```

#### 2. запуск banbot
Создайте ваш `/root/config.yml`:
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

### Документация
Документация доступна на [сайте BanBot](https://www.banbot.site/).

### Участие в разработке
Следуйте руководству [Как внести вклад](/doc/contribute.md). Не стесняйтесь обращаться в чат [Discord](https://discord.com/invite/XXjA8ctqga), чтобы обсудить разработку, новые функции и дальнейшую дорожную карту.  
Если вы явно не указали иное, любые материалы, намеренно отправленные вами для включения в созданное вами рабочее пространство banbot, лицензируются под AGPLv3 без каких-либо дополнительных условий.

### Пожертвования
Если banbot упростил вам жизнь и вы хотите помочь нам развивать его дальше или ускорить разработку новых функций, поддержите нас донатом. Мы ценим любой вклад!  

| МЕТОД | АДРЕС                                      |
|-------|--------------------------------------------|
| BTC   | bc1qah04suzc2amupds7uqgpukellktscuuyurgflt |
| ETH   | 0xedBF0e5ABD81e5F01c088f6B6991a623dB14D43b |

### ЛИЦЕНЗИЯ
Этот проект распространяется под двойной лицензией: GNU AGPLv3 и коммерческой лицензией. Для бесплатного использования и модификации кода вы можете использовать лицензию AGPLv3. Если вам требуется коммерческая лицензия на иных условиях, свяжитесь со мной.
