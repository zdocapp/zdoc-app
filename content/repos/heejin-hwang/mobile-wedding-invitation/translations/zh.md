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

这是一个移动端电子婚礼请柬项目。

项目基于 React 和 TypeScript 开发，使用 Vite 提供快速、便捷的开发环境。

集成了 ESLint 和 Prettier，并使用 `emotion/styled` 进行样式编写。

相册功能采用 `react-photoswipe-gallery`，地图功能采用 `react-kakao-maps-sdk`。


![demo2.gif](demo2.gif)

还利用 `js-confetti` 加入了可爱的彩带纸屑特效。



## 项目安装与运行方法

1. 克隆仓库。
```
git clone https://github.com/your-username/mobile-wedding-invitation.git
```
2. 进入项目目录。
```
cd mobile-wedding-invitation
```
3. 安装所需依赖。
```
npm install
```
4. （必填）将 `.env.sample` 文件重命名为 `.env`，并在 `VITE_APP_KAKAOMAP_JAVASCRIPT_KEY` 中填入在 Kakao Developers 申请的 `JavaScript 키`。`client_id` 可在 [kakao developers](https://developers.kakao.com/console/app) 注册应用后获取。注册应用后，在菜单中依次点击「产品设置 > Kakao Map」，并将启用开关设为开启状态。
5. （可选）如需使用点赞（likes）和留言簿功能，需要配置 Firebase。请在 `src/firebase.ts` 文件中配置 Firebase SDK，具体配置可参考 [Firebase](https://firebase.google.com/docs/web/setup?hl=ko) 文档。
6. 修改需要自定义的文件（参见下方检查清单）。
7. 启动应用。
```
npm run dev
```



## 自定义检查清单

- [ ] `src/data.json`：修改请柬中展示的各项信息。
- [ ] `index.html`：修改网站图标（favicon）、`title` 以及用于 `og tag` 的 meta 标签等。
- [ ] `public/thumbnail.jpg`：替换缩略图照片。
- [ ] 将相册照片放入 `assets/images`，并在 `src/layout/Gallery/Images.ts` 中导入，同时在此处根据照片调整尺寸。
- [ ] `.env`：需要填写 `VITE_APP_KAKAOMAP_JAVASCRIPT_KEY=javascript_key`。
- [ ] （可选）`src/firebase.ts`：如需使用点赞和留言簿功能，需配置 Firebase SDK。
- [ ] （可选）`src/data.json`：填写双方家庭收款账号时，可通过 `kakaopayAccount`、`tossAccount` 字段添加 KakaoPay 或 Toss 链接。

## 克隆后一键部署

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Fheejin-hwang%2Fmobile-wedding-invitation)


## 参考资料

- 开发者：[heejin-hwang](https://github.com/heejin-hwang)
- react-photoswipe-gallery 库：[react-photoswipe-gallery](https://www.npmjs.com/package/react-photoswipe-gallery)
- react-kakao-maps-sdk 官方文档：[react-kakao-maps-sdk](https://react-kakao-maps-sdk.jaeseokim.dev/)
- Kakao Developers：https://developers.kakao.com/
- 创建 Toss ID：https://toss.me/


本项目基于 MIT 许可证发布，详情请参阅 LICENSE 文件。

## 另一款移动端婚礼请柬
如果你希望获得更加精致规整的设计，可以在 [SmallBigWedding](https://bit.ly/4jEJQcg) 体验充满可爱巧思的婚礼请柬。

## Star History

[![Star History Chart](https://api.star-history.com/svg?repos=heejin-hwang/mobile-wedding-invitation&type=Date)](https://star-history.com/#heejin-hwang/mobile-wedding-invitation&Date)
