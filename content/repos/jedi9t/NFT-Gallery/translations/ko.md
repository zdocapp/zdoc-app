# NFT-Gallery
간단한 NFT 갤러리 DApp(NFT Gallery)를 구축합니다.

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

# 기술 스택 및 사전 지식
## 사전 지식

HTML, CSS, JavaScript 기본 지식.

React에 대한 기본적인 이해(컴포넌트와 상태만 알면 충분).

컴퓨터에 Node.js와 npm(또는 yarn)이 설치되어 있음.

브라우저에 MetaMask 지갑이 설치되어 있음(이 프로젝트에서는 네트워크 연결 제공 용도로만 사용하며 거래는 포함되지 않음).

## 핵심 기술 스택

React: 프론트엔드 사용자 인터페이스를 구축하는 데 사용.

Ethers.js: Ethereum에 연결하고 스마트 컨트랙트와 상호작용하는 JavaScript 라이브러리.

Alchemy: 노드 제공자로 사용하여 dApp에 안정적이고 신뢰할 수 있는 블록체인 접근을 제공합니다.

# 실습 단계(Step-by-Step Guide)
## 단계 A: 환경 설정
1. React 프로젝트 만들기: 터미널(명령줄)을 열고 다음 명령을 입력하여 새 React 프로젝트를 만듭니다.

   ```
npx create-react-app nft-gallery
cd nft-gallery
```

1. Ethers.js 설치: 프로젝트 디렉터리에 들어온 뒤 필요한 핵심 라이브러리를 설치합니다.
   ```
 sudo npm install ethers
```
## Alchemy API 키 받기
Alchemy 공식 사이트를 방문하여 무료 계정을 등록합니다. ([Alchemy API](https://www.alchemy.com/))

로그인 후 Dashboard에서 "+ CREATE APP"을 클릭합니다.

Chain은 Ethereum, Network는 Mainnet을 선택합니다.

생성 후 "VIEW KEY"를 클릭해 HTTPS 주소를 복사합니다. 예: https://eth-mainnet.g.alchemy.com/v2/YOUR_API_KEY。请妥善保管 . 안전하게 보관하세요. https://eth-mainnet.g.alchemy.com/v2/YOUR_API_KEY。请妥善保管
![alt text](resources/images/cc1d683dbe77e69b2fb44084e70de2d5.png)

## 핵심 코드 작성
프로젝트 폴더의 src/App.js 파일을 열고 페이지를 편집합니다.

## 실행 및 테스트
1. 터미널로 돌아와 아직 nft-gallery 프로젝트 디렉터리에 있는지 확인합니다.

2. 다음 명령을 실행하여 앱을 시작합니다:
   ```Bash
npm start
```
3. 브라우저가 자동으로 새 탭을 열고 주소는 http://localhost:3000 입니다.
4. 페이지의 "NFT 조회" 버튼을 클릭하고 잠시 기다리면 Bored Ape(BAYC)의 상위 5개 NFT 이미지와 이름이 표시됩니다!
![alt text](resources/images/af133048ba7f7554d97789901076918a.png)

## 참고: 환경 변수 설정
nft-gallery 디렉터리에 .env 파일을 만들고 다음 코드를 추가합니다:
```
REACT_APP_ALCHEMY_KEY=[YOUR_KEY]
```
