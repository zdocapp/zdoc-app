# Persönlich angepasste Version von nanobot

<p align="center">
  <!-- Keep these links. Translations will automatically update with the README. -->
  <a href="https://github.com/sammyne/oh-my-nanobot">中文</a> |
  <a href="https://www.readme-i18n.com/sammyne/oh-my-nanobot?lang=en">English</a>
</p>

Dieses Projekt ist eine persönlich angepasste Version auf Basis von [HKUDS/nanobot](https://github.com/HKUDS/nanobot), die hauptsächlich um einen integrierten Skill auf Basis von [Tavily Search](https://github.com/tavily-ai/skills/tree/main/skills/tavily/search) erweitert wurde.

## 1. Umgebung
- docker 24.0.6, build ed223bc
- docker-compose v2.21.0

## 2. Schnellstart

### 2.1. Image erstellen

```bash
bash dockerize.sh
```

### 2.2. Konfigurationsvorlage generieren

```bash
docker compose run --rm nanobot-cli onboard
```

### 2.3. Konfiguration anpassen

#### 2.3.1. .nanobot/config.json

Aktualisieren Sie die Konfigurationseinträge nach Bedarf und achten Sie insbesondere auf:
- `agents.default.model`
- [Optional] `channel` zum Aktivieren eines Kanals
- `providers` Konfigurationen, von denen der LLM-Dienst abhängt

#### 2.3.2. .env
Fügen Sie folgenden Konfigurationseintrag hinzu:

Konfigurationseintrag | Beschreibung
------|-----------
`TAVILY_API_KEY` | API-Schlüssel für den Tavily-Suchdienst, beantragbar unter https://app.tavily.com/home

### 2.4. Gateway starten

```bash
docker compose up -d nanobot-gateway
```

Anschließend können Sie über den konfigurierten Kanal mit nanobot interagieren.

## 3. Dateibeschreibung
- Dockerfile und docker-compose.yml basieren auf einer angepassten Kopie von HKUDS/nanobot@v0.1.4.post2
- litellm-gateway ist eine Version, die das LiteLLM-Gateway für das Load-Balancing von LLM-Diensten nutzt

## 4. Referenzen
- https://github.com/HKUDS/nanobot
