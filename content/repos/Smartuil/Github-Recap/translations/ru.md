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

Генератор годовых итогов GitHub в стиле киберпанк, который поможет вам оглянуться на историю ваших вкладов на GitHub.

![GitHub Recap Preview](images/preview.jpg)

## ✨ Возможности

- 🎯 **Годовая статистика вклада** — просмотр ключевых метрик: Commits, Pull Requests, Issues, Reviews и других
- 📊 **Тепловая карта активности** — визуализация распределения ваших вкладов за год или за всё время
- 🏆 **Подбор профиля разработчика** — присвоение персональных тегов профиля на основе ваших паттернов активности
- 📈 **Сравнение по годам** — сравнение с данными прошлого года для отслеживания прогресса
- 🌐 **Анализ языков программирования** — отображение распределения ваших наиболее используемых языков
- ⏰ **Поддержка всей истории** — просмотр всех данных о вкладе с момента создания аккаунта
- 🎨 **Интерфейс в стиле киберпанк** — эффектный дизайн в духе терминала

## 🚀 Быстрый старт

### Требования

- Node.js 18+
- npm, yarn или pnpm

### Установка

```bash
# 克隆仓库
git clone https://github.com/Smartuil/Github-Recap.git
cd Github-Recap

# 安装依赖
npm install

# 启动开发服务器
npm run dev
```

Откройте http://localhost:3000 для просмотра приложения.

### Настройка GitHub Token (необязательно)

Чтобы получить полные годовые данные о вкладе (включая коммиты, PR, issue, ревью, серии активности и т. д.), рекомендуется настроить GitHub Token:

1. Перейдите в [GitHub Settings > Developer settings > Personal access tokens](https://github.com/settings/tokens)
2. Создайте новый Token (Classic) и отметьте разрешение `read:user`
3. Создайте файл `.env.local`:

```env
GITHUB_TOKEN=ghp_your_token_here
```

> 💡 Приложение можно использовать и без токена, но тогда будут доступны только общие данные по публичным репозиториям.

## 📦 Стек технологий

- **Фреймворк**: [Next.js 16](https://nextjs.org/) + React 19
- **Стилизация**: [Tailwind CSS 4](https://tailwindcss.com/)
- **UI-компоненты**: [Radix UI](https://www.radix-ui.com/) + [shadcn/ui](https://ui.shadcn.com/)
- **Анимации**: [Framer Motion](https://www.framer.com/motion/)
- **Источник данных**: GitHub REST API + GraphQL API
- **Язык**: TypeScript

## 🏗️ Структура проекта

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

## 🌍 Развёртывание

### Vercel (рекомендуется)

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/Smartuil/Github-Recap)

1. Сделайте Fork этого репозитория
2. Импортируйте проект в Vercel
3. Настройте переменную окружения `GITHUB_TOKEN` (необязательно)
4. Развёртывание завершено

### EdgeOne Pages

1. Создайте проект в консоли EdgeOne Pages
2. Подключите репозиторий GitHub
3. Команда сборки: `npm run build`
4. Выходной каталог: `.next`
5. Настройте переменные окружения и выполните развёртывание

### Другие платформы

Поддерживается любая платформа с поддержкой Node.js, например Cloudflare Pages, Netlify, Railway и др.

## 📝 Использование

1. **Введите имя пользователя** — укажите имя пользователя GitHub на главной странице
2. **Выберите год** — можно выбрать конкретный год или «За всё время»
3. **Укажите Token** (необязательно) — добавьте GitHub Token для получения более полных данных
4. **Загрузите отчёт** — нажмите на кнопку для загрузки данных
5. **Просматривайте отчёт** — прокручивайте вверх/вниз или используйте клавиатуру для перехода между страницами

## 🤝 Участие в проекте

Будем рады вашим Issue и Pull Request!

## 📄 Лицензия

MIT License

## 🙏 Благодарности

- [GitHub API](https://docs.github.com/en/rest) — источник данных
- [shadcn/ui](https://ui.shadcn.com/) — библиотека UI-компонентов
- [Vercel](https://vercel.com/) — платформа для развёртывания

---

Made with ❤️ by [Smartuil](https://github.com/Smartuil)
