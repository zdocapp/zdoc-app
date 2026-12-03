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

Roomie Kit — это стартовый шаблон под лицензией MIT для создания социальных виртуальных пространств, комнат для прямых трансляций, чатов с аватарами и видеосвязи в реальном времени. В его состав входят приложение на базе Vite/React, бэкенд на Supabase, медиаслой Agora, виртуальные комнаты на Babylon.js, мобильные оболочки Capacitor и локальный набор начальных ассетов.

Используйте его как полноценное приложение с виртуальными комнатами или извлеките медиаслой и используйте Roomie в качестве основы для прямых трансляций и видеочата без 3D-пространств.

## Что можно создать

- Виртуальные комнаты на базе аватаров с присутствием в реальном времени, перемещением, мебелью, профилями и играми.
- Голосовые комнаты, видео на аватарах с экранами вместо голов (TV-head), групповые видеозвонки в персональных комнатах, прямые звонки 1:1 и трансляции в режиме кинотеатра.
- Отдельное приложение для прямых трансляций или видеочата на основе того же слоя `MediaProvider`, аутентификации Supabase и функции токенов Agora.
- Приложения для iOS и Android с помощью Capacitor.
- Дополнительные продуктовые системы, такие как список ожидания, инвайты, экономика, подарки, ежедневные награды, push-уведомления и платежи.

## Стек технологий

- [React](https://react.dev/) + [Vite](https://vite.dev/guide/)
- [Supabase](https://supabase.com/docs) для аутентификации, Postgres, данных в реальном времени, миграций и Edge Functions
- [Agora RTC](https://docs.agora.io/en/video-calling/overview/product-overview) для голосовых, видео- и стриминговых каналов
- [Babylon.js](https://doc.babylonjs.com/) для 3D-комнат
- [Capacitor](https://capacitorjs.com/docs) для нативных оболочек iOS/Android
- [Git LFS](https://git-lfs.com/) для встроенных GLB/графических/аудио/WASM-ассетов

## Структура репозитория

```text
.
  web/                         Vite React app
  web/src/media/               Provider-based voice/video/livestream layer
  web/src/components/streaming Theater and personal-room streaming UI
  web/src/world/               Babylon.js room and avatar rendering
  web/public/                  Local starter assets served by Vite
  supabase/                    Migrations, config, and Edge Functions
```

## Быстрый старт

Клонируйте репозиторий с включенным Git LFS, чтобы встроенные начальные ассеты загрузились корректно:

```bash
git lfs install
git clone <your-roomie-kit-repo-url>
cd roomie-kit
git lfs pull
```

Установите зависимости:

```bash
npm install
npm --prefix web install
```

Создайте файлы конфигурации окружения:

```bash
cp web/.env.example web/.env
cp .env.example .env
```

Запустите приложение:

```bash
npm run dev
```

Веб-приложение запускается по адресу [http://localhost:5173](http://localhost:5173).

## Настройка Supabase

Roomie может использовать как облачный проект Supabase, так и локальный стек Supabase.

Для облачного Supabase создайте проект в [панели управления Supabase](https://supabase.com/dashboard), примените миграции, разверните необходимые Edge Functions и укажите URL проекта и анонимный ключ (anon key) в `web/.env`.

Для локальной разработки с Supabase:

```bash
npm run supabase:start
npm run supabase:reset
npm run functions:serve
```

Скопируйте локальный URL API и анонимный ключ из команды `supabase status` в `web/.env`.

Полезные локальные URL:

- Supabase API: `http://127.0.0.1:54321`
- Supabase Studio: `http://127.0.0.1:54323`
- Приложение: `http://localhost:5173`

Подробнее: [docs.roomiekit.io](https://docs.roomiekit.io).

## Настройка медиа

Agora является медиа-провайдером по умолчанию. Создайте проект в Agora, включите App Certificate, если вы используете аутентификацию по токенам, затем задайте:

```bash
# web/.env
VITE_AGORA_APP_ID=

# .env, used by Supabase Edge Functions
AGORA_APP_ID=
AGORA_APP_CERTIFICATE=
AGORA_TOKEN_TTL_SECONDS=3600
```

Разверните основную функцию генерации токенов при использовании облачного проекта Supabase:

```bash
npx supabase functions deploy agora-token
```

Установите секреты для Edge Functions:

```bash
npx supabase secrets set --env-file .env
```

Roomie использует детерминированные имена каналов для голосовой связи в комнатах, прямых звонков, видео в персональных комнатах и трансляций в кинотеатре. См. [docs.roomiekit.io](https://docs.roomiekit.io).

## Модульная архитектура

Roomie Kit намеренно сделан модульным. Виртуальная комната — это лишь один из потребителей стека реального времени и медиа, а не строгое требование.

| Модуль | Пути | Требуется для |
| --- | --- | --- |
| Основное приложение/аутентификация | `web/src/pages`, `web/src/state`, `web/src/lib`, `supabase/migrations` | Входа, профилей, комнат, присутствия |
| Медиа-провайдер | `web/src/media`, `supabase/functions/agora-token` | Голосовой связи, видеочата, прямых трансляций |
| Пользовательский интерфейс стриминга | `web/src/components/streaming`, `web/src/components/VideoChatOverlay.tsx` | Трансляций в кинотеатре, группового видео, прямых звонков |
| Виртуальные пространства | `web/src/world`, `web/src/pages/Room.tsx`, `web/public/rooms` | 3D-комнат с аватарами |
| Аватары/ассеты | `web/src/avatars`, `web/public/avatars`, `web/public/furniture` | Комнат с аватарами и локального начального контента |
| Мобильные оболочки | `web/ios`, `web/android`, `web/capacitor.config.ts` | Сборок под iOS и Android |
| Дополнительные продуктовые системы | waitlist, invites, economy, gifts, push, payments, cron | Продуктовых/бизнес-функций |
| Игры | `web/src/games` | Шахмат, Змейки, «три в ряд», Hex arena |

Дополнительные продуктовые модули отключены по умолчанию с помощью флагов в `web/.env`:

```bash
VITE_ENABLE_WAITLIST=false
VITE_ENABLE_INVITES=false
VITE_ENABLE_ECONOMY=false
VITE_ENABLE_GIFTS=false
VITE_ENABLE_DAILY_REWARDS=false
VITE_ENABLE_PUSH=false
VITE_ENABLE_PAYMENTS=false
```

Подробнее: [docs.roomiekit.io](https://docs.roomiekit.io).

## Прямые трансляции без виртуальных пространств

Вы можете использовать Roomie Kit в качестве стартового шаблона для прямых трансляций и видеочата без комнат Babylon.js.

Оставьте:

- `web/src/media`
- `web/src/components/streaming`
- `web/src/components/VideoChatOverlay.tsx`
- `supabase/functions/agora-token`
- любые таблицы аутентификации/профилей Supabase, которые нужны вам для идентификации

Затем проигнорируйте или удалите:

- `web/src/world`
- объемные ассеты комнат/мебели в `web/public`
- интерфейс перемещения и размещения мебели в комнатах
- игры и дополнительные продуктовые системы

Минимальный процесс для ведущего (publisher):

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

Минимальный процесс для зрителя (viewer):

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

Это означает, что Roomie может служить основой для кинотеатра в стиле Twitch, встроенного видеочата, вебинарной комнаты, авторского стрима или сервиса приватных групповых звонков, не требуя от пользователей перемещения по 3D-пространству.

## Кастомизация Roomie Kit

Roomie Kit включает подключаемый слой кастомизации для брендинга, цветовых схем и переопределения ассетов.

Отредактируйте единственный файл конфигурации:

```text
web/roomie.config.json
```

Затем выполните:

```bash
npm --prefix web run assets:refresh
```

Поместите локальные переопределения в `web/public/roomie-local`. Файлы в этой папке автоматически имеют приоритет, а для всего остального используется резервный путь `VITE_ASSET_BASE_URL`:

```text
web/public/roomie-local/branding/logo.svg
web/public/roomie-local/branding/cards/lounge.png
web/public/roomie-local/avatars/body3.glb
web/public/roomie-local/avatars/thumbnails/thumb_outfit_male_1.png
web/public/roomie-local/rooms/lounge6.glb
web/public/roomie-local/sfx/pop.mp3
```

Встроенные шаблоны тем: `roomie-neon`, `stream-dark`, `startup-blue`, `creator-pink` и `minimal-dark`. Полную карту папок, правила именования и примечания по Git LFS см. на [docs.roomiekit.io](https://docs.roomiekit.io).

## Ассеты

Начальные ассеты поставляются локально в директории `web/public` и обслуживаются через:

```bash
VITE_ASSET_BASE_URL=/
```

Для продакшена вы можете сохранить набор ассетов в Git LFS, переместить ассеты в CDN или бакет R2 с той же структурой папок либо опубликовать архив ассетов релиза. См. [docs.roomiekit.io](https://docs.roomiekit.io).

Собственный код Roomie и встроенные начальные ассеты выпускаются под лицензией MIT, если не указано иное. См. [ASSET_LICENSES.md](ASSET_LICENSES.md) и [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).

## Мобильные приложения

Соберите и скопируйте веб-ассеты в нативные оболочки:

```bash
npm --prefix web run build
npm --prefix web run cap:copy
```

Откройте нативные проекты:

```bash
npm --prefix web run cap:ios
npm --prefix web run cap:android
```

Перед релизом проведите быстрое тестирование (smoke test) на устройстве: проверьте запросы разрешений для камеры/микрофона, голосовую связь в комнатах, прямые трансляции, прямые звонки и восстановление при переходе между фоновым и активным режимами. См. [docs.roomiekit.io](https://docs.roomiekit.io).

## Полезные команды

```bash
npm run dev                 # Start Vite dev server
npm run typecheck           # TypeScript check
npm run lint                # ESLint
npm run build               # Production web build
npm run release:verify      # Hygiene + secret scan + typecheck + lint + build
npm --prefix web run cap:copy
```

## Документация

Полная документация доступна на [docs.roomiekit.io](https://docs.roomiekit.io). Исходные материалы GitBook размещены в отдельном репозитории [`roomie-kit-docs`](https://github.com/davidkc0/roomie-kit-docs), чтобы этот стартовый шаблон оставался сфокусированным на коде приложения.

Внешняя документация:

- [Supabase local development](https://supabase.com/docs/guides/local-development)
- [Supabase Edge Functions](https://supabase.com/docs/guides/functions)
- [Agora video calling docs](https://docs.agora.io/en/video-calling/overview/product-overview)
- [Agora token authentication workflow](https://docs.agora.io/en/video-calling/get-started/authentication-workflow)
- [Capacitor docs](https://capacitorjs.com/docs)
- [Babylon.js docs](https://doc.babylonjs.com/)
- [Vite docs](https://vite.dev/guide/)

## Чек-лист перед релизом

- Запустите `npm run release:verify`.
- Убедитесь, что `git lfs ls-files` включает встроенные ассеты GLB, изображений, аудио, Rive, MediaPipe и WASM.
- Убедитесь, что в Git отсутствуют `.env`, `.temp`, `.pnpm-store`, `web/dist`, Pods, `.DS_Store` или скопированные веб-ассеты Capacitor.
- Смените (rotate) любые учетные данные, которые когда-либо присутствовали в приватной истории исходного кода.
- Проверьте локальный манифест лицензий ассетов и уведомления сторонних разработчиков.
- Проведите дымовое тестирование (smoke test) медиа в двух браузерах и поведения нативной камеры/микрофона перед установкой тега релиза.

## Лицензия

MIT. См. [LICENSE](LICENSE).
