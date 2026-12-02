# NFT-Gallery
Construa uma DApp simples de galeria NFT (NFT Gallery).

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

# Stack tecnológico e pré-requisitos
## Pré-requisitos

Conhecimentos básicos de HTML, CSS e JavaScript.

Uma compreensão básica de React (componentes e estado são suficientes).

Node.js e npm (ou yarn) instalados no computador.

A carteira MetaMask instalada no navegador (neste projeto, ela é usada apenas para fornecer a conexão de rede, sem transações).

## Stack tecnológico principal

React: usado para construir a interface de usuário do frontend.

Ethers.js: biblioteca JavaScript para conectar ao Ethereum e interagir com contratos inteligentes.

Alchemy: usamos como provedor de nó para dar à nossa dApp acesso estável e confiável à blockchain.

# Guia passo a passo
## Passo A: Configurar o ambiente
1. Criar um projeto React: abra o terminal (linha de comando) e digite o comando a seguir para criar um novo projeto React.

   ```
npx create-react-app nft-gallery
cd nft-gallery
```

1. Instalar o Ethers.js: depois de entrar no diretório do projeto, instale a biblioteca principal de que precisamos.
   ```
 sudo npm install ethers
```
## Obter uma chave da API Alchemy
Visite o site da Alchemy e registre uma conta gratuita. ([Alchemy API](https://www.alchemy.com/))

Depois de entrar, clique em "+ CREATE APP" no Dashboard.

Escolha Ethereum como Chain e Mainnet como Network.

Após criar, clique em "VIEW KEY" e copie seu endereço HTTPS. Ele se parece com https://eth-mainnet.g.alchemy.com/v2/YOUR_API_KEY。请妥善保管 Mantenha-o em segurança. https://eth-mainnet.g.alchemy.com/v2/YOUR_API_KEY。请妥善保管
![alt text](resources/images/cc1d683dbe77e69b2fb44084e70de2d5.png)

## Escrever o código principal
Abra o arquivo src/App.js na pasta do projeto e edite a página.

## Executar e testar
1. Volte ao terminal e certifique-se de que ainda está no diretório do projeto nft-gallery.

2. Execute o comando a seguir para iniciar o aplicativo:
   ```Bash
npm start
```
3. Seu navegador abrirá automaticamente uma nova guia em: http://localhost:3000
4. Clique no botão "Consultar NFT", aguarde um instante e você verá as 5 primeiras imagens NFT do Bored Ape (BAYC) e seus nomes!
![alt text](resources/images/af133048ba7f7554d97789901076918a.png)

## Nota: variáveis de ambiente
Crie um arquivo .env no diretório nft-gallery e adicione o seguinte código:
```
REACT_APP_ALCHEMY_KEY=[YOUR_KEY]
```
