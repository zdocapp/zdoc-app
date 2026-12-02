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

Um gerador de retrospectiva anual do GitHub em estilo cyberpunk que ajuda você a revisitar sua jornada de contribuições no GitHub.

![GitHub Recap Preview](images/preview.jpg)

## ✨ Recursos

- 🎯 **Estatísticas anuais de contribuições** - Visualize métricas principais como Commits, Pull Requests, Issues e Reviews
- 📊 **Mapa de calor de contribuições** - Exiba visualmente a distribuição de contribuições ao longo do ano ou de todo o período
- 🏆 **Perfil de personalidade de desenvolvedor** - Combine tags exclusivas de personalidade com base nos seus padrões de contribuição
- 📈 **Comparação anual** - Compare com os dados do ano anterior para acompanhar sua evolução
- 🌐 **Análise de linguagens** - Mostre a distribuição das linguagens de programação mais utilizadas por você
- ⏰ **Suporte à linha do tempo completa** - Visualize todos os dados de contribuição desde a criação da conta até hoje
- 🎨 **Interface cyberpunk** - Design estiloso com visual de terminal

## 🚀 Início rápido

### Requisitos

- Node.js 18+
- npm, yarn ou pnpm

### Instalação

```bash
# 克隆仓库
git clone https://github.com/Smartuil/Github-Recap.git
cd Github-Recap

# 安装依赖
npm install

# 启动开发服务器
npm run dev
```

Acesse http://localhost:3000 para visualizar a aplicação.

### Configurar GitHub Token (Opcional)

Para obter dados anuais completos de contribuições (incluindo commits, PRs, issues, reviews, sequências, etc.), recomenda-se configurar um GitHub Token:

1. Acesse [GitHub Settings > Developer settings > Personal access tokens](https://github.com/settings/tokens)
2. Gere um novo Token (Classic) e marque a permissão `read:user`
3. Crie um arquivo `.env.local`:

```env
GITHUB_TOKEN=ghp_your_token_here
```

> 💡 Também funciona sem Token, mas obterá apenas dados resumidos de repositórios públicos.

## 📦 Stack tecnológica

- **Framework**: [Next.js 16](https://nextjs.org/) + React 19
- **Estilos**: [Tailwind CSS 4](https://tailwindcss.com/)
- **Componentes de UI**: [Radix UI](https://www.radix-ui.com/) + [shadcn/ui](https://ui.shadcn.com/)
- **Animações**: [Framer Motion](https://www.framer.com/motion/)
- **Fonte de dados**: GitHub REST API + GraphQL API
- **Linguagem**: TypeScript

## 🏗️ Estrutura do projeto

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

## 🌍 Implantação

### Vercel (Recomendado)

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/Smartuil/Github-Recap)

1. Faça um fork deste repositório
2. Importe o projeto na Vercel
3. Configure a variável de ambiente `GITHUB_TOKEN` (opcional)
4. Implantação concluída

### EdgeOne Pages

1. Crie um projeto no console do EdgeOne Pages
2. Conecte o repositório do GitHub
3. Comando de build: `npm run build`
4. Diretório de saída: `.next`
5. Configure as variáveis de ambiente e faça a implantação

### Outras plataformas

Compatível com qualquer plataforma capaz de executar Node.js, como Cloudflare Pages, Netlify, Railway, etc.

## 📝 Instruções de uso

1. **Informe o nome de usuário** - Digite o nome de usuário do GitHub na página inicial
2. **Selecione o ano** - Você pode escolher um ano específico ou "Todo o período"
3. **Informe o Token** (Opcional) - Preencha o GitHub Token para obter dados mais completos
4. **Carregue o relatório** - Clique no botão para carregar os dados
5. **Navegue pelo relatório** - Role para cima/baixo ou use o teclado para navegar pelas páginas

## 🤝 Contribuição

Issues e Pull Requests são muito bem-vindos!

## 📄 Licença

MIT License

## 🙏 Agradecimentos

- [GitHub API](https://docs.github.com/en/rest) - Fonte de dados
- [shadcn/ui](https://ui.shadcn.com/) - Biblioteca de componentes de UI
- [Vercel](https://vercel.com/) - Plataforma de implantação

---

Made with ❤️ by [Smartuil](https://github.com/Smartuil)
