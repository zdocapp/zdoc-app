# 💌 Mobile Wedding Invitation 💌

<sup><div align="left">
  <!-- Keep these links. Translations will automatically update with the README. -->
  [English](https://www.readme-i18n.com/heejin-hwang/mobile-wedding-invitation?lang=en) | 
  [Deutsch](https://www.readme-i18n.com/heejin-hwang/mobile-wedding-invitation?lang=de) | 
  [Español](https://www.readme-i18n.com/heejin-hwang/mobile-wedding-invitation?lang=es) | 
  [français](https://www.readme-i18n.com/heejin-hwang/mobile-wedding-invitation?lang=fr) | 
  [日本語](https://www.readme-i18n.com/heejin-hwang/mobile-wedding-invitation?lang=ja) | 
  [Português](https://www.readme-i18n.com/heejin-hwang/mobile-wedding-invitation?lang=pt) | 
  [Русский](https://www.readme-i18n.com/heejin-hwang/mobile-wedding-invitation?lang=ru) | 
  [中文](https://www.readme-i18n.com/heejin-hwang/mobile-wedding-invitation?lang=zh)
</div></sup>

![demo1.gif](demo1.gif)

このプロジェクトは、モバイル向けの結婚式招待状です。

React と TypeScript をベースに開発されており、Vite を使用して高速かつ手軽な開発環境を提供しています。

ESLint と Prettier を導入しており、スタイリングには `emotion/styled` を使用しています。

ギャラリーには `react-photoswipe-gallery`、地図には `react-kakao-maps-sdk` を採用しています。


![demo2.gif](demo2.gif)

`js-confetti` を利用して、かわいらしい紙吹雪（コンフェッティ）機能を追加しました。



## プロジェクトのインストールと実行方法

1. リポジトリをクローンします。
```
git clone https://github.com/your-username/mobile-wedding-invitation.git
```
2. プロジェクトフォルダへ移動します。
```
cd mobile-wedding-invitation
```
3. 必要な依存パッケージをインストールします。
```
npm install
```
4. （必須）`.env.sample` ファイルの名前を `.env` に変更し、`VITE_APP_KAKAOMAP_JAVASCRIPT_KEY` に Kakao Developers で発行した `JavaScript 키` を設定します。`client_id` は [kakao developers](https://developers.kakao.com/console/app) でアプリケーションを登録すると発行できます。登録後、メニューの「製品設定 > Kakao Map」をクリックし、使用設定トグルをオンにしてください。
5. （任意）likes やゲストブック機能を使用する場合は、Firebase の設定が必要です。`src/firebase.ts` ファイルに Firebase SDK を設定してください。SDK の設定方法は [Firebase](https://firebase.google.com/docs/web/setup?hl=ko) のドキュメントを参照してください。
6. カスタマイズが必要なファイルを編集します（下記のチェックリストを参照）。
7. アプリケーションを実行します。
```
npm run dev
```



## カスタマイズチェックリスト

- [ ] `src/data.json`：招待状に表示する情報を編集します。
- [ ] `index.html`：ファビコン、`title`、`og tag` に使用するメタタグなどを編集します。
- [ ] `public/thumbnail.jpg`：サムネイル画像を差し替えます。
- [ ] `assets/images` にギャラリー用の写真を配置し、`src/layout/Gallery/Images.ts` で import します。ここで写真に合わせてサイズを調整してください。
- [ ] `.env`：`VITE_APP_KAKAOMAP_JAVASCRIPT_KEY=javascript_key` の入力が必要です。
- [ ] （任意）`src/firebase.ts`：likes やゲストブックを使用する場合は Firebase SDK の設定が必要です。
- [ ] （任意）`src/data.json`：ご両家の口座情報を記入する際、`kakaopayAccount`、`tossAccount` 項目を使って KakaoPay や Toss のリンクを追加できます。

## Clone 後すぐにデプロイする

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Fheejin-hwang%2Fmobile-wedding-invitation)


## 参考資料

- 開発者：[heejin-hwang](https://github.com/heejin-hwang)
- react-photoswipe-gallery ライブラリ：[react-photoswipe-gallery](https://www.npmjs.com/package/react-photoswipe-gallery)
- react-kakao-maps-sdk 公式ドキュメント：[react-kakao-maps-sdk](https://react-kakao-maps-sdk.jaeseokim.dev/)
- Kakao Developers：https://developers.kakao.com/
- Toss ID の作成：https://toss.me/


このプロジェクトは MIT ライセンスのもとで配布されています。詳細は LICENSE ファイルを参照してください。

## もうひとつのモバイル結婚式招待状
より整ったデザインをご希望の場合は、[SmallBigWedding](https://bit.ly/4jEJQcg) でかわいいポイント満載の招待状もご利用いただけます。

## Star History

[![Star History Chart](https://api.star-history.com/svg?repos=heejin-hwang/mobile-wedding-invitation&type=Date)](https://star-history.com/#heejin-hwang/mobile-wedding-invitation&Date)
