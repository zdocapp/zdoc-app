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

RepoVault es una colección local de marcadores para proyectos open source. Pega un enlace de GitHub para guardarlo o sincroniza tus propias Stars. Cuando olvides el nombre de un repositorio, busca por propósito, etiquetas y notas personales. Si te preocupa que un proyecto desaparezca, activa la copia de seguridad del código fuente para conservar un ZIP local.

![Colección de escritorio de RepoVault con datos de ejemplo](docs/images/home.png)

## Uso diario

1. **Guardar** — Pega enlaces de repositorios, archivos, README o Issues en el cuadro de entrada de inicio, uno por línea. Guardar por enlace no requiere dar Star. Un mismo repositorio recopilado desde distintos orígenes se fusiona en una sola ficha, conservando los enlaces específicos en los detalles.
2. **Organizar** — Describe el propósito con categorías y etiquetas. Marca los proyectos frecuentes como favoritos y anota tu caso de uso. También puedes importar manualmente desde Watching, Fork o el historial del navegador.
3. **Encontrar** — Prueba buscar «grabar pantalla GIF». Varios términos pueden coincidir en campos distintos. También puedes filtrar por categoría, origen o fecha de guardado, o buscar dentro de los README locales.
4. **Proteger el código** — Activa la copia de seguridad del código fuente en proyectos importantes y verifica el archivo local tras la primera descarga exitosa. El marcado de favoritos y el respaldo de código se configuran por separado.

## Sincronización y actualizaciones

| Tarea | Frecuencia predeterminada | Comportamiento |
| --- | --- | --- |
| Sincronizar mis Stars | Desactivada por defecto; al activarse: comprobación al iniciar, nuevos elementos cada hora y conciliación completa diaria | Requiere un GitHub Token con permiso para leer tus Stars. La primera sincronización obtiene todo por lotes y solo actualiza las bajas de Star tras una comprobación completa exitosa |
| Actualizar datos guardados | Diaria (configurable a semanal) | Comprueba descripciones y README de todos los marcadores activos de GitHub, incluidos los guardados solo por enlace |
| Respaldar proyectos importantes | Descarga inmediata al activar y luego junto con las comprobaciones | Descarga y verifica un nuevo ZIP cuando cambia el commit de la rama predeterminada; reemplaza el archivo local solo si tiene éxito |

Mientras el servicio está detenido no se ejecutan tareas programadas; al reiniciar se ponen al día los elementos vencidos. Ejecuta solo un proceso del servicio para evitar tareas en segundo plano simultáneas. Quitar una Star no elimina el marcador local; moverlo a la papelera pausa las actualizaciones.

**Cada proyecto importante conserva únicamente la última copia de seguridad exitosa del código fuente.** Si el repositorio remoto no responde o falla la verificación de descarga, se mantiene el archivo local. Desactivar el respaldo solo detiene futuras actualizaciones. Al eliminar de forma permanente, revisa si también deseas borrar el ZIP. El respaldo no incluye historial completo de Git, otras ramas, submódulos ni adjuntos de Release. No dependas de él para archivos grandes de Git LFS o dependencias externas. Si necesitas versiones anteriores o protección frente a fallos de disco, mantén copias adicionales.

## Inicio rápido

### Windows

```powershell
git clone https://github.com/densw/github_repovault.git
cd github_repovault

py -m venv .venv
.\.venv\Scripts\Activate.ps1

python -m pip install -U pip
python -m pip install -r requirements.txt

Copy-Item .env.example .env
python -m uvicorn app.main:app --host 127.0.0.1 --port 8011
```

Abre [Colección local](http://127.0.0.1:8011) en tu navegador.

### macOS / Linux

```bash
git clone https://github.com/densw/github_repovault.git
cd github_repovault

python3 -m venv .venv
source .venv/bin/activate

python -m pip install -U pip
python -m pip install -r requirements.txt

cp .env.example .env
python -m uvicorn app.main:app --host 127.0.0.1 --port 8011
```

Abre [Colección local](http://127.0.0.1:8011) en tu navegador.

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
./data   SQLite 数据库、定期更新的 README、源码 ZIP 和检查状态
./vault  Obsidian Markdown 知识库
./repos  克隆下来的 GitHub 仓库
```

Estos directorios son artefactos locales de ejecución y no se recomienda subirlos a repositorios públicos.

## Configuración

Copia `.env.example` a `.env` y complétalo según necesites:

```env
DEEPSEEK_API_KEY=
OPENAI_API_KEY=

GITHUB_TOKEN=
GITHUB_API_BASE_URL=https://api.github.com

DEEPSEEK_MODEL=deepseek-v4-pro
OPENAI_MODEL=gpt-5.5

TRANSLATION_PROVIDER=disabled
```

Ajustes habituales:

| Ajuste | Descripción |
| --- | --- |
| `DEEPSEEK_API_KEY` | Clave API de DeepSeek para clasificación con IA o respaldo de traducción |
| `OPENAI_API_KEY` | Clave API de OpenAI para clasificación con IA o respaldo de traducción |
| `GITHUB_TOKEN` | GitHub Personal Access Token para ampliar límites de la API |
| `GITHUB_API_BASE_URL` | URL base de la API de GitHub, por defecto `https://api.github.com` |
| `TRANSLATION_PROVIDER` | Origen del README en chino: `zdoc`, `api`, `disabled` |

Las instalaciones nuevas usan por defecto clasificación por reglas locales y desactivan la traducción externa. No se necesita clave de IA para guardar proyectos públicos. Al activar la clasificación o traducción en línea se envía el contenido necesario al servicio elegido. Al actualizar una instancia existente, revisa tu configuración y `.env` para evitar llamadas externas no deseadas. Las consultas a GitHub siguen requiriendo conexión, pero el contenido guardado puede consultarse sin conexión.

## Almacenamiento local

Haz una copia de seguridad de tus datos y conserva tu `.env` antes de actualizar. Al arrancar se añaden automáticamente las columnas faltantes en la base de datos. Rutas predeterminadas:

| Ruta | Contenido |
| --- | --- |
| `data/knowledge.db` | Registros SQLite, categorías, etiquetas, notas personales y ajustes |
| `data/backups/<id>.zip` | Única copia de seguridad automática del código fuente para un proyecto importante |
| `data/backups/<id>.md`, `<id>.json` | Último README descargado y estado de comprobación |
| `vault/` | Notas e índices de proyectos listos para abrir en Obsidian |
| `repos/` | Directorio de trabajo para clonar o actualizar con Git manualmente, independiente del respaldo ZIP |

## Resumen de API

| Método | Ruta | Descripción |
| --- | --- | --- |
| `POST` | `/api/links` | Enviar uno o varios enlaces |
| `POST` | `/api/stars` | Sincronización completa de tus Stars, fusionada por origen |
| `POST` | `/api/check` | Comprobar inmediatamente todos los marcadores activos de GitHub |
| `POST` | `/api/items/{id}/check` | Comprobar un único repositorio |
| `GET` | `/api/items/{id}/zip` | Descargar el archivo de código fuente guardado |
| `POST` | `/api/categories` | Crear o ajustar categorías |
| `GET` | `/api/items` | Consultar la lista de recursos |
| `PATCH` | `/api/items/{id}` | Editar información del recurso |
| `DELETE` | `/api/items/{id}` | Mover a la papelera |
| `POST` | `/api/items/{id}/restore` | Restaurar desde la papelera |
| `DELETE` | `/api/items/{id}/permanent` | Eliminar permanentemente un registro de la papelera; pasa `?delete_zip=true` explícitamente para borrar también el ZIP |
| `POST` | `/api/items/{id}/reclassify` | Reclasificar |
| `POST` | `/api/import/browser-history` | Importar repositorios de GitHub desde el historial del navegador |
| `POST` | `/api/import/github` | Importar desde GitHub Star / Watching / Fork |
| `POST` | `/api/git/update/{id}` | Actualizar un repositorio y sincronizar su README |
| `POST` | `/api/git/update-all` | Actualizar todos los repositorios de GitHub |
| `POST` | `/api/readme/backfill` | Sincronización masiva retroactiva de README |
| `GET` | `/api/settings` | Ver configuración pública |
| `PUT` | `/api/settings` | Actualizar configuración local |
| `POST` | `/api/github/token` | Establecer el GitHub Token para el proceso actual |
| `DELETE` | `/api/github/token` | Borrar el GitHub Token del proceso actual |

Los endpoints de importación por lotes desde el historial del navegador y GitHub admiten `?wait=1`. Envía `PATCH /api/items/{id}` con `{"backup_enabled":true}` para activar la copia de seguridad del código fuente. Envía `PUT /api/settings` con `{"refresh_days":"7","sync_stars":"1"}` para cambiar a comprobaciones semanales y activar la sincronización de Stars.

## Desarrollo y pruebas

La aplicación utiliza Python 3.10+, FastAPI, SQLite, Jinja2 y JavaScript/CSS nativo, sin paso de compilación frontend.

```powershell
.\.venv\Scripts\Activate.ps1

python -m pytest
python -m compileall app
node --check app\static\app.js
```

Convenciones del proyecto:

- Mantener el backend basado en FastAPI y orientado al sistema de archivos local.
- Usar JavaScript nativo en el frontend sin introducir cadena de compilación Node.
- Actualizar `.env.example` y README al añadir nuevas opciones de configuración.
- Añadir pruebas con pytest al incorporar nuevos endpoints o comportamientos clave.
- No subir al repositorio `.env`, bases de datos, bóvedas personales, repositorios clonados ni directorios de caché.

## Notas de seguridad

No hagas commit de lo siguiente:

- `.env`
- `data/`
- `vault/`
- `repos/`
- `.venv/`
- `.idea/`
- `.pytest_cache/`
- Ninguna clave API, GitHub Token, clave privada, cookie ni base de datos del historial del navegador

El archivo `.env.example` del repositorio solo contiene campos vacíos; los secretos reales deben residir únicamente en tu `.env` local o en variables de entorno del sistema.

Se recomienda usar permisos mínimos para el GitHub Token. Sincronizar README de repositorios públicos suele requerir solo lectura de contenido público; para repositorios privados, concede únicamente permisos de solo lectura según sea necesario.

## Preguntas frecuentes

### GitHub API 403 o límite insuficiente

Configura `GITHUB_TOKEN` en `.env` o pega temporalmente un GitHub Personal Access Token en la página de configuración e inténtalo de nuevo.

### No se genera el README en chino

Comprueba `TRANSLATION_PROVIDER`:

- `zdoc`: obtiene traducciones desde páginas indexadas de repositorios públicos. Ve a «Configuración → Clasificación y traducción → Traducción de README», selecciona `zdoc` y guarda; luego pulsa «Comprobar ahora» en los detalles del proyecto. Las comprobaciones programadas también actualizan la traducción. El archivo `README_ZH.md` se guarda junto a las notas locales y puede verse o descargarse desde la página de detalles. No se envía al repositorio remoto ni modifica el ZIP de código. Si el proyecto no está indexado o falla la descarga, se conserva el archivo existente.
- `api`: traduce usando DeepSeek u OpenAI configurados.
- `disabled`: guarda solo el README original y el README en chino ya presente en el repositorio.

## Licencia

Este proyecto es de código abierto bajo la [MIT License](LICENSE). Puedes usar, copiar, modificar y distribuir el código libremente siempre que conserves el aviso de derechos de autor y el texto de la licencia originales.
