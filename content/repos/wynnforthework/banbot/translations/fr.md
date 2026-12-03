banbot
=======

banbot est un robot de trading événementiel haute performance, facile à utiliser, multi-symboles, multi-stratégies, multi-périodes et multi-comptes.

[![Sous licence AGPLv3][agpl-badge]][agpl-url]
[![Discussion Discord][discord-badge]][discord-url]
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

### Fonctionnalités principales
* Interface web : rédigez des stratégies, effectuez des backtests et déployez sans IDE.
* Haute performance : backtestez 1 an de chandeliers (klines) en quelques secondes.
* Facile à utiliser : écrivez une fois, prend en charge aussi bien le backtesting que le trading réel.
* Flexible : combinaison libre de symboles, stratégies et unités de temps.
* Événementiel : sans biais d'anticipation (no lookahead), plus de liberté pour mettre en œuvre vos idées de trading.
* Évolutif : tradez simultanément sur plusieurs comptes d'exchanges.
* Optimisation d'hyperparamètres : prend en charge bayes/tpe/random/cmaes/ipop-cmaes/bipop-cmaes

### Exchanges pris en charge
banbot prend en charge les exchanges propulsés par [banexg](https://github.com/banbox/banexg) :

| logo                                                                                                            | id      | nom               | ver | websocket | 
|-----------------------------------------------------------------------------------------------------------------|---------|-------------------|-----|-----------|
| ![binance](https://user-images.githubusercontent.com/1294454/29604020-d5483cdc-87ee-11e7-94c7-d1a8d9169293.jpg) | binance | spot/usd-m/coin-m | *   | Y         |

### Démarrage rapide
![image](https://docs.banbot.site/uidev.gif)
#### 1. démarrer timescaledb
```bash
docker network create mynet
docker run -d --name timescaledb --network mynet -p 127.0.0.1:5432:5432 \
  -v /opt/pgdata:/var/lib/postgresql/data \
  -e POSTGRES_PASSWORD=123 timescale/timescaledb:latest-pg17
```

#### 2. démarrer banbot
Créez votre fichier `/root/config.yml` :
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

### Documentation
Veuillez consulter le [site web de BanBot](https://www.banbot.site/) pour accéder à la documentation.

### Contribuer
Suivez le guide [Comment contribuer](/doc/contribute.md). N'hésitez pas à nous contacter via le chat [Discord](https://discord.com/invite/XXjA8ctqga) pour discuter du développement, des nouvelles fonctionnalités et de la feuille de route future.  
Sauf mention contraire explicite de votre part, toute contribution soumise intentionnellement pour inclusion dans un espace de travail banbot que vous créez sera placée sous licence AGPLv3, sans aucune autre condition.

### Faire un don
Si banbot vous a facilité la vie et que vous souhaitez nous aider à l'améliorer davantage, ou accélérer le développement de nouvelles fonctionnalités, soutenez-nous avec un pourboire. Nous apprécions toutes les contributions !  

| MÉTHODE | ADRESSE                                    |
|---------|--------------------------------------------|
| BTC     | bc1qah04suzc2amupds7uqgpukellktscuuyurgflt |
| ETH     | 0xedBF0e5ABD81e5F01c088f6B6991a623dB14D43b |

### LICENCE
Ce projet est placé sous double licence : la licence GNU AGPLv3 et une licence commerciale. Pour une utilisation gratuite et des modifications du code, vous pouvez utiliser la licence AGPLv3. Si vous avez besoin d'une licence commerciale avec des conditions différentes, veuillez me contacter.
