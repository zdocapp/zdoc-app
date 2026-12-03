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

Roomie Kit est un starter sous licence MIT pour créer des espaces virtuels sociaux, des salons en direct, des chats par avatar et des expériences vidéo en temps réel. Il inclut une application Vite/React, un backend Supabase, une couche média Agora, des salons virtuels Babylon.js, des wrappers mobiles Capacitor et un pack d'assets de démarrage local.

Utilisez-le comme une application complète de salons virtuels, ou extrayez la couche média et utilisez Roomie comme socle de livestreaming / chat vidéo sans les espaces 3D.

## Ce que vous pouvez créer

- Salons virtuels basés sur des avatars avec présence en temps réel, déplacements, mobilier de salon, profils et jeux.
- Salons vocaux, vidéo sur avatar avec écran (« TV-head »), vidéo de groupe dans un salon personnel, appels directs 1:1 et livestreams de type cinéma.
- Une application autonome de livestreaming ou de chat vidéo utilisant la même couche `MediaProvider`, l'authentification Supabase et la fonction de token Agora.
- Applications iOS et Android via Capacitor.
- Systèmes produits optionnels tels que liste d'attente (waitlist), invitations, économie, cadeaux, récompenses quotidiennes, notifications push et paiements.

## Stack technique

- [React](https://react.dev/) + [Vite](https://vite.dev/guide/)
- [Supabase](https://supabase.com/docs) pour l'authentification, Postgres, les données en temps réel, les migrations et les Edge Functions
- [Agora RTC](https://docs.agora.io/en/video-calling/overview/product-overview) pour les canaux vocaux, vidéo et de livestream
- [Babylon.js](https://doc.babylonjs.com/) pour les salons 3D
- [Capacitor](https://capacitorjs.com/docs) pour les wrappers natifs iOS/Android
- [Git LFS](https://git-lfs.com/) pour les assets intégrés GLB/images/audio/WASM

## Structure du dépôt

```text
.
  web/                         Vite React app
  web/src/media/               Provider-based voice/video/livestream layer
  web/src/components/streaming Theater and personal-room streaming UI
  web/src/world/               Babylon.js room and avatar rendering
  web/public/                  Local starter assets served by Vite
  supabase/                    Migrations, config, and Edge Functions
```

## Démarrage rapide

Clonez avec Git LFS activé afin que les assets de démarrage inclus soient correctement téléchargés :

```bash
git lfs install
git clone <your-roomie-kit-repo-url>
cd roomie-kit
git lfs pull
```

Installez les dépendances :

```bash
npm install
npm --prefix web install
```

Créez les fichiers d'environnement :

```bash
cp web/.env.example web/.env
cp .env.example .env
```

Démarrez l'application :

```bash
npm run dev
```

L'application web s'exécute à l'adresse [http://localhost:5173](http://localhost:5173).

## Configurer Supabase

Roomie peut utiliser soit un projet Supabase hébergé, soit la stack locale Supabase.

Pour Supabase hébergé, créez un projet dans le [tableau de bord Supabase](https://supabase.com/dashboard), appliquez les migrations, déployez les Edge Functions nécessaires et renseignez l'URL du projet et la clé anonyme (anon key) dans `web/.env`.

Pour le développement local avec Supabase :

```bash
npm run supabase:start
npm run supabase:reset
npm run functions:serve
```

Copiez l'URL de l'API locale et la clé anonyme fournies par `supabase status` dans `web/.env`.

URLs locales utiles :

- API Supabase : `http://127.0.0.1:54321`
- Supabase Studio : `http://127.0.0.1:54323`
- Application : `http://localhost:5173`

Plus de détails : [docs.roomiekit.io](https://docs.roomiekit.io).

## Configurer les médias

Agora est le fournisseur média par défaut. Créez un projet Agora, activez l'App Certificate si vous utilisez l'authentification par token, puis définissez :

```bash
# web/.env
VITE_AGORA_APP_ID=

# .env, used by Supabase Edge Functions
AGORA_APP_ID=
AGORA_APP_CERTIFICATE=
AGORA_TOKEN_TTL_SECONDS=3600
```

Déployez la fonction principale de token en cas d'utilisation d'un projet Supabase hébergé :

```bash
npx supabase functions deploy agora-token
```

Définissez les secrets des Edge Functions :

```bash
npx supabase secrets set --env-file .env
```

Roomie utilise des noms de canaux déterministes pour la voix dans les salons, les appels directs, la vidéo en salon personnel et le livestreaming cinéma. Consultez [docs.roomiekit.io](https://docs.roomiekit.io).

## Architecture modulaire

Roomie Kit est intentionnellement modulaire. Le salon virtuel n'est qu'un consommateur parmi d'autres de la stack temps réel / média, et non une exigence absolue.

| Module | Chemins | Requis pour |
| --- | --- | --- |
| Application principale / auth | `web/src/pages`, `web/src/state`, `web/src/lib`, `supabase/migrations` | Connexion, profils, salons, présence |
| Fournisseur média | `web/src/media`, `supabase/functions/agora-token` | Voix, chat vidéo, livestreaming |
| Interface de streaming | `web/src/components/streaming`, `web/src/components/VideoChatOverlay.tsx` | Streams cinéma, vidéo de groupe, appels directs |
| Espaces virtuels | `web/src/world`, `web/src/pages/Room.tsx`, `web/public/rooms` | Salons d'avatars 3D |
| Avatars / assets | `web/src/avatars`, `web/public/avatars`, `web/public/furniture` | Salons d'avatars et contenu de démarrage local |
| Wrappers mobiles | `web/ios`, `web/android`, `web/capacitor.config.ts` | Builds iOS et Android |
| Systèmes produits optionnels | waitlist, invites, economy, gifts, push, payments, cron | Fonctionnalités produit / métier |
| Jeux | `web/src/games` | Échecs, Snake, Match-3, arène Hex |

Les modules produits optionnels sont désactivés par défaut via les flags de `web/.env` :

```bash
VITE_ENABLE_WAITLIST=false
VITE_ENABLE_INVITES=false
VITE_ENABLE_ECONOMY=false
VITE_ENABLE_GIFTS=false
VITE_ENABLE_DAILY_REWARDS=false
VITE_ENABLE_PUSH=false
VITE_ENABLE_PAYMENTS=false
```

Plus de détails : [docs.roomiekit.io](https://docs.roomiekit.io).

## Livestreaming sans espaces virtuels

Vous pouvez utiliser Roomie Kit comme starter de livestreaming / chat vidéo sans les salons Babylon.js.

Conservez :

- `web/src/media`
- `web/src/components/streaming`
- `web/src/components/VideoChatOverlay.tsx`
- `supabase/functions/agora-token`
- toutes les tables d'authentification/profil Supabase souhaitées pour la gestion des identités

Ensuite, ignorez ou supprimez :

- `web/src/world`
- les assets volumineux de salons/mobilier dans `web/public`
- l'interface de déplacement et de placement dans les salons
- les jeux et les systèmes produits optionnels

Flux minimal pour le diffuseur (publisher) :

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

Flux minimal pour le spectateur (viewer) :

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

Cela signifie que Roomie peut faire fonctionner une salle de diffusion façon Twitch, une fonctionnalité de chat vidéo intégrable, une salle de webinaire, un livestream de créateur ou un produit d'appels de groupe privés sans obliger les utilisateurs à se déplacer dans un espace 3D.

## Personnaliser Roomie Kit

Roomie Kit intègre une couche de personnalisation modulaire (façon plug-in) pour l'image de marque, les couleurs de thème et le remplacement d'assets.

Modifiez le fichier de configuration unique :

```text
web/roomie.config.json
```

Puis exécutez :

```bash
npm --prefix web run assets:refresh
```

Placez vos remplacements locaux dans `web/public/roomie-local`. Les fichiers de ce dossier sont prioritaires automatiquement, et tous les autres basculent sur `VITE_ASSET_BASE_URL` :

```text
web/public/roomie-local/branding/logo.svg
web/public/roomie-local/branding/cards/lounge.png
web/public/roomie-local/avatars/body3.glb
web/public/roomie-local/avatars/thumbnails/thumb_outfit_male_1.png
web/public/roomie-local/rooms/lounge6.glb
web/public/roomie-local/sfx/pop.mp3
```

Les modèles de thèmes intégrés sont `roomie-neon`, `stream-dark`, `startup-blue`, `creator-pink` et `minimal-dark`. Consultez [docs.roomiekit.io](https://docs.roomiekit.io) pour l'arborescence complète des dossiers, les règles de nommage et les notes sur Git LFS.

## Assets

Les assets de démarrage sont regroupés localement sous `web/public` et servis avec :

```bash
VITE_ASSET_BASE_URL=/
```

Pour la production, vous pouvez conserver le pack d'assets Git LFS, déplacer les assets vers un CDN / bucket R2 avec la même structure de dossiers, ou publier une archive d'assets de version. Consultez [docs.roomiekit.io](https://docs.roomiekit.io).

Le code appartenant à Roomie et les assets de démarrage inclus sont publiés sous licence MIT, sauf indication contraire. Consultez [ASSET_LICENSES.md](ASSET_LICENSES.md) et [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).

## Mobile

Compilez et copiez les assets web dans les conteneurs natifs :

```bash
npm --prefix web run build
npm --prefix web run cap:copy
```

Ouvrez les projets natifs :

```bash
npm --prefix web run cap:ios
npm --prefix web run cap:android
```

Avant la mise en production, effectuez un test de validation rapide (smoke test) sur appareil pour vérifier les invites caméra/micro, la voix dans les salons, le livestreaming, les appels directs ainsi que la reprise en arrière-plan/premier plan. Consultez [docs.roomiekit.io](https://docs.roomiekit.io).

## Commandes utiles

```bash
npm run dev                 # Start Vite dev server
npm run typecheck           # TypeScript check
npm run lint                # ESLint
npm run build               # Production web build
npm run release:verify      # Hygiene + secret scan + typecheck + lint + build
npm --prefix web run cap:copy
```

## Documentation

La documentation complète est disponible sur [docs.roomiekit.io](https://docs.roomiekit.io). La source GitBook réside dans le dépôt distinct [`roomie-kit-docs`](https://github.com/davidkc0/roomie-kit-docs) afin que ce starter reste concentré sur le code applicatif.

Documentation externe :

- [Développement local Supabase](https://supabase.com/docs/guides/local-development)
- [Supabase Edge Functions](https://supabase.com/docs/guides/functions)
- [Documentation des appels vidéo Agora](https://docs.agora.io/en/video-calling/overview/product-overview)
- [Flux de travail pour l'authentification par token Agora](https://docs.agora.io/en/video-calling/get-started/authentication-workflow)
- [Documentation Capacitor](https://capacitorjs.com/docs)
- [Documentation Babylon.js](https://doc.babylonjs.com/)
- [Documentation Vite](https://vite.dev/guide/)

## Liste de contrôle pour la publication

- Exécutez `npm run release:verify`.
- Confirmez que `git lfs ls-files` inclut les assets intégrés GLB, images, audio, Rive, MediaPipe et WASM.
- Confirmez qu'il n'y a pas de fichiers `.env`, `.temp`, `.pnpm-store`, `web/dist`, Pods, `.DS_Store` ou d'assets web Capacitor copiés dans Git.
- Renouvelez tous les identifiants ayant déjà figuré dans l'historique d'un dépôt privé.
- Vérifiez le manifeste de licence des assets locaux et les mentions de tiers.
- Effectuez un smoke test des médias entre deux navigateurs et du comportement natif caméra/micro avant de poser un tag de version.

## Licence

MIT. Consultez [LICENSE](LICENSE).
