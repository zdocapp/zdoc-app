# nacos-tpl

<!-- Keep these links. Translations will automatically update with the README. -->
[Deutsch](https://zdoc.app/de/jiqinga/nacos-tpl) | 
[English](https://zdoc.app/en/jiqinga/nacos-tpl) | 
[Español](https://zdoc.app/es/jiqinga/nacos-tpl) | 
[français](https://zdoc.app/fr/jiqinga/nacos-tpl) | 
[日本語](https://zdoc.app/ja/jiqinga/nacos-tpl) | 
[한국어](https://zdoc.app/ko/jiqinga/nacos-tpl) | 
[Português](https://zdoc.app/pt/jiqinga/nacos-tpl) | 
[Русский](https://zdoc.app/ru/jiqinga/nacos-tpl) | 
[中文](https://zdoc.app/zh/jiqinga/nacos-tpl)


Una CLI para plantillas e importación de configuraciones de Nacos. Actualmente admite:
- Descubrimiento/fusión de configuraciones (usuario/proyecto/explícita) y sobrescritura parcial mediante variables de entorno
- Renderizado con `render` (Tera + compatible con sintaxis `${VAR}`)
- Salida directa de un solo archivo con `--stdout` + `--print`, o salida a directorio con `-o`
- `init` (entrada de directorio/zip) con reemplazo basado en reglas y generación de `variables.example.yaml`
- Flujos básicos de `apply` (publicación por OpenAPI) y `package` (empaquetado zip)
- `diff-remote` (comparación remota `same`/`changed`/`added` + diff unificado opcional)

<p align="center">
  <img src="https://count.getloli.com/get/@jiqinga.nacos-tpl?theme=rule34" alt="Visitors">
</p>

## Instalación y descarga (GitHub Release) 📦

Puedes descargar directamente los binarios precompilados para cada plataforma desde la página de [Release](https://github.com/jiqinga/nacos-tpl/releases):


Ejemplo de instalación rápida:
nacos-tpl-v0.1.0-x86_64-pc-windows-msvc.zip
```bash
# Linux (glibc)
VERSION=vX.Y.Z
curl -L -o nacos-tpl.tar.gz \
  https://github.com/jiqinga/nacos-tpl/releases/download/$VERSION/nacos-tpl-$VERSION-x86_64-unknown-linux-gnu.tar.gz
mkdir -p ~/bin 
tar -C /tmp/ -xzf nacos-tpl.tar.gz
mv /tmp/nacos-tpl-$VERSION-x86_64-unknown-linux-gnu/nacos-tpl ~/bin
chmod +x ~/bin/nacos-tpl && export PATH=~/bin:$PATH
nacos-tpl --help

# Linux (musl 静态, x86_64) —— 更便于分发
VERSION=vX.Y.Z
curl -L -o nacos-tpl.tar.gz \
  https://github.com/jiqinga/nacos-tpl/releases/download/$VERSION/nacos-tpl-$VERSION-x86_64-unknown-linux-musl.tar.gz
mkdir -p ~/bin 
tar -C /tmp/ -xzf nacos-tpl.tar.gz
mv /tmp/nacos-tpl-$VERSION-x86_64-unknown-linux-gnu/nacos-tpl ~/bin
chmod +x ~/bin/nacos-tpl && export PATH=~/bin:$PATH
nacos-tpl --help

# macOS（ aarch64 或 x86_64）
VERSION=vX.Y.Z
curl -L -o nacos-tpl.tar.gz \
  https://github.com/jiqinga/nacos-tpl/releases/download/$VERSION/nacos-tpl-$VERSION-x86_64-apple-darwin.tar.gz
sudo tar -C /tmp/ -xzf nacos-tpl.tar.gz
sudo mv  nacos-tpl-$VERSION-x86_64-unknown-linux-gnu/nacos-tpl /usr/local/bin
sudo chmod +x /usr/local/bin/nacos-tpl
nacos-tpl --help
```


### Compilar desde el código fuente (opcional) 🛠️

```bash
cargo build --release
# 生成的二进制：target/release/nacos-tpl
```



## Build & Run
```
cargo run -- render -t examples/template -v examples/vars.yaml --print app.yaml --stdout

# 将单文件渲染到指定路径 📄➡️📁
cargo run -- render -t examples/template -v examples/vars.yaml --print app.yaml --output-file build/app.yaml

# 按 dataId 渲染单个文件（模板目录需包含 manifest.yaml）🆔
cargo run -- render -t template -v variables.yaml --print-id app.yaml --stdout
cargo run -- render -t template -v variables.yaml --print-id app.yaml --group DEFAULT_GROUP --output-file build/app.yaml
# 若缺少 manifest.yaml，则 print-id 回退到文件 YAML 头部（--- dataId/group ---）📜

# 通过通配符选择子集（目录输出）🗂️
cargo run -- render -t template -v variables.yaml -o build/dev --include "**/*.yml,**/*.properties" --exclude "**/test/**"

# 目录渲染后写出 manifest.yaml（供后续按 dataId 选择）📝
cargo run -- render -t template -v variables.yaml -o build/dev --write-manifest

# diff-remote：对比本地与远端（文本级）🔍
cargo run -- diff-remote -s http://127.0.0.1:8848 -n public -d build/dev --json --report dist/diff-report.json
# JSON 报告包含 overall 计数、按组汇总（groups）以及按组的 changed/added 明细（groups_detail）

# diff-remote 支持 include/exclude 过滤器 🔎
cargo run -- diff-remote -s http://127.0.0.1:8848 -n public -d build/dev --include "**/*.yml" --exclude "**/test/**"

# 展示统一 diff 的变更项 📘
cargo run -- diff-remote -s http://127.0.0.1:8848 -n public -d build/dev --show-changed --context 5

# 仅输出变更/新增（省略汇总）📝
cargo run -- diff-remote -s http://127.0.0.1:8848 -n public -d build/dev --only-changed

# 仅输出新增项 ➕
cargo run -- diff-remote -s http://127.0.0.1:8848 -n public -d build/dev --only-added

# 按组列出清单 📂
cargo run -- diff-remote -s http://127.0.0.1:8848 -n public -d build/dev --grouped

# 初始化（目录或 zip 输入）🧭
cargo run -- init -i examples/export_dir -o template/ -r mapping.rules.yaml
cargo run -- init -i export.zip -o template/ -r mapping.rules.yaml

# 规则（JSON/YAML/properties 路径替换 + properties 正则）📐
# 匹配示例（YAML）：
# - when:
#     ext: yaml
#     path_glob: "**/application*.yml"
#   replace:
#     spring.datasource.url: "${DB_URL}"
# 匹配示例（properties + 正则）：
# - when:
#     ext: properties
#   replace:
#     kafka.bootstrap.servers: "${KAFKA_BOOTSTRAP}"
#   regex_replace:
#     - pattern: "(?i)password=([^;&\n]+)"
#       to: "password=${DB_PASS}"
# JSON 也支持 regex_replace（整体文本层面）：
# - when:
#     ext: json
#   regex_replace:
#     - pattern: "(?i)\"password\"\s*:\s*\"[^\"]+\""
#       to: "\"password\": \"${DB_PASS}\""
# 掩码关键字（可在 rules 顶层配置 mask_keywords）命中时，示例变量值将写为 ******
# 说明：示例变量会自动生成；带敏感关键词（PASSWORD/SECRET/TOKEN/AK/SK/KEY）的变量将被掩码为 ******。

# 打包为 zip（控制台导入）📦
cargo run -- package -t template/ -v examples/vars.yaml -o dist/dev.zip

# 通过 OpenAPI 执行发布（重试/超时/并发 + JSON 报告）🚀
cargo run -- apply -d build/dev -s http://127.0.0.1:8848 -n public \
  --skip-unchanged --retries 3 --timeout-ms 10000 --concurrency 5 \
  --json --report dist/apply-report.json --report-mode overwrite --fail-on-error
  # 追加或时间戳模式：
  # --report dist/apply-report.json --report-mode append
  # --report dist/apply-report.json --report-mode timestamp
  # 使用 --dry-run 仅计算变更、不实际发布 🧪
  # 示例：nacos-tpl apply ... --dry-run

# 非 JSON 输出：显示按组汇总与失败清单 📊

# 校验（严格模式 + 必填）✅
cargo run -- validate -t template/ -v variables.dev.yaml --strict -r mapping.rules.yaml

# 校验并生成 JSON 报告 🧾
cargo run -- validate -t template/ -v variables.dev.yaml --json --report dist/validate-report.json
```

## Estilo de diff y resaltado de color 🌈
- Diff unificado (predeterminado, eliminado=rojo, añadido=verde, sin cambios=gris):
  - `cargo run -- diff-remote -s http://127.0.0.1:8848 -d build/dev --only-changed`
- Comparación lado a lado (side-by-side, izquierda=remoto, derecha=local, ambos con color):
  - `cargo run -- diff-remote -s http://127.0.0.1:8848 -d build/dev --only-changed --diff-style side-by-side`
- Controlar contexto: `--context 5` (predeterminado 3)
- Para imprimir solo la lista (sin mostrar diferencias): `--no-show-changed`

Consejo: `-s` admite direcciones sin protocolo (como `127.0.0.1:8848`), completándolas automáticamente a `http://...`; la herramienta inicia sesión automáticamente para obtener un `accessToken` y adjuntarlo a las solicitudes posteriores. 🔐

## Archivo de reglas de validación (`-r`/`--rules`) 🧭
`--rules` sirve para declarar las claves que «deben proporcionarse explícitamente en las variables», ayudando a validar los campos obligatorios antes del renderizado (complementando a `--strict`).

Ejemplo de `rules.yaml`:
```yaml
required:
  - DB_HOST
  - DB_PORT
  - REDIS_URL
  - SPRING_PROFILES_ACTIVE
```

Cómo se generan los nombres de clave de las variables (regla de aplanamiento):
- Une la ruta jerárquica de YAML con guiones bajos y conviértela a mayúsculas: `db.host` -> `DB_HOST`, `spring.profiles.active` -> `SPRING_PROFILES_ACTIVE`.
- Los arreglos se convierten a cadenas JSON para almacenarse, y el nombre de la clave se sigue generando según la regla anterior.
- Las variables de entorno con el mismo nombre (en mayúsculas) sobrescriben las claves homónimas del archivo de variables. ✅

Comandos frecuentes:
- Validación básica + reglas: `cargo run -- validate -t ./templates -v ./vars/dev.yaml -r ./rules.yaml`
- Validación estricta + informe JSON: `cargo run -- validate -t ./templates -v ./vars/prod.yaml -r ./rules.yaml --strict --json --report ./build/validate_report.json`

## Preguntas frecuentes (FAQ) ❓
- ¿Por qué `diff-remote` devuelve 403?
  - Generalmente porque falta el `accessToken`. Esta herramienta inicia sesión primero para obtener el token y lo adjunta automáticamente a las solicitudes. Confirma que `-u/-p` sean correctos o proporciona `token` en la configuración.
- ¿Por qué solo muestra «same/changed/added», pero no el contenido modificado?
  - La visualización de diferencias está activada por defecto (`--show-changed`). Para desactivarla, añade `--no-show-changed`. También puedes usar `--diff-style side-by-side` para cambiar a la comparación lado a lado.
- ¿Visualización de colores anómala?
  - Algunas terminales requieren habilitar el soporte ANSI; o los colores se eliminan al redirigir los registros. Se puede considerar ofrecer `--no-color` (en una versión futura).
- ¿Error de «parámetro incorrecto» al ejecutar `--help`?
  - Corregido; ahora `Cli::parse()` se gestiona de forma integrada mediante clap y `--help/--version` finalizan correctamente con código 0. ✅

Consulta los documentos de diseño y planificación en el directorio `plan/`. 📂

## Ejemplo mínimo ejecutable (Inicio rápido local) 🚀

Los siguientes ejemplos utilizan las plantillas y archivos de variables de ejemplo del repositorio, con salidas y registros en chino:

1) Renderizar a un directorio (y generar `manifest.yaml`)
```
cargo run -- render -t examples/template -v examples/vars.yaml -o build/dev --write-manifest
```

2) Renderizar un solo archivo a la salida estándar (seleccionado por ruta relativa)
```
cargo run -- render -t examples/template -v examples/vars.yaml --print DEFAULT_GROUP/app.yaml --stdout
```

3) Validación estricta (falla si aún quedan marcadores de posición)
```
cargo run -- validate -t examples/template -v examples/vars.yaml --strict
```

4) Empaquetar como zip importable (incluye `manifest.yaml`)
```
cargo run -- package -t examples/template -v examples/vars.yaml -o dist/dev.zip
```

5) Comparación remota (requiere una instancia local/remota de Nacos disponible)
```
cargo run -- diff-remote -s http://127.0.0.1:8848 -n public -d build/dev --show-changed --context 3
```

6) Publicar en remoto (requiere una instancia de Nacos y un espacio de nombres válidos)
```
cargo run -- apply -s http://127.0.0.1:8848 -n public -d build/dev \
  --skip-unchanged --retries 3 --concurrency 5 --timeout-ms 10000 \
  --normalize-lf --max-bytes 1048576 \
  --json --report dist/apply-report.json
```

Consejos:
- Tolerancia a fallos con múltiples servidores: `--server` admite varias direcciones separadas por comas con conmutación automática por turnos. 🧩
- Códigos de salida: argumento=1, renderizado/validación=2, E/S/análisis=3, red/autenticación=4. 🧭
- Salida íntegramente en chino: los registros, errores y salidas que no son JSON están redactados en chino. 🈶️
- Opciones de calidad: `--normalize-lf` unifica los saltos de línea, `--max-bytes` limita el tamaño de cada elemento (en bytes). 📏
- Mejora de informes: `--include-md5` incluye `localMd5` y `sizeBytes` en las entradas del informe JSON. 🧮


## Variables de entorno (prioridad de sobrescritura) 🔧
- Cadena de prioridad: línea de comandos > variables de entorno (esta sección) > configuración del proyecto > configuración del usuario > valores predeterminados integrados
- Variables habituales:
  - `NACOS_TPL_PROFILE`: nombre del perfil activo (sobrescribe `active_profile` de la configuración).
  - `NACOS_TPL_SERVER`: dirección de un único servidor, como `http://127.0.0.1:8848`.
  - `NACOS_TPL_SERVERS`: múltiples direcciones de servidor separadas por comas para tolerancia a fallos, como `https://a,https://b`.
  - `NACOS_TPL_NAMESPACE`: ID del espacio de nombres (tenant).
  - `NACOS_TPL_USERNAME` / `NACOS_TPL_PASSWORD`: usuario/contraseña de inicio de sesión (para obtener `accessToken`).
  - `NACOS_TPL_ACCESS_KEY` / `NACOS_TPL_SECRET_KEY` / `NACOS_TPL_TOKEN`: conjunto opcional de credenciales (según las capacidades del servidor).
  - `NACOS_TPL_TIMEOUT_MS`: tiempo de espera de la solicitud en milisegundos.
  - `NACOS_TPL_TLS_INSECURE`: `true|false` para omitir la verificación TLS.
  - `NACOS_TPL_TLS_CA_CERT`: ruta al certificado CA personalizado.
  - `NACOS_TPL_RENDER_VARIABLES_FILE`: ruta predeterminada del archivo de variables para `render`.
  - `NACOS_TPL_RENDER_STDOUT`: salida predeterminada a stdout al renderizar un solo archivo (`true|false`).
  - `NACOS_TPL_INIT_EXAMPLE_FILE`: nombre del archivo de variables de ejemplo generado por `init`.

## Reglas locales de filtrado de carga/comparación (`.metadata.yml`) 🧩
- Ubicación: raíz del directorio de salida renderizado (por ejemplo, `build/dev/.metadata.yml`).
- Alcance: `apply` y `diff-remote` reutilizan el mismo módulo de «filtrado de carga», aplicando la misma lógica de selección al mismo conjunto de archivos.
- Estructura básica (ejemplo):

```
metadata:
  - dataId: application-nocprodrun.yml
    group: euoap
    type: yaml        # 可选，供 apply 作为类型提示；未指定时按扩展名推断
    tenant: public    # 可选，仅用于辅助推断命名空间
    desc: "某环境专用配置"  # 可选，仅用于说明
```

- Comportamiento:
  - Si se detecta `.metadata.yml` y contiene una lista `metadata`, solo se procesan las entradas `(group, dataId)` enumeradas en ella (lista blanca). ✅
  - Siempre se omiten los archivos de control: `.metadata.yml/.yaml`, `manifest.yml/.yaml`. 🚫
  - Además de seguir la lista blanca anterior, `diff-remote` puede aplicar adicionalmente `--include/--exclude` para un filtrado secundario (glob relativo al directorio). 🎯
