<p align="center">
  <img width="128" height="128" src="./public/icons/logo128.png" />
</p>

<h1 align="center">고개 갸우뚱 뉴스</h1>

<p align="center">
  경추 질환을 예방하면서 여러 플랫폼의 인기 뉴스를 모아볼 수 있는 웹사이트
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

## 미리보기

🌐 [온라인 체험](https://wainews.bonan.online/)

## 주요 기능

- 🦒 **목 스트레칭** - 페이지 콘텐츠가 무작위로 회전하여 거북목 및 경추 질환 예방
- 📰 **인기 뉴스 모아보기** - 12개 이상 플랫폼의 실시간 인기 검색어 지원(Toutiao, Baidu, Weibo, Bilibili, Zhihu, Douyin 등)
- 🗓️ **휴일 가이드** - 다음 휴일까지 며칠 남았는지 빠르게 확인
- ⚙️ **세 가지 작동 모드** - 원하는 강도를 직접 선택

### 작동 모드

| 모드 | 설명 |
|------|------|
| 부드러운 모드 | 콘텐츠가 작은 범위로 기울어짐 |
| 연속 모드 | 4초마다 자동으로 좌우로 기울어짐 |
| 전체 모드 | 콘텐츠가 무작위 각도로 기울어짐(기본값) |

### 지원 뉴스 플랫폼

Toutiao · Baidu Hot Search · Weibo · Bilibili Hot Search · Zhihu · Douyin · The Paper · Wallstreetcn · CLS · Phoenix New Media · Tieba

## 기술 스택

- **프레임워크**: Vue 3 + TypeScript
- **빌드**: Vite 6
- **스타일**: SCSS
- **백엔드**: Supabase Edge Functions
- **API**: [무료 공휴일 API](https://timor.tech/api/holiday)

## 로컬 개발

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

## 프로젝트 구조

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

## 감사의 말

이 프로젝트는 [dukeluo/wai](https://github.com/dukeluo/wai)에서 파생되었습니다. 원작자의 창의성과 오픈 소스 정신에 감사드립니다.

- 휴일 가이드는 [무료 공휴일 API](https://timor.tech/api/holiday)로 구동됩니다
- 앱 아이콘은 [OpenClipart-Vectors](https://pixabay.com/zh/users/openclipart-vectors-30363/)가 Pixabay에 공개한 아이콘입니다

## 작성자 후원

이 프로젝트가 도움이 되었다면 Star ⭐를 누르거나 작성자에게 커피 한 잔을 선물해 주세요:

- [Buy Me a Coffee](https://buymeacoffee.com/smartuil)
- [후원 페이지](https://www.bonan.online/Sponsor)

<p>
  <img src="https://unrealenginelibrary-1252512735.cos.ap-guangzhou.myqcloud.com/image/ecfbdb054f5f49d5392c5526e23ec43b.png" width="45%" />
  <img src="https://unrealenginelibrary-1252512735.cos.ap-guangzhou.myqcloud.com/image/10ecab65182fc7bf4453b5a16c206fe5.jpg" width="45%" />
</p>

## 라이선스

[MPL-2.0](./LICENSE)
