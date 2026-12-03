# Édition personnalisée de nanobot

<p align="center">
  <!-- Keep these links. Translations will automatically update with the README. -->
  <a href="https://github.com/sammyne/oh-my-nanobot">中文</a> |
  <a href="https://www.readme-i18n.com/sammyne/oh-my-nanobot?lang=en">English</a>
</p>

Ce projet est une version personnalisée basée sur [HKUDS/nanobot](https://github.com/HKUDS/nanobot), principalement enrichie d'une compétence intégrée reposant sur [Tavily Search](https://github.com/tavily-ai/skills/tree/main/skills/tavily/search).

## 1. Environnement
- docker 24.0.6, build ed223bc
- docker-compose v2.21.0

## 2. Démarrage rapide

### 2.1. Construire l'image

```bash
bash dockerize.sh
```

### 2.2. Générer le modèle de configuration

```bash
docker compose run --rm nanobot-cli onboard
```

### 2.3. Ajuster la configuration

#### 2.3.1. .nanobot/config.json

Mettez à jour les paramètres de configuration selon vos besoins, en portant une attention particulière à :
- `agents.default.model`
- [Optionnel] `channel` pour activer un canal
- `providers` configurations requises par les services LLM

#### 2.3.2. .env
Ajoutez le paramètre de configuration suivant :

Paramètre de configuration | Description
------|-----------
`TAVILY_API_KEY` | Clé API requise par le service de recherche Tavily, à demander sur https://app.tavily.com/home

### 2.4. Démarrer la passerelle

```bash
docker compose up -d nanobot-gateway
```

Vous pourrez ensuite interagir avec nanobot via le canal configuré.

## 3. Description des fichiers
- Dockerfile et docker-compose.yml sont adaptés d'une copie de HKUDS/nanobot@v0.1.4.post2
- litellm-gateway est une version qui utilise la passerelle LiteLLM pour l'équilibrage de charge des services LLM

## 4. Références
- https://github.com/HKUDS/nanobot
