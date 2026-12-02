<p align="center">
  <img width="128" height="128" src="./public/icons/logo128.png" />
</p>

<h1 align="center">首傾げニュース</h1>

<p align="center">
  頸椎症を予防しながら、複数プラットフォームのトレンドニュースを集約できる Web サイト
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

## プレビュー

🌐 [オンライン体験](https://wainews.bonan.online/)

## 主な機能

- 🦒 **首のストレッチ** - ページコンテンツをランダムに回転させ、頸椎への負担を予防
- 📰 **トレンドニュース集約** - 12 以上のプラットフォームのトレンドに対応（Toutiao、Baidu、Weibo、Bilibili、Zhihu、Douyin など）
- 🗓️ **休日ガイド** - 次の休日まであと何日かをすぐに確認
- ⚙️ **3 つの動作モード** - お好みの強度を自分で選択

### 動作モード

| モード | 説明 |
|------|------|
| ソフトモード | コンテンツが小さな範囲で傾く |
| 連続モード | 4 秒ごとに自動で左右に傾く |
| フルモード | コンテンツがランダムな角度で傾く（デフォルト） |

### 対応ニュースプラットフォーム

Toutiao · Baidu Hot Search · Weibo · Bilibili Hot Search · Zhihu · Douyin · The Paper · Wallstreetcn · CLS · Phoenix New Media · Tieba

## 技術スタック

- **フレームワーク**: Vue 3 + TypeScript
- **ビルド**: Vite 6
- **スタイル**: SCSS
- **バックエンド**: Supabase Edge Functions
- **API**: [無料祝日 API](https://timor.tech/api/holiday)

## ローカル開発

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

## プロジェクト構成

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

## 謝辞

本プロジェクトは [dukeluo/wai](https://github.com/dukeluo/wai) を基に作成されています。原作者の独創的なアイデアとオープンソース精神に感謝いたします。

- 休日ガイドは [無料祝日 API](https://timor.tech/api/holiday) によって提供されています
- アプリアイコンは [OpenClipart-Vectors](https://pixabay.com/zh/users/openclipart-vectors-30363/) により Pixabay で公開されています

## 作者を支援

このプロジェクトが役に立ったら、ぜひ Star ⭐ やコーヒー一杯のご支援をお願いします：

- [Buy Me a Coffee](https://buymeacoffee.com/smartuil)
- [スポンサーページ](https://www.bonan.online/Sponsor)

<p>
  <img src="https://unrealenginelibrary-1252512735.cos.ap-guangzhou.myqcloud.com/image/ecfbdb054f5f49d5392c5526e23ec43b.png" width="45%" />
  <img src="https://unrealenginelibrary-1252512735.cos.ap-guangzhou.myqcloud.com/image/10ecab65182fc7bf4453b5a16c206fe5.jpg" width="45%" />
</p>

## ライセンス

[MPL-2.0](./LICENSE)
