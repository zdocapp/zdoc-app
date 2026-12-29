<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./assets/static-images/mobilerun-dark.png">
  <source media="(prefers-color-scheme: light)" srcset="./assets/static-images/mobilerun.png">
  <img src="./assets/static-images/mobilerun.png" width="560" alt="Mobilerun">
</picture>

<h3>Computer use pour Android et iOS : confiez un téléphone à un agent IA.</h3>

<p>
  Un framework open source d'agents mobiles pour téléphones locaux et cloud.<br>
  Laissez un agent IA naviguer dans n'importe quelle application à partir d'un objectif en langage naturel : automatisez les tests, les inscriptions et la collecte de données.<br>
  Utilisez le serveur MCP pour téléphones Android et iOS depuis un chat, ou scriptez chaque appui en Python.
</p>

[![GitHub stars](https://img.shields.io/github/stars/droidrun/mobilerun?style=social)](https://github.com/droidrun/mobilerun/stargazers)
[![mobilerun.ai](https://img.shields.io/badge/mobilerun.ai-white)](https://mobilerun.ai)
[![Twitter Follow](https://img.shields.io/twitter/follow/mobilerun_ai?style=social)](https://x.com/mobilerun_ai)
[![Discord](https://img.shields.io/discord/1360219330318696488?color=white&label=Discord&logo=discord&logoColor=white)](https://discord.gg/ZZbKEZZkwK)
[![Telegram Support](https://img.shields.io/badge/Telegram-Support-26A5E4?logo=telegram&logoColor=white)](https://t.me/+_r43WkbbyiA1OGUy)
[![Benchmark](https://img.shields.io/badge/Benchmark-91.4﹪-white)](https://mobilerun.ai/benchmark)

<!-- Keep these links. Translations will automatically update with the README. -->
[Deutsch](https://zdoc.app/de/droidrun/mobilerun) | 
[Español](https://zdoc.app/es/droidrun/mobilerun) | 
[Français](https://zdoc.app/fr/droidrun/mobilerun) | 
[日本語](https://zdoc.app/ja/droidrun/mobilerun) | 
[한국어](https://zdoc.app/ko/droidrun/mobilerun) | 
[Português](https://zdoc.app/pt/droidrun/mobilerun) | 
[Русский](https://zdoc.app/ru/droidrun/mobilerun) | 
[中文](https://zdoc.app/zh/droidrun/mobilerun)

[MCP](#mcp-server-for-android-and-ios) · [Connecter un téléphone](#connect-a-phone) · [Fonctionnalités](#features) · [Exemples](#examples) · [Étendre Mobilerun](#extend-mobilerun) · [Documentation](https://docs.mobilerun.ai)

<img src="./assets/static-images/mobilerun-demo.gif" alt="Un agent IA mobile exécutant une instruction en langage naturel sur l'écran d'un téléphone" width="320">

</div>

## Que fait un agent d'utilisation de téléphone ?

Mobilerun est un framework open source permettant de contrôler de vrais téléphones Android et iPhone, en local ou dans le cloud, conçu avant tout pour les agents IA. Donnez à un agent un objectif en langage naturel : il ouvre l'application, lit l'écran et décide où appuyer ou quoi saisir ensuite. Il peut [tester un panier d'achat](#mobile-qa-with-a-cloud-agent) ou [collecter des données depuis des applications sans API](#mobile-scraping-check-prices-by-country). La même API d'appareil fonctionne aussi sans LLM : scriptez directement les appuis et la saisie, ou enregistrez une exécution réussie sous forme de [macro](#macros) pour la rejouer.

Commencez avec [un téléphone](#connect-a-phone) ou exécutez le même workflow sur une flotte d'appareils. Chaque téléphone cloud peut disposer de sa propre identité :

- Un [numéro de téléphone](#phone-numbers) et une [boîte mail](#mailboxes) permettent à l'agent de recevoir des codes de vérification et de [terminer une inscription](#sign-up-with-a-fresh-phone-number).
- Les [identifiants enregistrés](#credential-vault) permettent à un agent hébergé de se reconnecter sans exposer de mot de passe dans le prompt.
- Un [proxy](#proxies) attribue au téléphone une adresse IP dans une région choisie, afin que l'agent puisse comparer les tarifs d'une même application selon les pays.

## Installation

```bash
pip install mobilerun
```

Nécessite Python 3.11–3.13. Dans un projet uv : `uv add mobilerun`.

Utilisez [`mobilerun agent run`](#agent-tasks) avec n'importe quel opérateur installé. L'extension `mobilerun-agents` fournit l'opérateur par défaut.

## Serveur MCP pour Android et iOS

Donnez à Claude accès à un téléphone via le serveur MCP hébergé. Cette commande configure Claude Code et affiche l'étape de connexion :

```bash
mobilerun mcp install --agent claude-code
```

Demandez ensuite à l'agent : *« Ouvre les Paramètres sur le téléphone et active le mode sombre. »*

| Client | Configuration |
| --- | --- |
| Claude Code | `mobilerun mcp install --agent claude-code` |
| Codex | Pour permettre à Codex de contrôler un téléphone Android ou un iPhone, exécutez `mobilerun mcp install --agent codex`, puis `codex mcp login mobilerun`. Le plugin ChatGPT fonctionne également dans Codex. |
| Cursor | `mobilerun mcp install --agent cursor`, ou le [plugin Mobilerun](https://cursor.directory/plugins/mobilerun) dans Cursor Directory |
| OpenCode | `mobilerun mcp install --agent opencode` |
| ChatGPT | [Donnez à ChatGPT accès à un téléphone](https://chatgpt.com/plugins/plugin_asdk_app_6af1abbe3dcc81919b76acb7300887db) avec le plugin Mobilerun. |

Ajoutez `--project` pour n'installer que pour un seul projet. Le serveur exécute les téléphones dans [Mobilerun Cloud](https://cloud.mobilerun.ai) ; l'utilisation des téléphones et de l'IA consomme d'abord les crédits inclus, puis les crédits prépayés et le dépassement payant autorisé. Voir [configuration MCP](mobilerun/mcp/README.md).

### Agent skills pour l'utilisation mobile

Installez les agent skills pour Mobilerun dans Claude Code, Codex, OpenCode ou Cursor :

```bash
mobilerun skills install --all --agent claude-code
```

Pour piloter un mobile directement depuis un éditeur, consultez [mobile harness](https://github.com/droidrun/mobile-harness). Plus de détails dans [skills](mobilerun/skills/README.md).

## Connecter un téléphone

Pour l'automatisation Android en local, connectez un téléphone ou démarrez un émulateur Android. Pour l'automatisation iPhone, connectez un iPhone par USB ou utilisez un appareil cloud. Les exemples suivants utilisent un téléphone cloud.

### Téléphone local

Démarrez un émulateur Android. Lors de la première exécution, `mobilerun device setup emulator-5554` installe Portal afin que l'agent puisse lire les libellés d'écran. Lorsque l'icône Settings est visible :

```python
from mobilerun_core import Mobilerun

phone = Mobilerun().connect("emulator-5554")   # -> Device wrapping AsyncAdbAndroidDevice
phone.tap_text("Settings")
```

### Connecter votre propre téléphone

**Android via USB.** Activez le débogage USB, branchez le téléphone et acceptez l'invite de débogage. Exécutez `mobilerun device list` pour trouver son numéro de série. Remplacez `SERIAL` par cette valeur ; pour lire les libellés d'écran, exécutez une fois `mobilerun device setup SERIAL`.

```python
phone = Mobilerun().connect("SERIAL")
```

**Android via Wi-Fi (ADB).** Activez le débogage sans fil sur le téléphone. Pour le premier appairage, choisissez **Associer l'appareil à l'aide d'un code d'association** et saisissez le code lorsque ADB le demande. Connectez-vous ensuite avec l'adresse affichée sur l'écran principal du débogage sans fil ; son port diffère du port d'appairage.

```bash
adb pair HOST:PAIRING_PORT
mobilerun device set-default HOST:PORT
```

**Android via Portal HTTP.** Activez le serveur HTTP dans l'application Android Portal. Sur un réseau de confiance, utilisez l'adresse du téléphone et le jeton requis affiché sur l'écran principal de Portal :

```python
phone = Mobilerun().connect(url="http://PHONE_IP:8080", platform="android", token=portal_token)
```

**iPhone via iOS Portal.** Connectez l'iPhone en USB et lancez [mobilerun-ios](https://github.com/droidrun/mobilerun-ios-releases) avec `mobilerun-ios --local UDID`. Connectez-vous au point de terminaison local ci-dessous. Pour un iOS Simulator exécutant Portal, utilisez plutôt le port `6643`.

```python
phone = Mobilerun().connect(url="http://localhost:8080", platform="ios")
```

### Téléphone cloud pour agents IA

Commencez avec un téléphone cloud pour agents IA, puis ajoutez-en selon vos besoins sans maintenir de ferme d'appareils.

**1. Connexion**

```bash
mobilerun account login
```

Scannez le QR code ou ouvrez le lien et saisissez le code. L'étape 2 achète un proxy résidentiel et un téléphone cloud : approuvez donc l'accès complet ou des autorisations incluant les achats. Exécutez `mobilerun account status` pour vérifier la connexion enregistrée.

**2. Créer un téléphone**

```bash
mobilerun proxy create --country US --type residential                     # prints PROXY_ID
mobilerun device cloud create --name demo --plan minute --proxy PROXY_ID   # prints DEVICE_ID
```

Un ID de proxy Connect existant peut être réutilisé au lieu d'en créer un nouveau ; `mobilerun proxy list` affiche les proxies disponibles. La création d'un téléphone cloud nécessite un ID de proxy Connect, et non une URL de proxy personnalisée.

Exécutez `create` à nouveau pour chaque téléphone supplémentaire afin de constituer une flotte d'appareils.

Le temps d'utilisation du téléphone et le trafic résidentiel consomment d'abord les quotas inclus, puis les soldes prépayés et le dépassement payant autorisé.

**3. S'y connecter**

Définissez [`MOBILERUN_API_KEY`](https://docs.mobilerun.ai/api-keys), puis connectez-vous par ID. Les actions disponibles dépendent du téléphone et du backend :

```python
from mobilerun_core import Mobilerun

with Mobilerun() as run:
    phone = run.connect("DEVICE_ID")
    phone.tap_text("Settings")
```

Pour piloter plusieurs téléphones, connectez-vous à chaque ID :

```python
with Mobilerun() as run:
    for device_id in ["DEVICE_1", "DEVICE_2", "DEVICE_3"]:
        run.connect(device_id).tap_text("Settings")
```

La CLI accepte le même ID : `mobilerun device input tap 100 200 DEVICE_ID`.

**4. Arrêter ou supprimer**

| Objectif | Commande |
| --- | --- |
| Arrêter Cloud Android en conservant ses données | `mobilerun device cloud stop DEVICE_ID` |
| Supprimer le téléphone et ses données | `mobilerun device cloud terminate DEVICE_ID` |

Plus de détails dans le [guide des appareils cloud](https://docs.mobilerun.ai/cloud-devices).
Après avoir supprimé le téléphone, ne libérez le proxy que s'il a été créé pour cet exemple et n'est plus utilisé : `mobilerun proxy release PROXY_ID`. Ne libérez jamais un proxy réutilisé.

## Fonctionnalités

Sauf mention contraire, les exemples utilisent un téléphone cloud connecté. `DEVICE` est son ID de téléphone cloud. Les capacités varient selon l'appareil et le backend ; les exemples spécifiques à Android sont indiqués ci-dessous.

| Fonctionnalité | Rôle |
| --- | --- |
| [Contrôle](#control) | Appuyer, saisir, faire défiler, ouvrir des apps, prendre des captures, lire l'écran. |
| [Enregistrements](#recordings) | Sauvegarder chaque action d'une exécution avec des captures avant et après. |
| [Macros](#macros) | Rejouer une exécution enregistrée sans LLM. |
| [Identifiants](#credentials) | Saisir un mot de passe enregistré par son nom sans l'exposer dans le script. |
| [Masquage](#masking) | Dissimuler les secrets enregistrés dans les vues d'écran et les enregistrements. |
| [Tâches d'agent](#agent-tasks) | Un agent local ou hébergé accomplit un objectif formulé en langage naturel. |
| [Numéros de téléphone](#phone-numbers) et [boîtes mail](#mailboxes) | Recevoir des codes de vérification. |
| [Proxies](#proxies) | Attribuer une adresse IP et un pays à un téléphone cloud. |
| [Webhooks](#webhooks) | Envoyer les résultats de tâches à un backend. |
| [Workspace](#workspace) | Garder des applications et fichiers prêts pour les téléphones cloud. |
| [Coffre d'identifiants](#credential-vault) | Permettre aux agents hébergés de se connecter sans voir le mot de passe. |

### Contrôle

Cet exemple utilise un émulateur Android avec Portal activé. Remplacez `emulator-5554` par le numéro de série de votre téléphone si nécessaire.

```python
from mobilerun_core import Mobilerun

with Mobilerun() as run:
    phone = run.connect("emulator-5554")
    phone.start_app("com.android.settings")
    if not phone.wait_for_text("Network"):
        raise SystemExit("Network did not appear in Android Settings.")
    phone.tap_text("Network")
    phone.scroll("down")
    phone.key("back")
    image = phone.screenshot()
```

La CLI prend également en charge les actions directes sur l'appareil.

```bash
mobilerun device app start com.android.settings DEVICE
mobilerun device input type "hello" DEVICE
mobilerun device screen screenshot DEVICE
mobilerun device screen ui DEVICE
```

`tap_text` repère un élément grâce à son libellé visible, ce qui permet aux scripts de fonctionner sur différentes tailles d'écran. Liste complète dans la [référence SDK](https://docs.mobilerun.ai/framework/sdk/reference) et le [guide CLI](mobilerun/cli/README.md).

> [!NOTE]
> Les enregistrements, macros, identifiants et le masquage utilisent l'API asynchrone. Les exemples ci-dessous emploient `await` au niveau supérieur : exécutez-les dans un notebook ou avec `python -m asyncio`. Pour les extraits utilisant `phone`, gardez une connexion asynchrone ouverte avec `async with`, comme illustré ci-dessous dans les ressources hébergées.

### Mise à niveau depuis la version 1.0

Consultez le [tableau de migration vers 2.0](CHANGELOG.md#upgrading-to-20). Cette version requiert Core 3. Vérifiez vos extensions et vos versions de dépendances épinglées avant la mise à niveau.
Les programmes qui importent `AsyncMobilerun` ou `AsyncDevice` depuis `mobilerun_core` nécessitent toujours Core 2.
L'exemple d'enregistrement ci-dessous montre comment ouvrir un téléphone cloud avec Core 3.
Les résultats cloud et macro conservent le nom de classe de l'appareil dans `ExecutionResult.device`.
Core 3 peut utiliser des noms de classe différents pour un même appareil. Lisez `phone.id` pour obtenir l'identifiant réel.
Les liaisons Functions sont [optionnelles](#functions).

Lorsqu'une ressource cloud accepte `client=`, le client SDK fourni sélectionne le compte et le point de terminaison.
Passer `api_key=` ou `base_url=` en plus émet un `DeprecationWarning`, même pour des chaînes vides.
Omettez ces surcharges et fermez le client vous-même une fois terminé.

### Enregistrements

Enregistrez les actions d'un appareil une fois pour créer une [macro](#macros) réutilisable. L'enregistreur capture les actions effectuées via le handle connecté `phone` :

```python
from mobilerun_core import Devices
from mobilerun.core.runs import ScreenRecording

async with Devices() as devices, await devices.get("DEVICE") as phone:
    async with ScreenRecording(phone) as recorded:
        await phone.start_app("com.android.settings")  # Android
        recorded.finish("succeeded")
    print(recorded.run_dir)
```

`ScreenRecording` enregistre chaque action avec l'écran avant et après. `ActionRecording` enregistre uniquement les actions. Voir [runs](mobilerun/core/runs/README.md).

### Macros

Transformez un enregistrement en macro :

```python
from mobilerun.macro import build_macro

build_macro(recorded.run_dir / "steps.jsonl", "open-settings")
```

Replacez le téléphone sur l'écran de départ, puis rejouez. Sans LLM, sans tokens :

```bash
mobilerun macro replay open-settings DEVICE
```

Vérifiez les actions enregistrées avant de les rejouer ou de les partager. Voir [macros](mobilerun/macro/README.md).

### Identifiants

Core requiert une application au premier plan connue et un champ modifiable ayant le focus. Pour un identifiant local associé à un paquet, l'application au premier plan doit correspondre à ce paquet. Si une vérification échoue, Core refuse la saisie.

```python
from mobilerun_core.domains import FileCredentials, type_credential

login = await FileCredentials("credentials.yaml").get("com.example.shop/login")
await type_credential(phone, login, "password")
```

Gardez les fichiers locaux YAML ou JSON privés (`chmod 600` sous POSIX). Pour les agents hébergés, consultez le [coffre d'identifiants](#credential-vault).

### Masquage

Passez les identifiants Core sélectionnés via `resources=`. La capture masquée rejette les handles adossés à un fichier. Core garde les valeurs cloud privées ; le framework ne peut donc pas les détecter dans des champs texte ordinaires. Les handles cloud Core individuels s'appuient uniquement sur la détection des champs de mot de passe.

```python
from mobilerun_core.domains import EnvCredentials
from mobilerun.core.screen import ScreenProvider

login = await EnvCredentials().get("/login")
screen = ScreenProvider(phone, resources=[login], mask=True)
snapshot = await screen.observe(screenshot=True)
```

Le masquage est activable à la demande et comporte des [limites](mobilerun/core/credentials/README.md#limits) ; `phone.screenshot()` renvoie toujours l'écran brut.

L'extension d'agent local ne nécessite pas de compte Mobilerun Cloud. Les tâches hébergées et les ressources cloud en nécessitent un. Les quotas inclus sont consommés en premier ; les locations payantes nécessitent un paiement et l'utilisation peut entraîner un dépassement payant autorisé. Les extraits Python utilisant `phone` supposent un téléphone asynchrone connecté. Exécutez-les dans un contexte asynchrone afin de fermer le handle même en cas d'erreur :

```python
from mobilerun_core import Devices

async with Devices() as devices, await devices.get("DEVICE_ID") as phone:
    await phone.observe()
```

### Tâches d'agent

#### Agent local

Le Framework fournit `mobilerun agent run` (anciennement `mobilerun run`). Listez les opérateurs installés et inspectez les options par défaut sans utiliser de téléphone.

```sh
mobilerun plugins list
mobilerun agent run --help
```

Avec le [plugin d'exemple echo](mobilerun/addons/README.md#add-options-to-an-installed-operator) et un émulateur Android exécuté sous le nom `emulator-5554`, essayez ceci. Cet opérateur fonctionne sans `mobilerun-agents`.

```sh
mobilerun agent run --operator echo --help
mobilerun agent run "hello" --operator echo --uppercase --android -d emulator-5554
```

Placez `--operator NAME` avant les options du plugin. La CLI sélectionne d'abord l'opérateur, puis analyse ses options. Sinon, une valeur de plugin telle que `-d` pourrait être confondue avec une option d'appareil lors de la première passe.

Omettez `--operator` pour sélectionner l'opérateur nommé `agent`. Avec une extension `mobilerun-agents` compatible installée et configurée, cela peut consommer des tokens LLM.

```sh
mobilerun agent run "Open Settings" --android -d emulator-5554 --steps 10
```

Chaque opérateur gère son propre masquage. Consultez l'aide de l'opérateur sélectionné avant d'envoyer des données sensibles. Utilisez `--no-record` pour désactiver l'enregistrement. La commande affiche la réponse ou la raison de l'échec, ainsi que le nombre d'étapes et le chemin d'enregistrement lorsqu'ils sont disponibles. Le succès s'affiche sur stdout (code 0), l'échec sur stderr (code 1). Ctrl-C quitte avec le code 130.

L'exemple Python ci-dessous utilise l'extension `mobilerun-agents` configurée.

```python
from mobilerun_agents import MobilerunAgent
from mobilerun_core import LocalDevices


async def lookup_order(email: str) -> str:
    """Find the newest order for an email address."""
    return "A-17"


async with await LocalDevices().get("emulator-5554") as phone:
    agent = MobilerunAgent(tools=[lookup_order, phone.tap, phone.type])

    task = await agent.run(device=phone, task="Open the newest order")
    result = await task.wait()
    print(result.message)
```

Utilisez `Tasks` lorsque vous souhaitez lister ou consulter plusieurs exécutions. Avec le même téléphone ouvert et l'agent configuré :

```python
from mobilerun import Tasks

tasks = Tasks(device=phone, agent=agent)
task = await tasks.run(task="Open the newest order")
```

Tout ce que vous passez s'ajoute aux actions standard du téléphone. Nommez des actions spécifiques du téléphone, telles que `phone.tap`, pour limiter le téléphone à celles-ci. Incluez le téléphone entier dans la liste pour lui donner toutes ses actions. Passez vos fonctions directement sans décorateur. Si vous disposez d'une boîte mail ouverte, vous pouvez l'inclure dans la même liste :

```python
agent = MobilerunAgent(tools=[lookup_order, phone.tap, phone.type, mailbox])
```

Un modèle configuré peut consommer des tokens LLM.

Essayez le [guide local de Tasks](tests/demos/LOCAL_TASKS.md) pour exécuter une tâche hors ligne, connecter un téléphone Android ou brancher votre propre boucle d'agent. L'exemple hors ligne ne nécessite ni modèle, ni compte, ni appareil.

#### Agent hébergé

Laissez un agent IA contrôler un téléphone Android ou un iPhone en décrivant le résultat attendu. L'agent hébergé parcourt les écrans automatiquement :

```bash
mobilerun task run "Open Settings and turn on dark mode" --device DEVICE_ID
mobilerun task list --status running --json
mobilerun task trajectory TASK_ID
```

```python
from mobilerun.core.operator.cloud import CloudAgentOperator

agent = CloudAgentOperator()
result = await agent.do(phone, "Open Settings and turn on dark mode")
print(result.success, result.answer)

await agent.expect(phone, "Dark mode is on")
```

`task trajectory` affiche chaque étape suivie par l'agent. `expect` lève une exception lorsque la condition n'est pas remplie. Voir [operators](mobilerun/core/operator/README.md).

Choisissez un [modèle de tâche](https://docs.mobilerun.ai/tasks#model-selection) avec `--model`, par exemple `--model mobilerun/mobile-agent-fast`. Ajoutez `--vision` pour les tâches devant interpréter des images à l'écran. Pour exécuter une tâche de façon planifiée, ajoutez-la comme étape d'une [Cloud routine](https://docs.mobilerun.ai/routines). Une étape d'agent utilise un modèle à chaque exécution ; la [relecture de macro](#macros) répète des actions enregistrées sans modèle.

### Numéros de téléphone

```bash
mobilerun number create --country US
mobilerun number code NUMBER_ID
mobilerun number release NUMBER_ID  # only a number created for this example
```

```python
from mobilerun_core import PhoneNumbers
from mobilerun.core.phone_number import wait_for_code

async with PhoneNumbers() as numbers:
    number = await numbers.get("NUMBER_ID")
    code = await wait_for_code(number)
# The number stays; release it with `mobilerun number release NUMBER_ID`.
```

| Option | CLI | Rôle |
| --- | --- | --- |
| Inclus d'abord | `number create --plan included` | Utilise le quota inclus, puis loue. |
| Inclus uniquement | `number create --plan included_only` | Utilise le quota inclus ; ne loue jamais. |
| Location | `number create --plan rent` | Loue systématiquement. |
| ID existant | `number status NUMBER_ID` | Vérifie un numéro que vous possédez déjà. |

Si aucun forfait n'est indiqué, le comportement par défaut du serveur s'applique.

Utilisez `numbers.get("NUMBER_ID")` pour lire un numéro existant.
`PhoneNumbers.create()` de Core est désactivé.
Utilisez `mobilerun number create` pour provisionner un nouveau numéro. Des frais peuvent s'appliquer.

Voir [numbers](mobilerun/core/phone_number/README.md).

### Boîtes mail

```bash
mobilerun mailbox create
mobilerun mailbox code MAILBOX_ID
mobilerun mailbox release MAILBOX_ID  # only a mailbox created for this example
```

Pour un opérateur local, sélectionnez une boîte mail ou uniquement sa méthode de récupération de code. Utilisez l'opérateur tant que la collection est ouverte.

```python
from mobilerun_core import Mailboxes
from mobilerun.core.operator import Operator

async with Mailboxes() as mailboxes:
    mailbox = await mailboxes.get("MAILBOX_ID")
    code = (await mailbox.wait_for_otp(sender="Example")).code
    agent = Operator(tools=[mailbox])  # mailbox_wait_for_otp and mailbox_messages
    limited = Operator(tools=[mailbox.wait_for_otp])  # mailbox_wait_for_otp only
```

| Option | CLI | Rôle |
| --- | --- | --- |
| Inclus d'abord | `mailbox create --plan included` | Utilise le quota inclus, puis loue. |
| Inclus uniquement | `mailbox create --plan included_only` | Utilise le quota inclus ; ne loue jamais. |
| Location | `mailbox create --plan rent` | Loue systématiquement. |
| ID existant | `mailbox status MAILBOX_ID` | Inspecte une boîte mail avant de la lier. |

Si aucun forfait n'est indiqué, le comportement par défaut du serveur s'applique.

Voir l'[adaptateur de ressources](mobilerun/core/extensions/README.md#resources).

> [!NOTE]
> Lorsqu'un paiement est requis, `mobilerun number create` ouvre la page de paiement et attend (`--payment-timeout`).
> L'adaptateur de boîte mail du Framework lève `PaymentRequired` par défaut lorsqu'un paiement est nécessaire.
> `Mailboxes.create()` de Core est désactivé. Utilisez `mobilerun mailbox create` pour provisionner une nouvelle boîte mail. Des frais peuvent s'appliquer.

### Proxies

```bash
mobilerun proxy create --country US --type residential
mobilerun proxy bind PROXY_ID DEVICE_ID
# After use, release only the proxy created above, not a reused proxy:
mobilerun proxy release PROXY_ID
```

Créez le proxy avec la CLI, puis utilisez son ID Connect depuis Python :

```python
from mobilerun_core import ConnectProxyRef

await phone.set_proxy(ConnectProxyRef("PROXY_ID"))
```

| Option | Créer avec | Fonctionne sur |
| --- | --- | --- |
| Résidentiel standard | `proxy create --type residential` | Téléphone cloud ; création de téléphone cloud |
| Résidentiel dédié | `proxy create --type dedicated_residential` | Téléphone cloud ; création de téléphone cloud |
| Mobile | `proxy create --type mobile` | Téléphone cloud ; création de téléphone cloud |
| ID Connect existant | `ConnectProxyRef("PROXY_ID")` / `proxy bind PROXY_ID DEVICE_ID` | Téléphone cloud ; création de téléphone cloud |
| SOCKS5 personnalisé | `mobilerun.core.proxy.socks5_from_url(...)` | Téléphone cloud |
| HTTP personnalisé | `await phone.set_proxy(HttpProxy(...))` | Android ADB local |

Voir [proxies](mobilerun/core/proxy/README.md).

### Webhooks

Enregistrez un point de terminaison HTTPS, puis envoyez une livraison de test signée :

```bash
mobilerun webhook register https://receiver.example/results
mobilerun webhook ping ENDPOINT_ID
```

```python
from mobilerun.core.webhooks import DEFAULT_WEBHOOK_EVENT, CloudWebhooks

hooks = CloudWebhooks()
registration = await hooks.register(
    "https://receiver.example/results", event_types=[DEFAULT_WEBHOOK_EVENT]
)
delivered, http_status = await hooks.ping(registration.endpoint.id)
```

Conservez en lieu sûr le secret de signature à usage unique (`registration.secret`). Voir [webhooks](mobilerun/core/webhooks/README.md).

### Workspace

Importez une application ou un fichier une fois pour le rendre disponible sur tous les téléphones cloud. L'APK et le chemin `/sdcard` ci-dessous sont spécifiques à Android :

```bash
mobilerun workspace apps upload app.apk
mobilerun workspace files upload photo.jpg
```

```python
from mobilerun import Workspace

workspace = Workspace()
file = await workspace.upload_file("photo.jpg")
await workspace.push_file(file, phone, "/sdcard/Download/photo.jpg")
```

Voir [workspace](mobilerun/core/WORKSPACE.md).

### Coffre d'identifiants

Enregistrez une connexion dans le coffre cloud. Les agents hébergés reçoivent une référence vers cet identifiant, jamais sa valeur :

```bash
mobilerun credentials save com.example.shop login
```

Les tâches hébergées peuvent entraîner des frais. Utilisez le même compte pour le téléphone cloud, l'identifiant et la tâche. Cet exemple sélectionne une connexion par son UUID de propriétaire.

```python
from mobilerun_core import Credentials
from mobilerun.core.operator import CloudAgentOperator

async def sign_in(phone, credential_id):
    async with Credentials() as credentials:
        login = await credentials.get(credential_id)
        agent = CloudAgentOperator(tools=[login])
        return await agent.do(phone, "Sign in to the Shop app")
```

La requête regroupe les noms sélectionnés par paquet dans `credentials`. Les identifiants locaux ainsi que les autres types de ressources et d'opérations échouent avant la soumission.

| Source | Classe / CLI | Compatible avec | Quand choisir |
| --- | --- | --- | --- |
| Coffre cloud | `tools=[login]` / `credentials save` | Tâches hébergées | Références de coffre. |
| Fichier local privé | `FileCredentials` / `credentials save --local` | Saisie locale via Android Portal | Identifiants stockés dans un fichier privé. |
| Variables d'environnement | `EnvCredentials` / variables `MOBILERUN_SECRET_` | Saisie locale via Android Portal | Identifiants fournis par l'environnement. |

Voir [credentials](mobilerun/core/credentials/README.md).

## Exemples

Les extraits Python utilisent `await` au niveau supérieur ; sauf mention contraire, `phone` est une connexion cloud asynchrone existante, fermée comme dans [ressources hébergées](#agent-tasks).

### QA mobile avec un agent cloud

Pour tester des applications mobiles sur de vrais appareils, fournissez à un agent IA un parcours et un résultat attendu. Cet exemple de test de bout en bout utilise un agent IA pour Android afin de se connecter, d'ajouter un T-shirt au panier et de vérifier que le panier contient un article.

```bash
mobilerun workspace apps upload app.apk  # prints the workspace App ID
mobilerun device app install --app-id APP_ID --device DEVICE_ID
mobilerun task run "Open Shop, sign in, add a T-shirt to the cart" --device DEVICE_ID
mobilerun task trajectory TASK_ID
mobilerun workspace apps remove APP_ID  # remove only the app uploaded above
```

La CLI demande confirmation avant d'installer l'application. Utilisez `--yes` pour les installations sans surveillance.

```python
from mobilerun import Workspace
from mobilerun_core import Devices
from mobilerun.core.operator.cloud import CloudAgentOperator

async with (
    Devices() as devices,
    await devices.get("DEVICE_ID") as phone,
):
    app = await Workspace().upload_app("app.apk")
    await phone.install_app(app.identity)
    agent = CloudAgentOperator()
    result = await agent.do(phone, "Open Shop, sign in, add a T-shirt to the cart")
    print(result.success)
    await agent.expect(phone, "The cart shows 1 item")
```

Les tâches et le stockage consomment d'abord les quotas inclus ; des crédits IA prépayés et un dépassement payant autorisé peuvent suivre ; supprimez l'application importée lorsqu'elle n'est plus nécessaire.

### Scraping mobile : comparer les prix par pays

Le scraping mobile permet de collecter des données depuis des applications sans API. Ici, l'agent mobile IA relève un prix sur la boutique allemande et renvoie le produit, le prix et la devise dans des champs distincts.

```bash
mobilerun proxy create --country DE --type residential
mobilerun device cloud create --country DE --plan minute --proxy PROXY_ID
mobilerun task run "Find the price of a T-shirt on Amazon Germany" --device DEVICE_ID
mobilerun task trajectory TASK_ID
mobilerun device cloud terminate DEVICE_ID
mobilerun proxy release PROXY_ID
```

```python
from pydantic import BaseModel
from mobilerun_core import Devices
from mobilerun.core.operator.cloud import CloudAgentOperator

class Price(BaseModel):
    product: str
    price: str
    currency: str

async with Devices() as devices, await devices.get("DEVICE_ID") as phone:  # from `device cloud create`
    result = await CloudAgentOperator().do(phone, "Find the price of a T-shirt on Amazon Germany", output=Price)
    print(result.output)
# The phone keeps running until `mobilerun device cloud terminate DEVICE_ID`.
```

Le temps de téléphone, le trafic résidentiel et l'utilisation IA consomment d'abord les quotas inclus, puis les soldes prépayés et le dépassement payant autorisé.

### S'inscrire avec un nouveau numéro de téléphone

Recevez un code SMS et laissez l'agent le saisir.

```bash
mobilerun number create --country US
```

Démarrez l'écoute du code dans un second terminal **avant** de lancer la tâche d'inscription :

```bash
mobilerun number code NUMBER_ID
```

De retour dans le premier terminal, lancez l'inscription, puis saisissez le code affiché dans le second terminal :

```bash
mobilerun task run "Sign up in the Shop app with +1... and stop at the code screen" --device DEVICE_ID
mobilerun task run "Enter the code CODE" --device DEVICE_ID
mobilerun number release NUMBER_ID
```

```python
from datetime import datetime, timezone

from mobilerun.core.operator.cloud import CloudAgentOperator
from mobilerun.core.phone_number import wait_for_code
from mobilerun_core import PhoneNumbers

async with PhoneNumbers() as numbers:
    number = await numbers.get("NUMBER_ID")
    agent = CloudAgentOperator()
    since = datetime.now(timezone.utc)
    await agent.do(phone, f"Sign up in the Shop app with {number.phone_number} and stop at the code screen")
    code = await wait_for_code(number, after=since)
    await agent.do(phone, f"Enter the code {code}")
```

Les numéros utilisent d'abord la capacité incluse ou nécessitent un paiement ; les tâches utilisent les crédits IA inclus, puis les crédits prépayés et le dépassement payant autorisé.

### Ce que les agents accomplissent à partir d'un prompt

Sélectionnez une vidéo pour voir la démonstration complète.

**Réserver un hébergement**

[![Un agent mobile cherchant un hébergement sur un téléphone](assets/static-images/demo-apartment-search.gif)](https://youtu.be/VUpCyq1PSXw)

**Trouver des contenus tendance**

[![Mobilerun trouvant des contenus tendance](assets/static-images/demo-reddit-trends.gif)](https://youtu.be/7V8S2f8PnkQ)

**Générer des prospects depuis Google Maps**

[![Mobilerun générant des prospects avec Google Maps sur un appareil cloud](assets/static-images/google-maps.gif)](https://www.youtube.com/watch?v=CaL71WorysA)

## Functions

Une Function est un petit script Python doté d'un point d'entrée typé que la plateforme Mobilerun exécute pour vous, par exemple en tant que routine. Installez le paquet optionnel [`mobilerun-functions`](https://pypi.org/project/mobilerun-functions/) avec ses liaisons d'appareil pour exécuter l'exemple ci-dessous.

```bash
pip install 'mobilerun[functions]'
```

```python
from pydantic import BaseModel

from mobilerun_functions import script


class Input(BaseModel):
    name: str = "world"


class Output(BaseModel):
    message: str


@script
def main(input: Input) -> Output:
    return Output(message=f"Hello, {input.name}!")
```

Un script importe uniquement depuis `mobilerun_functions`. `@script` (Functions, le point d'entrée exécuté lors d'un lancement) et `@tool` (ce framework, une méthode d'`Extension` appelable par un agent) sont distincts : `@tool` ne marque jamais un point d'entrée de Function, et le propre code de Mobilerun n'importe jamais `mobilerun_functions`.

## Étendre Mobilerun

Mobilerun est assemblé à partir de petits composants que l'on peut remplacer ou étendre.

### Ajouter un outil

Une extension est une classe. Chaque méthode décorée avec `@tool` devient un outil que les opérateurs peuvent appeler et que les macros peuvent rejouer :

```python
from mobilerun.core.extensions import Extension, tool

class Orders(Extension):
    default_name = "orders"

    @tool
    async def status(self, order_id: str) -> str:
        """Return the shipping status of an order."""
        return "shipped"
```

Voir [extensions](mobilerun/core/extensions/README.md#build-and-record-an-extension).

### Écrire un opérateur

Un opérateur décide comment une tâche s'exécute sur un téléphone. Implémentez `_execute` ; les appelants utilisent `await TapOperator().do(phone, "tap")` :

```python
from mobilerun.core.operator import Operator
from mobilerun.models.results import ExecutionResult

class TapOperator(Operator):
    async def _execute(self, device, instruction, *, output=None, max_steps=None, timeout=None):
        await device.tap(10, 20)
        return ExecutionResult(success=True, answer=instruction, device=type(device).__name__)
```

Voir [operators](mobilerun/core/operator/README.md#build-your-own-operator).

### Publier une commande CLI

Enregistrez une commande [Click](https://click.palletsprojects.com) comme point d'entrée dans le `pyproject.toml` du plugin :

```toml
[project.entry-points."mobilerun.cli"]
hello = "example_plugin.cli:hello"
```

```python
# example_plugin/cli.py
import click

PLUGIN_API_VERSION = 1

@click.command()
def hello():
    click.echo("Hello from a plugin")
```

`mobilerun hello` affiche désormais le message. Voir [plugins](mobilerun/addons/README.md#write-a-plugin).

## Paramètres

Les paramètres sont des variables d'environnement. Définissez-les dans le shell ou en CI :

| Variable | Effet | Valeur par défaut |
| --- | --- | --- |
| `MOBILERUN_API_KEY` | Clé API cloud pour Python et la CI. | Connexion enregistrée |
| `MOBILERUN_LOG_LEVEL` | `quiet`, `normal`, `verbose` ou `debug`. | `normal` |
| `MOBILERUN_USER_CONFIG_DIR` | Dossier pour la configuration, les identifiants, les enregistrements et les macros. | Dossier de configuration utilisateur |
| `MOBILERUN_CONFIG` | Chemin vers un autre `config.yaml`. | `config.yaml` dans le dossier de configuration |
| `MOBILERUN_RUNS_DIR` | Emplacement des enregistrements. | `runs` dans le dossier de configuration |
| `MOBILERUN_MACRO_DIRECTORY` | Emplacement des macros. | `macros` dans le dossier de configuration |
| `MOBILERUN_MACRO_DELAY` | Secondes entre deux actions rejouées d'une macro. | `1.0` |
| `MOBILERUN_CREDENTIALS_FILE` | Fichier local d'identifiants. | `credentials.yaml` dans le dossier de configuration |
| `MOBILERUN_CLOUD_TASK_TIMEOUT_SECONDS` | Durée d'attente maximale pour une tâche cloud. | `1800` |

Pour omettre l'argument `DEVICE`, enregistrez un appareil par défaut :

```bash
mobilerun device set-default DEVICE
```

Le framework lui-même n'envoie aucun événement de télémétrie. Voir [configuration](mobilerun/config/README.md), [paramètres des macros](mobilerun/macro/README.md) et [télémétrie](mobilerun/telemetry/README.md).

## FAQ

- **Un téléphone physique est-il requis ?** Non. Commencez avec un [émulateur Android local](#local-phone) ou un [téléphone cloud pour agents IA](#cloud-phone-for-ai-agents).
- **Le computer use fonctionne-t-il de la même manière sur Android et iOS ?** Les deux plateformes partagent la même interface d'appareil, mais les actions prises en charge varient. Pour un vrai iPhone, [connectez un appareil existant](#connect-your-own-phone) ou choisissez du matériel cloud dédié.
- **Comment un assistant conversationnel peut-il agir comme agent de computer use pour Android et iOS ?** [Connectez-le via MCP](#mcp-server-for-android-and-ios) pour permettre à un LLM de piloter un téléphone Android ou un iPhone à partir d'un prompt.
- **Où s'exécute l'agent ?** L'[extension d'agent](#agent-tasks) s'exécute en local ; les tâches hébergées s'exécutent dans Mobilerun Cloud et nécessitent un compte cloud.
- **Est-ce gratuit ?** Le framework est sous [licence MIT](#license). Les scripts locaux sur appareil ne nécessitent ni modèle ni clé cloud. Les téléphones cloud et les tâches hébergées consomment d'abord les crédits inclus, puis les crédits prépayés et le dépassement payant autorisé.

## Documentation

| Guides | Référence |
| --- | --- |
| [Démarrage rapide du framework](https://docs.mobilerun.ai/framework/quickstart) | [Référence SDK](https://docs.mobilerun.ai/framework/sdk/reference) |
| [Démarrage rapide Cloud](https://docs.mobilerun.ai/quickstart) | [Guide CLI](mobilerun/cli/README.md) |
| [Configuration des appareils](https://docs.mobilerun.ai/framework/guides/device-setup) | [Carte des paquets](mobilerun/README.md) · [Journal des modifications](CHANGELOG.md) |

## Retours et communauté

Vos retours sont les bienvenus : quels workflows mobiles ont fonctionné et qu'est-ce qui a posé problème ? Signalez des bugs ou proposez des fonctionnalités sur [GitHub Issues](https://github.com/droidrun/mobilerun/issues), ou rejoignez la discussion sur [Discord](https://discord.gg/ZZbKEZZkwK), [Telegram](https://t.me/+_r43WkbbyiA1OGUy) ou [X](https://x.com/mobilerun_ai).

## Contribuer

Consultez [CONTRIBUTING.md](CONTRIBUTING.md) pour la configuration de l'environnement de développement, les tests et les vérifications de sécurité (`bandit -r mobilerun`, `safety scan`).

## Licence

Mobilerun est publié sous la [MIT License](LICENSE).
