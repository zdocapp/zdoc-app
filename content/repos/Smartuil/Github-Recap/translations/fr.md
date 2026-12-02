# GitHub Recap

<!-- Keep these links. Translations will automatically update with the README. -->
[Deutsch](https://zdoc.app/de/Smartuil/Github-Recap) | 
[English](https://zdoc.app/en/Smartuil/Github-Recap) | 
[Español](https://zdoc.app/es/Smartuil/Github-Recap) | 
[français](https://zdoc.app/fr/Smartuil/Github-Recap) | 
[日本語](https://zdoc.app/ja/Smartuil/Github-Recap) | 
[한국어](https://zdoc.app/ko/Smartuil/Github-Recap) | 
[Português](https://zdoc.app/pt/Smartuil/Github-Recap) | 
[Русский](https://zdoc.app/ru/Smartuil/Github-Recap) | 
[中文](https://zdoc.app/zh/Smartuil/Github-Recap)

Un générateur de bilan annuel GitHub au style cyberpunk, conçu pour vous aider à retracer votre parcours de contributions sur GitHub.

![GitHub Recap Preview](images/preview.jpg)

## ✨ Fonctionnalités

- 🎯 **Statistiques annuelles de contributions** - Consultez les indicateurs clés : Commits, Pull Requests, Issues, Reviews, etc.
- 📊 **Carte de chaleur des contributions** - Visualisez la répartition de vos contributions sur l'année ou depuis toujours
- 🏆 **Profil de personnalité de développeur** - Associe des étiquettes de personnalité exclusives selon vos habitudes de contribution
- 📈 **Comparaison annuelle** - Comparez vos données avec l'année précédente pour suivre votre progression
- 🌐 **Analyse multi-langages** - Affiche la répartition de vos langages de programmation les plus utilisés
- ⏰ **Prise en charge de l'historique complet** - Consultez toutes vos contributions depuis la création de votre compte
- 🎨 **Interface cyberpunk** - Design soigné inspiré d'un terminal

## 🚀 Démarrage rapide

### Prérequis

- Node.js 18+
- npm, yarn ou pnpm

### Installation

```bash
# 克隆仓库
git clone https://github.com/Smartuil/Github-Recap.git
cd Github-Recap

# 安装依赖
npm install

# 启动开发服务器
npm run dev
```

Rendez-vous sur http://localhost:3000 pour consulter l'application.

### Configurer un GitHub Token (Optionnel)

Pour obtenir des données annuelles complètes (commits, PR, issues, reviews, séries, etc.), il est recommandé de configurer un GitHub Token :

1. Accédez à [GitHub Settings > Developer settings > Personal access tokens](https://github.com/settings/tokens)
2. Générez un nouveau Token (Classic) et cochez l'autorisation `read:user`
3. Créez un fichier `.env.local` :

```env
GITHUB_TOKEN=ghp_your_token_here
```

> 💡 L'application fonctionne également sans Token, mais ne récupérera que les données générales des dépôts publics.

## 📦 Stack technique

- **Framework** : [Next.js 16](https://nextjs.org/) + React 19
- **Styles** : [Tailwind CSS 4](https://tailwindcss.com/)
- **Composants UI** : [Radix UI](https://www.radix-ui.com/) + [shadcn/ui](https://ui.shadcn.com/)
- **Animations** : [Framer Motion](https://www.framer.com/motion/)
- **Source de données** : GitHub REST API + GraphQL API
- **Langage** : TypeScript

## 🏗️ Structure du projet

```
src/
├── app/                    # Next.js App Router
│   ├── api/recap/          # API 路由
│   ├── layout.tsx          # 根布局
│   └── page.tsx            # 首页
├── components/
│   ├── recap/              # Recap 核心组件
│   │   ├── pages/          # 各页面组件
│   │   │   ├── IntroPage.tsx       # 输入页
│   │   │   ├── StatsPage.tsx       # 统计页
│   │   │   ├── LanguagePage.tsx    # 语言页
│   │   │   ├── PersonalityPage.tsx # 人格页
│   │   │   ├── OutroPage.tsx       # 结束页
│   │   │   └── HeatmapCard.tsx     # 热力图组件
│   │   ├── fullpage.tsx    # 全屏滚动组件
│   │   └── recap-app.tsx   # 主应用组件
│   └── ui/                 # 通用 UI 组件
└── lib/
    └── recap/
        ├── api.ts          # 前端 API 调用
        ├── types.ts        # 类型定义
        ├── personality.ts  # 人格匹配逻辑
        └── server/         # 服务端逻辑
            ├── github.ts   # GitHub API 封装
            └── recap.ts    # 数据处理
```

## 🌍 Déploiement

### Vercel (Recommandé)

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/Smartuil/Github-Recap)

1. Forkez ce dépôt
2. Importez le projet dans Vercel
3. Configurez la variable d'environnement `GITHUB_TOKEN` (optionnel)
4. Déploiement terminé

### EdgeOne Pages

1. Créez un projet dans la console EdgeOne Pages
2. Connectez le dépôt GitHub
3. Commande de build : `npm run build`
4. Répertoire de sortie : `.next`
5. Configurez les variables d'environnement puis déployez

### Autres plateformes

Prend en charge toute plateforme capable d'exécuter Node.js, comme Cloudflare Pages, Netlify, Railway, etc.

## 📝 Mode d'emploi

1. **Saisir le nom d'utilisateur** - Entrez un nom d'utilisateur GitHub sur la page d'accueil
2. **Choisir l'année** - Sélectionnez une année précise ou « Tout l'historique »
3. **Renseigner le Token** (Optionnel) - Saisissez un GitHub Token pour des données plus complètes
4. **Charger le rapport** - Cliquez sur le bouton pour charger les données
5. **Parcourir le rapport** - Faites défiler vers le haut/bas ou utilisez le clavier pour naviguer entre les pages

## 🤝 Contribution

Les Issues et Pull Requests sont les bienvenues !

## 📄 Licence

MIT License

## 🙏 Remerciements

- [GitHub API](https://docs.github.com/en/rest) - Source de données
- [shadcn/ui](https://ui.shadcn.com/) - Bibliothèque de composants UI
- [Vercel](https://vercel.com/) - Plateforme de déploiement

---

Made with ❤️ by [Smartuil](https://github.com/Smartuil)
