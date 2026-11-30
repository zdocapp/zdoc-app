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

This project is a mobile wedding invitation.

It is built with React and TypeScript, using Vite to provide a fast and convenient development environment.

ESLint and Prettier are configured for code quality and formatting, and styling is implemented with `emotion/styled`.

The photo gallery uses `react-photoswipe-gallery`, and the map uses `react-kakao-maps-sdk`.


![demo2.gif](demo2.gif)

A cute confetti effect has been added using `js-confetti`.



## Installation & Getting Started

1. Clone the repository.
```
git clone https://github.com/your-username/mobile-wedding-invitation.git
```
2. Navigate into the project directory.
```
cd mobile-wedding-invitation
```
3. Install the required dependencies.
```
npm install
```
4. (Required) Rename `.env.sample` to `.env` and set `VITE_APP_KAKAOMAP_JAVASCRIPT_KEY` to the `JavaScript 키` issued by Kakao Developers. You can obtain `client_id` after registering an application in [kakao developers](https://developers.kakao.com/console/app). After registering the app, go to Product Settings > Kakao Map in the menu and turn on the activation toggle.
5. (Optional) If you want to use the likes and guestbook features, Firebase setup is required. Configure the Firebase SDK in `src/firebase.ts`. Refer to the [Firebase](https://firebase.google.com/docs/web/setup?hl=ko) documentation for setup instructions.
6. Edit the files that require customization (see the checklist below).
7. Run the application.
```
npm run dev
```



## Customization Checklist

- [ ] `src/data.json`: Update the details to be displayed in the wedding invitation.
- [ ] `index.html`: Update the favicon, `title`, and meta tags used for Open Graph (`og tag`), etc.
- [ ] `public/thumbnail.jpg`: Replace the thumbnail image.
- [ ] Add your gallery photos to `assets/images` and import them in `src/layout/Gallery/Images.ts`. Adjust the image dimensions there to match your photos.
- [ ] `.env`: Set `VITE_APP_KAKAOMAP_JAVASCRIPT_KEY=javascript_key`.
- [ ] (Optional) `src/firebase.ts`: Configure the Firebase SDK if you use likes and the guestbook.
- [ ] (Optional) `src/data.json`: When entering bank account details for the families, you can add KakaoPay or Toss links using the `kakaopayAccount` and `tossAccount` fields.

## Deploy Immediately After Cloning

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Fheejin-hwang%2Fmobile-wedding-invitation)


## References

- Developer: [heejin-hwang](https://github.com/heejin-hwang)
- react-photoswipe-gallery library: [react-photoswipe-gallery](https://www.npmjs.com/package/react-photoswipe-gallery)
- react-kakao-maps-sdk official docs: [react-kakao-maps-sdk](https://react-kakao-maps-sdk.jaeseokim.dev/)
- Kakao Developers: https://developers.kakao.com/
- Create a Toss ID: https://toss.me/


This project is distributed under the MIT License. See the LICENSE file for details.

## Another Mobile Wedding Invitation
If you want a more polished design, check out [SmallBigWedding](https://bit.ly/4jEJQcg) for an invitation full of charming touches.

## Star History

[![Star History Chart](https://api.star-history.com/svg?repos=heejin-hwang/mobile-wedding-invitation&type=Date)](https://star-history.com/#heejin-hwang/mobile-wedding-invitation&Date)
