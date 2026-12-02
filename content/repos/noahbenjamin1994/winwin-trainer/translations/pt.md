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

Um **simulador de trading de XAUUSD** baseado em replay, construído com um único objetivo: treinar execução e controle de risco sem vazar candles futuros.

- 🧠 Foco: disciplina, replay anti-trapaça, consciência de risco
- 🛠 Stack: FastAPI + Next.js + lightweight-charts

## ✨ Recursos

- 🎲 Início histórico aleatório por sessão
- ⏩ Avanço no tempo: `+1M / +5M / +15M / +1H`
- 🕯 Tempos gráficos: `1M / 5M / 15M / 1H / 4H / 1D`
- 🔐 Autenticação por usuário + senha (novos usuários recebem uma senha gerada de uso único)
- ⚡ Liquidação rápida no backend até `SL / TP / stop_out / data_end`
- 📈 Estatísticas pessoais: taxa de acerto, Sharpe, PnL total
- 🏆 Ranking global
- 🌍 Internacionalização no frontend (chinês / inglês)

## 🧱 Stack tecnológica

- Backend: `FastAPI` + `SQLite`
- Frontend: `Next.js 14` + `TypeScript` + `tailwindcss`
- Gráficos: `TradingView lightweight-charts`

## 🗂 Estrutura do projeto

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

## 🚀 Início rápido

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

`/api/*` tem proxy configurado por `next.config.js`:

- Padrão local: `http://localhost:28761/api/*`
- Produção: defina `BACKEND_API_BASE` (exemplo: `https://api.your-domain.com`)

### 3) Backend (Docker Compose)

```bash
cp .env.example .env
# ensure your 1-minute data file exists:
# ./deploy/data/XAUUSD_1M.parquet
docker compose up -d --build backend
```

Se o seu diretório de dados estiver em outro lugar, defina `HOST_DATA_DIR` em `.env` como um caminho absoluto.

## 🔐 Autenticação

- Novo nome de usuário (3–24 letras/números/sublinhado) cria uma conta automaticamente
- Uma senha de uso único de 12 caracteres é gerada para novos usuários
- Salve-a imediatamente (copie/tire print)
- O token de autenticação sofre hash no servidor e é válido por `90` dias

## 📊 Regras de mercado e risco

- Símbolo: `XAUUSD`
- Tamanho do contrato: `1 lot = 100 oz`
- Spread fixo: `$0.20` (20 pontos)
- Lote mínimo: `0.01`
- Saldo inicial mínimo: `$10`
- Máximo de operações por jogo: `10`

Modelo de margem usado neste projeto:

- Margem do ouro: `1 lot = $1000` (portanto `0.01 lot = $10`)
- A entrada exige: `balance >= required margin`
- Índice de margem: `equity / used margin * 100%`
- Gatilho de stop-out: `<= 30%`

Coordenada de preço:

- Gráfico/K-line = `Bid`
- `Ask = Bid + 0.20`
- Entrada de compra usa `Ask`, entrada de venda usa `Bid`
- A entrada de `SL/TP` no frontend usa a coordenada `Bid`

## 🛡 Design anti-trapaça

- Cada sessão tem um limite estrito de `current_time`
- A API de K-line retorna apenas dados `<= current_time`
- A API de step retorna apenas barras incrementais de 1M
- O início aleatório exclui as primeiras `5000` e as últimas `10000` barras

## 🧩 Endpoints da API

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

- O estado da sessão é armazenado em cache na memória e recuperável do banco de dados em caso de falha de cache ou reinicialização
- Usuários/sessões/operações/etapas/logs persistem no SQLite em `DB_PATH` (padrão `backend/trainer.db`, compose: `/app/data/trainer.db`)
- O CORS está atualmente permissivo (`allow_origins=["*"]`) e deve ser restringido em produção
- Este projeto é apenas para uso em treinamento e pesquisa, não constituindo aconselhamento de investimento

## 🗺 Checklist de produção

- Lista estrita de origens permitidas no CORS
- Limitação de taxa da API
- Endurecimento de implantação e limites de rede
- Estratégia de monitoramento e auditoria

## 🧭 História pessoal

Construí esta plataforma por causa de uma experiência na minha própria família.  
Meu pai opera XAUUSD há muito tempo. Ele acredita fortemente em seu método e costuma dizer que consegue ganhar algumas centenas de dólares por dia.  
Mas, em uma janela mais longa, sua perda acumulada já ultrapassava $8,000.

Eu também fui atraído para esse mercado.  
O começo parecia ótimo. Em apenas alguns dias, minha conta foi de $3,000 para $9,000+, e era fácil acreditar que eu finalmente havia entendido o mercado.  
Então veio o movimento extremo de 29 de janeiro de 2026 a 2 de fevereiro de 2026. O ouro caiu forte, a maior parte do lucro foi apagada e a conta chegou perto de uma chamada de margem.

Depois disso, tive que encarar um fato:  
a parte mais difícil do trading é manter a mente clara ao longo do tempo.  
Por isso construí esta plataforma.  
Quero que ela tire as pessoas da emoção e as leve para as regras, treinando execução e controle de risco em um ambiente reproduzível.  
Construí primeiro para o meu pai e como um lembrete para mim mesmo.

## 🤝 Divulgação de afiliados

Entrei para o programa de afiliados da Upway.  
Se você estiver procurando uma plataforma real/demo de negociação de ouro, pode usar meu link de indicação:

https://login.jrjr.com/#/user/reg/tjsid=851345

Se você se cadastrar por meio deste link, posso receber uma comissão de afiliado.  
Obrigado por apoiar este projeto ❤️
