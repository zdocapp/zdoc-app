<p align="center">
  <img width="128" height="128" src="./public/icons/logo128.png" />
</p>

<h1 align="center">Wai News</h1>

<p align="center">
  Un site web qui aide à prévenir les troubles cervicaux tout en agrégeant les actualités tendance de plusieurs plateformes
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

## Aperçu

🌐 [Démo en ligne](https://wainews.bonan.online/)

## Fonctionnalités

- 🦒 **Bouger le cou** - Le contenu de la page pivote aléatoirement pour prévenir la fatigue cervicale
- 📰 **Agrégation d'actualités tendance** - Prend en charge les tendances de plus de 12 plateformes (Toutiao, Baidu, Weibo, Bilibili, Zhihu, Douyin, etc.)
- 🗓️ **Guide des jours de repos** - Voyez rapidement combien de jours restent avant le prochain jour chômé
- ⚙️ **Trois modes de fonctionnement** - Choisissez votre intensité

### Modes de fonctionnement

| Mode | Description |
|------|------|
| Mode doux | Le contenu oscille dans une faible amplitude |
| Mode continu | Oscille automatiquement à gauche et à droite toutes les 4 s |
| Mode complet | Le contenu oscille selon des angles aléatoires (par défaut) |

### Plateformes d'actualités prises en charge

Toutiao · Baidu Hot Search · Weibo · Bilibili Hot Search · Zhihu · Douyin · The Paper · Wallstreetcn · CLS · Phoenix New Media · Tieba

## Stack technique

- **Framework** : Vue 3 + TypeScript
- **Build** : Vite 6
- **Styles** : SCSS
- **Backend** : Supabase Edge Functions
- **API** : [API gratuite des jours fériés](https://timor.tech/api/holiday)

## Développement local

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

## Structure du projet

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

## Remerciements

Ce projet est issu de [dukeluo/wai](https://github.com/dukeluo/wai). Merci à l'auteur original pour sa créativité et son esprit open source.

- Le guide des jours de repos est propulsé par l'[API gratuite des jours fériés](https://timor.tech/api/holiday)
- L'icône de l'application a été publiée par [OpenClipart-Vectors](https://pixabay.com/zh/users/openclipart-vectors-30363/) sur Pixabay

## Soutenir l'auteur

Si ce projet vous est utile, n'hésitez pas à lui mettre une Star ⭐ ou à offrir un café à l'auteur :

- [Buy Me a Coffee](https://buymeacoffee.com/smartuil)
- [Page de parrainage](https://www.bonan.online/Sponsor)

<p>
  <img src="https://unrealenginelibrary-1252512735.cos.ap-guangzhou.myqcloud.com/image/ecfbdb054f5f49d5392c5526e23ec43b.png" width="45%" />
  <img src="https://unrealenginelibrary-1252512735.cos.ap-guangzhou.myqcloud.com/image/10ecab65182fc7bf4453b5a16c206fe5.jpg" width="45%" />
</p>

## Licence

[MPL-2.0](./LICENSE)
