# blood-phone

<p align="center">
  <a href="https://github.com/lusor-ai/blood-phone/actions/workflows/ci.yml"><img src="https://github.com/lusor-ai/blood-phone/actions/workflows/ci.yml/badge.svg" alt="CI"></a>
  <a href="https://www.npmjs.com/package/blood-phone"><img src="https://badgen.net/npm/v/blood-phone" alt="version npm"></a>
  <a href="LICENSE"><img src="https://badgen.net/badge/license/MIT/blue" alt="Licence : MIT"></a>
  <a href="https://blood-lang.org"><img src="https://badgen.net/badge/written%20in/Blood/B91C1C" alt="Écrit en Blood"></a>
</p>

<p align="center">
  <a href="https://x.com/lusor_ai"><img src="https://shieldcn.dev/badge/Follow_on_X-000000.svg?size=sm&logoColor=fff&logo=x" alt="Suivre sur X"></a>
  <a href="https://discord.gg/9tET4gQPV4"><img src="https://shieldcn.dev/badge/Join_the_Discord-5865F2.svg?size=sm&logoColor=fff&logo=discord" alt="Rejoindre Discord"></a>
  <a href="https://lusor.ai"><img src="https://shieldcn.dev/badge/Visit_lusor.ai-111111.svg?size=sm&logoColor=fff" alt="Visiter lusor.ai"></a>
</p>

<p align="center">
  <a href="#quick-start">Démarrage rapide</a> ·
  <a href="#compared-with-appium-410">Comparaison avec Appium</a> ·
  <a href="#cli-commands">Commandes</a> ·
  <a href="#mcp-server">MCP (1 clic)</a> ·
  <a href="#benchmarks">Benchmarks</a>
</p>

<!-- Keep these links. Translations will automatically update with the README. -->
[Deutsch](https://zdoc.app/de/lusor-ai/blood-phone) | 
[English](https://zdoc.app/en/lusor-ai/blood-phone) | 
[Español](https://zdoc.app/es/lusor-ai/blood-phone) | 
[Français](https://zdoc.app/fr/lusor-ai/blood-phone) | 
[日本語](https://zdoc.app/ja/lusor-ai/blood-phone) | 
[한국어](README.ko.md) | 
[Português](https://zdoc.app/pt/lusor-ai/blood-phone) | 
[Русский](https://zdoc.app/ru/lusor-ai/blood-phone) | 
[中文](https://zdoc.app/zh/lusor-ai/blood-phone)

![blood-phone : contrôlez des téléphones iPhone et Android depuis votre terminal](.github/assets/blood-phone-hero.jpg)

Le premier outil de contrôle de téléphone conçu en Blood. Un unique binaire pur Blood de 1,53 Mio pour piloter des appareils Android et iPhone depuis le terminal ou via MCP, sans aucun Xcode sous iOS 27+.

`blood-phone` n'inclut aucun paquet Blood tiers, aucun `std.Unsafe`, aucune FFI C et aucun TLS ou code cryptographique Blood. Il se compile avec Blood `0.0.22` en un seul exécutable natif doté d'un démarrage à froid médian de 1,17 ms, de références de captures générationnelles `{ ref, seq }`, d'une sortie d'écran en Markdown et d'un serveur MCP stdio JSON-RPC 2.0 intégré.

- **Taille du binaire.** 1,53 Mio strippé (`1,605,008` octets, Linux x86_64)
- **Démarrage à froid.** 1,17 ms médian (`--version`, 25 exécutions)
- **Dépendances.** 0 paquet Blood externe, 0 `std.Unsafe`, 0 FFI C, 0 Blood TLS
- **Protocoles.** `adb` Android local à argv fixe, assistant compagnon `phone` sans Xcode pour iOS 27+ (USB, Wi-Fi, Tailscale), WebDriverAgent iPhone HTTP en boucle locale (`--wda-url`) et MCP stdio JSON-RPC 2.0 (11 outils)

### Comparaison avec Appium 4.1.0

| Métrique | Appium 4.1.0 (`xcuitest` + `uiautomator2`) | `blood-phone` 0.2.0 | Différence |
| --- | ---: | ---: | ---: |
| Empreinte d'installation | 142 Mio (15 419 fichiers) | 1,53 Mio (1 binaire) | 93x plus petit |
| Démarrage à froid `--version` (médiane sur 25) | 621 ms | 1,17 ms | Plus de 500x plus rapide |
| Paquets externes | 205 paquets | 0 paquet | Zéro dépendance |

Mesuré sur Linux x86_64 (AMD EPYC 7F72, Node 22.23.4) avec `npm i --omit=dev --ignore-scripts appium appium-xcuitest-driver appium-uiautomator2-driver`. Appium est un serveur WebDriver complet prenant en charge de nombreux pilotes ; `blood-phone` utilise `adb` pour Android, l'assistant compagnon `phone` pour iOS 27+ sans Xcode et WebDriverAgent en boucle locale pour les versions antérieures à iOS 27 ou les simulateurs. Les mesures de démarrage évaluent le lancement à froid du processus `--version`, pas la latence d'un appui.

> Blood `0.0.22` est un langage et un compilateur en pré-alpha. Pour le CDP navigateur, Live View local, l'enregistrement, les cartes d'applications ou les téléphones cloud en option, utilisez le binaire Rust [phone-cli](https://github.com/lusor-ai/phone-cli) ou [lusor.ai](https://lusor.ai).

## Démarrage rapide

Installez le binaire précompilé avec `curl` (récupère également l'assistant compagnon `phone` vérifié par SHA-256 dans `~/.blood-phone/bin/phone` lorsque `phone` n'est pas déjà dans `PATH` ; définissez `BLOOD_PHONE_NO_IOS_HELPER=1` pour ignorer cette étape) :

```sh
curl -fsSL https://raw.githubusercontent.com/lusor-ai/blood-phone/main/install.sh | sh
```

Ou exécutez-le via `npx` (télécharge et vérifie par SHA-256 le binaire de la plateforme et l'assistant compagnon iOS 27+ lors de la première exécution sur appareil) :

```sh
npx -y blood-phone devices
npx -y blood-phone doctor
npx -y blood-phone read -i
```

Ou installez le paquet Pi autonome ([`pi-blood-phone`](https://www.npmjs.com/package/pi-blood-phone)) pour disposer de 11 outils `blood_phone_*` et de `/blood-phone` dans Pi :

```sh
pi install npm:pi-blood-phone
```

Vérifiez votre environnement et lisez l'écran de votre téléphone :

```bash
blood-phone doctor
blood-phone devices
blood-phone snapshot -i
blood-phone read -i
```

## Compiler depuis les sources

Nécessite la chaîne d'outils Blood `0.0.22` (`blood` dans `PATH`).

```bash
blood --all-errors check
blood lint
blood test
blood build --release -o ./blood-phone
```

## Commandes CLI

![Sortie terminal de blood-phone pour le contrôle Android et iPhone](.github/assets/blood-phone-demo.png)

Chaque commande affiche du texte compact par défaut, ou du Markdown pour `read`. Passez `--format compact`, `--format markdown` (alias `md`) ou `--format json` (ou `--json`) n'importe où dans la liste d'arguments.

```bash
# Inspect attached phones and local drivers
blood-phone --version
blood-phone devices --json
blood-phone doctor

# Read the screen with generational seq and e0..eN refs
blood-phone snapshot -i
blood-phone snapshot --format md
blood-phone read -i

# Tap by snapshot ref, coordinates, or 0-based live selector
blood-phone tap e4 --seq 1
blood-phone tap 540 659
blood-phone tap --text "Network & internet" --index 0

# Type text into the focused field or a targeted element
blood-phone type "wifi"
blood-phone type "wifi" --ref e2 --seq 2 --clear --submit

# Swipe, scroll, press keys, open apps or URLs, and capture PNG screenshots
blood-phone swipe up --ms 250
blood-phone swipe 540 1600 540 600 --ms 300
blood-phone scroll down --amount 0.4
blood-phone press back
blood-phone press home
blood-phone open com.android.settings
blood-phone open https://example.com
blood-phone screenshot ./screen.png
blood-phone screenshot --base64 --json

# Start the built-in pure-Blood stdio MCP server
blood-phone mcp

# Deterministic offline XML formatting
blood-phone format --file bench/fixtures/medium_feed.xml --format default
blood-phone format --file bench/fixtures/medium_feed.xml --format compact
blood-phone format --file bench/fixtures/medium_feed.xml --format markdown --seq 1
```

### Sortie Markdown

`blood-phone read` et `blood-phone snapshot --format markdown` affichent un Markdown propre qui conserve les références `eN` d'un tour à l'autre :

```markdown
# com.android.settings

> seq: 1 | screen: 1080x2400

- [e0] text "Settings"
- **[e1]** button "Network & internet"
```

Les contrôles interactifs utilisent des étiquettes de référence en gras (`**[e1]**`). Les nœuds non interactifs utilisent des étiquettes simples (`[e0]`).

### Options globales

| Option | Description |
| --- | --- |
| `-d`, `--device <id-or-name>` | Cible un numéro de série Android, un UDID ou nom d'appareil iOS 27+, ou une URL WDA en boucle locale lorsque plusieurs appareils sont connectés. |
| `--wda-url <url>` | Cible une URL `http://` en boucle locale de WebDriverAgent iPhone (`127.0.0.1`, `localhost` ou `[::1]`). |
| `--session`, `--id <name>` | Identifiant de session pour la persistance des captures entre les tours (défini automatiquement par appareil). |
| `--format <fmt>` | Format de sortie : `compact`, `markdown` (alias `md`) ou `json`. |
| `--json` | Émet du JSON strict sur stdout pour chaque commande et chaque erreur. |
| `-V`, `--version` | Affiche la version. |
| `-h`, `--help` | Affiche l'aide générale ou propre à une commande. |

### Référence des commandes

| Commande | Résumé |
| --- | --- |
| `devices` | Liste les appareils locaux Android (`adb`), iOS 27+ sans Xcode (assistant natif) et iPhone en boucle locale (WDA). |
| `doctor` | Vérifie le runtime Blood, Android `adb`, l'assistant iOS 27+ sans Xcode et la disponibilité du WDA iPhone en boucle locale. |
| `snapshot` (`tree`) | Lit l'arborescence UI avec un `seq` monotone et des références `e0..eN`. Passez `-i` pour n'afficher que les éléments interactifs. |
| `read` | Lit l'arborescence UI au format Markdown avec `seq` et les références `e0..eN`. Passez `-i` pour n'afficher que les éléments interactifs. |
| `tap` | Appuie via une référence de capture (`e0 --seq 1`), des coordonnées (`x y`) ou un sélecteur temps réel indexé à partir de 0 (`--text`, `--desc`, `--res`, `--index`). |
| `type` | Saisit du texte ASCII ou Unicode dans le champ actif ou un élément cible (`--ref`, `--seq`, `--clear`, `--submit`). |
| `swipe` | Glisse dans une direction cardinale (`up`, `down`, `left`, `right`) ou par coordonnées (`x1 y1 x2 y2`) avec `--ms`. |
| `scroll` | Fait défiler le contenu dans une direction avec `--amount` dans `[0.05, 0.95]`. |
| `press` | Appuie sur `home`, `back`, `enter`, `backspace`, `tab`, `escape`, `up`, `down`, `left`, `right`, `recent`, `search`, `volume-up`, `volume-down` ou `power`. |
| `open` | Ouvre un alias d'application, un paquet Android ou bundle ID iOS, ou une URL validée. |
| `screenshot` | Enregistre une capture PNG sur disque ou émet du base64 RFC 4648 (`--base64`). |
| `mcp` | Lance le serveur MCP stdio JSON-RPC 2.0 délimité par sauts de ligne. |
| `format` | Analyse et formate hors ligne un fichier XML `uiautomator dump` Android. |

## Serveur MCP

`blood-phone mcp` exécute un serveur MCP stdio JSON-RPC 2.0 pur Blood (`protocolVersion` `2025-03-26`). Il lit les requêtes délimitées par sauts de ligne avec `std.io.StdinLineReader`, écrit une ligne de réponse par requête avec `std.io.StdoutWriter` et vide le tampon après chaque message sans écrire de journaux de débogage sur stdout.

Installez-le en une seule commande pour Claude Code ou Codex :

```sh
claude mcp add blood-phone -- npx -y blood-phone mcp
codex mcp add blood-phone -- npx -y blood-phone mcp
```

Ou installez-le en un clic dans [Cursor](https://cursor.com/en/install-mcp?name=blood-phone&config=eyJjb21tYW5kIjoibnB4IiwiYXJncyI6WyIteSIsImJsb29kLXBob25lIiwibWNwIl19) ou [VS Code](https://insiders.vscode.dev/redirect/mcp/install?name=blood-phone&config=%7B%22type%22%3A%22stdio%22%2C%22command%22%3A%22npx%22%2C%22args%22%3A%5B%22-y%22%2C%22blood-phone%22%2C%22mcp%22%5D%7D). Dans Claude Code, vous pouvez également exécuter `/plugin install blood-phone --marketplace lusor-ai/blood-phone`.

Ou ajoutez-le manuellement à n'importe quel hôte MCP stdio :

```json
{
  "mcpServers": {
    "blood-phone": {
      "command": "npx",
      "args": ["-y", "blood-phone", "mcp"]
    }
  }
}
```

Si vous avez installé le binaire natif via `install.sh`, définissez `"command": "blood-phone"` et `"args": ["mcp"]` pour éviter totalement le surcoût de démarrage de Node.

### Outils MCP exposés

| Outil | Paramètres | Description |
| --- | --- | --- |
| `phone_devices` | `wdaUrl?` | Liste les appareils Android locaux et iPhone en boucle locale. |
| `phone_doctor` | `wdaUrl?` | Vérifie la disponibilité des pilotes locaux. |
| `phone_snapshot` | `interactive?`, `format?` (`compact`, `markdown`, `json`), `device?`, `wdaUrl?`, `session?` | Capture un instantané générationnel de l'interface utilisateur. |
| `phone_read` | `interactive?`, `device?`, `wdaUrl?`, `session?` | Capture l'écran en Markdown propre. |
| `phone_tap` | `ref?`, `seq?`, `x?`, `y?`, `text?`, `desc?`, `res?`, `index?`, `device?`, `wdaUrl?`, `session?` | Appuie par référence, coordonnées ou sélecteur temps réel indexé à partir de 0. |
| `phone_type` | `text`, `ref?`, `seq?`, `targetText?`, `desc?`, `res?`, `index?`, `clear?`, `submit?`, `device?`, `wdaUrl?`, `session?` | Saisit du texte dans le champ actif ou un élément cible. |
| `phone_swipe` | `direction?`, `x1?`, `y1?`, `x2?`, `y2?`, `ms?`, `device?`, `wdaUrl?`, `session?` | Glisse par direction ou coordonnées. |
| `phone_scroll` | `direction`, `amount?`, `device?`, `wdaUrl?`, `session?` | Fait défiler l'écran actuel. |
| `phone_press` | `key`, `device?`, `wdaUrl?`, `session?` | Appuie sur une touche matérielle ou clavier. |
| `phone_open` | `target`, `device?`, `wdaUrl?`, `session?` | Ouvre un alias d'application, un paquet ou bundle ID, ou une URL. |
| `phone_screenshot` | `device?`, `wdaUrl?`, `session?` | Capture une image PNG et la renvoie sous forme de bloc MCP `image` en ligne (n'écrit aucun fichier sur l'hôte). |

En cas de `stale_ref`, `tools/call` renvoie `isError: true` accompagné à la fois du texte lisible du nouvel écran dans `content` et de l'objet complet de la capture actualisée (`expectedSeq`, `currentSeq`, `screen`) dans `structuredContent`, afin que l'appelant puisse choisir la nouvelle référence et réessayer en un seul tour.

## Architecture et limites de sécurité

- **Android (`src/adb.blood`).** Utilise des invocations `adb` à argv fixe via `std.sys.Process`. Fonctionne avec les téléphones Android en Wi-Fi (`adb connect` et débogage sans fil), `adb` USB et les émulateurs Android. Valide les schémas RFC 3986 et protège par guillemets simples POSIX les arguments URL transmis à `adb shell am start`.
- **iPhone iOS 27+ sans Xcode (`src/ios_native.blood`).** Utilise des invocations `std.sys.Process` à argv fixe avec un délai maximal de 30 s et sans interpolation shell sur le binaire compagnon `phone` de [phone-cli](https://github.com/lusor-ai/phone-cli). La découverte vérifie `BLOOD_PHONE_IOS_HELPER` (échoue explicitement si le chemin défini est manquant ou non exécutable), `BLOOD_PHONE_HELPER_DIR/phone`, `~/.blood-phone/bin/phone`, `phone` dans `PATH` et `phone-cli` dans `PATH`. Fonctionne en USB, Wi-Fi et Tailscale sans Xcode ni WebDriverAgent, tout en conservant le magasin de références `~/.blood-phone/sessions/`, la gestion `stale_ref`, la sortie Markdown et le serveur MCP stdio à 11 outils propres à `blood-phone`. Définissez `BLOOD_PHONE_NO_IOS_HELPER=1` pour désactiver le téléchargement automatique de l'assistant dans `install.sh` et `npx blood-phone`.
- **iPhone antérieurs à iOS 27 et simulateurs (`src/wda.blood`).** Parle HTTP/1.1 en clair sur TCP en boucle locale (`http://127.0.0.1:8100`, `http://localhost:8100` ou `http://[::1]:8100`) via `std.sys.Net` et `std.sys.Poll`. Fonctionne avec WebDriverAgent via un tunnel local isolé (`--wda-url`), `iproxy` USB ou les simulateurs iOS. Rejette `https://`, les identifiants intégrés, les chaînes de requête et les hôtes hors boucle locale.
- **Effets typés (`src/interact.blood`, `src/mcp.blood`).** Modélise les E/S d'appareil sous forme d'effet Blood `service DeviceTransport` et la répartition MCP sous forme de `service McpExecutor`, permettant d'exécuter tous les tests d'interaction, de continuité `stale_ref` et de répartition JSON-RPC sur des couches simulées typées sans aucune E/S hôte.
- **État de session confiné (`src/session.blood`).** Persiste de manière atomique les captures entre tours sous `~/.blood-phone/sessions/` (ou `BLOOD_PHONE_SESSION_DIR` / `PHONE_CLI_SESSION_DIR`) avec vérifications de mode répertoire `0700`, permissions de fichier `0600`, verrous consultatifs exclusifs non bloquants, rejet des liens symboliques via `lstat` et vérifications fail-closed en cas de discordance d'appareil.
- **Invariants de sécurité Blood.** Zéro `std.Unsafe`, zéro FFI C, zéro paquet tiers et zéro code Blood TLS ou cryptographique.

## Benchmarks

Mesuré sur Linux x86_64 (AMD EPYC 7F72, Blood `0.0.22`, `rustc 1.94.1`, `bun 1.4.4`, `node v22.23.4`). La méthodologie complète, les vérifications de parité SHA-256 et les réserves figurent dans [BENCHMARKS.md](BENCHMARKS.md).

| Métrique | TypeScript (Bun / Node) | Rust (`phone` / `lusor-format`) | Blood (`blood-phone`) |
| --- | ---: | ---: | ---: |
| Taille du binaire release strippé | 102,34 Mio (runtime Bun) | 6,60 Mio `phone` / 0,53 Mio bench | 1,45 Mio |
| Démarrage à froid `--version` (médiane / p95 sur 25 exécutions) | 13,24 / 15,02 ms (Bun), 45,48 / 53,42 ms (wrapper Node) | 1,76 / 2,68 ms (`phone`), 1,32 / 2,09 ms (bench) | 1,17 / 1,68 ms |
| Formatage CLI en un appel (`medium_feed.xml`, médiane / p95) | 30,61 / 35,55 ms | 1,48 / 2,20 ms | 1,92 / 2,58 ms |
| En processus `large_catalog.xml` default (médiane / p95) | 5 957,5 / 8 583,8 us | 763,5 / 947,9 us | 1 547,9 / 2 091,1 us |
| En processus `large_catalog.xml` compact (médiane / p95) | 3 494,2 / 4 820,5 us | 496,2 / 561,0 us | 990,3 / 1 350,7 us |
| Parité d'octets en sortie sur 3 fixtures XML et 269 cas de référence | Référence | Correspondance exacte | Correspondance exacte |

## Bon à savoir

- **Blood `0.0.22` est en pré-alpha.** Le compilateur et la bibliothèque standard sont jeunes : considérez `blood-phone` comme une CLI locale rapide et une implémentation de référence plutôt que comme un runtime de production durci.
- **Des binaires précompilés sont fournis pour macOS Apple Silicon (`arm64`) et Linux (`x86_64`).** Les autres architectures nécessitent une compilation depuis les sources avec la chaîne d'outils Blood `0.0.22`.
- **Pas de TLS ni de mode cloud dans le binaire Blood.** Android passe par `adb` local (Wi-Fi, USB ou émulateur), iPhone sous iOS 27+ fonctionne sans Xcode via l'assistant compagnon `phone` (USB, Wi-Fi ou Tailscale), et les versions antérieures à iOS 27 ou simulateurs utilisent WebDriverAgent en boucle locale (`--wda-url`). Pour le CDP navigateur, Live View, l'enregistrement, les cartes d'applications ou les téléphones `--cloud`, utilisez [phone-cli](https://github.com/lusor-ai/phone-cli).

## Besoin du CDP navigateur, de Live View ou de téléphones Cloud gérés ?

`blood-phone` couvre le contrôle local déterministe pour Android (`adb`), iOS 27+ sans Xcode (via l'assistant compagnon `phone`) et iPhone en boucle locale (WebDriverAgent) sans Blood TLS ni paquet Blood tiers.

- **CDP navigateur, Live View, enregistrement et cartes d'applications.** Utilisez [phone-cli](https://github.com/lusor-ai/phone-cli) (`npx phone-cli`). Son binaire Rust ajoute le CDP Safari et Chrome, Live View navigateur local, des pipelines d'enregistrement et d'observation, des cartes d'applications ainsi que la configuration Xcode `phone wda`.
- **Téléphones Cloud autonomes ou en parallèle.** Utilisez [Lusor](https://lusor.ai) pour des iPhones et Androids Cloud gérés avec Live View, replays, proxies et `--cloud` dans `phone-cli`.

## Licence

MIT. Voir [LICENSE](LICENSE) et [NOTICE](NOTICE).

**Pourquoi ce projet existe.** Nous développons [Lusor](https://lusor.ai) pour permettre aux agents IA de contrôler de vrais iPhones et téléphones Android. Nous voulions voir à quel point une CLI mobile et un serveur MCP sans dépendance pouvaient être légers et rapides lorsqu'ils sont écrits en Blood.
