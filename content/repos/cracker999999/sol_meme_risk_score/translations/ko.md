<!-- Keep these links. Translations will automatically update with the README. -->
[Deutsch](https://www.readme-i18n.com/cracker999999/sol_meme_risk_score?lang=de) | 
[English](https://www.readme-i18n.com/cracker999999/sol_meme_risk_score?lang=en) | 
[Español](https://www.readme-i18n.com/cracker999999/sol_meme_risk_score?lang=es) | 
[français](https://www.readme-i18n.com/cracker999999/sol_meme_risk_score?lang=fr) | 
[日本語](https://www.readme-i18n.com/cracker999999/sol_meme_risk_score?lang=ja) | 
[한국어](https://www.readme-i18n.com/cracker999999/sol_meme_risk_score?lang=ko) | 
[Português](https://www.readme-i18n.com/cracker999999/sol_meme_risk_score?lang=pt) | 
[Русский](https://www.readme-i18n.com/cracker999999/sol_meme_risk_score?lang=ru)

# Solana Meme 리스크 점수 평가 시스템

Cloudflare Worker를 기반으로 구축된 Solana 토큰 리스크 점수 평가 시스템으로, Jupiter Ultra Shield API를 활용하여 리스크를 평가합니다.

## 주요 기능

- ✅ Jupiter Ultra Shield API와 연동하여 토큰 리스크 태그 수집
- ✅ 리스크 가중치 모델을 정의하여 태그를 정량적으로 점수화
- ✅ 가중 합산 메커니즘을 적용해 총 리스크 점수(0-500) 출력
- ✅ 자동 등급 분류 (Critical / Warning / Info)
- ✅ 경량 API 서비스
- ✅ CORS 지원으로 프론트엔드 친화적

## 개발

```bash
# Installation Dependency 
npm install

# Local dev
npm run dev

# Deploy to Cloudflare
npm run publish
```

## API 사용법

### 토큰 리스크 점수 조회

```
GET /api/risk-score/:mint

Example: /api/risk-score/7xKXtg2CW87d97TXJSDpbD5jBkheTqA83TZRuJosgAsU
```

### 응답 예시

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

## 리스크 점수 설명

총점 범위: 0-500점, 점수가 높을수록 리스크가 큽니다.

### 리스크 등급
- CRITICAL (≥200점): 매우 높은 위험, 회피 권장
- WARNING (≥100점): 높은 위험, 주의 필요
- INFO (<100점): 낮은 위험, 참고용

### 주요 리스크 유형 가중치
- 매도 불가(허니팟): 100점
- 전송 불가: 90점
- 영구 위임 권한: 80점
- 동결 권한: 70점
- 의심스러운 개발자 활동: 60점
