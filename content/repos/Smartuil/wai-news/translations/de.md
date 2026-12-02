<p align="center">
  <img width="128" height="128" src="./public/icons/logo128.png" />
</p>

<h1 align="center">Schiefhals-Nachrichten</h1>

<p align="center">
  Eine Website, die Nackenproblemen vorbeugt und gleichzeitig Trend-Nachrichten von mehreren Plattformen aggregiert
</p>

<p align="center">
  <img alt="GitHub" src="https://img.shields.io/github/license/Smartuil/wai-news" />
  <img alt="Node" src="https://img.shields.io/badge/node-%3E%3D20-brightgreen" />
  <img alt="Vue" src="https://img.shields.io/badge/vue-3.5-blue" />
  <img alt="Vite" src="https://img.shields.io/badge/vite-6.x-purple" />
</p>

<p align="center">
  <!-- Keep these links. Translations will automatically update with the README. -->
  <a href="https://zdoc.app/de/Smartuil/wai-news">Deutsch</a> | 
  <a href="https://zdoc.app/en/Smartuil/wai-news">English</a> | 
  <a href="https://zdoc.app/es/Smartuil/wai-news">Español</a> | 
  <a href="https://zdoc.app/fr/Smartuil/wai-news">français</a> | 
  <a href="https://zdoc.app/ja/Smartuil/wai-news">日本語</a> | 
  <a href="https://zdoc.app/ko/Smartuil/wai-news">한국어</a> | 
  <a href="https://zdoc.app/pt/Smartuil/wai-news">Português</a> | 
  <a href="https://zdoc.app/ru/Smartuil/wai-news">Русский</a> | 
  <a href="https://zdoc.app/zh/Smartuil/wai-news">中文</a>
</p>

## Vorschau

🌐 [Online-Demo](https://wainews.bonan.online/)

## Funktionen

- 🦒 **Nacken bewegen** – Seiteninhalte drehen sich zufällig, um Nackenverspannungen vorzubeugen
- 📰 **Hot-News-Aggregation** – Unterstützt Trend-Rankings von über 12 Plattformen (Toutiao, Baidu, Weibo, Bilibili, Zhihu, Douyin usw.)
- 🗓️ **Feiertags-Countdown** – Schneller Überblick, wie viele Tage bis zum nächsten freien Tag verbleiben
- ⚙️ **Drei Arbeitsmodi** – Wählen Sie die gewünschte Intensität selbst

### Arbeitsmodi

| Modus | Beschreibung |
|------|------|
| Sanfter Modus | Leichte Neigung des Inhalts |
| Kontinuierlicher Modus | Automatische Links-/Rechts-Neigung alle 4 s |
| Vollmodus | Zufällige Winkelneigung des Inhalts (Standard) |

### Unterstützte Nachrichtenplattformen

Toutiao · Baidu Hot Search · Weibo · Bilibili Hot Search · Zhihu · Douyin · The Paper · Wallstreetcn · CLS · Phoenix New Media · Tieba

## Tech-Stack

- **Framework**: Vue 3 + TypeScript
- **Build**: Vite 6
- **Styling**: SCSS
- **Backend**: Supabase Edge Functions
- **API**: [Kostenlose Feiertags-API](https://timor.tech/api/holiday)

## Lokale Entwicklung

```bash
# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 构建生产版本
npm run build

# 预览构建结果
npm run preview
```

## Projektstruktur

```
src/
├── components/        # Vue 组件
│   ├── DateTime.vue      # 日期时间 + 休息日倒计时
│   ├── HotNews.vue       # 热点新闻网格
│   ├── SettingsMenu.vue  # 设置菜单
│   └── ...
├── composables/       # 组合式函数
│   ├── useNextHolidayApi.ts  # 下一个休息日 API
│   ├── useMode.ts            # 工作模式管理
│   └── ...
├── services/          # API 服务
├── helpers/           # 工具函数
├── data/              # 数据文件（自动生成）
└── views/             # 页面视图
```

## Danksagungen

Dieses Projekt basiert auf [dukeluo/wai](https://github.com/dukeluo/wai). Vielen Dank an den ursprünglichen Autor für die kreative Idee und den Open-Source-Geist.

- Der Feiertags-Guide wird von der [kostenlosen Feiertags-API](https://timor.tech/api/holiday) bereitgestellt
- Das Anwendungs-Icon wurde von [OpenClipart-Vectors](https://pixabay.com/zh/users/openclipart-vectors-30363/) auf Pixabay veröffentlicht

## Autor unterstützen

Wenn Ihnen dieses Projekt weiterhilft, geben Sie gerne einen Star ⭐ oder spendieren Sie dem Autor einen Kaffee:

- [Buy Me a Coffee](https://buymeacoffee.com/smartuil)
- [Sponsorenseite](https://www.bonan.online/Sponsor)

<p>
  <img src="https://unrealenginelibrary-1252512735.cos.ap-guangzhou.myqcloud.com/image/ecfbdb054f5f49d5392c5526e23ec43b.png" width="45%" />
  <img src="https://unrealenginelibrary-1252512735.cos.ap-guangzhou.myqcloud.com/image/10ecab65182fc7bf4453b5a16c206fe5.jpg" width="45%" />
</p>

## Lizenz

[MPL-2.0](./LICENSE)
