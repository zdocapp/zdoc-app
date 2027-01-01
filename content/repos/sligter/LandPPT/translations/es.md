<div align="center">

<img src="https://img.pub/p/e810c5680509b4f051a5.png" width="128" alt="Logo de LandPPT" />

# LandPPT

Plataforma de generación de presentaciones basada en modelos de lenguaje grandes (LLM): introduce un tema o sube documentos para generar diapositivas HTML / SVG editables, con soporte para guiones de presentación, narración página por página, vídeos explicativos y exportación a múltiples formatos.

[![GitHub stars](https://img.shields.io/github/stars/sligter/LandPPT?style=flat-square)](https://github.com/sligter/LandPPT/stargazers)
[![GitHub forks](https://img.shields.io/github/forks/sligter/LandPPT?style=flat-square)](https://github.com/sligter/LandPPT/network)
[![GitHub issues](https://img.shields.io/github/issues/sligter/LandPPT?style=flat-square)](https://github.com/sligter/LandPPT/issues)
[![License](https://img.shields.io/badge/license-Apache%202.0-blue.svg?style=flat-square)](LICENSE)
[![Python](https://img.shields.io/badge/python-3.11+-blue.svg?style=flat-square)](https://www.python.org)
[![FastAPI](https://img.shields.io/badge/FastAPI-0.104+-green.svg?style=flat-square)](https://fastapi.tiangolo.com)
[![Docker](https://img.shields.io/badge/docker-supported-blue.svg?style=flat-square)](https://hub.docker.com/r/bradleylzh/landppt)

**简体中文** · [English](README_EN.md) · Versión actual `0.6.0`

<!-- Keep these links. Translations will automatically update with the README. -->
[Deutsch](https://zdoc.app/de/sligter/LandPPT) | 
[Español](https://zdoc.app/es/sligter/LandPPT) | 
[Français](https://zdoc.app/fr/sligter/LandPPT) | 
[日本語](https://zdoc.app/ja/sligter/LandPPT) | 
[한국어](https://zdoc.app/ko/sligter/LandPPT) | 
[Português](https://zdoc.app/pt/sligter/LandPPT) | 
[Русский](https://zdoc.app/ru/sligter/LandPPT)

[Documentación](http://landppt-doc.52yyds.top/docs) · [Docker Hub](https://hub.docker.com/r/bradleylzh/landppt) · [Issues](https://github.com/sligter/LandPPT/issues) · [Discussions](https://github.com/sligter/LandPPT/discussions) · [Guía de despliegue](deploy/README.md)

</div>

## ❤️ Patrocinadores

Este proyecto cuenta con el patrocinio de <a href="https://a6api.ai/?auth=register&aff=SiOW">A6API (A6 Token Exchange)</a> · **[¿Quieres aparecer aquí?](mailto:ai@yydsapp.com)**

<details open>
<summary>Haz clic para contraer</summary>

<table>
  <tr>
    <td width="300"><a href="https://a6api.ai/?auth=register&aff=SiOW"><img src="assets/sponsors/a6api.jpg" alt="A6API (A6 Token Exchange)" width="280"></a></td>
    <td>
      <strong>Plataforma de intercambio de tokens de IA · Comparador de precios de tokens</strong><br>
      🛒 <strong>Miles de proveedores, comparación en un solo lugar</strong>: tarifas de GPT desde 0,01x; enrutamiento inteligente que elige automáticamente el canal más rápido y económico, una sola clave para modelos de toda la red<br>
      🛡 <strong>Canales verificados, compensación 10x ante falsificaciones</strong>: control estricto contra dilución, suplantación e inflado de tokens; precios bajos sin comprometer la calidad<br>
      🎁 <strong>10 millones de tokens gratis cada día</strong>: renovación automática diaria para uso continuo; por cada amigo invitado que se registre, recibe otros 10 millones sin caducidad
    </td>
  </tr>
</table>

</details>

## Vista previa de la interfaz

<table>
  <tr>
    <td width="50%" align="center">
      <img src="assets/screenshots/home.png" alt="Página de presentación del producto" />
      <br /><sub>Página de presentación del producto</sub>
    </td>
    <td width="50%" align="center">
      <img src="assets/screenshots/dashboard.png" alt="Inicio de creación y proyectos recientes" />
      <br /><sub>Inicio de creación y proyectos recientes</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" align="center">
      <img src="assets/screenshots/editor.png" alt="Espacio de edición: tema Antigua Roma" />
      <br /><sub>Espacio de edición y asistente de IA (Ejemplo 1)</sub>
    </td>
    <td width="50%" align="center">
      <img src="assets/screenshots/editor-2.png" alt="Espacio de edición: tema chaqueta" />
      <br /><sub>Espacio de edición y asistente de IA (Ejemplo 2)</sub>
    </td>
  </tr>
</table>

<details>
<summary>Ver más ejemplos (generación de guiones / exportación)</summary>

<p align="center">
  <img src="https://img.pub/p/c53b752e0a6833c0ee87.png" alt="Ejemplo de generación de guión" />
  <br /><sub>Generación de guión</sub>
</p>
<p align="center">
  <img src="https://img.pub/p/62694101810bfa472db9.png" alt="Ejemplo de resultado de exportación" />
  <br /><sub>Resultado de exportación</sub>
</p>

</details>

## Funciones principales

- **Análisis multiformato de documentos e investigación**: admite `.pdf`, `.docx`, `.xlsx`, `.pptx`, `.md`, `.txt`, `.jpg`, `.jpeg` y `.png` (los archivos de Office se procesan con MarkItDown y deben contener texto editable; no admite `.doc` / `.xls` / `.ppt`). Admite búsqueda y resumen web mediante Tavily y SearXNG.
- **Generación de diapositivas en modo dual**:
  - *Modo estándar (HTML)*: confirmación de requisitos → edición de esquema → seguimiento de tareas → generación paralela de diapositivas HTML, con plantillas maestras globales, plantillas de escenario y edición conversacional en la barra lateral de IA.
  - *Modo rápido (paquetes de plantillas SVG)*: la IA genera contenido estructurado, lo ajusta a diseños reutilizables del paquete de plantillas y rellena componentes SVG; admite paquetes integrados, importados, creación desde `.pptx` / `.potx` / `.ppsx` («réplica visual» o «conservar fondo original», límite de 50 MB / 40 diapositivas por archivo) y creación con IA.
- **Multimodelo y enrutamiento por roles**: compatible con OpenAI, Anthropic Claude, Google Gemini, Azure OpenAI, Ollama e interfaces compatibles con el protocolo OpenAI (DeepSeek, Moonshot, Qwen, etc.). Permite asignar modelos independientes para esquema, diapositivas, edición, plantillas y guiones.
- **Imágenes de múltiples fuentes**: integra galería local, Pixabay / Unsplash y generación de imágenes con IA (OpenAI DALL·E, Gemini, SiliconFlow, Pollinations); desactivado por defecto (`ENABLE_IMAGE_SERVICE=true` para habilitar).
- **Guiones, locución y vídeos explicativos**: genera guiones en DOCX / Markdown / notas de PPT; admite locución página por página con Edge-TTS, Fish Audio y ComfyUI Qwen3-TD, exportando vídeos MP4 1080p (30/60 fps) con subtítulos mediante `ffmpeg`; la página pública compartida admite reproducción de audio y subtítulos.
- **Cuentas y despliegue multiinquilino**: inicio de sesión con usuario/correo, OAuth de GitHub / Linux Do, verificación de correo, limitación de registros, Cloudflare Turnstile y sistema opcional de créditos. Las tareas en segundo plano (PDF / PPTX / vídeo) se ejecutan de forma asíncrona mediante Worker.
- **Integración automatizada**: servicio MCP Streamable HTTP integrado, endpoints compatibles con OpenAI (`/v1/chat/completions`, `/v1/completions`, `/v1/models`) y API REST autenticada con API Key.

### PPTX y otros métodos de exportación

Además de PDF, HTML, imágenes, DOCX y Markdown, PPTX admite los siguientes 5 métodos de exportación:

| Método de exportación | Páginas aplicables | Características | Dependencias adicionales |
| :--- | :--- | :--- | :--- |
| Exportación PPTX en cliente (Beta) | Páginas HTML | Conversión en el navegador; texto y formas compatibles editables | Ninguna |
| PPTX de objetos nativos SVG | Páginas SVG | Convierte texto y formas en objetos nativos de PowerPoint | Ninguna |
| PPTX vectorial de alta fidelidad SVG | Páginas SVG | Una capa SVG completa por página para mayor fidelidad | Ninguna |
| PPTX basado en imágenes | Todas | Capturas en servidor; máxima fidelidad para diseños complejos, no editable | Ninguna |
| PPTX estándar (heredado) | Páginas HTML | Solo visible cuando el administrador lo activa y configura la licencia | `APRYSE_LICENSE_KEY` |

## Inicio rápido

### Requisitos del entorno

- Python 3.11+ (ejecución local desde código fuente)
- Node.js 22.12+ (obligatorio para compilar los recursos del frontend localmente)
- SQLite 3 (predeterminado en local, sin necesidad de base de datos externa)
- `ffmpeg` (obligatorio para exportar vídeos explicativos)
- Docker y Docker Compose (opcional para despliegue en contenedores)

### Método 1: Ejecución local (uv)

```bash
git clone https://github.com/sligter/LandPPT.git
cd LandPPT

# 编译 Ant Design 前端资源
npm ci --prefix frontend
npm run build --prefix frontend

# 安装 Python 依赖
uv sync --extra dev

# 初始化配置（至少填写一个 AI 提供商的 API Key）
cp .env.example .env

# 启动服务（默认 http://localhost:8000，SQLite + 内存缓存）
uv run python run.py
```

<details>
<summary>Instalación con pip (sin uv)</summary>

```bash
git clone https://github.com/sligter/LandPPT.git
cd LandPPT

python -m venv venv
# Windows: venv\Scripts\activate
# macOS / Linux: source venv/bin/activate

npm ci --prefix frontend
npm run build --prefix frontend
pip install -e .
cp .env.example .env
python run.py
```

</details>

### Método 2: Docker Compose (recomendado para producción)

`docker-compose.yml` orquesta `landppt` (Web), `worker`, PostgreSQL, Valkey, RustFS (con creación automática de bucket `rustfs-init`) y `pptx-renderer`:

```bash
cp .env.example .env
# 生产启动前至少修改：AI API Key、SECRET_KEY、POSTGRES_PASSWORD

docker compose up -d
docker compose logs -f landppt
```

- Interfaz web: `http://localhost:8000` (configurable mediante `LANDPPT_PORT`)
- Documentación de API: `http://localhost:8000/docs`
- Comprobación de estado: `http://localhost:8000/health`
- Consola de RustFS: `http://localhost:9001` (compatible con variables heredadas `MINIO_ROOT_USER` / `MINIO_ROOT_PASSWORD`)

> La orquestación de producción desactiva por defecto la inicialización automática del administrador; en el primer despliegue configura `LANDPPT_BOOTSTRAP_ADMIN_ENABLED=true` junto con usuario y contraseña, y cámbialo o desactívalo tras iniciar sesión.

### Método 3: Contenedor único de Docker

```bash
# 先在当前目录准备 .env（至少包含 AI API Key）
docker pull bradleylzh/landppt:latest

docker run -d \
  --name landppt \
  -p 8000:8000 \
  -v $(pwd)/.env:/app/.env \
  -v landppt_data:/app/data \
  -v landppt_uploads:/app/uploads \
  -v landppt_reports:/app/research_reports \
  -v landppt_cache:/app/temp \
  -v landppt_lib:/app/lib \
  bradleylzh/landppt:latest
```

### Método 4: Despliegue en un clic en Railway

[![Deploy on Railway](https://railway.com/button.svg)](https://railway.com/deploy/landppt-ai-presentations)

Despliegue de nodo único con la imagen oficial `bradleylzh/landppt` y PostgreSQL; los archivos se guardan en el volumen persistente `/app/data`. Cada despliegue genera automáticamente una `SECRET_KEY` aleatoria y una contraseña de administrador (consulta la variable de entorno `LANDPPT_BOOTSTRAP_ADMIN_PASSWORD`).

<details>
<summary>Recarga en caliente de desarrollo, depuración de frontend y pruebas de regresión de UI</summary>

```bash
cp .env.example .env
npm ci --prefix frontend
npm run build --prefix frontend
docker compose -f docker-compose-dev.yaml up -d --build
```

- La configuración de desarrollo monta el código fuente local y habilita la recarga en caliente, con la cuenta inicial `admin` / `admin123` (solo para uso local).
- El código fuente del frontend está en `frontend/` y se compila en `src/landppt/web/static/antd/`; durante el desarrollo puedes ejecutar `npm run dev --prefix frontend` en modo vigilancia.
- Instala Chromium antes de ejecutar las pruebas aisladas de regresión de UI:

```bash
uv run --extra dev python -m playwright install chromium
uv run --extra dev pytest tests/test_app_ui.py tests/test_antd_ui.py tests/test_antd_projects_ui.py tests/test_antd_account_ui.py tests/test_antd_admin_ui.py tests/test_antd_admin_management_ui.py tests/test_antd_community_ui.py tests/test_antd_images_ui.py tests/test_antd_templates_ui.py tests/test_antd_creation_research_ui.py tests/test_antd_home_generator_ui.py tests/test_antd_presentation_ui.py tests/test_antd_todo_ui.py tests/test_antd_editor_ui.py tests/test_antd_remaining_ui.py tests/test_template_package_workspace_ui.py -q
```

</details>

### Migraciones de base de datos

Por defecto se detectan y ejecutan migraciones automáticamente al arrancar (se puede desactivar con `LANDPPT_AUTO_MIGRATE_ON_STARTUP=false`). En despliegues multinodo con base de datos compartida o al actualizar desde versiones anteriores a la función de paquetes de plantillas (migración `019`, que añade campos como `template_kind` a las plantillas existentes y crea la tabla de versiones), se recomienda ejecutar la migración por separado antes de iniciar la nueva versión:

```bash
uv run python -m landppt.cli migrate
# Compose 环境：
# docker compose exec landppt python -m landppt.cli migrate
```

Consulta [deploy/README.md](deploy/README.md#helm-and-argo-cd) para detalles sobre almacenamiento compartido, aislamiento del renderizador y Jobs de migración en Helm y Argo CD.

## Configuración

Consulta todas las variables de entorno en [`.env.example`](.env.example) y su definición en el código en `src/landppt/core/config.py`.

### Configuración mínima (local)

```env
DEFAULT_AI_PROVIDER=openai
OPENAI_API_KEY=your_openai_api_key_here
# 也可改用 ANTHROPIC_API_KEY / GOOGLE_API_KEY / 本地 Ollama

HOST=0.0.0.0
PORT=8000
```

### Cambios obligatorios en producción

```env
SECRET_KEY=replace-with-long-random-string
POSTGRES_PASSWORD=replace-with-strong-password

LANDPPT_BOOTSTRAP_ADMIN_ENABLED=false
# 首次部署可临时设为 true 并指定管理员账号密码
# LANDPPT_BOOTSTRAP_ADMIN_USERNAME=
# LANDPPT_BOOTSTRAP_ADMIN_PASSWORD=

LANDPPT_API_KEY=replace-with-strong-random-key
# 多密钥格式：LANDPPT_API_KEYS=admin:prod-key,robot:n8n-key

# 生产数据库与缓存
# DATABASE_URL=postgresql://landppt:password@localhost:5432/landppt
# CACHE_BACKEND=valkey
# VALKEY_URL=valkey://localhost:6379
```

### Configuración opcional habitual

```env
# 按角色分配模型
OUTLINE_MODEL_NAME=gpt-4o-mini
SLIDE_GENERATION_MODEL_NAME=gpt-4o
SPEECH_SCRIPT_MODEL_NAME=gpt-4o-mini

# 深度研究
TAVILY_API_KEY=
# SEARXNG_HOST=http://localhost:8888
# RESEARCH_PROVIDER=tavily   # tavily | searxng | both

# 图像服务（默认关闭）
ENABLE_IMAGE_SERVICE=true
PIXABAY_API_KEY=
UNSPLASH_ACCESS_KEY=
SILICONFLOW_API_KEY=

# TTS 配音（可选）
# FISH_AUDIO_API_KEY=
# FISH_AUDIO_MODEL_ID=s2.1-pro-free
# FISH_AUDIO_REFERENCE_ID=
# COMFYUI_BASE_URL=http://127.0.0.1:8188
# COMFYUI_TTS_WORKFLOW_PATH=tests/Qwen3-TD-TTS.json

# 账号 / OAuth / 积分 / 旧版 PPTX 导出
# ENABLE_USER_REGISTRATION=true
# GITHUB_OAUTH_ENABLED=false
# ENABLE_CREDITS_SYSTEM=false
# APRYSE_LICENSE_KEY=
```

## Dependencias y límites de capacidad

| Función | Dependencias requeridas | Notas |
| :--- | :--- | :--- |
| Generación básica (esquema / PPT HTML) | Al menos una clave de proveedor de IA | También admite inferencia local sin conexión con Ollama |
| Investigación profunda | `TAVILY_API_KEY` o SearXNG | Opcional |
| Imágenes web / IA | `ENABLE_IMAGE_SERVICE=true` + clave correspondiente | Desactivado por defecto |
| Crear paquetes de plantillas desde PPTX | LibreOffice `pptx-renderer` + modelo de plantillas | Incluido en Compose; la réplica visual requiere un modelo multimodal con entrada de imagen |
| Exportación de vídeo explicativo (MP4) | `ffmpeg` | TTS opcional con ComfyUI / Fish Audio |
| Exportación PPTX estándar heredada | `APRYSE_LICENSE_KEY` (licencia comercial) | Desactivado por defecto; la exportación en cliente no depende de esto |
| Producción multiusuario y tareas asíncronas | PostgreSQL + Valkey + RustFS + Worker | Se recomienda usar `docker-compose.yml` |

## MCP e integración automatizada

Tras iniciar sesión en LandPPT, crea una clave en `Perfil → API Key` (`/auth/profile#apikeys`) y copia el valor del encabezado con el prefijo `Bearer ` en `Perfil → Configuración MCP` (`/auth/profile#mcp`). Configura en un agente compatible con Streamable HTTP:

| Campo | Valor |
| :--- | :--- |
| Nombre del servidor | `LandPPT` |
| Tipo | Streamable HTTP (conectar a URL) |
| URL | `http://127.0.0.1:8000/mcp` |
| Encabezado | `Authorization: Bearer <API Key>` (o `X-API-Key: <API Key>`) |

Herramientas y comportamientos habituales:

- **Flujo de generación**: `landppt_create_project` → `landppt_generate` (en orden `outline`, `free_template`, `slides`; los proyectos con paquete de plantillas omiten `free_template`) → `landppt_confirm_template` → `landppt_get_task`.
- **Exportar archivos**: llama a `landppt_export` pasando `project_id` y `format`. `pptx_client` ejecuta el motor de conversión del editor en un Chromium del servidor para exportar las diapositivas HTML guardadas como PPTX editable sin Apryse; `html` exporta un ZIP de HTML. El uso de `pdf` y del formato heredado `pptx` no cambia.
- **Descargar archivos**: consulta el progreso con `landppt_get_task(task_id)`. Al finalizar la tarea, `download_url` puede descargarse con la misma API Key o la sesión del navegador. Si necesitas descarga sin inicio de sesión, llama a `landppt_get_download(task_id, confirm=true)` en tareas `html` o `pptx_client`. El enlace es válido durante 15 minutos y permite descargar ese único archivo; volver a emitirlo invalida el enlace anterior.
- **Descubrir otras acciones**: `landppt_search` / `landppt_describe` / `landppt_call` permiten invocar interfaces de edición, imágenes, guiones, locución, etc. (límite de 4 MiB por solicitud MCP; para archivos grandes usa la web o REST).
- **Permisos y seguridad**: las claves heredan los permisos de la cuenta (exportar MP4 y flujos desatendidos requieren permisos de administrador). Eliminar proyectos, restaurar versiones y generar enlaces públicos compartidos requieren pasar `confirm=true`.
- **Acceso remoto y Helm**: por defecto solo acepta el Host local; en despliegues remotos configura HTTPS y establece `LANDPPT_MCP_HOSTS=ppt.example.com` (múltiples dominios separados por comas; incluir el puerto si no es estándar). Usa `LANDPPT_ENABLE_MCP=false` para desactivar MCP; en Helm viene desactivado por defecto.

## Estructura del proyecto

```text
LandPPT/
├── src/
│   ├── landppt/          # FastAPI 主应用（api / web / services / database / core）
│   └── summeryanyfile/   # 文档解析与摘要工作流
├── frontend/             # Ant Design + Vite 前端源码
├── assets/screenshots/   # README 预览截图
├── deploy/               # 部署说明与运维配置
├── helm/                 # Helm Chart
├── docs/                 # 专项配置文档
├── tests/                # 单元与 UI 回归测试
├── docker-compose.yml    # 生产编排（Web + Worker + PG + Valkey + RustFS + Renderer）
└── docker-compose-dev.yaml
```

## Preguntas frecuentes

**¿Los enlaces de imágenes siguen apuntando a `localhost:8000` detrás de un proxy inverso?**  
Abre `https://your-domain.com/ai-config`, introduce tu dominio público en «Configuración de aplicación → URL base (`BASE_URL`)» y guarda. Consulta [docs/base_url_configuration.md](docs/base_url_configuration.md).

**¿La lista de plantillas o los endpoints de paquetes de plantillas devuelven error 500 tras actualizar?**  
Revisa los registros de la aplicación y del Job de migración para verificar que se completó la migración `019`; si no, ejecútala manualmente según [Migraciones de base de datos](#数据库迁移).

**¿El modo rápido requiere configurar Jev por separado?**  
No, por defecto utiliza los modelos de IA existentes o reglas para seleccionar diseños. Si deseas un modelo de decisión independiente, configúralo en «Configuración del sistema → Configuración del modelo de decisión» indicando protocolo, URL del endpoint, modelo y clave, y prueba la conexión.

**¿Cómo habilitar el renderizado de paquetes de plantillas PPTX en despliegues desde código fuente o contenedor único?**  
Debes iniciar por separado [docker-compose-pptx-renderer.yaml](docker-compose-pptx-renderer.yaml), apuntar `LANDPPT_PPTX_RENDER_SPOOL` de la aplicación al mismo directorio compartido que el renderizador y asegurar permisos coherentes de lectura/escritura para el usuario del contenedor. El renderizador no necesita exponer ningún puerto HTTP.

**¿Cómo configurar el audio explicativo con Fish Audio?**  
Introduce tu API Key en «Parámetros de generación → Síntesis de voz TTS → Fish Audio» y luego selecciona Fish Audio en la herramienta de narración del editor o en los ajustes desatendidos (modelo predeterminado `s2.1-pro-free`; el ID de voz puede dejarse vacío).

## Contribución y patrocinio

Te animamos a reportar problemas o enviar Pull Requests a través de [Issues](https://github.com/sligter/LandPPT/issues) (sigue Conventional Commits, por ejemplo `feat(outline): ...` / `fix(web): ...`):

1. Haz fork del repositorio y crea una rama (`git checkout -b feat/your-feature`)
2. Haz commit de tus cambios y ejecuta las pruebas de pytest correspondientes
3. Abre un Pull Request adjuntando los comandos de verificación; incluye capturas de pantalla si hay cambios de UI o plantillas

Para consultas de patrocinio, escribe a [ai@yydsapp.com](mailto:ai@yydsapp.com) o participa en [Discussions](https://github.com/sligter/LandPPT/discussions).

[Linux Do](https://linux.do/) — Una comunidad hecha por desarrolladores y para desarrolladores.

## Licencia

Este proyecto es de código abierto bajo la [Apache License 2.0](LICENSE). La exportación opcional a PPTX estándar mediante Apryse se rige por sus propios términos de licencia comercial; verifica su cumplimiento antes de activarla.

<details>
<summary>Star History</summary>

[![Star History Chart](https://api.star-history.com/svg?repos=sligter/LandPPT&type=Date)](https://www.star-history.com/#sligter/LandPPT&Date)

</details>
