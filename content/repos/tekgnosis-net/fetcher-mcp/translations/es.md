<div align="center">
  <img src="https://raw.githubusercontent.com/tekgnosis-net/fetcher-mcp/refs/heads/main/icon.svg" width="100" height="100" alt="Fetcher MCP Icon" />
</div>

[中文](https://www.readme-i18n.com/tekgnosis-net/fetcher-mcp?lang=zh) |
[Deutsch](https://www.readme-i18n.com/tekgnosis-net/fetcher-mcp?lang=de) |
[Español](https://www.readme-i18n.com/tekgnosis-net/fetcher-mcp?lang=es) |
[français](https://www.readme-i18n.com/tekgnosis-net/fetcher-mcp?lang=fr) |
[日本語](https://www.readme-i18n.com/tekgnosis-net/fetcher-mcp?lang=ja) |
[한국어](https://www.readme-i18n.com/tekgnosis-net/fetcher-mcp?lang=ko) |
[Português](https://www.readme-i18n.com/tekgnosis-net/fetcher-mcp?lang=pt) |
[Русский](https://www.readme-i18n.com/tekgnosis-net/fetcher-mcp?lang=ru)

# Fetcher MCP

Servidor MCP para obtener contenido de páginas web y realizar búsquedas en Google con múltiples consultas usando el navegador headless Playwright.

> Este proyecto amplía el fetcher-mcp original con automatización de Google Search y una serie de mejoras de rendimiento y estabilidad para despliegues en Docker.

## Ventajas

- **Compatibilidad con JavaScript**: A diferencia de los web scrapers tradicionales, Fetcher MCP utiliza Playwright para ejecutar JavaScript, lo que le permite manejar contenido web dinámico y aplicaciones web modernas.

- **Extracción inteligente de contenido**: El algoritmo Readability integrado extrae automáticamente el contenido principal de las páginas web, eliminando anuncios, navegación y otros elementos no esenciales.

- **Formato de salida flexible**: Admite formatos de salida HTML y Markdown, lo que facilita su integración con diversas aplicaciones posteriores.

- **Procesamiento en paralelo**: La herramienta `fetch_urls` obtiene múltiples URLs de forma concurrente (limitado a 5 páginas simultáneas) para equilibrar el rendimiento y el uso de memoria.

- **Automatización de Google Search**: La herramienta `search` reutiliza sesiones de navegador sigilosas para distribuir consultas de Google con múltiples palabras clave mientras persiste el estado de la huella digital para limitar los CAPTCHAs.

- **Optimización de recursos**: Bloquea automáticamente recursos innecesarios (imágenes, hojas de estilo, fuentes, contenido multimedia) para reducir el consumo de ancho de banda y mejorar el rendimiento.

- **Manejo robusto de errores**: El manejo integral de errores y el registro garantizan un funcionamiento fiable incluso al tratar con páginas web problemáticas. En caso de agotar el tiempo de navegación, se sigue extrayendo y devolviendo el contenido parcial de la página.

- **Parámetros configurables**: Control detallado sobre tiempos de espera, extracción de contenido y formato de salida para adaptarse a distintos casos de uso.

- **Despliegue en Docker resistente a fallos**: Incluye indicadores endurecidos para el inicio de Chromium (`--disable-gpu`, `--no-zygote`, `--disable-software-rasterizer`) y requiere `shm_size: '2g'` para evitar fallos del renderizador en páginas con mucho JavaScript.

## Inicio rápido

Ejecutar directamente con npx:

```bash
npx -y fetcher-mcp
```

Configuración inicial: instala el navegador requerido ejecutando el siguiente comando en tu terminal:

```bash
npx playwright install chromium
```

### Transporte HTTP y SSE

Usa el parámetro `--transport=http` para iniciar simultáneamente el endpoint Streamable HTTP y el endpoint SSE:

```bash
npx -y fetcher-mcp --log --transport=http --host=0.0.0.0 --port=3000
```

Tras el inicio, el servidor proporciona los siguientes endpoints:

- `/mcp` - Endpoint Streamable HTTP (protocolo MCP moderno)
- `/sse` - Endpoint SSE (protocolo MCP heredado)

Los clientes pueden elegir qué método conectar según sus necesidades.

### Modo de depuración

Ejecuta con la opción `--debug` para mostrar la ventana del navegador para depuración:

```bash
npx -y fetcher-mcp --debug
```

## Configuración MCP

Configura este servidor MCP en Claude Desktop:

En macOS: `~/Library/Application Support/Claude/claude_desktop_config.json`

En Windows: `%APPDATA%/Claude/claude_desktop_config.json`

```json
{
  "mcpServers": {
    "fetcher": {
      "command": "npx",
      "args": ["-y", "fetcher-mcp"]
    }
  }
}
```

## Despliegue con Docker

### Ejecución con Docker

```bash
docker run -p 3000:3000 ghcr.io/tekgnosis-net/fetcher-mcp:latest
```

### Despliegue con Docker Compose

```yaml
services:
  fetcher-mcp:
    image: ghcr.io/tekgnosis-net/fetcher-mcp:latest
    container_name: fetcher-mcp
    restart: unless-stopped
    ports:
      - "8098:3000"
    environment:
      - NODE_ENV=production
    # shm_size is REQUIRED — Docker's default 64 MB /dev/shm is too small for
    # Chromium's inter-process shared memory on heavy JS pages (SPAs, media-rich
    # sites). Without it, page.goto crashes with "Page crashed" immediately.
    shm_size: '2g'
    volumes:
      - ./playwright:/tmp
    # Using host network mode can improve browser access efficiency on Linux
    # network_mode: "host"
    healthcheck:
      test: ["CMD", "wget", "--spider", "-q", "http://localhost:3000"]
      interval: 30s
      timeout: 10s
      retries: 3
```

Luego ejecuta:

```bash
docker compose up -d
```

> **Importante:** La clave `shm_size: '2g'` es **obligatoria**. Omitirla provoca que los procesos de renderizado de Chromium fallen instantáneamente en páginas con mucho JavaScript, generando errores `page.goto: Page crashed` en los registros. El indicador de Chromium `--disable-dev-shm-usage` por sí solo no es suficiente para SPAs complejas y páginas con mucho contenido multimedia.

## Características

- `fetch_url` - Obtiene el contenido de una página web desde una URL especificada

  - Utiliza el navegador headless Playwright para analizar JavaScript
  - Admite la extracción inteligente del contenido principal y la conversión a Markdown
  - Admite los siguientes parámetros:
    - `url`: La URL de la página web a obtener (parámetro obligatorio)
    - `timeout`: Tiempo de espera de carga de la página en milisegundos, por defecto es 30000 (30 segundos)
    - `waitUntil`: Especifica cuándo se considera completada la navegación; opciones: 'load', 'domcontentloaded', 'networkidle', 'commit', por defecto es 'load'
    - `extractContent`: Si se debe extraer de forma inteligente el contenido principal, por defecto es true
    - `maxLength`: Longitud máxima del contenido devuelto (en caracteres), por defecto sin límite
    - `returnHtml`: Si se debe devolver contenido HTML en lugar de Markdown, por defecto es false
    - `waitForNavigation`: Si se debe esperar a una navegación adicional tras la carga inicial de la página (útil para sitios con verificación antibots), por defecto es false
    - `navigationTimeout`: Tiempo máximo de espera para navegación adicional en milisegundos, por defecto es 10000 (10 segundos)
    - `disableMedia`: Si se deben desactivar los recursos multimedia (imágenes, hojas de estilo, fuentes, medios), por defecto es true
    - `debug`: Si se debe habilitar el modo de depuración (mostrar la ventana del navegador); si se especifica, anula el indicador de línea de comandos --debug

- `fetch_urls` - Obtiene por lotes contenido de páginas web desde múltiples URLs en paralelo
  - Utiliza obtención paralela con múltiples pestañas para mejorar el rendimiento
  - Devuelve resultados combinados con una separación clara entre páginas web
  - Admite los siguientes parámetros:
    - `urls`: Arreglo de URLs a obtener (parámetro obligatorio)
    - Los demás parámetros son iguales que en `fetch_url`

- `search` - Realiza búsquedas en Google para una o más consultas con protecciones antibots
  - Comparte una única sesión de Chromium para ejecuciones con múltiples consultas para imitar el comportamiento humano
  - Guarda la huella digital y el estado de almacenamiento por consulta para reducir CAPTCHAs y límites de tasa
  - Admite los siguientes parámetros:
    - `queries`: Arreglo de palabras clave de búsqueda a ejecutar (parámetro obligatorio)
    - `limit`: Número máximo de resultados por consulta (por defecto 10)
    - `timeout`: Tiempo de espera de carga de la página en milisegundos (por defecto 60000)
    - `noSaveState`: Desactiva la escritura de archivos de huella digital/estado si se establece en true
    - `locale`: Indicación de configuración regional para personalizar los resultados (por defecto `en-US`)
    - `debug`: Habilita el modo visible de Playwright para el manejo manual de CAPTCHAs

- `browser_install` - Instala automáticamente el binario del navegador Chromium de Playwright

  - Instala el binario del navegador Chromium requerido cuando no está disponible
  - Se sugiere automáticamente cuando ocurren errores de instalación del navegador
  - Admite los siguientes parámetros:
    - `withDeps`: Instala las dependencias del sistema requeridas por el navegador Chromium, por defecto es false
    - `force`: Fuerza la instalación incluso si Chromium ya está instalado, por defecto es false

## Consejos

### Manejo de escenarios especiales en sitios web

#### Cómo lidiar con mecanismos anti-rastreo

- **Esperar la carga completa**: Para sitios web que usan CAPTCHA, redirecciones u otros mecanismos de verificación, incluye en tu prompt:

  ```
  Please wait for the page to fully load
  ```

  Esto utilizará el parámetro `waitForNavigation: true`.

- **Aumentar la duración del tiempo de espera**: Para sitios web que cargan lentamente:
  ```
  Please set the page loading timeout to 60 seconds
  ```
  Esto ajusta tanto `timeout` como `navigationTimeout` en consecuencia.

#### Ajustes en la obtención de contenido

- **Conservar la estructura HTML original**: Cuando la extracción de contenido pueda fallar:

  ```
  Please preserve the original HTML content
  ```

  Establece `extractContent: false` y `returnHtml: true`.

- **Obtener el contenido completo de la página**: Cuando el contenido extraído sea demasiado limitado:

  ```
  Please fetch the complete webpage content instead of just the main content
  ```

  Establece `extractContent: false`.

- **Devolver contenido como HTML**: Cuando se necesite formato HTML en lugar del Markdown predeterminado:
  ```
  Please return the content in HTML format
  ```
  Establece `returnHtml: true`.

### Depuración y autenticación

#### Habilitar el modo de depuración

- **Activación dinámica de la depuración**: Para mostrar la ventana del navegador durante una operación de obtención específica:
  ```
  Please enable debug mode for this fetch operation
  ```
  Esto establece `debug: true` incluso si el servidor se inició sin el indicador `--debug`.

#### Uso de cookies personalizadas para autenticación

- **Inicio de sesión manual**: Para iniciar sesión usando tus propias credenciales:

  ```
  Please run in debug mode so I can manually log in to the website
  ```

  Establece `debug: true` o usa el indicador `--debug`, manteniendo abierta la ventana del navegador para el inicio de sesión manual.

- **Interacción con el navegador de depuración**: Cuando el modo de depuración está habilitado:

  1. La ventana del navegador permanece abierta
  2. Puedes iniciar sesión manualmente en el sitio web usando tus credenciales
  3. Una vez completado el inicio de sesión, el contenido se obtendrá con tu sesión autenticada

- **Habilitar depuración para solicitudes específicas**: Incluso si el servidor ya está en ejecución, puedes habilitar el modo de depuración para una solicitud específica:
  ```
  Please enable debug mode for this authentication step
  ```
  Establece `debug: true` solo para esa solicitud específica, abriendo la ventana del navegador para el inicio de sesión manual.

## Desarrollo

### Instalar dependencias

```bash
npm install
```

### Instalar navegador Playwright

Instala los navegadores necesarios para Playwright:

```bash
npm run install-browser
```

### Compilar el servidor

```bash
npm run build
```

## Depuración

Usa MCP Inspector para depurar:

```bash
npm run inspector
```

También puedes habilitar el modo de navegador visible para depurar:

```bash
node build/index.js --debug
```

## Proyectos relacionados

- [g-search-mcp](https://github.com/tekgnosis-net/g-search-mcp): Un potente servidor MCP para búsquedas en Google que permite realizar búsquedas en paralelo con múltiples palabras clave simultáneamente. Ideal para operaciones de búsqueda por lotes y recopilación de datos.

## Licencia

Licenciado bajo la [Licencia MIT](https://choosealicense.com/licenses/mit/)

[![Powered by DartNode](https://dartnode.com/branding/DN-Open-Source-sm.png)](https://dartnode.com "Powered by DartNode - Free VPS for Open Source")
