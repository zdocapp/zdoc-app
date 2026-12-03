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

Roomie Kit es un starter con licencia MIT para crear espacios virtuales sociales, salas en vivo, chat con avatares y experiencias de video en tiempo real. Incluye una aplicación Vite/React, backend en Supabase, capa multimedia de Agora, salas virtuales en Babylon.js, wrappers móviles con Capacitor y un paquete local de recursos iniciales.

Úsalo como una aplicación completa de salas virtuales, o extrae la capa de medios y utiliza Roomie como base para transmisiones en vivo y videochat sin los espacios 3D.

## Qué puedes construir

- Salas virtuales basadas en avatares con presencia en tiempo real, movimiento, mobiliario de sala, perfiles y juegos.
- Salas de voz, video de avatar con cabeza de TV, video grupal en salas personales, llamadas directas 1:1 y transmisiones en vivo tipo teatro.
- Una aplicación independiente de transmisión en vivo o videochat utilizando la misma capa `MediaProvider`, autenticación de Supabase y función de token de Agora.
- Aplicaciones para iOS y Android a través de Capacitor.
- Sistemas de producto opcionales como lista de espera, invitaciones, economía, regalos, recompensas diarias, notificaciones push y pagos.

## Stack tecnológico

- [React](https://react.dev/) + [Vite](https://vite.dev/guide/)
- [Supabase](https://supabase.com/docs) para autenticación, Postgres, datos en tiempo real, migraciones y Edge Functions
- [Agora RTC](https://docs.agora.io/en/video-calling/overview/product-overview) para canales de voz, video y transmisión en vivo
- [Babylon.js](https://doc.babylonjs.com/) para las salas 3D
- [Capacitor](https://capacitorjs.com/docs) para wrappers nativos de iOS/Android
- [Git LFS](https://git-lfs.com/) para recursos empaquetados GLB/imágenes/audio/WASM

## Estructura del repositorio

```text
.
  web/                         Vite React app
  web/src/media/               Provider-based voice/video/livestream layer
  web/src/components/streaming Theater and personal-room streaming UI
  web/src/world/               Babylon.js room and avatar rendering
  web/public/                  Local starter assets served by Vite
  supabase/                    Migrations, config, and Edge Functions
```

## Inicio rápido

Clona con Git LFS habilitado para que los recursos iniciales incluidos se descarguen correctamente:

```bash
git lfs install
git clone <your-roomie-kit-repo-url>
cd roomie-kit
git lfs pull
```

Instala las dependencias:

```bash
npm install
npm --prefix web install
```

Crea los archivos de entorno:

```bash
cp web/.env.example web/.env
cp .env.example .env
```

Inicia la aplicación:

```bash
npm run dev
```

La aplicación web se ejecuta en [http://localhost:5173](http://localhost:5173).

## Configurar Supabase

Roomie puede utilizar un proyecto alojado en Supabase o el stack local de Supabase.

Para Supabase alojado, crea un proyecto en el [panel de control de Supabase](https://supabase.com/dashboard), aplica las migraciones, despliega las Edge Functions que necesites y coloca la URL del proyecto y la anon key en `web/.env`.

Para el desarrollo local con Supabase:

```bash
npm run supabase:start
npm run supabase:reset
npm run functions:serve
```

Copia la URL de la API local y la anon key desde `supabase status` en `web/.env`.

URLs locales útiles:

- Supabase API: `http://127.0.0.1:54321`
- Supabase Studio: `http://127.0.0.1:54323`
- App: `http://localhost:5173`

Más detalles: [docs.roomiekit.io](https://docs.roomiekit.io).

## Configurar medios

Agora es el proveedor de medios predeterminado. Crea un proyecto en Agora, habilita App Certificate si utilizas autenticación por token, y luego configura:

```bash
# web/.env
VITE_AGORA_APP_ID=

# .env, used by Supabase Edge Functions
AGORA_APP_ID=
AGORA_APP_CERTIFICATE=
AGORA_TOKEN_TTL_SECONDS=3600
```

Despliega la función principal de token al utilizar un proyecto alojado de Supabase:

```bash
npx supabase functions deploy agora-token
```

Configura los secretos de las Edge Functions:

```bash
npx supabase secrets set --env-file .env
```

Roomie utiliza nombres de canal deterministas para la voz de sala, llamadas directas, video en salas personales y transmisiones en vivo tipo teatro. Consulta [docs.roomiekit.io](https://docs.roomiekit.io).

## Arquitectura modular

Roomie Kit es intencionalmente modular. La sala virtual es un consumidor del stack de medios/tiempo real, no un requisito estricto.

| Módulo | Rutas | Requerido para |
| --- | --- | --- |
| App principal/autenticación | `web/src/pages`, `web/src/state`, `web/src/lib`, `supabase/migrations` | Inicio de sesión, perfiles, salas, presencia |
| Proveedor de medios | `web/src/media`, `supabase/functions/agora-token` | Voz, videochat, transmisión en vivo |
| UI de transmisión | `web/src/components/streaming`, `web/src/components/VideoChatOverlay.tsx` | Transmisiones de teatro, video grupal, llamadas directas |
| Espacios virtuales | `web/src/world`, `web/src/pages/Room.tsx`, `web/public/rooms` | Salas 3D con avatares |
| Avatares/recursos | `web/src/avatars`, `web/public/avatars`, `web/public/furniture` | Salas con avatares y contenido inicial local |
| Wrappers móviles | `web/ios`, `web/android`, `web/capacitor.config.ts` | Compilaciones para iOS y Android |
| Sistemas de producto opcionales | waitlist, invites, economy, gifts, push, payments, cron | Funcionalidades de producto/negocio |
| Juegos | `web/src/games` | Ajedrez, Snake, Match-3, Arena Hex |

Los módulos de producto opcionales están deshabilitados por defecto mediante variables en `web/.env`:

```bash
VITE_ENABLE_WAITLIST=false
VITE_ENABLE_INVITES=false
VITE_ENABLE_ECONOMY=false
VITE_ENABLE_GIFTS=false
VITE_ENABLE_DAILY_REWARDS=false
VITE_ENABLE_PUSH=false
VITE_ENABLE_PAYMENTS=false
```

Más detalles: [docs.roomiekit.io](https://docs.roomiekit.io).

## Transmisión en vivo sin espacios virtuales

Puedes utilizar Roomie Kit como punto de partida para transmisión en vivo o videochat sin las salas de Babylon.js.

Conserva:

- `web/src/media`
- `web/src/components/streaming`
- `web/src/components/VideoChatOverlay.tsx`
- `supabase/functions/agora-token`
- cualquier tabla de autenticación/perfiles de Supabase que desees para la identidad

Luego ignora o elimina:

- `web/src/world`
- recursos grandes de salas/mobiliario en `web/public`
- la UI de movimiento y ubicación en salas
- juegos y sistemas de producto opcionales

Flujo mínimo del emisor (publisher):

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

Flujo mínimo del espectador (viewer):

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

Esto significa que Roomie puede potenciar un teatro al estilo Twitch, una función integrada de videochat, una sala de seminarios web, una transmisión en vivo de creadores o un producto de llamadas grupales privadas sin necesidad de que los usuarios caminen por un espacio 3D.

## Personalizar Roomie Kit

Roomie Kit incluye una capa de personalización estilo plugin para marcas, colores de temas y reemplazo de recursos.

Edita el único archivo de configuración:

```text
web/roomie.config.json
```

Luego ejecuta:

```bash
npm --prefix web run assets:refresh
```

Coloca las modificaciones locales en `web/public/roomie-local`. Los archivos en esa carpeta tienen prioridad automática y todo lo demás recurre a `VITE_ASSET_BASE_URL`:

```text
web/public/roomie-local/branding/logo.svg
web/public/roomie-local/branding/cards/lounge.png
web/public/roomie-local/avatars/body3.glb
web/public/roomie-local/avatars/thumbnails/thumb_outfit_male_1.png
web/public/roomie-local/rooms/lounge6.glb
web/public/roomie-local/sfx/pop.mp3
```

Las plantillas de temas integradas son `roomie-neon`, `stream-dark`, `startup-blue`, `creator-pink` y `minimal-dark`. Consulta [docs.roomiekit.io](https://docs.roomiekit.io) para ver el mapa completo de carpetas, las reglas de nomenclatura y las notas sobre Git LFS.

## Recursos

Los recursos iniciales vienen empaquetados localmente en `web/public` y se sirven con:

```bash
VITE_ASSET_BASE_URL=/
```

Para producción, puedes conservar el paquete de recursos de Git LFS, mover los recursos a un CDN o bucket R2 con la misma estructura de carpetas, o publicar un archivo de recursos de lanzamiento. Consulta [docs.roomiekit.io](https://docs.roomiekit.io).

El código propiedad de Roomie y los recursos iniciales incluidos se publican bajo la Licencia MIT a menos que se indique lo contrario. Consulta [ASSET_LICENSES.md](ASSET_LICENSES.md) y [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).

## Móvil

Compila y copia los recursos web en los entornos nativos:

```bash
npm --prefix web run build
npm --prefix web run cap:copy
```

Abre los proyectos nativos:

```bash
npm --prefix web run cap:ios
npm --prefix web run cap:android
```

Antes del lanzamiento, realiza una prueba rápida (smoke test) en el dispositivo para verificar los permisos de cámara/micrófono, voz en sala, transmisiones en vivo, llamadas directas y la recuperación entre segundo plano y primer plano. Consulta [docs.roomiekit.io](https://docs.roomiekit.io).

## Comandos útiles

```bash
npm run dev                 # Start Vite dev server
npm run typecheck           # TypeScript check
npm run lint                # ESLint
npm run build               # Production web build
npm run release:verify      # Hygiene + secret scan + typecheck + lint + build
npm --prefix web run cap:copy
```

## Documentación

La documentación completa está disponible en [docs.roomiekit.io](https://docs.roomiekit.io). El código fuente de GitBook reside en un repositorio independiente [`roomie-kit-docs`](https://github.com/davidkc0/roomie-kit-docs) para que este starter se mantenga enfocado en el código de la aplicación.

Documentación externa:

- [Supabase local development](https://supabase.com/docs/guides/local-development)
- [Supabase Edge Functions](https://supabase.com/docs/guides/functions)
- [Agora video calling docs](https://docs.agora.io/en/video-calling/overview/product-overview)
- [Agora token authentication workflow](https://docs.agora.io/en/video-calling/get-started/authentication-workflow)
- [Capacitor docs](https://capacitorjs.com/docs)
- [Babylon.js docs](https://doc.babylonjs.com/)
- [Vite docs](https://vite.dev/guide/)

## Lista de verificación para el lanzamiento

- Ejecuta `npm run release:verify`.
- Confirma que `git lfs ls-files` incluya los recursos empaquetados GLB, imágenes, audio, Rive, MediaPipe y WASM.
- Confirma que no haya archivos `.env`, `.temp`, `.pnpm-store`, `web/dist`, Pods, `.DS_Store` o recursos web copiados de Capacitor en Git.
- Rota cualquier credencial que haya existido en el historial de fuentes privado.
- Verifica el manifiesto local de licencias de recursos y los avisos de terceros.
- Realiza una prueba rápida (smoke test) de medios en dos navegadores y del comportamiento nativo de cámara/micrófono antes de crear el tag.

## Licencia

MIT. Consulta [LICENSE](LICENSE).
