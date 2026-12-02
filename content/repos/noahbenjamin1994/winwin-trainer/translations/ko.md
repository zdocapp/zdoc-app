# XAUUSD Trainer

![XAUUSD Trainer Banner](assets/readme-banner.jpg)

<div align="center">

🌐 <strong>언어</strong><br/>
[中文](https://www.zdoc.app/zh/noahbenjamin1994/winwin-trainer) ·
[日本語](https://www.zdoc.app/ja/noahbenjamin1994/winwin-trainer) ·
[한국어](https://www.zdoc.app/ko/noahbenjamin1994/winwin-trainer) ·
[Español](https://www.zdoc.app/es/noahbenjamin1994/winwin-trainer) ·
[Français](https://www.zdoc.app/fr/noahbenjamin1994/winwin-trainer) ·
[Deutsch](https://www.zdoc.app/de/noahbenjamin1994/winwin-trainer) ·
[Русский](https://www.zdoc.app/ru/noahbenjamin1994/winwin-trainer) ·
[Português](https://www.zdoc.app/pt/noahbenjamin1994/winwin-trainer) ·
[العربية](https://www.zdoc.app/ar/noahbenjamin1994/winwin-trainer)

</div>

미래 캔들을 유출하지 않고 실행력과 리스크 관리를 훈련하는 단 하나의 목적을 위해 만들어진 리플레이 기반 **XAUUSD 트레이딩 시뮬레이터**입니다.

- 🧠 핵심: 규율, 안티 치트 리플레이, 리스크 인식
- 🛠 스택: FastAPI + Next.js + lightweight-charts

## ✨ 기능

- 🎲 세션마다 무작위 과거 시작 시점
- ⏩ 시간 이동: `+1M / +5M / +15M / +1H`
- 🕯 타임프레임: `1M / 5M / 15M / 1H / 4H / 1D`
- 🔐 사용자 이름 + 비밀번호 인증 (신규 사용자에게 일회용 생성 비밀번호 제공)
- ⚡ `SL / TP / stop_out / data_end`까지 백엔드 고속 정산
- 📈 개인 통계: 승률, 샤프 지수, 총 PnL
- 🏆 글로벌 리더보드
- 🌍 프론트엔드 다국어 지원 (중국어 / 영어)

## 🧱 기술 스택

- 백엔드: `FastAPI` + `SQLite`
- 프론트엔드: `Next.js 14` + `TypeScript` + `tailwindcss`
- 차트: `TradingView lightweight-charts`

## 🗂 프로젝트 구조

```text
xauusd_trainer/
├── .env.example
├── docker-compose.yml
├── backend/
│   ├── Dockerfile
│   ├── main.py
│   └── requirements.txt
├── deploy/
│   └── data/
│       └── XAUUSD_1M.parquet
├── frontend/
│   ├── app/
│   ├── components/
│   ├── lib/
│   └── next.config.js
├── assets/
│   └── readme-banner.jpg
└── README.md
```

## 🚀 빠른 시작

### 1) 백엔드

```bash
cd backend
pip install -r requirements.txt
python main.py
```

백엔드: `http://localhost:28761`

### 2) 프론트엔드

```bash
cd frontend
npm install
npm run dev
```

프론트엔드: `http://localhost:3000`

`/api/*`는 `next.config.js`에 의해 프록시됩니다:

- 로컬 기본값: `http://localhost:28761/api/*`
- 프로덕션: `BACKEND_API_BASE` 설정 (예: `https://api.your-domain.com`)

### 3) 백엔드 (Docker Compose)

```bash
cp .env.example .env
# ensure your 1-minute data file exists:
# ./deploy/data/XAUUSD_1M.parquet
docker compose up -d --build backend
```

데이터 디렉터리가 다른 곳에 있다면 `.env`에서 `HOST_DATA_DIR`을 절대 경로로 설정하세요.

## 🔐 인증

- 새 사용자 이름(영문/숫자/밑줄 3~24자)을 입력하면 계정이 자동으로 생성됩니다
- 신규 사용자에게는 12자리 일회용 비밀번호가 생성됩니다
- 즉시 저장하세요 (복사/스크린샷)
- 인증 토큰은 서버 측에서 해시 처리되며 `90`일간 유효합니다

## 📊 시장 및 리스크 규칙

- 심볼: `XAUUSD`
- 계약 크기: `1 lot = 100 oz`
- 고정 스프레드: `$0.20` (20포인트)
- 최소 랏: `0.01`
- 최소 초기 잔고: `$10`
- 게임당 최대 거래 횟수: `10`

이 프로젝트에서 사용하는 마진 모델:

- 골드 마진: `1 lot = $1000` (따라서 `0.01 lot = $10`)
- 진입 조건: `balance >= required margin`
- 마진 비율: `equity / used margin * 100%`
- 스톱아웃 발동: `<= 30%`

가격 좌표:

- 차트/K-line = `Bid`
- `Ask = Bid + 0.20`
- 매수 진입은 `Ask`, 매도 진입은 `Bid` 사용
- 프론트엔드 `SL/TP` 입력은 `Bid` 좌표 사용

## 🛡 안티 치트 설계

- 각 세션에는 엄격한 `current_time` 경계가 있습니다
- K-line API는 `<= current_time` 데이터만 반환합니다
- Step API는 증분 1M 바만 반환합니다
- 무작위 시작은 처음 `5000`개 및 마지막 `10000`개 바를 제외합니다

## 🧩 API 엔드포인트

- `POST /api/auth/login`
- `GET /api/auth/me`
- `GET /api/stats/me`
- `GET /api/leaderboard`
- `POST /api/game/start`
- `GET /api/market/klines`
- `POST /api/game/step`
- `POST /api/trade/order`
- `GET /api/game/session/{session_id}`

## 📌 중요 참고 사항

- 세션 상태는 메모리에 캐시되며 캐시 미스 또는 재시작 시 DB에서 복구할 수 있습니다
- 사용자/세션/거래/스텝/로그는 `DB_PATH`의 SQLite에 저장됩니다 (기본값 `backend/trainer.db`, compose: `/app/data/trainer.db`)
- 현재 CORS는 허용 범위가 넓으므로(`allow_origins=["*"]`) 프로덕션에서는 제한해야 합니다
- 이 프로젝트는 훈련 및 연구 목적 전용이며 투자 조언이 아닙니다

## 🗺 프로덕션 체크리스트

- 엄격한 CORS 허용 목록
- API 속도 제한
- 배포 및 네트워크 경계 강화
- 모니터링 및 감사 전략

## 🧭 개인적인 이야기

저는 가족의 경험 때문에 이 플랫폼을 만들었습니다.  
아버지는 오랫동안 XAUUSD를 거래해 오셨습니다. 자신의 방식을 굳게 믿으셨고, 하루에 수백 달러를 벌 수 있다고 자주 말씀하셨습니다.  
하지만 더 긴 기간으로 보면 누적 손실이 이미 $8,000을 넘었습니다.

저 역시 이 시장에 발을 들이게 되었습니다.  
처음에는 아주 좋아 보였습니다. 불과 며칠 만에 계좌가 $3,000에서 $9,000+로 불어났고, 마침내 원리를 깨달았다고 믿기 쉬웠습니다.  
그러다 2026년 1월 29일부터 2026년 2월 2일까지의 극단적인 변동이 찾아왔습니다. 금값이 급락하면서 수익의 대부분이 사라졌고, 계좌는 마진콜 직전까지 갔습니다.

그 후 저는 한 가지 사실을 직시해야 했습니다:  
트레이딩에서 가장 어려운 것은 시간이 지나도 냉정함을 유지하는 것입니다.  
그래서 저는 이 플랫폼을 만들었습니다.  
사람들을 감정에서 규칙으로 되돌리고, 리플레이 가능한 환경에서 실행과 리스크 관리를 훈련할 수 있게 하고 싶습니다.  
먼저 아버지를 위해, 그리고 저 자신을 위한 다짐으로 만들었습니다.

## 🤝 제휴 공시

저는 Upway 제휴 프로그램에 참여했습니다.  
실거래/모의 금 거래 플랫폼을 찾고 계신다면 제 추천 링크를 이용하실 수 있습니다:

https://login.jrjr.com/#/user/reg/tjsid=851345

이 링크를 통해 가입하시면 제가 제휴 수수료를 받을 수 있습니다.  
이 프로젝트를 응원해 주셔서 감사합니다 ❤️
