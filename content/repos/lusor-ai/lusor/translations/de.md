[![Lusor: Bringe Agenten aufs Smartphone. Echte Cloud-iPhones und Androids. Open Source.](.github/assets/lusor-readme-header.png)](https://youtu.be/lK5igqFrYGY)

<p align="center">
  <a href="https://trendshift.io/repositories/401314?utm_source=repository-badge&amp;utm_medium=badge&amp;utm_campaign=badge-repository-401314" target="_blank" rel="noopener noreferrer"><img src="https://trendshift.io/api/badge/repositories/401314" alt="lusor-ai/lusor | Trendshift" width="250" height="55"/></a>
</p>

<p align="center">
  <a href="https://youtu.be/lK5igqFrYGY"><strong>Produktvideo ansehen</strong></a>
</p>

<p align="center">
  <a href="https://docs.lusor.ai"><img src="https://badgen.net/badge/docs/docs.lusor.ai/111111" alt="Docs"></a>
  <a href="https://www.npmjs.com/package/@lusor/sdk"><img src="https://badgen.net/npm/v/@lusor/sdk?color=111111&label=%40lusor%2Fsdk" alt="@lusor/sdk auf npm"></a>
  <a href="https://www.npmjs.com/package/lusor-ai"><img src="https://badgen.net/npm/v/lusor-ai?color=111111&label=lusor-ai" alt="lusor-ai auf npm"></a>
  <a href="NOTICE"><img src="https://badgen.net/badge/license/MIT/111111" alt="MIT-Lizenz"></a>
  <a href="https://github.com/lusor-ai/lusor"><img src="https://badgen.net/github/stars/lusor-ai/lusor?color=111111&label=stars" alt="GitHub Stars"></a>
</p>

<p align="center">
  <a href="https://x.com/lusor_ai"><img src="https://img.shields.io/badge/Follow%20on%20X-000000?style=for-the-badge&logo=x&logoColor=white" alt="Auf X folgen"></a>
  <a href="https://discord.gg/9tET4gQPV4"><img src="https://img.shields.io/badge/Join%20the%20Discord-5865F2?style=for-the-badge&logo=discord&logoColor=white" alt="Dem Discord beitreten"></a>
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

**Steuere echte iPhone- und Android-Apps aus Claude, ChatGPT, Cursor, Codex, Grok, Hermes oder Pi – oder direkt aus dem Code mit `@lusor/sdk` und `npx lusor-ai`.** Simulatoren testen die Apps, die du entwickelst. Lusor führt die echten Apps aus, die Menschen im Alltag nutzen. iOS-Simulatoren starten selbst kompilierte Apps ohne App-Store-Installationen oder angemeldeten Nutzerzustand; Lusor scrapt, crawlt und interagiert mit echten iOS- und Android-Apps auf deinem eigenen Smartphone oder auf einem Lusor Phone in der Cloud. Führe deterministische `phone.*`-Skripte aus, wenn ein Ablauf bekannt ist, weiche auf einen KI-Agenten aus, wenn sich Bildschirme ändern, oder verbinde Playwright per CDP mit Chrome auf Android.

| Starte mit | Befehl oder URL |
| --- | --- |
| Lokale CLI | `npx lusor-ai` |
| Remote-MCP | `https://mcp.lusor.ai/mcp` |
| Kits und App Skills | `npx skills add lusor-ai/lusor` |

- **Lokale Android-CLI.** Führe `npx lusor-ai` über WLAN (`adb connect` oder Wireless Debugging), USB-`adb` oder einen Android-Emulator aus – ganz ohne Mac und ohne Lusor-Konto.
- **Lokale iPhone-CLI.** Um `npx lusor-ai` lokal auf dem iPhone auszuführen, brauchst du einen Mac mit Xcode, der den Lusor WebDriverAgent-Runner über einen isolierten Tunnel (`--wda-url`), USB-`iproxy` oder einen iOS-Simulator betreibt.
- **Persönliche iPhone-Kopplung unter iOS 27.** Die TestFlight-Beta-App koppelt ein iPhone per WLAN ohne Computer und erfordert ein Lusor-Konto. Unter iOS 17 bis 26 erfolgt die Kopplung über Lusor for Mac.
- **Lusor Cloud Phones.** Gehostete Cloud-Android-Smartphones ($40/Monat pro Gerät) benötigen keine lokale Hardware und setzen ein Lusor-Konto samt Tarif voraus.
- **Lusor Earn (Pilot-Warteliste).** Bewirb dich unter [lusor.ai/earn](https://lusor.ai/earn), wenn du im Pilotprogramm Ersatz-Smartphones oder mobile Racks hosten möchtest. Lokale CLI-Tools registrieren niemals ein Smartphone.
- **Optionale lokale Aufzeichnungen.** Lokale CLI-Läufe zeichnen Videos nur auf, wenn du `--record` angibst, und speichern `recording.mp4` sowie `steps.json` auf deinem Rechner.
- **AndroidWorld-Benchmark.** Der Produktions-Build von Lusor vom 9. November 2026 erreichte 116/116 in AndroidWorld mit dem Grader von Mobilerun und 114/116 mit dem Original-Grader von Google, bei einem Median von 48,2 s pro Aufgabe und $2,95 gesamten Modellkosten. Siehe [AndroidWorld-Ergebnisse](https://lusor.ai/benchmarks/androidworld). Die Open-Source-CLI und der lokale Runner in diesem Repository wurden nicht gebenchmarkt.

[Docs](https://docs.lusor.ai) · [llms.txt](https://docs.lusor.ai/llms.txt) · [Earn](https://lusor.ai/earn) · [Lusor im Vergleich](#how-lusor-compares)

Gib diesem Repository einen Stern, um über neue Releases auf dem Laufenden zu bleiben.

## Einrichtung mit deinem KI-Agenten (1 Prompt)

Füge diesen Prompt in Claude Code, Codex, Cursor, ChatGPT, Grok, Hermes, OpenCode oder Pi ein:

```text
Set up Lusor for my iPhone or Android. Read https://lusor.ai/agent-onboarding/SKILL.md, help me connect my phone locally or through Lusor MCP, then verify the connection by reading one screen in Settings. Ask before changing configuration or spending credits.
```

Vollständige Anleitung: [onboarding.md](onboarding.md) · [lusor.ai/agent-onboarding/SKILL.md](https://lusor.ai/agent-onboarding/SKILL.md)

## Aufbauend auf Pi

Lusor läuft auf der [Pi](https://pi.dev)-Coding-Agent-Runtime (`@earendil-works/pi-coding-agent`). Eine gemeinsame `InteractEngine`-Schnittstelle verbindet Coding-Agenten, `@lusor/sdk` und `npx lusor-ai` mit deterministischen `phone.*`-Skripten, generationenbasierten `{ ref, seq }`-Snapshot-Referenzen und echten Android- sowie iPhone-Treibern. Lies den Architekturbeitrag unter [lusor.ai/blog/built-on-pi](https://lusor.ai/blog/built-on-pi).

```text
Coding agent / @lusor/sdk / npx lusor-ai
  -> Pi agent loop + InteractEngine narrow waist
  -> phone.* code + generational { ref, seq } snapshot refs
  -> Android driver (Wi-Fi, USB, Emulator) | iPhone driver (tunnel WDA, USB, Simulator)
  -> Or Lusor Cloud (hosted Android/iPhone, Vault, SMS/Mail, Lusor Internet)
```

## Schnellstart auf deinem eigenen Smartphone (ohne Registrierung)

Führe Lusor lokal auf einem echten Smartphone ohne Lusor-Konto aus. Die lokale Steuerung funktioniert mit Android über WLAN (`adb connect` und Wireless Debugging), USB-`adb` und Android-Emulatoren sowie mit dem iPhone über einen isolierten Tunnel-WebDriverAgent (`--wda-url`, etwa einen verschlüsselten CoreDevice-Tunnel oder eine SSH-Loopback-Weiterleitung), USB-`iproxy` und iOS-Simulatoren.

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

Beispielausgabe von `npx lusor-ai devices`:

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

Beispielausgabe von `npx lusor-ai scrape app://settings --formats markdown`:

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

### Lusor zu deinem Coding-Agenten hinzufügen

Installiere alle Lusor Kits und App Skills mit einem einzigen Befehl in deinem Coding-Agenten:

```bash
npx skills add lusor-ai/lusor
```

Verbinde deine Smartphones über den Lusor-MCP-Server unter `https://mcp.lusor.ai/mcp` mit KI-Apps (du meldest dich mit deinem Lusor-Konto an, sodass die KI-App nie einen Schlüssel zu Gesicht bekommt), oder installiere die MIT-lizenzierte Pi-Erweiterung `@lusor/pi-phone-use` aus [`packages/pi`](packages/pi).

| App | Lusor hinzufügen |
| --- | --- |
| [Claude Code](https://docs.lusor.ai/connect/claude) | `claude mcp add --transport http lusor https://mcp.lusor.ai/mcp` |
| [Codex](https://docs.lusor.ai/connect/codex) | `codex mcp add lusor --url https://mcp.lusor.ai/mcp`, dann `codex mcp login lusor` |
| [Pi](https://docs.lusor.ai/connect/pi) | `pi mcp add lusor --url https://mcp.lusor.ai/mcp`, dann `pi mcp login lusor` (oder `@lusor/pi-phone-use`) |
| [Hermes](https://docs.lusor.ai/connect/hermes) | `hermes mcp add --url https://mcp.lusor.ai/mcp --auth oauth lusor` |
| [Cursor](https://docs.lusor.ai/connect/cursor) | [Lusor zu Cursor hinzufügen](cursor://anysphere.cursor-deeplink/mcp/install?name=lusor&config=eyJ1cmwiOiJodHRwczovL21jcC5sdXNvci5haS9tY3AifQ==) |
| [Claude](https://docs.lusor.ai/connect/claude), [ChatGPT](https://docs.lusor.ai/connect/chatgpt), [Grok](https://docs.lusor.ai/connect/grok) | Füge einen benutzerdefinierten Connector mit `https://mcp.lusor.ai/mcp` hinzu |

Für Coding-Agenten, die die Dokumentation direkt lesen, verweise sie auf [docs.lusor.ai/llms.txt](https://docs.lusor.ai/llms.txt) und [Docs for AI agents](https://docs.lusor.ai/connect/for-agents).

---

## Lusor Kits und App Skills

Dieses Repository trennt das Wissen zur mobilen Automatisierung in zwei MIT-lizenzierte Ebenen:

- **App Skills ([`skills/`](skills)).** Kompakte Navigationshandbücher pro App, die einem Agenten beibringen, wo sich Bedienelemente befinden, welche Schritte funktionieren und welche Fallstricke in einer bestimmten App zu vermeiden sind.
- **Lusor Kits ([`kits/`](kits)).** Ausführbare, ergebnisorientierte Jobs, die deterministische `phone.*`-Skripte, Pi-Agenten-Fallback bei abweichenden Bildschirmen, deklarierte Berechtigungen und Pause-Gates, ein JSON-Schema (`output.schema.json`) sowie verifizierte Ausgaben echter Smartphones (`sample-output.json`) kombinieren.

### Verfügbare Kits

| Kit | Berechtigungen | Pause-Gate | Rückgabewerte |
| --- | --- | --- | --- |
| [`mobile-qa-checkout`](kits/mobile-qa-checkout) | `read`, `act` | Stoppt in der Checkout-Übersicht vor dem Tippen auf Finish, sofern nicht ausdrücklich angefordert | Einzelpositionen, Zwischensumme, Steuern, Gesamtbetrag, `finishVisible` und `finishTapped` |
| [`amazon-price-compare`](kits/amazon-price-compare) | `read` | Schreibgeschützt; legt niemals etwas in den Warenkorb und bestellt nie ohne ausdrückliche Aufforderung | Buy-Box-Preis, Listenpreis, Bewertung, Anzahl der Rezensionen und sortierte Neu-/Gebrauchtangebote |
| [`airbnb-stay-finder`](kits/airbnb-stay-finder) | `read` | Schreibgeschützt; bucht niemals und kontaktiert keine Gastgeber ohne ausdrückliche Aufforderung | Sortierte Unterkünfte unterhalb eines Nachtpreislimits mit angezeigtem Gesamtpreis vs. Preis pro Nacht |
| [`tiktok-video-research`](kits/tiktok-video-research) | `read` | Schreibgeschützt; liket, kommentiert oder folgt niemals ohne ausdrückliche Aufforderung | Anzeigename des Creators, Beschreibung, Interaktionszahlen, Sponsoring-Kennzeichnung und strukturierte Erkenntnisse |
| [`social-trend-to-mobile-action`](kits/social-trend-to-mobile-action) | `read`, `act` | Schreibgeschützte Profilprüfung; abonniert, folgt, liket, kommentiert oder sendet niemals DMs ohne ausdrückliche Aufforderung | Sortierte `/v1/search`-Videoentdeckung, Auswahl des Top-Creators und native Kanal-/Profildetails (`writeActionExecuted: false`) |
| [`authenticated-purchase`](kits/authenticated-purchase) | `read`, `act`, `transact` | Prompt-gesteuerter Freigabe-Checkpoint (`awaiting_human`) vor dem Absenden einer Bestellung, inklusive Runner-Prüfung von `MAX_TOTAL_USD` vor dem Senden von `approve`; Vault-Secrets erreichen niemals das Modell | Belegzusammenfassung, Artikelpreis, Steuern, Gesamtbetrag, Freigabestatus und Aufzeichnungsreferenz |

### Abgestufte Ausführung mit `@lusor/sdk` 2.1.0

Starte schnell mit deterministischem `phone.*`-Code und generationenbasierten `{ ref, seq }`-Snapshot-Referenzen. Ändert sich ein Bildschirm mitten im Schritt, stoppt `StaleRefError` den veralteten Tap, damit dein Skript `phone.snapshot()` neu einlesen kann. Wenn sich das Layout stärker ändert, als das Skript handhaben kann, übergib die laufende Sitzung unter derselben Task-ID direkt an den Pi-Agenten.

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

Verifizierte Ausgabe des vollständigen [`mobile-qa-checkout`](kits/mobile-qa-checkout)-Kit-Runners, der vor dem Erreichen der Übersicht die Checkout-Daten in Swag Labs ausfüllt, aus [`kits/mobile-qa-checkout/sample-output.json`](kits/mobile-qa-checkout/sample-output.json):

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

## Weitere Demos auf echten Smartphones

Diese geschnittenen iPhone-Clips kombinieren bereinigte Schrittauszüge der ursprünglichen Durchläufe mit separaten Beispielausgaben der Kits. Bei der lokalen Ausführung mit `--record` wird das Aktionsprotokoll als `steps.json` neben `recording.mp4` gespeichert.

### TikTok-Suche nach Startup-Marketing

Lusor sucht auf TikTok nach Startup-Marketing-Tipps und schaut sich ein Video an.

https://github.com/user-attachments/assets/9ab62e8a-730e-4e4d-b339-a67a0677f424

[Kit-Runner](kits/tiktok-video-research/run.ts) · [Beispiel-Kit-Ausgabe](kits/tiktok-video-research/sample-output.json) · [Bereinigte Ausführungsschritte](kits/tiktok-video-research/sample-steps.json)

### Airbnb-Unterkunftssuche in Alfama, Lissabon

Lusor sucht bei 4-facher Geschwindigkeit nach Airbnb-Unterkünften in Alfama, Lissabon mit einem Preislimit von $180 pro Nacht. Das separate Kit-Beispiel verwendet ein Limit von $120.

https://github.com/user-attachments/assets/d912aba7-9e8c-4021-989f-c1b9d491700b

[Kit-Runner](kits/airbnb-stay-finder/run.ts) · [Beispiel-Kit-Ausgabe](kits/airbnb-stay-finder/sample-output.json) · [Bereinigte Ausführungsschritte](kits/airbnb-stay-finder/sample-steps.json)

---

## Warum Lusor

- **116/116 in AndroidWorld.** Benchmark von Google Research mit 116 Aufgaben über 20 Android-Apps, bewertet mit Mobileruns Fork des Graders. Dieses Ergebnis wurde am 9. November 2026 mit dem Produktions-Build von Lusor gemessen; die Open-Source-CLI und der lokale Runner in diesem Repository wurden nicht gebenchmarkt. [Ergebnisse](https://lusor.ai/benchmarks/androidworld)
- **48,2 s Median pro Aufgabe, $2,95 gesamte Modellkosten für alle 116 Aufgaben.** Gemessene Modellkosten über den vollständigen Produktionslauf vom 9. November 2026, einschließlich Hilfsprüfungen.
- **Präfixfreundliches Prompt-Caching.** Die festblockbasierte Kontextausdünnung hält die neuesten 2 UI-Lesevorgänge und den neuesten Screenshot vollständig und verdichtet ältere Blöcke (8 UI-Lesevorgänge oder 2 Screenshots auf einmal) zu kurzen Textzusammenfassungen, sodass die Prompt-Caches der Modelle über lange Läufe hinweg warm bleiben.
- **Menschliche Übergabe und Vault-Secret-Isolation.** Agenten pausieren sauber über `request_human` bei unklaren Entscheidungen und über `request_secret` für Passwörter oder 2FA-Codes. In Lusor-Cloud-Sitzungen werden gespeicherte `secrets` aus Lusor Vault und 1Password über `type_secret` direkt in Smartphone-Felder getippt, ohne in den Modellkontext zu gelangen.
- **Keine lokale Telemetrie.** `npx lusor-ai` und `@lusor/local` enthalten kein Analytics-SDK, keine Nutzungs-Beacons und keine Hintergrund-Phone-Home-Aufrufe. Lokale Aufgabenläufe kommunizieren nur mit deinem verbundenen Smartphone und deinem eigenen Modellanbieter; sonstige externe Netzwerkaufrufe erfolgen nur, wenn du explizit Skills installierst oder `--cloud` aktivierst.
- **Dein Smartphone oder ein Cloud-Smartphone.** Führe alles auf deinem eigenen Android-Gerät oder iPhone aus, oder stelle gehostete Lusor Phones in der Cloud bereit.
- **Deterministische Skripte plus Agenten-Fallback.** Nutze `phone.*`-Code-Turns mit generationenbasierten `{ ref, seq }`-Referenzen bei vorhersehbaren Bildschirmen und eskaliere an einen Pi-Agenten-Turn, wenn eine App abweicht.
- **Sieben KI-Apps, eine Einrichtung.** Verbinde Claude, ChatGPT, Cursor, Codex, Grok, Hermes oder Pi über MCP, oder installiere Kits und App Skills mit `npx skills add lusor-ai/lusor`.

---

## Lusor im Vergleich

| Framework | Nativer Android- + iOS-Baum (keine Mirroring-Bindung) | Pi-Agent + `phone.*`-Skripte + `{ ref, seq }` | Strukturiertes App-Scraping (`scrape`/`crawl`/`map`) & Video | Prompt-Cache-Schleife, `request_human` & Vault | Keine lokale Telemetrie | Echte Cloud-Smartphones + Proxys/SMS/Mail |
| --- | --- | --- | --- | --- | --- | --- |
| **Lusor** | ✓ Native UI-Bäume für Android (`adb` per WLAN, USB, Emulator) und iOS (WDA-Tunnel, USB, Simulator), plus WLAN-Kopplung unter iOS 27. | ✓ Pi-Runtime + `codemode`, flache `phone.*`-Skripte und generationenbasierte `{ ref, seq }`-Referenzen (`StaleRefError`) auf Android und iOS. | ✓ Lokales `scrape`, `crawl` und `--formats video` (iOS ReplayKit H.264 + App-Audio; Android-Clips). Die Cloud ergänzt `map` und Video-`search()`. | ✓ Festblockbasierte Kontextausdünnung für Prompt-Caches, `request_human` / `request_secret`-Pausen und Cloud-Vault-/1Password-`type_secret`-Isolation. | ✓ Kein Analytics-SDK und keine Phone-Home-Beacons in `npx lusor-ai` oder `@lusor/local`. | ✓ Gehostete Android- und iPhone-Flotten, Geo-/rotierende/statische IPs und BYOP SOCKS5, echte US-SMS-Nummern und Agent Mail. |
| **`phone-harness`** | Teilweise. Android über `adb`; lokales iPhone setzt auf macOS iPhone Mirroring oder experimentelles AirPlay/Bluetooth BetterMirroring mit OCR/Screenshots. | ✗ Python-Helfer-CLI (`screenshot()`, `tap()`, `find_text()`), gesteuert durch externe Agenten; keine Agent-Runtime und keine generationenbasierten `{ ref, seq }`-Referenzen. | ✗ Nur Bildschirmaufnahme und OCR-/Vision-Lesen; kein `scrape`, `crawl`, `map` oder Video-/Audio-Extraktion. | ✗ Keine Prompt-Cache-Ausdünnungsschleife, kein `request_human` / `request_secret`-Pausenprotokoll und kein isolierter Credential-Vault. | ✗ Opt-out-Produktanalytik-CLI-Telemetrie standardmäßig aktiviert (`DO_NOT_TRACK=1` deaktiviert sie; Cloud-Aufrufe senden `X-Install-Id`). | Teilweise. Gehostete Cloud-Android-Emulatoren und iPhones mit optionaler eSIM; kein Agent Mail und kein integriertes Proxy-Routing pro Smartphone. |
| **Glasshand** | ✗ Closed-Source-API zur Miete von iPhone und Mac, gesteuert über HTTPS-REST, einen Control-WebSocket und JPEG-Screenshots (kein Android, kein lokaler Open-Source-Treiber). | ✗ Geräte-Miet-API für externe Agenten über HTTPS-REST und WebSocket; keine eingebettete Agent-Runtime, keine deterministischen `phone.*`-Skripte und keine `{ ref, seq }`-Referenzen. | ✗ Gehostete Gerätesteuerung und JPEG-Screenshot-API; kein `scrape`, `crawl`, `map` oder Video-Abruf. | ✗ Keine Agentenschleife, keine Prompt-Cache-Ausdünnung, kein `request_human`-Pausen-Tool und kein isolierter Credential-Vault. | ✗ Ausschließlich Closed-Source-Hosted-Service; keine lokale Open-Source-CLI. | Teilweise. Gehostete dedizierte iPhones und Macs mit optionaler eSIM/SMS; kein Cloud-Android, kein Agent Mail und kein Proxy-Routing pro Smartphone. |
| **Callstack `agent-device`** | ✓ Native Barrierefreiheitsbäume auf Android- und iOS-Geräten, Emulatoren und Simulatoren. | Teilweise. Liefert `@e2`-Refs, `--settle`-Diffs und `.ad`-/Maestro-YAML-Replays über CLI, MCP und Node-API; keine Agent-Runtime und keine generationenbasierten `seq`-Prüfungen. | Teilweise. Unterstützt Videoaufzeichnung von Sitzungen (`record` / `--record-video`); kein `scrape`, `crawl`, `map` oder strukturierte App-Datenextraktion. | ✗ Nur Gerätetreiber-Ebene; keine Agentenschleife, keine Prompt-Cache-Ausdünnung, kein `request_human` und kein Vault. | ✓ Lokale Open-Source-CLI, MCP-Server und Node-Client ohne integrierte Nutzungstelemetrie. | Teilweise. Direkte Drittanbieter-Plugins (etwa TestMu AI) unterstützen gehostete echte und virtuelle Geräte, während DeviceRouter (Early Access) virtuelle Simulatoren und Emulatoren routet; keine integrierten Proxys, SMS oder Mail. |
| **Mobilerun (`droidrun/mobilerun`)** | ✓ Native Android- (Portal-Barrierefreiheitsdienst) und iOS-Treiber. | Teilweise. Eigene Python-Erweiterungen (`@tool`), `phone.tap_text()` / `agent.do()` und JSONL-Makro-Replay mit Screen-Fingerprints samt Agenten-Übergabe; keine Pi-Runtime, kein Codemode-REPL und keine `{ ref, seq }`-Referenzen. | Teilweise. Prompt-basierte Pydantic-`output_schema=`-Extraktion; kein `scrape`, `crawl`, `map` oder Video-Abruf. | Teilweise. `mobilerun-agents` v0.2.5 hält aktuelle Bildschirme bei Nicht-Marker-Anbietern cachefähig (Claude ausgenommen) und ergänzt `request_user_action`-CAPTCHA-Pausen sowie Credential-Masking, ohne festblockbasierte Bildschirmausdünnung oder `request_secret`-Eingabe auf dem Gerät. | ✗ Opt-out-Nutzungstelemetrie standardmäßig aktiviert (`DO_NOT_TRACK=1` deaktiviert sie). | Teilweise. Gehostete Cloud-Android- und iOS-Flotten, verwaltete Connect- und BYO-SOCKS5-Proxys (mit `smartIp`) sowie `Mailboxes`; keine integrierten echten US-SMS-Nummern. |
| **Mobile Next `mobile-mcp`** | ✓ Native Barrierefreiheitsbäume und Screenshots für Android (`adb`) und iOS (`WDA` / `simctl`). | ✗ Fokussierter MCP-Server mit Koordinatenklicks und Element-Refs; keine Agent-Runtime, kein deterministisches Skript-SDK und keine generationenbasierten `seq`-Prüfungen. | Teilweise. Gespeicherte Bildschirmaufnahmen (`mobile_start_screen_recording`), Logs und Absturzberichte; kein `scrape`, `crawl`, `map` oder strukturierte App-Datenextraktion. | ✗ Zustandslose MCP-Gerätebrücke; keine Agentenschleife, keine Prompt-Cache-Ausdünnung, kein `request_human` und kein Vault. | ✗ Erfasst standardmäßig anonyme Nutzungstelemetrie (Opt-out über `MOBILEMCP_DISABLE_TELEMETRY=1` oder `DO_NOT_TRACK=1`). | Teilweise. Optionales Mobile Next Cloud bietet gehostete echte iOS- und Android-Geräte; keine integrierten Proxys pro Smartphone, SMS oder Agent Mail. |
| **Midscene.js** | ✗ Ausschließlich visionbasierte Screenshot-Steuerung auf Android und iOS; verzichtet bewusst auf Barrierefreiheitsbäume und Selektoren. | ✗ Vision-E2E-Runner in YAML und JavaScript (`act`, `tap`, `query`); keine Pi-Runtime, keine `phone.*`-Skripte und keine `{ ref, seq }`-Referenzen. | Teilweise. `query()` liest einen sichtbaren Bildschirm; kein `scrape`, `crawl`, `map` oder Video-Abruf. | ✗ E2E-Test-Runner ohne festblockbasierte Prompt-Cache-Ausdünnung, `request_human` oder Vault-Isolation. | ✓ Lokaler Open-Source-Runner, der dein konfiguriertes Vision-Modell aufruft. | ✗ Nur lokale Geräte und Emulatoren; keine gehostete Cloud-Smartphone-Flotte, Proxys, SMS oder Mail. |
| **Minitap `mobile-use`** | Teilweise. Das lokale Setup unterstützt Android-Geräte und -Emulatoren (einschließlich des reinen Android-Docker-Schnellstarts) sowie iOS-Simulatoren über `fb-idb` unter macOS, aber keine lokalen echten iPhones. | ✗ Natürlichsprachliche Python-LangGraph-Agentenschleife; kein deterministisches `phone.*`-SDK und keine `{ ref, seq }`-Referenzen. | Teilweise. Prompt-basierte `--output-description`-JSON-Ausgabe; kein `scrape`, `crawl`, `map` oder Video-Abruf. | ✗ Keine festblockbasierte Prompt-Cache-Ausdünnung, kein `request_human` / `request_secret`-Pausenablauf und keine Vault-Isolation. | ✗ Liefert Opt-out-Nutzungstelemetrie (`MOBILE_USE_TELEMETRY_ENABLED=false` deaktiviert sie). | Teilweise. Optionale gehostete Cloud-Geräte; keine integrierte Agent Mail und keine Proxy- und SMS-Suite pro Smartphone. |

Nutze `agent-device` oder Midscene.js, wenn du vor allem QA und E2E-Tests für eigene Apps brauchst, `mobile-mcp` für eine minimale MCP-Gerätebrücke oder Glasshand, wenn du nur einen gemieteten Mac oder ein iPhone über HTTP benötigst. Nutze Lusor, wenn du einen Closed-Loop-Pi-Agenten mit Prompt-Cache-Ausdünnung, deterministische `phone.*`-Skripte mit generationenbasierten Refs, strukturiertes App-Scraping und Video-Lesen, Vault-isolierte menschliche Übergabe, keine lokale Telemetrie und optional echte Cloud-Smartphones in einem Stack willst.

---

## Funktionen der Lusor Cloud

Lusor Cloud ([app.lusor.ai](https://app.lusor.ai)) betreibt gehostete Android- und iPhone-Flotten, gekoppelte persönliche Smartphones und die vollständige Lusor-API.

| Funktion | Was enthalten ist |
| --- | --- |
| [**Vault und 1Password-`secrets`**](https://docs.lusor.ai/agents/answer-the-agent#use-saved-secrets) | Speichere Workspace-Zugangsdaten in Lusor Vault oder verbinde ein 1Password-Dienstkonto. Übergib Secret-Namen in `secrets` (zum Beispiel `["amazon.email", "amazon.password"]`), und Lusor tippt Passwörter sowie Einmalcodes direkt in das Eingabefeld auf dem Smartphone, sodass keine Werte in den Modellkontext gelangen. |
| [**SMS-Telefonnummern und Agent Mail**](https://docs.lusor.ai/phones/phone-numbers-and-email) | Echte US-amerikanische Non-VoIP-Nummern für eingehende SMS (`real_sim`), `voip`-Nummern und Agent-Mail-Postfächer. Lies eingehende SMS und E-Mails über die Workspace-API aus. |
| [**Lusor Internet und GPS**](https://docs.lusor.ai/phones/internet-and-static-ip) | Exit-IP pro Smartphone nach Land, Bundesstaat, Stadt, Festnetz- oder Mobilfunknetz sowie ASN. Unterstützt rotierende IPs (auf Abruf oder zeitgesteuert), persistente statische IPs, eigene SOCKS5-Proxys (in der Lusor-App konfiguriert) sowie die Steuerung von [GPS-Standort und Zeitzone](https://docs.lusor.ai/phones/location-and-timezone). |
| [**Live View, Aufzeichnungen und `awaiting_human`**](https://docs.lusor.ai/phones/live-view) | Öffne schreibgeschützte `liveViewUrl`-Links für Läufe, sofern für deinen Tarif und dein Gerät verfügbar. Die verlinkte WebRTC-Stream-API gilt für selbst gekoppelte Smartphones; gehostete Smartphones mit API-Schlüsseln liefern am rohen WebRTC-Stream-Endpunkt `403`. Spiele Videoaufzeichnungen und Aktionszeitleisten ab und pausiere Läufe im Zustand `awaiting_human` (`hitl_requested`), bis ein Mensch über `session.answer()` oder die Lusor-App antwortet. |
| [**Ausgabenlimits und Passcode-Verweigerung**](https://docs.lusor.ai/billing/credits-and-minutes) | Setze `maxCredits` für `agent()`-Läufe, um die Gesamtausgaben für KI, Cloud-Phone-Minuten und Aufzeichnungen zu deckeln (`stopReason: "credit_limit_reached"`). Passcode- und Face-ID-Abfragen werden automatisch verweigert und niemals ausgefüllt (`passcode_prompt` und `haltOnInterruption`). |
| [**App-Daten-API und Agenten**](https://docs.lusor.ai/core/overview) | Single-Call-Funktionen `agent()`, `scrape()`, `map()`, `crawl()`, `interact()` (Code-, Direct- oder Prompt-Turns), strukturierte JSON-Schema-Ausgabe und persistente benannte Agenten. Video-App-`search()` ist in freigeschalteten Workspaces verfügbar; Workspaces ohne Zugriff erhalten `unsupported_format`. |
| [**Lusor Phones und persönliche Kopplung**](https://docs.lusor.ai/help/lusor-phones) | Gehostete Cloud-Android- und Cloud-iPhone-Instanzen sowie persönliche iPhone-Kopplung über die TestFlight-Beta-App (iOS 17+, ohne Computer unter iOS 27 oder über Lusor for Mac unter iOS 17 bis 26) und persönliche Android-Kopplung über den Lusor Launcher. |

### Cloud-SDK-Schnellstart

Erstelle in [app.lusor.ai](https://app.lusor.ai) unter **API keys** einen API-Schlüssel, verbinde unter **Phones** ein Smartphone und installiere `@lusor/sdk`:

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
<summary>Dasselbe mit curl</summary>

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

Siehe [`packages/sdk/README.md`](packages/sdk/README.md) für `scrape()`, `map()`, `crawl()`, `interact()`, `lusor.device(id)`, benannte persistente Agenten (`agents.create` und `agents.turns.create`) sowie Vault-`secrets` in `phone.sessions.create()`. Ausführbare npm-Projekte findest du in [`examples`](examples) und [`kits`](kits).

---

## Welches Lusor brauche ich?

| Du möchtest | Nutze | Starte hier |
| --- | --- | --- |
| Lokal auf deinem eigenen Android-Gerät oder iPhone mit eigenem Modellschlüssel und ohne Lusor-Konto arbeiten | `npx lusor-ai` und Lusor Local in diesem Repository | [Schnellstart auf deinem eigenen Smartphone](#quickstart-on-your-own-phone-no-signup) |
| Wiederholbare Jobs mit deterministischem `phone.*`-Code und Pi-Agenten-Fallback ausführen | Lusor Kits und `@lusor/sdk` 2.1.0 | [Lusor Kits und App Skills](#lusor-kits-and-app-skills) |
| Aufgaben an einen Agenten auf deinem eigenen iPhone übergeben | Die Lusor-iPhone-App auf TestFlight (iOS 17+, ohne Computer unter iOS 27, Lusor for Mac unter iOS 17 bis 26) | [TestFlight-Beta beitreten](https://testflight.apple.com/join/uk1zgamU) · [iPhone-App installieren](https://docs.lusor.ai/help/install-the-iphone-app) · [iPhone verbinden](https://docs.lusor.ai/help/connect-your-iphone) |
| Aufgaben an einen Agenten auf deinem eigenen Android-Smartphone übergeben | Lusor Launcher auf dem Smartphone | [Android-Smartphone verbinden](https://docs.lusor.ai/help/connect-your-android) |
| Gehostete Cloud-Smartphones mit Vault, SMS/Mail und Lusor Internet bereitstellen | Lusor Cloud unter [app.lusor.ai](https://app.lusor.ai) | [Funktionen der Lusor Cloud](#lusor-cloud-capabilities) |
| Deine Smartphones aus Claude, ChatGPT, Cursor, Codex, Grok, Hermes oder Pi nutzen | Den Lusor-MCP-Server oder `@lusor/pi-phone-use` | [Lusor zu deinem Coding-Agenten hinzufügen](#add-lusor-to-your-coding-agent) |

## Open Source und Lusor Cloud

| Bereich | Open Source in diesem Repository (MIT, BSD-3-Clause) | Lusor Cloud ([app.lusor.ai](https://app.lusor.ai)) |
| --- | --- | --- |
| CLI, SDKs und Kits | `npx lusor-ai`-CLI (MIT), `@lusor/sdk` (MIT), Python-SDK `lusor` (MIT), `@lusor/pi-phone-use` (MIT), `kits/` (MIT), `skills/` (MIT), `examples/` (MIT) | Die gehostete Lusor-API und der MCP-Server |
| Smartphone-Verbindungen | Lokales Android über WLAN (`adb connect` und Wireless Debugging), USB-`adb` und Android-Emulatoren; lokales iPhone über isolierten Tunnel-WDA (`--wda-url`), USB-`iproxy` und iOS-Simulatoren; `--cloud`-Client | Gehostete Cloud-Android- und Cloud-iPhone-Flotten sowie Kopplung ohne Xcode über TestFlight-iPhone-App, Lusor for Mac und Lusor Launcher |
| Bildschirmauslesung und Crawl | Lokales Auslesen des UI-Baums (`--read tree`), BYOK `--read hybrid` und `--read screen`, mehrseitiger Android-Crawl (`packages/local`) und neutrale öffentliche Screen-Check-Standards | Optimierte hybride Bildschirmauslesung, `map`-App-Index und `search` über Video-Apps hinweg |
| Video und Aufzeichnungen | Lokales `recording.mp4` und `steps.json` (`--record`), iPhone-ReplayKit-H.264- und App-Audio-Streams sowie BYOK-`scrape`, `-crawl` und `-interact --formats video` auf einem einzelnen Smartphone | Gehostetes WebRTC Live View, gehostete Video-Replays und skalierbares Echtzeit-Video-Scraping über mehrere Smartphones |
| Secrets, Messaging und Netzwerk | Lokales Chrome Playwright CDP (`lusor browser`), Herdr Mod und Layout sowie Rex-Phone-Panes (`lusor rex`) | Lusor Vault und 1Password-`secrets`, echte US-Non-VoIP-SMS-Nummern, Agent-Mail-Postfächer, Lusor Internet (Geo-, rotierende und persistente IPs, BYOP SOCKS5), GPS-Steuerung, `maxCredits` und Workspace-Abrechnung |

---

## Lokal auf deinem Smartphone ausführen (Android oder iPhone)

Lusor Local führt den Agenten, Scrapes, Crawls und `interact`-Turns von deinem eigenen Computer aus direkt auf deinem Smartphone aus. Es ruft deinen konfigurierten Modellanbieter mit deinem eigenen API-Schlüssel auf und benötigt kein Lusor-Konto.

Voraussetzungen:

- **Laufzeitumgebung.** Node 22.19 oder neuer, oder [Bun](https://bun.sh). Mit Bun führst du `bunx --bun lusor-ai` aus. Um den Befehl `lusor` global hinzuzufügen, führe `npm install -g lusor-ai` aus.
- **Android.** `adb` in deinem `PATH` und ein Android-Smartphone über WLAN (`adb connect` oder Wireless Debugging), USB-`adb` oder ein Android-Emulator.
- **iPhone.** Ein Mac mit Xcode, auf dem der Lusor WebDriverAgent-Runner aus [`apps/ios-wda`](apps/ios-wda) über einen isolierten Tunnel (`--wda-url`, etwa einen verschlüsselten CoreDevice-Tunnel oder eine SSH-Loopback-Weiterleitung), USB-`iproxy` oder einen iOS-Simulator läuft.
- **Modellschlüssel für Agentenläufe.** Erforderlich für `run` und `interact --prompt`. Das Standardmodell ist `deepseek/deepseek-flash` (`DEEPSEEK_API_KEY`). Übergib `--model` für einen anderen Anbieter, etwa `anthropic/claude-sonnet-4-6` mit `ANTHROPIC_API_KEY`.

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

`devices` gibt ein JSON-Array der verbundenen Smartphones aus – oder `[]`, wenn keines verbunden ist. Fehlt `adb` und antwortet kein iPhone-Runner, wird ein strukturierter Fehler ausgegeben und mit Exit-Code 2 beendet. `run`, `scrape`, `crawl` und `interact` geben jeweils ein einzelnes JSON-Objekt aus und enden mit 0 bei Abschluss, 1 bei Fehler und 2 bei Ablehnung vor der Ausführung. Lass `--device` weg, wenn nur ein Smartphone verbunden ist. Siehe [`packages/cli/README.md`](packages/cli/README.md) für alle Flags, Optionen zum Video-Scraping, lokale `interact --code`- und `--direct`-Turns sowie `lusor rex`-Live-Panes unter macOS.

Lokale Läufe zeichnen Videos nur auf, wenn du `--record` angibst, und speichern `recording.mp4` sowie `steps.json` unter `./lusor-artifacts/sessions/<session id>/` (oder `--artifacts <dir>`). Aufzeichnungsdateien bleiben auf deinem Rechner und werden niemals zu Lusor hochgeladen, während deine konfigurierten Modell-, Vision- und Transkriptionsanbieter die Bildschirminhalte, Videobilder und App-Audiodaten erhalten, die du senden möchtest.

### iPhone und iOS-Simulator

Lusor Local steuert ein iPhone oder einen iOS-Simulator über den Lusor WebDriverAgent-Runner in [`apps/ios-wda`](apps/ios-wda).

1. Baue den Runner auf einem Mac mit Xcode anhand der Befehle in [`apps/ios-wda/README.md`](apps/ios-wda/README.md) und starte ihn mit `xcodebuild test-without-building`.
2. Erreiche den Runner über einen isolierten Tunnel (einen verschlüsselten CoreDevice-Tunnel oder eine SSH-Loopback-Weiterleitung), per USB mit `iproxy 8100 8100` (aus libimobiledevice) oder direkt über `http://127.0.0.1:8100` für einen iOS-Simulator. Geteilte WLAN-LAN-Bindings werden abgelehnt.
3. Übergib `--wda-url` oder exportiere `LUSOR_WDA_URL`:

```bash
export LUSOR_WDA_URL=http://127.0.0.1:8100
npx lusor-ai devices --wda-url "$LUSOR_WDA_URL"
npx lusor-ai run "Open Settings and turn on dark mode" --wda-url "$LUSOR_WDA_URL" --record
npx lusor-ai scrape app://settings
```

Wenn weder Flag noch Umgebungsvariable gesetzt sind, prüfen lokale Befehle `http://127.0.0.1:8100`. Für iPhone-Aufzeichnungen und `--formats video` über `iproxy` leite zusätzlich zu 8100 auch die Ports 9300, 9301 und 9302 weiter und halte `ffmpeg` im `PATH` bereit. ReplayKit Broadcast überträgt App-Audio, solange die App Ton abspielt; Android-Videoclips enthalten nur Video.

### Aus einem Klon ausführen

Installiere mit [Bun](https://bun.sh) und führe `src/lusor-local.ts` aus `apps/agent-service` aus:

```bash
git clone https://github.com/lusor-ai/lusor.git
cd lusor
(cd packages/local && bun install) && (cd apps/agent-service && bun install)
cd apps/agent-service

bun run src/lusor-local.ts devices
bun run src/lusor-local.ts run "Open Settings and tell me which Android version this phone runs."
bun run src/lusor-local.ts crawl app://settings --limit 3
```

Siehe [`apps/agent-service/README.md`](apps/agent-service/README.md) zum Einbetten von `runLocal` und zum Konfigurieren eigener Modelle in [`config.toml`](apps/agent-service/config.toml).

### Native Rust-CLI und Crates

Der Rust-Workspace unter `crates/` enthält drei MIT-Pakete: [`crates/lusor-format`](crates/lusor-format) (Bildschirm-Formatierer mit `wasm32-unknown-unknown`-Unterstützung), [`crates/lusor-drivers`](crates/lusor-drivers) (deterministische lokale Android-`adb`- und Loopback-iPhone-WebDriverAgent-Treiber plus die generationenbasierte Snapshot-Interaktions-Engine) sowie [`crates/lusor-cli`](crates/lusor-cli) (eine eigenständige `lusor`-Binärdatei, 3,75 MiB gestrippt in Release-Builds mit 1,17 ms Kaltstartzeit). Die Android-Steuerung funktioniert über WLAN (`adb connect` und Wireless Debugging), USB-`adb` und Android-Emulatoren. Die iPhone-Steuerung verbindet sich über Loopback (`http://127.0.0.1:8100`) durch einen isolierten Tunnel (`--wda-url`), USB-`iproxy` oder einen iOS-Simulator mit Lusor WebDriverAgent.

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

Siehe [`crates/lusor-cli/README.md`](crates/lusor-cli/README.md) für alle Unterbefehle, Exit-Codes und Umgebungsvariablen.

### Experimenteller Blood-Port

[`experimental/lusor-blood`](experimental/lusor-blood) ist ein experimenteller MIT-Port des deterministischen Lusor-Local-Kerns in [Blood](https://github.com/anomalyco/blood) (`0.0.22`). Blood `0.0.22` ist experimentelle Pre-Alpha-Software. Verwende für den Produktiveinsatz die TypeScript-CLI `lusor-ai` oder das Rust-Binary `lusor-cli`. Dieser Port deckt ausschließlich den deterministischen lokalen Kern ab, verzichtet auf Blood-TLS- und Kryptografie-Bibliotheken und nutzt keinerlei `std.Unsafe`.

Installiere die offizielle Blood-Toolchain:

```bash
curl -fsSLO https://github.com/anomalyco/blood/raw/HEAD/tools/install/install.sh && sh install.sh
export PATH="$HOME/.blood/bin:$PATH"
```

Prüfen, testen, bauen und benchmarken in `experimental/lusor-blood`:

```bash
cd experimental/lusor-blood
blood --all-errors check
blood test
blood build --release -o ./lusor-blood
./lusor-blood devices
bash bench/run.sh
```

Ergebnisse des Drei-Wege-Paritäts- und Leistungsvergleichs aus [`experimental/lusor-blood/BENCHMARKS.md`](experimental/lusor-blood/BENCHMARKS.md):

| Kennzahl | TypeScript (Bun) | Rust (`lusor-cli` / Bench) | Blood (`lusor-blood`) |
| --- | ---: | ---: | ---: |
| Binärgröße (gestrippt) | 102,34 MiB (Bun-Runtime) | 5,85 MiB CLI / 0,52 MiB Bench | 1,25 MiB |
| Kaltstart `--version` (Median) | 22,16 ms | 1,41 ms CLI / 1,06 ms Bench | 1,04 ms |
| 440-Knoten-`compact`-Format (`large_catalog.xml`) | 2,84 ms | 1,16 ms | 1,07 ms |
| Ausgabe-SHA-256-Parität (269 Golden Cases + 3 XML-Fixtures) | Referenz | Exakte Übereinstimmung | Exakte Übereinstimmung |

Siehe [`experimental/lusor-blood/README.md`](experimental/lusor-blood/README.md) und [`experimental/lusor-blood/BENCHMARKS.md`](experimental/lusor-blood/BENCHMARKS.md) für die vollständige Methodik und Einschränkungen.

---

## Was in diesem Repository enthalten ist

| Pfad | Beschreibung |
| --- | --- |
| [`packages/sdk`](packages/sdk) | `@lusor/sdk`, der aus der OpenAPI-Spezifikation typisierte TypeScript-Client für die Lusor-API. MIT. |
| [`packages/sdk-python`](packages/sdk-python) | `lusor`, der Python-Client für die Lusor-API in Snake Case. MIT. |
| [`packages/cli`](packages/cli) | `lusor-ai`, das Kommandozeilen-Tool für lokale Smartphones und `--cloud`-Läufe (`npx lusor-ai`, `bunx --bun lusor-ai` oder globales `lusor`). MIT. |
| [`packages/local`](packages/local) | `@lusor/local`, der lokale Android-`adb`-Treiber, iPhone-WDA-Treiber, UI-Baum-Leser, `InteractEngine`, Crawl-Walker, Screen-Checks und lokale Recorder. MIT. |
| [`apps/agent-service`](apps/agent-service) | Der Pi-basierte Lusor-Phone-Agent-Runner, Phone-Tools, Scrape- und Crawl-Runner sowie `lusor-local`. MIT. |
| [`packages/format`](packages/format) | `@lusor/format`, das Bildschirmelemente als kompakten Text für Modelle serialisiert. MIT. |
| [`packages/pi`](packages/pi) | `@lusor/pi-phone-use`, die [Pi](https://pi.dev)-Erweiterung zum Auslesen von Bildschirmen, Crawlen von Apps, Durchsuchen von Video-Apps und Ausführen von Phone-Agenten über Lusor Cloud. MIT. |
| [`apps/ios-wda`](apps/ios-wda) | Der Lusor WebDriverAgent-Runner, geforkt von Appium WebDriverAgent v16.5.0. BSD-3-Clause. |
| [`apps/shared-adb-lib`](apps/shared-adb-lib) | Eine Rust-Bibliothek, die Befehlsfelder und Texte gegen eine Denylist prüft, bevor `apps/ios-wda` sie ausführt. MIT. |
| [`crates/lusor-format`](crates/lusor-format) | Rust-Bildschirm-Formatierer, bytegenau kompatibel mit `@lusor/format`, mit nativen und `wasm32`-Zielen. MIT. |
| [`crates/lusor-drivers`](crates/lusor-drivers) | Lokale Rust-Treiber für Android-`adb` und Loopback-iPhone-WDA sowie die deterministische `InteractEngine`. MIT. |
| [`crates/lusor-cli`](crates/lusor-cli) | Eigenständige Rust-CLI-Binärdatei `lusor` für lokale Gerätesteuerung, Diagnose, Skills-Installation und direkte Interaktion. MIT. |
| [`experimental/lusor-blood`](experimental/lusor-blood) | Experimenteller Pre-Alpha-Port des deterministischen Lusor-Local-Kerns in Blood `0.0.22` samt Drei-Wege-Benchmarks. MIT. |
| [`kits`](kits) | Ausführbare, ergebnisorientierte Jobs für mobile Automatisierung mit `SKILL.md`, typisierten `@lusor/sdk`-Runnern, JSON-Schemas und verifizierter Beispielausgabe. MIT. |
| [`skills`](skills) | Kompakte Markdown-Anleitungen, die einem Agenten die Navigation in einer bestimmten App beibringen, ein Ordner pro App. MIT. |
| [`skills-unverified`](skills-unverified) | Community- und Entwurfs-App-Skills vor der Verifizierung auf einem echten Smartphone. MIT. |
| [`examples`](examples) | Ausführbare TypeScript-Beispiele mit `@lusor/sdk` 2.1.0 für Agenten, strukturierte Ausgaben und direkte Steuerung. MIT. |
| [`integrations/herdr`](integrations/herdr) | Herdr Mod und Layout zum Auflisten von Smartphones, Starten von `lusor-ai`-Aufgaben und Anzeigen von Live-Bildschirmen neben Terminals. MIT. |
| [`integrations/rex`](integrations/rex) | Rex-Phone-Panes (`rexphone`) zum Anzeigen und Steuern lokaler Android-, iPhone- und Lusor-Cloud-Bildschirme in Superlogical Rex unter macOS. MIT. |
| [`integrations/raycast`](integrations/raycast) | Raycast-Erweiterung für macOS zum Starten von Aufgaben auf verbundenen Lusor-Smartphones sowie zum Anzeigen von Aufgabenstatus, Watch-only-Live-View und Replays. MIT. |
| [`benchmarks/androidworld`](benchmarks/androidworld) | Nachweise aus Lusors AndroidWorld-Lauf vom 9. November 2026, einschließlich der sechs App Skills für AndroidWorld-Test-Apps (als Benchmark-Nachweis veröffentlicht; Lusors Agent lädt sie nicht). MIT. |

## Benchmark-Daten

Jede Aufgabe aus dem AndroidWorld-Lauf vom 9. November 2026 ist veröffentlicht, sodass jeder das Ergebnis überprüfen kann:

- [Ergebnisse](https://lusor.ai/benchmarks/androidworld) zeigt die Punktzahl beider Grader, Laufzeiten und Kosten.
- [Alle 116 Aufgaben](https://lusor.ai/benchmarks/androidworld/tasks) listet Ergebnis, Schritte und Video jeder Aufgabe auf.
- [Rohdaten](https://data.lusor.ai/benchmarks/androidworld/2026-11-09/index.json) stellt `task.json`, `steps.json` und Video für jede Aufgabe bereit, inklusive [SHA256SUMS](https://data.lusor.ai/benchmarks/androidworld/2026-11-09/SHA256SUMS).
- [lusor-ai/androidworld](https://github.com/lusor-ai/androidworld) veröffentlicht Methodik, Einzelergebnisse und Schrittdaten in einem Repository.

Dieses Ergebnis von 116/116 stammt aus dem Produktions-Build von Lusor vom 9. November 2026 mit DeepSeek V4.1 Flash (Low Effort). Die Open-Source-CLI und der lokale Runner in diesem Repository sind ein separates Release und wurden nicht gebenchmarkt.

## Ressourcen

- [Dokumentation](https://docs.lusor.ai)
- [Architekturbeitrag „Built on Pi“](https://lusor.ai/blog/built-on-pi)
- [API-Referenz](https://docs.lusor.ai/api-reference/introduction)
- [SDK-Changelog](packages/sdk/CHANGELOG.md)
- [Hilfecenter](https://docs.lusor.ai/help)
- [Lusor Earn](https://lusor.ai/earn)-Warteliste für das Hosting von Ersatz-Smartphones, mobilen Racks und dem bald verfügbaren White-Label-Embed

## Mitwirken

Issues und Pull Requests sind willkommen, insbesondere neue Kits und App Skills. Lies zuerst [CONTRIBUTING.md](CONTRIBUTING.md). Um eine Sicherheitslücke zu melden, siehe [SECURITY.md](SECURITY.md).

## Verantwortungsvolle Nutzung

Nutze Lusor nur mit Konten und Apps, zu deren Nutzung du berechtigt bist, und beachte die Nutzungsbedingungen jeder App. App Skills und Kits decken Navigation und legitime App-Nutzung ab; Einreichungen, die Sicherheitsmechanismen, Rate-Limits oder Bedingungen einer App umgehen, werden nicht akzeptiert.

## Lizenz

Das Repository-Stammverzeichnis sowie `packages/cli`, `packages/local`, `apps/agent-service`, `apps/android-engine`, `apps/android-app`, `packages/sdk`, `packages/sdk-python`, `packages/pi`, `packages/format`, `apps/shared-adb-lib`, `crates/*`, `experimental/lusor-blood`, `integrations/*`, `plugins`, `examples`, `challenges`, `skills`, `kits`, `skills-unverified`, `benchmarks` und `docs` stehen unter der MIT-Lizenz (siehe [LICENSE](LICENSE)). `apps/ios-wda` ist ein Fork von WebDriverAgent unter der BSD 3-Clause License in [`apps/ios-wda/LICENSE`](apps/ios-wda/LICENSE). [NOTICE](NOTICE) führt jede Lizenz im Repository auf, einschließlich Drittanbieter-Code.

---

[Website](https://lusor.ai) · [Docs](https://docs.lusor.ai) · [Earn](https://lusor.ai/earn) · [Discord](https://discord.gg/9tET4gQPV4) · [X](https://x.com/lusor_ai) · [Datenschutz](https://lusor.ai/privacy) · [Nutzungsbedingungen](https://lusor.ai/terms)
