# XAUUSD Trainer

![XAUUSD Trainer Banner](assets/readme-banner.jpg)

<div align="center">

🌐 <strong>Sprachen</strong><br/>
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

Ein Replay-basierter **XAUUSD-Handelssimulator**, der für ein einziges Ziel entwickelt wurde: Ausführung und Risikokontrolle trainieren, ohne zukünftige Kerzen preiszugeben.

- 🧠 Fokus: Disziplin, Anti-Cheat-Replay, Risikobewusstsein
- 🛠 Stack: FastAPI + Next.js + lightweight-charts

## ✨ Funktionen

- 🎲 Zufälliger historischer Startpunkt pro Sitzung
- ⏩ Zeitschritte: `+1M / +5M / +15M / +1H`
- 🕯 Zeitrahmen: `1M / 5M / 15M / 1H / 4H / 1D`
- 🔐 Benutzername + Passwort-Authentifizierung (neue Benutzer erhalten ein einmalig generiertes Passwort)
- ⚡ Backend-Vorspul-Abrechnung bis `SL / TP / stop_out / data_end`
- 📈 Persönliche Statistiken: Trefferquote, Sharpe, Gesamt-PnL
- 🏆 Globale Bestenliste
- 🌍 Frontend-i18n (Chinesisch / Englisch)

## 🧱 Tech Stack

- Backend: `FastAPI` + `SQLite`
- Frontend: `Next.js 14` + `TypeScript` + `tailwindcss`
- Charting: `TradingView lightweight-charts`

## 🗂 Projektstruktur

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

## 🚀 Schnellstart

### 1) Backend

```bash
cd backend
pip install -r requirements.txt
python main.py
```

Backend: `http://localhost:28761`

### 2) Frontend

```bash
cd frontend
npm install
npm run dev
```

Frontend: `http://localhost:3000`

`/api/*` wird über `next.config.js` weitergeleitet:

- Lokaler Standard: `http://localhost:28761/api/*`
- Produktion: `BACKEND_API_BASE` setzen (Beispiel: `https://api.your-domain.com`)

### 3) Backend (Docker Compose)

```bash
cp .env.example .env
# ensure your 1-minute data file exists:
# ./deploy/data/XAUUSD_1M.parquet
docker compose up -d --build backend
```

Falls Ihr Datenverzeichnis an einem anderen Ort liegt, setzen Sie `HOST_DATA_DIR` in `.env` auf einen absoluten Pfad.

## 🔐 Authentifizierung

- Ein neuer Benutzername (3–24 Buchstaben/Zahlen/Unterstrich) erstellt automatisch ein Konto
- Für neue Benutzer wird ein 12-stelliges Einmalpasswort generiert
- Speichern Sie es sofort (kopieren/Screenshot)
- Das Auth-Token wird serverseitig gehasht und ist `90` Tage gültig

## 📊 Markt- & Risikoregeln

- Symbol: `XAUUSD`
- Kontraktgröße: `1 lot = 100 oz`
- Fester Spread: `$0.20` (20 Punkte)
- Mindest-Lot: `0.01`
- Minimales Startguthaben: `$10`
- Max. Trades pro Spiel: `10`

In diesem Projekt verwendetes Margin-Modell:

- Gold-Margin: `1 lot = $1000` (also `0.01 lot = $10`)
- Einstieg erfordert: `balance >= required margin`
- Margin-Quote: `equity / used margin * 100%`
- Stop-out-Schwelle: `<= 30%`

Preiskoordinate:

- Chart/K-Line = `Bid`
- `Ask = Bid + 0.20`
- Kauf-Einstieg verwendet `Ask`, Verkauf-Einstieg verwendet `Bid`
- Frontend-Eingabe für `SL/TP` verwendet die `Bid`-Koordinate

## 🛡 Anti-Cheat-Design

- Jede Sitzung hat eine strikte `current_time`-Grenze
- Die K-Line-API gibt nur Daten `<= current_time` zurück
- Die Step-API gibt nur inkrementelle 1M-Kerzen zurück
- Der zufällige Start schließt die ersten `5000` und letzten `10000` Kerzen aus

## 🧩 API-Endpunkte

- `POST /api/auth/login`
- `GET /api/auth/me`
- `GET /api/stats/me`
- `GET /api/leaderboard`
- `POST /api/game/start`
- `GET /api/market/klines`
- `POST /api/game/step`
- `POST /api/trade/order`
- `GET /api/game/session/{session_id}`

## 📌 Wichtige Hinweise

- Der Sitzungszustand wird im Arbeitsspeicher gecacht und bei Cache-Miss/Neustart aus der DB wiederhergestellt
- Benutzer/Sitzungen/Trades/Schritte/Logs werden in SQLite unter `DB_PATH` gespeichert (Standard `backend/trainer.db`, Compose: `/app/data/trainer.db`)
- CORS ist derzeit freizügig (`allow_origins=["*"]`) und sollte in der Produktion eingeschränkt werden
- Dieses Projekt dient nur zu Trainings- und Forschungszwecken und stellt keine Anlageberatung dar

## 🗺 Produktions-Checkliste

- Strikte CORS-Allow-List
- API-Ratenbegrenzung
- Härtung von Deployment und Netzwerkgrenzen
- Monitoring- und Audit-Strategie

## 🧭 Persönliche Geschichte

Ich habe diese Plattform wegen einer Erfahrung in meiner eigenen Familie entwickelt.  
Mein Vater handelt schon lange mit XAUUSD. Er glaubt fest an seine Methode und sagt oft, er könne ein paar hundert Dollar am Tag verdienen.  
Doch über einen längeren Zeitraum betrachtet lag sein kumulierter Verlust bereits bei über $8,000.

Auch ich wurde in diesen Markt hineingezogen.  
Der Anfang sah großartig aus. In nur wenigen Tagen stieg mein Konto von $3,000 auf $9,000+, und es war leicht zu glauben, ich hätte es endlich verstanden.  
Dann kam die extreme Bewegung vom 29. Januar 2026 bis 2. Februar 2026. Gold fiel stark, der Großteil des Gewinns wurde ausgelöscht, und das Konto stand kurz vor einem Margin Call.

Danach musste ich mich einer Tatsache stellen:  
Der schwierigste Teil des Tradings ist es, dauerhaft einen klaren Kopf zu bewahren.  
Deshalb habe ich diese Plattform gebaut.  
Ich möchte, dass sie Menschen von Emotionen zurück zu Regeln führt und Ausführung sowie Risikokontrolle in einer wiederholbaren Umgebung trainiert.  
Ich habe sie zuerst für meinen Vater gebaut – und als Erinnerung für mich selbst.

## 🤝 Affiliate-Hinweis

Ich bin dem Upway-Affiliate-Programm beigetreten.  
Wenn Sie eine Live-/Demo-Plattform für den Goldhandel suchen, können Sie meinen Empfehlungslink verwenden:

https://login.jrjr.com/#/user/reg/tjsid=851345

Wenn Sie sich über diesen Link registrieren, erhalte ich möglicherweise eine Affiliate-Provision.  
Vielen Dank für Ihre Unterstützung dieses Projekts ❤️
