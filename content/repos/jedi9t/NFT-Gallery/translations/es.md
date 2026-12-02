# NFT-Gallery
Construye una DApp de galería NFT sencilla (NFT Gallery).

<div align="left">
  <!-- Keep these links. Translations will automatically update with the README. -->
  <a href="https://zdoc.app/de/jedi9t/NFT-Gallery">Deutsch</a> |
  <a href="https://zdoc.app/es/jedi9t/NFT-Gallery">Español</a> |
  <a href="https://zdoc.app/fr/jedi9t/NFT-Gallery">Français</a> |
  <a href="https://zdoc.app/ja/jedi9t/NFT-Gallery">日本語</a> |
  <a href="https://zdoc.app/ko/jedi9t/NFT-Gallery">한국어</a> |
  <a href="https://zdoc.app/pt/jedi9t/NFT-Gallery">Português</a> |
  <a href="https://zdoc.app/ru/jedi9t/NFT-Gallery">Русский</a> |
  <a href="https://zdoc.app/en/jedi9t/NFT-Gallery">English</a>
</div>
<br/>

# Stack tecnológico y requisitos previos
## Requisitos previos

Conocimientos básicos de HTML, CSS y JavaScript.

Una comprensión básica de React (con componentes y estado basta).

Node.js y npm (o yarn) instalados en el ordenador.

La cartera MetaMask instalada en el navegador (en este proyecto solo se usa para la conexión de red, no implica transacciones).

## Stack tecnológico principal

React: para construir la interfaz de usuario del frontend.

Ethers.js: biblioteca de JavaScript para conectarse a Ethereum e interactuar con contratos inteligentes.

Alchemy: lo usamos como proveedor de nodos para ofrecer a nuestra dApp un acceso estable y fiable a la blockchain.

# Guía paso a paso
## Paso A: Configurar el entorno
1. Crear un proyecto React: abre el terminal (línea de comandos) e introduce el siguiente comando para crear un nuevo proyecto React.

   ```
npx create-react-app nft-gallery
cd nft-gallery
```

1. Instalar Ethers.js: tras entrar en el directorio del proyecto, instala la biblioteca principal que necesitamos.
   ```
 sudo npm install ethers
```
## Obtener una clave de la API de Alchemy
Visita el sitio web de Alchemy y registra una cuenta gratuita. ([Alchemy API](https://www.alchemy.com/))

Después de iniciar sesión, haz clic en "+ CREATE APP" en el Dashboard.

Elige Ethereum como Chain y Mainnet como Network.

Tras crearlo, haz clic en "VIEW KEY" y copia tu dirección HTTPS. Se parece a https://eth-mainnet.g.alchemy.com/v2/YOUR_API_KEY。请妥善保管 Guárdala bien. https://eth-mainnet.g.alchemy.com/v2/YOUR_API_KEY。请妥善保管
![alt text](resources/images/cc1d683dbe77e69b2fb44084e70de2d5.png)

## Escribir el código principal
Abre el archivo src/App.js en la carpeta del proyecto y edita la página.

## Ejecutar y probar
1. Vuelve al terminal y asegúrate de que sigues en el directorio del proyecto nft-gallery.

2. Ejecuta el siguiente comando para iniciar la aplicación:
   ```Bash
npm start
```
3. Tu navegador abrirá automáticamente una nueva pestaña en: http://localhost:3000
4. Haz clic en el botón "Consultar NFT", espera un momento y verás las 5 primeras imágenes NFT de Bored Ape (BAYC) y sus nombres.
![alt text](resources/images/af133048ba7f7554d97789901076918a.png)

## Nota: variables de entorno
Crea un archivo .env en el directorio nft-gallery y añade el siguiente código:
```
REACT_APP_ALCHEMY_KEY=[YOUR_KEY]
```
