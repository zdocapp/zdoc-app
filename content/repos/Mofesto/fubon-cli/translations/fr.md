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

Un outil en ligne de commande pour l'API Fubon Neo Trading de Fubon Securities (v2.2.8), conçu spécialement pour l'automatisation par des agents IA.

Toutes les commandes produisent du JSON structuré sur stdout pour faciliter l'analyse et le traitement ultérieur par des agents IA, des scripts ou des pipelines.

## Prérequis

- Python 3.8 - 3.13
- Fichier wheel du SDK Fubon Neo (`fubon_neo-2.2.8-cp37-abi3-win_amd64.whl`)
- Un compte Fubon Securities muni d'un certificat électronique


## Installation

```bash
# 從 PyPI 安裝（建議）
pip install fubon-cli

# 或從原始碼安裝（開發用）
pip install -e .
```

# Historique des Stars

[![Star History Chart](https://api.star-history.com/svg?repos=Mofesto/fubon-cli&type=date&legend=top-left)](https://www.star-history.com/#Mofesto/fubon-cli&type=date&legend=top-left)


## Démarrage rapide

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

## Référence des commandes

### Authentification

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

La sortie de `fubon login status` contient un champ `login_type` (`password` ou `apikey`) indiquant la méthode de connexion actuelle.

### Trading d'actions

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

**Options d'ordre :**

| Paramètre | Valeurs | Par défaut |
|--------|--------|---------|
| `--price-type` | `limit`, `market`, `limit-up`, `limit-down`, `reference` | `limit` |
| `--time-in-force` | `ROD`, `IOC`, `FOK` | `ROD` |
| `--order-type` | `stock`, `margin`, `short`, `sbl`, `day-trade` | `stock` |
| `--market-type` | `common`, `odd`, `intraday-odd`, `fixing`, `emg`, `emg-odd` | `common` |

### Consultation du compte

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

### Données de marché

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

### Streaming en temps réel

```bash
# 訂閱即時成交（JSONL 串流）
fubon realtime subscribe 2330

# 訂閱聚合資料
fubon realtime subscribe 2330 --channel aggregates

# 監聽委託/成交回報（JSONL 串流）
fubon realtime callbacks
```

## Format de sortie JSON

Toutes les commandes produisent une structure JSON cohérente :

```json
{
  "success": true,
  "data": { ... }
}
```

En cas d'erreur :

```json
{
  "success": false,
  "error": "Error description"
}
```

Les commandes de streaming (`realtime subscribe`, `realtime callbacks`) produisent un objet JSON par ligne (format JSONL).

## Assistant IA

**fubon-cli** intègre un assistant IA qui vous permet d'interagir avec la CLI en langage naturel pour générer et exécuter automatiquement des commandes de trading.

### Configurer l'IA

Installez d'abord la prise en charge d'OpenAI :

```bash
pip install fubon-cli[ai]
# 或
pip install openai
```

Configurez ensuite votre OpenAI API Key :

```bash
# 方式 1：設定 OpenAI API Key
fubon config set openai-key sk-proj-...

# 方式 2：使用環境變數
export OPENAI_API_KEY=sk-proj-...
export FUBON_AI_KEY=sk-proj-...   # 或這個

# 方式 3：查看目前配置
fubon config show
```

### Requête ponctuelle (fubon ask)

Interrogez rapidement l'IA et obtenez des suggestions de commandes :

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

Format de sortie (`--json-output`) :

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

### Mode de discussion interactif (fubon chat)

Lancez le REPL de discussion IA pour dialoguer en continu et exécuter des commandes :

```bash
fubon chat
```

Commandes intégrées après le lancement :

```
/run      — 執行 AI 最新建議的指令（帶確認）
/clear    — 清除對話記錄，重新開始
exit      — 離開
```

Exemple :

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

### Fonctionnalités de l'assistant IA

- **Conversation en chinois traditionnel** — Répond automatiquement en chinois traditionnel
- **Génération de commandes** — Extrait automatiquement les commandes `fubon` des réponses
- **Confirmation de sécurité** — Les commandes de trading (achat, vente, annulation, etc.) nécessitent une confirmation explicite
- **Connaissance complète de la CLI** — L'IA maîtrise toute la syntaxe et les options des commandes `fubon`
- **Support multi-modèles** — Utilise `gpt-4o-mini` par défaut, commutable vers `gpt-4o`, etc.

### Configurer le modèle d'IA

```bash
# 查看目前模型
fubon config show

# 改為 GPT-4O
fubon config set ai-model gpt-4o

# 改為其他模型
fubon config set ai-model gpt-4-turbo
```

## Intégration avec les agents IA

Cette CLI est conçue pour l'automatisation des flux de trading par des agents IA :

1. **Exécution sans état** : Chaque commande est un appel indépendant ; les identifiants de connexion sont enregistrés dans `~/.fubon-cli-session.json`.
2. **Sortie JSON** : Toutes les réponses sont au format JSON exploitable par machine.
3. **Codes de retour** : Retourne un code d'état non nul en cas d'échec, avec les détails de l'erreur en JSON.
4. **Streaming** : Les données en temps réel sont émises en continu au format JSONL pour faciliter la surveillance.

Exemple de flux pour agent :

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

## Licence

MIT
