<!-- Keep these links. Translations will automatically update with the README. -->
[Deutsch](https://www.readme-i18n.com/cracker999999/sol_meme_risk_score?lang=de) | 
[English](https://www.readme-i18n.com/cracker999999/sol_meme_risk_score?lang=en) | 
[Español](https://www.readme-i18n.com/cracker999999/sol_meme_risk_score?lang=es) | 
[français](https://www.readme-i18n.com/cracker999999/sol_meme_risk_score?lang=fr) | 
[日本語](https://www.readme-i18n.com/cracker999999/sol_meme_risk_score?lang=ja) | 
[한국어](https://www.readme-i18n.com/cracker999999/sol_meme_risk_score?lang=ko) | 
[Português](https://www.readme-i18n.com/cracker999999/sol_meme_risk_score?lang=pt) | 
[Русский](https://www.readme-i18n.com/cracker999999/sol_meme_risk_score?lang=ru)

# Система оценки рисков мем-токенов Solana

Система оценки рисков токенов Solana, построенная на Cloudflare Worker с использованием Jupiter Ultra Shield API для анализа рисков.

## Возможности

- ✅ Интеграция с Jupiter Ultra Shield API для получения тегов риска токенов
- ✅ Определение модели весов риска для количественной оценки тегов
- ✅ Применение механизма взвешенного суммирования для расчёта итогового балла риска (0-500)
- ✅ Автоматическая классификация (Critical / Warning / Info)
- ✅ Лёгкий API-сервис
- ✅ Поддержка CORS, удобно для фронтенда

## Разработка

```bash
# Installation Dependency 
npm install

# Local dev
npm run dev

# Deploy to Cloudflare
npm run publish
```

## Использование API

### Получить оценку риска токена

```
GET /api/risk-score/:mint

Example: /api/risk-score/7xKXtg2CW87d97TXJSDpbD5jBkheTqA83TZRuJosgAsU
```

### Пример ответа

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

## Описание оценки риска

Диапазон итоговой оценки: 0-500 баллов; чем выше балл, тем выше риск.

### Уровни риска
- CRITICAL (≥200 баллов): чрезвычайно высокий риск, рекомендуется избегать
- WARNING (≥100 баллов): высокий риск, требуется осторожность
- INFO (<100 баллов): низкий риск, для справки

### Веса основных типов рисков
- Невозможно продать (Honeypot): 100 баллов
- Непередаваемый токен: 90 баллов
- Постоянные права делегирования: 80 баллов
- Права заморозки: 70 баллов
- Подозрительная активность разработчика: 60 баллов
