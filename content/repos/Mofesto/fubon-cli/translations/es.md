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

Herramienta de línea de comandos para la API de trading Fubon Neo de Fubon Securities (v2.2.8), diseñada especialmente para la automatización con agentes de IA.

Todos los comandos imprimen JSON estructurado en stdout para facilitar el análisis y procesamiento posterior por parte de agentes de IA, scripts o pipelines.

## Requisitos

- Python 3.8 - 3.13
- Archivo wheel del SDK Fubon Neo (`fubon_neo-2.2.8-cp37-abi3-win_amd64.whl`)
- Cuenta de Fubon Securities con certificado electrónico


## Instalación

```bash
# 從 PyPI 安裝（建議）
pip install fubon-cli

# 或從原始碼安裝（開發用）
pip install -e .
```

# Historial de Stars

[![Star History Chart](https://api.star-history.com/svg?repos=Mofesto/fubon-cli&type=date&legend=top-left)](https://www.star-history.com/#Mofesto/fubon-cli&type=date&legend=top-left)


## Inicio rápido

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

## Referencia de comandos

### Autenticación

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

La salida de `fubon login status` incluye el campo `login_type` (`password` o `apikey`) para indicar el método de inicio de sesión actual.

### Operaciones bursátiles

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

**Opciones de orden:**

| Parámetro | Valores | Predeterminado |
|--------|--------|---------|
| `--price-type` | `limit`, `market`, `limit-up`, `limit-down`, `reference` | `limit` |
| `--time-in-force` | `ROD`, `IOC`, `FOK` | `ROD` |
| `--order-type` | `stock`, `margin`, `short`, `sbl`, `day-trade` | `stock` |
| `--market-type` | `common`, `odd`, `intraday-odd`, `fixing`, `emg`, `emg-odd` | `common` |

### Consultas de cuenta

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

### Datos de mercado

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

### Transmisión en tiempo real

```bash
# 訂閱即時成交（JSONL 串流）
fubon realtime subscribe 2330

# 訂閱聚合資料
fubon realtime subscribe 2330 --channel aggregates

# 監聽委託/成交回報（JSONL 串流）
fubon realtime callbacks
```

## Formato de salida JSON

Todos los comandos generan una estructura JSON consistente:

```json
{
  "success": true,
  "data": { ... }
}
```

En caso de error:

```json
{
  "success": false,
  "error": "Error description"
}
```

Los comandos de streaming (`realtime subscribe`, `realtime callbacks`) imprimen un objeto JSON por línea (formato JSONL).

## Asistente de IA

**fubon-cli** incluye un asistente de IA integrado que permite interactuar con la CLI en lenguaje natural para generar y ejecutar comandos de trading automáticamente.

### Configurar la IA

Primero instala el soporte para OpenAI:

```bash
pip install fubon-cli[ai]
# 或
pip install openai
```

Luego configura tu OpenAI API Key:

```bash
# 方式 1：設定 OpenAI API Key
fubon config set openai-key sk-proj-...

# 方式 2：使用環境變數
export OPENAI_API_KEY=sk-proj-...
export FUBON_AI_KEY=sk-proj-...   # 或這個

# 方式 3：查看目前配置
fubon config show
```

### Consulta única (fubon ask)

Pregunta rápidamente a la IA y obtén sugerencias de comandos:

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

Formato de salida (`--json-output`):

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

### Modo de chat interactivo (fubon chat)

Inicia el REPL de chat con IA para mantener una conversación continua y ejecutar comandos:

```bash
fubon chat
```

Comandos integrados tras entrar:

```
/run      — 執行 AI 最新建議的指令（帶確認）
/clear    — 清除對話記錄，重新開始
exit      — 離開
```

Ejemplo:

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

### Características del asistente de IA

- **Conversación en chino tradicional** — Responde automáticamente en chino tradicional
- **Generación de comandos** — Extrae automáticamente comandos `fubon` de las respuestas
- **Confirmación de seguridad** — Los comandos de trading (compra, venta, cancelación, etc.) requieren confirmación explícita
- **Conocimiento completo de la CLI** — La IA conoce toda la sintaxis y opciones de los comandos `fubon`
- **Soporte multimodelo** — Usa `gpt-4o-mini` por defecto; se puede cambiar a `gpt-4o`, etc.

### Configurar el modelo de IA

```bash
# 查看目前模型
fubon config show

# 改為 GPT-4O
fubon config set ai-model gpt-4o

# 改為其他模型
fubon config set ai-model gpt-4-turbo
```

## Integración con agentes de IA

Esta CLI está diseñada para la automatización de flujos de trading mediante agentes de IA:

1. **Ejecución sin estado**: Cada comando es una llamada independiente; las credenciales de inicio de sesión se guardan en `~/.fubon-cli-session.json`.
2. **Salida JSON**: Todas las respuestas están en JSON procesable por máquinas.
3. **Códigos de error**: Devuelve un código de estado distinto de cero en caso de fallo, con detalles del error en JSON.
4. **Streaming**: Los datos en tiempo real se emiten continuamente en JSONL para facilitar el monitoreo.

Ejemplo de flujo para agentes:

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

## Licencia

MIT
