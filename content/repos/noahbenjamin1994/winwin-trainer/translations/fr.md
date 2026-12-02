# XAUUSD Trainer

![XAUUSD Trainer Banner](assets/readme-banner.jpg)

<div align="center">

🌐 <strong>Langues</strong><br/>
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

Un **simulateur de trading XAUUSD** basé sur la relecture historique, conçu pour un seul objectif : entraîner l'exécution et le contrôle des risques sans divulguer les bougies futures.

- 🧠 Priorités : discipline, relecture anti-triche, conscience du risque
- 🛠 Stack : FastAPI + Next.js + lightweight-charts

## ✨ Fonctionnalités

- 🎲 Point de départ historique aléatoire par session
- ⏩ Pas de temps : `+1M / +5M / +15M / +1H`
- 🕯 Unités de temps : `1M / 5M / 15M / 1H / 4H / 1D`
- 🔐 Authentification par nom d'utilisateur + mot de passe (les nouveaux utilisateurs reçoivent un mot de passe unique généré)
- ⚡ Règlement accéléré côté backend jusqu'à `SL / TP / stop_out / data_end`
- 📈 Statistiques personnelles : taux de réussite, Sharpe, PnL total
- 🏆 Classement mondial
- 🌍 Internationalisation du frontend (chinois / anglais)

## 🧱 Stack technique

- Backend : `FastAPI` + `SQLite`
- Frontend : `Next.js 14` + `TypeScript` + `tailwindcss`
- Graphiques : `TradingView lightweight-charts`

## 🗂 Structure du projet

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

## 🚀 Démarrage rapide

### 1) Backend

```bash
cd backend
pip install -r requirements.txt
python main.py
```

Backend : `http://localhost:28761`

### 2) Frontend

```bash
cd frontend
npm install
npm run dev
```

Frontend : `http://localhost:3000`

`/api/*` est redirigé par `next.config.js` :

- Par défaut en local : `http://localhost:28761/api/*`
- Production : définissez `BACKEND_API_BASE` (exemple : `https://api.your-domain.com`)

### 3) Backend (Docker Compose)

```bash
cp .env.example .env
# ensure your 1-minute data file exists:
# ./deploy/data/XAUUSD_1M.parquet
docker compose up -d --build backend
```

Si votre répertoire de données se trouve ailleurs, définissez `HOST_DATA_DIR` dans `.env` sur un chemin absolu.

## 🔐 Authentification

- Un nouveau nom d'utilisateur (3–24 lettres/chiffres/tirets bas) crée automatiquement un compte
- Un mot de passe unique de 12 caractères est généré pour les nouveaux utilisateurs
- Enregistrez-le immédiatement (copie/capture d'écran)
- Le jeton d'authentification est haché côté serveur et valide pendant `90` jours

## 📊 Règles de marché et de risque

- Symbole : `XAUUSD`
- Taille du contrat : `1 lot = 100 oz`
- Spread fixe : `$0.20` (20 points)
- Lot minimum : `0.01`
- Solde initial minimum : `$10`
- Nombre maximal de trades par partie : `10`

Modèle de marge utilisé dans ce projet :

- Marge sur l'or : `1 lot = $1000` (donc `0.01 lot = $10`)
- L'entrée nécessite : `balance >= required margin`
- Ratio de marge : `equity / used margin * 100%`
- Déclenchement du stop-out : `<= 30%`

Coordonnée de prix :

- Graphique/chandelier = `Bid`
- `Ask = Bid + 0.20`
- L'entrée à l'achat utilise `Ask`, l'entrée à la vente utilise `Bid`
- La saisie `SL/TP` du frontend utilise la coordonnée `Bid`

## 🛡 Conception anti-triche

- Chaque session dispose d'une limite stricte `current_time`
- L'API de chandeliers ne renvoie que les données `<= current_time`
- L'API de pas ne renvoie que des barres incrémentales de 1M
- Le départ aléatoire exclut les `5000` premières et `10000` dernières barres

## 🧩 Endpoints de l'API

- `POST /api/auth/login`
- `GET /api/auth/me`
- `GET /api/stats/me`
- `GET /api/leaderboard`
- `POST /api/game/start`
- `GET /api/market/klines`
- `POST /api/game/step`
- `POST /api/trade/order`
- `GET /api/game/session/{session_id}`

## 📌 Notes importantes

- L'état de la session est mis en cache en mémoire et récupérable depuis la base de données en cas d'absence du cache ou de redémarrage
- Les utilisateurs/sessions/trades/pas/journaux sont persistés dans SQLite à `DB_PATH` (par défaut `backend/trainer.db`, compose : `/app/data/trainer.db`)
- CORS est actuellement permissif (`allow_origins=["*"]`) et doit être restreint en production
- Ce projet est destiné uniquement à l'entraînement et à la recherche, et ne constitue pas un conseil en investissement

## 🗺 Liste de contrôle pour la production

- Liste stricte d'origines autorisées CORS
- Limitation de débit de l'API
- Durcissement du déploiement et des frontières réseau
- Stratégie de surveillance et d'audit

## 🧭 Histoire personnelle

J'ai créé cette plateforme suite à une expérience dans ma propre famille.  
Mon père trade le XAUUSD depuis longtemps. Il croit fermement en sa méthode et dit souvent qu'il peut gagner quelques centaines de dollars par jour.  
Mais sur une période plus longue, sa perte cumulée dépassait déjà $8,000.

J'ai moi aussi été entraîné dans ce marché.  
Les débuts semblaient formidables. En quelques jours seulement, mon compte est passé de $3,000 à $9,000+, et il était facile de croire que j'avais enfin tout compris.  
Puis est arrivé le mouvement extrême du 29 janvier 2026 au 2 février 2026. L'or a chuté brutalement, la majeure partie des gains a été effacée et le compte s'est rapproché d'un appel de marge.

Après cela, j'ai dû faire face à un fait :  
le plus difficile dans le trading est de garder les idées claires dans la durée.  
C'est pourquoi j'ai construit cette plateforme.  
Je veux qu'elle ramène les gens de l'émotion vers les règles, et qu'elle entraîne l'exécution et le contrôle des risques dans un environnement rejouable.  
Je l'ai d'abord construite pour mon père, et comme rappel pour moi-même.

## 🤝 Divulgation d'affiliation

J'ai rejoint le programme d'affiliation Upway.  
Si vous recherchez une plateforme de trading sur l'or en réel/démo, vous pouvez utiliser mon lien de parrainage :

https://login.jrjr.com/#/user/reg/tjsid=851345

Si vous vous inscrivez via ce lien, je peux percevoir une commission d'affiliation.  
Merci de soutenir ce projet ❤️
