<p align="center">
  <img width="128" height="128" src="./public/icons/logo128.png" />
</p>

<h1 align="center">Новости с наклоном шеи</h1>

<p align="center">
  Веб-сайт для профилактики шейного остеохондроза, который одновременно собирает популярные новости с разных платформ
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

## Предпросмотр

🌐 [Онлайн-демо](https://wainews.bonan.online/)

## Возможности

- 🦒 **Разминка шеи** — содержимое страницы поворачивается случайным образом для профилактики проблем с шеей
- 📰 **Агрегация горячих новостей** — поддержка трендов с 12+ платформ (Toutiao, Baidu, Weibo, Bilibili, Zhihu, Douyin и др.)
- 🗓️ **Гид по выходным** — быстрый просмотр, сколько дней осталось до ближайшего выходного
- ⚙️ **Три режима работы** — выберите комфортную интенсивность

### Режимы работы

| Режим | Описание |
|------|------|
| Мягкий режим | Содержимое слегка наклоняется в небольшом диапазоне |
| Непрерывный режим | Автоматический наклон влево и вправо каждые 4 с |
| Полный режим | Содержимое наклоняется под случайными углами (по умолчанию) |

### Поддерживаемые новостные платформы

Toutiao · Baidu Hot Search · Weibo · Bilibili Hot Search · Zhihu · Douyin · The Paper · Wallstreetcn · CLS · Phoenix New Media · Tieba

## Технологический стек

- **Фреймворк**: Vue 3 + TypeScript
- **Сборка**: Vite 6
- **Стили**: SCSS
- **Бэкенд**: Supabase Edge Functions
- **API**: [Бесплатный API праздников](https://timor.tech/api/holiday)

## Локальная разработка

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

## Структура проекта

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

## Благодарности

Этот проект основан на [dukeluo/wai](https://github.com/dukeluo/wai). Спасибо оригинальному автору за креативную идею и дух open source.

- Гид по выходным работает на базе [бесплатного API праздников](https://timor.tech/api/holiday)
- Иконка приложения опубликована автором [OpenClipart-Vectors](https://pixabay.com/zh/users/openclipart-vectors-30363/) на Pixabay

## Поддержать автора

Если этот проект оказался вам полезен, поставьте Star ⭐ или угостите автора кофе:

- [Buy Me a Coffee](https://buymeacoffee.com/smartuil)
- [Страница поддержки](https://www.bonan.online/Sponsor)

<p>
  <img src="https://unrealenginelibrary-1252512735.cos.ap-guangzhou.myqcloud.com/image/ecfbdb054f5f49d5392c5526e23ec43b.png" width="45%" />
  <img src="https://unrealenginelibrary-1252512735.cos.ap-guangzhou.myqcloud.com/image/10ecab65182fc7bf4453b5a16c206fe5.jpg" width="45%" />
</p>

## Лицензия

[MPL-2.0](./LICENSE)
