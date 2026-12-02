[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Workflow Status](https://github.com/ecator/filereader-mcp-server/actions/workflows/build.yml/badge.svg)](https://github.com/ecator/filereader-mcp-server/releases)

[🇨🇳中文](https://www.readme-i18n.com/zh/ecator/filereader-mcp-server)
[🇯🇵日本語](https://www.readme-i18n.com/ja/ecator/filereader-mcp-server)
[🇰🇷한국어](https://www.readme-i18n.com/ko/ecator/filereader-mcp-server)
[🇩🇪Deutsch](https://www.readme-i18n.com/de/ecator/filereader-mcp-server) 
[🇪🇸Español](https://www.readme-i18n.com/es/ecator/filereader-mcp-server)
[🇫🇷français](https://www.readme-i18n.com/fr/ecator/filereader-mcp-server)
[🇵🇹Português](https://www.readme-i18n.com/pt/ecator/filereader-mcp-server)
[🇷🇺Русский](https://www.readme-i18n.com/ru/ecator/filereader-mcp-server)

# Descripción general

El servidor MCP para buscar y leer archivos Excel, Word, PowerPoint, PDF y de texto.

Debes tener instalado Office 2016 o una versión posterior para usar este servidor MCP.

# Uso

[Descarga la última versión](https://github.com/ecator/filereader-mcp-server/releases) y extráela en cualquier ubicación.

Luego agrega la siguiente configuración a la configuración de tus servidores MCP.

```json
{
  "mcpServers": {
    "filereader": {
      "command": "DRIVER:\\PATH\\TO\\filereader-mcp-server.exe",
      "args": ["path1", "path2", "path3", "..."],
      "env": {
        "LANGUAGE": "zh",
        "TIMEOUT": "60",
        "EXCLUDE": "Tools\\.xlsm|SharePoint|OneDrive"
      }
    }
  }
}
```

Consulta lo siguiente si estás usando [Codex](https://github.com/openai/codex/blob/main/docs/config.md#mcp-integration).

> `%USERPROFILE%\.codex\config.toml`

```toml
[mcp_servers.filereader]
command = 'cmd'
args = [
    "/c",
    'DRIVER:\PATH\TO\filereader-mcp-server.exe',
    'path1','path2','path3', '...',
]
env = { SystemRoot = 'C:\Windows', LANGUAGE = 'zh', TIMEOUT = '60', EXCLUDE = 'Tools\.xlsm|SharePoint|OneDrive' }
startup_timeout_sec = 300
tool_timeout_sec = 300
enabled = true
```

> **¡Ten en cuenta que esto solo es compatible con Windows con Office 2016 (versión de 64 bits) o superior instalado!**

# Argumentos de línea de comandos

El servidor acepta una o más rutas de directorio como argumentos. Estas definen el **alcance permitido** para el servidor.
- **Directorios permitidos**: Solo se pueden buscar o leer archivos dentro de estos directorios (y sus subdirectorios). Cualquier intento de acceder a archivos fuera de estas rutas provocará un error.
- **Rutas absolutas**: Se recomienda encarecidamente usar rutas absolutas para evitar ambigüedades.

# Variables de entorno

- `LANGUAGE`: Establece `en`, `zh` o `ja` para especificar el idioma principal de tokenización de búsqueda. Por defecto es `en`.
  - **Atención:** Debe configurarse según el contenido real de los archivos en los **Directorios permitidos**.
- `TIMEOUT`: Establece el tiempo de espera en segundos para la herramienta `search_files`. Por defecto es `180`.
  - **Nota:** Si tienes una gran cantidad de archivos o documentos muy grandes, es posible que debas aumentar este valor.
- `EXCLUDE`: Establece un patrón de expresión regular para excluir archivos de la búsqueda. Por defecto es `""`. 
  - **Nota:** La expresión regular se compara con la **ruta completa** del archivo (sin distinguir mayúsculas y minúsculas).
  - Ejemplo: `"Tools\\.xlsm|SharePoint|OneDrive"`.
    - Esto coincidirá con "Tools.xlsm", "SharePoint" y "OneDrive" en cualquier parte de la ruta completa.

# Caché

Para mejorar el rendimiento, el servidor almacena en caché el contenido de los archivos que lee.
- **Mecanismo**: Cuando se accede a un archivo, el servidor comprueba su fecha de última modificación. Si el archivo no ha cambiado desde la última vez que se almacenó en caché, el servidor leerá el contenido directamente desde la caché. Esto acelera significativamente las búsquedas y lecturas posteriores, especialmente en documentos grandes de Office y archivos PDF.
- **Ruta de caché**: `%USERPROFILE%\.filereader-mcp-server\.cache`
- **Gestión**: Puedes eliminar esta carpeta de forma segura en cualquier momento para limpiar la caché. El servidor la reconstruirá automáticamente a medida que se acceda a los archivos.

# Herramientas
> Generado por [list-tools.ps1](scripts/list-tools.ps1)

El servidor FileReader MCP proporciona 21 herramientas disponibles.

## get_excel_sheets
Obtiene todos los nombres de las hojas del archivo Excel especificado.

### Parámetros

| Nombre | Tipo | Requerido | Predeterminado | Descripción |
| :--- | :--- | :--- | :--- | :--- |
| `file` | string | Sí | - | La ruta absoluta del archivo Excel. |

## get_pdf_pages
Obtiene el número total de páginas de un archivo PDF.

### Parámetros

| Nombre | Tipo | Requerido | Predeterminado | Descripción |
| :--- | :--- | :--- | :--- | :--- |
| `file` | string | Sí | - | La ruta absoluta del archivo PDF. |

## get_ppt_slides
Obtiene el número total de diapositivas de un archivo PowerPoint.

### Parámetros

| Nombre | Tipo | Requerido | Predeterminado | Descripción |
| :--- | :--- | :--- | :--- | :--- |
| `file` | string | Sí | - | La ruta absoluta del archivo PowerPoint. |

## get_text_lines
Obtiene el número total de líneas de un archivo de texto.

### Parámetros

| Nombre | Tipo | Requerido | Predeterminado | Descripción |
| :--- | :--- | :--- | :--- | :--- |
| `file` | string | Sí | - | La ruta absoluta del archivo de texto. |

## get_word_pages
Obtiene el número total de páginas de un documento Word.

### Parámetros

| Nombre | Tipo | Requerido | Predeterminado | Descripción |
| :--- | :--- | :--- | :--- | :--- |
| `file` | string | Sí | - | La ruta absoluta del archivo Word. |

## grep_excel_files
Busca un patrón de expresión regular en las celdas de múltiples archivos Excel.

### Parámetros

| Nombre | Tipo | Requerido | Predeterminado | Descripción |
| :--- | :--- | :--- | :--- | :--- |
| `files` | array | Sí | - | Lista de rutas absolutas de los archivos Excel en los que buscar. |
| `pattern` | string | Sí | - | El patrón de expresión regular para comparar con cada celda. |
| `max` | integer | No | `1000` | El número máximo de celdas coincidentes a devolver entre todos los archivos. |

## grep_pdf_files
Busca un patrón de expresión regular en múltiples archivos PDF y devuelve las páginas coincidentes.

### Parámetros

| Nombre | Tipo | Requerido | Predeterminado | Descripción |
| :--- | :--- | :--- | :--- | :--- |
| `files` | array | Sí | - | Lista de rutas absolutas de los archivos PDF en los que buscar. |
| `pattern` | string | Sí | - | El patrón de expresión regular para comparar con cada página. |
| `max` | integer | No | `100` | El número máximo de páginas coincidentes a devolver entre todos los archivos. |

## grep_ppt_files
Busca un patrón de expresión regular en múltiples archivos PowerPoint y devuelve las diapositivas coincidentes.

### Parámetros

| Nombre | Tipo | Requerido | Predeterminado | Descripción |
| :--- | :--- | :--- | :--- | :--- |
| `files` | array | Sí | - | Lista de rutas absolutas de los archivos PowerPoint en los que buscar. |
| `pattern` | string | Sí | - | El patrón de expresión regular para comparar con cada diapositiva. |
| `max` | integer | No | `100` | El número máximo de diapositivas coincidentes a devolver entre todos los archivos. |

## grep_text_files
Busca un patrón de expresión regular en las líneas de múltiples archivos de texto.

### Parámetros

| Nombre | Tipo | Requerido | Predeterminado | Descripción |
| :--- | :--- | :--- | :--- | :--- |
| `files` | array | Sí | - | Lista de rutas absolutas de los archivos de texto en los que buscar. |
| `pattern` | string | Sí | - | El patrón de expresión regular para comparar con cada línea. |
| `max` | integer | No | `1000` | El número máximo de líneas coincidentes a devolver entre todos los archivos. |

## grep_word_files
Busca un patrón de expresión regular en múltiples documentos Word y devuelve las páginas coincidentes.

### Parámetros

| Nombre | Tipo | Requerido | Predeterminado | Descripción |
| :--- | :--- | :--- | :--- | :--- |
| `files` | array | Sí | - | Lista de rutas absolutas de los archivos Word en los que buscar. |
| `pattern` | string | Sí | - | El patrón de expresión regular para comparar con cada página. |
| `max` | integer | No | `100` | El número máximo de páginas coincidentes a devolver entre todos los archivos. |

## list_allowed_directories
Obtiene todos los directorios permitidos.

### Parámetros

| Name | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| (ninguno) | | | | |

## list_allowed_extensions
Obtiene todas las extensiones de archivo permitidas.

### Parámetros

| Nombre | Tipo | Requerido | Predeterminado | Descripción |
| :--- | :--- | :--- | :--- | :--- |
| (ninguno) | | | | |

## list_directory_tree
Lista la estructura de árbol de directorios hasta una profundidad especificada.

### Parámetros

| Nombre | Tipo | Requerido | Predeterminado | Descripción |
| :--- | :--- | :--- | :--- | :--- |
| `directory` | string | Sí | - | La ruta del directorio base desde donde comenzar a listar. |
| `maxDepth` | integer | No | `5` | La profundidad máxima del árbol de directorios a mostrar. |

## list_files
Lista y clasifica archivos en un directorio usando búsqueda BM25 en nombres, con respaldo por palabras clave.

### Parámetros

| Nombre | Tipo | Requerido | Predeterminado | Descripción |
| :--- | :--- | :--- | :--- | :--- |
| `directory` | string | Sí | - | La ruta del directorio del que listar archivos. |
| `keywords` | array / null | No | - | Arreglo opcional de palabras clave para filtrar y clasificar archivos por nombre de archivo y directorio. Si no se especifica, se incluirán todos los archivos. |
| `extensions` | array / null | No | - | Arreglo opcional de extensiones de archivo a incluir (p. ej. 'xlsx', 'txt'). Si no se especifica, se incluirán todas las extensiones permitidas. Puedes llamar a `list_allowed_extensions` para ver todas las extensiones permitidas. |
| `recurse` | boolean | No | `False` | Si se debe buscar recursivamente en todos los subdirectorios. |
| `top` | integer | No | `10` | El número máximo de archivos a devolver. |

## read_excel
Lee el valor de una celda o un rango de celdas de la hoja de cálculo especificada en formato YAML.
Si una celda está vacía, no se incluirá en el conjunto de resultados devuelto.

### Parámetros

| Nombre | Tipo | Requerido | Predeterminado | Descripción |
| :--- | :--- | :--- | :--- | :--- |
| `file` | string | Sí | - | La ruta absoluta del archivo Excel. |
| `sheetName` | string | Sí | - | El nombre de la hoja del archivo Excel. |
| `startColumn` | string | No | `A` | La letra de la columna inicial (p. ej., 'A'). |
| `startRow` | integer | No | `1` | El número de la primera fila. |
| `endColumn` | string / null | No | - | La letra de la columna final (p. ej., 'Z'). Si está vacía, lee hasta la última columna usada en la fila. |
| `endRow` | integer / null | No | - | El número de la última fila a leer. Si está vacío, lee hasta la última fila usada en la columna. |

## read_excel_used_range
Lee el valor del rango de celdas utilizado de la hoja de cálculo especificada en formato YAML.
Si una celda está vacía, no se incluirá en el conjunto de resultados devuelto.

### Parámetros

| Nombre | Tipo | Requerido | Predeterminado | Descripción |
| :--- | :--- | :--- | :--- | :--- |
| `file` | string | Sí | - | La ruta absoluta del archivo Excel. |
| `sheetName` | string | Sí | - | El nombre de la hoja del archivo Excel. |

## read_pdf
Lee contenido de texto de un archivo PDF, comenzando desde una página específica.

### Parámetros

| Nombre | Tipo | Requerido | Predeterminado | Descripción |
| :--- | :--- | :--- | :--- | :--- |
| `file` | string | Sí | - | La ruta absoluta del archivo PDF. |
| `fromPage` | integer | No | `1` | El número de página inicial (indexado desde 1) para leer. |
| `count` | integer / null | No | `10` | El número de páginas a leer. |

## read_ppt
Lee contenido de texto de un archivo PowerPoint, comenzando desde una diapositiva específica.

### Parámetros

| Nombre | Tipo | Requerido | Predeterminado | Descripción |
| :--- | :--- | :--- | :--- | :--- |
| `file` | string | Sí | - | La ruta absoluta del archivo PowerPoint. |
| `fromSlide` | integer | No | `1` | El número de diapositiva inicial para leer. |
| `count` | integer / null | No | `10` | El número de diapositivas a leer. |

## read_text
Lee contenido de un archivo de texto, opcionalmente desde una línea específica y durante un número específico de líneas.

### Parámetros

| Nombre | Tipo | Requerido | Predeterminado | Descripción |
| :--- | :--- | :--- | :--- | :--- |
| `file` | string | Sí | - | La ruta absoluta del archivo de texto a leer. |
| `startLine` | integer | No | `1` | El número de línea inicial (indexado desde 1). |
| `count` | integer | No | `1000` | El número de líneas a leer. |

## read_word
Lee contenido de texto de un documento Word, comenzando desde una página específica.

### Parámetros

| Nombre | Tipo | Requerido | Predeterminado | Descripción |
| :--- | :--- | :--- | :--- | :--- |
| `file` | string | Sí | - | La ruta absoluta del archivo Word. |
| `fromPage` | integer | No | `1` | El número de página inicial (indexado desde 1) para leer. |
| `count` | integer / null | No | `10` | El número de páginas a leer. |

## search_files
Búsqueda de texto completo en archivos de un directorio usando clasificación BM25 con respaldo por palabras clave.

### Parámetros

| Nombre | Tipo | Requerido | Predeterminado | Descripción |
| :--- | :--- | :--- | :--- | :--- |
| `directory` | string | Sí | - | La ruta del directorio en el que buscar archivos. |
| `keywords` | array | Sí | - | Palabras clave para comparar con el contenido del archivo. |
| `extensions` | array / null | No | - | Arreglo opcional de extensiones de archivo a incluir (p. ej. 'xlsx', 'txt'). Si no se especifica, se incluirán todas las extensiones permitidas. |
| `recurse` | boolean | No | `False` | Si se debe buscar recursivamente en todos los subdirectorios. |
| `top` | integer | No | `10` | El número máximo de documentos coincidentes a devolver. |
