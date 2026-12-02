<!-- Keep these links. Translations will automatically update with the README. -->
[Deutsch](https://www.readme-i18n.com/cracker999999/sol_meme_risk_score?lang=de) | 
[English](https://www.readme-i18n.com/cracker999999/sol_meme_risk_score?lang=en) | 
[Español](https://www.readme-i18n.com/cracker999999/sol_meme_risk_score?lang=es) | 
[français](https://www.readme-i18n.com/cracker999999/sol_meme_risk_score?lang=fr) | 
[日本語](https://www.readme-i18n.com/cracker999999/sol_meme_risk_score?lang=ja) | 
[한국어](https://www.readme-i18n.com/cracker999999/sol_meme_risk_score?lang=ko) | 
[Português](https://www.readme-i18n.com/cracker999999/sol_meme_risk_score?lang=pt) | 
[Русский](https://www.readme-i18n.com/cracker999999/sol_meme_risk_score?lang=ru)

# Système de notation des risques pour les mèmes Solana

Un système de notation des risques pour les jetons Solana construit sur Cloudflare Worker, utilisant l'API Jupiter Ultra Shield pour l'évaluation des risques.

## Fonctionnalités

- ✅ Connexion à l'API Jupiter Ultra Shield pour récupérer les étiquettes de risque des jetons
- ✅ Définition d'un modèle de pondération des risques pour noter quantitativement les étiquettes
- ✅ Application d'un mécanisme de somme pondérée produisant un score global de risque (0-500)
- ✅ Classification automatique (Critical / Warning / Info)
- ✅ Service d'API léger
- ✅ Prise en charge de CORS, adapté au frontend

## Développement

```bash
# Installation Dependency 
npm install

# Local dev
npm run dev

# Deploy to Cloudflare
npm run publish
```

## Utilisation de l'API

### Obtenir le score de risque d'un jeton

```
GET /api/risk-score/:mint

Example: /api/risk-score/7xKXtg2CW87d97TXJSDpbD5jBkheTqA83TZRuJosgAsU
```

### Exemple de réponse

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

## Explication du score de risque

Plage du score total : 0-500 points ; plus le score est élevé, plus le risque est important.

### Niveaux de risque
- CRITICAL (≥200 points) : Risque extrêmement élevé, il est conseillé de l'éviter
- WARNING (≥100 points) : Risque élevé, prudence requise
- INFO (<100 points) : Risque faible, à titre indicatif

### Pondérations des principaux types de risques
- Non vendable (Honeypot) : 100 points
- Non transférable : 90 points
- Autorité de délégation permanente : 80 points
- Autorité de gel : 70 points
- Activité suspecte du développeur : 60 points
