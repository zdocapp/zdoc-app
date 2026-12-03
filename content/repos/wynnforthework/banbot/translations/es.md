banbot
=======

banbot es un robot de trading de alto rendimiento, fácil de usar y basado en eventos, compatible con múltiples símbolos, múltiples estrategias, múltiples temporalidades y múltiples cuentas.

[![Licencia AGPLv3][agpl-badge]][agpl-url]
[![Chat de Discord][discord-badge]][discord-url]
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

### Características principales
* Interfaz web: escriba estrategias, realice backtesting y despliegue sin necesidad de IDE.
* Alto rendimiento: backtest de 1 año de velas (klines) en segundos.
* Fácil de usar: escriba una sola vez, compatible tanto con backtesting como con trading real.
* Flexible: combinación libre de símbolos, estrategias y marcos temporales.
* Basado en eventos: sin sesgo de futuro (no lookahead), mayor libertad para implementar sus ideas de trading.
* Escalable: opere en múltiples cuentas de exchanges simultáneamente.
* Optimización de hiperparámetros: compatible con bayes/tpe/random/cmaes/ipop-cmaes/bipop-cmaes

### Exchanges compatibles
banbot admite exchanges impulsados por [banexg](https://github.com/banbox/banexg):

| logotipo                                                                                                        | id      | nombre            | ver | websocket | 
|-----------------------------------------------------------------------------------------------------------------|---------|-------------------|-----|-----------|
| ![binance](https://user-images.githubusercontent.com/1294454/29604020-d5483cdc-87ee-11e7-94c7-d1a8d9169293.jpg) | binance | spot/usd-m/coin-m | *   | Y         |

### Inicio rápido
![image](https://docs.banbot.site/uidev.gif)
#### 1. iniciar timescaledb
```bash
docker network create mynet
docker run -d --name timescaledb --network mynet -p 127.0.0.1:5432:5432 \
  -v /opt/pgdata:/var/lib/postgresql/data \
  -e POSTGRES_PASSWORD=123 timescale/timescaledb:latest-pg17
```

#### 2. iniciar banbot
Cree su archivo `/root/config.yml`:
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

### Documentación
Visite el [sitio web de BanBot](https://www.banbot.site/) para consultar la documentación.

### Contribuciones
Siga la guía [Cómo contribuir](/doc/contribute.md). No dude en ponerse en contacto a través del chat de [Discord](https://discord.com/invite/XXjA8ctqga) para debatir sobre el desarrollo, nuevas funciones y la hoja de ruta futura.  
Salvo que indique explícitamente lo contrario, cualquier contribución enviada intencionadamente para su inclusión en un espacio de trabajo de banbot creado por usted se licenciará bajo AGPLv3, sin términos ni condiciones adicionales.

### Donaciones
Si banbot le ha facilitado la vida y desea ayudarnos a seguir mejorándolo, o si quiere acelerar el desarrollo de nuevas funciones, apóyenos con una propina. ¡Agradecemos todas las contribuciones!  

| MÉTODO | DIRECCIÓN                                  |
|--------|--------------------------------------------|
| BTC    | bc1qah04suzc2amupds7uqgpukellktscuuyurgflt |
| ETH    | 0xedBF0e5ABD81e5F01c088f6B6991a623dB14D43b |

### LICENCIA
Este proyecto tiene doble licencia bajo la licencia GNU AGPLv3 y una licencia comercial. Para uso gratuito y modificaciones del código, puede utilizar la licencia AGPLv3. Si necesita una licencia comercial con términos diferentes, póngase en contacto conmigo.
