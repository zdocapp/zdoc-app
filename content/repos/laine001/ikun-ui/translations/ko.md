# IKUN-UI - Vue 3 컴포넌트 라이브러리

<p>
  <img alt="logo" src="https://laine001.github.io/ikun-ui/layer5.png" width="180" height="180" />
</p>

<h1>
  IKUNUI
</h1>

<p>
  <a href="https://www.zdoc.app/zh/laine001/ikun-ui">中文文档</a>
</p>

<p>
  TypeScript와 Vite로 구축된 가볍고 커스터마이징 가능한 Vue 3 UI 컴포넌트 라이브러리입니다. 모던 웹 애플리케이션을 위한 28개 이상의 바로 사용 가능한 컴포넌트를 제공합니다.
<br />
📖 문서: <a href="https://laine001.github.io/ikun-ui/">IKUN-UI Docs</a> | 🇨🇳 중국 내 미러: https://laine001.gitee.io/ikun-ui/ 또는 https://ikun-cool.netlify.app/
</p>

<p>
  <img src="https://github.com/LAINE001/ik-ui/actions/workflows/pages.yml/badge.svg?branch=master" />
  <img src="https://codecov.io/gh/LAINE001/ik-ui/branch/master/graph/badge.svg?token=0D5SALPD1A" />
  <a href="https://www.npmjs.com/package/ikuiv"><img src="https://badgen.net/npm/v/ikuiv" /></a>
  <img src="https://img.shields.io/github/license/laine001/ik-ui?color=red" />
</p>

## 주요 특징

- 🏀 vue3、typescript
- ⚡ vite3
- 🌈 pnpm
- ✨ monorepo

## 설치

`npm`으로 설치:

```bash
npm i ikun-ui
```

`yarn` 또는 `pnpm`으로 설치:

```bash
yarn add ikun-ui

pnpm add ikun-ui
```

## 빠른 시작

```js
import { createApp } from 'vue'
import App from './app.vue'

import ikun from 'ikun-ui'
import 'ikunui/lib/index.css'

createApp(App).use(ikun).mount('#app')

// or

import { IkButton } from 'ikun-ui'
app.use(IkButton)
```

자세한 내용은 [빠른 시작](https://laine001.github.io/ikun-ui)에서 확인하세요

## 링크

- [문서](https://laine001.github.io/ikun-ui)
- [타임라인](https://laine001.github.io/ikun-ui)
- [더 보기](https://laine001.github.io/ikun-ui)

## 참여하기

아이디어가 있으신가요? 함께 참여할 수 있습니다

## 기여자

<a href="https://github.com/LAINE001/ikun-ui/graphs/contributors">
  <img src="https://contrib.rocks/image?repo=laine001/ikun-ui" width="80" />
</a>

## 감사의 말

여러 훌륭한 커뮤니티 프로젝트로부터 많은 영감을 얻었습니다

- [Element-plus](https://github.com/element-plus/element-plus)
- [Vant](https://github.com/youzan/vant)
- [Varlet](https://github.com/varletjs/varlet)
- [Antd](https://ant.design/index-cn)
- [Fighting-Design](https://github.com/LAINE001/fighting-design)

## 라이선스

[MIT](https://github.com/LAINE001/ikun-ui/blob/master/LICENSE)
