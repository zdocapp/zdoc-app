<p align="center">
  <img width="128" height="128" src="./public/icons/logo128.png" />
</p>

<h1 align="center">Wai News</h1>

<p align="center">
  Un sitio web que ayuda a prevenir molestias cervicales mientras reúne noticias de tendencia de múltiples plataformas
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

## Vista previa

🌐 [Demo en línea](https://wainews.bonan.online/)

## Características

- 🦒 **Ejercita el cuello** - El contenido de la página gira aleatoriamente para ayudar a prevenir la fatiga cervical
- 📰 **Agregación de noticias populares** - Compatible con tendencias de más de 12 plataformas (Toutiao, Baidu, Weibo, Bilibili, Zhihu, Douyin, etc.)
- 🗓️ **Guía de días libres** - Consulta rápidamente cuántos días faltan para el próximo día de descanso
- ⚙️ **Tres modos de trabajo** - Elige la intensidad que prefieras

### Modos de trabajo

| Modo | Descripción |
|------|------|
| Modo suave | El contenido se inclina en un rango pequeño |
| Modo continuo | Se inclina automáticamente a izquierda y derecha cada 4 s |
| Modo completo | El contenido se inclina en ángulos aleatorios (predeterminado) |

### Plataformas de noticias compatibles

Toutiao · Baidu Hot Search · Weibo · Bilibili Hot Search · Zhihu · Douyin · The Paper · Wallstreetcn · CLS · Phoenix New Media · Tieba

## Stack tecnológico

- **Framework**: Vue 3 + TypeScript
- **Compilación**: Vite 6
- **Estilos**: SCSS
- **Backend**: Supabase Edge Functions
- **API**: [API gratuita de festivos](https://timor.tech/api/holiday)

## Desarrollo local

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

## Estructura del proyecto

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

## Agradecimientos

Este proyecto deriva de [dukeluo/wai](https://github.com/dukeluo/wai). Gracias al autor original por su creatividad y espíritu de código abierto.

- La guía de días libres funciona con la [API gratuita de festivos](https://timor.tech/api/holiday)
- El icono de la aplicación fue publicado por [OpenClipart-Vectors](https://pixabay.com/zh/users/openclipart-vectors-30363/) en Pixabay

## Apoya al autor

Si este proyecto te resulta útil, no dudes en darle una Star ⭐ o invitar al autor a un café:

- [Buy Me a Coffee](https://buymeacoffee.com/smartuil)
- [Página de patrocinio](https://www.bonan.online/Sponsor)

<p>
  <img src="https://unrealenginelibrary-1252512735.cos.ap-guangzhou.myqcloud.com/image/ecfbdb054f5f49d5392c5526e23ec43b.png" width="45%" />
  <img src="https://unrealenginelibrary-1252512735.cos.ap-guangzhou.myqcloud.com/image/10ecab65182fc7bf4453b5a16c206fe5.jpg" width="45%" />
</p>

## Licencia

[MPL-2.0](./LICENSE)
