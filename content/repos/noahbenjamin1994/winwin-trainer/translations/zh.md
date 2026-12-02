# XAUUSD Trainer

![XAUUSD Trainer Banner](assets/readme-banner.jpg)

<div align="center">

🌐 <strong>语言</strong><br/>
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

一个基于历史回放的 **XAUUSD 交易模拟器**，只为一件事而打造：在不泄露未来 K 线的前提下训练执行力与风险控制。

- 🧠 核心关注：纪律、防作弊回放、风险意识
- 🛠 技术栈：FastAPI + Next.js + lightweight-charts

## ✨ 功能特性

- 🎲 每次会话随机历史起点
- ⏩ 时间步进：`+1M / +5M / +15M / +1H`
- 🕯 周期切换：`1M / 5M / 15M / 1H / 4H / 1D`
- 🔐 用户名 + 密码认证（新用户会获得一次性生成的密码）
- ⚡ 后端快进结算直至触发 `SL / TP / stop_out / data_end`
- 📈 个人统计：胜率、Sharpe、总盈亏（PnL）
- 🏆 全球排行榜
- 🌍 前端国际化（中文 / 英文）

## 🧱 技术栈

- 后端：`FastAPI` + `SQLite`
- 前端：`Next.js 14` + `TypeScript` + `tailwindcss`
- 图表：`TradingView lightweight-charts`

## 🗂 项目结构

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

## 🚀 快速开始

### 1) 后端

```bash
cd backend
pip install -r requirements.txt
python main.py
```

后端地址：`http://localhost:28761`

### 2) 前端

```bash
cd frontend
npm install
npm run dev
```

前端地址：`http://localhost:3000`

`/api/*` 通过 `next.config.js` 进行代理：

- 本地默认：`http://localhost:28761/api/*`
- 生产环境：设置 `BACKEND_API_BASE`（示例：`https://api.your-domain.com`）

### 3) 后端（Docker Compose）

```bash
cp .env.example .env
# ensure your 1-minute data file exists:
# ./deploy/data/XAUUSD_1M.parquet
docker compose up -d --build backend
```

如果你的数据目录位于其他位置，请在 `.env` 中将 `HOST_DATA_DIR` 设置为绝对路径。

## 🔐 认证说明

- 新用户名（3–24 位字母/数字/下划线）会自动创建账户
- 新用户会生成一个 12 位一次性密码
- 请立即保存（复制或截图）
- 认证 Token 在服务端哈希存储，有效期为 `90` 天

## 📊 市场与风控规则

- 交易品种：`XAUUSD`
- 合约大小：`1 lot = 100 oz`
- 固定点差：`$0.20`（20 点）
- 最小手数：`0.01`
- 最低初始余额：`$10`
- 单局最大交易次数：`10`

本项目使用的保证金模型：

- 黄金保证金：`1 lot = $1000`（因此 `0.01 lot = $10`）
- 开仓要求：`balance >= required margin`
- 保证金比例：`equity / used margin * 100%`
- 强平触发：`<= 30%`

价格坐标：

- 图表 / K 线 = `Bid`
- `Ask = Bid + 0.20`
- 买入开仓使用 `Ask`，卖出开仓使用 `Bid`
- 前端输入的 `SL/TP` 使用 `Bid` 坐标

## 🛡 防作弊设计

- 每次会话都有严格的 `current_time` 边界
- K 线接口仅返回 `<= current_time` 的数据
- 步进接口仅返回增量的 1M K 线
- 随机起点会排除前 `5000` 根和后 `10000` 根 K 线

## 🧩 API 端点

- `POST /api/auth/login`
- `GET /api/auth/me`
- `GET /api/stats/me`
- `GET /api/leaderboard`
- `POST /api/game/start`
- `GET /api/market/klines`
- `POST /api/game/step`
- `POST /api/trade/order`
- `GET /api/game/session/{session_id}`

## 📌 重要说明

- 会话状态缓存在内存中，缓存未命中或重启时可从数据库恢复
- 用户/会话/交易/步进/日志持久化保存在 `DB_PATH` 指向的 SQLite 中（默认 `backend/trainer.db`，Compose：`/app/data/trainer.db`）
- 当前 CORS 设置较宽松（`allow_origins=["*"]`），生产环境应加以限制
- 本项目仅用于训练与研究用途，不构成投资建议

## 🗺 生产环境检查清单

- 严格的 CORS 白名单
- API 速率限制
- 部署与网络边界加固
- 监控与审计策略

## 🧭 个人故事

我构建这个平台源于我自家的一次经历。  
我父亲交易 XAUUSD 已有很长时间。他非常相信自己的方法，常说自己每天能赚几百美元。  
但把时间拉长来看，他的累计亏损已经超过 $8,000。

我自己也曾被卷入这个市场。  
一开始看起来一切顺利。短短几天内，我的账户从 $3,000 涨到了 $9,000+，人很容易就会以为自己终于摸清门道了。  
随后就遇到了 2026 年 1 月 29 日至 2026 年 2 月 2 日的极端行情。黄金大幅下跌，大部分利润被抹去，账户一度接近爆仓。

那之后，我不得不面对一个事实：  
交易中最难的，是在长期过程中始终保持清醒。  
所以我做了这个平台。  
我希望它能把人从情绪拉回到规则，在可回放的环境中训练执行力和风险控制。  
我最先是为父亲而做，也是为了提醒自己。

## 🤝 返佣披露

我加入了 Upway 推广计划。  
如果你正在寻找实盘或模拟黄金交易平台，可以使用我的推荐链接：

https://login.jrjr.com/#/user/reg/tjsid=851345

如果你通过此链接注册，我可能会获得推广佣金。  
感谢你支持这个项目 ❤️
