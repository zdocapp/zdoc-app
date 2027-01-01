[![Lusor: агенты для мобильных устройств. Реальные облачные iPhone и Android. Открытый исходный код.](.github/assets/lusor-readme-header.png)](https://youtu.be/lK5igqFrYGY)

<p align="center">
  <a href="https://trendshift.io/repositories/401314?utm_source=repository-badge&amp;utm_medium=badge&amp;utm_campaign=badge-repository-401314" target="_blank" rel="noopener noreferrer"><img src="https://trendshift.io/api/badge/repositories/401314" alt="lusor-ai/lusor | Trendshift" width="250" height="55"/></a>
</p>

<p align="center">
  <a href="https://youtu.be/lK5igqFrYGY"><strong>Смотреть видео о продукте</strong></a>
</p>

<p align="center">
  <a href="https://docs.lusor.ai"><img src="https://badgen.net/badge/docs/docs.lusor.ai/111111" alt="Docs"></a>
  <a href="https://www.npmjs.com/package/@lusor/sdk"><img src="https://badgen.net/npm/v/@lusor/sdk?color=111111&label=%40lusor%2Fsdk" alt="@lusor/sdk on npm"></a>
  <a href="https://www.npmjs.com/package/lusor-ai"><img src="https://badgen.net/npm/v/lusor-ai?color=111111&label=lusor-ai" alt="lusor-ai on npm"></a>
  <a href="NOTICE"><img src="https://badgen.net/badge/license/MIT/111111" alt="MIT license"></a>
  <a href="https://github.com/lusor-ai/lusor"><img src="https://badgen.net/github/stars/lusor-ai/lusor?color=111111&label=stars" alt="GitHub stars"></a>
</p>

<p align="center">
  <a href="https://x.com/lusor_ai"><img src="https://img.shields.io/badge/Follow%20on%20X-000000?style=for-the-badge&logo=x&logoColor=white" alt="Follow on X"></a>
  <a href="https://discord.gg/9tET4gQPV4"><img src="https://img.shields.io/badge/Join%20the%20Discord-5865F2?style=for-the-badge&logo=discord&logoColor=white" alt="Join the Discord"></a>
</p>

<!-- Keep these links. Translations will automatically update with the README. -->
[Deutsch](https://zdoc.app/de/lusor-ai/lusor) | 
[English](https://zdoc.app/en/lusor-ai/lusor) | 
[Español](https://zdoc.app/es/lusor-ai/lusor) | 
[Français](https://zdoc.app/fr/lusor-ai/lusor) | 
[日本語](https://zdoc.app/ja/lusor-ai/lusor) | 
[한국어](README.ko.md) | 
[Português](https://zdoc.app/pt/lusor-ai/lusor) | 
[Русский](https://zdoc.app/ru/lusor-ai/lusor) | 
[简体中文](README.zh-CN.md)

**Управляйте реальными приложениями на iPhone и Android из Claude, ChatGPT, Cursor, Codex, Grok, Hermes или Pi, либо из кода с помощью `@lusor/sdk` и `npx lusor-ai`.** Симуляторы тестируют приложения, которые вы собираете сами. Lusor работает с реальными приложениями, которыми люди пользуются каждый день. iOS-симуляторы запускают только самостоятельно скомпилированные приложения без установки из App Store и без авторизованных пользовательских сессий; Lusor извлекает данные, обходит экраны и взаимодействует с реальными приложениями iOS и Android на вашем собственном телефоне или на облачном Lusor Phone. Запускайте детерминированные скрипты `phone.*`, когда сценарий известен, переключайтесь на ИИ-агента при изменении экранов или подключайте Playwright к Chrome на Android через CDP.

| С чего начать | Команда или URL |
| --- | --- |
| Локальный CLI | `npx lusor-ai` |
| Удалённый MCP | `https://mcp.lusor.ai/mcp` |
| Kits и App Skills | `npx skills add lusor-ai/lusor` |

- **Локальный CLI для Android.** Запускайте `npx lusor-ai` по Wi-Fi (`adb connect` или беспроводная отладка), USB `adb` или на Android Emulator — без Mac и без аккаунта Lusor.
- **Локальный CLI для iPhone.** Для локального запуска `npx lusor-ai` на iPhone нужен Mac с Xcode, запускающий раннер Lusor WebDriverAgent через изолированный туннель (`--wda-url`), USB `iproxy` или iOS Simulator.
- **Подключение личного iPhone на iOS 27.** Бета-приложение TestFlight подключает iPhone по Wi-Fi без компьютера и требует аккаунт Lusor. На iOS 17–26 подключение выполняется через Lusor for Mac.
- **Lusor Cloud Phones.** Облачные Android-смартфоны ($40/месяц за устройство) не требуют локального оборудования, но требуют аккаунт и тариф Lusor.
- **Lusor Earn (лист ожидания пилота).** Подайте заявку на [lusor.ai/earn](https://lusor.ai/earn), если хотите разместить свободные телефоны или мобильные стойки в пилотной программе. Локальные инструменты CLI никогда не регистрируют телефон.
- **Запись видео только по запросу.** Локальный CLI записывает видео только при передаче `--record` и сохраняет `recording.mp4` и `steps.json` локально на вашей машине.
- **Бенчмарк AndroidWorld.** Продакшен-сборка Lusor от 9 ноября 2026 года набрала 116/116 в AndroidWorld по оценщику Mobilerun и 114/116 по оригинальному оценщику Google, с медианой 48,2 с на задачу и общей стоимостью моделей $2,95. См. [результаты AndroidWorld](https://lusor.ai/benchmarks/androidworld). Open-source CLI и локальный раннер из этого репозитория в бенчмарке не оценивались.

[Документация](https://docs.lusor.ai) · [llms.txt](https://docs.lusor.ai/llms.txt) · [Earn](https://lusor.ai/earn) · [Сравнение Lusor с аналогами](#how-lusor-compares)

Поставьте репозиторию звезду, чтобы следить за новыми релизами.

## Настройка с помощью ИИ-агента (1 промпт)

Вставьте этот промпт в Claude Code, Codex, Cursor, ChatGPT, Grok, Hermes, OpenCode или Pi:

```text
Set up Lusor for my iPhone or Android. Read https://lusor.ai/agent-onboarding/SKILL.md, help me connect my phone locally or through Lusor MCP, then verify the connection by reading one screen in Settings. Ask before changing configuration or spending credits.
```

Полное руководство: [onboarding.md](onboarding.md) · [lusor.ai/agent-onboarding/SKILL.md](https://lusor.ai/agent-onboarding/SKILL.md)

## Построен на Pi

Lusor работает на базе среды выполнения кодинг-агента [Pi](https://pi.dev) (`@earendil-works/pi-coding-agent`). Единое узкое ядро `InteractEngine` связывает кодинг-агентов, `@lusor/sdk` и `npx lusor-ai` с детерминированными скриптами `phone.*`, поколенческими ссылками снимков `{ ref, seq }` и нативными драйверами для Android и iPhone. Подробнее об архитектуре читайте в статье [lusor.ai/blog/built-on-pi](https://lusor.ai/blog/built-on-pi).

```text
Coding agent / @lusor/sdk / npx lusor-ai
  -> Pi agent loop + InteractEngine narrow waist
  -> phone.* code + generational { ref, seq } snapshot refs
  -> Android driver (Wi-Fi, USB, Emulator) | iPhone driver (tunnel WDA, USB, Simulator)
  -> Or Lusor Cloud (hosted Android/iPhone, Vault, SMS/Mail, Lusor Internet)
```

## Быстрый старт на собственном телефоне (без регистрации)

Запускайте Lusor локально на реальном телефоне без аккаунта Lusor. Локальное управление работает на Android по Wi-Fi (`adb connect` и беспроводная отладка), USB `adb` и Android Emulators, а на iPhone — через WebDriverAgent в изолированном туннеле (`--wda-url`, например зашифрованный туннель CoreDevice или SSH loopback-проброс), USB `iproxy` и iOS Simulators.

```bash
# 1. List connected Android phones and iPhone WDA runners
npx lusor-ai devices

# 2. Read an app screen as Markdown (no model key required)
npx lusor-ai scrape app://settings --formats markdown

# 3. Inspect a screen with generational { ref, seq } snapshot refs, then tap a ref
ID=$(npx lusor-ai interact app://settings --direct '[{"type":"state"}]' | jq -r .id)
npx lusor-ai interact --id "$ID" --direct '{"type":"tap","ref":"e2","seq":1}' --formats markdown
npx lusor-ai interact --id "$ID" --stop
```

Пример вывода `npx lusor-ai devices`:

```json
[
  {
    "serial": "emulator-5554",
    "state": "device",
    "model": "sdk_gphone64_arm64",
    "product": "sdk_gphone64_arm64",
    "device": "emu64a"
  }
]
```

Пример вывода `npx lusor-ai scrape app://settings --formats markdown`:

```json
{
  "status": "completed",
  "markdown": "# Settings\n- **Network & internet**: Mobile, Wi-Fi, hotspot\n- **Connected devices**: Bluetooth, pairing\n- **Apps**: Assistant, recent apps, default apps\n- **Battery**: 100%\n- **Display & touch**: Dark theme, font size, brightness",
  "metadata": {
    "url": "app://settings",
    "sourceURL": "app://settings",
    "title": "Settings",
    "app": "com.android.settings",
    "screensRead": 2,
    "reachedEnd": true,
    "durationMs": 4120
  },
  "error": null
}
```

### Подключите Lusor к вашему кодинг-агенту

Установите все Lusor Kits и App Skills в ваш кодинг-агент одной командой:

```bash
npx skills add lusor-ai/lusor
```

Подключайте телефоны к ИИ-приложениям через MCP-сервер Lusor по адресу `https://mcp.lusor.ai/mcp` (вход выполняется через аккаунт Lusor, поэтому ИИ-приложение никогда не видит API-ключ), или установите MIT-расширение для Pi `@lusor/pi-phone-use` из [`packages/pi`](packages/pi).

| Приложение | Подключение Lusor |
| --- | --- |
| [Claude Code](https://docs.lusor.ai/connect/claude) | `claude mcp add --transport http lusor https://mcp.lusor.ai/mcp` |
| [Codex](https://docs.lusor.ai/connect/codex) | `codex mcp add lusor --url https://mcp.lusor.ai/mcp`, затем `codex mcp login lusor` |
| [Pi](https://docs.lusor.ai/connect/pi) | `pi mcp add lusor --url https://mcp.lusor.ai/mcp`, затем `pi mcp login lusor` (или `@lusor/pi-phone-use`) |
| [Hermes](https://docs.lusor.ai/connect/hermes) | `hermes mcp add --url https://mcp.lusor.ai/mcp --auth oauth lusor` |
| [Cursor](https://docs.lusor.ai/connect/cursor) | [Добавить Lusor в Cursor](cursor://anysphere.cursor-deeplink/mcp/install?name=lusor&config=eyJ1cmwiOiJodHRwczovL21jcC5sdXNvci5haS9tY3AifQ==) |
| [Claude](https://docs.lusor.ai/connect/claude), [ChatGPT](https://docs.lusor.ai/connect/chatgpt), [Grok](https://docs.lusor.ai/connect/grok) | Добавьте пользовательский коннектор с `https://mcp.lusor.ai/mcp` |

Если кодинг-агент читает документацию напрямую, укажите ему [docs.lusor.ai/llms.txt](https://docs.lusor.ai/llms.txt) и [Документацию для ИИ-агентов](https://docs.lusor.ai/connect/for-agents).

---

## Lusor Kits и App Skills

Этот репозиторий разделяет знания по мобильной автоматизации на два слоя под лицензией MIT:

- **App Skills ([`skills/`](skills)).** Компактные руководства по навигации для конкретных приложений, объясняющие агенту, где находятся элементы управления, какие шаги работают и каких ловушек избегать.
- **Lusor Kits ([`kits/`](kits)).** Запускаемые ориентированные на результат задачи, объединяющие детерминированные скрипты `phone.*`, резервный переход к агенту Pi при изменении экранов, объявленные возможности и точки паузы, JSON Schema (`output.schema.json`) и проверенный вывод с реального телефона (`sample-output.json`).

### Доступные Kits

| Kit | Возможности | Точка паузы | Что возвращает |
| --- | --- | --- | --- |
| [`mobile-qa-checkout`](kits/mobile-qa-checkout) | `read`, `act` | Останавливается на экране Checkout Overview до нажатия Finish, если явно не указано иное | Позиции заказа, сумма товаров, налог, итог заказа, `finishVisible` и `finishTapped` |
| [`amazon-price-compare`](kits/amazon-price-compare) | `read` | Только чтение; никогда не добавляет в корзину и не оформляет заказы без явного указания | Цена Buy Box, розничная цена, рейтинг, число отзывов и отсортированные предложения New/Used |
| [`airbnb-stay-finder`](kits/airbnb-stay-finder) | `read` | Только чтение; никогда не бронирует и не пишет хозяевам без явного указания | Отсортированные варианты жилья в пределах лимита за ночь с отображаемой полной стоимостью и ценой за ночь |
| [`tiktok-video-research`](kits/tiktok-video-research) | `read` | Только чтение; никогда не ставит лайки, не комментирует и не подписывается без явного указания | Имя автора, описание, показатели вовлечённости, признак спонсорского контента и структурированные выводы |
| [`social-trend-to-mobile-action`](kits/social-trend-to-mobile-action) | `read`, `act` | Просмотр профиля только для чтения; никогда не подписывается, не ставит лайки, не комментирует и не отправляет личные сообщения без явного указания | Ранжированный поиск видео через `/v1/search`, выбор ведущего автора и нативные данные канала/профиля (`writeActionExecuted: false`) |
| [`authenticated-purchase`](kits/authenticated-purchase) | `read`, `act`, `transact` | Контрольная точка подтверждения человеком (`awaiting_human`) по промпту перед оформлением заказа с проверкой `MAX_TOTAL_USD` раннером до отправки `approve`; секреты Vault никогда не попадают в модель | Сводка чека, цена товара, налог, итог, статус подтверждения и ссылка на запись |

### Поэтапное выполнение с `@lusor/sdk` 2.1.0

Начинайте быстро с детерминированного кода `phone.*` и поколенческих ссылок снимков `{ ref, seq }`. Если экран меняется посреди шага, `StaleRefError` останавливает устаревшее нажатие, чтобы скрипт мог заново прочитать `phone.snapshot()`. Если разметка изменилась сильнее, чем предусмотрено скриптом, передайте активную сессию напрямую агенту Pi по тому же идентификатору задачи.

```ts
import Lusor from "@lusor/sdk";

const lusor = new Lusor({ apiKey: process.env.LUSOR_API_KEY! });

const checkoutSchema = {
  type: "object",
  properties: {
    status: { type: "string" },
    itemTotalUsd: { type: "number" },
    taxUsd: { type: "number" },
    totalUsd: { type: "number" },
    finishVisible: { type: "boolean" },
    finishTapped: { type: "boolean" },
  },
  required: ["status", "itemTotalUsd", "taxUsd", "totalUsd", "finishVisible", "finishTapped"],
};

const code = `
  const labelOf = (el) => String(el.text || el.desc || "");
  async function tapRef(pattern) {
    const snap = await phone.snapshot();
    const target = snap.elements.find((el) => pattern.test(labelOf(el)));
    if (!target?.ref) throw new Error("Missing element: " + pattern);
    try {
      await phone.tap({ ref: target.ref, seq: snap.seq });
    } catch (err) {
      if (!String(err?.message ?? "").startsWith("StaleRefError:")) throw err;
      const fresh = await phone.snapshot();
      const updated = fresh.elements.find((el) => pattern.test(labelOf(el)));
      if (!updated?.ref) throw err;
      await phone.tap({ ref: updated.ref, seq: fresh.seq });
    }
  }
  await tapRef(/add to cart/i);
  await tapRef(/cart/i);
  await tapRef(/checkout/i);
  const overview = await phone.snapshot();
  const finishVisible = overview.elements.some((el) => /finish/i.test(labelOf(el)));
  return JSON.stringify({ status: finishVisible ? "passed_to_overview" : "failed", finishVisible, finishTapped: false });
`;

const turn = await lusor.interact("app://com.swaglabsmobileapp", {
  freshLaunch: true,
  code,
  formats: ["markdown"],
});

try {
  let scriptResult: { status?: string } | null = null;
  if (typeof turn.output === "string") {
    try {
      scriptResult = JSON.parse(turn.output) as { status?: string };
    } catch {
      scriptResult = null;
    }
  }

  if (!turn.success || turn.status !== "completed" || scriptResult?.status !== "passed_to_overview") {
    const fallback = await lusor.interact(turn.id, {
      prompt: "Continue to Checkout Overview, read item totals and tax, and stop before tapping Finish.",
      formats: [{ type: "json", schema: checkoutSchema }],
    });
    console.log(fallback.data?.json);
  } else {
    console.log(scriptResult);
  }
} finally {
  await lusor.stopInteraction(turn.id).catch(() => undefined);
}
```

Проверенный вывод полного раннера Kit [`mobile-qa-checkout`](kits/mobile-qa-checkout), который заполняет данные оформления заказа Swag Labs перед переходом на экран Overview, в [`kits/mobile-qa-checkout/sample-output.json`](kits/mobile-qa-checkout/sample-output.json):

```json
{
  "status": "passed_to_overview",
  "app": "com.swaglabsmobileapp",
  "items": [
    {
      "name": "Sauce Labs Backpack",
      "unitPriceUsd": 29.99,
      "quantity": 1
    },
    {
      "name": "Sauce Labs Bike Light",
      "unitPriceUsd": 9.99,
      "quantity": 1
    }
  ],
  "itemTotalUsd": 39.98,
  "taxUsd": 3.2,
  "totalUsd": 43.18,
  "finishVisible": true,
  "finishTapped": false,
  "fallbackUsed": false
}
```

---

## Ещё демонстрации на реальных телефонах

В этих смонтированных роликах с iPhone обезличенные фрагменты шагов исходных запусков сопровождаются отдельными примерами вывода Kits. При локальном запуске с `--record` трассировка действий сохраняется в `steps.json` рядом с `recording.mp4`.

### Поиск по маркетингу стартапов в TikTok

Lusor ищет в TikTok советы по маркетингу для стартапов и просматривает видео.

https://github.com/user-attachments/assets/9ab62e8a-730e-4e4d-b339-a67a0677f424

[Раннер Kit](kits/tiktok-video-research/run.ts) · [Пример вывода Kit](kits/tiktok-video-research/sample-output.json) · [Обезличенные шаги запуска](kits/tiktok-video-research/sample-steps.json)

### Поиск жилья на Airbnb в Алфаме, Лиссабон

Lusor ищет жильё на Airbnb в районе Алфама (Лиссабон) с лимитом $180 за ночь на скорости 4x. Отдельный пример Kit использует лимит $120.

https://github.com/user-attachments/assets/d912aba7-9e8c-4021-989f-c1b9d491700b

[Раннер Kit](kits/airbnb-stay-finder/run.ts) · [Пример вывода Kit](kits/airbnb-stay-finder/sample-output.json) · [Обезличенные шаги запуска](kits/airbnb-stay-finder/sample-steps.json)

---

## Почему Lusor

- **116/116 в AndroidWorld.** Бенчмарк Google Research из 116 задач в 20 Android-приложениях, проверенный на форке оценщика от Mobilerun. Этот результат получен на продакшен-сборке Lusor от 9 ноября 2026 года; open-source CLI и локальный раннер из этого репозитория в бенчмарке не оценивались. [Результаты](https://lusor.ai/benchmarks/androidworld)
- **Медиана 48,2 с на задачу, общая стоимость моделей $2,95 за все 116 задач.** Измеренная стоимость моделей за весь продакшен-прогон 9 ноября 2026 года, включая вспомогательные проверки.
- **Кэширование промптов, дружественное к префиксам.** Вытеснение контекста фиксированными блоками сохраняет в полном виде 2 последних чтения UI и последний скриншот, а более старые блоки (по 8 чтений UI или 2 скриншота за раз) сжимает в короткие текстовые дайджесты, чтобы кэши промптов модели оставались тёплыми на протяжении длинных запусков.
- **Передача управления человеку и изоляция секретов Vault.** Агенты корректно ставят паузу через `request_human` для неоднозначных решений и `request_secret` для паролей или кодов 2FA. В сессиях Lusor Cloud сохранённые `secrets` из Lusor Vault и 1Password вводятся прямо в поля телефона через `type_secret`, не попадая в контекст модели.
- **Нулевая локальная телеметрия.** `npx lusor-ai` и `@lusor/local` поставляются без SDK аналитики, маячков использования и фоновых обращений домой. Локальные запуски задач общаются только с подключённым телефоном и вашим собственным провайдером моделей; прочие внешние сетевые вызовы происходят только при явной установке skills или включении `--cloud`.
- **Ваш телефон или облачный телефон.** Запускайте на собственном Android или iPhone либо выделяйте облачные Lusor Phones.
- **Детерминированные скрипты плюс резервный агент.** Используйте шаги кода `phone.*` с поколенческими ссылками `{ ref, seq }`, когда экраны предсказуемы, и передавайте управление агенту Pi, когда приложение отклоняется от сценария.
- **Семь ИИ-приложений, одна настройка.** Подключайте Claude, ChatGPT, Cursor, Codex, Grok, Hermes или Pi по MCP или устанавливайте Kits и App Skills командой `npx skills add lusor-ai/lusor`.

---

## Сравнение Lusor с аналогами

| Фреймворк | Нативное дерево Android + iOS (без привязки к Mirroring) | Агент Pi + скрипты `phone.*` + `{ ref, seq }` | Структурированный скрапинг приложений (`scrape`/`crawl`/`map`) и видео | Цикл с кэшем промптов, `request_human` и Vault | Нулевая локальная телеметрия | Облачные телефоны на реальных устройствах + прокси/SMS/Mail |
| --- | --- | --- | --- | --- | --- | --- |
| **Lusor** | ✓ Нативные деревья UI Android (`adb` по Wi-Fi, USB, Emulator) и iOS (WDA-туннель, USB, Simulator), плюс подключение iPhone по Wi-Fi на iOS 27. | ✓ Рантайм Pi + `codemode`, плоские скрипты `phone.*` и поколенческие ссылки `{ ref, seq }` (`StaleRefError`) на Android и iOS. | ✓ Локальные `scrape`, `crawl` и `--formats video` (ReplayKit H.264 + звук приложения на iOS; клипы на Android). Cloud добавляет `map` и `search()` по видео. | ✓ Вытеснение контекста фиксированными блоками для кэша промптов, паузы `request_human` / `request_secret` и изоляция `type_secret` через Cloud Vault / 1Password. | ✓ Нет SDK аналитики и маячков домой в `npx lusor-ai` или `@lusor/local`. | ✓ Облачные парки Android и iPhone, гео/ротируемые/статические IP и BYOP SOCKS5, реальные SMS-номера США и Agent Mail. |
| **`phone-harness`** | Частично. Android через `adb`; локальный iPhone полагается на iPhone Mirroring в macOS или экспериментальный AirPlay/Bluetooth BetterMirroring с OCR/скриншотами. | ✗ Python CLI-помощник (`screenshot()`, `tap()`, `find_text()`), управляемый внешними агентами; нет агентного рантайма и поколенческих ссылок `{ ref, seq }`. | ✗ Только захват экрана и чтение через OCR/зрение; нет `scrape`, `crawl`, `map` или извлечения видео/аудио. | ✗ Нет цикла вытеснения для кэша промптов, протокола пауз `request_human` / `request_secret` и изолированного Vault учётных данных. | ✗ Продуктовая аналитика CLI включена по умолчанию с возможностью отказа (`DO_NOT_TRACK=1` отключает её; облачные вызовы отправляют `X-Install-Id`). | Частично. Облачные Android-эмуляторы и iPhone с опциональной eSIM; нет Agent Mail и встроенной маршрутизации прокси для каждого телефона. |
| **Glasshand** | ✗ Закрытый облачный API аренды iPhone и Mac, управляемый по HTTPS REST, WebSocket управления и JPEG-скриншотам (нет Android и локального open-source драйвера). | ✗ API аренды устройств для внешних агентов по HTTPS REST и WebSocket; нет встроенного агентного рантайма, детерминированных скриптов `phone.*` или ссылок `{ ref, seq }`. | ✗ Облачное управление устройствами и API JPEG-скриншотов; нет `scrape`, `crawl`, `map` или извлечения видео. | ✗ Нет агентного цикла, вытеснения для кэша промптов, инструмента паузы `request_human` или изолированного Vault учётных данных. | ✗ Только закрытый облачный сервис; нет локального open-source CLI. | Частично. Выделенные облачные iPhone и Mac с опциональной eSIM/SMS; нет Cloud Android, Agent Mail и маршрутизации прокси для каждого телефона. |
| **Callstack `agent-device`** | ✓ Нативные деревья доступности на устройствах, эмуляторах и симуляторах Android и iOS. | Частично. Есть ссылки `@e2`, диффы `--settle` и повторы `.ad` / Maestro YAML через CLI, MCP и Node API; нет агентного рантайма и поколенческих проверок `seq`. | Частично. Поддерживает запись видео сессии (`record` / `--record-video`); нет `scrape`, `crawl`, `map` или структурированного извлечения данных приложений. | ✗ Только слой драйвера устройств; нет агентного цикла, вытеснения для кэша промптов, `request_human` или Vault. | ✓ Локальные open-source CLI, MCP-сервер и Node-клиент без встроенной телеметрии использования. | Частично. Прямые плагины сторонних провайдеров (например TestMu AI) поддерживают облачные реальные и виртуальные устройства, а DeviceRouter (ранний доступ) маршрутизирует виртуальные симуляторы и эмуляторы; нет встроенных прокси, SMS или Mail. |
| **Mobilerun (`droidrun/mobilerun`)** | ✓ Нативные драйверы Android (служба доступности Portal) и iOS. | Частично. Пользовательские Python-расширения (`@tool`), `phone.tap_text()` / `agent.do()` и повтор JSONL-макросов по отпечаткам экрана с передачей агенту; нет рантайма Pi, codemode REPL или ссылок `{ ref, seq }`. | Частично. Извлечение в Pydantic `output_schema=` по промпту; нет `scrape`, `crawl`, `map` или извлечения видео. | Частично. `mobilerun-agents` v0.2.5 сохраняет кэшируемость последних экранов у провайдеров без маркеров (кроме Claude) и добавляет паузы `request_user_action` для CAPTCHA и маскирование учётных данных, но без вытеснения экранов фиксированными блоками и ввода `request_secret` на устройстве. | ✗ Телеметрия использования включена по умолчанию с возможностью отказа (`DO_NOT_TRACK=1` отключает её). | Частично. Облачные парки Cloud Android и iOS, управляемые прокси Connect и собственные SOCKS5 (с `smartIp`), а также `Mailboxes`; нет встроенных реальных SMS-номеров США. |
| **Mobile Next `mobile-mcp`** | ✓ Нативные деревья доступности и скриншоты Android (`adb`) и iOS (`WDA` / `simctl`). | ✗ Узкоспециализированный MCP-сервер с кликами по координатам и ссылками элементов; нет агентного рантайма, детерминированного SDK скриптов и поколенческих проверок `seq`. | Частично. Сохранённые записи экрана (`mobile_start_screen_recording`), логи и отчёты о сбоях; нет `scrape`, `crawl`, `map` или структурированного извлечения данных приложений. | ✗ MCP-мост к устройству без состояния; нет агентного цикла, вытеснения для кэша промптов, `request_human` или Vault. | ✗ По умолчанию собирает анонимную телеметрию использования (отключается через `MOBILEMCP_DISABLE_TELEMETRY=1` или `DO_NOT_TRACK=1`). | Частично. Опциональный Mobile Next Cloud предлагает облачные реальные устройства iOS и Android; нет встроенных прокси для каждого телефона, SMS или Agent Mail. |
| **Midscene.js** | ✗ Управление только по скриншотам с помощью зрения на Android и iOS; принципиально не использует деревья доступности и селекторы. | ✗ Визуальный E2E-раннер на YAML и JavaScript (`act`, `tap`, `query`); нет рантайма Pi, скриптов `phone.*` или ссылок `{ ref, seq }`. | Частично. `query()` читает только один видимый экран; нет `scrape`, `crawl`, `map` или извлечения видео. | ✗ E2E-раннер тестов без вытеснения фиксированными блоками для кэша промптов, `request_human` или изоляции Vault. | ✓ Локальный open-source раннер, вызывающий настроенную вами модель зрения. | ✗ Только локальные устройства и эмуляторы; нет облачного парка телефонов, прокси, SMS или Mail. |
| **Minitap `mobile-use`** | Частично. Локальная установка поддерживает Android-устройства и эмуляторы (включая Docker-быстрый старт только для Android) и симуляторы iOS через `fb-idb` на macOS, но не локальные реальные iPhone. | ✗ Цикл агента на естественном языке на Python LangGraph; нет детерминированного SDK `phone.*` или ссылок `{ ref, seq }`. | Частично. Вывод JSON по промпту через `--output-description`; нет `scrape`, `crawl`, `map` или извлечения видео. | ✗ Нет вытеснения фиксированными блоками для кэша промптов, потока пауз `request_human` / `request_secret` или изоляции Vault. | ✗ Поставляется с телеметрией использования с возможностью отказа (`MOBILE_USE_TELEMETRY_ENABLED=false` отключает её). | Частично. Опциональные облачные устройства; нет встроенных Agent Mail или набора прокси и SMS для каждого телефона. |

Выбирайте `agent-device` или Midscene.js, если вам в первую очередь нужны QA и E2E-тестирование собственных приложений, `mobile-mcp` — для минимального MCP-моста к устройству, либо Glasshand — если вам нужна только аренда Mac или iPhone по HTTP. Выбирайте Lusor, если вам нужны замкнутый агент Pi с вытеснением для кэша промптов, детерминированные скрипты `phone.*` с поколенческими ссылками, структурированный скрапинг приложений и чтение видео, передача управления человеку с изоляцией Vault, нулевая локальная телеметрия и опциональные облачные телефоны на реальных устройствах в одном стеке.

---

## Возможности Lusor Cloud

Lusor Cloud ([app.lusor.ai](https://app.lusor.ai)) управляет облачными парками Android и iPhone, подключёнными личными телефонами и полным API Lusor.

| Возможность | Что доступно |
| --- | --- |
| [**Vault и `secrets` 1Password**](https://docs.lusor.ai/agents/answer-the-agent#use-saved-secrets) | Сохраняйте учётные данные рабочего пространства в Lusor Vault или подключите сервисный аккаунт 1Password. Передавайте имена секретов в `secrets` (например `["amazon.email", "amazon.password"]`), и Lusor введёт пароли и одноразовые коды прямо в поле на телефоне — значения никогда не попадут в контекст модели. |
| [**SMS-номера и Agent Mail**](https://docs.lusor.ai/phones/phone-numbers-and-email) | Реальные не-VoIP входящие номера США (`real_sim`), `voip`-номера и почтовые ящики Agent Mail. Читайте входящие SMS и письма через API рабочего пространства. |
| [**Lusor Internet и GPS**](https://docs.lusor.ai/phones/internet-and-static-ip) | Выходной IP для каждого телефона по стране, штату, городу, домашней или мобильной сети и ASN. Поддерживаются ротируемые IP (по запросу или по расписанию), постоянные статические IP, собственные SOCKS5-прокси, настраиваемые в приложении Lusor, а также управление [GPS-геолокацией и часовым поясом](https://docs.lusor.ai/phones/location-and-timezone). |
| [**Live View, записи и `awaiting_human`**](https://docs.lusor.ai/phones/live-view) | Открывайте ссылки `liveViewUrl` только для просмотра во время запусков, если это доступно на вашем тарифе и устройстве. Связанный WebRTC-стрим API относится к подключённым пользовательским телефонам, а облачные телефоны с API-ключами возвращают `403` на сыром WebRTC-эндпоинте. Воспроизводите видеозаписи и таймлайны действий, а также ставьте запуски на паузу в `awaiting_human` (`hitl_requested`) до ответа человека через `session.answer()` или приложение Lusor. |
| [**Лимиты расходов и отказ от код-пароля**](https://docs.lusor.ai/billing/credits-and-minutes) | Задавайте `maxCredits` в запусках `agent()`, чтобы ограничить суммарные расходы на ИИ, минуты облачного телефона и записи (`stopReason: "credit_limit_reached"`). Запросы код-пароля и Face ID автоматически отклоняются и никогда не вводятся (`passcode_prompt` и `haltOnInterruption`). |
| [**API данных приложений и Агенты**](https://docs.lusor.ai/core/overview) | Одновызовные `agent()`, `scrape()`, `map()`, `crawl()`, `interact()` (шаги кода, прямые команды или промпты), структурированный вывод по JSON Schema и постоянные именованные агенты. Функция `search()` по видеоприложениям доступна в подключённых рабочих пространствах; пространства без доступа получают `unsupported_format`. |
| [**Lusor Phones и подключение личных устройств**](https://docs.lusor.ai/help/lusor-phones) | Облачные инстансы Cloud Android и Cloud iPhone, а также подключение личного iPhone через бета-приложение TestFlight (iOS 17+, без компьютера на iOS 27 или через Lusor for Mac на iOS 17–26) и личного Android через Lusor Launcher. |
- Список ожидания [Lusor Earn](https://lusor.ai/earn) для размещения свободных смартфонов, мобильных стоек и готовящегося к выходу white-label встраивания

### Быстрый старт с Cloud SDK

Создайте API-ключ в [app.lusor.ai](https://app.lusor.ai) в разделе **API keys**, подключите телефон в разделе **Phones** и установите `@lusor/sdk`:

```bash
npm install @lusor/sdk
export LUSOR_API_KEY="lusor_..."
```

```ts
import Lusor from "@lusor/sdk";

const lusor = new Lusor({ apiKey: process.env.LUSOR_API_KEY! });

const task = await lusor.agent({
  prompt: "Open Settings, open About, and read the OS version and model.",
  maxCredits: 100,
  schema: {
    type: "object",
    properties: {
      version: { type: "string" },
      model: { type: "string" },
    },
    required: ["version", "model"],
  },
});

console.log(task.status, task.data, task.recordingUrl);
```

<details>
<summary>То же самое с curl</summary>

```bash
# 1. Start a task on your workspace phone
TASK_ID=$(curl -sS https://api.lusor.ai/v1/agent \
  -H "X-Api-Key: $LUSOR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "prompt": "Open Settings, open About, and read the OS version and model.",
    "maxCredits": 100
  }' | jq -r .id)

# 2. Read the task status and output
curl -sS "https://api.lusor.ai/v1/agent/$TASK_ID" \
  -H "X-Api-Key: $LUSOR_API_KEY"
```

</details>

См. [`packages/sdk/README.md`](packages/sdk/README.md) для `scrape()`, `map()`, `crawl()`, `interact()`, `lusor.device(id)`, постоянных именованных агентов (`agents.create` и `agents.turns.create`) и `secrets` Vault в `phone.sessions.create()`. Запускаемые npm-проекты находятся в [`examples`](examples) и [`kits`](kits).

---

## Какой Lusor мне нужен?

| Если вы хотите | Используйте | Начните здесь |
| --- | --- | --- |
| Запускать локально на своём Android или iPhone со своим ключом модели и без аккаунта Lusor | `npx lusor-ai` и Lusor Local в этом репозитории | [Быстрый старт на собственном телефоне](#quickstart-on-your-own-phone-no-signup) |
| Запускать повторяемые задачи с детерминированным кодом `phone.*` и резервным агентом Pi | Lusor Kits и `@lusor/sdk` 2.1.0 | [Lusor Kits и App Skills](#lusor-kits-and-app-skills) |
| Поручать задачи агенту на вашем личном iPhone | Приложение Lusor для iPhone в TestFlight (iOS 17+, без компьютера на iOS 27, Lusor for Mac на iOS 17–26) | [Присоединиться к бете TestFlight](https://testflight.apple.com/join/uk1zgamU) · [Установить приложение для iPhone](https://docs.lusor.ai/help/install-the-iphone-app) · [Подключить iPhone](https://docs.lusor.ai/help/connect-your-iphone) |
| Поручать задачи агенту на вашем личном Android | Lusor Launcher на телефоне | [Подключить Android-телефон](https://docs.lusor.ai/help/connect-your-android) |
| Выделять облачные телефоны с Vault, SMS/Mail и Lusor Internet | Lusor Cloud на [app.lusor.ai](https://app.lusor.ai) | [Возможности Lusor Cloud](#lusor-cloud-capabilities) |
| Управлять телефонами из Claude, ChatGPT, Cursor, Codex, Grok, Hermes или Pi | MCP-сервер Lusor или `@lusor/pi-phone-use` | [Подключите Lusor к вашему кодинг-агенту](#add-lusor-to-your-coding-agent) |

## Открытый исходный код и Lusor Cloud

| Область | Открыто в этом репозитории (MIT, BSD-3-Clause) | Lusor Cloud ([app.lusor.ai](https://app.lusor.ai)) |
| --- | --- | --- |
| CLI, SDK и Kits | CLI `npx lusor-ai` (MIT), `@lusor/sdk` (MIT), Python SDK `lusor` (MIT), `@lusor/pi-phone-use` (MIT), `kits/` (MIT), `skills/` (MIT), `examples/` (MIT) | Облачный API Lusor и MCP-сервер |
| Подключение телефонов | Локальный Android по Wi-Fi (`adb connect` и беспроводная отладка), USB `adb` и Android Emulators; локальный iPhone через WDA в изолированном туннеле (`--wda-url`), USB `iproxy` и iOS Simulators; клиент `--cloud` | Облачные парки Cloud Android и Cloud iPhone, а также подключение без Xcode через приложение iPhone в TestFlight, Lusor for Mac и Lusor Launcher |
| Чтение экранов и crawl | Локальное чтение UI-дерева (`--read tree`), BYOK `--read hybrid` и `--read screen`, многостраничный crawl Android (`packages/local`) и нейтральные открытые настройки проверки экранов | Оптимизированное гибридное чтение экранов, индекс приложений `map` и `search` по видеоприложениям |
| Видео и записи | Локальные `recording.mp4` и `steps.json` (`--record`), потоки ReplayKit H.264 и аудио приложения на iPhone, а также однотелефонный BYOK `scrape`, `crawl` и `interact --formats video` | Облачный WebRTC Live View, облачные видеоповторы и масштабный видеоскрапинг в реальном времени на множестве телефонов |
| Секреты, сообщения и сеть | Локальный Chrome Playwright CDP (`lusor browser`), Herdr Mod и Layout, а также панели телефонов Rex (`lusor rex`) | Lusor Vault и `secrets` 1Password, реальные не-VoIP SMS-номера США, ящики Agent Mail, Lusor Internet (гео, ротация, постоянные IP, собственные SOCKS5), управление GPS, `maxCredits` и биллинг рабочего пространства |

---

## Локальный запуск на вашем телефоне (Android или iPhone)

Lusor Local запускает агента, выполняет scrape, crawl и шаги `interact` на вашем собственном телефоне с вашего компьютера. Он обращается к настроенному вами провайдеру моделей с вашим собственным API-ключом и не требует аккаунта Lusor.

Требования:

- **Среда выполнения.** Node 22.19 или новее, либо [Bun](https://bun.sh). В Bun запускайте `bunx --bun lusor-ai`. Чтобы установить команду `lusor` глобально, выполните `npm install -g lusor-ai`.
- **Android.** `adb` в вашем `PATH` и Android-телефон по Wi-Fi (`adb connect` или беспроводная отладка), USB `adb` либо Android Emulator.
- **iPhone.** Mac с Xcode, запускающий раннер Lusor WebDriverAgent из [`apps/ios-wda`](apps/ios-wda) через изолированный туннель (`--wda-url`, например зашифрованный туннель CoreDevice или SSH loopback-проброс), USB `iproxy` либо iOS Simulator.
- **Ключ модели для агентных запусков.** Нужен для `run` и `interact --prompt`. Модель по умолчанию — `deepseek/deepseek-flash` (`DEEPSEEK_API_KEY`). Передайте `--model` для другого провайдера, например `anthropic/claude-sonnet-4-6` с `ANTHROPIC_API_KEY`.

```bash
export DEEPSEEK_API_KEY="sk-..."

# Run an agent task and record recording.mp4 and steps.json locally
npx lusor-ai run "Open Settings and tell me which Android version this phone runs." --record

# Send screenshots and the UI tree to your own vision model
export ANTHROPIC_API_KEY="sk-ant-..."
npx lusor-ai run "Which colour is the Settings icon?" --read hybrid --model anthropic/claude-sonnet-4-6

# Read an app page as Markdown with a saved screenshot
npx lusor-ai scrape app://settings --read hybrid --formats markdown,screenshot

# Crawl Settings and the pages its first two rows open
npx lusor-ai crawl app://settings --limit 3

# Watch five TikTok videos with your own vision model and Whisper-compatible transcriber
export OPENAI_API_KEY="sk-..."
npx lusor-ai crawl app://tiktok --formats video --limit 5

# Forward Chrome DevTools Protocol on an Android phone for Playwright
npx lusor-ai browser

# Keep the forward on a fixed local port instead of an ephemeral port
npx lusor-ai browser --port 9222
```

`devices` выводит JSON-массив подключённых телефонов и `[]`, если устройств нет. Если `adb` отсутствует и ни один iPhone-раннер не отвечает, выводится структурированная ошибка и код возврата 2. `run`, `scrape`, `crawl` и `interact` выводят по одному JSON-объекту и завершаются с кодом 0 при успехе, 1 при ошибке и 2 при отказе до запуска. Если подключён один телефон, флаг `--device` можно опустить. См. [`packages/cli/README.md`](packages/cli/README.md) для всех флагов, параметров видеоскрапинга, локальных шагов `interact --code` и `--direct`, а также живых панелей `lusor rex` на macOS.

Локальные запуски записывают видео только с флагом `--record`, сохраняя `recording.mp4` и `steps.json` в `./lusor-artifacts/sessions/<session id>/` (или `--artifacts <dir>`). Файлы записей остаются на вашей машине и никогда не загружаются в Lusor, тогда как настроенные вами провайдеры моделей, зрения и транскрибации получают содержимое экранов, кадры видео и аудио приложений, которые вы решили отправить.

### iPhone и iOS Simulator

Lusor Local управляет iPhone или iOS Simulator через раннер Lusor WebDriverAgent в [`apps/ios-wda`](apps/ios-wda).

1. На Mac с Xcode соберите раннер по командам из [`apps/ios-wda/README.md`](apps/ios-wda/README.md) и запустите его через `xcodebuild test-without-building`.
2. Подключайтесь к раннеру через изолированный туннель (зашифрованный туннель CoreDevice или SSH loopback-проброс), по USB через `iproxy 8100 8100` (из libimobiledevice) или напрямую по адресу `http://127.0.0.1:8100` для iOS Simulator. Привязки в общих сетях Wi-Fi LAN отклоняются.
3. Передайте `--wda-url` или экспортируйте `LUSOR_WDA_URL`:

```bash
export LUSOR_WDA_URL=http://127.0.0.1:8100
npx lusor-ai devices --wda-url "$LUSOR_WDA_URL"
npx lusor-ai run "Open Settings and turn on dark mode" --wda-url "$LUSOR_WDA_URL" --record
npx lusor-ai scrape app://settings
```

Если ни флаг, ни переменная окружения не заданы, локальные команды опрашивают `http://127.0.0.1:8100`. Для записей на iPhone и `--formats video` через `iproxy` пробросьте порты 9300, 9301 и 9302 вместе с 8100 и держите `ffmpeg` в `PATH`. ReplayKit Broadcast передаёт звук приложения во время воспроизведения; видеоклипы Android содержат только видео.

### Запуск из клона репозитория

Установите зависимости с помощью [Bun](https://bun.sh) и запустите `src/lusor-local.ts` из `apps/agent-service`:

```bash
git clone https://github.com/lusor-ai/lusor.git
cd lusor
(cd packages/local && bun install) && (cd apps/agent-service && bun install)
cd apps/agent-service

bun run src/lusor-local.ts devices
bun run src/lusor-local.ts run "Open Settings and tell me which Android version this phone runs."
bun run src/lusor-local.ts crawl app://settings --limit 3
```

См. [`apps/agent-service/README.md`](apps/agent-service/README.md) для встраивания `runLocal` и настройки пользовательских моделей в [`config.toml`](apps/agent-service/config.toml).

### Нативный Rust CLI и крейты

Рабочее пространство Rust в `crates/` включает три пакета MIT: [`crates/lusor-format`](crates/lusor-format) (форматтер экранов с поддержкой `wasm32-unknown-unknown`), [`crates/lusor-drivers`](crates/lusor-drivers) (детерминированные локальные драйверы Android `adb` и loopback iPhone WebDriverAgent плюс движок взаимодействия с поколенческими снимками) и [`crates/lusor-cli`](crates/lusor-cli) (автономный бинарный файл `lusor`, 3,75 МиБ после strip в релизной сборке с холодным стартом 1,17 мс). Управление Android работает по Wi-Fi (`adb connect` и беспроводная отладка), USB `adb` и Android Emulators. Управление iPhone подключается к Lusor WebDriverAgent через loopback (`http://127.0.0.1:8100`) по изолированному туннелю (`--wda-url`), USB `iproxy` или iOS Simulator.

```bash
git clone https://github.com/lusor-ai/lusor.git
cd lusor/crates
cargo build --release -p lusor-cli
cargo install --path lusor-cli

lusor --version
lusor devices
lusor doctor
lusor interact --direct '[{"type":"state"}]'
```

См. [`crates/lusor-cli/README.md`](crates/lusor-cli/README.md) для всех подкоманд, кодов возврата и переменных окружения.

### Экспериментальный порт на Blood

[`experimental/lusor-blood`](experimental/lusor-blood) — это экспериментальный MIT-порт детерминированного ядра Lusor Local на языке [Blood](https://github.com/anomalyco/blood) (`0.0.22`). Blood `0.0.22` — экспериментальное пре-альфа ПО. Для продакшен-задач используйте TypeScript CLI `lusor-ai` или Rust-бинарник `lusor-cli`. Этот порт охватывает только детерминированное локальное ядро, не включает библиотеки TLS и криптографии Blood и не использует `std.Unsafe`.

Установите официальный тулчейн Blood:

```bash
curl -fsSLO https://github.com/anomalyco/blood/raw/HEAD/tools/install/install.sh && sh install.sh
export PATH="$HOME/.blood/bin:$PATH"
```

Проверка, тестирование, сборка и бенчмарк внутри `experimental/lusor-blood`:

```bash
cd experimental/lusor-blood
blood --all-errors check
blood test
blood build --release -o ./lusor-blood
./lusor-blood devices
bash bench/run.sh
```

Результаты трёхстороннего сравнения паритета и производительности из [`experimental/lusor-blood/BENCHMARKS.md`](experimental/lusor-blood/BENCHMARKS.md):

| Метрика | TypeScript (Bun) | Rust (`lusor-cli` / bench) | Blood (`lusor-blood`) |
| --- | ---: | ---: | ---: |
| Размер бинарника (stripped) | 102,34 МиБ (рантайм Bun) | 5,85 МиБ CLI / 0,52 МиБ bench | 1,25 МиБ |
| Холодный старт `--version` (медиана) | 22,16 мс | 1,41 мс CLI / 1,06 мс bench | 1,04 мс |
| Формат `compact` на 440 узлов (`large_catalog.xml`) | 2,84 мс | 1,16 мс | 1,07 мс |
| Паритет SHA-256 вывода (269 эталонных тестов + 3 XML-фикстуры) | Базовый уровень | Точное совпадение | Точное совпадение |

См. [`experimental/lusor-blood/README.md`](experimental/lusor-blood/README.md) и [`experimental/lusor-blood/BENCHMARKS.md`](experimental/lusor-blood/BENCHMARKS.md) для полной методологии и оговорок.

---

## Что находится в этом репозитории

| Путь | Назначение |
| --- | --- |
| [`packages/sdk`](packages/sdk) | `@lusor/sdk` — TypeScript-клиент для API Lusor, типизированный по спецификации OpenAPI. MIT. |
| [`packages/sdk-python`](packages/sdk-python) | `lusor` — Python-клиент для API Lusor в стиле snake_case. MIT. |
| [`packages/cli`](packages/cli) | `lusor-ai` — утилита командной строки для локальных телефонов и запусков `--cloud` (`npx lusor-ai`, `bunx --bun lusor-ai` или глобальный `lusor`). MIT. |
| [`packages/local`](packages/local) | `@lusor/local` — локальный драйвер Android `adb`, драйвер iPhone WDA, ридер UI-дерева, `InteractEngine`, обходчик crawl, проверки экранов и локальный рекордер. MIT. |
| [`apps/agent-service`](apps/agent-service) | Раннер телефонного агента Lusor на базе Pi, инструменты телефона, раннеры scrape и crawl, а также `lusor-local`. MIT. |
| [`packages/format`](packages/format) | `@lusor/format` — сериализует элементы экрана в компактный текст для моделей. MIT. |
| [`packages/pi`](packages/pi) | `@lusor/pi-phone-use` — расширение [Pi](https://pi.dev), которое читает экраны, обходит приложения, ищет по видеоприложениям и запускает телефонных агентов через Lusor Cloud. MIT. |
| [`apps/ios-wda`](apps/ios-wda) | Раннер Lusor WebDriverAgent, форк Appium WebDriverAgent v16.5.0. BSD-3-Clause. |
| [`apps/shared-adb-lib`](apps/shared-adb-lib) | Rust-библиотека, проверяющая поля команд и текст по списку запретов перед выполнением в `apps/ios-wda`. MIT. |
| [`crates/lusor-format`](crates/lusor-format) | Rust-форматтер экранов, побайтово совпадающий с `@lusor/format`, с нативной сборкой и целью `wasm32`. MIT. |
| [`crates/lusor-drivers`](crates/lusor-drivers) | Локальные Rust-драйверы Android `adb` и loopback iPhone WDA, а также детерминированный `InteractEngine`. MIT. |
| [`crates/lusor-cli`](crates/lusor-cli) | Автономный Rust CLI-бинарник `lusor` для локального управления устройствами, диагностики, установки skills и прямого взаимодействия. MIT. |
| [`experimental/lusor-blood`](experimental/lusor-blood) | Экспериментальный пре-альфа порт на Blood `0.0.22` детерминированного ядра Lusor Local и трёхсторонние бенчмарки. MIT. |
| [`kits`](kits) | Запускаемые задачи мобильной автоматизации, ориентированные на результат, с `SKILL.md`, типизированными раннерами `@lusor/sdk`, JSON Schema и проверенными примерами вывода. MIT. |
| [`skills`](skills) | Компактные Markdown-руководства, обучающие агента навигации в конкретном приложении (по папке на приложение). MIT. |
| [`skills-unverified`](skills-unverified) | Сообществом предложенные и черновые app skills до проверки на реальном телефоне. MIT. |
| [`examples`](examples) | Запускаемые примеры TypeScript с `@lusor/sdk` 2.1.0 для агентов, структурированного вывода и прямого управления. MIT. |
| [`integrations/herdr`](integrations/herdr) | Herdr Mod и Layout для просмотра списка телефонов, запуска задач `lusor-ai` и отображения живых экранов рядом с терминалами. MIT. |
| [`integrations/rex`](integrations/rex) | Телефонные панели Rex (`rexphone`) для просмотра и управления локальными экранами Android, iPhone и Lusor Cloud внутри Superlogical Rex на macOS. MIT. |
| [`integrations/raycast`](integrations/raycast) | Расширение Raycast для macOS для запуска задач на подключённых телефонах Lusor и просмотра статуса, режима Live View только для просмотра и записей. MIT. |
| [`benchmarks/androidworld`](benchmarks/androidworld) | Материалы прогона Lusor в AndroidWorld от 9 ноября 2026 года, включая шесть app skills для тестовых приложений AndroidWorld (опубликованы как доказательства бенчмарка; агент Lusor их не загружает). MIT. |

## Данные бенчмарка

Каждая задача прогона AndroidWorld от 9 ноября 2026 года опубликована, чтобы любой мог проверить результат:

- [Результаты](https://lusor.ai/benchmarks/androidworld) показывают баллы по обоим оценщикам, тайминги и стоимость.
- [Все 116 задач](https://lusor.ai/benchmarks/androidworld/tasks) содержат результат, шаги и видео по каждой задаче.
- [Сырые данные](https://data.lusor.ai/benchmarks/androidworld/2026-11-09/index.json) включают `task.json`, `steps.json` и видео для каждой задачи вместе с [SHA256SUMS](https://data.lusor.ai/benchmarks/androidworld/2026-11-09/SHA256SUMS).
- [lusor-ai/androidworld](https://github.com/lusor-ai/androidworld) публикует методику, результаты по задачам и данные шагов в одном репозитории.

Результат 116/116 был получен на продакшен-сборке Lusor от 9 ноября 2026 года с DeepSeek V4.1 Flash (low effort). Open-source CLI и локальный раннер в этом репозитории являются отдельным релизом и не проходили бенчмарк.

## Ресурсы

- [Документация](https://docs.lusor.ai)
- [Архитектурная статья Built on Pi](https://lusor.ai/blog/built-on-pi)
- [Справочник API](https://docs.lusor.ai/api-reference/introduction)
- [Журнал изменений SDK](packages/sdk/CHANGELOG.md)
- [Справочный центр](https://docs.lusor.ai/help)

## Участие в разработке

Мы рады issues и pull requests, особенно новым Kits и App Skills. Сначала ознакомьтесь с [CONTRIBUTING.md](CONTRIBUTING.md). Чтобы сообщить об уязвимости, см. [SECURITY.md](SECURITY.md).

## Ответственное использование

Используйте Lusor только с теми аккаунтами и приложениями, к которым у вас есть законный доступ, и соблюдайте условия использования каждого приложения. App skills и Kits охватывают навигацию и добросовестное использование; материалы, обходящие защиту, лимиты запросов или правила приложений, не принимаются.

## Лицензия

Корень репозитория, `packages/cli`, `packages/local`, `apps/agent-service`, `apps/android-engine`, `apps/android-app`, `packages/sdk`, `packages/sdk-python`, `packages/pi`, `packages/format`, `apps/shared-adb-lib`, `crates/*`, `experimental/lusor-blood`, `integrations/*`, `plugins`, `examples`, `challenges`, `skills`, `kits`, `skills-unverified`, `benchmarks` и `docs` распространяются под лицензией MIT (см. [LICENSE](LICENSE)). `apps/ios-wda` является форком WebDriverAgent под лицензией BSD 3-Clause в [`apps/ios-wda/LICENSE`](apps/ios-wda/LICENSE). В [NOTICE](NOTICE) перечислены все лицензии репозитория, включая сторонний код.

---

[Сайт](https://lusor.ai) · [Документация](https://docs.lusor.ai) · [Earn](https://lusor.ai/earn) · [Discord](https://discord.gg/9tET4gQPV4) · [X](https://x.com/lusor_ai) · [Конфиденциальность](https://lusor.ai/privacy) · [Условия](https://lusor.ai/terms)
