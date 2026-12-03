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

O Roomie Kit é um starter sob licença MIT para a criação de espaços virtuais sociais, salas ao vivo, chat com avatares e experiências de vídeo em tempo real. Ele inclui um aplicativo Vite/React, backend Supabase, camada de mídia Agora, salas virtuais em Babylon.js, wrappers mobile Capacitor e um pacote local de assets iniciais.

Use-o como um aplicativo completo de salas virtuais ou extraia a camada de mídia e utilize o Roomie como base para transmissões ao vivo e chat de vídeo sem os espaços 3D.

## O Que Você Pode Construir

- Salas virtuais baseadas em avatares com presença em tempo real, movimentação, mobília de sala, perfis e jogos.
- Salas de voz, vídeo de avatar com cabeça de TV (TV-head), vídeo em grupo em salas pessoais, chamadas 1:1 diretas e transmissões ao vivo em modo cinema.
- Um aplicativo independente de transmissão ao vivo ou chat de vídeo usando a mesma camada `MediaProvider`, autenticação do Supabase e função de token do Agora.
- Aplicativos para iOS e Android via Capacitor.
- Sistemas de produto opcionais como lista de espera, convites, economia, presentes, recompensas diárias, notificações push e pagamentos.

## Stack Tecnológica

- [React](https://react.dev/) + [Vite](https://vite.dev/guide/)
- [Supabase](https://supabase.com/docs) para autenticação, Postgres, dados em tempo real, migrações e Edge Functions
- [Agora RTC](https://docs.agora.io/en/video-calling/overview/product-overview) para canais de voz, vídeo e transmissão ao vivo
- [Babylon.js](https://doc.babylonjs.com/) para as salas 3D
- [Capacitor](https://capacitorjs.com/docs) para wrappers nativos de iOS/Android
- [Git LFS](https://git-lfs.com/) para assets empacotados de GLB/imagem/áudio/WASM

## Repository Layout

```text
.
  web/                         Vite React app
  web/src/media/               Provider-based voice/video/livestream layer
  web/src/components/streaming Theater and personal-room streaming UI
  web/src/world/               Babylon.js room and avatar rendering
  web/public/                  Local starter assets served by Vite
  supabase/                    Migrations, config, and Edge Functions
```

## Início Rápido

Clone com o Git LFS habilitado para que os assets iniciais empacotados sejam baixados corretamente:

```bash
git lfs install
git clone <your-roomie-kit-repo-url>
cd roomie-kit
git lfs pull
```

Instale as dependências:

```bash
npm install
npm --prefix web install
```

Crie os arquivos de ambiente:

```bash
cp web/.env.example web/.env
cp .env.example .env
```

Inicie o aplicativo:

```bash
npm run dev
```

O aplicativo web é executado em [http://localhost:5173](http://localhost:5173).

## Configurar o Supabase

O Roomie pode usar um projeto Supabase hospedado ou a stack local do Supabase.

Para o Supabase hospedado, crie um projeto no [painel do Supabase](https://supabase.com/dashboard), aplique as migrações, faça o deploy das Edge Functions necessárias e insira a URL do projeto e a chave anônima em `web/.env`.

Para o desenvolvimento local com Supabase:

```bash
npm run supabase:start
npm run supabase:reset
npm run functions:serve
```

Copie a URL da API local e a chave anon de `supabase status` para `web/.env`.

URLs locais úteis:

- Supabase API: `http://127.0.0.1:54321`
- Supabase Studio: `http://127.0.0.1:54323`
- App: `http://localhost:5173`

Mais detalhes: [docs.roomiekit.io](https://docs.roomiekit.io).

## Configurar Mídia

O Agora é o provedor de mídia padrão. Crie um projeto no Agora, habilite o App Certificate se estiver usando autenticação por token e, em seguida, configure:

```bash
# web/.env
VITE_AGORA_APP_ID=

# .env, used by Supabase Edge Functions
AGORA_APP_ID=
AGORA_APP_CERTIFICATE=
AGORA_TOKEN_TTL_SECONDS=3600
```

Faça o deploy da função principal de token ao usar um projeto Supabase hospedado:

```bash
npx supabase functions deploy agora-token
```

Configure os secrets da Edge Function:

```bash
npx supabase secrets set --env-file .env
```

O Roomie usa nomes de canais determinísticos para voz na sala, chamadas diretas, vídeo em sala pessoal e transmissão ao vivo no modo cinema. Consulte [docs.roomiekit.io](https://docs.roomiekit.io).

## Modular Architecture

O Roomie Kit é intencionalmente modular. A sala virtual é apenas um consumidor da stack de tempo real/mídia, não um requisito obrigatório.

| Módulo | Caminhos | Necessário Para |
| --- | --- | --- |
| Core app/auth | `web/src/pages`, `web/src/state`, `web/src/lib`, `supabase/migrations` | Login, perfis, salas, presença |
| Provedor de mídia | `web/src/media`, `supabase/functions/agora-token` | Voz, chat de vídeo, transmissão ao vivo |
| UI de streaming | `web/src/components/streaming`, `web/src/components/VideoChatOverlay.tsx` | Transmissões de cinema, vídeo em grupo, chamadas diretas |
| Espaços virtuais | `web/src/world`, `web/src/pages/Room.tsx`, `web/public/rooms` | Salas 3D com avatares |
| Avatares/assets | `web/src/avatars`, `web/public/avatars`, `web/public/furniture` | Salas de avatares e conteúdo inicial local |
| Wrappers mobile | `web/ios`, `web/android`, `web/capacitor.config.ts` | Builds de iOS e Android |
| Sistemas de produto opcionais | waitlist, invites, economy, gifts, push, payments, cron | Recursos de produto/negócios |
| Jogos | `web/src/games` | Xadrez, Snake, Match-3, arena Hex |

Os módulos de produto opcionais ficam desativados por padrão através de flags em `web/.env`:

```bash
VITE_ENABLE_WAITLIST=false
VITE_ENABLE_INVITES=false
VITE_ENABLE_ECONOMY=false
VITE_ENABLE_GIFTS=false
VITE_ENABLE_DAILY_REWARDS=false
VITE_ENABLE_PUSH=false
VITE_ENABLE_PAYMENTS=false
```

Mais detalhes: [docs.roomiekit.io](https://docs.roomiekit.io).

## Transmissão ao Vivo Sem Espaços Virtuais

Você pode usar o Roomie Kit como um starter de transmissão ao vivo/chat de vídeo sem as salas Babylon.js.

Mantenha:

- `web/src/media`
- `web/src/components/streaming`
- `web/src/components/VideoChatOverlay.tsx`
- `supabase/functions/agora-token`
- quaisquer tabelas de autenticação/perfil do Supabase desejadas para identidade

Depois ignore ou remova:

- `web/src/world`
- assets pesados de salas/mobília em `web/public`
- interface de movimentação e posicionamento na sala
- jogos e sistemas de produto opcionais

Fluxo mínimo do publicador:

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

Fluxo mínimo do espectador:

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

Isso significa que o Roomie pode viabilizar um cinema no estilo Twitch, um recurso plug-and-play de chat de vídeo, uma sala de webinar, uma transmissão ao vivo de criador ou um produto de chamadas em grupo privadas sem exigir que os usuários andem por um espaço 3D.

## Personalizar o Roomie Kit

O Roomie Kit inclui uma camada de personalização no estilo plug-in para identidade visual, cores do tema e substituições de assets.

Edite o arquivo de configuração único:

```text
web/roomie.config.json
```

Em seguida, execute:

```bash
npm --prefix web run assets:refresh
```

Coloque as substituições locais em `web/public/roomie-local`. Os arquivos nessa pasta têm prioridade automática, e todo o restante recorre a `VITE_ASSET_BASE_URL`:

```text
web/public/roomie-local/branding/logo.svg
web/public/roomie-local/branding/cards/lounge.png
web/public/roomie-local/avatars/body3.glb
web/public/roomie-local/avatars/thumbnails/thumb_outfit_male_1.png
web/public/roomie-local/rooms/lounge6.glb
web/public/roomie-local/sfx/pop.mp3
```

Os templates de tema integrados são `roomie-neon`, `stream-dark`, `startup-blue`, `creator-pink` e `minimal-dark`. Consulte [docs.roomiekit.io](https://docs.roomiekit.io) para ver o mapa completo de pastas, regras de nomenclatura e notas sobre o Git LFS.

## Assets

Os assets iniciais estão empacotados localmente em `web/public` e são servidos com:

```bash
VITE_ASSET_BASE_URL=/
```

Para produção, você pode manter o pacote de assets no Git LFS, mover os assets para uma CDN/bucket R2 com a mesma estrutura de pastas ou publicar um arquivo de release de assets. Consulte [docs.roomiekit.io](https://docs.roomiekit.io).

O código pertencente ao Roomie e os assets iniciais empacotados são lançados sob a Licença MIT, a menos que indicado de outra forma. Consulte [ASSET_LICENSES.md](ASSET_LICENSES.md) e [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).

## Mobile

Faça o build e copie os assets web para as shells nativas:

```bash
npm --prefix web run build
npm --prefix web run cap:copy
```

Abra os projetos nativos:

```bash
npm --prefix web run cap:ios
npm --prefix web run cap:android
```

Antes do lançamento, faça um breve smoke test em dispositivos para solicitações de câmera/microfone, áudio na sala, transmissão ao vivo, chamadas diretas e recuperação em segundo plano/primeiro plano. Consulte [docs.roomiekit.io](https://docs.roomiekit.io).

## Comandos Úteis

```bash
npm run dev                 # Start Vite dev server
npm run typecheck           # TypeScript check
npm run lint                # ESLint
npm run build               # Production web build
npm run release:verify      # Hygiene + secret scan + typecheck + lint + build
npm --prefix web run cap:copy
```

## Documentação

A documentação completa está disponível em [docs.roomiekit.io](https://docs.roomiekit.io). O código-fonte do GitBook reside no repositório separado [`roomie-kit-docs`](https://github.com/davidkc0/roomie-kit-docs), para que este starter permaneça focado no código do aplicativo.

Documentação externa:

- [Desenvolvimento local com Supabase](https://supabase.com/docs/guides/local-development)
- [Edge Functions do Supabase](https://supabase.com/docs/guides/functions)
- [Documentação de chamadas de vídeo da Agora](https://docs.agora.io/en/video-calling/overview/product-overview)
- [Fluxo de trabalho de autenticação por token da Agora](https://docs.agora.io/en/video-calling/get-started/authentication-workflow)
- [Documentação do Capacitor](https://capacitorjs.com/docs)
- [Documentação do Babylon.js](https://doc.babylonjs.com/)
- [Documentação do Vite](https://vite.dev/guide/)

## Checklist de Lançamento

- Execute `npm run release:verify`.
- Confirme que `git lfs ls-files` inclui assets empacotados de GLB, imagem, áudio, Rive, MediaPipe e WASM.
- Confirme que não há `.env`, `.temp`, `.pnpm-store`, `web/dist`, Pods, `.DS_Store` ou assets web copiados do Capacitor no Git.
- Rotacione quaisquer credenciais que tenham constado em algum histórico de código privado.
- Verifique o manifesto de licença de assets locais e os avisos de terceiros.
- Faça o smoke test de mídia em dois navegadores e o comportamento nativo de câmera/microfone antes de criar a tag.

## Licença

MIT. Consulte [LICENSE](LICENSE).
