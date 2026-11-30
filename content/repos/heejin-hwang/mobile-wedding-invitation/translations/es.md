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

Este proyecto es una invitación de boda móvil.

Está desarrollado con React y TypeScript, y utiliza Vite para ofrecer un entorno de desarrollo rápido y sencillo.

Se han configurado ESLint y Prettier, y los estilos se han creado con `emotion/styled`.

Para la galería se utiliza `react-photoswipe-gallery` y para el mapa, `react-kakao-maps-sdk`.


![demo2.gif](demo2.gif)

También se ha añadido un adorable efecto de confeti mediante `js-confetti`.



## Instalación y ejecución del proyecto

1. Clona el repositorio.
```
git clone https://github.com/your-username/mobile-wedding-invitation.git
```
2. Accede a la carpeta del proyecto.
```
cd mobile-wedding-invitation
```
3. Instala las dependencias necesarias.
```
npm install
```
4. (Obligatorio) Renombra el archivo `.env.sample` a `.env` y asigna a `VITE_APP_KAKAOMAP_JAVASCRIPT_KEY` la `JavaScript 키` emitida por Kakao Developers. Puedes obtener el `client_id` tras registrar una aplicación en [kakao developers](https://developers.kakao.com/console/app). Una vez registrada la aplicación, abre Configuración de producto > Kakao Map en el menú y activa el interruptor de uso.
5. (Opcional) Si deseas utilizar las funciones de «me gusta» (likes) y libro de visitas, necesitarás configurar Firebase. Configura el SDK de Firebase en `src/firebase.ts`. Puedes consultar la documentación de [Firebase](https://firebase.google.com/docs/web/setup?hl=ko) para configurar el SDK.
6. Edita los archivos que requieran personalización (consulta la lista de verificación a continuación).
7. Ejecuta la aplicación.
```
npm run dev
```



## Lista de verificación de personalización

- [ ] `src/data.json`: Edita la información que aparecerá en la invitación de boda.
- [ ] `index.html`: Modifica el favicon, el `title` y las metaetiquetas utilizadas para `og tag`, etc.
- [ ] `public/thumbnail.jpg`: Reemplaza la imagen en miniatura.
- [ ] Coloca las fotos de la galería en `assets/images` e impórtalas en `src/layout/Gallery/Images.ts`. Ajusta allí las dimensiones según cada foto.
- [ ] `.env`: Es necesario introducir `VITE_APP_KAKAOMAP_JAVASCRIPT_KEY=javascript_key`.
- [ ] (Opcional) `src/firebase.ts`: Si utilizas likes y el libro de visitas, configura el SDK de Firebase.
- [ ] (Opcional) `src/data.json`: Al introducir los números de cuenta de los familiares, puedes añadir enlaces de KakaoPay o Toss mediante los campos `kakaopayAccount` y `tossAccount`.

## Desplegar inmediatamente después de clonar

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Fheejin-hwang%2Fmobile-wedding-invitation)


## Referencias

- Desarrolladora: [heejin-hwang](https://github.com/heejin-hwang)
- Biblioteca react-photoswipe-gallery: [react-photoswipe-gallery](https://www.npmjs.com/package/react-photoswipe-gallery)
- Documentación oficial de react-kakao-maps-sdk: [react-kakao-maps-sdk](https://react-kakao-maps-sdk.jaeseokim.dev/)
- Kakao Developers: https://developers.kakao.com/
- Crear un Toss ID: https://toss.me/


Este proyecto se distribuye bajo la licencia MIT. Consulta el archivo LICENSE para más detalles.

## Otra invitación de boda móvil
Si buscas un diseño más refinado, puedes probar una invitación llena de detalles encantadores en [SmallBigWedding](https://bit.ly/4jEJQcg).

## Star History

[![Star History Chart](https://api.star-history.com/svg?repos=heejin-hwang/mobile-wedding-invitation&type=Date)](https://star-history.com/#heejin-hwang/mobile-wedding-invitation&Date)
