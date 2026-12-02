# fubon-cli

<div align="center" style="line-height: 1;">
  <a href="https://pypi.org/project/fubon-cli/" target="_blank"><img alt="PyPI version" src="https://img.shields.io/pypi/v/fubon-cli.svg"/></a>
  <a href="https://codecov.io/gh/Mofesto/fubon-cli" target="_blank"><img alt="codecov" src="https://codecov.io/gh/Mofesto/fubon-cli/branch/main/graph/badge.svg"/></a>
</div>

<p align="center">
  <img src="assets/image.png" style="width: 60%; height: auto;">
</p>

<div align="center">
  <!-- Keep these links. Translations will automatically update with the README. -->
  <a href="https://www.readme-i18n.com/Mofesto/fubon-cli?lang=en">English</a> |
  <a href="https://www.readme-i18n.com/Mofesto/fubon-cli?lang=de">Deutsch</a> |
  <a href="https://www.readme-i18n.com/Mofesto/fubon-cli?lang=es">Español</a> |
  <a href="https://www.readme-i18n.com/Mofesto/fubon-cli?lang=fr">français</a> |
  <a href="https://www.readme-i18n.com/Mofesto/fubon-cli?lang=ja">日本語</a> |
  <a href="https://www.readme-i18n.com/Mofesto/fubon-cli?lang=ko">한국어</a> |
  <a href="https://www.readme-i18n.com/Mofesto/fubon-cli?lang=pt">Português</a> |
  <a href="https://www.readme-i18n.com/Mofesto/fubon-cli?lang=ru">Русский</a> |
  <a href="https://www.readme-i18n.com/Mofesto/fubon-cli?lang=zh">簡體中文</a>
</div>

푸본증권(Fubon Securities) Fubon Neo Trading API(v2.2.8)용 명령줄 도구로, AI 에이전트 자동화를 위해 특별히 설계되었습니다.

모든 명령은 AI 에이전트, 스크립트 또는 파이프라인에서 쉽게 파싱하고 후속 처리할 수 있도록 구조화된 JSON을 stdout으로 출력합니다.

## 요구 사항

- Python 3.8 - 3.13
- Fubon Neo SDK wheel 파일 (`fubon_neo-2.2.8-cp37-abi3-win_amd64.whl`)
- 전자 인증서가 있는 푸본증권 계좌


## 설치

```bash
# 從 PyPI 安裝（建議）
pip install fubon-cli

# 或從原始碼安裝（開發用）
pip install -e .
```

# Star 기록

[![Star History Chart](https://api.star-history.com/svg?repos=Mofesto/fubon-cli&type=date&legend=top-left)](https://www.star-history.com/#Mofesto/fubon-cli&type=date&legend=top-left)


## 빠른 시작

```bash
# 1. 登入（儲存 session 供後續指令使用）
fubon login --id "A123456789" --password "yourpass" --cert-path "/path/to/cert.pfx" --cert-password "certpass"

# 或使用 API Key 登入（需 fubon_neo >= 2.2.7）
fubon login --id "A123456789" --api-key "your_api_key" --cert-path "/path/to/cert.pfx" --cert-password "certpass"

# 2. 取得報價
fubon market quote 2330

# 3. 下買單
fubon stock buy 2330 1000 --price 580

# 4. 查詢委託
fubon stock orders

# 5. 查詢庫存
fubon account inventory
```

## 명령어 참조

### 인증

```bash
# 登入
fubon login --id <ID> --password <PW> --cert-path <PATH> [--cert-password <PW>]
# API Key 登入（fubon_neo >= 2.2.7）
fubon login --id <ID> --api-key <KEY> --cert-path <PATH>

# 查詢登入狀態
fubon login status

# 登出（清除儲存的認證）
fubon login logout
```

`fubon login status`의 출력에는 현재 로그인 방식을 나타내는 `login_type` 필드(`password` 또는 `apikey`)가 포함됩니다.

### 주식 거래

```bash
# 買進（限價）
fubon stock buy <SYMBOL> <QUANTITY> --price <PRICE>

# 以跌停價買進
fubon stock buy 2881 2000 --price-type limit-down

# 以 IOC（立即成交或取消）買進
fubon stock buy 2330 500 --price 580 --time-in-force IOC

# 賣出
fubon stock sell <SYMBOL> <QUANTITY> --price <PRICE>

# 市價賣出
fubon stock sell 2330 1000 --price-type market

# 當沖委託
fubon stock buy 2330 1000 --price 580 --order-type day-trade

# 零股委託
fubon stock buy 2330 50 --price 580 --market-type intraday-odd

# 查詢委託
fubon stock orders

# 取消委託
fubon stock cancel <ORDER_NO>

# 改價
fubon stock modify-price <ORDER_NO> <NEW_PRICE>

# 改量
fubon stock modify-quantity <ORDER_NO> <NEW_QUANTITY>
```

**주문 옵션:**

| 매개변수 | 값 | 기본값 |
|--------|--------|---------|
| `--price-type` | `limit`, `market`, `limit-up`, `limit-down`, `reference` | `limit` |
| `--time-in-force` | `ROD`, `IOC`, `FOK` | `ROD` |
| `--order-type` | `stock`, `margin`, `short`, `sbl`, `day-trade` | `stock` |
| `--market-type` | `common`, `odd`, `intraday-odd`, `fixing`, `emg`, `emg-odd` | `common` |

### 계좌 조회

```bash
# 查詢股票庫存（持倉）
fubon account inventory

# 查詢未實現損益
fubon account unrealized

# 查詢當日交割資訊
fubon account settlement

# 查詢昨日交割資訊
fubon account settlement --range 1d

# 查詢個股融資融券額度
fubon account margin-quota 2330
```

### 시장 데이터

```bash
# 即時報價
fubon market quote 2330

# 個股資訊
fubon market ticker 2330

# 盤中 K 線（預設 5 分鐘）
fubon market candles 2330
fubon market candles 2330 --timeframe 15

# 盤中成交明細
fubon market trades 2330 --limit 50

# 價量分布
fubon market volumes 2330

# 大盤快照
fubon market snapshot TSE

# 漲幅排行
fubon market movers TSE --direction up --change percent

# 跌幅排行
fubon market movers OTC --direction down

# 成交量排行
fubon market actives TSE --trade volume

# 歷史 K 線
fubon market history 2330 --from 2024-01-01 --to 2024-06-30
fubon market history 0050 --timeframe W --adjusted

# 52 週統計
fubon market stats 2330

# 列出所有股票代碼
fubon market tickers --type EQUITY --exchange TWSE
```

### 실시간 스트리밍

```bash
# 訂閱即時成交（JSONL 串流）
fubon realtime subscribe 2330

# 訂閱聚合資料
fubon realtime subscribe 2330 --channel aggregates

# 監聽委託/成交回報（JSONL 串流）
fubon realtime callbacks
```

## JSON 출력 형식

모든 명령은 일관된 JSON 구조를 출력합니다:

```json
{
  "success": true,
  "data": { ... }
}
```

오류 발생 시:

```json
{
  "success": false,
  "error": "Error description"
}
```

스트리밍 명령(`realtime subscribe`, `realtime callbacks`)은 한 줄에 하나의 JSON 객체를 출력합니다(JSONL 형식).

## AI 어시스턴트

**fubon-cli**에는 자연어로 CLI와 상호작용하여 거래 명령을 자동으로 생성하고 실행할 수 있는 AI 어시스턴트 기능이 내장되어 있습니다.

### AI 설정

먼저 OpenAI 지원을 설치합니다:

```bash
pip install fubon-cli[ai]
# 或
pip install openai
```

그런 다음 OpenAI API Key를 설정합니다:

```bash
# 方式 1：設定 OpenAI API Key
fubon config set openai-key sk-proj-...

# 方式 2：使用環境變數
export OPENAI_API_KEY=sk-proj-...
export FUBON_AI_KEY=sk-proj-...   # 或這個

# 方式 3：查看目前配置
fubon config show
```

### 일회성 질의 (fubon ask)

AI에게 빠르게 질문하고 명령어 제안을 받습니다:

```bash
# 基本詢問
fubon ask "台積電(2330)的目前報價是多少？"

# 詢問並執行建議的命令（互動確認）
fubon ask "如何以市價買入 2330 一張？" --execute

# 縮寫
fubon ask "幫我查詢帳戶庫存" -x

# 用於 AI 代理（JSON 輸出）
fubon ask "取得 2330 的即時報價" --json-output
```

출력 형식(`--json-output`):

```json
{
  "success": true,
  "question": "台積電(2330)的目前報價是多少？",
  "answer": "根據 Fubon Neo SDK...",
  "suggested_commands": [
    "fubon market quote 2330"
  ]
}
```

### 대화형 채팅 모드 (fubon chat)

연속 대화 및 명령 실행을 위해 AI 채팅 REPL에 진입합니다:

```bash
fubon chat
```

진입 후 내장 명령어:

```
/run      — 執行 AI 最新建議的指令（帶確認）
/clear    — 清除對話記錄，重新開始
exit      — 離開
```

예시:

```
你 ❯ 台積電現在的股價多少？
富邦助理 ❯ 為了幫您查詢台積電(2330)的目前股價...
[AI 回覆 + 建議指令]

💡 有 1 個建議指令，輸入 /run 執行
你 ❯ /run
  1. ✦ fubon market quote 2330
  執行 [fubon market quote 2330]? (y|n): y
  ▶ fubon market quote 2330
  {
    "success": true,
    "data": {
      "symbol": "2330",
      "price": 995.0,
      ...
    }
  }

你 ❯ 幫我買 5 張零股
富邦助理 ❯ 為了買進 2330 的零股...
  ⚠ [交易] fubon stock buy 2330 50 --price 990
  執行交易指令？此操作會影響帳戶！
  [fubon stock buy 2330 50 --price 990]
  請輸入 yes 確認
```

### AI 어시스턴트 특징

- **번체 중국어 대화** — 자동으로 번체 중국어로 응답합니다
- **명령어 생성** — 응답에서 `fubon` 명령어를 자동으로 추출합니다
- **안전 확인** — 거래 명령(매수, 매도, 취소 등)은 명시적 확인이 필요합니다
- **전체 CLI 지식** — AI가 모든 `fubon` 명령 문법과 옵션을 이해합니다
- **다중 모델 지원** — 기본적으로 `gpt-4o-mini`를 사용하며 `gpt-4o` 등으로 전환할 수 있습니다

### AI 모델 설정

```bash
# 查看目前模型
fubon config show

# 改為 GPT-4O
fubon config set ai-model gpt-4o

# 改為其他模型
fubon config set ai-model gpt-4-turbo
```

## AI 에이전트 통합

이 CLI는 AI 에이전트의 거래 워크플로우 자동화를 위해 설계되었습니다:

1. **무상태 실행**: 각 명령은 독립적인 호출이며, 로그인 자격 증명은 `~/.fubon-cli-session.json`에 저장됩니다.
2. **JSON 출력**: 모든 응답은 기계가 파싱할 수 있는 JSON입니다.
3. **오류 코드**: 실패 시 0이 아닌 상태 코드를 반환하며, 오류 세부 정보는 JSON에 포함됩니다.
4. **스트리밍**: 실시간 데이터가 모니터링하기 쉽게 JSONL로 지속 출력됩니다.

에이전트 워크플로우 예시:

```bash
# 查詢持倉
positions=$(fubon account inventory)

# 取得報價
quote=$(fubon market quote 2330)

# 依代理邏輯下單
fubon stock buy 2330 1000 --price 580

# 監控成交回報
fubon realtime callbacks
```

## 라이선스

MIT
