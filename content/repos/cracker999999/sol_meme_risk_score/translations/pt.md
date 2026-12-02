<!-- Keep these links. Translations will automatically update with the README. -->
[Deutsch](https://www.readme-i18n.com/cracker999999/sol_meme_risk_score?lang=de) | 
[English](https://www.readme-i18n.com/cracker999999/sol_meme_risk_score?lang=en) | 
[Español](https://www.readme-i18n.com/cracker999999/sol_meme_risk_score?lang=es) | 
[français](https://www.readme-i18n.com/cracker999999/sol_meme_risk_score?lang=fr) | 
[日本語](https://www.readme-i18n.com/cracker999999/sol_meme_risk_score?lang=ja) | 
[한국어](https://www.readme-i18n.com/cracker999999/sol_meme_risk_score?lang=ko) | 
[Português](https://www.readme-i18n.com/cracker999999/sol_meme_risk_score?lang=pt) | 
[Русский](https://www.readme-i18n.com/cracker999999/sol_meme_risk_score?lang=ru)

# Sistema de pontuação de risco para memes da Solana

Um sistema de pontuação de risco para tokens Solana construído sobre Cloudflare Worker, utilizando a API Jupiter Ultra Shield para avaliação de risco.

## Recursos

- ✅ Integração com a API Jupiter Ultra Shield para obter tags de risco do token
- ✅ Definição de um modelo de pesos de risco para pontuar quantitativamente as tags
- ✅ Aplicação de um mecanismo de soma ponderada para gerar a pontuação total de risco (0-500)
- ✅ Classificação automática (Critical / Warning / Info)
- ✅ Serviço de API leve
- ✅ Suporte a CORS, amigável para o frontend

## Desenvolvimento

```bash
# Installation Dependency 
npm install

# Local dev
npm run dev

# Deploy to Cloudflare
npm run publish
```

## Uso da API

### Obter pontuação de risco do token

```
GET /api/risk-score/:mint

Example: /api/risk-score/7xKXtg2CW87d97TXJSDpbD5jBkheTqA83TZRuJosgAsU
```

### Exemplo de resposta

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

## Explicação da pontuação de risco

Faixa da pontuação total: 0-500 pontos; quanto maior a pontuação, maior o risco.

### Níveis de risco
- CRITICAL (≥200 pontos): Risco extremamente alto, recomenda-se evitar
- WARNING (≥100 pontos): Risco alto, requer cautela
- INFO (<100 pontos): Risco baixo, apenas para referência

### Pesos dos principais tipos de risco
- Não vendável (Honeypot): 100 pontos
- Não transferível: 90 pontos
- Autoridade de delegação permanente: 80 pontos
- Autoridade de congelamento: 70 pontos
- Atividade suspeita do desenvolvedor: 60 pontos
