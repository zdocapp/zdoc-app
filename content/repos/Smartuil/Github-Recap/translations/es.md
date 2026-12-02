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

Un generador de resumen anual de GitHub con estilo ciberpunk que te ayuda a repasar tu trayectoria de contribuciones en GitHub.

![GitHub Recap Preview](images/preview.jpg)

## ✨ Características

- 🎯 **Estadísticas anuales de contribuciones** - Consulta métricas clave como Commits, Pull Requests, Issues y Reviews
- 📊 **Mapa de calor de contribuciones** - Visualiza la distribución de tus contribuciones durante todo el año o todo el historial
- 🏆 **Perfil de personalidad de desarrollador** - Asigna etiquetas exclusivas de personalidad según tus patrones de contribución
- 📈 **Comparación anual** - Compara los datos con el año anterior para seguir tu evolución
- 🌐 **Análisis de lenguajes** - Muestra la distribución de los lenguajes de programación que más utilizas
- ⏰ **Soporte de historial completo** - Consulta todas las contribuciones desde la creación de tu cuenta hasta la fecha
- 🎨 **Interfaz ciberpunk** - Diseño de interfaz con estética de terminal

## 🚀 Inicio rápido

### Requisitos

- Node.js 18+
- npm, yarn o pnpm

### Instalación

```bash
# 克隆仓库
git clone https://github.com/Smartuil/Github-Recap.git
cd Github-Recap

# 安装依赖
npm install

# 启动开发服务器
npm run dev
```

Visita http://localhost:3000 para ver la aplicación.

### Configurar GitHub Token (Opcional)

Para obtener datos anuales completos de contribuciones (incluyendo commits, PRs, issues, reviews, rachas, etc.), se recomienda configurar un GitHub Token:

1. Visita [GitHub Settings > Developer settings > Personal access tokens](https://github.com/settings/tokens)
2. Genera un nuevo Token (Classic) y marca el permiso `read:user`
3. Crea un archivo `.env.local`:

```env
GITHUB_TOKEN=ghp_your_token_here
```

> 💡 También puede usarse sin Token, pero solo obtendrá datos resumidos de repositorios públicos.

## 📦 Stack tecnológico

- **Framework**: [Next.js 16](https://nextjs.org/) + React 19
- **Estilos**: [Tailwind CSS 4](https://tailwindcss.com/)
- **Componentes UI**: [Radix UI](https://www.radix-ui.com/) + [shadcn/ui](https://ui.shadcn.com/)
- **Animaciones**: [Framer Motion](https://www.framer.com/motion/)
- **Fuente de datos**: GitHub REST API + GraphQL API
- **Lenguaje**: TypeScript

## 🏗️ Estructura del proyecto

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

## 🌍 Despliegue

### Vercel (Recomendado)

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/Smartuil/Github-Recap)

1. Haz fork de este repositorio
2. Importa el proyecto en Vercel
3. Configura la variable de entorno `GITHUB_TOKEN` (opcional)
4. Despliegue completado

### EdgeOne Pages

1. Crea un proyecto en la consola de EdgeOne Pages
2. Conecta el repositorio de GitHub
3. Comando de compilación: `npm run build`
4. Directorio de salida: `.next`
5. Configura las variables de entorno y despliega

### Otras plataformas

Compatible con cualquier plataforma que pueda ejecutar Node.js, como Cloudflare Pages, Netlify, Railway, etc.

## 📝 Instrucciones de uso

1. **Introduce el nombre de usuario** - Escribe el usuario de GitHub en la página de inicio
2. **Selecciona el año** - Puedes elegir un año específico o "Todo el tiempo"
3. **Introduce el Token** (Opcional) - Añade un GitHub Token para obtener datos más completos
4. **Carga el informe** - Haz clic en el botón para cargar los datos
5. **Explora el informe** - Desliza hacia arriba/abajo o usa el teclado para navegar por las páginas

## 🤝 Contribuciones

¡Se agradecen los Issues y Pull Requests!

## 📄 Licencia

MIT License

## 🙏 Agradecimientos

- [GitHub API](https://docs.github.com/en/rest) - Fuente de datos
- [shadcn/ui](https://ui.shadcn.com/) - Biblioteca de componentes UI
- [Vercel](https://vercel.com/) - Plataforma de despliegue

---

Made with ❤️ by [Smartuil](https://github.com/Smartuil)
