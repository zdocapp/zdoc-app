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

Roomie Kit은 소셜 가상 공간, 라이브 룸, 아바타 채팅 및 실시간 비디오 경험을 구축하기 위한 MIT 라이선스 스타터 키트입니다. Vite/React 앱, Supabase 백엔드, Agora 미디어 레이어, Babylon.js 가상 룸, Capacitor 모바일 래퍼, 로컬 스타터 에셋 번들을 함께 제공합니다.

완전한 가상 룸 앱으로 사용하거나, 미디어 레이어만 분리하여 3D 공간 없이 라이브 스트리밍/화상 채팅 기반으로 Roomie를 사용할 수도 있습니다.

## 구현 가능한 기능

- 실시간 상태(presence), 이동, 룸 가구, 프로필, 게임이 포함된 아바타 기반 가상 룸.
- 음성 룸, TV 헤드 아바타 비디오, 개인 룸 그룹 비디오, 1:1 직접 통화 및 시어터 라이브 스트리밍.
- 동일한 `MediaProvider` 레이어, Supabase auth 및 Agora 토큰 함수를 사용하는 독립형 라이브 스트리밍 또는 화상 채팅 앱.
- Capacitor를 통한 iOS 및 Android 앱.
- 대기자 명단(waitlist), 초대, 이코노미, 선물, 일일 보상, 푸시 알림, 결제와 같은 선택적 프로덕트 시스템.

## 기술 스택

- [React](https://react.dev/) + [Vite](https://vite.dev/guide/)
- auth, Postgres, 실시간 데이터, 마이그레이션 및 Edge Functions를 위한 [Supabase](https://supabase.com/docs)
- 음성, 비디오 및 라이브 스트리밍 채널을 위한 [Agora RTC](https://docs.agora.io/en/video-calling/overview/product-overview)
- 3D 룸을 위한 [Babylon.js](https://doc.babylonjs.com/)
- 네이티브 iOS/Android 래퍼를 위한 [Capacitor](https://capacitorjs.com/docs)
- 번들된 GLB/이미지/오디오/WASM 에셋을 위한 [Git LFS](https://git-lfs.com/)

## 저장소 구조

```text
.
  web/                         Vite React app
  web/src/media/               Provider-based voice/video/livestream layer
  web/src/components/streaming Theater and personal-room streaming UI
  web/src/world/               Babylon.js room and avatar rendering
  web/public/                  Local starter assets served by Vite
  supabase/                    Migrations, config, and Edge Functions
```

## 빠른 시작

번들된 스타터 에셋이 올바르게 다운로드되도록 Git LFS를 활성화한 상태에서 클론합니다:

```bash
git lfs install
git clone <your-roomie-kit-repo-url>
cd roomie-kit
git lfs pull
```

의존성을 설치합니다:

```bash
npm install
npm --prefix web install
```

환경 변수 파일을 생성합니다:

```bash
cp web/.env.example web/.env
cp .env.example .env
```

앱을 실행합니다:

```bash
npm run dev
```

웹 앱은 [http://localhost:5173](http://localhost:5173)에서 실행됩니다.

## Supabase 설정

Roomie는 호스팅된 Supabase 프로젝트 또는 로컬 Supabase 스택을 모두 사용할 수 있습니다.

호스팅된 Supabase의 경우, [Supabase 대시보드](https://supabase.com/dashboard)에서 프로젝트를 생성하고 마이그레이션을 적용한 뒤 필요한 Edge Functions를 배포하고, 프로젝트 URL과 anon 키를 `web/.env`에 입력합니다.

로컬 Supabase 개발의 경우:

```bash
npm run supabase:start
npm run supabase:reset
npm run functions:serve
```

`supabase status`에서 출력된 로컬 API URL과 anon 키를 `web/.env`에 복사합니다.

유용한 로컬 URL:

- Supabase API: `http://127.0.0.1:54321`
- Supabase Studio: `http://127.0.0.1:54323`
- App: `http://localhost:5173`

자세한 내용: [docs.roomiekit.io](https://docs.roomiekit.io).

## 미디어 설정

Agora가 기본 미디어 공급자입니다. Agora 프로젝트를 생성하고 토큰 인증을 사용하는 경우 App Certificate를 활성화한 다음 아래와 같이 설정합니다:

```bash
# web/.env
VITE_AGORA_APP_ID=

# .env, used by Supabase Edge Functions
AGORA_APP_ID=
AGORA_APP_CERTIFICATE=
AGORA_TOKEN_TTL_SECONDS=3600
```

호스팅된 Supabase 프로젝트를 사용할 때는 핵심 토큰 함수를 배포합니다:

```bash
npx supabase functions deploy agora-token
```

Edge Function 시크릿을 설정합니다:

```bash
npx supabase secrets set --env-file .env
```

Roomie는 룸 음성, 직접 통화, 개인 룸 비디오 및 시어터 라이브 스트리밍에 결정론적 채널 이름을 사용합니다. [docs.roomiekit.io](https://docs.roomiekit.io)를 참조하세요.

## 모듈형 아키텍처

Roomie Kit은 의도적으로 모듈식으로 설계되었습니다. 가상 룸은 실시간/미디어 스택의 여러 사용자(consumer) 중 하나일 뿐이며 필수 요구 사항이 아닙니다.

| 모듈 | 경로 | 용도 |
| --- | --- | --- |
| 핵심 앱/인증 | `web/src/pages`, `web/src/state`, `web/src/lib`, `supabase/migrations` | 로그인, 프로필, 룸, 프레즌스(presence) |
| 미디어 공급자 | `web/src/media`, `supabase/functions/agora-token` | 음성, 화상 채팅, 라이브 스트리밍 |
| 스트리밍 UI | `web/src/components/streaming`, `web/src/components/VideoChatOverlay.tsx` | 시어터 스트림, 그룹 비디오, 직접 통화 |
| 가상 공간 | `web/src/world`, `web/src/pages/Room.tsx`, `web/public/rooms` | 3D 아바타 룸 |
| 아바타/에셋 | `web/src/avatars`, `web/public/avatars`, `web/public/furniture` | 아바타 룸 및 로컬 스타터 콘텐츠 |
| 모바일 래퍼 | `web/ios`, `web/android`, `web/capacitor.config.ts` | iOS 및 Android 빌드 |
| 선택적 프로덕트 시스템 | waitlist, invites, economy, gifts, push, payments, cron | 프로덕트/비즈니스 기능 |
| 게임 | `web/src/games` | 체스, 스네이크, 매치 3, 헥스 아레나 |

선택적 프로덕트 모듈은 `web/.env` 플래그를 통해 기본적으로 비활성화되어 있습니다:

```bash
VITE_ENABLE_WAITLIST=false
VITE_ENABLE_INVITES=false
VITE_ENABLE_ECONOMY=false
VITE_ENABLE_GIFTS=false
VITE_ENABLE_DAILY_REWARDS=false
VITE_ENABLE_PUSH=false
VITE_ENABLE_PAYMENTS=false
```

자세한 내용: [docs.roomiekit.io](https://docs.roomiekit.io).

## 가상 공간 없는 라이브 스트리밍

Babylon.js 룸 없이 Roomie Kit을 라이브 스트리밍/화상 채팅 스타터로 사용할 수 있습니다.

유지할 항목:

- `web/src/media`
- `web/src/components/streaming`
- `web/src/components/VideoChatOverlay.tsx`
- `supabase/functions/agora-token`
- 사용자 식별에 필요한 모든 Supabase auth/profile 테이블

무시하거나 제거할 항목:

- `web/src/world`
- `web/public` 내 대용량 룸/가구 에셋
- 룸 이동 및 배치 UI
- 게임 및 선택적 프로덕트 시스템

최소 퍼블리셔 흐름:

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

최소 뷰어 흐름:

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

즉, 사용자가 3D 공간을 돌아다닐 필요 없이 트위치 스타일의 시어터, 드롭인 화상 채팅 기능, 웨비나 룸, 크리에이터 라이브 스트리밍 또는 비공개 그룹 통화 프로덕트를 Roomie로 구동할 수 있습니다.

## Roomie Kit 커스터마이징

Roomie Kit에는 브랜딩, 테마 색상 및 에셋 재정의를 위한 플러그인 스타일 커스터마이징 레이어가 포함되어 있습니다.

단일 설정 파일을 편집합니다:

```text
web/roomie.config.json
```

그런 다음 실행합니다:

```bash
npm --prefix web run assets:refresh
```

로컬 재정의 파일은 `web/public/roomie-local`에 배치합니다. 이 폴더의 파일이 자동으로 우선 적용되며, 그 외 모든 파일은 `VITE_ASSET_BASE_URL`로 폴백됩니다:

```text
web/public/roomie-local/branding/logo.svg
web/public/roomie-local/branding/cards/lounge.png
web/public/roomie-local/avatars/body3.glb
web/public/roomie-local/avatars/thumbnails/thumb_outfit_male_1.png
web/public/roomie-local/rooms/lounge6.glb
web/public/roomie-local/sfx/pop.mp3
```

기본 제공되는 테마 템플릿은 `roomie-neon`, `stream-dark`, `startup-blue`, `creator-pink`, `minimal-dark`입니다. 전체 폴더 맵, 명명 규칙 및 Git LFS 관련 참고 사항은 [docs.roomiekit.io](https://docs.roomiekit.io)를 참조하세요.

## 에셋

스타터 에셋은 `web/public` 아래에 로컬로 번들되어 제공되며 다음을 통해 서빙됩니다:

```bash
VITE_ASSET_BASE_URL=/
```

프로덕션 환경에서는 Git LFS 에셋 번들을 그대로 유지하거나, 동일한 폴더 구조로 에셋을 CDN/R2 버킷으로 이동하거나, 릴리스 에셋 아카이브를 게시할 수 있습니다. [docs.roomiekit.io](https://docs.roomiekit.io)를 참조하세요.

별도의 언급이 없는 한 Roomie 소유 코드와 번들된 스타터 에셋은 MIT 라이선스로 배포됩니다. [ASSET_LICENSES.md](ASSET_LICENSES.md) 및 [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md)를 참조하세요.

## 모바일

웹 에셋을 빌드하고 네이티브 셸로 복사합니다:

```bash
npm --prefix web run build
npm --prefix web run cap:copy
```

네이티브 프로젝트를 엽니다:

```bash
npm --prefix web run cap:ios
npm --prefix web run cap:android
```

릴리스하기 전에 카메라/마이크 권한 요청, 룸 음성, 라이브 스트리밍, 직접 통화 및 백그라운드/포그라운드 복구에 대한 간단한 기기 스모크 테스트를 수행하세요. [docs.roomiekit.io](https://docs.roomiekit.io)를 참조하세요.

## 유용한 명령어

```bash
npm run dev                 # Start Vite dev server
npm run typecheck           # TypeScript check
npm run lint                # ESLint
npm run build               # Production web build
npm run release:verify      # Hygiene + secret scan + typecheck + lint + build
npm --prefix web run cap:copy
```

## 문서

전체 문서는 [docs.roomiekit.io](https://docs.roomiekit.io)에서 확인할 수 있습니다. 본 스타터 키트가 앱 코드에 집중될 수 있도록 GitBook 소스는 별도의 [`roomie-kit-docs`](https://github.com/davidkc0/roomie-kit-docs) 저장소에서 관리됩니다.

외부 문서:

- [Supabase 로컬 개발](https://supabase.com/docs/guides/local-development)
- [Supabase Edge Functions](https://supabase.com/docs/guides/functions)
- [Agora 영상 통화 문서](https://docs.agora.io/en/video-calling/overview/product-overview)
- [Agora 토큰 인증 워크플로우](https://docs.agora.io/en/video-calling/get-started/authentication-workflow)
- [Capacitor 문서](https://capacitorjs.com/docs)
- [Babylon.js 문서](https://doc.babylonjs.com/)
- [Vite 문서](https://vite.dev/guide/)

## 릴리스 체크리스트

- `npm run release:verify`를 실행합니다.
- `git lfs ls-files`에 번들된 GLB, 이미지, 오디오, Rive, MediaPipe 및 WASM 에셋이 포함되어 있는지 확인합니다.
- Git에 `.env`, `.temp`, `.pnpm-store`, `web/dist`, Pods, `.DS_Store` 또는 복사된 Capacitor 웹 에셋이 없는지 확인합니다.
- 비공개 소스 히스토리에 존재했던 모든 자격 증명을 순환(교체)합니다.
- 로컬 에셋 라이선스 매니페스트 및 서드파티 고지 사항을 확인합니다.
- 태그를 지정하기 전에 두 브라우저 간의 미디어 및 네이티브 카메라/마이크 동작에 대한 스모크 테스트를 진행합니다.

## 라이선스

MIT. [LICENSE](LICENSE)를 참조하세요.
