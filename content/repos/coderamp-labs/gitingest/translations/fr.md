# Gitingest

[![Capture d'écran de la page d'accueil de Gitingest](https://raw.githubusercontent.com/coderamp-labs/gitingest/refs/heads/main/docs/frontpage.png)](https://gitingest.com)

<!-- Badges -->
<!-- markdownlint-disable MD033 -->
<p align="center">
  <!-- row 1 — install & compat -->
  <a href="https://pypi.org/project/gitingest"><img src="https://img.shields.io/pypi/v/gitingest.svg" alt="PyPI"></a>
  <a href="https://pypi.org/project/gitingest"><img src="https://img.shields.io/pypi/pyversions/gitingest.svg" alt="Python Versions"></a>
  <br>
  <!-- row 2 — quality & community -->
  <a href="https://github.com/coderamp-labs/gitingest/actions/workflows/ci.yml?query=branch%3Amain"><img src="https://github.com/coderamp-labs/gitingest/actions/workflows/ci.yml/badge.svg?branch=main" alt="CI"></a>

  <a href="https://github.com/astral-sh/ruff"><img src="https://img.shields.io/endpoint?url=https://raw.githubusercontent.com/astral-sh/ruff/main/assets/badge/v2.json" alt="Ruff"></a>
  <a href="https://scorecard.dev/viewer/?uri=github.com/coderamp-labs/gitingest"><img src="https://api.scorecard.dev/projects/github.com/coderamp-labs/gitingest/badge" alt="OpenSSF Scorecard"></a>
  <br>
  <a href="https://github.com/coderamp-labs/gitingest/blob/main/LICENSE"><img src="https://img.shields.io/github/license/coderamp-labs/gitingest.svg" alt="License"></a>
  <a href="https://pepy.tech/project/gitingest"><img src="https://pepy.tech/badge/gitingest" alt="Downloads"></a>
  <a href="https://github.com/coderamp-labs/gitingest"><img src="https://img.shields.io/github/stars/coderamp-labs/gitingest" alt="GitHub Stars"></a>
  <a href="https://discord.com/invite/zerRaGK9EC"><img src="https://img.shields.io/badge/Discord-Join_chat-5865F2?logo=discord&logoColor=white" alt="Discord"></a>
  <br>
  <a href="https://trendshift.io/repositories/13519"><img src="https://trendshift.io/api/badge/repositories/13519" alt="Trendshift" height="50"></a>
</p>
<!-- markdownlint-enable MD033 -->

Transformez n'importe quel dépôt Git en un extrait texte adapté aux prompts pour les LLMs.

Vous pouvez également remplacer `hub` par `ingest` dans n'importe quelle URL GitHub pour accéder au digest correspondant.

<!-- Extensions -->
[gitingest.com](https://gitingest.com) · [Extension Chrome](https://chromewebstore.google.com/detail/adfjahbijlkjfoicpjkhjicpjpjfaood) · [Module complémentaire Firefox](https://addons.mozilla.org/firefox/addon/gitingest)

<!-- Languages -->
[Deutsch](https://www.readme-i18n.com/coderamp-labs/gitingest?lang=de) |
[Español](https://www.readme-i18n.com/coderamp-labs/gitingest?lang=es) |
[Français](https://www.readme-i18n.com/coderamp-labs/gitingest?lang=fr) |
[日本語](https://www.readme-i18n.com/coderamp-labs/gitingest?lang=ja) |
[한국어](https://www.readme-i18n.com/coderamp-labs/gitingest?lang=ko) |
[Português](https://www.readme-i18n.com/coderamp-labs/gitingest?lang=pt) |
[Русский](https://www.readme-i18n.com/coderamp-labs/gitingest?lang=ru) |
[中文](https://www.readme-i18n.com/coderamp-labs/gitingest?lang=zh)

## 🚀 Fonctionnalités

- **Contexte de code simplifié** : Obtenez un résumé textuel à partir d'une URL de dépôt Git ou d'un répertoire
- **Formatage intelligent** : Format de sortie optimisé pour les prompts LLM
- **Statistiques sur** :
  - Structure des fichiers et des répertoires
  - Taille de l'extrait
  - Nombre de tokens
- **Outil CLI** : Exécutez-le comme une commande shell
- **Paquet Python** : Importez-le dans votre code

## 📚 Prérequis

- Python 3.8+
- Pour les dépôts privés : un jeton d'accès personnel (PAT) GitHub. [Générez votre jeton **ici** !](https://github.com/settings/tokens/new?description=gitingest&scopes=repo)

### 📦 Installation

Gitingest est disponible sur [PyPI](https://pypi.org/project/gitingest/).
Vous pouvez l'installer avec `pip` :

```bash
pip install gitingest
```

ou

```bash
pip install gitingest[server]
```

pour inclure les dépendances serveur pour l'auto-hébergement.

Cependant, il peut être judicieux d'utiliser `pipx` pour l'installer.
Vous pouvez installer `pipx` avec votre gestionnaire de paquets préféré.

```bash
brew install pipx
apt install pipx
scoop install pipx
...
```

Si vous utilisez pipx pour la première fois, exécutez :

```bash
pipx ensurepath
```

```bash
# install gitingest
pipx install gitingest
```

## 🧩 Utilisation de l'extension navigateur

<!-- markdownlint-disable MD033 -->
<a href="https://chromewebstore.google.com/detail/adfjahbijlkjfoicpjkhjicpjpjfaood" target="_blank" title="Obtenir l'extension Gitingest sur le Chrome Web Store"><img height="48" src="https://github.com/user-attachments/assets/20a6e44b-fd46-4e6c-8ea6-aad436035753" alt="Disponible sur le Chrome Web Store" /></a>
<a href="https://addons.mozilla.org/firefox/addon/gitingest" target="_blank" title="Obtenir l'extension Gitingest sur Firefox Add-ons"><img height="48" src="https://github.com/user-attachments/assets/c0e99e6b-97cf-4af2-9737-099db7d3538b" alt="Obtenir le module pour Firefox" /></a>
<a href="https://microsoftedge.microsoft.com/addons/detail/nfobhllgcekbmpifkjlopfdfdmljmipf" target="_blank" title="Obtenir l'extension Gitingest sur Microsoft Edge Add-ons"><img height="48" src="https://github.com/user-attachments/assets/204157eb-4cae-4c0e-b2cb-db514419fd9e" alt="Obtenir sur Edge Add-ons" /></a>
<!-- markdownlint-enable MD033 -->

L'extension est open source sur [lcandy2/gitingest-extension](https://github.com/lcandy2/gitingest-extension).

Les issues et demandes de fonctionnalités sont les bienvenues sur le dépôt.

## 💡 Utilisation en ligne de commande

L'outil en ligne de commande `gitingest` vous permet d'analyser des bases de code et de créer un export texte de leur contenu.

```bash
# Basic usage (writes to digest.txt by default)
gitingest /path/to/directory

# From URL
gitingest https://github.com/coderamp-labs/gitingest

# or from specific subdirectory
gitingest https://github.com/coderamp-labs/gitingest/tree/main/src/gitingest/utils
```

Pour les dépôts privés, utilisez l'option `--token/-t`.

```bash
# Get your token from https://github.com/settings/personal-access-tokens
gitingest https://github.com/username/private-repo --token github_pat_...

# Or set it as an environment variable
export GITHUB_TOKEN=github_pat_...
gitingest https://github.com/username/private-repo

# Include repository submodules
gitingest https://github.com/username/repo-with-submodules --include-submodules
```

Par défaut, les fichiers listés dans `.gitignore` sont ignorés. Utilisez `--include-gitignored` si vous avez besoin de ces fichiers dans le digest.

Par défaut, le digest est écrit dans un fichier texte (`digest.txt`) dans votre répertoire de travail actuel. Vous pouvez personnaliser la sortie de deux façons :

- Utilisez `--output/-o <filename>` pour écrire dans un fichier spécifique.
- Utilisez `--output/-o -` pour écrire directement sur `STDOUT` (utile pour rediriger vers d'autres outils).

Consultez plus d'options et de détails d'utilisation avec :

```bash
gitingest --help
```

## 🐍 Utilisation comme paquet Python

```python
# Synchronous usage
from gitingest import ingest

summary, tree, content = ingest("path/to/directory")

# or from URL
summary, tree, content = ingest("https://github.com/coderamp-labs/gitingest")

# or from a specific subdirectory
summary, tree, content = ingest("https://github.com/coderamp-labs/gitingest/tree/main/src/gitingest/utils")
```

Pour les dépôts privés, vous pouvez passer un jeton :

```python
# Using token parameter
summary, tree, content = ingest("https://github.com/username/private-repo", token="github_pat_...")

# Or set it as an environment variable
import os
os.environ["GITHUB_TOKEN"] = "github_pat_..."
summary, tree, content = ingest("https://github.com/username/private-repo")

# Include repository submodules
summary, tree, content = ingest("https://github.com/username/repo-with-submodules", include_submodules=True)
```

Par défaut, cela n'écrit pas de fichier, mais vous pouvez l'activer avec l'argument `output`.

```python
# Asynchronous usage
from gitingest import ingest_async
import asyncio

result = asyncio.run(ingest_async("path/to/directory"))
```

### Utilisation dans un notebook Jupyter

```python
from gitingest import ingest_async

# Use await directly in Jupyter
summary, tree, content = await ingest_async("path/to/directory")

```

Cela vient du fait que les notebooks Jupyter sont asynchrones par défaut.

## 🐳 Auto-hébergement

### Avec Docker

1. Construisez l'image :

   ``` bash
   docker build -t gitingest .
   ```

2. Lancez le conteneur :

   ``` bash
   docker run -d --name gitingest -p 8000:8000 gitingest
   ```

L'application sera accessible à l'adresse `http://localhost:8000`.

Si vous l'hébergez sur un domaine, vous pouvez spécifier les noms d'hôtes autorisés via la variable d'environnement `ALLOWED_HOSTS`.

   ```bash
   # Default: "gitingest.com, *.gitingest.com, localhost, 127.0.0.1".
   ALLOWED_HOSTS="example.com, localhost, 127.0.0.1"
   ```

### Variables d'environnement

L'application peut être configurée à l'aide des variables d'environnement suivantes :

- **ALLOWED_HOSTS** : Liste séparée par des virgules des noms d'hôtes autorisés (par défaut : « gitingest.com, *.gitingest.com, localhost, 127.0.0.1 »)
- **GITINGEST_METRICS_ENABLED** : Active le serveur de métriques Prometheus (définir n'importe quelle valeur pour activer)
- **GITINGEST_METRICS_HOST** : Hôte pour le serveur de métriques (par défaut : « 127.0.0.1 »)
- **GITINGEST_METRICS_PORT** : Port pour le serveur de métriques (par défaut : « 9090 »)
- **GITINGEST_SENTRY_ENABLED** : Active le suivi d'erreurs Sentry (définir n'importe quelle valeur pour activer)
- **GITINGEST_SENTRY_DSN** : DSN Sentry (requis si Sentry est activé)
- **GITINGEST_SENTRY_TRACES_SAMPLE_RATE** : Taux d'échantillonnage pour les données de performance (par défaut : « 1.0 », plage : 0.0-1.0)
- **GITINGEST_SENTRY_PROFILE_SESSION_SAMPLE_RATE** : Taux d'échantillonnage pour les sessions de profilage (par défaut : « 1.0 », plage : 0.0-1.0)
- **GITINGEST_SENTRY_PROFILE_LIFECYCLE** : Mode de cycle de vie du profilage (par défaut : « trace »)
- **GITINGEST_SENTRY_SEND_DEFAULT_PII** : Envoyer les informations personnelles identifiables par défaut (par défaut : « true »)
- **S3_ALIAS_HOST** : URL publique/CDN pour accéder aux ressources S3 (par défaut : « 127.0.0.1:9000/gitingest-bucket »)
- **S3_DIRECTORY_PREFIX** : Préfixe optionnel pour les chemins de fichiers S3 (s'il est défini, préfixe tous les chemins S3 avec cette valeur)

### Avec Docker Compose

Le projet inclut un fichier `compose.yml` qui vous permet d'exécuter facilement l'application en environnement de développement comme de production.

#### Structure du fichier Compose

Le fichier `compose.yml` utilise les ancres YAML avec `&app-base` et `<<: *app-base` pour définir une configuration commune partagée entre les services :

```yaml
# Common base configuration for all services
x-app-base: &app-base
  build:
    context: .
    dockerfile: Dockerfile
  ports:
    - "${APP_WEB_BIND:-8000}:8000"  # Main application port
    - "${GITINGEST_METRICS_HOST:-127.0.0.1}:${GITINGEST_METRICS_PORT:-9090}:9090"  # Metrics port
  # ... other common configurations
```

#### Services

Le fichier définit trois services :

1. **app** : Configuration du service de production
   - Utilise le profil `prod`
   - Définit l'environnement Sentry sur « production »
   - Configuré pour un fonctionnement stable avec `restart: unless-stopped`

2. **app-dev** : Configuration du service de développement
   - Utilise le profil `dev`
   - Active le mode débogage
   - Monte le code source pour le développement en direct
   - Utilise le rechargement à chaud pour un développement plus rapide

3. **minio** : Stockage objet compatible S3 pour le développement
   - Utilise le profil `dev` (disponible uniquement en mode développement)
   - Fournit un stockage compatible S3 pour le développement local
   - Accessible via :
     - API : Port 9000 ([localhost:9000](http://localhost:9000))
     - Console Web : Port 9001 ([localhost:9001](http://localhost:9001))
   - Identifiants administrateur par défaut :
     - Nom d'utilisateur : `minioadmin`
     - Mot de passe : `minioadmin`
   - Configurable via les variables d'environnement :
     - `MINIO_ROOT_USER` : Nom d'utilisateur administrateur personnalisé (par défaut : minioadmin)
     - `MINIO_ROOT_PASSWORD` : Mot de passe administrateur personnalisé (par défaut : minioadmin)
   - Inclut un stockage persistant via un volume Docker
   - Crée automatiquement un bucket et des identifiants spécifiques à l'application :
     - Nom du bucket : `gitingest-bucket` (configurable via `S3_BUCKET_NAME`)
     - Clé d'accès : `gitingest` (configurable via `S3_ACCESS_KEY`)
     - Clé secrète : `gitingest123` (configurable via `S3_SECRET_KEY`)
   - Ces identifiants sont automatiquement transmis au service app-dev via les variables d'environnement :
     - `S3_ENDPOINT` : URL du serveur MinIO
     - `S3_ACCESS_KEY` : Clé d'accès pour le bucket S3
     - `S3_SECRET_KEY` : Clé secrète pour le bucket S3
     - `S3_BUCKET_NAME` : Nom du bucket S3
     - `S3_REGION` : Région du bucket S3 (par défaut : us-east-1)
     - `S3_ALIAS_HOST` : URL publique/CDN pour accéder aux ressources S3 (par défaut : « 127.0.0.1:9000/gitingest-bucket »)

#### Exemples d'utilisation

Pour exécuter l'application en mode développement :

```bash
docker compose --profile dev up
```

Pour exécuter l'application en mode production :

```bash
docker compose --profile prod up -d
```

Pour construire et exécuter l'application :

```bash
docker compose --profile prod build
docker compose --profile prod up -d
```

## 🤝 Contribuer

### Moyens non techniques de contribuer

- **Créer une Issue** : Si vous trouvez un bug ou avez une idée de nouvelle fonctionnalité, veuillez [créer une issue](https://github.com/coderamp-labs/gitingest/issues/new) sur GitHub. Cela nous aidera à suivre et prioriser votre demande.
- **Faites passer le mot** : Si vous aimez Gitingest, partagez-le avec vos amis, vos collègues et sur les réseaux sociaux. Cela nous aidera à faire grandir la communauté et à rendre Gitingest encore meilleur.
- **Utilisez Gitingest** : Les meilleurs retours viennent d'une utilisation réelle ! Si vous rencontrez des problèmes ou avez des idées d'amélioration, faites-le-nous savoir en [créant une issue](https://github.com/coderamp-labs/gitingest/issues/new) sur GitHub ou en nous contactant sur [Discord](https://discord.com/invite/zerRaGK9EC).

### Moyens techniques de contribuer

Gitingest vise à être accueillant pour les nouveaux contributeurs, avec une base de code simple en Python et HTML. Si vous avez besoin d'aide en travaillant sur le code, contactez-nous sur [Discord](https://discord.com/invite/zerRaGK9EC). Pour des instructions détaillées sur la création d'une pull request, consultez [CONTRIBUTING.md](./CONTRIBUTING.md).

## 🛠️ Stack technique

- [Tailwind CSS](https://tailwindcss.com) - Frontend
- [FastAPI](https://github.com/fastapi/fastapi) - Framework backend
- [Jinja2](https://jinja.palletsprojects.com) - Moteur de templates HTML
- [tiktoken](https://github.com/openai/tiktoken) - Estimation des tokens
- [posthog](https://github.com/PostHog/posthog) - Analytique avancée
- [Sentry](https://sentry.io) - Suivi des erreurs et surveillance des performances

### Vous cherchez un paquet JavaScript/FileSystemNode ?

Découvrez l'alternative NPM 📦 Repomix : <https://github.com/yamadashy/repomix>

## 🚀 Croissance du projet

[![Star History Chart](https://api.star-history.com/svg?repos=coderamp-labs/gitingest&type=Date)](https://star-history.com/#coderamp-labs/gitingest&Date)
