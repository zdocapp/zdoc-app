# Smartentry

<!-- Keep these links. Translations will automatically update with the README. -->
[Deutsch](https://zdoc.app/de/gaoyifan/smartentry) | 
[English](https://zdoc.app/en/gaoyifan/smartentry) | 
[Español](https://zdoc.app/es/gaoyifan/smartentry) | 
[français](https://zdoc.app/fr/gaoyifan/smartentry) | 
[日本語](https://zdoc.app/ja/gaoyifan/smartentry) | 
[한국어](https://zdoc.app/ko/gaoyifan/smartentry) | 
[Português](https://zdoc.app/pt/gaoyifan/smartentry) | 
[Русский](https://zdoc.app/ru/gaoyifan/smartentry) | 
[中文](https://zdoc.app/zh/gaoyifan/smartentry)

Smartentry es un entrypoint genérico y todo incluido para Docker implementado como un único script de shell: `smartentry.sh`. Ensambla tu contenedor en tiempo de ejecución a partir de un directorio "assets", con plantillas, parches, inicialización de volúmenes y conciliación de permisos.

- Licencia: MIT (consulta `LICENSE`)
- Programa principal: `smartentry.sh`
- Auxiliar opcional de CI para mantenedores: `smartentry-build` (usado en `.github/workflows/build.yml`)

---

## Qué hace Smartentry

Al iniciar el contenedor, Smartentry puede:
- Cargar variables de entorno desde un archivo `env` (con sobrescrituras opcionales) y verificar las obligatorias.
- Materializar una plantilla `rootfs/` en `/`, sustituyendo `{{VARNAME}}` con las variables del entorno.
- Aplicar archivos `patch`/diff desde `patch/` tanto en tiempo de compilación como en tiempo de ejecución.
- Inicializar volúmenes persistentes desde un archivo en la primera ejecución y, opcionalmente, corregir la propiedad.
- Conciliar los modos y la propiedad de los archivos según un archivo `chmod.list` capturado.
- Ejecutar hooks opcionales antes de aplicar las plantillas y antes de ejecutar el proceso principal.
- Ejecutar tu programa principal como un usuario específico o UID/GID.

Todo esto se controla mediante variables de entorno (ver más abajo) y un directorio de assets (por defecto `/opt/smartentry/HEAD`).

## Inicio rápido

Dockerfile mínimo:

```Dockerfile
FROM debian:bookworm
COPY smartentry.sh /sbin/smartentry.sh
ENV ASSETS_DIR=/opt/smartentry/HEAD
ENTRYPOINT ["/sbin/smartentry.sh"]
CMD ["run"]
```

Ejemplo de assets montados o integrados en la imagen:

```
/opt/smartentry/HEAD/
  env
  rootfs/
    etc/myapp/config.yaml   # may contain {{MYAPP_PORT}}
  run                       # executable main program
  pre-entry.sh              # optional
  pre-run                   # optional
  patch/                    # optional (runtime or build-time)
  volumes.list              # optional
```

Ejecutar:

```bash
docker run --rm \
  -e MYAPP_PORT=8080 \
  -v $(pwd)/assets:/opt/smartentry/HEAD \
  smartentry/debian:bookworm
```

## Imágenes precompiladas

Este repositorio publica imágenes precompiladas mediante GitHub Actions (consulta `.github/workflows/build.yml`). Las imágenes se etiquetan como `smartentry/<base>:<tag>` (por ejemplo, `smartentry/debian:bookworm`) y se reconstruyen cuando se actualizan las etiquetas de origen. Estas imágenes incluyen `smartentry.sh` como entrypoint y son aptas para usarse directamente con un volumen `ASSETS_DIR`.

## Estructura del directorio de assets

- `env`: configuración de entorno (consulta las siguientes secciones)
- `rootfs/`: árbol de plantillas copiado a `/` (con sustitución de variables)
- `patch/`: archivos diff unificados aplicados sobre `/` (en compilación o ejecución)
- `pre-entry.sh`: se carga con `source` antes de procesar las plantillas
- `pre-run`: se ejecuta justo antes del programa principal
- `run`: programa principal invocado por `CMD ["run"]`
- `volumes.list`: lista de rutas separadas por saltos de línea para archivar/restaurar
- Generados en tiempo de compilación (opcional):
  - `checklist.md5`: lista de sumas de verificación para preservar cambios del usuario
  - `chmod.list`: datos capturados de modo de archivo y propiedad
  - `volumes.tar`: archivo comprimido de los volúmenes listados

La ruta base predeterminada es `ASSETS_DIR=/opt/smartentry/HEAD` (configurable).

## Flujo de ejecución (modos build vs. run)

Smartentry admite dos modos de entrada:

- Modo build: `smartentry.sh build`
  - Opcionalmente genera `checklist.md5` a partir de los archivos de destino existentes para preservar modificaciones del usuario
  - Captura `chmod.list` cuando `ENABLE_CHMOD_AUTO_FIX=true`
  - Aplica parches en tiempo de compilación (`PATCH_MODE=buildtime`)
  - Añade las rutas de `volumes.list` a `volumes.tar`

- Modo run (predeterminado): `smartentry.sh run [args...]` o `smartentry.sh <command>`
  - Detecta la primera ejecución mediante `INITIALIZED_FLAG`
  - Carga `pre-entry.sh` con `source`
  - Carga/verifica `env`, aplica la plantilla (`rootfs/`) y los parches en tiempo de ejecución
  - Inicializa volúmenes y corrige la propiedad si está habilitado
  - Aplica correcciones de `chmod`/`chown` desde `chmod.list`
  - Ejecuta `pre-run` (si está habilitado) y luego ejecuta el programa principal o el comando indicado

## Hooks y scripts

- `BUILD_SCRIPT` (`$ASSETS_DIR/build`): script opcional ejecutado en modo build antes de otros pasos.
- `PRE_ENTRY_SCRIPT` (`$ASSETS_DIR/pre-entry.sh`): cargado en tiempo de ejecución antes del procesamiento de plantillas.
- `PRE_RUN_SCRIPT` (`$ASSETS_DIR/pre-run`): ejecutado justo antes del programa principal.
- `RUN_SCRIPT` (`$ASSETS_DIR/run`): programa principal cuando se usa `CMD ["run"]`.

Habilita o deshabilita con `ENABLE_PRE_RUN_SCRIPT`, etc. (consulta los interruptores más abajo).

---

## Carga de entorno y variables obligatorias

- `ENV_FILE` apunta por defecto a `$ASSETS_DIR/env`.
- Las líneas con `KEY=VALUE` exportan variables (salvo que `ENABLE_OVERRIDE_ENV=false` y la variable ya esté definida en el entorno).
- Las líneas con solo `KEY` declaran variables obligatorias. Si `ENABLE_MANDATORY_CHECK_ENV=true`, Smartentry finaliza si falta alguna variable obligatoria.

Consejo: Puedes proporcionar archivos tipo `.env` mediante un montaje bind en `$ASSETS_DIR/env`.

---

## Plantillas (`{{VAR}}`) y descubrimiento de variables

- Los archivos copiados de `rootfs/` a `/` pasan por una sustitución de cadenas: cada `{{VARNAME}}` se reemplaza con el valor de `$VARNAME`.
- El reemplazo trata `/` de forma literal para evitar romper rutas.
- Las variables sin valor se reemplazan por una cadena vacía.
- Se proporciona un script auxiliar para listar las variables referenciadas en las plantillas:

  ```bash
  tools/get_template_variable.sh /path/to/rootfs
  ```

## Parches (compilación vs. ejecución)

- Guarda diffs compatibles con GNU `patch` bajo `patch/`, usando rutas de destino relativas a `/`. Smartentry ejecuta `patch <destination> <diff-file>` para cada archivo, por lo que el diff debe describir cómo transformar el archivo de destino existente.
- Elige cuándo aplicarlo con `PATCH_MODE`:
  - `buildtime`: aplicado por `smartentry.sh build`
  - `runtime`: aplicado en cada inicio del contenedor
- Estructura de ejemplo:

  ```
  patch/
    etc/myapp/config.yaml.diff
    usr/local/bin/tool.sh.patch
  ```

- Para crear un diff a partir de un archivo modificado:

  ```bash
  diff -u /etc/myapp/config.yaml new-config.yaml > patch/etc/myapp/config.yaml.diff
  ```

## Preservar modificaciones del usuario (sumas de verificación)

- Cuando `ENABLE_KEEP_USER_MODIFICATION=true` y existe `checklist.md5`, Smartentry solo sobrescribe un archivo de destino si su suma de verificación aún coincide con el valor registrado (es decir, el usuario no lo ha modificado). Los archivos nuevos siempre se crean.
- Genera `checklist.md5` en modo build: para cada archivo en `rootfs/`, registra la suma de verificación de la ruta de destino si existe.

## Inicialización de volúmenes y permisos

- Lista las rutas a persistir en `volumes.list`. El modo build añade cada una a `volumes.tar`.
- En la primera ejecución, si una ruta listada está vacía o falta (o cuando `ENABLE_FORCE_INIT_VOLUMES_DATA=true`), se extrae de `volumes.tar`.
- Correcciones de propiedad para usuarios no root:
  - `ENABLE_FIX_OWNER_OF_VOLUMES=true` cambia el propietario de la ruta de nivel superior
  - `ENABLE_FIX_OWNER_OF_VOLUMES_DATA=true` cambia la propiedad recursivamente

## Conciliación de modos y propiedad de archivos

- Si `ENABLE_CHMOD_AUTO_FIX=true` durante el modo build, Smartentry captura el modo, propietario y grupo en `chmod.list` para todos los archivos/directorios bajo `rootfs/` que existan en el destino.
- En tiempo de ejecución con `ENABLE_CHMOD_FIX=true`, aplica los modos y la propiedad registrados donde existan las rutas.

## Mapeo de usuario y directorio home

Puedes ejecutar el programa principal como:
- Un UID específico (`DOCKER_UID`): Smartentry mapea o crea una entrada en `passwd`.
- Un nombre de usuario específico (`DOCKER_USER`): Smartentry resuelve UID/GID.
- Por defecto: root (UID/GID 0).

`DOCKER_HOME` puede sobrescribirse; Smartentry actualiza `/etc/passwd` para reflejar el nuevo directorio home del usuario elegido.

## Endurecimiento del entorno (unset opcional)

Establece `ENABLE_UNSET_ENV_VARIBLES=true` para limpiar el entorno antes de ejecutar el programa principal, conservando solo `TERM`, `PATH`, `HOME` y `SHLVL`.

Úsalo para reducir filtraciones accidentales de secretos de tiempo de compilación hacia el tiempo de ejecución.

## Referencia de configuración (tablas)

### Rutas base y archivos

| Variable | Predeterminado |
|---|---|
| `ASSETS_DIR` | `/opt/smartentry/HEAD` |
| `ENV_FILE` | `$ASSETS_DIR/env` |
| `ROOTFS_DIR` | `$ASSETS_DIR/rootfs` |
| `PATCH_DIR` | `$ASSETS_DIR/patch` |
| `PATCH_MODE` | `buildtime` (o `runtime`) |
| `CHECKLIST_FILE` | `$ASSETS_DIR/checklist.md5` |
| `CHMOD_FILE` | `$ASSETS_DIR/chmod.list` |
| `RUN_SCRIPT` | `$ASSETS_DIR/run` |
| `BUILD_SCRIPT` | `$ASSETS_DIR/build` |
| `PRE_ENTRY_SCRIPT` | `$ASSETS_DIR/pre-entry.sh` |
| `PRE_RUN_SCRIPT` | `$ASSETS_DIR/pre-run` |
| `VOLUMES_LIST` | `$ASSETS_DIR/volumes.list` |
| `VOLUMES_ARCHIVE` | `$ASSETS_DIR/volumes.tar` |
| `INITIALIZED_FLAG` | `/var/run/smartentry.initialized` |
| `DOCKER_SHELL` | `/bin/bash` |

### Interruptores de funciones

| Variable | Predeterminado |
|---|---|
| `ENABLE_OVERRIDE_ENV` | `false` |
| `ENABLE_KEEP_USER_MODIFICATION` | `true` |
| `ENABLE_CHMOD_AUTO_FIX` | `true` |
| `ENABLE_INIT_VOLUMES_DATA` | `true` |
| `ENABLE_ROOTFS` | `true` |
| `ENABLE_PATCH` | `true` |
| `ENABLE_CHMOD_FIX` | `true` |
| `ENABLE_UNSET_ENV_VARIBLES` | `true` |
| `ENABLE_PRE_RUN_SCRIPT` | `true` |
| `ENABLE_FORCE_INIT_VOLUMES_DATA` | `false` |
| `ENABLE_FIX_OWNER_OF_VOLUMES` | `false` |
| `ENABLE_FIX_OWNER_OF_VOLUMES_DATA` | `false` |
| `ENABLE_MANDATORY_CHECK_ENV` | `true` |

### Selección de usuario

| Variable |
|---|
| `DOCKER_UID` |
| `DOCKER_GID` |
| `DOCKER_USER` |
| `DOCKER_HOME` |

## Proyectos de ejemplo

- Explora usos reales de imágenes Smartentry: [Búsqueda en GitHub](https://github.com/search?q=%2F%5EFROM+smartentry%2F+path%3A**%2FDockerfile)

## Nota de mantenimiento: auxiliar de CI

Para los mantenedores del repositorio, un pequeño auxiliar en Python (`smartentry-build`) orquesta compilaciones diferenciales multi-arquitectura en CI. Lo utiliza la GitHub Action definida en `.github/workflows/build.yml`. Los usuarios finales de `smartentry.sh` no necesitan este auxiliar.

## Licencia

Licencia MIT. Consulta `LICENSE`.
