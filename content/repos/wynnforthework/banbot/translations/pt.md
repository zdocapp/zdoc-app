banbot
=======

banbot é um robô de trading orientado a eventos de alto desempenho, fácil de usar, multi-símbolo, multi-estratégia, multi-período e multi-conta.

[![Licença AGPLv3][agpl-badge]][agpl-url]
[![Chat no Discord][discord-badge]][discord-url]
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

### Principais recursos
* interface web: escreva estratégias, faça backtests e implante sem IDE.
* alto desempenho: backtest de 1 ano de klines em segundos.
* fácil de usar: escreva uma vez, suporta tanto backtesting quanto negociação real.
* flexível: combinação livre de símbolos, estratégias e períodos gráficos.
* orientado a eventos: sem lookahead, mais liberdade para implementar suas ideias de negociação.
* escalável: negocie em múltiplas contas de corretoras simultaneamente.
* otimização de hiperparâmetros: suporte a bayes/tpe/random/cmaes/ipop-cmaes/bipop-cmaes

### Corretoras suportadas
banbot suporta corretoras alimentadas por [banexg](https://github.com/banbox/banexg):

| logo                                                                                                            | id      | nome              | ver | websocket | 
|-----------------------------------------------------------------------------------------------------------------|---------|-------------------|-----|-----------|
| ![binance](https://user-images.githubusercontent.com/1294454/29604020-d5483cdc-87ee-11e7-94c7-d1a8d9169293.jpg) | binance | spot/usd-m/coin-m | *   | Y         |

### Início rápido
![image](https://docs.banbot.site/uidev.gif)
#### 1. iniciar o timescaledb
```bash
docker network create mynet
docker run -d --name timescaledb --network mynet -p 127.0.0.1:5432:5432 \
  -v /opt/pgdata:/var/lib/postgresql/data \
  -e POSTGRES_PASSWORD=123 timescale/timescaledb:latest-pg17
```

#### 2. iniciar o banbot
Crie seu `/root/config.yml`:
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

### Documentação
Acesse o [site do BanBot](https://www.banbot.site/) para consultar a documentação.

### Contribuição
Siga o guia [Como contribuir](/doc/contribute.md). Não hesite em entrar em contato pelo chat do [Discord](https://discord.com/invite/XXjA8ctqga) para discutir o desenvolvimento, novos recursos e o roteiro futuro.  
A menos que você declare explicitamente o contrário, quaisquer contribuições enviadas intencionalmente para inclusão em um workspace do banbot criado por você serão licenciadas sob a AGPLv3, sem quaisquer termos ou condições adicionais.

### Doações
Se o banbot facilitou sua vida e você quiser nos ajudar a melhorá-lo ainda mais, ou se quiser acelerar o desenvolvimento de novos recursos, apoie-nos com uma contribuição. Agradecemos todo apoio!  

| MÉTODO | ENDEREÇO                                   |
|--------|--------------------------------------------|
| BTC    | bc1qah04suzc2amupds7uqgpukellktscuuyurgflt |
| ETH    | 0xedBF0e5ABD81e5F01c088f6B6991a623dB14D43b |

### LICENÇA
Este projeto possui licenciamento duplo sob a licença GNU AGPLv3 e uma licença comercial. Para uso gratuito e modificações do código, você pode usar a licença AGPLv3. Se precisar de uma licença comercial com termos diferentes, entre em contato comigo.
