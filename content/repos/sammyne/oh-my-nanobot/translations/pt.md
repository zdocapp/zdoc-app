# Edição personalizada do nanobot

<p align="center">
  <!-- Keep these links. Translations will automatically update with the README. -->
  <a href="https://github.com/sammyne/oh-my-nanobot">中文</a> |
  <a href="https://www.readme-i18n.com/sammyne/oh-my-nanobot?lang=en">English</a>
</p>

Este projeto é uma versão personalizada baseada em [HKUDS/nanobot](https://github.com/HKUDS/nanobot), estendida principalmente com uma habilidade integrada baseada em [Tavily Search](https://github.com/tavily-ai/skills/tree/main/skills/tavily/search).

## 1. Ambiente
- docker 24.0.6, build ed223bc
- docker-compose v2.21.0

## 2. Início rápido

### 2.1. Construir a imagem

```bash
bash dockerize.sh
```

### 2.2. Gerar modelo de configuração

```bash
docker compose run --rm nanobot-cli onboard
```

### 2.3. Ajustar configuração

#### 2.3.1. .nanobot/config.json

Atualize os itens de configuração conforme necessário, com atenção especial a:
- `agents.default.model`
- [Opcional] `channel` para habilitar um canal
- `providers` configurações exigidas pelos serviços de LLM

#### 2.3.2. .env
Adicione o seguinte item de configuração:

Item de configuração | Descrição
------|-----------
`TAVILY_API_KEY` | Chave de API necessária para o serviço de busca Tavily, que pode ser solicitada em https://app.tavily.com/home

### 2.4. Iniciar o gateway

```bash
docker compose up -d nanobot-gateway
```

Em seguida, você poderá interagir com o nanobot através do canal configurado.

## 3. Descrição dos arquivos
- Dockerfile e docker-compose.yml foram modificados a partir de uma cópia de HKUDS/nanobot@v0.1.4.post2
- litellm-gateway é uma versão que utiliza o gateway LiteLLM para balanceamento de carga de serviços de LLM

## 4. Referências
- https://github.com/HKUDS/nanobot
