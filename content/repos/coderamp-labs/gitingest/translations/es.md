# Gitingest

[![Captura de pantalla de la página principal de Gitingest](https://raw.githubusercontent.com/coderamp-labs/gitingest/refs/heads/main/docs/frontpage.png)](https://gitingest.com)

<!-- Badges -->
<!-- markdownlint-disable MD033 -->
<p align="center">
  <!-- row 1 — install & compat -->
  <a href="https://pypi.org/project/gitingest"><img src="https://img.shields.io/pypi/v/gitingest.svg" alt="PyPI"></a>
  <a href="https://pypi.org/project/gitingest"><img src="https://img.shields.io/pypi/pyversions/gitingest.svg" alt="Python Versions"></a>
  <br>
  <!-- row 2 — quality & community -->
  <a href="https://github.com/coderamp-labs/gitingest/actions/workflows/ci.yml?query=branch%3Amain"><img src="https://github.com/coderamp-labs/gitingest/actions/workflows/ci.yml/badge.svg?branch=main" alt="CI"></a>

  <a href="https://github.com/astral-sh/ruff"><img src="https://img.shields.io/endpoint?url=https://raw.githubusercontent.com/astral-sh/ruff/main/assets/badge/v2.json" alt="Ruff"></a>
  <a href="https://scorecard.dev/viewer/?uri=github.com/coderamp-labs/gitingest"><img src="https://api.scorecard.dev/projects/github.com/coderamp-labs/gitingest/badge" alt="OpenSSF Scorecard"></a>
  <br>
  <a href="https://github.com/coderamp-labs/gitingest/blob/main/LICENSE"><img src="https://img.shields.io/github/license/coderamp-labs/gitingest.svg" alt="License"></a>
  <a href="https://pepy.tech/project/gitingest"><img src="https://pepy.tech/badge/gitingest" alt="Downloads"></a>
  <a href="https://github.com/coderamp-labs/gitingest"><img src="https://img.shields.io/github/stars/coderamp-labs/gitingest" alt="GitHub Stars"></a>
  <a href="https://discord.com/invite/zerRaGK9EC"><img src="https://img.shields.io/badge/Discord-Join_chat-5865F2?logo=discord&logoColor=white" alt="Discord"></a>
  <br>
  <a href="https://trendshift.io/repositories/13519"><img src="https://trendshift.io/api/badge/repositories/13519" alt="Trendshift" height="50"></a>
</p>
<!-- markdownlint-enable MD033 -->

Convierte cualquier repositorio Git en un extracto de texto amigable para prompts de LLMs.

También puedes reemplazar `hub` por `ingest` en cualquier URL de GitHub para acceder al resumen correspondiente.

<!-- Extensions -->
[gitingest.com](https://gitingest.com) · [Extensión de Chrome](https://chromewebstore.google.com/detail/adfjahbijlkjfoicpjkhjicpjpjfaood) · [Complemento de Firefox](https://addons.mozilla.org/firefox/addon/gitingest)

<!-- Languages -->
[Deutsch](https://www.readme-i18n.com/coderamp-labs/gitingest?lang=de) |
[Español](https://www.readme-i18n.com/coderamp-labs/gitingest?lang=es) |
[Français](https://www.readme-i18n.com/coderamp-labs/gitingest?lang=fr) |
[日本語](https://www.readme-i18n.com/coderamp-labs/gitingest?lang=ja) |
[한국어](https://www.readme-i18n.com/coderamp-labs/gitingest?lang=ko) |
[Português](https://www.readme-i18n.com/coderamp-labs/gitingest?lang=pt) |
[Русский](https://www.readme-i18n.com/coderamp-labs/gitingest?lang=ru) |
[中文](https://www.readme-i18n.com/coderamp-labs/gitingest?lang=zh)

## 🚀 Características

- **Contexto de código sencillo**: Obtén un resumen en texto a partir de la URL de un repositorio Git o un directorio
- **Formato inteligente**: Formato de salida optimizado para prompts de LLMs
- **Estadísticas sobre**:
  - Estructura de archivos y directorios
  - Tamaño del extracto
  - Conteo de tokens
- **Herramienta CLI**: Ejecútala como un comando de shell
- **Paquete de Python**: Impórtalo en tu código

## 📚 Requisitos

- Python 3.8+
- Para repositorios privados: Un Token de Acceso Personal (PAT) de GitHub. [¡Genera tu token **aquí**!](https://github.com/settings/tokens/new?description=gitingest&scopes=repo)

### 📦 Instalación

Gitingest está disponible en [PyPI](https://pypi.org/project/gitingest/).
Puedes instalarlo usando `pip`:

```bash
pip install gitingest
```

o

```bash
pip install gitingest[server]
```

para incluir las dependencias del servidor para autoalojamiento.

Sin embargo, puede ser buena idea usar `pipx` para instalarlo.
Puedes instalar `pipx` usando tu gestor de paquetes preferido.

```bash
brew install pipx
apt install pipx
scoop install pipx
...
```

Si estás usando pipx por primera vez, ejecuta:

```bash
pipx ensurepath
```

```bash
# install gitingest
pipx install gitingest
```

## 🧩 Uso de la extensión del navegador

<!-- markdownlint-disable MD033 -->
<a href="https://chromewebstore.google.com/detail/adfjahbijlkjfoicpjkhjicpjpjfaood" target="_blank" title="Obtener la extensión Gitingest en Chrome Web Store"><img height="48" src="https://github.com/user-attachments/assets/20a6e44b-fd46-4e6c-8ea6-aad436035753" alt="Disponible en Chrome Web Store" /></a>
<a href="https://addons.mozilla.org/firefox/addon/gitingest" target="_blank" title="Obtener la extensión Gitingest en Firefox Add-ons"><img height="48" src="https://github.com/user-attachments/assets/c0e99e6b-97cf-4af2-9737-099db7d3538b" alt="Obtener el complemento para Firefox" /></a>
<a href="https://microsoftedge.microsoft.com/addons/detail/nfobhllgcekbmpifkjlopfdfdmljmipf" target="_blank" title="Obtener la extensión Gitingest en Microsoft Edge Add-ons"><img height="48" src="https://github.com/user-attachments/assets/204157eb-4cae-4c0e-b2cb-db514419fd9e" alt="Obtener en Edge Add-ons" /></a>
<!-- markdownlint-enable MD033 -->

La extensión es de código abierto en [lcandy2/gitingest-extension](https://github.com/lcandy2/gitingest-extension).

Los issues y solicitudes de funciones son bienvenidos en el repositorio.

## 💡 Uso en línea de comandos

La herramienta de línea de comandos `gitingest` te permite analizar bases de código y crear un volcado de texto con su contenido.

```bash
# Basic usage (writes to digest.txt by default)
gitingest /path/to/directory

# From URL
gitingest https://github.com/coderamp-labs/gitingest

# or from specific subdirectory
gitingest https://github.com/coderamp-labs/gitingest/tree/main/src/gitingest/utils
```

Para repositorios privados, usa la opción `--token/-t`.

```bash
# Get your token from https://github.com/settings/personal-access-tokens
gitingest https://github.com/username/private-repo --token github_pat_...

# Or set it as an environment variable
export GITHUB_TOKEN=github_pat_...
gitingest https://github.com/username/private-repo

# Include repository submodules
gitingest https://github.com/username/repo-with-submodules --include-submodules
```

Por defecto, los archivos listados en `.gitignore` se omiten. Usa `--include-gitignored` si necesitas esos archivos en el resumen.

Por defecto, el resumen se escribe en un archivo de texto (`digest.txt`) en tu directorio de trabajo actual. Puedes personalizar la salida de dos maneras:

- Usa `--output/-o <filename>` para escribir en un archivo específico.
- Usa `--output/-o -` para imprimir directamente a `STDOUT` (útil para encadenar con otras herramientas).

Consulta más opciones y detalles de uso con:

```bash
gitingest --help
```

## 🐍 Uso como paquete de Python

```python
# Synchronous usage
from gitingest import ingest

summary, tree, content = ingest("path/to/directory")

# or from URL
summary, tree, content = ingest("https://github.com/coderamp-labs/gitingest")

# or from a specific subdirectory
summary, tree, content = ingest("https://github.com/coderamp-labs/gitingest/tree/main/src/gitingest/utils")
```

Para repositorios privados, puedes pasar un token:

```python
# Using token parameter
summary, tree, content = ingest("https://github.com/username/private-repo", token="github_pat_...")

# Or set it as an environment variable
import os
os.environ["GITHUB_TOKEN"] = "github_pat_..."
summary, tree, content = ingest("https://github.com/username/private-repo")

# Include repository submodules
summary, tree, content = ingest("https://github.com/username/repo-with-submodules", include_submodules=True)
```

Por defecto, esto no escribirá un archivo, pero puede habilitarse con el argumento `output`.

```python
# Asynchronous usage
from gitingest import ingest_async
import asyncio

result = asyncio.run(ingest_async("path/to/directory"))
```

### Uso en Jupyter Notebook

```python
from gitingest import ingest_async

# Use await directly in Jupyter
summary, tree, content = await ingest_async("path/to/directory")

```

Esto se debe a que los notebooks de Jupyter son asíncronos por defecto.

## 🐳 Autoalojamiento

### Usando Docker

1. Construye la imagen:

   ``` bash
   docker build -t gitingest .
   ```

2. Ejecuta el contenedor:

   ``` bash
   docker run -d --name gitingest -p 8000:8000 gitingest
   ```

La aplicación estará disponible en `http://localhost:8000`.

Si la alojas en un dominio, puedes especificar los nombres de host permitidos mediante la variable de entorno `ALLOWED_HOSTS`.

   ```bash
   # Default: "gitingest.com, *.gitingest.com, localhost, 127.0.0.1".
   ALLOWED_HOSTS="example.com, localhost, 127.0.0.1"
   ```

### Variables de entorno

La aplicación puede configurarse utilizando las siguientes variables de entorno:

- **ALLOWED_HOSTS**: Lista separada por comas de nombres de host permitidos (por defecto: "gitingest.com, *.gitingest.com, localhost, 127.0.0.1")
- **GITINGEST_METRICS_ENABLED**: Habilita el servidor de métricas de Prometheus (establece cualquier valor para habilitar)
- **GITINGEST_METRICS_HOST**: Host para el servidor de métricas (por defecto: "127.0.0.1")
- **GITINGEST_METRICS_PORT**: Puerto para el servidor de métricas (por defecto: "9090")
- **GITINGEST_SENTRY_ENABLED**: Habilita el seguimiento de errores de Sentry (establece cualquier valor para habilitar)
- **GITINGEST_SENTRY_DSN**: DSN de Sentry (obligatorio si Sentry está habilitado)
- **GITINGEST_SENTRY_TRACES_SAMPLE_RATE**: Tasa de muestreo para datos de rendimiento (por defecto: "1.0", rango: 0.0-1.0)
- **GITINGEST_SENTRY_PROFILE_SESSION_SAMPLE_RATE**: Tasa de muestreo para sesiones de perfilado (por defecto: "1.0", rango: 0.0-1.0)
- **GITINGEST_SENTRY_PROFILE_LIFECYCLE**: Modo de ciclo de vida del perfilado (por defecto: "trace")
- **GITINGEST_SENTRY_SEND_DEFAULT_PII**: Enviar información de identificación personal por defecto (por defecto: "true")
- **S3_ALIAS_HOST**: URL pública/CDN para acceder a recursos de S3 (por defecto: "127.0.0.1:9000/gitingest-bucket")
- **S3_DIRECTORY_PREFIX**: Prefijo opcional para rutas de archivos S3 (si se establece, antepone este valor a todas las rutas S3)

### Usando Docker Compose

El proyecto incluye un archivo `compose.yml` que te permite ejecutar fácilmente la aplicación tanto en entornos de desarrollo como de producción.

#### Estructura del archivo Compose

El archivo `compose.yml` usa anclajes YAML con `&app-base` y `<<: *app-base` para definir la configuración común compartida entre servicios:

```yaml
# Common base configuration for all services
x-app-base: &app-base
  build:
    context: .
    dockerfile: Dockerfile
  ports:
    - "${APP_WEB_BIND:-8000}:8000"  # Main application port
    - "${GITINGEST_METRICS_HOST:-127.0.0.1}:${GITINGEST_METRICS_PORT:-9090}:9090"  # Metrics port
  # ... other common configurations
```

#### Servicios

El archivo define tres servicios:

1. **app**: Configuración del servicio de producción
   - Usa el perfil `prod`
   - Establece el entorno de Sentry en "production"
   - Configurado para operación estable con `restart: unless-stopped`

2. **app-dev**: Configuración del servicio de desarrollo
   - Usa el perfil `dev`
   - Habilita el modo de depuración
   - Monta el código fuente para desarrollo en vivo
   - Usa recarga en caliente para un desarrollo más rápido

3. **minio**: Almacenamiento de objetos compatible con S3 para desarrollo
   - Usa el perfil `dev` (solo disponible en modo desarrollo)
   - Proporciona almacenamiento compatible con S3 para desarrollo local
   - Accesible mediante:
     - API: Puerto 9000 ([localhost:9000](http://localhost:9000))
     - Consola web: Puerto 9001 ([localhost:9001](http://localhost:9001))
   - Credenciales de administrador predeterminadas:
     - Usuario: `minioadmin`
     - Contraseña: `minioadmin`
   - Configurable mediante variables de entorno:
     - `MINIO_ROOT_USER`: Usuario administrador personalizado (por defecto: minioadmin)
     - `MINIO_ROOT_PASSWORD`: Contraseña de administrador personalizada (por defecto: minioadmin)
   - Incluye almacenamiento persistente mediante volumen de Docker
   - Crea automáticamente un bucket y credenciales específicas para la aplicación:
     - Nombre del bucket: `gitingest-bucket` (configurable mediante `S3_BUCKET_NAME`)
     - Clave de acceso: `gitingest` (configurable mediante `S3_ACCESS_KEY`)
     - Clave secreta: `gitingest123` (configurable mediante `S3_SECRET_KEY`)
   - Estas credenciales se pasan automáticamente al servicio app-dev mediante variables de entorno:
     - `S3_ENDPOINT`: URL del servidor MinIO
     - `S3_ACCESS_KEY`: Clave de acceso para el bucket S3
     - `S3_SECRET_KEY`: Clave secreta para el bucket S3
     - `S3_BUCKET_NAME`: Nombre del bucket S3
     - `S3_REGION`: Región para el bucket S3 (por defecto: us-east-1)
     - `S3_ALIAS_HOST`: URL pública/CDN para acceder a recursos de S3 (por defecto: "127.0.0.1:9000/gitingest-bucket")

#### Ejemplos de uso

Para ejecutar la aplicación en modo desarrollo:

```bash
docker compose --profile dev up
```

Para ejecutar la aplicación en modo producción:

```bash
docker compose --profile prod up -d
```

Para construir y ejecutar la aplicación:

```bash
docker compose --profile prod build
docker compose --profile prod up -d
```

## 🤝 Contribuir

### Formas no técnicas de contribuir

- **Crear un Issue**: Si encuentras un error o tienes una idea para una nueva función, por favor [crea un issue](https://github.com/coderamp-labs/gitingest/issues/new) en GitHub. Esto nos ayudará a rastrear y priorizar tu solicitud.
- **Corre la voz**: Si te gusta Gitingest, compártelo con tus amigos, colegas y en redes sociales. Esto nos ayudará a hacer crecer la comunidad y mejorar Gitingest aún más.
- **Usa Gitingest**: ¡El mejor feedback proviene del uso real! Si encuentras algún problema o tienes ideas de mejora, háznoslo saber [creando un issue](https://github.com/coderamp-labs/gitingest/issues/new) en GitHub o contactándonos en [Discord](https://discord.com/invite/zerRaGK9EC).

### Formas técnicas de contribuir

Gitingest busca ser amigable para quienes contribuyen por primera vez, con una base de código sencilla en Python y HTML. Si necesitas ayuda trabajando con el código, contáctanos en [Discord](https://discord.com/invite/zerRaGK9EC). Para instrucciones detalladas sobre cómo hacer un pull request, consulta [CONTRIBUTING.md](./CONTRIBUTING.md).

## 🛠️ Stack tecnológico

- [Tailwind CSS](https://tailwindcss.com) - Frontend
- [FastAPI](https://github.com/fastapi/fastapi) - Framework de backend
- [Jinja2](https://jinja.palletsprojects.com) - Plantillas HTML
- [tiktoken](https://github.com/openai/tiktoken) - Estimación de tokens
- [posthog](https://github.com/PostHog/posthog) - Analítica increíble
- [Sentry](https://sentry.io) - Seguimiento de errores y monitoreo de rendimiento

### ¿Buscas un paquete para JavaScript/FileSystemNode?

Echa un vistazo a la alternativa en NPM 📦 Repomix: <https://github.com/yamadashy/repomix>

## 🚀 Crecimiento del proyecto

[![Star History Chart](https://api.star-history.com/svg?repos=coderamp-labs/gitingest&type=Date)](https://star-history.com/#coderamp-labs/gitingest&Date)
