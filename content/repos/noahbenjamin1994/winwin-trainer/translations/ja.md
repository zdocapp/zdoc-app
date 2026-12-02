# XAUUSD Trainer

![XAUUSD Trainer Banner](assets/readme-banner.jpg)

<div align="center">

🌐 <strong>言語</strong><br/>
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

未来のローソク足を漏らさずに執行力とリスク管理を鍛える、ただ一つの目的のために作られたリプレイ型の **XAUUSD トレードシミュレーター** です。

- 🧠 重点：規律、アンチチートリプレイ、リスク意識
- 🛠 スタック：FastAPI + Next.js + lightweight-charts

## ✨ 機能

- 🎲 セッションごとにランダムな過去データ開始点
- ⏩ 時間ステップ：`+1M / +5M / +15M / +1H`
- 🕯 時間足：`1M / 5M / 15M / 1H / 4H / 1D`
- 🔐 ユーザー名 + パスワード認証（新規ユーザーにはワンタイムパスワードを生成）
- ⚡ `SL / TP / stop_out / data_end` までバックエンドで高速決済
- 📈 個人成績：勝率、シャープレシオ、合計損益（PnL）
- 🏆 グローバルリーダーボード
- 🌍 フロントエンド多言語対応（中国語 / 英語）

## 🧱 技術スタック

- バックエンド：`FastAPI` + `SQLite`
- フロントエンド：`Next.js 14` + `TypeScript` + `tailwindcss`
- チャート：`TradingView lightweight-charts`

## 🗂 プロジェクト構成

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

## 🚀 クイックスタート

### 1) バックエンド

```bash
cd backend
pip install -r requirements.txt
python main.py
```

バックエンド：`http://localhost:28761`

### 2) フロントエンド

```bash
cd frontend
npm install
npm run dev
```

フロントエンド：`http://localhost:3000`

`/api/*` は `next.config.js` によってプロキシされます：

- ローカルデフォルト：`http://localhost:28761/api/*`
- 本番環境：`BACKEND_API_BASE` を設定（例：`https://api.your-domain.com`）

### 3) バックエンド（Docker Compose）

```bash
cp .env.example .env
# ensure your 1-minute data file exists:
# ./deploy/data/XAUUSD_1M.parquet
docker compose up -d --build backend
```

データディレクトリが別の場所にある場合は、`.env` の `HOST_DATA_DIR` に絶対パスを設定してください。

## 🔐 認証

- 新しいユーザー名（3〜24 文字の英数字・アンダースコア）で自動的にアカウントが作成されます
- 新規ユーザーには 12 文字のワンタイムパスワードが生成されます
- すぐに保存してください（コピー/スクリーンショット）
- 認証トークンはサーバー側でハッシュ化され、`90` 日間有効です

## 📊 市場・リスクルール

- シンボル：`XAUUSD`
- 契約サイズ：`1 lot = 100 oz`
- 固定スプレッド：`$0.20`（20 ポイント）
- 最小ロット：`0.01`
- 最小初期残高：`$10`
- 1 ゲームあたりの最大取引数：`10`

このプロジェクトで使用する証拠金モデル：

- ゴールド証拠金：`1 lot = $1000`（したがって `0.01 lot = $10`）
- エントリー条件：`balance >= required margin`
- 証拠金維持率：`equity / used margin * 100%`
- ロスカット（stop-out）水準：`<= 30%`

価格座標：

- チャート/ローソク足 = `Bid`
- `Ask = Bid + 0.20`
- 買いエントリーは `Ask`、売りエントリーは `Bid` を使用
- フロントエンドの `SL/TP` 入力は `Bid` 座標を使用

## 🛡 アンチチート設計

- 各セッションには厳格な `current_time` 境界があります
- ローソク足 API は `<= current_time` のデータのみを返します
- ステップ API は増分の 1M バーのみを返します
- ランダム開始は最初と最後のそれぞれ `5000` 本と `10000` 本のバーを除外します

## 🧩 API エンドポイント

- `POST /api/auth/login`
- `GET /api/auth/me`
- `GET /api/stats/me`
- `GET /api/leaderboard`
- `POST /api/game/start`
- `GET /api/market/klines`
- `POST /api/game/step`
- `POST /api/trade/order`
- `GET /api/game/session/{session_id}`

## 📌 重要な注意事項

- セッション状態はメモリにキャッシュされ、キャッシュミスや再起動時には DB から復元可能です
- ユーザー/セッション/取引/ステップ/ログは `DB_PATH` の SQLite に永続化されます（デフォルト `backend/trainer.db`、Compose：`/app/data/trainer.db`）
- CORS は現在制限が緩く（`allow_origins=["*"]`）、本番環境では制限する必要があります
- このプロジェクトは訓練および研究目的のみであり、投資助言ではありません

## 🗺 本番チェックリスト

- 厳格な CORS 許可リスト
- API レート制限
- デプロイおよびネットワーク境界の強化
- 監視および監査戦略

## 🧭 個人的なストーリー

このプラットフォームを作ったきっかけは、私自身の家族での経験です。  
父は長い間 XAUUSD を取引してきました。自分の手法を強く信じており、1 日に数百ドル稼げるとよく言っていました。  
しかし、より長い期間で見ると、累積損失はすでに $8,000 を超えていました。

私もまた、この市場に引き込まれました。  
最初は順調に見えました。わずか数日で口座は $3,000 から $9,000+ に増え、ついにやり方を掴んだと思い込んでしまったのです。  
そして 2026 年 1 月 29 日から 2026 年 2 月 2 日にかけての極端な相場変動が起きました。金は急落し、利益の大半は消え、口座はマージンコール寸前まで追い込まれました。

その後、私は一つの事実に直面せざるを得ませんでした：  
トレードで最も難しいのは、長期にわたり冷静さを保ち続けることです。  
だからこそ、私はこのプラットフォームを作りました。  
感情からルールへと人々を引き戻し、リプレイ可能な環境で執行とリスク管理を鍛えられるようにしたいのです。  
最初は父のために、そして自分自身への戒めとして作りました。

## 🤝 アフィリエイト開示

私は Upway アフィリエイトプログラムに参加しています。  
ライブまたはデモのゴールド取引プラットフォームをお探しの場合は、私の紹介リンクをご利用いただけます：

https://login.jrjr.com/#/user/reg/tjsid=851345

このリンク経由で登録された場合、私にアフィリエイト報酬が支払われることがあります。  
このプロジェクトをご支援いただきありがとうございます ❤️
