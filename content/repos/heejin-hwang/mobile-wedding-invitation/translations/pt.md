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

Este projeto é um convite de casamento móvel.

Foi desenvolvido com React e TypeScript, utilizando Vite para oferecer um ambiente de desenvolvimento rápido e prático.

Foram configurados ESLint e Prettier, e a estilização foi feita com `emotion/styled`.

A galeria utiliza `react-photoswipe-gallery` e o mapa utiliza `react-kakao-maps-sdk`.


![demo2.gif](demo2.gif)

Um efeito fofo de confetes foi adicionado utilizando `js-confetti`.



## Como instalar e executar o projeto

1. Clone o repositório.
```
git clone https://github.com/your-username/mobile-wedding-invitation.git
```
2. Acesse a pasta do projeto.
```
cd mobile-wedding-invitation
```
3. Instale as dependências necessárias.
```
npm install
```
4. (Obrigatório) Renomeie o arquivo `.env.sample` para `.env` e preencha `VITE_APP_KAKAOMAP_JAVASCRIPT_KEY` com a `JavaScript 키` emitida no Kakao Developers. O `client_id` pode ser obtido após registrar uma aplicação em [kakao developers](https://developers.kakao.com/console/app). Depois de registrar a aplicação, acesse Configurações do Produto > Kakao Map no menu e ative a chave de uso.
5. (Opcional) Caso queira utilizar os recursos de curtidas (likes) e livro de visitas, é necessário configurar o Firebase. Configure o SDK do Firebase no arquivo `src/firebase.ts`. Consulte a documentação do [Firebase](https://firebase.google.com/docs/web/setup?hl=ko) para configurar o SDK.
6. Edite os arquivos que precisam de personalização (consulte o checklist abaixo).
7. Execute a aplicação.
```
npm run dev
```



## Checklist de personalização

- [ ] `src/data.json`: Edite as informações que serão exibidas no convite de casamento.
- [ ] `index.html`: Edite o favicon, o `title` e as meta tags usadas em `og tag`, etc.
- [ ] `public/thumbnail.jpg`: Substitua a imagem de miniatura (thumbnail).
- [ ] Adicione as fotos da galeria em `assets/images` e importe-as em `src/layout/Gallery/Images.ts`. Ajuste o tamanho de cada foto nesse arquivo.
- [ ] `.env`: É necessário preencher `VITE_APP_KAKAOMAP_JAVASCRIPT_KEY=javascript_key`.
- [ ] (Opcional) `src/firebase.ts`: Configure o SDK do Firebase caso utilize likes e livro de visitas.
- [ ] (Opcional) `src/data.json`: Ao preencher os dados bancários das famílias, você pode adicionar links do KakaoPay ou Toss usando os campos `kakaopayAccount` e `tossAccount`.

## Fazer deploy logo após o clone

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Fheejin-hwang%2Fmobile-wedding-invitation)


## Referências

- Desenvolvedora: [heejin-hwang](https://github.com/heejin-hwang)
- Biblioteca react-photoswipe-gallery: [react-photoswipe-gallery](https://www.npmjs.com/package/react-photoswipe-gallery)
- Documentação oficial do react-kakao-maps-sdk: [react-kakao-maps-sdk](https://react-kakao-maps-sdk.jaeseokim.dev/)
- Kakao Developers: https://developers.kakao.com/
- Criar Toss ID: https://toss.me/


Este projeto é distribuído sob a licença MIT. Consulte o arquivo LICENSE para mais detalhes.

## Outro convite de casamento móvel
Se você prefere um design ainda mais refinado, pode experimentar um convite cheio de detalhes encantadores no [SmallBigWedding](https://bit.ly/4jEJQcg).

## Star History

[![Star History Chart](https://api.star-history.com/svg?repos=heejin-hwang/mobile-wedding-invitation&type=Date)](https://star-history.com/#heejin-hwang/mobile-wedding-invitation&Date)
