<!-- Keep these links. Translations will automatically update with the README. -->
[Deutsch](https://www.readme-i18n.com/cracker999999/sol_meme_risk_score?lang=de) | 
[English](https://www.readme-i18n.com/cracker999999/sol_meme_risk_score?lang=en) | 
[Español](https://www.readme-i18n.com/cracker999999/sol_meme_risk_score?lang=es) | 
[français](https://www.readme-i18n.com/cracker999999/sol_meme_risk_score?lang=fr) | 
[日本語](https://www.readme-i18n.com/cracker999999/sol_meme_risk_score?lang=ja) | 
[한국어](https://www.readme-i18n.com/cracker999999/sol_meme_risk_score?lang=ko) | 
[Português](https://www.readme-i18n.com/cracker999999/sol_meme_risk_score?lang=pt) | 
[Русский](https://www.readme-i18n.com/cracker999999/sol_meme_risk_score?lang=ru)

# Solana Meme Risk Scoring System

A Solana token risk scoring system built on Cloudflare Worker, utilizing the Jupiter Ultra Shield API for risk assessment.

## Features

- ✅ Integrates with the Jupiter Ultra Shield API to fetch token risk tags
- ✅ Defines a risk weight model to quantitatively score tags
- ✅ Applies a weighted sum mechanism to output a total risk score (0–500)
- ✅ Automatic classification (Critical / Warning / Info)
- ✅ Lightweight API service
- ✅ CORS support, frontend-friendly

## Development

```bash
# Installation Dependency 
npm install

# Local dev
npm run dev

# Deploy to Cloudflare
npm run publish
```

## API Usage

### Get Token Risk Score

```
GET /api/risk-score/:mint

Example: /api/risk-score/7xKXtg2CW87d97TXJSDpbD5jBkheTqA83TZRuJosgAsU
```

### Example Response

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

## Risk Score Explanation

Total score range: 0–500 points; a higher score indicates greater risk.

### Risk Levels
- CRITICAL (≥200 points): Extremely high risk, recommended to avoid
- WARNING (≥100 points): High risk, proceed with caution
- INFO (<100 points): Low risk, for reference

### Main Risk Type Weights
- Not sellable (Honeypot): 100 points
- Non-transferable: 90 points
- Permanent delegate authority: 80 points
- Freeze authority: 70 points
- Suspicious developer activity: 60 points
