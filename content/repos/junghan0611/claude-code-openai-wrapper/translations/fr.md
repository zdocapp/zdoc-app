# Claude Code OpenAI API Wrapper

Un wrapper compatible avec l'API OpenAI pour Claude Code, vous permettant d'utiliser Claude Code avec n'importe quelle bibliothèque cliente OpenAI. **Désormais propulsé par le SDK officiel Claude Agent SDK v0.1.36** avec une authentification et des fonctionnalités améliorées.

---

## Branche ko : Intégration Doom Emacs + gptel

<!-- Keep these links. Translations will automatically update with the README. -->
[Deutsch](https://zdoc.app/de/junghan0611/claude-code-openai-wrapper) | 
[English](https://zdoc.app/en/junghan0611/claude-code-openai-wrapper) | 
[Español](https://zdoc.app/es/junghan0611/claude-code-openai-wrapper) | 
[français](https://zdoc.app/fr/junghan0611/claude-code-openai-wrapper) | 
[日本語](https://zdoc.app/ja/junghan0611/claude-code-openai-wrapper) | 
[한국어](https://zdoc.app/ko/junghan0611/claude-code-openai-wrapper) | 
[Português](https://zdoc.app/pt/junghan0611/claude-code-openai-wrapper) | 
[Русский](https://zdoc.app/ru/junghan0611/claude-code-openai-wrapper) | 
[中文](https://zdoc.app/zh/junghan0611/claude-code-openai-wrapper)

> **Cette section est spécifique au fork de la branche `ko`. Pour les fonctionnalités amont, voir ci-dessous.**

Ce fork est optimisé pour les utilisateurs de **Doom Emacs + gptel** qui souhaitent utiliser l'abonnement forfaitaire de Claude Code via une API compatible OpenAI.

### Démarrage rapide (utilisateurs de gptel)

```bash
# Clone ko branch
git clone -b ko https://github.com/junghan0611/claude-code-openai-wrapper
cd claude-code-openai-wrapper

# Start with Nix (recommended)
nix develop
./run.sh

# Or with Poetry
poetry install && ./run.sh
```

### Configuration gptel (Emacs)

```elisp
(setq gptel-claude-code-backend
      (gptel-make-openai "Claude-Code"
        :host "localhost:8000"
        :endpoint "/v1/chat/completions"
        :protocol "http"
        :stream t
        :key "not-needed"
        :models '((claude-sonnet-4-6
                   :description "Fast + intelligent, best value"
                   :capabilities (tool-use))
                  (claude-opus-4-6
                   :description "Most intelligent model"
                   :capabilities (tool-use))
                  (claude-sonnet-4-5-20250929
                   :description "Sonnet 4.5 legacy"
                   :capabilities (tool-use)))))

;; Enable Claude Code tools (Read, Write, Bash, WebSearch, etc.)
(advice-add 'gptel--request-data :around #'gptel--claude-code-add-enable-tools)
```

### Optimisation des performances (exclusive à la branche ko)

Deux variables d'environnement offrent une **réponse ~57 % plus rapide** (10 s → 4,3 s) :

| Variable | Par défaut | Effet |
|----------|---------|--------|
| `CLAUDE_INDEPENDENT_MODE` | `true` | Désactive MCP/plugins (-31 %) |
| `CLAUDE_MINIMAL_TOOLS` | `true` | Utilise uniquement 8 outils principaux (-39 %) |

**Outils principaux conservés :** Bash, Glob, Grep, Read, Edit, Write, WebFetch, WebSearch

### Fonctionnalités de la branche ko

- **Prise en charge de NixOS** via `flake.nix`
- **Optimisations des performances** (Independent Mode, Minimal Tools)
- **Bannière de démarrage épurée** avec affichage du mode
- **Suivi des tickets bd (beads)** pour le développement

### Fichiers associés

- Configuration gptel : `~/sync/emacs/doomemacs-config/lisp/ai-gptel.el`
- Exécuteur Docker : `~/sync/emacs/doomemacs-config/docker/claude-wrapper/run.sh`
- Architecture : `docs/ARCHITECTURE_ANALYSIS.md`
- Journal des modifications : `CHANGELOG.md`

---

## Version

**Version actuelle :** 2.2.0
- **Page d'accueil interactive :** Explorateur d'API à l'URL racine avec tests d'endpoints en direct
- **Anthropic Messages API :** Endpoint natif `/v1/messages` en plus du format OpenAI
- **Sélection explicite de l'authentification :** Nouvelle variable d'environnement `CLAUDE_AUTH_METHOD` pour contrôler l'authentification
- **Correctif d'exécution des outils :** `enable_tools: true` active désormais correctement les outils Claude Code

**Mise à niveau depuis la v1.x ?**
1. Récupérez le dernier code : `git pull origin main`
2. Mettez à jour les dépendances : `poetry install`
3. Redémarrez le serveur — c'est tout !

**Ressources de migration :**
- [MIGRATION_STATUS.md](./MIGRATION_STATUS.md) - État détaillé de la migration v2.0.0
- [UPGRADE_PLAN.md](./UPGRADE_PLAN.md) - Stratégie complète de migration et détails techniques

## Statut

🎉 **Prêt pour la production** - Toutes les fonctionnalités principales fonctionnent et sont testées :
- ✅ Endpoint de complétion de chat avec le **SDK officiel Claude Agent SDK v0.1.36**
- ✅ **Anthropic Messages API** (`/v1/messages`) pour une compatibilité native
- ✅ Réponses en streaming et sans streaming
- ✅ Compatibilité totale avec le SDK OpenAI
- ✅ **Page d'accueil interactive** avec explorateur d'API
- ✅ **Authentification multi-fournisseurs** (clé API, Bedrock, Vertex AI, authentification CLI)
- ✅ **Prise en charge du prompt système** via les options du SDK
- ✅ Sélection de modèle avec validation
- ✅ **Rapide par défaut** - Outils désactivés pour la compatibilité OpenAI (5 à 10x plus rapide)
- ✅ Utilisation optionnelle des outils (Read, Write, Bash, etc.) lorsqu'elle est activée explicitement
- ✅ **Suivi en temps réel des coûts et des jetons** depuis le SDK
- ✅ **Continuité de session** avec historique de conversation entre les requêtes
- ✅ **Endpoints de gestion des sessions** pour un contrôle complet des sessions
- ✅ Endpoints de santé, de statut d'authentification et de modèles
- ✅ **Mode développement** avec rechargement automatique

## Fonctionnalités

### 🔥 **Compatibilité API principale**
- Endpoint `/v1/chat/completions` compatible OpenAI
- Endpoint `/v1/messages` compatible Anthropic
- Prise en charge des réponses en streaming et sans streaming
- Compatible avec le SDK Python OpenAI et toutes les bibliothèques clientes OpenAI
- Validation et sélection automatiques des modèles

### 🛠 **Intégration du SDK Claude Agent**
- **Intégration officielle de Claude Agent SDK** (v0.1.18) 🆕
- **Suivi des coûts en temps réel** - coûts réels issus des métadonnées du SDK
- **Comptage précis des jetons** - jetons d'entrée/sortie issus du SDK
- **Gestion des sessions** - identifiants de session appropriés et continuité
- **Gestion améliorée des erreurs** avec diagnostics d'authentification détaillés
- **Fonctionnalités modernes du SDK** - Dernières capacités et améliorations

### 🔐 **Authentification multi-fournisseurs**
- **Détection automatique** de la méthode d'authentification
- **Claude CLI auth** - fonctionne avec la configuration `claude auth` existante
- **Clé API directe** - variable d'environnement `ANTHROPIC_API_KEY`
- **AWS Bedrock** - authentification d'entreprise avec identifiants AWS
- **Google Vertex AI** - prise en charge de l'authentification GCP

### ⚡ **Fonctionnalités avancées**
- **Prise en charge du prompt système** via les options du SDK
- **Utilisation optionnelle des outils** - Activez les outils Claude Code (Read, Write, Bash, etc.) selon les besoins
- **Mode rapide par défaut** - Outils désactivés par défaut pour la compatibilité avec l'API OpenAI
- **Mode développement** avec rechargement automatique (`uvicorn --reload`)
- **Protection interactive par clé API** - Sécurité optionnelle avec jetons générés automatiquement
- **Journalisation complète** et capacités de débogage

### 🌐 **Page d'accueil interactive**
- **Explorateur d'API** à l'URL racine (`http://localhost:8000/`)
- **Tests d'endpoints en direct** - Des accordéons dépliables récupèrent des données en temps réel
- **Bascule de thème clair/sombre** - Enregistre la préférence dans localStorage
- **Copier dans le presse-papiers** - Copie en un clic pour les commandes de démarrage rapide
- **Badge de version** et lien GitHub

## Démarrage rapide

Démarrez en moins de 2 minutes :

```bash
# 1. Clone and setup the wrapper
git clone https://github.com/RichardAtCT/claude-code-openai-wrapper
cd claude-code-openai-wrapper
poetry install  # Installs SDK with bundled Claude Code CLI

# 2. Authenticate (choose one method)
export ANTHROPIC_API_KEY=your-api-key  # Recommended
# OR use CLI auth: claude auth login

# 3. Start the server
poetry run uvicorn src.main:app --reload --port 8000

# 4. Test it works
poetry run python test_endpoints.py
```

🎉 **C'est tout !** Votre API Claude Code compatible OpenAI fonctionne sur `http://localhost:8000`

## Prérequis

1. **Python 3.10+** : Requis pour le serveur (prend en charge Python 3.10, 3.11, 3.12, 3.13)

2. **Poetry** : Pour la gestion des dépendances
   ```bash
   # Install Poetry (if not already installed)
   curl -sSL https://install.python-poetry.org | python3 -
   ```

3. **Authentification** : Choisissez une méthode :
   - **Option A** : Définir une variable d'environnement (recommandé)
     ```bash
     export ANTHROPIC_API_KEY=your-api-key
     ```
   - **Option B** : S'authentifier via la CLI
     ```bash
     claude auth login
     ```
   - **Option C** : Utiliser AWS Bedrock ou Google Vertex AI (voir la section Configuration)

> **Remarque :** La CLI Claude Code est incluse dans le SDK (v0.1.36+). Aucune installation séparée de Node.js ou npm n'est requise !

## Installation

1. Clonez le dépôt :
   ```bash
   git clone https://github.com/RichardAtCT/claude-code-openai-wrapper
   cd claude-code-openai-wrapper
   ```

2. Installez les dépendances avec Poetry :
   ```bash
   poetry install
   ```

   Cela créera un environnement virtuel et installera toutes les dépendances.

3. Configurez l'environnement :
   ```bash
   cp .env.example .env
   # Edit .env with your preferences
   ```

## Configuration

Modifiez le fichier `.env` :

```env
# Claude CLI path (usually just "claude")
CLAUDE_CLI_PATH=claude

# Explicit authentication method (optional)
# Options: cli, api_key, bedrock, vertex
# If not set, auto-detects based on available credentials
# CLAUDE_AUTH_METHOD=cli

# Optional API key for client authentication
# If not set, server will prompt for interactive API key protection on startup
# API_KEY=your-optional-api-key

# Server port
PORT=8000

# Timeout in milliseconds
MAX_TIMEOUT=600000

# CORS origins
CORS_ORIGINS=["*"]

# Working directory for Claude Code (optional)
# If not set, uses an isolated temporary directory for security
# CLAUDE_CWD=/path/to/your/workspace
```

### 📁 **Configuration du répertoire de travail**

Par défaut, Claude Code s'exécute dans un **répertoire temporaire isolé** afin d'éviter qu'il n'accède au code source du wrapper. Cela renforce la sécurité en garantissant que Claude Code n'ait accès qu'à l'espace de travail souhaité.

**Options de configuration :**

1. **Par défaut (Recommandé)** : Crée automatiquement un espace de travail temporaire isolé
   ```bash
   # No configuration needed - secure by default
   poetry run python main.py
   ```

2. **Répertoire personnalisé** : Définissez un répertoire de travail spécifique
   ```bash
   export CLAUDE_CWD=/path/to/your/project
   poetry run python main.py
   ```

3. **Via le fichier .env** : Ajoutez à votre fichier `.env`
   ```env
   CLAUDE_CWD=/home/user/my-workspace
   ```

**Notes importantes :**
- Le répertoire temporaire est automatiquement nettoyé à l'arrêt du serveur
- Cela évite que Claude Code ne modifie accidentellement son propre code wrapper
- Compatible multiplateforme (Windows, macOS, Linux)

### 🔐 **Configuration de la sécurité de l'API**

Le serveur prend en charge la **protection interactive par clé API** pour un accès distant sécurisé :

1. **Aucune clé API définie** : Le serveur demande « Enable API key protection? (y/N) » au démarrage
   - Choisissez **No** (par défaut) : Le serveur fonctionne sans authentification
   - Choisissez **Yes** : Le serveur génère et affiche une clé API sécurisée

2. **Clé API d'environnement définie** : Utilise la variable `API_KEY` configurée sans invite

```bash
# Example: Interactive protection enabled
poetry run python main.py

# Output:
# ============================================================
# 🔐 API Endpoint Security Configuration
# ============================================================
# Would you like to protect your API endpoint with an API key?
# This adds a security layer when accessing your server remotely.
# 
# Enable API key protection? (y/N): y
# 
# 🔑 API Key Generated!
# ============================================================
# API Key: Xf8k2mN9-vLp3qR5_zA7bW1cE4dY6sT0uI
# ============================================================
# 📋 IMPORTANT: Save this key - you'll need it for API calls!
#    Example usage:
#    curl -H "Authorization: Bearer Xf8k2mN9-vLp3qR5_zA7bW1cE4dY6sT0uI" \
#         http://localhost:8000/v1/models
# ============================================================
```

**Idéal pour :**
- 🏠 **Développement local** - Aucune authentification nécessaire
- 🌐 **Accès distant** - Sécurisé avec des jetons générés
- 🔒 **VPN/Tailscale** - Ajoute une couche de sécurité pour les endpoints distants

### 🛡️ **Limitation de débit (Rate Limiting)**

La limitation de débit intégrée protège contre les abus et garantit une utilisation équitable :

- **Chat Completions** (`/v1/chat/completions`) : 10 requêtes/minute
- **Requêtes de débogage** (`/v1/debug/request`) : 2 requêtes/minute
- **Statut d'authentification** (`/v1/auth/status`) : 10 requêtes/minute
- **Vérification de santé** (`/health`) : 30 requêtes/minute

Les limites de débit sont appliquées par adresse IP à l'aide d'un algorithme à fenêtre fixe. En cas de dépassement, l'API renvoie HTTP 429 avec une réponse d'erreur structurée :

```json
{
  "error": {
    "message": "Rate limit exceeded. Try again in 60 seconds.",
    "type": "rate_limit_exceeded",
    "code": "too_many_requests",
    "retry_after": 60
  }
}
```

Configurez la limitation de débit via les variables d'environnement :

```bash
RATE_LIMIT_ENABLED=true
RATE_LIMIT_CHAT_PER_MINUTE=10
RATE_LIMIT_DEBUG_PER_MINUTE=2
RATE_LIMIT_AUTH_PER_MINUTE=10
RATE_LIMIT_HEALTH_PER_MINUTE=30
```

## Démarrer le serveur

1. Vérifiez que Claude Code est installé et fonctionne :
   ```bash
   claude --version
   claude --print --model claude-haiku-4-5-20251001 "Hello"  # Test with fastest model
   ```

2. Démarrez le serveur :

   **Mode développement (recommandé - rechargement automatique lors des modifications) :**
   ```bash
   poetry run uvicorn src.main:app --reload --port 8000
   ```

   **Mode production :**
   ```bash
   poetry run python main.py
   ```

   **Options de port pour le mode production :**
   - Par défaut : Utilise le port 8000 (ou `PORT` depuis `.env`)
   - Si le port est utilisé, recherche automatiquement le prochain port disponible
   - Spécifier un port personnalisé : `poetry run python main.py 9000`
   - Définir dans l'environnement : `PORT=9000 poetry run python main.py`

## Docker

Construisez et exécutez le wrapper dans un conteneur Docker.

### Construction

```bash
docker build -t claude-wrapper:latest .
```

### Exécution

**Production :**
```bash
docker run -d -p 8000:8000 \
  -v ~/.claude:/root/.claude \
  --name claude-wrapper \
  claude-wrapper:latest
```

**Avec espace de travail personnalisé :**
```bash
docker run -d -p 8000:8000 \
  -v ~/.claude:/root/.claude \
  -v /path/to/project:/workspace \
  -e CLAUDE_CWD=/workspace \
  claude-wrapper:latest
```

**Développement (rechargement à chaud) :**
```bash
docker run -d -p 8000:8000 \
  -v ~/.claude:/root/.claude \
  -v $(pwd):/app \
  claude-wrapper:latest \
  poetry run uvicorn src.main:app --host 0.0.0.0 --port 8000 --reload
```

### Docker Compose

```yaml
version: '3.8'
services:
  claude-wrapper:
    build: .
    ports:
      - "8000:8000"
    volumes:
      - ~/.claude:/root/.claude
    environment:
      - PORT=8000
      - MAX_TIMEOUT=600
    restart: unless-stopped
```

Démarrer : `docker-compose up -d` | Arrêter : `docker-compose down`

### Variables d'environnement

| Variable | Description | Par défaut |
|----------|-------------|---------|
| `PORT` | Port du serveur | `8000` |
| `MAX_TIMEOUT` | Délai d'expiration des requêtes (secondes) | `300` |
| `CLAUDE_CWD` | Répertoire de travail | temp dir |
| `CLAUDE_AUTH_METHOD` | Méthode d'authentification : `cli`, `api_key`, `bedrock`, `vertex` | auto-detect |
| `ANTHROPIC_API_KEY` | Clé API directe | - |
| `API_KEYS` | Clés API clientes séparées par des virgules | - |

### Gestion

```bash
docker logs -f claude-wrapper        # View logs
docker stop claude-wrapper           # Stop
docker start claude-wrapper          # Start
docker rm claude-wrapper             # Remove
```

### Test

```bash
curl http://localhost:8000/health
curl http://localhost:8000/v1/models
```

## Exemples d'utilisation

### Avec curl

```bash
# Basic chat completion (no auth)
curl -X POST http://localhost:8000/v1/chat/completions \
  -H "Content-Type: application/json" \
  -d '{
    "model": "claude-sonnet-4-5-20250929",
    "messages": [
      {"role": "user", "content": "What is 2 + 2?"}
    ]
  }'

# With API key protection (when enabled)
curl -X POST http://localhost:8000/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer your-generated-api-key" \
  -d '{
    "model": "claude-sonnet-4-5-20250929",
    "messages": [
      {"role": "user", "content": "Write a Python hello world script"}
    ],
    "stream": true
  }'
```

### Avec OpenAI Python SDK

```python
from openai import OpenAI

# Configure client (automatically detects auth requirements)
client = OpenAI(
    base_url="http://localhost:8000/v1",
    api_key="your-api-key-if-required"  # Only needed if protection enabled
)

# Alternative: Let examples auto-detect authentication
# The wrapper's example files automatically check server auth status

# Basic chat completion
response = client.chat.completions.create(
    model="claude-sonnet-4-5-20250929",
    messages=[
        {"role": "system", "content": "You are a helpful assistant."},
        {"role": "user", "content": "What files are in the current directory?"}
    ]
)

print(response.choices[0].message.content)
# Output: Fast response without tool usage (default behaviour)

# Enable tools when you need them (e.g., to read files)
response = client.chat.completions.create(
    model="claude-sonnet-4-5-20250929",
    messages=[
        {"role": "user", "content": "What files are in the current directory?"}
    ],
    extra_body={"enable_tools": True}  # Enable tools for file access
)
print(response.choices[0].message.content)
# Output: Claude will actually read your directory and list the files!

# Check real costs and tokens
print(f"Cost: ${response.usage.total_tokens * 0.000003:.6f}")  # Real cost tracking
print(f"Tokens: {response.usage.total_tokens} ({response.usage.prompt_tokens} + {response.usage.completion_tokens})")

# Streaming
stream = client.chat.completions.create(
    model="claude-sonnet-4-5-20250929",
    messages=[
        {"role": "user", "content": "Explain quantum computing"}
    ],
    stream=True
)

for chunk in stream:
    if chunk.choices[0].delta.content:
        print(chunk.choices[0].delta.content, end="")
```

## Modèles pris en charge

Tous les modèles Claude jusqu'à février 2026 sont pris en charge :

### Claude 4.6 (Dernier - février 2026)
- **`claude-sonnet-4-6`** ⭐ Meilleur rapport qualité-prix - Rapide + intelligent, recherche agentique, 3 $/15 $ par million de jetons
- **`claude-opus-4-6`** 🎯 Le plus intelligent - Contexte 200K/1M, sortie 128K, réflexion adaptative

### Famille Claude 4.5 (Automne 2025)
- **`claude-sonnet-4-5-20250929`** - Modèle solide pour le code, rapide
- **`claude-haiku-4-5-20251001`** ⚡ Le plus rapide - Intelligence proche de la frontière au coût le plus bas

### Modèles hérités
- `claude-opus-4-5-20251101` - Opus 4.5 (nov. 2025)
- `claude-opus-4-1-20250805` - Opus 4.1
- `claude-opus-4-20250514` / `claude-sonnet-4-20250514` - Famille 4.0 d'origine

**Remarque :** Le paramètre `model` est transmis à Claude Code via la sélection de modèle du SDK.

## Continuité de session 🆕

Le wrapper prend désormais en charge la **continuité de session**, vous permettant de conserver le contexte de conversation sur plusieurs requêtes. C'est une fonctionnalité puissante qui va au-delà de l'API OpenAI standard.

### Fonctionnement

- **Mode sans état** (par défaut) : Chaque requête est indépendante, tout comme l'API OpenAI standard
- **Mode session** : Incluez un `session_id` pour conserver l'historique de conversation entre les requêtes

### Utiliser les sessions avec OpenAI SDK

```python
import openai

client = openai.OpenAI(
    base_url="http://localhost:8000/v1",
    api_key="not-needed"
)

# Start a conversation with session continuity
response1 = client.chat.completions.create(
    model="claude-sonnet-4-5-20250929",
    messages=[
        {"role": "user", "content": "Hello! My name is Alice and I'm learning Python."}
    ],
    extra_body={"session_id": "my-learning-session"}
)

# Continue the conversation - Claude remembers the context
response2 = client.chat.completions.create(
    model="claude-sonnet-4-5-20250929",
    messages=[
        {"role": "user", "content": "What's my name and what am I learning?"}
    ],
    extra_body={"session_id": "my-learning-session"}  # Same session ID
)
# Claude will remember: "Your name is Alice and you're learning Python."
```

### Utiliser les sessions avec curl

```bash
# First message (add -H "Authorization: Bearer your-key" if auth enabled)
curl -X POST http://localhost:8000/v1/chat/completions \
  -H "Content-Type: application/json" \
  -d '{
    "model": "claude-sonnet-4-5-20250929",
    "messages": [{"role": "user", "content": "My favourite color is blue."}],
    "session_id": "my-session"
  }'

# Follow-up message - context is maintained
curl -X POST http://localhost:8000/v1/chat/completions \
  -H "Content-Type: application/json" \
  -d '{
    "model": "claude-sonnet-4-5-20250929",
    "messages": [{"role": "user", "content": "What's my favourite color?"}],
    "session_id": "my-session"
  }'
```

### Gestion des sessions

Le wrapper fournit des endpoints pour gérer les sessions actives :

- `GET /v1/sessions` - Lister toutes les sessions actives
- `GET /v1/sessions/{session_id}` - Obtenir les détails d'une session
- `DELETE /v1/sessions/{session_id}` - Supprimer une session
- `GET /v1/sessions/stats` - Obtenir les statistiques des sessions

```bash
# List active sessions
curl http://localhost:8000/v1/sessions

# Get session details
curl http://localhost:8000/v1/sessions/my-session

# Delete a session
curl -X DELETE http://localhost:8000/v1/sessions/my-session
```

### Fonctionnalités des sessions

- **Expiration automatique** : Les sessions expirent après 1 heure d'inactivité
- **Prise en charge du streaming** : La continuité de session fonctionne pour les requêtes en streaming et sans streaming
- **Persistance en mémoire** : L'historique complet des conversations est conservé pendant la session
- **Stockage efficace** : Seules les sessions actives sont conservées en mémoire

### Exemples

Consultez `examples/session_continuity.py` pour des exemples Python complets et `examples/session_curl_example.sh` pour des exemples curl.

## Endpoints de l'API

### Endpoints principaux
- `GET /` - Page d'accueil interactive avec explorateur d'API
- `POST /v1/chat/completions` - Complétions de chat compatibles OpenAI (prend en charge `session_id`)
- `POST /v1/messages` - Endpoint de messages compatible Anthropic
- `GET /v1/models` - Lister les modèles disponibles
- `GET /v1/auth/status` - Vérifier le statut d'authentification et la configuration
- `GET /version` - Obtenir la version de l'API
- `GET /health` - Endpoint de vérification de santé

### Endpoints de gestion des sessions 🆕
- `GET /v1/sessions` - Lister toutes les sessions actives
- `GET /v1/sessions/{session_id}` - Obtenir des informations détaillées sur une session
- `DELETE /v1/sessions/{session_id}` - Supprimer une session spécifique
- `GET /v1/sessions/stats` - Obtenir les statistiques du gestionnaire de sessions

## Limitations et feuille de route

### 🚫 **Limitations actuelles**
- **Les images dans les messages** sont converties en espaces réservés textuels
- **Function calling** non pris en charge (les outils fonctionnent automatiquement selon les prompts)
- **Paramètres OpenAI** non encore mappés : `temperature`, `top_p`, `max_tokens`, `logit_bias`, `presence_penalty`, `frequency_penalty`
- **Réponses multiples** (`n > 1`) non prises en charge

### 🛣 **Améliorations prévues** 
- [ ] **Configuration des outils** - endpoints pour les outils autorisés/interdits  
- [ ] **Mappage des paramètres OpenAI** - prise en charge de `temperature`, `top_p`, `max_tokens`
- [ ] **Streaming amélioré** - meilleure gestion des fragments
- [ ] **Intégration MCP** - prise en charge des serveurs Model Context Protocol

### ✅ **Améliorations récentes (v2.2.0)**
- **Page d'accueil interactive** : Explorateur d'API avec tests d'endpoints en direct
- **Anthropic Messages API** : Endpoint natif `/v1/messages`
- **Sélection explicite de l'authentification** : Variable d'environnement `CLAUDE_AUTH_METHOD`
- **Correctif d'exécution des outils** : `enable_tools: true` fonctionne désormais correctement

### ✅ **Fonctionnalités v2.0.0 - v2.1.0**
- Claude Agent SDK v0.1.36 avec CLI intégrée
- Authentification multi-fournisseurs (CLI, clé API, Bedrock, Vertex AI)
- Continuité et gestion des sessions
- Suivi en temps réel des coûts et des jetons
- Prise en charge du prompt système

## Dépannage

1. **Claude CLI introuvable** :
   ```bash
   # Check Claude is in PATH
   which claude
   # Update CLAUDE_CLI_PATH in .env if needed
   ```

2. **Erreurs d'authentification** :
   ```bash
   # Test authentication with fastest model
   claude --print --model claude-haiku-4-5-20251001 "Hello"
   # If this fails, re-authenticate if needed
   ```

3. **Erreurs de délai d'expiration** :
   - Augmentez `MAX_TIMEOUT` dans `.env`
   - Remarque : Claude Code peut prendre du temps pour les requêtes complexes

## Tests

### 🧪 **Suite de tests rapide**
Testez tous les endpoints avec un script simple :
```bash
# Make sure server is running first
poetry run python test_endpoints.py
```

### 📝 **Suite de tests de base**
Exécutez la suite de tests complète :
```bash
# Make sure server is running first  
poetry run python test_basic.py

# With API key protection enabled, set TEST_API_KEY:
TEST_API_KEY=your-generated-key poetry run python test_basic.py
```

La suite de tests détecte automatiquement si la protection par clé API est activée et fournit des indications utiles pour fournir l'authentification nécessaire.

### 🔍 **Test d'authentification**
Vérifiez le statut d'authentification :
```bash
curl http://localhost:8000/v1/auth/status | python -m json.tool
```

### ⚙️ **Outils de développement**
```bash
# Install development dependencies
poetry install --with dev

# Format code
poetry run black .

# Run full tests (when implemented)
poetry run pytest tests/
```

### ✅ **Résultats attendus**
Tous les tests doivent afficher :
- **4/4 tests d'endpoints réussis**
- **4/4 tests de base réussis** 
- **Méthode d'authentification détectée** (claude_cli, anthropic, bedrock ou vertex)
- **Suivi réel des coûts** (par ex. 0,001–0,005 $ par appel de test)
- **Comptages précis de jetons** depuis les métadonnées du SDK

## Conformité aux conditions d'utilisation

Ce wrapper est conçu pour être conforme aux [Conditions d'utilisation d'Anthropic](https://www.anthropic.com/legal).

### Exigences pour les utilisateurs

> **Important :** Vous devez disposer de votre propre abonnement Claude valide ou d'un accès API pour utiliser ce wrapper.

- **Abonnement Claude Pro ou Max** - Pour l'authentification CLI (`claude auth login`)
- **Clé API Anthropic** - Disponible sur [platform.claude.com](https://platform.claude.com)
- **AWS Bedrock ou Google Vertex AI** - Pour l'authentification cloud d'entreprise

Ce wrapper ne fournit pas d'accès à Claude : il offre une interface compatible OpenAI pour les services Claude auxquels vous avez déjà accès.

### Fonctionnement de ce wrapper

- **Utilise le SDK officiel Claude Agent SDK** - Le même SDK qu'Anthropic met à disposition des développeurs
- **Chaque utilisateur s'authentifie individuellement** - Aucun partage ni mise en commun d'identifiants
- **Traduction de format uniquement** - Convertit les requêtes au format OpenAI en appels au SDK Claude
- **Aucune revente** - Les utilisateurs accèdent à Claude via leurs propres abonnements/clés API

### Usage personnel vs commercial

| Cas d'usage | Authentification recommandée | Notes |
|----------|---------------------------|-------|
| Projets personnels | Auth CLI (Pro/Max) ou clé API | Acceptable à échelle modérée |
| Entreprise/Commercial | Clé API, Bedrock ou Vertex AI | Utilisez [platform.claude.com](https://platform.claude.com) |
| Applications à grande échelle | Bedrock ou Vertex AI | Authentification d'entreprise recommandée |

**Remarque sur les offres grand public :** Les abonnements Claude Pro et Max sont principalement conçus pour une utilisation individuelle et interactive. Leur utilisation via des wrappers ou des implémentations automatisées est acceptable pour des projets personnels à échelle modérée. Pour un usage professionnel ou des applications à forte croissance, les offres commerciales de l'API Anthropic sur [platform.claude.com](https://platform.claude.com) sont plus adaptées.

### Méthodes d'authentification

| Méthode | Conditions | Conformité |
|--------|-------|------------|
| `ANTHROPIC_API_KEY` | Commercial Terms | Explicitement autorisé pour l'accès programmatique |
| AWS Bedrock | Commercial Terms | Explicitement autorisé pour l'accès programmatique |
| Google Vertex AI | Commercial Terms | Explicitement autorisé pour l'accès programmatique |
| CLI Auth (Pro/Max) | Consumer Terms | Utilise le SDK officiel avec les méthodes d'authentification officielles |

### Remarque sur l'authentification CLI

L'utilisation de l'authentification CLI (`claude auth login`) avec ce wrapper est fonctionnellement équivalente à l'utilisation directe de Claude Code : les deux utilisent le Claude Agent SDK avec votre abonnement personnel. Anthropic fournit le SDK avec prise en charge de l'authentification CLI, et ce wrapper propose simplement un format d'interface alternatif.

### Ce que ce wrapper NE fait PAS

- Ne partage ni ne regroupe les identifiants entre utilisateurs
- N'inclut ni n'expose aucune clé API ni aucun identifiant
- Ne revend pas l'accès à l'API
- N'entraîne pas de modèles d'IA concurrents
- Ne collecte ni ne moissonne de données
- Ne contourne ni l'authentification ni les limites de débit

### Responsabilités de l'utilisateur

En utilisant ce wrapper, vous acceptez de :
- Respecter les [Conditions d'utilisation d'Anthropic](https://www.anthropic.com/legal/consumer-terms)
- Respecter la [Politique d'utilisation d'Anthropic](https://www.anthropic.com/legal/aup)
- Utiliser votre propre abonnement Claude valide ou accès API
- Ne pas partager vos identifiants avec des tiers
- Utiliser un accès API commercial pour les applications d'entreprise

### Avertissement

Il s'agit d'un projet open source indépendant, non affilié à Anthropic et non approuvé par Anthropic. Les utilisateurs sont responsables de s'assurer que leur utilisation respecte les conditions d'Anthropic. Anthropic se réserve le droit de modifier ses Conditions d'utilisation à tout moment.

En cas de doute, utilisez l'authentification `ANTHROPIC_API_KEY`, explicitement autorisée pour l'accès programmatique dans le cadre des Commercial Terms.

Pour les conditions officielles d'Anthropic, consultez :
- [Politique d'utilisation (Usage Policy)](https://www.anthropic.com/legal/aup)
- [Conditions grand public (Consumer Terms)](https://www.anthropic.com/legal/consumer-terms)
- [Conditions commerciales (Commercial Terms)](https://www.anthropic.com/legal/commercial-terms)

## Licence

Licence MIT

## Contribuer

Les contributions sont les bienvenues ! Veuillez ouvrir une issue ou soumettre une pull request.
