# NFT-Gallery
Создайте простую DApp — галерею NFT (NFT Gallery).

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

# Технологический стек и предварительные знания
## Предварительные знания

Базовые знания HTML, CSS и JavaScript.

Базовое понимание React (достаточно знаний о компонентах и состоянии).

На компьютере установлены Node.js и npm (или yarn).

В браузере установлен кошелёк MetaMask (в этом проекте он используется только для сетевого подключения, транзакции не выполняются).

## Основной технологический стек

React: для построения пользовательского интерфейса фронтенда.

Ethers.js: JavaScript-библиотека для подключения к Ethereum и взаимодействия со смарт-контрактами.

Alchemy: мы используем его как поставщика узлов, чтобы обеспечить нашей dApp стабильный и надёжный доступ к блокчейну.

# Пошаговое руководство (Step-by-Step Guide)
## Шаг A: Настройка окружения
1. Создайте проект React: откройте терминал (командную строку) и введите следующую команду, чтобы создать новый проект React.

   ```
npx create-react-app nft-gallery
cd nft-gallery
```

1. Установите Ethers.js: после перехода в каталог проекта установите нужную нам основную библиотеку.
   ```
 sudo npm install ethers
```
## Получение ключа API Alchemy
Перейдите на сайт Alchemy и зарегистрируйте бесплатную учётную запись. ([Alchemy API](https://www.alchemy.com/))

После входа нажмите "+ CREATE APP" в Dashboard.

Выберите Chain = Ethereum и Network = Mainnet.

После создания нажмите "VIEW KEY" и скопируйте свой HTTPS-адрес. Он выглядит как https://eth-mainnet.g.alchemy.com/v2/YOUR_API_KEY。请妥善保管 Храните его в безопасности. https://eth-mainnet.g.alchemy.com/v2/YOUR_API_KEY。请妥善保管
![alt text](resources/images/cc1d683dbe77e69b2fb44084e70de2d5.png)

## Написание основного кода
Откройте файл src/App.js в папке проекта и измените страницу.

## Запуск и тестирование
1. Вернитесь в терминал и убедитесь, что вы всё ещё находитесь в каталоге проекта nft-gallery.

2. Выполните следующую команду, чтобы запустить приложение:
   ```Bash
npm start
```
3. Браузер автоматически откроет новую вкладку по адресу: http://localhost:3000
4. Нажмите кнопку «Запросить NFT», подождите немного — и вы увидите первые 5 изображений NFT из коллекции Bored Ape (BAYC) и их названия!
![alt text](resources/images/af133048ba7f7554d97789901076918a.png)

## Примечание: настройка переменных окружения
Создайте файл .env в каталоге nft-gallery и добавьте следующий код:
```
REACT_APP_ALCHEMY_KEY=[YOUR_KEY]
```
