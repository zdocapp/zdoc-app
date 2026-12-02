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

A cyberpunk-style GitHub year-in-review generator that helps you look back on your contribution journey on GitHub.

![GitHub Recap Preview](images/preview.jpg)

## ✨ Features

- 🎯 **Annual Contribution Statistics** - View core metrics including Commits, Pull Requests, Issues, and Reviews
- 📊 **Contribution Heatmap** - Visually display your contribution distribution across the year or all time
- 🏆 **Developer Personality Matching** - Match exclusive developer personality tags based on your contribution patterns
- 📈 **Year-over-Year Comparison** - Compare with the previous year's data to track your growth trajectory
- 🌐 **Multi-Language Analysis** - Showcase the distribution of your most frequently used programming languages
- ⏰ **All-Time Timeline Support** - View all contribution data since your account was created
- 🎨 **Cyberpunk UI** - Sleek terminal-style interface design

## 🚀 Quick Start

### Requirements

- Node.js 18+
- npm, yarn, or pnpm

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

Visit http://localhost:3000 to view the application.

### Configure GitHub Token (Optional)

To fetch complete annual contribution data (including commits, PRs, issues, reviews, streaks, etc.), it is recommended to configure a GitHub Token:

1. Go to [GitHub Settings > Developer settings > Personal access tokens](https://github.com/settings/tokens)
2. Generate a new Token (Classic) and check the `read:user` permission
3. Create a `.env.local` file:

```env
GITHUB_TOKEN=ghp_your_token_here
```

> 💡 It also works without a Token, though it will only fetch public repository overview data.

## 📦 Tech Stack

- **Framework**: [Next.js 16](https://nextjs.org/) + React 19
- **Styling**: [Tailwind CSS 4](https://tailwindcss.com/)
- **UI Components**: [Radix UI](https://www.radix-ui.com/) + [shadcn/ui](https://ui.shadcn.com/)
- **Animation**: [Framer Motion](https://www.framer.com/motion/)
- **Data Source**: GitHub REST API + GraphQL API
- **Language**: TypeScript

## 🏗️ Project Structure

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

## 🌍 Deployment

### Vercel (Recommended)

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/Smartuil/Github-Recap)

1. Fork this repository
2. Import the project in Vercel
3. Configure the environment variable `GITHUB_TOKEN` (optional)
4. Deployment complete

### EdgeOne Pages

1. Create a project in the EdgeOne Pages console
2. Connect the GitHub repository
3. Build command: `npm run build`
4. Output directory: `.next`
5. Configure environment variables and deploy

### Other Platforms

Supports any platform capable of running Node.js, such as Cloudflare Pages, Netlify, Railway, etc.

## 📝 Usage

1. **Enter Username** - Enter a GitHub username on the home page
2. **Select Year** - Choose a specific year or "All Time"
3. **Enter Token** (Optional) - Provide a GitHub Token for more complete data
4. **Load Report** - Click the button to load data
5. **Browse Report** - Scroll up/down or use the keyboard to navigate through pages

## 🤝 Contributing

Issues and Pull Requests are welcome!

## 📄 License

MIT License

## 🙏 Acknowledgements

- [GitHub API](https://docs.github.com/en/rest) - Data source
- [shadcn/ui](https://ui.shadcn.com/) - UI component library
- [Vercel](https://vercel.com/) - Deployment platform

---

Made with ❤️ by [Smartuil](https://github.com/Smartuil)
