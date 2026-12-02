[中文](https://zdoc.app/zh/jae-jae/cronx) |
[Deutsch](https://zdoc.app/de/jae-jae/cronx) |
[English](https://zdoc.app/en/jae-jae/cronx) |
[Español](https://zdoc.app/es/jae-jae/cronx) |
[français](https://zdoc.app/fr/jae-jae/cronx) |
[日本語](https://zdoc.app/ja/jae-jae/cronx) |
[한국어](https://zdoc.app/ko/jae-jae/cronx) |
[Português](https://zdoc.app/pt/jae-jae/cronx) |
[Русский](https://zdoc.app/ru/jae-jae/cronx)

# Cronx

Un ordonnanceur de tâches léger et multiplateforme doté de fonctionnalités avancées.

> 🌟 **Recommandé** : [OllaMan](https://ollaman.com/) - Puissant gestionnaire de modèles d'IA Ollama.

## Introduction

Cronx est un ordonnanceur de tâches léger et multiplateforme conçu pour simplifier la gestion des tâches planifiées. Développé en Go, il offre une solution moderne et efficace pour l'automatisation de tâches avec des fonctionnalités de niveau entreprise.

### Fonctionnalités clés

- **🚀 Support multiplateforme** : Fonctionne de manière fluide sous Linux, macOS, Windows et dans les environnements Docker
- **📝 Configuration simple** : Fichiers de configuration au format YAML pour définir et gérer facilement les tâches
- **⏰ Planification flexible** : Prise en charge des expressions cron standard, des planifications prédéfinies (`@daily`, `@hourly`) et de la planification par intervalles (`@every 30s`)
- **🔄 Contrôle intelligent de la concurrence** : Trois politiques de concurrence — autoriser plusieurs instances, ignorer si déjà en cours ou mettre les exécutions en file d'attente
- **⚡ Mécanisme de nouvelle tentative** : Relance automatique avec nombre de tentatives et délais configurables pour les tâches échouées
- **⏱️ Gestion des délais d'expiration** : Définissez une durée maximale d'exécution pour éviter les processus incontrôlés
- **📊 Surveillance en temps réel** : Serveur d'API HTTP intégré pour le suivi d'état en direct et les vérifications de santé
- **📁 Gestion des sorties** : Redirigez la sortie des tâches vers des fichiers journaux spécifiques pour une meilleure organisation
- **🌍 Gestion des fuseaux horaires** : Configurez les tâches pour s'exécuter dans des fuseaux horaires précis
- **🔧 Variables d'environnement** : Prise en charge des variables d'environnement globales et spécifiques à chaque tâche
- **🏃 Exécution ponctuelle** : Exécutez des tâches immédiatement à des fins de test sans planification
- **📋 Validation des tâches** : Validation de configuration intégrée pour détecter les erreurs avant le déploiement
- **🐳 Prêt pour Docker** : Images Docker officielles avec prise en charge de Docker Compose pour un déploiement facile
- **🔍 Gestion des versions** : Détection automatique de version à partir des tags Git avec prise en charge des builds de développement

## Installation

Vous pouvez installer Cronx via l'une des méthodes suivantes :

### Avec `go install`

Assurez-vous que Go est installé, puis exécutez la commande suivante :

```shell
go install github.com/jae-jae/cronx@latest
```

### Téléchargement depuis GitHub Releases

Vous pouvez également télécharger le binaire précompilé depuis la [page des versions](https://github.com/jae-jae/cronx/releases) sur GitHub. Choisissez la version adaptée à votre système d'exploitation, téléchargez le binaire et ajoutez-le au `PATH` de votre système.

### Avec Docker

Vous pouvez exécuter Cronx avec Docker en utilisant l'image officielle du GitHub Container Registry :

```shell
# Pull the latest image
docker pull ghcr.io/jae-jae/cronx:latest

# Run with a configuration file
docker run -p 8665:8665 -v $(pwd)/cronx.yaml:/app/cronx.yaml ghcr.io/jae-jae/cronx:latest
```

### Avec Docker Compose

Pour un déploiement plus simple, vous pouvez utiliser Docker Compose. Créez un fichier `docker-compose.yml` :

```yaml
version: "3.8"

services:
  cronx:
    image: ghcr.io/jae-jae/cronx:latest
    container_name: cronx
    ports:
      - "8665:8665"  # HTTP API port for status monitoring
    volumes:
      - ./cronx.yaml:/app/cronx.yaml:ro
      - ./logs:/app/logs
    restart: unless-stopped
    environment:
      - TZ=Asia/Shanghai # Set your timezone
```

Puis exécutez :

```shell
docker-compose up -d
```

Une fois le conteneur démarré, vous pouvez accéder à l'API HTTP pour surveiller l'état :

```shell
# Check container status
curl http://localhost:8665/health

# Monitor task status
curl http://localhost:8665/status
```

## Utilisation

Exécuter une tâche cron :

```shell
cronx
```

Spécifier le chemin du fichier de configuration :

```shell
cronx -c cronx.yaml
```

Exécuter des tâches une fois, généralement à des fins de test :

```shell
cronx run task1 task2
# or
cronx -c cronx.yaml run task1 task2
```

Lister toutes les tâches configurées avec leurs planifications :

```shell
cronx list
```

Vérifier l'état des tâches en cours et en file d'attente (nécessite que le démon `cronx` soit en cours d'exécution) :

```shell
cronx status
```

Valider votre fichier de configuration :

```shell
cronx validate
```

Afficher les informations de version :

```shell
cronx version
```

### Exécution en arrière-plan avec PM2

Pour les environnements de production, vous pouvez utiliser PM2 afin d'exécuter Cronx en tant que service en arrière-plan :

```shell
# Install PM2 globally
npm install -g pm2

# Start Cronx as a background service
pm2 start cronx -c cronx.yaml

# Monitor the service
pm2 logs cronx
pm2 status

# Stop the service
pm2 stop cronx

# Restart the service
pm2 restart cronx

# Save PM2 configuration to start on system boot
pm2 save
pm2 startup
```

## Configuration

Le fichier de configuration `cronx.yaml` permet de définir les tâches et leurs planifications. Par défaut, Cronx recherche ce fichier dans le répertoire courant.

### Configuration de base

Voici un exemple de configuration de base :

```yaml
# scheduled task list
tasks:
  task1:
    schedule: "@every 1s"
    commands:
      - echo "hello world1!"
```

### Configuration complète

Voici un exemple de configuration plus complète :

```yaml
# Global Settings
settings:
  timezone: "UTC"
  log_path: "/var/log/cronx.log" # Optional: cronx log file path

# Set global environment variables
env:
  KEY1: value1
  KEY2: value2

# Scheduled task list
tasks:
  simple-task:
    schedule: "@every 1s"
    commands:
      - echo "Simple task executed at $(date)"

  task-with-retry:
    schedule: "@every 30s"
    dir: /tmp
    commands:
      - echo "Task with retry and timeout"
      - curl -f "http://example.com/api" # This might fail
    timeout: "10s" # Task timeout
    output: "/var/log/api-task.log" # Task output file
    concurrency: "skip" # Skip if already running
    on_failure:
      retries: 3 # Retry 3 times on failure
      retry_delay: "5s" # Wait 5s between retries
    env:
      API_KEY: "your-api-key"

  backup-task:
    schedule: "0 2 * * *" # Daily at 2 AM
    commands:
      - /usr/local/bin/backup.sh
      - echo "Backup completed"
    timeout: "1h" # 1 hour timeout
    output: "/var/log/backup.log"
    concurrency: "queue" # Queue if already running

  quick-task:
    schedule: "@every 10s"
    commands:
      - echo "Quick task"
      - ls -la

  long-running-task:
    schedule: "@every 1m"
    commands:
      - sleep 90 # This will take longer than schedule interval
    concurrency: "skip" # Skip if previous run is still active
```

### Instructions de configuration

Le tableau suivant décrit les champs utilisés dans le fichier de configuration `cronx.yaml` :

| Champ                                 | Par défaut                     | Description                                   |
| ------------------------------------- | ------------------------------ | --------------------------------------------- |
| settings                              |                                | Paramètres globaux                            |
| settings.timezone                     | (fuseau horaire actuel du serveur) | Définir le fuseau horaire des tâches cron |
| settings.log_path                     |                                | Chemin optionnel du fichier journal de cronx  |
| settings.api_port                     | 8665                           | Port du serveur HTTP API pour le suivi d'état |
| env                                   |                                | Variables d'environnement globales            |
| tasks                                 |                                | Liste des tâches planifiées                   |
| tasks.[taskID]                        |                                | Identifiant unique de la tâche                |
| tasks.[taskID].schedule               |                                | Expression cron                               |
| tasks.[taskID].dir                    | (répertoire de travail courant) | Répertoire d'exécution des commandes         |
| tasks.[taskID].commands               |                                | Liste des commandes                           |
| tasks.[taskID].env                    |                                | Variables d'environnement de la commande      |
| tasks.[taskID].output                 |                                | Rediriger la sortie de la tâche vers un fichier |
| tasks.[taskID].timeout                |                                | Durée d'expiration de la tâche (ex. `"1h"`, `"30m"`) |
| tasks.[taskID].concurrency            | `"allow"`                      | Politique de concurrence : `"allow"`, `"skip"`, `"queue"` |
| tasks.[taskID].on_failure             |                                | Configuration de gestion des échecs           |
| tasks.[taskID].on_failure.retries     | 0                              | Nombre de tentatives en cas d'échec           |
| tasks.[taskID].on_failure.retry_delay | `"1s"`                         | Délai entre les tentatives                    |

### Politiques de concurrence

- **allow** : Autoriser plusieurs instances de la même tâche à s'exécuter simultanément (par défaut)
- **skip** : Ignorer l'exécution si la tâche est déjà en cours
- **queue** : Mettre la nouvelle exécution en file d'attente jusqu'à la fin de l'exécution actuelle

### Contrôle avancé des tâches

- **Prise en charge du timeout** : Définir la durée maximale d'exécution des tâches
- **Mécanisme de nouvelle tentative** : Relancer automatiquement les tâches échouées avec des délais configurables
- **Redirection de sortie** : Rediriger la sortie des tâches vers des fichiers journaux spécifiques
- **Gestion de la concurrence** : Contrôler le traitement des exécutions simultanées

## Surveillance de l'état

cronx propose une surveillance de l'état en temps réel via un serveur API HTTP qui démarre automatiquement avec le démon.

### Configuration

Ajoutez le port de l'API dans votre fichier de configuration :

```yaml
settings:
  api_port: 8665  # Default port, optional
```

### Utilisation

1. **Démarrer le démon `cronx`** (cela démarre également le serveur API) :
   ```shell
   cronx -c cronx.yaml
   ```

2. **Vérifier l'état depuis un autre terminal** :
   ```shell
   cronx status -c cronx.yaml
   ```

### Points de terminaison de l'API

L'API HTTP expose les points de terminaison suivants :

- `GET /status` - Obtenir des informations détaillées sur l'état des tâches
- `GET /health` - Point de terminaison de vérification de santé

Exemple d'utilisation de l'API :
```shell
# Get status as JSON
curl http://localhost:8665/status

# Health check
curl http://localhost:8665/health
```

### Informations d'état

La commande `status` affiche :
- **Tâches en cours** : Tâches en cours d'exécution avec IDs d'instance, heures de début et durées
- **Tâches en file d'attente** : Tâches en attente dans la file avec temps d'attente (lors de l'utilisation de `concurrency: "queue"`)
- **Mises à jour en temps réel** : Données en direct provenant du démon `cronx` en cours d'exécution

## Expressions Cron

Pour une documentation détaillée, consultez la [documentation robfig/cron](https://pkg.go.dev/github.com/robfig/cron).

Une expression cron se compose de six champs séparés par des espaces :

```shell
* * * * * *
| | | | | |
| | | | | +-- Seconds (0 - 59)
| | | | +---- Minutes (0 - 59)
| | | +------ Hours (0 - 23)
| | +-------- Day of the month (1 - 31)
| +---------- Month (1 - 12) (or JAN-DEC)
+------------ Day of the week (0 - 6) (or SUN-SAT)
```

### Planifications prédéfinies

Vous pouvez utiliser des planifications prédéfinies à la place d'une expression cron :

| Entrée                 | Description                                  | Équivalent à    |
| ---------------------- | -------------------------------------------- | --------------- |
| @yearly (ou @annually) | Exécution une fois par an, minuit, 1er janvier | 0 0 0 1 1 \*    |
| @monthly               | Exécution une fois par mois, minuit, 1er du mois | 0 0 0 1 \* \*   |
| @weekly                | Exécution une fois par semaine, minuit sam/dim | 0 0 0 \* \* 0   |
| @daily (ou @midnight)  | Exécution une fois par jour, minuit          | 0 0 0 \* \* \*  |
| @hourly                | Exécution une fois par heure, début de l'heure | 0 0 \* \* \* \* |

### Intervalles

Vous pouvez également planifier l'exécution de tâches à intervalles fixes :

```shell
@every <duration>
```

où « duration » est une chaîne acceptée par `time.ParseDuration` (http://golang.org/pkg/time/#ParseDuration).

Par exemple, `@every 1h30m10s` planifie une tâche toutes les 1 heure, 30 minutes et 10 secondes.

Remarque : L'intervalle ne tient pas compte du temps d'exécution de la tâche. Si une tâche prend 3 minutes à s'exécuter et est planifiée toutes les 5 minutes, il y aura 2 minutes d'inactivité entre deux exécutions.

## Compiler depuis les sources

### Prérequis

- Go 1.24 ou ultérieur
- Make (optionnel)

### Commandes de compilation

```shell
# Build for current platform
make build

# Build for all platforms
make build-all

# Run tests
make test

# Run tests with coverage
make test-coverage

# Validate configuration
make validate

# Install to system
make install
```

## Projets associés

- [robfig/cron](https://github.com/robfig/cron)
