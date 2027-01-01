[![Lusor : amenez les agents sur mobile. De vrais Cloud iPhones et Androids. Open Source.](.github/assets/lusor-readme-header.png)](https://youtu.be/lK5igqFrYGY)

<p align="center">
  <a href="https://trendshift.io/repositories/401314?utm_source=repository-badge&amp;utm_medium=badge&amp;utm_campaign=badge-repository-401314" target="_blank" rel="noopener noreferrer"><img src="https://trendshift.io/api/badge/repositories/401314" alt="lusor-ai/lusor | Trendshift" width="250" height="55"/></a>
</p>

<p align="center">
  <a href="https://youtu.be/lK5igqFrYGY"><strong>Regarder la vidéo du produit</strong></a>
</p>

<p align="center">
  <a href="https://docs.lusor.ai"><img src="https://badgen.net/badge/docs/docs.lusor.ai/111111" alt="Docs"></a>
  <a href="https://www.npmjs.com/package/@lusor/sdk"><img src="https://badgen.net/npm/v/@lusor/sdk?color=111111&label=%40lusor%2Fsdk" alt="@lusor/sdk sur npm"></a>
  <a href="https://www.npmjs.com/package/lusor-ai"><img src="https://badgen.net/npm/v/lusor-ai?color=111111&label=lusor-ai" alt="lusor-ai sur npm"></a>
  <a href="NOTICE"><img src="https://badgen.net/badge/license/MIT/111111" alt="Licence MIT"></a>
  <a href="https://github.com/lusor-ai/lusor"><img src="https://badgen.net/github/stars/lusor-ai/lusor?color=111111&label=stars" alt="Étoiles GitHub"></a>
</p>

<p align="center">
  <a href="https://x.com/lusor_ai"><img src="https://img.shields.io/badge/Follow%20on%20X-000000?style=for-the-badge&logo=x&logoColor=white" alt="Suivre sur X"></a>
  <a href="https://discord.gg/9tET4gQPV4"><img src="https://img.shields.io/badge/Join%20the%20Discord-5865F2?style=for-the-badge&logo=discord&logoColor=white" alt="Rejoindre Discord"></a>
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

**Pilotez de vraies applications iPhone et Android depuis Claude, ChatGPT, Cursor, Codex, Grok, Hermes ou Pi, ou depuis votre code avec `@lusor/sdk` et `npx lusor-ai`.** Les simulateurs testent les applications que vous développez. Lusor exécute les vraies applications que les gens utilisent au quotidien. Les simulateurs iOS exécutent des applications que vous compilez vous-même sans installation depuis l'App Store ni session utilisateur connectée ; Lusor extrait, explore et interagit avec de vraies applications iOS et Android sur votre propre téléphone ou sur un Lusor Phone dans le cloud. Exécutez des scripts déterministes `phone.*` lorsqu'un flux est connu, basculez vers un agent IA lorsque les écrans changent, ou connectez Playwright à Chrome sur Android via CDP.

| Commencer avec | Commande ou URL |
| --- | --- |
| CLI locale | `npx lusor-ai` |
| MCP distant | `https://mcp.lusor.ai/mcp` |
| Kits et App Skills | `npx skills add lusor-ai/lusor` |

- **CLI locale Android.** Exécutez `npx lusor-ai` en Wi-Fi (`adb connect` ou débogage sans fil), en USB `adb` ou sur un émulateur Android, sans Mac ni compte Lusor.
- **CLI locale iPhone.** L'exécution locale de `npx lusor-ai` sur iPhone nécessite un Mac avec Xcode pour lancer le runner Lusor WebDriverAgent via un tunnel isolé (`--wda-url`), `iproxy` en USB ou un simulateur iOS.
- **Appairage d'un iPhone personnel sous iOS 27.** L'application bêta TestFlight appaire un iPhone en Wi-Fi sans ordinateur et nécessite un compte Lusor. Sous iOS 17 à 26, effectuez l'appairage via Lusor for Mac.
- **Lusor Cloud Phones.** Les téléphones Cloud Android hébergés ($40/mois par téléphone) ne nécessitent aucun matériel local et requièrent un compte et une offre Lusor.
- **Lusor Earn (liste d'attente pilote).** Postulez sur [lusor.ai/earn](https://lusor.ai/earn) si vous souhaitez héberger des téléphones inutilisés ou des racks mobiles dans le programme pilote. Les outils CLI locaux n'inscrivent jamais un téléphone.
- **Enregistrements locaux optionnels.** Les exécutions CLI locales n'enregistrent la vidéo que si vous passez `--record`, et sauvegardent `recording.mp4` et `steps.json` sur votre machine.
- **Benchmark AndroidWorld.** La version de production Lusor du 9 novembre 2026 a obtenu 116/116 sur AndroidWorld avec l'évaluateur de Mobilerun et 114/116 avec l'évaluateur original de Google, avec une médiane de 48,2 s par tâche et $2,95 de coût modèle total. Voir les [résultats AndroidWorld](https://lusor.ai/benchmarks/androidworld). La CLI open source et le runner local de ce dépôt n'ont pas été évalués sur ce benchmark.

[Docs](https://docs.lusor.ai) · [llms.txt](https://docs.lusor.ai/llms.txt) · [Earn](https://lusor.ai/earn) · [Comparaison de Lusor](#how-lusor-compares)

Ajoutez une étoile à ce dépôt pour suivre les nouvelles versions.

## Configurer avec votre agent IA (1 prompt)

Collez ce prompt dans Claude Code, Codex, Cursor, ChatGPT, Grok, Hermes, OpenCode ou Pi :

```text
Set up Lusor for my iPhone or Android. Read https://lusor.ai/agent-onboarding/SKILL.md, help me connect my phone locally or through Lusor MCP, then verify the connection by reading one screen in Settings. Ask before changing configuration or spending credits.
```

Guide complet : [onboarding.md](onboarding.md) · [lusor.ai/agent-onboarding/SKILL.md](https://lusor.ai/agent-onboarding/SKILL.md)

## Construit sur Pi

Lusor repose sur le runtime d'agent de code [Pi](https://pi.dev) (`@earendil-works/pi-coding-agent`). Une interface centrale partagée (`InteractEngine`) relie les agents de code, `@lusor/sdk` et `npx lusor-ai` aux scripts déterministes `phone.*`, aux références générationnelles de snapshot `{ ref, seq }` et aux pilotes réels Android et iPhone. Lisez l'article d'architecture sur [lusor.ai/blog/built-on-pi](https://lusor.ai/blog/built-on-pi).

```text
Coding agent / @lusor/sdk / npx lusor-ai
  -> Pi agent loop + InteractEngine narrow waist
  -> phone.* code + generational { ref, seq } snapshot refs
  -> Android driver (Wi-Fi, USB, Emulator) | iPhone driver (tunnel WDA, USB, Simulator)
  -> Or Lusor Cloud (hosted Android/iPhone, Vault, SMS/Mail, Lusor Internet)
```

## Démarrage rapide sur votre propre téléphone (sans inscription)

Exécutez Lusor localement sur un vrai téléphone sans compte Lusor. Le contrôle local fonctionne avec Android en Wi-Fi (`adb connect` et débogage sans fil), `adb` en USB et les émulateurs Android, ainsi qu'avec iPhone via un tunnel isolé vers WebDriverAgent (`--wda-url`, par exemple un tunnel CoreDevice chiffré ou une redirection loopback SSH), `iproxy` en USB et les simulateurs iOS.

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

Exemple de sortie de `npx lusor-ai devices` :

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

Exemple de sortie de `npx lusor-ai scrape app://settings --formats markdown` :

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

### Ajouter Lusor à votre agent de code

Installez tous les Lusor Kits et App Skills dans votre agent de code en une seule commande :

```bash
npx skills add lusor-ai/lusor
```

Connectez vos téléphones aux applications d'IA via le serveur Lusor MCP à l'adresse `https://mcp.lusor.ai/mcp` (vous vous connectez avec votre compte Lusor, l'application d'IA ne voit donc jamais de clé), ou installez l'extension Pi sous licence MIT `@lusor/pi-phone-use` depuis [`packages/pi`](packages/pi).

| Application | Ajouter Lusor |
| --- | --- |
| [Claude Code](https://docs.lusor.ai/connect/claude) | `claude mcp add --transport http lusor https://mcp.lusor.ai/mcp` |
| [Codex](https://docs.lusor.ai/connect/codex) | `codex mcp add lusor --url https://mcp.lusor.ai/mcp`, puis `codex mcp login lusor` |
| [Pi](https://docs.lusor.ai/connect/pi) | `pi mcp add lusor --url https://mcp.lusor.ai/mcp`, puis `pi mcp login lusor` (ou `@lusor/pi-phone-use`) |
| [Hermes](https://docs.lusor.ai/connect/hermes) | `hermes mcp add --url https://mcp.lusor.ai/mcp --auth oauth lusor` |
| [Cursor](https://docs.lusor.ai/connect/cursor) | [Ajouter Lusor à Cursor](cursor://anysphere.cursor-deeplink/mcp/install?name=lusor&config=eyJ1cmwiOiJodHRwczovL21jcC5sdXNvci5haS9tY3AifQ==) |
| [Claude](https://docs.lusor.ai/connect/claude), [ChatGPT](https://docs.lusor.ai/connect/chatgpt), [Grok](https://docs.lusor.ai/connect/grok) | Ajoutez un connecteur personnalisé avec `https://mcp.lusor.ai/mcp` |

Pour les agents de code qui lisent directement la documentation, dirigez-les vers [docs.lusor.ai/llms.txt](https://docs.lusor.ai/llms.txt) et [Docs for AI agents](https://docs.lusor.ai/connect/for-agents).

---

## Lusor Kits et App Skills

Ce dépôt sépare la connaissance de l'automatisation mobile en deux couches sous licence MIT :

- **App Skills ([`skills/`](skills)).** Manuels compacts de navigation par application qui indiquent à un agent où se trouvent les contrôles, quelles étapes fonctionnent et quels pièges éviter dans une application donnée.
- **Lusor Kits ([`kits/`](kits)).** Tâches exécutables orientées résultat combinant des scripts déterministes `phone.*`, un repli vers l'agent Pi lorsque les écrans divergent, des capacités et points de pause déclarés, un JSON Schema (`output.schema.json`) et une sortie vérifiée sur téléphone réel (`sample-output.json`).

### Kits disponibles

| Kit | Capacités | Point de pause | Ce qu'il renvoie |
| --- | --- | --- | --- |
| [`mobile-qa-checkout`](kits/mobile-qa-checkout) | `read`, `act` | S'arrête sur Checkout Overview avant d'appuyer sur Finish sauf demande explicite | Articles, sous-total, taxes, total de la commande, `finishVisible` et `finishTapped` |
| [`amazon-price-compare`](kits/amazon-price-compare) | `read` | Lecture seule ; n'ajoute jamais au panier et ne commande jamais sauf demande explicite | Prix Buy Box, prix catalogue, note, nombre d'avis et offres classées Neuf/Occasion |
| [`airbnb-stay-finder`](kits/airbnb-stay-finder) | `read` | Lecture seule ; ne réserve jamais et n'envoie jamais de message aux hôtes sauf demande explicite | Logements classés sous un plafond par nuit, avec total affiché par rapport au prix par nuit |
| [`tiktok-video-research`](kits/tiktok-video-research) | `read` | Lecture seule ; n'aime, ne commente et ne s'abonne jamais sauf demande explicite | Nom d'affichage du créateur, légende, compteurs d'engagement, indicateur sponsorisé et points clés structurés |
| [`social-trend-to-mobile-action`](kits/social-trend-to-mobile-action) | `read`, `act` | Inspection de profil en lecture seule ; ne s'abonne, ne suit, n'aime, ne commente et n'envoie jamais de DM sauf demande explicite | Découverte vidéo classée `/v1/search`, sélection du créateur principal et détails natifs de la chaîne/du profil (`writeActionExecuted: false`) |
| [`authenticated-purchase`](kits/authenticated-purchase) | `read`, `act`, `transact` | Point de validation humaine guidé par prompt (`awaiting_human`) avant de passer commande, avec vérification `MAX_TOTAL_USD` par le runner avant d'envoyer `approve` ; les secrets Vault n'atteignent jamais le modèle | Résumé du reçu, prix de l'article, taxes, total, statut d'approbation et référence d'enregistrement |

### Exécution graduée avec `@lusor/sdk` 2.1.0

Démarrez rapidement avec du code déterministe `phone.*` et des références générationnelles de snapshot `{ ref, seq }`. Lorsqu'un écran change en cours d'étape, `StaleRefError` interrompt l'appui obsolète afin que votre script relise `phone.snapshot()`. Si la mise en page évolue au-delà de ce que gère le script, transférez directement la session active à l'agent Pi sur le même identifiant de tâche.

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

Sortie vérifiée du runner complet du Kit [`mobile-qa-checkout`](kits/mobile-qa-checkout), qui remplit les informations de commande Swag Labs avant d'atteindre Overview, dans [`kits/mobile-qa-checkout/sample-output.json`](kits/mobile-qa-checkout/sample-output.json) :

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

## Autres démos sur de vrais téléphones

Ces extraits iPhone montés associent des étapes assainies des exécutions d'origine à des sorties d'exemple distinctes des Kits. L'exécution locale avec `--record` enregistre la trace d'actions dans `steps.json` à côté de `recording.mp4`.

### Recherche marketing startup sur TikTok

Lusor recherche des conseils de marketing startup sur TikTok et visionne une vidéo.

https://github.com/user-attachments/assets/9ab62e8a-730e-4e4d-b339-a67a0677f424

[Runner du Kit](kits/tiktok-video-research/run.ts) · [Exemple de sortie du Kit](kits/tiktok-video-research/sample-output.json) · [Étapes assainies](kits/tiktok-video-research/sample-steps.json)

### Recherche de logements Airbnb à Alfama, Lisbonne

Lusor recherche des logements Airbnb à Alfama, Lisbonne avec un plafond de $180 par nuit en vitesse 4x. L'exemple de Kit distinct utilise une limite de $120.

https://github.com/user-attachments/assets/d912aba7-9e8c-4021-989f-c1b9d491700b

[Runner du Kit](kits/airbnb-stay-finder/run.ts) · [Exemple de sortie du Kit](kits/airbnb-stay-finder/sample-output.json) · [Étapes assainies](kits/airbnb-stay-finder/sample-steps.json)

---

## Pourquoi Lusor

- **116/116 sur AndroidWorld.** Le benchmark de Google Research portant sur 116 tâches réparties sur 20 applications Android, noté sur le fork de son évaluateur par Mobilerun. Ce résultat a été mesuré sur la version de production de Lusor le 9 novembre 2026 ; la CLI open source et le runner local de ce dépôt n'ont pas été évalués. [Résultats](https://lusor.ai/benchmarks/androidworld)
- **Médiane de 48,2 s par tâche et $2,95 de coût modèle total pour les 116 tâches.** Coût modèle mesuré sur l'ensemble de l'exécution de production du 9 novembre 2026, vérifications auxiliaires incluses.
- **Mise en cache de prompts compatible avec les préfixes.** L'élision de contexte par blocs fixes conserve intégralement les 2 lectures d'interface et la capture d'écran les plus récentes tout en compactant les blocs plus anciens (8 lectures d'interface ou 2 captures d'écran à la fois) en courts résumés textuels, afin que les caches de prompts des modèles restent chauds tout au long des longues exécutions.
- **Passation à un humain et isolation des secrets Vault.** Les agents s'arrêtent proprement via `request_human` pour les décisions ambiguës et `request_secret` pour les mots de passe ou codes 2FA. Dans les sessions Lusor Cloud, les `secrets` enregistrés dans Lusor Vault et 1Password sont saisis directement dans les champs du téléphone via `type_secret` sans entrer dans le contexte du modèle.
- **Zéro télémétrie locale.** `npx lusor-ai` et `@lusor/local` sont livrés sans SDK d'analyse, balise d'utilisation ni appel de retour en arrière-plan. Les exécutions locales de tâches ne communiquent qu'avec votre téléphone connecté et votre propre fournisseur de modèles ; les autres appels réseau externes n'ont lieu que lorsque vous installez explicitement des skills ou activez `--cloud`.
- **Votre téléphone ou un téléphone dans le cloud.** Exécutez sur votre propre Android ou iPhone, ou provisionnez des Lusor Phones hébergés dans le cloud.
- **Scripts déterministes et repli vers un agent.** Utilisez des tours de code `phone.*` avec références générationnelles `{ ref, seq }` lorsque les écrans sont prévisibles, et passez à un tour d'agent Pi lorsqu'une application diverge.
- **Sept applications d'IA, une seule configuration.** Connectez Claude, ChatGPT, Cursor, Codex, Grok, Hermes ou Pi via MCP, ou installez les Kits et App Skills avec `npx skills add lusor-ai/lusor`.

---

## Comparaison de Lusor

| Framework | Arbre natif Android + iOS (sans dépendance à Mirroring) | Agent Pi + scripts `phone.*` + `{ ref, seq }` | Extraction structurée d'apps (`scrape`/`crawl`/`map`) et vidéo | Boucle de cache de prompts, `request_human` et Vault | Zéro télémétrie locale | Téléphones Cloud réels + proxies/SMS/Mail |
| --- | --- | --- | --- | --- | --- | --- |
| **Lusor** | ✓ Arbres d'interface natifs Android (`adb` Wi-Fi, USB, émulateur) et iOS (tunnel WDA, USB, simulateur), plus appairage Wi-Fi sous iOS 27. | ✓ Runtime Pi + `codemode`, scripts plats `phone.*` et refs générationnelles `{ ref, seq }` (`StaleRefError`) sur Android et iOS. | ✓ `scrape`, `crawl` et `--formats video` en local (iOS ReplayKit H.264 + audio de l'app ; clips Android). Le cloud ajoute `map` et `search()` vidéo. | ✓ Élision de contexte par blocs fixes pour les caches de prompts, pauses `request_human` / `request_secret` et isolation Cloud Vault / 1Password `type_secret`. | ✓ Aucun SDK d'analyse ni balise de retour dans `npx lusor-ai` ou `@lusor/local`. | ✓ Flottes Android et iPhone hébergées, IP géolocalisées/rotatives/statiques et BYOP SOCKS5, vrais numéros SMS américains et Agent Mail. |
| **`phone-harness`** | Partiel. Android via `adb` ; l'iPhone local repose sur iPhone Mirroring de macOS ou sur BetterMirroring expérimental AirPlay/Bluetooth avec OCR/captures d'écran. | ✗ CLI d'aide Python (`screenshot()`, `tap()`, `find_text()`) pilotée par des agents externes ; pas de runtime d'agent ni de refs générationnelles `{ ref, seq }`. | ✗ Capture d'écran et lectures OCR/vision uniquement ; pas de `scrape`, `crawl`, `map` ni d'extraction vidéo/audio. | ✗ Pas de boucle d'élision pour le cache de prompts, de protocole de pause `request_human` / `request_secret` ni de Vault d'identifiants isolé. | ✗ Télémétrie CLI d'analyse produit activée par défaut avec désactivation optionnelle (`DO_NOT_TRACK=1` la désactive ; les appels cloud envoient `X-Install-Id`). | Partiel. Émulateurs Android et iPhones cloud hébergés avec eSIM en option ; pas d'Agent Mail ni de routage proxy par téléphone intégré. |
| **Glasshand** | ✗ API de location d'iPhone et de Mac hébergés en source fermée, contrôlée via HTTPS REST, un WebSocket de contrôle et des captures JPEG (pas d'Android, pas de pilote local open source). | ✗ API de location d'appareils pour agents externes via HTTPS REST et WebSocket ; pas de runtime d'agent intégré, de scripts déterministes `phone.*` ni de refs `{ ref, seq }`. | ✗ Contrôle d'appareils hébergés et API de captures JPEG ; pas de `scrape`, `crawl`, `map` ni d'extraction vidéo. | ✗ Pas de boucle d'agent, d'élision de cache de prompts, d'outil de pause `request_human` ni de Vault d'identifiants isolé. | ✗ Service hébergé en source fermée uniquement ; pas de CLI locale open source. | Partiel. iPhones et Macs dédiés hébergés avec eSIM/SMS en option ; pas de Cloud Android, d'Agent Mail ni de routage proxy par téléphone. |
| **Callstack `agent-device`** | ✓ Arbres d'accessibilité natifs sur appareils, émulateurs et simulateurs Android et iOS. | Partiel. Fournit des refs `@e2`, des diffs `--settle` et des replays `.ad` / YAML Maestro via CLI, MCP et API Node ; pas de runtime d'agent ni de vérifications générationnelles `seq`. | Partiel. Prend en charge l'enregistrement vidéo de session (`record` / `--record-video`) ; pas de `scrape`, `crawl`, `map` ni d'extraction structurée de données d'apps. | ✗ Couche de pilote d'appareil uniquement ; pas de boucle d'agent, d'élision de cache de prompts, de `request_human` ni de Vault. | ✓ CLI, serveur MCP et client Node locaux open source sans télémétrie d'utilisation intégrée. | Partiel. Des plugins de fournisseurs tiers directs (comme TestMu AI) prennent en charge les appareils réels et virtuels hébergés, tandis que DeviceRouter (accès anticipé) route les simulateurs et émulateurs virtuels ; pas de proxies, SMS ni Mail intégrés. |
| **Mobilerun (`droidrun/mobilerun`)** | ✓ Pilotes natifs Android (service d'accessibilité Portal) et iOS. | Partiel. Extensions Python personnalisées (`@tool`), `phone.tap_text()` / `agent.do()` et replay de macros JSONL par empreinte d'écran avec passation à un agent ; pas de runtime Pi, de REPL codemode ni de refs `{ ref, seq }`. | Partiel. Extraction Pydantic `output_schema=` par prompt ; pas de `scrape`, `crawl`, `map` ni d'extraction vidéo. | Partiel. `mobilerun-agents` v0.2.5 garde les écrans récents en cache sur les fournisseurs sans marqueur (Claude exclu) et ajoute des pauses CAPTCHA `request_user_action` et le masquage des identifiants, sans élision d'écran par blocs fixes ni saisie `request_secret` sur l'appareil. | ✗ Télémétrie d'utilisation activée par défaut avec désactivation optionnelle (`DO_NOT_TRACK=1` la désactive). | Partiel. Flottes Cloud Android et iOS hébergées, proxies Connect gérés et BYO SOCKS5 (avec `smartIp`) et `Mailboxes` ; pas de vrais numéros SMS américains intégrés. |
| **Mobile Next `mobile-mcp`** | ✓ Arbres d'accessibilité et captures d'écran natifs Android (`adb`) et iOS (`WDA` / `simctl`). | ✗ Serveur MCP ciblé avec clics par coordonnées et refs d'éléments ; pas de runtime d'agent, de SDK de script déterministe ni de vérifications générationnelles `seq`. | Partiel. Enregistrements d'écran sauvegardés (`mobile_start_screen_recording`), journaux et rapports de plantage ; pas de `scrape`, `crawl`, `map` ni d'extraction structurée de données d'apps. | ✗ Pont MCP d'appareil sans état ; pas de boucle d'agent, d'élision de cache de prompts, de `request_human` ni de Vault. | ✗ Collecte une télémétrie d'utilisation anonyme par défaut (désactivation via `MOBILEMCP_DISABLE_TELEMETRY=1` ou `DO_NOT_TRACK=1`). | Partiel. Mobile Next Cloud en option propose des appareils iOS et Android réels hébergés ; pas de proxies par téléphone, de SMS ni d'Agent Mail intégrés. |
| **Midscene.js** | ✗ Contrôle par captures d'écran uniquement, sur Android et iOS ; ignore par conception les arbres d'accessibilité et sélecteurs. | ✗ Exécuteur E2E par vision en YAML et JavaScript (`act`, `tap`, `query`) ; pas de runtime Pi, de scripts `phone.*` ni de refs `{ ref, seq }`. | Partiel. `query()` lit un écran visible ; pas de `scrape`, `crawl`, `map` ni d'extraction vidéo. | ✗ Exécuteur de tests E2E sans élision de cache de prompts par blocs fixes, `request_human` ni isolation Vault. | ✓ Exécuteur local open source appelant votre modèle de vision configuré. | ✗ Appareils et émulateurs locaux uniquement ; pas de flotte de téléphones cloud hébergée, de proxies, de SMS ni de Mail. |
| **Minitap `mobile-use`** | Partiel. L'installation locale prend en charge les appareils et émulateurs Android (y compris son démarrage rapide Docker réservé à Android) et les simulateurs iOS via `fb-idb` sur macOS, mais pas les vrais iPhones locaux. | ✗ Boucle d'agent en langage naturel LangGraph en Python ; pas de SDK déterministe `phone.*` ni de refs `{ ref, seq }`. | Partiel. Sortie JSON `--output-description` par prompt ; pas de `scrape`, `crawl`, `map` ni d'extraction vidéo. | ✗ Pas d'élision de cache de prompts par blocs fixes, de flux de pause `request_human` / `request_secret` ni d'isolation Vault. | ✗ Livre une télémétrie d'utilisation avec désactivation optionnelle (`MOBILE_USE_TELEMETRY_ENABLED=false` la désactive). | Partiel. Appareils cloud hébergés en option ; pas d'Agent Mail ni de suite proxy et SMS par téléphone intégrés. |

Utilisez `agent-device` ou Midscene.js si vous cherchez avant tout de la QA et des tests E2E pour vos propres applications, `mobile-mcp` pour un pont MCP d'appareil minimal, ou Glasshand si vous avez seulement besoin d'un Mac ou d'un iPhone loué via HTTP. Utilisez Lusor si vous voulez un agent Pi en boucle fermée avec élision de cache de prompts, des scripts déterministes `phone.*` avec références générationnelles, l'extraction structurée d'applications et la lecture de vidéos, une passation à un humain isolée par Vault, zéro télémétrie locale et des téléphones Cloud réels en option dans une seule pile.

---

## Capacités de Lusor Cloud

Lusor Cloud ([app.lusor.ai](https://app.lusor.ai)) exploite des flottes hébergées Android et iPhone, des téléphones personnels appairés et l'API Lusor complète.

| Capacité | Ce qui est inclus |
| --- | --- |
| [**Vault et `secrets` 1Password**](https://docs.lusor.ai/agents/answer-the-agent#use-saved-secrets) | Enregistrez les identifiants d'espace de travail dans Lusor Vault ou connectez un compte de service 1Password. Passez les noms de secrets dans `secrets` (par exemple `["amazon.email", "amazon.password"]`), et Lusor saisit les mots de passe et codes à usage unique directement dans le champ du téléphone sans que les valeurs n'entrent jamais dans le contexte du modèle. |
| [**Numéros SMS et Agent Mail**](https://docs.lusor.ai/phones/phone-numbers-and-email) | Vrais numéros américains entrants non-VoIP (`real_sim`), numéros `voip` et boîtes Agent Mail. Lisez les SMS et e-mails entrants via l'API de l'espace de travail. |
| [**Lusor Internet et GPS**](https://docs.lusor.ai/phones/internet-and-static-ip) | IP de sortie par téléphone selon le pays, l'État, la ville, le réseau résidentiel ou mobile et l'ASN. Prend en charge les IP rotatives (à la demande ou planifiées), les IP statiques persistantes, vos propres proxies SOCKS5 configurés dans l'application Lusor et le contrôle de la [localisation GPS et du fuseau horaire](https://docs.lusor.ai/phones/location-and-timezone). |
| [**Live View, enregistrements et `awaiting_human`**](https://docs.lusor.ai/phones/live-view) | Ouvrez des liens `liveViewUrl` en lecture seule sur les exécutions lorsque votre offre et votre appareil le permettent. L'API de flux WebRTC liée s'applique aux téléphones appairés par l'utilisateur, et les téléphones hébergés utilisant des clés API renvoient `403` sur le point de terminaison WebRTC brut. Visionnez les enregistrements vidéo et chronologies d'actions, et mettez les exécutions en pause dans l'état `awaiting_human` (`hitl_requested`) jusqu'à ce qu'un humain réponde via `session.answer()` ou l'application Lusor. |
| [**Plafonds de dépenses et refus de code d'accès**](https://docs.lusor.ai/billing/credits-and-minutes) | Définissez `maxCredits` sur les exécutions `agent()` pour plafonner les dépenses totales en IA, minutes de téléphone cloud et enregistrements (`stopReason: "credit_limit_reached"`). Les invites de code d'accès et Face ID sont automatiquement refusées et jamais saisies (`passcode_prompt` et `haltOnInterruption`). |
| [**API de données d'apps et Agents**](https://docs.lusor.ai/core/overview) | Appels uniques `agent()`, `scrape()`, `map()`, `crawl()`, `interact()` (tours de code, directs ou par prompt), sortie structurée JSON Schema et agents nommés persistants. La fonction `search()` pour applications vidéo est disponible sur les espaces de travail activés ; les espaces sans accès reçoivent `unsupported_format`. |
| [**Lusor Phones et appairage personnel**](https://docs.lusor.ai/help/lusor-phones) | Instances hébergées Cloud Android et Cloud iPhone, plus appairage d'un iPhone personnel via l'app bêta TestFlight (iOS 17+, sans ordinateur sous iOS 27, ou Lusor for Mac sous iOS 17 à 26) et appairage d'un Android personnel via Lusor Launcher. |
- Liste d'attente [Lusor Earn](https://lusor.ai/earn) pour l'hébergement de téléphones inutilisés, de racks mobiles et l'intégration en marque blanche bientôt disponible

### Démarrage rapide du SDK Cloud

Créez une clé API dans [app.lusor.ai](https://app.lusor.ai) sous **API keys**, connectez un téléphone sous **Phones** et installez `@lusor/sdk` :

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
<summary>La même chose avec curl</summary>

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

Consultez [`packages/sdk/README.md`](packages/sdk/README.md) pour `scrape()`, `map()`, `crawl()`, `interact()`, `lusor.device(id)`, les agents nommés persistants (`agents.create` et `agents.turns.create`) et les `secrets` Vault dans `phone.sessions.create()`. Des projets npm exécutables se trouvent dans [`examples`](examples) et [`kits`](kits).

---

## De quel Lusor ai-je besoin ?

| Vous souhaitez | Utilisez | Commencez ici |
| --- | --- | --- |
| Exécuter localement sur votre propre Android ou iPhone avec votre propre clé modèle et sans compte Lusor | `npx lusor-ai` et Lusor Local dans ce dépôt | [Démarrage rapide sur votre propre téléphone](#quickstart-on-your-own-phone-no-signup) |
| Exécuter des tâches répétables avec du code déterministe `phone.*` et repli vers l'agent Pi | Lusor Kits et `@lusor/sdk` 2.1.0 | [Lusor Kits et App Skills](#lusor-kits-and-app-skills) |
| Confier des tâches à un agent sur votre propre iPhone | L'app iPhone Lusor sur TestFlight (iOS 17+, sans ordinateur sous iOS 27, Lusor for Mac sous iOS 17 à 26) | [Rejoindre la bêta TestFlight](https://testflight.apple.com/join/uk1zgamU) · [Installer l'app iPhone](https://docs.lusor.ai/help/install-the-iphone-app) · [Connecter votre iPhone](https://docs.lusor.ai/help/connect-your-iphone) |
| Confier des tâches à un agent sur votre propre téléphone Android | Lusor Launcher sur le téléphone | [Connecter votre téléphone Android](https://docs.lusor.ai/help/connect-your-android) |
| Provisionner des téléphones cloud hébergés avec Vault, SMS/Mail et Lusor Internet | Lusor Cloud sur [app.lusor.ai](https://app.lusor.ai) | [Capacités de Lusor Cloud](#lusor-cloud-capabilities) |
| Utiliser vos téléphones depuis Claude, ChatGPT, Cursor, Codex, Grok, Hermes ou Pi | Le serveur Lusor MCP ou `@lusor/pi-phone-use` | [Ajouter Lusor à votre agent de code](#add-lusor-to-your-coding-agent) |

## Open source et Lusor Cloud

| Domaine | Open source dans ce dépôt (MIT, BSD-3-Clause) | Lusor Cloud ([app.lusor.ai](https://app.lusor.ai)) |
| --- | --- | --- |
| CLI, SDKs et Kits | CLI `npx lusor-ai` (MIT), `@lusor/sdk` (MIT), SDK Python `lusor` (MIT), `@lusor/pi-phone-use` (MIT), `kits/` (MIT), `skills/` (MIT), `examples/` (MIT) | L'API Lusor hébergée et le serveur MCP |
| Connexions téléphoniques | Android local en Wi-Fi (`adb connect` et débogage sans fil), `adb` USB et émulateurs Android ; iPhone local via tunnel isolé WDA (`--wda-url`), `iproxy` USB et simulateurs iOS ; client `--cloud` | Flottes hébergées Cloud Android et Cloud iPhone, plus appairage sans Xcode via l'app iPhone TestFlight, Lusor for Mac et Lusor Launcher |
| Lecture d'écran et exploration | Lecture locale de l'arbre d'interface (`--read tree`), `--read hybrid` et `--read screen` en BYOK, exploration multipage Android (`packages/local`) et valeurs par défaut publiques neutres de vérification d'écran | Lecture hybride d'écran optimisée, index d'applications `map` et `search` sur les applications vidéo |
| Vidéo et enregistrements | `recording.mp4` et `steps.json` locaux (`--record`), flux iPhone ReplayKit H.264 avec audio d'app, et `scrape`, `crawl` et `interact --formats video` en BYOK sur un seul téléphone | Live View WebRTC hébergé, replays vidéo hébergés et extraction vidéo multi-téléphones en temps réel à grande échelle |
| Secrets, messagerie et réseau | Chrome Playwright CDP local (`lusor browser`), Herdr Mod et Layout, et panneaux téléphoniques Rex (`lusor rex`) | Lusor Vault et `secrets` 1Password, vrais numéros SMS américains non-VoIP, boîtes Agent Mail, Lusor Internet (IP géolocalisées, rotatives, persistantes, BYOP SOCKS5), contrôle GPS, `maxCredits` et facturation d'espace de travail |

---

## Exécuter localement sur votre téléphone (Android ou iPhone)

Lusor Local exécute l'agent, l'extraction, l'exploration et les tours `interact` sur votre propre téléphone depuis votre propre ordinateur. Il appelle votre fournisseur de modèles configuré avec votre propre clé API et ne nécessite aucun compte Lusor.

Prérequis :

- **Runtime.** Node 22.19 ou supérieur, ou [Bun](https://bun.sh). Avec Bun, lancez `bunx --bun lusor-ai`. Pour installer globalement la commande `lusor`, exécutez `npm install -g lusor-ai`.
- **Android.** `adb` dans votre `PATH` et un téléphone Android en Wi-Fi (`adb connect` ou débogage sans fil), `adb` USB ou un émulateur Android.
- **iPhone.** Un Mac avec Xcode exécutant le runner Lusor WebDriverAgent dans [`apps/ios-wda`](apps/ios-wda) via un tunnel isolé (`--wda-url`, comme un tunnel CoreDevice chiffré ou une redirection loopback SSH), `iproxy` USB ou un simulateur iOS.
- **Clé modèle pour les exécutions d'agent.** Nécessaire pour `run` et `interact --prompt`. Le modèle par défaut est `deepseek/deepseek-flash` (`DEEPSEEK_API_KEY`). Passez `--model` pour un autre fournisseur, comme `anthropic/claude-sonnet-4-6` avec `ANTHROPIC_API_KEY`.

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

`devices` affiche un tableau JSON des téléphones connectés, ou `[]` si aucun n'est connecté. Lorsque `adb` est absent et qu'aucun runner iPhone ne répond, la commande affiche une erreur structurée et quitte avec le code 2. `run`, `scrape`, `crawl` et `interact` affichent chacun un objet JSON et quittent avec 0 en cas de succès, 1 en cas d'échec et 2 en cas de refus avant exécution. Omettez `--device` lorsqu'un seul téléphone est connecté. Consultez [`packages/cli/README.md`](packages/cli/README.md) pour tous les drapeaux, les options d'extraction vidéo, les tours locaux `interact --code` et `--direct` ainsi que les panneaux en direct `lusor rex` sur macOS.

Les exécutions locales n'enregistrent la vidéo que lorsque vous passez `--record`, en sauvegardant `recording.mp4` et `steps.json` sous `./lusor-artifacts/sessions/<session id>/` (ou `--artifacts <dir>`). Les fichiers d'enregistrement restent sur votre machine et ne sont jamais téléversés vers Lusor, tandis que vos fournisseurs configurés de modèle, de vision et de transcription reçoivent le contenu d'écran, les images vidéo et l'audio d'application que vous choisissez d'envoyer.

### iPhone et simulateur iOS

Lusor Local pilote un iPhone ou un simulateur iOS via le runner Lusor WebDriverAgent dans [`apps/ios-wda`](apps/ios-wda).

1. Sur un Mac avec Xcode, compilez le runner à l'aide des commandes dans [`apps/ios-wda/README.md`](apps/ios-wda/README.md) et démarrez-le avec `xcodebuild test-without-building`.
2. Accédez au runner via un tunnel isolé (un tunnel CoreDevice chiffré ou une redirection loopback SSH), par USB avec `iproxy 8100 8100` (de libimobiledevice), ou directement sur `http://127.0.0.1:8100` pour un simulateur iOS. Les liaisons sur un réseau local Wi-Fi partagé sont refusées.
3. Passez `--wda-url` ou exportez `LUSOR_WDA_URL` :

```bash
export LUSOR_WDA_URL=http://127.0.0.1:8100
npx lusor-ai devices --wda-url "$LUSOR_WDA_URL"
npx lusor-ai run "Open Settings and turn on dark mode" --wda-url "$LUSOR_WDA_URL" --record
npx lusor-ai scrape app://settings
```

Lorsque ni l'option ni la variable d'environnement ne sont définies, les commandes locales sondent `http://127.0.0.1:8100`. Pour les enregistrements iPhone et `--formats video` via `iproxy`, redirigez les ports 9300, 9301 et 9302 en plus du port 8100 et gardez `ffmpeg` dans votre `PATH`. ReplayKit Broadcast transporte l'audio de l'application pendant qu'elle diffuse du son ; les clips vidéo Android ne contiennent que la vidéo.

### Exécuter depuis un clone

Installez avec [Bun](https://bun.sh) et exécutez `src/lusor-local.ts` depuis `apps/agent-service` :

```bash
git clone https://github.com/lusor-ai/lusor.git
cd lusor
(cd packages/local && bun install) && (cd apps/agent-service && bun install)
cd apps/agent-service

bun run src/lusor-local.ts devices
bun run src/lusor-local.ts run "Open Settings and tell me which Android version this phone runs."
bun run src/lusor-local.ts crawl app://settings --limit 3
```

Consultez [`apps/agent-service/README.md`](apps/agent-service/README.md) pour intégrer `runLocal` et configurer des modèles personnalisés dans [`config.toml`](apps/agent-service/config.toml).

### CLI native et crates Rust

L'espace de travail Rust sous `crates/` fournit trois paquets MIT : [`crates/lusor-format`](crates/lusor-format) (formateur d'écran avec support `wasm32-unknown-unknown`), [`crates/lusor-drivers`](crates/lusor-drivers) (pilotes locaux déterministes Android `adb` et iPhone WebDriverAgent en loopback, plus le moteur d'interaction par snapshots générationnels) et [`crates/lusor-cli`](crates/lusor-cli) (un binaire autonome `lusor`, 3,75 MiB allégé en release avec un démarrage à froid de 1,17 ms). Le contrôle Android fonctionne en Wi-Fi (`adb connect` et débogage sans fil), en USB `adb` et sur émulateurs Android. Le contrôle iPhone se connecte à Lusor WebDriverAgent en loopback (`http://127.0.0.1:8100`) via un tunnel isolé (`--wda-url`), `iproxy` USB ou un simulateur iOS.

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

Consultez [`crates/lusor-cli/README.md`](crates/lusor-cli/README.md) pour chaque sous-commande, code de sortie et variable d'environnement.

### Portage expérimental en Blood

[`experimental/lusor-blood`](experimental/lusor-blood) est un portage expérimental sous licence MIT du cœur déterministe de Lusor Local en [Blood](https://github.com/anomalyco/blood) (`0.0.22`). Blood `0.0.22` est un logiciel pré-alpha expérimental. Utilisez la CLI TypeScript `lusor-ai` ou le binaire Rust `lusor-cli` pour vos travaux en production. Ce portage couvre uniquement le cœur local déterministe, omet les bibliothèques TLS et cryptographiques de Blood et n'utilise aucun `std.Unsafe`.

Installez la chaîne d'outils officielle de Blood :

```bash
curl -fsSLO https://github.com/anomalyco/blood/raw/HEAD/tools/install/install.sh && sh install.sh
export PATH="$HOME/.blood/bin:$PATH"
```

Vérifiez, testez, compilez et lancez les benchmarks dans `experimental/lusor-blood` :

```bash
cd experimental/lusor-blood
blood --all-errors check
blood test
blood build --release -o ./lusor-blood
./lusor-blood devices
bash bench/run.sh
```

Résultats de parité et de performances à 3 voies issus de [`experimental/lusor-blood/BENCHMARKS.md`](experimental/lusor-blood/BENCHMARKS.md) :

| Métrique | TypeScript (Bun) | Rust (`lusor-cli` / bench) | Blood (`lusor-blood`) |
| --- | ---: | ---: | ---: |
| Taille du binaire (allégé) | 102,34 MiB (runtime Bun) | 5,85 MiB CLI / 0,52 MiB bench | 1,25 MiB |
| Démarrage à froid `--version` (médiane) | 22,16 ms | 1,41 ms CLI / 1,06 ms bench | 1,04 ms |
| Format `compact` à 440 nœuds (`large_catalog.xml`) | 2,84 ms | 1,16 ms | 1,07 ms |
| Parité SHA-256 de sortie (269 cas golden + 3 fixtures XML) | Référence | Correspondance exacte | Correspondance exacte |

Consultez [`experimental/lusor-blood/README.md`](experimental/lusor-blood/README.md) et [`experimental/lusor-blood/BENCHMARKS.md`](experimental/lusor-blood/BENCHMARKS.md) pour la méthodologie complète et les réserves.

---

## Contenu de ce dépôt

| Chemin | Description |
| --- | --- |
| [`packages/sdk`](packages/sdk) | `@lusor/sdk`, le client TypeScript pour l'API Lusor typé à partir de la spécification OpenAPI. MIT. |
| [`packages/sdk-python`](packages/sdk-python) | `lusor`, le client Python pour l'API Lusor en snake case. MIT. |
| [`packages/cli`](packages/cli) | `lusor-ai`, l'outil en ligne de commande pour les téléphones locaux et les exécutions `--cloud` (`npx lusor-ai`, `bunx --bun lusor-ai` ou `lusor` global). MIT. |
| [`packages/local`](packages/local) | `@lusor/local`, le pilote local Android `adb`, le pilote iPhone WDA, le lecteur d'arbre d'interface, `InteractEngine`, le crawler, les vérifications d'écran et l'enregistreur local. MIT. |
| [`apps/agent-service`](apps/agent-service) | Le runner d'agent mobile Lusor basé sur Pi, les outils téléphone, les runners de scraping et d'exploration, et `lusor-local`. MIT. |
| [`packages/format`](packages/format) | `@lusor/format`, qui sérialise les éléments d'écran sous forme de texte compact pour les modèles. MIT. |
| [`packages/pi`](packages/pi) | `@lusor/pi-phone-use`, l'extension [Pi](https://pi.dev) qui lit les écrans, explore les apps, recherche dans les apps vidéo et exécute des agents mobiles via Lusor Cloud. MIT. |
| [`apps/ios-wda`](apps/ios-wda) | Le runner Lusor WebDriverAgent, fork d'Appium WebDriverAgent v16.5.0. BSD-3-Clause. |
| [`apps/shared-adb-lib`](apps/shared-adb-lib) | Une bibliothèque Rust qui contrôle les champs de commande et le texte contre une liste de refus avant qu'`apps/ios-wda` ne les exécute. MIT. |
| [`crates/lusor-format`](crates/lusor-format) | Formateur d'écran en Rust identique octet par octet à `@lusor/format`, avec cibles natives et `wasm32`. MIT. |
| [`crates/lusor-drivers`](crates/lusor-drivers) | Pilotes locaux Rust Android `adb` et iPhone WDA en loopback, plus le moteur déterministe `InteractEngine`. MIT. |
| [`crates/lusor-cli`](crates/lusor-cli) | Binaire CLI Rust autonome `lusor` pour le contrôle local d'appareils, les diagnostics, l'installation de skills et l'interaction directe. MIT. |
| [`experimental/lusor-blood`](experimental/lusor-blood) | Portage expérimental pré-alpha en Blood `0.0.22` du cœur déterministe de Lusor Local et benchmarks à 3 voies. MIT. |
| [`kits`](kits) | Tâches exécutables d'automatisation mobile orientées résultat avec `SKILL.md`, runners typés `@lusor/sdk`, JSON Schemas et sorties d'exemple vérifiées. MIT. |
| [`skills`](skills) | Guides Markdown compacts apprenant à un agent à naviguer dans une application précise, un dossier par application. MIT. |
| [`skills-unverified`](skills-unverified) | App skills communautaires et brouillons avant vérification sur un téléphone réel. MIT. |
| [`examples`](examples) | Exemples TypeScript exécutables utilisant `@lusor/sdk` 2.1.0 pour les agents, la sortie structurée et le contrôle direct. MIT. |
| [`integrations/herdr`](integrations/herdr) | Herdr Mod et Layout pour lister les téléphones, lancer des tâches `lusor-ai` et afficher les écrans en direct à côté des terminaux. MIT. |
| [`integrations/rex`](integrations/rex) | Panneaux téléphoniques Rex (`rexphone`) pour afficher et piloter les écrans locaux Android, iPhone et Lusor Cloud dans Superlogical Rex sur macOS. MIT. |
| [`integrations/raycast`](integrations/raycast) | Extension Raycast pour macOS permettant de lancer des tâches sur les téléphones Lusor connectés et de consulter l'état des tâches, le Live View en lecture seule et les replays. MIT. |
| [`benchmarks/androidworld`](benchmarks/androidworld) | Preuves de l'exécution AndroidWorld de Lusor du 9 novembre 2026, y compris les six app skills pour les apps de test AndroidWorld (publiés comme preuve de benchmark ; l'agent de Lusor ne les charge pas). MIT. |

## Données de benchmark

Chaque tâche de l'exécution AndroidWorld du 9 novembre 2026 est publiée afin que chacun puisse vérifier le score :

- [Résultats](https://lusor.ai/benchmarks/androidworld) présente le score sur les deux évaluateurs, les temps et le coût.
- [Les 116 tâches](https://lusor.ai/benchmarks/androidworld/tasks) répertorie le résultat, les étapes et la vidéo de chaque tâche.
- [Données brutes](https://data.lusor.ai/benchmarks/androidworld/2026-11-09/index.json) fournit `task.json`, `steps.json` et la vidéo pour chaque tâche, avec [SHA256SUMS](https://data.lusor.ai/benchmarks/androidworld/2026-11-09/SHA256SUMS).
- [lusor-ai/androidworld](https://github.com/lusor-ai/androidworld) publie la méthode, les résultats par tâche et les données d'étapes dans un seul dépôt.

Ce score de 116/116 provient de la version de production de Lusor du 9 novembre 2026 avec DeepSeek V4.1 Flash (low effort). La CLI open source et le runner local de ce dépôt constituent une version distincte qui n'a pas été évaluée.

## Ressources

- [Documentation](https://docs.lusor.ai)
- [Article d'architecture Built on Pi](https://lusor.ai/blog/built-on-pi)
- [Référence API](https://docs.lusor.ai/api-reference/introduction)
- [Journal des modifications du SDK](packages/sdk/CHANGELOG.md)
- [Centre d'aide](https://docs.lusor.ai/help)

## Contribuer

Les issues et pull requests sont les bienvenues, en particulier de nouveaux Kits et App Skills. Lisez d'abord [CONTRIBUTING.md](CONTRIBUTING.md). Pour signaler une vulnérabilité, consultez [SECURITY.md](SECURITY.md).

## Utilisation responsable

Utilisez Lusor uniquement avec les comptes et applications que vous êtes autorisé à utiliser, et respectez les conditions de chaque application. Les App skills et Kits couvrent la navigation et l'utilisation légitime des applications ; les contributions contournant la sécurité, les limites de débit ou les conditions d'une application ne sont pas acceptées.

## Licence

La racine du dépôt, `packages/cli`, `packages/local`, `apps/agent-service`, `apps/android-engine`, `apps/android-app`, `packages/sdk`, `packages/sdk-python`, `packages/pi`, `packages/format`, `apps/shared-adb-lib`, `crates/*`, `experimental/lusor-blood`, `integrations/*`, `plugins`, `examples`, `challenges`, `skills`, `kits`, `skills-unverified`, `benchmarks` et `docs` sont sous licence MIT (voir [LICENSE](LICENSE)). `apps/ios-wda` est un fork de WebDriverAgent sous licence BSD 3-Clause dans [`apps/ios-wda/LICENSE`](apps/ios-wda/LICENSE). [NOTICE](NOTICE) répertorie chaque licence du dépôt, y compris le code tiers.

---

[Site web](https://lusor.ai) · [Docs](https://docs.lusor.ai) · [Earn](https://lusor.ai/earn) · [Discord](https://discord.gg/9tET4gQPV4) · [X](https://x.com/lusor_ai) · [Confidentialité](https://lusor.ai/privacy) · [Conditions](https://lusor.ai/terms)
