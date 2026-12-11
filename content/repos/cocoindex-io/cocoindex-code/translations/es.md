<p align="center">
<img width="2428" alt="cocoindex code" src="https://github.com/user-attachments/assets/d05961b4-0b7b-42ea-834a-59c3c01717ca" />
</p>


<h1 align="center">Búsqueda semántica de código basada en AST</h1>

![effect](https://github.com/user-attachments/assets/cb3a4cae-0e1f-49c4-890b-7bb93317ab60)


CocoIndex Code ofrece búsqueda semántica basada en AST para tu base de código, construida sobre el motor de transformación de datos en Rust [CocoIndex](https://github.com/cocoindex-io/cocoindex). Úsalo desde la CLI o conecta Claude, Codex, Cursor y otros agentes de programación mediante un [Skill](#skill-recommended) o [MCP](#mcp-server).

<div align="center">

[![Discord](https://img.shields.io/discord/1314801574169673738?logo=discord&color=5B5BD6&logoColor=white)](https://discord.com/invite/zpA9S2DR7s)
[![GitHub](https://img.shields.io/github/stars/cocoindex-io/cocoindex?color=5B5BD6)](https://github.com/cocoindex-io/cocoindex)
[![Documentation](https://img.shields.io/badge/Documentation-394e79?logo=readthedocs&logoColor=00B9FF)](https://cocoindex.io/docs/getting_started/quickstart)
[![License](https://img.shields.io/badge/license-Apache%202.0-5B5BD6?logoColor=white)](https://opensource.org/licenses/Apache-2.0)
[![cocoindex-code MCP server](https://glama.ai/mcp/servers/cocoindex-io/cocoindex-code/badge)](https://glama.ai/mcp/servers/cocoindex-io/cocoindex-code)
<!--[![PyPI - Downloads](https://img.shields.io/pypi/dm/cocoindex)](https://pypistats.org/packages/cocoindex) -->
[![PyPI Downloads](https://static.pepy.tech/badge/cocoindex/month)](https://pepy.tech/projects/cocoindex)
[![CI](https://github.com/cocoindex-io/cocoindex/actions/workflows/CI.yml/badge.svg?event=push&color=5B5BD6)](https://github.com/cocoindex-io/cocoindex/actions/workflows/CI.yml)
[![release](https://github.com/cocoindex-io/cocoindex/actions/workflows/release.yml/badge.svg?event=push&color=5B5BD6)](https://github.com/cocoindex-io/cocoindex/actions/workflows/release.yml)


Dale estrella a [CocoIndex](https://github.com/cocoindex-io/cocoindex) si te resulta útil.

[Deutsch](https://readme-i18n.com/cocoindex-io/cocoindex-code?lang=de) |
[English](https://readme-i18n.com/cocoindex-io/cocoindex-code?lang=en) |
[Español](https://readme-i18n.com/cocoindex-io/cocoindex-code?lang=es) |
[français](https://readme-i18n.com/cocoindex-io/cocoindex-code?lang=fr) |
[日本語](https://readme-i18n.com/cocoindex-io/cocoindex-code?lang=ja) |
[한국어](https://readme-i18n.com/cocoindex-io/cocoindex-code?lang=ko) |
[Português](https://readme-i18n.com/cocoindex-io/cocoindex-code?lang=pt) |
[Русский](https://readme-i18n.com/cocoindex-io/cocoindex-code?lang=ru) |
[中文](https://readme-i18n.com/cocoindex-io/cocoindex-code?lang=zh)

</div>


<a id="get-started--zero-config-lets-go"></a>

## Primeros pasos

### Instalación

Con [pipx](https://pipx.pypa.io/stable/installation/):
```bash
pipx install 'cocoindex-code[full]'          # batteries included (local embeddings)
pipx upgrade cocoindex-code                  # upgrade
```

Con [uv](https://docs.astral.sh/uv/getting-started/installation/):
```bash
uv tool install --upgrade 'cocoindex-code[full]'
```

Dos estilos de instalación — reflejan las variantes de imagen Docker con los mismos nombres:
- `cocoindex-code[full]` — todo incluido. Instala `sentence-transformers` para que los embeddings locales (sin necesidad de clave API) funcionen de inmediato. El asistente interactivo `ccc init` usa por defecto [Snowflake/snowflake-arctic-embed-xs](https://huggingface.co/Snowflake/snowflake-arctic-embed-xs).
- `cocoindex-code` (slim) — solo LiteLLM; requiere un proveedor de embeddings en la nube y una clave API. Úsalo cuando no quieras las dependencias de embeddings locales (~1 GB de torch + transformers).

A continuación, configura tu [integración con agente de programación](#coding-agent-integration) — o salta a [Uso manual de la CLI](#manual-cli-usage) si prefieres control directo.

## Integración con agentes de programación

Este repositorio es un **único marketplace de plugins** (`.claude-plugin/marketplace.json`) consumido tanto por **Claude Code** como por **Grok** — mismo id de plugin `cocoindex-code`, mismo skill `ccc`. Grok activa opcionalmente los hooks y el servidor MCP incluidos con `--trust`; los usuarios de Claude Code pueden instalar el mismo marketplace y usar solo el skill o cargar hooks/MCP del plugin según necesiten.

### Skill (recomendado)

Instala el skill `ccc` para que tu agente de programación use automáticamente la búsqueda semántica cuando la necesite:

```bash
npx skills add cocoindex-io/cocoindex-code
```

El skill enseña al agente a gestionar la inicialización, la indexación y la búsqueda, por lo que no necesitas ejecutar `ccc init` ni `ccc index` tú mismo. El agente mantiene el índice actualizado mientras trabajas.

El agente usa la búsqueda semántica automáticamente cuando resulta útil. También puedes pedírselo explícitamente — basta con pedirle que busque en el código, p. ej., *"find how user sessions are managed"*, o escribir `/ccc` para invocar el skill directamente.

Funciona con [Claude Code](https://docs.anthropic.com/en/docs/claude-code) y otros agentes compatibles con skills.

#### Marketplace de plugins de Claude Code

Para usuarios de Claude Code, este repositorio también es un [marketplace de plugins](https://code.claude.com/docs/en/plugin-marketplaces). Instala el skill desde Claude Code con:

```text
/plugin marketplace add cocoindex-io/cocoindex-code
/plugin install cocoindex-code@cocoindex-code
```

Esto incluye la misma skill `ccc`, con fijación de versión y `/plugin marketplace update` para actualizar.

Existe una copia del plugin solo con la skill, sin hooks ni servidor MCP, en [`plugins/cocoindex-code/`](plugins/cocoindex-code/) para el directorio de plugins de Claude: la misma skill `ccc`, un icono y un README breve, nada más.

El repositorio también incluye `hooks/hooks.json` y `.mcp.json` para Grok (y para las instalaciones del plugin en Claude Code que cargan esos archivos); los usuarios de Claude que solo quieran la búsqueda por skill pueden usar la skill por sí sola y añadir MCP manualmente en la sección [Servidor MCP](#mcp-server) de abajo en lugar de usar el `.mcp.json` incluido.

#### Plugin de Grok

Para usuarios de [Grok](https://github.com/xai-org/grok), instala mediante el sistema de plugins de Grok. El plugin incluye tres componentes:

| Componente | Propósito |
|-----------|---------|
| **Skill** (`skills/ccc/`) | El agente ejecuta `ccc search` / `ccc index` mediante la CLI (igual que Claude Code arriba) |
| **Hook** (`hooks/hooks.json`) | `SessionStart` + `PostToolUse` (Edit/Write/…) → `ccc index` incremental cuando existe `.cocoindex_code/settings.yml` (nunca en el directorio que contiene los ajustes de usuario de ccc, `~` por defecto) |
| **MCP** (`.mcp.json`) | Servidor stdio `ccc mcp` — herramienta `search` con `refresh_index=true` por defecto |

Grok **no** importa `enabledPlugins` ni la caché de plugins de Claude; instálalo por separado incluso si ya usas cocoindex en Claude Code.

**Instalación completa** (skill + hook + MCP):

```bash
grok plugin marketplace add cocoindex-io/cocoindex-code
grok plugin install cocoindex-io/cocoindex-code --trust
grok plugin enable cocoindex-code
```

Prefiere la forma abreviada de GitHub (`cocoindex-io/cocoindex-code`) para instalar — `grok plugin install cocoindex-code` puede fallar si ningún plugin del marketplace coincide con ese nombre simple.

`--trust` es necesario para que Grok active los hooks y el servidor MCP del plugin (los skills se cargan al habilitar el plugin).

**Solo skill** (equivalente a Claude Code — sin hook de autoindexación, sin herramienta MCP):

Instala y habilita como arriba, y luego desactiva los componentes opcionales:

1. **Hooks** — abre `/hooks`, selecciona los hooks `SessionStart` / `PostToolUse` de `cocoindex-code`, pulsa `Space` para desactivar.
2. **MCP** — abre `/mcps`, selecciona `cocoindex-code`, pulsa `Space` para desactivar; o persístelo en `~/.grok/config.toml`:

```toml
[mcp_servers.cocoindex-code]
enabled = false
```

El agente sigue gestionando la indexación mediante el skill `ccc` (`ccc index` / `ccc search --refresh` cuando está desactualizado), igual que Claude Code.

Para evitar importar servidores MCP de tu configuración de usuario de Claude/Cursor (ajena a este plugin):

```toml
[compat.claude]
mcps = false

[compat.cursor]
mcps = false
```

#### Plugin de Oh My Pi

[Oh My Pi](https://github.com/can1357/oh-my-pi) lee `.omp-plugin/marketplace.json` (preferido) y recurre a `.claude-plugin/marketplace.json`.

```bash
omp plugin marketplace add cocoindex-io/cocoindex-code
omp plugin install cocoindex-code@cocoindex-code --scope project
```

Después reinicia la sesión (`/reload-plugins` no recarga extensiones). Requiere `ccc` en `PATH` (`uv tool install --upgrade 'cocoindex-code[full]'`).

| Componente | Propósito |
|-----------|---------|
| **Skill** (`skills/ccc/`) | El agente ejecuta `ccc search` / `ccc index` mediante la CLI |
| **Hook** (`extensions/ccc-index.ts` vía `package.json#omp.extensions`) | `session_start` + `tool_result` tras edición → `ccc index` incremental cuando existe `.cocoindex_code/settings.yml` (nunca en el directorio que contiene los ajustes de usuario de ccc, `~` por defecto) |
| **MCP** (`.mcp.json`) | Servidor stdio `ccc mcp` |

OMP **no** ejecuta hooks de comandos `hooks/hooks.json` de Claude. La extensión TypeScript es el equivalente en OMP al par SessionStart + PostToolUse de Claude/Grok.

Solo skill (sin MCP, sin autoindexación): instala el skill mediante `npx skills add cocoindex-io/cocoindex-code`, o ejecuta `ccc search` / `ccc index` desde la shell.

#### Extensión de Gemini CLI

[Gemini CLI](https://github.com/google-gemini/gemini-cli) instala el repositorio como extensión (`gemini-extension.json`): el servidor `ccc mcp`, además de `GEMINI.md`, las instrucciones de la skill `ccc` como archivo de contexto de la extensión.

```bash
gemini extensions install https://github.com/cocoindex-io/cocoindex-code
```

Requiere `ccc` en el `PATH` (`uv tool install --upgrade 'cocoindex-code[full]'`). Actualiza con `gemini extensions update cocoindex-code`.

#### Manifiestos de Agent Plugins

La raíz del repositorio también incluye `plugin.json` y `mcp.json` en el formato [Agent Plugins](https://agent-plugins.org/), para Codex y otros clientes que leen ese estándar: la skill `ccc` en `skills/` y el mismo servidor `ccc mcp` que la línea de Codex en la sección [Servidor MCP](#mcp-server) registra a mano.

### Servidor MCP

<!-- Ownership marker for the official MCP registry. It must match "name" in server.json. Keep the next line. -->
<!-- mcp-name: io.github.cocoindex-io/cocoindex-code -->

Alternativamente, usa `ccc mcp` para ejecutarlo como servidor MCP:

<details>
<summary>Claude Code</summary>

```bash
claude mcp add cocoindex-code -- ccc mcp
```
</details>

<details>
<summary>Codex</summary>

```bash
codex mcp add cocoindex-code -- ccc mcp
```
</details>

<details>
<summary>OpenCode</summary>

```bash
opencode mcp add
```
Introduce el nombre del servidor MCP: `cocoindex-code`
Selecciona el tipo de servidor MCP: `local`
Introduce el comando a ejecutar: `ccc mcp`

O usa opencode.json:
```json
{
  "$schema": "https://opencode.ai/config.json",
  "mcp": {
    "cocoindex-code": {
      "type": "local",
      "command": [
        "ccc", "mcp"
      ]
    }
  }
}
```
</details>

<details>
<summary>Kilo Code</summary>

Añade un servidor MCP local en `~/.config/kilo/kilo.jsonc`, `kilo.jsonc` o `.kilo/kilo.jsonc`:

```json
{
  "mcp": {
    "cocoindex-code": {
      "type": "local",
      "command": ["ccc", "mcp"],
      "enabled": true
    }
  }
}
```
</details>

<details>
<summary>Oh My Pi</summary>

Prefiere la instalación del marketplace de arriba. MCP manual de proyecto (`.omp/mcp.json`):

```json
{
  "mcpServers": {
    "cocoindex-code": {
      "command": "ccc",
      "args": ["mcp"]
    }
  }
}
```
</details>

Una vez configurado, el agente puede usar la búsqueda semántica para encontrar código por descripción, explorar bases de código desconocidas y localizar implementaciones sin conocer nombres exactos.

> **Nota:** El comando `cocoindex-code` (sin subcomando) sigue funcionando como servidor MCP por compatibilidad hacia atrás. Crea automáticamente los ajustes a partir de variables de entorno en la primera ejecución.

<details>
<summary>Referencia de herramientas MCP</summary>

Al ejecutarse como servidor MCP (`ccc mcp`), se expone la siguiente herramienta:

**`search`** — Busca en la base de código mediante similitud semántica.

```
search(
    query: str,                          # Natural language query or code snippet
    limit: int = 5,                      # Maximum results (1-100)
    offset: int = 0,                     # Pagination offset
    refresh_index: bool = True,          # Refresh index before querying
    languages: list[str] | None = None,  # Filter by language (e.g. ["python", "typescript"])
    paths: list[str] | None = None,      # Filter by path glob (e.g. ["src/utils/*"])
)
```

Devuelve fragmentos de código coincidentes con ruta de archivo, lenguaje, contenido del código, números de línea y puntuación de similitud.
</details>

## Uso manual de la CLI

También puedes usar la CLI directamente — útil para control manual, ejecutar la indexación tras cambiar ajustes, comprobar el estado o buscar fuera de un agente.

```bash
ccc init                                # initialize project (creates settings)
ccc index                               # build the index
ccc search "authentication logic"       # search!
```

El demonio en segundo plano se inicia automáticamente en el primer uso.

> **Consejo:** Puedes omitir `ccc init` e ir directo a `ccc index` — inicializa automáticamente los proyectos nuevos con ajustes predeterminados. Si también faltan los ajustes globales (primer uso en la máquina), te guía por la misma configuración del modelo que `ccc init` cuando se ejecuta de forma interactiva; las ejecuciones no interactivas (scripts, hooks) siguen requiriendo ejecutar `ccc init` una vez primero.

> **Nota:** `ccc index` nunca inicializa automáticamente el directorio que contiene el directorio de ajustes de usuario de ccc: tu directorio personal por defecto (`~/.cocoindex_code` guarda los ajustes globales y archivos del demonio), o el padre de `$COCOINDEX_CODE_DIR` cuando ese directorio se llama `.cocoindex_code`. Un proyecto allí cubriría todos los repositorios debajo de él. Los hooks del editor omiten ese directorio incluso si ya es un proyecto. Si una versión anterior de ccc convirtió tu directorio personal en un proyecto (existe `~/.cocoindex_code/settings.yml`), ejecuta `ccc reset --all` en tu directorio personal: elimina los ajustes e índices de ese proyecto y conserva tus ajustes globales. Para indexar todo tu directorio personal a propósito, ejecuta `ccc init` allí.

### Referencia de la CLI

| Comando | Descripción |
|---------|-------------|
| `ccc init` | Inicializa un proyecto — crea archivos de configuración, añade `.cocoindex_code/` a `.gitignore` |
| `ccc index` | Construye o actualiza el índice (auto-inicializa si hace falta). Muestra progreso en tiempo real. |
| `ccc search <query>` | Búsqueda semántica en toda la base de código |
| `ccc grep <pattern> [path]` | Búsqueda estructural de código por ejemplo (sin necesidad de índice) |
| `ccc status` | Muestra estadísticas del índice (cantidad de fragmentos, archivos, desglose por lenguaje) |
| `ccc duplicates` | Agrupa fragmentos similares del índice existente |
| `ccc mcp` | Ejecuta como servidor MCP en modo stdio |
| `ccc doctor` | Ejecuta diagnósticos — comprueba ajustes, demonio, modelo, coincidencia de archivos y salud del índice |
| `ccc reset` | Elimina las bases de datos del índice. `--all` también elimina los ajustes. `-f` omite la confirmación. |
| `ccc version` | Imprime la versión de la CLI |
| `ccc daemon status` | Muestra la versión del demonio, tiempo activo y proyectos cargados |
| `ccc daemon restart` | Reinicia el demonio en segundo plano |
| `ccc daemon stop` | Detiene el demonio |

### Opciones de búsqueda

```bash
ccc search database schema                           # basic search
ccc search --lang python --lang markdown schema      # filter by language
ccc search --path 'src/utils/*' query handler        # filter by path
ccc search --offset 10 --limit 5 database schema     # pagination
ccc search --refresh database schema                 # update index first, then search
```

Por defecto, `ccc search` limita los resultados a tu directorio de trabajo actual (relativo a la raíz del proyecto). Usa `--path` para anularlo.

### Encontrar código similar en un repositorio

Construye el índice con `ccc index` antes de ejecutar `ccc duplicates`.

```bash
ccc duplicates                                          # whole index, default threshold 0.95
ccc duplicates --lang python --path 'src/*'             # filter by language and path
ccc duplicates --threshold 0.98 --min-lines 10 --json   # near-identical chunks of 10+ lines
```

El comando lee los embeddings almacenados sin ejecutar el modelo ni actualizar el índice. Cada grupo está conectado por pares con puntuación igual o superior a `--threshold` (0.95 por defecto). Dos fragmentos del mismo grupo pueden quedar conectados mediante un tercer fragmento aunque su propia puntuación esté por debajo del umbral, por lo que un umbral bajo puede fusionar muchos fragmentos débilmente relacionados en un grupo grande. Los fragmentos del mismo archivo cuyos rangos de líneas se solapan nunca coinciden entre sí, porque el indexador solapa fragmentos vecinos. Trata los grupos de similitud como candidatos para revisión manual. La comparación exacta tarda tiempo cuadrático respecto al número de fragmentos seleccionados, así que usa filtros de archivo y lenguaje en índices grandes.

### Búsqueda estructural (`ccc grep`)

`ccc grep` encuentra código por **estructura**, no por texto — escribes un patrón de ejemplo y coincide con el árbol sintáctico (mediante `code_match` de cocoindex), por lo que el formato, los espacios en blanco y los tokens intermedios no importan. Se ejecuta totalmente en local: no requiere índice, demonio ni embeddings.

```bash
ccc grep 'def \NAME(\(ARGS*\)):'                      # every Python function def under the cwd
ccc grep 'foo(\(ARGS*\))' src/                        # calls to foo(...) anywhere under src/
ccc grep 'fn \NAME(\(A*\))' --lang rust               # restrict to one language
ccc grep 'class \NAME:' --path 'tests/**'            # restrict to a path glob
ccc grep 'TODO(\(A*\))' path/to/file.py               # a single file
```

Las metavariables usan el sigilo `\`: `\NAME` captura un nodo, `\(NAME*\)` una secuencia de hermanos, `\_`/`\*` coinciden de forma anónima. El patrón se compara por lenguaje, de modo que una sola invocación escanea cada archivo fuente compatible (los demás se omiten). Dentro de un proyecto inicializado, `ccc grep` respeta los patrones include/exclude del proyecto y `.gitignore`; de lo contrario, escanea todos los archivos fuente compatibles bajo la ruta.

Los resultados fluyen a la terminal archivo por archivo conforme se encuentra cada coincidencia (en orden de finalización, ya que los archivos se comparan en paralelo) en lugar de todos al final. Cada archivo coincidente muestra su rango de líneas; en un TTY la ruta aparece coloreada, los números de línea atenuados y el contexto no coincidente alrededor de la coincidencia atenuado para que destaque.

> **Nota:** `ccc grep` depende de la función estructural `code_match` de cocoindex. Hasta que se incluya en una versión publicada de cocoindex, ejecútalo contra una compilación local de cocoindex.

## Docker

Hay una imagen Docker disponible para equipos que desean una configuración reproducible y sin dependencias — sin necesidad de Python, `uv` ni dependencias del sistema en el host.

El enfoque recomendado es un **contenedor persistente**: inícialo una vez y usa `docker exec` para ejecutar comandos de la CLI o conectar sesiones MCP a él. El demonio interior permanece caliente entre sesiones, de modo que el modelo de embeddings se carga una sola vez.

### Elegir una imagen

Se publican dos variantes en cada lanzamiento:

| Etiqueta | Tamaño | Backends de embeddings | Cuándo elegirla |
|---|---|---|---|
| `cocoindex/cocoindex-code:latest` (slim, por defecto) | ~450 MB | LiteLLM (nube: OpenAI, Voyage, Gemini, Ollama, …) | La mayoría de los usuarios. Embeddings en la nube, imagen más pequeña, descargas rápidas. |
| `cocoindex/cocoindex-code:full` | ~5 GB | sentence-transformers (local) + LiteLLM | Cuando quieres embeddings locales sin clave API, o un contenedor listo para usar sin conexión. Más pesada por torch + transformers. |

El resto de esta sección usa `:latest` — sustitúyelo por `:full` en los comandos `image:` / `docker run` si quieres la variante completa.

> **Usuarios de Mac con la variante `:full`:** la inferencia local de embeddings dentro de Docker solo usa CPU, porque Docker en macOS no puede acceder a la GPU Metal (MPS) de Apple. Si quieres embeddings locales e inferencia rápida, instala de forma nativa: `pipx install 'cocoindex-code[full]'`. La variante `:latest` (slim) no se ve afectada — LiteLLM ejecuta el modelo en el lado del proveedor, así que Docker frente a nativo no supone ninguna diferencia.

### Inicio rápido — `docker compose up -d`

Levántalo en una línea — sin necesidad de clonar (bash / zsh):

```bash
# macOS / Windows
docker compose -f <(curl -L https://raw.githubusercontent.com/cocoindex-io/cocoindex-code/refs/heads/main/docker/docker-compose.yml) up -d

# Linux (aligns file ownership on bind-mounted paths with your host user)
PUID=$(id -u) PGID=$(id -g) docker compose -f <(curl -L https://raw.githubusercontent.com/cocoindex-io/cocoindex-code/refs/heads/main/docker/docker-compose.yml) up -d
```

O descarga [`docker/docker-compose.yml`](./docker/docker-compose.yml) y ejecuta `docker compose up -d` junto a él (funciona en cualquier shell, incluidos cmd / PowerShell de Windows).

Por defecto tu directorio personal se monta en el contenedor (define `COCOINDEX_HOST_WORKSPACE` para restringirlo a una carpeta de código concreta). Los datos del índice y la caché del modelo de embeddings persisten en un volumen Docker entre reinicios. Tu archivo de configuración global en `$HOME/.cocoindex_code/global_settings.yml` es visible y editable en el host; los cambios surten efecto en tu siguiente comando `ccc`.

> **Elegir otra imagen:** define `COCOINDEX_CODE_IMAGE` para anular la predeterminada. Por ejemplo, la variante `:full` o GHCR:
> ```bash
> COCOINDEX_CODE_IMAGE=cocoindex/cocoindex-code:full docker compose up -d
> COCOINDEX_CODE_IMAGE=ghcr.io/cocoindex-io/cocoindex-code:latest docker compose up -d
> ```

### O bien: `docker run`

<details>
<summary>Docker Desktop (macOS / Windows)</summary>

```bash
docker run -d --name cocoindex-code \
  --volume "$HOME:/workspace" \
  --volume cocoindex-data:/var/cocoindex \
  -e COCOINDEX_CODE_HOST_PATH_MAPPING="/workspace=$HOME" \
  cocoindex/cocoindex-code:latest
```
</details>

<details>
<summary>Linux (con <code>PUID</code>/<code>PGID</code>)</summary>

```bash
docker run -d --name cocoindex-code \
  -e PUID=$(id -u) -e PGID=$(id -g) \
  --volume "$HOME:/workspace" \
  --volume cocoindex-data:/var/cocoindex \
  -e COCOINDEX_CODE_HOST_PATH_MAPPING="/workspace=$HOME" \
  cocoindex/cocoindex-code:latest
```
</details>

### Envoltorio de shell para comandos `ccc`

Pega esto en `~/.bashrc` / `~/.zshrc` para que `ccc` se sienta nativo en el host y seleccione automáticamente el proyecto adecuado según tu directorio actual:

```bash
ccc() {
  docker exec -it -e COCOINDEX_CODE_HOST_CWD="$PWD" cocoindex-code ccc "$@"
}
```

Ahora haz `cd` a un proyecto dentro de tu espacio de trabajo y ejecuta `ccc init`, `ccc index`, `ccc search ...` o `ccc status`.

### Conecta tu agente de programación

<details>
<summary>Claude Code</summary>

Registra MCP desde dentro del proyecto objetivo para que `$PWD` apunte allí:

```bash
claude mcp add cocoindex-code -- docker exec -i \
  -e COCOINDEX_CODE_HOST_CWD="$PWD" cocoindex-code ccc mcp
```

O mediante `.mcp.json`:

```json
{
  "mcpServers": {
    "cocoindex-code": {
      "type": "stdio",
      "command": "docker",
      "args": [
        "exec",
        "-i",
        "-e",
        "COCOINDEX_CODE_HOST_CWD=${PWD}",
        "cocoindex-code",
        "ccc",
        "mcp"
      ]
    }
  }
}
```

> Nota: usa `-i` (no `-it`). La bandera `-t` asigna una terminal, lo que interfiere con la mensajería JSON de MCP por stdin/stdout — añádela solo para comandos interactivos de `ccc` como `ccc init`.
</details>

<details>
<summary>Codex</summary>

```bash
codex mcp add cocoindex-code -- docker exec -i \
  -e COCOINDEX_CODE_HOST_CWD="$PWD" cocoindex-code ccc mcp
```
</details>

### Actualizar desde una imagen anterior

Las imágenes anteriores usaban volúmenes separados `cocoindex-db` y `cocoindex-model-cache`; la imagen actual los consolida en un único volumen `cocoindex-data`. Antes de descargar la nueva imagen, elimina el contenedor y los volúmenes antiguos — los índices se reconstruyen en tu próximo `ccc index`, y el modelo de embeddings se vuelve a rellenar automáticamente en el primer arranque:

```bash
docker rm -f cocoindex-code
docker volume rm cocoindex-db cocoindex-model-cache
```

### Configuración mediante variables de entorno

Pasa la configuración a `docker run` / compose con `-e`:

```bash
# Extra extensions (e.g. Typesafe Config, SBT build files)
-e COCOINDEX_CODE_EXTRA_EXTENSIONS="conf,sbt"

# Exclude build artefacts (Scala/SBT example)
-e COCOINDEX_CODE_EXCLUDE_PATTERNS='["**/target/**","**/.bloop/**","**/.metals/**"]'

# Set an API key
-e VOYAGE_API_KEY=your-key
```

> **Nota de seguridad:** montar `$HOME` otorga al contenedor acceso de lectura y escritura a todo lo que hay debajo. Si es demasiado amplio, monta un directorio más acotado (`COCOINDEX_HOST_WORKSPACE=/path/to/code`).

### Construir la imagen localmente

```bash
docker build -t cocoindex-code:local -f docker/Dockerfile .
```

## Características
- **Búsqueda semántica de código**: Encuentra código relevante mediante consultas en lenguaje natural cuando grep no funciona bien.
- **Indexación incremental**: El [motor de indexación en Rust](https://github.com/cocoindex-io/cocoindex) reindexa solo los archivos modificados.
- **Soporte multilenguaje**: Python, JavaScript/TypeScript, Rust, Go, Java, C/C++, C#, SQL, Shell y más.
- **Almacenamiento integrado**: No requiere configurar una base de datos.
- **Proveedores de embeddings**: SentenceTransformers local mediante el extra `[full]`, sin clave API, o más de 100 proveedores en la nube mediante LiteLLM.

## Configuración

Para una guía detallada sobre cómo elegir y configurar modelos de embeddings, consulta [EMBEDDINGS.md](EMBEDDINGS.md).

La configuración reside en dos archivos YAML, ambos creados automáticamente por `ccc init`.

### Ajustes de usuario (`~/.cocoindex_code/global_settings.yml`)

Compartido entre todos los proyectos. Controla el modelo de embeddings y las variables de entorno para el demonio.

```yaml
embedding:
  provider: sentence-transformers                    # or "litellm"
  model: Snowflake/snowflake-arctic-embed-xs
  device: mps                                        # optional: cpu, cuda, mps (auto-detected if omitted)
  min_interval_ms: 300                               # optional: pace LiteLLM embedding requests to reduce 429s; defaults to 5 for LiteLLM
  mps_low_watermark_ratio: 0.4                       # optional: PyTorch allocator soft limit
  mps_high_watermark_ratio: 0.5                      # optional: PyTorch allocator hard limit

  # Optional extra kwargs passed to the embedder, separately for indexing vs query.
  # `ccc init` auto-populates these for known models (e.g. Cohere, Voyage, Nvidia NIM,
  # nomic-ai code-retrieval models, Snowflake arctic-embed).
  # indexing_params:
  #   input_type: search_document        # litellm: input_type
  # query_params:
  #   input_type: search_query           # sentence-transformers: prompt_name

envs:                                                # extra environment variables for the daemon
  OPENAI_API_KEY: your-key                           # only needed if not already in your shell environment

daemon:
  idle_timeout_minutes: 180                          # optional: exit the daemon after this long without client activity (default 180, 0 = never)
  keep_alive_with_mcp: true                          # optional: keep the daemon warm while an MCP client is connected (default true)
```

> **Nota:** El demonio hereda tu entorno de shell. Si una clave API (p. ej., `OPENAI_API_KEY`) ya está definida como variable de entorno, no necesitas duplicarla en `envs`. El campo `envs` es solo para valores que no están en tu entorno.

> **Seguridad de memoria en Apple Silicon:** Las llamadas a SentenceTransformer en MPS usan el [subproceso GPU aislado de CocoIndex](https://github.com/cocoindex-io/cocoindex/blob/v1.0.18/python/cocoindex/_internal/runner.py), manteniendo el modelo cargado mientras aíslan las asignaciones de Metal respecto al demonio. Los límites inferior y superior son proporciones del conjunto de trabajo máximo recomendado por PyTorch; aquí son por defecto `0.4` y `0.5`. CocoIndex reintenta los fallos por falta de memoria en MPS con lotes progresivamente más pequeños, y cocoindex-code [libera la caché sin usar del asignador](https://docs.pytorch.org/docs/stable/generated/torch.mps.empty_cache.html) tras cada ejecución de indexación. Las variables de entorno explícitas `COCOINDEX_RUN_GPU_IN_SUBPROCESS`, `PYTORCH_MPS_LOW_WATERMARK_RATIO` y `PYTORCH_MPS_HIGH_WATERMARK_RATIO` tienen prioridad sobre estos valores predeterminados.

> **Concurrencia de indexación:** Varios proyectos pueden preparar índices de forma concurrente, mientras CocoIndex serializa sus llamadas GPU a través de su único subproceso MPS. Una búsqueda solo espera cuando su propio proyecto aún necesita el índice inicial.

> **Tiempo de espera por inactividad:** el demonio en segundo plano mantiene el modelo de embeddings en RAM, por lo que finaliza tras `daemon.idle_timeout_minutes` sin actividad del cliente y se reinicia automáticamente en tu próximo comando `ccc` o búsqueda MCP. Por defecto, una sesión MCP activa envía latidos periódicos para que el demonio permanezca caliente mientras tu agente de programación está conectado. Define `daemon.keep_alive_with_mcp: false` para permitir que el demonio salga por inactividad durante sesiones MCP largas y libere el modelo entre peticiones reales. Define `idle_timeout_minutes: 0` para mantener el demonio ejecutándose indefinidamente.

> **Ubicación personalizada:** define `COCOINDEX_CODE_DIR` para ubicar `global_settings.yml` en un lugar distinto a `~/.cocoindex_code/` — útil si quieres que el archivo viva junto a tus proyectos (p. ej., en una carpeta sincronizada).

#### `indexing_params` / `query_params`

Algunos modelos de embeddings exponen modos distintos para documentos frente a consultas (recuperación asimétrica). Por ejemplo, los modelos v3 de Cohere requieren `input_type: search_document` al generar embeddings del corpus e `input_type: search_query` al generar embeddings de una consulta de usuario; varios modelos de SentenceTransformers usan `prompt_name: passage` / `prompt_name: query` con el mismo fin. Estas opciones se configuran bajo `indexing_params` y `query_params`:

```yaml
embedding:
  provider: litellm
  model: cohere/embed-english-v3.0
  indexing_params:
    input_type: search_document
  query_params:
    input_type: search_query
```

`ccc init` rellena estos valores automáticamente para los modelos que reconoce — incluidos todos los Cohere v3, Voyage, Nvidia NIM, Gemini embedding (`gemini/gemini-embedding-*`, `gemini/text-embedding-*`, `gemini/embedding-*` — LiteLLM asigna automáticamente `input_type` al `task_type` de Gemini), `nomic-ai/CodeRankEmbed`, `nomic-ai/nomic-embed-code`, `nomic-ai/nomic-embed-text-v1`/`v1.5`, `mixedbread-ai/mxbai-embed-large-v1` y la familia `Snowflake/snowflake-arctic-embed-*` — e imprime los valores predeterminados elegidos. Para otros modelos, deja una plantilla comentada bajo `embedding:` para que puedas rellenarla manualmente.

Los embeddings de OpenAI (`text-embedding-3-*`, `text-embedding-ada-002`) quedan fuera de la lista intencionadamente: son simétricos y no tienen un parámetro equivalente.

**Claves aceptadas:** `prompt_name` (sentence-transformers) e `input_type` (litellm). Otras claves son rechazadas al iniciar el demonio con un error claro. Nota: `dimensions` no se expone aquí intencionadamente — la dimensión de salida debe ser idéntica para indexación y consulta, por lo que es un ajuste global del modelo y no por lado.

**Doctor comprueba ambos lados.** `ccc doctor` ejercita el modelo una vez con `indexing_params` y otra con `query_params`, informando cada uno como una entrada independiente `Model Check (indexing)` / `Model Check (query)` — de modo que una mala configuración en un lado sea diagnosticable sin quedar oculta tras el otro.

**Aviso de puente heredado:** si estás actualizando desde una versión anterior y tu `global_settings.yml` usa `nomic-ai/CodeRankEmbed` o `nomic-ai/nomic-embed-code` sin `indexing_params` / `query_params`, el demonio sigue aplicando el comportamiento previo (`prompt_name: query` en tiempo de consulta) e imprime un aviso único pidiéndote que hagas explícito el ajuste. Puedes silenciar el aviso añadiendo un bloque vacío como `query_params: {}`.

### Ajustes del proyecto (`<project>/.cocoindex_code/settings.yml`)

Por proyecto. Controla qué archivos indexar.

```yaml
include_patterns:
  - "**/*.py"
  - "**/*.js"
  - "**/*.ts"
  - "**/*.rs"
  - "**/*.go"
  # ... (sensible defaults for 28+ file types)

exclude_patterns:
  - "**/.*"                # hidden directories
  - "**/__pycache__"
  - "**/node_modules"
  - "**/dist"
  # ...

max_file_size: 500KB       # skip files larger than this (default: no limit)

language_overrides:
  - ext: inc               # treat .inc files as PHP
    lang: php

chunkers:
  - ext: toml              # use a custom chunker for .toml files
    module: example_toml_chunker:toml_chunker
```

> `.cocoindex_code/` se añade automáticamente a `.gitignore` durante init.

`max_file_size` mantiene archivos empaquetados o generados fuera del índice sin tener que enumerarlos en `exclude_patterns`. Acepta un recuento simple de bytes (`1048576`) o un tamaño con sufijo de unidad binaria: `B`, `KB`, `MB`, `GB` (sin distinción entre mayúsculas y minúsculas, así que `500KB` y `500 kb` son lo mismo). El límite es inclusivo, y omitir la clave indexa archivos de cualquier tamaño. Se aplica dondequiera que actúe la coincidencia de archivos del proyecto, por lo que `ccc grep` omite los mismos archivos.

Tras editar `include_patterns`, `exclude_patterns`, `max_file_size` o `language_overrides`:

- Ejecuta `ccc doctor` para previsualizar qué archivos coinciden.
- Ejecuta `ccc index` o `ccc search --refresh ...` para actualizar el índice existente.
- No necesitas eliminar el índice ni reiniciar el demonio para estos cambios de coincidencia de archivos.
- Tras cualquier cambio en `language_overrides`, la siguiente ejecución vuelve a dividir en fragmentos todos los archivos, incluidos aquellos cuyo contenido no cambió; la ejecución los reporta como reprocesados. Los fragmentos cuyo texto no cambió conservan sus embeddings en caché.

Si añades o cambias `chunkers` personalizados, o editas un módulo chunker, reinicia el demonio (`ccc daemon restart`) y luego ejecuta `ccc index`. El demonio importa los chunkers una vez al arrancar, así que hasta que se reinicie seguirá ejecutando el código del chunker anterior. La primera ejecución tras el reinicio vuelve a dividir todos los archivos, no solo aquellos a los que aplica la entrada modificada; los fragmentos cuyo texto no cambió conservan sus embeddings en caché. Un chunker se considera cambiado cuando cambia su valor `module:` o cuando cambia el archivo del módulo que nombra. Las ediciones en otros módulos que ese archivo importe no se detectan: tras una edición así, modifica también el propio archivo del módulo del chunker (por ejemplo, incrementa un comentario de versión en él).

Usa `chunkers` cuando quieras controlar cómo se divide un tipo de archivo en fragmentos antes de indexar.

`module: example_toml_chunker:toml_chunker` significa:
- `example_toml_chunker` es un módulo Python local
- `toml_chunker` es la función dentro de ese módulo

En la práctica, esto suele significar:
- creas un archivo Python en tu proyecto, por ejemplo `example_toml_chunker.py`
- añades una función en ese archivo
- apuntas `settings.yml` a ella con `module.path:function_name`

La función debe usar esta firma:

```python
from pathlib import Path
from cocoindex_code.chunking import Chunk

def my_chunker(path: Path, content: str) -> tuple[str | None, list[Chunk]]:
    ...
```

- `path` es el archivo que se está indexando
- `content` es el texto completo de ese archivo
- devuelve `language_override` como una cadena como `"toml"` si quieres anular la detección de lenguaje
- devuelve `None` como `language_override` si quieres conservar el lenguaje detectado
- devuelve una `list[Chunk]` con los fragmentos que quieres almacenar en el índice

Consulta [`src/cocoindex_code/chunking.py`](./src/cocoindex_code/chunking.py) para los tipos públicos y [`tests/example_toml_chunker.py`](./tests/example_toml_chunker.py) para un ejemplo completo.

## Modelos de embeddings

Con el extra `[full]` instalado, `ccc init` usa por defecto un modelo local de SentenceTransformers ([Snowflake/snowflake-arctic-embed-xs](https://huggingface.co/Snowflake/snowflake-arctic-embed-xs)) — sin necesidad de clave API. Para usar un modelo distinto, edita `~/.cocoindex_code/global_settings.yml`.

> Las entradas `envs` de abajo solo son necesarias si la clave no está ya en tu entorno de shell — el demonio hereda tu entorno automáticamente.

<details>
<summary>Ollama (Local)</summary>

```yaml
embedding:
  model: ollama/nomic-embed-text
```

Define `OLLAMA_API_BASE` en `envs:` si tu servidor Ollama no está en `http://localhost:11434`.

</details>

<details>
<summary>OpenAI</summary>

```yaml
embedding:
  model: text-embedding-3-small
  min_interval_ms: 300                               # optional: override the 5ms LiteLLM default
envs:
  OPENAI_API_KEY: your-api-key
```

</details>

<details>
<summary>Compatible con OpenAI (endpoint personalizado)</summary>

Muchos proveedores (vLLM, LM Studio, LocalAI, Together, Fireworks, DeepInfra, …) exponen una API de embeddings compatible con OpenAI. Usa el prefijo `openai/` y apunta `OPENAI_BASE_URL` a tu endpoint:

```yaml
embedding:
  model: openai/your-model-name
envs:
  OPENAI_BASE_URL: https://your-endpoint/v1
  OPENAI_API_KEY: your-api-key
```

No añadas `/embeddings` a la URL base — LiteLLM se encarga de ello.

</details>

<details>
<summary>Azure OpenAI</summary>

```yaml
embedding:
  model: azure/your-deployment-name
envs:
  AZURE_API_KEY: your-api-key
  AZURE_API_BASE: https://your-resource.openai.azure.com
  AZURE_API_VERSION: "2024-06-01"
```

</details>

<details>
<summary>Gemini</summary>

```yaml
embedding:
  model: gemini/gemini-embedding-001
envs:
  GEMINI_API_KEY: your-api-key
```

</details>

<details>
<summary>Mistral</summary>

```yaml
embedding:
  model: mistral/mistral-embed
envs:
  MISTRAL_API_KEY: your-api-key
```

</details>

<details>
<summary>Voyage (optimizado para código)</summary>

```yaml
embedding:
  model: voyage/voyage-code-3
envs:
  VOYAGE_API_KEY: your-api-key
```

</details>

<details>
<summary>Cohere</summary>

```yaml
embedding:
  model: cohere/embed-v4.0
envs:
  COHERE_API_KEY: your-api-key
```

</details>

<details>
<summary>AWS Bedrock</summary>

```yaml
embedding:
  model: bedrock/amazon.titan-embed-text-v2:0
envs:
  AWS_ACCESS_KEY_ID: your-access-key
  AWS_SECRET_ACCESS_KEY: your-secret-key
  AWS_REGION_NAME: us-east-1
```

</details>

<details>
<summary>Nebius</summary>

```yaml
embedding:
  model: nebius/BAAI/bge-en-icl
envs:
  NEBIUS_API_KEY: your-api-key
```

</details>

Cualquier [modelo compatible con LiteLLM](https://docs.litellm.ai/docs/embedding/supported_embedding) funciona. Al usar un modelo LiteLLM, define `provider: litellm` (u omite `provider` — LiteLLM es el predeterminado para modelos que no son `sentence-transformers`). Para la lista completa de variables de entorno que lee cada proveedor (claves API, URLs base, regiones, …), consulta [Setting API Keys](https://docs.litellm.ai/docs/set_keys) de LiteLLM.

### Modelos locales de SentenceTransformers

Define `provider: sentence-transformers` y usa cualquier modelo de [SentenceTransformers](https://www.sbert.net/) (sin necesidad de clave API).

**Ejemplo — modelo de texto de propósito general:**
```yaml
embedding:
  provider: sentence-transformers
  model: nomic-ai/nomic-embed-text-v1.5
```

**Recuperación de código optimizada para GPU:**

[`nomic-ai/CodeRankEmbed`](https://huggingface.co/nomic-ai/CodeRankEmbed) ofrece una recuperación de código significativamente mejor que el modelo predeterminado. Tiene 137M de parámetros, requiere ~1 GB de VRAM y cuenta con una ventana de contexto de 8192 tokens.

```yaml
embedding:
  provider: sentence-transformers
  model: nomic-ai/CodeRankEmbed
```

**Nota:** Cambiar de modelo requiere reindexar tu base de código (`ccc reset && ccc index`), ya que las dimensiones vectoriales difieren.

## Lenguajes compatibles

| Lenguaje | Alias | Extensiones de archivo |
|----------|---------|-----------------|
| c | | `.c` |
| cpp | c++ | `.cpp`, `.cc`, `.cxx`, `.h`, `.hpp` |
| csharp | csharp, cs | `.cs` |
| css | | `.css`, `.scss` |
| dart | | `.dart` |
| dtd | | `.dtd` |
| elixir | | `.ex`, `.exs` |
| fortran | f, f90, f95, f03 | `.f`, `.f90`, `.f95`, `.f03` |
| go | golang | `.go` |
| html | | `.html`, `.htm` |
| java | | `.java` |
| javascript | js | `.js` |
| json | | `.json` |
| kotlin | | `.kt`, `.kts` |
| lua | | `.lua` |
| markdown | md | `.md`, `.mdx` |
| pascal | pas, dpr, delphi | `.pas`, `.dpr` |
| php | | `.php` |
| python | | `.py` |
| r | | `.r` |
| ruby | | `.rb` |
| rust | rs | `.rs` |
| scala | | `.scala` |
| solidity | | `.sol` |
| sql | | `.sql` |
| svelte | | `.svelte` |
| swift | | `.swift` |
| toml | | `.toml` |
| tsx | | `.tsx` |
| typescript | ts | `.ts` |
| vue | | `.vue` |
| xml | | `.xml` |
| yaml | | `.yaml`, `.yml` |

### Ubicación personalizada de la base de datos

Por defecto, las bases de datos del índice (`cocoindex.db` y `target_sqlite.db`) viven junto a los ajustes en `<project>/.cocoindex_code/`. Al ejecutar en Docker, quizá quieras las bases de datos en el sistema de archivos nativo del contenedor por rendimiento (LMDB no funciona bien en volúmenes montados) mientras mantienes el código fuente y los ajustes en un volumen montado.

Define `COCOINDEX_CODE_DB_PATH_MAPPING` para reasignar ubicaciones de bases de datos por prefijo de ruta:

```bash
COCOINDEX_CODE_DB_PATH_MAPPING=/workspace=/db-files
```

Con esta asignación, un proyecto en `/workspace/myrepo` guarda sus bases de datos en `/db-files/myrepo/` en lugar de `/workspace/myrepo/.cocoindex_code/`. Los archivos de configuración permanecen en la ubicación original.

Múltiples asignaciones se separan por comas y se resuelven en orden (la primera coincidencia gana):

```bash
COCOINDEX_CODE_DB_PATH_MAPPING=/workspace=/db-files,/workspace2=/db-files2
```

Tanto el origen como el destino deben ser rutas absolutas. Si ninguna asignación coincide, se usa la ubicación predeterminada.

## Solución de problemas

Ejecuta `ccc doctor` para comprobar tus ajustes, el estado del demonio, el modelo de embeddings, la coincidencia de archivos y el estado del índice.

### `sqlite3.Connection object has no attribute enable_load_extension`

Algunas instalaciones de Python (p. ej., la preinstalada en macOS) incluyen una biblioteca SQLite que no habilita extensiones.

**Solución en macOS:** Instala Python mediante [Homebrew](https://brew.sh/):

```bash
brew install python3
```

Después reinstala cocoindex-code (consulta [Primeros pasos](#get-started) para opciones de instalación):

Con pipx:
```bash
pipx install cocoindex-code       # first install
pipx upgrade cocoindex-code       # upgrade
```

Con uv (instalar o actualizar):
```bash
uv tool install --upgrade cocoindex-code
```

### `MDB_MAP_FULL: Environment mapsize limit reached`

El índice se almacena en una base de datos LMDB cuyo tamaño máximo se fija al iniciar el demonio. El límite predeterminado es de **4 GiB**, que bases de código con decenas de miles de archivos pueden agotar, especialmente con modelos de embeddings de alta dimensión como `nomic-ai/CodeRankEmbed`.

Aumenta el límite con la variable de entorno `COCOINDEX_LMDB_MAP_SIZE` (valor en **bytes**). LMDB solo hace crecer el archivo conforme se escriben datos, así que un límite alto no preasigna disco — es seguro fijarlo con holgura:

```yaml
# ~/.cocoindex_code/global_settings.yml
envs:
  COCOINDEX_LMDB_MAP_SIZE: "34359738368"   # 32 GiB (= 32 * 1024^3)
```

O, si prefieres definirlo en tu entorno de shell (el demonio lo hereda):

```bash
export COCOINDEX_LMDB_MAP_SIZE=$((32 * 1024 * 1024 * 1024))   # 32 GiB
```

El tamaño del mapa se lee al iniciar el demonio, así que reinícialo para aplicar el cambio y luego reindexa:

```bash
ccc daemon restart
ccc index
```

> Este paso manual es temporal. Una vez que llegue [cocoindex#2108](https://github.com/cocoindex-io/cocoindex/issues/2108), el tamaño del mapa crecerá automáticamente cuando sea necesario y `COCOINDEX_LMDB_MAP_SIZE` dejará de hacer falta.

## Heredado: Variables de entorno

Si configuraste previamente `cocoindex-code` mediante variables de entorno, el comando MCP `cocoindex-code` sigue leyéndolas y migra automáticamente a ajustes YAML en la primera ejecución. Recomendamos cambiar a la configuración YAML para instalaciones nuevas.

| Variable de entorno | Equivalente YAML |
|---------------------|-----------------|
| `COCOINDEX_CODE_EMBEDDING_MODEL` | `embedding.model` en `global_settings.yml` |
| `COCOINDEX_CODE_DEVICE` | `embedding.device` en `global_settings.yml` |
| `COCOINDEX_CODE_ROOT_PATH` | Ejecuta `ccc init` en la raíz de tu proyecto en su lugar |
| `COCOINDEX_CODE_EXCLUDED_PATTERNS` | `exclude_patterns` en `settings.yml` del proyecto |
| `COCOINDEX_CODE_EXTRA_EXTENSIONS` | `include_patterns` + `language_overrides` en `settings.yml` del proyecto |

## Telemetría

`cocoindex-code` envía telemetría anónima de uso a través de CocoIndex para que podamos ver cómo se utiliza la herramienta de forma agregada y priorizar mejoras. Los eventos se identifican como `application: cocoindex-code`.

**No** recopilamos tu código fuente, rutas de archivos, consultas, resultados de búsqueda, embeddings, ajustes ni ningún otro contenido de tu base de código o entorno.

Para desactivarla, define:

```bash
export COCOINDEX_DISABLE_USAGE_TRACKING=1
```

## Base de código grande / Empresa
Los equipos que indexan repositorios grandes o múltiples pueden compartir índices de [CocoIndex](https://github.com/cocoindex-io/cocoindex) entre desarrolladores. Las funciones Enterprise incluyen deduplicación entre ramas.

> Si la indexación falla con `MDB_MAP_FULL`, aumenta el tamaño del mapa LMDB. Consulta [`MDB_MAP_FULL: Environment mapsize limit reached`](#mdb_map_full-environment-mapsize-limit-reached) en Solución de problemas.

Para ayuda con la configuración remota, escribe a linghua@cocoindex.io.

## Contribuir

Damos la bienvenida a las contribuciones. Este proyecto usa [uv](https://docs.astral.sh/uv/getting-started/installation/) para el desarrollo. La CI comprueba lint, formato, tipos y pruebas en cada PR. Ejecuta las mismas comprobaciones en local antes de abrir un PR; los fallos en las comprobaciones pre-commit son la causa más común de CI en rojo en los PR entrantes.

### 1. Instalar las dependencias de desarrollo

Tras instalar [uv](https://docs.astral.sh/uv/getting-started/installation/), sincroniza el proyecto. Esto instala todo lo que necesitan las comprobaciones — incluido [prek](https://github.com/j178/prek), un ejecutor rápido de pre-commit, además de Ruff, mypy y pytest:

```bash
uv sync
```

### 2. Ejecutar todas las comprobaciones antes de cada PR

Ejecuta la suite completa de hooks en todos los archivos — esto es exactamente lo que ejecuta la CI:

```bash
uv run prek run --all-files
```

Ejecuta correcciones de espacios finales / fin de archivo, lint (`--fix`) y formato con Ruff, validación de `uv.lock`, comprobación de tipos con mypy y la suite de pytest. Corrige todo lo que reporte (Ruff corrige automáticamente la mayoría de los problemas de lint/formato), vuelve a ejecutar hasta que pase y luego haz push.

### 3. (Opcional) Ejecutar automáticamente en cada commit

Para que las mismas comprobaciones se ejecuten en cada `git commit`, instala el hook de git una sola vez:

```bash
uv run prek install
```

Para más detalles, consulta nuestra [guía de contribución](https://cocoindex.io/docs/contributing/guide).

## Licencia

Apache-2.0
