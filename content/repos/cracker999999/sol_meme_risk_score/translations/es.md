<!-- Keep these links. Translations will automatically update with the README. -->
[Deutsch](https://www.readme-i18n.com/cracker999999/sol_meme_risk_score?lang=de) | 
[English](https://www.readme-i18n.com/cracker999999/sol_meme_risk_score?lang=en) | 
[Español](https://www.readme-i18n.com/cracker999999/sol_meme_risk_score?lang=es) | 
[français](https://www.readme-i18n.com/cracker999999/sol_meme_risk_score?lang=fr) | 
[日本語](https://www.readme-i18n.com/cracker999999/sol_meme_risk_score?lang=ja) | 
[한국어](https://www.readme-i18n.com/cracker999999/sol_meme_risk_score?lang=ko) | 
[Português](https://www.readme-i18n.com/cracker999999/sol_meme_risk_score?lang=pt) | 
[Русский](https://www.readme-i18n.com/cracker999999/sol_meme_risk_score?lang=ru)

# Sistema de puntuación de riesgo para memes de Solana

Un sistema de puntuación de riesgo de tokens de Solana construido sobre Cloudflare Worker, que utiliza la API Jupiter Ultra Shield para la evaluación de riesgos.

## Características

- ✅ Integración con la API Jupiter Ultra Shield para obtener etiquetas de riesgo del token
- ✅ Definición de un modelo de ponderación de riesgo para puntuar cuantitativamente las etiquetas
- ✅ Aplicación de un mecanismo de suma ponderada para generar la puntuación total de riesgo (0-500)
- ✅ Clasificación automática (Critical / Warning / Info)
- ✅ Servicio de API ligero
- ✅ Soporte de CORS, amigable para el frontend

## Desarrollo

```bash
# Installation Dependency 
npm install

# Local dev
npm run dev

# Deploy to Cloudflare
npm run publish
```

## Uso de la API

### Obtener puntuación de riesgo del token

```
GET /api/risk-score/:mint

Example: /api/risk-score/7xKXtg2CW87d97TXJSDpbD5jBkheTqA83TZRuJosgAsU
```

### Ejemplo de respuesta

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

## Explicación de la puntuación de riesgo

Rango total: 0-500 puntos; cuanto mayor sea la puntuación, mayor es el riesgo.

### Niveles de riesgo
- CRITICAL (≥200 puntos): Riesgo extremadamente alto, se recomienda evitarlo
- WARNING (≥100 puntos): Riesgo alto, se requiere precaución
- INFO (<100 puntos): Riesgo bajo, solo como referencia

### Pesos de los principales tipos de riesgo
- No vendible (Honeypot): 100 puntos
- No transferible: 90 puntos
- Autoridad de delegación permanente: 80 puntos
- Autoridad de congelación: 70 puntos
- Actividad sospechosa del desarrollador: 60 puntos
