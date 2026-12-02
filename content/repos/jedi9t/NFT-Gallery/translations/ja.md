# NFT-Gallery
シンプルな NFT ギャラリー DApp（NFT Gallery）を構築する。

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

# 技術スタックと前提知識
## 前提知識

HTML、CSS、JavaScript の基礎知識。

React の基本的な理解（コンポーネントと状態が分かれば十分）。

コンピュータに Node.js と npm（または yarn）がインストール済み。

ブラウザに MetaMask ウォレットがインストール済み（このプロジェクトではネットワーク接続の提供のみに使用し、取引は行いません）。

## 主要技術スタック

React：フロントエンドのユーザーインターフェース構築に使用。

Ethers.js：Ethereum への接続とスマートコントラクトとの連携を行う JavaScript ライブラリ。

Alchemy：ノードプロバイダーとして使用し、dApp に安定し信頼できるブロックチェーンアクセスを提供します。

# 実践手順（Step-by-Step Guide）
## 手順 A：環境構築
1. React プロジェクトを作成する：ターミナル（コマンドライン）を開き、次のコマンドを入力して新しい React プロジェクトを作成します。

   ```
npx create-react-app nft-gallery
cd nft-gallery
```

1. Ethers.js をインストールする：プロジェクトディレクトリに入ったら、必要な主要ライブラリをインストールします。
   ```
 sudo npm install ethers
```
## Alchemy API キーを取得する
Alchemy の公式サイトにアクセスし、無料アカウントを登録します。 ([Alchemy API](https://www.alchemy.com/))

ログイン後、Dashboard で「+ CREATE APP」をクリックします。

Chain は Ethereum、Network は Mainnet を選択します。

作成後、「VIEW KEY」をクリックして HTTPS アドレスをコピーします。例: https://eth-mainnet.g.alchemy.com/v2/YOUR_API_KEY。请妥善保管 。安全に保管してください。 https://eth-mainnet.g.alchemy.com/v2/YOUR_API_KEY。请妥善保管
![alt text](resources/images/cc1d683dbe77e69b2fb44084e70de2d5.png)

## 主要コードを書く
プロジェクトフォルダ内の src/App.js ファイルを開き、ページを編集します。

## 実行とテスト
1. ターミナルに戻り、まだ nft-gallery プロジェクトディレクトリにいることを確認します。

2. 次のコマンドを実行してアプリを起動します：
   ```Bash
npm start
```
3. ブラウザが自動で新しいタブを開き、アドレスは http://localhost:3000 です。
4. ページ上の「NFT を取得」ボタンをクリックし、しばらく待つと、Bored Ape（BAYC）の先頭 5 つの NFT 画像とその名前が表示されます！
![alt text](resources/images/af133048ba7f7554d97789901076918a.png)

## 注：環境変数の設定
nft-gallery ディレクトリに .env ファイルを作成し、次のコードを追加します：
```
REACT_APP_ALCHEMY_KEY=[YOUR_KEY]
```
