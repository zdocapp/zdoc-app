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

Ein Befehlszeilen-Tool für die Fubon Securities Fubon Neo Trading API (v2.2.8), speziell entwickelt für die Automatisierung durch KI-Agenten.

Alle Befehle geben strukturiertes JSON auf stdout aus, was das Parsen und die Weiterverarbeitung durch KI-Agenten, Skripte oder Pipelines erleichtert.

## Systemanforderungen

- Python 3.8 - 3.13
- Fubon Neo SDK Wheel-Datei (`fubon_neo-2.2.8-cp37-abi3-win_amd64.whl`)
- Ein Fubon-Securities-Konto mit elektronischem Zertifikat


## Installation

```bash
# 從 PyPI 安裝（建議）
pip install fubon-cli

# 或從原始碼安裝（開發用）
pip install -e .
```

# Star-Verlauf

[![Star History Chart](https://api.star-history.com/svg?repos=Mofesto/fubon-cli&type=date&legend=top-left)](https://www.star-history.com/#Mofesto/fubon-cli&type=date&legend=top-left)


## Schnellstart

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

## Befehlsreferenz

### Authentifizierung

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

Die Ausgabe von `fubon login status` enthält ein Feld `login_type` (`password` oder `apikey`), das die aktuelle Anmeldemethode angibt.

### Aktienhandel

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

**Order-Optionen:**

| Parameter | Werte | Standard |
|--------|--------|---------|
| `--price-type` | `limit`, `market`, `limit-up`, `limit-down`, `reference` | `limit` |
| `--time-in-force` | `ROD`, `IOC`, `FOK` | `ROD` |
| `--order-type` | `stock`, `margin`, `short`, `sbl`, `day-trade` | `stock` |
| `--market-type` | `common`, `odd`, `intraday-odd`, `fixing`, `emg`, `emg-odd` | `common` |

### Kontoabfragen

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

### Marktdaten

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

### Echtzeit-Streaming

```bash
# 訂閱即時成交（JSONL 串流）
fubon realtime subscribe 2330

# 訂閱聚合資料
fubon realtime subscribe 2330 --channel aggregates

# 監聽委託/成交回報（JSONL 串流）
fubon realtime callbacks
```

## JSON-Ausgabeformat

Alle Befehle geben eine einheitliche JSON-Struktur aus:

```json
{
  "success": true,
  "data": { ... }
}
```

Im Fehlerfall:

```json
{
  "success": false,
  "error": "Error description"
}
```

Streaming-Befehle (`realtime subscribe`, `realtime callbacks`) geben ein JSON-Objekt pro Zeile aus (JSONL-Format).

## KI-Assistent

**fubon-cli** verfügt über einen integrierten KI-Assistenten, mit dem Sie in natürlicher Sprache mit der CLI interagieren können, um Handelsbefehle automatisch zu generieren und auszuführen.

### KI konfigurieren

Installieren Sie zuerst die OpenAI-Unterstützung:

```bash
pip install fubon-cli[ai]
# 或
pip install openai
```

Legen Sie dann Ihren OpenAI API Key fest:

```bash
# 方式 1：設定 OpenAI API Key
fubon config set openai-key sk-proj-...

# 方式 2：使用環境變數
export OPENAI_API_KEY=sk-proj-...
export FUBON_AI_KEY=sk-proj-...   # 或這個

# 方式 3：查看目前配置
fubon config show
```

### Einmalige Abfrage (fubon ask)

Fragen Sie die KI schnell und erhalten Sie Befehlsvorschläge:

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

Ausgabeformat (`--json-output`):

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

### Interaktiver Chat-Modus (fubon chat)

Starten Sie die KI-Chat-REPL für fortlaufende Gespräche und Befehlsausführung:

```bash
fubon chat
```

Integrierte Befehle nach dem Start:

```
/run      — 執行 AI 最新建議的指令（帶確認）
/clear    — 清除對話記錄，重新開始
exit      — 離開
```

Beispiel:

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

### Funktionen des KI-Assistenten

- **Konversation auf traditionellem Chinesisch** — Antwortet automatisch auf traditionellem Chinesisch
- **Befehlsgenerierung** — Extrahiert automatisch `fubon`-Befehle aus Antworten
- **Sicherheitsbestätigung** — Handelsbefehle (Kauf, Verkauf, Stornierung usw.) erfordern eine ausdrückliche Bestätigung
- **Vollständiges CLI-Wissen** — Die KI kennt die gesamte Syntax und alle Optionen der `fubon`-Befehle
- **Multi-Modell-Unterstützung** — Verwendet standardmäßig `gpt-4o-mini`, umschaltbar auf `gpt-4o` usw.

### KI-Modell konfigurieren

```bash
# 查看目前模型
fubon config show

# 改為 GPT-4O
fubon config set ai-model gpt-4o

# 改為其他模型
fubon config set ai-model gpt-4-turbo
```

## Integration für KI-Agenten

Diese CLI ist für die Automatisierung von Handelsabläufen durch KI-Agenten konzipiert:

1. **Zustandslose Ausführung**: Jeder Befehl ist ein unabhängiger Aufruf; Anmeldeinformationen werden in `~/.fubon-cli-session.json` gespeichert.
2. **JSON-Ausgabe**: Alle Antworten sind maschinenlesbares JSON.
3. **Fehlercodes**: Gibt bei Fehlschlag einen Exit-Code ungleich 0 zurück; Fehlerdetails stehen im JSON.
4. **Streaming**: Echtzeitdaten werden kontinuierlich als JSONL ausgegeben, ideal zur Überwachung.

Beispiel für einen Agenten-Workflow:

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

## Lizenz

MIT
