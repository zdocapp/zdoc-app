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

Roomie Kit 是一个采用 MIT 许可证的入门套件，用于构建社交虚拟空间、直播间、虚拟形象聊天和实时视频体验。它包含一个 Vite/React 应用、Supabase 后端、Agora 媒体层、Babylon.js 虚拟房间、Capacitor 移动端封装以及本地初始资产包。

你可以将其作为一个完整的虚拟房间应用使用，也可以单独提取出媒体层，将 Roomie 用作不含 3D 空间的直播/视频聊天基础架构。

## 你可以构建的内容

- 具有实时在线状态、移动、房间家具、个人资料和游戏的基于虚拟形象的虚拟房间。
- 语音房、电视头虚拟形象视频、个人房间群组视频、1:1 直拨通话和影院直播。
- 使用相同 `MediaProvider` 层、Supabase 认证和 Agora Token 函数的独立直播或视频聊天应用。
- 通过 Capacitor 打包的 iOS 和 Android 应用。
- 可选的产品系统，例如候补名单、邀请、经济系统、礼物、每日奖励、推送通知和支付。

## 技术栈

- [React](https://react.dev/) + [Vite](https://vite.dev/guide/)
- [Supabase](https://supabase.com/docs) 用于认证、Postgres、实时数据、迁移和 Edge Functions
- [Agora RTC](https://docs.agora.io/en/video-calling/overview/product-overview) 用于语音、视频和直播频道
- [Babylon.js](https://doc.babylonjs.com/) 用于 3D 房间
- [Capacitor](https://capacitorjs.com/docs) 用于原生 iOS/Android 封装
- [Git LFS](https://git-lfs.com/) 用于打包 GLB/图像/音频/WASM 资产

## 仓库结构

```text
.
  web/                         Vite React app
  web/src/media/               Provider-based voice/video/livestream layer
  web/src/components/streaming Theater and personal-room streaming UI
  web/src/world/               Babylon.js room and avatar rendering
  web/public/                  Local starter assets served by Vite
  supabase/                    Migrations, config, and Edge Functions
```

## 快速开始

在启用 Git LFS 的情况下克隆仓库，以确保附带的初始资产能够正确下载：

```bash
git lfs install
git clone <your-roomie-kit-repo-url>
cd roomie-kit
git lfs pull
```

安装依赖项：

```bash
npm install
npm --prefix web install
```

创建环境文件：

```bash
cp web/.env.example web/.env
cp .env.example .env
```

启动应用：

```bash
npm run dev
```

Web 应用运行在 [http://localhost:5173](http://localhost:5173)。

## 配置 Supabase

Roomie 既可以使用托管的 Supabase 项目，也可以使用本地 Supabase 栈。

对于托管的 Supabase，请在 [Supabase 控制台](https://supabase.com/dashboard)中创建项目，应用数据库迁移，部署所需的 Edge Functions，并将项目 URL 和 anon key 填入 `web/.env`。

对于本地 Supabase 开发：

```bash
npm run supabase:start
npm run supabase:reset
npm run functions:serve
```

从 `supabase status` 中将本地 API URL 和 anon key 复制到 `web/.env`。

常用本地 URL：

- Supabase API: `http://127.0.0.1:54321`
- Supabase Studio: `http://127.0.0.1:54323`
- App: `http://localhost:5173`

更多详情：[docs.roomiekit.io](https://docs.roomiekit.io)。

## 配置媒体服务

Agora 是默认的媒体提供商。创建一个 Agora 项目，如果使用 Token 鉴权则启用 App Certificate，然后配置：

```bash
# web/.env
VITE_AGORA_APP_ID=

# .env, used by Supabase Edge Functions
AGORA_APP_ID=
AGORA_APP_CERTIFICATE=
AGORA_TOKEN_TTL_SECONDS=3600
```

当使用托管的 Supabase 项目时，部署核心 Token 函数：

```bash
npx supabase functions deploy agora-token
```

设置 Edge Function 机密：

```bash
npx supabase secrets set --env-file .env
```

Roomie 在房间语音、直拨通话、个人房间视频和影院直播中使用确定性的频道名称。参见 [docs.roomiekit.io](https://docs.roomiekit.io)。

## 模块化架构

Roomie Kit 采用有意识的模块化设计。虚拟房间只是实时/媒体技术栈的使用方之一，并非硬性要求。

| 模块 | 路径 | 适用场景 |
| --- | --- | --- |
| 核心应用/认证 | `web/src/pages`, `web/src/state`, `web/src/lib`, `supabase/migrations` | 登录、个人资料、房间、在线状态 |
| 媒体提供者 | `web/src/media`, `supabase/functions/agora-token` | 语音、视频聊天、直播 |
| 流媒体 UI | `web/src/components/streaming`, `web/src/components/VideoChatOverlay.tsx` | 影院直播、群组视频、直拨通话 |
| 虚拟空间 | `web/src/world`, `web/src/pages/Room.tsx`, `web/public/rooms` | 3D 虚拟形象房间 |
| 虚拟形象/资产 | `web/src/avatars`, `web/public/avatars`, `web/public/furniture` | 虚拟形象房间和本地初始内容 |
| 移动端封装 | `web/ios`, `web/android`, `web/capacitor.config.ts` | iOS 和 Android 构建 |
| 可选产品系统 | waitlist, invites, economy, gifts, push, payments, cron | 产品/业务功能 |
| 游戏 | `web/src/games` | 国际象棋、贪吃蛇、消消乐、六边形竞技场 |

可选的产品模块默认通过 `web/.env` 标志禁用：

```bash
VITE_ENABLE_WAITLIST=false
VITE_ENABLE_INVITES=false
VITE_ENABLE_ECONOMY=false
VITE_ENABLE_GIFTS=false
VITE_ENABLE_DAILY_REWARDS=false
VITE_ENABLE_PUSH=false
VITE_ENABLE_PAYMENTS=false
```

更多详情：[docs.roomiekit.io](https://docs.roomiekit.io)。

## 无需虚拟空间的直播

你可以将 Roomie Kit 用作不包含 Babylon.js 房间的直播/视频聊天入门套件。

保留：

- `web/src/media`
- `web/src/components/streaming`
- `web/src/components/VideoChatOverlay.tsx`
- `supabase/functions/agora-token`
- 你用于身份识别所需的任何 Supabase 认证/用户资料数据表

然后忽略或移除：

- `web/src/world`
- `web/public` 中的大型房间/家具资产
- 房间移动和摆放 UI
- 游戏及可选产品系统

最小发布者流程：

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

最小观众端流程：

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

这意味着 Roomie 可以驱动类似 Twitch 的影院、即插即用的视频聊天功能、网络研讨会房间、创作者直播或私密群组通话产品，而无需用户在 3D 空间中走动。

## 自定义 Roomie Kit

Roomie Kit 包含一个插件式自定义层，用于品牌、主题颜色和资产覆盖。

编辑单个配置文件：

```text
web/roomie.config.json
```

然后运行：

```bash
npm --prefix web run assets:refresh
```

将本地覆盖文件放入 `web/public/roomie-local`。该文件夹中的文件将自动优先使用，其余所有文件回退到 `VITE_ASSET_BASE_URL`：

```text
web/public/roomie-local/branding/logo.svg
web/public/roomie-local/branding/cards/lounge.png
web/public/roomie-local/avatars/body3.glb
web/public/roomie-local/avatars/thumbnails/thumb_outfit_male_1.png
web/public/roomie-local/rooms/lounge6.glb
web/public/roomie-local/sfx/pop.mp3
```

内置主题模板包括 `roomie-neon`、`stream-dark`、`startup-blue`、`creator-pink` 和 `minimal-dark`。有关完整的文件夹映射结构、命名规则和 Git LFS 说明，请参阅 [docs.roomiekit.io](https://docs.roomiekit.io)。

## 资产

初始资产捆绑在本地 `web/public` 目录下，并通过以下配置提供服务：

```bash
VITE_ASSET_BASE_URL=/
```

在生产环境中，你可以保留 Git LFS 资产包，也可以按相同的文件夹结构将资产迁移到 CDN/R2 存储桶，或发布版本资产归档。详见 [docs.roomiekit.io](https://docs.roomiekit.io)。

除非另有说明，Roomie 自有代码和捆绑的初始资产均基于 MIT 许可证发布。详见 [ASSET_LICENSES.md](ASSET_LICENSES.md) 和 [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md)。

## 移动端

构建并将 Web 资产复制到原生外壳中：

```bash
npm --prefix web run build
npm --prefix web run cap:copy
```

打开原生项目：

```bash
npm --prefix web run cap:ios
npm --prefix web run cap:android
```

发布前，请在真机上进行简要的冒烟测试，测试摄像头/麦克风权限提示、房间语音、直播、直拨通话以及前后台切换恢复。详见 [docs.roomiekit.io](https://docs.roomiekit.io)。

## 常用命令

```bash
npm run dev                 # Start Vite dev server
npm run typecheck           # TypeScript check
npm run lint                # ESLint
npm run build               # Production web build
npm run release:verify      # Hygiene + secret scan + typecheck + lint + build
npm --prefix web run cap:copy
```

## 文档

完整文档可在 [docs.roomiekit.io](https://docs.roomiekit.io) 获取。GitBook 源文件存放在单独的 [`roomie-kit-docs`](https://github.com/davidkc0/roomie-kit-docs) 仓库中，以使该入门套件专注于应用代码。

外部文档：

- [Supabase 本地开发](https://supabase.com/docs/guides/local-development)
- [Supabase Edge Functions](https://supabase.com/docs/guides/functions)
- [Agora 视频通话文档](https://docs.agora.io/en/video-calling/overview/product-overview)
- [Agora Token 鉴权工作流程](https://docs.agora.io/en/video-calling/get-started/authentication-workflow)
- [Capacitor 文档](https://capacitorjs.com/docs)
- [Babylon.js 文档](https://doc.babylonjs.com/)
- [Vite 文档](https://vite.dev/guide/)

## 发布检查清单

- 运行 `npm run release:verify`。
- 确认 `git lfs ls-files` 包含打包的 GLB、图像、音频、Rive、MediaPipe 和 WASM 资产。
- 确认 Git 中不包含 `.env`、`.temp`、`.pnpm-store`、`web/dist`、Pods、`.DS_Store` 或已复制的 Capacitor Web 资产。
- 轮换在私有源码历史记录中存在过的任何凭证。
- 校验本地资产许可证清单和第三方声明。
- 打标签前，在双浏览器间进行媒体功能冒烟测试，并验证原生摄像头/麦克风行为。

## 许可证

MIT。详见 [LICENSE](LICENSE)。
