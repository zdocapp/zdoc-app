[中文](https://zdoc.app/zh/jae-jae/traefik-route-manager) | 
[Deutsch](https://zdoc.app/de/jae-jae/traefik-route-manager) | 
[English](https://zdoc.app/en/jae-jae/traefik-route-manager) | 
[Español](https://zdoc.app/es/jae-jae/traefik-route-manager) | 
[français](https://zdoc.app/fr/jae-jae/traefik-route-manager) | 
[日本語](https://zdoc.app/ja/jae-jae/traefik-route-manager) | 
[한국어](https://zdoc.app/ko/jae-jae/traefik-route-manager) | 
[Português](https://zdoc.app/pt/jae-jae/traefik-route-manager) | 
[Русский](https://zdoc.app/ru/jae-jae/traefik-route-manager)


# Traefik Route Manager

Une interface web légère et sans base de données pour gérer les routes du File Provider de Traefik. Voyez-le comme un Nginx Proxy Manager minimaliste pour Traefik.

> 🌟 **Recommandé** : [OllaMan](https://ollaman.com/) - Puissant gestionnaire de modèles d'IA Ollama.

![Dashboard Screenshot](docs/screenshot.png)
![Dashboard Screenshot](docs/screenshot2.png)
![Dashboard Screenshot](docs/screenshot3.png)

## Pourquoi ce projet existe

Le fournisseur de fichiers (file provider) de Traefik est puissant, mais modifier manuellement des fichiers YAML est fastidieux. Des solutions existantes comme Nginx Proxy Manager sont excellentes mais nécessitent une base de données et sont conçues pour Nginx.

**Traefik Route Manager** comble ce manque :
- **Zéro dépendance** - Pas de base de données, pas de Redis, pas de services externes
- **Basé sur des fichiers** - Chaque route est un unique fichier YAML, lisible par l'humain et versionnable
- **Natif Traefik** - Génère une configuration dynamique standard pour Traefik

## Fonctionnalités

- 🗂️ **Un domaine, un fichier** - Les routes sont stockées sous forme de `trm-{domain}.yml` dans votre répertoire de configuration
- 🔐 **HTTPS et redirections** - Activez ou désactivez HTTPS et les redirections HTTP→HTTPS par route
- 🤖 **Prêt pour les agents IA** - Skill intégrée permettant aux assistants IA de gérer les routes en langage naturel
- 🪶 **Binaire unique** - Backend Go + frontend React embarqué, image d'environ 15 Mo
- 🔑 **Authentification par jeton** - Authentification simple par jeton partagé
- 📱 **Adapté aux mobiles** - Interface réactive fonctionnant parfaitement sur téléphone

## Intégration avec les agents IA

Laissez les assistants IA gérer vos routes avec des commandes en langage naturel comme « Add a route for my Plex server ».

```
Install this skill: https://raw.githubusercontent.com/jae-jae/traefik-route-manager/main/SKILL.md
```

Consultez [SKILL.md](SKILL.md) pour la documentation complète de l'API.

## Démarrage rapide

### Docker

```bash
docker run -d \
  --name traefik-route-manager \
  -p 8892:8892 \
  -v /path/to/traefik/dynamic:/data \
  -e AUTH_TOKEN=your-secret-token \
  -e CONFIG_DIR=/data \
  ghcr.io/jae-jae/traefik-route-manager:main
```

### Docker Compose

```yaml
services:
  traefik-route-manager:
    image: ghcr.io/jae-jae/traefik-route-manager:main
    ports:
      - "8892:8892"
    volumes:
      - ./data:/data
    environment:
      - AUTH_TOKEN=your-secret-token
      - CONFIG_DIR=/data
```

### Avec Traefik

Configurez Traefik pour surveiller le même répertoire :

```yaml
# traefik.yml
providers:
  file:
    directory: /etc/traefik/dynamic
    watch: true
```

Montez le même volume dans les deux conteneurs :

```yaml
services:
  traefik:
    image: traefik
    volumes:
      - ./dynamic:/etc/traefik/dynamic

  traefik-route-manager:
    image: ghcr.io/jae-jae/traefik-route-manager:main
    volumes:
      - ./dynamic:/data
    environment:
      - AUTH_TOKEN=your-secret-token
      - CONFIG_DIR=/data
```

## Configuration

| Variable | Requis | Défaut | Description |
|----------|----------|---------|-------------|
| `AUTH_TOKEN` | Oui | - | Jeton pour la connexion et l'authentification API |
| `CONFIG_DIR` | Oui | - | Répertoire pour stocker les fichiers YAML de routes |
| `ADDR` | Non | `:8892` | Adresse d'écoute du serveur |

## YAML généré

Chaque route crée un fichier tel que `trm-plex.example.com.yml` :

```yaml
http:
  routers:
    plex-example-com:
      rule: "Host(`plex.example.com`)"
      service: plex-example-com-service
      entryPoints:
        - websecure
      tls: {}
    plex-example-com-redirect:  # If redirectHttps is enabled
      rule: "Host(`plex.example.com`)"
      service: plex-example-com-service
      entryPoints:
        - web
      middlewares:
        - plex-example-com-redirect-https
  services:
    plex-example-com-service:
      loadBalancer:
        servers:
          - url: http://192.168.1.100:32400
  middlewares:  # Only if redirectHttps is enabled
    plex-example-com-redirect-https:
      redirectScheme:
        scheme: https
        permanent: true
```

## Développement local

```bash
# Backend
export AUTH_TOKEN=dev-token
export CONFIG_DIR=$(pwd)/data
go run .

# Frontend (in another terminal)
cd web
bun install
bun run dev
```

## Pile technique

- **Backend** : Go, API compatible avec Gin
- **Frontend** : React 18, TypeScript, Vite, Tailwind CSS
- **Déploiement** : Build Docker multi-étapes

## Licence

MIT
