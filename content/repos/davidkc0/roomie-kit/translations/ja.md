<p align="center">
  <img src="web/public/assets/roomie_kit_logo.png" alt="Roomie Kit" width="420" />
</p>

<!-- Keep these links. Translations will automatically update with the README. -->
<p align="center">
  <a href="https://zdoc.app/de/davidkc0/roomie-kit">Deutsch</a> |
  <a href="https://zdoc.app/en/davidkc0/roomie-kit">English</a> |
  <a href="https://zdoc.app/es/davidkc0/roomie-kit">Español</a> |
  <a href="https://zdoc.app/fr/davidkc0/roomie-kit">français</a> |
  <a href="https://zdoc.app/ja/davidkc0/roomie-kit">日本語</a> |
  <a href="https://zdoc.app/ko/davidkc0/roomie-kit">한국어</a> |
  <a href="https://zdoc.app/pt/davidkc0/roomie-kit">Português</a> |
  <a href="https://zdoc.app/ru/davidkc0/roomie-kit">Русский</a> |
  <a href="https://zdoc.app/zh/davidkc0/roomie-kit">中文</a>
</p>

# Roomie Kit

Roomie Kit は、ソーシャル仮想空間、ライブルーム、アバターチャット、リアルタイム動画体験を構築するための MIT ライセンスのスターターキットです。Vite/React アプリ、Supabase バックエンド、Agora メディアレイヤー、Babylon.js 仮想ルーム、Capacitor モバイルラッパー、ローカルスターターアセットバンドルを提供します。

完全な仮想ルームアプリとして使用することも、メディアレイヤーを切り出して 3D 空間なしのライブ配信／ビデオチャット基盤として Roomie を活用することもできます。

## 構築できるもの

- リアルタイムプレゼンス、移動、ルーム家具、プロフィール、ゲームを備えたアバターベースの仮想ルーム。
- ボイスルーム、TV ヘッドアバタービデオ、個人ルームグループビデオ、ダイレクト 1:1 通話、シアターライブ配信。
- 同じ `MediaProvider` レイヤー、Supabase 認証、Agora トークン機能を使用したスタンドアロンのライブ配信またはビデオチャットアプリ。
- Capacitor を介した iOS および Android アプリ。
- ウェイティングリスト、招待、エコノミー、ギフト、デイリーリワード、プッシュ通知、決済などのオプションプロダクトシステム。

## 技術スタック

- [React](https://react.dev/) + [Vite](https://vite.dev/guide/)
- [Supabase](https://supabase.com/docs): 認証、Postgres、リアルタイムデータ、マイグレーション、Edge Functions 向け
- [Agora RTC](https://docs.agora.io/en/video-calling/overview/product-overview): 音声、ビデオ、ライブ配信チャンネル向け
- [Babylon.js](https://doc.babylonjs.com/): 3D ルーム向け
- [Capacitor](https://capacitorjs.com/docs): ネイティブ iOS/Android ラッパー向け
- [Git LFS](https://git-lfs.com/): バンドルされた GLB／画像／音声／WASM アセット向け

## リポジトリ構成

```text
.
  web/                         Vite React app
  web/src/media/               Provider-based voice/video/livestream layer
  web/src/components/streaming Theater and personal-room streaming UI
  web/src/world/               Babylon.js room and avatar rendering
  web/public/                  Local starter assets served by Vite
  supabase/                    Migrations, config, and Edge Functions
```

## クイックスタート

バンドルされているスターターアセットが正しくダウンロードされるよう、Git LFS を有効にしてクローンします：

```bash
git lfs install
git clone <your-roomie-kit-repo-url>
cd roomie-kit
git lfs pull
```

依存関係をインストールします：

```bash
npm install
npm --prefix web install
```

環境変数ファイルを作成します：

```bash
cp web/.env.example web/.env
cp .env.example .env
```

アプリを起動します：

```bash
npm run dev
```

Web アプリは [http://localhost:5173](http://localhost:5173) で動作します。

## Supabase の設定

Roomie は、ホスト型の Supabase プロジェクトまたはローカルの Supabase スタックのどちらでも利用できます。

ホスト型 Supabase の場合は、[Supabase ダッシュボード](https://supabase.com/dashboard)でプロジェクトを作成し、マイグレーションを適用し、必要な Edge Functions をデプロイして、プロジェクトの URL と anon キーを `web/.env` に設定します。

ローカルでの Supabase 開発の場合：

```bash
npm run supabase:start
npm run supabase:reset
npm run functions:serve
```

`supabase status` からローカル API URL と anon キーをコピーして `web/.env` に設定します。

便利なローカル URL：

- Supabase API: `http://127.0.0.1:54321`
- Supabase Studio: `http://127.0.0.1:54323`
- アプリ: `http://localhost:5173`

詳細：[docs.roomiekit.io](https://docs.roomiekit.io)

## メディアの設定

Agora がデフォルトのメディアプロバイダーです。Agora プロジェクトを作成し、トークン認証を使用する場合は App Certificate を有効にしてから、次のように設定します：

```bash
# web/.env
VITE_AGORA_APP_ID=

# .env, used by Supabase Edge Functions
AGORA_APP_ID=
AGORA_APP_CERTIFICATE=
AGORA_TOKEN_TTL_SECONDS=3600
```

ホスト型 Supabase プロジェクトを使用する場合は、コアートークン関数をデプロイします：

```bash
npx supabase functions deploy agora-token
```

Edge Function のシークレットを設定します：

```bash
npx supabase secrets set --env-file .env
```

Roomie は、ルーム音声、ダイレクト通話、個人ルームビデオ、シアターライブ配信に決定論的なチャンネル名を使用します。[docs.roomiekit.io](https://docs.roomiekit.io) を参照してください。

## モジュール構造

Roomie Kit は意図的にモジュール化されています。仮想ルームはリアルタイム／メディアスタックの利用者の 1 つに過ぎず、必須要件ではありません。

| モジュール | パス | 必要な機能 |
| --- | --- | --- |
| コアアプリ／認証 | `web/src/pages`, `web/src/state`, `web/src/lib`, `supabase/migrations` | ログイン、プロフィール、ルーム、プレゼンス |
| メディアプロバイダー | `web/src/media`, `supabase/functions/agora-token` | 音声、ビデオチャット、ライブ配信 |
| ストリーミング UI | `web/src/components/streaming`, `web/src/components/VideoChatOverlay.tsx` | シアター配信、グループビデオ、ダイレクト通話 |
| 仮想空間 | `web/src/world`, `web/src/pages/Room.tsx`, `web/public/rooms` | 3D アバタールーム |
| アバター／アセット | `web/src/avatars`, `web/public/avatars`, `web/public/furniture` | アバタールームとローカルスターターコンテンツ |
| モバイルラッパー | `web/ios`, `web/android`, `web/capacitor.config.ts` | iOS および Android ビルド |
| オプションプロダクトシステム | waitlist, invites, economy, gifts, push, payments, cron | プロダクト／ビジネス機能 |
| ゲーム | `web/src/games` | チェス、スネーク、マッチ3、Hex arena |

オプションのプロダクトモジュールは、`web/.env` のフラグによってデフォルトで無効になっています：

```bash
VITE_ENABLE_WAITLIST=false
VITE_ENABLE_INVITES=false
VITE_ENABLE_ECONOMY=false
VITE_ENABLE_GIFTS=false
VITE_ENABLE_DAILY_REWARDS=false
VITE_ENABLE_PUSH=false
VITE_ENABLE_PAYMENTS=false
```

詳細：[docs.roomiekit.io](https://docs.roomiekit.io)

## 仮想空間を使用しないライブ配信

Babylon.js のルームを使用せずに、Roomie Kit をライブ配信／ビデオチャットスターターとして使用できます。

残すもの：

- `web/src/media`
- `web/src/components/streaming`
- `web/src/components/VideoChatOverlay.tsx`
- `supabase/functions/agora-token`
- ユーザー識別用に必要な Supabase の認証／プロフィールテーブル

無視または削除するもの：

- `web/src/world`
- `web/public` 内の容量の大きいルーム／家具アセット
- ルーム移動および配置 UI
- ゲームおよびオプションのプロダクトシステム

最小限の配信者フロー：

```ts
import { defaultMediaProvider } from './media/agoraMediaProvider';

const session = await defaultMediaProvider.join({
  channelName: 'my-live-channel',
  uid: user.id,
  role: 'publisher',
});

await session.publishAudio(true);
await session.publishCamera(true);
```

最小限の視聴者フロー：

```ts
const session = await defaultMediaProvider.join({
  channelName: 'my-live-channel',
  uid: user.id,
  role: 'subscriber',
});

session.onRemotePublished(async (remoteUser, kind) => {
  await session.subscribeRemote(remoteUser, kind);
  if (kind === 'video') session.playRemoteVideo(remoteUser, 'remote-video');
  if (kind === 'audio') session.playRemoteAudio(remoteUser);
});
```

これにより、Roomie はユーザーが 3D 空間を歩き回ることを必要とせず、Twitch スタイルのシアター、手軽に組み込めるビデオチャット機能、ウェビナールーム、クリエイターのライブ配信、プライベートグループ通話プロダクトなどを駆動できます。

## Roomie Kit のカスタマイズ

Roomie Kit には、ブランディング、テーマカラー、アセットの上書きに対応したプラグインスタイルのカスタマイズレイヤーが含まれています。

単一の設定ファイルを編集します：

```text
web/roomie.config.json
```

次に以下を実行します：

```bash
npm --prefix web run assets:refresh
```

ローカルの上書きアセットは `web/public/roomie-local` に配置します。このフォルダー内のファイルが自動的に優先され、それ以外はすべて `VITE_ASSET_BASE_URL` にフォールバックします：

```text
web/public/roomie-local/branding/logo.svg
web/public/roomie-local/branding/cards/lounge.png
web/public/roomie-local/avatars/body3.glb
web/public/roomie-local/avatars/thumbnails/thumb_outfit_male_1.png
web/public/roomie-local/rooms/lounge6.glb
web/public/roomie-local/sfx/pop.mp3
```

組み込みのテーマテンプレートには `roomie-neon`、`stream-dark`、`startup-blue`、`creator-pink`、`minimal-dark` があります。完全なフォルダー構造マップ、命名規則、Git LFS に関する注意事項については、[docs.roomiekit.io](https://docs.roomiekit.io) を参照してください。

## アセット

スターターアセットは `web/public` 配下にローカルでバンドルされており、次のように配信されます：

```bash
VITE_ASSET_BASE_URL=/
```

本番環境では、Git LFS のアセットバンドルをそのまま維持するか、同じフォルダー構成で CDN／R2 バケットにアセットを移動するか、リリース用アセットアーカイブを公開することができます。[docs.roomiekit.io](https://docs.roomiekit.io) を参照してください。

特記のない限り、Roomie 独自のコードおよびバンドルされているスターターアセットは MIT ライセンスの下でリリースされています。[ASSET_LICENSES.md](ASSET_LICENSES.md) および [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md) を参照してください。

## モバイル

Web アセットをビルドしてネイティブシェルにコピーします：

```bash
npm --prefix web run build
npm --prefix web run cap:copy
```

ネイティブプロジェクトを開きます：

```bash
npm --prefix web run cap:ios
npm --prefix web run cap:android
```

リリース前に、カメラ／マイクの権限プロンプト、ルーム音声、ライブ配信、ダイレクト通話、バックグラウンド／フォアグラウンド復帰に関する簡単な実機スモークテストを実施してください。[docs.roomiekit.io](https://docs.roomiekit.io) を参照してください。

## 便利なコマンド

```bash
npm run dev                 # Start Vite dev server
npm run typecheck           # TypeScript check
npm run lint                # ESLint
npm run build               # Production web build
npm run release:verify      # Hygiene + secret scan + typecheck + lint + build
npm --prefix web run cap:copy
```

## ドキュメント

完全なドキュメントは [docs.roomiekit.io](https://docs.roomiekit.io) で閲覧できます。このスターターがアプリコードに集中できるように、GitBook のソースは別の [`roomie-kit-docs`](https://github.com/davidkc0/roomie-kit-docs) リポジトリで管理されています。

外部ドキュメント：

- [Supabase ローカル開発](https://supabase.com/docs/guides/local-development)
- [Supabase Edge Functions](https://supabase.com/docs/guides/functions)
- [Agora ビデオ通話ドキュメント](https://docs.agora.io/en/video-calling/overview/product-overview)
- [Agora トークン認証ワークフロー](https://docs.agora.io/en/video-calling/get-started/authentication-workflow)
- [Capacitor ドキュメント](https://capacitorjs.com/docs)
- [Babylon.js ドキュメント](https://doc.babylonjs.com/)
- [Vite ドキュメント](https://vite.dev/guide/)

## リリースチェックリスト

- `npm run release:verify` を実行します。
- `git lfs ls-files` にバンドルされた GLB、画像、音声、Rive、MediaPipe、WASM アセットが含まれていることを確認します。
- Git 内に `.env`、`.temp`、`.pnpm-store`、`web/dist`、Pods、`.DS_Store`、またはコピーされた Capacitor Web アセットが存在しないことを確認します。
- プライベートなソース履歴に存在したことのある認証情報はすべてローテーションします。
- ローカルアセットのライセンスマニフェストおよびサードパーティ通知を確認します。
- タグ付けを行う前に、2 つのブラウザ間でのメディア動作とネイティブでのカメラ／マイクの挙動に関するスモークテストを実施します。

## ライセンス

MIT。詳細は [LICENSE](LICENSE) を参照してください。
