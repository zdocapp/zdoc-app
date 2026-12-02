<div align="center">
  <img src="https://raw.githubusercontent.com/tekgnosis-net/fetcher-mcp/refs/heads/main/icon.svg" width="100" height="100" alt="Fetcher MCP Icon" />
</div>

[中文](https://www.readme-i18n.com/tekgnosis-net/fetcher-mcp?lang=zh) |
[Deutsch](https://www.readme-i18n.com/tekgnosis-net/fetcher-mcp?lang=de) |
[Español](https://www.readme-i18n.com/tekgnosis-net/fetcher-mcp?lang=es) |
[français](https://www.readme-i18n.com/tekgnosis-net/fetcher-mcp?lang=fr) |
[日本語](https://www.readme-i18n.com/tekgnosis-net/fetcher-mcp?lang=ja) |
[한국어](https://www.readme-i18n.com/tekgnosis-net/fetcher-mcp?lang=ko) |
[Português](https://www.readme-i18n.com/tekgnosis-net/fetcher-mcp?lang=pt) |
[Русский](https://www.readme-i18n.com/tekgnosis-net/fetcher-mcp?lang=ru)

# Fetcher MCP

Serveur MCP pour récupérer le contenu de pages web et effectuer des recherches Google multi-requêtes à l'aide du navigateur headless Playwright.

> Ce projet étend le fetcher-mcp d'origine avec l'automatisation de Google Search ainsi qu'un ensemble d'améliorations de performances et de stabilité pour les déploiements Docker.

## Avantages

- **Prise en charge de JavaScript** : Contrairement aux web scrapers traditionnels, Fetcher MCP utilise Playwright pour exécuter JavaScript, ce qui lui permet de traiter du contenu web dynamique et des applications web modernes.

- **Extraction intelligente de contenu** : L'algorithme Readability intégré extrait automatiquement le contenu principal des pages web en supprimant les publicités, la navigation et les autres éléments non essentiels.

- **Format de sortie flexible** : Prend en charge les formats de sortie HTML et Markdown, facilitant l'intégration avec diverses applications en aval.

- **Traitement parallèle** : L'outil `fetch_urls` récupère plusieurs URL simultanément (limité à 5 pages en parallèle) afin d'équilibrer le débit et la consommation mémoire.

- **Automatisation de Google Search** : L'outil `search` réutilise des sessions de navigateur furtives pour lancer des requêtes Google multi-mots-clés tout en conservant l'état d'empreinte afin de limiter les CAPTCHA.

- **Optimisation des ressources** : Bloque automatiquement les ressources inutiles (images, feuilles de style, polices, médias) pour réduire la bande passante utilisée et améliorer les performances.

- **Gestion robuste des erreurs** : Une gestion complète des erreurs et des journaux assurent un fonctionnement fiable même face à des pages web problématiques. En cas de dépassement du délai de navigation, le contenu partiel de la page est tout de même extrait et renvoyé.

- **Paramètres configurables** : Contrôle précis des délais d'attente, de l'extraction de contenu et du formatage de sortie pour s'adapter à différents cas d'usage.

- **Déploiement Docker résistant aux plantages** : Livré avec des options de lancement Chromium renforcées (`--disable-gpu`, `--no-zygote`, `--disable-software-rasterizer`) et nécessite `shm_size: '2g'` pour éviter les plantages du moteur de rendu sur les pages lourdes en JavaScript.

## Démarrage rapide

Exécuter directement avec npx :

```bash
npx -y fetcher-mcp
```

Première configuration - installez le navigateur requis en exécutant la commande suivante dans votre terminal :

```bash
npx playwright install chromium
```

### Transport HTTP et SSE

Utilisez le paramètre `--transport=http` pour démarrer simultanément les points de terminaison Streamable HTTP et SSE :

```bash
npx -y fetcher-mcp --log --transport=http --host=0.0.0.0 --port=3000
```

Après le démarrage, le serveur fournit les points de terminaison suivants :

- `/mcp` - Point de terminaison Streamable HTTP (protocole MCP moderne)
- `/sse` - Point de terminaison SSE (ancien protocole MCP)

Les clients peuvent choisir la méthode de connexion en fonction de leurs besoins.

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
docker run -p 3000:3000 ghcr.io/tekgnosis-net/fetcher-mcp:latest
```

### Déploiement avec Docker Compose

```yaml
services:
  fetcher-mcp:
    image: ghcr.io/tekgnosis-net/fetcher-mcp:latest
    container_name: fetcher-mcp
    restart: unless-stopped
    ports:
      - "8098:3000"
    environment:
      - NODE_ENV=production
    # shm_size is REQUIRED — Docker's default 64 MB /dev/shm is too small for
    # Chromium's inter-process shared memory on heavy JS pages (SPAs, media-rich
    # sites). Without it, page.goto crashes with "Page crashed" immediately.
    shm_size: '2g'
    volumes:
      - ./playwright:/tmp
    # Using host network mode can improve browser access efficiency on Linux
    # network_mode: "host"
    healthcheck:
      test: ["CMD", "wget", "--spider", "-q", "http://localhost:3000"]
      interval: 30s
      timeout: 10s
      retries: 3
```

Puis exécutez :

```bash
docker compose up -d
```

> **Important :** La clé `shm_size: '2g'` est **obligatoire**. L'omettre provoque le plantage immédiat des processus de rendu Chromium sur les pages lourdes en JavaScript, produisant des erreurs `page.goto: Page crashed` dans les journaux. L'option Chromium `--disable-dev-shm-usage` seule ne suffit pas pour les SPA complexes et les pages riches en médias.

## Fonctionnalités

- `fetch_url` - Récupérer le contenu d'une page web à partir d'une URL spécifiée

  - Utilise le navigateur headless Playwright pour analyser JavaScript
  - Prend en charge l'extraction intelligente du contenu principal et la conversion en Markdown
  - Prend en charge les paramètres suivants :
    - `url` : L'URL de la page web à récupérer (paramètre obligatoire)
    - `timeout` : Délai d'attente de chargement de la page en millisecondes, par défaut 30000 (30 secondes)
    - `waitUntil` : Spécifie quand la navigation est considérée comme terminée, options : 'load', 'domcontentloaded', 'networkidle', 'commit', par défaut 'load'
    - `extractContent` : Indique s'il faut extraire intelligemment le contenu principal, par défaut true
    - `maxLength` : Longueur maximale du contenu renvoyé (en caractères), par défaut sans limite
    - `returnHtml` : Indique s'il faut renvoyer du contenu HTML au lieu de Markdown, par défaut false
    - `waitForNavigation` : Indique s'il faut attendre une navigation supplémentaire après le chargement initial de la page (utile pour les sites avec vérification anti-bot), par défaut false
    - `navigationTimeout` : Temps maximal d'attente pour une navigation supplémentaire en millisecondes, par défaut 10000 (10 secondes)
    - `disableMedia` : Indique s'il faut désactiver les ressources multimédias (images, feuilles de style, polices, médias), par défaut true
    - `debug` : Indique s'il faut activer le mode débogage (affichage de la fenêtre du navigateur), remplace l'option de ligne de commande --debug si spécifié

- `fetch_urls` - Récupérer par lots le contenu de pages web depuis plusieurs URL en parallèle
  - Utilise la récupération parallèle multi-onglets pour de meilleures performances
  - Renvoie des résultats combinés avec une séparation claire entre les pages web
  - Prend en charge les paramètres suivants :
    - `urls` : Tableau d'URL à récupérer (paramètre obligatoire)
    - Les autres paramètres sont identiques à ceux de `fetch_url`

- `search` - Effectuer des recherches Google pour une ou plusieurs requêtes avec protections anti-bot
  - Partage une même session Chromium pour les exécutions multi-requêtes afin d'imiter un comportement humain
  - Enregistre l'empreinte et l'état de stockage par requête pour réduire les CAPTCHA et les limitations de débit
  - Prend en charge les paramètres suivants :
    - `queries` : Tableau de mots-clés de recherche à exécuter (paramètre obligatoire)
    - `limit` : Nombre maximal de résultats par requête (par défaut 10)
    - `timeout` : Délai d'attente de chargement de la page en millisecondes (par défaut 60000)
    - `noSaveState` : Désactive l'écriture des fichiers d'empreinte/état si défini sur true
    - `locale` : Indication de locale pour la personnalisation des résultats (par défaut `en-US`)
    - `debug` : Active le mode Playwright visible pour la gestion manuelle des CAPTCHA

- `browser_install` - Installer automatiquement le binaire du navigateur Chromium de Playwright

  - Installe le binaire du navigateur Chromium requis lorsqu'il n'est pas disponible
  - Suggéré automatiquement lorsque des erreurs d'installation du navigateur surviennent
  - Prend en charge les paramètres suivants :
    - `withDeps` : Installer les dépendances système requises par le navigateur Chromium, par défaut false
    - `force` : Forcer l'installation même si Chromium est déjà installé, par défaut false

## Astuces

### Gestion de scénarios web particuliers

#### Faire face aux mécanismes anti-crawler

- **Attendre le chargement complet** : Pour les sites web utilisant un CAPTCHA, des redirections ou d'autres mécanismes de vérification, incluez dans votre prompt :

  ```
  Please wait for the page to fully load
  ```

  Cela utilisera le paramètre `waitForNavigation: true`.

- **Augmenter la durée du délai d'attente** : Pour les sites web qui se chargent lentement :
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

- **Renvoyer le contenu au format HTML** : Lorsqu'un format HTML est nécessaire au lieu du Markdown par défaut :
  ```
  Please return the content in HTML format
  ```
  Définit `returnHtml: true`.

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

  Définit `debug: true` ou utilise l'option `--debug`, en gardant la fenêtre du navigateur ouverte pour une connexion manuelle.

- **Interagir avec le navigateur de débogage** : Lorsque le mode débogage est activé :

  1. La fenêtre du navigateur reste ouverte
  2. Vous pouvez vous connecter manuellement au site web avec vos identifiants
  3. Une fois la connexion terminée, le contenu est récupéré avec votre session authentifiée

- **Activer le débogage pour des requêtes spécifiques** : Même si le serveur est déjà en cours d'exécution, vous pouvez activer le mode débogage pour une requête spécifique :
  ```
  Please enable debug mode for this authentication step
  ```
  Définit `debug: true` uniquement pour cette requête spécifique, en ouvrant la fenêtre du navigateur pour la connexion manuelle.

## Développement

### Installer les dépendances

```bash
npm install
```

### Installer le navigateur Playwright

Installez les navigateurs nécessaires à Playwright :

```bash
npm run install-browser
```

### Compiler le serveur

```bash
npm run build
```

## Débogage

Utilisez MCP Inspector pour le débogage :

```bash
npm run inspector
```

Vous pouvez également activer le mode navigateur visible pour le débogage :

```bash
node build/index.js --debug
```

## Projets associés

- [g-search-mcp](https://github.com/tekgnosis-net/g-search-mcp) : Un serveur MCP puissant pour la recherche Google permettant d'effectuer des recherches parallèles avec plusieurs mots-clés simultanément. Parfait pour les opérations de recherche par lots et la collecte de données.

## Licence

Sous licence [MIT](https://choosealicense.com/licenses/mit/)

[![Powered by DartNode](https://dartnode.com/branding/DN-Open-Source-sm.png)](https://dartnode.com "Powered by DartNode - Free VPS for Open Source")
