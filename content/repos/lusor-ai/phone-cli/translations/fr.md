# phone-cli

Laissez votre agent contrôler n'importe quel téléphone.

![phone-cli : contrôlez un vrai iPhone ou téléphone Android depuis votre terminal](.github/assets/phone-cli-hero.jpg)

<p align="center">
  <a href="https://github.com/lusor-ai/phone-cli/actions/workflows/ci.yml"><img src="https://github.com/lusor-ai/phone-cli/actions/workflows/ci.yml/badge.svg" alt="CI"></a>
  <a href="https://www.npmjs.com/package/phone-cli"><img src="https://badgen.net/npm/v/phone-cli" alt="npm version"></a>
  <a href="LICENSE"><img src="https://badgen.net/badge/license/MIT/blue" alt="MIT License"></a>
  <a href="https://glama.ai/mcp/servers/lusor-ai/phone-cli"><img src="https://glama.ai/mcp/servers/lusor-ai/phone-cli/badges/score.svg" alt="Glama MCP score"></a>
</p>

<p align="center">
  <a href="https://x.com/lusor_ai"><img src="https://shieldcn.dev/badge/Follow_on_X-000000.svg?size=sm&logoColor=fff&logo=x" alt="Follow on X"></a>
  <a href="https://discord.gg/9tET4gQPV4"><img src="https://shieldcn.dev/badge/Join_the_Discord-5865F2.svg?size=sm&logoColor=fff&logo=discord" alt="Join the Discord"></a>
  <a href="https://lusor.ai"><img src="https://shieldcn.dev/badge/Visit_lusor.ai-111111.svg?size=sm&logoColor=fff" alt="Visit lusor.ai"></a>
</p>


<p align="center">
  <a href="#quick-start">Démarrage rapide</a> · <a href="#platform-support">Plateformes prises en charge</a> · <a href="#1-prompt-agent-setup">Configuration en 1 prompt</a> · <a href="#mcp-server-setup">MCP (1 clic)</a> · <a href="#commands">Commandes</a>
</p>

[Deutsch](https://zdoc.app/de/lusor-ai/phone-cli) | 
**English** | 
[Español](https://zdoc.app/es/lusor-ai/phone-cli) | 
[Français](https://zdoc.app/fr/lusor-ai/phone-cli) | 
[日本語](https://zdoc.app/ja/lusor-ai/phone-cli) | 
[한국어](README.ko.md) | 
[Português](https://zdoc.app/pt/lusor-ai/phone-cli) | 
[Русский](https://zdoc.app/ru/lusor-ai/phone-cli) | 
[简体中文](README.zh-CN.md)


`phone-cli` fournit aux agents de programmation un seul outil en ligne de commande et un serveur MCP (stdio et Streamable HTTP en boucle locale) pour de vrais iPhones, des téléphones Android, des émulateurs, des simulateurs et des téléphones cloud en option. Le mode local s'exécute directement sur votre machine sans compte Lusor, sans clé API de modèle et sans télémétrie.

## Démarrage rapide

```bash
npm install -g phone-cli
phone devices
phone doctor
phone snapshot
```

Vous pouvez également l'exécuter sans installation globale via `npx -y phone-cli devices`. L'installation globale fournit à la fois le binaire `phone` et l'alias `phone-cli`.


**Appels répétés rapides.** L'exécution de `npx phone-cli` à chaque commande ajoute environ 3,5 s de résolution de paquet par invocation, ce qui peut manquer des superpositions à masquage automatique comme des contrôles de lecteur vidéo visibles 2 à 3 s. Installez globalement avec `npm install -g phone-cli` (environ 12 ms de démarrage binaire) et lancez `phone daemon start` avec `--daemon` (ou `PHONE_CLI_DAEMON=1`) pour garder les sessions d'appareils actives (snapshots d'environ 500 ms).

Des binaires précompilés npm et GitHub Release sont fournis pour macOS (`arm64`, `x64`), Linux (`x64`) et Windows (`x64`). Linux (`arm64`) nécessite une compilation depuis les sources avec Rust (`git clone https://github.com/lusor-ai/phone-cli && cd phone-cli/crates && cargo build --release -p phone-cli`).

## Inclus dans la v0.7.9

`phone-cli` `v0.7.9` sur [github.com/lusor-ai/phone-cli](https://github.com/lusor-ai/phone-cli) inclut les 28 commandes CLI plates, `--format <compact|markdown|json>` (alias `md`), les 4 fichiers de skill intégrés et les 16 noms d'outils MCP (via stdio ou Streamable HTTP en boucle locale) :

- **Commande dédiée `phone no-thanks` (`v0.7.1`).** Désinstalle Claude (`com.anthropic.claude`) de l'iPhone ou de l'appareil Android local sélectionné via Infos sur l'application dans les Paramètres Android ou appui long sur l'écran d'accueil iOS SpringBoard (avec découverte multipage dans plus de 25 langues et refus stricts d'identité et de sécurité) et vérifie la suppression ; passez `--direct` (`--confirm`) pour confirmer la désinstallation directe par l'OS.

- **Démon local persistant et Android Helper DEX résident (`v0.7.0`).** `phone daemon start|stop|status` maintient les sessions d'appareils actives sur un socket Unix réservé au propriétaire (`$XDG_RUNTIME_DIR/phone-cli/daemon.sock` ou `~/.phone-cli/daemon.sock` ; TCP en boucle locale avec jeton Bearer 256 bits sous Windows), avec arrêt automatique `--idle-secs` (par défaut `300`, `0` désactive) et protection OS `File::try_lock()`. Passez `--daemon` (ou `PHONE_CLI_DAEMON=1`) et en option `--daemon-sock` (`PHONE_CLI_DAEMON_SOCK`) sur les commandes locales. Sur Android, un Helper DEX résident sous licence MIT (`classes.dex`, détecté via `PHONE_CLI_ANDROID_DEX` ou le cache local par tube privé `--stdio` par défaut) accélère les lectures et actions via ADB Wi-Fi, ADB USB et émulateurs Android, avec repli sur `adb` standard en cas d'absence.
- **Transports USB et Wi-Fi sans serveur ni démon (`v0.7.0`).** Direct ADB en Rust pur (`--direct-adb` / `PHONE_CLI_DIRECT_ADB=1`) parle directement le protocole AOSP ADB en USB bulk (`nusb`) et ADB sans fil TLS 1.3 (`STLS`), avec `phone android pair <host:port> <code>` (ou `--code-env <ENV_VAR>` / `PHONE_CLI_PAIRING_CODE`) pour l'appairage de débogage sans fil TLS 1.3 + Ed25519 SPAKE2 sans aucun démon `adb` externe. `usbmuxd` intégré (`--embedded-usbmuxd` / `PHONE_CLI_EMBEDDED_USBMUXD=1`, activé automatiquement sous Linux si `/var/run/usbmuxd` est absent) supprime le besoin d'un démon système `usbmuxd` sous Linux grâce à un socket `AF_UNIX` réservé au propriétaire et `~/.config/phone-cli/lockdown/`. Le RemotePairing authentifié iOS 27+ (`phone devices pair-remote <host[:port]>` et `--ios-host <host[:port]>` / `PHONE_CLI_IOS_HOST`) se connecte en Wi-Fi direct ou Tailscale TCP sans `usbmuxd` ni Bonjour, stocke les identifiants `0600` dans `~/.phone-cli/ios-remote-pairings/` et ne lance jamais d'appairage automatique lors des commandes normales.
- **Concurrence multi-agent avec Streamable HTTP MCP et baux d'appareil à pilote unique.** `phone mcp --http [127.0.0.1:8788]` expose un serveur Streamable HTTP MCP strictement en boucle locale (`POST`/`GET`/`DELETE /mcp`) avec isolation par session `Mcp-Session-Id`, protection contre le DNS rebinding et authentification optionnelle `--bearer-token-env <ENV_VAR>` ; `phone mcp add` (alias `phone add-mcp`, `--print-config`) affiche sans réseau les extraits de configuration client pour Claude Code, Cursor, Codex et Pi. Les commandes de premier niveau `phone claim` / `phone release` (`v0.7.2`) et `phone lease acquire|renew|release|status` (`v0.7.0`) partagent le même stockage `~/.phone-cli/leases.json` (jetons d'isolation monotones, purge automatique des baux expirés et des PID morts), appliqué via `--lease <token>` et `--wait-secs <0..3600>` sur la CLI, le démon et MCP. Les avis interactifs sur stderr restent silencieux sur les tubes non-TTY, la CI, JSON et MCP.
- **Vision hybride locale opt-in sans clé et superpositions Set-of-Mark (`v0.7.0`).** `phone setup vision` (alias `phone vision <setup|status>`) télécharge et vérifie strictement les modèles ONNX d'OCR et de détection d'UI sous licence `Apache-2.0` / `MIT` par taille exacte en octets et `SHA-256` dans `~/.cache/phone-cli/vision/` (`PHONE_CLI_VISION_DIR`). `phone snapshot` et `phone read` ajoutent `--read <tree|hybrid>` (fusionnant les arbres d'accessibilité natifs avec macOS Apple Vision, ONNX Runtime local opt-in via `ORT_DYLIB_PATH` / `PHONE_CLI_VISION_ONNX_BIN`, `tesseract` local et un détecteur intégré de boîtes d'UI par contraste en Rust pur) ainsi que `--som` / `--som-out <path>` pour des superpositions PNG Set-of-Mark `e0..eN` en Rust pur (local uniquement ; MCP renvoie un bloc `image` en ligne lorsque `som: true`).
- **Pilote hors processus Linux `x86sim` pour Apple Simulator (`v0.7.0`).** Découvre automatiquement les simulateurs `x86sim` installés en option par l'utilisateur pour iOS, iPadOS, tvOS, watchOS et visionOS sur Linux `x86_64` via `X86SIM_BIN` ou `x86sim` dans le `PATH` (ou `--x86sim-bin`, boucle locale `--x86sim-url` / `X86SIM_URL`, ou `--x86sim-sock` / `X86SIM_SOCK`). Invoqué strictement hors processus, sans aucun code GPL lié ni embarqué.
- **Contrôle natif du bureau macOS niveau 3 (`v0.7.0`).** Passez `--platform macos` (alias `mac` et `desktop`, ou `-d macos`) sur macOS pour inspecter et piloter les applications de bureau locales via les API Apple `AXUIElement`, `CGEvent` et `/usr/sbin/screencapture` avec les mêmes références générationnelles `{ ref, seq }`, superpositions `--som` et raccourcis à modificateurs (comme `cmd+c`). Nécessite l'autorisation Accessibilité de macOS (et Enregistrement de l'écran pour les captures ou `--som`), reste strictement local (incompatible avec `--cloud` et les drapeaux de transport mobile), ne détourne jamais la sélection automatique implicite des téléphones et exige une authentification Bearer en Streamable HTTP MCP (`phone mcp --http --bearer-token-env <VAR>`).
- **Classification multi-appareils entre Apple Simulators, Android TV, Fire TV, Wear OS et `vphone` 3.x (`v0.7.0`).** Conserve `deviceTypeIdentifier` de `xcrun simctl` afin que les Apple Simulators renommés (iPhone, iPad, Apple TV, Apple Watch, Vision Pro) gardent une classification précise `formFactor` et `deviceOs`, aux côtés d'Android TV, Fire TV, Wear OS, des invités locaux `vphone-cli` 3.x et des simulateurs Linux `x86sim`.
- **Superpositions Live View, skills multi-agents, Mac WDA et enregistrement.** Anneaux de toucher, traînées de balayage, bandeau d'action et bouton Stop côté navigateur uniquement dans `phone live` ; détection automatique sur 8 répertoires racines d'agents locaux avec `phone skill install` ; configuration automatique Xcode WDA sous macOS et transfert `usbmuxd` en processus avec `phone wda` ; `phone devices rename` et `phone devices wifi` ; `phone snapshot --screenshot` et `phone read --screenshot` ; `phone browser` (`phone cdp`) avec `--cdp-compat` WebKit Inspector iOS 27+ ; `phone map`, `phone walk`, `phone record` et `phone watch`.

## Plateformes prises en charge

`phone-cli` réunit l'arbre d'accessibilité et les entrées HID natifs iOS 27+, le contrôle Android `adb` via USB, Wi-Fi et émulateurs, des références générationnelles `{ ref, seq }`, des skills d'agent et MCP intégrés, ainsi qu'une option `--cloud` dans une seule CLI.

| Cible | Connexion et système | Lecture d'écran et entrées | Inspection navigateur | Compte et coût |
| --- | --- | --- | --- | --- |
| Vrai iPhone (iOS 27+) | USB, Wi-Fi ou Tailscale directement intégrés dans l'unique binaire `phone` (avec activation Wi-Fi automatique via CLI sur les iPhones USB appairés, RemotePairing authentifié via `phone devices pair-remote <host[:port]>` et `--ios-host <host[:port]>` sans `usbmuxd` ni Bonjour, et `usbmuxd` intégré sous Linux si `/var/run/usbmuxd` est absent ou avec `--embedded-usbmuxd`). Binaires précompilés disponibles pour macOS (`arm64`, `x64`), Linux (`x64`) et Windows (`x64`) ; compilation depuis les sources avec Rust sous Linux (`arm64`). Aucun Xcode, WebDriverAgent, signature Apple Developer ni binaire `phone-ios` séparé requis. | Lit directement l'arbre d'accessibilité iOS avec entrées tactiles et clavier HID natives (plus superpositions locales optionnelles `--read hybrid` et `--som`), sans capturer de fenêtre Recopie de l'iPhone sur Mac. | WebKit Inspector de Safari et WebView avec pont `--cdp-compat` optionnel. | Gratuit en local, sans compte, sans clé API de modèle, sans télémétrie. |
| Vrai iPhone (antérieur à iOS 27) et Xcode Simulator | Sur macOS avec Xcode, `phone wda start` (ou `phone wda start --simulator`) compile, lance et redirige automatiquement l'exécuteur `apps/ios-wda` de Lusor en processus (`usbmuxd`, sans `iproxy`) pour les iPhones antérieurs à iOS 27 et les simulateurs iOS/iPhone démarrés. `phone devices` conserve `simctl` `deviceTypeIdentifier` pour classer les simulateurs renommés d'iPhone, iPad, Apple TV, Apple Watch et Vision Pro. `--wda-url <url>` se connecte à l'exécuteur `apps/ios-wda` de Lusor (qui expose `/state` et `/inputs/launch`, et non Appium WebDriverAgent standard) via un tunnel isolé, `iproxy` USB ou Simulator. | Lit l'arbre d'accessibilité iOS avec références `{ ref, seq }`, appui, saisie, balayage, défilement, `snapshot --screenshot` combiné et `--read hybrid` / `--som` local optionnel. | Utilisez iOS 27+ natif ou Android pour l'inspection navigateur/CDP. | Gratuit en local, sans compte, sans clé API de modèle, sans télémétrie. |
| Appareil Apple virtuel local `vphone-cli` 3.x | Sur les Mac Apple Silicon avec Full SIP activé et sans Xcode, `phone devices` détecte automatiquement les VM `vphone-cli` 3.x en cours d'exécution depuis `~/.vphone/machines/*/vphone.sock` (et les sockets Launchpad), ou se connecte via `--vphone-sock <path>` ou l'adresse de bouclage `--vphone-url http://127.0.0.1:<port>` (`VPHONE_API_TOKEN`). | Lit l'arbre d'accessibilité iOS natif (`ui.tree`) avec références générationnelles `{ ref, seq }`, tactile HID, saisie Unicode, touches matérielles, ouverture d'URL FrontBoard et captures PNG. | Utilisez un iOS 27+ physique ou Android pour l'inspection navigateur/CDP. | Gratuit en local, sans compte, sans clé API de modèle, sans télémétrie. |
| Simulateur Apple Linux `x86sim` (outil externe optionnel) | Sur Linux `x86_64`, si vous installez `x86sim` séparément, `phone devices` découvre automatiquement les simulateurs iOS, iPadOS, tvOS, watchOS et visionOS via `X86SIM_BIN` ou `x86sim` dans le `PATH` (ou `--x86sim-bin`, boucle locale `--x86sim-url` ou `--x86sim-sock`), et ignore proprement si `x86sim` est absent. Invoqué strictement hors processus sans aucun code GPL lié ni embarqué. | Lit l'arbre d'accessibilité du simulateur avec références générationnelles `{ ref, seq }`, appui, saisie, balayage, défilement, touches télécommande TV et couronne Watch, ouverture d'app/URL et captures PNG. | Utilisez un iOS 27+ physique ou Android pour l'inspection navigateur/CDP. | Gratuit en local, sans compte, sans clé API de modèle, sans télémétrie. |
| Vrais Android et émulateurs (téléphones, tablettes, Android TV, Fire TV, Wear OS) | `adb` USB, débogage sans fil ou `adb connect` en Wi-Fi, émulateurs Android ou Direct ADB sans serveur en Rust pur (`--direct-adb` sur USB `nusb` + TLS 1.3 sans fil et `phone android pair` SPAKE2 sans démon `adb` externe). Un Helper DEX résident MIT optionnel accélère les lectures et actions. Détection automatique de `formFactor` et `deviceOs` (`android`, `android-tv`, `fire-tv`, `wear-os`) lors de `phone devices` et `phone doctor`. | Lit l'arbre d'accessibilité UI Android avec références `{ ref, seq }` (plus `--read hybrid` / `--som` local optionnel), badges d'état `[focused]` pour la navigation D-pad, touches télécommande TV et Wear OS, et saisie ASCII ou Unicode. | CDP Chrome et WebView, y compris `phone browser call`. | Gratuit en local, sans compte, sans clé API de modèle, sans télémétrie. |
| Bureau macOS natif (`--platform macos`, niveau 3) | Ciblage local explicite sous macOS via `--platform macos` (alias `mac`, `desktop`) ou `-d macos` (non cumulable avec `--cloud` ou les drapeaux de transport mobile ; exige une authentification Bearer en Streamable HTTP MCP). Nécessite l'autorisation Accessibilité de macOS (plus Enregistrement de l'écran pour les captures ou `--som`). | Lit les arbres d'accessibilité des apps macOS via `AXUIElement` avec références `{ ref, seq }`, pilote clics, saisie, défilement et raccourcis à modificateurs via `CGEvent`, et capture des PNG de l'écran principal et superpositions `--som` via `/usr/sbin/screencapture`. | Applications de bureau via l'arbre d'accessibilité natif (utilisez iOS 27+ ou Android pour le navigateur mobile/CDP). | Gratuit en local, sans compte, sans clé API de modèle, sans télémétrie. |
| Option `--cloud` | Les mêmes commandes plates de contrôle sur des iPhones et Android hébergés sur Lusor Cloud avec `LUSOR_API_KEY`. | Les mêmes commandes de contrôle, références `{ ref, seq }` et outils `phone mcp` pour des exécutions sans surveillance, accessibles sous Linux ou en parallèle avec de vraies applications App Store et Play Store. | `phone --cloud --device <id> browser ws` (ou `cdp ws`) renvoie l'URL WebSocket CDP de Cloud Android (`tabs`, `eval`, `url` et `call` sont uniquement locaux). | Compte et crédits Lusor Cloud en option lorsque vous passez `--cloud`. |

L'arbre d'accessibilité et les entrées HID natifs iOS 27+ sont intégrés directement dans le binaire unique `phone`, sans Xcode, sans WebDriverAgent et sans binaire `phone-ios` distinct. `PHONE_IOS_DRIVER_BIN` reste disponible en surcharge optionnelle, `--wda-url <url>` prend en charge les anciens exécuteurs iOS et simulateurs Xcode, et les VM locales `vphone-cli` 3.x sont automatiquement détectées via `vphone.sock` (ou ciblées avec `--vphone-sock` / `--vphone-url` en bouclage). Carryseed est un bac à sable espace utilisateur iOS local distinct sur Mac avec écrans uniquement en OCR et sans applications App Store chiffrées ; `phone-cli` reste la CLI et le serveur MCP unifiés sur iPhones physiques, simulateurs Xcode, VM locales `vphone-cli` 3.x, Android et `--cloud` avec arbres d'accessibilité natifs et références générationnelles.

## Configuration d'agent en 1 prompt

### Copier le prompt de configuration

Collez ce prompt dans Claude Code, Codex, Cursor, Gemini CLI, OpenClaw, Hermes ou Pi (MIT, sans compte requis, sans clé API de modèle) :

```text
Install MIT phone-cli (`npm install -g phone-cli`, or run each command with `npx -y phone-cli`, zero account or LLM API key required), register the skill (`phone skill install`), run `phone doctor` and `phone devices`, and walk me through connecting my iPhone (iOS 27+ over USB, Wi-Fi, or Tailscale, or WDA/Simulator), Android (Wi-Fi, USB, or Emulator), or local vphone-cli 3.x device using https://github.com/lusor-ai/phone-cli/blob/main/skills/phone/onboarding.md and https://github.com/lusor-ai/phone-cli/blob/main/skills/phone/install.md. When multiple agents share a device, claim it first with `phone claim <device> --ttl 120 --holder <agent>` and release it afterward with `phone release <device> --token <token>`.
```

### Extrait prêt à l'emploi pour `AGENTS.md`

Ajoutez ce court bloc à l'`AGENTS.md` (ou `CLAUDE.md`) de votre projet afin que Claude Code, Codex, Cursor et Pi utilisent `phone-cli` par défaut entre les sessions :

```markdown
## Mobile devices (phone-cli)

Use `phone` (`phone-cli`, MIT, zero account or model key) as the default tool for real iPhones (iOS 27+ USB, Wi-Fi, or Tailscale; older iOS and Xcode Simulators via `phone wda` or `--wda-url`), Android phones and emulators (Wi-Fi, USB, or Direct ADB), and local `vphone-cli` 3.x guests.

- Run `phone devices` to list ready targets (or `phone doctor` if none appear).
- When running parallel agents against a shared device, claim it first with `phone claim <device> --ttl 120 --holder <agent> --json`, pass `--lease <token>` on commands, and finish with `phone release <device> --token <token>`.
- Read screens with `phone snapshot -i` (or `phone read -i`), then act using generational refs (`phone tap eN --seq <n>`, `phone type "text" --ref eN --seq <n>`). Always take a fresh `phone snapshot -i` after a screen change or `stale_ref` error.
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

`phone mcp` démarre localement un serveur MCP JSON-RPC 2.0 en stdio, ou contre des téléphones Lusor Cloud lorsque vous passez `--cloud`. Pour la concurrence multi-agent, lancez `phone mcp --http [127.0.0.1:8788]` (avec `--bearer-token-env <ENV_VAR>` en option) afin d'exécuter un serveur Streamable HTTP MCP en boucle locale uniquement (`POST`/`GET`/`DELETE /mcp`) avec isolation par session `Mcp-Session-Id` et protections DNS rebinding `Host`/`Origin`/`Sec-Fetch-Site`. Les deux transports exposent 16 noms d'outils MCP (15 outils listés dans `tools/list` plus l'alias rétrocompatible `phone_cdp`) :

- **Contrôle principal et navigateur (13 noms d'outils).** `phone_devices`, `phone_doctor`, `phone_snapshot`, `phone_read`, `phone_tap`, `phone_type`, `phone_swipe`, `phone_scroll`, `phone_press`, `phone_open`, `phone_screenshot` et `phone_browser` (avec `phone_cdp` conservé comme alias). `phone_snapshot` et `phone_read` acceptent aussi `read: "tree" | "hybrid"` et `som: true` (local uniquement) pour joindre un bloc image PNG Set-of-Mark ; les outils d'appareil acceptent `lease` et `waitSecs` pour le verrouillage multi-agent, ainsi que `ios_host` pour le RemotePairing iOS 27+ appairé en Wi-Fi ou Tailscale.
- **Cartes d'applications en ligne en lecture seule (3 outils).** `phone_map_show`, `phone_map_route` et `phone_map_validate`. Par sécurité, ces trois outils MCP `phone_map_*` n'acceptent que des objets JSON `map` en ligne et refusent les arguments `path` de fichiers hôtes ; utilisez la CLI locale `phone map` pour lire des fichiers sur disque.

Affichez sans réseau des extraits de configuration pour n'importe quel client avec `phone mcp add [all|claude|cursor|codex|pi] [--http [url]] [--bearer-token-env <ENV_VAR>]` (alias `phone add-mcp`), ou installez en 1 clic ou 1 ligne :

- **Cursor :** [Installer dans Cursor](https://cursor.com/en/install-mcp?name=phone-cli&config=eyJjb21tYW5kIjoibnB4IiwiYXJncyI6WyIteSIsInBob25lLWNsaSIsIm1jcCJdfQ==)
- **VS Code :** [Installer dans VS Code](https://insiders.vscode.dev/redirect/mcp/install?name=phone-cli&config=%7B%22type%22%3A%22stdio%22%2C%22command%22%3A%22npx%22%2C%22args%22%3A%5B%22-y%22%2C%22phone-cli%22%2C%22mcp%22%5D%7D)
- **Pi :** exécutez `pi install npm:pi-phone-cli` (extension native Pi sans dépendance avec 21 outils plats `phone_*`, commande `/phone` et `SKILL.md` intégré)
- **Marketplace Claude Code :** exécutez `/plugin install phone-cli --marketplace lusor-ai/phone-cli`

```bash
# Print ready-to-paste MCP client snippets (stdio or Streamable HTTP)
phone mcp add
phone mcp add claude --http http://127.0.0.1:8788/mcp

# Run loopback Streamable HTTP MCP server for concurrent agents
phone mcp --http 127.0.0.1:8788 --bearer-token-env PHONE_MCP_TOKEN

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
| `--platform <ios\|android\|macos>` | Limite la résolution d'appareil à `ios` (accepte aussi `iphone`), `android` ou `macos` (alias `mac`, `desktop` pour le contrôle natif local uniquement du bureau macOS). |
| `--direct-adb` | Utilise Direct ADB intégré sans serveur en Rust pur via USB (`nusb`) et ADB sans fil TLS 1.3 (`STLS`) sans aucun démon `adb` externe (aussi `PHONE_CLI_DIRECT_ADB=1`). |
| `--embedded-usbmuxd` | Utilise le multiplexeur USB `usbmuxd` intégré sur un socket Unix réservé au propriétaire (aussi `PHONE_CLI_EMBEDDED_USBMUXD=1` ; utilisé automatiquement sous Linux si `/var/run/usbmuxd` est absent, `0` pour désactiver). |
| `--ios-host <ip-or-host[:port]>` | Cible directement un appareil iOS 27+ appairé via RemotePairing authentifié en Wi-Fi ou Tailscale sans `usbmuxd` ni Bonjour (aussi `PHONE_CLI_IOS_HOST`, port par défaut `49152`). Appairez d'abord avec `phone devices pair-remote`. |
| `--wda-url <url>` | Se connecte à l'URL de l'exécuteur `apps/ios-wda` de Lusor (qui expose `/state` et `/inputs/launch`, et non Appium WebDriverAgent standard) via un tunnel isolé, `iproxy` USB ou iOS Simulator au lieu d'iOS 27+ natif. |
| `--vphone-sock <path>` | Connecte directement à un socket Unix local `vphone-cli` 3.x (`vphone.sock` ; également configurable via `VPHONE_SOCK`). |
| `--vphone-url <url>` | Connecte à un point de terminaison HTTP RPC local uniquement (bouclage) pour `vphone-cli` 3.x (`http://127.0.0.1:<port>`, `VPHONE_API_TOKEN` optionnel ; également configurable via `VPHONE_API_URL`). Les URL hors bouclage sont rejetées. |
| `--x86sim-bin <path>` | Remplace le binaire optionnel `x86sim` installé par l'utilisateur et invoqué strictement hors processus sous Linux (aussi configurable via `X86SIM_BIN` ; par défaut `x86sim` dans le `PATH`). |
| `--x86sim-url <url>` | Se connecte à un point de terminaison de contrôle HTTP `x86sim` en boucle locale uniquement (`http://127.0.0.1:<port>`, `X86SIM_TOKEN` optionnel ; aussi configurable via `X86SIM_URL`). Les URL hors boucle locale sont rejetées. |
| `--x86sim-sock <path>` | Se connecte à un socket de contrôle Unix local `x86sim` (aussi configurable via `X86SIM_SOCK`). |
| `--cloud` | Exécute la commande sur des téléphones Lusor Cloud à l'aide de `LUSOR_API_KEY`. |
| `--daemon` | Achemine les commandes locales éligibles via le démon local persistant (aussi `PHONE_CLI_DAEMON=1`). |
| `--daemon-sock <path>` | Remplace le chemin du socket Unix du démon (ou le chemin du descripteur TCP sous Windows ; aussi `PHONE_CLI_DAEMON_SOCK`). |
| `--humanize` | Utilise un mouvement tactile naturel sur `tap`, `type`, `swipe`, `scroll` et `swipe-catch` (balayages courbes à accélération progressive, gigue et appuis contenus dans l'élément, et cadence de frappe naturelle ; aussi `PHONE_CLI_HUMANIZE=1`, désactivé par défaut). |
| `--session <name>`, `--id <name>` | Remplace la session par appareil par défaut enregistrée dans `~/.phone-cli/sessions/`. |
| `--lease <token>` | Transmet un jeton de bail d'appareil actif renvoyé par `phone claim` ou `phone lease acquire` lors du ciblage d'un appareil sous bail. |
| `--wait-secs <0..3600>` | Attend jusqu'à `N` secondes qu'un appareil sous bail se libère au lieu d'échouer immédiatement. |
| `--format <compact\|markdown\|json>` | Choisit le format de sortie (`compact`, `markdown`, `md` ou `json` ; `phone map show` accepte également `mermaid`). |
| `--json` | Produit une sortie JSON stricte au lieu d'un texte compact. |

### Commandes

Les 28 commandes CLI plates :

| Commande | Syntaxe | Description |
| --- | --- | --- |
| `devices` | `phone devices [rename <id-or-name> <alias> \| rename <id-or-name> --clear \| unname <id-or-name> \| wifi [id-or-name] \| pair-remote <host[:port]> [--pin <6-digits> \| --pin-env <ENV_VAR>] [--udid <id>] [--usb] \| unpair-remote <id-or-host>]` | Liste les appareils Apple locaux connectés (iPhones, iPads, simulateurs avec `simctl` `deviceTypeIdentifier` conservé, invités virtuels `vphone-cli` 3.x iOS/iPadOS/tvOS/watchOS/visionOS, points de terminaison RemotePairing iOS 27+ enregistrés et simulateurs Linux `x86sim` hors processus), les appareils Android (téléphones, tablettes, Android TV, Fire TV, Wear OS) ou les appareils de l'espace de travail avec `--cloud`, avec métadonnées `formFactor` et `deviceOs` en sortie compacte, Markdown et JSON ; enregistre des alias personnalisés (`~/.phone-cli/devices.json`) ; active l'accès Wi-Fi lockdown de l'iPhone ; ou appaire et désappaire explicitement les hôtes Wi-Fi ou Tailscale RemotePairing iOS 27+ (`~/.phone-cli/ios-remote-pairings/`). |
| `doctor` | `phone doctor [ios\|android\|macos\|cloud]` | Vérifie l'état des pilotes, la disponibilité du transport (y compris Direct ADB, `usbmuxd` intégré, autorisations Accessibilité et Enregistrement de l'écran sous macOS, moteurs de vision locale et conseils `phone wda start` sous macOS) et les identifiants pour `ios`, `android`, `macos` ou `cloud`. |
| `wda` | `phone wda setup [--simulator] [--team <id>] [--bundle-prefix <id>] [--wda-source <dir>] [--rebuild] [--timeout-s <n>]` / `phone wda start [--port <n>] [--simulator] [--team <id>] [--bundle-prefix <id>] [--wda-source <dir>] [--rebuild] [--foreground] [--timeout-s <n>]` / `phone wda stop [--port <n>] [--timeout-s <n>]` / `phone wda status [--port <n>]` | Gestionnaire automatique d'installation et de cycle de vie Xcode WebDriverAgent sur macOS pour les iPhones antérieurs à iOS 27 (avec relais `usbmuxd` en processus) et les simulateurs iOS/iPhone démarrés. Local uniquement, CLI uniquement. |
| `snapshot` | `phone snapshot [-i] [--read tree\|hybrid] [--som] [--som-out <path>] [--screenshot [path]] [--base64]` (alias `phone tree`) | Lit l'arbre d'accessibilité UI actif et attribue `seq` ainsi que les références d'éléments `e0..eN`. Passez `-i` pour les éléments interactifs uniquement, `--read hybrid` pour fusionner les détections de vision locale sans clé, `--som` (ou `--som-out <path>`) pour une superposition PNG Set-of-Mark `e0..eN` (implique `--read hybrid` sauf si `--read tree` est défini ; local uniquement) et `--screenshot` pour capturer un PNG dans le même appel. |
| `read` | `phone read [-i] [--read tree\|hybrid] [--som] [--som-out <path>] [--screenshot [path]] [--base64]` | Lit l'écran actif en Markdown propre par défaut (remplaçable par `--format compact` ou `--json`), avec `--read hybrid`, superposition `--som` (local uniquement) et capture `--screenshot` en option. |
| `tap` | `phone tap <ref> [--seq <n>]` / `phone tap <x> <y>` / `phone tap --text\|--desc\|--res <val> [--index <n>]` | Appuie sur une référence d'instantané avec garde `seq` optionnelle, sur des coordonnées exactes ou sur un sélecteur en direct indexé à partir de 0. |
| `type` | `phone type [<text>] [--ref <eN> [--seq <n>] \| --text\|--desc\|--res <val> [--index <n>]] [--clear] [--submit]` | Saisit du texte ASCII ou Unicode dans le champ actif ou un élément ciblé, avec garde `seq` optionnelle, sélecteur `--index` à base 0, effacement et validation. Omettez `<text>` ou passez `""` avec `--clear` pour effacer le champ sans rien saisir. |
| `swipe` | `phone swipe <x1> <y1> <x2> <y2> [--ms <n>]` / `phone swipe <up\|down\|left\|right> [--ms <n>]` | Effectue un balayage par coordonnées ou directionnel, avec durée optionnelle en millisecondes (`--ms`, de `1` à `60000`, par défaut `300`) et `--humanize` optionnel. |
| `swipe-catch` | `phone swipe-catch <up\|down\|left\|right\|x1 y1 x2 y2> [--ms <1..5000>] [--catch-after-ms <0..300>] [--catch-hold-ms <100..300>] [--catch-back-px <0..5000>]` | Effectue un balayage rapide contrôlé suivi d'un arrêt de blocage pour freiner proprement l'inertie de défilement dans les limites de l'écran (local uniquement ; utilise Helper DEX `swipe_catch` sur l'appareil sous Android, maintien natif avant relâchement ou WDA catch sous iOS, et repli côté hôte ailleurs ; prend en charge `--humanize`). |
| `scroll` | `phone scroll <up\|down\|left\|right> [--amount <0.05..0.95>]` | Fait défiler dans une direction d'une fraction d'écran (recommandé `0.05` à `0.95`, accepté `(0.0, 1.0]`, par défaut `0.6`, `--humanize` optionnel). Lorsqu'un instantané en cache est disponible, le geste reste dans la plus grande zone défilable visible si le début ou la fin par défaut la manquerait. |
| `press` | `phone press <key>` | Envoie une touche de base (`home`, `back`, `enter`, `backspace`, `tab`, `escape`, `up`, `down`, `left`, `right`, `recent`, `search`, `volume-up`, `volume-down`, `power`), une touche directionnelle ou multimédia de télécommande TV (`dpad_up`, `dpad_down`, `dpad_left`, `dpad_right`, `dpad_center`/`select`/`ok`, `menu`, `play_pause`, `media_play`, `media_pause`, `media_next`, `media_prev`, `rewind`, `fast_forward`, `channel_up`, `channel_down`, `mute`, `captions`, `guide`, `info`) ou une touche Wear OS / montre (`stem_primary`/`crown`/`watch_button`, `stem_1`, `stem_2`, `stem_3`, `sleep`, `wakeup`). |
| `open` | `phone open <app-or-url>` | Lance une application par Bundle ID, nom de package, alias d'application ou URL. |
| `no-thanks` | `phone no-thanks [--direct]` | Désinstalle Claude (`com.anthropic.claude`) de l'iPhone ou du téléphone Android connecté via les Paramètres ou un appui long sur l'écran d'accueil (passez `--direct` pour confirmer la désinstallation directe) et vérifie la suppression. |
| `screenshot` | `phone screenshot [path] [--base64]` | Enregistre une capture d'écran PNG au chemin indiqué ou par défaut, ou affiche les données PNG encodées en base64 avec `--base64`. |
| `browser` (`cdp`) | `phone browser <tabs\|ws\|url [new-url]\|eval <js>\|call <method> [params-json]> [--port <n>] [--tab <id-or-index>] [--protocol <webkit\|cdp>] [--cdp-compat]` | Inspecte les onglets du navigateur, affiche ou sert des points de terminaison WebSocket, évalue du JavaScript, lit ou ouvre des URL, ou envoie des appels JSON-RPC bruts sur Android Chrome/WebViews et la passerelle WebKit Inspector iOS 27+. `--protocol <webkit\|cdp>` et `--cdp-compat` s'appliquent uniquement à `phone browser ws` (impossible de combiner `--protocol webkit` avec `--cdp-compat`). En mode `--cloud`, seul `ws` avec `--device <id>` est pris en charge (URL WebSocket CDP de Cloud Android). |
| `map` | `phone map <show\|route\|validate\|sanitize\|record> ...` | Affiche (`--format compact\|markdown\|json\|mermaid`), calcule un itinéraire (`--to`, `--app`, `--from-title`, `--max-depth`), valide (`--strict`), nettoie les données personnelles (PII) et arêtes de coordonnées brutes (`--out`, `--in-place`, `--drop-points`) ou enregistre (`--out`, `--steps`, `--interval-ms`, `--sanitize`, local uniquement) des fichiers canoniques `app-map.json`. |
| `walk` | `phone walk [--app <app>] [--max-steps <n>] [--max-depth <n>] [--out <path>] [--checkpoint <path>] [--resume <path>] [--sanitize] [--dry-run]` | Explore une application locale en parcours en largeur (BFS) sans aucune clé API LLM, avec liste de refus de sécurité et points de contrôle atomiques (`0600`). Local uniquement. |
| `live` | `phone live [--port <0..65535>] [--interval-ms <100..10000>] [--read-only] [--open]` | Sert une vue Live View locale dans le navigateur sur `127.0.0.1` avec superpositions d'éléments interactives, anneaux de pression animés côté navigateur uniquement, tracés de balayage directionnels et bannière d'action supérieure pour le navigateur et les actions CLI/MCP locales (les captures restent propres), bouton Stop en un clic, commandes protégées contre CSRF et commandes `phone` copiables. Local uniquement. |
| `record` | `phone record [--out <dir>] [--max-steps <1..500>] [--interval-ms <200..10000>] [--duration-s <1..600>] [--video] [--audio [--audio-device <name>]] [--sanitize] [--script]` | Enregistre des étapes UI horodatées (`steps.json` `0600`) et des images clés PNG dans un répertoire privé `0700`, avec `recording.mp4`, `audio.wav`, masquage des PII et `replay.sh` `0700` en option. Local uniquement (rejette `--cloud`). Si un processus d'enregistrement est interrompu brutalement en cours de route, utilisez un nouveau répertoire `--out` ou ne supprimez `.phone-record.lock` qu'après avoir confirmé qu'aucun enregistreur n'est actif. |
| `watch` | `phone watch <recording-dir-or-video> [--ocr auto\|tesseract\|byok\|none] [--transcribe auto\|whisper\|none] [--byok-url <url>] [--byok-model <name>] [--max-frames <1..500>] [--fps <0.1..10.0>] [--loop-threshold <2..20>] [--out <path>] [--format compact\|markdown\|json]` | Analyse hors ligne un répertoire `phone record` ou une vidéo autonome en pur Rust pour détecter les changements de scène et les blocages ou boucles cycliques de période 2 à 4, avec en option OCR local `tesseract`, transcription audio locale Whisper (`PHONE_CLI_WHISPER_MODEL`) ou OCR vision BYOK activé à la demande (`--byok-url` en `https://` ou `http://` de bouclage avec `--byok-model` et `PHONE_CLI_API_KEY` ou `OPENAI_API_KEY` ; aucun appel réseau sinon). Local uniquement, CLI uniquement (rejette `--cloud`). |
| `setup vision` (`vision`) | `phone setup vision [--model default\|ppocr-en\|ui-det\|all\|<id>] [--dir <path>] [--status] [--dry-run]` / `phone vision status [--dir <path>]` | Télécharge et vérifie par `SHA-256` les modèles ONNX locaux d'OCR et de détection d'UI opt-in sous licence `Apache-2.0` / `MIT` dans `~/.cache/phone-cli/vision/` (`PHONE_CLI_VISION_DIR`), ou inspecte la disponibilité des moteurs de vision locale (`apple-vision`, `onnx-runtime`, `tesseract`, `contrast-ui-box`). |
| `android pair` | `phone android pair <host:port> (<code> \| --code-env <ENV_VAR>)` | Appaire le débogage sans fil Android via TLS 1.3 + Ed25519 SPAKE2 directement en Rust pur sans binaire `adb` externe (lit également `PHONE_CLI_PAIRING_CODE`). |
| `skill` | `phone skill [show\|install] [--agent claude\|codex\|cursor\|gemini\|openclaw\|hermes\|pi] [--scope user\|project] [--target\|--dir <dir>]` | Affiche ou installe les 4 fichiers de skill d'agent `phone-cli` embarqués (`SKILL.md`, `onboarding.md`, `install.md`, `setup-prompt.md`). Si `--agent` et `--target`/`--dir` sont omis, détecte automatiquement les répertoires d'agents locaux installés (avec repli sur `.agents/skills/phone/SKILL.md` si aucun n'existe) et signale chaque chemin installé. |
| `claim` | `phone claim [device] [--ttl-secs <1..86400> \| --ttl <1..86400>] [--holder <label>] [--pid <pid>] [--wait-secs <0..3600>] [--force]` | Réclame un bail local exclusif à pilote unique sur l'appareil explicite ou l'unique appareil prêt (stocké dans `~/.phone-cli/leases.json`). Échoue avec `device_leased` en indiquant le détenteur actuel, le PID et le TTL restant si un autre agent détient l'appareil, sauf si `--force` est passé. |
| `release` | `phone release [device] [--token <token> \| --lease <token>] [--force]` | Libère un bail d'appareil local actif via `--token` ou le global `--lease`, ou force la libération avec un `<device>` explicite et `--force`. |
| `lease` | `phone lease <acquire\|renew\|release\|status> [device] [--ttl-secs <1..86400>] [--holder <label>] [--pid <pid>] [--token <token>] [--force]` | Acquiert, renouvelle, libère ou inspecte les baux TTL exclusifs par appareil (`~/.phone-cli/leases.json`) avec jetons d'isolation monotones et purge des PID morts pour la coordination multi-agent. |
| `daemon` | `phone daemon <start [--idle-secs <0..86400>] [--foreground] \| stop \| status>` | Démarre, arrête ou inspecte le démon local persistant sur un socket Unix réservé au propriétaire (TCP en boucle locale avec jeton Bearer sous Windows) pour des appels CLI répétés rapides et des canaux Android Helper DEX maintenus actifs. |
| `mcp` | `phone mcp [--http [<addr> \| --bind <addr> \| --port <n>]] [--bearer-token-env <ENV_VAR>]` / `phone mcp add [all\|claude\|cursor\|codex\|pi] [--http [url]] [--bearer-token-env <ENV_VAR>]` | Démarre le serveur MCP JSON-RPC 2.0 en stdio ou Streamable HTTP en boucle locale en local ou avec `--cloud` (16 noms d'outils : 15 listés dans `tools/list` plus l'alias `phone_cdp` ; avec `--http`, passez au plus un parmi `<addr>`, `--bind <addr>` ou `--port <n>` ; le contrôle du bureau macOS via HTTP exige `--bearer-token-env`), ou affiche sans réseau les configurations client (`phone add-mcp` / `--print-config`). |

## Besoin de téléphones sans surveillance ou en parallèle ?

Le mode local fonctionne sur votre propre iPhone, appareil Android ou émulateur sans compte ni clé de modèle. Lorsque vous avez besoin d'exécutions sans surveillance, de réinitialisations propres ou de téléphones en parallèle, créez une clé `LUSOR_API_KEY` sur [app.lusor.ai](https://app.lusor.ai) et passez `--cloud` pour exécuter les commandes de contrôle et `phone mcp` sur des iPhones et Android Lusor Cloud. En mode `--cloud`, l'inspection navigateur prend en charge `phone --cloud --device <id> browser ws` (ou `cdp ws`) pour Cloud Android tandis que `tabs`, `eval`, `url` et `call` sont uniquement locaux ; `map record`, `walk`, `live`, `record` et `watch` sont également locaux uniquement (utilisez la vue Cloud Live View hébergée dans le tableau de bord Lusor pour les Cloud Phones). Le code source se trouve sur [github.com/lusor-ai/phone-cli](https://github.com/lusor-ai/phone-cli), la documentation `phone-cli` sur [docs.phone-cli.dev](https://docs.phone-cli.dev) et la documentation Lusor Cloud sur [docs.lusor.ai](https://docs.lusor.ai).

## Bon à savoir

- **Binaires précompilés vs compilation depuis les sources.** Des archives précompilées sont fournies pour macOS (`arm64`, `x64`), Linux (`x64`) et Windows (`x64`). Sous Linux (`arm64`), compilez depuis les sources avec Rust (`git clone https://github.com/lusor-ai/phone-cli && cd phone-cli/crates && cargo build --release -p phone-cli`).
- **iOS 27+ vs versions antérieures d'iOS et simulateurs.** Les vrais iPhones sous iOS 27+ fonctionnent en USB, Wi-Fi ou Tailscale sans Xcode et sans WebDriverAgent. Les iPhones antérieurs à iOS 27 (comme iOS 26) et les simulateurs iOS/iPhone démarrés utilisent `phone wda` sur macOS avec Xcode, ou `--wda-url <url>` vers l'exécuteur `apps/ios-wda` de Lusor (qui expose `/state` et `/inputs/launch`, et non Appium WebDriverAgent standard). `phone devices` détecte et classe également les simulateurs iPad, Apple TV, Apple Watch et Vision Pro démarrés sur macOS.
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
- [Appium WebDriverAgent](https://github.com/appium/WebDriverAgent) (BSD-3-Clause). Base upstream de l'exécuteur [`apps/ios-wda`](https://github.com/lusor-ai/lusor/tree/main/apps/ios-wda) de Lusor utilisé par `phone wda` et `--wda-url` sur les anciennes versions d'iOS et les simulateurs iOS.
- [Appium WebDriverAgent](https://github.com/appium/WebDriverAgent) (BSD-3-Clause). Solution de repli optionnelle `--wda-url` pour les anciennes versions d'iOS et les simulateurs iOS.
- [Model Context Protocol (MCP)](https://modelcontextprotocol.io). Serveur stdio JSON-RPC 2.0 exposé par `phone mcp`.

**Pourquoi ce projet existe.** Les agents de codage pilotent déjà très bien les terminaux et les navigateurs, tandis que les vrais téléphones restent bloqués par la signature Xcode, des boucles OCR fragiles et des scripts jetables. `phone-cli` place de vrais iPhones, des appareils Android, des simulateurs et des téléphones cloud en option derrière un seul binaire rapide, un seul modèle de références d'arbre d'accessibilité et un seul serveur MCP stdio.

## Sponsors

`phone-cli` est sponsorisé par :

- [Lusor](https://lusor.ai) : Cloud iPhones et Cloud Androids gérés, proxies, replays en direct et mise à l'échelle hébergée pour les agents IA mobiles.
- [BrowseApps](https://browseapps.sh) : Répertoire ouvert de skills d'applications mobiles vérifiés et de cartes d'applications interactives.
- [Illusory](https://illusory.io) : Proxies mobiles et résidentiels bare-metal pour les opérations axées sur les données.
- [ReqRouter](https://reqrouter.com) : OpenRouter pour proxies, avec des proxies résidentiels et mobiles pour les développeurs.

Vous avez un iPhone ou un Android inutilisé, ou un rack mobile ? Postulez pour héberger de vrais appareils pour des agents IA sur [Lusor Earn](https://lusor.ai/earn).
