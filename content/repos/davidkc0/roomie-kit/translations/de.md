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

Roomie Kit ist ein MIT-lizenziertes Starter-Kit für die Entwicklung sozialer virtueller Räume, Live-Räume, Avatar-Chats und Echtzeit-Videoerlebnisse. Es umfasst eine Vite/React-App, ein Supabase-Backend, einen Agora-Media-Layer, virtuelle Babylon.js-Räume, native Capacitor-Mobile-Wrapper und ein lokales Starter-Asset-Bundle.

Verwenden Sie es als vollständige Virtual-Room-App oder koppeln Sie den Media-Layer aus und nutzen Sie Roomie als Livestreaming-/Video-Chat-Basis ohne die 3D-Räume.

## Was Sie damit bauen können

- Avatar-basierte virtuelle Räume mit Echtzeit-Präsenz, Bewegung, Raummöbeln, Profilen und Spielen.
- Sprachräume, TV-Kopf-Avatar-Video, Gruppen-Video in persönlichen Räumen, direkte 1:1-Anrufe und Theater-Livestreams.
- Eine eigenständige Livestreaming- oder Video-Chat-App unter Verwendung desselben `MediaProvider`-Layers, Supabase-Authentifizierung und Agora-Token-Funktion.
- iOS- und Android-Apps über Capacitor.
- Optionale Produktsysteme wie Warteliste, Einladungen, In-App-Ökonomie, Geschenke, tägliche Belohnungen, Push-Benachrichtigungen und Zahlungen.

## Tech-Stack

- [React](https://react.dev/) + [Vite](https://vite.dev/guide/)
- [Supabase](https://supabase.com/docs) für Authentifizierung, Postgres, Echtzeitdaten, Migrationen und Edge Functions
- [Agora RTC](https://docs.agora.io/en/video-calling/overview/product-overview) für Sprach-, Video- und Livestream-Kanäle
- [Babylon.js](https://doc.babylonjs.com/) für die 3D-Räume
- [Capacitor](https://capacitorjs.com/docs) für native iOS/Android-Wrapper
- [Git LFS](https://git-lfs.com/) für gebündelte GLB-, Bild-, Audio- und WASM-Assets

## Repository-Struktur

```text
.
  web/                         Vite React app
  web/src/media/               Provider-based voice/video/livestream layer
  web/src/components/streaming Theater and personal-room streaming UI
  web/src/world/               Babylon.js room and avatar rendering
  web/public/                  Local starter assets served by Vite
  supabase/                    Migrations, config, and Edge Functions
```

## Schnellstart

Klonen Sie das Repository mit aktiviertem Git LFS, damit die gebündelten Starter-Assets korrekt heruntergeladen werden:

```bash
git lfs install
git clone <your-roomie-kit-repo-url>
cd roomie-kit
git lfs pull
```

Abhängigkeiten installieren:

```bash
npm install
npm --prefix web install
```

Umgebungsdateien erstellen:

```bash
cp web/.env.example web/.env
cp .env.example .env
```

App starten:

```bash
npm run dev
```

Die Web-App läuft unter [http://localhost:5173](http://localhost:5173).

## Supabase konfigurieren

Roomie kann entweder ein gehostetes Supabase-Projekt oder den lokalen Supabase-Stack verwenden.

Erstellen Sie für gehostetes Supabase ein Projekt im [Supabase-Dashboard](https://supabase.com/dashboard), wenden Sie die Migrationen an, stellen Sie die benötigten Edge Functions bereit und tragen Sie die Projekt-URL sowie den Anon-Key in `web/.env` ein.

Für die lokale Supabase-Entwicklung:

```bash
npm run supabase:start
npm run supabase:reset
npm run functions:serve
```

Kopieren Sie die lokale API-URL und den Anon-Key aus `supabase status` in `web/.env`.

Nützliche lokale URLs:

- Supabase-API: `http://127.0.0.1:54321`
- Supabase Studio: `http://127.0.0.1:54323`
- App: `http://localhost:5173`

Weitere Details: [docs.roomiekit.io](https://docs.roomiekit.io).

## Medien konfigurieren

Agora ist der Standard-Medienanbieter. Erstellen Sie ein Agora-Projekt, aktivieren Sie das App-Zertifikat, falls Sie Token-Authentifizierung verwenden, und setzen Sie dann:

```bash
# web/.env
VITE_AGORA_APP_ID=

# .env, used by Supabase Edge Functions
AGORA_APP_ID=
AGORA_APP_CERTIFICATE=
AGORA_TOKEN_TTL_SECONDS=3600
```

Stellen Sie die Core-Token-Funktion bereit, wenn Sie ein gehostetes Supabase-Projekt verwenden:

```bash
npx supabase functions deploy agora-token
```

Edge-Function-Secrets festlegen:

```bash
npx supabase secrets set --env-file .env
```

Roomie verwendet deterministische Kanalnamen für Raum-Sprachübertragung, direkte Anrufe, Video in persönlichen Räumen und Theater-Livestreaming. Siehe [docs.roomiekit.io](https://docs.roomiekit.io).

## Modulare Architektur

Roomie Kit ist bewusst modular aufgebaut. Der virtuelle Raum ist nur ein Consumer des Realtime-/Medien-Stacks und keine zwingende Voraussetzung.

| Modul | Pfade | Erforderlich für |
| --- | --- | --- |
| Core-App/Auth | `web/src/pages`, `web/src/state`, `web/src/lib`, `supabase/migrations` | Login, Profile, Räume, Präsenz |
| Medienanbieter | `web/src/media`, `supabase/functions/agora-token` | Sprache, Video-Chat, Livestreaming |
| Streaming-UI | `web/src/components/streaming`, `web/src/components/VideoChatOverlay.tsx` | Theater-Streams, Gruppen-Video, direkte Anrufe |
| Virtuelle Räume | `web/src/world`, `web/src/pages/Room.tsx`, `web/public/rooms` | 3D-Avatar-Räume |
| Avatare/Assets | `web/src/avatars`, `web/public/avatars`, `web/public/furniture` | Avatar-Räume und lokaler Starter-Content |
| Mobile-Wrapper | `web/ios`, `web/android`, `web/capacitor.config.ts` | iOS- und Android-Builds |
| Optionale Produktsysteme | waitlist, invites, economy, gifts, push, payments, cron | Produkt-/Business-Funktionen |
| Spiele | `web/src/games` | Schach, Snake, Match-3, Hex-Arena |

Die optionalen Produktmodule sind standardmäßig über Flags in `web/.env` deaktiviert:

```bash
VITE_ENABLE_WAITLIST=false
VITE_ENABLE_INVITES=false
VITE_ENABLE_ECONOMY=false
VITE_ENABLE_GIFTS=false
VITE_ENABLE_DAILY_REWARDS=false
VITE_ENABLE_PUSH=false
VITE_ENABLE_PAYMENTS=false
```

Weitere Details: [docs.roomiekit.io](https://docs.roomiekit.io).

## Livestreaming ohne virtuelle Räume

Sie können Roomie Kit als Starter für Livestreaming/Video-Chat ohne Babylon.js-Räume nutzen.

Behalten Sie:

- `web/src/media`
- `web/src/components/streaming`
- `web/src/components/VideoChatOverlay.tsx`
- `supabase/functions/agora-token`
- alle Supabase-Auth-/Profil-Tabellen, die Sie für die Identität benötigen

Ignorieren oder entfernen Sie anschließend:

- `web/src/world`
- große Raum-/Möbel-Assets in `web/public`
- UI für Raumbewegung und -platzierung
- Spiele und optionale Produktsysteme

Minimaler Publisher-Ablauf:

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

Minimaler Viewer-Ablauf:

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

Das bedeutet, dass Roomie ein Theater im Twitch-Stil, ein Drop-in-Video-Chat-Feature, einen Webinar-Raum, einen Creator-Livestream oder ein Produkt für private Gruppenanrufe bereitstellen kann, ohne dass sich Benutzer in einem 3D-Raum bewegen müssen.

## Roomie Kit anpassen

Roomie Kit enthält einen plug-in-artigen Anpassungs-Layer für Branding, Theme-Farben und Asset-Overrides.

Bearbeiten Sie die zentrale Konfigurationsdatei:

```text
web/roomie.config.json
```

Führen Sie anschließend folgenden Befehl aus:

```bash
npm --prefix web run assets:refresh
```

Legen Sie lokale Overrides in `web/public/roomie-local` ab. Dateien in diesem Ordner haben automatisch Vorrang, und für alles andere wird auf `VITE_ASSET_BASE_URL` zurückgegriffen:

```text
web/public/roomie-local/branding/logo.svg
web/public/roomie-local/branding/cards/lounge.png
web/public/roomie-local/avatars/body3.glb
web/public/roomie-local/avatars/thumbnails/thumb_outfit_male_1.png
web/public/roomie-local/rooms/lounge6.glb
web/public/roomie-local/sfx/pop.mp3
```

Integrierte Theme-Vorlagen sind `roomie-neon`, `stream-dark`, `startup-blue`, `creator-pink` und `minimal-dark`. Siehe [docs.roomiekit.io](https://docs.roomiekit.io) für die vollständige Ordnerübersicht, Namenskonventionen und Hinweise zu Git LFS.

## Assets

Starter-Assets sind lokal unter `web/public` gebündelt und werden bereitgestellt über:

```bash
VITE_ASSET_BASE_URL=/
```

Für den Produktionseinsatz können Sie das Git LFS-Asset-Bundle beibehalten, Assets mit demselben Ordnerlayout in ein CDN bzw. einen R2-Bucket verschieben oder ein Release-Asset-Archiv veröffentlichen. Siehe [docs.roomiekit.io](https://docs.roomiekit.io).

Code im Besitz von Roomie sowie die gebündelten Starter-Assets werden, sofern nicht anders angegeben, unter der MIT-Lizenz veröffentlicht. Siehe [ASSET_LICENSES.md](ASSET_LICENSES.md) und [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).

## Mobile

Erstellen Sie die Web-Assets und kopieren Sie sie in die nativen Shells:

```bash
npm --prefix web run build
npm --prefix web run cap:copy
```

Native Projekte öffnen:

```bash
npm --prefix web run cap:ios
npm --prefix web run cap:android
```

Führen Sie vor dem Release einen kurzen Smoke-Test auf realen Geräten für Kamera-/Mikrofon-Berechtigungsabfragen, Raum-Sprachübertragung, Livestreaming, direkte Anrufe sowie die Wiederherstellung zwischen Hintergrund und Vordergrund durch. Siehe [docs.roomiekit.io](https://docs.roomiekit.io).

## Nützliche Befehle

```bash
npm run dev                 # Start Vite dev server
npm run typecheck           # TypeScript check
npm run lint                # ESLint
npm run build               # Production web build
npm run release:verify      # Hygiene + secret scan + typecheck + lint + build
npm --prefix web run cap:copy
```

## Dokumentation

Die vollständige Dokumentation finden Sie unter [docs.roomiekit.io](https://docs.roomiekit.io). Der GitBook-Quellcode befindet sich im separaten Repository [`roomie-kit-docs`](https://github.com/davidkc0/roomie-kit-docs), damit sich dieses Starter-Kit auf den Anwendungscode konzentrieren kann.

Externe Dokumentation:

- [Lokale Entwicklung mit Supabase](https://supabase.com/docs/guides/local-development)
- [Supabase Edge Functions](https://supabase.com/docs/guides/functions)
- [Agora-Video-Calling-Dokumentation](https://docs.agora.io/en/video-calling/overview/product-overview)
- [Agora-Token-Authentifizierungs-Workflow](https://docs.agora.io/en/video-calling/get-started/authentication-workflow)
- [Capacitor-Dokumentation](https://capacitorjs.com/docs)
- [Babylon.js-Dokumentation](https://doc.babylonjs.com/)
- [Vite-Dokumentation](https://vite.dev/guide/)

## Release-Checkliste

- Führen Sie `npm run release:verify` aus.
- Vergewissern Sie sich, dass `git lfs ls-files` die gebündelten GLB-, Bild-, Audio-, Rive-, MediaPipe- und WASM-Assets enthält.
- Stellen Sie sicher, dass keine `.env`-, `.temp`-, `.pnpm-store`-, `web/dist`-, Pods-, `.DS_Store`- oder kopierten Capacitor-Web-Assets in Git vorhanden sind.
- Rotieren Sie alle Anmeldedaten/Credentials, die jemals in der privaten Git-Historie existiert haben.
- Überprüfen Sie das lokale Asset-Lizenzmanifest und die Hinweise zu Drittanbietern.
- Führen Sie vor dem Tagging einen Smoke-Test für Medien mit zwei Browsern sowie das native Kamera-/Mikrofon-Verhalten durch.

## Lizenz

MIT. Siehe [LICENSE](LICENSE).
