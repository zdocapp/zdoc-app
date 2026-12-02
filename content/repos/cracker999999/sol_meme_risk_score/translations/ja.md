<!-- Keep these links. Translations will automatically update with the README. -->
[Deutsch](https://www.readme-i18n.com/cracker999999/sol_meme_risk_score?lang=de) | 
[English](https://www.readme-i18n.com/cracker999999/sol_meme_risk_score?lang=en) | 
[Español](https://www.readme-i18n.com/cracker999999/sol_meme_risk_score?lang=es) | 
[français](https://www.readme-i18n.com/cracker999999/sol_meme_risk_score?lang=fr) | 
[日本語](https://www.readme-i18n.com/cracker999999/sol_meme_risk_score?lang=ja) | 
[한국어](https://www.readme-i18n.com/cracker999999/sol_meme_risk_score?lang=ko) | 
[Português](https://www.readme-i18n.com/cracker999999/sol_meme_risk_score?lang=pt) | 
[Русский](https://www.readme-i18n.com/cracker999999/sol_meme_risk_score?lang=ru)

# Solana Meme リスクスコアリングシステム

Cloudflare Worker 上に構築された Solana トークンのリスクスコアリングシステムで、Jupiter Ultra Shield API を利用してリスク評価を行います。

## 特徴

- ✅ Jupiter Ultra Shield API と連携し、トークンのリスクタグを取得
- ✅ リスク重み付けモデルを定義し、タグを定量的にスコアリング
- ✅ 加重合計メカニズムを適用し、総合リスクスコア（0〜500）を出力
- ✅ 自動ランク分け（Critical / Warning / Info）
- ✅ 軽量な API サービス
- ✅ CORS 対応でフロントエンドに優しい設計

## 開発

```bash
# Installation Dependency 
npm install

# Local dev
npm run dev

# Deploy to Cloudflare
npm run publish
```

## API の使い方

### トークンリスクスコアの取得

```
GET /api/risk-score/:mint

Example: /api/risk-score/7xKXtg2CW87d97TXJSDpbD5jBkheTqA83TZRuJosgAsU
```

### レスポンス例

```json
{
  "mint": "7xKXtg2CW87d97TXJSDpbD5jBkheTqA83TZRuJosgAsU",
  "score": 280,
  "level": "CRITICAL",
  "warnings": [
    {
      "type": "NOT_SELLABLE",
      "severity": "critical",
      "message": "Token cannot be sold (Honeypot)"
    }
  ],
  "timestamp": "2025-06-16T10:00:00.000Z"
}
```

## リスクスコアの説明

合計スコア範囲：0〜500 点。スコアが高いほどリスクが大きくなります。

### リスクレベル
- CRITICAL（≥200 点）：極めて高いリスク、回避を推奨
- WARNING（≥100 点）：高いリスク、注意が必要
- INFO（<100 点）：低いリスク、参考用

### 主なリスクタイプの重み
- 売却不可（ハニーポット）: 100 点
- 転送不可: 90 点
- 永続的委任権限: 80 点
- 凍結権限: 70 点
- 不審な開発者アクティビティ: 60 点
