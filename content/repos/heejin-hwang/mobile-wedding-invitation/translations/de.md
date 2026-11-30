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

Dieses Projekt ist eine mobile Hochzeitseinladung.

Es wurde auf Basis von React und TypeScript entwickelt und nutzt Vite für eine schnelle und unkomplizierte Entwicklungsumgebung.

Für Codequalität und Formatierung kommen ESLint und Prettier zum Einsatz, das Styling erfolgt mit `emotion/styled`.

Für die Galerie wird `react-photoswipe-gallery` und für die Karte `react-kakao-maps-sdk` verwendet.


![demo2.gif](demo2.gif)

Mit `js-confetti` wurde zudem ein niedlicher Konfetti-Effekt integriert.



## Installation und Ausführung

1. Repository klonen:
```
git clone https://github.com/your-username/mobile-wedding-invitation.git
```
2. In das Projektverzeichnis wechseln:
```
cd mobile-wedding-invitation
```
3. Erforderliche Abhängigkeiten installieren:
```
npm install
```
4. (Erforderlich) Benennen Sie die Datei `.env.sample` in `.env` um und tragen Sie bei `VITE_APP_KAKAOMAP_JAVASCRIPT_KEY` den von Kakao Developers ausgestellten `JavaScript 키` ein. Die `client_id` erhalten Sie nach der Registrierung Ihrer Anwendung bei [kakao developers](https://developers.kakao.com/console/app). Öffnen Sie nach der Registrierung im Menü „Produkteinstellungen > Kakao Map“ (제품설정 > 카카오맵) und aktivieren Sie den Nutzungsschalter.
5. (Optional) Wenn Sie die Funktionen für Likes und Gästebuch nutzen möchten, ist eine Firebase-Konfiguration erforderlich. Konfigurieren Sie das Firebase SDK in der Datei `src/firebase.ts`. Weitere Hinweise finden Sie in der [Firebase](https://firebase.google.com/docs/web/setup?hl=ko)-Dokumentation.
6. Passen Sie die Dateien an, die individuelle Inhalte erfordern (siehe Checkliste unten).
7. Anwendung starten:
```
npm run dev
```



## Anpassungs-Checkliste

- [ ] `src/data.json`: Passen Sie die Informationen an, die in der Hochzeitseinladung angezeigt werden sollen.
- [ ] `index.html`: Passen Sie Favicon, `title`, Meta-Tags für `og tag` usw. an.
- [ ] `public/thumbnail.jpg`: Ersetzen Sie das Vorschaubild (Thumbnail).
- [ ] Legen Sie die Galeriebilder in `assets/images` ab und importieren Sie sie in `src/layout/Gallery/Images.ts`. Passen Sie dort die Bildgrößen entsprechend an.
- [ ] `.env`: Tragen Sie `VITE_APP_KAKAOMAP_JAVASCRIPT_KEY=javascript_key` ein.
- [ ] (Optional) `src/firebase.ts`: Wenn Sie Likes und das Gästebuch verwenden, konfigurieren Sie das Firebase SDK.
- [ ] (Optional) `src/data.json`: Beim Eintragen der Kontodaten der Familien können Sie über die Felder `kakaopayAccount` und `tossAccount` Links zu KakaoPay oder Toss hinzufügen.

## Direkt nach dem Klonen bereitstellen

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Fheejin-hwang%2Fmobile-wedding-invitation)


## Referenzen

- Entwicklerin: [heejin-hwang](https://github.com/heejin-hwang)
- react-photoswipe-gallery Bibliothek: [react-photoswipe-gallery](https://www.npmjs.com/package/react-photoswipe-gallery)
- Offizielle Dokumentation zu react-kakao-maps-sdk: [react-kakao-maps-sdk](https://react-kakao-maps-sdk.jaeseokim.dev/)
- Kakao Developers: https://developers.kakao.com/
- Toss ID erstellen: https://toss.me/


Dieses Projekt steht unter der MIT-Lizenz. Weitere Informationen finden Sie in der Datei LICENSE.

## Eine weitere mobile Hochzeitseinladung
Wenn Sie ein noch aufgeräumteres Design bevorzugen, finden Sie bei [SmallBigWedding](https://bit.ly/4jEJQcg) eine Hochzeitseinladung voller liebevoller Details.

## Star History

[![Star History Chart](https://api.star-history.com/svg?repos=heejin-hwang/mobile-wedding-invitation&type=Date)](https://star-history.com/#heejin-hwang/mobile-wedding-invitation&Date)
