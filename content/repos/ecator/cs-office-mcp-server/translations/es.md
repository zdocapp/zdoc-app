[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Workflow Status](https://github.com/ecator/cs-office-mcp-server/actions/workflows/build.yml/badge.svg)](https://github.com/ecator/cs-office-mcp-server/releases)

[🇨🇳中文](https://www.readme-i18n.com/zh/ecator/cs-office-mcp-server)
[🇯🇵日本語](https://www.readme-i18n.com/ja/ecator/cs-office-mcp-server)
[🇰🇷한국어](https://www.readme-i18n.com/ko/ecator/cs-office-mcp-server)
[🇩🇪Deutsch](https://www.readme-i18n.com/de/ecator/cs-office-mcp-server) 
[🇪🇸Español](https://www.readme-i18n.com/es/ecator/cs-office-mcp-server)
[🇫🇷français](https://www.readme-i18n.com/fr/ecator/cs-office-mcp-server)
[🇵🇹Português](https://www.readme-i18n.com/pt/ecator/cs-office-mcp-server)
[🇷🇺Русский](https://www.readme-i18n.com/ru/ecator/cs-office-mcp-server)

# Descripción general

El servidor MCP para operar archivos de Office como Excel, Word, PowerPoint, Outlook y PDF.

Debes tener instalado Office 2016 o una versión posterior para usar este servidor MCP.

# Uso

[Descarga la última versión](https://github.com/ecator/cs-office-mcp-server/releases) y extráela en cualquier ubicación.

Luego añade la siguiente configuración a la configuración de servidores MCP.

```json
{
  "mcpServers": {
    "office": {
      "command": "DRIVER:\\PATH\\TO\\cs-office-mcp-server.exe",
      "args": [],
      "env": {}
    }
  }
}
```

Consulta lo siguiente si utilizas [Codex](https://github.com/openai/codex/blob/main/docs/config.md#mcp-integration).

> `%USERPROFILE%\.codex\config.toml`

```toml
[mcp_servers.office]
command = 'cmd'
args = [
    "/c",
    'DRIVER:\PATH\TO\cs-office-mcp-server.exe',
]
env = { SystemRoot = 'C:\Windows' }
startup_timeout_sec = 300
tool_timeout_sec = 300
enabled = true
```

¡Ten en cuenta que esto solo es compatible con Windows que tenga Office 2016 (versión de 64 bits) o superior instalado!

# Herramientas
## Excel

### `excel_run_macro`
Ejecuta una macro del archivo de Excel especificado.
#### parámetros
- `fullName*`: La ruta completa del archivo de Excel.
- `macroName*`: El nombre de la macro.
- `macroParameters`: Los parámetros de la macro. El número máximo es 30.
- `save`: Guarda el archivo después de ejecutar la macro.
- `password`: La contraseña del archivo de Excel, si tiene una.

### `excel_read_used_range`
Lee el valor del rango de celdas utilizado de la hoja de cálculo especificada. Si una celda está vacía, no se incluirá en el conjunto de resultados devuelto.
#### parámetros
- `fullName*`: La ruta completa del archivo de Excel.
- `sheetName*`: El nombre de la hoja del archivo de Excel.
- `password`: La contraseña del archivo de Excel, si tiene una.

### `excel_get_sheets`
Obtiene todos los nombres de las hojas del archivo de Excel especificado.
#### parámetros
- `fullName*`: La ruta completa del archivo de Excel.
- `password`: La contraseña del archivo de Excel, si tiene una.

### `excel_write`
Escribe datos en una celda o un rango de celdas de la hoja de cálculo especificada en un archivo de Excel.
#### parámetros
- `fullName*`: La ruta completa del archivo de Excel. Se creará si no existe.
- `sheetName`: El nombre de la hoja del archivo de Excel. Se creará si no existe.
- `data`: Los datos que deben escribirse.
- `startColumn`: La primera columna como letra donde se escriben los datos (como A).
- `startRow`: El primer número de fila donde se escriben los datos.
- `password`: La contraseña del archivo de Excel, si tiene una.
- `forceOverwriteFile`: Fuerza la sobrescritura para crear un archivo nuevo cuando el archivo existe.
- `forceOverwriteSheet`: Fuerza la sobrescritura para crear una hoja nueva cuando la hoja existe.

### `excel_rename_sheet`
Cambia el nombre de la hoja del archivo de Excel especificado.
#### parámetros
- `fullName*`: La ruta completa del archivo de Excel.
- `oldSheetName*`: El nombre antiguo de la hoja del archivo de Excel.
- `newSheetName*`: El nuevo nombre de la hoja del archivo de Excel.
- `password`: La contraseña del archivo de Excel, si tiene una.

### `excel_copy_sheet`
Copia la hoja del archivo de Excel especificado.
#### parámetros
- `fullName*`: La ruta completa del archivo de Excel.
- `sourceSheetName*`: El nombre de la hoja de origen del archivo de Excel.
- `targetSheetName*`: El nombre de la hoja de destino del archivo de Excel.
- `deleteTargetIfExists`: Si la hoja de destino existe, elimínala primero.
- `beforeSourceSheet`: Mueve la hoja de destino a la izquierda de la hoja de origen después de copiar; de lo contrario, a la derecha.
- `password`: La contraseña del archivo de Excel, si tiene una.

### `excel_get_tables`
Obtiene todos los nombres de tablas del archivo de Excel especificado.
#### parámetros
- `fullName*`: La ruta completa del archivo de Excel.
- `password`: La contraseña del archivo de Excel, si tiene una.

### `excel_delete_sheet`
Elimina la hoja del archivo de Excel especificado.
#### parámetros
- `fullName*`: La ruta completa del archivo de Excel.
- `sheetName*`: El nombre de la hoja del archivo de Excel.
- `password`: La contraseña del archivo de Excel, si tiene una.

### `excel_get_table_content`
Obtiene el contenido de una tabla del archivo de Excel especificado.
#### parámetros
- `fullName*`: La ruta completa del archivo de Excel.
- `tableName*`: El nombre de la tabla del archivo de Excel.
- `password`: La contraseña del archivo de Excel, si tiene una.

### `excel_find`
Busca un valor en archivos de Excel.
#### parámetros
- `fullNameList*`: La lista de rutas completas de los archivos de Excel en los que se debe buscar.
- `searchValue*`: El valor a buscar, que puede usar caracteres comodín como `?` (cualquier carácter individual), `*` (cualquier número de caracteres), `~` seguido de `?`, `*` o `~` (signo de interrogación, asterisco o virgulilla).
- `matchPart`: Coincide con cualquier parte del texto de búsqueda cuando es `true`. Coincide con todo el texto de búsqueda cuando es `false`.
- `ignoreCase`: Ignora las diferencias entre mayúsculas y minúsculas cuando es `true`. Distingue mayúsculas y minúsculas cuando es `false`.
- `password`: La contraseña de los archivos de Excel, si tienen una y es la misma para todos.

### `excel_read`
Lee el valor de una celda o un rango de celdas de la hoja de cálculo especificada. Si una celda está vacía, no se incluirá en el conjunto de resultados devuelto.
#### parámetros
- `fullName*`: La ruta completa del archivo de Excel.
- `sheetName*`: El nombre de la hoja del archivo de Excel.
- `startColumn`: La primera columna como letra (como A).
- `startRow`: El primer número de fila.
- `endColumn`: La última columna como letra (como Z). Si está vacío, se usa `xlToRight` relativo a `startColumn`.
- `endRow`: El último número de fila. Si está vacío, se usa `xlDown` relativo a `startRow`.
- `password`: La contraseña del archivo de Excel, si tiene una.

### `excel_clear`
Borra el valor de una celda o un rango de celdas de la hoja de cálculo especificada.
Borra toda la hoja si `startColumn` o `startRow` es `null`.
#### parámetros
- `fullName*`: La ruta completa del archivo de Excel.
- `sheetName*`: El nombre de la hoja del archivo de Excel.
- `startColumn`: La primera columna como letra (como A).
- `startRow`: El primer número de fila.
- `endColumn`: La última columna como letra (como Z). Si está vacío, se usa `xlToRight` relativo a `startColumn`.
- `endRow`: El último número de fila. Si está vacío, se usa `xlDown` relativo a `startRow`.
- `password`: La contraseña del archivo de Excel, si tiene una.


## Word

### `word_run_macro`
Ejecuta una macro del archivo de Word especificado.
#### parámetros
- `fullName*`: La ruta completa del archivo de Word.
- `macroName*`: El nombre de la macro.
- `macroParameters`: Los parámetros de la macro. El número máximo es 30.
- `save`: Guarda el archivo después de ejecutar la macro.
- `password`: La contraseña del archivo de Word, si tiene una.

### `word_clear`
Borra todo el contenido del archivo de Word especificado.
#### parámetros
- `fullName*`: La ruta completa del archivo de Word.
- `password`: La contraseña del archivo de Word, si tiene una.

### `word_read`
Obtiene el contenido de texto del archivo de Word especificado.
#### parámetros
- `fullName*`: La ruta completa del archivo de Word.
- `fromPage`: El número de página inicial para leer.
- `toPage`: El número de página final para leer. Si está vacío, lee hasta la última página.
- `password`: La contraseña del archivo de Word, si tiene una.

### `word_write`
Escribe datos en un archivo de Word.
#### parámetros
- `fullName*`: La ruta completa del archivo de Word. Se creará si no existe.
- `data`: Los datos que deben escribirse.
- `insertAfter`: Añade al final del documento cuando es `true`. Añade al principio del documento cuando es `false`.
- `insertNewline`: Añade un salto de línea al escribir en un archivo existente si la opción de nueva línea es `true`. Cuando los datos se añaden al final del documento, se añade un carácter de nueva línea antes de los datos. Cuando se añaden al principio, se añade después de los datos.
- `password`: La contraseña del archivo de Word, si tiene una.
- `forceOverwriteFile`: Fuerza la sobrescritura para crear un archivo nuevo cuando el archivo existe.

### `word_find`
Busca un valor en archivos de Word.
#### parámetros
- `fullNameList*`: La lista de rutas completas de los archivos de Word en los que se debe buscar.
- `searchValue*`: El valor a buscar, que puede usar caracteres comodín como `?` (cualquier carácter individual), `*` (cualquier número de caracteres), `\` seguido de `?`, `*` o `\` (signo de interrogación, asterisco o barra invertida).
- `matchPart`: Coincide con cualquier parte de una palabra más larga cuando es `true`. Coincide con palabras completas del texto de búsqueda cuando es `false`.
- `ignoreCase`: Ignora las diferencias entre mayúsculas y minúsculas cuando es `true`. Distingue mayúsculas y minúsculas cuando es `false`.
- `password`: La contraseña de los archivos de Word, si tienen una y es la misma para todos.

### `word_get_page_count`
Obtiene el número total de páginas del archivo de Word especificado.
#### parámetros
- `fullName*`: La ruta completa del archivo de Word.
- `password`: La contraseña del archivo de Word, si tiene una.

### `word_replace`
Reemplaza un valor en archivos de Word.
#### parámetros
- `fullNameList*`: La lista de rutas completas de los archivos de Word en los que se debe buscar.
- `oldValue*`: El valor a buscar, que puede usar caracteres comodín como `?` (cualquier carácter individual), `*` (cualquier número de caracteres), `\` seguido de `?`, `*` o `\` (signo de interrogación, asterisco o barra invertida).
- `newValue*`: El nuevo valor de reemplazo.
- `matchPart`: Coincide con cualquier parte de una palabra más larga cuando es `true`. Coincide con palabras completas del texto de búsqueda cuando es `false`.
- `ignoreCase`: Ignora las diferencias entre mayúsculas y minúsculas cuando es `true`. Distingue mayúsculas y minúsculas cuando es `false`.
- `replaceAll`: Reemplaza todas las coincidencias cuando es `true`. Reemplaza solo la primera coincidencia cuando es `false`.
- `password`: La contraseña de los archivos de Word, si tienen una y es la misma para todos.

## PowerPoint

### `powerpoint_run_macro`
Ejecuta una macro del archivo de PowerPoint especificado.
#### parámetros
- `fullName*`: La ruta completa del archivo de PowerPoint.
- `macroName*`: El nombre de la macro.
- `macroParameters`: Los parámetros de la macro. El número máximo es 30.
- `save`: Guarda el archivo después de ejecutar la macro.
- `password`: La contraseña del archivo de PowerPoint, si tiene una.

### `powerpoint_read`
Obtiene el contenido de texto del archivo de PowerPoint especificado.
#### parámetros
- `fullName*`: La ruta completa del archivo de PowerPoint.
- `fromSlide`: El número de diapositiva inicial para leer.
- `toSlide`: El número de diapositiva final para leer. Si está vacío, lee hasta la última diapositiva.
- `password`: La contraseña del archivo de PowerPoint, si tiene una.

### `powerpoint_find`
Busca un valor en archivos de PowerPoint.
#### parámetros
- `fullNameList*`: La lista de rutas completas de los archivos de PowerPoint en los que se debe buscar.
- `searchValue*`: El valor a buscar.
- `matchPart`: Coincide con cualquier parte de una palabra más larga cuando es `true`. Coincide con palabras completas del texto de búsqueda cuando es `false`.
- `ignoreCase`: Ignora las diferencias entre mayúsculas y minúsculas cuando es `true`. Distingue mayúsculas y minúsculas cuando es `false`.
- `password`: La contraseña de los archivos de PowerPoint, si tienen una y es la misma para todos.

### `powerpoint_get_slide_count`
Obtiene el número total de diapositivas del archivo de PowerPoint especificado.
#### parámetros
- `fullName*`: La ruta completa del archivo de PowerPoint.
- `password`: La contraseña del archivo de PowerPoint, si tiene una.


## Outlook

### `outlook_read_appointments`
Lee el contenido de las citas en el calendario de Outlook.
#### parámetros
- `withinDays`: El rango de días para las citas. Lee citas pasadas si se usa un número negativo.

### `outlook_send_appointment`
Envía una cita usando Outlook.
#### parámetros
- `subject*`: El asunto de la cita.
- `participants*`: Un arreglo de direcciones de correo electrónico que representan a los participantes de la reunión.
- `startTime*`: La hora de inicio de la cita.
- `duration*`: La duración de la cita en minutos. Debe ser mayor que 0.
- `location`: La ubicación de la cita.
- `body`: El contenido del cuerpo de la cita.
- `displayBeforeSend`: Muestra la cita antes de enviarla y la envía tras confirmación manual; de lo contrario, la envía directamente.

### `outlook_get_inbox_mail_count`
Obtiene el número total de correos en la bandeja de entrada de Outlook.
#### parámetros
(Sin parámetros)

### `outlook_read_inbox_mails`
Lee el contenido de los correos en la bandeja de entrada de Outlook.
#### parámetros
- `startItem`: La posición inicial del elemento a leer, comenzando desde 1.
- `maxItems`: Número máximo de correos a leer.
- `newestFirst`: El orden de clasificación de los correos devueltos, priorizando específicamente los recibidos más recientemente.

### `outlook_send_mail`
Envía un correo usando Outlook.
#### parámetros
- `subject*`: El asunto del correo.
- `sendTo*`: Los destinatarios principales del correo.
- `body*`: El contenido del cuerpo del correo. Puede ser texto plano o HTML, según `useHtml`.
- `useHtml`: Un valor booleano que indica si el cuerpo del correo debe formatearse como HTML.
- `sendCc`: Los destinatarios en CC del correo.
- `sendBcc`: Los destinatarios en CCO del correo.
- `displayBeforeSend`: Muestra el correo antes de enviarlo y lo envía tras confirmación manual; de lo contrario, lo envía directamente.

### `outlook_find_inbox_mails`
Busca el contenido de los correos en la bandeja de entrada de Outlook.
#### parámetros
- `searchValue`: El valor a buscar se buscará en el asunto y el cuerpo. Sin filtro si está vacío.
- `senders`: Debe especificarse el correo o nombre de los remitentes. Sin filtro si está vacío.
- `maxItems`: Número máximo de correos a devolver.
- `newestFirst`: El orden de clasificación de los correos devueltos, priorizando específicamente los recibidos más recientemente.

## PDF

### `pdf_get_page_count`
Obtiene el número total de páginas del archivo PDF especificado.
#### parámetros
- `fullName*`: La ruta completa del archivo PDF.
- `password`: La contraseña del archivo PDF, si tiene una.

### `pdf_read`
Obtiene el contenido de texto del archivo PDF especificado.
#### parámetros
- `fullName*`: La ruta completa del archivo PDF.
- `fromPage`: El número de página inicial para leer.
- `toPage`: El número de página final para leer. Si está vacío, lee hasta la última página.
- `password`: La contraseña del archivo PDF, si tiene una.

### `pdf_find`
Busca un valor en archivos PDF.
#### parámetros
- `fullNameList*`: La lista de rutas completas de los archivos PDF en los que se debe buscar.
- `searchValue*`: El valor a buscar, que puede usar caracteres comodín como `?` (cualquier carácter individual), `*` (cualquier número de caracteres), `\` seguido de `?`, `*` o `\` (signo de interrogación, asterisco o barra invertida).
- `matchPart`: Coincide con cualquier parte de una palabra más larga cuando es `true`. Coincide con palabras completas del texto de búsqueda cuando es `false`.
- `ignoreCase`: Ignora las diferencias entre mayúsculas y minúsculas cuando es `true`. Distingue mayúsculas y minúsculas cuando es `false`.
- `password`: La contraseña de los archivos PDF, si tienen una y es la misma para todos.

### `pdf_merge`
Combina múltiples archivos PDF en un único archivo PDF.
#### parámetros
- `fullNameList*`: La lista de rutas completas de los archivos PDF a combinar.
- `outputFullName*`: La ruta completa de salida del archivo PDF combinado.

### `pdf_extract`
Extrae páginas de un archivo PDF a un nuevo archivo PDF.
#### parámetros
- `fullName*`: La ruta completa del archivo PDF del cual extraer.
- `outputFullName*`: La ruta completa de salida del archivo PDF extraído.
- `fromPage*`: El número de página inicial a extraer (basado en 1).
- `toPage*`: El número de página final a extraer (basado en 1).
- `password`: La contraseña del archivo PDF, si tiene una.
