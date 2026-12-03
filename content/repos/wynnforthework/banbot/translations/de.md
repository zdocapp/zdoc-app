banbot
=======

banbot ist ein leistungsstarker, benutzerfreundlicher, ereignisgesteuerter Trading-Roboter für mehrere Symbole, mehrere Strategien, mehrere Zeitrahmen und mehrere Konten.

[![AGPLv3-lizenziert][agpl-badge]][agpl-url]
[![Discord-Chat][discord-badge]][discord-url]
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

### Hauptfunktionen
* Web-UI: Strategien schreiben, Backtests durchführen und ohne IDE bereitstellen.
* Hohe Leistung: Backtest von 1 Jahr Klines in Sekunden.
* Benutzerfreundlich: einmal schreiben, unterstützt sowohl Backtesting als auch Live-Trading.
* Flexibel: freie Kombination von Symbolen, Strategien und Zeitrahmen.
* Ereignisgesteuert: kein Lookahead, mehr Freiheit bei der Umsetzung Ihrer Handelsideen.
* Skalierbar: gleichzeitig auf mehreren Börsenkonten handeln.
* Hyperparameter-Optimierung: unterstützt bayes/tpe/random/cmaes/ipop-cmaes/bipop-cmaes

### Unterstützte Börsen
banbot unterstützt Börsen auf Basis von [banexg](https://github.com/banbox/banexg):

| Logo                                                                                                            | ID      | Name              | Ver | WebSocket | 
|-----------------------------------------------------------------------------------------------------------------|---------|-------------------|-----|-----------|
| ![binance](https://user-images.githubusercontent.com/1294454/29604020-d5483cdc-87ee-11e7-94c7-d1a8d9169293.jpg) | binance | spot/usd-m/coin-m | *   | Y         |

### Schnellstart
![image](https://docs.banbot.site/uidev.gif)
#### 1. timescaledb starten
```bash
docker network create mynet
docker run -d --name timescaledb --network mynet -p 127.0.0.1:5432:5432 \
  -v /opt/pgdata:/var/lib/postgresql/data \
  -e POSTGRES_PASSWORD=123 timescale/timescaledb:latest-pg17
```

#### 2. banbot starten
Erstellen Sie Ihre `/root/config.yml`:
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

### Dokumentation
Die Dokumentation finden Sie auf der [BanBot-Website](https://www.banbot.site/).

### Mitwirken
Folgen Sie dem Leitfaden [How to Contribute](/doc/contribute.md). Zögern Sie nicht, sich über den [Discord](https://discord.com/invite/XXjA8ctqga)-Chat zu melden, um über Entwicklung, neue Funktionen und die zukünftige Roadmap zu diskutieren.  
Sofern Sie nicht ausdrücklich etwas anderes angeben, werden alle Beiträge, die Sie absichtlich zur Aufnahme in einen von Ihnen erstellten banbot-Workspace einreichen, ohne zusätzliche Bedingungen unter AGPLv3 lizenziert.

### Spenden
Wenn banbot Ihnen das Leben erleichtert hat und Sie uns helfen möchten, es weiter zu verbessern, oder wenn Sie die Entwicklung neuer Funktionen beschleunigen möchten, unterstützen Sie uns bitte mit einem Trinkgeld. Wir wissen jeden Beitrag zu schätzen!  

| METHODE | ADRESSE                                    |
|---------|--------------------------------------------|
| BTC     | bc1qah04suzc2amupds7uqgpukellktscuuyurgflt |
| ETH     | 0xedBF0e5ABD81e5F01c088f6B6991a623dB14D43b |

### LIZENZ
Dieses Projekt steht unter einer dualen Lizenz: der GNU AGPLv3-Lizenz und einer kommerziellen Lizenz. Für die kostenlose Nutzung und Änderungen am Code können Sie die AGPLv3-Lizenz verwenden. Wenn Sie eine kommerzielle Lizenz mit abweichenden Bedingungen benötigen, kontaktieren Sie mich bitte.
