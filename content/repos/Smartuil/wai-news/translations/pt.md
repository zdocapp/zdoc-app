<p align="center">
  <img width="128" height="128" src="./public/icons/logo128.png" />
</p>

<h1 align="center">Wai News</h1>

<p align="center">
  Um site que ajuda a prevenir problemas cervicais enquanto agrega notícias em alta de várias plataformas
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

## Pré-visualização

🌐 [Demonstração online](https://wainews.bonan.online/)

## Recursos

- 🦒 **Exercitar o pescoço** - O conteúdo da página gira aleatoriamente para ajudar a prevenir tensão cervical
- 📰 **Agregação de notícias em alta** - Suporta tópicos em destaque de mais de 12 plataformas (Toutiao, Baidu, Weibo, Bilibili, Zhihu, Douyin, etc.)
- 🗓️ **Guia de folgas** - Veja rapidamente quantos dias faltam para o próximo dia de descanso
- ⚙️ **Três modos de trabalho** - Escolha a intensidade que preferir

### Modos de trabalho

| Modo | Descrição |
|------|------|
| Modo suave | O conteúdo oscila em uma pequena amplitude |
| Modo contínuo | Oscila automaticamente para a esquerda e direita a cada 4s |
| Modo completo | O conteúdo oscila em ângulos aleatórios (padrão) |

### Plataformas de notícias suportadas

Toutiao · Baidu Hot Search · Weibo · Bilibili Hot Search · Zhihu · Douyin · The Paper · Wallstreetcn · CLS · Phoenix New Media · Tieba

## Stack tecnológica

- **Framework**: Vue 3 + TypeScript
- **Build**: Vite 6
- **Estilização**: SCSS
- **Backend**: Supabase Edge Functions
- **API**: [API gratuita de feriados](https://timor.tech/api/holiday)

## Desenvolvimento local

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

## Estrutura do projeto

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

## Agradecimentos

Este projeto é derivado de [dukeluo/wai](https://github.com/dukeluo/wai). Agradecemos ao autor original pela criatividade e espírito open source.

- O guia de folgas é alimentado pela [API gratuita de feriados](https://timor.tech/api/holiday)
- O ícone do aplicativo foi publicado por [OpenClipart-Vectors](https://pixabay.com/zh/users/openclipart-vectors-30363/) no Pixabay

## Apoie o autor

Se este projeto for útil para você, sinta-se à vontade para dar uma Star ⭐ ou pagar um café para o autor:

- [Buy Me a Coffee](https://buymeacoffee.com/smartuil)
- [Página de patrocínio](https://www.bonan.online/Sponsor)

<p>
  <img src="https://unrealenginelibrary-1252512735.cos.ap-guangzhou.myqcloud.com/image/ecfbdb054f5f49d5392c5526e23ec43b.png" width="45%" />
  <img src="https://unrealenginelibrary-1252512735.cos.ap-guangzhou.myqcloud.com/image/10ecab65182fc7bf4453b5a16c206fe5.jpg" width="45%" />
</p>

## Licença

[MPL-2.0](./LICENSE)
