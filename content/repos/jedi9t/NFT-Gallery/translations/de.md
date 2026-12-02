# NFT-Gallery
Eine einfache NFT-Galerie-DApp (NFT Gallery) aufbauen.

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

# Technologiestapel und Vorkenntnisse
## Vorkenntnisse

Grundlegende HTML-, CSS- und JavaScript-Kenntnisse.

Erste Kenntnisse in React (Komponenten und State reichen).

Node.js und npm (oder yarn) sind auf dem Computer installiert.

Ein MetaMask-Wallet ist im Browser installiert (in diesem Projekt dient es nur zur Netzwerkverbindung, es finden keine Transaktionen statt).

## Kerntechnologien

React: zum Aufbau der Frontend-Benutzeroberfläche.

Ethers.js: JavaScript-Bibliothek zur Verbindung mit Ethereum und zur Interaktion mit Smart Contracts.

Alchemy: wir verwenden es als Knotenanbieter, um unserer dApp einen stabilen und zuverlässigen Blockchain-Zugang zu bieten.

# Praxisschritte (Step-by-Step Guide)
## Schritt A: Umgebung einrichten
1. React-Projekt erstellen: Öffne das Terminal (Kommandozeile) und gib den folgenden Befehl ein, um ein neues React-Projekt zu erstellen.

   ```
npx create-react-app nft-gallery
cd nft-gallery
```

1. Ethers.js installieren: Installiere nach dem Wechsel in das Projektverzeichnis die benötigte Kernbibliothek.
   ```
 sudo npm install ethers
```
## Alchemy-API-Schlüssel abrufen
Besuche die Alchemy-Website und registriere ein kostenloses Konto. ([Alchemy API](https://www.alchemy.com/))

Klicke nach der Anmeldung im Dashboard auf "+ CREATE APP".

Wähle bei Chain Ethereum und bei Network Mainnet aus.

Klicke nach der Erstellung auf "VIEW KEY" und kopiere deine HTTPS-Adresse. Sie sieht aus wie https://eth-mainnet.g.alchemy.com/v2/YOUR_API_KEY。请妥善保管 Bewahre sie sicher auf. https://eth-mainnet.g.alchemy.com/v2/YOUR_API_KEY。请妥善保管
![alt text](resources/images/cc1d683dbe77e69b2fb44084e70de2d5.png)

## Kerncode schreiben
Öffne die Datei src/App.js im Projektordner und bearbeite die Seite.

## Ausführen und Testen
1. Kehre zum Terminal zurück und stelle sicher, dass du dich noch im Projektverzeichnis nft-gallery befindest.

2. Führe den folgenden Befehl aus, um die App zu starten:
   ```Bash
npm start
```
3. Dein Browser öffnet automatisch einen neuen Tab unter: http://localhost:3000
4. Klicke auf die Schaltfläche "查询NFT" (NFT abfragen), warte einen Moment, und du siehst die ersten 5 NFT-Bilder der Bored Ape (BAYC) mit ihren Namen!
![alt text](resources/images/af133048ba7f7554d97789901076918a.png)

## Hinweis: Umgebungsvariablen konfigurieren
Lege im Verzeichnis nft-gallery eine Datei .env an und füge folgenden Code hinzu:
```
REACT_APP_ALCHEMY_KEY=[YOUR_KEY]
```
