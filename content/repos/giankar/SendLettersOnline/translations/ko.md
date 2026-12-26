# Send Letters Online: API 및 MCP

[![Listed on Best MCP](https://bestmcp.it/badge/listed.svg)](https://bestmcp.it/?utm_source=badge&utm_medium=site&utm_campaign=badge)

<!-- Keep these links. Translations will automatically update with the README. -->
[Deutsch](https://zdoc.app/de/giankar/SendLettersOnline) |
[Español](https://zdoc.app/es/giankar/SendLettersOnline) |
[Français](https://zdoc.app/fr/giankar/SendLettersOnline) |
[日本語](https://zdoc.app/ja/giankar/SendLettersOnline) |
[한국어](https://zdoc.app/ko/giankar/SendLettersOnline) |
[Português](https://zdoc.app/pt/giankar/SendLettersOnline) |
[Русский](https://zdoc.app/ru/giankar/SendLettersOnline) |
[中文](https://zdoc.app/zh/giankar/SendLettersOnline)

**공식 웹사이트: [SendLettersOnline.co.uk](https://sendlettersonline.co.uk/)**

[Send Letters Online](https://sendlettersonline.co.uk)를 통해 실물 우편물을 발송하기 위한 개발자 문서와 예제입니다.

이 저장소는 호스팅 서비스에 대한 문서를 제공합니다. 비공개 애플리케이션, 자체 호스팅 가능한 서버 또는 공식 SDK는 포함되어 있지 않습니다.

## 연동 방식 선택

| 연동 방식 | 엔드포인트 | 용도 |
| --- | --- | --- |
| REST | `https://sendlettersonline.co.uk/api/v1` | 직접 HTTP 연동 |
| MCP | `https://sendlettersonline.co.uk/api/mcp` | 호환 AI 어시스턴트 |
| A2A v0.3 | `https://sendlettersonline.co.uk/api/a2a` | 호환 에이전트 플랫폼 |

세 가지 모두 동일한 활성화된 고객 계정, Account Credit 및 주문 내역을 사용합니다. 크레딧을 충전하는 것만으로 API 액세스가 활성화되지는 않습니다.

## 안전하게 시작하기

1. [Send Letters Online](https://sendlettersonline.co.uk)에서 계정을 생성합니다.
2. [API 액세스](https://sendlettersonline.co.uk/app/api-access)를 열어 액세스 활성화를 신청하고 API 키를 안전하게 발급받습니다.
3. 셸의 안전한 환경 변수/시크릿 관리 기능을 통해 키를 `SLO_API_KEY`로 제공합니다. 저장소, 스크린샷, 채팅 또는 이슈에 절대 노출하지 마세요.
4. 읽기 전용 잔액 조회 요청을 테스트합니다:

```sh
curl --fail-with-body --silent --show-error \
  https://sendlettersonline.co.uk/api/v1/balance \
  -H "Authorization: Bearer ${SLO_API_KEY}"
```

응답에는 `balanceCents`(정수 펜스 단위)와 `currency: "GBP"`가 포함됩니다.

또는 Node.js 20 이상에서 다음을 실행할 수 있습니다:

```sh
node examples/read-only.mjs balance
node examples/read-only.mjs orders
node examples/read-only.mjs order YOUR_ORDER_ID
node examples/read-only.mjs a2a-balance
```

실행 가능한 예제는 데이터 읽기만 수행합니다. 주문을 생성하지 않습니다.

## 문서

- [REST 요청, 업로드 및 오류](docs/rest-api.md)
- [Claude 및 Cursor용 MCP 설정](docs/mcp.md)
- [공유 에이전트 도구 입력 및 확인](docs/agent-tools.md)
- [A2A 메시징](docs/a2a.md)
- [보안 및 안전한 연동](SECURITY.md)

## 중요한 비용 보호 장치

- REST `POST /orders`는 즉시 주문을 생성하고 결제합니다. 견적 확인 핸드셰이크가 없습니다.
- MCP와 A2A는 `preview_letter_price`를 제공합니다. `confirmed: true` 없이 `create_letter_order`를 호출하면 견적만 반환하고 아무것도 생성하지 않습니다.
- 확정된 에이전트 주문에는 현재 견적과 일치하는 `expectedTotalPence`도 필요합니다. 클라이언트는 해당 특정 편지, 주소 및 총액에 대해 사람의 승인을 받아야 합니다.
- API 작업은 실제 운영 환경에서 실행됩니다. 샌드박스나 테스트 모드 자격 증명이 있다고 가정하지 마세요.
- 결과가 불확실한 주문 생성 요청을 자동으로 재시도하지 마세요. 중복 발송 및 중복 결제를 방지하려면 먼저 주문 내역을 확인하세요.

영국 우편 서비스에는 Second Class, First Class, Signed For, Tracked 및 Special Delivery 옵션이 포함됩니다. 이용 가능 여부는 목적지와 현행 서비스 규정에 따라 달라집니다. 우편 배송 목표 기간은 무조건적인 배송 보장이 아닙니다.

## 유용한 링크

- [개발자 웹사이트](https://sendlettersonline.co.uk/developers)
- [MCP 웹사이트](https://sendlettersonline.co.uk/mcp)
- [요금](https://sendlettersonline.co.uk/pricing)
- [이용약관](https://sendlettersonline.co.uk/terms)
- [지원](mailto:hello@sendlettersonline.co.uk)

문서는 2026년 11월 24일 구현을 기준으로 확인되었습니다.
요금은 총액을 하드코딩하지 말고 최신 에이전트 견적을 요청해 확인하세요.
