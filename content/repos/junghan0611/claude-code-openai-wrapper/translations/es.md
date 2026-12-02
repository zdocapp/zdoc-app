# Claude Code OpenAI API Wrapper

Un wrapper compatible con la API de OpenAI para Claude Code que te permite usar Claude Code con cualquier biblioteca cliente de OpenAI. **Ahora impulsado por el Claude Agent SDK oficial v0.1.36** con autenticación y funciones mejoradas.

---

## Rama ko: Integración de Doom Emacs + gptel

<!-- Keep these links. Translations will automatically update with the README. -->
[Deutsch](https://zdoc.app/de/junghan0611/claude-code-openai-wrapper) | 
[English](https://zdoc.app/en/junghan0611/claude-code-openai-wrapper) | 
[Español](https://zdoc.app/es/junghan0611/claude-code-openai-wrapper) | 
[français](https://zdoc.app/fr/junghan0611/claude-code-openai-wrapper) | 
[日本語](https://zdoc.app/ja/junghan0611/claude-code-openai-wrapper) | 
[한국어](https://zdoc.app/ko/junghan0611/claude-code-openai-wrapper) | 
[Português](https://zdoc.app/pt/junghan0611/claude-code-openai-wrapper) | 
[Русский](https://zdoc.app/ru/junghan0611/claude-code-openai-wrapper) | 
[中文](https://zdoc.app/zh/junghan0611/claude-code-openai-wrapper)

> **Esta sección es específica del fork de la rama `ko`. Para las funciones del proyecto original, consulta más abajo.**

Este fork está optimizado para usuarios de **Doom Emacs + gptel** que desean utilizar la suscripción de tarifa plana de Claude Code a través de una API compatible con OpenAI.

### Inicio rápido (usuarios de gptel)

```bash
# Clone ko branch
git clone -b ko https://github.com/junghan0611/claude-code-openai-wrapper
cd claude-code-openai-wrapper

# Start with Nix (recommended)
nix develop
./run.sh

# Or with Poetry
poetry install && ./run.sh
```

### Configuración de gptel (Emacs)

```elisp
(setq gptel-claude-code-backend
      (gptel-make-openai "Claude-Code"
        :host "localhost:8000"
        :endpoint "/v1/chat/completions"
        :protocol "http"
        :stream t
        :key "not-needed"
        :models '((claude-sonnet-4-6
                   :description "Fast + intelligent, best value"
                   :capabilities (tool-use))
                  (claude-opus-4-6
                   :description "Most intelligent model"
                   :capabilities (tool-use))
                  (claude-sonnet-4-5-20250929
                   :description "Sonnet 4.5 legacy"
                   :capabilities (tool-use)))))

;; Enable Claude Code tools (Read, Write, Bash, WebSearch, etc.)
(advice-add 'gptel--request-data :around #'gptel--claude-code-add-enable-tools)
```

### Optimización de rendimiento (exclusivo de la rama ko)

Dos variables de entorno ofrecen una **respuesta ~57 % más rápida** (10 s → 4,3 s):

| Variable | Predeterminado | Efecto |
|----------|---------|--------|
| `CLAUDE_INDEPENDENT_MODE` | `true` | Desactiva MCP/plugins (-31 %) |
| `CLAUDE_MINIMAL_TOOLS` | `true` | Usa solo 8 herramientas principales (-39 %) |

**Herramientas principales conservadas:** Bash, Glob, Grep, Read, Edit, Write, WebFetch, WebSearch

### Características de la rama ko

- **Soporte para NixOS** mediante `flake.nix`
- **Optimizaciones de rendimiento** (Independent Mode, Minimal Tools)
- **Banner de inicio limpio** con visualización del modo
- **Seguimiento de incidencias bd (beads)** para el desarrollo

### Archivos relacionados

- Configuración de gptel: `~/sync/emacs/doomemacs-config/lisp/ai-gptel.el`
- Ejecutor Docker: `~/sync/emacs/doomemacs-config/docker/claude-wrapper/run.sh`
- Arquitectura: `docs/ARCHITECTURE_ANALYSIS.md`
- Registro de cambios: `CHANGELOG.md`

---

## Versión

**Versión actual:** 2.2.0
- **Página de inicio interactiva:** Explorador de API en la URL raíz con pruebas de endpoints en vivo
- **Anthropic Messages API:** Endpoint nativo `/v1/messages` junto al formato de OpenAI
- **Selección explícita de autenticación:** Nueva variable de entorno `CLAUDE_AUTH_METHOD` para controlar la autenticación
- **Corrección de ejecución de herramientas:** `enable_tools: true` ahora habilita correctamente las herramientas de Claude Code

**¿Actualizando desde v1.x?**
1. Obtén el código más reciente: `git pull origin main`
2. Actualiza las dependencias: `poetry install`
3. Reinicia el servidor — ¡eso es todo!

**Recursos de migración:**
- [MIGRATION_STATUS.md](./MIGRATION_STATUS.md) - Estado detallado de la migración a v2.0.0
- [UPGRADE_PLAN.md](./UPGRADE_PLAN.md) - Estrategia integral de migración y detalles técnicos

## Estado

🎉 **Listo para producción** - Todas las funciones principales funcionan y han sido probadas:
- ✅ Endpoint de completado de chat con el **Claude Agent SDK oficial v0.1.36**
- ✅ **Anthropic Messages API** (`/v1/messages`) para compatibilidad nativa
- ✅ Respuestas en streaming y sin streaming
- ✅ Compatibilidad total con el SDK de OpenAI
- ✅ **Página de inicio interactiva** con explorador de API
- ✅ **Autenticación multiprovider** (clave de API, Bedrock, Vertex AI, autenticación CLI)
- ✅ **Soporte para prompt del sistema** mediante opciones del SDK
- ✅ Soporte para selección de modelo con validación
- ✅ **Rápido por defecto** - Herramientas desactivadas para compatibilidad con OpenAI (5–10 veces más rápido)
- ✅ Uso opcional de herramientas (Read, Write, Bash, etc.) cuando se habilita explícitamente
- ✅ **Seguimiento de costos y tokens en tiempo real** desde el SDK
- ✅ **Continuidad de sesión** con historial de conversación entre solicitudes
- ✅ **Endpoints de gestión de sesiones** para control total de las sesiones
- ✅ Endpoints de salud, estado de autenticación y modelos
- ✅ **Modo de desarrollo** con recarga automática

## Características

### 🔥 **Compatibilidad de API principal**
- Endpoint `/v1/chat/completions` compatible con OpenAI
- Endpoint `/v1/messages` compatible con Anthropic
- Soporte para respuestas en streaming y sin streaming
- Compatible con el SDK de Python de OpenAI y todas las bibliotecas cliente de OpenAI
- Validación y selección automática de modelos

### 🛠 **Integración con Claude Agent SDK**
- **Integración oficial de Claude Agent SDK** (v0.1.18) 🆕
- **Seguimiento de costos en tiempo real** - costos reales desde los metadatos del SDK
- **Conteo preciso de tokens** - tokens de entrada/salida desde el SDK
- **Gestión de sesiones** - IDs de sesión adecuados y continuidad
- **Manejo de errores mejorado** con diagnósticos detallados de autenticación
- **Funciones modernas del SDK** - Las capacidades y mejoras más recientes

### 🔐 **Autenticación multiprovider**
- **Detección automática** del método de autenticación
- **Autenticación por CLI de Claude** - funciona con la configuración existente de `claude auth`
- **Clave de API directa** - variable de entorno `ANTHROPIC_API_KEY`
- **AWS Bedrock** - autenticación empresarial con credenciales de AWS
- **Google Vertex AI** - soporte para autenticación en GCP

### ⚡ **Funciones avanzadas**
- **Soporte para prompt del sistema** mediante opciones del SDK
- **Uso opcional de herramientas** - Habilita herramientas de Claude Code (Read, Write, Bash, etc.) cuando sea necesario
- **Modo rápido por defecto** - Herramientas desactivadas por defecto para compatibilidad con la API de OpenAI
- **Modo de desarrollo** con recarga automática (`uvicorn --reload`)
- **Protección interactiva por clave de API** - Seguridad opcional con tokens autogenerados
- **Registro completo** y capacidades de depuración

### 🌐 **Página de inicio interactiva**
- **Explorador de API** en la URL raíz (`http://localhost:8000/`)
- **Pruebas de endpoints en vivo** - Acordeones desplegables que obtienen datos en tiempo real
- **Selector de tema claro/oscuro** - Guarda la preferencia en localStorage
- **Copiar al portapapeles** - Copia en un clic para comandos de inicio rápido
- **Insignia de versión** y enlace a GitHub

## Inicio rápido

Empieza en menos de 2 minutos:

```bash
# 1. Clone and setup the wrapper
git clone https://github.com/RichardAtCT/claude-code-openai-wrapper
cd claude-code-openai-wrapper
poetry install  # Installs SDK with bundled Claude Code CLI

# 2. Authenticate (choose one method)
export ANTHROPIC_API_KEY=your-api-key  # Recommended
# OR use CLI auth: claude auth login

# 3. Start the server
poetry run uvicorn src.main:app --reload --port 8000

# 4. Test it works
poetry run python test_endpoints.py
```

🎉 **¡Eso es todo!** Tu API de Claude Code compatible con OpenAI está ejecutándose en `http://localhost:8000`

## Requisitos previos

1. **Python 3.10+**: Necesario para el servidor (compatible con Python 3.10, 3.11, 3.12, 3.13)

2. **Poetry**: Para la gestión de dependencias
   ```bash
   # Install Poetry (if not already installed)
   curl -sSL https://install.python-poetry.org | python3 -
   ```

3. **Autenticación**: Elige un método:
   - **Opción A**: Configurar variable de entorno (recomendado)
     ```bash
     export ANTHROPIC_API_KEY=your-api-key
     ```
   - **Opción B**: Autenticarse mediante CLI
     ```bash
     claude auth login
     ```
   - **Opción C**: Usar AWS Bedrock o Google Vertex AI (consulta la sección Configuración)

> **Nota:** La CLI de Claude Code viene incluida en el SDK (v0.1.36+). ¡No se requiere instalación separada de Node.js ni npm!

## Instalación

1. Clona el repositorio:
   ```bash
   git clone https://github.com/RichardAtCT/claude-code-openai-wrapper
   cd claude-code-openai-wrapper
   ```

2. Instala las dependencias con Poetry:
   ```bash
   poetry install
   ```

   Esto creará un entorno virtual e instalará todas las dependencias.

3. Configura el entorno:
   ```bash
   cp .env.example .env
   # Edit .env with your preferences
   ```

## Configuración

Edita el archivo `.env`:

```env
# Claude CLI path (usually just "claude")
CLAUDE_CLI_PATH=claude

# Explicit authentication method (optional)
# Options: cli, api_key, bedrock, vertex
# If not set, auto-detects based on available credentials
# CLAUDE_AUTH_METHOD=cli

# Optional API key for client authentication
# If not set, server will prompt for interactive API key protection on startup
# API_KEY=your-optional-api-key

# Server port
PORT=8000

# Timeout in milliseconds
MAX_TIMEOUT=600000

# CORS origins
CORS_ORIGINS=["*"]

# Working directory for Claude Code (optional)
# If not set, uses an isolated temporary directory for security
# CLAUDE_CWD=/path/to/your/workspace
```

### 📁 **Configuración del directorio de trabajo**

Por defecto, Claude Code se ejecuta en un **directorio temporal aislado** para evitar que acceda al código fuente del wrapper. Esto mejora la seguridad asegurando que Claude Code solo tenga acceso al espacio de trabajo que tú decidas.

**Opciones de configuración:**

1. **Predeterminado (Recomendado)**: Crea automáticamente un espacio de trabajo temporal aislado
   ```bash
   # No configuration needed - secure by default
   poetry run python main.py
   ```

2. **Directorio personalizado**: Define un directorio de trabajo específico
   ```bash
   export CLAUDE_CWD=/path/to/your/project
   poetry run python main.py
   ```

3. **Mediante archivo .env**: Añade a tu archivo `.env`
   ```env
   CLAUDE_CWD=/home/user/my-workspace
   ```

**Notas importantes:**
- El directorio temporal se limpia automáticamente cuando el servidor se detiene
- Esto evita que Claude Code modifique accidentalmente el propio código del wrapper
- Compatible entre plataformas (Windows, macOS, Linux)

### 🔐 **Configuración de seguridad de la API**

El servidor admite **protección interactiva por clave de API** para un acceso remoto seguro:

1. **Sin clave de API configurada**: El servidor pregunta "Enable API key protection? (y/N)" al iniciar
   - Elige **No** (predeterminado): El servidor se ejecuta sin autenticación
   - Elige **Yes**: El servidor genera y muestra una clave de API segura

2. **Clave de API de entorno configurada**: Usa la variable `API_KEY` configurada sin preguntar

```bash
# Example: Interactive protection enabled
poetry run python main.py

# Output:
# ============================================================
# 🔐 API Endpoint Security Configuration
# ============================================================
# Would you like to protect your API endpoint with an API key?
# This adds a security layer when accessing your server remotely.
# 
# Enable API key protection? (y/N): y
# 
# 🔑 API Key Generated!
# ============================================================
# API Key: Xf8k2mN9-vLp3qR5_zA7bW1cE4dY6sT0uI
# ============================================================
# 📋 IMPORTANT: Save this key - you'll need it for API calls!
#    Example usage:
#    curl -H "Authorization: Bearer Xf8k2mN9-vLp3qR5_zA7bW1cE4dY6sT0uI" \
#         http://localhost:8000/v1/models
# ============================================================
```

**Perfecto para:**
- 🏠 **Desarrollo local** - No requiere autenticación
- 🌐 **Acceso remoto** - Asegurado con tokens generados
- 🔒 **VPN/Tailscale** - Añade una capa de seguridad para endpoints remotos

### 🛡️ **Limitación de tasa (Rate Limiting)**

La limitación de tasa integrada protege contra abusos y garantiza un uso justo:

- **Chat Completions** (`/v1/chat/completions`): 10 solicitudes/minuto
- **Solicitudes de depuración** (`/v1/debug/request`): 2 solicitudes/minuto
- **Estado de autenticación** (`/v1/auth/status`): 10 solicitudes/minuto
- **Comprobación de salud** (`/health`): 30 solicitudes/minuto

Los límites de tasa se aplican por dirección IP mediante un algoritmo de ventana fija. Cuando se exceden, la API devuelve HTTP 429 con una respuesta de error estructurada:

```json
{
  "error": {
    "message": "Rate limit exceeded. Try again in 60 seconds.",
    "type": "rate_limit_exceeded",
    "code": "too_many_requests",
    "retry_after": 60
  }
}
```

Configura la limitación de tasa mediante variables de entorno:

```bash
RATE_LIMIT_ENABLED=true
RATE_LIMIT_CHAT_PER_MINUTE=10
RATE_LIMIT_DEBUG_PER_MINUTE=2
RATE_LIMIT_AUTH_PER_MINUTE=10
RATE_LIMIT_HEALTH_PER_MINUTE=30
```

## Ejecutar el servidor

1. Verifica que Claude Code esté instalado y funcionando:
   ```bash
   claude --version
   claude --print --model claude-haiku-4-5-20251001 "Hello"  # Test with fastest model
   ```

2. Inicia el servidor:

   **Modo de desarrollo (recomendado - recarga automáticamente con los cambios):**
   ```bash
   poetry run uvicorn src.main:app --reload --port 8000
   ```

   **Modo de producción:**
   ```bash
   poetry run python main.py
   ```

   **Opciones de puerto para el modo de producción:**
   - Predeterminado: Usa el puerto 8000 (o `PORT` de `.env`)
   - Si el puerto está ocupado, busca automáticamente el siguiente puerto disponible
   - Especificar puerto personalizado: `poetry run python main.py 9000`
   - Definir en el entorno: `PORT=9000 poetry run python main.py`

## Docker

Construye y ejecuta el wrapper en un contenedor Docker.

### Construcción

```bash
docker build -t claude-wrapper:latest .
```

### Ejecución

**Producción:**
```bash
docker run -d -p 8000:8000 \
  -v ~/.claude:/root/.claude \
  --name claude-wrapper \
  claude-wrapper:latest
```

**Con espacio de trabajo personalizado:**
```bash
docker run -d -p 8000:8000 \
  -v ~/.claude:/root/.claude \
  -v /path/to/project:/workspace \
  -e CLAUDE_CWD=/workspace \
  claude-wrapper:latest
```

**Desarrollo (recarga en caliente):**
```bash
docker run -d -p 8000:8000 \
  -v ~/.claude:/root/.claude \
  -v $(pwd):/app \
  claude-wrapper:latest \
  poetry run uvicorn src.main:app --host 0.0.0.0 --port 8000 --reload
```

### Docker Compose

```yaml
version: '3.8'
services:
  claude-wrapper:
    build: .
    ports:
      - "8000:8000"
    volumes:
      - ~/.claude:/root/.claude
    environment:
      - PORT=8000
      - MAX_TIMEOUT=600
    restart: unless-stopped
```

Ejecutar: `docker-compose up -d` | Detener: `docker-compose down`

### Variables de entorno

| Variable | Descripción | Predeterminado |
|----------|-------------|---------|
| `PORT` | Puerto del servidor | `8000` |
| `MAX_TIMEOUT` | Tiempo de espera de solicitud (segundos) | `300` |
| `CLAUDE_CWD` | Directorio de trabajo | temp dir |
| `CLAUDE_AUTH_METHOD` | Método de autenticación: `cli`, `api_key`, `bedrock`, `vertex` | auto-detect |
| `ANTHROPIC_API_KEY` | Clave de API directa | - |
| `API_KEYS` | Claves de API de cliente separadas por comas | - |

### Gestión

```bash
docker logs -f claude-wrapper        # View logs
docker stop claude-wrapper           # Stop
docker start claude-wrapper          # Start
docker rm claude-wrapper             # Remove
```

### Prueba

```bash
curl http://localhost:8000/health
curl http://localhost:8000/v1/models
```

## Ejemplos de uso

### Usando curl

```bash
# Basic chat completion (no auth)
curl -X POST http://localhost:8000/v1/chat/completions \
  -H "Content-Type: application/json" \
  -d '{
    "model": "claude-sonnet-4-5-20250929",
    "messages": [
      {"role": "user", "content": "What is 2 + 2?"}
    ]
  }'

# With API key protection (when enabled)
curl -X POST http://localhost:8000/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer your-generated-api-key" \
  -d '{
    "model": "claude-sonnet-4-5-20250929",
    "messages": [
      {"role": "user", "content": "Write a Python hello world script"}
    ],
    "stream": true
  }'
```

### Usando OpenAI Python SDK

```python
from openai import OpenAI

# Configure client (automatically detects auth requirements)
client = OpenAI(
    base_url="http://localhost:8000/v1",
    api_key="your-api-key-if-required"  # Only needed if protection enabled
)

# Alternative: Let examples auto-detect authentication
# The wrapper's example files automatically check server auth status

# Basic chat completion
response = client.chat.completions.create(
    model="claude-sonnet-4-5-20250929",
    messages=[
        {"role": "system", "content": "You are a helpful assistant."},
        {"role": "user", "content": "What files are in the current directory?"}
    ]
)

print(response.choices[0].message.content)
# Output: Fast response without tool usage (default behaviour)

# Enable tools when you need them (e.g., to read files)
response = client.chat.completions.create(
    model="claude-sonnet-4-5-20250929",
    messages=[
        {"role": "user", "content": "What files are in the current directory?"}
    ],
    extra_body={"enable_tools": True}  # Enable tools for file access
)
print(response.choices[0].message.content)
# Output: Claude will actually read your directory and list the files!

# Check real costs and tokens
print(f"Cost: ${response.usage.total_tokens * 0.000003:.6f}")  # Real cost tracking
print(f"Tokens: {response.usage.total_tokens} ({response.usage.prompt_tokens} + {response.usage.completion_tokens})")

# Streaming
stream = client.chat.completions.create(
    model="claude-sonnet-4-5-20250929",
    messages=[
        {"role": "user", "content": "Explain quantum computing"}
    ],
    stream=True
)

for chunk in stream:
    if chunk.choices[0].delta.content:
        print(chunk.choices[0].delta.content, end="")
```

## Modelos compatibles

Todos los modelos de Claude hasta febrero de 2026 son compatibles:

### Claude 4.6 (Más reciente - febrero de 2026)
- **`claude-sonnet-4-6`** ⭐ Mejor relación calidad-precio - Rápido e inteligente, búsqueda agéntica, $3/$15 por millón de tokens
- **`claude-opus-4-6`** 🎯 Más inteligente - Contexto de 200K/1M, salida de 128K, pensamiento adaptativo

### Familia Claude 4.5 (Otoño de 2025)
- **`claude-sonnet-4-5-20250929`** - Modelo sólido para programación, rápido
- **`claude-haiku-4-5-20251001`** ⚡ El más rápido - Inteligencia cercana a la frontera al menor costo

### Modelos anteriores
- `claude-opus-4-5-20251101` - Opus 4.5 (noviembre de 2025)
- `claude-opus-4-1-20250805` - Opus 4.1
- `claude-opus-4-20250514` / `claude-sonnet-4-20250514` - Familia 4.0 original

**Nota:** El parámetro `model` se pasa a Claude Code mediante la selección de modelo del SDK.

## Continuidad de sesión 🆕

El wrapper ahora admite **continuidad de sesión**, lo que te permite mantener el contexto de la conversación a lo largo de múltiples solicitudes. Esta es una función potente que va más allá de la API estándar de OpenAI.

### Cómo funciona

- **Modo sin estado** (predeterminado): Cada solicitud es independiente, igual que en la API estándar de OpenAI
- **Modo de sesión**: Incluye un `session_id` para mantener el historial de conversación entre solicitudes

### Usar sesiones con OpenAI SDK

```python
import openai

client = openai.OpenAI(
    base_url="http://localhost:8000/v1",
    api_key="not-needed"
)

# Start a conversation with session continuity
response1 = client.chat.completions.create(
    model="claude-sonnet-4-5-20250929",
    messages=[
        {"role": "user", "content": "Hello! My name is Alice and I'm learning Python."}
    ],
    extra_body={"session_id": "my-learning-session"}
)

# Continue the conversation - Claude remembers the context
response2 = client.chat.completions.create(
    model="claude-sonnet-4-5-20250929",
    messages=[
        {"role": "user", "content": "What's my name and what am I learning?"}
    ],
    extra_body={"session_id": "my-learning-session"}  # Same session ID
)
# Claude will remember: "Your name is Alice and you're learning Python."
```

### Usar sesiones con curl

```bash
# First message (add -H "Authorization: Bearer your-key" if auth enabled)
curl -X POST http://localhost:8000/v1/chat/completions \
  -H "Content-Type: application/json" \
  -d '{
    "model": "claude-sonnet-4-5-20250929",
    "messages": [{"role": "user", "content": "My favourite color is blue."}],
    "session_id": "my-session"
  }'

# Follow-up message - context is maintained
curl -X POST http://localhost:8000/v1/chat/completions \
  -H "Content-Type: application/json" \
  -d '{
    "model": "claude-sonnet-4-5-20250929",
    "messages": [{"role": "user", "content": "What's my favourite color?"}],
    "session_id": "my-session"
  }'
```

### Gestión de sesiones

El wrapper ofrece endpoints para gestionar las sesiones activas:

- `GET /v1/sessions` - Listar todas las sesiones activas
- `GET /v1/sessions/{session_id}` - Obtener detalles de una sesión
- `DELETE /v1/sessions/{session_id}` - Eliminar una sesión
- `GET /v1/sessions/stats` - Obtener estadísticas de sesiones

```bash
# List active sessions
curl http://localhost:8000/v1/sessions

# Get session details
curl http://localhost:8000/v1/sessions/my-session

# Delete a session
curl -X DELETE http://localhost:8000/v1/sessions/my-session
```

### Características de sesión

- **Expiración automática**: Las sesiones caducan tras 1 hora de inactividad
- **Soporte de streaming**: La continuidad de sesión funciona tanto con solicitudes en streaming como sin streaming
- **Persistencia en memoria**: El historial completo de la conversación se mantiene dentro de la sesión
- **Almacenamiento eficiente**: Solo se mantienen en memoria las sesiones activas

### Ejemplos

Consulta `examples/session_continuity.py` para ver ejemplos completos en Python y `examples/session_curl_example.sh` para ejemplos con curl.

## Endpoints de la API

### Endpoints principales
- `GET /` - Página de inicio interactiva con explorador de API
- `POST /v1/chat/completions` - Completado de chat compatible con OpenAI (admite `session_id`)
- `POST /v1/messages` - Endpoint de mensajes compatible con Anthropic
- `GET /v1/models` - Listar modelos disponibles
- `GET /v1/auth/status` - Comprobar estado de autenticación y configuración
- `GET /version` - Obtener versión de la API
- `GET /health` - Endpoint de comprobación de salud

### Endpoints de gestión de sesiones 🆕
- `GET /v1/sessions` - Listar todas las sesiones activas
- `GET /v1/sessions/{session_id}` - Obtener información detallada de la sesión
- `DELETE /v1/sessions/{session_id}` - Eliminar una sesión específica
- `GET /v1/sessions/stats` - Obtener estadísticas del gestor de sesiones

## Limitaciones y hoja de ruta

### 🚫 **Limitaciones actuales**
- **Las imágenes en los mensajes** se convierten en marcadores de posición de texto
- **Function calling** no compatible (las herramientas funcionan automáticamente según los prompts)
- **Parámetros de OpenAI** aún no mapeados: `temperature`, `top_p`, `max_tokens`, `logit_bias`, `presence_penalty`, `frequency_penalty`
- **Respuestas múltiples** (`n > 1`) no compatibles

### 🛣 **Mejoras planificadas** 
- [ ] **Configuración de herramientas** - endpoints para herramientas permitidas/no permitidas  
- [ ] **Mapeo de parámetros de OpenAI** - soporte para `temperature`, `top_p`, `max_tokens`
- [ ] **Streaming mejorado** - mejor manejo de fragmentos
- [ ] **Integración MCP** - soporte para servidores del Protocolo de Contexto de Modelo

### ✅ **Mejoras recientes (v2.2.0)**
- **Página de inicio interactiva**: Explorador de API con pruebas de endpoints en vivo
- **Anthropic Messages API**: Endpoint nativo `/v1/messages`
- **Selección explícita de autenticación**: Variable de entorno `CLAUDE_AUTH_METHOD`
- **Corrección de ejecución de herramientas**: `enable_tools: true` ahora funciona correctamente

### ✅ **Funciones de v2.0.0 - v2.1.0**
- Claude Agent SDK v0.1.36 con CLI incluida
- Autenticación multiprovider (CLI, clave de API, Bedrock, Vertex AI)
- Continuidad y gestión de sesiones
- Seguimiento de costos y tokens en tiempo real
- Soporte para prompt del sistema

## Solución de problemas

1. **Claude CLI no encontrado**:
   ```bash
   # Check Claude is in PATH
   which claude
   # Update CLAUDE_CLI_PATH in .env if needed
   ```

2. **Errores de autenticación**:
   ```bash
   # Test authentication with fastest model
   claude --print --model claude-haiku-4-5-20251001 "Hello"
   # If this fails, re-authenticate if needed
   ```

3. **Errores de tiempo de espera**:
   - Aumenta `MAX_TIMEOUT` en `.env`
   - Nota: Claude Code puede tardar en solicitudes complejas

## Pruebas

### 🧪 **Suite de pruebas rápida**
Prueba todos los endpoints con un script sencillo:
```bash
# Make sure server is running first
poetry run python test_endpoints.py
```

### 📝 **Suite de pruebas básica**
Ejecuta la suite de pruebas completa:
```bash
# Make sure server is running first  
poetry run python test_basic.py

# With API key protection enabled, set TEST_API_KEY:
TEST_API_KEY=your-generated-key poetry run python test_basic.py
```

La suite de pruebas detecta automáticamente si la protección por clave de API está habilitada y ofrece indicaciones útiles para proporcionar la autenticación necesaria.

### 🔍 **Prueba de autenticación**
Comprueba el estado de autenticación:
```bash
curl http://localhost:8000/v1/auth/status | python -m json.tool
```

### ⚙️ **Herramientas de desarrollo**
```bash
# Install development dependencies
poetry install --with dev

# Format code
poetry run black .

# Run full tests (when implemented)
poetry run pytest tests/
```

### ✅ **Resultados esperados**
Todas las pruebas deberían mostrar:
- **4/4 pruebas de endpoints aprobadas**
- **4/4 pruebas básicas aprobadas** 
- **Método de autenticación detectado** (claude_cli, anthropic, bedrock o vertex)
- **Seguimiento de costos real** (p. ej., $0.001-0.005 por llamada de prueba)
- **Conteos de tokens precisos** desde los metadatos del SDK

## Cumplimiento de los términos

Este wrapper está diseñado para cumplir con los [Términos de Servicio de Anthropic](https://www.anthropic.com/legal).

### Requisitos para los usuarios

> **Importante:** Debes tener tu propia suscripción válida de Claude o acceso a la API para usar este wrapper.

- **Suscripción Claude Pro o Max** - Para autenticación por CLI (`claude auth login`)
- **Clave de API de Anthropic** - Disponible en [platform.claude.com](https://platform.claude.com)
- **AWS Bedrock o Google Vertex AI** - Para autenticación empresarial en la nube

Este wrapper no proporciona acceso a Claude; ofrece una interfaz compatible con OpenAI para los servicios de Claude a los que ya tienes acceso.

### Cómo funciona este wrapper

- **Usa el Claude Agent SDK oficial** - El mismo SDK que Anthropic proporciona a los desarrolladores
- **Cada usuario se autentica individualmente** - Sin compartir ni agrupar credenciales
- **Solo traducción de formato** - Convierte solicitudes en formato OpenAI a llamadas del SDK de Claude
- **Sin reventa** - Los usuarios acceden a Claude mediante sus propias suscripciones o claves de API

### Uso personal vs. comercial

| Caso de uso | Autenticación recomendada | Notas |
|----------|---------------------------|-------|
| Proyectos personales | Autenticación CLI (Pro/Max) o clave de API | Aceptable a escala moderada |
| Empresarial/Comercial | Clave de API, Bedrock o Vertex AI | Usa [platform.claude.com](https://platform.claude.com) |
| Aplicaciones a gran escala | Bedrock o Vertex AI | Se recomienda autenticación empresarial |

**Nota sobre planes de consumo:** Las suscripciones Claude Pro y Max están diseñadas principalmente para un uso individual e interactivo. Utilizarlas mediante wrappers o implementaciones automatizadas es aceptable para proyectos personales a escala moderada. Para uso empresarial o aplicaciones que escalan significativamente, las ofertas comerciales de API de Anthropic en [platform.claude.com](https://platform.claude.com) son más adecuadas.

### Métodos de autenticación

| Método | Términos | Cumplimiento |
|--------|-------|------------|
| `ANTHROPIC_API_KEY` | Commercial Terms | Permitido explícitamente para acceso programático |
| AWS Bedrock | Commercial Terms | Permitido explícitamente para acceso programático |
| Google Vertex AI | Commercial Terms | Permitido explícitamente para acceso programático |
| CLI Auth (Pro/Max) | Consumer Terms | Usa el SDK oficial con métodos de autenticación oficiales |

### Nota sobre autenticación CLI

Usar la autenticación CLI (`claude auth login`) con este wrapper es funcionalmente equivalente a usar Claude Code directamente: ambos emplean el Claude Agent SDK con tu suscripción personal. Anthropic proporciona el SDK con soporte de autenticación CLI, y este wrapper simplemente ofrece un formato de interfaz alternativo.

### Lo que este wrapper NO hace

- No comparte ni agrupa credenciales entre usuarios
- No incluye ni expone claves de API ni credenciales
- No revende el acceso a la API
- No entrena modelos de IA competidores
- No realiza scraping ni recolección de datos
- No omite la autenticación ni los límites de tasa

### Responsabilidades del usuario

Al usar este wrapper, aceptas:
- Cumplir con los [Términos de Servicio de Anthropic](https://www.anthropic.com/legal/consumer-terms)
- Cumplir con la [Política de Uso de Anthropic](https://www.anthropic.com/legal/aup)
- Usar tu propia suscripción válida de Claude o acceso a la API
- No compartir tus credenciales con terceros
- Usar acceso comercial a la API para aplicaciones empresariales

### Aviso legal

Este es un proyecto independiente de código abierto, no afiliado ni respaldado por Anthropic. Los usuarios son responsables de garantizar que su propio uso cumpla con los términos de Anthropic. Anthropic se reserva el derecho de modificar sus Términos de Servicio en cualquier momento.

En caso de duda, utiliza la autenticación con `ANTHROPIC_API_KEY`, que está explícitamente permitida para el acceso programático bajo los Commercial Terms.

Para consultar los términos oficiales de Anthropic, visita:
- [Política de Uso (Usage Policy)](https://www.anthropic.com/legal/aup)
- [Términos para Consumidores (Consumer Terms)](https://www.anthropic.com/legal/consumer-terms)
- [Términos Comerciales (Commercial Terms)](https://www.anthropic.com/legal/commercial-terms)

## Licencia

Licencia MIT

## Contribuir

¡Las contribuciones son bienvenidas! Por favor, abre un issue o envía un pull request.
