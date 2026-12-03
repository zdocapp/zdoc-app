# Edición personalizada de nanobot

<p align="center">
  <!-- Keep these links. Translations will automatically update with the README. -->
  <a href="https://github.com/sammyne/oh-my-nanobot">中文</a> |
  <a href="https://www.readme-i18n.com/sammyne/oh-my-nanobot?lang=en">English</a>
</p>

Este proyecto es una versión personalizada basada en [HKUDS/nanobot](https://github.com/HKUDS/nanobot), ampliada principalmente con una habilidad integrada basada en [Tavily Search](https://github.com/tavily-ai/skills/tree/main/skills/tavily/search).

## 1. Entorno
- docker 24.0.6, build ed223bc
- docker-compose v2.21.0

## 2. Inicio rápido

### 2.1. Construir la imagen

```bash
bash dockerize.sh
```

### 2.2. Generar la plantilla de configuración

```bash
docker compose run --rm nanobot-cli onboard
```

### 2.3. Ajustar la configuración

#### 2.3.1. .nanobot/config.json

Actualice los elementos de configuración según sea necesario, prestando especial atención a:
- `agents.default.model`
- [Opcional] `channel` para habilitar un canal
- `providers` configuraciones de las que depende el servicio LLM

#### 2.3.2. .env
Agregue el siguiente elemento de configuración:

Elemento de configuración | Descripción
------|-----------
`TAVILY_API_KEY` | Clave API requerida por el servicio de búsqueda Tavily, disponible en https://app.tavily.com/home

### 2.4. Iniciar la pasarela

```bash
docker compose up -d nanobot-gateway
```

Posteriormente, podrá interactuar con nanobot a través del canal configurado.

## 3. Descripción de archivos
- Dockerfile y docker-compose.yml se han modificado a partir de una copia de HKUDS/nanobot@v0.1.4.post2
- litellm-gateway es una versión que utiliza la pasarela LiteLLM para el balanceo de carga de servicios LLM

## 4. Referencias
- https://github.com/HKUDS/nanobot
