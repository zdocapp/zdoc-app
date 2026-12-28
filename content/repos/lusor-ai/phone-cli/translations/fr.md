# phone-cli

<p align="center">
  <a href="https://github.com/lusor-ai/phone-cli/actions/workflows/ci.yml"><img src="https://github.com/lusor-ai/phone-cli/actions/workflows/ci.yml/badge.svg" alt="CI"></a>
  <a href="https://www.npmjs.com/package/phone-cli"><img src="https://badgen.net/npm/v/phone-cli" alt="npm version"></a>
  <a href="LICENSE"><img src="https://badgen.net/badge/license/MIT/blue" alt="License: MIT"></a>
  <a href="https://glama.ai/mcp/servers/lusor-ai/phone-cli"><img src="https://glama.ai/mcp/servers/lusor-ai/phone-cli/badges/score.svg" alt="phone-cli MCP server"></a>
</p>

<p align="center">
  <a href="https://x.com/lusor_ai"><img src="https://shieldcn.dev/badge/Follow_on_X-000000.svg?size=sm&logoColor=fff&logo=x" alt="Follow on X"></a>
  <a href="https://discord.gg/9tET4gQPV4"><img src="https://shieldcn.dev/badge/Join_the_Discord-5865F2.svg?size=sm&logoColor=fff&logo=discord" alt="Join the Discord"></a>
  <a href="https://lusor.ai"><img src="https://shieldcn.dev/badge/Visit_lusor.ai-111111.svg?size=sm&logoColor=fff" alt="Visit lusor.ai"></a>
</p>

<p align="center">
  <a href="#quick-start">Démarrage rapide</a> · <a href="#platform-support">Plateformes prises en charge</a> · <a href="#1-prompt-agent-setup">Configuration en 1 prompt</a> · <a href="#mcp-server-setup">MCP (1 clic)</a> · <a href="#commands">Commandes</a>
</p>

<!-- Keep these links. Translations will automatically update with the README. -->
[Deutsch](https://zdoc.app/de/lusor-ai/phone-cli) | 
[English](https://zdoc.app/en/lusor-ai/phone-cli) | 
[Español](https://zdoc.app/es/lusor-ai/phone-cli) | 
[Français](https://zdoc.app/fr/lusor-ai/phone-cli) | 
[日本語](https://zdoc.app/ja/lusor-ai/phone-cli) | 
[한국어](README.ko.md) | 
[Português](https://zdoc.app/pt/lusor-ai/phone-cli) | 
[Русский](https://zdoc.app/ru/lusor-ai/phone-cli) | 
[中文](https://zdoc.app/zh/lusor-ai/phone-cli)

![phone-cli : contrôlez de vrais iPhones et appareils Android. Sans Xcode. Sans clés.](.github/assets/phone-cli-hero.jpg)

Laissez votre agent contrôler n'importe quel téléphone.

`phone-cli` fournit aux agents de codage un unique outil en ligne de commande et un serveur MCP stdio pour de vrais iPhones, des téléphones Android, des émulateurs et des téléphones cloud en option. Le mode local s'exécute directement sur votre machine sans compte Lusor, sans clé API de modèle et sans télémétrie.

## Démarrage rapide

```bash
npm install -g phone-cli
phone devices
phone doctor
phone snapshot
```

Vous pouvez également l'exécuter sans installation globale via `npx -y phone-cli devices`. L'installation globale fournit à la fois le binaire `phone` et l'alias `phone-cli`.

Dans la version `v0.6.0`, des binaires précompilés sont fournis sur npm et GitHub Releases pour macOS (`arm64`, `x64`) et Linux (`x64`). Windows et Linux (`arm64`) nécessitent une compilation depuis les sources avec Rust (`git clone https://github.com/lusor-ai/phone-cli && cd phone-cli/crates && cargo build --release -p phone-cli`).

## Inclus dans la v0.6.0

`phone-cli` `v0.6.0` sur npm et [github.com/lusor-ai/phone-cli](https://github.com/lusor-ai/phone-cli) inclut les 20 commandes CLI plates, `--format <compact|markdown|json>` (alias `md`), les 4 fichiers de skill intégrés et les 16 noms d'outils MCP :

- **Superpositions Live View, bouton Stop et correctif `READ-ONLY` (`v0.6.0`).** `phone live` affiche uniquement dans le navigateur des anneaux de pression animés, des tracés de balayage directionnels et une bannière d'action supérieure pour les actions navigateur comme pour les actions CLI/MCP locales (les captures d'écran de l'appareil restent propres), ajoute un bouton `Stop` en un clic (`POST /stop`) et corrige la visibilité du badge `READ-ONLY`.
- **Détection automatique multi-agents dans `phone skill install` (`v0.6.0`).** Exécuter `phone skill install` sans `--agent` ni `--target`/`--dir` détecte les répertoires racines d'agents locaux installés (`.claude`, `.codex`, `.cursor`, `.gemini`, `.openclaw`, `.hermes`, `.pi/agent` ou `.pi`, et `.agents`) et installe ensemble les 4 fichiers de skill embarqués (`SKILL.md`, `onboarding.md`, `install.md` et `setup-prompt.md`), en plus de prendre en charge `--agent gemini` et `--dir`.
- **Android TV, Fire TV et Wear OS via `adb` (`v0.6.0`).** Détection automatique de `formFactor` et `deviceOs` lors de `phone devices` et `phone doctor`, touches directionnelles/multimédias TV et couronne/boutons Wear OS dans `phone press`, ainsi que des badges d'état `[focused]` dans les instantanés.
- **Pilote local d'appareils Apple virtuels `vphone-cli` 3.x (`v0.6.0`).** Découvre automatiquement les VM `vphone-cli` 3.x actives depuis `~/.vphone/machines/*/vphone.sock` sur les Mac Apple Silicon avec Full SIP activé et sans Xcode, ou se connecte via `--vphone-sock <path>` ou l'adresse de bouclage `--vphone-url http://127.0.0.1:<port>`.
- **Mise à jour vers `idevice 0.1.69` et durcissement par `File::try_lock()` du système (`v0.6.0`).** Met à niveau la pile native CoreDevice iOS 27+ vers `idevice 0.1.69` et protège les alias d'appareils, l'état WDA et les journaux d'événements Live View à l'aide de `File::try_lock()` du système d'exploitation.
- **Configuration et lancement automatiques de Xcode WDA sur Mac.** `phone wda` (`setup`, `start`, `stop`, `status`) compile, signe, lance et redirige WebDriverAgent automatiquement sur macOS pour les iPhones antérieurs à iOS 27 (comme iOS 26) et les simulateurs iOS/iPhone démarrés, grâce à un relais `usbmuxd` en processus écrit en pur Rust sans aucune dépendance à `iproxy`.
- **Vrais noms d'appareils, alias, sélection intelligente et Wi-Fi iPhone en CLI.** `phone devices` affiche les vrais noms d'iPhone, versions d'iOS et modèles Android ; `phone devices rename <id-or-name> <alias>` (alias `name`, `--clear`, `unname`) enregistre des alias personnalisés dans `~/.phone-cli/devices.json` utilisables via `-d <name-or-alias>` ; les commandes sans appareil spécifié sélectionnent automatiquement l'unique appareil prêt ; `phone devices wifi` (ainsi que l'activation automatique au mieux sur les iPhones USB jumelés) active l'accès lockdown Wi-Fi iOS sans Finder.
- **Instantané et capture d'écran combinés.** `phone snapshot --screenshot [path] [--base64]` et `phone read --screenshot [path] [--base64]` capturent l'arbre d'interface utilisateur et la capture PNG en un seul appel (sans surcoût en cas d'omission), et les outils MCP `phone_snapshot` / `phone_read` renvoient un bloc `image` en ligne lorsque `screenshot: true`.
- **Contrôle principal, inspection navigateur, cartes d'applications, enregistrement et MCP.** Verbes plats (`devices`, `doctor`, `snapshot`/`tree`, `read [-i]`, `tap`, `type`, `swipe`, `scroll`, `press`, `open`, `screenshot`), `phone browser` (alias `phone cdp`, dont `phone browser call` et la passerelle `--cdp-compat` WebKit Inspector pour iOS 27+), `phone map`, `phone walk`, `phone record`, `phone watch` et `phone mcp` (16 noms d'outils : 15 listés dans `tools/list` plus l'alias `phone_cdp`).

## Plateformes prises en charge

`phone-cli` réunit l'arbre d'accessibilité et les entrées HID natifs iOS 27+, le contrôle Android `adb` via USB, Wi-Fi et émulateurs, des références générationnelles `{ ref, seq }`, des skills d'agent et MCP intégrés, ainsi qu'une option `--cloud` dans une seule CLI.

| Cible | Connexion et système | Lecture d'écran et entrées | Inspection navigateur | Compte et coût |
| --- | --- | --- | --- | --- |
| Vrai iPhone (iOS 27+) | USB, Wi-Fi ou Tailscale directement intégrés dans l'unique binaire `phone` (avec activation automatique du Wi-Fi en CLI sur les iPhones USB jumelés). Des binaires précompilés `v0.6.0` sont fournis pour macOS (`arm64`, `x64`) et Linux (`x64`) ; compilez depuis les sources avec Rust sur Windows et Linux (`arm64`). Aucun besoin de Xcode, WebDriverAgent, signature Apple Developer ou binaire `phone-ios` séparé. | Lit directement l'arbre d'accessibilité iOS avec entrées tactiles et clavier HID natives, sans capturer de fenêtre iPhone Mirroring sur Mac ni recourir à Vision OCR. | WebKit Inspector pour Safari et WebView avec passerelle `--cdp-compat` en option. | Gratuit en local, sans compte, sans clé API de modèle, sans télémétrie. |
| Vrai iPhone (antérieur à iOS 27) et Xcode Simulator | Sur macOS avec Xcode, `phone wda start` (ou `phone wda start --simulator`) compile, lance et redirige automatiquement WebDriverAgent en processus (`usbmuxd`, sans `iproxy`) pour les iPhones antérieurs à iOS 27 et les simulateurs iOS/iPhone démarrés. `--wda-url <url>` permet aussi de se connecter à tout exécuteur WebDriverAgent externe via un tunnel isolé, USB `iproxy` ou Simulator. | Lit l'arbre d'accessibilité iOS avec références `{ ref, seq }`, appui, saisie, balayage, défilement et `snapshot --screenshot` combiné. | Utilisez iOS 27+ natif ou Android pour l'inspection navigateur/CDP. | Gratuit en local, sans compte, sans clé API de modèle, sans télémétrie. |
| Appareil Apple virtuel local `vphone-cli` 3.x | Sur les Mac Apple Silicon avec Full SIP activé et sans Xcode, `phone devices` détecte automatiquement les VM `vphone-cli` 3.x en cours d'exécution depuis `~/.vphone/machines/*/vphone.sock` (et les sockets Launchpad), ou se connecte via `--vphone-sock <path>` ou l'adresse de bouclage `--vphone-url http://127.0.0.1:<port>` (`VPHONE_API_TOKEN`). | Lit l'arbre d'accessibilité iOS natif (`ui.tree`) avec références générationnelles `{ ref, seq }`, tactile HID, saisie Unicode, touches matérielles, ouverture d'URL FrontBoard et captures PNG. | Utilisez un iOS 27+ physique ou Android pour l'inspection navigateur/CDP. | Gratuit en local, sans compte, sans clé API de modèle, sans télémétrie. |
| Vrai Android et émulateurs (téléphones, tablettes, Android TV, Fire TV, Wear OS) | `adb` USB, Débogage sans fil ou `adb connect` en Wi-Fi, et émulateurs Android. Détection automatique de `formFactor` et `deviceOs` (`android`, `android-tv`, `fire-tv`, `wear-os`) pendant `phone devices` et `phone doctor` sans aucun appel supplémentaire sur les chemins d'appui ou d'action. Des binaires précompilés `v0.6.0` sont fournis pour macOS (`arm64`, `x64`) et Linux (`x64`) ; compilez depuis les sources avec Rust sur Windows et Linux (`arm64`). | Lit l'arbre d'accessibilité UI Android avec références `{ ref, seq }`, badges d'état `[focused]` pour la navigation au pavé directionnel, touches télécommande TV et Wear OS, ainsi que saisie ASCII et Unicode. | CDP Chrome et WebView, y compris `phone browser call`. | Gratuit en local, sans compte, sans clé API de modèle, sans télémétrie. |
| Option `--cloud` | Les mêmes commandes plates de contrôle sur des iPhones et Android hébergés sur Lusor Cloud avec `LUSOR_API_KEY`. | Les mêmes commandes de contrôle, références `{ ref, seq }` et outils `phone mcp` pour des exécutions sans surveillance, accessibles sous Linux ou en parallèle avec de vraies applications App Store et Play Store. | `phone --cloud --device <id> browser ws` (ou `cdp ws`) renvoie l'URL WebSocket CDP de Cloud Android (`tabs`, `eval`, `url` et `call` sont uniquement locaux). | Compte et crédits Lusor Cloud en option lorsque vous passez `--cloud`. |

L'arbre d'accessibilité et les entrées HID natifs iOS 27+ sont intégrés directement dans le binaire unique `phone`, sans Xcode, sans WebDriverAgent et sans binaire `phone-ios` distinct. `PHONE_IOS_DRIVER_BIN` reste disponible en surcharge optionnelle, `--wda-url <url>` prend en charge les anciens exécuteurs iOS et simulateurs Xcode, et les VM locales `vphone-cli` 3.x sont automatiquement détectées via `vphone.sock` (ou ciblées avec `--vphone-sock` / `--vphone-url` en bouclage). Carryseed est un bac à sable espace utilisateur iOS local distinct sur Mac avec écrans uniquement en OCR et sans applications App Store chiffrées ; `phone-cli` reste la CLI et le serveur MCP unifiés sur iPhones physiques, simulateurs Xcode, VM locales `vphone-cli` 3.x, Android et `--cloud` avec arbres d'accessibilité natifs et références générationnelles.

## Configuration d'agent en 1 prompt

Collez ce prompt dans Claude Code, Codex, Cursor, Gemini CLI, OpenClaw, Hermes ou Pi :

```text
Install phone-cli (`npm install -g phone-cli`, or run each command below with `npx -y phone-cli`), register the skill (`phone skill install`, or `phone skill install --agent <claude|codex|cursor|gemini|openclaw|hermes|pi> --scope user`, or `phone skill install --dir <client-skills-dir>`), run `phone doctor`, and walk me through connecting my iPhone or Android phone using https://github.com/lusor-ai/phone-cli/blob/main/skills/phone/onboarding.md and https://github.com/lusor-ai/phone-cli/blob/main/skills/phone/install.md.
```

L'exécution de `phone skill install` sans `--agent` ni `--dir`/`--target` analyse votre répertoire personnel (`--scope user`, par défaut) ou l'espace de travail courant (`--scope project`) à la recherche de répertoires racines d'agents existants (`.claude`, `.codex`, `.cursor`, `.gemini`, `.openclaw`, `.hermes`, `.pi/agent` ou `.pi`, et `.agents`), installe le pack complet de 4 fichiers de skill dans chaque répertoire d'agent détecté en une seule commande et affiche tous les chemins installés. Si aucun de ces répertoires n'existe encore, il utilise `.agents/skills/phone/SKILL.md` par défaut. Vous pouvez aussi cibler un agent précis avec `--agent <name>` ou un dossier personnalisé avec `--dir <dir>` (alias `--target <dir>`).

```bash
phone skill show
phone skill install
phone skill install --agent claude --scope user
phone skill install --agent codex --scope user
phone skill install --agent cursor --scope project
phone skill install --agent gemini --scope user
phone skill install --agent openclaw --scope user
phone skill install --agent hermes --scope user
phone skill install --agent pi --scope user
phone skill install --dir ./custom-skills-dir
```

`phone skill install` embarque et installe ensemble les 4 fichiers groupés (`SKILL.md`, `onboarding.md`, `install.md` et `setup-prompt.md`).

### Configuration du serveur MCP

`phone mcp` démarre un serveur MCP stdio JSON-RPC 2.0 en local, ou vers des téléphones Lusor Cloud lorsque vous passez `--cloud`. Il expose 16 noms d'outils MCP (15 outils listés dans `tools/list` plus l'alias rétrocompatible `phone_cdp`) :

- **Contrôle principal et navigateur (13 noms d'outils).** `phone_devices`, `phone_doctor`, `phone_snapshot`, `phone_read`, `phone_tap`, `phone_type`, `phone_swipe`, `phone_scroll`, `phone_press`, `phone_open`, `phone_screenshot` et `phone_browser` (`phone_cdp` étant conservé comme alias).
- **Cartes d'applications en ligne en lecture seule (3 outils).** `phone_map_show`, `phone_map_route` et `phone_map_validate`. Par sécurité, ces trois outils MCP `phone_map_*` n'acceptent que des objets JSON `map` en ligne et refusent les arguments `path` de fichiers hôtes ; utilisez la CLI locale `phone map` pour lire des fichiers sur disque.

Installation en 1 clic ou 1 ligne :

- **Cursor :** [Installer dans Cursor](https://cursor.com/en/install-mcp?name=phone-cli&config=eyJjb21tYW5kIjoibnB4IiwiYXJncyI6WyIteSIsInBob25lLWNsaSIsIm1jcCJdfQ==)
- **VS Code :** [Installer dans VS Code](https://insiders.vscode.dev/redirect/mcp/install?name=phone-cli&config=%7B%22type%22%3A%22stdio%22%2C%22command%22%3A%22npx%22%2C%22args%22%3A%5B%22-y%22%2C%22phone-cli%22%2C%22mcp%22%5D%7D)
- **Pi :** exécutez `pi install npm:pi-phone-cli` (extension native Pi sans dépendance avec 18 outils plats `phone_*`, commande `/phone` et `SKILL.md` intégré)
- **Marketplace Claude Code :** exécutez `/plugin install phone-cli --marketplace lusor-ai/phone-cli`

```bash
# Pi (native extension + skill)
pi install npm:pi-phone-cli

# Claude Code (1-line MCP install)
claude mcp add phone-cli -- npx -y phone-cli mcp

# Codex (1-line MCP install)
codex mcp add phone-cli -- npx -y phone-cli mcp
```

Ou ajoutez directement le serveur stdio dans la configuration de n'importe quel client MCP :

```json
{
  "mcpServers": {
    "phone": {
      "command": "npx",
      "args": ["-y", "phone-cli", "mcp"]
    }
  }
}
```

Passez `["-y", "phone-cli", "mcp", "--cloud"]` avec `LUSOR_API_KEY` dans l'environnement du serveur pour exposer les téléphones de votre espace de travail Lusor Cloud via les mêmes outils `phone_*`.

## Premier lancement sûr et actions

La plupart des commandes affichent par défaut un texte compact et économe en jetons (`phone read` produit du Markdown par défaut). Ajoutez `--json` pour une sortie JSON stricte, ou `--format <compact|markdown|json>` (alias `md` pour `markdown`) pour choisir le format.

Commencez par des vérifications en lecture seule pour confirmer votre pilote et inspecter l'écran actuel :

```bash
phone doctor
phone devices
phone snapshot
```

Avant d'agir, lisez les références affichées par `phone snapshot` et choisissez le contrôle souhaité. Les références comme `e4` et `e2` ci-dessous ne sont que des exemples tirés d'un instantané ; exécutez toujours un nouveau `phone snapshot` après une action avant de cibler de nouveaux éléments :

```bash
# 1. Open an app or URL and capture a snapshot (seq + e0..eN refs)
phone open com.apple.Preferences
phone snapshot

# 2. Tap a ref from your snapshot output with a --seq guard
phone tap e4 --seq 1

# 3. Take a fresh snapshot before targeting elements on the new screen
phone snapshot
phone type "Wi-Fi" --ref e2 --clear --submit

# 4. Scroll, swipe, and return to the home screen (back and recent are Android keys)
phone scroll down --amount 0.6
phone swipe up
phone press home

# 5. Save a screenshot or inspect browser tabs
phone screenshot ./screen.png
phone browser tabs
```

### Références générationnelles et `StaleRefError`

`phone snapshot` (alias `phone tree` ; passez `-i` pour les éléments interactifs uniquement) attribue un numéro `seq` monotone et des références `e0..eN` à l'écran courant. L'état de session est enregistré automatiquement par appareil dans `~/.phone-cli/sessions/` (modifiable via `--session` ou `--id`).

Passer `--seq <n>` à `phone tap` ou `phone type --ref` rejette les références obsolètes lorsque la séquence d'instantanés a progressé après des actions ou attentes antérieures, et renvoie un écran à jour au lieu d'agir sur une référence périmée. Vous pouvez aussi cibler des éléments en direct via un sélecteur indexé à partir de 0 (`--text`, `--desc` ou `--res`, avec `--index` optionnel) ou par coordonnées (`phone tap 540 1200`).

## Référence des commandes

### Drapeaux globaux

| Drapeau | Description |
| --- | --- |
| `--device <id-or-name>`, `-d <id-or-name>` | Cible un téléphone précis par ID d'appareil, alias personnalisé (`phone devices rename`) ou nom affiché. En cas d'omission, sélectionne automatiquement l'unique téléphone local prêt. |
| `--platform <ios\|android>` | Restreint la résolution d'appareil à `ios` (accepte aussi `iphone`) ou `android`. |
| `--wda-url <url>` | Connecte à une URL d'exécuteur WebDriverAgent isolé (tunnel, USB `iproxy` ou iOS Simulator) au lieu d'iOS 27+ natif. |
| `--vphone-sock <path>` | Connecte directement à un socket Unix local `vphone-cli` 3.x (`vphone.sock` ; également configurable via `VPHONE_SOCK`). |
| `--vphone-url <url>` | Connecte à un point de terminaison HTTP RPC local uniquement (bouclage) pour `vphone-cli` 3.x (`http://127.0.0.1:<port>`, `VPHONE_API_TOKEN` optionnel ; également configurable via `VPHONE_API_URL`). Les URL hors bouclage sont rejetées. |
| `--cloud` | Exécute la commande sur des téléphones Lusor Cloud à l'aide de `LUSOR_API_KEY`. |
| `--session <name>`, `--id <name>` | Remplace la session par appareil par défaut enregistrée dans `~/.phone-cli/sessions/`. |
| `--format <compact\|markdown\|json>` | Choisit le format de sortie (`compact`, `markdown`, `md` ou `json` ; `phone map show` accepte également `mermaid`). |
| `--json` | Produit une sortie JSON stricte au lieu d'un texte compact. |

### Commandes

Les 20 commandes CLI plates disponibles dans la `v0.6.0` :

| Commande | Syntaxe | Description |
| --- | --- | --- |
| `devices` | `phone devices [rename <id-or-name> <alias> \| rename <id-or-name> --clear \| unname <id-or-name> \| wifi [id-or-name]]` | Liste les appareils Apple locaux connectés (iPhones, iPads, simulateurs, invités virtuels iOS/iPadOS/tvOS/watchOS/visionOS de `vphone-cli` 3.x), les appareils Android (téléphones, tablettes, Android TV, Fire TV, Wear OS) ou les appareils de l'espace de travail avec `--cloud`, incluant les métadonnées `formFactor` et `deviceOs` en sortie compacte, Markdown et JSON ; enregistre des alias personnalisés (`~/.phone-cli/devices.json`) ; active l'accès lockdown Wi-Fi iPhone depuis la CLI. |
| `doctor` | `phone doctor [ios\|android\|cloud]` | Vérifie l'état des pilotes, la disponibilité du transport, les indications concrètes `phone wda start` sur macOS et les identifiants pour `ios`, `android` ou `cloud`. |
| `wda` | `phone wda setup [--simulator] [--team <id>] [--bundle-prefix <id>] [--wda-source <dir>] [--rebuild] [--timeout-s <n>]` / `phone wda start [--port <n>] [--simulator] [--team <id>] [--bundle-prefix <id>] [--wda-source <dir>] [--rebuild] [--foreground] [--timeout-s <n>]` / `phone wda stop [--port <n>] [--timeout-s <n>]` / `phone wda status [--port <n>]` | Gestionnaire automatique d'installation et de cycle de vie Xcode WebDriverAgent sur macOS pour les iPhones antérieurs à iOS 27 (avec relais `usbmuxd` en processus) et les simulateurs iOS/iPhone démarrés. Local uniquement, CLI uniquement. |
| `snapshot` | `phone snapshot [-i] [--screenshot [path]] [--base64]` (alias `phone tree`) | Lit l'arbre d'accessibilité de l'interface active et attribue `seq` ainsi que les références `e0..eN`. Passez `-i` pour les éléments interactifs uniquement et `--screenshot` pour capturer un PNG dans le même appel. |
| `read` | `phone read [-i] [--screenshot [path]] [--base64]` | Lit l'écran actif sous forme de Markdown propre par défaut (modifiable via `--format compact` ou `--json`), avec capture `--screenshot` en option. |
| `tap` | `phone tap <ref> [--seq <n>]` / `phone tap <x> <y>` / `phone tap --text\|--desc\|--res <val> [--index <n>]` | Appuie sur une référence d'instantané avec garde `seq` optionnelle, sur des coordonnées exactes ou sur un sélecteur en direct indexé à partir de 0. |
| `type` | `phone type <text> [--ref <eN> [--seq <n>] \| --text\|--desc\|--res <val> [--index <n>]] [--clear] [--submit]` | Saisit du texte ASCII ou Unicode dans le champ actif ou un élément ciblé, avec garde `seq` optionnelle, sélecteur `--index` à base 0, effacement et validation. |
| `swipe` | `phone swipe <x1> <y1> <x2> <y2> [--ms <n>]` / `phone swipe <up\|down\|left\|right> [--ms <n>]` | Effectue un balayage par coordonnées ou directionnel, avec durée optionnelle en millisecondes (`--ms`, de `1` à `60000`, `300` par défaut). |
| `scroll` | `phone scroll <up\|down\|left\|right> [--amount <0.05..0.95>]` | Fait défiler dans une direction d'une fraction de l'écran (recommandé `0.05` à `0.95`, accepté `(0.0, 1.0]`, `0.6` par défaut). |
| `press` | `phone press <key>` | Envoie une touche de base (`home`, `back`, `enter`, `backspace`, `tab`, `escape`, `up`, `down`, `left`, `right`, `recent`, `search`, `volume-up`, `volume-down`, `power`), une touche directionnelle ou multimédia de télécommande TV (`dpad_up`, `dpad_down`, `dpad_left`, `dpad_right`, `dpad_center`/`select`/`ok`, `menu`, `play_pause`, `media_play`, `media_pause`, `media_next`, `media_prev`, `rewind`, `fast_forward`, `channel_up`, `channel_down`, `mute`, `captions`, `guide`, `info`) ou une touche Wear OS / montre (`stem_primary`/`crown`/`watch_button`, `stem_1`, `stem_2`, `stem_3`, `sleep`, `wakeup`). |
| `open` | `phone open <app-or-url>` | Lance une application par Bundle ID, nom de package, alias d'application ou URL. |
| `screenshot` | `phone screenshot [path] [--base64]` | Enregistre une capture d'écran PNG au chemin indiqué ou par défaut, ou affiche les données PNG encodées en base64 avec `--base64`. |
| `browser` (`cdp`) | `phone browser <tabs\|ws\|url [new-url]\|eval <js>\|call <method> [params-json]> [--port <n>] [--tab <id-or-index>] [--protocol <webkit\|cdp>] [--cdp-compat]` | Inspecte les onglets du navigateur, affiche ou sert des points de terminaison WebSocket, évalue du JavaScript, lit ou ouvre des URL, ou envoie des appels JSON-RPC bruts sur Android Chrome/WebViews et la passerelle WebKit Inspector iOS 27+. `--protocol <webkit\|cdp>` et `--cdp-compat` s'appliquent uniquement à `phone browser ws` (impossible de combiner `--protocol webkit` avec `--cdp-compat`). En mode `--cloud`, seul `ws` avec `--device <id>` est pris en charge (URL WebSocket CDP de Cloud Android). |
| `map` | `phone map <show\|route\|validate\|sanitize\|record> ...` | Affiche (`--format compact\|markdown\|json\|mermaid`), calcule un itinéraire (`--to`, `--app`, `--from-title`, `--max-depth`), valide (`--strict`), nettoie les données personnelles (PII) et arêtes de coordonnées brutes (`--out`, `--in-place`, `--drop-points`) ou enregistre (`--out`, `--steps`, `--interval-ms`, `--sanitize`, local uniquement) des fichiers canoniques `app-map.json`. |
| `walk` | `phone walk [--app <app>] [--max-steps <n>] [--max-depth <n>] [--out <path>] [--checkpoint <path>] [--resume <path>] [--sanitize] [--dry-run]` | Explore une application locale en parcours en largeur (BFS) sans aucune clé API LLM, avec liste de refus de sécurité et points de contrôle atomiques (`0600`). Local uniquement. |
| `live` | `phone live [--port <0..65535>] [--interval-ms <100..10000>] [--read-only] [--open]` | Sert une vue Live View locale dans le navigateur sur `127.0.0.1` avec superpositions d'éléments interactives, anneaux de pression animés côté navigateur uniquement, tracés de balayage directionnels et bannière d'action supérieure pour le navigateur et les actions CLI/MCP locales (les captures restent propres), bouton Stop en un clic, commandes protégées contre CSRF et commandes `phone` copiables. Local uniquement. |
| `record` | `phone record [--out <dir>] [--max-steps <1..500>] [--interval-ms <200..10000>] [--duration-s <1..600>] [--video] [--audio [--audio-device <name>]] [--sanitize] [--script]` | Enregistre des étapes UI horodatées (`steps.json` `0600`) et des images clés PNG dans un répertoire privé `0700`, avec `recording.mp4`, `audio.wav`, masquage des PII et `replay.sh` `0700` en option. Local uniquement (rejette `--cloud`). Si un processus d'enregistrement est interrompu brutalement en cours de route, utilisez un nouveau répertoire `--out` ou ne supprimez `.phone-record.lock` qu'après avoir confirmé qu'aucun enregistreur n'est actif. |
| `watch` | `phone watch <recording-dir-or-video> [--ocr auto\|tesseract\|byok\|none] [--transcribe auto\|whisper\|none] [--byok-url <url>] [--byok-model <name>] [--max-frames <1..500>] [--fps <0.1..10.0>] [--loop-threshold <2..20>] [--out <path>] [--format compact\|markdown\|json]` | Analyse hors ligne un répertoire `phone record` ou une vidéo autonome en pur Rust pour détecter les changements de scène et les blocages ou boucles cycliques de période 2 à 4, avec en option OCR local `tesseract`, transcription audio locale Whisper (`PHONE_CLI_WHISPER_MODEL`) ou OCR vision BYOK activé à la demande (`--byok-url` en `https://` ou `http://` de bouclage avec `--byok-model` et `PHONE_CLI_API_KEY` ou `OPENAI_API_KEY` ; aucun appel réseau sinon). Local uniquement, CLI uniquement (rejette `--cloud`). |
| `skill` | `phone skill [show\|install] [--agent claude\|codex\|cursor\|gemini\|openclaw\|hermes\|pi] [--scope user\|project] [--target\|--dir <dir>]` | Affiche ou installe les 4 fichiers de skill d'agent `phone-cli` embarqués (`SKILL.md`, `onboarding.md`, `install.md`, `setup-prompt.md`). Si `--agent` et `--target`/`--dir` sont omis, détecte automatiquement les répertoires d'agents locaux installés (avec repli sur `.agents/skills/phone/SKILL.md` si aucun n'existe) et signale chaque chemin installé. |
| `mcp` | `phone mcp` | Démarre le serveur MCP stdio JSON-RPC 2.0 en local ou avec `--cloud` (16 noms d'outils : 15 listés dans `tools/list` plus l'alias `phone_cdp`). |

## Besoin de téléphones sans surveillance ou en parallèle ?

Le mode local fonctionne sur votre propre iPhone, appareil Android ou émulateur sans compte ni clé de modèle. Lorsque vous avez besoin d'exécutions sans surveillance, de réinitialisations propres ou de téléphones en parallèle, créez une clé `LUSOR_API_KEY` sur [app.lusor.ai](https://app.lusor.ai) et passez `--cloud` pour exécuter les commandes de contrôle et `phone mcp` sur des iPhones et Android Lusor Cloud. En mode `--cloud`, l'inspection navigateur prend en charge `phone --cloud --device <id> browser ws` (ou `cdp ws`) pour Cloud Android tandis que `tabs`, `eval`, `url` et `call` sont uniquement locaux ; `map record`, `walk`, `live`, `record` et `watch` sont également locaux uniquement (utilisez la vue Cloud Live View hébergée dans le tableau de bord Lusor pour les Cloud Phones). Le code source se trouve sur [github.com/lusor-ai/phone-cli](https://github.com/lusor-ai/phone-cli), la documentation `phone-cli` sur [docs.phone-cli.dev](https://docs.phone-cli.dev) et la documentation Lusor Cloud sur [docs.lusor.ai](https://docs.lusor.ai).

## Bon à savoir

- **Binaires précompilés vs compilation depuis les sources.** Des archives précompilées `v0.6.0` sont disponibles pour macOS (`arm64`, `x64`) et Linux (`x64`). Sous Windows et Linux (`arm64`), compilez depuis les sources avec Rust (`git clone https://github.com/lusor-ai/phone-cli && cd phone-cli/crates && cargo build --release -p phone-cli`).
- **iOS 27+ vs anciennes versions d'iOS et simulateurs.** Les vrais iPhones sous iOS 27+ fonctionnent via USB, Wi-Fi ou Tailscale sans Xcode et sans WebDriverAgent. Les iPhones antérieurs à iOS 27 (comme iOS 26) et les simulateurs iOS/iPhone démarrés utilisent `phone wda` sur macOS avec Xcode, ou `--wda-url <url>` vers un exécuteur WebDriverAgent externe. `phone devices` détecte et classe également les simulateurs iPad, Apple TV, Apple Watch et Vision Pro démarrés sur macOS.
- **Confidentialité locale par défaut.** Les commandes locales ne nécessitent aucun compte Lusor, aucune clé API de modèle et n'émettent aucune télémétrie. Les appels cloud ne sont effectués que lorsque vous passez `--cloud` avec `LUSOR_API_KEY`.

## Paquets compagnons

- `pi-phone-cli` ([npm](https://www.npmjs.com/package/pi-phone-cli)). Extension et skill natives Pi sans dépendance encapsulant `phone-cli` (`pi install npm:pi-phone-cli`).
- [`blood-phone`](https://github.com/lusor-ai/blood-phone) ([npm](https://www.npmjs.com/package/blood-phone)). Le premier outil de contrôle téléphonique écrit en Blood (binaire unique allégé de 1,45 Mio, démarrage à froid de 1,17 ms, zéro dépendance externe).
- `device-cli` ([npm](https://www.npmjs.com/package/device-cli), [crates.io](https://crates.io/crates/device-cli)). Wrapper multi-appareils au-dessus de `phone-cli` couvrant téléphones, tablettes, téléviseurs, montres, simulateurs, émulateurs et invités locaux `vphone-cli` 3.x.
- `tvos-cli` ([npm](https://www.npmjs.com/package/tvos-cli), [crates.io](https://crates.io/crates/tvos-cli)). Wrapper au-dessus de `phone-cli` avec valeurs par défaut Apple pour les workflows tvOS et télécommande TV.
- `watchos-cli` ([npm](https://www.npmjs.com/package/watchos-cli), [crates.io](https://crates.io/crates/watchos-cli)). Wrapper au-dessus de `phone-cli` avec valeurs par défaut Apple pour les workflows watchOS.
- `wear-cli` ([npm](https://www.npmjs.com/package/wear-cli), [crates.io](https://crates.io/crates/wear-cli)). Wrapper au-dessus de `phone-cli` avec valeurs par défaut Android et exemples de touches Wear OS.

## Contribuer

`github.com/lusor-ai/phone-cli` est le dépôt des pull requests pour la CLI, les pilotes de plateforme, la documentation et les cartes d'applications nettoyées (`app_maps/<app>/app-map.json`). Signalez les problèmes reproductibles accompagnés d'une sortie de commande nettoyée sur [github.com/lusor-ai/phone-cli/issues](https://github.com/lusor-ai/phone-cli/issues) et lisez [CONTRIBUTING.md](CONTRIBUTING.md) avant d'ouvrir une pull request. Les pull requests de cartes d'applications suivent [app_maps/SCHEMA.md](app_maps/SCHEMA.md) et doivent réussir `phone map validate <path> --strict`.

Jusqu'à la fin de la migration du catalogue de skills d'applications, les skills d'applications mobiles sont soumises sur [github.com/lusor-ai/lusor](https://github.com/lusor-ai/lusor) en suivant [CONTRIBUTING.md#app-skills](https://github.com/lusor-ai/lusor/blob/main/CONTRIBUTING.md#app-skills). Soumettez les nouvelles skills et les défis de recrutement sous `skills-unverified/<app>/SKILL.md`, et les mises à jour vérifiées sous `skills/<app>/`.

## Crédits

`phone-cli` s'appuie sur les projets open source et standards suivants :

- [`idevice`](https://github.com/jkcoxson/idevice) et [`jktcp`](https://github.com/jkcoxson/jktcp) par Jackson Coxson (licence MIT). Pile protocolaire CoreDevice tunnel, RSD, DDI/Cryptex1, HID et WebInspector alimentant le contrôle iOS 27+ sans Xcode.
- Android Platform Tools (`adb` et `uiautomator`) et Chrome DevTools Protocol (CDP). Contrôle d'appareils Android, arbre d'accessibilité UI et inspection navigateur.
- [Appium WebDriverAgent](https://github.com/appium/WebDriverAgent) (BSD-3-Clause). Solution de repli optionnelle `--wda-url` pour les anciennes versions d'iOS et les simulateurs iOS.
- [Model Context Protocol (MCP)](https://modelcontextprotocol.io). Serveur stdio JSON-RPC 2.0 exposé par `phone mcp`.

**Pourquoi ce projet existe.** Les agents de codage pilotent déjà très bien les terminaux et les navigateurs, tandis que les vrais téléphones restent bloqués par la signature Xcode, des boucles OCR fragiles et des scripts jetables. `phone-cli` place de vrais iPhones, des appareils Android, des simulateurs et des téléphones cloud en option derrière un seul binaire rapide, un seul modèle de références d'arbre d'accessibilité et un seul serveur MCP stdio.
