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

Ein GitHub-Jahresrückblick-Generator im Cyberpunk-Stil, der Ihnen hilft, auf Ihre Beitragsgeschichte auf GitHub zurückzublicken.

![GitHub Recap Preview](images/preview.jpg)

## ✨ Funktionen

- 🎯 **Jährliche Beitragsstatistiken** – Sehen Sie zentrale Kennzahlen wie Commits, Pull Requests, Issues und Reviews ein
- 📊 **Beitrags-Heatmap** – Visualisiert die Verteilung Ihrer Beiträge über das ganze Jahr oder den gesamten Zeitraum
- 🏆 **Entwickler-Persönlichkeitsabgleich** – Ordnet Ihnen anhand Ihrer Beitragsmuster passende Entwickler-Persönlichkeitstags zu
- 📈 **Jahresvergleich** – Vergleicht Ihre Daten mit dem Vorjahr, um Ihre Entwicklung nachzuvollziehen
- 🌐 **Mehrsprachige Programmiersprachen-Analyse** – Zeigt die Verteilung Ihrer am häufigsten genutzten Programmiersprachen
- ⏰ **Unterstützung der gesamten Zeitleiste** – Zeigt sämtliche Beitragsdaten seit der Kontoerstellung an
- 🎨 **Cyberpunk-UI** – Stilvolles Oberflächendesign im Terminal-Look

## 🚀 Schnellstart

### Voraussetzungen

- Node.js 18+
- npm, yarn oder pnpm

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

Öffnen Sie http://localhost:3000, um die Anwendung anzusehen.

### GitHub Token konfigurieren (optional)

Um vollständige jährliche Beitragsdaten zu erhalten (einschließlich Commits, PRs, Issues, Reviews, Streaks usw.), empfiehlt sich die Konfiguration eines GitHub Tokens:

1. Besuchen Sie [GitHub Settings > Developer settings > Personal access tokens](https://github.com/settings/tokens)
2. Erstellen Sie ein neues Token (Classic) und aktivieren Sie die Berechtigung `read:user`
3. Erstellen Sie eine `.env.local`-Datei:

```env
GITHUB_TOKEN=ghp_your_token_here
```

> 💡 Die Anwendung funktioniert auch ohne Token, liefert dann jedoch nur öffentliche Repository-Übersichtsdaten.

## 📦 Tech-Stack

- **Framework**: [Next.js 16](https://nextjs.org/) + React 19
- **Styling**: [Tailwind CSS 4](https://tailwindcss.com/)
- **UI-Komponenten**: [Radix UI](https://www.radix-ui.com/) + [shadcn/ui](https://ui.shadcn.com/)
- **Animationen**: [Framer Motion](https://www.framer.com/motion/)
- **Datenquelle**: GitHub REST API + GraphQL API
- **Sprache**: TypeScript

## 🏗️ Projektstruktur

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

## 🌍 Bereitstellung

### Vercel (Empfohlen)

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/Smartuil/Github-Recap)

1. Forken Sie dieses Repository
2. Importieren Sie das Projekt in Vercel
3. Konfigurieren Sie die Umgebungsvariable `GITHUB_TOKEN` (optional)
4. Bereitstellung abschließen

### EdgeOne Pages

1. Erstellen Sie ein Projekt in der EdgeOne Pages-Konsole
2. Verbinden Sie das GitHub-Repository
3. Build-Befehl: `npm run build`
4. Ausgabeverzeichnis: `.next`
5. Konfigurieren Sie die Umgebungsvariablen und führen Sie das Deployment durch

### Weitere Plattformen

Unterstützt jede Plattform, die Node.js ausführen kann, wie Cloudflare Pages, Netlify, Railway usw.

## 📝 Anleitung

1. **Benutzernamen eingeben** – Geben Sie auf der Startseite Ihren GitHub-Benutzernamen ein
2. **Jahr auswählen** – Wählen Sie ein bestimmtes Jahr oder „Gesamte Zeit“
3. **Token eingeben** (optional) – Geben Sie einen GitHub Token für vollständigere Daten ein
4. **Bericht laden** – Klicken Sie auf die Schaltfläche, um die Daten zu laden
5. **Bericht durchsuchen** – Wischen Sie nach oben/unten oder verwenden Sie die Tastatur, um durch die Seiten zu navigieren

## 🤝 Mitwirken

Issues und Pull Requests sind herzlich willkommen!

## 📄 Lizenz

MIT License

## 🙏 Danksagung

- [GitHub API](https://docs.github.com/en/rest) – Datenquelle
- [shadcn/ui](https://ui.shadcn.com/) – UI-Komponentenbibliothek
- [Vercel](https://vercel.com/) – Deployment-Plattform

---

Made with ❤️ by [Smartuil](https://github.com/Smartuil)
