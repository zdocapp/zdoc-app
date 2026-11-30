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

Этот проект представляет собой мобильное свадебное приглашение.

Он разработан на базе React и TypeScript и использует Vite для быстрой и удобной среды разработки.

Для контроля качества и форматирования кода настроены ESLint и Prettier, а стилизация реализована с помощью `emotion/styled`.

Для галереи используется `react-photoswipe-gallery`, а для карты — `react-kakao-maps-sdk`.


![demo2.gif](demo2.gif)

С помощью `js-confetti` добавлен милый эффект конфетти.



## Установка и запуск проекта

1. Клонируйте репозиторий.
```
git clone https://github.com/your-username/mobile-wedding-invitation.git
```
2. Перейдите в папку проекта.
```
cd mobile-wedding-invitation
```
3. Установите необходимые зависимости.
```
npm install
```
4. (Обязательно) Переименуйте файл `.env.sample` в `.env` и укажите в `VITE_APP_KAKAOMAP_JAVASCRIPT_KEY` ключ `JavaScript 키`, выданный в Kakao Developers. Значение `client_id` можно получить после регистрации приложения в [kakao developers](https://developers.kakao.com/console/app). После регистрации откройте в меню «Настройки продукта > Kakao Map» и включите переключатель активации.
5. (Необязательно) Если вы хотите использовать функции лайков (likes) и гостевой книги, потребуется настроить Firebase. Подключите Firebase SDK в файле `src/firebase.ts`. Подробнее о настройке SDK см. в документации [Firebase](https://firebase.google.com/docs/web/setup?hl=ko).
6. Отредактируйте файлы, требующие персонализации (см. чек-лист ниже).
7. Запустите приложение.
```
npm run dev
```



## Чек-лист настройки

- [ ] `src/data.json`: измените данные, отображаемые в свадебном приглашении.
- [ ] `index.html`: обновите фавикон, `title`, метатеги для `og tag` и т. д.
- [ ] `public/thumbnail.jpg`: замените миниатюру (thumbnail).
- [ ] Поместите фотографии для галереи в `assets/images` и импортируйте их в `src/layout/Gallery/Images.ts`. Там же настройте размеры в соответствии с фотографиями.
- [ ] `.env`: необходимо указать `VITE_APP_KAKAOMAP_JAVASCRIPT_KEY=javascript_key`.
- [ ] (Необязательно) `src/firebase.ts`: если используются лайки и гостевая книга, настройте Firebase SDK.
- [ ] (Необязательно) `src/data.json`: при указании банковских реквизитов семей можно добавить ссылки на KakaoPay или Toss с помощью полей `kakaopayAccount` и `tossAccount`.

## Быстрое развертывание после клонирования

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Fheejin-hwang%2Fmobile-wedding-invitation)


## Полезные ссылки

- Разработчик: [heejin-hwang](https://github.com/heejin-hwang)
- Библиотека react-photoswipe-gallery: [react-photoswipe-gallery](https://www.npmjs.com/package/react-photoswipe-gallery)
- Официальная документация react-kakao-maps-sdk: [react-kakao-maps-sdk](https://react-kakao-maps-sdk.jaeseokim.dev/)
- Kakao Developers: https://developers.kakao.com/
- Создать Toss ID: https://toss.me/


Этот проект распространяется под лицензией MIT. Подробнее см. в файле LICENSE.

## Еще одно мобильное свадебное приглашение
Если вы ищете более выверенный дизайн, обратите внимание на [SmallBigWedding](https://bit.ly/4jEJQcg) — приглашение, полное очаровательных деталей.

## Star History

[![Star History Chart](https://api.star-history.com/svg?repos=heejin-hwang/mobile-wedding-invitation&type=Date)](https://star-history.com/#heejin-hwang/mobile-wedding-invitation&Date)
