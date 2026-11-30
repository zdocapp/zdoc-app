[中文](https://zdoc.app/zh/jae-jae/searxng-mul-mcp) |
[Deutsch](https://zdoc.app/de/jae-jae/searxng-mul-mcp) |
[English](https://zdoc.app/en/jae-jae/searxng-mul-mcp) |
[Español](https://zdoc.app/es/jae-jae/searxng-mul-mcp) |
[français](https://zdoc.app/fr/jae-jae/searxng-mul-mcp) |
[日本語](https://zdoc.app/ja/jae-jae/searxng-mul-mcp) |
[한국어](https://zdoc.app/ko/jae-jae/searxng-mul-mcp) |
[Português](https://zdoc.app/pt/jae-jae/searxng-mul-mcp) |
[Русский](https://zdoc.app/ru/jae-jae/searxng-mul-mcp)

# SearXNG Mul MCP

Un serveur Model Context Protocol (MCP) pour l'intégration du métamoteur de recherche SearXNG, prenant en charge la recherche parallèle multi-requêtes avec les protocoles de transport stdio et HTTP.

> 🌟 **Recommandé** : [OllaMan](https://ollaman.com/) - Puissant gestionnaire de modèles d'IA Ollama.

## Fonctionnalités

- ✅ **Recherche parallèle multi-requêtes** : Exécutez plusieurs requêtes de recherche simultanément pour une efficacité accrue
- ✅ **Double prise en charge du transport** : Compatible avec les protocoles de transport MCP stdio et HTTP
- ✅ **Intégration de l'API SearXNG** : Intégration directe avec l'API REST SearXNG sans automatisation de navigateur
- ✅ **Authentification basique** : Prise en charge des serveurs SearXNG protégés par Basic Auth
- ✅ **Déploiement Docker** : Conteneurisation complète avec Docker et Docker Compose
- ✅ **Configuration par environnement** : Gestion flexible de la configuration via les variables d'environnement

## Démarrage rapide

### Utilisation avec NPM

#### Mode Stdio (par défaut)

```bash
SEARXNG_URL=https://your.searxng.com npx -y searxng-mul-mcp
```

#### Mode HTTP

```bash
SEARXNG_URL=https://your.searxng.com npx -y searxng-mul-mcp --transport=http --host=0.0.0.0 --port=3000
```

### Variables d'environnement

```bash
# Required: SearXNG server URL
SEARXNG_URL=https://your.searxng.com

# Optional: Basic Auth credentials
USERNAME=your_username
PASSWORD=your_password

# Optional: Transport configuration (can also use CLI flags)
TRANSPORT=stdio|http
HOST=0.0.0.0        # HTTP mode only
PORT=3000           # HTTP mode only

# Optional: Debug mode
DEBUG=false
```

## Configuration

### Configuration de Claude Desktop

Ajoutez la configuration suivante à votre fichier Claude Desktop `claude_desktop_config.json` :

mode stdio :

```json
{
  "mcpServers": {
    "searxng-mul-mcp": {
      "command": "npx",
      "args": ["-y", "searxng-mul-mcp"],
      "env": {
        "SEARXNG_URL": "https://your.searxng.com",
        "USERNAME": "your_username",
        "PASSWORD": "your_password"
      }
    }
  }
}
```

### Configuration du serveur SearXNG

Ce serveur MCP nécessite l'accès à une instance SearXNG. Vous pouvez :

1. Utiliser une instance SearXNG publique (comme `https://your.searxng.com`)
2. Déployer votre propre serveur SearXNG
3. Utiliser une instance SearXNG privée avec Basic Auth

### Authentification basique

Si votre serveur SearXNG nécessite Basic Auth :

```bash
export USERNAME=your_username
export PASSWORD=your_password
```

### Protocoles de transport

#### Transport Stdio

- Mode par défaut pour l'intégration de clients MCP
- Utilise l'entrée/sortie standard pour la communication
- Adapté aux connexions directes de clients MCP

#### Transport HTTP

- Fournit une interface JSON-RPC StreamableHTTP (version de protocole 2025-03-26)
- Inclut un point de terminaison de vérification de santé sur `/health`
- Point de terminaison MCP sur `/mcp` pour la communication client
- Prend en charge la gestion des sessions avec nettoyage automatique
- Prise en charge complète de CORS pour les requêtes cross-origin
- Adapté aux intégrations web et aux clients MCP modernes

## Installation

### Depuis les sources

```bash
git clone <repository-url>
cd searxng-mul-mcp
npm install
npm run build
npm start
```

### Déploiement Docker

Créez un fichier `docker-compose.yml` :

```yaml
services:
  searxng-mul-mcp:
    image: ghcr.io/jae-jae/searxng-mul-mcp:latest
    environment:
      - SEARXNG_URL=https://your.searxng.com
      # Optional: Basic Auth
      # - USERNAME=your_username
      # - PASSWORD=your_password
    ports:
      - "3000:3000"
```

Lancez avec :

```bash
docker-compose up -d
```

## Utilisation de l'outil MCP

Le serveur fournit un unique outil `search` qui accepte les paramètres suivants :

#### Paramètres

- **queries** (obligatoire) : Tableau de chaînes de requête de recherche à exécuter en parallèle
- **engines** (facultatif) : Moteurs de recherche spécifiques à utiliser (par ex. "google", "bing", "duckduckgo")
- **categories** (facultatif) : Catégories de recherche pour filtrer les résultats (par ex. "general", "images", "news")
- **safesearch** (facultatif) : Niveau de recherche sécurisée (0=désactivé, 1=modéré, 2=strict)
- **language** (facultatif) : Code de langue de recherche (par ex. "en", "zh", "es")

## Développement

### Prérequis

- Node.js 18 ou supérieur
- npm ou yarn
- TypeScript

### Commandes de compilation

```bash
# Install dependencies
npm install

# Build TypeScript
npm run build

# Start development server
npm run dev

# Run in production
npm start

# Clean build directory
npm run clean

# Run tests
npm test

# Lint code
npm run lint

# Format code
npm run format
```

### Structure du projet

```
searxng-mul-mcp/
├── src/
│   ├── index.ts                 # Application entry point
│   ├── server.ts               # MCP server core logic
│   ├── config/
│   │   └── index.ts            # Configuration management
│   ├── tools/
│   │   ├── index.ts            # Tool definitions
│   │   └── searxng.ts          # SearXNG search tool implementation
│   ├── transports/
│   │   ├── index.ts            # Transport factory
│   │   ├── stdio.ts            # Stdio transport implementation
│   │   ├── http.ts             # HTTP transport implementation
│   │   └── types.ts            # Transport type definitions
│   ├── services/
│   │   └── searxng-api.ts      # SearXNG API client
│   └── utils/
│       └── logger.ts           # Logging utilities
├── build/                      # TypeScript compilation output
├── package.json               # Project dependencies and scripts
├── tsconfig.json              # TypeScript configuration
├── Dockerfile                 # Docker image build
├── docker-compose.yml         # Docker Compose configuration
└── README.md                  # This file
```

## Référence API

### Intégration de l'API SearXNG

Ce serveur s'intègre à l'API de recherche SearXNG. Pour plus d'informations sur les capacités de l'API SearXNG, consultez : https://docs.searxng.org/dev/search_api.html

### Gestion des erreurs

Le serveur implémente une gestion complète des erreurs :

- **Erreurs réseau** : Mécanisme de nouvelle tentative automatique (jusqu'à 3 tentatives)
- **Erreurs d'authentification** : Messages d'erreur clairs en cas d'échec d'authentification
- **Limitation de débit de l'API** : Dégradation gracieuse et rapport d'erreurs
- **Gestion du délai d'attente** : Délai d'attente de requête configurable (par défaut : 30 secondes)

## Surveillance

### Vérifications de santé

Le mode HTTP fournit un point de terminaison de vérification de santé :

```bash
curl http://localhost:3000/health
```

Réponse :

```json
{
  "status": "healthy",
  "timestamp": "2024-01-01T00:00:00.000Z",
  "version": "1.0.0"
}
```

### Journalisation

Le serveur fournit une journalisation structurée avec des niveaux configurables :

- **ERROR** : Erreurs critiques et pannes
- **WARN** : Messages d'avertissement et fonctionnalités dégradées
- **INFO** : Informations opérationnelles générales
- **DEBUG** : Informations de débogage détaillées (activer avec `DEBUG=true`)

## Dépannage

### Problèmes courants

1. **Échec de connexion** : Vérifiez votre `SEARXNG_URL` et la connectivité réseau
2. **Erreur d'authentification** : Vérifiez `USERNAME` et `PASSWORD` pour Basic Auth
3. **Port déjà utilisé** : Modifiez la variable d'environnement `PORT` pour le mode HTTP
4. **Délai de recherche dépassé** : Augmentez le délai d'attente ou vérifiez les performances du serveur SearXNG

### Mode débogage

Activez la journalisation de débogage pour un dépannage détaillé :

```bash
DEBUG=true npx searxng-mul-mcp
```

## Licence

Licence MIT - voir le fichier LICENSE pour plus de détails.

## Contribution

1. Forkez le dépôt
2. Créez une branche de fonctionnalité
3. Effectuez vos modifications
4. Ajoutez des tests le cas échéant
5. Soumettez une pull request

## Support

Pour toute question ou problème :

1. Consultez la section de dépannage
2. Consultez la documentation SearXNG
3. Ouvrez une issue sur GitHub
