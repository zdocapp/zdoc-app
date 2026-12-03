# Personal Customized Edition of nanobot

<p align="center">
  <!-- Keep these links. Translations will automatically update with the README. -->
  <a href="https://github.com/sammyne/oh-my-nanobot">中文</a> |
  <a href="https://www.readme-i18n.com/sammyne/oh-my-nanobot?lang=en">English</a>
</p>

This project is a personal customized edition based on [HKUDS/nanobot](https://github.com/HKUDS/nanobot), primarily extended with a built-in skill powered by [Tavily Search](https://github.com/tavily-ai/skills/tree/main/skills/tavily/search).

## 1. Environment
- docker 24.0.6, build ed223bc
- docker-compose v2.21.0

## 2. Quick Start

### 2.1. Build the Image

```bash
bash dockerize.sh
```

### 2.2. Generate Configuration Template

```bash
docker compose run --rm nanobot-cli onboard
```

### 2.3. Adjust Configuration

#### 2.3.1. .nanobot/config.json

Update configuration items as needed, paying special attention to:
- `agents.default.model`
- [Optional] `channel` to enable a channel
- `providers` configurations required by LLM services

#### 2.3.2. .env
Add the following configuration item:

Configuration Item | Description
------|-----------
`TAVILY_API_KEY` | API Key required by the Tavily search service, available at https://app.tavily.com/home

### 2.4. Start the Gateway

```bash
docker compose up -d nanobot-gateway
```

Afterwards, you can interact with nanobot through the configured channel.

## 3. File Descriptions
- Dockerfile and docker-compose.yml are modified from a copy of HKUDS/nanobot@v0.1.4.post2
- litellm-gateway is a version that uses the LiteLLM gateway for load-balancing LLM services

## 4. References
- https://github.com/HKUDS/nanobot
