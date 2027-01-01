[![Lusor: Lleva agentes al móvil. iPhones y Androids reales en la nube. Código abierto.](.github/assets/lusor-readme-header.png)](https://youtu.be/lK5igqFrYGY)

<p align="center">
  <a href="https://trendshift.io/repositories/401314?utm_source=repository-badge&amp;utm_medium=badge&amp;utm_campaign=badge-repository-401314" target="_blank" rel="noopener noreferrer"><img src="https://trendshift.io/api/badge/repositories/401314" alt="lusor-ai/lusor | Trendshift" width="250" height="55"/></a>
</p>

<p align="center">
  <a href="https://youtu.be/lK5igqFrYGY"><strong>Ver el video del producto</strong></a>
</p>

<p align="center">
  <a href="https://docs.lusor.ai"><img src="https://badgen.net/badge/docs/docs.lusor.ai/111111" alt="Docs"></a>
  <a href="https://www.npmjs.com/package/@lusor/sdk"><img src="https://badgen.net/npm/v/@lusor/sdk?color=111111&label=%40lusor%2Fsdk" alt="@lusor/sdk en npm"></a>
  <a href="https://www.npmjs.com/package/lusor-ai"><img src="https://badgen.net/npm/v/lusor-ai?color=111111&label=lusor-ai" alt="lusor-ai en npm"></a>
  <a href="NOTICE"><img src="https://badgen.net/badge/license/MIT/111111" alt="Licencia MIT"></a>
  <a href="https://github.com/lusor-ai/lusor"><img src="https://badgen.net/github/stars/lusor-ai/lusor?color=111111&label=stars" alt="Estrellas en GitHub"></a>
</p>

<p align="center">
  <a href="https://x.com/lusor_ai"><img src="https://img.shields.io/badge/Follow%20on%20X-000000?style=for-the-badge&logo=x&logoColor=white" alt="Seguir en X"></a>
  <a href="https://discord.gg/9tET4gQPV4"><img src="https://img.shields.io/badge/Join%20the%20Discord-5865F2?style=for-the-badge&logo=discord&logoColor=white" alt="Unirse a Discord"></a>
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

**Controla apps reales de iPhone y Android desde Claude, ChatGPT, Cursor, Codex, Grok, Hermes o Pi, o desde código con `@lusor/sdk` y `npx lusor-ai`.** Los simuladores prueban las apps que tú construyes. Lusor ejecuta las apps reales que la gente usa a diario. Los simuladores de iOS ejecutan apps que compilas tú mismo sin instalaciones de App Store ni sesiones de usuario iniciadas; Lusor extrae datos, rastrea e interactúa con apps reales de iOS y Android en tu propio teléfono o en un Lusor Phone en la nube. Ejecuta scripts deterministas `phone.*` cuando conoces el flujo, recurre a un agente de IA cuando las pantallas cambian, o conecta Playwright a Chrome en Android mediante CDP.

| Empieza con | Comando o URL |
| --- | --- |
| CLI local | `npx lusor-ai` |
| MCP remoto | `https://mcp.lusor.ai/mcp` |
| Kits y App Skills | `npx skills add lusor-ai/lusor` |

- **CLI local para Android.** Ejecuta `npx lusor-ai` por Wi-Fi (`adb connect` o depuración inalámbrica), `adb` por USB o un emulador de Android sin necesidad de Mac ni cuenta de Lusor.
- **CLI local para iPhone.** Ejecutar `npx lusor-ai` localmente en iPhone requiere una Mac con Xcode para ejecutar el runner Lusor WebDriverAgent a través de un túnel aislado (`--wda-url`), `iproxy` por USB o un simulador de iOS.
- **Emparejamiento de iPhone personal en iOS 27.** La app beta de TestFlight empareja un iPhone por Wi-Fi sin computadora y requiere una cuenta de Lusor. En iOS 17 a 26, empareja mediante Lusor for Mac.
- **Lusor Cloud Phones.** Los teléfonos Cloud Android alojados ($40/mes por teléfono) no requieren hardware local y necesitan una cuenta y un plan de Lusor.
- **Lusor Earn (lista de espera del piloto).** Solicita en [lusor.ai/earn](https://lusor.ai/earn) si quieres alojar teléfonos de repuesto o racks móviles en el programa piloto. Las herramientas locales de la CLI nunca inscriben un teléfono.
- **Grabaciones locales opcionales.** Las ejecuciones de la CLI local solo graban video cuando pasas `--record` y guardan `recording.mp4` y `steps.json` en tu máquina.
- **Benchmark AndroidWorld.** La compilación de producción de Lusor del 9 de noviembre de 2026 obtuvo 116/116 en AndroidWorld con el evaluador de Mobilerun y 114/116 con el evaluador original de Google, con una mediana de 48.2 s por tarea y un costo total de modelo de $2.95. Consulta los [resultados de AndroidWorld](https://lusor.ai/benchmarks/androidworld). La CLI de código abierto y el runner local de este repositorio no han sido sometidos a benchmark.

[Docs](https://docs.lusor.ai) · [llms.txt](https://docs.lusor.ai/llms.txt) · [Earn](https://lusor.ai/earn) · [Comparativa de Lusor](#how-lusor-compares)

Dale una estrella a este repositorio para seguir los nuevos lanzamientos.

## Configura con tu agente de IA (1 prompt)

Pega este prompt en Claude Code, Codex, Cursor, ChatGPT, Grok, Hermes, OpenCode o Pi:

```text
Set up Lusor for my iPhone or Android. Read https://lusor.ai/agent-onboarding/SKILL.md, help me connect my phone locally or through Lusor MCP, then verify the connection by reading one screen in Settings. Ask before changing configuration or spending credits.
```

Guía completa: [onboarding.md](onboarding.md) · [lusor.ai/agent-onboarding/SKILL.md](https://lusor.ai/agent-onboarding/SKILL.md)

## Construido sobre Pi

Lusor se ejecuta sobre el runtime de agente de programación [Pi](https://pi.dev) (`@earendil-works/pi-coding-agent`). Una capa central compartida (`InteractEngine`) conecta agentes de programación, `@lusor/sdk` y `npx lusor-ai` con scripts deterministas `phone.*`, referencias generacionales de snapshot `{ ref, seq }` y controladores reales de Android e iPhone. Lee el artículo de arquitectura en [lusor.ai/blog/built-on-pi](https://lusor.ai/blog/built-on-pi).

```text
Coding agent / @lusor/sdk / npx lusor-ai
  -> Pi agent loop + InteractEngine narrow waist
  -> phone.* code + generational { ref, seq } snapshot refs
  -> Android driver (Wi-Fi, USB, Emulator) | iPhone driver (tunnel WDA, USB, Simulator)
  -> Or Lusor Cloud (hosted Android/iPhone, Vault, SMS/Mail, Lusor Internet)
```

## Inicio rápido en tu propio teléfono (sin registro)

Ejecuta Lusor localmente en un teléfono real sin cuenta de Lusor. El control local funciona con Android por Wi-Fi (`adb connect` y depuración inalámbrica), `adb` por USB y emuladores de Android, y con iPhone mediante un túnel aislado a WebDriverAgent (`--wda-url`, como un túnel CoreDevice cifrado o un reenvío loopback por SSH), `iproxy` por USB y simuladores de iOS.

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

Salida de ejemplo de `npx lusor-ai devices`:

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

Salida de ejemplo de `npx lusor-ai scrape app://settings --formats markdown`:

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

### Añade Lusor a tu agente de programación

Instala todos los Lusor Kits y App Skills en tu agente de programación con un solo comando:

```bash
npx skills add lusor-ai/lusor
```

Conecta tus teléfonos a apps de IA mediante el servidor Lusor MCP en `https://mcp.lusor.ai/mcp` (inicias sesión con tu cuenta de Lusor, de modo que la app de IA nunca ve una clave), o instala la extensión MIT para Pi `@lusor/pi-phone-use` desde [`packages/pi`](packages/pi).

| App | Añadir Lusor |
| --- | --- |
| [Claude Code](https://docs.lusor.ai/connect/claude) | `claude mcp add --transport http lusor https://mcp.lusor.ai/mcp` |
| [Codex](https://docs.lusor.ai/connect/codex) | `codex mcp add lusor --url https://mcp.lusor.ai/mcp`, luego `codex mcp login lusor` |
| [Pi](https://docs.lusor.ai/connect/pi) | `pi mcp add lusor --url https://mcp.lusor.ai/mcp`, luego `pi mcp login lusor` (o `@lusor/pi-phone-use`) |
| [Hermes](https://docs.lusor.ai/connect/hermes) | `hermes mcp add --url https://mcp.lusor.ai/mcp --auth oauth lusor` |
| [Cursor](https://docs.lusor.ai/connect/cursor) | [Añadir Lusor a Cursor](cursor://anysphere.cursor-deeplink/mcp/install?name=lusor&config=eyJ1cmwiOiJodHRwczovL21jcC5sdXNvci5haS9tY3AifQ==) |
| [Claude](https://docs.lusor.ai/connect/claude), [ChatGPT](https://docs.lusor.ai/connect/chatgpt), [Grok](https://docs.lusor.ai/connect/grok) | Añade un conector personalizado con `https://mcp.lusor.ai/mcp` |

Para agentes de programación que leen la documentación directamente, apúntalos a [docs.lusor.ai/llms.txt](https://docs.lusor.ai/llms.txt) y a [Docs for AI agents](https://docs.lusor.ai/connect/for-agents).

---

## Lusor Kits y App Skills

Este repositorio separa el conocimiento de automatización móvil en dos capas bajo licencia MIT:

- **App Skills ([`skills/`](skills)).** Manuales compactos de navegación por app que enseñan a un agente dónde están los controles, qué pasos funcionan y qué trampas evitar en una app concreta.
- **Lusor Kits ([`kits/`](kits)).** Tareas ejecutables orientadas a resultados que combinan scripts deterministas `phone.*`, respaldo del agente Pi cuando las pantallas divergen, capacidades declaradas y puntos de pausa, un JSON Schema (`output.schema.json`) y salida verificada en teléfono real (`sample-output.json`).

### Kits disponibles

| Kit | Capacidades | Punto de pausa | Qué devuelve |
| --- | --- | --- | --- |
| [`mobile-qa-checkout`](kits/mobile-qa-checkout) | `read`, `act` | Se detiene en Checkout Overview antes de pulsar Finish salvo que se pida explícitamente | Artículos, subtotal, impuestos, total del pedido, `finishVisible` y `finishTapped` |
| [`amazon-price-compare`](kits/amazon-price-compare) | `read` | Solo lectura; nunca añade al carrito ni realiza pedidos salvo que se pida explícitamente | Precio de Buy Box, precio de lista, calificación, número de reseñas y ofertas clasificadas de Nuevo/Usado |
| [`airbnb-stay-finder`](kits/airbnb-stay-finder) | `read` | Solo lectura; nunca reserva ni escribe a anfitriones salvo que se pida explícitamente | Alojamientos clasificados por debajo de un tope nocturno, con total mostrado frente a precio por noche |
| [`tiktok-video-research`](kits/tiktok-video-research) | `read` | Solo lectura; nunca da me gusta, comenta ni sigue salvo que se pida explícitamente | Nombre visible del creador, descripción, métricas de interacción, indicador de patrocinio y conclusiones estructuradas |
| [`social-trend-to-mobile-action`](kits/social-trend-to-mobile-action) | `read`, `act` | Inspección de perfil de solo lectura; nunca se suscribe, sigue, da me gusta, comenta ni envía DMs salvo que se pida explícitamente | Descubrimiento clasificado de videos `/v1/search`, selección del creador principal y detalles nativos del canal/perfil (`writeActionExecuted: false`) |
| [`authenticated-purchase`](kits/authenticated-purchase) | `read`, `act`, `transact` | Punto de aprobación humana guiado por prompt (`awaiting_human`) antes de confirmar un pedido, con verificación `MAX_TOTAL_USD` en el runner antes de enviar `approve`; los secretos de Vault nunca llegan al modelo | Resumen del recibo, precio del artículo, impuestos, total, estado de aprobación y referencia de grabación |

### Ejecución gradual con `@lusor/sdk` 2.1.0

Empieza rápido con código determinista `phone.*` y referencias generacionales de snapshot `{ ref, seq }`. Cuando una pantalla cambia a mitad de un paso, `StaleRefError` detiene el toque obsoleto para que tu script vuelva a leer `phone.snapshot()`. Si el diseño cambia más allá de lo que el script cubre, transfiere la sesión activa directamente al agente Pi con el mismo id de tarea.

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

Salida verificada del runner completo del Kit [`mobile-qa-checkout`](kits/mobile-qa-checkout), que rellena los datos de pago de Swag Labs antes de llegar a Overview, en [`kits/mobile-qa-checkout/sample-output.json`](kits/mobile-qa-checkout/sample-output.json):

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

## Más demos en teléfonos reales

Estos clips editados de iPhone combinan extractos depurados de pasos de las ejecuciones originales con salidas de ejemplo independientes de los Kits. Ejecutar localmente con `--record` guarda la traza de acciones como `steps.json` junto a `recording.mp4`.

### Búsqueda de marketing para startups en TikTok

Lusor busca consejos de marketing para startups en TikTok y reproduce un video.

https://github.com/user-attachments/assets/9ab62e8a-730e-4e4d-b339-a67a0677f424

[Runner del Kit](kits/tiktok-video-research/run.ts) · [Salida de ejemplo del Kit](kits/tiktok-video-research/sample-output.json) · [Pasos depurados](kits/tiktok-video-research/sample-steps.json)

### Búsqueda de alojamientos en Airbnb en Alfama, Lisboa

Lusor busca alojamientos en Airbnb en Alfama, Lisboa con un límite de $180 por noche a velocidad 4x. El ejemplo independiente del Kit usa un límite de $120.

https://github.com/user-attachments/assets/d912aba7-9e8c-4021-989f-c1b9d491700b

[Runner del Kit](kits/airbnb-stay-finder/run.ts) · [Salida de ejemplo del Kit](kits/airbnb-stay-finder/sample-output.json) · [Pasos depurados](kits/airbnb-stay-finder/sample-steps.json)

---

## Por qué Lusor

- **116/116 en AndroidWorld.** Benchmark de Google Research de 116 tareas en 20 apps de Android, evaluado en el fork del evaluador de Mobilerun. Ese resultado se midió en la compilación de producción de Lusor el 9 de noviembre de 2026; la CLI de código abierto y el runner local de este repositorio no han sido sometidos a benchmark. [Resultados](https://lusor.ai/benchmarks/androidworld)
- **Mediana de 48.2 s por tarea y $2.95 de costo total de modelo para las 116 tareas.** Costo de modelo medido en la ejecución completa de producción del 9 de noviembre de 2026, incluidas las comprobaciones auxiliares.
- **Caché de prompts compatible con prefijos.** La elisión de contexto por bloques fijos mantiene completas las 2 lecturas de interfaz más recientes y la captura de pantalla más reciente, mientras compacta los bloques anteriores (8 lecturas de interfaz o 2 capturas de pantalla a la vez) en resúmenes de texto breves, de modo que las cachés de prompts del modelo se mantienen activas durante ejecuciones largas.
- **Transferencia a humanos y aislamiento de secretos en Vault.** Los agentes se pausan de forma limpia mediante `request_human` para decisiones ambiguas y `request_secret` para contraseñas o códigos 2FA. En sesiones de Lusor Cloud, los `secrets` guardados en Lusor Vault y 1Password se escriben directamente en los campos del teléfono mediante `type_secret` sin entrar en el contexto del modelo.
- **Cero telemetría local.** `npx lusor-ai` y `@lusor/local` se distribuyen sin SDK de analítica, balizas de uso ni llamadas de fondo a casa. Las ejecuciones locales de tareas se comunican solo con tu teléfono conectado y tu propio proveedor de modelos; otras llamadas de red externas ocurren únicamente cuando instalas skills explícitamente o te suscribes a `--cloud`.
- **Tu teléfono o un teléfono en la nube.** Ejecuta en tu propio Android o iPhone, o aprovisiona Lusor Phones alojados en la nube.
- **Scripts deterministas más respaldo de agente.** Usa turnos de código `phone.*` con referencias generacionales `{ ref, seq }` cuando las pantallas son predecibles, y escala a un turno del agente Pi cuando una app diverge.
- **Siete apps de IA, una sola configuración.** Conecta Claude, ChatGPT, Cursor, Codex, Grok, Hermes o Pi por MCP, o instala Kits y App Skills con `npx skills add lusor-ai/lusor`.

---

## Comparativa de Lusor

| Framework | Árbol nativo de Android + iOS (sin dependencia de Mirroring) | Agente Pi + scripts `phone.*` + `{ ref, seq }` | Extracción estructurada de apps (`scrape`/`crawl`/`map`) y video | Bucle con caché de prompts, `request_human` y Vault | Cero telemetría local | Teléfonos reales en la nube + proxies/SMS/Mail |
| --- | --- | --- | --- | --- | --- | --- |
| **Lusor** | ✓ Árboles de interfaz nativos de Android (`adb` por Wi-Fi, USB, emulador) e iOS (túnel WDA, USB, simulador), además de emparejamiento por Wi-Fi en iOS 27. | ✓ Runtime Pi + `codemode`, scripts planos `phone.*` y referencias generacionales `{ ref, seq }` (`StaleRefError`) en Android e iOS. | ✓ `scrape`, `crawl` y `--formats video` locales (iOS ReplayKit H.264 + audio de la app; clips de Android). La nube añade `map` y `search()` de video. | ✓ Elisión de contexto por bloques fijos para cachés de prompts, pausas `request_human` / `request_secret` y aislamiento de `type_secret` con Vault / 1Password en la nube. | ✓ Sin SDK de analítica ni balizas de llamada a casa en `npx lusor-ai` ni `@lusor/local`. | ✓ Flotas alojadas de Android e iPhone, IPs geolocalizadas/rotativas/estáticas y BYOP SOCKS5, números SMS reales de EE. UU. y Agent Mail. |
| **`phone-harness`** | Parcial. Android mediante `adb`; el iPhone local depende de iPhone Mirroring en macOS o del experimental BetterMirroring por AirPlay/Bluetooth con OCR/capturas de pantalla. | ✗ CLI auxiliar en Python (`screenshot()`, `tap()`, `find_text()`) controlada por agentes externos; sin runtime de agente ni referencias generacionales `{ ref, seq }`. | ✗ Solo captura de pantalla y lecturas por OCR/visión; sin `scrape`, `crawl`, `map` ni extracción de video/audio. | ✗ Sin bucle de elisión para caché de prompts, protocolo de pausa `request_human` / `request_secret` ni Vault de credenciales aislado. | ✗ Telemetría de analítica de producto en la CLI habilitada por defecto con opción de exclusión (`DO_NOT_TRACK=1` la desactiva; las llamadas a la nube envían `X-Install-Id`). | Parcial. Emuladores Android e iPhones alojados en la nube con eSIM opcional; sin Agent Mail ni enrutamiento de proxy integrado por teléfono. |
| **Glasshand** | ✗ API cerrada de alquiler de iPhone y Mac alojados, controlada mediante REST sobre HTTPS, un WebSocket de control y capturas JPEG (sin Android ni controlador local de código abierto). | ✗ API de alquiler de dispositivos para agentes externos mediante REST sobre HTTPS y WebSocket; sin runtime de agente integrado, scripts deterministas `phone.*` ni referencias `{ ref, seq }`. | ✗ Control de dispositivos alojados y API de capturas JPEG; sin `scrape`, `crawl`, `map` ni extracción de video. | ✗ Sin bucle de agente, elisión de caché de prompts, herramienta de pausa `request_human` ni Vault de credenciales aislado. | ✗ Solo servicio alojado de código cerrado; sin CLI local de código abierto. | Parcial. iPhones y Macs dedicados alojados con eSIM/SMS opcional; sin Cloud Android, Agent Mail ni enrutamiento de proxy por teléfono. |
| **Callstack `agent-device`** | ✓ Árboles de accesibilidad nativos en dispositivos, emuladores y simuladores de Android e iOS. | Parcial. Incluye referencias `@e2`, diffs `--settle` y repeticiones `.ad` / YAML de Maestro mediante CLI, MCP y API de Node; sin runtime de agente ni comprobaciones generacionales de `seq`. | Parcial. Soporta grabación de video de sesión (`record` / `--record-video`); sin `scrape`, `crawl`, `map` ni extracción estructurada de datos de apps. | ✗ Solo capa de controlador de dispositivo; sin bucle de agente, elisión de caché de prompts, `request_human` ni Vault. | ✓ CLI local de código abierto, servidor MCP y cliente Node sin telemetría de uso integrada. | Parcial. Plugins directos de proveedores externos (como TestMu AI) soportan dispositivos reales y virtuales alojados, mientras que DeviceRouter (acceso anticipado) enruta simuladores y emuladores virtuales; sin proxies, SMS ni Mail integrados. |
| **Mobilerun (`droidrun/mobilerun`)** | ✓ Controladores nativos de Android (servicio de accesibilidad Portal) e iOS. | Parcial. Extensiones personalizadas en Python (`@tool`), `phone.tap_text()` / `agent.do()` y reproducción de macros JSONL por huella de pantalla con transferencia al agente; sin runtime Pi, REPL de codemode ni referencias `{ ref, seq }`. | Parcial. Extracción Pydantic `output_schema=` basada en prompts; sin `scrape`, `crawl`, `map` ni extracción de video. | Parcial. `mobilerun-agents` v0.2.5 mantiene las pantallas recientes en caché con proveedores sin marcadores (Claude excluido) y añade pausas `request_user_action` para CAPTCHA y enmascaramiento de credenciales, sin elisión de pantallas por bloques fijos ni entrada en el dispositivo con `request_secret`. | ✗ Telemetría de uso habilitada por defecto con opción de exclusión (`DO_NOT_TRACK=1` la desactiva). | Parcial. Flotas alojadas de Cloud Android y iOS, proxies SOCKS5 gestionados Connect y propios (con `smartIp`) y `Mailboxes`; sin números SMS reales de EE. UU. integrados. |
| **Mobile Next `mobile-mcp`** | ✓ Árboles de accesibilidad y capturas de pantalla nativos de Android (`adb`) e iOS (`WDA` / `simctl`). | ✗ Servidor MCP enfocado con clics por coordenadas y referencias de elementos; sin runtime de agente, SDK de scripts deterministas ni comprobaciones generacionales de `seq`. | Parcial. Grabaciones de pantalla guardadas (`mobile_start_screen_recording`), logs e informes de fallos; sin `scrape`, `crawl`, `map` ni extracción estructurada de datos de apps. | ✗ Puente MCP de dispositivos sin estado; sin bucle de agente, elisión de caché de prompts, `request_human` ni Vault. | ✗ Recopila telemetría de uso anónima por defecto (exclusión mediante `MOBILEMCP_DISABLE_TELEMETRY=1` o `DO_NOT_TRACK=1`). | Parcial. Mobile Next Cloud opcional ofrece dispositivos reales iOS y Android alojados; sin proxies por teléfono, SMS ni Agent Mail integrados. |
| **Midscene.js** | ✗ Control solo por visión con capturas de pantalla en Android e iOS; omite árboles de accesibilidad y selectores por diseño. | ✗ Runner E2E de visión en YAML y JavaScript (`act`, `tap`, `query`); sin runtime Pi, scripts `phone.*` ni referencias `{ ref, seq }`. | Parcial. `query()` lee una pantalla visible; sin `scrape`, `crawl`, `map` ni extracción de video. | ✗ Runner de pruebas E2E sin elisión de caché de prompts por bloques fijos, `request_human` ni aislamiento con Vault. | ✓ Runner local de código abierto que llama a tu modelo de visión configurado. | ✗ Solo dispositivos y emuladores locales; sin flota de teléfonos en la nube, proxies, SMS ni Mail. |
| **Minitap `mobile-use`** | Parcial. La configuración local soporta dispositivos y emuladores Android (incluido su inicio rápido con Docker solo para Android) y simuladores de iOS mediante `fb-idb` en macOS, no iPhones reales locales. | ✗ Bucle de agente en lenguaje natural con LangGraph en Python; sin SDK determinista `phone.*` ni referencias `{ ref, seq }`. | Parcial. Salida JSON `--output-description` basada en prompts; sin `scrape`, `crawl`, `map` ni extracción de video. | ✗ Sin elisión de caché de prompts por bloques fijos, flujo de pausa `request_human` / `request_secret` ni aislamiento con Vault. | ✗ Incluye telemetría de uso con opción de exclusión (`MOBILE_USE_TELEMETRY_ENABLED=false` la desactiva). | Parcial. Dispositivos en la nube alojados opcionales; sin Agent Mail ni suite integrada de proxy y SMS por teléfono. |

Usa `agent-device` o Midscene.js si buscas principalmente QA y pruebas E2E para apps propias, `mobile-mcp` si quieres un puente MCP minimalista, o Glasshand si solo necesitas un Mac o iPhone alquilado por HTTP. Usa Lusor si quieres un agente Pi en bucle cerrado con elisión de caché de prompts, scripts deterministas `phone.*` con referencias generacionales, extracción estructurada de apps y lecturas de video, transferencia a humanos aislada con Vault, cero telemetría local y teléfonos reales opcionales en la nube, todo en un mismo stack.

---

## Capacidades de Lusor Cloud

Lusor Cloud ([app.lusor.ai](https://app.lusor.ai)) ejecuta flotas alojadas de Android e iPhone, teléfonos personales emparejados y la API completa de Lusor.

| Capacidad | Qué incluye |
| --- | --- |
| [**Vault y `secrets` de 1Password**](https://docs.lusor.ai/agents/answer-the-agent#use-saved-secrets) | Guarda credenciales del espacio de trabajo en Lusor Vault o conecta una cuenta de servicio de 1Password. Pasa nombres de secretos en `secrets` (por ejemplo `["amazon.email", "amazon.password"]`), y Lusor escribe contraseñas y códigos de un solo uso directamente en el campo del teléfono sin que los valores entren jamás en el contexto del modelo. |
| [**Números SMS y Agent Mail**](https://docs.lusor.ai/phones/phone-numbers-and-email) | Números entrantes reales no-VoIP de EE. UU. (`real_sim`), números `voip` y buzones de Agent Mail. Lee SMS y correos entrantes mediante la API del espacio de trabajo. |
| [**Lusor Internet y GPS**](https://docs.lusor.ai/phones/internet-and-static-ip) | IP de salida por teléfono según país, estado, ciudad, red doméstica o móvil y ASN. Soporta IPs rotativas (bajo demanda o programadas), IPs estáticas persistentes, proxies SOCKS5 propios configurados en la app de Lusor y control de [ubicación GPS y zona horaria](https://docs.lusor.ai/phones/location-and-timezone). |
| [**Live View, grabaciones y `awaiting_human`**](https://docs.lusor.ai/phones/live-view) | Abre enlaces `liveViewUrl` de solo visualización en las ejecuciones cuando esté disponible para tu plan y dispositivo. La API de flujo WebRTC enlazada aplica a teléfonos emparejados por el usuario, mientras que los teléfonos alojados con claves de API devuelven `403` en el endpoint directo del flujo WebRTC. Reproduce grabaciones de video y líneas de tiempo de acciones, y pausa ejecuciones en `awaiting_human` (`hitl_requested`) hasta que un humano responda mediante `session.answer()` o la app de Lusor. |
| [**Límites de gasto y rechazo de códigos de acceso**](https://docs.lusor.ai/billing/credits-and-minutes) | Define `maxCredits` en ejecuciones de `agent()` para limitar el gasto total en IA, minutos de teléfono en la nube y grabaciones (`stopReason: "credit_limit_reached"`). Las solicitudes de código de acceso y Face ID se rechazan automáticamente y nunca se introducen (`passcode_prompt` y `haltOnInterruption`). |
| [**API de datos de apps y Agentes**](https://docs.lusor.ai/core/overview) | Llamadas únicas `agent()`, `scrape()`, `map()`, `crawl()`, `interact()` (turnos de código, directos o por prompt), salida estructurada con JSON Schema y agentes persistentes con nombre. `search()` para apps de video está disponible en espacios de trabajo habilitados; los espacios sin acceso reciben `unsupported_format`. |
| [**Lusor Phones y emparejamiento personal**](https://docs.lusor.ai/help/lusor-phones) | Instancias alojadas de Cloud Android y Cloud iPhone, además de emparejamiento de iPhone personal mediante la app beta de TestFlight (iOS 17+, sin computadora en iOS 27, o Lusor for Mac en iOS 17 a 26) y emparejamiento de Android personal mediante Lusor Launcher. |

### Inicio rápido del SDK en la nube

Crea una clave de API en [app.lusor.ai](https://app.lusor.ai) en **API keys**, conecta un teléfono en **Phones** e instala `@lusor/sdk`:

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
<summary>Lo mismo con curl</summary>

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

Consulta [`packages/sdk/README.md`](packages/sdk/README.md) para ver `scrape()`, `map()`, `crawl()`, `interact()`, `lusor.device(id)`, agentes persistentes con nombre (`agents.create` y `agents.turns.create`) y `secrets` de Vault en `phone.sessions.create()`. Los proyectos npm ejecutables están en [`examples`](examples) y [`kits`](kits).

---

## ¿Qué Lusor necesito?

| Si quieres | Usa | Empieza aquí |
| --- | --- | --- |
| Ejecutar localmente en tu propio Android o iPhone con tu propia clave de modelo y sin cuenta de Lusor | `npx lusor-ai` y Lusor Local en este repositorio | [Inicio rápido en tu propio teléfono](#quickstart-on-your-own-phone-no-signup) |
| Ejecutar tareas repetibles con código determinista `phone.*` y respaldo del agente Pi | Lusor Kits y `@lusor/sdk` 2.1.0 | [Lusor Kits y App Skills](#lusor-kits-and-app-skills) |
| Delegar tareas a un agente en tu propio iPhone | La app de Lusor para iPhone en TestFlight (iOS 17+, sin computadora en iOS 27, Lusor for Mac en iOS 17 a 26) | [Unirse a la beta de TestFlight](https://testflight.apple.com/join/uk1zgamU) · [Instalar la app de iPhone](https://docs.lusor.ai/help/install-the-iphone-app) · [Conectar tu iPhone](https://docs.lusor.ai/help/connect-your-iphone) |
| Delegar tareas a un agente en tu propio teléfono Android | Lusor Launcher en el teléfono | [Conectar tu teléfono Android](https://docs.lusor.ai/help/connect-your-android) |
| Aprovisionar teléfonos alojados en la nube con Vault, SMS/Mail y Lusor Internet | Lusor Cloud en [app.lusor.ai](https://app.lusor.ai) | [Capacidades de Lusor Cloud](#lusor-cloud-capabilities) |
| Usar tus teléfonos desde Claude, ChatGPT, Cursor, Codex, Grok, Hermes o Pi | El servidor Lusor MCP o `@lusor/pi-phone-use` | [Añade Lusor a tu agente de programación](#add-lusor-to-your-coding-agent) |

## Código abierto y Lusor Cloud

| Área | Código abierto en este repositorio (MIT, BSD-3-Clause) | Lusor Cloud ([app.lusor.ai](https://app.lusor.ai)) |
| --- | --- | --- |
| CLI, SDKs y Kits | CLI `npx lusor-ai` (MIT), `@lusor/sdk` (MIT), SDK de Python `lusor` (MIT), `@lusor/pi-phone-use` (MIT), `kits/` (MIT), `skills/` (MIT), `examples/` (MIT) | La API alojada de Lusor y el servidor MCP |
| Conexiones telefónicas | Android local por Wi-Fi (`adb connect` y depuración inalámbrica), `adb` por USB y emuladores de Android; iPhone local por túnel aislado WDA (`--wda-url`), `iproxy` por USB y simuladores de iOS; cliente `--cloud` | Flotas alojadas de Cloud Android y Cloud iPhone, además de emparejamiento sin Xcode mediante la app de iPhone en TestFlight, Lusor for Mac y Lusor Launcher |
| Lectura de pantalla y rastreo | Lectura local del árbol de interfaz (`--read tree`), `--read hybrid` y `--read screen` con BYOK, rastreo multipágina en Android (`packages/local`) y valores predeterminados públicos neutros de verificación de pantalla | Lectura híbrida optimizada de pantalla, índice de apps `map` y `search` en apps de video |
| Video y grabaciones | `recording.mp4` y `steps.json` locales (`--record`), flujos ReplayKit H.264 con audio de app en iPhone y `scrape`, `crawl` e `interact --formats video` con BYOK en un solo teléfono | Live View WebRTC alojado, repeticiones de video alojadas y extracción de video en tiempo real a escala en múltiples teléfonos |
| Secretos, mensajería y red | Chrome Playwright CDP local (`lusor browser`), Herdr Mod y Layout, y paneles telefónicos de Rex (`lusor rex`) | Lusor Vault y `secrets` de 1Password, números SMS reales no-VoIP de EE. UU., buzones de Agent Mail, Lusor Internet (IPs geolocalizadas, rotativas y persistentes, BYOP SOCKS5), control GPS, `maxCredits` y facturación de espacio de trabajo |

---

## Ejecuta localmente en tu teléfono (Android o iPhone)

Lusor Local ejecuta el agente, extrae datos, rastrea y corre turnos `interact` en tu propio teléfono desde tu propia computadora. Llama a tu proveedor de modelos configurado con tu propia clave de API y no necesita cuenta de Lusor.

Requisitos:

- **Runtime.** Node 22.19 o posterior, o [Bun](https://bun.sh). Con Bun, ejecuta `bunx --bun lusor-ai`. Para añadir el comando `lusor` de forma global, ejecuta `npm install -g lusor-ai`.
- **Android.** `adb` en tu `PATH` y un teléfono Android por Wi-Fi (`adb connect` o depuración inalámbrica), `adb` por USB o un emulador de Android.
- **iPhone.** Una Mac con Xcode ejecutando el runner Lusor WebDriverAgent en [`apps/ios-wda`](apps/ios-wda) a través de un túnel aislado (`--wda-url`, como un túnel CoreDevice cifrado o un reenvío loopback por SSH), `iproxy` por USB o un simulador de iOS.
- **Clave de modelo para ejecuciones de agente.** Necesaria para `run` e `interact --prompt`. El modelo predeterminado es `deepseek/deepseek-flash` (`DEEPSEEK_API_KEY`). Pasa `--model` para otro proveedor, como `anthropic/claude-sonnet-4-6` con `ANTHROPIC_API_KEY`.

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

`devices` imprime un array JSON de teléfonos conectados, o `[]` cuando no hay ninguno. Cuando falta `adb` y ningún runner de iPhone responde, imprime un error estructurado y sale con código 2. `run`, `scrape`, `crawl` e `interact` imprimen cada uno un único objeto JSON y terminan con 0 al completarse, 1 en caso de fallo y 2 en caso de rechazo antes de ejecutarse. Omite `--device` cuando solo hay un teléfono conectado. Consulta [`packages/cli/README.md`](packages/cli/README.md) para ver cada opción, configuración de extracción de video, turnos locales `interact --code` y `--direct`, y paneles en vivo `lusor rex` en macOS.

Las ejecuciones locales solo graban video cuando pasas `--record`, guardando `recording.mp4` y `steps.json` en `./lusor-artifacts/sessions/<session id>/` (o `--artifacts <dir>`). Los archivos de grabación permanecen en tu máquina y nunca se suben a Lusor, mientras que tus proveedores configurados de modelo, visión y transcripción reciben el contenido de pantalla, fotogramas de video y audio de la app que decidas enviar.

### iPhone y simulador de iOS

Lusor Local controla un iPhone o un simulador de iOS a través del runner Lusor WebDriverAgent en [`apps/ios-wda`](apps/ios-wda).

1. En una Mac con Xcode, compila el runner usando los comandos de [`apps/ios-wda/README.md`](apps/ios-wda/README.md) e inícialo con `xcodebuild test-without-building`.
2. Accede al runner mediante un túnel aislado (un túnel CoreDevice cifrado o un reenvío loopback por SSH), por USB con `iproxy 8100 8100` (de libimobiledevice) o directamente en `http://127.0.0.1:8100` para un simulador de iOS. Se rechazan los enlaces compartidos en red LAN Wi-Fi.
3. Pasa `--wda-url` o exporta `LUSOR_WDA_URL`:

```bash
export LUSOR_WDA_URL=http://127.0.0.1:8100
npx lusor-ai devices --wda-url "$LUSOR_WDA_URL"
npx lusor-ai run "Open Settings and turn on dark mode" --wda-url "$LUSOR_WDA_URL" --record
npx lusor-ai scrape app://settings
```

Cuando no se establece ni la opción ni la variable de entorno, los comandos locales prueban `http://127.0.0.1:8100`. Para grabaciones de iPhone y `--formats video` sobre `iproxy`, reenvía los puertos 9300, 9301 y 9302 junto con el 8100 y mantén `ffmpeg` en tu `PATH`. ReplayKit Broadcast transporta audio de la app mientras esta reproduce sonido; los clips de video de Android contienen solo video.

### Ejecutar desde un clon

Instala con [Bun](https://bun.sh) y ejecuta `src/lusor-local.ts` desde `apps/agent-service`:

```bash
git clone https://github.com/lusor-ai/lusor.git
cd lusor
(cd packages/local && bun install) && (cd apps/agent-service && bun install)
cd apps/agent-service

bun run src/lusor-local.ts devices
bun run src/lusor-local.ts run "Open Settings and tell me which Android version this phone runs."
bun run src/lusor-local.ts crawl app://settings --limit 3
```

Consulta [`apps/agent-service/README.md`](apps/agent-service/README.md) para integrar `runLocal` y configurar modelos personalizados en [`config.toml`](apps/agent-service/config.toml).

### CLI nativa y crates en Rust

El workspace de Rust en `crates/` incluye tres paquetes MIT: [`crates/lusor-format`](crates/lusor-format) (formateador de pantalla con soporte para `wasm32-unknown-unknown`), [`crates/lusor-drivers`](crates/lusor-drivers) (controladores locales deterministas de Android `adb` e iPhone WebDriverAgent por loopback, además del motor de interacción por snapshots generacionales) y [`crates/lusor-cli`](crates/lusor-cli) (un binario independiente `lusor` de 3.75 MiB sin símbolos en compilaciones release con arranque en frío de 1.17 ms). El control de Android funciona por Wi-Fi (`adb connect` y depuración inalámbrica), `adb` por USB y emuladores de Android. El control de iPhone se conecta a Lusor WebDriverAgent por loopback (`http://127.0.0.1:8100`) a través de un túnel aislado (`--wda-url`), `iproxy` por USB o un simulador de iOS.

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

Consulta [`crates/lusor-cli/README.md`](crates/lusor-cli/README.md) para ver todos los subcomandos, códigos de salida y variables de entorno.

### Port experimental en Blood

[`experimental/lusor-blood`](experimental/lusor-blood) es un port experimental con licencia MIT del núcleo determinista de Lusor Local en [Blood](https://github.com/anomalyco/blood) (`0.0.22`). Blood `0.0.22` es software pre-alfa experimental. Usa la CLI `lusor-ai` en TypeScript o el binario `lusor-cli` en Rust para trabajo en producción. Este port cubre únicamente el núcleo local determinista, omite las bibliotecas de TLS y criptografía de Blood y no usa `std.Unsafe`.

Instala la cadena de herramientas oficial de Blood:

```bash
curl -fsSLO https://github.com/anomalyco/blood/raw/HEAD/tools/install/install.sh && sh install.sh
export PATH="$HOME/.blood/bin:$PATH"
```

Verifica, prueba, compila y ejecuta benchmarks dentro de `experimental/lusor-blood`:

```bash
cd experimental/lusor-blood
blood --all-errors check
blood test
blood build --release -o ./lusor-blood
./lusor-blood devices
bash bench/run.sh
```

Resultados de paridad y rendimiento en 3 vías de [`experimental/lusor-blood/BENCHMARKS.md`](experimental/lusor-blood/BENCHMARKS.md):

| Métrica | TypeScript (Bun) | Rust (`lusor-cli` / bench) | Blood (`lusor-blood`) |
| --- | ---: | ---: | ---: |
| Tamaño del binario (sin símbolos) | 102.34 MiB (runtime Bun) | 5.85 MiB CLI / 0.52 MiB bench | 1.25 MiB |
| Arranque en frío `--version` (mediana) | 22.16 ms | 1.41 ms CLI / 1.06 ms bench | 1.04 ms |
| Formato `compact` de 440 nodos (`large_catalog.xml`) | 2.84 ms | 1.16 ms | 1.07 ms |
| Paridad SHA-256 de salida (269 casos golden + 3 fixtures XML) | Línea base | Coincidencia exacta | Coincidencia exacta |

Consulta [`experimental/lusor-blood/README.md`](experimental/lusor-blood/README.md) y [`experimental/lusor-blood/BENCHMARKS.md`](experimental/lusor-blood/BENCHMARKS.md) para conocer la metodología completa y las salvedades.

---

## Qué hay en este repositorio

| Ruta | Qué es |
| --- | --- |
| [`packages/sdk`](packages/sdk) | `@lusor/sdk`, el cliente TypeScript para la API de Lusor tipado a partir de la especificación OpenAPI. MIT. |
| [`packages/sdk-python`](packages/sdk-python) | `lusor`, el cliente Python para la API de Lusor en snake case. MIT. |
| [`packages/cli`](packages/cli) | `lusor-ai`, la herramienta de línea de comandos para teléfonos locales y ejecuciones `--cloud` (`npx lusor-ai`, `bunx --bun lusor-ai` o `lusor` global). MIT. |
| [`packages/local`](packages/local) | `@lusor/local`, el controlador local de Android `adb`, controlador WDA de iPhone, lector de árbol de interfaz, `InteractEngine`, rastreador, comprobaciones de pantalla y grabador local. MIT. |
| [`apps/agent-service`](apps/agent-service) | El runner del agente móvil de Lusor basado en Pi, herramientas de teléfono, runners de scraping y rastreo, y `lusor-local`. MIT. |
| [`packages/format`](packages/format) | `@lusor/format`, que serializa elementos de pantalla como texto compacto para modelos. MIT. |
| [`packages/pi`](packages/pi) | `@lusor/pi-phone-use`, la extensión de [Pi](https://pi.dev) que lee pantallas, rastrea apps, busca en apps de video y ejecuta agentes móviles a través de Lusor Cloud. MIT. |
| [`apps/ios-wda`](apps/ios-wda) | El runner Lusor WebDriverAgent, fork de Appium WebDriverAgent v16.5.0. BSD-3-Clause. |
| [`apps/shared-adb-lib`](apps/shared-adb-lib) | Una biblioteca en Rust que valida campos de comandos y texto contra una lista de bloqueo antes de que `apps/ios-wda` los ejecute. MIT. |
| [`crates/lusor-format`](crates/lusor-format) | Formateador de pantalla en Rust idéntico byte a byte a `@lusor/format`, con objetivos nativos y `wasm32`. MIT. |
| [`crates/lusor-drivers`](crates/lusor-drivers) | Controladores locales en Rust para Android `adb` e iPhone WDA por loopback, más el `InteractEngine` determinista. MIT. |
| [`crates/lusor-cli`](crates/lusor-cli) | Binario independiente `lusor` de CLI en Rust para control local de dispositivos, diagnóstico, instalación de skills e interacción directa. MIT. |
| [`experimental/lusor-blood`](experimental/lusor-blood) | Port experimental pre-alfa en Blood `0.0.22` del núcleo determinista de Lusor Local y benchmarks comparativos en 3 vías. MIT. |
| [`kits`](kits) | Tareas ejecutables de automatización móvil orientadas a resultados con `SKILL.md`, runners tipados de `@lusor/sdk`, JSON Schemas y salidas de ejemplo verificadas. MIT. |
| [`skills`](skills) | Guías compactas en Markdown que enseñan a un agente a navegar una app específica, una carpeta por app. MIT. |
| [`skills-unverified`](skills-unverified) | App skills comunitarios y en borrador pendientes de verificación en un teléfono real. MIT. |
| [`examples`](examples) | Ejemplos ejecutables en TypeScript usando `@lusor/sdk` 2.1.0 para agentes, salida estructurada y control directo. MIT. |
| [`integrations/herdr`](integrations/herdr) | Herdr Mod y Layout para listar teléfonos, lanzar tareas de `lusor-ai` y ver pantallas en vivo junto a terminales. MIT. |
| [`integrations/rex`](integrations/rex) | Paneles telefónicos de Rex (`rexphone`) para ver y controlar pantallas locales de Android, iPhone y Lusor Cloud dentro de Superlogical Rex en macOS. MIT. |
| [`integrations/raycast`](integrations/raycast) | Extensión de Raycast para macOS para iniciar tareas en teléfonos Lusor conectados y ver el estado de las tareas, Live View de solo lectura y repeticiones. MIT. |
| [`benchmarks/androidworld`](benchmarks/androidworld) | Evidencia de la ejecución de AndroidWorld de Lusor del 9 de noviembre de 2026, incluidos los seis app skills para las apps de prueba de AndroidWorld (publicados como evidencia de benchmark; el agente de Lusor no los carga). MIT. |

## Datos de benchmark

Cada tarea de la ejecución de AndroidWorld del 9 de noviembre de 2026 está publicada para que cualquiera pueda verificar la puntuación:

- [Resultados](https://lusor.ai/benchmarks/androidworld) muestra la puntuación en ambos evaluadores, tiempos y costo.
- [Las 116 tareas](https://lusor.ai/benchmarks/androidworld/tasks) enumera el resultado, pasos y video de cada tarea.
- [Datos en bruto](https://data.lusor.ai/benchmarks/androidworld/2026-11-09/index.json) proporciona `task.json`, `steps.json` y video para cada tarea, junto con [SHA256SUMS](https://data.lusor.ai/benchmarks/androidworld/2026-11-09/SHA256SUMS).
- [lusor-ai/androidworld](https://github.com/lusor-ai/androidworld) publica el método, resultados por tarea y datos de pasos en un solo repositorio.

Esa puntuación de 116/116 provino de la compilación de producción de Lusor del 9 de noviembre de 2026 con DeepSeek V4.1 Flash (low effort). La CLI de código abierto y el runner local de este repositorio son un lanzamiento independiente y no han sido sometidos a benchmark.

## Recursos

- [Documentación](https://docs.lusor.ai)
- [Artículo de arquitectura Built on Pi](https://lusor.ai/blog/built-on-pi)
- [Referencia de API](https://docs.lusor.ai/api-reference/introduction)
- [Registro de cambios del SDK](packages/sdk/CHANGELOG.md)
- [Centro de ayuda](https://docs.lusor.ai/help)
- [Lista de espera de Lusor Earn](https://lusor.ai/earn) para alojar teléfonos de repuesto, racks móviles y la integración de marca blanca próximamente disponible

## Contribuir

Los issues y pull requests son bienvenidos, especialmente nuevos Kits y App Skills. Lee primero [CONTRIBUTING.md](CONTRIBUTING.md). Para reportar una vulnerabilidad, consulta [SECURITY.md](SECURITY.md).

## Uso responsable

Usa Lusor únicamente con cuentas y apps que tengas permiso para usar y respeta los términos de cada app. Los App skills y Kits cubren la navegación y el uso legítimo de las apps; no se aceptan envíos que eludan la seguridad, los límites de tasa o los términos de una app.

## Licencia

La raíz del repositorio, `packages/cli`, `packages/local`, `apps/agent-service`, `apps/android-engine`, `apps/android-app`, `packages/sdk`, `packages/sdk-python`, `packages/pi`, `packages/format`, `apps/shared-adb-lib`, `crates/*`, `experimental/lusor-blood`, `integrations/*`, `plugins`, `examples`, `challenges`, `skills`, `kits`, `skills-unverified`, `benchmarks` y `docs` están licenciados bajo la Licencia MIT (consulta [LICENSE](LICENSE)). `apps/ios-wda` es un fork de WebDriverAgent bajo la Licencia BSD 3-Clause en [`apps/ios-wda/LICENSE`](apps/ios-wda/LICENSE). [NOTICE](NOTICE) enumera todas las licencias del repositorio, incluido el código de terceros.

---

[Sitio web](https://lusor.ai) · [Docs](https://docs.lusor.ai) · [Earn](https://lusor.ai/earn) · [Discord](https://discord.gg/9tET4gQPV4) · [X](https://x.com/lusor_ai) · [Privacidad](https://lusor.ai/privacy) · [Términos](https://lusor.ai/terms)
