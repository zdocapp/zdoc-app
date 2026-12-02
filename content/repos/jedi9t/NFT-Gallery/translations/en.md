# NFT-Gallery
Build a simple NFT gallery DApp (NFT Gallery).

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

# Tech Stack and Prerequisites
## Prerequisites

Basic HTML, CSS and JavaScript knowledge.

A basic understanding of React (components and state are enough).

Node.js and npm (or yarn) installed on your computer.

The MetaMask wallet installed in the browser (in this project it is only used to provide the network connection; no transactions are involved).

## Core Tech Stack

React: used to build the frontend user interface.

Ethers.js: a JavaScript library for connecting to Ethereum and interacting with smart contracts.

Alchemy: we use it as a node provider to give our dApp stable and reliable blockchain access.

# Step-by-Step Guide
## Step A: Set up the environment
1. Create a React project: open your terminal (command line) and enter the following command to create a new React project.

   ```
npx create-react-app nft-gallery
cd nft-gallery
```

1. Install Ethers.js: after entering the project directory, install the core library we need.
   ```
 sudo npm install ethers
```
## Get an Alchemy API key
Visit the Alchemy website and register a free account. ([Alchemy API](https://www.alchemy.com/))

After logging in, click "+ CREATE APP" in the Dashboard.

Choose Ethereum as Chain and Mainnet as Network.

After creation, click "VIEW KEY" and copy your HTTPS address. It looks like https://eth-mainnet.g.alchemy.com/v2/YOUR_API_KEY。请妥善保管 Keep it safe. https://eth-mainnet.g.alchemy.com/v2/YOUR_API_KEY。请妥善保管
![alt text](resources/images/cc1d683dbe77e69b2fb44084e70de2d5.png)

## Write the core code
Open the src/App.js file in the project folder and edit the page.

## Run and test
1. Go back to your terminal and make sure you are still in the nft-gallery project directory.

2. Run the following command to start the app:
   ```Bash
npm start
```
3. Your browser will automatically open a new tab at: http://localhost:3000
4. Click the "Query NFT" button on the page, wait a moment, and you will see the first 5 NFT images of the Bored Ape (BAYC) and their names!
![alt text](resources/images/af133048ba7f7554d97789901076918a.png)

## Note: environment variables
Create a .env file in the nft-gallery directory and add the following code:
```
REACT_APP_ALCHEMY_KEY=[YOUR_KEY]
```
