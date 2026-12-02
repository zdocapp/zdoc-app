# XAUUSD Trainer

![XAUUSD Trainer Banner](assets/readme-banner.jpg)

<div align="center">

🌐 <strong>Idiomas</strong><br/>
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

Un **simulador de trading de XAUUSD** basado en repetición diseñado con un único propósito: entrenar la ejecución y el control de riesgos sin filtrar velas futuras.

- 🧠 Enfoque: disciplina, repetición anti-trampas, conciencia del riesgo
- 🛠 Stack: FastAPI + Next.js + lightweight-charts

## ✨ Características

- 🎲 Inicio histórico aleatorio por sesión
- ⏩ Avance temporal: `+1M / +5M / +15M / +1H`
- 🕯 Marcos temporales: `1M / 5M / 15M / 1H / 4H / 1D`
- 🔐 Autenticación con usuario + contraseña (los nuevos usuarios reciben una contraseña generada de un solo uso)
- ⚡ Liquidación rápida en el backend hasta `SL / TP / stop_out / data_end`
- 📈 Estadísticas personales: tasa de acierto, Sharpe, PnL total
- 🏆 Clasificación global
- 🌍 Internacionalización del frontend (chino / inglés)

## 🧱 Stack tecnológico

- Backend: `FastAPI` + `SQLite`
- Frontend: `Next.js 14` + `TypeScript` + `tailwindcss`
- Gráficos: `TradingView lightweight-charts`

## 🗂 Estructura del proyecto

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

## 🚀 Inicio rápido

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

`/api/*` se redirige mediante `next.config.js`:

- Valor predeterminado local: `http://localhost:28761/api/*`
- Producción: configura `BACKEND_API_BASE` (ejemplo: `https://api.your-domain.com`)

### 3) Backend (Docker Compose)

```bash
cp .env.example .env
# ensure your 1-minute data file exists:
# ./deploy/data/XAUUSD_1M.parquet
docker compose up -d --build backend
```

Si tu directorio de datos está en otra ubicación, configura `HOST_DATA_DIR` en `.env` con una ruta absoluta.

## 🔐 Autenticación

- Un nuevo nombre de usuario (3–24 letras/números/guion bajo) crea automáticamente una cuenta
- Se genera una contraseña de un solo uso de 12 caracteres para nuevos usuarios
- Guárdala de inmediato (copiar/captura de pantalla)
- El token de autenticación se cifra con hash en el servidor y es válido durante `90` días

## 📊 Reglas de mercado y riesgo

- Símbolo: `XAUUSD`
- Tamaño de contrato: `1 lot = 100 oz`
- Spread fijo: `$0.20` (20 puntos)
- Lote mínimo: `0.01`
- Saldo inicial mínimo: `$10`
- Máximo de operaciones por partida: `10`

Modelo de margen utilizado en este proyecto:

- Margen del oro: `1 lot = $1000` (por lo que `0.01 lot = $10`)
- La entrada requiere: `balance >= required margin`
- Ratio de margen: `equity / used margin * 100%`
- Activación de stop-out: `<= 30%`

Coordenada de precio:

- Gráfico/vela = `Bid`
- `Ask = Bid + 0.20`
- La entrada de compra usa `Ask`, la entrada de venta usa `Bid`
- La entrada de `SL/TP` en el frontend usa la coordenada `Bid`

## 🛡 Diseño anti-trampas

- Cada sesión tiene un límite estricto de `current_time`
- La API de velas solo devuelve datos `<= current_time`
- La API de avance solo devuelve barras incrementales de 1M
- El inicio aleatorio excluye las primeras `5000` y las últimas `10000` barras

## 🧩 Endpoints de la API

- `POST /api/auth/login`
- `GET /api/auth/me`
- `GET /api/stats/me`
- `GET /api/leaderboard`
- `POST /api/game/start`
- `GET /api/market/klines`
- `POST /api/game/step`
- `POST /api/trade/order`
- `GET /api/game/session/{session_id}`

## 📌 Notas importantes

- El estado de la sesión se almacena en caché en memoria y se recupera de la BD ante fallos de caché o reinicios
- Los usuarios/sesiones/operaciones/pasos/registros persisten en SQLite en `DB_PATH` (por defecto `backend/trainer.db`, compose: `/app/data/trainer.db`)
- CORS es actualmente permisivo (`allow_origins=["*"]`) y debe restringirse en producción
- Este proyecto es solo para entrenamiento e investigación, no constituye asesoramiento de inversión

## 🗺 Lista de verificación para producción

- Lista estricta de orígenes permitidos en CORS
- Limitación de tasa de API
- Endurecimiento de despliegue y límites de red
- Estrategia de monitoreo y auditoría

## 🧭 Historia personal

Construí esta plataforma por una experiencia en mi propia familia.  
Mi padre ha operado XAUUSD durante mucho tiempo. Cree firmemente en su método y suele decir que puede ganar unos cientos de dólares al día.  
Pero en una ventana de tiempo más larga, su pérdida acumulada ya superaba los $8,000.

Yo también me vi arrastrado a este mercado.  
El comienzo parecía excelente. En pocos días, mi cuenta pasó de $3,000 a $9,000+, y era fácil creer que por fin lo había descifrado.  
Luego llegó el movimiento extremo del 29 de enero de 2026 al 2 de febrero de 2026. El oro cayó con fuerza, la mayor parte de la ganancia se borró y la cuenta estuvo cerca de un margin call.

Después de eso, tuve que afrontar una realidad:  
lo más difícil del trading es mantener la cabeza fría a lo largo del tiempo.  
Por eso construí esta plataforma.  
Quiero que aleje a las personas de las emociones hacia las reglas, y que entrene la ejecución y el control de riesgos en un entorno repetible.  
La construí primero para mi padre, y como recordatorio para mí mismo.

## 🤝 Divulgación de afiliados

Me uní al programa de afiliados de Upway.  
Si buscas una plataforma de trading de oro real/demo, puedes usar mi enlace de referido:

https://login.jrjr.com/#/user/reg/tjsid=851345

Si te registras mediante este enlace, puedo recibir una comisión de afiliado.  
Gracias por apoyar este proyecto ❤️
