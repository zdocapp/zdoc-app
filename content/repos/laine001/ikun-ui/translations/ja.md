# IKUN-UI - Vue 3 コンポーネントライブラリ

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
  TypeScript と Vite で構築された、軽量でカスタマイズ可能な Vue 3 UI コンポーネントライブラリです。モダンな Web アプリケーション向けに 28 種類以上のすぐ使えるコンポーネントを提供します。
<br />
📖 ドキュメント: <a href="https://laine001.github.io/ikun-ui/">IKUN-UI Docs</a> | 🇨🇳 中国国内ミラー: https://laine001.gitee.io/ikun-ui/ または https://ikun-cool.netlify.app/
</p>

<p>
  <img src="https://github.com/LAINE001/ik-ui/actions/workflows/pages.yml/badge.svg?branch=master" />
  <img src="https://codecov.io/gh/LAINE001/ik-ui/branch/master/graph/badge.svg?token=0D5SALPD1A" />
  <a href="https://www.npmjs.com/package/ikuiv"><img src="https://badgen.net/npm/v/ikuiv" /></a>
  <img src="https://img.shields.io/github/license/laine001/ik-ui?color=red" />
</p>

## 特徴

- 🏀 vue3、typescript
- ⚡ vite3
- 🌈 pnpm
- ✨ monorepo

## インストール

`npm` を使ってインストール：

```bash
npm i ikun-ui
```

`yarn` または `pnpm` を使ってインストール：

```bash
yarn add ikun-ui

pnpm add ikun-ui
```

## クイックスタート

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

詳細は [クイックスタート](https://laine001.github.io/ikun-ui) をご覧ください

## リンク

- [ドキュメント](https://laine001.github.io/ikun-ui)
- [タイムライン](https://laine001.github.io/ikun-ui)
- [その他](https://laine001.github.io/ikun-ui)

## 参加する

アイデアをお持ちですか？ぜひご参加ください

## コントリビューター

<a href="https://github.com/LAINE001/ikun-ui/graphs/contributors">
  <img src="https://contrib.rocks/image?repo=laine001/ikun-ui" width="80" />
</a>

## 謝辞

多くの優れたコミュニティプロジェクトから学びました

- [Element-plus](https://github.com/element-plus/element-plus)
- [Vant](https://github.com/youzan/vant)
- [Varlet](https://github.com/varletjs/varlet)
- [Antd](https://ant.design/index-cn)
- [Fighting-Design](https://github.com/LAINE001/fighting-design)

## ライセンス

[MIT](https://github.com/LAINE001/ikun-ui/blob/master/LICENSE)
