<p align="center">
<img width="2428" alt="cocoindex code" src="https://github.com/user-attachments/assets/d05961b4-0b7b-42ea-834a-59c3c01717ca" />
</p>


<h1 align="center">Recherche sémantique de code basée sur l'AST</h1>

![effect](https://github.com/user-attachments/assets/cb3a4cae-0e1f-49c4-890b-7bb93317ab60)


CocoIndex Code fournit une recherche sémantique basée sur l'AST pour votre base de code, construite sur le moteur de transformation de données Rust [CocoIndex](https://github.com/cocoindex-io/cocoindex). Utilisez-le depuis la CLI ou connectez Claude, Codex, Cursor et d'autres agents de code via un [Skill](#skill-recommended) ou [MCP](#mcp-server).

<div align="center">

[![Discord](https://img.shields.io/discord/1314801574169673738?logo=discord&color=5B5BD6&logoColor=white)](https://discord.com/invite/zpA9S2DR7s)
[![GitHub](https://img.shields.io/github/stars/cocoindex-io/cocoindex?color=5B5BD6)](https://github.com/cocoindex-io/cocoindex)
[![Documentation](https://img.shields.io/badge/Documentation-394e79?logo=readthedocs&logoColor=00B9FF)](https://cocoindex.io/docs/getting_started/quickstart)
[![License](https://img.shields.io/badge/license-Apache%202.0-5B5BD6?logoColor=white)](https://opensource.org/licenses/Apache-2.0)
[![cocoindex-code MCP server](https://glama.ai/mcp/servers/cocoindex-io/cocoindex-code/badge)](https://glama.ai/mcp/servers/cocoindex-io/cocoindex-code)
<!--[![PyPI - Downloads](https://img.shields.io/pypi/dm/cocoindex)](https://pypistats.org/packages/cocoindex) -->
[![PyPI Downloads](https://static.pepy.tech/badge/cocoindex/month)](https://pepy.tech/projects/cocoindex)
[![CI](https://github.com/cocoindex-io/cocoindex/actions/workflows/CI.yml/badge.svg?event=push&color=5B5BD6)](https://github.com/cocoindex-io/cocoindex/actions/workflows/CI.yml)
[![release](https://github.com/cocoindex-io/cocoindex/actions/workflows/release.yml/badge.svg?event=push&color=5B5BD6)](https://github.com/cocoindex-io/cocoindex/actions/workflows/release.yml)


Mettez une étoile à [CocoIndex](https://github.com/cocoindex-io/cocoindex) si vous le trouvez utile.

[Deutsch](https://readme-i18n.com/cocoindex-io/cocoindex-code?lang=de) |
[English](https://readme-i18n.com/cocoindex-io/cocoindex-code?lang=en) |
[Español](https://readme-i18n.com/cocoindex-io/cocoindex-code?lang=es) |
[français](https://readme-i18n.com/cocoindex-io/cocoindex-code?lang=fr) |
[日本語](https://readme-i18n.com/cocoindex-io/cocoindex-code?lang=ja) |
[한국어](https://readme-i18n.com/cocoindex-io/cocoindex-code?lang=ko) |
[Português](https://readme-i18n.com/cocoindex-io/cocoindex-code?lang=pt) |
[Русский](https://readme-i18n.com/cocoindex-io/cocoindex-code?lang=ru) |
[中文](https://readme-i18n.com/cocoindex-io/cocoindex-code?lang=zh)

</div>


<a id="get-started--zero-config-lets-go"></a>

## Démarrer

### Installation

Avec [pipx](https://pipx.pypa.io/stable/installation/) :
```bash
pipx install 'cocoindex-code[full]'          # batteries included (local embeddings)
pipx upgrade cocoindex-code                  # upgrade
```

Avec [uv](https://docs.astral.sh/uv/getting-started/installation/) :
```bash
uv tool install --upgrade 'cocoindex-code[full]'
```

Deux styles d'installation — ils correspondent aux variantes d'image Docker du même nom :
- `cocoindex-code[full]` — tout inclus. Installe `sentence-transformers` pour que les embeddings locaux (sans clé API requise) fonctionnent directement. L'invite interactive `ccc init` utilise par défaut [Snowflake/snowflake-arctic-embed-xs](https://huggingface.co/Snowflake/snowflake-arctic-embed-xs).
- `cocoindex-code` (slim) — LiteLLM uniquement ; nécessite un fournisseur d'embeddings cloud et une clé API. À utiliser si vous ne voulez pas les dépendances d'embeddings locaux (~1 Go de torch + transformers).

Ensuite, configurez votre [intégration d'agent de code](#coding-agent-integration) — ou passez à [Utilisation manuelle de la CLI](#manual-cli-usage) si vous préférez un contrôle direct.

## Intégration d'agent de code

Ce dépôt est un **marketplace de plugins unique** (`.claude-plugin/marketplace.json`) utilisé à la fois par **Claude Code** et **Grok** — même identifiant de plugin `cocoindex-code`, même skill `ccc`. Grok active en option les hooks et le serveur MCP fournis avec `--trust` ; les utilisateurs de Claude Code peuvent installer le même marketplace et s'appuyer uniquement sur le skill ou charger les hooks/MCP depuis le plugin selon leurs besoins.

### Skill (recommandé)

Installez le skill `ccc` pour que votre agent de code utilise automatiquement la recherche sémantique lorsque nécessaire :

```bash
npx skills add cocoindex-io/cocoindex-code
```

Le skill apprend à l'agent à gérer l'initialisation, l'indexation et la recherche, vous évitant d'exécuter `ccc init` ou `ccc index` vous-même. L'agent maintient l'index à jour au fil de votre travail.

L'agent utilise automatiquement la recherche sémantique lorsqu'elle est utile. Vous pouvez aussi le solliciter explicitement — demandez-lui simplement de chercher dans la base de code, par exemple *« find how user sessions are managed »*, ou tapez `/ccc` pour invoquer le skill directement.

Fonctionne avec [Claude Code](https://docs.anthropic.com/en/docs/claude-code) et d'autres agents compatibles avec les skills.

#### Marketplace de plugins Claude Code

Pour les utilisateurs de Claude Code, ce dépôt est aussi un [marketplace de plugins](https://code.claude.com/docs/en/plugin-marketplaces). Installez le skill depuis Claude Code avec :

```text
/plugin marketplace add cocoindex-io/cocoindex-code
/plugin install cocoindex-code@cocoindex-code
```

Ceci regroupe la même compétence `ccc`, avec épinglage de version et `/plugin marketplace update` pour les mises à jour.

Une copie du plugin limitée à la compétence, sans hooks ni serveur MCP, se trouve dans [`plugins/cocoindex-code/`](plugins/cocoindex-code/) pour le répertoire de plugins Claude : la même compétence `ccc`, une icône et un court README, rien d'autre.

Le dépôt fournit aussi `hooks/hooks.json` et `.mcp.json` pour Grok (et pour les installations du plugin dans Claude Code qui chargent ces fichiers) ; les utilisateurs de Claude qui ne veulent que la recherche par compétence peuvent se contenter de la compétence et ajouter MCP manuellement dans la section [Serveur MCP](#mcp-server) ci-dessous au lieu d'utiliser le `.mcp.json` fourni.

#### Plugin Grok

Pour les utilisateurs de [Grok](https://github.com/xai-org/grok), installez via le système de plugins de Grok. Le plugin regroupe trois composants :

| Composant | Rôle |
|-----------|---------|
| **Skill** (`skills/ccc/`) | L'agent exécute `ccc search` / `ccc index` via la CLI (comme Claude Code ci-dessus) |
| **Hook** (`hooks/hooks.json`) | `SessionStart` + `PostToolUse` (Edit/Write/…) → `ccc index` incrémental lorsque `.cocoindex_code/settings.yml` existe (jamais dans le répertoire contenant les paramètres utilisateur de ccc, `~` par défaut) |
| **MCP** (`.mcp.json`) | Serveur stdio `ccc mcp` — outil `search` avec `refresh_index=true` par défaut |

Grok n'importe **pas** `enabledPlugins` ni le cache de plugins de Claude ; installez-le séparément même si vous utilisez déjà cocoindex dans Claude Code.

**Installation complète** (skill + hook + MCP) :

```bash
grok plugin marketplace add cocoindex-io/cocoindex-code
grok plugin install cocoindex-io/cocoindex-code --trust
grok plugin enable cocoindex-code
```

Préférez le raccourci GitHub (`cocoindex-io/cocoindex-code`) pour l'installation — `grok plugin install cocoindex-code` peut échouer lorsqu'aucun plugin du marketplace ne correspond à ce nom nu.

`--trust` est requis pour que Grok active les hooks et le serveur MCP du plugin (les skills sont chargés dès que le plugin est activé).

**Skill uniquement** (équivalent à Claude Code — pas de hook d'auto-indexation, pas d'outil MCP) :

Installez et activez comme ci-dessus, puis désactivez les composants optionnels :

1. **Hooks** — ouvrez `/hooks`, sélectionnez les hooks `SessionStart` / `PostToolUse` de `cocoindex-code`, appuyez sur `Space` pour désactiver.
2. **MCP** — ouvrez `/mcps`, sélectionnez `cocoindex-code`, appuyez sur `Space` pour désactiver ; ou persistez dans `~/.grok/config.toml` :

```toml
[mcp_servers.cocoindex-code]
enabled = false
```

L'agent continue de gérer l'indexation via le skill `ccc` (`ccc index` / `ccc search --refresh` lorsqu'il est obsolète), comme Claude Code.

Pour éviter d'importer les serveurs MCP de votre configuration utilisateur Claude/Cursor (sans lien avec ce plugin) :

```toml
[compat.claude]
mcps = false

[compat.cursor]
mcps = false
```

#### Plugin Oh My Pi

[Oh My Pi](https://github.com/can1357/oh-my-pi) lit `.omp-plugin/marketplace.json` (préféré) et se rabat sur `.claude-plugin/marketplace.json`.

```bash
omp plugin marketplace add cocoindex-io/cocoindex-code
omp plugin install cocoindex-code@cocoindex-code --scope project
```

Redémarrez ensuite la session (`/reload-plugins` ne recharge pas les extensions). Nécessite `ccc` dans `PATH` (`uv tool install --upgrade 'cocoindex-code[full]'`).

| Composant | Rôle |
|-----------|---------|
| **Skill** (`skills/ccc/`) | L'agent exécute `ccc search` / `ccc index` via la CLI |
| **Hook** (`extensions/ccc-index.ts` via `package.json#omp.extensions`) | `session_start` + `tool_result` post-édition → `ccc index` incrémental lorsque `.cocoindex_code/settings.yml` existe (jamais dans le répertoire contenant les paramètres utilisateur de ccc, `~` par défaut) |
| **MCP** (`.mcp.json`) | Serveur stdio `ccc mcp` |

OMP n'exécute **pas** les hooks de commande `hooks/hooks.json` de Claude. L'extension TypeScript est l'équivalent OMP de la paire SessionStart + PostToolUse de Claude/Grok.

Skill uniquement (sans MCP, sans auto-indexation) : installez le skill via `npx skills add cocoindex-io/cocoindex-code`, ou exécutez `ccc search` / `ccc index` depuis le shell.

#### Extension Gemini CLI

[Gemini CLI](https://github.com/google-gemini/gemini-cli) installe le dépôt comme extension (`gemini-extension.json`) : le serveur `ccc mcp`, plus `GEMINI.md`, les instructions de la compétence `ccc` comme fichier de contexte de l'extension.

```bash
gemini extensions install https://github.com/cocoindex-io/cocoindex-code
```

Nécessite `ccc` dans le `PATH` (`uv tool install --upgrade 'cocoindex-code[full]'`). Mise à jour avec `gemini extensions update cocoindex-code`.

#### Manifestes Agent Plugins

La racine du dépôt contient aussi `plugin.json` et `mcp.json` au format [Agent Plugins](https://agent-plugins.org/), pour Codex et les autres clients qui lisent ce standard : la compétence `ccc` sous `skills/` et le même serveur `ccc mcp` que la ligne Codex de la section [Serveur MCP](#mcp-server) enregistre manuellement.

### Serveur MCP

<!-- Ownership marker for the official MCP registry. It must match "name" in server.json. Keep the next line. -->
<!-- mcp-name: io.github.cocoindex-io/cocoindex-code -->

Vous pouvez aussi utiliser `ccc mcp` pour l'exécuter en tant que serveur MCP :

<details>
<summary>Claude Code</summary>

```bash
claude mcp add cocoindex-code -- ccc mcp
```
</details>

<details>
<summary>Codex</summary>

```bash
codex mcp add cocoindex-code -- ccc mcp
```
</details>

<details>
<summary>OpenCode</summary>

```bash
opencode mcp add
```
Saisissez le nom du serveur MCP : `cocoindex-code`
Sélectionnez le type de serveur MCP : `local`
Saisissez la commande à exécuter : `ccc mcp`

Ou utilisez opencode.json :
```json
{
  "$schema": "https://opencode.ai/config.json",
  "mcp": {
    "cocoindex-code": {
      "type": "local",
      "command": [
        "ccc", "mcp"
      ]
    }
  }
}
```
</details>

<details>
<summary>Kilo Code</summary>

Ajoutez un serveur MCP local dans `~/.config/kilo/kilo.jsonc`, `kilo.jsonc` ou `.kilo/kilo.jsonc` :

```json
{
  "mcp": {
    "cocoindex-code": {
      "type": "local",
      "command": ["ccc", "mcp"],
      "enabled": true
    }
  }
}
```
</details>

<details>
<summary>Oh My Pi</summary>

Préférez l'installation via le marketplace ci-dessus. MCP de projet manuel (`.omp/mcp.json`) :

```json
{
  "mcpServers": {
    "cocoindex-code": {
      "command": "ccc",
      "args": ["mcp"]
    }
  }
}
```
</details>

Une fois configuré, l'agent peut utiliser la recherche sémantique pour trouver du code par description, explorer des bases de code inconnues et localiser des implémentations sans noms exacts.

> **Remarque :** La commande `cocoindex-code` (sans sous-commande) fonctionne toujours comme serveur MCP pour la rétrocompatibilité. Elle crée automatiquement les paramètres à partir des variables d'environnement au premier lancement.

<details>
<summary>Référence de l'outil MCP</summary>

Lorsqu'il tourne en tant que serveur MCP (`ccc mcp`), l'outil suivant est exposé :

**`search`** — Recherche dans la base de code par similarité sémantique.

```
search(
    query: str,                          # Natural language query or code snippet
    limit: int = 5,                      # Maximum results (1-100)
    offset: int = 0,                     # Pagination offset
    refresh_index: bool = True,          # Refresh index before querying
    languages: list[str] | None = None,  # Filter by language (e.g. ["python", "typescript"])
    paths: list[str] | None = None,      # Filter by path glob (e.g. ["src/utils/*"])
)
```

Renvoie les fragments de code correspondants avec le chemin du fichier, le langage, le contenu du code, les numéros de ligne et le score de similarité.
</details>

## Utilisation manuelle de la CLI

Vous pouvez aussi utiliser la CLI directement — pratique pour un contrôle manuel, lancer l'indexation après avoir modifié les paramètres, vérifier le statut ou rechercher en dehors d'un agent.

```bash
ccc init                                # initialize project (creates settings)
ccc index                               # build the index
ccc search "authentication logic"       # search!
```

Le démon en arrière-plan démarre automatiquement lors de la première utilisation.

> **Astuce :** Vous pouvez sauter `ccc init` et passer directement à `ccc index` — il initialise automatiquement les nouveaux projets avec les paramètres par défaut. Si les paramètres globaux manquent aussi (première utilisation sur la machine), il vous guide dans la même configuration de modèle que `ccc init` en mode interactif ; les exécutions non interactives (scripts, hooks) nécessitent toujours un `ccc init` préalable unique.

> **Remarque :** `ccc index` n'initialise jamais automatiquement le répertoire contenant le répertoire de paramètres utilisateur de ccc : votre répertoire personnel par défaut (`~/.cocoindex_code` contient les paramètres globaux et les fichiers du démon), ou le parent de `$COCOINDEX_CODE_DIR` lorsque ce répertoire s'appelle `.cocoindex_code`. Un projet à cet endroit couvrirait tous les dépôts en dessous. Les hooks d'éditeur ignorent ce répertoire même s'il est déjà un projet. Si une ancienne version de ccc a fait de votre répertoire personnel un projet (`~/.cocoindex_code/settings.yml` existe), exécutez `ccc reset --all` dans votre répertoire personnel : cela supprime les paramètres et index de ce projet tout en conservant vos paramètres globaux. Pour indexer tout votre répertoire personnel intentionnellement, exécutez `ccc init` à cet endroit.

### Référence CLI

| Commande | Description |
|---------|-------------|
| `ccc init` | Initialiser un projet — crée les fichiers de paramètres, ajoute `.cocoindex_code/` à `.gitignore` |
| `ccc index` | Construire ou mettre à jour l'index (auto-initialise si besoin). Affiche la progression en flux continu. |
| `ccc search <query>` | Recherche sémantique dans la base de code |
| `ccc grep <pattern> [path]` | Recherche structurelle de code par exemple (sans index requis) |
| `ccc status` | Afficher les statistiques de l'index (nombre de fragments, nombre de fichiers, répartition par langage) |
| `ccc duplicates` | Regrouper les fragments similaires de l'index existant |
| `ccc mcp` | Exécuter en tant que serveur MCP en mode stdio |
| `ccc doctor` | Exécuter les diagnostics — vérifie paramètres, démon, modèle, correspondance de fichiers et santé de l'index |
| `ccc reset` | Supprimer les bases de données d'index. `--all` supprime aussi les paramètres. `-f` ignore la confirmation. |
| `ccc version` | Afficher la version de la CLI |
| `ccc daemon status` | Afficher la version du démon, le temps de fonctionnement et les projets chargés |
| `ccc daemon restart` | Redémarrer le démon en arrière-plan |
| `ccc daemon stop` | Arrêter le démon |

### Options de recherche

```bash
ccc search database schema                           # basic search
ccc search --lang python --lang markdown schema      # filter by language
ccc search --path 'src/utils/*' query handler        # filter by path
ccc search --offset 10 --limit 5 database schema     # pagination
ccc search --refresh database schema                 # update index first, then search
```

Par défaut, `ccc search` restreint les résultats à votre répertoire de travail courant (relatif à la racine du projet). Utilisez `--path` pour remplacer ce comportement.

### Trouver du code similaire dans un dépôt

Construisez l'index avec `ccc index` avant d'exécuter `ccc duplicates`.

```bash
ccc duplicates                                          # whole index, default threshold 0.95
ccc duplicates --lang python --path 'src/*'             # filter by language and path
ccc duplicates --threshold 0.98 --min-lines 10 --json   # near-identical chunks of 10+ lines
```

La commande lit les embeddings stockés sans exécuter le modèle ni rafraîchir l'index. Chaque groupe est relié par des paires dont le score est supérieur ou égal à `--threshold` (0,95 par défaut). Deux fragments d'un même groupe peuvent être reliés via un troisième fragment même si leur propre score est inférieur au seuil ; un seuil plus bas peut donc fusionner de nombreux fragments faiblement liés en un grand groupe. Des fragments d'un même fichier dont les plages de lignes se chevauchent ne correspondent jamais entre eux, car l'indexeur fait se chevaucher les fragments voisins. Considérez les groupes de similarité comme des candidats à une revue manuelle. La comparaison exacte prend un temps quadratique en fonction du nombre de fragments sélectionnés ; utilisez donc des filtres de fichiers et de langages sur les grands index.

### Recherche structurelle (`ccc grep`)

`ccc grep` trouve le code par **structure**, pas par texte — vous écrivez un motif par l'exemple et il correspond à l'arbre syntaxique (via `code_match` de cocoindex), de sorte que le formatage, les espaces et les jetons intermédiaires n'ont aucune importance. Il s'exécute entièrement en local : aucun index, démon ou embedding requis.

```bash
ccc grep 'def \NAME(\(ARGS*\)):'                      # every Python function def under the cwd
ccc grep 'foo(\(ARGS*\))' src/                        # calls to foo(...) anywhere under src/
ccc grep 'fn \NAME(\(A*\))' --lang rust               # restrict to one language
ccc grep 'class \NAME:' --path 'tests/**'            # restrict to a path glob
ccc grep 'TODO(\(A*\))' path/to/file.py               # a single file
```

Les métavariables utilisent le sigle `\` : `\NAME` capture un nœud, `\(NAME*\)` une suite de nœuds frères, `\_`/`\*` correspondent anonymement. Le motif est comparé par langage, donc une seule invocation analyse chaque fichier source pris en charge (les autres sont ignorés). Dans un projet initialisé, `ccc grep` respecte les motifs d'inclusion/exclusion du projet et `.gitignore` ; sinon, il analyse tous les fichiers sources pris en charge sous le chemin.

Les résultats s'affichent dans le terminal fichier par fichier dès qu'une correspondance est trouvée (dans l'ordre d'achèvement, car les fichiers sont comparés en parallèle) plutôt que tout à la fin. Chaque fichier correspondant affiche sa plage de lignes ; sous un TTY, le chemin est coloré, les numéros de ligne sont atténués et le contexte non correspondant autour d'une correspondance est atténué afin que la correspondance ressorte.

> **Remarque :** `ccc grep` s'appuie sur la fonctionnalité structurelle `code_match` de cocoindex. Tant qu'elle n'est pas incluse dans une version publiée de cocoindex, exécutez-la avec un build local de cocoindex.

## Docker

Une image Docker est disponible pour les équipes souhaitant une configuration reproductible sans dépendances — aucun Python, `uv` ou dépendance système requis sur l'hôte.

L'approche recommandée est un **conteneur persistant** : démarrez-le une fois et utilisez `docker exec` pour lancer des commandes CLI ou y connecter des sessions MCP. Le démon à l'intérieur reste chaud entre les sessions, de sorte que le modèle d'embedding n'est chargé qu'une seule fois.

### Choisir une image

Deux variantes sont publiées à chaque version :

| Tag | Taille | Backends d'embedding | Quand choisir |
|---|---|---|---|
| `cocoindex/cocoindex-code:latest` (slim, défaut) | ~450 Mo | LiteLLM (cloud : OpenAI, Voyage, Gemini, Ollama, …) | La plupart des utilisateurs. Embeddings cloud, image plus légère, téléchargements rapides. |
| `cocoindex/cocoindex-code:full` | ~5 Go | sentence-transformers (local) + LiteLLM | Quand vous voulez des embeddings locaux sans clé API, ou un conteneur prêt hors ligne. Plus lourde à cause de torch + transformers. |

Le reste de cette section utilise `:latest` — remplacez par `:full` dans les commandes `image:` / `docker run` si vous souhaitez la variante complète.

> **Utilisateurs Mac exécutant la variante `:full` :** l'inférence locale d'embeddings fonctionne uniquement sur CPU dans Docker, car Docker sur macOS ne peut pas accéder au GPU Apple Metal (MPS). Si vous voulez des embeddings locaux et une inférence rapide, installez plutôt en natif : `pipx install 'cocoindex-code[full]'`. La variante `:latest` (slim) n'est pas concernée — LiteLLM exécute le modèle côté fournisseur, donc Docker ou natif ne fait aucune différence.

### Démarrage rapide — `docker compose up -d`

Démarrez-le en une ligne — aucun clonage requis (bash / zsh) :

```bash
# macOS / Windows
docker compose -f <(curl -L https://raw.githubusercontent.com/cocoindex-io/cocoindex-code/refs/heads/main/docker/docker-compose.yml) up -d

# Linux (aligns file ownership on bind-mounted paths with your host user)
PUID=$(id -u) PGID=$(id -g) docker compose -f <(curl -L https://raw.githubusercontent.com/cocoindex-io/cocoindex-code/refs/heads/main/docker/docker-compose.yml) up -d
```

Ou récupérez [`docker/docker-compose.yml`](./docker/docker-compose.yml) et exécutez `docker compose up -d` à côté (fonctionne sur n'importe quel shell, y compris Windows cmd / PowerShell).

Par défaut, votre répertoire personnel est monté dans le conteneur (définissez `COCOINDEX_HOST_WORKSPACE` pour le restreindre à un dossier de code spécifique). Les données d'index et le cache du modèle d'embedding persistent dans un volume Docker entre les redémarrages. Votre fichier de paramètres global `$HOME/.cocoindex_code/global_settings.yml` est visible et modifiable sur l'hôte ; les modifications prennent effet dès votre prochaine commande `ccc`.

> **Choisir une autre image :** définissez `COCOINDEX_CODE_IMAGE` pour remplacer la valeur par défaut. Par exemple, la variante `:full` ou GHCR :
> ```bash
> COCOINDEX_CODE_IMAGE=cocoindex/cocoindex-code:full docker compose up -d
> COCOINDEX_CODE_IMAGE=ghcr.io/cocoindex-io/cocoindex-code:latest docker compose up -d
> ```

### Ou : `docker run`

<details>
<summary>Docker Desktop (macOS / Windows)</summary>

```bash
docker run -d --name cocoindex-code \
  --volume "$HOME:/workspace" \
  --volume cocoindex-data:/var/cocoindex \
  -e COCOINDEX_CODE_HOST_PATH_MAPPING="/workspace=$HOME" \
  cocoindex/cocoindex-code:latest
```
</details>

<details>
<summary>Linux (avec <code>PUID</code>/<code>PGID</code>)</summary>

```bash
docker run -d --name cocoindex-code \
  -e PUID=$(id -u) -e PGID=$(id -g) \
  --volume "$HOME:/workspace" \
  --volume cocoindex-data:/var/cocoindex \
  -e COCOINDEX_CODE_HOST_PATH_MAPPING="/workspace=$HOME" \
  cocoindex/cocoindex-code:latest
```
</details>

### Enveloppe shell pour les commandes `ccc`

Collez ceci dans `~/.bashrc` / `~/.zshrc` pour que `ccc` paraisse natif sur l'hôte et sélectionne le bon projet selon votre répertoire courant :

```bash
ccc() {
  docker exec -it -e COCOINDEX_CODE_HOST_CWD="$PWD" cocoindex-code ccc "$@"
}
```

Maintenant faites `cd` dans un projet sous votre espace de travail et lancez `ccc init`, `ccc index`, `ccc search ...` ou `ccc status`.

### Connecter votre agent de code

<details>
<summary>Claude Code</summary>

Enregistrez MCP depuis le projet cible afin que `$PWD` pointe vers celui-ci :

```bash
claude mcp add cocoindex-code -- docker exec -i \
  -e COCOINDEX_CODE_HOST_CWD="$PWD" cocoindex-code ccc mcp
```

Ou via `.mcp.json` :

```json
{
  "mcpServers": {
    "cocoindex-code": {
      "type": "stdio",
      "command": "docker",
      "args": [
        "exec",
        "-i",
        "-e",
        "COCOINDEX_CODE_HOST_CWD=${PWD}",
        "cocoindex-code",
        "ccc",
        "mcp"
      ]
    }
  }
}
```

> Remarque : utilisez `-i` (pas `-it`). L'option `-t` alloue un terminal, ce qui interfère avec les messages JSON de MCP sur stdin/stdout — ne l'ajoutez que pour les commandes `ccc` interactives comme `ccc init`.
</details>

<details>
<summary>Codex</summary>

```bash
codex mcp add cocoindex-code -- docker exec -i \
  -e COCOINDEX_CODE_HOST_CWD="$PWD" cocoindex-code ccc mcp
```
</details>

### Mise à niveau depuis une image plus ancienne

Les images précédentes utilisaient des volumes séparés `cocoindex-db` et `cocoindex-model-cache` ; l'image actuelle les regroupe dans un seul volume `cocoindex-data`. Avant de télécharger la nouvelle image, supprimez l'ancien conteneur et les anciens volumes — les index se reconstruisent lors de votre prochain `ccc index` et le modèle d'embedding est rechargé automatiquement au premier démarrage :

```bash
docker rm -f cocoindex-code
docker volume rm cocoindex-db cocoindex-model-cache
```

### Configuration via variables d'environnement

Passez la configuration à `docker run` / compose avec `-e` :

```bash
# Extra extensions (e.g. Typesafe Config, SBT build files)
-e COCOINDEX_CODE_EXTRA_EXTENSIONS="conf,sbt"

# Exclude build artefacts (Scala/SBT example)
-e COCOINDEX_CODE_EXCLUDE_PATTERNS='["**/target/**","**/.bloop/**","**/.metals/**"]'

# Set an API key
-e VOYAGE_API_KEY=your-key
```

> **Note de sécurité :** monter `$HOME` donne au conteneur un accès en lecture/écriture à tout ce qui s'y trouve. Si c'est trop large, montez plutôt un répertoire plus restreint (`COCOINDEX_HOST_WORKSPACE=/path/to/code`).

### Construire l'image localement

```bash
docker build -t cocoindex-code:local -f docker/Dockerfile .
```

## Fonctionnalités
- **Recherche sémantique de code** : Trouvez du code pertinent via des requêtes en langage naturel lorsque grep ne suffit pas.
- **Indexation incrémentale** : Le [moteur d'indexation Rust](https://github.com/cocoindex-io/cocoindex) ne réindexe que les fichiers modifiés.
- **Support multi-langages** : Python, JavaScript/TypeScript, Rust, Go, Java, C/C++, C#, SQL, Shell, etc.
- **Stockage embarqué** : Aucune configuration de base de données requise.
- **Fournisseurs d'embeddings** : SentenceTransformers en local via l'extra `[full]`, sans clé API, ou plus de 100 fournisseurs cloud via LiteLLM.

## Configuration

Pour un guide détaillé sur le choix et la configuration des modèles d'embeddings, voir [EMBEDDINGS.md](EMBEDDINGS.md).

La configuration se trouve dans deux fichiers YAML, tous deux créés automatiquement par `ccc init`.

### Paramètres utilisateur (`~/.cocoindex_code/global_settings.yml`)

Partagés entre tous les projets. Contrôlent le modèle d'embedding et les variables d'environnement pour le démon.

```yaml
embedding:
  provider: sentence-transformers                    # or "litellm"
  model: Snowflake/snowflake-arctic-embed-xs
  device: mps                                        # optional: cpu, cuda, mps (auto-detected if omitted)
  min_interval_ms: 300                               # optional: pace LiteLLM embedding requests to reduce 429s; defaults to 5 for LiteLLM
  mps_low_watermark_ratio: 0.4                       # optional: PyTorch allocator soft limit
  mps_high_watermark_ratio: 0.5                      # optional: PyTorch allocator hard limit

  # Optional extra kwargs passed to the embedder, separately for indexing vs query.
  # `ccc init` auto-populates these for known models (e.g. Cohere, Voyage, Nvidia NIM,
  # nomic-ai code-retrieval models, Snowflake arctic-embed).
  # indexing_params:
  #   input_type: search_document        # litellm: input_type
  # query_params:
  #   input_type: search_query           # sentence-transformers: prompt_name

envs:                                                # extra environment variables for the daemon
  OPENAI_API_KEY: your-key                           # only needed if not already in your shell environment

daemon:
  idle_timeout_minutes: 180                          # optional: exit the daemon after this long without client activity (default 180, 0 = never)
  keep_alive_with_mcp: true                          # optional: keep the daemon warm while an MCP client is connected (default true)
```

> **Remarque :** Le démon hérite de votre environnement shell. Si une clé API (p. ex. `OPENAI_API_KEY`) est déjà définie comme variable d'environnement, vous n'avez pas besoin de la dupliquer dans `envs`. Le champ `envs` sert uniquement aux valeurs absentes de votre environnement.

> **Sécurité mémoire sur Apple Silicon :** Les appels SentenceTransformer sur MPS utilisent le [sous-processus GPU isolé de CocoIndex](https://github.com/cocoindex-io/cocoindex/blob/v1.0.18/python/cocoindex/_internal/runner.py), gardant le modèle chargé tout en isolant les allocations Metal du démon. Les seuils bas et haut sont des ratios de l'ensemble de travail maximal recommandé par PyTorch ; leurs valeurs par défaut sont ici `0.4` et `0.5`. CocoIndex réessaie les erreurs de manque de mémoire MPS avec des lots progressivement plus petits, et cocoindex-code [libère le cache inutilisé de l'allocateur](https://docs.pytorch.org/docs/stable/generated/torch.mps.empty_cache.html) après chaque exécution d'indexation. Les variables d'environnement explicites `COCOINDEX_RUN_GPU_IN_SUBPROCESS`, `PYTORCH_MPS_LOW_WATERMARK_RATIO` et `PYTORCH_MPS_HIGH_WATERMARK_RATIO` prévalent sur ces valeurs par défaut.

> **Concurrence d'indexation :** Plusieurs projets peuvent préparer des index simultanément, tandis que CocoIndex sérialise leurs appels GPU via son unique sous-processus MPS. Une recherche n'attend que lorsque son propre projet a encore besoin de l'index initial.

> **Délai d'inactivité :** le démon en arrière-plan conserve le modèle d'embedding en RAM, il se termine donc après `daemon.idle_timeout_minutes` sans activité client et redémarre automatiquement lors de votre prochaine commande `ccc` ou recherche MCP. Par défaut, une session MCP active envoie des heartbeats périodiques afin que le démon reste chaud tant que votre agent de code est connecté. Définissez `daemon.keep_alive_with_mcp: false` pour laisser le démon se fermer en cas d'inactivité pendant les longues sessions MCP et libérer le modèle entre les requêtes réelles. Définissez `idle_timeout_minutes: 0` pour garder le démon actif indéfiniment.

> **Emplacement personnalisé :** définissez `COCOINDEX_CODE_DIR` pour placer `global_settings.yml` ailleurs que dans `~/.cocoindex_code/` — utile si vous souhaitez que le fichier vive avec vos projets (p. ex. dans un dossier synchronisé).

#### `indexing_params` / `query_params`

Certains modèles d'embeddings exposent des modes différents pour les documents et les requêtes (recherche asymétrique). Par exemple, les modèles v3 de Cohere attendent `input_type: search_document` lors de l'embedding du corpus et `input_type: search_query` lors de l'embedding d'une requête utilisateur ; plusieurs modèles SentenceTransformers utilisent `prompt_name: passage` / `prompt_name: query` dans le même but. Ces réglages se trouvent sous `indexing_params` et `query_params` :

```yaml
embedding:
  provider: litellm
  model: cohere/embed-english-v3.0
  indexing_params:
    input_type: search_document
  query_params:
    input_type: search_query
```

`ccc init` remplit automatiquement ces champs pour les modèles qu'il reconnaît — notamment tous les Cohere v3, Voyage, Nvidia NIM, Gemini embedding (`gemini/gemini-embedding-*`, `gemini/text-embedding-*`, `gemini/embedding-*` — LiteLLM mappe automatiquement `input_type` vers `task_type` de Gemini), `nomic-ai/CodeRankEmbed`, `nomic-ai/nomic-embed-code`, `nomic-ai/nomic-embed-text-v1`/`v1.5`, `mixedbread-ai/mxbai-embed-large-v1` et la famille `Snowflake/snowflake-arctic-embed-*` — et affiche les valeurs par défaut choisies. Pour les autres modèles, il laisse un modèle commenté sous `embedding:` afin que vous puissiez le remplir manuellement.

Les embeddings OpenAI (`text-embedding-3-*`, `text-embedding-ada-002`) sont volontairement absents de la liste : ils sont symétriques et n'ont pas d'option équivalente.

**Clés acceptées :** `prompt_name` (sentence-transformers) et `input_type` (litellm). Les autres clés sont rejetées au démarrage du démon avec une erreur claire. Remarque : `dimensions` n'est volontairement pas exposé ici — la dimension de sortie doit être identique pour l'indexation et la requête, c'est donc un paramètre global du modèle plutôt qu'un réglage par côté.

**Doctor vérifie les deux côtés.** `ccc doctor` teste le modèle une fois avec `indexing_params` et une fois avec `query_params`, en rapportant chacun comme une entrée distincte `Model Check (indexing)` / `Model Check (query)` — afin qu'une erreur de configuration d'un côté soit diagnosticable sans se cacher derrière l'autre.

**Avertissement de compatibilité héritée :** si vous mettez à niveau depuis une version antérieure et que votre `global_settings.yml` utilise `nomic-ai/CodeRankEmbed` ou `nomic-ai/nomic-embed-code` sans `indexing_params` / `query_params`, le démon continue d'appliquer le comportement précédent (`prompt_name: query` au moment de la requête) et affiche un avertissement unique vous demandant de rendre ce paramètre explicite. Vous pouvez supprimer cet avertissement en ajoutant un bloc vide tel que `query_params: {}`.

### Paramètres du projet (`<project>/.cocoindex_code/settings.yml`)

Par projet. Contrôle quels fichiers indexer.

```yaml
include_patterns:
  - "**/*.py"
  - "**/*.js"
  - "**/*.ts"
  - "**/*.rs"
  - "**/*.go"
  # ... (sensible defaults for 28+ file types)

exclude_patterns:
  - "**/.*"                # hidden directories
  - "**/__pycache__"
  - "**/node_modules"
  - "**/dist"
  # ...

max_file_size: 500KB       # skip files larger than this (default: no limit)

language_overrides:
  - ext: inc               # treat .inc files as PHP
    lang: php

chunkers:
  - ext: toml              # use a custom chunker for .toml files
    module: example_toml_chunker:toml_chunker
```

> `.cocoindex_code/` est automatiquement ajouté à `.gitignore` lors de l'initialisation.

`max_file_size` exclut les fichiers groupés ou générés de l'index sans avoir à les lister dans `exclude_patterns`. Il accepte un simple nombre d'octets (`1048576`) ou une taille avec suffixe d'unité binaire : `B`, `KB`, `MB`, `GB` (insensible à la casse, donc `500KB` et `500 kb` sont identiques). La limite est inclusive, et omettre la clé indexe les fichiers de toute taille. Elle s'applique partout où s'applique la correspondance de fichiers du projet, donc `ccc grep` ignore les mêmes fichiers.

Après avoir modifié `include_patterns`, `exclude_patterns`, `max_file_size` ou `language_overrides` :

- Exécutez `ccc doctor` pour prévisualiser les fichiers correspondants.
- Exécutez `ccc index` ou `ccc search --refresh ...` pour mettre à jour l'index existant.
- Vous n'avez pas besoin de supprimer l'index ni de redémarrer le démon pour ces modifications de correspondance de fichiers.
- Après toute modification de `language_overrides`, l'exécution suivante redécoupe tous les fichiers en fragments, y compris ceux dont le contenu n'a pas changé ; l'exécution les signale comme retraités. Les fragments dont le texte n'a pas changé conservent leurs embeddings en cache.

Si vous ajoutez ou modifiez des `chunkers` personnalisés, ou éditez un module de chunker, redémarrez le démon (`ccc daemon restart`), puis exécutez `ccc index`. Le démon importe les chunkers une seule fois au démarrage, donc tant qu'il n'est pas redémarré il continue d'exécuter l'ancien code. La première exécution après le redémarrage redécoupe tous les fichiers, pas uniquement ceux auxquels s'applique l'entrée modifiée ; les fragments dont le texte n'a pas changé conservent leurs embeddings en cache. Un chunker est considéré comme modifié lorsque sa valeur `module:` change ou lorsque le fichier du module qu'il nomme change. Les modifications d'autres modules importés par ce fichier ne sont pas détectées : après une telle modification, modifiez aussi le fichier du module du chunker lui-même (par exemple, incrémentez un commentaire de version dedans).

Utilisez `chunkers` lorsque vous souhaitez contrôler comment un type de fichier est découpé en fragments avant l'indexation.

`module: example_toml_chunker:toml_chunker` signifie :
- `example_toml_chunker` est un module Python local
- `toml_chunker` est la fonction dans ce module

En pratique, cela signifie généralement :
- vous créez un fichier Python dans votre projet, par exemple `example_toml_chunker.py`
- vous ajoutez une fonction dans ce fichier
- vous pointez `settings.yml` vers elle avec `module.path:function_name`

La fonction doit utiliser cette signature :

```python
from pathlib import Path
from cocoindex_code.chunking import Chunk

def my_chunker(path: Path, content: str) -> tuple[str | None, list[Chunk]]:
    ...
```

- `path` est le fichier en cours d'indexation
- `content` est le texte complet de ce fichier
- renvoyez `language_override` sous forme de chaîne comme `"toml"` si vous souhaitez remplacer la détection de langage
- renvoyez `None` comme `language_override` si vous souhaitez conserver le langage détecté
- renvoyez une `list[Chunk]` contenant les fragments à stocker dans l'index

Voir [`src/cocoindex_code/chunking.py`](./src/cocoindex_code/chunking.py) pour les types publics et [`tests/example_toml_chunker.py`](./tests/example_toml_chunker.py) pour un exemple complet.

## Modèles d'embeddings

Avec l'extra `[full]` installé, `ccc init` utilise par défaut un modèle SentenceTransformers local ([Snowflake/snowflake-arctic-embed-xs](https://huggingface.co/Snowflake/snowflake-arctic-embed-xs)) — aucune clé API requise. Pour utiliser un autre modèle, modifiez `~/.cocoindex_code/global_settings.yml`.

> Les entrées `envs` ci-dessous ne sont nécessaires que si la clé n'est pas déjà dans votre environnement shell — le démon hérite automatiquement de votre environnement.

<details>
<summary>Ollama (Local)</summary>

```yaml
embedding:
  model: ollama/nomic-embed-text
```

Définissez `OLLAMA_API_BASE` dans `envs:` si votre serveur Ollama n'est pas à `http://localhost:11434`.

</details>

<details>
<summary>OpenAI</summary>

```yaml
embedding:
  model: text-embedding-3-small
  min_interval_ms: 300                               # optional: override the 5ms LiteLLM default
envs:
  OPENAI_API_KEY: your-api-key
```

</details>

<details>
<summary>Compatible OpenAI (endpoint personnalisé)</summary>

De nombreux fournisseurs (vLLM, LM Studio, LocalAI, Together, Fireworks, DeepInfra, …) exposent une API d'embedding compatible OpenAI. Utilisez le préfixe `openai/` et pointez `OPENAI_BASE_URL` vers votre endpoint :

```yaml
embedding:
  model: openai/your-model-name
envs:
  OPENAI_BASE_URL: https://your-endpoint/v1
  OPENAI_API_KEY: your-api-key
```

N'ajoutez pas `/embeddings` à l'URL de base — LiteLLM s'en charge.

</details>

<details>
<summary>Azure OpenAI</summary>

```yaml
embedding:
  model: azure/your-deployment-name
envs:
  AZURE_API_KEY: your-api-key
  AZURE_API_BASE: https://your-resource.openai.azure.com
  AZURE_API_VERSION: "2024-06-01"
```

</details>

<details>
<summary>Gemini</summary>

```yaml
embedding:
  model: gemini/gemini-embedding-001
envs:
  GEMINI_API_KEY: your-api-key
```

</details>

<details>
<summary>Mistral</summary>

```yaml
embedding:
  model: mistral/mistral-embed
envs:
  MISTRAL_API_KEY: your-api-key
```

</details>

<details>
<summary>Voyage (optimisé pour le code)</summary>

```yaml
embedding:
  model: voyage/voyage-code-3
envs:
  VOYAGE_API_KEY: your-api-key
```

</details>

<details>
<summary>Cohere</summary>

```yaml
embedding:
  model: cohere/embed-v4.0
envs:
  COHERE_API_KEY: your-api-key
```

</details>

<details>
<summary>AWS Bedrock</summary>

```yaml
embedding:
  model: bedrock/amazon.titan-embed-text-v2:0
envs:
  AWS_ACCESS_KEY_ID: your-access-key
  AWS_SECRET_ACCESS_KEY: your-secret-key
  AWS_REGION_NAME: us-east-1
```

</details>

<details>
<summary>Nebius</summary>

```yaml
embedding:
  model: nebius/BAAI/bge-en-icl
envs:
  NEBIUS_API_KEY: your-api-key
```

</details>

Tout [modèle pris en charge par LiteLLM](https://docs.litellm.ai/docs/embedding/supported_embedding) fonctionne. Lors de l'utilisation d'un modèle LiteLLM, définissez `provider: litellm` (ou omettez `provider` — LiteLLM est la valeur par défaut pour les modèles autres que `sentence-transformers`). Pour la liste complète des variables d'environnement lues par chaque fournisseur (clés API, URL de base, régions, …), consultez [Setting API Keys](https://docs.litellm.ai/docs/set_keys) de LiteLLM.

### Modèles SentenceTransformers locaux

Définissez `provider: sentence-transformers` et utilisez n'importe quel modèle [SentenceTransformers](https://www.sbert.net/) (aucune clé API requise).

**Exemple — modèle de texte généraliste :**
```yaml
embedding:
  provider: sentence-transformers
  model: nomic-ai/nomic-embed-text-v1.5
```

**Recherche de code optimisée pour GPU :**

[`nomic-ai/CodeRankEmbed`](https://huggingface.co/nomic-ai/CodeRankEmbed) offre une recherche de code nettement meilleure que le modèle par défaut. Il comporte 137 M de paramètres, nécessite ~1 Go de VRAM et dispose d'une fenêtre de contexte de 8192 tokens.

```yaml
embedding:
  provider: sentence-transformers
  model: nomic-ai/CodeRankEmbed
```

**Remarque :** Changer de modèle nécessite de réindexer votre base de code (`ccc reset && ccc index`) car les dimensions vectorielles diffèrent.

## Langages pris en charge

| Langage | Alias | Extensions de fichiers |
|----------|---------|-----------------|
| c | | `.c` |
| cpp | c++ | `.cpp`, `.cc`, `.cxx`, `.h`, `.hpp` |
| csharp | csharp, cs | `.cs` |
| css | | `.css`, `.scss` |
| dart | | `.dart` |
| dtd | | `.dtd` |
| elixir | | `.ex`, `.exs` |
| fortran | f, f90, f95, f03 | `.f`, `.f90`, `.f95`, `.f03` |
| go | golang | `.go` |
| html | | `.html`, `.htm` |
| java | | `.java` |
| javascript | js | `.js` |
| json | | `.json` |
| kotlin | | `.kt`, `.kts` |
| lua | | `.lua` |
| markdown | md | `.md`, `.mdx` |
| pascal | pas, dpr, delphi | `.pas`, `.dpr` |
| php | | `.php` |
| python | | `.py` |
| r | | `.r` |
| ruby | | `.rb` |
| rust | rs | `.rs` |
| scala | | `.scala` |
| solidity | | `.sol` |
| sql | | `.sql` |
| svelte | | `.svelte` |
| swift | | `.swift` |
| toml | | `.toml` |
| tsx | | `.tsx` |
| typescript | ts | `.ts` |
| vue | | `.vue` |
| xml | | `.xml` |
| yaml | | `.yaml`, `.yml` |

### Emplacement personnalisé de la base de données

Par défaut, les bases de données d'index (`cocoindex.db` et `target_sqlite.db`) résident aux côtés des paramètres dans `<project>/.cocoindex_code/`. Lors de l'exécution dans Docker, vous voudrez peut-être placer les bases de données sur le système de fichiers natif du conteneur pour les performances (LMDB ne fonctionne pas bien sur les volumes montés) tout en conservant le code source et les paramètres sur un volume monté.

Définissez `COCOINDEX_CODE_DB_PATH_MAPPING` pour remapper les emplacements de base de données par préfixe de chemin :

```bash
COCOINDEX_CODE_DB_PATH_MAPPING=/workspace=/db-files
```

Avec ce mappage, un projet dans `/workspace/myrepo` stocke ses bases de données dans `/db-files/myrepo/` au lieu de `/workspace/myrepo/.cocoindex_code/`. Les fichiers de paramètres restent à leur emplacement d'origine.

Les mappages multiples sont séparés par des virgules et résolus dans l'ordre (la première correspondance l'emporte) :

```bash
COCOINDEX_CODE_DB_PATH_MAPPING=/workspace=/db-files,/workspace2=/db-files2
```

La source et la cible doivent toutes deux être des chemins absolus. Si aucun mappage ne correspond, l'emplacement par défaut est utilisé.

## Dépannage

Exécutez `ccc doctor` pour vérifier vos paramètres, la santé du démon, le modèle d'embedding, la correspondance des fichiers et l'état de l'index.

### `sqlite3.Connection object has no attribute enable_load_extension`

Certaines installations Python (p. ex. celle préinstallée sur macOS) sont fournies avec une bibliothèque SQLite qui n'active pas les extensions.

**Correctif macOS :** Installez Python via [Homebrew](https://brew.sh/) :

```bash
brew install python3
```

Réinstallez ensuite cocoindex-code (voir [Démarrer](#get-started) pour les options d'installation) :

Avec pipx :
```bash
pipx install cocoindex-code       # first install
pipx upgrade cocoindex-code       # upgrade
```

Avec uv (installer ou mettre à niveau) :
```bash
uv tool install --upgrade cocoindex-code
```

### `MDB_MAP_FULL: Environment mapsize limit reached`

L'index est stocké dans une base LMDB dont la taille maximale est fixée au démarrage du démon. Le plafond par défaut est de **4 Gio**, que des bases de code de dizaines de milliers de fichiers peuvent épuiser, surtout avec des modèles d'embeddings à haute dimension comme `nomic-ai/CodeRankEmbed`.

Augmentez le plafond avec la variable d'environnement `COCOINDEX_LMDB_MAP_SIZE` (valeur en **octets**). LMDB n'agrandit le fichier qu'au fur et à mesure de l'écriture des données, donc une limite élevée ne pré-alloue pas le disque — vous pouvez la définir généreusement :

```yaml
# ~/.cocoindex_code/global_settings.yml
envs:
  COCOINDEX_LMDB_MAP_SIZE: "34359738368"   # 32 GiB (= 32 * 1024^3)
```

Ou, si vous préférez la définir dans votre environnement shell (le démon en hérite) :

```bash
export COCOINDEX_LMDB_MAP_SIZE=$((32 * 1024 * 1024 * 1024))   # 32 GiB
```

La taille de la carte est lue au démarrage du démon, donc redémarrez-le pour prendre en compte le changement, puis réindexez :

```bash
ccc daemon restart
ccc index
```

> Cette étape manuelle est temporaire. Une fois [cocoindex#2108](https://github.com/cocoindex-io/cocoindex/issues/2108) intégré, la taille de la carte augmentera automatiquement si nécessaire et `COCOINDEX_LMDB_MAP_SIZE` ne sera plus indispensable.

## Hérité : Variables d'environnement

Si vous avez précédemment configuré `cocoindex-code` via des variables d'environnement, la commande MCP `cocoindex-code` les lit toujours et migre automatiquement vers les paramètres YAML au premier lancement. Nous recommandons de passer aux paramètres YAML pour les nouvelles configurations.

| Variable d'environnement | Équivalent YAML |
|---------------------|-----------------|
| `COCOINDEX_CODE_EMBEDDING_MODEL` | `embedding.model` dans `global_settings.yml` |
| `COCOINDEX_CODE_DEVICE` | `embedding.device` dans `global_settings.yml` |
| `COCOINDEX_CODE_ROOT_PATH` | Exécutez plutôt `ccc init` à la racine de votre projet |
| `COCOINDEX_CODE_EXCLUDED_PATTERNS` | `exclude_patterns` dans `settings.yml` du projet |
| `COCOINDEX_CODE_EXTRA_EXTENSIONS` | `include_patterns` + `language_overrides` dans `settings.yml` du projet |

## Télémétrie

`cocoindex-code` envoie une télémétrie d'utilisation anonyme via CocoIndex afin que nous puissions voir comment l'outil est utilisé globalement et prioriser les améliorations. Les événements s'identifient comme `application: cocoindex-code`.

Nous **ne collectons pas** votre code source, vos chemins de fichiers, requêtes, résultats de recherche, embeddings, paramètres ni aucun autre contenu de votre base de code ou environnement.

Pour vous désinscrire, définissez :

```bash
export COCOINDEX_DISABLE_USAGE_TRACKING=1
```

## Grande base de code / Entreprise
Les équipes indexant de grands ou multiples dépôts peuvent partager des index [CocoIndex](https://github.com/cocoindex-io/cocoindex) entre développeurs. Les fonctionnalités Enterprise incluent la déduplication entre branches.

> Si l'indexation échoue avec `MDB_MAP_FULL`, augmentez la taille de la carte LMDB. Voir [`MDB_MAP_FULL: Environment mapsize limit reached`](#mdb_map_full-environment-mapsize-limit-reached) dans Dépannage.

Pour obtenir de l'aide sur la configuration distante, écrivez à linghua@cocoindex.io.

## Contribuer

Les contributions sont les bienvenues. Ce projet utilise [uv](https://docs.astral.sh/uv/getting-started/installation/) pour le développement. La CI vérifie le lint, le formatage, les types et les tests pour chaque PR. Exécutez les mêmes vérifications localement avant d'ouvrir une PR ; l'échec des vérifications pre-commit est la cause la plus fréquente de CI rouge sur les PR entrantes.

### 1. Installer les dépendances de développement

Après avoir installé [uv](https://docs.astral.sh/uv/getting-started/installation/), synchronisez le projet. Cela installe tout ce dont les vérifications ont besoin — y compris [prek](https://github.com/j178/prek), un exécuteur pre-commit rapide, ainsi que Ruff, mypy et pytest :

```bash
uv sync
```

### 2. Exécuter toutes les vérifications avant chaque PR

Exécutez la suite complète de hooks sur tous les fichiers — c'est exactement ce que la CI exécute :

```bash
uv run prek run --all-files
```

Elle exécute les corrections d'espaces de fin / fin de fichier, le lint (`--fix`) et le formatage Ruff, la validation de `uv.lock`, la vérification des types mypy et la suite pytest. Corrigez tout ce qu'elle signale (Ruff corrige automatiquement la plupart des problèmes de lint/formatage), réexécutez jusqu'à réussite, puis poussez.

### 3. (Optionnel) Exécuter automatiquement à chaque commit

Pour que les mêmes vérifications s'exécutent à chaque `git commit`, installez le hook git une fois :

```bash
uv run prek install
```

Pour plus de détails, consultez notre [guide de contribution](https://cocoindex.io/docs/contributing/guide).

## Licence

Apache-2.0
