banbot
=======

banbot은 다중 심볼, 다중 전략, 다중 타임프레임, 다중 계정을 지원하는 고성능의 사용하기 쉬운 이벤트 기반 트레이딩 로봇입니다.

[![AGPLv3 라이선스][agpl-badge]][agpl-url]
[![Discord 채팅][discord-badge]][discord-url]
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

### 주요 기능
* 웹 UI: IDE 없이 전략 작성, 백테스트 및 배포가 가능합니다.
* 고성능: 1년 치 캔들(klines) 백테스트를 몇 초 만에 완료합니다.
* 쉬운 사용성: 한 번만 작성하면 백테스팅과 실거래를 모두 지원합니다.
* 유연성: 심볼, 전략, 타임프레임을 자유롭게 조합할 수 있습니다.
* 이벤트 기반: 미래 참조(lookahead)가 없어 트레이딩 아이디어를 더욱 자유롭게 구현할 수 있습니다.
* 확장성: 여러 거래소 계정에서 동시에 거래할 수 있습니다.
* 하이퍼파라미터 최적화: bayes/tpe/random/cmaes/ipop-cmaes/bipop-cmaes 지원

### 지원 거래소
banbot은 [banexg](https://github.com/banbox/banexg) 기반 거래소를 지원합니다:

| 로고                                                                                                            | id      | 이름              | ver | websocket | 
|-----------------------------------------------------------------------------------------------------------------|---------|-------------------|-----|-----------|
| ![binance](https://user-images.githubusercontent.com/1294454/29604020-d5483cdc-87ee-11e7-94c7-d1a8d9169293.jpg) | binance | spot/usd-m/coin-m | *   | Y         |

### 빠른 시작
![image](https://docs.banbot.site/uidev.gif)
#### 1. timescaledb 시작
```bash
docker network create mynet
docker run -d --name timescaledb --network mynet -p 127.0.0.1:5432:5432 \
  -v /opt/pgdata:/var/lib/postgresql/data \
  -e POSTGRES_PASSWORD=123 timescale/timescaledb:latest-pg17
```

#### 2. banbot 시작
`/root/config.yml` 파일을 생성합니다:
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

### 문서
문서는 [BanBot 웹사이트](https://www.banbot.site/)에서 확인하세요.

### 기여하기
[기여 방법](/doc/contribute.md)을 따라 주세요. 개발, 새로운 기능 및 향후 로드맵에 대해 논의하려면 [Discord](https://discord.com/invite/XXjA8ctqga) 채팅을 통해 언제든지 연락해 주세요.  
명시적으로 달리 밝히지 않는 한, 본인이 생성한 banbot 워크스페이스에 포함되도록 의도적으로 제출한 모든 기여물은 추가 조건 없이 AGPLv3에 따라 라이선스가 부여됩니다.

### 후원하기
banbot이 도움이 되어 더 발전시키거나 새로운 기능 개발을 가속화하는 데 힘을 보태고 싶다면 후원으로 응원해 주세요. 모든 기여에 감사드립니다!  

| 방식 | 주소                                       |
|------|--------------------------------------------|
| BTC  | bc1qah04suzc2amupds7uqgpukellktscuuyurgflt |
| ETH  | 0xedBF0e5ABD81e5F01c088f6B6991a623dB14D43b |

### 라이선스
이 프로젝트는 GNU AGPLv3 라이선스와 상업용 라이선스의 이중 라이선스로 제공됩니다. 무료 사용 및 코드 수정에는 AGPLv3 라이선스를 사용할 수 있습니다. 다른 조건의 상업용 라이선스가 필요한 경우 문의해 주세요.
