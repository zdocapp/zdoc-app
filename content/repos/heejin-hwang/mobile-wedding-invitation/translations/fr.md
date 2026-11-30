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

Ce projet est un faire-part de mariage mobile.

Développé avec React et TypeScript, il s'appuie sur Vite pour offrir un environnement de développement rapide et simple.

ESLint et Prettier ont été configurés, et le style repose sur `emotion/styled`.

La galerie photo utilise `react-photoswipe-gallery` et la carte utilise `react-kakao-maps-sdk`.


![demo2.gif](demo2.gif)

Un joli effet de confettis a été ajouté à l'aide de `js-confetti`.



## Installation et lancement du projet

1. Clonez le dépôt.
```
git clone https://github.com/your-username/mobile-wedding-invitation.git
```
2. Accédez au dossier du projet.
```
cd mobile-wedding-invitation
```
3. Installez les dépendances nécessaires.
```
npm install
```
4. (Requis) Renommez le fichier `.env.sample` en `.env` et renseignez `VITE_APP_KAKAOMAP_JAVASCRIPT_KEY` avec la `JavaScript 키` délivrée par Kakao Developers. Vous pouvez obtenir le `client_id` après avoir enregistré une application sur [kakao developers](https://developers.kakao.com/console/app). Une fois l'application enregistrée, cliquez sur Paramètres produit > Kakao Map dans le menu, puis activez le bouton d'activation.
5. (Facultatif) Si vous souhaitez utiliser les fonctionnalités de mentions « J'aime » (likes) et de livre d'or, une configuration Firebase est nécessaire. Configurez le SDK Firebase dans `src/firebase.ts`. Vous pouvez consulter la documentation [Firebase](https://firebase.google.com/docs/web/setup?hl=ko) pour configurer le SDK.
6. Modifiez les fichiers nécessitant une personnalisation (voir la liste de contrôle ci-dessous).
7. Lancez l'application.
```
npm run dev
```



## Liste de contrôle de personnalisation

- [ ] `src/data.json` : Modifiez les informations qui figureront sur le faire-part.
- [ ] `index.html` : Modifiez le favicon, le `title` ainsi que les balises meta utilisées pour `og tag`, etc.
- [ ] `public/thumbnail.jpg` : Remplacez l'image miniature.
- [ ] Placez les photos de la galerie dans `assets/images` et importez-les dans `src/layout/Gallery/Images.ts`. Ajustez-y les dimensions en fonction de chaque photo.
- [ ] `.env` : Renseignez `VITE_APP_KAKAOMAP_JAVASCRIPT_KEY=javascript_key`.
- [ ] (Facultatif) `src/firebase.ts` : Configurez le SDK Firebase si vous utilisez les likes et le livre d'or.
- [ ] (Facultatif) `src/data.json` : Lors de la saisie des coordonnées bancaires des familles, vous pouvez ajouter des liens KakaoPay ou Toss via les champs `kakaopayAccount` et `tossAccount`.

## Déployer immédiatement après le clonage

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Fheejin-hwang%2Fmobile-wedding-invitation)


## Références

- Développeuse : [heejin-hwang](https://github.com/heejin-hwang)
- Bibliothèque react-photoswipe-gallery : [react-photoswipe-gallery](https://www.npmjs.com/package/react-photoswipe-gallery)
- Documentation officielle de react-kakao-maps-sdk : [react-kakao-maps-sdk](https://react-kakao-maps-sdk.jaeseokim.dev/)
- Kakao Developers : https://developers.kakao.com/
- Créer un Toss ID : https://toss.me/


Ce projet est distribué sous licence MIT. Consultez le fichier LICENSE pour plus de détails.

## Un autre faire-part de mariage mobile
Si vous recherchez un design encore plus soigné, découvrez des faire-part pleins de jolis détails sur [SmallBigWedding](https://bit.ly/4jEJQcg).

## Star History

[![Star History Chart](https://api.star-history.com/svg?repos=heejin-hwang/mobile-wedding-invitation&type=Date)](https://star-history.com/#heejin-hwang/mobile-wedding-invitation&Date)
