<div align="center">
  <img src="https://raw.githubusercontent.com/jae-jae/fetcher-mcp/refs/heads/main/icon.svg" width="100" height="100" alt="Fetcher MCP Icon" />
</div>

[中文](https://www.readme-i18n.com/jae-jae/fetcher-mcp?lang=zh) |
[Deutsch](https://www.readme-i18n.com/jae-jae/fetcher-mcp?lang=de) |
[Español](https://www.readme-i18n.com/jae-jae/fetcher-mcp?lang=es) |
[français](https://www.readme-i18n.com/jae-jae/fetcher-mcp?lang=fr) |
[日本語](https://www.readme-i18n.com/jae-jae/fetcher-mcp?lang=ja) |
[한국어](https://www.readme-i18n.com/jae-jae/fetcher-mcp?lang=ko) |
[Português](https://www.readme-i18n.com/jae-jae/fetcher-mcp?lang=pt) |
[Русский](https://www.readme-i18n.com/jae-jae/fetcher-mcp?lang=ru)

# Fetcher MCP

Serveur MCP pour récupérer le contenu de pages Web à l'aide du navigateur headless Playwright.

> 🌟 **Recommandé** : [OllaMan](https://ollaman.com/) - Puissant gestionnaire de modèles d'IA Ollama.

## Sponsors

<a href="https://byteful.com/?utm_source=github&utm_medium=github-sponsor&utm_campaign=jaejae_github_sponsorships"><img src="byteful-banner.png" alt="Byteful — Ethical Residential, Mobile, ISP & Datacenter Proxies" width="100%"></a>

[Byteful](https://byteful.com/?utm_source=github&utm_medium=github-sponsor&utm_campaign=jaejae_github_sponsorships) fournit des proxys éthiques résidentiels, mobiles, FAI et de centres de données, ainsi que des outils de scraping et d'automatisation par IA.

Utilisez le code `JAEJAE` : 10 % de réduction sur les proxys résidentiels. [Obtenez vos proxys dès maintenant →](https://byteful.com/?utm_source=github&utm_medium=github-sponsor&utm_campaign=jaejae_github_sponsorships)

## Avantages

- **Prise en charge de JavaScript** : Contrairement aux scrapers Web traditionnels, Fetcher MCP utilise Playwright pour exécuter JavaScript, ce qui lui permet de gérer le contenu Web dynamique et les applications Web modernes.

- **Extraction intelligente de contenu** : L'algorithme Readability intégré extrait automatiquement le contenu principal des pages Web en supprimant les publicités, la navigation et les autres éléments non essentiels.

- **Format de sortie flexible** : Prend en charge les formats de sortie HTML et Markdown, facilitant l'intégration avec diverses applications en aval.

- **Traitement parallèle** : L'outil `fetch_urls` permet de récupérer plusieurs URL simultanément, améliorant considérablement l'efficacité des opérations par lots.

- **Optimisation des ressources** : Bloque automatiquement les ressources inutiles (images, feuilles de style, polices, médias) afin de réduire la consommation de bande passante et d'améliorer les performances.

- **Gestion robuste des erreurs** : Une gestion complète des erreurs et de la journalisation assure un fonctionnement fiable même face à des pages Web problématiques.

- **Paramètres configurables** : Contrôle précis des délais d'attente, de l'extraction de contenu et du formatage de sortie pour s'adapter à différents cas d'usage.

## Démarrage rapide

Exécuter directement avec npx :

```bash
npx -y fetcher-mcp
```

Première installation : installez le navigateur requis en exécutant la commande suivante dans votre terminal :

```bash
npx playwright install chromium
```

### Transport HTTP et SSE

Utilisez le paramètre `--transport=http` pour démarrer simultanément le point de terminaison Streamable HTTP et le point de terminaison SSE :

```bash
npx -y fetcher-mcp --log --transport=http --host=0.0.0.0 --port=3000
```

Après le démarrage, le serveur fournit les points de terminaison suivants :

- `/mcp` - Point de terminaison Streamable HTTP (protocole MCP moderne)
- `/sse` - Point de terminaison SSE (ancien protocole MCP)
- `/openapi.json` - Spécification OpenAPI 3.1 pour l'API d'outils REST (mode HTTP uniquement)
- `POST /tools/{name}` - Point de terminaison REST pour chaque outil (`fetch_url`, `fetch_urls`, `browser_install`)

Les clients peuvent choisir la méthode de connexion selon leurs besoins. Le mode stdio ne sert pas les routes HTTP, SSE ou REST.

> **Aucune authentification.** `/openapi.json` et `POST /tools/{name}` n'authentifient pas les appelants. Cela inclut `browser_install`, qui installe un navigateur sur l'hôte. Utilisez ces points de terminaison uniquement sur localhost ou sur un réseau interne de confiance. Ne les exposez pas sur un réseau non fiable (par exemple en liant `--host=0.0.0.0` lorsque le port est accessible depuis l'extérieur de ce réseau).

### Mode débogage

Exécutez avec l'option `--debug` pour afficher la fenêtre du navigateur à des fins de débogage :

```bash
npx -y fetcher-mcp --debug
```

## Configuration MCP

Configurez ce serveur MCP dans Claude Desktop :

Sous macOS : `~/Library/Application Support/Claude/claude_desktop_config.json`

Sous Windows : `%APPDATA%/Claude/claude_desktop_config.json`

```json
{
  "mcpServers": {
    "fetcher": {
      "command": "npx",
      "args": ["-y", "fetcher-mcp"]
    }
  }
}
```

## Déploiement Docker

### Exécution avec Docker

```bash
docker run -p 3000:3000 ghcr.io/jae-jae/fetcher-mcp:latest
```

### Déploiement avec Docker Compose

Créez un fichier `docker-compose.yml` :

```yaml
version: "3.8"

services:
  fetcher-mcp:
    image: ghcr.io/jae-jae/fetcher-mcp:latest
    container_name: fetcher-mcp
    restart: unless-stopped
    ports:
      - "3000:3000"
    environment:
      - NODE_ENV=production
    # Using host network mode on Linux hosts can improve browser access efficiency
    # network_mode: "host"
    volumes:
      # For Playwright, may need to share certain system paths
      - /tmp:/tmp
    # Health check
    healthcheck:
      test: ["CMD", "wget", "--spider", "-q", "http://localhost:3000"]
      interval: 30s
      timeout: 10s
      retries: 3
```

Puis exécutez :

```bash
docker-compose up -d
```

## Fonctionnalités

- `fetch_url` - Récupérer le contenu d'une page Web depuis une URL spécifiée

  - Utilise le navigateur headless Playwright pour analyser JavaScript
  - Prend en charge l'extraction intelligente du contenu principal et la conversion en Markdown
  - Prend en charge les paramètres suivants :
    - `url` : L'URL de la page Web à récupérer (paramètre obligatoire)
    - `timeout` : Délai d'expiration du chargement de la page en millisecondes, 30000 par défaut (30 secondes)
    - `waitUntil` : Indique quand la navigation est considérée comme terminée, options : 'load', 'domcontentloaded', 'networkidle', 'commit', 'load' par défaut
    - `extractContent` : Indique s'il faut extraire intelligemment le contenu principal, true par défaut
    - `maxLength` : Longueur maximale du contenu renvoyé (en caractères), illimitée par défaut
    - `returnHtml` : Indique s'il faut renvoyer du contenu HTML au lieu de Markdown, false par défaut
    - `returnText` : Indique s'il faut renvoyer du texte brut (`innerText` du corps de la page) au lieu de Markdown. Ignore l'extraction Readability et la conversion Markdown. False par défaut. Lorsqu'il est omis, la réponse reste identique à la sortie Markdown précédente
    - `waitForNavigation` : Indique s'il faut attendre une navigation supplémentaire après le chargement initial de la page (utile pour les sites avec vérification anti-bot), false par défaut
    - `navigationTimeout` : Temps maximal d'attente pour une navigation supplémentaire en millisecondes, 10000 par défaut (10 secondes)
    - `disableMedia` : Indique s'il faut désactiver les ressources multimédias (images, feuilles de style, polices, médias), true par défaut
    - `debug` : Indique s'il faut activer le mode débogage (affichage de la fenêtre du navigateur), remplace l'option de ligne de commande --debug si spécifié

- `fetch_urls` - Récupérer par lots le contenu de plusieurs URL en parallèle
  - Utilise la récupération parallèle multi-onglets pour améliorer les performances
  - Renvoie des résultats combinés avec une séparation claire entre les pages Web
  - Prend en charge les paramètres suivants :
    - `urls` : Tableau d'URL à récupérer (paramètre obligatoire)
    - Les autres paramètres sont identiques à ceux de `fetch_url`

- `browser_install` - Installer automatiquement le binaire du navigateur Chromium de Playwright

  - Installe le binaire du navigateur Chromium requis lorsqu'il n'est pas disponible
  - Proposé automatiquement en cas d'erreurs d'installation du navigateur
  - Prend en charge les paramètres suivants :
    - `withDeps` : Installer les dépendances système requises par le navigateur Chromium, false par défaut
    - `force` : Forcer l'installation même si Chromium est déjà installé, false par défaut

## Astuces

### Gestion de scénarios de sites Web particuliers

#### Gestion des mécanismes anti-crawler

- **Attendre le chargement complet** : Pour les sites utilisant CAPTCHA, redirections ou autres mécanismes de vérification, incluez dans votre prompt :

  ```
  Please wait for the page to fully load
  ```

  Cela utilisera le paramètre `waitForNavigation: true`.

- **Augmenter la durée du délai d'attente** : Pour les sites qui chargent lentement :
  ```
  Please set the page loading timeout to 60 seconds
  ```
  Cela ajuste en conséquence les paramètres `timeout` et `navigationTimeout`.

#### Ajustements de récupération du contenu

- **Conserver la structure HTML d'origine** : Lorsque l'extraction de contenu risque d'échouer :

  ```
  Please preserve the original HTML content
  ```

  Définit `extractContent: false` et `returnHtml: true`.

- **Récupérer le contenu complet de la page** : Lorsque le contenu extrait est trop limité :

  ```
  Please fetch the complete webpage content instead of just the main content
  ```

  Définit `extractContent: false`.

- **Renvoyer le contenu en HTML** : Lorsqu'un format HTML est nécessaire à la place du Markdown par défaut :
  ```
  Please return the content in HTML format
  ```
  Définit `returnHtml: true`.

- **Renvoyer uniquement le texte visible** : Lorsque le balisage Markdown est inutile :
  ```
  Please return only the visible text
  ```
  Définit `returnText: true`.

### Cibles de requête

`fetch_url` et `fetch_urls` n'acceptent que les URL `http:` et `https:`. Les cibles loopback, privées, link-local et de métadonnées cloud sont bloquées par défaut, y compris les notations IP numériques (décimale, hexadécimale, octale et formes courtes) et les noms tels que `localhost` et `metadata.google.internal`. Définissez `FETCHER_MCP_ALLOW_PRIVATE_IPS=true` pour autoriser ces cibles, y compris les noms d'hôtes bloqués.

Un nom d'hôte qui ne figure pas lui-même sur la liste de blocage n'est pas résolu avant sa récupération par le navigateur, et les redirections ne sont pas vérifiées à nouveau. Un nom qui résout vers une adresse privée, ou une redirection vers une adresse interne, peut toujours atteindre cette adresse.

### Débogage et authentification

#### Activer le mode débogage

- **Activation dynamique du débogage** : Pour afficher la fenêtre du navigateur lors d'une opération de récupération spécifique :
  ```
  Please enable debug mode for this fetch operation
  ```
  Cela définit `debug: true` même si le serveur a été démarré sans l'option `--debug`.

#### Utiliser des cookies personnalisés pour l'authentification

- **Connexion manuelle** : Pour vous connecter avec vos propres identifiants :

  ```
  Please run in debug mode so I can manually log in to the website
  ```

  Définit `debug: true` ou utilise l'option `--debug`, en gardant la fenêtre du navigateur ouverte pour la connexion manuelle.

- **Interaction avec le navigateur de débogage** : Lorsque le mode débogage est activé :

  1. La fenêtre du navigateur reste ouverte
  2. Vous pouvez vous connecter manuellement au site Web avec vos identifiants
  3. Une fois la connexion terminée, le contenu est récupéré avec votre session authentifiée

- **Activer le débogage pour des requêtes spécifiques** : Même si le serveur est déjà en cours d'exécution, vous pouvez activer le mode débogage pour une requête particulière :
  ```
  Please enable debug mode for this authentication step
  ```
  Définit `debug: true` uniquement pour cette requête spécifique, ouvrant la fenêtre du navigateur pour la connexion manuelle.

## Développement

### Installer les dépendances

```bash
npm install
```

### Installer le navigateur Playwright

Installez les navigateurs nécessaires pour Playwright :

```bash
npm run install-browser
```

### Compiler le serveur

```bash
npm run build
```

## Débogage

Utilisez MCP Inspector pour déboguer :

```bash
npm run inspector
```

Vous pouvez également activer le mode navigateur visible pour déboguer :

```bash
node build/index.js --debug
```

## Projets connexes

- [g-search-mcp](https://github.com/jae-jae/g-search-mcp) : Un puissant serveur MCP pour la recherche Google permettant d'effectuer des recherches parallèles avec plusieurs mots-clés simultanément. Idéal pour les recherches par lots et la collecte de données.

## Licence

Sous licence [MIT License](https://choosealicense.com/licenses/mit/)

[![Powered by DartNode](https://dartnode.com/branding/DN-Open-Source-sm.png)](https://dartnode.com "Powered by DartNode - Free VPS for Open Source")
