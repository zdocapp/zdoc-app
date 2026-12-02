<!-- Keep these links. Translations will automatically update with the README. -->
[Deutsch](https://www.readme-i18n.com/cracker999999/sol_meme_risk_score?lang=de) | 
[English](https://www.readme-i18n.com/cracker999999/sol_meme_risk_score?lang=en) | 
[Español](https://www.readme-i18n.com/cracker999999/sol_meme_risk_score?lang=es) | 
[français](https://www.readme-i18n.com/cracker999999/sol_meme_risk_score?lang=fr) | 
[日本語](https://www.readme-i18n.com/cracker999999/sol_meme_risk_score?lang=ja) | 
[한국어](https://www.readme-i18n.com/cracker999999/sol_meme_risk_score?lang=ko) | 
[Português](https://www.readme-i18n.com/cracker999999/sol_meme_risk_score?lang=pt) | 
[Русский](https://www.readme-i18n.com/cracker999999/sol_meme_risk_score?lang=ru)

# Solana-Meme-Risikobewertungssystem

Ein auf Cloudflare Worker basierendes Risikobewertungssystem für Solana-Token, das die Jupiter Ultra Shield API zur Risikoeinschätzung nutzt.

## Funktionen

- ✅ Anbindung an die Jupiter Ultra Shield API zum Abrufen von Token-Risikotags
- ✅ Definition eines Risikogewichtungsmodells zur quantitativen Bewertung der Tags
- ✅ Anwendung einer gewichteten Summierung zur Ausgabe eines Gesamtrisikoscores (0–500)
- ✅ Automatische Einstufung (Critical / Warning / Info)
- ✅ Leichtgewichtiger API-Dienst
- ✅ CORS-Unterstützung, frontendfreundlich

## Entwicklung

```bash
# Installation Dependency 
npm install

# Local dev
npm run dev

# Deploy to Cloudflare
npm run publish
```

## API-Nutzung

### Token-Risikoscore abrufen

```
GET /api/risk-score/:mint

Example: /api/risk-score/7xKXtg2CW87d97TXJSDpbD5jBkheTqA83TZRuJosgAsU
```

### Beispielantwort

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

## Erläuterung zum Risikoscore

Gesamtpunktzahl: 0–500 Punkte; je höher die Punktzahl, desto größer das Risiko.

### Risikostufen
- CRITICAL (≥200 Punkte): Extrem hohes Risiko, Vermeidung empfohlen
- WARNING (≥100 Punkte): Hohes Risiko, Vorsicht geboten
- INFO (<100 Punkte): Geringes Risiko, zur Orientierung

### Gewichtung der wichtigsten Risikotypen
- Nicht verkaufbar (Honeypot): 100 Punkte
- Nicht übertragbar: 90 Punkte
- Dauerhafte Delegierungsberechtigung: 80 Punkte
- Einfrierberechtigung: 70 Punkte
- Verdächtige Entwickleraktivität: 60 Punkte
