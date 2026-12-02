# GitHub RepoVault

<!-- Keep these links. Translations will automatically update with the README. -->
<a href="https://zdoc.app/de/densw/github_repovault">Deutsch</a> |
<a href="https://zdoc.app/en/densw/github_repovault">English</a> |
<a href="https://zdoc.app/es/densw/github_repovault">Español</a> |
<a href="https://zdoc.app/fr/densw/github_repovault">français</a> |
<a href="https://zdoc.app/ja/densw/github_repovault">日本語</a> |
<a href="https://zdoc.app/ko/densw/github_repovault">한국어</a> |
<a href="https://zdoc.app/pt/densw/github_repovault">Português</a> |
<a href="https://zdoc.app/ru/densw/github_repovault">Русский</a> |
<a href="https://zdoc.app/zh/densw/github_repovault">中文</a>

GitHub RepoVault es una herramienta de bóveda de conocimiento local-first para recursos de GitHub. Permite recopilar repositorios de GitHub, artículos y enlaces de vídeo, obtener metadatos automáticamente, clasificarlos y organizarlos, y sincronizar los README de los repositorios en una base de conocimiento Markdown que puede abrirse directamente en Obsidian.

El proyecto es ideal para quienes suelen marcar proyectos de código abierto con estrella y desean consolidar recursos de Star / Watching / Fork en una biblioteca local. Todos los datos de ejecución se guardan localmente por defecto; las API Keys y los tokens de GitHub solo se leen desde variables de entorno o `.env` y nunca se escriben en la base de datos.

## Vista previa de la interfaz

![Vista previa de inicio de RepoVault](https://github.com/densw/github_repovault/blob/main/docs/images/home.png?raw=true)

## Funcionalidades principales

- Importación por lotes de enlaces: admite pegar manualmente múltiples URLs.
- Importación de cuenta de GitHub: admite importar repositorios de Star, Watching y Fork.
- Importación del historial del navegador: extrae repositorios de GitHub visitados desde el historial local del navegador.
- Sincronización de README: prioriza guardar el `README.md` original del repositorio upstream.
- README en chino: guarda como `README_ZH.md` si detecta un README nativo en chino, o bien obtiene la versión en chino sincronizada mediante zdoc.
- Clasificación asistida por IA: puede usar DeepSeek u OpenAI para generar categorías, resúmenes, etiquetas y motivos de guardado; si no hay clave, recurre a clasificación offline.
- Compatible con Obsidian: genera directorios e índices Markdown según `Categoría/Subcategoría/NombreDelRecurso`.
- Mantenimiento local con Git: permite clonar o actualizar (`clone` / `pull`) los repositorios de GitHub guardados en `repos/`.
- Interfaz web local: FastAPI + plantillas Jinja2 + JavaScript nativo, sin proceso de compilación frontend.

## Stack tecnológico

- Python 3.10+
- FastAPI
- SQLite
- Jinja2
- JavaScript / CSS nativo
- pytest
- Docker / Docker Compose

## Inicio rápido

### Windows

```powershell
git clone https://github.com/densw/github_repovault.git
cd github_repovault

py -m venv .venv
.\.venv\Scripts\Activate.ps1

py -m pip install -U pip
py -m pip install -r requirements.txt

Copy-Item .env.example .env
python -m uvicorn app.main:app --reload --host 127.0.0.1 --port 8011
```

Abre:

```text
http://127.0.0.1:8011
```

### macOS / Linux

```bash
git clone https://github.com/densw/github_repovault.git
cd github_repovault

python3 -m venv .venv
source .venv/bin/activate

python -m pip install -U pip
python -m pip install -r requirements.txt

cp .env.example .env
python -m uvicorn app.main:app --reload --host 127.0.0.1 --port 8011
```

Abre:

```text
http://127.0.0.1:8011
```

## Inicio con Docker

```bash
git clone https://github.com/densw/github_repovault.git
cd github_repovault
cp .env.example .env
docker compose up --build
```

Dirección predeterminada del servicio:

```text
http://127.0.0.1:8011
```

Docker monta los datos de ejecución en el equipo anfitrión:

```text
./.env   本地配置和密钥
./data   SQLite 数据库
./vault  Obsidian Markdown 知识库
./repos  克隆下来的 GitHub 仓库
```

Estos directorios son artefactos de ejecución locales y no se recomienda subirlos a repositorios públicos.

## Configuración

Tras copiar `.env.example` a `.env`, complétalo según tus necesidades:

```env
DEEPSEEK_API_KEY=
OPENAI_API_KEY=

GITHUB_TOKEN=
GITHUB_API_BASE_URL=https://api.github.com

DEEPSEEK_MODEL=deepseek-v4-pro
OPENAI_MODEL=gpt-5.5

TRANSLATION_PROVIDER=zdoc
```

Opciones habituales:

| Opción | Descripción |
| --- | --- |
| `DEEPSEEK_API_KEY` | DeepSeek API Key para clasificación con IA o traducción de respaldo |
| `OPENAI_API_KEY` | OpenAI API Key para clasificación con IA o traducción de respaldo |
| `GITHUB_TOKEN` | GitHub Personal Access Token para aumentar los límites de la API |
| `GITHUB_API_BASE_URL` | URL de la API de GitHub, por defecto `https://api.github.com` |
| `TRANSLATION_PROVIDER` | Origen del README en chino; opciones: `zdoc`, `api`, `disabled` |

Si no se configura ninguna clave de IA, el proyecto sigue funcionando utilizando reglas offline para la clasificación y los resúmenes.

## Flujo de trabajo

```mermaid
flowchart LR
  A["提交链接或导入来源"] --> B["抓取网页 / GitHub 元数据"]
  B --> C["AI 或离线规则分类"]
  C --> D["写入 SQLite"]
  D --> E["生成 Obsidian Markdown"]
  E --> F["同步原始 README"]
  F --> G["保存中文 README"]
  F --> H["可选 clone / pull 仓库"]
```

Distribución de directorios principales:

```text
app/                 应用代码
app/services/        分类、导入、GitHub、README 同步、Vault 写入等服务
app/templates/       Jinja2 页面模板
app/static/          前端 JavaScript 和 CSS
tests/               pytest 测试
data/                本地数据库，运行时生成，不提交
vault/               本地 Obsidian 知识库，运行时生成，不提交
repos/               本地克隆仓库，运行时生成，不提交
```

## Resumen de la API

| Método | Ruta | Descripción |
| --- | --- | --- |
| `POST` | `/api/links` | Enviar uno o más enlaces |
| `GET` | `/api/items` | Consultar lista de recursos |
| `PATCH` | `/api/items/{id}` | Editar información del recurso |
| `DELETE` | `/api/items/{id}` | Mover a la papelera |
| `POST` | `/api/items/{id}/restore` | Restaurar desde la papelera |
| `DELETE` | `/api/items/{id}/permanent` | Eliminar permanentemente el registro del índice |
| `POST` | `/api/items/{id}/reclassify` | Reclasificar |
| `POST` | `/api/import/browser-history` | Importar repositorios de GitHub desde el historial del navegador |
| `POST` | `/api/import/github` | Importar desde GitHub Star / Watching / Fork |
| `POST` | `/api/git/update/{id}` | Actualizar un repositorio y sincronizar su README |
| `POST` | `/api/git/update-all` | Actualizar todos los repositorios de GitHub |
| `POST` | `/api/readme/backfill` | Sincronizar README pendientes por lotes |
| `GET` | `/api/settings` | Ver configuración pública |
| `PUT` | `/api/settings` | Actualizar configuración local |
| `POST` | `/api/github/token` | Establecer el token de GitHub para el proceso actual |
| `DELETE` | `/api/github/token` | Borrar el token de GitHub del proceso actual |

Los endpoints de importación admiten `?wait=1` para que los scripts puedan esperar a que finalice la tarea.

## Desarrollo y pruebas

```powershell
.\.venv\Scripts\Activate.ps1

python -m pytest
python -m compileall app
node --check app\static\app.js
```

Convenciones del proyecto:

- Mantener el backend con servicio FastAPI y prioridad en el sistema de archivos local.
- Usar JavaScript nativo en el frontend sin introducir una cadena de compilación Node.
- Actualizar `.env.example` y README de forma sincronizada al añadir nuevas configuraciones.
- Añadir pruebas con pytest al incorporar nuevos endpoints o comportamientos clave.
- No subir al repositorio `.env`, bases de datos, bóvedas personales, repositorios clonados ni directorios de caché.

## Seguridad

No subas al repositorio lo siguiente:

- `.env`
- `data/`
- `vault/`
- `repos/`
- `.venv/`
- `.idea/`
- `.pytest_cache/`
- Cualquier API Key, token de GitHub, clave privada, cookie o base de datos de historial del navegador

El archivo `.env.example` del repositorio solo contiene campos vacíos; los secretos reales deben permanecer únicamente en tu `.env` local o en variables de entorno del sistema.

Se recomienda usar permisos mínimos para el token de GitHub. La sincronización de README de repositorios públicos normalmente solo requiere lectura de contenido público; si accedes a repositorios privados, concede únicamente permisos de solo lectura según sea necesario.

## Preguntas frecuentes

### Error 403 en la API de GitHub o límite de peticiones insuficiente

Configura `GITHUB_TOKEN` en `.env`, o pega temporalmente un GitHub Personal Access Token en la página de configuración e inténtalo de nuevo.

### No se generó el README en chino

Comprueba `TRANSLATION_PROVIDER`:

- `zdoc`: intenta obtener el README en chino desde zdoc.
- `api`: utiliza DeepSeek u OpenAI configurados para traducir.
- `disabled`: solo guarda el README original upstream y los README en chino ya existentes en el repositorio.

## Licencia

Este proyecto es de código abierto bajo la [MIT License](LICENSE). Puedes usar, copiar, modificar y distribuir libremente este código, siempre que conserves el aviso de derechos de autor original y el texto de la licencia.
