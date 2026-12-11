<!-- Improved compatibility of back to top link: See: https://github.com/othneildrew/Best-README-Template/pull/73 -->

<div align="center">

<img width="800" alt="Weblab プレビュー" src="assets/web-preview.webp">

<h3>Weblab</h3>

  <p align="center">
    デザイナーのための Cursor
    <br />
    <a href="https://docs.weblab.build"><strong>ドキュメントを見る »</strong></a>
    <br />
    <br />
    <a href="https://github.com/Ludvig-Hedin/Weblab/issues/new?labels=bug&template=bug-report---.md">バグを報告</a>
    ·
    <a href="https://github.com/Ludvig-Hedin/Weblab/issues/new?labels=enhancement&template=feature-request---.md">機能をリクエスト</a>
  </p>
  <!-- PROJECT SHIELDS -->
<!--
*** I'm using markdown "reference style" links for readability.
*** Reference links are enclosed in brackets [ ] instead of parentheses ( ).
*** See the bottom of this document for the declaration of the reference variables
*** for forks-url, stars-url, etc. This is an optional, concise syntax you may use.
*** https://www.markdownguide.org/basic-syntax/#reference-style-links
-->
<!-- [![Forks][forks-shield]][forks-url]
[![Stargazers][stars-shield]][stars-url]
[![Issues][issues-shield]][issues-url]
[![Apache License][license-shield]][license-url] -->

> 📚 **ドキュメントをお探しですか？** エージェント向けドキュメント、ガイド、監査、作業メモ、プロダクト／マーケティング、機能計画、アーカイブをまとめた総合目次は [`docs/README.md`](./docs/README.md) をご覧ください。公開ドキュメントサイトのソースは [`apps/docs`](./apps/docs) にあります。

[中文](https://www.readme-i18n.com/Ludvig-Hedin/Weblab?lang=zh) |
[Español](https://www.readme-i18n.com/Ludvig-Hedin/Weblab?lang=es) |
[Deutsch](https://www.readme-i18n.com/Ludvig-Hedin/Weblab?lang=de) |
[français](https://www.readme-i18n.com/Ludvig-Hedin/Weblab?lang=fr) |
[Português](https://www.readme-i18n.com/Ludvig-Hedin/Weblab?lang=pt) |
[Русский](https://www.readme-i18n.com/Ludvig-Hedin/Weblab?lang=ru) |
[日本語](https://www.readme-i18n.com/Ludvig-Hedin/Weblab?lang=ja) |
[한국어](https://www.readme-i18n.com/Ludvig-Hedin/Weblab?lang=ko)

</div>

# Weblab

AI を使って実際の Web プロジェクトを構築・編集できる、オープンソースのビジュアルファーストなコードエディタです。プロジェクトの生成、ライブプレビューの確認、ビジュアル編集を行いながら、その変更をそのままコードと連携させ続けられます。

現在 Weblab は React および Next.js、Vite、Remix、Astro、TanStack Start、静的 HTML などの Web プロジェクトに注力しており、TailwindCSS をファーストクラスでサポートしています。

### 🚧 🚧 🚧 Weblab はまだ開発中です 🚧 🚧 🚧

Weblab for Web を素晴らしいプロンプト・トゥ・ビルド体験へと育てていくコントリビューターを積極的に募集しています。提案されている機能（および既知の課題）の一覧は [オープンな Issue](https://github.com/Ludvig-Hedin/Weblab/issues) をご確認いただき、他の開発者と一緒にぜひご参加ください。

## Weblab でできること

- [x] 数秒で Web アプリを作成
  - [x] テキストまたは画像から開始
  - [x] 組み込みテンプレートを使用
  - [x] プロジェクトのフレームワークを自動検出
  - [x] Figma からインポート
  - [x] GitHub リポジトリからインポート
  - [ ] GitHub リポジトリへ PR を作成（近日公開）
- [x] アプリをビジュアルに編集
  - [x] Figma ライクな UI を使用
  - [x] アプリをリアルタイムにプレビュー
  - [x] ブランドアセットとトークンを管理
  - [x] ページを作成して移動
  - [x] レイヤーを閲覧
  - [x] プロジェクト画像を管理
  - [x] コンポーネントを検出して使用 – _以前は [Weblab Desktop](https://github.com/Ludvig-Hedin/desktop) に搭載_
  - [ ] ドラッグ＆ドロップ対応コンポーネントパネル（近日公開）
  - [x] ブランチ機能でデザインを実験
- [x] 開発ツール
  - [x] リアルタイムコードエディタ
  - [x] チェックポイントの保存と復元
  - [x] CLI 経由でのコマンド実行
  - [x] アプリマーケットプレイスと連携
- [x] 数秒でアプリをデプロイ
  - [x] 共有リンクを生成
  - [x] カスタムドメインを連携
- [x] チームでコラボレーション
  - [x] リアルタイム編集
  - [x] コメントを残す
- [ ] 高度な AI 機能
  - [x] 複数メッセージをまとめてキューに追加
  - [x] プロジェクト内で画像をリファレンスやアセットとして使用
  - [ ] プロジェクトで MCP をセットアップして使用
  - [ ] ブランチ作成やイテレーションのために Weblab 自身をツールコールとして利用可能に
- [x] 高度なプロジェクトサポート
  - [x] Next.js 以外のプロジェクトをサポート
  - [x] Tailwind 以外のプロジェクトをサポート

## はじめに

[ホスト版アプリ](https://weblab.build) を使うか、[ローカルで実行](https://docs.weblab.build/developers/running-locally) してください。

### Mac インストーラー

- [Weblab for Mac 0.2.0、Apple Silicon (.dmg)](https://github.com/Ludvig-Hedin/Weblab/releases/download/desktop-local-v0.2.0/Weblab-mac-arm64.dmg)
- [Weblab Mini 0.1.0 テストビルド、Apple Silicon (.dmg)](https://github.com/Ludvig-Hedin/Weblab/releases/download/weblab-mini-v0.1.0-20260928/Weblab-Mini-0.1.0-arm64.dmg)
- [旧バージョンの Mac インストーラー](https://github.com/Ludvig-Hedin/Weblab/releases)

インストーラーはリリースダウンロードとして提供されており、Git チェックアウトには含まれていません。

### 使い方

既存のプロジェクトを Weblab にインポートするか、エディタ内でゼロから始めます。Weblab はコンポーネントベースの Web アプリに最適化されており、Next.js、Vite、Remix、Astro、TanStack Start、静的 HTML プロジェクトに対応します。

AI チャットを使って作業中のプロジェクトを作成・編集できます。いつでも要素を右クリックして、コード内の正確な該当箇所を開くことができます。

<br>

新しい div を描画し、親コンテナ内でドラッグ＆ドロップして並び替えられます。

<img width="600" alt="画像" src="assets/insert-div.png">

<br>

サイトのデザインと並べてコードをプレビューできます。

<img width="600" alt="画像" src="assets/code-connect.png">

<br>

Weblab のエディタツールバーを使って Tailwind スタイルを調整し、オブジェクトを直接操作してレイアウトを実験できます。

<img width="600" alt="画像" src="assets/text-styling.png" />

## ドキュメント

完全なドキュメントは [docs.weblab.build](https://docs.weblab.build) をご覧ください。

コントリビュートの方法については、ドキュメントの [Weblab へのコントリビュート](https://docs.weblab.build/developers) をご覧ください。

## 仕組み

<img width="676" alt="アーキテクチャ" src="assets/architecture.png">

1. アプリを作成すると、コードを Web コンテナに読み込みます
2. コンテナがコードを実行・配信します
3. エディタがプレビューリンクを受け取り、iFrame 内に表示します
4. エディタがコンテナからコードを読み取り、インデックス化します
5. 要素をコード内の位置にマッピングするためにコードを計装（インストルメンテーション）します
6. 要素が編集されると、まず iFrame 内で更新し、続いてコードにも反映します
7. AI チャットもコードへのアクセス権と、コードを理解・編集するためのツールを備えています

このアーキテクチャは、JSX、TSX、HTML など DOM 要素を宣言的に表現するあらゆる言語・フレームワークへ拡張可能です。Weblab は現在モダンな Web スタックに注力しつつ、フレームワーク層を拡張可能に保っています。

詳しい解説は [アーキテクチャドキュメント](https://docs.weblab.build/developers/architecture) をご覧ください。

### 技術スタック

#### フロントエンド・エディタ

- [Next.js](https://nextjs.org/) - App Router Web アプリケーション
- [React](https://react.dev/) - UI ランタイム
- [TailwindCSS](https://tailwindcss.com/) - スタイリング
- [MobX](https://mobx.js.org/) - エディタ状態管理
- [CodeMirror](https://codemirror.net/) - コード編集
- [TipTap](https://tiptap.dev/) - AI プロンプトコンポーザー

#### バックエンド・データ・認証

- [Convex](https://www.convex.dev/) - アプリケーションバックエンド、リアルタイムデータ、ファイルストレージ
- [Clerk](https://clerk.com/) - 認証とユーザー ID 管理
- [tRPC](https://trpc.io/) - 残りの呼び出し箇所を Convex へ移行中のレガシー API 層
- [Supabase](https://supabase.com/) + [Drizzle](https://orm.drizzle.team/) - 移行互換性のために保持しているレガシーデータ層

#### AI

- [AI SDK](https://ai-sdk.dev/) - LLM クライアントおよびストリーミング UI
- [OpenRouter](https://openrouter.ai/) - LLM モデルプロバイダー
- [Morph Fast Apply](https://morphllm.com) - Fast Apply モデルプロバイダー
- [Relace](https://relace.ai) - Fast Apply モデルプロバイダー

#### サンドボックス・デプロイ・インフラ

- [CodeSandbox SDK](https://codesandbox.io/docs/sdk) - クラウド開発サンドボックス
- [Vercel Sandbox](https://vercel.com/docs/vercel-sandbox) - オプションのクラウドサンドボックスランタイム
- [Freestyle](https://www.freestyle.sh/) - マネージドアプリホスティング
- [Railway](https://railway.com/) - Weblab アプリおよびドキュメントのデプロイ

#### ランタイム

- [Bun](https://bun.sh/) - モノレポのパッケージマネージャー、スクリプト、ランタイム
- [Docker](https://www.docker.com/) - コンテナ管理

## コントリビュート

![画像](https://github.com/user-attachments/assets/ecc94303-df23-46ae-87dc-66b040396e0b)

改善の提案がある場合は、リポジトリをフォークしてプルリクエストを作成してください。[Issue を開く](https://github.com/Ludvig-Hedin/Weblab/issues) こともできます。

手順および行動規範については [CONTRIBUTING.md](CONTRIBUTING.md) をご覧ください。

## お問い合わせ

- チーム：
  [メール](mailto:contact@weblab.build)
- プロジェクト：
  [https://github.com/Ludvig-Hedin/Weblab](https://github.com/Ludvig-Hedin/Weblab)
- Web サイト：[https://weblab.build](https://weblab.build)

## ライセンス

Apache 2.0 License の下で配布されています。詳細は [LICENSE.md](LICENSE.md) をご覧ください。

<!-- https://www.markdownguide.org/basic-syntax/#reference-style-links -->

[forks-shield]: https://img.shields.io/github/forks/Ludvig-Hedin/Weblab.svg?style=for-the-badge
[forks-url]: https://github.com/Ludvig-Hedin/Weblab/network/members
[stars-shield]: https://img.shields.io/github/stars/Ludvig-Hedin/Weblab.svg?style=for-the-badge
[stars-url]: https://github.com/Ludvig-Hedin/Weblab/stargazers
[issues-shield]: https://img.shields.io/github/issues/Ludvig-Hedin/Weblab.svg?style=for-the-badge
[issues-url]: https://github.com/Ludvig-Hedin/Weblab/issues
[license-shield]: https://img.shields.io/github/license/Ludvig-Hedin/Weblab.svg?style=for-the-badge
[license-url]: https://github.com/Ludvig-Hedin/Weblab/blob/master/LICENSE.txt
[linkedin-shield]: https://img.shields.io/badge/-LinkedIn-black.svg?logo=linkedin&colorB=555
[linkedin-url]: https://www.linkedin.com/company/weblab
[twitter-shield]: https://img.shields.io/badge/-Twitter-black?logo=x&colorB=555
[twitter-url]: https://x.com/weblab
[discord-shield]: https://img.shields.io/badge/-Discord-black?logo=discord&colorB=555
[discord-url]: https://discord.gg/hERDfFZCsH
[React.js]: https://img.shields.io/badge/react-%2320232a.svg?logo=react&logoColor=%2361DAFB
[React-url]: https://reactjs.org/
[TailwindCSS]: https://img.shields.io/badge/tailwindcss-%2338B2AC.svg?logo=tailwind-css&logoColor=white
[Tailwind-url]: https://tailwindcss.com/
[Electron.js]: https://img.shields.io/badge/Electron-191970?logo=Electron&logoColor=white
[Electron-url]: https://www.electronjs.org/
[Vite.js]: https://img.shields.io/badge/vite-%23646CFF.svg?logo=vite&logoColor=white
[Vite-url]: https://vitejs.dev/
[product-screenshot]: assets/brand.png
[weave-shield]: https://img.shields.io/endpoint?url=https%3A%2F%2Fapp.workweave.ai%2Fapi%2Frepository%2Fbadge%2Forg_pWcXBHJo3Li2Te2Y4WkCPA33%2F820087727&cacheSeconds=3600&labelColor=#131313
[weave-url]: https://app.workweave.ai/reports/repository/org_pWcXBHJo3Li2Te2Y4WkCPA33/820087727
