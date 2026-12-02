# NFT-Gallery
Construire une simple DApp de galerie NFT (NFT Gallery).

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

# Stack technique et prérequis
## Prérequis

Des connaissances de base en HTML, CSS et JavaScript.

Une première connaissance de React (les composants et l'état suffisent).

Node.js et npm (ou yarn) installés sur l'ordinateur.

Le portefeuille MetaMask installé dans le navigateur (dans ce projet, il sert uniquement à fournir la connexion réseau, sans transaction).

## Stack technique principal

React : pour construire l'interface utilisateur du frontend.

Ethers.js : bibliothèque JavaScript permettant de se connecter à Ethereum et d'interagir avec les contrats intelligents.

Alchemy : nous l'utilisons comme fournisseur de nœuds pour offrir à notre dApp un accès blockchain stable et fiable.

# Guide étape par étape
## Étape A : Configurer l'environnement
1. Créer un projet React : ouvrez le terminal (ligne de commande) et saisissez la commande suivante pour créer un nouveau projet React.

   ```
npx create-react-app nft-gallery
cd nft-gallery
```

1. Installer Ethers.js : après être entré dans le répertoire du projet, installez la bibliothèque principale dont nous avons besoin.
   ```
 sudo npm install ethers
```
## Obtenir une clé API Alchemy
Visitez le site web d'Alchemy et inscrivez un compte gratuit. ([Alchemy API](https://www.alchemy.com/))

Après la connexion, cliquez sur "+ CREATE APP" dans le Dashboard.

Choisissez Ethereum comme Chain et Mainnet comme Network.

Une fois créé, cliquez sur "VIEW KEY" et copiez votre adresse HTTPS. Elle ressemble à https://eth-mainnet.g.alchemy.com/v2/YOUR_API_KEY。请妥善保管 Conservez-la précieusement. https://eth-mainnet.g.alchemy.com/v2/YOUR_API_KEY。请妥善保管
![alt text](resources/images/cc1d683dbe77e69b2fb44084e70de2d5.png)

## Écrire le code principal
Ouvrez le fichier src/App.js dans le dossier du projet et modifiez la page.

## Exécuter et tester
1. Retournez au terminal et assurez-vous d'être encore dans le répertoire du projet nft-gallery.

2. Exécutez la commande suivante pour démarrer l'application :
   ```Bash
npm start
```
3. Votre navigateur ouvrira automatiquement un nouvel onglet à l'adresse : http://localhost:3000
4. Cliquez sur le bouton « Interroger les NFT », attendez un instant, et vous verrez les 5 premières images NFT du Bored Ape (BAYC) et leurs noms !
![alt text](resources/images/af133048ba7f7554d97789901076918a.png)

## Remarque : variables d'environnement
Créez un fichier .env dans le répertoire nft-gallery et ajoutez le code suivant :
```
REACT_APP_ALCHEMY_KEY=[YOUR_KEY]
```
